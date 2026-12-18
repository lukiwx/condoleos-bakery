"use client";

import React from "react";
import {
  Croissant,
  CheckCircle2,
  Building2,
  ArrowUpRight,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { smoothScrollTo } from "@/lib/smoothScroll";
import Reveal from "./Reveal";
import SmoothTypewriter from "./SmoothTypewriter";

export default function Sections({ onEditSection }) {
  const {
    siteData,
    isEditMode,
    addCatalogItem,
    removeCatalogItem,
    addCateringPackage,
    removeCateringPackage,
  } = useSite();

  const { catalogSection, aboutSection, cateringSection, contact, brand } =
    siteData;

  const hasWhatsapp = Boolean(contact.whatsappNumberClean?.trim());
  const getWhatsappLink = (subject) =>
    hasWhatsapp
      ? `https://wa.me/${contact.whatsappNumberClean.trim()}?text=${encodeURIComponent(
          `Hola ${brand.name}, quiero consultar por: ${subject}`
        )}`
      : "#contacto";

  return (
    <>
      {/* 1. ESPECIALIDADES / CATÁLOGO */}
      <section
        id="especialidades"
        className={`relative py-20 md:py-28 bg-bgSecondary/45 border-b border-borderSubtle ${
          isEditMode ? "ring-1 ring-dashed ring-accent/40" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {catalogSection.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-textPrimary tracking-tight">
                <SmoothTypewriter text={catalogSection.title} wordDelay={45} />
              </h2>
              <p className="text-base text-textSecondary leading-relaxed">
                <SmoothTypewriter
                  text={catalogSection.subtitle}
                  wordDelay={28}
                  initialDelay={120}
                />
              </p>
            </div>

            {isEditMode && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEditSection?.("catalog")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-bgCard border border-borderSubtle px-3.5 py-2 text-xs font-semibold text-textPrimary hover:border-accent"
                >
                  <Pencil className="w-3.5 h-3.5 text-accent" />
                  <span>Editar Sección</span>
                </button>
                <button
                  type="button"
                  onClick={addCatalogItem}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-2 text-xs font-semibold shadow-sm hover:opacity-90"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Ítem</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalogSection.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 60}>
                <article className="group relative h-full flex flex-col justify-between rounded-2xl border border-borderSubtle bg-bgCard p-6 sm:p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  {isEditMode && (
                    <div className="absolute top-3 right-3 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEditSection?.("catalog")}
                        title="Editar ítem en panel"
                        className="p-1.5 rounded-full bg-bgSecondary text-textPrimary hover:bg-accent hover:text-accentContrast transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCatalogItem(item.id)}
                        title="Eliminar ítem"
                        className="p-1.5 rounded-full bg-red-100 text-red-700 hover:bg-red-600 hover:text-white transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pr-12">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                        <Croissant className="w-3.5 h-3.5" />
                        {item.category}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-bgSecondary px-2.5 py-0.5 text-[11px] font-semibold text-textPrimary">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-textPrimary">
                      <SmoothTypewriter text={item.title} wordDelay={40} />
                    </h3>

                    <p className="text-sm text-textSecondary leading-relaxed">
                      <SmoothTypewriter
                        text={item.description}
                        wordDelay={22}
                        initialDelay={80}
                      />
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-borderSubtle flex items-center justify-between">
                    <span className="text-sm font-bold text-textPrimary">
                      {item.highlight}
                    </span>
                    <a
                      href={getWhatsappLink(item.title)}
                      target={hasWhatsapp ? "_blank" : undefined}
                      rel={hasWhatsapp ? "noopener noreferrer" : undefined}
                      onClick={!hasWhatsapp ? (e) => smoothScrollTo(e, "#contacto") : undefined}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>Consultar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. NOSOTROS / FILOSOFÍA ARTESANAL */}
      <section
        id="nosotros"
        className={`relative py-20 md:py-28 bg-bgPrimary border-b border-borderSubtle ${
          isEditMode ? "ring-1 ring-dashed ring-accent/40" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isEditMode && (
            <button
              type="button"
              onClick={() => onEditSection?.("about")}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-1.5 text-xs font-semibold shadow-sm"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Editar Nosotros</span>
            </button>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {aboutSection.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-textPrimary tracking-tight leading-tight">
                <SmoothTypewriter text={aboutSection.title} wordDelay={45} />
              </h2>
              <p className="text-base sm:text-lg text-textSecondary leading-relaxed">
                <SmoothTypewriter
                  text={aboutSection.description}
                  wordDelay={24}
                  initialDelay={120}
                />
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {aboutSection.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-2xl border border-borderSubtle bg-bgCard p-5 sm:p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 font-display font-bold">
                    0{idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-textPrimary">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-textSecondary leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wholesale / Factory Banner */}
          <div className="mt-14 rounded-3xl border border-borderSubtle bg-bgSecondary p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-accent text-accentContrast flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-textPrimary">
                  {aboutSection.wholesaleBanner.title}
                </h3>
                <p className="text-sm sm:text-base text-textSecondary">
                  {aboutSection.wholesaleBanner.text}
                </p>
              </div>
            </div>

            <a
              href={getWhatsappLink("Lista Mayorista / Factory")}
              target={hasWhatsapp ? "_blank" : undefined}
              rel={hasWhatsapp ? "noopener noreferrer" : undefined}
              onClick={!hasWhatsapp ? (e) => smoothScrollTo(e, "#contacto") : undefined}
              className="inline-flex items-center gap-2 rounded-full bg-accent text-accentContrast px-6 py-3 text-sm font-semibold shadow-sm hover:opacity-90 shrink-0 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>{aboutSection.wholesaleBanner.ctaText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. CATERING & EVENTOS */}
      <section
        id="catering"
        className={`relative py-20 md:py-28 bg-bgSecondary/45 border-b border-borderSubtle ${
          isEditMode ? "ring-1 ring-dashed ring-accent/40" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {cateringSection.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-textPrimary tracking-tight">
                <SmoothTypewriter text={cateringSection.title} wordDelay={45} />
              </h2>
              <p className="text-base text-textSecondary leading-relaxed">
                <SmoothTypewriter
                  text={cateringSection.subtitle}
                  wordDelay={28}
                  initialDelay={120}
                />
              </p>
            </div>

            {isEditMode && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEditSection?.("catering")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-bgCard border border-borderSubtle px-3.5 py-2 text-xs font-semibold text-textPrimary hover:border-accent"
                >
                  <Pencil className="w-3.5 h-3.5 text-accent" />
                  <span>Editar Catering</span>
                </button>
                <button
                  type="button"
                  onClick={addCateringPackage}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-2 text-xs font-semibold shadow-sm hover:opacity-90"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Combo</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cateringSection.packages.map((pack) => (
              <div
                key={pack.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 sm:p-8 transition-all ${
                  pack.featured
                    ? "border-accent bg-bgCard shadow-lg ring-2 ring-accent/20"
                    : "border-borderSubtle bg-bgCard shadow-sm"
                }`}
              >
                {isEditMode && (
                  <div className="absolute top-3 right-3 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditSection?.("catering")}
                      className="p-1.5 rounded-full bg-bgSecondary text-textPrimary hover:bg-accent hover:text-accentContrast"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCateringPackage(pack.id)}
                      className="p-1.5 rounded-full bg-red-100 text-red-700 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {pack.serves}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-textPrimary">
                      {pack.name}
                    </h3>
                  </div>

                  <div className="font-display text-3xl font-bold text-textPrimary">
                    {pack.price}
                  </div>

                  <ul className="space-y-3 pt-2">
                    {pack.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-textSecondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsappLink(pack.name)}
                  target={hasWhatsapp ? "_blank" : undefined}
                  rel={hasWhatsapp ? "noopener noreferrer" : undefined}
                  onClick={!hasWhatsapp ? (e) => smoothScrollTo(e, "#contacto") : undefined}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 ${
                    pack.featured
                      ? "bg-accent text-accentContrast"
                      : "border border-borderSubtle bg-bgSecondary text-textPrimary"
                  }`}
                >
                  <span>Reservar este combo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
