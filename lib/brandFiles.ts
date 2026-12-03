import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

const BRAND_UPLOAD_DIR = path.join(process.cwd(), "public/uploads/brands");
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_BYTES = 30 * 1024 * 1024; // 30 MB

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/gif",
]);

export async function saveBrandImage(file: File): Promise<string> {
  const isImageMime = ALLOWED_IMAGE_TYPES.has(file.type);
  const isImageExt = /\.(jpe?g|png|webp|svg|gif)$/i.test(file.name);

  if (!isImageMime && !isImageExt) {
    throw new Error("Brand image must be JPG, PNG, WEBP, SVG, or GIF.");
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Brand image must be 5 MB or smaller.");
  }

  await mkdir(BRAND_UPLOAD_DIR, { recursive: true });

  const rawExt = path.extname(file.name).replace(".", "").toLowerCase();
  const extension = rawExt || (file.type === "image/png" ? "png" : "jpg");
  const sanitizedName = file.name
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9-_]/g, "_")
    .slice(0, 40);

  const fileName = `brand-${Date.now()}-${sanitizedName}.${extension}`;
  const filePath = path.join(BRAND_UPLOAD_DIR, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer);
  return `/uploads/brands/${fileName}`;
}

export async function saveBrandPdf(file: File): Promise<string> {
  const isPdfMime = file.type === "application/pdf";
  const isPdfExt = /\.pdf$/i.test(file.name);

  if (!isPdfMime && !isPdfExt) {
    throw new Error("Brand document must be a PDF file.");
  }

  if (file.size > MAX_PDF_BYTES) {
    throw new Error("Brand PDF brochure must be 30 MB or smaller.");
  }

  await mkdir(BRAND_UPLOAD_DIR, { recursive: true });

  const sanitizedName = file.name
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9-_]/g, "_")
    .slice(0, 40);

  const fileName = `brochure-${Date.now()}-${sanitizedName}.pdf`;
  const filePath = path.join(BRAND_UPLOAD_DIR, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer);
  return `/uploads/brands/${fileName}`;
}

export async function deleteBrandFile(relativeUrl: string | null | undefined): Promise<void> {
  if (!relativeUrl || typeof relativeUrl !== "string") return;
  if (!relativeUrl.startsWith("/uploads/brands/")) return;

  try {
    const filename = path.basename(relativeUrl);
    const filePath = path.join(BRAND_UPLOAD_DIR, filename);
    await unlink(filePath);
  } catch {
    // Ignore missing file errors
  }
}
