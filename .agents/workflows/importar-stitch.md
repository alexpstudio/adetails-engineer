---
description: Usar a exportação do Google Stitch como referência visual e convertê-la em componentes Astro
---

1. O usuário coloca a exportação do Stitch (HTML/Tailwind e imagens) em `docs/stitch/<nome-da-tela>/`.
2. Ler o HTML e os PNGs; extrair cores, espaçamentos, tipografia e estrutura.
3. Comparar com os tokens em `src/styles/tokens.css` e com `.agents/rules/03-design-responsivo-pwa.md`;
   propor ajustes de tokens antes de mudar componentes.
4. Reescrever a tela em Astro com os componentes existentes. Não copiar o HTML do Stitch, não adicionar
   Tailwind, não trazer scripts externos nem fontes por CDN.
5. Manter textos vindos de `site.ts` e `services.ts`.
6. Rodar `/build-verificar` e comparar lado a lado com o PNG do Stitch em 390 e 1440 px.
