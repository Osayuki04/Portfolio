import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Content } from "@/components/Content";
import { Resources } from "@/components/Resources";
import { TechStack } from "@/components/TechStack";
import { Contact } from "@/components/Contact";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";
import { MobileResumeFab } from "@/components/ui/MobileResumeFab";
import { JsonLd } from "@/components/seo/JsonLd";
import { profilePageJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <Navbar />
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <main>
        <Hero />
        <Projects />
        <Services />
        <Experience />
        <About />
        <Content />
        <Resources />
        <TechStack />
        <Contact />
        <Support />
      </main>
      <Footer />
      <MobileResumeFab />
    </>
  );
}
