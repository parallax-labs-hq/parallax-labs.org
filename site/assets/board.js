// Parallax Labs review board. Reads /board/board.json (cards Claude keeps up to
// date) and adds every guide marked "draft" in the guides menu to the Review
// column, so new drafts show up here without anyone editing the board.
// Your "Looks good" / "Needs changes" marks stay in this browser only; the
// "Copy for Claude" button turns them into a note to paste into chat.
(function () {
  "use strict";

  var COLUMNS = [
    { key: "todo", label: "To do" },
    { key: "doing", label: "Doing" },
    { key: "review", label: "Review" },
    { key: "done", label: "Done" }
  ];
  var STORE = "parallax-board:marks";
  var boardEl = document.querySelector("[data-board]");
  var filterEl = document.querySelector("[data-board-filter]");
  var copyBtn = document.querySelector("[data-board-copy]");
  var statusEl = document.querySelector("[data-board-status]");
  if (!boardEl) return;

  var marks = {};
  try { marks = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { marks = {}; }
  function saveMarks() { try { localStorage.setItem(STORE, JSON.stringify(marks)); } catch (e) {} }

  var cards = [];
  var activeArea = "All";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // Pull draft guides out of the guides menu (assets/guides.js) without running it.
  function draftGuides(text) {
    var start = text.indexOf("var GROUPS = [");
    if (start < 0) return [];
    text = text.slice(start);
    var labels = [];
    var lre = /label:\s*"([^"]+)"/g, m;
    while ((m = lre.exec(text))) labels.push({ at: m.index, label: m[1] });
    var out = [];
    var gre = /\{\s*slug:\s*"([^"]+)",\s*nav:\s*"([^"]+)"([\s\S]*?)\}\s*[,\]]/g;
    while ((m = gre.exec(text))) {
      var rest = m[3];
      var blurbM = /blurb:\s*"((?:[^"\\]|\\.)*)"/.exec(rest);
      var blurb = blurbM ? blurbM[1].replace(/\\"/g, '"') : "";
      if (!/draft/i.test(m[2]) && !/^draft/i.test(blurb)) continue;
      var group = "";
      for (var i = 0; i < labels.length; i++) if (labels[i].at < m.index) group = labels[i].label;
      out.push({
        id: "guide:" + m[1], column: "review", area: "Guides", who: "parallax",
        group: group,
        title: m[2].replace(/,\s*draft\)/i, ")").replace(/\s*\((?:capstone )?draft\)/i, "").trim(),
        note: blurb.replace(/^Draft( for picks)?:\s*/i, "").replace(/\s*Draft outline\.?$/i, "").replace(/^./, function (c) { return c.toUpperCase(); }),
        link: "/guides/#" + m[1], auto: true
      });
    }
    return out;
  }

  function cardHtml(c) {
    var mark = marks[c.id] || "";
    var html = '<li class="card' + (mark ? " is-" + mark : "") + '" data-id="' + esc(c.id) + '">';
    html += '<p class="card-meta"><span class="card-area">' + esc(c.area || "") + "</span>";
    if (c.group) html += '<span class="card-group">' + esc(c.group) + "</span>";
    if (c.who) html += '<span class="card-who who-' + esc(c.who.toLowerCase()) + '">' + esc(c.who === "both" ? "parallax + Claude" : c.who) + "</span>";
    if (c.date) html += '<span class="card-date">' + esc(c.date) + "</span>";
    html += "</p>";
    html += c.link
      ? '<h3><a href="' + esc(c.link) + '"' + (/^https?:/.test(c.link) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.title) + "</a></h3>"
      : "<h3>" + esc(c.title) + "</h3>";
    if (c.note) html += "<p class=\"card-note\">" + esc(c.note) + "</p>";
    if (c.column === "review") {
      html += '<p class="card-actions">' +
        '<button type="button" data-mark="good" aria-pressed="' + (mark === "good") + '">Looks good</button>' +
        '<button type="button" data-mark="change" aria-pressed="' + (mark === "change") + '">Needs changes</button></p>';
    }
    return html + "</li>";
  }

  function render() {
    var shown = cards.filter(function (c) { return activeArea === "All" || c.area === activeArea; });
    boardEl.innerHTML = COLUMNS.map(function (col) {
      var list = shown.filter(function (c) { return c.column === col.key; });
      return '<section class="board-col col-' + col.key + '" aria-label="' + col.label + '">' +
        '<h2>' + col.label + ' <span class="col-count">' + list.length + "</span></h2>" +
        '<ul class="card-list">' + (list.length ? list.map(cardHtml).join("") : '<li class="card-empty">Nothing here.</li>') + "</ul></section>";
    }).join("");
    updateStatus();
  }

  function renderFilters() {
    if (!filterEl) return;
    var areas = ["All"];
    cards.forEach(function (c) { if (c.area && areas.indexOf(c.area) < 0) areas.push(c.area); });
    filterEl.innerHTML = areas.map(function (a) {
      return '<button type="button" data-area="' + esc(a) + '" aria-pressed="' + (a === activeArea) + '">' + esc(a) + "</button>";
    }).join("");
  }

  function updateStatus() {
    var good = 0, change = 0;
    cards.forEach(function (c) { if (marks[c.id] === "good") good++; if (marks[c.id] === "change") change++; });
    if (statusEl) statusEl.textContent = good + change ? good + " look good, " + change + " need changes" : "Mark review cards, then copy the note into chat.";
    if (copyBtn) copyBtn.disabled = !(good + change);
  }

  function note() {
    var good = [], change = [];
    cards.forEach(function (c) {
      var name = c.title + (c.group ? " (" + c.group + ")" : "");
      if (marks[c.id] === "good") good.push("- " + name);
      if (marks[c.id] === "change") change.push("- " + name);
    });
    var out = "Review board notes:\n";
    if (good.length) out += "\nLooks good, drop the draft label:\n" + good.join("\n") + "\n";
    if (change.length) out += "\nNeeds changes (details below):\n" + change.join("\n") + "\n";
    return out;
  }

  boardEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mark]");
    if (!b) return;
    var id = b.closest(".card").getAttribute("data-id");
    var v = b.getAttribute("data-mark");
    if (marks[id] === v) delete marks[id]; else marks[id] = v;
    saveMarks();
    render();
  });
  if (filterEl) filterEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-area]");
    if (!b) return;
    activeArea = b.getAttribute("data-area");
    renderFilters();
    render();
  });
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var text = note();
    function done() { copyBtn.textContent = "Copied"; setTimeout(function () { copyBtn.textContent = "Copy for Claude"; }, 1600); }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy this:", text); });
    else window.prompt("Copy this:", text);
  });
  var clearBtn = document.querySelector("[data-board-clear]");
  if (clearBtn) clearBtn.addEventListener("click", function () { marks = {}; saveMarks(); render(); });

  Promise.all([
    fetch("/board/board.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
    fetch("/assets/guides.js", { cache: "no-cache" }).then(function (r) { return r.text(); }).catch(function () { return ""; })
  ]).then(function (res) {
    var data = res[0];
    cards = data.cards.slice();
    var linked = {};
    cards.forEach(function (c) { if (c.link) linked[c.link] = true; });
    draftGuides(res[1]).forEach(function (g) { if (!linked[g.link]) cards.push(g); });
    var upd = document.querySelector("[data-board-updated]");
    if (upd && data.updated) upd.textContent = data.updated;
    renderFilters();
    render();
  }).catch(function () {
    boardEl.innerHTML = '<p class="card-empty">The board could not load. Refresh to try again.</p>';
  });
})();
