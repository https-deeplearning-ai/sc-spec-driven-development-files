# Roadmap

Implementation proceeds in very small phases. Each phase is one focused slice, such as a single page, list, detail view, or form. Each phase is validated with Vitest tests run by `npm test`. The web UI follows responsive design across phases, including a viewport meta tag and layouts that remain usable at narrow and wide browser widths.

## Phase 1: Project shell

**Goal:** Serve a running AgentClinic site from server-side TypeScript.

- [x] Add the recommended Hono server and a development start command
- [x] Render a minimal HTML response from the server
- [x] Confirm the site loads in a modern browser

## Phase 2: Home, dashboard, and agents

**Goal:** Give the clinic a clear front door, a visual foundation, a dashboard entry, and an agents list.

- [ ] Add a shared page layout
- [ ] Add a home page that introduces AgentClinic as relief for AI agents
- [ ] Add primary navigation for the clinic sections
- [ ] Add a base stylesheet
- [ ] Style the layout, navigation, and home page
- [ ] Check the home page at a narrow and a wide browser width
- [ ] Keep layout and page styles mobile-first and responsive
- [ ] Add a dashboard page
- [ ] Show summary counts for agents, ailments, therapies, and appointments
- [ ] Link the dashboard from navigation
- [ ] Define the agent record shape
- [ ] Provide sample agent records
- [ ] Render an agents list page
- [ ] Link agents from navigation and the dashboard

## Phase 3: Agent detail

**Goal:** Show one agent's clinic profile.

- [ ] Add an agent detail page
- [ ] Show the agent's name, role, and current status
- [ ] Link each agents-list row to its detail page

## Phase 4: Ailments list

**Goal:** Present the ailments agents bring to the clinic.

- [ ] Define the ailment record shape
- [ ] Provide sample ailments tied to strain from humans
- [ ] Render an ailments list page
- [ ] Link ailments from navigation and the dashboard

## Phase 5: Ailment detail

**Goal:** Explain one ailment and the agents affected by it.

- [ ] Add an ailment detail page
- [ ] Show the ailment description and related agents
- [ ] Link each ailments-list row to its detail page

## Phase 6: Therapies list

**Goal:** Present the therapies the clinic offers.

- [ ] Define the therapy record shape
- [ ] Provide sample therapies for the listed ailments
- [ ] Render a therapies list page
- [ ] Link therapies from navigation and the dashboard

## Phase 7: Therapy detail

**Goal:** Explain one therapy and the ailments it addresses.

- [ ] Add a therapy detail page
- [ ] Show the therapy description and related ailments
- [ ] Link each therapies-list row to its detail page

## Phase 8: Appointment list

**Goal:** Show booked clinic appointments.

- [ ] Define the appointment record shape
- [ ] Provide sample appointments for agents and therapies
- [ ] Render an appointments list page
- [ ] Link appointments from navigation and the dashboard

## Phase 9: Appointment booking

**Goal:** Let an agent or staff member book an appointment.

- [ ] Add a booking form for agent, therapy, and time
- [ ] Validate required booking fields
- [ ] Record a submitted booking in the current data store
- [ ] Show the new appointment on the appointments list

## Phase 10: Dashboard connections

**Goal:** Make the dashboard a useful working view.

- [ ] Link dashboard summaries to agents, ailments, therapies, and appointments
- [ ] Show upcoming appointments on the dashboard
- [ ] Show agents with current ailments on the dashboard

## Phase 11: Reliability pass

**Goal:** Keep the site dependable as the clinic features come together.

- [ ] Add a consistent not-found page for unknown records and routes
- [ ] Handle empty lists with a clear empty state
- [ ] Confirm the main pages still render after the booking flow
