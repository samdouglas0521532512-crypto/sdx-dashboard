/* SDX Members Dashboard: QTX Members section (QTX Trade Ideas chats, results, Cipher calls, apply to be an IB) */
(function () {
  "use strict";
  var P = window.SDX_PAGES = window.SDX_PAGES || {};
  function X() { return window.SDX; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function Q() { return (window.SDX_CONFIG || {}).QTX || {}; }

  var TABS = [["", "Trade Ideas"], ["results", "Results"], ["cipher", "Cipher Calls"], ["ib", "Become an IB"]];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function head(sub) {
    return '<section class="hero"><div class="eyebrow">QTX MEMBERS</div><h1>QTX <span class="metal-text">Members</span></h1><div>Everything for QTX members in one place. The trade ideas chats, the results, the Cipher calls, and how to become an IB.</div></section>' +
      '<div class="tabs" style="align-self:flex-start;flex-wrap:wrap">' + TABS.map(function (t) {
        return '<a class="tab' + (sub === t[0] ? " on" : "") + '" href="#/qtx' + (t[0] ? "/" + t[0] : "") + '" style="display:inline-flex;align-items:center">' + t[1] + "</a>";
      }).join("") + "</div>";
  }
  function btn(url, label) {
    return url ? '<a class="btn btn-metal" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + "</a>"
      : '<span class="btn btn-ghost" style="pointer-events:none;opacity:.7">Link coming soon</span>';
  }
  var risk = '<div class="note" style="font-size:12px;padding:10px 14px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--t-2a2b2f)">These trade ideas are for education only. Past results do not guarantee future results. Trading carries high risk.</div>';

  // ---------- Trade Ideas: the QTX group and every chat in it ----------
  function ideas() {
    var q = Q(), chats = q.CHATS || [];
    return '<section class="card pad" style="display:flex;flex-direction:column;gap:16px">' + risk +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><div class="eyebrow">TELEGRAM</div><div style="font-size:20px;font-weight:600">QTX Trade Ideas</div>' +
      '<div class="note" style="font-size:13px">The main QTX group. Trade ideas go out here through the day with entry, stop loss and take profits.</div></div>' + btn(q.GROUP_URL, "Open QTX Trade Ideas") + "</div></section>" +
      '<div class="sec-t">All the chats</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">' + chats.map(function (c) {
        return '<section class="card pad" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between"><div><div style="font-size:15px;font-weight:600;margin-bottom:6px">' + esc(c.name) + '</div><div class="note" style="font-size:13px;line-height:1.6">' + esc(c.blurb || "") + "</div></div><div>" + btn(c.url, "Open chat") + "</div></section>";
      }).join("") + "</div>";
  }

  // ---------- Results: month by month ----------
  function results() {
    var rows = (Q().RESULTS || []).slice().sort(function (a, b) { return a.month < b.month ? 1 : -1; });
    if (!rows.length) return '<section class="card pad note">QTX results go up here month by month once they are added.</section>';
    var R = function (x) { x = Math.round(x * 10) / 10; return (x > 0 ? "+" : "") + x + "R"; };
    var col = function (x) { return x > 0 ? "pos" : x < 0 ? "neg" : ""; };
    var wr = function (w, l) { return w + l ? Math.round(w / (w + l) * 100) + "%" : "-"; };
    var T = { n: 0, w: 0, l: 0, b: 0, r: 0 };
    var body = rows.map(function (m) {
      var w = +m.wins || 0, l = +m.losses || 0, b = +m.be || 0, r = +m.r || 0, n = w + l + b;
      T.n += n; T.w += w; T.l += l; T.b += b; T.r += r;
      return '<tr class="mt-row ' + (r > 0 ? "up" : r < 0 ? "down" : "") + '"><td class="mt-m">' + MON[+m.month.slice(5) - 1] + " " + m.month.slice(0, 4) + '</td><td class="r">' + n + '</td><td class="r pos">' + w + '</td><td class="r neg">' + l + '</td><td class="r">' + b + '</td><td class="r">' + wr(w, l) + '</td><td class="r mt-r ' + col(r) + '">' + R(r) + "</td></tr>";
    }).join("");
    var tile = function (k, v, c) { return '<div class="tile"><span class="k">' + k + '</span><span class="v ' + (c || "") + '">' + esc(String(v)) + "</span></div>"; };
    return '<section class="card pad" style="display:flex;flex-direction:column;gap:14px"><div class="sec-t">QTX · all time</div><div class="tiles">' +
      tile("Trades", T.n) + tile("Win rate", wr(T.w, T.l)) + tile("Wins / losses / BE", T.w + " / " + T.l + " / " + T.b) + tile("Total", R(T.r), col(T.r)) + "</div></section>" +
      '<div class="sec-t">Month by month</div><section class="card mtable scroll-x"><table><thead><tr><th>Month</th><th class="r">Trades</th><th class="r">Wins</th><th class="r">Losses</th><th class="r">BE</th><th class="r">Win rate</th><th class="r">Total R</th></tr></thead><tbody>' + body +
      '</tbody><tfoot><tr class="mt-row mt-tot ' + (T.r > 0 ? "up" : T.r < 0 ? "down" : "") + '"><td class="mt-m">Total</td><td class="r">' + T.n + '</td><td class="r pos">' + T.w + '</td><td class="r neg">' + T.l + '</td><td class="r">' + T.b + '</td><td class="r">' + wr(T.w, T.l) + '</td><td class="r mt-r ' + col(T.r) + '">' + R(T.r) + "</td></tr></tfoot></table></section>" +
      '<div class="note">Results in R, so they work on any account size. Win rate counts wins and losses only.</div>';
  }

  // ---------- Cipher Calls ----------
  function cipher() {
    var q = Q(), recs = q.CIPHER_RECORDINGS || [];
    var list = function (arr) { return '<ol class="ind-steps">' + arr.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol>"; };
    return '<section class="card pad" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><div class="eyebrow">LIVE CALLS</div><div style="font-size:20px;font-weight:600">Cipher Calls</div>' +
      '<div class="note" style="font-size:13px">' + esc(q.CIPHER_TIMES || "Call times are posted in the QTX Trade Ideas group.") + "</div></div>" + btn(q.CIPHER_CALL_URL, "Join the call") + "</section>" +
      '<div class="ind-two"><div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">What the calls cover</div><section class="card pad">' + list([
        "Basic market structure, so you know which way price is going.",
        "Order flow, and how the market moves through its cycle.",
        "How to read the Cipher Scanner and its signals.",
        "Live examples, taking the scanner's trades the right way."
      ]) + "</section></div>" +
      '<div style="display:flex;flex-direction:column;gap:12px"><div class="sec-t">How we use the scanner</div><section class="card pad">' + list([
        "Check the 15 minute chart. Price going down, only look for sells. Going up, only look for buys.",
        "Check the 5 minute or 1 minute chart is going the same way. All three agreeing is the best trade.",
        "Wait for the scanner to give a buy or sell signal, then get in.",
        "Stop loss about 20 to 30 pips plus a bit for the spread. Never more than 60 pips.",
        "TP1 hits, move your stop to entry. TP2 hits, close the trade."
      ]) + "</section></div></div>" +
      '<div class="sec-t">Call recordings</div>' +
      (recs.length ? '<div style="display:flex;flex-direction:column;gap:10px">' + recs.map(function (r) {
        return '<section class="card pad" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><div><div style="font-size:14px;font-weight:600">' + esc(r.title) + '</div><div class="note" style="font-size:12px">' + esc(r.date || "") + "</div></div>" + btn(r.url, "Watch") + "</section>";
      }).join("") + "</div>" : '<section class="card pad note">Recordings of the Cipher calls go up here after each call.</section>');
  }

  // ---------- Become an IB ----------
  function ib() {
    var m = (X() && X().state && X().state.member) || {}, mail = (X() && X().state && X().state.session && X().state.session.user.email) || "";
    var field = function (id, label, input) { return '<label style="display:flex;flex-direction:column;gap:6px"><span class="note" style="font-size:12px">' + label + "</span>" + input + "</label>"; };
    var sel = function (id, opts) { return '<select id="' + id + '" class="input">' + opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + "</select>"; };
    return '<section class="card pad" style="display:flex;flex-direction:column;gap:14px"><div class="eyebrow">QTX IB</div><div style="font-size:20px;font-weight:600">Become a QTX IB</div>' +
      '<div style="font-size:14px;line-height:1.7;color:var(--t-d7dade)">An IB (introducing broker) brings people into QTX. They join the free trade ideas through your link and you earn from the trades they place. You get training, content and daily support from us to grow it.</div></section>' +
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

  P.qtx = function (page, parts) {
    var sub = (parts && parts[0]) || "";
    if (["", "results", "cipher", "ib"].indexOf(sub) < 0) sub = "";
    page.innerHTML = head(sub) + '<div style="display:flex;flex-direction:column;gap:22px">' + (sub === "results" ? results() : sub === "cipher" ? cipher() : sub === "ib" ? ib() : ideas()) + "</div>";
    if (sub === "ib") bindIb(page);
  };
})();
