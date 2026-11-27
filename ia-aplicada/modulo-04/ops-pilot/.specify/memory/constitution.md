# OpsPilot Constitution

## Core principles

### 1. Runtime and stack

Target Node.js 22 LTS. Use TypeScript ESM with strict type checking, Express for HTTP, and MySQL through Sequelize. The APO is a LangChain/LangGraph agent using OpenRouter. Load environment variables with Node's native `--env-file`; do not add `dotenv`.

### 2. Validate at boundaries

Use Zod to validate inputs and outputs at HTTP and CLI boundaries. Do not let unvalidated external data enter domain logic.

### 3. Keep responsibilities layered

Organize application code into Model, Service, and Controller layers. Keep domain behavior in services, persistence in models, and translate domain error classes at the HTTP or CLI boundary.

### 4. Test and typecheck every change

Every new behavior must have focused tests using `node:test` via `tsx`. Keep `npm test` and `npm run typecheck` passing.

### 5. Protect secrets

Never commit secrets or read `.env` from the terminal. Use environment variables supplied at runtime.

## Specification and implementation workflow

Follow this order for every feature:

1. `/speckit.specify`: define the requirement and version its specification in the repository.
2. `plan`: derive an implementation plan from the specification.
3. `task`: break the accepted plan into actionable tasks.
4. `implement`: implement the tasks and verify behavior with the project checks.

## Governance

Specifications and implementation must comply with this constitution and the scripts in `package.json`. If a change requires an exception, update this constitution and the affected specification in the same change.
