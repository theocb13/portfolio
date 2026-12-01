"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// Si une clé Web3Forms (gratuite) est définie sur Vercel, les messages arrivent directement par email.
// Sinon, le formulaire ouvre le logiciel de messagerie du visiteur avec le message pré-rempli.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const projectTypes = ["Site vitrine", "Site avec réservation ou commande", "Refonte d'un site existant", "Autre"];

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3.5 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // champ piège anti-spam

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const type = String(data.get("type") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (WEB3FORMS_KEY) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Nouveau projet : ${business || name}`,
            from_name: site.brand,
            name,
            email,
            entreprise: business,
            projet: type,
            message,
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `Projet de site : ${business || name}`;
    const header = [`Nom : ${name}`, `Email : ${email}`, ...(business ? [`Activité : ${business}`] : []), `Projet : ${type}`];
    const body = `${header.join("\n")}\n\n${message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-3xl bg-white p-8">
        <p className="font-display text-3xl font-bold">Merci, c&apos;est bien reçu !</p>
        <p className="text-lg text-muted">Je vous réponds sous 24 h ouvrées avec mes premières questions.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-3xl bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 font-medium">
          Votre nom
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-2 font-medium">
          Votre email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 font-medium">
        Votre activité <span className="sr-only">(facultatif)</span>
        <input name="business" autoComplete="organization" placeholder="Ex. : fleuriste à Marseille" className={field} />
      </label>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 font-medium">Votre projet</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block rounded-full border border-ink/15 px-4 py-2.5 text-[15px] transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink/40">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2 font-medium">
        Votre message
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Parlez-moi de votre activité et de ce que vous attendez de votre site."
          className={field}
        />
      </label>
      <div aria-hidden="true" className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-accent px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
      </button>
      <p aria-live="polite" className="text-[15px] text-muted">
        {status === "mailto" && (
          <>
            Votre messagerie s&apos;est ouverte avec le message prêt à partir. Rien ne s&apos;est passé ? Écrivez-moi à{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">{site.email}</a>.
          </>
        )}
        {status === "error" && (
          <>
            L&apos;envoi a échoué. Réessayez ou écrivez-moi à{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-2">{site.email}</a>.
          </>
        )}
        {status === "idle" && "Réponse sous 24 h ouvrées. Devis gratuit et sans engagement."}
      </p>
    </form>
  );
}
