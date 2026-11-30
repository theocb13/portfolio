# Portfolio Théo.dev

Site portfolio de développeur web freelance (Next.js 16, Tailwind CSS 4).

## Modifier le contenu

Tout le texte modifiable (email, liens, offres, prix, réalisations, FAQ) est dans `src/lib/site.ts`.

## Formulaire de contact

Par défaut, le formulaire ouvre la messagerie du visiteur avec le message pré-rempli.
Pour recevoir les messages directement par email : créer une clé gratuite sur web3forms.com,
puis ajouter la variable `NEXT_PUBLIC_WEB3FORMS_KEY` dans les réglages du projet Vercel et redéployer.

## Développement

```bash
npm install
npm run dev
```
