/* Koko Bakehouse: behaviour */
(function () {
  "use strict";

  /* ---------- WhatsApp ordering ---------- */
  var PHONE_LOCAL = "0800 000 0000";      // placeholder: replace with the real number
  var COUNTRY_CODE = "234";               // Nigeria
  var MESSAGE = "Hello Koko Bakehouse, I would like to place an order for weekend delivery.";

  // "0800 000 0000" -> "2348000000000" (strip spaces, drop leading 0, add country code)
  function toInternational(local, code) {
    var digits = local.replace(/\D/g, "");
    if (digits.indexOf(code) === 0) return digits;
    return code + digits.replace(/^0+/, "");
  }

  var waUrl = "https://wa.me/" + toInternational(PHONE_LOCAL, COUNTRY_CODE) +
              "?text=" + encodeURIComponent(MESSAGE);

  document.querySelectorAll("[data-order]").forEach(function (link) {
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  /* ---------- Mobile navigation ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");

  function setNav(open) {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  burger.addEventListener("click", function () {
    setNav(burger.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", function () { setNav(false); });

  /* ---------- Image fallback: a broken photo never leaves a blank hole ---------- */
  document.querySelectorAll(".img-box img").forEach(function (img) {
    function fail() { img.parentElement.classList.add("failed"); }
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
