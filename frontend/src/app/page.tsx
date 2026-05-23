import Hero from "@/components/sections/Hero";
import IconCards from "@/components/sections/IconCards";
import Repos from "@/components/sections/Repos";
import ValueProp from "@/components/sections/ValueProp";
import Features from "@/components/sections/Features";
import Diagrams from "@/components/sections/Diagrams";
import Chat from "@/components/sections/Chat";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* 1. Hero — headline + search + bar chart visual */}
      <Hero />

      {/* 2. Icon cards grid — matches Code Wiki section 2 screenshots */}
      <IconCards />

      {/* 3. Public repos showcase */}
      <Repos />

      {/* 4. Private repo CTA — "Experimente" + code demo */}
      <ValueProp />

      {/* 5. Feature cards — 5 features with icon + description */}
      <Features />

      {/* 6. Diagrams — 3D cube + "Converse com sua base de código" */}
      <Diagrams />

      {/* 7. Chat mockup demo */}
      <Chat />

      {/* 8. Footer */}
      <Footer />
    </>
  );
}
