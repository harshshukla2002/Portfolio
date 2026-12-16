"use client";

import React from "react";
import { GoDeviceDesktop, GoDatabase } from "react-icons/go";
import { MdApi } from "react-icons/md";
import { CgPerformance } from "react-icons/cg";
import {
  FiServer,
  FiSmartphone,
  FiCode,
  FiCloud,
  FiCheckCircle,
  FiActivity,
  FiGitBranch,
  FiLayers,
} from "react-icons/fi";

import { data } from "./data.json";
import OfferCard from "@/app/components/OfferCard";
import Stagger from "@/app/components/Stagger";
import { useScroll } from "@/app/context/ScrollContext";

function AboutMe() {
  const { aboutRef: ref } = useScroll();

  const getIcon = (type: string, size: number) => {
    switch (type) {
      case "desktop":
        return <GoDeviceDesktop size={size} />;
      case "database":
        return <GoDatabase size={size} />;
      case "api":
        return <MdApi size={size} />;
      case "performance":
        return <CgPerformance size={size} />;
      case "ai":
        return <FiServer size={size} />;
      case "mobile":
        return <FiSmartphone size={size} />;
      case "code":
        return <FiCode size={size} />;
      case "cloud":
        return <FiCloud size={size} />;
      case "test":
        return <FiCheckCircle size={size} />;
      case "realtime":
        return <FiActivity size={size} />;
      case "git":
        return <FiGitBranch size={size} />;
      case "architecture":
        return <FiLayers size={size} />;
      default:
        return <GoDeviceDesktop size={size} />;
    }
  };

  return (
    <section ref={ref} id="about" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mont-eyebrow">What I do</span>
              <h2 className="mont-title mt-5 text-4xl md:text-5xl">
                Solutions built{" "}
                <span className="text-ink-soft">to meet the requirement</span>
              </h2>
            </div>
            <p className="mont-index">(01 — Capabilities)</p>
          </div>

          <Stagger className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.map((item, i) => (
              <OfferCard
                key={item.title}
                index={i + 1}
                icon={getIcon(item.icon, 26)}
                title={item.title}
                description={item.description}
              />
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
