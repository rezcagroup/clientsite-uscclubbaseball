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

  // Donate page player leaderboard (amounts come from each <li data-raised>)
  var board = document.querySelector(".leaderboard");
  if (board) {
    var target = Number(board.getAttribute("data-target")) || 175;
    var fmt = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
    var rows = Array.prototype.map.call(board.querySelectorAll("li"), function (li) {
      return { name: li.textContent.trim(), raised: Number(li.getAttribute("data-raised")) || 0 };
    });
    rows.sort(function (a, b) { return b.raised - a.raised || a.name.localeCompare(b.name); });
    board.innerHTML = "";
    var done = 0, rank = 0, prev = null;
    rows.forEach(function (r, i) {
      if (r.raised !== prev) { rank = i + 1; prev = r.raised; }
      var hit = r.raised >= target;
      if (hit) done++;
      var pct = Math.min(100, Math.round((r.raised / target) * 100));
      var li = document.createElement("li");
      li.className = "lb-row" + (hit ? " is-done" : "") + (r.raised > 0 && rank <= 3 ? " is-top" : "");
      li.innerHTML =
        '<span class="lb-rank">' + (r.raised > 0 ? rank : "&ndash;") + '</span>' +
        '<span class="lb-name"></span>' +
        '<span class="lb-bar"><span style="width:' + pct + '%"></span></span>' +
        '<span class="lb-amt">' + fmt(r.raised) + (hit ? ' <span class="lb-check" aria-label="Goal reached">&#10003;</span>' : '') + '</span>';
      li.querySelector(".lb-name").textContent = r.name;
      board.appendChild(li);
    });
    document.querySelectorAll('[data-lb="done"]').forEach(function (el) { el.textContent = done; });
    document.querySelectorAll('[data-lb="count"]').forEach(function (el) { el.textContent = rows.length; });
  }

  // Set current year in footer
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
