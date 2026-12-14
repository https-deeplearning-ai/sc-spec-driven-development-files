# Phase 1 Requirements — Project Shell

## Scope

Serve a running AgentClinic site from server-side TypeScript.

This phase includes:

- Adding the recommended Hono server and a development start command
- Rendering a minimal HTML response from the server
- A minimal AgentClinic home page at `/`
- Confirming the site loads in a modern browser
- A responsive layout that works on narrow and wide viewports

The home page is a single HTML document. It names the clinic and states its purpose in one short sentence. It does not need clinic sections, sample records, or interactive behavior.

### Home page

| Element | Requirement |
|---|---|
| Route | `GET /` |
| Document title | `AgentClinic` |
| Heading | An `h1` containing `AgentClinic` |
| Purpose line | One short sentence that AgentClinic is a place for AI agents to get relief from their humans |

### Out of scope

- Shared page layout and primary navigation (Phase 2)
- The fuller home page introduction and clinic-section navigation (Phase 2)
- A base stylesheet and visual styling (Phase 2)
- Dashboard, agents, ailments, therapies, and appointments
- SQLite persistence
- Authentication
- A client-side application

## Decisions

### Hono on Node

Use Hono as the web framework, matching `specs/tech-stack.md`. The server runs on Node.js with the project's existing TypeScript setup.

### Development start command

Add a development start command that runs the TypeScript server directly, using `tsx` or an equivalent TypeScript runner. Developers start the site with that command rather than compiling to `dist/` first.

### Server-rendered HTML

Pages are rendered on the server. The browser receives HTML. The home page is a minimal HTML document, not a plain-text greeting and not a JSON payload.

### Minimal home page

`GET /` returns the AgentClinic home page. The page identifies the clinic by name and states the mission in one sentence. Shared layout, primary navigation, and styling stay out of this phase so the page remains a minimal front door on top of the project shell.

### Default port 3000

The development server listens on port 3000 unless the environment sets a different port.

### Node adapter

Hono needs a Node server adapter to listen for HTTP requests. `@hono/node-server` is the adapter for this phase, because the stack runs Hono on Node.

### Layout components in their own files

The shared layout is composed from `Header`, `Main`, and `Footer`. Each of those components lives in its own file so the layout stays easy to follow as later clinic pages reuse it.

### Responsive design

The web UI follows responsive design. The shared layout includes a viewport meta tag, and the stylesheet uses mobile-first rules with CSS custom properties and `min-width` media queries so the page remains readable on narrow and wide screens.

### Vitest validation

Validation uses Vitest, matching `specs/tech-stack.md`. The Hono application is exported separately from the server bootstrap so tests can request routes without starting the listener. Run the suite with `npm test`.

## Context

This is a small, reliable course demo. The project shell exists to prove that server-side TypeScript can serve a page a modern browser can open. The minimal home page gives that shell a recognizable AgentClinic front door.

Keep the home page plain HTML. This phase does not add a layout, CSS, a database, or later clinic pages.

`specs/mission.md` describes AgentClinic as a place for AI agents to get relief from their humans. The home page states that purpose plainly. The clinic is played straight; comedy belongs in later content.

`specs/tech-stack.md` calls for server-side TypeScript, Hono, server rendering, Node.js, and Vitest validation. Follow that stack. Do not add a client-side framework.

The current application is a TypeScript project with a `build` script and a placeholder `src/index.ts` that logs a development message. This phase replaces that placeholder with the Hono server and the minimal home page.

Stakeholder guidance that applies here:

- **Mary (engineering):** a reliable site on a TypeScript stack. The shell should start cleanly and typecheck.
- **Steve (marketing):** the site should work well in a modern browser, including narrow and wide viewports. The minimal home page must load there.
- **Susan (product):** agents, ailments, therapies, and booking come in later phases.
