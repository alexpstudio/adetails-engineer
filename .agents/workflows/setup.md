---
description: Preparar o ambiente local (dependências, .env, Netlify CLI)
---

1. Confirmar Node 22 (`node -v`). Se for outra versão, avisar o usuário e parar.
2. Instalar dependências.
// turbo
3. `npm install`
4. Se não existir `.env`, copiar `.env.example` para `.env` e avisar que as chaves de teste do Turnstile já
   estão preenchidas; as demais o usuário preenche.
5. Verificar se a Netlify CLI está instalada (`npx netlify --version`); se não, sugerir `npm i -g netlify-cli`
   (não instalar global sem confirmação).
6. Rodar o workflow `/build-verificar`.
