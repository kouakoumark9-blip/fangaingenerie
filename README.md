# FANGA — Site vitrine (Next.js 16, App Router, TypeScript, Tailwind v4)

## Installation et lancement
```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Où modifier le contenu
| Quoi | Fichier |
|---|---|
| Coordonnées, horaires, `// TODO: à confirmer` | `src/data/company.ts` |
| 8 domaines et maintenance | `src/data/services.ts` |
| Secteurs | `src/data/sectors.ts` |
| Mentions légales / confidentialité (à compléter) | `src/app/mentions-legales`, `src/app/politique-de-confidentialite` |

Base : template du site FANGA GROUP (sitefanga). Photos des domaines : Pexels.

## Mise en ligne (GitHub Pages)
Adresse : https://kouakoumark9-blip.github.io/fangaingenerie/

Chaque envoi sur `main` reconstruit et met en ligne le site (`.github/workflows`).
Réglage à faire une seule fois : **Settings → Pages → Source : GitHub Actions**.
Sur GitHub Pages, le formulaire de devis passe par WhatsApp (pas d'envoi d'e-mail).

## Déploiement sur Vercel (facultatif, pour les devis par e-mail)
1. Poussez le dossier sur un dépôt GitHub.
2. vercel.com → **Add New… → Project** → importez le dépôt (framework Next.js détecté, aucun réglage de build).
3. **Settings → Environment Variables** : ajoutez celles de `.env.example` (au minimum `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`), puis **Deploy**.
4. **E-mail Resend** : sur resend.com, ajoutez et vérifiez votre domaine (enregistrements DNS SPF/DKIM), puis renseignez `RESEND_FROM="FANGA <devis@votre-domaine>"`. Sans domaine vérifié, Resend n'envoie qu'à l'adresse du compte Resend.
5. **Nom de domaine** : Project → **Settings → Domains → Add** → saisissez `www.votre-domaine.ci`.
   - Chez votre registrar, créez `CNAME www → cname.vercel-dns.com` (ou la valeur affichée par Vercel) et, pour le domaine nu, un enregistrement `A @ → 76.76.21.21`.
   - Attendez la validation (quelques minutes à 48 h) : le HTTPS est automatique.
   - Mettez `NEXT_PUBLIC_SITE_URL` à l'URL finale et redéployez.
6. Après mise en ligne : soumettez `https://votre-domaine/sitemap.xml` dans Google Search Console, et testez l'envoi d'un devis réel.
7. Option anti-spam renforcé : Vercel → Firewall → règle de limitation de débit sur `/api/devis`.

## À fournir
- Logo original (SVG ou grand PNG) : l'actuel est extrait de la photo du roll-up.
- Confirmation des coordonnées et horaires (`src/data/company.ts`).
- Photo de l'équipe technique et photos de réalisations.
- Informations légales : forme juridique, RCCM, compte contribuable, directeur de publication, hébergeur.
