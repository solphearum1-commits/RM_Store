import React from "react";
import { prisma } from "@/lib/prisma";
import { StorefrontClient } from "@/components/storefront-client";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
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
    },
  });

  return <StorefrontClient initialProducts={products} />;
}
