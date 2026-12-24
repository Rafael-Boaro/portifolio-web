import React from "react";
import { MotionConfig } from "framer-motion";
import { BackToTop } from "./components/ui/BackToTop";
import { Nav } from "./components/sections/Nav";
import { Hero } from "./components/sections/Hero";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Featured } from "./components/sections/Featured";
import { AllProjects } from "./components/sections/AllProjects";
import { Education } from "./components/sections/Education";
import { Footer } from "./components/sections/Footer";

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF6EF] text-[#2B2620] antialiased selection:bg-[#E9DEC9] selection:text-[#2B2620]">
        <Nav />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Featured />
          <AllProjects />
          <Education />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
};

export default App;
