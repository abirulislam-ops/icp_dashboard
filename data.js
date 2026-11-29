/*
 * AKIJ Resource - ICP Intelligence
 * Portfolio data for FY2026-27, compiled from the nine SBU ICP submissions
 * received by 29 November 2026.
 *
 * Scores are a desk assessment against the ten dimensions below. They are
 * designed to show where the submission is strong or incomplete, not to
 * replace the SBU's own quality checklist or management approval.
 */

const ICP_DIMENSIONS = [
  {
    key: "ownership",
    label: "Submission & ownership",
    short: "OWN",
    description: "Named custodian, SBU head, document owner, version, date and status."
  },
  {
    key: "register",
    label: "ICP register",
    short: "REG",
    description: "Three to eight coded ICPs, B2C/B2B separation, tiers and revenue coverage."
  },
  {
    key: "depth",
    label: "Profile depth",
    short: "DEP",
    description: "Identity, demographics or firmographics, psychographics, needs and buying roles."
  },
  {
    key: "sizing",
    label: "Market sizing",
    short: "SIZ",
    description: "TAM/SAM/SOM or segment size, growth and a dated source."
  },
  {
    key: "revenue",
    label: "Revenue allocation",
    short: "REV",
    description: "FY27 target by ICP, reconciled to the SBU's total annual target."
  },
  {
    key: "economics",
    label: "Customer economics",
    short: "ECO",
    description: "Revenue, margin, contribution after cost-to-serve, offer cost and ROI."
  },
  {
    key: "evidence",
    label: "Evidence & data",
    short: "EVD",
    description: "Sources, verification status, data readiness and traceability."
  },
  {
    key: "prioritisation",
    label: "Prioritisation",
    short: "PRI",
    description: "Pass/fail gates, attractiveness, fit and a defensible tier."
  },
  {
    key: "execution",
    label: "Execution & KPIs",
    short: "EXE",
    description: "Gap register, action plan, owners, budgets, KPIs and RACI."
  },
  {
    key: "validation",
    label: "Validation & sign-off",
    short: "VAL",
    description: "Quality checklist, research or validation plan and formal approvals."
  }
];

const ICP_STATUS_TIERS = [
  { key: "complete", label: "Complete", min: 85, className: "complete" },
  { key: "substantial", label: "Substantially complete", min: 70, className: "substantial" },
  { key: "partial", label: "Partial", min: 50, className: "partial" },
  { key: "incomplete", label: "Incomplete", min: 0, className: "incomplete" }
];

const DASHBOARD_DATA = {
  meta: {
    title: "AKIJ Resource ICP Intelligence",
    subtitle: "SBU ideal customer profile portfolio",
    cycle: "FY2026-27",
    preparedFor: "Managing Director, AKIJ Resource",
    updated: "29 November 2026",
    totalSbus: 41,
    templateSbus: 40,
    confidential: "Internal - Restricted to AKIJ Resource Management"
  },

  sbus: [
    {
      id: "pharmacy",
      code: "PHM",
      name: "AKIJ Pharmacy",
      legalName: "AKIJ Lifecare Ltd",
      sector: "Retail",
      brands: "AKIJ Pharmacy; AKIJ Care Club",
      custodian: "Brand Custodian - AKIJ Pharmacy",
      head: "SBU Head - AKIJ Pharmacy",
      submissionDate: "27 Nov 2026",
      version: "v1.0",
      docStatus: "Final - For Approval",
      period: "FY2026-27",
      sourceDoc: "AKIJ_Pharmacy_ICP_Profile_FY2026-27_v1.0.docx",
      sourceUrl: "https://docs.google.com/document/d/1AOf1Xt-gUa1DccwlDX-_ZwNBv1Bsyjjk/edit?usp=sharing",
      revenueBasis: "Net revenue; FY25-26 actual and FY27 working target (Est.)",
      revenueActual: "BDT 31.75 Cr net (FY25-26)",
      revenueTarget: "BDT 88.0 Cr (FY27 Est.)",
      revenueNote: "Gross margin 19.0%; net margin 11.6%. FY27 target is an annualised Jul-Oct 2026 run-rate estimate and should be re-based after Q2 actuals.",
      dimensions: {
        ownership: { s: 1, note: "Custodian, reviewer, version and date present. All five sign-off fields are blank." },
        register: { s: 1, note: "Three mutually exclusive B2C ICPs; two Tier 1; 100% of target allocated." },
        depth: { s: 1, note: "Full cards with demographics, psychographics, needs and buying roles." },
        sizing: { s: 0.5, note: "Catchment household estimates only; no TAM/SAM/SOM or syndicated retail audit." },
        revenue: { s: 1, note: "BDT 88.0 Cr split 45/30/25 and reconciled to the SBU target." },
        economics: { s: 0.5, note: "Gross margin and offer cost shown; cost-to-serve is not allocated (G-01)." },
        evidence: { s: 1, note: "Sales MIS, POS and source dates cited; six gaps carry verification status." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored separately; tiers assigned." },
        execution: { s: 1, note: "Six gaps and five initiatives with owners, budgets and KPI IDs." },
        validation: { s: 0.5, note: "Quality checklist mostly Yes; Sales Head and SBU Head sign-off pending." }
      },
      icps: [
        {
          code: "PHM-ICP-01",
          name: "Nusrat - Family Health Guardian",
          type: "B2C",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend",
          segment: "~1.0M households in the 35-outlet catchment (Est.)",
          revenue: "BDT 39.6 Cr",
          share: "45%",
          growth: "Largest revenue pool; 50% of current revenue",
          hero: "Rx medicines, baby food, baby needs, personal care",
          offer: "Care Club family bundle + 5% baby/OTC + free delivery above BDT 1,000",
          evidence: "Strong"
        },
        {
          code: "PHM-ICP-02",
          name: "Karim - Regular Prescription Customer",
          type: "B2C",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend",
          segment: "~0.6M households (behavioural, opt-in) (Est.)",
          revenue: "BDT 26.4 Cr",
          share: "30%",
          growth: "High repeat and lifetime value",
          hero: "Repeat Rx, BP/glucose devices, refill service",
          offer: "Chronic refill: 5% + free delivery + reminder",
          evidence: "Strong"
        },
        {
          code: "PHM-ICP-03",
          name: "Ayan - Health-Conscious Professional",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "~0.4M households (Est.)",
          revenue: "BDT 22.0 Cr",
          share: "25%",
          growth: "+35% like-for-like; +246% total including new outlets",
          hero: "OTC, vitamins/supplements, health food, personal care",
          offer: "Wellness bundle 5-8% affiliate + free delivery",
          evidence: "Strong"
        }
      ],
      strengths: [
        "The only SBU with a fully reconciled three-ICP revenue plan at a 45/30/25 split.",
        "Clinical safeguards and a stated 8% net-margin floor are built into the offer design.",
        "The action plan carries budgets, owners and KPI IDs, not just intentions."
      ],
      gaps: [
        { id: "PHM-ICP-G-01", priority: "P0", title: "No contribution after cost-to-serve by ICP", detail: "Monthly MIS shows revenue and gross margin only. Store, delivery, offer and service costs are not allocated, so offers can destroy value without being visible." },
        { id: "PHM-ICP-G-02", priority: "P0", title: "Customer identity is fragmented", detail: "Phone-based codes produce 83,489 codes against 44,454 names. Duplicate households overcount the customer base and block retention measurement." },
        { id: "PHM-ICP-G-03", priority: "P1", title: "No demographic or psychographic survey", detail: "ICP profiles are management estimates. A catchment survey (n=400) and six FGDs are proposed but not funded." },
        { id: "PHM-ICP-G-04", priority: "P1", title: "No SKU-level product-fit evidence", detail: "POS extract is category-level; the item master is missing. Hero products are named at category level, not SKU/pack/price." },
        { id: "PHM-ICP-G-05", priority: "P1", title: "Blanket discounting without offer ROI", detail: "A ~5% blanket discount cost BDT 16.46M in FY25-26. There is no campaign ID, offer cost tracking or margin-floor control." },
        { id: "PHM-ICP-G-06", priority: "P1", title: "No documented customer consent framework", detail: "No privacy policy, consent capture or access-control evidence for CRM and refill data." }
      ],
      missing: [
        "Named individuals and signatures for all five approval roles",
        "TAM/SAM/SOM, market share and rank",
        "SKU/pack-level hero product economics",
        "Cost-to-serve and contribution by ICP",
        "Validated demographic and psychographic research",
        "Documented customer consent and privacy controls"
      ],
      evidence: [
        "Sales MIS, Jul 2025-Oct 2026",
        "Department/office sales reports",
        "Brand Activation Pack and Communication Matrix",
        "Digital & Affiliate Plan",
        "ICP pain-point research"
      ],
      nextActions: [
        "Approve the three ICPs and BDT 88.0 Cr target by 15 Dec 2026.",
        "Fund the BDT 0.52 Cr data, CRM and research programme.",
        "Close G-01/G-02 in Q3 FY27 and re-base the target after Q2 actuals."
      ]
    },

    {
      id: "enovar",
      code: "ALEL",
      name: "ENOVAR",
      legalName: "Akij Light Engineering Ltd (ALEL)",
      sector: "Electricals & Home Solutions",
      brands: "ENOVAR masterbrand: lighting, switches, home appliances, building solutions, hardware and future solutions",
      custodian: "Naymur Rahman, Assistant Manager, ALEL",
      head: "SBU Head / CEO, Akij Light Engineering Ltd",
      submissionDate: "26 Nov 2026",
      version: "v1.1",
      docStatus: "Draft - for SBU Head review",
      period: "FY2026-27, with a three-year view to FY2028-29",
      sourceDoc: "ENOVAR_ICP_ALEL_FY2026-27_v1.1.docx",
      sourceUrl: "https://docs.google.com/document/d/1oJbuoiD_4YzEsGR1cQwuKB2QgtwOc1Ep/edit?usp=sharing",
      revenueBasis: "Invoiced revenue; FY25-26 actual and FY26-27 target (Mgt ABP + IBP)",
      revenueActual: "BDT 137.80 Cr (FY25-26)",
      revenueTarget: "BDT 402.14 Cr (FY26-27)",
      revenueNote: "All invoiced revenue sits with ICP-02 dealers. The end-buyer split is an estimate by product family; retailers carry the same goods at transfer price (secondary ~BDT 437.11 Cr).",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian, reviewer and version named. Sign-off block is blank and the document is still a draft." },
        register: { s: 1, note: "Five coded ICPs, two B2C and three B2B, mutually exclusive by buyer role." },
        depth: { s: 1, note: "Full cards with demographics, firmographics, buying roles and needs." },
        sizing: { s: 1, note: "Household, dealer, retailer and electrician universes are sized with sources." },
        revenue: { s: 1, note: "BDT 402.14 Cr reconciles to ABP/IBP; an attribution rule is proposed." },
        economics: { s: 1, note: "Revenue, offer cost, gross margin and ROI by ICP. Cost-to-serve remains a P0 gap." },
        evidence: { s: 1, note: "ABP, IBP, SKU sales, BBS 2022 and MARCOM sources are dated." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored; five tiers assigned." },
        execution: { s: 1, note: "Six gaps and six initiatives with owners, budgets and KPIs." },
        validation: { s: 0.5, note: "Checklist mostly complete; SBU Head review and sign-off pending." }
      },
      icps: [
        {
          code: "ALEL-ICP-01",
          name: "Tanvir & Nusrat - Progress-Seeking Home Upgraders",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build to Tier 1",
          segment: "~1.1 Cr households; 6.9 lakh buyers",
          revenue: "BDT 241.87 Cr end-buyer",
          share: "60.1% of end-buyer revenue",
          growth: "Highest attractiveness (4.50); priority build",
          hero: "GSS switches; AC/DC bulb; HAP gas stove/cooker",
          offer: "Room bundle + seasonal 5-10% + A&P BDT 8.03 Cr",
          evidence: "Strong"
        },
        {
          code: "ALEL-ICP-02",
          name: "Mr. Karim - Growth-Minded Authorised Dealer",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend",
          segment: "255 dealer points",
          revenue: "BDT 402.14 Cr invoiced",
          share: "100% of invoiced revenue",
          growth: "Defend the revenue base",
          hero: "GSS; MCB/SDB; AC/DC bulb",
          offer: "4-10% slab/scheme; signboards; DB gifts",
          evidence: "Strong"
        },
        {
          code: "ALEL-ICP-03",
          name: "Rafiq - Neighbourhood Electrical Retailer",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "9,000 outlets of ~60,000",
          revenue: "BDT 437.11 Cr secondary",
          share: "100% of secondary revenue",
          growth: "Key conversion point",
          hero: "GSS; AC/DC and LED bulbs",
          offer: "Carton/display gifts; Eid/Boishakh gifts; POSM",
          evidence: "Strong"
        },
        {
          code: "ALEL-ICP-04",
          name: "Kamal Mistri - Trusted Neighbourhood Electrician",
          type: "B2B influencer",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "6,000 of ~2.5 lakh electricians",
          revenue: "BDT 81.35 Cr",
          share: "20.2%",
          growth: "+193% (BDT 27.79 Cr to 81.35 Cr)",
          hero: "MCB/SDB; Piano switch; holders",
          offer: "Pro Electrician points, meets and tool kit",
          evidence: "Partial"
        },
        {
          code: "ALEL-ICP-05",
          name: "Ayon - Gen-Z First Home Setter",
          type: "B2C",
          tier: 3,
          tierLabel: "Tier 3 - Seed",
          segment: "~50 lakh Gen-Z; 52k buyers",
          revenue: "BDT 11.43 Cr",
          share: "2.8%",
          growth: "+214% from a small base",
          hero: "AC/DC bulb; future smart lighting",
          offer: "Creator codes and starter kits",
          evidence: "Partial"
        }
      ],
      strengths: [
        "Revenue reconciles exactly to the management ABP and IBP, with a proposed attribution rule to avoid double counting.",
        "Covers both sides of a B2B2C model: dealers, retailers, electricians and end-buyer households.",
        "Offer budgets and blended ROI are quantified by ICP."
      ],
      gaps: [
        { id: "ALEL-ICP-G-01", priority: "P0", title: "No cost-to-serve or ICP contribution", detail: "Revenue is available by dealer only; the ABP income statement gives SBU-level ratios. Profitable growth by ICP cannot be proven." },
        { id: "ALEL-ICP-G-02", priority: "P0", title: "B2C sizing and attitudes are not validated", detail: "Definitions come from Brand Guidelines v1.0. No consumer U&A, brand tracker or Gen-Z research has been commissioned." },
        { id: "ALEL-ICP-G-03", priority: "P1", title: "No electrician database or programme", detail: "Only meet registers exist. The key influencer group has no owner, budget or measured activation." },
        { id: "ALEL-ICP-G-04", priority: "P1", title: "Retailer universe is not mapped with IDs", detail: "Retailers buy through dealers; numeric distribution is unknown. A census in priority divisions is proposed." },
        { id: "ALEL-ICP-G-05", priority: "P1", title: "No consented consumer data", detail: "Warranty records are not profiled and there is no consent capture, so B2C retention cannot be measured." },
        { id: "ALEL-ICP-G-06", priority: "P1", title: "Offer ROI is not tagged by ICP", detail: "The ROMI tracker operates at campaign level; trade spend efficiency by ICP and SKU is unclear." }
      ],
      missing: [
        "Signed SBU Head endorsement",
        "SKU, pack and price detail on hero products",
        "Validated B2C demographics and attitudes",
        "Electrician and retailer master data",
        "Cost-to-serve and contribution by ICP",
        "Consented consumer data for retention"
      ],
      evidence: [
        "Management ABP Jul-Dec 2026 and IBP Jan-Jun 2027",
        "SKU-wise sales and market file",
        "BBS 2022 population data",
        "MARCOM and programme budget files",
        "ROMI and Brand Impact Tracker 2026"
      ],
      nextActions: [
        "Approve the five ICPs and the revenue attribution rule by Dec 2026.",
        "Fund the ~BDT 0.40 Cr baseline research programme.",
        "Launch the ENOVAR Pro Electrician pilot in two zones."
      ]
    },

    {
      id: "air",
      code: "AKA",
      name: "AKIJ Air",
      legalName: "Akij Air Services Ltd (AASL)",
      sector: "Logistics & Travel",
      brands: "Akij Air (OTA); South Asia Travel & Hajj Service",
      custodian: "Tanvir Rahman Ratul, Officer, Marketing",
      head: "Daraz Mahmud, Business Head, AASL",
      submissionDate: "29 Nov 2026",
      version: "v2.0",
      docStatus: "Draft for SBU Head review",
      period: "FY2026-27, with a five-year horizon to FY2030-31",
      sourceDoc: "AKIJ AIR - ICP Document.docx",
      sourceUrl: "https://docs.google.com/document/d/12qnGI2HrJehskiAhPcf52bq_LI-W1VLJ/edit?usp=sharing",
      revenueBasis: "GMV and net revenue; approved FY27 budget",
      revenueActual: "Not stated - business is 11 months from launch",
      revenueTarget: "BDT 324.0 Cr GMV / BDT 21.11 Cr net revenue",
      revenueNote: "GMV and net revenue reconcile exactly to the approved FY27 budget. The ICP split is an estimate anchored on a 35% agent channel and a 90:10 ticket-to-holiday mix.",
      dimensions: {
        ownership: { s: 1, note: "Custodian, SBU head, finance reviewer, version and date are named." },
        register: { s: 1, note: "Five coded ICPs, two B2C and three B2B, aligned to the approved strategy." },
        depth: { s: 1, note: "Full cards with identity, needs, buying roles and channel." },
        sizing: { s: 0.5, note: "Market anchors are given, but account counts and pilgrim volumes remain [Confirm]." },
        revenue: { s: 1, note: "BDT 324.0 Cr GMV / 21.11 Cr net reconciles to the approved budget." },
        economics: { s: 0.5, note: "Net margin by ICP is shown; contribution after cost-to-serve is missing (G-08)." },
        evidence: { s: 1, note: "Approved five-year plan, FY27 budget and launch gap analysis are cited." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored. No ICP reaches Tier 1 today." },
        execution: { s: 0.5, note: "Eight gaps with owners and criteria; per-initiative budgets are not separated." },
        validation: { s: 0.5, note: "Checklist 21/25; Sales Head review and SBU endorsement pending." }
      },
      icps: [
        {
          code: "AKA-ICP-01",
          name: "Corporate Traveller - Farhan, Corporate Travel Coordinator",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "[Confirm] corporate accounts targeted in FY27",
          revenue: "BDT 23.3 Cr GMV / 1.60 Cr net",
          share: "7.2% of GMV",
          growth: "3.5x to FY31",
          hero: "P3 Corporate Travel Portal over P2",
          offer: "Portal + approval workflow + invoicing",
          evidence: "Partial"
        },
        {
          code: "AKA-ICP-02",
          name: "Leisure / Individual Traveller - Nabila",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "3.77M GDS bookings market",
          revenue: "BDT 179.6 Cr GMV / 11.40 Cr net",
          share: "55.4% of GMV",
          growth: "2.4x to FY31",
          hero: "P2 International ticket + P4 Holiday package",
          offer: "Lowest fare + partial payment + holiday bundle",
          evidence: "Strong"
        },
        {
          code: "AKA-ICP-03",
          name: "Hajj & Umrah Pilgrim - Haji Abdul Karim",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Highest fit (3.40)",
          segment: "[Confirm] pilgrims targeted in FY27",
          revenue: "BDT 16.0 Cr GMV / 2.40 Cr net",
          share: "4.9% of GMV",
          growth: "4.3x to FY31",
          hero: "P6 Hajj/Umrah package + P5 visa",
          offer: "All-inclusive + instalment + orientation",
          evidence: "Partial"
        },
        {
          code: "AKA-ICP-04",
          name: "Travel Agent / Channel Partner",
          type: "B2B",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently",
          segment: "250+ partners FY27 to 400+ FY31",
          revenue: "BDT 102.1 Cr GMV / 5.11 Cr net",
          share: "31.5% of GMV",
          growth: "1.2x to FY31",
          hero: "P7 Agent distribution (PCC/PNR)",
          offer: "PCC/PNR + time-boxed commission support",
          evidence: "Strong"
        },
        {
          code: "AKA-ICP-05",
          name: "Super-App / MFS / Fintech Partner",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Seed in FY27, scale FY29",
          segment: "2-3 embedded partners by FY29",
          revenue: "BDT 3.0 Cr GMV / 0.60 Cr net",
          share: "0.9% of GMV",
          growth: "23.1x to FY31",
          hero: "P8 API / White-label / Travel ERP",
          offer: "API/white-label licence + revenue share",
          evidence: "Limited"
        }
      ],
      strengths: [
        "The ICP structure mirrors the approved strategy and the budget, so every target ties back to a management number.",
        "It is honest about capability: no ICP is labelled Tier 1 before the product exists.",
        "The five-year view and gap register make the route to Tier 1 explicit."
      ],
      gaps: [
        { id: "AKA-ICP-G-01", priority: "P0", title: "Corporate portal is not built", detail: "Corporate travel is recorded as not activated at 0%. The entire ICP-01 segment (7.2% GMV, 3.5x growth) is currently unbuyable." },
        { id: "AKA-ICP-G-02", priority: "P0", title: "Partial payment and wallet are not live", detail: "The feature is planned but not delivered. It blocks conversion in ICP-02 and instalments in ICP-03." },
        { id: "AKA-ICP-G-03", priority: "P0", title: "Brand recall is near zero", detail: "No ATL or digital brand launch has run. CAC stays high and the 55%-of-GMV leisure ICP depends on it." },
        { id: "AKA-ICP-G-04", priority: "P0", title: "No ICP or lead-source tagging", detail: "There is no ICP field in booking or CRM. The revenue split remains an estimate and every ICP target is unmeasurable." },
        { id: "AKA-ICP-G-05", priority: "P1", title: "No loyalty or repeat programme", detail: "There is no repeat base; loyalty design is a FY28 initiative." },
        { id: "AKA-ICP-G-06", priority: "P1", title: "No agent profitability scorecard", detail: "Volume is tracked, but margin, ageing and bad debt by agent are not. BDT 102.1 Cr of GMV is served without knowing which partners make money." },
        { id: "AKA-ICP-G-07", priority: "P1", title: "Holiday and visa portfolio is thin", detail: "Packages are in early design and visa services are minimal, putting the non-ticket mix target at risk." },
        { id: "AKA-ICP-G-08", priority: "P1", title: "No cost-to-serve or contribution by ICP", detail: "Only GMV and gross commission are known; margin floors and tiering rest on judgement." }
      ],
      missing: [
        "Corporate account count and annual spend",
        "Pilgrim volume target",
        "Cost-to-serve and contribution by ICP",
        "Per-initiative budgets",
        "Sales Head review and SBU Head endorsement",
        "A Tier 1 ICP - none qualifies today"
      ],
      evidence: [
        "Approved AASL 5-Year Strategic Plan, 19 Aug 2026",
        "Approved FY27 budget",
        "Launch gap analysis",
        "Section 3.2 revenue reconciliation"
      ],
      nextActions: [
        "Approve the five-ICP structure and focus order ICP-02, ICP-01, ICP-03.",
        "Ship the corporate portal and partial payment in FY27.",
        "Mandate ICP and source tagging in booking and CRM."
      ]
    },

    {
      id: "nextjobz",
      code: "NJZ",
      name: "Nextjobz",
      legalName: "Nextjobz Limited",
      sector: "IT & Services",
      brands: "Nextjobz; Next Resource; Nextjobz Learning Lab",
      custodian: "Ashhab Chowdhury, Management Trainee Officer",
      head: "Shoeb Hasan, Chief Business Officer",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Draft",
      period: "FY2026-27",
      sourceDoc: "Nextjobz_ICP_Submission_v1.0.docx",
      sourceUrl: "https://docs.google.com/document/d/1KNdEdkdR26AwyvjdJc8w29MgG0Y1pSxdP3qdgBfH_hk/edit?usp=sharing",
      revenueBasis: "ARR target; proposed ICP split",
      revenueActual: "[Evidence required] - last-FY revenue by ICP unavailable",
      revenueTarget: "BDT 5.00 Cr (FY27 ARR, Proposed split)",
      revenueNote: "Split: headhunting and staffing BDT 4.00 Cr, Learning Lab BDT 0.60 Cr, job posting BDT 0.40 Cr. Unit prices and shares are Proposed.",
      dimensions: {
        ownership: { s: 1, note: "Custodian, CBO and document owner named; version and date present." },
        register: { s: 1, note: "Four ICPs, two B2B and two B2C, coded and mutually exclusive." },
        depth: { s: 1, note: "Full cards with demographics, firmographics, needs and buying roles." },
        sizing: { s: 0.5, note: "SAM/SOM given from company figures; TAM and current revenue share are missing." },
        revenue: { s: 1, note: "BDT 5.00 Cr split across four ICPs and product lines." },
        economics: { s: 0.5, note: "Revenue and offer cost by ICP; gross margin and cost-to-serve are missing." },
        evidence: { s: 0.5, note: "Platform database and Metabase evidence is strong, but many commercial fields are [Evidence required]." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored; four tiers assigned." },
        execution: { s: 0.5, note: "Six gaps with owners; action budgets are [Evidence required]." },
        validation: { s: 0.5, note: "Checklist mostly complete; Sales Head review and SBU endorsement pending." }
      },
      icps: [
        {
          code: "NJZ-ICP-01",
          name: "Farzana - Head of Talent Acquisition, Large Corporate or MNC",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend",
          segment: "312 accounts with 200+ staff; Top-226 list",
          revenue: "BDT 4.44 Cr",
          share: "88.8%",
          growth: "Largest revenue pool",
          hero: "Headhunting; Job post Priority Plus",
          offer: "90-day replacement guarantee; free payroll set-up; bundles",
          evidence: "Strong"
        },
        {
          code: "NJZ-ICP-02",
          name: "Imran - Owner or HR Manager, SME Employer",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "781 confirmed under 200 staff; 2,817 unsized accounts",
          revenue: "BDT 0.41 Cr",
          share: "8.2%",
          growth: "Self-serve growth",
          hero: "Job post Priority Plus; assisted posting",
          offer: "First Hire Pack; 3% off bundles of 3+ posts",
          evidence: "Partial"
        },
        {
          code: "NJZ-ICP-03",
          name: "Tahmid - Fresh Graduate (21-25)",
          type: "B2C",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently",
          segment: "SAM 1.1M; SOM 150K",
          revenue: "BDT 0.10 Cr",
          share: "2.0%",
          growth: "Supply engine; free core",
          hero: "Learning Lab public course",
          offer: "10% off the first course",
          evidence: "Partial"
        },
        {
          code: "NJZ-ICP-04",
          name: "Rafiq - Early-Career Professional (1-6 years)",
          type: "B2C",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently",
          segment: "SAM 3.0M; SOM 500K",
          revenue: "BDT 0.05 Cr",
          share: "1.0%",
          growth: "Supply engine; free core",
          hero: "Learning Lab public course",
          offer: "10% off the first course",
          evidence: "Partial"
        }
      ],
      strengths: [
        "The ICP split sums exactly to the BDT 5.00 Cr ARR target.",
        "Platform database evidence is used to size the employer base and expose data gaps.",
        "The document separates revenue generation from supply-building jobseeker ICPs."
      ],
      gaps: [
        { id: "NJZ-ICP-G-01", priority: "P0", title: "No ICP P&L or cost-to-serve", detail: "Revenue only; no cost-to-serve or offer cost by ICP. Contribution is unquantified." },
        { id: "NJZ-ICP-G-02", priority: "P0", title: "Employer payments are not linked to job posts", detail: "Payments are collected offline; the platform cannot see employer revenue. Online payment and receipts are a P0 build." },
        { id: "NJZ-ICP-G-03", priority: "P1", title: "Hires are not recorded in the ATS", detail: "The hired history is empty and the ATS is used for shortlisting only, so hiring outcomes cannot be shown to employers." },
        { id: "NJZ-ICP-G-04", priority: "P1", title: "No survey, attitude or NPS data", detail: "Attitude scores are estimates. No employer or jobseeker survey has been run." },
        { id: "NJZ-ICP-G-05", priority: "P1", title: "Company size missing for 2,817 accounts", detail: "Size is not mandatory at signup, weakening ICP-01 and ICP-02 matching." },
        { id: "NJZ-ICP-G-06", priority: "P0", title: "Staffing and payroll product is not live", detail: "BDT 1.80 Cr of the target depends on a product with no scope, price, payroll partner or legal set-up." }
      ],
      missing: [
        "Last-FY revenue and margin by ICP",
        "Cost-to-serve by ICP",
        "Live staffing and payroll product",
        "Per-initiative budgets",
        "Sales Head review and SBU Head endorsement",
        "TAM"
      ],
      evidence: [
        "Platform database audit, Sep 2026",
        "Metabase extract, 3 Sep 2026",
        "Management plan, Nov 2026",
        "FY27 ARR target"
      ],
      nextActions: [
        "Approve the four ICPs and the BDT 5.00 Cr Proposed split.",
        "Ship online payment/receipts and sign three staffing pilot contracts.",
        "Build the ICP P&L by March 2027."
      ]
    },

    {
      id: "orca",
      code: "ORCA",
      name: "ORCA",
      legalName: "Akij Consumer Electronics Ltd (ACEL)",
      sector: "Retail",
      brands: "ORCA - multi-brand consumer electronics retail",
      custodian: "Mobassher Hasan",
      head: "Md. Abu Tariq Zia Chowdhury, CBO",
      submissionDate: "29 Nov 2026",
      version: "v2.0",
      docStatus: "Draft for review",
      period: "FY2026-27",
      sourceDoc: "ORCA_AKIJ_Resource_ICP_v3.docx",
      sourceUrl: "https://docs.google.com/document/d/1P75uRa0ch5StNGFAhjMG4asUGtf2qx90/edit?usp=sharing",
      revenueBasis: "Showroom sales / retail value; FY27 approved target vs Updated IS",
      revenueActual: "Tk 10.70 Cr DDM 2025 retail value (last full year)",
      revenueTarget: "Tk 107.12 Cr approved FY27 target (conflicts with Tk 46.48 Cr + 3.50 Cr Updated IS)",
      revenueNote: "The target conflict must be reconciled by Finance before the ICP allocation can be treated as a plan. The FY27 ICP split is illustrative and follows the 2025 mix.",
      dimensions: {
        ownership: { s: 1, note: "Custodian, CBO, marketing reviewer, version and date named." },
        register: { s: 1, note: "Four coded ICPs, three B2C and one B2B; a cohort rule makes them exclusive." },
        depth: { s: 1, note: "Full cards with identity, demographics, needs and buying roles." },
        sizing: { s: 0.5, note: "Segment sizes come from DDM invoices; no TAM/SAM/SOM or primary research." },
        revenue: { s: 0.5, note: "Illustrative split; the FY27 target conflict is unresolved." },
        economics: { s: 0.5, note: "Revenue and discount cost shown; contribution and cost-to-serve are missing." },
        evidence: { s: 1, note: "ERP, DDM invoices, Updated IS and source dates are cited." },
        prioritisation: { s: 0.5, note: "Partial scores; weighted totals and final tiers are pending." },
        execution: { s: 0.5, note: "Seven gaps with owners; budgets and named individuals are pending." },
        validation: { s: 0, note: "Checklist is partial, no margin floor is set and no sign-off is complete." }
      },
      icps: [
        {
          code: "ORCA-ICP-01",
          name: "The Upgrading Dhaka Household",
          type: "B2C",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend (volume)",
          segment: "744 customers (45%); invoices Tk 15K-100K",
          revenue: "Tk 3.58 Cr (2025) / 35.8 Cr illustrative FY27",
          share: "34.5%",
          growth: "+13% Jan-Aug 2026",
          hero: "Haier AC HSU-19; Haier TV H43P7UX; WM HWM90-316ES6",
          offer: "Regular discount avg 16.7%; bank EMI; free delivery/installation",
          evidence: "Strong"
        },
        {
          code: "ORCA-ICP-02",
          name: "The Premium Home Upgrader",
          type: "B2C",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend (value)",
          segment: "272 customers (16%); invoices above Tk 100K",
          revenue: "Tk 5.04 Cr (2025) / 50.4 Cr illustrative FY27",
          share: "48.5%",
          growth: "+45% Jan-Aug 2026",
          hero: "LG OLED77C5PSA; Hitachi 641L side-by-side",
          offer: "Premium bundle; EMI up to 36 months; exchange",
          evidence: "Strong"
        },
        {
          code: "ORCA-ICP-03",
          name: "The Repeat / Replacement Household",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability",
          segment: "171 customers; ~14,909 replacement-due in proxy database",
          revenue: "Tk 1.45 Cr (2025) / 14.6 Cr illustrative FY27",
          share: "14.0%",
          growth: "+33% Jan-Aug 2026",
          hero: "Replacement of prior category; Haier chest freezer",
          offer: "Repeat min. 5% + value-added services",
          evidence: "Partial"
        },
        {
          code: "ORCA-ICP-04",
          name: "The Corporate / Institutional Buyer",
          type: "B2B",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently",
          segment: "10 active accounts (31 over 2023-26)",
          revenue: "Tk 0.32 Cr (2025) / 3.2 Cr illustrative FY27",
          share: "3.0%",
          growth: "-34% Jan-Aug 2026",
          hero: "Haier HSU-48 ceiling AC; ES30H water heater",
          offer: "Bulk and employee purchase; credit terms",
          evidence: "Partial"
        }
      ],
      strengths: [
        "The cohort rule makes the four ICPs mutually exclusive and covers 97% of 2025 DDM value.",
        "Hero products carry SKU-level average realised prices from ERP.",
        "The evidence register links every major claim to a source and period."
      ],
      gaps: [
        { id: "ORCA-ICP-G-01", priority: "P0", title: "No Customer 360", detail: "A unique customer identity across ERP, POS, CRM and warranty is not evidenced. Repeat rate and segment overlap cannot be managed." },
        { id: "ORCA-ICP-G-02", priority: "P0", title: "No contribution after cost-to-serve", detail: "No ICP or SKU contribution is supplied, so the most profitable segments and offer ROI cannot be confirmed." },
        { id: "ORCA-ICP-G-03", priority: "P1", title: "No offer ROI or margin floor", detail: "Offer cost, incremental gross margin and ROI are not tracked; discount-led revenue is a live risk." },
        { id: "ORCA-ICP-G-04", priority: "P1", title: "EMI share and conversion are not tracked", detail: "The funnel and payment mix are incomplete per source ICP." },
        { id: "ORCA-ICP-G-05", priority: "P1", title: "Warranty and CRM lifecycle are unquantified", detail: "Warranty app and CRM adoption are not measured, so the retention plan may not be executable at scale." },
        { id: "ORCA-ICP-G-06", priority: "P1", title: "No demographic or psychographic research", detail: "Persona assumptions may be mistaken for measured facts." },
        { id: "ORCA-ICP-G-07", priority: "P1", title: "No service SLAs", detail: "Delivery, installation and service-response standards are not evidenced, weakening the service-led promise." }
      ],
      missing: [
        "One confirmed FY27 revenue target",
        "Cost-to-serve and contribution by ICP",
        "Final weighted scores and approved tiers",
        "Margin floor",
        "Named owners and dates for every action",
        "Sales Head review and SBU endorsement"
      ],
      evidence: [
        "DDM invoices, 2023-2026",
        "ERP SKU report, Feb-Oct 2026",
        "Updated IS, 9 Nov 2026",
        "Approved budget, 29 Oct 2026"
      ],
      nextActions: [
        "Reconcile the Tk 107.12 Cr target with the Updated IS before the IBP.",
        "Close Customer 360 and profitability gaps (P0).",
        "Set a margin floor and service SLAs before the Ramadan peak."
      ]
    },

    {
      id: "mediquip",
      code: "MDQ",
      name: "Mediquip",
      legalName: "AKIJ Mediquip Ltd",
      sector: "Healthcare",
      brands: "AKIJ Mediquip - 10 product lines, 27 SKUs in ABP Phase I",
      custodian: "Md Kamal Hossain, Head of Marketing",
      head: "CBDO",
      submissionDate: "[DD/MM/YYYY - not entered]",
      version: "v1.1",
      docStatus: "Draft",
      period: "FY2026-27 (Aug 2026-Jun 2027, per ABP)",
      sourceDoc: "Mediquip ICP Profile _updated.docx",
      sourceUrl: "https://docs.google.com/document/d/1i1XpX_ob2Fha60JSMypZR0D8WYw1XcGXd563mG-zBHE/edit?usp=sharing",
      revenueBasis: "ABP revenue incl. 15% VAT; profit-centre split",
      revenueActual: "Not stated",
      revenueTarget: "BDT 58.66 Cr incl. VAT (BDT 51.01 Cr net), Aug 2026-Jun 2027",
      revenueNote: "ICP split 36.96 + 20.53 + 0.00 = 57.49 Cr (98.0%). The Dealer channel (BDT 1.17 Cr) is not an ICP.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and reviewer roles named; submission date and document owner are placeholders." },
        register: { s: 1, note: "Three B2B ICPs aligned to ABP profit centres; 98% revenue coverage." },
        depth: { s: 1, note: "Full cards with firmographics, DMU, needs and buying roles." },
        sizing: { s: 0, note: "No TAM/SAM/SOM and no account or outlet counts." },
        revenue: { s: 1, note: "BDT 58.66 Cr ABP reconciles to ICP totals plus the dealer channel." },
        economics: { s: 0.5, note: "Gross margin and allocated marketing shown; cost-to-serve and offer ROI are missing." },
        evidence: { s: 0.5, note: "ABP is cited, but customer-level data is absent and the workbook has material errors." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored; tiers proposed." },
        execution: { s: 0.5, note: "Eight gaps with owners; initiative budgets are [Evidence required]." },
        validation: { s: 0, note: "Checklist has multiple No/Partly answers and no sign-off." }
      },
      icps: [
        {
          code: "MED-ICP-01",
          name: "Dr. Karim - Hospital / Diagnostic Group CEO",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend (Proposed)",
          segment: "[Evidence required] accounts",
          revenue: "BDT 36.96 Cr",
          share: "63.0%",
          growth: "Largest channel; 14.2% contribution before admin",
          hero: "Surgical gloves (14.36 Cr); examination gloves (11.77 Cr); surgical tape (8.70 Cr)",
          offer: "Pack-size and volume pricing; supply agreement (Proposed)",
          evidence: "Partial"
        },
        {
          code: "MED-ICP-02",
          name: "Mr. Habib - Chemist Shop Owner",
          type: "B2B trade",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently (Proposed)",
          segment: "[Evidence required] outlets",
          revenue: "BDT 20.53 Cr",
          share: "35.0%",
          growth: "9.9% contribution before admin",
          hero: "Examination gloves; thermometer; BP machine; pregnancy test kit",
          offer: "Trade margin; MPO call-based offers (Proposed)",
          evidence: "Partial"
        },
        {
          code: "MED-ICP-03",
          name: "Dr. Rahman - Hospital Director & Tender Committee",
          type: "B2B (B2G)",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability (Proposed)",
          segment: "[Evidence required]",
          revenue: "BDT 0.00 Cr",
          share: "0%",
          growth: "Deferred; no FY27 revenue",
          hero: "None planned in FY26-27",
          offer: "None in FY26-27",
          evidence: "Limited"
        }
      ],
      strengths: [
        "ICP revenue ties to the ABP profit centres and covers 98% of planned revenue.",
        "Hero products are named at SKU, pack and transfer-price level.",
        "The gap register is candid about ABP data errors and their commercial impact."
      ],
      gaps: [
        { id: "MED-ICP-G-01", priority: "P0", title: "No cost-to-serve by ICP or account", detail: "The ABP uses fixed-percentage overhead allocation, so cost-to-serve per account is unknown." },
        { id: "MED-ICP-G-02", priority: "P0", title: "Corporate and Chemist are not defined", detail: "The ABP names channels but not accounts or outlets. Segment sizes and coverage cannot be verified." },
        { id: "MED-ICP-G-03", priority: "P2", title: "No buyer research", detail: "Institutional and chemist decision styles are not researched." },
        { id: "MED-ICP-G-04", priority: "P1", title: "No SKU-by-channel plan", detail: "The ABP has 27 SKUs but no channel split; the equipment portfolio is outside ABP Phase I." },
        { id: "MED-ICP-G-05", priority: "P1", title: "No offer, tender or credit governance", detail: "There is no offer scheme, tender price floor or credit rule in the ABP." },
        { id: "MED-ICP-G-06", priority: "P1", title: "No service or delivery KPIs", detail: "Depots and 15 logistics staff exist, but service performance is not tied to ICPs." },
        { id: "MED-ICP-G-07", priority: "P1", title: "No market sizing", detail: "TAM/SAM/SOM and segment counts are absent." },
        { id: "MED-ICP-G-08", priority: "P0", title: "ABP workbook has material errors", detail: "Transfer price exceeds MRP, per-pack COGS is inconsistent, and working-capital and finance-cost sheets show #ERROR/#REF!. Line margins are unreliable." }
      ],
      missing: [
        "Submission date and accountable SBU owner",
        "TAM/SAM/SOM and account/outlet counts",
        "Customer-level sales and receivables",
        "Cost-to-serve and offer ROI",
        "A corrected ABP workbook",
        "Sales Head review and SBU Head endorsement"
      ],
      evidence: [
        "Mediquip ABP 2026-27 workbook, 3 Jun 2026",
        "Mediquip ICP Profile (v1.0)",
        "27 SKUs across 10 product lines",
        "Profit-centre allocation sheets"
      ],
      nextActions: [
        "Fix the ABP data errors and confirm Corporate/Chemist definitions in Month 1.",
        "Tag accounts and build the ICP contribution report.",
        "Decide the Phase II equipment and service business case by Month 6."
      ]
    },

    {
      id: "bpl",
      code: "BPL",
      name: "BPL",
      legalName: "Akij Blue Pill Limited",
      sector: "IT & Services",
      brands: "Akij Blue Pill (BPL); BLUPI - Digital Transformation Buddy",
      custodian: "Jannatul Nayeem, Graphic Designer",
      head: "Shikdar Maruf Yazdani (HOB)",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Under Review",
      period: "FY2026-27",
      sourceDoc: "Akij Blue Pill Limited (BPL) - ICP Profile.docx",
      sourceUrl: "https://docs.google.com/document/d/1aRtilo1M21Sfz1PJCekcK1GPr9RA6FEvSynZK4ANOGQ/edit?usp=sharing",
      revenueBasis: "Not provided - SBU FY27 target and ICP allocation missing",
      revenueActual: "[Evidence required]",
      revenueTarget: "[Evidence required]",
      revenueNote: "All revenue, offer cost and margin fields are marked [Evidence required]. The ICP set cannot be tied to the BPL annual target.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and HOB named; no SBU Head endorsement or accountable document owner." },
        register: { s: 1, note: "Three B2B ICPs by industry, coded and mutually exclusive." },
        depth: { s: 1, note: "Profile cards are qualitatively complete with firmographics and DMU." },
        sizing: { s: 0, note: "No segment size, TAM/SAM/SOM or revenue coverage." },
        revenue: { s: 0, note: "No FY27 target or revenue allocation by ICP." },
        economics: { s: 0, note: "No customer economics, offer cost or margin." },
        evidence: { s: 0.5, note: "Verification statuses are assigned, but most evidence is missing." },
        prioritisation: { s: 1, note: "Gates, attractiveness and fit scored; three tiers proposed." },
        execution: { s: 0.5, note: "Six gaps and six initiatives, but budgets and named owners are missing." },
        validation: { s: 0, note: "Checklist has nine No items; Sales Head review and SBU endorsement pending." }
      },
      icps: [
        {
          code: "BPL-ICP-01",
          name: "Karim - IT Head, Manufacturing & FMCG Enterprise",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend (Proposed)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Tier 1 focus",
          hero: "Enterprise networking; network security",
          offer: "Free network and security health check (Proposed)",
          evidence: "Limited"
        },
        {
          code: "BPL-ICP-02",
          name: "Nusrat - Head of IT Security, Bank / FI / Telecom",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability (Proposed)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Build credentials",
          hero: "Network security; threat protection; data center",
          offer: "Assessment credit against protection project (Proposed)",
          evidence: "Limited"
        },
        {
          code: "BPL-ICP-03",
          name: "Rahman - Procurement Officer, Public / Healthcare / Education",
          type: "B2B",
          tier: 3,
          tierLabel: "Tier 3 - Serve Efficiently (Proposed)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Serve efficiently",
          hero: "Enterprise PCs and laptops; UPS",
          offer: "Volume tier pricing + extended warranty (Proposed)",
          evidence: "Limited"
        }
      ],
      strengths: [
        "The three ICPs are cleanly separated by industry and cover all eight BPL segments.",
        "The qualitative profile cards and DMU maps are usable for sales conversations.",
        "The gap register correctly prioritises customer master data and classification."
      ],
      gaps: [
        { id: "BPL-ICP-G-01", priority: "P0", title: "No unique customer ID", detail: "A customer database exists, but a unique ID across ERP, CRM and the database is not evidenced." },
        { id: "BPL-ICP-G-02", priority: "P0", title: "Classification and opportunity score are not live", detail: "The framework is defined in a plan; system use and a monthly heatmap are not evidenced." },
        { id: "BPL-ICP-G-03", priority: "P1", title: "No contribution by ICP", detail: "There is no cost-to-serve view, so ICP profitability is unquantified." },
        { id: "BPL-ICP-G-04", priority: "P1", title: "Personas are not validated", detail: "Hypotheses come from planning documents only; no primary buyer research has been done." },
        { id: "BPL-ICP-G-05", priority: "P1", title: "No offer governance or margin floor", detail: "Offer cost, ROI and a margin floor are not set, so discounting is uncontrolled." },
        { id: "BPL-ICP-G-06", priority: "P1", title: "No monthly KPI reporting", detail: "The KPI set is defined, but the Control Tower reporting process is not evidenced." }
      ],
      missing: [
        "FY27 revenue target and ICP allocation",
        "Segment sizes and 80% revenue coverage",
        "Customer counts, spend and margin",
        "Offer costs, ROI and margin floor",
        "Primary buyer research",
        "Signed approvals and SBU Head endorsement"
      ],
      evidence: [
        "BPL Customer Classification & Heatmap",
        "BPL KPI set (+20% / 15%+ / 30% / 3 districts)",
        "BPL planning documents (qualitative)"
      ],
      nextActions: [
        "Provide the FY27 target and revenue split - mandatory before re-review.",
        "Close the P0 customer master and classification gaps.",
        "Set the margin floor and offer governance with Finance."
      ]
    },

    {
      id: "mediplex",
      code: "MPLX",
      name: "Mediplex",
      legalName: "Akij Mediplex Limited",
      sector: "Healthcare",
      brands: "AKIJ Mediplex - diagnostics and specialist care",
      custodian: "Abhijit Das, Deputy Manager, Marketing",
      head: "To be confirmed by SBU",
      submissionDate: "26 Nov 2026",
      version: "v1.0",
      docStatus: "Public-source baseline; internal validation pending",
      period: "FY2026-27",
      sourceDoc: "AKIJ_Mediplex_ICP_Final_FY2026-27.docx",
      sourceUrl: "https://docs.google.com/document/d/1W2XTMYrX014Df4gmMN2u1P8fCX4wV8WRcLmpyflHhFQ/edit?usp=sharing",
      revenueBasis: "Not populated - no internal revenue or patient data",
      revenueActual: "Not disclosed",
      revenueTarget: "Not set until baseline",
      revenueNote: "Public-source baseline only. No revenue, margin or patient counts are fabricated; all commercial validation is pending.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian named; SBU head and all approvers are to be confirmed." },
        register: { s: 1, note: "Three ICPs, two B2C and one B2B, clearly separated and coded." },
        depth: { s: 1, note: "Detailed demographic, psychographic and behavioural hypotheses." },
        sizing: { s: 0, note: "No TAM/SAM/SOM, catchment estimate or patient counts." },
        revenue: { s: 0, note: "No revenue allocation or FY27 target." },
        economics: { s: 0, note: "No revenue, contribution or cost-to-serve." },
        evidence: { s: 1, note: "Public sources are dated and limitations are stated; traceability is strong." },
        prioritisation: { s: 0, note: "Fit and attractiveness scoring is deliberately pending." },
        execution: { s: 0.5, note: "Gap register and KPI framework exist; owners and budgets do not." },
        validation: { s: 0.5, note: "Checklist and approval conditions are documented; no sign-off." }
      },
      icps: [
        {
          code: "MPLX-ICP-01",
          name: "Proactive Household Health Planner",
          type: "B2C",
          tier: 1,
          tierLabel: "Tier 1 - provisional, validate",
          segment: "Not publicly available",
          revenue: "Not disclosed",
          share: "Not disclosed",
          growth: "Validate after baseline",
          hero: "Routine pathology; health checks; imaging; home collection",
          offer: "Transparent tariff; home collection; digital reports",
          evidence: "Limited"
        },
        {
          code: "MPLX-ICP-02",
          name: "Clinician-Referred Diagnostic Patient",
          type: "B2C / B2B2C",
          tier: 1,
          tierLabel: "Tier 1 - provisional, validate",
          segment: "Not publicly available",
          revenue: "Not disclosed",
          share: "Not disclosed",
          growth: "Validate after baseline",
          hero: "Laboratory medicine; radiology; specialist consultation",
          offer: "Referral pathways; report reliability; follow-up",
          evidence: "Limited"
        },
        {
          code: "MPLX-ICP-03",
          name: "Institutional / Corporate Health Buyer",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - provisional, build",
          segment: "Not publicly available",
          revenue: "Not disclosed",
          share: "Not disclosed",
          growth: "Build capability",
          hero: "Corporate screening; occupational health; on-site collection",
          offer: "SLA; account management; consented reporting",
          evidence: "Limited"
        }
      ],
      strengths: [
        "The strongest public-source trail in the portfolio, with dated sources and explicit limitations.",
        "Clinical safety, consent and non-discrimination are treated as hard constraints.",
        "It refuses to invent revenue or patient numbers, which makes the gaps honest."
      ],
      gaps: [
        { id: "MPLX-G1", priority: "P0", title: "No patient or account identity master", detail: "HIS, LIS, CRM and finance identifiers have not been audited or deduplicated." },
        { id: "MPLX-G2", priority: "P0", title: "No Customer 360", detail: "Patient, appointment, service, report, complaint and finance views are not connected." },
        { id: "MPLX-G3", priority: "P1", title: "No market or psychographic research", detail: "Segmentation is conceptual; no patient, clinician or corporate buyer research has been run." },
        { id: "MPLX-G4", priority: "P1", title: "Service-to-ICP mapping is partial", detail: "The public service directory exists, but active test, modality and consultation codes are not mapped to ICPs, branches and capacity." },
        { id: "MPLX-G5", priority: "P1", title: "Pricing and offer governance not evidenced", detail: "A public tariff exists, but internal approval controls, discount rules and offer ROI are not evidenced." },
        { id: "MPLX-G6", priority: "P0", title: "No customer profitability", detail: "Service-line and ICP contribution after cost-to-serve and credit cost is not available." }
      ],
      missing: [
        "Accountable SBU owner and approvers",
        "Internal HIS/LIS/ERP/CRM data access",
        "Revenue, patient counts and market sizing",
        "Fit and attractiveness scores",
        "Cost-to-serve and margin",
        "Clinical and Finance validation"
      ],
      evidence: [
        "Official AKIJ Mediplex website, accessed 26 Nov 2026",
        "Published online test tariff, accessed 26 Nov 2026",
        "World Bank / WHO public health expenditure data",
        "Public laboratory and radiology service pages"
      ],
      nextActions: [
        "Nominate an SBU owner and a cross-functional ICP working group.",
        "Authorise de-identified data access and the 90-day research programme.",
        "Do not approve revenue or margin targets until baseline and cost-to-serve are reconciled."
      ]
    },

    {
      id: "readymix",
      code: "RMC",
      name: "Readymix",
      legalName: "Akij Ready Mix Concrete (ARMCL)",
      sector: "Building Solutions",
      brands: "Akij Ready Mix",
      custodian: "Md Nasim Uddin",
      head: "Md. Anisur Rahman",
      submissionDate: "29 Nov 2026",
      version: "v2.0",
      docStatus: "Draft - for Sales, Marketing and Finance validation",
      period: "FY2026-27 to FY2031",
      sourceDoc: "AKIJ_Readymix_ICP.docx",
      sourceUrl: "https://docs.google.com/document/d/1bXGihFsBP399HlkJ9AaO2ZFoxRNZz_Cz/edit?usp=sharing",
      revenueBasis: "Not provided - no approved FY27 target",
      revenueActual: "[Evidence required]",
      revenueTarget: "[Evidence required]",
      revenueNote: "No approved FY26/27 target or customer-level revenue allocation. The separate Akij Cement December 2026 plan must not be substituted.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and SBU head named; document owner is TBC and sign-off is blank." },
        register: { s: 1, note: "Five commercial ICPs plus one enabling audience, coded and tiered." },
        depth: { s: 0.5, note: "Cards exist, but key fields remain template placeholders in cards 1-3." },
        sizing: { s: 0, note: "No segment sizes or TAM/SAM/SOM." },
        revenue: { s: 0, note: "No FY27 target or revenue allocation by ICP." },
        economics: { s: 0, note: "No customer economics, offer cost or margin." },
        evidence: { s: 0.5, note: "Some sources are cited; most commercial fields are [Evidence required]." },
        prioritisation: { s: 0, note: "Gates, attractiveness and fit tables are blank." },
        execution: { s: 0.5, note: "Gap register is partial; the action plan is blank." },
        validation: { s: 0, note: "The quality checklist is entirely blank." }
      },
      icps: [
        {
          code: "RMC-ICP-01",
          name: "Engineer / Consultant",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Proposed",
          segment: "Not sized",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Proposed focus",
          hero: "M21 (3,000 PSI) RMC",
          offer: "Technical consultation and site support",
          evidence: "Limited"
        },
        {
          code: "RMC-ICP-02",
          name: "Contractor",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Proposed",
          segment: "Not sized",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Proposed focus",
          hero: "M21 RMC; project/site supply",
          offer: "Contractor referral / verified-order incentive",
          evidence: "Limited"
        },
        {
          code: "RMC-ICP-03",
          name: "Individual Home Builder (IHB)",
          type: "B2C / B2B2C",
          tier: 1,
          tierLabel: "Tier 1 - Proposed",
          segment: "Not sized",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Proposed focus",
          hero: "M21 RMC",
          offer: "First-project homeowner offer",
          evidence: "Limited"
        },
        {
          code: "RMC-ICP-04",
          name: "Small Developer",
          type: "B2B",
          tier: 2,
          tierLabel: "Tier 2 - Proposed",
          segment: "Not sized",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Proposed",
          hero: "M21 RMC; bulk/project supply",
          offer: "Small-developer volume terms",
          evidence: "Limited"
        },
        {
          code: "RMC-ICP-05",
          name: "Mason / Site Supervisor",
          type: "B2B influencer",
          tier: 2,
          tierLabel: "Tier 2 - Proposed",
          segment: "Not sized",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "Proposed",
          hero: "M21 RMC; practical site support",
          offer: "Mason training and referral activation",
          evidence: "Limited"
        },
        {
          code: "RMC-ICP-06",
          name: "Community / Local Market",
          type: "Enabler",
          tier: 0,
          tierLabel: "Enabler - not scored",
          segment: "Not sized",
          revenue: "N/A - not a paying ICP",
          share: "N/A",
          growth: "Awareness and referral",
          hero: "M21 RMC awareness",
          offer: "Community activation",
          evidence: "Limited"
        }
      ],
      strengths: [
        "The taxonomy separates commercial buyers from the community audience that enables demand.",
        "The strategic narrative (M21 launch, demand hubs, credit and logistics risks) is clear.",
        "The SBU knows what it does not know: the gaps are explicit rather than disguised."
      ],
      gaps: [
        { id: "RMC-G1", priority: "P0", title: "No approved FY27 target or revenue allocation", detail: "The SBU target is [Evidence required]; no customer-level revenue is allocated to the five ICPs." },
        { id: "RMC-G2", priority: "P0", title: "No ICP-level contribution or cost-to-serve", detail: "Only revenue by customer is available. Offer cost, margin and ROI are not calculable." },
        { id: "RMC-G3", priority: "P1", title: "No segment sizing or market data", detail: "All five commercial ICPs are marked [Not sized]." },
        { id: "RMC-G4", priority: "P1", title: "Scoring and tiering are incomplete", detail: "Gates, attractiveness and fit tables are blank; tiers are proposed without scores." },
        { id: "RMC-G5", priority: "P1", title: "Action plan, owners, budgets and KPIs are blank", detail: "The gap register has one row; the 12-month plan and 90-day plan are empty." },
        { id: "RMC-G6", priority: "P0", title: "Quality checklist and sign-off are blank", detail: "No checklist item is answered and no approver has signed." }
      ],
      missing: [
        "Approved FY27 target and ICP allocation",
        "Segment sizes and customer counts",
        "Completed profile cards 1-3",
        "Attractiveness and fit scoring",
        "Gap owners, action plan, budgets and KPIs",
        "Completed quality checklist and sign-off"
      ],
      evidence: [
        "RMC Sales Expansion Strategy presentation, 2026",
        "Competitor benchmark and demand hubs",
        "Product mix, SWOT and overdue-reduction plan"
      ],
      nextActions: [
        "Return to the SBU: complete scoring, revenue allocation and the action plan.",
        "Confirm the ICP taxonomy and Tier 1 focus.",
        "Mandate a customer-level revenue, margin and cost-to-serve view."
      ]
    },
    {
      id: "essential",
      code: "AEL",
      name: "Akij Essential",
      legalName: "Akij Essential (AEL) — food commodity SBU of AKIJ Resource",
      sector: "Food & FMCG",
      brands: "Akij Essential — atta, maida, suji, rice, mustard oil, salt, lentil, spice, tea, shemai, puffed rice",
      custodian: "Farisa Ruman Dana (Brand Custodian)",
      head: "COO (SBU Head)",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Draft for review — 16/18 quality checks met",
      period: "FY2026-27",
      sourceDoc: "Akij Essential ICP.docx",
      sourceUrl: "https://docs.google.com/document/d/19c4qRbxkl81c6ffmPUCrnE8tfgI4ODt6wEmozYPqAGw/edit?usp=sharing",
      revenueBasis: "Secondary sales (Jan–May 2026 actual, annualised)",
      revenueActual: "BDT 112.79 Cr secondary (Jan–May 2026)",
      revenueTarget: "BDT 300.0 Cr (Est., FY27)",
      revenueNote: "Annualised run-rate BDT 270.7 Cr + 10.8% growth; SBU to confirm against the approved business plan. Institutional and export ICPs are covered within this submission.",
      dimensions: {
        ownership: { s: 1, note: "Custodian named and signed, version history v0.9→v1.0, date and status; reviewers and approvers still to sign." },
        register: { s: 1, note: "Six ICPs (2 B2C, 2 channel B2B, 2 demand B2B), coded AEL-ICP-01..06; channel ICPs excluded to prevent double count." },
        depth: { s: 1, note: "Full 19-subsection cards with demographics, psychographics, behaviour, needs and decision journey." },
        sizing: { s: 0.5, note: "SOM = 270.7 Cr actual / 300 Cr target; TAM/SAM deliberately left [Evidence required] rather than estimated." },
        revenue: { s: 1, note: "BDT 300 Cr split 46/36/10/8 across revenue ICPs; product × ICP matrix reconciles to the total." },
        economics: { s: 0.5, note: "Offer ROI and a 16% (Est.) margin shown; cost-to-serve and profitability by ICP are P0 gaps." },
        evidence: { s: 1, note: "Heatmap (142,139 outlets, 349 distributors, 58,622 transactions), dated sources and a traceability matrix." },
        prioritisation: { s: 1, note: "Mandatory gates, Fit and Attractiveness scored separately, anti-ICP defined." },
        execution: { s: 1, note: "12 gaps and 12 initiatives with owners, dates, budgets and RACI; 90-day plan and governance cadence." },
        validation: { s: 0.5, note: "16 of 18 quality checks met; consumer research and cost-to-serve open; sign-off pending." }
      },
      icps: [
        { code: "AEL-ICP-01", name: "Shathi — the Custodian of the Family Table", type: "B2C", tier: 1, tierLabel: "Tier 1 - Invest & Defend", segment: "0.90M households (Est.)", revenue: "BDT 138.0 Cr", share: "46%", growth: "+15.9% (BDT 119.1 → 138.0 Cr)", hero: "Chinigura 1kg; Mustard Oil 1L; Atta 2kg; Spice 100g; Tea 400g", offer: "Recipe-led sampling + 3% festive trade offer", evidence: "Strong" },
        { code: "AEL-ICP-02", name: "Rahima — the Rural Kitchen Manager", type: "B2C", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "0.90M households (Est.)", revenue: "BDT 108.0 Cr", share: "36%", growth: "+7%", hero: "Atta 2kg; Mustard Oil 1L; Salt 1kg; Table Rice 5kg", offer: "Essential Corner atta + oil + salt bundle", evidence: "Strong" },
        { code: "AEL-ICP-03", name: "Rafiq Bhai — the Neighbourhood Grocer", type: "B2B (channel)", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "142,139 outlets", revenue: "Channel (influenced)", share: "—", growth: "Convert 10,000 passive outlets", hero: "Atta 2kg; Chinigura 1kg; Mustard Oil 1L", offer: "POS kit + visibility index + referral code", evidence: "Strong" },
        { code: "AEL-ICP-04", name: "Hasan Traders — the Growth Distributor", type: "B2B (channel)", tier: 1, tierLabel: "Tier 1 - Invest & Defend", segment: "349 active + 771 lapsed", revenue: "Channel (invoiced)", share: "—", growth: "Recover 63 passive + 34 at-risk", hero: "Full basket (flour, Chinigura, oil = 77% of route revenue)", offer: "Growth League + volume slab + recovery squad", evidence: "Strong" },
        { code: "AEL-ICP-05", name: "Chef Nusrat — the Institutional Buyer", type: "B2B", tier: 3, tierLabel: "Tier 3 - Serve Efficiently", segment: "16,800 accounts (Est.)", revenue: "BDT 30.0 Cr", share: "10%", growth: "+23%", hero: "Table Rice 25kg; Atta 50kg; Mustard Oil 5L", offer: "Volume slab + 30-day credit + menu tasting", evidence: "Moderate" },
        { code: "AEL-ICP-06", name: "Karim — the Diaspora & Export Buyer", type: "B2B", tier: 3, tierLabel: "Tier 3 - Serve Efficiently", segment: "60 buyers (Est.)", revenue: "BDT 24.0 Cr", share: "8%", growth: "+196% (from small base)", hero: "Chinigura; Premium Basmati; Spice", offer: "Agent commission + certification pack", evidence: "Moderate" }
      ],
      strengths: [
        "Revenue ICPs sum exactly to 100% of the BDT 300 Cr target; channel ICPs are explicitly excluded to prevent double counting.",
        "Rigorous evidence discipline — every estimate is labelled Est./Proposed/[Evidence required] and traced to one of six source files.",
        "12-gap register and 12-initiative plan with owners, dates, budgets and a full RACI."
      ],
      gaps: [
        { id: "AEL-G-P0-01", priority: "P0", title: "No consumer research — every B2C belief is a hypothesis", detail: "ICP-01 and ICP-02 are 82% of revenue and are scored on unmeasured beliefs; offers cannot be optimised." },
        { id: "AEL-G-P0-02", priority: "P0", title: "Single pack architecture serves six ICPs", detail: "No small trial pack for consumers or bulk pack for institutional/export; blocks trial and institutional sales." },
        { id: "AEL-G-P0-03", priority: "P0", title: "No cost-to-serve or offer-cost data", detail: "Profitability by ICP cannot be calculated; every margin figure is an estimate." },
        { id: "AEL-G-P0-04", priority: "P0", title: "212 of 349 distributors passive or at-risk", detail: "11 of 28 Diamond partners off-target; the route to market is the bottleneck." },
        { id: "AEL-G-P1-01", priority: "P1", title: "No SKU-level master data in the sales extract", detail: "Product fit is category-level only; SKU economics cannot be computed." },
        { id: "AEL-G-P1-02", priority: "P1", title: "No channel flag in the Lifting data", detail: "ICP revenue split is modelled, not reported from source data." },
        { id: "AEL-G-P1-03", priority: "P1", title: "No Customer 360 or unique customer identity", detail: "1,120 codes exist in history vs 349 active; 771 lapsed codes unresolved." }
      ],
      missing: [
        "Consumer research (no B2C survey) and TAM/SAM",
        "SKU-level master data and confirmed price points",
        "Cost-to-serve and profitability by ICP",
        "Channel flag and Customer 360",
        "Sign-off (reviewed / validated / endorsed / approved)"
      ],
      evidence: [
        "Distributor & Retailer Heatmap, Jan–May 2026 (142,139 outlets; 349 distributors; 58,622 transactions)",
        "Brand Activation Framework 2026",
        "ICP Profiles and Communication Matrix, Nov 2026",
        "Digital Targeting & Affiliate Plan",
        "Brand Personality & Mr. Essential Character Brief"
      ],
      nextActions: [
        "Approve the BDT 300 Cr baseline and six-ICP framework (ICP-D-01/D-02).",
        "Fund BDT 2.5 Cr for consumer research and the data foundation (ICP-D-04).",
        "Launch the distributor recovery squad and two-track pack architecture (GAP-P0-02/P0-04)."
      ]
    },
    {
      id: "ispat",
      code: "AIL",
      name: "AKIJ Ispat",
      legalName: "AKIJ Ispat Limited — Building Solution Cluster, AKIJ Resource",
      sector: "Building Solutions",
      brands: "AKIJ ISPAT (master brand); AKIJ TMT 500-grade reinforcement bar",
      custodian: "MD. Siam Sarowar (Officer — Marketing)",
      head: "Head of Business, AKIJ ISPAT",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Draft — submitted for MD review",
      period: "FY 2026-27 (baseline FY 2025-26)",
      sourceDoc: "Akij Ispat_ICP_Template.docx",
      sourceUrl: "https://docs.google.com/document/d/1i9NRXSZgFPvxdvEujOMwpeXicPXSNTlMR165NpKNuG0/edit?usp=sharing",
      revenueBasis: "BDT Cr (FY27 target)",
      revenueActual: "BDT 1,000 Cr (FY25-26, +11% Est.)",
      revenueTarget: "BDT 1,200 Cr (+20%)",
      revenueNote: "Gross margin 21% (Est.); ~9% value share, No.4 in Bangladesh. 5 ICPs cover 100% of the target.",
      dimensions: {
        ownership: { s: 1, note: "Custodian named, version history v0.1→v1.0, date and status; sign-off pending." },
        register: { s: 1, note: "Five ICPs (4 B2B, 1 B2C), coded AIL-ICP-01..05; 100% revenue coverage and mutually exclusive." },
        depth: { s: 1, note: "Full cards with firmographics, DMU, psychometrics and product fit." },
        sizing: { s: 1, note: "TAM BDT 42,000 Cr, SAM 9,500 Cr, SOM 1,200 Cr; 8–9% CAGR with dated sources." },
        revenue: { s: 1, note: "BDT 1,200 Cr split 45/27/7/17/4 and reconciled to the SBU target." },
        economics: { s: 0.5, note: "21% gross margin (Est.) and offer ROI shown; cost-to-serve by ICP is a P0 gap." },
        evidence: { s: 1, note: "Sales MIS FY25-26, DMS territory model, BBS/industry data; verification status applied." },
        prioritisation: { s: 1, note: "Fit and Attractiveness scored, mandatory gates, anti-ICP defined." },
        execution: { s: 1, note: "3 P0 + 3 P1 gaps and action plan with owners, dates, budgets and KPIs." },
        validation: { s: 0.5, note: "23 of 25 checklist items met; cross-SBU discussion not minuted; sign-off pending." }
      },
      icps: [
        { code: "AIL-ICP-01", name: "Authorised Dealer / Distributor", type: "B2B", tier: 1, tierLabel: "Tier 1 - Invest & Defend", segment: "250 dealers", revenue: "BDT 540 Cr", share: "45%", growth: "+20%", hero: "10 mm, 12 mm TMT", offer: "3% slab rebate + 48-hour delivery", evidence: "Strong" },
        { code: "AIL-ICP-02", name: "Retail Shop Owner", type: "B2B", tier: 1, tierLabel: "Tier 1 - Invest & Defend", segment: "1,500 counters", revenue: "BDT 324 Cr", share: "27%", growth: "+20%", hero: "8 mm, 10 mm TMT", offer: "2.5% rebate + 5 pc pack", evidence: "Strong" },
        { code: "AIL-ICP-03", name: "Structural Engineer / Consultant", type: "B2B", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "60 firms", revenue: "BDT 84 Cr", share: "7%", growth: "+40%", hero: "12–20 mm TMT", offer: "Spec Hub + technical dossier", evidence: "Moderate" },
        { code: "AIL-ICP-04", name: "RCC Building Contractor", type: "B2B", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "150 contractors", revenue: "BDT 204 Cr", share: "17%", growth: "+20%", hero: "16 mm, 20 mm TMT", offer: "2.5% slab + committed delivery slot", evidence: "Moderate" },
        { code: "AIL-ICP-05", name: "Individual Home Builder", type: "B2C", tier: 3, tierLabel: "Tier 3 - Serve Efficiently", segment: "3.5M households/yr", revenue: "BDT 48 Cr", share: "4%", growth: "+10%", hero: "10 mm, 12 mm Ghor Pack", offer: "IHB education + small pack", evidence: "Moderate" }
      ],
      strengths: [
        "Five ICPs reconcile exactly to the BDT 1,200 Cr target with a clear 45/27/7/17/4 split.",
        "Full market sizing (TAM/SAM/SOM) with dated sources and a stated ~9% value share.",
        "Margin-floor policy proposed (18/15/20/18/14%) with a 3 P0 + 3 P1 gap register."
      ],
      gaps: [
        { id: "AIL-G-P0-01", priority: "P0", title: "No unique customer identity across systems", detail: "Dealer, retailer and contractor records are not joined; ICP revenue and cost-to-serve stay estimates." },
        { id: "AIL-G-P0-02", priority: "P0", title: "No cost-to-serve by ICP", detail: "Logistics, trade spend and credit cost are not allocated to customer groups." },
        { id: "AIL-G-P0-03", priority: "P0", title: "No ICP tagging in the DMS", detail: "Sales are not attributed to ICPs at source, so targeting cannot be measured." },
        { id: "AIL-G-P1-01", priority: "P1", title: "Spec Hub not built for engineers", detail: "No digital technical dossier or specification library for ICP-03." },
        { id: "AIL-G-P1-02", priority: "P1", title: "No committed delivery-slot capability", detail: "Contractors require a slab-day fleet that is not yet operational." },
        { id: "AIL-G-P1-03", priority: "P1", title: "No small-lot (5/10 pc) pack", detail: "Single-house builders cannot buy at an accessible pack size." }
      ],
      missing: [
        "Sign-off (Sales Head review and SBU Head endorsement)",
        "Cost-to-serve and contribution by ICP",
        "DMS ICP-tagging module",
        "Minuted cross-SBU discussion with Cement / Enovar"
      ],
      evidence: [
        "Sales MIS FY25-26",
        "DMS territory model",
        "BBS and industry estimates",
        "Competitor benchmarks (BSRM, AKS, KSRM)"
      ],
      nextActions: [
        "Approve the 5-ICP framework and Tier 1 focus (ICP-D-01).",
        "Approve the BDT 32.5 Cr offer budget and margin-floor policy (ICP-D-02/D-03).",
        "Configure the DMS dealer-portal and ICP-tagging module (ICP-D-04)."
      ]
    },
    {
      id: "cement",
      code: "CEM",
      name: "Akij Cement",
      legalName: "Akij Cement Company Ltd. (ACCL)",
      sector: "Building Solutions",
      brands: "Akij Cement (42.5N PCC, 52.5N PC)",
      custodian: "Md. Nasim Uddin Mohammed Rizwan Abedin Rakib Chowdhury",
      head: "Asadul Haque Sufyani",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Draft (compiled from source files S1–S7)",
      period: "FY 2025-26 (roll forward to FY 2026-27)",
      sourceDoc: "ACCL ICP Template.docx",
      sourceUrl: "https://docs.google.com/document/d/1qgZvqQXxBxjTFRiWhbpCDrH0ze3W51GklmkwFFNbFfE/edit?usp=sharing",
      revenueBasis: "Volume (bags / MT); BDT target [Evidence required]",
      revenueActual: "[Evidence required] (FY24-25 volume −13.4% Est.)",
      revenueTarget: "43.92M bags / 2.196M MT (+25.5%); BDT [Evidence required]",
      revenueNote: "Enterprise (ICP-01) Est. BDT 2,026.90 Cr at Jan-26 landing price; the official BDT target was not supplied.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and SBU Head named, v1.0; the sign-off table is entirely blank." },
        register: { s: 1, note: "Six ICPs (1 B2C, 5 B2B), coded CEM-ICP-01..06; ICP-01 + ICP-06 = 100% of billed volume." },
        depth: { s: 0.5, note: "Cards present but psychometrics unvalidated and IHB demographics partly [Evidence required]." },
        sizing: { s: 0, note: "TAM/SAM/SOM, market share and competitors all [Evidence required]." },
        revenue: { s: 0.5, note: "Volume target present; BDT target and ICP allocation [Evidence required]." },
        economics: { s: 0, note: "Gross margin, contribution and cost-to-serve [Evidence required]." },
        evidence: { s: 0.5, note: "Strong internal sales data (S7) but #REF!/#N/A in KPI sheets and no research." },
        prioritisation: { s: 0.5, note: "Tiers Proposed from Digital Plan priorities; Section 5 scores [Evidence required]." },
        execution: { s: 0.5, note: "Eight-gap register with priorities but owners and budgets [Evidence required]." },
        validation: { s: 0, note: "Quality checklist has 6 No/Partly; sign-off blank and not endorsed." }
      },
      icps: [
        { code: "CEM-ICP-01", name: "Dealer / Distributor", type: "B2B", tier: 3, tierLabel: "Tier 3 - proposed (unscored)", segment: "577 billed (Jan-26); 2,840 in master", revenue: "Est. BDT 2,026.90 Cr", share: "88.0% (volume)", growth: "+23.5%", hero: "42.5N PCC / 52.5N PC, 50kg", offer: "Distributor + trade commission (avg BDT 41.94/bag)", evidence: "Moderate" },
        { code: "CEM-ICP-02", name: "Retailer", type: "B2B", tier: 2, tierLabel: "Tier 2 - proposed (unscored)", segment: "15,369 mapped", revenue: "Billed via ICP-01", share: "—", growth: "5,000+ active target", hero: "42.5N PCC", offer: "Retail margin + POSM", evidence: "Moderate" },
        { code: "CEM-ICP-03", name: "Engineer / Consultant", type: "B2B (specifier)", tier: 1, tierLabel: "Tier 1 - proposed (unscored)", segment: "[Evidence required]", revenue: "Influenced", share: "—", growth: "—", hero: "42.5N / 52.5N", offer: "Seminars, webinars, recognition", evidence: "Limited" },
        { code: "CEM-ICP-04", name: "Contractor (incl. masons)", type: "B2B", tier: 2, tierLabel: "Tier 2 - proposed (unscored)", segment: "[Evidence required]", revenue: "Billed via ICP-01", share: "—", growth: "—", hero: "42.5N PCC", offer: "Mason training, site demos", evidence: "Limited" },
        { code: "CEM-ICP-05", name: "Individual Home Builder", type: "B2C", tier: 1, tierLabel: "Tier 1 - proposed (unscored)", segment: "[Evidence required]", revenue: "Billed via ICP-01", share: "—", growth: "—", hero: "42.5N PCC / 52.5N PC, 50kg", offer: "IHB education programme", evidence: "Limited" },
        { code: "CEM-ICP-06", name: "Corporate Project / Developer", type: "B2B", tier: 3, tierLabel: "Tier 3 - proposed (unscored)", segment: "13.55% (Jan-26 volume)", revenue: "12.0% (FY25-26 volume)", share: "12.0%", growth: "+43.0%", hero: "42.5N / 52.5N bulk", offer: "Project supply", evidence: "Moderate" }
      ],
      strengths: [
        "Six-ICP register with ICP-01 + ICP-06 correctly identified as the two billing channels (100% of volume).",
        "Detailed internal sales data (577 customers, 15,369 retailers, Jan-26 billed volumes by area).",
        "Honest use of [Evidence required] — no gaps filled with guesses."
      ],
      gaps: [
        { id: "CEM-G-P0-01", priority: "P0", title: "No contribution by ICP visible", detail: "Product, sales and credit cost are not linked to customer, so profitability is unknown." },
        { id: "CEM-G-P0-02", priority: "P0", title: "No SKU-level sales split", detail: "Portfolio lists only two grades; hero SKUs and price points are [Evidence required]." },
        { id: "CEM-G-P0-03", priority: "P0", title: "No research-based market size, share or psychometrics", detail: "TAM/SAM/SOM, share and competitors are [Evidence required]; profiles are qualitative." },
        { id: "CEM-G-P1-01", priority: "P1", title: "#REF!/#N/A errors in the KPI pack", detail: "Summary sheets carry broken Excel links; reliable reporting is blocked." },
        { id: "CEM-G-P1-02", priority: "P1", title: "Receivables outside policy", detail: "Weak collection and overdue customers flagged in the Nov-25 Why & Action Plan." },
        { id: "CEM-G-P1-03", priority: "P1", title: "No lead system for the 20,000+ lead target", detail: "The IHB lead engine does not exist yet." }
      ],
      missing: [
        "Official BDT revenue target and ICP allocation",
        "Gross margin and cost-to-serve by ICP",
        "TAM/SAM/SOM and market share",
        "Prioritisation (Section 5) scores",
        "Sign-off (all roles blank)"
      ],
      evidence: [
        "Sales MIS (S7), Jan-26 billed volumes by area",
        "Digital Affiliate Plan (S3)",
        "Brand and activation files (S1–S6)"
      ],
      nextActions: [
        "Confirm the BDT revenue basis and the FY 2026-27 target (CEM-ICP-D-03).",
        "Commission market and customer research for TAM, share and psychometrics (CEM-ICP-D-05).",
        "Link ERP cost and commission to customer for monthly contribution by ICP."
      ]
    },
    {
      id: "automobile",
      code: "AMO",
      name: "Akij Automobile",
      legalName: "AKIJ Automobile Industries Ltd. (AAIL)",
      sector: "Automotive & Engineering (Tyre)",
      brands: "Aolong; Birla; Sanny Forklift",
      custodian: "AYM Mushfiqur Rahman",
      head: "Md. Ehtesamul Haque",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Submitted — template fields not completed",
      period: "FY 2026-27 (not stated in document)",
      sourceDoc: "AKIJ_Resource_ICP_Template_AKIJ_AUTOMOBILE_filled.docx",
      sourceUrl: "https://docs.google.com/document/d/1idI9cQL8Yv7o2nrOjfctw7uJQBurZ2kH/edit?usp=sharing",
      revenueBasis: "Not provided",
      revenueActual: "Not provided",
      revenueTarget: "Not provided",
      revenueNote: "Market research sections partially completed (TAM, trends, competitors from public sources); the ICP register, revenue plan, scoring and gap register remain empty.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and SBU Head named, v1.0 and date; period placeholder and most fields unfilled." },
        register: { s: 0, note: "No ICPs defined — the ICP register is a blank template." },
        depth: { s: 0, note: "No profile cards completed." },
        sizing: { s: 0.5, note: "TAM from dated public sources (MarkNtel, Mordor); SAM/SOM [Evidence required]." },
        revenue: { s: 0, note: "No revenue target." },
        economics: { s: 0, note: "No economics." },
        evidence: { s: 0.5, note: "Public market research cited (MarkNtel, Mordor, TechSci, BlueWeave + news); no internal data." },
        prioritisation: { s: 0, note: "No scoring." },
        execution: { s: 0, note: "No gap register or action plan." },
        validation: { s: 0, note: "No checklist completed and no sign-off." }
      },
      icps: [],
      strengths: [
        "Submission is on the Group ICP template with custodian and SBU head identified.",
        "Market context researched from dated public sources (MarkNtel, Mordor, TechSci, BlueWeave)."
      ],
      gaps: [
        { id: "AMO-G-P0-01", priority: "P0", title: "No ICPs, revenue or scoring completed", detail: "Market research and trends are filled, but the entire ICP register, profile cards, revenue plan, scoring and gap register remain empty." }
      ],
      missing: [
        "ICP register and profile cards",
        "Revenue target and ICP allocation",
        "SAM / SOM and internal channel/customer data",
        "Fit / Attractiveness scoring and tiers",
        "Gap register, action plan and sign-off"
      ],
      evidence: [
        "MarkNtel Advisors (May 2026); Mordor Intelligence; TechSci Research; BlueWeave Consulting",
        "The Daily Star, The Financial Express, UNB, The Business Standard (2025–2026)",
        "SBU Brand Activation Tracker (business review completed)"
      ],
      nextActions: [
        "Complete the ICP register, profile cards, revenue plan and scoring before re-submission."
      ]
    },
    {
      id: "benzol",
      code: "BNZ",
      name: "Benzol Lubricants",
      legalName: "AKIJ Automobile — Benzol Lubricants (AKIJ Resource retail division)",
      sector: "Automotive & Engineering",
      brands: "Benzol (engine oils, gear oils, transmission fluids)",
      custodian: "Md. Istiack Rashid (Brand Custodian)",
      head: "Ehtesamul Haque (Business Head)",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Submitted — Business Review complete; financials pending",
      period: "FY 2026-27",
      sourceDoc: "AKIJ_Resource_ICP_Template_BENZOL.docx",
      sourceUrl: "https://docs.google.com/document/d/1Aimj7uJcOqkH7Ddb1uINay1ZOGYYtbqC/edit?usp=sharing",
      revenueBasis: "Not provided (e-store + trade / fleet routes)",
      revenueActual: "[Evidence required]",
      revenueTarget: "[Evidence required]",
      revenueNote: "Proposed ICP split 30/25/45; the FY27 SBU target is not in the tracker.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian named (two names inconsistent), SBU Head and endorser named; sign-off pending." },
        register: { s: 1, note: "Three ICPs (2 B2C, 1 B2B), coded BNZ-ICP-01..03 and tiered." },
        depth: { s: 1, note: "Three full cards with demographics, firmographics and psychographic hypotheses." },
        sizing: { s: 0.5, note: "TAM/SAM from dated public sources (Mordor); SOM [Evidence required]." },
        revenue: { s: 0, note: "No FY27 target or ICP revenue; only a proposed percentage split." },
        economics: { s: 0, note: "No margin, cost-to-serve or offer cost." },
        evidence: { s: 0.5, note: "Strong dated public-source citations; zero internal financial data." },
        prioritisation: { s: 1, note: "Fit and Attractiveness scored (2.85–3.80 / 3.55–3.95); tiers assigned." },
        execution: { s: 0.5, note: "Seven-gap register and action plan with owners/dates; budgets [Evidence required]." },
        validation: { s: 0.5, note: "Checklist run (19 Yes, 4 Partly, 2 No); document review and sign-off pending." }
      },
      icps: [
        { code: "BNZ-ICP-01", name: "Motorcycle Rider", type: "B2C", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "5.1M registered motorcycles", revenue: "30% (proposed)", share: "30%", growth: "+10.3% registrations (2025)", hero: "Benzol 10W-40 semi-synthetic (1L / 1.3L)", offer: "Free delivery on 1L bottles", evidence: "Limited" },
        { code: "BNZ-ICP-02", name: "Car & SUV Owner", type: "B2C", tier: 2, tierLabel: "Tier 2 - Build Capability", segment: "[Evidence required]", revenue: "25% (proposed)", share: "25%", growth: "[Evidence required]", hero: "5W-30 / 0W-20 fully synthetic (4L / 5L)", offer: "Free T-shirt per 4L can", evidence: "Limited" },
        { code: "BNZ-ICP-03", name: "Fleet & Transport Operator", type: "B2B", tier: 1, tierLabel: "Tier 1 - Invest & Defend", segment: "[Evidence required]", revenue: "45% (proposed)", share: "45%", growth: "[Evidence required]", hero: "SHPD Fleet Turbo 15W-40; HD Fleet 20W-50", offer: "Volume-slab pricing on 20L/drum + credit", evidence: "Limited" }
      ],
      strengths: [
        "Three clearly-scoped ICPs with hero SKUs, e-store prices and a tiered focus (fleet-first).",
        "Market sizing and trends from dated public sources with diverging estimates stated.",
        "Fit and Attractiveness scored separately with a 7-gap register and 3 MD decisions."
      ],
      gaps: [
        { id: "BNZ-G-P0-01", priority: "P0", title: "No internal revenue, margin or share baseline", detail: "FY27 target, revenue and gross margin are [Evidence required]; nothing can be baselined." },
        { id: "BNZ-G-P0-02", priority: "P0", title: "No SKU-level price, volume or offer-cost data", detail: "Offer ROI cannot be computed without pricing and volume extracts." },
        { id: "BNZ-G-P1-01", priority: "P1", title: "No customer database or channel split", detail: "Distributor, workshop and outlet counts are not available." },
        { id: "BNZ-G-P1-02", priority: "P1", title: "Buyer motivations unvalidated", detail: "No survey or FGD has been run; all psychographics are Proposed hypotheses." },
        { id: "BNZ-G-P1-03", priority: "P1", title: "Fleet credit policy and margin floors not set", detail: "The Tier 1 ICP requires credit and a margin floor that Finance has not set." },
        { id: "BNZ-G-P1-04", priority: "P1", title: "Brand confusion with similarly-named BIZOL listings", detail: "The relationship to BIZOL-branded imports is [Evidence required]." }
      ],
      missing: [
        "FY 2026-27 revenue target and ICP allocation",
        "Gross margin, cost-to-serve and offer ROI",
        "SOM and channel split",
        "Customer database / DMS / e-store extracts",
        "Formal sign-off"
      ],
      evidence: [
        "Mordor Intelligence (2026); ReportCubes; Verified Market Research",
        "BRTA registration data via Bonik Barta / Prothom Alo",
        "The Daily Star (market and counterfeit context)",
        "AKIJ e-store catalogue (12 lubricant listings)"
      ],
      nextActions: [
        "Release Sales MIS / DMS / e-store extracts for the baseline (BNZ-ICP-D-02).",
        "Approve BNZ-ICP-03 (Fleet) as the Tier 1 focus (BNZ-ICP-D-01).",
        "Launch the authenticity / anti-counterfeit programme (BNZ-ICP-D-03)."
      ]
    },
    {
      id: "ibos",
      code: "IBOS",
      name: "AKIJ iBOS",
      legalName: "iBOS Limited",
      sector: "IT & Services",
      brands: "Managerium; PeopleDesk; PrimeVAT; Travilo",
      custodian: "Syed Muhammad Hussain Mubasshir (Head of Marketing)",
      head: "SK Md Jayed Bin Rashid",
      submissionDate: "29 Nov 2026",
      version: "v1.1",
      docStatus: "Draft for validation and management review",
      period: "FY 2026-27",
      sourceDoc: "AKIJ_iBOS_ICPs.docx",
      sourceUrl: "https://docs.google.com/document/d/1tLD_pEy7VTqtSOYnf3EnbffJKDi1YyYB/edit?usp=sharing",
      revenueBasis: "Not provided (B2B software)",
      revenueActual: "[Evidence required]",
      revenueTarget: "[Evidence required]",
      revenueNote: "No live financial or customer figures supplied; product facts come from the iBOS knowledge base.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian and SBU Head named, v1.1; Head of Sales and MD [Evidence required]; sign-off pending." },
        register: { s: 0.5, note: "Four coded B2B product ICPs (IBOS-ICP-01..04); tiers and revenue coverage deferred." },
        depth: { s: 1, note: "Four complete 19-part cards with firmographics, DMU and product fit." },
        sizing: { s: 0, note: "No market sizing (segment sizes [Evidence required])." },
        revenue: { s: 0, note: "No revenue target or ICP allocation." },
        economics: { s: 0, note: "No contribution or cost model." },
        evidence: { s: 0.5, note: "Product facts evidenced from the iBOS KB (K01–K24); no customer or financial data." },
        prioritisation: { s: 0.5, note: "Fit/Attractiveness framework and product-fit scores present; tiers deferred (unscored)." },
        execution: { s: 0.5, note: "Six-gap register (1 P0, 5 P1) with owners and acceptance criteria; costing [Evidence required]." },
        validation: { s: 0.5, note: "Checklist honestly completed (7 No); validation plan exists; sign-off pending." }
      },
      icps: [
        { code: "IBOS-ICP-01", name: "Growing Business Owner", type: "B2B", tier: "pending", tierLabel: "Tier — validate (pending)", segment: "[Evidence required]", revenue: "[Evidence required]", share: "—", growth: "[Evidence required]", hero: "Managerium Core + industry scope", offer: "Scoped workflow demo", evidence: "Moderate" },
        { code: "IBOS-ICP-02", name: "HR Leader (reliable payroll)", type: "B2B", tier: "pending", tierLabel: "Tier — validate (pending)", segment: "[Evidence required]", revenue: "[Evidence required]", share: "—", growth: "[Evidence required]", hero: "PeopleDesk attendance-to-payroll", offer: "Scoped workflow demo", evidence: "Moderate" },
        { code: "IBOS-ICP-03", name: "VAT Lead (reconciled records)", type: "B2B", tier: "pending", tierLabel: "Tier — validate (pending)", segment: "[Evidence required]", revenue: "[Evidence required]", share: "—", growth: "[Evidence required]", hero: "PrimeVAT records / Mushak", offer: "Scoped workflow demo", evidence: "Moderate" },
        { code: "IBOS-ICP-04", name: "Agency Owner (flight distribution)", type: "B2B", tier: "pending", tierLabel: "Tier — validate (pending)", segment: "[Evidence required]", revenue: "[Evidence required]", share: "—", growth: "[Evidence required]", hero: "Travilo flight + partner finance", offer: "Scoped workflow demo", evidence: "Moderate" }
      ],
      strengths: [
        "Four complete product-level cards with firmographics, DMU and scoped product-fit scores.",
        "Honest evidence discipline — KB product facts (K01–K24) are separated from buyer hypotheses and unknown operations.",
        "Six-gap validation register (1 P0, 5 P1) with owners and acceptance criteria."
      ],
      gaps: [
        { id: "IBOS-G-P0-01", priority: "P0", title: "No approved commercial / package source", detail: "Travilo commercial descriptions conflict and price sheets are superseded." },
        { id: "IBOS-G-P1-01", priority: "P1", title: "No contribution or affordable-offer baseline", detail: "No current cost/revenue baseline supplied; profitability cannot be validated." },
        { id: "IBOS-G-P1-02", priority: "P1", title: "Buyer motivations and DMU unvalidated", detail: "Profiles are product/market synthesis with no customer interviews." },
        { id: "IBOS-G-P1-03", priority: "P1", title: "No de-duplicated account / Customer 360", detail: "Cross-system join is not demonstrated; double-count and context loss risk." },
        { id: "IBOS-G-P1-04", priority: "P1", title: "Buyer-specific product acceptance not proven", detail: "KB existence does not prove required deal fit." },
        { id: "IBOS-G-P1-05", priority: "P1", title: "No approved baseline or ICP reporting", detail: "ICP tags and reporting are not validated; target and tier cannot be confirmed." }
      ],
      missing: [
        "Approved FY target and ICP revenue allocation",
        "Contribution after cost-to-serve",
        "Market sizing and validated buyer research",
        "Prioritisation scores and tiers",
        "Sign-off (Sales validation and MD approval)"
      ],
      evidence: [
        "iBOS knowledge base (K01–K24), dated",
        "Product catalogue and feature documentation"
      ],
      nextActions: [
        "Approve the validation scope and four-card pilot (IBOS-ICP-D-01).",
        "Reconcile package/commercial terms into one controlled quote sheet (IBOS-ICP-D-02).",
        "Approve the contribution method and dated baseline (IBOS-ICP-D-03)."
      ]
    },
    {
      id: "apdl",
      code: "APDL",
      name: "AKIJ Property Development",
      legalName: "AKIJ Property Development Limited (APDL) - real estate arm of AKIJ Resource",
      sector: "Real Estate",
      brands: "AKIJ Property Development (master brand); illustrative concept projects: AKIJ Heights Dhanmondi, AKIJ Pristine - Gulshan, AKIJ Urban Hub - Banani",
      custodian: "AYM Mushfiqur Rahman",
      head: "[To be confirmed]",
      submissionDate: "29 Nov 2026",
      version: "v1.0",
      docStatus: "Draft - for SBU Head review",
      period: "FY2026-27 (pre-launch year)",
      sourceDoc: "APDL ICP Template.docx",
      sourceUrl: "https://docs.google.com/document/d/1aAzwii_bjdsd17CUJlz14iGJyFAplNGI/edit?usp=sharing",
      revenueBasis: "Not provided - pre-launch; no approved FY27 target",
      revenueActual: "[Evidence required]",
      revenueTarget: "[Evidence required]",
      revenueNote: "Pre-launch year. No project inventory, unit mix or price list yet; all revenue and economics fields are [Evidence required]. Three illustrative concept projects; ICP-04 (landowner / JV partner) flagged for evaluation after research.",
      dimensions: {
        ownership: { s: 0.5, note: "Custodian, version and date present. SBU Head and all approvers are [To be confirmed]." },
        register: { s: 1, note: "Three coded ICPs (2 B2C, 1 B2B), mutually exclusive and tiered; ICP-04 deferred." },
        depth: { s: 1, note: "Full cards with demographics, psychographics, needs and buying roles (illustrative)." },
        sizing: { s: 0, note: "No TAM/SAM/SOM; segment sizes [Evidence required]." },
        revenue: { s: 0, note: "No FY27 target or revenue allocation (pre-revenue)." },
        economics: { s: 0, note: "No revenue, margin or cost-to-serve; offers [Evidence required]." },
        evidence: { s: 0.5, note: "Secondary market research cited (TBS, Daily Star, Daily Sun, Bangladesh Bank); no internal data." },
        prioritisation: { s: 1, note: "Fit and Attractiveness scored (Est.); tiers assigned (ICP-03 Tier 1)." },
        execution: { s: 0.5, note: "Six-gap register with owners and an action plan; budgets [Evidence required]." },
        validation: { s: 0, note: "Checklist and sign-off pending; no approvals." }
      },
      icps: [
        {
          code: "APDL-ICP-01",
          name: "Farhan & Nusrat - Premium Urban Family Homebuyer",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability (Est.)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "[Evidence required] - pre-revenue",
          hero: "AKIJ Heights Dhanmondi (illustrative)",
          offer: "Milestone-linked instalments + early-booking price lock (Proposed)",
          evidence: "Limited"
        },
        {
          code: "APDL-ICP-02",
          name: "Nasir - Expatriate (NRB) Investor-Buyer",
          type: "B2C",
          tier: 2,
          tierLabel: "Tier 2 - Build Capability (Est.)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "[Evidence required] - pre-revenue",
          hero: "AKIJ Urban Hub - Banani (illustrative)",
          offer: "Remote buying kit + managed-rental service (Proposed)",
          evidence: "Limited"
        },
        {
          code: "APDL-ICP-03",
          name: "Rafiq - Corporate Space Decision Maker (CFO / Head of Admin)",
          type: "B2B",
          tier: 1,
          tierLabel: "Tier 1 - Invest & Defend (Est.)",
          segment: "[Evidence required]",
          revenue: "[Evidence required]",
          share: "[Evidence required]",
          growth: "[Evidence required] - pre-revenue",
          hero: "AKIJ Pristine - Gulshan (illustrative)",
          offer: "Multi-floor package + fit-out support (Proposed)",
          evidence: "Limited"
        }
      ],
      strengths: [
        "Honest pre-launch framing - no revenue or data is invented.",
        "Clean ICP taxonomy with a Tier 1 focus (corporate space buyers) and a deferred ICP-04.",
        "Fit and Attractiveness scored separately with a six-gap register and named owners."
      ],
      gaps: [
        { id: "APDL-ICP-G-01", priority: "P1", title: "No unique customer ID or master data", detail: "Pre-launch; no CRM yet. Every booking must later carry a unique customer ID." },
        { id: "APDL-ICP-G-02", priority: "P1", title: "No primary demographic or psychographic research", detail: "Secondary research only; ICP scores remain Est. until buyer research is run." },
        { id: "APDL-ICP-G-03", priority: "P0", title: "No actual projects, unit mix or price list", detail: "Concept projects only; no product-fit, revenue plan or offer costing is possible." },
        { id: "APDL-ICP-G-04", priority: "P1", title: "No contribution after cost-to-serve", detail: "No operating history or cost data; profitability by ICP is unknown." },
        { id: "APDL-ICP-G-05", priority: "P0", title: "No instalment credit or offer policy with margin floor", detail: "Credit exposure at launch is unmanaged until Finance sets the policy." },
        { id: "APDL-ICP-G-06", priority: "P1", title: "No live sales contact points or CRM", detail: "Placeholder phone, email and website; leads cannot be captured yet." }
      ],
      missing: [
        "SBU Head and approver names",
        "Approved FY27 revenue target and ICP allocation",
        "Actual projects, unit mix and price list",
        "TAM/SAM/SOM and segment sizes",
        "Primary buyer research",
        "Cost-to-serve and margin floor policy"
      ],
      evidence: [
        "APDL Profile Draft",
        "The Business Standard (TBS), Daily Star, Daily Sun (2026)",
        "Bangladesh Bank housing-loan data",
        "Competitor price references"
      ],
      nextActions: [
        "Confirm SBU Head and approve ICP-03 as Tier 1 focus.",
        "Finalise project inventory, unit mix and price list.",
        "Commission primary buyer research and set the credit/offer policy."
      ]
    }
  ],

  pending: [
    { name: "AKIJ Successors / Stone Chips", sector: "Building Solutions", model: "B2B", note: "RMC plants, contractors and aggregate traders with predictable bulk lifting" },
    { name: "AKIJ Asphalt", sector: "Construction", model: "B2B", note: "Road contractors with awarded jobs and defined paving schedule" },
    { name: "AKIJ Bitumen", sector: "Construction", model: "B2B", note: "Road contractors, asphalt plants and approved bulk distributors" },
    { name: "AKIJ Essentials - Trading / Institutional", sector: "Food & FMCG", model: "B2B", note: "Food processors, caterers, institutions and wholesalers with regular bulk requirements" },
    { name: "AKIJ Food & Beverage / ACL", sector: "Food & FMCG", model: "B2B2C", note: "Frequent category buyers at outlets with measurable consumer off-take" },
    { name: "AKIJ Essential Export", sector: "Food & FMCG", model: "B2B", note: "Licensed importers/distributors with established ethnic-food or mainstream grocery coverage" },
    { name: "AKIJ Agro Feed (AAFL)", sector: "Agro", model: "B2B2C", note: "Commercial poultry, cattle and aquaculture farms with recurring feed consumption and measurable farm performance" },
    { name: "AKIJ Breeders - Parent Stock / GP", sector: "Agro", model: "B2B", note: "Licensed breeder operators with biosecure facilities, trained teams and predictable placement schedules" },
    { name: "AKIJ Breeders - Commercial DOC", sector: "Agro", model: "B2B2C", note: "Commercial broiler, color or layer farmers with suitable housing and planned flock cycles" },
    { name: "AKIJ Poultry / Fariq Agro - commercial farms", sector: "Agro", model: "B2B2C", note: "Egg wholesalers and live bird/processed poultry buyers with dependable offtake" },
    { name: "AKIJ Fisheries", sector: "Agro", model: "B2B2C", note: "Fish wholesalers and processors with steady offtake and reliable handling" },
    { name: "AKIJ Commodities - industrial trading", sector: "Trading", model: "B2B", note: "Manufacturers with predictable raw material demand and approved procurement budgets" },
    { name: "Bongo Traders - Coal", sector: "Trading", model: "B2B", note: "Permitted industrial fuel users with recurring consumption and suitable handling facilities" },
    { name: "DTL - Fertilizer", sector: "Trading", model: "B2B2C", note: "Licensed fertilizer dealers with established farmer catchments and seasonal demand" },
    { name: "AKIJ Poly Fibre", sector: "Packaging", model: "B2B", note: "Cement, feed, rice and industrial processors consuming bags at recurring scale" },
    { name: "AKIJ Shipping Line", sector: "Logistics & Travel", model: "B2B", note: "Commodity importers/exporters and charterers with repeat cargo and viable lanes" },
    { name: "AKIJ Logistics (ALL)", sector: "Logistics & Travel", model: "B2B", note: "Manufacturers and traders with recurring predictable freight/storage demand" },
    { name: "AKIJ Inland Transportation / lighterage", sector: "Logistics & Travel", model: "B2B", note: "Bulk importers and industrial receivers requiring repeat inland cargo movement" },
    { name: "AMoveX", sector: "Logistics & Travel", model: "B2B/B2C", note: "Repeat transport or mobility service users with predictable usage, subject to actual offering" },
    { name: "AKIJ Lifestyle / variety retail (Daiso initiative)", sector: "Retail", model: "B2C", note: "Urban households and young adults seeking useful affordable lifestyle products" },
    { name: "AKIJ Infotech (AITL)", sector: "IT & Services", model: "B2B", note: "Enterprises requiring managed technology, infrastructure or integration within service capabilities" },
    { name: "Bandhan / Media & PR", sector: "Media & PR", model: "B2B", note: "Organizations with defined communication objectives, audiences and approved campaign budgets" },
    { name: "AKIJ International / AIL", sector: "International", model: "B2B", note: "Established cross-border counterparties with repeat trade needs and compliant documentation" },
    { name: "NTL (business scope to confirm)", sector: "Other / Verify", model: "TBD", note: "Do not finalize until legal entity, products and operating model are confirmed" },
    { name: "AKIJ AAL / other unconfirmed codes", sector: "Other / Verify", model: "TBD", note: "Confirm whether separate entity, business line or duplicate of existing profile" }
  ],

  portfolioNotes: [
    {
      tag: "Revenue",
      title: "Revenue discipline is the biggest divide",
      body: "Seven of fifteen SBUs cannot state a FY27 target by ICP (BPL, Mediplex, Readymix, ACCL, Automobile, Benzol and iBOS), and ORCA carries two conflicting targets. The rest reconcile to a budget, ABP or run-rate - the difference between a plan and a profile."
    },
    {
      tag: "Economics",
      title: "Cost-to-serve is the universal blind spot",
      body: "Every submitted SBU is partial or missing on contribution after cost-to-serve. Revenue is visible; the cost of serving each segment is not. This is the single most repeated P0 gap."
    },
    {
      tag: "Evidence",
      title: "Evidence quality varies more than document length",
      body: "Akij Essential and Ispat anchor their cards in dated internal data, while Benzol and Mediplex rely on dated public sources. BPL carries 672 [Evidence required] markers and Automobile returned a blank template. Length is not the same as proof."
    },
    {
      tag: "Scoring",
      title: "Scoring is not a proxy for readiness",
      body: "Readymix proposes five Tier 1 ICPs against a blank scorecard, while iBOS honestly defers scoring rather than inventing numbers. AIR scores every ICP and concludes none is Tier 1 today - the more decision-useful answer."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ICP_DIMENSIONS, ICP_STATUS_TIERS, DASHBOARD_DATA };
}
