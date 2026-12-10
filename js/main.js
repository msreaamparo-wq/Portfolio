/* Portfolio boot and desktop hover interactions. */
(function () {
  "use strict";

  var R = window.REA;
  var html = document.documentElement;

  function bindHoverEffects() {
    var finePointer = window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!finePointer) return;

    document.querySelectorAll(".panel").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        var rotateY = (x - 0.5) * 5;
        var rotateX = (0.5 - y) * 4;

        card.style.setProperty("--mx", (x * 100) + "%");
        card.style.setProperty("--my", (y * 100) + "%");
        card.style.transform =
          "perspective(1000px) rotateX(" + rotateX.toFixed(2) +
          "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-5px)";
      }, { passive: true });

      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });

    document.querySelectorAll(".panel-media").forEach(function (media) {
      media.addEventListener("pointermove", function (event) {
        var rect = media.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width) * 100;
        var y = ((event.clientY - rect.top) / rect.height) * 100;
        media.style.setProperty("--sx", x + "%");
        media.style.setProperty("--sy", y + "%");
      }, { passive: true });
    });
  }

  function boot() {
    var portrait = document.querySelector(".portrait img");

    if (portrait) {
      function useFallback() {
        if (portrait.getAttribute("src") !== "assets/chelsea-placeholder.svg") {
          portrait.src = "assets/chelsea-placeholder.svg";
        }
      }
      portrait.addEventListener("error", useFallback);
      if (portrait.complete && !portrait.naturalWidth) useFallback();
    }

    html.classList.remove("intro-on", "journeying");
    html.classList.add("no-intro");

    R.portfolio.init();
    R.portfolio.reveal({ instant: true });
    bindHoverEffects();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
