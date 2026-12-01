import Link from "next/link";
import { site } from "@/lib/site";

// En-tête simple des pages secondaires : logo et lien retour.
export default function SubHeader({ back, label }: { back: string; label: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-ink text-lg text-lime">
            {site.brand.charAt(0)}
          </span>
          {site.brand}
        </Link>
        <Link href={back} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
          <span aria-hidden="true">←</span> {label}
        </Link>
      </div>
    </header>
  );
}
