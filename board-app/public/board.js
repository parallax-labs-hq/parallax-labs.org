// Parallax Labs review board. Plain JavaScript: reads and changes cards
// through /api/cards (see sp/app/api/cards/route.ts).
(function () {
  "use strict";
  var LANES = [["todo", "To do"], ["doing", "Doing"], ["review", "Review"], ["done", "Done"]];
  var boardEl = document.querySelector("[data-board]");
  var filterEl = document.querySelector("[data-filter]");
  var errorEl = document.querySelector("[data-error]");
  var addForm = document.querySelector("[data-add]");
  var cards = [];
  var area = "All";
  var openId = 0;
  var dragId = 0;
  var PRIOS = [["low", "Low"], ["medium", "Medium"], ["high", "High"]];
  var RANK = { high: 0, medium: 1, low: 2 };
  function prio(c) { return RANK[c.priority] === undefined ? "low" : c.priority; }
  function order(a, b) {
    var pa = a.pinned ? 0 : 1, pb = b.pinned ? 0 : 1;
    if (pa !== pb) return pa - pb;
    if (RANK[prio(a)] !== RANK[prio(b)]) return RANK[prio(a)] - RANK[prio(b)];
    return (a.sort || 0) - (b.sort || 0);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function showError(msg) { errorEl.textContent = msg || ""; }

  function api(method, params) {
    var q = params ? "?" + new URLSearchParams(params).toString() : "";
    return fetch("/api/cards" + q, { method: method, credentials: "same-origin", headers: { Accept: "application/json" } })
      .then(function (r) {
        return r.text().then(function (t) {
          var data = {};
          try { data = JSON.parse(t); } catch (e) { throw new Error("The board's server sent a page instead of data (" + r.status + ")."); }
          if (!r.ok) throw new Error(data.error || ("Request failed (" + r.status + ")."));
          return data;
        });
      });
  }

  function load() {
    return api("GET").then(function (d) { cards = d.items || []; showError(""); render(); })
      .catch(function (e) { showError(e.message); });
  }
  function act(params) {
    showError("");
    return api("POST", params).then(load).catch(function (e) { showError(e.message); });
  }

  function cardHtml(c) {
    var opts = LANES.map(function (l) {
      return '<option value="' + l[0] + '"' + (l[0] === c.lane ? " selected" : "") + ">" + l[1] + "</option>";
    }).join("");
    var p = prio(c);
    var popts = PRIOS.map(function (x) {
      return '<option value="' + x[0] + '"' + (x[0] === p ? " selected" : "") + ">" + x[1] + "</option>";
    }).join("");
    var title = c.link
      ? '<a href="' + esc(c.link) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a>"
      : esc(c.title);
    return '<li class="card mark-' + (c.mark || "none") + " prio-" + p + (c.pinned ? " is-pinned" : "") + '" draggable="true" data-id="' + c.id + '">' +
      '<p class="meta">' + (c.pinned ? '<span class="tag pin-tag">Pinned</span>' : "") +
      (p !== "low" ? '<span class="tag prio-tag">' + (p === "high" ? "High: blocked on you" : "Medium") + "</span>" : "") +
      '<span class="tag">' + esc(c.area) + '</span><span class="tag who-' + esc(c.who) + '">' + esc(c.who) + "</span></p>" +
      "<h3>" + title + "</h3>" +
      (c.note ? '<p class="note">' + esc(c.note) + "</p>" : "") +
      (c.feedback ? '<p class="fb">Your note: ' + esc(c.feedback) + "</p>" : "") +
      '<div class="actions">' +
        '<select aria-label="Move to" data-move>' + opts + "</select>" +
        '<select aria-label="Priority" data-prio>' + popts + "</select>" +
        '<button type="button" class="mini pin' + (c.pinned ? " is-on" : "") + '" data-pin>' + (c.pinned ? "Unpin" : "Pin") + "</button>" +
        '<button type="button" class="mini good' + (c.mark === "good" ? " is-on" : "") + '" data-mark="good">Looks good</button>' +
        '<button type="button" class="mini change' + (c.mark === "change" ? " is-on" : "") + '" data-mark="change">Needs changes</button>' +
        '<button type="button" class="mini" data-open>Note</button>' +
      "</div>" +
      (openId === c.id
        ? '<div class="editor is-open"><textarea rows="3" placeholder="What should change? Claude reads this." data-text>' + esc(c.feedback) + "</textarea>" +
          '<div class="actions"><button type="button" class="btn" data-save>Save note</button>' +
          '<button type="button" class="mini danger" data-delete>Delete card</button></div></div>'
        : "") +
      "</li>";
  }

  function render() {
    var areas = ["All"];
    cards.forEach(function (c) { if (areas.indexOf(c.area) < 0) areas.push(c.area); });
    filterEl.innerHTML = areas.map(function (a) {
      return '<button type="button" class="chip' + (a === area ? " is-on" : "") + '" data-area="' + esc(a) + '">' + esc(a) + "</button>";
    }).join("");
    var highs = cards.filter(function (c) { return prio(c) === "high" && c.lane !== "done"; }).length;
    filterEl.innerHTML += '<button type="button" class="chip chip-high' + (area === "High" ? " is-on" : "") + '" data-area="High">High: ' + highs + "</button>";
    var shown = cards.filter(function (c) {
      if (area === "High") return prio(c) === "high" && c.lane !== "done";
      return area === "All" || c.area === area;
    });
    boardEl.innerHTML = LANES.map(function (l) {
      var list = shown.filter(function (c) { return c.lane === l[0]; }).sort(order);
      return '<section class="lane lane-' + l[0] + '" data-lane="' + l[0] + '" aria-label="' + l[1] + '">' +
        "<h2>" + l[1] + ' <span class="count">' + list.length + "</span></h2>" +
        '<ul class="cards">' + list.map(cardHtml).join("") + "</ul></section>";
    }).join("");
  }

  function cardId(el) { var li = el.closest(".card"); return li ? Number(li.getAttribute("data-id")) : 0; }
  function findCard(id) { for (var i = 0; i < cards.length; i++) if (cards[i].id === id) return cards[i]; return null; }

  filterEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-area]");
    if (b) { area = b.getAttribute("data-area"); render(); }
  });
  boardEl.addEventListener("click", function (e) {
    var t = e.target, id = cardId(t);
    if (!id) return;
    if (t.closest("[data-mark]")) {
      var v = t.closest("[data-mark]").getAttribute("data-mark");
      var c = findCard(id);
      act({ op: "mark", id: id, mark: c && c.mark === v ? "" : v });
    } else if (t.closest("[data-pin]")) {
      var pc = findCard(id);
      act({ op: "pin", id: id, pinned: pc && pc.pinned ? "0" : "1" });
    } else if (t.closest("[data-open]")) {
      openId = openId === id ? 0 : id; render();
    } else if (t.closest("[data-save]")) {
      var text = t.closest(".card").querySelector("[data-text]").value;
      openId = 0;
      act({ op: "feedback", id: id, text: text });
    } else if (t.closest("[data-delete]")) {
      openId = 0;
      act({ op: "delete", id: id });
    }
  });
  boardEl.addEventListener("change", function (e) {
    if (e.target.matches("[data-move]")) act({ op: "move", id: cardId(e.target), lane: e.target.value });
    if (e.target.matches("[data-prio]")) act({ op: "priority", id: cardId(e.target), priority: e.target.value });
  });
  boardEl.addEventListener("dragstart", function (e) { dragId = cardId(e.target); });
  boardEl.addEventListener("dragover", function (e) { if (e.target.closest("[data-lane]")) e.preventDefault(); });
  boardEl.addEventListener("drop", function (e) {
    var lane = e.target.closest("[data-lane]");
    if (lane && dragId) { e.preventDefault(); act({ op: "move", id: dragId, lane: lane.getAttribute("data-lane") }); }
    dragId = 0;
  });
  addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(addForm);
    act({ op: "add", title: f.get("title"), area: f.get("area"), lane: f.get("lane"), priority: f.get("priority") || "low" }).then(function () { addForm.reset(); });
  });

  load();
  setInterval(function () { if (!openId && document.visibilityState === "visible") load(); }, 30000);
})();
