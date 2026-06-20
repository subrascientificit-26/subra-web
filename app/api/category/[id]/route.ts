import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";

function parseIdFromReq(req: Request, context: any) {
  const paramId = context?.params?.id;

  if (paramId) {
    const n = Number(paramId);
    if (!Number.isNaN(n)) return n;
  }

  try {
    const url = new URL(req.url);
    const parts = url.pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1];
    const n = Number(last);
    if (!Number.isNaN(n)) return n;
  } catch (e) {
    // ignore
  }

  return null;
}

export async function GET(req: Request, context: any) {
  const id = parseIdFromReq(req, context);

  if (!id) {
    return Response.json({ error: "Invalid ID" }, { status: 400 });
  }

  const category = await prisma.category.findUnique({
    where: { id },
    include: { subcategories: true },
  });

  if (!category) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json(category);
}

// DELETE CATEGORY (BLOCK if subcategories exist)
export async function DELETE(req: Request, context: any) {
  const auth = await requireAdmin(req);
  if (auth instanceof NextResponse) return auth;

  const id = parseIdFromReq(req, context);

  if (!id) return Response.json({ error: "Invalid ID" }, { status: 400 });

  const category = await prisma.category.findUnique({
    where: { id },
    include: { subcategories: true },
  });

  if (!category) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  if (category.subcategories.length > 0) {
    return Response.json(
      { error: "Cannot delete category with subcategories" },
      { status: 400 }
    );
  }

  await prisma.category.delete({
    where: { id },
  });

  return Response.json({ message: "Category deleted" });
}