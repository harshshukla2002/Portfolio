"use client";

import React from "react";
import Image from "next/image";

import { Skills as TechSkills, categories } from "./data.json";
import { useScroll } from "@/app/context/ScrollContext";
import Stagger from "@/app/components/Stagger";

function Skills() {
  const { skillsRef: ref } = useScroll();

  return (
    <section ref={ref} id="skills" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mont-eyebrow">Skills</span>
              <h2 className="mont-title mt-5 text-4xl md:text-5xl">
                Tools I <span className="text-ink-soft">build with</span>
              </h2>
            </div>
            <p className="mont-index">(05 — Stack)</p>
          </div>

          <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:gap-16">
            {/* logo grid */}
            <div className="w-full lg:w-[42%]">
              <Stagger className="grid grid-cols-5 gap-4 rounded-2xl border border-border bg-cream-2 p-6">
                {TechSkills.map((skill) => (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="flex aspect-square items-center justify-center rounded-xl bg-white p-2.5 shadow-[0_6px_18px_-10px_rgba(0,0,0,0.9)] transition-transform hover:scale-105"
                  >
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </Stagger>
            </div>

            {/* category list */}
            <div className="w-full lg:w-[58%]">
              <Stagger as="dl" className="flex flex-col">
                {categories.map((c) => (
                  <div
                    key={c.label}
                    className="flex flex-col gap-1 border-b border-border py-4 md:flex-row md:gap-8"
                  >
                    <dt className="font-display w-32 shrink-0 text-lg font-medium">
                      {c.label}
                    </dt>
                    <dd className="text-ink-soft">{c.items}</dd>
                  </div>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
