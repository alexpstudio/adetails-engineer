---
trigger: model_decision
description: Aplicar ao criar ou alterar páginas, metadados, JSON-LD, sitemap, analytics, consentimento, política de privacidade ou textos de marketing.
---

# SEO, marketing digital e LGPD

## SEO técnico
- Componente `SEO.astro`: title ≤ 60, description ≤ 155, canonical, Open Graph (`/images/og-default.jpg`),
  Twitter card, `lang="pt-BR"`, `geo.region` BR-SP.
- JSON-LD: `ProfessionalService` + `LocalBusiness` (name, legalName, url, logo, image, telephone, email,
  address sem a rua se `showStreet=false`, geo, areaServed, openingHoursSpecification, sameAs, knowsAbout com
  serviços e CNAEs); `Service` por serviço; `FAQPage`; `BreadcrumbList`; `Article` nos artigos.
- `@astrojs/sitemap`, `robots.txt` com o sitemap, um H1 por página, links internos entre serviços e regiões.
- Páginas regionais com conteúdo realmente distinto (cidades, setores industriais típicos, logística de
  atendimento). Proibido texto duplicado trocando só o nome da cidade.

## Marketing
- GA4 só depois do consentimento (Consent Mode v2, default denied).
- Eventos: `generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `chat_open`, `pwa_install`.
- Capturar UTM na sessão e enviar junto com o lead.
- Link do Google Business Profile: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.

## LGPD
- Banner: Aceitar, Recusar, Preferências; escolha em localStorage com try/catch.
- Política de Privacidade: controlador, finalidades, bases legais, retenção, operadores (Netlify, Cloudflare,
  Resend, Anthropic, Google), direitos do titular, canal do encarregado. Marcar "revisar com advogado".
- Checkbox de consentimento obrigatório no formulário com link para a política.
