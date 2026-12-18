"use client";

import React from "react";
import { ArrowRight, MessageCircle, Sparkles, Pencil } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { smoothScrollTo } from "@/lib/smoothScroll";
import BrandLogo from "./BrandLogo";

export default function Hero({ onEditSection }) {
  const { siteData, isEditMode } = useSite();
  const { hero, brand, contact } = siteData;

  const hasWhatsapp = Boolean(contact.whatsappNumberClean?.trim());
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${contact.whatsappNumberClean.trim()}?text=${encodeURIComponent(
        `Hola ${brand.name}, quiero hacer una consulta o pedido.`
      )}`
    : "#contacto";

  return (
    <section
      id="inicio"
      className={`relative overflow-hidden border-b border-borderSubtle bg-bgPrimary transition-colors duration-300 ${
        isEditMode ? "ring-1 ring-dashed ring-accent/50" : ""
      }`}
    >
      {isEditMode && (
        <button
          type="button"
          onClick={() => onEditSection?.("hero")}
          className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3 py-1 text-xs font-semibold shadow-md hover:opacity-90 transition-opacity"
        >
          <Pencil className="w-3 h-3" />
          <span>Editar Hero</span>
        </button>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-bgCard px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-textPrimary leading-[1.08]">
              {hero.title}
            </h1>

            <p className="text-base sm:text-lg text-textSecondary max-w-2xl leading-relaxed">
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={hero.primaryCtaHref}
                onClick={(e) => smoothScrollTo(e, hero.primaryCtaHref)}
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accentContrast px-7 py-3.5 text-sm sm:text-base font-semibold shadow-md hover:opacity-90 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{hero.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target={hasWhatsapp ? "_blank" : undefined}
                rel={hasWhatsapp ? "noopener noreferrer" : undefined}
                onClick={!hasWhatsapp ? (e) => smoothScrollTo(e, "#contacto") : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-bgCard text-textPrimary px-7 py-3.5 text-sm sm:text-base font-semibold hover:bg-bgSecondary transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-accent" />
                <span>{hero.secondaryCtaText}</span>
              </a>
            </div>

            {/* Key metrics strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-borderSubtle max-w-xl">
              {hero.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-textPrimary">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm text-textSecondary font-medium">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual brand showcase card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-borderSubtle bg-bgSecondary/70 p-6 sm:p-8 shadow-lg transition-colors duration-300">
              <div className="rounded-2xl border border-borderSubtle bg-bgCard p-6 sm:p-8 flex flex-col items-center text-center space-y-5 transition-colors duration-300">
                <BrandLogo size="xl" />

                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {brand.name}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-textPrimary">
                    {hero.highlightTitle}
                  </h2>
                  <p className="text-sm text-textSecondary leading-relaxed">
                    {hero.highlightDescription}
                  </p>
                </div>

                {contact.hoursWeek?.trim() && (
                  <div className="w-full pt-4 border-t border-borderSubtle flex items-center justify-center text-xs text-textSecondary font-medium">
                    <span>{contact.hoursWeek}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
