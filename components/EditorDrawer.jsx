"use client";

import React, { useState } from "react";
import {
  X,
  LogOut,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  Image as ImageIcon,
  Palette,
  Type,
  LayoutGrid,
  Phone,
  Info,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import BrandLogo from "./BrandLogo";

const COLOR_FIELDS = [
  { key: "bgPrimary", label: "Fondo Principal (--bg-primary)" },
  { key: "bgSecondary", label: "Fondo Secundario (--bg-secondary)" },
  { key: "bgCard", label: "Fondo Tarjetas (--bg-card)" },
  { key: "textPrimary", label: "Texto Principal (--text-primary)" },
  { key: "textSecondary", label: "Texto Secundario (--text-secondary)" },
  { key: "accent", label: "Acento / Botones (--accent)" },
  { key: "accentContrast", label: "Texto sobre Acento (--accent-contrast)" },
  { key: "borderSubtle", label: "Bordes Sutiles (--border-subtle)" },
];

export default function EditorDrawer({ activeTab, setActiveTab }) {
  const {
    siteData,
    activeTheme,
    isEditMode,
    isDrawerOpen,
    setIsDrawerOpen,
    setActiveTheme,
    setActiveLogo,
    logoutAdmin,
    updateBrand,
    updateLogo,
    updateThemeColor,
    updateThemeMeta,
    updateHero,
    updateCatalogSection,
    addCatalogItem,
    updateCatalogItem,
    removeCatalogItem,
    updateAbout,
    updateCateringSection,
    addCateringPackage,
    updateCateringPackage,
    removeCateringPackage,
    updateContact,
    updateFooter,
    exportSiteData,
    importSiteData,
    resetSiteData,
  } = useSite();

  const [statusMessage, setStatusMessage] = useState("");

  if (!isEditMode || !isDrawerOpen) return null;

  const notify = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3500);
  };

  const handleLogoFileUpload = (logoId, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result;
      if (typeof dataUrl === "string") {
        updateLogo(logoId, { src: dataUrl });
        notify(
          "Logo cargado en vista previa (localStorage). Recuerda copiar el archivo final a public/logos/."
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const res = importSiteData(String(ev.target?.result || ""));
      if (res.ok) {
        notify("Configuración importada correctamente.");
      } else {
        notify(res.error || "Error al importar JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const updateHeroMetric = (index, partial) => {
    const nextMetrics = siteData.hero.metrics.map((m, idx) =>
      idx === index ? { ...m, ...partial } : m
    );
    updateHero({ metrics: nextMetrics });
  };

  const tabs = [
    { id: "brand", label: "Marca & Logos", icon: ImageIcon },
    { id: "themes", label: "Temas (3)", icon: Palette },
    { id: "hero", label: "Hero", icon: Type },
    { id: "about", label: "Nosotros", icon: Info },
    { id: "catalog", label: "Catálogo", icon: LayoutGrid },
    { id: "catering", label: "Catering", icon: LayoutGrid },
    { id: "contact", label: "Contacto & Footer", icon: Phone },
  ];

  const inputCls =
    "w-full rounded-xl border border-borderSubtle bg-bgPrimary px-3.5 py-2.5 text-xs sm:text-sm text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent transition-all";
  const labelCls = "block text-xs font-semibold text-textSecondary mb-1.5";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/45 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsDrawerOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-[86vh] rounded-3xl border border-borderSubtle bg-bgCard shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-borderSubtle bg-bgSecondary/60 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-textPrimary">
              Panel de Edición en Vivo
            </h2>
            <p className="text-xs text-textSecondary">
              Los cambios se aplican al instante y se guardan en este navegador
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={logoutAdmin}
              title="Cerrar sesión / Salir del Modo Edición"
              className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-bgPrimary px-3.5 py-1.5 text-xs font-semibold text-textSecondary hover:text-red-600 hover:border-red-300 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar sesión</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Minimizar editor"
              className="p-2 rounded-full border border-borderSubtle bg-bgPrimary text-textPrimary hover:bg-bgSecondary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 py-2.5 border-b border-borderSubtle bg-bgPrimary/60 flex items-center gap-1.5 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shrink-0 transition-all ${
                  active
                    ? "bg-accent text-accentContrast shadow-sm"
                    : "text-textSecondary hover:text-textPrimary hover:bg-bgSecondary"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {statusMessage && (
          <div className="mx-6 mt-4 rounded-xl bg-accent/15 border border-accent/30 px-4 py-2.5 text-xs font-medium text-textPrimary">
            {statusMessage}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === "brand" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Nombre de la empresa</label>
                  <input
                    type="text"
                    value={siteData.brand.name}
                    onChange={(e) => updateBrand({ name: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Iniciales (Fallback)</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={siteData.brand.shortName}
                      onChange={(e) =>
                        updateBrand({ shortName: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Logo activo</label>
                    <select
                      value={siteData.brand.activeLogoId}
                      onChange={(e) => setActiveLogo(e.target.value)}
                      className={inputCls}
                    >
                      {siteData.brand.logos.map((logo) => (
                        <option key={logo.id} value={logo.id}>
                          {logo.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Eslogan</label>
                  <input
                    type="text"
                    value={siteData.brand.tagline}
                    onChange={(e) => updateBrand({ tagline: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Descripción institucional</label>
                  <textarea
                    rows={3}
                    value={siteData.brand.description}
                    onChange={(e) =>
                      updateBrand({ description: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-textPrimary font-medium cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={siteData.brand.linkLogoToTheme}
                    onChange={(e) =>
                      updateBrand({ linkLogoToTheme: e.target.checked })
                    }
                    className="rounded border-borderSubtle accent-accent"
                  />
                  <span>Cambiar logo automáticamente al cambiar de tema</span>
                </label>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary">
                    Los 3 Logos de Marca
                  </h3>
                  <span className="text-[11px] text-textSecondary">
                    Carpeta: public/logos/
                  </span>
                </div>

                {siteData.brand.logos.map((logo) => (
                  <div
                    key={logo.id}
                    className="rounded-2xl border border-borderSubtle bg-bgPrimary p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <BrandLogo srcOverride={logo.src} size="sm" />
                        <input
                          type="text"
                          value={logo.label}
                          onChange={(e) =>
                            updateLogo(logo.id, { label: e.target.value })
                          }
                          className="text-xs font-semibold bg-transparent border-b border-transparent focus:border-accent focus:outline-none text-textPrimary"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveLogo(logo.id)}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                          siteData.brand.activeLogoId === logo.id
                            ? "bg-accent text-accentContrast"
                            : "bg-bgSecondary text-textSecondary"
                        }`}
                      >
                        {siteData.brand.activeLogoId === logo.id
                          ? "Activo"
                          : "Usar"}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                      <input
                        type="text"
                        value={
                          logo.src.startsWith("data:")
                            ? "[Imagen local cargada]"
                            : logo.src
                        }
                        onChange={(e) =>
                          updateLogo(logo.id, { src: e.target.value })
                        }
                        className={inputCls}
                      />

                      <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-borderSubtle bg-bgCard px-3 py-2 text-xs font-semibold text-textPrimary cursor-pointer hover:border-accent">
                        <Upload className="w-3.5 h-3.5 text-accent" />
                        <span>Subir desde PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleLogoFileUpload(logo.id, e.target.files?.[0])
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "themes" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {siteData.themes.map((theme, idx) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setActiveTheme(theme.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      activeTheme.id === theme.id
                        ? "border-accent bg-accent/10 ring-1 ring-accent"
                        : "border-borderSubtle bg-bgPrimary"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: theme.colors.bgPrimary }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                    </div>
                    <div className="text-xs font-bold text-textPrimary truncate">
                      Tema {idx + 1}: {theme.name}
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-borderSubtle bg-bgPrimary p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Nombre del tema activo</label>
                    <input
                      type="text"
                      value={activeTheme.name}
                      onChange={(e) =>
                        updateThemeMeta(activeTheme.id, {
                          name: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label className={labelCls}>Logo vinculado al tema</label>
                    <select
                      value={activeTheme.logoId}
                      onChange={(e) =>
                        updateThemeMeta(activeTheme.id, {
                          logoId: e.target.value,
                        })
                      }
                      className={inputCls}
                    >
                      {siteData.brand.logos.map((logo) => (
                        <option key={logo.id} value={logo.id}>
                          {logo.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-borderSubtle">
                  {COLOR_FIELDS.map(({ key, label }) => (
                    <div key={key}>
                      <label className={labelCls}>{label}</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={activeTheme.colors[key]}
                          onChange={(e) =>
                            updateThemeColor(
                              activeTheme.id,
                              key,
                              e.target.value
                            )
                          }
                          className="w-9 h-9 rounded-lg border border-borderSubtle cursor-pointer bg-transparent p-0.5 shrink-0"
                        />
                        <input
                          type="text"
                          value={activeTheme.colors[key]}
                          onChange={(e) =>
                            updateThemeColor(
                              activeTheme.id,
                              key,
                              e.target.value
                            )
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "hero" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Etiqueta superior (Badge)</label>
                  <input
                    type="text"
                    value={siteData.hero.badge}
                    onChange={(e) => updateHero({ badge: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Título Principal</label>
                  <textarea
                    rows={2}
                    value={siteData.hero.title}
                    onChange={(e) => updateHero({ title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Subtítulo</label>
                  <textarea
                    rows={3}
                    value={siteData.hero.subtitle}
                    onChange={(e) => updateHero({ subtitle: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Botón Primario</label>
                    <input
                      type="text"
                      value={siteData.hero.primaryCtaText}
                      onChange={(e) =>
                        updateHero({ primaryCtaText: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Botón Secundario</label>
                    <input
                      type="text"
                      value={siteData.hero.secondaryCtaText}
                      onChange={(e) =>
                        updateHero({ secondaryCtaText: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Título Tarjeta Destacada</label>
                  <input
                    type="text"
                    value={siteData.hero.highlightTitle}
                    onChange={(e) =>
                      updateHero({ highlightTitle: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Texto Tarjeta Destacada</label>
                  <textarea
                    rows={3}
                    value={siteData.hero.highlightDescription}
                    onChange={(e) =>
                      updateHero({ highlightDescription: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>

                <div className="pt-2 border-t border-borderSubtle space-y-2.5">
                  <label className={labelCls}>Métricas Clave (3)</label>
                  {siteData.hero.metrics.map((metric, idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={metric.value}
                        onChange={(e) =>
                          updateHeroMetric(idx, { value: e.target.value })
                        }
                        placeholder="Valor"
                        className={inputCls}
                      />
                      <input
                        type="text"
                        value={metric.label}
                        onChange={(e) =>
                          updateHeroMetric(idx, { label: e.target.value })
                        }
                        placeholder="Etiqueta"
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div className="space-y-4 max-w-3xl">
              <div>
                <label className={labelCls}>Etiqueta superior</label>
                <input
                  type="text"
                  value={siteData.aboutSection.eyebrow}
                  onChange={(e) => updateAbout({ eyebrow: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Título</label>
                <input
                  type="text"
                  value={siteData.aboutSection.title}
                  onChange={(e) => updateAbout({ title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Descripción</label>
                <textarea
                  rows={4}
                  value={siteData.aboutSection.description}
                  onChange={(e) => updateAbout({ description: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {activeTab === "catalog" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Título de Especialidades</label>
                  <input
                    type="text"
                    value={siteData.catalogSection.title}
                    onChange={(e) =>
                      updateCatalogSection({ title: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Subtítulo</label>
                  <input
                    type="text"
                    value={siteData.catalogSection.subtitle}
                    onChange={(e) =>
                      updateCatalogSection({ subtitle: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary">
                  Ítems ({siteData.catalogSection.items.length})
                </h3>
                <button
                  type="button"
                  onClick={addCatalogItem}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-1.5 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Ítem</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {siteData.catalogSection.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) =>
                          updateCatalogItem(item.id, {
                            category: e.target.value,
                          })
                        }
                        placeholder="Categoría"
                        className="text-xs font-bold uppercase text-accent bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeCatalogItem(item.id)}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        updateCatalogItem(item.id, { title: e.target.value })
                      }
                      className={inputCls}
                    />
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        updateCatalogItem(item.id, {
                          description: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.badge}
                        onChange={(e) =>
                          updateCatalogItem(item.id, { badge: e.target.value })
                        }
                        placeholder="Badge"
                        className={inputCls}
                      />
                      <input
                        type="text"
                        value={item.highlight}
                        onChange={(e) =>
                          updateCatalogItem(item.id, {
                            highlight: e.target.value,
                          })
                        }
                        placeholder="Precio / Destacado"
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "catering" && (
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Título de Catering</label>
                <input
                  type="text"
                  value={siteData.cateringSection.title}
                  onChange={(e) =>
                    updateCateringSection({ title: e.target.value })
                  }
                  className={inputCls}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary">
                  Combos ({siteData.cateringSection.packages.length})
                </h3>
                <button
                  type="button"
                  onClick={addCateringPackage}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-3.5 py-1.5 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Combo</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {siteData.cateringSection.packages.map((pack) => (
                  <div
                    key={pack.id}
                    className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-textPrimary">
                        <input
                          type="checkbox"
                          checked={pack.featured}
                          onChange={(e) =>
                            updateCateringPackage(pack.id, {
                              featured: e.target.checked,
                            })
                          }
                        />
                        <span>Destacado</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => removeCateringPackage(pack.id)}
                        className="text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={pack.name}
                      onChange={(e) =>
                        updateCateringPackage(pack.id, { name: e.target.value })
                      }
                      className={inputCls}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={pack.serves}
                        onChange={(e) =>
                          updateCateringPackage(pack.id, {
                            serves: e.target.value,
                          })
                        }
                        className={inputCls}
                      />
                      <input
                        type="text"
                        value={pack.price}
                        onChange={(e) =>
                          updateCateringPackage(pack.id, {
                            price: e.target.value,
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={pack.features.join("\n")}
                      onChange={(e) =>
                        updateCateringPackage(pack.id, {
                          features: e.target.value.split("\n"),
                        })
                      }
                      placeholder="Un ítem por línea"
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-6">
              {/* Encabezado */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Título de Contacto</label>
                  <input
                    type="text"
                    value={siteData.contact.title}
                    onChange={(e) => updateContact({ title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Subtítulo de Contacto</label>
                  <input
                    type="text"
                    value={siteData.contact.subtitle}
                    onChange={(e) =>
                      updateContact({ subtitle: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Las 4 tarjetas de contacto */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tarjeta 1: Dirección */}
                <div className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-3">
                  <h4 className="font-display font-bold text-sm text-textPrimary">
                    Tarjeta · Dirección
                  </h4>
                  <div>
                    <label className={labelCls}>Dirección del local</label>
                    <input
                      type="text"
                      placeholder="Dejar vacío para ocultar esta tarjeta"
                      value={siteData.contact.address}
                      onChange={(e) =>
                        updateContact({ address: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Tarjeta 2: Horarios */}
                <div className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-3">
                  <h4 className="font-display font-bold text-sm text-textPrimary">
                    Tarjeta · Horarios
                  </h4>
                  <div>
                    <label className={labelCls}>Lunes a Sábado</label>
                    <input
                      type="text"
                      placeholder="Ej. Lunes a Sábado: 07:00 a 20:00 hs"
                      value={siteData.contact.hoursWeek}
                      onChange={(e) =>
                        updateContact({ hoursWeek: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Domingos y Feriados</label>
                    <input
                      type="text"
                      placeholder="Ej. Domingos: 08:00 a 19:00 hs"
                      value={siteData.contact.hoursSunday}
                      onChange={(e) =>
                        updateContact({ hoursSunday: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Tarjeta 3: Teléfonos */}
                <div className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-3">
                  <h4 className="font-display font-bold text-sm text-textPrimary">
                    Tarjeta · Teléfonos
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Teléfono Local</label>
                      <input
                        type="text"
                        placeholder="Ej. +54 11 4700-0000"
                        value={siteData.contact.phone}
                        onChange={(e) =>
                          updateContact({ phone: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>WhatsApp visible</label>
                      <input
                        type="text"
                        placeholder="Ej. +54 9 11 2700-0000"
                        value={siteData.contact.whatsapp}
                        onChange={(e) =>
                          updateContact({ whatsapp: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>
                      Número WhatsApp para botón (solo dígitos)
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. 5491127000000"
                      value={siteData.contact.whatsappNumberClean}
                      onChange={(e) =>
                        updateContact({ whatsappNumberClean: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Tarjeta 4: Email & Redes */}
                <div className="rounded-2xl border border-borderSubtle bg-bgPrimary p-4 space-y-3">
                  <h4 className="font-display font-bold text-sm text-textPrimary">
                    Tarjeta · Email & Redes
                  </h4>
                  <div>
                    <label className={labelCls}>Email</label>
                    <input
                      type="email"
                      placeholder="Ej. hola@condoleosbakery.com"
                      value={siteData.contact.email}
                      onChange={(e) => updateContact({ email: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Instagram URL</label>
                      <input
                        type="url"
                        placeholder="https://instagram.com/..."
                        value={siteData.contact.instagram}
                        onChange={(e) =>
                          updateContact({ instagram: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Facebook URL</label>
                      <input
                        type="url"
                        placeholder="https://facebook.com/..."
                        value={siteData.contact.facebook}
                        onChange={(e) =>
                          updateContact({ facebook: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-borderSubtle">
                <div>
                  <label className={labelCls}>Texto Legal del Footer</label>
                  <input
                    type="text"
                    value={siteData.footer.legalText}
                    onChange={(e) =>
                      updateFooter({ legalText: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Subtexto del Footer</label>
                  <input
                    type="text"
                    value={siteData.footer.subNote}
                    onChange={(e) => updateFooter({ subNote: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions: Export / Import / Reset */}
        <div className="px-6 py-4 border-t border-borderSubtle bg-bgSecondary/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportSiteData}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accentContrast px-4 py-2 text-xs font-semibold hover:opacity-90"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar JSON</span>
            </button>

            <label className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-bgPrimary px-4 py-2 text-xs font-semibold text-textPrimary cursor-pointer hover:bg-bgSecondary">
              <Upload className="w-3.5 h-3.5 text-accent" />
              <span>Importar JSON</span>
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              resetSiteData();
              notify("Valores restaurados por defecto.");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-bgPrimary px-4 py-2 text-xs font-medium text-textSecondary hover:text-textPrimary"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer por defecto</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
