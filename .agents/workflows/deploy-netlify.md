---
description: Checklist de publicação na Netlify
---

1. Rodar `/build-verificar` sem erros.
2. Conferir `docs/PENDENCIAS.md`: se houver item bloqueante aberto (domínio, contatos, CNPJ), avisar e parar.
3. Conferir que o repositório está no GitHub e que `.env` não está versionado (`git ls-files | grep .env`).
4. Orientar o usuário (não executar sem confirmação):
   - Netlify: Add new site > Import from Git; build `npm run build`; publish `dist`; Node 22.
   - Cadastrar todas as variáveis do `.env.example` com valores de produção.
   - Turnstile: criar o site no painel Cloudflare com o domínio final e trocar as chaves de teste.
   - Resend: verificar o domínio (SPF, DKIM, DMARC) antes de ligar o formulário.
   - Domínio: apontar DNS, ativar HTTPS, redirecionar sem-www para www.
5. Depois do deploy: testar formulário e chat em produção, enviar o sitemap no Google Search Console,
   validar JSON-LD no Rich Results Test e rodar Lighthouse mobile.
