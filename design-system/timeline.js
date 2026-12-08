// A case study's timeline in phases (.cs-timeline, build-case-studies.mjs):
// where the box is too narrow for one phase's date and status on one line,
// that status drops under its date, and then every phase's does
// (.is-stacked, Anamitra, 2026-12-07), so "V1 SHIPPED" and "V2 LIVE" line up
// instead of one sitting under its date and the other beside it. Checked
// again whenever the box changes width. Without this script each phase wraps
// on its own.
(function () {
  function wrapped(when) {
    var date = when.querySelector(".cs-timeline-date");
    var status = when.querySelector(".cs-timeline-status");
    if (!date || !status) return false;
    var d = date.getBoundingClientRect();
    return status.getBoundingClientRect().top > d.top + d.height / 2;
  }
  function check(timeline) {
    timeline.classList.remove("is-stacked");
    var stacked = Array.prototype.some.call(timeline.querySelectorAll(".cs-timeline-when"), wrapped);
    timeline.classList.toggle("is-stacked", stacked);
  }
  document.querySelectorAll(".cs-timeline").forEach(function (timeline) {
    var box = timeline.parentElement;
    var width = -1;
    function onResize() {
      var w = box.getBoundingClientRect().width;
      if (w === width) return;
      width = w;
      check(timeline);
    }
    if (window.ResizeObserver) new ResizeObserver(onResize).observe(box);
    else window.addEventListener("resize", onResize);
    onResize();
    // The date's font arrives after first paint; measure again once it has.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { check(timeline); });
  });
})();
