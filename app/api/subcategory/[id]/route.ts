import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: any) {
  try {
    const id = Number(context.params?.id);
    const body = await req.formData();

    const name = body.get("name")?.toString();
    const description = body.get("description")?.toString();

    if (!id) {
      return Response.json(
        { error: "Invalid ID" },
        { status: 400 }
      );
    }

    const updated = await prisma.category.update({
      where: { id },
      data: {
        name,
        description,
      },
    });

    return Response.json(updated);
  } catch (err: any) {
    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}