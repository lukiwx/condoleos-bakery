"use client";

import React, { useState } from "react";
import { Menu, X, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { smoothScrollTo } from "@/lib/smoothScroll";
import BrandLogo from "./BrandLogo";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navbar() {
  const { siteData, isEditMode, setIsDrawerOpen } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-borderSubtle bg-bgPrimary/90 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-20 grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center gap-6">
        {/* Izquierda: Logo + Título */}
        <div className="flex items-center justify-start">
          <a
            href="#inicio"
            onClick={(e) => smoothScrollTo(e, "#inicio")}
            className="focus:outline-none transition-transform duration-200 hover:scale-[1.01]"
          >
            <BrandLogo size="md" showText />
          </a>
        </div>

        {/* Centro: Categorías centradas */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center justify-center gap-8"
        >
          {siteData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScrollTo(e, link.href)}
              className="relative py-1 text-sm font-medium text-textSecondary hover:text-textPrimary transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Derecha: Hacer Pedido + Selector de Temas */}
        <div className="flex items-center justify-end gap-3.5 sm:gap-4">
          <a
            href="#contacto"
            onClick={(e) => smoothScrollTo(e, "#contacto")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent text-accentContrast px-5 py-2.5 text-sm font-semibold shadow-sm hover:opacity-90 transition-all duration-200 hover:-translate-y-0.5"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Hacer Pedido</span>
          </a>

          <ThemeSwitcher />

          {isEditMode && (
            <button
              type="button"
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-bgCard px-3 py-2 text-xs font-semibold text-accent shadow-sm hover:bg-accent hover:text-accentContrast transition-colors duration-200"
              title="Abrir panel de edición"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Editor</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-borderSubtle bg-bgCard text-textPrimary transition-colors duration-200"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil con transición suave */}
      <div
        className={`lg:hidden overflow-hidden border-t border-borderSubtle bg-bgPrimary transition-all duration-300 ease-out ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="px-5 py-4 space-y-2">
          {siteData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                smoothScrollTo(e, link.href);
                setMobileOpen(false);
              }}
              className="block py-2.5 text-base font-medium text-textPrimary border-b border-borderSubtle/60 last:border-b-0 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => {
              smoothScrollTo(e, "#contacto");
              setMobileOpen(false);
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-accentContrast px-4 py-2.5 text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Hacer Pedido</span>
          </a>
        </div>
      </div>
    </header>
  );
}
