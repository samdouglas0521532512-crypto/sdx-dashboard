/* SDX Members Dashboard: QTX section pages (Cypher live sessions, apply to be an IB). The QTX trade ideas groups are in app.js. */
(function () {
  "use strict";
  var P = window.SDX_PAGES = window.SDX_PAGES || {};
  function X() { return window.SDX; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function Q() { return (window.SDX_CONFIG || {}).QTX || {}; }


  var HEADS = {
    cypher: ["Cypher Live Sessions", "Live sessions on the Cypher Scanner, and the recordings."],
    ib: ["Apply to be an IB", "Bring people into QTX and earn from the trades they place."]
  };
  function head(sub) {
    var h = HEADS[sub];
    return '<section class="hero"><h1>' + esc(h[0]) + "</h1><div>" + esc(h[1]) + "</div></section>";
  }
  function btn(url, label) {
    return url ? '<a class="btn btn-metal" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + "</a>"
      : '<span class="btn btn-ghost" style="pointer-events:none;opacity:.7">Link coming soon</span>';
  }

  // ---------- Cypher Live Sessions ----------
  function cypher() {
    var q = Q(), recs = q.CYPHER_RECORDINGS || [];
    var list = function (arr) { return '<ol class="ind-steps">' + arr.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol>"; };
    return '<section class="card pad" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><div class="eyebrow">LIVE SESSIONS</div><div style="font-size:20px;font-weight:600">Cypher Live Sessions</div>' +
      '<div class="note" style="font-size:13px">' + esc(q.CYPHER_TIMES || "Session times are posted in the QTX groups.") + "</div></div>" + btn(q.CYPHER_CALL_URL, "Join the session") + "</section>" +
      '<div class="ind-two"><div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">What the sessions cover</div><section class="card pad">' + list([
        "Basic market structure, so you know which way price is going.",
        "Order flow, and how the market moves through its cycle.",
        "How to read the Cypher Scanner and its signals.",
        "Live examples, taking the scanner's trades the right way."
      ]) + "</section></div>" +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">How we use the scanner</div><section class="card pad">' + list([
        "Check the 15 minute chart. Price going down, only look for sells. Going up, only look for buys.",
        "Check the 5 minute or 1 minute chart is going the same way. All three agreeing is the best trade.",
        "Wait for the scanner to give a buy or sell signal, then get in.",
        "Stop loss about 20 to 30 pips plus a bit for the spread. Never more than 60 pips.",
        "TP1 hits, move your stop to entry. TP2 hits, close the trade."
      ]) + "</section></div></div>" +
      '<div class="sec-t">Session recordings</div>' +
      (recs.length ? '<div style="display:flex;flex-direction:column;gap:10px">' + recs.map(function (r) {
        return '<section class="card pad" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><div style="font-size:14px;font-weight:600">' + esc(r.title) + '</div><div class="note" style="font-size:12px">' + esc(r.date || "") + "</div></div>" + btn(r.url, "Watch") + "</section>";
      }).join("") + "</div>" : '<section class="card pad note">Recordings of the Cypher live sessions go up here after each session.</section>');
  }

  // ---------- Become an IB ----------
  function ib() {
    var m = (X() && X().state && X().state.member) || {}, mail = (X() && X().state && X().state.session && X().state.session.user.email) || "";
    var field = function (id, label, input) { return '<label style="display:flex;flex-direction:column;gap:6px"><span class="note" style="font-size:12px">' + label + "</span>" + input + "</label>"; };
    var sel = function (id, opts) { return '<select id="' + id + '" class="input">' + opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + "</select>"; };
    return '<section class="card pad" style="display:flex;flex-direction:column;gap:14px"><div class="eyebrow">QTX IB</div><div style="font-size:20px;font-weight:600">Become a QTX IB</div>' +
      '<div style="font-size:14px;line-height:1.7;color:var(--t-d7dade)">An IB (introducing broker) brings people into QTX. They join QTX through your link and you earn from the trades they place. You get training, content and daily support from us to grow it.</div></section>' +
      '<div class="ind-two"><div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">What we expect each day</div><section class="card pad"><ol class="ind-steps">' +
        ["Post your content: 5 trial reels, 3 main reels and 3 TikToks.", "Get at least 20 people onto the overview call.", "Book as many calls with people as you can and help them get started.", "Turn up to your 1-1 with us and be honest about your numbers."].map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol></section></div>" +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">Apply</div><section class="card pad" style="display:flex;flex-direction:column;gap:12px">' +
        field("ibName", "Full name", '<input id="ibName" class="input" value="' + esc(m.name || "") + '">') +
        field("ibMail", "Email", '<input id="ibMail" class="input" type="email" value="' + esc(mail) + '">') +
        field("ibTg", "Telegram username", '<input id="ibTg" class="input" placeholder="@username">') +
        field("ibWhere", "Where are you based?", '<input id="ibWhere" class="input">') +
        field("ibExp", "How long have you been trading?", sel("ibExp", ["Just starting", "Under 1 year", "1 to 3 years", "3 years or more"])) +
        field("ibReach", "How many people do you think you could bring in?", sel("ibReach", ["1 to 10", "10 to 50", "50 to 100", "100+"])) +
        field("ibWhy", "Why do you want to be an IB?", '<textarea id="ibWhy" class="input" rows="4"></textarea>') +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button class="btn btn-metal" id="ibSend" type="button">Send application</button><span class="note" id="ibMsg" style="font-size:12px"></span></div>' +
      "</section></div></div>";
  }
  function bindIb(page) {
    var b = page.querySelector("#ibSend"); if (!b) return;
    b.onclick = function () {
      var v = function (id) { return (page.querySelector("#" + id).value || "").trim(); };
      if (!v("ibName") || !v("ibMail") || !v("ibTg")) { page.querySelector("#ibMsg").textContent = "Fill in your name, email and Telegram first."; return; }
      var to = Q().IB_APPLY_EMAIL || "samdouglas@sdtradingeducation.com";
      var text = "Name: " + v("ibName") + "\nEmail: " + v("ibMail") + "\nTelegram: " + v("ibTg") + "\nBased in: " + v("ibWhere") + "\nTrading for: " + v("ibExp") + "\nCould bring in: " + v("ibReach") + "\n\nWhy I want to be an IB:\n" + v("ibWhy");
      location.href = "mailto:" + to + "?subject=" + encodeURIComponent("QTX IB application - " + v("ibName")) + "&body=" + encodeURIComponent(text);
      page.querySelector("#ibMsg").textContent = "Your email app should open with the application filled in. Press send there.";
    };
  }

  function show(page, sub) {
    page.innerHTML = head(sub) + '<div style="display:flex;flex-direction:column;gap:22px">' + (sub === "cypher" ? cypher() : ib()) + "</div>";
    if (sub === "ib") bindIb(page);
  }
  P.qtxlive = function (page) { show(page, "cypher"); };
  P.qtxib = function (page) { show(page, "ib"); };
})();
