import Link from "next/link";
import React from "react";
import { FiArrowUpRight, FiLock } from "react-icons/fi";

interface ProjectCardProps {
  title: string;
  type: string;
  period: string;
  role: string;
  desc: string;
  clients: string[];
  tech: string[];
  link: string;
  private: boolean;
  index: number;
}

function ProjectCard({
  title,
  type,
  period,
  role,
  desc,
  clients,
  tech,
  link,
  private: isPrivate,
  index,
}: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-6 py-10 md:flex-row md:gap-12">
      {/* meta column */}
      <div className="flex shrink-0 flex-row items-center justify-between gap-4 md:w-48 md:flex-col md:items-start md:justify-start">
        <span className="font-display text-5xl font-bold text-ink/15">
          {String(index).padStart(2, "0")}
        </span>
        <div className="text-right md:text-left">
          <span className="mont-chip border-lime-deep! bg-lime/40!">
            {type}
          </span>
          <p className="mt-2 text-sm text-ink-soft">{period}</p>
        </div>
      </div>

      {/* content column */}
      <div className="flex w-full flex-col">
        <p className="font-display text-2xl font-medium md:text-3xl">{title}</p>
        <p className="mt-1 text-ink-soft">{role}</p>

        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          {desc}
        </p>

        {clients.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
              Powering brands like
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {clients.map((c) => (
                <span key={c} className="mont-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-cream-2 px-3 py-1 text-sm text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6">
          {link ? (
            <Link
              href={link}
              target="_blank"
              className="mont-btn mont-btn--lime h-11 text-[15px]"
            >
              View app <FiArrowUpRight size={17} />
            </Link>
          ) : isPrivate ? (
            <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
              <FiLock size={14} /> Private · Company project
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
