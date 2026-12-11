import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  try {
    const { orderCode } = await context.params;
    const order = await prisma.order.findUnique({
      where: { orderCode: orderCode.trim().toUpperCase() },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
                category: true,
                imageUrl: true,
                deliveryContent: true,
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

    return NextResponse.json({
      order: {
        id: order.id,
        orderCode: order.orderCode,
        customerName: order.customerName,
        customerTelegram: order.customerTelegram,
        totalUsd: order.totalUsd,
        totalKhr: order.totalKhr,
        paymentStatus: order.paymentStatus,
        createdAt: order.createdAt,
        items: order.items.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          priceUsd: item.priceUsd,
          deliveredAccount:
            order.paymentStatus === "APPROVED" ? item.deliveredAccount : null,
          product: {
            id: item.product.id,
            title: item.product.title,
            slug: item.product.slug,
            category: item.product.category,
            imageUrl: item.product.imageUrl,
            deliveryContent:
              order.paymentStatus === "APPROVED"
                ? item.product.deliveryContent
                : null,
            deliveryFileName:
              order.paymentStatus === "APPROVED" && item.product.deliveryFilePath
                ? item.product.deliveryFileName || "download.zip"
                : null,
          },
        })),
      },
    });
  } catch (error) {
    console.error("GET /api/orders/[orderCode] error:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការស្វែងរកការបញ្ជាទិញ" },
      { status: 500 }
    );
  }
}
