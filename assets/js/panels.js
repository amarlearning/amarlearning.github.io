// home, projects: the panel you point at or tab to opens, and stays open when you leave.
// On touch the first tap opens a panel and the next follows its link.
(function () {
  var box = document.querySelector(".panels"), wasOpen = true;
  if (!box) return;
  function open(e) {
    var p = e.target.closest(".panel"), on = box.querySelector(".is-open");
    if (!p || p === on) return;
    on.classList.remove("is-open");
    p.classList.add("is-open");
  }
  // pointermove, not pointerover: panels sliding under a still mouse must not open
  box.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") open(e); });
  box.addEventListener("focusin", open);
  box.addEventListener("pointerdown", function (e) {
    var p = e.target.closest(".panel");
    wasOpen = !p || p.classList.contains("is-open");
  });
  box.addEventListener("click", function (e) {
    if (e.detail && !wasOpen) { e.preventDefault(); open(e); }   // detail is 0 for Enter, which always follows the link
    wasOpen = true;
  });
})();
