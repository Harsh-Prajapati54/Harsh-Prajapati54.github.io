import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { MoreProjects } from "@/components/sections/more-projects";
import { OpenSource } from "@/components/sections/open-source";
import { SiteHeader } from "@/components/sections/site-header";
import { Work } from "@/components/sections/work";
import { buttonStyles } from "@/components/links";

export default function HomePage() {
  return (
    <div id="top">
      <a
        href="#work"
        className={`${buttonStyles.primary} sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:inline-flex focus:px-5`}
      >
        Skip to my work
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <MoreProjects />
        <OpenSource />
        <About />
      </main>
      <Contact />
    </div>
  );
}
