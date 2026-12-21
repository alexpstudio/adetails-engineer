# Pendências com a cliente

Itens que o agente NÃO deve inventar. Marque [x] quando resolvido e atualize `src/config/site.ts`.

## Bloqueiam a publicação
- [ ] Domínio definitivo: os mockups citam `adetails.com.br` e `adetailsengineer.com.br`.
- [ ] Telefone e WhatsApp definitivos: os mockups trazem (11) 96815-6183 e (11) 94461-9487.
- [ ] E-mail definitivo: `contato@adetails.com.br` ou `contato@adetailsengineer.com.br`.
- [ ] CNPJ.
- [ ] Endereço, ou confirmação de que é negócio de área de atendimento (não recebe clientes no local).

## Conteúdo
- [ ] Nomes dos dois engenheiros e números do CREA-SP, e atribuições de cada um (para os textos de ART).
- [ ] Fotos reais de projetos e da equipe (o hero atual é recorte da imagem gerada no ChatGPT, baixa resolução).
- [ ] Logo em vetor (SVG/AI/PDF). Hoje há só PNG recortado de `docs/referencias/04-logo-horizontal.png`.
- [ ] Projetos para o portfólio, com autorização dos clientes.
- [ ] Horário de atendimento.
- [ ] LinkedIn, Instagram, YouTube (se houver).
- [ ] Revisão técnica dos textos de serviços e artigos pelos engenheiros.
- [ ] Revisão da Política de Privacidade e dos Termos de Uso por advogado.
- [ ] Validação do conjunto 3D interativo em `/portfolio/` com a equipe de engenharia (hoje é demonstrativo).

## Contas e chaves
- [ ] Cloudflare Turnstile (site key e secret do domínio final).
- [ ] Resend (domínio verificado com SPF, DKIM, DMARC).
- [ ] Chave da API da Anthropic para o chatbot (opcional: recurso desativado por padrão via `PUBLIC_CHAT_ENABLED` / `CHAT_ENABLED`).
- [ ] Propriedade GA4 e Google Search Console.
- [ ] Perfil no Google Business Profile (ver `GOOGLE-BUSINESS-PROFILE.md`).
