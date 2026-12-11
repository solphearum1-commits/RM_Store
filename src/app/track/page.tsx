"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Lock, Unlock, Copy, Check, Download, FileArchive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldInput } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { formatUsd, formatKhr, PAYMENT_STATUS_LABELS } from "@/lib/utils";

interface TrackedOrder {
  id: string;
  orderCode: string;
  customerName: string;
  customerTelegram: string;
  totalUsd: number;
  totalKhr: number;
  paymentStatus: string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    priceUsd: number;
    deliveredAccount?: string | null;
    product: {
      id: string;
      title: string;
      deliveryContent: string | null;
      deliveryFileName: string | null;
    };
  }[];
}

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") || "";

  const [orderCode, setOrderCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function lookup(codeToSearch: string) {
    if (!codeToSearch.trim()) return;
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(codeToSearch.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "រកមិនឃើញលេខកូដបញ្ជាទិញ");
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("មានបញ្ហាការតភ្ជាប់");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialCode) lookup(initialCode);
  }, [initialCode]);

  function getStatusTone(status: string) {
    if (status === "APPROVED") return "green" as const;
    if (status === "REJECTED") return "red" as const;
    return "amber" as const;
  }

  return (
    <div className="container py-12 max-w-2xl space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold">តាមដានការបញ្ជាទិញ</h1>
        <p className="text-sm text-muted-foreground">
          បញ្ចូលលេខកូដបញ្ជាទិញរបស់អ្នក (ឧ. KDS-1001) ដើម្បីពិនិត្យស្ថានភាព និងទាញយកទំនិញឌីជីថល។
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          lookup(orderCode);
        }}
        className="flex gap-2"
      >
        <FieldInput
          placeholder="បញ្ចូលលេខកូដបញ្ជាទិញ (ឧ. KDS-1001)"
          value={orderCode}
          onChange={(e) => setOrderCode(e.target.value)}
          className="h-11"
        />
        <Button type="submit" size="lg" disabled={loading} className="h-11 shrink-0">
          <Search className="h-4 w-4" />
          {loading ? "កំពុងស្វែងរក..." : "ស្វែងរក"}
        </Button>
      </form>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive text-center">
          {error}
        </div>
      )}

      {order && (
        <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <div>
              <p className="text-xs text-muted-foreground">លេខកូដបញ្ជាទិញ</p>
              <h2 className="text-xl font-bold text-primary">{order.orderCode}</h2>
            </div>
            <Badge tone={getStatusTone(order.paymentStatus)}>
              {PAYMENT_STATUS_LABELS[order.paymentStatus] || order.paymentStatus}
            </Badge>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">អតិថិជន៖ </span>
              <span className="font-semibold">{order.customerName}</span>
            </div>
            <div>
              <span className="text-muted-foreground">សរុប៖ </span>
              <span className="font-semibold">
                {formatUsd(order.totalUsd)} ({formatKhr(order.totalKhr, true)})
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold">ផលិតផលក្នុងការបញ្ជាទិញ</h3>
            {order.items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-2.5"
              >
                <div className="flex justify-between gap-2 text-sm">
                  <span className="font-semibold">{item.product.title}</span>
                  <span className="text-muted-foreground shrink-0">
                    x{item.quantity} • {formatUsd(item.priceUsd)}
                  </span>
                </div>

                {order.paymentStatus === "APPROVED" &&
                (item.product.deliveryContent || item.product.deliveryFileName) ? (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        <Unlock className="h-3.5 w-3.5" />
                        ខ្លឹមសារទំនិញត្រូវបានដោះសោ!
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
                          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> បានចម្លង
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> ចម្លង
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {item.deliveredAccount && (
                      <div className="rounded-xl bg-card border border-emerald-500/40 p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            🔑 គណនី Gmail របស់អ្នក (ប្រើបានភ្លាមៗ)
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(item.deliveredAccount || "");
                              setCopiedId(`acc-${item.id}`);
                              setTimeout(() => setCopiedId(null), 2000);
                            }}
                            className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                          >
                            {copiedId === `acc-${item.id}` ? (
                              <>
                                <Check className="h-3.5 w-3.5" /> បានចម្លង
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" /> ចម្លងគណនី
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="whitespace-pre-wrap break-all rounded-lg bg-muted/60 p-2.5 text-xs font-mono text-foreground">
                          {item.deliveredAccount}
                        </pre>
                      </div>
                    )}

                    {item.product.deliveryFileName && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-card px-3 py-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold truncate">
                          <FileArchive className="h-4 w-4 text-primary shrink-0" />
                          <span className="truncate">{item.product.deliveryFileName}</span>
                        </span>
                        <a
                          href={`/api/orders/${encodeURIComponent(
                            order.orderCode
                          )}/download/${encodeURIComponent(item.product.id)}`}
                          download
                        >
                          <Button variant="primary" size="sm">
                            <Download className="h-3.5 w-3.5" />
                            ទាញយក ZIP
                          </Button>
                        </a>
                      </div>
                    )}

                    {item.product.deliveryContent && (
                      <div className="rounded-xl bg-card border border-border p-3.5 space-y-2">
                        <p className="text-xs font-bold text-primary border-b border-border pb-1.5">
                          📘 មគ្គុទ្ទេសក៍បង្រៀនដំឡើង និងប្រើប្រាស់
                        </p>
                        <pre className="whitespace-pre-wrap break-words text-xs sm:text-[13px] font-sans leading-relaxed text-foreground">
                          {item.product.deliveryContent}
                        </pre>
                        <div className="pt-2 border-t border-border">
                          <Link
                            href="/guide"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                          >
                            📖 បើកមគ្គុទ្ទេសក៍ដំឡើង &amp; ភ្ជាប់ Database (មានប៊ូតុង Copy កូដ) →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                    <Lock className="h-4 w-4 shrink-0" />
                    {order.paymentStatus === "REJECTED"
                      ? "ការបង់ប្រាក់ត្រូវបានបដិសេធ។ សូមទាក់ទង Admin តាម Telegram។"
                      : "តំណទាញយកនឹងបង្ហាញនៅទីនេះភ្លាមៗ បន្ទាប់ពី Admin អនុម័តការបង់ប្រាក់។"}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="container py-12 text-center">កំពុងផ្ទុក...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
