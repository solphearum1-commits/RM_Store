"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import {
  X,
  QrCode,
  RefreshCw,
  CheckCircle2,
  Download,
  Copy,
  Check,
  FileArchive,
  ShieldCheck,
  Loader2,
  Mail,
  ArrowRight,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldInput } from "@/components/ui/field";
import { formatUsd, formatKhr } from "@/lib/utils";
import { CartProduct } from "@/context/cart-context";

interface UnlockedItem {
  id: string;
  productId: string;
  title: string;
  deliveryContent: string | null;
  deliveryFileName: string | null;
  deliveredAccount?: string | null;
}

interface InstantOrder {
  orderCode: string;
  customerGmail: string | null;
  totalUsd: number;
  totalKhr: number;
  paymentStatus: string;
  qrImageDataUrl: string | null;
}

export function QuickBuyModal({
  product,
  onClose,
}: {
  product: CartProduct | null;
  onClose: () => void;
}) {
  const { data: session } = useSession();
  const [gmail, setGmail] = useState("");
  const [gmailError, setGmailError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<InstantOrder | null>(null);
  const [checking, setChecking] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [unlockedItems, setUnlockedItems] = useState<UnlockedItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isAccountProduct =
    product?.category === "ACCOUNT" && !product?.hasPreloadedAccounts;

  const createInstantOrder = useCallback(
    async (targetProduct: CartProduct, customerGmailValue: string) => {
      setCreating(true);
      setError(null);
      setOrder(null);
      setUnlockedItems([]);
      setStatusNote(null);

      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: session?.user?.name || "អតិថិជន KHQR",
            customerTelegram: session?.user?.telegramUsername || "KHQR Instant",
            customerGmail: customerGmailValue,
            receiptImageUrl: "",
            items: [{ productId: targetProduct.id, quantity: 1 }],
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "មិនអាចបង្កើត KHQR បានទេ");
        } else {
          setOrder({
            orderCode: data.order.orderCode,
            customerGmail: data.order.customerGmail || null,
            totalUsd: data.order.totalUsd,
            totalKhr: data.order.totalKhr,
            paymentStatus: data.order.paymentStatus,
            qrImageDataUrl: data.order.qrImageDataUrl || null,
          });
          if (Array.isArray(data.unlockedItems)) {
            setUnlockedItems(data.unlockedItems);
          }
        }
      } catch {
        setError("មានបញ្ហាការតភ្ជាប់ សូមព្យាយាមម្តងទៀត");
      } finally {
        setCreating(false);
      }
    },
    [session?.user?.name, session?.user?.telegramUsername]
  );

  // Reset state when modal opens/closes; auto-create order immediately for non-ACCOUNT products
  useEffect(() => {
    if (!product) {
      setOrder(null);
      setError(null);
      setGmailError(null);
      setUnlockedItems([]);
      setStatusNote(null);
      return;
    }

    setOrder(null);
    setError(null);
    setGmailError(null);
    setUnlockedItems([]);
    setStatusNote(null);

    if (product.category === "ACCOUNT" && !product.hasPreloadedAccounts) {
      // Pre-fill if logged-in user already uses a @gmail.com address
      const sessionEmail = session?.user?.email || "";
      setGmail(sessionEmail.toLowerCase().endsWith("@gmail.com") ? sessionEmail : "");
    } else {
      createInstantOrder(product, "");
    }
  }, [product, session?.user?.email, createInstantOrder]);

  function handleGmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!product) return;

    const clean = gmail.trim().toLowerCase();
    if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(clean)) {
      setGmailError("សូមបញ្ចូលអ៊ីមែលដែលបញ្ចប់ដោយ @gmail.com (ឧ. name@gmail.com)");
      return;
    }
    setGmailError(null);
    createInstantOrder(product, clean);
  }

  const verifyPayment = useCallback(async (orderCode: string) => {
    setChecking(true);
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(orderCode)}/verify-bakong`,
        { method: "POST" }
      );
      const data = await res.json();
      if (data.paid || data.paymentStatus === "APPROVED") {
        setOrder((prev) =>
          prev ? { ...prev, paymentStatus: "APPROVED" } : prev
        );
        if (Array.isArray(data.items)) {
          setUnlockedItems(data.items);
        }
        setStatusNote(null);
      } else if (data.message) {
        setStatusNote(data.message);
      }
    } catch {
      // ignore transient poll error
    } finally {
      setChecking(false);
    }
  }, []);

  // Auto-poll Bakong every 4 seconds while waiting for payment
  useEffect(() => {
    if (!order || order.paymentStatus === "APPROVED") return;
    const timer = setInterval(() => {
      verifyPayment(order.orderCode);
    }, 4000);
    return () => clearInterval(timer);
  }, [order, verifyPayment]);

  if (!product) return null;

  const isPaid = order?.paymentStatus === "APPROVED";
  const needsGmailStep = isAccountProduct && !order && !creating;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
              {isAccountProduct ? (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  ទិញអាខោន Gemini Pro តាមរយៈ Gmail
                </>
              ) : (
                <>
                  <QrCode className="h-3.5 w-3.5" />
                  ទិញភ្លាមៗ • មិនបាច់បំពេញទម្រង់
                </>
              )}
            </p>
            <h3 className="font-bold text-base line-clamp-1 mt-0.5">
              {product.title}
            </h3>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="បិទ">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Step for ACCOUNT (Gemini Pro): Enter Gmail */}
        {needsGmailStep && (
          <form onSubmit={handleGmailSubmit} className="space-y-4">
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 space-y-1 text-sm">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-muted-foreground">តម្លៃផលិតផល</span>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-primary">
                    {formatUsd(product.priceUsd)}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1.5">
                    ({formatKhr(product.priceUsd)})
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-primary" />
                បញ្ចូល Gmail របស់អ្នកសម្រាប់ដំឡើង Gemini Pro *
              </label>
              <FieldInput
                type="email"
                required
                autoFocus
                placeholder=""
                value={gmail}
                onChange={(e) => {
                  setGmail(e.target.value);
                  if (gmailError) setGmailError(null);
                }}
                className="h-11"
              />
              <p className="text-[11px] text-muted-foreground">
                សូមប្រើអ៊ីមែល <strong>@gmail.com</strong> ផ្ទាល់ខ្លួនរបស់អ្នក (មិនបាច់ផ្តល់ពាក្យសម្ងាត់ទេ)។
              </p>
              {(gmailError || error) && (
                <p className="text-xs font-medium text-destructive">
                  {gmailError || error}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full">
              បន្តទៅស្កេន KHQR
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        )}

        {/* Loading state */}
        {creating && (
          <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium">កំពុងបង្កើត KHQR សម្រាប់អ្នក...</p>
          </div>
        )}

        {/* Error state (non-ACCOUNT) */}
        {error && !creating && !needsGmailStep && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive text-center space-y-3">
            <p>{error}</p>
            <Button variant="outline" size="sm" onClick={onClose}>
              បិទ
            </Button>
          </div>
        )}

        {/* Active KHQR Payment State */}
        {order && !isPaid && !creating && (
          <div className="space-y-4 text-center">
            {order.customerGmail && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/15 border border-purple-500/25 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                <Mail className="h-3.5 w-3.5" />
                Gmail: {order.customerGmail}
              </div>
            )}

            <div className="mx-auto max-w-[270px] overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-md">
              <div className="bg-[#E1232E] py-2.5 text-center text-white font-extrabold tracking-widest text-base">
                KHQR
              </div>
              <div className="px-4 py-3 text-left border-b border-dashed border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800">PHEARUM SOLL</p>
                  <p className="text-[11px] text-slate-500">
                    Wing Bank • {order.orderCode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-extrabold text-slate-900 leading-tight">
                    {formatUsd(order.totalUsd)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {formatKhr(order.totalKhr, true)}
                  </p>
                </div>
              </div>
              <div className="p-3 flex justify-center bg-white">
                <img
                  src={order.qrImageDataUrl || "/wing-khqr.jpg"}
                  alt="Instant Bakong KHQR"
                  className="w-52 h-52 object-contain"
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              ស្កេនបង់ប្រាក់រួច ប្រព័ន្ធនឹងបញ្ជាក់ដោយស្វ័យប្រវត្តិ!
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={checking}
              onClick={() => verifyPayment(order.orderCode)}
              className="w-full"
            >
              <RefreshCw className={`h-4 w-4 ${checking ? "animate-spin" : ""}`} />
              {checking
                ? "កំពុងពិនិត្យការបង់ប្រាក់..."
                : "ខ្ញុំបានបង់រួចហើយ — ពិនិត្យភ្លាម"}
            </Button>

            {statusNote && (
              <p className="text-[11px] text-muted-foreground">{statusNote}</p>
            )}

            <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              គាំទ្រ Wing, ABA, ACLEDA, Bakong • លេខកូដ:{" "}
              <strong>{order.orderCode}</strong>
            </p>
          </div>
        )}

        {/* Paid & Instant Delivery State */}
        {order && isPaid && (
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                បង់ប្រាក់ជោគជ័យ!
              </h4>
              <p className="text-xs text-muted-foreground">
                លេខកូដបញ្ជាទិញ៖{" "}
                <strong className="text-primary">{order.orderCode}</strong>
              </p>
              {order.customerGmail && (
                <div className="rounded-xl bg-purple-500/10 border border-purple-500/25 p-3 text-xs text-purple-700 dark:text-purple-300">
                  Admin បានទទួល Gmail របស់អ្នក{" "}
                  <strong>{order.customerGmail}</strong> ហើយកំពុងដំឡើង Gemini Pro
                  ជូនអ្នកភ្លាមៗ!
                </div>
              )}
            </div>

            <div className="space-y-3">
              {unlockedItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-3"
                >
                  {item.deliveredAccount && (
                    <div className="rounded-lg bg-card border border-emerald-500/40 p-3 space-y-2">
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
                  {item.deliveryFileName && (
                    <a
                      href={`/api/orders/${encodeURIComponent(
                        order.orderCode
                      )}/download/${encodeURIComponent(item.productId)}`}
                      download
                      className="block"
                    >
                      <Button variant="primary" size="lg" className="w-full">
                        <Download className="h-5 w-5" />
                        ទាញយក ZIP ({item.deliveryFileName})
                      </Button>
                    </a>
                  )}

                  {item.deliveryContent && (
                    <div className="rounded-lg bg-card border border-border p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold flex items-center gap-1">
                          <FileArchive className="h-3.5 w-3.5 text-primary" />
                          ព័ត៌មាន / ការណែនាំ
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(
                              item.deliveryContent || ""
                            );
                            setCopiedId(item.id);
                            setTimeout(() => setCopiedId(null), 2000);
                          }}
                          className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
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
                      </div>
                      <pre className="whitespace-pre-wrap break-words text-xs font-sans text-foreground">
                        {item.deliveryContent}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME && (
              <a
                href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME.replace(
                  /^@/,
                  ""
                )}?start=${encodeURIComponent(order.orderCode)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant="secondary" className="w-full">
                  <Send className="h-4 w-4 text-sky-500" />
                  ទទួលទំនិញ &amp; ZIP តាម Telegram Bot
                </Button>
              </a>
            )}

            <Button variant="outline" className="w-full" onClick={onClose}>
              រួចរាល់
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
