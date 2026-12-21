# ADETAILS ENGINEER — site institucional

Contexto obrigatório para qualquer agente que trabalhe neste repositório.
Regras detalhadas estão em `.agents/rules/`. Tarefas repetitivas em `.agents/workflows/` (use `/nome-do-workflow`).

## O projeto
Site institucional + PWA da **ADETAILS ENGINEER LTDA** ("Engenharia • Projetos • Desenho Técnico"),
empresa de engenharia industrial fundada em 2025.
- Sócia-administradora: engenheira de produção. Sócio: engenheiro mecânico e de segurança do trabalho.
- Serviços: Projetos Mecânicos; Desenho Técnico 2D/3D; Engenharia de Processos; Segurança do Trabalho e
  Adequações NR-12; ART e Responsabilidade Técnica.
- CNAEs: 7112-0/00, 7119-7/03, 7119-7/99.
- Mercado: Grande ABC, Grande São Paulo, Estado de São Paulo e Brasil (trabalho remoto).
- Objetivo do site: gerar pedidos de orçamento (formulário, WhatsApp, chat) e ranquear no Google local.

## Fontes de verdade
- `src/config/site.ts` — nome, contatos, NAP, áreas atendidas, CNAEs. **Nunca** escreva telefone, e-mail
  ou endereço direto em componente: importe daqui.
- `src/data/services.ts` — os 5 serviços (textos, FAQ, metas de SEO).
- `docs/referencias/` — mockups aprovados pela dona da empresa. O visual DEVE seguir
  `01-mockup-home-desktop.png` e `03-mockup-contato.png`; estrutura em `02-mapa-do-site.png`.
- `docs/ARQUITETURA.md` — arquitetura completa. `docs/PROMPT-IMPLEMENTACAO.md` — especificação da construção.
- `docs/PENDENCIAS.md` — dados que dependem da cliente. Não invente esses dados; deixe `TODO`.

## Stack
Node 22 · Astro 7 (output estático) · React 19 só nas ilhas `ContactForm` e `ChatWidget` ·
Netlify (CDN + Functions v2 em `netlify/functions/*.mts`) · Netlify Blobs · Cloudflare Turnstile ·
Resend (e-mail) · API da Anthropic (chatbot) · @vite-pwa/astro (PWA) · GA4 com Consent Mode v2.

## Estrutura alvo
```
.agents/rules, .agents/workflows   regras e workflows do Antigravity
docs/                              arquitetura, prompts, pendências, referências
netlify/functions/                 contact.mts, chat.mts, _shared/
public/                            imagens, ícones, robots.txt
scripts/postbuild-headers.mjs      gera dist/_headers com CSP por hash
src/config, src/data               fontes de verdade
src/components, src/islands        Astro e React
src/layouts, src/pages             páginas (ver mapa no ARQUITETURA.md)
src/content                        portfólio e artigos (content collections)
src/styles                         tokens de design e CSS global
```

## Como trabalhar
1. Leia este arquivo, `docs/ARQUITETURA.md` e as regras antes de planejar.
2. Trabalhe em etapas e rode `npm run build` ao fim de cada uma (workflow `/build-verificar`).
3. Em pt-BR: textos do site, commits e comentários.
4. Toda mudança visual deve ser conferida em 360 px, 768 px e 1440 px.
5. Nunca commitar `.env`, chaves ou dados de clientes.
