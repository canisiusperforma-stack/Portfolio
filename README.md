# MAMIZARA Henri Canisius — Portfolio MLOps

Portfolio 3D premium pour un ingénieur MLOps / Machine Learning / IA.

## Stack

- **Next.js 16** (App Router), **React 19**, **JavaScript JSX** (pas de TypeScript)
- **Tailwind CSS 4**, **Three.js**, **React Three Fiber 9**, **Drei 10**
- **GSAP**, **Framer Motion**, **Lucide React**

## Démarrage

```bash
npm install
npm run dev       # http://localhost:3000
npm run verify    # lint + build
npm run build
npm run start
npm run lint
```

## Configuration avant publication

Tout le contenu éditorial est séparé du code dans `data/` :

| Fichier | Rôle |
| --- | --- |
| `data/profile.js` | Identité, titre, localisation, liens, portrait, disponibilité |
| `data/skills.js` | Catégories technologiques + statut configurable |
| `data/projects.js` | Projets + étapes du pipeline MLOps |
| `data/experiences.js` | Parcours (placeholders à renseigner) |
| `data/certifications.js` | Certifications obtenues / en préparation |

Variables d'environnement (voir `.env.example`) :

- `NEXT_PUBLIC_SITE_URL` — URL publique (SEO, sitemap, Open Graph)
- `NEXT_PUBLIC_GITHUB_USERNAME` — active le chargement depuis l'API GitHub
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — endpoint POST personnalisé (sinon `/api/contact`)

### Envoi d'email (SMTP)

Le formulaire POSTe vers `/api/contact`, qui utilise **Nodemailer**. Renseignez
`.env.local` (déjà présent, ignoré par Git) puis redémarrez le serveur :

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre-adresse@gmail.com
SMTP_PASS=mot-de-passe-application
CONTACT_FROM=votre-adresse@gmail.com
CONTACT_TO=canisius.performa@gmail.com
SMTP_TIMEOUT=10000
```

- Port **465** → `SMTP_SECURE=true` ; port **587** → `SMTP_SECURE=false` (STARTTLS).
- Avec Gmail, utilisez un **mot de passe d'application** et non le mot de passe du compte.
- `CONTACT_TO` peut rester vide : l'email du profil est utilisé par défaut.
- Tant que `SMTP_HOST`, `SMTP_USER` et `SMTP_PASS` sont vides, l'API répond `503`
  et le formulaire bascule automatiquement sur `mailto:`.
- Limitation : 5 messages par heure et par adresse IP (en mémoire).

Vérification rapide : `GET /api/contact` renvoie `{ "smtpConfigured": true|false }`.

Données renseignées depuis le CV du mémoire de fin d'études (pages I–II) :
photo (`public/images/portrait.jpg`, extraite de la page II), email
(`canisius.performa@gmail.com`), téléphone, adresse, formation
(Bac → Licence professionnelle → Master professionnel ENI Fianarantsoa) et
trois stages (SRB Vatovavy, Assemblée Nationale, Commune urbaine de Fianarantsoa).
Le projet RFM a été précisé : il porte sur le **remboursement des frais médicaux**
au sein du Service Régional du Budget Vatovavy.

Restent à renseigner uniquement si disponibles : `github`, `linkedin`, `cv`,
ainsi que les expériences professionnelles / contributions
(placeholders masqués dans `data/experiences.js`).

> Aucune expérience, certification ni résultat n'est inventé : les valeurs
> par défaut sont neutres et les états « en cours » / « planifié » sont explicites.
> Le mémoire ne contient aucune métrique de modèle mesurée — le tableau « Résultats »
> reste donc volontairement vide.

## Avancement

- [x] Phase 1 — Analyse & initialisation (socle Next.js, design system, données)
- [x] Phase 2 — Dépendances & configuration (lib, hooks, .env.example)
- [x] Phase 3 — Design system & navigation (navbar flottante, boutons magnétiques, cartes 3D, curseur, reveals)
- [x] Phase 4 — Hero 3D (sphère neuronale, nœuds orbitaux, flux de particules, GSAP, parallaxe, fallback léger)
- [x] Phase 5 — About & Skills (portrait fallback, objectifs, réseau neuronal, planètes technologiques interactives)
- [x] Phase 6 — Pipeline MLOps interactif (9 étapes, flux animés, fiches détaillées, simulation pédagogique)
- [x] Phase 7 — Galerie projets (filtres, visuels SVG originaux, 4 pages de détails statiques)
- [x] Phase 8 — Expériences, certifications, GitHub (API optionnelle + fallback) et Live Lab (4 simulations clients réelles)
- [x] Phase 9 — Contact & footer (validation, 3 stratégies d'envoi, particules, pages /about et /contact)
- [x] Phase 10 — Optimisation, responsive, SEO & tests (sitemap, robots, OG image, favicon, skip link, reduced-motion)

## Vérifications effectuées

- `npm run verify` → lint et build sans erreur (14 routes générées)
- Routes HTTP 200 : `/`, `/about`, `/contact`, `/projects`, `/projects/[slug]`
- SEO : `/robots.txt`, `/sitemap.xml` (8 URLs), `/opengraph-image` (PNG), `/icon.svg`
- Accessibilité : skip link, `id="main-content"`, focus visible, ARIA, `prefers-reduced-motion`
- Performance : scènes WebGL en import différé, DPR plafonné, repli CSS sur mobile

## Contrôle visuel recommandé avant mise en ligne

1. Ouvrir le site en navigation standard (GPU actif) pour valider la scène WebGL du Hero.
2. Tester mobile 375 px et tablette 768 px (absence de débordement horizontal).
3. Activer « réduire les animations » dans le système pour vérifier le fallback léger.
4. Renseigner les données réelles puis rejouer `npm run verify`.
