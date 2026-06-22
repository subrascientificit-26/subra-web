import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import {
  saveGalleryProductImages,
  savePrimaryProductImage,
  saveUploadedImages,
} from "@/lib/productImages";
import {
  DUPLICATE_ERRORS,
  findDuplicateProduct,
} from "@/lib/duplicateNames";

function parseNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return null;
  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? null : numberValue;
}

function validateString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function parseBoolean(value: unknown, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "yes", "y", "1"].includes(normalized)) return true;
    if (["false", "no", "n", "0"].includes(normalized)) return false;
  }
  return fallback;
}

function sanitizeSpecifications(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .map((spec: Record<string, unknown>) => ({
      parameter: String(spec?.parameter || spec?.test || "").trim(),
      value: String(spec?.value || spec?.result || "").trim(),
    }))
    .filter((spec) => spec.parameter && spec.value);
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

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load product";
    return NextResponse.json({ error: message }, { status: 500 });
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
    let body: Record<string, unknown> = {};

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      body = {
        name: formData.get("name")?.toString(),
        shortDescription: formData.get("shortDescription")?.toString(),
        description: formData.get("description")?.toString(),
        casNumber: formData.get("casNumber")?.toString(),
        molecularFormula: formData.get("molecularFormula")?.toString(),
        molecularWeight: formData.get("molecularWeight")?.toString(),
        price: formData.get("price")?.toString(),
        stock: formData.get("stock")?.toString(),
        subCategoryId: formData.get("subCategoryId")?.toString(),
        isInStock: formData.get("inStock")?.toString() ?? formData.get("isInStock")?.toString(),
        isBestSeller:
          formData.get("isBestSeller")?.toString() ?? formData.get("bestSeller")?.toString(),
        isFeatured: formData.get("isFeatured")?.toString(),
        isFavorite: formData.get("isFavorite")?.toString(),
        applications: formData.get("applications")?.toString(),
        safetyInfo: formData.get("safetyInfo")?.toString(),
        specifications: JSON.parse(formData.get("specifications")?.toString() || "[]"),
      };

      const primaryImageFile = formData.get("primaryImage");
      const galleryImageFiles = formData.getAll("galleryImages");

      if (!validateString(body.name)) {
        return NextResponse.json({ error: "Product name is required" }, { status: 400 });
      }

      if (!validateString(body.description)) {
        return NextResponse.json({ error: "Description is required" }, { status: 400 });
      }

      const parsedSubCategoryId = parseNumber(body.subCategoryId);
      if (parsedSubCategoryId === null) {
        return NextResponse.json({ error: "Subcategory is required" }, { status: 400 });
      }

      const duplicateProduct = await findDuplicateProduct(String(body.name).trim(), id);
      if (duplicateProduct) {
        return NextResponse.json({ error: DUPLICATE_ERRORS.product }, { status: 409 });
      }

      const sanitizedSpecifications = sanitizeSpecifications(body.specifications);

      await prisma.productSpecification.deleteMany({ where: { productId: id } });

      await prisma.product.update({
        where: { id },
        data: {
          name: String(body.name).trim(),
          shortDescription: validateString(body.shortDescription)
            ? String(body.shortDescription)
            : undefined,
          description: String(body.description).trim(),
          casNumber: validateString(body.casNumber) ? String(body.casNumber) : undefined,
          molecularFormula: validateString(body.molecularFormula)
            ? String(body.molecularFormula)
            : undefined,
          molecularWeight: parseNumber(body.molecularWeight) ?? undefined,
          price: parseNumber(body.price) ?? 0,
          stock: parseNumber(body.stock) ?? 0,
          subCategoryId: parsedSubCategoryId,
          isInStock: parseBoolean(body.isInStock, true),
          isBestSeller: parseBoolean(body.isBestSeller, false),
          isFeatured: parseBoolean(body.isFeatured, false),
          isFavorite: parseBoolean(body.isFavorite, false),
          applications: validateString(body.applications) ? String(body.applications) : undefined,
          safetyInfo: validateString(body.safetyInfo) ? String(body.safetyInfo) : undefined,
          specifications: sanitizedSpecifications.length
            ? { create: sanitizedSpecifications }
            : undefined,
        },
      });

      if (primaryImageFile instanceof File && primaryImageFile.size > 0) {
        await savePrimaryProductImage(id, primaryImageFile);
      }

      if (galleryImageFiles.length > 0) {
        await saveGalleryProductImages(id, galleryImageFiles);
      }

      const legacyImages = formData.getAll("images");
      if (legacyImages.length > 0) {
        const imagePaths = await saveUploadedImages(legacyImages);
        if (imagePaths.length > 0) {
          await prisma.productImage.createMany({
            data: imagePaths.map((imageUrl) => ({
              imageUrl,
              isPrimary: false,
              productId: id,
            })),
          });
        }
      }
    } else {
      body = await req.json();

      if (!validateString(body.name) || !validateString(body.description)) {
        return NextResponse.json(
          { error: "Product name and description are required" },
          { status: 400 }
        );
      }

      const parsedSubCategoryId = parseNumber(body.subCategoryId);
      if (parsedSubCategoryId === null) {
        return NextResponse.json({ error: "Subcategory is required" }, { status: 400 });
      }

      const sanitizedSpecifications = sanitizeSpecifications(body.specifications);
      await prisma.productSpecification.deleteMany({ where: { productId: id } });

      await prisma.product.update({
        where: { id },
        data: {
          name: String(body.name).trim(),
          description: String(body.description).trim(),
          subCategoryId: parsedSubCategoryId,
          price: parseNumber(body.price) ?? 0,
          stock: parseNumber(body.stock) ?? 0,
          specifications: sanitizedSpecifications.length
            ? { create: sanitizedSpecifications }
            : undefined,
        },
      });
    }

    const updated = await prisma.product.findUnique({
      where: { id },
      include: {
        subCategory: { include: { category: true } },
        specifications: true,
        images: true,
        documents: true,
        packSizes: true,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update product";
    return NextResponse.json({ error: message }, { status: 500 });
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
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete product";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
