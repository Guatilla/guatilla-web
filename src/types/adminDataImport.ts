export type AdminCompanySlug = "guatilla-as" | "cace-lg";

export type AdminImportFormat = "CSV" | "JSON";

export type AdminImportIssue = {
  code: string;
  message: string;
};

export type AdminImportPreview = {
  mode: "TEST";
  fingerprint: string;
  company: AdminCompanySlug;
  companyLabel: string;
  area: string;
  areaLabel: string;
  fileName: string;
  format: AdminImportFormat;
  fileSizeBytes: number;
  totalRows: number;
  previewRows: number;
  columns: string[];
  duplicateRows: number;
  blankRowsRemoved: number;
  warnings: AdminImportIssue[];
  rows: Record<string, string>[];
};

export type AdminImportErrorResponse = {
  error: string;
  issues?: AdminImportIssue[];
};
