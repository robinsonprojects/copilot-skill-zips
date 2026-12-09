"use strict";

const $ = id => document.getElementById(id);
const data = JSON.parse($("map-data").textContent);
const geographic = data.mode === "geography";
const entities = data.snapshot?.entities ?? [];
const relationships = data.snapshot?.relationships ?? [];
const locations = data.locations ?? [];
const boundaries = data.boundaries ?? [];
const warnings = data.relationshipWarnings ?? {};
const entityById = new Map(entities.map(item => [item.id, item]));
const fallbackView = [0, 0, 760, 420];
const pageSize = 10;
const graphLimit = 9;
const state = {
  kind: geographic ? "locations" : "relationships",
  selected: null,
  page: 0,
  magnification: 1,
  center: [380, 210]
};
function html(tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  return element;
}
function svg(tag, attributes, value) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, val] of Object.entries(attributes)) element.setAttribute(name, val);
  if (value !== undefined) element.textContent = value;
  return element;
}
function option(value, title) {
  const item = html("option", title);
  item.value = value;
  return item;
}
function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
function shorten(value, limit) {
  const letters = Array.from(value);
  return letters.length <= limit ? value : letters.slice(0, limit - 1).join("") + "…";
}
function tier(rel) {
  if (rel.status === "rejected" || rel.review?.decision === "declined") return "history";
  if (["verified", "corroborated"].includes(rel.status) && !Object.hasOwn(warnings, rel.id)) {
    return "supported";
  }
  return "review";
}
function label(kind, item) {
  if (kind === "relationships") {
    return "".concat(entityById.get(item.subject).name, " → ").concat(item.predicate, " → ").concat(entityById.get(item.object).name, "");
  }
  return item.name;
}
function rowBadge(kind, item) {
  if (kind === "relationships") {
    if (item.review?.decision === "declined") return "Declined by reviewer";
    if (tier(item) === "history") return "Rejected";
    if (tier(item) === "review" && Object.hasOwn(warnings, item.id)) return "Needs evidence review";
    return titleCase(item.status);
  }
  if (kind === "locations") return item.coordinates ? item.category : "Unmapped";
  return item.type;
}
function matchText(kind, item) {
  const names = kind === "relationships" ? [entityById.get(item.subject), entityById.get(item.object)].flatMap(ref => [ref.name, ...(ref.aliases ?? [])]) : item.aliases ?? [];
  const sources = item.evidence.flatMap(evidence => [evidence.source, evidence.locator]);
  return [label(kind, item), item.id, item.type, item.category, item.definition, item.summary, item.scope, item.status, item.reason, rowBadge(kind, item), ...names, ...sources].join(" ").toLocaleLowerCase();
}
const groups = {
  relationships,
  concepts: entities,
  locations
};
const indices = Object.fromEntries(Object.entries(groups).map(([kind, items]) => [kind, new Map(items.map(item => [item.id, matchText(kind, item)]))]));
function filterState() {
  const terms = $("search").value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const filter = $("filter").value;
  const matches = (kind, item) => terms.every(term => indices[kind].get(item.id).includes(term));
  const permits = item => filter === "all" || tier(item) === filter;
  if (geographic) {
    const sites = locations.filter(item => (!filter || "category:" + item.category === filter) && matches("locations", item));
    return {
      rows: sites,
      sites
    };
  }
  const concepts = entities.filter(item => matches("concepts", item));
  const matchingIds = new Set(concepts.map(item => item.id));
  const rels = relationships.filter(item => permits(item) && (state.kind === "relationships" ? matches("relationships", item) : matchingIds.has(item.subject) && matchingIds.has(item.object)));
  return {
    rows: state.kind === "relationships" ? rels : concepts,
    concepts,
    links: rels.filter(item => tier(item) !== "history")
  };
}
function evidenceBlock(item) {
  const block = html("div", undefined, "evidence");
  block.append(html("p", item.source), html("p", "".concat(item.locator, " · Observed ").concat(item.date, ""), "meta"), html("p", "Origin: ".concat(item.origin, ""), "meta"), html("p", item.excerpt));
  return block;
}
function detail() {
  const parent = $("detail");
  parent.replaceChildren();
  $("jump-detail").hidden = !state.selected;
  if (!state.selected) {
    parent.append(html("p", "Select a map item or record to inspect its supporting evidence."));
    if (geographic) addBoundarySources(parent);
    return;
  }
  const {
    kind,
    item
  } = state.selected;
  const heading = html("h3", label(kind, item));
  heading.tabIndex = -1;
  heading.id = "selected-title";
  parent.append(heading, html("span", rowBadge(kind, item), "badge" + (kind === "relationships" && tier(item) !== "supported" ? " review" : "")));
  const details = html("dl");
  const add = (name, value) => {
    if (value !== undefined) details.append(html("dt", name), html("dd", value));
  };
  add("Record ID", item.id);
  if (kind === "relationships") {
    add("Recorded evidence status", titleCase(item.status));
    add("Scope", item.scope);
    add("Reason", item.reason);
  } else if (kind === "concepts") {
    add("Definition", item.definition);
    if (item.aliases?.length) add("Aliases", item.aliases.join(", "));
  } else {
    add("Summary", item.summary);
    add("Latitude, longitude", item.coordinates && "".concat(item.coordinates[1], ", ").concat(item.coordinates[0], ""));
    add("Why unmapped", item.unmappedReason);
  }
  if (!geographic) {
    const review = item.review;
    add("Human review", review ? "".concat(titleCase(review.decision), " · ").concat(review.by, " · ").concat(review.date, " · ").concat(review.note, "") : "Not recorded");
  }
  add("Question for review", item.question);
  parent.append(details);
  if (kind === "relationships") {
    if (Object.hasOwn(warnings, item.id)) parent.append(html("p", warnings[item.id], "notice"));
    if (tier(item) === "history") parent.append(html("p", "Retained for review. This relationship is excluded from the map.", "notice"));
    if (tier(item) === "review") parent.append(html("p", "Shown only for review. This relationship cannot establish a path.", "notice"));
  }
  parent.append(...item.evidence.map(evidenceBlock));
  if (geographic) addBoundarySources(parent);
}
function addBoundarySources(parent) {
  if (!boundaries.length) return;
  const info = html("details");
  info.append(html("summary", "Boundary sources"));
  for (const boundary of boundaries) {
    info.append(html("h3", boundary.name), ...boundary.evidence.map(evidenceBlock));
  }
  parent.append(info);
}
let current;
function select(kind, item, moveFocus = false) {
  state.selected = {
    kind,
    item
  };
  paintMap();
  markSelectedRows();
  detail();
  if (moveFocus) $("selected-title")?.focus();
}
function markSelectedRows() {
  for (const row of $("records").querySelectorAll("button")) {
    row.setAttribute("aria-current", String(state.selected?.kind === state.kind && state.selected.item.id === row.dataset.id));
  }
}
function renderRecords() {
  const count = current.rows.length;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  state.page = Math.min(state.page, pages - 1);
  const start = state.page * pageSize;
  $("matches").textContent = "".concat(count.toLocaleString(), " matching ").concat(count === 1 ? "record" : "records", "");
  $("record-note").textContent = geographic ? "Select a location to inspect its source, including locations without coordinates." : state.kind === "relationships" ? "Select a relationship to inspect its evidence and review status." : "Select a concept to read its definition, aliases and evidence.";
  const list = $("records");
  list.replaceChildren();
  for (const item of current.rows.slice(start, start + pageSize)) {
    const row = html("button", undefined, "record");
    row.type = "button";
    row.dataset.id = item.id;
    row.append(html("span", label(state.kind, item)), html("span", rowBadge(state.kind, item), "badge" + (state.kind === "relationships" && tier(item) !== "supported" ? " review" : "")));
    row.addEventListener("click", () => select(state.kind, item, true));
    const holder = html("li");
    holder.append(row);
    list.append(holder);
  }
  if (!count) list.append(html("li", "No records match these filters.", "record-empty"));
  $("pagination").hidden = pages === 1;
  $("page-status").textContent = "Page ".concat(state.page + 1, " of ").concat(pages, "");
  $("previous").disabled = state.page === 0;
  $("next").disabled = state.page >= pages - 1;
  markSelectedRows();
}
function changePage(offset) {
  state.page += offset;
  renderRecords();
  if (document.activeElement === document.body || document.activeElement?.disabled) {
    const alternative = offset < 0 ? $("next") : $("previous");
    alternative.focus();
  }
}
function mapControl(group, name, key, active, action) {
  group.setAttribute("role", "button");
  group.setAttribute("tabindex", "0");
  group.setAttribute("aria-label", name);
  group.setAttribute("aria-pressed", String(active));
  group.dataset.mapKey = key;
  const activate = () => {
    action();
    // Redrawing SVG replaces the activated control.
    Array.from($("map").querySelectorAll("[data-map-key]")).find(element => element.dataset.mapKey === key)?.focus({
      preventScroll: true
    });
  };
  group.addEventListener("click", activate);
  group.addEventListener("keydown", event => {
    if (["Enter", " "].includes(event.key)) {
      event.preventDefault();
      activate();
    }
  });
}
function graphSubset() {
  const links = current.links;
  const byId = new Map();
  for (const link of links) {
    for (const id of new Set([link.subject, link.object])) {
      if (!byId.has(id)) byId.set(id, []);
      byId.get(id).push(link);
    }
  }
  let ids = [...byId.keys()];
  if (state.kind === "concepts" || !links.length && !$("search").value && $("filter").value === "supported") {
    ids = [...new Set([...ids, ...current.concepts.map(item => item.id)])];
  }
  const available = ids.length;
  if (available > graphLimit) {
    const selected = state.selected;
    const initial = selected?.kind === "relationships" ? [selected.item.subject, selected.item.object] : selected?.kind === "concepts" ? [selected.item.id] : [];
    const seen = new Set(initial.filter(id => ids.includes(id)));
    const ranked = ids.slice().sort((a, b) => (byId.get(b)?.length ?? 0) - (byId.get(a)?.length ?? 0));
    for (const seed of ranked) {
      if (!seen.size) seen.add(seed);
      for (const id of seen) {
        for (const edge of byId.get(id) ?? []) {
          if (seen.size >= graphLimit) break;
          seen.add(edge.subject === id ? edge.object : edge.subject);
        }
      }
      if (seen.size >= graphLimit) break;
      seen.add(seed);
    }
    ids = [...seen];
  }
  const included = new Set(ids);
  const visible = links.filter(edge => included.has(edge.subject) && included.has(edge.object));
  return {
    ids,
    visible,
    available
  };
}
function layout(ids, links) {
  const positions = new Map();
  if (!links.length) {
    const columns = Math.min(3, Math.ceil(Math.sqrt(ids.length)));
    ids.forEach((id, index) => positions.set(id, [(index % columns + 1) * 760 / (columns + 1), (Math.floor(index / columns) + 1) * 420 / (Math.ceil(ids.length / columns) + 1)]));
    return positions;
  }
  const incoming = new Map(ids.map(id => [id, 0]));
  const outgoing = new Map(ids.map(id => [id, []]));
  for (const {
    subject,
    object
  } of links) {
    if (subject === object) continue;
    outgoing.get(subject).push(object);
    incoming.set(object, incoming.get(object) + 1);
  }
  const rank = new Map(ids.map(id => [id, 0]));
  const pending = new Set(ids);
  while (pending.size) {
    // A cycle has no root. Starting at its first remaining node retains every arrow.
    const id = [...pending].find(key => incoming.get(key) === 0) ?? pending.values().next().value;
    pending.delete(id);
    for (const target of outgoing.get(id)) {
      if (!pending.has(target)) continue;
      rank.set(target, Math.max(rank.get(target), rank.get(id) + 1));
      incoming.set(target, incoming.get(target) - 1);
    }
  }
  const max = Math.max(...rank.values());
  const columns = Math.min(4, max + 1);
  const lanes = Array.from({
    length: columns
  }, () => []);
  ids.forEach(id => lanes[max ? Math.round(rank.get(id) * (columns - 1) / max) : 0].push(id));
  lanes.forEach((lane, column) => lane.forEach((id, index) => positions.set(id, [columns === 1 ? 380 : 94 + 572 * column / (columns - 1), 35 + (index + 1) * 350 / (lane.length + 1)])));
  return positions;
}
function drawEdges(map, links, positions) {
  const defs = svg("defs", {});
  for (const edgeTier of ["supported", "tentative"]) {
    const marker = svg("marker", {
      id: edgeTier + "-tip",
      viewBox: "0 0 10 10",
      refX: 9,
      refY: 5,
      markerWidth: 6,
      markerHeight: 6,
      orient: "auto-start-reverse"
    });
    marker.append(svg("path", {
      d: "M 0 0 L 10 5 L 0 10 Z",
      fill: edgeTier === "supported" ? "#236d67" : "#955218"
    }));
    defs.append(marker);
  }
  map.append(defs);
  const parallelGroups = new Map();
  for (const link of links) {
    const pair = [link.subject, link.object].sort().join(":");
    if (!parallelGroups.has(pair)) parallelGroups.set(pair, []);
    parallelGroups.get(pair).push(link);
  }
  const labelCandidates = [];
  const ports = new Map();
  for (const side of ["subject", "object"]) {
    const groups = new Map();
    const other = side === "subject" ? "object" : "subject";
    for (const edge of links) {
      const x = positions.get(edge[side])[0];
      const direction = Math.sign(positions.get(edge[other])[0] - x);
      if (!direction) continue;
      const key = edge[side] + ":" + direction;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(edge);
    }
    for (const group of groups.values()) {
      group.sort((a, b) => positions.get(a[other])[1] - positions.get(b[other])[1]);
      group.forEach((edge, index) => ports.set(edge.id + ":" + side, (index - (group.length - 1) / 2) * Math.min(13, 30 / group.length)));
    }
  }
  for (const bundle of parallelGroups.values()) {
    bundle.forEach((edge, index) => {
      const [x1, y1] = positions.get(edge.subject);
      const [x2, y2] = positions.get(edge.object);
      const offset = (index - (bundle.length - 1) / 2) * Math.min(28, 120 / bundle.length);
      const self = edge.subject === edge.object;
      const direction = Math.sign(x2 - x1 || y2 - y1) || 1;
      let path, lx, ly;
      if (self) {
        const rise = 44 + index * 12;
        path = "M ".concat(x1 - 44, " ").concat(y1 - 18, " C ").concat(x1 - 63, " ").concat(y1 - rise, ", ").concat(x1 + 63, " ").concat(y1 - rise, ", ").concat(x1 + 44, " ").concat(y1 - 18, "");
        lx = x1;
        ly = y1 - rise + 6;
      } else if (x1 === x2) {
        const bend = x1 + (x1 > 570 ? -1 : 1) * (92 + offset);
        path = "M ".concat(x1 + (x1 > 570 ? -68 : 68), " ").concat(y1, " C ").concat(bend, " ").concat(y1, ", ").concat(bend, " ").concat(y2, ", ").concat(x2 + (x1 > 570 ? -68 : 68), " ").concat(y2, "");
        lx = bend;
        ly = (y1 + y2) / 2 + offset * .25;
      } else {
        const start = x1 + 68 * direction,
          end = x2 - 68 * direction;
        const sourceY = y1 + (ports.get(edge.id + ":subject") ?? 0);
        const targetY = y2 + (ports.get(edge.id + ":object") ?? 0);
        lx = (start + end) / 2;
        path = "M ".concat(start, " ").concat(sourceY, " C ").concat(lx, " ").concat(sourceY + offset, ", ").concat(lx, " ").concat(targetY + offset, ", ").concat(end, " ").concat(targetY, "");
        ly = (sourceY + targetY) / 2 + offset * .75;
      }
      const tentative = tier(edge) !== "supported";
      const active = state.selected?.kind === "relationships" && state.selected.item.id === edge.id;
      const line = svg("path", {
        d: path,
        class: "edge" + (tentative ? " tentative" : "") + (active ? " active" : ""),
        "marker-end": "url(#".concat(tentative ? "tentative" : "supported", "-tip)"),
        "aria-hidden": "true"
      });
      map.append(line);
      if (links.length <= 12 || active) labelCandidates.push({
        edge,
        lx,
        ly,
        self,
        active
      });
    });
  }
  const occupied = [...positions.values()].map(([x, y]) => [x - 70, y - 25, x + 70, y + 25]);
  labelCandidates.sort((a, b) => Number(b.active) - Number(a.active));
  for (const {
    edge,
    lx,
    ly,
    self
  } of labelCandidates) {
    const name = shorten(edge.predicate, 18);
    const width = Math.max(33, name.length * 7.4 + 13);
    const x = Math.min(756 - width / 2, Math.max(4 + width / 2, lx));
    const distance = self ? [0, -25, 25, -48, 48] : [-16, 16, -32, 32, -49, 49, -68, 68, -87, 87];
    const y = distance.map(offset => ly + offset).find(candidate => {
      if (candidate < 13 || candidate > 407) return false;
      return occupied.every(([left, top, right, bottom]) => x + width / 2 + 2 < left || x - width / 2 - 2 > right || candidate + 12 < top || candidate - 12 > bottom);
    });
    if (y === undefined) continue;
    occupied.push([x - width / 2, y - 11, x + width / 2, y + 11]);
    if (Math.abs(y - ly) > 27) {
      map.append(svg("line", {
        x1: lx,
        y1: ly,
        x2: x,
        y2: y,
        stroke: "#6d8794",
        "stroke-dasharray": "2 3",
        "aria-hidden": "true"
      }));
    }
    map.append(svg("rect", {
      x: x - width / 2,
      y: y - 11,
      width,
      height: 22,
      rx: 6,
      class: "edge-label-bg",
      "aria-hidden": "true"
    }), svg("text", {
      x,
      y: y + 4,
      "text-anchor": "middle",
      class: "edge-label",
      "aria-hidden": "true"
    }, name));
  }
}
function ontologyMap(map) {
  const {
    ids,
    visible,
    available
  } = graphSubset();
  const positions = layout(ids, visible);
  drawEdges(map, visible, positions);
  for (const id of ids) {
    const item = entityById.get(id);
    const [x, y] = positions.get(id);
    const group = svg("g", {
      class: "node",
      transform: "translate(".concat(x, ",").concat(y, ")")
    });
    const selected = state.selected?.kind === "concepts" && state.selected.item.id === id;
    mapControl(group, "Concept: ".concat(item.name, ""), id, selected, () => select("concepts", item));
    group.append(svg("rect", {
      x: -68,
      y: -23,
      rx: 8,
      width: 136,
      height: 46
    }), svg("text", {
      x: -57,
      y: -2
    }, shorten(item.name, 14)), svg("text", {
      x: -57,
      y: 14,
      class: "type"
    }, shorten(titleCase(item.type), 17)));
    map.append(group);
  }
  const scope = available > ids.length ? "Showing ".concat(ids.length, " of ").concat(available, " concepts. Select a record to focus its neighborhood.") : "Select a concept to read its definition, or a relationship below to inspect its evidence.";
  $("map-note").textContent = scope;
  $("map-empty").hidden = ids.length > 0;
  $("map-empty").textContent = "No concepts or current connections to draw in this view. Check the filters or browse Concepts.";
}
function longitudeDelta(from, to) {
  return (to - from + 540) % 360 - 180;
}
function geographyMap(map) {
  const placed = current.sites.filter(item => item.coordinates);
  const outlines = boundaries.flatMap(({
    geometry
  }) => geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates);
  const all = [...placed.map(site => site.coordinates), ...outlines.flat(2)];
  $("map-note").textContent = "".concat(placed.length, " plotted · ").concat(current.sites.length - placed.length, " unmapped");
  $("map-empty").hidden = all.length > 0;
  $("map-empty").textContent = "No coordinates to plot in this view. Check the filters or inspect unmapped records.";
  if (!all.length) return;
  // Place the longitude seam in the largest gap between supplied coordinates.
  const meridians = [...new Set(all.map(([longitude]) => (longitude + 360) % 360))].sort((a, b) => a - b);
  let seam = meridians[0],
    largestGap = -1;
  meridians.forEach((longitude, index) => {
    const next = meridians[index + 1] ?? meridians[0] + 360;
    if (next - longitude > largestGap) {
      largestGap = next - longitude;
      seam = (longitude + (next - longitude) / 2) % 360;
    }
  });
  const eastOfSeam = longitude => (longitudeDelta(seam, longitude) + 360) % 360;
  const bounds = all.reduce(([west, south, east, north], [longitude, latitude]) => {
    const adjusted = eastOfSeam(longitude);
    return [Math.min(west, adjusted), Math.min(south, latitude), Math.max(east, adjusted), Math.max(north, latitude)];
  }, [Infinity, Infinity, -Infinity, -Infinity]);
  const [west, south, east, north] = bounds;
  const horizontal = Math.max(.05, Math.cos((north + south) * Math.PI / 360));
  const scale = Math.min(540 / Math.max(.0001, (east - west) * horizontal), 290 / Math.max(.0001, north - south));
  const project = ([longitude, latitude]) => [380 + (eastOfSeam(longitude) - (west + east) / 2) * horizontal * scale, 210 + ((north + south) / 2 - latitude) * scale];
  for (const polygon of outlines) {
    const path = polygon.map(ring => ring.map((point, index) => (index ? "L " : "M ") + project(point).join(" ")).join(" ") + " Z").join(" ");
    map.append(svg("path", {
      d: path,
      class: "boundary-shape",
      "aria-hidden": "true"
    }));
  }
  const positions = new Map();
  for (const item of placed) {
    const projected = project(item.coordinates);
    const key = projected.map(value => value.toFixed(3)).join(",");
    if (!positions.has(key)) positions.set(key, {
      projected,
      items: []
    });
    positions.get(key).items.push(item);
  }
  for (const {
    projected: [x, y],
    items
  } of positions.values()) {
    const item = items.find(candidate => state.selected?.kind === "locations" && state.selected.item.id === candidate.id) ?? items[0];
    const active = state.selected?.kind === "locations" && state.selected.item.id === item.id;
    const group = svg("g", {
      class: "pin",
      transform: "translate(".concat(x, ",").concat(y, ")")
    });
    const name = items.length === 1 ? item.name : "".concat(items.length, " locations here · ").concat(item.name, "");
    mapControl(group, "Location: ".concat(name, ""), items[0].id, active, () => {
      const target = active ? items[(items.indexOf(item) + 1) % items.length] : item;
      select("locations", target);
    });
    const left = x > 490;
    const pinLabel = shorten(items.length === 1 ? item.name : "".concat(items.length, " locations"), 22);
    const labelEdge = 20 + pinLabel.length * 9;
    group.append(svg("rect", {
      x: left ? -labelEdge : -21,
      y: -31,
      width: labelEdge + 21,
      height: 52,
      fill: "transparent",
      class: "pin-target"
    }), svg("circle", {
      r: 10
    }), svg("text", {
      x: left ? -16 : 16,
      y: -12,
      "text-anchor": left ? "end" : "start"
    }, pinLabel));
    map.append(group);
  }
}
function paintMap() {
  const canvas = $("map");
  canvas.replaceChildren(svg("title", {}, geographic ? "Location map" : "Directed relationship map"));
  if (geographic) geographyMap(canvas);else ontologyMap(canvas);
}
function applyView() {
  const width = fallbackView[2] / state.magnification;
  const height = fallbackView[3] / state.magnification;
  const clamp = (value, half, full) => Math.min(full - half, Math.max(half, value));
  const x = clamp(state.center[0], width / 2, 760);
  const y = clamp(state.center[1], height / 2, 420);
  state.center = [x, y];
  $("viewport").dataset.zoomed = String(state.magnification > 1);
  $("map").setAttribute("viewBox", [x - width / 2, y - height / 2, width, height].join(" "));
  $("zoom-in").disabled = state.magnification >= 3;
  $("zoom-out").disabled = state.magnification === 1;
}
function fit(fitted = false) {
  const viewport = $("viewport");
  viewport.dataset.fitted = String(fitted);
  viewport.scrollLeft = 0;
  state.magnification = 1;
  state.center = [380, 210];
  applyView();
}
function render({
  selectInitial = false
} = {}) {
  state.page = 0;
  current = filterState();
  if (state.selected && (state.selected.kind !== state.kind || !current.rows.includes(state.selected.item))) state.selected = null;
  if (selectInitial && state.kind === "relationships" && current.rows.length) {
    state.selected = {
      kind: state.kind,
      item: current.rows[0]
    };
  }
  fit();
  paintMap();
  renderRecords();
  detail();
}
function changeKind(kind, selectInitial = false) {
  state.kind = kind;
  $("concepts").setAttribute("aria-pressed", String(kind === "concepts"));
  $("relationships").setAttribute("aria-pressed", String(kind === "relationships"));
  render({
    selectInitial
  });
}
function initialize() {
  document.title = data.title;
  $("mode-label").textContent = (data.fictional ? "Fictional example · " : "") + (geographic ? "Location dashboard" : "Ontology dashboard");
  $("report-title").textContent = data.title;
  $("scope").textContent = data.scope;
  $("coverage").textContent = data.coverage;
  $("map-heading").textContent = geographic ? "Location map" : "Relationship map";
  $("search").placeholder = geographic ? "Name, category or source" : "Concept, alias, claim or source";
  const plotted = locations.filter(item => item.coordinates).length;
  const totals = geographic ? [["Locations", locations.length], ["Plotted", plotted], ["Unmapped", locations.length - plotted]] : [["Concepts", entities.length], ["Supported links", relationships.filter(item => tier(item) === "supported").length], ["Links to review", relationships.filter(item => tier(item) === "review").length]];
  for (const [name, count] of totals) {
    const stat = html("div", undefined, "stat");
    stat.append(html("strong", count.toLocaleString()), html("span", name));
    $("summary").append(stat);
  }
  const legend = geographic ? [["place", "Supplied coordinate"], ...(boundaries.length ? [["boundary", "Supplied boundary"]] : []), ["plain", "Offline coordinate map"]] : [["supported", "Supported relationship"], ["tentative", "Under review · tentative"]];
  for (const [className, title] of legend) {
    const item = html("span", undefined, "legend-item");
    if (className !== "plain") item.append(html("span", undefined, "legend-swatch " + className));
    item.append(document.createTextNode(title));
    $("legend").append(item);
  }
  const filter = $("filter");
  if (geographic) {
    $("record-switch").hidden = true;
    $("filter-text").textContent = "Category";
    filter.append(option("", "All categories"), ...Array.from(new Set(locations.map(item => item.category))).sort().map(name => option("category:" + name, name)));
    // Prefix category values to distinguish a real category named "all".
  } else {
    $("filter-text").textContent = "Evidence";
    filter.append(option("supported", "Supported links"), option("review", "Links under review"), option("all", "All records"), option("history", "Rejected or declined"));
    $("relationships").setAttribute("aria-pressed", "true");
  }
  const defaultFilter = filter.value;
  $("search").addEventListener("input", render);
  filter.addEventListener("change", render);
  $("reset").addEventListener("click", () => {
    $("search").value = "";
    filter.value = defaultFilter;
    state.selected = null;
    changeKind(geographic ? "locations" : "relationships", true);
  });
  $("concepts").addEventListener("click", () => changeKind("concepts"));
  $("relationships").addEventListener("click", () => changeKind("relationships"));
  $("previous").addEventListener("click", () => changePage(-1));
  $("next").addEventListener("click", () => changePage(1));
  $("zoom-in").addEventListener("click", () => {
    state.magnification = Math.min(3, state.magnification * 1.35);
    applyView();
    if ($("zoom-in").disabled) $("fit").focus();
  });
  $("zoom-out").addEventListener("click", () => {
    state.magnification = Math.max(1, state.magnification / 1.35);
    if (state.magnification < 1.01) state.magnification = 1;
    applyView();
    if ($("zoom-out").disabled) $("zoom-in").focus();
  });
  $("fit").addEventListener("click", () => fit(true));
  $("jump-detail").addEventListener("click", event => {
    event.preventDefault();
    $("selected-title")?.focus();
  });
  const viewport = $("viewport");
  viewport.addEventListener("keydown", event => {
    const deltas = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    };
    if (!Object.hasOwn(deltas, event.key) || state.magnification === 1) return;
    event.preventDefault();
    const [dx, dy] = deltas[event.key];
    state.center = [state.center[0] + dx * 45, state.center[1] + dy * 45];
    applyView();
  });
  let drag = null;
  const canvas = $("map");
  canvas.addEventListener("pointerdown", event => {
    if (state.magnification === 1 || event.button !== 0 || event.target.closest("[role='button']")) return;
    const transform = canvas.getScreenCTM();
    if (!transform?.a) return;
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      center: state.center.slice(),
      scale: transform.a
    };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId) return;
    state.center = [drag.center[0] - (event.clientX - drag.x) / drag.scale, drag.center[1] - (event.clientY - drag.y) / drag.scale];
    applyView();
  });
  canvas.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  render({
    selectInitial: true
  });
  $("app").hidden = false;
}
initialize();
