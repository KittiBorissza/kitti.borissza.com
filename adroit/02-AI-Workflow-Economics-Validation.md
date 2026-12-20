# AI Workflow Economics — modelling and validation
**Adroit trial-task workshop · review build · 20 December 2026**

The workshop calculator is a self-contained HTML file, with Figtree fonts and client-side JavaScript embedded; no model APIs, analytics, credentials or submission endpoints. All validation refers to the tested review build.

## 1. Design decisions

- Start from one workflow, common acceptance definition and monthly attempted items. Compare today's process, a non-AI improvement and AI assistance in three editable scenarios. Today's baseline is shared; both alternatives can be independently edited in each scenario.
- The main inputs are work effort, validation, rework and accepted share. Advanced details add average fallback time, extra paid inference calls, cash cost pools, engineering support, setup and quality evidence.
- The workshop outputs are an evidence boundary, not a rollout recommendation. A negative business case is useful. The draft uses hypothetical PR-review examples for all initial numbers and invented tolerances, not industry benchmarks.
- Observed status must be selected for each workflow, with sample count, recorded checks, downstream status and confirmed comparability. The sample floor (default 30 per workflow) is a configurable planning minimum, **not** a power calculation or statistical confidence guarantee. No external evidence is automatically ingested.

## 2. Formula specification

For each workflow, let V = monthly attempted items, r = loaded internal engineering rate (EUR/h), T = setup allocation horizon in months, q = accepted share (0–1).

**Effort and cost accounting**

- m = active + validation + rework + fallback minutes per attempt. Each component is an average over all attempts, mutually exclusive; unsuccessful work remains in the numerator.
- H = V × m / 60 + ongoing engineering support hours. Released engineering hours vs current = H_current − H_AI. Setup engineering hours shown separately; they are not monthly capacity.
- v = other variable cash per attempt + (AI only: initial inference price × (1 + average extra paid calls per attempt)).
- F = ongoing maintenance cash + evaluation cash + infrastructure/tools cash + security/compliance cash. These are allocated cash cost pools and exclude internal hours already counted. Use actual effective allocated rates where available.
- Monthly ongoing cash = V × v + F. Incremental ongoing cash = cash_AI − cash_current. One-off cash and one-off engineering hours are reported separately. First-month cash exposure is ongoing cash plus one-off cash if the latter is paid in that month.
- Ongoing allocated cost = ongoing cash + H × r.
- a = V × q; expected accepted count under the same functional acceptance definition, not an escaped-defect or security guarantee.
- P = F + ongoing engineering support hours × r + (setup cash + setup engineering hours × r) / T.
- u = m × r / 60 + v; variable allocated cost per attempted item.
- Allocated monthly cost C = V × u + P. Cost per accepted outcome = C / a. Inputs with zero accepted share have no meaningful unit economics, so the model requests correction rather than returning Infinity.
- The allocated labour value is a resource-cost estimate, not guaranteed marginal cash or financial ROI. Payroll changes, genuine externally avoided spend and independently measured incremental benefits require separate validation. Do not enter the same expense in a rate, a cash pool and an hours field.

**Comparators and break-even**

The reference is the lower modelled cost-per-accepted option between current and the non-AI alternative if the latter has no reported configured breach. For hypothetical inputs this is a conditional economic comparison; the decision engine still requires observed evidence before recommending a pilot.

At the selected volume, maximum AI hands-on time per attempt:

    m* = 60 / r × (q_AI × unit_reference − v_AI − P_AI / V)

Break-even productivity improvement is expressed as percent **less hands-on time per attempt** versus the reference, not a percent increase in output per hour:

    100 × (1 − m* / m_reference)

Negative required improvement means some extra time could be tolerated under monetary assumptions, without overriding delivery or quality guardrails. If m* < 0, even zero item effort is insufficient. Rate zero and reference minutes zero are handled without dividing by zero.

For monthly volume, solve the inequality:

    V × (u_AI/q_AI − u_ref/q_ref) ≤ P_ref/q_ref − P_AI/q_AI

This yields an integer minimum volume, upper limit, all positive volumes or no positive break-even volume; rounding is directional. This assumes unchanged unit effort, acceptance, workforce availability, cost pools and mix. It is not a forecast of demand or a queue-capacity calculation.

The AI allocated cost premium is computed for equal accepted output: C_AI − unit_reference × a_AI. A separately measured incremental monthly business benefit may cover the premium only when explicitly tied to the same scenario and reference, with a stated measurement source. Do not double count released capacity or accepted output as an independent benefit.

Sensitivity tests vary one factor at a time: active, validation and rework time +20%; fallback +1 minute; acceptance −5 percentage points; inference price +50%; ongoing cash +20%; support hours +20%; setup +20%; volume −50%. Results rank by absolute change in the AI unit cost gap, holding the comparison workflow fixed. These are deterministic stress tests, not likelihoods, uncertainty distributions or confidence intervals.

## 3. Decision order

1. A reported critical escaped defect or failed security/regression check stops the AI configuration, even if other data are invalid or the economics improve.
2. Invalid/missing values, unconfirmed sample comparability, hypothetical inputs, insufficient observed sample, unknown checks or unknown downstream effect → **Measure first**.
3. Observed breach of high/other escaped-defect limits, validation/rework effort, false-positive finding share, median/P90 turnaround or downstream deterioration → **Redesign the workflow**.
4. If a safe observed non-AI alternative matches/beats AI on unit cost, ongoing cash and engineering capacity without an independent additional benefit, or AI is slower and costs extra without sufficient benefit → **Do not use AI**. An uncovered cost premium that is not dominated → **Redesign the workflow**.
5. Otherwise, when the full evidence and guardrail conditions are met → **Test in a controlled pilot**. This is eligibility to test, not permission to deploy or a statistical conclusion.

Escaped defect rates count affected items per 100 attempts, once per severity. False-positive rate is the share of AI findings rejected on review (not a rate per ticket). Security and regression are jointly a required stop condition: both must pass, either failure stops. Median/P90 are elapsed review turnaround hours from the same start/end definition. Downstream effect is an explicitly assessed status; the tool does not infer a delivery bottleneck from one metric. A defined post-review observation window matters for escaped defects.

## 4. Illustrative conservative example — not measured

| Metric | Current | Non-AI | AI-assisted |
| --- | ---: | ---: | ---: |
| Engineering hours/month | 166.7 | 150 | 131 |
| Ongoing cash/month | €200 | €200 | €1,365 |
| Setup cash | €0 | €0 | €3,000 |
| Setup engineering hours | 0 | 8 | 16 |
| Ongoing allocated cost/month | €10,200 | €9,200 | €9,225 |
| Allocated cost/month including setup share | €10,200 | €9,240 | €9,555 |
| Modelled accepted items | 480 | 480 | 480 |
| Allocated cost/accepted item | €21.25 | €19.25 | €19.91 |

The hypothetical AI option releases 35.7 ongoing engineering hours/month vs current but adds €1,165/month in ongoing cash plus setup. It is €315/month more expensive on allocated economics than the hypothetical non-AI alternative. Break-even at fixed volume is at most 14.37 net item minutes (20.2% less than the alternative's 18 minutes); actual model assumes 15. Break-even at fixed effort is at least 618 attempts/month, holding all other inputs fixed. Verdict: **Measure first**.

## 5. Primary research and modelling implications

- [METR — Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (10 July 2025)](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/). The randomised field experiment observed developers taking 19% longer with the tested early-2025 tools in its particular setting. This supports measuring real task effort, validation and failure overhead and permitting negative productivity. It is not a universal prior or the basis of the example's numbers.
- [DORA — State of AI-assisted Software Development 2025](https://dora.dev/research/2025/dora-report/). The report characterises AI as amplifying existing organisational strengths and weaknesses. That motivates the non-AI alternative, local effort alongside end-to-end turnaround and downstream observation, and quality guardrails. The calculator does not translate DORA research into causal company-specific forecasts.
- [FinOps Foundation — The Total Cost of AI and per Product TCA](https://www.finops.org/wg/total-cost-of-ai-tca/). The guidance allocates shared capacity and product-specific costs at the level where value is assessed. This motivates separate fixed/variable cost pools, internal support time, setup allocation, retries, outcome-based units and avoiding duplicate cost allocation.

## 6. Automated validation

The tested HTML includes the same model tested independently. The following logs are from Node and Chromium 131 / Playwright on the review build.

### Model assertions
PASS | Illustrative default: 3-way cost, released hours and cash reconciliation
PASS | Zero improvement with identical costs: non-AI matches
PASS | AI is slower and costs extra
PASS | Rework and ongoing cost increase cannot disappear
PASS | Cheaper AI with worse severity cannot pilot
PASS | Tenfold elapsed median/P90 increase blocks otherwise cheap AI
PASS | Hypothetical and under-floor observed cases stay measure first
PASS | Low volume exposes setup/fixed cost; no speculative pilot
PASS | Non-AI beats AI on cost, cash, effort
PASS | Critical defect or failed checks stops even with cheap AI and high benefit
PASS | Separately verified benefit may justify higher allocated cost; wrong scope cannot
PASS | Observed cheaper safe alternative supports limited pilot
PASS | Missing, negative, nonfinite, zero acceptance, invalid P90, fractional demand
PASS | Boundary zero rate, zero effort, 100% accepted, no cost: finite units
PASS | Break-even volume lower, upper and impossible ranges verified at integer boundaries
PASS | False-positive and downstream deterioration guardrails
PASS | Scenarios isolated; sensitivity finite and sorted
17 tests passed.

### Browser checks
PASS | Default verdict Measure first
PASS | Default unit display and break-even
PASS | Optimistic inputs isolated
PASS | Edited scenario persists
PASS | Non-AI alternative independently editable
PASS | Non-AI changes comparison
PASS | Missing input clears stale numbers and disables export
PASS | Valid inputs restore results
PASS | Critical check failure hard-stops via UI
PASS | 1440px all sections expanded: no horizontal page overflow
PASS | 1440px touch controls ≥44px
PASS | 390px all sections expanded: no horizontal page overflow
PASS | 390px touch controls ≥44px
PASS | 320px all sections expanded: no horizontal page overflow
PASS | 320px touch controls ≥44px
PASS | Mobile fixed result bar visible
PASS | Actual download includes owner, comparison, selected guardrails and decision
PASS | Downloaded example brief prints to one A4 page
PASS | Maximum-length filled brief still prints to one page
PASS | No browser JavaScript errors
20 browser checks passed.

Desktop and mobile screenshot inspection found no clipping in the inspected hero, comparison, sticky result and sensitivity sections. The experiment brief is a standalone HTML download with a print/save-to-PDF control; actual download and one-page output were exercised, including maximum-length ordinary text inputs. No data leaves the client. The download contains the selected scenario summary, explicit evidence status, proposed sampling, owner/duration, success criteria, all guardrails, risk inputs, stop conditions, recommendation and uncertainties.

## 7. Remaining limitations

- No live deployment, production telemetry, participant usability study, independent finance validation or actual AI/non-AI experiment has been conducted. The 10–15 minute target is a design intention, not a timed user-test result.
- Chrome rendering was tested at 320, 390 and 1440 CSS pixels; real iOS Safari and other browser engines were not tested. Print pagination may vary with non-A4 settings, font scaling or unusual user-entered glyphs.
- Constant-rate, same-demand, single-input linear model. It excludes discounted returns, non-linear licences, capacity saturation, cash-flow forecasts, tax, tail-cost distributions, correlations between scenario factors and statistical inference. Use measured unit economics, risk exposure and matched sample designs with an appropriate observation window. For rare security/critical events, a small sample cannot establish safety.
- The tool relies on participant-supplied data and attestations. A control marked observed is still self-reported; the app has no authority to verify it. No operational authority is granted by the recommendation.

**Workshop files:** [interactive calculator](02-AI-Value-Calculator.html), [workshop plan](02-Webinar-Plan.md) and [10-slide deck](02-Webinar-Deck.pdf).
