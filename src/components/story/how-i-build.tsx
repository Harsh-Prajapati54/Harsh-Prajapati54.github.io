import { beats } from "@/data/how-i-build";
import { SectionHeader } from "@/components/sections/section-header";
import { StoryFigure } from "@/components/story/story-figure";
import { StoryUpgrade } from "@/components/story/story-upgrade";

/**
 * "How I build": four beats. The server renders them as a readable stack with
 * a static figure each (no JS, reduced motion); the pinned, scroll-driven
 * version replaces it once loaded.
 */
export function HowIBuild() {
  return (
    <section id="how-i-build" className="border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="04" eyebrow="Engineering Discipline" title="How I build" />

        <div data-story-static className="space-y-14">
          {beats.map((beat, k) => (
            <div
              key={beat.id}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12"
            >
              <article>
                <div className="mb-4 font-mono text-xs text-muted-foreground">
                  {k + 1} / {beats.length}
                </div>
                <h3 className="font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                  {beat.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {beat.body}
                </p>
                {beat.sources ? (
                  <ul className="mt-4 space-y-1 text-sm text-foreground/85">
                    {beat.sources.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
              <StoryFigure beat={beat} />
            </div>
          ))}
        </div>

        <StoryUpgrade beats={beats} />
      </div>
    </section>
  );
}
