# NeyvStore

Site vitrine statique construit avec React, TypeScript, Vite et Tailwind CSS. La scène 3D du hero est rendue côté navigateur avec React Three Fiber.

## Développement

**Prérequis :** Node.js 22.14.0 ou supérieur.

```sh
npm ci
npm run dev
```

Le serveur Vite sert uniquement le développement local. Il n'y a pas de serveur Node ni d'API à déployer en production. Les demandes de contact sont préparées dans le navigateur et envoyées par WhatsApp.

## Build et prévisualisation

```sh
npm run lint
npm run build
npm run preview
```

Le site prêt à publier est généré dans `dist/`, y compris la route `/mentions-legales/`, une page 404 et `robots.txt`.

Pour générer les URL canoniques, les données structurées complètes et le sitemap, définir l'origine publique avant le build :

```powershell
$env:VITE_SITE_URL = 'https://votredomaine.com'
npm run build
```

`VITE_SITE_URL` doit être une origine (`https://domaine`, sans chemin). Sans cette variable, le site reste constructible et aucun domaine canonique ni sitemap ne sont inventés.

Voir [DEPLOIEMENT-LWS.md](./DEPLOIEMENT-LWS.md) ou [DEPLOIEMENT-RENDER.md](./DEPLOIEMENT-RENDER.md) pour publier le contenu de `dist/`.
