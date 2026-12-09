/* SDX Studio: the Content section of SDX HQ. Talks to the SDX Studio app running on Sam's computer. */
(function () {
  "use strict";
  var API = "http://localhost:8765";
  var NEED = "1.2.0";
  var FONT_FILES = { "Bebas Neue": "BebasNeue-Regular.ttf", "Anton": "Anton-Regular.ttf", "Montserrat ExtraBold": "Montserrat-ExtraBold.ttf", "Montserrat": "Montserrat-Bold.ttf", "Poppins ExtraBold": "Poppins-ExtraBold.ttf", "Poppins": "Poppins-Bold.ttf", "Archivo Black": "ArchivoBlack-Regular.ttf", "DM Serif Display": "DMSerifDisplay-Regular.ttf" };
  var FONTS = Object.keys(FONT_FILES);
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function fam(f) { return "'SDXS " + f + "', 'Bebas Neue', Impact, sans-serif"; }
  function tm(t) { t = Math.max(0, t || 0); var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ":" + (s < 10 ? "0" : "") + s; }
  function ago(ts) { var m = Math.round((Date.now() / 1000 - ts) / 60); return m < 1 ? "Just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.floor(m / 60) + "h ago" : Math.floor(m / 1440) + " days ago"; }

  var DEF = {
    cap: { font: "Bebas Neue", size: 7, color: "#ffffff", highlight: "#ffd400", y: 70, upper: true, per: 3, outline: 0.08 },
    hook: { font: "Bebas Neue", size: 8, color: "#ffffff", y: 18, seconds: 3, box: true, box_color: "#000000", upper: true },
    quote: { font: "Bebas Neue", size: 7, color: "#ffffff", y: 50, darken: 30, upper: true, width: 84, outline: 0.06 },
    batch: { clips: 2, seconds: 3.5, text: "" }
  };
  function loadStyle() { try { var s = JSON.parse(localStorage.getItem("sdx_studio_style") || "{}"); return { cap: Object.assign({}, DEF.cap, s.cap), hook: Object.assign({}, DEF.hook, s.hook, { text: "" }), quote: Object.assign({}, DEF.quote, s.quote), batch: Object.assign({}, DEF.batch, s.batch) }; } catch (e) { return JSON.parse(JSON.stringify(DEF)); } }
  function keepStyle() { try { localStorage.setItem("sdx_studio_style", JSON.stringify({ cap: ST.cap, hook: Object.assign({}, ST.hook, { text: "" }), quote: ST.quote, batch: ST.batch })); } catch (e) {} }

  var ST = Object.assign({ rmode: "recreate", rec: null, recs: [], rstyle: null, rquote: "", rcount: 25, rvary: { fonts: true, colours: true, position: true, size: true, look: true, timing: true, wording: false }, tab: "talk", status: null, jobs: [], job: null, chunks: null, lib: null, filter: "All", outputs: null, upMode: "relaxed", uploading: 0, poll: null, el: null, brollJobs: [] }, loadStyle());

  async function api(path, opt) {
    var r = await fetch(API + path, opt);
    if (!r.ok) { var t = ""; try { t = (await r.json()).detail; } catch (e) {} throw new Error(t || "Studio said no (" + r.status + ")"); }
    return r.json();
  }
  function post(path, body) { return api(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) }); }
  function fontCss() {
    if (document.getElementById("sdxsFonts")) return;
    var st = document.createElement("style"); st.id = "sdxsFonts";
    st.textContent = FONTS.map(function (f) { return "@font-face{font-family:'SDXS " + f + "';src:url('" + API + "/fonts/" + FONT_FILES[f] + "') format('truetype');font-display:swap}"; }).join("");
    document.head.appendChild(st);
  }

  // ---------------------------------------------------------------- mount
  async function mount(el, tab) {
    ST.el = el;
    if (tab) ST.tab = tab;
    clearInterval(ST.poll);
    try { ST.status = await api("/status"); fontCss(); } catch (e) { ST.status = null; }
    await load();
    draw();
    ST.poll = setInterval(tick, 2500);
  }
  async function tick() {
    if (!ST.el || !document.body.contains(ST.el)) { clearInterval(ST.poll); return; }
    if (!ST.status) return;
    try {
      if (ST.job && (ST.job.status === "working" || ST.job.render_status === "working")) {
        var j = await api("/jobs/" + ST.job.id), was = ST.job.status, rw = ST.job.render_status;
        ST.job = j;
        if (was === "working" && j.status === "ready") { ST.chunks = null; ST.hook.text = j.hook || ""; draw(); }
        else if (rw === "working" && j.render_status !== "working") draw();
        else updateProgress();
      } else if (ST.tab === "talk" && !ST.job && ST.jobs.some(function (x) { return x.status === "working"; })) { ST.jobs = await api("/jobs?kind=talking"); draw(); }
      else if (ST.tab === "broll" && ST.rec && ST.rec.status === "working") {
        var r = await api("/jobs/" + ST.rec.id); ST.rec = r;
        if (r.status !== "working") { if (r.status === "ready") { ST.rstyle = Object.assign({ width: 84, outline: 0.06 }, r.style); ST.rquote = r.quote || ""; } draw(); } else updateProgress();
      }
      else if (ST.tab === "broll") {
        var busy = ST.lib && ST.lib.scan.running, bj = ST.brollJobs.some(function (x) { return x.status === "working"; });
        if (busy) { ST.lib = await api("/broll/library"); draw(); }
        if (bj) { ST.brollJobs = await api("/jobs?kind=broll"); drawBrollJobs(); }
      }
    } catch (e) {}
  }
  function updateProgress() {
    var p = $("#sxProg", ST.el), s = $("#sxStep", ST.el);
    var j = ST.tab === "broll" ? ST.rec : ST.job;
    if (p && j) p.style.width = (j.progress || 0) + "%";
    if (s && j) s.textContent = j.step || "";
  }

  function tabs() {
    var old = ST.status && ST.status.version && ST.status.version < NEED;
    return (old ? '<div class="hq-card hq-note amb">Your SDX Studio is out of date, so some things won\'t work. Go to <b>Setup</b>, click <b>Download SDX Studio</b>, unzip it over your old SDX Studio folder, close the black window and start it again.</div>' : "") + '<div class="hq-nav">' +
      '<span style="margin-left:auto;display:inline-flex;align-items:center;gap:8px" class="hq-note"><span class="sx-dot' + (ST.status ? " on" : "") + '"></span>' + (ST.status ? "Studio connected" : "Studio not running") + "</span></div>";
  }
  function draw() {
    var el = ST.el; if (!el) return;
    var body;
    if (!ST.status) body = offline();
    else if (ST.tab === "talk") body = ST.job ? editor() : talkHome();
    else if (ST.tab === "broll") body = broll();
    else if (ST.tab === "finished") body = finished();
    else body = setup();
    el.innerHTML = tabs() + body;
    $$("[data-sxtab]", el).forEach(function (b) { b.onclick = function () { location.hash = "#/hq/content/" + b.dataset.sxtab; }; });
    if (!ST.status) { var c = $("#sxRetry", el); if (c) c.onclick = function () { mount(el); }; return; }
    if (ST.tab === "talk") ST.job ? bindEditor() : bindTalkHome();
    else if (ST.tab === "broll") bindBroll();
    else if (ST.tab === "finished") bindFinished();
    else bindSetup();
  }
  async function load() {
    if (!ST.status) return;
    try {
      if (ST.tab === "talk" && !ST.job) ST.jobs = await api("/jobs?kind=talking");
      if (ST.tab === "broll") { ST.lib = await api("/broll/library"); ST.brollJobs = await api("/jobs?kind=broll"); ST.recs = await api("/jobs?kind=recreate"); }
      if (ST.tab === "finished") ST.outputs = await api("/outputs");
      if (ST.tab === "setup") ST.status = await api("/status");
    } catch (e) {}
  }

  // ---------------------------------------------------------------- not running
  function steps() {
    return '<ol class="sx-steps">' +
      "<li><b>Download SDX Studio</b> and unzip it somewhere you'll keep it, like your Documents.<div style=\"margin-top:10px\"><a class=\"hq-btn sm\" href=\"sdx-studio.zip?v=120\" download>Download SDX Studio</a></div></li>" +
      "<li><b>Install Python</b> if you haven't got it, from python.org. On Windows, tick <b>Add Python to PATH</b> on the first screen.</li>" +
      "<li><b>Start it.</b> On Windows double-click <b>Start SDX Studio.bat</b>. On a Mac double-click <b>Start SDX Studio.command</b>. The first time it sets itself up, which takes a couple of minutes.</li>" +
      "<li><b>Keep that window open</b> while you edit, then come back here. Use Chrome or Edge for this page.</li></ol>";
  }
  function offline() {
    return '<section class="hq-card" style="display:flex;flex-direction:column;gap:16px"><span class="hq-eyebrow" style="margin:0">Start SDX Studio on your computer</span><div class="hq-note">The editing happens on your computer, so SDX Studio needs to be running for this page to work.</div>' + steps() +
      '<div class="hq-actions"><button class="hq-btn" id="sxRetry">It\'s running, check again</button></div></section>';
  }

  // ---------------------------------------------------------------- talking head: upload + list
  function talkHome() {
    var noKey = !ST.status.has_key;
    return (noKey ? '<div class="hq-card hq-note">Cutting and captions work as they are. Add your Claude key in <b>Setup</b> so it can write your hooks and label your B-roll.</div>' : "") +
      '<section class="hq-card" style="display:flex;flex-direction:column;gap:18px"><span class="hq-eyebrow" style="margin:0">New video</span>' +
      '<div class="sx-modes">' +
        mode("relaxed", "Relaxed", "Cuts the long pauses only. Keeps it natural, for raw talking videos.") +
        mode("script", "Script", "Cuts all the dead air and the ums and ahs. Choppy and fast, for videos that need to hit hard.") +
      "</div>" +
      '<label class="sx-drop" id="sxDrop"><input type="file" id="sxFile" accept="video/*" hidden><span class="t">' + (ST.uploading ? "Uploading… " + ST.uploading + "%" : "Drop your video here or tap to choose") + '</span><span class="hq-note">MP4 or MOV, straight off your phone is fine</span></label></section>' +
      '<section class="hq-card"><span class="hq-eyebrow">Your videos</span>' + (ST.jobs.length ? ST.jobs.map(function (j) {
        var st = j.status === "error" ? '<span class="hq-tag r">Failed</span>' : j.status === "working" ? '<span class="hq-tag a">' + esc(j.step) + "</span>" : j.render_status === "done" ? '<span class="hq-tag g">Made</span>' : '<span class="hq-tag s">Ready to edit</span>';
        return '<div class="hq-row hq-click" data-open="' + j.id + '"><span><b>' + esc(j.source_name || "Video") + '</b> <span class="hq-note">' + (j.mode === "script" ? "Script" : "Relaxed") + " · " + ago(j.created) + (j.removed ? " · cut " + j.removed + "s" : "") + "</span></span>" + st + "</div>";
      }).join("") : '<div class="hq-empty">Nothing yet. Drop a video above.</div>') + "</section>";
  }
  function mode(k, t, d) { return '<button class="sx-mode' + (ST.upMode === k ? " on" : "") + '" data-mode="' + k + '"><span class="t">' + t + '</span><span class="d">' + d + "</span></button>"; }
  function bindTalkHome() {
    var el = ST.el;
    $$("[data-mode]", el).forEach(function (b) { b.onclick = function () { ST.upMode = b.dataset.mode; $$("[data-mode]", el).forEach(function (x) { x.classList.toggle("on", x === b); }); }; });
    $$("[data-open]", el).forEach(function (b) { b.onclick = function () { openJob(b.dataset.open); }; });
    var drop = $("#sxDrop", el), inp = $("#sxFile", el);
    inp.onchange = function () { if (inp.files[0]) upload(inp.files[0]); };
    drop.ondragover = function (e) { e.preventDefault(); drop.classList.add("over"); };
    drop.ondragleave = function () { drop.classList.remove("over"); };
    drop.ondrop = function (e) { e.preventDefault(); drop.classList.remove("over"); if (e.dataTransfer.files[0]) upload(e.dataTransfer.files[0]); };
  }
  function upload(file) {
    var fd = new FormData(); fd.append("file", file); fd.append("mode", ST.upMode);
    var x = new XMLHttpRequest();
    x.open("POST", API + "/talking");
    x.upload.onprogress = function (e) { if (e.lengthComputable) { ST.uploading = Math.round((e.loaded / e.total) * 100); var t = $("#sxDrop .t", ST.el); if (t) t.textContent = "Uploading… " + ST.uploading + "%"; } };
    x.onload = function () {
      ST.uploading = 0;
      var j = null; try { j = JSON.parse(x.responseText); } catch (e) {}
      if (x.status >= 300 || !j || !j.id) { alert("That didn't work: " + ((j && j.detail) || "SDX Studio gave an error")); draw(); return; }
      ST.job = j; ST.chunks = null; draw();
    };
    x.onerror = function () { ST.uploading = 0; alert("Couldn't reach SDX Studio. Is it still running?"); draw(); };
    x.send(fd);
  }
  async function openJob(id) { ST.job = await api("/jobs/" + id); ST.chunks = null; ST.hook.text = ST.job.render_hook || ST.job.hook || ""; draw(); }

  // ---------------------------------------------------------------- talking head: editor
  function makeChunks(words, per) {
    var out = [], cur = [];
    words.forEach(function (w, i) {
      cur.push({ w: w.w, s: w.s, e: w.e });
      var next = words[i + 1], end = /[.!?,]$/.test(w.w), gap = next ? next.s - w.e : 9;
      if (cur.length >= per || end || gap > 0.45 || !next) { out.push(cur); cur = []; }
    });
    return out.map(function (ws, i) {
      var nx = out[i + 1], e = ws[ws.length - 1].e;
      if (nx && nx[0].s - e < 0.35) e = nx[0].s;
      return { s: ws[0].s, e: e, words: ws.map(function (w) { return { w: w.w.replace(/[.,!?]+$/, ""), s: w.s, e: w.e }; }) };
    });
  }
  function editor() {
    var j = ST.job;
    if (j.status === "working") return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="hq-eyebrow" style="margin:0">' + esc(j.source_name || "Video") + '</span><button class="hq-btn ghost sm" data-back>Back</button></div><h3 id="sxStep">' + esc(j.step) + '</h3><div class="hq-bar"><span id="sxProg" style="width:' + (j.progress || 0) + '%"></span></div><div class="hq-note">You can leave this page, it carries on in the background.</div></section>';
    if (j.status === "error") return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow" style="margin:0">That one didn\'t work</span><div class="hq-note">' + esc(j.error) + '</div><div class="hq-actions"><button class="hq-btn ghost" data-back>Back</button></div></section>';
    if (!ST.chunks) ST.chunks = j.render_chunks || makeChunks(j.words || [], ST.cap.per);
    if (!ST.hook.text) ST.hook.text = j.hook || "";
    var ar = (j.width && j.height) ? j.width / j.height : 9 / 16;
    var c = ST.cap, h = ST.hook, rendering = j.render_status === "working";
    return '<div class="sx-ed">' +
      '<div class="sx-left"><div class="sx-phone" id="sxPhone" style="aspect-ratio:' + ar + '"><video id="sxVid" src="' + API + "/jobs/" + j.id + '/cut.mp4" playsinline preload="auto"></video><div class="sx-ov" id="sxOv"><div class="sx-hook" id="sxHook"></div><div class="sx-cap" id="sxCap"></div></div><button class="sx-play" id="sxPlay" aria-label="Play">▶</button></div>' +
        '<div class="hq-note" style="text-align:center">' + tm(j.duration) + " long · cut " + (j.removed || 0) + "s · " + (j.cuts || 0) + " cuts · " + (j.mode === "script" ? "Script" : "Relaxed") + " mode</div></div>" +
      '<div class="sx-right">' +
        '<section class="hq-card sx-panel"><div style="display:flex;justify-content:space-between;align-items:center"><span class="hq-eyebrow" style="margin:0">Text hook</span><button class="hq-btn ghost sm" data-back>All videos</button></div>' +
          '<input class="hq-in" id="hkText" value="' + esc(h.text) + '" placeholder="Hook text">' +
          '<div class="sx-ctrls">' + fontSel("hkFont", h.font) + rng("hkSize", "Size", h.size, 3, 14, 0.5) + rng("hkY", "Position", h.y, 4, 96, 1) + rng("hkSec", "Seconds on screen", h.seconds, 1, 10, 0.5) + col("hkColor", "Colour", h.color) + '<label class="f sx-chk"><input type="checkbox" id="hkBox"' + (h.box ? " checked" : "") + "> Box behind it</label>" + col("hkBoxC", "Box colour", h.box_color) + "</div></section>" +
        '<section class="hq-card sx-panel"><span class="hq-eyebrow" style="margin:0">Captions</span><div class="sx-ctrls">' + fontSel("cpFont", c.font) + rng("cpSize", "Size", c.size, 3, 14, 0.5) + rng("cpY", "Position", c.y, 4, 96, 1) + rng("cpPer", "Words on screen", c.per, 1, 6, 1) + col("cpColor", "Colour", c.color) + col("cpHi", "Word being said", c.highlight) + '<label class="f sx-chk"><input type="checkbox" id="cpUp"' + (c.upper ? " checked" : "") + "> All capitals</label>" + "</div></section>" +
        '<section class="hq-card sx-panel"><div class="hq-actions">' + (j.render_status === "done" ? '<a class="hq-btn ghost" href="' + API + "/outputs/" + encodeURIComponent(j.output) + '?download=1">Download</a>' : "") + '<input class="hq-in" id="sxName" value="' + esc(j.source_name || "video") + '" style="flex:1;min-width:140px" placeholder="File name"><button class="hq-btn" id="sxRender"' + (rendering ? " disabled" : "") + ">" + (rendering ? "Making it…" : j.render_status === "done" ? "Make it again" : "Make the video") + "</button></div>" +
          (rendering ? '<div class="hq-bar" style="margin-top:12px"><span style="width:60%"></span></div>' : j.render_status === "done" ? '<div class="hq-note" style="margin-top:10px">Done. Saved in your Finished folder as ' + esc(j.output) + ".</div>" : j.render_status === "error" ? '<div class="hq-note neg" style="margin-top:10px">' + esc(j.error) + "</div>" : "") + "</section>" +
      "</div></div>" +
      '<section class="hq-card sx-tl-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><span class="hq-eyebrow" style="margin:0">Timeline</span><span class="hq-note">Tap a caption to fix the words</span></div><div class="sx-tl" id="sxTl">' + timeline() + '</div><div id="sxFix"></div></section>';
  }
  function fontSel(id, v) { return '<label class="f">Font<select id="' + id + '">' + FONTS.map(function (f) { return "<option" + (f === v ? " selected" : "") + ">" + f + "</option>"; }).join("") + "</select></label>"; }
  function rng(id, l, v, a, b, s) { return '<label class="f">' + l + ' <span class="sx-v" id="' + id + 'V">' + v + '</span><input type="range" id="' + id + '" min="' + a + '" max="' + b + '" step="' + s + '" value="' + v + '"></label>'; }
  function col(id, l, v) { return '<label class="f">' + l + '<input type="color" id="' + id + '" value="' + v + '"></label>'; }
  function timeline() {
    var D = ST.job.duration || 1, px = function (t) { return (100 * t / D).toFixed(3) + "%"; };
    var ticks = "", step = D > 90 ? 15 : D > 40 ? 5 : D > 15 ? 2 : 1;
    for (var t = 0; t <= D; t += step) ticks += '<span style="left:' + px(t) + '">' + tm(t) + "</span>";
    return '<div class="sx-ruler">' + ticks + "</div>" +
      '<div class="sx-lane"><span class="sx-ln">Hook</span><div class="sx-blk hk" style="left:0;width:' + px(Math.min(D, ST.hook.seconds)) + '">' + esc(ST.hook.text) + "</div></div>" +
      '<div class="sx-lane"><span class="sx-ln">Captions</span>' + ST.chunks.map(function (c, i) { return '<div class="sx-blk" data-ck="' + i + '" style="left:' + px(c.s) + ";width:" + px(Math.max(0.05, c.e - c.s)) + '" title="' + esc(c.words.map(function (w) { return w.w; }).join(" ")) + '">' + esc(c.words.map(function (w) { return w.w; }).join(" ")) + "</div>"; }).join("") + "</div>" +
      '<div class="sx-lane sx-wave"><span class="sx-ln">Video</span><div class="sx-blk vd" style="left:0;width:100%"></div></div>' +
      '<div class="sx-head" id="sxHead"></div>';
  }
  function bindEditor() {
    var el = ST.el, j = ST.job;
    $$("[data-back]", el).forEach(function (b) { b.onclick = async function () { ST.job = null; ST.chunks = null; ST.hook.text = ""; await load(); draw(); }; });
    if (j.status !== "ready") return;
    var v = $("#sxVid", el), cap = $("#sxCap", el), hook = $("#sxHook", el), phone = $("#sxPhone", el), play = $("#sxPlay", el), tl = $("#sxTl", el);
    function styleOv() {
      var H = phone.clientHeight, c = ST.cap, h = ST.hook;
      cap.style.cssText = "top:" + c.y + "%;font-family:" + fam(c.font) + ";font-size:" + (H * c.size / 100) + "px;color:" + c.color + ";text-transform:" + (c.upper ? "uppercase" : "none") + ";-webkit-text-stroke:" + (H * c.size / 100 * c.outline * 2) + "px #000";
      hook.style.cssText = "top:" + h.y + "%;font-family:" + fam(h.font) + ";font-size:" + (H * h.size / 100) + "px;color:" + h.color + ";text-transform:" + (h.upper ? "uppercase" : "none");
      hook.innerHTML = '<span class="' + (h.box ? "bx" : "ol") + '" style="' + (h.box ? "background:" + hexA(h.box_color, 0.75) : "-webkit-text-stroke:" + (H * h.size / 100 * 0.16) + "px #000") + '">' + esc(h.text) + "</span>";
      frame();
    }
    function frame() {
      var t = v.currentTime, D = j.duration || 1;
      hook.style.display = t <= ST.hook.seconds && ST.hook.text ? "" : "none";
      var c = ST.chunks.filter(function (x) { return t >= x.s && t < x.e; })[0];
      if (c) {
        var cur = -1; c.words.forEach(function (w, i) { if (t >= w.s) cur = i; });
        cap.innerHTML = c.words.map(function (w, i) { return '<span style="color:' + (i === cur && ST.cap.highlight ? ST.cap.highlight : ST.cap.color) + '">' + esc(w.w) + "</span>"; }).join(" ");
        cap.style.display = "";
      } else cap.style.display = "none";
      var hd = $("#sxHead", el); if (hd) hd.style.left = (100 * t / D) + "%";
      $$(".sx-blk[data-ck]", tl).forEach(function (b) { var x = ST.chunks[+b.dataset.ck]; b.classList.toggle("on", t >= x.s && t < x.e); });
    }
    var raf;
    function loop() { frame(); if (!v.paused) raf = requestAnimationFrame(loop); }
    v.onplay = function () { play.style.opacity = 0; loop(); };
    v.onpause = function () { play.style.opacity = 1; cancelAnimationFrame(raf); frame(); };
    v.onseeked = frame; v.onloadedmetadata = styleOv;
    phone.onclick = function () { v.paused ? v.play() : v.pause(); };
    new ResizeObserver(styleOv).observe(phone);
    styleOv();
    tl.onclick = function (e) {
      if (e.target.closest(".sx-blk[data-ck]")) return;
      var r = tl.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left - 70) / (r.width - 70)));
      v.currentTime = x * (j.duration || 0); frame();
    };
    function refreshTl() { tl.innerHTML = timeline(); bindBlocks(); frame(); }
    function bindBlocks() { $$(".sx-blk[data-ck]", tl).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); var i = +b.dataset.ck, c = ST.chunks[i]; v.currentTime = c.s + 0.01; frame(); fix(i); }; }); }
    bindBlocks();
    function fix(i) {
      var c = ST.chunks[i], box = $("#sxFix", el);
      box.innerHTML = '<div class="hq-actions" style="margin-top:14px"><span class="hq-note">' + tm(c.s) + " – " + tm(c.e) + '</span><input class="hq-in" id="fxT" value="' + esc(c.words.map(function (w) { return w.w; }).join(" ")) + '" style="flex:1;min-width:180px"><button class="hq-btn sm" id="fxS">Save</button><button class="hq-btn danger sm" id="fxD">Remove</button></div>';
      $("#fxT", box).focus();
      $("#fxS", box).onclick = function () {
        var ws = $("#fxT", box).value.trim().split(/\s+/).filter(Boolean);
        if (!ws.length) return;
        var D = (c.e - c.s) / ws.length;
        c.words = ws.length === c.words.length ? c.words.map(function (w, k) { return { w: ws[k], s: w.s, e: w.e }; }) : ws.map(function (w, k) { return { w: w, s: c.s + k * D, e: c.s + (k + 1) * D }; });
        box.innerHTML = ""; refreshTl();
      };
      $("#fxD", box).onclick = function () { ST.chunks.splice(i, 1); box.innerHTML = ""; refreshTl(); };
    }
    function on(id, fn) { var x = $("#" + id, el); if (x) x.oninput = x.onchange = function () { fn(x.type === "checkbox" ? x.checked : x.type === "range" ? +x.value : x.value); var vv = $("#" + id + "V", el); if (vv) vv.textContent = x.value; keepStyle(); styleOv(); }; }
    on("hkText", function (x) { ST.hook.text = x; var hb = $(".sx-blk.hk", el); if (hb) hb.textContent = x; });
    on("hkFont", function (x) { ST.hook.font = x; }); on("hkSize", function (x) { ST.hook.size = x; }); on("hkY", function (x) { ST.hook.y = x; });
    on("hkSec", function (x) { ST.hook.seconds = x; var hb = $(".sx-blk.hk", el); if (hb) hb.style.width = (100 * Math.min(j.duration, x) / j.duration) + "%"; });
    on("hkColor", function (x) { ST.hook.color = x; }); on("hkBox", function (x) { ST.hook.box = x; }); on("hkBoxC", function (x) { ST.hook.box_color = x; });
    on("cpFont", function (x) { ST.cap.font = x; }); on("cpSize", function (x) { ST.cap.size = x; }); on("cpY", function (x) { ST.cap.y = x; });
    on("cpColor", function (x) { ST.cap.color = x; }); on("cpHi", function (x) { ST.cap.highlight = x; }); on("cpUp", function (x) { ST.cap.upper = x; });
    on("cpPer", function (x) { ST.cap.per = x; ST.chunks = makeChunks(j.words || [], x); refreshTl(); });
    $("#sxRender", el).onclick = async function () {
      var b = this; b.disabled = true; b.textContent = "Starting…";
      try {
        await post("/jobs/" + j.id + "/render", { chunks: ST.chunks, cap: ST.cap, hook: ST.hook, name: $("#sxName", el).value });
        ST.job.render_status = "working"; draw();
      } catch (e) { alert(e.message); b.disabled = false; b.textContent = "Make the video"; }
    };
  }
  function hexA(h, a) { h = (h || "#000").replace("#", ""); if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join(""); return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + a + ")"; }

  // ---------------------------------------------------------------- B-roll
  function brollTop() {
    var old = ST.status && ST.status.version && ST.status.version < NEED;
    return (old ? '<div class="hq-card hq-note amb">Your SDX Studio is out of date, so some things won\'t work. Go to <b>Setup</b>, click <b>Download SDX Studio</b>, unzip it over your old SDX Studio folder, close the black window and start it again.</div>' : "") + '<div class="hq-nav">' + [["recreate", "Remake a video"], ["quotes", "Quote batch"], ["library", "Clip library"]].map(function (x) { return '<button class="hq-pill' + (ST.rmode === x[0] ? " on" : "") + '" data-rmode="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>";
  }
  function broll() {
    var body = ST.rmode === "quotes" ? quotesView() : ST.rmode === "library" ? libraryView() : recreateView();
    return brollTop() + body + (ST.rmode !== "library" ? '<section class="hq-card"><span class="hq-eyebrow">Being made</span><div id="bqJobs">' + brollJobsHtml() + "</div></section>" : "");
  }
  // ---------- remake a video
  var VARY = [["fonts", "Fonts"], ["colours", "Colours"], ["position", "Text position"], ["size", "Text size"], ["look", "Darkness and zoom"], ["timing", "Cut timing"], ["wording", "Reword the quote"]];
  function recreateView() {
    var r = ST.rec;
    if (!r) {
      return '<section class="hq-card" style="display:flex;flex-direction:column;gap:16px"><span class="hq-eyebrow" style="margin:0">Remake a video</span><div class="hq-note">Drop in a B-roll video you like. It reads the quote, the font, the colours and where it cuts, then makes it again with your own clips. Then you can make up to 30 versions for trial reels.</div>' +
        (ST.status.has_key ? "" : '<div class="hq-note amb">Add your Claude key in Setup first so it can read the text and style.</div>') +
        '<label class="sx-drop" id="rcDrop"><input type="file" id="rcFile" accept="video/*" hidden><span class="t">' + (ST.uploading ? "Uploading… " + ST.uploading + "%" : "Drop the video you want remade") + '</span><span class="hq-note">Save it from Instagram or TikTok first, then drop it here</span></label></section>' +
        (ST.recs && ST.recs.length ? '<section class="hq-card"><span class="hq-eyebrow">Videos you\'ve remade</span>' + ST.recs.map(function (j) { return '<div class="hq-row hq-click" data-rec="' + j.id + '"><span><b>' + esc(j.quote || j.source_name || "Video") + '</b> <span class="hq-note">' + ago(j.created) + "</span></span>" + (j.status === "ready" ? '<span class="hq-tag s">Open</span>' : j.status === "error" ? '<span class="hq-tag r">Failed</span>' : '<span class="hq-tag a">' + esc(j.step) + "</span>") + "</div>"; }).join("") + "</section>" : "");
    }
    if (r.status === "working") return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="hq-eyebrow" style="margin:0">Reading the video</span><button class="hq-btn ghost sm" data-recback>Back</button></div><h3 id="sxStep">' + esc(r.step) + '</h3><div class="hq-bar"><span id="sxProg" style="width:' + (r.progress || 0) + '%"></span></div></section>';
    if (r.status === "error") return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow" style="margin:0">That one didn\'t work</span><div class="hq-note">' + esc(r.error) + '</div><div class="hq-actions"><button class="hq-btn ghost" data-recback>Back</button></div></section>';
    var st = ST.rstyle, avg = r.lengths.reduce(function (a, b) { return a + b; }, 0) / r.lengths.length;
    var bgc = matchThumb(r.labels);
    return '<div class="sx-ed sx-rec">' +
      '<div class="sx-left"><div class="sx-pair"><div><div class="hq-note" style="text-align:center;margin-bottom:6px">Original</div><div class="sx-phone" style="aspect-ratio:9/16"><video src="' + API + "/jobs/" + r.id + '/ref" autoplay muted loop playsinline></video></div></div>' +
        '<div><div class="hq-note" style="text-align:center;margin-bottom:6px">Yours</div><div class="sx-phone" id="qPhone" style="aspect-ratio:9/16;background:#111 ' + (bgc ? "url('" + bgc + "') center/cover" : "") + '"><div class="sx-dark" id="qDark"></div><div class="sx-ov"><div class="sx-cap sx-q" id="qTxt"></div></div></div></div></div>' +
        '<div class="hq-note" style="text-align:center">' + esc(r.notes || "") + "</div></div>" +
      '<div class="sx-right"><section class="hq-card sx-panel"><div style="display:flex;justify-content:space-between;align-items:center"><span class="hq-eyebrow" style="margin:0">The quote</span><button class="hq-btn ghost sm" data-recback>All remakes</button></div>' +
        '<textarea id="rcQuote" rows="3" placeholder="Type the quote">' + esc(ST.rquote) + '</textarea>' +
        '<div class="sx-ctrls">' + fontSel("qFont", st.font) + rng("qSize", "Size", st.size, 2, 14, 0.5) + rng("qY", "Position", st.y, 4, 96, 1) + rng("qDarkR", "Darken the clips", st.darken, 0, 80, 5) + col("qColor", "Colour", st.color) + '<label class="f sx-chk"><input type="checkbox" id="qUp"' + (st.upper ? " checked" : "") + '> All capitals</label><label class="f sx-chk"><input type="checkbox" id="qBox"' + (st.box ? " checked" : "") + "> Box behind it</label></div>" +
        '<div class="hq-note">Cuts like the original: ' + r.lengths.length + " clip" + (r.lengths.length === 1 ? "" : "s") + ", about " + avg.toFixed(1) + "s each, " + r.duration + "s long" + (r.labels && r.labels.length ? ". Uses your " + esc(r.labels.join(", ")) + " clips" : "") + ".</div></section>" +
        '<section class="hq-card sx-panel"><span class="hq-eyebrow" style="margin:0">Trial reels batch</span>' + '<div class="sx-ctrls" style="grid-template-columns:1fr">' + rng("rcCount", "How many videos", ST.rcount, 1, 30, 1) + "</div>" +
          '<div><div class="hq-note" style="margin-bottom:8px">Change each one a bit with</div><div class="hq-nav">' + VARY.map(function (v) { return '<button class="hq-pill' + (ST.rvary[v[0]] ? " on" : "") + '" data-vary="' + v[0] + '">' + v[1] + "</button>"; }).join("") + "</div></div>" +
          '<div class="hq-actions"><button class="hq-btn ghost" id="rcOne">Make 1 exact copy</button><button class="hq-btn" id="rcMany">Make ' + ST.rcount + " versions</button></div>" + (ST.lib && ST.lib.clips.length ? "" : '<div class="hq-note amb">Your B-roll folder is empty. Add clips in Clip library first.</div>') + "</section></div></div>";
  }
  function matchThumb(labels) {
    var L = (ST.lib && ST.lib.clips) || [], c = L.filter(function (x) { return (labels || []).some(function (l) { return x.labels.indexOf(l) > -1; }); })[0] || L[0];
    return c ? API + "/broll/thumb/" + c.thumb : "";
  }
  function quotesView() {
    var L = ST.lib || { clips: [], scan: {}, categories: [] }, cats = ["All"].concat(L.categories || []), sc = L.scan || {};
    var q = ST.quote, quotes = ST.batch.text.split("\n").filter(function (x) { return x.trim(); });
    var bg = L.clips[0] ? API + "/broll/thumb/" + L.clips[0].thumb : "";
    return '<div class="sx-ed">' +
      '<div class="sx-left"><div class="sx-phone" id="qPhone" style="aspect-ratio:9/16;background:#111 ' + (bg ? "url('" + bg + "') center/cover" : "") + '"><div class="sx-dark" id="qDark"></div><div class="sx-ov"><div class="sx-cap sx-q" id="qTxt"></div></div></div><div class="hq-note" style="text-align:center">How the quote will look</div></div>' +
      '<div class="sx-right"><section class="hq-card sx-panel"><span class="hq-eyebrow" style="margin:0">Batch create</span><div class="hq-note">One quote per line. Each line becomes its own video, with clips picked to match it.</div>' +
        '<textarea id="bqText" rows="6" placeholder="Discipline beats motivation every single time&#10;Travel the world on your own terms">' + esc(ST.batch.text) + "</textarea>" +
        '<div class="sx-ctrls">' + rng("bqClips", "Clips per video", ST.batch.clips, 1, 4, 1) + rng("bqSecs", "Seconds per clip", ST.batch.seconds, 2, 8, 0.5) + fontSel("qFont", q.font) + rng("qSize", "Size", q.size, 3, 14, 0.5) + rng("qY", "Position", q.y, 4, 96, 1) + rng("qDarkR", "Darken the clips", q.darken, 0, 80, 5) + col("qColor", "Colour", q.color) + '<label class="f sx-chk"><input type="checkbox" id="qUp"' + (q.upper ? " checked" : "") + "> All capitals</label></div>" +
        '<div class="hq-actions"><button class="hq-btn" id="bqGo"' + (L.clips.length ? "" : " disabled") + ">Make " + (quotes.length || "") + " video" + (quotes.length === 1 ? "" : "s") + "</button>" + (L.clips.length ? "" : '<span class="hq-note">Add clips to your B-roll folder and scan it first.</span>') + "</div></section></div></div>";
  }
  function libraryView() {
    var L = ST.lib || { clips: [], scan: {}, categories: [] }, cats = ["All"].concat(L.categories || []), sc = L.scan || {};
    var shown = L.clips.filter(function (c) { return ST.filter === "All" || (ST.filter === "No label" ? !c.labels.length : c.labels.indexOf(ST.filter) > -1); });
    var counts = {}; L.clips.forEach(function (c) { c.labels.forEach(function (l) { counts[l] = (counts[l] || 0) + 1; }); });
    return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><span class="hq-eyebrow" style="margin:0">B-roll library · ' + L.clips.length + ' clips</span><div class="hq-actions"><button class="hq-btn ghost sm" id="brOpen">Open the folder</button><button class="hq-btn sm" id="brScan"' + (sc.running ? " disabled" : "") + ">" + (sc.running ? "Scanning " + sc.done + " of " + sc.total + "…" : "Scan for new clips") + "</button></div></div>" +
        '<div class="hq-note">Put your clips in <b>' + esc(L.folder || "") + "</b>. Scanning watches each one, labels it and finds the best part. Tap a clip to change its labels or best part." + (sc.error ? '<br><span class="neg">' + esc(sc.error) + "</span>" : "") + "</div>" +
        '<div class="hq-nav">' + cats.concat(["No label"]).map(function (c) { var n = c === "All" ? L.clips.length : c === "No label" ? L.clips.filter(function (x) { return !x.labels.length; }).length : counts[c] || 0; return n || c === "All" ? '<button class="hq-pill' + (ST.filter === c ? " on" : "") + '" data-flt="' + esc(c) + '">' + esc(c) + ' <span class="hq-note">' + n + "</span></button>" : ""; }).join("") + "</div>" +
        '<div class="sx-clips">' + (shown.map(function (c) {
          return '<button class="sx-clip" data-clip="' + c.id + '"><span class="im" style="background-image:url(\'' + API + "/broll/thumb/" + c.thumb + '\')"><span class="du">' + tm(c.start) + "–" + tm(c.end) + '</span></span><span class="nm">' + esc(c.name) + '</span><span class="lb">' + (c.labels.length ? c.labels.map(function (l) { return '<span class="hq-tag">' + esc(l) + "</span>"; }).join("") : '<span class="hq-tag a">No label</span>') + "</span></button>";
        }).join("") || '<div class="hq-empty" style="grid-column:1/-1">No clips here yet.</div>') + "</div></section>";
  }
  function brollJobsHtml() {
    return (ST.brollJobs || []).slice(0, 4).map(function (b) {
      var n = (b.quotes || []).length, done = (b.results || []).length;
      return '<div class="hq-row"><span>' + n + " video" + (n === 1 ? "" : "s") + ' <span class="hq-note">' + ago(b.created) + "</span></span>" + (b.status === "working" ? '<span class="hq-tag a">' + done + " of " + n + " done</span>" : b.status === "error" ? '<span class="hq-tag r" title="' + esc(b.error) + '">Failed</span>' : '<button class="hq-btn ghost sm" data-sxtab="finished">See them</button>') + "</div>";
    }).join("") || '<div class="hq-empty">Nothing being made right now.</div>';
  }
  function drawBrollJobs() { var x = $("#bqJobs", ST.el); if (x) { x.innerHTML = brollJobsHtml(); $$("[data-sxtab]", x).forEach(function (b) { b.onclick = function () { location.hash = "#/hq/content/finished"; }; }); } }
  function bindBroll() {
    var el = ST.el, isRec = ST.rmode === "recreate", q = isRec ? ST.rstyle : ST.quote;
    $$("[data-rmode]", el).forEach(function (b) { b.onclick = function () { ST.rmode = b.dataset.rmode; draw(); }; });
    $$("[data-clip]", el).forEach(function (b) { b.onclick = function () { clipModal(b.dataset.clip); }; });
    $$("[data-flt]", el).forEach(function (b) { b.onclick = function () { ST.filter = b.dataset.flt; draw(); }; });
    var sb = $("#brScan", el); if (sb) sb.onclick = async function () { await post("/broll/scan"); ST.lib = await api("/broll/library"); draw(); };
    var ob = $("#brOpen", el); if (ob) ob.onclick = function () { post("/open-folder", { which: "broll" }); };
    drawBrollJobs();
    if (isRec) bindRecreate(el);
    if (!$("#qPhone", el)) return;
    function prev() {
      var P = $("#qPhone", el), H = P.clientHeight, t = $("#qTxt", el), first = isRec ? (ST.rquote || "Your quote") : (ST.batch.text.split("\n").filter(function (x) { return x.trim(); })[0] || "Discipline beats motivation every single time");
      $("#qDark", el).style.background = "rgba(0,0,0," + (q.darken / 100) + ")";
      t.style.cssText = "top:" + q.y + "%;font-family:" + fam(q.font) + ";font-size:" + (H * q.size / 100) + "px;color:" + q.color + ";text-transform:" + (q.upper ? "uppercase" : "none") + ";width:" + (q.width || 84) + "%;" + (q.box ? "" : "-webkit-text-stroke:" + (H * q.size / 100 * (q.outline || 0) * 2) + "px #000");
      t.innerHTML = q.box ? '<span class="bx" style="background:' + hexA(q.box_color || "#000", 0.75) + ';padding:.08em .3em;-webkit-box-decoration-break:clone;box-decoration-break:clone;line-height:1.35">' + esc(first) + "</span>" : esc(first);
    }
    new ResizeObserver(prev).observe($("#qPhone", el)); prev();
    ST._prev = prev;
    function on(id, fn) { var x = $("#" + id, el); if (x) x.oninput = x.onchange = function () { fn(x.type === "checkbox" ? x.checked : x.type === "range" ? +x.value : x.value); var vv = $("#" + id + "V", el); if (vv) vv.textContent = x.value; keepStyle(); prev(); }; }
    on("rcQuote", function (x) { ST.rquote = x; });
    on("qBox", function (x) { q.box = x; });
    on("bqText", function (x) { ST.batch.text = x; var n = x.split("\n").filter(function (y) { return y.trim(); }).length; $("#bqGo", el).textContent = "Make " + (n || "") + " video" + (n === 1 ? "" : "s"); });
    on("bqClips", function (x) { ST.batch.clips = x; }); on("bqSecs", function (x) { ST.batch.seconds = x; });
    on("qFont", function (x) { q.font = x; }); on("qSize", function (x) { q.size = x; }); on("qY", function (x) { q.y = x; }); on("qDarkR", function (x) { q.darken = x; }); on("qColor", function (x) { q.color = x; }); on("qUp", function (x) { q.upper = x; });
    var go = $("#bqGo", el); if (go) go.onclick = async function () {
      var quotes = ST.batch.text.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
      if (!quotes.length) { alert("Add at least one quote."); return; }
      try { await post("/broll/batch", { quotes: quotes, style: q, clips: ST.batch.clips, seconds: ST.batch.seconds }); ST.brollJobs = await api("/jobs?kind=broll"); drawBrollJobs(); } catch (e) { alert(e.message); }
    };
  }
  function bindRecreate(el) {
    $$("[data-recback]", el).forEach(function (b) { b.onclick = async function () { ST.rec = null; ST.recs = await api("/jobs?kind=recreate"); draw(); }; });
    $$("[data-rec]", el).forEach(function (b) { b.onclick = function () { openRec(b.dataset.rec); }; });
    var drop = $("#rcDrop", el), inp = $("#rcFile", el);
    if (drop) {
      inp.onchange = function () { if (inp.files[0]) upRec(inp.files[0]); };
      drop.ondragover = function (e) { e.preventDefault(); drop.classList.add("over"); };
      drop.ondragleave = function () { drop.classList.remove("over"); };
      drop.ondrop = function (e) { e.preventDefault(); drop.classList.remove("over"); if (e.dataTransfer.files[0]) upRec(e.dataTransfer.files[0]); };
    }
    $$("[data-vary]", el).forEach(function (b) { b.onclick = function () { ST.rvary[b.dataset.vary] = !ST.rvary[b.dataset.vary]; b.classList.toggle("on"); }; });
    var cnt = $("#rcCount", el); if (cnt) cnt.oninput = function () { ST.rcount = +cnt.value; $("#rcCountV", el).textContent = cnt.value; $("#rcMany", el).textContent = "Make " + cnt.value + " versions"; };
    async function make(n) {
      if (!ST.rquote.trim()) { alert("Add the quote first."); return; }
      try { await post("/broll/variants", { from: ST.rec.id, quote: ST.rquote, style: ST.rstyle, lengths: ST.rec.lengths, labels: ST.rec.labels, count: n, vary: n > 1 ? ST.rvary : {} }); ST.brollJobs = await api("/jobs?kind=broll"); drawBrollJobs(); } catch (e) { alert(e.message); }
    }
    var one = $("#rcOne", el); if (one) one.onclick = function () { make(1); };
    var many = $("#rcMany", el); if (many) many.onclick = function () { make(ST.rcount); };
  }
  function upRec(file) {
    var fd = new FormData(); fd.append("file", file);
    var x = new XMLHttpRequest();
    x.open("POST", API + "/broll/recreate");
    x.upload.onprogress = function (e) { if (e.lengthComputable) { ST.uploading = Math.round((e.loaded / e.total) * 100); var t = $("#rcDrop .t", ST.el); if (t) t.textContent = "Uploading… " + ST.uploading + "%"; } };
    x.onload = function () {
      ST.uploading = 0;
      var j = null; try { j = JSON.parse(x.responseText); } catch (e) {}
      if (x.status === 404) { alert("Your SDX Studio is out of date. Go to Setup, download SDX Studio again, unzip it over the old folder and start it again."); draw(); return; }
      if (x.status >= 300 || !j || !j.id) { alert("That didn't work: " + ((j && j.detail) || "SDX Studio gave an error")); draw(); return; }
      ST.rec = j; draw();
    };
    x.onerror = function () { ST.uploading = 0; alert("Couldn't reach SDX Studio. Is it still running?"); draw(); };
    x.send(fd);
  }
  async function openRec(id) { ST.rec = await api("/jobs/" + id); if (ST.rec.status === "ready") { ST.rstyle = Object.assign({ width: 84, outline: 0.06 }, ST.rec.style); ST.rquote = ST.rec.quote || ""; } draw(); }
  function clipModal(id) {
    var c = ST.lib.clips.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    var len = Math.max(0.5, c.end - c.start), labels = c.labels.slice();
    var m = document.createElement("div"); m.className = "hq hq-modal";
    m.innerHTML = '<section class="hq-card" style="display:flex;flex-direction:column;gap:16px"><div style="display:flex;justify-content:space-between;align-items:center"><h3>' + esc(c.name) + '</h3><button class="hq-btn ghost sm" data-x>Close</button></div>' +
      '<video id="cmV" src="' + API + "/broll/clip/" + c.id + '/video" controls playsinline muted style="width:100%;max-height:360px;border-radius:16px;background:#000"></video>' +
      (c.description ? '<div class="hq-note">' + esc(c.description) + "</div>" : "") +
      '<label class="f">Best part starts at <span class="sx-v" id="cmSV">' + tm(c.start) + '</span><input type="range" id="cmS" min="0" max="' + Math.max(0, c.duration - len).toFixed(2) + '" step="0.1" value="' + c.start + '"></label>' +
      '<div><div class="hq-note" style="margin-bottom:8px">Labels</div><div class="hq-nav">' + ST.lib.categories.map(function (l) { return '<button class="hq-pill' + (labels.indexOf(l) > -1 ? " on" : "") + '" data-lb="' + l + '">' + l + "</button>"; }).join("") + "</div></div>" +
      '<div class="hq-actions"><button class="hq-btn" data-save>Save</button></div></section>';
    document.body.appendChild(m);
    var v = $("#cmV", m), s = $("#cmS", m);
    v.onloadedmetadata = function () { v.currentTime = c.start; };
    s.oninput = function () { $("#cmSV", m).textContent = tm(+s.value); v.currentTime = +s.value; };
    $$("[data-lb]", m).forEach(function (b) { b.onclick = function () { var l = b.dataset.lb, i = labels.indexOf(l); if (i > -1) labels.splice(i, 1); else labels.push(l); b.classList.toggle("on"); }; });
    $("[data-x]", m).onclick = function () { m.remove(); };
    m.onclick = function (e) { if (e.target === m) m.remove(); };
    $("[data-save]", m).onclick = async function () { try { await api("/broll/clip/" + c.id, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ labels: labels, start: +s.value, length: len }) }); ST.lib = await api("/broll/library"); m.remove(); draw(); } catch (e) { alert(e.message); } };
  }

  // ---------------------------------------------------------------- finished
  function finished() {
    var L = ST.outputs || [];
    return '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><span class="hq-eyebrow" style="margin:0">Finished videos · ' + L.length + '</span><button class="hq-btn ghost sm" id="fnOpen">Open the folder</button></div>' +
      '<div class="sx-outs">' + (L.map(function (o) {
        return '<div class="sx-out"><video src="' + API + "/outputs/" + encodeURIComponent(o.name) + '#t=0.5" preload="metadata" controls playsinline></video><span class="nm">' + esc(o.name) + '</span><span class="hq-note">' + (o.kind === "broll" ? "B-roll" : "Talking head") + " · " + ago(o.time) + '</span><div class="hq-actions"><a class="hq-btn sm" href="' + API + "/outputs/" + encodeURIComponent(o.name) + '?download=1">Download</a><button class="hq-btn danger sm" data-delo="' + esc(o.name) + '">Delete</button></div></div>';
      }).join("") || '<div class="hq-empty" style="grid-column:1/-1">Nothing made yet.</div>') + "</div></section>";
  }
  function bindFinished() {
    var el = ST.el;
    $("#fnOpen", el).onclick = function () { post("/open-folder", { which: "output" }); };
    $$("[data-delo]", el).forEach(function (b) { b.onclick = async function () { if (!confirm("Delete " + b.dataset.delo + "?")) return; await api("/outputs/" + encodeURIComponent(b.dataset.delo), { method: "DELETE" }); ST.outputs = await api("/outputs"); draw(); }; });
  }

  // ---------------------------------------------------------------- setup
  function setup() {
    var s = ST.status;
    function chk(ok, t, bad) { return '<div class="hq-row"><span>' + t + "</span>" + (ok ? '<span class="hq-tag g">Good</span>' : '<span class="hq-tag r">' + bad + "</span>") + "</div>"; }
    return '<div class="hq-grid two"><section class="hq-card"><span class="hq-eyebrow">Checks</span>' + chk(true, "SDX Studio running", "") + chk(s.captions, "Can add captions", "Run setup again") + chk(true, "Listening (free, on your computer)", "") + chk(s.has_key, "Claude key added", "Missing") + '<div class="hq-note" style="margin-top:10px">The first video you do downloads the listening tool, so that one takes a few extra minutes.</div></section>' +
      '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow" style="margin:0">Claude key</span><div class="hq-note">Use the same key as Jarvis. It writes your hooks, labels your B-roll clips and matches quotes to clips. It stays on your computer and never goes to the dashboard.</div>' +
        '<input class="hq-in" id="suKey" type="password" placeholder="' + (s.has_key ? "Key saved. Paste a new one to change it" : "Paste your key, it starts with sk-ant-") + '"><div class="hq-actions"><button class="hq-btn" id="suKeyS">Save key</button><span class="hq-note" id="suMsg"></span></div>' +
        '<details class="hq-note"><summary style="cursor:pointer;color:#c9ced6">Where to find it</summary><ol class="sx-steps" style="margin-top:10px"><li>Go to <b>console.anthropic.com</b> and log in.</li><li>Go to <b>API keys</b> and press <b>Create key</b>, or use the one you made for Jarvis.</li><li>Paste it in the box above.</li></ol></details></section></div>' +
      '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow" style="margin:0">Folders on your computer</span><div class="hq-form"><label class="f">B-roll folder<input class="hq-in" id="suBr" value="' + esc(s.broll_folder) + '"></label><label class="f">Finished videos go to<input class="hq-in" id="suOut" value="' + esc(s.output_folder) + '"></label></div><div class="hq-actions"><button class="hq-btn ghost" id="suFold">Save folders</button></div></section>' +
      '<section class="hq-card" style="display:flex;flex-direction:column;gap:14px"><span class="hq-eyebrow" style="margin:0">Installing it on another computer</span>' + steps() + "</section>";
  }
  function bindSetup() {
    var el = ST.el, msg = $("#suMsg", el);
    $("#suKeyS", el).onclick = async function () { var k = $("#suKey", el).value.trim(); if (!k) return; try { ST.status = await post("/settings", { claude_key: k }); msg.textContent = "Saved."; draw(); } catch (e) { msg.textContent = e.message; } };
    $("#suFold", el).onclick = async function () { try { ST.status = await post("/settings", { broll_folder: $("#suBr", el).value, output_folder: $("#suOut", el).value }); draw(); } catch (e) { alert(e.message); } };
  }

  window.SDX_STUDIO = { mount: mount, waiting: function () { return 0; } };
})();
