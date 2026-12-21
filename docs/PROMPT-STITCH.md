# Prompts para o Google Stitch

Como usar: gere uma tela por vez, no mesmo projeto, sempre colando o **prompt base** + o prompt da tela.
Anexe `referencias/01-mockup-home-desktop.png` (e `03-mockup-contato.png` na tela de contato).
Desktop no modo **Web** (1440 px); mobile no modo **App** (390 px).
Exporte cada tela para `docs/stitch/<nome-da-tela>/` e rode o workflow `/importar-stitch`.

Confirme telefone, WhatsApp e e-mail em `docs/PENDENCIAS.md` antes de gerar.

## Prompt base (sempre)

```
Design a corporate website for ADETAILS ENGINEER LTDA, an industrial engineering firm in São Paulo, Brazil
(mechanical design, technical drawing 2D/3D, process engineering, machine safety NR-12, ART technical
responsibility). Audience: industrial plants, metalworking shops and machine builders in Greater São Paulo,
the ABC region and all of Brazil. Tone: precise, trustworthy, technical, premium.
ALL UI TEXT MUST BE IN BRAZILIAN PORTUGUESE, exactly as written in quotes.

FOLLOW THE ATTACHED REFERENCE IMAGE CLOSELY (layout, colors, proportions).

Visual system:
- Colors: deep navy #091B33 and #0B2545 (hero, footer, primary buttons), accent sky blue #62BEF5
  (highlighted words, underlines, thin card borders), white #FFFFFF, light gray #F3F5F8 backgrounds,
  brushed-steel silver gradient (#D9DDE2 to #F5F6F8 to #C9CED5) for the differentiators strip and the
  secondary button.
- Typography: humanist sans-serif (Source Sans 3 or similar to Myriad), bold headings.
- Shapes: cards with 8px radius and soft shadow, thin sky-blue line at the bottom of each card; pill-shaped
  buttons with a right chevron ">".
- Icons: simple solid navy line icons (gear, cube, factory, shield with check, certificate with ribbon,
  target, padlock, handshake, phone, envelope).
- Logo: black diamond made of three nested stroked rhombuses split horizontally in the middle, next to
  "ADETAILS ENGINEER" in bold and "ENGENHARIA • PROJETOS • DESENHO TÉCNICO" in small caps below, separated
  by a thin vertical line. White version on navy backgrounds.
- Imagery: real industrial photography (steel platforms with yellow safety guardrails, machine guarding
  fences, stainless silos, factory floors). No faces, no cartoons. No emoji.

Global header (white): logo left; menu "Início", "Quem somos", "Soluções e serviços", "Portfólio",
"Institucional" (active item underlined in sky blue); right side a navy rounded button
"Contato / Orçamento >".

Global footer (navy): white logo + "ADETAILS ENGINEER / Engenharia • Projetos • Desenho Técnico"; phone
"(11) 96815-6183"; e-mail "contato@adetailsengineer.com.br"; in italics "Engenharia com precisão. Soluções
com confiança." and "© 2025 ADETAILS ENGINEER LTDA. Todos os direitos reservados." plus links
"Política de Privacidade" and "Termos de Uso". Thin sky-blue line at the very bottom.

Floating elements: round WhatsApp button bottom-right and a small navy chat bubble
"Fale com nosso assistente".

RESPONSIVE + PWA REQUIREMENTS:
- Mobile-first, breakpoints: mobile 360–767px, tablet 768–1199px, desktop ≥1200px (content max 1280px).
- Hero title 64px desktop / 44px tablet / 34px mobile; body 18/17/16px.
- Touch targets ≥48x48px; inputs ≥48px tall with 16px font; side margins 16/32/64px.
- 5 service cards = 5 columns desktop, 3+2 tablet, horizontal swipe carousel with dots on mobile;
  3-column grids become 2 on tablet, 1 on mobile; two-column sections stack on mobile.
- Tablet/mobile header: compact sticky (logo icon + "ADETAILS ENGINEER"), hamburger opening a full-screen
  navy drawer.
- Mobile sticky bottom bar: "Ligar" | "WhatsApp" | "Orçamento" (navy filled); floating WhatsApp hidden,
  chat bubble above the bar.
- Safe-area padding for notch and home indicator (installed PWA, standalone mode).
- Hero photo: wide crop on desktop; on mobile behind the title with a stronger navy overlay.
- No parallax or auto-playing animations.
```

## Desktop (modo Web)

### Início
```
Screen: "Início".
1. Hero (navy, diagonal light streak on the left, industrial photo on the right fading into navy):
   "Transformamos conhecimento técnico em" / "soluções industriais." (sky blue); thin sky-blue line;
   "Projetos mecânicos • Engenharia • Preparação para fabricação • Adequações NR-12";
   silver pill button "Solicitar orçamento >".
2. 5 white service cards: "Projetos Mecânicos" / "Máquinas, equipamentos e estruturas." (gear);
   "Desenho Técnico 2D/3D" / "Modelagem e detalhamento para fabricação." (cube);
   "Engenharia de Processos" / "Preparação para fabricação e otimização produtiva." (factory);
   "Segurança do Trabalho e Adequações NR-12" / "Proteções e adequações de máquinas e equipamentos." (shield);
   "ART e Responsabilidade Técnica" / "Emissão conforme atribuições profissionais." (certificate).
3. Brushed-steel strip: "Precisão Técnica" (target) | "Confidencialidade" (padlock) |
   "Compromisso com a Qualidade" (handshake).
4. "Projetos em destaque": 3 image cards with category tag and title, "Ver portfólio completo >".
5. "Regiões atendidas": "Atendemos a Grande São Paulo, o Grande ABC, todo o Estado de São Paulo e projetos
   remotos em todo o Brasil." with a stylized São Paulo state map.
6. Navy CTA: "Tem um projeto ou uma máquina para adequar?" / "Envie seus desenhos, fotos ou medidas e
   receba um orçamento." / "Solicitar orçamento >" + outline "Falar no WhatsApp".
7. Footer.
```

### Quem somos
```
Screen: "Quem somos". Navy page header with breadcrumb "Início > Quem somos". Two columns: "Engenharia
aplicada à realidade da indústria" (2 paragraphs: production engineering + mechanical engineering +
occupational safety engineering) and an industrial photo. "Nossa equipe": 2 cards (photo placeholder,
"[Nome]", "CREA-SP [número]"): "Engenheira de Produção — Sócia-administradora" and "Engenheiro Mecânico e de
Segurança do Trabalho". Cards "Missão", "Visão", "Valores". Steel strip and navy CTA.
```

### Soluções e serviços
```
Screen: "Soluções e serviços". Navy header, subtitle "Cinco áreas de atuação para projetar, fabricar e operar
com segurança." Five alternating rows (image left/right) per service with icon, title, description,
4 "Aplicações" bullets with sky-blue checks and "Saiba mais >". "Como trabalhamos": 4-step timeline
"Levantamento", "Concepção", "Detalhamento", "Entrega". Navy CTA.
```

### Portfólio
```
Screen: "Portfólio". Filter pills "Todos", "Projetos", "Estruturas", "Proteções NR-12", "Caldeiraria",
"Preparação para fabricação". Grid 3x2 of project cards (image, sky-blue category tag, title, one line,
"Ver projeto >"). Small note: "Projetos exibidos com autorização dos clientes. Informações confidenciais são
omitidas." Navy CTA.
```

### Institucional
```
Screen: "Institucional". 2x2 cards: "Qualidade", "Segurança da informação", "Confidencialidade" (NDA on
request), "Privacidade e LGPD". "Dados da empresa": "Razão social: ADETAILS ENGINEER LTDA", "CNPJ:
[preencher]", "Atividades (CNAE): 7112-0/00 Serviços de engenharia • 7119-7/03 Serviços de desenho técnico •
7119-7/99 Atividades técnicas relacionadas à engenharia". Links to policies. Navy CTA.
```

### Contato / Orçamento
```
Screen: "Contato / Orçamento". Header "Contato" / "Conte-nos sobre seu projeto ou necessidade industrial."
Left: "Entre em contato" with WhatsApp "(11) 94461-9487", e-mail, "Segunda a sexta, 8h às 18h",
"Atendimento: Grande São Paulo, Grande ABC, Estado de SP e Brasil", button "Chamar no WhatsApp".
Right card "Solicite um orçamento": "Nome completo *", "Telefone / WhatsApp *" "(00) 00000-0000",
"E-mail *" "seuemail@empresa.com.br", "Empresa", "Cidade *", "Estado *" (select "SP"),
"Qual serviço você procura? *" (select), "Descreva sua necessidade *", drag-and-drop "Anexar desenhos, PDFs
ou arquivos técnicos (PDF, DWG, DXF, STEP, JPG — até 4 MB)", anti-spam widget placeholder,
"Li e concordo com a Política de Privacidade.", navy full-width "Enviar solicitação".
Note: "Seus dados são usados apenas para responder à sua solicitação, conforme a LGPD."
Also the success state: check icon, "Solicitação enviada!", "Recebemos sua mensagem e retornaremos em até
1 dia útil.", "Voltar ao início".
```

### Chat aberto
```
Screen: home with chat panel open bottom-right (380px): navy header "Assistente ADETAILS" with close icon,
bot bubble "Olá! Posso ajudar com informações sobre nossos serviços de engenharia. Como posso ajudar?",
chips "Adequação NR-12", "Projeto mecânico", "Desenho técnico", "Solicitar orçamento", notice
"Não envie dados sensíveis.", input with send button, link "Prefere falar com uma pessoa? WhatsApp".
```

## Mobile (modo App, 390 px)

```
Screen: "Início — mobile". Compact sticky header with hamburger; hero with photo behind text and strong navy
overlay, full-width "Solicitar orçamento >"; services as swipe carousel (1.25 cards visible) with dots;
differentiators stacked; one-column featured projects; regions text above a small map; navy CTA with two
full-width buttons; stacked footer; sticky bottom bar "Ligar | WhatsApp | Orçamento"; chat bubble above it.
```
```
Screen: "Menu aberto — mobile". Full-screen navy drawer: close icon, white logo, large items with sky-blue
indicator on active, silver "Contato / Orçamento >", phone and WhatsApp, slogan at the bottom.
```
```
Screen: "Soluções e serviços — mobile". Stacked service cards (image on top), vertical 4-step timeline,
navy CTA, bottom bar.
```
```
Screen: "Portfólio — mobile". Horizontally scrollable filter pills, one-column cards, note, bottom bar.
```
```
Screen: "Quem somos — mobile" and "Institucional — mobile". All sections one column; data table as
label-above-value list; bottom bar.
```
```
Screen: "Contato / Orçamento — mobile". Contact rows first (WhatsApp, e-mail, horário) + full-width
"Chamar no WhatsApp"; one-column form with 48px inputs, native selects, upload as large dashed button
"Anexar arquivos (câmera ou arquivos)", anti-spam placeholder, privacy checkbox, full-width
"Enviar solicitação". No bottom bar on this screen.
```
```
Screen: "Chat aberto — mobile". Full-screen sheet: navy header "Assistente ADETAILS" with back arrow,
messages, horizontally scrolling chips, input fixed at the bottom, "Não envie dados sensíveis."
```

## PWA

```
Screen: "Instalar app — mobile". Bottom sheet over the home: app icon (white diamond on navy rounded
square), "Instale o app ADETAILS ENGINEER", "Acesse orçamentos, contatos e serviços direto da tela inicial,
mesmo com internet instável.", "Instalar" (navy) and "Agora não". Second variant for iPhone: "Toque em
Compartilhar e depois em Adicionar à Tela de Início" with the iOS share icon.
```
```
Screen: "Splash". Full navy screen, centered white diamond logo, "ADETAILS ENGINEER" and
"ENGENHARIA • PROJETOS • DESENHO TÉCNICO".
```
```
Screen: "Sem conexão (offline)", desktop and mobile. Disconnected-cable line art in navy and sky blue;
"Você está offline"; "Algumas páginas continuam disponíveis. Seu pedido de orçamento será enviado quando a
conexão voltar."; "Tentar novamente" and "Ver serviços"; list of cached pages.
```
```
Screen: "Atualização disponível". Toast above the bottom bar: "Nova versão disponível" with "Atualizar".
```
```
App icon set: white diamond logo on navy #0B2545 rounded square, maskable variant (logo inside the central
80%), at 512, 192 and 48 px.
```
