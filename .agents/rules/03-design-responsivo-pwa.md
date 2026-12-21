---
trigger: glob
globs: src/**/*.astro, src/**/*.tsx, src/**/*.css, public/**
---

# Design, responsividade e PWA

Siga os mockups em `docs/referencias/` (01 = home desktop, 03 = contato). Em caso de dúvida, o mockup vence.
Se existir exportação do Google Stitch em `docs/stitch/`, use-a como referência visual e reescreva em Astro.

## Tokens
- Marinho `#091B33` / `#0B2545` (hero, rodapé, botões primários); azul de destaque `#62BEF5`;
  branco; cinza claro `#F3F5F8`; aço escovado = gradiente `#D9DDE2 → #F5F6F8 → #C9CED5`.
- Fonte Source Sans 3. Hero 64/44/34 px (desktop/tablet/mobile); corpo 18/17/16 px, via `clamp()`.
- Cards: raio 8 px, sombra suave, filete azul na base. Botões em pílula com chevron ">".

## Componentes globais
- Header branco: logo + "ADETAILS ENGINEER" + tagline; menu Início, Quem somos, Soluções e serviços, Portfólio,
  Institucional (ativo sublinhado em azul); botão marinho "Contato / Orçamento >".
- Hero marinho com foto industrial à direita fundindo no marinho; "soluções industriais." em azul;
  botão prateado "Solicitar orçamento >".
- 5 cards de serviço; faixa de aço com "Precisão Técnica | Confidencialidade | Compromisso com a Qualidade".
- Rodapé marinho com logo branco, telefone, e-mail, slogan em itálico e copyright.

## Responsivo
- Mobile-first. Breakpoints: 360–767, 768–1199, ≥ 1200 (conteúdo máx. 1280 px).
- Margens laterais 16/32/64 px. Alvos de toque ≥ 48 px. Inputs ≥ 48 px de altura com fonte 16 px.
- Cards de serviço: 5 colunas no desktop, 3+2 no tablet, carrossel com scroll-snap no mobile.
- Menu: drawer marinho em tela cheia no tablet/mobile (focus trap, Esc, `aria-expanded`).
- Barra inferior fixa no mobile: Ligar | WhatsApp | Orçamento (oculta em /contato/).
- `<picture>` com recortes diferentes do hero para mobile e desktop; `fetchpriority="high"` no hero,
  `loading="lazy"` no resto, sempre com `width`/`height` e `alt` descritivo.
- `viewport-fit=cover` e `env(safe-area-inset-*)` no header e na barra inferior.
- `prefers-reduced-motion` respeitado. Contraste AA.

## PWA (@vite-pwa/astro, registerType "prompt")
- Manifest: name "ADETAILS ENGINEER", short_name "ADETAILS", lang pt-BR, start_url "/?utm_source=pwa",
  display "standalone", theme_color "#0B2545", background_color "#091B33", ícones 192/512 + maskable,
  shortcuts (Solicitar orçamento, WhatsApp), screenshots wide e narrow.
- Cache: HTML NetworkFirst com fallback `/offline/`; `/_astro/*`, fontes e imagens CacheFirst com expiração;
  `/api/*` NetworkOnly.
- Toast "Nova versão disponível" com botão Atualizar.
- Bottom sheet de instalação (beforeinstallprompt) e instruções para iOS; não repetir por 30 dias.
- iOS: apple-touch-icon 180, `apple-mobile-web-app-capable`, status bar `black-translucent`.
