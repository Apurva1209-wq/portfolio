import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Achievements } from "@/components/sections/Achievements";
import { Objective } from "@/components/sections/Objective";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Editorial Section Rhythm: Paper -> Paper-2 -> Ink */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Achievements />
      <Objective />
      <Contact />
    </div>
  );
}
