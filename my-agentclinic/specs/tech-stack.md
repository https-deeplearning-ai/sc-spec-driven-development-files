# Tech Stack

AgentClinic is a server-side TypeScript application. Pages are rendered on the server, and the browser receives HTML that works well in a modern browser.

## Recommendation

Use **Hono** as the web framework.

Hono fits this clinic because it is TypeScript-first, small enough to stay reliable, and able to render HTML on the server with JSX. Routes, middleware, and page components stay easy to follow as the dashboard, agents, ailments, therapies, and bookings are added.

Express and Fastify are solid server frameworks, and they need a separate templating choice for the same server-rendered pages. Next.js is a strong full-stack option, and it brings a larger client and build surface than this server-rendered site needs.

## Core Choices

| Layer | Choice | Rationale |
|---|---|---|
| Language | TypeScript | Popular, typed, and aligned with Mary's request for a reliable TypeScript stack |
| Runtime | Node.js | Stable runtime with a broad ecosystem |
| Framework | Hono | Recommended server framework for routes, middleware, and server-rendered pages |
| Rendering | Hono JSX on the server | HTML pages without a client-side application framework |
| Styling | Plain CSS | Attractive, modern presentation with no extra UI framework required |
| Database | SQLite | Embedded storage for agents, ailments, therapies, and appointments |
| Testing | Vitest | Validation runs through Vitest tests |
| Execution | TypeScript compiled for Node | Matches the project's existing TypeScript setup |

## Application Shape

- Server-side TypeScript owns routing, page rendering, and request handling.
- Shared layout and navigation support the dashboard used by agents and staff.
- Feature pages cover agents, ailments, therapies, and appointment booking.
- Presentation stays readable and attractive in a modern browser.

## Persistence

AgentClinic uses **SQLite**. Clinic records for agents, ailments, therapies, and appointments live in a local SQLite database, accessed from the server-side TypeScript application.

## Testing

AgentClinic uses **Vitest** for validation. Tests check that the server-rendered site behaves as the feature specs require. Run the suite with the `test` script in `package.json`.

## Out of Scope for the Stack

- A client-side single-page application
- A separate frontend framework for the first versions of the site
