# Partner Activation Engine — v0.3.1

Independent candidate prototype by Kitti Borissza, December 2026. **Not a production partner qualification system.** The GitHub Pages demo runs locally; no inputs are transmitted, no external APIs or paid models are required.

## Why this iteration

The v0.2 product audit found that free text generated Day 0 manual review for all eight realistic test profiles, and that role, organisation and evidence were conflated. The design audit found that the candidate's enablement experience was underrepresented. v0.3 changes both.

| Finding | v0.3 change |
| --- | --- |
| Placeholder evidence inflates score | Numeric self-rating removed; evidence pre-check rejects placeholders; self-reported outcomes do not verify milestones. |
| Day 0 review overload | No review on intake; only a separate, pre-checked submission enters the queue. Contradictions ask the partner to clarify rather than immediately queueing. |
| Experienced builders falsely flagged | Non-n8n experience routes to Platform bridge without an artificial technical contradiction. Paying n8n customers remain a distinct fact. |
| Different roles treated identically | Individual responsibilities separated from organisation milestones; founder, builder, presales, trainer and reseller tasks differ. |
| Technology partner absent | Technology integration path added, with joint solution, reference workflow, scopes and support ownership. |
| Eight embedded engines | One canonical engine.js; build.py generates a single scoring sub-workflow, called by diagnostic and regression workflows. |
| Duplicated and brittle resources | Stable Academy landing page with course names in tasks; deduplicated resources; candidate-authored practice kit explicitly labelled, not official material. |
| Reviewer edits raw JSON | Removed from this prototype; browser offers explicitly synthetic review of a pre-checked milestone. Authenticated persistent review is deferred. |
| Post-intake submission missing | Browser supports a separate synthetic submission and rework/sign-off; native n8n manual branch exercises the evidence path. Persistent partner submissions are deferred. |

## v0.3.1 — pre-submission fixes

- Hero highlight stays together and contact links wrap without a stranded separator.
- Security has a dedicated official resource; the experienced n8n-builder fixture accurately reports an existing technical outcome.
- The evidence selector starts on the first role-owned unverified milestone, not a delegated milestone.
- Static pre-check checks recognised enabled triggers, reachable integrations, valid graph connections, a reachable retry/error path, common plaintext secret patterns and conservative public HTTPS reference syntax. Salesforce and OpenAI are recognised. This is intentionally a bounded allowlist, not a universal n8n schema or security checker.
- Commercial kit includes n8n execution estimates, Cloud/self-hosting choices, scoped pricing, credentials, acceptance and handover.

## Run in n8n

Import the three JSON files into the same project in this order:

1. partner-activation.scoring.workflow.json — shared core
2. partner-activation.workflow.json — native diagnostic form and manual synthetic evidence lifecycle
3. partner-activation.test.workflow.json — regression harness

If importing through the UI assigns a new ID, reselect the imported core in every Execute Sub-workflow node. Publish the **internal core** if your n8n version requires it for calls. Do not publish the diagnostic form or test workflow: use manual test mode and fictional data. The core accepts all data from internal workflows only.

Run **Run synthetic test suite** in the regression workflow, then inspect Assert all results. Run **Try synthetic evidence lifecycle** in the diagnostic workflow to see the before/after state and queue. The form itself returns a role-specific plan. There is no durable case store or authenticated partner submission workflow in v0.3.1; that is an intentional boundary for this application artefact.

## Verification

90/90 Node assertions; 15/15 DOM interaction checks (jsdom, not a visual browser). 90/90 assertions also passed in actual local n8n 2.50.16 (execution 5); native evidence lifecycle execution 7 succeeded, with no Day 0 human review and a review queue after valid evidence. Native report and execution metadata accompany the release. A new UI screenshot could not be captured because local Chromium was unavailable; the original Cloud screenshot is retained and labelled v0.2. The three historical Cloud runs are v0.2 only.

## Reproduce

Run `node test.cjs` to execute the same fixture harness used by the browser and the native test workflow. Run `python build.py` from this directory after changing engine.js or fixtures.js to regenerate exports. The test verifies legacy profile routes and fresh regression checks, including junk evidence, no Day 0 queue, conflict, technology partner, role-specific milestones, invalid inputs, static workflow pre-check and review status. Actual v0.2 Cloud screenshots and logs are retained as historical evidence, not v0.3 claims.

## Security and pilot boundary

Workflow JSON pre-checks inspect structure, trigger, integration, connection references, error/retry indicator and common plaintext secret patterns; they never execute or retrieve external evidence and cannot prove security, successful delivery or certification. HTTPS references pass a conservative public-domain-shaped URL format validation only. No DNS or redirects are resolved; private DNS and arbitrary embedded secrets cannot be ruled out. Unknown integrations need manual inspection. A human must still assess substantive evidence. The browser has no backend and no persistence. Use no real partner or customer data. No production-ready claims.

Before a real pilot: integrate existing CRM/PRM and LMS credentials/telemetry, authenticated case and reviewer actions, append-only event history, evidence submission ownership, privacy and deletion policy, abuse protection, error/retry and idempotency, and real commercial assets. Calibrate role requirements and SE review effort with actual internal stakeholders before interpreting savings. Establish baseline review minutes, then compare intake completion, routing overrides, review minutes and time to readiness in a controlled cohort.

## Artefacts

- index.html, style.css, app.js, engine.js, fixtures.js: static demonstration
- playbooks.html: example commercial practice kit
- regression-v031.json: local deterministic test results; dom-regression-v031.json: DOM interaction checks; native-regression-v031.json and native-execution-v031.json: native runtime evidence
- partner-activation*.workflow.json: native n8n workflow exports
- evidence.json, native-test-evidence.json and both Cloud screenshots: historical v0.2 results
