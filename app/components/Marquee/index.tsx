import React from "react";

const ITEMS = [
  "React Native",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Firebase",
  "Redux",
  "Expo",
  "Payments",
  "MongoDB",
  "REST APIs",
  "System Design",
];

const Marquee = () => {
  // duplicated once so the -50% translate loops seamlessly
  const row = [...ITEMS, ...ITEMS];

  return (
    <div className="mont-wrap mt-4">
      <div className="marquee mont-card bg-lime! border-transparent text-ink">
        <div className="marquee__track">
          {row.map((item, i) => (
            <span key={i} className="marquee__item">
              {item}
              <span className="marquee__star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
