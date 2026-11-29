import test from "node:test";
import assert from "node:assert/strict";

import {
  AdminImportValidationError,
  getAdminImportArea,
  isAdminCompanySlug,
  parseAdminImportFile,
} from "../src/lib/adminDataImport.ts";

test("CSV import preview supports quoted commas and multiline values", () => {
  const parsed = parseAdminImportFile(
    "lotes.csv",
    'lote,productor,nota\r\nA-01,"Ruiz, Gómez","Primera línea\nSegunda línea"\r\n',
  );

  assert.equal(parsed.format, "CSV");
  assert.deepEqual(parsed.columns, ["lote", "productor", "nota"]);
  assert.equal(parsed.rows.length, 1);
  assert.equal(parsed.rows[0].productor, "Ruiz, Gómez");
  assert.equal(parsed.rows[0].nota, "Primera línea\nSegunda línea");
});

test("CSV import preview removes blank rows and reports exact duplicates", () => {
  const parsed = parseAdminImportFile(
    "clientes.csv",
    "nombre,correo\nAna,ana@example.com\n\nAna,ana@example.com\n",
  );

  assert.equal(parsed.rows.length, 2);
  assert.equal(parsed.blankRowsRemoved, 1);
  assert.equal(parsed.duplicateRows, 1);
  assert.ok(parsed.warnings.some((warning) => warning.code === "DUPLICATE_ROWS"));
});

test("JSON import preview unifies fields and reports missing values", () => {
  const parsed = parseAdminImportFile(
    "inventario.json",
    JSON.stringify([
      { sku: "A-1", cantidad: 4 },
      { sku: "B-2", ubicacion: "Bodega" },
    ]),
  );

  assert.equal(parsed.format, "JSON");
  assert.deepEqual(parsed.columns, ["sku", "cantidad", "ubicacion"]);
  assert.equal(parsed.rows[1].cantidad, "");
  assert.ok(parsed.warnings.some((warning) => warning.code === "JSON_MISSING_FIELD"));
});

test("import preview rejects duplicate or empty headers", () => {
  assert.throws(
    () => parseAdminImportFile("datos.csv", "nombre,nombre\nA,B\n"),
    (error: unknown) => {
      assert.ok(error instanceof AdminImportValidationError);
      assert.ok(error.issues.some((issue) => issue.code === "DUPLICATE_COLUMNS"));
      return true;
    },
  );

  assert.throws(
    () => parseAdminImportFile("datos.csv", "nombre,\nA,B\n"),
    (error: unknown) => {
      assert.ok(error instanceof AdminImportValidationError);
      assert.ok(error.issues.some((issue) => issue.code === "EMPTY_COLUMN"));
      return true;
    },
  );
});

test("company and area boundaries reject cross-company selections", () => {
  assert.equal(isAdminCompanySlug("guatilla-as"), true);
  assert.equal(isAdminCompanySlug("unknown"), false);
  assert.equal(getAdminImportArea("cace-lg", "trilladora")?.label, "Trilladora");
  assert.equal(getAdminImportArea("guatilla-as", "trilladora"), undefined);
});

test("import preview rejects unsupported files and malformed JSON", () => {
  assert.throws(() => parseAdminImportFile("datos.xlsx", "binary"), AdminImportValidationError);
  assert.throws(() => parseAdminImportFile("datos.json", "{"), AdminImportValidationError);
});
