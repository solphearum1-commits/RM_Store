"use client";

import React from "react";
import { Send } from "lucide-react";
import { useLang } from "@/context/lang-context";

const TELEGRAM_SUPPORT =
  process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT || "khmerdigital_store_bot";

export function FloatingTelegram() {
  const { t } = useLang();
  const url = `https://t.me/${TELEGRAM_SUPPORT.replace(/^@/, "")}?start=support`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingSupport}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white px-4 py-3 text-xs sm:text-sm font-bold shadow-xl shadow-sky-500/30 transition-all hover:scale-105"
    >
      <Send className="h-4 w-4" />
      <span className="hidden sm:inline">{t.floatingSupport}</span>
    </a>
  );
}
