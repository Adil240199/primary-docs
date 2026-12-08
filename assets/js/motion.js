/* Entrance motion: assemble the page on load — kinetic headings + 3D block
   unfold on a spring. Pairs with motion.css. No-op under reduced motion. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Wrap each word of a plain-text element in a mask (.rw) + inner (.rw-i).
  function splitWords(el) {
    var tokens = el.textContent.split(/(\s+)/);
    el.textContent = "";
    el.classList.add("rw-wrap");
    var wi = 0;
    tokens.forEach(function (tok) {
      if (tok === "") return;
      if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(tok)); return; }
      var mask = document.createElement("span");
      mask.className = "rw";
      var inner = document.createElement("span");
      inner.className = "rw-i";
      inner.textContent = tok;
      inner.style.setProperty("--rw-i", String(wi++));
      mask.appendChild(inner);
      el.appendChild(mask);
    });
  }

  function prep(units) {
    units.forEach(function (el, i) {
      el.style.setProperty("--reveal-i", String(i));
      // Kinetic word-split only for plain-text headings (no inline markup).
      if (el.tagName === "H1" && el.children.length === 0) {
        if (!el.dataset.split) { splitWords(el); el.dataset.split = "1"; }
        el.classList.add("reveal-head");
      } else {
        el.classList.add("reveal-unit");
      }
    });
  }

  function enter(root, selector, scanHost) {
    if (!root) return;
    prep(Array.prototype.slice.call(root.querySelectorAll(selector)));
    if (scanHost) scanHost.classList.add("scan-host");
    root.classList.remove("is-entering");
    void root.offsetWidth; // restart the sequence
    root.classList.add("is-entering");
  }

  function init() {
    var content = document.querySelector(".content");
    if (content && document.querySelector(".workspace")) {
      // Review workspace — assemble the whole working area on open.
      enter(content, [
        ":scope > .page-head .page-copy > *",
        ":scope > .page-head .page-actions",
        ":scope > .demo-banner",
        ":scope > .workspace > *",
        ":scope > .export-strip"
      ].join(", "), content);
      return;
    }
    var hero = document.querySelector(".hero");
    if (hero) {
      // Landing — greet with the hero assembling in.
      enter(hero, ":scope > .hero-copy > *, :scope > .hero-art", null);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
