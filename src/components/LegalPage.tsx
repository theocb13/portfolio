import SubHeader from "@/components/SubHeader";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SubHeader back="/" label="Accueil" />
      <main className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <div className="mt-10 flex flex-col gap-10">{children}</div>
      </main>
    </>
  );
}

export function LegalBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-ink/10 pt-8">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="flex flex-col gap-3 leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">{children}</div>
    </section>
  );
}
