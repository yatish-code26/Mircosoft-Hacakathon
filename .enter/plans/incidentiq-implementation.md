# IncidentIQ implementation plan

## Context
Build the actual IncidentIQ incident-to-customer-recovery product, not a presentation, chatbot, landing page, or dashboard mockup. The seven-slide PPT is the primary specification; the three supplied images guide architecture and interface design. All demo signals and outcomes must pass through persisted, auditable backend processing.

### Materials reviewed and decisions
The PPT contains seven image-only slides, without text objects or speaker notes. All seven were read with local OCR in memory after the document reader returned empty slide markers. OCR is imperfect for small diagram labels; the separately supplied architecture and command-center images provide directly visible detail.

| Source | Requirements extracted |
| --- | --- |
| Slide 1 | IncidentIQ; AI-Powered Cloud Incident Intelligence & Customer Recovery; Customer Support track; “Detect early. Investigate intelligently. Recover with context.” |
| Slide 2 | Operational symptoms and customer symptoms are fragmented views of one incident; IncidentIQ is the missing intelligence layer. |
| Slide 3 | DETECT → CORRELATE → INVESTIGATE → ASSESS → RECOVER → ESCALATE; early warning, evidence-backed timelines, customer-specific guidance, packaged human escalation. |
| Slide 4 | Separate deterministic signal processing, AI reasoning, EnterPro orchestration, and final human control. |
| Slide 5 | Six connected capabilities; technical severity differs from business severity. E-commerce/Website, Financial Services/Payments API, and Development/API illustrate different consequences, not fixed outcomes. |
| Slide 6 | Simulated prototype versus future live ticketing, observability, service-health, customer-system, and knowledge-base connectors. “We simulated the infrastructure. We built the intelligence layer.” |
| Slide 7 | Southeast Asia degradation; latency, 504s, authentication failures, customer reports; likely network/edge hypothesis; signal drift through escalation demo. |
| Architecture image | Five input sources, normalization, multi-dimensional correlation, relational incident context, evidence-grounded reasoning, recovery, workflow, human approval. |
| Command-center image | Five-item sidebar, pipeline, five signal charts, central regional visualization, incident summary, timeline, impact table, recovery panel. |
| Cloud-intelligence image | Navy/blue visual identity and signal-to-customer relationships; not an application background or fake interactive dashboard. |

**User-confirmed model roles:** GPT 6 Astra is only the application-building model for coding, architecture, debugging, and general builder tasks. Qwen 3.8 Max Preview is the actual runtime investigation engine, preserving the PPT's Qwen requirement. It powers the DETECT/CORRELATE → INVESTIGATE reasoning step and generates structured investigation output; deterministic signal processing and correlation remain system logic. The UI must explicitly identify “Qwen AI Reasoning” and “Qwen 3.8 Max Preview.” GPT 6 Astra must not be used as a runtime fallback or presented as Qwen output. Preserve a provider abstraction so a future explicitly authorized provider change does not require rewriting the application. Email/password signup and login are selected, with an isolated demo workspace per account.

Enter Cloud and AI capability are enabled. Read-only database inspection returned no public tables; preserve any existing objects discovered during implementation. Installed `pg_cron` and `pg_net` support a genuine server-side monitoring design; scheduling permissions and execution still require verification.

## Recommended architecture

### 1. Application and security boundary
Use the existing React/Vite/TypeScript app, React Router, TanStack Query, Tailwind, shadcn primitives, Recharts, Zod, and Lucide. Keep CSR: this is an authenticated operational application, not public marketing content.

Routes: `/auth`, `/` (Incident Center), `/customers`, `/customers/:customerId`, `/investigations`, `/investigations/:incidentId`, `/reports`, `/settings`. Protect all operational routes and APIs. Restore sessions on reload; expose sign out; preserve return navigation. Register the auth listener before session restoration and do not perform asynchronous backend work inside its callback.

Server authorization derives account identity from verified authentication, never client-supplied owner IDs. Each account owns its workspace; only that owner can operate or approve its demo. RLS scopes every table and join. Clients cannot directly write hypotheses, assessments, workflow state, or audit records. RPC functions have restricted grants, fixed search paths, and explicit authorization; worker-only functions are not public APIs.

### 2. Structured data model
Use short, stable `iq_` business table names after collision inspection. All run-specific records carry workspace/run ownership and foreign keys; tenant-consistent joins prevent cross-workspace references.

- Identity/demo: `iq_workspaces`, `iq_demo_runs`, `iq_scenario_steps`, `iq_processing_rules`, `iq_pipeline_jobs`.
- Context: `iq_customers`, `iq_applications`, `iq_services`, `iq_regions`, `iq_application_services`, `iq_service_dependencies`, `iq_customer_context`, `iq_runbooks`.
- Inputs: `iq_raw_events`, `iq_signals`, `iq_telemetry_events`, `iq_customer_reports`.
- Incident graph: `iq_incidents`, `iq_incident_signals`, `iq_incident_services`, `iq_incident_regions`, `iq_incident_evidence`, `iq_evidence_links`.
- Intelligence: `iq_investigation_runs`, `iq_incident_hypotheses`, `iq_customer_impacts`, `iq_recovery_recommendations`.
- Workflow: `iq_support_actions`, `iq_engineering_escalations`, `iq_workflow_steps`, `iq_approvals`, `iq_audit_events`.

Store rule versions, evidence revisions, source IDs, event/processing times, and model provenance. Enforce unique source-event IDs, active-run uniqueness, valid state transitions, and indexes for workspace/run/time/region/service lookups. Signal rejection and missing-context reasons remain inspectable.

Seed only scenario inputs: customers, criticality, failover availability, dependencies, runbooks, normal baselines, and phase-based simulated signal distributions. Do not seed incident conclusions, priorities, confidence, or recovery outcomes.

### 3. Continuous simulation, normalization, detection, correlation
A server-scheduled, bounded database tick processes active demo runs independently of the browser. Use existing scheduling extensions rather than frontend timers or a never-ending backend function. A persisted lease/expiry prevents abandoned demos consuming resources indefinitely; show a truthful paused/stale state after expiry and allow resume.

`SIMULATE INCIDENT` changes a persisted scenario run into degradation input generation. Every tick emits structured raw telemetry/reports using the stored seed and phase definitions, then executes the same ingestion pipeline exposed for future authenticated incoming events. Database functions own transactional processing; backend functions invoke them through the client/RPC API, never raw SQL.

Normalization validates timestamps, canonical region/service names, units, source/type, value, severity/state, and optional customer/application relationships. Invalid input is rejected or quarantined with a reason before correlation.

Detection evaluates rolling baseline deviation and sustained abnormality across multiple signal families, source diversity, regional concentration, and customer reports. Versioned rules and minimum evidence requirements are stored in the database. A single isolated spike must not create an incident. Persist score components and threshold decisions; a detection score is not a calibrated outage probability.

Correlation requires time overlap plus region/service/dependency/customer relationships, recording matched dimensions and evidence links. Use idempotent incident grouping and locking to update an existing incident rather than create duplicates. Build timeline entries from actual events and audit transitions. Use “Potential Incident Detected,” not outage prediction claims.

The incident knowledge graph is a relational graph. The UI traverses Incident → Region/Service → Signals/Errors → Applications/Customers → Impact → Recovery, with source drill-down. Do not claim a graph database.

### 4. Evidence-grounded AI investigation
Use Qwen 3.8 Max Preview through the enabled AI gateway, only from a backend function. **Before implementation, confirm its authoritative protocol/endpoint mapping and load the matching integration reference:** the available model listing did not expose a Protocol column. Do not guess or silently substitute a model.

Create an immutable investigation evidence snapshot containing linked signals, timeline, regions/services, reports, relevant customer context, dependencies, and runbooks. Redact unnecessary personal data and treat report/runbook text as untrusted input, not model instructions.

Request schema-validated structured output: ranked hypotheses, cited supporting evidence, contrary/missing evidence, unknowns, affected services/regions, suggested customer impact, recovery guidance, and escalation recommendation. Store model identity, snapshot revision, timestamps, status, and validation results.

Validate citations against the snapshot and entity references against the workspace. Reject invalid/unsupported references; bound retries and return “AI investigation temporarily unavailable” on failure. Model narrative remains a hypothesis even with valid citations; reference validation cannot guarantee factual correctness. Display observed evidence directly from stored source records, not model-generated substitutes. Numerical confidence, if returned, is clearly model-estimated and never represented as measured certainty.

A durable investigation job prevents duplicate charges and handles timeouts/retries. A result tied to an old evidence revision is marked stale. Late results from a reset/archived run cannot become the current investigation.

### 5. Customer impact and safe recovery
Deterministic, versioned server-side rules assess each affected application using stored criticality, affected dependency/service/region, observed degradation, failover effectiveness, and business context. Persist contributing factors and reason codes. Keep AI suggestions separate from the calculated impact/priority.

Generate eligible recommendations from applicable runbooks and assessed context: notification, workaround, failover only when available and relevant, engineering escalation, status update, or monitoring. Missing context yields explicit unknowns, not invented failover capability. Customer detail explains why its assessment differs from others.

Customer responses and engineering packages use real evidence, selected context, current recommendations, and clearly qualified hypotheses. They are persisted drafts, not automatically sent messages.

### 6. EnterPro workflow boundary and audit
No executable external EnterPro workflow connector has been verified. Implement a truthful **“EnterPro Workflow — local prototype adapter”** behind a workflow interface. Persist:

Create/Update Incident → Route Investigation → Notify Support (internal record) → Prioritize Customers → Generate Recovery Guidance → Prepare Escalation → Human Approval.

Recommendations follow RECOMMEND → VERIFY → HUMAN APPROVAL. Approval/rejection stores actor, timestamp, reason, target revision, and prior/new state. Changed drafts or evidence invalidate earlier approval. Atomic state checks reject duplicate or stale approval requests.

Approval means approved/prepared within this application, not delivered externally or production infrastructure changed. Allow review, copy, and export of approved packages; do not show “sent” without a real delivery connector and acknowledgement. No automated infrastructure mutation is implemented.

Append audit events for received/rejected signals, incident creation/update, correlation, investigation, recommendations, workflow transitions, approvals/rejections, and demo controls. Preserve historical audit data across resets.

### 7. Reproducible demo and reset
On first authenticated workspace initialization, seed normal-monitoring inputs once through an idempotent backend transaction. Show normal charts and an honest empty incident state. Store simulation seed, relative phase timing, and generated event sequence so replay is reproducible while timestamps reflect the actual run.

`RESET DEMO` requires confirmation, locks the current run, stops its jobs, archives its records, writes a reset audit event, and creates a clean normal run. It does not delete unrelated data or user accounts. Queries and mutations include the active run/version; concurrent simulate/reset/tick/model completion cannot repopulate the new run with stale results. Refreshing the browser does not reset or fabricate the scenario.

### 8. Interface and data access
Deep navy surfaces, blue/cyan navigation and evidence accents, restrained orange for detected incidents, readable neutral text, semantic status tokens, modest radii, and subtle borders. Centralize HSL colors, typography, spacing, chart colors, and motion in the design system; validate contrast rather than relying on the reference's tiny text. No neon spectacle, generic brain imagery, or screenshot-backed interface.

Incident Center follows the reference composition: header and real monitoring heartbeat; pipeline; Signal Overview (Latency, Error Rate, Authentication Failures, Service Health, Customer Reports); lightweight regional SVG visualization; incident summary; timeline; customer impact; recovery and escalation. Region markers and relationships are driven by stored records, not decorative worldwide incident connections.

Clearly separate OBSERVED EVIDENCE, AI HYPOTHESIS, RECOMMENDATION, and UNKNOWN with text labels as well as color. Before investigation, Likely Cause is “Not investigated,” not a seeded conclusion.

Customers support search/filter and detail explanations. Investigations support evidence drill-down, ranked hypotheses, unknowns, graph/timeline, recovery, escalation, and approvals. Reports aggregate stored incidents, signals, impacts, and workflow states by real date/region/service filters. Settings exposes account, monitoring controls, actual AI provider status, versioned detection configuration, and the explicit workflow boundary—no unrelated modules.

Reuse QueryClient for shared queries and invalidation; scope keys by account/run/filter. Use paginated lists and backend aggregation. Show loading, empty, retry, unavailable, and stale-data states separately. Query refresh/realtime updates reflect backend processing; they never drive business outcomes. Clean up timers/subscriptions and ignore obsolete responses.

Desktop-first composition reflows to stacked cards and a mobile navigation drawer. Use accessible table scrolling only inside table containers, keyboard-operable graph alternatives, visible focus, reduced motion, and live-status announcements that do not announce every telemetry point.

## Critical implementation paths and reuse
- Modify `src/App.tsx` and `src/router.tsx`: stable router, session provider, protected routes, route-level error boundaries; preserve `window.__routers__` and existing QueryClient/provider integrations.
- Replace `src/pages/Index.tsx`; add `src/pages/{Auth,Customers,CustomerDetail,Investigations,InvestigationDetail,Reports,Settings}.tsx`.
- Add focused modules under `src/components/incidentiq/`, `src/features/{auth,incidents,customers,investigations,reports,workflow}/`, and `src/lib/incidentiq/` for typed API calls/contracts, not business outcomes.
- Modify `src/index.css`, `tailwind.config.ts`, and relevant `src/components/ui/` variants. Reuse `cn()`, `buttonVariants`, existing dialogs/tables/cards/alerts/tooltips/toasts, Recharts, and Lucide.
- Add backend entrypoints at `supabase/functions/iq-{demo,ingest,investigate,workflow,settings}/index.ts` and focused shared modules under `supabase/functions/_shared/incidentiq/`.
- Apply tables, indexes, RLS, transactional processing functions, scheduled jobs, and seed configuration through database migration tools. Do not hand-edit generated migrations or `src/integrations/supabase/{client,types}.ts`.
- Add `tests/incidentiq/` for rules/API/security/demo regression and browser tests; add explicit test commands in `package.json`.
- Update `index.html` metadata/favicon and `vite.config.ts` production manifest configuration while preserving platform plugins. Preserve existing analytics bootstrap and i18n infrastructure; do not add tracking or languages.

## Implementation checklist
- [ ] Confirm Qwen 3.8 Max Preview protocol and supported invocation; use the actual selected model in server requests and UI labels.
- [ ] Implement email/password signup, login, session restore, sign out, and protected routes.
- [ ] Create account-isolated `iq_` schema with foreign keys, RLS, restrictive write permissions, and ownership-checked RPCs.
- [ ] Persist demo input configuration, context, dependencies, runbooks, rule versions, and idempotent normal initialization.
- [ ] Deploy and verify the bounded scheduled tick, with heartbeat, lease expiry, job locking, and pause/resume behavior.
- [ ] Normalize generated and authenticated ingested events through the same validation path before detection.
- [ ] Persist multi-signal detection decisions, structured correlation links, deduplicated incidents, and event-derived timelines.
- [ ] Build relational incident-context traversal and evidence drill-down from stored relationships.
- [ ] Persist AI evidence snapshots and jobs; validate result structure/citations and handle unavailable, retry, and stale results.
- [ ] Persist customer-specific calculated impact, factor explanations, and runbook-derived recovery eligibility.
- [ ] Persist customer response drafts, engineering packages, internal support notifications, and local workflow steps.
- [ ] Enforce verified, revision-bound human approval/rejection with append-only audit records and no external-delivery claims.
- [ ] Implement transactional simulate/reset controls that preserve audit history and reject old-run work.
- [ ] Implement all five navigation destinations, customer/incident details, real reports, and usable settings.
- [ ] Apply reference-led design tokens and reusable components, including loading/error/empty/stale states.
- [ ] Add regression tests and production build/audit configuration without changing platform-owned integrations.

## Verification checklist
### Positive end-to-end flow
- [ ] New account opens normal monitoring; normal charts come from persisted signals and no incident is pre-created.
- [ ] SIMULATE INCIDENT produces raw events, normalized signals, multi-signal warning, correlated incident, and timeline in that order.
- [ ] Monitoring continues server-side with the browser closed during its active lease; reopening shows persisted progress.
- [ ] Live Qwen 3.8 Max Preview investigation returns ranked hypotheses, linked supporting evidence, contrary/missing evidence, and unknowns.
- [ ] Changing stored application criticality/failover/context changes derived impact or guidance as applicable; UI has no customer-name outcome branches.
- [ ] Generate a customer response, prepare engineering escalation, verify recommendations, approve/reject, and inspect actor-attributed audit entries.
- [ ] Refresh and direct links preserve session, selected incident/customer, persisted results, and active demo state.
- [ ] Charts and reports reconcile with database aggregates and respond to new events and filters.

### Negative/default behavior
- [ ] Single-family spikes, normal baselines, unrelated regions/services, and out-of-window events do not spuriously merge into an incident.
- [ ] Missing context is shown as unknown; unavailable failover never receives a failover recommendation.
- [ ] Invalid timestamps/units/entity IDs are rejected before correlation with safe feedback and an audit reason.
- [ ] Missing authentication, forged ownership IDs, and cross-account reads/writes fail at APIs, RPCs, and RLS—not merely in UI.
- [ ] Model timeout, credits/rate-limit errors, malformed output, fabricated evidence references, and malicious report instructions cannot create observed facts or approved actions.
- [ ] Model failure shows “AI investigation temporarily unavailable” with retry while observed evidence remains usable.
- [ ] Buttons have real handlers; incomplete prerequisites have clear disabled reasons; no dead navigation or blank error screens remain.
- [ ] Approval never sends externally or changes infrastructure; exported packages retain uncertainty and provenance.

### Boundary/concurrency checks
- [ ] Duplicate events, repeated simulate clicks, overlapping scheduler ticks, and retried API calls do not duplicate incidents/actions.
- [ ] Reset during ingestion/investigation/approval produces a clean new run; old jobs/results stay archived and cannot update current state.
- [ ] Reset preserves audit history, other accounts, existing business objects, and unrelated data.
- [ ] Simultaneous or stale approvals are rejected atomically; editing a draft invalidates its approval.
- [ ] Minimum signal windows, threshold boundaries, source diversity, absent data, and late-arriving events have tested deterministic behavior.
- [ ] Paginated signal/audit histories, rapid filters/navigation, and slow out-of-order responses stay bounded and display the correct run.

### Exact validation scope and release gate
- [ ] Run all added unit/integration tests covering normalization, correlation, impact, workflow, reset, authorization, and AI-result validation; add and run an explicit `pnpm test` command.
- [ ] Run browser end-to-end tests for signup/login and the complete judge flow, including retry and reset; add and run `pnpm test:e2e` when the browser runner is available.
- [ ] Validate deployed backend functions and every RPC/API operation with authenticated and unauthorized requests, CORS checks, database assertions, and backend logs.
- [ ] Run `pnpm lint`, `pnpm exec tsc -p tsconfig.app.json --noEmit`, `pnpm exec tsc -p tsconfig.node.json --noEmit`, `pnpm run build`, and `pnpm run build:prod`.
- [ ] Validate backend TypeScript with the available backend runtime checker and deployment checks; frontend build does not validate backend functions.
- [ ] Perform the requested visual inspection of the affected Incident Center at `desktop_1280` and `mobile_390` (assumed verification widths because no exact device was supplied); inspect a larger desktop viewport only if a concrete issue requires it.
- [ ] Verify contrast, keyboard navigation, focus, chart/evidence labels, responsive overflow, console errors, and actual network behavior.
- [ ] Run the frontend performance skill's app-profile production audit when its audit reference/script is accessible; current `audit.md` lookup was unavailable. Record unavailable performance/browser/deployment checks as unverified, never as passed.
- [ ] Search the source/bundle for credentials, fake statistics, fixed business outcomes, placeholders, forbidden claims, and misleading Qwen/external-delivery labels.
- [ ] Reconcile the final product against all seven slides and supplied reference images, preserving Qwen AI Reasoning terminology and verifying runtime requests and stored provenance identify Qwen 3.8 Max Preview; GPT 6 Astra remains builder-only.
- [ ] Complete the entire judge flow on a clean demo account twice, including reset between runs, before declaring functional completion.

## Execution status
The corrected plan was approved. Pre-implementation Qwen verification is currently blocked: Enter's enabled-model catalogue confirms Qwen 3.8 Max Preview (`alibaba/qwen-3.8-max`) is available, but the supplied integration metadata omits the model-to-protocol mapping. The official AI All catalogue and changelog confirm availability but do not establish its runtime endpoint/protocol. Direct inspection of the public catalogue HTML returned HTTP 403. No protocol was guessed, no model was substituted, and no runtime AI call was claimed successful.

The scaffold production baseline (`pnpm run build:prod`) passed, with existing module-directive and bundle-size warnings. Application implementation, schema creation, authentication configuration, and backend deployment have not started. Next action: obtain authoritative Enter metadata or documentation specifying this exact model's supported protocol, then load that protocol reference and proceed with the approved implementation. A live authenticated model call remains required before declaring the integration operational.

## Delivery constraints
Plan approval has been received, but the user's pre-implementation protocol-verification gate remains binding. Readable PPT text has now been recovered, so an additional upload is no longer required for planning. The remaining execution prerequisites are confirming the selected model's protocol and verifying actual scheduling/deployment permissions. External EnterPro execution and real cloud telemetry are not claimed. Any unmet prerequisite or unperformed check must be reported explicitly rather than replaced with fake data or a success message.
