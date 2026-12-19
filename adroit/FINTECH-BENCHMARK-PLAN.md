# Fintech Decision Desk: dataset and proposed evaluation

**Status: proposed third experiment — not run.** The two completed Jev experiments remain separate. The intended pilot is payment-exception intake and human-reviewed triage, not payment authorisation, fraud adjudication or money movement.

## Dataset decision

| Source | Fit | Use / limitation |
|---|---|---|
| [BANKING77 (PolyAI)](https://github.com/PolyAI-LDN/task-specific-datasets#banking) · [dataset card](https://huggingface.co/datasets/PolyAI/banking77) · [paper](https://aclanthology.org/2020.nlp4convai-1.5/) | 13,083 annotated online-banking messages, 77 intents; 10,003 train / 3,080 test; CC BY 4.0. **480 test cases in 12 payment-issue categories verified directly.** | First reproducible functional test of customer-reported payment-exception intake. Prior Jev benchmarks exist ([example](https://github.com/simonmesmith/jev-banking77-experiment), [independent comparison](https://oumi.ai/blog/jev-vs-fine-tuning-banking77)); exposure of the specific hosted checkpoint is unknown. Not fresh evidence of generalisation or actual operational routing. |
| [CFPB complaint database](https://www.consumerfinance.gov/data-research/consumer-complaints/) · [field reference](https://cfpb.github.io/api/ccdb/fields.html) | Real public, opt-in and redacted complaint narratives, with categorical consumer-selected issues. | Candidate for independent temporal holdout: filter money-transfer products, collect payment-related narratives published after the model version's release, remove duplicates and mask identifiers; have two reviewers label the intended triage category independently. These are customer reports, not verified internal causes or queue outcomes. API access was attempted but timed out; no sample or count was verified. |
| [European Payments Council SCT R-transaction reason-code guidance](https://www.europeanpaymentscouncil.eu/document-library/guidance-documents/guidance-reason-codes-sepa-credit-transfer-r-transactions) · [SCT Inst guidance](https://www.europeanpaymentscouncil.eu/document-library/guidance-documents/guidance-reason-codes-sepa-instant-credit-transfer-r) | Authoritative European reject, return, recall and inquiry taxonomy. | Build independently authored synthetic scenarios with reviewed expected routes and a deterministic rules baseline. Useful to test policy and safe deferral; cannot prove real-world accuracy. |
| Permissioned PSP or bank case export | Real cases, operational routing and reviewed resolution outcomes. | Required for validation of the full proposed workflow. No public dataset with verified internal routing outcomes was found in the search. |

## Verified BANKING77 subset
Source file: [official test CSV](https://raw.githubusercontent.com/PolyAI-LDN/task-specific-datasets/master/banking_data/test.csv).
SHA-256: `d12d6e3bc4c3103966ae786dc435913c0c563dfa328f5a3646d0e62cfeeb474d`. Download verified, 3,080 rows. The 12 proposed categories have 40 examples each:

- `declined_card_payment`, `declined_transfer`, `failed_transfer`
- `pending_card_payment`, `pending_transfer`, `transfer_not_received_by_recipient`
- `transaction_charged_twice`, `reverted_card_payment?`, `balance_not_updated_after_bank_transfer`
- `Refund_not_showing_up`, `card_payment_not_recognised`, `direct_debit_payment_not_recognised`

Use all 3,080 test cases, mapping the other 2,600 examples to **other / review**. Report payment-only macro-F1 as well as other-class false positives and coverage; do not allow overall accuracy on the imbalanced set to obscure errors. Keep the 480-case slice as an inspectable secondary breakdown. This evaluates intent routing, not payment failure diagnosis.

## Proposed protocol

1. Freeze class definitions and routes. Use the official training split to train the conventional baseline and select a separate development split; never tune on official test labels.
2. Compare deterministic rules, trained TF-IDF/logistic regression, zero-shot Jev and zero-shot Claude with identical inputs and labels. Save model/version, predictions, timings, usage and confidence. Include explicit other/review handling.
3. Report accuracy, macro-F1, per-class confusion, coverage versus error on the frozen policy, and median/p95 end-to-end latency. Show critical false positives separately. No threshold implies safe payment authorisation.
4. Independently validate on new CFPB narratives with human-reviewed intent labels, and on synthetic SEPA cases with rule-verified expected handling. Do not mix synthetic and observed results.
5. For a live client pilot, request de-identified intake text, structured payment status and reason codes (where available), original assignment, reviewed target queue, final resolution and time spent. Hold out fresh cases by time. Measure correct assignment, review time, rework and cost per verified outcome with human approval; no automatic payment action.

Data is public only where explicitly linked. No customer data should be published in this repository. No model results, customer benefit or fintech validation is claimed before running the evaluation.
