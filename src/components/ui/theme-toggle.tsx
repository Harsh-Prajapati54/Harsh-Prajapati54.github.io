"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Accessible dark/light theme toggle button. Uses CSS `.dark` visibility
 * classes for icons so SSR and hydration never flicker or mismatch.
 */
export function ThemeToggle({
  className,
  showLabel = false,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const nextLabel =
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
      className={cn(
        "interactive-quiet inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card text-foreground/80 hover:border-border-strong hover:bg-card-elevated hover:text-foreground focus-visible:border-border-strong focus-visible:bg-card-elevated focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
        showLabel
          ? "h-10 w-full rounded-lg px-4 font-mono text-xs font-medium"
          : "size-9",
        className
      )}
    >
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="block size-4 dark:hidden" aria-hidden="true" />
      {showLabel ? (
        <>
          <span className="hidden dark:inline">Light Mode</span>
          <span className="inline dark:hidden">Dark Mode</span>
        </>
      ) : null}
    </button>
  );
}
