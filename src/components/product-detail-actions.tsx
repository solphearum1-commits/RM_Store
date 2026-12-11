"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ShoppingCart, Zap, ExternalLink, MessageCircle } from "lucide-react";
import { useCart, CartProduct } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { QuickBuyModal } from "@/components/quick-buy-modal";
import { getBuildStatusInfo } from "@/lib/utils";

const TELEGRAM_SUPPORT =
  process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT || "khmerdigital_store_bot";

export function ProductDetailActions({
  product,
  demoUrl,
  buildStatus = "CREATED",
}: {
  product: CartProduct;
  demoUrl: string | null;
  buildStatus?: string;
}) {
  const { addItem } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [quickBuyOpen, setQuickBuyOpen] = useState(false);
  const isService = product.category === "SERVICE";
  const isAccount = product.category === "ACCOUNT";
  const statusInfo = getBuildStatusInfo(buildStatus, product.category);
  const isUnavailable = !statusInfo.canBuy;
  const outOfStock = isAccount && product.stock <= 0;
  const cannotBuy = isUnavailable || outOfStock;

  const telegramUrl = `https://t.me/${TELEGRAM_SUPPORT.replace(
    /^@/,
    ""
  )}?start=support`;

  return (
    <>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button
          variant="primary"
          size="lg"
          disabled={cannotBuy}
          onClick={() => {
            if (!session?.user) {
              router.push("/login");
              return;
            }
            setQuickBuyOpen(true);
          }}
          className="flex-1 min-w-[180px]"
        >
          <Zap className="h-5 w-5" />
          {isUnavailable
            ? statusInfo.label
            : product.priceUsd <= 0
            ? "ទទួលឥតគិតថ្លៃ (Free)"
            : isService
            ? "កក់សេវាកម្ម (ស្កេន KHQR)"
            : "ទិញភ្លាម (ស្កេន KHQR)"}
        </Button>

        {isService || isUnavailable ? (
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[160px]"
          >
            <Button variant="secondary" size="lg" className="w-full">
              <MessageCircle className="h-5 w-5 text-sky-500" />
              ឆាតសួរតាម Telegram
            </Button>
          </a>
        ) : (
          <Button
            variant="secondary"
            size="lg"
            disabled={cannotBuy}
            onClick={() => {
              if (!session?.user) {
                router.push("/login");
                return;
              }
              addItem(product, 1);
            }}
            className="flex-1 min-w-[160px]"
          >
            <ShoppingCart className="h-5 w-5" />
            ដាក់ចូលកន្ត្រក
          </Button>
        )}

        {demoUrl && (
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg">
              <ExternalLink className="h-4 w-4" />
              សាកល្បង Demo
            </Button>
          </a>
        )}
      </div>

      <QuickBuyModal
        product={quickBuyOpen ? product : null}
        onClose={() => setQuickBuyOpen(false)}
      />
    </>
  );
}
