import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, PencilLine, ShieldCheck } from "lucide-react";
import AdminTextileBand from "@/components/admin/AdminTextileBand";
import CaceBrandMark, { CaceWordmark } from "@/components/admin/CaceBrandMark";
import { ADMIN_COMPANIES } from "@/config/adminCompanies";
import { requireAdminPage } from "@/lib/adminPageAuth";

export const metadata: Metadata = {
  title: "Kaffe Guatilla | Administración",
  robots: { index: false, follow: false },
};

export default async function AdminCompaniesPage() {
  await requireAdminPage();

  return (
    <section className="pb-12">
      <div className="relative overflow-hidden border border-[#283D43] bg-[#0D2A35] text-[#F5F0E7] shadow-[0_18px_45px_rgba(13,42,53,0.14)]">
        <div className="grid lg:grid-cols-[1.38fr_0.62fr]">
          <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <span className="inline-flex border border-white/25 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E5D1AC]">
              Administración empresarial
            </span>
            <p className="mt-8 font-brand text-2xl text-[#DAB98A]">Portal empresarial</p>
            <h1 className="mt-3 font-heading text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Kaffe Guatilla
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              Selecciona la empresa que vas a administrar. Cada espacio conserva sus propios proyectos, datos, permisos y actividades.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 bg-white/8 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.11em] text-white/70">
                <PencilLine className="size-4 text-[#D7BE94]" aria-hidden="true" />
                Consultar, editar y corregir
              </span>
              <span className="inline-flex items-center gap-2 bg-white/8 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.11em] text-white/70">
                <ShieldCheck className="size-4 text-[#D7BE94]" aria-hidden="true" />
                Información separada por empresa
              </span>
            </div>
          </div>

          <div className="relative flex min-h-[250px] items-center justify-center border-t border-white/12 bg-[#10252C] px-10 py-8 lg:min-h-full lg:border-l lg:border-t-0">
            <AdminTextileBand vertical className="absolute inset-y-0 left-0 w-3" />
            <div className="relative flex size-52 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white sm:size-60">
              <Image
                src="/guatilla-logo-oficial.webp"
                alt="Logotipo de Kaffe Guatilla"
                width={250}
                height={250}
                priority
                className="size-full object-contain"
              />
            </div>
          </div>
        </div>
        <AdminTextileBand className="h-4 sm:h-5" />
      </div>

      <div className="mt-11 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#82533F]">
            Estructura empresarial
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            ¿Qué empresa vas a administrar?
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#46555A]">
          Las áreas se basan en los proyectos vigentes de Google Cloud y en la estructura documental de cada empresa.
        </p>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        {ADMIN_COMPANIES.map((company) => {
          const connected = company.statusTone === "connected";
          return (
            <article
              key={company.slug}
              className="relative flex min-h-[390px] flex-col overflow-hidden border border-[#BFC2BE] bg-white p-6 shadow-[0_12px_30px_rgba(13,42,53,0.06)] sm:p-8"
            >
              <AdminTextileBand className="absolute inset-x-0 top-0 h-2" />
              <div className="mt-2 flex items-start justify-between gap-4">
                {company.slug === "cace-lg" ? (
                  <span className="flex h-24 w-32 shrink-0 items-center justify-center border border-[#BFC2BE] bg-white p-1 shadow-[0_6px_18px_rgba(13,42,53,0.06)]">
                    <CaceBrandMark className="w-full" />
                  </span>
                ) : (
                  <span className="flex h-24 w-32 shrink-0 items-center justify-center border border-[#BFC2BE] bg-white p-1 shadow-[0_6px_18px_rgba(13,42,53,0.06)]">
                    <Image
                      src="/assets/guatilla-as-half-sun-black.png"
                      alt="Medio sol negro de Kaffe Guatilla que identifica a Guatilla AS"
                      width={1774}
                      height={887}
                      sizes="128px"
                      className="h-auto w-full object-contain"
                    />
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-2 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] ${
                    connected
                      ? "bg-[#E8ECE8] text-[#31483B]"
                      : "bg-[#F1E2D8] text-[#713620]"
                  }`}
                >
                  <span className={`size-2 rounded-full ${connected ? "bg-[#567261]" : "bg-[#B8793B]"}`} />
                  {company.status}
                </span>
              </div>

              <p className="mt-7 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#82533F]">
                {company.country}
              </p>
              {company.slug === "cace-lg" ? (
                <h3 className="mt-2">
                  <CaceWordmark className="max-w-[390px]" />
                </h3>
              ) : (
                <h3 className="mt-2 font-heading text-3xl font-extrabold text-[#152F39] sm:text-4xl">
                  {company.name}
                </h3>
              )}
              <p className="mt-3 flex items-center gap-2 text-sm text-[#59676C]">
                <MapPin className="size-4" aria-hidden="true" />
                {company.location}
              </p>
              <p className="mt-5 max-w-xl text-sm leading-6 text-[#536168]">{company.summary}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {company.cloudAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-[#D1CCC2] bg-[#F7F4EE] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.09em] text-[#4E5D62]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <Link
                href={company.href}
                className="mt-auto inline-flex items-center justify-between gap-4 bg-[#173946] px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white no-underline transition-colors hover:bg-[#285667]"
              >
                Administrar {company.shortName}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>

      <div className="mt-6 border-l-4 border-[#315E62] bg-[#E8ECE8] p-5 text-sm leading-6 text-[#31483B]">
        El portal es de gestión, no solo de consulta. Las acciones de edición se habilitan únicamente cuando la fuente de datos y los permisos de esa empresa están conectados y auditables.
      </div>
    </section>
  );
}
