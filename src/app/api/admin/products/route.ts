import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { createProductSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/admin/products error:", error);
    return NextResponse.json({ error: "មិនអាចទាញយកផលិតផលបានទេ" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យផលិតផលមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const baseSlug = parsed.data.slug
      ? slugify(parsed.data.slug)
      : slugify(parsed.data.title);

    let slug = baseSlug;
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) {
      slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    const product = await prisma.product.create({
      data: {
        title: parsed.data.title.trim(),
        slug,
        description: parsed.data.description.trim(),
        priceUsd: parsed.data.priceUsd,
        category: parsed.data.category,
        imageUrl: parsed.data.imageUrl.trim(),
        demoUrl: parsed.data.demoUrl?.trim() || null,
        deliveryContent:
          parsed.data.deliveryContent?.trim() ||
          (parsed.data.deliveryFileName
            ? `សូមចុចប៊ូតុងទាញយកឯកសារ ZIP (${parsed.data.deliveryFileName}) ខាងក្រោម។`
            : ""),
        deliveryFilePath: parsed.data.deliveryFilePath?.trim() || null,
        deliveryFileName: parsed.data.deliveryFileName?.trim() || null,
        stock: parsed.data.stock,
        buildStatus: parsed.data.buildStatus,
        isActive: parsed.data.isActive,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    return NextResponse.json({ error: "មិនអាចបង្កើតផលិតផលបានទេ" }, { status: 500 });
  }
}
