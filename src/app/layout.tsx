import type { Metadata } from "next";
import { Kantumruy_Pro } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { FloatingTelegram } from "@/components/floating-telegram";

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-kantumruy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RM_Store | ហាងលក់ផលិតផលឌីជីថលឈានមុខនៅកម្ពុជា",
  description:
    "ទិញ Source Code, អាខោន Gemini Pro, វគ្គសិក្សាអនឡាញ និងសេវាកម្មបង្កើតវេបសាយ ជាមួយការទូទាត់ KHQR រហ័ស និងសុវត្ថិភាព។",
  icons: {
    icon: "/rm-logo.svg",
    apple: "/rm-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km" suppressHydrationWarning className={kantumruyPro.variable}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingTelegram />
        </Providers>
      </body>
    </html>
  );
}
