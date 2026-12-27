export const SERVICES_PAGE_PATH = "/services";

/**
 * Resolve a navigation item to its destination. Every section lives on the
 * home page except Services, which has its own page with pricing packages.
 */
export function resolveNavHref(id: string, homePath = "") {
  if (id === "services") return SERVICES_PAGE_PATH;
  return `${homePath}#${id}`;
}
