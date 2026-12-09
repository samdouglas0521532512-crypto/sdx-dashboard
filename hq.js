/* HQ: Sam's owner-only master dashboard (#/hq). Businesses, admin, plans, QTX IBs, content, finances, investments, trades. */
(function () {
  "use strict";
  var P = window.SDX_PAGES = window.SDX_PAGES || {};
  function X() { return window.SDX; }
  function sb() { return X().sb; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---------------- data ----------------
  var S = { items: null, local: false, members: null, memErr: "", trades: null, open: null, bizTab: "sdx", finMonth: null, finYear: null };
  var LS = "sdx_hq_local";
  async function uid() { return (await sb().auth.getSession()).data.session.user.id; }
  async function load(force) {
    if (S.items && !force) return;
    try {
      var r = await sb().from("journal_items").select("*").eq("kind", "hq").order("created_at", { ascending: true });
      if (r.error) throw r.error;
      S.items = r.data || []; S.local = false;
    } catch (e) {
      S.local = true;
      try { S.items = JSON.parse(localStorage.getItem(LS) || "[]"); } catch (x) { S.items = []; }
    }
  }
  function keepLocal() { try { localStorage.setItem(LS, JSON.stringify(S.items)); } catch (x) {} }
  async function save(item) {
    item.data.at = new Date().toISOString();
    if (S.local) {
      if (!item.id) { item.id = "l" + Date.now() + Math.random().toString(36).slice(2, 6); item.created_at = item.data.at; S.items.push(item); }
      keepLocal(); return;
    }
    if (item.id) {
      var u = await sb().from("journal_items").update({ data: item.data, updated_at: item.data.at }).eq("id", item.id);
      if (u.error) throw u.error;
    } else {
      var r = await sb().from("journal_items").insert({ user_id: await uid(), kind: "hq", data: item.data, sort: Date.now() / 1e6 }).select().single();
      if (r.error) throw r.error;
      S.items.push(r.data);
    }
  }
  async function remove(item) {
    S.items = S.items.filter(function (i) { return i.id !== item.id; });
    if (S.local) { keepLocal(); return; }
    await sb().from("journal_items").delete().eq("id", item.id);
  }
  function of(t) { return (S.items || []).filter(function (i) { return i.data && i.data.t === t; }); }
  function setting() { return of("settings")[0] || { data: { t: "settings", savings: 30, invest: 20, tax: 25 } }; }
  async function loadMembers() {
    if (S.members) return;
    try {
      var core = window.SDX_ADMIN_CORE;
      if (core && core.AD.list) S.members = core.AD.list;
      else { S.members = (await core.call("/admin/members")).members || []; if (core) core.AD.list = S.members; }
    } catch (e) { S.members = []; S.memErr = "Couldn't load members right now."; }
  }
  async function loadTrades(force) {
    if (S.trades && !force) return;
    try { var r = await sb().from("journal_trades").select("*").eq("user_id", await uid()).order("trade_date", { ascending: false }); S.trades = r.error ? [] : (r.data || []); } catch (e) { S.trades = []; }
  }

  // ---------------- helpers ----------------
  function num(v) { var n = parseFloat(String(v == null ? "" : v).replace(/[£,\s]/g, "")); return isNaN(n) ? 0 : n; }
  function gbp(v, sign) { var n = Math.round(num(v)); var s = "£" + Math.abs(n).toLocaleString("en-GB"); return (n < 0 ? "-" : sign && n > 0 ? "+" : "") + s; }
  function pct(a, b) { return b ? Math.round((a / b) * 1000) / 10 + "%" : "—"; }
  function rTxt(x) { x = Math.round(x * 100) / 100; return (x > 0 ? "+" : "") + x + "R"; }
  function cls(v) { return v > 0 ? "pos" : v < 0 ? "neg" : ""; }
  function today() { return new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }); }
  function ym(d) { return String(d || "").slice(0, 7); }
  function dmy(d) { return d ? new Date(d + (String(d).length === 10 ? "T12:00:00" : "")).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"; }
  function daysSince(d) { return d ? Math.floor((Date.now() - new Date(d).getTime()) / 864e5) : 9999; }
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function monthName(k) { return new Date(k + "-01T12:00:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" }); }
  function stat(k, v, s, c) { return '<div class="hq-card hq-stat"><span class="k">' + esc(k) + '</span><span class="v ' + (c || "") + '">' + v + "</span>" + (s ? '<span class="s">' + s + "</span>" : "") + "</div>"; }
  function tag(t, c) { return '<span class="hq-tag ' + (c || "") + '">' + esc(t) + "</span>"; }

  // ---------------- forms ----------------
  var F = {
    plan: { title: "Business idea", fields: [["title", "Name of the idea", "text", 1], ["status", "Stage", ["Idea", "Planning", "Building", "Live", "On hold"]], ["money", "Money it could make a month (£)", "number"], ["start", "Start date", "date"], ["summary", "What it is", "area", 1], ["next", "Next steps", "area", 1], ["notes", "Notes", "area", 1]] },
    ib: { title: "QTX IB", fields: [["name", "IB name", "text"], ["contact", "Telegram / phone", "text"], ["status", "Status", ["Active", "New", "Quiet", "Stopped"]], ["customers", "Customers", "number"], ["target", "Customer target", "number"], ["deposits", "Deposits (£)", "number"], ["signups", "Signed up to the dashboard", "number"], ["last11", "Last 1-1", "date"], ["notes", "Notes from 1-1s", "area", 1]] },
    fin: { title: "Money in / out", fields: [["date", "Date", "date"], ["kind", "In or out", ["Money in", "Money out"]], ["cat", "Type", ["Trading", "IB", "SDX", "Other income", "Car", "Bills", "Business costs", "Spending", "Savings", "Investing", "Tax", "Other"]], ["amount", "Amount (£)", "number"], ["note", "Note", "text", 1]] },
    inv: { title: "Investment", fields: [["name", "What it is", "text"], ["type", "Type", ["Crypto", "Stocks", "Gold", "Property", "Business", "Savings account", "Other"]], ["put", "Money put in (£)", "number"], ["value", "Worth now (£)", "number"], ["date", "Date bought", "date"], ["notes", "Notes", "area", 1]] },
    post: { title: "Video", fields: [["title", "What the video is", "text", 1], ["type", "Type", ["Talking head", "B-roll quote", "Trade breakdown", "Live session clip", "Results", "Carousel", "Other"]], ["platform", "Where it's going", ["TikTok", "Instagram", "YouTube", "YouTube Shorts", "Everywhere"]], ["status", "Stage", ["Idea", "Scripted", "Filmed", "Edited", "Posted"]], ["date", "Post date", "date"], ["hook", "Hook", "text", 1], ["script", "Script / talking points", "area", 1], ["notes", "Notes", "area", 1]] },
    settings: { title: "How I split what's left", fields: [["savings", "Savings %", "number"], ["invest", "Investing %", "number"], ["tax", "Put away for tax %", "number"]] },
    trade: { title: "Trade", fields: [["trade_date", "Date", "date"], ["pair", "Pair", "text"], ["setup", "Model", ["Mech Model", "Continuation Model", "Entry Model 1", "Entry Model 2", "Entry Model 3", "Other"]], ["side", "Buy or sell", ["Buy", "Sell"]], ["session", "Session", ["London", "New York", "Asia"]], ["result", "Result", ["Win", "Loss", "Breakeven"]], ["r", "R made", "number"], ["notes", "Notes", "area", 1]] }
  };
  var DEFAULTS = { post: { status: "Idea", type: "Talking head", platform: "TikTok" }, plan: { status: "Idea" }, ib: { status: "Active" }, fin: { kind: "Money in", cat: "Trading" }, inv: { type: "Crypto" }, trade: { side: "Buy", session: "London", result: "Win", setup: "Mech Model" } };

  function field(f, d) {
    var v = d[f[0]] == null ? "" : d[f[0]], id = "hqf_" + f[0], full = f[3] ? " full" : "";
    if (Array.isArray(f[2])) return '<label class="f' + full + '">' + esc(f[1]) + '<select id="' + id + '">' + f[2].map(function (o) { return "<option" + (o === v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select></label>";
    if (f[2] === "area") return '<label class="f' + full + '">' + esc(f[1]) + '<textarea id="' + id + '">' + esc(v) + "</textarea></label>";
    return '<label class="f' + full + '">' + esc(f[1]) + '<input class="hq-in" id="' + id + '" type="' + (f[2] === "number" ? "text" : f[2]) + '"' + (f[2] === "number" ? ' inputmode="decimal"' : "") + ' value="' + esc(v) + '"></label>';
  }
  function openForm(t, item, after) {
    var def = F[t], d = Object.assign({}, DEFAULTS[t] || {}, item ? item.data || item : {});
    if (item && !item.id && t !== "settings") item = null;
    if (!item && (t === "fin" || t === "trade")) d[t === "fin" ? "date" : "trade_date"] = today();
    var m = document.createElement("div");
    m.className = "hq hq-modal";
    m.innerHTML = '<section class="hq-card" style="display:flex;flex-direction:column;gap:18px"><div style="display:flex;justify-content:space-between;align-items:center"><h3>' + (item ? "Edit " : "Add ") + esc(def.title.toLowerCase()) + '</h3><button class="hq-btn ghost sm" data-x>Close</button></div>' +
      '<div class="hq-form">' + def.fields.map(function (f) { return field(f, d); }).join("") + "</div>" +
      '<div class="hq-actions"><button class="hq-btn" data-save>Save</button>' + (item && t !== "settings" ? '<button class="hq-btn danger sm" data-del style="margin-left:auto">Delete</button>' : "") + '<span class="hq-note" data-msg></span></div></section>';
    document.body.appendChild(m);
    var close = function () { m.remove(); };
    m.onclick = function (e) { if (e.target === m) close(); };
    $("[data-x]", m).onclick = close;
    $("[data-save]", m).onclick = async function () {
      var data = {};
      def.fields.forEach(function (f) { var el = $("#hqf_" + f[0], m); data[f[0]] = f[2] === "number" ? (el.value === "" ? "" : num(el.value)) : el.value; });
      var first = def.fields[0][0];
      if (t !== "settings" && t !== "fin" && t !== "trade" && !String(data[first]).trim()) { $("[data-msg]", m).textContent = "Add the " + def.fields[0][1].toLowerCase() + " first."; return; }
      if (t === "fin" && !data.amount) { $("[data-msg]", m).textContent = "Add the amount."; return; }
      if (t === "trade" && !data.pair) { $("[data-msg]", m).textContent = "Add the pair."; return; }
      $("[data-save]", m).textContent = "Saving…";
      try {
        if (t === "trade") {
          var row = { trade_date: data.trade_date || null, pair: String(data.pair).toUpperCase(), setup: data.setup, side: data.side, session: data.session, result: data.result, r: data.r === "" ? null : num(data.r), notes: data.notes || null };
          var rr = item ? await sb().from("journal_trades").update(row).eq("id", item.id) : await sb().from("journal_trades").insert(Object.assign({ user_id: await uid() }, row));
          if (rr.error) throw rr.error;
          await loadTrades(true);
        } else {
          data.t = t;
          var it = item && item.id ? item : { data: {} };
          it.data = Object.assign({}, it.data, data);
          await save(it);
        }
        close(); after();
      } catch (e) { $("[data-save]", m).textContent = "Save"; $("[data-msg]", m).textContent = "Couldn't save: " + (e.message || e); }
    };
    var del = $("[data-del]", m);
    if (del) del.onclick = async function () {
      if (!confirm("Delete this? It can't be undone.")) return;
      if (t === "trade") { await sb().from("journal_trades").delete().eq("id", item.id); await loadTrades(true); } else await remove(item);
      close(); after();
    };
  }

  // ---------------- shell ----------------
  var SECTIONS = [
    ["", "Command Centre"], ["business", "Businesses"], ["admin", "Admin"], ["plans", "Business Plans"], ["ibs", "QTX IBs"],
    ["content", "Content"], ["finance", "Finances"], ["invest", "Investments"], ["trades", "Trade Journal"]
  ];
  function greet() { var h = +new Date().toLocaleString("en-GB", { hour: "numeric", hour12: false, timeZone: "Europe/London" }); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }
  function nav(cur) {
    return '<div class="hq-nav">' + SECTIONS.map(function (s) {
      return '<a class="hq-pill' + (cur === s[0] ? " on" : "") + '" href="#/hq' + (s[0] ? "/" + s[0] : "") + '">' + esc(s[1]) + "</a>";
    }).join("") + "</div>";
  }
  function hero(eyebrow, title, sub) {
    var now = new Date();
    return '<header class="hq-hero"><div class="hq-clock">' + esc(now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" })) + "<b>" + esc(now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" })) + '</b></div><span class="hq-eyebrow">' + esc(eyebrow) + '</span><h1 class="hq-hi">' + title + '</h1><div class="hq-sub">' + sub + "</div></header>";
  }
  function localNote() { return S.local ? '<div class="hq-card hq-note">This is saving on this device only for now, because the database wouldn\'t take it. Everything still works, but it won\'t show on your other devices yet.</div>' : ""; }
  function wrap(page, cur, inner) {
    page.innerHTML = '<div class="hq">' + inner.hero + nav(cur) + localNote() + inner.body + "</div>";
    var again = function () { P.hq(page, S.sub || [cur]); };
    $$("[data-add]", page).forEach(function (b) { b.onclick = function () { openForm(b.dataset.add, null, again); }; });
    $$("[data-edit]", page).forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var t = b.dataset.t;
        var item = t === "trade" ? (S.trades || []).filter(function (x) { return String(x.id) === b.dataset.edit; })[0] : t === "settings" ? setting() : (S.items || []).filter(function (x) { return String(x.id) === b.dataset.edit; })[0];
        openForm(t, item, again);
      };
    });
  }

  // ---------------- money maths ----------------
  function finFor(key) {
    var rows = of("fin").filter(function (r) { return ym(r.data.date).indexOf(key) === 0; });
    var o = { in: 0, out: 0, by: { Trading: 0, IB: 0, SDX: 0, "Other income": 0 }, outBy: {} };
    rows.forEach(function (r) {
      var a = num(r.data.amount);
      if (r.data.kind === "Money in") { o.in += a; o.by[r.data.cat] = (o.by[r.data.cat] || 0) + a; }
      else { o.out += a; o.outBy[r.data.cat] = (o.outBy[r.data.cat] || 0) + a; }
    });
    o.left = o.in - o.out; o.rows = rows;
    return o;
  }
  function portfolio() {
    var L = of("inv"), put = 0, val = 0;
    L.forEach(function (i) { put += num(i.data.put); val += num(i.data.value === "" ? i.data.put : i.data.value); });
    return { list: L, put: put, val: val, pl: val - put };
  }
  function tradeStats(list) {
    var w = 0, l = 0, b = 0, R = 0;
    list.forEach(function (t) { var r = (t.result || "").toLowerCase(); if (r === "win") w++; else if (r === "loss") l++; else b++; R += num(t.r); });
    return { n: list.length, w: w, l: l, b: b, R: R, wr: w + l ? Math.round((w / (w + l)) * 1000) / 10 + "%" : "—" };
  }
  function memberSplit() {
    var L = (S.members || []).filter(function (m) { return m.plan !== "Admin"; });
    var isQ = function (m) { return m.plan === "QTX" || !!m.qtx; };
    return {
      all: L,
      sdx: L.filter(function (m) { return m.plan === "Elite Pack" || m.plan === "Trade Service"; }),
      qtx: L.filter(isQ),
      pub: L.filter(function (m) { return m.plan === "Public" && !isQ(m); })
    };
  }

  // ---------------- pages ----------------
  function home(page) {
    var mk = today().slice(0, 7), f = finFor(mk), pf = portfolio(), M = memberSplit();
    var monthTrades = (S.trades || []).filter(function (t) { return ym(t.trade_date) === mk; }), ts = tradeStats(monthTrades);
    var ibs = of("ib"), cust = ibs.reduce(function (a, i) { return a + num(i.data.customers); }, 0);
    var newWeek = M.all.filter(function (m) { return daysSince(m.created_at) <= 7; }).length;
    var plans = of("plan"), live = plans.filter(function (p) { return p.data.status === "Live"; }).length;

    // things that need Sam
    var todo = [];
    ibs.filter(function (i) { return i.data.status !== "Stopped" && daysSince(i.data.last11) > 14; }).slice(0, 4).forEach(function (i) { todo.push([esc(i.data.name) + " hasn't had a 1-1 in " + (i.data.last11 ? daysSince(i.data.last11) + " days" : "a while"), "#/hq/ibs", tag("IB", "")]); });
    of("post").filter(function (p) { return p.data.date === today() && p.data.status !== "Posted"; }).forEach(function (p) { todo.push(["Post today: " + esc(p.data.title), "#/hq/content/plan", tag(p.data.status || "Idea", p.data.status === "Edited" ? "s" : "a")]); });
    plans.filter(function (p) { return p.data.status === "Building" || p.data.status === "Planning"; }).slice(0, 3).forEach(function (p) { if (p.data.next) todo.push([esc(p.data.title) + ": " + esc(String(p.data.next).split("\n")[0]), "#/hq/plans", tag(p.data.status, "")]); });

    var cards = [
      ["business", "Businesses", "SDX, QTX and the public dashboard", M.all.length + " members", newWeek + " joined this week"],
      ["admin", "Admin", "Members, access, 1-1s and data", "Everything admin", "One place"],
      ["plans", "Business Plans", "Every idea and where it's at", plans.length + " ideas", live + " live"],
      ["ibs", "QTX IBs", "How each IB is doing", ibs.length + " IBs", cust + " customers"],
      ["content", "Content", "Plan, edit and make B-roll", of("post").filter(function (p) { return p.data.date >= mondayOf(today()) && p.data.date <= addDays(mondayOf(today()), 6); }).length + " this week", of("post").filter(function (p) { return p.data.status === "Edited"; }).length + " ready to post"],
      ["finance", "Finances", "Money in, out and what's left", gbp(f.left), "Left this month"],
      ["invest", "Investments", "What you hold and how it's doing", gbp(pf.val), gbp(pf.pl, 1) + " profit / loss"],
      ["trades", "Trade Journal", "Your own trades", rTxt(ts.R), ts.n + " trades this month"]
    ];
    wrap(page, "", {
      hero: hero("SDX HQ · COMMAND CENTRE", greet() + ", Sam.", (todo.length ? todo.length + " thing" + (todo.length > 1 ? "s" : "") + " need you today." : "Nothing needs you right now.") + " Everything across your businesses, money and trading in one place."),
      body:
        '<div class="hq-grid six">' +
          stat("Money in this month", gbp(f.in), "Trading " + gbp(f.by.Trading) + " · IB " + gbp(f.by.IB) + " · SDX " + gbp(f.by.SDX)) +
          stat("Left after outgoings", gbp(f.left), "Out " + gbp(f.out) + " this month", cls(f.left)) +
          stat("Trading this month", rTxt(ts.R), "Win rate " + ts.wr + " · " + ts.n + " trades", cls(ts.R)) +
          stat("Members", M.all.length, "SDX " + M.sdx.length + " · QTX " + M.qtx.length + " · Public " + M.pub.length) +
          stat("QTX IB customers", cust, ibs.length + " IBs on the list") +
          stat("Portfolio", gbp(pf.val), gbp(pf.pl, 1) + " (" + pct(pf.pl, pf.put) + ")", cls(pf.pl)) +
        "</div>" +
        '<div class="hq-grid two">' +
          '<section class="hq-card"><span class="hq-eyebrow">Needs you today</span>' + (todo.length ? todo.slice(0, 8).map(function (t) { return '<a class="hq-row hq-click" href="' + t[1] + '"><span>' + t[0] + "</span>" + t[2] + "</a>"; }).join("") : '<div class="hq-empty">All clear.</div>') + "</section>" +
          '<section class="hq-card"><span class="hq-eyebrow">Newest members</span>' + (S.memErr ? '<div class="hq-empty">' + esc(S.memErr) + "</div>" : M.all.slice().sort(function (a, b) { return (b.created_at || "") > (a.created_at || "") ? 1 : -1; }).slice(0, 7).map(function (m) { return '<div class="hq-row"><span>' + esc(m.name || m.email) + " " + planTag(m) + '</span><span class="m">' + dmy(m.created_at) + "</span></div>"; }).join("") || '<div class="hq-empty">No members yet.</div>') + "</section>" +
        "</div>" +
        '<div class="hq-grid four">' + cards.map(function (c) {
          return '<a class="hq-card hq-click" href="#/hq/' + c[0] + '"><span class="hq-eyebrow">' + esc(c[1]) + '</span><div class="hq-stat"><span class="v" style="font-size:24px">' + esc(c[3]) + '</span><span class="s">' + esc(c[4]) + '</span></div><div class="hq-note" style="margin-top:12px">' + esc(c[2]) + "</div></a>";
        }).join("") + "</div>"
    });
  }
  function planTag(m) {
    var q = m.plan === "QTX" || m.qtx;
    return q ? tag("QTX", "") : m.plan === "Elite Pack" ? tag("Elite", "s") : m.plan === "Trade Service" ? tag("Free", "") : m.plan === "Public" ? tag("Public", "") : tag(m.plan || "", "");
  }

  function business(page) {
    var M = memberSplit(), t = S.bizTab;
    var L = t === "sdx" ? M.sdx : t === "qtx" ? M.qtx : M.pub;
    var active = L.filter(function (m) { return m.active !== false; });
    var wk = L.filter(function (m) { return daysSince(m.created_at) <= 7; }).length, mo = L.filter(function (m) { return daysSince(m.created_at) <= 30; }).length;
    var a7 = L.filter(function (m) { return daysSince(m.last_activity) <= 7; }).length;
    var quiet = active.filter(function (m) { return daysSince(m.last_activity) > 14; }).length;
    var view = { sdx: "Elite Pack", qtx: "QTX", pub: "Public" }[t];
    var extra = t === "sdx" ? stat("Elite members", active.filter(function (m) { return m.plan === "Elite Pack"; }).length, "Free Trade Service: " + active.filter(function (m) { return m.plan === "Trade Service"; }).length) : t === "qtx" ? stat("QTX IBs", of("ib").length, of("ib").reduce(function (a, i) { return a + num(i.data.customers); }, 0) + " IB customers") : stat("Upgraded", "—", "Public accounts that went Elite");
    wrap(page, "business", {
      hero: hero("BUSINESSES", "SDX, QTX and Public.", "How each side of the business is doing, and a button to jump into that dashboard as a member would see it."),
      body:
        '<div class="hq-nav">' + [["sdx", "SDX"], ["qtx", "QTX"], ["pub", "Public dashboard"]].map(function (b) { return '<button class="hq-pill' + (t === b[0] ? " on" : "") + '" data-biz="' + b[0] + '">' + b[1] + "</button>"; }).join("") + "</div>" +
        '<div class="hq-grid six">' + stat("Members", active.length, L.length - active.length ? (L.length - active.length) + " removed" : "All active") + stat("Joined this week", wk, mo + " in the last 30 days", wk ? "pos" : "") + stat("Active this week", a7, pct(a7, active.length) + " of members") + stat("Quiet 14+ days", quiet, "Worth a message", quiet ? "amb" : "") + extra + "</div>" +
        '<div class="hq-grid two"><section class="hq-card"><span class="hq-eyebrow">Newest</span>' +
          (L.slice().sort(function (a, b) { return (b.created_at || "") > (a.created_at || "") ? 1 : -1; }).slice(0, 10).map(function (m) { return '<div class="hq-row"><span>' + esc(m.name || m.email) + " " + planTag(m) + '</span><span class="m">' + dmy(m.created_at) + "</span></div>"; }).join("") || '<div class="hq-empty">' + esc(S.memErr || "Nobody yet.") + "</div>") +
        '</section><section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow">Jump in</span><div class="hq-note">Opens the dashboard exactly as a ' + esc(t === "sdx" ? "SDX Elite member" : t === "qtx" ? "QTX member" : "free public account") + ' sees it. Use View as at the top to come back.</div><div class="hq-actions"><button class="hq-btn" data-viewas="' + view + '">Open ' + esc(t === "pub" ? "public" : t.toUpperCase()) + ' dashboard</button>' + (t === "sdx" ? '<button class="hq-btn ghost" data-viewas="Trade Service">Open free Trade Service</button>' : "") + '<a class="hq-btn ghost" href="#/admin">Member list</a></div></section></div>'
    });
    $$("[data-biz]", page).forEach(function (b) { b.onclick = function () { S.bizTab = b.dataset.biz; business(page); }; });
    $$("[data-viewas]", page).forEach(function (b) { b.onclick = function () { try { sessionStorage.setItem("sdx_viewas", b.dataset.viewas); } catch (x) {} location.hash = "#/dashboard"; location.reload(); }; });
  }

  function admin(page) {
    var M = memberSplit();
    var tiles = [
      ["#/admin", "Members & access", "Everyone on the dashboard, what they use, scanner access, adding Elite members", M.all.length + " members"],
      ["#/callreqs", "1-1 requests", "Calls members have asked for", "Open"],
      ["#/scandata", "Entry model data", "Backtests and results for every model", "Open"],
      ["#/manualbt", "Manual backtest", "Log backtest trades by hand", "Open"],
      ["#/fbjournal", "Failed Break journal", "Your Failed Break Model journal", "Open"],
      ["#/notion", "My Notion", "Your Notion journal data", "Open"]
    ];
    wrap(page, "admin", {
      hero: hero("ADMIN", "All the admin.", "Every admin page in one place."),
      body: '<div class="hq-grid">' + tiles.map(function (x) { return '<a class="hq-card hq-click" href="' + x[0] + '"><span class="hq-eyebrow">' + esc(x[1]) + '</span><div class="hq-stat"><span class="v" style="font-size:22px">' + esc(x[3]) + '</span></div><div class="hq-note" style="margin-top:10px">' + esc(x[2]) + "</div></a>"; }).join("") + "</div>"
    });
  }

  function plans(page) {
    var L = of("plan"), cols = ["Idea", "Planning", "Building", "Live", "On hold"];
    var potential = L.filter(function (p) { return p.data.status !== "On hold"; }).reduce(function (a, p) { return a + num(p.data.money); }, 0);
    wrap(page, "plans", {
      hero: hero("BUSINESS PLANS", "Every idea, one board.", "Add an idea, move it through the stages, and keep the next steps written down."),
      body:
        '<div class="hq-grid six">' + stat("Ideas", L.length) + stat("Live", L.filter(function (p) { return p.data.status === "Live"; }).length, "", "pos") + stat("Being built", L.filter(function (p) { return p.data.status === "Building"; }).length) + stat("Could make a month", gbp(potential), "Everything not on hold") + "</div>" +
        '<div class="hq-actions"><button class="hq-btn" data-add="plan">Add an idea</button></div>' +
        '<div class="hq-kanban">' + cols.map(function (c) {
          var items = L.filter(function (p) { return (p.data.status || "Idea") === c; });
          return '<div class="hq-col"><div class="hd"><span>' + c + "</span><span>" + items.length + "</span></div>" + items.map(function (p) {
            return '<div class="hq-mini" data-edit="' + p.id + '" data-t="plan"><span class="t">' + esc(p.data.title) + "</span>" + (p.data.summary ? '<span class="m">' + esc(String(p.data.summary).slice(0, 110)) + "</span>" : "") + (p.data.money ? '<span class="m">Could make ' + gbp(p.data.money) + " a month</span>" : "") + (p.data.next ? '<span class="m" style="color:#c9ced6">Next: ' + esc(String(p.data.next).split("\n")[0].slice(0, 80)) + "</span>" : "") + "</div>";
          }).join("") + "</div>";
        }).join("") + "</div>"
    });
  }

  function ibs(page) {
    var L = of("ib").slice().sort(function (a, b) { return num(b.data.customers) - num(a.data.customers); });
    var cust = L.reduce(function (a, i) { return a + num(i.data.customers); }, 0), dep = L.reduce(function (a, i) { return a + num(i.data.deposits); }, 0), su = L.reduce(function (a, i) { return a + num(i.data.signups); }, 0);
    var need = L.filter(function (i) { return i.data.status !== "Stopped" && daysSince(i.data.last11) > 14; }).length;
    function st(s) { return tag(s || "Active", s === "Active" ? "g" : s === "Quiet" ? "a" : s === "Stopped" ? "r" : ""); }
    wrap(page, "ibs", {
      hero: hero("QTX IB PROGRESS", "How every IB is doing.", "Customers, deposits and dashboard sign-ups for each IB, ranked. Anyone who hasn't had a 1-1 in two weeks gets flagged."),
      body:
        '<div class="hq-grid six">' + stat("IBs", L.length, L.filter(function (i) { return i.data.status === "Active"; }).length + " active") + stat("Customers", cust) + stat("Deposits", gbp(dep)) + stat("Signed up to dashboard", su, pct(su, cust) + " of customers") + stat("Need a 1-1", need, "No 1-1 in 14+ days", need ? "amb" : "") + "</div>" +
        '<div class="hq-actions"><button class="hq-btn" data-add="ib">Add an IB</button></div>' +
        '<section class="hq-card"><span class="hq-eyebrow">Leaderboard</span><div class="hq-scroll"><table class="hq-table" style="min-width:860px"><thead><tr><th>#</th><th>IB</th><th>Status</th><th class="r">Customers</th><th style="width:170px">To target</th><th class="r">Deposits</th><th class="r">On dashboard</th><th>Last 1-1</th></tr></thead><tbody>' +
          L.map(function (i, k) {
            var d = i.data, tg = num(d.target), c = num(d.customers), late = d.status !== "Stopped" && daysSince(d.last11) > 14;
            return '<tr class="cl" data-edit="' + i.id + '" data-t="ib"><td class="m">' + (k + 1) + '</td><td><div style="font-weight:600">' + esc(d.name) + '</div><div class="hq-note" style="font-size:11px">' + esc(d.contact || "") + "</div></td><td>" + st(d.status) + '</td><td class="r" style="font-weight:600">' + c + "</td><td>" + (tg ? '<div class="hq-bar"><span style="width:' + Math.min(100, Math.round((c / tg) * 100)) + '%"></span></div><div class="hq-note" style="font-size:11px;margin-top:4px">' + c + " of " + tg + "</div>" : '<span class="hq-note">No target</span>') + '</td><td class="r">' + gbp(d.deposits) + '</td><td class="r">' + num(d.signups) + '</td><td class="' + (late ? "amb" : "") + '">' + (d.last11 ? dmy(d.last11) : "Never") + "</td></tr>";
          }).join("") + "</tbody></table></div>" + (L.length ? "" : '<div class="hq-empty">Add your IBs to start tracking them.</div>') + "</section>"
    });
  }

  var CT = [["plan", "Plan"], ["talk", "Talking head"], ["broll", "B-roll"], ["finished", "Finished videos"], ["setup", "Setup"]];
  var POST_STAGES = ["Idea", "Scripted", "Filmed", "Edited", "Posted"];
  function mondayOf(d) { var x = new Date(d + "T12:00:00"); var w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return x.toLocaleDateString("en-CA"); }
  function addDays(d, n) { var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.toLocaleDateString("en-CA"); }
  function stageTag(st) { return tag(st || "Idea", st === "Posted" ? "g" : st === "Edited" ? "s" : st === "Filmed" ? "a" : ""); }
  function content(page, sub) {
    var t = (sub && sub[1]) || "plan";
    if (!CT.some(function (x) { return x[0] === t; })) t = "plan";
    wrap(page, "content", {
      hero: hero("CONTENT", t === "plan" ? "Plan it, film it, post it." : "Your auto editor.", t === "plan" ? "Every video idea, what stage it's at and when it goes out." : "Drop in a talking-head video and it cuts it, captions it and adds the hook. Give it quotes and it makes the B-roll videos for you."),
      body: '<div class="hq-nav">' + CT.map(function (x) { return '<a class="hq-pill' + (t === x[0] ? " on" : "") + '" href="#/hq/content/' + x[0] + '">' + x[1] + "</a>"; }).join("") + "</div>" +
        (t === "plan" ? planBody() : '<div id="sxRoot" style="display:flex;flex-direction:column;gap:18px"></div>')
    });
    if (t === "plan") bindPlan(page, sub);
    else if (window.SDX_STUDIO) window.SDX_STUDIO.mount($("#sxRoot", page), t);
  }
  function planBody() {
    var L = of("post"), wk = S.week || mondayOf(today()), days = [];
    for (var i = 0; i < 7; i++) days.push(addDays(wk, i));
    var inWeek = L.filter(function (p) { return p.data.date >= days[0] && p.data.date <= days[6]; });
    var ideas = L.filter(function (p) { return !p.data.date && p.data.status !== "Posted"; });
    function card(p) { var d = p.data; return '<div class="hq-mini" data-edit="' + p.id + '" data-t="post"><span class="t">' + esc(d.title) + '</span><span class="m">' + esc([d.type, d.platform].filter(Boolean).join(" · ")) + "</span>" + stageTag(d.status) + "</div>"; }
    return '<div class="hq-grid six">' + stat("This week", inWeek.length, "Planned to go out") + stat("Posted this week", inWeek.filter(function (p) { return p.data.status === "Posted"; }).length, "", "pos") + stat("Still to film", L.filter(function (p) { return p.data.status === "Idea" || p.data.status === "Scripted"; }).length) + stat("Ready to post", L.filter(function (p) { return p.data.status === "Edited"; }).length) + stat("Ideas with no date", ideas.length) + "</div>" +
      '<div class="hq-actions"><button class="hq-btn" data-add="post">Add a video</button><button class="hq-btn ghost sm" data-wk="-7">Last week</button><button class="hq-btn ghost sm" data-wk="0">This week</button><button class="hq-btn ghost sm" data-wk="7">Next week</button></div>' +
      '<section class="hq-card"><span class="hq-eyebrow">Week of ' + esc(dmy(days[0])) + '</span><div class="sx-week">' + days.map(function (d) {
        var items = L.filter(function (p) { return p.data.date === d; });
        return '<div class="hq-col' + (d === today() ? " sx-today" : "") + '"><div class="hd"><span>' + new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }) + '</span><button class="hq-btn ghost sm" data-addon="' + d + '" style="height:24px;padding:0 9px">+</button></div>' + items.map(card).join("") + "</div>";
      }).join("") + "</div></section>" +
      '<section class="hq-card"><span class="hq-eyebrow">Where everything\'s at</span><div class="hq-kanban">' + POST_STAGES.map(function (st) {
        var items = L.filter(function (p) { return (p.data.status || "Idea") === st; }).sort(function (a, b) { return (a.data.date || "9") > (b.data.date || "9") ? 1 : -1; });
        if (st === "Posted") items = items.slice(-8).reverse();
        return '<div class="hq-col"><div class="hd"><span>' + st + "</span><span>" + items.length + "</span></div>" + items.map(function (p) { var d = p.data; return '<div class="hq-mini" data-edit="' + p.id + '" data-t="post"><span class="t">' + esc(d.title) + '</span><span class="m">' + esc([d.type, d.platform, d.date ? dmy(d.date) : "No date"].filter(Boolean).join(" · ")) + "</span>" + (d.hook ? '<span class="m" style="color:#c9ced6">Hook: ' + esc(d.hook) + "</span>" : "") + "</div>"; }).join("") + "</div>";
      }).join("") + "</div></section>";
  }
  function bindPlan(page, sub) {
    $$("[data-wk]", page).forEach(function (b) { b.onclick = function () { var n = +b.dataset.wk; S.week = n ? addDays(S.week || mondayOf(today()), n) : mondayOf(today()); content(page, sub); }; });
    $$("[data-addon]", page).forEach(function (b) { b.onclick = function () { openForm("post", { data: { date: b.dataset.addon } }, function () { content(page, sub); }); }; });
  }

  function finance(page) {
    var mk = S.finMonth || today().slice(0, 7), yr = S.finYear || mk.slice(0, 4);
    var f = finFor(mk), st = setting().data, left = Math.max(0, f.left);
    var months = MON.map(function (m, i) { var k = yr + "-" + String(i + 1).padStart(2, "0"); var x = finFor(k); return { k: k, m: m, x: x }; });
    var yIn = months.reduce(function (a, o) { return a + o.x.in; }, 0), yOut = months.reduce(function (a, o) { return a + o.x.out; }, 0);
    var split = [["Savings", st.savings], ["Investing", st.invest], ["Tax pot", st.tax]];
    var spend = 100 - split.reduce(function (a, s) { return a + num(s[1]); }, 0);
    wrap(page, "finance", {
      hero: hero("FINANCES", "Money in, money out.", "What's come in from Trading, IB and SDX, what's gone out, and where what's left should go."),
      body:
        '<div class="hq-actions"><input class="hq-in" type="month" id="hqMonth" value="' + mk + '" style="width:auto"><button class="hq-btn" data-add="fin">Add money in / out</button><button class="hq-btn ghost" data-edit="settings" data-t="settings">Change my split</button></div>' +
        '<div class="hq-grid six">' + stat("Money in", gbp(f.in), monthName(mk)) + stat("Money out", gbp(f.out)) + stat("Left", gbp(f.left), "", cls(f.left)) + stat("Trading", gbp(f.by.Trading), pct(f.by.Trading, f.in) + " of money in") + stat("IB", gbp(f.by.IB), pct(f.by.IB, f.in) + " of money in") + stat("SDX", gbp(f.by.SDX), pct(f.by.SDX, f.in) + " of money in") + "</div>" +
        '<div class="hq-grid two"><section class="hq-card"><span class="hq-eyebrow">Where what\'s left goes</span>' +
          split.map(function (s) { return '<div class="hq-row"><span>' + s[0] + ' <span class="hq-note">' + num(s[1]) + '%</span></span><span style="font-weight:600">' + gbp(left * num(s[1]) / 100) + "</span></div>"; }).join("") +
          '<div class="hq-row"><span>Spending money <span class="hq-note">' + Math.max(0, spend) + '%</span></span><span style="font-weight:600">' + gbp(left * Math.max(0, spend) / 100) + "</span></div></section>" +
        '<section class="hq-card"><span class="hq-eyebrow">Outgoings this month</span>' + (Object.keys(f.outBy).length ? Object.keys(f.outBy).sort(function (a, b) { return f.outBy[b] - f.outBy[a]; }).map(function (k) { return '<div class="hq-row"><span>' + esc(k) + '</span><span style="font-weight:600">' + gbp(f.outBy[k]) + "</span></div>"; }).join("") : '<div class="hq-empty">Nothing out yet this month.</div>') + "</section></div>" +
        '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><span class="hq-eyebrow" style="margin:0">' + yr + ' · In ' + gbp(yIn) + " · Out " + gbp(yOut) + ' · Left <span class="' + cls(yIn - yOut) + '">' + gbp(yIn - yOut) + '</span></span><div class="hq-actions"><button class="hq-btn ghost sm" data-yr="-1">Last year</button><button class="hq-btn ghost sm" data-yr="1">Next year</button></div></div>' +
          '<div class="hq-months">' + months.map(function (o) { return '<div class="hq-month" style="cursor:pointer" data-mo="' + o.k + '"><span class="mo">' + o.m + '</span><span class="vv ' + cls(o.x.left) + '">' + (o.x.rows.length ? gbp(o.x.left) : "—") + '</span><span class="ss">In ' + gbp(o.x.in) + "</span></div>"; }).join("") + "</div></section>" +
        '<section class="hq-card"><span class="hq-eyebrow">Everything in ' + esc(monthName(mk)) + '</span><div class="hq-scroll"><table class="hq-table" style="min-width:600px"><thead><tr><th>Date</th><th>Type</th><th>Note</th><th class="r">Amount</th></tr></thead><tbody>' +
          f.rows.slice().sort(function (a, b) { return (b.data.date || "") > (a.data.date || "") ? 1 : -1; }).map(function (r) { var inn = r.data.kind === "Money in"; return '<tr class="cl" data-edit="' + r.id + '" data-t="fin"><td>' + dmy(r.data.date) + "</td><td>" + tag(r.data.cat, inn ? "g" : "") + '</td><td class="hq-note">' + esc(r.data.note || "") + '</td><td class="r ' + (inn ? "pos" : "") + '" style="font-weight:600">' + (inn ? "+" : "-") + gbp(r.data.amount) + "</td></tr>"; }).join("") +
        "</tbody></table></div>" + (f.rows.length ? "" : '<div class="hq-empty">Nothing added for this month yet.</div>') + "</section>"
    });
    $("#hqMonth", page).onchange = function () { S.finMonth = this.value; S.finYear = this.value.slice(0, 4); finance(page); };
    $$("[data-mo]", page).forEach(function (b) { b.onclick = function () { S.finMonth = b.dataset.mo; finance(page); }; });
    $$("[data-yr]", page).forEach(function (b) { b.onclick = function () { S.finYear = String(+yr + +b.dataset.yr); finance(page); }; });
  }

  function invest(page) {
    var pf = portfolio(), types = {};
    pf.list.forEach(function (i) { var t = i.data.type || "Other"; types[t] = types[t] || { put: 0, val: 0 }; types[t].put += num(i.data.put); types[t].val += num(i.data.value === "" ? i.data.put : i.data.value); });
    wrap(page, "invest", {
      hero: hero("INVESTMENTS", "What you hold.", "Everything you've put money into, what it's worth now and how it's doing. Update the 'worth now' figure whenever you check."),
      body:
        '<div class="hq-grid six">' + stat("Worth now", gbp(pf.val)) + stat("Put in", gbp(pf.put)) + stat("Profit / loss", gbp(pf.pl, 1), pct(pf.pl, pf.put), cls(pf.pl)) + stat("Investments", pf.list.length) + "</div>" +
        '<div class="hq-actions"><button class="hq-btn" data-add="inv">Add an investment</button></div>' +
        '<div class="hq-grid two"><section class="hq-card"><span class="hq-eyebrow">By type</span>' + (Object.keys(types).length ? Object.keys(types).sort(function (a, b) { return types[b].val - types[a].val; }).map(function (k) { var o = types[k]; return '<div style="display:flex;flex-direction:column;gap:6px;padding:10px 0"><div style="display:flex;justify-content:space-between"><span>' + esc(k) + '</span><span><b>' + gbp(o.val) + '</b> <span class="' + cls(o.val - o.put) + '" style="font-size:12px">' + gbp(o.val - o.put, 1) + '</span></span></div><div class="hq-bar"><span style="width:' + (pf.val ? Math.round((o.val / pf.val) * 100) : 0) + '%"></span></div></div>'; }).join("") : '<div class="hq-empty">Nothing added yet.</div>') + "</section>" +
        '<section class="hq-card"><span class="hq-eyebrow">Holdings</span><div class="hq-scroll"><table class="hq-table" style="min-width:480px"><thead><tr><th>Investment</th><th class="r">Put in</th><th class="r">Worth now</th><th class="r">P/L</th></tr></thead><tbody>' +
          pf.list.map(function (i) { var d = i.data, v = num(d.value === "" ? d.put : d.value), pl = v - num(d.put); return '<tr class="cl" data-edit="' + i.id + '" data-t="inv"><td><div style="font-weight:600">' + esc(d.name) + '</div><div class="hq-note" style="font-size:11px">' + esc(d.type || "") + '</div></td><td class="r">' + gbp(d.put) + '</td><td class="r">' + gbp(v) + '</td><td class="r ' + cls(pl) + '">' + gbp(pl, 1) + '<div style="font-size:11px">' + pct(pl, num(d.put)) + "</div></td></tr>"; }).join("") +
        "</tbody></table></div></section></div>"
    });
  }

  function trades(page) {
    var L = S.trades || [], mk = today().slice(0, 7), yr = mk.slice(0, 4);
    var all = tradeStats(L), mo = tradeStats(L.filter(function (t) { return ym(t.trade_date) === mk; }));
    var bySetup = {};
    L.forEach(function (t) { var k = t.setup || "Other"; (bySetup[k] = bySetup[k] || []).push(t); });
    wrap(page, "trades", {
      hero: hero("TRADE JOURNAL", "Your own trades.", "Every trade you log, month by month and model by model. Win rate counts wins and losses only."),
      body:
        '<div class="hq-grid six">' + stat("This month", rTxt(mo.R), mo.n + " trades · win rate " + mo.wr, cls(mo.R)) + stat("All time", rTxt(all.R), all.n + " trades", cls(all.R)) + stat("Win rate", all.wr, all.w + " W · " + all.l + " L · " + all.b + " BE") + stat("Average per trade", all.n ? rTxt(all.R / all.n) : "—") + "</div>" +
        '<div class="hq-actions"><button class="hq-btn" data-add="trade">Log a trade</button><a class="hq-btn ghost" href="#/journal">Full journal</a></div>' +
        '<section class="hq-card"><span class="hq-eyebrow">' + yr + " month by month</span><div class=\"hq-months\">" + MON.map(function (m, i) {
          var k = yr + "-" + String(i + 1).padStart(2, "0"), s = tradeStats(L.filter(function (t) { return ym(t.trade_date) === k; }));
          return '<div class="hq-month"><span class="mo">' + m + '</span><span class="vv ' + cls(s.R) + '">' + (s.n ? rTxt(s.R) : "—") + '</span><span class="ss">' + (s.n ? s.n + " trades · " + s.wr : "No trades") + "</span></div>";
        }).join("") + "</div></section>" +
        '<div class="hq-grid two"><section class="hq-card"><span class="hq-eyebrow">By model</span>' + (Object.keys(bySetup).length ? Object.keys(bySetup).map(function (k) { var s = tradeStats(bySetup[k]); return '<div class="hq-row"><span>' + esc(k) + ' <span class="hq-note">' + s.n + " trades · " + s.wr + '</span></span><span class="' + cls(s.R) + '" style="font-weight:600">' + rTxt(s.R) + "</span></div>"; }).join("") : '<div class="hq-empty">No trades yet.</div>') + "</section>" +
        '<section class="hq-card"><span class="hq-eyebrow">Latest trades</span>' + (L.slice(0, 10).map(function (t) { var r = (t.result || "").toLowerCase(); return '<div class="hq-row hq-click" data-edit="' + t.id + '" data-t="trade"><span><b>' + esc(t.pair) + "</b> " + esc(t.side || "") + ' <span class="hq-note">' + esc(t.setup || "") + " · " + dmy(t.trade_date) + "</span></span>" + tag(t.r != null ? rTxt(num(t.r)) : t.result || "", r === "win" ? "g" : r === "loss" ? "r" : "") + "</div>"; }).join("") || '<div class="hq-empty">No trades yet.</div>') + "</section></div>"
    });
  }

  // ---------------- route ----------------
  var VIEWS = { "": home, business: business, admin: admin, plans: plans, ibs: ibs, content: content, finance: finance, invest: invest, trades: trades };
  P.hq = async function (page, sub) {
    var key = (sub && sub[0]) || "";
    if (!VIEWS[key]) key = "";
    if (!S.items) page.innerHTML = '<div class="hq">' + hero("SDX HQ", "Loading…", "Pulling everything together.") + "</div>";
    var jobs = [load()];
    if (key === "" || key === "business" || key === "admin") jobs.push(loadMembers());
    if (key === "" || key === "trades") jobs.push(loadTrades());
    await Promise.all(jobs);
    S.sub = sub;
    VIEWS[key](page, sub);
  };
})();
