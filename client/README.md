# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Patient data modes

The patient screen uses the shared service in `src/services/patients.ts`. Its data source is selected by the Vite mode:

- `development` uses the fixtures in `src/data/mockPatients.ts`. It runs entirely in the browser, needs no API or database, and resets to the fixture data when the page is reloaded.
- `server` requests `GET /api/patients` from the local API. It does not silently fall back to fixture data if the API is unavailable.
- `production` also uses the API.

Run these commands from the repository root:

```sh
# Client with in-memory fixture data; API and database are not needed.
npm run dev:client

# Client in server mode only; start the API and database separately.
npm run dev:client:server

# Full development setup: server-mode client and API.
npm run dev
```

Running `npm run dev` from `client/` starts Vite in development mode, which uses fixture data. The Vite development proxy forwards `/api` requests to `http://localhost:3000` in server mode; the API path is preserved.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
	"$schema": "./node_modules/oxlint/configuration_schema.json",
	"plugins": ["react", "typescript", "oxc"],
	"options": {
		"typeAware": true
	},
	"rules": {
		"react/rules-of-hooks": "error",
		"react/only-export-components": ["warn", { "allowConstantExport": true }]
	}
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Supabase Auth

1. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from your Supabase project.
2. Enable Email authentication in the Supabase dashboard.
3. Run `npm run dev`.

The app exposes `signIn`, `signUp`, and `signOut` through `useAuth`. `/home` is protected and redirects unauthenticated users to `/login`. The header's Login button starts an in-memory demo session and navigates to `/home`; it does not authenticate with or persist a session to Supabase. Login and register components are intentionally empty scaffolds. Never expose a Supabase `service_role` key in this client.

## Temporary layout placeholders

Use `<DevPlaceholder text="FOOTER" />` to visualize a component's available space while building the layout. It fills its parent's width and height, with a minimum height for unconstrained containers. Production builds warn when a `DevPlaceholder` is present; remove these before release.

## Code formatting

Run `npm run format` from the repository root to format client and server files with Prettier, or `npm run format:check` to verify them. Prettier uses tabs for indentation. The local `../.vscode/settings.json` is ignored by Git and sets this workspace's tab display width to 4; each developer can choose their own editor display settings.

## Project tasks

- [ ] Add automated tests for the main client flows in both client data modes.
- [ ] Share client and server entity types through a `shared/` package, inferring types from the server's Zod schemas where possible.
- [ ] Organize client code by feature as areas such as patients, appointments, and clinical records grow.
- [x] Enable npm workspaces for the client and server so dependencies and shared packages can be managed from the repository root.
