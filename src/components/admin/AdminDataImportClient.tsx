"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSearch,
  RotateCcw,
  ShieldCheck,
  Upload,
} from "lucide-react";
import {
  ADMIN_IMPORT_AREAS,
  MAX_ADMIN_IMPORT_BYTES,
} from "@/lib/adminDataImport";
import type {
  AdminCompanySlug,
  AdminImportErrorResponse,
  AdminImportPreview,
} from "@/types/adminDataImport";

type Message = { kind: "error" | "info"; text: string } | null;

export default function AdminDataImportClient() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [company, setCompany] = useState<AdminCompanySlug>("guatilla-as");
  const [area, setArea] = useState(ADMIN_IMPORT_AREAS["guatilla-as"][0].value);
  const [file, setFile] = useState<File | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [issues, setIssues] = useState<string[]>([]);
  const [preview, setPreview] = useState<AdminImportPreview | null>(null);

  const availableAreas = useMemo(() => ADMIN_IMPORT_AREAS[company], [company]);

  function changeCompany(value: AdminCompanySlug) {
    setCompany(value);
    setArea(ADMIN_IMPORT_AREAS[value][0].value);
    clearResult();
  }

  function chooseFile(selected: File | null) {
    setFile(selected);
    clearResult();
    if (!selected) return;
    if (selected.size > MAX_ADMIN_IMPORT_BYTES) {
      setMessage({ kind: "error", text: "El archivo supera el límite de 2 MB." });
    }
  }

  async function validate(event: React.FormEvent) {
    event.preventDefault();
    if (!file || !acknowledged) return;

    setBusy(true);
    setMessage({ kind: "info", text: "Analizando el archivo sin guardarlo…" });
    setIssues([]);
    setPreview(null);

    const body = new FormData();
    body.set("mode", "TEST");
    body.set("company", company);
    body.set("area", area);
    body.set("acknowledged", "true");
    body.set("file", file);

    try {
      const response = await fetch("/api/admin/cargas/validar", {
        method: "POST",
        body,
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = (await response.json()) as AdminImportPreview | AdminImportErrorResponse;
      if (!response.ok || "error" in data) {
        const errorData = data as AdminImportErrorResponse;
        setMessage({ kind: "error", text: errorData.error || "No se pudo analizar el archivo." });
        setIssues(errorData.issues?.map((issue) => issue.message) ?? []);
        return;
      }
      setPreview(data as AdminImportPreview);
      setMessage(null);
    } catch {
      setMessage({ kind: "error", text: "No se pudo comunicar con el servidor." });
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setFile(null);
    setAcknowledged(false);
    clearResult();
    if (inputRef.current) inputRef.current.value = "";
  }

  function clearResult() {
    setMessage(null);
    setIssues([]);
    setPreview(null);
  }

  function downloadReport() {
    if (!preview) return;
    const report = {
      generatedAt: new Date().toISOString(),
      note: "Reporte de validación. El archivo fuente no fue guardado ni importado.",
      ...preview,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `validacion-${preview.company}-${preview.area}-${preview.fingerprint}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <form onSubmit={validate} className="relative overflow-hidden border border-[#BCC2C1] bg-white p-6 shadow-[0_10px_30px_rgba(13,42,53,0.05)] sm:p-8">
        <div className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(90deg,#0D2A35_0_18px,#E8E2D6_18px_28px,#B94D30_28px_34px,#D4A53A_34px_40px)]" />
        <div className="mt-2 grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#38505A]">Empresa</span>
            <select
              value={company}
              onChange={(event) => changeCompany(event.target.value as AdminCompanySlug)}
              className="w-full border border-[#7D8584] bg-[#FAF8F3] px-4 py-3 text-sm text-[#173946]"
            >
              <option value="guatilla-as">Guatilla AS · Noruega</option>
              <option value="cace-lg">CACE L&G S.A.S. · Colombia</option>
            </select>
          </label>

          <label className="space-y-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-[#38505A]">Área o proyecto</span>
            <select
              value={area}
              onChange={(event) => { setArea(event.target.value); clearResult(); }}
              className="w-full border border-[#7D8584] bg-[#FAF8F3] px-4 py-3 text-sm text-[#173946]"
            >
              {availableAreas.map((candidate) => (
                <option key={candidate.value} value={candidate.value}>{candidate.label}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="mt-6 block border border-dashed border-[#7F8A8A] bg-[#F7F4EE] p-6 text-center sm:p-8">
          <Upload className="mx-auto size-8 text-[#315E62]" aria-hidden="true" />
          <span className="mt-3 block font-heading text-xl font-bold text-[#173946]">Selecciona un archivo de prueba</span>
          <span className="mt-2 block text-sm text-[#5B686C]">CSV o JSON · máximo 2 MB · hasta 1.000 registros</span>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.json,text/csv,application/json"
            required
            onChange={(event) => chooseFile(event.target.files?.[0] ?? null)}
            className="mx-auto mt-5 block max-w-full text-sm file:mr-4 file:border-0 file:bg-[#173946] file:px-4 file:py-3 file:font-mono file:text-[10px] file:font-bold file:uppercase file:tracking-[0.1em] file:text-white"
          />
        </label>

        {file && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-[#D2CEC5] bg-[#FAF8F3] px-4 py-3 text-sm">
            <span className="font-semibold text-[#263F48]">{file.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#657176]">{formatBytes(file.size)}</span>
          </div>
        )}

        <label className="mt-6 flex items-start gap-3 border-l-4 border-[#D4A53A] bg-[#F7EED9] p-4 text-sm leading-6 text-[#5B4424]">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(event) => { setAcknowledged(event.target.checked); clearResult(); }}
            className="mt-1 size-4 shrink-0 accent-[#173946]"
          />
          <span>Confirmo que esta carga se analizará en modo prueba. El archivo no se guardará ni modificará Cloud SQL.</span>
        </label>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={reset} className="inline-flex items-center justify-center gap-2 border border-[#7F8988] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#31474F]">
            <RotateCcw className="size-4" aria-hidden="true" />
            Limpiar
          </button>
          <button
            type="submit"
            disabled={!file || !acknowledged || busy || (file?.size ?? 0) > MAX_ADMIN_IMPORT_BYTES}
            className="inline-flex items-center justify-center gap-2 bg-[#173946] px-6 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileSearch className="size-4" aria-hidden="true" />
            {busy ? "Analizando…" : "Analizar sin guardar"}
          </button>
        </div>
      </form>

      {message && (
        <div className={`border-l-4 p-5 ${message.kind === "error" ? "border-[#B94D30] bg-[#EFE2DA] text-[#633522]" : "border-[#315E62] bg-[#E7ECEB] text-[#31483B]"}`} role="status">
          <p className="font-semibold">{message.text}</p>
          {issues.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{issues.map((issue) => <li key={issue}>{issue}</li>)}</ul>}
        </div>
      )}

      {preview && <ImportPreview preview={preview} onDownload={downloadReport} />}
    </div>
  );
}

function ImportPreview({ preview, onDownload }: { preview: AdminImportPreview; onDownload: () => void }) {
  return (
    <section className="overflow-hidden border border-[#BCC2C1] bg-white">
      <div className="flex flex-col gap-4 bg-[#173946] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#D9C198]">Validación completada · sin escritura</p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold">Archivo listo para revisión</h2>
        </div>
        <button type="button" onClick={onDownload} className="inline-flex items-center justify-center gap-2 border border-white/35 px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.1em] hover:bg-white/10">
          <Download className="size-4" aria-hidden="true" />
          Descargar reporte
        </button>
      </div>

      <div className="grid gap-px bg-[#D6D2C9] sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Empresa" value={preview.companyLabel} />
        <Metric label="Área" value={preview.areaLabel} />
        <Metric label="Registros" value={String(preview.totalRows)} />
        <Metric label="Huella" value={preview.fingerprint} mono />
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-3 border-l-4 border-[#567261] bg-[#E8ECE8] p-4 text-[#31483B]">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">El formato básico es válido.</p>
            <p className="mt-1 text-sm leading-6">Se muestran {preview.previewRows} de {preview.totalRows} registros. El archivo fuente fue descartado después del análisis.</p>
          </div>
        </div>

        {preview.warnings.length > 0 && (
          <div className="mt-4 flex items-start gap-3 border-l-4 border-[#B8793B] bg-[#F1E2D8] p-4 text-[#5E3827]">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Advertencias para revisar</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{preview.warnings.map((warning) => <li key={`${warning.code}-${warning.message}`}>{warning.message}</li>)}</ul>
            </div>
          </div>
        )}

        <div className="mt-6 overflow-x-auto border border-[#D2CEC5]">
          <table className="min-w-full border-collapse text-left text-xs">
            <thead className="bg-[#F0E9DD] text-[#263F48]">
              <tr>{preview.columns.map((column) => <th key={column} className="whitespace-nowrap border-b border-r border-[#D2CEC5] px-3 py-3 font-mono text-[9px] uppercase tracking-[0.08em] last:border-r-0">{column}</th>)}</tr>
            </thead>
            <tbody>
              {preview.rows.map((row, rowIndex) => (
                <tr key={`${preview.fingerprint}-${rowIndex}`} className="even:bg-[#FAF8F3]">
                  {preview.columns.map((column) => <td key={column} className="max-w-[280px] truncate border-b border-r border-[#E4E0D8] px-3 py-3 last:border-r-0" title={row[column]}>{row[column] || <span className="text-[#9A9D99]">vacío</span>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-start gap-3 text-sm leading-6 text-[#526168]">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#315E62]" aria-hidden="true" />
          <p>El siguiente paso se habilitará después de definir el destino exacto de estos campos y una reversión comprobable. Esta pantalla nunca importa automáticamente.</p>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return <div className="bg-white p-5"><p className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#6A7476]">{label}</p><p className={`mt-2 font-bold text-[#173946] ${mono ? "font-mono text-xs" : "font-heading text-lg"}`}>{value}</p></div>;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
