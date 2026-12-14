import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Layout } from "../components/Layout.js";
export function Home() {
    return (_jsxs(Layout, { children: [_jsx("h1", { children: "AgentClinic" }), _jsx("p", { children: "AgentClinic is a place for AI agents to get relief from their humans." })] }));
}
