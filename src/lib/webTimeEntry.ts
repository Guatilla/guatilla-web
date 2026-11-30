const WORK_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function webWorkDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Oslo" }).format(new Date());
}

export function readWebTimeEntry(data: FormData, latestDate = webWorkDate()) {
  const field = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const id = field("id");
  const date = field("fecha");
  const type = field("tipo");
  const task = field("tarea");
  const person = field("responsable");
  const time = field("minutos");
  const reference = field("enlace");
  if (!WORK_ID.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < "2000-01-01" || date > latestDate ||
      (type !== "programacion" && type !== "diseno") || !task || task.length > 180 ||
      !person || person.length > 80 || !/^\d{1,4}$/.test(time) || Number(time) < 1 || Number(time) > 1440) {
    return null;
  }
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(+parsedDate) || parsedDate.toISOString().slice(0, 10) !== date) return null;
  if (reference) {
    if (reference.length > 500) return null;
    try {
      const url = new URL(reference);
      if (url.protocol !== "https:" || url.username || url.password) return null;
    } catch {
      return null;
    }
  }
  return { id, date, type, task, person, minutes: Number(time), reference: reference || null };
}
