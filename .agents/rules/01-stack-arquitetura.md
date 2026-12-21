---
trigger: always_on
---

# Stack e arquitetura

- Node 22, Astro 7 com `output: 'static'`. Não usar adapter SSR: o backend são só as Netlify Functions.
- React 19 apenas em ilhas: `src/islands/ContactForm.tsx` (`client:visible`) e `src/islands/ChatWidget.tsx`
  (`client:idle`). Menu mobile, banner de consentimento e toasts em `<script>` do Astro, sem React.
- Funções em `netlify/functions/*.mts` (Functions v2, `export const config = { path: '/api/...' }`).
  Código comum em `netlify/functions/_shared/`.
- APIs externas (Anthropic, Resend, Turnstile) via `fetch` na API REST. Não instalar SDKs.
- Dependências mínimas. Antes de adicionar um pacote, justifique no plano.
- TypeScript estrito. Sem `any` não justificado.
- Fontes auto-hospedadas com `@fontsource-variable/source-sans-3`. Proibido Google Fonts por CDN.
- Ícones em SVG inline próprios (`src/components/Icon.astro`). Sem bibliotecas de ícones.
- CSS: tokens em `src/styles/tokens.css` (cores, espaçamentos, tipografia com `clamp()`), CSS por componente
  com `<style>` do Astro. Sem framework CSS pesado.
- Conteúdo: content collections `portfolio` e `artigos` em `src/content/`, validadas com zod.
- Dados de contato e NAP só de `src/config/site.ts`; serviços só de `src/data/services.ts`.

## Mapa de páginas
`/` · `/quem-somos/` · `/solucoes/` · `/solucoes/[slug]/` · `/portfolio/` · `/portfolio/[slug]/` ·
`/institucional/` · `/contato/` · `/obrigado/` · `/atendimento/[regiao]/` (grande-abc, grande-sao-paulo,
estado-de-sao-paulo, brasil) · `/artigos/` · `/artigos/[slug]/` · `/politica-de-privacidade/` ·
`/termos-de-uso/` · `/offline/` · `404`.

## Qualidade
- `npm run build` sem erros e sem warnings de tipo ao fim de cada etapa.
- Navegação funciona sem JavaScript; formulário e chat mostram fallback (WhatsApp e e-mail).
- Lighthouse mobile ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO.
