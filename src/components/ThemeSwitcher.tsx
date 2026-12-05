"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

function subscribe(callback: () => void) {
  window.addEventListener("theme-change", callback);
  return () => window.removeEventListener("theme-change", callback);
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export default function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const applyTheme = (nextTheme: Theme) => {
    const root = document.documentElement;
    if (nextTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="fixed bottom-5 left-4 md:bottom-auto md:left-3 lg:left-5 md:top-1/2 md:-translate-y-1/2 z-40 flex flex-col items-center gap-1 p-1 rounded-full bg-white/90 dark:bg-[#0c0c11]/90 border border-zinc-200 dark:border-white/[0.12] backdrop-blur-md shadow-lg shadow-black/10 dark:shadow-black/50"
    >
      <button
        type="button"
        onClick={() => applyTheme("light")}
        aria-label="Switch to light mode"
        aria-pressed={theme === "light"}
        title="Light mode"
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
          theme === "light"
            ? "bg-zinc-900 text-white shadow-sm"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        }`}
      >
        <Sun size={14} />
      </button>

      <div className="w-4 h-px bg-zinc-200 dark:bg-white/[0.1]" />

      <button
        type="button"
        onClick={() => applyTheme("dark")}
        aria-label="Switch to dark mode"
        aria-pressed={theme === "dark"}
        title="Dark mode"
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
          theme === "dark"
            ? "bg-white text-zinc-950 shadow-sm"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        }`}
      >
        <Moon size={14} />
      </button>
    </div>
  );
}
