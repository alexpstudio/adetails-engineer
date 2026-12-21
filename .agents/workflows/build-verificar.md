---
description: Build de produção e verificações de qualidade e segurança
---

// turbo
1. `npm run check`
// turbo
2. `npm run build`
3. Confirmar que `dist/_headers` existe e contém `Content-Security-Policy` com hashes `sha256-`.
4. Procurar em `dist/**/*.html` algum `<script>` inline executável cujo hash não esteja no CSP. Se houver, corrigir.
5. Procurar em `dist/` por segredos vazados (`RESEND_API_KEY`, `ANTHROPIC_API_KEY`, `TURNSTILE_SECRET_KEY`,
   `sk-`, `re_`). Se encontrar, parar e corrigir.
6. Conferir que `dist/sitemap-index.xml`, `dist/robots.txt` e `dist/manifest.webmanifest` existem.
// turbo
7. `npm run preview` e abrir as páginas principais no navegador em 360, 768 e 1440 px.
8. Relatar erros e warnings encontrados.
