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
    return '<div style="display:flex;flex-direction:column;gap:8px"><div class="eyebrow">' + eyebrow + '</div><h1 class="title">' + a + ' <span class="metal-text">' + b + "</span></h1>" + (sub ? '<div class="note">' + sub + "</div>" : "") + "</div>";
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

  // ======================= HOME =======================
  var CARDS = [
    ["journal", "journal", "Trade Journal", "Log every trade and see your win rate and total R."],
    ["education", "education", "Free Bootcamp", "Free training, step by step, to get you started the right way."],
    ["toolkit", "lots", "Tool Kit", "News calendar, lot size calculator and prop firm calculator."],
    ["indicator", "indicator", "Indicator", "My free TradingView indicator for marking out market structure."],
    ["service", "service", "Trade Service", "My trade ideas on Telegram, with the results month by month."],
    ["upgrade", "edu", "Upgrade", "See what you get in the Trade Service and the Elite Pack."]
  ];
  P.pubhome = function (page) {
    var st = X().state, nm = (st.member && st.member.name) || st.session.user.email.split("@")[0];
    page.innerHTML =
      '<section class="hero"><div class="eyebrow">FREE ACCOUNT</div><h1>Welcome, ' + esc(nm.split(" ")[0]) + '.</h1><div style="font-size:14px;color:#2a2c30">Your free trading dashboard. Journal your trades, learn, and use the tools.</div></section>' +
      '<div class="pub-grid">' + CARDS.map(function (c) {
        return '<a class="card pub-card" href="#/' + c[0] + '"><div class="ic">' + X().svg(c[1]) + '</div><div class="t">' + c[2] + '</div><div class="note" style="font-size:13px">' + c[3] + "</div></a>";
      }).join("") + "</div>" + '<div id="pubEdu"></div>' + upgradeStrip();
    if (P.eduCard) P.eduCard($("#pubEdu", page));
  };

  // ======================= SIMPLE JOURNAL =======================
  // Saves to journal_trades. If the database won't take it, it saves on this device instead.
  var J = { rows: [], local: false, open: false };
  var LKEY = "sdx_pub_journal";
  function localRows() { try { return JSON.parse(localStorage.getItem(LKEY) || "[]"); } catch (e) { return []; } }
  function saveLocal(rows) { try { localStorage.setItem(LKEY, JSON.stringify(rows)); } catch (e) {} }
  async function load() {
    try {
      var r = await X().sb.from("journal_trades").select("*").order("trade_date", { ascending: false });
      if (r.error) throw r.error;
      J.rows = r.data || []; J.local = false;
    } catch (e) { J.rows = localRows(); J.local = true; }
  }
  function stats(T) {
    var w = T.filter(function (t) { return t.result === "Win"; }).length, l = T.filter(function (t) { return t.result === "Loss"; }).length;
    var tot = T.reduce(function (a, t) { return a + (+t.r || 0); }, 0);
    var by = {}; T.forEach(function (t) { by[t.pair] = (by[t.pair] || 0) + (+t.r || 0); });
    var best = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; })[0];
    return { n: T.length, wr: w + l ? Math.round(w / (w + l) * 100) + "%" : "0%", tot: tot, best: best && by[best] > 0 ? best : "-" };
  }
  P.pubjournal = async function (page) {
    page.innerHTML = '<div class="note">Loading…</div>';
    await load();
    draw(page);
  };
  function draw(page) {
    var T = J.rows, s = stats(T);
    var html = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px">' + head("JOURNAL", "Trade", "journal.", "Log every trade you take. Breakevens don't count towards your win rate.") + '<button class="btn btn-metal" id="newT">New trade</button></div>' +
      (J.local ? '<div class="note" style="font-size:12px">Your trades are saved on this device.</div>' : "") +
      '<div class="tiles">' + tile("Trades", s.n) + tile("Win rate", s.wr) + tile("Total R", (s.tot > 0 ? "+" : "") + s.tot.toFixed(1) + "R", s.tot > 0 ? "pos" : s.tot < 0 ? "neg" : "") + tile("Best pair", s.best) + "</div>" +
      '<section class="card"><div class="scroll-x"><table style="min-width:680px"><thead><tr><th>Date</th><th>Pair</th><th>Side</th><th>Result</th><th class="r">R</th><th>Notes</th><th></th></tr></thead><tbody>' +
      T.map(function (t, i) {
        var c = t.result === "Win" ? "win" : t.result === "Loss" ? "loss" : "be";
        return '<tr><td class="muted">' + esc(t.trade_date || "") + '</td><td style="font-weight:600">' + esc(t.pair) + "</td><td>" + esc(t.side || "") + '</td><td><span class="pill ' + c + '">' + esc(t.result) + '</span></td><td class="r">' + (t.r == null ? "" : ((+t.r > 0 ? "+" : "") + (+t.r).toFixed(1) + "R")) + '</td><td class="muted" style="max-width:280px">' + esc(t.notes || "") + '</td><td class="r"><button class="btn btn-ghost" style="min-height:32px;padding:0 10px;font-size:12px" data-del="' + (J.local ? i : esc(t.id)) + '">Delete</button></td></tr>';
      }).join("") + "</tbody></table></div>" + (T.length ? "" : '<div class="note" style="padding:36px;text-align:center">No trades yet. Click New trade.</div>') + "</section>" + upgradeStrip();
    if (J.open) {
      html += '<div class="panel-wrap"><section class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-family:var(--sg);font-size:22px;font-weight:600">New trade</div><button class="x" id="closeT">×</button></div>' +
        '<div class="form-grid"><label class="field">Date<input class="input" type="date" id="t_date" value="' + today() + '"></label><label class="field">Pair<input class="input" id="t_pair" placeholder="XAUUSD"></label>' +
        '<label class="field">Side<select class="input" id="t_side"><option>Long</option><option>Short</option></select></label>' +
        '<label class="field">Result<select class="input" id="t_result"><option>Win</option><option>Loss</option><option>Breakeven</option></select></label>' +
        '<label class="field">R<input class="input" type="number" step="0.1" id="t_r" placeholder="2 for a win, -1 for a loss"></label><span></span>' +
        '<label class="field wide">Notes<textarea class="input" id="t_notes" rows="4" style="height:auto;padding:12px" placeholder="Why you took it and how you managed it"></textarea></label></div>' +
        '<button class="btn btn-metal" id="saveT">Save trade</button><span class="muted" id="t_msg" style="font-size:12px"></span></section></div>';
    }
    page.innerHTML = html;
    $("#newT", page).onclick = function () { J.open = true; draw(page); };
    $$("[data-del]", page).forEach(function (b) {
      b.onclick = async function () {
        if (!confirm("Delete this trade?")) return;
        if (J.local) { J.rows.splice(+b.dataset.del, 1); saveLocal(J.rows); }
        else { await X().sb.from("journal_trades").delete().eq("id", b.dataset.del); await load(); }
        draw(page);
      };
    });
    if (!J.open) return;
    $("#closeT", page).onclick = function () { J.open = false; draw(page); };
    $("#saveT", page).onclick = async function () {
      var g = function (i) { return $("#" + i, page).value; };
      if (!g("t_pair")) { $("#t_msg", page).textContent = "Add the pair."; return; }
      var row = { trade_date: g("t_date") || null, pair: g("t_pair").toUpperCase().trim(), setup: "", side: g("t_side"), session: "", result: g("t_result"), r: g("t_r") === "" ? null : parseFloat(g("t_r")), notes: g("t_notes") };
      if (!J.local) {
        row.user_id = X().state.session.user.id;
        var r = await X().sb.from("journal_trades").insert(row);
        if (r.error) { J.local = true; J.rows = localRows(); }
      }
      if (J.local) { J.rows.unshift(row); J.rows.sort(function (a, b) { return (b.trade_date || "") < (a.trade_date || "") ? -1 : 1; }); saveLocal(J.rows); }
      else await load();
      J.open = false; draw(page);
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
