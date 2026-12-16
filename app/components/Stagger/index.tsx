"use client";

import React, { ElementType, useEffect, useRef, useState } from "react";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  as?: ElementType;
}

/**
 * Reveals its DIRECT children one-by-one when scrolled into view.
 * Cascade timing lives in .stagger / .stagger.is-visible (globals.css).
 */
const Stagger = ({ children, className = "", as: Tag = "div" }: StaggerProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`stagger ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Stagger;
