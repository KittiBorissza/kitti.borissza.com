# Less hype. More evidence.

**Adroit Group · Work sample by Kitti Borissza · December 2026**

[Start with the two-minute microsite](https://kitti.borissza.com/adroit/)

I turned four assignments into one communication approach: **engineering evidence → useful buyer conversation → testable business decision → buyer-led distribution.**

## Four assignments

| Assignment | Deliverable | Source material |
| --- | --- | --- |
| 01 · LinkedIn | [Company and executive drafts](https://kitti.borissza.com/adroit/linkedin-posts.html) | [Company draft & source](01-Company-LinkedIn.md) · [Executive draft & source](01-Executive-LinkedIn.md) |
| 02 · Webinar | [More code. More value? — workshop & calculator](https://kitti.borissza.com/adroit/workshop-plan.html) | [Plan](02-Webinar-Plan.md) · [10-slide deck](02-Webinar-Deck.pdf) · [AI Workflow Economics](02-AI-Value-Calculator.html) · [Model validation](02-AI-Workflow-Economics-Validation.md) |
| 03 · System One | [Two Jev experiments and proposed fintech pilot](https://kitti.borissza.com/adroit/case-study.html) | [Case study & limitations](03-Decision-Desk-Case-Study.md) · [Measured replay](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html) |
| 04 · PR & events | [Conference strategy and activation example](https://kitti.borissza.com/adroit/pr-research.html) | [Event scoring, sources and full research notes](04-PR-and-Conference-Research.md) |

Each assignment’s source document includes the research inputs, decision rationale and what I would validate next.

## Technical background

I evaluated Jev twice: matching conference tracks (117 held-out FOSDEM talks) and routing enterprise IT tickets (520 held-out tickets). The latter showed 15.9× faster recorded median HTTP response than Claude, but neither zero-shot model met the frozen routing-risk target. The **fintech Decision Desk is a proposed pilot, not a third completed test.**

| Resource | Purpose |
| --- | --- |
| [Research method & limitations](RESEARCH-METHOD.md) | Dataset selection, evaluation, source notes and decisions |
| [Fintech benchmark plan](FINTECH-BENCHMARK-PLAN.md) | Candidate datasets, verified BANKING77 subset, controls and fresh-data plan |
| [Held-out test rows](evidence/benchmark-test-rows.csv) | 520 paired predictions and observed timing/cost estimates |
| [Verification output](evidence/benchmark-verification.txt) · [Manifest](evidence/benchmark-manifest.json) | Offline checks on 2,133 completed prediction records and provenance |
| [Evidence archive](evidence/benchmark-evidence.zip) | Original export, evaluation metrics, Python code, historical workflow references, FOSDEM lexical baseline and verification script |
| [Technical simulators](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html#technical-background) | Optional cascade and business-volume scenarios; not measured business impact |

Download and extract the [evidence archive](evidence/benchmark-evidence.zip) and run `python3 verify.py` from its extracted folder. This checks saved outputs without new model calls or credentials.

The raw per-request FOSDEM API exports, raw ticket text, private contacts, API credentials and commercial roadmap are not included. The public research is independent; the proposed workshop, event activation and fintech pilot have not been executed. I directed the research, use-case choices, evaluation criteria and editorial judgement, with AI-assisted research, code and drafting.
