"use client";

import { useScroll } from "@/app/context/ScrollContext";
import React from "react";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";

const RESUME_URL =
  "https://drive.google.com/file/d/1YijcONLn2f9HSgHhxXI7OOEJy2r_RwYa/view?usp=sharing";

const TECH = ["React Native", "TypeScript", "React", "Next.js", "Node.js"];

const Name = () => {
  const { homeRef: ref, contactRef } = useScroll();

  return (
    <section ref={ref} id="home" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <span className="mont-eyebrow">
              React Native · Full Stack Developer
            </span>

            <h1 className="mont-title mt-6 text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.6rem]">
              I build production-grade{" "}
              <span className="mont-mark">mobile apps</span> that ship.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">
              React Native / Software Engineer with{" "}
              <span className="text-ink font-medium">2.5+ years</span> shipping
              production apps across EV-tech, aviation, and fitness — from
              white-label architecture and payments to performance and real-time
              features.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <button
                onClick={() =>
                  contactRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="mont-btn mont-btn--dark"
              >
                Let&apos;s talk <FiArrowUpRight size={18} />
              </button>
              <a
                href="/Harsh-Shukla-Resume.pdf"
                download="Harsh-Shukla-Resume.pdf"
                onClick={() => window.open(RESUME_URL, "_blank")}
                className="mont-btn mont-btn--ghost"
              >
                Download CV <FiArrowDown size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {TECH.map((t) => (
                <span key={t} className="mont-chip">
                  {t}
                </span>
              ))}
              <span className="text-ink-soft text-sm">…and more</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Name;
