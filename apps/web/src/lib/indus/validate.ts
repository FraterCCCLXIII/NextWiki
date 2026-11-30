/**
 * Structural checks for Indus records. Shared by the draft build and the
 * merge so both refuse the same mistakes. Returns problems; throws nothing.
 */

import type { IndusObject, IndusReference, IndusSite } from "./types";

export function validateObjects(objs: IndusObject[], refs: IndusReference[], sites: IndusSite[]): string[] {
  const refKeys = new Set(refs.map((r) => r.key));
  const siteKeys = new Set(sites.map((s) => s.slug));
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const o of objs) {
    if (seen.has(o.id)) errors.push(`duplicate id ${o.id}`);
    seen.add(o.id);
    if (o.site && !siteKeys.has(o.site)) errors.push(`${o.id}: unknown site ${o.site}`);
    for (const r of o.refs) if (!refKeys.has(r)) errors.push(`${o.id}: unknown ref ${r}`);
    for (const [kind, v] of Object.entries(o.ids)) {
      if (v && typeof v === "object" && !refKeys.has(v.ref)) errors.push(`${o.id}: ids.${kind} cites unknown ref ${v.ref}`);
    }
    for (const t of o.texts) if (!refKeys.has(t.ref)) errors.push(`${o.id}: text cites unknown ref ${t.ref}`);
    const d = o.dimensionsMm;
    if (d && Object.values(d).some((x) => x !== undefined && (x <= 0 || x > 150))) {
      errors.push(`${o.id}: implausible size ${JSON.stringify(d)}`);
    }
  }
  return errors;
}
