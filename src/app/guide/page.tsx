"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Database,
  Terminal,
  Copy,
  Check,
  Bot,
  CreditCard,
  Rocket,
  AlertTriangle,
  BookOpen,
  ArrowLeft,
} from "lucide-react";

type TabId = "mysql" | "postgres" | "nextjs" | "python" | "deploy";

function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-slate-950 text-slate-100 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-xs">
        <span className="font-semibold text-slate-300">{label || "Terminal / Config"}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-sky-300 hover:bg-slate-700"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "បានចម្លង" : "ចម្លង"}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-[13px] overflow-x-auto leading-relaxed font-mono text-emerald-300">
        {code}
      </pre>
    </div>
  );
}

export default function SetupGuidePage() {
  const [tab, setTab] = useState<TabId>("mysql");

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "mysql", label: "ភ្ជាប់ MySQL (XAMPP)", icon: <Database className="h-4 w-4" /> },
    { id: "postgres", label: "ភ្ជាប់ PostgreSQL (Neon + Prisma)", icon: <Database className="h-4 w-4" /> },
    { id: "nextjs", label: "ដំឡើង Next.js / React", icon: <Terminal className="h-4 w-4" /> },
    { id: "python", label: "Python Bot & Mini App", icon: <Bot className="h-4 w-4" /> },
    { id: "deploy", label: "Bakong KHQR & Deploy", icon: <Rocket className="h-4 w-4" /> },
  ];

  return (
    <div className="container py-10 max-w-5xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
            <BookOpen className="h-4 w-4" />
            RM_Store Developer Documentation
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            មគ្គុទ្ទេសក៍ដំឡើង Source Code និងរបៀបភ្ជាប់ Database
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            ណែនាំលម្អិតជាជំហានៗសម្រាប់អ្នកចាប់ផ្តើមដំបូង ងាយយល់ ធ្វើតាមបានភ្លាមៗ រួមទាំងរបៀបភ្ជាប់ MySQL, PostgreSQL (Neon), ការកំណត់ `.env`, Bakong KHQR និងការបង្ហោះឡើង Internet 24/7។
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> ត្រឡប់ទៅហាងទំនិញ
        </Link>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
              tab === item.id
                ? "bg-primary text-primary-foreground shadow-md"
                : "border border-border bg-card hover:bg-muted"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* Content Card */}
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        {tab === "mysql" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
              <Database className="h-5 w-5" /> របៀបបង្កើត និងភ្ជាប់ Database MySQL (សម្រាប់ POS កាហ្វេ & PHP Food Shop)
            </h2>

            <ol className="space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li>
                <strong>ដំឡើង XAMPP៖</strong> ទាញយកពី <code>apachefriends.org</code> រួចបើក <b>XAMPP Control Panel</b> → ចុច <b>Start</b> លើ <b>Apache</b> និង <b>MySQL</b> ឱ្យចេញពណ៌បៃតង។
              </li>
              <li>
                <strong>បង្កើត Database ថ្មី៖</strong> បើក Browser ចូល <code>http://localhost/phpmyadmin</code> → ចុច <b>New</b> → វាយឈ្មោះ Database (ឧ. <code>coffee_nuck</code> ឬ <code>food_shop</code>) → ជ្រើស Collation <code>utf8mb4_unicode_ci</code> → ចុច <b>Create</b>។
              </li>
              <li>
                <strong>នាំចូលតារាង (Import SQL)៖</strong> ចុចលើឈ្មោះ Database ដែលទើបបង្កើត → ចុច Tab <b>Import</b> → ចុច <b>Choose File</b> ជ្រើសឯកសារ <code>.sql</code> ក្នុង Folder កូដ (ឧ. <code>schema.sql</code>) → ចុច <b>Import / Go</b>។
              </li>
              <li>
                <strong>ភ្ជាប់ក្នុងកូដ៖</strong>
              </li>
            </ol>

            <CodeBlock
              label="សម្រាប់ Node.js / Coffee POS (server/.env)"
              code={`PORT=4000
DATABASE_URL="mysql://root:@127.0.0.1:3306/coffee_nuck"
JWT_SECRET="your-super-secret-key-2026"`}
            />

            <CodeBlock
              label="សម្រាប់ PHP (config/database.php)"
              code={`<?php
$host = "localhost";
$dbname = "food_shop";
$username = "root";
$password = ""; // ក្នុង XAMPP លំនាំដើមគឺទទេ
$conn = new mysqli($host, $username, $password, $dbname);
?>`}
            />
          </div>
        )}

        {tab === "postgres" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
              <Database className="h-5 w-5" /> របៀបភ្ជាប់ Database PostgreSQL លើ Cloud Free (Neon.tech + Prisma)
            </h2>
            <p className="text-sm text-muted-foreground">
              វិធីនេះប្រើសម្រាប់គម្រោង Next.js / Full-Stack (RM_Store, POS Inventory, E-Commerce KHQR) ដោយមិនបាច់ដំឡើង Database លើកុំព្យូទ័រទេ និងអាចភ្ជាប់ជាមួយ Vercel បានភ្លាម!
            </p>

            <ol className="space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li>
                ចូលទៅ <code>https://neon.tech</code> → ចុច <b>Sign Up</b> ជាមួយ Google ឬ GitHub (Free \$0)។
              </li>
              <li>
                ចុច <b>Create Project</b> → ជ្រើស Region <code>Singapore (ap-southeast-1)</code> ដើម្បីឱ្យលឿននៅកម្ពុជា → ចុច <b>Create</b>។
              </li>
              <li>
                ចុច <b>Connect</b> → ចម្លង <b>Connection String</b> ដែលចាប់ផ្តើមដោយ <code>postgresql://...</code>។
              </li>
              <li>
                បើក Folder គម្រោងក្នុង VS Code → ចម្លង <code>.env.example</code> ទៅជា <code>.env</code> រួច Paste ចូល <code>DATABASE_URL</code>៖
              </li>
            </ol>

            <CodeBlock
              label="ឯកសារ .env (PostgreSQL Neon)"
              code={`DATABASE_URL="postgresql://user:password@ep-xxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="change-this-to-a-random-secret-key"`}
            />

            <CodeBlock
              label="បញ្ជា Terminal ដើម្បីបង្កើតតារាង Database ស្វ័យប្រវត្តិ (Prisma)"
              code={`npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev`}
            />

            <div className="rounded-xl bg-sky-500/10 border border-sky-500/30 p-4 text-xs sm:text-sm">
              💡 <b>គន្លឹះពិសេស៖</b> ចង់មើលទិន្នន័យតារាង Database ស្អាតៗក្នុង Browser? វាយពាក្យបញ្ជា <code>npx prisma studio</code> ក្នុង Terminal!
            </div>
          </div>
        )}

        {tab === "nextjs" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
              <Terminal className="h-5 w-5" /> របៀបដំឡើង Source Code Next.js / React ក្នុង VS Code
            </h2>

            <ol className="space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li>ដំឡើង <b>Node.js (LTS v18+)</b> ពី <code>nodejs.org</code> និង <b>VS Code</b>។</li>
              <li>ពន្លាឯកសារ <code>.zip</code> ដែលបានទាញយក រួចចុច <b>File → Open Folder...</b> ក្នុង VS Code។</li>
              <li>បើក Terminal ក្នុង VS Code (ចុច <code>Ctrl + `</code>) រួចដំឡើងបណ្ណាល័យ៖</li>
            </ol>

            <CodeBlock
              label="ដំឡើង និងបើក Website លើកុំព្យូទ័រ"
              code={`npm install
npm run dev`}
            />

            <p className="text-sm text-muted-foreground">
              បន្ទាប់មកបើក Chrome ចូល <code>http://localhost:3000</code> (សម្រាប់ Next.js) ឬ <code>http://localhost:5173</code> (សម្រាប់ Vite/React)។
            </p>
          </div>
        )}

        {tab === "python" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
              <Bot className="h-5 w-5" /> របៀបដំឡើង Python Telegram Bot &amp; Telegram Mini App
            </h2>

            <ol className="space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li>ដំឡើង <b>Python 3.10+</b> (ពេលដំឡើងកុំភ្លេចធីក <b>Add Python to PATH</b>)។</li>
              <li>ចូល <code>@BotFather</code> លើ Telegram → វាយ <code>/newbot</code> → ចម្លង <b>Bot Token</b>។</li>
              <li>ចម្លង <code>.env.example</code> ទៅ <code>.env</code> រួចដាក់ <code>BOT_TOKEN</code>។</li>
              <li>បើក Terminal ក្នុង VS Code រួចវាយតាមលំដាប់ (Windows PowerShell)៖</li>
            </ol>

            <CodeBlock
              label="បង្កើត Virtual Environment និងដំណើរការ Bot"
              code={`python -m venv .venv
.\\.venv\\Scripts\\pip install -r requirements.txt
.\\.venv\\Scripts\\python bot.py`}
            />

            <p className="text-sm text-muted-foreground">
              សម្រាប់ <b>Telegram Mini App</b>៖ បង្ហោះ Folder <code>mini-app/</code> ឡើង Vercel ឬ Netlify Drop ដើម្បីបាន Link <code>https://...</code> រួចដាក់ Link នោះក្នុង <code>MINI_APP_URL</code> និងក្នុង <code>@BotFather</code> (<code>/setmenubutton</code>)។
            </p>
          </div>
        )}

        {tab === "deploy" && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
              <CreditCard className="h-5 w-5" /> របៀបភ្ជាប់ Bakong KHQR និងបង្ហោះឡើង Vercel 24/7
            </h2>

            <CodeBlock
              label="ការកំណត់ Bakong Open API ក្នុង .env (Server-side Only)"
              code={`BAKONG_API_TOKEN="eyJhbGciOi..."
BAKONG_API_BASE_URL="https://api-bakong.nbc.gov.kh"
BAKONG_ACCOUNT_ID="yourname@wing"
BAKONG_ACCOUNT_INFO_USD="123456789"
BAKONG_ACQUIRING_BANK="Wing Bank"
BAKONG_MERCHANT_NAME="YOUR SHOP"
BAKONG_MERCHANT_CITY="Phnom Penh"`}
            />

            <ol className="space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li>Push កូដទៅ GitHub (ត្រូវប្រាកដថា <code>.gitignore</code> មាន <code>.env</code> និង <code>node_modules</code>)។</li>
              <li>ចូល <code>https://vercel.com</code> → <b>Add New Project</b> → ជ្រើស GitHub Repo របស់អ្នក។</li>
              <li>ចុច <b>Import .env</b> ដើម្បីបញ្ចូល Environment Variables ទាំងអស់ → ចុច <b>Deploy</b>។</li>
              <li>ក្រោយ Deploy ចប់ កែ <code>NEXTAUTH_URL</code> ទៅជា Link <code>https://your-site.vercel.app</code> រួចចុច <b>Redeploy</b> ១ ដង។</li>
            </ol>
          </div>
        )}

        {/* Troubleshooting Box */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
          <p className="text-sm font-bold flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-4 w-4" /> ដោះស្រាយបញ្ហាទូទៅ (Troubleshooting)
          </p>
          <ul className="text-xs sm:text-sm space-y-1 text-muted-foreground list-disc pl-5">
            <li><b>Prisma EPERM error លើ Windows៖</b> បិទ Terminal/Server ដែលកំពុងរត់សិន រួចវាយ <code>npx prisma generate</code> ម្តងទៀត។</li>
            <li><b>Connection Refused (MySQL/PostgreSQL)៖</b> ពិនិត្យថា MySQL ក្នុង XAMPP បាន Start ហើយ ឬពិនិត្យ <code>DATABASE_URL</code> ក្នុង <code>.env</code> កុំឱ្យខុសពាក្យសម្ងាត់។</li>
            <li><b>ត្រូវការជំនួយផ្ទាល់?</b> ផ្ញើលេខ Order របស់អ្នកមក Telegram Support <code>@khmerdigital_store_bot</code> ២៤/៧!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
