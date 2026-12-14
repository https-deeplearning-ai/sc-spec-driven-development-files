# Phase 1 Validation — Project Shell

## Definition of done

This phase can be merged when every check below passes.

## Automated checks

### Typecheck

```
npm run typecheck
```

The command exits with code 0 and reports no TypeScript errors.

### Build

```
npm run build
```

The command exits with code 0.

### Tests

```
npm test
```

The command exits with code 0. Vitest checks cover the home page response, the shared layout, and the linked stylesheet.

### Home page response

With the development server running:

```
curl -s -D - http://localhost:3000/
```

The response status is `200`. The body is HTML and includes an `<html>` element. The document title is `AgentClinic`. The body contains an `h1` with the text `AgentClinic` and a sentence that AgentClinic is a place for AI agents to get relief from their humans.

## Manual checks

1. Run the development start command. The server starts without errors and listens on port 3000.
2. Open `http://localhost:3000/` in a modern browser. The AgentClinic home page loads, showing the clinic name and the purpose sentence.
3. Confirm the page is plain HTML from this phase: no shared layout, no primary navigation, no stylesheet, and no database-backed clinic pages.

## Tone check

The home page names AgentClinic and states its purpose in plain, serious wording. It does not introduce later clinic features, jokes, or marketing flourish.

## Merge criteria

- Hono is installed and the development start command runs the server.
- `GET /` returns the minimal AgentClinic home page.
- The home page shows the title and heading `AgentClinic` and the purpose sentence.
- The site loads in a modern browser.
- Typecheck, build, and `npm test` succeed.
- Scope stays within the project shell and minimal home page described in `requirements.md`.
- `Header`, `Main`, and `Footer` each live in their own files.
