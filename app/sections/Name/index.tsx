"use client";

import { useScroll } from "@/app/context/ScrollContext";
import React from "react";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";

const RESUME_URL =
  "https://drive.google.com/file/d/1YijcONLn2f9HSgHhxXI7OOEJy2r_RwYa/view?usp=sharing";

/* capability highlights — real work, not just a language list */
const CAPABILITIES = [
  "Payment Systems",
  "Real-time · MQTT / Socket.IO",
  "White-label Architecture",
  "Native Kotlin Modules",
  "Firebase / FCM",
  "CI/CD · OTA",
];

const BRANDS = ["HPCL", "Servotech", "Zynetic", "Nikol EV", "EVFC"];

const MINI = [
  { value: "30+", label: "White-label apps live" },
  { value: "5+", label: "Payment gateways" },
];

const Name = () => {
  const { homeRef: ref, contactRef } = useScroll();

  return (
    <section ref={ref} id="home" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card relative overflow-hidden px-6 py-14 md:px-12 md:py-20">
          {/* ambient light blobs inside the hero glass */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--lime) 45%, transparent), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--accent-2) 35%, transparent), transparent 70%)",
            }}
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.9fr]">
            {/* ---- left: pitch ---- */}
            <div className="flex flex-col items-start text-left">
              <span className="status-pill">
                <span className="status-dot" /> Available for new projects
              </span>

              <span className="mont-eyebrow mt-5">
                Full-Stack Developer · React Native
              </span>

              <h1 className="mont-title mt-5 text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-[4.3rem]">
                I ship <span className="mont-mark">production apps</span> that
                scale to thousands of users.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Core developer on a single React Native + TypeScript codebase
                shipped as{" "}
                <span className="font-medium text-ink">30+ white-label</span>{" "}
                EV-charging apps. I own features end to end — Node.js APIs and
                MongoDB to the screens that consume them — including payments
                across{" "}
                <span className="font-medium text-ink">5+ gateways</span>,
                real-time IoT, and{" "}
                <span className="font-medium text-ink">~40% faster startup</span>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    contactRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mont-btn mont-btn--lime"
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

              {/* capability chips */}
              <div className="mt-9 flex flex-wrap items-center gap-2.5">
                {CAPABILITIES.map((t) => (
                  <span key={t} className="mont-chip">
                    {t}
                  </span>
                ))}
              </div>

              {/* shipped-for brand strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-soft">
                  Shipped for
                </span>
                {BRANDS.map((b) => (
                  <span
                    key={b}
                    className="font-display text-sm font-medium text-ink/70"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* ---- right: glass ID card ---- */}
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              <div className="mont-card card-accent relative p-7">
                <div className="spin-border" />

                <div className="relative flex items-center gap-4">
                  <div className="orb float h-16 w-16 text-xl">HS</div>
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">
                      Harsh Shukla
                    </p>
                    <p className="text-sm text-ink-soft">
                      SDE I · React Native @ Kazam
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 grid grid-cols-2 gap-3">
                  {MINI.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                    >
                      <p className="font-display text-2xl font-bold leading-none">
                        <span className="mont-mark">{m.value}</span>
                      </p>
                      <p className="mt-1.5 text-xs text-ink-soft">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="relative mt-5 flex items-center justify-between">
                  <span className="status-pill">
                    <span className="status-dot" /> Online
                  </span>
                  <span className="text-sm text-ink-soft">Rewa, IN · Remote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Name;
