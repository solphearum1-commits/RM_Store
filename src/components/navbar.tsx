"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  ShoppingBag,
  Sun,
  Moon,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  LogIn,
  Menu,
  X,
  SearchCheck,
  Globe,
} from "lucide-react";
import { RmLogo } from "@/components/rm-logo";
import { useCart } from "@/context/cart-context";
import { useLang } from "@/context/lang-context";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const { itemCount, openCart } = useCart();
  const { lang, toggleLang, t } = useLang();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-2 sm:gap-3">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <div className="rounded-xl shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <RmLogo className="h-9 w-9 sm:h-10 sm:w-10" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base sm:text-lg font-extrabold tracking-tight">
              RM_<span className="text-primary">Store</span>
            </span>
            <span className="hidden sm:block text-[11px] text-muted-foreground">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          <Link
            href="/"
            className="px-3.5 py-2 rounded-xl text-foreground/80 hover:text-primary hover:bg-accent/70 transition-colors"
          >
            {t.navHome}
          </Link>
          <Link
            href="/#products"
            className="px-3.5 py-2 rounded-xl text-foreground/80 hover:text-primary hover:bg-accent/70 transition-colors"
          >
            {t.navProducts}
          </Link>
          <Link
            href="/#custom-request"
            className="px-3.5 py-2 rounded-xl text-foreground/80 hover:text-primary hover:bg-accent/70 transition-colors"
          >
            {t.navCustom}
          </Link>
          <Link
            href="/track"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-foreground/80 hover:text-primary hover:bg-accent/70 transition-colors"
          >
            <SearchCheck className="h-4 w-4" />
            {t.navTrack}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* KM / EN Language Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch Language"
            className="inline-flex items-center gap-1 sm:gap-1.5 h-9 px-2 sm:px-3 rounded-xl border border-border bg-card/80 hover:border-primary/50 text-[11px] sm:text-xs font-bold transition-all shadow-xs"
          >
            <Globe className="h-3.5 w-3.5 text-primary" />
            <span className={lang === "km" ? "text-primary" : "text-muted-foreground"}>
              ខ្មែរ
            </span>
            <span className="text-muted-foreground/50">/</span>
            <span className={lang === "en" ? "text-primary" : "text-muted-foreground"}>
              EN
            </span>
          </button>

          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle Theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-xl"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={openCart}
            className="relative h-9 rounded-xl"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{t.cart}</span>
            {itemCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
                {itemCount}
              </span>
            )}
          </Button>

          <div className="hidden md:flex items-center gap-1.5">
            {session ? (
              <>
                {isAdmin && (
                  <Link href="/admin">
                    <Button variant="secondary" size="sm" className="h-9 rounded-xl">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="h-9 rounded-xl">
                    <LayoutDashboard className="h-4 w-4" />
                    {t.myAccount}
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  title={t.logout}
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="rounded-xl"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button
                  variant="primary"
                  size="sm"
                  className="h-9 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 shadow-md shadow-indigo-500/20"
                >
                  <LogIn className="h-4 w-4" />
                  {t.login}
                </Button>
              </Link>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-xl"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card/95 backdrop-blur-xl px-4 py-4 space-y-3">
          <div className="flex flex-col gap-1.5 text-sm font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-accent">
              {t.navHome}
            </Link>
            <Link href="/#products" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-accent">
              {t.navProducts}
            </Link>
            <Link href="/#custom-request" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-accent">
              {t.navCustom}
            </Link>
            <Link href="/track" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-accent">
              {t.navTrack}
            </Link>
          </div>
          <div className="pt-2 border-t border-border flex flex-wrap gap-2">
            {session ? (
              <>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setMobileOpen(false)}>
                    <Button variant="secondary" size="sm">
                      <ShieldCheck className="h-4 w-4" />
                      Admin Dashboard
                    </Button>
                  </Link>
                )}
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="sm">
                    <LayoutDashboard className="h-4 w-4" />
                    {t.myAccount}
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  <LogOut className="h-4 w-4" />
                  {t.logout}
                </Button>
              </>
            ) : (
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" size="sm">
                  <LogIn className="h-4 w-4" />
                  {t.loginOrReg}
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
