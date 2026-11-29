import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Contact } from "@/components/sections/Contact";

export const metadata = {
  title: "Contact",
  description:
    "Contactez MAMIZARA Henri Canisius pour un projet IA, MLOps ou une opportunité de collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="pt-24">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
