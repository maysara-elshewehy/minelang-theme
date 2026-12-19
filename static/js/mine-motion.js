// Everything that moves is always moving, calmly; hovering speeds the same animation up smoothly
// (playbackRate ramp, so nothing restarts or jumps).
(function () {
  var RAMP = 450;
  function ramp(anim, to) {
    var from = anim.playbackRate, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / RAMP);
      anim.updatePlaybackRate(from + (to - from) * (k * (2 - k)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  // selector -> [animation names to speed up, speed while hovered]
  var TARGETS = [
    [".mine-logo", ["mine-spin"], 5, false],
    [".btn.btn-soft, .btn.btn-icon", ["mine-bubble", "mine-bubble-icon"], 3, true]
  ];
  function init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    TARGETS.forEach(function (t) {
      document.querySelectorAll(t[0]).forEach(function (el) {
        var anims = el.getAnimations({ subtree: t[3] }).filter(function (a) { return t[1].indexOf(a.animationName) !== -1; });
        if (!anims.length) return;
        el.addEventListener("mouseenter", function () { anims.forEach(function (a) { ramp(a, t[2]); }); });
        el.addEventListener("mouseleave", function () { anims.forEach(function (a) { ramp(a, 1); }); });
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
