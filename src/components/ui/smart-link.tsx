import * as React from "react";
import { isConfiguredValue } from "@/data/portfolio";

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

/**
 * Renders an external anchor when `href` is a real URL. Links that still hold
 * an `[INSERT_...]` placeholder render nothing, so no placeholder ships.
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (!isConfiguredValue(href)) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
