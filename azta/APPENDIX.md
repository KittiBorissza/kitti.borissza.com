---
published: false
---

# Regulatory Radar — technical appendix

Independent public-source work sample. [Application](https://kitti.borissza.com/azta/) · [Work sample](https://kitti.borissza.com/azta/work-sample/) · [Market research and sources](../research/azta-regulatory-radar.md).

Official source snapshots, model assumptions and synthetic data are distinct. No actual spend, production workflow, customer record or azta internal system was used. Tax specialists and native-language reviewers must approve material before launch.

## Source records & creative library

- [Six official-source records](appendix/records.json), including the other three not shown in the work sample.
- [27 localised creative concepts, source IDs, draft copy and UTM content IDs](appendix/creative_library.json).
- Nine concepts per market, three different messages × three buyer personas. Start with a small pooled creative test, not 27 ad sets.

### Hungary
![Nine Hungarian draft designs](appendix/creatives-hu.jpg)

### Germany
![Nine German draft designs](appendix/creatives-de.jpg)

### Poland
![Nine Polish draft designs](appendix/creatives-pl.jpg)

## Benchmarks — directional context, not forecasts

| Dataset | CTR | CPC | CPL / ROAS |
|---|---:|---:|---:|
| [WordStream Meta leads, 2026](https://www.wordstream.com/blog/facebook-ads-benchmarks-2026) | 2.70% | $1.80 | $27.39 CPL |
| [LocaliQ Search business services](https://localiq.com/blog/search-advertising-benchmarks/) | 6.10% | $5.87 | $93.69 CPL |
| LocaliQ Search legal services | 5.87% | $9.87 | $131.63 CPL |
| [Dreamdata B2B Meta](https://dreamdata.io/blog/announcing-linkedin-ads-benchmarks-report-2026) | — | €1.60 | 0.51× ROAS |
| Dreamdata B2B LinkedIn | — | €5.98 | 1.21× ROAS |

Different currencies, cohorts, objectives and attribution windows; legal services are not legal SaaS. ROAS is not contribution ROI. No sufficiently comparable local legal-SaaS retargeting benchmark was identified.

Self-service price mix €21.015, 80% modelled margin, six-month payback target → €100.87 fully loaded CAC ceiling. With €25 non-media cost and assumed 8% click-to-signup, 10.5% signup-to-activation, 18% activation-to-paid: €0.115 maximum media CPC. At €1.60 CPC, improve activation or distribution before scaling. This is a separate sensitivity calculation, not actual azta performance or a second calculator.

## Marketing instrumentation and operations

| Event | Proposed source of truth | Metric |
|---|---|---|
| Radar and source click | Consent-aware analytics (PostHog / GA) | Country, topic, campaign |
| Confirmed alert and warm lead | Approved email/CRM | Consented identity, lifecycle |
| First cited research | Product analytics | 14-day activation |
| Paid subscription | Billing (Stripe if confirmed) | Cohort CAC, revenue, margin, retention |
| Explicit team demo | CRM | Qualified opportunity, unweighted pipeline; separate from self-service revenue |

Public role and privacy pages suggest PostHog/SQL, analytics, ads and billing surfaces; verify the actual implementation, CRM and email sender. Establish a weekly cadence for editorial/creative approval, funnel review and budget decisions. No legal queries, client documentation or personal research text in ads or analytics. Require separate ad consent, withdrawal suppression and an eligible holdout before remarketing. Human approval for all spend and publishing.

## Inactive n8n workflow prototypes

- [Official source monitor](appendix/n8n_source_monitor.json): manual trigger, fixed authority URL queue, fetch, fingerprint, review. Not a complete regulatory discovery crawler. Verify response schema and persist approved baselines in production.
- [Lifecycle simulator](appendix/n8n_lifecycle_simulator.json): synthetic events, consent and withdrawal, deduplication proposal, no dispatch. Production requires durable state and channel permissions.
- [Creative optimiser](appendix/n8n_creative_optimiser.json): synthetic ad, product and billing aggregate joins. Requires human review; no platform write or budget updates.
- [Synthetic creative fixture data](appendix/creative_metrics_fixtures.json) · [Decision logic](appendix/creative_optimizer.js). Early low-volume examples remain HOLD; expanded synthetic fixture demonstrates pause, iterate and scale-review states. No statistical claim, actual revenue or ad spend.

Import only in an authorised test workspace. These are dry-run samples, not a live n8n deployment. Verify node versions, permissions, idempotency, privacy and approval rules before production.
