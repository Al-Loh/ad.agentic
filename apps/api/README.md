# Fastify API

Install dependencies and run `pnpm setup:local` from the
[workspace root](../../README.md). Run the following commands in `apps/api`.

- `pnpm dev` loads the shared and API local settings, watches TypeScript and
  reloads the server on changes.
- `pnpm build` compiles the API and its workspace dependencies.
- `pnpm start` serves the compiled plugin at <http://127.0.0.1:3000/> by default
  (run `pnpm build` first). Supply `PUBLIC_ORIGIN` and `BETTER_AUTH_SECRET` via
  the environment.
- `pnpm test` runs the config, plugin and Fastify injection tests with Vitest
  and reports V8 coverage. No listening server is required.
