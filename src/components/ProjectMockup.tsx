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
      <div className="w-full h-full overflow-hidden relative select-none bg-zinc-100 dark:bg-[#09090c] p-2.5 flex items-center justify-center">
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-white dark:bg-[#0c0c10] border border-zinc-200/70 dark:border-white/[0.04]">
          <Image
            src={image}
            alt={title || projectId}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden flex items-center justify-center relative select-none bg-zinc-100 dark:bg-[#0a0a0f]">
      <div
        style={{
          background: `radial-gradient(circle at center, ${themeColor}20 0%, transparent 80%)`,
        }}
        className="absolute inset-0"
      />
      <div className="w-[82%] h-[82%] border border-zinc-200 dark:border-white/[0.06] rounded-2xl flex items-center justify-center p-4 text-center">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tracking-wider uppercase">
          {title || projectId}
        </span>
      </div>
    </div>
  );
}
