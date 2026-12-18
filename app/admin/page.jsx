"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight, LogOut, Eye, ShieldCheck } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import BrandLogo from "@/components/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isEditMode, loginAdmin, logoutAdmin, setIsDrawerOpen } = useSite();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const ok = loginAdmin(pin);
    if (ok) {
      router.push("/");
    } else {
      setError("Código de acceso incorrecto. Intenta nuevamente.");
    }
  };

  return (
    <main className="min-h-screen bg-bgPrimary flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-borderSubtle bg-bgCard p-8 shadow-xl space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo size="lg" />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-bgSecondary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            <Lock className="w-3 h-3" />
            <span>Acceso Administrativo</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-textPrimary">
            Modo Edición
          </h1>
          <p className="text-sm text-textSecondary">
            Ingresá el PIN de administrador para activar el panel de edición en
            tiempo real.
          </p>
        </div>

        {isEditMode ? (
          <div className="space-y-4 pt-2">
            <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4 flex items-center gap-3 text-sm text-textPrimary">
              <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
              <span>La sesión de edición ya se encuentra activa.</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsDrawerOpen(true);
                router.push("/");
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-accentContrast px-6 py-3 text-sm font-semibold shadow-md hover:opacity-90"
            >
              <Eye className="w-4 h-4" />
              <span>Ver sitio con editor activo</span>
            </button>

            <button
              type="button"
              onClick={logoutAdmin}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-borderSubtle bg-bgPrimary text-textSecondary px-6 py-2.5 text-sm font-medium hover:text-textPrimary"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold text-textSecondary mb-1.5"
              >
                PIN de acceso
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                autoFocus
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full rounded-xl border border-borderSubtle bg-bgPrimary px-4 py-3 text-center text-lg tracking-[0.35em] font-bold text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-accentContrast px-6 py-3 text-sm font-semibold shadow-md hover:opacity-90 transition-opacity"
            >
              <span>Ingresar al Editor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-borderSubtle text-center">
          <Link
            href="/"
            className="text-xs font-medium text-textSecondary hover:text-textPrimary"
          >
            ← Volver al sitio público
          </Link>
        </div>
      </div>
    </main>
  );
}
