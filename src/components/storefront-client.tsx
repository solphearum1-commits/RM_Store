"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Search,
  ShoppingCart,
  ExternalLink,
  Sparkles,
  Zap,
  ArrowDown,
  MessageCircle,
} from "lucide-react";
import { useCart, CartProduct } from "@/context/cart-context";
import {
  useLang,
  getCategoryLabel,
  getLocalizedBuildStatus,
} from "@/context/lang-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FieldInput } from "@/components/ui/field";
import { formatUsd, formatKhr } from "@/lib/utils";
import { CustomRequestForm } from "@/components/custom-request-form";
import { QuickBuyModal } from "@/components/quick-buy-modal";
import { TrustSections } from "@/components/trust-sections";

export interface PublicProduct extends CartProduct {
  description: string;
  demoUrl: string | null;
  buildStatus: string;
}

const CATEGORIES = ["ALL", "SOURCE_CODE", "ACCOUNT", "COURSE", "SERVICE"] as const;
const TELEGRAM_SUPPORT =
  process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT || "khmerdigital_store_bot";

function getOverlayCategoryClass(category: string) {
  switch (category) {
    case "SOURCE_CODE":
      return "bg-blue-600/95 text-white border border-blue-400/40 shadow-md";
    case "ACCOUNT":
      return "bg-purple-600/95 text-white border border-purple-400/40 shadow-md";
    case "COURSE":
      return "bg-emerald-600/95 text-white border border-emerald-400/40 shadow-md";
    case "SERVICE":
      return "bg-orange-500/95 text-white border border-orange-300/40 shadow-md";
    default:
      return "bg-slate-800/95 text-white border border-white/20 shadow-md";
  }
}

export function StorefrontClient({
  initialProducts,
}: {
  initialProducts: PublicProduct[];
}) {
  const { addItem } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const { lang, t } = useLang();
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickBuyProduct, setQuickBuyProduct] = useState<CartProduct | null>(null);

  function handleBuyClick(product: CartProduct) {
    if (!session?.user) {
      router.push("/login");
      return;
    }
    setQuickBuyProduct(product);
  }

  function handleAddToCartClick(product: CartProduct) {
    if (!session?.user) {
      router.push("/login");
      return;
    }
    addItem(product, 1);
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialProducts.filter((p) => {
      const matchCategory =
        selectedCategory === "ALL" || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Luxury Aurora Hero Section */}
      <section className="relative overflow-hidden border-b border-border/70 bg-dot-grid">
        {/* Multi-layer ambient aurora glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-80 w-[48rem] rounded-full bg-gradient-to-r from-blue-600/25 via-indigo-500/25 to-cyan-400/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-96 rounded-full bg-purple-500/15 blur-3xl"
        />

        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/85 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              {t.heroBadge}
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.18]">
              {t.heroTitle1}{" "}
              <span className="text-shimmer">{t.heroTitleAccent}</span>{" "}
              {t.heroTitle2}
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t.heroDesc}
            </p>

            {/* Frosted Glass Search Bar */}
            <div className="max-w-xl mx-auto p-1.5 rounded-2xl border border-border/80 bg-card/85 backdrop-blur-xl shadow-xl shadow-primary/5 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <FieldInput
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="pl-10 h-11 border-0 bg-transparent focus-visible:ring-0"
                />
              </div>
              <a href="#products">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-11 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-indigo-500/25"
                >
                  {t.browseBtn}
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </a>
            </div>

            {/* Quick popular search chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-1">
              <span className="text-muted-foreground font-medium">
                {t.popularLabel}
              </span>
              {[
                { label: "Portfolio", q: "Portfolio" },
                { label: "POS System", q: "POS" },
                { label: "Gemini Pro", q: "Gemini" },
                { label: "Food PHP", q: "PHP" },
                { label: "Telegram Bot", q: "Telegram" },
              ].map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag.q);
                    setSelectedCategory("ALL");
                  }}
                  className="rounded-full border border-border/80 bg-card/85 backdrop-blur-xs px-3 py-1 font-semibold text-foreground/80 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                >
                  #{tag.label}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="rounded-full px-2.5 py-1 text-destructive hover:underline font-semibold"
                >
                  {t.clear}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section id="products" className="container py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {t.catalogTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{t.catalogSub}</p>
          </div>

          {/* Sleek Category Filter Bar */}
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-xs shadow-xs">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20"
                      : "text-foreground/75 hover:text-primary hover:bg-accent/60"
                  }`}
                >
                  {getCategoryLabel(cat, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card p-14 text-center space-y-2">
            <p className="font-bold text-base">{t.emptyTitle}</p>
            <p className="text-sm text-muted-foreground">{t.emptySub}</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const isService = product.category === "SERVICE";
              const isAccount = product.category === "ACCOUNT";
              const statusInfo = getLocalizedBuildStatus(
                product.buildStatus,
                product.category,
                lang
              );
              const isUnavailable = !statusInfo.canBuy;
              const outOfStock = isAccount && product.stock <= 0;
              const cannotBuy = isUnavailable || outOfStock;
              const telegramUrl = `https://t.me/${TELEGRAM_SUPPORT.replace(
                /^@/,
                ""
              )}?start=support`;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/45 transition-all duration-300"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative block aspect-[5/3] overflow-hidden bg-muted"
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold backdrop-blur-xs ${getOverlayCategoryClass(
                          product.category
                        )}`}
                      >
                        {getCategoryLabel(product.category, lang)}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur-xs ${
                          isUnavailable
                            ? statusInfo.overlayClass
                            : outOfStock
                            ? "bg-rose-600/95 border border-rose-300/40"
                            : statusInfo.overlayClass
                        }`}
                      >
                        {isUnavailable
                          ? statusInfo.label
                          : outOfStock
                          ? t.outOfStock
                          : statusInfo.label}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-4 space-y-3">
                    <Link href={`/products/${product.slug}`} className="block">
                      <h3 className="font-bold text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {product.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-muted-foreground line-clamp-2 flex-1 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="pt-2.5 border-t border-border/70 flex items-baseline justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          {product.priceUsd <= 0 ? (
                            <span className="inline-flex items-center rounded-lg bg-emerald-500/15 px-2.5 py-0.5 text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                              ឥតគិតថ្លៃ (FREE)
                            </span>
                          ) : (
                            <span className="text-lg font-extrabold text-primary">
                              {formatUsd(product.priceUsd)}
                            </span>
                          )}
                          {isService && (
                            <Badge tone="amber" className="text-[10px] px-2 py-0">
                              {t.bookingBadge}
                            </Badge>
                          )}
                        </div>
                        <span className="block text-xs text-muted-foreground mt-0.5">
                          {product.priceUsd <= 0 ? "ទាញយកភ្លាមៗ ដោយមិនបាច់បង់ប្រាក់" : `≈ ${formatKhr(product.priceUsd)}`}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        {product.demoUrl && (
                          <a
                            href={product.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {t.tryDemo}
                          </a>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            product.stock > 0
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {product.stock > 0
                            ? lang === "km"
                              ? `ស្តុក៖ ${product.stock}`
                              : `Stock: ${product.stock}`
                            : t.outOfStock}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <Button
                        variant="primary"
                        size="sm"
                        className={`flex-1 rounded-xl ${
                          !cannotBuy
                            ? product.priceUsd <= 0
                              ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-95 shadow-sm shadow-emerald-500/20"
                              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 shadow-sm shadow-indigo-500/20"
                            : ""
                        }`}
                        disabled={cannotBuy}
                        onClick={() => handleBuyClick(product)}
                      >
                        <Zap className="h-4 w-4" />
                        {isUnavailable
                          ? statusInfo.label
                          : product.priceUsd <= 0
                          ? "ទទួលឥតគិតថ្លៃ (Free)"
                          : isService
                          ? t.bookServiceKhqr
                          : t.buyNowKhqr}
                      </Button>

                      {isService || isUnavailable ? (
                        <a
                          href={telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={t.chatAsk}
                        >
                          <Button variant="outline" size="sm" className="rounded-xl">
                            <MessageCircle className="h-4 w-4 text-sky-500" />
                            <span className="hidden sm:inline">{t.chatAsk}</span>
                          </Button>
                        </a>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={cannotBuy}
                          title={t.addToCartTitle}
                          onClick={() => handleAddToCartClick(product)}
                          className="rounded-xl"
                        >
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* How-It-Works & FAQ Sections */}
      <TrustSections />

      {/* Custom Request Section */}
      <CustomRequestForm />

      {/* 1-Click Instant KHQR Buy Modal */}
      <QuickBuyModal
        product={quickBuyProduct}
        onClose={() => setQuickBuyProduct(null)}
      />
    </div>
  );
}
