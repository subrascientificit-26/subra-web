import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

/* =========================
   CREATE PRODUCT (POST)
========================= */
const documentTypes = ["COA", "SDS", "OTHER"] as const;

type DocumentType = (typeof documentTypes)[number];

function normalizeDocumentType(type: any): DocumentType {
  return documentTypes.includes(type) ? type : "OTHER";
}

function sanitizeNumber(value: any) {
  if (value === undefined || value === null || value === "") return null;
  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? null : numberValue;
}

function validateString(value: any) {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let name,
      shortDescription,
      description,
      casNumber,
      molecularFormula,
      molecularWeight,
      price,
      stock,
      subCategoryId,
      isInStock,
      isBestSeller,
      isFeatured,
      specifications,
      documents,
      applications,
      safetyInfo;

    let imagePaths: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();

      name = formData.get("name")?.toString();
      shortDescription = formData.get("shortDescription")?.toString();
      description = formData.get("description")?.toString();
      casNumber = formData.get("casNumber")?.toString();
      molecularFormula = formData.get("molecularFormula")?.toString();
      molecularWeight = formData.get("molecularWeight")?.toString();
      price = formData.get("price")?.toString();
      stock = formData.get("stock")?.toString();
      subCategoryId = formData.get("subCategoryId")?.toString();
      isInStock = formData.get("isInStock")?.toString();
      isBestSeller = formData.get("isBestSeller")?.toString();
      isFeatured = formData.get("isFeatured")?.toString();
      applications = formData.get("applications")?.toString();
      safetyInfo = formData.get("safetyInfo")?.toString();

      const specs = formData.get("specifications")?.toString();
      specifications = specs ? JSON.parse(specs) : [];

      const docs = formData.get("documents")?.toString();
      documents = docs ? JSON.parse(docs) : [];

      const files = formData.getAll("images");

      const uploadDir = path.join(process.cwd(), "public/uploads");
      await mkdir(uploadDir, { recursive: true });

      for (const f of files) {
        if (f instanceof File && f.size > 0) {
          const bytes = await f.arrayBuffer();
          const buffer = Buffer.from(bytes);
          const fileName = `${Date.now()}-${f.name.replace(/\s/g, "-")}`;
          const filePath = path.join(uploadDir, fileName);
          await writeFile(filePath, buffer);
          imagePaths.push(`/uploads/${fileName}`);
        }
      }
    } else {
      const body = await req.json();

      ({
        name,
        shortDescription,
        description,
        casNumber,
        molecularFormula,
        molecularWeight,
        price,
        stock,
        subCategoryId,
        isInStock,
        isBestSeller,
        isFeatured,
        specifications,
        documents,
        applications,
        safetyInfo,
      } = body);

      if (Array.isArray(body.images)) imagePaths = body.images;
    }

    if (!validateString(name)) {
      return NextResponse.json({ error: "Product name is required" }, { status: 400 });
    }

    const parsedPrice = sanitizeNumber(price);
    const parsedStock = sanitizeNumber(stock);
    const parsedCategoryId = sanitizeNumber(subCategoryId);

    if (parsedPrice === null || parsedStock === null || parsedCategoryId === null) {
      return NextResponse.json(
        { error: "Price, stock and subcategory must be valid numbers" },
        { status: 400 }
      );
    }

    const sanitizedSpecifications = Array.isArray(specifications)
      ? specifications.map((spec: any) => ({
          parameter: String(spec?.parameter || "").trim(),
          value: String(spec?.value || "").trim(),
        }))
      : [];

    if (sanitizedSpecifications.some((spec) => !spec.parameter || !spec.value)) {
      return NextResponse.json(
        { error: "Every specification requires a parameter and value" },
        { status: 400 }
      );
    }

    const sanitizedDocuments = Array.isArray(documents)
      ? documents.map((doc: any) => ({
          name: String(doc?.name || "").trim(),
          fileUrl: String(doc?.fileUrl || "").trim(),
          type: normalizeDocumentType(doc?.type),
        }))
      : [];

    if (sanitizedDocuments.some((doc) => !doc.name || !doc.fileUrl)) {
      return NextResponse.json(
        { error: "Every document requires a name and file URL" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        shortDescription: validateString(shortDescription) ? shortDescription : undefined,
        description: validateString(description) ? description : undefined,
        casNumber: validateString(casNumber) ? casNumber : undefined,
        molecularFormula: validateString(molecularFormula) ? molecularFormula : undefined,
        molecularWeight: sanitizeNumber(molecularWeight),
        price: parsedPrice,
        stock: parsedStock,
        subCategoryId: parsedCategoryId,
        isInStock: isInStock ?? true,
        isBestSeller: isBestSeller ?? false,
        isFeatured: isFeatured ?? false,
        specifications: {
          create: sanitizedSpecifications,
        },
        documents: {
          create: sanitizedDocuments,
        },
        images: imagePaths.length
          ? { create: imagePaths.map((p) => ({ imageUrl: p })) }
          : undefined,
        applications: validateString(applications) ? applications : undefined,
        safetyInfo: validateString(safetyInfo) ? safetyInfo : undefined,
      },
      include: {
        subCategory: true,
        specifications: true,
        images: true,
        documents: true,
      },
    });

    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   UPDATE PRODUCT (PUT)
========================= */
export async function PUT(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let id,
      name,
      shortDescription,
      description,
      casNumber,
      molecularFormula,
      molecularWeight,
      price,
      stock,
      subCategoryId,
      specifications,
      documents,
      applications,
      safetyInfo;

    let imagePaths: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();

      id = formData.get("id")?.toString();
      name = formData.get("name")?.toString();
      shortDescription = formData.get("shortDescription")?.toString();
      description = formData.get("description")?.toString();
      casNumber = formData.get("casNumber")?.toString();
      molecularFormula = formData.get("molecularFormula")?.toString();
      molecularWeight = formData.get("molecularWeight")?.toString();
      price = formData.get("price")?.toString();
      stock = formData.get("stock")?.toString();
      subCategoryId = formData.get("subCategoryId")?.toString();
      applications = formData.get("applications")?.toString();
      safetyInfo = formData.get("safetyInfo")?.toString();

      const specs = formData.get("specifications")?.toString();
      specifications = specs ? JSON.parse(specs) : [];

      const docs = formData.get("documents")?.toString();
      documents = docs ? JSON.parse(docs) : [];

      const files = formData.getAll("images");

      const uploadDir = path.join(process.cwd(), "public/uploads");
      await mkdir(uploadDir, { recursive: true });

      for (const f of files) {
        if (f instanceof File && f.size > 0) {
          const bytes = await f.arrayBuffer();
          const buffer = Buffer.from(bytes);
          const fileName = `${Date.now()}-${f.name.replace(/\s/g, "-")}`;
          const filePath = path.join(uploadDir, fileName);
          await writeFile(filePath, buffer);
          imagePaths.push(`/uploads/${fileName}`);
        }
      }
    } else {
      const body = await req.json();

      ({
        id,
        name,
        shortDescription,
        description,
        casNumber,
        molecularFormula,
        molecularWeight,
        price,
        stock,
        subCategoryId,
        specifications,
        documents,
        applications,
        safetyInfo,
      } = body);

      if (Array.isArray(body.images)) imagePaths = body.images;
    }

    if (!id || !validateString(name) || !subCategoryId) {
      return NextResponse.json(
        { error: "Product id, name and subcategory are required" },
        { status: 400 }
      );
    }

    const parsedId = sanitizeNumber(id);
    const parsedPrice = sanitizeNumber(price);
    const parsedStock = sanitizeNumber(stock);
    const parsedCategoryId = sanitizeNumber(subCategoryId);

    if (parsedId === null) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
    }

    if (price !== undefined && parsedPrice === null) {
      return NextResponse.json({ error: "Please enter a valid price" }, { status: 400 });
    }

    if (stock !== undefined && parsedStock === null) {
      return NextResponse.json({ error: "Please enter a valid stock quantity" }, { status: 400 });
    }

    if (parsedCategoryId === null) {
      return NextResponse.json(
        { error: "Please select a valid subcategory" },
        { status: 400 }
      );
    }

    const sanitizedSpecifications = Array.isArray(specifications)
      ? specifications.map((spec: any) => ({
          parameter: String(spec?.parameter || "").trim(),
          value: String(spec?.value || "").trim(),
        }))
      : [];

    if (sanitizedSpecifications.some((spec) => !spec.parameter || !spec.value)) {
      return NextResponse.json(
        { error: "Every specification requires a parameter and value" },
        { status: 400 }
      );
    }

    const sanitizedDocuments = Array.isArray(documents)
      ? documents.map((doc: any) => ({
          name: String(doc?.name || "").trim(),
          fileUrl: String(doc?.fileUrl || "").trim(),
          type: normalizeDocumentType(doc?.type),
        }))
      : [];

    if (sanitizedDocuments.some((doc) => !doc.name || !doc.fileUrl)) {
      return NextResponse.json(
        { error: "Every document requires a name and file URL" },
        { status: 400 }
      );
    }

    await prisma.productSpecification.deleteMany({
      where: { productId: parsedId },
    });
    await prisma.productDocument.deleteMany({
      where: { productId: parsedId },
    });

    const product = await prisma.product.update({
      where: { id: parsedId },
      data: {
        name: name.trim(),
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        shortDescription: validateString(shortDescription) ? shortDescription : undefined,
        description: validateString(description) ? description : undefined,
        casNumber: validateString(casNumber) ? casNumber : undefined,
        molecularFormula: validateString(molecularFormula) ? molecularFormula : undefined,
        molecularWeight: sanitizeNumber(molecularWeight),
        price: parsedPrice ?? undefined,
        stock: parsedStock ?? undefined,
        subCategoryId: parsedCategoryId,
        specifications: {
          create: sanitizedSpecifications,
        },
        documents: {
          create: sanitizedDocuments,
        },
        applications: validateString(applications) ? applications : undefined,
        safetyInfo: validateString(safetyInfo) ? safetyInfo : undefined,
      },
      include: {
        subCategory: true,
        specifications: true,
        images: true,
        documents: true,
      },
    });

    // If new images were uploaded, create them
    if (imagePaths.length > 0) {
      await prisma.productImage.createMany({
        data: imagePaths.map((p) => ({ imageUrl: p, productId: parsedId })),
      });
    }
    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE PRODUCT (DELETE)
========================= */
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   GET ALL PRODUCTS (GET)
========================= */
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        subCategory: true,
        specifications: true,
        images: true,
        documents: true,
      },
      orderBy: { id: "desc" },
    });

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}