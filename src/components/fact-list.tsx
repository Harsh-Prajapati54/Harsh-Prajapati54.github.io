import type { Fact } from "@/data/portfolio";

/** Terms and details with thin dividers. */
export function FactList({
  facts,
  strong = false,
}: {
  facts: Fact[];
  strong?: boolean;
}) {
  return (
    <dl className="border-t border-line text-[16px] leading-6">
      {facts.map((fact) => (
        <div
          key={fact.term}
          className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-line py-3"
        >
          <dt className="text-muted">{fact.term}</dt>
          <dd className={strong ? "font-semibold text-balance" : undefined}>
            {fact.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}
