class v extends t {
    constructor(e) {
      super(e), this.active = !1, this.element = this.createElement(), this.containerElement = this.createContainerElement(), this.external = !1;
    }
    initialize() {
      this.initializeElement();
    }
    createElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-footer"), e;
    }
    createContainerElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-footer-contents"), this.element.appendChild(e), e;
    }
    initializeElement() {
      if (this.table.options.footerElement) if ("string" == typeof this.table.options.footerElement) "<" === this.table.options.footerElement[0] ? this.containerElement.innerHTML = this.table.options.footerElement : (this.external = !0, this.containerElement = document.querySelector(this.table.options.footerElement));else this.element = this.table.options.footerElement;
    }
    getElement() {
      return this.element;
    }
    append(e) {
      this.activate(), this.containerElement.appendChild(e), this.table.rowManager.adjustTableSize();
    }
    prepend(e) {
      this.activate(), this.element.insertBefore(e, this.element.firstChild), this.table.rowManager.adjustTableSize();
    }
    remove(e) {
      e.parentNode.removeChild(e), this.deactivate();
    }
    deactivate(e) {
      this.element.firstChild && !e || (this.external || this.element.parentNode.removeChild(this.element), this.active = !1);
    }
    activate() {
      this.active || (this.active = !0, this.external || (this.table.element.appendChild(this.getElement()), this.table.element.style.display = ""));
    }
    redraw() {
      this.dispatch("footer-redraw");
    }
  }
  class w extends t {
    constructor(e) {
      super(e), this.el = null, this.abortClasses = ["tabulator-headers", "tabulator-table"], this.previousTargets = {}, this.listeners = ["click", "dblclick", "contextmenu", "mouseenter", "mouseleave", "mouseover", "mouseout", "mousemove", "mouseup", "mousedown", "touchstart", "touchend"], this.componentMap = {
        "tabulator-cell": "cell",
        "tabulator-row": "row",
        "tabulator-group": "group",
        "tabulator-col": "column"
      }, this.pseudoTrackers = {
        row: {
          subscriber: null,
          target: null
        },
        cell: {
          subscriber: null,
          target: null
        },
        group: {
          subscriber: null,
          target: null
        },
        column: {
          subscriber: null,
          target: null
        }
      }, this.pseudoTracking = !1;
    }
    initialize() {
      this.el = this.table.element, this.buildListenerMap(), this.bindSubscriptionWatchers();
    }
    buildListenerMap() {
      var e = {};
      this.listeners.forEach(t => {
        e[t] = {
          handler: null,
          components: []
        };
      }), this.listeners = e;
    }
    bindPseudoEvents() {
      Object.keys(this.pseudoTrackers).forEach(e => {
        this.pseudoTrackers[e].subscriber = this.pseudoMouseEnter.bind(this, e), this.subscribe(e + "-mouseover", this.pseudoTrackers[e].subscriber);
      }), this.pseudoTracking = !0;
    }
    pseudoMouseEnter(e, t, i) {
      this.pseudoTrackers[e].target !== i && (this.pseudoTrackers[e].target && this.dispatch(e + "-mouseleave", t, this.pseudoTrackers[e].target), this.pseudoMouseLeave(e, t), this.pseudoTrackers[e].target = i, this.dispatch(e + "-mouseenter", t, i));
    }
    pseudoMouseLeave(e, t) {
      var i = Object.keys(this.pseudoTrackers),
        s = {
          row: ["cell"],
          cell: ["row"]
        };
      (i = i.filter(t => {
        var i = s[e];
        return t !== e && (!i || i && !i.includes(t));
      })).forEach(e => {
        var i = this.pseudoTrackers[e].target;
        this.pseudoTrackers[e].target && (this.dispatch(e + "-mouseleave", t, i), this.pseudoTrackers[e].target = null);
      });
    }
    bindSubscriptionWatchers() {
      var e = Object.keys(this.listeners),
        t = Object.values(this.componentMap);
      for (let i of t) for (let t of e) {
        let e = i + "-" + t;
        this.subscriptionChange(e, this.subscriptionChanged.bind(this, i, t));
      }
      this.subscribe("table-destroy", this.clearWatchers.bind(this));
    }
    subscriptionChanged(e, t, i) {
      var s = this.listeners[t].components,
        o = s.indexOf(e),
        n = !1;
      i ? -1 === o && (s.push(e), n = !0) : this.subscribed(e + "-" + t) || o > -1 && (s.splice(o, 1), n = !0), "mouseenter" !== t && "mouseleave" !== t || this.pseudoTracking || this.bindPseudoEvents(), n && this.updateEventListeners();
    }
    updateEventListeners() {
      for (let e in this.listeners) {
        let t = this.listeners[e];
        t.components.length ? t.handler || (t.handler = this.track.bind(this, e), this.el.addEventListener(e, t.handler)) : t.handler && (this.el.removeEventListener(e, t.handler), t.handler = null);
      }
    }
    track(e, t) {
      var i = t.composedPath && t.composedPath() || t.path,
        s = this.findTargets(i);
      s = this.bindComponents(e, s), this.triggerEvents(e, t, s), !this.pseudoTracking || "mouseover" != e && "mouseleave" != e || Object.keys(s).length || this.pseudoMouseLeave("none", t);
    }
    findTargets(e) {
      var t = {};
      let i = Object.keys(this.componentMap);
      for (let s of e) {
        let e = s.classList ? [...s.classList] : [];
        if (e.filter(e => this.abortClasses.includes(e)).length) break;
        let o = e.filter(e => i.includes(e));
        for (let e of o) t[this.componentMap[e]] || (t[this.componentMap[e]] = s);
      }
      return t.group && t.group === t.row && delete t.row, t;
    }
    bindComponents(e, t) {
      var i = Object.keys(t).reverse(),
        s = this.listeners[e],
        o = {},
        n = {},
        r = {};
      for (let e of i) {
        let i,
          n = t[e],
          a = this.previousTargets[e];
        if (a && a.target === n) i = a.component;else switch (e) {
          case "row":
          case "group":
            if (s.components.includes("row") || s.components.includes("cell") || s.components.includes("group")) {
              i = this.table.rowManager.getVisibleRows(!0).find(e => e.getElement() === n), t.row && t.row.parentNode && t.row.parentNode.closest(".tabulator-row") && (t[e] = !1);
            }
            break;
          case "column":
            s.components.includes("column") && (i = this.table.columnManager.findColumn(n));
            break;
          case "cell":
            s.components.includes("cell") && (o.row instanceof p ? i = o.row.findCell(n) : t.row && console.warn("Event Target Lookup Error - The row this cell is attached to cannot be found, has the table been reinitialized without being destroyed first?"));
        }
        i && (o[e] = i, r[e] = {
          target: n,
          component: i
        });
      }
      return this.previousTargets = r, Object.keys(t).forEach(e => {
        let t = o[e];
        n[e] = t;
      }), n;
    }
    triggerEvents(e, t, i) {
      var s = this.listeners[e];
      for (let o in i) i[o] && s.components.includes(o) && this.dispatch(o + "-" + e, t, i[o]);
    }
    clearWatchers() {
      for (let e in this.listeners) {
        let t = this.listeners[e];
        t.handler && (this.el.removeEventListener(e, t.handler), t.handler = null);
      }
    }
  }
  class C {
    constructor(e) {
      this.table = e, this.bindings = {};
    }
    bind(e, t, i) {
      this.bindings[e] || (this.bindings[e] = {}), this.bindings[e][t] ? console.warn("Unable to bind component handler, a matching function name is already bound", e, t, i) : this.bindings[e][t] = i;
    }
    handle(e, t, i) {
      if (this.bindings[e] && this.bindings[e][i] && "function" == typeof this.bindings[e][i].bind) return this.bindings[e][i].bind(null, t);
      "then" === i || "string" != typeof i || i.startsWith("_") || this.table.options.debugInvalidComponentFuncs && console.error("The " + e + " component does not have a " + i + " function, have you checked that you have the correct Tabulator module installed?");
    }
  }
  class E extends t {
    constructor(e) {
      super(e), this.requestOrder = 0, this.loading = !1;
    }
    initialize() {}
    load(e, t, i, s, o, n) {
      var r = ++this.requestOrder;
      return this.table.destroyed ? Promise.resolve() : (this.dispatchExternal("dataLoading", e), !e || 0 != e.indexOf("{") && 0 != e.indexOf("[") || (e = JSON.parse(e)), this.confirm("data-loading", [e, t, i, o]) ? (this.loading = !0, o || this.alertLoader(), t = this.chain("data-params", [e, i, o], t || {}, t || {}), t = this.mapParams(t, this.table.options.dataSendParams), this.chain("data-load", [e, t, i, o], !1, Promise.resolve([])).then(e => {
        if (this.table.destroyed) console.warn("Data Load Response Blocked - Table has been destroyed");else {
          Array.isArray(e) || "object" != typeof e || (e = this.mapParams(e, this.objectInvert(this.table.options.dataReceiveParams)));
          var t = this.chain("data-loaded", [e], null, e);
          r == this.requestOrder ? (this.clearAlert(), !1 !== t && (this.dispatchExternal("dataLoaded", t), this.table.rowManager.setData(t, s, void 0 === n ? !s : n))) : console.warn("Data Load Response Blocked - An active data load request was blocked by an attempt to change table data while the request was being made");
        }
      }).catch(e => {
        console.error("Data Load Error: ", e), this.dispatchExternal("dataLoadError", e), o || this.alertError(), setTimeout(() => {
          this.clearAlert();
        }, this.table.options.dataLoaderErrorTimeout);
      }).finally(() => {
        this.loading = !1;
      })) : (this.dispatchExternal("dataLoaded", e), e || (e = []), this.table.rowManager.setData(e, s, void 0 === n ? !s : n), Promise.resolve()));
    }
    mapParams(e, t) {
      var i = {};
      for (let s in e) i[t.hasOwnProperty(s) ? t[s] : s] = e[s];
      return i;
    }
    objectInvert(e) {
      var t = {};
      for (let i in e) t[e[i]] = i;
      return t;
    }
    blockActiveLoad() {
      this.requestOrder++;
    }
    alertLoader() {
      ("function" == typeof this.table.options.dataLoader ? this.table.options.dataLoader() : this.table.options.dataLoader) && this.table.alertManager.alert(this.table.options.dataLoaderLoading || this.langText("data|loading"));
    }
    alertError() {
      this.table.alertManager.alert(this.table.options.dataLoaderError || this.langText("data|error"), "error");
    }
    clearAlert() {
      this.table.alertManager.clear();
    }
  }
  class y {
    constructor(e, t, i) {
      this.table = e, this.events = {}, this.optionsList = t || {}, this.subscriptionNotifiers = {}, this.dispatch = i ? this._debugDispatch.bind(this) : this._dispatch.bind(this), this.debug = i;
    }
    subscriptionChange(e, t) {
      this.subscriptionNotifiers[e] || (this.subscriptionNotifiers[e] = []), this.subscriptionNotifiers[e].push(t), this.subscribed(e) && this._notifySubscriptionChange(e, !0);
    }
    subscribe(e, t) {
      this.events[e] || (this.events[e] = []), this.events[e].push(t), this._notifySubscriptionChange(e, !0);
    }
    unsubscribe(e, t) {
      var i;
      if (this.events[e]) {
        if (t) {
          if (!((i = this.events[e].findIndex(e => e === t)) > -1)) return void console.warn("Cannot remove event, no matching event found:", e, t);
          this.events[e].splice(i, 1);
        } else delete this.events[e];
        this._notifySubscriptionChange(e, !1);
      } else console.warn("Cannot remove event, no events set on:", e);
    }
    subscribed(e) {
      return this.events[e] && this.events[e].length;
    }
    _notifySubscriptionChange(e, t) {
      var i = this.subscriptionNotifiers[e];
      i && i.forEach(e => {
        e(t);
      });
    }
    _dispatch(e, ...t) {
      const i = this.events[e],
        s = i?.length;
      if (s) {
        const e = i[0].apply(this.table, t);
        for (let e = 1; e < s; e++) i[e].apply(this.table, t);
        return e;
      }
    }
    _debugDispatch(e, ...t) {
      if (!0 === this.debug || this.debug.includes(e)) {
        const i = ["ExternalEvent:" + e, ...t];
        console.log(...i);
      }
      return this._dispatch(e, ...t);
    }
  }
  class R {
    constructor(e) {
      this.events = {}, this.subscriptionNotifiers = {}, this.dispatch = e ? this._debugDispatch.bind(this) : this._dispatch.bind(this), this.chain = e ? this._debugChain.bind(this) : this._chain.bind(this), this.confirm = e ? this._debugConfirm.bind(this) : this._confirm.bind(this), this.debug = e;
    }
    subscriptionChange(e, t) {
      this.subscriptionNotifiers[e] || (this.subscriptionNotifiers[e] = []), this.subscriptionNotifiers[e].push(t), this.subscribed(e) && this._notifySubscriptionChange(e, !0);
    }
    subscribe(e, t, i = 1e4) {
      this.events[e] || (this.events[e] = []), this.events[e].push({
        callback: t,
        priority: i
      }), this.events[e].sort((e, t) => e.priority - t.priority), this._notifySubscriptionChange(e, !0);
    }
    unsubscribe(e, t) {
      var i;
      if (this.events[e]) {
        if (t) {
          if (!((i = this.events[e].findIndex(e => e.callback === t)) > -1)) return void console.warn("Cannot remove event, no matching event found:", e, t);
          this.events[e].splice(i, 1);
        }
        this._notifySubscriptionChange(e, !1);
      } else console.warn("Cannot remove event, no events set on:", e);
    }
    subscribed(e) {
      return this.events[e] && this.events[e].length;
    }
    _chain(e, t, i, s) {
      const o = this.events[e];
      if (o && o.length) {
        Array.isArray(t) || (t = [t]);
        const e = t.slice(),
          s = e.length;
        let n = i;
        for (let t = 0; t < o.length; t++) e[s] = n, n = o[t].callback.apply(this, e);
        return n;
      }
      return "function" == typeof s ? s() : s;
    }
    _confirm(e, t) {
      var i = !1;
      return Array.isArray(t) || (t = [t]), this.subscribed(e) && this.events[e].forEach((e, s) => {
        e.callback.apply(this, t) && (i = !0);
      }), i;
    }
    _notifySubscriptionChange(e, t) {
      var i = this.subscriptionNotifiers[e];
      i && i.forEach(e => {
        e(t);
      });
    }
    _dispatch(e, ...t) {
      const i = this.events[e];
      if (i) for (const e of i) e.callback.apply(this, t);
    }
    _debugDispatch(e, ...t) {
      if (!0 === this.debug || this.debug.includes(e)) {
        const i = ["InternalEvent:" + e, ...t];
        console.log(...i);
      }
      return this._dispatch(e, ...t);
    }
    _debugChain(e, t, i, s) {
      if (!0 === this.debug || this.debug.includes(e)) {
        const o = ["InternalEvent:" + e, t, i, s];
        console.log(...o);
      }
      return this._chain(e, t, i, s);
    }
    _debugConfirm(e, t) {
      if (!0 === this.debug || this.debug.includes(e)) {
        const i = ["InternalEvent:" + e, t];
        console.log(...i);
      }
      return this._confirm(e, t);
    }
  }
  class x extends t {
    constructor(e) {
      super(e);
    }
    _warnUser() {
      this.options("debugDeprecation") && console.warn(...arguments);
    }
    check(e, t, i) {
      var s = "";
      return void 0 === this.options(e) || (s = "Deprecated Setup Option - Use of the %c" + e + "%c option is now deprecated", t ? (s = s + ", Please use the %c" + t + "%c option instead", this._warnUser(s, "font-weight: bold;", "font-weight: normal;", "font-weight: bold;", "font-weight: normal;"), i && (this.table.options[t] = this.table.options[e])) : this._warnUser(s, "font-weight: bold;", "font-weight: normal;"), !1);
    }
    checkMsg(e, t) {
      return void 0 === this.options(e) || (this._warnUser("%cDeprecated Setup Option - Use of the %c" + e + " %c option is now deprecated, " + t, "font-weight: normal;", "font-weight: bold;", "font-weight: normal;"), !1);
    }
    msg(e) {
      this._warnUser(e);
    }
  }
  class T extends t {
    constructor(e) {
      super(e), this.deps = {}, this.props = {};
    }
    initialize() {
      this.deps = Object.assign({}, this.options("dependencies"));
    }
    lookup(e, t, i) {
      if (!Array.isArray(e)) return t ? this.lookupProp(e, t, i) : this.lookupKey(e, i);
      for (const i of e) {
        var s = this.lookup(i, t, !0);
        if (s) break;
      }
      if (s) return s;
      this.error(e);
    }
    lookupProp(e, t, i) {
      var s;
      return this.props[e] && this.props[e][t] ? this.props[e][t] : (s = this.lookupKey(e, i)) ? (this.props[e] || (this.props[e] = {}), this.props[e][t] = s[t] || s, this.props[e][t]) : void 0;
    }
    lookupKey(e, t) {
      var i;
      return this.deps[e] ? i = this.deps[e] : window[e] ? (this.deps[e] = window[e], i = this.deps[e]) : t || this.error(e), i;
    }
    error(e) {
      console.error("Unable to find dependency", e, "Please check documentation and ensure you have imported the required library into your project");
    }
  }
  let k = class e extends t {
    constructor(e, t, i) {
      super(e), this.element = t, this.container = this._lookupContainer(), this.parent = i, this.reversedX = !1, this.childPopup = null, this.blurable = !1, this.blurCallback = null, this.blurEventsBound = !1, this.renderedCallback = null, this.offset = {
        top: null,
        right: null,
        bottom: null,
        left: null
      }, this.visible = !1, this.hideable = !0, this.element.classList.add("tabulator-popup-container"), this.blurEvent = this.hide.bind(this, !1), this.escEvent = this._escapeCheck.bind(this), this.destroyBinding = this.tableDestroyed.bind(this), this.destroyed = !1;
    }
    tableDestroyed() {
      this.destroyed = !0, this.hide(!0);
    }
    _lookupContainer() {
      var e = this.table.options.popupContainer;
      return "string" == typeof e ? (e = document.querySelector(e)) || console.warn("Menu Error - no container element found matching selector:", this.table.options.popupContainer, "(defaulting to document body)") : !0 === e && (e = this.table.element), e && !this._checkContainerIsParent(e) && (e = !1, console.warn("Menu Error - container element does not contain this table:", this.table.options.popupContainer, "(defaulting to document body)")), e || (e = document.body), e;
    }
    _checkContainerIsParent(e, t = this.table.element) {
      return e === t || !!t.parentNode && this._checkContainerIsParent(e, t.parentNode);
    }
    renderCallback(e) {
      this.renderedCallback = e;
    }
    containerEventCoords(e) {
      var t = !(e instanceof MouseEvent),
        i = t ? e.touches[0].pageX : e.pageX,
        s = t ? e.touches[0].pageY : e.pageY;
      if (this.container !== document.body) {
        let e = a.elOffset(this.container);
        i -= e.left, s -= e.top;
      }
      return {
        x: i,
        y: s
      };
    }
    elementPositionCoords(e, t = "right") {
      var i,
        s,
        o,
        n = a.elOffset(e);
      switch (this.container !== document.body && (i = a.elOffset(this.container), n.left -= i.left, n.top -= i.top), t) {
        case "right":
          s = n.left + e.offsetWidth, o = n.top - 1;
          break;
        case "bottom":
          s = n.left, o = n.top + e.offsetHeight;
          break;
        case "left":
          s = n.left, o = n.top - 1;
          break;
        case "top":
          s = n.left, o = n.top;
          break;
        case "center":
          s = n.left + e.offsetWidth / 2, o = n.top + e.offsetHeight / 2;
      }
      return {
        x: s,
        y: o,
        offset: n
      };
    }
    show(e, t) {
      var i, s;
      if (this.destroyed || this.table.destroyed) return this;
      this.parent || (this.reversedX = !1), e instanceof HTMLElement ? (i = e, s = this.elementPositionCoords(e, t).offset) : "number" == typeof e && (s = {
        top: 0,
        left: 0
      });
      const o = this.resolveCoordsByOrigin(e, t);
      return this.offset.top = o.y, this.offset.left = o.x, this.offset.right = null, this.applyOffset(), this.container.appendChild(this.element), "function" == typeof this.renderedCallback && this.renderedCallback(), this._fitToScreen(o.x, o.y, i, s, t), this.visible = !0, this.subscribe("table-destroy", this.destroyBinding), this.element.addEventListener("mousedown", e => {
        e.stopPropagation();
      }), this;
    }
    resolveCoordsByOrigin(e, t) {
      if (e instanceof HTMLElement) {
        const i = this.elementPositionCoords(e, t);
        return {
          x: i.x,
          y: i.y
        };
      }
      return "number" == typeof e ? {
        x: e,
        y: t
      } : this.containerEventCoords(e);
    }
    _elementWidth() {
      return this.element.getBoundingClientRect().width || this.element.offsetWidth;
    }
    _elementHeight() {
      return this.element.getBoundingClientRect().height || this.element.offsetHeight;
    }
    _fitToScreen(e, t, i, s, o) {
      var n = this.container === document.body ? document.documentElement.scrollTop : this.container.scrollTop,
        r = this.container === document.body ? document.documentElement.scrollLeft : this.container.scrollLeft,
        a = this.container === document.body ? r : 0,
        l = this.container === document.body ? r + document.documentElement.clientWidth : this.container.offsetWidth,
        h = this.container === document.body ? n : 0,
        d = this.container === document.body ? n + document.documentElement.clientHeight : Math.max(this.container.offsetHeight, n ? this.container.scrollHeight : 0),
        c = this._elementWidth(),
        u = e;
      if ((u + c > l || this.reversedX) && (u = i && "right" === o ? s.left - c : i && "left" === o ? s.left + i.offsetWidth : i ? s.left - c : l - c, this.reversedX = !0), u + c > l && (u = l - c), u < a && (u = a), this.offset.left = u, this.offset.right = null, t + this._elementHeight() > d) if (i) {
        if ("bottom" === o) this.offset.top = this.offset.top - this._elementHeight() - i.offsetHeight - 1;else this.offset.top = this.offset.top - this._elementHeight() + i.offsetHeight + 1;
      } else {
        let e = this._elementHeight();
        if (e > d - h) this.offset.top = h, this.element.style.height = d - h + "px";else {
          let i = t - e;
          i < h && (i = d - e), this.offset.top = i;
        }
      }
      this.offset.top + this._elementHeight() > d && (this.offset.top = d - this._elementHeight()), this.offset.top < h && (this.offset.top = h), this.applyOffset();
    }
    applyOffset() {
      this.element.style.top = null == this.offset.top ? "" : this.offset.top + "px", this.element.style.right = null == this.offset.right ? "" : this.offset.right + "px", this.element.style.bottom = null == this.offset.bottom ? "" : this.offset.bottom + "px", this.element.style.left = null == this.offset.left ? "" : this.offset.left + "px";
    }
    isVisible() {
      return this.visible;
    }
    hideOnBlur(e) {
      return this.blurable = !0, this.visible && (setTimeout(() => {
        this.visible && (this.table.rowManager.element.addEventListener("scroll", this.blurEvent), this.subscribe("cell-editing", this.blurEvent), document.body.addEventListener("click", this.blurEvent), document.body.addEventListener("contextmenu", this.blurEvent), document.body.addEventListener("mousedown", this.blurEvent), window.addEventListener("resize", this.blurEvent), document.body.addEventListener("keydown", this.escEvent), this.blurEventsBound = !0);
      }, 100), this.blurCallback = e), this;
    }
    _escapeCheck(e) {
      27 == e.key && this.hide();
    }
    blockHide() {
      this.hideable = !1;
    }
    restoreHide() {
      this.hideable = !0;
    }
    hide(e = !1) {
      return this.visible && this.hideable && (this.blurable && this.blurEventsBound && (document.body.removeEventListener("keydown", this.escEvent), document.body.removeEventListener("click", this.blurEvent), document.body.removeEventListener("contextmenu", this.blurEvent), document.body.removeEventListener("mousedown", this.blurEvent), window.removeEventListener("resize", this.blurEvent), this.table.rowManager.element.removeEventListener("scroll", this.blurEvent), this.unsubscribe("cell-editing", this.blurEvent), this.blurEventsBound = !1), this.childPopup && this.childPopup.hide(), this.parent && (this.parent.childPopup = null), this.element.parentNode && this.element.parentNode.removeChild(this.element), this.visible = !1, this.blurCallback && !e && this.blurCallback(), this.unsubscribe("table-destroy", this.destroyBinding)), this;
    }
    child(t) {
      return this.childPopup && this.childPopup.hide(), this.childPopup = new e(this.table, t, this), this.childPopup;
    }
  };
  class M extends t {
    constructor(e, t) {
      super(e), this._handler = null;
    }
    initialize() {}
    registerTableOption(e, t) {
      this.table.optionsList.register(e, t);
    }
    registerColumnOption(e, t) {
      this.table.columnManager.optionsList.register(e, t);
    }
    registerTableFunction(e, t) {
      void 0 === this.table[e] ? this.table[e] = (...i) => (this.table.initGuard(e), t(...i)) : console.warn("Unable to bind table function, name already in use", e);
    }
    registerComponentFunction(e, t, i) {
      return this.table.componentFunctionBinder.bind(e, t, i);
    }
    registerDataHandler(e, t) {
      this.table.rowManager.registerDataPipelineHandler(e, t), this._handler = e;
    }
    registerDisplayHandler(e, t) {
      this.table.rowManager.registerDisplayPipelineHandler(e, t), this._handler = e;
    }
    displayRows(e) {
      var t,
        i = this.table.rowManager.displayRows.length - 1;
      if (this._handler && (t = this.table.rowManager.displayPipeline.findIndex(e => e.handler === this._handler)) > -1 && (i = t), e && (i += e), this._handler) return i > -1 ? this.table.rowManager.getDisplayRows(i) : this.activeRows();
    }
    activeRows() {
      return this.table.rowManager.activeRows;
    }
    refreshData(e, t) {
      t || (t = this._handler), t && this.table.rowManager.refreshActiveData(t, !1, e);
    }
    footerAppend(e) {
      return this.table.footerManager.append(e);
    }
    footerPrepend(e) {
      return this.table.footerManager.prepend(e);
    }
    footerRemove(e) {
      return this.table.footerManager.remove(e);
    }
    popup(e, t) {
      return new k(this.table, e, t);
    }
    alert(e, t) {
      return this.table.alertManager.alert(e, t);
    }
    clearAlert() {
      return this.table.alertManager.clear();
    }
  }
  function L(e, t) {
    e.forEach(function (e) {
      e.reinitializeWidth();
    }), this.table.options.responsiveLayout && this.table.modExists("responsiveLayout", !0) && this.table.modules.responsiveLayout.update();
  }
  var D = {
    fitData: function (e, t) {
      t && this.table.columnManager.renderer.reinitializeColumnWidths(e), this.table.options.responsiveLayout && this.table.modExists("responsiveLayout", !0) && this.table.modules.responsiveLayout.update();
    },
    fitDataFill: L,
    fitDataTable: L,
    fitDataStretch: function (e, t) {
      var i = 0,
        s = this.table.rowManager.element.clientWidth,
        o = 0,
        n = !1;
      e.forEach((e, t) => {
        e.widthFixed || e.reinitializeWidth(), (this.table.options.responsiveLayout ? e.modules.responsive.visible : e.visible) && (n = e), e.visible && (i += e.getWidth());
      }), n ? (o = s - i + n.getWidth(), this.table.options.responsiveLayout && this.table.modExists("responsiveLayout", !0) && (n.setWidth(0), this.table.modules.responsiveLayout.update()), o > 0 ? n.setWidth(o) : n.reinitializeWidth()) : this.table.options.responsiveLayout && this.table.modExists("responsiveLayout", !0) && this.table.modules.responsiveLayout.update();
    },
    fitColumns: function (e, t) {
      var i,
        s,
        o = this.table.rowManager.element.getBoundingClientRect().width,
        n = 0,
        r = 0,
        a = 0,
        l = [],
        h = [],
        d = 0,
        c = 0;
      function u(e) {
        return "string" == typeof e ? e.indexOf("%") > -1 ? o / 100 * parseInt(e) : parseInt(e) : e;
      }
      function m(e, t, i, s) {
        var o = [],
          n = 0,
          r = 0,
          l = 0,
          h = a,
          d = 0,
          c = 0,
          p = [];
        function g(e) {
          return i * (e.column.definition.widthGrow || 1);
        }
        function b(e) {
          return u(e.width) - i * (e.column.definition.widthShrink || 0);
        }
        return e.forEach(function (e, n) {
          var r = s ? b(e) : g(e);
          e.column.minWidth >= r ? o.push(e) : e.column.maxWidth && e.column.maxWidth < r ? (e.width = e.column.maxWidth, t -= e.column.maxWidth, (h -= s ? e.column.definition.widthShrink || 1 : e.column.definition.widthGrow || 1) && (i = Math.floor(t / h))) : (p.push(e), c += s ? e.column.definition.widthShrink || 1 : e.column.definition.widthGrow || 1);
        }), o.length ? (o.forEach(function (e) {
          n += s ? e.width - e.column.minWidth : e.column.minWidth, e.width = e.column.minWidth;
        }), r = t - n, l = c ? Math.floor(r / c) : r, d = m(p, r, l, s)) : (d = c ? t - Math.floor(t / c) * c : t, p.forEach(function (e) {
          e.width = s ? b(e) : g(e);
        })), d;
      }
      this.table.options.responsiveLayout && this.table.modExists("responsiveLayout", !0) && this.table.modules.responsiveLayout.update(), this.table.rowManager.element.scrollHeight > this.table.rowManager.element.clientHeight && (o -= this.table.rowManager.element.offsetWidth - this.table.rowManager.element.clientWidth), e.forEach(function (e) {
        var t, i, s;
        e.visible && (t = e.definition.width, i = parseInt(e.minWidth), t ? (s = u(t), n += s > i ? s : i, e.definition.widthShrink && (h.push({
          column: e,
          width: s > i ? s : i
        }), d += e.definition.widthShrink)) : (l.push({
          column: e,
          width: 0
        }), a += e.definition.widthGrow || 1));
      }), r = o - n, i = Math.floor(r / a), c = m(l, r, i, !1), l.length && c > 0 && (l[l.length - 1].width += c), l.forEach(function (e) {
        r -= e.width;
      }), (s = Math.abs(c) + r) > 0 && d && (c = m(h, s, Math.floor(s / d), !0)), c && h.length && (h[h.length - 1].width -= c), l.forEach(function (e) {
        e.column.setWidth(e.width);
      }), h.forEach(function (e) {
        e.column.setWidth(e.width);
      });
    }
  };
  class S extends M {
    static moduleName = "layout";
    static modes = D;
    constructor(e) {
      super(e, "layout"), this.mode = null, this.registerTableOption("layout", "fitData"), this.registerTableOption("layoutColumnsOnNewData", !1), this.registerColumnOption("widthGrow"), this.registerColumnOption("widthShrink");
    }
    initialize() {
      var e = this.table.options.layout;
      S.modes[e] ? this.mode = e : (console.warn("Layout Error - invalid mode set, defaulting to 'fitData' : " + e), this.mode = "fitData"), this.table.element.setAttribute("tabulator-layout", this.mode), this.subscribe("column-init", this.initializeColumn.bind(this));
    }
    initializeColumn(e) {
      e.definition.widthGrow && (e.definition.widthGrow = Number(e.definition.widthGrow)), e.definition.widthShrink && (e.definition.widthShrink = Number(e.definition.widthShrink));
    }
    getMode() {
      return this.mode;
    }
    layout(e) {
      var t = this.table.columnManager.columnsByIndex.find(e => e.definition.variableHeight || "textarea" === e.definition.formatter);
      this.dispatch("layout-refreshing"), S.modes[this.mode].call(this, this.table.columnManager.columnsByIndex, e), t && this.table.rowManager.normalizeHeight(!0), this.dispatch("layout-refreshed");
    }
  }
  var z = {
    default: {
      groups: {
        item: "item",
        items: "items"
      },
      columns: {},
      data: {
        loading: "Loading",
        error: "Error"
      },
      pagination: {
        page_size: "Page Size",
        page_title: "Show Page",
        first: "First",
        first_title: "First Page",
        last: "Last",
        last_title: "Last Page",
        prev: "Prev",
        prev_title: "Prev Page",
        next: "Next",
        next_title: "Next Page",
        all: "All",
        counter: {
          showing: "Showing",
          of: "of",
          rows: "rows",
          pages: "pages"
        }
      },
      headerFilters: {
        default: "filter column...",
        columns: {}
      }
    }
  };
  class P extends M {
    static moduleName = "localize";
    static langs = z;
    constructor(e) {
      super(e), this.locale = "default", this.lang = !1, this.bindings = {}, this.langList = {}, this.registerTableOption("locale", !1), this.registerTableOption("langs", {});
    }
    initialize() {
      this.langList = a.deepClone(P.langs), !1 !== this.table.options.columnDefaults.headerFilterPlaceholder && this.setHeaderFilterPlaceholder(this.table.options.columnDefaults.headerFilterPlaceholder);
      for (let e in this.table.options.langs) this.installLang(e, this.table.options.langs[e]);
      this.setLocale(this.table.options.locale), this.registerTableFunction("setLocale", this.setLocale.bind(this)), this.registerTableFunction("getLocale", this.getLocale.bind(this)), this.registerTableFunction("getLang", this.getLang.bind(this));
    }
    setHeaderFilterPlaceholder(e) {
      this.langList.default.headerFilters.default = e;
    }
    installLang(e, t) {
      this.langList[e] ? this._setLangProp(this.langList[e], t) : this.langList[e] = t;
    }
    _setLangProp(e, t) {
      for (let i in t) e[i] && "object" == typeof e[i] ? this._setLangProp(e[i], t[i]) : e[i] = t[i];
    }
    setLocale(e) {
      if (!0 === (e = e || "default") && navigator.language && (e = navigator.language.toLowerCase()), e && !this.langList[e]) {
        let t = e.split("-")[0];
        this.langList[t] ? (console.warn("Localization Error - Exact matching locale not found, using closest match: ", e, t), e = t) : (console.warn("Localization Error - Matching locale not found, using default: ", e), e = "default");
      }
      this.locale = e, this.lang = a.deepClone(this.langList.default || {}), "default" != e && function e(t, i) {
        for (var s in t) "object" == typeof t[s] ? (i[s] || (i[s] = {}), e(t[s], i[s])) : i[s] = t[s];
      }(this.langList[e], this.lang), this.dispatchExternal("localized", this.locale, this.lang), this._executeBindings();
    }
    getLocale(e) {
      return this.locale;
    }
    getLang(e) {
      return e ? this.langList[e] : this.lang;
    }
    getText(e, t) {
      var i = (t ? e + "|" + t : e).split("|");
      return this._getLangElement(i, this.locale) || "";
    }
    _getLangElement(e, t) {
      var i = this.lang;
      return e.forEach(function (e) {
        var t;
        i && (t = i[e], i = void 0 !== t && t);
      }), i;
    }
    bind(e, t) {
      this.bindings[e] || (this.bindings[e] = []), this.bindings[e].push(t), t(this.getText(e), this.lang);
    }
    _executeBindings() {
      for (let e in this.bindings) this.bindings[e].forEach(t => {
        t(this.getText(e), this.lang);
      });
    }
  }
  var H = Object.freeze({
    __proto__: null,
    CommsModule: class extends M {
      static moduleName = "comms";
      constructor(e) {
        super(e);
      }
      initialize() {
        this.registerTableFunction("tableComms", this.receive.bind(this));
      }
      getConnections(e) {
        var t = [];
        return this.table.constructor.registry.lookupTable(e).forEach(e => {
          this.table !== e && t.push(e);
        }), t;
      }
      send(e, t, i, s) {
        var o = this.getConnections(e);
        o.forEach(e => {
          e.tableComms(this.table.element, t, i, s);
        }), !o.length && e && console.warn("Table Connection Error - No tables matching selector found", e);
      }
      receive(e, t, i, s) {
        if (this.table.modExists(t)) return this.table.modules[t].commsReceived(e, i, s);
        console.warn("Inter-table Comms Error - no such module:", t);
      }
    },
    LayoutModule: S,
    LocalizeModule: P
  });
  class F {
    static registry = {
      tables: [],
      register(e) {
        F.registry.tables.push(e);
      },
      deregister(e) {
        var t = F.registry.tables.indexOf(e);
        t > -1 && F.registry.tables.splice(t, 1);
      },
      lookupTable(e, t) {
        var i,
          s,
          o = [];
        if ("string" == typeof e) {
          if ((i = document.querySelectorAll(e)).length) for (var n = 0; n < i.length; n++) (s = F.registry.matchElement(i[n])) && o.push(s);
        } else "undefined" != typeof HTMLElement && e instanceof HTMLElement || e instanceof F ? (s = F.registry.matchElement(e)) && o.push(s) : Array.isArray(e) ? e.forEach(function (e) {
          o = o.concat(F.registry.lookupTable(e));
        }) : t || console.warn("Table Connection Error - Invalid Selector", e);
        return o;
      },
      matchElement: e => F.registry.tables.find(function (t) {
        return e instanceof F ? t === e : t.element === e;
      })
    };
    static findTable(e) {
      var t = F.registry.lookupTable(e, !0);
      return !(Array.isArray(t) && !t.length) && t;
    }
  }
  class A extends F {
    static moduleBindings = {};
    static moduleExtensions = {};
    static modulesRegistered = !1;
    static defaultModules = !1;
    constructor() {
      super();
    }
    static initializeModuleBinder(e) {
      A.modulesRegistered || (A.modulesRegistered = !0, A._registerModules(H, !0), e && A._registerModules(e));
    }
    static _extendModule(e, t, i) {
      if (A.moduleBindings[e]) {
        var s = A.moduleBindings[e][t];
        if (s) {
          if ("object" == typeof i) for (let e in i) s[e] = i[e];else console.warn("Module Error - Invalid value type, it must be an object");
        } else console.warn("Module Error - property does not exist:", t);
      } else console.warn("Module Error - module does not exist:", e);
    }
    static _registerModules(e, t) {
      var i = Object.values(e);
      t && i.forEach(e => {
        e.prototype.moduleCore = !0;
      }), A._registerModule(i);
    }
    static _registerModule(e) {
      Array.isArray(e) || (e = [e]), e.forEach(e => {
        A._registerModuleBinding(e), A._registerModuleExtensions(e);
      });
    }
    static _registerModuleBinding(e) {
      e.moduleName ? A.moduleBindings[e.moduleName] = e : console.error("Unable to bind module, no moduleName defined", e.moduleName);
    }
    static _registerModuleExtensions(e) {
      var t = e.moduleExtensions;
      if (e.moduleExtensions) for (let e in t) {
        let i = t[e];
        if (A.moduleBindings[e]) for (let t in i) A._extendModule(e, t, i[t]);else {
          A.moduleExtensions[e] || (A.moduleExtensions[e] = {});
          for (let t in i) A.moduleExtensions[e][t] || (A.moduleExtensions[e][t] = {}), Object.assign(A.moduleExtensions[e][t], i[t]);
        }
      }
      A._extendModuleFromQueue(e);
    }
    static _extendModuleFromQueue(e) {
      var t = A.moduleExtensions[e.moduleName];
      if (t) for (let i in t) A._extendModule(e.moduleName, i, t[i]);
    }
    _bindModules() {
      var e = [],
        t = [],
        i = [];
      for (var s in this.modules = {}, A.moduleBindings) {
        let o = A.moduleBindings[s],
          n = new o(this);
        this.modules[s] = n, o.prototype.moduleCore ? this.modulesCore.push(n) : o.moduleInitOrder ? o.moduleInitOrder < 0 ? e.push(n) : t.push(n) : i.push(n);
      }
      e.sort((e, t) => e.moduleInitOrder > t.moduleInitOrder ? 1 : -1), t.sort((e, t) => e.moduleInitOrder > t.moduleInitOrder ? 1 : -1), this.modulesRegular = e.concat(i.concat(t));
    }
  }
  class _ extends t {
    constructor(e) {
      super(e), this.element = this._createAlertElement(), this.msgElement = this._createMsgElement(), this.type = null, this.element.appendChild(this.msgElement);
    }
    _createAlertElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-alert"), e;
    }
    _createMsgElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-alert-msg"), e.setAttribute("role", "alert"), e;
    }
    _typeClass() {
      return "tabulator-alert-state-" + this.type;
    }
    alert(e, t = "msg") {
      if (e) {
        for (this.clear(), this.dispatch("alert-show", t), this.type = t; this.msgElement.firstChild;) this.msgElement.removeChild(this.msgElement.firstChild);
        this.msgElement.classList.add(this._typeClass()), "function" == typeof e && (e = e()), e instanceof HTMLElement ? this.msgElement.appendChild(e) : this.msgElement.innerHTML = e, this.table.element.appendChild(this.element);
      }
    }
    clear() {
      this.dispatch("alert-hide", this.type), this.element.parentNode && this.element.parentNode.removeChild(this.element), this.msgElement.classList.remove(this._typeClass());
    }
  }
  class O extends A {
    static defaultOptions = e;
    static extendModule() {
      O.initializeModuleBinder(), O._extendModule(...arguments);
    }
    static registerModule() {
      O.initializeModuleBinder(), O._registerModule(...arguments);
    }
    constructor(e, t, i) {
      super(), O.initializeModuleBinder(i), this.options = {}, this.columnManager = null, this.rowManager = null, this.footerManager = null, this.alertManager = null, this.vdomHoz = null, this.externalEvents = null, this.eventBus = null, this.interactionMonitor = !1, this.browser = "", this.browserSlow = !1, this.browserMobile = !1, this.rtl = !1, this.originalElement = null, this.componentFunctionBinder = new C(this), this.dataLoader = !1, this.modules = {}, this.modulesCore = [], this.modulesRegular = [], this.deprecationAdvisor = new x(this), this.optionsList = new l(this, "table constructor"), this.dependencyRegistry = new T(this), this.initialized = !1, this.destroyed = !1, this.initializeElement(e) && (this.element.id ? this.instanceId = this.element.id : this.instanceId = Math.random().toString(36).slice(2, 7), this.initializeCoreSystems(t), setTimeout(() => {
        this._create();
      })), this.constructor.registry.register(this);
    }
    initializeElement(e) {
      return "undefined" != typeof HTMLElement && e instanceof HTMLElement ? (this.element = e, !0) : "string" == typeof e ? (this.element = document.querySelector(e), !!this.element || (console.error("Tabulator Creation Error - no element found matching selector: ", e), !1)) : (console.error("Tabulator Creation Error - Invalid element provided:", e), !1);
    }
    initializeCoreSystems(e) {
      this.columnManager = new u(this), this.rowManager = new f(this), this.footerManager = new v(this), this.dataLoader = new E(this), this.alertManager = new _(this), this._bindModules(), this.options = this.optionsList.generate(O.defaultOptions, e), this._clearObjectPointers(), this._mapDeprecatedFunctionality(), this.externalEvents = new y(this, this.options, this.options.debugEventsExternal), this.eventBus = new R(this.options.debugEventsInternal), this.interactionMonitor = new w(this), this.dataLoader.initialize(), this.footerManager.initialize(), this.dependencyRegistry.initialize();
    }
    _mapDeprecatedFunctionality() {}
    _clearSelection() {
      this.element.classList.add("tabulator-block-select"), window.getSelection ? window.getSelection().empty ? window.getSelection().empty() : window.getSelection().removeAllRanges && window.getSelection().removeAllRanges() : document.selection && document.selection.empty(), this.element.classList.remove("tabulator-block-select");
    }
    _create() {
      this.externalEvents.dispatch("tableBuilding"), this.eventBus.dispatch("table-building"), this._rtlCheck(), this._buildElement(), this._initializeTable(), this.initialized = !0, this._loadInitialData().finally(() => {
        this.eventBus.dispatch("table-initialized"), this.externalEvents.dispatch("tableBuilt");
      });
    }
    _rtlCheck() {
      var e = window.getComputedStyle(this.element);
      switch (this.options.textDirection) {
        case "auto":
          if ("rtl" !== e.direction) break;
        case "rtl":
          this.element.classList.add("tabulator-rtl"), this.rtl = !0;
          break;
        case "ltr":
          this.element.classList.add("tabulator-ltr");
        default:
          this.rtl = !1;
      }
    }
    _clearObjectPointers() {
      this.options.columns = this.options.columns.slice(0), Array.isArray(this.options.data) && !this.options.reactiveData && (this.options.data = this.options.data.slice(0));
    }
    _buildElement() {
      var e,
        t = this.element,
        i = this.options;
      if ("TABLE" === t.tagName) {
        this.originalElement = this.element, e = document.createElement("div");
        var s = t.attributes;
        for (var o in s) "object" == typeof s[o] && e.setAttribute(s[o].name, s[o].value);
        t.parentNode.replaceChild(e, t), this.element = t = e;
      }
      for (t.classList.add("tabulator"), t.setAttribute("role", "grid"), t.setAttribute("aria-owns", "tabulator-table-body-" + this.instanceId); t.firstChild;) t.removeChild(t.firstChild);
      i.height && (i.height = isNaN(i.height) ? i.height : i.height + "px", t.style.height = i.height), !1 !== i.minHeight && (i.minHeight = isNaN(i.minHeight) ? i.minHeight : i.minHeight + "px", t.style.minHeight = i.minHeight), !1 !== i.maxHeight && (i.maxHeight = isNaN(i.maxHeight) ? i.maxHeight : i.maxHeight + "px", t.style.maxHeight = i.maxHeight);
    }
    _initializeTable() {
      var e = this.element,
        t = this.options;
      this.interactionMonitor.initialize(), this.columnManager.initialize(), this.rowManager.initialize(), this._detectBrowser(), this.modulesCore.forEach(e => {
        e.initialize();
      }), e.appendChild(this.columnManager.getElement()), e.appendChild(this.rowManager.getElement()), t.footerElement && this.footerManager.activate(), t.autoColumns && t.data && this.columnManager.generateColumnsFromRowData(this.options.data), this.modulesRegular.forEach(e => {
        e.initialize();
      }), this.columnManager.setColumns(t.columns), this.eventBus.dispatch("table-built");
    }
    _loadInitialData() {
      return this.dataLoader.load(this.options.data).finally(() => {
        this.columnManager.verticalAlignHeaders();
      });
    }
    destroy() {
      var e = this.element;
      for (this.destroyed = !0, this.constructor.registry.deregister(this), this.eventBus.dispatch("table-destroy"), this.rowManager.destroy(); e.firstChild;) e.removeChild(e.firstChild);
      e.classList.remove("tabulator"), e.removeAttribute("tabulator-layout"), this.externalEvents.dispatch("tableDestroyed");
    }
    _detectBrowser() {
      var e = navigator.userAgent || navigator.vendor || window.opera;
      e.indexOf("Trident") > -1 ? (this.browser = "ie", this.browserSlow = !0) : e.indexOf("Edge") > -1 ? (this.browser = "edge", this.browserSlow = !0) : e.indexOf("Firefox") > -1 ? (this.browser = "firefox", this.browserSlow = !1) : e.indexOf("Mac OS") > -1 ? (this.browser = "safari", this.browserSlow = !1) : (this.browser = "other", this.browserSlow = !1), this.browserMobile = /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(e) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(e.slice(0, 4));
    }
    initGuard(e, t) {
      var i, s;
      return this.options.debugInitialization && !this.initialized && (e || (e = " " == (s = "Error" == (i = new Error().stack.split("\n"))[0] ? i[2] : i[1])[0] ? s.trim().split(" ")[1].split(".")[1] : s.trim().split("@")[0]), console.warn("Table Not Initialized - Calling the " + e + " function before the table is initialized may result in inconsistent behavior, Please wait for the tableBuilt event before calling this function." + (t ? " " + t : ""))), this.initialized;
    }
    blockRedraw() {
      this.initGuard(), this.eventBus.dispatch("redraw-blocking"), this.rowManager.blockRedraw(), this.columnManager.blockRedraw(), this.eventBus.dispatch("redraw-blocked");
    }
    restoreRedraw() {
      this.initGuard(), this.eventBus.dispatch("redraw-restoring"), this.rowManager.restoreRedraw(), this.columnManager.restoreRedraw(), this.eventBus.dispatch("redraw-restored");
    }
    setData(e, t, i) {
      return this.initGuard(!1, "To set initial data please use the 'data' property in the table constructor."), this.dataLoader.load(e, t, i, !1);
    }
    clearData() {
      this.initGuard(), this.dataLoader.blockActiveLoad(), this.rowManager.clearData();
    }
    getData(e) {
      return this.rowManager.getData(e);
    }
    getDataCount(e) {
      return this.rowManager.getDataCount(e);
    }
    getRedrawBlock() {
      return this.rowManager.redrawBlock || this.columnManager.redrawBlock;
    }
    replaceData(e, t, i) {
      return this.initGuard(), this.dataLoader.load(e, t, i, !0, !0);
    }
    updateData(e) {
      var t = 0;
      return this.initGuard(), new Promise((i, s) => {
        this.dataLoader.blockActiveLoad(), "string" == typeof e && (e = JSON.parse(e)), e && e.length > 0 ? e.forEach(e => {
          var o = this.rowManager.findRow(e[this.options.index]);
          o ? (t++, o.updateData(e).then(() => {
            --t || i();
          }).catch(t => {
            s("Update Error - Unable to update row", e, t);
          })) : s("Update Error - Unable to find row", e);
        }) : (console.warn("Update Error - No data provided"), s("Update Error - No data provided"));
      });
    }
    addData(e, t, i) {
      return this.initGuard(), new Promise((s, o) => {
        this.dataLoader.blockActiveLoad(), "string" == typeof e && (e = JSON.parse(e)), e ? this.rowManager.addRows(e, t, i).then(e => {
          var t = [];
          e.forEach(function (e) {
            t.push(e.getComponent());
          }), s(t);
        }) : (console.warn("Update Error - No data provided"), o("Update Error - No data provided"));
      });
    }
    updateOrAddData(e) {
      var t = [],
        i = 0;
      return this.initGuard(), new Promise((s, o) => {
        this.dataLoader.blockActiveLoad(), "string" == typeof e && (e = JSON.parse(e)), e && e.length > 0 ? e.forEach(e => {
          var o = this.rowManager.findRow(e[this.options.index]);
          i++, o ? o.updateData(e).then(() => {
            i--, t.push(o.getComponent()), i || s(t);
          }) : this.rowManager.addRows(e).then(e => {
            i--, t.push(e[0].getComponent()), i || s(t);
          });
        }) : (console.warn("Update Error - No data provided"), o("Update Error - No data provided"));
      });
    }
    getRow(e) {
      var t = this.rowManager.findRow(e);
      return t ? t.getComponent() : (console.warn("Find Error - No matching row found:", e), !1);
    }
    getRowFromPosition(e) {
      var t = this.rowManager.getRowFromPosition(e);
      return t ? t.getComponent() : (console.warn("Find Error - No matching row found:", e), !1);
    }
    deleteRow(e) {
      var t = [];
      this.initGuard(), Array.isArray(e) || (e = [e]);
      for (let i of e) {
        let e = this.rowManager.findRow(i, !0);
        if (!e) return console.error("Delete Error - No matching row found:", i), Promise.reject("Delete Error - No matching row found");
        t.push(e);
      }
      return t.sort((e, t) => this.rowManager.rows.indexOf(e) > this.rowManager.rows.indexOf(t) ? 1 : -1), t.forEach(e => {
        e.delete();
      }), this.rowManager.reRenderInPosition(), Promise.resolve();
    }
    addRow(e, t, i) {
      return this.initGuard(), "string" == typeof e && (e = JSON.parse(e)), this.rowManager.addRows(e, t, i, !0).then(e => e[0].getComponent());
    }
    updateOrAddRow(e, t) {
      var i = this.rowManager.findRow(e);
      return this.initGuard(), "string" == typeof t && (t = JSON.parse(t)), i ? i.updateData(t).then(() => i.getComponent()) : this.rowManager.addRows(t).then(e => e[0].getComponent());
    }
    updateRow(e, t) {
      var i = this.rowManager.findRow(e);
      return this.initGuard(), "string" == typeof t && (t = JSON.parse(t)), i ? i.updateData(t).then(() => Promise.resolve(i.getComponent())) : (console.warn("Update Error - No matching row found:", e), Promise.reject("Update Error - No matching row found"));
    }
    scrollToRow(e, t, i) {
      var s = this.rowManager.findRow(e);
      return s ? this.rowManager.scrollToRow(s, t, i) : (console.warn("Scroll Error - No matching row found:", e), Promise.reject("Scroll Error - No matching row found"));
    }
    moveRow(e, t, i) {
      var s = this.rowManager.findRow(e);
      this.initGuard(), s ? s.moveToRow(t, i) : console.warn("Move Error - No matching row found:", e);
    }
    getRows(e) {
      return this.rowManager.getComponents(e);
    }
    getRowPosition(e) {
      var t = this.rowManager.findRow(e);
      return t ? t.getPosition() : (console.warn("Position Error - No matching row found:", e), !1);
    }
    setColumns(e) {
      this.initGuard(!1, "To set initial columns please use the 'columns' property in the table constructor"), this.columnManager.setColumns(e);
    }
    getColumns(e) {
      return this.columnManager.getComponents(e);
    }
    getColumn(e) {
      var t = this.columnManager.findColumn(e);
      return t ? t.getComponent() : (console.warn("Find Error - No matching column found:", e), !1);
    }
    getColumnDefinitions() {
      return this.columnManager.getDefinitionTree();
    }
    showColumn(e) {
      var t = this.columnManager.findColumn(e);
      if (this.initGuard(), !t) return console.warn("Column Show Error - No matching column found:", e), !1;
      t.show();
    }
    hideColumn(e) {
      var t = this.columnManager.findColumn(e);
      if (this.initGuard(), !t) return console.warn("Column Hide Error - No matching column found:", e), !1;
      t.hide();
    }
    toggleColumn(e) {
      var t = this.columnManager.findColumn(e);
      if (this.initGuard(), !t) return console.warn("Column Visibility Toggle Error - No matching column found:", e), !1;
      t.visible ? t.hide() : t.show();
    }
    addColumn(e, t, i) {
      var s = this.columnManager.findColumn(i);
      return this.initGuard(), this.columnManager.addColumn(e, t, s).then(e => e.getComponent());
    }
    deleteColumn(e) {
      var t = this.columnManager.findColumn(e);
      return this.initGuard(), t ? t.delete() : (console.warn("Column Delete Error - No matching column found:", e), Promise.reject());
    }
    updateColumnDefinition(e, t) {
      var i = this.columnManager.findColumn(e);
      return this.initGuard(), i ? i.updateDefinition(t) : (console.warn("Column Update Error - No matching column found:", e), Promise.reject());
    }
    moveColumn(e, t, i) {
      var s = this.columnManager.findColumn(e),
        o = this.columnManager.findColumn(t);
      this.initGuard(), s ? o ? this.columnManager.moveColumn(s, o, i) : console.warn("Move Error - No matching column found:", o) : console.warn("Move Error - No matching column found:", e);
    }
    scrollToColumn(e, t, i) {
      return new Promise((s, o) => {
        var n = this.columnManager.findColumn(e);
        return n ? this.columnManager.scrollToColumn(n, t, i) : (console.warn("Scroll Error - No matching column found:", e), Promise.reject("Scroll Error - No matching column found"));
      });
    }
    redraw(e) {
      this.initGuard(), this.columnManager.redraw(e), this.rowManager.redraw(e);
    }
    setHeight(e) {
      this.options.height = isNaN(e) ? e : e + "px", this.element.style.height = this.options.height, this.rowManager.initializeRenderer(), this.rowManager.redraw(!0);
    }
    setMaxHeight(e) {
      this.options.maxHeight = isNaN(e) ? e : e + "px", this.element.style.maxHeight = this.options.maxHeight, this.rowManager.initializeRenderer(), this.rowManager.redraw(!0);
    }
    setMinHeight(e) {
      this.options.minHeight = isNaN(e) ? e : e + "px", this.element.style.minHeight = this.options.minHeight, this.rowManager.initializeRenderer(), this.rowManager.redraw(!0);
    }
    on(e, t) {
      this.externalEvents.subscribe(e, t);
    }
    off(e, t) {
      this.externalEvents.unsubscribe(e, t);
    }
    dispatchEvent() {
      Array.from(arguments).shift(), this.externalEvents.dispatch(...arguments);
    }
    alert(e, t) {
      this.initGuard(), this.alertManager.alert(e, t);
    }
    clearAlert() {
      this.initGuard(), this.alertManager.clear();
    }
    modExists(e, t) {
      return !!this.modules[e] || (t && console.error("Tabulator Module Not Installed: " + e), !1);
    }
    module(e) {
      var t = this.modules[e];
      return t || console.error("Tabulator module not installed: " + e), t;
    }
  }
  var B = {
    rownum: function (e, t, i, s, o, n) {
      return n.getPosition();
    }
  };
  class V extends M {
    static moduleName = "accessor";
    static accessors = B;
    constructor(e) {
      super(e), this.allowedTypes = ["", "data", "download", "clipboard", "print", "htmlOutput"], this.registerColumnOption("accessor"), this.registerColumnOption("accessorParams"), this.registerColumnOption("accessorData"), this.registerColumnOption("accessorDataParams"), this.registerColumnOption("accessorDownload"), this.registerColumnOption("accessorDownloadParams"), this.registerColumnOption("accessorClipboard"), this.registerColumnOption("accessorClipboardParams"), this.registerColumnOption("accessorPrint"), this.registerColumnOption("accessorPrintParams"), this.registerColumnOption("accessorHtmlOutput"), this.registerColumnOption("accessorHtmlOutputParams");
    }
    initialize() {
      this.subscribe("column-layout", this.initializeColumn.bind(this)), this.subscribe("row-data-retrieve", this.transformRow.bind(this));
    }
    initializeColumn(e) {
      var t = !1,
        i = {};
      this.allowedTypes.forEach(s => {
        var o,
          n = "accessor" + (s.charAt(0).toUpperCase() + s.slice(1));
        e.definition[n] && (o = this.lookupAccessor(e.definition[n])) && (t = !0, i[n] = {
          accessor: o,
          params: e.definition[n + "Params"] || {}
        });
      }), t && (e.modules.accessor = i);
    }
    lookupAccessor(e) {
      var t = !1;
      switch (typeof e) {
        case "string":
          V.accessors[e] ? t = V.accessors[e] : console.warn("Accessor Error - No such accessor found, ignoring: ", e);
          break;
        case "function":
          t = e;
      }
      return t;
    }
    transformRow(e, t) {
      var i = "accessor" + (t.charAt(0).toUpperCase() + t.slice(1)),
        s = e.getComponent(),
        o = a.deepClone(e.data || {});
      return this.table.columnManager.traverse(function (e) {
        var n, r, a, l;
        e.modules.accessor && (r = e.modules.accessor[i] || e.modules.accessor.accessor || !1) && "undefined" != (n = e.getFieldValue(o)) && (l = e.getComponent(), a = "function" == typeof r.params ? r.params(n, o, t, l, s) : r.params, e.setFieldValue(o, r.accessor(n, o, t, a, l, s)));
      }), o;
    }
  }
  var N = {
    method: "GET"
  };
  function I(e, t) {
    var i = [];
    if (t = t || "", Array.isArray(e)) e.forEach((e, s) => {
      i = i.concat(I(e, t ? t + "[" + s + "]" : s));
    });else if ("object" == typeof e) for (var s in e) i = i.concat(I(e[s], t ? t + "[" + s + "]" : s));else i.push({
      key: t,
      value: e
    });
    return i;
  }
  function W(e) {
    var t = I(e),
      i = [];
    return t.forEach(function (e) {
      i.push(encodeURIComponent(e.key) + "=" + encodeURIComponent(e.value));
    }), i.join("&");
  }
  function j(e, t, i) {
    return e && i && Object.keys(i).length && (t.method && "get" != t.method.toLowerCase() || (t.method = "get", e += (e.includes("?") ? "&" : "?") + W(i))), e;
  }
  function G(e, t, i) {
    var s;
    return new Promise((o, n) => {
      if (e = this.urlGenerator.call(this.table, e, t, i), "GET" != t.method.toUpperCase()) if (s = "object" == typeof this.table.options.ajaxContentType ? this.table.options.ajaxContentType : this.contentTypeFormatters[this.table.options.ajaxContentType]) {
        for (var r in s.headers) t.headers || (t.headers = {}), void 0 === t.headers[r] && (t.headers[r] = s.headers[r]);
        t.body = s.body.call(this, e, t, i);
      } else console.warn("Ajax Error - Invalid ajaxContentType value:", this.table.options.ajaxContentType);
      e ? (void 0 === t.headers && (t.headers = {}), void 0 === t.headers.Accept && (t.headers.Accept = "application/json"), void 0 === t.headers["X-Requested-With"] && (t.headers["X-Requested-With"] = "XMLHttpRequest"), void 0 === t.mode && (t.mode = "cors"), "cors" == t.mode ? (void 0 === t.headers.Origin && (t.headers.Origin = window.location.origin), void 0 === t.credentials && (t.credentials = "same-origin")) : void 0 === t.credentials && (t.credentials = "include"), fetch(e, t).then(e => {
        e.ok ? e.json().then(e => {
          o(e);
        }).catch(e => {
          n(e), console.warn("Ajax Load Error - Invalid JSON returned", e);
        }) : (console.error("Ajax Load Error - Connection Error: " + e.status, e.statusText), n(e));
      }).catch(e => {
        console.error("Ajax Load Error - Connection Error: ", e), n(e);
      })) : (console.warn("Ajax Load Error - No URL Set"), o([]));
    });
  }
  function U(e, t) {
    var i = [];
    if (t = t || "", Array.isArray(e)) e.forEach((e, s) => {
      i = i.concat(U(e, t ? t + "[" + s + "]" : s));
    });else if ("object" == typeof e) for (var s in e) i = i.concat(U(e[s], t ? t + "[" + s + "]" : s));else i.push({
      key: t,
      value: e
    });
    return i;
  }
  var K = {
    json: {
      headers: {
        "Content-Type": "application/json"
      },
      body: function (e, t, i) {
        return JSON.stringify(i);
      }
    },
    form: {
      headers: {},
      body: function (e, t, i) {
        var s = U(i),
          o = new FormData();
        return s.forEach(function (e) {
          o.append(e.key, e.value);
        }), o;
      }
    }
  };
  class J extends M {
    static moduleName = "ajax";
    static defaultConfig = N;
    static defaultURLGenerator = j;
    static defaultLoaderPromise = G;
    static contentTypeFormatters = K;
    constructor(e) {
      super(e), this.config = {}, this.url = "", this.urlGenerator = !1, this.params = !1, this.loaderPromise = !1, this.registerTableOption("ajaxURL", !1), this.registerTableOption("ajaxURLGenerator", !1), this.registerTableOption("ajaxParams", {}), this.registerTableOption("ajaxConfig", "get"), this.registerTableOption("ajaxContentType", "form"), this.registerTableOption("ajaxRequestFunc", !1), this.registerTableOption("ajaxRequesting", function () {}), this.registerTableOption("ajaxResponse", !1), this.contentTypeFormatters = J.contentTypeFormatters;
    }
    initialize() {
      this.loaderPromise = this.table.options.ajaxRequestFunc || J.defaultLoaderPromise, this.urlGenerator = this.table.options.ajaxURLGenerator || J.defaultURLGenerator, this.table.options.ajaxURL && this.setUrl(this.table.options.ajaxURL), this.setDefaultConfig(this.table.options.ajaxConfig), this.registerTableFunction("getAjaxUrl", this.getUrl.bind(this)), this.subscribe("data-loading", this.requestDataCheck.bind(this)), this.subscribe("data-params", this.requestParams.bind(this)), this.subscribe("data-load", this.requestData.bind(this));
    }
    requestParams(e, t, i, s) {
      var o = this.table.options.ajaxParams;
      return o && ("function" == typeof o && (o = o.call(this.table)), s = Object.assign(Object.assign({}, o), s)), s;
    }
    requestDataCheck(e, t, i, s) {
      return !((e || !this.url) && "string" != typeof e);
    }
    requestData(e, t, i, s, o) {
      var n;
      return !o && this.requestDataCheck(e) ? (e && this.setUrl(e), n = this.generateConfig(i), this.sendRequest(this.url, t, n)) : o;
    }
    setDefaultConfig(e = {}) {
      this.config = Object.assign({}, J.defaultConfig), "string" == typeof e ? this.config.method = e : Object.assign(this.config, e);
    }
    generateConfig(e = {}) {
      var t = Object.assign({}, this.config);
      return "string" == typeof e ? t.method = e : Object.assign(t, e), t;
    }
    setUrl(e) {
      this.url = e;
    }
    getUrl() {
      return this.url;
    }
    sendRequest(e, t, i) {
      return !1 !== this.table.options.ajaxRequesting.call(this.table, e, t) ? this.loaderPromise(e, i, t).then(i => (this.table.options.ajaxResponse && (i = this.table.options.ajaxResponse.call(this.table, e, t, i)), i)) : Promise.reject();
    }
  }
  var X = {
      replace: function (e) {
        return this.table.setData(e);
      },
      update: function (e) {
        return this.table.updateOrAddData(e);
      },
      insert: function (e) {
        return this.table.addData(e);
      }
    },
    q = {
      table: function (e) {
        var t = [],
          i = !0,
          s = this.table.columnManager.columns,
          o = [],
          n = [];
        return (e = e.split("\n")).forEach(function (e) {
          t.push(e.split("\t"));
        }), !(!t.length || 1 === t.length && t[0].length < 2) && (t[0].forEach(function (e) {
          var t = s.find(function (t) {
            return e && t.definition.title && e.trim() && t.definition.title.trim() === e.trim();
          });
          t ? o.push(t) : i = !1;
        }), i || (i = !0, o = [], t[0].forEach(function (e) {
          var t = s.find(function (t) {
            return e && t.field && e.trim() && t.field.trim() === e.trim();
          });
          t ? o.push(t) : i = !1;
        }), i || (o = this.table.columnManager.columnsByIndex)), i && t.shift(), t.forEach(function (e) {
          var t = {};
          e.forEach(function (e, i) {
            o[i] && (t[o[i].field] = e);
          }), n.push(t);
        }), n);
      }
    },
    Y = {
      keybindings: {
        bindings: {
          copyToClipboard: ["ctrl + 67", "meta + 67"]
        },
        actions: {
          copyToClipboard: function (e) {
            this.table.modules.edit.currentCell || this.table.modExists("clipboard", !0) && this.table.modules.clipboard.copy(!1, !0);
          }
        }
      }
    };
  class $ extends M {
    static moduleName = "clipboard";
    static moduleExtensions = Y;
    static pasteActions = X;
    static pasteParsers = q;
    constructor(e) {
      super(e), this.mode = !0, this.pasteParser = function () {}, this.pasteAction = function () {}, this.customSelection = !1, this.rowRange = !1, this.blocked = !0, this.registerTableOption("clipboard", !1), this.registerTableOption("clipboardCopyStyled", !0), this.registerTableOption("clipboardCopyConfig", !1), this.registerTableOption("clipboardCopyFormatter", !1), this.registerTableOption("clipboardCopyRowRange", "active"), this.registerTableOption("clipboardPasteParser", "table"), this.registerTableOption("clipboardPasteAction", "insert"), this.registerColumnOption("clipboard"), this.registerColumnOption("titleClipboard");
    }
    initialize() {
      this.mode = this.table.options.clipboard, this.rowRange = this.table.options.clipboardCopyRowRange, !0 !== this.mode && "copy" !== this.mode || this.table.element.addEventListener("copy", e => {
        var t, i, s;
        this.blocked || (e.preventDefault(), this.customSelection ? (t = this.customSelection, this.table.options.clipboardCopyFormatter && (t = this.table.options.clipboardCopyFormatter("plain", t))) : (s = this.table.modules.export.generateExportList(this.table.options.clipboardCopyConfig, this.table.options.clipboardCopyStyled, this.rowRange, "clipboard"), t = (i = this.table.modules.export.generateHTMLTable(s)) ? this.generatePlainContent(s) : "", this.table.options.clipboardCopyFormatter && (t = this.table.options.clipboardCopyFormatter("plain", t), i = this.table.options.clipboardCopyFormatter("html", i))), window.clipboardData && window.clipboardData.setData ? window.clipboardData.setData("Text", t) : e.clipboardData && e.clipboardData.setData ? (e.clipboardData.setData("text/plain", t), i && e.clipboardData.setData("text/html", i)) : e.originalEvent && e.originalEvent.clipboardData.setData && (e.originalEvent.clipboardData.setData("text/plain", t), i && e.originalEvent.clipboardData.setData("text/html", i)), this.dispatchExternal("clipboardCopied", t, i), this.reset());
      }), !0 !== this.mode && "paste" !== this.mode || this.table.element.addEventListener("paste", e => {
        this.paste(e);
      }), this.setPasteParser(this.table.options.clipboardPasteParser), this.setPasteAction(this.table.options.clipboardPasteAction), this.registerTableFunction("copyToClipboard", this.copy.bind(this));
    }
    reset() {
      this.blocked = !0, this.customSelection = !1;
    }
    generatePlainContent(e) {
      var t = [];
      return e.forEach(e => {
        var i = [];
        e.columns.forEach(t => {
          var s = "";
          if (t) if ("group" === e.type && (t.value = t.component.getKey()), null === t.value) s = "";else switch (typeof t.value) {
            case "object":
              s = JSON.stringify(t.value);
              break;
            case "undefined":
              s = "";
              break;
            default:
              s = t.value;
          }
          i.push(s);
        }), t.push(i.join("\t"));
      }), t.join("\n");
    }
    copy(e, t) {
      var i, s;
      this.blocked = !1, this.customSelection = !1, !0 !== this.mode && "copy" !== this.mode || (this.rowRange = e || this.table.options.clipboardCopyRowRange, void 0 !== window.getSelection && void 0 !== document.createRange ? ((e = document.createRange()).selectNodeContents(this.table.element), (i = window.getSelection()).toString() && t && (this.customSelection = i.toString()), i.removeAllRanges(), i.addRange(e)) : void 0 !== document.selection && void 0 !== document.body.createTextRange && ((s = document.body.createTextRange()).moveToElementText(this.table.element), s.select()), document.execCommand("copy"), i && i.removeAllRanges());
    }
    setPasteAction(e) {
      switch (typeof e) {
        case "string":
          this.pasteAction = $.pasteActions[e], this.pasteAction || console.warn("Clipboard Error - No such paste action found:", e);
          break;
        case "function":
          this.pasteAction = e;
      }
    }
    setPasteParser(e) {
      switch (typeof e) {
        case "string":
          this.pasteParser = $.pasteParsers[e], this.pasteParser || console.warn("Clipboard Error - No such paste parser found:", e);
          break;
        case "function":
          this.pasteParser = e;
      }
    }
    paste(e) {
      var t, i, s;
      this.checkPasteOrigin(e) && (t = this.getPasteData(e), (i = this.pasteParser.call(this, t)) ? (e.preventDefault(), this.table.modExists("mutator") && (i = this.mutateData(i)), s = this.pasteAction.call(this, i), this.dispatchExternal("clipboardPasted", t, i, s)) : this.dispatchExternal("clipboardPasteError", t));
    }
    mutateData(e) {
      var t = [];
      return Array.isArray(e) ? e.forEach(e => {
        t.push(this.table.modules.mutator.transformRow(e, "clipboard"));
      }) : t = e, t;
    }
    checkPasteOrigin(e) {
      var t = !0;
      return !this.confirm("clipboard-paste", [e]) && ["DIV", "SPAN"].includes(e.target.tagName) || (t = !1), t;
    }
    getPasteData(e) {
      var t;
      return window.clipboardData && window.clipboardData.getData ? t = window.clipboardData.getData("Text") : e.clipboardData && e.clipboardData.getData ? t = e.clipboardData.getData("text/plain") : e.originalEvent && e.originalEvent.clipboardData.getData && (t = e.originalEvent.clipboardData.getData("text/plain")), t;
    }
  }
  class Q {
    constructor(e) {
      return this._row = e, new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._row.table.componentFunctionBinder.handle("row", e._row, t);
        }
      });
    }
    getData(e) {
      return this._row.getData(e);
    }
    getElement() {
      return this._row.getElement();
    }
    getTable() {
      return this._row.table;
    }
    getCells() {
      var e = [];
      return this._row.getCells().forEach(function (t) {
        e.push(t.getComponent());
      }), e;
    }
    getCell(e) {
      var t = this._row.getCell(e);
      return !!t && t.getComponent();
    }
    _getSelf() {
      return this._row;
    }
  }
  var Z = {
    avg: function (e, t, i) {
      var s = 0,
        o = void 0 !== i.precision ? i.precision : 2;
      return e.length && (s = e.reduce(function (e, t) {
        return Number(e) + Number(t);
      }), s /= e.length, s = !1 !== o ? s.toFixed(o) : s), parseFloat(s).toString();
    },
    max: function (e, t, i) {
      var s = null,
        o = void 0 !== i.precision && i.precision;
      return e.forEach(function (e) {
        ((e = Number(e)) > s || null === s) && (s = e);
      }), null !== s ? !1 !== o ? s.toFixed(o) : s : "";
    },
    min: function (e, t, i) {
      var s = null,
        o = void 0 !== i.precision && i.precision;
      return e.forEach(function (e) {
        ((e = Number(e)) < s || null === s) && (s = e);
      }), null !== s ? !1 !== o ? s.toFixed(o) : s : "";
    },
    sum: function (e, t, i) {
      var s = 0,
        o = void 0 !== i.precision && i.precision;
      return e.length && e.forEach(function (e) {
        e = Number(e), s += isNaN(e) ? 0 : Number(e);
      }), !1 !== o ? s.toFixed(o) : s;
    },
    concat: function (e, t, i) {
      var s = 0;
      return e.length && (s = e.reduce(function (e, t) {
        return String(e) + String(t);
      })), s;
    },
    count: function (e, t, i) {
      var s = 0;
      return e.length && e.forEach(function (e) {
        e && s++;
      }), s;
    },
    unique: function (e, t, i) {
      return e.filter((t, i) => (e || 0 === t) && e.indexOf(t) === i).length;
    }
  };
  class ee extends M {
    static moduleName = "columnCalcs";
    static calculations = Z;
    constructor(e) {
      super(e), this.topCalcs = [], this.botCalcs = [], this.genColumn = !1, this.topElement = this.createElement(), this.botElement = this.createElement(), this.topRow = !1, this.botRow = !1, this.topInitialized = !1, this.botInitialized = !1, this.topBreakElement = null, this.blocked = !1, this.recalcAfterBlock = !1, this.registerTableOption("columnCalcs", !0), this.registerColumnOption("topCalc"), this.registerColumnOption("topCalcParams"), this.registerColumnOption("topCalcFormatter"), this.registerColumnOption("topCalcFormatterParams"), this.registerColumnOption("bottomCalc"), this.registerColumnOption("bottomCalcParams"), this.registerColumnOption("bottomCalcFormatter"), this.registerColumnOption("bottomCalcFormatterParams");
    }
    createElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-calcs-holder"), e;
    }
    initialize() {
      this.genColumn = new r({
        field: "value"
      }, this), this.subscribe("cell-value-changed", this.cellValueChanged.bind(this)), this.subscribe("column-init", this.initializeColumnCheck.bind(this)), this.subscribe("row-deleted", this.rowsUpdated.bind(this)), this.subscribe("scroll-horizontal", this.scrollHorizontal.bind(this)), this.subscribe("row-added", this.rowsUpdated.bind(this)), this.subscribe("column-moved", this.recalcActiveRows.bind(this)), this.subscribe("column-add", this.recalcActiveRows.bind(this)), this.subscribe("data-refreshed", this.recalcActiveRowsRefresh.bind(this)), this.subscribe("table-redraw", this.tableRedraw.bind(this)), this.subscribe("rows-visible", this.visibleRows.bind(this)), this.subscribe("scrollbar-vertical", this.adjustForScrollbar.bind(this)), this.subscribe("redraw-blocked", this.blockRedraw.bind(this)), this.subscribe("redraw-restored", this.restoreRedraw.bind(this)), this.subscribe("table-redrawing", this.resizeHolderWidth.bind(this)), this.subscribe("column-resized", this.resizeHolderWidth.bind(this)), this.subscribe("column-show", this.resizeHolderWidth.bind(this)), this.subscribe("column-hide", this.resizeHolderWidth.bind(this)), this.registerTableFunction("getCalcResults", this.getResults.bind(this)), this.registerTableFunction("recalc", this.userRecalc.bind(this)), this.resizeHolderWidth();
    }
    resizeHolderWidth() {
      this.topElement.style.minWidth = this.table.columnManager.headersElement.offsetWidth + "px";
    }
    tableRedraw(e) {
      this.recalc(this.table.rowManager.activeRows), e && this.redraw();
    }
    blockRedraw() {
      this.blocked = !0, this.recalcAfterBlock = !1;
    }
    restoreRedraw() {
      this.blocked = !1, this.recalcAfterBlock && (this.recalcAfterBlock = !1, this.recalcActiveRowsRefresh());
    }
    userRecalc() {
      this.recalc(this.table.rowManager.activeRows);
    }
    blockCheck() {
      return this.blocked && (this.recalcAfterBlock = !0), this.blocked;
    }
    visibleRows(e, t) {
      return this.topRow && t.unshift(this.topRow), this.botRow && t.push(this.botRow), t;
    }
    rowsUpdated(e) {
      this.table.options.groupBy ? this.recalcRowGroup(e) : this.recalcActiveRows();
    }
    recalcActiveRowsRefresh() {
      this.table.options.groupBy && this.table.options.dataTreeStartExpanded && this.table.options.dataTree ? this.recalcAll() : this.recalcActiveRows();
    }
    recalcActiveRows() {
      this.recalc(this.table.rowManager.activeRows);
    }
    cellValueChanged(e) {
      (e.column.definition.topCalc || e.column.definition.bottomCalc) && (this.table.options.groupBy ? ("table" != this.table.options.columnCalcs && "both" != this.table.options.columnCalcs || this.recalcActiveRows(), "table" != this.table.options.columnCalcs && this.recalcRowGroup(e.row)) : this.recalcActiveRows());
    }
    initializeColumnCheck(e) {
      (e.definition.topCalc || e.definition.bottomCalc) && this.initializeColumn(e);
    }
    initializeColumn(e) {
      var t = e.definition,
        i = {
          topCalcParams: t.topCalcParams || {},
          botCalcParams: t.bottomCalcParams || {}
        };
      if (t.topCalc) {
        switch (typeof t.topCalc) {
          case "string":
            ee.calculations[t.topCalc] ? i.topCalc = ee.calculations[t.topCalc] : console.warn("Column Calc Error - No such calculation found, ignoring: ", t.topCalc);
            break;
          case "function":
            i.topCalc = t.topCalc;
        }
        i.topCalc && (e.modules.columnCalcs = i, this.topCalcs.push(e), "group" != this.table.options.columnCalcs && this.initializeTopRow());
      }
      if (t.bottomCalc) {
        switch (typeof t.bottomCalc) {
          case "string":
            ee.calculations[t.bottomCalc] ? i.botCalc = ee.calculations[t.bottomCalc] : console.warn("Column Calc Error - No such calculation found, ignoring: ", t.bottomCalc);
            break;
          case "function":
            i.botCalc = t.bottomCalc;
        }
        i.botCalc && (e.modules.columnCalcs = i, this.botCalcs.push(e), "group" != this.table.options.columnCalcs && this.initializeBottomRow());
      }
    }
    registerColumnField() {}
    removeCalcs() {
      var e = !1;
      this.topInitialized && (this.topInitialized = !1, this.topBreakElement && this.topBreakElement.parentNode && this.topBreakElement.parentNode.removeChild(this.topBreakElement), this.topElement.parentNode.removeChild(this.topElement), e = !0), this.botInitialized && (this.botInitialized = !1, this.footerRemove(this.botElement), e = !0), e && this.table.rowManager.adjustTableSize();
    }
    reinitializeCalcs() {
      this.topCalcs.length && this.initializeTopRow(), this.botCalcs.length && this.initializeBottomRow();
    }
    initializeTopRow() {
      var e = document.createDocumentFragment();
      this.topInitialized || (this.topBreakElement = document.createElement("br"), e.appendChild(this.topBreakElement), e.appendChild(this.topElement), this.table.columnManager.getContentsElement().insertBefore(e, this.table.columnManager.headersElement.nextSibling), this.topInitialized = !0);
    }
    initializeBottomRow() {
      this.botInitialized || (this.footerPrepend(this.botElement), this.botInitialized = !0);
    }
    scrollHorizontal(e) {
      this.botInitialized && this.botRow && (this.botElement.scrollLeft = e);
    }
    recalc(e) {
      var t, i;
      if (!this.blockCheck() && (this.topInitialized || this.botInitialized)) {
        if (t = this.rowsToData(e), this.topInitialized) {
          for (this.topRow && this.topRow.deleteCells(), i = this.generateRow("top", t), this.topRow = i; this.topElement.firstChild;) this.topElement.removeChild(this.topElement.firstChild);
          this.topElement.appendChild(i.getElement()), i.initialize(!0);
        }
        if (this.botInitialized) {
          for (this.botRow && this.botRow.deleteCells(), i = this.generateRow("bottom", t), this.botRow = i; this.botElement.firstChild;) this.botElement.removeChild(this.botElement.firstChild);
          this.botElement.appendChild(i.getElement()), i.initialize(!0);
        }
        this.table.rowManager.adjustTableSize(), this.table.modExists("frozenColumns") && this.table.modules.frozenColumns.layout();
      }
    }
    recalcRowGroup(e) {
      this.recalcGroup(this.table.modules.groupRows.getRowGroup(e));
    }
    recalcAll() {
      (this.topCalcs.length || this.botCalcs.length) && ("group" !== this.table.options.columnCalcs && this.recalcActiveRows(), this.table.options.groupBy && "table" !== this.table.options.columnCalcs && this.table.modules.groupRows.getChildGroups().forEach(e => {
        this.recalcGroup(e);
      }));
    }
    recalcGroup(e) {
      var t, i;
      this.blockCheck() || e && e.calcs && (e.calcs.bottom && (t = this.rowsToData(e.rows), i = this.generateRowData("bottom", t), e.calcs.bottom.updateData(i), e.calcs.bottom.reinitialize()), e.calcs.top && (t = this.rowsToData(e.rows), i = this.generateRowData("top", t), e.calcs.top.updateData(i), e.calcs.top.reinitialize()));
    }
    generateTopRow(e) {
      return this.generateRow("top", this.rowsToData(e));
    }
    generateBottomRow(e) {
      return this.generateRow("bottom", this.rowsToData(e));
    }
    rowsToData(e) {
      var t = [],
        i = this.table.options.dataTree && this.table.options.dataTreeChildColumnCalcs,
        s = this.table.modules.dataTree;
      return e.forEach(e => {
        t.push(e.getData()), i && e.modules.dataTree?.open && this.rowsToData(s.getFilteredTreeChildren(e)).forEach(e => {
          t.push(e);
        });
      }), t;
    }
    generateRow(e, t) {
      var i,
        s = this.generateRowData(e, t);
      return this.table.modExists("mutator") && this.table.modules.mutator.disable(), i = new p(s, this, "calc"), this.table.modExists("mutator") && this.table.modules.mutator.enable(), i.getElement().classList.add("tabulator-calcs", "tabulator-calcs-" + e), i.component = !1, i.getComponent = () => (i.component || (i.component = new Q(i)), i.component), i.generateCells = () => {
        var t = [];
        this.table.columnManager.columnsByIndex.forEach(s => {
          this.genColumn.setField(s.getField()), this.genColumn.hozAlign = s.hozAlign, s.definition[e + "CalcFormatter"] && this.table.modExists("format") ? this.genColumn.modules.format = {
            formatter: this.table.modules.format.lookupFormatter(s.definition[e + "CalcFormatter"]),
            params: s.definition[e + "CalcFormatterParams"] || {}
          } : this.genColumn.modules.format = {
            formatter: this.table.modules.format.lookupFormatter("plaintext"),
            params: {}
          }, this.genColumn.definition.cssClass = s.definition.cssClass;
          var o = new n(this.genColumn, i);
          o.getElement(), o.column = s, o.setWidth(), s.cells.push(o), t.push(o), s.visible || o.hide();
        }), i.cells = t;
      }, i;
    }
    generateRowData(e, t) {
      var i,
        s,
        o = {},
        n = "top" == e ? this.topCalcs : this.botCalcs,
        r = "top" == e ? "topCalc" : "botCalc";
      return n.forEach(function (e) {
        var n = [];
        e.modules.columnCalcs && e.modules.columnCalcs[r] && (t.forEach(function (t) {
          n.push(e.getFieldValue(t));
        }), s = r + "Params", i = "function" == typeof e.modules.columnCalcs[s] ? e.modules.columnCalcs[s](n, t) : e.modules.columnCalcs[s], e.setFieldValue(o, e.modules.columnCalcs[r](n, t, i)));
      }), o;
    }
    hasTopCalcs() {
      return !!this.topCalcs.length;
    }
    hasBottomCalcs() {
      return !!this.botCalcs.length;
    }
    redraw() {
      this.topRow && this.topRow.normalizeHeight(!0), this.botRow && this.botRow.normalizeHeight(!0);
    }
    getResults() {
      var e = {};
      return this.table.options.groupBy && this.table.modExists("groupRows") ? this.table.modules.groupRows.getGroups(!0).forEach(t => {
        e[t.getKey()] = this.getGroupResults(t);
      }) : e = {
        top: this.topRow ? this.topRow.getData() : {},
        bottom: this.botRow ? this.botRow.getData() : {}
      }, e;
    }
    getGroupResults(e) {
      var t = e._getSelf(),
        i = e.getSubGroups(),
        s = {};
      return i.forEach(e => {
        s[e.getKey()] = this.getGroupResults(e);
      }), {
        top: t.calcs.top ? t.calcs.top.getData() : {},
        bottom: t.calcs.bottom ? t.calcs.bottom.getData() : {},
        groups: s
      };
    }
    adjustForScrollbar(e) {
      this.botRow && (this.table.rtl ? this.botElement.style.paddingLeft = e + "px" : this.botElement.style.paddingRight = e + "px");
    }
  }
