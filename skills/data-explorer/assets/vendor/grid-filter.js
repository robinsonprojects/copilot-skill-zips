class me extends M {
    static moduleName = "filter";
    static filters = ue;
    constructor(e) {
      super(e), this.filterList = [], this.headerFilters = {}, this.headerFilterColumns = [], this.prevHeaderFilterChangeCheck = "", this.prevHeaderFilterChangeCheck = "{}", this.changed = !1, this.tableInitialized = !1, this.registerTableOption("filterMode", "local"), this.registerTableOption("initialFilter", !1), this.registerTableOption("initialHeaderFilter", !1), this.registerTableOption("headerFilterLiveFilterDelay", 300), this.registerTableOption("placeholderHeaderFilter", !1), this.registerColumnOption("headerFilter"), this.registerColumnOption("headerFilterPlaceholder"), this.registerColumnOption("headerFilterParams"), this.registerColumnOption("headerFilterEmptyCheck"), this.registerColumnOption("headerFilterFunc"), this.registerColumnOption("headerFilterFuncParams"), this.registerColumnOption("headerFilterLiveFilter"), this.registerTableFunction("searchRows", this.searchRows.bind(this)), this.registerTableFunction("searchData", this.searchData.bind(this)), this.registerTableFunction("setFilter", this.userSetFilter.bind(this)), this.registerTableFunction("refreshFilter", this.userRefreshFilter.bind(this)), this.registerTableFunction("addFilter", this.userAddFilter.bind(this)), this.registerTableFunction("getFilters", this.getFilters.bind(this)), this.registerTableFunction("setHeaderFilterFocus", this.userSetHeaderFilterFocus.bind(this)), this.registerTableFunction("getHeaderFilterValue", this.userGetHeaderFilterValue.bind(this)), this.registerTableFunction("setHeaderFilterValue", this.userSetHeaderFilterValue.bind(this)), this.registerTableFunction("getHeaderFilters", this.getHeaderFilters.bind(this)), this.registerTableFunction("removeFilter", this.userRemoveFilter.bind(this)), this.registerTableFunction("clearFilter", this.userClearFilter.bind(this)), this.registerTableFunction("clearHeaderFilter", this.userClearHeaderFilter.bind(this)), this.registerComponentFunction("column", "headerFilterFocus", this.setHeaderFilterFocus.bind(this)), this.registerComponentFunction("column", "reloadHeaderFilter", this.reloadHeaderFilter.bind(this)), this.registerComponentFunction("column", "getHeaderFilterValue", this.getHeaderFilterValue.bind(this)), this.registerComponentFunction("column", "setHeaderFilterValue", this.setHeaderFilterValue.bind(this));
    }
    initialize() {
      this.subscribe("column-init", this.initializeColumnHeaderFilter.bind(this)), this.subscribe("column-width-fit-before", this.hideHeaderFilterElements.bind(this)), this.subscribe("column-width-fit-after", this.showHeaderFilterElements.bind(this)), this.subscribe("table-built", this.tableBuilt.bind(this)), this.subscribe("placeholder", this.generatePlaceholder.bind(this)), "remote" === this.table.options.filterMode && this.subscribe("data-params", this.remoteFilterParams.bind(this)), this.registerDataHandler(this.filter.bind(this), 10);
    }
    tableBuilt() {
      this.table.options.initialFilter && this.setFilter(this.table.options.initialFilter), this.table.options.initialHeaderFilter && this.table.options.initialHeaderFilter.forEach(e => {
        var t = this.table.columnManager.findColumn(e.field);
        if (!t) return console.warn("Column Filter Error - No matching column found:", e.field), !1;
        this.setHeaderFilterValue(t, e.value);
      }), this.tableInitialized = !0;
    }
    remoteFilterParams(e, t, i, s) {
      return s.filter = this.getFilters(!0, !0), s;
    }
    generatePlaceholder(e) {
      if (this.table.options.placeholderHeaderFilter && Object.keys(this.headerFilters).length) return this.table.options.placeholderHeaderFilter;
    }
    userSetFilter(e, t, i, s) {
      this.setFilter(e, t, i, s), this.refreshFilter();
    }
    userRefreshFilter() {
      this.refreshFilter();
    }
    userAddFilter(e, t, i, s) {
      this.addFilter(e, t, i, s), this.refreshFilter();
    }
    userSetHeaderFilterFocus(e) {
      var t = this.table.columnManager.findColumn(e);
      if (!t) return console.warn("Column Filter Focus Error - No matching column found:", e), !1;
      this.setHeaderFilterFocus(t);
    }
    userGetHeaderFilterValue(e) {
      var t = this.table.columnManager.findColumn(e);
      if (t) return this.getHeaderFilterValue(t);
      console.warn("Column Filter Error - No matching column found:", e);
    }
    userSetHeaderFilterValue(e, t) {
      var i = this.table.columnManager.findColumn(e);
      if (!i) return console.warn("Column Filter Error - No matching column found:", e), !1;
      this.setHeaderFilterValue(i, t);
    }
    userRemoveFilter(e, t, i) {
      this.removeFilter(e, t, i), this.refreshFilter();
    }
    userClearFilter(e) {
      this.clearFilter(e), this.refreshFilter();
    }
    userClearHeaderFilter() {
      this.clearHeaderFilter(), this.refreshFilter();
    }
    searchRows(e, t, i) {
      return this.search("rows", e, t, i);
    }
    searchData(e, t, i) {
      return this.search("data", e, t, i);
    }
    initializeColumnHeaderFilter(e) {
      e.definition.headerFilter && this.initializeColumn(e);
    }
    initializeColumn(e, t) {
      var i = this,
        s = e.getField();
      e.modules.filter = {
        success: function (t) {
          var o,
            n = "input" == e.modules.filter.tagType && "text" == e.modules.filter.attrType || "textarea" == e.modules.filter.tagType ? "partial" : "match",
            r = "",
            a = "";
          if (void 0 === e.modules.filter.prevSuccess || e.modules.filter.prevSuccess !== t) {
            if (e.modules.filter.prevSuccess = t, e.modules.filter.emptyFunc(t)) delete i.headerFilters[s];else {
              switch (e.modules.filter.value = t, typeof e.definition.headerFilterFunc) {
                case "string":
                  me.filters[e.definition.headerFilterFunc] ? (r = e.definition.headerFilterFunc, o = function (i) {
                    var s = e.definition.headerFilterFuncParams || {},
                      o = e.getFieldValue(i);
                    return s = "function" == typeof s ? s(t, o, i) : s, me.filters[e.definition.headerFilterFunc](t, o, i, s);
                  }) : console.warn("Header Filter Error - Matching filter function not found: ", e.definition.headerFilterFunc);
                  break;
                case "function":
                  r = o = function (i) {
                    var s = e.definition.headerFilterFuncParams || {},
                      o = e.getFieldValue(i);
                    return s = "function" == typeof s ? s(t, o, i) : s, e.definition.headerFilterFunc(t, o, i, s);
                  };
              }
              if (!o) if ("partial" === n) o = function (i) {
                var s = e.getFieldValue(i);
                return null != s && String(s).toLowerCase().indexOf(String(t).toLowerCase()) > -1;
              }, r = "like";else o = function (i) {
                return e.getFieldValue(i) == t;
              }, r = "=";
              i.headerFilters[s] = {
                value: t,
                func: o,
                type: r
              };
            }
            e.modules.filter.value = t, a = JSON.stringify(i.headerFilters), i.prevHeaderFilterChangeCheck !== a && (i.prevHeaderFilterChangeCheck = a, i.trackChanges(), i.refreshFilter());
          }
          return !0;
        },
        attrType: !1,
        tagType: !1,
        emptyFunc: !1
      }, this.generateHeaderFilterElement(e);
    }
    generateHeaderFilterElement(e, t, i) {
      var s,
        o,
        n,
        r,
        a,
        l,
        h,
        d,
        c = this,
        u = e.modules.filter.success,
        m = e.getField();
      if (e.modules.filter.value = t, e.modules.filter.headerElement && e.modules.filter.headerElement.parentNode && e.contentElement.removeChild(e.modules.filter.headerElement.parentNode), m) {
        switch (e.modules.filter.emptyFunc = e.definition.headerFilterEmptyCheck || function (e) {
          return !e && 0 !== e;
        }, (s = document.createElement("div")).classList.add("tabulator-header-filter"), typeof e.definition.headerFilter) {
          case "string":
            c.table.modules.edit.editors[e.definition.headerFilter] ? (o = c.table.modules.edit.editors[e.definition.headerFilter], "tick" !== e.definition.headerFilter && "tickCross" !== e.definition.headerFilter || e.definition.headerFilterEmptyCheck || (e.modules.filter.emptyFunc = function (e) {
              return !0 !== e && !1 !== e;
            })) : console.warn("Filter Error - Cannot build header filter, No such editor found: ", e.definition.editor);
            break;
          case "function":
            o = e.definition.headerFilter;
            break;
          case "boolean":
            e.modules.edit && e.modules.edit.editor ? o = e.modules.edit.editor : e.definition.formatter && c.table.modules.edit.editors[e.definition.formatter] ? (o = c.table.modules.edit.editors[e.definition.formatter], "tick" !== e.definition.formatter && "tickCross" !== e.definition.formatter || e.definition.headerFilterEmptyCheck || (e.modules.filter.emptyFunc = function (e) {
              return !0 !== e && !1 !== e;
            })) : o = c.table.modules.edit.editors.input;
        }
        if (o) {
          if (r = {
            getValue: function () {
              return void 0 !== t ? t : "";
            },
            getField: function () {
              return e.definition.field;
            },
            getElement: function () {
              return s;
            },
            getColumn: function () {
              return e.getComponent();
            },
            getTable: () => this.table,
            getType: () => "header",
            getRow: function () {
              return {
                normalizeHeight: function () {}
              };
            }
          }, h = "function" == typeof (h = e.definition.headerFilterParams || {}) ? h.call(c.table, r) : h, !(n = o.call(this.table.modules.edit, r, function (e) {
            d = e;
          }, u, function () {}, h))) return void console.warn("Filter Error - Cannot add filter to " + m + " column, editor returned a value of false");
          if (!(n instanceof Node)) return void console.warn("Filter Error - Cannot add filter to " + m + " column, editor should return an instance of Node, the editor returned:", n);
          c.langBind("headerFilters|columns|" + e.definition.field, function (t) {
            n.setAttribute("placeholder", void 0 !== t && t ? t : e.definition.headerFilterPlaceholder || c.langText("headerFilters|default"));
          }), n.addEventListener("click", function (e) {
            e.stopPropagation(), n.focus();
          }), n.addEventListener("focus", e => {
            var t = this.table.columnManager.contentsElement.scrollLeft;
            t !== this.table.rowManager.element.scrollLeft && (this.table.rowManager.scrollHorizontal(t), this.table.columnManager.scrollHorizontal(t));
          }), a = !1, l = function (e) {
            a && clearTimeout(a), a = setTimeout(function () {
              u(n.value);
            }, c.table.options.headerFilterLiveFilterDelay);
          }, e.modules.filter.headerElement = n, e.modules.filter.attrType = n.hasAttribute("type") ? n.getAttribute("type").toLowerCase() : "", e.modules.filter.tagType = n.tagName.toLowerCase(), !1 !== e.definition.headerFilterLiveFilter && ("autocomplete" !== e.definition.headerFilter && "tickCross" !== e.definition.headerFilter && ("autocomplete" !== e.definition.editor && "tickCross" !== e.definition.editor || !0 !== e.definition.headerFilter) && (n.addEventListener("keyup", l), n.addEventListener("search", l), "number" == e.modules.filter.attrType && n.addEventListener("change", function (e) {
            u(n.value);
          }), "text" == e.modules.filter.attrType && "ie" !== this.table.browser && n.setAttribute("type", "search")), "input" != e.modules.filter.tagType && "select" != e.modules.filter.tagType && "textarea" != e.modules.filter.tagType || n.addEventListener("mousedown", function (e) {
            e.stopPropagation();
          })), s.appendChild(n), e.contentElement.appendChild(s), i || c.headerFilterColumns.push(e), d && d();
        }
      } else console.warn("Filter Error - Cannot add header filter, column has no field set:", e.definition.title);
    }
    hideHeaderFilterElements() {
      this.headerFilterColumns.forEach(function (e) {
        e.modules.filter && e.modules.filter.headerElement && (e.modules.filter.headerElement.style.display = "none");
      });
    }
    showHeaderFilterElements() {
      this.headerFilterColumns.forEach(function (e) {
        e.modules.filter && e.modules.filter.headerElement && (e.modules.filter.headerElement.style.display = "");
      });
    }
    setHeaderFilterFocus(e) {
      e.modules.filter && e.modules.filter.headerElement ? e.modules.filter.headerElement.focus() : console.warn("Column Filter Focus Error - No header filter set on column:", e.getField());
    }
    getHeaderFilterValue(e) {
      if (e.modules.filter && e.modules.filter.headerElement) return e.modules.filter.value;
      console.warn("Column Filter Error - No header filter set on column:", e.getField());
    }
    setHeaderFilterValue(e, t) {
      e && (e.modules.filter && e.modules.filter.headerElement ? (this.generateHeaderFilterElement(e, t, !0), e.modules.filter.success(t)) : console.warn("Column Filter Error - No header filter set on column:", e.getField()));
    }
    reloadHeaderFilter(e) {
      e && (e.modules.filter && e.modules.filter.headerElement ? this.generateHeaderFilterElement(e, e.modules.filter.value, !0) : console.warn("Column Filter Error - No header filter set on column:", e.getField()));
    }
    refreshFilter() {
      this.tableInitialized && ("remote" === this.table.options.filterMode ? this.reloadData(null, !1, !1) : this.refreshData(!0));
    }
    trackChanges() {
      this.changed = !0, this.dispatch("filter-changed");
    }
    hasChanged() {
      var e = this.changed;
      return this.changed = !1, e;
    }
    setFilter(e, t, i, s) {
      this.filterList = [], Array.isArray(e) || (e = [{
        field: e,
        type: t,
        value: i,
        params: s
      }]), this.addFilter(e);
    }
    addFilter(e, t, i, s) {
      var o = !1;
      Array.isArray(e) || (e = [{
        field: e,
        type: t,
        value: i,
        params: s
      }]), e.forEach(e => {
        (e = this.findFilter(e)) && (this.filterList.push(e), o = !0);
      }), o && this.trackChanges();
    }
    findFilter(e) {
      var t;
      if (Array.isArray(e)) return this.findSubFilters(e);
      var i = !1;
      return "function" == typeof e.field ? i = function (t) {
        return e.field(t, e.type || {});
      } : me.filters[e.type] ? i = (t = this.table.columnManager.getColumnByField(e.field)) ? function (i) {
        return me.filters[e.type](e.value, t.getFieldValue(i), i, e.params || {});
      } : function (t) {
        return me.filters[e.type](e.value, t[e.field], t, e.params || {});
      } : console.warn("Filter Error - No such filter type found, ignoring: ", e.type), e.func = i, !!e.func && e;
    }
    findSubFilters(e) {
      var t = [];
      return e.forEach(e => {
        (e = this.findFilter(e)) && t.push(e);
      }), !!t.length && t;
    }
    getFilters(e, t) {
      var i = [];
      return e && (i = this.getHeaderFilters()), t && i.forEach(function (e) {
        "function" == typeof e.type && (e.type = "function");
      }), i = i.concat(this.filtersToArray(this.filterList, t));
    }
    filtersToArray(e, t) {
      var i = [];
      return e.forEach(e => {
        var s;
        Array.isArray(e) ? i.push(this.filtersToArray(e, t)) : (s = {
          field: e.field,
          type: e.type,
          value: e.value
        }, t && "function" == typeof s.type && (s.type = "function"), i.push(s));
      }), i;
    }
    getHeaderFilters() {
      var e = [];
      for (var t in this.headerFilters) e.push({
        field: t,
        type: this.headerFilters[t].type,
        value: this.headerFilters[t].value
      });
      return e;
    }
    removeFilter(e, t, i) {
      Array.isArray(e) || (e = [{
        field: e,
        type: t,
        value: i
      }]), e.forEach(e => {
        var t = -1;
        (t = "object" == typeof e.field ? this.filterList.findIndex(t => e === t) : this.filterList.findIndex(t => e.field === t.field && e.type === t.type && e.value === t.value)) > -1 ? this.filterList.splice(t, 1) : console.warn("Filter Error - No matching filter type found, ignoring: ", e.type);
      }), this.trackChanges();
    }
    clearFilter(e) {
      this.filterList = [], e && this.clearHeaderFilter(), this.trackChanges();
    }
    clearHeaderFilter() {
      this.headerFilters = {}, this.prevHeaderFilterChangeCheck = "{}", this.headerFilterColumns.forEach(e => {
        void 0 !== e.modules.filter.value && delete e.modules.filter.value, e.modules.filter.prevSuccess = void 0, this.reloadHeaderFilter(e);
      }), this.trackChanges();
    }
    search(e, t, i, s) {
      var o = [],
        n = [];
      return Array.isArray(t) || (t = [{
        field: t,
        type: i,
        value: s
      }]), t.forEach(e => {
        (e = this.findFilter(e)) && n.push(e);
      }), this.table.rowManager.rows.forEach(t => {
        var i = !0;
        n.forEach(e => {
          this.filterRecurse(e, t.getData()) || (i = !1);
        }), i && o.push("data" === e ? t.getData("data") : t.getComponent());
      }), o;
    }
    filter(e, t) {
      var i = [],
        s = [];
      return this.subscribedExternal("dataFiltering") && this.dispatchExternal("dataFiltering", this.getFilters(!0)), "remote" !== this.table.options.filterMode && (this.filterList.length || Object.keys(this.headerFilters).length) ? e.forEach(e => {
        this.filterRow(e) && i.push(e);
      }) : i = e.slice(0), this.subscribedExternal("dataFiltered") && (i.forEach(e => {
        s.push(e.getComponent());
      }), this.dispatchExternal("dataFiltered", this.getFilters(!0), s)), i;
    }
    filterRow(e, t) {
      var i = !0,
        s = e.getData();
      for (var o in this.filterList.forEach(e => {
        this.filterRecurse(e, s) || (i = !1);
      }), this.headerFilters) this.headerFilters[o].func(s) || (i = !1);
      return i;
    }
    filterRecurse(e, t) {
      var i = !1;
      return Array.isArray(e) ? e.forEach(e => {
        this.filterRecurse(e, t) && (i = !0);
      }) : i = e.func(t), i;
    }
  }
  var pe = {
    plaintext: function (e, t, i) {
      return this.emptyToSpace(this.sanitizeHTML(e.getValue()));
    },
    html: function (e, t, i) {
      return e.getValue();
    },
    textarea: function (e, t, i) {
      return e.getElement().style.whiteSpace = "pre-wrap", this.emptyToSpace(this.sanitizeHTML(e.getValue()));
    },
    money: function (e, t, i) {
      var s,
        o,
        n,
        r,
        a,
        l = parseFloat(e.getValue()),
        h = "",
        d = t.decimal || ".",
        c = t.thousand || ",",
        u = t.negativeSign || "-",
        m = t.symbol || "",
        p = !!t.symbolAfter,
        g = void 0 !== t.precision ? t.precision : 2;
      if (Number.isNaN(l)) return this.emptyToSpace(this.sanitizeHTML(e.getValue()));
      if (l < 0 && (l = Math.abs(l), h = u), s = !1 !== g ? l.toFixed(g) : l, o = (s = String(s).split("."))[0], n = s.length > 1 ? d + s[1] : "", !1 !== t.thousand) for (r = /(\d+)(\d{3})/; r.test(o);) o = o.replace(r, "$1" + c + "$2");
      return a = o + n, !0 === h ? (a = "(" + a + ")", p ? a + m : m + a) : p ? h + a + m : h + m + a;
    },
    link: function (e, t, i) {
      var s,
        o = e.getValue(),
        n = t.urlPrefix || "",
        r = t.download,
        l = o,
        h = document.createElement("a");
      if (t.labelField && (s = e.getData(), l = function e(t, i) {
        var s = i[t.shift()];
        return t.length && "object" == typeof s ? e(t, s) : s;
      }(t.labelField.split(this.table.options.nestedFieldSeparator), s)), t.label) switch (typeof t.label) {
        case "string":
          l = t.label;
          break;
        case "function":
          l = t.label(e);
      }
      if (l) {
        if (t.urlField && (s = e.getData(), o = a.retrieveNestedData(this.table.options.nestedFieldSeparator, t.urlField, s)), t.url) switch (typeof t.url) {
          case "string":
            o = t.url;
            break;
          case "function":
            o = t.url(e);
        }
        return h.setAttribute("href", n + o), t.target && h.setAttribute("target", t.target), t.download && (r = "function" == typeof r ? r(e) : !0 === r ? "" : r, h.setAttribute("download", r)), h.innerHTML = this.emptyToSpace(this.sanitizeHTML(l)), h;
      }
      return "&nbsp;";
    },
    image: function (e, t, i) {
      var s = document.createElement("img"),
        o = e.getValue();
      switch (t.urlPrefix && (o = t.urlPrefix + e.getValue()), t.urlSuffix && (o += t.urlSuffix), s.setAttribute("src", o), typeof t.height) {
        case "number":
          s.style.height = t.height + "px";
          break;
        case "string":
          s.style.height = t.height;
      }
      switch (typeof t.width) {
        case "number":
          s.style.width = t.width + "px";
          break;
        case "string":
          s.style.width = t.width;
      }
      return s.addEventListener("load", function () {
        e.getRow().normalizeHeight();
      }), s;
    },
    tickCross: function (e, t, i) {
      var s = e.getValue(),
        o = e.getElement(),
        n = t.allowEmpty,
        r = t.allowTruthy,
        a = Object.keys(t).includes("trueValue"),
        l = void 0 !== t.tickElement ? t.tickElement : '<svg enable-background="new 0 0 24 24" height="14" width="14" viewBox="0 0 24 24" xml:space="preserve" ><path class="tabulator-tick" clip-rule="evenodd" d="M21.652,3.211c-0.293-0.295-0.77-0.295-1.061,0L9.41,14.34  c-0.293,0.297-0.771,0.297-1.062,0L3.449,9.351C3.304,9.203,3.114,9.13,2.923,9.129C2.73,9.128,2.534,9.201,2.387,9.351  l-2.165,1.946C0.078,11.445,0,11.63,0,11.823c0,0.194,0.078,0.397,0.223,0.544l4.94,5.184c0.292,0.296,0.771,0.776,1.062,1.07  l2.124,2.141c0.292,0.293,0.769,0.293,1.062,0l14.366-14.34c0.293-0.294,0.293-0.777,0-1.071L21.652,3.211z" fill-rule="evenodd"/></svg>',
        h = void 0 !== t.crossElement ? t.crossElement : '<svg enable-background="new 0 0 24 24" height="14" width="14"  viewBox="0 0 24 24" xml:space="preserve" ><path class="tabulator-cross" d="M22.245,4.015c0.313,0.313,0.313,0.826,0,1.139l-6.276,6.27c-0.313,0.312-0.313,0.826,0,1.14l6.273,6.272  c0.313,0.313,0.313,0.826,0,1.14l-2.285,2.277c-0.314,0.312-0.828,0.312-1.142,0l-6.271-6.271c-0.313-0.313-0.828-0.313-1.141,0  l-6.276,6.267c-0.313,0.313-0.828,0.313-1.141,0l-2.282-2.28c-0.313-0.313-0.313-0.826,0-1.14l6.278-6.269  c0.313-0.312,0.313-0.826,0-1.14L1.709,5.147c-0.314-0.313-0.314-0.827,0-1.14l2.284-2.278C4.308,1.417,4.821,1.417,5.135,1.73  L11.405,8c0.314,0.314,0.828,0.314,1.141,0.001l6.276-6.267c0.312-0.312,0.826-0.312,1.141,0L22.245,4.015z"/></svg>';
      return a && s === t.trueValue || !a && (r && s || !0 === s || "true" === s || "True" === s || 1 === s || "1" === s) ? (o.setAttribute("aria-checked", !0), l || "") : !n || "null" !== s && "" !== s && null != s ? (o.setAttribute("aria-checked", !1), h || "") : (o.setAttribute("aria-checked", "mixed"), "");
    },
    datetime: function (e, t, i) {
      var s,
        o = this.table.dependencyRegistry.lookup(["luxon", "DateTime"], "DateTime"),
        n = t.inputFormat || "yyyy-MM-dd HH:mm:ss",
        r = t.outputFormat || "dd/MM/yyyy HH:mm:ss",
        a = void 0 !== t.invalidPlaceholder ? t.invalidPlaceholder : "",
        l = e.getValue();
      if (void 0 !== o) return (s = o.isDateTime(l) ? l : "x" === n ? o.fromMillis(l) : "iso" === n ? o.fromISO(String(l)) : o.fromFormat(String(l), n)).isValid ? (t.timezone && (s = s.setZone(t.timezone)), s.toFormat(r)) : !0 !== a && l ? "function" == typeof a ? a(l) : a : l;
      console.error("Format Error - 'datetime' formatter is dependant on luxon.js");
    },
    datetimediff: function (e, t, i) {
      var s,
        o = this.table.dependencyRegistry.lookup(["luxon", "DateTime"], "DateTime"),
        n = t.inputFormat || "yyyy-MM-dd HH:mm:ss",
        r = void 0 !== t.invalidPlaceholder ? t.invalidPlaceholder : "",
        a = void 0 !== t.suffix && t.suffix,
        l = void 0 !== t.unit ? t.unit : "days",
        h = void 0 !== t.humanize && t.humanize,
        d = void 0 !== t.date ? t.date : o.now(),
        c = e.getValue();
      if (void 0 !== o) return (s = o.isDateTime(c) ? c : "x" === n ? o.fromMillis(c) : "iso" === n ? o.fromISO(String(c)) : o.fromFormat(String(c), n)).isValid ? h ? s.diff(d, l).toHuman() + (a ? " " + a : "") : parseInt(s.diff(d, l)[l]) + (a ? " " + a : "") : !0 === r ? c : "function" == typeof r ? r(c) : r;
      console.error("Format Error - 'datetimediff' formatter is dependant on luxon.js");
    },
    lookup: function (e, t, i) {
      var s = e.getValue();
      return void 0 === t[s] ? (console.warn("Missing display value for " + s), s) : t[s];
    },
    star: function (e, t, i) {
      var s = e.getValue(),
        o = e.getElement(),
        n = t && t.stars ? t.stars : 5,
        r = document.createElement("span"),
        a = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      r.style.verticalAlign = "middle", a.setAttribute("width", "14"), a.setAttribute("height", "14"), a.setAttribute("viewBox", "0 0 512 512"), a.setAttribute("xml:space", "preserve"), a.style.padding = "0 1px", s = s && !Number.isNaN(s) ? parseInt(s) : 0, s = Math.max(0, Math.min(s, n));
      for (var l = 1; l <= n; l++) {
        var h = a.cloneNode(!0);
        h.innerHTML = l <= s ? '<polygon fill="#FFEA00" stroke="#C1AB60" stroke-width="37.6152" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="259.216,29.942 330.27,173.919 489.16,197.007 374.185,309.08 401.33,467.31 259.216,392.612 117.104,467.31 144.25,309.08 29.274,197.007 188.165,173.919 "/>' : '<polygon fill="#D2D2D2" stroke="#686868" stroke-width="37.6152" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="259.216,29.942 330.27,173.919 489.16,197.007 374.185,309.08 401.33,467.31 259.216,392.612 117.104,467.31 144.25,309.08 29.274,197.007 188.165,173.919 "/>', r.appendChild(h);
      }
      return o.style.whiteSpace = "nowrap", o.style.overflow = "hidden", o.style.textOverflow = "ellipsis", o.setAttribute("aria-label", s), r;
    },
    traffic: function (e, t, i) {
      var s,
        o,
        n = this.sanitizeHTML(e.getValue()) || 0,
        r = document.createElement("span"),
        a = t && t.max ? t.max : 100,
        l = t && t.min ? t.min : 0,
        h = t && void 0 !== t.color ? t.color : ["red", "orange", "green"],
        d = "#666666";
      if (!Number.isNaN(n) && void 0 !== e.getValue()) {
        switch (r.classList.add("tabulator-traffic-light"), o = parseFloat(n) <= a ? parseFloat(n) : a, o = parseFloat(o) >= l ? parseFloat(o) : l, s = (a - l) / 100, o = Math.round((o - l) / s), typeof h) {
          case "string":
            d = h;
            break;
          case "function":
            d = h(n);
            break;
          case "object":
            if (Array.isArray(h)) {
              var c = 100 / h.length,
                u = Math.floor(o / c);
              u = Math.min(u, h.length - 1), d = h[u = Math.max(u, 0)];
              break;
            }
        }
        return r.style.backgroundColor = d, r;
      }
    },
    progress: function (e, t = {}, i) {
      var s,
        n,
        r,
        a,
        l,
        h = this.sanitizeHTML(e.getValue()) || 0,
        d = e.getElement(),
        c = t.max ? t.max : 100,
        u = t.min ? t.min : 0,
        m = t.legendAlign ? t.legendAlign : "center";
      switch (n = parseFloat(h) <= c ? parseFloat(h) : c, n = parseFloat(n) >= u ? parseFloat(n) : u, s = (c - u) / 100, n = Math.round((n - u) / s), typeof t.color) {
        case "string":
          r = t.color;
          break;
        case "function":
          r = t.color(h);
          break;
        case "object":
          if (Array.isArray(t.color)) {
            let e = 100 / t.color.length,
              i = Math.floor(n / e);
            i = Math.min(i, t.color.length - 1), i = Math.max(i, 0), r = t.color[i];
            break;
          }
        default:
          r = "#2DC214";
      }
      switch (typeof t.legend) {
        case "string":
          a = t.legend;
          break;
        case "function":
          a = t.legend(h);
          break;
        case "boolean":
          a = h;
          break;
        default:
          a = !1;
      }
      switch (typeof t.legendColor) {
        case "string":
          l = t.legendColor;
          break;
        case "function":
          l = t.legendColor(h);
          break;
        case "object":
          if (Array.isArray(t.legendColor)) {
            let e = 100 / t.legendColor.length,
              i = Math.floor(n / e);
            i = Math.min(i, t.legendColor.length - 1), i = Math.max(i, 0), l = t.legendColor[i];
          }
          break;
        default:
          l = "#000";
      }
      d.style.minWidth = "30px", d.style.position = "relative", d.setAttribute("aria-label", n);
      var p = document.createElement("div");
      p.style.display = "inline-block", p.style.width = n + "%", p.style.backgroundColor = r, p.style.height = "100%", p.setAttribute("data-max", c), p.setAttribute("data-min", u);
      var g = document.createElement("div");
      if (g.style.position = "relative", g.style.width = "100%", g.style.height = "100%", a) {
        var b = document.createElement("div");
        b.style.position = "absolute", b.style.top = 0, b.style.left = 0, b.style.textAlign = m, b.style.width = "100%", b.style.color = l, b.innerHTML = a;
      }
      return i(function () {
        if (!(e instanceof o)) {
          var t = document.createElement("div");
          t.style.position = "absolute", t.style.top = "4px", t.style.bottom = "4px", t.style.left = "4px", t.style.right = "4px", d.appendChild(t), d = t;
        }
        d.appendChild(g), g.appendChild(p), a && g.appendChild(b);
      }), "";
    },
    color: function (e, t, i) {
      return e.getElement().style.backgroundColor = this.sanitizeHTML(e.getValue()), "";
    },
    buttonTick: function (e, t, i) {
      return '<svg enable-background="new 0 0 24 24" height="14" width="14" viewBox="0 0 24 24" xml:space="preserve" ><path fill="#2DC214" clip-rule="evenodd" d="M21.652,3.211c-0.293-0.295-0.77-0.295-1.061,0L9.41,14.34  c-0.293,0.297-0.771,0.297-1.062,0L3.449,9.351C3.304,9.203,3.114,9.13,2.923,9.129C2.73,9.128,2.534,9.201,2.387,9.351  l-2.165,1.946C0.078,11.445,0,11.63,0,11.823c0,0.194,0.078,0.397,0.223,0.544l4.94,5.184c0.292,0.296,0.771,0.776,1.062,1.07  l2.124,2.141c0.292,0.293,0.769,0.293,1.062,0l14.366-14.34c0.293-0.294,0.293-0.777,0-1.071L21.652,3.211z" fill-rule="evenodd"/></svg>';
    },
    buttonCross: function (e, t, i) {
      return '<svg enable-background="new 0 0 24 24" height="14" width="14" viewBox="0 0 24 24" xml:space="preserve" ><path fill="#CE1515" d="M22.245,4.015c0.313,0.313,0.313,0.826,0,1.139l-6.276,6.27c-0.313,0.312-0.313,0.826,0,1.14l6.273,6.272  c0.313,0.313,0.313,0.826,0,1.14l-2.285,2.277c-0.314,0.312-0.828,0.312-1.142,0l-6.271-6.271c-0.313-0.313-0.828-0.313-1.141,0  l-6.276,6.267c-0.313,0.313-0.828,0.313-1.141,0l-2.282-2.28c-0.313-0.313-0.313-0.826,0-1.14l6.278-6.269  c0.313-0.312,0.313-0.826,0-1.14L1.709,5.147c-0.314-0.313-0.314-0.827,0-1.14l2.284-2.278C4.308,1.417,4.821,1.417,5.135,1.73  L11.405,8c0.314,0.314,0.828,0.314,1.141,0.001l6.276-6.267c0.312-0.312,0.826-0.312,1.141,0L22.245,4.015z"/></svg>';
    },
    toggle: function (e, t, i) {
      var s,
        o,
        n = e.getValue(),
        r = t.size || 15,
        a = r + "px",
        l = !t.hasOwnProperty("onValue") || t.onValue,
        h = !!t.hasOwnProperty("offValue") && t.offValue,
        d = t.onTruthy ? n : n === l;
      return (s = document.createElement("div")).classList.add("tabulator-toggle"), d ? (s.classList.add("tabulator-toggle-on"), s.style.flexDirection = "row-reverse", t.onColor && (s.style.background = t.onColor)) : t.offColor && (s.style.background = t.offColor), s.style.width = 2.5 * r + "px", s.style.borderRadius = a, t.clickable && s.addEventListener("click", t => {
        e.setValue(d ? h : l);
      }), (o = document.createElement("div")).classList.add("tabulator-toggle-switch"), o.style.height = a, o.style.width = a, o.style.borderRadius = a, s.appendChild(o), s;
    },
    rownum: function (e, t, i) {
      var s = document.createElement("span"),
        o = e.getRow(),
        n = e.getTable();
      return o.watchPosition(e => {
        t.relativeToPage && (e += n.modules.page.getPageSize() * (n.modules.page.getPage() - 1)), s.innerText = e;
      }), s;
    },
    handle: function (e, t, i) {
      return e.getElement().classList.add("tabulator-row-handle"), "<div class='tabulator-row-handle-box'><div class='tabulator-row-handle-bar'></div><div class='tabulator-row-handle-bar'></div><div class='tabulator-row-handle-bar'></div></div>";
    },
    adaptable: function (e, t, i) {
      var s, o;
      return s = t.formatterLookup ? t.formatterLookup(e) : function (e) {
        var t = e.getValue(),
          i = "plaintext";
        switch (typeof t) {
          case "boolean":
            i = "tickCross";
            break;
          case "string":
            t.includes("\n") && (i = "textarea");
        }
        return i;
      }(e), t.paramsLookup && (o = "function" == typeof t.paramsLookup ? t.paramsLookup(s, e) : t.paramsLookup[s]), this.table.modules.format.lookupFormatter(s).call(this, e, o || {}, i);
    },
    array: function (e, t, i) {
      var s,
        o = t.delimiter || ",",
        n = e.getValue(),
        r = this.table;
      return t.valueMap && (s = "string" == typeof t.valueMap ? function (e) {
        return e.map(e => a.retrieveNestedData(r.options.nestedFieldSeparator, t.valueMap, e));
      } : t.valueMap), Array.isArray(n) ? (s && (n = s(n)), n.join(o)) : n;
    },
    json: function (e, t, i) {
      var s = t.indent || "\t",
        o = void 0 === t.multiline || t.multiline,
        n = t.replacer || null,
        r = e.getValue();
      return o && (e.getElement().style.whiteSpace = "pre-wrap"), JSON.stringify(r, n, s);
    }
  };
  class ge extends M {
    static moduleName = "format";
    static formatters = pe;
    constructor(e) {
      super(e), this.registerColumnOption("formatter"), this.registerColumnOption("formatterParams"), this.registerColumnOption("formatterPrint"), this.registerColumnOption("formatterPrintParams"), this.registerColumnOption("formatterClipboard"), this.registerColumnOption("formatterClipboardParams"), this.registerColumnOption("formatterHtmlOutput"), this.registerColumnOption("formatterHtmlOutputParams"), this.registerColumnOption("titleFormatter"), this.registerColumnOption("titleFormatterParams");
    }
    initialize() {
      this.subscribe("cell-format", this.formatValue.bind(this)), this.subscribe("cell-rendered", this.cellRendered.bind(this)), this.subscribe("column-layout", this.initializeColumn.bind(this)), this.subscribe("column-format", this.formatHeader.bind(this));
    }
    initializeColumn(e) {
      e.modules.format = this.lookupTypeFormatter(e, ""), void 0 !== e.definition.formatterPrint && (e.modules.format.print = this.lookupTypeFormatter(e, "Print")), void 0 !== e.definition.formatterClipboard && (e.modules.format.clipboard = this.lookupTypeFormatter(e, "Clipboard")), void 0 !== e.definition.formatterHtmlOutput && (e.modules.format.htmlOutput = this.lookupTypeFormatter(e, "HtmlOutput"));
    }
    lookupTypeFormatter(e, t) {
      var i = {
          params: e.definition["formatter" + t + "Params"] || {}
        },
        s = e.definition["formatter" + t];
      return i.formatter = this.lookupFormatter(s), i;
    }
    lookupFormatter(e) {
      var t;
      switch (typeof e) {
        case "string":
          ge.formatters[e] ? t = ge.formatters[e] : (console.warn("Formatter Error - No such formatter found: ", e), t = ge.formatters.plaintext);
          break;
        case "function":
          t = e;
          break;
        default:
          t = ge.formatters.plaintext;
      }
      return t;
    }
    cellRendered(e) {
      e.modules.format && e.modules.format.renderedCallback && !e.modules.format.rendered && (e.modules.format.renderedCallback(), e.modules.format.rendered = !0);
    }
    formatHeader(e, t, i) {
      var s, o, n, r;
      return e.definition.titleFormatter ? (s = this.lookupFormatter(e.definition.titleFormatter), n = t => {
        e.titleFormatterRendered = t;
      }, r = {
        getValue: function () {
          return t;
        },
        getElement: function () {
          return i;
        },
        getType: function () {
          return "header";
        },
        getColumn: function () {
          return e.getComponent();
        },
        getTable: () => this.table
      }, o = "function" == typeof (o = e.definition.titleFormatterParams || {}) ? o() : o, s.call(this, r, o, n)) : t;
    }
    formatValue(e) {
      var t = e.getComponent(),
        i = "function" == typeof e.column.modules.format.params ? e.column.modules.format.params(t) : e.column.modules.format.params;
      return e.column.modules.format.formatter.call(this, t, i, function (t) {
        e.modules.format || (e.modules.format = {}), e.modules.format.renderedCallback = t, e.modules.format.rendered = !1;
      });
    }
    formatExportValue(e, t) {
      var i,
        s = e.column.modules.format[t];
      if (s) {
        function o(t) {
          e.modules.format || (e.modules.format = {}), e.modules.format.renderedCallback = t, e.modules.format.rendered = !1;
        }
        return i = "function" == typeof s.params ? s.params(e.getComponent()) : s.params, s.formatter.call(this, e.getComponent(), i, o);
      }
      return this.formatValue(e);
    }
    sanitizeHTML(e) {
      if (e) {
        var t = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
          "/": "&#x2F;",
          "\u0060": "&#x60;",
          "=": "&#x3D;"
        };
        return String(e).replace(/[&<>"'\u0060=/]/g, function (e) {
          return t[e];
        });
      }
      return e;
    }
    emptyToSpace(e) {
      return null == e || "" === e ? "&nbsp;" : e;
    }
  }
  class be {
    constructor(e) {
      return this._group = e, this.type = "GroupComponent", new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._group.groupManager.table.componentFunctionBinder.handle("group", e._group, t);
        }
      });
    }
    getKey() {
      return this._group.key;
    }
    getField() {
      return this._group.field;
    }
    getElement() {
      return this._group.element;
    }
    getRows() {
      return this._group.getRows(!0);
    }
    getSubGroups() {
      return this._group.getSubGroups(!0);
    }
    getParentGroup() {
      return !!this._group.parent && this._group.parent.getComponent();
    }
    isVisible() {
      return this._group.visible;
    }
    show() {
      this._group.show();
    }
    hide() {
      this._group.hide();
    }
    toggle() {
      this._group.toggleVisibility();
    }
    scrollTo(e, t) {
      return this._group.groupManager.table.rowManager.scrollToRow(this._group, e, t);
    }
    _getSelf() {
      return this._group;
    }
    getTable() {
      return this._group.groupManager.table;
    }
  }
  class fe {
    constructor(e, t, i, s, o, n, r) {
      this.groupManager = e, this.parent = t, this.key = s, this.level = i, this.field = o, this.hasSubGroups = i < e.groupIDLookups.length - 1, this.addRow = this.hasSubGroups ? this._addRowToGroup : this._addRow, this.type = "group", this.old = r, this.rows = [], this.groups = [], this.groupList = [], this.generator = n, this.element = !1, this.elementContents = !1, this.height = 0, this.outerHeight = 0, this.initialized = !1, this.calcs = {}, this.initialized = !1, this.modules = {}, this.arrowElement = !1, this.visible = r ? r.visible : void 0 !== e.startOpen[i] ? e.startOpen[i] : e.startOpen[0], this.component = null, this.createElements(), this.addBindings(), this.createValueGroups();
    }
    wipe(e) {
      e || (this.groupList.length ? this.groupList.forEach(function (e) {
        e.wipe();
      }) : this.rows.forEach(e => {
        e.modules && delete e.modules.group;
      })), this.element = !1, this.arrowElement = !1, this.elementContents = !1;
    }
    createElements() {
      var e = document.createElement("div");
      e.classList.add("tabulator-arrow"), this.element = document.createElement("div"), this.element.classList.add("tabulator-row"), this.element.classList.add("tabulator-group"), this.element.classList.add("tabulator-group-level-" + this.level), this.element.setAttribute("role", "rowgroup"), this.arrowElement = document.createElement("div"), this.arrowElement.classList.add("tabulator-group-toggle"), this.arrowElement.appendChild(e), !1 !== this.groupManager.table.options.movableRows && this.groupManager.table.modExists("moveRow") && this.groupManager.table.modules.moveRow.initializeGroupHeader(this);
    }
    createValueGroups() {
      var e = this.level + 1;
      this.groupManager.allowedValues && this.groupManager.allowedValues[e] && this.groupManager.allowedValues[e].forEach(t => {
        this._createGroup(t, e);
      });
    }
    addBindings() {
      this.groupManager.table.options.groupToggleElement && ("arrow" == this.groupManager.table.options.groupToggleElement ? this.arrowElement : this.element).addEventListener("click", e => {
        "arrow" === this.groupManager.table.options.groupToggleElement && (e.stopPropagation(), e.stopImmediatePropagation()), setTimeout(() => {
          this.toggleVisibility();
        });
      });
    }
    _createGroup(e, t) {
      var i = t + "_" + e,
        s = new fe(this.groupManager, this, t, e, this.groupManager.groupIDLookups[t].field, this.groupManager.headerGenerator[t] || this.groupManager.headerGenerator[0], !!this.old && this.old.groups[i]);
      this.groups[i] = s, this.groupList.push(s);
    }
    _addRowToGroup(e) {
      var t = this.level + 1;
      if (this.hasSubGroups) {
        var i = this.groupManager.groupIDLookups[t].func(e.getData()),
          s = t + "_" + i;
        this.groupManager.allowedValues && this.groupManager.allowedValues[t] ? this.groups[s] && this.groups[s].addRow(e) : (this.groups[s] || this._createGroup(i, t), this.groups[s].addRow(e));
      }
    }
    _addRow(e) {
      this.rows.push(e), e.modules.group = this;
    }
    insertRow(e, t, i) {
      var s = this.conformRowData({});
      e.updateData(s);
      var o = this.rows.indexOf(t);
      o > -1 ? i ? this.rows.splice(o + 1, 0, e) : this.rows.splice(o, 0, e) : i ? this.rows.push(e) : this.rows.unshift(e), e.modules.group = this, this.groupManager.table.modExists("columnCalcs") && "table" != this.groupManager.table.options.columnCalcs && this.groupManager.table.modules.columnCalcs.recalcGroup(this), this.groupManager.updateGroupRows(!0);
    }
    scrollHeader(e) {
      this.arrowElement && (this.arrowElement.style.marginLeft = e, this.groupList.forEach(function (t) {
        t.scrollHeader(e);
      }));
    }
    getRowIndex(e) {}
    conformRowData(e) {
      return this.field ? e[this.field] = this.key : console.warn("Data Conforming Error - Cannot conform row data to match new group as groupBy is a function"), this.parent && (e = this.parent.conformRowData(e)), e;
    }
    removeRow(e) {
      var t = this.rows.indexOf(e),
        i = e.getElement();
      t > -1 && this.rows.splice(t, 1), this.groupManager.table.options.groupValues || this.rows.length ? (i.parentNode && i.parentNode.removeChild(i), this.groupManager.blockRedraw || (this.generateGroupHeaderContents(), this.groupManager.table.modExists("columnCalcs") && "table" != this.groupManager.table.options.columnCalcs && this.groupManager.table.modules.columnCalcs.recalcGroup(this))) : (this.parent ? this.parent.removeGroup(this) : this.groupManager.removeGroup(this), this.groupManager.updateGroupRows(!0));
    }
    removeGroup(e) {
      var t,
        i = e.level + "_" + e.key;
      this.groups[i] && (delete this.groups[i], (t = this.groupList.indexOf(e)) > -1 && this.groupList.splice(t, 1), this.groupList.length || (this.parent ? this.parent.removeGroup(this) : this.groupManager.removeGroup(this)));
    }
    getHeadersAndRows() {
      var e = [];
      return e.push(this), this._visSet(), this.calcs.top && (this.calcs.top.detachElement(), this.calcs.top.deleteCells()), this.calcs.bottom && (this.calcs.bottom.detachElement(), this.calcs.bottom.deleteCells()), this.visible ? this.groupList.length ? this.groupList.forEach(function (t) {
        e = e.concat(t.getHeadersAndRows());
      }) : ("table" != this.groupManager.table.options.columnCalcs && this.groupManager.table.modExists("columnCalcs") && this.groupManager.table.modules.columnCalcs.hasTopCalcs() && (this.calcs.top = this.groupManager.table.modules.columnCalcs.generateTopRow(this.rows), e.push(this.calcs.top)), e = e.concat(this.rows), "table" != this.groupManager.table.options.columnCalcs && this.groupManager.table.modExists("columnCalcs") && this.groupManager.table.modules.columnCalcs.hasBottomCalcs() && (this.calcs.bottom = this.groupManager.table.modules.columnCalcs.generateBottomRow(this.rows), e.push(this.calcs.bottom))) : this.groupList.length || "table" == this.groupManager.table.options.columnCalcs || this.groupManager.table.modExists("columnCalcs") && (this.groupManager.table.modules.columnCalcs.hasTopCalcs() && this.groupManager.table.options.groupClosedShowCalcs && (this.calcs.top = this.groupManager.table.modules.columnCalcs.generateTopRow(this.rows), e.push(this.calcs.top)), this.groupManager.table.modules.columnCalcs.hasBottomCalcs() && this.groupManager.table.options.groupClosedShowCalcs && (this.calcs.bottom = this.groupManager.table.modules.columnCalcs.generateBottomRow(this.rows), e.push(this.calcs.bottom))), e;
    }
    getData(e, t) {
      var i = [];
      return this._visSet(), (!e || e && this.visible) && this.rows.forEach(e => {
        i.push(e.getData(t || "data"));
      }), i;
    }
    getRowCount() {
      var e = 0;
      return this.groupList.length ? this.groupList.forEach(t => {
        e += t.getRowCount();
      }) : e = this.rows.length, e;
    }
    toggleVisibility() {
      this.visible ? this.hide() : this.show();
    }
    hide() {
      this.visible = !1, "basic" != this.groupManager.table.rowManager.getRenderMode() || this.groupManager.table.options.pagination || (this.element.classList.remove("tabulator-group-visible"), this.groupList.length ? this.groupList.forEach(e => {
        e.getHeadersAndRows().forEach(e => {
          e.detachElement();
        });
      }) : this.rows.forEach(e => {
        var t = e.getElement();
        t.parentNode.removeChild(t);
      })), this.groupManager.updateGroupRows(!0), this.groupManager.table.externalEvents.dispatch("groupVisibilityChanged", this.getComponent(), !1);
    }
    show() {
      if (this.visible = !0, "basic" != this.groupManager.table.rowManager.getRenderMode() || this.groupManager.table.options.pagination) this.groupManager.updateGroupRows(!0);else {
        this.element.classList.add("tabulator-group-visible");
        var e = this.generateElement();
        this.groupList.length ? this.groupList.forEach(t => {
          t.getHeadersAndRows().forEach(t => {
            var i = t.getElement();
            e.parentNode.insertBefore(i, e.nextSibling), t.initialize(), e = i;
          });
        }) : this.rows.forEach(t => {
          var i = t.getElement();
          e.parentNode.insertBefore(i, e.nextSibling), t.initialize(), e = i;
        }), this.groupManager.updateGroupRows(!0);
      }
      this.groupManager.table.externalEvents.dispatch("groupVisibilityChanged", this.getComponent(), !0);
    }
    _visSet() {
      var e = [];
      "function" == typeof this.visible && (this.rows.forEach(function (t) {
        e.push(t.getData());
      }), this.visible = this.visible(this.key, this.getRowCount(), e, this.getComponent()));
    }
    getRowGroup(e) {
      var t = !1;
      return this.groupList.length ? this.groupList.forEach(function (i) {
        var s = i.getRowGroup(e);
        s && (t = s);
      }) : this.rows.find(function (t) {
        return t === e;
      }) && (t = this), t;
    }
    getSubGroups(e) {
      var t = [];
      return this.groupList.forEach(function (i) {
        t.push(e ? i.getComponent() : i);
      }), t;
    }
    getRows(e, t) {
      var i = [];
      return t && this.groupList.length ? this.groupList.forEach(s => {
        i = i.concat(s.getRows(e, t));
      }) : this.rows.forEach(function (t) {
        i.push(e ? t.getComponent() : t);
      }), i;
    }
    generateGroupHeaderContents() {
      var e = [];
      for (this.getRows(!1, !0).forEach(function (t) {
        e.push(t.getData());
      }), this.elementContents = this.generator(this.key, this.getRowCount(), e, this.getComponent()); this.element.firstChild;) this.element.removeChild(this.element.firstChild);
      "string" == typeof this.elementContents ? this.element.innerHTML = this.elementContents : this.element.appendChild(this.elementContents), this.element.insertBefore(this.arrowElement, this.element.firstChild);
    }
    getPath(e = []) {
      return e.unshift(this.key), this.parent && this.parent.getPath(e), e;
    }
    getElement() {
      return this.elementContents ? this.element : this.generateElement();
    }
    generateElement() {
      this.addBindings = !1, this._visSet(), this.visible ? this.element.classList.add("tabulator-group-visible") : this.element.classList.remove("tabulator-group-visible");
      for (var e = 0; e < this.element.childNodes.length; ++e) this.element.childNodes[e].parentNode.removeChild(this.element.childNodes[e]);
      return this.generateGroupHeaderContents(), this.element;
    }
    detachElement() {
      this.element && this.element.parentNode && this.element.parentNode.removeChild(this.element);
    }
    normalizeHeight() {
      this.setHeight(this.element.clientHeight);
    }
    initialize(e) {
      this.initialized && !e || (this.normalizeHeight(), this.initialized = !0);
    }
    reinitialize() {
      this.initialized = !1, this.height = 0, a.elVisible(this.element) && this.initialize(!0);
    }
    setHeight(e) {
      this.height != e && (this.height = e, this.outerHeight = this.element.offsetHeight);
    }
    getHeight() {
      return this.outerHeight;
    }
    getGroup() {
      return this;
    }
    reinitializeHeight() {}
    calcHeight() {
      this.outerHeight = this.element.offsetHeight;
    }
    setCellHeight() {}
    clearCellHeight() {}
    deinitializeHeight() {}
    rendered() {}
    getComponent() {
      return this.component || (this.component = new be(this)), this.component;
    }
  }
  var ve = {
      cellEdit: function (e) {
        e.component.setValueProcessData(e.data.oldValue), e.component.cellRendered();
      },
      rowAdd: function (e) {
        e.component.deleteActual(), this.table.rowManager.checkPlaceholder();
      },
      rowDelete: function (e) {
        var t = this.table.rowManager.addRowActual(e.data.data, e.data.pos, e.data.index);
        this.table.options.groupBy && this.table.modExists("groupRows") && this.table.modules.groupRows.updateGroupRows(!0), this._rebindRow(e.component, t), this.table.rowManager.checkPlaceholder();
      },
      rowMove: function (e) {
        var t = e.data.posFrom - e.data.posTo > 0;
        this.table.rowManager.moveRowActual(e.component, this.table.rowManager.getRowFromPosition(e.data.posFrom), t), this.table.rowManager.regenerateRowPositions(), this.table.rowManager.reRenderInPosition();
      }
    },
    we = {
      cellEdit: function (e) {
        e.component.setValueProcessData(e.data.newValue), e.component.cellRendered();
      },
      rowAdd: function (e) {
        var t = this.table.rowManager.addRowActual(e.data.data, e.data.pos, e.data.index);
        this.table.options.groupBy && this.table.modExists("groupRows") && this.table.modules.groupRows.updateGroupRows(!0), this._rebindRow(e.component, t), this.table.rowManager.checkPlaceholder();
      },
      rowDelete: function (e) {
        e.component.deleteActual(), this.table.rowManager.checkPlaceholder();
      },
      rowMove: function (e) {
        this.table.rowManager.moveRowActual(e.component, this.table.rowManager.getRowFromPosition(e.data.posTo), e.data.after), this.table.rowManager.regenerateRowPositions(), this.table.rowManager.reRenderInPosition();
      }
    },
    Ce = {
      keybindings: {
        bindings: {
          undo: ["ctrl + 90", "meta + 90"],
          redo: ["ctrl + 89", "meta + 89"]
        },
        actions: {
          undo: function (e) {
            this.table.options.history && this.table.modExists("history") && this.table.modExists("edit") && (this.table.modules.edit.currentCell || (e.preventDefault(), this.table.modules.history.undo()));
          },
          redo: function (e) {
            this.table.options.history && this.table.modExists("history") && this.table.modExists("edit") && (this.table.modules.edit.currentCell || (e.preventDefault(), this.table.modules.history.redo()));
          }
        }
      }
    };
  class Ee extends M {
    static moduleName = "history";
    static moduleExtensions = Ce;
    static undoers = ve;
    static redoers = we;
    constructor(e) {
      super(e), this.history = [], this.index = -1, this.registerTableOption("history", !1);
    }
    initialize() {
      this.table.options.history && (this.subscribe("cell-value-updated", this.cellUpdated.bind(this)), this.subscribe("cell-delete", this.clearComponentHistory.bind(this)), this.subscribe("row-delete", this.rowDeleted.bind(this)), this.subscribe("rows-wipe", this.clear.bind(this)), this.subscribe("row-added", this.rowAdded.bind(this)), this.subscribe("row-move", this.rowMoved.bind(this))), this.registerTableFunction("undo", this.undo.bind(this)), this.registerTableFunction("redo", this.redo.bind(this)), this.registerTableFunction("getHistoryUndoSize", this.getHistoryUndoSize.bind(this)), this.registerTableFunction("getHistoryRedoSize", this.getHistoryRedoSize.bind(this)), this.registerTableFunction("clearHistory", this.clear.bind(this));
    }
    rowMoved(e, t, i) {
      this.action("rowMove", e, {
        posFrom: e.getPosition(),
        posTo: t.getPosition(),
        to: t,
        after: i
      });
    }
    rowAdded(e, t, i, s) {
      this.action("rowAdd", e, {
        data: t,
        pos: i,
        index: s
      });
    }
    rowDeleted(e) {
      var t, i;
      this.table.options.groupBy ? (t = (i = e.getComponent().getGroup()._getSelf().rows).indexOf(e)) && (t = i[t - 1]) : (t = e.table.rowManager.getRowIndex(e)) && (t = e.table.rowManager.rows[t - 1]), this.action("rowDelete", e, {
        data: e.getData(),
        pos: !t,
        index: t
      });
    }
    cellUpdated(e) {
      this.action("cellEdit", e, {
        oldValue: e.oldValue,
        newValue: e.value
      });
    }
    clear() {
      this.history = [], this.index = -1;
    }
    action(e, t, i) {
      this.history = this.history.slice(0, this.index + 1), this.history.push({
        type: e,
        component: t,
        data: i
      }), this.index++;
    }
    getHistoryUndoSize() {
      return this.index + 1;
    }
    getHistoryRedoSize() {
      return this.history.length - (this.index + 1);
    }
    clearComponentHistory(e) {
      var t = this.history.findIndex(function (t) {
        return t.component === e;
      });
      t > -1 && (this.history.splice(t, 1), t <= this.index && this.index--, this.clearComponentHistory(e));
    }
    undo() {
      if (this.index > -1) {
        let e = this.history[this.index];
        return Ee.undoers[e.type].call(this, e), this.index--, this.dispatchExternal("historyUndo", e.type, e.component.getComponent(), e.data), !0;
      }
      return console.warn(this.options("history") ? "History Undo Error - No more history to undo" : "History module not enabled"), !1;
    }
    redo() {
      if (this.history.length - 1 > this.index) {
        this.index++;
        let e = this.history[this.index];
        return Ee.redoers[e.type].call(this, e), this.dispatchExternal("historyRedo", e.type, e.component.getComponent(), e.data), !0;
      }
      return console.warn(this.options("history") ? "History Redo Error - No more history to redo" : "History module not enabled"), !1;
    }
    _rebindRow(e, t) {
      this.history.forEach(function (i) {
        if (i.component instanceof p) i.component === e && (i.component = t);else if (i.component instanceof n && i.component.row === e) {
          var s = i.component.column.getField();
          s && (i.component = t.getCell(s));
        }
      });
    }
  }
  var ye = {
    csv: function (e) {
      var t = [],
        i = 0,
        s = 0,
        o = !1;
      for (let n = 0; n < e.length; n++) {
        let r = e[n],
          a = e[n + 1];
        t[i] || (t[i] = []), t[i][s] || (t[i][s] = ""), '"' == r && o && '"' == a ? (t[i][s] += r, n++) : '"' != r ? "," != r || o ? "\r" != r || "\n" != a || o ? "\r" != r && "\n" != r || o ? t[i][s] += r : (s = 0, i++) : (s = 0, i++, n++) : s++ : o = !o;
      }
      return t;
    },
    json: function (e) {
      try {
        return JSON.parse(e);
      } catch (e) {
        return console.warn("JSON Import Error - File contents is invalid JSON", e), Promise.reject();
      }
    },
    array: function (e) {
      return e;
    },
    xlsx: function (e) {
      var t = this.dependencyRegistry.lookup("XLSX"),
        i = t.read(e),
        s = i.Sheets[i.SheetNames[0]];
      return t.utils.sheet_to_json(s, {
        header: 1
      });
    }
  };
  class Re extends M {
    static moduleName = "import";
    static importers = ye;
    constructor(e) {
      super(e), this.registerTableOption("importFormat"), this.registerTableOption("importReader", "text"), this.registerTableOption("importHeaderTransform"), this.registerTableOption("importValueTransform"), this.registerTableOption("importDataValidator"), this.registerTableOption("importFileValidator");
    }
    initialize() {
      this.registerTableFunction("import", this.importFromFile.bind(this)), this.table.options.importFormat && (this.subscribe("data-loading", this.loadDataCheck.bind(this), 10), this.subscribe("data-load", this.loadData.bind(this), 10));
    }
    loadDataCheck(e) {
      return this.table.options.importFormat && ("string" == typeof e || Array.isArray(e) && e.length && Array.isArray(e));
    }
    loadData(e, t, i, s, o) {
      return this.importData(this.lookupImporter(), e).then(this.structureData.bind(this)).catch(e => (console.error("Import Error:", e || "Unable to import data"), Promise.reject(e)));
    }
    lookupImporter(e) {
      var t;
      return e || (e = this.table.options.importFormat), (t = "string" == typeof e ? Re.importers[e] : e) || console.error("Import Error - Importer not found:", e), t;
    }
    importFromFile(e, t, i) {
      var s = this.lookupImporter(e);
      if (s) return this.pickFile(t, i).then(this.importData.bind(this, s)).then(this.structureData.bind(this)).then(this.mutateData.bind(this)).then(this.validateData.bind(this)).then(this.setData.bind(this)).catch(e => (this.dispatch("import-error", e), this.dispatchExternal("importError", e), console.error("Import Error:", e || "Unable to import file"), this.table.dataLoader.alertError(), setTimeout(() => {
        this.table.dataLoader.clearAlert();
      }, 3e3), Promise.reject(e)));
    }
    pickFile(e, t) {
      return new Promise((i, s) => {
        var o = document.createElement("input");
        o.type = "file", o.accept = e, o.addEventListener("change", e => {
          var n = o.files[0],
            r = new FileReader(),
            a = this.validateFile(n);
          if (!0 === a) {
            switch (this.dispatch("import-importing", o.files), this.dispatchExternal("importImporting", o.files), t || this.table.options.importReader) {
              case "buffer":
                r.readAsArrayBuffer(n);
                break;
              case "binary":
                r.readAsBinaryString(n);
                break;
              case "url":
                r.readAsDataURL(n);
                break;
              default:
                r.readAsText(n);
            }
            r.onload = e => {
              i(r.result);
            }, r.onerror = e => {
              console.warn("File Load Error - Unable to read file"), s(e);
            };
          } else s(a);
        }), this.dispatch("import-choose"), this.dispatchExternal("importChoose"), o.click();
      });
    }
    importData(e, t) {
      var i;
      return this.table.dataLoader.alertLoader(), new Promise((s, o) => {
        setTimeout(() => {
          (i = e.call(this.table, t)) instanceof Promise || i ? s(i) : o();
        }, 10);
      });
    }
    structureData(e) {
      return Array.isArray(e) && e.length && Array.isArray(e[0]) ? this.table.options.autoColumns ? this.structureArrayToObject(e) : this.structureArrayToColumns(e) : e;
    }
    mutateData(e) {
      var t = [];
      return Array.isArray(e) ? e.forEach(e => {
        t.push(this.table.modules.mutator.transformRow(e, "import"));
      }) : t = e, t;
    }
    transformHeader(e) {
      var t = [];
      return this.table.options.importHeaderTransform ? (e.forEach(i => {
        t.push(this.table.options.importHeaderTransform.call(this.table, i, e));
      }), t) : e;
    }
    transformData(e) {
      var t = [];
      return this.table.options.importValueTransform ? (e.forEach(i => {
        t.push(this.table.options.importValueTransform.call(this.table, i, e));
      }), t) : e;
    }
    structureArrayToObject(e) {
      var t = this.transformHeader(e.shift());
      return e.map(e => {
        var i = {};
        return e = this.transformData(e), t.forEach((t, s) => {
          i[t] = e[s];
        }), i;
      });
    }
    structureArrayToColumns(e) {
      var t = [],
        i = this.transformHeader(e[0]),
        s = this.table.getColumns();
      return s[0] && i[0] && s[0].getDefinition().title === i[0] && e.shift(), e.forEach(e => {
        var i = {};
        (e = this.transformData(e)).forEach((e, t) => {
          var o = s[t];
          o && (i[o.getField()] = e);
        }), t.push(i);
      }), t;
    }
    validateFile(e) {
      return !this.table.options.importFileValidator || this.table.options.importFileValidator.call(this.table, e);
    }
    validateData(e) {
      var t;
      return this.table.options.importDataValidator ? !0 === (t = this.table.options.importDataValidator.call(this.table, e)) ? e : Promise.reject(t) : e;
    }
    setData(e) {
      return this.dispatch("import-imported", e), this.dispatchExternal("importImported", e), this.table.dataLoader.clearAlert(), this.table.setData(e);
    }
  }
  var xe = {
      navPrev: "shift + 9",
      navNext: 9,
      navUp: 38,
      navDown: 40,
      navLeft: 37,
      navRight: 39,
      scrollPageUp: 33,
      scrollPageDown: 34,
      scrollToStart: 36,
      scrollToEnd: 35
    },
    Te = {
      keyBlock: function (e) {
        e.stopPropagation(), e.preventDefault();
      },
      scrollPageUp: function (e) {
        var t = this.table.rowManager,
          i = t.scrollTop - t.element.clientHeight;
        e.preventDefault(), t.displayRowsCount && (i >= 0 ? t.element.scrollTop = i : t.scrollToRow(t.getDisplayRows()[0])), this.table.element.focus();
      },
      scrollPageDown: function (e) {
        var t = this.table.rowManager,
          i = t.scrollTop + t.element.clientHeight,
          s = t.element.scrollHeight;
        e.preventDefault(), t.displayRowsCount && (i <= s ? t.element.scrollTop = i : t.scrollToRow(t.getDisplayRows()[t.displayRowsCount - 1])), this.table.element.focus();
      },
      scrollToStart: function (e) {
        var t = this.table.rowManager;
        e.preventDefault(), t.displayRowsCount && t.scrollToRow(t.getDisplayRows()[0]), this.table.element.focus();
      },
      scrollToEnd: function (e) {
        var t = this.table.rowManager;
        e.preventDefault(), t.displayRowsCount && t.scrollToRow(t.getDisplayRows()[t.displayRowsCount - 1]), this.table.element.focus();
      },
      navPrev: function (e) {
        this.dispatch("keybinding-nav-prev", e);
      },
      navNext: function (e) {
        this.dispatch("keybinding-nav-next", e);
      },
      navLeft: function (e) {
        this.dispatch("keybinding-nav-left", e);
      },
      navRight: function (e) {
        this.dispatch("keybinding-nav-right", e);
      },
      navUp: function (e) {
        this.dispatch("keybinding-nav-up", e);
      },
      navDown: function (e) {
        this.dispatch("keybinding-nav-down", e);
      }
    };
  class ke extends M {
    static moduleName = "keybindings";
    static bindings = xe;
    static actions = Te;
    constructor(e) {
      super(e), this.watchKeys = null, this.pressedKeys = null, this.keyupBinding = !1, this.keydownBinding = !1, this.registerTableOption("keybindings", {}), this.registerTableOption("tabEndNewRow", !1);
    }
    initialize() {
      var e = this.table.options.keybindings,
        t = {};
      this.watchKeys = {}, this.pressedKeys = [], !1 !== e && (Object.assign(t, ke.bindings), Object.assign(t, e), this.mapBindings(t), this.bindEvents()), this.subscribe("table-destroy", this.clearBindings.bind(this));
    }
    mapBindings(e) {
      for (let t in e) ke.actions[t] ? e[t] && ("object" != typeof e[t] && (e[t] = [e[t]]), e[t].forEach(e => {
        (Array.isArray(e) ? e : [e]).forEach(e => {
          this.mapBinding(t, e);
        });
      })) : console.warn("Key Binding Error - no such action:", t);
    }
    getKeyCode(e) {
      if (1 === e.key.length) return e.key.toUpperCase().charCodeAt(0);
      return {
        Enter: 13,
        Escape: 27,
        Tab: 9,
        Backspace: 8,
        Delete: 46,
        ArrowUp: 38,
        ArrowDown: 40,
        ArrowLeft: 37,
        ArrowRight: 39,
        Home: 36,
        End: 35,
        PageUp: 33,
        PageDown: 34,
        Insert: 45
      }[e.key] || e.keyCode || 0;
    }
    mapBinding(e, t) {
      var i = {
        action: ke.actions[e],
        keys: [],
        ctrl: !1,
        shift: !1,
        meta: !1
      };
      t.toString().toLowerCase().split(" ").join("").split("+").forEach(e => {
        switch (e) {
          case "ctrl":
            i.ctrl = !0;
            break;
          case "shift":
            i.shift = !0;
            break;
          case "meta":
            i.meta = !0;
            break;
          default:
            e = isNaN(e) ? e.toUpperCase().charCodeAt(0) : parseInt(e), i.keys.push(e), this.watchKeys[e] || (this.watchKeys[e] = []), this.watchKeys[e].push(i);
        }
      });
    }
    bindEvents() {
      var e = this;
      this.keyupBinding = function (t) {
        var i = e.getKeyCode(t),
          s = e.watchKeys[i];
        s && (e.pressedKeys.push(i), s.forEach(function (i) {
          e.checkBinding(t, i);
        }));
      }, this.keydownBinding = function (t) {
        var i = e.getKeyCode(t);
        if (e.watchKeys[i]) {
          var s = e.pressedKeys.indexOf(i);
          s > -1 && e.pressedKeys.splice(s, 1);
        }
      }, this.table.element.addEventListener("keydown", this.keyupBinding), this.table.element.addEventListener("keyup", this.keydownBinding);
    }
    clearBindings() {
      this.keyupBinding && this.table.element.removeEventListener("keydown", this.keyupBinding), this.keydownBinding && this.table.element.removeEventListener("keyup", this.keydownBinding);
    }
    checkBinding(e, t) {
      var i = !0;
      return e.ctrlKey == t.ctrl && e.shiftKey == t.shift && e.metaKey == t.meta && (t.keys.forEach(e => {
        -1 == this.pressedKeys.indexOf(e) && (i = !1);
      }), i && t.action.call(this, e), !0);
    }
  }
  var Me = {
      delete: function (e, t, i) {
        e.delete();
      }
    },
    Le = {
      insert: function (e, t, i) {
        return this.table.addRow(e.getData(), void 0, t), !0;
      },
      add: function (e, t, i) {
        return this.table.addRow(e.getData()), !0;
      },
      update: function (e, t, i) {
        return !!t && (t.update(e.getData()), !0);
      },
      replace: function (e, t, i) {
        return !!t && (this.table.addRow(e.getData(), void 0, t), t.delete(), !0);
      }
    };
  class De extends M {
    static moduleName = "moveRow";
    static senders = Me;
    static receivers = Le;
    constructor(e) {
      super(e), this.placeholderElement = this.createPlaceholderElement(), this.hoverElement = !1, this.checkTimeout = !1, this.checkPeriod = 150, this.moving = !1, this.toRow = !1, this.toRowAfter = !1, this.hasHandle = !1, this.startY = 0, this.startX = 0, this.moveHover = this.moveHover.bind(this), this.endMove = this.endMove.bind(this), this.tableRowDropEvent = !1, this.touchMove = !1, this.connection = !1, this.connectionSelectorsTables = !1, this.connectionSelectorsElements = !1, this.connectionElements = [], this.connections = [], this.connectedTable = !1, this.connectedRow = !1, this.registerTableOption("movableRows", !1), this.registerTableOption("movableRowsConnectedTables", !1), this.registerTableOption("movableRowsConnectedElements", !1), this.registerTableOption("movableRowsSender", !1), this.registerTableOption("movableRowsReceiver", "insert"), this.registerColumnOption("rowHandle");
    }
    createPlaceholderElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-row"), e.classList.add("tabulator-row-placeholder"), e;
    }
    initialize() {
      this.table.options.movableRows && (this.connectionSelectorsTables = this.table.options.movableRowsConnectedTables, this.connectionSelectorsElements = this.table.options.movableRowsConnectedElements, this.connection = this.connectionSelectorsTables || this.connectionSelectorsElements, this.subscribe("cell-init", this.initializeCell.bind(this)), this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("row-init", this.initializeRow.bind(this)));
    }
    initializeGroupHeader(e) {
      var t = this,
        i = {};
      i.mouseup = function (i) {
        t.tableRowDrop(i, e);
      }.bind(t), i.mousemove = function (i) {
        var s;
        i.pageY - a.elOffset(e.element).top + t.table.rowManager.element.scrollTop > e.getHeight() / 2 ? t.toRow === e && t.toRowAfter || ((s = e.getElement()).parentNode.insertBefore(t.placeholderElement, s.nextSibling), t.moveRow(e, !0)) : (t.toRow !== e || t.toRowAfter) && (s = e.getElement()).previousSibling && (s.parentNode.insertBefore(t.placeholderElement, s), t.moveRow(e, !1));
      }.bind(t), e.modules.moveRow = i;
    }
    initializeRow(e) {
      var t,
        i = this,
        s = {};
      s.mouseup = function (t) {
        i.tableRowDrop(t, e);
      }.bind(i), s.mousemove = function (t) {
        var s = e.getElement();
        t.pageY - a.elOffset(s).top + i.table.rowManager.element.scrollTop > e.getHeight() / 2 ? i.toRow === e && i.toRowAfter || (s.parentNode.insertBefore(i.placeholderElement, s.nextSibling), i.moveRow(e, !0)) : (i.toRow !== e || i.toRowAfter) && (s.parentNode.insertBefore(i.placeholderElement, s), i.moveRow(e, !1));
      }.bind(i), this.hasHandle || ((t = e.getElement()).addEventListener("mousedown", function (t) {
        1 === t.which && (i.checkTimeout = setTimeout(function () {
          i.startMove(t, e);
        }, i.checkPeriod));
      }), t.addEventListener("mouseup", function (e) {
        1 === e.which && i.checkTimeout && clearTimeout(i.checkTimeout);
      }), this.bindTouchEvents(e, e.getElement())), e.modules.moveRow = s;
    }
    initializeColumn(e) {
      e.definition.rowHandle && !1 !== this.table.options.movableRows && (this.hasHandle = !0);
    }
    initializeCell(e) {
      if (e.column.definition.rowHandle && !1 !== this.table.options.movableRows) {
        var t = this,
          i = e.getElement(!0);
        i.addEventListener("mousedown", function (i) {
          1 === i.which && (t.checkTimeout = setTimeout(function () {
            t.startMove(i, e.row);
          }, t.checkPeriod));
        }), i.addEventListener("mouseup", function (e) {
          1 === e.which && t.checkTimeout && clearTimeout(t.checkTimeout);
        }), this.bindTouchEvents(e.row, i);
      }
    }
    bindTouchEvents(e, t) {
      var i,
        s,
        o,
        n,
        r,
        a,
        l = !1;
      t.addEventListener("touchstart", t => {
        this.checkTimeout = setTimeout(() => {
          this.touchMove = !0, i = e.nextRow(), o = i ? i.getHeight() / 2 : 0, s = e.prevRow(), n = s ? s.getHeight() / 2 : 0, r = 0, a = 0, l = !1, this.startMove(t, e);
        }, this.checkPeriod);
      }, {
        passive: !0
      }), this.moving, this.toRow, this.toRowAfter, t.addEventListener("touchmove", t => {
        var h, d;
        this.moving && (t.preventDefault(), this.moveHover(t), l || (l = t.touches[0].pageY), (h = t.touches[0].pageY - l) > 0 ? i && h - r > o && (d = i) !== e && (l = t.touches[0].pageY, d.getElement().parentNode.insertBefore(this.placeholderElement, d.getElement().nextSibling), this.moveRow(d, !0)) : s && -h - a > n && (d = s) !== e && (l = t.touches[0].pageY, d.getElement().parentNode.insertBefore(this.placeholderElement, d.getElement()), this.moveRow(d, !1)), d && (i = d.nextRow(), r = o, o = i ? i.getHeight() / 2 : 0, s = d.prevRow(), a = n, n = s ? s.getHeight() / 2 : 0));
      }), t.addEventListener("touchend", e => {
        this.checkTimeout && clearTimeout(this.checkTimeout), this.moving && (this.endMove(e), this.touchMove = !1);
      });
    }
    _bindMouseMove() {
      this.table.rowManager.getDisplayRows().forEach(e => {
        ("row" === e.type || "group" === e.type) && e.modules.moveRow && e.modules.moveRow.mousemove && e.getElement().addEventListener("mousemove", e.modules.moveRow.mousemove);
      });
    }
    _unbindMouseMove() {
      this.table.rowManager.getDisplayRows().forEach(e => {
        ("row" === e.type || "group" === e.type) && e.modules.moveRow && e.modules.moveRow.mousemove && e.getElement().removeEventListener("mousemove", e.modules.moveRow.mousemove);
      });
    }
    startMove(e, t) {
      var i = t.getElement();
      this.setStartPosition(e, t), this.moving = t, this.table.element.classList.add("tabulator-block-select"), this.placeholderElement.style.width = t.getWidth() + "px", this.placeholderElement.style.height = t.getHeight() + "px", this.connection ? (this.table.element.classList.add("tabulator-movingrow-sending"), this.connectToTables(t)) : (i.parentNode.insertBefore(this.placeholderElement, i), i.parentNode.removeChild(i)), this.hoverElement = i.cloneNode(!0), this.hoverElement.classList.add("tabulator-moving"), this.connection ? (document.body.appendChild(this.hoverElement), this.hoverElement.style.left = "0", this.hoverElement.style.top = "0", this.hoverElement.style.width = this.table.element.clientWidth + "px", this.hoverElement.style.whiteSpace = "nowrap", this.hoverElement.style.overflow = "hidden", this.hoverElement.style.pointerEvents = "none") : (this.table.rowManager.getTableElement().appendChild(this.hoverElement), this.hoverElement.style.left = "0", this.hoverElement.style.top = "0", this._bindMouseMove()), document.body.addEventListener("mousemove", this.moveHover), document.body.addEventListener("mouseup", this.endMove), this.dispatchExternal("rowMoving", t.getComponent()), this.moveHover(e);
    }
    setStartPosition(e, t) {
      var i,
        s,
        o = this.touchMove ? e.touches[0].pageX : e.pageX,
        n = this.touchMove ? e.touches[0].pageY : e.pageY;
      i = t.getElement(), this.connection ? (s = i.getBoundingClientRect(), this.startX = s.left - o + window.pageXOffset, this.startY = s.top - n + window.pageYOffset) : this.startY = n - i.getBoundingClientRect().top;
    }
    endMove(e) {
      e && 1 !== e.which && !this.touchMove || (this._unbindMouseMove(), this.connection || (this.placeholderElement.parentNode.insertBefore(this.moving.getElement(), this.placeholderElement.nextSibling), this.placeholderElement.parentNode.removeChild(this.placeholderElement)), this.hoverElement.parentNode.removeChild(this.hoverElement), this.table.element.classList.remove("tabulator-block-select"), this.toRow ? this.table.rowManager.moveRow(this.moving, this.toRow, this.toRowAfter) : this.dispatchExternal("rowMoveCancelled", this.moving.getComponent()), this.moving = !1, this.toRow = !1, this.toRowAfter = !1, document.body.removeEventListener("mousemove", this.moveHover), document.body.removeEventListener("mouseup", this.endMove), this.connection && (this.table.element.classList.remove("tabulator-movingrow-sending"), this.disconnectFromTables()));
    }
    moveRow(e, t) {
      this.toRow = e, this.toRowAfter = t;
    }
    moveHover(e) {
      this.connection ? this.moveHoverConnections.call(this, e) : this.moveHoverTable.call(this, e);
    }
    moveHoverTable(e) {
      var t = this.table.rowManager.getElement(),
        i = t.scrollTop,
        s = (this.touchMove ? e.touches[0].pageY : e.pageY) - t.getBoundingClientRect().top + i;
      this.hoverElement.style.top = Math.min(s - this.startY, this.table.rowManager.element.scrollHeight - this.hoverElement.offsetHeight) + "px";
    }
    moveHoverConnections(e) {
      this.hoverElement.style.left = this.startX + (this.touchMove ? e.touches[0].pageX : e.pageX) + "px", this.hoverElement.style.top = this.startY + (this.touchMove ? e.touches[0].pageY : e.pageY) + "px";
    }
    elementRowDrop(e, t, i) {
      this.dispatchExternal("movableRowsElementDrop", e, t, !!i && i.getComponent());
    }
    connectToTables(e) {
      var t;
      this.connectionSelectorsTables && (t = this.commsConnections(this.connectionSelectorsTables), this.dispatchExternal("movableRowsSendingStart", t), this.commsSend(this.connectionSelectorsTables, "moveRow", "connect", {
        row: e
      })), this.connectionSelectorsElements && (this.connectionElements = [], Array.isArray(this.connectionSelectorsElements) || (this.connectionSelectorsElements = [this.connectionSelectorsElements]), this.connectionSelectorsElements.forEach(e => {
        "string" == typeof e ? this.connectionElements = this.connectionElements.concat(Array.prototype.slice.call(document.querySelectorAll(e))) : this.connectionElements.push(e);
      }), this.connectionElements.forEach(e => {
        var t = t => {
          this.elementRowDrop(t, e, this.moving);
        };
        e.addEventListener("mouseup", t), e.tabulatorElementDropEvent = t, e.classList.add("tabulator-movingrow-receiving");
      }));
    }
    disconnectFromTables() {
      var e;
      this.connectionSelectorsTables && (e = this.commsConnections(this.connectionSelectorsTables), this.dispatchExternal("movableRowsSendingStop", e), this.commsSend(this.connectionSelectorsTables, "moveRow", "disconnect")), this.connectionElements.forEach(e => {
        e.classList.remove("tabulator-movingrow-receiving"), e.removeEventListener("mouseup", e.tabulatorElementDropEvent), delete e.tabulatorElementDropEvent;
      });
    }
    connect(e, t) {
      return this.connectedTable ? (console.warn("Move Row Error - Table cannot accept connection, already connected to table:", this.connectedTable), !1) : (this.connectedTable = e, this.connectedRow = t, this.table.element.classList.add("tabulator-movingrow-receiving"), this.table.rowManager.getDisplayRows().forEach(e => {
        "row" === e.type && e.modules.moveRow && e.modules.moveRow.mouseup && e.getElement().addEventListener("mouseup", e.modules.moveRow.mouseup);
      }), this.tableRowDropEvent = this.tableRowDrop.bind(this), this.table.element.addEventListener("mouseup", this.tableRowDropEvent), this.dispatchExternal("movableRowsReceivingStart", t, e), !0);
    }
    disconnect(e) {
      e === this.connectedTable ? (this.connectedTable = !1, this.connectedRow = !1, this.table.element.classList.remove("tabulator-movingrow-receiving"), this.table.rowManager.getDisplayRows().forEach(e => {
        "row" === e.type && e.modules.moveRow && e.modules.moveRow.mouseup && e.getElement().removeEventListener("mouseup", e.modules.moveRow.mouseup);
      }), this.table.element.removeEventListener("mouseup", this.tableRowDropEvent), this.dispatchExternal("movableRowsReceivingStop", e)) : console.warn("Move Row Error - trying to disconnect from non connected table");
    }
    dropComplete(e, t, i) {
      var s = !1;
      if (i) {
        switch (typeof this.table.options.movableRowsSender) {
          case "string":
            s = De.senders[this.table.options.movableRowsSender];
            break;
          case "function":
            s = this.table.options.movableRowsSender;
        }
        s ? s.call(this, this.moving ? this.moving.getComponent() : void 0, t ? t.getComponent() : void 0, e) : this.table.options.movableRowsSender && console.warn("Mover Row Error - no matching sender found:", this.table.options.movableRowsSender), this.dispatchExternal("movableRowsSent", this.moving.getComponent(), t ? t.getComponent() : void 0, e);
      } else this.dispatchExternal("movableRowsSentFailed", this.moving.getComponent(), t ? t.getComponent() : void 0, e);
      this.endMove();
    }
    tableRowDrop(e, t) {
      var i = !1,
        s = !1;
      switch (e.stopImmediatePropagation(), typeof this.table.options.movableRowsReceiver) {
        case "string":
          i = De.receivers[this.table.options.movableRowsReceiver];
          break;
        case "function":
          i = this.table.options.movableRowsReceiver;
      }
      i ? s = i.call(this, this.connectedRow.getComponent(), t ? t.getComponent() : void 0, this.connectedTable) : console.warn("Mover Row Error - no matching receiver found:", this.table.options.movableRowsReceiver), s ? this.dispatchExternal("movableRowsReceived", this.connectedRow.getComponent(), t ? t.getComponent() : void 0, this.connectedTable) : this.dispatchExternal("movableRowsReceivedFailed", this.connectedRow.getComponent(), t ? t.getComponent() : void 0, this.connectedTable), this.commsSend(this.connectedTable, "moveRow", "dropcomplete", {
        row: t,
        success: s
      });
    }
    commsReceived(e, t, i) {
      switch (t) {
        case "connect":
          return this.connect(e, i.row);
        case "disconnect":
          return this.disconnect(e);
        case "dropcomplete":
          return this.dropComplete(e, i.row, i.success);
      }
    }
  }
  var Se = {};
  class ze extends M {
    static moduleName = "mutator";
    static mutators = Se;
    constructor(e) {
      super(e), this.allowedTypes = ["", "data", "edit", "clipboard", "import"], this.enabled = !0, this.registerColumnOption("mutator"), this.registerColumnOption("mutatorParams"), this.registerColumnOption("mutatorData"), this.registerColumnOption("mutatorDataParams"), this.registerColumnOption("mutatorEdit"), this.registerColumnOption("mutatorEditParams"), this.registerColumnOption("mutatorClipboard"), this.registerColumnOption("mutatorClipboardParams"), this.registerColumnOption("mutatorImport"), this.registerColumnOption("mutatorImportParams"), this.registerColumnOption("mutateLink");
    }
    initialize() {
      this.subscribe("cell-value-changing", this.transformCell.bind(this)), this.subscribe("cell-value-changed", this.mutateLink.bind(this)), this.subscribe("column-layout", this.initializeColumn.bind(this)), this.subscribe("row-data-init-before", this.rowDataChanged.bind(this)), this.subscribe("row-data-changing", this.rowDataChanged.bind(this));
    }
    rowDataChanged(e, t, i) {
      return this.transformRow(t, "data", i);
    }
    initializeColumn(e) {
      var t = !1,
        i = {};
      this.allowedTypes.forEach(s => {
        var o,
          n = "mutator" + (s.charAt(0).toUpperCase() + s.slice(1));
        e.definition[n] && (o = this.lookupMutator(e.definition[n])) && (t = !0, i[n] = {
          mutator: o,
          params: e.definition[n + "Params"] || {}
        });
      }), t && (e.modules.mutate = i);
    }
    lookupMutator(e) {
      var t = !1;
      switch (typeof e) {
        case "string":
          ze.mutators[e] ? t = ze.mutators[e] : console.warn("Mutator Error - No such mutator found, ignoring: ", e);
          break;
        case "function":
          t = e;
      }
      return t;
    }
    transformRow(e, t, i) {
      var s,
        o = "mutator" + (t.charAt(0).toUpperCase() + t.slice(1));
      return this.enabled && this.table.columnManager.traverse(n => {
        var r, a, l;
        n.modules.mutate && (r = n.modules.mutate[o] || n.modules.mutate.mutator || !1) && (s = n.getFieldValue(void 0 !== i ? i : e), ("data" == t && !i || void 0 !== s) && (l = n.getComponent(), a = "function" == typeof r.params ? r.params(s, e, t, l) : r.params, n.setFieldValue(e, r.mutator(s, e, t, a, l))));
      }), e;
    }
    transformCell(e, t) {
      if (e.column.modules.mutate) {
        var i = e.column.modules.mutate.mutatorEdit || e.column.modules.mutate.mutator || !1,
          s = {};
        if (i) return s = Object.assign(s, e.row.getData()), e.column.setFieldValue(s, t), i.mutator(t, s, "edit", i.params, e.getComponent());
      }
      return t;
    }
    mutateLink(e) {
      var t = e.column.definition.mutateLink;
      t && (Array.isArray(t) || (t = [t]), t.forEach(t => {
        var i = e.row.getCell(t);
        i && i.setValue(i.getValue(), !0, !0);
      }));
    }
    enable() {
      this.enabled = !0;
    }
    disable() {
      this.enabled = !1;
    }
  }
