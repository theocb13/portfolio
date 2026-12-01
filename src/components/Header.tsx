"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#realisations", label: "Réalisations", sub: "Quatre démos à tester" },
  { href: "#offres", label: "Offres", sub: "Des prix fixés à l'avance" },
  { href: "#apropos", label: "Qui suis-je", sub: "Un seul interlocuteur" },
  { href: "#faq", label: "Questions", sub: "Tout ce qu'on me demande" },
  { href: "#contact", label: "Contact", sub: "Parlons de votre projet" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Menu ouvert : on bloque le défilement et Échap le referme.
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full bg-white py-2 pr-2 pl-3 text-night shadow-[0_10px_30px_-15px_rgba(11,16,32,0.5)] ring-1 ring-black/5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-night text-lg text-lime">
            {site.brand.charAt(0)}
          </span>
          {site.brand}
        </a>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hidden min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:inline-flex"
          >
            Demander un devis
          </a>
          <button
            ref={button}
            type="button"
            className="flex min-h-11 items-center gap-3 rounded-full bg-night px-4 text-sm font-semibold text-paper"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 w-5 rotate-45" : "top-0 w-5"}`} />
              <span className={`absolute left-0 h-0.5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 w-5 -rotate-45" : "top-2.5 w-3"}`} />
            </span>
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="menu"
        aria-label="Navigation principale"
        className={`fixed inset-0 flex flex-col justify-center overflow-y-auto bg-night/95 px-6 pt-24 pb-10 text-paper backdrop-blur-lg transition-[opacity,visibility] duration-500 md:px-16 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ol className="mx-auto flex w-full max-w-6xl flex-col gap-2 md:gap-1">
          {links.map((l, i) => (
            <li
              key={l.href}
              className={`transition-[transform,opacity] duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <a href={l.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 md:gap-6">
                <span className="font-serif text-lg text-paper/70 md:text-2xl">0{i + 1}</span>
                <span className="flex flex-col">
                  <span className="menu-link font-display text-5xl leading-[1.05] md:text-8xl">{l.label}</span>
                  <span className="font-serif text-base text-paper/70 md:text-xl">{l.sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-12 flex w-full max-w-6xl flex-wrap gap-x-8 gap-y-2 text-sm text-paper/75">
          <a href={`mailto:${site.email}`} className="hover:text-lime">{site.email}</a>
          <span>{site.area}</span>
        </p>
      </nav>
    </header>
  );
}
