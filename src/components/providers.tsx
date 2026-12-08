"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { CartProvider } from "@/context/cart-context";
import { LangProvider } from "@/context/lang-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <LangProvider>
          <CartProvider>{children}</CartProvider>
        </LangProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
