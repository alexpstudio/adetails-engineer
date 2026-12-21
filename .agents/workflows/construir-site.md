---
description: Construir o site do zero seguindo docs/PROMPT-IMPLEMENTACAO.md, em etapas verificadas
---

1. Ler `AGENTS.md`, `docs/ARQUITETURA.md`, `docs/PROMPT-IMPLEMENTACAO.md`, `docs/PENDENCIAS.md` e as imagens
   em `docs/referencias/`. Se existir `docs/stitch/`, ler também.
2. Produzir um plano de implementação (artefato) com as etapas abaixo e aguardar aprovação do usuário.
3. Etapa 1: configuração (astro.config.mjs, tsconfig, netlify.toml, tokens CSS, fontes, layout base,
   Header, Footer, Icon, SEO). Rodar `/build-verificar`.
4. Etapa 2: páginas e conteúdo (home, quem somos, soluções, portfólio, institucional, regiões, artigos,
   legais, 404, offline). Rodar `/build-verificar`.
5. Etapa 3: ilha ContactForm + `/api/contact`. Rodar `/build-verificar` e testar com `netlify dev`.
6. Etapa 4: ilha ChatWidget + `/api/chat`. Rodar `/build-verificar`.
7. Etapa 5: `scripts/postbuild-headers.mjs` e headers. Rodar `/build-verificar`.
8. Etapa 6: JSON-LD, sitemap, robots, páginas regionais. Rodar `/build-verificar`.
9. Etapa 7: PWA, consentimento e analytics. Rodar `/build-verificar`.
10. Etapa 8: README e docs. Atualizar `docs/PENDENCIAS.md`.
11. Ao fim de cada etapa, conferir no navegador em 360, 768 e 1440 px e registrar screenshots no walkthrough.
