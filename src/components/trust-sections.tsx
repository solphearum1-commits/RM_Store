"use client";

import React, { useState } from "react";
import { QrCode, MousePointerClick, Download, ChevronDown } from "lucide-react";
import { useLang } from "@/context/lang-context";

export function TrustSections() {
  const { t } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    {
      icon: MousePointerClick,
      step: t.step1Badge,
      title: t.step1Title,
      desc: t.step1Desc,
      color: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    },
    {
      icon: QrCode,
      step: t.step2Badge,
      title: t.step2Title,
      desc: t.step2Desc,
      color: "bg-red-500/15 text-red-600 dark:text-red-400",
    },
    {
      icon: Download,
      step: t.step3Badge,
      title: t.step3Title,
      desc: t.step3Desc,
      color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <div className="space-y-16 py-6">
      {/* 1. How It Works (3 Steps) */}
      <section className="container">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {t.stepsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {t.stepsTitle}
          </h2>
          <p className="text-sm text-muted-foreground">{t.stepsSub}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-xs hover:-translate-y-1 hover:shadow-lg hover:border-primary/35 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. FAQ Accordion */}
      <section id="faq" className="container max-w-3xl">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {t.faqEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {t.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-card overflow-hidden transition-all hover:border-primary/35"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm hover:bg-muted/40 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-2 text-sm text-muted-foreground leading-relaxed border-t border-border/60">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
