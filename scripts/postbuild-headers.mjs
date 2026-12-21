import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

async function collectHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

function extractInlineScriptHashes(html) {
  const hashes = [];
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = scriptRegex.exec(html)) !== null) {
    const attrs = match[1] || '';
    const body = match[2] || '';
    // Ignora scripts externos (src=) e blocos JSON-LD
    if (/\bsrc\s*=/i.test(attrs)) continue;
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    if (!body.trim()) continue;
    const digest = createHash('sha256').update(body, 'utf8').digest('base64');
    hashes.push(`'sha256-${digest}'`);
  }
  return hashes;
}

async function main() {
  const htmlFiles = await collectHtmlFiles(distDir);
  const allHashes = new Set();

  for (const file of htmlFiles) {
    const content = await readFile(file, 'utf8');
    for (const h of extractInlineScriptHashes(content)) {
      allHashes.add(h);
    }
  }

  const hashList = Array.from(allHashes).join(' ');
  const scriptSrc = [
    "'self'",
    hashList,
    'https://challenges.cloudflare.com',
    'https://www.googletagmanager.com',
  ]
    .filter(Boolean)
    .join(' ');

  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    'frame-src https://challenges.cloudflare.com https://maps.google.com https://www.google.com',
    "connect-src 'self' https://*.google-analytics.com https://www.googletagmanager.com",
    "img-src 'self' data: https://*.google-analytics.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  const headersFile = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/sw.js
  Cache-Control: no-cache
`;

  await writeFile(path.join(distDir, '_headers'), headersFile, 'utf8');
  console.log(`postbuild-headers: dist/_headers gerado com ${allHashes.size} hash(es) de script.`);
}

main().catch((err) => {
  console.error('postbuild-headers: erro ao gerar _headers', err);
  process.exit(1);
});
