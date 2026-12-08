import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const product = await prisma.product.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
        isActive: true,
      },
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
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "រកមិនឃើញផលិតផលនេះទេ" },
        { status: 404 }
      );
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("GET /api/products/[slug] error:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការទាញយកទិន្នន័យផលិតផល" },
      { status: 500 }
    );
  }
}
