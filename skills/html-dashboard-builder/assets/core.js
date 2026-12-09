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

  globalThis.DashboardCore = {selectRows,aggregate,chartGroups,csvText,format,element,rawValue,displayText,isNumber,same,collator};
})();
