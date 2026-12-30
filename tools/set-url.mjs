// Usage: node tools/set-url.mjs https://your-domain.example/
// Rewrites the canonical and social-preview URLs in index.html.
import { readFileSync, writeFileSync } from 'node:fs';

let url;
try { url = new URL(process.argv[2]); } catch { console.error('Give the full URL, e.g. https://sharan-sini.vercel.app/'); process.exit(1); }
const next = url.href.endsWith('/') ? url.href : url.href + '/';

const file = new URL('../index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const current = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
writeFileSync(file, html.replaceAll(current, next));
console.log(`${current} -> ${next}`);
