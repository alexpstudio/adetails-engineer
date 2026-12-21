# ADETAILS ENGINEER — Site Institucional + PWA

Site institucional e PWA da **ADETAILS ENGINEER LTDA** construído com Astro 7 (`output: 'static'`), React 19 (ilhas interativas), Netlify Functions v2, Cloudflare Turnstile, Resend e `@vite-pwa/astro`.

## Pré-requisitos
- Node.js `>= 22.23.4` (recomendado `v22.24.0`)
- Conta na Netlify, Cloudflare Turnstile e Resend para produção

## Setup local
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
   As chaves de teste do Turnstile já vêm preenchidas no `.env.example`.
3. Rode o servidor local:
   - Apenas frontend: `npm run dev` (`http://localhost:4321`)
   - Frontend + Netlify Functions (`/api/contact`): `npx netlify dev` (`http://localhost:8888`)

## Comandos
| Comando | O que faz |
|---|---|
| `npm run check` | Checagem estrita de tipos com `astro check` |
| `npm run build` | Build de produção + geração de `dist/_headers` com hashes CSP |
| `npm run preview` | Serve a pasta `dist/` localmente |
| `npx netlify dev` | Executa Astro + Netlify Functions localmente |

## Variáveis de ambiente
Veja `.env.example`:
- **Públicas**: `PUBLIC_SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_GA_ID`, `PUBLIC_CHAT_ENABLED` (opcional, padrão desativado).
- **Secretas (Netlify Functions)**: `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGINS`, `RATE_LIMIT_SALT`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `LEADS_BACKUP`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`, `CHAT_SESSION_SECRET`, `CHAT_DAILY_CAP`, `CHAT_ENABLED`.

## Deploy na Netlify
1. Garanta que todos os itens bloqueantes de `docs/PENDENCIAS.md` foram resolvidos.
2. Conecte o repositório GitHub na Netlify (`npm run build`, publish `dist`, Node `22`).
3. Cadastre todas as variáveis de ambiente de produção no painel da Netlify.
4. Após o deploy, teste `/contato/`, valide o JSON-LD no Rich Results Test e envie `sitemap-index.xml` no Google Search Console.
