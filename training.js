/* SDX: Free training sign-up page (public, no login) + admin list of sign-ups.
   Public link: <your dashboard address>/#/free-training
   Settings live in config.js under TRAINING. */
(function () {
  "use strict";
  function C() { return window.SDX_CONFIG || {}; }
  function T() { return C().TRAINING || {}; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function route() { return (location.hash.replace(/^#\/?/, "") || "").split("/")[0]; }
  function api(path, body) {
    return fetch(C().AUTH_URL + path, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.detail || "error"); return j; }); });
  }

  var css = document.createElement("style");
  css.textContent =
    ".ft-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px 20px}" +
    ".ft{width:100%;max-width:980px;display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:start}" +
    "@media(max-width:820px){.ft{grid-template-columns:1fr}}" +
    ".ft-left{display:flex;flex-direction:column;gap:22px;padding-top:6px}" +
    ".ft-left h1{margin:0;font:700 40px/1.08 var(--sg)}@media(max-width:820px){.ft-left h1{font-size:32px}}" +
    ".ft-pill{align-self:flex-start;padding:6px 12px;border-radius:999px;font:600 11px var(--sg);letter-spacing:.12em;box-shadow:inset 0 0 0 1px var(--line-2)}" +
    ".ft-days{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none}" +
    ".ft-days li{display:flex;gap:14px;align-items:baseline;font-size:14px}" +
    ".ft-days .d{flex:none;width:52px;font:600 12px var(--sg);letter-spacing:.08em;opacity:.6}" +
    ".ft-slots{display:flex;flex-direction:column;gap:8px}" +
    ".ft-slot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;cursor:pointer;box-shadow:inset 0 0 0 1px var(--line-2);font-size:14px}" +
    ".ft-slot input{margin:0 10px 0 0}.ft-slot.on{box-shadow:inset 0 0 0 1px var(--t-c9ccd1)}.ft-slot.full{opacity:.45;cursor:not-allowed}" +
    ".ft-slot .left{display:flex;align-items:center}.ft-slot .muted{font-size:12px}" +
    ".ft-done{display:flex;flex-direction:column;gap:14px;text-align:left}" +
    ".ft-stay{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line-2)}.ft-stay .t{font:600 17px var(--sg)}.ft-stay .row{display:flex;gap:10px;flex-wrap:wrap}.ft-stay .btn{flex:1 1 140px;display:inline-flex;align-items:center;justify-content:center;gap:8px}.ft-stay svg{width:16px;height:16px;fill:currentColor}" +
    ".ft-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}";
  document.head.appendChild(css);

  var counts = null;

  var ICON_DC = '<svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>';
  var ICON_TG = '<svg viewBox="0 0 24 24"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9L1.7 11.6c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3Z"/></svg>';
  function stayHtml(done) {
    var t = T();
    if (!t.DISCORD_URL && !t.TELEGRAM_URL) return "";
    return '<div class="ft-stay"><div class="t">' + esc(done ? (t.STAY_TITLE_DONE || "Stay involved until it opens.") : (t.STAY_TITLE || "Stay involved until it opens.")) + "</div>" +
      '<div class="note" style="font-size:13px;line-height:1.55">' + esc(t.STAY_SUB || "Join the free community on Discord and Telegram and get updates on the training while you wait.") + "</div>" +
      '<div class="row">' +
      (t.DISCORD_URL ? '<a class="btn ' + (done ? "btn-metal" : "btn-ghost") + '" href="' + esc(t.DISCORD_URL) + '" target="_blank" rel="noopener">' + ICON_DC + "Join the Discord</a>" : "") +
      (t.TELEGRAM_URL ? '<a class="btn ' + (done ? "btn-metal" : "btn-ghost") + '" href="' + esc(t.TELEGRAM_URL) + '" target="_blank" rel="noopener">' + ICON_TG + "Join the Telegram</a>" : "") +
      "</div></div>";
  }

  function logo() {
    var L = window.SDX && window.SDX.LOGO;
    return L ? '<div class="brand-row"><img src="' + L + '" alt="SD" style="height:38px;width:auto"><span class="sep"></span><span class="word">TRADING<br>EDUCATION</span></div>' : "";
  }

  function slotsHtml() {
    var S = T().SLOTS || [];
    if (!S.length) return "";
    var max = +T().SPOTS_PER_SLOT || 0;
    return '<div class="field" style="gap:8px">Pick your slot<div class="ft-slots">' + S.map(function (s, i) {
      var used = counts && counts.per_slot ? counts.per_slot[s] || 0 : 0;
      var full = max && used >= max;
      var left = max ? (full ? "Full" : (max - used) + " spots left") : "";
      return '<label class="ft-slot' + (full ? " full" : "") + '"><span class="left"><input type="radio" name="slot" value="' + esc(s) + '"' + (full ? " disabled" : "") + (i === 0 && !full ? "" : "") + ">" + esc(s) + "</span>" + (left ? '<span class="muted">' + left + "</span>" : "") + "</label>";
    }).join("") + "</div></div>";
  }

  function render(app) {
    var t = T();
    var days = t.DAYS || [];
    app.innerHTML =
      '<div class="ft-wrap"><div class="ft">' +
      '<div class="ft-left">' + logo() +
      '<span class="ft-pill">' + esc(t.PILL || "FREE TRAINING · COMING SOON") + "</span>" +
      "<h1>" + esc(t.TITLE || "The free 6 day trading training.") + "</h1>" +
      '<div class="note" style="font-size:15px;line-height:1.6">' + esc(t.SUB || "6 days, 6 videos, completely free. It isn't out yet, so register now to save your slot and you'll be the first to get it when it goes live.") + "</div>" +
      (days.length ? '<ul class="ft-days">' + days.map(function (d, i) { return '<li><span class="d">DAY ' + (i + 1) + "</span><span>" + esc(d) + "</span></li>"; }).join("") + "</ul>" : "") +
      (t.LAUNCH ? '<div class="note" style="font-size:13px">Goes live: <b>' + esc(t.LAUNCH) + "</b></div>" : "") +
      stayHtml(false) +
      "</div>" +
      '<div class="login-card" id="ftCard">' + formHtml() + "</div>" +
      "</div></div>";
    wire();
    if (!counts && (t.SLOTS || []).length && +t.SPOTS_PER_SLOT) {
      api("/training/count").then(function (c) { counts = c; var card = document.getElementById("ftCard"); if (card && !card.dataset.done) { card.innerHTML = formHtml(); wire(); } }).catch(function () {});
    }
  }

  function formHtml() {
    return '<div class="eyebrow">REGISTER YOUR SLOT</div>' +
      '<h1 style="margin:0">Save your <span class="metal-text">place.</span></h1>' +
      '<form id="ftForm" style="display:flex;flex-direction:column;gap:12px" novalidate>' +
      '<label class="field">Full name<input class="input" id="ftName" required autocomplete="name" placeholder="Your name"></label>' +
      '<label class="field">Email<input class="input" id="ftEmail" type="email" required autocomplete="email" placeholder="you@email.com"></label>' +
      '<label class="field">Phone number (optional)<input class="input" id="ftPhone" type="tel" autocomplete="tel" placeholder="+44"></label>' +
      '<label class="field">Telegram username (optional)<input class="input" id="ftTg" placeholder="@username"></label>' +
      '<label class="field">Trading experience<select class="input" id="ftLevel"><option value="">Choose one</option><option>Brand new</option><option>Under 1 year</option><option>1 to 3 years</option><option>3 years +</option></select></label>' +
      slotsHtml() +
      '<input class="ft-hp" id="ftHp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-metal" type="submit" id="ftBtn">Register my slot</button></form>' +
      '<div class="note" id="ftMsg" style="font-size:13px"></div>';
  }

  function wire() {
    var f = document.getElementById("ftForm");
    if (!f) return;
    Array.prototype.forEach.call(f.querySelectorAll(".ft-slot input"), function (r) {
      r.onchange = function () { Array.prototype.forEach.call(f.querySelectorAll(".ft-slot"), function (l) { l.classList.toggle("on", l.contains(r) && r.checked); }); };
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("ftMsg"), btn = document.getElementById("ftBtn");
      var name = document.getElementById("ftName").value.trim(), email = document.getElementById("ftEmail").value.trim();
      var picked = f.querySelector(".ft-slot input:checked");
      if (!name) { msg.textContent = "Put your name in."; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = "That email doesn't look right."; return; }
      if ((T().SLOTS || []).length && !picked) { msg.textContent = "Pick a slot."; return; }
      btn.disabled = true; btn.textContent = "Saving…"; msg.textContent = "";
      api("/training/register", {
        name: name, email: email,
        phone: document.getElementById("ftPhone").value.trim(),
        telegram: document.getElementById("ftTg").value.trim(),
        level: document.getElementById("ftLevel").value,
        slot: picked ? picked.value : "",
        website: document.getElementById("ftHp").value
      }).then(function (j) { done(name, picked ? picked.value : "", j.again); })
        .catch(function (err) {
          btn.disabled = false; btn.textContent = "Register my slot";
          msg.textContent = err.message === "too_many" ? "Too many tries. Give it a few minutes." : err.message === "email_bad" ? "That email doesn't look right." : "Couldn't save that. Try again in a minute.";
        });
    });
  }

  function done(name, slot, again) {
    var card = document.getElementById("ftCard"), t = T();
    card.dataset.done = "1";
    card.innerHTML = '<div class="ft-done"><div class="eyebrow">' + (again ? "YOU'RE ALREADY IN" : "YOU'RE IN") + "</div>" +
      '<h1 style="margin:0">Slot <span class="metal-text">saved.</span></h1>' +
      '<div class="note" style="font-size:15px;line-height:1.6">Nice one ' + esc(name.split(" ")[0]) + ". " + (slot ? "Your slot is <b>" + esc(slot) + "</b>. " : "") + "We'll let you know as soon as the free training goes live.</div>" +
      stayHtml(true) +
      (t.INSTAGRAM_URL ? '<a class="btn btn-ghost" href="' + esc(t.INSTAGRAM_URL) + '" target="_blank" rel="noopener">Follow on Instagram</a>' : "") +
      "</div>";
  }

  // app.js asks this before it shows the login or the dashboard
  window.SDX_TRAINING = {
    isOpen: function () { return route() === "free-training"; },
    render: function (app) { render(app || document.getElementById("app")); }
  };
  var wasOpen = route() === "free-training";
  window.addEventListener("hashchange", function () {
    var open = route() === "free-training";
    if (open) render(document.getElementById("app"));
    else if (wasOpen) location.reload();
    wasOpen = open;
  });

  // ======================= ADMIN: list of sign-ups =======================
  var P = window.SDX_PAGES = window.SDX_PAGES || {};
  P.trainingregs = function (page) {
    var core = window.SDX_ADMIN_CORE, rows = null, err = "";
    var link = location.origin + location.pathname + "#/free-training";
    function draw() {
      if (!document.body.contains(page)) return;
      var S = T().SLOTS || [];
      var per = {};
      (rows || []).forEach(function (r) { var k = r.slot || "No slot"; per[k] = (per[k] || 0) + 1; });
      page.innerHTML =
        '<section class="hero"><h1>Free training sign-ups</h1><div>Everyone who registered a slot for the free training.</div></section>' +
        '<section class="card pad" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px;min-width:0"><span class="eyebrow">SIGN-UP PAGE LINK</span><span style="font-size:14px;word-break:break-all">' + esc(link) + '</span></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost" id="trCopy">Copy link</button><a class="btn btn-ghost" href="#/free-training" target="_blank" rel="noopener">Open page</a><button class="btn btn-metal" id="trCsv"' + (rows && rows.length ? "" : " disabled") + ">Download CSV</button></div></section>" +
        '<div class="tiles" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px"><div class="tile card pad"><span class="k">Total sign-ups</span><span class="v">' + (rows ? rows.length : "—") + "</span></div>" +
        Object.keys(per).map(function (k) { return '<div class="tile card pad"><span class="k">' + esc(k) + '</span><span class="v">' + per[k] + "</span></div>"; }).join("") + "</div>" +
        (err ? '<div class="note">' + esc(err) + "</div>" : "") +
        (rows === null ? '<div class="note">Loading…</div>' :
          '<section class="card"><div class="scroll-x"><table style="min-width:900px"><thead><tr style="background:var(--t-0c0c0d)"><th>Signed up</th><th>Name</th><th>Email</th><th>Phone</th><th>Telegram</th><th>Experience</th>' + (S.length ? "<th>Slot</th>" : "") + '<th class="r"></th></tr></thead><tbody>' +
          (rows.length ? rows.map(function (r) {
            return "<tr><td>" + esc(fmt(r.at)) + "</td><td>" + esc(r.name) + '</td><td><a href="mailto:' + esc(r.email) + '">' + esc(r.email) + "</a></td><td>" + esc(r.phone || "") + "</td><td>" + (r.telegram ? '<a href="https://t.me/' + esc(r.telegram) + '" target="_blank" rel="noopener">@' + esc(r.telegram) + "</a>" : "") + "</td><td>" + esc(r.level || "") + "</td>" + (S.length ? "<td>" + esc(r.slot || "") + "</td>" : "") + '<td class="r"><button class="btn btn-ghost" data-rm="' + esc(r.id) + '" style="height:30px;font-size:12px">Remove</button></td></tr>';
          }).join("") : '<tr><td colspan="8" class="muted">No sign-ups yet. Share the link above.</td></tr>') +
          "</tbody></table></div></section>");
      var cp = page.querySelector("#trCopy");
      if (cp) cp.onclick = function () { try { navigator.clipboard.writeText(link); cp.textContent = "Copied"; } catch (e) {} };
      var dl = page.querySelector("#trCsv");
      if (dl) dl.onclick = csv;
      Array.prototype.forEach.call(page.querySelectorAll("[data-rm]"), function (b) {
        b.onclick = function () {
          b.disabled = true;
          core.call("/admin/training/remove", { id: b.dataset.rm }).then(load).catch(function (e) { err = "Couldn't remove: " + e.message; draw(); });
        };
      });
    }
    function fmt(iso) { if (!iso) return ""; var d = new Date(iso); return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/London" }) + " " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" }); }
    function csv() {
      var head = ["Signed up", "Name", "Email", "Phone", "Telegram", "Experience", "Slot"];
      var lines = [head].concat(rows.map(function (r) { return [fmt(r.at), r.name, r.email, r.phone, r.telegram ? "@" + r.telegram : "", r.level, r.slot]; }))
        .map(function (a) { return a.map(function (v) { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(","); }).join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([lines], { type: "text/csv" }));
      a.download = "free-training-signups.csv"; a.click();
    }
    function load() {
      return core.call("/admin/training").then(function (j) { rows = j.signups || []; err = ""; draw(); }).catch(function (e) { rows = []; err = "Couldn't load sign-ups: " + e.message; draw(); });
    }
    draw(); load();
  };
})();
