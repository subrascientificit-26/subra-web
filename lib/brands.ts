export interface BrandRecord {
  id: number;
  name: string;
  description: string | null;
  image: string | null;
  url: string | null;
  pdf: string | null;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface BrandValidationResult {
  valid: boolean;
  errors: string[];
  data: {
    name: string;
    description: string | null;
    url: string | null;
  };
}

export function validateBrandInput(input: {
  name?: unknown;
  description?: unknown;
  url?: unknown;
}): BrandValidationResult {
  const errors: string[] = [];

  const rawName = typeof input.name === "string" ? input.name.trim() : "";
  if (!rawName) {
    errors.push("Brand name is required.");
  } else if (rawName.length > 100) {
    errors.push("Brand name cannot exceed 100 characters.");
  }

  const rawDescription =
    typeof input.description === "string" ? input.description.trim() : "";
  const description = rawDescription.length > 0 ? rawDescription : null;

  let rawUrl = typeof input.url === "string" ? input.url.trim() : "";
  let url: string | null = null;
  if (rawUrl) {
    // If user forgot http:// or https://, prepend https://
    if (!/^https?:\/\//i.test(rawUrl) && !rawUrl.startsWith("/")) {
      rawUrl = `https://${rawUrl}`;
    }
    try {
      new URL(rawUrl.startsWith("/") ? `http://localhost${rawUrl}` : rawUrl);
      url = rawUrl;
    } catch {
      errors.push("Website URL is invalid.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      name: rawName,
      description,
      url,
    },
  };
}
