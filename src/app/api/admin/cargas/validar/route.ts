import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COMPANY_LABELS,
  AdminImportValidationError,
  getAdminImportArea,
  isAdminCompanySlug,
  MAX_ADMIN_IMPORT_BYTES,
  MAX_ADMIN_IMPORT_PREVIEW_ROWS,
  parseAdminImportFile,
} from "@/lib/adminDataImport";
import { requireAdminMutation } from "@/lib/requireAdmin";
import type {
  AdminImportErrorResponse,
  AdminImportPreview,
} from "@/types/adminDataImport";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const unauthorized = requireAdminMutation(request);
  if (unauthorized) return unauthorized;

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_ADMIN_IMPORT_BYTES + 100_000) {
    return errorResponse("El archivo supera el límite permitido.", 413, [
      {
        code: "FILE_TOO_LARGE",
        message: "El tamaño máximo por prueba es 2 MB.",
      },
    ]);
  }

  try {
    const formData = await request.formData();
    const mode = formData.get("mode");
    const companyValue = formData.get("company");
    const areaValue = formData.get("area");
    const acknowledged = formData.get("acknowledged");
    const uploaded = formData.get("file");

    if (mode !== "TEST" || acknowledged !== "true") {
      return errorResponse("Confirma el modo de prueba antes de analizar el archivo.", 400);
    }
    if (typeof companyValue !== "string" || !isAdminCompanySlug(companyValue)) {
      return errorResponse("Selecciona una empresa válida.", 400);
    }
    if (typeof areaValue !== "string") {
      return errorResponse("Selecciona un área válida.", 400);
    }
    const area = getAdminImportArea(companyValue, areaValue);
    if (!area) {
      return errorResponse("El área no pertenece a la empresa seleccionada.", 400);
    }
    if (!(uploaded instanceof File)) {
      return errorResponse("Selecciona un archivo CSV o JSON.", 400);
    }
    if (uploaded.size === 0) {
      return errorResponse("El archivo está vacío.", 400);
    }
    if (uploaded.size > MAX_ADMIN_IMPORT_BYTES) {
      return errorResponse("El archivo supera el límite permitido.", 413, [
        {
          code: "FILE_TOO_LARGE",
          message: "El tamaño máximo por prueba es 2 MB.",
        },
      ]);
    }

    const content = await uploaded.text();
    const parsed = parseAdminImportFile(uploaded.name, content);
    const fingerprint = createHash("sha256")
      .update(companyValue)
      .update("\0")
      .update(areaValue)
      .update("\0")
      .update(content)
      .digest("hex")
      .slice(0, 16);

    const preview: AdminImportPreview = {
      mode: "TEST",
      fingerprint,
      company: companyValue,
      companyLabel: ADMIN_COMPANY_LABELS[companyValue],
      area: area.value,
      areaLabel: area.label,
      fileName: uploaded.name,
      format: parsed.format,
      fileSizeBytes: uploaded.size,
      totalRows: parsed.rows.length,
      previewRows: Math.min(parsed.rows.length, MAX_ADMIN_IMPORT_PREVIEW_ROWS),
      columns: parsed.columns,
      duplicateRows: parsed.duplicateRows,
      blankRowsRemoved: parsed.blankRowsRemoved,
      warnings: parsed.warnings,
      rows: parsed.rows.slice(0, MAX_ADMIN_IMPORT_PREVIEW_ROWS),
    };

    return NextResponse.json(preview, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof AdminImportValidationError) {
      return errorResponse(error.message, 400, error.issues);
    }
    return errorResponse("No se pudo analizar el archivo.", 500);
  }
}

function errorResponse(
  error: string,
  status: number,
  issues?: AdminImportErrorResponse["issues"],
) {
  return NextResponse.json(
    { error, ...(issues ? { issues } : {}) } satisfies AdminImportErrorResponse,
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
