# Déploiement statique sur LWS cPanel — NEYVSTORE

Le site est servi comme des fichiers statiques. Il ne nécessite ni application Node.js, ni Passenger, ni clé Gemini.

## 1. Construire le site

Sur votre ordinateur, à la racine du projet :

```powershell
npm ci
$env:VITE_SITE_URL = 'https://votredomaine.com'
npm run build
```

Utilisez l'adresse publique réelle du site pour `VITE_SITE_URL`. Elle sert à générer les URL canoniques, le sitemap et les données structurées. Si vous ne la connaissez pas encore, omettez la variable et reconstruisez le site après avoir choisi le domaine.

La sortie à publier se trouve dans `dist/`.

## 2. Envoyer les fichiers

Dans cPanel (Gestionnaire de fichiers) ou par FTP, envoyez **le contenu de `dist/`** dans le répertoire web du domaine, généralement `public_html/` :

```text
public_html/
  index.html
  404.html
  robots.txt
  sitemap.xml                 (si VITE_SITE_URL est défini)
  .htaccess
  mentions-legales/
    index.html
  assets/
  logo.svg
```

Le serveur n'a pas besoin de `node_modules/`, du code source, de `package.json` ou d'un fichier `.env`.

## 3. HTTPS et vérification

Activez le certificat SSL du domaine dans cPanel. Vérifiez ensuite :

1. `https://votredomaine.com/` affiche la page d'accueil.
2. `https://votredomaine.com/mentions-legales/` affiche les mentions légales, y compris lors d'un accès direct.
3. Une URL inexistante affiche la page 404.
4. Les boutons de contact ouvrent WhatsApp avec un message prérempli.

Après chaque modification, reconstruisez le projet puis remplacez les fichiers publiés par le nouveau contenu de `dist/`.
