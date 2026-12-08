"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldInput, FieldTextarea } from "@/components/ui/field";
import { useLang } from "@/context/lang-context";

const SERVICE_OPTIONS_KM = [
  "បង្កើតវេបសាយក្រុមហ៊ុន / E-Commerce",
  "បង្កើត Telegram Bot / Mini App",
  "សរសេរ Script / Automation Tool",
  "ស្វែងរកអាខោន AI / Digital Account",
  "សេវាកម្មផ្សេងៗតាមតម្រូវការ",
];

const SERVICE_OPTIONS_EN = [
  "Company Website / E-Commerce",
  "Telegram Bot / Mini App",
  "Custom Script / Automation Tool",
  "AI / Digital Accounts",
  "Other Custom Digital Service",
];

export function CustomRequestForm() {
  const { lang, t } = useLang();
  const options = lang === "km" ? SERVICE_OPTIONS_KM : SERVICE_OPTIONS_EN;

  const [customerName, setCustomerName] = useState("");
  const [telegramContact, setTelegramContact] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS_KM[0]);
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          telegramContact,
          serviceType,
          budget,
          details,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit request");
      } else {
        setSuccess(true);
        setCustomerName("");
        setTelegramContact("");
        setBudget("");
        setDetails("");
      }
    } catch {
      setError("Network error, please try again");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="custom-request" className="container py-14">
      <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/5 p-6 md:p-10 shadow-sm grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs font-bold text-primary">
            <Wrench className="h-3.5 w-3.5" />
            {t.customBadge}
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {t.customTitle}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.customDesc}
          </p>
          <div className="rounded-2xl bg-muted/60 border border-border/60 p-4 text-xs text-muted-foreground space-y-1.5">
            <p className="font-bold text-foreground">{t.customBenefitTitle}</p>
            {t.customBenefits.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-4">
          {success && (
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">{t.customSuccessTitle}</p>
                <p className="text-xs opacity-90">{t.customSuccessDesc}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">{t.customName}</label>
              <FieldInput
                required
                placeholder={lang === "km" ? "ឧ. សុខា វិបុល" : "e.g. Sokha Vibol"}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">{t.customTelegram}</label>
              <FieldInput
                required
                placeholder="@username / 012345678"
                value={telegramContact}
                onChange={(e) => setTelegramContact(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">{t.customService}</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">{t.customBudget}</label>
              <FieldInput
                required
                placeholder="$50 - $150"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">{t.customDetails}</label>
            <FieldTextarea
              required
              placeholder={t.customDetailsPlaceholder}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 shadow-md shadow-indigo-500/20"
          >
            <Send className="h-4 w-4" />
            {submitting ? t.customSubmitting : t.customSubmit}
          </Button>
        </form>
      </div>
    </section>
  );
}
