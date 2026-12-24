// one dialog for full-size post images and for talks; click anywhere or press Esc to close it
(function () {
  var imgs = document.querySelectorAll(".prose.post img"), talks = document.querySelectorAll("a.talk[data-video]");
  if (!imgs.length && !talks.length) return;
  var box = document.createElement("dialog");
  box.className = "lightbox";
  box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>';
  document.body.appendChild(box);
  box.addEventListener("click", function () { box.close(); });

  function show(node, label) {
    var old = box.querySelector("img, iframe");   // the last image stays until now so it can fade out with the dialog
    if (old) old.remove();
    box.setAttribute("aria-label", label);
    box.appendChild(node);
    box.showModal();
  }

  imgs.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    function open() {
      var big = document.createElement("img");
      big.src = img.currentSrc || img.src; big.alt = img.alt;
      show(big, "Image");
    }
    img.addEventListener("click", open);
    img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  // new-tab clicks on a talk still go to YouTube; closing removes the player so it stops
  box.addEventListener("close", function () { var f = box.querySelector("iframe"); if (f) f.remove(); });
  talks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(a.dataset.video) + "?autoplay=1&rel=0";
      f.title = a.querySelector(".talk-title").textContent;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      show(f, "Video");
    });
  });
})();
