import { jsx as _jsx } from "hono/jsx/jsx-runtime";
import { serve } from "@hono/node-server";
import { readFile } from "node:fs/promises";
import { Hono } from "hono";
import { html } from "hono/html";
import { Home } from "./pages/Home.js";
import { stylesheetFile, stylesheetHref } from "./styles/stylesheet.js";
const app = new Hono();
app.get(stylesheetHref, async (c) => {
    const css = await readFile(stylesheetFile, "utf8");
    return c.body(css, 200, { "Content-Type": "text/css; charset=UTF-8" });
});
app.get("/", (c) => {
    return c.html(html `<!DOCTYPE html>${(_jsx(Home, {}))}`);
});
const port = Number(process.env.PORT) || 3000;
serve({ fetch: app.fetch, port }, (info) => {
    console.log(`Listening on http://localhost:${info.port}`);
});
