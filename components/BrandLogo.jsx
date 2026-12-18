"use client";

import React, { useEffect, useState } from "react";
import { Croissant } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export default function BrandLogo({
  srcOverride,
  size = "md",
  showText = false,
  className = "",
}) {
  const { siteData, activeLogo } = useSite();
  const [hasError, setHasError] = useState(false);

  const logoSrc = srcOverride || activeLogo?.src;

  useEffect(() => {
    setHasError(false);
  }, [logoSrc]);

  const sizeClasses = {
    sm: "w-9 h-9 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-20 h-20 text-lg",
    xl: "w-28 h-28 text-2xl",
  };

  const dimClass = sizeClasses[size] || sizeClasses.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`${dimClass} relative rounded-full overflow-hidden border border-borderSubtle bg-bgCard flex items-center justify-center shrink-0 shadow-sm`}
      >
        {logoSrc && !hasError ? (
          <img
            src={logoSrc}
            alt={siteData.brand.name}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-accent text-accentContrast font-display font-bold leading-none">
            <Croissant className="w-1/2 h-1/2 mb-0.5" strokeWidth={2} />
            <span className="tracking-tight text-[0.65em]">
              {siteData.brand.shortName || "CB"}
            </span>
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-textPrimary">
            {siteData.brand.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-textSecondary font-medium hidden sm:block">
            {siteData.brand.tagline}
          </span>
        </div>
      )}
    </div>
  );
}
