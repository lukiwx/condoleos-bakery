"use client";

import React, { useState, useRef, useEffect } from "react";
import { Palette, ChevronDown, Check } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export default function ThemeSwitcher() {
  const { siteData, activeTheme, setActiveTheme } = useSite();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Cambiar tema visual"
        className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-bgCard px-4 py-2 text-xs sm:text-sm font-medium text-textPrimary shadow-sm hover:border-accent transition-all duration-300"
      >
        <Palette className="w-4 h-4 text-accent shrink-0" />
        <span>Temas</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-textSecondary transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Menú desplegable debajo del click */}
      <div
        role="listbox"
        aria-label="Temas disponibles"
        className={`absolute right-0 mt-2.5 w-56 origin-top-right rounded-2xl border border-borderSubtle bg-bgCard p-1.5 shadow-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-50 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        {siteData.themes.map((theme, idx) => {
          const isActive = theme.id === activeTheme.id;
          return (
            <button
              key={theme.id}
              type="button"
              role="option"
              aria-selected={isActive}
              onClick={() => {
                setActiveTheme(theme.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "bg-accent text-accentContrast"
                  : "text-textPrimary hover:bg-bgSecondary/80"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center -space-x-1 shrink-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: theme.colors.bgPrimary }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: theme.colors.accent }}
                  />
                </div>
                <span className="truncate">
                  {idx + 1}. {theme.name}
                </span>
              </div>
              {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
