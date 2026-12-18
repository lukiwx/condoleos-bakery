"use client";

import React from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
  Pencil,
  Plus,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { smoothScrollTo } from "@/lib/smoothScroll";
import BrandLogo from "./BrandLogo";
import Reveal from "./Reveal";
import SmoothTypewriter from "./SmoothTypewriter";

export default function ContactFooter({ onEditSection }) {
  const { siteData, isEditMode } = useSite();
  const { contact, footer, brand, navLinks } = siteData;

  const hasAddress = Boolean(contact.address?.trim());
  const hasHours = Boolean(
    contact.hoursWeek?.trim() || contact.hoursSunday?.trim()
  );
  const hasPhones = Boolean(contact.phone?.trim() || contact.whatsapp?.trim());
  const hasWhatsappLink = Boolean(contact.whatsappNumberClean?.trim());
  const hasEmailOrSocials = Boolean(
    contact.email?.trim() ||
      contact.instagram?.trim() ||
      contact.facebook?.trim()
  );

  const hasAnyContactInfo =
    hasAddress || hasHours || hasPhones || hasEmailOrSocials || hasWhatsappLink;

  const whatsappUrl = hasWhatsappLink
    ? `https://wa.me/${contact.whatsappNumberClean.trim()}?text=${encodeURIComponent(
        `Hola ${brand.name}, quiero hacer un pedido.`
      )}`
    : "#contacto";

  return (
    <>
      {/* CONTACTO */}
      <section
        id="contacto"
        className={`relative py-20 md:py-28 bg-bgPrimary transition-colors duration-300 ${
          isEditMode ? "ring-1 ring-dashed ring-accent/40" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {isEditMode && (
            <button
              type="button"
              onClick={() => onEditSection?.("contact")}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-1.5 text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Editar Contacto</span>
            </button>
          )}

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {contact.eyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-textPrimary tracking-tight">
                  <SmoothTypewriter text={contact.title} wordDelay={45} />
                </h2>
                <p className="text-base text-textSecondary leading-relaxed max-w-xl">
                  <SmoothTypewriter
                    text={contact.subtitle}
                    wordDelay={28}
                    initialDelay={120}
                  />
                </p>

                {hasWhatsappLink && (
                  <div className="pt-2 flex flex-wrap gap-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent text-accentContrast px-7 py-3.5 text-sm font-semibold shadow-md hover:opacity-90 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Escribir por WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6">
                {hasAnyContactInfo ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {hasAddress && (
                      <div className="rounded-2xl border border-borderSubtle bg-bgCard p-6 space-y-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5">
                        <MapPin className="w-5 h-5 text-accent" />
                        <h3 className="font-display font-bold text-lg text-textPrimary">
                          Dirección
                        </h3>
                        <p className="text-sm text-textSecondary">
                          {contact.address}
                        </p>
                      </div>
                    )}

                    {hasHours && (
                      <div className="rounded-2xl border border-borderSubtle bg-bgCard p-6 space-y-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5">
                        <Clock className="w-5 h-5 text-accent" />
                        <h3 className="font-display font-bold text-lg text-textPrimary">
                          Horarios
                        </h3>
                        {contact.hoursWeek?.trim() && (
                          <p className="text-sm text-textSecondary">
                            {contact.hoursWeek}
                          </p>
                        )}
                        {contact.hoursSunday?.trim() && (
                          <p className="text-sm text-textSecondary">
                            {contact.hoursSunday}
                          </p>
                        )}
                      </div>
                    )}

                    {hasPhones && (
                      <div className="rounded-2xl border border-borderSubtle bg-bgCard p-6 space-y-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5">
                        <Phone className="w-5 h-5 text-accent" />
                        <h3 className="font-display font-bold text-lg text-textPrimary">
                          Teléfonos
                        </h3>
                        {contact.phone?.trim() && (
                          <p className="text-sm text-textSecondary">
                            Local: {contact.phone}
                          </p>
                        )}
                        {contact.whatsapp?.trim() && (
                          <p className="text-sm text-textSecondary">
                            WhatsApp: {contact.whatsapp}
                          </p>
                        )}
                      </div>
                    )}

                    {hasEmailOrSocials && (
                      <div className="rounded-2xl border border-borderSubtle bg-bgCard p-6 space-y-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5">
                        <Mail className="w-5 h-5 text-accent" />
                        <h3 className="font-display font-bold text-lg text-textPrimary">
                          Email & Redes
                        </h3>
                        {contact.email?.trim() && (
                          <p className="text-sm text-textSecondary break-all">
                            {contact.email}
                          </p>
                        )}
                        <div className="flex items-center gap-3 pt-1">
                          {contact.instagram?.trim() && (
                            <a
                              href={contact.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Instagram"
                              className="text-textSecondary hover:text-accent transition-colors"
                            >
                              <Instagram className="w-4 h-4" />
                            </a>
                          )}
                          {contact.facebook?.trim() && (
                            <a
                              href={contact.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Facebook"
                              className="text-textSecondary hover:text-accent transition-colors"
                            >
                              <Facebook className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-borderSubtle bg-bgCard/70 p-8 text-center space-y-3">
                    <p className="text-sm text-textSecondary">
                      {isEditMode
                        ? "Todavía no cargaste dirección, horarios ni teléfonos de contacto."
                        : "Canales de atención disponibles próximamente."}
                    </p>
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => onEditSection?.("contact")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-4 py-2 text-xs font-semibold shadow-sm hover:opacity-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Agregar datos de contacto</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-borderSubtle bg-bgSecondary/70 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-borderSubtle">
            <div className="space-y-2 max-w-md">
              <BrandLogo size="md" showText />
              <p className="text-xs text-textSecondary leading-relaxed pt-1">
                {brand.description}
              </p>
            </div>

            <nav className="flex flex-wrap gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => smoothScrollTo(e, link.href)}
                  className="text-sm font-medium text-textSecondary hover:text-textPrimary transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-textSecondary">
            <p>{footer.legalText}</p>
            <p>{footer.subNote}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
