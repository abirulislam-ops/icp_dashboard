/*
 * automobile-content.js — AKIJ Automobile (Tyre) ICP dashboard content,
 * built from AKIJ_Resource_ICP_Template_AKIJ_AUTOMOBILE_filled.docx.
 * NOTE: this submission is a mostly-blank template — market context (public data)
 * is filled, but the ICP register, profile cards, scoring and gap register are empty.
 * Colors are driven by the ICP dashboard's navy/gold theme via `.pharma` CSS.
 */
(function () {
  "use strict";

  const $ = (h, r, cls) => `<div class="tw"><table class="${cls || ""}"><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${r.map(a => `<tr>${a.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const KV = r => $(["Item", "Detail"], r);
  const K = a => `<div class="kpis">${a.map(x => `<div class="k"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;

  const S = [];
  const sec = (id, t, sub, body) => S.push({ id, t, sub, body });

  sec("ctl", "Document Control", "Version, approvals and sign-off",
    KV([["SBU", "AKIJ Automobile Industries Limited (AAIL) — Automobile (Tyre)"], ["Brands", "Aolong, Birla, Sanny Forklift"], ["Brand Custodian", "AYM Mushfiqur Rahman"], ["SBU Head (Reviewer)", "Md. Ehtesamul Haque"], ["Submission", "29 / 11 / 2026 · v1.0"], ["Status", "Submitted — Business Review completed (per SBU Brand Activation Tracker)"], ["Period", "FY 2026-27 (not stated in document)"], ["Classification", "Internal — Restricted to AKIJ Resource Management"]]) +
    $(["Version", "Date", "Prepared / Updated By", "Summary of Changes"], [["v1.0", "No Data Provided", "AYM Mushfiqur Rahman", "Initial submission"]]) +
    $(["Role", "Stage", "Name", "Signature"], [["Brand Custodian", "Prepared", "AYM Mushfiqur Rahman", "No Data Provided"], ["Head of Marketing / Brand", "Reviewed", "No Data Provided", "No Data Provided"], ["Head of Sales", "Validated", "No Data Provided", "No Data Provided"], ["SBU Head / CEO", "Endorsed", "Md. Ehtesamul Haque", "No Data Provided"], ["Managing Director", "Approved", "No Data Provided", "No Data Provided"]]));

  sec("exec", "Executive Summary", "One page for the MD",
    `<div class="card">This submission is <b>substantially incomplete</b>. Market context has been researched from public sources, but the ICP register, profile cards, revenue plan, scoring and gap register remain empty template fields. No ICPs are defined and no commercial figures are provided.</div>` +
    KV([["Number of ICPs", "No Data Provided — the ICP register is a blank template"], ["Tier 1 focus", "No Data Provided"], ["Revenue target", "No Data Provided — must equal the SBU annual target"], ["Largest ICP", "No Data Provided"], ["Fastest growth", "No Data Provided"], ["Hero products", "No Data Provided (e.g., ICP-01: SKU A; ICP-02: SKU C)"], ["Key offers", "No Data Provided"], ["Offer investment & ROI", "No Data Provided"], ["Biggest product gap", "No Data Provided"], ["Top cross-SBU", "No Data Provided"]]) +
    "<h3>Top 3 risks (market-level, Proposed)</h3>" + $(["Risk", "Detail"], [["Import duty changes", "FY2026-27 budget proposed a 20% supplementary duty on light-truck tyre imports (HS 4011.20.00)"], ["Local substitution", "Meghna Innova and Jamuna Tyres scaling up truck, bus and radial tyres"], ["Natural rubber price swings", "Thailand/Malaysia-sourced natural rubber prices in a value-sensitive market"]]) +
    `<p class="note">AKIJ-specific risks: No Data Provided.</p>`);

  sec("snap", "1. SBU &amp; Brand Snapshot", "Business, performance and go-to-market",
    KV([["Category", "Automobile (Tyre)"], ["Business model", "B2C / B2B / B2B2C — revenue flow not described"], ["Brands", "Aolong, Birla, Sanny Forklift"], ["Portfolio", "No Data Provided (SKU count by line empty)"], ["Revenue", "Last FY No Data Provided; FY27 target No Data Provided"], ["Margin", "Gross margin No Data Provided"], ["Market share", "No Data Provided — context: top five players hold nearly 50% of market (MarkNtel Advisors, 2026)"], ["Competitors", "MRF and Apollo (imported); Jamuna Tyres (local radial/TBR maker) — Proposed, market-level"], ["Channels", "No Data Provided — context: aftermarket ≈74% of Bangladesh tyre demand (MarkNtel, 2026)"], ["Coverage", "No Data Provided — context: Dhaka is the largest tyre market (TechSci Research)"], ["Distribution", "No Data Provided (distributors, dealers, outlets reached)"], ["Priorities", "No Data Provided"]]));

  sec("mkt", "2. Market Context &amp; Segmentation", "Market size, trends, data sources (public research)",
    "<h3>2.1 Market size</h3>" + $(["Measure", "Value", "Source"], [["TAM", "Est. USD 0.20 Bn (2025) → USD 0.23 Bn (2026) — MarkNtel; USD 0.22 Bn (2025) — Mordor; TechSci USD 60.65 M (2024). Import bill ≈ Tk 4,700 Cr", "MarkNtel (May 2026); Mordor; TechSci; Daily Star"], ["SAM", "No Data Provided — bus/truck/car segment >Tk 5,000 Cr, import-dominated (India)", "Financial Express"], ["SOM", "No Data Provided — needs AKIJ sales target + current share", "AKIJ internal data"], ["Market growth", "Est. 5.10% CAGR 2026–32 (MarkNtel); 5.12% (Mordor); outliers 10.27% (TechSci), 2.9% (BlueWeave)", "MarkNtel; Mordor; TechSci; BlueWeave"]]) +
    "<h3>2.2 Key trends</h3>" + $(["Trend", "Impact on customers", "Implication"], [["Shift from bias to radial tyres", "Transport operators prioritise durability, fuel efficiency, long-distance performance; radial held 73.15% (2024)", "Confirm Aolong/Birla radial mix; position radial as durability/fuel-saving option"], ["Import protection and tax policy", "FY26-27 budget proposed 20% supplementary duty on light-truck tyre imports (HS 4011.20.00)", "Check which SKUs fall under HS 4011.20.00; model landed-cost impact"], ["Local heavy-vehicle tyre production scaling", "Meghna Innova makes truck/bus/agri bias tyres (Tk 1,000–1,500 cheaper); imports still dominate", "Expect price pressure on imported bias tyres; differentiate on brand/quality/warranty/service"], ["Imported raw material + price sensitivity", "Natural rubber from Thailand/Malaysia; price swings force cost absorption or price rises", "Set price bands + cost pass-through rules per ICP"]]) +
    "<h3>2.3 Segmentation basis</h3>" + `<div class="card">All segmentation bases (demographic, geographic, firmographic, behavioural, psychometric, needs-based, channel/buying role) are <b>blank template fields</b> — not completed in this submission.</div>` +
    "<h3>2.4 Demographic × psychometric grid</h3>" + `<div class="card">Blank template with illustrative rows only (e.g., ICP-01 1.2M, ICP-02 2.0M, ICP-03 0.4M) — no actual ICPs or sizes are defined.</div>` +
    "<h3>2.5 Data sources</h3>" + $(["Source", "Type", "Coverage"], [["Mordor Intelligence — Bangladesh Tyre Market", "External", "2024 base; market size, radial share, segment splits (Est.)"], ["MarkNtel Advisors — Bangladesh Tire Market (May 2026)", "External", "2025 base; market size, aftermarket share, top-five concentration (Est.)"], ["TechSci Research — Bangladesh Tire Market", "External", "2022–2024 base; size, CAGR, Dhaka as largest market"], ["BlueWeave Consulting — Bangladesh Tire Market", "External", "2022 base; size + CAGR (Est.)"], ["News/trade (Daily Star, Financial Express, UNB, TBS)", "External", "Import bill, FY26-27 duty proposal, local capacity + pricing"], ["AKIJ Automobile Industries Sales Data + Analysis (classification, heatmap, ICP insight)", "Internal", "No Data Provided — owners Sales, BI, MIS/IT"]]) +
    `<div class="card"><b>Customer data &amp; Customer 360 readiness (Section 2.6):</b> entirely blank — customer master, sales by SKU, credit, cost-to-serve, offers, demographics, psychometrics, firmographics, leads and NPS are all unfilled. Unique identity / Customer 360 / privacy controls: No Data Provided.</div>`);

  sec("sum", "3. ICP Summary Matrix", "Register, revenue/offer roll-up, product × ICP plan",
    `<div class="card"><b>Not completed.</b> The ICP register (3.1), revenue &amp; offer roll-up (3.2) and product × ICP revenue plan (3.3) are blank template tables. No ICPs, segment sizes, revenue shares, hero products or tiers are defined.</div>` +
    $(["Section", "Status"], [["3.1 ICP register", "Blank — no ICPs defined"], ["3.2 Revenue & offer roll-up", "Blank"], ["3.3 Product × ICP revenue plan", "Blank"]]) +
    `<p class="note">A single P0 gap is recorded in data.js: "No ICPs, revenue or scoring completed — market research and trends are filled, but the entire ICP register, profile cards, revenue plan, scoring and gap register remain empty."</p>`);

  const ICP = {};

  sec("cards", "4. ICP Profile Cards", "4A–4F — not completed in this submission",
    `<div class="card">The ICP Profile Cards are <b>blank template placeholders</b>. No profile cards have been completed, so no ICP buttons are shown. Sections 4A.1–4F.19 (identity, demographics/firmographics, psychometrics, behaviour, needs, journey, gates, product-fit, pricing, offers, channel, messaging, competition, lifecycle, economics, KPIs, decisions, risks) all remain unfilled.</div>`);

  sec("score", "5. Prioritisation Scorecard", "Gates → attractiveness → fit → tier — not completed",
    `<div class="card"><b>Not scored.</b> Mandatory gates (5.1), attractiveness (5.2), fit (5.3) and the priority matrix/tiers (5.4) are blank. No ICP has been scored or tiered.</div>`);

  sec("fit", "6. Demographic × Product Fit", "H high · M medium · L low · X not suitable",
    `<div class="card"><b>Not completed.</b> The product-fit matrix is blank — no products mapped to any ICP.</div>`);

  sec("anti", "7. Anti-ICP", "Customers we will not target",
    `<div class="card"><b>Not completed.</b> No Anti-ICP profiles are defined.</div>`);

  sec("syn", "8. Cross-SBU Synergies", "Proposed opportunities",
    `<div class="card"><b>Not completed.</b> No cross-SBU synergy opportunities are defined.</div>`);

  sec("mat", "9. Capability Maturity", "L0 Absent · L1 Ad hoc · L2 Digitised · L3 Standardised · L4 Predictive · L5 Adaptive",
    `<div class="card"><b>Not assessed.</b> The 15-capability maturity self-assessment (ICP-C-01 to C-15) is blank.</div>`);

  sec("raci", "10. Roles &amp; Accountability (RACI)", "R = responsible · A = accountable · C = consulted · I = informed",
    `<div class="card"><b>Not completed.</b> The RACI matrix is blank.</div>`);

  sec("gap", "11. Gap Register", "Findings and responses",
    $(["ID", "Requirement", "Current state", "Priority", "Impact"], [["AMO-G-P0-01", "Complete ICPs, revenue and scoring", "Market research + trends filled, but the entire ICP register, profile cards, revenue plan, scoring and gap register remain empty", "P0", "No ICP plan, targets or profitability view"]]) +
    `<p class="note">Gap response (11.2): No Data Provided. The gap register and action plan are blank in the source.</p>`);

  sec("plan", "12. Action Plan", "Initiatives, 90 days, management support, governance",
    `<div class="card"><b>Not completed.</b> Priority initiatives (12.1), first 90 days (12.2), support required (12.3) and governance (12.4) are blank.</div>` +
    $(["Next action (from data.js)", "Detail"], [["Complete the ICP register, profile cards, revenue plan and scoring before re-submission", "Market context (TAM, trends, competitors) is already researched from public sources (MarkNtel, Mordor, TechSci, BlueWeave + news)"]]) +
    `<p class="note">The single blocking next action is to complete the ICP register, profile cards, revenue plan and scoring before re-submission.</p>`);

  sec("qc", "13. Quality Checklist", "25 items — not completed",
    `<div class="card"><b>Not completed.</b> The quality checklist is blank and no sign-off has been recorded.</div>`);

  sec("app", "Appendices", "B: SEC reference · D: traceability · E: glossary",
    "<h3>B. SEC reference (Bangladesh)</h3>" + $(["SEC", "Typical profile (chief wage earner)"], [["A", "Graduate+; senior professional, large business owner, senior executive"], ["B", "Graduate/HSC; mid-level officer, mid-size trader, professional"], ["C", "SSC/HSC; junior officer, small shopkeeper, skilled worker"], ["D", "Primary; semi-skilled worker, small farmer"], ["E", "Little/no schooling; unskilled labour, day labourer"]]) +
    `<p class="note">Appendices D (traceability) and E (glossary/ID conventions) are blank template tables in this submission.</p>`);

  window.AUTOMOBILE_CONTENT = {
    sections: S,
    icp: ICP,
    subtitle: "FY2026-27 &middot; Ideal Customer Profile, Demographic Segmentation &amp; Product-Fit Plan &middot; Prepared for the Managing Director, AKIJ Resource",
    footer: "Source: AKIJ_Resource_ICP_Template_AKIJ_AUTOMOBILE_filled.docx (v1.0) &middot; Submission incomplete — ICP register, cards, scoring and gap register are blank template fields"
  };
})();
