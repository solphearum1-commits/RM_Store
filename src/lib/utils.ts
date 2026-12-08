import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const EXCHANGE_RATE_KHR = 4100;

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatKhr(usdOrKhr: number, isAlreadyKhr = false): string {
  const khr = isAlreadyKhr ? Math.round(usdOrKhr) : Math.round(usdOrKhr * EXCHANGE_RATE_KHR);
  return `${khr.toLocaleString("en-US")} ៛`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || `product-${Date.now()}`;
}

export const CATEGORY_LABELS: Record<string, string> = {
  ALL: "ទាំងអស់",
  SOURCE_CODE: "Source Code",
  ACCOUNT: "អាខោន Gemini Pro",
  COURSE: "វគ្គបង្រៀន",
  SERVICE: "សេវាកម្មផ្សេងៗ",
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "កំពុងរង់ចាំត្រួតពិនិត្យ",
  APPROVED: "បានអនុម័ត",
  REJECTED: "បានបដិសេធ",
};

export const REQUEST_STATUS_LABELS: Record<string, string> = {
  NEW: "ថ្មី",
  IN_PROGRESS: "កំពុងដំណើរការ",
  COMPLETED: "បានបញ្ចប់",
};

export function getBuildStatusInfo(buildStatus: string, category?: string) {
  switch (buildStatus) {
    case "IN_PROGRESS":
      return {
        label: "កំពុងធ្វើ",
        overlayClass: "bg-sky-600/95 border border-sky-300/50",
        badgeTone: "blue" as const,
        canBuy: false,
      };
    case "NOT_OPEN":
      return {
        label: "មិនទាន់បើក",
        overlayClass: "bg-amber-500/95 border border-amber-300/50",
        badgeTone: "amber" as const,
        canBuy: false,
      };
    case "NOT_CREATED":
      return {
        label: "មិនទាន់បានបង្កើត",
        overlayClass: "bg-amber-600/95 border border-amber-300/50",
        badgeTone: "amber" as const,
        canBuy: false,
      };
    default:
      return {
        label:
          category === "SERVICE"
            ? "ទទួលធ្វើ"
            : category === "COURSE"
            ? "បើកបង្រៀន"
            : "បានបង្កើត",
        overlayClass: "bg-emerald-600/95 border border-emerald-300/40",
        badgeTone: "green" as const,
        canBuy: true,
      };
  }
}
