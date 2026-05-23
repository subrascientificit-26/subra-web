import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

function parseNumber(value: unknown) {
  if (value === undefined || value === null || value === "") return null;

  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? null : numberValue;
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
  try {
    const { id: idParam } = await params;
    const body = await req.json();
    const id = Number(idParam);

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
        isInStock: typeof body?.isInStock === "boolean" ? body.isInStock : undefined,
        isBestSeller: typeof body?.isBestSeller === "boolean" ? body.isBestSeller : undefined,
        isFeatured: typeof body?.isFeatured === "boolean" ? body.isFeatured : undefined,
        isFavorite: typeof body?.isFavorite === "boolean" ? body.isFavorite : undefined,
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

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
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