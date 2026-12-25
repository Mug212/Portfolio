import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Navbar from "../components/Navbar";
import { lazy, Suspense } from "react";
import CursorFollower from "../components/CursorFollower";
import TechMarquee from "../components/TechMarquee";
import { useReveal } from "../hooks/use-reveal";
import SafeBoundary from "../components/SafeBoundary";

const ThreeBackground = lazy(() => import("../components/ThreeBackground"));

const Index = () => {
  useReveal();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      {/* layered backdrop: soft glows, editor grid, 3D shapes, scanlines in terminal mode */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[hsl(var(--glow-a)/0.16)] blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[hsl(var(--glow-b)/0.12)] blur-3xl" />
        <div className="bg-grid absolute inset-0" />
        <div className="bg-rays absolute inset-x-0 top-0 h-screen opacity-70" />
        <div className="bg-dots absolute -left-10 top-40 h-72 w-72" />
        <div className="bg-dots absolute -right-10 top-[28rem] h-72 w-72" />
      </div>
      <SafeBoundary>
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      </SafeBoundary>
      <div aria-hidden="true" className="scanlines pointer-events-none fixed inset-0 z-[60]" />
      <CursorFollower />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default Index;
