import type { Metadata } from "next";
import { LegalBlock, LegalPage } from "@/components/LegalPage";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Mentions légales — ${site.brand}`,
};

export default function MentionsLegales() {
  const editor = [
    legal.fullName,
    legal.status,
    legal.siren && `SIREN : ${legal.siren}`,
    legal.ape && `Code APE : ${legal.ape}`,
    legal.register,
    legal.address && `Adresse : ${legal.address}`,
    legal.vat,
  ].filter(Boolean);

  return (
    <LegalPage title="Mentions légales">
      <LegalBlock title="Éditeur du site">
        <p>
          Le site {site.brand} est édité par :
          {editor.map((l) => (
            <span key={l as string} className="block">{l}</span>
          ))}
          <span className="block">
            Contact : <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </p>
        <p>Directeur de la publication : {legal.fullName || site.name}.</p>
      </LegalBlock>
      <LegalBlock title="Hébergement">
        <p>
          {legal.host.name}, {legal.host.address}. <a href={legal.host.site}>{legal.host.site.replace("https://", "")}</a>
        </p>
      </LegalBlock>
      <LegalBlock title="Propriété intellectuelle">
        <p>
          Les textes, le design et le code de ce site sont la propriété de leur auteur, sauf mention contraire. Les photos utilisées dans
          les sites de démonstration proviennent d&apos;Unsplash et sont créditées en bas de la page d&apos;accueil.
        </p>
        <p>Les entreprises présentées dans les démonstrations sont fictives.</p>
      </LegalBlock>
      <LegalBlock title="Données personnelles">
        <p>
          Voir la page <a href="/confidentialite">Confidentialité</a>.
        </p>
      </LegalBlock>
    </LegalPage>
  );
}
