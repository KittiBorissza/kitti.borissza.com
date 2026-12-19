# Less hype. More evidence.

**Kitti Borissza · Adroit Group — Marketing Operations Manager hiring exercise · December 2026**

[Open the live submission →](https://kitti.borissza.com/adroit/) · [Research method and benchmark evidence](RESEARCH-METHOD.md)

One communication concept: turn engineering evidence into qualified buyer conversations. Make the technical claim useful, let buyers test it, and take the evidence to the right people.

## Four assignments

| Assignment | What I delivered | Review |
| --- | --- | --- |
| **01 / LinkedIn** | Two distinct research-led voices: enterprise modernisation and changing build-versus-buy economics. | [Company draft](01-Company-LinkedIn.md) · [Executive draft](01-Executive-LinkedIn.md) |
| **02 / Webinar** | **More code. More value?** A 60-minute, limited-seat workshop: test a real workflow and leave with a personal test plan. | [Workshop plan](https://kitti.borissza.com/adroit/workshop-plan.html) · [10-slide deck](02-Webinar-Deck.pdf) · [Calculator](https://kitti.borissza.com/adroit/02-AI-Value-Calculator.html) |
| **03 / System One** | **Decision Desk for fintech operations (proposed):** payment-exception triage, structured suggestions, human approval and audit trail. Two Jev experiments informed the concept. | [Case study](https://kitti.borissza.com/adroit/case-study.html) · [Working replay](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html) · [Evidence](RESEARCH-METHOD.md#inspect-the-benchmark) |
| **04 / PR & events** | Original engineering evidence → earned visibility → qualified buyer conversations. Scored 270 events; selected five representative Europe/US opportunities and an activation example. | [PR research](https://kitti.borissza.com/adroit/pr-research.html) · [Research notes & sources](04-PR-and-Conference-Research.md) |

## Two Jev experiments, one proposed next build

- **Experiment 1: conference-track matching.** FOSDEM 2026, 117 held-out published talks. Track matching does not establish CFP acceptance quality.
- **Experiment 2: enterprise IT ticket routing.** [Decision Desk](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html) replays the measured predictions from 520 held-out tickets. No API credentials, no live model calls.
- **Proposed with Adroit (not built):** enterprise payment-exception triage, with permissioned case queues, rules and model suggestions, human approval and an audit trail. Measure time to correct assignment, review effort, rework and cost per verified outcome. [Fintech dataset & test plan](FINTECH-BENCHMARK-PLAN.md): 480 payment-related held-out BANKING77 examples, plus a fresh complaint and rules-based exception evaluation plan. Actual pilot requires permissioned case records and verified outcomes.

[Technical simulators](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html#technical-background) are optional retrospective scenarios, not additional experiments.

## Evidence and reproducibility

| Open | What is inside |
| --- | --- |
| [Research method](RESEARCH-METHOD.md) | Research decisions behind all four assignments, source links, interpretation and limitations. |
| [Verification output](benchmark-verification.txt) | Offline check of 2,133 recorded predictions, frozen risk policy and retrospective cascade. |
| [Held-out results](benchmark-test-rows.csv) | Row-by-row comparison on 520 test tickets. |
| [Provenance](benchmark-manifest.json) | Saved export checksums and historic run references. |
| [Benchmark evidence archive](benchmark-evidence.zip) | Original export, evaluation metrics, research code, historical workflow references, dataset reports and verification script, with a guide inside. |

**Key finding:** 77.88% trained baseline, 66.35% zero-shot Jev, 65.00% zero-shot Claude. Neither zero-shot model met the frozen autonomous routing-risk target. Jev’s median HTTP response was 15.9× faster than Claude’s; investigate human-reviewed assistance, not autonomous routing. See the [limitations](03-Decision-Desk-Case-Study.md).

## Scope

Beyond the brief, I propose a fixed-scope AI Decision Architecture Assessment as a potential paid entry point to Adroit’s delivery services. The public work sample keeps private contact data, raw ticket text, API credentials and full commercial roadmap outside the reviewer pack.

Prepared for Adroit’s hiring exercise; independent analysis, not endorsed by Adroit. I led the research, use-case choices, evaluation criteria and editorial judgement, with AI-assisted research, code and drafting.
