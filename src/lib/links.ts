/**
 * True when a link or contact value has been filled in with a real value
 * instead of an `[INSERT_...]` placeholder. Kept outside the data module so
 * client components can use it without bundling all portfolio content.
 */
export function isConfiguredValue(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.startsWith("[INSERT_");
}
