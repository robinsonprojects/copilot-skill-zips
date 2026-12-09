(function () {
  'use strict';
  const isNumber = value => typeof value === 'number' && Number.isFinite(value);
  const rawValue = (row, key) => Object.hasOwn(row, key) ? row[key] : null;
  const displayText = value => value === null || value === undefined ? 'Missing' : String(value);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  function selectRows(rows, columns, query, filters) {
    const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return rows.map((row, index) => ({ row, index })).filter(({ row }) => {
      if (![...filters].every(([key, value]) => same(rawValue(row, key), value))) return false;
      const haystack = columns.map(column => displayText(rawValue(row, column.key))).join(' ').toLocaleLowerCase();
      return words.every(word => haystack.includes(word));
    });
  }

  function aggregate(rows, operation, key) {
    if (operation === 'count') return { value: rows.length, count: rows.length };
    const values = rows.map(row => rawValue(row, key)).filter(isNumber);
    if (!values.length) return { value: null, count: 0 };
    const total = values.reduce((sum, value) => sum + value, 0);
    return { value: operation === 'average' ? total / values.length : total, count: values.length };
  }

  function chartGroups(rows, chart) {
    const groups = new Map();
    for (const row of rows) {
      const raw = rawValue(row, chart.groupBy), key = JSON.stringify(raw);
      if (!groups.has(key)) groups.set(key, { label: displayText(raw), rows: [] });
      groups.get(key).rows.push(row);
    }
    return [...groups.values()].map(group => ({ label: group.label, ...aggregate(group.rows, chart.operation, chart.key) }))
      .sort((a, b) => Math.abs(b.value ?? 0) - Math.abs(a.value ?? 0) || collator.compare(a.label, b.label));
  }

  function csvText(rows, columns) {
    function cell(value) {
      let result = value === null || value === undefined ? '' : String(value);
      if (typeof value === 'string' && /^[\s]*[=+\-@]/.test(result)) result = "'" + result;
      return '"' + result.replaceAll('"', '""') + '"';
    }
    return [columns.map(column => cell(column.label)).join(','), ...rows.map(row => columns.map(column => cell(rawValue(row, column.key))).join(','))].join('\r\n');
  }

  function format(value, column = {}, decimalsOverride) {
    if (value === null || value === undefined) return '—';
    if (!isNumber(value) || !['number', 'currency', 'percent'].includes(column.type)) return String(value);
    const digits = decimalsOverride ?? column.decimals ?? (column.type === 'number' ? 0 : 2);
    const options = { maximumFractionDigits: digits, minimumFractionDigits: digits };
    if (column.type === 'currency') Object.assign(options, { style: 'currency', currency: column.currency });
    if (column.type === 'percent') Object.assign(options, { style: 'percent' });
    return new Intl.NumberFormat(undefined, options).format(value);
  }

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function nativeInput(host, options) {
    const label = element('label', 'control-label', options.label);
    const input = element('input', 'control-input');
    input.id = options.id; input.type = 'search'; input.placeholder = 'Search all displayed fields';
    label.htmlFor = input.id;
    input.addEventListener('input', () => options.onChange(input.value));
    host.append(label, input);
    return { setValue(value) { input.value = value; } };
  }

  function nativeSelect(host, options) {
    const label = element('label', 'control-label', options.label);
    const select = element('select', 'control-input');
    select.id = options.id; label.htmlFor = select.id;
    for (const item of options.items) {
      const option = element('option', '', item.label);
      option.value = item.value; select.append(option);
    }
    select.value = '*';
    select.addEventListener('change', () => options.onChange(select.value));
    host.append(label, select);
    return { setValue(value) { select.value = value; } };
  }

  function start() {
    const errorBox = document.getElementById('startup-message');
    try {
      const config = JSON.parse(document.getElementById('dashboard-config').textContent);
      const info = JSON.parse(document.getElementById('dashboard-build-info').textContent);
      const useSdk = false;
      if (useSdk && !globalThis.CopilotUiSdkControls) throw new Error('The bundled UI SDK controls did not load. Reassemble from the complete skill package.');
      const adapter = useSdk ? globalThis.CopilotUiSdkControls : { mountSearch: nativeInput, mountSelect: nativeSelect };
      const state = { query: '', filters: new Map(), sortKey: null, sortDirection: 1, page: 0 };
      const columnMap = new Map(config.columns.map(column => [column.key, column]));
      const pageSize = config.pageSize ?? 20;
      let filtered = [], previousFocus = null;
      document.title = config.title;
      document.getElementById('dashboard-title').textContent = config.title;
      document.getElementById('dashboard-subtitle').textContent = config.subtitle ?? '';
      document.getElementById('source-label').textContent = config.source.label;
      document.getElementById('source-date').textContent = config.source.asOf ? `As of ${config.source.asOf}` : 'As-of date not supplied';
      document.getElementById('source-notes').textContent = config.source.notes ?? '';
      document.getElementById('sample-banner').hidden = !config.sampleData;
      document.getElementById('engine-label').textContent = useSdk ? 'UI SDK beta controls · Offline HTML' : 'Native controls · Offline HTML';
      const extras = DashboardEnhancements.init(config, info);
      const advanced = info.engine === 'echarts' ? AdvancedCharts.mount(config) : null;
      const searchControl = adapter.mountSearch(document.getElementById('search-host'), {
        id: 'dashboard-search', label: 'Search records', value: '',
        onChange(value) { state.query = value; state.page = 0; renderResults(); },
      });
      const filterControls = [];
      for (const [index, filter] of (config.filters ?? []).entries()) {
        const host = element('div', 'filter-host'); document.getElementById('filter-hosts').append(host);
        const distinct = new Map(config.rows.map(row => { const value = rawValue(row, filter.key); return [JSON.stringify(value), value]; }));
        const values = [...distinct.values()].sort((a, b) => collator.compare(displayText(a), displayText(b)));
        const items = [{ value: '*', label: 'All values' }, ...values.map((value, i) => ({ value: `v${i}`, label: displayText(value) }))];
        const control = adapter.mountSelect(host, {
          id: `dashboard-filter-${index}`, label: filter.label, items, value: '*', searchable: filter.searchable !== false,
          onChange(value) {
            if (value === '*' || value === null) state.filters.delete(filter.key);
            else state.filters.set(filter.key, values[Number(value.slice(1))]);
            state.page = 0; renderResults();
          },
        });
        filterControls.push(control);
      }
      const nativeDialog = document.getElementById('native-details');
      const sdkDialog = useSdk ? adapter.mountDetails(document.getElementById('sdk-details')) : null;
      if (useSdk) nativeDialog.remove();
      else {
        document.getElementById('close-details').addEventListener('click', () => nativeDialog.close());
        nativeDialog.addEventListener('close', () => previousFocus?.focus());
      }

      function openDetails(row, index, trigger) {
        const title = displayText(rawValue(row, config.detailsTitleKey ?? config.columns[0].key));
        const fields = config.columns.map(column => ({ label: column.label, value: format(rawValue(row, column.key), column) }));
        const description = config.sampleData ? 'Fictional sample record. No actions are sent to a provider or external service.' : 'Read-only record details from the supplied dashboard data.';
        if (sdkDialog) sdkDialog.open({ title, description, fields, trigger });
        else {
          previousFocus = trigger;
          document.getElementById('details-title').textContent = title;
          document.getElementById('details-description').textContent = description;
          const list = document.getElementById('details-fields'); list.replaceChildren();
          for (const field of fields) { const pair = element('div'); pair.append(element('dt', '', field.label), element('dd', '', field.value)); list.append(pair); }
          nativeDialog.showModal(); document.getElementById('close-details').focus();
        }
      }

      const headings = document.getElementById('table-head');
      for (const column of config.columns) {
        const th = element('th'); th.scope = 'col'; th.dataset.key = column.key; th.setAttribute('aria-sort', 'none');
        const button = element('button', 'sort-button', column.label + ' ↕');
        button.type = 'button'; button.setAttribute('aria-label', `Sort by ${column.label}`);
        button.addEventListener('click', () => {
          state.sortDirection = state.sortKey === column.key ? -state.sortDirection : 1;
          state.sortKey = column.key; state.page = 0; renderResults();
        });
        th.append(button); headings.append(th);
      }
      const detailHeading = element('th', '', 'Details'); detailHeading.scope = 'col'; headings.append(detailHeading);
      document.getElementById('reset-filters').addEventListener('click', () => {
        state.query = ''; state.filters.clear(); state.page = 0; state.sortKey = null; state.sortDirection = 1;
        searchControl.setValue(''); filterControls.forEach(control => control.setValue('*')); renderResults();
      });
      document.getElementById('page-previous').addEventListener('click', () => { state.page = Math.max(0, state.page - 1); renderResults(); });
      document.getElementById('page-next').addEventListener('click', () => { state.page += 1; renderResults(); });
      const exportButton = document.getElementById('export-csv'); exportButton.hidden = !config.allowExport;
      exportButton.addEventListener('click', () => {
        const blob = new Blob(['\uFEFF' + csvText(filtered.map(entry => entry.row), config.columns)], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob), anchor = element('a');
        anchor.href = url; anchor.download = 'dashboard-filtered-records.csv'; anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      function renderResults() {
        filtered = selectRows(config.rows, config.columns, state.query, state.filters);
        if (state.sortKey) filtered.sort((a, b) => {
          const av = rawValue(a.row, state.sortKey), bv = rawValue(b.row, state.sortKey);
          if (av === null && bv !== null) return 1;
          if (bv === null && av !== null) return -1;
          const comparison = isNumber(av) && isNumber(bv) ? av - bv : collator.compare(displayText(av), displayText(bv));
          return comparison * state.sortDirection || a.index - b.index;
        });
        const rows = filtered.map(entry => entry.row);
        document.getElementById('results-live').textContent = `${rows.length} of ${config.rows.length} records match. Metrics and chart use all matching records.`;
        const metrics = document.getElementById('metric-grid'); metrics.replaceChildren();
        for (const metric of config.metrics ?? [{ label: 'Matching records', operation: 'count' }]) {
          const calculated = aggregate(rows, metric.operation, metric.key);
          const column = metric.operation === 'count' ? { type: 'number', decimals: 0 } : columnMap.get(metric.key);
          const card = element('article', 'metric');
          card.append(element('h2', 'metric-label', metric.label), element('p', 'metric-value', format(calculated.value, column, metric.decimals)));
          card.append(element('p', 'metric-note', metric.operation === 'count' ? 'Records in this view' : calculated.count ? `${metric.operation === 'average' ? 'Average' : 'Sum'} · ${calculated.count} numeric values` : 'No numeric values in this view'));
          metrics.append(card);
        }
        const chartPanel = document.getElementById('chart-panel'); chartPanel.hidden = !config.chart;
        if (config.chart) {
          document.getElementById('chart-title').textContent = config.chart.title;
          const groups = chartGroups(rows, config.chart), shown = groups.slice(0, 12);
          const numeric = shown.map(group => group.value).filter(isNumber);
          const low = Math.min(0, ...numeric), high = Math.max(0, ...numeric), span = high - low || 1;
          const zero = -low / span * 100;
          const bars = document.getElementById('chart-bars'); bars.replaceChildren();
          for (const group of shown) {
            const row = element('div', 'chart-row');
            const track = element('div', 'bar-track'); track.setAttribute('aria-hidden', 'true');
            const axis = element('span', 'zero-axis'); axis.style.left = `${zero}%`; track.append(axis);
            if (group.value !== null) {
              const bar = element('span', group.value < 0 ? 'bar negative' : 'bar');
              const endpoint = (group.value - low) / span * 100;
              bar.style.left = `${Math.min(zero, endpoint)}%`; bar.style.width = `${Math.abs(group.value) / span * 100}%`; track.append(bar);
            }
            row.append(element('span', 'bar-label', group.label), track, element('span', 'bar-value', format(group.value, config.chart.operation === 'count' ? { type: 'number' } : columnMap.get(config.chart.key))));
            bars.append(row);
          }
          if (!shown.length) bars.append(element('p', 'muted', 'No matching records to chart.'));
          document.getElementById('chart-note').textContent = `${config.chart.operation === 'count' ? 'Record counts' : 'Sums of supplied numeric values'}. ${groups.length > 12 ? `Showing the 12 largest magnitudes of ${groups.length} groups.` : 'All matching groups shown.'} Missing numeric values are excluded.`;
        }
        for (const th of headings.querySelectorAll('th[data-key]')) th.setAttribute('aria-sort', th.dataset.key === state.sortKey ? (state.sortDirection === 1 ? 'ascending' : 'descending') : 'none');
        const pages = Math.max(1, Math.ceil(filtered.length / pageSize)); state.page = Math.min(state.page, pages - 1);
        const body = document.getElementById('table-body'); body.replaceChildren();
        for (const { row, index } of filtered.slice(state.page * pageSize, (state.page + 1) * pageSize)) {
          const tr = element('tr');
          for (const column of config.columns) { const td = element('td', ['number', 'currency', 'percent'].includes(column.type) ? 'numeric' : '', format(rawValue(row, column.key), column)); tr.append(td); }
          const td = element('td'), button = element('button', 'details-button', 'View details →');
          button.type = 'button'; button.setAttribute('aria-label', `View details for ${displayText(rawValue(row, config.detailsTitleKey ?? config.columns[0].key))}, record ${index + 1}`);
          button.addEventListener('click', () => openDetails(row, index, button)); td.append(button); tr.append(td); body.append(tr);
        }
        document.getElementById('empty-state').hidden = filtered.length > 0;
        document.getElementById('page-status').textContent = filtered.length ? `Page ${state.page + 1} of ${pages} · ${Math.min(pageSize, filtered.length - state.page * pageSize)} records shown` : 'No records to display';
        document.getElementById('page-previous').disabled = state.page === 0;
        document.getElementById('page-next').disabled = state.page >= pages - 1;
        exportButton.disabled = !filtered.length;
        extras.update(rows);
        advanced?.update(rows);
      }
      globalThis.DashboardApp = { config, getRows: () => filtered.map(entry => entry.row) };
      renderResults();
      errorBox.hidden = true; document.getElementById('dashboard-app').hidden = false;
      document.documentElement.dataset.dashboardReady = 'true';
    } catch (error) {
      errorBox.hidden = false; errorBox.textContent = 'Dashboard could not start: ' + error.message;
      console.error(error);
    }
  }
  globalThis.CopilotDashboard = { version: '2.0.0', start, core: { selectRows, aggregate, chartGroups, csvText, format, rawValue, displayText, element, isNumber, same, collator } };
})();
