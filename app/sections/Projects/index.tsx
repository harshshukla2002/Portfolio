"use client";

import React from "react";

import { projects } from "./data.json";
import ProjectCard from "@/app/components/ProjectCard";
import Stagger from "@/app/components/Stagger";
import { useScroll } from "@/app/context/ScrollContext";

function Projects() {
  const { projectsRef: ref } = useScroll();

  return (
    <section ref={ref} id="projects" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mont-eyebrow">Projects</span>
              <h2 className="mont-title mt-5 text-4xl md:text-5xl">
                Selected <span className="text-ink-soft">recent work</span>
              </h2>
            </div>
            <p className="mont-index">(04 — Projects)</p>
          </div>

          <Stagger className="mt-12 flex flex-col divide-y divide-border">
            {projects.map((proj, i) => (
              <ProjectCard
                key={proj.title}
                index={i + 1}
                title={proj.title}
                type={proj.type}
                period={proj.period}
                role={proj.role}
                desc={proj.desc}
                clients={proj.clients}
                tech={proj.tech}
                link={proj.link}
                private={proj.private}
              />
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export default Projects;
