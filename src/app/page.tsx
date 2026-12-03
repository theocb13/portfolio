import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import PhoneMock from "@/components/PhoneMock";
import { BrowserFrame, PhoneFrame, shot } from "@/components/Devices";
import StickyCta from "@/components/StickyCta";
import { about, comparison, faq, guarantees, launchOffer, legal, offers, options, pains, projects, sideProjects, site, steps, type Project } from "@/lib/site";

function Check() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

// Trait « dessiné à la main » sous un mot.
function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 18" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 -bottom-3 h-3.5 w-full md:-bottom-4 md:h-4 ${className}`}>
      <path d="M3 12c30-8 58-10 88-5s60 7 88 1 30-6 38-4" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

// Étoile à quatre branches, décorative.
function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path d="M20 0c1.6 10.4 9.6 18.4 20 20-10.4 1.6-18.4 9.6-20 20-1.6-10.4-9.6-18.4-20-20C10.4 18.4 18.4 10.4 20 0Z" fill="currentColor" stroke="#2a1f17" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

// Étiquette de section, façon autocollant.
function Tag({ children, color = "bg-white" }: { children: React.ReactNode; color?: string }) {
  return (
    <p className={`w-fit -rotate-2 rounded-xl border-2 border-ink px-3.5 py-1 text-sm font-bold shadow-[3px_3px_0_var(--color-ink)] ${color}`}>{children}</p>
  );
}

function SectionHead({ id, tag, tagColor, title, intro, center = false }: { id: string; tag: string; tagColor?: string; title: React.ReactNode; intro?: string; center?: boolean }) {
  return (
    <div className={`reveal mb-12 flex max-w-2xl flex-col gap-5 md:mb-16 ${center ? "mx-auto items-center text-center" : ""}`}>
      <Tag color={tagColor}>{tag}</Tag>
      <h2 id={id} className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl">{title}</h2>
      {intro && <p className="text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

// Mot souligné d'un trait dessiné.
function Mark({ children, color = "text-orange" }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <Squiggle className={color} />
    </span>
  );
}

// Affiche de secours quand la capture d'une démo n'est pas encore disponible.
function Poster({ p }: { p: Project }) {
  return (
    <div className="absolute inset-0 isolate" style={{ background: p.theme.fg, color: p.theme.bg }}>
      <Image src={p.photo.src} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" quality={60} className="-z-10 object-cover opacity-45" />
      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <p className="text-lg font-semibold">{p.name}</p>
        <p className="max-w-[16ch] text-3xl leading-[1.05] font-semibold md:text-4xl">{p.headline}</p>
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
          <circle cx="32" cy="32" r={r} fill="#fff" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
          <circle cx="32" cy="32" r={r} fill="none" stroke="#0c8a4b" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(c * value) / 100} ${c}`} />
        </svg>
        <span className="relative font-display text-lg font-bold text-[#0a7a42]">{value}</span>
      </span>
      <span className="text-xs font-semibold">{label}</span>
    </div>
  );
}

// Petites icônes au trait pour la section « Le constat ».
const painIcons = [
  <path key="a" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 16h2" />,
  <path key="b" d="M12 7v5l3 2M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Z" />,
  <path key="c" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
];
const painColors = ["bg-sky", "bg-rose", "bg-mint"];

const proofs = [
  { value: "Prix fixe", label: "dès 390 €" },
  { value: site.delay, label: "pour être en ligne" },
  { value: "4 démos", label: "à tester" },
];

const tileBg = ["bg-mint", "bg-peach", "bg-rose", "bg-sky"];
const stepBg = ["bg-sky", "bg-rose", "bg-mint", "bg-lime"];

const trades = ["Coiffeurs", "Boulangeries", "Restaurants", "Plombiers", "Fleuristes", "Instituts de beauté", "Garages", "Cavistes", "Électriciens", "Cafés"];

export default function Home() {
  const socials = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Malt", href: site.links.malt },
  ].filter((s) => s.href);

  // Démos des tuiles du héros : une sur ordinateur, deux sur téléphone.
  const tiles = ["artisan", "salon", "restaurant"].map((slug) => projects.find((p) => p.slug === slug)!);
  const cs = sideProjects[0];

  // Données structurées pour Google (entreprise locale).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand,
    description: `${site.role} : sites web, applications mobiles et outils sur mesure pour commerces, artisans et indépendants.`,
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
        <section className="dots relative isolate overflow-hidden">
          <Sparkle className="spin-slow absolute top-10 right-[8%] hidden size-9 text-lime md:block" />
          <Sparkle className="absolute bottom-16 left-[46%] hidden size-6 text-rose lg:block" />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-10 pb-20 md:px-8 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pb-28">
            <div className="flex flex-col gap-7">
              <p className="flex w-fit items-center gap-2.5 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-600" />
                </span>
                Disponible · {site.area}
              </p>
              <h1 className="font-display text-[2.9rem] leading-[1.02] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                Des sites web qui font <Mark>venir</Mark> des{" "}
                <span className="inline-block -rotate-2 rounded-2xl border-2 border-ink bg-lime px-[0.14em] shadow-[4px_4px_0_var(--color-ink)]">clients.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Je suis {site.name}, {site.role.toLowerCase()}. Je crée des sites web, des applications mobiles et des outils sur mesure pour les
                commerces, artisans et indépendants. Vous vous occupez de vos clients, je m&apos;occupe du reste.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary inline-flex min-h-14 items-center gap-2 rounded-2xl border-2 border-ink px-7 font-bold">
                  Demander un devis gratuit <Arrow />
                </a>
                <a href="#realisations" className="sticker-hover inline-flex min-h-14 items-center rounded-2xl border-2 border-ink bg-white px-7 font-bold shadow-[4px_4px_0_var(--color-ink)]">
                  Voir les démos
                </a>
              </div>
              <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-muted">
                {proofs.map((p) => (
                  <li key={p.label} className="flex items-center gap-2">
                    <span className="text-accent"><Check /></span>
                    <span>
                      <strong className="font-bold text-ink">{p.value}</strong> {p.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visuel : les démos en tuiles colorées */}
            <div className="relative grid grid-cols-2 gap-4" aria-hidden="true">
              <svg viewBox="0 0 120 80" className="absolute -top-14 -left-24 hidden w-28 text-ink lg:block" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M6 10c30-8 70 0 88 40" />
                <path d="M84 40l10 12 6-15" />
              </svg>
              <a href="#realisations" tabIndex={-1} className="sticker sticker-hover relative col-span-2 bg-sky p-3.5 md:p-4">
                <BrowserFrame src={shot(tiles[0].slug, "desktop")} host={new URL(tiles[0].url).host} sizes="(min-width: 1024px) 520px, 90vw" fallback={<Poster p={tiles[0]} />} />
                <span className="absolute -top-4 right-5 rotate-3 rounded-xl border-2 border-ink bg-lime px-3 py-1 text-sm font-bold">Devis en ligne ✓</span>
              </a>
              {tiles.slice(1, 3).map((p, i) => (
                <a key={p.slug} href="#realisations" tabIndex={-1} className={`sticker sticker-hover relative h-56 overflow-hidden md:h-64 ${i === 0 ? "bg-mint" : "bg-rose"}`}>
                  <PhoneFrame src={shot(p.slug, "mobile")} sizes="150px" className={`mx-auto mt-6 w-[52%] max-w-[150px] ${i === 0 ? "-rotate-[4deg]" : "rotate-[4deg]"}`} />
                  <span className="absolute bottom-3 left-3 rounded-xl border-2 border-ink bg-white px-3 py-1 text-sm font-bold">{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Bandeau des métiers */}
        <div className="overflow-hidden py-4">
          <div className="-mx-4 -rotate-[1.5deg] border-y-2 border-ink bg-lime py-4">
            <p className="sr-only">Pour les commerces et artisans : {trades.join(", ")}.</p>
            <div className="marquee flex w-max gap-10 font-display text-xl font-extrabold" aria-hidden="true">
              {[...trades, ...trades].map((t, i) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                  {t}
                  <Sparkle className="size-5 text-white" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Le constat */}
        <section aria-labelledby="constat-titre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            id="constat-titre"
            tag="Le constat"
            tagColor="bg-rose"
            title={
              <>
                Votre vitrine, c&apos;est d&apos;abord <Mark>votre site.</Mark>
              </>
            }
            intro="Avant de pousser votre porte, vos clients vous découvrent sur leur téléphone. Ce premier contact décide souvent de tout."
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {pains.map((p, i) => (
              <li key={p.title} className="sticker reveal flex flex-col gap-4 bg-white p-7">
                <span className={`grid size-14 place-items-center rounded-2xl border-2 border-ink ${painColors[i]}`}>
                  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {painIcons[i]}
                  </svg>
                </span>
                <h3 className="font-display text-2xl leading-tight font-extrabold">{p.title}</h3>
                <p className="leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Réalisations */}
        <section id="realisations" aria-labelledby="realisations-titre" className="border-y-2 border-ink bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              id="realisations-titre"
              tag="Réalisations"
              tagColor="bg-sky"
              title={
                <>
                  Testez-les comme <Mark color="text-sky">vos clients.</Mark>
                </>
              }
              intro="Quatre sites de démonstration pour des entreprises fictives, entièrement fonctionnels : réservation, commande, devis. Ouvrez-les sur votre téléphone."
            />

            <div className="flex flex-col gap-12">
              {projects.map((p, i) => {
                const host = new URL(p.url).host;
                const flip = i % 2 === 1;
                return (
                  <article
                    key={p.name}
                    className={`sticker reveal group relative grid grid-cols-1 items-center gap-10 px-5 py-10 md:px-10 md:py-14 lg:grid-cols-2 lg:gap-14 ${tileBg[i % tileBg.length]}`}
                  >
                    <span className={`absolute -top-4 rotate-3 rounded-xl border-2 border-ink bg-white px-3 py-1 text-sm font-bold ${flip ? "left-6" : "right-6"}`}>
                      Démo n° {i + 1}
                    </span>
                    <a href={p.url} tabIndex={-1} aria-hidden="true" className={`relative block pb-8 ${flip ? "lg:order-2" : ""}`}>
                      <div className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-1">
                        <BrowserFrame src={shot(p.slug, "desktop")} host={host} sizes="(min-width: 1024px) 520px, 80vw" fallback={<Poster p={p} />} />
                      </div>
                      {shot(p.slug, "mobile") && (
                        <PhoneFrame
                          src={shot(p.slug, "mobile")}
                          sizes="140px"
                          className={`absolute -bottom-2 w-[26%] max-w-[140px] transition-transform duration-500 group-hover:-translate-y-3 ${flip ? "left-0 -rotate-3 lg:-left-2" : "right-0 rotate-3 lg:-right-2"}`}
                        />
                      )}
                    </a>
                    <div className="flex flex-col gap-4">
                      <p className="text-sm font-bold tracking-wide uppercase">{p.kind}</p>
                      <h3 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{p.name}</h3>
                      <p className="text-lg leading-relaxed">{p.summary}</p>
                      <ul className="flex flex-wrap gap-2" aria-label="Fonctionnalités">
                        {p.features.map((f) => (
                          <li key={f} className="rounded-xl border-2 border-ink bg-white px-3 py-1 text-sm font-semibold">{f}</li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a href={p.url} className="sticker-hover inline-flex min-h-12 items-center gap-2 rounded-2xl border-2 border-ink bg-ink px-6 font-bold text-paper shadow-[4px_4px_0_#fff]">
                          Voir le site <Arrow />
                        </a>
                        <a href={p.repo} className="inline-flex min-h-12 items-center gap-1.5 font-bold underline decoration-2 underline-offset-4">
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
        <section aria-labelledby="atouts-titre" className="cv bg-peach">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              id="atouts-titre"
              tag="Ce que vous obtenez"
              tagColor="bg-lime"
              title={
                <>
                  Un site qui <Mark>travaille</Mark> pour vous.
                </>
              }
            />
            <div className="grid gap-6 md:grid-cols-6">
              <div className="sticker reveal flex flex-col justify-between gap-8 bg-white p-7 md:col-span-4 md:p-9">
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-extrabold">Rapide, même en 4G</h3>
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
              <div className="sticker reveal flex flex-col gap-6 bg-ink p-7 text-paper md:col-span-2 md:p-9">
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl font-extrabold">Réservations en ligne</h3>
                  <p className="leading-relaxed text-paper/85">Rendez-vous, tables ou commandes : vos clients réservent à toute heure, même quand vous êtes occupé.</p>
                </div>
                <div className="mt-auto flex flex-col gap-2" aria-hidden="true">
                  {["Coupe + brushing · mar. 10 h", "Table pour 2 · sam. 13 h", "Fraisier 8 parts · dim. 9 h"].map((t, i) => (
                    <span key={t} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink ${["bg-sky", "bg-rose", "bg-mint"][i]}`}>
                      <Check />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="sticker reveal flex flex-col gap-5 bg-white p-7 md:col-span-2">
                <h3 className="font-display text-2xl font-extrabold">Trouvé sur Google</h3>
                <p className="leading-relaxed text-muted">Référencement local et fiche Google Business soignée, pour sortir quand on cherche votre métier près de chez vous.</p>
                <div className="mt-auto flex items-center gap-2 rounded-full border-2 border-ink/15 px-4 py-2.5 text-sm text-muted" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                  boulangerie près de moi
                </div>
              </div>
              <div className="sticker reveal flex flex-col gap-5 bg-lime p-7 md:col-span-2">
                <h3 className="font-display text-2xl font-extrabold">Horaires toujours justes</h3>
                <p className="leading-relaxed">Le site affiche en direct s&apos;il est ouvert, et quand il rouvre. Plus d&apos;appels pour rien.</p>
                <span className="mt-auto flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper" aria-hidden="true">
                  <span className="size-2 rounded-full bg-emerald-400" />
                  Ouvert · ferme à 19 h
                </span>
              </div>
              <div className="sticker reveal flex flex-col gap-5 bg-white p-7 md:col-span-2">
                <h3 className="font-display text-2xl font-extrabold">Vous restez propriétaire</h3>
                <p className="leading-relaxed text-muted">Nom de domaine à votre nom, code remis à la livraison : vous êtes libre de changer de prestataire.</p>
                <span className="mt-auto w-fit rounded-lg border-2 border-ink bg-sky px-3 py-1.5 font-mono text-sm" aria-hidden="true">www.votre-commerce.fr</span>
              </div>
            </div>
          </div>
        </section>

        {/* Autres projets */}
        <section id="projets" aria-labelledby="projets-titre" className="cv mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            id="projets-titre"
            tag="Autres projets"
            tagColor="bg-mint"
            title="Au-delà des sites vitrines."
            intro="Des projets personnels pour aller plus loin : applications mobiles, comptes utilisateurs, données en ligne."
          />
          <article className="sticker reveal relative isolate grid items-center gap-12 overflow-hidden bg-[#0f172a] px-6 py-12 text-white md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:px-12 md:py-16">
            <div className="absolute -top-24 -left-24 -z-10 size-96 rounded-full blur-3xl" style={{ background: `${cs.accent.primary}55` }} aria-hidden="true" />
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
              <p className="text-sm font-semibold text-white/80">{cs.kind}</p>
              <h3 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{cs.name}</h3>
              <p className="font-display text-xl leading-snug font-bold" style={{ color: cs.accent.secondary }}>{cs.tagline}</p>
              <p className="text-lg leading-relaxed text-white/85">{cs.summary}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Points clés">
                {cs.highlights.map((f) => (
                  <li key={f} className="rounded-xl bg-white/10 px-3.5 py-1.5 text-sm ring-1 ring-white/15">{f}</li>
                ))}
              </ul>
              <p className="flex flex-wrap items-center gap-2 border-t border-white/15 pt-5 text-sm">
                {cs.stack.map((t) => (
                  <span key={t} className="rounded-md bg-white/10 px-2 py-1 font-mono text-xs">{t}</span>
                ))}
              </p>
              <Link
                href={`/projets/${cs.slug}`}
                className="inline-flex min-h-12 w-fit items-center gap-2 rounded-2xl px-6 font-bold text-[#0f172a] transition hover:-translate-y-0.5"
                style={{ background: cs.accent.secondary }}
              >
                Voir le projet en détail <Arrow />
              </Link>
            </div>
          </article>
        </section>

        {/* Qui suis-je */}
        <section id="apropos" aria-labelledby="apropos-titre" className="cv border-y-2 border-ink bg-mint">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="reveal relative mx-auto w-full max-w-sm lg:mx-0 lg:self-center">
              <div className="sticker relative aspect-[4/5] -rotate-2 overflow-hidden bg-lime">
                {site.photo ? (
                  <Image src={site.photo} alt={`Portrait de ${site.name}`} fill sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
                ) : (
                  <div className="dots flex h-full flex-col justify-between p-8" aria-hidden="true">
                    <span className="grid size-16 place-items-center rounded-2xl border-2 border-ink bg-white font-display text-4xl font-extrabold">{site.brand.charAt(0)}</span>
                    <p className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight">
                      Design.
                      <br />
                      Code.
                      <br />
                      Mise en ligne.
                    </p>
                  </div>
                )}
              </div>
              <p className="absolute -bottom-5 left-6 flex rotate-2 items-center gap-2 rounded-xl border-2 border-ink bg-white px-4 py-2 text-sm font-bold">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {site.name} · {site.area}
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <Tag>Qui suis-je</Tag>
              <h2 id="apropos-titre" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-5xl">{about.title}</h2>
              <p className="border-l-4 border-ink pl-5 font-display text-xl leading-snug font-bold md:text-2xl">{site.bio}</p>
              {about.paragraphs.map((t) => (
                <p key={t} className="text-lg leading-relaxed">{t}</p>
              ))}
              <ul className="mt-2 grid gap-4 sm:grid-cols-3">
                {about.values.map((v) => (
                  <li key={v.title} className="sticker reveal flex flex-col gap-2 bg-white p-5">
                    <h3 className="font-display text-lg font-extrabold">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{v.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Comparatif */}
        <section aria-labelledby="comparatif-titre" className="cv mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            id="comparatif-titre"
            tag="Pourquoi moi"
            tagColor="bg-lime"
            title={
              <>
                Le meilleur des <Mark>deux mondes.</Mark>
              </>
            }
            intro="La qualité d'une agence, la simplicité et le prix d'un indépendant."
          />
          <ul className="flex flex-col gap-4 md:hidden">
            {comparison.rows.map((r) => {
              const mine = r.values[r.values.length - 1];
              return (
                <li key={r.label} className="sticker flex flex-col gap-3 bg-white p-5">
                  <h3 className="font-display text-lg font-extrabold">{r.label}</h3>
                  <p className="flex items-start gap-2 rounded-xl border-2 border-ink bg-lime px-4 py-3 font-bold">
                    <Check />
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
          <div className="sticker reveal hidden overflow-hidden bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Comparaison entre un créateur de site en ligne, une agence et mes services</caption>
              <thead>
                <tr>
                  <td className="p-5 md:p-6" />
                  {comparison.columns.map((c, i) => (
                    <th key={c} scope="col" className={`p-5 font-display text-lg font-extrabold md:p-6 ${i === comparison.columns.length - 1 ? "border-l-2 border-ink bg-lime" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((r) => (
                  <tr key={r.label} className="border-t-2 border-ink/10">
                    <th scope="row" className="p-5 font-semibold md:p-6">{r.label}</th>
                    {r.values.map((v, i) => {
                      const mine = i === r.values.length - 1;
                      return (
                        <td key={i} className={`p-5 md:p-6 ${mine ? "border-l-2 border-ink bg-lime font-bold" : "text-muted"}`}>
                          {mine ? (
                            <span className="flex items-start gap-2">
                              <Check />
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
        <section id="offres" aria-labelledby="offres-titre" className="cv border-y-2 border-ink bg-sky">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              id="offres-titre"
              tag="Offres"
              title={
                <>
                  Des prix clairs, <Mark color="text-white">fixés à l&apos;avance.</Mark>
                </>
              }
              intro="Trois offres, un seul interlocuteur. Le prix du devis est le prix final, payé en deux fois : 30 % à la commande, le reste à la livraison."
            />
            {launchOffer.active && (
              <div className="sticker reveal mb-12 flex flex-col gap-4 bg-lime p-6 sm:flex-row sm:items-center md:p-7 lg:-rotate-[0.6deg]">
                <Sparkle className="size-10 shrink-0 text-ink" />
                <div className="flex flex-col gap-1">
                  <p className="font-display text-xl font-extrabold md:text-2xl">{launchOffer.title}</p>
                  <p className="leading-relaxed">{launchOffer.text}</p>
                </div>
                <a href="#contact" className="shrink-0 rounded-2xl border-2 border-ink bg-white px-5 py-3 text-center font-bold transition-colors hover:bg-ink hover:text-paper sm:ml-auto">
                  J&apos;en profite
                </a>
              </div>
            )}
            <div className="grid items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
              {offers.map((o) => (
                <article
                  key={o.name}
                  className={`sticker reveal relative flex flex-col gap-6 p-7 md:p-8 ${o.featured ? "bg-ink text-paper shadow-[6px_6px_0_var(--color-orange)] lg:-my-4 lg:-rotate-1 lg:py-12" : "bg-white"}`}
                >
                  {o.badge && (
                    <span className="absolute -top-4 right-6 rotate-3 rounded-xl border-2 border-ink bg-lime px-3 py-1 text-sm font-bold text-ink">{o.badge}</span>
                  )}
                  <h3 className="font-display text-2xl font-extrabold">{o.name}</h3>
                  <p className={o.featured ? "text-paper/85" : "text-muted"}>{o.pitch}</p>
                  <p className="flex flex-col">
                    {o.unit && <span className={`text-sm ${o.featured ? "text-paper/85" : "text-muted"}`}>{o.unit}</span>}
                    <span className="font-display text-5xl font-extrabold tracking-tight">{o.price}</span>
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
                    className={`mt-auto rounded-2xl border-2 px-6 py-3.5 text-center font-bold ${o.featured ? "btn-primary border-ink" : "border-ink bg-white transition-colors hover:bg-lime"}`}
                  >
                    {o.cta}
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-16 flex flex-col gap-5">
              <h3 className="font-display text-2xl font-extrabold">En option</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {options.map((o) => (
                  <article key={o.name} className="sticker reveal flex flex-col gap-3 bg-white p-6 md:p-7">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-display text-xl font-extrabold">{o.name}</h4>
                      <p className="text-sm text-muted">
                        {o.unit} <span className="font-display text-2xl font-extrabold text-ink">{o.price}</span>
                      </p>
                    </div>
                    <p className="leading-relaxed text-muted">{o.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <ul className="mt-14 flex flex-wrap justify-center gap-3" aria-label="Mes engagements">
              {guarantees.map((g) => (
                <li key={g} className="flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-semibold">
                  <span className="text-accent"><Check /></span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Méthode */}
        <section id="methode" aria-labelledby="methode-titre" className="cv mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            id="methode-titre"
            tag="Méthode"
            tagColor="bg-rose"
            title={
              <>
                Simple, du premier appel à la <Mark>mise en ligne.</Mark>
              </>
            }
          />
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <span className="absolute top-8 right-[12%] left-[12%] hidden border-t-2 border-dashed border-ink lg:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative flex flex-col gap-4">
                <span className={`grid size-16 place-items-center rounded-full border-2 border-ink font-display text-2xl font-extrabold shadow-[3px_3px_0_var(--color-ink)] lg:mx-auto ${stepBg[i]}`}>
                  {i + 1}
                </span>
                <div className="sticker flex flex-1 flex-col gap-2 bg-white p-6">
                  <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                  <p className="leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-titre" className="cv border-t-2 border-ink bg-rose">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
            <div className="flex flex-col gap-5">
              <Tag>Questions fréquentes</Tag>
              <h2 id="faq-titre" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-5xl">Vous vous demandez peut-être…</h2>
              <p>
                Une autre question ? <a href={`mailto:${site.email}`} className="font-bold underline decoration-2 underline-offset-4">Écrivez-moi</a>.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {faq.map((f) => (
                <details key={f.q} className="sticker group bg-white px-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-bold">
                    {f.q}
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-lime font-bold transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-titre" className="dots border-y-2 border-ink bg-lime">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-28">
            <div className="flex flex-col gap-6">
              <Tag>Contact</Tag>
              <h2 id="contact-titre" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl">
                Parlons de votre <Mark color="text-white">projet.</Mark>
              </h2>
              <p className="text-lg leading-relaxed">
                Dites-m&apos;en un peu plus sur votre activité. Je vous réponds sous 24 h ouvrées avec un premier avis et, si vous le souhaitez,
                un créneau pour en discuter.
              </p>
              <ul className="flex flex-col gap-3 font-semibold">
                {["Premier échange gratuit et sans engagement", "Devis au prix fixe sous 5 jours", "Site en ligne en " + site.delay].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <a href={`mailto:${site.email}`} className="font-bold underline decoration-2 underline-offset-4">{site.email}</a>
                <span>{site.area}</span>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-3 font-display text-3xl font-extrabold">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-lime text-2xl text-ink">{site.brand.charAt(0)}</span>
                {site.brand}
              </p>
              <p className="text-sm text-paper/80">{site.role} · {site.area}</p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <a href="#contact" className="btn-primary inline-flex w-fit items-center gap-2 rounded-2xl border-2 border-paper px-6 py-3 font-bold">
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
          <div className="flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs leading-relaxed text-paper/80">
            <p>
              © 2026 {site.brand}. Photos des démos : Unsplash —{" "}
              {projects.map((p, i) => (
                <span key={p.photo.page}>
                  <a href={p.photo.page} className="underline underline-offset-2 hover:text-paper">{p.photo.credit}</a>
                  {i < projects.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
            <nav aria-label="Informations légales" className="flex gap-6">
              <Link href="/mentions-legales" className="underline-offset-2 hover:text-paper hover:underline">Mentions légales</Link>
              <Link href="/confidentialite" className="underline-offset-2 hover:text-paper hover:underline">Confidentialité</Link>
            </nav>
          </div>
        </div>
      </footer>

      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
