"use client";

import React, { useState } from "react";

import { Companies, CompanyDetails } from "./data.json";
import CompanyCard from "@/app/components/CompanyCard";
import CompanyDetailsCard from "@/app/components/CompanyDetailsCard";
import Stagger from "@/app/components/Stagger";
import { useScroll } from "@/app/context/ScrollContext";

function Experience() {
  const [selectedCompany, setSelectedCompany] = useState("Kazam");
  const { experienceRef: ref } = useScroll();

  return (
    <section ref={ref} id="experience" className="scroll-mt-28">
      <div className="mont-wrap mt-4">
        <div className="mont-card px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mont-eyebrow">Experience</span>
              <h2 className="mont-title mt-5 max-w-2xl text-4xl md:text-5xl">
                2.5+ years building{" "}
                <span className="text-ink-soft">production mobile apps</span>
              </h2>
            </div>
            <p className="mont-index">(02 — Work)</p>
          </div>

          <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:gap-16">
            <Stagger className="flex w-full flex-col gap-4 lg:w-[42%]">
              {Companies.map((company) => (
                <CompanyCard
                  key={company.company}
                  image={company.image}
                  company={company.company}
                  duration={company.duration}
                  active={company.company === selectedCompany}
                  onClick={setSelectedCompany}
                />
              ))}
            </Stagger>
            <div className="w-full lg:w-[58%]">
              {CompanyDetails.map((detail) => {
                if (detail.company === selectedCompany) {
                  return (
                    <CompanyDetailsCard
                      key={detail.position}
                      company={detail.company}
                      jobDescription={detail["job-description"]}
                      position={detail.position}
                      technologies={detail.technologies}
                      highlights={detail.highlights}
                    />
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
