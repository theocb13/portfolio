import Image from "next/image";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import { faq, offers, projects, sideProjects, site, steps, type Project } from "@/lib/site";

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

function BrowserMock({ p }: { p: Project }) {
  const host = new URL(p.url).host;
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_24px_60px_-30px_rgba(18,20,23,0.45)]">
      <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="truncate rounded-full bg-stone px-3 py-1 text-xs text-muted">{host}</span>
      </div>
      <div className="relative isolate aspect-[16/10]" style={{ background: p.theme.bg, color: p.theme.bg }}>
        <Image src={p.photo.src} alt="" fill sizes="(min-width: 768px) 560px, 100vw" quality={60} className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: `${p.theme.fg}a6` }} aria-hidden="true" />
        <div className="flex h-full flex-col justify-between p-5 md:p-7">
          <p className="font-serif text-lg font-semibold">{p.name}</p>
          <div className="flex flex-col gap-3">
            <p className="max-w-[16ch] font-serif text-3xl leading-[1.05] font-semibold md:text-4xl">{p.headline}</p>
            <span className="w-fit rounded-full px-4 py-2 text-xs font-semibold text-white" style={{ background: p.theme.accent }}>
              {p.features[0]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Maquette de l'application CompassSport (le dépôt est privé) : reprend sa palette et ses écrans.
function PhoneMock() {
  const clubs = [
    { name: "Padel Club Prado", meta: "4 terrains · 1,2 km", sport: "Padel", open: true },
    { name: "Futsal Saint-Loup", meta: "6 terrains · 3,4 km", sport: "Futsal", open: true },
    { name: "Padel Euromed", meta: "8 terrains · 4,1 km", sport: "Padel", open: false },
  ];
  return (
    <div aria-hidden="true" className="mx-auto w-[260px] rounded-[2.6rem] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(18,20,23,0.6)]">
      <div className="relative overflow-hidden rounded-[2.1rem] bg-[#f7f8fa] text-[#0f172a]">
        <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-ink" />
        <div className="flex flex-col gap-3 px-4 pt-3 pb-16">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold">CompassSport</span>
            <span className="grid size-7 place-items-center rounded-full bg-[#4f46e5] text-[10px] font-bold text-white">T</span>
          </div>
          <div className="rounded-xl bg-white px-3 py-2 text-[11px] text-[#5c606b] ring-1 ring-[#e8e9ee]">Rechercher un club, un quartier…</div>
          <div className="flex gap-1.5 text-[10px] font-semibold">
            <span className="rounded-full bg-[#0f172a] px-2.5 py-1 text-white">Tous</span>
            <span className="rounded-full bg-[#4f46e5] px-2.5 py-1 text-white">Padel</span>
            <span className="rounded-full bg-[#c4f82a] px-2.5 py-1 text-[#0f172a]">Futsal</span>
            <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#e8e9ee]">Ouvert</span>
          </div>
          <div className="relative h-24 overflow-hidden rounded-xl bg-[#e6ebf2]">
            <svg viewBox="0 0 220 96" className="h-full w-full">
              <path d="M0 70 C40 60 70 80 110 68 S180 56 220 64 V96 H0Z" fill="#cfdcf0" />
              <path d="M10 20 H210 M60 0 V96 M150 0 V96 M0 45 C80 40 140 50 220 42" stroke="#fff" strokeWidth="5" fill="none" />
              <circle cx="72" cy="34" r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <circle cx="140" cy="28" r="6" fill="#c4f82a" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="168" cy="52" r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <circle cx="104" cy="50" r="5" fill="#0f172a" stroke="#fff" strokeWidth="2" />
            </svg>
          </div>
          <ul className="flex flex-col gap-2">
            {clubs.map((c) => (
              <li key={c.name} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 ring-1 ring-[#e8e9ee]">
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg text-[13px] ${c.sport === "Padel" ? "bg-[#4f46e5]" : "bg-[#c4f82a]"}`}>{c.sport === "Padel" ? "🎾" : "⚽"}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold">{c.name}</span>
                  <span className="block text-[10px] text-[#5c606b]">{c.meta}</span>
                </span>
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${c.open ? "bg-[#4f46e5]/10 text-[#4338ca]" : "bg-[#e8e9ee] text-[#5c606b]"}`}>{c.open ? "Ouvert" : "Fermé"}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute inset-x-6 bottom-3 flex justify-around rounded-full bg-[#0f172a] py-2.5 text-[9px] font-semibold text-white/70">
          <span className="text-white">Clubs</span>
          <span>Carte</span>
          <span>Stats</span>
          <span>Profil</span>
        </div>
      </div>
    </div>
  );
}

const proofs = [
  { value: "100/100", label: "Performance Lighthouse mobile" },
  { value: site.delay, label: "De l'idée à la mise en ligne" },
  { value: "Prix fixe", label: "Devis clair, sans surprise" },
];

export default function Home() {
  const socials = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Malt", href: site.links.malt },
  ].filter((s) => s.href);

  return (
    <>
      <Header />

      <main id="top">
        {/* Hero */}
        <section className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-16 pb-16 md:px-8 md:pt-28 md:pb-24">
          <p className="flex w-fit items-center gap-2.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-600" />
            </span>
            Disponible pour de nouveaux projets · {site.area}
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl lg:text-[5.5rem]">
            Des sites web qui font venir des{" "}
            <span className="relative whitespace-nowrap">
              <span className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.38em] bg-lime" aria-hidden="true" />
              clients.
            </span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Je suis {site.name}, {site.role.toLowerCase()}. Je crée des sites rapides et sur mesure pour les commerces, artisans et
            indépendants : réservation en ligne, horaires, référencement local. Vous vous concentrez sur votre métier, je m&apos;occupe du reste.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-accent px-7 py-4 font-semibold text-white transition-colors hover:bg-accent-dark">
              Demander un devis gratuit
            </a>
            <a href="#realisations" className="rounded-full border border-ink/15 bg-white px-7 py-4 font-semibold hover:border-ink/40">
              Voir mes réalisations
            </a>
          </div>
          <ul className="grid gap-6 border-t border-ink/10 pt-10 sm:grid-cols-3">
            {proofs.map((p) => (
              <li key={p.label} className="flex flex-col gap-1">
                <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">{p.value}</p>
                <p className="text-muted">{p.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Réalisations */}
        <section id="realisations" className="border-y border-ink/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-12 flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Réalisations</p>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Testez-les comme vos clients.</h2>
              <p className="text-lg text-muted">
                Quatre sites de démonstration pour des entreprises fictives, entièrement fonctionnels : réservation, commande, devis. Ouvrez-les sur votre téléphone.
              </p>
            </div>
            <div className="grid gap-12 md:grid-cols-2 md:gap-8">
              {projects.map((p) => (
                <article key={p.name} className="flex flex-col gap-6">
                  <a href={p.url} tabIndex={-1} aria-hidden="true" className="block transition-transform duration-300 hover:-translate-y-1">
                    <BrowserMock p={p} />
                  </a>
                  <div className="flex flex-col gap-3">
                    <p className="text-sm font-semibold text-muted">{p.kind} · démo</p>
                    <h3 className="font-display text-3xl font-bold tracking-tight">{p.name}</h3>
                    <p className="leading-relaxed text-muted">{p.summary}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Fonctionnalités">
                      {p.features.map((f) => (
                        <li key={f} className="rounded-full bg-stone px-3 py-1.5 text-sm">{f}</li>
                      ))}
                    </ul>
                    <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                      <a href={p.url} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-dark">
                        Voir le site <Arrow />
                      </a>
                      <a href={p.repo} className="inline-flex items-center gap-1.5 font-semibold text-muted hover:text-ink">
                        Code source <Arrow />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Autres projets */}
        <section id="projets" aria-labelledby="projets-titre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Autres projets</p>
            <h2 id="projets-titre" className="font-display text-4xl font-bold tracking-tight md:text-6xl">Au-delà des sites vitrines.</h2>
            <p className="text-lg text-muted">Des projets personnels pour aller plus loin : applications mobiles, comptes utilisateurs, données en ligne.</p>
          </div>
          {sideProjects.map((p) => (
            <article key={p.name} className="grid items-center gap-12 overflow-hidden rounded-3xl bg-stone px-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:px-12">
              <PhoneMock />
              <div className="flex flex-col gap-5">
                <p className="text-sm font-semibold text-muted">{p.kind}</p>
                <h3 className="font-display text-4xl font-bold tracking-tight">{p.name}</h3>
                <p className="text-lg leading-relaxed text-muted">{p.summary}</p>
                <ul className="flex flex-wrap gap-2" aria-label="Fonctionnalités">
                  {p.features.map((f) => (
                    <li key={f} className="rounded-full bg-white px-3 py-1.5 text-sm">{f}</li>
                  ))}
                </ul>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/10 pt-5 text-sm">
                  <span className="font-semibold">Stack</span>
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-md bg-ink px-2 py-1 font-mono text-xs text-paper">{t}</span>
                  ))}
                </p>
                {p.link && (
                  <a href={p.link.href} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-dark">
                    {p.link.label} <Arrow />
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* Offres */}
        <section id="offres" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Offres</p>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Des prix clairs, fixés à l&apos;avance.</h2>
            <p className="text-lg text-muted">Le prix du devis est le prix final. Paiement en deux fois : 30 % à la commande, le reste à la mise en ligne.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {offers.map((o) => (
              <article
                key={o.name}
                className={`flex flex-col gap-6 rounded-3xl p-7 md:p-8 ${o.featured ? "bg-ink text-paper" : "border border-ink/10 bg-white"}`}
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
        </section>

        {/* Méthode */}
        <section id="methode" className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-12 flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold tracking-[0.14em] text-lime uppercase">Méthode</p>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Simple, du premier appel à la mise en ligne.</h2>
            </div>
            <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-3 border-t border-paper/20 pt-6">
                  <span className="font-display text-lg font-bold text-lime">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-paper/75">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-28">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Questions fréquentes</p>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Vous vous demandez peut-être…</h2>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-ink/10 bg-stone">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr] md:px-8 md:py-28">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Contact</p>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Parlons de votre projet.</h2>
              <p className="text-lg leading-relaxed text-muted">
                Dites-m&apos;en un peu plus sur votre activité. Je vous réponds sous 24 h ouvrées avec un premier avis et, si vous le souhaitez,
                un créneau pour en discuter.
              </p>
              <address className="flex flex-col gap-2 text-lg not-italic">
                <a href={`mailto:${site.email}`} className="font-semibold hover:text-accent">{site.email}</a>
                <span className="text-muted">{site.area}</span>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-display text-3xl font-bold">{site.brand}</p>
              <p className="text-sm text-paper/70">{site.role} · {site.area}</p>
            </div>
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
          <p className="border-t border-paper/15 pt-6 text-xs leading-relaxed text-paper/60">
            © 2026 {site.brand}. Photos des démos : Unsplash —{" "}
            {projects.map((p, i) => (
              <span key={p.photo.page}>
                <a href={p.photo.page} className="underline underline-offset-2 hover:text-paper">{p.photo.credit}</a>
                {i < projects.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
