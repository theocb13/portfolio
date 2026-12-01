import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import PhoneMock from "@/components/PhoneMock";
import { BrowserFrame, PhoneFrame, shot } from "@/components/Devices";
import StickyCta from "@/components/StickyCta";
import { about, comparison, faq, guarantees, legal, offers, pains, projects, sideProjects, site, steps, type Project } from "@/lib/site";

function Check() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] uppercase ${dark ? "text-lime" : "text-accent"}`}>
      <span className={`h-px w-8 ${dark ? "bg-lime" : "bg-accent"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

// Affiche de secours quand la capture d'une démo n'est pas encore disponible.
function Poster({ p }: { p: Project }) {
  return (
    <div className="absolute inset-0 isolate" style={{ background: p.theme.fg, color: p.theme.bg }}>
      <Image src={p.photo.src} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" quality={60} className="-z-10 object-cover opacity-45" />
      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <p className="font-serif text-lg font-semibold">{p.name}</p>
        <p className="max-w-[16ch] font-serif text-3xl leading-[1.05] font-semibold md:text-4xl">{p.headline}</p>
      </div>
    </div>
  );
}

// Jauge circulaire façon Lighthouse.
function Gauge({ value, label }: { value: number; label: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <span className="relative grid size-16 place-items-center">
        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
          <circle cx="32" cy="32" r={r} fill="none" stroke="#0c8a4b" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(c * value) / 100} ${c}`} />
        </svg>
        <span className="font-display text-lg font-bold text-[#0a7a42]">{value}</span>
      </span>
      <span className="text-xs font-medium text-muted">{label}</span>
    </div>
  );
}

const proofs = [
  { value: "4", label: "Sites de démonstration en ligne" },
  { value: site.delay, label: "De l'idée à la mise en ligne" },
  { value: "Prix fixe", label: "Devis clair, sans surprise" },
];

const trades = ["Coiffeurs", "Boulangeries", "Restaurants", "Plombiers", "Fleuristes", "Instituts de beauté", "Garages", "Cavistes", "Électriciens", "Cafés"];

export default function Home() {
  const socials = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Malt", href: site.links.malt },
  ].filter((s) => s.href);

  const heroDesktop = projects.find((p) => p.slug === "restaurant")!;
  const heroMobile = projects.find((p) => p.slug === "salon")!;
  const cs = sideProjects[0];

  // Données structurées pour Google (entreprise locale).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand,
    description: `${site.role} : création de sites web pour commerces, artisans et indépendants.`,
    email: site.email,
    areaServed: site.area,
    address: { "@type": "PostalAddress", addressLocality: legal.city, addressCountry: "FR" },
    priceRange: offers.map((o) => o.price).join(" – "),
    ...(socials.length > 0 && { sameAs: socials.map((s) => s.href) }),
  };

  return (
    <>
      <Header />

      <main id="top">
        {/* Héros */}
        <section className="relative isolate overflow-hidden">
          <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div className="absolute -top-40 right-[-10%] -z-10 hidden size-[38rem] rounded-full bg-accent/15 blur-3xl md:block" aria-hidden="true" />
          <div className="absolute top-60 left-[-15%] -z-10 hidden size-[28rem] rounded-full bg-lime/40 blur-3xl md:block" aria-hidden="true" />

          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-16 md:px-8 md:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pb-24">
            <div className="flex flex-col gap-8">
              <p className="flex w-fit items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-600" />
                </span>
                Disponible pour de nouveaux projets · {site.area}
              </p>
              <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">
                Des sites web qui font venir des{" "}
                <span className="relative whitespace-nowrap">
                  <span className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.38em] bg-lime" aria-hidden="true" />
                  clients.
                </span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Je suis {site.name}, {site.role.toLowerCase()}. Je crée des sites rapides et sur mesure pour les commerces, artisans et
                indépendants : réservation en ligne, horaires, référencement local. Vous vous concentrez sur votre métier, je m&apos;occupe du reste.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(43,68,214,0.7)] transition hover:-translate-y-0.5 hover:bg-accent-dark">
                  Demander un devis gratuit <Arrow />
                </a>
                <a href="#realisations" className="rounded-full border border-ink/15 bg-white px-7 py-4 font-semibold transition hover:border-ink/40">
                  Voir mes réalisations
                </a>
              </div>
              <ul className="grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
                {proofs.map((p) => (
                  <li key={p.label} className="flex flex-col gap-1">
                    <p className="font-display text-2xl font-bold tracking-tight md:text-3xl">{p.value}</p>
                    <p className="text-sm leading-snug text-muted">{p.label}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visuel : une démo sur ordinateur et une sur téléphone */}
            <div className="relative mx-auto w-full max-w-xl pb-10 lg:max-w-none" aria-hidden="true">
              <div className="rotate-[-1.5deg] lg:translate-x-4">
                <BrowserFrame src={shot(heroDesktop.slug, "desktop")} host={new URL(heroDesktop.url).host} sizes="(min-width: 1024px) 560px, 80vw" fallback={<Poster p={heroDesktop} />} />
              </div>
              <PhoneFrame src={shot(heroMobile.slug, "mobile")} sizes="170px" className="absolute -bottom-2 -left-2 w-[34%] max-w-[170px] rotate-[3deg] sm:left-[-1.5rem]" />
              <div className="absolute top-[18%] -right-2 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(18,20,23,0.35)] ring-1 ring-ink/5 sm:flex lg:-right-6">
                <span className="grid size-9 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">Nouvelle réservation</span>
                  <span className="text-xs text-muted">Table pour 4 · vendredi 20 h</span>
                </span>
              </div>
              <div className="absolute right-6 -bottom-1 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-lg">
                <span className="grid size-6 place-items-center rounded-full bg-lime text-xs font-bold text-ink">✓</span>
                Adapté au mobile
              </div>
            </div>
          </div>
        </section>

        {/* Bandeau des métiers */}
        <div className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-paper">
          <p className="sr-only">Pour les commerces et artisans : {trades.join(", ")}.</p>
          <div className="marquee flex w-max gap-10 font-display text-xl font-semibold" aria-hidden="true">
            {[...trades, ...trades].map((t, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {t}
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Le constat */}
        <section aria-labelledby="constat-titre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Le constat</Eyebrow>
              <h2 id="constat-titre" className="font-display text-4xl font-bold tracking-tight md:text-6xl">Votre vitrine, c&apos;est d&apos;abord votre site.</h2>
              <p className="text-lg leading-relaxed text-muted">
                Avant de pousser votre porte, vos clients vous découvrent sur leur téléphone. Ce premier contact décide souvent de tout.
              </p>
            </div>
            <ol className="flex flex-col gap-4">
              {pains.map((p, i) => (
                <li key={p.title} className="flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/10 md:p-8">
                  <span className="font-display text-sm font-bold text-accent">0{i + 1}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                    <p className="leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Réalisations */}
        <section id="realisations" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <Eyebrow>Réalisations</Eyebrow>
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Testez-les comme vos clients.</h2>
                <p className="text-lg text-muted">
                  Quatre sites de démonstration pour des entreprises fictives, entièrement fonctionnels : réservation, commande, devis. Ouvrez-les sur votre téléphone.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              {projects.map((p, i) => {
                const host = new URL(p.url).host;
                const flip = i % 2 === 1;
                return (
                  <article
                    key={p.name}
                    className="group grid items-center gap-10 overflow-hidden rounded-[2rem] px-5 py-10 md:px-10 md:py-14 lg:grid-cols-2 lg:gap-14"
                    style={{ background: p.theme.bg }}
                  >
                    <a href={p.url} tabIndex={-1} aria-hidden="true" className={`relative block pb-8 ${flip ? "lg:order-2" : ""}`}>
                      <div className="transition-transform duration-500 group-hover:-translate-y-1.5">
                        <BrowserFrame src={shot(p.slug, "desktop")} host={host} sizes="(min-width: 1024px) 520px, 80vw" fallback={<Poster p={p} />} />
                      </div>
                      {shot(p.slug, "mobile") && (
                        <PhoneFrame
                          src={shot(p.slug, "mobile")}
                          sizes="140px"
                          className={`absolute -bottom-2 w-[26%] max-w-[140px] transition-transform duration-500 group-hover:-translate-y-3 ${flip ? "left-0 lg:-left-2" : "right-0 lg:-right-2"}`}
                        />
                      )}
                    </a>
                    <div className="flex flex-col gap-4" style={{ color: p.theme.fg }}>
                      <p className="flex items-center gap-3 text-sm font-semibold">
                        <span className="font-display text-base" style={{ color: p.theme.accent }}>0{i + 1}</span>
                        <span>{p.kind} · démo</span>
                      </p>
                      <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{p.name}</h3>
                      <p className="text-lg leading-relaxed opacity-80">{p.summary}</p>
                      <ul className="flex flex-wrap gap-2" aria-label="Fonctionnalités">
                        {p.features.map((f) => (
                          <li key={f} className="rounded-full bg-white/80 px-3.5 py-1.5 text-sm ring-1 ring-black/5">{f}</li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a
                          href={p.url}
                          className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold text-white transition hover:-translate-y-0.5"
                          style={{ background: p.theme.fg }}
                        >
                          Voir le site <Arrow />
                        </a>
                        <a href={p.repo} className="inline-flex items-center gap-1.5 font-semibold opacity-80 hover:opacity-100">
                          Code source <Arrow />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ce que vous obtenez */}
        <section aria-labelledby="atouts-titre" className="cv mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <Eyebrow>Ce que vous obtenez</Eyebrow>
            <h2 id="atouts-titre" className="font-display text-4xl font-bold tracking-tight md:text-6xl">Un site qui travaille pour vous.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-6">
            <div className="flex flex-col justify-between gap-8 rounded-3xl bg-white p-7 ring-1 ring-ink/10 md:col-span-4 md:p-9">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-bold">Rapide, même en 4G</h3>
                <p className="max-w-md leading-relaxed text-muted">Un site lent fait fuir vos clients avant même d&apos;avoir vu vos horaires. Chaque site est optimisé et mesuré avec Lighthouse, l&apos;outil de Google.</p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <Gauge value={99} label="Performance" />
                <Gauge value={100} label="Accessibilité" />
                <Gauge value={100} label="Bonnes pratiques" />
                <Gauge value={100} label="SEO" />
              </div>
              <p className="text-xs text-muted">Scores Lighthouse mobile de ce site, mesurés le 30 novembre 2026.</p>
            </div>
            <div className="flex flex-col gap-6 rounded-3xl bg-ink p-7 text-paper md:col-span-2 md:p-9">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-bold">Réservations en ligne</h3>
                <p className="leading-relaxed text-paper/75">Rendez-vous, tables ou commandes : vos clients réservent à toute heure, même quand vous êtes occupé.</p>
              </div>
              <div className="mt-auto flex flex-col gap-2" aria-hidden="true">
                {["Coupe + brushing · mar. 10 h", "Table pour 2 · sam. 13 h", "Fraisier 8 parts · dim. 9 h"].map((t) => (
                  <span key={t} className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2.5 text-sm">
                    <span className="size-2 rounded-full bg-lime" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-3xl bg-white p-7 ring-1 ring-ink/10 md:col-span-2">
              <h3 className="font-display text-2xl font-bold">Trouvé sur Google</h3>
              <p className="leading-relaxed text-muted">Référencement local et fiche Google Business soignée, pour sortir quand on cherche votre métier près de chez vous.</p>
              <div className="mt-auto flex items-center gap-2 rounded-full bg-stone px-4 py-2.5 text-sm text-muted" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                boulangerie près de moi
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-3xl bg-lime p-7 md:col-span-2">
              <h3 className="font-display text-2xl font-bold">Horaires toujours justes</h3>
              <p className="leading-relaxed text-ink/80">Le site affiche en direct s&apos;il est ouvert, et quand il rouvre. Plus d&apos;appels pour rien.</p>
              <span className="mt-auto flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper" aria-hidden="true">
                <span className="size-2 rounded-full bg-emerald-400" />
                Ouvert · ferme à 19 h
              </span>
            </div>
            <div className="flex flex-col gap-5 rounded-3xl bg-white p-7 ring-1 ring-ink/10 md:col-span-2">
              <h3 className="font-display text-2xl font-bold">Vous restez propriétaire</h3>
              <p className="leading-relaxed text-muted">Nom de domaine à votre nom, code remis à la livraison : vous êtes libre de changer de prestataire.</p>
              <span className="mt-auto w-fit rounded-lg bg-stone px-3 py-2 font-mono text-sm" aria-hidden="true">www.votre-commerce.fr</span>
            </div>
          </div>
        </section>

        {/* Autres projets */}
        <section id="projets" aria-labelledby="projets-titre" className="cv mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <Eyebrow>Autres projets</Eyebrow>
            <h2 id="projets-titre" className="font-display text-4xl font-bold tracking-tight md:text-6xl">Au-delà des sites vitrines.</h2>
            <p className="text-lg text-muted">Des projets personnels pour aller plus loin : applications mobiles, comptes utilisateurs, données en ligne.</p>
          </div>
          <article className="relative isolate grid items-center gap-12 overflow-hidden rounded-[2rem] bg-[#0f172a] px-6 py-12 text-white md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:px-12 md:py-16">
            <div className="absolute -top-24 -left-24 -z-10 size-96 rounded-full blur-3xl" style={{ background: `${cs.accent.primary}55` }} aria-hidden="true" />
            <div className="absolute right-[-6rem] bottom-[-6rem] -z-10 size-80 rounded-full blur-3xl" style={{ background: `${cs.accent.secondary}33` }} aria-hidden="true" />
            <div className="relative mx-auto flex w-full max-w-sm justify-center" aria-hidden="true">
              {cs.screenshots.length >= 2 ? (
                <>
                  <PhoneFrame src={cs.screenshots[1].src} sizes="200px" className="absolute top-8 left-0 w-[46%] -rotate-6 opacity-90" />
                  <PhoneFrame src={cs.screenshots[0].src} sizes="230px" className="relative z-10 ml-[22%] w-[56%] rotate-2" />
                </>
              ) : (
                <PhoneMock />
              )}
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-sm font-semibold text-white/70">{cs.kind}</p>
              <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{cs.name}</h3>
              <p className="font-display text-xl leading-snug font-semibold" style={{ color: cs.accent.secondary }}>{cs.tagline}</p>
              <p className="text-lg leading-relaxed text-white/75">{cs.summary}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Points clés">
                {cs.highlights.map((f) => (
                  <li key={f} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm ring-1 ring-white/15">{f}</li>
                ))}
              </ul>
              <p className="flex flex-wrap items-center gap-2 border-t border-white/15 pt-5 text-sm">
                {cs.stack.map((t) => (
                  <span key={t} className="rounded-md bg-white/10 px-2 py-1 font-mono text-xs">{t}</span>
                ))}
              </p>
              <Link
                href={`/projets/${cs.slug}`}
                className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 font-semibold text-[#0f172a] transition hover:-translate-y-0.5"
                style={{ background: cs.accent.secondary }}
              >
                Voir le projet en détail <Arrow />
              </Link>
            </div>
          </article>
        </section>

        {/* Qui suis-je */}
        <section id="apropos" aria-labelledby="apropos-titre" className="cv border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:self-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
                {site.photo ? (
                  <Image src={site.photo} alt={`Portrait de ${site.name}`} fill sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
                ) : (
                  <div className="hero-grid-dark flex h-full flex-col justify-between p-8 text-paper" aria-hidden="true">
                    <span className="grid size-14 place-items-center rounded-2xl bg-lime font-display text-3xl font-bold text-ink">{site.brand.charAt(0)}</span>
                    <p className="font-display text-5xl leading-[0.95] font-bold tracking-tight">
                      Design.
                      <br />
                      Code.
                      <br />
                      <span className="text-lime">Mise en ligne.</span>
                    </p>
                  </div>
                )}
              </div>
              <p className="absolute -bottom-5 left-6 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold shadow-[0_20px_40px_-15px_rgba(18,20,23,0.35)] ring-1 ring-ink/5">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {site.name} · {site.area}
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <Eyebrow>Qui suis-je</Eyebrow>
              <h2 id="apropos-titre" className="font-display text-4xl font-bold tracking-tight md:text-5xl">{about.title}</h2>
              {about.paragraphs.map((t) => (
                <p key={t} className="text-lg leading-relaxed text-muted">{t}</p>
              ))}
              <ul className="mt-2 grid gap-4 sm:grid-cols-3">
                {about.values.map((v) => (
                  <li key={v.title} className="flex flex-col gap-2 rounded-2xl bg-paper p-5">
                    <h3 className="font-display text-lg font-bold">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{v.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Comparatif */}
        <section aria-labelledby="comparatif-titre" className="cv mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <Eyebrow>Pourquoi moi</Eyebrow>
            <h2 id="comparatif-titre" className="font-display text-4xl font-bold tracking-tight md:text-6xl">Le meilleur des deux mondes.</h2>
            <p className="text-lg text-muted">La qualité d&apos;une agence, la simplicité et le prix d&apos;un indépendant.</p>
          </div>
          <ul className="flex flex-col gap-3 md:hidden">
            {comparison.rows.map((r) => {
              const mine = r.values[r.values.length - 1];
              return (
                <li key={r.label} className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink/10">
                  <h3 className="font-display text-lg font-bold">{r.label}</h3>
                  <p className="flex items-start gap-2 rounded-xl bg-ink px-4 py-3 font-semibold text-paper">
                    <span className="text-lime"><Check /></span>
                    <span>
                      <span className="sr-only">{comparison.columns[comparison.columns.length - 1]} : </span>
                      {mine}
                    </span>
                  </p>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                    {r.values.slice(0, -1).map((v, i) => (
                      <div key={i} className="contents">
                        <dt className="font-semibold">{comparison.columns[i]}</dt>
                        <dd className="text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>
          <div className="hidden overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Comparaison entre un créateur de site en ligne, une agence et mes services</caption>
              <thead>
                <tr>
                  <td className="p-5 md:p-6" />
                  {comparison.columns.map((c, i) => (
                    <th key={c} scope="col" className={`p-5 font-display text-lg font-bold md:p-6 ${i === comparison.columns.length - 1 ? "rounded-t-2xl bg-ink text-paper" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((r, ri) => (
                  <tr key={r.label} className="border-t border-ink/10">
                    <th scope="row" className="p-5 font-semibold md:p-6">{r.label}</th>
                    {r.values.map((v, i) => {
                      const mine = i === r.values.length - 1;
                      return (
                        <td
                          key={i}
                          className={`p-5 md:p-6 ${mine ? `bg-ink font-semibold text-paper ${ri === comparison.rows.length - 1 ? "rounded-b-2xl" : ""}` : "text-muted"}`}
                        >
                          {mine ? (
                            <span className="flex items-start gap-2">
                              <span className="text-lime"><Check /></span>
                              {v}
                            </span>
                          ) : (
                            v
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Offres */}
        <section id="offres" className="cv border-t border-ink/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-12 flex max-w-2xl flex-col gap-4">
              <Eyebrow>Offres</Eyebrow>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Des prix clairs, fixés à l&apos;avance.</h2>
              <p className="text-lg text-muted">Le prix du devis est le prix final. Paiement en deux fois : 30 % à la commande, le reste à la mise en ligne.</p>
            </div>
            <div className="grid items-stretch gap-6 lg:grid-cols-3">
              {offers.map((o) => (
                <article
                  key={o.name}
                  className={`flex flex-col gap-6 rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8 ${
                    o.featured ? "bg-ink text-paper shadow-[0_30px_60px_-30px_rgba(18,20,23,0.6)] lg:-my-4 lg:py-12" : "bg-paper ring-1 ring-ink/10"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold">{o.name}</h3>
                    {o.featured && <span className="rounded-full bg-lime px-3 py-1 text-sm font-semibold text-ink">Le plus choisi</span>}
                  </div>
                  <p className={o.featured ? "text-paper/80" : "text-muted"}>{o.pitch}</p>
                  <p className="flex flex-col">
                    {o.unit && <span className={`text-sm ${o.featured ? "text-paper/75" : "text-muted"}`}>{o.unit}</span>}
                    <span className="font-display text-5xl font-bold tracking-tight">{o.price}</span>
                  </p>
                  <ul className="flex flex-col gap-3">
                    {o.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className={o.featured ? "text-lime" : "text-accent"}><Check /></span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-auto rounded-full px-6 py-3.5 text-center font-semibold transition-colors ${
                      o.featured ? "bg-lime text-ink hover:bg-white" : "bg-ink text-paper hover:bg-accent"
                    }`}
                  >
                    Choisir {o.name}
                  </a>
                </article>
              ))}
            </div>
            <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-ink/10 pt-8 text-sm font-medium" aria-label="Mes engagements">
              {guarantees.map((g) => (
                <li key={g} className="flex items-center gap-2">
                  <span className="text-accent"><Check /></span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Méthode */}
        <section id="methode" className="cv bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-14 flex max-w-2xl flex-col gap-4">
              <Eyebrow dark>Méthode</Eyebrow>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Simple, du premier appel à la mise en ligne.</h2>
            </div>
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex flex-col gap-3 rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <span className="grid size-11 place-items-center rounded-full bg-lime font-display text-lg font-bold text-ink">{i + 1}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-paper/75">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="cv mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
          <div className="flex flex-col gap-4">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Vous vous demandez peut-être…</h2>
            <p className="text-muted">
              Une autre question ? <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">Écrivez-moi</a>.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-5 ring-1 ring-ink/10 open:ring-ink/20">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-stone transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-3 pb-3 md:px-5 md:pb-5">
          <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-accent text-white">
            <div className="absolute -top-32 -right-32 -z-10 size-[30rem] rounded-full bg-lime/30 blur-3xl" aria-hidden="true" />
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-24">
              <div className="flex flex-col gap-6">
                <Eyebrow dark>Contact</Eyebrow>
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Parlons de votre projet.</h2>
                <p className="text-lg leading-relaxed text-white/85">
                  Dites-m&apos;en un peu plus sur votre activité. Je vous réponds sous 24 h ouvrées avec un premier avis et, si vous le souhaitez,
                  un créneau pour en discuter.
                </p>
                <ul className="flex flex-col gap-3">
                  {["Premier échange gratuit et sans engagement", "Devis au prix fixe sous 5 jours", "Site en ligne en " + site.delay].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="text-lime"><Check /></span>
                      {t}
                    </li>
                  ))}
                </ul>
                <address className="flex flex-col gap-1 text-lg not-italic">
                  <a href={`mailto:${site.email}`} className="font-semibold underline-offset-4 hover:underline">{site.email}</a>
                  <span className="text-white/80">{site.area}</span>
                </address>
              </div>
              <div className="rounded-3xl text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-display text-3xl font-bold">{site.brand}</p>
              <p className="text-sm text-muted">{site.role} · {site.area}</p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <a href="#contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-accent">
                Demander un devis <Arrow />
              </a>
            {socials.length > 0 && (
              <ul className="flex gap-6 text-sm">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="font-semibold underline-offset-4 hover:underline">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
            </div>
          </div>
          <p className="border-t border-ink/10 pt-6 text-xs leading-relaxed text-muted">
            © 2026 {site.brand}. Photos des démos : Unsplash —{" "}
            {projects.map((p, i) => (
              <span key={p.photo.page}>
                <a href={p.photo.page} className="underline underline-offset-2 hover:text-ink">{p.photo.credit}</a>
                {i < projects.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <nav aria-label="Informations légales" className="-mt-4 flex gap-6 text-xs text-muted">
            <Link href="/mentions-legales" className="underline-offset-2 hover:text-ink hover:underline">Mentions légales</Link>
            <Link href="/confidentialite" className="underline-offset-2 hover:text-ink hover:underline">Confidentialité</Link>
          </nav>
        </div>
      </footer>

      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
