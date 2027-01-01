# EPBN Platform

The repository's initial application baseline: a small Node.js/TypeScript HTTP
service with a health endpoint, validated configuration, tests, and CI.

This is not the CEO Orchestration Hub yet. MCP, agents, PostgreSQL, vector
search, authentication, and orchestration remain future work and are not
implemented by this baseline.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```sh
npm ci
npm run dev
```

The service listens on `http://localhost:3000` by default. Set `PORT` to a
whole number from 1 to 65535 to use another port.

```sh
curl http://localhost:3000/health
```

The health endpoint returns `{"status":"ok"}` for `GET /health`. Unknown paths
return 404, and methods other than GET return 405.

## Verify

```sh
npm run typecheck
npm test
npm run build
```

GitHub Actions runs type checking and tests on pull requests to `main` and on
pushes to any branch.

## Current scope

The service intentionally has no database, authentication, external
integrations, or agent execution. Establish this app and CI foundation before
adding EPBN orchestration behavior.

## License

MIT. See [LICENSE](LICENSE).
