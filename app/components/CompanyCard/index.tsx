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
      className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
        active
          ? "border-transparent bg-ink text-cream"
          : "border-border bg-cream-2 text-ink hover:border-ink/40"
      }`}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-paper">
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
        <p
          className={`text-sm ${active ? "text-cream/60" : "text-ink-soft"}`}
        >
          {duration}
        </p>
      </div>
    </button>
  );
}

export default CompanyCard;
