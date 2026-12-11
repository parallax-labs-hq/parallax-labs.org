// Parallax Labs site script. Progressive enhancement only: the page works without it.
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal sections as they scroll into view.
  var revealed = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealed.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealed.forEach(function (el) { io.observe(el); });
  }

  // Operator clock in the header (visitor's local time).
  var clock = document.querySelector("[data-clock]");
  function tick() {
    if (clock) clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
  }
  tick();
  setInterval(tick, 1000);

  if (reduceMotion) return;

  // Hero art drifts slower than the page as it scrolls: parallax.
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-depth]"));
  var ticking = false;
  function updateSky() {
    var y = window.scrollY;
    layers.forEach(function (layer) {
      var depth = parseFloat(layer.getAttribute("data-depth")) || 0;
      layer.style.transform = "translate3d(0," + (y * depth).toFixed(1) + "px,0)";
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(updateSky); ticking = true; }
  }, { passive: true });
  updateSky();

  // Mock alert feed: rotate sample alerts. Documentation-only addresses (RFC 5737).
  var feed = document.querySelector("[data-feed]");
  var count = document.querySelector("[data-count]");
  if (!feed) return;
  var samples = [
    ["sev-med", "MED", "DNS lookups to a rare domain from <code>192.0.2.44</code>", "team-blue", "BLUE"],
    ["sev-high", "HIGH", "SSH brute force against <code>198.51.100.23</code>", "team-blue", "BLUE"],
    ["sev-low", "LOW", "Rule tuned: fewer false positives on scan alerts", "team-purple", "PURPLE"],
    ["sev-crit", "CRIT", "Scenario 002: data leaving the sandbox host", "team-red", "RED"],
    ["sev-med", "MED", "Unexpected web server on <code>203.0.113.9</code>", "team-blue", "BLUE"]
  ];
  var i = 0;
  var open = 4;
  setInterval(function () {
    if (document.hidden) return;
    var s = samples[i % samples.length];
    i += 1;
    var li = document.createElement("li");
    li.className = "alert is-new";
    li.innerHTML = '<span class="sev ' + s[0] + '">' + s[1] + '</span>' +
      '<span class="alert-text">' + s[2] + '</span>' +
      '<span class="alert-team ' + s[3] + '">' + s[4] + '</span>';
    feed.insertBefore(li, feed.firstChild);
    while (feed.children.length > 4) feed.removeChild(feed.lastChild);
    open = open >= 9 ? 4 : open + 1;
    if (count) count.textContent = String(open);
  }, 3200);
})();
