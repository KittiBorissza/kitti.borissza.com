---
published: false
---

# Audit: azta Senior Marketing Manager application microsite

*Internal review for the coding agent working on the azta site. Not for publication.*

- **Microsite:** https://kitti.borissza.com/azta/
- **Job description:** https://azta.ai/careers/senior-marketing-manager
- **Company context:** https://azta.ai/
- **Audit date:** 26 December 2026

Brief: act as a sceptical senior startup recruiter, B2B marketing director and UX content strategist. Primary objective: radical simplification without losing evidence of competence. Do not modify the website. The audit itself changed nothing on the site.

## Verdict

The thinking is senior, but the packaging works against it. The Regulatory Radar idea, the honest base-case loss (−48.2% contribution ROI), the holdout design and the consent logic show real commercial judgement. The problem is that this judgement sits inside seven tabbed views, 4,367 words, two economics calculators, a synthetic dashboard, 27 creative cards and about 36 caveats. A recruiter skimming for 15–60 seconds sees a polished but generic hero, three activity counts and a request for “a predominantly remote arrangement” that conflicts with azta’s stated 3 days in the office. The strongest proof, meaning past results with numbers, is thin, and the JD’s biggest themes (global expansion, social and content, events, founder-led marketing) are under-served.

**Recommendation:** collapse the site into one scrolling overview of about 480 words plus one work-sample page, and move the technical depth into a short appendix. That takes the site from 4,367 to about 2,270 words, a cut of roughly 48%, without losing the interactive model, the creatives or the sourced Radar records.

| View | Words now | Proposed | Where it goes |
|---|---:|---:|---|
| Application overview | 672 | 480 | Single scrolling homepage |
| Regulatory Radar | 528 | 330 | Work sample, Radar section |
| GTM & lifecycle | 579 | 330 | Work sample, plan section |
| Funnel & ROI | 396 | 230 | Work sample, economics section |
| Creative Lab | 1,321 | 480 | 6 creatives in work sample; rest in appendix |
| Marketing function | 666 | 330 | 90 days on homepage; rest in appendix |
| Automation | 205 | 90 | Appendix |
| **Total** | **4,367** | **2,270** | **≈48% reduction** |

**How I counted:** visible text of each view as rendered in headless Chrome at 1440 px, default state, counting tokens that contain a letter or digit. The shared header and footer add 44 words. With “All countries” selected and every tracking note opened, Creative Lab alone rises from 1,321 to 2,327 words. The “proposed” figures are estimates for the rewritten structure.

**Method:** all seven views rendered at 1440 px and 390 px; every filter, scenario, toggle, modal, download, copy button and simulator path tried; source read from the live page (the repo folder `azta/` holds only `index.html`). Nothing was modified.

## 1. The 15-second, 60-second and three-minute recruiter

**15 seconds (hero only).** The recruiter reads “I build marketing functions for technology products.” and “15+ years across agencies, startups and international technology programmes.” They see three figures: 8 European markets, 18,317 users and 19 webinars. They understand that this is a senior, hands-on marketer who built something for azta. They do not learn what she achieved in numbers that matter to azta (pipeline, revenue, CAC, conversion), and nothing in the hero names azta’s actual brief: taking a Hungarian success global. On mobile the green “Why this role” card starts below the fold, so the first screen is entirely about the candidate.

**60 seconds (overview).** They scan “What you need. What I bring.” Six cards, mostly qualitative (“Optimised spend and conversion”, “Positioning backed by data”). They reach “Make regulatory knowledge an acquisition channel.” and see a Radar preview. This is the first moment the application feels specific to azta, and it is good. They also meet three more cards (Creative Testing Lab, Funnel & economics, Marketing automation), an evidence-boundary note and a 90-day outline. Likely memory: “built a regulatory content prototype, thinks in funnels”. Likely miss: which past campaign she is proudest of. azta’s form asks for exactly that.

**Three minutes (two or three tabs).** A diligent reader opens Regulatory Radar and GTM & lifecycle and finds a coherent loop: source-linked updates, alerts, nurture, first cited answer, paid conversion. They may open Funnel & ROI and see 22 inputs and 15 outputs, including “Retarget-only ROI 1020.8%”. Creative Lab (6,055 px tall on desktop, 14,331 px on mobile) and Automation are rarely reached. The reader leaves impressed by effort and rigour, but unsure whether she has run paid acquisition at scale, and possibly wary of the volume.

**Screenshots (described):**

- *Desktop, first screen (1440 px):* a header with “Kitti Borissza” and an “Independent candidate work sample” pill, then a row of seven tabs (Application overview, Regulatory Radar, GTM & lifecycle, Funnel & ROI, Creative Lab, Marketing function, Automation). The hero has the large serif headline, the lead paragraph and five actions: “Download CV (PDF)”, “See my proposed growth experiment”, “Career record ↗”, “LinkedIn ↗”, “Email me ↗”. To the right, a dark green “Why this role” card holds the three proof figures. Below, “Role fit — What you need. What I bring.” begins as a three-column grid.
- *Mobile, first screen (390 px):* the tabs are replaced by an “Explore application” dropdown. The two main buttons stack full width, the three text links sit below, and the “Why this role” card begins at the bottom edge, so the azta-specific message is below the fold.

## 2. Unnecessary content, repetition and features that do not help

- **Seven top-level tabs for one application.** The overview repeats them as six in-page buttons (“Open Regulatory Radar →”, “See GTM plan”, “Inspect creatives & benchmarks →”, “Run the model →”, “Inspect the workflow logic →”, “Detailed operating model →”), and every subpage adds “← Back to application overview”. That is three navigation systems.
- **Five hero actions:** “Download CV (PDF)”, “See my proposed growth experiment”, “Career record ↗”, “LinkedIn ↗”, “Email me ↗”. The CV is offered three times on the overview alone.
- **Caveats everywhere:** about 36 hedging phrases across the views (“review pending”, “illustrative”, “modelled”, “synthetic”, “not legal advice”, “Independent prototype”). Honest, but repeated so often that they read as anxiety. One boundary statement per page is enough.
- **Two economics calculators.** Funnel & ROI has 22 inputs; Creative Lab adds “Unit economics · reverse-engineer the ceiling” with 10 more. They answer the same question.
- **Creative Lab card text repeats itself:** each of the 27 cards shows the image, then an English headline, then the same localised line again, then “Tracking & production note”, “Save preview ↓” and “Copy ad copy”. The per-card utilities serve nobody in a hiring review.
- **The “companion ZIP” and “companion pack” are mentioned but not available.** Creative Lab says “Full-resolution PNG assets are in the companion ZIP” and Automation says “Three importable workflows are included in the companion pack”, but neither is linked anywhere on the site, and the repo folder contains only `index.html`.
- **Static pills that look interactive:** “HU · VAT”, “DE · E-invoicing”, “PL · KSeF” in the overview preview are plain spans.
- **Radar stat “0 published alerts”** draws attention to what the prototype does not do.
- **Navigation has no URLs:** tabs do not change the address, `#creativeLab` opens the overview, a reload returns to the overview, and the browser Back button leaves the site. A reviewer cannot share or bookmark a section.

## 3. Genuinely senior versus overengineered with AI

**Genuinely senior**

- The base case is shown as a loss: “A base-case loss is a decision signal, not a result to hide.” Senior marketers do not present only upside.
- Incrementality thinking: a 20% holdout, “Measure: incremental activation and paid conversion, not CTR alone”, and “do not infer statistically significant results from a tiny sample”.
- Country sequencing: Hungary “PROVE”, Germany and Poland “TEST”, with local channels named (accounting associations, chambers, KIS).
- Governance: “tax specialists own substantive accuracy”, and consent is separated into email and ads.
- Real, linked primary sources (NAV, BMF, Dziennik Ustaw, KIS), and six source-linked Radar records.
- Visual design is restrained and editorial (Georgia headlines, warm paper palette). It does not look like generic AI design.

**Looks overengineered with AI**

- Scale of apparatus: seven views, 27 ads, three n8n workflows, two calculators and a synthetic dashboard for a role whose application form asks for a CV and “a few lines on the campaign you’re proudest of”.
- Developer artefacts shown to marketers: the routing simulator outputs raw JSON (`{"actions": ["COUNTRY_DIGEST" …]}`), and event names such as `product_first_cited_answer`.
- “Retarget-only ROI 1020.8%” (upside 2639.7%) is technically explained but looks absurd at a glance.
- Precision theatre: “Eligible inactive leads: 150.4 · treatment reach: 120.3”, and fractional people throughout.
- The work sample builds a product (a regulatory media property) rather than showing marketing that has run. It can read as a product manager’s portfolio.
- “Creative is the new targeting.” is a borrowed industry slogan as a headline.

## 4. Does the work sample show she can build and operate a marketing function?

Partly. It shows she can design one experiment end to end: audience, message, channel, lifecycle, measurement and economics. “Marketing function” covers positioning, acquisition, lifecycle and sales, operations, budget and governance, plus a stack table and a weekly rhythm. What is missing is evidence that she has operated a function: no past budget owned, no team size, no pipeline or revenue result, and no campaign she calls her proudest.

| JD requirement | Evidence on the site | Assessment |
|---|---|---|
| Global expansion (called “the most important part”) | HU/DE/PL sequencing, local pitches and channels | Good start, but only three EU markets and no positioning test across markets |
| Paid acquisition across LinkedIn, Google, Meta; budgets | €350 test plan; Abonett PPC “optimised” with no figures | Plan is credible; past performance unquantified; LinkedIn deferred |
| Track CAC, conversion, pipeline | Funnel model, attribution table | Strong on method, all figures hypothetical |
| Social media and content calendar | One editorial email, one remarketing line | Weak: no calendar, no organic social plan |
| Work with founders and experts on content | Founder posts mentioned once | Weak: founder-led marketing barely addressed |
| Creative and brand; hands-on assets | 27 localised creatives | Strong proof of hands-on craft |
| Events, from dinners to conference booths | One webinar concept; “An international booth is not justified by this pilot” | Weak against the JD; past events (260-person hackathon, 19 webinars) help |
| Build a marketing function in an early-stage startup | Operating model page | Thoughtful, but describes a plan, not a track record |
| B2B SaaS, AI products, professional services, ABM | B2B tech positioning at Dmlab; community work | Partial; no ABM |
| Hybrid: 3 days office, 2 days home | “predominantly remote arrangement with agreed Budapest in-person days” | **Direct conflict; likely screening risk** |

**Product framing:** the overview calls Atlas a “knowledge base”. azta presents Atlas as an international legislation reader with translation and version comparison. Describe it as azta does, or simply say “azta’s source-backed research”.

## 5. Who needs what

| Reader | Needs in the first minutes | Currently | Recommendation |
|---|---|---|---|
| HR / recruiter | Fit, seniority, location and working setup, CV, proudest campaign | Hero, role-fit grid, CV download | Keep on homepage; fix working-setup line; add proudest campaign |
| Founders | How she would take azta global, commercial judgement, speed | Spread across overview, GTM and 90 days | Put the expansion thesis and 90-day plan on the homepage |
| Technical marketing / Growth Engineer | Tracking plan, consent, attribution, automation logic, model assumptions | Funnel & ROI, Creative Lab, Automation, stack table | Move to appendix, linked once |

## 6. Keep, shorten, merge, move or delete

- **Keep:** the Radar concept and three source records per market view; the GTM loop and country cards; the funnel model with its three scenarios; six creatives (one per concept, across markets); the 90-day plan; the honest evidence boundary, once.
- **Shorten:** role-fit grid from six cards to four proof lines with numbers; Radar from six records to three; lifecycle matrix from five rows to three; caveats to one per page.
- **Merge:** GTM & lifecycle, Funnel & ROI and the Radar into one “Work sample” page; the two calculators into one; the two 90-day versions (overview and Marketing function) into one.
- **Move to appendix:** benchmark table, attribution table, synthetic creative dashboard, optimisation rules, n8n loops, stack table, governance, remaining 21 creatives.
- **Delete:** per-card “Save preview” and “Copy ad copy”; “0 published alerts”; static market pills on the overview; the raw JSON output (replace with a plain-English sentence); unlinked references to the companion pack.

## 7. Claims and evidence

| Claim (quoted) | Where | Label | Note |
|---|---|---|---|
| “15+ years across agencies, startups and international technology programmes” | Hero | Past, plausible | CV supports a career from 2009; not independently verified here |
| “8 European markets coordinated · Climate Game On” | Hero stats | Past achievement | Coordination scope, not a marketing result |
| “18,317 historical app analytics users · Climate Game On” | Hero stats | Past, weak attribution | App users across the project, not shown to be marketing-driven |
| “19 expert webinars · Data Science Klub, by Nov 2026” | Hero stats | Past activity count | No attendance or outcome; weakly relevant to azta |
| “Founded priSMa within HGmedia” | Role fit | Past | Consistent with CV; “built and led an agency” is fair but small-scale (2014–15) |
| “optimised PPC against CPC, CTR and purchase data” | Role fit | Past, unquantified | No before/after figures |
| “Discord community from zero to ~1,500 members” | Role fit | Past achievement | Strongest community number; approximate |
| “260-person London hackathon” | Role fit | Past achievement | Event scale, relevant to JD events |
| “For Elefánt, built a local market dashboard and analysed sales” | Role fit | Past | No outcome stated |
| All funnel and ROI outputs (e.g. “Contribution ROI −48.2%”, “Retarget-only ROI 1020.8%”) | Funnel & ROI | Assumption / projection | Labelled as modelled on the page |
| “27 original, localised static creative assets” | Creative Lab | Actual output of this application | Real work product, not a campaign result |
| Creative dashboard figures (“€653 media”, “74.0%”) | Creative Lab | Synthetic | Labelled “SYNTHETIC TRAINING DATA” |
| “€350 ceiling”, channel splits | GTM | Proposal | Labelled hypothesis |
| Benchmark table (WordStream, Dreamdata, LocaliQ, ZenABM) | Creative Lab | Third-party published | Links resolve except two that refused automated checks (403) |
| “Three importable workflows are included in the companion pack” | Automation | Unsupported on the site | No link or file found |

## 8. Revised structure, homepage wireframe and shorter copy

### Sitemap

```text
/azta/                  Overview (single scroll, ~480 words)
  #fit                  Why me, in four proof lines
  #plan                 azta expansion thesis + first 90 days
  #contact              Email, CV, working setup
/azta/work-sample/      Regulatory Radar growth experiment (~1,370 words)
  Radar (3 records) → GTM loop and countries → one economics model → 6 creatives
/azta/appendix/         For technical reviewers (~420 words + tables)
  Benchmarks, attribution, creative dashboard and rules, n8n logic, stack, remaining creatives, CV
```

Give each page and section a real URL so reviewers can link to it, and make Back and reload behave normally.

### Homepage wireframe

```text
[Header] Kitti Borissza · Application for azta Senior Marketing Manager      CV ↓

[Hero]
  H1: Helping azta turn Hungarian momentum into repeatable growth in new markets.
  Lead: 15 years across communications and tech. I plan, launch and measure B2B campaigns myself.
  [See the work sample]  [Download CV]

[Proof: four lines]
  International rollout · Climate Game On: 8 NGO partners, 8 countries, 18,317 app users
  Community & events · Tezos: Discord 0 → ~1,500; Tezos lead on a 260-person London hackathon
  B2B positioning · Dmlab: rebrand, OKRs, trained a junior marketer on ROI
  Paid media · Abonett: PPC optimised on CPC, CTR and purchases [add result if known]

[Proudest campaign] 3–4 lines answering azta’s own question

[Work sample teaser] Regulatory Radar: one visual, one sentence, base-case result stated honestly
  → Open the work sample

[First 90 days] Audit & validate · Test & learn · Decide & scale

[Contact] Working setup line · Email · CV · LinkedIn
```

### Rewritten copy

> **Hero:** Helping azta turn Hungarian momentum into repeatable growth in new markets. I have spent 15 years across communications and tech disciplines, planning, launching and measuring B2B campaigns from strategy to execution.

> **Work sample teaser:** I built a Regulatory Radar for Hungary, Germany and Poland: source-linked tax updates that bring accountants and advisers to azta, with alerts, nurture and a small paid test. In my base-case model it does not pay back within 12 months, so the plan leads with partners and earned distribution and treats paid media as a test.

> **Call to action:** Let’s talk about azta’s next market. Based in Balatonalmádi, near Veszprém. [Working setup: state her actual position against 3 office days.]

The working-setup sentence needs Kitti’s decision. The current line asks for “predominantly remote”, while the JD says “3 days office · 2 days home”. The CV gives Balatonalmádi and the site says “Based near Veszprém”; use one.

## 9. Visual hierarchy, typography and mobile scanning

- Desktop hierarchy is calm and clear: large Georgia headline, one dark card, consistent eyebrows. The hero has too many competing actions, and the seven tabs give every section equal weight, so nothing signals what matters most.
- Typography: body is 14 px, and small labels go down to 8–11 px. Creative Lab has 61 text elements under 12 px on mobile, and the overview 23. Raise captions to at least 12 px.
- Manrope is named in the CSS but no font file is loaded, so body text falls back to the system sans. Either load it or choose the fallback deliberately.
- Mobile navigation is a single “Explore application” dropdown. It works, but hides the structure; with three pages it becomes unnecessary.
- Mobile tables are cut off. The Attribution table, the lifecycle matrix, the benchmarks and the 9-column creative dashboard sit in horizontal scrollers with no visible cue, so columns appear sliced mid-word.
- Page length on mobile: overview 5,650 px, Creative Lab 14,331 px. That is too long for a phone review.
- No horizontal page overflow at 390 px, no JavaScript errors, and the CV download, filters, scenarios, copy button and simulator all worked.

*Screenshot (described): mobile, Funnel & ROI, 390 px. The “Attribution & validation” table shows the EVENT and SOURCE OF TRUTH columns, but the METRIC / PROPERTY column is cut off at the right edge of the screen, with words sliced mid-word and no visible cue that the table scrolls horizontally.*

## Prioritised action table

| Item | Action | Priority | Reason | Word saving |
|---|---|---|---|---:|
| Closing line on remote working | Rewrite | P1 | Conflicts with JD’s 3 office days; CV location differs | 0 |
| Hero headline and lead | Rewrite | P1 | Generic; does not speak to global expansion | 10 |
| Hero stats (8 / 18,317 / 19) | Rewrite | P1 | Activity counts, weak attribution | 10 |
| Seven tabs plus in-page buttons plus back links | Merge | P1 | Three navigation systems; no URLs | 40 |
| Role-fit grid, six cards | Rewrite | P1 | Qualitative; add outcomes and proudest campaign | 70 |
| Creative Lab (1,321 words) | Move to appendix | P1 | Longest view; keep 6 creatives in work sample | 840 |
| Marketing function page | Merge | P1 | 90 days duplicated; stack and governance to appendix | 335 |
| Two economics calculators | Merge | P2 | Same question answered twice | 90 |
| “Retarget-only ROI 1020.8%” | Cut | P2 | Looks absurd at a glance | 10 |
| Caveats repeated ~36 times | Merge | P2 | One boundary note per page | 120 |
| Radar: six records and “0 published alerts” | Shorten | P2 | Three records prove the concept | 200 |
| Lifecycle matrix and paid-test detail | Shorten | P2 | Dense for a first read | 250 |
| Automation page and JSON output | Move to appendix | P2 | Developer-facing; companion pack unlinked | 115 |
| Attribution and benchmark tables | Move to appendix | P2 | For technical reviewers only | part of above |
| Per-card Save preview / Copy ad copy / tracking notes | Cut | P3 | No value in a hiring review | part of Creative Lab |
| Overview experiment preview and three example cards | Merge | P3 | Repeats navigation | 80 |
| Mobile tables and small captions | Rewrite | P3 | Clipped columns; 8–11 px labels | 0 |
| Radar, model, creatives, 90-day plan, evidence boundary | Keep | P1 | Core evidence of judgement | 0 |

Word savings are estimates that together bring the site from about 4,367 to about 2,270 words.
