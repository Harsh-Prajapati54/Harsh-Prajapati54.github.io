"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  className: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [label, setLabel] = useState("Copy email");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Could not copy");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel("Copy email"), 2000);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
