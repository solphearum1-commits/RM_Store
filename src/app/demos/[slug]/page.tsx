"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  ExternalLink,
  HardDrive,
  PlayCircle,
  ShoppingBag,
  Sparkles,
  Store,
  Bot,
  Globe,
  BookOpen,
} from "lucide-react";

type DemoConfig = {
  title: string;
  subtitle: string;
  badge: string;
  productSlug: string;
  price: string;
  kind: "food" | "pos" | "ecommerce" | "gemini" | "course" | "service_web" | "service_bot";
  highlights: string[];
  accent: string;
};

const DEMOS: Record<string, DemoConfig> = {
  "food-shop-website-php-mysql": {
    title: "Food Shop Website (PHP & MySQL)",
    subtitle: "សាកល្បងមើលម៉ឺនុយម្ហូប ជ្រើសម្ហូបចូលកន្ត្រក និងប្រព័ន្ធបញ្ជាទិញអនឡាញ",
    badge: "PHP + MySQL Live Demo",
    productSlug: "food-shop-website-php-mysql",
    price: "$25.00",
    kind: "food",
    accent: "from-orange-500 to-red-600",
    highlights: ["Admin CRUD ម្ហូប", "ប្រព័ន្ធកន្ត្រកទំនិញ", "Database MySQL (.sql)", "Responsive ទូរស័ព្ទ"],
  },
  "nextjs-pos-inventory-system": {
    title: "ប្រព័ន្ធ POS & ស្តុកទំនិញ Next.js",
    subtitle: "សាកល្បងស្កេនលក់ គិតលុយដុល្លារ/រៀល និងពិនិត្យស្តុកទំនិញជិតអស់",
    badge: "Next.js POS Live Demo",
    productSlug: "nextjs-pos-inventory-system",
    price: "$45.00",
    kind: "pos",
    accent: "from-blue-600 to-indigo-600",
    highlights: ["គិតលុយលឿន USD/KHR", "កាត់ស្តុកស្វ័យប្រវត្តិ", "របាយការណ៍ប្រចាំថ្ងៃ", "បោះពុម្ពវិក្កយបត្រ"],
  },
  "ecommerce-khqr-fullstack-template": {
    title: "E-Commerce KHQR Full-Stack Template",
    subtitle: "សាកល្បងហាងលក់ទំនិញអនឡាញពេញលេញ ជាមួយ Bakong KHQR Checkout",
    badge: "E-Commerce Live Demo",
    productSlug: "ecommerce-khqr-fullstack-template",
    price: "$59.00",
    kind: "ecommerce",
    accent: "from-emerald-500 to-teal-600",
    highlights: ["Storefront + Admin", "Bakong KHQR Auto-Verify", "Cart & Order Tracking", "SEO & Mobile First"],
  },
  "gemini-pro-account-1-year": {
    title: "Gemini Pro + Google One 2TB (១៨ ខែពេញ)",
    subtitle: "មើលមុខងារ VIP ដែលអ្នកនឹងទទួលបានលើ Gmail ផ្ទាល់ខ្លួនរបស់អ្នក",
    badge: "18 Months VIP Preview",
    productSlug: "gemini-pro-account-1-year",
    price: "$15.00",
    kind: "gemini",
    accent: "from-violet-600 to-fuchsia-600",
    highlights: ["Gemini 2.5 Pro ពេញសិទ្ធិ", "Google One 2TB (Drive/Photos)", "NotebookLM Plus & Veo", "ធានាពេញ ១៨ ខែ"],
  },
  "gemini-pro-12-months-google-flow": {
    title: "Gemini Pro (១២ ខែ) + Google Flow 1,050 ក្រេឌីត",
    subtitle: "មើលមុខងារ Gemini 2.5 Pro និងកញ្ចប់បង្កើតវីដេអូ AI Google Flow 1,050 Credits",
    badge: "12M + 1,050 Credits Preview",
    productSlug: "gemini-pro-12-months-google-flow",
    price: "$12.00",
    kind: "gemini",
    accent: "from-blue-600 via-purple-600 to-pink-600",
    highlights: ["Gemini Pro ១២ ខែពេញ", "Google Flow 1,050 ក្រេឌីត", "បង្កើតវីដេអូ AI (Veo)", "ធានាពេញ ១២ ខែ"],
  },
  "gemini-pro-account-1-month": {
    title: "Gemini Pro + Google One 2TB (១ ខែ)",
    subtitle: "មើលមុខងារ AI ទំនើប និងទំហំផ្ទុក Google One 2TB សម្រាប់ Gmail អ្នក",
    badge: "1 Month Pro Preview",
    productSlug: "gemini-pro-account-1-month",
    price: "$3.50",
    kind: "gemini",
    accent: "from-indigo-500 to-purple-600",
    highlights: ["Gemini 2.5 Pro", "Google One 2TB", "Google Docs/Gmail AI", "បើកជូនក្នុង 5-15 នាទី"],
  },
  "fullstack-nextjs-prisma-khmer-course": {
    title: "វគ្គសិក្សា Full-Stack Next.js + Prisma (ភាសាខ្មែរ)",
    subtitle: "សាកល្បងមើលមាតិកាមេរៀន វីដេអូ HD និងកូដគម្រោងជាក់ស្តែង",
    badge: "Course Preview (HD)",
    productSlug: "fullstack-nextjs-prisma-khmer-course",
    price: "$29.00",
    kind: "course",
    accent: "from-sky-500 to-blue-700",
    highlights: ["35+ មេរៀនវីដេអូ 1080p", "បង្រៀនជាភាសាខ្មែរច្បាស់ៗ", "ភ្ជាប់ Bakong KHQR ពិត", "មាន Group សួរនាំ 24/7"],
  },
  "python-telegram-bot-automation-course": {
    title: "វគ្គសិក្សា Python Telegram Bot & Automation",
    subtitle: "សាកល្បងមើលមេរៀនសាងសង់ Bot លក់ទំនិញ ឆ្លើយស្វ័យប្រវត្តិ និង Deploy 24/7",
    badge: "Python Bot Course Preview",
    productSlug: "python-telegram-bot-automation-course",
    price: "$19.00",
    kind: "course",
    accent: "from-cyan-500 to-blue-600",
    highlights: ["Python-Telegram-Bot v21+", "Inline Menu & Order Flow", "ភ្ជាប់ Database & Webhook", "បង្ហោះ Free 24/7"],
  },
  "custom-company-website-service": {
    title: "សេវាកម្មបង្កើត Website ក្រុមហ៊ុន & ហាងអនឡាញ",
    subtitle: "មើលគំរូរចនាទំនើប ល្បឿនលឿន និងជំហានធ្វើការជាមួយក្រុមការងារ RM_Store",
    badge: "Portfolio & Service Preview",
    productSlug: "custom-company-website-service",
    price: "$199.00",
    kind: "service_web",
    accent: "from-amber-500 to-orange-600",
    highlights: ["រចនាស្អាត ២ ភាសា ខ្មែរ/EN", "SEO ឡើង Google", "ប្រព័ន្ធ Admin ងាយកែ", "ថែទាំបច្ចេកទេស 6 ខែ"],
  },
  "custom-telegram-shop-bot-service": {
    title: "សេវាកម្មបង្កើត Telegram Shop Bot + KHQR",
    subtitle: "សាកល្បងដំណើរការ Bot លក់ទំនិញស្វ័យប្រវត្តិលើ Telegram 24/7",
    badge: "Live Bot Simulator",
    productSlug: "custom-telegram-shop-bot-service",
    price: "$79.00",
    kind: "service_bot",
    accent: "from-sky-500 to-indigo-600",
    highlights: ["លក់ទំនិញលើ Telegram 24/7", "បង់ប្រាក់ Bakong KHQR", "ជូនដំណឹង Admin ភ្លាមៗ", "ផ្ញើទំនិញស្វ័យប្រវត្តិ"],
  },
};

export default function DynamicProductDemoPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const demo = DEMOS[slug];

  const [demoCart, setDemoCart] = useState<{ name: string; price: number }[]>([]);
  const [aiPrompt, setAiPrompt] = useState("សរសេរផែនការទីផ្សារសម្រាប់ហាងកាហ្វេនៅភ្នំពេញ");
  const [aiReply, setAiReply] = useState(
    "✨ Gemini 2.5 Pro Ready! ចុចប៊ូតុងខាងក្រោមដើម្បីសាកល្បងមើលលទ្ធផលគំរូ។"
  );
  const [activeLesson, setActiveLesson] = useState(0);
  const [botLog, setBotLog] = useState<string[]>([
    "🤖 សួស្តី! សូមស្វាគមន៍មកកាន់ Shop Bot ស្វ័យប្រវត្តិ 24/7។ ចុចប៊ូតុងខាងក្រោមដើម្បីសាកល្បង!",
  ]);

  if (!demo) {
    return (
      <div className="container py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">រកមិនឃើញទំព័រ Live Demo នេះទេ</h1>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> ត្រឡប់ទៅហាង RM_Store
        </Link>
      </div>
    );
  }

  const cartTotal = demoCart.reduce((s, i) => s + i.price, 0);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Top Demo Banner */}
      <div className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
        <div className="container flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <Link
              href={`/products/${demo.productSlug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> ត្រឡប់ទៅផលិតផល
            </Link>
            <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
              {demo.badge}
            </span>
          </div>
          <Link
            href={`/products/${demo.productSlug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-95"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> ទិញឥឡូវ ({demo.price})
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <div className={`bg-gradient-to-r ${demo.accent} text-white py-10`}>
        <div className="container space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold">{demo.title}</h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl">{demo.subtitle}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {demo.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> {h}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Demo Sandbox */}
      <div className="container mt-8">
        {(demo.kind === "food" || demo.kind === "pos" || demo.kind === "ecommerce") && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(demo.kind === "food"
                ? [
                    { name: "បាយឡុកឡាក់សាច់គោ", price: 4.5, icon: "🍛" },
                    { name: "គុយទាវភ្នំពេញពិសេស", price: 3.5, icon: "🍜" },
                    { name: "មាន់បំពងហឹរ", price: 5.0, icon: "🍗" },
                    { name: "បុកល្ហុងក្តាមសេះ", price: 3.0, icon: "🥗" },
                    { name: "តែក្រូចឆ្មារទឹកកក", price: 1.5, icon: "🧋" },
                    { name: "ទឹកក្រូចស្រស់", price: 2.0, icon: "🍊" },
                  ]
                : demo.kind === "pos"
                ? [
                    { name: "ទឹកបរិសុទ្ធ 1 កេស", price: 4.25, icon: "📦" },
                    { name: "កាហ្វេកំប៉ុង (6 ដប)", price: 5.5, icon: "🥫" },
                    { name: "មីកញ្ចប់ 1 កេស", price: 8.0, icon: "🍜" },
                    { name: "ស្ករស 1kg", price: 1.25, icon: "🧂" },
                    { name: "ប្រេងឆា 2L", price: 3.75, icon: "🧴" },
                    { name: "សាប៊ូបោកខោអាវ", price: 4.5, icon: "🫧" },
                  ]
                : [
                    { name: "Smart Watch Pro", price: 49.0, icon: "⌚" },
                    { name: "Wireless Earbuds", price: 29.0, icon: "🎧" },
                    { name: "Mechanical Keyboard", price: 55.0, icon: "⌨️" },
                    { name: "Laptop Stand", price: 18.0, icon: "💻" },
                    { name: "Fast Charger 65W", price: 22.0, icon: "🔌" },
                    { name: "Gaming Mouse", price: 25.0, icon: "🖱️" },
                  ]
              ).map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setDemoCart((prev) => [...prev, { name: item.name, price: item.price }])}
                  className="rounded-2xl border border-border bg-card p-5 text-center hover:border-primary hover:shadow-md transition"
                >
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <p className="font-bold text-sm">{item.name}</p>
                  <p className="text-primary font-extrabold mt-1">${item.price.toFixed(2)}</p>
                  <span className="mt-2 inline-block text-[11px] text-muted-foreground">
                    + ចុចបន្ថែមចូលកន្ត្រក
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-bold flex items-center gap-2">
                  <Store className="h-4 w-4 text-primary" /> កន្ត្រកតេស្ត (Demo Cart)
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoCart([])}
                  className="text-xs text-muted-foreground hover:text-destructive"
                >
                  សម្អាត
                </button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {demoCart.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-8 text-center">
                    សូមចុចលើទំនិញខាងឆ្វេងដើម្បីសាកល្បងបញ្ជាទិញ!
                  </p>
                ) : (
                  demoCart.map((c, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs"
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="font-bold text-primary">${c.price.toFixed(2)}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <div className="flex justify-between font-extrabold text-base">
                  <span>សរុប (USD)</span>
                  <span className="text-primary">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>គិតជាប្រាក់រៀល (4,100 ៛)</span>
                  <span>{Math.round(cartTotal * 4100).toLocaleString()} ៛</span>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-700 dark:text-emerald-300 text-center font-semibold">
                ✅ ប្រព័ន្ធពិតរួមបញ្ចូល Admin Dashboard + Database + KHQR ពេញលេញ
              </div>
            </div>
          </div>
        )}

        {demo.kind === "gemini" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="font-bold flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-violet-500" /> សាកល្បងមុខងារ Gemini 2.5 Pro
              </h2>
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-border bg-background p-3 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setAiReply(
                    `🤖 លទ្ធផលពី Gemini 2.5 Pro សម្រាប់៖ "${aiPrompt}"\n\n1. កំណត់អតិថិជនគោលដៅ (និស្សិត & បុគ្គលិកការិយាល័យ)\n2. បង្កើតប្រូម៉ូសិន Buy 2 Get 1 តាម TikTok & Facebook Reels\n3. ប្រើ Telegram Bot + Bakong KHQR ដើម្បីកុម្ម៉ង់រហ័ស\n\n✅ ជាមួយគណនី VIP អ្នកអាចសួរ វិភាគឯកសារ PDF/កូដ និងបង្កើតរូបភាព/វីដេអូគ្មានដែនកំណត់!`
                  )
                }
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-2.5 text-sm font-bold text-white"
              >
                ✨ សាកល្បងឆ្លើយដោយ Gemini Pro
              </button>
              <pre className="whitespace-pre-wrap rounded-xl bg-muted/50 p-4 text-xs font-sans leading-relaxed">
                {aiReply}
              </pre>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
              <h2 className="font-bold flex items-center gap-2 text-lg">
                <HardDrive className="h-5 w-5 text-primary" /> ទំហំផ្ទុក Google One 2TB (2,048 GB)
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>ប្រើអស់ 15 GB (គណនីធម្មតា)</span>
                  <span className="text-emerald-600 font-bold">ឡើងដល់ 2,048 GB ភ្លាម!</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-500" />
                </div>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ប្រើលើ Gmail ផ្ទាល់ខ្លួនរបស់អ្នក 100% ឯកជន (មិនប្រើរួមជាមួយអ្នកដទៃ)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ផ្ទុករូបភាព Google Photos, Google Drive & Gmail បានដល់ 2TB
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ដោះសោ Gemini 2.5 Pro, Deep Research, NotebookLM Plus & Google Docs AI
                </li>
              </ul>
            </div>
          </div>
        )}

        {demo.kind === "course" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" /> មាតិកាមេរៀនគំរូ
              </h2>
              {[
                {
                  title: "មេរៀនទី ១៖ រៀបចំគម្រោង និងបរិស្ថានកូដ",
                  desc: "ដំឡើង VS Code, Git, Node.js/Python និងរចនាសម្ព័ន្ធ Folder តាមស្តង់ដារការងារពិត។",
                  code: "npm create next-app@latest my-store --typescript --tailwind\ncd my-store && npm run dev",
                },
                {
                  title: "មេរៀនទី ២៖ រចនា Database & Authentication",
                  desc: "រៀបចំ Prisma / PostgreSQL និងប្រព័ន្ធ Login សុវត្ថិភាពជាមួយ Role ADMIN / USER។",
                  code: "npx prisma init\nnpx prisma db push && npx prisma generate",
                },
                {
                  title: "មេរៀនទី ៣៖ ភ្ជាប់ Bakong KHQR & Telegram Bot",
                  desc: "បង្កើត Dynamic KHQR ផ្ទៀងផ្ទាត់ការបង់ប្រាក់ស្វ័យប្រវត្តិ និងផ្ញើដំណឹងចូល Telegram ភ្លាមៗ។",
                  code: "const res = await fetch('https://api-bakong.nbc.gov.kh/v1/check_transaction_by_md5', {\n  method: 'POST', headers: { Authorization: `Bearer ${token}` }\n});",
                },
                {
                  title: "មេរៀនទី ៤៖ បង្ហោះឡើង Vercel / Cloud 24/7",
                  desc: "Push ទៅ GitHub, ដាក់ Environment Variables និងភ្ជាប់ Domain ពិតឱ្យអតិថិជនប្រើប្រាស់។",
                  code: "git push origin main\n# Vercel auto-builds & deploys live in 60 seconds!",
                },
              ].map((lesson, idx) => (
                <button
                  key={lesson.title}
                  type="button"
                  onClick={() => setActiveLesson(idx)}
                  className={`w-full text-left rounded-xl border p-3.5 transition ${
                    activeLesson === idx
                      ? "border-primary bg-primary/10 font-bold"
                      : "border-border bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm">
                    <PlayCircle className="h-4 w-4 text-primary shrink-0" />
                    <span>{lesson.title}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                  <Code2 className="h-4 w-4" /> Sample Lesson Preview
                </span>
                <span className="text-xs text-muted-foreground">HD 1080p • ភាសាខ្មែរ</span>
              </div>
              <h3 className="text-xl font-bold">
                {
                  [
                    "មេរៀនទី ១៖ រៀបចំគម្រោង និងបរិស្ថានកូដ",
                    "មេរៀនទី ២៖ រចនា Database & Authentication",
                    "មេរៀនទី ៣៖ ភ្ជាប់ Bakong KHQR & Telegram Bot",
                    "មេរៀនទី ៤៖ បង្ហោះឡើង Vercel / Cloud 24/7",
                  ][activeLesson]
                }
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {
                  [
                    "ដំឡើង VS Code, Git, Node.js/Python និងរចនាសម្ព័ន្ធ Folder តាមស្តង់ដារការងារពិត។",
                    "រៀបចំ Prisma / PostgreSQL និងប្រព័ន្ធ Login សុវត្ថិភាពជាមួយ Role ADMIN / USER។",
                    "បង្កើត Dynamic KHQR ផ្ទៀងផ្ទាត់ការបង់ប្រាក់ស្វ័យប្រវត្តិ និងផ្ញើដំណឹងចូល Telegram ភ្លាមៗ។",
                    "Push ទៅ GitHub, ដាក់ Environment Variables និងភ្ជាប់ Domain ពិតឱ្យអតិថិជនប្រើប្រាស់។",
                  ][activeLesson]
                }
              </p>
              <pre className="rounded-xl bg-slate-950 text-emerald-300 p-4 text-xs overflow-x-auto">
                {
                  [
                    "npm create next-app@latest my-store --typescript --tailwind\ncd my-store && npm run dev",
                    "npx prisma init\nnpx prisma db push && npx prisma generate",
                    "const res = await fetch('https://api-bakong.nbc.gov.kh/v1/check_transaction_by_md5', {\n  method: 'POST',\n  headers: { Authorization: `Bearer ${token}` }\n});",
                    "git push origin main\n# Vercel auto-builds & deploys live in 60 seconds!",
                  ][activeLesson]
                }
              </pre>
            </div>
          </div>
        )}

        {demo.kind === "service_web" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: "RM Khmer Luxury Portfolio",
                desc: "រចនាបែប Luxury ២ ភាសា ខ្មែរ/អង់គ្លេស",
                url: "/demos/rm-khmer-portfolio.html",
              },
              {
                name: "Sovann React Bilingual Site",
                desc: "Website ទំនើបល្បឿនលឿនបំផុត",
                url: "/demos/sovann-portfolio",
              },
              {
                name: "Coffee POS Live Demo",
                desc: "ប្រព័ន្ធ Web App អាជីវកម្មពេញលេញ",
                url: "/demos/coffee-pos-demo.html",
              },
            ].map((item) => (
              <div key={item.name} className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <Globe className="h-8 w-8 text-primary" />
                <h3 className="font-bold text-base">{item.name}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
                <Link
                  href={item.url}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  បើកមើលគំរូពិត <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {demo.kind === "service_bot" && (
          <div className="max-w-lg mx-auto rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-bold flex items-center gap-2">
              <Bot className="h-5 w-5 text-sky-500" /> សាកល្បង Telegram Shop Bot Simulator
            </h2>
            <div className="space-y-2 rounded-xl bg-slate-950 text-slate-100 p-4 min-h-[200px] text-xs leading-relaxed">
              {botLog.map((line, i) => (
                <div key={i} className="rounded-lg bg-slate-800/80 p-2.5 whitespace-pre-line">
                  {line}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  setBotLog((l) => [
                    ...l,
                    "🛍️ ម៉ឺនុយទំនិញ៖\n1. កញ្ចប់ VIP — $15\n2. ផលិតផលឌីជីថល — $25\n(អតិថិជនចុចទិញភ្លាមក្នុង Telegram!)",
                  ])
                }
                className="rounded-xl bg-sky-500/15 border border-sky-500/30 py-2 text-xs font-bold text-sky-600 dark:text-sky-300"
              >
                🛍️ មើលទំនិញ
              </button>
              <button
                type="button"
                onClick={() =>
                  setBotLog((l) => [
                    ...l,
                    "💳 បង្កើត Bakong KHQR $15.00 រួចរាល់!\n✅ ស្កេនរួច Bot ផ្ទៀងផ្ទាត់ស្វ័យប្រវត្តិ និងផ្ញើទំនិញភ្លាម!",
                  ])
                }
                className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-300"
              >
                💳 បង់ KHQR
              </button>
              <button
                type="button"
                onClick={() =>
                  setBotLog((l) => [
                    ...l,
                    "🔔 ជូនដំណឹងទៅ Admin ភ្លាម៖ មាន Order ថ្មី #ORD-2026 ($15.00 — PAID ✅)",
                  ])
                }
                className="rounded-xl bg-amber-500/15 border border-amber-500/30 py-2 text-xs font-bold text-amber-600 dark:text-amber-300"
              >
                🔔 តេស្ត Alert
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
