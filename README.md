# Kitti Borissza — portfolio

> **From “what is it?” to “I'm in.”**

I speak tech. Since 2007 I have helped emerging technologies—from early social platforms and agricultural IoT to data science, Bitcoin, developer ecosystems and applied AI—find their audiences and reach adoption. This portfolio shows how marketing, community programmes and AI-augmented execution turn unfamiliar technology into practical outcomes.

**[Visit the portfolio ↗](https://kitti.borissza.com/) · [Case studies ↗](https://kitti.borissza.com/work/) · [How I work with AI ↗](https://kitti.borissza.com/ai/)**

<img src="assets/portfolio/compass-host.webp" alt="Kitti hosting at Compass" width="100%">

## What I built

- **Editorial portfolio:** case studies, an interactive map, recommendations and my toolset.
- **Assess me:** a role-fit workflow that lets recruiters work with my career record and a structured AI prompt.
- **AI workflow demos:** examples of how I use AI to research, prototype, automate and iterate.
- **Targeted project pages:** practical proposals and application-specific work, not generic cover letters.

The visual system is deliberately bold: Bricolage Grotesque, black-and-white editorial layouts, marker highlights and thick borders.

## Explore the site

| Page | Source |
| --- | --- |
| [Case studies](https://kitti.borissza.com/work/) | [work/](work/) |
| [Career record](https://kitti.borissza.com/career/) | [career/](career/) |
| [How I work with AI](https://kitti.borissza.com/ai/) | [ai/](ai/) |
| [RedStone · TokenizeThis 2027](https://kitti.borissza.com/RedStone/) | [RedStone/](RedStone/) |
| [Apex Lab · Events and social media](https://kitti.borissza.com/apex-lab/) | [apex-lab/](apex-lab/) |
| [Csernok Gyula · Portfólióvázlat](https://kitti.borissza.com/gyula/) | [gyula/](gyula/) |
| [Adroit · Marketing work sample](https://kitti.borissza.com/adroit/) | [adroit/](adroit/) |

## Under the hood

Static HTML, CSS and JavaScript with GitHub Pages hosting. No build step is required to review the static pages locally.

Run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000). Start with `index.html`; `work/`, `career/` and `ai/` contain the deeper portfolio sections. The machine-readable career record lives in [career.md](career.md).

Site content and original assets are portfolio material, not a blanket open-source licence.


## Mini case study

- **Starting point:** A conventional CV cannot easily show how I combine marketing, events, product thinking and AI-assisted execution.
- **What I built:** An editorial portfolio with case studies, a structured career record, Assess me and targeted microsites, using bold typography and marker-like accents.
- **Design rationale:** Recruiters can browse evidence directly or assess role fit without reconstructing my experience from a generic CV.

## Search visibility policy

Only finished public portfolio and service pages belong in `sitemap.xml` and `llms.txt`. Targeted applications, private proposals, client drafts, experimental concepts and unpublished previews must have a static `<meta name="robots" content="noindex,nofollow,noarchive,noimageindex">` in every HTML page, including nested pages. Do not block those HTML URLs in robots.txt: crawlers need to read the noindex directive. Keep them out of the sitemap. Review new pages before publishing. Noindex is not authentication; public GitHub Pages files can still be opened by URL. PDF and other non-HTML files require hosting that can set an X-Robots-Tag header for reliable noindex.
