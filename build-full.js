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
  if (/^\d+[A-Z]\.\d+/.test(t)) return 3; // 4A.1
  if (/^\d+[A-Z]\.\s/.test(t)) return 2;  // 4A.
  if (/^[A-Z]\.\s/.test(t)) return 3;     // A.
  if (/^(Executive Summary(\s*\(|$)|Table of Contents|Document Control & Approval|Sign-off|Prepared for)/.test(t)) return 1;
  if (isLevel1Section(t)) return 1;        // 1. SBU & Brand Snapshot (known title)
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

function parse(text) {
  const blocks = [];
  let cur = null;
  let expectValue = true; // first tab after a label = value; then alternate label/value

  const flush = () => {
    if (cur) {
      const values = cur.values.filter((v) => v.trim().length > 0);
      if (cur.label || values.length) {
        blocks.push({ t: "f", label: cur.label, values });
      }
      cur = null;
    }
    expectValue = true;
  };

  for (const raw of text.split(/\r?\n/)) {
    const isTab = raw[0] === "\t";
    const line = raw.replace(/^\t+/, "").trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }

    const hl = !isTab ? headingLevel(line.trim()) : 0;
    if (hl) {
      flush();
      blocks.push({ t: "h", level: hl, text: line.trim() });
      continue;
    }

    if (!isTab) {
      flush();
      cur = { label: line.trim(), values: [] };
      expectValue = true;
    } else if (expectValue) {
      if (!cur) cur = { label: "", values: [] };
      cur.values.push(line.trim());
      expectValue = false;
    } else {
      // alternating: this tab line is actually a new label (or heading) in a flattened table
      flush();
      const hl2 = headingLevel(line.trim());
      if (hl2) {
        blocks.push({ t: "h", level: hl2, text: line.trim() });
        expectValue = true;
      } else {
        cur = { label: line.trim(), values: [] };
        expectValue = true;
      }
    }
  }
  flush();
  return blocks;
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
