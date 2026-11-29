export type AdminCompany = {
  slug: "guatilla-as" | "cace-lg";
  name: string;
  shortName: string;
  country: string;
  location: string;
  summary: string;
  href: string;
  status: string;
  statusTone: "connected" | "preparing";
  cloudAreas: readonly string[];
};

export const ADMIN_COMPANIES: readonly AdminCompany[] = [
  {
    slug: "guatilla-as",
    name: "Guatilla AS",
    shortName: "Guatilla",
    country: "Noruega",
    location: "Stavanger",
    summary:
      "Importación, tostado, comercialización y administración de la operación en Noruega.",
    href: "/admin/empresas/guatilla-as",
    status: "Gestión operativa conectada",
    statusTone: "connected",
    cloudAreas: [
      "Administración",
      "Importación",
      "Comercialización",
      "Tostaduría",
    ],
  },
  {
    slug: "cace-lg",
    name: "CACE L&G S.A.S.",
    shortName: "CACE L&G",
    country: "Colombia",
    location: "Agustín Codazzi, Cesar",
    summary:
      "Administración, trilla, comercialización y exportación de café desde Colombia.",
    href: "/admin/empresas/cace-lg",
    status: "Estructura lista; conexión de edición pendiente",
    statusTone: "preparing",
    cloudAreas: [
      "Administración",
      "Trilladora",
      "Comercialización",
      "Exportaciones",
    ],
  },
] as const;

export function getAdminCompany(slug: AdminCompany["slug"]) {
  return ADMIN_COMPANIES.find((company) => company.slug === slug);
}
