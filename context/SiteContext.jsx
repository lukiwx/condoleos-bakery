"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { defaultSiteData } from "@/data/defaultSiteData";

const STORAGE_DATA_KEY = "condoleo_site_data_v1";
const STORAGE_THEME_KEY = "condoleo_active_theme_v1";
const STORAGE_ADMIN_KEY = "condoleo_admin_auth_v1";

const SiteContext = createContext(null);

const CSS_VAR_MAP = {
  bgPrimary: "--bg-primary",
  bgSecondary: "--bg-secondary",
  bgCard: "--bg-card",
  textPrimary: "--text-primary",
  textSecondary: "--text-secondary",
  accent: "--accent",
  accentContrast: "--accent-contrast",
  borderSubtle: "--border-subtle",
};

function applyThemeCssVariables(theme) {
  if (typeof document === "undefined" || !theme?.colors) return;
  const root = document.documentElement;
  Object.entries(CSS_VAR_MAP).forEach(([key, cssVar]) => {
    if (theme.colors[key]) {
      root.style.setProperty(cssVar, theme.colors[key]);
    }
  });
}

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(defaultSiteData);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate state from localStorage on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_DATA_KEY);
      const savedThemeId = localStorage.getItem(STORAGE_THEME_KEY);
      const savedAdmin =
        sessionStorage.getItem(STORAGE_ADMIN_KEY) === "true" ||
        localStorage.getItem(STORAGE_ADMIN_KEY) === "true";

      let nextData = defaultSiteData;
      if (savedData) {
        const parsed = JSON.parse(savedData);
        if (parsed && parsed.brand && Array.isArray(parsed.themes)) {
          nextData = {
            ...defaultSiteData,
            ...parsed,
            brand: { ...defaultSiteData.brand, ...parsed.brand },
            hero: { ...defaultSiteData.hero, ...parsed.hero },
            catalogSection: {
              ...defaultSiteData.catalogSection,
              ...parsed.catalogSection,
            },
            aboutSection: {
              ...defaultSiteData.aboutSection,
              ...parsed.aboutSection,
            },
            cateringSection: {
              ...defaultSiteData.cateringSection,
              ...parsed.cateringSection,
            },
            contact: { ...defaultSiteData.contact, ...parsed.contact },
            footer: { ...defaultSiteData.footer, ...parsed.footer },
          };
        }
      }

      if (savedThemeId && nextData.themes.some((t) => t.id === savedThemeId)) {
        const matchedTheme = nextData.themes.find((t) => t.id === savedThemeId);
        nextData = {
          ...nextData,
          brand: {
            ...nextData.brand,
            activeThemeId: savedThemeId,
            activeLogoId:
              nextData.brand.linkLogoToTheme && matchedTheme?.logoId
                ? matchedTheme.logoId
                : nextData.brand.activeLogoId,
          },
        };
      }

      setSiteData(nextData);
      if (savedAdmin) {
        setIsEditMode(true);
        setIsDrawerOpen(true);
      }
    } catch (error) {
      console.error("Error loading saved site data:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Sync CSS variables and localStorage whenever siteData changes
  useEffect(() => {
    if (!isHydrated) return;
    const activeTheme =
      siteData.themes.find((t) => t.id === siteData.brand.activeThemeId) ||
      siteData.themes[0];
    applyThemeCssVariables(activeTheme);

    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(siteData));
      localStorage.setItem(STORAGE_THEME_KEY, activeTheme.id);
    } catch (error) {
      console.error("Error saving site data to localStorage:", error);
    }
  }, [siteData, isHydrated]);

  const activeTheme =
    siteData.themes.find((t) => t.id === siteData.brand.activeThemeId) ||
    siteData.themes[0];

  const activeLogo =
    siteData.brand.logos.find((l) => l.id === siteData.brand.activeLogoId) ||
    siteData.brand.logos[0];

  const setActiveTheme = useCallback((themeId) => {
    setSiteData((prev) => {
      const targetTheme = prev.themes.find((t) => t.id === themeId);
      if (!targetTheme) return prev;
      applyThemeCssVariables(targetTheme);
      return {
        ...prev,
        brand: {
          ...prev.brand,
          activeThemeId: themeId,
          activeLogoId:
            prev.brand.linkLogoToTheme && targetTheme.logoId
              ? targetTheme.logoId
              : prev.brand.activeLogoId,
        },
      };
    });
  }, []);

  const setActiveLogo = useCallback((logoId) => {
    setSiteData((prev) => ({
      ...prev,
      brand: {
        ...prev.brand,
        activeLogoId: logoId,
      },
    }));
  }, []);

  const loginAdmin = useCallback((pinInput) => {
    const expectedPin = process.env.NEXT_PUBLIC_ADMIN_PIN || "1234";
    if (String(pinInput).trim() === String(expectedPin).trim()) {
      setIsEditMode(true);
      setIsDrawerOpen(true);
      try {
        sessionStorage.setItem(STORAGE_ADMIN_KEY, "true");
        localStorage.setItem(STORAGE_ADMIN_KEY, "true");
      } catch (e) {
        console.error(e);
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsEditMode(false);
    setIsDrawerOpen(false);
    try {
      sessionStorage.removeItem(STORAGE_ADMIN_KEY);
      localStorage.removeItem(STORAGE_ADMIN_KEY);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const updateBrand = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      brand: { ...prev.brand, ...partial },
    }));
  }, []);

  const updateLogo = useCallback((logoId, partial) => {
    setSiteData((prev) => ({
      ...prev,
      brand: {
        ...prev.brand,
        logos: prev.brand.logos.map((logo) =>
          logo.id === logoId ? { ...logo, ...partial } : logo
        ),
      },
    }));
  }, []);

  const updateThemeColor = useCallback((themeId, colorKey, hexValue) => {
    setSiteData((prev) => ({
      ...prev,
      themes: prev.themes.map((theme) =>
        theme.id === themeId
          ? {
              ...theme,
              colors: {
                ...theme.colors,
                [colorKey]: hexValue,
              },
            }
          : theme
      ),
    }));
  }, []);

  const updateThemeMeta = useCallback((themeId, partial) => {
    setSiteData((prev) => ({
      ...prev,
      themes: prev.themes.map((theme) =>
        theme.id === themeId ? { ...theme, ...partial } : theme
      ),
    }));
  }, []);

  const updateHero = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...partial },
    }));
  }, []);

  const updateCatalogSection = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      catalogSection: { ...prev.catalogSection, ...partial },
    }));
  }, []);

  const addCatalogItem = useCallback(() => {
    const newItem = {
      id: `cat-${Date.now()}`,
      category: "Nueva Línea",
      title: "Producto Artesanal",
      description: "Descripción breve del producto o línea de elaboración.",
      badge: "Destacado",
      highlight: "Consultar",
    };
    setSiteData((prev) => ({
      ...prev,
      catalogSection: {
        ...prev.catalogSection,
        items: [...prev.catalogSection.items, newItem],
      },
    }));
  }, []);

  const updateCatalogItem = useCallback((id, partial) => {
    setSiteData((prev) => ({
      ...prev,
      catalogSection: {
        ...prev.catalogSection,
        items: prev.catalogSection.items.map((item) =>
          item.id === id ? { ...item, ...partial } : item
        ),
      },
    }));
  }, []);

  const removeCatalogItem = useCallback((id) => {
    setSiteData((prev) => ({
      ...prev,
      catalogSection: {
        ...prev.catalogSection,
        items: prev.catalogSection.items.filter((item) => item.id !== id),
      },
    }));
  }, []);

  const updateAbout = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      aboutSection: { ...prev.aboutSection, ...partial },
    }));
  }, []);

  const updateCateringSection = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      cateringSection: { ...prev.cateringSection, ...partial },
    }));
  }, []);

  const addCateringPackage = useCallback(() => {
    const newPack = {
      id: `pack-${Date.now()}`,
      name: "Nuevo Combo Catering",
      serves: "Para 8 personas",
      price: "$45.000",
      features: ["Variedad de salados", "Variedad de dulces", "Presentación en box"],
      featured: false,
    };
    setSiteData((prev) => ({
      ...prev,
      cateringSection: {
        ...prev.cateringSection,
        packages: [...prev.cateringSection.packages, newPack],
      },
    }));
  }, []);

  const updateCateringPackage = useCallback((id, partial) => {
    setSiteData((prev) => ({
      ...prev,
      cateringSection: {
        ...prev.cateringSection,
        packages: prev.cateringSection.packages.map((pack) =>
          pack.id === id ? { ...pack, ...partial } : pack
        ),
      },
    }));
  }, []);

  const removeCateringPackage = useCallback((id) => {
    setSiteData((prev) => ({
      ...prev,
      cateringSection: {
        ...prev.cateringSection,
        packages: prev.cateringSection.packages.filter((pack) => pack.id !== id),
      },
    }));
  }, []);

  const updateContact = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...partial },
    }));
  }, []);

  const updateFooter = useCallback((partial) => {
    setSiteData((prev) => ({
      ...prev,
      footer: { ...prev.footer, ...partial },
    }));
  }, []);

  const exportSiteData = useCallback(() => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "site-data.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [siteData]);

  const importSiteData = useCallback((jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || !parsed.brand || !Array.isArray(parsed.themes)) {
        return { ok: false, error: "El JSON no tiene la estructura válida de site-data." };
      }
      setSiteData({
        ...defaultSiteData,
        ...parsed,
        brand: { ...defaultSiteData.brand, ...parsed.brand },
      });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: "Archivo JSON inválido." };
    }
  }, []);

  const resetSiteData = useCallback(() => {
    setSiteData(defaultSiteData);
    try {
      localStorage.removeItem(STORAGE_DATA_KEY);
      localStorage.removeItem(STORAGE_THEME_KEY);
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <SiteContext.Provider
      value={{
        siteData,
        activeTheme,
        activeLogo,
        isEditMode,
        isDrawerOpen,
        setIsDrawerOpen,
        isHydrated,
        setActiveTheme,
        setActiveLogo,
        loginAdmin,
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
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite debe usarse dentro de un SiteProvider");
  }
  return ctx;
}
