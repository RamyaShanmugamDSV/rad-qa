---
title: Welcome
sidebar_position: 1
slug: /
---

# Your Application Docs

:::tip Customize This Page
This is a **reference implementation** of a documentation site built with [Docusaurus](https://docusaurus.io/). Replace this content with documentation for your application.
:::

## Quick Start

```bash
npm install
cp .env.example .env.local
npx auth secret
npm run dev
```

The app runs at [http://localhost:3006](http://localhost:3006).

## Key Features

<!-- Replace these with your application's features -->

- **Feature One** — Describe what your app does
- **Feature Two** — Highlight key capabilities
- **Feature Three** — Link to relevant guide pages

## Useful Commands

| Command                     | Description                             |
| --------------------------- | --------------------------------------- |
| `npm run dev`               | Start Next.js dev server (port 3006)    |
| `npm run dev:webcomponents` | Watch and rebuild web components bundle |
| `npm run build`             | Full production build                   |
| `npm run test:component`    | Run Vitest component tests              |
| `npm run test:e2e`          | Run Playwright E2E tests                |

Set `BYPASS_AUTH=true` in `.env.local` to skip SSO login during local development.

## API Reference

| API                                        | Description                   |
| ------------------------------------------ | ----------------------------- |
| [Temperature Conversion](./graphql-api.md) | GraphQL API reference example |

## RAD Template Documentation

For comprehensive documentation on the RAD Template framework this app is built on, see the **[RAD Template Guide](https://daikin-dsv.github.io/module_federation/docs/get-started/rad-template/)**.

## Maintaining This Docs Site

Documentation source files live in `docusaurus/docs/`. Each `.md` file becomes a page — the URL is derived from the filename (e.g. `graphql-api.md` → `/docs/graphql-api`).

| Command              | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `npm run docs:dev`   | Hot-reloading preview at [localhost:3000](http://localhost:3000) |
| `npm run docs:build` | Build static docs into `public/docs/`                            |
| `npm run docs:clear` | Clear Docusaurus cache and build artifacts                       |

The production build (`npm run build`) runs `docs:build` automatically. Set `PUBLIC_DOCS=true` in `.env.local` to make docs publicly accessible without SSO.

See the [RAD Template Guide](https://daikin-dsv.github.io/module_federation/docs/get-started/rad-template/) for full details on configuring and customizing the documentation site.
