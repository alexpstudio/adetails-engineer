# Prompt de implementação (Antigravity / Claude Code)

Cole no painel do agente, ou rode o workflow `/construir-site`, que usa este arquivo.

```
Você é um desenvolvedor full-stack sênior especializado em sites para empresas de engenharia industrial e
mecânica. Construa o site institucional + PWA da ADETAILS ENGINEER LTDA neste repositório.

Antes de planejar, leia: AGENTS.md, todas as regras em .agents/rules/, docs/ARQUITETURA.md,
docs/PENDENCIAS.md e as imagens em docs/referencias/ (o visual deve seguir 01-mockup-home-desktop.png e
03-mockup-contato.png). Se existir docs/stitch/, use como referência visual adicional.

Já existem: package.json, src/config/site.ts (fonte única de contatos/NAP), src/data/services.ts
(5 serviços com textos, FAQ e SEO) e os assets em public/ (logos, favicons, hero, og-default.jpg).
Não invente dados marcados como TODO; registre-os em docs/PENDENCIAS.md.

## Entregas
1. Configuração: astro.config.mjs (static, @astrojs/react, @astrojs/sitemap, @vite-pwa/astro, site =
   PUBLIC_SITE_URL), tsconfig estrito, netlify.toml (build "npm run build", publish "dist", NODE_VERSION 22,
   functions em netlify/functions com esbuild, redirect 301 sem-www -> www), src/styles/tokens.css e
   global.css, BaseLayout, Header (desktop + drawer mobile), Footer, Logo, Icon (SVG inline), SEO, JsonLd,
   Breadcrumbs, MobileActionBar.
2. Páginas do mapa em .agents/rules/01-stack-arquitetura.md, com conteúdo a partir de services.ts, regions.ts
   (criar, com textos distintos por região) e content collections portfolio e artigos (2 artigos iniciais
   marcados "revisar com o engenheiro responsável"; 3 itens de portfólio de exemplo marcados como exemplo).
3. Ilha ContactForm.tsx + netlify/functions/contact.mts exatamente como em .agents/rules/02-seguranca.md.
   Campos: nome*, telefone/WhatsApp* (máscara BR), e-mail*, empresa, cidade*, estado* (UF, padrão SP),
   serviço* (de services.ts + "Outro"), descrição*, anexos (até 3, 4 MB: pdf, png, jpg, dwg, dxf, step/stp),
   consentimento LGPD*. Honeypot, timestamp, Turnstile explícito, estados enviando/sucesso/erro com fallback
   WhatsApp/e-mail, evento generate_lead, UTMs da sessão enviadas junto.
4. Ilha ChatWidget.tsx + netlify/functions/chat.mts conforme as regras de segurança: botão flutuante, painel
   acessível (foco, Esc, aria-live), tela cheia no mobile, chips de resposta rápida, aviso "Não envie dados
   sensíveis.", atalho para WhatsApp e /contato/.
5. scripts/postbuild-headers.mjs gerando dist/_headers (CSP por hash e demais headers das regras).
6. SEO e JSON-LD conforme .agents/rules/04-seo-marketing-lgpd.md; robots.txt; sitemap.
7. PWA conforme .agents/rules/03-design-responsivo-pwa.md: manifest, service worker, /offline/, toast de
   atualização, bottom sheet de instalação + instruções iOS, rascunho do formulário em IndexedDB.
8. ConsentBanner + carregamento do GA4 após consentimento e função global de tracking dos eventos.
9. README.md atualizado (setup, variáveis, deploy, testes) e docs/PENDENCIAS.md atualizado.

## Critérios de aceite
- npm run check e npm run build sem erros; dist/_headers com hashes; nenhum script inline sem hash.
- netlify dev com chaves de teste: formulário envia, honeypot bloqueia, rate limit retorna 429, anexo falso
  é rejeitado, chat responde e recusa tentativa de prompt injection.
- Navegação funciona sem JavaScript.
- Layout fiel aos mockups e correto em 360, 768 e 1440 px; PWA instalável no Chrome Android e Edge desktop.
- Lighthouse mobile >= 95 nas quatro categorias.

Trabalhe em etapas (workflow /construir-site), apresente o plano antes de codar e rode /build-verificar ao
fim de cada etapa.
```
