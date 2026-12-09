(function () {
  'use strict';

  const C = DashboardCore,
    $ = id => document.getElementById(id),
    e = C.element;
  function start() {
    try {
      const config = JSON.parse($('dashboard-config').textContent),
        info = JSON.parse($('dashboard-build-info').textContent),
        design = config.design,
        layout = info.layout;
      const columns = new Map(config.columns.map(col => [col.key, col])),
        state = {
          query: '',
          filters: new Map(),
          category: '*',
          attention: false,
          page: 0,
          sort: null,
          direction: 1
        };
      const size = config.pageSize ?? 20,
        metrics = config.metrics ?? [{
          label: 'Matching records',
          operation: 'count'
        }];
      let matching = [],
        previousFocus = null,
        selection = null;
      document.documentElement.dataset.layout = layout;
      document.title = config.title;
      $('title').textContent = config.title;
      $('subtitle').textContent = config.subtitle ?? '';
      $('brand').textContent = config.appearance?.brandLabel ?? 'Data workspace';
      $('sample').hidden = !config.sampleData;
      $('source-label').textContent = config.source.label;
      $('source-date').textContent = config.source.asOf ? 'As of ' + config.source.asOf : 'As-of date not supplied';
      $('source-notes').textContent = config.source.notes ?? '';
      $('build-label').textContent = 'HTML Dashboard Builder 3.0 · ' + layout + ' · Browser local';
      if ($('snapshot-note')) {
        const note = design.snapshotNote ?? '';
        $('snapshot-note').hidden = !note;
        $('snapshot-copy').textContent = note;
      }
      const input = e('input');
      input.id = 'search';
      input.name = 'search';
      input.type = 'search';
      input.placeholder = layout === 'navigator' ? 'Search names, services, or locations…' : 'Search the supplied records…';
      const search = e('div', 'control search'),
        label = e('label', '', 'Search');
      label.htmlFor = input.id;
      search.append(label, input);
      $('controls').append(search);
      input.addEventListener('input', () => {
        state.query = input.value;
        state.page = 0;
        render();
      });
      const filterControls = [];
      for (const [index, filter] of (config.filters ?? []).entries()) {
        const container = e('div', 'control'),
          label = e('label', '', filter.label),
          select = e('select');
        select.id = 'filter-' + index;
        select.name = filter.key;
        label.htmlFor = select.id;
        const values = [...new Map(config.rows.map(row => {
          const value = C.rawValue(row, filter.key);
          return [JSON.stringify(value), value];
        })).values()].sort((a, b) => C.collator.compare(C.displayText(a), C.displayText(b)));
        const all = e('option', '', 'All values');
        all.value = '*';
        select.append(all);
        values.forEach((value, i) => {
          const option = e('option', '', C.displayText(value));
          option.value = String(i);
          select.append(option);
        });
        select.addEventListener('change', () => {
          if (select.value === '*') state.filters.delete(filter.key);else state.filters.set(filter.key, values[Number(select.value)]);
          state.page = 0;
          render();
        });
        container.append(label, select);
        $('controls').append(container);
        filterControls.push(select);
      }
      const reset = e('button', '', 'Reset view');
      reset.id = 'reset';
      reset.type = 'button';
      reset.addEventListener('click', () => {
        state.query = '';
        state.filters.clear();
        state.category = '*';
        state.attention = false;
        state.sort = null;
        state.direction = 1;
        state.page = 0;
        input.value = '';
        filterControls.forEach(control => control.value = '*');
        render();
      });
      $('controls').append(reset);
      const dialog = $('details-dialog');
      $('close-details').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => previousFocus?.focus());
      dialog.addEventListener('keydown', event => {
        if (event.key === 'Tab') {
          event.preventDefault();
          $('close-details').focus();
        }
      });
      function details(row, trigger) {
        previousFocus = trigger;
        $('details-title').textContent = C.displayText(C.rawValue(row, design.titleKey ?? config.detailsTitleKey ?? config.columns[0].key));
        fillFields($('details-fields'), row);
        dialog.showModal();
        $('close-details').focus();
      }
      function fillFields(host, row) {
        host.replaceChildren();
        for (const col of config.columns) {
          const pair = e('div');
          pair.append(e('dt', '', col.label), e('dd', '', C.format(C.rawValue(row, col.key), col)));
          host.append(pair);
        }
      }
      function metricValue(metric, rows) {
        const calculated = C.aggregate(rows, metric.operation, metric.key),
          col = metric.operation === 'count' ? {
            type: 'number',
            decimals: 0
          } : columns.get(metric.key);
        return {
          ...calculated,
          formatted: C.format(calculated.value, col, metric.decimals)
        };
      }
      function metricNote(metric, value) {
        return metric.operation === 'count' ? 'Records in the current view' : value.count ? "".concat(metric.operation === 'average' ? 'Mean' : 'Sum', " of ").concat(value.count, " reported values") : 'No numeric observations';
      }
      function renderMetrics(rows) {
        const host = $('metrics');
        host.replaceChildren();
        for (const [index, metric] of metrics.entries()) {
          const value = metricValue(metric, rows);
          if (layout === 'brief' && index === (design.primaryMetric ?? 0)) {
            $('hero-label').textContent = metric.label;
            $('hero-value').textContent = value.formatted;
            $('hero-note').textContent = metricNote(metric, value);
            continue;
          }
          const node = e('article', 'metric');
          node.append(e('h2', '', metric.label), e('p', 'metric-value', value.formatted), e('p', 'metric-note', metricNote(metric, value)));
          host.append(node);
        }
        host.hidden = !host.children.length;
      }
      function renderBars(rows) {
        if (!$('chart')) return;
        $('chart').hidden = !config.chart;
        if (!config.chart) return;
        const spec = config.chart,
          groups = C.chartGroups(rows, spec),
          shown = groups.slice(0, 12),
          values = shown.map(group => group.value).filter(C.isNumber),
          lo = Math.min(0, ...values),
          hi = Math.max(0, ...values),
          span = hi - lo || 1,
          zero = -lo / span * 100;
        $('chart-title').textContent = spec.title;
        $('chart-bars').replaceChildren();
        for (const group of shown) {
          const row = e('div', 'chart-row'),
            track = e('div', 'bar-track'),
            axis = e('span', 'zero-axis');
          track.setAttribute('aria-hidden', 'true');
          axis.style.left = zero + '%';
          track.append(axis);
          if (group.value !== null) {
            const bar = e('span', group.value < 0 ? 'bar negative' : 'bar');
            bar.style.left = Math.min(zero, (group.value - lo) / span * 100) + '%';
            bar.style.width = Math.abs(group.value) / span * 100 + '%';
            track.append(bar);
          }
          row.append(e('span', 'bar-label', group.label), track, e('span', 'bar-value', C.format(group.value, spec.operation === 'count' ? {
            type: 'number'
          } : columns.get(spec.key))));
          $('chart-bars').append(row);
        }
        if (!shown.length) $('chart-bars').append(e('p', 'small', 'No matching records to chart.'));
        $('chart-note').textContent = "".concat(spec.operation === 'count' ? 'Record counts' : 'Sum of reported numeric values', ". ").concat(groups.length > 12 ? "Showing the 12 largest magnitudes of ".concat(groups.length, " groups.") : 'All matching groups shown.', " Missing observations are excluded; zero remains zero.");
      }
      const head = $('table-head');
      for (const col of config.columns) {
        const th = e('th'),
          button = e('button', '', col.label + ' ↕');
        th.scope = 'col';
        th.dataset.key = col.key;
        th.setAttribute('aria-sort', 'none');
        button.type = 'button';
        button.setAttribute('aria-label', 'Sort by ' + col.label);
        button.addEventListener('click', () => {
          state.direction = state.sort === col.key ? -state.direction : 1;
          state.sort = col.key;
          state.page = 0;
          render();
        });
        th.append(button);
        head.append(th);
      }
      const th = e('th', '', 'Details');
      th.scope = 'col';
      head.append(th);
      function renderTable(pageRows) {
        $('table-body').replaceChildren();
        for (const entry of pageRows) {
          const row = e('tr');
          for (const col of config.columns) row.append(e('td', ['number', 'currency', 'percent'].includes(col.type) ? 'numeric' : '', C.format(C.rawValue(entry.row, col.key), col)));
          const cell = e('td'),
            button = e('button', 'details-link', 'Inspect');
          button.type = 'button';
          button.setAttribute('aria-label', 'Inspect ' + C.displayText(C.rawValue(entry.row, design.titleKey ?? config.detailsTitleKey ?? config.columns[0].key)));
          button.addEventListener('click', () => details(entry.row, button));
          cell.append(button);
          row.append(cell);
          $('table-body').append(row);
        }
        for (const th of head.querySelectorAll('[data-key]')) th.setAttribute('aria-sort', state.sort === th.dataset.key ? state.direction === 1 ? 'ascending' : 'descending' : 'none');
      }
      const categories = layout === 'navigator' ? [...new Map(config.rows.map(row => {
        const value = C.rawValue(row, design.categoryKey);
        return [JSON.stringify(value), value];
      })).values()].sort((a, b) => C.collator.compare(C.displayText(a), C.displayText(b))) : [];
      if (layout === 'navigator') {
        for (const [index, value] of ['*', ...categories].entries()) {
          const button = e('button', '', index === 0 ? 'All resources' : C.displayText(value));
          button.type = 'button';
          button.dataset.category = String(index - 1);
          button.setAttribute('aria-pressed', String(index === 0));
          button.addEventListener('click', () => {
            state.category = index === 0 ? '*' : JSON.stringify(value);
            state.page = 0;
            render();
          });
          $('categories').append(button);
        }
      }
      function selectResource(entry, trigger) {
        selection = entry.index;
        $('inspection-title').textContent = C.displayText(C.rawValue(entry.row, design.titleKey));
        fillFields($('inspection-fields'), entry.row);
        $('inspection').hidden = false;
        for (const card of $('resource-cards').children) card.dataset.selected = String(Number(card.dataset.index) === selection);
        if (trigger && matchMedia('(max-width:650px)').matches) {
          $('inspection').scrollIntoView({
            block: 'start',
            behavior: 'auto'
          });
          $('inspection-title').focus();
        }
      }
      function renderResources(pageRows) {
        const host = $('resource-cards');
        host.replaceChildren();
        for (const entry of pageRows) {
          const row = entry.row,
            card = e('article', 'resource-card');
          card.dataset.index = String(entry.index);
          card.dataset.selected = String(selection === entry.index);
          const type = e('p', 'resource-type', C.displayText(C.rawValue(row, design.categoryKey)));
          const icon = $('resource-icon').content.cloneNode(true);
          type.prepend(icon);
          card.append(type, e('h3', '', C.displayText(C.rawValue(row, design.titleKey))), e('p', 'resource-summary', C.displayText(C.rawValue(row, design.summaryKey))));
          for (const key of design.metaKeys ?? []) card.append(e('p', 'resource-meta', columns.get(key).label + ': ' + C.format(C.rawValue(row, key), columns.get(key))));
          const button = e('button', '', 'Inspect resource');
          button.type = 'button';
          button.setAttribute('aria-label', 'Inspect resource ' + C.displayText(C.rawValue(row, design.titleKey)));
          button.addEventListener('click', () => selectResource(entry, button));
          card.append(button);
          host.append(card);
        }
        $('resource-total').textContent = String(matching.length);
        const selected = matching.find(entry => entry.index === selection) ?? pageRows[0];
        if (selected) selectResource(selected);else $('inspection').hidden = true;
        [...$('categories').children].forEach((button, index) => button.setAttribute('aria-pressed', String(index === 0 ? state.category === '*' : state.category === JSON.stringify(categories[index - 1]))));
      }
      if (layout === 'operations') $('attention-switch').addEventListener('click', () => {
        state.attention = !state.attention;
        state.page = 0;
        render();
      });
      function attention(row) {
        return (design.attentionValues ?? []).includes(C.rawValue(row, design.statusKey));
      }
      function renderBoard(pageRows, allFiltered) {
        const host = $('board');
        host.replaceChildren();
        const states = [...new Map(config.rows.map(row => {
          const value = C.rawValue(row, design.statusKey);
          return [JSON.stringify(value), value];
        })).values()];
        for (const status of states) {
          const lane = e('section', 'lane'),
            heading = e('div', 'lane-heading'),
            rows = matching.filter(entry => C.same(C.rawValue(entry.row, design.statusKey), status));
          lane.dataset.attention = String((design.attentionValues ?? []).includes(status));
          heading.append(e('h3', '', C.displayText(status)), e('span', 'lane-count', String(rows.length)));
          lane.append(heading);
          let count = 0;
          for (const entry of pageRows.filter(entry => C.same(C.rawValue(entry.row, design.statusKey), status))) {
            count++;
            const item = e('article', 'work-item');
            item.append(e('h3', '', C.displayText(C.rawValue(entry.row, design.titleKey))));
            for (const key of design.metaKeys ?? []) item.append(e('p', '', columns.get(key).label + ': ' + C.format(C.rawValue(entry.row, key), columns.get(key))));
            const button = e('button', 'details-link', 'Read details');
            button.type = 'button';
            button.setAttribute('aria-label', 'Read details for ' + C.displayText(C.rawValue(entry.row, design.titleKey)));
            button.addEventListener('click', () => details(entry.row, button));
            item.append(button);
            lane.append(item);
          }
          if (!count) lane.append(e('p', 'lane-empty', rows.length ? 'Matching items are on another page.' : 'No matching items.'));
          host.append(lane);
        }
        $('attention-count').textContent = String(allFiltered.filter(entry => attention(entry.row)).length);
        $('attention-switch').setAttribute('aria-pressed', String(state.attention));
        $('attention-note').textContent = (design.attentionValues ?? []).length ? 'Needs attention means: ' + design.attentionValues.join(', ') + '. This is a read-only snapshot; no tasks are updated.' : 'No attention statuses configured. This is a read-only snapshot.';
      }
      function render() {
        let selected = C.selectRows(config.rows, config.columns, state.query, state.filters);
        const beforeAttention = selected;
        if (layout === 'navigator' && state.category !== '*') selected = selected.filter(entry => JSON.stringify(C.rawValue(entry.row, design.categoryKey)) === state.category);
        if (layout === 'operations' && state.attention) selected = selected.filter(entry => attention(entry.row));
        if (state.sort) selected.sort((a, b) => {
          const av = C.rawValue(a.row, state.sort),
            bv = C.rawValue(b.row, state.sort);
          if (av === null && bv !== null) return 1;
          if (bv === null && av !== null) return -1;
          return (C.isNumber(av) && C.isNumber(bv) ? av - bv : C.collator.compare(C.displayText(av), C.displayText(bv))) * state.direction || a.index - b.index;
        });
        matching = selected;
        const pages = Math.max(1, Math.ceil(selected.length / size));
        state.page = Math.min(state.page, pages - 1);
        const pageRows = selected.slice(state.page * size, (state.page + 1) * size),
          rows = selected.map(entry => entry.row);
        $('results-live').textContent = "".concat(rows.length, " of ").concat(config.rows.length, " records match. Measures use all matching records before pagination.");
        renderMetrics(rows);
        renderBars(rows);
        renderTable(pageRows);
        if (layout === 'navigator') renderResources(pageRows);
        if (layout === 'operations') renderBoard(pageRows, beforeAttention);
        $('empty').hidden = !!rows.length;
        $('page-status').textContent = rows.length ? "Showing ".concat(state.page * size + 1, "–").concat(state.page * size + pageRows.length, " of ").concat(rows.length, "") : 'No matching records';
        $('previous').disabled = state.page === 0;
        $('next').disabled = state.page >= pages - 1;
        $('export').disabled = !rows.length;
      }
      $('previous').addEventListener('click', () => {
        state.page--;
        render();
      });
      $('next').addEventListener('click', () => {
        state.page++;
        render();
      });
      $('export').hidden = !config.allowExport;
      $('export').addEventListener('click', () => {
        const blob = new Blob(['\uFEFF' + C.csvText(matching.map(entry => entry.row), config.columns)], {
            type: 'text/csv;charset=utf-8'
          }),
          url = URL.createObjectURL(blob),
          a = e('a');
        a.href = url;
        a.download = 'filtered-records.csv';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
      const defs = $('definitions-list');
      for (const item of config.definitions ?? []) defs.append(e('dt', '', item.term), e('dd', '', item.description));
      $('definitions').hidden = !defs.children.length;
      function printRecords() {
        const host = $('print-records');
        host.replaceChildren();
        host.append(e('h2', '', "All ".concat(matching.length, " matching records")), e('p', 'small', config.source.label + ' · ' + (config.source.asOf ?? 'As-of date not supplied') + (config.sampleData ? ' · Fictional sample data' : '')));
        const table = e('table'),
          head = e('thead'),
          tr = e('tr'),
          body = e('tbody');
        for (const col of config.columns) {
          const th = e('th', '', col.label);
          th.scope = 'col';
          tr.append(th);
        }
        head.append(tr);
        for (const entry of matching) {
          const row = e('tr');
          for (const col of config.columns) row.append(e('td', '', C.format(C.rawValue(entry.row, col.key), col)));
          body.append(row);
        }
        table.append(head, body);
        host.append(table);
      }
      addEventListener('beforeprint', printRecords);
      addEventListener('afterprint', () => $('print-records').replaceChildren());
      $('print').addEventListener('click', () => {
        printRecords();
        window.print();
      });
      globalThis.DesignedApp = {
        config,
        info,
        state,
        getRows: () => matching.map(entry => entry.row)
      };
      render();
      $('startup').hidden = true;
      $('app').hidden = false;
      document.documentElement.dataset.dashboardReady = 'true';
    } catch (error) {
      $('startup').hidden = false;
      $('startup').textContent = 'Dashboard could not start: ' + error.message;
      console.error(error);
    }
  }
  globalThis.DesignedDashboard = {
    start
  };
})();
