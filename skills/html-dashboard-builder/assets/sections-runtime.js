(function () {
  'use strict';

  const C = DashboardCore,
    e = C.element,
    $ = id => document.getElementById(id),
    SVG = 'http://www.w3.org/2000/svg';
  function start() {
    try {
      const config = JSON.parse($('dashboard-config').textContent),
        info = JSON.parse($('dashboard-build-info').textContent),
        presentation = config.presentation ?? {};
      const state = {
          filters: new Map()
        },
        updates = [],
        tables = [],
        tabGroups = [];
      document.title = config.title;
      document.documentElement.dataset.palette = presentation.palette ?? 'electric';
      document.documentElement.dataset.reportWidth = presentation.width ?? 'wide';
      document.documentElement.dataset.navigation = presentation.navigation ?? 'sticky';
      $('title').textContent = config.title;
      $('subtitle').textContent = config.subtitle ?? '';
      $('brand').textContent = presentation.brandLabel ?? 'Data story';
      $('sample').hidden = !config.sampleData;
      const datasets = config.datasets ?? {};
      function rowsFor(name) {
        const filters = (config.filters ?? []).filter(filter => filter.dataset === name && state.filters.has(filter.id));
        return datasets[name].rows.filter(row => filters.every(filter => C.same(C.rawValue(row, filter.key), state.filters.get(filter.id))));
      }
      function columnMap(name) {
        return new Map(datasets[name].columns.map(col => [col.key, col]));
      }
      function redraw() {
        for (const table of tables) table.state.page = 0;
        updates.forEach(update => update());
        $('filter-status').textContent = (config.filters ?? []).length ? "".concat(state.filters.size, " active dataset filters. Narrative text describes its stated source snapshot; dataset filters update bound measures, charts and tables.") : '';
      }
      for (const filter of config.filters ?? []) {
        const container = e('div', 'report-control'),
          label = e('label', '', filter.label),
          select = e('select');
        select.id = 'filter-' + filter.id;
        select.name = filter.id;
        label.htmlFor = select.id;
        const values = [...new Map(datasets[filter.dataset].rows.map(row => {
          const value = C.rawValue(row, filter.key);
          return [JSON.stringify(value), value];
        })).values()].sort((a, b) => C.collator.compare(C.displayText(a), C.displayText(b)));
        const all = e('option', '', 'All values');
        all.value = '*';
        select.append(all);
        values.forEach((value, index) => {
          const option = e('option', '', C.displayText(value));
          option.value = String(index);
          select.append(option);
        });
        select.addEventListener('change', () => {
          if (select.value === '*') state.filters.delete(filter.id);else state.filters.set(filter.id, values[Number(select.value)]);
          redraw();
        });
        container.append(label, select);
        $('filter-controls').append(container);
      }
      if ((config.filters ?? []).length) {
        const reset = e('button', 'quiet', 'Reset dataset filters');
        reset.type = 'button';
        reset.id = 'reset-filters';
        reset.addEventListener('click', () => {
          state.filters.clear();
          for (const select of $('filter-controls').querySelectorAll('select')) select.value = '*';
          redraw();
        });
        $('filter-controls').append(reset);
      } else $('filter-area').hidden = true;
      function paragraph(parent, text, className = '') {
        parent.append(e('p', className, text));
      }
      function tableElement(columns, rows) {
        const table = e('table', 'value-table'),
          head = e('thead'),
          tr = e('tr'),
          body = e('tbody');
        for (const col of columns) {
          const th = e('th', '', col.label);
          th.scope = 'col';
          tr.append(th);
        }
        head.append(tr);
        for (const row of rows) {
          const tr = e('tr');
          for (const col of columns) tr.append(e('td', ['number', 'percent', 'currency'].includes(col.type) ? 'numeric' : '', C.format(C.rawValue(row, col.key), col)));
          body.append(tr);
        }
        table.append(head, body);
        return table;
      }
      function metric(item, rows, columns) {
        const result = C.aggregate(rows, item.operation, item.key),
          col = item.operation === 'count' ? {
            type: 'number',
            decimals: 0
          } : columns.get(item.key);
        return {
          ...result,
          formatted: C.format(result.value, col, item.decimals)
        };
      }
      function metricsSection(section, host) {
        const grid = e('div', 'metric-grid');
        host.append(grid);
        updates.push(() => {
          grid.replaceChildren();
          const rows = rowsFor(section.dataset),
            columns = columnMap(section.dataset);
          for (const item of section.items) {
            const value = metric(item, rows, columns),
              article = e('article', 'report-metric');
            article.append(e('h3', '', item.label), e('p', 'metric-value', value.formatted), e('p', 'metric-note', item.operation === 'count' ? 'Matching records' : value.count ? "".concat(item.operation === 'average' ? 'Mean' : 'Sum', " of ").concat(value.count, " numeric observations") : 'No numeric observations'));
            grid.append(article);
          }
        });
      }
      function chartData(rows, section) {
        const groups = new Map();
        let excluded = 0;
        for (const row of rows) {
          const raw = C.rawValue(row, section.groupBy);
          if (section.chartType === 'line' && raw === null) {
            excluded++;
            continue;
          }
          const key = JSON.stringify(raw);
          if (!groups.has(key)) groups.set(key, {
            raw,
            rows: []
          });
          groups.get(key).rows.push(row);
        }
        const result = [...groups.values()].map(group => ({
          label: C.displayText(group.raw),
          ...C.aggregate(group.rows, section.operation, section.key),
          records: group.rows.length
        })).sort((a, b) => C.collator.compare(a.label, b.label));
        return {
          groups: result,
          excluded
        };
      }
      function svgElement(tag, attrs = {}, text) {
        const node = document.createElementNS(SVG, tag);
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text;
        return node;
      }
      function chartSection(section, host) {
        const visual = e('div', 'chart-visual'),
          note = e('p', 'chart-note'),
          exact = e('details', 'exact-values'),
          summary = e('summary', '', 'Exact chart values'),
          scroll = e('div', 'table-scroll');
        scroll.tabIndex = 0;
        scroll.setAttribute('aria-label', section.title + ' exact values');
        exact.append(summary, scroll);
        host.append(visual, note, exact);
        updates.push(() => {
          visual.replaceChildren();
          scroll.replaceChildren();
          const rows = rowsFor(section.dataset),
            {
              groups,
              excluded
            } = chartData(rows, section),
            columns = columnMap(section.dataset),
            valueColumn = section.operation === 'count' ? {
              key: 'value',
              label: section.unit,
              type: 'number',
              decimals: 0
            } : {
              ...columns.get(section.key),
              key: 'value',
              label: section.unit
            };
          let shown = groups;
          if (section.maxGroups && groups.length > section.maxGroups) shown = section.chartType === 'line' ? groups.slice(-section.maxGroups) : [...groups].sort((a, b) => Math.abs(b.value ?? 0) - Math.abs(a.value ?? 0)).slice(0, section.maxGroups);
          if (!shown.length) paragraph(visual, 'No matching observations to chart.', 'empty');else if (!shown.some(group => C.isNumber(group.value))) paragraph(visual, 'Matching records contain no reported numeric observations for this chart.', 'empty');else if (section.chartType === 'line') {
            const numeric = shown.map(group => group.value).filter(C.isNumber),
              min = Math.min(0, ...numeric),
              max = Math.max(0, ...numeric),
              span = max - min || 1,
              W = 960,
              H = 340,
              left = 85,
              right = 30,
              top = 24,
              bottom = 65,
              pw = W - left - right,
              ph = H - top - bottom;
            const svg = svgElement('svg', {
              viewBox: "0 0 ".concat(W, " ").concat(H, ""),
              role: 'img',
              'aria-label': section.title + '. ' + section.unit + '. Exact values are available below.',
              class: 'line-chart'
            });
            for (let tick = 0; tick <= 4; tick++) {
              const value = min + span * tick / 4,
                y = top + ph - ph * tick / 4;
              svg.append(svgElement('line', {
                x1: left,
                x2: W - right,
                y1: y,
                y2: y,
                class: 'grid-line'
              }), svgElement('text', {
                x: left - 12,
                y: y + 4,
                'text-anchor': 'end',
                class: 'axis-label'
              }, C.format(value, valueColumn, valueColumn.type === 'number' ? Math.max(valueColumn.decimals ?? 0, span < 4 ? 2 : 0) : undefined)));
            }
            const x = index => left + (shown.length === 1 ? pw / 2 : index / (shown.length - 1) * pw),
              y = value => top + ph - (value - min) / span * ph;
            let path = '',
              open = false;
            shown.forEach((group, index) => {
              if (group.value === null) {
                open = false;
                return;
              }
              path += (open ? 'L' : 'M') + x(index) + ' ' + y(group.value) + ' ';
              open = true;
            });
            svg.append(svgElement('path', {
              d: path,
              class: 'data-line'
            }));
            shown.forEach((group, index) => {
              if (group.value !== null) {
                const circle = svgElement('circle', {
                  cx: x(index),
                  cy: y(group.value),
                  r: 4,
                  class: 'data-point'
                });
                circle.append(svgElement('title', {}, group.label + ': ' + C.format(group.value, valueColumn)));
                svg.append(circle);
              }
              if (index % Math.max(1, Math.ceil(shown.length / 6)) === 0 || index === shown.length - 1) svg.append(svgElement('text', {
                x: x(index),
                y: H - 25,
                'text-anchor': 'middle',
                class: 'axis-label'
              }, group.label));
            });
            visual.append(svg);
          } else {
            const values = shown.map(group => group.value).filter(C.isNumber),
              min = Math.min(0, ...values),
              max = Math.max(0, ...values),
              span = max - min || 1,
              zero = -min / span * 100,
              bars = e('div', 'chart-bars');
            for (const group of shown) {
              const row = e('div', 'bar-row'),
                track = e('div', 'bar-track'),
                axis = e('span', 'zero-axis');
              track.setAttribute('aria-hidden', 'true');
              axis.style.left = zero + '%';
              track.append(axis);
              if (group.value !== null) {
                const bar = e('span', group.value < 0 ? 'bar negative' : 'bar');
                bar.style.left = Math.min(zero, (group.value - min) / span * 100) + '%';
                bar.style.width = Math.abs(group.value) / span * 100 + '%';
                track.append(bar);
              }
              row.append(e('span', 'bar-label', group.label), track, e('strong', 'bar-value', C.format(group.value, valueColumn)));
              bars.append(row);
            }
            visual.append(bars);
          }
          const chartColumns = [{
            key: 'label',
            label: columns.get(section.groupBy).label
          }, valueColumn, {
            key: 'records',
            label: 'Records',
            type: 'number'
          }, {
            key: 'count',
            label: section.operation === 'count' ? 'Counted records' : 'Numeric observations',
            type: 'number'
          }];
          scroll.append(tableElement(chartColumns, groups));
          note.textContent = "".concat(section.operation === 'count' ? 'Record counts' : section.operation === 'average' ? 'Unweighted mean of nonmissing numeric observations' : 'Sum of nonmissing numeric observations', ". ").concat(section.maxGroups && groups.length > shown.length ? "Showing ".concat(shown.length, " of ").concat(groups.length, " groups; the exact table contains all observed groups. ") : 'All observed groups shown. ', "").concat(excluded ? "".concat(excluded, " records with missing dates excluded. ") : '', "").concat(section.chartType === 'line' ? 'Dates are chronologically ordered categories; spacing is not elapsed time. ' : '', "Missing values are not filled with zero. ").concat(rows.length, " matching source records.");
        });
      }
      function tableSection(section, host) {
        const columns = section.columns ? section.columns.map(key => columnMap(section.dataset).get(key)) : datasets[section.dataset].columns,
          state = {
            query: '',
            page: 0,
            sort: null,
            direction: 1,
            all: false
          };
        const controls = e('div', 'table-controls'),
          label = e('label', '', 'Search this table'),
          input = e('input');
        input.type = 'search';
        input.id = 'table-search-' + section.id;
        label.htmlFor = input.id;
        input.placeholder = 'Search matching records…';
        label.append(input);
        const show = e('button', 'quiet', 'Show all matching rows');
        show.type = 'button';
        show.setAttribute('aria-pressed', 'false');
        controls.append(label, show);
        const status = e('p', 'table-status'),
          scroll = e('div', 'table-scroll'),
          table = e('table', 'value-table interactive-table'),
          head = e('thead'),
          header = e('tr'),
          body = e('tbody'),
          pageControls = e('div', 'pagination'),
          previous = e('button', 'quiet', 'Previous'),
          next = e('button', 'quiet', 'Next'),
          pageLabel = e('span'),
          printHost = e('div', 'print-table-host');
        scroll.tabIndex = 0;
        scroll.setAttribute('aria-label', section.title + ' scrollable table');
        for (const col of columns) {
          const th = e('th'),
            button = e('button', 'sort-button', col.label + ' ↕');
          th.scope = 'col';
          th.dataset.key = col.key;
          th.setAttribute('aria-sort', 'none');
          button.type = 'button';
          button.setAttribute('aria-label', 'Sort ' + section.title + ' by ' + col.label);
          button.addEventListener('click', () => {
            state.direction = state.sort === col.key ? -state.direction : 1;
            state.sort = col.key;
            state.page = 0;
            update();
          });
          th.append(button);
          header.append(th);
        }
        head.append(header);
        table.append(head, body);
        scroll.append(table);
        pageControls.append(pageLabel, previous, next);
        host.append(controls, status, scroll, pageControls, printHost);
        let current = [];
        function update() {
          current = C.selectRows(rowsFor(section.dataset), columns, state.query, new Map()).map(entry => entry.row);
          if (state.sort) current.sort((a, b) => {
            const av = C.rawValue(a, state.sort),
              bv = C.rawValue(b, state.sort);
            if (av === null && bv !== null) return 1;
            if (bv === null && av !== null) return -1;
            return (C.isNumber(av) && C.isNumber(bv) ? av - bv : C.collator.compare(C.displayText(av), C.displayText(bv))) * state.direction;
          });
          const pageSize = section.pageSize ?? 20,
            pages = Math.max(1, Math.ceil(current.length / pageSize));
          state.page = Math.min(state.page, pages - 1);
          const visible = state.all ? current : current.slice(state.page * pageSize, (state.page + 1) * pageSize);
          body.replaceChildren();
          for (const row of visible) {
            const tr = e('tr');
            for (const col of columns) tr.append(e('td', ['number', 'currency', 'percent'].includes(col.type) ? 'numeric' : '', C.format(C.rawValue(row, col.key), col)));
            body.append(tr);
          }
          if (!visible.length) {
            const tr = e('tr'),
              td = e('td', 'empty', 'No matching records. Clear the table search or adjust dataset filters.');
            td.colSpan = columns.length;
            tr.append(td);
            body.append(tr);
          }
          for (const th of header.children) th.setAttribute('aria-sort', th.dataset.key === state.sort ? state.direction === 1 ? 'ascending' : 'descending' : 'none');
          status.textContent = "".concat(current.length, " records match this table. ").concat(visible.length, " shown. Table search and sorting affect only this table; dataset filters also affect its bound charts and measures.");
          pageLabel.textContent = state.all ? 'All matching rows shown' : "Page ".concat(state.page + 1, " of ").concat(pages, "");
          previous.disabled = state.all || state.page === 0;
          next.disabled = state.all || state.page >= pages - 1;
          show.textContent = state.all ? 'Paginate rows' : 'Show all matching rows';
          show.setAttribute('aria-pressed', String(state.all));
        }
        input.addEventListener('input', () => {
          state.query = input.value;
          state.page = 0;
          update();
        });
        show.addEventListener('click', () => {
          state.all = !state.all;
          state.page = 0;
          update();
        });
        previous.addEventListener('click', () => {
          state.page--;
          update();
        });
        next.addEventListener('click', () => {
          state.page++;
          update();
        });
        if (section.allowExport) {
          const button = e('button', 'quiet', 'Export matching CSV');
          button.type = 'button';
          button.addEventListener('click', () => {
            const url = URL.createObjectURL(new Blob(['\uFEFF' + C.csvText(current, columns)], {
                type: 'text/csv;charset=utf-8'
              })),
              a = e('a');
            a.href = url;
            a.download = section.id + '-records.csv';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
          });
          controls.append(button);
        }
        const item = {
          section,
          state,
          update,
          print() {
            printHost.replaceChildren();
            printHost.append(e('p', 'print-caption', "".concat(current.length, " matching records — ").concat(section.title, "")), tableElement(columns, current));
          },
          clearPrint() {
            printHost.replaceChildren();
          },
          getRows: () => current
        };
        tables.push(item);
        updates.push(update);
      }
      function renderSection(section, parent, nested = false) {
        const host = e('section', "report-section tone-".concat(section.tone ?? 'plain', " width-").concat(section.width ?? 'full', " type-").concat(section.type, ""));
        host.id = 'section-' + section.id;
        host.tabIndex = -1;
        const heading = e(nested ? 'h3' : 'h2', 'section-title', section.title);
        heading.id = 'heading-' + section.id;
        host.setAttribute('aria-labelledby', heading.id);
        host.append(heading);
        if (section.intro) paragraph(host, section.intro, 'section-intro');
        if (section.type === 'prose') for (const text of section.paragraphs) paragraph(host, text, 'prose');else if (section.type === 'callout') paragraph(host, section.body, 'callout-body');else if (section.type === 'list') {
          const list = e(section.ordered ? 'ol' : 'ul', 'report-list');
          section.items.forEach(text => list.append(e('li', '', text)));
          host.append(list);
        } else if (section.type === 'metrics') metricsSection(section, host);else if (section.type === 'chart') chartSection(section, host);else if (section.type === 'table') tableSection(section, host);else if (section.type === 'accordion') for (const item of section.items) {
          const details = e('details', 'report-detail');
          details.append(e('summary', '', item.title));
          for (const text of item.paragraphs) paragraph(details, text, 'prose');
          host.append(details);
        } else if (section.type === 'tabs') {
          const list = e('div', 'tab-list'),
            panels = [];
          list.setAttribute('role', 'tablist');
          list.setAttribute('aria-label', section.title);
          host.append(list);
          section.panels.forEach((panel, index) => {
            const button = e('button', 'tab-button', panel.label),
              content = e('div', 'tab-panel'),
              printLabel = e('h4', 'print-panel-title', panel.label);
            button.type = 'button';
            button.id = 'tab-' + panel.id;
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-controls', 'panel-' + panel.id);
            content.id = 'panel-' + panel.id;
            content.setAttribute('role', 'tabpanel');
            content.setAttribute('aria-labelledby', button.id);
            content.append(printLabel);
            const grid = e('div', 'section-grid nested');
            content.append(grid);
            panel.sections.forEach(child => renderSection(child, grid, true));
            list.append(button);
            host.append(content);
            panels.push({
              button,
              content
            });
          });
          function activate(index, focus = false) {
            panels.forEach((panel, i) => {
              panel.button.setAttribute('aria-selected', String(i === index));
              panel.button.tabIndex = i === index ? 0 : -1;
              panel.content.hidden = i !== index;
            });
            if (focus) panels[index].button.focus();
          }
          panels.forEach((panel, index) => {
            panel.button.addEventListener('click', () => activate(index));
            panel.button.addEventListener('keydown', event => {
              let target;
              if (event.key === 'ArrowRight') target = (index + 1) % panels.length;else if (event.key === 'ArrowLeft') target = (index - 1 + panels.length) % panels.length;else if (event.key === 'Home') target = 0;else if (event.key === 'End') target = panels.length - 1;else return;
              event.preventDefault();
              activate(target, true);
            });
          });
          activate(0);
          tabGroups.push({
            panels,
            activate
          });
        }
        if (section.sourceNote) paragraph(host, section.sourceNote, 'source-note');
        parent.append(host);
        return host;
      }
      function navOffset() {
        document.documentElement.style.setProperty('--nav-offset', presentation.navigation === 'none' || presentation.navigation === 'inline' ? '24px' : $('contents').getBoundingClientRect().height + 24 + 'px');
      }
      config.sections.forEach(section => {
        renderSection(section, $('sections'));
        const link = e('a', '', section.title);
        link.href = '#section-' + section.id;
        link.addEventListener('click', () => {
          if (matchMedia('(max-width:650px)').matches) $('contents').open = false;
          navOffset();
          if (location.hash === link.hash) requestAnimationFrame(() => document.getElementById('section-' + section.id).scrollIntoView({
            block: 'start'
          }));
        });
        $('contents-links').append(link);
      });
      $('contents-count').textContent = String(config.sections.length);
      if (presentation.navigation === 'none') $('contents').hidden = true;else $('contents').open = !matchMedia('(max-width:650px)').matches;
      function revealHash() {
        let target;
        try {
          target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        } catch {
          return;
        }
        if (!target) return;
        for (const group of tabGroups) {
          const index = group.panels.findIndex(panel => panel.content === target || panel.content.contains(target));
          if (index >= 0) group.activate(index);
        }
        target.scrollIntoView({
          block: 'start'
        });
      }
      addEventListener('hashchange', revealHash);
      $('contents').addEventListener('toggle', navOffset);
      addEventListener('resize', navOffset);
      if (globalThis.ResizeObserver) new ResizeObserver(navOffset).observe($('contents'));
      config.sources.forEach(source => {
        const item = e('div', 'source-item');
        const label = source.url ? e('a', '', source.label) : e('strong', '', source.label);
        if (source.url) {
          label.href = source.url;
          label.target = '_blank';
          label.rel = 'noopener noreferrer';
        }
        item.append(label, e('p', '', source.asOf ? 'As of ' + source.asOf : 'As-of date not supplied'));
        if (source.notes) paragraph(item, source.notes);
        $('sources').append(item);
      });
      $('build-label').textContent = "HTML Builder ".concat(info.packageVersion, " · Embedded snapshot · No automatic refresh");
      const printDetails = new Map();
      function preparePrint() {
        tables.forEach(table => table.print());
        if (!printDetails.size) for (const details of document.querySelectorAll('.report-detail')) {
          printDetails.set(details, details.open);
          details.open = true;
        }
      }
      function finishPrint() {
        tables.forEach(table => table.clearPrint());
        for (const [details, open] of printDetails) details.open = open;
        printDetails.clear();
      }
      addEventListener('beforeprint', preparePrint);
      addEventListener('afterprint', finishPrint);
      $('print-report').addEventListener('click', () => {
        preparePrint();
        window.print();
      });
      globalThis.SectionReport = {
        config,
        info,
        state,
        rowsFor,
        tables,
        chartData,
        tabGroups
      };
      redraw();
      $('startup').hidden = true;
      $('app').hidden = false;
      document.documentElement.dataset.dashboardReady = 'true';
      requestAnimationFrame(navOffset);
      if (location.hash) requestAnimationFrame(revealHash);
    } catch (error) {
      $('startup').hidden = false;
      $('startup').textContent = 'Report could not start: ' + error.message;
      console.error(error);
    }
  }
  globalThis.SectionBuilder = {
    start
  };
})();
