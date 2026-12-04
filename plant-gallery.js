(function () {
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var slides = Array.from(gallery.querySelectorAll("[data-gallery-slide]"));
    var dots = Array.from(gallery.querySelectorAll("[data-gallery-dot]"));
    if (slides.length < 2) return;
    var current = 0;
    var timer;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.classList.toggle("is-active", i === current); });
      dots.forEach(function (dot, i) { dot.setAttribute("aria-selected", i === current ? "true" : "false"); });
    }
    function start() { clearInterval(timer); timer = setInterval(function () { show(current + 1); }, Number(gallery.dataset.interval) || 3000); }
    function stop() { clearInterval(timer); }

    gallery.querySelector("[data-gallery-prev]").addEventListener("click", function () { show(current - 1); start(); });
    gallery.querySelector("[data-gallery-next]").addEventListener("click", function () { show(current + 1); start(); });
    dots.forEach(function (dot) { dot.addEventListener("click", function () { show(Number(dot.dataset.galleryDot)); start(); }); });
    gallery.addEventListener("mouseenter", stop);
    gallery.addEventListener("mouseleave", start);
    gallery.addEventListener("focusin", stop);
    gallery.addEventListener("focusout", start);
    if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  });
})();
