import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/* =========================
   GET SINGLE PRODUCT
========================= */
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(params.id) },
      include: {
        categories: true,
        specs: true,
        images: true,
        documents: true,
      },
    });

    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   UPDATE PRODUCT
========================= */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const {
      name,
      description,
      price,
      stock,
      sku,
      categories,
      specs,
      images,
      documents,
    } = body;

    const id = Number(params.id);

    // STEP 1: delete old relations
    await prisma.productCategoryMapping.deleteMany({ where: { productId: id } });
    await prisma.productSpecification.deleteMany({ where: { productId: id } });
    await prisma.productImage.deleteMany({ where: { productId: id } });
    await prisma.productDocument.deleteMany({ where: { productId: id } });

    // STEP 2: update product
    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        stock,
        sku,

        categories: {
          create: categories?.map((c: any) => ({
            categoryId: c.categoryId,
            subCategoryId: c.subCategoryId,
          })),
        },

        specs: {
          create: specs?.map((s: any) => ({
            key: s.key,
            value: s.value,
          })),
        },

        images: {
          create: images?.map((img: any) => ({
            url: img.url,
            isPrimary: img.isPrimary,
          })),
        },

        documents: {
          create: documents?.map((doc: any) => ({
            name: doc.name,
            fileUrl: doc.fileUrl,
            fileType: doc.fileType,
          })),
        },
      },
      include: {
        categories: true,
        specs: true,
        images: true,
        documents: true,
      },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE PRODUCT
========================= */
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.product.delete({
      where: { id: Number(params.id) },
    });

    return NextResponse.json({
      message: "Deleted successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}