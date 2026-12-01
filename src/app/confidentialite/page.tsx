import type { Metadata } from "next";
import { LegalBlock, LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Confidentialité — ${site.brand}`,
};

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité">
      <LegalBlock title="Ce que je collecte">
        <p>
          Uniquement ce que vous saisissez dans le formulaire de contact : votre nom, votre email, le nom de votre activité et votre
          message. Ces informations servent seulement à vous répondre et à préparer votre devis.
        </p>
        <p>
          Selon la configuration, le message est transmis soit par votre propre logiciel de messagerie, soit par le service Web3Forms, qui
          me le fait suivre par email.
        </p>
      </LegalBlock>
      <LegalBlock title="Ce que je ne fais pas">
        <p>Ce site n&apos;utilise ni cookies publicitaires, ni outil de suivi des visiteurs. Vos données ne sont jamais vendues ni partagées à des fins commerciales.</p>
      </LegalBlock>
      <LegalBlock title="Durée de conservation">
        <p>Les échanges sont conservés le temps du projet, puis au maximum 3 ans après notre dernier contact, sauf obligation légale (factures).</p>
      </LegalBlock>
      <LegalBlock title="Vos droits">
        <p>
          Vous pouvez à tout moment demander l&apos;accès, la correction ou la suppression de vos données en écrivant à{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi saisir la CNIL (cnil.fr).
        </p>
      </LegalBlock>
    </LegalPage>
  );
}
