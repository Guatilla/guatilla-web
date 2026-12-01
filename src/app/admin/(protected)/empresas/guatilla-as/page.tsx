import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CircleDollarSign,
  ClipboardCheck,
  CloudCog,
  Flame,
  Headphones,
  MessageSquareText,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import AdminTextileBand from "@/components/admin/AdminTextileBand";
import { requireAdminPage } from "@/lib/adminPageAuth";
import { getAdminSummary } from "@/lib/catalog";
import type { AdminSummary } from "@/types/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guatilla AS | Kaffe Guatilla",
  robots: { index: false, follow: false },
};

const EMPTY_SUMMARY: AdminSummary = {
  newOrders: 0,
  pendingPayments: 0,
  reviewPayments: 0,
  paidAwaitingPreparation: 0,
  preparingOrders: 0,
  lowInventoryProducts: 0,
};

type AgentTone = "clear" | "attention" | "available" | "pending";

type AgentArea = {
  name: string;
  purpose: string;
  status: string;
  detail: string;
  signal: string;
  href?: string;
  linkLabel?: string;
  icon: LucideIcon;
  tone: AgentTone;
};

const AGENT_TONES: Record<AgentTone, { card: string; badge: string; dot: string }> = {
  clear: {
    card: "border-[#C8C1B5] bg-white",
    badge: "bg-[#E8ECE8] text-[#31483B]",
    dot: "bg-[#567261]",
  },
  attention: {
    card: "border-[#C8C1B5] bg-white",
    badge: "bg-[#F1E2D8] text-[#713620]",
    dot: "bg-[#B94D30]",
  },
  available: {
    card: "border-[#C8C1B5] bg-white",
    badge: "bg-[#DCE7E8] text-[#173C46]",
    dot: "bg-[#2D6970]",
  },
  pending: {
    card: "border-[#C8C1B5] bg-[#F7F4EE]",
    badge: "bg-[#E5E1D9] text-[#555752]",
    dot: "bg-[#7B7E79]",
  },
};

function countLabel(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default async function AdminDashboardPage() {
  await requireAdminPage();

  let summary = EMPTY_SUMMARY;
  let unavailable = false;
  try {
    summary = await getAdminSummary();
  } catch {
    unavailable = true;
  }

  const metrics = [
    { label: "Pedidos nuevos", value: summary.newOrders, accent: "text-[#244F59]", href: "/admin/pedidos?orderStatus=CONFIRMED&fulfillmentStatus=UNFULFILLED" },
    { label: "Pagos pendientes", value: summary.pendingPayments, accent: "text-[#71543B]", href: "/admin/pagos" },
    { label: "Pagos para revisión", value: summary.reviewPayments, accent: "text-[#9B452D]", href: "/admin/pagos?status=REVIEW_REQUIRED" },
    {
      label: "Listos para preparar",
      value: summary.paidAwaitingPreparation,
      accent: "text-[#536B59]",
      href: "/admin/pedidos?paymentStatus=PAID&fulfillmentStatus=UNFULFILLED",
    },
    {
      label: "Pedidos en preparación",
      value: summary.preparingOrders,
      accent: "text-[#315E62]",
      href: "/admin/pedidos?fulfillmentStatus=PREPARING",
    },
    {
      label: "Productos con poco inventario",
      value: summary.lowInventoryProducts,
      accent: "text-[#744936]",
      note: "5 unidades o menos",
      href: "/admin/catalogo",
    },
  ];

  const commerceWork = summary.newOrders;
  const paymentWork = summary.pendingPayments + summary.reviewPayments;
  const preparationWork = summary.paidAwaitingPreparation + summary.preparingOrders;

  const dataArea = (
    base: Omit<AgentArea, "status" | "detail" | "tone">,
    count: number,
    detail: string,
  ): AgentArea => {
    if (unavailable) {
      return {
        ...base,
        status: "Sin señal de datos",
        detail: "Cloud SQL no respondió al cargar esta vista.",
        tone: "pending",
      };
    }
    return {
      ...base,
      status: count > 0 ? "Trabajo detectado" : "Al día",
      detail,
      tone: count > 0 ? "attention" : "clear",
    };
  };

  const agentAreas: AgentArea[] = [
    dataArea(
      {
        name: "Agente comercial",
        purpose: "Vigila pedidos y organiza la siguiente acción comercial.",
        signal: "Cloud SQL · pedidos",
        href: "/admin/pedidos",
        icon: Store,
      },
      commerceWork,
      commerceWork > 0
        ? countLabel(commerceWork, "pedido nuevo")
        : "No hay pedidos nuevos esperando revisión.",
    ),
    dataArea(
      {
        name: "Agente de pagos",
        purpose: "Contrasta solicitudes, referencias y estados de pago.",
        signal: "Cloud SQL · pagos",
        href: "/admin/pagos",
        icon: CircleDollarSign,
      },
      paymentWork,
      paymentWork > 0
        ? `${countLabel(summary.pendingPayments, "pago pendiente")} · ${countLabel(summary.reviewPayments, "revisión")}`
        : "No hay pagos pendientes ni casos para revisión.",
    ),
    dataArea(
      {
        name: "Agente de preparación",
        purpose: "Da continuidad a pedidos pagados, preparación y despacho.",
        signal: "Cloud SQL · cumplimiento",
        href: "/admin/pedidos?paymentStatus=PAID",
        icon: PackageCheck,
      },
      preparationWork,
      preparationWork > 0
        ? `${countLabel(summary.paidAwaitingPreparation, "pedido por iniciar")} · ${countLabel(summary.preparingOrders, "pedido en preparación", "pedidos en preparación")}`
        : "No hay pedidos pagados esperando preparación.",
    ),
    dataArea(
      {
        name: "Agente de inventario",
        purpose: "Detecta existencias bajas y prepara alertas de reposición.",
        signal: "Cloud SQL · catálogo",
        href: "/admin/catalogo",
        icon: Boxes,
      },
      summary.lowInventoryProducts,
      summary.lowInventoryProducts > 0
        ? countLabel(summary.lowInventoryProducts, "producto con poco inventario", "productos con poco inventario")
        : "No hay productos por debajo del umbral de inventario.",
    ),
    {
      name: "Agente de trazabilidad",
      purpose: "Gestiona lotes, documentos, imágenes y recorrido del café.",
      status: "Área disponible",
      detail: "La gestión de lotes ya está habilitada; falta publicar aquí su historial automático.",
      signal: "Panel de trazabilidad",
      href: "/admin/sporbarhet",
      icon: ScanLine,
      tone: "available",
    },
    {
      name: "Guatilla Tostaduría",
      purpose: "Consulta las cargas y las evidencias del piloto de tostado.",
      status: "Piloto disponible",
      detail: "El acceso requiere tu cuenta de Google autorizada.",
      signal: "Panel privado de Tostaduría",
      href: "https://tost-panel-piloto-353524899304.europe-north1.run.app/",
      linkLabel: "Abrir piloto",
      icon: Flame,
      tone: "available",
    },
    {
      name: "Agente de plataforma",
      purpose: "Supervisará web, integraciones, despliegues e incidencias técnicas.",
      status: "Telemetría pendiente",
      detail: "Todavía no hay un monitor técnico ni un registro de tareas conectado a esta vista.",
      signal: "Sin monitor conectado",
      href: "/admin/empresas/guatilla-as/web",
      linkLabel: "Registro de actividades y tiempos",
      icon: CloudCog,
      tone: "pending",
    },
  ];

  return (
    <section className="pb-12">
      <div className="relative overflow-hidden border border-[#283D43] bg-[#0D2A35] text-[#F5F0E7] shadow-[0_18px_45px_rgba(13,42,53,0.14)]">
        <div className="grid lg:grid-cols-[1.48fr_0.52fr]">
          <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-white/25 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E5D1AC]">
                Kaffe Guatilla · Empresa
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65">
                <span className={`size-2 rounded-full ${unavailable ? "bg-[#B94D30]" : "bg-[#78947F]"}`} />
                {unavailable ? "Datos no disponibles" : "Datos operativos conectados"}
              </span>
            </div>
            <p className="mt-8 font-brand text-xl text-[#DAB98A]">Noruega</p>
            <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Guatilla AS
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/68 sm:text-lg">
              Administra la operación conectada en Noruega, edita la información disponible y distingue con claridad qué requiere atención.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/admin/pedidos" className="inline-flex items-center gap-2 bg-[#F0E4CE] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0D2A35] no-underline transition-colors hover:bg-white">
                Ver trabajo operativo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/admin" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white no-underline transition-colors hover:bg-white/10">
                Cambiar empresa
              </Link>
              <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-white/55">{agentAreas.length} áreas supervisadas</span>
            </div>
          </div>

          <div className="relative flex min-h-[240px] items-center justify-center border-t border-white/12 bg-[#10252C] px-8 py-8 lg:min-h-full lg:border-l lg:border-t-0">
            <AdminTextileBand vertical className="absolute inset-y-0 left-0 w-3" />
            <div className="w-full max-w-[340px] border border-white/20 bg-white p-4 text-center shadow-[0_16px_34px_rgba(0,0,0,0.16)]">
              <Image
                src="/assets/guatilla-as-half-sun-black.png"
                alt="Medio sol negro de Kaffe Guatilla que identifica a Guatilla AS"
                width={1774}
                height={887}
                preload
                sizes="(max-width: 1024px) 340px, 340px"
                className="h-auto w-full object-contain"
              />
              <div className="mt-3 border-t border-[#D8D2C8] pt-3">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#82533F]">Empresa operativa</p>
                <p className="mt-1 font-heading text-2xl font-extrabold text-[#173946]">Guatilla AS</p>
              </div>
            </div>
          </div>
        </div>
        <AdminTextileBand className="h-4 sm:h-5" />
      </div>

      {unavailable && (
        <p role="alert" className="mt-6 border-l-4 border-[#B94D30] bg-[#EFE5DD] p-4 text-sm text-[#563223]">
          No se pudo consultar Cloud SQL. Los indicadores muestran “—” para no presentar ceros como si fueran datos reales.
        </p>
      )}

      <div className="mt-11 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#82533F]">Operación conectada · Guatilla AS</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Señales operativas</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#46555A]">Datos administrativos calculados en el servidor, sin actividad simulada.</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Link href={metric.href} key={metric.label} className="group relative overflow-hidden border border-[#CBC4B8] bg-white p-5 no-underline shadow-[0_8px_24px_rgba(13,42,53,0.045)] transition-transform hover:-translate-y-1">
            <AdminTextileBand className="absolute inset-x-0 top-0 h-1.5" />
            <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#526168]">{metric.label}</p>
            <div className="mt-5 flex items-end justify-between gap-4">
              <p className={`font-heading text-5xl font-extrabold ${metric.accent}`}>{unavailable ? "—" : metric.value}</p>
              <ArrowRight className="mb-2 size-5 text-[#53656B] transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            {metric.note && <p className="mt-2 text-xs text-[#68757A]">{metric.note}</p>}
          </Link>
        ))}
      </div>

      <div className="mt-14 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#315E62]">Oficinas digitales</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Áreas de los agentes</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#46555A]">“Trabajo detectado” señala datos por atender; no afirma que un agente ya haya actuado.</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agentAreas.map((area) => {
          const tone = AGENT_TONES[area.tone];
          const Icon = area.icon;
          return (
            <article key={area.name} className={`relative flex min-h-[270px] flex-col overflow-hidden border p-5 shadow-[0_8px_24px_rgba(13,42,53,0.04)] ${tone.card}`}>
              <AdminTextileBand className="absolute inset-x-0 top-0 h-1.5" />
              <div className="mt-1 flex items-start justify-between gap-4">
                <span className="flex size-11 items-center justify-center border border-[#BFC2BE] bg-[#F7F5EF] text-[#163844]"><Icon className="size-5" aria-hidden="true" /></span>
                <span className={`inline-flex items-center gap-2 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] ${tone.badge}`}><span className={`size-2 rounded-full ${tone.dot}`} />{area.status}</span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-extrabold text-[#152F39]">{area.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#536168]">{area.purpose}</p>
              <p className="mt-4 border-l-2 border-[#6E7A7D] pl-3 text-sm font-semibold leading-5 text-[#263F48]">{area.detail}</p>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.11em] text-[#727A7B]">Señal · {area.signal}</p>
                {area.href && (
                  <Link
                    href={area.href}
                    aria-label={area.linkLabel ? undefined : `Abrir ${area.name}`}
                    className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-[#173946] bg-[#173946] text-white no-underline transition-colors hover:bg-[#285667] ${area.linkLabel ? "px-3 text-xs font-semibold" : "w-10"}`}
                  >
                    {area.linkLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-14 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="relative overflow-hidden border border-[#BCC2C1] bg-white p-6 sm:p-8">
          <AdminTextileBand className="absolute inset-x-0 top-0 h-2" />
          <div className="mt-2 flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center bg-[#173946] text-white"><ClipboardCheck className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#315E62]">Registro de actividad</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">La cámara de la oficina</h2>
            </div>
          </div>
          <div className="mt-7 border border-dashed border-[#9FA5A3] bg-[#F4F1EA] p-6 sm:p-8">
            <p className="font-heading text-xl font-bold">Aún no hay un historial unificado de agentes.</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#526168]">Aquí se verá cada orden, la herramienta utilizada, el resultado, la duración y cualquier aprobación necesaria. Permanecerá explícitamente vacía hasta conectar el registro real.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Orden", "Agente", "Herramienta", "Resultado", "Evidencia"].map((item) => (
                <span key={item} className="border border-[#C3C4BF] bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[#596468]">{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border border-[#173946] bg-[#173946] p-6 text-[#F5F0E7] sm:p-8">
          <AdminTextileBand className="absolute inset-x-0 top-0 h-2" />
          <div className="mt-2 flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center bg-[#F0E4CE] text-[#173946]"><MessageSquareText className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D7BE94]">Cómo funciona</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">De la orden al resultado</h2>
            </div>
          </div>
          <ol className="mt-7 space-y-3">
            {[
              { icon: Headphones, label: "1. Entrada", text: "ChatGPT, conversación de voz o una alerta programada." },
              { icon: MessageSquareText, label: "2. Coordinación", text: "El agente interpreta la orden y define el trabajo necesario." },
              { icon: ShieldCheck, label: "3. Herramientas", text: "Usa únicamente sistemas y permisos autorizados para esa tarea." },
              { icon: ClipboardCheck, label: "4. Evidencia", text: "El resultado y sus comprobaciones se registran en el portal." },
            ].map((step) => {
              const StepIcon = step.icon;
              return (
                <li key={step.label} className="flex gap-4 border border-white/12 bg-black/10 p-4">
                  <StepIcon className="mt-0.5 size-5 shrink-0 text-[#D7BE94]" aria-hidden="true" />
                  <div><p className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#D7BE94]">{step.label}</p><p className="mt-1 text-sm leading-5 text-white/70">{step.text}</p></div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </section>
  );
}
