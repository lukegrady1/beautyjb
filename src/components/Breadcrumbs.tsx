import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

/*
  BreadcrumbList schema only. The visible "Home > Page" trail was removed
  at the client's request (Nov 2026); the schema stays so Google can still
  show the page path in search results.
*/
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <JsonLd data={breadcrumbSchema(items)} />;
}
