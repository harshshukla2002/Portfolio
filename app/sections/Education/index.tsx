import React from "react";

import { education } from "./data.json";
import "./styles.css";
import Stagger from "@/app/components/Stagger";

function Education() {
  return (
    <div className="mont-wrap mt-4">
      <div className="mont-card px-6 py-12 md:px-12 md:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mont-eyebrow">Education</span>
            <h2 className="mont-title mt-5 text-4xl md:text-5xl">
              Where I <span className="text-ink-soft">learned the craft</span>
            </h2>
          </div>
          <p className="mont-index">(03 — Background)</p>
        </div>

        <Stagger as="ul" className="StepProgress mt-12">
          {education.map((ed) => (
            <li className="StepProgress-item" key={ed.degree}>
              <p className="text-sm font-medium uppercase tracking-wider text-ink-soft">
                {ed.duration}
              </p>
              <p className="font-display mt-1 text-xl font-medium md:text-2xl">
                {ed.degree}
              </p>
              <p className="mt-1 text-ink-soft">{ed.from}</p>
            </li>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

export default Education;
