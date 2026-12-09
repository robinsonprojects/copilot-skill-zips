var Pe = {
    rows: function (e, t, i, s, o) {
      var n = document.createElement("span"),
        r = document.createElement("span"),
        a = document.createElement("span"),
        l = document.createElement("span"),
        h = document.createElement("span"),
        d = document.createElement("span");
      return this.table.modules.localize.langBind("pagination|counter|showing", e => {
        r.innerHTML = e;
      }), this.table.modules.localize.langBind("pagination|counter|of", e => {
        l.innerHTML = e;
      }), this.table.modules.localize.langBind("pagination|counter|rows", e => {
        d.innerHTML = e;
      }), s ? (a.innerHTML = " " + t + "-" + Math.min(t + e - 1, s) + " ", h.innerHTML = " " + s + " ", n.appendChild(r), n.appendChild(a), n.appendChild(l), n.appendChild(h), n.appendChild(d)) : (a.innerHTML = " 0 ", n.appendChild(r), n.appendChild(a), n.appendChild(d)), n;
    },
    pages: function (e, t, i, s, o) {
      var n = document.createElement("span"),
        r = document.createElement("span"),
        a = document.createElement("span"),
        l = document.createElement("span"),
        h = document.createElement("span"),
        d = document.createElement("span");
      return this.table.modules.localize.langBind("pagination|counter|showing", e => {
        r.innerHTML = e;
      }), a.innerHTML = " " + i + " ", this.table.modules.localize.langBind("pagination|counter|of", e => {
        l.innerHTML = e;
      }), h.innerHTML = " " + o + " ", this.table.modules.localize.langBind("pagination|counter|pages", e => {
        d.innerHTML = e;
      }), n.appendChild(r), n.appendChild(a), n.appendChild(l), n.appendChild(h), n.appendChild(d), n;
    }
  };
  class He extends M {
    static moduleName = "page";
    static pageCounters = Pe;
    constructor(e) {
      super(e), this.mode = "local", this.progressiveLoad = !1, this.element = null, this.pageCounterElement = null, this.pageCounter = null, this.size = 0, this.page = 1, this.count = 5, this.max = 1, this.remoteRowCountEstimate = null, this.initialLoad = !0, this.dataChanging = !1, this.pageSizes = [], this.registerTableOption("pagination", !1), this.registerTableOption("paginationMode", "local"), this.registerTableOption("paginationSize", !1), this.registerTableOption("paginationInitialPage", 1), this.registerTableOption("paginationCounter", !1), this.registerTableOption("paginationCounterElement", !1), this.registerTableOption("paginationButtonCount", 5), this.registerTableOption("paginationSizeSelector", !1), this.registerTableOption("paginationElement", !1), this.registerTableOption("paginationAddRow", "page"), this.registerTableOption("paginationOutOfRange", !1), this.registerTableOption("progressiveLoad", !1), this.registerTableOption("progressiveLoadDelay", 0), this.registerTableOption("progressiveLoadScrollMargin", 0), this.registerTableFunction("setMaxPage", this.setMaxPage.bind(this)), this.registerTableFunction("setPage", this.setPage.bind(this)), this.registerTableFunction("setPageToRow", this.userSetPageToRow.bind(this)), this.registerTableFunction("setPageSize", this.userSetPageSize.bind(this)), this.registerTableFunction("getPageSize", this.getPageSize.bind(this)), this.registerTableFunction("previousPage", this.previousPage.bind(this)), this.registerTableFunction("nextPage", this.nextPage.bind(this)), this.registerTableFunction("getPage", this.getPage.bind(this)), this.registerTableFunction("getPageMax", this.getPageMax.bind(this)), this.registerComponentFunction("row", "pageTo", this.setPageToRow.bind(this));
    }
    initialize() {
      this.table.options.pagination ? (this.subscribe("row-deleted", this.rowsUpdated.bind(this)), this.subscribe("row-added", this.rowsUpdated.bind(this)), this.subscribe("data-processed", this.initialLoadComplete.bind(this)), this.subscribe("table-built", this.calculatePageSizes.bind(this)), this.subscribe("footer-redraw", this.footerRedraw.bind(this)), "page" == this.table.options.paginationAddRow && this.subscribe("row-adding-position", this.rowAddingPosition.bind(this)), "remote" === this.table.options.paginationMode && (this.subscribe("data-params", this.remotePageParams.bind(this)), this.subscribe("data-loaded", this._parseRemoteData.bind(this))), this.table.options.progressiveLoad && console.error("Progressive Load Error - Pagination and progressive load cannot be used at the same time"), this.registerDisplayHandler(this.restOnRenderBefore.bind(this), 40), this.registerDisplayHandler(this.getRows.bind(this), 50), this.createElements(), this.initializePageCounter(), this.initializePaginator()) : this.table.options.progressiveLoad && (this.subscribe("data-params", this.remotePageParams.bind(this)), this.subscribe("data-loaded", this._parseRemoteData.bind(this)), this.subscribe("table-built", this.calculatePageSizes.bind(this)), this.subscribe("data-processed", this.initialLoadComplete.bind(this)), this.initializeProgressive(this.table.options.progressiveLoad), "scroll" === this.table.options.progressiveLoad && this.subscribe("scroll-vertical", this.scrollVertical.bind(this)));
    }
    rowAddingPosition(e, t) {
      var i,
        s = this.table.rowManager,
        o = s.getDisplayRows();
      return t ? o.length ? i = o[0] : s.activeRows.length && (i = s.activeRows[s.activeRows.length - 1], t = !1) : o.length && (i = o[o.length - 1], t = !(o.length < this.size)), {
        index: i,
        top: t
      };
    }
    calculatePageSizes() {
      var e, t;
      this.table.options.paginationSize ? this.size = this.table.options.paginationSize : ((e = document.createElement("div")).classList.add("tabulator-row"), e.style.visibility = "hidden", (t = document.createElement("div")).classList.add("tabulator-cell"), t.innerHTML = "Page Row Test", e.appendChild(t), this.table.rowManager.getTableElement().appendChild(e), this.size = Math.floor(this.table.rowManager.getElement().clientHeight / e.offsetHeight), this.table.rowManager.getTableElement().removeChild(e)), this.dispatchExternal("pageSizeChanged", this.size), this.generatePageSizeSelectList();
    }
    initialLoadComplete() {
      this.initialLoad = !1;
    }
    remotePageParams(e, t, i, s) {
      return this.initialLoad || (this.progressiveLoad && !i || !this.progressiveLoad && !this.dataChanging) && this.reset(!0), s.page = this.page, this.size && (s.size = this.size), s;
    }
    userSetPageToRow(e) {
      return this.table.options.pagination && (e = this.table.rowManager.findRow(e)) ? this.setPageToRow(e) : Promise.reject();
    }
    userSetPageSize(e) {
      return !!this.table.options.pagination && (this.setPageSize(e), this.setPage(1));
    }
    scrollVertical(e, t) {
      var i;
      t || this.table.dataLoader.loading || (i = this.table.rowManager.getElement()).scrollHeight - i.clientHeight - e < (this.table.options.progressiveLoadScrollMargin || 2 * i.clientHeight) && this.nextPage().catch(() => {});
    }
    restOnRenderBefore(e, t) {
      return t || "local" === this.mode && this.reset(), e;
    }
    rowsUpdated() {
      this.refreshData(!0, "all");
    }
    createElements() {
      var e;
      this.element = document.createElement("span"), this.element.classList.add("tabulator-paginator"), this.pagesElement = document.createElement("span"), this.pagesElement.classList.add("tabulator-pages"), (e = document.createElement("button")).classList.add("tabulator-page"), e.setAttribute("type", "button"), e.setAttribute("role", "button"), e.setAttribute("aria-label", ""), e.setAttribute("title", ""), this.firstBut = e.cloneNode(!0), this.firstBut.setAttribute("data-page", "first"), this.prevBut = e.cloneNode(!0), this.prevBut.setAttribute("data-page", "prev"), this.nextBut = e.cloneNode(!0), this.nextBut.setAttribute("data-page", "next"), this.lastBut = e.cloneNode(!0), this.lastBut.setAttribute("data-page", "last"), this.table.options.paginationSizeSelector && (this.pageSizeSelect = document.createElement("select"), this.pageSizeSelect.classList.add("tabulator-page-size"));
    }
    generatePageSizeSelectList() {
      var e = [];
      if (this.pageSizeSelect) {
        if (Array.isArray(this.table.options.paginationSizeSelector)) e = this.table.options.paginationSizeSelector, this.pageSizes = e, -1 == this.pageSizes.indexOf(this.size) && e.unshift(this.size);else if (-1 == this.pageSizes.indexOf(this.size)) {
          e = [];
          for (let t = 1; t < 5; t++) e.push(this.size * t);
          this.pageSizes = e;
        } else e = this.pageSizes;
        for (; this.pageSizeSelect.firstChild;) this.pageSizeSelect.removeChild(this.pageSizeSelect.firstChild);
        e.forEach(e => {
          var t = document.createElement("option");
          t.value = e, !0 === e ? this.langBind("pagination|all", function (e) {
            t.innerHTML = e;
          }) : t.innerHTML = e, this.pageSizeSelect.appendChild(t);
        }), this.pageSizeSelect.value = this.size;
      }
    }
    initializePageCounter() {
      var e = this.table.options.paginationCounter,
        t = null;
      e && ((t = "function" == typeof e ? e : He.pageCounters[e]) ? (this.pageCounter = t, this.pageCounterElement = document.createElement("span"), this.pageCounterElement.classList.add("tabulator-page-counter")) : console.warn("Pagination Error - No such page counter found: ", e));
    }
    initializePaginator(e) {
      var t, i;
      e || (this.langBind("pagination|first", e => {
        this.firstBut.innerHTML = e;
      }), this.langBind("pagination|first_title", e => {
        this.firstBut.setAttribute("aria-label", e), this.firstBut.setAttribute("title", e);
      }), this.langBind("pagination|prev", e => {
        this.prevBut.innerHTML = e;
      }), this.langBind("pagination|prev_title", e => {
        this.prevBut.setAttribute("aria-label", e), this.prevBut.setAttribute("title", e);
      }), this.langBind("pagination|next", e => {
        this.nextBut.innerHTML = e;
      }), this.langBind("pagination|next_title", e => {
        this.nextBut.setAttribute("aria-label", e), this.nextBut.setAttribute("title", e);
      }), this.langBind("pagination|last", e => {
        this.lastBut.innerHTML = e;
      }), this.langBind("pagination|last_title", e => {
        this.lastBut.setAttribute("aria-label", e), this.lastBut.setAttribute("title", e);
      }), this.firstBut.addEventListener("click", () => {
        this.setPage(1);
      }), this.prevBut.addEventListener("click", () => {
        this.previousPage();
      }), this.nextBut.addEventListener("click", () => {
        this.nextPage();
      }), this.lastBut.addEventListener("click", () => {
        this.setPage(this.max);
      }), this.table.options.paginationElement && (this.element = this.table.options.paginationElement), this.pageSizeSelect && (t = document.createElement("label"), this.langBind("pagination|page_size", e => {
        this.pageSizeSelect.setAttribute("aria-label", e), this.pageSizeSelect.setAttribute("title", e), t.innerHTML = e;
      }), this.element.appendChild(t), this.element.appendChild(this.pageSizeSelect), this.pageSizeSelect.addEventListener("change", e => {
        this.setPageSize("true" == this.pageSizeSelect.value || this.pageSizeSelect.value), this.setPage(1);
      })), this.element.appendChild(this.firstBut), this.element.appendChild(this.prevBut), this.element.appendChild(this.pagesElement), this.element.appendChild(this.nextBut), this.element.appendChild(this.lastBut), this.table.options.paginationElement || (this.table.options.paginationCounter && (this.table.options.paginationCounterElement ? this.table.options.paginationCounterElement instanceof HTMLElement ? this.table.options.paginationCounterElement.appendChild(this.pageCounterElement) : "string" == typeof this.table.options.paginationCounterElement && ((i = document.querySelector(this.table.options.paginationCounterElement)) ? i.appendChild(this.pageCounterElement) : console.warn("Pagination Error - Unable to find element matching paginationCounterElement selector:", this.table.options.paginationCounterElement)) : this.footerAppend(this.pageCounterElement)), this.footerAppend(this.element)), this.page = this.table.options.paginationInitialPage, this.count = this.table.options.paginationButtonCount), this.mode = this.table.options.paginationMode;
    }
    initializeProgressive(e) {
      this.initializePaginator(!0), this.mode = "progressive_" + e, this.progressiveLoad = !0;
    }
    trackChanges() {
      this.dispatch("page-changed");
    }
    setMaxRows(e) {
      this.max = e ? !0 === this.size ? 1 : Math.ceil(e / this.size) : 1, this.page > this.max && (this.page = this.max);
    }
    reset(e) {
      this.initialLoad || ("local" == this.mode || e) && (this.page = 1, this.trackChanges());
    }
    setMaxPage(e) {
      e = parseInt(e), this.max = e || 1, this.page > this.max && (this.page = this.max, this.trigger());
    }
    setPage(e) {
      switch (e) {
        case "first":
          return this.setPage(1);
        case "prev":
          return this.previousPage();
        case "next":
          return this.nextPage();
        case "last":
          return this.setPage(this.max);
      }
      return (e = parseInt(e)) > 0 && e <= this.max || "local" !== this.mode ? (this.page = e, this.trackChanges(), this.trigger()) : (console.warn("Pagination Error - Requested page is out of range of 1 - " + this.max + ":", e), Promise.reject());
    }
    setPageToRow(e) {
      var t = this.displayRows(-1).indexOf(e);
      if (t > -1) {
        var i = !0 === this.size ? 1 : Math.ceil((t + 1) / this.size);
        return this.setPage(i);
      }
      return console.warn("Pagination Error - Requested row is not visible"), Promise.reject();
    }
    setPageSize(e) {
      !0 !== e && (e = parseInt(e)), e > 0 && (this.size = e, this.dispatchExternal("pageSizeChanged", e)), this.pageSizeSelect && this.generatePageSizeSelectList(), this.trackChanges();
    }
    _setPageCounter(e, t, i) {
      var s;
      if (this.pageCounter) switch ("remote" === this.mode && (t = this.size, i = (this.page - 1) * this.size + 1, e = this.remoteRowCountEstimate), typeof (s = this.pageCounter.call(this, t, i, this.page, e, this.max))) {
        case "object":
          if (s instanceof Node) {
            for (; this.pageCounterElement.firstChild;) this.pageCounterElement.removeChild(this.pageCounterElement.firstChild);
            this.pageCounterElement.appendChild(s);
          } else this.pageCounterElement.innerHTML = "", null != s && console.warn("Page Counter Error - Page Counter has returned a type of object, the only valid page counter object return is an instance of Node, the page counter returned:", s);
          break;
        case "undefined":
          this.pageCounterElement.innerHTML = "";
          break;
        default:
          this.pageCounterElement.innerHTML = s;
      }
    }
    _setPageButtons() {
      let e = Math.floor((this.count - 1) / 2),
        t = Math.ceil((this.count - 1) / 2),
        i = this.max - this.page + e + 1 < this.count ? this.max - this.count + 1 : Math.max(this.page - e, 1),
        s = this.page <= t ? Math.min(this.count, this.max) : Math.min(this.page + t, this.max);
      for (; this.pagesElement.firstChild;) this.pagesElement.removeChild(this.pagesElement.firstChild);
      1 == this.page ? (this.firstBut.disabled = !0, this.prevBut.disabled = !0) : (this.firstBut.disabled = !1, this.prevBut.disabled = !1), this.page == this.max ? (this.lastBut.disabled = !0, this.nextBut.disabled = !0) : (this.lastBut.disabled = !1, this.nextBut.disabled = !1);
      for (let e = i; e <= s; e++) e > 0 && e <= this.max && this.pagesElement.appendChild(this._generatePageButton(e));
      this.footerRedraw();
    }
    _generatePageButton(e) {
      var t = document.createElement("button");
      return t.classList.add("tabulator-page"), e == this.page && t.classList.add("active"), t.setAttribute("type", "button"), t.setAttribute("role", "button"), this.langBind("pagination|page_title", i => {
        t.setAttribute("aria-label", i + " " + e), t.setAttribute("title", i + " " + e);
      }), t.setAttribute("data-page", e), t.textContent = e, t.addEventListener("click", t => {
        this.setPage(e);
      }), t;
    }
    previousPage() {
      return this.page > 1 ? (this.page--, this.trackChanges(), this.trigger()) : (console.warn("Pagination Error - Previous page would be less than page 1:", 0), Promise.reject());
    }
    nextPage() {
      return this.page < this.max ? (this.page++, this.trackChanges(), this.trigger()) : (this.progressiveLoad || console.warn("Pagination Error - Next page would be greater than maximum page of " + this.max + ":", this.max + 1), Promise.reject());
    }
    getPage() {
      return this.page;
    }
    getPageMax() {
      return this.max;
    }
    getPageSize(e) {
      return this.size;
    }
    getMode() {
      return this.mode;
    }
    getRows(e) {
      var t,
        i,
        s,
        o,
        n = 0,
        r = e.filter(e => "row" === e.type);
      if ("local" == this.mode) {
        t = [], this.setMaxRows(e.length), !0 === this.size ? (i = 0, s = e.length) : s = (i = this.size * (this.page - 1)) + parseInt(this.size), this._setPageButtons();
        for (let r = i; r < s; r++) {
          let i = e[r];
          i && (t.push(i), "row" === i.type && (o || (o = i), n++));
        }
        return this._setPageCounter(r.length, n, o ? r.indexOf(o) + 1 : 0), t;
      }
      return this._setPageButtons(), this._setPageCounter(r.length), e.slice(0);
    }
    trigger() {
      var e;
      switch (this.mode) {
        case "local":
          return e = this.table.rowManager.scrollLeft, this.refreshData(), this.table.rowManager.scrollHorizontal(e), this.dispatchExternal("pageLoaded", this.getPage()), Promise.resolve();
        case "remote":
          return this.dataChanging = !0, this.reloadData(null).finally(() => {
            this.dataChanging = !1;
          });
        case "progressive_load":
        case "progressive_scroll":
          return this.reloadData(null, !0);
        default:
          return console.warn("Pagination Error - no such pagination mode:", this.mode), Promise.reject();
      }
    }
    _parseRemoteData(e) {
      var t, i;
      if (void 0 === e.last_page && console.warn("Remote Pagination Error - Server response missing '" + (this.options("dataReceiveParams").last_page || "last_page") + "' property"), e.data) {
        if (this.max = parseInt(e.last_page) || 1, this.remoteRowCountEstimate = void 0 !== e.last_row ? e.last_row : e.last_page * this.size - (this.page == e.last_page ? this.size - e.data.length : 0), this.progressiveLoad) {
          switch (this.mode) {
            case "progressive_load":
              1 == this.page ? this.table.rowManager.setData(e.data, !1, 1 == this.page) : this.table.rowManager.addRows(e.data), this.page < this.max && setTimeout(() => {
                this.nextPage();
              }, this.table.options.progressiveLoadDelay);
              break;
            case "progressive_scroll":
              e = 1 === this.page ? e.data : this.table.rowManager.getData().concat(e.data), this.table.rowManager.setData(e, 1 !== this.page, 1 == this.page), t = this.table.options.progressiveLoadScrollMargin || 2 * this.table.rowManager.element.clientHeight, this.table.rowManager.element.scrollHeight <= this.table.rowManager.element.clientHeight + t && this.page < this.max && setTimeout(() => {
                this.nextPage();
              });
          }
          return !1;
        }
        if (this.page > this.max && (console.warn("Remote Pagination Error - Server returned last page value lower than the current page"), i = this.options("paginationOutOfRange"))) return this.setPage("function" == typeof i ? i.call(this, this.page, this.max) : i);
        this.dispatchExternal("pageLoaded", this.getPage());
      } else console.warn("Remote Pagination Error - Server response missing '" + (this.options("dataReceiveParams").data || "data") + "' property");
      return e.data;
    }
    footerRedraw() {
      var e = this.table.footerManager.containerElement;
      Math.ceil(e.clientWidth) - e.scrollWidth < 0 ? this.pagesElement.style.display = "none" : (this.pagesElement.style.display = "", Math.ceil(e.clientWidth) - e.scrollWidth < 0 && (this.pagesElement.style.display = "none"));
    }
  }
  var Fe = {
      local: function (e, t) {
        var i = localStorage.getItem(e + "-" + t);
        return !!i && JSON.parse(i);
      },
      cookie: function (e, t) {
        var i,
          s,
          o = document.cookie,
          n = e + "-" + t,
          r = o.indexOf(n + "=");
        return r > -1 && ((i = (o = o.slice(r)).indexOf(";")) > -1 && (o = o.slice(0, i)), s = o.replace(n + "=", "")), !!s && JSON.parse(s);
      }
    },
    Ae = {
      local: function (e, t, i) {
        localStorage.setItem(e + "-" + t, JSON.stringify(i));
      },
      cookie: function (e, t, i) {
        var s = new Date();
        s.setDate(s.getDate() + 1e4), document.cookie = e + "-" + t + "=" + JSON.stringify(i) + "; expires=" + s.toUTCString();
      }
    };
  class _e extends M {
    static moduleName = "persistence";
    static moduleInitOrder = -10;
    static readers = Fe;
    static writers = Ae;
    constructor(e) {
      super(e), this.mode = "", this.id = "", this.defWatcherBlock = !1, this.config = {}, this.readFunc = !1, this.writeFunc = !1, this.registerTableOption("persistence", !1), this.registerTableOption("persistenceID", ""), this.registerTableOption("persistenceMode", !0), this.registerTableOption("persistenceReaderFunc", !1), this.registerTableOption("persistenceWriterFunc", !1);
    }
    localStorageTest() {
      var e = "_tabulator_test";
      try {
        return window.localStorage.setItem(e, e), window.localStorage.removeItem(e), !0;
      } catch (e) {
        return !1;
      }
    }
    initialize() {
      if (this.table.options.persistence) {
        var e,
          t = this.table.options.persistenceMode,
          i = this.table.options.persistenceID;
        this.mode = !0 !== t ? t : this.localStorageTest() ? "local" : "cookie", this.table.options.persistenceReaderFunc ? "function" == typeof this.table.options.persistenceReaderFunc ? this.readFunc = this.table.options.persistenceReaderFunc : _e.readers[this.table.options.persistenceReaderFunc] ? this.readFunc = _e.readers[this.table.options.persistenceReaderFunc] : console.warn("Persistence Read Error - invalid reader set", this.table.options.persistenceReaderFunc) : _e.readers[this.mode] ? this.readFunc = _e.readers[this.mode] : console.warn("Persistence Read Error - invalid reader set", this.mode), this.table.options.persistenceWriterFunc ? "function" == typeof this.table.options.persistenceWriterFunc ? this.writeFunc = this.table.options.persistenceWriterFunc : _e.writers[this.table.options.persistenceWriterFunc] ? this.writeFunc = _e.writers[this.table.options.persistenceWriterFunc] : console.warn("Persistence Write Error - invalid reader set", this.table.options.persistenceWriterFunc) : _e.writers[this.mode] ? this.writeFunc = _e.writers[this.mode] : console.warn("Persistence Write Error - invalid writer set", this.mode), this.id = "tabulator-" + (i || this.table.element.getAttribute("id") || ""), this.config = {
          sort: !0 === this.table.options.persistence || this.table.options.persistence.sort,
          filter: !0 === this.table.options.persistence || this.table.options.persistence.filter,
          headerFilter: !0 === this.table.options.persistence || this.table.options.persistence.headerFilter,
          group: !0 === this.table.options.persistence || this.table.options.persistence.group,
          page: !0 === this.table.options.persistence || this.table.options.persistence.page,
          columns: !0 === this.table.options.persistence ? ["title", "width", "visible"] : this.table.options.persistence.columns
        }, this.config.page && (e = this.retrieveData("page")) && (void 0 === e.paginationSize || !0 !== this.config.page && !this.config.page.size || (this.table.options.paginationSize = e.paginationSize), void 0 === e.paginationInitialPage || !0 !== this.config.page && !this.config.page.page || (this.table.options.paginationInitialPage = e.paginationInitialPage)), this.config.group && (e = this.retrieveData("group")) && (void 0 === e.groupBy || !0 !== this.config.group && !this.config.group.groupBy || (this.table.options.groupBy = e.groupBy), void 0 === e.groupStartOpen || !0 !== this.config.group && !this.config.group.groupStartOpen || (this.table.options.groupStartOpen = e.groupStartOpen), void 0 === e.groupHeader || !0 !== this.config.group && !this.config.group.groupHeader || (this.table.options.groupHeader = e.groupHeader)), this.config.columns && (this.table.options.columns = this.load("columns", this.table.options.columns), this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("column-show", this.save.bind(this, "columns")), this.subscribe("column-hide", this.save.bind(this, "columns")), this.subscribe("column-moved", this.save.bind(this, "columns"))), this.subscribe("table-built", this.tableBuilt.bind(this), 0), this.subscribe("table-redraw", this.tableRedraw.bind(this)), this.subscribe("filter-changed", this.eventSave.bind(this, "filter")), this.subscribe("filter-changed", this.eventSave.bind(this, "headerFilter")), this.subscribe("sort-changed", this.eventSave.bind(this, "sort")), this.subscribe("group-changed", this.eventSave.bind(this, "group")), this.subscribe("page-changed", this.eventSave.bind(this, "page")), this.subscribe("column-resized", this.eventSave.bind(this, "columns")), this.subscribe("column-width", this.eventSave.bind(this, "columns")), this.subscribe("layout-refreshed", this.eventSave.bind(this, "columns"));
      }
      this.registerTableFunction("getColumnLayout", this.getColumnLayout.bind(this)), this.registerTableFunction("setColumnLayout", this.setColumnLayout.bind(this));
    }
    eventSave(e) {
      this.config[e] && this.save(e);
    }
    tableBuilt() {
      var e, t, i;
      this.config.sort && !1 == !(e = this.load("sort")) && (this.table.options.initialSort = e), this.config.filter && !1 == !(t = this.load("filter")) && (this.table.options.initialFilter = t), this.config.headerFilter && !1 == !(i = this.load("headerFilter")) && (this.table.options.initialHeaderFilter = i);
    }
    tableRedraw(e) {
      e && this.config.columns && this.save("columns");
    }
    getColumnLayout() {
      return this.parseColumns(this.table.columnManager.getColumns());
    }
    setColumnLayout(e) {
      return this.table.columnManager.setColumns(this.mergeDefinition(this.table.options.columns, e, !0)), !0;
    }
    initializeColumn(e) {
      var t;
      this.config.columns && (this.defWatcherBlock = !0, t = e.getDefinition(), (!0 === this.config.columns ? Object.keys(t) : this.config.columns).forEach(e => {
        var i = Object.getOwnPropertyDescriptor(t, e),
          s = t[e];
        i && Object.defineProperty(t, e, {
          set: e => {
            s = e, this.defWatcherBlock || this.save("columns"), i.set && i.set(e);
          },
          get: () => (i.get && i.get(), s)
        });
      }), this.defWatcherBlock = !1);
    }
    load(e, t) {
      var i = this.retrieveData(e);
      return t && (i = i ? this.mergeDefinition(t, i) : t), i;
    }
    retrieveData(e) {
      return !!this.readFunc && this.readFunc(this.id, e);
    }
    mergeDefinition(e, t, i) {
      var s = [];
      return (t = t || []).forEach((t, o) => {
        var n,
          r = this._findColumn(e, t);
        r && (i ? n = Object.keys(t) : !0 === this.config.columns || null == this.config.columns ? (n = Object.keys(r)).push("width") : n = this.config.columns, n.forEach(e => {
          "columns" !== e && void 0 !== t[e] && (r[e] = t[e]);
        }), r.columns && (r.columns = this.mergeDefinition(r.columns, t.columns)), s.push(r));
      }), e.forEach((e, i) => {
        this._findColumn(t, e) || (s.length > i ? s.splice(i, 0, e) : s.push(e));
      }), s;
    }
    _findColumn(e, t) {
      var i = t.columns ? "group" : t.field ? "field" : "object";
      return e.find(function (e) {
        switch (i) {
          case "group":
            return e.title === t.title && e.columns.length === t.columns.length;
          case "field":
            return e.field === t.field;
          case "object":
            return e === t;
        }
      });
    }
    save(e) {
      var t = {};
      switch (e) {
        case "columns":
          t = this.parseColumns(this.table.columnManager.getColumns());
          break;
        case "filter":
          t = this.table.modules.filter.getFilters();
          break;
        case "headerFilter":
          t = this.table.modules.filter.getHeaderFilters();
          break;
        case "sort":
          t = this.validateSorters(this.table.modules.sort.getSort());
          break;
        case "group":
          t = this.getGroupConfig();
          break;
        case "page":
          t = this.getPageConfig();
      }
      this.writeFunc && this.writeFunc(this.id, e, t);
    }
    validateSorters(e) {
      return e.forEach(function (e) {
        e.column = e.field, delete e.field;
      }), e;
    }
    getGroupConfig() {
      var e = {};
      return this.config.group && ((!0 === this.config.group || this.config.group.groupBy) && (e.groupBy = this.table.options.groupBy), (!0 === this.config.group || this.config.group.groupStartOpen) && (e.groupStartOpen = this.table.options.groupStartOpen), (!0 === this.config.group || this.config.group.groupHeader) && (e.groupHeader = this.table.options.groupHeader)), e;
    }
    getPageConfig() {
      var e = {};
      return this.config.page && ((!0 === this.config.page || this.config.page.size) && (e.paginationSize = this.table.modules.page.getPageSize()), (!0 === this.config.page || this.config.page.page) && (e.paginationInitialPage = this.table.modules.page.getPage())), e;
    }
    parseColumns(e) {
      var t = [],
        i = ["headerContextMenu", "headerMenu", "contextMenu", "clickMenu"];
      return e.forEach(e => {
        var s,
          o = {},
          n = e.getDefinition();
        e.isGroup ? (o.title = n.title, o.columns = this.parseColumns(e.getColumns())) : (o.field = e.getField(), !0 === this.config.columns || null == this.config.columns ? ((s = Object.keys(n)).push("width"), s.push("visible")) : s = this.config.columns, s.forEach(t => {
          switch (t) {
            case "width":
              o.width = e.getWidth();
              break;
            case "visible":
              o.visible = e.visible;
              break;
            default:
              "function" != typeof n[t] && -1 === i.indexOf(t) && (o[t] = n[t]);
          }
        })), t.push(o);
      }), t;
    }
  }
  var Oe = {
    format: {
      formatters: {
        responsiveCollapse: function (e, t, i) {
          var s = document.createElement("div"),
            o = e.getRow()._row.modules.responsiveLayout;
          function n(e) {
            var t = o.element;
            o.open = e, t && (o.open ? (s.classList.add("open"), t.style.display = "") : (s.classList.remove("open"), t.style.display = "none"));
          }
          return s.classList.add("tabulator-responsive-collapse-toggle"), s.innerHTML = '<svg class="tabulator-responsive-collapse-toggle-open" viewbox="0 0 24 24">\n  <line x1="7" y1="12" x2="17" y2="12" fill="none" stroke-width="3" stroke-linecap="round" />\n  <line y1="7" x1="12" y2="17" x2="12" fill="none" stroke-width="3" stroke-linecap="round" />\n</svg>\n\n<svg class="tabulator-responsive-collapse-toggle-close" viewbox="0 0 24 24">\n  <line x1="7" y1="12" x2="17" y2="12"  fill="none" stroke-width="3" stroke-linecap="round" />\n</svg>', e.getElement().classList.add("tabulator-row-handle"), s.addEventListener("click", function (t) {
            t.stopImmediatePropagation(), n(!o.open), e.getTable().rowManager.adjustTableSize();
          }), n(o.open), s;
        }
      }
    }
  };
  var Be = {
    format: {
      formatters: {
        rowSelection: function (e, t, i) {
          var s = document.createElement("input"),
            o = !1;
          if (s.type = "checkbox", s.setAttribute("aria-label", "Select Row"), this.table.modExists("selectRow", !0)) if (s.addEventListener("click", e => {
            e.stopPropagation();
          }), "function" == typeof e.getRow) {
            var n = e.getRow();
            n instanceof m ? (s.addEventListener("change", e => {
              "click" === this.table.options.selectableRowsRangeMode && o ? o = !1 : n.toggleSelect();
            }), "click" === this.table.options.selectableRowsRangeMode && s.addEventListener("click", e => {
              o = !0, this.table.modules.selectRow.handleComplexRowClick(n._row, e);
            }), s.checked = n.isSelected && n.isSelected(), this.table.modules.selectRow.registerRowSelectCheckbox(n, s)) : s = "";
          } else s.addEventListener("change", e => {
            this.table.modules.selectRow.selectedRows.length ? this.table.deselectRow() : this.table.selectRow(t.rowRange);
          }), this.table.modules.selectRow.registerHeaderSelectCheckbox(s);
          return s;
        }
      }
    }
  };
  class Ve {
    constructor(e) {
      return this._range = e, new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._range.table.componentFunctionBinder.handle("range", e._range, t);
        }
      });
    }
    getElement() {
      return this._range.element;
    }
    getData() {
      return this._range.getData();
    }
    getCells() {
      return this._range.getCells(!0, !0);
    }
    getModifiedCells() {
      return this._range.modifiedCells;
    }
    getStructuredCells() {
      return this._range.getStructuredCells();
    }
    getRows() {
      return this._range.getRows().map(e => e.getComponent());
    }
    getColumns() {
      return this._range.getColumns().map(e => e.getComponent());
    }
    getBounds() {
      return this._range.getBounds();
    }
    getTopEdge() {
      return this._range.rect.top;
    }
    getBottomEdge() {
      return this._range.rect.bottom;
    }
    getLeftEdge() {
      return this._range.rect.left;
    }
    getRightEdge() {
      return this._range.rect.right;
    }
    setBounds(e, t) {
      this._range.destroyedGuard("setBounds") && this._range.setBounds(e ? e._cell : e, t ? t._cell : t);
    }
    setStartBound(e) {
      this._range.destroyedGuard("setStartBound") && (this._range.setEndBound(e ? e._cell : e), this._range.rangeManager.layoutElement());
    }
    setEndBound(e) {
      this._range.destroyedGuard("setEndBound") && (this._range.setEndBound(e ? e._cell : e), this._range.rangeManager.layoutElement());
    }
    clearValues() {
      this._range.destroyedGuard("clearValues") && this._range.clearValues();
    }
    setData(e) {
      this._range.destroyedGuard("setData") && this._range.setData(e);
    }
    fill(e) {
      this._range.destroyedGuard("fill") && this._range.fill(e);
    }
    remove() {
      this._range.destroyedGuard("remove") && this._range.destroy(!0);
    }
  }
  class Ne {
    constructor(e, t, i, s) {
      this.top = e, this.bottom = t, this.left = i, this.right = s;
    }
    static zero() {
      return new Ne(0, 0, 0, 0);
    }
    clone() {
      return new Ne(this.top, this.bottom, this.left, this.right);
    }
    equals(e) {
      return this.top === e.top && this.bottom === e.bottom && this.left === e.left && this.right === e.right;
    }
    hasPoint(e, t) {
      return e >= this.left && e <= this.right && t >= this.top && t <= this.bottom;
    }
    forEach(e) {
      for (let t = this.top; t <= this.bottom; t++) for (let i = this.left; i <= this.right; i++) e(i, t);
    }
  }
  class Ie extends t {
    constructor(e, t, i) {
      super(e), this.rangeManager = t, this.element = null, this.initialized = !1, this.initializing = {
        start: !1,
        end: !1
      }, this.destroyed = !1, this.skipEvents = i.skipEvents || !1, this.rect = i.rect ? i.rect.clone() : Ne.zero(), this.table = e, this.modifiedCells = [], this.start = {
        row: void 0,
        col: void 0
      }, this.end = {
        row: void 0,
        col: void 0
      }, i.rect ? (this.start.row = i.rect.top, this.start.col = i.rect.left, this.end.row = i.rect.bottom, this.end.col = i.rect.right) : this.rangeManager.rowHeader && (this.rect.left = 1, this.rect.right = 1, this.start.col = 1, this.end.col = 1), this.initElement(i.classNames), i.rect || setTimeout(() => {
        this.initBounds(i.start, i.end);
      });
    }
    initElement(e) {
      this.element = document.createElement("div"), this.element.classList.add("tabulator-range"), e && this.element.classList.add(...e);
    }
    initBounds(e, t) {
      this._updateMinMax(), e && this.setBounds(e, t || e);
    }
    setStart(e, t) {
      this.start.row === e && this.start.col === t || (this.start.row = e, this.start.col = t, this.initializing.start = !0, this._updateMinMax());
    }
    setEnd(e, t) {
      this.end.row === e && this.end.col === t || (this.end.row = e, this.end.col = t, this.initializing.end = !0, this._updateMinMax());
    }
    setRect(e) {
      const t = this.start.row === this.rect.top ? e.top : e.bottom,
        i = this.start.col === this.rect.left ? e.left : e.right;
      this.setStart(t, i), this.setEnd(t === e.top ? e.bottom : e.top, i === e.left ? e.right : e.left);
    }
    setBounds(e, t, i) {
      e && this.setStartBound(e), this.setEndBound(t || e), this.rangeManager.layoutElement(i);
    }
    setStartBound(e) {
      var t, i;
      "column" === e.type ? this.rangeManager.columnSelection && this.setStart(0, e.getPosition() - 1) : (t = e.row.position - 1, i = e.column.getPosition() - 1, e.column === this.rangeManager.rowHeader ? this.setStart(t, 1) : this.setStart(t, i));
    }
    setEndBound(e) {
      var t,
        i,
        s,
        o = this._getTableRows().length;
      "column" === e.type ? this.rangeManager.columnSelection && ("column" === this.rangeManager.selecting ? this.setEnd(o - 1, e.getPosition() - 1) : "cell" === this.rangeManager.selecting && this.setEnd(0, e.getPosition() - 1)) : (t = e.row.position - 1, i = e.column.getPosition() - 1, s = e.column === this.rangeManager.rowHeader, "row" === this.rangeManager.selecting ? this.setEnd(t, this._getTableColumns().length - 1) : "row" !== this.rangeManager.selecting && s ? this.setEnd(t, 0) : "column" === this.rangeManager.selecting ? this.setEnd(o - 1, i) : this.setEnd(t, i));
    }
    _updateMinMax() {
      this.rect.top = Math.min(this.start.row, this.end.row), this.rect.bottom = Math.max(this.start.row, this.end.row), this.rect.left = Math.min(this.start.col, this.end.col), this.rect.right = Math.max(this.start.col, this.end.col), this.initialized ? this.skipEvents || this.dispatchExternal("rangeChanged", this.getComponent()) : this.initializing.start && this.initializing.end && (this.initialized = !0, this.skipEvents || (this.dispatch("range-added", this), this.dispatchExternal("rangeAdded", this.getComponent())));
    }
    _getTableColumns() {
      return this.table.columnManager.getVisibleColumnsByIndex();
    }
    _getTableRows() {
      return this.table.rowManager.getDisplayRows().filter(e => "row" === e.type);
    }
    layout() {
      var e,
        t,
        i,
        s,
        o,
        n,
        r,
        a,
        l,
        h,
        d = this.table.rowManager.renderer.vDomTop,
        c = this.table.rowManager.renderer.vDomBottom,
        u = this.table.columnManager.renderer.leftCol,
        m = this.table.columnManager.renderer.rightCol,
        p = this.table.modules.frozenColumns.leftColumns,
        g = p.length,
        b = this.table.modules.frozenColumns.rightColumns.length;
      if ("virtual" === this.table.options.renderHorizontal && this.rangeManager.rowHeader && (m += 1), null == d && (d = 0), null == c && (c = 1 / 0), null == u && (u = 0), null == m && (m = 1 / 0), g > 0 && !0 === p[0].isRowHeader && (g -= 1), this.overlaps(u, d, m, c)) {
        e = Math.max(this.rect.top, d), t = Math.min(this.rect.bottom, c), i = Math.max(this.rect.left, u), s = Math.min(this.rect.right, m + g + b), o = this.rangeManager.getCell(e, i), n = this.rangeManager.getCell(t, s), r = o.getElement(), a = n.getElement(), l = o.row.getElement(), h = n.row.getElement(), this.element.classList.add("tabulator-range-active");
        let p = 0;
        if (this.rangeManager.getTableColumns().forEach(e => {
          this.occupiesColumn(e) && e.definition.frozen && (p += e.width);
        }), this.table.rtl) {
          const e = Math.max(r.offsetLeft + r.offsetWidth - a.offsetLeft, p);
          this.element.style.right = l.offsetWidth - r.offsetLeft - r.offsetWidth + "px", this.element.style.width = e + "px";
        } else {
          const e = Math.max(a.offsetLeft + a.offsetWidth - r.offsetLeft, p);
          this.element.style.left = l.offsetLeft + r.offsetLeft + "px", this.element.style.width = e + "px";
        }
        this.element.style.top = l.offsetTop + "px", this.element.style.height = h.offsetTop + h.offsetHeight - l.offsetTop + "px";
      }
    }
    atTopLeft(e) {
      return e.row.position - 1 === this.rect.top && e.column.getPosition() - 1 === this.rect.left;
    }
    atBottomRight(e) {
      return e.row.position - 1 === this.rect.bottom && e.column.getPosition() - 1 === this.rect.right;
    }
    occupies(e) {
      return this.occupiesRow(e.row) && this.occupiesColumn(e.column);
    }
    occupiesRow(e) {
      return this.rect.top <= e.position - 1 && e.position - 1 <= this.rect.bottom;
    }
    occupiesColumn(e) {
      return this.rect.left <= e.getPosition() - 1 && e.getPosition() - 1 <= this.rect.right;
    }
    overlaps(e, t, i, s) {
      return !(this.rect.left > i || e > this.rect.right || this.rect.top > s || t > this.rect.bottom);
    }
    getData() {
      var e = [],
        t = this.getRows(),
        i = this.getColumns();
      return t.forEach(t => {
        var s = t.getData(),
          o = {};
        i.forEach(e => {
          o[e.field] = s[e.field];
        }), e.push(o);
      }), e;
    }
    getCells(e, t) {
      var i = [],
        s = this.getRows(),
        o = this.getColumns();
      return e ? i = s.map(e => {
        var i = [];
        return e.getCells().forEach(e => {
          o.includes(e.column) && i.push(t ? e.getComponent() : e);
        }), i;
      }) : s.forEach(e => {
        e.getCells().forEach(e => {
          o.includes(e.column) && i.push(t ? e.getComponent() : e);
        });
      }), i;
    }
    getStructuredCells() {
      return this.getCells(!0, !0);
    }
    getRows() {
      return this._getTableRows().slice(this.rect.top, this.rect.bottom + 1);
    }
    getColumns() {
      return this._getTableColumns().slice(this.rect.left, this.rect.right + 1);
    }
    clearValues() {
      var e = this.getCells(),
        t = this.table.options.selectableRangeClearCellsValue;
      this.table.blockRedraw(), e.forEach(e => {
        e.setValue(t);
      }), this.table.restoreRedraw();
    }
    setData(e) {
      const t = this.getCells(!0),
        i = new Map(),
        s = [];
      let o = !1;
      this.modifiedCells = [], this.table.blockRedraw(), t.forEach((t, n) => {
        const r = e[n];
        t.forEach((e, t) => {
          const n = e.column.getField(),
            a = e.getValue();
          let l = a;
          (!this.table.modExists("edit") || this.table.modules.edit.allowEdit(e)) && n && t < r.length && (l = r[t], a !== l && (o = !0, this.modifiedCells.push(e.getComponent())), i.has(e.row) || i.set(e.row, {}), i.get(e.row)[n] = l), s.push({
            oldValue: a,
            newValue: l
          });
        });
      }), i.forEach((e, t) => t.updateData(e)), o && this.table.modExists("history") && this.table.modules.history.action("rangeEdit", this, {
        cells: s
      }), o && this.dispatchExternal("rangeEdited", this.getComponent()), this.table.restoreRedraw();
    }
    fill(e) {
      const t = this.getColumns(),
        i = this.getRows().map(() => t.map(() => e));
      this.setData(i);
    }
    getBounds(e) {
      var t = this.getCells(!1, e),
        i = {
          start: null,
          end: null
        };
      return t.length ? (i.start = t[0], i.end = t[t.length - 1]) : console.warn("No bounds defined on range"), i;
    }
    getStartCell() {
      return this.rangeManager.getCell(this.start.row, this.start.col);
    }
    getEndCell() {
      return this.rangeManager.getCell(this.end.row, this.end.col);
    }
    getComponent() {
      return this.component || (this.component = new Ve(this)), this.component;
    }
    destroy(e) {
      this.destroyed = !0, this.element.remove(), e && this.rangeManager.rangeRemoved(this), this.initialized && !this.skipEvents && this.dispatchExternal("rangeRemoved", this.getComponent());
    }
    destroyedGuard(e) {
      return this.destroyed && console.warn("You cannot call the " + e + " function on a destroyed range"), !this.destroyed;
    }
  }
  class We extends t {
    constructor(e, t) {
      super(e), this.rangeManager = t, this.element = null, this.preview = null, this.source = null, this.pointerRow = 0, this.pointerCol = 0, this.isActive = !1, this.handleMouseDown = this.handleMouseDown.bind(this), this.handleMouseUp = this.handleMouseUp.bind(this), this.handleCellMouseMove = this.handleCellMouseMove.bind(this), this.element = document.createElement("div"), this.element.classList.add("tabulator-range-fill-handle"), this.element.addEventListener("mousedown", this.handleMouseDown), this.subscribe("range-active-changed", e => this.attach(e));
    }
    attach(e) {
      this.element.parentNode !== e.element && e.element.appendChild(this.element);
    }
    handleMouseDown(e) {
      const t = this.rangeManager.activeRange;
      0 === e.button && t && (e.preventDefault(), e.stopPropagation(), this.isActive = !0, this.source = t.rect.clone(), this.pointerRow = this.source.bottom, this.pointerCol = this.source.right, this.preview = new Ie(this.table, this.rangeManager, {
        rect: this.source,
        skipEvents: !0,
        classNames: ["tabulator-range-fill-preview"]
      }), this.rangeManager.rangeContainer.appendChild(this.preview.element), this.preview.layout(), this.subscribe("cell-mousemove", this.handleCellMouseMove), document.addEventListener("mouseup", this.handleMouseUp));
    }
    handleCellMouseMove(e, t) {
      if (t.column === this.rangeManager.rowHeader) return;
      const i = t.row.position - 1,
        s = t.column.getPosition() - 1;
      if (i === this.pointerRow && s === this.pointerCol) return;
      this.pointerRow = i, this.pointerCol = s;
      const o = We.extendAlongAxis(this.source, this.pointerRow, this.pointerCol);
      this.preview.setRect(o), this.preview.layout();
    }
    async handleMouseUp() {
      this.isActive = !1, this.unsubscribe("cell-mousemove", this.handleCellMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), this.rangeManager.clearRanges();
      const e = await this.addInitializedRange(this.preview.getStartCell(), this.preview.getEndCell()),
        t = this.buildFillData(this.source, this.pointerRow, this.pointerCol);
      e.setData(t), this.preview.destroy();
    }
    buildFillData(e, t, i) {
      const s = We.extendAlongAxis(e, t, i),
        o = e.bottom - e.top + 1,
        n = e.right - e.left + 1,
        r = this.rangeManager.getTableRows(),
        a = this.rangeManager.getTableColumns(),
        l = [];
      for (let t = s.top; t <= s.bottom; t++) {
        const i = [];
        for (let l = s.left; l <= s.right; l++) {
          const s = e.top + ((t - e.top) % o + o) % o,
            h = e.left + ((l - e.left) % n + n) % n,
            d = r[s],
            c = a[h];
          i.push(d.getData()[c.getField()]);
        }
        l.push(i);
      }
      return l;
    }
    addInitializedRange(e, t) {
      const i = this.rangeManager.addRange(e, t);
      return i.initialized ? Promise.resolve(i) : new Promise(e => {
        const t = s => {
          s === i && (this.unsubscribe("range-added", t), e(i));
        };
        this.subscribe("range-added", t);
      });
    }
    static extendAlongAxis(e, t, i) {
      let s = 0,
        o = 0,
        n = e.top,
        r = e.bottom,
        a = e.left,
        l = e.right;
      return t < e.top ? s = e.top - t : t > e.bottom && (s = t - e.bottom), i < e.left ? o = e.left - i : i > e.right && (o = i - e.right), s && s >= o ? (n = Math.min(n, t), r = Math.max(r, t)) : o && (a = Math.min(a, i), l = Math.max(l, i)), new Ne(n, r, a, l);
    }
    destroy() {
      document.removeEventListener("mouseup", this.handleMouseUp), this.element.remove(), this.preview?.destroy();
    }
  }
  var je = {
    keybindings: {
      bindings: {
        rangeJumpUp: ["ctrl + 38", "meta + 38"],
        rangeJumpDown: ["ctrl + 40", "meta + 40"],
        rangeJumpLeft: ["ctrl + 37", "meta + 37"],
        rangeJumpRight: ["ctrl + 39", "meta + 39"],
        rangeExpandUp: "shift + 38",
        rangeExpandDown: "shift + 40",
        rangeExpandLeft: "shift + 37",
        rangeExpandRight: "shift + 39",
        rangeExpandJumpUp: ["ctrl + shift + 38", "meta + shift + 38"],
        rangeExpandJumpDown: ["ctrl + shift + 40", "meta + shift + 40"],
        rangeExpandJumpLeft: ["ctrl + shift + 37", "meta + shift + 37"],
        rangeExpandJumpRight: ["ctrl + shift + 39", "meta + shift + 39"]
      },
      actions: {
        rangeJumpLeft: function (e) {
          this.dispatch("keybinding-nav-range", e, "left", !0, !1);
        },
        rangeJumpRight: function (e) {
          this.dispatch("keybinding-nav-range", e, "right", !0, !1);
        },
        rangeJumpUp: function (e) {
          this.dispatch("keybinding-nav-range", e, "up", !0, !1);
        },
        rangeJumpDown: function (e) {
          this.dispatch("keybinding-nav-range", e, "down", !0, !1);
        },
        rangeExpandLeft: function (e) {
          this.dispatch("keybinding-nav-range", e, "left", !1, !0);
        },
        rangeExpandRight: function (e) {
          this.dispatch("keybinding-nav-range", e, "right", !1, !0);
        },
        rangeExpandUp: function (e) {
          this.dispatch("keybinding-nav-range", e, "up", !1, !0);
        },
        rangeExpandDown: function (e) {
          this.dispatch("keybinding-nav-range", e, "down", !1, !0);
        },
        rangeExpandJumpLeft: function (e) {
          this.dispatch("keybinding-nav-range", e, "left", !0, !0);
        },
        rangeExpandJumpRight: function (e) {
          this.dispatch("keybinding-nav-range", e, "right", !0, !0);
        },
        rangeExpandJumpUp: function (e) {
          this.dispatch("keybinding-nav-range", e, "up", !0, !0);
        },
        rangeExpandJumpDown: function (e) {
          this.dispatch("keybinding-nav-range", e, "down", !0, !0);
        }
      }
    },
    clipboard: {
      pasteActions: {
        range: function (e) {
          var t,
            i,
            s,
            o,
            n,
            r = [],
            a = this.table.modules.selectRange.activeRange,
            l = !1;
          return n = e.length, a && (i = (t = a.getBounds()).start, t.start === t.end && (l = !0), i && (s = (r = this.table.rowManager.activeRows.slice()).indexOf(i.row), o = l ? e.length : r.indexOf(t.end.row) - s + 1, s > -1 && (this.table.blockRedraw(), (r = r.slice(s, s + o)).forEach((t, i) => {
            t.updateData(e[i % n]);
          }), this.table.restoreRedraw()))), r;
        }
      },
      pasteParsers: {
        range: function (e) {
          var t,
            i,
            s,
            o,
            n,
            r = [],
            a = [],
            l = this.table.modules.selectRange.activeRange,
            h = !1;
          return !!(l && (i = (t = l.getBounds()).start, t.start === t.end && (h = !0), i && ((e = e.split("\n")).forEach(function (e) {
            r.push(e.split("\t"));
          }), r.length && (n = (o = this.table.columnManager.getVisibleColumnsByIndex()).indexOf(i.column)) > -1))) && (s = h ? r[0].length : o.indexOf(t.end.column) - n + 1, o = o.slice(n, n + s), r.forEach(e => {
            var t = {},
              i = e.length;
            o.forEach(function (s, o) {
              t[s.field] = e[o % i];
            }), a.push(t);
          }), a);
        }
      }
    },
    export: {
      columnLookups: {
        range: function () {
          var e = this.modules.selectRange.selectedColumns();
          return this.columnManager.rowHeader && e.unshift(this.columnManager.rowHeader), e;
        }
      },
      rowLookups: {
        range: function () {
          return this.modules.selectRange.selectedRows();
        }
      }
    },
    history: {
      undoers: {
        rangeEdit: function (e) {
          e.component.getCells().forEach((t, i) => {
            t.setValueProcessData(e.data.cells[i].oldValue), t.cellRendered();
          });
        }
      },
      redoers: {
        rangeEdit: function (e) {
          e.component.getCells().forEach((t, i) => {
            t.setValueProcessData(e.data.cells[i].newValue), t.cellRendered();
          });
        }
      }
    }
  };
  function Ge(e, t, i, s, o, n, r) {
    var a = this.table.dependencyRegistry.lookup(["luxon", "DateTime"], "DateTime"),
      l = r.format || "dd/MM/yyyy HH:mm:ss",
      h = r.alignEmptyValues,
      d = 0;
    if (void 0 !== a) {
      if (a.isDateTime(e) || (e = "iso" === l ? a.fromISO(String(e)) : "x" === l ? a.fromMillis(e) : a.fromFormat(String(e), l)), a.isDateTime(t) || (t = "iso" === l ? a.fromISO(String(t)) : "x" === l ? a.fromMillis(t) : a.fromFormat(String(t), l)), e.isValid) {
        if (t.isValid) return e - t;
        d = 1;
      } else d = t.isValid ? -1 : 0;
      return ("top" === h && "desc" === n || "bottom" === h && "asc" === n) && (d *= -1), d;
    }
    console.error("Sort Error - 'datetime' sorter is dependant on luxon.js");
  }
  var Ue = {
    number: function (e, t, i, s, o, n, r) {
      var a = r.alignEmptyValues,
        l = r.decimalSeparator,
        h = r.thousandSeparator,
        d = 0;
      if (e = String(e), t = String(t), h && (e = e.split(h).join(""), t = t.split(h).join("")), l && (e = e.split(l).join("."), t = t.split(l).join(".")), e = parseFloat(e), t = parseFloat(t), isNaN(e)) d = isNaN(t) ? 0 : -1;else {
        if (!isNaN(t)) return e - t;
        d = 1;
      }
      return ("top" === a && "desc" === n || "bottom" === a && "asc" === n) && (d *= -1), d;
    },
    string: function (e, t, i, s, o, n, r) {
      var a,
        l = r.alignEmptyValues,
        h = 0;
      if (e) {
        if (t) {
          switch (typeof r.locale) {
            case "boolean":
              r.locale && (a = this.langLocale());
              break;
            case "string":
              a = r.locale;
          }
          return String(e).toLowerCase().localeCompare(String(t).toLowerCase(), a);
        }
        h = 1;
      } else h = t ? -1 : 0;
      return ("top" === l && "desc" === n || "bottom" === l && "asc" === n) && (h *= -1), h;
    },
    date: function (e, t, i, s, o, n, r) {
      return r.format || (r.format = "dd/MM/yyyy"), Ge.call(this, e, t, i, s, o, n, r);
    },
    time: function (e, t, i, s, o, n, r) {
      return r.format || (r.format = "HH:mm"), Ge.call(this, e, t, i, s, o, n, r);
    },
    datetime: Ge,
    boolean: function (e, t, i, s, o, n, r) {
      return (!0 === e || "true" === e || "True" === e || 1 === e ? 1 : 0) - (!0 === t || "true" === t || "True" === t || 1 === t ? 1 : 0);
    },
    array: function (e, t, i, s, o, n, r) {
      var l,
        h = r.type || "length",
        d = r.alignEmptyValues,
        c = 0,
        u = this.table;
      function m(e) {
        var t;
        switch (l && (e = l(e)), h) {
          case "length":
            t = e.length;
            break;
          case "sum":
            t = e.reduce(function (e, t) {
              return e + t;
            });
            break;
          case "max":
            t = Math.max.apply(null, e);
            break;
          case "min":
            t = Math.min.apply(null, e);
            break;
          case "avg":
            t = e.reduce(function (e, t) {
              return e + t;
            }) / e.length;
            break;
          case "string":
            t = e.join("");
        }
        return t;
      }
      if (r.valueMap && (l = "string" == typeof r.valueMap ? function (e) {
        return e.map(e => a.retrieveNestedData(u.options.nestedFieldSeparator, r.valueMap, e));
      } : r.valueMap), Array.isArray(e)) {
        if (Array.isArray(t)) return "string" === h ? String(m(e)).toLowerCase().localeCompare(String(m(t)).toLowerCase()) : m(t) - m(e);
        c = 1;
      } else c = Array.isArray(t) ? -1 : 0;
      return ("top" === d && "desc" === n || "bottom" === d && "asc" === n) && (c *= -1), c;
    },
    exists: function (e, t, i, s, o, n, r) {
      return (void 0 === e ? 0 : 1) - (void 0 === t ? 0 : 1);
    },
    alphanum: function (e, t, i, s, o, n, r) {
      var a,
        l,
        h,
        d,
        c,
        u = 0,
        m = /(\d+)|(\D+)/g,
        p = /\d/,
        g = r.alignEmptyValues,
        b = 0;
      if (e || 0 === e) {
        if (t || 0 === t) {
          if (isFinite(e) && isFinite(t)) return e - t;
          if ((a = String(e).toLowerCase()) === (l = String(t).toLowerCase())) return 0;
          if (!p.test(a) || !p.test(l)) return a > l ? 1 : -1;
          for (a = a.match(m), l = l.match(m), c = a.length > l.length ? l.length : a.length; u < c;) if ((h = a[u]) !== (d = l[u++])) return isFinite(h) && isFinite(d) ? ("0" === h.charAt(0) && (h = "." + h), "0" === d.charAt(0) && (d = "." + d), h - d) : h > d ? 1 : -1;
          return a.length > l.length;
        }
        b = 1;
      } else b = t || 0 === t ? -1 : 0;
      return ("top" === g && "desc" === n || "bottom" === g && "asc" === n) && (b *= -1), b;
    }
  };
  class Ke extends M {
    static moduleName = "sort";
    static sorters = Ue;
    constructor(e) {
      super(e), this.sortList = [], this.changed = !1, this.registerTableOption("sortMode", "local"), this.registerTableOption("initialSort", !1), this.registerTableOption("columnHeaderSortMulti", !0), this.registerTableOption("sortOrderReverse", !1), this.registerTableOption("headerSortElement", "<div class='tabulator-arrow'></div>"), this.registerTableOption("headerSortClickElement", "header"), this.registerColumnOption("sorter"), this.registerColumnOption("sorterParams"), this.registerColumnOption("headerSort", !0), this.registerColumnOption("headerSortStartingDir"), this.registerColumnOption("headerSortTristate");
    }
    initialize() {
      this.subscribe("column-layout", this.initializeColumn.bind(this)), this.subscribe("table-built", this.tableBuilt.bind(this)), this.registerDataHandler(this.sort.bind(this), 20), this.registerTableFunction("setSort", this.userSetSort.bind(this)), this.registerTableFunction("getSorters", this.getSort.bind(this)), this.registerTableFunction("clearSort", this.clearSort.bind(this)), "remote" === this.table.options.sortMode && this.subscribe("data-params", this.remoteSortParams.bind(this));
    }
    tableBuilt() {
      this.table.options.initialSort && this.setSort(this.table.options.initialSort);
    }
    remoteSortParams(e, t, i, s) {
      var o = this.getSort();
      return o.forEach(e => {
        delete e.column;
      }), s.sort = o, s;
    }
    userSetSort(e, t) {
      this.setSort(e, t), this.refreshSort();
    }
    clearSort() {
      this.clear(), this.refreshSort();
    }
    initializeColumn(e) {
      var t,
        i,
        s = !1;
      switch (typeof e.definition.sorter) {
        case "string":
          Ke.sorters[e.definition.sorter] ? s = Ke.sorters[e.definition.sorter] : console.warn("Sort Error - No such sorter found: ", e.definition.sorter);
          break;
        case "function":
          s = e.definition.sorter;
      }
      if (e.modules.sort = {
        sorter: s,
        dir: "none",
        params: e.definition.sorterParams || {},
        startingDir: e.definition.headerSortStartingDir || "asc",
        tristate: e.definition.headerSortTristate
      }, !1 !== e.definition.headerSort) {
        if ((t = e.getElement()).classList.add("tabulator-sortable"), (i = document.createElement("div")).classList.add("tabulator-col-sorter"), "icon" === this.table.options.headerSortClickElement) i.classList.add("tabulator-col-sorter-element");else t.classList.add("tabulator-col-sorter-element");
        switch (this.table.options.headerSortElement) {
          case "function":
            break;
          case "object":
            i.appendChild(this.table.options.headerSortElement);
            break;
          default:
            i.innerHTML = this.table.options.headerSortElement;
        }
        e.titleHolderElement.appendChild(i), e.modules.sort.element = i, this.setColumnHeaderSortIcon(e, "none"), "icon" === this.table.options.headerSortClickElement && i.addEventListener("mousedown", e => {
          e.stopPropagation();
        }), ("icon" === this.table.options.headerSortClickElement ? i : t).addEventListener("click", t => {
          var i = "",
            s = [],
            o = !1;
          if (e.modules.sort) {
            if (e.modules.sort.tristate) i = "none" == e.modules.sort.dir ? e.modules.sort.startingDir : e.modules.sort.dir == e.modules.sort.startingDir ? "asc" == e.modules.sort.dir ? "desc" : "asc" : "none";else switch (e.modules.sort.dir) {
              case "asc":
                i = "desc";
                break;
              case "desc":
                i = "asc";
                break;
              default:
                i = e.modules.sort.startingDir;
            }
            this.table.options.columnHeaderSortMulti && (t.shiftKey || t.ctrlKey) ? (o = (s = this.getSort()).findIndex(t => t.field === e.getField()), o > -1 ? (s[o].dir = i, o = s.splice(o, 1)[0], "none" != i && s.push(o)) : "none" != i && s.push({
              column: e,
              dir: i
            }), this.setSort(s)) : "none" == i ? this.clear() : this.setSort(e, i), this.refreshSort();
          }
        });
      }
    }
    refreshSort() {
      "remote" === this.table.options.sortMode ? this.reloadData(null, !1, !1) : this.refreshData(!0);
    }
    hasChanged() {
      var e = this.changed;
      return this.changed = !1, e;
    }
    getSort() {
      var e = [];
      return this.sortList.forEach(function (t) {
        t.column && e.push({
          column: t.column.getComponent(),
          field: t.column.getField(),
          dir: t.dir
        });
      }), e;
    }
    setSort(e, t) {
      var i = this,
        s = [];
      Array.isArray(e) || (e = [{
        column: e,
        dir: t
      }]), e.forEach(function (e) {
        var t;
        (t = i.table.columnManager.findColumn(e.column)) ? (e.column = t, s.push(e), i.changed = !0) : console.warn("Sort Warning - Sort field does not exist and is being ignored: ", e.column);
      }), i.sortList = s, this.dispatch("sort-changed");
    }
    clear() {
      this.setSort([]);
    }
    findSorter(e) {
      var t,
        i = this.table.rowManager.activeRows[0],
        s = "string";
      if (i && (i = i.getData(), e.getField())) switch (typeof (t = e.getFieldValue(i))) {
        case "undefined":
          s = "string";
          break;
        case "boolean":
          s = "boolean";
          break;
        default:
          isNaN(Number(t)) || "" === t ? t.match(/((^[0-9]+[a-z]+)|(^[a-z]+[0-9]+))+$/i) && (s = "alphanum") : s = "number";
      }
      return Ke.sorters[s];
    }
    sort(e, t) {
      var i = this,
        s = this.table.options.sortOrderReverse ? i.sortList.slice().reverse() : i.sortList,
        o = [],
        n = [];
      return this.subscribedExternal("dataSorting") && this.dispatchExternal("dataSorting", i.getSort()), t || i.clearColumnHeaders(), "remote" !== this.table.options.sortMode ? (s.forEach(function (e, s) {
        var n;
        e.column && ((n = e.column.modules.sort) && (n.sorter || (n.sorter = i.findSorter(e.column)), e.params = "function" == typeof n.params ? n.params(e.column.getComponent(), e.dir) : n.params, o.push(e)), t || i.setColumnHeader(e.column, e.dir));
      }), o.length && i._sortItems(e, o)) : t || s.forEach(function (e, t) {
        i.setColumnHeader(e.column, e.dir);
      }), this.subscribedExternal("dataSorted") && (e.forEach(e => {
        n.push(e.getComponent());
      }), this.dispatchExternal("dataSorted", i.getSort(), n)), e;
    }
    clearColumnHeaders() {
      this.table.columnManager.getRealColumns().forEach(e => {
        e.modules.sort && (e.modules.sort.dir = "none", e.getElement().setAttribute("aria-sort", "none"), this.setColumnHeaderSortIcon(e, "none"));
      });
    }
    setColumnHeader(e, t) {
      e.modules.sort.dir = t, e.getElement().setAttribute("aria-sort", "asc" === t ? "ascending" : "descending"), this.setColumnHeaderSortIcon(e, t);
    }
    setColumnHeaderSortIcon(e, t) {
      var i,
        s = e.modules.sort.element;
      if (e.definition.headerSort && "function" == typeof this.table.options.headerSortElement) {
        for (; s.firstChild;) s.removeChild(s.firstChild);
        "object" == typeof (i = this.table.options.headerSortElement.call(this.table, e.getComponent(), t)) ? s.appendChild(i) : s.innerHTML = i;
      }
    }
    _sortItems(e, t) {
      var i = t.length - 1;
      e.sort((e, s) => {
        for (var o, n = i; n >= 0; n--) {
          let i = t[n];
          if (0 !== (o = this._sortRow(e, s, i.column, i.dir, i.params))) break;
        }
        return o;
      });
    }
    _sortRow(e, t, i, s, o) {
      var n,
        r,
        a = "asc" == s ? e : t,
        l = "asc" == s ? t : e;
      return e = void 0 !== (e = i.getFieldValue(a.getData())) ? e : "", t = void 0 !== (t = i.getFieldValue(l.getData())) ? t : "", n = a.getComponent(), r = l.getComponent(), i.modules.sort.sorter.call(this, e, t, n, r, i.getComponent(), s, o);
    }
  }
  class Je {
    constructor(e, t) {
      this.columnCount = e, this.rowCount = t, this.columnString = [], this.columns = [], this.rows = [];
    }
    genColumns(e) {
      var t = Math.max(this.columnCount, Math.max(...e.map(e => e.length)));
      this.columnString = [], this.columns = [];
      for (let e = 1; e <= t; e++) this.incrementChar(this.columnString.length - 1), this.columns.push(this.columnString.join(""));
      return this.columns;
    }
    genRows(e) {
      var t = Math.max(this.rowCount, e.length);
      this.rows = [];
      for (let e = 1; e <= t; e++) this.rows.push(e);
      return this.rows;
    }
    incrementChar(e) {
      let t = this.columnString[e];
      t ? "Z" !== t ? this.columnString[e] = String.fromCharCode(this.columnString[e].charCodeAt(0) + 1) : (this.columnString[e] = "A", e ? this.incrementChar(e - 1) : this.columnString.push("A")) : this.columnString.push("A");
    }
    setRowCount(e) {
      this.rowCount = e;
    }
    setColumnCount(e) {
      this.columnCount = e;
    }
  }
  class Xe {
    constructor(e) {
      return this._sheet = e, new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._sheet.table.componentFunctionBinder.handle("sheet", e._sheet, t);
        }
      });
    }
    getTitle() {
      return this._sheet.title;
    }
    getKey() {
      return this._sheet.key;
    }
    getDefinition() {
      return this._sheet.getDefinition();
    }
    getData() {
      return this._sheet.getData();
    }
    setData(e) {
      return this._sheet.setData(e);
    }
    clear() {
      return this._sheet.clear();
    }
    remove() {
      return this._sheet.remove();
    }
    active() {
      return this._sheet.active();
    }
    setTitle(e) {
      return this._sheet.setTitle(e);
    }
    setRows(e) {
      return this._sheet.setRows(e);
    }
    setColumns(e) {
      return this._sheet.setColumns(e);
    }
  }
  class qe extends t {
    constructor(e, t) {
      super(e.table), this.spreadsheetManager = e, this.definition = t, this.title = this.definition.title || "", this.key = this.definition.key || this.definition.title, this.rowCount = this.definition.rows, this.columnCount = this.definition.columns, this.data = this.definition.data || [], this.element = null, this.isActive = !1, this.grid = new Je(this.columnCount, this.rowCount), this.defaultColumnDefinition = {
        width: 100,
        headerHozAlign: "center",
        headerSort: !1
      }, this.columnDefinition = Object.assign(this.defaultColumnDefinition, this.options("spreadsheetColumnDefinition")), this.columnDefs = [], this.rowDefs = [], this.columnFields = [], this.columns = [], this.rows = [], this.scrollTop = null, this.scrollLeft = null, this.initialize(), this.dispatchExternal("sheetAdded", this.getComponent());
    }
    initialize() {
      this.initializeElement(), this.initializeColumns(), this.initializeRows();
    }
    reinitialize() {
      this.initializeColumns(), this.initializeRows();
    }
    initializeElement() {
      this.element = document.createElement("div"), this.element.classList.add("tabulator-spreadsheet-tab"), this.element.innerText = this.title, this.element.addEventListener("click", () => {
        this.spreadsheetManager.loadSheet(this);
      });
    }
    initializeColumns() {
      this.grid.setColumnCount(this.columnCount), this.columnFields = this.grid.genColumns(this.data), this.columnDefs = [], this.columnFields.forEach(e => {
        var t = Object.assign({}, this.columnDefinition);
        t.field = e, t.title = e, this.columnDefs.push(t);
      });
    }
    initializeRows() {
      var e;
      this.grid.setRowCount(this.rowCount), e = this.grid.genRows(this.data), this.rowDefs = [], e.forEach((e, t) => {
        var i = {
            _id: e
          },
          s = this.data[t];
        s && s.forEach((e, t) => {
          var s = this.columnFields[t];
          s && (i[s] = e);
        }), this.rowDefs.push(i);
      });
    }
    unload() {
      this.isActive = !1, this.scrollTop = this.table.rowManager.scrollTop, this.scrollLeft = this.table.rowManager.scrollLeft, this.data = this.getData(!0), this.element.classList.remove("tabulator-spreadsheet-tab-active");
    }
    load() {
      var e = !this.isActive;
      this.isActive = !0, this.table.blockRedraw(), this.table.setData([]), this.table.setColumns(this.columnDefs), this.table.setData(this.rowDefs), this.table.restoreRedraw(), e && null !== this.scrollTop && (this.table.rowManager.element.scrollLeft = this.scrollLeft, this.table.rowManager.element.scrollTop = this.scrollTop), this.element.classList.add("tabulator-spreadsheet-tab-active"), this.dispatchExternal("sheetLoaded", this.getComponent());
    }
    getComponent() {
      return new Xe(this);
    }
    getDefinition() {
      return {
        title: this.title,
        key: this.key,
        rows: this.rowCount,
        columns: this.columnCount,
        data: this.getData()
      };
    }
    getData(e) {
      var t,
        i,
        s,
        o = [];
      return this.rowDefs.forEach(e => {
        var t = [];
        this.columnFields.forEach(i => {
          t.push(e[i]);
        }), o.push(t);
      }), e || this.options("spreadsheetOutputFull") || (t = o.map(e => e.findLastIndex(e => void 0 !== e) + 1), i = Math.max(...t), s = t.findLastIndex(e => e > 0) + 1, o = (o = o.slice(0, s)).map(e => e.slice(0, i))), o;
    }
    setData(e) {
      this.data = e, this.reinitialize(), this.dispatchExternal("sheetUpdated", this.getComponent()), this.isActive && this.load();
    }
    clear() {
      this.setData([]);
    }
    setTitle(e) {
      this.title = e, this.element.innerText = e, this.dispatchExternal("sheetUpdated", this.getComponent());
    }
    setRows(e) {
      this.rowCount = e, this.initializeRows(), this.dispatchExternal("sheetUpdated", this.getComponent()), this.isActive && this.load();
    }
    setColumns(e) {
      this.columnCount = e, this.reinitialize(), this.dispatchExternal("sheetUpdated", this.getComponent()), this.isActive && this.load();
    }
    remove() {
      this.spreadsheetManager.removeSheet(this);
    }
    destroy() {
      this.element.parentNode && this.element.parentNode.removeChild(this.element), this.dispatchExternal("sheetRemoved", this.getComponent());
    }
    active() {
      this.spreadsheetManager.loadSheet(this);
    }
  }
  var Ye = {
    integer: function (e, t, i) {
      return "" === t || null == t || (t = Number(t), !isNaN(t) && isFinite(t) && Math.floor(t) === t);
    },
    float: function (e, t, i) {
      return "" === t || null == t || (t = Number(t), !isNaN(t) && isFinite(t) && t % 1 != 0);
    },
    numeric: function (e, t, i) {
      return "" === t || null == t || !isNaN(t);
    },
    string: function (e, t, i) {
      return "" === t || null == t || isNaN(t);
    },
    alphanumeric: function (e, t, i) {
      return "" === t || null == t || new RegExp(/^[a-z0-9]+$/i).test(t);
    },
    max: function (e, t, i) {
      return "" === t || null == t || parseFloat(t) <= i;
    },
    min: function (e, t, i) {
      return "" === t || null == t || parseFloat(t) >= i;
    },
    starts: function (e, t, i) {
      return "" === t || null == t || String(t).toLowerCase().startsWith(String(i).toLowerCase());
    },
    ends: function (e, t, i) {
      return "" === t || null == t || String(t).toLowerCase().endsWith(String(i).toLowerCase());
    },
    minLength: function (e, t, i) {
      return "" === t || null == t || String(t).length >= i;
    },
    maxLength: function (e, t, i) {
      return "" === t || null == t || String(t).length <= i;
    },
    in: function (e, t, i) {
      return "" === t || null == t || ("string" == typeof i && (i = i.split("|")), i.indexOf(t) > -1);
    },
    regex: function (e, t, i) {
      return "" === t || null == t || new RegExp(i).test(t);
    },
    unique: function (e, t, i) {
      if ("" === t || null == t) return !0;
      var s = "ignorecase" === i ? (e, t) => "string" == typeof e && "string" == typeof t ? e.toLowerCase() == t.toLowerCase() : e == t : (e, t) => e == t,
        o = e.getData(),
        n = e.getColumn()._getSelf();
      return !this.table.rowManager.rows.some(function (e) {
        var i = e.getData();
        if (i !== o) return s(t, n.getFieldValue(i));
      });
    },
    required: function (e, t, i) {
      return "" !== t && null != t;
    }
  };
  class $e extends M {
    static moduleName = "validate";
    static validators = Ye;
    constructor(e) {
      super(e), this.invalidCells = [], this.registerTableOption("validationMode", "blocking"), this.registerColumnOption("validator"), this.registerTableFunction("getInvalidCells", this.getInvalidCells.bind(this)), this.registerTableFunction("clearCellValidation", this.userClearCellValidation.bind(this)), this.registerTableFunction("validate", this.userValidate.bind(this)), this.registerComponentFunction("cell", "isValid", this.cellIsValid.bind(this)), this.registerComponentFunction("cell", "clearValidation", this.clearValidation.bind(this)), this.registerComponentFunction("cell", "validate", this.cellValidate.bind(this)), this.registerComponentFunction("column", "validate", this.columnValidate.bind(this)), this.registerComponentFunction("row", "validate", this.rowValidate.bind(this));
    }
    initialize() {
      this.subscribe("cell-delete", this.clearValidation.bind(this)), this.subscribe("column-layout", this.initializeColumnCheck.bind(this)), this.subscribe("edit-success", this.editValidate.bind(this)), this.subscribe("edit-editor-clear", this.editorClear.bind(this)), this.subscribe("edit-edited-clear", this.editedClear.bind(this));
    }
    editValidate(e, t, i) {
      var s = "manual" === this.table.options.validationMode || this.validate(e.column.modules.validate, e, t);
      return !0 !== s && setTimeout(() => {
        e.getElement().classList.add("tabulator-validation-fail"), this.dispatchExternal("validationFailed", e.getComponent(), t, s);
      }), s;
    }
    editorClear(e, t) {
      t && e.column.modules.validate && this.cellValidate(e), e.getElement().classList.remove("tabulator-validation-fail");
    }
    editedClear(e) {
      e.modules.validate && (e.modules.validate.invalid = !1);
    }
    cellIsValid(e) {
      return e.modules.validate && e.modules.validate.invalid || !0;
    }
    cellValidate(e) {
      return this.validate(e.column.modules.validate, e, e.getValue());
    }
    columnValidate(e) {
      var t = [];
      return e.cells.forEach(e => {
        !0 !== this.cellValidate(e) && t.push(e.getComponent());
      }), !t.length || t;
    }
    rowValidate(e) {
      var t = [];
      return e.cells.forEach(e => {
        !0 !== this.cellValidate(e) && t.push(e.getComponent());
      }), !t.length || t;
    }
    userClearCellValidation(e) {
      e || (e = this.getInvalidCells()), Array.isArray(e) || (e = [e]), e.forEach(e => {
        this.clearValidation(e._getSelf());
      });
    }
    userValidate(e) {
      var t = [];
      return this.table.rowManager.rows.forEach(e => {
        var i = (e = e.getComponent()).validate();
        !0 !== i && (t = t.concat(i));
      }), !t.length || t;
    }
    initializeColumnCheck(e) {
      void 0 !== e.definition.validator && this.initializeColumn(e);
    }
    initializeColumn(e) {
      var t,
        i = this,
        s = [];
      e.definition.validator && (Array.isArray(e.definition.validator) ? e.definition.validator.forEach(e => {
        (t = i._extractValidator(e)) && s.push(t);
      }) : (t = this._extractValidator(e.definition.validator)) && s.push(t), e.modules.validate = !!s.length && s);
    }
    _extractValidator(e) {
      var t, i, s;
      switch (typeof e) {
        case "string":
          return (s = e.indexOf(":")) > -1 ? (t = e.substring(0, s), i = e.substring(s + 1)) : t = e, this._buildValidator(t, i);
        case "function":
          return this._buildValidator(e);
        case "object":
          return this._buildValidator(e.type, e.parameters);
      }
    }
    _buildValidator(e, t) {
      var i = "function" == typeof e ? e : $e.validators[e];
      return i ? {
        type: "function" == typeof e ? "function" : e,
        func: i,
        params: t
      } : (console.warn("Validator Setup Error - No matching validator found:", e), !1);
    }
    validate(e, t, i) {
      var s = this,
        o = [],
        n = this.invalidCells.indexOf(t);
      return e && e.forEach(e => {
        e.func.call(s, t.getComponent(), i, e.params) || o.push({
          type: e.type,
          parameters: e.params
        });
      }), t.modules.validate || (t.modules.validate = {}), o.length ? (t.modules.validate.invalid = o, "manual" !== this.table.options.validationMode && t.getElement().classList.add("tabulator-validation-fail"), -1 == n && this.invalidCells.push(t)) : (t.modules.validate.invalid = !1, t.getElement().classList.remove("tabulator-validation-fail"), n > -1 && this.invalidCells.splice(n, 1)), !o.length || o;
    }
    getInvalidCells() {
      var e = [];
      return this.invalidCells.forEach(t => {
        e.push(t.getComponent());
      }), e;
    }
    clearValidation(e) {
      var t;
      e.modules.validate && e.modules.validate.invalid && (e.getElement().classList.remove("tabulator-validation-fail"), e.modules.validate.invalid = !1, (t = this.invalidCells.indexOf(e)) > -1 && this.invalidCells.splice(t, 1));
    }
  }
