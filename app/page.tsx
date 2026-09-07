"use client";

import AboutMe from "./sections/AboutMe";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Name from "./sections/Name";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Stats from "./sections/Stats";
import Marquee from "./components/Marquee";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <div>
      <Reveal>
        <Name />
      </Reveal>
      <Marquee />
      <Reveal>
        <Stats />
      </Reveal>
      <Reveal>
        <AboutMe />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </div>
  );
}
