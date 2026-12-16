# Fastify API

Install dependencies from the [workspace root](../../README.md). Run the
following commands in `apps/api`.

- `pnpm dev` watches TypeScript and reloads the server on changes.
- `pnpm build` compiles the API and its workspace dependencies.
- `pnpm start` builds and serves the compiled plugin at <http://127.0.0.1:3000/>.
- `pnpm test` checks the generated plugin and both starter routes using Node's
  test runner and Fastify injection. No listening server is required.
