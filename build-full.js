/**
 * build-full.js — parse each SBU's full source document (sources/<CODE>.txt)
 * into structured blocks and emit full-profiles.js for the dashboard.
 *
 * The Google Docs export uses:
 *   - a numbered / lettered line as a section heading
 *   - a non-tab line as a field label
 *   - a tab line as a value; within a flattened 2-column table, tab lines
 *     alternate value / label / value / label …
 *
 * Run:  node build-full.js   (after `node fetch-sources.js`)
 */
const fs = require("fs");
const path = require("path");
const { DASHBOARD_DATA } = require("./data.js");

const srcDir = path.join(__dirname, "sources");

function headingLevel(t) {
  if (/^\d+\.\d+/.test(t)) return 3;       // 2.1, 3.1, 5.1 (subsection)
  if (/^\d+[A-Z]\.\d+/.test(t)) return 3;  // 4A.1, 4A.18 (sub-subsection)
  if (/^\d+[A-Z]\.\s/.test(t)) return 2;   // 4A., 4B. (ICP card)
  if (/^[A-Z]\.\s/.test(t)) return 3;      // A., B. (appendix)
  if (/^(Executive Summary(\s*\(|$)|Table of Contents|Document Control & Approval|Sign-off|Prepared for)/.test(t)) return 1;
  if (isLevel1Section(t)) return 1;         // 1. SBU & Brand Snapshot (known title)
  return 0;
}

var LEVEL1_SECTIONS = [
  "SBU & Brand Snapshot",
  "Market Context & Segmentation Logic",
  "ICP Summary Matrix",
  "ICP Profile Cards",
  "ICP Prioritisation Scorecard",
  "Demographic \u00d7 Product Fit Matrix",
  "Anti-ICP",
  "Cross-SBU Synergy Opportunities",
  "ICP Capability Maturity Self-Assessment",
  "Roles & Accountability",
  "ICP Gap Register",
  "ICP Action Plan",
  "Quality Checklist"
];

function isLevel1Section(t) {
  var m = t.match(/^\d+\.\s*(.+)$/);
  if (!m) return false;
  var title = m[1];
  for (var i = 0; i < LEVEL1_SECTIONS.length; i += 1) {
    if (title.indexOf(LEVEL1_SECTIONS[i]) === 0) return true;
  }
  return false;
}

function normalizeRaw(text) {
  return text
    .replace(/\[Evidence required\]/g, "[No data Provided]")
    .replace(/\[Confirm\]/g, "[No data Provided]")
    .replace(/\[Not sized\]/g, "[No data Provided]")
    .replace(/Not set until baseline/g, "[No data Provided]")
    .replace(/Not provided/g, "[No data Provided]")
    .replace(/Not disclosed/g, "[No data Provided]")
    .replace(/Not stated/g, "[No data Provided]")
    .replace(/Not populated/g, "[No data Provided]")
    .replace(/Not sized/g, "[No data Provided]");
}

// A cell that looks like a column header (short noun phrase, no sentence
// punctuation, not a value/code/acronym).
function isHeaderCell(c) {
  const t = c.trim();
  if (!t) return false;
  if (/[.;:]$/.test(t)) return false;
  if (/^(Y|N|-|—|Yes|No|Pass|Fail|N\/A|NA)$/i.test(t)) return false;
  if (/^\d/.test(t) || /^[~\u2264\u2265<>]/.test(t)) return false;
  if (/^BDT|^Tk\s/i.test(t) || /^Est\./i.test(t)) return false;
  if (/ICP-\d/.test(t) || /^[A-Z]{2,8}-\d/.test(t)) return false;
  if (/^[A-Z0-9 &/()\-]{1,6}$/.test(t) && /[A-Z]{2}/.test(t) && !/[a-z]/.test(t)) return false;
  return t.length <= 40;
}

function isHeadingText(c) {
  const t = c.trim();
  return /^\d+\.\d+/.test(t) || /^\d+[A-Z]\.\s/.test(t) || /^\d+\.\s/.test(t) || /^Appendix/i.test(t);
}

// Empty cells are treated as acceptable inside a header row (a lost column name).
function isHeaderCell(c) {
  const t = c.trim();
  if (!t) return true;
  if (/[.;:]$/.test(t)) return false;
  if (/^(Y|N|-|—|Yes|No|Pass|Fail|N\/A|NA|Pending)$/i.test(t)) return false;
  if (/^\d/.test(t) || /^[~\u2264\u2265<>]/.test(t)) return false;
  if (/^v\d+\.\d+/i.test(t)) return false;              // v1.0 (version)
  if (/^\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}/.test(t)) return false; // 27/11/2026 (date)
  if (/^BDT|^Tk\s/i.test(t) || /^Est\./i.test(t)) return false;
  if (/ICP-\d/.test(t) || /^[A-Z]{2,8}-\d/.test(t)) return false;
  // sign-off table data cells: "Role (Stage)" and "Name – Company"
  if (/\((Prepared|Reviewed|Validated|Endorsed|Approved|Authorised)\)/i.test(t)) return false;
  if (/\s[–—-]\s/.test(t)) return false;
  if (/^[A-Z0-9 &/()\-]{1,6}$/.test(t) && /[A-Z]{2}/.test(t) && !/[a-z]/.test(t)) return false;
  return t.length <= 40;
}

function isHeadingText(c) {
  const t = c.trim();
  return /^\d+\.\d+/.test(t) || /^\d+[A-Z]\.\s/.test(t) || /^\d+\.\s/.test(t) || /^Appendix/i.test(t);
}

// Detect a multi-column table. Returns column count N (>=3) or 0.
// Strategy: header row = first N cells (all header-like). Then the remaining
// cells must form clean rows of N (divisibility) OR, failing that, we prefer
// the header-scan length when divisibility is only slightly off (stray cell).
function detectTableCols(cells) {
  const T = cells.length;
  if (T < 6) return 0;
  // candidates where first N cells are header-like
  for (let N = Math.min(12, T - 1); N >= 3; N--) {
    let hok = true;
    for (let j = 0; j < N; j++) if (!isHeaderCell(cells[j])) { hok = false; break; }
    if (!hok) continue;
    // a header row must not end with an empty cell (sparse sign-off tables)
    if (cells[N - 1].trim() === "") continue;
    const dataLen = T - N;
    if (dataLen < N) continue;
    if (dataLen % N === 0) {
      // require at least one real (non-header, non-empty) body cell
      let hasBody = false;
      for (let j = N; j < T; j++) {
        const t = cells[j].trim();
        if (t && !isHeaderCell(cells[j])) { hasBody = true; break; }
      }
      if (hasBody) return N;
    }
  }
  return 0;
}

function parse(text) {
  const blocks = [];
  const lines = text.split(/\r?\n/).map((raw) => {
    const m = raw.match(/^(\t*)(.*)$/);
    return { depth: m[1].length, text: m[2].replace(/\s+$/, "") };
  });

  const groups = [];
  let cur = null;
  for (const r of lines) {
    if (r.depth === 0) {
      if (r.text.trim() === "") { if (cur) { groups.push(cur); cur = null; } continue; }
      if (cur) groups.push(cur);
      cur = { cells: [r.text] };
    } else {
      if (cur) cur.cells.push(r.text);
      else cur = { cells: [r.text] };
    }
  }
  if (cur) groups.push(cur);

  for (const g of groups) {
    const cells = g.cells;
    const first = cells[0].trim();
    const hl = headingLevel(first);
    if (hl) {
      blocks.push({ t: "h", level: hl, text: first });
      const rest = cells.slice(1);
      if (!rest.length) continue;
      pushGroup(blocks, rest);
      continue;
    }
    pushGroup(blocks, cells);
  }
  return blocks;
}

function pushGroup(blocks, cells) {
  // strip trailing empty cells and heading-like cells (leaked from next section)
  while (cells.length && cells[cells.length - 1].trim() === "") cells.pop();
  while (cells.length && isHeadingText(cells[cells.length - 1])) cells.pop();

  const N = detectTableCols(cells);
  if (N >= 3) {
    const rows = [];
    for (let i = N; i < cells.length; i += N) {
      const row = cells.slice(i, i + N);
      if (row.length === N) rows.push(row);
    }
    blocks.push({ t: "table", columns: N, header: cells.slice(0, N), rows });
    return;
  }
  if (!cells.length) return;
  if (cells.length >= 2) {
    const label = cells[0].trim();
    const values = cells.slice(1).map((c) => c.trim()).filter((v) => v.length > 0);
    blocks.push({ t: "f", label, values });
    return;
  }
  blocks.push({ t: "f", label: cells[0].trim(), values: [] });
}

const profiles = {};
let available = 0;
for (const sbu of DASHBOARD_DATA.sbus) {
  const file = path.join(srcDir, sbu.code + ".txt");
  if (!fs.existsSync(file)) {
    profiles[sbu.code] = { available: false, blocks: [] };
    continue;
  }
  const blocks = parse(normalizeRaw(fs.readFileSync(file, "utf8")));
  profiles[sbu.code] = { available: true, blocks };
  available += 1;
  console.log("PARSED " + sbu.code + "  " + sbu.name + "  (" + blocks.length + " blocks)");
}

const out =
  "var FULL_PROFILES = " + JSON.stringify(profiles) + ";\n" +
  "if (typeof module !== 'undefined' && module.exports) { module.exports = FULL_PROFILES; }\n";

fs.writeFileSync(path.join(__dirname, "full-profiles.js"), out, "utf8");
console.log("\nWrote full-profiles.js — " + available + " of " + DASHBOARD_DATA.sbus.length + " SBUs available.");
