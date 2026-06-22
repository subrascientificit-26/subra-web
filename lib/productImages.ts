import { prisma } from "@/lib/prisma";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function saveUploadedImages(files: FormDataEntryValue[]) {
  const uploadDir = path.join(process.cwd(), "public/uploads");
  await mkdir(uploadDir, { recursive: true });

  const imagePaths: string[] = [];

  for (const file of files) {
    if (!(file instanceof File) || file.size === 0) continue;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.name.replace(/\s/g, "-")}`;
    const filePath = path.join(uploadDir, fileName);

    await writeFile(filePath, buffer);
    imagePaths.push(`/uploads/${fileName}`);
  }

  return imagePaths;
}

export async function savePrimaryProductImage(
  productId: number,
  primaryFile: FormDataEntryValue | null
) {
  if (!(primaryFile instanceof File) || primaryFile.size === 0) return null;

  const [imageUrl] = await saveUploadedImages([primaryFile]);
  if (!imageUrl) return null;

  await prisma.productImage.updateMany({
    where: { productId, isPrimary: true },
    data: { isPrimary: false },
  });

  await prisma.productImage.create({
    data: { imageUrl, isPrimary: true, productId },
  });

  return imageUrl;
}

export async function saveGalleryProductImages(
  productId: number,
  galleryFiles: FormDataEntryValue[]
) {
  const files = galleryFiles.filter(
    (file): file is File => file instanceof File && file.size > 0
  );

  if (files.length === 0) return [];

  const imagePaths = await saveUploadedImages(files);

  if (imagePaths.length === 0) return [];

  await prisma.productImage.createMany({
    data: imagePaths.map((imageUrl) => ({
      imageUrl,
      isPrimary: false,
      productId,
    })),
  });

  return imagePaths;
}
