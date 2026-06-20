import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import * as XLSX from 'xlsx';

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
    .split(/[|\n]+/)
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
        parameter: normalizeText(item?.parameter),
        value: normalizeText(item?.value),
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

    const workbook = XLSX.read(arrayBuffer, {
      type: 'array',
    });

    const [sheetName] = workbook.SheetNames;

    const worksheet = workbook.Sheets[sheetName];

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

    let imported = 0;
    let updated = 0;
    let created = 0;

    for (const row of rows) {
      const normalizedRow = normalizeRow(row ?? {});

      const name = normalizeText(
        getHeaderValue(normalizedRow, [
          'name',
          'product name',
          'product_name',
        ])
      );

      if (!name) {
        continue;
      }

      const categoryName = normalizeText(
        getHeaderValue(normalizedRow, [
          'category',
          'category_name',
        ])
      );

      const subCategoryName = normalizeText(
        getHeaderValue(normalizedRow, [
          'subcategory',
          'sub category',
          'sub_category',
        ])
      );

      const price = parseNumber(
        getHeaderValue(normalizedRow, ['price'])
      );

      const stock = parseNumber(
        getHeaderValue(normalizedRow, ['stock'])
      );

      if (price === null || stock === null) {
        continue;
      }

      const category = await ensureCategory(categoryName);

      const subCategory = await ensureSubCategory(
        subCategoryName || categoryName || 'General',
        category.id
      );

      const imageUrls = parseImageUrls(
        getHeaderValue(normalizedRow, [
          'images',
          'image',
        ])
      );

      const specifications = parseSpecifications(
        getHeaderValue(normalizedRow, [
          'specifications',
          'specs',
        ])
      );

      const documents = parseDocuments(
        getHeaderValue(normalizedRow, [
          'documents',
          'document',
        ])
      );

      const packSizes = parsePackSizes(
        getHeaderValue(normalizedRow, [
          'packsizes',
          'pack sizes',
          'packsize',
        ])
      );

      const existingProduct = await prisma.product.findFirst({
        where: {
          name: {
            equals: name,
          },
        },
      });

      if (existingProduct) {
        // DELETE OLD RELATIONS

        await prisma.productImage.deleteMany({
          where: {
            productId: existingProduct.id,
          },
        });

        await prisma.productSpecification.deleteMany({
          where: {
            productId: existingProduct.id,
          },
        });

        await prisma.productDocument.deleteMany({
          where: {
            productId: existingProduct.id,
          },
        });

        await prisma.productPackSize.deleteMany({
          where: {
            productId: existingProduct.id,
          },
        });

        // UPDATE PRODUCT

        await prisma.product.update({
          where: {
            id: existingProduct.id,
          },
          data: {
            name,
            price,
            stock,
            subCategoryId: subCategory.id,

            shortDescription:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'shortdescription',
                  'short description',
                ])
              ) || undefined,

            description:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'description',
                ])
              ) || undefined,

            casNumber:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'casnumber',
                  'cas no',
                ])
              ) || undefined,

            molecularFormula:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'molecularformula',
                ])
              ) || undefined,

            molecularWeight:
              parseNumber(
                getHeaderValue(normalizedRow, [
                  'molecularweight',
                ])
              ) ?? undefined,

            applications:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'applications',
                ])
              ) || undefined,

            safetyInfo:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'safetyinfo',
                ])
              ) || undefined,

            isInStock: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isinstock',
              ]),
              true
            ),

            isBestSeller: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isbestseller',
              ])
            ),

            isFeatured: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isfeatured',
              ])
            ),

            isFavorite: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isfavorite',
              ])
            ),

            images: imageUrls.length
              ? {
                  create: imageUrls.map((imageUrl) => ({
                    imageUrl,
                  })),
                }
              : undefined,

            specifications: specifications.length
              ? {
                  create: specifications,
                }
              : undefined,

            documents: documents.length
              ? {
                  create: documents,
                }
              : undefined,

            packSizes: packSizes.length
              ? {
                  create: packSizes,
                }
              : undefined,
          },
        });

        updated++;
      } else {
        const slug = await generateUniqueSlug(name);

        await prisma.product.create({
          data: {
            name,
            slug,
            price,
            stock,

            subCategoryId: subCategory.id,

            shortDescription:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'shortdescription',
                  'short description',
                ])
              ) || undefined,

            description:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'description',
                ])
              ) || undefined,

            casNumber:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'casnumber',
                  'cas no',
                ])
              ) || undefined,

            molecularFormula:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'molecularformula',
                ])
              ) || undefined,

            molecularWeight:
              parseNumber(
                getHeaderValue(normalizedRow, [
                  'molecularweight',
                ])
              ) ?? undefined,

            applications:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'applications',
                ])
              ) || undefined,

            safetyInfo:
              normalizeText(
                getHeaderValue(normalizedRow, [
                  'safetyinfo',
                ])
              ) || undefined,

            isInStock: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isinstock',
              ]),
              true
            ),

            isBestSeller: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isbestseller',
              ])
            ),

            isFeatured: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isfeatured',
              ])
            ),

            isFavorite: parseBoolean(
              getHeaderValue(normalizedRow, [
                'isfavorite',
              ])
            ),

            images: imageUrls.length
              ? {
                  create: imageUrls.map((imageUrl) => ({
                    imageUrl,
                  })),
                }
              : undefined,

            specifications: specifications.length
              ? {
                  create: specifications,
                }
              : undefined,

            documents: documents.length
              ? {
                  create: documents,
                }
              : undefined,

            packSizes: packSizes.length
              ? {
                  create: packSizes,
                }
              : undefined,
          },
        });

        created++;
      }

      imported++;
    }

    return NextResponse.json({
      success: true,
      message: 'Products imported successfully',
      imported,
      created,
      updated,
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