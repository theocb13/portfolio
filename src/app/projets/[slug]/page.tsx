import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhoneMock from "@/components/PhoneMock";
import { sideProjects, site } from "@/lib/site";

export function generateStaticParams() {
  return sideProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = sideProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} — ${site.brand}`, description: p.tagline };
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-ink/10 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12 md:py-20">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{eyebrow}</p>
        <h2 id={id} className="font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const p = sideProjects.find((x) => x.slug === slug);
  if (!p) notFound();

  const facts = [
    { label: "Rôle", value: p.role },
    { label: "Statut", value: p.status },
    { label: "Plateformes", value: p.platforms },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link href="/" className="font-display text-2xl font-bold tracking-tight">{site.brand}</Link>
          <Link href="/#projets" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
            <span aria-hidden="true">←</span> Tous les projets
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 md:px-8">
        {/* En-tête du projet */}
        <section className="grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:py-20">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold text-muted">{p.kind}</p>
            <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">{p.name}</h1>
            <p className="max-w-2xl font-display text-2xl leading-snug font-semibold">{p.tagline}</p>
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-ink/15 bg-white px-3 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
            {(p.github || p.demo) && (
              <div className="flex flex-wrap gap-3">
                {p.demo && (
                  <a href={p.demo.href} className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold text-white" style={{ background: p.accent.primary }}>
                    {p.demo.label}
                  </a>
                )}
                {p.github && (
                  <a href={p.github} className="inline-flex min-h-12 items-center rounded-full border border-ink/15 bg-white px-6 font-semibold">
                    Code sur GitHub
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="relative isolate py-6">
            <div className="absolute inset-x-6 inset-y-0 -z-10 rounded-[3rem] md:inset-x-10" style={{ background: p.accent.secondary }} aria-hidden="true" />
            <PhoneMock />
          </div>
        </section>

        <dl className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-2 bg-white p-6">
              <dt className="text-sm font-semibold tracking-[0.14em] uppercase" style={{ color: p.accent.primary }}>{f.label}</dt>
              <dd className="leading-relaxed">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 md:mt-20">
          <Section id="resume" eyebrow="Résumé" title="Le projet">
            <p className="text-lg leading-relaxed text-muted">{p.summary}</p>
          </Section>

          <Section id="probleme" eyebrow="Problème" title="Pourquoi cette app">
            <p className="text-lg leading-relaxed text-muted">{p.problem}</p>
          </Section>

          <Section id="fonctionnalites" eyebrow="Fonctionnalités" title="Ce que fait l'app">
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl bg-white p-4 leading-relaxed ring-1 ring-ink/10">
                  <span className="mt-2 size-2 shrink-0 rounded-full" style={{ background: p.accent.primary }} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Section>

          {p.screenshots.length > 0 && (
            <Section id="captures" eyebrow="Captures" title="L'app en images">
              <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
                {p.screenshots.map((s) => (
                  <li key={s.src} className="w-[220px] shrink-0 snap-start">
                    <Image src={s.src} alt={s.alt} width={440} height={952} sizes="220px" className="h-auto w-full rounded-[1.6rem] ring-1 ring-ink/10" />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="stack" eyebrow="Stack" title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="rounded-md bg-ink px-2.5 py-1.5 font-mono text-sm text-paper">{t}</li>
              ))}
              <li className="rounded-md border border-dashed border-ink/30 px-2.5 py-1.5 font-mono text-sm text-muted">Stripe (prévu)</li>
            </ul>
          </Section>

          <Section id="appris" eyebrow="Défis" title="Ce que j'ai appris">
            <ol className="flex flex-col gap-4">
              {p.challenges.map((c, i) => (
                <li key={c.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-ink/10">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full font-display font-bold text-ink" style={{ background: p.accent.secondary }}>
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold">{c.title}</h3>
                    <p className="leading-relaxed text-muted">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="suite" eyebrow="Prochaines étapes" title="La suite">
            <p className="text-lg leading-relaxed text-muted">{p.nextSteps}</p>
          </Section>
        </div>

        <section className="mb-20 flex flex-col items-start gap-5 rounded-3xl bg-ink p-8 text-paper md:flex-row md:items-center md:justify-between md:p-12">
          <p className="max-w-xl font-display text-2xl leading-snug font-bold md:text-3xl">Un projet d&apos;app ou de site en tête ? Parlons-en.</p>
          <Link href="/#contact" className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-lime px-6 font-semibold text-ink">
            Me contacter
          </Link>
        </section>
      </main>
    </>
  );
}
