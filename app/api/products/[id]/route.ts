import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

function parseNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return null;

  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? null : numberValue;
}

function validateString(value: any) {
  return typeof value === "string" && value.trim().length > 0;
}

function parseBoolean(value: any, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "yes", "y", "1"].includes(normalized)) return true;
    if (["false", "no", "n", "0"].includes(normalized)) return false;
  }
  return fallback;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function generateUniqueSlug(name: string, currentId?: number) {
  const base = slugify(name) || `product-${Date.now()}`;
  let slug = base;
  let suffix = 2;

  while (true) {
    const existing = await prisma.product.findFirst({
      where: {
        slug,
        ...(currentId ? { NOT: { id: currentId } } : {}),
      },
    });

    if (!existing) return slug;
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
}

async function saveUploadedImages(files: FormDataEntryValue[]) {
  const uploadDir = path.join(process.cwd(), "public/uploads");
  await mkdir(uploadDir, { recursive: true });
  const imagePaths: string[] = [];

  for (const file of files) {
    if (!(file instanceof File) || file.size === 0) continue;
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `${Date.now()}-${file.name.replace(/\s/g, "-")}`;
    const filePath = path.join(uploadDir, fileName);
    await writeFile(filePath, buffer);
    imagePaths.push(`/uploads/${fileName}`);
  }

  return imagePaths;
}

function sanitizeSpecifications(value: any) {
  if (!Array.isArray(value)) return [];
  return value.map((spec: any) => ({
    parameter: String(spec?.parameter || "").trim(),
    value: String(spec?.value || "").trim(),
  }));
}

function sanitizeDocuments(value: any) {
  if (!Array.isArray(value)) return [];
  return value.map((doc: any) => ({
    name: String(doc?.name || "").trim(),
    fileUrl: String(doc?.fileUrl || "").trim(),
    type: typeof doc?.type === "string" ? doc.type : "OTHER",
  }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        subCategory: { include: { category: true } },
        specifications: true,
        images: true,
        documents: true,
        packSizes: true,
      },
    });

    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id: idParam } = await params;
    const id = Number(idParam);

    const contentType = req.headers.get("content-type") || "";
    let body: any = {};
    let imagePaths: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      body.name = formData.get("name")?.toString();
      body.shortDescription = formData.get("shortDescription")?.toString();
      body.description = formData.get("description")?.toString();
      body.casNumber = formData.get("casNumber")?.toString();
      body.molecularFormula = formData.get("molecularFormula")?.toString();
      body.molecularWeight = formData.get("molecularWeight")?.toString();
      body.price = formData.get("price")?.toString();
      body.stock = formData.get("stock")?.toString();
      body.subCategoryId = formData.get("subCategoryId")?.toString();
      body.isInStock = formData.get("isInStock")?.toString();
      body.isBestSeller = formData.get("isBestSeller")?.toString();
      body.isFeatured = formData.get("isFeatured")?.toString();
      body.isFavorite = formData.get("isFavorite")?.toString();
      body.applications = formData.get("applications")?.toString();
      body.safetyInfo = formData.get("safetyInfo")?.toString();
      body.specifications = JSON.parse(formData.get("specifications")?.toString() || "[]");
      body.documents = JSON.parse(formData.get("documents")?.toString() || "[]");
      imagePaths = await saveUploadedImages(formData.getAll("images"));
    } else {
      body = await req.json();
    }

    const parsedPrice = parseNumber(body?.price);
    const parsedStock = parseNumber(body?.stock);
    const parsedSubCategoryId = parseNumber(body?.subCategoryId);

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: typeof body?.name === "string" ? body.name : undefined,
        shortDescription: typeof body?.shortDescription === "string" ? body.shortDescription : undefined,
        description: typeof body?.description === "string" ? body.description : undefined,
        casNumber: typeof body?.casNumber === "string" ? body.casNumber : undefined,
        molecularFormula: typeof body?.molecularFormula === "string" ? body.molecularFormula : undefined,
        molecularWeight: parseNumber(body?.molecularWeight) ?? undefined,
        price: parsedPrice ?? undefined,
        stock: parsedStock ?? undefined,
        subCategoryId: parsedSubCategoryId ?? undefined,
        isInStock: parseBoolean(body?.isInStock, true),
        isBestSeller: parseBoolean(body?.isBestSeller, false),
        isFeatured: parseBoolean(body?.isFeatured, false),
        isFavorite: parseBoolean(body?.isFavorite, false),
        applications: typeof body?.applications === "string" ? body.applications : undefined,
        safetyInfo: typeof body?.safetyInfo === "string" ? body.safetyInfo : undefined,
      },
      include: {
        subCategory: { include: { category: true } },
        specifications: true,
        images: true,
        documents: true,
        packSizes: true,
      },
    });

    if (imagePaths.length > 0) {
      await prisma.productImage.createMany({
        data: imagePaths.map((imageUrl) => ({ imageUrl, productId: id })),
      });
    }

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;

    await prisma.product.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}