import { existsSync } from "fs";
import path from "path";

export const IMPORT_REQUIRED_COLUMNS = [
  { keys: ["name", "product name", "product_name"], label: "Name" },
  { keys: ["category", "category_name"], label: "Category" },
  { keys: ["subcategory", "sub category", "sub_category"], label: "Sub Category" },
  { keys: ["description"], label: "Description" },
] as const;

export type ImportRowError = {
  row: number;
  name?: string;
  errors: string[];
};

function normalizeText(value: unknown) {
  if (value === undefined || value === null) {
    return "";
  }
  return String(value).trim();
}

export function isImportRowEmpty(row: Record<string, unknown>) {
  return Object.values(row).every((value) => normalizeText(value) === "");
}

export function hasImportColumn(headers: Set<string>, keys: string[]) {
  return keys.some((key) => headers.has(key.toLowerCase()));
}

export function getMissingImportColumns(headers: Set<string>) {
  return IMPORT_REQUIRED_COLUMNS.filter(
    (column) => !hasImportColumn(headers, [...column.keys])
  ).map((column) => column.label);
}

export function localFileExists(fileUrl: string) {
  const normalized = normalizeText(fileUrl);
  if (!normalized) {
    return false;
  }

  if (/^https?:\/\//i.test(normalized)) {
    return true;
  }

  const relative = normalized.startsWith("/")
    ? normalized.slice(1)
    : normalized;

  return existsSync(path.join(process.cwd(), "public", relative));
}

export function validateCasNumber(value: string) {
  if (!value) {
    return null;
  }

  const casRegex = /^\d{2,7}-\d{2}-\d$/;
  return casRegex.test(value)
    ? null
    : "CAS Number format should be like 67-64-1";
}

export function validateImportRow(input: {
  rowNumber: number;
  name: string;
  category: string;
  subCategory: string;
  description: string;
  casNumber?: string;
  imageUrls: string[];
  failedImageUrls?: string[];
  documentUrls: string[];
  isNewProduct: boolean;
}): ImportRowError | null {
  const errors: string[] = [];

  if (!input.name) {
    errors.push("Product name is required");
  }

  if (input.isNewProduct) {
    if (!input.category) {
      errors.push("Category is required");
    }

    if (!input.subCategory) {
      errors.push("Sub Category is required");
    }

    if (!input.description) {
      errors.push("Description is required");
    }
  }

  if (input.casNumber) {
    const casError = validateCasNumber(input.casNumber);
    if (casError) {
      errors.push(casError);
    }
  }

  for (const imageUrl of input.failedImageUrls ?? []) {
    errors.push(`Could not store image: ${imageUrl}`);
  }

  for (const imageUrl of input.imageUrls) {
    if (/^https?:\/\//i.test(imageUrl)) {
      continue;
    }

    if (!localFileExists(imageUrl)) {
      errors.push(`Image file not found: ${imageUrl}`);
    }
  }

  for (const documentUrl of input.documentUrls) {
    if (!localFileExists(documentUrl)) {
      errors.push(`Document file not found: ${documentUrl}`);
    }
  }

  if (!errors.length) {
    return null;
  }

  return {
    row: input.rowNumber,
    name: input.name || undefined,
    errors,
  };
}

export function formatImportErrors(errors: ImportRowError[]) {
  return errors.map((entry) => {
    const label = entry.name ? `Row ${entry.row} (${entry.name})` : `Row ${entry.row}`;
    return `${label}: ${entry.errors.join("; ")}`;
  });
}
