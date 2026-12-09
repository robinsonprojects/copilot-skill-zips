(function () {
  'use strict';

  const C = CopilotDashboard.core,
    key = value => JSON.stringify(value),
    label = value => value === null ? 'Missing value' : String(value);
  function fitSvg(view) {
    const svg = view.chart.querySelector('svg');
    if (svg) svg.setAttribute('viewBox', "0 0 ".concat(view.instance.getWidth(), " ").concat(view.instance.getHeight(), ""));
  }
  function chartData(rows, spec) {
    const xs = new Map(),
      ys = new Map(),
      groups = new Map();
    let excluded = 0;
    for (const row of rows) {
      const x = C.rawValue(row, spec.xKey);
      if (spec.type === 'line' && x === null) {
        excluded++;
        continue;
      }
      const y = spec.type === 'heatmap' ? C.rawValue(row, spec.yKey) : spec.seriesKey ? C.rawValue(row, spec.seriesKey) : 'All records';
      xs.set(key(x), x);
      ys.set(key(y), y);
      const groupKey = JSON.stringify([x, y]);
      if (!groups.has(groupKey)) groups.set(groupKey, {
        x,
        y,
        rows: []
      });
      groups.get(groupKey).rows.push(row);
    }
    const xValues = [...xs.values()].sort((a, b) => C.collator.compare(label(a), label(b))),
      yValues = [...ys.values()].sort((a, b) => C.collator.compare(label(a), label(b)));
    const points = [...groups.values()].map(group => ({
      x: group.x,
      y: group.y,
      records: group.rows.length,
      ...C.aggregate(group.rows, spec.operation, spec.valueKey)
    }));
    const tooLarge = xValues.length > 120 || yValues.length > (spec.type === 'heatmap' ? 60 : 12) || xValues.length * yValues.length > 600;
    return {
      xValues,
      yValues,
      points,
      excluded,
      tooLarge
    };
  }
  function mount(config) {
    if (!globalThis.CopilotECharts) throw new Error('The bundled ECharts runtime is missing. Reassemble from the complete package.');
    const host = document.getElementById('advanced-charts'),
      views = [];
    for (const [index, spec] of config.charts.entries()) {
      const panel = C.element('section', 'panel advanced-chart-panel'),
        heading = C.element('div', 'panel-heading'),
        title = C.element('h2', '', spec.title);
      title.id = "advanced-title-".concat(index, "");
      panel.setAttribute('aria-labelledby', title.id);
      heading.append(title, C.element('span', 'panel-label', spec.unit));
      const description = C.element('p', 'panel-note', spec.description ?? ''),
        chart = C.element('div', 'chart-view'),
        empty = C.element('p', 'chart-empty'),
        note = C.element('p', 'panel-note');
      chart.id = "advanced-chart-".concat(index, "");
      chart.setAttribute('role', 'img');
      chart.setAttribute('aria-label', "".concat(spec.title, ". Exact values are in the expandable data table below."));
      const details = C.element('details', 'chart-table'),
        summary = C.element('summary', '', 'Show exact chart values'),
        scroll = C.element('div', 'chart-data-scroll');
      scroll.tabIndex = 0;
      scroll.setAttribute('aria-label', 'Scrollable exact chart values');
      details.append(summary, scroll);
      panel.append(heading, description, chart, empty, note, details);
      host.append(panel);
      // Native start reveals the page after initial render; explicit dimensions keep first draw reliable.
      const instance = CopilotECharts.init(chart, null, {
        renderer: 'svg',
        width: Math.max(240, host.clientWidth || 740),
        height: 340
      });
      views.push({
        spec,
        panel,
        chart,
        empty,
        note,
        scroll,
        instance,
        last: null
      });
    }
    function update(rows) {
      const rootStyle = getComputedStyle(document.documentElement),
        colors = ['--accent', '--chart-secondary', '--chart-third', '--chart-fourth'].map(name => rootStyle.getPropertyValue(name).trim());
      for (const view of views) {
        const {
            spec,
            chart,
            empty,
            note,
            scroll,
            instance
          } = view,
          data = chartData(rows, spec);
        view.last = data;
        chart.hidden = data.tooLarge || !data.points.length;
        empty.hidden = !chart.hidden;
        empty.textContent = data.tooLarge ? 'This view has too many chart categories. Narrow the filters or prepare a coarser aggregation (up to 120 x categories, 12 series / 60 heatmap rows, and 600 cells). No chart groups have been silently dropped.' : 'No matching records to chart.';
        scroll.replaceChildren();
        if (!data.tooLarge) {
          const table = C.element('table'),
            head = C.element('thead'),
            headRow = C.element('tr'),
            body = C.element('tbody');
          const xColumn = config.columns.find(col => col.key === spec.xKey),
            yColumn = config.columns.find(col => col.key === (spec.type === 'heatmap' ? spec.yKey : spec.seriesKey));
          for (const text of [xColumn.label, spec.type === 'heatmap' || spec.seriesKey ? yColumn.label : 'Series', spec.unit, 'Records', 'Numeric observations']) {
            const th = C.element('th', '', text);
            th.scope = 'col';
            headRow.append(th);
          }
          head.append(headRow);
          const valueColumn = spec.operation === 'count' ? {
            type: 'number',
            decimals: 0
          } : config.columns.find(col => col.key === spec.valueKey);
          for (const point of data.points.sort((a, b) => C.collator.compare(label(a.x), label(b.x)) || C.collator.compare(label(a.y), label(b.y)))) {
            const tr = C.element('tr');
            for (const value of [label(point.x), label(point.y), C.format(point.value, valueColumn), point.records, spec.operation === 'count' ? 'Not applicable' : point.count]) tr.append(C.element('td', '', String(value)));
            body.append(tr);
          }
          table.append(head, body);
          scroll.append(table);
          if (!chart.hidden) {
            const base = {
              animation: false,
              color: colors,
              textStyle: {
                fontFamily: 'Segoe UI, system-ui, sans-serif',
                color: rootStyle.getPropertyValue('--ink').trim()
              },
              aria: {
                enabled: true,
                decal: {
                  show: true
                }
              },
              tooltip: {
                trigger: spec.type === 'heatmap' ? 'item' : 'axis',
                renderMode: 'richText',
                confine: true
              },
              grid: {
                left: 65,
                right: 24,
                top: 55,
                bottom: spec.zoom ? 80 : 50,
                containLabel: true
              },
              xAxis: {
                type: 'category',
                data: data.xValues.map(label),
                axisLabel: {
                  hideOverlap: true
                }
              },
              yAxis: {
                type: 'value',
                name: spec.unit,
                nameLocation: 'end',
                nameTextStyle: {
                  align: 'left'
                }
              },
              legend: {
                top: 5,
                type: 'scroll'
              },
              series: []
            };
            base.yAxis.axisLabel = {
              formatter: value => C.format(value, valueColumn)
            };
            if (spec.type !== 'heatmap') base.tooltip.valueFormatter = value => C.format(value, valueColumn);
            if (spec.zoom) {
              base.dataZoom = [{
                type: 'inside',
                filterMode: 'none'
              }, {
                type: 'slider',
                bottom: 5,
                height: 20,
                filterMode: 'none'
              }];
            }
            if (spec.type === 'heatmap') {
              const observed = data.points.filter(point => point.value !== null),
                values = observed.map(point => point.value),
                min = Math.min(0, ...values),
                max = Math.max(0, ...values);
              const xIndex = new Map(data.xValues.map((v, i) => [key(v), i])),
                yIndex = new Map(data.yValues.map((v, i) => [key(v), i]));
              base.yAxis = {
                type: 'category',
                data: data.yValues.map(label),
                axisLabel: {
                  hideOverlap: true
                }
              };
              base.grid.bottom = spec.zoom ? 110 : 85;
              base.visualMap = {
                min,
                max: max === min ? min + 1 : max,
                calculable: false,
                orient: 'horizontal',
                left: 'center',
                bottom: spec.zoom ? 45 : 10,
                inRange: {
                  color: ['#eef3fa', colors[0]]
                },
                text: ['Higher', 'Lower']
              };
              if (min < 0 && max > 0) base.visualMap.inRange.color = ['#9b4939', '#f7f7f7', colors[0]];
              base.series = [{
                name: spec.unit,
                type: 'heatmap',
                data: observed.map(point => [xIndex.get(key(point.x)), yIndex.get(key(point.y)), point.value]),
                label: {
                  show: false
                },
                emphasis: {
                  itemStyle: {
                    borderWidth: 2,
                    borderColor: '#111'
                  }
                }
              }];
            } else {
              const lookup = new Map(data.points.map(point => [JSON.stringify([point.x, point.y]), point]));
              base.series = data.yValues.map(y => ({
                name: label(y),
                type: spec.type,
                connectNulls: false,
                showSymbol: spec.type === 'line',
                symbolSize: 7,
                data: data.xValues.map(x => lookup.get(JSON.stringify([x, y]))?.value ?? null),
                barMaxWidth: 60,
                emphasis: {
                  focus: 'series'
                }
              }));
            }
            instance.setOption(base, true);
            instance.resize({
              width: chart.clientWidth || 740,
              height: chart.clientHeight || 340
            });
            fitSvg(view);
          } else instance.clear();
        } else {
          scroll.append(C.element('p', '', 'Narrow the filters to display an exact chart table. The records table below still contains the matching observations.'));
          instance.clear();
        }
        note.textContent = "".concat(spec.operation === 'count' ? 'Record counts' : spec.operation === 'average' ? 'Arithmetic mean of nonmissing numeric observations' : 'Sum of nonmissing numeric observations', ". ").concat(spec.type === 'line' ? 'Dates use a categorical axis in chronological order; spacing does not represent elapsed time. ' : '', "").concat(data.excluded ? "".concat(data.excluded, " records with missing dates excluded. ") : '', "Missing observations and absent combinations are not filled with zero. Chart zoom and legend choices affect the chart only; metrics and records follow the page filters.");
      }
    }
    function resize() {
      for (const view of views) if (!view.chart.hidden) {
        view.instance.resize({
          width: view.chart.clientWidth || 740,
          height: view.chart.clientHeight || 340
        });
        fitSvg(view);
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    addEventListener('resize', resize);
    addEventListener('beforeprint', resize);
    addEventListener('afterprint', resize);
    requestAnimationFrame(resize);
    globalThis.AdvancedChartViews = views;
    return {
      update
    };
  }
  globalThis.AdvancedCharts = {
    mount,
    chartData
  };
})();
