# Funnel Manager

Site bilingue (français / anglais), pensé d'abord pour le téléphone.

## État d'avancement

- **Phase 1 (en cours)** : accueil, guide interactif, page des 3 abonnements (FCFA / USD / EUR), inscription et connexion, tableau de bord de départ, pages légales provisoires.
- Phases suivantes : voir le plan (ebooks, boutiques, paiements, connecteurs, gérant IA...).

## Lancer le site sur ton ordinateur

```
npm install
npm run dev
```

Puis ouvre http://localhost:3000.

## Activer l'inscription et la connexion (une seule fois)

1. Crée un projet gratuit sur supabase.com.
2. Dans le projet : `SQL Editor` > colle le contenu de `supabase/migrations/001_profiles.sql` > `Run`.
3. Copie `.env.example` en `.env.local`, puis remplis `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase > Project Settings > API).
4. Relance `npm run dev`.

## Où modifier quoi

| Je veux changer... | Fichier |
|---|---|
| Les textes (français) | `app/[lang]/dictionaries/fr.json` |
| Les textes (anglais) | `app/[lang]/dictionaries/en.json` |
| Les prix et limites des abonnements | `lib/plans.ts` |
| Les couleurs | classes `teal` / `amber` dans les fichiers de `components/` et `app/` |

## Note technique (cet ordinateur)

Une règle de sécurité Windows bloque le compilateur natif de Next.js. Le projet utilise donc :
le compilateur WebAssembly (`@next/swc-wasm-nodejs`), le mode `--webpack`, et Tailwind CSS 3.
Après un `npm install` sur cet ordinateur, si Next.js dit « Failed to load SWC binary », copie le dossier
`node_modules/@next/swc-wasm-nodejs` vers `node_modules/next/wasm/@next/swc-wasm-nodejs`.
Sur Vercel (mise en ligne), ce détour n'est pas nécessaire.

## Sécurité

- Le fichier `.env.local` ne doit jamais être partagé ni publié (il est exclu de git).
- Les clés secrètes (IA, paiement) ne vont jamais dans le code visible, seulement dans `.env.local` puis dans les variables d'environnement de Vercel.
