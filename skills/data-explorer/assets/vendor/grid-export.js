var te = {
    csv: function (e, t = {}, i) {
      var s = t.delimiter ? t.delimiter : ",",
        o = [],
        n = [];
      e.forEach(e => {
        var t = [];
        switch (e.type) {
          case "group":
            console.warn("Download Warning - CSV downloader cannot process row groups");
            break;
          case "calc":
            console.warn("Download Warning - CSV downloader cannot process column calculations");
            break;
          case "header":
            e.columns.forEach((e, t) => {
              e && 1 === e.depth && (n[t] = void 0 === e.value || null === e.value ? "" : '"' + String(e.value).split('"').join('""') + '"');
            });
            break;
          case "row":
            e.columns.forEach(e => {
              if (e) {
                switch (typeof e.value) {
                  case "object":
                    e.value = null !== e.value ? JSON.stringify(e.value) : "";
                    break;
                  case "undefined":
                    e.value = "";
                }
                t.push('"' + String(e.value).split('"').join('""') + '"');
              }
            }), o.push(t.join(s));
        }
      }), n.length && o.unshift(n.join(s)), o = o.join("\n"), t.bom && (o = "\ufeff" + o), i(o, "text/csv");
    },
    json: function (e, t, i) {
      var s = [];
      e.forEach(e => {
        var t = {};
        switch (e.type) {
          case "header":
            break;
          case "group":
            console.warn("Download Warning - JSON downloader cannot process row groups");
            break;
          case "calc":
            console.warn("Download Warning - JSON downloader cannot process column calculations");
            break;
          case "row":
            e.columns.forEach(e => {
              e && (t[e.component.getTitleDownload() || e.component.getField()] = e.value);
            }), s.push(t);
        }
      }), i(s = JSON.stringify(s, null, "\t"), "application/json");
    },
    jsonLines: function (e, t, i) {
      const s = [];
      e.forEach(e => {
        const t = {};
        switch (e.type) {
          case "header":
            break;
          case "group":
            console.warn("Download Warning - JSON downloader cannot process row groups");
            break;
          case "calc":
            console.warn("Download Warning - JSON downloader cannot process column calculations");
            break;
          case "row":
            e.columns.forEach(e => {
              e && (t[e.component.getTitleDownload() || e.component.getField()] = e.value);
            }), s.push(JSON.stringify(t));
        }
      }), i(s.join("\n"), "application/x-ndjson");
    },
    pdf: function (e, t = {}, i) {
      var s,
        o,
        n = [],
        r = [],
        a = {},
        l = t.rowGroupStyles || {
          fontStyle: "bold",
          fontSize: 12,
          cellPadding: 6,
          fillColor: 220
        },
        h = t.rowCalcStyles || {
          fontStyle: "bold",
          fontSize: 10,
          cellPadding: 4,
          fillColor: 232
        },
        d = t.jsPDF || {},
        c = t.title ? t.title : "";
      function u(e, t) {
        var i = [];
        return e.columns.forEach(e => {
          var s;
          if (e) {
            switch (typeof e.value) {
              case "object":
                e.value = null !== e.value ? JSON.stringify(e.value) : "";
                break;
              case "undefined":
                e.value = "";
            }
            s = {
              content: e.value,
              colSpan: e.width,
              rowSpan: e.height
            }, t && (s.styles = t), i.push(s);
          }
        }), i;
      }
      d.orientation || (d.orientation = t.orientation || "landscape"), d.unit || (d.unit = "pt"), e.forEach(e => {
        switch (e.type) {
          case "header":
            n.push(u(e));
            break;
          case "group":
            r.push(u(e, l));
            break;
          case "calc":
            r.push(u(e, h));
            break;
          case "row":
            r.push(u(e));
        }
      }), s = this.dependencyRegistry.lookup("jspdf", "jsPDF"), o = new s(d), t.autoTable && (a = "function" == typeof t.autoTable ? t.autoTable(o) || {} : t.autoTable), c && (a.didDrawPage = function (e) {
        o.text(c, 40, 30);
      }), a.head = n, a.body = r, o.autoTable(a), t.documentProcessing && t.documentProcessing(o), i(o.output("arraybuffer"), "application/pdf");
    },
    xlsx: function (e, i, s) {
      var o = i.sheetName || "Sheet1",
        n = this.dependencyRegistry.lookup("XLSX"),
        r = n.utils.book_new(),
        a = new t(this),
        l = !("compress" in i) || i.compress,
        h = i.writeOptions || {
          bookType: "xlsx",
          bookSST: !0,
          compression: l
        };
      function d() {
        var t = [],
          i = [],
          s = {},
          o = {
            s: {
              c: 0,
              r: 0
            },
            e: {
              c: e[0] ? e[0].columns.reduce((e, t) => e + (t && t.width ? t.width : 1), 0) : 0,
              r: e.length
            }
          };
        return e.forEach((e, s) => {
          var o = [];
          e.columns.forEach(function (e, t) {
            e ? (o.push(e.value instanceof Date || "object" != typeof e.value ? e.value : JSON.stringify(e.value)), (e.width > 1 || e.height > -1) && (e.height > 1 || e.width > 1) && i.push({
              s: {
                r: s,
                c: t
              },
              e: {
                r: s + e.height - 1,
                c: t + e.width - 1
              }
            })) : o.push("");
          }), t.push(o);
        }), n.utils.sheet_add_aoa(s, t), s["!ref"] = n.utils.encode_range(o), i.length && (s["!merges"] = i), s;
      }
      if (h.type = "binary", r.SheetNames = [], r.Sheets = {}, i.sheetOnly) s(d());else {
        if (i.sheets) for (var c in i.sheets) !0 === i.sheets[c] ? (r.SheetNames.push(c), r.Sheets[c] = d()) : (r.SheetNames.push(c), a.commsSend(i.sheets[c], "download", "intercept", {
          type: "xlsx",
          options: {
            sheetOnly: !0
          },
          active: this.active,
          intercept: function (e) {
            r.Sheets[c] = e;
          }
        }));else r.SheetNames.push(o), r.Sheets[o] = d();
        i.documentProcessing && (r = i.documentProcessing(r)), s(function (e) {
          for (var t = new ArrayBuffer(e.length), i = new Uint8Array(t), s = 0; s != e.length; ++s) i[s] = 255 & e.charCodeAt(s);
          return t;
        }(n.write(r, h)), "application/octet-stream");
      }
    },
    html: function (e, t, i) {
      this.modExists("export", !0) && i(this.modules.export.generateHTMLTable(e), "text/html");
    }
  };
  class ie extends M {
    static moduleName = "download";
    static downloaders = te;
    constructor(e) {
      super(e), this.registerTableOption("downloadEncoder", function (e, t) {
        return new Blob([e], {
          type: t
        });
      }), this.registerTableOption("downloadConfig", {}), this.registerTableOption("downloadRowRange", "active"), this.registerColumnOption("download"), this.registerColumnOption("titleDownload");
    }
    initialize() {
      this.deprecatedOptionsCheck(), this.registerTableFunction("download", this.download.bind(this)), this.registerTableFunction("downloadToTab", this.downloadToTab.bind(this));
    }
    deprecatedOptionsCheck() {}
    downloadToTab(e, t, i, s) {
      this.download(e, t, i, s, !0);
    }
    download(e, t, i, s, o) {
      var n = !1;
      if ("function" == typeof e ? n = e : ie.downloaders[e] ? n = ie.downloaders[e] : console.warn("Download Error - No such download type found: ", e), n) {
        var r = this.generateExportList(s);
        n.call(this.table, r, i || {}, function (i, s) {
          o ? !0 === o ? this.triggerDownload(i, s, e, t, !0) : o(i) : this.triggerDownload(i, s, e, t);
        }.bind(this));
      }
    }
    generateExportList(e) {
      var t = this.table.modules.export.generateExportList(this.table.options.downloadConfig, !1, e || this.table.options.downloadRowRange, "download"),
        i = this.table.options.groupHeaderDownload;
      return i && !Array.isArray(i) && (i = [i]), t.forEach(e => {
        var t;
        "group" === e.type && (t = e.columns[0], i && i[e.indent] && (t.value = i[e.indent](t.value, e.component._group.getRowCount(), e.component._group.getData(), e.component)));
      }), t;
    }
    triggerDownload(e, t, i, s, o) {
      var n = document.createElement("a"),
        r = this.table.options.downloadEncoder(e, t);
      r && (o ? window.open(window.URL.createObjectURL(r)) : (s = s || "Tabulator." + ("function" == typeof i ? "txt" : i), navigator.msSaveOrOpenBlob ? navigator.msSaveOrOpenBlob(r, s) : (n.setAttribute("href", window.URL.createObjectURL(r)), n.setAttribute("download", s), n.style.display = "none", document.body.appendChild(n), n.click(), document.body.removeChild(n))), this.dispatchExternal("downloadComplete"));
    }
    commsReceived(e, t, i) {
      if ("intercept" === t) this.download(i.type, "", i.options, i.active, i.intercept);
    }
  }
  function se(e, t) {
    var i = t.mask,
      s = void 0 !== t.maskLetterChar ? t.maskLetterChar : "A",
      o = void 0 !== t.maskNumberChar ? t.maskNumberChar : "9",
      n = void 0 !== t.maskWildcardChar ? t.maskWildcardChar : "*";
    function r(t) {
      var a = i[t];
      void 0 !== a && a !== n && a !== s && a !== o && (e.value = e.value + "" + a, r(t + 1));
    }
    e.addEventListener("keydown", t => {
      var r = e.value.length,
        a = t.key;
      if (1 === t.key.length && !t.ctrlKey && !t.metaKey) {
        if (r >= i.length) return t.preventDefault(), t.stopPropagation(), !1;
        switch (i[r]) {
          case s:
            if (a.toUpperCase() == a.toLowerCase()) return t.preventDefault(), t.stopPropagation(), !1;
            break;
          case o:
            if (isNaN(a)) return t.preventDefault(), t.stopPropagation(), !1;
            break;
          case n:
            break;
          default:
            if (a !== i[r]) return t.preventDefault(), t.stopPropagation(), !1;
        }
      }
    }), e.addEventListener("keyup", i => {
      1 === i.key.length && t.maskAutoFill && r(e.value.length);
    }), e.placeholder || (e.placeholder = i), t.maskAutoFill && r(e.value.length);
  }
  let oe = class {
    constructor(e, t, i, s, o, n) {
      this.edit = e, this.table = e.table, this.cell = t, this.params = this._initializeParams(n), this.data = [], this.displayItems = [], this.currentItems = [], this.focusedItem = null, this.input = this._createInputElement(), this.listEl = this._createListElement(), this.initialValues = null, this.isFilter = "header" === t.getType(), this.filterTimeout = null, this.filtered = !1, this.typing = !1, this.values = [], this.popup = null, this.listIteration = 0, this.lastAction = "", this.filterTerm = "", this.blurable = !0, this.actions = {
        success: s,
        cancel: o
      }, this._deprecatedOptionsCheck(), this._initializeValue(), i(this._onRendered.bind(this));
    }
    _deprecatedOptionsCheck() {}
    _initializeValue() {
      var e = this.cell.getValue();
      void 0 === e && void 0 !== this.params.defaultValue && (e = this.params.defaultValue), this.initialValues = this.params.multiselect ? e : [e], this.isFilter && (this.input.value = this.initialValues ? this.initialValues.join(",") : "", this.headerFilterInitialListGen());
    }
    _onRendered() {
      var e = this.cell.getElement();
      function t(e) {
        e.stopPropagation();
      }
      this.isFilter || (this.input.style.height = "100%", this.input.focus({
        preventScroll: !0
      })), e.addEventListener("click", t), setTimeout(() => {
        e.removeEventListener("click", t);
      }, 1e3), this.input.addEventListener("mousedown", this._preventPopupBlur.bind(this));
    }
    _createListElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-edit-list"), e.addEventListener("mousedown", this._preventBlur.bind(this)), e.addEventListener("keydown", this._inputKeyDown.bind(this)), e;
    }
    _setListWidth() {
      var e = this.isFilter ? this.input : this.cell.getElement();
      this.listEl.style.minWidth = e.offsetWidth + "px", this.params.maxWidth && (!0 === this.params.maxWidth ? this.listEl.style.maxWidth = e.offsetWidth + "px" : "number" == typeof this.params.maxWidth ? this.listEl.style.maxWidth = this.params.maxWidth + "px" : this.listEl.style.maxWidth = this.params.maxWidth);
    }
    _createInputElement() {
      var e = this.params.elementAttributes,
        t = document.createElement("input");
      if (t.setAttribute("type", this.params.clearable ? "search" : "text"), t.style.padding = "4px", t.style.width = "100%", t.style.boxSizing = "border-box", this.params.autocomplete || (t.style.cursor = "default", t.style.caretColor = "transparent"), e && "object" == typeof e) for (let i in e) "+" == i.charAt(0) ? (i = i.slice(1), t.setAttribute(i, t.getAttribute(i) + e["+" + i])) : t.setAttribute(i, e[i]);
      return this.params.mask && se(t, this.params), this._bindInputEvents(t), t;
    }
    _initializeParams(e) {
      var t,
        i = ["values", "valuesURL", "valuesLookup"];
      return (e = Object.assign({}, e)).verticalNavigation = e.verticalNavigation || "editor", e.placeholderLoading = void 0 === e.placeholderLoading ? "Searching ..." : e.placeholderLoading, e.placeholderEmpty = void 0 === e.placeholderEmpty ? "No Results Found" : e.placeholderEmpty, e.filterDelay = void 0 === e.filterDelay ? 300 : e.filterDelay, e.emptyValue = Object.keys(e).includes("emptyValue") ? e.emptyValue : "", (t = Object.keys(e).filter(e => i.includes(e)).length) ? t > 1 && console.warn("list editor config error - only one of the values, valuesURL, or valuesLookup options can be set on the same editor") : console.warn("list editor config error - either the values, valuesURL, or valuesLookup option must be set"), e.autocomplete ? e.multiselect && (e.multiselect = !1, console.warn("list editor config error - multiselect option is not available when autocomplete is enabled")) : (e.freetext && (e.freetext = !1, console.warn("list editor config error - freetext option is only available when autocomplete is enabled")), e.filterFunc && (e.filterFunc = !1, console.warn("list editor config error - filterFunc option is only available when autocomplete is enabled")), e.filterRemote && (e.filterRemote = !1, console.warn("list editor config error - filterRemote option is only available when autocomplete is enabled")), e.mask && (e.mask = !1, console.warn("list editor config error - mask option is only available when autocomplete is enabled")), e.allowEmpty && (e.allowEmpty = !1, console.warn("list editor config error - allowEmpty option is only available when autocomplete is enabled")), e.listOnEmpty && (e.listOnEmpty = !1, console.warn("list editor config error - listOnEmpty option is only available when autocomplete is enabled"))), e.filterRemote && "function" != typeof e.valuesLookup && !e.valuesURL && (e.filterRemote = !1, console.warn("list editor config error - filterRemote option should only be used when values list is populated from a remote source")), e;
    }
    _bindInputEvents(e) {
      e.addEventListener("focus", this._inputFocus.bind(this)), e.addEventListener("click", this._inputClick.bind(this)), e.addEventListener("blur", this._inputBlur.bind(this)), e.addEventListener("keydown", this._inputKeyDown.bind(this)), e.addEventListener("search", this._inputSearch.bind(this)), this.params.autocomplete && e.addEventListener("keyup", this._inputKeyUp.bind(this));
    }
    _inputFocus(e) {
      this.rebuildOptionsList();
    }
    _filter() {
      this.params.filterRemote ? (clearTimeout(this.filterTimeout), this.filterTimeout = setTimeout(() => {
        this.rebuildOptionsList();
      }, this.params.filterDelay)) : this._filterList();
    }
    _inputClick(e) {
      e.stopPropagation();
    }
    _inputBlur(e) {
      this.blurable && (this.popup ? this.popup.hide() : this._resolveValue(!0, e));
    }
    _inputSearch() {
      this._clearChoices();
    }
    _inputKeyDown(e) {
      switch (e.key) {
        case "ArrowUp":
          this._keyUp(e);
          break;
        case "ArrowDown":
          this._keyDown(e);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this._keySide(e);
          break;
        case "Enter":
          this._keyEnter(e);
          break;
        case "Escape":
          this._keyEsc(e);
          break;
        case "Home":
        case "End":
          this._keyHomeEnd(e);
          break;
        case "Tab":
          this._keyTab(e);
          break;
        default:
          this._keySelectLetter(e);
      }
    }
    _inputKeyUp(e) {
      switch (e.key) {
        case "ArrowUp":
        case "ArrowLeft":
        case "ArrowRight":
        case "ArrowDown":
        case "Enter":
        case "Escape":
          break;
        default:
          this._keyAutoCompLetter(e);
      }
    }
    _preventPopupBlur() {
      this.popup && this.popup.blockHide(), setTimeout(() => {
        this.popup && this.popup.restoreHide();
      }, 10);
    }
    _preventBlur() {
      this.blurable = !1, setTimeout(() => {
        this.blurable = !0;
      }, 10);
    }
    _keyTab(e) {
      this.params.autocomplete && "typing" === this.lastAction ? this._resolveValue(!0, e) : this.focusedItem && this._chooseItem(this.focusedItem, !0);
    }
    _keyUp(e) {
      var t = this.displayItems.indexOf(this.focusedItem);
      ("editor" == this.params.verticalNavigation || "hybrid" == this.params.verticalNavigation && t) && (e.stopImmediatePropagation(), e.stopPropagation(), e.preventDefault(), t > 0 && this._focusItem(this.displayItems[t - 1]));
    }
    _keyDown(e) {
      var t = this.displayItems.indexOf(this.focusedItem);
      ("editor" == this.params.verticalNavigation || "hybrid" == this.params.verticalNavigation && t < this.displayItems.length - 1) && (e.stopImmediatePropagation(), e.stopPropagation(), e.preventDefault(), t < this.displayItems.length - 1 && (-1 == t ? this._focusItem(this.displayItems[0]) : this._focusItem(this.displayItems[t + 1])));
    }
    _keySide(e) {
      this.params.autocomplete || (e.stopImmediatePropagation(), e.stopPropagation(), e.preventDefault());
    }
    _keyEnter(e) {
      this.params.autocomplete && "typing" === this.lastAction ? this._resolveValue(!0, e) : this.focusedItem && (this.isFilter && !this.params.multiselect && this.focusedItem.selected ? this._resolveValue(!1, e) : this._chooseItem(this.focusedItem, !1, e));
    }
    _keyEsc(e) {
      this._cancel(e);
    }
    _keyHomeEnd(e) {
      this.params.autocomplete && e.stopImmediatePropagation();
    }
    _keySelectLetter(e) {
      this.params.autocomplete || (e.preventDefault(), 1 === e.key.length && this._scrollToValue(e.key.toUpperCase().charCodeAt(0)));
    }
    _keyAutoCompLetter(e) {
      this._filter(), this.lastAction = "typing", this.typing = !0;
    }
    _scrollToValue(e) {
      clearTimeout(this.filterTimeout);
      var t = String.fromCharCode(e).toLowerCase();
      this.filterTerm += t.toLowerCase();
      var i = this.displayItems.find(e => void 0 !== e.label && e.label.toLowerCase().startsWith(this.filterTerm));
      i && this._focusItem(i), this.filterTimeout = setTimeout(() => {
        this.filterTerm = "";
      }, 800);
    }
    _focusItem(e) {
      this.lastAction = "focus", this.focusedItem && this.focusedItem.element && this.focusedItem.element.classList.remove("focused"), this.focusedItem = e, e && e.element && (e.element.classList.add("focused"), e.element.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start"
      }));
    }
    headerFilterInitialListGen() {
      this._generateOptions(!0);
    }
    rebuildOptionsList() {
      this._generateOptions().then(this._sortOptions.bind(this)).then(this._buildList.bind(this)).then(this._showList.bind(this)).catch(e => {
        Number.isInteger(e) || console.error("List generation error", e);
      });
    }
    _filterList() {
      this._buildList(this._filterOptions()), this._showList();
    }
    _generateOptions(e) {
      var t = [],
        i = ++this.listIteration;
      return this.filtered = !1, this.params.values ? t = this.params.values : this.params.valuesURL ? t = this._ajaxRequest(this.params.valuesURL, this.input.value) : "function" == typeof this.params.valuesLookup ? t = this.params.valuesLookup(this.cell, this.input.value) : this.params.valuesLookup && (t = this._uniqueColumnValues(this.params.valuesLookupField)), t instanceof Promise ? (e || this._addPlaceholder(this.params.placeholderLoading), t.then().then(e => this.listIteration === i ? this._parseList(e) : Promise.reject(i))) : Promise.resolve(this._parseList(t));
    }
    _addPlaceholder(e) {
      var t = document.createElement("div");
      "function" == typeof e && (e = e(this.cell.getComponent(), this.listEl)), e && (this._clearList(), e instanceof HTMLElement ? t = e : (t.classList.add("tabulator-edit-list-placeholder"), t.innerHTML = e), this.listEl.appendChild(t), this._showList());
    }
    _ajaxRequest(e, t) {
      return e = j(e, {}, this.params.filterRemote ? {
        term: t
      } : {}), fetch(e).then(e => e.ok ? e.json().catch(e => (console.warn("List Ajax Load Error - Invalid JSON returned", e), Promise.reject(e))) : (console.error("List Ajax Load Error - Connection Error: " + e.status, e.statusText), Promise.reject(e))).catch(e => (console.error("List Ajax Load Error - Connection Error: ", e), Promise.reject(e)));
    }
    _uniqueColumnValues(e) {
      var t,
        i = {},
        s = this.table.getData(this.params.valuesLookup);
      return (t = e ? this.table.columnManager.getColumnByField(e) : this.cell.getColumn()._getSelf()) ? s.forEach(e => {
        var s = t.getFieldValue(e);
        this._emptyValueCheck(s) || (this.params.multiselect && Array.isArray(s) ? s.forEach(e => {
          this._emptyValueCheck(e) || (i[e] = !0);
        }) : i[s] = !0);
      }) : (console.warn("unable to find matching column to create select lookup list:", e), i = []), Object.keys(i);
    }
    _emptyValueCheck(e) {
      return null == e || "" === e;
    }
    _parseList(e) {
      var t = [];
      return Array.isArray(e) || (e = Object.entries(e).map(([e, t]) => ({
        label: t,
        value: e
      }))), e.forEach(e => {
        "object" != typeof e && (e = {
          label: e,
          value: e
        }), this._parseListItem(e, t, 0);
      }), !this.currentItems.length && this.params.freetext && (this.input.value = this.initialValues, this.typing = !0, this.lastAction = "typing"), this.params.multiselect && (this.initialValues = null), this.data = t, t;
    }
    _parseListItem(e, t, i) {
      var s = {};
      if (e.options) s = this._parseListGroup(e, i + 1);else if (s = {
        label: e.label,
        value: e.value,
        itemParams: e.itemParams,
        elementAttributes: e.elementAttributes,
        element: !1,
        selected: !1,
        visible: !0,
        level: i,
        original: e
      }, this.params.multiselect) {
        var o = this.currentItems.findIndex(t => t.value === e.value);
        o > -1 ? (this.focusedItem === this.currentItems[o] && (this.focusedItem = s), this.currentItems[o] = s, s.selected = !0) : this.initialValues && this.initialValues.indexOf(e.value) > -1 && this._chooseItem(s, !0);
      } else this.initialValues && this.initialValues.indexOf(e.value) > -1 && this._chooseItem(s, !0);
      t.push(s);
    }
    _parseListGroup(e, t) {
      var i = {
        label: e.label,
        group: !0,
        itemParams: e.itemParams,
        elementAttributes: e.elementAttributes,
        element: !1,
        visible: !0,
        level: t,
        options: [],
        original: e
      };
      return e.options.forEach(e => {
        this._parseListItem(e, i.options, t);
      }), i;
    }
    _sortOptions(e) {
      var t;
      return this.params.sort && (t = "function" == typeof this.params.sort ? this.params.sort : this._defaultSortFunction.bind(this), this._sortGroup(t, e)), e;
    }
    _sortGroup(e, t) {
      t.sort((t, i) => e(t.label, i.label, t.value, i.value, t.original, i.original)), t.forEach(t => {
        t.group && this._sortGroup(e, t.options);
      });
    }
    _defaultSortFunction(e, t) {
      var i,
        s,
        o,
        n,
        r,
        a = 0,
        l = /(\d+)|(\D+)/g,
        h = /\d/,
        d = 0;
      if ("desc" === this.params.sort && ([e, t] = [t, e]), e || 0 === e) {
        if (t || 0 === t) {
          if (isFinite(e) && isFinite(t)) return e - t;
          if ((i = String(e).toLowerCase()) === (s = String(t).toLowerCase())) return 0;
          if (!h.test(i) || !h.test(s)) return i > s ? 1 : -1;
          for (i = i.match(l), s = s.match(l), r = i.length > s.length ? s.length : i.length; a < r;) if ((o = i[a]) !== (n = s[a++])) return isFinite(o) && isFinite(n) ? ("0" === o.charAt(0) && (o = "." + o), "0" === n.charAt(0) && (n = "." + n), o - n) : o > n ? 1 : -1;
          return i.length > s.length;
        }
        d = 1;
      } else d = t || 0 === t ? -1 : 0;
      return d;
    }
    _filterOptions() {
      var e = this.params.filterFunc || this._defaultFilterFunc,
        t = this.input.value;
      return t ? (this.filtered = !0, this.data.forEach(i => {
        this._filterItem(e, t, i);
      })) : this.filtered = !1, this.data;
    }
    _filterItem(e, t, i) {
      var s = !1;
      return i.group ? (i.options.forEach(i => {
        this._filterItem(e, t, i) && (s = !0);
      }), i.visible = s) : i.visible = e(t, i.label, i.value, i.original), i.visible;
    }
    _defaultFilterFunc(e, t, i, s) {
      return e = String(e).toLowerCase(), null != t && (String(t).toLowerCase().indexOf(e) > -1 || String(i).toLowerCase().indexOf(e) > -1);
    }
    _clearList() {
      for (; this.listEl.firstChild;) this.listEl.removeChild(this.listEl.firstChild);
      this.displayItems = [];
    }
    _buildList(e) {
      this._clearList(), e.forEach(e => {
        this._buildItem(e);
      }), this.displayItems.length || this._addPlaceholder(this.params.placeholderEmpty);
    }
    _buildItem(e) {
      var t,
        i = e.element;
      if (!this.filtered || e.visible) {
        if (!i) {
          if ((i = document.createElement("div")).tabIndex = 0, (t = this.params.itemFormatter ? this.params.itemFormatter(e.label, e.value, e.original, i) : e.label) instanceof HTMLElement ? i.appendChild(t) : i.innerHTML = t, e.group ? i.classList.add("tabulator-edit-list-group") : i.classList.add("tabulator-edit-list-item"), i.classList.add("tabulator-edit-list-group-level-" + e.level), e.elementAttributes && "object" == typeof e.elementAttributes) for (let t in e.elementAttributes) "+" == t.charAt(0) ? (t = t.slice(1), i.setAttribute(t, this.input.getAttribute(t) + e.elementAttributes["+" + t])) : i.setAttribute(t, e.elementAttributes[t]);
          e.group ? i.addEventListener("click", this._groupClick.bind(this, e)) : i.addEventListener("click", this._itemClick.bind(this, e)), i.addEventListener("mousedown", this._preventBlur.bind(this)), e.element = i;
        }
        this._styleItem(e), this.listEl.appendChild(i), e.group ? e.options.forEach(e => {
          this._buildItem(e);
        }) : this.displayItems.push(e);
      }
    }
    _showList() {
      var e = this.popup && this.popup.isVisible();
      if (this.input.parentNode) {
        if (this.params.autocomplete && "" === this.input.value && !this.params.listOnEmpty) return void (this.popup && this.popup.hide(!0));
        this._setListWidth(), this.popup || (this.popup = this.edit.popup(this.listEl)), this.popup.show(this.cell.getElement(), "bottom"), e || setTimeout(() => {
          this.popup.hideOnBlur(this._resolveValue.bind(this, !0));
        }, 10);
      }
    }
    _styleItem(e) {
      e && e.element && (e.selected ? e.element.classList.add("active") : e.element.classList.remove("active"));
    }
    _itemClick(e, t) {
      t.stopPropagation(), this._chooseItem(e, !1, t);
    }
    _groupClick(e, t) {
      t.stopPropagation();
    }
    _cancel(e) {
      this.popup.hide(!0), this.actions.cancel(e);
    }
    _clearChoices() {
      this.typing = !0, this.currentItems.forEach(e => {
        e.selected = !1, this._styleItem(e);
      }), this.currentItems = [], this.focusedItem = null;
    }
    _chooseItem(e, t, i) {
      var s;
      if (this.typing = !1, this.params.multiselect) (s = this.currentItems.indexOf(e)) > -1 ? (this.currentItems.splice(s, 1), e.selected = !1) : (this.currentItems.push(e), e.selected = !0), this.input.value = this.currentItems.map(e => e.label).join(","), this._styleItem(e);else {
        if (this.isFilter && !t && e.selected) return this._clearChoices(), this.input.value = "", void this._resolveValue(!1, i);
        this.currentItems = [e], e.selected = !0, this.input.value = e.label, this._styleItem(e), t || this._resolveValue(!1, i);
      }
      this._focusItem(e);
    }
    _resolveValue(e, t) {
      var i, s;
      if (this.popup && this.popup.hide(!0), this.params.multiselect) i = this.currentItems.map(e => e.value);else if (e && this.params.autocomplete && this.typing) {
        if (!(this.params.freetext || this.params.allowEmpty && "" === this.input.value)) return void this.actions.cancel(t);
        i = this.input.value;
      } else i = this.currentItems[0] ? this.currentItems[0].value : this.isFilter && this.focusedItem && this.focusedItem.selected ? this.focusedItem.value : null == (s = Array.isArray(this.initialValues) ? this.initialValues[0] : this.initialValues) || "" === s ? s : this.params.emptyValue;
      "" === i && (i = this.params.emptyValue), this.actions.success(i, t), this.isFilter && (this.initialValues = i && !Array.isArray(i) ? [i] : i, this.currentItems = []);
    }
  };
  var ne = {
    input: function (e, t, i, s, o) {
      var n = e.getValue(),
        r = document.createElement("input");
      if (r.setAttribute("type", o.search ? "search" : "text"), r.style.padding = "4px", r.style.width = "100%", r.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), r.setAttribute(e, r.getAttribute(e) + o.elementAttributes["+" + e])) : r.setAttribute(e, o.elementAttributes[e]);
      function a(e) {
        null == n && "" !== r.value || r.value !== n ? i(r.value, e) && (n = r.value) : s(e);
      }
      return r.value = o.initialValue ?? (void 0 !== n ? n : ""), t(function () {
        "cell" === e.getType() && (r.focus({
          preventScroll: !0
        }), r.style.height = "100%", o.selectContents && r.select());
      }), r.addEventListener("change", a), r.addEventListener("blur", a), r.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            a(e);
            break;
          case "Escape":
            s(e);
            break;
          case "End":
          case "Home":
            e.stopPropagation();
        }
      }), o.mask && se(r, o), r;
    },
    textarea: function (e, t, i, s, o) {
      var n = e.getValue(),
        r = o.verticalNavigation || "hybrid",
        a = String(null != n ? n : ""),
        l = document.createElement("textarea"),
        h = 0;
      if (l.style.display = "block", l.style.padding = "2px", l.style.height = "100%", l.style.width = "100%", l.style.boxSizing = "border-box", l.style.whiteSpace = "pre-wrap", l.style.resize = "none", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), l.setAttribute(e, l.getAttribute(e) + o.elementAttributes["+" + e])) : l.setAttribute(e, o.elementAttributes[e]);
      function d(t) {
        null == n && "" !== l.value || l.value !== n ? (i(l.value, t) && (n = l.value), setTimeout(function () {
          e.getRow().normalizeHeight();
        }, 300)) : s(t);
      }
      return l.value = o.initialValue ?? a, t(function () {
        "cell" === e.getType() && (l.focus({
          preventScroll: !0
        }), l.style.height = "100%", l.scrollHeight, l.style.height = l.scrollHeight + "px", e.getRow().normalizeHeight(), o.selectContents && l.select());
      }), l.addEventListener("change", d), l.addEventListener("blur", d), l.addEventListener("keyup", function () {
        l.style.height = "";
        var t = l.scrollHeight;
        l.style.height = t + "px", t != h && (h = t, e.getRow().normalizeHeight());
      }), l.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            e.shiftKey && o.shiftEnterSubmit ? d(e) : e.shiftKey && o.shiftEnterNewLine || e.altKey && o.altEnterNewLine || e.ctrlKey && o.ctrlEnterNewLine || e.metaKey && o.metaEnterNewLine ? (e.preventDefault(), l.setRangeText("\n", l.selectionStart, l.selectionEnd, "end")) : o.enterSubmit && (e.preventDefault(), d(e));
            break;
          case "Escape":
            s(e);
            break;
          case "ArrowUp":
            ("editor" == r || "hybrid" == r && l.selectionStart) && (e.stopImmediatePropagation(), e.stopPropagation());
            break;
          case "ArrowDown":
            ("editor" == r || "hybrid" == r && l.selectionStart !== l.value.length) && (e.stopImmediatePropagation(), e.stopPropagation());
            break;
          case "End":
          case "Home":
            e.stopPropagation();
        }
      }), o.mask && se(l, o), l;
    },
    number: function (e, t, i, s, o) {
      var n = e.getValue(),
        r = o.verticalNavigation || "editor",
        a = document.createElement("input");
      if (a.setAttribute("type", "number"), void 0 !== o.max && a.setAttribute("max", o.max), void 0 !== o.min && a.setAttribute("min", o.min), void 0 !== o.step && a.setAttribute("step", o.step), a.style.padding = "4px", a.style.width = "100%", a.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), a.setAttribute(e, a.getAttribute(e) + o.elementAttributes["+" + e])) : a.setAttribute(e, o.elementAttributes[e]);
      a.value = n;
      var l = function (e) {
        h(e);
      };
      function h(e) {
        var t = a.value;
        isNaN(t) || "" === t || (t = Number(t)), t !== n ? i(t, e) && (n = t) : s(e);
      }
      return t(function () {
        "cell" === e.getType() && (a.removeEventListener("blur", l), a.focus({
          preventScroll: !0
        }), a.style.height = "100%", a.addEventListener("blur", l), o.selectContents && a.select());
      }), a.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            h(e);
            break;
          case "Escape":
            s(e);
            break;
          case "ArrowUp":
          case "ArrowDown":
            "editor" == r && (e.stopImmediatePropagation(), e.stopPropagation());
            break;
          case "End":
          case "Home":
            e.stopPropagation();
        }
      }), o.mask && se(a, o), a;
    },
    range: function (e, t, i, s, o) {
      var n = e.getValue(),
        r = document.createElement("input");
      if (r.setAttribute("type", "range"), void 0 !== o.max && r.setAttribute("max", o.max), void 0 !== o.min && r.setAttribute("min", o.min), void 0 !== o.step && r.setAttribute("step", o.step), r.style.padding = "4px", r.style.width = "100%", r.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), r.setAttribute(e, r.getAttribute(e) + o.elementAttributes["+" + e])) : r.setAttribute(e, o.elementAttributes[e]);
      function a(e) {
        var t = r.value;
        isNaN(t) || "" === t || (t = Number(t)), t != n ? i(t, e) && (n = t) : s(e);
      }
      return r.value = n, t(function () {
        "cell" === e.getType() && (r.focus({
          preventScroll: !0
        }), r.style.height = "100%");
      }), r.addEventListener("blur", function (e) {
        a(e);
      }), r.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            a(e);
            break;
          case "Escape":
            s(e);
        }
      }), r;
    },
    date: function (e, t, i, s, o) {
      var n = o.format,
        r = o.verticalNavigation || "editor",
        a = n ? window.DateTime || luxon.DateTime : null,
        l = e.getValue(),
        h = document.createElement("input");
      function d(e) {
        return (a.isDateTime(e) ? e : "x" === n ? a.fromMillis(e) : "iso" === n ? a.fromISO(String(e)) : a.fromFormat(String(e), n)).toFormat("yyyy-MM-dd");
      }
      if (h.type = "date", h.style.padding = "4px", h.style.width = "100%", h.style.boxSizing = "border-box", o.max && h.setAttribute("max", n ? d(o.max) : o.max), o.min && h.setAttribute("min", n ? d(o.min) : o.min), o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), h.setAttribute(e, h.getAttribute(e) + o.elementAttributes["+" + e])) : h.setAttribute(e, o.elementAttributes[e]);
      function c(e) {
        var t,
          o = h.value;
        if (null == l && "" !== o || o !== l) {
          if (o && n) switch (t = a.fromFormat(String(o), "yyyy-MM-dd"), n) {
            case !0:
              o = t;
              break;
            case "x":
              o = t.toMillis();
              break;
            case "iso":
              o = t.toISO();
              break;
            default:
              o = t.toFormat(n);
          }
          i(o, e) && (l = h.value);
        } else s(e);
      }
      return l = void 0 !== l ? l : "", n && (a ? l = d(l) : console.error("Editor Error - 'date' editor 'format' param is dependant on luxon.js")), h.value = l, t(function () {
        "cell" === e.getType() && (h.focus({
          preventScroll: !0
        }), h.style.height = "100%", o.selectContents && h.select());
      }), h.addEventListener("blur", function (e) {
        (e.relatedTarget || e.rangeParent || e.explicitOriginalTarget !== h) && c(e);
      }), h.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            c(e);
            break;
          case "Escape":
            s(e);
            break;
          case "End":
          case "Home":
            e.stopPropagation();
            break;
          case "ArrowUp":
          case "ArrowDown":
            "editor" == r && (e.stopImmediatePropagation(), e.stopPropagation());
        }
      }), h;
    },
    time: function (e, t, i, s, o) {
      var n,
        r = o.format,
        a = o.verticalNavigation || "editor",
        l = r ? window.DateTime || luxon.DateTime : null,
        h = e.getValue(),
        d = document.createElement("input");
      if (d.type = "time", d.style.padding = "4px", d.style.width = "100%", d.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), d.setAttribute(e, d.getAttribute(e) + o.elementAttributes["+" + e])) : d.setAttribute(e, o.elementAttributes[e]);
      function c(e) {
        var t,
          o = d.value;
        if (null == h && "" !== o || o !== h) {
          if (o && r) switch (t = l.fromFormat(String(o), "hh:mm"), r) {
            case !0:
              o = t;
              break;
            case "x":
              o = t.toMillis();
              break;
            case "iso":
              o = t.toISO();
              break;
            default:
              o = t.toFormat(r);
          }
          i(o, e) && (h = d.value);
        } else s(e);
      }
      return h = void 0 !== h ? h : "", r && (l ? (n = l.isDateTime(h) ? h : "x" === r ? l.fromMillis(h) : "iso" === r ? l.fromISO(String(h)) : l.fromFormat(String(h), r), h = n.toFormat("HH:mm")) : console.error("Editor Error - 'date' editor 'format' param is dependant on luxon.js")), d.value = h, t(function () {
        "cell" == e.getType() && (d.focus({
          preventScroll: !0
        }), d.style.height = "100%", o.selectContents && d.select());
      }), d.addEventListener("blur", function (e) {
        (e.relatedTarget || e.rangeParent || e.explicitOriginalTarget !== d) && c(e);
      }), d.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            c(e);
            break;
          case "Escape":
            s(e);
            break;
          case "End":
          case "Home":
            e.stopPropagation();
            break;
          case "ArrowUp":
          case "ArrowDown":
            "editor" == a && (e.stopImmediatePropagation(), e.stopPropagation());
        }
      }), d;
    },
    datetime: function (e, t, i, s, o) {
      var n,
        r = o.format,
        a = o.verticalNavigation || "editor",
        l = r ? this.table.dependencyRegistry.lookup(["luxon", "DateTime"], "DateTime") : null,
        h = e.getValue(),
        d = document.createElement("input");
      if (d.type = "datetime-local", d.style.padding = "4px", d.style.width = "100%", d.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), d.setAttribute(e, d.getAttribute(e) + o.elementAttributes["+" + e])) : d.setAttribute(e, o.elementAttributes[e]);
      function c(e) {
        var t,
          o = d.value;
        if (null == h && "" !== o || o !== h) {
          if (o && r) switch (t = l.fromISO(String(o)), r) {
            case !0:
              o = t;
              break;
            case "x":
              o = t.toMillis();
              break;
            case "iso":
              o = t.toISO();
              break;
            default:
              o = t.toFormat(r);
          }
          i(o, e) && (h = d.value);
        } else s(e);
      }
      return h = void 0 !== h ? h : "", r && (l ? (n = l.isDateTime(h) ? h : "x" === r ? l.fromMillis(h) : "iso" === r ? l.fromISO(String(h)) : l.fromFormat(String(h), r), h = n.toFormat("yyyy-MM-dd") + "T" + n.toFormat("HH:mm")) : console.error("Editor Error - 'date' editor 'format' param is dependant on luxon.js")), d.value = h, t(function () {
        "cell" === e.getType() && (d.focus({
          preventScroll: !0
        }), d.style.height = "100%", o.selectContents && d.select());
      }), d.addEventListener("blur", function (e) {
        (e.relatedTarget || e.rangeParent || e.explicitOriginalTarget !== d) && c(e);
      }), d.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "Enter":
            c(e);
            break;
          case "Escape":
            s(e);
            break;
          case "End":
          case "Home":
            e.stopPropagation();
            break;
          case "ArrowUp":
          case "ArrowDown":
            "editor" == a && (e.stopImmediatePropagation(), e.stopPropagation());
        }
      }), d;
    },
    list: function (e, t, i, s, o) {
      return new oe(this, e, t, i, s, o).input;
    },
    star: function (e, t, i, s, o) {
      var n = this,
        r = e.getElement(),
        a = e.getValue(),
        l = r.getElementsByTagName("svg").length || 5,
        h = r.getElementsByTagName("svg")[0] ? r.getElementsByTagName("svg")[0].getAttribute("width") : 14,
        d = [],
        c = document.createElement("div"),
        u = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      function m(e) {
        d.forEach(function (t, i) {
          i < e ? ("ie" == n.table.browser ? t.setAttribute("class", "tabulator-star-active") : t.classList.replace("tabulator-star-inactive", "tabulator-star-active"), t.innerHTML = '<polygon fill="#488CE9" stroke="#014AAE" stroke-width="37.6152" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="259.216,29.942 330.27,173.919 489.16,197.007 374.185,309.08 401.33,467.31 259.216,392.612 117.104,467.31 144.25,309.08 29.274,197.007 188.165,173.919 "/>') : ("ie" == n.table.browser ? t.setAttribute("class", "tabulator-star-inactive") : t.classList.replace("tabulator-star-active", "tabulator-star-inactive"), t.innerHTML = '<polygon fill="#010155" stroke="#686868" stroke-width="37.6152" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="259.216,29.942 330.27,173.919 489.16,197.007 374.185,309.08 401.33,467.31 259.216,392.612 117.104,467.31 144.25,309.08 29.274,197.007 188.165,173.919 "/>');
        });
      }
      function p(e) {
        var t = document.createElement("span"),
          s = u.cloneNode(!0);
        d.push(s), t.addEventListener("mouseenter", function (t) {
          t.stopPropagation(), t.stopImmediatePropagation(), m(e);
        }), t.addEventListener("mousemove", function (e) {
          e.stopPropagation(), e.stopImmediatePropagation();
        }), t.addEventListener("click", function (t) {
          t.stopPropagation(), t.stopImmediatePropagation(), i(e, t), r.blur();
        }), t.appendChild(s), c.appendChild(t);
      }
      function g(e) {
        a = e, m(e);
      }
      if (r.style.whiteSpace = "nowrap", r.style.overflow = "hidden", r.style.textOverflow = "ellipsis", c.style.verticalAlign = "middle", c.style.display = "inline-block", c.style.padding = "4px", u.setAttribute("width", h), u.setAttribute("height", h), u.setAttribute("viewBox", "0 0 512 512"), u.setAttribute("xml:space", "preserve"), u.style.padding = "0 1px", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), c.setAttribute(e, c.getAttribute(e) + o.elementAttributes["+" + e])) : c.setAttribute(e, o.elementAttributes[e]);
      for (var b = 1; b <= l; b++) p(b);
      return m(a = Math.min(parseInt(a), l)), c.addEventListener("mousemove", function (e) {
        m(0);
      }), c.addEventListener("click", function (e) {
        i(0, e);
      }), r.addEventListener("blur", function (e) {
        s(e);
      }), r.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "ArrowRight":
            g(a + 1);
            break;
          case "ArrowLeft":
            g(a - 1);
            break;
          case "Enter":
            i(a, e);
            break;
          case "Escape":
            s(e);
        }
      }), c;
    },
    progress: function (e, t, i, s, o) {
      var n,
        r,
        a = e.getElement(),
        l = void 0 === o.max ? a.getElementsByTagName("div")[0] && a.getElementsByTagName("div")[0].getAttribute("max") || 100 : o.max,
        h = void 0 === o.min ? a.getElementsByTagName("div")[0] && a.getElementsByTagName("div")[0].getAttribute("min") || 0 : o.min,
        d = (l - h) / 100,
        c = e.getValue() || 0,
        u = document.createElement("div"),
        m = document.createElement("div");
      function p(e) {
        var t = window.getComputedStyle(a, null),
          s = d * Math.round(m.offsetWidth / ((a.clientWidth - parseInt(t.getPropertyValue("padding-left")) - parseInt(t.getPropertyValue("padding-right"))) / 100)) + h;
        i(s, e), a.setAttribute("aria-valuenow", s), a.setAttribute("aria-label", c);
      }
      if (u.style.position = "absolute", u.style.right = "0", u.style.top = "0", u.style.bottom = "0", u.style.width = "5px", u.classList.add("tabulator-progress-handle"), m.style.display = "inline-block", m.style.position = "relative", m.style.height = "100%", m.style.backgroundColor = "#488CE9", m.style.maxWidth = "100%", m.style.minWidth = "0%", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), m.setAttribute(e, m.getAttribute(e) + o.elementAttributes["+" + e])) : m.setAttribute(e, o.elementAttributes[e]);
      return a.style.padding = "4px 4px", c = Math.min(parseFloat(c), l), c = Math.max(parseFloat(c), h), c = Math.round((c - h) / d), m.style.width = c + "%", a.setAttribute("aria-valuemin", h), a.setAttribute("aria-valuemax", l), m.appendChild(u), u.addEventListener("mousedown", function (e) {
        n = e.screenX, r = m.offsetWidth;
      }), u.addEventListener("mouseover", function () {
        u.style.cursor = "ew-resize";
      }), a.addEventListener("mousemove", function (e) {
        n && (m.style.width = r + e.screenX - n + "px");
      }), a.addEventListener("mouseup", function (e) {
        n && (e.stopPropagation(), e.stopImmediatePropagation(), n = !1, r = !1, p(e));
      }), a.addEventListener("keydown", function (e) {
        switch (e.key) {
          case "ArrowRight":
            e.preventDefault(), m.style.width = m.clientWidth + a.clientWidth / 100 + "px";
            break;
          case "ArrowLeft":
            e.preventDefault(), m.style.width = m.clientWidth - a.clientWidth / 100 + "px";
            break;
          case "Tab":
          case "Enter":
            p(e);
            break;
          case "Escape":
            s(e);
        }
      }), a.addEventListener("blur", function (e) {
        s(e);
      }), m;
    },
    tickCross: function (e, t, i, s, o) {
      var n = e.getValue(),
        r = document.createElement("input"),
        a = o.tristate,
        l = void 0 === o.indeterminateValue ? null : o.indeterminateValue,
        h = !1,
        d = Object.keys(o).includes("trueValue"),
        c = Object.keys(o).includes("falseValue");
      if (r.setAttribute("type", "checkbox"), r.style.marginTop = "5px", r.style.boxSizing = "border-box", o.elementAttributes && "object" == typeof o.elementAttributes) for (let e in o.elementAttributes) "+" == e.charAt(0) ? (e = e.slice(1), r.setAttribute(e, r.getAttribute(e) + o.elementAttributes["+" + e])) : r.setAttribute(e, o.elementAttributes[e]);
      function u(e) {
        var t = r.checked;
        return d && t ? t = o.trueValue : c && !t && (t = o.falseValue), a ? e ? h ? l : t : r.checked && !h ? (r.checked = !1, r.indeterminate = !0, h = !0, l) : (h = !1, t) : t;
      }
      return r.value = n, !a || void 0 !== n && n !== l && "" !== n || (h = !0, r.indeterminate = !0), "firefox" != this.table.browser && "safari" != this.table.browser && t(function () {
        "cell" === e.getType() && r.focus({
          preventScroll: !0
        });
      }), r.checked = d ? n === o.trueValue : !0 === n || "true" === n || "True" === n || 1 === n, r.addEventListener("change", function (e) {
        i(u(), e);
      }), r.addEventListener("blur", function (e) {
        i(u(!0), e);
      }), r.addEventListener("keydown", function (e) {
        "Enter" == e.key && i(u(), e), "Escape" == e.key && s(e);
      }), r;
    },
    adaptable: function (e, t, i, s, o) {
      var n,
        r,
        a = e._getSelf().column;
      return n = o.editorLookup ? o.editorLookup(e) : function (e) {
        var t = e.getValue(),
          i = "input";
        switch (typeof t) {
          case "number":
            i = "number";
            break;
          case "boolean":
            i = "tickCross";
            break;
          case "string":
            t.includes("\n") && (i = "textarea");
        }
        return i;
      }(e), o.paramsLookup && (r = "function" == typeof o.paramsLookup ? o.paramsLookup(n, e) : o.paramsLookup[n]), this.table.modules.edit.lookupEditor(n, a).call(this, e, t, i, s, r || {});
    }
  };
  class re extends M {
    static moduleName = "edit";
    static editors = ne;
    constructor(e) {
      super(e), this.currentCell = !1, this.mouseClick = !1, this.recursionBlock = !1, this.invalidEdit = !1, this.editedCells = [], this.convertEmptyValues = !1, this.editors = re.editors, this.registerTableOption("editTriggerEvent", "focus"), this.registerTableOption("editorEmptyValue"), this.registerTableOption("editorEmptyValueFunc", this.emptyValueCheck.bind(this)), this.registerColumnOption("editable"), this.registerColumnOption("editor"), this.registerColumnOption("editorParams"), this.registerColumnOption("editorEmptyValue"), this.registerColumnOption("editorEmptyValueFunc"), this.registerColumnOption("cellEditing"), this.registerColumnOption("cellEdited"), this.registerColumnOption("cellEditCancelled"), this.registerTableFunction("getEditedCells", this.getEditedCells.bind(this)), this.registerTableFunction("clearCellEdited", this.clearCellEdited.bind(this)), this.registerTableFunction("setCellEdited", this.setCellEdited.bind(this)), this.registerTableFunction("navigatePrev", this.navigatePrev.bind(this)), this.registerTableFunction("navigateNext", this.navigateNext.bind(this)), this.registerTableFunction("navigateLeft", this.navigateLeft.bind(this)), this.registerTableFunction("navigateRight", this.navigateRight.bind(this)), this.registerTableFunction("navigateUp", this.navigateUp.bind(this)), this.registerTableFunction("navigateDown", this.navigateDown.bind(this)), this.registerComponentFunction("cell", "isEdited", this.cellIsEdited.bind(this)), this.registerComponentFunction("cell", "clearEdited", this.clearEdited.bind(this)), this.registerComponentFunction("cell", "setEdited", this.setEdited.bind(this)), this.registerComponentFunction("cell", "edit", this.editCell.bind(this)), this.registerComponentFunction("cell", "cancelEdit", this.cellCancelEdit.bind(this)), this.registerComponentFunction("cell", "navigatePrev", this.navigatePrev.bind(this)), this.registerComponentFunction("cell", "navigateNext", this.navigateNext.bind(this)), this.registerComponentFunction("cell", "navigateLeft", this.navigateLeft.bind(this)), this.registerComponentFunction("cell", "navigateRight", this.navigateRight.bind(this)), this.registerComponentFunction("cell", "navigateUp", this.navigateUp.bind(this)), this.registerComponentFunction("cell", "navigateDown", this.navigateDown.bind(this));
    }
    initialize() {
      this.subscribe("cell-init", this.bindEditor.bind(this)), this.subscribe("cell-delete", this.clearEdited.bind(this)), this.subscribe("cell-value-changed", this.updateCellClass.bind(this)), this.subscribe("column-layout", this.initializeColumnCheck.bind(this)), this.subscribe("column-delete", this.columnDeleteCheck.bind(this)), this.subscribe("row-deleting", this.rowDeleteCheck.bind(this)), this.subscribe("row-layout", this.rowEditableCheck.bind(this)), this.subscribe("data-refreshing", this.cancelEdit.bind(this)), this.subscribe("clipboard-paste", this.pasteBlocker.bind(this)), this.confirm("edit-nav-disabled") || (this.subscribe("keybinding-nav-prev", this.navigatePrev.bind(this, void 0)), this.subscribe("keybinding-nav-next", this.keybindingNavigateNext.bind(this)), this.subscribe("keybinding-nav-up", this.navigateUp.bind(this, void 0)), this.subscribe("keybinding-nav-down", this.navigateDown.bind(this, void 0))), this.subscribe("edit-check-editing", this.checkEditing.bind(this)), this.subscribe("edit-cancel-cell", this.cancelEditEvent.bind(this)), Object.keys(this.table.options).includes("editorEmptyValue") && (this.convertEmptyValues = !0);
    }
    pasteBlocker(e) {
      if (this.currentCell) return !0;
    }
    keybindingNavigateNext(e) {
      var t = this.currentCell,
        i = this.options("tabEndNewRow");
      t && (this.navigateNext(t, e) || i && (t.getElement().firstChild.blur(), this.invalidEdit || (i = !0 === i ? this.table.addRow({}) : "function" == typeof i ? this.table.addRow(i(t.row.getComponent())) : this.table.addRow(Object.assign({}, i))).then(() => {
        setTimeout(() => {
          t.getComponent().navigateNext();
        });
      })));
    }
    cellIsEdited(e) {
      return !!e.modules.edit && e.modules.edit.edited;
    }
    cellCancelEdit(e) {
      e === this.currentCell ? this.table.modules.edit.cancelEdit() : console.warn("Cancel Editor Error - This cell is not currently being edited ");
    }
    updateCellClass(e) {
      this.allowEdit(e) ? e.getElement().classList.add("tabulator-editable") : e.getElement().classList.remove("tabulator-editable");
    }
    clearCellEdited(e) {
      e || (e = this.table.modules.edit.getEditedCells()), Array.isArray(e) || (e = [e]), e.forEach(e => {
        this.table.modules.edit.clearEdited(e._getSelf());
      });
    }
    setCellEdited(e) {
      e && (Array.isArray(e) || (e = [e]), e.forEach(e => {
        this.table.modules.edit.setEdited(e._getSelf());
      }));
    }
    navigatePrev(e = this.currentCell, t) {
      var i, s;
      if (e) {
        if (t && t.preventDefault(), i = this.navigateLeft()) return !0;
        if ((s = this.table.rowManager.prevDisplayRow(e.row, !0)) && (i = this.findPrevEditableCell(s, s.cells.length))) return i.getComponent().edit(), !0;
      }
      return !1;
    }
    navigateNext(e = this.currentCell, t) {
      var i, s;
      if (e) {
        if (t && t.preventDefault(), i = this.navigateRight()) return !0;
        if ((s = this.table.rowManager.nextDisplayRow(e.row, !0)) && (i = this.findNextEditableCell(s, -1))) return i.getComponent().edit(), !0;
      }
      return !1;
    }
    navigateLeft(e = this.currentCell, t) {
      var i, s;
      return !!(e && (t && t.preventDefault(), i = e.getIndex(), s = this.findPrevEditableCell(e.row, i))) && (s.getComponent().edit(), !0);
    }
    navigateRight(e = this.currentCell, t) {
      var i, s;
      return !!(e && (t && t.preventDefault(), i = e.getIndex(), s = this.findNextEditableCell(e.row, i))) && (s.getComponent().edit(), !0);
    }
    navigateUp(e = this.currentCell, t) {
      var i, s;
      return !!(e && (t && t.preventDefault(), i = e.getIndex(), s = this.table.rowManager.prevDisplayRow(e.row, !0))) && (s.cells[i].getComponent().edit(), !0);
    }
    navigateDown(e = this.currentCell, t) {
      var i, s;
      return !!(e && (t && t.preventDefault(), i = e.getIndex(), s = this.table.rowManager.nextDisplayRow(e.row, !0))) && (s.cells[i].getComponent().edit(), !0);
    }
    findNextEditableCell(e, t) {
      var i = !1;
      if (t < e.cells.length - 1) for (var s = t + 1; s < e.cells.length; s++) {
        let t = e.cells[s];
        if (t.column.modules.edit && a.elVisible(t.getElement())) {
          if (this.allowEdit(t)) {
            i = t;
            break;
          }
        }
      }
      return i;
    }
    findPrevEditableCell(e, t) {
      var i = !1;
      if (t > 0) for (var s = t - 1; s >= 0; s--) {
        let t = e.cells[s];
        if (t.column.modules.edit && a.elVisible(t.getElement())) {
          if (this.allowEdit(t)) {
            i = t;
            break;
          }
        }
      }
      return i;
    }
    initializeColumnCheck(e) {
      void 0 !== e.definition.editor && this.initializeColumn(e);
    }
    columnDeleteCheck(e) {
      this.currentCell && this.currentCell.column === e && this.cancelEdit();
    }
    rowDeleteCheck(e) {
      this.currentCell && this.currentCell.row === e && this.cancelEdit();
    }
    rowEditableCheck(e) {
      e.getCells().forEach(e => {
        e.column.modules.edit && "function" == typeof e.column.modules.edit.check && this.updateCellClass(e);
      });
    }
    initializeColumn(e) {
      var t = Object.keys(e.definition).includes("editorEmptyValue"),
        i = {
          editor: !1,
          blocked: !1,
          check: e.definition.editable,
          params: e.definition.editorParams || {},
          convertEmptyValues: t,
          editorEmptyValue: e.definition.editorEmptyValue,
          editorEmptyValueFunc: e.definition.editorEmptyValueFunc
        };
      i.editor = this.lookupEditor(e.definition.editor, e), i.editor && (e.modules.edit = i);
    }
    lookupEditor(e, t) {
      var i;
      switch (typeof e) {
        case "string":
          this.editors[e] ? i = this.editors[e] : console.warn("Editor Error - No such editor found: ", e);
          break;
        case "function":
          i = e;
          break;
        case "boolean":
          !0 === e && ("function" != typeof t.definition.formatter ? i = this.editors[t.definition.formatter] ? this.editors[t.definition.formatter] : this.editors.input : console.warn("Editor Error - Cannot auto lookup editor for a custom formatter: ", t.definition.formatter));
      }
      return i;
    }
    getCurrentCell() {
      return !!this.currentCell && this.currentCell.getComponent();
    }
    checkEditing() {
      return !!this.currentCell;
    }
    cancelEditEvent() {
      return !!this.currentCell && (this.cancelEdit(), !0);
    }
    clearEditor(e, t) {
      var i,
        s = this.currentCell;
      if (this.invalidEdit = !1, s) {
        for (this.currentCell = !1, i = s.getElement(), this.dispatch("edit-editor-clear", s, e, t), i.classList.remove("tabulator-editing"); i.firstChild;) i.removeChild(i.firstChild);
        s.row.getElement().classList.remove("tabulator-editing"), s.table.element.classList.remove("tabulator-editing");
      }
      this.table.getRedrawBlock() && this.table.restoreRedraw();
    }
    cancelEdit(e) {
      if (this.currentCell) {
        var t = this.currentCell,
          i = this.currentCell.getComponent();
        this.clearEditor(!0, e), t.setValueActual(t.getValue()), t.cellRendered(), ("textarea" == t.column.definition.editor || t.column.definition.variableHeight) && t.row.normalizeHeight(!0), t.column.definition.cellEditCancelled && t.column.definition.cellEditCancelled.call(this.table, i), this.dispatch("edit-cancelled", t), this.dispatchExternal("cellEditCancelled", i);
      }
    }
    bindEditor(e) {
      if (e.column.modules.edit) {
        var t = this,
          i = e.getElement(!0);
        this.updateCellClass(e), i.setAttribute("tabindex", 0), i.addEventListener("mousedown", function (e) {
          2 === e.button ? e.preventDefault() : t.mouseClick = !0;
        }), "dblclick" === this.options("editTriggerEvent") && i.addEventListener("dblclick", function (s) {
          i.classList.contains("tabulator-editing") || (i.focus({
            preventScroll: !0
          }), t.edit(e, s, !1));
        }), "focus" !== this.options("editTriggerEvent") && "click" !== this.options("editTriggerEvent") || i.addEventListener("click", function (s) {
          i.classList.contains("tabulator-editing") || (i.focus({
            preventScroll: !0
          }), t.edit(e, s, !1));
        }), "focus" === this.options("editTriggerEvent") && i.addEventListener("focus", function (i) {
          t.recursionBlock || t.edit(e, i, !1);
        });
      }
    }
    focusCellNoEvent(e, t) {
      this.recursionBlock = !0, t && "ie" === this.table.browser || e.getElement().focus({
        preventScroll: !0
      }), this.recursionBlock = !1;
    }
    editCell(e, t, i) {
      this.focusCellNoEvent(e), this.edit(e, !1, t, i);
    }
    focusScrollAdjust(e) {
      if ("virtual" == this.table.rowManager.getRenderMode()) {
        var t = this.table.rowManager.element.scrollTop,
          i = this.table.rowManager.element.clientHeight + this.table.rowManager.element.scrollTop,
          s = e.row.getElement();
        s.offsetTop < t ? this.table.rowManager.element.scrollTop -= t - s.offsetTop : s.offsetTop + s.offsetHeight > i && (this.table.rowManager.element.scrollTop += s.offsetTop + s.offsetHeight - i);
        var o = this.table.rowManager.element.scrollLeft,
          n = this.table.rowManager.element.clientWidth + this.table.rowManager.element.scrollLeft,
          r = e.getElement();
        this.table.modExists("frozenColumns") && (o += parseInt(this.table.modules.frozenColumns.leftMargin || 0), n -= parseInt(this.table.modules.frozenColumns.rightMargin || 0)), "virtual" === this.table.options.renderHorizontal && (o -= parseInt(this.table.columnManager.renderer.vDomPadLeft), n -= parseInt(this.table.columnManager.renderer.vDomPadLeft)), r.offsetLeft < o ? this.table.rowManager.element.scrollLeft -= o - r.offsetLeft : r.offsetLeft + r.offsetWidth > n && (this.table.rowManager.element.scrollLeft += r.offsetLeft + r.offsetWidth - n);
      }
    }
    allowEdit(e) {
      var t = !!e.column.modules.edit;
      if (e.column.modules.edit) switch (typeof e.column.modules.edit.check) {
        case "function":
          e.row.initialized && (t = e.column.modules.edit.check(e.getComponent()));
          break;
        case "string":
          t = !!e.row.data[e.column.modules.edit.check];
          break;
        case "boolean":
          t = e.column.modules.edit.check;
      }
      return t;
    }
    edit(e, t, i, s) {
      var o,
        n,
        r,
        a = this,
        l = function () {},
        h = e.getElement(),
        d = !1;
      if (this.currentCell) {
        if (this.invalidEdit || this.currentCell === e) return;
        this.cancelEdit();
      }
      if (e.column.modules.edit.blocked) return this.mouseClick = !1, this.blur(h), !1;
      if (this.allowEdit(e) || i) {
        if (t && t.stopPropagation(), a.cancelEdit(), a.currentCell = e, this.focusScrollAdjust(e), n = e.getComponent(), this.mouseClick && (this.mouseClick = !1, e.column.definition.cellClick && e.column.definition.cellClick.call(this.table, t, n)), e.column.definition.cellEditing && e.column.definition.cellEditing.call(this.table, n), this.dispatch("cell-editing", e), this.dispatchExternal("cellEditing", n), r = "function" == typeof e.column.modules.edit.params ? e.column.modules.edit.params(n) : e.column.modules.edit.params, s && (r = {
          ...r,
          ...s
        }), o = e.column.modules.edit.editor.call(a, n, function (e) {
          l = e;
        }, function (t, i) {
          if (a.currentCell === e && !d) {
            var s = a.chain("edit-success", [e, t], !0, !0);
            return !0 === s || "highlight" === a.table.options.validationMode ? (d = !0, a.clearEditor(!1, i), e.modules.edit || (e.modules.edit = {}), e.modules.edit.edited = !0, -1 == a.editedCells.indexOf(e) && a.editedCells.push(e), t = a.transformEmptyValues(t, e), e.setValue(t, !0), !0 === s) : (d = !0, a.invalidEdit = !0, a.focusCellNoEvent(e, !0), l(), setTimeout(() => {
              d = !1;
            }, 10), !1);
          }
        }, function (t) {
          a.currentCell !== e || d || a.cancelEdit(t);
        }, r), !this.currentCell || !1 === o) return this.blur(h), !1;
        if (!(o instanceof Node)) return console.warn("Edit Error - Editor should return an instance of Node, the editor returned:", o), this.blur(h), !1;
        for (this.dispatch("edit-editor-created", e, o), h.classList.add("tabulator-editing"), e.row.getElement().classList.add("tabulator-editing"), e.table.element.classList.add("tabulator-editing"); h.firstChild;) h.removeChild(h.firstChild);
        h.appendChild(o), this.table.blockRedraw(), l();
        for (var c = h.children, u = 0; u < c.length; u++) c[u].addEventListener("click", function (e) {
          e.stopPropagation();
        }), c[u].addEventListener("mousedown", function (e) {
          e.stopPropagation();
        }), c[u].addEventListener("mouseup", function (e) {
          e.stopPropagation();
        });
        return !0;
      }
      return this.mouseClick = !1, this.blur(h), !1;
    }
    emptyValueCheck(e) {
      return "" === e || null == e;
    }
    transformEmptyValues(e, t) {
      var i,
        s = t.column.modules.edit;
      return (s.convertEmptyValues || this.convertEmptyValues) && (i = s.editorEmptyValueFunc || this.options("editorEmptyValueFunc")) && i(e) && (e = s.convertEmptyValues ? s.editorEmptyValue : this.options("editorEmptyValue")), e;
    }
    blur(e) {
      this.confirm("edit-blur", [e]) || e.blur();
    }
    getEditedCells() {
      var e = [];
      return this.editedCells.forEach(t => {
        e.push(t.getComponent());
      }), e;
    }
    clearEdited(e) {
      var t;
      e.modules.edit && e.modules.edit.edited && (e.modules.edit.edited = !1, this.dispatch("edit-edited-clear", e)), (t = this.editedCells.indexOf(e)) > -1 && this.editedCells.splice(t, 1);
    }
    setEdited(e) {
      e.modules.edit || (e.modules.edit = {}), e.modules.edit.edited || (e.modules.edit.edited = !0, this.dispatch("edit-edited-set", e)), -1 == this.editedCells.indexOf(e) && this.editedCells.push(e);
    }
  }
  class ae {
    constructor(e, t, i, s) {
      this.type = e, this.columns = t, this.component = i || !1, this.indent = s || 0;
    }
  }
  class le {
    constructor(e, t, i, s, o) {
      this.value = e, this.component = t || !1, this.width = i, this.height = s, this.depth = o;
    }
  }
  var he = {},
    de = {
      visible: function () {
        return this.rowManager.getVisibleRows(!1, !0);
      },
      all: function () {
        return this.rowManager.rows;
      },
      selected: function () {
        return this.modules.selectRow.selectedRows;
      },
      active: function () {
        return this.options.pagination ? this.rowManager.getDisplayRows(this.rowManager.displayRows.length - 2) : this.rowManager.getDisplayRows();
      }
    };
  class ce extends M {
    static moduleName = "export";
    static columnLookups = he;
    static rowLookups = de;
    constructor(e) {
      super(e), this.config = {}, this.cloneTableStyle = !0, this.colVisProp = "", this.colVisPropAttach = "", this.registerTableOption("htmlOutputConfig", !1), this.registerColumnOption("htmlOutput"), this.registerColumnOption("titleHtmlOutput");
    }
    initialize() {
      this.registerTableFunction("getHtml", this.getHtml.bind(this));
    }
    generateExportList(e, t, i, s) {
      var o, n, r, a;
      return this.cloneTableStyle = t, this.config = e || {}, this.colVisProp = s, this.colVisPropAttach = this.colVisProp.charAt(0).toUpperCase() + this.colVisProp.slice(1), (a = ce.columnLookups[i]) && (r = (r = a.call(this.table)).filter(e => this.columnVisCheck(e))), o = !1 !== this.config.columnHeaders ? this.headersToExportRows(this.generateColumnGroupHeaders(r)) : [], r && (r = r.map(e => e.getComponent())), n = this.bodyToExportRows(this.rowLookup(i), r), o.concat(n);
    }
    generateTable(e, t, i, s) {
      var o = this.generateExportList(e, t, i, s);
      return this.generateTableElement(o);
    }
    rowLookup(e) {
      var t,
        i = [];
      return "function" == typeof e ? e.call(this.table).forEach(e => {
        (e = this.table.rowManager.findRow(e)) && i.push(e);
      }) : (t = ce.rowLookups[e] || ce.rowLookups.active, i = t.call(this.table)), Object.assign([], i);
    }
    generateColumnGroupHeaders(e) {
      var t = [];
      return e || (e = !1 !== this.config.columnGroups ? this.table.columnManager.columns : this.table.columnManager.columnsByIndex), e.forEach(e => {
        var i = this.processColumnGroup(e);
        i && t.push(i);
      }), t;
    }
    processColumnGroup(e) {
      var t = e.columns,
        i = 0,
        s = {
          title: e.definition["title" + this.colVisPropAttach] || e.definition.title,
          column: e,
          depth: 1
        };
      if (t.length) {
        if (s.subGroups = [], s.width = 0, t.forEach(e => {
          var t = this.processColumnGroup(e);
          t && (s.width += t.width, s.subGroups.push(t), t.depth > i && (i = t.depth));
        }), s.depth += i, !s.width) return !1;
      } else {
        if (!this.columnVisCheck(e)) return !1;
        s.width = 1;
      }
      return s;
    }
    columnVisCheck(e) {
      var t = e.definition[this.colVisProp];
      return (!1 !== this.config.rowHeaders || !e.isRowHeader) && ("function" == typeof t && (t = t.call(this.table, e.getComponent())), !1 === t || !0 === t ? t : e.visible && e.field);
    }
    headersToExportRows(e) {
      var t = [],
        i = 0,
        s = [];
      function o(e, s) {
        var n = i - s;
        if (void 0 === t[s] && (t[s] = []), e.height = e.subGroups ? 1 : n - e.depth + 1, t[s].push(e), e.height > 1) for (let i = 1; i < e.height; i++) void 0 === t[s + i] && (t[s + i] = []), t[s + i].push(!1);
        if (e.width > 1) for (let i = 1; i < e.width; i++) t[s].push(!1);
        e.subGroups && e.subGroups.forEach(function (e) {
          o(e, s + 1);
        });
      }
      return e.forEach(function (e) {
        e.depth > i && (i = e.depth);
      }), e.forEach(function (e) {
        o(e, 0);
      }), t.forEach(e => {
        var t = [];
        e.forEach(e => {
          if (e) {
            let i = void 0 === e.title ? "" : e.title;
            t.push(new le(i, e.column.getComponent(), e.width, e.height, e.depth));
          } else t.push(null);
        }), s.push(new ae("header", t));
      }), s;
    }
    bodyToExportRows(e, t = []) {
      var i = [];
      return 0 === t.length && this.table.columnManager.columnsByIndex.forEach(e => {
        this.columnVisCheck(e) && t.push(e.getComponent());
      }), !1 !== this.config.columnCalcs && this.table.modExists("columnCalcs") && (this.table.modules.columnCalcs.topInitialized && e.unshift(this.table.modules.columnCalcs.topRow), this.table.modules.columnCalcs.botInitialized && e.push(this.table.modules.columnCalcs.botRow)), (e = e.filter(e => {
        switch (e.type) {
          case "group":
            return !1 !== this.config.rowGroups;
          case "calc":
            return !1 !== this.config.columnCalcs;
          case "row":
            return !(this.table.options.dataTree && !1 === this.config.dataTree && e.modules.dataTree.parent);
        }
        return !0;
      })).forEach((e, s) => {
        var o = e.getData(this.colVisProp),
          n = [],
          r = 0;
        switch (e.type) {
          case "group":
            r = e.level, n.push(new le(e.key, e.getComponent(), t.length, 1));
            break;
          case "calc":
          case "row":
            t.forEach(e => {
              n.push(new le(e._column.getFieldValue(o), e, 1, 1));
            }), this.table.options.dataTree && !1 !== this.config.dataTree && (r = e.modules.dataTree.index);
        }
        i.push(new ae(e.type, n, e.getComponent(), r));
      }), i;
    }
    generateTableElement(e) {
      var t = document.createElement("table"),
        i = document.createElement("thead"),
        s = document.createElement("tbody"),
        o = this.lookupTableStyles(),
        n = this.table.options["rowFormatter" + this.colVisPropAttach],
        r = {};
      return r.rowFormatter = null !== n ? n : this.table.options.rowFormatter, this.table.options.dataTree && !1 !== this.config.dataTree && this.table.modExists("columnCalcs") && (r.treeElementField = this.table.modules.dataTree.elementField), r.groupHeader = this.table.options["groupHeader" + this.colVisPropAttach], r.groupHeader && !Array.isArray(r.groupHeader) && (r.groupHeader = [r.groupHeader]), t.classList.add("tabulator-print-table"), this.mapElementStyles(this.table.columnManager.getHeadersElement(), i, ["border-top", "border-left", "border-right", "border-bottom", "background-color", "color", "font-weight", "font-family", "font-size"]), e.length > 1e3 && console.warn("It may take a long time to render an HTML table with more than 1000 rows"), e.forEach((e, t) => {
        let n;
        switch (e.type) {
          case "header":
            i.appendChild(this.generateHeaderElement(e, r, o));
            break;
          case "group":
            s.appendChild(this.generateGroupElement(e, r, o));
            break;
          case "calc":
            s.appendChild(this.generateCalcElement(e, r, o));
            break;
          case "row":
            n = this.generateRowElement(e, r, o), this.mapElementStyles(t % 2 && o.evenRow ? o.evenRow : o.oddRow, n, ["border-top", "border-left", "border-right", "border-bottom", "color", "font-weight", "font-family", "font-size", "background-color"]), s.appendChild(n);
        }
      }), i.innerHTML && t.appendChild(i), t.appendChild(s), this.mapElementStyles(this.table.element, t, ["border-top", "border-left", "border-right", "border-bottom"]), t;
    }
    lookupTableStyles() {
      var e = {};
      return this.cloneTableStyle && window.getComputedStyle && (e.oddRow = this.table.element.querySelector(".tabulator-row-odd:not(.tabulator-group):not(.tabulator-calcs)"), e.evenRow = this.table.element.querySelector(".tabulator-row-even:not(.tabulator-group):not(.tabulator-calcs)"), e.calcRow = this.table.element.querySelector(".tabulator-row.tabulator-calcs"), e.firstRow = this.table.element.querySelector(".tabulator-row:not(.tabulator-group):not(.tabulator-calcs)"), e.firstGroup = this.table.element.getElementsByClassName("tabulator-group")[0], e.firstRow && (e.styleCells = e.firstRow.getElementsByClassName("tabulator-cell"), e.styleRowHeader = e.firstRow.getElementsByClassName("tabulator-row-header")[0], e.firstCell = e.styleCells[0], e.lastCell = e.styleCells[e.styleCells.length - 1])), e;
    }
    generateHeaderElement(e, t, i) {
      var s = document.createElement("tr");
      return e.columns.forEach(e => {
        if (e) {
          var t = document.createElement("th"),
            i = e.component._column.definition.cssClass ? e.component._column.definition.cssClass.split(" ") : [];
          t.colSpan = e.width, t.rowSpan = e.height, t.innerHTML = e.value, this.cloneTableStyle && (t.style.boxSizing = "border-box"), i.forEach(function (e) {
            t.classList.add(e);
          }), this.mapElementStyles(e.component.getElement(), t, ["text-align", "border-left", "border-right", "background-color", "color", "font-weight", "font-family", "font-size"]), this.mapElementStyles(e.component._column.contentElement, t, ["padding-top", "padding-left", "padding-right", "padding-bottom"]), e.component._column.visible ? this.mapElementStyles(e.component.getElement(), t, ["width"]) : e.component._column.definition.width && (t.style.width = e.component._column.definition.width + "px"), e.component._column.parent && e.component._column.parent.isGroup ? this.mapElementStyles(e.component._column.parent.groupElement, t, ["border-top"]) : this.mapElementStyles(e.component.getElement(), t, ["border-top"]), e.component._column.isGroup ? this.mapElementStyles(e.component.getElement(), t, ["border-bottom"]) : this.mapElementStyles(this.table.columnManager.getElement(), t, ["border-bottom"]), s.appendChild(t);
        }
      }), s;
    }
    generateGroupElement(e, t, i) {
      var s = document.createElement("tr"),
        o = document.createElement("td"),
        n = e.columns[0];
      return s.classList.add("tabulator-print-table-row"), t.groupHeader && t.groupHeader[e.indent] ? n.value = t.groupHeader[e.indent](n.value, e.component._group.getRowCount(), e.component._group.getData(), e.component) : !1 !== t.groupHeader && (n.value = e.component._group.generator(n.value, e.component._group.getRowCount(), e.component._group.getData(), e.component)), o.colSpan = n.width, o.innerHTML = n.value, s.classList.add("tabulator-print-table-group"), s.classList.add("tabulator-group-level-" + e.indent), n.component.isVisible() && s.classList.add("tabulator-group-visible"), this.mapElementStyles(i.firstGroup, s, ["border-top", "border-left", "border-right", "border-bottom", "color", "font-weight", "font-family", "font-size", "background-color"]), this.mapElementStyles(i.firstGroup, o, ["padding-top", "padding-left", "padding-right", "padding-bottom"]), s.appendChild(o), s;
    }
    generateCalcElement(e, t, i) {
      var s = this.generateRowElement(e, t, i);
      return s.classList.add("tabulator-print-table-calcs"), this.mapElementStyles(i.calcRow, s, ["border-top", "border-left", "border-right", "border-bottom", "color", "font-weight", "font-family", "font-size", "background-color"]), s;
    }
    generateRowElement(e, t, i) {
      var s = document.createElement("tr");
      if (s.classList.add("tabulator-print-table-row"), e.columns.forEach((o, n) => {
        if (o) {
          var r,
            a,
            l = document.createElement("td"),
            h = o.component._column,
            d = this.table,
            c = d.columnManager.findColumnIndex(h),
            u = o.value,
            m = {
              modules: {},
              getValue: function () {
                return u;
              },
              getField: function () {
                return h.definition.field;
              },
              getElement: function () {
                return l;
              },
              getType: function () {
                return "cell";
              },
              getColumn: function () {
                return h.getComponent();
              },
              getData: function () {
                return e.component.getData();
              },
              getRow: function () {
                return e.component;
              },
              getTable: function () {
                return d;
              },
              getComponent: function () {
                return m;
              },
              column: h
            };
          if ((h.definition.cssClass ? h.definition.cssClass.split(" ") : []).forEach(function (e) {
            l.classList.add(e);
          }), this.table.modExists("format") && !1 !== this.config.formatCells) u = this.table.modules.format.formatExportValue(m, this.colVisProp);else switch (typeof u) {
            case "object":
              u = null !== u ? JSON.stringify(u) : "";
              break;
            case "undefined":
              u = "";
          }
          u instanceof Node ? l.appendChild(u) : l.innerHTML = u, a = ["padding-top", "padding-left", "padding-right", "padding-bottom", "border-top", "border-left", "border-right", "border-bottom", "color", "font-weight", "font-family", "font-size", "text-align"], h.isRowHeader ? (r = i.styleRowHeader, a.push("background-color")) : r = i.styleCells && i.styleCells[c] ? i.styleCells[c] : i.firstCell, r && (this.mapElementStyles(r, l, a), h.definition.align && (l.style.textAlign = h.definition.align)), this.table.options.dataTree && !1 !== this.config.dataTree && (t.treeElementField && t.treeElementField == h.field || !t.treeElementField && 0 == n) && (e.component._row.modules.dataTree.controlEl && l.insertBefore(e.component._row.modules.dataTree.controlEl.cloneNode(!0), l.firstChild), e.component._row.modules.dataTree.branchEl && l.insertBefore(e.component._row.modules.dataTree.branchEl.cloneNode(!0), l.firstChild)), s.appendChild(l), m.modules.format && m.modules.format.renderedCallback && m.modules.format.renderedCallback();
        }
      }), t.rowFormatter && "row" === e.type && !1 !== this.config.formatCells) {
        Object.assign(e.component).getElement = function () {
          return s;
        }, t.rowFormatter(e.component);
      }
      return s;
    }
    generateHTMLTable(e) {
      var t = document.createElement("div");
      return t.appendChild(this.generateTableElement(e)), t.innerHTML;
    }
    getHtml(e, t, i, s) {
      var o = this.generateExportList(i || this.table.options.htmlOutputConfig, t, e, s || "htmlOutput");
      return this.generateHTMLTable(o);
    }
    mapElementStyles(e, t, i) {
      if (this.cloneTableStyle && e && t) {
        var s = {
          "background-color": "backgroundColor",
          color: "fontColor",
          width: "width",
          "font-weight": "fontWeight",
          "font-family": "fontFamily",
          "font-size": "fontSize",
          "text-align": "textAlign",
          "border-top": "borderTop",
          "border-left": "borderLeft",
          "border-right": "borderRight",
          "border-bottom": "borderBottom",
          "padding-top": "paddingTop",
          "padding-left": "paddingLeft",
          "padding-right": "paddingRight",
          "padding-bottom": "paddingBottom"
        };
        if (window.getComputedStyle) {
          var o = window.getComputedStyle(e);
          i.forEach(function (e) {
            t.style[s[e]] || (t.style[s[e]] = o.getPropertyValue(e));
          });
        }
      }
    }
  }
  var ue = {
    "=": function (e, t, i, s) {
      return t == e;
    },
    "<": function (e, t, i, s) {
      return t < e;
    },
    "<=": function (e, t, i, s) {
      return t <= e;
    },
    ">": function (e, t, i, s) {
      return t > e;
    },
    ">=": function (e, t, i, s) {
      return t >= e;
    },
    "!=": function (e, t, i, s) {
      return t != e;
    },
    regex: function (e, t, i, s) {
      return "string" == typeof e && (e = new RegExp(e)), e.test(t);
    },
    like: function (e, t, i, s) {
      return null == e ? t === e : null != t && String(t).toLowerCase().indexOf(e.toLowerCase()) > -1;
    },
    keywords: function (e, t, i, s) {
      var o = e.toLowerCase().split(void 0 === s.separator ? " " : s.separator),
        n = String(null == t ? "" : t).toLowerCase(),
        r = [];
      return o.forEach(e => {
        n.includes(e) && r.push(!0);
      }), s.matchAll ? r.length === o.length : !!r.length;
    },
    starts: function (e, t, i, s) {
      return null == e ? t === e : null != t && String(t).toLowerCase().startsWith(e.toLowerCase());
    },
    ends: function (e, t, i, s) {
      return null == e ? t === e : null != t && String(t).toLowerCase().endsWith(e.toLowerCase());
    },
    in: function (e, t, i, s) {
      return Array.isArray(e) ? !e.length || e.indexOf(t) > -1 : (console.warn("Filter Error - filter value is not an array:", e), !1);
    },
    smart: function (e, t, i, s) {
      const o = e.trim();
      if ("." === o) return !(null === t || "" == t);
      if ("!" === o) return null === t || "" == t;
      if (0 === o.indexOf("<=")) return this["<="](parseFloat(o.substring(2)), t, i, s);
      if (0 === o.indexOf(">=")) return this[">="](parseFloat(o.substring(2)), t, i, s);
      if (0 === o.indexOf("<")) return this["<"](parseFloat(o.substring(1)), t, i, s);
      if (0 === o.indexOf(">")) return this[">"](parseFloat(o.substring(1)), t, i, s);
      if (0 === o.indexOf("=")) return this["="](o.substring(1).trim(), t, i, s);
      if (o.includes(" ")) {
        const e = o.split(/\s+/).filter(e => e.length > 0);
        if (e.length > 1) {
          const o = e.join(" AND ");
          return this.smarter(o, t, i, s);
        }
      }
      return this.like(o, t, i, s);
    },
    smarter: function (e, t, i, s) {
      const o = e.trim();
      if (!o) return !0;
      const n = o.split(/\s+(AND|OR)\s+/i);
      if (1 === n.length) return this.smart(o, t, i, s);
      let r = null,
        a = null;
      for (let e = 0; e < n.length; e++) {
        const o = n[e].trim();
        if ("AND" === o || "OR" === o) {
          a = o;
          continue;
        }
        const l = this.smart(o, t, i, s);
        null === r ? r = l : "AND" === a ? r = r && l : "OR" === a && (r = r || l);
      }
      return null === r || r;
    }
  };
