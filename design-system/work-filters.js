/* ==========================================================================
   All works filters (works.html; Anamitra, 2026-11-29)
   One row of filters over the works, in three groups: market, platform and
   focus. Each filter is one of the card tags, so a project shows under every
   tag it carries. One filter at a time; "All" shows everything. The choice
   is kept in the address (works.html?filter=ai), so a filtered view can be
   shared, and the phone list is renumbered to match.

   The projects' tags are read from the desktop cards (.ds-card-tags); the
   phone list's items are matched to them by the page they link to. A filter
   no project carries is left out. Without this script the page shows every
   work and no filters.
   ========================================================================== */
(() => {
  const FILTERS = [
    [["b2b", "B2B"], ["b2c", "B2C"]],
    [["saas", "SaaS"], ["mobile", "Mobile"]],
    [["ai", "AI"], ["design-system", "Design system"], ["ux-research", "UX research"], ["service-design", "Service design"]],
  ];

  const bar = document.querySelector("[data-work-filters]");
  const status = document.querySelector("[data-work-filters-status]");
  const grid = document.querySelector(".ds-works-grid");
  if (!bar || !grid) return;

  const toKey = (text) => text.trim().toLowerCase().replace(/\s+/g, "-");
  const hrefOf = (el) => el.querySelector('a[href$=".html"]')?.getAttribute("href") || "";

  // Each project's tags, keyed by the page its card links to.
  const cards = [...grid.querySelectorAll(".new-project-card")];
  const tagsByHref = new Map(cards.map((card) => [
    hrefOf(card),
    new Set([...card.querySelectorAll(".ds-card-tags .interaction-tag")].map((tag) => toKey(tag.textContent))),
  ]));
  const items = [...document.querySelectorAll(".ds-works-list .div-block-451")];
  const total = cards.length;
  const countFor = (key) => [...tagsByHref.values()].filter((tags) => tags.has(key)).length;

  const button = (key, label, count) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ds-btn ds-btn--secondary ds-btn--sm";
    b.dataset.filter = key;
    b.setAttribute("aria-pressed", "false");
    b.append(label);
    const n = document.createElement("span");
    n.className = "ds-work-filters__count";
    n.textContent = count;
    b.append(n);
    b.addEventListener("click", () => apply(key, true));
    return b;
  };

  bar.append(button("all", "All", total));
  FILTERS.forEach((group) => {
    const present = group.filter(([key]) => countFor(key) > 0);
    if (!present.length) return;
    const sep = document.createElement("span");
    sep.className = "ds-work-filters__sep";
    sep.setAttribute("aria-hidden", "true");
    bar.append(sep);
    present.forEach(([key, label]) => bar.append(button(key, label, countFor(key))));
  });

  function apply(key, fromClick) {
    if (key !== "all" && !bar.querySelector(`[data-filter="${key}"]`)) key = "all";
    const shows = (el) => key === "all" || (tagsByHref.get(hrefOf(el)) || new Set()).has(key);
    cards.forEach((card) => card.classList.toggle("is-filtered-out", !shows(card)));
    let n = 0;
    items.forEach((item) => {
      const visible = shows(item);
      item.classList.toggle("is-filtered-out", !visible);
      const number = item.querySelector(".heading-55");
      if (visible && number) number.textContent = String(++n);
    });
    bar.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    const shown = cards.filter((card) => !card.classList.contains("is-filtered-out")).length;
    if (status && fromClick) status.textContent = key === "all" ? `Showing all ${total} works` : `Showing ${shown} of ${total} works`;
    if (fromClick) {
      const url = new URL(location.href);
      if (key === "all") url.searchParams.delete("filter");
      else url.searchParams.set("filter", key);
      history.replaceState(null, "", url);
    }
  }

  apply(new URLSearchParams(location.search).get("filter") || "all", false);
  // On phones the row scrolls sideways: bring a filter chosen in the address
  // into view.
  const chosen = bar.querySelector('[aria-pressed="true"]');
  if (chosen && bar.scrollWidth > bar.clientWidth) {
    bar.scrollLeft += chosen.getBoundingClientRect().left - bar.getBoundingClientRect().left - 4;
  }
})();
