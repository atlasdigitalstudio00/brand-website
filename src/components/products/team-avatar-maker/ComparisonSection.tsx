import { Check, Minus } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { comparisonRows, editions } from "@/content/products/team-avatar-maker";

function Cell({ value }: { value: boolean | string }) {
  const Icon = value ? Check : Minus;
  return (
    <span className={`inline-flex flex-col items-center gap-0.5 text-xs sm:text-sm ${value ? "text-[var(--color-accent)]" : "text-[var(--color-muted-foreground)]"}`}>
      <span className="inline-flex flex-col items-center gap-1 font-medium sm:flex-row sm:gap-1.5">
        <Icon aria-hidden="true" size={16} />
        {value ? "Included" : "Not included"}
      </span>
      {typeof value === "string" ? <span className="text-[var(--color-foreground)]">{value}</span> : null}
    </span>
  );
}

export function ComparisonSection() {
  return (
    <section id="compare" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="max-w-5xl">
        <SectionHeading
          title="Compare the editions"
          description="Every edition makes complete avatars. Advanced adds variety, presets and larger exports. Pro adds illustration styles, clothing and creative tools."
        />
        <div
          role="region"
          aria-label="Edition comparison"
          tabIndex={0}
          className="relative mt-10 overflow-x-auto rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-card)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        >
          <table className="w-full min-w-[17rem] text-center text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th scope="col" className="sticky left-0 bg-[var(--color-card)] py-5 pr-2 pl-4 text-left font-semibold sm:px-7">Feature</th>
                {editions.map((edition) => (
                  <th key={edition.id} scope="col" className="px-1 py-5 text-sm font-bold sm:px-4 sm:text-base">{edition.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="border-b border-[var(--color-border)] last:border-0">
                  <th scope="row" className="sticky left-0 bg-[var(--color-card)] py-4 pr-2 pl-4 text-left font-medium sm:px-7">
                    {row.feature}
                  </th>
                  {editions.map((edition) => (
                    <td key={edition.id} className="px-1 py-4 sm:px-4">
                      <Cell value={row[edition.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
