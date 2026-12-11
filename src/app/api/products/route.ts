import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const q = searchParams.get("q")?.trim();

    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (category && category !== "ALL") {
      where.category = category;
    }

    if (q) {
      where.OR = [
        { title: { contains: q } },
        { description: { contains: q } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        priceUsd: true,
        category: true,
        imageUrl: true,
        demoUrl: true,
        stock: true,
        buildStatus: true,
        isActive: true,
        createdAt: true,
        _count: {
          select: {
            accountVault: { where: { isUsed: false } },
          },
        },
        // deliveryContent is intentionally omitted from public listing
      },
    });

    const formatted = products.map(({ _count, ...p }) => ({
      ...p,
      hasPreloadedAccounts: (_count?.accountVault ?? 0) > 0,
    }));

    return NextResponse.json({ products: formatted });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "មិនអាចទាញយកបញ្ជីផលិតផលបានទេ" },
      { status: 500 }
    );
  }
}
