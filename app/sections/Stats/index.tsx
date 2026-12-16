import React from "react";

const STATS = [
  { value: "2.5+", label: "Years of experience" },
  { value: "30+", label: "App deployments" },
  { value: "10+", label: "Major features shipped" },
  { value: "1200+", label: "Hours of DSA" },
];

function Stats() {
  return (
    <div className="mont-wrap mt-4">
      <div className="mont-panel-dark px-6 py-10 md:px-12 md:py-12">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <p className="font-display text-5xl font-bold text-lime lg:text-6xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-cream/60 lg:text-base">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Stats;
