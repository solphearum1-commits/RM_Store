"use client";

import React, { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldInput } from "@/components/ui/field";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telegramUsername, setTelegramUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, telegramUsername }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "មិនអាចចុះឈ្មោះបានទេ");
        setLoading(false);
        return;
      }

      await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("មានបញ្ហាការតភ្ជាប់");
      setLoading(false);
    }
  }

  return (
    <div className="container py-14 max-w-md">
      <div className="rounded-2xl border border-border bg-card p-7 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold">បង្កើតគណនីថ្មី</h1>
          <p className="text-xs text-muted-foreground">
            ចុះឈ្មោះដើម្បីរក្សាទុកប្រវត្តិការទិញ និងងាយស្រួលទាញយក Source Code ឬវគ្គសិក្សា
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">ឈ្មោះពេញ *</label>
            <FieldInput
              required
              placeholder=""
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">អ៊ីមែល *</label>
            <FieldInput
              type="email"
              required
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Telegram Username (ស្រេចចិត្ត)</label>
            <FieldInput
              placeholder=""
              value={telegramUsername}
              onChange={(e) => setTelegramUsername(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">ពាក្យសម្ងាត់ (យ៉ាងតិច ៦ តួអក្សរ) *</label>
            <FieldInput
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" disabled={loading} className="w-full">
            <UserPlus className="h-4 w-4" />
            {loading ? "កំពុងបង្កើតគណនី..." : "ចុះឈ្មោះឥឡូវនេះ"}
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          មានគណនីរួចហើយមែនទេ?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            ចូលគណនី
          </Link>
        </p>
      </div>
    </div>
  );
}
