import { prisma } from "@/lib/prisma";

// DELETE CATEGORY (BLOCK if subcategories exist)
export async function DELETE(req: Request, context: any) {
  const id = Number(context.params?.id);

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