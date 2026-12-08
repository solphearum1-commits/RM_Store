import React from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "default" | "blue" | "green" | "amber" | "red" | "purple";

const toneStyles: Record<BadgeTone, string> = {
  default: "bg-secondary text-secondary-foreground",
  blue: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/20",
  green: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/20",
  red: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/20",
  purple: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/20",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
