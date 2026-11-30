import type { Metadata } from "next";
import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { MainLayout } from "~/components/layout/MainLayout";
import { GradeBadge, IdChip, IdChips, SCROLL, SignSequence, STATUS_HELP } from "~/components/indus/parts";
import {
  ATTRIBUTION,
  PAGE_SIZE,
  GRADE_LABEL,
  REF_BY_KEY,
  SITE_NAME,
  SOURCE_LABEL,
  TYPE_LABEL,
  filterObjects,
  formatMm,
  hrefFor,
  parseFilters,
  sourcesOf,
  stats,
  type Filters,
  type SourceKey,
} from "~/lib/indus/catalogue";
import { PROJECTS } from "~/lib/indus/seed";
import type { DeciphermentProject, IndusObjectType, ProvenanceGrade } from "~/lib/indus/types";

export const metadata: Metadata = {
  title: "Indus seals and inscriptions · Catalogue",
  description:
    "A catalogue of Indus Civilization seals, sealings and inscribed objects, with excavation numbers, find contexts, sign sequences and the decipherment attempts.",
};

const STANDING_LABEL: Record<DeciphermentProject["standing"], string> = {
  "peer-reviewed": "Peer-reviewed",
  monograph: "Monograph",
  preprint: "Preprint",
  "self-published": "Self-published",
  "press-only": "Press only",
};
const HYPOTHESIS_LABEL: Record<DeciphermentProject["hypothesis"], string> = {
  dravidian: "Dravidian",
  "indo-aryan": "Indo-Aryan",
  "munda-austroasiatic": "Munda / Austroasiatic",
  "other-language": "Other language",
  "non-linguistic": "Not writing",
  "logo-syllabic-unspecified": "Logo-syllabic, language open",
  "statistical-only": "Statistical, no reading",
};

/** Filter-menu labels; the full wording is in the legend under the table. */
const SOURCE_SHORT: Record<SourceKey, string> = { curated: "Curated", cisi: "CISI", mackay: "Mackay 1938", marshall: "Marshall 1931" };
const GRADE_SHORT: Record<ProvenanceGrade, string> = { A: "Locus and level", B: "Site only", C: "Attributed", D: "Unprovenanced" };

const field =
  "h-9 rounded-md border border-border-default bg-background-paper px-2 text-sm text-text-primary focus:border-border-focus focus:outline-none";

function Select({ name, value, label, options }: { name: string; value: string; label: string; options: [string, string][] }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs text-text-secondary">
      {label}
      <select name={name} defaultValue={value} className={`${field} w-full min-w-0`}>
        <option value="">All</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function Pager({ f, page, pages }: { f: Filters; page: number; pages: number }) {
  if (pages <= 1) return null;
  const link = (p: number, label: string, disabled: boolean) =>
    disabled ? (
      <span className="rounded-md px-3 py-1.5 text-text-tertiary">{label}</span>
    ) : (
      <Link href={hrefFor({ ...f, page: p })} className="rounded-md px-3 py-1.5 hover:bg-background-level1">
        {label}
      </Link>
    );
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-2 text-sm">
      {link(page - 1, "← Previous", page <= 1)}
      <span className="text-text-secondary">
        Page {page} of {pages}
      </span>
      {link(page + 1, "Next →", page >= pages)}
    </nav>
  );
}

export default async function IndusCataloguePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const f = parseFilters(await searchParams);
  const s = stats();
  const { total, page, pages, rows } = filterObjects(f);
  const filtered = Boolean(f.q || f.site || f.type || f.source || f.grade || f.text || f.images);

  // Option text is "Name · count": short enough to show whole in a closed select on a phone.
  const n = (x: number | undefined) => (x ?? 0).toLocaleString("en");
  const siteOptions = [...s.sites].sort((a, b) => b[1] - a[1]).map(([k, c]) => [k, `${SITE_NAME.get(k) ?? k} · ${n(c)}`] as [string, string]);
  const typeOptions = [...s.types].sort((a, b) => b[1] - a[1]).map(([k, c]) => [k, `${TYPE_LABEL[k as IndusObjectType]} · ${n(c)}`] as [string, string]);
  const sourceOptions = (Object.keys(SOURCE_SHORT) as SourceKey[]).map((k) => [k, `${SOURCE_SHORT[k]} · ${n(s.sources.get(k))}`] as [string, string]);
  const gradeOptions = (["A", "B", "C", "D"] as ProvenanceGrade[]).map((g) => [g, `${g}: ${GRADE_SHORT[g]} · ${n(s.grades.get(g))}`] as [string, string]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-10 p-4 md:p-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Indus seals and inscriptions</h1>
          <p className="max-w-3xl text-text-secondary">
            Every seal, sealing and inscribed object we can document, one record per physical object, joined
            across the excavation reports and the <em>Corpus of Indus Seals and Inscriptions</em> (CISI). Each number
            carries the source it was read from and how far it can be trusted.
          </p>
          <p className="max-w-3xl rounded-md border border-amber-500/40 bg-amber-500/5 px-3 py-2 text-sm text-text-secondary">
            <strong className="text-text-primary">Draft.</strong> The catalogue so far covers Mohenjo-daro (Mackay 1938,
            Marshall 1931, and CISI M-1 to M-184) plus a few curated objects. Records from different catalogues are
            joined only on an identical number; most excavated seals still await a CISI number checked against the
            printed volumes.
          </p>
          <dl className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
            {[
              [s.total.toLocaleString(), "objects"],
              [s.withText.toLocaleString(), "with a sign sequence"],
              [(s.grades.get("A") ?? 0).toLocaleString(), "from a recorded locus and level"],
              [s.withImages.toLocaleString(), "with an open-licence image"],
            ].map(([n, label]) => (
              <div key={label} className="rounded-md border border-border-default px-3 py-2">
                <dt className="text-xs text-text-secondary">{label}</dt>
                <dd className="text-xl font-semibold tabular-nums">{n}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section aria-labelledby="catalogue" className="space-y-4">
          <h2 id="catalogue" className="text-xl font-semibold">
            Catalogue
          </h2>

          <form method="get" action="/indus" className="grid grid-cols-1 gap-3 rounded-md border border-border-default p-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1 text-xs text-text-secondary sm:col-span-2 lg:col-span-4">
              Search
              <input
                type="search"
                name="q"
                defaultValue={f.q}
                placeholder="M-304, DK 5175, unicorn, faience…"
                className={field}
              />
            </label>
            <Select name="site" value={f.site} label="Site" options={siteOptions} />
            <Select name="type" value={f.type} label="Object" options={typeOptions} />
            <Select name="source" value={f.source} label="Catalogue" options={sourceOptions} />
            <Select name="grade" value={f.grade} label="Provenance" options={gradeOptions} />
            <div className="flex flex-wrap items-center gap-4 text-sm sm:col-span-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="text" value="1" defaultChecked={f.text} /> Has sign sequence
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="images" value="1" defaultChecked={f.images} /> Has image
              </label>
            </div>
            <div className="flex items-end justify-end gap-2 sm:col-span-2">
              {filtered && (
                <Link href="/indus" className="rounded-md px-3 py-2 text-sm text-text-secondary hover:bg-background-level1">
                  Clear
                </Link>
              )}
              <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground dark:bg-primary-100 dark:text-primary-900">
                Apply
              </button>
            </div>
          </form>

          <p className="text-sm text-text-secondary" aria-live="polite">
            {total.toLocaleString()} {total === 1 ? "object" : "objects"}
            {filtered ? " match" : ""}
            {pages > 1 ? ` · showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)}` : ""}
          </p>

          {rows.length ? (
            <div className={`overflow-x-auto ${SCROLL}`}>
              <table className="w-full min-w-[900px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-secondary">
                    <th className="py-2 pr-3 font-medium">Object</th>
                    <th className="py-2 pr-3 font-medium">Numbers</th>
                    <th className="py-2 pr-3 font-medium">Find context</th>
                    <th className="py-2 pr-3 font-medium">Material · mm</th>
                    <th className="py-2 pr-3 font-medium">Text</th>
                    <th className="py-2 font-medium" title="Provenance grade">Prov.</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((o) => (
                    <tr key={o.id} className="border-b border-border-default/50 align-top">
                      <td className="max-w-[260px] py-2 pr-3">
                        <Link href={`/indus/${o.id}`} className="font-medium text-text-primary underline-offset-4 hover:underline">
                          {o.name}
                        </Link>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-text-secondary">
                          <span>{TYPE_LABEL[o.type]}</span>
                          {o.site && <span>· {SITE_NAME.get(o.site)}</span>}
                          <span>· {sourcesOf(o).map((k) => SOURCE_LABEL[k]).join(" + ")}</span>
                          {o.images.length > 0 && (
                            <span className="inline-flex items-center gap-0.5" title={`${o.images.length} image(s)`}>
                              <ImageIcon className="h-3 w-3" aria-hidden /> {o.images.length}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2 pr-3">
                        <IdChips ids={o.ids} />
                      </td>
                      <td className="max-w-[220px] py-2 pr-3 text-text-secondary">{o.findContext ?? "—"}</td>
                      <td className="whitespace-nowrap py-2 pr-3 text-text-secondary">
                        {o.material ?? "—"}
                        {o.dimensionsMm && <div className="text-xs tabular-nums">{formatMm(o.dimensionsMm)}</div>}
                      </td>
                      <td className="py-2 pr-3">
                        {o.texts[0]?.signs.length ? <SignSequence text={o.texts[0]} compact /> : <span className="text-text-tertiary">—</span>}
                      </td>
                      <td className="py-2">
                        <GradeBadge grade={o.provenance} title={`${o.provenance}: ${GRADE_LABEL[o.provenance]}`} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-md border border-dashed border-border-default p-6 text-center text-sm text-text-secondary">
              Nothing matches. <Link href="/indus" className="underline underline-offset-4">Clear the filters</Link>.
            </p>
          )}

          <Pager f={f} page={page} pages={pages} />

          <div className="grid gap-4 text-xs text-text-secondary md:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-medium text-text-primary">How far a number can be trusted</p>
              {(["stated", "reported", "unverified"] as const).map((st) => (
                <p key={st} className="flex items-center gap-2">
                  <IdChip kind="cisi" id={{ value: "M-000", ref: "", status: st }} />
                  <span>
                    <strong className="font-medium">{st}</strong>: {STATUS_HELP[st]}
                  </span>
                </p>
              ))}
            </div>
            <div className="space-y-1.5">
              <p className="font-medium text-text-primary">Provenance grade</p>
              {(["A", "B", "C", "D"] as ProvenanceGrade[]).map((g) => (
                <p key={g} className="flex items-center gap-2">
                  <GradeBadge grade={g} /> {GRADE_LABEL[g]}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="decipherment" className="space-y-3">
          <h2 id="decipherment" className="text-xl font-semibold">
            Decipherment attempts
          </h2>
          <p className="max-w-3xl text-sm text-text-secondary">
            The script is undeciphered. There is no bilingual text, and the average inscription is about five signs
            long. Each attempt is listed with how far it has been through review, so a press claim is not weighed
            like a refereed paper.
          </p>
          <div className={`overflow-x-auto ${SCROLL}`}>
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-secondary">
                  <th className="py-2 pr-3 font-medium">Project</th>
                  <th className="py-2 pr-3 font-medium">Years</th>
                  <th className="py-2 pr-3 font-medium">Position</th>
                  <th className="py-2 pr-3 font-medium">Standing</th>
                  <th className="py-2 font-medium">Claim and corpus</th>
                </tr>
              </thead>
              <tbody>
                {PROJECTS.map((p) => {
                  const ref = p.refs.map((k) => REF_BY_KEY.get(k)).find((r) => r?.url);
                  return (
                    <tr key={p.slug} className="border-b border-border-default/50 align-top">
                      <td className="py-2 pr-3">
                        <span className="font-medium">{ref?.url ? <a href={ref.url} className="underline-offset-4 hover:underline">{p.name}</a> : p.name}</span>
                        <div className="text-xs text-text-secondary">{p.people.join(", ")}</div>
                      </td>
                      <td className="whitespace-nowrap py-2 pr-3 text-text-secondary">{p.years}</td>
                      <td className="whitespace-nowrap py-2 pr-3 text-text-secondary">{HYPOTHESIS_LABEL[p.hypothesis]}</td>
                      <td className="whitespace-nowrap py-2 pr-3 text-text-secondary">{STANDING_LABEL[p.standing]}</td>
                      <td className="py-2 text-text-secondary">
                        {p.summary}
                        <div className="text-xs text-text-tertiary">Corpus: {p.corpus}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="sources" className="space-y-2 text-sm text-text-secondary">
          <h2 id="sources" className="text-xl font-semibold text-text-primary">
            Sources and licences
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            {ATTRIBUTION.map((a) => (
              <li key={a}>{a}</li>
            ))}
            <li>Images: The Metropolitan Museum of Art (CC0) and Wikimedia Commons (licence per file, shown on each record).</li>
            <li>
              CISI photographs are not reproduced; CISI numbers are cited as facts. The Mahadevan concordance (IM77) is
              not yet included, pending permission from the Roja Muthiah Research Library.
            </li>
          </ul>
        </section>
      </div>
    </MainLayout>
  );
}
