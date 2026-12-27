import { readFile, rm, writeFile } from 'node:fs/promises';

const { render } = await import('../dist-server/entry-server.js');
const siteUrl = process.env.SITE_URL?.replace(/\/$/, '');

let html = await readFile('dist/index.html', 'utf8');
html = html.replace('<!--app-html-->', () => render());

if (siteUrl) {
  const pageUrl = `${siteUrl}/`;

  html = html.replace(
    '</head>',
    `  <link rel="canonical" href="${pageUrl}" />\n    <meta property="og:url" content="${pageUrl}" />\n  </head>`,
  );

  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${pageUrl}</loc></url>\n</urlset>\n`,
  );
} else {
  console.warn('SITE_URL not set: skipping canonical, og:url and sitemap.xml');
}

const sitemapLine = siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : '';
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${sitemapLine}`);
await writeFile('dist/index.html', html);
await rm('dist-server', { recursive: true, force: true });
