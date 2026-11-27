/*
  assets/js/toc.js

  Follows the reader through the side table of contents
  (built by jekyll-toc in _layouts/essay.html when a post sets `toc: true`).

  The active section is the last heading above a trigger line. The line sits
  a fifth of the way down the screen, and slides to the bottom of the screen
  over the last screenful of scrolling, so short final sections still get
  their turn. The active link gets the class "is-active", and a marker
  ("toc-marker") slides along the left edge to it. Class names are written
  out in full so the purgecss step in the deploy workflow keeps them.
*/
document.addEventListener("DOMContentLoaded", function () {
  var toc = document.querySelector(".toc");
  if (!toc) return;

  var pairs = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']")).map(function (link) {
    var id = decodeURIComponent(link.getAttribute("href").slice(1));
    return { link: link, heading: document.getElementById(id) };
  }).filter(function (p) { return p.heading; });
  if (!pairs.length) return;

  var marker = document.createElement("span");
  marker.className = "toc-marker";
  marker.setAttribute("aria-hidden", "true");
  toc.appendChild(marker);

  var current = null;
  var clicked = null; // a link the reader clicked wins until they scroll themselves
  function update() {
    var view = window.innerHeight;
    var left = document.documentElement.scrollHeight - view - window.scrollY;
    var nearEnd = Math.max(0, Math.min(1, 1 - left / view));
    var line = view * (0.2 + 0.8 * nearEnd);

    var active = pairs[0];
    pairs.forEach(function (p) {
      if (p.heading.getBoundingClientRect().top <= line) active = p;
    });
    if (clicked) active = clicked;

    if (active !== current) {
      if (current) {
        current.link.classList.remove("is-active");
        current.link.removeAttribute("aria-current");
      }
      active.link.classList.add("is-active");
      active.link.setAttribute("aria-current", "location");
      current = active;
    }
    // Links' offsets are measured from .toc, the marker's containing block.
    marker.style.transform = "translateY(" + active.link.offsetTop + "px)";
    marker.style.height = active.link.offsetHeight + "px";
  }

  var queued = false;
  window.addEventListener("scroll", function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  window.addEventListener("resize", update);

  // Near the end of a short page, a clicked heading may never reach the
  // trigger line, so honour the click instead.
  pairs.forEach(function (p) {
    p.link.addEventListener("click", function () { clicked = p; update(); });
  });
  ["wheel", "touchstart", "keydown"].forEach(function (type) {
    window.addEventListener(type, function () { clicked = null; }, { passive: true });
  });

  update();
  // Turn on the slide only after the first placement, so it doesn't fly in.
  requestAnimationFrame(function () { toc.classList.add("is-ready"); });
});
