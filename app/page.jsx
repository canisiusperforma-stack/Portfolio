import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { MLOpsPipeline } from "@/components/sections/MLOpsPipeline";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { LiveLab } from "@/components/sections/LiveLab";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

/** Page d'accueil — composition complète des sections. */
export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <TechStack />
        <MLOpsPipeline />
        <Projects />
        <Experience />
        <GitHubActivity />
        <LiveLab />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
