import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  context: { params: Promise<{ orderCode: string; productId: string }> }
) {
  try {
    const { orderCode, productId } = await context.params;

    const order = await prisma.order.findUnique({
      where: { orderCode: orderCode.trim().toUpperCase() },
      include: {
        items: {
          where: { productId },
          include: {
            product: {
              select: {
                id: true,
                title: true,
                deliveryFilePath: true,
                deliveryFileName: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "រកមិនឃើញលេខកូដបញ្ជាទិញនេះទេ" },
        { status: 404 }
      );
    }

    if (order.paymentStatus !== "APPROVED") {
      return NextResponse.json(
        { error: "ការបញ្ជាទិញនេះមិនទាន់ត្រូវបានអនុម័តការបង់ប្រាក់នៅឡើយទេ" },
        { status: 403 }
      );
    }

    const orderItem = order.items[0];
    if (!orderItem || !orderItem.product.deliveryFilePath) {
      return NextResponse.json(
        { error: "មិនមានឯកសារ ZIP សម្រាប់ទាញយកទេ" },
        { status: 404 }
      );
    }

    // Guard against path traversal
    const safeStoredName = path.basename(orderItem.product.deliveryFilePath);

    let fileBuffer: Buffer | null = null;

    // 1. Try Neon PostgreSQL cloud storage first (works 100% on Vercel Serverless)
    const dbFile = await prisma.deliverableFile.findUnique({
      where: { fileKey: safeStoredName },
      select: { data: true },
    });
    if (dbFile?.data) {
      fileBuffer = Buffer.from(dbFile.data);
    } else {
      // 2. Fallback to local disk storage (for local dev)
      const fullPath = path.join(
        process.cwd(),
        "storage",
        "deliverables",
        safeStoredName
      );
      fileBuffer = await readFile(fullPath);
    }

    const downloadName =
      orderItem.product.deliveryFileName || `${orderCode}-download.zip`;
    const asciiFallback = downloadName.replace(/[^\x20-\x7E]/g, "_");

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodeURIComponent(
          downloadName
        )}`,
        "Content-Length": String(fileBuffer.length),
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("GET /api/orders/[orderCode]/download/[productId] error:", error);
    return NextResponse.json(
      { error: "មិនអាចទាញយកឯកសារ ZIP បានទេ" },
      { status: 500 }
    );
  }
}
