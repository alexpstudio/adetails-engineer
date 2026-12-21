# ADETAILS ENGINEER — site institucional + PWA

Astro 7 · React 19 (ilhas) · Netlify (CDN + Functions) · Turnstile · Resend · chatbot com IA · PWA.

## Estado atual
Projeto **preparado para o Antigravity IDE**, ainda não construído. Já existem:
- `AGENTS.md` e `.agents/rules/` — contexto e regras que o agente aplica automaticamente;
- `.agents/workflows/` — comandos `/setup`, `/construir-site`, `/build-verificar`, `/testar-formulario`,
  `/nova-pagina-servico`, `/importar-stitch`, `/deploy-netlify`;
- `docs/` — arquitetura, prompt de implementação, prompts do Google Stitch, pendências, roteiro do
  Google Business Profile e os mockups em `docs/referencias/`;
- `src/config/site.ts`, `src/data/services.ts` e os assets em `public/`.

## Começar no Antigravity
1. File > Open Folder > esta pasta.
2. No painel do agente, conferir em Customizations se as regras e workflows aparecem.
3. Rodar `/setup` e depois `/construir-site` (o agente apresenta o plano antes de codar).
4. Opcional: gerar as telas no Google Stitch com `docs/PROMPT-STITCH.md`, exportar para `docs/stitch/` e
   rodar `/importar-stitch`.

## Comandos
| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local (Astro) em http://localhost:4321 |
| `npx netlify dev` | Site + Functions em http://localhost:8888 |
| `npm run build` | Build de produção + geração de `dist/_headers` |
| `npm run preview` | Serve o `dist/` |

## Antes de publicar
Resolver os itens bloqueantes de `docs/PENDENCIAS.md` e seguir `/deploy-netlify`.
