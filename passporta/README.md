
# PassPorta — Générateur de DPP avec comptes + PRO

## Fonctionnalités
- Création de compte (email + mot de passe), connexion
- Création/gestion de DPP (avec image intégrée en base64)
- Version **Gratuite** : création + prévisualisation (pas de téléchargement)
- Version **PRO** : **téléchargements HTML illimités**
- Paiement par **Stripe Checkout** (19,99 €/mois via `STRIPE_PRICE_ID`)
- Webhook Stripe pour activer/désactiver le plan PRO
- Mobile‑first, sans mentions “Nova” ni “digital”

## Lancer en local
```bash
cp .env.example .env
# Éditez .env avec vos clés Stripe et NEXTAUTH_SECRET
npm install
npm run prisma:push
npm run dev
```

## Déployer
- **Vercel** recommandé (Next.js + API Routes + Webhooks).
- Renseignez les variables d’environnement :
  - `DATABASE_URL=file:./dev.db`
  - `NEXTAUTH_SECRET=...`
  - `NEXTAUTH_URL=https://votre-domaine`
  - `STRIPE_SECRET_KEY=sk_...`
  - `STRIPE_PUBLISHABLE_KEY=pk_...`
  - `STRIPE_PRICE_ID=price_...` (créez un prix à 19,99 € / mois dans Stripe)
  - `STRIPE_WEBHOOK_SECRET=whsec_...` (après avoir créé l’endpoint)
- Exécutez `npx prisma db push` dans un build step si nécessaire.

## Stripe — étapes
1. Dans Stripe, créez un **Produit** “PRO” avec un **Prix récurrent** 19,99 € / mois. Copiez `price_xxx` dans `STRIPE_PRICE_ID`.
2. Configurez un endpoint webhook (URL : `/api/stripe/webhook`) avec les events :
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
3. Copiez le **Signing secret** dans `STRIPE_WEBHOOK_SECRET`.

## Sécurité
- **Ne collez jamais vos clés Stripe secrètes en clair dans le code.** Utilisez `.env` / variables d’environnement.
- Les téléchargements passent par `/api/dpp/[id]/download` qui vérifie `user.plan === 'PRO'` côté serveur.

## Personnalisation du branding
- Logo : `public/logo.svg`
- Police et couleurs : `styles.css`
- Nom de marque : “PassPorta”. Remplacez si besoin — évitez juste les mots que vous souhaitez bannir.
