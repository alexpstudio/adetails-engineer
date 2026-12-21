---
description: Adicionar ou alterar um serviço (texto, FAQ, SEO) mantendo todas as páginas coerentes
---

1. Perguntar ao usuário: título, descrição curta, aplicações, entregáveis, etapas e FAQ.
2. Editar apenas `src/data/services.ts` (a página `/solucoes/[slug]/`, os cards e o JSON-LD leem daqui).
3. Escolher ou criar o ícone em `src/components/Icon.astro`.
4. Conferir se o select "Qual serviço você procura?" do formulário e o system prompt do chat foram atualizados
   (ambos devem ler de `services.ts`).
5. Rodar `/build-verificar`.
