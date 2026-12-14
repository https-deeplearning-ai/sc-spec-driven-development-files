# Phase 1 Plan — Project Shell

## 1. Add the Hono server

1. Install `hono` and `@hono/node-server`.
2. Install `tsx` as a development dependency so TypeScript can run directly.
3. Keep `"strict": true` in `tsconfig.json`.

## 2. Serve a minimal HTML response

1. Replace the placeholder in `src/index.ts` with a Hono application. If JSX rendering is used, the entry file may be `.tsx` and `tsconfig.json` must support that.
2. Add a `GET /` route that returns a minimal HTML document.
3. Start the server on port 3000 with the Node adapter, and log the listening address.

## 3. Add a minimal AgentClinic home page

1. Make `GET /` the AgentClinic home page.
2. Render a complete HTML document whose title is `AgentClinic`.
3. Show an `h1` with the text `AgentClinic`.
4. Add one short sentence that AgentClinic is a place for AI agents to get relief from their humans.
5. Keep primary navigation for later clinic sections out of this phase.

## 4. Add the development start command

1. Add a `dev` script that starts the TypeScript server with `tsx` or an equivalent runner.
2. Keep the existing `build` script working with the server entry point.
3. Add a `typecheck` script that runs `tsc --noEmit`.

## 5. Add a main layout with header, main, and footer

1. Create a main `Layout` component that renders the shared HTML shell: document, head, and body. Include a viewport meta tag for responsive rendering.
2. Compose that layout from three subcomponents: `Header`, `Main`, and `Footer`. Keep each of those components in its own file.
3. Render the AgentClinic home page through the layout, with the page content inside `Main`.
4. Create a CSS file for the layout and home page, using mobile-first responsive styles, CSS custom properties, and `min-width` media queries.
5. Import the stylesheet path in the layout and link to it from the document head.
6. Serve the CSS file from the Hono server so the browser can load it.

## 6. Confirm the site loads

1. Run the typecheck script and confirm it exits successfully.
2. Start the development server.
3. Request `/` and confirm the response is the AgentClinic home page.
4. Request the linked stylesheet and confirm it loads.
5. Open the site in a modern browser and confirm the home page loads with the shared layout.
6. Confirm the layout includes the viewport meta tag and remains usable at a narrow and a wide browser width.
7. Run `npm test` and confirm the Vitest suite exits successfully.

## 7. Support Vitest validation

1. Export the Hono application separately from the server bootstrap so tests can request routes without binding a port.
2. Keep the `test` script in `package.json` as the Vitest entry point.
3. Validate the home page, layout, and stylesheet with Vitest tests.
