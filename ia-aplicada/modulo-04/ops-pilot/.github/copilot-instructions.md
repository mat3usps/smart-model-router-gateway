# OpsPilot

OpsPilot é um copiloto de plantão para gerenciar alertas e incidentes de produção. A APO é um agente LangChain/LangGraph que usa OpenRouter.

## Stack e convenções

- Node.js 22 LTS; TypeScript ESM com `strict: true`.
- Use Zod para validar entradas e saídas nas fronteiras HTTP e CLI.
- API Express; MySQL como banco, usando Sequelize.
- Organize o código em Model, Service e Controller.
- Erros de domínio devem ser classes e traduzidos na borda.
- Toda lógica nova deve nascer com testes (`node:test` via `tsx`).
- Preserve `npm run typecheck` e `npm test` verdes.
- Nunca commite secrets nem leia `.env` pelo terminal.

## Comandos

Use os scripts definidos em `package.json`: `npm run dev`, `npm run arena`, `npm run bench`, `npm test` e `npm run typecheck`.

## Fluxo

Siga o fluxo Spec Kit nesta ordem:

1. `/speckit.specify`: definir a especificação e versioná-la no projeto.
2. `plan`: elaborar o plano a partir da especificação.
3. `task`: decompor o plano em tarefas executáveis.
4. `implement`: implementar as tarefas e validar com `npm run typecheck` e `npm test`.
