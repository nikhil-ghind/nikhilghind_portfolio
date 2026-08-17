import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Proof, TrustRow } from "@/components/site/proof";
import { Notes } from "@/components/site/notes";
import { Work } from "@/components/site/work";
import { Method } from "@/components/site/method";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

/**
 * Section order follows the reference theme's argument:
 * claim → credibility → numbers → judgment → evidence → trajectory → who → how to reach.
 * All copy lives in content/profile.ts and content/work.ts.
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
        <Work />
        <Method />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
