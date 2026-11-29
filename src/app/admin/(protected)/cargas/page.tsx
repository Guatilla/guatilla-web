import type { Metadata } from "next";
import { DatabaseZap, FileCheck2, ShieldCheck } from "lucide-react";
import AdminDataImportClient from "@/components/admin/AdminDataImportClient";
import AdminTextileBand from "@/components/admin/AdminTextileBand";
import { requireAdminPage } from "@/lib/adminPageAuth";

export const metadata: Metadata = {
  title: "Cargas de prueba | Administración Guatilla",
  robots: { index: false, follow: false },
};

export default async function AdminDataImportsPage() {
  await requireAdminPage();

  return (
    <section className="pb-12">
      <div className="relative overflow-hidden border border-[#283D43] bg-[#0D2A35] px-6 py-9 text-[#F5F0E7] shadow-[0_18px_45px_rgba(13,42,53,0.14)] sm:px-10 sm:py-12 lg:px-12 lg:py-14">
        <AdminTextileBand className="absolute inset-x-0 bottom-0 h-4 sm:h-5" />
        <span className="inline-flex border border-white/25 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E5D1AC]">Modo prueba · sin escritura</span>
        <h1 className="mt-7 max-w-4xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Centro de carga de datos</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-white/68 sm:text-lg">Revisa los archivos que se incorporarán a Guatilla AS o CACE antes de decidir su destino definitivo. Ningún análisis modifica la base de datos.</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Step icon={DatabaseZap} label="1. Separar" text="Selecciona empresa y área para impedir cruces de información." />
        <Step icon={FileCheck2} label="2. Validar" text="Comprueba formato, encabezados, tamaño, filas y duplicados." />
        <Step icon={ShieldCheck} label="3. Aprobar después" text="La importación real necesitará destino, auditoría y reversión." />
      </div>

      <div className="mt-8"><AdminDataImportClient /></div>
    </section>
  );
}

function Step({ icon: Icon, label, text }: { icon: typeof DatabaseZap; label: string; text: string }) {
  return (
    <article className="relative overflow-hidden border border-[#C8C1B5] bg-white p-5">
      <AdminTextileBand className="absolute inset-x-0 top-0 h-1.5" />
      <Icon className="mt-1 size-5 text-[#315E62]" aria-hidden="true" />
      <p className="mt-4 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#82533F]">{label}</p>
      <p className="mt-2 text-sm leading-6 text-[#526168]">{text}</p>
    </article>
  );
}
