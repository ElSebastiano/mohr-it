(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- Mobile navigation ---------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------------- FAQ: only one open at a time (optional, per group) ---------------- */
  document.querySelectorAll("[data-faq-group]").forEach(function (group) {
    var items = group.querySelectorAll("details");
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (item.open) {
          items.forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      });
    });
  });

  /* ---------------- Hero: interactive but restrained ---------------- */
  var heroVisual = document.querySelector(".hero-visual");
  if (heroVisual && !reduceMotion.matches) {
    var hero = document.querySelector(".hero");
    var flowPath = heroVisual.querySelector(".hero-flowline path");
    var flowDot = heroVisual.querySelector(".hero-flowline circle");
    var sheen = heroVisual.querySelector(".sheen");
    var pathLength = 0;

    if (flowPath) {
      pathLength = flowPath.getTotalLength();
      flowPath.style.strokeDasharray = pathLength;
      flowPath.style.strokeDashoffset = pathLength;
    }

    // Subtle whole-image parallax on mouse movement (desktop/pointer only)
    var targetX = 0, targetY = 0, curX = 0, curY = 0;
    var maxShift = 8; // px, per Hero-Konzept "insgesamt unter 12px"
    var rafId = null;

    function onPointerMove(e) {
      var rect = heroVisual.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - 0.5;
      var relY = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = relX * -2 * maxShift;
      targetY = relY * -2 * maxShift;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      heroVisual.querySelector("img").style.transform =
        "scale(1.04) translate(" + curX.toFixed(2) + "px," + curY.toFixed(2) + "px)";
      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      heroVisual.addEventListener("mousemove", onPointerMove);
      heroVisual.addEventListener("mouseleave", function () {
        targetX = 0; targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });
    }

    // Sheen sweep once, shortly after load
    if (sheen) {
      setTimeout(function () {
        sheen.style.transition = "transform 2.2s cubic-bezier(0.4,0,0.2,1)";
        sheen.style.transform = "translateX(140%)";
      }, 900);
    }

    // Scroll-driven: draw connection line + scale hero on scroll out
    function onScroll() {
      if (!hero) return;
      var rect = hero.getBoundingClientRect();

      // progress 0 while the hero sits fully below the sticky header;
      // reaches 1 once the hero has scrolled by its own height
      var scrolled = Math.max(0, -rect.top);
      var progress = Math.min(scrolled / hero.offsetHeight, 1);
      var lineProgress = Math.min(progress / 0.35, 1);
      if (flowPath && pathLength) {
        flowPath.style.strokeDashoffset = pathLength * (1 - lineProgress);
        if (flowDot) {
          var pt = flowPath.getPointAtLength(pathLength * lineProgress);
          flowDot.setAttribute("cx", pt.x);
          flowDot.setAttribute("cy", pt.y);
          flowDot.style.opacity = lineProgress > 0.02 && lineProgress < 0.995 ? "1" : "0";
        }
      }

      // scale-down as hero leaves viewport (35-100% of scroll distance)
      var outProgress = Math.min(Math.max((progress - 0.35) / 0.65, 0), 1);
      var scale = 1 - outProgress * 0.04;
      var darken = outProgress * 0.12;
      heroVisual.style.transform = "scale(" + scale.toFixed(3) + ")";
      heroVisual.style.filter = "brightness(" + (1 - darken).toFixed(3) + ")";
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Produktfinder (datengetrieben) ---------------- */
  var FINDER_DATA = window.MOHR_PRODUCT_DATA || [];
  var formatSel = document.getElementById("finder-format");
  var taskSel = document.getElementById("finder-task");
  var targetSel = document.getElementById("finder-target");
  var resultBox = document.getElementById("finder-result");

  function renderFinder() {
    if (!resultBox) return;
    var format = formatSel.value;
    var task = taskSel.value;
    var target = targetSel.value;

    var matches = FINDER_DATA.filter(function (p) {
      return (!format || p.formats.indexOf(format) !== -1) &&
             (!task || p.tasks.indexOf(task) !== -1) &&
             (!target || p.targets.indexOf(target) !== -1);
    });

    if (!format && !task && !target) {
      resultBox.innerHTML = '<p class="finder-result-empty">Wähle Dateiformat, Aufgabe und Zielanwendung, um passende Produkte zu sehen.</p>';
      return;
    }
    if (!matches.length) {
      resultBox.innerHTML = '<p class="finder-result-empty">Keine exakte Übereinstimmung gefunden. Bitte <a href="kontakt.html">Kontakt aufnehmen</a> – wir prüfen individuell, was zu Ihrem Fall passt.</p>';
      return;
    }
    resultBox.innerHTML = matches.map(function (p) {
      return '<div class="finder-match">' +
        '<div><strong>' + p.name + '</strong><br><span>' + p.desc + '</span></div>' +
        '<a class="btn btn-secondary" href="' + p.url + '">Details ansehen</a>' +
        "</div>";
    }).join("");
  }

  [formatSel, taskSel, targetSel].forEach(function (sel) {
    if (sel) sel.addEventListener("change", renderFinder);
  });
  if (resultBox) renderFinder();
})();
