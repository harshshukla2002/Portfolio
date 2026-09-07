import React from "react";

interface OfferCardProps {
  title: string;
  icon: import("react").ReactElement;
  description: string;
  index: number;
}

function OfferCard({ title, icon, description, index }: OfferCardProps) {
  return (
    <div className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-cream-2 p-6 transition-colors hover:bg-ink hover:text-cream">
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-ink">
          {icon}
        </span>
        <span className="mont-index group-hover:text-cream/50">
          {String(index).padStart(2, "0")}
        </span>
      </div>
      <p className="font-display text-xl font-medium">{title}</p>
      <p className="text-[15px] leading-relaxed text-ink-soft group-hover:text-cream/70">
        {description}
      </p>
    </div>
  );
}

export default OfferCard;
