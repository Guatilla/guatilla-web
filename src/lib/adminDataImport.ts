import type {
  AdminCompanySlug,
  AdminImportFormat,
  AdminImportIssue,
} from "../types/adminDataImport.ts";

export const MAX_ADMIN_IMPORT_BYTES = 2 * 1024 * 1024;
export const MAX_ADMIN_IMPORT_ROWS = 1_000;
export const MAX_ADMIN_IMPORT_COLUMNS = 100;
export const MAX_ADMIN_IMPORT_PREVIEW_ROWS = 20;
export const MAX_ADMIN_IMPORT_CELL_LENGTH = 20_000;

export const ADMIN_IMPORT_AREAS: Record<
  AdminCompanySlug,
  readonly { value: string; label: string }[]
> = {
  "guatilla-as": [
    { value: "administracion", label: "Administración" },
    { value: "importacion", label: "Importación" },
    { value: "comercializacion", label: "Comercialización" },
    { value: "tostaduria", label: "Tostaduría" },
  ],
  "cace-lg": [
    { value: "administracion", label: "Administración" },
    { value: "trilladora", label: "Trilladora" },
    { value: "comercializacion", label: "Comercialización" },
    { value: "exportaciones", label: "Exportaciones" },
  ],
};

export const ADMIN_COMPANY_LABELS: Record<AdminCompanySlug, string> = {
  "guatilla-as": "Guatilla AS",
  "cace-lg": "CACE L&G S.A.S.",
};

export class AdminImportValidationError extends Error {
  readonly issues: AdminImportIssue[];

  constructor(message: string, issues: AdminImportIssue[]) {
    super(message);
    this.name = "AdminImportValidationError";
    this.issues = issues;
  }
}

type ParsedImport = {
  format: AdminImportFormat;
  columns: string[];
  rows: Record<string, string>[];
  duplicateRows: number;
  blankRowsRemoved: number;
  warnings: AdminImportIssue[];
};

export function isAdminCompanySlug(value: string): value is AdminCompanySlug {
  return value === "guatilla-as" || value === "cace-lg";
}

export function getAdminImportArea(company: AdminCompanySlug, area: string) {
  return ADMIN_IMPORT_AREAS[company].find((candidate) => candidate.value === area);
}

export function parseAdminImportFile(fileName: string, content: string): ParsedImport {
  const normalizedName = fileName.trim().toLowerCase();
  if (normalizedName.endsWith(".csv")) return parseCsvImport(content);
  if (normalizedName.endsWith(".json")) return parseJsonImport(content);

  throw new AdminImportValidationError("Tipo de archivo no admitido.", [
    {
      code: "UNSUPPORTED_FILE_TYPE",
      message: "Usa un archivo con extensión .csv o .json.",
    },
  ]);
}

function parseCsvImport(content: string): ParsedImport {
  const matrix = parseCsvMatrix(stripBom(content));
  const blankRowsRemoved = removeBlankRows(matrix);

  if (matrix.length < 2) {
    throw new AdminImportValidationError("El CSV no contiene datos.", [
      {
        code: "CSV_WITHOUT_DATA",
        message: "Incluye una fila de encabezados y al menos una fila de datos.",
      },
    ]);
  }

  const columns = validateColumns(matrix[0]);
  const warnings: AdminImportIssue[] = [];
  const rows = matrix.slice(1).map((cells, index) => {
    if (cells.length > columns.length) {
      throw new AdminImportValidationError("El CSV contiene filas desalineadas.", [
        {
          code: "CSV_EXTRA_CELLS",
          message: `La fila ${index + 2} tiene ${cells.length} celdas y el encabezado tiene ${columns.length}.`,
        },
      ]);
    }
    if (cells.length < columns.length) {
      warnings.push({
        code: "CSV_MISSING_CELLS",
        message: `La fila ${index + 2} tiene celdas vacías al final.`,
      });
    }
    return Object.fromEntries(
      columns.map((column, columnIndex) => [
        column,
        normalizeCell(cells[columnIndex] ?? "", index + 2, column),
      ]),
    );
  });

  validateRowCount(rows.length);
  const duplicateRows = countDuplicateRows(rows, columns);
  if (duplicateRows > 0) {
    warnings.push({
      code: "DUPLICATE_ROWS",
      message: `${duplicateRows} fila(s) repiten exactamente los mismos valores.`,
    });
  }

  return {
    format: "CSV",
    columns,
    rows,
    duplicateRows,
    blankRowsRemoved,
    warnings: deduplicateIssues(warnings),
  };
}

function parseJsonImport(content: string): ParsedImport {
  let value: unknown;
  try {
    value = JSON.parse(stripBom(content));
  } catch {
    throw new AdminImportValidationError("El JSON no se puede leer.", [
      { code: "INVALID_JSON", message: "Corrige la sintaxis del archivo JSON." },
    ]);
  }

  if (!Array.isArray(value) || value.length === 0) {
    throw new AdminImportValidationError("El JSON no contiene registros.", [
      {
        code: "JSON_ARRAY_REQUIRED",
        message: "El nivel principal debe ser una lista no vacía de objetos.",
      },
    ]);
  }

  validateRowCount(value.length);
  const records = value.map((item, index) => {
    if (!isPlainObject(item)) {
      throw new AdminImportValidationError("El JSON contiene registros inválidos.", [
        {
          code: "JSON_OBJECT_REQUIRED",
          message: `El registro ${index + 1} debe ser un objeto con campos y valores.`,
        },
      ]);
    }
    return item;
  });

  const columns = validateColumns(
    Array.from(new Set(records.flatMap((record) => Object.keys(record)))),
  );
  const warnings: AdminImportIssue[] = [];
  const rows = records.map((record, index) =>
    Object.fromEntries(
      columns.map((column) => {
        if (!(column in record)) {
          warnings.push({
            code: "JSON_MISSING_FIELD",
            message: `Hay registros sin el campo “${column}”.`,
          });
        }
        return [column, normalizeJsonCell(record[column], index + 1, column)];
      }),
    ),
  );
  const duplicateRows = countDuplicateRows(rows, columns);
  if (duplicateRows > 0) {
    warnings.push({
      code: "DUPLICATE_ROWS",
      message: `${duplicateRows} registro(s) repiten exactamente los mismos valores.`,
    });
  }

  return {
    format: "JSON",
    columns,
    rows,
    duplicateRows,
    blankRowsRemoved: 0,
    warnings: deduplicateIssues(warnings),
  };
}

function parseCsvMatrix(content: string): string[][] {
  if (content.includes("\0")) {
    throw new AdminImportValidationError("El CSV contiene datos binarios.", [
      { code: "BINARY_CONTENT", message: "Guarda el archivo como CSV de texto UTF-8." },
    ]);
  }

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];

    if (quoted) {
      if (character === '"') {
        if (content[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += character;
      }
      continue;
    }

    if (character === '"' && cell.length === 0) {
      quoted = true;
    } else if (character === ",") {
      row.push(cell);
      cell = "";
    } else if (character === "\n" || character === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      if (character === "\r" && content[index + 1] === "\n") index += 1;
    } else {
      cell += character;
    }
  }

  if (quoted) {
    throw new AdminImportValidationError("El CSV contiene una comilla sin cerrar.", [
      { code: "UNCLOSED_QUOTE", message: "Revisa el formato de las celdas entre comillas." },
    ]);
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function validateColumns(rawColumns: string[]): string[] {
  const columns = rawColumns.map((column) => column.trim());
  const issues: AdminImportIssue[] = [];

  if (columns.length === 0) {
    issues.push({ code: "NO_COLUMNS", message: "No se encontraron columnas." });
  }
  if (columns.length > MAX_ADMIN_IMPORT_COLUMNS) {
    issues.push({
      code: "TOO_MANY_COLUMNS",
      message: `El archivo supera el máximo de ${MAX_ADMIN_IMPORT_COLUMNS} columnas.`,
    });
  }
  columns.forEach((column, index) => {
    if (!column) {
      issues.push({
        code: "EMPTY_COLUMN",
        message: `La columna ${index + 1} no tiene nombre.`,
      });
    }
    if (column.length > 120) {
      issues.push({
        code: "COLUMN_NAME_TOO_LONG",
        message: `El encabezado “${column.slice(0, 30)}…” supera 120 caracteres.`,
      });
    }
  });

  const normalized = columns.map((column) => column.toLocaleLowerCase("es"));
  const duplicated = normalized.filter((column, index) => normalized.indexOf(column) !== index);
  if (duplicated.length > 0) {
    issues.push({
      code: "DUPLICATE_COLUMNS",
      message: `Hay encabezados repetidos: ${Array.from(new Set(duplicated)).join(", ")}.`,
    });
  }

  if (issues.length > 0) {
    throw new AdminImportValidationError("Los encabezados no son válidos.", issues);
  }
  return columns;
}

function validateRowCount(rowCount: number) {
  if (rowCount > MAX_ADMIN_IMPORT_ROWS) {
    throw new AdminImportValidationError("El archivo contiene demasiados registros.", [
      {
        code: "TOO_MANY_ROWS",
        message: `El máximo por prueba es ${MAX_ADMIN_IMPORT_ROWS} filas. Divide el archivo en lotes más pequeños.`,
      },
    ]);
  }
}

function normalizeJsonCell(value: unknown, rowNumber: number, column: string): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return normalizeCell(value, rowNumber, column);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return normalizeCell(JSON.stringify(value), rowNumber, column);
}

function normalizeCell(value: string, rowNumber: number, column: string): string {
  const normalized = value.trim();
  if (normalized.length > MAX_ADMIN_IMPORT_CELL_LENGTH) {
    throw new AdminImportValidationError("El archivo contiene una celda demasiado extensa.", [
      {
        code: "CELL_TOO_LONG",
        message: `La fila ${rowNumber}, columna “${column}”, supera ${MAX_ADMIN_IMPORT_CELL_LENGTH} caracteres.`,
      },
    ]);
  }
  return normalized;
}

function removeBlankRows(matrix: string[][]): number {
  let removed = 0;
  for (let index = matrix.length - 1; index >= 0; index -= 1) {
    if (matrix[index].every((cell) => cell.trim() === "")) {
      matrix.splice(index, 1);
      removed += 1;
    }
  }
  return removed;
}

function countDuplicateRows(rows: Record<string, string>[], columns: string[]): number {
  const seen = new Set<string>();
  let duplicates = 0;
  for (const row of rows) {
    const signature = JSON.stringify(columns.map((column) => row[column]));
    if (seen.has(signature)) duplicates += 1;
    else seen.add(signature);
  }
  return duplicates;
}

function deduplicateIssues(issues: AdminImportIssue[]) {
  const seen = new Set<string>();
  return issues.filter((issue) => {
    const key = `${issue.code}:${issue.message}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function stripBom(value: string) {
  return value.charCodeAt(0) === 0xfeff ? value.slice(1) : value;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
