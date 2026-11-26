"use client";

import * as React from "react";
import { isConfiguredValue } from "@/data/portfolio";
import { useToast } from "@/components/ui/toast-provider";

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  placeholderNote?: string;
  children: React.ReactNode;
}

/**
 * Renders a real external anchor when `href` is a live URL, or a safe
 * interactive placeholder trigger when `href` still holds `[INSERT_...]`.
 * Ensures zero broken links while preserving one-line swaps in `portfolio.ts`.
 */
export function SmartLink({
  href,
  placeholderNote,
  children,
  className,
  onClick,
  ...rest
}: SmartLinkProps) {
  const { showToast } = useToast();

  if (isConfiguredValue(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      data-placeholder={href}
      title={`Update ${href} in src/data/portfolio.ts`}
      onClick={() => {
        showToast(
          placeholderNote ?? `Set ${href} in src/data/portfolio.ts`,
          "info"
        );
      }}
      className={className}
    >
      {children}
    </button>
  );
}
