import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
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
    const existing = await prisma.product.findFirst({
      where: { slug },
    });

    if (!existing) {
      return slug;
    }

    slug = `${base}-${suffix}`;
    suffix += 1;
  }
}

async function ensureCategory(name: string) {
  const categoryName = normalizeText(name) || 'General';

  return prisma.category.upsert({
    where: { name: categoryName },
    update: {},
    create: { name: categoryName },
  });
}

async function ensureSubCategory(name: string, categoryId: number) {
  const subCategoryName = normalizeText(name) || 'General';

  const existing = await prisma.subCategory.findFirst({
    where: { name: subCategoryName, categoryId },
  });

  if (existing) {
    return existing;
  }

  return prisma.subCategory.create({
    data: { name: subCategoryName, categoryId },
  });
}

function getHeaderValue(row: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = row[key.toLowerCase()];

    if (value !== undefined && value !== null && normalizeText(value) !== '') {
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

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);

      if (Array.isArray(parsed)) {
        return parsed.map((item) => normalizeText(item)).filter(Boolean);
      }
    } catch {
      // ignore invalid JSON and fall back to simple splitting
    }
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
    const fileUrl = normalizeText(document.fileUrl || document.url || document.link);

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

  const pipeParts = text
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);

  if (pipeParts.length >= 2) {
    const [name, fileUrl, type] = pipeParts;

    if (name && fileUrl) {
      return {
        name,
        fileUrl,
        type: normalizeDocumentType(type),
      };
    }
  }

  if (text.includes(':') && !text.startsWith('http')) {
    const [name, fileUrl] = text.split(':');

    if (name && fileUrl) {
      return {
        name: name.trim(),
        fileUrl: fileUrl.trim(),
        type: 'OTHER',
      };
    }
  }

  if (text.includes(',')) {
    const [name, fileUrl, type] = text.split(',').map((part) => part.trim());

    if (name && fileUrl) {
      return {
        name,
        fileUrl,
        type: normalizeDocumentType(type),
      };
    }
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
      .filter(Boolean) as Array<{ name: string; fileUrl: string; type: DocumentType }>;
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);

      if (Array.isArray(parsed)) {
        return parseDocuments(parsed);
      }
    } catch {
      // ignore invalid JSON and fall back to string parsing
    }
  }

  return text
    .split(/[\n]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => parseDocumentEntry(part))
    .filter(Boolean) as Array<{ name: string; fileUrl: string; type: DocumentType }>;
}

function parsePackSizeEntry(entry: unknown) {
  if (!entry) {
    return null;
  }

  if (typeof entry === 'object') {
    const packSize = entry as Record<string, unknown>;
    const size = normalizeText(packSize.size);
    const price = parseNumber(packSize.price);
    const stock = parseNumber(packSize.stock);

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

  const pipeParts = text
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);

  if (pipeParts.length >= 2) {
    const [size, price, stock] = pipeParts;

    if (size) {
      return {
        size,
        price: parseNumber(price) ?? 0,
        stock: parseNumber(stock) ?? 0,
      };
    }
  }

  const keyValueParts = text.split(/[;\n]+/).map((part) => part.trim()).filter(Boolean);

  if (keyValueParts.length > 0) {
    const parsed = {} as Record<string, string>;

    for (const part of keyValueParts) {
      const [key, ...rest] = part.split('=');

      if (key && rest.length > 0) {
        parsed[key.trim().toLowerCase()] = rest.join('=').trim();
      }
    }

    const size = parsed.size || parsed.pack || parsed.packsize || parsed.pack_size;

    if (size) {
      return {
        size,
        price: parseNumber(parsed.price) ?? 0,
        stock: parseNumber(parsed.stock) ?? 0,
      };
    }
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
      .filter(Boolean) as Array<{ size: string; price: number; stock: number }>;
  }

  const text = normalizeText(value);

  if (!text) {
    return [];
  }

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);

      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => parsePackSizeEntry(item))
          .filter(Boolean) as Array<{ size: string; price: number; stock: number }>;
      }
    } catch {
      // ignore invalid JSON and fall back to string parsing
    }
  }

  return text
    .split(/[\n]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => parsePackSizeEntry(part))
    .filter(Boolean) as Array<{ size: string; price: number; stock: number }>;
}

function parseSpecifications(value: unknown) {
  if (Array.isArray(value)) {
    return value
      .map((item) => ({
        parameter: normalizeText(item?.parameter),
        value: normalizeText(item?.value),
      }))
      .filter((item) => item.parameter && item.value);
  }

  if (typeof value !== 'string' || !value.trim()) {
    return [];
  }

  const trimmed = value.trim();

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);

      if (Array.isArray(parsed)) {
        return parseSpecifications(parsed);
      }
    } catch {
      // ignore invalid JSON and fall back to string parsing
    }
  }

  return trimmed
    .split(/[;\n]+/)
    .map((part) => part.split(':'))
    .filter((parts) => parts.length >= 2)
    .map(([parameter, ...rest]) => ({
      parameter: parameter.trim(),
      value: rest.join(':').trim(),
    }))
    .filter((item) => item.parameter && item.value);
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Excel file is required' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const [sheetName] = workbook.SheetNames;
    const worksheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
      defval: '',
    });

    if (!rows.length) {
      return NextResponse.json({ error: 'The uploaded Excel file is empty' }, { status: 400 });
    }

    let imported = 0;

    for (const row of rows) {
      const normalizedRow = normalizeRow(row ?? {});
      const name = normalizeText(getHeaderValue(normalizedRow, ['name', 'product name', 'product_name']));

      if (!name) {
        continue;
      }

      const categoryName = normalizeText(getHeaderValue(normalizedRow, ['category', 'category name', 'category_name']));
      const subCategoryName = normalizeText(getHeaderValue(normalizedRow, ['subcategory', 'subCategory', 'sub_category', 'sub category', 'sub_category_name']));
      const price = parseNumber(getHeaderValue(normalizedRow, ['price', 'selling price']));
      const stock = parseNumber(getHeaderValue(normalizedRow, ['stock', 'quantity']));

      if (price === null || stock === null) {
        throw new Error('Each product row must include a valid price and stock value');
      }

      const category = await ensureCategory(categoryName);
      const subCategory = await ensureSubCategory(subCategoryName || categoryName || 'General', category.id);
      const slug = await generateUniqueSlug(name);
      const imageUrls = parseImageUrls(getHeaderValue(normalizedRow, ['image', 'imageurl', 'image url', 'images', 'gallery']));
      const specifications = parseSpecifications(getHeaderValue(normalizedRow, ['specifications', 'specs', 'specification']));
      const documents = parseDocuments(getHeaderValue(normalizedRow, ['documents', 'document', 'document links']));
      const packSizes = parsePackSizes(getHeaderValue(normalizedRow, ['packsizes', 'pack sizes', 'pack_size', 'packsize', 'pack_sizes']));

      await prisma.product.create({
        data: {
          name,
          slug,
          shortDescription: normalizeText(getHeaderValue(normalizedRow, ['shortDescription', 'short description', 'short_description'])) || undefined,
          description: normalizeText(getHeaderValue(normalizedRow, ['description', 'long description', 'long_description'])) || undefined,
          casNumber: normalizeText(getHeaderValue(normalizedRow, ['casNumber', 'cas no', 'cas_no'])) || undefined,
          molecularFormula: normalizeText(getHeaderValue(normalizedRow, ['molecularFormula', 'molecular formula', 'molecular_formula'])) || undefined,
          molecularWeight: parseNumber(getHeaderValue(normalizedRow, ['molecularWeight', 'molecular weight', 'molecular_weight'])) ?? undefined,
          price,
          stock,
          subCategoryId: subCategory.id,
          isInStock: parseBoolean(getHeaderValue(normalizedRow, ['isInStock', 'in stock', 'in_stock']), true),
          isBestSeller: parseBoolean(getHeaderValue(normalizedRow, ['isBestSeller', 'best seller', 'best_seller'])),
          isFeatured: parseBoolean(getHeaderValue(normalizedRow, ['isFeatured', 'featured'])),
          isFavorite: parseBoolean(getHeaderValue(normalizedRow, ['isFavorite', 'favorite', 'is_favorite'])),
          applications: normalizeText(getHeaderValue(normalizedRow, ['applications', 'application'])) || undefined,
          safetyInfo: normalizeText(getHeaderValue(normalizedRow, ['safetyInfo', 'safety info', 'safety_information'])) || undefined,
          images: imageUrls.length
            ? {
                create: imageUrls.map((imageUrl) => ({ imageUrl })),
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

      imported += 1;
    }

    return NextResponse.json({ message: 'Products imported successfully', imported });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to import products';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
