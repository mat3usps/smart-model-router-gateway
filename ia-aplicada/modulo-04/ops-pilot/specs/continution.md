# OpsPilot project guidelines

These guidelines keep future specifications and implementation work consistent with the project setup.

## Runtime and stack

- Target Node.js 22 LTS. Use TypeScript ESM with strict type checking.
- Build the HTTP API with Express and persist data in MySQL through Sequelize.
- Implement the APO as a LangChain/LangGraph agent using OpenRouter.
- Use Zod to validate input and output at HTTP and CLI boundaries.
- Load environment variables with Node's native `--env-file` option; do not add `dotenv`.

## Architecture and behavior

- Follow MVC with Model, Service, and Controller layers.
- Keep domain behavior in services and persistence concerns in models.
- Represent domain errors as classes and translate them at the HTTP or CLI boundary.
- Add focused `node:test` tests via `tsx` whenever introducing logic.

## Specification and implementation workflow

Follow this order for each change:

1. `/speckit.specify`: define the requirement and keep the specification versioned in the repository.
2. `plan`: describe the implementation approach based on the specification.
3. `task`: break the accepted plan into actionable work.
4. `implement`: implement the tasks and verify behavior.

## Project commands

Use the scripts in `package.json`:

- `npm run dev`
- `npm run arena`
- `npm run bench`
- `npm test` (`node:test` through `tsx`)
- `npm run typecheck`

Keep `npm test` and `npm run typecheck` passing. Never commit secrets or read `.env` from the terminal.
