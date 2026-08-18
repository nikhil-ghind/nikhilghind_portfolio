import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { TrustRow } from "@/components/site/trust-row";
import { Decisions } from "@/components/site/decisions";
import { Experience } from "@/components/site/experience";
import { Education } from "@/components/site/education";
import { ProfessionalProjects } from "@/components/site/professional-projects";
import { Work } from "@/components/site/work";
import { Projects } from "@/components/site/projects";
import { Skills } from "@/components/site/skills";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

/**
 * Section order follows the argument:
 * claim → credibility → career arc → work shipped on the job → credentials →
 * flagship projects → open source → toolkit → trade-offs → who → how to reach.
 *
 * Trade-offs sits late on purpose: the decisions read as earned once the work
 * they came from is already on the page.
 *
 * All copy lives in content/{profile,work,projects}.ts.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <TrustRow />
        <Experience />
        <ProfessionalProjects />
        <Education />
        <Work />
        <Projects />
        <Skills />
        <Decisions />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
