// The Before / After switch in the case studies (.cs-switch; an image line
// whose titles all start with "Toggle:", see build-case-studies.mjs). The
// .cs-switch is the figure, or the section when the buttons sit beside its
// heading. Each
// button shows its own picture and fades the others out in place. Without
// this script the page shows the picture the switch opens on.
(function () {
  document.querySelectorAll(".cs-switch").forEach(function (figure) {
    var tabs = figure.querySelectorAll(".cs-switch-tab");
    var views = figure.querySelectorAll(".cs-switch-views img");
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (other, j) { other.setAttribute("aria-pressed", String(i === j)); });
        views.forEach(function (view, j) { view.classList.toggle("is-off", i !== j); });
      });
    });
  });
})();
