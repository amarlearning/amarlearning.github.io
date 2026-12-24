// code blocks: copy the code, say so for a moment (falls back to a selection copy where the clipboard API is refused)
document.addEventListener("click", function (e) {
  var b = e.target.closest(".code-copy");
  if (!b) return;
  var text = b.closest(".code").querySelector("pre code").innerText;
  function done() {
    b.textContent = "Copied";
    b.classList.add("done");
    setTimeout(function () { b.textContent = "Copy"; b.classList.remove("done"); }, 1600);
  }
  function fallback() {
    var t = document.createElement("textarea");
    t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(t); t.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) {}
    t.remove();
    if (ok) done();
  }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
});
// on this page: mark the section you're reading, the last heading above the top third of the window
(function () {
  var links = {}, current = null, queued = false;
  document.querySelectorAll(".toc a[href^='#']").forEach(function (a) { links[decodeURIComponent(a.hash.slice(1))] = a; });
  var heads = [].filter.call(document.querySelectorAll(".prose h2[id], .prose h3[id]"), function (h) { return links[h.id]; });
  if (!heads.length) return;
  function mark() {
    queued = false;
    var here = heads.filter(function (h) { return h.getBoundingClientRect().top < innerHeight * 0.3; }).pop();
    var link = here && links[here.id];
    if (link === current) return;
    if (current) current.removeAttribute("aria-current");
    if (link) link.setAttribute("aria-current", "true");
    current = link;
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
})();
