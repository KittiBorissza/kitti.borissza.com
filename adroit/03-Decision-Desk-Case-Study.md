# Decision Desk: when does a decision need an LLM?

**Prototype concept and measured work sample · Kitti Borissza · December 2026**

## The business problem

An IT service desk receives tickets that need to reach the right team. A wrong assignment means rework and delay; manually reading every ticket takes time. Could a fast structured-decision model recommend the right queue, while difficult cases stay with a human?

[**Try Decision Desk**](03-Decision-Desk-Demo.html) — download the HTML file and open it locally in your browser. This is an offline interactive replay of measured predictions, not a live API. No login, installation or credentials required.

## What I tested

I started with a smaller, eight-track conference classification study (117 held-out FOSDEM 2026 talks; Jev and Claude correctly classified 94.02%; TF-IDF 66.67%). That was a useful feasibility test, but scheduled talks are not the complete CFP pool, and track classification is not proposal quality.

For a more relevant enterprise test, I moved to [a public dataset of 2,229 real multilingual IT service tickets (CC BY 4.0)](https://doi.org/10.5281/zenodo.7648117). I excluded exact normalized duplicates, conflicting labels and cross-split overlaps, preserving the original partition. The usable split was 759 training, 191 development, 520 held-out tickets, across six supported test classes. Only the conventional classifier was trained; Jev and Claude were zero-shot. Historical routing labels are a proxy, not necessarily the best business decision.

| Approach | Accuracy (520) | Macro F1 | Median latency | Estimated API cost (711 dev/test calls) |
| --- | ---: | ---: | ---: | ---: |
| TF-IDF + logistic regression | **77.88%** (405) | .727 | 1.2 ms local | $0 API |
| System One AI — Jev 1.16.0 | 66.35% (345) | .662 | **72.7 ms** HTTP | **$0.00914** |
| Claude Haiku 5.5 | 65.00% (338) | .650 | 1,156.9 ms HTTP | $0.08800 |

Jev was about 16× faster and 9.6× cheaper than Claude on this specific API test. The trained conventional baseline was more accurate still. API times came from the same runner, using concurrent requests; local inference is not network latency. Costs are usage estimates, not invoices or total ownership cost.

### What if Jev runs first?

In a retrospective replay, a Jev score threshold of .95 bypassed Claude on 279/520 tickets. The combined approach returned 339 correct suggestions vs. Claude-only's 338; estimated API costs fell 42.9%, and mean inference latency fell from 1,155.8 ms to 601.2 ms.

These are sequential replay estimates on previously inspected data, not a live integrated test or statistical proof of equivalent quality. The hardest cases and the value of the fallback require fresh validation. Model confidence is not calibrated correctness.

### Why keep the human?

Under a development-selected policy (at least 20 auto decisions, at most 10% observed misroutes), neither zero-shot API model qualified for automated routing. The trained baseline routed 337 of 520 on test, including 32 incorrect; 183 were sent for review. The right outcome is a safer recommendation workflow, not an automatic approval stamp.

## What the demo shows

- Compare the recorded model outputs and scores.
- Explore confidence and margin thresholds, review and override suggestions.
- Run a business-volume scenario using measured inference economics.

The replay uses 520 held-out prediction records and 36 curated short display snippets. It does not execute real routing or evaluate arbitrary new text.

## Where this could go

An evidence-led enterprise decision architecture assessment: choose one reversible workflow, compare simple automation, structured decisions, LLMs and human review on fresh permissioned client data, then measure time to correct assignment and rework alongside API cost. Expand only if the result supports it.

**The point is not to sell a particular model. It is to find the simplest workflow that meets the business's quality and risk requirements.**
