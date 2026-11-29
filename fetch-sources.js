/**
 * fetch-sources.js — refresh the local copy of each SBU's live Google Doc.
 *
 * Usage:
 *   node fetch-sources.js
 *
 * Reads the sourceUrl of every SBU in data.js, downloads the document as
 * plain text via the Google Docs export endpoint, and saves it to
 * ./sources/<CODE>.txt for re-extraction.
 *
 * When an SBU edits their Google Doc, re-run this script, review the
 * changed .txt file, update that SBU's entry in data.js, then re-push.
 *
 * Note: a document is only exportable if it is shared "Anyone with the link".
 * Documents that fail here must be fetched manually and dropped into ./sources.
 */
const fs = require("fs");
const path = require("path");
const { DASHBOARD_DATA } = require("./data.js");

const outDir = path.join(__dirname, "sources");
fs.mkdirSync(outDir, { recursive: true });

function docIdFromUrl(url) {
  const m = String(url).match(/\/document\/d\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}

(async () => {
  let ok = 0;
  let fail = 0;
  for (const sbu of DASHBOARD_DATA.sbus) {
    if (!sbu.sourceUrl) {
      console.log("SKIP  " + sbu.code + " (no sourceUrl)");
      continue;
    }
    const id = docIdFromUrl(sbu.sourceUrl);
    if (!id) {
      console.log("FAIL  " + sbu.code + " (cannot parse doc id)");
      fail++;
      continue;
    }
    const exportUrl = "https://docs.google.com/document/d/" + id + "/export?format=txt";
    try {
      const res = await fetch(exportUrl);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      const dest = path.join(outDir, sbu.code + ".txt");
      fs.writeFileSync(dest, text, "utf8");
      console.log("OK    " + sbu.code + "  " + sbu.name + "  ->  sources/" + sbu.code + ".txt  (" + text.length + " chars)");
      ok++;
    } catch (e) {
      console.log("FAIL  " + sbu.code + "  " + sbu.name + ": " + e.message);
      fail++;
    }
  }
  console.log("\nDone: " + ok + " fetched, " + fail + " failed.");
  if (fail) console.log("Failed docs are not publicly exportable — fetch them manually and place in ./sources.");
})();
