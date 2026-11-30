import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { MainLayout } from "~/components/layout/MainLayout";
import { GradeBadge, ID_LABEL, IdChip, SCROLL, SignSequence, STATUS_HELP } from "~/components/indus/parts";
import { GRADE_LABEL, REF_BY_KEY, SITE_NAME, SOURCE_LABEL, TYPE_LABEL, formatMm, getObject, mergedInto, sourcesOf } from "~/lib/indus/catalogue";
import type { IndusObject, Sourced } from "~/lib/indus/types";

type Params = Promise<{ id: string }>;

/**
 * The record for an id, following a merged-away id to the record it joined.
 * Called from generateMetadata as well as the page: metadata renders first,
 * so resolving here is what makes the response a real 308 or 404.
 */
function resolve(id: string): IndusObject {
  const o = getObject(id);
  if (o) return o;
  const into = mergedInto(id);
  if (into) permanentRedirect(`/indus/${into}`);
  notFound();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const o = resolve((await params).id);
  return {
    title: `${o.name} · Indus catalogue`,
    description: [TYPE_LABEL[o.type], o.site && SITE_NAME.get(o.site), o.findContext].filter(Boolean).join(" · "),
  };
}

const PHASE_LABEL: Record<IndusObject["phase"], string> = {
  "early-food-producing": "Early Food Producing era (c. 7000–5500 BCE)",
  regionalization: "Regionalization era / Early Harappan (c. 5500–2600 BCE)",
  integration: "Integration era / Mature Harappan (c. 2600–1900 BCE)",
  localization: "Localization era / Late Harappan (c. 1900–1300 BCE)",
  unknown: "Not assigned",
};

const SIGN_LIST_LABEL: Record<string, string> = {
  "mahadevan-1977": "Mahadevan 1977",
  "parpola-1982": "Parpola 1982",
  "parpola-1994": "Parpola 1994",
  "wells-icit": "Wells (ICIT)",
  "fuls-2022": "Fuls 2022",
  other: "Other",
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-border-default/50 py-2 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="text-sm text-text-primary">{children}</dd>
    </div>
  );
}

function Cite({ refKey }: { refKey: string }) {
  const r = REF_BY_KEY.get(refKey);
  if (!r) return <span className="font-mono text-xs">{refKey}</span>;
  return r.url ? (
    <a href={r.url} className="underline underline-offset-4">
      {r.citation}
    </a>
  ) : (
    <>{r.citation}</>
  );
}

export default async function IndusObjectPage({ params }: { params: Params }) {
  const o = resolve((await params).id);

  const ids = Object.entries(o.ids).filter((e): e is [string, Sourced<string>] => typeof e[1] === "object" && e[1] !== null);

  return (
    <MainLayout>
      <article className="mx-auto max-w-4xl space-y-8 p-4 md:p-8">
        <nav className="text-sm">
          <Link href="/indus" className="text-text-secondary underline-offset-4 hover:underline">
            ← Indus seals and inscriptions
          </Link>
        </nav>

        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{o.name}</h1>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-secondary">
            <span>{TYPE_LABEL[o.type]}</span>
            {o.site && <span>· {SITE_NAME.get(o.site)}</span>}
            <span>· {sourcesOf(o).map((k) => SOURCE_LABEL[k]).join(" + ")}</span>
            <span className="inline-flex items-center gap-1.5">
              · <GradeBadge grade={o.provenance} /> {GRADE_LABEL[o.provenance]}
            </span>
          </p>
          <p className="font-mono text-xs text-text-tertiary">{o.id}</p>
        </header>

        {o.images.length > 0 && (
          <section aria-label="Images" className={`flex gap-4 overflow-x-auto pb-2 ${SCROLL}`}>
            {o.images.map((img) => (
              <figure key={img.url} className="w-64 shrink-0 space-y-1">
                <a href={img.sourceUrl} className="block overflow-hidden rounded-md border border-border-default bg-background-level1">
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote archives, sizes vary */}
                  <img src={img.url} alt={`${o.name}, ${img.view}`} loading="lazy" className="h-64 w-64 object-contain" />
                </a>
                <figcaption className="text-xs text-text-secondary">
                  <span className="capitalize">{img.view}</span> · {img.credit} ·{" "}
                  <a href={img.sourceUrl} className="underline underline-offset-4">
                    {img.licence}
                  </a>
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <section aria-labelledby="numbers" className="space-y-2">
          <h2 id="numbers" className="text-lg font-semibold">
            Numbers
          </h2>
          {ids.length ? (
            <div className={`overflow-x-auto ${SCROLL}`}>
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-secondary">
                    <th className="py-2 pr-3 font-medium">Kind</th>
                    <th className="py-2 pr-3 font-medium">Number</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 font-medium">Read from</th>
                  </tr>
                </thead>
                <tbody>
                  {ids.map(([kind, v]) => (
                    <tr key={kind} className="border-b border-border-default/50 align-top">
                      <td className="py-2 pr-3 text-text-secondary">{ID_LABEL[kind] ?? kind}</td>
                      <td className="py-2 pr-3">
                        <IdChip kind={kind} id={v} />
                      </td>
                      <td className="py-2 pr-3 text-text-secondary" title={STATUS_HELP[v.status]}>
                        {v.status}
                      </td>
                      <td className="py-2 text-text-secondary">
                        <Cite refKey={v.ref} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-text-secondary">No catalogue number recorded yet.</p>
          )}
        </section>

        <section aria-labelledby="object">
          <h2 id="object" className="mb-1 text-lg font-semibold">
            Object
          </h2>
          <dl>
            {o.findContext && <Row label="Find context">{o.findContext}</Row>}
            <Row label="Period">{PHASE_LABEL[o.phase]}</Row>
            {o.dateNote && <Row label="Dating in the source">{o.dateNote}</Row>}
            {o.material && <Row label="Material">{o.material}</Row>}
            {o.dimensionsMm && <Row label="Size (mm)">{formatMm(o.dimensionsMm)}</Row>}
            {(o.fieldMotif || o.fieldMotifNote) && (
              <Row label="Field motif">
                {o.fieldMotif && <span className="mr-2 font-medium">{o.fieldMotif.replace(/-/g, " ")}</span>}
                <span className="text-text-secondary">{o.fieldMotifNote}</span>
              </Row>
            )}
            {o.holder && (
              <Row label="Held by">
                {o.holder.institution}, {o.holder.city}
              </Row>
            )}
          </dl>
        </section>

        <section aria-labelledby="text" className="space-y-2">
          <h2 id="text" className="text-lg font-semibold">
            Inscription
          </h2>
          {o.texts.length ? (
            o.texts.map((t, i) => (
              <div key={i} className="space-y-1 rounded-md border border-border-default p-3">
                <SignSequence text={t} />
                <p className="text-xs text-text-secondary">
                  {t.side && `Side ${t.side.toUpperCase()} · `}
                  {t.signs.length} signs · {SIGN_LIST_LABEL[t.signList]} sign numbers · written as on the impression,
                  read {t.direction === "rtl" ? "right to left" : t.direction === "ltr" ? "left to right" : "in an unknown direction"} ·{" "}
                  <Cite refKey={t.ref} />
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-text-secondary">No sign sequence recorded yet.</p>
          )}
        </section>

        {o.todo && o.todo.length > 0 && (
          <section aria-labelledby="todo" className="space-y-2 rounded-md border border-amber-500/40 bg-amber-500/5 p-4">
            <h2 id="todo" className="text-lg font-semibold">
              To verify
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-text-secondary">
              {o.todo.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {o.conflicts && (
          <section aria-labelledby="conflicts" className="space-y-2">
            <h2 id="conflicts" className="text-lg font-semibold">
              Where the sources disagree
            </h2>
            <ul className="space-y-1 text-sm text-text-secondary">
              {o.conflicts.map((c) => (
                <li key={c.field}>
                  <span className="font-mono text-xs">{c.field}</span>:{" "}
                  {c.values.map((v, i) => (
                    <span key={v.from}>
                      {i > 0 && " vs "}
                      {v.value} (<Link href={`/indus/${v.from}`} className="underline underline-offset-4">{v.from}</Link>)
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="refs" className="space-y-2 text-sm">
          <h2 id="refs" className="text-lg font-semibold">
            Sources
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-text-secondary">
            {o.refs.map((r) => (
              <li key={r}>
                <Cite refKey={r} />
              </li>
            ))}
          </ul>
          {o.mergedFrom && (
            <p className="text-xs text-text-secondary">
              This record joins {o.mergedFrom.length} catalogue entries:{" "}
              {o.mergedFrom.map((m) => `${m.id}${m.row ? ` (row ${m.row})` : ""}`).join(", ")}.
            </p>
          )}
        </section>
      </article>
    </MainLayout>
  );
}
