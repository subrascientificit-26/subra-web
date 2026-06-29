import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import * as XLSX from 'xlsx';
import {
  formatImportErrors,
  getMissingImportColumns,
  isImportRowEmpty,
  type ImportRowError,
  validateImportRow,
} from '@/lib/productImportValidation';
import { resolveImportImageUrls, saveImageBuffers } from '@/lib/productImages';
import { extractRowImagesFromWorkbook } from '@/lib/excelWorkbookImages';

type DocumentType = 'COA' | 'SDS' | 'OTHER';

function normalizeText(value: unknown) {
  if (value === undefined || value === null) {
    return '';
  }

  return String(value).trim();
}

function normalizeRow(row: Record<string, unknown>) {
  const normalized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(row)) {
    normalized[key.trim().toLowerCase()] = value;
  }

  return normalized;
}

function parseBoolean(value: unknown, fallback = false) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value !== 'string') {
    return fallback;
  }

  const normalized = value.trim().toLowerCase();

  if (['true', 'yes', 'y', '1'].includes(normalized)) {
    return true;
  }

  if (['false', 'no', 'n', '0'].includes(normalized)) {
    return false;
  }

  return fallback;
}

function parseNumber(value: unknown) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const numeric = Number(value);
  return Number.isNaN(numeric) ? null : numeric;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function generateUniqueSlug(name: string) {
  const base = slugify(name) || `product-${Date.now()}`;
  let slug = base;
  let suffix = 2;

  while (true) {
    const existing = await prisma.product.findUnique({
      where: { slug },
    });

    if (!existing) {
      return slug;
    }

    slug = `${base}-${suffix}`;
    suffix++;
  }
}

async function ensureCategory(name: string) {
  const categoryName = normalizeText(name) || 'General';

  return prisma.category.upsert({
    where: { name: categoryName },
    update: {},
    create: {
      name: categoryName,
    },
  });
}

async function ensureSubCategory(name: string, categoryId: number) {
  const subCategoryName = normalizeText(name) || 'General';

  const existing = await prisma.subCategory.findFirst({
    where: {
      name: subCategoryName,
      categoryId,
    },
  });

  if (existing) {
    return existing;
  }

  return prisma.subCategory.create({
    data: {
      name: subCategoryName,
      categoryId,
    },
  });
}

function getHeaderValue(row: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = row[key.toLowerCase()];

    if (
      value !== undefined &&
      value !== null &&
      normalizeText(value) !== ''
    ) {
      return value;
    }
  }

  return undefined;
}

function parseCollectionValue(value: unknown) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => normalizeText(item))
      .filter(Boolean);
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  return text
    .split(/[|,\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseImageUrls(value: unknown) {
  return parseCollectionValue(value)
    .map((item) => normalizeText(item))
    .filter(Boolean);
}

function normalizeDocumentType(type: unknown): DocumentType {
  const normalized = normalizeText(type).toUpperCase();

  if (normalized === 'COA' || normalized === 'SDS') {
    return normalized;
  }

  return 'OTHER';
}

function parseDocumentEntry(entry: unknown) {
  if (!entry) {
    return null;
  }

  if (typeof entry === 'object') {
    const document = entry as Record<string, unknown>;

    const name = normalizeText(document.name);
    const fileUrl = normalizeText(
      document.fileUrl || document.url || document.link
    );

    if (!name || !fileUrl) {
      return null;
    }

    return {
      name,
      fileUrl,
      type: normalizeDocumentType(document.type),
    };
  }

  const text = normalizeText(entry);

  if (!text) {
    return null;
  }

  const parts = text
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return {
      name: parts[0],
      fileUrl: parts[1],
      type: normalizeDocumentType(parts[2]),
    };
  }

  return null;
}

function parseDocuments(value: unknown) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => parseDocumentEntry(item))
      .filter(Boolean) as Array<{
      name: string;
      fileUrl: string;
      type: DocumentType;
    }>;
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  return text
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => parseDocumentEntry(item))
    .filter(Boolean) as Array<{
    name: string;
    fileUrl: string;
    type: DocumentType;
  }>;
}

function parsePackSizeEntry(entry: unknown) {
  if (!entry) {
    return null;
  }

  if (typeof entry === 'object') {
    const item = entry as Record<string, unknown>;

    const size = normalizeText(item.size);
    const price = parseNumber(item.price);
    const stock = parseNumber(item.stock);

    if (!size) {
      return null;
    }

    return {
      size,
      price: price ?? 0,
      stock: stock ?? 0,
    };
  }

  const text = normalizeText(entry);

  if (!text) {
    return null;
  }

  const parts = text
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return {
      size: parts[0],
      price: parseNumber(parts[1]) ?? 0,
      stock: parseNumber(parts[2]) ?? 0,
    };
  }

  return null;
}

function parsePackSizes(value: unknown) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => parsePackSizeEntry(item))
      .filter(Boolean) as Array<{
      size: string;
      price: number;
      stock: number;
    }>;
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  return text
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => parsePackSizeEntry(item))
    .filter(Boolean) as Array<{
    size: string;
    price: number;
    stock: number;
  }>;
}

function parseSpecifications(value: unknown) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => ({
        parameter: normalizeText(
          (item as Record<string, unknown>)?.parameter ||
            (item as Record<string, unknown>)?.test
        ),
        value: normalizeText(
          (item as Record<string, unknown>)?.value ||
            (item as Record<string, unknown>)?.result
        ),
      }))
      .filter((item) => item.parameter && item.value);
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  return text
    .split(/[;\n]+/)
    .map((item) => item.split(':'))
    .filter((parts) => parts.length >= 2)
    .map(([parameter, ...rest]) => ({
      parameter: parameter.trim(),
      value: rest.join(':').trim(),
    }))
    .filter((item) => item.parameter && item.value);
}

function resolveWorksheetHyperlinks(worksheet: XLSX.WorkSheet) {
  for (const address of Object.keys(worksheet)) {
    if (address.startsWith('!')) continue;

    const cell = worksheet[address];
    const target = cell?.l?.Target;

    if (target) {
      cell.v = target;
      cell.t = 's';
    }
  }
}

const IMAGE_COLUMN_KEYS = [
  'images',
  'image',
  'image url',
  'image_url',
  'imageurl',
  'image link',
  'image_link',
  'imagelink',
  'photo',
  'photos',
  'picture',
  'pictures',
  'main image',
  'main_image',
];

function mapImportedImages(imageUrls: string[]) {
  return imageUrls.map((imageUrl, index) => ({
    imageUrl,
    isPrimary: index === 0,
  }));
}

function hasColumn(headers: Set<string>, keys: string[]) {
  return keys.some((key) => headers.has(key.toLowerCase()));
}

function getAvailableHeaders(rows: Record<string, unknown>[]) {
  const headers = new Set<string>();

  for (const row of rows) {
    for (const key of Object.keys(row ?? {})) {
      headers.add(key.trim().toLowerCase());
    }
  }

  return headers;
}

function getOptionalValue(
  row: Record<string, unknown>,
  headers: Set<string>,
  keys: string[]
) {
  if (!hasColumn(headers, keys)) {
    return undefined;
  }

  return getHeaderValue(row, keys);
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const formData = await req.formData();

    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'Excel file is required' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();

    const rowImageMap = await extractRowImagesFromWorkbook(arrayBuffer);

    const workbook = XLSX.read(arrayBuffer, {
      type: 'array',
    });

    const [sheetName] = workbook.SheetNames;

    const worksheet = workbook.Sheets[sheetName];
    resolveWorksheetHyperlinks(worksheet);

    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
      worksheet,
      {
        defval: '',
      }
    );

    if (!rows.length) {
      return NextResponse.json(
        { error: 'Excel file is empty' },
        { status: 400 }
      );
    }

    const availableHeaders = getAvailableHeaders(rows);
    const missingColumns = getMissingImportColumns(availableHeaders);

    if (missingColumns.length) {
      return NextResponse.json(
        {
          error: `Excel file is missing required columns: ${missingColumns.join(', ')}`,
          missingColumns,
        },
        { status: 400 }
      );
    }

    let imported = 0;
    let updated = 0;
    let created = 0;
    const rowErrors: ImportRowError[] = [];

    for (let index = 0; index < rows.length; index++) {
      const row = rows[index];
      const rowNumber = index + 2;
      const normalizedRow = normalizeRow(row ?? {});

      if (isImportRowEmpty(row ?? {})) {
        continue;
      }

      const name = normalizeText(
        getHeaderValue(normalizedRow, [
          'name',
          'product name',
          'product_name',
        ])
      );

      const categoryName = normalizeText(
        getHeaderValue(normalizedRow, ['category', 'category_name'])
      );
      const subCategoryName = normalizeText(
        getHeaderValue(normalizedRow, [
          'subcategory',
          'sub category',
          'sub_category',
        ])
      );
      const description = normalizeText(
        getHeaderValue(normalizedRow, ['description'])
      );
      const casNumber = normalizeText(
        getOptionalValue(normalizedRow, availableHeaders, ['casnumber', 'cas no']) ??
          ''
      );

      const hasImagesColumn = hasColumn(availableHeaders, IMAGE_COLUMN_KEYS);
      const hasDocumentsColumn = hasColumn(availableHeaders, [
        'documents',
        'document',
      ]);

      const rawImageUrls = hasImagesColumn
        ? parseImageUrls(getHeaderValue(normalizedRow, IMAGE_COLUMN_KEYS))
        : [];
      const embeddedRowImages = rowImageMap.get(rowNumber) ?? [];
      const embeddedImageUrls = embeddedRowImages.length
        ? await saveImageBuffers(embeddedRowImages)
        : [];
      const { saved: urlImageUrls, failed: failedImageUrls } = rawImageUrls.length
        ? await resolveImportImageUrls(rawImageUrls)
        : { saved: [], failed: [] };
      const imageUrls = [...embeddedImageUrls, ...urlImageUrls];
      const documents = hasDocumentsColumn
        ? parseDocuments(getHeaderValue(normalizedRow, ['documents', 'document']))
        : [];
      const documentUrls = documents.map((document) => document.fileUrl);

      const existingProduct = await prisma.product.findFirst({
        where: {
          name: {
            equals: name,
          },
        },
      });

      const validationError = validateImportRow({
        rowNumber,
        name,
        category: categoryName,
        subCategory: subCategoryName,
        description,
        casNumber,
        imageUrls,
        failedImageUrls,
        documentUrls,
        isNewProduct: !existingProduct,
      });

      if (validationError) {
        rowErrors.push(validationError);
        continue;
      }

      const priceValue = getOptionalValue(normalizedRow, availableHeaders, ['price']);
      const stockValue = getOptionalValue(normalizedRow, availableHeaders, ['stock']);

      const category = await ensureCategory(categoryName);
      const subCategory = await ensureSubCategory(
        subCategoryName,
        category.id
      );
      const hasSpecsColumn = hasColumn(availableHeaders, [
        'specifications',
        'specs',
      ]);
      const hasPackSizesColumn = hasColumn(availableHeaders, [
        'packsizes',
        'pack sizes',
        'packsize',
      ]);

      const specifications = hasSpecsColumn
        ? parseSpecifications(
            getHeaderValue(normalizedRow, ['specifications', 'specs'])
          )
        : [];
      const packSizes = hasPackSizesColumn
        ? parsePackSizes(
            getHeaderValue(normalizedRow, ['packsizes', 'pack sizes', 'packsize'])
          )
        : [];

      if (existingProduct) {
        const updateData: Record<string, unknown> = {
          name,
        };

        if (hasColumn(availableHeaders, ['category', 'category_name', 'subcategory', 'sub category', 'sub_category'])) {
          updateData.subCategoryId = subCategory.id;
        }

        if (priceValue !== undefined) {
          updateData.price = parseNumber(priceValue) ?? 0;
        }

        if (stockValue !== undefined) {
          updateData.stock = parseNumber(stockValue) ?? 0;
        }

        const shortDescription = getOptionalValue(normalizedRow, availableHeaders, [
          'shortdescription',
          'short description',
        ]);
        if (shortDescription !== undefined) {
          updateData.shortDescription = normalizeText(shortDescription) || null;
        }

        const description = getOptionalValue(normalizedRow, availableHeaders, [
          'description',
        ]);
        if (description !== undefined) {
          updateData.description = normalizeText(description) || null;
        }

        const casNumber = getOptionalValue(normalizedRow, availableHeaders, [
          'casnumber',
          'cas no',
        ]);
        if (casNumber !== undefined) {
          updateData.casNumber = normalizeText(casNumber) || null;
        }

        const molecularFormula = getOptionalValue(normalizedRow, availableHeaders, [
          'molecularformula',
        ]);
        if (molecularFormula !== undefined) {
          updateData.molecularFormula = normalizeText(molecularFormula) || null;
        }

        const molecularWeight = getOptionalValue(normalizedRow, availableHeaders, [
          'molecularweight',
        ]);
        if (molecularWeight !== undefined) {
          updateData.molecularWeight = parseNumber(molecularWeight);
        }

        const applications = getOptionalValue(normalizedRow, availableHeaders, [
          'applications',
        ]);
        if (applications !== undefined) {
          updateData.applications = normalizeText(applications) || null;
        }

        const safetyInfo = getOptionalValue(normalizedRow, availableHeaders, [
          'safetyinfo',
        ]);
        if (safetyInfo !== undefined) {
          updateData.safetyInfo = normalizeText(safetyInfo) || null;
        }

        const isInStock = getOptionalValue(normalizedRow, availableHeaders, [
          'isinstock',
        ]);
        if (isInStock !== undefined) {
          updateData.isInStock = parseBoolean(isInStock, true);
        }

        const isBestSeller = getOptionalValue(normalizedRow, availableHeaders, [
          'isbestseller',
        ]);
        if (isBestSeller !== undefined) {
          updateData.isBestSeller = parseBoolean(isBestSeller);
        }

        const isFeatured = getOptionalValue(normalizedRow, availableHeaders, [
          'isfeatured',
        ]);
        if (isFeatured !== undefined) {
          updateData.isFeatured = parseBoolean(isFeatured);
        }

        const isFavorite = getOptionalValue(normalizedRow, availableHeaders, [
          'isfavorite',
        ]);
        if (isFavorite !== undefined) {
          updateData.isFavorite = parseBoolean(isFavorite);
        }

        if (hasImagesColumn || embeddedRowImages.length > 0) {
          if (imageUrls.length > 0) {
            await prisma.productImage.deleteMany({
              where: { productId: existingProduct.id },
            });
            updateData.images = {
              create: mapImportedImages(imageUrls),
            };
          }
        }

        if (hasSpecsColumn) {
          await prisma.productSpecification.deleteMany({
            where: { productId: existingProduct.id },
          });
          if (specifications.length) {
            updateData.specifications = { create: specifications };
          }
        }

        if (hasDocumentsColumn) {
          await prisma.productDocument.deleteMany({
            where: { productId: existingProduct.id },
          });
          if (documents.length) {
            updateData.documents = { create: documents };
          }
        }

        if (hasPackSizesColumn) {
          await prisma.productPackSize.deleteMany({
            where: { productId: existingProduct.id },
          });
          if (packSizes.length) {
            updateData.packSizes = { create: packSizes };
          }
        }

        await prisma.product.update({
          where: { id: existingProduct.id },
          data: updateData,
        });

        updated++;
      } else {
        const slug = await generateUniqueSlug(name);

        await prisma.product.create({
          data: {
            name,
            slug,
            price: priceValue !== undefined ? parseNumber(priceValue) ?? 0 : 0,
            stock: stockValue !== undefined ? parseNumber(stockValue) ?? 0 : 0,
            subCategoryId: subCategory.id,
            shortDescription:
              getOptionalValue(normalizedRow, availableHeaders, [
                'shortdescription',
                'short description',
              ]) !== undefined
                ? normalizeText(
                    getHeaderValue(normalizedRow, [
                      'shortdescription',
                      'short description',
                    ])
                  ) || undefined
                : undefined,
            description,
            casNumber:
              getOptionalValue(normalizedRow, availableHeaders, [
                'casnumber',
                'cas no',
              ]) !== undefined
                ? normalizeText(
                    getHeaderValue(normalizedRow, ['casnumber', 'cas no'])
                  ) || undefined
                : undefined,
            molecularFormula:
              getOptionalValue(normalizedRow, availableHeaders, [
                'molecularformula',
              ]) !== undefined
                ? normalizeText(
                    getHeaderValue(normalizedRow, ['molecularformula'])
                  ) || undefined
                : undefined,
            molecularWeight:
              getOptionalValue(normalizedRow, availableHeaders, [
                'molecularweight',
              ]) !== undefined
                ? parseNumber(
                    getHeaderValue(normalizedRow, ['molecularweight'])
                  ) ?? undefined
                : undefined,
            applications:
              getOptionalValue(normalizedRow, availableHeaders, [
                'applications',
              ]) !== undefined
                ? normalizeText(
                    getHeaderValue(normalizedRow, ['applications'])
                  ) || undefined
                : undefined,
            safetyInfo:
              getOptionalValue(normalizedRow, availableHeaders, ['safetyinfo']) !==
              undefined
                ? normalizeText(
                    getHeaderValue(normalizedRow, ['safetyinfo'])
                  ) || undefined
                : undefined,
            isInStock:
              getOptionalValue(normalizedRow, availableHeaders, ['isinstock']) !==
              undefined
                ? parseBoolean(
                    getHeaderValue(normalizedRow, ['isinstock']),
                    true
                  )
                : true,
            isBestSeller:
              getOptionalValue(normalizedRow, availableHeaders, [
                'isbestseller',
              ]) !== undefined
                ? parseBoolean(getHeaderValue(normalizedRow, ['isbestseller']))
                : false,
            isFeatured:
              getOptionalValue(normalizedRow, availableHeaders, ['isfeatured']) !==
              undefined
                ? parseBoolean(getHeaderValue(normalizedRow, ['isfeatured']))
                : false,
            isFavorite:
              getOptionalValue(normalizedRow, availableHeaders, ['isfavorite']) !==
              undefined
                ? parseBoolean(getHeaderValue(normalizedRow, ['isfavorite']))
                : false,
            images: imageUrls.length
              ? { create: mapImportedImages(imageUrls) }
              : undefined,
            specifications: specifications.length
              ? { create: specifications }
              : undefined,
            documents: documents.length
              ? { create: documents }
              : undefined,
            packSizes: packSizes.length
              ? { create: packSizes }
              : undefined,
          },
        });

        created++;
      }

      imported++;
    }

    const formattedErrors = formatImportErrors(rowErrors);

    if (imported === 0 && formattedErrors.length) {
      return NextResponse.json(
        {
          error: 'Import failed. Fix the issues below and try again.',
          failed: formattedErrors.length,
          errors: formattedErrors,
        },
        { status: 400 }
      );
    }

    const messageParts = [
      `Imported ${imported} product(s): ${created} created, ${updated} updated`,
    ];

    if (formattedErrors.length) {
      messageParts.push(`${formattedErrors.length} row(s) failed validation`);
    }

    return NextResponse.json({
      success: true,
      message: `${messageParts.join('; ')}.`,
      imported,
      created,
      updated,
      failed: formattedErrors.length,
      errors: formattedErrors,
    });
  } catch (error: unknown) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Import failed',
      },
      {
        status: 500,
      }
    );
  }
}