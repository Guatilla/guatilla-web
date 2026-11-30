import { randomUUID } from "node:crypto";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminTextileBand from "@/components/admin/AdminTextileBand";
import { requireAdminPage } from "@/lib/adminPageAuth";
import { getPrisma } from "@/lib/prisma";
import { readWebTimeEntry, webWorkDate } from "@/lib/webTimeEntry";

export const metadata = { title: "Guatilla Web | Registro de tiempo", robots: { index: false, follow: false } };

const href = "/admin/empresas/guatilla-as/web";
const field = "mt-1 w-full border border-[#A4ABA8] bg-white px-3 py-2 text-[#172E38]";
type Entry = { id: string; fecha: string; tipo: "programacion" | "diseno"; tarea: string; responsable: string; minutos: number; enlace: string | null };
const labels = { programacion: "Programación", diseno: "Diseño" };

async function webTimeDatabase() {
  const db = await getPrisma();
  const [status] = await db.$queryRaw<{ connected: boolean; ready: boolean }[]>`
    SELECT current_database() = 'kaffe_guatilla' AND current_user = 'kaffe_app' AS connected,
           EXISTS (SELECT 1 FROM pg_catalog.pg_class AS c JOIN pg_catalog.pg_namespace AS n ON n.oid = c.relnamespace
                   WHERE n.nspname = 'web_ops' AND c.relname = 'registro_tiempo' AND c.relkind = 'r') AS ready
  `;
  return { db, connected: status?.connected === true, ready: status?.ready === true };
}

async function saveTime(data: FormData) {
  "use server";
  await requireAdminPage();
  const entry = readWebTimeEntry(data);
  if (!entry) redirect(`${href}?resultado=campos`);

  let result = "guardado";
  try {
    const { db, connected, ready } = await webTimeDatabase();
    if (!connected || !ready) throw new Error("La bitácora no está habilitada para este servidor.");
    const inserted = await db.$executeRaw`
      INSERT INTO web_ops.registro_tiempo (id, fecha, tipo, tarea, responsable, minutos, enlace)
      VALUES (${entry.id}::uuid, ${entry.date}::date, ${entry.type}, ${entry.task}, ${entry.person}, ${entry.minutes}, ${entry.reference})
      ON CONFLICT (id) DO NOTHING
    `;
    if (!inserted) {
      const same = await db.$queryRaw<{ id: string }[]>`
        SELECT id::text FROM web_ops.registro_tiempo
        WHERE id = ${entry.id}::uuid AND fecha = ${entry.date}::date AND tipo = ${entry.type}
          AND tarea = ${entry.task} AND responsable = ${entry.person} AND minutos = ${entry.minutes}
          AND enlace IS NOT DISTINCT FROM ${entry.reference}::text
      `;
      if (!same.length) result = "repetido";
    }
  } catch {
    redirect(`${href}?resultado=fallo`);
  }
  redirect(`${href}?resultado=${result}`);
}

export default async function WebTimePage({ searchParams }: { searchParams: Promise<{ resultado?: string }> }) {
  await requireAdminPage();
  const result = (await searchParams).resultado;
  const now = webWorkDate();
  let rows: Entry[] = [];
  let available = false;
  let connected = false;
  try {
    const target = await webTimeDatabase();
    connected = target.connected;
    if (connected && target.ready) {
      rows = await target.db.$queryRaw<Entry[]>`
        SELECT id::text, fecha::text, tipo, tarea, responsable, minutos, enlace
        FROM web_ops.registro_tiempo ORDER BY fecha DESC, registrado_en DESC, id DESC LIMIT 30
      `;
      available = true;
    }
  } catch {
    // Keep the form disabled if the data resource or its permissions are unavailable.
  }

  return (
    <section className="mx-auto max-w-5xl space-y-7 pb-8 text-[#172E38]" aria-labelledby="web-time-title">
      <header className="relative overflow-hidden bg-[#102E3A] px-6 py-8 text-white sm:px-10">
        <Link href="/admin/empresas/guatilla-as" className="text-sm font-semibold text-[#F1DBAC] underline">Volver a Guatilla AS</Link>
        <h1 id="web-time-title" className="mt-4 font-heading text-4xl font-extrabold">Guatilla Web</h1>
        <p className="mt-2">Registro de tiempo de programación y diseño</p>
        <AdminTextileBand className="absolute inset-x-0 bottom-0 h-2" />
      </header>

      {result === "guardado" && <p role="status" className="border-l-4 border-[#567261] bg-[#E6EEE8] p-3">Tiempo guardado.</p>}
      {result === "campos" && <p role="alert" className="border-l-4 border-[#A55631] bg-[#F3E8DE] p-3">Revisa la fecha, el tiempo y los datos del trabajo.</p>}
      {result === "fallo" && <p role="alert" className="border-l-4 border-[#A55631] bg-[#F3E8DE] p-3">El registro no se pudo guardar. Puedes volver a intentarlo.</p>}
      {result === "repetido" && <p role="alert" className="border-l-4 border-[#A55631] bg-[#F3E8DE] p-3">Ese formulario ya se utilizó. Usa el formulario actual para guardar otro trabajo.</p>}

      <section className="border border-[#C8C1B5] bg-white p-6">
        <h2 className="font-heading text-2xl font-bold">Registrar trabajo</h2>
        {!available && <p role="status" className="mt-3">{connected
          ? "La conexión de Guatilla Web está verificada. El registro está pendiente de habilitación."
          : "La base de Guatilla Web aún no está disponible para este registro."}</p>}
        <form action={saveTime} className="mt-4">
          <input type="hidden" name="id" value={randomUUID()} />
          <fieldset disabled={!available} className="grid gap-4 disabled:opacity-65 sm:grid-cols-2">
            <label>Fecha<input className={field} name="fecha" type="date" defaultValue={now} max={now} min="2000-01-01" required /></label>
            <label>Tipo<select className={field} name="tipo"><option value="programacion">Programación</option><option value="diseno">Diseño</option></select></label>
            <label>Trabajo realizado<input className={field} name="tarea" maxLength={180} required /></label>
            <label>Responsable indicado<input className={field} name="responsable" maxLength={80} required /></label>
            <label>Minutos trabajados<input className={field} name="minutos" type="number" min="1" max="1440" step="1" required /></label>
            <label>Enlace de respaldo (opcional)<input className={field} name="enlace" type="url" maxLength={500} /></label>
            <button type="submit" className="w-fit bg-[#173946] px-5 py-2 font-semibold text-white">Guardar tiempo</button>
          </fieldset>
        </form>
      </section>

      {available && (
        <section className="border border-[#C8C1B5] bg-white p-6">
          <h2 className="font-heading text-2xl font-bold">Últimos registros</h2>
          {rows.length === 0 ? <p className="mt-3">Todavía no hay horas registradas.</p> : (
            <ul className="mt-3 divide-y divide-[#DED8CC]">
              {rows.map((row) => (
                <li key={row.id} className="py-3">
                  <p className="font-semibold">{row.tarea}</p>
                  <p><time dateTime={row.fecha}>{row.fecha.split("-").reverse().join("/")}</time> · {labels[row.tipo]} · {row.minutos} min · {row.responsable}</p>
                  {row.enlace && <a href={row.enlace} className="text-sm underline" rel="noreferrer">Ver respaldo</a>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </section>
  );
}
