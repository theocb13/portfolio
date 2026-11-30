import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";

// Renvoie le chemin public d'une capture si le fichier existe (vérifié au build), sinon null.
export function shot(slug: string, kind: "desktop" | "mobile"): string | null {
  const file = `/work/${slug}-${kind}.webp`;
  return existsSync(path.join(process.cwd(), "public", file)) ? file : null;
}

export function BrowserFrame({
  src,
  host,
  sizes,
  priority = false,
  fallback,
}: {
  src: string | null;
  host: string;
  sizes: string;
  priority?: boolean;
  fallback?: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgba(18,20,23,0.45)] ring-1 ring-ink/10">
      <div className="flex items-center gap-3 border-b border-ink/10 bg-[#fbfaf7] px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1.5 truncate rounded-md bg-stone px-3 py-1 text-[11px] text-muted">
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          {host}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] bg-stone">
        {src ? (
          <Image src={src} alt="" fill sizes={sizes} priority={priority} className="object-cover object-top" />
        ) : (
          fallback
        )}
      </div>
    </div>
  );
}

export function PhoneFrame({ src, alt = "", sizes, className = "" }: { src: string | null; alt?: string; sizes: string; className?: string }) {
  return (
    <div className={`rounded-[2.2rem] bg-ink p-[7px] shadow-[0_30px_60px_-20px_rgba(18,20,23,0.55)] ring-1 ring-white/10 ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.8rem] bg-stone">
        {src && <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />}
        <span className="absolute top-2 left-1/2 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-ink" aria-hidden="true" />
      </div>
    </div>
  );
}
