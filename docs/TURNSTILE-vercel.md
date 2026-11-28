# Cloudflare Turnstile — Vercel

## Paire de clés (obligatoire)

| Variable Vercel | Contenu |
|-----------------|---------|
| `VITE_TURNSTILE_SITE_KEY` | **Site Key** du widget (publique) — rebuild nécessaire après modification |
| `TURNSTILE_SECRET_KEY` | **Secret Key du même widget** (jamais en `VITE_*`) |

Site Key actuelle du projet : `0x4AAAAAAFuXtkx9_oxTLtM5` (fichier `.env.local`).

## Domaines autorisés (Cloudflare Turnstile → widget)

- `natureclean.fr`
- `www.natureclean.fr`
- `localhost` (dev)

## Réparer après `invalid-input-secret`

1. Cloudflare Dashboard → Turnstile → widget lié à la Site Key ci-dessus → copier **Secret Key**.
2. Terminal (dans ce dossier) :

```bash
npx vercel env add TURNSTILE_SECRET_KEY production
# coller la Secret Key, Entrée
npx vercel env add TURNSTILE_SECRET_KEY preview
# même Secret Key
```

3. Redéployer : push sur `main` ou **Redeploy** sur Vercel.

## Sans Secret Key

Si `TURNSTILE_SECRET_KEY` est absente, le serveur **n’applique pas** siteverify (widget côté client toujours affiché). Réactiver la Secret Key dès que possible.