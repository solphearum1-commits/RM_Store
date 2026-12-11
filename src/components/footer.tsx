"use client";

import React from "react";
import Link from "next/link";
import { Send, ShieldCheck } from "lucide-react";
import { RmLogo } from "@/components/rm-logo";
import { useLang } from "@/context/lang-context";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border/70 bg-card/70 backdrop-blur-md mt-16">
      <div className="container py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 font-extrabold text-base">
            <div className="rounded-xl shadow-md shadow-indigo-500/20">
              <RmLogo className="h-8 w-8" />
            </div>
            <span>
              RM_<span className="text-primary">Store</span>
            </span>
          </div>
          <p className="text-muted-foreground leading-relaxed">{t.footerDesc}</p>
        </div>

        <div className="space-y-2.5">
          <h4 className="font-bold text-foreground">{t.footerQuickLinks}</h4>
          <ul className="space-y-1.5 text-muted-foreground">
            <li>
              <Link href="/#products" className="hover:text-primary transition-colors">
                {t.navProducts}
              </Link>
            </li>
            <li>
              <Link href="/#custom-request" className="hover:text-primary transition-colors">
                {t.navCustom}
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-primary transition-colors">
                {t.navTrack}
              </Link>
            </li>
            <li>
              <Link href="/guide" className="hover:text-primary transition-colors">
                មគ្គុទ្ទេសក៍ដំឡើង &amp; Database
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-primary transition-colors">
                {t.footerHistory}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="font-bold text-foreground">{t.footerContact}</h4>
          <a
            href="https://t.me/khmerdigital_store_bot?start=support"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Send className="h-4 w-4 text-primary" />
            Telegram Support: RM_Store Support
          </a>
          <p className="flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            {t.footerPayNote}
          </p>
        </div>
      </div>
      <div className="border-t border-border/70 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} RM_Store. {t.footerRights}
      </div>
    </footer>
  );
}
