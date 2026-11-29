import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { ViewTransition } from "react";
import { Gallery } from "@/components/work/gallery";
import { CurrentResearch } from "@/components/sections/current-research";
import { ClassicalArchive } from "@/components/sections/classical-archive";
import { StackPhilosophy } from "@/components/sections/stack-philosophy";
import { HowIBuild } from "@/components/story/how-i-build";
import { Writing } from "@/components/sections/writing";
import { Credentials } from "@/components/sections/credentials";
import { portfolioData, visibleNavLinks, writingReady } from "@/data/portfolio";
import { ContactFooter } from "@/components/sections/contact-footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-foreground"
      >
        Skip to selected systems
      </a>

      <Navbar
        links={visibleNavLinks}
        name={portfolioData.profile.name}
        monogram={portfolioData.profile.monogram}
        resumeUrl={portfolioData.links.resumePdf}
        githubUrl={portfolioData.links.github}
      />

      <ViewTransition
        enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
        exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
        default="none"
      >
      <main className="flex-1">
        <Hero />
        <Gallery />
        <CurrentResearch />
        <ClassicalArchive />
        <HowIBuild />
        <StackPhilosophy />
        {writingReady ? <Writing /> : null}
        <Credentials />
      </main>
      </ViewTransition>

      <ContactFooter />
    </div>
  );
}
