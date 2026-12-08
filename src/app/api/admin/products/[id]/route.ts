import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateProductSchema } from "@/lib/validations";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(parsed.data.title !== undefined && { title: parsed.data.title.trim() }),
        ...(parsed.data.description !== undefined && {
          description: parsed.data.description.trim(),
        }),
        ...(parsed.data.priceUsd !== undefined && { priceUsd: parsed.data.priceUsd }),
        ...(parsed.data.category !== undefined && { category: parsed.data.category }),
        ...(parsed.data.imageUrl !== undefined && {
          imageUrl: parsed.data.imageUrl.trim(),
        }),
        ...(parsed.data.demoUrl !== undefined && {
          demoUrl: parsed.data.demoUrl?.trim() || null,
        }),
        ...(parsed.data.deliveryContent !== undefined && {
          deliveryContent: parsed.data.deliveryContent.trim(),
        }),
        ...(parsed.data.deliveryFilePath !== undefined && {
          deliveryFilePath: parsed.data.deliveryFilePath?.trim() || null,
        }),
        ...(parsed.data.deliveryFileName !== undefined && {
          deliveryFileName: parsed.data.deliveryFileName?.trim() || null,
        }),
        ...(parsed.data.stock !== undefined && { stock: parsed.data.stock }),
        ...(parsed.data.buildStatus !== undefined && {
          buildStatus: parsed.data.buildStatus,
        }),
        ...(parsed.data.isActive !== undefined && { isActive: parsed.data.isActive }),
      },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("PATCH /api/admin/products/[id] error:", error);
    return NextResponse.json({ error: "មិនអាចកែប្រែផលិតផលបានទេ" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const { id } = await context.params;

    const orderItemCount = await prisma.orderItem.count({
      where: { productId: id },
    });

    if (orderItemCount > 0) {
      // Soft-disable if referenced by historical orders
      await prisma.product.update({
        where: { id },
        data: { isActive: false },
      });
      return NextResponse.json({
        message: "ផលិតផលមានប្រវត្តិការបញ្ជាទិញ ដូច្នេះត្រូវបានបិទការបង្ហាញ (Deactivated)",
        softDeleted: true,
      });
    }

    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: "បានលុបផលិតផលដោយជោគជ័យ" });
  } catch (error) {
    console.error("DELETE /api/admin/products/[id] error:", error);
    return NextResponse.json({ error: "មិនអាចលុបផលិតផលបានទេ" }, { status: 500 });
  }
}
