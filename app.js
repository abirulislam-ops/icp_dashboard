/*
 * AKIJ Resource - ICP Intelligence
 * Client-side rendering for the static dashboard. No dependencies.
 */

(function () {
  "use strict";

  var D = DASHBOARD_DATA;
  var app = document.getElementById("app");
  var crumb = document.getElementById("crumb");
  var modalRoot = document.getElementById("modalRoot");
  var sidebar = document.getElementById("sidebar");
  var sidebarScrim = document.getElementById("sidebarScrim");
  var menuBtn = document.getElementById("menuBtn");
  var lastFocus = null;

  var state = {
    sbuStatus: "all",
    sbuQuery: "",
    icpQuery: "",
    icpSbu: "all",
    icpType: "all",
    icpTier: "all",
    trackerStatus: "all",
    trackerQuery: "",
    gapPriority: "all"
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function icon(name, className) {
    return '<svg class="' + (className || "icon") + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

  var QUALITY_DIMS = ["ownership", "register", "depth", "prioritisation", "execution", "validation"];
  var DATA_DIMS = ["sizing", "revenue", "economics", "evidence"];

  function dimScore(sbu, keys) {
    var total = 0;
    keys.forEach(function (key) {
      total += sbu.dimensions[key].s;
    });
    return Math.round((total / keys.length) * 100);
  }

  function scoreOf(sbu) {
    return dimScore(sbu, QUALITY_DIMS);
  }

  function dataScoreOf(sbu) {
    return dimScore(sbu, DATA_DIMS);
  }

  function statusFor(score) {
    for (var i = 0; i < ICP_STATUS_TIERS.length; i += 1) {
      if (score >= ICP_STATUS_TIERS[i].min) return ICP_STATUS_TIERS[i];
    }
    return ICP_STATUS_TIERS[ICP_STATUS_TIERS.length - 1];
  }

  function hasDataGap(sbu) {
    // A "Data Gap" means the brand custodian supplied no revenue figure at all.
    return /no data provided|evidence required|not provided|not set|not disclosed|not stated|not populated/i
      .test(String(sbu.revenueTarget || ""));
  }

  function tierClass(tier) {
    if (tier === 1) return "tier1";
    if (tier === 2) return "tier2";
    if (tier === 3) return "tier3";
    return "enabler";
  }

  function evidenceClass(evidence) {
    if (evidence === "Strong") return "evidence-strong";
    if (evidence === "Partial") return "evidence-partial";
    return "evidence-limited";
  }

  function scoreClass(score) {
    if (score === 1) return "s1";
    if (score === 0.5) return "s05";
    return "s0";
  }

  function scoreLabel(score) {
    if (score === 1) return "Evidenced";
    if (score === 0.5) return "Partial";
    return "Missing";
  }

  function scoreMark(score) {
    if (score === 1) return "●";
    if (score === 0.5) return "◐";
    return "○";
  }

  function sbuById(id) {
    return D.sbus.filter(function (sbu) { return sbu.id === id; })[0];
  }

  function allIcps() {
    var rows = [];
    D.sbus.forEach(function (sbu) {
      sbu.icps.forEach(function (icp) {
        rows.push({
          icp: icp,
          sbuId: sbu.id,
          sbuName: sbu.name,
          sbuCode: sbu.code,
          sbuScore: scoreOf(sbu)
        });
      });
    });
    return rows;
  }

  function portfolioStats() {
    var scores = D.sbus.map(scoreOf);
    var average = Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length);
    var counts = { complete: 0, substantial: 0, partial: 0, incomplete: 0 };
    var icps = 0;
    var tier1 = 0;
    var tier1Sbus = 0;
    var enablers = 0;

    D.sbus.forEach(function (sbu) {
      var score = scoreOf(sbu);
      counts[statusFor(score).key] += 1;
      icps += sbu.icps.length;
      var sbuTier1 = sbu.icps.filter(function (icp) { return icp.tier === 1; }).length;
      tier1 += sbuTier1;
      if (sbuTier1 > 0) tier1Sbus += 1;
      enablers += sbu.icps.filter(function (icp) { return icp.type === "Enabler"; }).length;
    });

    return {
      submitted: D.sbus.length,
      average: average,
      counts: counts,
      icps: icps,
      tier1: tier1,
      tier1Sbus: tier1Sbus,
      enablers: enablers,
      below70: counts.partial + counts.incomplete
    };
  }

  function ring(score, options) {
    options = options || {};
    var status = statusFor(score);
    var radius = 44;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference * (1 - score / 100);
    var label = options.label || "complete";
    var sizeClass = options.size === "sm" ? " ring-sm" : "";
    return (
      '<div class="ring ' + status.className + sizeClass + '" role="img" aria-label="' + score + ' percent complete">' +
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<circle class="ring-track" cx="50" cy="50" r="' + radius + '"></circle>' +
          '<circle class="ring-fill" cx="50" cy="50" r="' + radius + '" ' +
            'stroke-dasharray="' + circumference.toFixed(2) + '" ' +
            'stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
        '</svg>' +
        '<div class="ring-center">' +
          '<span class="ring-value">' + score + '<small>%</small></span>' +
          '<span class="ring-label">' + esc(label) + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  function badgeStatus(score) {
    var status = statusFor(score);
    return '<span class="badge ' + status.className + '">' + status.label + '</span>';
  }

  function badgeTier(icp) {
    return '<span class="badge ' + tierClass(icp.tier) + '">' + esc(icp.tierLabel) + '</span>';
  }

  function badgeEvidence(evidence) {
    return '<span class="badge ' + evidenceClass(evidence) + '">' + esc(evidence) + "</span>";
  }

  function badgeType(type) {
    return '<span class="badge type">' + esc(type) + "</span>";
  }

  function badgePriority(priority) {
    var key = String(priority || "").toLowerCase();
    return '<span class="badge ' + key + '">' + esc(priority) + "</span>";
  }

  function dateValue(value) {
    var time = new Date(String(value || "")).getTime();
    return isNaN(time) ? 0 : time;
  }

  function emptyState(title, message) {
    return (
      '<div class="empty-state">' +
        icon("search") +
        "<h3>" + esc(title) + "</h3>" +
        "<p>" + esc(message) + "</p>" +
      "</div>"
    );
  }

  function csvCell(value) {
    var text = String(value == null ? "" : value).replace(/"/g, '""');
    return '"' + text + '"';
  }

  function downloadCSV(filename, headers, rows) {
    var lines = [headers.map(csvCell).join(",")].concat(
      rows.map(function (row) { return row.map(csvCell).join(","); })
    );
    var blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     Page header
     ------------------------------------------------------------------------ */

  function pageHead(eyebrow, title, subtitle, actions) {
    return (
      '<div class="page-head">' +
        '<div>' +
          '<div class="eyebrow">' + esc(eyebrow) + "</div>" +
          '<h1 class="page-title">' + title + "</h1>" +
          '<p class="page-sub">' + subtitle + "</p>" +
        "</div>" +
        (actions ? '<div class="head-actions">' + actions + "</div>" : "") +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------------
     Overview
     ------------------------------------------------------------------------ */

  function renderOverview() {
    var stats = portfolioStats();
    var statuses = [
      { key: "complete", label: "Complete" },
      { key: "substantial", label: "Substantially complete" },
      { key: "partial", label: "Partial" },
      { key: "incomplete", label: "Incomplete" }
    ];
    var statusSegments = statuses.map(function (item) {
      var count = stats.counts[item.key];
      return '<span class="status-seg ' + item.key + '" style="width:' + (count / stats.submitted * 100) + '%" title="' +
        item.label + ": " + count + '"></span>';
    }).join("");

    var legend = statuses.map(function (item) {
      return (
        '<div class="legend-item">' +
          '<span class="legend-dot ' + item.key + '"></span>' +
          esc(item.label) +
          "<b>" + stats.counts[item.key] + "</b>" +
        "</div>"
      );
    }).join("");

    var ranking = D.sbus.slice().sort(function (a, b) {
      return scoreOf(b) - scoreOf(a);
    }).map(function (sbu, index) {
      var score = scoreOf(sbu);
      var status = statusFor(score);
      return (
        '<a class="rank-row" href="#/sbu/' + sbu.id + '" aria-label="Open ' + esc(sbu.name) + '">' +
          '<span class="rank-num">' + String(index + 1).padStart(2, "0") + "</span>" +
          '<span class="rank-mono">' + esc(sbu.code) + "</span>" +
          '<span class="rank-name"><strong>' + esc(sbu.name) + "</strong><span>" + esc(sbu.sector) + " &middot; " + sbu.icps.length + " ICPs</span></span>" +
          '<span class="rank-bar"><i class="' + status.className + '" style="width:' + score + '%"></i></span>' +
          '<span class="rank-score">' + score + '<small>%</small></span>' +
          badgeStatus(score) +
          '<span class="rank-arrow">' + icon("arrow-right") + "</span>" +
        "</a>"
      );
    }).join("");

    var insights = D.portfolioNotes.map(function (note) {
      return (
        '<article class="insight">' +
          '<span class="insight-tag">' + esc(note.tag) + "</span>" +
          "<h3>" + esc(note.title) + "</h3>" +
          "<p>" + esc(note.body) + "</p>" +
        "</article>"
      );
    }).join("");

    var focus = allIcps().filter(function (row) {
      return row.icp.tier === 1;
    }).slice(0, 6).map(function (row) {
      return (
        '<button class="focus-card" type="button" data-action="open-icp" data-sbu="' + row.sbuId + '" data-code="' + esc(row.icp.code) + '">' +
          '<div class="focus-top">' +
            '<div><div class="focus-code">' + esc(row.icp.code) + '</div><div class="focus-name">' + esc(row.icp.name) + '</div><div class="focus-sbu">' + esc(row.sbuName) + "</div></div>" +
            badgeTier(row.icp) +
          "</div>" +
          '<div class="focus-stats">' +
            '<div class="focus-stat"><span>Revenue</span><b>' + esc(row.icp.revenue) + "</b></div>" +
            '<div class="focus-stat"><span>Share</span><b>' + esc(row.icp.share) + "</b></div>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    var latest = D.sbus.slice().sort(function (a, b) {
      return dateValue(b.submissionDate) - dateValue(a.submissionDate);
    }).slice(0, 5).map(function (sbu) {
      var score = scoreOf(sbu);
      return (
        '<a class="rank-row" href="#/sbu/' + sbu.id + '">' +
          '<span class="rank-num">' + icon("file", "icon") + "</span>" +
          '<span class="rank-mono">' + esc(sbu.code) + "</span>" +
          '<span class="rank-name"><strong>' + esc(sbu.name) + '</strong><span>' + esc(sbu.version) + " &middot; " + esc(sbu.submissionDate) + "</span></span>" +
          '<span class="rank-bar"><i class="' + statusFor(score).className + '" style="width:' + score + '%"></i></span>' +
          '<span class="rank-score">' + score + '<small>%</small></span>' +
          badgeStatus(score) +
          '<span class="rank-arrow">' + icon("arrow-right") + "</span>" +
        "</a>"
      );
    }).join("");

    return (
      '<section class="hero">' +
        '<div class="hero-content">' +
          '<span class="hero-eyebrow">ICP Management System &middot; ' + esc(D.meta.cycle) + "</span>" +
          "<h1>Who each SBU serves -<br>and <em>how ready</em> the answer is.</h1>" +
          "<p>A portfolio view of the " + stats.submitted + " SBU ideal customer profile submissions received for FY2026-27. " +
            "Every submission is assessed on the same six profile-quality dimensions, so completeness, evidence and decision-readiness can be compared - not just document length.</p>" +
          '<div class="hero-meta">' +
            '<span class="hero-tag"><b>' + stats.submitted + '</b> SBUs submitted</span>' +
            '<span class="hero-tag"><b>' + stats.icps + '</b> ICPs mapped</span>' +
            '<span class="hero-tag"><b>' + stats.tier1 + '</b> Tier 1 / priority</span>' +
            '<span class="hero-tag">Updated <b>29 Nov 2026</b></span>' +
          "</div>" +
        "</div>" +
        '<div class="hero-side">' +
          ring(stats.average, { label: "portfolio" }) +
          '<div class="hero-side-caption">' +
            "<strong>" + stats.average + "% average completeness</strong>" +
            "<span>Equal-weighted across 6 quality dimensions and " + stats.submitted + " submissions</span>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="kpi-grid">' +
        kpi("layers", "SBUs submitted", String(stats.submitted), "All " + stats.submitted + " SBUs have submitted their ICP pack") +
        kpi("users", "ICPs mapped", String(stats.icps), (stats.icps - stats.enablers) + " commercial + " + stats.enablers + " enabling audience") +
        kpi("target", "Tier 1 / priority", String(stats.tier1), "Across <b>" + stats.tier1Sbus + "</b> SBUs; AIR has none today") +
        kpi("check-square", "Average completeness", stats.average + "<small>%</small>", "Equal-weighted, 6 quality dimensions per SBU") +
        kpi("alert", "Need action", String(stats.below70), "<b>" + stats.counts.incomplete + " incomplete</b> + <b>" + stats.counts.partial + " partial</b>") +
      "</div>" +

      '<section class="section">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Submission health</h2><p class="section-note">Status is derived from the completeness score. A high score still requires management sign-off before an ICP can be treated as approved.</p></div>' +
          '<a class="section-link" href="#/gaps">See the gap analysis ' + icon("arrow-right") + "</a>" +
        "</div>" +
        '<div class="card card-pad status-card">' +
          "<div>" +
            '<div class="status-bar" role="img" aria-label="Submission status distribution">' + statusSegments + "</div>" +
            '<p class="status-caption">' + stats.submitted + " submissions: " + stats.counts.complete + " complete, " +
              stats.counts.substantial + " substantially complete, " + stats.counts.partial + " partial and " +
              stats.counts.incomplete + " incomplete.</p>" +
          "</div>" +
          '<div class="status-legend">' + legend + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">SBU completeness ranking</h2><p class="section-note">The strongest submissions reconcile a target, a customer set and an execution plan. The weakest have a taxonomy but no economics.</p></div>' +
        "</div>" +
        '<div class="card card-pad"><div class="rank-list">' + ranking + "</div></div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">What the portfolio is telling us</h2><p class="section-note">Four patterns that matter more than the average score.</p></div>' +
        "</div>" +
        '<div class="insight-grid">' + insights + "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Tier 1 and priority ICPs</h2><p class="section-note">Where the SBUs propose to invest, defend or build. Proposed and provisional tiers are shown as submitted.</p></div>' +
        "</div>" +
        '<div class="focus-grid">' + focus + "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="grid grid-2">' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3>Latest submissions</h3><p>Most recent documents received</p></div>' + icon("calendar") + "</div>" +
            '<div class="rank-list">' + latest + "</div>" +
          "</div>" +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3>How to read this dashboard</h3><p>Method, status and source</p></div>' + icon("info") + "</div>" +
            '<div class="check-list">' +
              '<div class="check-item good">' + icon("check") + "<span><b>6 quality dimensions, equal weight.</b> Each is scored 0 (missing), 0.5 (partial) or 1 (evidenced). The percentage is the weighted total.</span></div>" +
              '<div class="check-item good">' + icon("check") + "<span><b>Status tiers.</b> Complete is 85%+, substantially complete 70-84%, partial 50-69% and incomplete below 50%.</span></div>" +
              '<div class="check-item good">' + icon("check") + "<span><b>Not a substitute for approval.</b> A complete document still needs Sales Head review and SBU Head endorsement. Sign-off is a scored dimension.</span></div>" +
              '<div class="check-item good">' + icon("check") + "<span><b>Source.</b> " + stats.submitted + " ICP submissions received by 29 November 2026.</span></div>" +
            "</div>" +
            '<p class="small muted" style="margin-top:14px">Data is presented on each SBU\'s stated basis. Revenue figures are not summed across SBUs because GMV, net revenue, invoiced revenue and ABP revenue are not comparable. Where a submission supplied no figure, FY25-26 actuals are sourced from the ERP (iBOSDDD, Sales - Local/Foreign/Wastage).</p>' +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function kpi(iconName, label, value, sub) {
    return (
      '<div class="kpi">' +
        '<div class="kpi-label">' + icon(iconName) + esc(label) + "</div>" +
        '<div class="kpi-value">' + value + "</div>" +
        '<div class="kpi-sub">' + sub + "</div>" +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------------
     Submissions
     ------------------------------------------------------------------------ */

  function renderSubmissions() {
    var actions =
      '<button class="btn" type="button" data-action="export-sbus">' + icon("download") + "Export SBU summary</button>" +
      '<a class="btn btn-gold" href="#/tracker">' + icon("calendar") + "Submission tracker</a>";

    return (
      pageHead(
        "SBU submissions",
        D.sbus.length + " answers, five levels of readiness",
        "Every submitted SBU is shown with its completeness score, ICP count, Tier 1 focus and the first gap that stands between the document and a decision.",
        actions
      ) +
      '<div class="filter-bar">' +
        '<label class="search">' + icon("search") + '<input id="sbuSearch" type="search" placeholder="Search SBU, sector or custodian" aria-label="Search SBU submissions" value="' + esc(state.sbuQuery) + '"></label>' +
        '<div class="chips" id="sbuChips">' + sbuChips() + "</div>" +
        '<span class="result-count" id="sbuCount">' + filteredSbus().length + " of " + D.sbus.length + " SBUs</span>" +
      "</div>" +
      '<div id="sbuGridWrap">' + sbuGrid(filteredSbus()) + "</div>"
    );
  }

  function sbuChips() {
    var stats = portfolioStats();
    var items = [
      { key: "all", label: "All", count: stats.submitted },
      { key: "complete", label: "Complete", count: stats.counts.complete },
      { key: "substantial", label: "Substantially complete", count: stats.counts.substantial },
      { key: "partial", label: "Partial", count: stats.counts.partial },
      { key: "incomplete", label: "Incomplete", count: stats.counts.incomplete }
    ];
    return items.map(function (item) {
      return '<button class="chip ' + (state.sbuStatus === item.key ? "active" : "") + '" type="button" data-status="' + item.key + '">' +
        esc(item.label) + " <b>" + item.count + "</b></button>";
    }).join("");
  }

  function filteredSbus() {
    var query = state.sbuQuery.trim().toLowerCase();
    return D.sbus.filter(function (sbu) {
      var score = scoreOf(sbu);
      if (state.sbuStatus !== "all" && statusFor(score).key !== state.sbuStatus) return false;
      if (!query) return true;
      return [sbu.name, sbu.legalName, sbu.sector, sbu.custodian, sbu.head, sbu.code]
        .join(" ").toLowerCase().indexOf(query) !== -1;
    }).sort(function (a, b) { return scoreOf(b) - scoreOf(a); });
  }

  function sbuGrid(list) {
    if (!list.length) {
      return emptyState("No SBU matches that filter", "Clear the search or choose a different status.");
    }
    return '<div class="sbu-grid">' + list.map(function (sbu) {
      var score = scoreOf(sbu);
      var gap = sbu.gaps.filter(function (item) { return item.priority === "P0"; })[0] || sbu.gaps[0];
      var tier1 = sbu.icps.filter(function (icp) { return icp.tier === 1; }).length;
      return (
        '<a class="sbu-card" href="#/sbu/' + sbu.id + '">' +
          '<div class="sbu-top">' +
            '<span class="monogram">' + esc(sbu.code) + "</span>" +
            '<div class="sbu-title"><h3>' + esc(sbu.name) + "</h3><p>" + esc(sbu.sector) + " &middot; " + esc(sbu.legalName) + "</p></div>" +
            badgeStatus(score) +
          "</div>" +
          '<div class="sbu-mid">' +
            ring(score, { size: "sm", label: "complete" }) +
            '<div class="sbu-stats">' +
              '<div class="sbu-stat"><span>ICPs</span><b>' + sbu.icps.length + "</b></div>" +
              '<div class="sbu-stat"><span>Tier 1</span><b>' + tier1 + "</b></div>" +
              '<div class="sbu-stat"><span>FY27 target</span><b title="' + esc(sbu.revenueTarget) + '">' + esc(sbu.revenueTarget) + "</b></div>" +
            "</div>" +
          "</div>" +
          '<div class="sbu-gap">' + icon("alert") + "<span>" + esc(gap ? gap.title : "No gap recorded") + "</span></div>" +
          '<div class="sbu-foot"><span>' + esc(sbu.version) + " &middot; " + esc(sbu.submissionDate) + '</span><span class="view">View profile ' + icon("arrow-right") + "</span></div>" +
        "</a>"
      );
    }).join("") + "</div>";
  }

  function updateSbuResults() {
    var list = filteredSbus();
    var wrap = $("#sbuGridWrap");
    var count = $("#sbuCount");
    var chips = $("#sbuChips");
    if (wrap) wrap.innerHTML = sbuGrid(list);
    if (count) count.textContent = list.length + " of " + D.sbus.length + " SBUs";
    if (chips) chips.innerHTML = sbuChips();
    bindSbuChips();
  }

  function bindSbuChips() {
    $$("#sbuChips .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.sbuStatus = chip.getAttribute("data-status");
        updateSbuResults();
      });
    });
  }

  /* ------------------------------------------------------------------------
     SBU detail
     ------------------------------------------------------------------------ */

  function shareBar(share) {
    var m = String(share).match(/(\d+(?:\.\d+)?)\s*%/);
    if (!m) return "";
    var pct = Math.min(100, parseFloat(m[1]));
    return (
      '<div class="icp-card-bar">' +
        '<span class="icp-card-bar-label">Revenue share</span>' +
        '<div class="icp-card-bar-track"><i style="width:' + pct + '%"></i></div>' +
        '<span class="icp-card-bar-value">' + esc(share) + "</span>" +
      "</div>"
    );
  }

  function icpCard(icp) {
    return (
      '<article class="icp-card">' +
        '<header class="icp-card-head">' +
          '<div class="icp-card-code">' + esc(icp.code) + "</div>" +
          '<h3 class="icp-card-title">' + esc(icp.name) + "</h3>" +
          '<div class="icp-card-badges">' + badgeType(icp.type) + badgeTier(icp) + badgeEvidence(icp.evidence) + "</div>" +
        "</header>" +
        '<div class="icp-card-grid">' +
          modalField("Segment", icp.segment) +
          modalField("FY27 revenue", icp.revenue) +
          modalField("Growth / role", icp.growth) +
        "</div>" +
        shareBar(icp.share) +
        '<div class="icp-card-section"><h4>Hero products</h4><p>' + esc(icp.hero) + "</p></div>" +
        '<div class="icp-card-section"><h4>Key offer</h4><p>' + esc(icp.offer) + "</p></div>" +
      "</article>"
    );
  }

  var GENERIC_TEXT_RE = /complete this page last|a short, factual view|one-page overview|brings together|earns how much|demographics tell us who|fill this from research|record every gap|one gap per row|keep findings separate|fill every section|replace grey italic|one profile card per icp|separate b2c and b2b|every number needs a source|product fit must be specific|run the quality checklist|right-click the table|this template follows|complete this section last|instructions for brand custodians/i;

  function stripSlNo(text) {
    return String(text).replace(/^\d{1,2}\.\s+/, "");
  }

  function renderDocField(f) {
    var label = stripSlNo(f.label || "");
    var vals = (f.values || []).map(function (v) { return esc(stripSlNo(v)); }).join(" ").trim();
    if (!label && !vals) return "";
    if (label === "—" && (!vals || vals === "—")) return "";
    if (!vals) {
      if (GENERIC_TEXT_RE.test(label)) return "";
      return '<p class="icp-detail-para icp-detail-label">' + esc(label) + "</p>";
    }
    if (!label) return '<p class="icp-detail-para">' + vals + "</p>";
    return (
      '<div class="icp-detail-field">' +
        '<div class="icp-detail-key">' + esc(label) + "</div>" +
        '<div class="icp-detail-val">' + vals + "</div>" +
      "</div>"
    );
  }

  function isSkippedSection(text) {
    return false; // full document: include Gap Register, Action Plan, Quality Checklist (template sections 11–13)
  }

  function sectionKey(title) {
    var m = title.match(/^(\d+)\./);
    if (m) return "sec-" + m[1];
    return title.replace(/\d+$/, "").trim();
  }

  function sectionIcon(title) {
    if (/Executive Summary/i.test(title)) return "chart";
    if (/Brand Snapshot/i.test(title)) return "layers";
    if (/Market Context/i.test(title)) return "trend";
    if (/Summary Matrix/i.test(title)) return "grid";
    if (/Profile Cards/i.test(title)) return "users";
    if (/Prioritisation/i.test(title)) return "target";
    if (/Product Fit/i.test(title)) return "check-square";
    if (/Anti-ICP/i.test(title)) return "x";
    if (/Synergy/i.test(title)) return "shield";
    if (/Capability/i.test(title)) return "trend";
    if (/Accountability|RACI/i.test(title)) return "users";
    return "file";
  }

  function shortTitle(title) {
    return title.replace(/^\d+\.\s*/, "");
  }

  function renderKvTable(blocks) {
    var rows = blocks.map(function (b) {
      if (b.t === "h") return '<tr class="kv-head"><td colspan="2"><strong>' + esc(b.text) + '</strong></td></tr>';
      var label = stripSlNo(b.label || "");
      var vals = (b.values || []).map(function (v) { return esc(v); }).join(" ");
      if (!label && !vals) return "";
      if (GENERIC_TEXT_RE.test(label)) return "";
      if (!vals) return '<tr class="kv-head"><td colspan="2"><strong>' + esc(label) + '</strong></td></tr>';
      return '<tr><td class="kv-key">' + esc(label) + '</td><td class="kv-val">' + vals + '</td></tr>';
    }).join("");
    if (!rows) return "";
    return '<div class="table-wrap"><table class="data-table kv-table"><tbody>' + rows + '</tbody></table></div>';
  }

  function renderDocSections(sbu) {
    var fp = (typeof FULL_PROFILES !== "undefined" && FULL_PROFILES[sbu.code]) || null;
    if (!fp || !fp.available || !fp.blocks) return "";
    var blocks = fp.blocks;
    var sections = [];
    var cur = null;
    var started = false;

    blocks.forEach(function (b) {
      if (!started) {
        if (b.t === "h" && /^Document Control/i.test(b.text) && !/\s+\d+$/.test(b.text)) started = true;
        if (!started) return;
      }
      if (b.t === "h" && b.level === 1) {
        cur = null;
        if (!isSkippedSection(b.text)) {
          cur = { title: b.text, blocks: [] };
          sections.push(cur);
        }
        return;
      }
      if (cur) cur.blocks.push(b);
    });

    // Deduplicate sections (a populated table of contents lists every heading again).
    var byTitle = {};
    sections.forEach(function (sec) {
      var key = sectionKey(sec.title);
      if (!byTitle[key] || sec.blocks.length > byTitle[key].blocks.length) {
        byTitle[key] = sec;
      }
    });
    sections = Object.keys(byTitle).map(function (k) { return byTitle[k]; });

    // Skip the table of contents and generic template sections.
    sections = sections.filter(function (sec) {
      return !/Table of Contents|How to Use This Template|Key Definitions|Evidence & Governance Standards/i.test(sec.title);
    });

    sections.forEach(function (sec, i) { sec.id = "sbu-sec-" + i; });

    var nav = '<nav class="doc-nav"><div class="doc-nav-inner">' +
      sections.map(function (sec) {
        return '<button class="doc-nav-link" type="button" data-action="doc-scroll" data-target="' + sec.id + '">' + esc(shortTitle(sec.title)) + '</button>';
      }).join("") +
      '</div></nav>';

    var body = sections.map(function (sec) {
      var inner;
      if (/^Executive Summary/i.test(sec.title)) inner = execKpiCards(sbu) + renderKvTable(sec.blocks);
      else if (/^4\.\s+ICP Profile Cards/i.test(sec.title)) inner = renderIcpTabs(sec.blocks);
      else inner = renderDocBlocks(sec.blocks);
      return '<section class="doc-section" id="' + sec.id + '"><h2 class="doc-section-title">' + esc(sec.title) + '</h2>' + inner + '</section>';
    }).join("");

    return nav + body;
  }

  function renderDocBlocks(blocks) {
    var html = "";
    var inSub = false;
    var inSubSec = false;
    function closeSubSec() { if (inSubSec) { html += "</div>"; inSubSec = false; } }
    function closeSub() { closeSubSec(); if (inSub) { html += "</div>"; inSub = false; } }
    blocks.forEach(function (b) {
      if (b.t === "h") {
        if (b.level === 2) {
          closeSub();
          html += '<div class="doc-sub"><h4 class="doc-sub-title">' + esc(b.text) + '</h4><div class="doc-sub-body">';
          inSub = true;
        } else if (b.level === 3) {
          closeSubSec();
          html += '<div class="doc-subsec"><h5 class="doc-subsec-title">' + esc(b.text) + '</h5>';
          inSubSec = true;
        }
      } else if (b.t === "table") {
        html += renderDataTable(b);
      } else {
        html += renderDocField(b);
      }
    });
    closeSub();
    return html;
  }

  function renderDataTable(table) {
    if (!table.header || !table.rows || !table.rows.length) return "";
    var cols = table.columns || table.header.length;
    var headerCells = table.header.slice(0, cols);
    var html = '<div class="table-wrap"><table class="data-table">';
    html += '<thead><tr>' + headerCells.map(function (c) { return '<th>' + esc(stripSlNo(c || "")) + '</th>'; }).join("") + '</tr></thead><tbody>';
    html += table.rows.map(function (row) {
      return '<tr>' + row.slice(0, cols).map(function (c, ci) {
        var cell = stripSlNo(c == null ? "" : c);
        var cls = ci === 0 ? "tt-first" : "";
        // color-code H/M/L/X and RACI letters in cells
        var t = String(cell).trim();
        if (/^H$/i.test(t)) cls += " fit-h";
        else if (/^M$/i.test(t)) cls += " fit-m";
        else if (/^L$/i.test(t)) cls += " fit-l";
        else if (/^X$/i.test(t)) cls += " fit-x";
        else if (/^A\/?R?$/.test(t) || /^A\b/.test(t)) cls += " raci-a";
        else if (/^R\b/.test(t)) cls += " raci-r";
        else if (/^C\b/.test(t)) cls += " raci-c";
        else if (/^I\b/.test(t)) cls += " raci-i";
        return '<td class="' + cls + '">' + esc(cell) + '</td>';
      }).join("") + '</tr>';
    }).join("");
    html += '</tbody></table></div>';
    return html;
  }

  function renderRaciTable(blocks) {
    var fields = blocks.filter(function (b) { return b.t === "f"; });
    var cells = [];
    fields.forEach(function (f) {
      cells.push(stripSlNo(f.label || ""));
      cells.push((f.values && f.values[0]) ? f.values[0] : "");
    });
    var cols = 8; // Activity + 7 roles (standard RACI template)
    if (cells.length < cols * 2) return renderDocBlocks(blocks);
    var html = '<div class="table-wrap"><table class="data-table raci-table">';
    html += '<thead><tr>' + cells.slice(0, cols).map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>';
    for (var r = cols; r < cells.length; r += cols) {
      var row = cells.slice(r, r + cols);
      if (row.length < cols) continue;
      html += '<tr>' + row.map(function (c, ci) {
        if (ci === 0) return '<td class="raci-activity">' + esc(c) + '</td>';
        return '<td class="' + raciClass(c) + '">' + esc(c) + '</td>';
      }).join("") + '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function raciClass(text) {
    var t = String(text).trim();
    if (/^A\b/.test(t)) return "raci-a";
    if (/^R\b/.test(t)) return "raci-r";
    if (/^C\b/.test(t)) return "raci-c";
    if (/^I\b/.test(t)) return "raci-i";
    return "";
  }

  function renderIcpTabs(blocks) {
    var cards = [];
    var cur = null;
    blocks.forEach(function (b) {
      if (b.t === "h" && b.level === 2) {
        if (cur) cards.push(cur);
        cur = { title: b.text, blocks: [] };
      } else if (cur) {
        cur.blocks.push(b);
      }
    });
    if (cur) cards.push(cur);
    if (cards.length <= 1) return renderDocBlocks(blocks);

    var tabs = cards.map(function (c, i) {
      var m = c.title.match(/ICP-\d+/);
      var label = m ? m[0] : c.title.replace(/^\d+[A-Z]\.\s*/, "");
      return '<button class="icp-tab ' + (i === 0 ? "on" : "") + '" type="button" data-action="icp-tab" data-idx="' + i + '">' + esc(label) + "</button>";
    }).join("");

    var panels = cards.map(function (c, i) {
      return (
        '<div class="icp-tab-panel ' + (i === 0 ? "on" : "") + '" data-idx="' + i + '">' +
          '<h4 class="icp-tab-panel-title">' + esc(c.title) + "</h4>" +
          renderDocBlocks(c.blocks) +
        "</div>"
      );
    }).join("");

    return '<div class="icp-tabs">' + tabs + "</div>" + panels;
  }

  function execKpiCards(sbu) {
    var score = scoreOf(sbu);
    var tier1 = sbu.icps.filter(function (icp) { return icp.tier === 1; }).length;
    var cards = [
      [String(sbu.icps.length), "ICPs"],
      [String(tier1), "Tier 1 focus"],
      [sbu.revenueTarget, "FY27 target"],
      [sbu.revenueActual, "Last revenue"],
      [score + "%", "Quality score"],
      [dataScoreOf(sbu) + "%", "Data score"]
    ];
    return '<div class="exec-kpis">' + cards.map(function (item) {
      return '<div class="k"><b>' + esc(item[0]) + "</b><span>" + esc(item[1]) + "</span></div>";
    }).join("") + "</div>";
  }

  function renderSbuDetail(id) {
    var sbu = sbuById(id);
    if (!sbu) return notFound("That SBU is not in the submitted set.");

    if (sbu.id === "pharmacy" && typeof PHARMACY_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, PHARMACY_CONTENT);
    }
    if (sbu.id === "essential" && typeof ESSENTIAL_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, ESSENTIAL_CONTENT);
    }
    if (sbu.id === "ispat" && typeof ISPAT_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, ISPAT_CONTENT);
    }
    if (sbu.id === "enovar" && typeof ENOVAR_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, ENOVAR_CONTENT);
    }
    if (sbu.id === "air" && typeof AIR_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, AIR_CONTENT);
    }
    if (sbu.id === "nextjobz" && typeof NEXTJOBZ_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, NEXTJOBZ_CONTENT);
    }
    if (sbu.id === "benzol" && typeof BENZOL_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, BENZOL_CONTENT);
    }
    if (sbu.id === "orca" && typeof ORCA_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, ORCA_CONTENT);
    }
    if (sbu.id === "mediquip" && typeof MEDIQUIP_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, MEDIQUIP_CONTENT);
    }
    if (sbu.id === "bpl" && typeof BPL_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, BPL_CONTENT);
    }
    if (sbu.id === "apdl" && typeof APDL_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, APDL_CONTENT);
    }
    if (sbu.id === "mediplex" && typeof MEDIPLEX_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, MEDIPLEX_CONTENT);
    }
    if (sbu.id === "ibos" && typeof IBOS_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, IBOS_CONTENT);
    }
    if (sbu.id === "cement" && typeof CEMENT_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, CEMENT_CONTENT);
    }
    if (sbu.id === "readymix" && typeof READYMIX_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, READYMIX_CONTENT);
    }
    if (sbu.id === "automobile" && typeof AUTOMOBILE_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, AUTOMOBILE_CONTENT);
    }
    if (sbu.id === "feed" && typeof FEED_CONTENT !== "undefined") {
      return renderTemplateDetail(sbu, FEED_CONTENT);
    }

    var score = scoreOf(sbu);
    var status = statusFor(score);
    var docSections = renderDocSections(sbu);
    var actions = sbu.nextActions.map(function (item) {
      return '<div class="number-item">' + esc(item) + "</div>";
    }).join("");

    var chips = [
      esc(sbu.legalName),
      esc(sbu.version) + " &middot; " + esc(sbu.docStatus),
      "Submitted " + esc(sbu.submissionDate),
      status.label,
      "Internal &ndash; Restricted"
    ].map(function (c) { return '<span class="tpl-chip">' + c + "</span>"; }).join("");

    return (
      '<header class="tpl-header">' +
        '<a class="back-link" href="#/overview">' + icon("arrow-left") + "Overview</a>" +
        '<h1>' + esc(sbu.name) + " &mdash; Ideal Customer Profile Dashboard</h1>" +
        '<p>' + esc(sbu.sector) + " &middot; " + esc(sbu.period) + " &middot; Prepared for the Managing Director, AKIJ Resource</p>" +
        '<div class="tpl-chips">' + chips + "</div>" +
      "</header>" +

      '<div class="tpl-body">' +
        (sbu.sourceUrl ? '<div class="source-row"><a class="source-link" href="' + esc(sbu.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + icon("arrow-up-right") + "View source document</a></div>" : "") +
        docSections +
        '<section class="section">' +
          '<div class="split">' +
            '<div class="card card-pad"><div class="card-head"><div><h3>Next actions</h3><p>What management should ask for next</p></div>' + icon("target") + '</div><div class="number-list">' + (actions || '<p class="small muted">None recorded.</p>') + "</div></div>" +
          "</div>" +
        "</section>" +
      "</div>"
    );
  }

  function metaItem(label, value) {
    return '<div class="meta-item"><dt>' + esc(label) + "</dt><dd>" + esc(value) + "</dd></div>";
  }

  /* ------------------------------------------------------------------------
     Template-content dashboards (Pharmacy, Essential) — exact copy, navy/gold
     ------------------------------------------------------------------------ */

  var tmplContent = null;       // active content object ({ sections, icp, footer })
  var tmplState = { cur: "", tab: 0 };

  function tmplNavLabel(title) {
    return String(title).replace(/&amp;/g, "&").replace(/^\d+\.\s/, "");
  }

  function renderTemplateDetail(sbu, content) {
    tmplContent = content;
    if (!tmplState.cur || !content.icp[tmplState.cur]) {
      tmplState.cur = Object.keys(content.icp)[0] || "";
      tmplState.tab = 0;
    }
    var nav = '<nav class="doc-nav"><div class="doc-nav-inner">' +
      content.sections.map(function (sec) {
        return '<button class="doc-nav-link" type="button" data-action="doc-scroll" data-target="tmpl-' + sec.id + '">' + esc(tmplNavLabel(sec.t)) + '</button>';
      }).join("") +
      '</div></nav>';

    var body = content.sections.map(function (sec) {
      return '<section class="doc-section pharma-section" id="tmpl-' + sec.id + '">' +
        '<h2 class="doc-section-title">' + esc(tmplNavLabel(sec.t)) + '</h2>' +
        '<p class="pharma-sub">' + esc(sec.sub) + '</p>' +
        '<div class="pharma">' + sec.body + '</div>' +
      '</section>';
    }).join("");

    var chips = [
      esc(sbu.legalName),
      esc(sbu.version) + " &middot; " + esc(sbu.docStatus),
      "Submitted " + esc(sbu.submissionDate),
      "Internal &ndash; Restricted"
    ].map(function (c) { return '<span class="tpl-chip">' + c + "</span>"; }).join("");

    var footer = content.footer
      ? '<p class="pharma-footer">' + content.footer + '</p>'
      : "";

    return (
      '<header class="tpl-header">' +
        '<a class="back-link" href="#/overview">' + icon("arrow-left") + "Overview</a>" +
        '<h1>' + esc(sbu.name) + " &mdash; Ideal Customer Profile Dashboard</h1>" +
        '<p>' + (content.subtitle || "FY2026-27 &middot; Demographic Segmentation &amp; Product-Fit Plan &middot; Prepared for the Managing Director, AKIJ Resource") + '</p>' +
        '<div class="tpl-chips">' + chips + "</div>" +
      "</header>" +

      '<div class="tpl-body">' +
        (sbu.sourceUrl ? '<div class="source-row"><a class="source-link" href="' + esc(sbu.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + icon("arrow-up-right") + "View source document</a></div>" : "") +
        nav +
        body +
        footer +
      "</div>"
    );
  }

  function renderTmplCards() {
    if (!tmplContent) return "";
    var cur = tmplState.cur;
    var o = tmplContent.icp[cur];
    if (!o) return "";
    var ks = Object.keys(o.tabs);
    if (tmplState.tab >= ks.length) tmplState.tab = 0;
    var tabKey = ks[tmplState.tab];
    var icpBtns = Object.keys(tmplContent.icp).map(function (k) {
      return '<button class="pharma-tab ' + (k === cur ? "on" : "") + '" type="button" data-action="pharma-icp" data-code="' + k + '">' + esc(k) + "</button>";
    }).join("");
    var tabBtns = ks.map(function (k, i) {
      return '<button class="pharma-tab ' + (i === tmplState.tab ? "on" : "") + '" type="button" data-action="pharma-subtab" data-idx="' + i + '">' + esc(k) + "</button>";
    }).join("");
    return '<div class="pharma-tabs">' + icpBtns + '</div>' +
      '<div class="pharma-card-name"><b>' + esc(cur) + ' &middot; ' + esc(o.n) + '</b></div>' +
      '<div class="pharma-tabs">' + tabBtns + '</div>' +
      o.tabs[tabKey];
  }

  function bindTmplCards() {
    var host = document.getElementById("pharma-cards");
    if (!host) return;
    host.innerHTML = renderTmplCards();
  }

  /* ------------------------------------------------------------------------
     ICP library
     ------------------------------------------------------------------------ */

  function renderIcpLibrary() {
    var rows = filteredIcps();
    var sbuOptions = '<option value="all">All SBUs</option>' + D.sbus.map(function (sbu) {
      return '<option value="' + sbu.id + '"' + (state.icpSbu === sbu.id ? " selected" : "") + ">" + esc(sbu.name) + "</option>";
    }).join("");

    return (
      pageHead(
        "ICP library",
        "Every customer the portfolio has named",
        "All " + allIcps().length + " ICPs across the " + D.sbus.length + " submitted SBUs, searchable by SBU, buyer type and priority. Proposed and provisional tiers are shown as submitted.",
        '<button class="btn" type="button" data-action="export-icps">' + icon("download") + "Export filtered ICPs</button>"
      ) +
      '<div class="filter-bar">' +
        '<label class="search">' + icon("search") + '<input id="icpSearch" type="search" placeholder="Search ICP, persona, segment or SBU" aria-label="Search ICPs" value="' + esc(state.icpQuery) + '"></label>' +
        '<select class="select" id="icpSbu" aria-label="Filter by SBU">' + sbuOptions + "</select>" +
        '<select class="select" id="icpType" aria-label="Filter by buyer type">' +
          '<option value="all"' + (state.icpType === "all" ? " selected" : "") + ">All types</option>" +
          '<option value="B2C"' + (state.icpType === "B2C" ? " selected" : "") + ">B2C</option>" +
          '<option value="B2B"' + (state.icpType === "B2B" ? " selected" : "") + ">B2B</option>" +
          '<option value="Enabler"' + (state.icpType === "Enabler" ? " selected" : "") + ">Enabler</option>" +
        "</select>" +
        '<select class="select" id="icpTier" aria-label="Filter by tier">' +
          '<option value="all"' + (state.icpTier === "all" ? " selected" : "") + ">All tiers</option>" +
          '<option value="1"' + (state.icpTier === "1" ? " selected" : "") + ">Tier 1</option>" +
          '<option value="2"' + (state.icpTier === "2" ? " selected" : "") + ">Tier 2</option>" +
          '<option value="3"' + (state.icpTier === "3" ? " selected" : "") + ">Tier 3</option>" +
          '<option value="0"' + (state.icpTier === "0" ? " selected" : "") + ">Enabler</option>" +
          '<option value="pending"' + (state.icpTier === "pending" ? " selected" : "") + ">Pending</option>" +
        "</select>" +
        '<span class="result-count" id="icpCount">' + rows.length + " of " + allIcps().length + " ICPs</span>" +
      "</div>" +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>ICP</th><th>SBU</th><th>Type</th><th>Priority</th><th>Segment</th><th>FY27 revenue</th><th>Share</th><th>Evidence</th></tr></thead><tbody id="icpTableBody">' + icpRows(rows) + "</tbody></table></div>"
    );
  }

  function filteredIcps() {
    var query = state.icpQuery.trim().toLowerCase();
    return allIcps().filter(function (row) {
      var icp = row.icp;
      if (state.icpSbu !== "all" && row.sbuId !== state.icpSbu) return false;
      if (state.icpType === "B2C" && icp.type.indexOf("B2C") !== 0) return false;
      if (state.icpType === "B2B" && icp.type.indexOf("B2B") !== 0) return false;
      if (state.icpType === "Enabler" && icp.type !== "Enabler") return false;
      if (state.icpTier !== "all" && String(icp.tier) !== state.icpTier) return false;
      if (!query) return true;
      return [icp.code, icp.name, icp.type, icp.tierLabel, icp.segment, icp.revenue, row.sbuName]
        .join(" ").toLowerCase().indexOf(query) !== -1;
    });
  }

  function icpRows(list) {
    if (!list.length) {
      return '<tr><td colspan="8">' + emptyState("No ICP matches that filter", "Clear the search or choose a different SBU, type or tier.") + "</td></tr>";
    }
    return list.map(function (row) {
      var icp = row.icp;
      return (
        '<tr class="clickable" tabindex="0" data-action="open-icp" data-sbu="' + row.sbuId + '" data-code="' + esc(icp.code) + '" aria-label="Open ' + esc(icp.name) + '">' +
          '<td><div class="icp-code">' + esc(icp.code) + '</div><div class="icp-name">' + esc(icp.name) + "</div></td>" +
          '<td class="sbu-cell">' + esc(row.sbuName) + "</td>" +
          "<td>" + badgeType(icp.type) + "</td>" +
          "<td>" + badgeTier(icp) + "</td>" +
          '<td class="muted-cell">' + esc(icp.segment) + "</td>" +
          '<td class="num">' + esc(icp.revenue) + "</td>" +
          '<td class="num">' + esc(icp.share) + "</td>" +
          "<td>" + badgeEvidence(icp.evidence) + "</td>" +
        "</tr>"
      );
    }).join("");
  }

  function updateIcpResults() {
    var list = filteredIcps();
    var body = $("#icpTableBody");
    var count = $("#icpCount");
    if (body) body.innerHTML = icpRows(list);
    if (count) count.textContent = list.length + " of " + allIcps().length + " ICPs";
  }

  /* ------------------------------------------------------------------------
     Completeness and gaps
     ------------------------------------------------------------------------ */

  function renderGaps() {
    var dimsFor = function (keys) {
      return keys.map(function (key) {
        return ICP_DIMENSIONS.filter(function (d) { return d.key === key; })[0];
      });
    };
    var qualityDims = dimsFor(QUALITY_DIMS);

    var headerCells = qualityDims.map(function (dim) {
      return '<th title="' + esc(dim.description) + '">' + esc(dim.short) + "</th>";
    }).join("");

    var rows = D.sbus.slice().sort(function (a, b) { return scoreOf(b) - scoreOf(a); }).map(function (sbu) {
      var score = scoreOf(sbu);
      var dataScore = dataScoreOf(sbu);
      var cells = qualityDims.map(function (dim) {
        var value = sbu.dimensions[dim.key];
        return '<td><span class="matrix-cell ' + scoreClass(value.s) + '" title="' +
          esc(dim.label + ": " + value.s + " - " + value.note) + '" aria-label="' +
          esc(dim.label + ": " + scoreLabel(value.s)) + '">' + scoreMark(value.s) + "</span></td>";
      }).join("");
      return (
        '<tr>' +
          '<td class="matrix-sbu"><strong>' + esc(sbu.name) + "</strong><span>" + esc(sbu.code) + " &middot; " + sbu.icps.length + " ICPs</span></td>" +
          cells +
          '<td class="matrix-total"><b>' + score + "%</b>" + badgeStatus(score) + "</td>" +
          '<td class="matrix-data" title="Data completeness - sizing, revenue, economics, evidence"><b>' + dataScore + "%</b></td>" +
        "</tr>"
      );
    }).join("");

    var dimStats = qualityDims.map(function (dim) {
      var full = 0;
      var part = 0;
      var miss = 0;
      D.sbus.forEach(function (sbu) {
        var value = sbu.dimensions[dim.key].s;
        if (value === 1) full += 1;
        else if (value === 0.5) part += 1;
        else miss += 1;
      });
      return { dim: dim, full: full, part: part, miss: miss, gap: part + miss };
    }).sort(function (a, b) { return b.gap - a.gap; });

    var commonGaps = dimStats.map(function (stat) {
      return (
        '<div class="dimension-row">' +
          '<div class="dimension-head"><strong>' + esc(stat.dim.label) + '</strong><span class="dimension-score ' + (stat.gap === 0 ? "s1" : stat.full >= Math.ceil(D.sbus.length / 2) ? "s05" : "s0") + '">' + stat.gap + " of " + D.sbus.length + "</span></div>" +
          '<div class="dimension-bar"><i style="width:' + (stat.full / D.sbus.length * 100) + '%;background:var(--green)"></i></div>' +
          '<p class="dimension-note">' + stat.full + " fully evidenced, " + stat.part + " partial, " + stat.miss + " missing. " + esc(stat.dim.description) + "</p>" +
        "</div>"
      );
    }).join("");

    var gapList = filteredGaps();

    var missingBySbu = D.sbus.map(function (sbu) {
      return (
        '<div class="miss-sbu">' +
          '<div class="miss-sbu-head"><strong>' + esc(sbu.name) + "</strong><span>" + esc(sbu.code) + " &middot; " + sbu.missing.length + " items</span></div>" +
          '<div class="check-list">' + sbu.missing.map(function (m) {
            return '<div class="check-item miss">' + icon("x") + "<span>" + esc(m) + "</span></div>";
          }).join("") + "</div>" +
        "</div>"
      );
    }).join("");

    var dataGapRows = D.sbus.filter(hasDataGap).map(function (sbu) {
      var erpNote = sbu.revenueDb || "Not in ERP";
      return (
        '<div class="data-gap-row">' +
          '<span class="monogram">' + esc(sbu.code) + "</span>" +
          '<div class="data-gap-info"><strong>' + esc(sbu.name) + "</strong>" +
            '<p>' + esc(sbu.revenueNote) + "</p>" +
            '<p class="data-gap-erp">ERP FY25-26 revenue: <b>' + esc(erpNote) + "</b></p>" +
          "</div>" +
          '<a class="btn btn-sm" href="#/sbu/' + sbu.id + '">Open ' + icon("arrow-right") + "</a>" +
        "</div>"
      );
    }).join("");

    return (
      pageHead(
        "Gap analysis",
        "Every gap in one place",
        "All gaps, missing items and completeness scores consolidated across the " + D.sbus.length + " submitted SBUs. Use it to decide which SBU needs a conversation, a data request or a re-submission.",
        '<button class="btn" type="button" data-action="export-gaps">' + icon("download") + "Export gap register</button>"
      ) +

      (dataGapRows ? '<section class="section">' +
        '<div class="section-head"><div><h2 class="section-title">Data gaps</h2><p class="section-note">SBUs where the brand custodian supplied no revenue figure in the submission. ERP actuals are shown alongside so a submission gap can be separated from a genuine absence of revenue.</p></div><span class="small muted">' + D.sbus.filter(hasDataGap).length + ' SBUs</span></div>' +
        '<div class="card card-pad"><div class="data-gap-list">' + dataGapRows + "</div></div>" +
      "</section>" : "") +

      '<div class="card card-pad" style="margin-bottom:18px">' +
        '<div class="section-head" style="margin-bottom:10px"><div><h2 class="section-title" style="font-size:21px">Completeness matrix</h2><p class="section-note">Completeness is the six profile-quality dimensions (ownership, register, depth, prioritisation, execution, validation). Data completeness covers sizing, revenue, economics and evidence. Hover a cell for the note.</p></div></div>' +
        '<div class="matrix-wrap"><table class="matrix"><thead><tr><th class="matrix-sbu-head">SBU</th>' + headerCells + "<th>Quality</th><th>Data</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
        '<div class="matrix-legend">' +
          '<span><i class="s1"></i> 1.0 - evidenced</span>' +
          '<span><i class="s05"></i> 0.5 - partial</span>' +
          '<span><i class="s0"></i> 0 - missing</span>' +
          '<span><b>Quality:</b> 6 profile dimensions. <b>Data:</b> sizing, revenue, economics, evidence.</span>' +
        "</div>" +
      "</div>" +

      '<section class="section">' +
        '<div class="section-head"><div><h2 class="section-title">Where the portfolio is weakest</h2><p class="section-note">Dimensions ranked by the number of SBUs that are not fully evidenced. A partial score is still a gap.</p></div></div>' +
        '<div class="card card-pad"><div class="dimension-grid">' + commonGaps + "</div></div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head"><div><h2 class="section-title">Portfolio gap register</h2><p class="section-note">All P0 and P1 gaps recorded by the SBUs, plus dashboard-assigned IDs where the source has no gap numbering.</p></div><span class="small muted" id="gapCount">' + gapList.length + " gaps</span></div>" +
        '<div class="filter-bar">' +
          '<div class="chips" id="gapChips">' + gapChips() + "</div>" +
          '<span class="result-count">P0 first; then P1 and P2</span>' +
        "</div>" +
        '<div class="card card-pad"><div class="gap-list" id="gapList">' + gapRows(gapList) + "</div></div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head"><div><h2 class="section-title">What is missing</h2><p class="section-note">Items flagged as missing or not-yet-supplied, grouped by SBU. These are the requests to send back to each custodian.</p></div></div>' +
        '<div class="missing-grid">' + missingBySbu + "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="card card-pad">' +
          '<div class="card-head"><div><h3>How the score works</h3><p>Six quality dimensions, equal weight, transparent rules</p></div>' + icon("info") + "</div>" +
          '<div class="grid grid-3">' +
            '<div class="panel"><b>0 - Missing</b><p class="small muted">No usable content, a blank template field or a claim with no evidence.</p></div>' +
            '<div class="panel"><b>0.5 - Partial</b><p class="small muted">The section exists but is incomplete, estimated without a source, or not reconciled.</p></div>' +
            '<div class="panel"><b>1 - Evidenced</b><p class="small muted">Complete, sourced and usable for a management decision, even if approval is still pending.</p></div>' +
          "</div>" +
          '<p class="small muted" style="margin-top:14px">Status thresholds: Complete 85%+, Substantially complete 70-84%, Partial 50-69%, Incomplete below 50%. Scores are rounded to the nearest whole percent. The assessment is based only on the documents received by 29 November 2026; it does not audit the underlying systems.</p>' +
        "</div>" +
      "</section>"
    );
  }

  function allGaps() {
    var rows = [];
    D.sbus.forEach(function (sbu) {
      sbu.gaps.forEach(function (gap) {
        rows.push({ gap: gap, sbu: sbu });
      });
    });
    return rows;
  }

  function filteredGaps() {
    return allGaps().filter(function (row) {
      return state.gapPriority === "all" || row.gap.priority === state.gapPriority;
    }).sort(function (a, b) {
      var order = { P0: 0, P1: 1, P2: 2 };
      var diff = (order[a.gap.priority] || 9) - (order[b.gap.priority] || 9);
      if (diff !== 0) return diff;
      return a.sbu.name.localeCompare(b.sbu.name);
    });
  }

  function gapChips() {
    var all = allGaps();
    var p0 = all.filter(function (row) { return row.gap.priority === "P0"; }).length;
    var p1 = all.filter(function (row) { return row.gap.priority === "P1"; }).length;
    var p2 = all.filter(function (row) { return row.gap.priority === "P2"; }).length;
    var items = [
      { key: "all", label: "All", count: all.length },
      { key: "P0", label: "P0", count: p0 },
      { key: "P1", label: "P1", count: p1 },
      { key: "P2", label: "P2", count: p2 }
    ];
    return items.map(function (item) {
      return '<button class="chip ' + (state.gapPriority === item.key ? "active" : "") + '" type="button" data-priority="' + item.key + '">' +
        esc(item.label) + " <b>" + item.count + "</b></button>";
    }).join("");
  }

  function gapRows(list) {
    if (!list.length) {
      return emptyState("No gaps at this priority", "Choose another priority filter.");
    }
    return list.map(function (row) {
      return (
        '<div class="gap-row">' +
          '<div class="gap-priority">' + badgePriority(row.gap.priority) + "</div>" +
          '<div class="gap-sbu">' + esc(row.sbu.name) + "<span>" + esc(row.sbu.code) + "</span></div>" +
          '<div class="gap-title">' + esc(row.gap.title) + "<code>" + esc(row.gap.id) + "</code></div>" +
          '<div class="gap-detail">' + esc(row.gap.detail) + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function updateGapResults() {
    var list = filteredGaps();
    var wrap = $("#gapList");
    var count = $("#gapCount");
    var chips = $("#gapChips");
    if (wrap) wrap.innerHTML = gapRows(list);
    if (count) count.textContent = list.length + " gaps";
    if (chips) chips.innerHTML = gapChips();
    bindGapChips();
  }

  function bindGapChips() {
    $$("#gapChips .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.gapPriority = chip.getAttribute("data-priority");
        updateGapResults();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Tracker
     ------------------------------------------------------------------------ */

  function renderTracker() {
    var stats = portfolioStats();
    var rows = filteredTracker();

    return (
      pageHead(
        "Submission tracker",
        "Forty-one SBUs, " + D.sbus.length + " answers",
        "The full portfolio, including the " + stats.pending + " SBUs that have not yet submitted. A later submission is added to data.js and scored automatically - no page rewrite is needed.",
        '<button class="btn" type="button" data-action="export-tracker">' + icon("download") + "Export tracker</button>"
      ) +

      '<div class="tracker-summary">' +
        "<div>" +
          '<div class="eyebrow" style="margin-bottom:4px">Cycle progress</div>' +
          "<h3 style=\"font-family:var(--display);font-size:21px;font-weight:600\">" + stats.submitted + " of " + stats.total + " SBUs have submitted an ICP pack</h3>" +
          '<div class="tracker-progress"><i style="width:' + (stats.submitted / stats.total * 100) + '%"></i></div>' +
          '<p class="small muted" style="margin-top:7px">' + Math.round(stats.submitted / stats.total * 100) + "% coverage. " + stats.pending + " SBUs remain outstanding for Cycle 1.</p>" +
        "</div>" +
        '<div class="tracker-stat"><b>' + stats.submitted + "</b><span>Submitted</span></div>" +
        '<div class="tracker-stat"><b>' + stats.pending + "</b><span>Pending</span></div>" +
        '<div class="tracker-stat"><b>' + stats.average + "%</b><span>Avg. score</span></div>" +
      "</div>" +

      '<div class="filter-bar" style="margin-top:18px">' +
        '<label class="search">' + icon("search") + '<input id="trackerSearch" type="search" placeholder="Search SBU, sector or scope" aria-label="Search tracker" value="' + esc(state.trackerQuery) + '"></label>' +
        '<div class="chips" id="trackerChips">' + trackerChips() + "</div>" +
        '<span class="result-count" id="trackerCount">' + rows.length + " of " + stats.total + " SBUs</span>" +
      "</div>" +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>SBU</th><th>Sector</th><th>Model</th><th>Status</th><th>Version / date</th><th>Completeness</th><th>Next step</th></tr></thead><tbody id="trackerBody">' + trackerRows(rows) + "</tbody></table></div>" +

      '<section class="section">' +
        '<div class="section-head"><div><h2 class="section-title">Adding a late submission</h2><p class="section-note">The dashboard is data-driven. A new SBU needs one object in data.js; the score, status, library and tracker update on the next load.</p></div></div>' +
        '<div class="howto">' +
          '<div class="howto-step"><span class="step-num">1</span><h3>Add the data object</h3><p>Copy an existing SBU object in <code>data.js</code>, change the identity, dimensions, ICPs and gaps. Use a stable <code>id</code> and a unique SBU <code>code</code>.</p></div>' +
          '<div class="howto-step"><span class="step-num">2</span><h3>Remove it from pending</h3><p>Delete the matching row from <code>DASHBOARD_DATA.pending</code>. The tracker count and progress bar recalculate automatically.</p></div>' +
          '<div class="howto-step"><span class="step-num">3</span><h3>Score and review</h3><p>Score each dimension 0, 0.5 or 1. The percentage and status are derived. Get Sales Head review and SBU Head endorsement before calling it approved.</p></div>' +
        "</div>" +
        '<pre class="code">' + esc([
          "{",
          '  id: "new-sbu",',
          '  code: "NSB",',
          '  name: "New SBU",',
          '  legalName: "Legal entity",',
          '  sector: "Sector",',
          '  custodian: "Name, role",',
          '  head: "Name, role",',
          '  submissionDate: "30 Nov 2026",',
          '  version: "v1.0",',
          '  docStatus: "Draft",',
          '  revenueBasis: "Net revenue",',
          '  revenueActual: "...",',
          '  revenueTarget: "...",',
          '  dimensions: {',
          '    ownership: { s: 1, note: "..." },',
          '    register: { s: 1, note: "..." },',
          '    depth: { s: 0.5, note: "..." },',
          '    sizing: { s: 0, note: "..." },',
          '    revenue: { s: 0.5, note: "..." },',
          '    economics: { s: 0, note: "..." },',
          '    evidence: { s: 0.5, note: "..." },',
          '    prioritisation: { s: 0.5, note: "..." },',
          '    execution: { s: 0.5, note: "..." },',
          '    validation: { s: 0, note: "..." }',
          "  },",
          '  icps: [ /* one object per ICP */ ],',
          '  strengths: [ /* ... */ ],',
          '  gaps: [ /* { id, priority, title, detail } */ ],',
          '  missing: [ /* ... */ ],',
          '  evidence: [ /* ... */ ],',
          '  nextActions: [ /* ... */ ]',
          "}"
        ].join("\n")) + "</pre>" +
        '<p class="small muted" style="margin-top:10px">The source DOCX stays in the internal <code>Resources</code> folder and is not published. Only the structured dashboard data is committed.</p>' +
      "</section>"
    );
  }

  function trackerRowsData() {
    var rows = [];
    D.sbus.forEach(function (sbu) {
      rows.push({
        kind: "submitted",
        name: sbu.name,
        sector: sbu.sector,
        model: sbu.icps.map(function (icp) { return icp.type; }).filter(function (value, index, self) { return self.indexOf(value) === index; }).join(" / "),
        status: statusFor(scoreOf(sbu)).label,
        statusKey: statusFor(scoreOf(sbu)).key,
        meta: sbu.version + " - " + sbu.submissionDate,
        score: scoreOf(sbu),
        id: sbu.id,
        note: ""
      });
    });
    D.pending.forEach(function (item) {
      rows.push({
        kind: "pending",
        name: item.name,
        sector: item.sector,
        model: item.model,
        status: "Not submitted",
        statusKey: "pending",
        meta: "Awaiting ICP pack",
        score: null,
        id: "",
        note: item.note
      });
    });
    return rows;
  }

  function filteredTracker() {
    var query = state.trackerQuery.trim().toLowerCase();
    return trackerRowsData().filter(function (row) {
      if (state.trackerStatus === "submitted" && row.kind !== "submitted") return false;
      if (state.trackerStatus === "pending" && row.kind !== "pending") return false;
      if (!query) return true;
      return [row.name, row.sector, row.model, row.note].join(" ").toLowerCase().indexOf(query) !== -1;
    }).sort(function (a, b) {
      if (a.kind !== b.kind) return a.kind === "submitted" ? -1 : 1;
      if (a.kind === "submitted") return b.score - a.score;
      return a.name.localeCompare(b.name);
    });
  }

  function trackerChips() {
    var stats = portfolioStats();
    var items = [
      { key: "all", label: "All", count: stats.total },
      { key: "submitted", label: "Submitted", count: stats.submitted },
      { key: "pending", label: "Pending", count: stats.pending }
    ];
    return items.map(function (item) {
      return '<button class="chip ' + (state.trackerStatus === item.key ? "active" : "") + '" type="button" data-status="' + item.key + '">' +
        esc(item.label) + " <b>" + item.count + "</b></button>";
    }).join("");
  }

  function trackerRows(list) {
    if (!list.length) {
      return '<tr><td colspan="7">' + emptyState("No SBU matches that filter", "Clear the search or choose a different status.") + "</td></tr>";
    }
    return list.map(function (row) {
      if (row.kind === "submitted") {
        return (
          '<tr class="clickable" tabindex="0" data-action="open-sbu" data-id="' + row.id + '" aria-label="Open ' + esc(row.name) + '">' +
            '<td><div class="icp-name">' + esc(row.name) + '</div><div class="tiny muted">' + esc(row.id.toUpperCase()) + "</div></td>" +
            '<td class="sbu-cell">' + esc(row.sector) + "</td>" +
            '<td class="sbu-cell">' + esc(row.model) + "</td>" +
            '<td><span class="badge ' + row.statusKey + '">' + esc(row.status) + "</span></td>" +
            '<td class="sbu-cell">' + esc(row.meta) + "</td>" +
            '<td class="num">' + row.score + "%</td>" +
            '<td><span class="view" style="color:var(--gold);font-weight:700;font-size:10px">Open profile</span></td>' +
          "</tr>"
        );
      }
      return (
        '<tr class="pending-row">' +
          '<td><div class="icp-name">' + esc(row.name) + '</div><div class="tiny muted">' + esc(row.note) + "</div></td>" +
          '<td class="sbu-cell">' + esc(row.sector) + "</td>" +
          '<td class="sbu-cell">' + esc(row.model) + "</td>" +
          '<td><span class="status-inline pending"><span class="dot"></span>Not submitted</span></td>' +
          '<td class="sbu-cell">' + esc(row.meta) + "</td>" +
          '<td class="num muted">-</td>' +
          '<td class="sbu-cell">Awaiting ICP pack</td>' +
        "</tr>"
      );
    }).join("");
  }

  function updateTrackerResults() {
    var list = filteredTracker();
    var body = $("#trackerBody");
    var count = $("#trackerCount");
    var chips = $("#trackerChips");
    if (body) body.innerHTML = trackerRows(list);
    if (count) count.textContent = list.length + " of " + portfolioStats().total + " SBUs";
    if (chips) chips.innerHTML = trackerChips();
    bindTrackerChips();
  }

  function bindTrackerChips() {
    $$("#trackerChips .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.trackerStatus = chip.getAttribute("data-status");
        updateTrackerResults();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modal
     ------------------------------------------------------------------------ */

  function openIcpModal(sbuId, code) {
    var sbu = sbuById(sbuId);
    if (!sbu) return;
    var icp = sbu.icps.filter(function (item) { return item.code === code; })[0];
    if (!icp) return;
    lastFocus = document.activeElement;

    modalRoot.innerHTML = (
      '<div class="modal-backdrop" data-action="close-modal">' +
        '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
          '<div class="modal-head">' +
            '<button class="modal-close" type="button" data-action="close-modal" aria-label="Close ICP detail">' + icon("x") + "</button>" +
            '<div class="modal-code">' + esc(icp.code) + " &middot; " + esc(sbu.name) + "</div>" +
            '<h2 class="modal-title" id="modalTitle">' + esc(icp.name) + "</h2>" +
            '<p class="modal-sub">' + esc(sbu.legalName) + " &middot; " + esc(sbu.sector) + "</p>" +
            '<div class="modal-badges">' + badgeType(icp.type) + badgeTier(icp) + badgeEvidence(icp.evidence) + "</div>" +
          "</div>" +
          '<div class="modal-body">' +
            '<div class="modal-grid">' +
              modalField("Segment", icp.segment) +
              modalField("FY27 revenue", icp.revenue) +
              modalField("Revenue share", icp.share) +
              modalField("Growth / role", icp.growth) +
              modalField("Priority", icp.tierLabel) +
              modalField("Evidence strength", icp.evidence) +
            "</div>" +
            '<div class="modal-section"><h3>Hero products</h3><p>' + esc(icp.hero) + "</p></div>" +
            '<div class="modal-section"><h3>Key offer</h3><p>' + esc(icp.offer) + "</p></div>" +
            '<div class="modal-section"><h3>Revenue basis</h3><p>' + esc(sbu.revenueBasis) + ". " + esc(sbu.revenueNote) + "</p></div>" +
            '<div class="modal-foot"><span>Source: ' + esc(sbu.sourceDoc) + "</span>" +
              '<a class="btn btn-gold btn-sm" href="#/sbu/' + sbu.id + '">Open SBU profile ' + icon("arrow-right") + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );

    document.body.classList.add("modal-open");
    var close = $(".modal-close");
    if (close) close.focus();
  }

  function modalField(label, value) {
    return '<div class="modal-field"><dt>' + esc(label) + "</dt><dd>" + esc(value) + "</dd></div>";
  }

  function closeModal() {
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
      lastFocus = null;
    }
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */

  function parseRoute() {
    var hash = (location.hash || "#/overview").replace(/^#\/?/, "");
    var parts = hash.split("/");
    return { page: parts[0] || "overview", param: parts[1] || "" };
  }

  function setActiveNav(route) {
    $$(".nav-link").forEach(function (link) {
      var routeAttr = link.getAttribute("data-route");
      if (route.page === "sbu" && routeAttr === "sbu") {
        link.classList.toggle("active", link.getAttribute("data-id") === route.param);
      } else {
        link.classList.toggle("active", routeAttr === route.page);
      }
    });
  }

  function setCrumb(route) {
    var labels = {
      overview: "Portfolio overview",
      gaps: "Gap analysis"
    };
    if (route.page === "sbu") {
      var sbu = sbuById(route.param);
      crumb.innerHTML = 'SBU ICP profiles <span class="sep">/</span> <strong>' + esc(sbu ? sbu.name : "Unknown SBU") + "</strong>";
    } else {
      crumb.innerHTML = "<strong>" + (labels[route.page] || "Portfolio overview") + "</strong>";
    }
  }

  function notFound(message) {
    return (
      '<div class="empty-state" style="margin-top:40px">' +
        icon("alert") +
        "<h3>Page not found</h3>" +
        "<p>" + esc(message) + '</p><p style="margin-top:14px"><a class="btn btn-gold" href="#/overview">Back to overview</a></p>' +
      "</div>"
    );
  }

  function render() {
    closeModal();
    var route = parseRoute();
    var html = "";

    if (route.page === "overview") html = renderOverview();
    else if (route.page === "sbu") html = renderSbuDetail(route.param);
    else if (route.page === "gaps") html = renderGaps();
    else html = notFound("The page you asked for does not exist.");

    app.innerHTML = html;
    setActiveNav(route);
    setCrumb(route);
    document.title = "AKIJ Resource | " + (route.page === "sbu" && sbuById(route.param) ? sbuById(route.param).name : (route.page.charAt(0).toUpperCase() + route.page.slice(1)));
    bindPageEvents();
    bindTmplCards();
    closeSidebar();
    window.scrollTo(0, 0);
  }

  function bindPageEvents() {
    var sbuSearch = $("#sbuSearch");
    if (sbuSearch) {
      sbuSearch.addEventListener("input", function (event) {
        state.sbuQuery = event.target.value;
        updateSbuResults();
      });
      bindSbuChips();
    }

    var icpSearch = $("#icpSearch");
    if (icpSearch) {
      icpSearch.addEventListener("input", function (event) {
        state.icpQuery = event.target.value;
        updateIcpResults();
      });
      ["icpSbu", "icpType", "icpTier"].forEach(function (id) {
        var select = document.getElementById(id);
        if (!select) return;
        select.addEventListener("change", function (event) {
          if (id === "icpSbu") state.icpSbu = event.target.value;
          if (id === "icpType") state.icpType = event.target.value;
          if (id === "icpTier") state.icpTier = event.target.value;
          updateIcpResults();
        });
      });
    }

    var trackerSearch = $("#trackerSearch");
    if (trackerSearch) {
      trackerSearch.addEventListener("input", function (event) {
        state.trackerQuery = event.target.value;
        updateTrackerResults();
      });
      bindTrackerChips();
    }

    if ($("#gapChips")) bindGapChips();
  }

  /* ------------------------------------------------------------------------
     Sidebar, exports and global events
     ------------------------------------------------------------------------ */

  function openSidebar() {
    sidebar.classList.add("open");
    sidebarScrim.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarScrim.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  function exportSbus() {
    var rows = D.sbus.slice().sort(function (a, b) { return scoreOf(b) - scoreOf(a); }).map(function (sbu) {
      var gap = sbu.gaps.filter(function (item) { return item.priority === "P0"; })[0] || sbu.gaps[0];
      return [
        sbu.name,
        sbu.sector,
        scoreOf(sbu) + "%",
        statusFor(scoreOf(sbu)).label,
        sbu.icps.length,
        sbu.icps.filter(function (icp) { return icp.tier === 1; }).length,
        sbu.revenueActual,
        sbu.revenueTarget,
        sbu.version,
        sbu.submissionDate,
        gap ? gap.title : ""
      ];
    });
    downloadCSV("akij-icp-sbu-summary.csv",
      ["SBU", "Sector", "Completeness", "Status", "ICPs", "Tier 1", "Last revenue", "FY27 target", "Version", "Submitted", "First P0 gap"],
      rows);
  }

  function exportIcps() {
    var rows = filteredIcps().map(function (row) {
      return [
        row.icp.code,
        row.icp.name,
        row.sbuName,
        row.icp.type,
        row.icp.tierLabel,
        row.icp.segment,
        row.icp.revenue,
        row.icp.share,
        row.icp.growth,
        row.icp.hero,
        row.icp.offer,
        row.icp.evidence
      ];
    });
    downloadCSV("akij-icp-library.csv",
      ["ICP code", "Persona", "SBU", "Type", "Priority", "Segment", "FY27 revenue", "Share", "Growth / role", "Hero products", "Key offer", "Evidence"],
      rows);
  }

  function exportGaps() {
    var rows = filteredGaps().map(function (row) {
      return [row.gap.id, row.gap.priority, row.sbu.name, row.sbu.code, row.gap.title, row.gap.detail];
    });
    downloadCSV("akij-icp-gap-register.csv",
      ["Gap ID", "Priority", "SBU", "SBU code", "Gap", "Detail"],
      rows);
  }

  function exportTracker() {
    var rows = filteredTracker().map(function (row) {
      return [row.name, row.sector, row.model, row.status, row.meta, row.score == null ? "" : row.score + "%", row.note];
    });
    downloadCSV("akij-icp-submission-tracker.csv",
      ["SBU", "Sector", "Model", "Status", "Version / date", "Completeness", "Expected scope"],
      rows);
  }

  function handleClick(event) {
    var actionEl = event.target.closest("[data-action]");
    if (actionEl) {
      var action = actionEl.getAttribute("data-action");
      if (action === "open-icp") {
        event.preventDefault();
        openIcpModal(actionEl.getAttribute("data-sbu"), actionEl.getAttribute("data-code"));
        return;
      }
      if (action === "icp-tab") {
        event.preventDefault();
        var idx = actionEl.getAttribute("data-idx");
        $$(".icp-tab").forEach(function (b) {
          b.classList.toggle("on", b.getAttribute("data-idx") === idx);
        });
        $$(".icp-tab-panel").forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-idx") === idx);
        });
        return;
      }
      if (action === "doc-scroll") {
        event.preventDefault();
        var target = document.getElementById(actionEl.getAttribute("data-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (action === "pharma-icp") {
        event.preventDefault();
        tmplState.cur = actionEl.getAttribute("data-code");
        tmplState.tab = 0;
        bindTmplCards();
        return;
      }
      if (action === "pharma-subtab") {
        event.preventDefault();
        tmplState.tab = parseInt(actionEl.getAttribute("data-idx"), 10) || 0;
        bindTmplCards();
        return;
      }
      if (action === "open-sbu") {
        event.preventDefault();
        location.hash = "#/sbu/" + actionEl.getAttribute("data-id");
        return;
      }
      if (action === "close-modal") {
        if (actionEl.classList.contains("modal-backdrop") && event.target.closest(".modal")) return;
        event.preventDefault();
        closeModal();
        return;
      }
      if (action === "export-sbus") {
        exportSbus();
        return;
      }
      if (action === "export-icps") {
        exportIcps();
        return;
      }
      if (action === "export-gaps") {
        exportGaps();
        return;
      }
      if (action === "export-tracker") {
        exportTracker();
        return;
      }
    }

    if (event.target.closest("[data-route]")) closeSidebar();
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeModal();
      closeSidebar();
    }
    if ((event.key === "Enter" || event.key === " ") && event.target.matches('tr[data-action], .focus-card[data-action]')) {
      event.preventDefault();
      event.target.click();
    }
  }

  function renderSbuNav() {
    var nav = document.getElementById("sbuNav");
    if (!nav) return;
    nav.innerHTML = D.sbus.slice().sort(function (a, b) {
      var diff = (b.revenueValue || 0) - (a.revenueValue || 0);
      if (diff !== 0) return diff;
      return scoreOf(b) - scoreOf(a);
    }).map(function (sbu) {
      var score = scoreOf(sbu);
      var st = statusFor(score);
      var rev = sbu.revenueDb || "";
      var m = rev.match(/BDT\s*([\d,\.]+)\s*Cr/);
      var compact = m ? m[1] + " Cr" : rev;
      return (
        '<a class="nav-link sbu-nav" href="#/sbu/' + sbu.id + '" data-route="sbu" data-id="' + sbu.id + '">' +
          '<span class="sbu-nav-code">' + esc(sbu.code) + "</span>" +
          '<span class="sbu-nav-name">' + esc(sbu.name) + "</span>" +
          '<span class="sbu-nav-rev" title="FY25-26 revenue (ERP): ' + esc(rev) + '">' + esc(compact) + "</span>" +
          '<span class="sbu-nav-dot ' + st.className + '" title="' + score + '% complete"></span>' +
        "</a>"
      );
    }).join("");
  }

  function init() {
    var stats = portfolioStats();
    var navSubmitted = document.getElementById("navSubmitted");
    if (navSubmitted) navSubmitted.textContent = stats.submitted;
    renderSbuNav();

    var cycleProgress = document.getElementById("cycleProgress");
    if (cycleProgress) cycleProgress.textContent = "Cycle 1 \u00b7 " + stats.submitted + " SBUs submitted";

    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        if (sidebar.classList.contains("open")) closeSidebar();
        else openSidebar();
      });
    }
    if (sidebarScrim) sidebarScrim.addEventListener("click", closeSidebar);

    var printBtn = document.getElementById("printBtn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeydown);
    window.addEventListener("hashchange", render);

    if (!location.hash) {
      history.replaceState(null, "", "#/overview");
    }
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
