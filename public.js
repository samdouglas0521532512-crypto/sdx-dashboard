/* SDX Members Dashboard: free public account (email sign-up) pages */
(function () {
  "use strict";
  var P = window.SDX_PAGES;
  function X() { return window.SDX; }
  function C() { return window.SDX_CONFIG || {}; }
  function esc(s) { return X().esc(s); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function head(eyebrow, a, b, sub) {
    return '<section class="hero"><h1>' + a + " " + String(b).replace(/\.$/, "") + "</h1>" + (sub ? "<div>" + sub + "</div>" : "") + "</section>";
  }
  function tile(k, v, cls) { return '<div class="tile"><span class="k">' + k + '</span><span class="v ' + (cls || "") + '">' + esc(v) + "</span></div>"; }
  function today() { return new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }); }
  function tgUrl() { return C().FREE_TRADE_SERVICE_URL || "https://t.me/sdxsupportbot"; }

  var css = document.createElement("style");
  css.textContent =
    ".pub-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}" +
    ".pub-card{display:flex;flex-direction:column;gap:10px;padding:22px;color:var(--t-f4f4f5)}.pub-card:hover{box-shadow:inset 0 0 0 1px var(--t-3a3b3f)}" +
    ".pub-card .t{font:600 18px var(--sg)}.pub-card .ic{width:38px;height:38px;border-radius:10px;background:var(--t-151517);display:flex;align-items:center;justify-content:center}.pub-card .ic svg{width:18px;height:18px}" +
    ".up-strip{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:22px 24px}" +
    ".plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}.plan{display:flex;flex-direction:column;gap:14px;padding:24px}" +
    ".plan ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px;font-size:14px}.plan li{display:flex;gap:10px}.plan li:before{content:'';flex:none;width:6px;height:6px;margin-top:7px;border-radius:50%;background:var(--metal)}" +
    ".plan.top{box-shadow:inset 0 0 0 1px var(--t-c9ccd1)}.price{font:700 34px var(--sg)}";
  document.head.appendChild(css);

  function upgradeStrip() {
    return '<section class="card up-strip"><div style="display:flex;flex-direction:column;gap:6px;max-width:560px"><div class="eyebrow">WANT MORE?</div>' +
      '<div style="font:600 20px var(--sg)">Get the trades and the full journal.</div>' +
      '<div class="note" style="font-size:13px">Join the free Trade Service on Telegram to get my trade ideas, or get the Elite Pack for the full journal, AI reviews and 1-1 calls.</div></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-ghost" href="' + esc(tgUrl()) + '" target="_blank" rel="noopener">Join the Trade Service</a><a class="btn btn-metal" href="#/upgrade">See what you get</a></div></section>';
  }
  P.upgradeStrip = upgradeStrip;

  // ======================= SHARED: journal data =======================
  // Trades save to journal_trades. Extra fields (time, grade, confluences, emotions, mistakes, chart link, risk)
  // are kept inside notes after a hidden marker, so no database change is needed.
  // If the database won't take it, trades save on this device instead.
  var J = { rows: [], local: false, loaded: false, open: null, tab: "trades", period: "all", pair: "", cal: null };
  var LKEY = "sdx_pub_journal", MARK = "\n⁣SDX:";
  function localRows() { try { return JSON.parse(localStorage.getItem(LKEY) || "[]"); } catch (e) { return []; } }
  function saveLocal(rows) { try { localStorage.setItem(LKEY, JSON.stringify(rows.map(pack))); } catch (e) {} }
  function unpack(t) {
    var o = Object.assign({}, t), n = String(o.notes || ""), i = n.indexOf(MARK);
    o.x = {};
    if (i > -1) { try { o.x = JSON.parse(n.slice(i + MARK.length)) || {}; } catch (e) {} n = n.slice(0, i); }
    o.notes = n; return o;
  }
  function pack(t) {
    var o = { trade_date: t.trade_date || null, pair: t.pair || "", setup: t.setup || "", side: t.side || "", session: t.session || "", result: t.result || "", r: t.r == null || t.r === "" ? null : +t.r };
    var x = t.x || {}, has = Object.keys(x).some(function (k) { var v = x[k]; return Array.isArray(v) ? v.length : v !== "" && v != null; });
    o.notes = (t.notes || "") + (has ? MARK + JSON.stringify(x) : "");
    if (t.id != null) o.id = t.id;
    return o;
  }
  async function load(force) {
    if (J.loaded && !force) return;
    try {
      var r = await X().sb.from("journal_trades").select("*").order("trade_date", { ascending: false });
      if (r.error) throw r.error;
      J.rows = (r.data || []).map(unpack); J.local = false;
    } catch (e) { J.rows = localRows().map(unpack); J.local = true; }
    J.loaded = true;
  }
  function res(t) { var r = String(t.result || ""); return r === "Win" ? "w" : r === "Loss" ? "l" : "b"; }
  function sum(T) {
    var o = { n: T.length, w: 0, l: 0, b: 0, r: 0, plan: 0, planN: 0 };
    T.forEach(function (t) { var k = res(t); o[k]++; o.r += +t.r || 0; if (t.x && t.x.plan) { o.planN++; if (t.x.plan === "Yes") o.plan++; } });
    o.wr = o.w + o.l ? Math.round(o.w / (o.w + o.l) * 100) : null;
    o.avg = o.n ? o.r / o.n : 0;
    return o;
  }
  function fR(x, d) { x = +x || 0; return (x > 0 ? "+" : x < 0 ? "-" : "") + Math.abs(x).toFixed(d == null ? 1 : d) + "R"; }
  function col(x) { return x > 0 ? "pos" : x < 0 ? "neg" : ""; }
  function ukNow() { var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return p; }
  function inPeriod(t, per) {
    if (per === "all" || !t.trade_date) return per === "all";
    var d = new Date(t.trade_date + "T12:00:00Z"), now = new Date(today() + "T12:00:00Z");
    if (per === "today") return t.trade_date === today();
    if (per === "month") return t.trade_date.slice(0, 7) === today().slice(0, 7);
    if (per === "week") { var dow = (now.getUTCDay() + 6) % 7, start = new Date(now.getTime() - dow * 864e5); return d >= new Date(start.toISOString().slice(0, 10) + "T00:00:00Z") && d <= now; }
    return true;
  }
  function sessionOf(time) {
    if (!time) return "";
    var m = +time.slice(0, 2) * 60 + +time.slice(3, 5);
    if (m >= 780 && m < 1020) return "London / New York";
    if (m >= 480 && m < 780) return "London";
    if (m >= 1020 && m < 1320) return "New York";
    return "Asia";
  }
  function dayOf(d) { return d ? new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }) : ""; }
  function fmtD(d) { return d ? new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }) : ""; }

  // ---- steps people tick off on the home page ----
  var SKEY = "sdx_pub_steps";
  function steps() { try { return JSON.parse(localStorage.getItem(SKEY) || "{}"); } catch (e) { return {}; } }
  function markStep(k) { var o = steps(); if (o[k]) return; o[k] = Date.now(); try { localStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) {} }
  P.pubStep = markStep;
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[href]"); if (a && /t\.me\//.test(a.getAttribute("href") || "")) markStep("service"); }, true);

  // ======================= HOME =======================
  var TOOLS = [
    ["journal", "journal", "Trade Journal", "Log every trade, find your best setups."],
    ["education", "education", "Free Bootcamp", "Six lessons, step by step."],
    ["toolkit/calendar", "calendar", "News Calendar", "What's coming up this week."],
    ["toolkit/lots", "lots", "Lot Size Calculator", "Risk the same on every trade."],
    ["toolkit/propcalc", "progress", "Prop Firm Calculator", "What it takes to pass."],
    ["indicator", "indicator", "Indicator", "Structure, liquidity and POIs on your chart."],
    ["service", "service", "Trade Service", "My trade ideas and results."],
    ["upgrade", "edu", "Upgrade", "Trade Service and Elite Pack."]
  ];
  var HP = { period: "month" };
  function spark(T) {
    var pts = T.slice().sort(function (a, b) { return (a.trade_date || "") < (b.trade_date || "") ? -1 : 1; }), c = 0, ys = [0];
    pts.forEach(function (t) { c += +t.r || 0; ys.push(c); });
    if (ys.length < 2) return '<div class="pq-empty">Your equity curve shows here once you log a trade.</div>';
    var W = 600, H = 120, mn = Math.min.apply(null, ys.concat(0)), mx = Math.max.apply(null, ys.concat(0)), rg = mx - mn || 1;
    var X0 = function (i) { return (i / (ys.length - 1)) * W; }, Y0 = function (v) { return 8 + (mx - v) / rg * (H - 16); };
    var d = ys.map(function (v, i) { return (i ? "L" : "M") + X0(i).toFixed(1) + " " + Y0(v).toFixed(1); }).join(" ");
    return '<svg class="pq-spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-label="Equity curve in R"><line x1="0" x2="' + W + '" y1="' + Y0(0).toFixed(1) + '" y2="' + Y0(0).toFixed(1) + '" class="z"/><path d="' + d + " L" + W + " " + H + " L0 " + H + ' Z" class="a"/><path d="' + d + '" class="l"/></svg>';
  }
  P.pubhome = async function (page) {
    var st = X().state, nm = (st.member && st.member.name) || "";
    var p = ukNow(), h = +p.hour % 24, hi = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    var day = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" });
    page.innerHTML = '<header class="dhead"><div class="dhead-l">' + X().JV + "<div><h1>" + hi + (nm ? ", " + esc(nm.split(" ")[0]) : "") + '</h1><div class="sub">' + esc(day) + '</div></div></div>' +
      '<a class="dnext" href="#/upgrade"><span class="dot"></span><span>' + (X().state.member && X().state.member.qtx ? "QTX Member" : "Free account") + '</span><span class="muted">Upgrade &rarr;</span></a></header><div id="pqBody"><div class="note">Loading…</div></div>';
    await load();
    if (!$("#pqBody", page)) return;
    drawHome(page);
  };
  function drawHome(page) {
    var T = J.rows.filter(function (t) { return inPeriod(t, HP.period); }), S = sum(T), all = sum(J.rows), sp = steps();
    var tabs = [["today", "Today"], ["week", "This week"], ["month", "This month"], ["all", "All time"]].map(function (x) { return '<button class="tab' + (x[0] === HP.period ? " on" : "") + '" data-hp="' + x[0] + '">' + x[1] + "</button>"; }).join("");
    var todo = [
      ["journal", "Log your first trade", "Your stats and equity curve start here.", J.rows.length > 0, "#/journal"],
      ["education", "Start the Free Bootcamp", "Day 1 is the introduction to forex.", !!sp.education, "#/education"],
      ["indicator", "Add the free indicator", "Get structure and POIs on your own chart.", !!sp.indicator, "#/indicator"],
      ["service", "Join the Trade Service", "Get my trade ideas on Telegram for free.", !!sp.service, "#/service"]
    ], done = todo.filter(function (x) { return x[3]; }).length;
    $("#pqBody", page).innerHTML =
      '<section class="card pad pq-stats"><div class="pq-top"><div class="sec-t">Your trading</div><div class="tabs">' + tabs + "</div></div>" +
        '<div class="pq-grid"><div class="tiles pq-tiles">' + tile("Trades", String(S.n)) + tile("Win rate", S.wr == null ? "-" : S.wr + "%") + tile("Total", fR(S.r), col(S.r)) + tile("Average per trade", fR(S.avg, 2), col(S.avg)) + "</div>" +
        '<div class="pq-curve"><div class="pq-cl"><span>Equity curve</span><span class="muted">All time · ' + fR(all.r) + "</span></div>" + spark(J.rows) + "</div></div></section>" +
      '<div class="pq-row"><section class="card pad pq-todo"><div class="pq-cl"><span class="sec-t">Get started</span><span class="muted">' + done + " of 4 done</span></div>" +
        '<div class="pq-bar"><i style="width:' + done * 25 + '%"></i></div>' +
        todo.map(function (x, i) { return '<a class="pq-step' + (x[3] ? " done" : "") + '" href="' + x[4] + '"><span class="pq-n">' + (x[3] ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><polyline points="5 12 10 17 19 7"/></svg>' : i + 1) + '</span><span class="pq-st"><b>' + x[1] + "</b><span>" + x[2] + '</span></span><span class="pq-go">&rsaquo;</span></a>'; }).join("") + "</section>" +
        '<section class="card pad pq-sess"><div class="pq-cl"><span class="sec-t">Market sessions</span><span class="muted" id="clock"></span></div><div id="sessions"></div>' +
        '<div class="pq-best"><div class="pq-lab">Best times to trade (UK)</div><div><span>London open</span><b>08:00 – 10:30</b></div><div><span>New York open</span><b>13:30 – 16:00</b></div><div><span>Asia</span><b>Builds the range</b></div></div></section></div>' +
      '<div class="sec-t" style="margin-top:4px">Your tools</div><div class="pq-tools">' + TOOLS.map(function (c) {
        return '<a class="card pq-tool" href="#/' + c[0] + '"><span class="ic">' + X().svg(c[1]) + '</span><span class="pq-st"><b>' + c[2] + "</b><span>" + c[3] + '</span></span><span class="pq-go">&rsaquo;</span></a>';
      }).join("") + "</div>" + upgradeStrip();
    $$("[data-hp]", page).forEach(function (b) { b.onclick = function () { HP.period = b.dataset.hp; drawHome(page); }; });
    X().drawSessions();
  }

  // ======================= TRADE JOURNAL =======================
  var PAIRS = ["XAUUSD", "EURUSD", "GBPUSD", "USDJPY", "GBPJPY", "US30", "NAS100", "GER30", "BTCUSD"];
  var CONF = ["BOS", "iBOS", "MSS", "Liquidity sweep", "Order block", "FVG", "Premium / discount", "Session high / low", "News"];
  var EMO = ["Calm", "Confident", "Patient", "Anxious", "FOMO", "Revenge", "Bored", "Tired"];
  var MIS = ["Entered early", "No confirmation", "Moved stop loss", "Closed too early", "Risked too much", "Overtraded", "Traded the news", "Chased price"];
  var GRADES = ["A+", "A", "B", "C"];
  P.pubjournal = async function (page) {
    page.innerHTML = '<div class="note">Loading…</div>';
    await load();
    J.open = null;
    draw(page);
  };
  function filtered() { return J.rows.filter(function (t) { return inPeriod(t, J.period) && (!J.pair || t.pair === J.pair); }); }
  function groupBy(T, fn) {
    var g = {}; T.forEach(function (t) { var k = fn(t) || "Not set"; (g[k] = g[k] || []).push(t); });
    return Object.keys(g).map(function (k) { var s = sum(g[k]); s.k = k; return s; }).sort(function (a, b) { return b.r - a.r; });
  }
  function bdCard(title, rows) {
    return '<section class="card pad pj-bd"><div class="sec-t">' + title + "</div>" + (rows.length ? '<div class="pj-bdr pj-bdh"><span></span><span>Trades</span><span>Win rate</span><span>R</span></div>' + rows.map(function (r) {
      return '<div class="pj-bdr"><span>' + esc(r.k) + "</span><span>" + r.n + "</span><span>" + (r.wr == null ? "-" : r.wr + "%") + '</span><span class="' + col(r.r) + '">' + fR(r.r) + "</span></div>";
    }).join("") : '<div class="note" style="font-size:13px">Nothing yet.</div>') + "</section>";
  }
  function countCard(title, T, key, bad) {
    var c = {}; T.forEach(function (t) { var v = t.x && t.x[key]; (Array.isArray(v) ? v : v ? [v] : []).forEach(function (k) { c[k] = (c[k] || 0) + 1; }); });
    var ks = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }), mx = ks.length ? c[ks[0]] : 1;
    return '<section class="card pad pj-bd"><div class="sec-t">' + title + "</div>" + (ks.length ? ks.map(function (k) {
      return '<div class="pj-cnt"><span>' + esc(k) + '</span><span class="pj-cb"><i class="' + (bad ? "bad" : "") + '" style="width:' + Math.round(c[k] / mx * 100) + '%"></i></span><b>' + c[k] + "</b></div>";
    }).join("") : '<div class="note" style="font-size:13px">Nothing logged yet.</div>') + "</section>";
  }
  function calHtml(T) {
    var base = J.cal || today().slice(0, 7), y = +base.slice(0, 4), m = +base.slice(5, 7) - 1;
    var first = new Date(Date.UTC(y, m, 1)), days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), off = (first.getUTCDay() + 6) % 7;
    var by = {}; T.forEach(function (t) { if (t.trade_date && t.trade_date.slice(0, 7) === base) { var d = +t.trade_date.slice(8, 10); (by[d] = by[d] || []).push(t); } });
    var ms = sum([].concat.apply([], Object.keys(by).map(function (k) { return by[k]; })));
    var cells = ""; for (var i = 0; i < off; i++) cells += '<div class="pj-day pj-blank"></div>';
    for (var d = 1; d <= days; d++) {
      var ts = by[d], s = ts ? sum(ts) : null;
      cells += '<div class="pj-day' + (s ? (s.r > 0 ? " up" : s.r < 0 ? " down" : " be") : "") + '"><span class="dn">' + d + "</span>" + (s ? '<b class="' + col(s.r) + '">' + fR(s.r) + "</b><span class=\"tn\">" + s.n + " trade" + (s.n === 1 ? "" : "s") + "</span>" : "") + "</div>";
    }
    var name = first.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
    return '<section class="card pad"><div class="pq-top"><div style="display:flex;align-items:center;gap:8px"><button class="btn btn-ghost pj-nav" data-cal="-1" aria-label="Previous month">&lsaquo;</button><span class="sec-t" style="min-width:140px;text-align:center">' + name + '</span><button class="btn btn-ghost pj-nav" data-cal="1" aria-label="Next month">&rsaquo;</button></div>' +
      '<div class="muted" style="font-size:13px">' + ms.n + " trades · " + (ms.wr == null ? "-" : ms.wr + "%") + ' win rate · <b class="' + col(ms.r) + '">' + fR(ms.r) + "</b></div></div>" +
      '<div class="pj-cal">' + ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(function (w) { return '<div class="pj-wd">' + w + "</div>"; }).join("") + cells + "</div></section>";
  }
  function draw(page) {
    var T = filtered(), S = sum(T), pairs = [];
    J.rows.forEach(function (t) { if (t.pair && pairs.indexOf(t.pair) < 0) pairs.push(t.pair); });
    var best = groupBy(T.filter(function (t) { return t.x && t.x.grade; }), function (t) { return t.setup; })[0];
    var bestPair = groupBy(T, function (t) { return t.pair; })[0];
    var html = '<div class="pj-head"><div><h1 class="pj-h">Trade Journal</h1><div class="note">Log every trade. Your stats, breakdowns and calendar fill in on their own. Breakevens don\'t count towards your win rate.</div></div><button class="btn btn-metal" id="newT">+ New trade</button></div>' +
      (J.local ? '<div class="note" style="font-size:12px">Your trades are saved on this device.</div>' : "") +
      '<div class="pj-bar"><div class="tabs">' + [["trades", "Trades"], ["stats", "Stats"], ["calendar", "Calendar"]].map(function (x) { return '<button class="tab' + (J.tab === x[0] ? " on" : "") + '" data-tab="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>" +
        '<div class="pj-filt"><select class="input" id="fPer" aria-label="Period">' + [["all", "All time"], ["month", "This month"], ["week", "This week"], ["today", "Today"]].map(function (x) { return '<option value="' + x[0] + '"' + (J.period === x[0] ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select>" +
        '<select class="input" id="fPair" aria-label="Pair"><option value="">All pairs</option>' + pairs.map(function (x) { return '<option' + (J.pair === x ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="tiles">' + tile("Trades", String(S.n)) + tile("Win rate", S.wr == null ? "-" : S.wr + "%") + tile("Total", fR(S.r), col(S.r)) + tile("Average per trade", fR(S.avg, 2), col(S.avg)) + tile("Followed my plan", S.planN ? Math.round(S.plan / S.planN * 100) + "%" : "-") + tile("Best pair", bestPair && bestPair.r > 0 ? bestPair.k : "-") + "</div>";
    if (J.tab === "trades") {
      html += '<section class="card"><div class="scroll-x"><table class="pj-tbl"><thead><tr><th>Date</th><th>Session</th><th>Pair</th><th>Side</th><th>Setup</th><th>Grade</th><th>Result</th><th class="r">R</th></tr></thead><tbody>' +
        T.map(function (t) {
          var k = res(t), i = J.rows.indexOf(t);
          return '<tr class="pj-row" data-open="' + i + '" tabindex="0"><td><b style="font-weight:500">' + esc(fmtD(t.trade_date)) + '</b> <span class="muted">' + esc(dayOf(t.trade_date)) + (t.x.time ? " · " + esc(t.x.time) : "") + "</span></td><td class=\"muted\">" + esc(t.session || "") + '</td><td style="font-weight:600">' + esc(t.pair) + "</td><td>" + esc(t.side || "") + '</td><td class="muted">' + esc(t.setup || "") + "</td><td>" + (t.x.grade ? '<span class="pj-gr">' + esc(t.x.grade) + "</span>" : "") + '</td><td><span class="pill ' + (k === "w" ? "win" : k === "l" ? "loss" : "be") + '">' + esc(t.result || "") + '</span></td><td class="r ' + col(+t.r) + '" style="font-weight:600">' + (t.r == null ? "" : fR(t.r)) + "</td></tr>";
        }).join("") + "</tbody></table></div>" + (T.length ? "" : '<div class="pj-empty"><b>No trades yet</b><span>Click New trade to log your first one.</span></div>') + "</section>";
    } else if (J.tab === "stats") {
      html += '<section class="card pad"><div class="pq-cl"><span class="sec-t">Equity curve</span><span class="muted">' + fR(S.r) + "</span></div>" + spark(T) + "</section>" +
        '<div class="pj-grid">' + bdCard("By setup", groupBy(T, function (t) { return t.setup; })) + bdCard("By pair", groupBy(T, function (t) { return t.pair; })) + bdCard("By session", groupBy(T, function (t) { return t.session; })) + bdCard("By day", groupBy(T, function (t) { return dayOf(t.trade_date); })) + bdCard("By grade", groupBy(T, function (t) { return t.x.grade; })) + bdCard("Long vs short", groupBy(T, function (t) { return t.side; })) + countCard("Mistakes", T, "mistakes", true) + countCard("How I felt", T, "emotion") + "</div>";
    } else {
      html += calHtml(T);
    }
    html += upgradeStrip() + (J.open ? form(J.open) : "");
    page.innerHTML = html;
    $("#newT", page).onclick = function () { var p = ukNow(); J.open = { trade_date: today(), side: "Long", result: "Win", x: { time: p.hour + ":" + p.minute, conf: [], mistakes: [] } }; draw(page); };
    $$("[data-tab]", page).forEach(function (b) { b.onclick = function () { J.tab = b.dataset.tab; draw(page); }; });
    $("#fPer", page).onchange = function () { J.period = this.value; draw(page); };
    $("#fPair", page).onchange = function () { J.pair = this.value; draw(page); };
    $$("[data-cal]", page).forEach(function (b) { b.onclick = function () { var base = J.cal || today().slice(0, 7), d = new Date(Date.UTC(+base.slice(0, 4), +base.slice(5, 7) - 1 + +b.dataset.cal, 1)); J.cal = d.toISOString().slice(0, 7); draw(page); }; });
    $$("[data-open]", page).forEach(function (r) { var go = function () { var t = J.rows[+r.dataset.open]; J.open = JSON.parse(JSON.stringify(t)); J.open._i = +r.dataset.open; draw(page); }; r.onclick = go; r.onkeydown = function (e) { if (e.key === "Enter") go(); }; });
    if (J.open) bindForm(page);
  }
  function chips(name, list, sel, multi) {
    sel = Array.isArray(sel) ? sel : sel ? [sel] : [];
    return '<div class="pj-chips" data-chips="' + name + '" data-multi="' + (multi ? 1 : 0) + '">' + list.map(function (x) { return '<button type="button" class="pj-chip' + (sel.indexOf(x) > -1 ? " on" : "") + '" data-v="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div>";
  }
  function form(t) {
    var x = t.x || {}, setups = []; J.rows.forEach(function (r) { if (r.setup && setups.indexOf(r.setup) < 0) setups.push(r.setup); });
    var f = function (lab, inner, wide) { return '<label class="field' + (wide ? " wide" : "") + '">' + lab + inner + "</label>"; };
    return '<div class="panel-wrap"><section class="panel pj-form"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:20px;font-weight:600">' + (t._i != null ? "Edit trade" : "New trade") + '</div><button class="x" id="closeT" aria-label="Close">×</button></div>' +
      '<div class="pj-sec">The trade</div><div class="form-grid">' +
        f("Date", '<input class="input" type="date" id="t_date" value="' + esc(t.trade_date || "") + '">') + f("Time (UK)", '<input class="input" type="time" id="t_time" value="' + esc(x.time || "") + '">') +
        f("Pair", '<input class="input" id="t_pair" list="pjPairs" placeholder="XAUUSD" value="' + esc(t.pair || "") + '"><datalist id="pjPairs">' + PAIRS.map(function (p) { return "<option>" + p + "</option>"; }).join("") + "</datalist>") +
        f("Side", '<select class="input" id="t_side">' + ["Long", "Short"].map(function (o) { return "<option" + (t.side === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select>") +
        f("Setup", '<input class="input" id="t_setup" list="pjSetups" placeholder="e.g. BOS into OB" value="' + esc(t.setup || "") + '"><datalist id="pjSetups">' + setups.map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("") + "</datalist>") +
        f("Session", '<select class="input" id="t_session"><option value="">Work it out from the time</option>' + ["Asia", "London", "London / New York", "New York"].map(function (o) { return "<option" + (t.session === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select>") +
        f("Risk (%)", '<input class="input" type="number" step="0.1" min="0" id="t_risk" placeholder="1" value="' + esc(x.risk == null ? "" : x.risk) + '">') +
        f("Chart link", '<input class="input" id="t_chart" placeholder="TradingView snapshot link" value="' + esc(x.chart || "") + '">') +
      "</div>" +
      '<div class="pj-sec">Confluences</div>' + chips("conf", CONF, x.conf, true) +
      '<div class="pj-sec">Result</div><div class="form-grid">' +
        f("Result", '<select class="input" id="t_result">' + ["Win", "Loss", "Breakeven"].map(function (o) { return "<option" + (t.result === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select>") +
        f("R", '<input class="input" type="number" step="0.1" id="t_r" placeholder="2 for a win, -1 for a loss" value="' + esc(t.r == null ? "" : t.r) + '">') +
      "</div>" +
      '<div class="pj-sec">Review</div><div class="pj-two"><div><div class="pj-lab">Grade</div>' + chips("grade", GRADES, x.grade) + '</div><div><div class="pj-lab">Did you follow your plan?</div>' + chips("plan", ["Yes", "No"], x.plan) + "</div></div>" +
      '<div class="pj-lab">How did you feel?</div>' + chips("emotion", EMO, x.emotion) +
      '<div class="pj-lab">Any mistakes?</div>' + chips("mistakes", MIS, x.mistakes, true) +
      f("Notes", '<textarea class="input" id="t_notes" rows="4" style="height:auto;padding:12px" placeholder="Why you took it, how you managed it, what you\'d do differently">' + esc(t.notes || "") + "</textarea>", true) +
      (x.chart ? '<a class="note" style="font-size:13px" href="' + esc(x.chart) + '" target="_blank" rel="noopener">Open chart &rarr;</a>' : "") +
      '<div class="pj-acts">' + (t._i != null ? '<button class="btn btn-ghost" id="delT">Delete</button>' : "<span></span>") + '<div style="display:flex;align-items:center;gap:12px"><span class="muted" id="t_msg" style="font-size:12px"></span><button class="btn btn-metal" id="saveT">Save trade</button></div></div></section></div>';
  }
  function bindForm(page) {
    var t = J.open;
    $$("[data-chips]", page).forEach(function (g) {
      var multi = g.dataset.multi === "1";
      $$(".pj-chip", g).forEach(function (b) { b.onclick = function () { if (!multi) $$(".pj-chip", g).forEach(function (o) { if (o !== b) o.classList.remove("on"); }); b.classList.toggle("on"); }; });
    });
    var pick = function (name, multi) { var v = $$('[data-chips="' + name + '"] .pj-chip.on', page).map(function (b) { return b.dataset.v; }); return multi ? v : v[0] || ""; };
    $("#closeT", page).onclick = function () { J.open = null; draw(page); };
    $(".panel-wrap", page).onclick = function (e) { if (e.target === this) { J.open = null; draw(page); } };
    var del = $("#delT", page);
    if (del) del.onclick = async function () {
      if (!confirm("Delete this trade?")) return;
      var row = J.rows[t._i];
      if (J.local || row.id == null) { J.rows.splice(t._i, 1); if (J.local) saveLocal(J.rows); }
      else { await X().sb.from("journal_trades").delete().eq("id", row.id); await load(true); }
      J.open = null; draw(page);
    };
    $("#saveT", page).onclick = async function () {
      var g = function (i) { return $("#" + i, page).value; };
      if (!g("t_pair").trim()) { $("#t_msg", page).textContent = "Add the pair."; return; }
      var r = g("t_r") === "" ? null : parseFloat(g("t_r")), result = g("t_result");
      var row = { id: t.id, trade_date: g("t_date") || null, pair: g("t_pair").toUpperCase().trim(), side: g("t_side"), setup: g("t_setup").trim(), session: g("t_session") || sessionOf(g("t_time")), result: result, r: r == null && result === "Breakeven" ? 0 : r, notes: g("t_notes"),
        x: { time: g("t_time"), risk: g("t_risk") === "" ? null : parseFloat(g("t_risk")), chart: g("t_chart").trim(), conf: pick("conf", true), grade: pick("grade"), plan: pick("plan"), emotion: pick("emotion"), mistakes: pick("mistakes", true) } };
      this.disabled = true; $("#t_msg", page).textContent = "Saving…";
      if (!J.local) {
        var body = pack(row); delete body.id;
        var q = row.id != null ? await X().sb.from("journal_trades").update(body).eq("id", row.id) : await X().sb.from("journal_trades").insert(Object.assign(body, { user_id: X().state.session.user.id }));
        if (q && q.error) { J.local = true; J.rows = localRows().map(unpack); }
        else { await load(true); }
      }
      if (J.local) {
        if (t._i != null && J.rows[t._i]) J.rows[t._i] = row; else J.rows.unshift(row);
        J.rows.sort(function (a, b) { return (b.trade_date || "") < (a.trade_date || "") ? -1 : 1; });
        saveLocal(J.rows);
      }
      J.open = null; draw(page);
    };
  }

  // ======================= PROP FIRM CALCULATOR =======================
  var PC = { size: 100000, target: 8, dd: 10, daily: 5, risk: 1, rr: 2, wr: 50 };
  try { Object.assign(PC, JSON.parse(localStorage.getItem("sdx_propcalc") || "{}")); } catch (e) {}
  function fmt(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  P.propcalc = function (page) {
    var f = [["size", "Account size ($)", 1000], ["target", "Profit target (%)", 0.5], ["dd", "Max drawdown (%)", 0.5], ["daily", "Daily loss limit (%)", 0.5], ["risk", "Risk per trade (%)", 0.05], ["rr", "Average RR (1:?)", 0.1], ["wr", "Your win rate (%)", 1]];
    page.innerHTML = head("TOOLKIT", "Prop firm", "calculator.", "Put in your challenge rules and how you trade. It shows what it takes to pass and how close you can get to failing.") +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px"><section class="card pad"><div class="form-grid">' +
      f.map(function (x) { return '<label class="field">' + x[1] + '<input class="input" type="number" min="0" step="' + x[2] + '" data-k="' + x[0] + '" value="' + PC[x[0]] + '"></label>'; }).join("") +
      '</div></section><section class="card pad" id="pcOut" style="display:flex;flex-direction:column;gap:14px"></section></div>' + upgradeStrip();
    function calc() {
      var out = $("#pcOut", page), risk = PC.risk / 100 * PC.size, goal = PC.target / 100 * PC.size, dd = PC.dd / 100 * PC.size, daily = PC.daily / 100 * PC.size;
      if (!(risk > 0) || !(PC.rr > 0)) { out.innerHTML = '<div class="note">Put in your risk and RR.</div>'; return; }
      var win = risk * PC.rr, wr = Math.min(100, Math.max(0, PC.wr)) / 100, per = wr * win - (1 - wr) * risk;
      var winsNeeded = Math.ceil(goal / win), lossesToFail = Math.floor(dd / risk), lossesDaily = Math.floor(daily / risk);
      var tradesToPass = per > 0 ? Math.ceil(goal / per) : null;
      var rows = [
        ["Risk per trade", fmt(risk)], ["One win makes", fmt(win)], ["Profit target", fmt(goal)],
        ["Wins in a row to pass", winsNeeded], ["Losses in a row to fail", lossesToFail], ["Losses in one day to hit the daily limit", lossesDaily],
        ["Average made per trade", (per >= 0 ? "" : "-") + fmt(Math.abs(per))], ["Trades to pass on average", tradesToPass ? tradesToPass : "Won't pass at this win rate and RR"]
      ];
      out.innerHTML = '<div class="eyebrow">YOUR NUMBERS</div>' + rows.map(function (r) { return '<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--t-1a1a1c)"><span class="note" style="font-size:13px">' + r[0] + '</span><b style="font-family:var(--sg)">' + esc(r[1]) + "</b></div>"; }).join("") +
        '<div class="note" style="font-size:12px">' + (lossesToFail < 6 ? "You can only take " + lossesToFail + " losses in a row before you fail. Think about risking less." : "You have room for " + lossesToFail + " losses in a row before you fail.") + "</div>";
    }
    $$("[data-k]", page).forEach(function (i) {
      i.oninput = function () { PC[i.dataset.k] = parseFloat(i.value) || 0; try { localStorage.setItem("sdx_propcalc", JSON.stringify(PC)); } catch (e) {} calc(); };
    });
    calc();
  };

  // ======================= UPGRADE =======================
  P.upgrade = function (page) {
    var plans = [
      ["FREE ACCOUNT", "Free", "What you have now", ["Simple trade journal", "Free bootcamp", "Tool kit: news calendar, lot size and prop firm calculators", "Free indicator", "Trade Service results"], "", "", false],
      ["TRADE SERVICE", "Free", "Join on Telegram", ["Everything in the free account", "SDX Trade Ideas sent live", "XAUUSD Vault and Mech Model trades", "Signal journal to track the trades you copy", "Live sessions timetable"], tgUrl(), "Join the Trade Service", false],
      ["ELITE PACK", "£399", "One payment", ["Everything in the Trade Service", "The full journal: plans, goals, data and entry models", "AI review on every part of your journal", "Personal trade reviews from me", "1-1 mentorship calls with me or Harley", "Full education"], C().ELITE_PACK_URL, "Get the Elite Pack", true]
    ];
    page.innerHTML = head("UPGRADE", "Take it", "further.", "Here is what you get on each level.") +
      '<div class="plans">' + plans.map(function (p) {
        return '<section class="card plan' + (p[6] ? " top" : "") + '"><div class="eyebrow">' + p[0] + '</div><div class="price">' + esc(p[1]) + '</div><div class="note" style="font-size:13px;margin-top:-8px">' + esc(p[2]) + "</div><ul>" + p[3].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
          (p[4] ? '<a class="btn ' + (p[6] ? "btn-metal" : "btn-ghost") + '" style="margin-top:auto" href="' + esc(p[4]) + '" target="_blank" rel="noopener">' + esc(p[5]) + "</a>" : '<span class="mini" style="align-self:flex-start;margin-top:auto">CURRENT</span>') + "</section>";
      }).join("") + "</div>";
  };
})();
