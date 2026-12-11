(function () {
  'use strict';
  const C = CopilotDashboard.core;
  function definitionList(config) {
    const panel = document.getElementById('definitions-panel'), list = document.getElementById('definitions-list');
    list.replaceChildren();
    for (const item of config.definitions ?? []) list.append(C.element('dt', '', item.term), C.element('dd', '', item.description));
    panel.hidden = !list.children.length;
  }
  function init(config, info) {
    const appearance = config.appearance ?? {};
    Object.assign(document.documentElement.dataset, {theme: appearance.theme ?? 'blue', layout: appearance.layout ?? 'summary', density: appearance.density ?? 'comfortable'});
    document.getElementById('brand-label').textContent = appearance.brandLabel ?? 'Data workspace';
    document.getElementById('engine-label').textContent = ({native:'Native HTML',tabulator:'Tabulator + Papa Parse',echarts:'Apache ECharts'})[info.engine] + ' · Offline HTML';
    definitionList(config);
    const dialog=document.getElementById('native-details');
    dialog.addEventListener('keydown',event=>{
      if(event.key!=='Tab')return;
      const stops=[...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(node=>!node.hidden);
      const first=stops[0],last=stops.at(-1);
      if(!first){event.preventDefault();dialog.focus();}
      else if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });
    let matching = [];
    function preparePrint() {
      const area = document.getElementById('print-records'); area.replaceChildren();
      area.append(C.element('h2', '', `All ${matching.length} matching records`));
      if (!matching.length) { area.append(C.element('p', '', 'No matching records.')); return; }
      const table = C.element('table'), head = C.element('thead'), tr = C.element('tr'), body = C.element('tbody');
      for (const col of config.columns) { const th = C.element('th', '', col.label); th.scope = 'col'; tr.append(th); }
      head.append(tr);
      for (const row of matching) { const line = C.element('tr'); for (const col of config.columns) line.append(C.element('td','', C.format(C.rawValue(row,col.key),col))); body.append(line); }
      table.append(head,body); area.append(table);
    }
    addEventListener('beforeprint', preparePrint);
    addEventListener('afterprint', () => document.getElementById('print-records').replaceChildren());
    document.getElementById('print-view').addEventListener('click', () => { preparePrint(); window.print(); });
    return {update(rows) { matching = rows; }, preparePrint};
  }
  function metrics(config, rows) {
    const host = document.getElementById('metric-grid'); host.replaceChildren();
    for (const metric of config.metrics ?? [{label:'Matching records',operation:'count'}]) {
      const value = C.aggregate(rows,metric.operation,metric.key), column = metric.operation === 'count' ? {type:'number',decimals:0} : config.columns.find(col=>col.key===metric.key);
      const card = C.element('article','metric');
      card.append(C.element('h2','metric-label',metric.label),C.element('p','metric-value',C.format(value.value,column,metric.decimals)),C.element('p','metric-note',metric.operation==='count'?'Records in this view':value.count?`${metric.operation==='average'?'Average':'Sum'} · ${value.count} numeric values`:'No numeric values in this view'));
      host.append(card);
    }
  }
  function shell(config, info) {
    document.title = config.title;
    document.getElementById('dashboard-title').textContent = config.title;
    document.getElementById('dashboard-subtitle').textContent = config.subtitle ?? '';
    document.getElementById('source-label').textContent = config.source.label;
    document.getElementById('source-date').textContent = config.source.asOf ? `As of ${config.source.asOf}` : 'As-of date not supplied';
    document.getElementById('source-notes').textContent = config.source.notes ?? '';
    document.getElementById('sample-banner').hidden = !config.sampleData;
    return init(config,info);
  }
  function ready() { document.getElementById('startup-message').hidden=true;document.getElementById('dashboard-app').hidden=false;document.documentElement.dataset.dashboardReady='true'; }
  function error(error) { const box=document.getElementById('startup-message');box.hidden=false;box.textContent='Dashboard could not start: '+error.message; console.error(error); }
  globalThis.DashboardEnhancements={init,shell,metrics,ready,error,definitionList};
})();
