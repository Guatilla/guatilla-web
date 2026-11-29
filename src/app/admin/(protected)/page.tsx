import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CircleDollarSign,
  ClipboardCheck,
  CloudCog,
  Headphones,
  MessageSquareText,
  PackageCheck,
  Radio,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";
import { requireAdminPage } from "@/lib/adminPageAuth";
import { getAdminSummary } from "@/lib/catalog";
import type { AdminSummary } from "@/types/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Centro operativo | Kaffe Guatilla",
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
  icon: LucideIcon;
  tone: AgentTone;
};

const AGENT_TONES: Record<AgentTone, { card: string; badge: string; dot: string }> = {
  clear: {
    card: "bg-[#EEF1DF]",
    badge: "bg-[#D9E2BD] text-[#34412D]",
    dot: "bg-[#5C7148]",
  },
  attention: {
    card: "bg-[#FFF0D2]",
    badge: "bg-[#FFD88A] text-[#5B3411]",
    dot: "bg-[#E8862A]",
  },
  available: {
    card: "bg-[#DCEBE7]",
    badge: "bg-[#BBDAD1] text-[#173C3C]",
    dot: "bg-[#1F6A64]",
  },
  pending: {
    card: "bg-[#F3E9DF]",
    badge: "bg-[#E2D2C3] text-[#5A4638]",
    dot: "bg-[#8D7563]",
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
    { label: "Pedidos nuevos", value: summary.newOrders, tone: "bg-[#F5B01B]", href: "/admin/pedidos?orderStatus=CONFIRMED&fulfillmentStatus=UNFULFILLED" },
    { label: "Pagos pendientes", value: summary.pendingPayments, tone: "bg-[#F48116]", href: "/admin/pagos" },
    { label: "Pagos para revisión", value: summary.reviewPayments, tone: "bg-[#C43D22] text-[#FFF7EF]", href: "/admin/pagos?status=REVIEW_REQUIRED" },
    {
      label: "Listos para preparar",
      value: summary.paidAwaitingPreparation,
      tone: "bg-[#5C7148] text-[#FFF7EF]",
      href: "/admin/pedidos?paymentStatus=PAID&fulfillmentStatus=UNFULFILLED",
    },
    {
      label: "Pedidos en preparación",
      value: summary.preparingOrders,
      tone: "bg-[#1F4B4B] text-[#FFF7EF]",
      href: "/admin/pedidos?fulfillmentStatus=PREPARING",
    },
    {
      label: "Productos con poco inventario",
      value: summary.lowInventoryProducts,
      tone: "bg-[#A94B2F] text-[#FFF7EF]",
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
      name: "Agente de plataforma",
      purpose: "Supervisará web, integraciones, despliegues e incidencias técnicas.",
      status: "Telemetría pendiente",
      detail: "Todavía no hay un monitor técnico ni un registro de tareas conectado a esta vista.",
      signal: "Sin monitor conectado",
      icon: CloudCog,
      tone: "pending",
    },
  ];

  return (
    <section className="pb-12">
      <div className="relative overflow-hidden border-2 border-[#2E2018] bg-[#20150F] text-[#FFF7EF] shadow-[8px_8px_0_rgba(46,32,24,0.14)]">
        <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[radial-gradient(circle_at_center,rgba(244,129,22,0.18),transparent_66%)] lg:block" />
        <div className="relative grid items-center lg:grid-cols-[1.35fr_0.65fr]">
          <div className="px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 bg-[#DAB084] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#2E2018]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Administración inteligente
              </span>
              <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">
                <span className={`size-2 rounded-full ${unavailable ? "bg-[#D45A42]" : "bg-[#59B66B]"}`} />
                {unavailable ? "Datos no disponibles" : "Datos operativos conectados"}
              </span>
            </div>

            <p className="mt-7 font-brand text-2xl text-[#DAB084]">Kaffe Guatilla</p>
            <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Centro operativo
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#FFF7EF]/72 sm:text-lg">
              La oficina digital para ver qué necesita la empresa, qué áreas están listas para recibir agentes y dónde hace falta intervenir.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/admin/pedidos"
                className="inline-flex items-center gap-2 bg-[#F5B01B] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#2E2018] no-underline transition-transform hover:-translate-y-0.5"
              >
                Ver trabajo operativo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/72">
                <Radio className="size-4" aria-hidden="true" />
                6 áreas supervisadas
              </span>
            </div>
          </div>

          <div className="relative flex min-h-[250px] items-center justify-center border-t border-white/15 px-8 py-7 lg:min-h-full lg:border-l lg:border-t-0">
            <div className="absolute size-56 rounded-full border border-[#F5B01B]/25 sm:size-64" />
            <div className="absolute size-44 rounded-full border border-[#59B66B]/20 sm:size-52" />
            <Image
              src="/guatilla-emblem.webp"
              alt="Emblema principal multicolor de Guatilla"
              width={270}
              height={270}
              priority
              className="relative size-52 object-contain drop-shadow-[0_18px_38px_rgba(0,0,0,0.36)] sm:size-60"
            />
          </div>
        </div>
      </div>

      {unavailable && (
        <p role="alert" className="mt-6 border-2 border-[#2E2018] bg-[#A94B2F] p-4 text-sm text-[#FFF7EF]">
          No se pudo consultar Cloud SQL. Los indicadores muestran “—” para no presentar ceros como si fueran datos reales.
        </p>
      )}

      <div className="mt-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#A94B2F]">
            Empresa ahora
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Señales operativas
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#4A382C]/70">
          Valores calculados en el servidor a partir de los datos administrativos disponibles.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Link href={metric.href} key={metric.label} className={`group border-2 border-[#2E2018] p-5 no-underline transition-transform hover:-translate-y-1 ${metric.tone}`}>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
              {metric.label}
            </p>
            <div className="mt-5 flex items-end justify-between gap-4">
              <p className="font-heading text-5xl font-extrabold">{unavailable ? "—" : metric.value}</p>
              <ArrowRight className="mb-2 size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </div>
            {metric.note && <p className="mt-2 text-xs opacity-75">{metric.note}</p>}
          </Link>
        ))}
      </div>

      <div className="mt-14 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#1F6A64]">
            Oficinas digitales
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
            Áreas de los agentes
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#4A382C]/70">
          “Trabajo detectado” significa que existen datos que requieren atención; no afirma que un agente ya los haya ejecutado.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agentAreas.map((area) => {
          const tone = AGENT_TONES[area.tone];
          const Icon = area.icon;
          return (
            <article key={area.name} className={`flex min-h-[270px] flex-col border-2 border-[#2E2018] p-5 ${tone.card}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center border-2 border-[#2E2018] bg-[#FFF7EF]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className={`inline-flex items-center gap-2 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] ${tone.badge}`}>
                  <span className={`size-2 rounded-full ${tone.dot}`} />
                  {area.status}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-2xl font-extrabold">{area.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#3E3027]/75">{area.purpose}</p>
              <p className="mt-4 border-l-2 border-[#2E2018] pl-3 text-sm font-semibold leading-5">
                {area.detail}
              </p>

              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.11em] text-[#4A382C]/60">
                  Señal · {area.signal}
                </p>
                {area.href && (
                  <Link
                    href={area.href}
                    aria-label={`Abrir ${area.name}`}
                    className="inline-flex size-10 shrink-0 items-center justify-center border-2 border-[#2E2018] bg-[#FFF7EF] text-[#2E2018] transition-transform hover:-translate-y-0.5"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-14 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="border-2 border-[#2E2018] bg-[#FFF8F0] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center bg-[#1F4B4B] text-white">
              <ClipboardCheck className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1F6A64]">
                Registro de actividad
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">La cámara de la oficina</h2>
            </div>
          </div>

          <div className="mt-7 border-2 border-dashed border-[#8D7563] bg-[#F3E9DF] p-6 sm:p-8">
            <p className="font-heading text-xl font-bold">Aún no hay un historial unificado de agentes.</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4A382C]/75">
              Esta zona mostrará cada orden recibida, la herramienta utilizada, el resultado, la duración y cualquier aprobación necesaria. Hasta conectar ese registro, permanecerá explícitamente vacía para no inventar actividad.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Orden", "Agente", "Herramienta", "Resultado", "Evidencia"].map((item) => (
                <span key={item} className="border border-[#8D7563]/45 bg-[#FFF8F0] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[#5A4638]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="border-2 border-[#2E2018] bg-[#1F4B4B] p-6 text-[#FFF7EF] sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center bg-[#F5B01B] text-[#2E2018]">
              <MessageSquareText className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#DAB084]">
                Cómo funciona
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold">De la orden al resultado</h2>
            </div>
          </div>

          <ol className="mt-7 space-y-3">
            {[
              { icon: Headphones, label: "1. Entrada", text: "ChatGPT, conversación de voz o una alerta programada." },
              { icon: Sparkles, label: "2. Coordinación", text: "El agente interpreta la orden y define el trabajo necesario." },
              { icon: ShieldCheck, label: "3. Herramientas", text: "Usa únicamente sistemas y permisos autorizados para esa tarea." },
              { icon: ClipboardCheck, label: "4. Evidencia", text: "El resultado y sus comprobaciones se registran en el portal." },
            ].map((step) => {
              const StepIcon = step.icon;
              return (
                <li key={step.label} className="flex gap-4 border border-white/15 bg-black/10 p-4">
                  <StepIcon className="mt-0.5 size-5 shrink-0 text-[#F5B01B]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#DAB084]">{step.label}</p>
                    <p className="mt-1 text-sm leading-5 text-white/72">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </section>
  );
}
