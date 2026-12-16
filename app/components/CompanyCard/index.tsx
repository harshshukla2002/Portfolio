import Image from "next/image";
import React, { Dispatch, SetStateAction } from "react";

const ANUGRAHA = "Anugraha Exceed Incorporated";

interface CompanyCardProps {
  image: string;
  company: string;
  duration: string;
  active: boolean;
  onClick: Dispatch<SetStateAction<string>>;
}

function CompanyCard({
  image,
  company,
  duration,
  active,
  onClick,
}: CompanyCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(company)}
      className={`flex items-center gap-4 rounded-2xl border p-4 text-left backdrop-blur-xl transition-all ${
        active
          ? "border-transparent bg-lime text-on-accent shadow-[0_0_34px_-6px_var(--accent-glow)]"
          : "border-white/10 bg-white/[0.03] text-ink hover:-translate-y-0.5 hover:border-lime/40 hover:bg-white/[0.05]"
      }`}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
        <Image
          src={image}
          alt={company}
          width={company === ANUGRAHA ? 44 : 52}
          height={company === ANUGRAHA ? 44 : 52}
          className="object-contain"
        />
      </span>
      <div>
        <p className="font-display text-lg font-medium leading-tight">
          {company}
        </p>
        <p className={`text-sm ${active ? "text-on-accent/60" : "text-ink-soft"}`}>
          {duration}
        </p>
      </div>
    </button>
  );
}

export default CompanyCard;
