"use client";

import React from "react";

const MainProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <div className="min-h-screen w-full bg-cream pt-4 pb-0">{children}</div>;
};

export default MainProvider;
