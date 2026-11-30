# Théo.dev · portfolio de développeur web freelance

Mon site professionnel : je crée des sites rapides et sur mesure pour les commerces, artisans et indépendants.

**[Voir le site en ligne](https://theo-dev-silk.vercel.app)**

![Aperçu du site](docs/apercu.png)

## Contenu

- Présentation et engagements (performance, délais, prix fixe)
- **Réalisations** : les démos [Maison Sève](https://github.com/theocb13/demo-salon) (salon de coiffure), [Les Mies Dorées](https://github.com/theocb13/demo-boulangerie) (boulangerie), [Le Galet](https://github.com/theocb13/demo-restaurant) (restaurant) et [Ondin](https://github.com/theocb13/demo-artisan) (plombier chauffagiste)
- **Offres et tarifs** : Vitrine, Complet et maintenance Sérénité
- **Autres projets** : l'application mobile CompassSport (React Native, Expo, Supabase), présentée dans une maquette de téléphone
- Méthode de travail en 4 étapes et FAQ
- **Formulaire de contact** : ouvre la messagerie du visiteur avec le message pré-rempli, ou envoie directement l'email si une clé [Web3Forms](https://web3forms.com) est configurée

## Performance

Lighthouse mobile : **100** en performance, accessibilité, bonnes pratiques et SEO.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, pages statiques) et React 19
- TypeScript
- Tailwind CSS 4
- Polices auto-hébergées et préchargées (`next/font`), CSS inliné, photos servies par le CDN d'Unsplash
- Hébergement sur [Vercel](https://vercel.com), redéployé à chaque push sur `main`

## Lancer en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/theocb13/portfolio.git
cd portfolio
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Pour la version de production : `npm run build` puis `npm start`.

## Modifier le contenu

Tous les textes (email, liens, offres, prix, réalisations, FAQ) sont dans `src/lib/site.ts`.

Pour recevoir les messages du formulaire directement par email : créer une clé gratuite sur web3forms.com, l'ajouter dans Vercel sous le nom `NEXT_PUBLIC_WEB3FORMS_KEY` (Settings > Environment Variables), puis redéployer.

## Crédits

Photos des démos : [Unsplash](https://unsplash.com) (licence Unsplash), photographes crédités dans le pied de page.
