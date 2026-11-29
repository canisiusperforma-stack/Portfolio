import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Projects } from "@/components/sections/Projects";

export const metadata = {
  title: "Projets",
  description:
    "Projets d'ingénierie Machine Learning et MLOps : plateformes d'analyse, systèmes intelligents et pipelines industrialisés.",
};

export default function ProjectsPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="pt-24">
        <Projects />
      </main>
      <Footer />
    </>
  );
}
