// The round button switches the page between the monospace and the serif typeface.
// The choice stays in the browser, so the next page opens in the same typeface.
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var saved = null;
  try { saved = window.localStorage.getItem("typeface"); } catch (e) { /* storage is off */ }
  if (saved === "serif") { root.classList.add("serif"); }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".face");
    if (!button) { return; }

    function describe() {
      var serif = root.classList.contains("serif");
      button.setAttribute("aria-pressed", serif ? "true" : "false");
      button.title = serif ? "Switch to the monospace typeface" : "Switch to the serif typeface";
    }

    describe();
    button.addEventListener("click", function () {
      var serif = root.classList.toggle("serif");
      try { window.localStorage.setItem("typeface", serif ? "serif" : "mono"); } catch (e) { /* storage is off */ }
      describe();
    });
  });
})();
