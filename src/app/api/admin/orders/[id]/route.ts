import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateOrderStatusSchema } from "@/lib/validations";
import { assignVaultAccountsInTx } from "@/lib/account-vault";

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
    const parsed = updateOrderStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "ស្ថានភាពការបង់ប្រាក់មិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const order = await prisma.$transaction(async (tx) => {
      const updated = await tx.order.update({
        where: { id },
        data: {
          paymentStatus: parsed.data.paymentStatus,
          ...(parsed.data.paymentStatus === "APPROVED"
            ? { paidAt: new Date() }
            : {}),
        },
      });
      if (parsed.data.paymentStatus === "APPROVED") {
        await assignVaultAccountsInTx(tx, updated.id, updated.orderCode);
      }
      return tx.order.findUniqueOrThrow({
        where: { id },
        include: {
          items: {
            include: {
              product: { select: { id: true, title: true } },
            },
          },
        },
      });
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error("PATCH /api/admin/orders/[id] error:", error);
    return NextResponse.json(
      { error: "មិនអាចធ្វើបច្ចុប្បន្នភាពស្ថានភាពការបញ្ជាទិញបានទេ" },
      { status: 500 }
    );
  }
}
