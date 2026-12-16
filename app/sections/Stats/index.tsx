import React from "react";
import Stagger from "@/app/components/Stagger";

const STATS = [
  { value: "2.5+", label: "Years of experience" },
  { value: "30+", label: "App deployments" },
  { value: "10+", label: "Major features shipped" },
  { value: "1200+", label: "Hours of DSA" },
];

function Stats() {
  return (
    <div className="mont-wrap mt-4">
      <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="mont-card group flex flex-col justify-between p-6 md:p-7"
          >
            <span className="mont-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="mt-8">
              <p className="font-display text-5xl font-bold leading-none lg:text-6xl">
                <span className="mont-mark">{s.value}</span>
              </p>
              <p className="mt-3 text-sm text-ink-soft lg:text-base">
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </Stagger>
    </div>
  );
}

export default Stats;
