import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeDollarSign,
  Building2,
  Factory,
  PencilLine,
  PlaneTakeoff,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import AdminTextileBand from "@/components/admin/AdminTextileBand";
import { getAdminCompany } from "@/config/adminCompanies";
import { requireAdminPage } from "@/lib/adminPageAuth";

export const metadata: Metadata = {
  title: "CACE L&G S.A.S. | Administración Guatilla",
  robots: { index: false, follow: false },
};

type CaceArea = {
  name: string;
  purpose: string;
  icon: LucideIcon;
};

const CACE_AREAS: readonly CaceArea[] = [
  {
    name: "Administración",
    purpose: "Información societaria, contable, tributaria, activos, obligaciones y soportes de cierre.",
    icon: Building2,
  },
  {
    name: "Trilladora",
    purpose: "Recepción de café, lotes, proceso de trilla, calidad, inventario y liberación trazable.",
    icon: Factory,
  },
  {
    name: "Comercialización",
    purpose: "Productos, clientes, precios, oportunidades, canales y seguimiento comercial en Colombia.",
    icon: BadgeDollarSign,
  },
  {
    name: "Exportaciones",
    purpose: "Expedientes, documentos, hitos logísticos y entrega coordinada con Guatilla AS.",
    icon: PlaneTakeoff,
  },
];

export default async function CaceAdministrationPage() {
  await requireAdminPage();
  const company = getAdminCompany("cace-lg");

  if (!company) return null;

  return (
    <section className="pb-12">
      <div className="relative overflow-hidden border border-[#283D43] bg-[#0D2A35] text-[#F5F0E7] shadow-[0_18px_45px_rgba(13,42,53,0.14)]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="px-6 py-9 pb-14 sm:px-10 sm:py-12 sm:pb-16 lg:px-12 lg:py-14 lg:pb-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="border border-white/25 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E5D1AC]">
                Guatilla · Empresa
              </span>
              <Link href="/admin" className="inline-flex items-center gap-2 border border-white/30 px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.11em] text-white no-underline hover:bg-white/10">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Cambiar empresa
              </Link>
            </div>
            <p className="mt-8 font-brand text-xl text-[#DAB98A]">{company.country}</p>
            <h1 className="mt-3 max-w-4xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {company.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/68 sm:text-lg">
              Espacio administrativo separado para gestionar la operación colombiana y sus cuatro proyectos funcionales.
            </p>
          </div>

          <div className="relative flex min-h-[300px] items-center justify-center border-t border-white/12 bg-[#F4F1EA] px-8 py-10 lg:min-h-full lg:border-l lg:border-t-0">
            <AdminTextileBand vertical className="absolute inset-y-0 left-0 hidden w-3 lg:flex" />
            <div className="w-full max-w-[270px] border border-[#D4C7B1] bg-white p-4 shadow-[0_16px_34px_rgba(13,42,53,0.14)]">
              <Image
                src="/assets/cace-logo-oficial.png"
                alt="Logotipo oficial de CACE L&G S.A.S."
                width={640}
                height={640}
                preload
                sizes="(max-width: 1024px) 270px, 270px"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
        <AdminTextileBand className="absolute inset-x-0 bottom-0 h-4 sm:h-5" />
      </div>

      <div className="mt-8 flex items-start gap-4 border-l-4 border-[#B8793B] bg-[#F1E2D8] p-5 text-[#5E3827]">
        <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-heading text-lg font-bold">La empresa ya está separada; la escritura aún no está conectada.</p>
          <p className="mt-1 text-sm leading-6">
            No se reutilizan los formularios ni la base de Guatilla AS. Las fuentes de CACE deben conectarse con permisos propios antes de habilitar edición y correcciones reales.
          </p>
        </div>
      </div>

      <div className="mt-11 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#82533F]">
            Proyectos de CACE
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Áreas que administrará el portal
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#46555A]">
          Esta es la estructura confirmada para conectar formularios, correcciones, tareas y evidencia sin cruzar empresas.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {CACE_AREAS.map((area) => {
          const Icon = area.icon;
          return (
            <article key={area.name} className="relative min-h-[225px] overflow-hidden border border-[#C8C1B5] bg-white p-6 shadow-[0_8px_24px_rgba(13,42,53,0.04)]">
              <AdminTextileBand className="absolute inset-x-0 top-0 h-1.5" />
              <div className="mt-1 flex items-start justify-between gap-4">
                <span className="flex size-11 items-center justify-center border border-[#BFC2BE] bg-[#F7F5EF] text-[#163844]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="bg-[#E5E1D9] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#555752]">
                  Conexión pendiente
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#152F39]">{area.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#536168]">{area.purpose}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-8 border border-[#BCC2C1] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center bg-[#173946] text-white">
            <PencilLine className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#315E62]">Siguiente conexión</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold">Gestión editable y auditable</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[#526168]">
              Cada modificación deberá registrar empresa, área, usuario o agente, dato anterior, dato nuevo, motivo y evidencia. Ese control se implementará al conectar la primera fuente transaccional de CACE.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
