# RAD Template

This project couples a Next.js App Router application with a Vite bundle that ships Daikin design system web components and custom components. The README outlines the developer workflow and the conventions that support localization and web component loading.

## Using This Template

1. Click **Use this template** in GitHub (top right of the repository page) to create your own copy.
2. Clone the newly created repository to your machine, then follow the steps below.

## Prerequisites

- Node.js 22 or newer

## Getting Started

Install dependencies, set environment, and run the Next.js dev server:

```bash
npm install
cp .env.example .env.local
npx auth secret

npm run dev
```

By default the app is served at [http://localhost:3006](http://localhost:3006). The first load pulls in the prebuilt web components bundle from `public/webcomponents.js`.

### Configure `.env.local`

Authentication relies on NextAuth and a Keycloak provider. Before running the dev server, change `.env.example` to `.env.local` file in the project root (Next.js automatically reads it) with the required settings:

```bash
RAD_URL=replace-with-homepage-url
AUTH_SECRET=replace-with-a-generated-secret
AUTH_KEYCLOAK_ID=rad-test2
AUTH_KEYCLOAK_SECRET=ask-your-team-for-this
AUTH_KEYCLOAK_ISSUER=https://sso-dev.daikinlab.com/auth/realms/daikin
BYPASS_AUTH=false
```

`AUTH_SECRET` should be a strong random string (use `openssl rand -base64 32` if you need a new one) and the Keycloak credentials must match the realm/application assigned to your environment. Restart the dev server after updating these values.

Set `BYPASS_AUTH=true` if you want to skip the Keycloak login flow locally; the app will load with a mock developer session instead.

### Helpful Scripts

- `npm run dev:webcomponents` — rebuilds the web components bundle in watch mode while you iterate
- `npm run bundle:webcomponents` — produces a production bundle once
- `npm run build` — runs the Vite bundle step first (`prebuild`) and then the full Next.js production build

Run the web components watcher in a separate terminal whenever you edit files under `app/webcomponents.ts`.

## Docker

Build the production image and run it with the required environment variables supplied at runtime:

```bash
npm run docker:build
docker run -p 3006:3006 \
    -e RAD_URL=http://localhost:3006 \
    -e AUTH_SECRET=replace-with-secret \
    -e AUTH_KEYCLOAK_ID=rad-test2 \
    -e AUTH_KEYCLOAK_SECRET=ask-your-team-for-this \
    -e AUTH_KEYCLOAK_ISSUER=https://sso-dev.daikinlab.com/auth/realms/daikin \
    -e BYPASS_AUTH=false \
    -e AUTH_TRUST_HOST=true \
    rad-template
```

or

```bash
docker run --rm -p 3006:3006 --env-file .env.local rad-template
```

The container listens on port `3006` (as defined by `npm run start`). Adjust the exposed port and environment variable values to match your deployment target.

## Testing

The project ships two complementary suites: quick Vitest-based component tests and Playwright end-to-end coverage.

- `npm run test:component` runs unit and component tests in watch mode with Vitest. Use `npm run test:component:coverage` for an instrumented run or `npm run test:component:ui` to inspect results in the Vitest UI.
- `ENV="local" npm run test:e2e` executes the Playwright suite headlessly. Make sure the Next.js dev server is running (`npm run dev`) and that your `.env.local` matches the target environment before starting the run.
- `ENV="local" npm run test:e2e:dev` launches the Playwright trace viewer so you can re-run scenarios interactively while debugging failures.

## Locale System (`app/locale`)

The locale layer is responsible for returning a typed `TextBundle` that feeds navigation labels, headers, and other copy rendered in `app/layout.tsx`.

- **Where translations live** — Each supported language exports a `TextBundle` from `app/locale/<locale>.ts`, and `app/locale/types.ts` defines the shared contract. Current locales are `en` and `ja`.
- **How locale is chosen** — `loadTexts(locale?: string)` receives the locale stored on the signed-in user (`session.user?.locale`). The helper normalizes values such as `ja-JP` to the base `ja` and falls back to English when the locale is missing or unsupported.
- **Adding a locale** — Add the language code to `SupportedLocale` in `types.ts`, create `app/locale/<code>.ts` that exports a `TextBundle`, and extend the `LOADERS` record in `index.ts`. The dynamic imports ensure new bundles are only loaded when requested.

Because the loader is async, any component that needs localized text should call `loadTexts` server-side (as `app/layout.tsx` does) and pass the resolved copy down through props. This keeps the initial render fully translated without an extra client round-trip.

## Web Components Integration

The project ships Daikin design system web components and custom UI in a single Vite-built bundle.

### `app/webcomponents.ts`

All custom elements are imported once from this file to avoid a flash of unstyled content (FOUC). It grabs:

- Design system primitives from `@daikin-oss/design-system-web-components`

`app/layout.tsx` synchronously requires the generated bundle by inserting `<script src="/webcomponents.js">` into the document head.

### React wrappers (`app/components/dds-wrappers.tsx`)

When React needs to render one of the custom elements, it uses the wrappers built with `@lit/react`. These wrappers:

- Resolve each constructor from `customElements.get('daikin-*')` so the existing `webcomponents.js` bundle supplies the runtime implementation (no duplicate imports in the client bundle).
- Import the Daikin classes as **type-only** dependencies, which keeps full TypeScript IntelliSense for attributes/events while emitting zero extra JavaScript.
- Expose documented custom events (e.g., `onToggle`, `onClose`) via the `events` map passed to `createComponent`.

If you add a new Daikin element:

1. Import its type in `dds-wrappers.tsx`.
2. Create a new wrapper with `createComponent`, using `resolveElementClass<typeof MyElement>('daikin-my-element')`.
3. Update `app/webcomponents.ts` so the underlying web component is still registered before React hydrates.

### `vite.config.ts`

Vite is configured in library mode to treat `app/webcomponents.ts` as the entry point and emit `public/webcomponents.js` with a UMD wrapper. Key details:

- `outDir: 'public'` lets Next.js serve the bundle as a static asset without additional routing.
- `emptyOutDir: false` prevents wiping other files in `public/` when rebuilding.
- `entryFileNames: 'webcomponents.js'` guarantees a stable filename that the layout can reference.
- Source maps and minification are enabled for debugging and production, respectively.

Any dependency you import into `app/webcomponents.ts` becomes part of this bundle. After updating imports, rerun `npm run bundle:webcomponents` (or keep `npm run dev:webcomponents` running) so the latest code is available to the Next.js app.

## GraphQL APIs

See full guide on [GraphQL APIs](/docusaurus/docs/graphql-api).

## Bedrock APIs

The endpoint `/api/bedrock` acts as a proxy to Bedrock APIs. GraphQL Requests sent to this route are forwarded to the Bedrock services. To set the cluster, update `BEDROCK_API_URL` in `.env.local`

## Documentation Site

The project includes a [Docusaurus](https://docusaurus.io/) documentation site served at `public/docs`. Documentation source files live in the `/docusaurus/docs` directory.

### Developing Docs

Run the Docusaurus dev server separately from the Next.js app:

```bash
npm run docs:dev     # Start Docusaurus dev server on port 3000
npm run docs:build   # Build static docs to public/docs/
npm run docs:clear   # Clear Docusaurus cache
```

The `npm run build` command automatically builds the docs as part of the `prebuild` step.

### Access Control

By default, `/docs` is protected behind SSO (Keycloak). To make docs publicly accessible without authentication, set:

```bash
PUBLIC_DOCS=true
```

in your `.env.local` or deployment environment variables.

### Customizing Docs

This is template documentation — replace it with content specific to your application. See the [Editing These Docs](/docusaurus/docs/index) guide for details on file structure, sidebar config, and Docusaurus features.

## Databricks

The project includes a reference integration that connects GraphQL queries to a Databricks SQL Warehouse. See full guide on [Databricks](https://daikin-dsv.github.io/module_federation/docs/get-started/data-fetching/databricks).

## Deploy Preview

Deploy previews can be configured in the Netlify UI: [Configure Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/#configure-deploy-previews)

## GitHub Secrets for running Playwright on Netlify Deploy Preview (CI)

This project runs Playwright tests against Netlify Deploy Previews in GitHub Actions.
To support this, the following secrets must be configured in GitHub.

- `NETLIFY_AUTH_TOKEN`: Used by GitHub Actions to query the Netlify deploy API, wait for a Deploy Preview to finish, and retrieve the exact Deploy Preview URL. (Found under Netlify → User Settings → Applications → Personal Access Tokens)
- `NETLIFY_SITE_ID`: The unique Netlify Project/Site ID for this project. (Project Configuration → General → Project details → Project ID)

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vite Library Mode Guide](https://vitejs.dev/guide/build.html#library-mode)
- [Daikin Design System Web Components](https://www.npmjs.com/package/@daikin-oss/design-system-web-components)

For deployment, follow the standard Next.js guidance or the platform instructions for your hosting provider (e.g., Vercel).
