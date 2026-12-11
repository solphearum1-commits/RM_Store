import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { syncProductStockFromVault } from "@/lib/account-vault";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const items = await prisma.accountStockItem.findMany({
      where: { productId: id },
      orderBy: [{ isUsed: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({
      items,
      availableCount: items.filter((i) => !i.isUsed).length,
      usedCount: items.filter((i) => i.isUsed).length,
    });
  } catch (error) {
    console.error("GET /api/admin/products/[id]/accounts error:", error);
    return NextResponse.json(
      { error: "មិនអាចទាញយកបញ្ជីអាខោនបានទេ" },
      { status: 500 }
    );
  }
}

export async function POST(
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
    const rawText = String(body.accountsText || "");

    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return NextResponse.json(
        { error: "សូមបញ្ចូលអាខោន Gmail យ៉ាងតិច ១ ជួរ" },
        { status: 400 }
      );
    }

    await prisma.accountStockItem.createMany({
      data: lines.map((credentials) => ({
        productId: id,
        credentials,
      })),
    });

    const availableCount = await syncProductStockFromVault(id);

    return NextResponse.json(
      { addedCount: lines.length, availableCount },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/products/[id]/accounts error:", error);
    return NextResponse.json(
      { error: "មិនអាចបន្ថែមអាខោនបានទេ" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const { searchParams } = new URL(req.url);
    const accountId = searchParams.get("accountId");

    if (!accountId) {
      return NextResponse.json({ error: "ខ្វះ accountId" }, { status: 400 });
    }

    await prisma.accountStockItem.deleteMany({
      where: { id: accountId, productId: id, isUsed: false },
    });

    const availableCount = await syncProductStockFromVault(id);
    return NextResponse.json({ ok: true, availableCount });
  } catch (error) {
    console.error("DELETE /api/admin/products/[id]/accounts error:", error);
    return NextResponse.json(
      { error: "មិនអាចលុបអាខោនបានទេ" },
      { status: 500 }
    );
  }
}
