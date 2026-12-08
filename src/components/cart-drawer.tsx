"use client";

import React from "react";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useLang } from "@/context/lang-context";
import { Button } from "@/components/ui/button";
import { formatUsd, formatKhr } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalUsd,
    totalKhr,
  } = useCart();
  const { t } = useLang();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-card border-l border-border shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2 font-bold text-base">
            <ShoppingBag className="h-5 w-5 text-primary" />
            {t.cartTitle}
          </div>
          <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
              <div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center">
                <ShoppingBag className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="font-semibold">{t.cartEmpty}</p>
              <p className="text-sm text-muted-foreground">{t.cartEmptySub}</p>
              <Button variant="outline" onClick={closeCart}>
                {t.cartContinue}
              </Button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3.5 rounded-xl border border-border bg-background/60 p-3"
              >
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-20 w-24 rounded-lg object-cover shrink-0 border border-border"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-semibold line-clamp-2 leading-snug">
                      {product.title}
                    </h4>
                    <div className="mt-1 text-xs font-semibold text-primary">
                      {formatUsd(product.priceUsd)} •{" "}
                      <span className="text-muted-foreground font-normal">
                        {formatKhr(product.priceUsd)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-border bg-card">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1.5 hover:bg-accent rounded-l-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1.5 hover:bg-accent rounded-r-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="text-muted-foreground hover:text-destructive p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-card p-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t.cartTotalUsd}</span>
                <span className="text-lg font-bold text-primary">
                  {formatUsd(totalUsd)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t.cartTotalKhr}</span>
                <span className="font-semibold text-foreground">
                  {formatKhr(totalKhr, true)}
                </span>
              </div>
            </div>
            <Link href="/checkout" onClick={closeCart} className="block">
              <Button variant="primary" size="lg" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600">
                {t.cartCheckoutBtn}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
