# Partner Activation Engine — v0.2
**Application prototype for n8n Partner Enablement Manager | Kitti Borissza**

A credential-free, native n8n prototype for a five-minute partner diagnostic, personalised 30-day activation sprint and a human-reviewed readiness queue. Not an official n8n programme or certification.

## What's new
- Five business segments, four role profiles, five target outcomes.
- The diagnostic recognises transferable experience. Existing evidence is reviewed for n8n-specific applicability instead of automatically assigning generic lessons.
- Public Academy resources are mapped to gaps: QS101, N8N101, N8N102, N8N103 and AI201, alongside templates and documentation. No duplicate LMS.
- Two distinct measures: **diagnostic signal** (self-reported experience and unverified evidence) and **verified readiness** (human-approved competency dimensions only). A 100% verified score is not partner approval; contradictory claims must also be reconciled.
- Role-specific task order; reseller commercial/local enablement and train-the-trainer exercise; SI governance and enterprise delivery.
- A partner-facing native form ending, with a plan, resource links, evidence requirements and next action.
- Daily review of protected cases and aggregate activation metrics. Course completion is explicitly not integrated.
- The qualification rubric is deterministic and auditable. This version **does not call an LLM**. An optional AI copywriting enhancement is described below.

## Import
Tested target: n8n 2.50.16, local or Cloud with Data Tables. No paid API or credentials required.
1. Import `partner-activation.workflow.json` into n8n. Keep it inactive while testing.
2. Execute **Initialise once** to create the private v02 Data Table (repeat-safe).
3. Open **Partner diagnostic**, run the test workflow from its Form Trigger and submit a fictional or redacted profile.
4. The Form Ending shows the personal sprint. Open the protected v02 case table to inspect the result.
5. For a synthetic demonstration only, a reviewer can update `reviewJson` in the private table. The expected format for a dimension is `{"technical":{"result":"pass","ref":"redacted workflow run","reviewer":"Demo reviewer"}}`. Review fields are internal, never supplied from the public form.
6. Run **Daily progress check**, which reads cases, recalculates readiness, updates the queue and emits aggregate metrics in the execution result. Activate only on an authorised private/test instance if a recurring schedule is needed.
7. Import `partner-activation.test.workflow.json` separately and run its manual trigger. It uses a different, isolated v02 table.

## Expected examples
- Marketing agency / founder with service evidence and no verified n8n customer deployments: Platform bridge, commercial evidence review, no blanket sales course, first practical workflow milestone, 0% verified until review.
- Experienced automation agency with all four review approvals: fast-track evidence review; verified tasks are skipped; a human still approves partner eligibility.
- Systems integrator missing security evidence: enterprise delivery path; 75% verified coverage; not a ready candidate.
- International reseller: commercial-first path, local demo and train-the-trainer/handoff exercise.
- Invalid, contradictory or injection-like input: no automatic approval; submitted text is treated as data, and no user-supplied HTML is rendered.

## Metrics
Current verified coverage, current readiness candidate counts, review queue, cases per pathway and mean days to current readiness. This is execution output, not a fully instrumented production dashboard. Official course completions, certification and feedback require LMS/PRM integration and baseline measurement. The schema preserves current-ready timestamps while a case remains ready; it is not a full historical event ledger.

## Optional AI enhancement (not connected or tested)
After deterministic gap mapping, pass **only** the role, goal, task IDs and approved catalogue resource IDs to a structured LLM node. Ask it to write a short welcoming explanation, not to evaluate or approve competence. Do not send customer names, evidence text or commercial secrets. Validate its output against the allowlisted resources and task IDs. Fall back to the deterministic plan on any error or missing credential.

## Production prerequisites
Partner Manager + SE validation of the rubric, existing internal asset ownership and authoritative LMS IDs; permissions and authenticated reviewer action; access controls, retention and deletion policy; audit/event history; form abuse protection; telemetry, review capacity and escalation SLA. A Data Table editor is a prototype review interface, not a granular enterprise reviewer portal. No applicant data is published to GitHub Pages.

The Academy links were checked against the public catalogue on 22 December 2026. Commercial deliverables are proposed practice tasks, not official courses or certifications.

## Cloud validation — 22 December 2026
All three manual test executions succeeded on n8n Cloud: setup (0.627s), native form-to-plan (5.972s), daily progress check (1.724s). A fictional agency returned a Platform bridge plan with 38% indicative diagnostic signal and 0% verified readiness. The local native regression suite passed 16/16 assertions. See evidence.json and the two genuine Cloud screenshots. The workflow was not activated; scheduled timing and production readiness were not validated.

The static microsite uses the same deterministic engine.js rubric, runs entirely in-browser, and requires no Cloud subscription or personal data. It does not expose the private Cloud instance or case table.
