import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, CheckCircle2, Lock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS, formatUsd, formatKhr, getBuildStatusInfo } from "@/lib/utils";
import { ProductDetailActions } from "@/components/product-detail-actions";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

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
      _count: {
        select: {
          accountVault: { where: { isUsed: false } },
        },
      },
    },
  });

  if (!product) {
    notFound();
  }

  const { _count, ...productData } = product;
  const productWithVault = {
    ...productData,
    hasPreloadedAccounts: (_count?.accountVault ?? 0) > 0,
  };

  const statusInfo = getBuildStatusInfo(product.buildStatus, product.category);

  return (
    <div className="container py-10 space-y-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        ត្រឡប់ទៅហាងទំនិញ
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 items-start">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full aspect-[5/3] object-cover"
          />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blue">
              {CATEGORY_LABELS[product.category] || product.category}
            </Badge>
            <Badge
              tone={
                !statusInfo.canBuy
                  ? statusInfo.badgeTone
                  : product.category === "ACCOUNT" && product.stock <= 0
                  ? "red"
                  : statusInfo.badgeTone
              }
            >
              {!statusInfo.canBuy
                ? statusInfo.label
                : product.category === "ACCOUNT" && product.stock <= 0
                ? "អស់ស្តុកបណ្តោះអាសន្ន"
                : statusInfo.label}
            </Badge>
            {product.category === "SERVICE" && (
              <Badge tone="amber">ប្រាក់កក់ (Booking)</Badge>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold leading-snug">
            {product.title}
          </h1>

          <div className="rounded-xl border border-border bg-card p-4 flex flex-wrap items-baseline gap-4">
            {product.priceUsd <= 0 ? (
              <>
                <span className="inline-flex items-center rounded-xl bg-emerald-500/15 px-3 py-1 text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  ឥតគិតថ្លៃ (FREE)
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  ទាញយក / ទទួលភ្លាមៗ ដោយមិនបាច់បង់ប្រាក់
                </span>
              </>
            ) : (
              <>
                <span className="text-3xl font-extrabold text-primary">
                  {formatUsd(product.priceUsd)}
                </span>
                <span className="text-base font-semibold text-muted-foreground">
                  ≈ {formatKhr(product.priceUsd)}
                </span>
              </>
            )}
            <span
              className={`ml-auto inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${
                product.stock > 0
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
              }`}
            >
              {product.stock > 0 ? `ស្តុកនៅសល់៖ ${product.stock}` : "អស់ស្តុក"}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground">
              ព័ត៌មានលម្អិតអំពីផលិតផល
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          <ProductDetailActions
            product={productWithVault}
            demoUrl={product.demoUrl}
            buildStatus={product.buildStatus}
          />

          <div className="rounded-xl bg-muted/60 border border-border p-4 space-y-2 text-xs text-muted-foreground">
            <p className="flex items-center gap-2 font-medium text-foreground">
              <Lock className="h-4 w-4 text-primary" />
              តំណទាញយក / ព័ត៌មានអាខោននឹងបើកជូនដោយស្វ័យប្រវត្តិក្រោយ Admin អនុម័តការបង់ប្រាក់
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              គាំទ្រការទូទាត់តាម KHQR (ABA, ACLEDA, Wing, Bakong)
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-500" />
              មានជំនួយបច្ចេកទេសតាម Telegram ២៤/៧
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
