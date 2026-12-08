import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = resolve(projectRoot, 'dist');
const sourceHtml = await readFile(resolve(distDirectory, 'index.html'), 'utf8');

function getSiteOrigin(value) {
  if (!value) return undefined;

  const url = new URL(value);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('VITE_SITE_URL must be an origin such as https://example.com');
  }

  return url.origin;
}

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function setMetaContent(html, pattern, value) {
  let found = false;
  const result = html.replace(pattern, (tag) => {
    found = true;
    return tag.replace(/content="[^"]*"/i, `content="${escapeAttribute(value)}"`);
  });

  if (!found) {
    throw new Error(`Could not find metadata tag matching ${pattern}`);
  }

  return result;
}

function addSiteUrlsToStructuredData(html, origin) {
  if (!origin) return html;

  return html.replace(
    /<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/gi,
    (_match, attributes, contents) => {
      const data = JSON.parse(contents);
      const entries = Array.isArray(data) ? data : [data];

      for (const entry of entries) {
        if (entry && entry['@type'] === 'ProfessionalService') {
          entry.url = `${origin}/`;
          entry.image = `${origin}/og-image.jpg`;
          entry.logo = `${origin}/logo.svg`;
        }
      }

      return `<script type="application/ld+json"${attributes}>${JSON.stringify(data, null, 2)}</script>`;
    }
  );
}

function renderPage({ pathname, title, description, legal = false }, origin) {
  const pageUrl = origin ? `${origin}${pathname}` : undefined;
  let html = sourceHtml
    .replace(
      '<!-- SITE_CANONICAL -->',
      pageUrl ? `<link rel="canonical" href="${escapeAttribute(pageUrl)}" />` : ''
    )
    .replace(
      '<!-- SITE_OG_URL -->',
      pageUrl ? `<meta property="og:url" content="${escapeAttribute(pageUrl)}" />` : ''
    );

  if (origin) {
    html = html.replaceAll('content="/og-image.jpg"', `content="${origin}/og-image.jpg"`);
  }

  if (legal) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
    html = setMetaContent(html, /<meta\s+name="description"[^>]*>/i, description);
    html = setMetaContent(html, /<meta\s+property="og:title"[^>]*>/i, title);
    html = setMetaContent(html, /<meta\s+property="og:description"[^>]*>/i, description);
    html = setMetaContent(html, /<meta\s+name="twitter:title"[^>]*>/i, title);
    html = setMetaContent(html, /<meta\s+name="twitter:description"[^>]*>/i, description);
    html = html.replace(
      /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
      ''
    );
  } else {
    html = addSiteUrlsToStructuredData(html, origin);
  }

  return html;
}

const origin = getSiteOrigin(process.env.VITE_SITE_URL);
const legalTitle = 'Mentions légales | NeyvStore';
const legalDescription =
  'Consultez les informations légales de NeyvStore, entreprise de solutions informatiques, réseaux et sécurité électronique à Dakar.';
const legalDirectory = resolve(distDirectory, 'mentions-legales');

await mkdir(legalDirectory, { recursive: true });
await writeFile(
  resolve(distDirectory, 'index.html'),
  renderPage(
    {
      pathname: '/',
      title: 'NeyvStore — Informatique, réseaux & sécurité électronique à Dakar',
      description:
        'NeyvStore conçoit, installe, sécurise et maintient vos équipements informatiques, réseaux et systèmes de sécurité électronique à Dakar et environs. Un seul interlocuteur, du diagnostic à la maintenance.',
    },
    origin
  )
);
await writeFile(
  resolve(legalDirectory, 'index.html'),
  renderPage({
    pathname: '/mentions-legales/',
    title: legalTitle,
    description: legalDescription,
    legal: true,
  }, origin)
);

const sitemap = origin
  ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n  <url><loc>${origin}/mentions-legales/</loc></url>\n</urlset>\n`
  : undefined;
const robots = `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`;

await writeFile(resolve(distDirectory, 'robots.txt'), robots);
if (sitemap) {
  await writeFile(resolve(distDirectory, 'sitemap.xml'), sitemap);
}

await writeFile(
  resolve(distDirectory, '404.html'),
  `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Page introuvable | NeyvStore</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7f5ef; color: #08192a; font: 16px/1.6 Arial, sans-serif; text-align: center; }
      main { max-width: 32rem; padding: 2rem; }
      a { color: #08192a; font-weight: 700; }
    </style>
  </head>
  <body>
    <main>
      <h1>Page introuvable</h1>
      <p>Cette adresse n’existe pas ou a été déplacée.</p>
      <a href="/">Retour à l’accueil de NeyvStore</a>
    </main>
  </body>
</html>
`
);

await writeFile(
  resolve(distDirectory, '.htaccess'),
  'DirectoryIndex index.html\nErrorDocument 404 /404.html\n'
);
