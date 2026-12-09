(() => {
  "use strict";

  const filters = document.querySelector("#filters");
  if (filters) {
    const query = filters.querySelector("#query");
    const group = filters.querySelector("#group");
    const status = filters.querySelector("#status");
    const sort = filters.querySelector("#sort");
    const list = document.querySelector("#rows");
    const empty = document.querySelector("#empty");
    const result = document.querySelector("#result-count");
    const totals = document.querySelectorAll("[data-total]");
    const bars = document.querySelectorAll("[data-bar]");
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
    const rows = Array.from(list.rows, row => ({
      element: row,
      index: Number(row.dataset.row),
      name: row.dataset.name,
      group: row.dataset.group,
      status: row.dataset.status,
      date: row.dataset.date,
      search: row.textContent.toLocaleLowerCase(),
    }));

    function update() {
      const search = query.value.trim().toLocaleLowerCase();
      const counts = new Map();
      let shown = 0;
      for (const row of rows) {
        const matches = (!group.value || row.group === group.value)
          && (!status.value || row.status === status.value)
          && (!search || row.search.includes(search));
        row.element.hidden = !matches;
        if (matches) {
          shown += 1;
          counts.set(row.status, (counts.get(row.status) ?? 0) + 1);
        }
      }
      result.textContent = shown === 1 ? "1 record" : shown + " records";
      empty.hidden = shown !== 0;
      for (const total of totals) {
        const statusKey = total.dataset.total;
        total.textContent = statusKey === "all" ? shown : (counts.get(statusKey) ?? 0);
      }
      for (const bar of bars) {
        const count = counts.get(bar.dataset.bar) ?? 0;
        bar.querySelector("strong").textContent = count;
        const meter = bar.querySelector("meter");
        meter.max = shown || 1;
        meter.value = count;
      }
    }

    function orderRows() {
      const ordered = [...rows];
      if (sort.value === "name") {
        ordered.sort((a, b) => collator.compare(a.name, b.name) || a.index - b.index);
      } else if (sort.value === "date") {
        ordered.sort((a, b) => (a.date || "9999-99-99").localeCompare(b.date || "9999-99-99") || a.index - b.index);
      }
      list.append(...ordered.map(row => row.element));
    }

    query.addEventListener("input", update);
    group.addEventListener("change", update);
    status.addEventListener("change", update);
    sort.addEventListener("change", orderRows);
    filters.querySelector("#clear").addEventListener("click", () => {
      for (const input of [query, group, status]) input.value = "";
      sort.value = "input";
      orderRows();
      update();
    });
    // Reconcile controls if the browser restores form values on navigation.
    window.addEventListener("pageshow", () => {
      orderRows();
      update();
    });
    filters.hidden = false;
  }

  const workflow = document.querySelector("#workflow");
  if (workflow) {
    function focusStep() {
      const step = document.getElementById(location.hash.slice(1));
      if (step?.classList.contains("step")) step.focus({ preventScroll: true });
    }

    window.addEventListener("hashchange", focusStep);
    workflow.addEventListener("click", event => {
      const link = event.target.closest("a");
      if (link?.hash === location.hash) focusStep();
    });
  }
})();
