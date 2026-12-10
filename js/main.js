/* Portfolio boot. Visual feedback lives in CSS so the page stays responsive and calm. */
(function () {
  "use strict";

  var R = window.REA;
  var html = document.documentElement;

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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
