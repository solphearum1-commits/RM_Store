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
      _count: {
        select: {
          accountVault: { where: { isUsed: false } },
        },
      },
    },
  });

  const formatted = products.map(({ _count, ...p }) => ({
    ...p,
    hasPreloadedAccounts: (_count?.accountVault ?? 0) > 0,
  }));

  return <StorefrontClient initialProducts={formatted} />;
}
