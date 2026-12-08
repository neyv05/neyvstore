# Déploiement statique sur Render — NEYVSTORE

Utilisez un **Static Site**, pas un Web Service : le site ne lance aucun serveur Node en production.

## 1. Publier le dépôt

Poussez le projet sur un dépôt Git accessible par Render. Ne commitez pas de fichier `.env` ni de `node_modules/`.

## 2. Créer le Static Site

Dans le tableau de bord Render, choisissez **New → Static Site**, puis connectez le dépôt.

| Réglage | Valeur |
|---|---|
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Node version | `22.14.0` ou supérieur |

Ajoutez `VITE_SITE_URL` dans les variables d'environnement de build avec l'origine du domaine public, par exemple `https://votredomaine.com`. Cette valeur génère les URL canoniques, le sitemap et les données structurées. Sans elle, aucun domaine n'est ajouté automatiquement.

## 3. Vérifier le site

Après le déploiement, vérifiez la page d'accueil, `/mentions-legales/`, la page 404 et les liens de contact WhatsApp. Pour un domaine personnalisé, configurez-le dans **Custom Domains** ; si l'origine change, mettez à jour `VITE_SITE_URL` et redéployez.

Les nouveaux déploiements reconstruisent les fichiers statiques à chaque mise à jour du dépôt. Aucun processus Node, point de santé, clé Gemini ou stockage persistant n'est requis.
