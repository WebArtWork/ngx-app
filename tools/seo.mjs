// Writes sitemap.xml and robots.txt into the built site from the routes Angular prerendered.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://ngx-app.webart.work/';
const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'app');
const routes = Object.keys(
	JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8')).routes,
);

const urls = routes
	.map(route => route.replace(/^\//, ''))
	.map(path => `\t<url><loc>${SITE_URL}${path ? `${path}/` : ''}</loc></url>`);

writeFileSync(
	join(dist, 'browser', 'sitemap.xml'),
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
writeFileSync(
	join(dist, 'browser', 'robots.txt'),
	`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
);
console.log(`SEO: sitemap.xml with ${urls.length} pages and robots.txt written`);
