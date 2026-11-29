import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";

export const metadata = {
  title: "À propos",
  description:
    "Découvrez le parcours, les objectifs et les domaines d'intérêt de MAMIZARA Henri Canisius, ingénieur MLOps.",
};

export default function AboutPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="pt-24">
        <About />
        <Experience />
        <Certifications />
      </main>
      <Footer />
    </>
  );
}
