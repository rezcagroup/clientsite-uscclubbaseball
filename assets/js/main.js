// Mobile nav toggle
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Roster / schedule division toggle (D1 / D2)
  var toggleButtons = document.querySelectorAll("[data-panel-toggle]");
  toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest("[data-panel-group]");
      var target = btn.getAttribute("data-panel-toggle");
      group.querySelectorAll("[data-panel-toggle]").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      group.querySelectorAll("[data-panel]").forEach(function (panel) {
        panel.classList.toggle("is-active", panel.getAttribute("data-panel") === target);
      });
    });
  });

  // Donate page fundraising tracker (numbers come from data-goal / data-raised)
  var tracker = document.querySelector(".fund-tracker");
  if (tracker) {
    var goal = Number(tracker.getAttribute("data-goal")) || 0;
    var raised = Number(tracker.getAttribute("data-raised")) || 0;
    var pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
    var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
    var set = function (key, val) {
      tracker.querySelectorAll('[data-fund="' + key + '"]').forEach(function (el) { el.textContent = val; });
    };
    set("raised", money(raised));
    set("goal", money(goal));
    set("goal-inline", money(goal));
    set("togo", money(Math.max(0, goal - raised)));
    set("pct", pct + "%");
    var bar = tracker.querySelector(".fund-track");
    if (bar) { bar.setAttribute("aria-valuemax", goal); bar.setAttribute("aria-valuenow", raised); }
    requestAnimationFrame(function () {
      var fill = tracker.querySelector('[data-fund="fill"]');
      var knob = tracker.querySelector('[data-fund="knob"]');
      var pctFill = tracker.querySelector('[data-fund="pct-fill"]');
      if (fill) fill.style.width = pct + "%";
      if (knob) knob.style.left = pct + "%";
      if (pctFill) pctFill.style.width = pct + "%";
    });
  }

  // Set current year in footer
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
