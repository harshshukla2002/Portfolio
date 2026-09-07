import React from "react";

interface Highlight {
  value: string;
  label: string;
}

interface CompanyDetailsCardProps {
  company: string;
  position: string;
  jobDescription: string[];
  technologies: string[];
  highlights?: Highlight[];
}

function CompanyDetailsCard({
  company,
  jobDescription,
  position,
  technologies,
  highlights,
}: CompanyDetailsCardProps) {
  return (
    <div>
      <p className="font-display text-2xl font-medium">{position}</p>
      <p className="mt-1 text-ink-soft">{company}</p>

      {highlights && highlights.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-xl border border-border bg-cream-2 px-4 py-3"
            >
              <p className="font-display text-2xl font-bold leading-none">
                {h.value}
              </p>
              <p className="mt-1 text-xs text-ink-soft">{h.label}</p>
            </div>
          ))}
        </div>
      )}

      <ul className="mt-6 flex flex-col gap-4">
        {jobDescription.map((job) => (
          <li key={job} className="flex gap-3 text-[15px] leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep" />
            <span>{job}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-2.5">
        {technologies.map((tech) => (
          <span key={tech} className="mont-chip">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CompanyDetailsCard;
