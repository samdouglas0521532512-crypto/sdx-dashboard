/* Tidies page headings: drops the full stop at the end of titles ("Your journal." -> "Your journal"). */
(function () {
  function tidy(root) {
    (root.querySelectorAll ? root : document).querySelectorAll("h1, .title").forEach(function (h) {
      if (h.dataset.tidy) return;
      h.dataset.tidy = "1";
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), n, last = null;
      while ((n = w.nextNode())) { if (n.nodeValue.trim()) last = n; }
      if (last && /[^.]\.\s*$/.test(last.nodeValue)) last.nodeValue = last.nodeValue.replace(/\.\s*$/, "");
    });
  }
  var app = document.getElementById("app");
  if (!app) return;
  new MutationObserver(function () { tidy(app); }).observe(app, { childList: true, subtree: true });
  tidy(app);
})();
