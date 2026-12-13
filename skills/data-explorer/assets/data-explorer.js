(function () {
  'use strict';

  const C = CopilotDashboard.core;
  const MAX_ROWS = 10000,
    MAX_BYTES = 2 * 1024 * 1024;
  function parseCsv(text, columns) {
    const result = Papa.parse(text, {
      header: true,
      skipEmptyLines: 'greedy',
      dynamicTyping: false,
      download: false,
      worker: false
    });
    if (result.errors.length) throw new Error('CSV parsing failed: ' + result.errors[0].message);
    const expected = columns.map(col => col.key),
      fields = result.meta.fields ?? [];
    if (fields.length !== expected.length || new Set(fields).size !== fields.length || fields.some(key => !expected.includes(key)) || result.meta.renamedHeaders) throw new Error('CSV headers must match these field keys exactly: ' + expected.join(', '));
    if (result.data.length > MAX_ROWS) throw new Error('Use at most 10,000 records. Narrow or summarize this export first.');
    return result.data.map((row, index) => {
      const clean = {};
      for (const col of columns) {
        const original = row[col.key],
          value = String(original ?? '').trim();
        if (value === '') {
          clean[col.key] = null;
          continue;
        }
        if (String(original).length > 20000) throw new Error("Row ".concat(index + 2, ", ").concat(col.key, ": value exceeds 20,000 characters."));
        if (['number', 'currency', 'percent'].includes(col.type)) {
          if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || !Number.isFinite(Number(value)) || Math.abs(Number(value)) > 9e15) throw new Error("Row ".concat(index + 2, ", ").concat(col.key, ": use an unformatted finite number or a blank cell. Percent values must use the configured fractional convention."));
          clean[col.key] = Number(value);
        } else if (col.type === 'date') {
          const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + 'T00:00:00Z') : null;
          if (!date || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error("Row ".concat(index + 2, ", ").concat(col.key, ": use a valid YYYY-MM-DD date or a blank cell."));
          clean[col.key] = value;
        } else clean[col.key] = original;
      }
      return clean;
    });
  }
  async function start() {
    try {
      if (!globalThis.Tabulator || !globalThis.Papa) throw new Error('The bundled Tabulator or Papa Parse runtime is missing. Reassemble from the complete package.');
      const config = JSON.parse(document.getElementById('dashboard-config').textContent),
        original = structuredClone(config);
      const info = JSON.parse(document.getElementById('dashboard-build-info').textContent);
      let extras = DashboardEnhancements.shell(config, info),
        table,
        query = '',
        selections = new Map(),
        matching = [],
        initialized = false,
        loading = false;
      const searchHost = document.getElementById('search-host');
      const label = C.element('label', 'control-label', 'Search records'),
        input = C.element('input', 'control-input');
      input.type = 'search';
      input.id = 'dashboard-search';
      input.placeholder = 'Search all displayed fields';
      label.htmlFor = input.id;
      searchHost.append(label, input);
      const filterHost = document.getElementById('filter-hosts'),
        filterControls = [];
      function rebuildFilters() {
        filterHost.replaceChildren();
        filterControls.length = 0;
        selections.clear();
        for (const [index, filter] of (config.filters ?? []).entries()) {
          const host = C.element('div', 'filter-host'),
            label = C.element('label', 'control-label', filter.label),
            select = C.element('select', 'control-input');
          select.id = "dashboard-filter-".concat(index, "");
          label.htmlFor = select.id;
          const values = [...new Map(config.rows.map(row => {
            const value = C.rawValue(row, filter.key);
            return [JSON.stringify(value), value];
          })).values()].sort((a, b) => C.collator.compare(C.displayText(a), C.displayText(b)));
          const all = C.element('option', '', 'All values');
          all.value = '*';
          select.append(all);
          values.forEach((value, i) => {
            const option = C.element('option', '', C.displayText(value));
            option.value = String(i);
            select.append(option);
          });
          select.addEventListener('change', () => {
            if (select.value === '*') selections.delete(filter.key);else selections.set(filter.key, values[Number(select.value)]);
            applyFilters();
          });
          host.append(label, select);
          filterHost.append(host);
          filterControls.push(select);
        }
      }
      rebuildFilters();
      const groupHost = C.element('div', 'filter-host');
      groupHost.id = 'group-host';
      const groupLabel = C.element('label', 'control-label', 'Group rows by'),
        groupSelect = C.element('select', 'control-input');
      groupSelect.id = 'group-by';
      groupLabel.htmlFor = groupSelect.id;
      const none = C.element('option', '', 'No grouping');
      none.value = '';
      groupSelect.append(none);
      for (const col of config.columns) {
        const option = C.element('option', '', col.label);
        option.value = col.key;
        groupSelect.append(option);
      }
      groupSelect.value = config.explorer?.groupBy ?? '';
      groupHost.append(groupLabel, groupSelect);
      document.querySelector('.filters').insertBefore(groupHost, document.getElementById('reset-filters'));
      groupSelect.addEventListener('change', () => {
        if (initialized) table.setGroupBy(groupSelect.value || false);
      });
      document.querySelector('.filter-help').textContent = 'Search, field filters, and column-header filters combine. Metrics use every matching record before pagination. Group headings can be expanded or collapsed.';
      document.getElementById('chart-panel').hidden = true;
      document.querySelector('.table-scroll').hidden = true;
      document.querySelector('.pagination').hidden = true;
      document.getElementById('empty-state').hidden = true;
      const grid = document.getElementById('explorer-table');
      grid.hidden = false;
      grid.setAttribute('aria-label', 'Interactive records table. Use column filters or the search controls to narrow results.');
      const gridStatus = C.element('p', 'grid-fallback-note', 'Use Print view for a plain table of all matching records.');
      gridStatus.id = 'grid-status';
      grid.after(gridStatus);
      const dialog = document.getElementById('native-details');
      let previousFocus;
      document.getElementById('close-details').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => previousFocus?.focus());
      function openDetails(row, trigger) {
        previousFocus = trigger;
        document.getElementById('details-title').textContent = C.displayText(C.rawValue(row, config.detailsTitleKey ?? config.columns[0].key));
        document.getElementById('details-description').textContent = config.sampleData ? 'Fictional sample record.' : 'Read-only details from the active dataset.';
        const fields = document.getElementById('details-fields');
        fields.replaceChildren();
        for (const col of config.columns) {
          const pair = C.element('div');
          pair.append(C.element('dt', '', col.label), C.element('dd', '', C.format(C.rawValue(row, col.key), col)));
          fields.append(pair);
        }
        dialog.showModal();
        document.getElementById('close-details').focus();
      }
      function sync(rows) {
        matching = rows;
        DashboardEnhancements.metrics(config, rows);
        extras.update(rows);
        document.getElementById('results-live').textContent = "".concat(rows.length, " of ").concat(config.rows.length, " records match. Metrics use all matching records before pagination.");
        document.getElementById('export-csv').disabled = !rows.length;
      }
      function applyFilters() {
        if (!initialized) return;
        const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
        table.setFilter(row => [...selections].every(([key, value]) => C.same(C.rawValue(row, key), value)) && words.every(word => config.columns.map(col => C.displayText(C.rawValue(row, col.key))).join(' ').toLocaleLowerCase().includes(word)));
        table.setPage(1);
      }
      input.addEventListener('input', () => {
        query = input.value;
        applyFilters();
      });
      const columns = config.columns.map(col => ({
        title: col.label,
        titleFormatter(cell) {
          return C.element('span', '', cell.getValue());
        },
        field: col.key,
        minWidth: 145,
        widthGrow: 1,
        headerFilter(cell, onRendered, success) {
          const filter = C.element('input');
          filter.type = 'search';
          filter.value = cell.getValue() ?? '';
          filter.setAttribute('aria-label', "Filter ".concat(col.label, ""));
          let timer;
          filter.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => success(filter.value), 100);
          });
          return filter;
        },
        headerFilterPlaceholder: 'Filter…',
        headerFilterFunc: (header, value) => C.displayText(value).toLocaleLowerCase().includes(String(header).toLocaleLowerCase()),
        headerWordWrap: true,
        variableHeight: true,
        sorter: ['number', 'currency', 'percent'].includes(col.type) ? 'number' : 'string',
        sorterParams: {
          alignEmptyValues: 'bottom'
        },
        hozAlign: ['number', 'currency', 'percent'].includes(col.type) ? 'right' : 'left',
        formatter(cell) {
          return C.element('span', '', C.format(cell.getValue(), col));
        },
        headerFilterParams: {
          elementAttributes: {
            'aria-label': "Filter ".concat(col.label, "")
          }
        }
      }));
      columns.push({
        title: 'Details',
        headerSort: false,
        width: 120,
        formatter(cell) {
          const button = C.element('button', 'details-button', 'View details');
          button.type = 'button';
          button.setAttribute('aria-label', 'View details for ' + C.displayText(C.rawValue(cell.getRow().getData(), config.detailsTitleKey ?? config.columns[0].key)));
          button.addEventListener('click', () => openDetails(cell.getRow().getData(), button));
          return button;
        }
      });
      // Tabulator measures its container during initialization.
      document.getElementById('dashboard-app').hidden = false;
      table = new Tabulator(grid, {
        data: config.rows,
        columns,
        layout: 'fitColumns',
        height: 560,
        pagination: true,
        paginationMode: 'local',
        paginationSize: config.pageSize ?? 20,
        paginationSizeSelector: false,
        paginationCounter: 'rows',
        headerFilterLiveFilterDelay: 100,
        groupBy: groupSelect.value || false,
        groupStartOpen: true,
        groupHeader(value, count) {
          const node = C.element('span', '', C.displayText(value) + " · ".concat(count, " records"));
          return node;
        },
        placeholder: 'No matching records. Clear the column filters or reset the view.',
        movableColumns: true,
        clipboard: false
      });
      table.on('tableBuilt', () => {
        initialized = true;
        sync(table.getData('active'));
        DashboardEnhancements.ready();
      });
      table.on('dataFiltered', (_filters, rows) => sync(rows.map(row => row.getData())));
      table.on('dataProcessed', () => {
        if (initialized) sync(table.getData('active'));
      });
      document.getElementById('reset-filters').addEventListener('click', () => {
        query = '';
        input.value = '';
        selections.clear();
        filterControls.forEach(control => control.value = '*');
        table.clearHeaderFilter();
        table.clearFilter();
        table.clearSort();
        groupSelect.value = config.explorer?.groupBy ?? '';
        table.setGroupBy(groupSelect.value || false);
        table.setPage(1);
      });
      const exportButton = document.getElementById('export-csv');
      exportButton.hidden = !config.allowExport;
      exportButton.addEventListener('click', () => {
        const blob = new Blob(['\uFEFF' + C.csvText(table.getData('active'), config.columns.map(col => ({
            ...col,
            label: col.key
          })))], {
            type: 'text/csv;charset=utf-8'
          }),
          url = URL.createObjectURL(blob),
          anchor = C.element('a');
        anchor.href = url;
        anchor.download = 'explorer-filtered-records.csv';
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
      const importPanel = document.getElementById('import-panel'),
        status = document.getElementById('import-status'),
        fileInput = document.getElementById('csv-file');
      importPanel.hidden = config.explorer?.allowCsvImport === false;
      function clearImportMetadata() {
        document.getElementById('csv-source').value = '';
        document.getElementById('csv-as-of').value = '';
        document.getElementById('csv-classification').value = '';
      }
      fileInput.addEventListener('change', () => {
        clearImportMetadata();
        setStatus(fileInput.files[0] ? 'File selected. Review its label, reporting date, and fictional-data classification, then load it.' : 'No replacement selected. The active dataset is unchanged.');
      });
      document.getElementById('required-columns').textContent = 'Required CSV headers: ' + config.columns.map(col => col.key).join(', ') + '. Blank cells are missing. Numeric cells must be unformatted; percentage columns use fractions.';
      function setStatus(message, error = false) {
        status.textContent = message;
        status.dataset.state = error ? 'error' : 'ok';
      }
      function resetView() {
        query = '';
        input.value = '';
        rebuildFilters();
        table.clearHeaderFilter();
        table.clearFilter();
        table.clearSort();
      }
      async function replaceRows(rows, metadata) {
        const restoring = Array.isArray(metadata.rows);
        config.title = restoring ? original.title : metadata.source.label;
        config.subtitle = restoring ? original.subtitle : (metadata.sampleData ? 'Fictional CSV snapshot' : 'User-classified actual records');
        config.definitions = restoring ? original.definitions : [];
        config.appearance = restoring ? original.appearance : {...original.appearance, brandLabel: 'Local CSV'};
        config.metrics = restoring ? original.metrics : original.metrics?.map(metric => {
          if (metric.operation === 'count') return {...metric, label: 'Matching records'};
          const column = original.columns.find(field => field.key === metric.key);
          const operation = metric.operation === 'average' ? 'Average' : 'Total';
          return {...metric, label: operation + ' · ' + column.label};
        });
        config.rows = rows;
        config.source = metadata.source;
        config.sampleData = metadata.sampleData;
        resetView();
        await table.replaceData(rows);
        await table.setPage(1);
        document.title = config.title;
        document.getElementById('dashboard-title').textContent = config.title;
        document.getElementById('dashboard-subtitle').textContent = config.subtitle ?? '';
        document.getElementById('brand-label').textContent = config.appearance?.brandLabel ?? 'Data workspace';
        DashboardEnhancements.definitionList(config);
        document.getElementById('source-label').textContent = config.source.label;
        document.getElementById('source-date').textContent = config.source.asOf ? 'As of ' + config.source.asOf : 'As-of date not supplied';
        document.getElementById('source-notes').textContent = config.source.notes ?? '';
        document.getElementById('sample-banner').hidden = !config.sampleData;
        sync(table.getData('active'));
      }
      document.getElementById('load-csv').addEventListener('click', async () => {
        if (loading || !initialized) return;
        const file = fileInput.files[0];
        if (!file) {
          setStatus('Choose a CSV file first.', true);
          return;
        }
        if (file.size > MAX_BYTES) {
          setStatus('Use a CSV file no larger than 2 MB.', true);
          return;
        }
        const classification = document.getElementById('csv-classification').value;
        if (!['fictional', 'actual'].includes(classification)) {
          setStatus('Choose whether this file contains fictional data or actual records.', true);
          document.getElementById('csv-classification').focus();
          return;
        }
        loading = true;
        fileInput.disabled = true;
        document.getElementById('load-csv').disabled = true;
        document.getElementById('restore-embedded').disabled = true;
        try {
          const rows = parseCsv(await file.text(), config.columns);
          const metadata = {
            sampleData: classification === 'fictional',
            source: {
              label: document.getElementById('csv-source').value.trim() || file.name,
              asOf: document.getElementById('csv-as-of').value,
              notes: 'Loaded from a local CSV in this browser session. Reloading this HTML restores the embedded dataset; the replacement is not saved into the HTML.'
            }
          };
          await replaceRows(rows, metadata);
          setStatus("Loaded ".concat(rows.length, " records from ").concat(file.name, ". Filters reset. The embedded HTML file was not changed."));
        } catch (error) {
          setStatus('File not loaded: ' + error.message, true);
        } finally {
          loading = false;
          fileInput.disabled = false;
          document.getElementById('load-csv').disabled = false;
          document.getElementById('restore-embedded').disabled = false;
        }
      });
      document.getElementById('restore-embedded').addEventListener('click', async () => {
        if (loading || !initialized) return;
        await replaceRows(structuredClone(original.rows), structuredClone(original));
        fileInput.value = '';
        clearImportMetadata();
        setStatus('Restored the original embedded dataset and its source information.');
      });
      globalThis.DashboardApp = {
        config,
        table,
        getRows: () => matching
      };
    } catch (error) {
      DashboardEnhancements.error(error);
    }
  }
  globalThis.DataExplorer = {
    start,
    parseCsv
  };
})();
