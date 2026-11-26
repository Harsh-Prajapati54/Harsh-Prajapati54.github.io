interface NumberTickerProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

function formatMetric(value: number, decimals: number, suffix: string): string {
  return (
    value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) + suffix
  );
}

/**
 * Displays tabular monospace benchmark figures statically from first paint
 * without count-up animation.
 */
export function NumberTicker({
  value,
  decimals = 0,
  suffix = "",
  className = "",
}: NumberTickerProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      {formatMetric(value, decimals, suffix)}
    </span>
  );
}
