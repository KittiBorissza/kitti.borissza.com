# More code. More value? What would have to be true for AI to be worth deploying?

Proposed free 20-seat, 60-minute Zoom Meeting for CTOs, engineering and transformation leads. Bring one workflow and leave with a one-page experiment brief. The session starts from Adroit’s published rollout observation: commits rose 3.2× while resolved Jira issues rose 1.1× (a delivery proxy, not a measure of business value). Does AI improve the workflow compared with an alternative that uses no AI?

[10-slide presentation (PDF)](02-Webinar-Deck.pdf) · [Interactive AI Workflow Economics](02-AI-Value-Calculator.html).

## Why an interactive workshop?

I propose a 20-seat Zoom Meeting with 10 pairs to qualify engaged CTOs through a useful working session. September's public material does not provide a live-attendance or pipeline baseline. The live format is therefore a testable hypothesis: active qualification and participation may produce more useful conversations than passive replays. Track qualified registrations, show rate, completed calculators (self-reported) and permissioned opt-in follow-up.

## Why this format and model?

I started from Adroit's reported 3.2× commit and 1.1× resolved-issue observations. A follow-up talk could repeat the data; a working session lets participants test whether local development gains translate to useful outcomes. I chose a three-way comparison so a buyer can conclude that process improvements are more economical. The model separately identifies ongoing engineering hours released, incremental cash, setup, ongoing allocated costs and unit economics. It uses no universal AI productivity claim. METR's real-task experiment motivates measuring negative productivity; DORA's system-level findings motivate elapsed time and downstream checks; FinOps guidance motivates allocated full cost and separate cash.

The [calculator validation and modelling notes](02-AI-Workflow-Economics-Validation.md) document formulas, 17 model assertions, 20 browser checks, primary sources, limits and the decision logic. The conservative example is hypothetical, not Adroit client data. I would test the 10–15 minute target with workshop participants before assuming it works.

## Lead qualification

**Target seats:** 10 pairs (20 seats) — one technical decision-maker (CTO, VP Engineering, Engineering Director or Head of Platform) from a 50–1,000+ organisation, paired with one delivery or operations lead from the same company.

**Registration gate (3 questions):**
1. Role and engineering headcount
2. One real workflow to price (for example PR review, ticket triage, test generation)
3. Can you bring rough baseline numbers (monthly volume, minutes per item, acceptance definition, escaped defects and turnaround)? Yes / Roughly / No

**Seat allocation rules:**
- **Accept** — technical decision-maker naming a concrete workflow, with Yes or Roughly on baseline numbers
- **Waitlist** — right role without a workflow yet, or session full (receives the replay and calculator)
- **Redirect politely** — vendors, recruiters, students, passive observers: “This session is for teams pricing their own workflow — here is the calculator and the September replay.”

**Post-session conversion and metrics:** Offer an opt-in 30-minute technical scoping call only to attendees who finish the calculator and land on “Test in a controlled pilot” or “Measure first”. Everyone else gets the async recap and experiment brief only — no uninvited sales follow-up. Track as a format hypothesis, not a proven pipeline claim: qualified registrations, show rate, self-reported completed calculators, and opt-in calls.

## Run of show

- 0–5: opening poll: where does delivery slow down?
- 5–15: technical expert shares Adroit’s rollout evidence, recent research and allocated cost per accepted outcome framework. Discuss the difference between coding throughput, delivery throughput and customer value.
- 15–22: worked example: 500 PR reviews/month, €60/h, assumed 96% acceptance; current €21.25, non-AI €19.25, AI €19.91 per accepted review. AI releases 35.7 ongoing engineering hours/month versus current but adds €1,165/month ongoing cash and €3,000 setup cash plus 16 engineering hours. Non-AI is the lowest allocated-cost option; all inputs are hypothetical.
- 22–25: challenge fixed demand, equal acceptance, rework, escaped defects, median and P90 review turnaround, downstream queues and security/regression checks. Stress-test break-even effort and volume; a cheaper workflow cannot override guardrails.
- 25–35: participants compare their own current, non-AI and AI-assisted workflows. Edit the conservative scenario first, then stress pessimistic and optimistic assumptions. Mark any missing evidence; inputs stay private.
- 35–45: pairs challenge the largest sensitivity, agree a matched sample and stopping conditions, and ask whether non-AI might deliver the same improvement; chat fallback, camera optional.
- 45–55: anonymised takeaways and second vote: Measure first / Test in a controlled pilot / Redesign the workflow / Do not use AI. Compare patterns without labelling a negative decision a failed workshop.
- 55–60: Q&A and download the one-page experiment brief (print-ready HTML, optional PDF). Agree owner, duration, sample selection, success criteria, stop conditions and remaining uncertainties.

I facilitate; the technical speaker is to be agreed with Adroit. No sensitive details; record only agreed expert input, never pairs or private material. Obtain permission for anonymised summary.

## Mini campaign

- Free, genuinely limited 20 seats for 10 pairs. Transparent waitlist, calendar invite, reminder and preparation question. Date, speaker and registration URL TBD.
- Company LinkedIn and executive/technical reposts, newsletter, curated buyer invitations and partner/community amplification where agreed. Channel tagging.
- Invitation: “Your team ships more code. Does that translate into more value? Bring one workflow to a free 60-minute working session. Use the AI Workflow Economics to test its economics, challenge assumptions in pairs and leave with a one-page experiment brief. 20 seats because everyone takes part.”
- Next business day: calculator, sources, permissioned anonymised takeaways. No-shows get calculator and next-session waitlist option. Opt-in diagnostic discussion only; repurpose aggregate insights.
- Measure qualified registration, show rate, poll participation, self-reported calculator and experiment-brief completion, shared takeaway contributions, retained attendance, opt-in and held meetings. Validate baselines; no fabricated targets.

## Sources

- Prior webinar: https://resources.adroitgroup.io/2026-09-23/ai-native-delivery/
- Prior invitation: https://hu.linkedin.com/company/adroit-group-io
- Capgemini Research Institute, 12 Nov 2026, survey of 500 CXO-level executives: https://www.capgemini.com/wp-content/uploads/2026/11/11_12_AI-economics-snapshot_Capgemini-press-release_EN-2.pdf
- METR experienced open-source developer RCT (July 2025): https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
- DORA, State of AI-assisted Software Development (2025): https://dora.dev/research/2025/dora-report/
- FinOps Foundation, Total Cost of AI: https://www.finops.org/wg/total-cost-of-ai-tca/
- Adroit public visual direction: https://adroitgroup.io/
**What we’d validate in week 1:** Agree the target buyer, technical speaker, registration qualification and consent, then confirm matched-PR quality and cost evidence. The 20-seat format is a hypothesis.
