# Decision Desk: why neither zero-shot model earned autonomous routing

**Prototype concept and measured work sample · Kitti Borissza · December 2026**

## The short answer

**Don't automate this. Yet.** Under the frozen ≤10% misroute risk target on 520 held-out enterprise IT tickets, a trained TF-IDF + logistic regression baseline (77.88%) beat zero-shot Jev (66.35%) and Claude (65.00%). Neither zero-shot model qualified for autonomous routing. The threshold was selected on development data, then frozen before applying it to the held-out test. I would test human-reviewed triage assistance next.

## The business problem

An IT service desk receives tickets that need to reach the right team. A wrong assignment means rework and delay; manually reading every ticket takes time. Could a fast structured-decision model recommend the right queue, while difficult cases stay with a human?

[**Try Decision Desk**](03-Decision-Desk-Demo.html) — download the HTML file and open it locally in your browser. This is an offline interactive replay of measured predictions, not a live API. No login, installation or credentials required.

## How the concept evolved

I wanted to understand System One by testing a bounded decision before proposing a product around it. Conference-track classification had a natural connection to event research and accessible labels. It tested a structured choice, not speaker quality. I then moved to enterprise ticket routing, where a wrong choice creates rework. Comparing Jev with a general-purpose model and a simple trained baseline changed my recommendation: the conventional classifier had better held-out agreement; the measured API saving was small in absolute terms. I moved from an autonomous routing pitch to reviewed assistance and a fresh-data pilot. The more ambitious fintech concept follows from that architectural lesson; it is not a validated banking experiment.

## What I tested

I started with a smaller, eight-track conference classification study (117 held-out FOSDEM 2026 talks; Jev and Claude correctly classified 94.02%; TF-IDF 66.67%). That was a useful feasibility test, but scheduled talks are not the complete CFP pool, and track classification is not proposal quality. The public evidence archive contains the lexical baseline; original per-request FOSDEM API exports are not included.

For a more relevant enterprise test, I moved to [a public dataset of 2,229 real multilingual IT service tickets (CC BY 4.0)](https://doi.org/10.5281/zenodo.7648117). I excluded exact normalised duplicates, conflicting labels and cross-split overlaps, preserving the original partition. The usable split was 759 training, 191 development, 520 held-out tickets, across six supported test classes. Only the conventional classifier was trained; Jev and Claude were zero-shot. 

| Approach | Accuracy (520) | Macro F1 | Median latency | Estimated API cost (711 dev/test calls) |
| --- | ---: | ---: | ---: | ---: |
| TF-IDF + logistic regression | **77.88%** (405) | .727 | 1.2 ms local | $0 API |
| System One AI — Jev 1.16.0 | 66.35% (345) | .662 | **72.7 ms** HTTP | **$0.00914** |
| Claude (`claude-haiku-5-5`) | 65.00% (338) | .650 | 1,156.9 ms HTTP | $0.08800 |

**Label limitation:** Accuracy measures agreement with historical queue assignments, including possible past misroutes and catch-all triage. 177 of the 520 test tickets are `Support general`. It does not measure verified optimal business decisions.

For human-reviewed assistance, Jev was 15.9× faster than Claude in recorded median HTTP time and about 9.6× cheaper in estimated API spend on this run. Both APIs used separate runners with matched four-worker concurrency; HTTP time includes network overhead. Local inference is not network latency. Costs are usage estimates, not invoices or total ownership cost.

### Human-reviewed assistance: Jev first?

In a retrospective replay, a Jev score threshold of .95 bypassed Claude on 279/520 tickets. The combined approach returned 339 correct suggestions vs. Claude-only's 338; estimated API costs fell 42.9%, and mean inference latency fell from 1,155.8 ms to 601.2 ms.

On this measured replay, the saving across 520 tickets is roughly $0.03 (about $0.064 for Claude-only versus about $0.037 for the cascade). An illustrative linear projection, using the same per-call cost and bypass rate and excluding infrastructure, staff and retries, puts the saving at about $0.53 a month at 10,000 tickets, about $5.30 at 100,000, and about $53 at a million.

The reason to consider Jev is speed and control: review time and routing quality matter more than inference cost.

These are sequential replay estimates on previously inspected data, not a live integrated test or statistical proof of equivalent quality. The hardest cases and the value of the fallback require fresh validation. Model confidence is not calibrated correctness.

### Why keep the human?

Under a development-selected policy (at least 20 auto decisions, at most 10% observed misroutes), neither zero-shot API model qualified for automated routing. The trained baseline routed 337 of 520 on test, including 32 incorrect; 183 were sent for review. I would keep human review in the workflow.

## What the demo shows

- Compare the recorded model outputs and scores.
- Explore confidence and margin thresholds, review and override suggestions.
- Run a business-volume scenario using measured inference economics in the [technical background](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html#technical-background).

The replay uses 520 held-out prediction records and 36 curated short display snippets. It does not execute real routing or evaluate arbitrary new text.

## Where this could go

**Next build: an enterprise Decision Desk for fintech operations (proposed, not built).** I would build this with Adroit’s engineers, not pretend the trial-task replay is a production system. Start with one reversible, high-volume workflow: payment-exception triage, where a bank or payments team needs to investigate, prioritise and assign cases without automating payment approvals.

Connect a permissioned case queue and internal knowledge base; compare deterministic rules, a trained baseline and Jev; route uncertain cases to an LLM for suggested context and to a human for approval. Record evidence, confidence, overrides and outcomes in an audit trail. No autonomous money movement or customer decisions.

Measure time to correct assignment, human review effort, rework and cost per verified outcome against the existing workflow on fresh labelled cases. Agree risk limits and security requirements with the client before any integration; expand only after a controlled pilot meets them.

**What we’d validate in week 1:** Get fresh, permissioned tickets with reviewed optimal queues, agree acceptable risk and rework costs, and compare the trained baseline with reviewed Jev + Claude assistance under a pre-registered test.
