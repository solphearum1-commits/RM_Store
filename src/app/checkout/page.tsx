"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  QrCode,
  CheckCircle2,
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  RefreshCw,
  Download,
  Copy,
  Check,
  FileArchive,
  Mail,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { FieldInput } from "@/components/ui/field";
import { formatUsd, formatKhr } from "@/lib/utils";

interface UnlockedItem {
  id: string;
  productId: string;
  title: string;
  deliveryContent: string | null;
  deliveryFileName: string | null;
  deliveredAccount?: string | null;
}

interface CreatedOrderState {
  orderCode: string;
  totalUsd: number;
  totalKhr: number;
  paymentStatus: string;
  qrImageDataUrl: string | null;
}

export default function CheckoutPage() {
  const { data: session, status: sessionStatus } = useSession();
  const { items, totalUsd, totalKhr, clearCart } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerTelegram, setCustomerTelegram] = useState("");
  const [customerGmail, setCustomerGmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const hasAccountItem = items.some(
    (i) => i.product.category === "ACCOUNT" && !i.product.hasPreloadedAccounts
  );
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<CreatedOrderState | null>(null);
  const [checkingBakong, setCheckingBakong] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null);
  const [unlockedItems, setUnlockedItems] = useState<UnlockedItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedQr, setSavedQr] = useState(false);

  async function handleSaveKhqr() {
    if (!createdOrder) return;
    const qrSrc = createdOrder.qrImageDataUrl || "/wing-khqr.jpg";
    const fileName = `RM_Store-KHQR-${createdOrder.orderCode}.png`;

    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to load QR image"));
        img.src = qrSrc;
      });

      const canvas = document.createElement("canvas");
      const w = 640;
      const h = 840;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      // White card background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      // Red KHQR header bar
      ctx.fillStyle = "#E1232E";
      ctx.fillRect(0, 0, w, 96);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 40px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("KHQR", w / 2, 62);

      // Merchant & Amount info
      ctx.textAlign = "left";
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 26px system-ui, -apple-system, sans-serif";
      ctx.fillText("PHEARUM SOLL", 44, 152);
      ctx.fillStyle = "#64748b";
      ctx.font = "500 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Wing Bank • ${createdOrder.orderCode}`, 44, 186);

      ctx.textAlign = "right";
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 36px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatUsd(createdOrder.totalUsd), w - 44, 154);
      ctx.fillStyle = "#64748b";
      ctx.font = "500 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(formatKhr(createdOrder.totalKhr, true), w - 44, 186);

      // Dashed divider
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(40, 218);
      ctx.lineTo(w - 40, 218);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw crisp QR image centered with generous white margin
      const qrSize = 480;
      const qrX = (w - qrSize) / 2;
      const qrY = 250;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

      // Footer instruction
      ctx.textAlign = "center";
      ctx.fillStyle = "#475569";
      ctx.font = "600 20px system-ui, -apple-system, sans-serif";
      ctx.fillText("Scan with Bakong • ABA • Wing • ACLEDA", w / 2, 775);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 16px system-ui, -apple-system, sans-serif";
      ctx.fillText("RM_Store — Instant Digital Delivery", w / 2, 808);

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback: download raw QR image directly
      const link = document.createElement("a");
      link.href = qrSrc;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setSavedQr(true);
    setTimeout(() => setSavedQr(false), 2500);
  }

  useEffect(() => {
    if (session?.user) {
      if (!customerName && session.user.name) setCustomerName(session.user.name);
      if (!customerTelegram && session.user.telegramUsername) {
        setCustomerTelegram(session.user.telegramUsername);
      }
      if (
        !customerGmail &&
        session.user.email &&
        session.user.email.toLowerCase().endsWith("@gmail.com")
      ) {
        setCustomerGmail(session.user.email);
      }
    }
  }, [session, customerName, customerTelegram, customerGmail]);

  const checkBakongPayment = useCallback(async (orderCode: string) => {
    setCheckingBakong(true);
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(orderCode)}/verify-bakong`,
        { method: "POST" }
      );
      const data = await res.json();
      if (data.paid || data.paymentStatus === "APPROVED") {
        setCreatedOrder((prev) =>
          prev ? { ...prev, paymentStatus: "APPROVED" } : prev
        );
        if (Array.isArray(data.items)) setUnlockedItems(data.items);
        setVerifyMessage(null);
      } else if (data.message) {
        setVerifyMessage(data.message);
      }
    } catch {
      // ignore transient poll error
    } finally {
      setCheckingBakong(false);
    }
  }, []);

  useEffect(() => {
    if (!createdOrder || createdOrder.paymentStatus === "APPROVED") return;
    const interval = setInterval(() => {
      checkBakongPayment(createdOrder.orderCode);
    }, 4000);
    return () => clearInterval(interval);
  }, [createdOrder, checkBakongPayment]);

  async function handleGenerateKhqr(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    if (hasAccountItem) {
      const cleanGmail = customerGmail.trim().toLowerCase();
      if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(cleanGmail)) {
        setError("សូមបញ្ចូលអ៊ីមែល Gmail ត្រឹមត្រូវ (ឧ. yourname@gmail.com) សម្រាប់អាខោន Gemini Pro");
        return;
      }
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim() || "អតិថិជន KHQR",
          customerTelegram: customerTelegram.trim() || "KHQR Instant",
          customerGmail: customerGmail.trim().toLowerCase(),
          receiptImageUrl: "",
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "មិនអាចបង្កើត KHQR បានទេ");
      } else {
        setCreatedOrder({
          orderCode: data.order.orderCode,
          totalUsd: data.order.totalUsd,
          totalKhr: data.order.totalKhr,
          paymentStatus: data.order.paymentStatus,
          qrImageDataUrl: data.order.qrImageDataUrl || null,
        });
        if (Array.isArray(data.unlockedItems)) {
          setUnlockedItems(data.unlockedItems);
        }
        clearCart();
      }
    } catch {
      setError("មានបញ្ហាការតភ្ជាប់ សូមព្យាយាមម្តងទៀត");
    } finally {
      setSubmitting(false);
    }
  }

  // Live KHQR & Instant Download Screen
  if (createdOrder) {
    const isApproved = createdOrder.paymentStatus === "APPROVED";

    return (
      <div className="container py-12 max-w-lg">
        <div className="rounded-2xl border border-border bg-card p-7 text-center space-y-5 shadow-sm">
          {isApproved ? (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h1 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                បង់ប្រាក់ជោគជ័យ! ទាញយកឥឡូវនេះ
              </h1>

              <div className="space-y-3 text-left">
                {unlockedItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-3"
                  >
                    <p className="font-bold text-sm">{item.title}</p>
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
                    {item.deliveryFileName && (
                      <a
                        href={`/api/orders/${encodeURIComponent(
                          createdOrder.orderCode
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
                      <div className="rounded-xl bg-card border border-border p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs border-b border-border pb-2">
                          <span className="font-bold flex items-center gap-1.5 text-primary">
                            <FileArchive className="h-4 w-4" />
                            មគ្គុទ្ទេសក៍បង្រៀនដំឡើង និងប្រើប្រាស់
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(item.deliveryContent || "");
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
                                <Copy className="h-3.5 w-3.5" /> ចម្លងការណែនាំ
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="whitespace-pre-wrap break-words text-xs sm:text-[13px] font-sans leading-relaxed text-foreground">
                          {item.deliveryContent}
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
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3.5 py-1 text-xs font-bold text-red-600 dark:text-red-400">
                <QrCode className="h-4 w-4" />
                ស្កេន KHQR បង់ប្រាក់ភ្លាម • ទទួលទំនិញភ្លាម
              </div>

              <div className="mx-auto max-w-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-md">
                <div className="bg-[#E1232E] py-2.5 text-center text-white font-extrabold tracking-widest text-base">
                  KHQR
                </div>
                <div className="px-4 py-3 text-left border-b border-dashed border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800">PHEARUM SOLL</p>
                    <p className="text-[11px] text-slate-500">
                      Wing Bank • {createdOrder.orderCode}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-slate-900 leading-tight">
                      {formatUsd(createdOrder.totalUsd)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatKhr(createdOrder.totalKhr, true)}
                    </p>
                  </div>
                </div>
                <div className="p-3 flex justify-center bg-white">
                  <img
                    src={createdOrder.qrImageDataUrl || "/wing-khqr.jpg"}
                    alt="Dynamic Bakong KHQR"
                    className="w-56 h-56 object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                កំពុងរង់ចាំការស្កេន... បង់រួចនឹងបើកឱ្យទាញយកស្វ័យប្រវត្តិ!
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleSaveKhqr}
                  className="w-full"
                >
                  {savedQr ? (
                    <>
                      <Check className="h-4 w-4" />
                      បានរក្សាទុករូប KHQR រួចរាល់!
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      រក្សាទុករូប KHQR (Save QR)
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={checkingBakong}
                  onClick={() => checkBakongPayment(createdOrder.orderCode)}
                  className="w-full"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${checkingBakong ? "animate-spin" : ""}`}
                  />
                  {checkingBakong
                    ? "កំពុងពិនិត្យ..."
                    : "ខ្ញុំបានបង់រួចហើយ — ពិនិត្យឥឡូវនេះ"}
                </Button>
              </div>
              {verifyMessage && (
                <p className="text-xs text-muted-foreground">{verifyMessage}</p>
              )}
            </>
          )}

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm">
                ត្រឡប់ទៅហាងទំនិញ
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (sessionStatus !== "loading" && !session?.user) {
    return (
      <div className="container py-16 max-w-md text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold">សូមចូលគណនីជាមុនសិន</h1>
        <p className="text-sm text-muted-foreground">
          អតិថិជនត្រូវតែចូលគណនី (Login) ជាមុនសិន ទើបអាចបញ្ជាទិញ និងទូទាត់ KHQR បាន ដើម្បីរក្សាទុកប្រវត្តិទិញ និងទាញយកឯកសារ ZIP បានគ្រប់ពេល។
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/login">
            <Button variant="primary">ចូលគណនី (Login)</Button>
          </Link>
          <Link href="/register">
            <Button variant="outline">ចុះឈ្មោះថ្មី</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container py-16 max-w-lg text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <ShoppingBag className="h-7 w-7 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">កន្ត្រកទំនិញនៅទទេ</h1>
        <Link href="/">
          <Button variant="primary">ទៅរកមើលផលិតផល</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10 max-w-xl space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        ត្រឡប់ទៅហាងទំនិញ
      </Link>

      <form
        onSubmit={handleGenerateKhqr}
        className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-sm"
      >
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">បង់ប្រាក់រហ័សតាម KHQR</h1>
          <p className="text-xs text-muted-foreground">
            មិនបាច់បង្កើតគណនី មិនបាច់ផ្ញើវិក្កយបត្រ — ស្កេនបង់រួចទាញយកភ្លាមៗ!
          </p>
        </div>

        {/* Cart Summary */}
        <div className="rounded-xl bg-muted/50 p-4 space-y-2.5">
          <div className="divide-y divide-border text-sm">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="py-2 flex justify-between gap-2">
                <span className="font-medium line-clamp-1">
                  {product.title}{" "}
                  <span className="text-muted-foreground">x{quantity}</span>
                </span>
                <span className="font-semibold shrink-0">
                  {formatUsd(product.priceUsd * quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-2.5 flex items-baseline justify-between">
            <span className="text-sm font-semibold">សរុបត្រូវបង់</span>
            <div className="text-right">
              <span className="text-xl font-extrabold text-primary">
                {formatUsd(totalUsd)}
              </span>
              <span className="block text-xs text-muted-foreground">
                ≈ {formatKhr(totalKhr, true)}
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {hasAccountItem && (
          <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 space-y-1.5">
            <label className="text-xs font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
              <Mail className="h-4 w-4" />
              អ៊ីមែល Gmail សម្រាប់ដំឡើងអាខោន Gemini Pro *
            </label>
            <FieldInput
              type="email"
              required
              placeholder=""
              value={customerGmail}
              onChange={(e) => setCustomerGmail(e.target.value)}
            />
            <p className="text-[11px] text-muted-foreground">
              ត្រូវតែជាអ៊ីមែល @gmail.com (មិនបាច់ផ្តល់ពាក្យសម្ងាត់ទេ)
            </p>
          </div>
        )}

        {/* Optional contact fields */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">
              ឈ្មោះ (ស្រេចចិត្ត)
            </label>
            <FieldInput
              placeholder=""
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">
              Telegram ជំនួយ (ស្រេចចិត្ត)
            </label>
            <FieldInput
              placeholder=""
              value={customerTelegram}
              onChange={(e) => setCustomerTelegram(e.target.value)}
            />
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full h-12 text-base"
        >
          <QrCode className="h-5 w-5" />
          {submitting
            ? totalUsd <= 0
              ? "កំពុងដោះសោ..."
              : "កំពុងបង្កើត KHQR..."
            : totalUsd <= 0
            ? "ទទួលទំនិញឥតគិតថ្លៃ (FREE)"
            : `បង្កើត KHQR បង់ប្រាក់ (${formatUsd(totalUsd)})`}
        </Button>

        <p className="text-[11px] text-center text-muted-foreground flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          គាំទ្រ Wing, ABA, ACLEDA, Bakong • ផ្ទៀងផ្ទាត់ស្វ័យប្រវត្តិ ២៤/៧
        </p>
      </form>
    </div>
  );
}
