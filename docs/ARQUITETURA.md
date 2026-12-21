# Arquitetura — site ADETAILS ENGINEER

## Visão geral

```
 Navegador / PWA instalada
   |  HTML estático, CSS, JS mínimo (2 ilhas React), Service Worker
   v
 Netlify CDN  ── dist/ (Astro estático) + _headers (CSP por hash, HSTS...)
   |
   +── /api/contact ─> Netlify Function (Node 22)
   |        Origin → tamanho → honeypot/tempo → Turnstile → rate limit (Blobs)
   |        → zod → anexos (magic bytes) → Resend (e-mail) → [backup lead no Blobs]
   |
   +── /api/chat ────> Netlify Function (Node 22)
            Turnstile (1ª msg) → cookie HMAC → rate limit + teto diário (Blobs)
            → API Anthropic (system prompt restrito ao escopo da empresa)

 Serviços externos: Cloudflare Turnstile · Resend · Anthropic · Google Analytics 4 (após consentimento)
```

## Decisões
| Decisão | Motivo |
|---|---|
| Astro estático, sem SSR | Superfície de ataque mínima, sem servidor nem painel admin expostos; velocidade e SEO |
| React só em 2 ilhas | Interatividade onde precisa; o resto é HTML puro (Core Web Vitals) |
| Netlify Functions v2 | Backend só para formulário e chat; escalam sozinhas; segredos fora do navegador |
| Conteúdo em Markdown no Git | Modelo headless sem banco; um CMS Git (Decap) pode entrar depois sem mudar a arquitetura |
| fetch nas APIs REST | Menos dependências e menos risco de cadeia de suprimentos |
| Turnstile + honeypot + tempo + rate limit | Defesa em camadas contra spam e bots sem CAPTCHA chato |
| CSP gerado por hash no pós-build | Permite os scripts inline do Astro sem `unsafe-inline` |
| Fontes auto-hospedadas | Performance e LGPD (sem chamadas ao Google Fonts) |
| PWA com @vite-pwa/astro | Instalação no celular/desktop, offline para páginas institucionais |
| GA4 com Consent Mode v2 | Marketing mensurável respeitando a LGPD |

## Páginas
| Rota | Conteúdo |
|---|---|
| `/` | Hero, 5 serviços, projetos em destaque, diferenciais, regiões, CTA |
| `/quem-somos/` | Empresa, equipe (2 engenheiros), missão/visão/valores |
| `/solucoes/` e `/solucoes/[slug]/` | 5 serviços com aplicações, entregáveis, processo, FAQ |
| `/portfolio/` e `/portfolio/[slug]/` | Projetos por categoria (content collection) |
| `/institucional/` | Qualidade, segurança da informação, confidencialidade, privacidade, dados da empresa |
| `/contato/` e `/obrigado/` | Formulário com anexos, WhatsApp, e-mail |
| `/atendimento/[regiao]/` | Grande ABC, Grande SP, Estado de SP, Brasil (SEO local) |
| `/artigos/` e `/artigos/[slug]/` | Conteúdo técnico para marketing orgânico |
| `/politica-de-privacidade/`, `/termos-de-uso/`, `/offline/`, `404` | Legais e PWA |

## Estrutura de pastas alvo
```
adetails-engineer/
├─ AGENTS.md                    contexto para o agente do Antigravity
├─ .agents/rules/               regras sempre aplicadas / por glob / por decisão do modelo
├─ .agents/workflows/           /setup, /construir-site, /build-verificar, /testar-formulario, ...
├─ docs/                        arquitetura, prompts, pendências, GBP, referências, stitch/
├─ netlify/functions/
│  ├─ contact.mts
│  ├─ chat.mts
│  └─ _shared/ (security.ts, turnstile.ts, ratelimit.ts, email.ts, chat-prompt.ts, files.ts)
├─ public/ (images/, ícones, robots.txt)
├─ scripts/postbuild-headers.mjs
├─ src/
│  ├─ config/site.ts            NAP e contatos (fonte única)
│  ├─ data/services.ts, regions.ts
│  ├─ content/ (portfolio/, artigos/) + content.config.ts
│  ├─ components/ (Header, Footer, Logo, Icon, SEO, JsonLd, Hero, ServiceCards, ValuesBar,
│  │               CtaBand, Breadcrumbs, MobileActionBar, ConsentBanner, InstallPrompt)
│  ├─ islands/ (ContactForm.tsx, ChatWidget.tsx, Turnstile.tsx)
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/
│  └─ styles/ (tokens.css, global.css)
├─ astro.config.mjs · netlify.toml · tsconfig.json · package.json · .env.example
```

## Variáveis de ambiente
Ver `.env.example`. Públicas: `PUBLIC_SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_GA_ID`.
Secretas: `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGINS`, `RATE_LIMIT_SALT`, `RESEND_API_KEY`, `CONTACT_TO`,
`CONTACT_FROM`, `LEADS_BACKUP`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`, `CHAT_SESSION_SECRET`, `CHAT_DAILY_CAP`.
