import React from "react";

const ITEMS = [
  "React Native",
  "New Architecture",
  "TypeScript",
  "Kotlin Native Modules",
  "Node.js",
  "MQTT",
  "Socket.IO",
  "Payments",
  "Firebase",
  "MongoDB",
  "CodePush",
  "CI/CD",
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
