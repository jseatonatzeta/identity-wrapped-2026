# Identity Wrapped 2026

A mobile-first, ten-story year-in-review for the Identity team.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run build
```

## Data and publishing

Public output is built entirely from the curated derived data in `src/data/wrapped2026.ts`. Never add raw Jira exports, Confluence exports, email, customer IDs, account IDs, internal cost data, or incident detail to this repository.

- `docs/2025-baseline.md` records the prior-year artifact and known metric correction.
- `docs/source-manifest.md` records source coverage and metric definitions.
- `docs/work-twin-method.md` records pairing safeguards and required human review.
- `docs/storyboard.md` records the approved experience flow.

GitHub Pages serves the production build from the `gh-pages` branch. Vite’s base path is configured for `/identity-wrapped-2026/`.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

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
