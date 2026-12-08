"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Package,
  Unlock,
  Lock,
  Copy,
  Check,
  ShoppingBag,
  ShieldCheck,
  Download,
  FileArchive,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatUsd, formatKhr, PAYMENT_STATUS_LABELS } from "@/lib/utils";

export interface CustomerOrderDTO {
  id: string;
  orderCode: string;
  totalUsd: number;
  totalKhr: number;
  paymentStatus: string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    priceUsd: number;
    product: {
      id: string;
      title: string;
      slug: string;
      category: string;
      imageUrl: string;
      deliveryContent: string | null;
      deliveryFileName: string | null;
    };
  }[];
}

export function CustomerDashboardClient({
  userName,
  userEmail,
  isAdmin,
  orders,
}: {
  userName: string;
  userEmail: string;
  isAdmin: boolean;
  orders: CustomerOrderDTO[];
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function getStatusTone(status: string) {
    if (status === "APPROVED") return "green" as const;
    if (status === "REJECTED") return "red" as const;
    return "amber" as const;
  }

  return (
    <div className="container py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            សួស្តី, {userName}
          </h1>
          <p className="text-sm text-muted-foreground">{userEmail}</p>
        </div>
        <div className="flex items-center gap-2.5">
          {isAdmin && (
            <Link href="/admin">
              <Button variant="secondary">
                <ShieldCheck className="h-4 w-4 text-primary" />
                ចូល Admin Dashboard
              </Button>
            </Link>
          )}
          <Link href="/">
            <Button variant="primary">
              <ShoppingBag className="h-4 w-4" />
              ទិញផលិតផលបន្ថែម
            </Button>
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Package className="h-5 w-5 text-primary" />
          ប្រវត្តិការបញ្ជាទិញ &amp; ទំនិញឌីជីថលរបស់ខ្ញុំ ({orders.length})
        </h2>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center space-y-3">
            <p className="font-semibold">អ្នកមិនទាន់មានការបញ្ជាទិញណាមួយនៅឡើយទេ</p>
            <p className="text-sm text-muted-foreground">
              ចាប់ផ្តើមស្វែងរក Source Code, អាខោន Gemini Pro ឬវគ្គសិក្សាថ្ងៃនេះ!
            </p>
            <Link href="/">
              <Button variant="primary">ទៅកាន់ហាងទំនិញ</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-base font-bold text-primary">
                      {order.orderCode}
                    </span>
                    <Badge tone={getStatusTone(order.paymentStatus)}>
                      {PAYMENT_STATUS_LABELS[order.paymentStatus] || order.paymentStatus}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleString("km-KH")}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">{formatUsd(order.totalUsd)}</span>
                    <span className="text-xs text-muted-foreground ml-2">
                      ({formatKhr(order.totalKhr, true)})
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-border bg-background/60 p-4 space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.title}
                          className="h-14 w-20 rounded-lg object-cover border border-border shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/products/${item.product.slug}`}
                            className="font-semibold text-sm hover:text-primary line-clamp-1"
                          >
                            {item.product.title}
                          </Link>
                          <p className="text-xs text-muted-foreground">
                            ចំនួន: {item.quantity} • តម្លៃ: {formatUsd(item.priceUsd)}
                          </p>
                        </div>
                      </div>

                      {order.paymentStatus === "APPROVED" &&
                      (item.product.deliveryContent || item.product.deliveryFileName) ? (
                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                              <Unlock className="h-4 w-4" />
                              ទំនិញត្រូវបានដោះសោ — សូមទាញយក ឬប្រើប្រាស់ព័ត៌មានខាងក្រោម
                            </span>
                            {item.product.deliveryContent && (
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(
                                    item.product.deliveryContent || ""
                                  );
                                  setCopiedId(item.id);
                                  setTimeout(() => setCopiedId(null), 2000);
                                }}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                              >
                                {copiedId === item.id ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" /> បានចម្លង
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" /> ចម្លងខ្លឹមសារ
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {item.product.deliveryFileName && (
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-card px-3.5 py-2.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <FileArchive className="h-5 w-5 text-primary shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold truncate">
                                    {item.product.deliveryFileName}
                                  </p>
                                  <p className="text-[11px] text-muted-foreground">
                                    ឯកសារ ZIP រួចរាល់សម្រាប់ទាញយក
                                  </p>
                                </div>
                              </div>
                              <a
                                href={`/api/orders/${encodeURIComponent(
                                  order.orderCode
                                )}/download/${encodeURIComponent(item.product.id)}`}
                                download
                              >
                                <Button variant="primary" size="sm">
                                  <Download className="h-4 w-4" />
                                  ទាញយក ZIP
                                </Button>
                              </a>
                            </div>
                          )}

                          {item.product.deliveryContent && (
                            <pre className="whitespace-pre-wrap break-words text-xs font-sans text-foreground leading-relaxed">
                              {item.product.deliveryContent}
                            </pre>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                          <Lock className="h-4 w-4 shrink-0" />
                          {order.paymentStatus === "REJECTED"
                            ? "ការបង់ប្រាក់ត្រូវបានបដិសេធ។ សូមទាក់ទង Admin តាម Telegram។"
                            : "កំពុងរង់ចាំ Admin ត្រួតពិនិត្យវិក្កយបត្រ KHQR ដើម្បីដោះសោតំណទាញយក។"}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
