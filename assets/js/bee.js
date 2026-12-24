// the bee, on the 404 page only: drifts to a random spot near where you're reading, hovers a moment, picks another; turns to face where it's going
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var bee = document.createElement("div");
  bee.className = "bee"; bee.setAttribute("aria-hidden", "true");
  bee.innerHTML = '<div class="bee-model"><i class="side r"></i><i class="side l"></i><i class="top"></i><i class="bottom"></i><i class="front"></i><i class="back"></i><i class="ant r"></i><i class="ant l"></i><i class="wing r"></i><i class="wing l"></i></div>';
  document.body.appendChild(bee);
  var model = bee.firstChild, W = function () { return document.documentElement.clientWidth; };
  var x = W() * 0.85, y = scrollY + innerHeight * 0.75, vx = 0, vy = 0, tx = x, ty = y, rest = 1, yaw = -30, last = performance.now();
  function pick() { tx = 30 + Math.random() * (W() - 60); ty = scrollY + 50 + Math.random() * (innerHeight - 100); }
  function step(now) {
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (Math.abs(y - (scrollY + innerHeight / 2)) > innerHeight * 0.8 && rest > 0.3) rest = 0.3;   // you scrolled away: come along
    if (rest > 0) { rest -= dt; vx *= 0.92; vy *= 0.92; if (rest <= 0) pick(); }
    else {
      var dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy), k = Math.min(1, dt * 2.2), sp = Math.min(110, 40 + d);
      if (d < 10) rest = 0.6 + Math.random() * 2.4;
      else { vx += (dx / d * sp - vx) * k; vy += (dy / d * sp - vy) * k; }
    }
    x += vx * dt; y += vy * dt;
    if (Math.abs(vx) > 6) yaw += ((vx > 0 ? -30 : -150) - yaw) * Math.min(1, dt * 4);   // right: -30°, left: -150°, turning through facing you
    bee.style.transform = "translate3d(" + x.toFixed(1) + "px," + (y + Math.sin(now / 170) * 3).toFixed(1) + "px,0)";
    model.style.transform = "rotateX(-20deg) rotateY(" + yaw.toFixed(1) + "deg) rotateZ(" + (-vy * 0.08).toFixed(1) + "deg)";
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();
