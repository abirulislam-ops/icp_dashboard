# AKIJ Resource — ICP Intelligence Dashboard

A static, dependency-free dashboard that shows each Strategic Business Unit's
**Ideal Customer Profile (ICP)** submission for **FY2026-27**: who the SBU is
targeting, how complete the profile is, and where the gaps are.

Built to answer one question at a glance: *"Who does each SBU serve, and how
ready is the answer?"*

---

## Status snapshot (29 November 2026)

| SBU | Completeness | Status | ICPs |
| --- | ---: | --- | ---: |
| AKIJ Ispat (AIL) | 90% | Complete | 5 |
| ENOVAR (ALEL) | 90% | Complete | 5 |
| Akij Essential (AEL) | 85% | Complete | 6 |
| AKIJ Pharmacy (PHM) | 85% | Complete | 3 |
| AKIJ Air (AKA) | 80% | Substantially complete | 5 |
| Nextjobz (NJZ) | 75% | Substantially complete | 4 |
| ORCA | 65% | Partial | 4 |
| Mediquip (MDQ) | 60% | Partial | 3 |
| Benzol Lubricants (BNZ) | 55% | Partial | 3 |
| BPL | 45% | Incomplete | 3 |
| Mediplex (MPLX) | 45% | Incomplete | 3 |
| Akij Cement (CEM) | 40% | Incomplete | 6 |
| AKIJ iBOS (IBOS) | 40% | Incomplete | 4 |
| Readymix (RMC) | 30% | Incomplete | 6 |
| Akij Automobile (AMO) | 15% | Incomplete | 0 |

**Portfolio:** 15 of 41 SBUs submitted · 60 ICPs (59 commercial + 1 enabling) ·
20 Tier 1 / priority · 60% average completeness · 4 complete, 2 substantial,
3 partial, 6 incomplete · 26 SBUs still pending.

---

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell, sidebar/topbar, inline SVG icon sprite, script includes. |
| `styles.css` | Design system, responsive layout, print styles. |
| `data.js` | **Source of truth.** All SBU/ICP data, dimension definitions, scoring tiers, pending-SBU list, portfolio notes. |
| `app.js` | Hash routing, rendering for all six views, filters, ICP modal, CSV export. |
| `fetch-sources.js` | Node script that downloads each SBU's live Google Doc as plain text into `sources/`. |
| `README.md` | This file. |

No build step, no external CDN, no runtime dependencies. Open `index.html`
directly, or serve the folder with any static server.

---

## Run locally

```
# Any static server works, for example:
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:8000`. The dashboard also works from `file://`
by double-clicking `index.html`.

---

## Views

- **Overview** — portfolio KPIs, submission health, SBU ranking, key insights, Tier 1 focus.
- **SBU submissions** — one row per SBU: score, status, ICP count, FY27 target, first gap.
- **SBU detail** — full profile: revenue basis, 10-dimension scorecard, ICP cards, gap register, evidence, next actions.
- **ICP library** — all 36 ICPs with search and tier/type/sector filters.
- **Completeness & gaps** — 10×9 scoring matrix plus the ranked gap register.
- **Submission tracker** — submitted vs the 32 pending template SBUs.

---

## Scoring method

Each SBU is assessed on **10 equal-weight dimensions**, each scored:

| Score | Meaning |
| ---: | --- |
| 1 | Evidenced |
| 0.5 | Partial |
| 0 | Missing |

Completeness = sum of scores ÷ 10, expressed as a percentage. Status tiers:

| Tier | Range |
| --- | ---: |
| Complete | ≥ 85% |
| Substantially complete | 70–84% |
| Partial | 50–69% |
| Incomplete | < 50% |

A high score is **not** a substitute for approval: sign-off is itself a scored
dimension, and every "Complete" document still needs Sales Head review and
SBU Head endorsement.

Revenue is presented **on each SBU's stated basis** (GMV, net revenue, invoiced
revenue, ABP revenue). Figures are never summed across SBUs because the bases
are not comparable. Missing or unverified values are shown as `Not provided`,
`Not disclosed`, `[Evidence required]` or `[Confirm]` — nothing is fabricated.

---

## Adding a later SBU submission

Edit `data.js` only. When an SBU submits, move its entry out of `pending` and
add it to `sbus` using the schema below, then bump `meta.updated`.

### SBU object

```js
{
  id: "sbu-slug",               // URL-safe, unique
  code: "ABC",                  // 2-4 letter short code
  name: "SBU Name",
  legalName: "Legal entity Ltd",
  sector: "Retail | Healthcare | IT & Services | ...",
  brands: "Brand A; Brand B",
  custodian: "Role/name of custodian",
  head: "SBU Head",
  submissionDate: "DD Mon YYYY",
  version: "v1.0",
  docStatus: "Final - For Approval | Draft | ...",
  period: "FY2026-27",
  sourceDoc: "AKIJ_<SBU>_ICP.docx",
  revenueBasis: "Net revenue | GMV | Invoiced revenue | ABP revenue",
  revenueActual: "BDT ... Cr (FY25-26)",
  revenueTarget: "BDT ... Cr (FY27)",
  revenueNote: "Reconciliation or caveat, or Not provided",

  dimensions: {
    ownership:      { s: 1, note: "..." }, // 1 | 0.5 | 0
    register:       { s: 1, note: "..." },
    depth:          { s: 1, note: "..." },
    sizing:         { s: 0.5, note: "..." },
    revenue:        { s: 1, note: "..." },
    economics:      { s: 0.5, note: "..." },
    evidence:       { s: 1, note: "..." },
    prioritisation: { s: 1, note: "..." },
    execution:      { s: 1, note: "..." },
    validation:     { s: 0.5, note: "..." }
  },

  icps: [
    {
      code: "ABC-ICP-01",
      name: "Persona / segment name",
      type: "B2C | B2B | B2B2C",
      tier: 1,                    // 1 | 2 | 3
      tierLabel: "Tier 1 - Invest & Defend",
      segment: "Segment size or Not disclosed",
      revenue: "BDT ... Cr | Not disclosed",
      share: "45% | Not disclosed",
      growth: "Growth note",
      hero: "Hero products / services",
      offer: "Offer / value proposition",
      evidence: "Strong | Moderate | Limited"
    }
  ],

  strengths: [ "..." ],
  gaps: [
    { id: "ABC-G-01", priority: "P0 | P1 | P2", title: "...", detail: "..." }
  ],
  missing: [ "..." ],             // what must still be supplied
  evidence: [ "Source, date" ],
  nextActions: [ "..." ]          // plain strings
}
```

### Pending SBU object

```js
{ name: "AKIJ Cement", sector: "Building Solutions", model: "B2B2C", note: "..." }
```

Keep `meta.totalSbus` in sync with the master SBU list. When you move an SBU
from `pending` to `sbus`, the counts on the Overview and the tracker update
automatically.

---

## Live data sources

Each SBU's `sourceUrl` points to the live Google Doc that is the SBU's own
working ICP document. The dashboard links to it from each SBU detail page
("View source document"). When an SBU edits their document, the dashboard
should be refreshed from it.

| SBU | Google Doc |
| --- | --- |
| AKIJ Pharmacy | [open](https://docs.google.com/document/d/1AOf1Xt-gUa1DccwlDX-_ZwNBv1Bsyjjk/edit?usp=sharing) |
| ENOVAR (ALEL) | [open](https://docs.google.com/document/d/1oJbuoiD_4YzEsGR1cQwuKB2QgtwOc1Ep/edit?usp=sharing) |
| AKIJ Air | [open](https://docs.google.com/document/d/12qnGI2HrJehskiAhPcf52bq_LI-W1VLJ/edit?usp=sharing) |
| Nextjobz | [open](https://docs.google.com/document/d/1KNdEdkdR26AwyvjdJc8w29MgG0Y1pSxdP3qdgBfH_hk/edit?usp=sharing) |
| ORCA (ACEL) | [open](https://docs.google.com/document/d/1P75uRa0ch5StNGFAhjMG4asUGtf2qx90/edit?usp=sharing) |
| Mediquip | [open](https://docs.google.com/document/d/1i1XpX_ob2Fha60JSMypZR0D8WYw1XcGXd563mG-zBHE/edit?usp=sharing) |
| BPL | [open](https://docs.google.com/document/d/1aRtilo1M21Sfz1PJCekcK1GPr9RA6FEvSynZK4ANOGQ/edit?usp=sharing) |
| Mediplex | [open](https://docs.google.com/document/d/1W2XTMYrX014Df4gmMN2u1P8fCX4wV8WRcLmpyflHhFQ/edit?usp=sharing) |
| Readymix | [open](https://docs.google.com/document/d/1bXGihFsBP399HlkJ9AaO2ZFoxRNZz_Cz/edit?usp=sharing) |
| Akij Essential | [open](https://docs.google.com/document/d/19c4qRbxkl81c6ffmPUCrnE8tfgI4ODt6wEmozYPqAGw/edit?usp=sharing) |
| AKIJ Ispat | [open](https://docs.google.com/document/d/1i9NRXSZgFPvxdvEujOMwpeXicPXSNTlMR165NpKNuG0/edit?usp=sharing) |
| Akij Cement (ACCL) | [open](https://docs.google.com/document/d/1qgZvqQXxBxjTFRiWhbpCDrH0ze3W51GklmkwFFNbFfE/edit?usp=sharing) |
| Akij Automobile | [open](https://docs.google.com/document/d/1idI9cQL8Yv7o2nrOjfctw7uJQBurZ2kH/edit?usp=sharing) |
| Benzol Lubricants | [open](https://docs.google.com/document/d/1Aimj7uJcOqkH7Ddb1uINay1ZOGYYtbqC/edit?usp=sharing) |
| AKIJ iBOS | [open](https://docs.google.com/document/d/1tLD_pEy7VTqtSOYnf3EnbffJKDi1YyYB/edit?usp=sharing) |

> Four of these documents (Nextjobz, Readymix, Akij Essential, Akij Cement) are
> not publicly exportable, so `fetch-sources.js` cannot pull them automatically.
> Fetch them manually and drop the text into `sources/` when they change.

## Refreshing the dashboard when a document changes

1. `node fetch-sources.js` — downloads every exportable Google Doc to `sources/<CODE>.txt`.
2. Review the changed files and update that SBU's entry in `data.js` (ICPs,
   revenue, dimensions, gaps).
3. Run `node --check data.js && node --check app.js`, then open `index.html`
   to confirm the view renders.
4. Re-push the changed files to `main`.

The scores and counts are computed from `data.js`, so once an SBU's entry is
updated, the Overview, matrix, tracker and exports all update automatically.

---

## Deploy to GitHub Pages

1. Push the five files (`index.html`, `styles.css`, `data.js`, `app.js`,
   `README.md`) to the `main` branch of
   `github.com/mdnahimhossain-spec/icp_dashboard`.
2. In the repo: **Settings → Pages → Source: Deploy from a branch → `main` / root**.
3. The site will publish at `https://mdnahimhossain-spec.github.io/icp_dashboard/`.

The original DOCX submissions in `Resources/` and the internal playbook template
are **not** part of the repository — only the structured dashboard data is
committed.

---

## Privacy note

The dashboard contains **internal, restricted** commercial data (revenue
targets, margins, gaps). If the repository is **public**, anyone can read it.
Switch the repo to **private** in Settings → Danger Zone before sharing, or keep
it public only if the data is cleared for external publication.
