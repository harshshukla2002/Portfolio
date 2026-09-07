"use client";

import React, { useEffect, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { HiMenuAlt4 } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";

import "./styles.css";
import { useWidth } from "@/app/CustomHook/useWidth";
import { useScroll } from "@/app/context/ScrollContext";

const RESUME_URL =
  "https://drive.google.com/file/d/1Ex4jvjVNjB4Lnxo3eTj8g_-np3AdMNGQ/view?usp=sharing";

const Navbar = () => {
  const width = useWidth();
  const [open, setOpen] = useState(false);
  const {
    contactRef,
    aboutRef,
    experienceRef,
    projectsRef,
    skillsRef,
    homeRef,
  } = useScroll();

  const [active, setActive] = useState("home");

  const links = [
    { id: "home", label: "Home", ref: homeRef },
    { id: "about", label: "About", ref: aboutRef },
    { id: "experience", label: "Experience", ref: experienceRef },
    { id: "projects", label: "Projects", ref: projectsRef },
    { id: "skills", label: "Skills", ref: skillsRef },
    { id: "contact", label: "Contact", ref: contactRef },
  ];

  const go = (ref: (typeof links)[number]["ref"]) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const sections = links
      .map((l) => l.ref.current)
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mont-wrap sticky top-4 z-50">
      <div className="mont-card flex items-center justify-between px-5 py-3 backdrop-blur-md bg-paper/85">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            Harsh Shukla
          </span>
          <span className="text-lime-deep text-xl leading-none">®</span>
        </div>

        {width! > 1150 ? (
          <>
            <nav className="flex gap-7 font-display text-[15px]">
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.ref)}
                  className={`mont-nav-link ${
                    active === l.id ? "is-active" : ""
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <a
              href="/Harsh-Shukla-Resume.pdf"
              download="Harsh-Shukla-Resume.pdf"
              onClick={() => window.open(RESUME_URL, "_blank")}
              className="mont-btn mont-btn--dark h-11 text-[15px]"
            >
              Download CV <FiArrowUpRight size={18} />
            </a>
          </>
        ) : (
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <button
                aria-label="Open menu"
                className="mont-btn mont-btn--dark h-11 w-11 px-0!"
                onClick={() => setOpen(true)}
              >
                <HiMenuAlt4 size={20} />
              </button>
            </DrawerTrigger>

            <DrawerContent>
              <DrawerHeader className="flex items-center justify-between">
                <span className="font-display text-lg font-bold">Menu</span>
                <button aria-label="Close menu" onClick={() => setOpen(false)}>
                  <RxCross1 size={24} />
                </button>
              </DrawerHeader>
              <nav className="flex flex-col gap-1 px-5 pb-4 font-display text-2xl">
                {links.map((l) => (
                  <button
                    key={l.label}
                    onClick={() => go(l.ref)}
                    className="py-2 text-left text-ink/80 hover:text-ink transition-colors"
                  >
                    {l.label}
                  </button>
                ))}
              </nav>
              <div className="px-5 pb-8">
                <a
                  href="/Harsh-Shukla-Resume.pdf"
                  download="Harsh-Shukla-Resume.pdf"
                  onClick={() => window.open(RESUME_URL, "_blank")}
                  className="mont-btn mont-btn--lime w-full"
                >
                  Download CV <FiArrowUpRight size={18} />
                </a>
              </div>
            </DrawerContent>
          </Drawer>
        )}
      </div>
    </div>
  );
};

export default Navbar;
