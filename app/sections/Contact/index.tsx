"use client";

import React from "react";
import { MdLocationPin } from "react-icons/md";
import { SiGmail } from "react-icons/si";
import { FaPhone } from "react-icons/fa6";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

import { useScroll } from "@/app/context/ScrollContext";

const RESUME_URL =
  "https://drive.google.com/file/d/1YijcONLn2f9HSgHhxXI7OOEJy2r_RwYa/view?usp=sharing";

function Contact() {
  const { contactRef: ref } = useScroll();

  return (
    <section ref={ref} id="contact" className="scroll-mt-28">
      <div className="mont-wrap mt-4 pb-6">
        <div className="mont-panel-dark px-6 py-14 md:px-12 md:py-20">
          <span className="mont-eyebrow" style={{ color: "rgba(233,230,220,0.6)" }}>
            Contact
          </span>

          <h2 className="mont-title mt-6 text-5xl md:text-7xl">
            Let&apos;s work <span className="text-lime">together.</span>
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="mailto:harshshukla2312@gmail.com"
              className="mont-btn mont-btn--lime"
            >
              harshshukla2312@gmail.com <FiArrowUpRight size={18} />
            </a>
            <a
              href="/Harsh-Shukla-Resume.pdf"
              download="Harsh-Shukla-Resume.pdf"
              onClick={() => window.open(RESUME_URL, "_blank")}
              className="mont-btn h-13 border border-cream/30 text-cream hover:bg-cream hover:text-ink"
            >
              Download CV
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-cream/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <MdLocationPin size={20} className="text-lime" />
              <p className="text-cream/80">Rewa, Madhya Pradesh</p>
            </div>
            <div className="flex items-center gap-3">
              <SiGmail size={18} className="text-lime" />
              <p className="text-cream/80">harshshukla2312@gmail.com</p>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone size={16} className="text-lime" />
              <p className="text-cream/80">+91 7898118805</p>
            </div>
            <div className="flex items-center gap-5">
              <Link
                href="https://github.com/harshshukla2002"
                target="_blank"
                className="text-cream/80 underline-offset-4 hover:text-lime hover:underline"
              >
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/harsh-shukla12/"
                target="_blank"
                className="text-cream/80 underline-offset-4 hover:text-lime hover:underline"
              >
                LinkedIn
              </Link>
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
            <p className="text-sm text-cream/50">
              © {new Date().getFullYear()} Harsh Shukla. All rights reserved.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-display text-ink transition-transform hover:-translate-y-1"
            >
              Back to top <FiArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
