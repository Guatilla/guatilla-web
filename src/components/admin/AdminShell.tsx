"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AdminTextileBand from "@/components/admin/AdminTextileBand";

const MENU = [
  { href: "/admin", label: "Empresas" },
  { href: "/admin/empresas/guatilla-as", label: "Guatilla AS" },
  { href: "/admin/empresas/cace-lg", label: "CACE L&G" },
  { href: "/admin/cargas", label: "Cargas de prueba" },
  { href: "/admin/catalogo", label: "Guatilla AS · Catálogo" },
  { href: "/admin/sporbarhet", label: "Guatilla AS · Trazabilidad" },
  { href: "/admin/pedidos", label: "Guatilla AS · Pedidos" },
  { href: "/admin/pagos", label: "Guatilla AS · Pagos" },
] as const;

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  async function logout() {
    setLoggingOut(true);
    setLogoutError(null);
    try {
      const response = await fetch("/api/admin/auth", { method: "DELETE" });
      if (!response.ok) throw new Error("logout-failed");
      window.location.replace("/admin/login");
    } catch {
      setLogoutError("No se pudo cerrar la sesión. Inténtalo de nuevo.");
      setLoggingOut(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[#F4F1EA] text-[#132E38]">
      <div className="relative flex items-center gap-3 border-b border-[#C8BFAE] bg-[#0C2A35] px-4 py-3 text-[#F8F3E8] lg:hidden">
        <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
          <Image
            src="/guatilla-logo-oficial.webp"
            alt="Kaffe Guatilla"
            width={40}
            height={40}
            className="size-full object-contain"
          />
        </span>
        <div>
          <p className="font-brand text-lg leading-none">Kaffe Guatilla</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#FFF7EF]/60">
            Administración
          </p>
        </div>
        <AdminTextileBand className="absolute inset-x-0 bottom-0 h-1" />
      </div>

      <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_1fr]">
        <aside className="relative border-b border-[#C8BFAE] bg-[#0C2A35] text-[#F8F3E8] lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-r">
          <AdminTextileBand vertical className="absolute inset-y-0 right-0 hidden w-2 lg:flex" />
          <div className="hidden border-b border-[#F8F3E8]/12 px-6 py-6 lg:block">
            <div className="flex items-center gap-4">
              <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/10">
                <Image
                  src="/guatilla-logo-oficial.webp"
                  alt="Logotipo de Kaffe Guatilla"
                  width={64}
                  height={64}
                  priority
                  className="size-full object-contain"
                />
              </span>
              <div>
                <p className="font-brand text-2xl leading-none text-[#DFC18C]">Kaffe Guatilla</p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#FFF7EF]/55">
                  Administración
                </p>
              </div>
            </div>
          </div>

          <nav
            aria-label="Administración"
            className="flex gap-1 overflow-x-auto p-3 lg:flex-col lg:gap-1 lg:p-4"
          >
            {MENU.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DDA83A] ${
                    active
                      ? "bg-[#F0E4CE] text-[#0C2A35] shadow-[inset_4px_0_0_#B94D30]"
                      : "text-[#F8F3E8] hover:bg-[#F8F3E8]/8"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="px-3 pb-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-4">
            {logoutError && (
              <p role="alert" className="mb-2 bg-[#A94B2F] px-3 py-2 text-xs">
                {logoutError}
              </p>
            )}
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
                className="w-full border border-[#F8F3E8]/30 px-4 py-3 text-left font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#F8F3E8] hover:border-[#DFC18C] hover:bg-[#F8F3E8]/8 disabled:opacity-60"
            >
              {loggingOut ? "Cerrando…" : "Cerrar sesión"}
            </button>
          </div>
        </aside>

        <main className="min-w-0 px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
          <div className="mx-auto w-full max-w-[1280px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
