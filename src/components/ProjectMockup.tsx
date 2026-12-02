"use client";

import React from "react";
import Image from "next/image";

interface ProjectMockupProps {
  projectId: string;
  themeColor: string;
  image?: string;
  title?: string;
}

export default function ProjectMockup({ projectId, themeColor, image, title }: ProjectMockupProps) {
  if (image) {
    return (
      <div className="w-full h-full overflow-hidden relative select-none bg-[#09090c]">
        <Image
          src={image}
          alt={title || projectId}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090c]/55 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden flex items-center justify-center relative select-none bg-[#0a0a0f]">
      <div
        style={{
          background: `radial-gradient(circle at center, ${themeColor}20 0%, transparent 80%)`,
        }}
        className="absolute inset-0"
      />
      <div className="w-[82%] h-[82%] border border-white/[0.06] rounded-2xl flex items-center justify-center p-4 text-center">
        <span className="font-mono text-xs text-zinc-400 tracking-wider uppercase">
          {title || projectId}
        </span>
      </div>
    </div>
  );
}
