import React from "react";

interface OfferCardProps {
  title: string;
  icon: import("react").ReactElement;
  description: string;
  index: number;
}

function OfferCard({ title, icon, description, index }: OfferCardProps) {
  return (
    <div className="group flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-lime/40 hover:bg-white/[0.05] hover:shadow-[0_0_44px_-14px_var(--accent-glow)]">
      <div className="flex items-center justify-between">
        <span className="orb flex h-11 w-11 items-center justify-center">
          {icon}
        </span>
        <span className="mont-index">{String(index).padStart(2, "0")}</span>
      </div>
      <p className="font-display text-xl font-medium">{title}</p>
      <p className="text-[15px] leading-relaxed text-ink-soft">{description}</p>
    </div>
  );
}

export default OfferCard;
