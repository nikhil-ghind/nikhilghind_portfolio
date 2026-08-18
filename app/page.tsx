import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { TrustRow } from "@/components/site/trust-row";
import { Notes } from "@/components/site/notes";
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
 * flagship projects → open source → toolkit → judgment → who → how to reach.
 *
 * Notes ("How I approach systems work") sits late on purpose: it reads as
 * earned commentary after the evidence, rather than a claim made before it.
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
        <Notes />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
