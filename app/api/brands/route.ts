import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { validateBrandInput } from "@/lib/brands";
import { saveBrandImage, saveBrandPdf, deleteBrandFile } from "@/lib/brandFiles";
import { emitRealtimeUpdate } from "@/lib/realtime";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = await requireAuth(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim() || searchParams.get("q")?.trim() || "";

    const where = search
      ? {
          OR: [
            { name: { contains: search } },
            { description: { contains: search } },
          ],
        }
      : {};

    const brands = await prisma.brand.findMany({
      where,
      orderBy: { name: "asc" },
    });

    return NextResponse.json(brands);
  } catch (error) {
    console.error("Brands GET error:", error);
    return NextResponse.json(
      { error: "Failed to load brands" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const formData = await req.formData();
    const name = formData.get("name")?.toString();
    const description = formData.get("description")?.toString();
    const url = formData.get("url")?.toString();

    const validation = validateBrandInput({ name, description, url });
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors[0], errors: validation.errors },
        { status: 400 }
      );
    }

    const existing = await prisma.brand.findUnique({
      where: { name: validation.data.name },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { error: `Brand "${validation.data.name}" already exists.` },
        { status: 409 }
      );
    }

    let imagePath: string | null = null;
    let pdfPath: string | null = null;

    const imageFile = formData.get("image");
    if (imageFile instanceof File && imageFile.size > 0) {
      imagePath = await saveBrandImage(imageFile);
    }

    const pdfFile = formData.get("pdf");
    if (pdfFile instanceof File && pdfFile.size > 0) {
      pdfPath = await saveBrandPdf(pdfFile);
    }

    const created = await prisma.brand.create({
      data: {
        name: validation.data.name,
        description: validation.data.description,
        url: validation.data.url,
        image: imagePath,
        pdf: pdfPath,
      },
    });

    emitRealtimeUpdate(["brands"], "brand-created");

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Brand POST error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create brand" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const formData = await req.formData();
    const id = Number(formData.get("id"));

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: "Valid brand ID is required" },
        { status: 400 }
      );
    }

    const existing = await prisma.brand.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Brand not found" },
        { status: 404 }
      );
    }

    const name = formData.get("name")?.toString();
    const description = formData.get("description")?.toString();
    const url = formData.get("url")?.toString();

    const validation = validateBrandInput({ name, description, url });
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors[0], errors: validation.errors },
        { status: 400 }
      );
    }

    // Check name collision with another brand
    const collision = await prisma.brand.findFirst({
      where: {
        name: validation.data.name,
        id: { not: id },
      },
      select: { id: true },
    });

    if (collision) {
      return NextResponse.json(
        { error: `Brand "${validation.data.name}" already exists.` },
        { status: 409 }
      );
    }

    let imagePath = existing.image;
    let pdfPath = existing.pdf;

    const removeImage = formData.get("removeImage") === "true";
    if (removeImage && imagePath) {
      await deleteBrandFile(imagePath);
      imagePath = null;
    }

    const imageFile = formData.get("image");
    if (imageFile instanceof File && imageFile.size > 0) {
      if (imagePath) await deleteBrandFile(imagePath);
      imagePath = await saveBrandImage(imageFile);
    }

    const removePdf = formData.get("removePdf") === "true";
    if (removePdf && pdfPath) {
      await deleteBrandFile(pdfPath);
      pdfPath = null;
    }

    const pdfFile = formData.get("pdf");
    if (pdfFile instanceof File && pdfFile.size > 0) {
      if (pdfPath) await deleteBrandFile(pdfPath);
      pdfPath = await saveBrandPdf(pdfFile);
    }

    const updated = await prisma.brand.update({
      where: { id },
      data: {
        name: validation.data.name,
        description: validation.data.description,
        url: validation.data.url,
        image: imagePath,
        pdf: pdfPath,
      },
    });

    emitRealtimeUpdate(["brands"], "brand-updated");

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Brand PUT error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update brand" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(req.url);
    const paramId = searchParams.get("id");
    let id = paramId ? Number(paramId) : null;

    if (!id || Number.isNaN(id)) {
      try {
        const body = await req.json();
        id = Number(body?.id);
      } catch {
        // No body
      }
    }

    if (!id || !Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: "Valid brand ID is required" },
        { status: 400 }
      );
    }

    const brand = await prisma.brand.findUnique({
      where: { id },
    });

    if (!brand) {
      return NextResponse.json(
        { error: "Brand not found" },
        { status: 404 }
      );
    }

    if (brand.image) await deleteBrandFile(brand.image);
    if (brand.pdf) await deleteBrandFile(brand.pdf);

    await prisma.brand.delete({
      where: { id },
    });

    emitRealtimeUpdate(["brands"], "brand-deleted");

    return NextResponse.json({ success: true, message: "Brand deleted successfully." });
  } catch (error) {
    console.error("Brand DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete brand" },
      { status: 500 }
    );
  }
}
