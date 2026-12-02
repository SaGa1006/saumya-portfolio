// Debound case studies: light up the stage tracker as the reader moves through the five stages.
(function () {
  var links = [].slice.call(document.querySelectorAll(".db__track a"));
  var rail = document.querySelector(".db__track ol");
  if (!links.length || !rail) return;
  var stages = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function update() {
    var y = window.innerHeight * 0.35, cur = -1;
    stages.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < y) cur = i; });
    links.forEach(function (a, i) {
      a.classList.toggle("is-done", i < cur);
      a.classList.toggle("is-on", i === cur);
      if (i === cur) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current");
    });
    rail.style.setProperty("--p", cur <= 0 ? 0 : cur / (links.length - 1));
  }
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// Rebuilt product screens are laid out at a fixed design size; scale each to its frame.
(function () {
  var frames = [].slice.call(document.querySelectorAll(".uiw"));
  if (!frames.length) return;
  function fit() {
    frames.forEach(function (f) {
      var ui = f.firstElementChild; if (!ui) return;
      f.style.setProperty("--k", f.clientWidth / ui.offsetWidth);
    });
  }
  if ("ResizeObserver" in window) { var ro = new ResizeObserver(fit); frames.forEach(function (f) { ro.observe(f); }); }
  window.addEventListener("resize", fit);
  fit();
})();
