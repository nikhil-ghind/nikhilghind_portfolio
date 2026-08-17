import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Proof, TrustRow } from "@/components/site/proof";
import { Notes } from "@/components/site/notes";
import { Experience } from "@/components/site/experience";
import { Work } from "@/components/site/work";
import { Projects } from "@/components/site/projects";
import { Skills } from "@/components/site/skills";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

/**
 * Section order follows the argument:
 * claim → credibility → numbers → judgment → track record → flagship work →
 * open source → toolkit → who → how to reach.
 * All copy lives in content/{profile,work,projects}.ts.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <TrustRow />
        <Proof />
        <Notes />
        <Experience />
        <Work />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
