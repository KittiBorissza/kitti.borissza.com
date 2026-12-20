# Behind the work sample

**Adroit hiring exercise · Kitti Borissza · December 2026**

[Live work sample](https://kitti.borissza.com/adroit/) · [Case study](https://kitti.borissza.com/adroit/case-study.html) · [Workshop plan](https://kitti.borissza.com/adroit/workshop-plan.html) · [PR research](https://kitti.borissza.com/adroit/pr-research.html)

## Read this in five minutes

The submission is organised around a single approach: original engineering evidence → useful buyer conversation → a testable business decision → buyer-led distribution.

| Assignment | Research and decision |
| --- | --- |
| LinkedIn | [Company draft](01-Company-LinkedIn.md) and [executive draft](01-Executive-LinkedIn.md) contain the primary sources, survey caveats and distinct editorial angles. |
| Webinar | [Workshop plan and qualification](02-Webinar-Plan.md), [deck](02-Webinar-Deck.pdf), and [calculator](02-AI-Value-Calculator.html). The three-way PR-review example is hypothetical, comparing current, non-AI and AI-assisted alternatives. Acceptance is distinct from quality guardrails; [model validation](02-AI-Workflow-Economics-Validation.md) documents the economics and tests. |
| Prototype | [Case study and benchmark limitations](03-Decision-Desk-Case-Study.md). Hands-on work began with the FOSDEM feasibility pilot, moved to enterprise routing, then informed a proposed human-reviewed enterprise Decision Desk. |
| PR & events | [Scoring criteria, five representative opportunities, source links, earned-media channels and activation plan](04-PR-and-Conference-Research.md). A shortlist represents the buyer-led distribution strategy, not an annual attendance commitment. |

## How I got from research to a decision

1. Reviewed Adroit’s public AI-native delivery materials, webinar and services. Selected legacy modernisation, build versus buy and verified delivery economics as useful buyer questions.
2. Screened 20 candidate datasets for credible labels, business fit, ambiguity and contamination risk. Tested scheduled FOSDEM conference tracks as a feasibility exercise (117 held-out talks); those are not original CFP proposals, so track classification does not establish acceptance quality.
3. Stress-tested enterprise IT service routing using a public CC BY 4.0 dataset. Deduplicated and cleaned the original split; used 759 training, 191 development and 520 held-out distinct examples. Only the conventional classifier was trained.
4. Froze the routing policy on development data; evaluated the three recorded model runs on the held-out test. Neither zero-shot model met the frozen risk target. The retrospective cascade informs a human-reviewed pilot, not production ROI.
5. Turned the results into a workshop, calculator, decision replay and a distribution proposal. Screened 270 event opportunities with weighted buyer access (30%), service fit (25%), market fit (15%), speaking opportunity (15%), partner relevance (15%).

## Inspect the benchmark

| Model | Held-out agreement | Median recorded time |
| --- | ---: | ---: |
| TF-IDF + logistic regression | 405/520 · 77.88% | 1.2 ms local |
| Jev 1.16.0 | 345/520 · 66.35% | 72.7 ms HTTP |
| Claude Haiku 5.5 | 338/520 · 65.00% | 1,156.9 ms HTTP |

- [Offline verification output](evidence/benchmark-verification.txt): 2,133 completed prediction records, matched test IDs and labels, accuracy, macro-F1, median latency, frozen policy and .95 cascade.
- [Held-out row-by-row comparison](evidence/benchmark-test-rows.csv): 520 rows with predicted labels, scores, timing and estimated API costs.
- [Provenance and SHA-256 manifest](evidence/benchmark-manifest.json): original export fingerprint and original run references (private Actions links may require access).
- **[Download benchmark-evidence.zip](evidence/benchmark-evidence.zip):** original compressed Actions export, model status/metrics, dataset reports, Python preparation and runners, workflow references, FOSDEM lexical baseline evidence and offline verification script. The folder structure and README inside the archive tell you how to inspect and reproduce the saved results.

Run the offline verification after downloading and extracting the archive:

    unzip evidence/benchmark-evidence.zip
    cd benchmark-evidence
    python3 verify.py

No API key or new model call is needed. This rechecks the saved outputs; it does not rerun paid model calls. The IT dataset comes from [Zenodo](https://doi.org/10.5281/zenodo.7648117); raw ticket text is deliberately not redistributed. The FOSDEM schedule is from the [2026 archive](https://archive.fosdem.org/2026/schedule/). Raw per-request API exports from the FOSDEM pilot are not included; independently replayable multi-model evidence is the enterprise experiment.

### Interpret the results correctly

Historical queue agreement is not verified business correctness. 177 of the 520 test tickets are Support general; public training contamination is possible. Only the supervised baseline was trained. Both API model runs were zero-shot. The .95 Jev-first cascade bypassed 279/520 Claude calls, delivered 339 correct suggestions vs. Claude’s 338 and reduced estimated API costs 42.9%, about $0.03 over this replay. It is not proof of equivalent quality or deployment ROI. Model confidence is not calibrated correctness.

## Proposed fintech pilot: data readiness

[Fintech dataset selection and test protocol](FINTECH-BENCHMARK-PLAN.md) documents the verified BANKING77 payment-related subset (480 official test examples across 12 classes), prior Jev benchmarking and contamination risk, fresh public CFPB transfer narratives, and SEPA reason-code scenarios. No fintech experiment has been run. A payment-exception pilot requires permissioned cases with validated routing outcomes from an actual operations team.

The two retrospective scenario simulators now sit in the [technical background of the Decision Desk](https://kitti.borissza.com/adroit/03-Decision-Desk-Demo.html#technical-background), not in the primary evaluation flow.

## Scope of disclosure

This is the public reviewer pack, not a private research dump. No raw ticket text, credentials, full contact inventory or annual commercial strategy. The public event research shows the criteria, selected evidence and an example activation, not all private commercial planning.

I directed the research, use-case choices, evaluation criteria and editorial judgement; AI tools assisted with research, code and drafting. The model outputs are recorded evidence and the proposed enterprise pilot is not built.
