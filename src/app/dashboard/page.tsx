import React from "react";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CustomerDashboardClient } from "@/components/customer-dashboard-client";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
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

  const serialized = orders.map((order) => ({
    id: order.id,
    orderCode: order.orderCode,
    totalUsd: order.totalUsd,
    totalKhr: order.totalKhr,
    paymentStatus: order.paymentStatus,
    createdAt: order.createdAt.toISOString(),
    items: order.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      priceUsd: item.priceUsd,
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
  }));

  return (
    <CustomerDashboardClient
      userName={session.user.name || "អតិថិជន"}
      userEmail={session.user.email || ""}
      isAdmin={session.user.role === "ADMIN"}
      orders={serialized}
    />
  );
}
