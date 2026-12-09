/* Tabulator v6.7.1 (c) Oliver Folkerd 2026 */

  "use strict";

  var e = {
    debugEventsExternal: !1,
    debugEventsInternal: !1,
    debugInvalidOptions: !0,
    debugInvalidComponentFuncs: !0,
    debugInitialization: !0,
    debugDeprecation: !0,
    height: !1,
    minHeight: !1,
    maxHeight: !1,
    columnHeaderVertAlign: "top",
    popupContainer: !1,
    columns: [],
    columnDefaults: {},
    rowHeader: !1,
    data: !1,
    autoColumns: !1,
    autoColumnsDefinitions: !1,
    nestedFieldSeparator: ".",
    footerElement: !1,
    index: "id",
    textDirection: "auto",
    addRowPos: "bottom",
    headerVisible: !0,
    renderVertical: "virtual",
    renderHorizontal: "basic",
    renderVerticalBuffer: 0,
    scrollToRowPosition: "top",
    scrollToRowIfVisible: !0,
    scrollToColumnPosition: "left",
    scrollToColumnIfVisible: !0,
    rowFormatter: !1,
    rowFormatterPrint: null,
    rowFormatterClipboard: null,
    rowFormatterHtmlOutput: null,
    rowHeight: null,
    placeholder: !1,
    dataLoader: !0,
    dataLoaderLoading: !1,
    dataLoaderError: !1,
    dataLoaderErrorTimeout: 3e3,
    dataSendParams: {},
    dataReceiveParams: {},
    dependencies: {}
  };
  class t {
    constructor(e) {
      this.table = e;
    }
    reloadData(e, t, i) {
      return this.table.dataLoader.load(e, void 0, void 0, void 0, t, i);
    }
    langText() {
      return this.table.modules.localize.getText(...arguments);
    }
    langBind() {
      return this.table.modules.localize.bind(...arguments);
    }
    langLocale() {
      return this.table.modules.localize.getLocale(...arguments);
    }
    commsConnections() {
      return this.table.modules.comms.getConnections(...arguments);
    }
    commsSend() {
      return this.table.modules.comms.send(...arguments);
    }
    layoutMode() {
      return this.table.modules.layout.getMode();
    }
    layoutRefresh(e) {
      return this.table.modules.layout.layout(e);
    }
    subscribe() {
      return this.table.eventBus.subscribe(...arguments);
    }
    unsubscribe() {
      return this.table.eventBus.unsubscribe(...arguments);
    }
    subscribed(e) {
      return this.table.eventBus.subscribed(e);
    }
    subscriptionChange() {
      return this.table.eventBus.subscriptionChange(...arguments);
    }
    dispatch() {
      return this.table.eventBus.dispatch(...arguments);
    }
    chain() {
      return this.table.eventBus.chain(...arguments);
    }
    confirm() {
      return this.table.eventBus.confirm(...arguments);
    }
    dispatchExternal() {
      return this.table.externalEvents.dispatch(...arguments);
    }
    subscribedExternal(e) {
      return this.table.externalEvents.subscribed(e);
    }
    subscriptionChangeExternal() {
      return this.table.externalEvents.subscriptionChange(...arguments);
    }
    options(e) {
      return this.table.options[e];
    }
    setOption(e, t) {
      return void 0 !== t && (this.table.options[e] = t), this.table.options[e];
    }
    deprecationCheck(e, t, i) {
      return this.table.deprecationAdvisor.check(e, t, i);
    }
    deprecationCheckMsg(e, t) {
      return this.table.deprecationAdvisor.checkMsg(e, t);
    }
    deprecationMsg(e) {
      return this.table.deprecationAdvisor.msg(e);
    }
    module(e) {
      return this.table.module(e);
    }
  }
  class i {
    constructor(e) {
      return this._column = e, this.type = "ColumnComponent", new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._column.table.componentFunctionBinder.handle("column", e._column, t);
        }
      });
    }
    getElement() {
      return this._column.getElement();
    }
    getDefinition() {
      return this._column.getDefinition();
    }
    getField() {
      return this._column.getField();
    }
    getTitleDownload() {
      return this._column.getTitleDownload();
    }
    getCells() {
      var e = [];
      return this._column.cells.forEach(function (t) {
        e.push(t.getComponent());
      }), e;
    }
    isVisible() {
      return this._column.visible;
    }
    show() {
      this._column.isGroup ? this._column.columns.forEach(function (e) {
        e.show();
      }) : this._column.show();
    }
    hide() {
      this._column.isGroup ? this._column.columns.forEach(function (e) {
        e.hide();
      }) : this._column.hide();
    }
    toggle() {
      this._column.visible ? this.hide() : this.show();
    }
    delete() {
      return this._column.delete();
    }
    getSubColumns() {
      var e = [];
      return this._column.columns.length && this._column.columns.forEach(function (t) {
        e.push(t.getComponent());
      }), e;
    }
    getParentColumn() {
      return this._column.getParentComponent();
    }
    _getSelf() {
      return this._column;
    }
    scrollTo(e, t) {
      return this._column.table.columnManager.scrollToColumn(this._column, e, t);
    }
    getTable() {
      return this._column.table;
    }
    move(e, t) {
      var i = this._column.table.columnManager.findColumn(e);
      i ? this._column.table.columnManager.moveColumn(this._column, i, t) : console.warn("Move Error - No matching column found:", i);
    }
    getNextColumn() {
      var e = this._column.nextColumn();
      return !!e && e.getComponent();
    }
    getPrevColumn() {
      var e = this._column.prevColumn();
      return !!e && e.getComponent();
    }
    updateDefinition(e) {
      return this._column.updateDefinition(e);
    }
    getWidth() {
      return this._column.getWidth();
    }
    setWidth(e) {
      var t;
      return t = !0 === e ? this._column.reinitializeWidth(!0) : this._column.setWidth(e), this._column.table.columnManager.rerenderColumns(!0), t;
    }
  }
  var s = {
    title: void 0,
    field: void 0,
    columns: void 0,
    visible: void 0,
    hozAlign: void 0,
    vertAlign: void 0,
    width: void 0,
    minWidth: 40,
    maxWidth: void 0,
    maxInitialWidth: void 0,
    cssClass: void 0,
    variableHeight: void 0,
    headerVertical: void 0,
    headerHozAlign: void 0,
    headerWordWrap: !1,
    editableTitle: void 0
  };
  class o {
    constructor(e) {
      return this._cell = e, new Proxy(this, {
        get: function (e, t, i) {
          return void 0 !== e[t] ? e[t] : e._cell.table.componentFunctionBinder.handle("cell", e._cell, t);
        }
      });
    }
    getValue() {
      return this._cell.getValue();
    }
    getOldValue() {
      return this._cell.getOldValue();
    }
    getInitialValue() {
      return this._cell.initialValue;
    }
    getElement() {
      return this._cell.getElement();
    }
    getRow() {
      return this._cell.row.getComponent();
    }
    getData(e) {
      return this._cell.row.getData(e);
    }
    getType() {
      return "cell";
    }
    getField() {
      return this._cell.column.getField();
    }
    getColumn() {
      return this._cell.column.getComponent();
    }
    setValue(e, t) {
      void 0 === t && (t = !0), this._cell.setValue(e, t);
    }
    restoreOldValue() {
      this._cell.setValueActual(this._cell.getOldValue());
    }
    restoreInitialValue() {
      this._cell.setValueActual(this._cell.initialValue);
    }
    checkHeight() {
      this._cell.checkHeight();
    }
    getTable() {
      return this._cell.table;
    }
    _getSelf() {
      return this._cell;
    }
  }
  class n extends t {
    constructor(e, t) {
      super(e.table), this.table = e.table, this.column = e, this.row = t, this.element = null, this.value = null, this.initialValue, this.oldValue = null, this.modules = {}, this.height = null, this.width = null, this.minWidth = null, this.component = null, this.loaded = !1, this.build();
    }
    build() {
      this.generateElement(), this.setWidth(), this._configureCell(), this.setValueActual(this.column.getFieldValue(this.row.data)), this.initialValue = this.value;
    }
    generateElement() {
      this.element = document.createElement("div"), this.element.className = "tabulator-cell", this.element.setAttribute("role", "gridcell"), this.column.isRowHeader && this.element.classList.add("tabulator-row-header");
    }
    _configureCell() {
      var e = this.element,
        t = this.column.getField();
      (e.style.textAlign = this.column.hozAlign, this.column.vertAlign && (e.style.display = "inline-flex", e.style.alignItems = {
        top: "flex-start",
        bottom: "flex-end",
        middle: "center"
      }[this.column.vertAlign] || "", this.column.hozAlign && (e.style.justifyContent = {
        left: "flex-start",
        right: "flex-end",
        center: "center"
      }[this.column.hozAlign] || "")), t && e.setAttribute("tabulator-field", t), this.column.definition.cssClass) && this.column.definition.cssClass.split(" ").forEach(t => {
        e.classList.add(t);
      });
      this.dispatch("cell-init", this), this.column.visible || this.hide();
    }
    _generateContents() {
      var e;
      switch (typeof (e = this.chain("cell-format", this, null, () => this.element.innerHTML = this.value))) {
        case "object":
          if (e instanceof Node) {
            for (; this.element.firstChild;) this.element.removeChild(this.element.firstChild);
            this.element.appendChild(e);
          } else this.element.innerHTML = "", null != e && console.warn("Format Error - Formatter has returned a type of object, the only valid formatter object return is an instance of Node, the formatter returned:", e);
          break;
        case "undefined":
          this.element.innerHTML = "";
          break;
        default:
          this.element.innerHTML = e;
      }
    }
    cellRendered() {
      this.dispatch("cell-rendered", this);
    }
    getElement(e) {
      return this.loaded || (this.loaded = !0, e || this.layoutElement()), this.element;
    }
    getValue() {
      return this.value;
    }
    getOldValue() {
      return this.oldValue;
    }
    setValue(e, t, i) {
      this.setValueProcessData(e, t, i) && (this.dispatch("cell-value-updated", this), this.cellRendered(), this.column.definition.cellEdited && this.column.definition.cellEdited.call(this.table, this.getComponent()), this.dispatchExternal("cellEdited", this.getComponent()), this.subscribedExternal("dataChanged") && this.dispatchExternal("dataChanged", this.table.rowManager.getData()));
    }
    setValueProcessData(e, t, i) {
      var s = !1;
      return (this.value !== e || i) && (s = !0, t && (e = this.chain("cell-value-changing", [this, e], null, e))), this.setValueActual(e), s && this.dispatch("cell-value-changed", this), s;
    }
    setValueActual(e) {
      this.oldValue = this.value, this.value = e, this.dispatch("cell-value-save-before", this), this.column.setFieldValue(this.row.data, e), this.dispatch("cell-value-save-after", this), this.loaded && this.layoutElement();
    }
    layoutElement() {
      this._generateContents(), this.dispatch("cell-layout", this);
    }
    setWidth() {
      this.width = this.column.width, this.element.style.width = this.column.widthStyled;
    }
    clearWidth() {
      this.width = "", this.element.style.width = "";
    }
    getWidth() {
      return this.width || this.element.offsetWidth;
    }
    setMinWidth() {
      this.minWidth = this.column.minWidth, this.element.style.minWidth = this.column.minWidthStyled;
    }
    setMaxWidth() {
      this.maxWidth = this.column.maxWidth, this.element.style.maxWidth = this.column.maxWidthStyled;
    }
    checkHeight() {
      this.row.reinitializeHeight();
    }
    clearHeight() {
      this.element.style.height = "", this.height = null, this.dispatch("cell-height", this, "");
    }
    setHeight() {
      this.height = this.row.height, this.element.style.height = this.row.heightStyled, this.dispatch("cell-height", this, this.row.heightStyled);
    }
    getHeight() {
      return this.height || this.element.offsetHeight;
    }
    show() {
      this.element.style.display = this.column.vertAlign ? "inline-flex" : "";
    }
    hide() {
      this.element.style.display = "none";
    }
    delete() {
      this.dispatch("cell-delete", this), !this.table.rowManager.redrawBlock && this.element.parentNode && this.element.parentNode.removeChild(this.element), this.element = !1, this.column.deleteCell(this), this.row.deleteCell(this), this.calcs = {};
    }
    getIndex() {
      return this.row.getCellIndex(this);
    }
    getComponent() {
      return this.component || (this.component = new o(this)), this.component;
    }
  }
  class r extends t {
    static defaultOptionList = s;
    constructor(e, t, i) {
      super(t.table), this.definition = e, this.parent = t, this.type = "column", this.columns = [], this.cells = [], this.isGroup = !1, this.isRowHeader = i, this.element = this.createElement(), this.contentElement = !1, this.titleHolderElement = !1, this.titleElement = !1, this.groupElement = this.createGroupElement(), this.hozAlign = "", this.vertAlign = "", this.field = "", this.fieldStructure = "", this.getFieldValue = "", this.setFieldValue = "", this.titleDownload = null, this.titleFormatterRendered = !1, this.mapDefinitions(), this.setField(this.definition.field), this.modules = {}, this.width = null, this.widthStyled = "", this.maxWidth = null, this.maxWidthStyled = "", this.maxInitialWidth = null, this.minWidth = null, this.minWidthStyled = "", this.widthFixed = !1, this.visible = !0, this.component = null, this.definition.columns ? (this.isGroup = !0, this.definition.columns.forEach((e, t) => {
        var i = new r(e, this);
        this.attachColumn(i);
      }), this.checkColumnVisibility()) : t.registerColumnField(this), this._initialize();
    }
    createElement() {
      var e = document.createElement("div");
      switch (e.classList.add("tabulator-col"), e.setAttribute("role", "columnheader"), e.setAttribute("aria-sort", "none"), this.isRowHeader && e.classList.add("tabulator-row-header"), this.table.options.columnHeaderVertAlign) {
        case "middle":
          e.style.justifyContent = "center";
          break;
        case "bottom":
          e.style.justifyContent = "flex-end";
      }
      return e;
    }
    createGroupElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-col-group-cols"), e;
    }
    mapDefinitions() {
      var e = this.table.options.columnDefaults;
      if (e) for (let t in e) void 0 === this.definition[t] && (this.definition[t] = e[t]);
      this.definition = this.table.columnManager.optionsList.generate(r.defaultOptionList, this.definition);
    }
    checkDefinition() {
      Object.keys(this.definition).forEach(e => {
        -1 === r.defaultOptionList.indexOf(e) && console.warn("Invalid column definition option in '" + (this.field || this.definition.title) + "' column:", e);
      });
    }
    setField(e) {
      this.field = e, this.fieldStructure = e ? this.table.options.nestedFieldSeparator ? e.split(this.table.options.nestedFieldSeparator) : [e] : [], this.getFieldValue = this.fieldStructure.length > 1 ? this._getNestedData : this._getFlatData, this.setFieldValue = this.fieldStructure.length > 1 ? this._setNestedData : this._setFlatData;
    }
    registerColumnPosition(e) {
      this.parent.registerColumnPosition(e);
    }
    registerColumnField(e) {
      this.parent.registerColumnField(e);
    }
    reRegisterPosition() {
      this.isGroup ? this.columns.forEach(function (e) {
        e.reRegisterPosition();
      }) : this.registerColumnPosition(this);
    }
    _initialize() {
      for (var e = this.definition; this.element.firstChild;) this.element.removeChild(this.element.firstChild);
      e.headerVertical && (this.element.classList.add("tabulator-col-vertical"), "flip" === e.headerVertical && this.element.classList.add("tabulator-col-vertical-flip")), this.contentElement = this._buildColumnHeaderContent(), this.element.appendChild(this.contentElement), this.isGroup ? this._buildGroupHeader() : this._buildColumnHeader(), this.dispatch("column-init", this);
    }
    _buildColumnHeader() {
      var e = this.definition;
      (this.dispatch("column-layout", this), void 0 !== e.visible && (e.visible ? this.show(!0) : this.hide(!0)), e.cssClass) && e.cssClass.split(" ").forEach(e => {
        this.element.classList.add(e);
      });
      e.field && this.element.setAttribute("tabulator-field", e.field), this.setMinWidth(parseInt(e.minWidth)), e.maxInitialWidth && (this.maxInitialWidth = parseInt(e.maxInitialWidth)), e.maxWidth && this.setMaxWidth(parseInt(e.maxWidth)), this.reinitializeWidth(), this.hozAlign = this.definition.hozAlign, this.vertAlign = this.definition.vertAlign, this.titleElement.style.textAlign = this.definition.headerHozAlign;
    }
    _buildColumnHeaderContent() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-col-content"), this.titleHolderElement = document.createElement("div"), this.titleHolderElement.classList.add("tabulator-col-title-holder"), e.appendChild(this.titleHolderElement), this.titleElement = this._buildColumnHeaderTitle(), this.titleHolderElement.appendChild(this.titleElement), e;
    }
    _buildColumnHeaderTitle() {
      var e = this.definition,
        t = document.createElement("div");
      if (t.classList.add("tabulator-col-title"), e.headerWordWrap && t.classList.add("tabulator-col-title-wrap"), e.editableTitle) {
        var i = document.createElement("input");
        i.classList.add("tabulator-title-editor"), i.addEventListener("click", e => {
          e.stopPropagation(), i.focus();
        }), i.addEventListener("mousedown", e => {
          e.stopPropagation();
        }), i.addEventListener("change", () => {
          e.title = i.value, this.dispatchExternal("columnTitleChanged", this.getComponent());
        }), t.appendChild(i), e.field ? this.langBind("columns|" + e.field, t => {
          i.value = t || e.title || "&nbsp;";
        }) : i.value = e.title || "&nbsp;";
      } else e.field ? this.langBind("columns|" + e.field, i => {
        this._formatColumnHeaderTitle(t, i || e.title || "&nbsp;");
      }) : this._formatColumnHeaderTitle(t, e.title || "&nbsp;");
      return t;
    }
    _formatColumnHeaderTitle(e, t) {
      var i = this.chain("column-format", [this, t, e], null, () => t);
      switch (typeof i) {
        case "object":
          i instanceof Node ? e.appendChild(i) : (e.innerHTML = "", console.warn("Format Error - Title formatter has returned a type of object, the only valid formatter object return is an instance of Node, the formatter returned:", i));
          break;
        case "undefined":
          e.innerHTML = "";
          break;
        default:
          e.innerHTML = i;
      }
    }
    _buildGroupHeader() {
      (this.element.classList.add("tabulator-col-group"), this.element.setAttribute("role", "columngroup"), this.element.setAttribute("aria-title", this.definition.title), this.definition.cssClass) && this.definition.cssClass.split(" ").forEach(e => {
        this.element.classList.add(e);
      });
      this.titleElement.style.textAlign = this.definition.headerHozAlign, this.element.appendChild(this.groupElement);
    }
    _getFlatData(e) {
      return e[this.field];
    }
    _getNestedData(e) {
      var t,
        i = e,
        s = this.fieldStructure,
        o = s.length;
      for (let e = 0; e < o && (t = i = i[s[e]], i); e++);
      return t;
    }
    _setFlatData(e, t) {
      this.field && (e[this.field] = t);
    }
    _setNestedData(e, t) {
      var i = e,
        s = this.fieldStructure,
        o = s.length;
      for (let e = 0; e < o; e++) if (e == o - 1) i[s[e]] = t;else {
        if (!i[s[e]]) {
          if (void 0 === t) break;
          i[s[e]] = {};
        }
        i = i[s[e]];
      }
    }
    attachColumn(e) {
      this.groupElement ? (this.columns.push(e), this.groupElement.appendChild(e.getElement()), e.columnRendered()) : console.warn("Column Warning - Column being attached to another column instead of column group");
    }
    verticalAlign(e, t) {
      var i = this.parent.isGroup ? this.parent.getGroupElement().clientHeight : t || this.parent.getHeadersElement().clientHeight;
      this.element.style.height = i + "px", this.dispatch("column-height", this, this.element.style.height), this.isGroup && (this.groupElement.style.minHeight = i - this.contentElement.offsetHeight + "px"), this.columns.forEach(function (t) {
        t.verticalAlign(e);
      });
    }
    clearVerticalAlign() {
      this.element.style.paddingTop = "", this.element.style.height = "", this.element.style.minHeight = "", this.groupElement.style.minHeight = "", this.columns.forEach(function (e) {
        e.clearVerticalAlign();
      }), this.dispatch("column-height", this, "");
    }
    getElement() {
      return this.element;
    }
    getGroupElement() {
      return this.groupElement;
    }
    getField() {
      return this.field;
    }
    getTitleDownload() {
      return this.titleDownload;
    }
    getFirstColumn() {
      return this.isGroup ? !!this.columns.length && this.columns[0].getFirstColumn() : this;
    }
    getLastColumn() {
      return this.isGroup ? !!this.columns.length && this.columns[this.columns.length - 1].getLastColumn() : this;
    }
    getColumns(e) {
      var t = [];
      return e ? this.columns.forEach(e => {
        t.push(e), t = t.concat(e.getColumns(!0));
      }) : t = this.columns, t;
    }
    getCells() {
      return this.cells;
    }
    getTopColumn() {
      return this.parent.isGroup ? this.parent.getTopColumn() : this;
    }
    getDefinition(e) {
      var t = [];
      return this.isGroup && e && (this.columns.forEach(function (e) {
        t.push(e.getDefinition(!0));
      }), this.definition.columns = t), this.definition;
    }
    checkColumnVisibility() {
      var e = !1;
      this.columns.forEach(function (t) {
        t.visible && (e = !0);
      }), e ? (this.show(), this.dispatchExternal("columnVisibilityChanged", this.getComponent(), !1)) : this.hide();
    }
    show(e, t) {
      this.visible || (this.visible = !0, this.element.style.display = "", this.parent.isGroup && this.parent.checkColumnVisibility(), this.cells.forEach(function (e) {
        e.show();
      }), this.isGroup || null !== this.width || this.reinitializeWidth(), this.table.columnManager.verticalAlignHeaders(), this.dispatch("column-show", this, t), e || this.dispatchExternal("columnVisibilityChanged", this.getComponent(), !0), this.parent.isGroup && this.parent.matchChildWidths(), this.silent || this.table.columnManager.rerenderColumns());
    }
    hide(e, t) {
      this.visible && (this.visible = !1, this.element.style.display = "none", this.table.columnManager.verticalAlignHeaders(), this.parent.isGroup && this.parent.checkColumnVisibility(), this.cells.forEach(function (e) {
        e.hide();
      }), this.dispatch("column-hide", this, t), e || this.dispatchExternal("columnVisibilityChanged", this.getComponent(), !1), this.parent.isGroup && this.parent.matchChildWidths(), this.silent || this.table.columnManager.rerenderColumns());
    }
    matchChildWidths() {
      var e = 0;
      this.contentElement && this.columns.length && (this.columns.forEach(function (t) {
        t.visible && (e += t.getWidth());
      }), this.contentElement.style.maxWidth = e - 1 + "px", this.table.initialized && (this.element.style.width = e + "px"), this.parent.isGroup && this.parent.matchChildWidths());
    }
    removeChild(e) {
      var t = this.columns.indexOf(e);
      t > -1 && this.columns.splice(t, 1), this.columns.length || this.delete();
    }
    setWidth(e) {
      this.widthFixed = !0, this.setWidthActual(e);
    }
    setWidthActual(e) {
      isNaN(e) && (e = Math.floor(this.table.element.clientWidth / 100 * parseInt(e))), e = Math.max(this.minWidth, e), this.maxWidth && (e = Math.min(this.maxWidth, e)), this.width = e, this.widthStyled = e ? e + "px" : "", this.element.style.width = this.widthStyled, this.isGroup || this.cells.forEach(function (e) {
        e.setWidth();
      }), this.parent.isGroup && this.parent.matchChildWidths(), this.dispatch("column-width", this), this.subscribedExternal("columnWidth") && this.dispatchExternal("columnWidth", this.getComponent());
    }
    checkCellHeights() {
      var e = [];
      this.cells.forEach(function (t) {
        t.row.heightInitialized && (null !== t.row.getElement().offsetParent ? (e.push(t.row), t.row.clearCellHeight()) : t.row.heightInitialized = !1);
      }), e.forEach(function (e) {
        e.calcHeight();
      }), e.forEach(function (e) {
        e.setCellHeight();
      });
    }
    getWidth() {
      var e = 0;
      return this.isGroup ? this.columns.forEach(function (t) {
        t.visible && (e += t.getWidth());
      }) : e = this.width, e;
    }
    getLeftOffset() {
      var e = this.element.offsetLeft;
      return this.parent.isGroup && (e += this.parent.getLeftOffset()), e;
    }
    getHeight() {
      return Math.ceil(this.element.getBoundingClientRect().height);
    }
    setMinWidth(e) {
      this.maxWidth && e > this.maxWidth && (e = this.maxWidth, console.warn("the minWidth (" + e + "px) for column '" + this.field + "' cannot be bigger that its maxWidth (" + this.maxWidthStyled + ")")), this.minWidth = e, this.minWidthStyled = e ? e + "px" : "", this.element.style.minWidth = this.minWidthStyled, this.cells.forEach(function (e) {
        e.setMinWidth();
      });
    }
    setMaxWidth(e) {
      this.minWidth && e < this.minWidth && (e = this.minWidth, console.warn("the maxWidth (" + e + "px) for column '" + this.field + "' cannot be smaller that its minWidth (" + this.minWidthStyled + ")")), this.maxWidth = e, this.maxWidthStyled = e ? e + "px" : "", this.element.style.maxWidth = this.maxWidthStyled, this.cells.forEach(function (e) {
        e.setMaxWidth();
      });
    }
    delete() {
      return new Promise((e, t) => {
        this.isGroup && this.columns.forEach(function (e) {
          e.delete();
        }), this.dispatch("column-delete", this);
        var i = this.cells.length;
        for (let e = 0; e < i; e++) this.cells[0].delete();
        this.element.parentNode && this.element.parentNode.removeChild(this.element), this.element = !1, this.contentElement = !1, this.titleElement = !1, this.groupElement = !1, this.parent.isGroup && this.parent.removeChild(this), this.table.columnManager.deregisterColumn(this), this.table.columnManager.rerenderColumns(!0), this.dispatch("column-deleted", this), e();
      });
    }
    columnRendered() {
      this.titleFormatterRendered && this.titleFormatterRendered(), this.dispatch("column-rendered", this);
    }
    generateCell(e) {
      var t = new n(this, e);
      return this.cells.push(t), t;
    }
    nextColumn() {
      var e = this.table.columnManager.findColumnIndex(this);
      return e > -1 && this._nextVisibleColumn(e + 1);
    }
    _nextVisibleColumn(e) {
      var t = this.table.columnManager.getColumnByIndex(e);
      return !t || t.visible ? t : this._nextVisibleColumn(e + 1);
    }
    prevColumn() {
      var e = this.table.columnManager.findColumnIndex(this);
      return e > -1 && this._prevVisibleColumn(e - 1);
    }
    _prevVisibleColumn(e) {
      var t = this.table.columnManager.getColumnByIndex(e);
      return !t || t.visible ? t : this._prevVisibleColumn(e - 1);
    }
    reinitializeWidth(e) {
      this.widthFixed = !1, void 0 === this.definition.width || e || this.setWidth(this.definition.width), this.dispatch("column-width-fit-before", this), this.fitToData(e), this.dispatch("column-width-fit-after", this);
    }
    fitToData(e) {
      if (!this.isGroup) {
        this.widthFixed || (this.element.style.width = "", this.cells.forEach(e => {
          e.clearWidth();
        }));
        var t = this.element.offsetWidth;
        if ((!this.width || !this.widthFixed) && (this.cells.forEach(e => {
          var i = e.getWidth();
          i > t && (t = i);
        }), t)) {
          var i = t + 1;
          e ? this.setWidth(i) : (this.maxInitialWidth && !e && (i = Math.min(i, this.maxInitialWidth)), this.setWidthActual(i));
        }
      }
    }
    updateDefinition(e) {
      var t;
      return this.isGroup || this.parent.isGroup ? (console.error("Column Update Error - The updateDefinition function is only available on ungrouped columns"), Promise.reject("Column Update Error - The updateDefinition function is only available on columns, not column groups")) : (t = Object.assign({}, this.getDefinition()), t = Object.assign(t, e), this.table.columnManager.addColumn(t, !1, this).then(e => (t.field == this.field && (this.field = !1), this.delete().then(() => e.getComponent()))));
    }
    deleteCell(e) {
      var t = this.cells.indexOf(e);
      t > -1 && this.cells.splice(t, 1);
    }
    getComponent() {
      return this.component || (this.component = new i(this)), this.component;
    }
    getPosition() {
      return this.table.columnManager.getVisibleColumnsByIndex().indexOf(this) + 1;
    }
    getParentComponent() {
      return this.parent instanceof r && this.parent.getComponent();
    }
  }
  class a {
    static elVisible(e) {
      return !(e.offsetWidth <= 0 && e.offsetHeight <= 0);
    }
    static elOffset(e) {
      var t = e.getBoundingClientRect();
      return {
        top: t.top + window.pageYOffset - document.documentElement.clientTop,
        left: t.left + window.pageXOffset - document.documentElement.clientLeft
      };
    }
    static retrieveNestedData(e, t, i) {
      var s,
        o = e ? t.split(e) : [t],
        n = o.length;
      for (let e = 0; e < n && (s = i = i[o[e]], i); e++);
      return s;
    }
    static deepClone(e, t, i = []) {
      var s = {}.__proto__,
        o = [].__proto__;
      for (var n in t || (t = Object.assign(Array.isArray(e) ? [] : {}, e)), e) {
        let r,
          a,
          l = e[n];
        null == l || "object" != typeof l || l.__proto__ !== s && l.__proto__ !== o || (r = i.findIndex(e => e.subject === l), r > -1 ? t[n] = i[r].copy : (a = Object.assign(Array.isArray(l) ? [] : {}, l), i.unshift({
          subject: l,
          copy: a
        }), t[n] = this.deepClone(l, a, i)));
      }
      return t;
    }
  }
  class l {
    constructor(e, t, i = {}) {
      this.table = e, this.msgType = t, this.registeredDefaults = Object.assign({}, i);
    }
    register(e, t) {
      this.registeredDefaults[e] = t;
    }
    generate(e, t = {}) {
      var i = Object.assign({}, this.registeredDefaults),
        s = this.table.options.debugInvalidOptions || !0 === t.debugInvalidOptions;
      Object.assign(i, e);
      for (let e in t) i.hasOwnProperty(e) || (s && console.warn("Invalid " + this.msgType + " option:", e), i[e] = t.key);
      for (let e in i) e in t ? i[e] = t[e] : Array.isArray(i[e]) ? i[e] = Object.assign([], i[e]) : "object" == typeof i[e] && null !== i[e] ? i[e] = Object.assign({}, i[e]) : void 0 === i[e] && delete i[e];
      return i;
    }
  }
  class h extends t {
    constructor(e) {
      super(e), this.elementVertical = e.rowManager.element, this.elementHorizontal = e.columnManager.element, this.tableElement = e.rowManager.tableElement, this.verticalFillMode = "fit";
    }
    initialize() {}
    clearRows() {}
    clearColumns() {}
    reinitializeColumnWidths(e) {}
    renderRows() {}
    renderColumns() {}
    rerenderRows(e) {
      e && e();
    }
    rerenderColumns(e, t) {}
    renderRowCells(e) {}
    rerenderRowCells(e, t) {}
    scrollColumns(e, t) {}
    scrollRows(e, t) {}
    resize() {}
    scrollToRow(e) {}
    scrollToRowNearestTop(e) {}
    visibleRows(e) {
      return [];
    }
    rows() {
      return this.table.rowManager.getDisplayRows();
    }
    styleRow(e, t) {
      var i = e.getElement();
      t % 2 ? (i.classList.add("tabulator-row-even"), i.classList.remove("tabulator-row-odd")) : (i.classList.add("tabulator-row-odd"), i.classList.remove("tabulator-row-even"));
    }
    clear() {
      this.clearRows(), this.clearColumns();
    }
    render() {
      this.renderRows(), this.renderColumns();
    }
    rerender(e) {
      this.rerenderRows(), this.rerenderColumns();
    }
    scrollToRowPosition(e, t, i) {
      var s = this.rows().indexOf(e),
        o = e.getElement(),
        n = 0;
      return new Promise((r, l) => {
        if (s > -1) {
          if (void 0 === i && (i = this.table.options.scrollToRowIfVisible), !i && a.elVisible(o) && (n = a.elOffset(o).top - a.elOffset(this.elementVertical).top) > 0 && n < this.elementVertical.clientHeight - o.offsetHeight) return r(), !1;
          switch (void 0 === t && (t = this.table.options.scrollToRowPosition), "nearest" === t && (t = this.scrollToRowNearestTop(e) ? "top" : "bottom"), this.scrollToRow(e), t) {
            case "middle":
            case "center":
              this.elementVertical.scrollHeight - this.elementVertical.scrollTop == this.elementVertical.clientHeight ? this.elementVertical.scrollTop = this.elementVertical.scrollTop + (o.offsetTop - this.elementVertical.scrollTop) - (this.elementVertical.scrollHeight - o.offsetTop) / 2 : this.elementVertical.scrollTop = this.elementVertical.scrollTop - this.elementVertical.clientHeight / 2;
              break;
            case "bottom":
              this.elementVertical.scrollHeight - this.elementVertical.scrollTop == this.elementVertical.clientHeight ? this.elementVertical.scrollTop = this.elementVertical.scrollTop - (this.elementVertical.scrollHeight - o.offsetTop) + o.offsetHeight : this.elementVertical.scrollTop = this.elementVertical.scrollTop - this.elementVertical.clientHeight + o.offsetHeight;
              break;
            case "top":
              this.elementVertical.scrollTop = o.offsetTop;
          }
          r();
        } else console.warn("Scroll Error - Row not visible"), l("Scroll Error - Row not visible");
      });
    }
  }
  class d extends h {
    constructor(e) {
      super(e);
    }
    renderRowCells(e, t) {
      const i = document.createDocumentFragment();
      e.cells.forEach(e => {
        i.appendChild(e.getElement());
      }), e.element.appendChild(i), t || e.cells.forEach(e => {
        e.cellRendered();
      });
    }
    reinitializeColumnWidths(e) {
      e.forEach(function (e) {
        e.reinitializeWidth();
      });
    }
  }
  class c extends h {
    constructor(e) {
      super(e), this.leftCol = 0, this.rightCol = 0, this.scrollLeft = 0, this.vDomScrollPosLeft = 0, this.vDomScrollPosRight = 0, this.vDomPadLeft = 0, this.vDomPadRight = 0, this.fitDataColAvg = 0, this.windowBuffer = 200, this.visibleRows = null, this.initialized = !1, this.isFitData = !1, this.columns = [];
    }
    initialize() {
      this.compatibilityCheck(), this.layoutCheck(), this.vertScrollListen();
    }
    compatibilityCheck() {
      "fitDataTable" == this.options("layout") && console.warn("Horizontal Virtual DOM is not compatible with fitDataTable layout mode"), this.options("responsiveLayout") && console.warn("Horizontal Virtual DOM is not compatible with responsive columns"), this.options("rtl") && console.warn("Horizontal Virtual DOM is not currently compatible with RTL text direction");
    }
    layoutCheck() {
      this.isFitData = this.options("layout").startsWith("fitData");
    }
    vertScrollListen() {
      this.subscribe("scroll-vertical", this.clearVisRowCache.bind(this)), this.subscribe("data-refreshed", this.clearVisRowCache.bind(this));
    }
    clearVisRowCache() {
      this.visibleRows = null;
    }
    renderColumns(e, t) {
      this.dataChange();
    }
    scrollColumns(e, t) {
      this.scrollLeft != e && (this.scrollLeft = e, this.scroll(e - (this.vDomScrollPosLeft + this.windowBuffer)));
    }
    calcWindowBuffer() {
      var e = this.elementVertical.clientWidth;
      this.table.columnManager.columnsByIndex.forEach(t => {
        if (t.visible) {
          var i = t.getWidth();
          i > e && (e = i);
        }
      }), this.windowBuffer = 2 * e;
    }
    rerenderColumns(e, t) {
      var i = {
          cols: this.columns,
          leftCol: this.leftCol,
          rightCol: this.rightCol
        },
        s = 0;
      e && !this.initialized || (this.clear(), this.calcWindowBuffer(), this.scrollLeft = this.elementVertical.scrollLeft, this.vDomScrollPosLeft = this.scrollLeft - this.windowBuffer, this.vDomScrollPosRight = this.scrollLeft + this.elementVertical.clientWidth + this.windowBuffer, this.table.columnManager.columnsByIndex.forEach(e => {
        var t,
          i = {};
        e.visible && (e.modules.frozen || (t = e.getWidth(), i.leftPos = s, i.rightPos = s + t, i.width = t, this.isFitData && (i.fitDataCheck = !e.modules.vdomHoz || e.modules.vdomHoz.fitDataCheck), s + t > this.vDomScrollPosLeft && s < this.vDomScrollPosRight ? (-1 == this.leftCol && (this.leftCol = this.columns.length, this.vDomPadLeft = s), this.rightCol = this.columns.length) : -1 !== this.leftCol && (this.vDomPadRight += t), this.columns.push(e), e.modules.vdomHoz = i, s += t));
      }), this.tableElement.style.paddingLeft = this.vDomPadLeft + "px", this.tableElement.style.paddingRight = this.vDomPadRight + "px", this.initialized = !0, t || e && !this.reinitChanged(i) || this.reinitializeRows(), this.elementVertical.scrollLeft = this.scrollLeft);
    }
    renderRowCells(e) {
      if (this.initialized) this.initializeRow(e);else {
        const t = document.createDocumentFragment();
        e.cells.forEach(e => {
          t.appendChild(e.getElement());
        }), e.element.appendChild(t), e.cells.forEach(e => {
          e.cellRendered();
        });
      }
    }
    rerenderRowCells(e, t) {
      this.reinitializeRow(e, t);
    }
    reinitializeColumnWidths(e) {
      for (let e = this.leftCol; e <= this.rightCol; e++) {
        let t = this.columns[e];
        t && t.reinitializeWidth();
      }
    }
    deinitialize() {
      this.initialized = !1;
    }
    clear() {
      this.columns = [], this.leftCol = -1, this.rightCol = 0, this.vDomScrollPosLeft = 0, this.vDomScrollPosRight = 0, this.vDomPadLeft = 0, this.vDomPadRight = 0;
    }
    dataChange() {
      var e,
        t,
        i = !1;
      if (this.isFitData) {
        if (this.table.columnManager.columnsByIndex.forEach(e => {
          !e.definition.width && e.visible && (i = !0);
        }), i && this.table.rowManager.getDisplayRows().length && (this.vDomScrollPosRight = this.scrollLeft + this.elementVertical.clientWidth + this.windowBuffer, e = this.chain("rows-sample", [1], [], () => this.table.rowManager.getDisplayRows())[0])) {
          t = e.getElement(), e.generateCells(), this.tableElement.appendChild(t);
          for (let i = 0; i < e.cells.length; i++) {
            let s = e.cells[i];
            t.appendChild(s.getElement()), s.column.reinitializeWidth();
          }
          t.parentNode.removeChild(t), this.rerenderColumns(!1, !0);
        }
      } else "fitColumns" === this.options("layout") && (this.layoutRefresh(), this.rerenderColumns(!1, !0));
    }
    reinitChanged(e) {
      var t = !0;
      return e.cols.length !== this.columns.length || e.leftCol !== this.leftCol || e.rightCol !== this.rightCol || (e.cols.forEach((e, i) => {
        e !== this.columns[i] && (t = !1);
      }), !t);
    }
    reinitializeRows() {
      var e = this.getVisibleRows(),
        t = this.table.rowManager.getRows().filter(t => !e.includes(t));
      e.forEach(e => {
        this.reinitializeRow(e, !0);
      }), t.forEach(e => {
        e.deinitialize();
      });
    }
    getVisibleRows() {
      return this.visibleRows || (this.visibleRows = this.table.rowManager.getVisibleRows()), this.visibleRows;
    }
    scroll(e) {
      this.vDomScrollPosLeft += e, this.vDomScrollPosRight += e, Math.abs(e) > this.windowBuffer / 2 ? this.rerenderColumns() : e > 0 ? (this.addColRight(), this.removeColLeft()) : (this.addColLeft(), this.removeColRight());
    }
    colPositionAdjust(e, t, i) {
      for (let s = e; s < t; s++) {
        let e = this.columns[s];
        e.modules.vdomHoz.leftPos += i, e.modules.vdomHoz.rightPos += i;
      }
    }
    addColRight() {
      for (var e = !1, t = !0; t;) {
        let i = this.columns[this.rightCol + 1];
        i && i.modules.vdomHoz.leftPos <= this.vDomScrollPosRight ? (e = !0, this.getVisibleRows().forEach(e => {
          if ("group" !== e.type) {
            var t = e.getCell(i);
            e.getElement().insertBefore(t.getElement(), e.getCell(this.columns[this.rightCol]).getElement().nextSibling), t.cellRendered();
          }
        }), this.fitDataColActualWidthCheck(i), this.rightCol++, this.getVisibleRows().forEach(e => {
          "group" !== e.type && (e.modules.vdomHoz.rightCol = this.rightCol);
        }), this.rightCol >= this.columns.length - 1 ? this.vDomPadRight = 0 : this.vDomPadRight -= i.getWidth()) : t = !1;
      }
      e && (this.tableElement.style.paddingRight = this.vDomPadRight + "px");
    }
    addColLeft() {
      for (var e = !1, t = !0; t;) {
        let i = this.columns[this.leftCol - 1];
        if (i) {
          if (i.modules.vdomHoz.rightPos >= this.vDomScrollPosLeft) {
            e = !0, this.getVisibleRows().forEach(e => {
              if ("group" !== e.type) {
                var t = e.getCell(i);
                e.getElement().insertBefore(t.getElement(), e.getCell(this.columns[this.leftCol]).getElement()), t.cellRendered();
              }
            }), this.leftCol--, this.getVisibleRows().forEach(e => {
              "group" !== e.type && (e.modules.vdomHoz.leftCol = this.leftCol);
            }), this.leftCol <= 0 ? this.vDomPadLeft = 0 : this.vDomPadLeft -= i.getWidth();
            let t = this.fitDataColActualWidthCheck(i);
            t && (this.scrollLeft = this.elementVertical.scrollLeft = this.elementVertical.scrollLeft + t, this.vDomPadRight -= t);
          } else t = !1;
        } else t = !1;
      }
      e && (this.tableElement.style.paddingLeft = this.vDomPadLeft + "px");
    }
    removeColRight() {
      for (var e = !1, t = !0; t;) {
        let i = this.columns[this.rightCol];
        i && i.modules.vdomHoz.leftPos > this.vDomScrollPosRight ? (e = !0, this.getVisibleRows().forEach(e => {
          if ("group" !== e.type) {
            var t = e.getCell(i);
            try {
              e.getElement().removeChild(t.getElement());
            } catch (e) {
              console.warn("Could not removeColRight", e.message);
            }
          }
        }), this.vDomPadRight += i.getWidth(), this.rightCol--, this.getVisibleRows().forEach(e => {
          "group" !== e.type && (e.modules.vdomHoz.rightCol = this.rightCol);
        })) : t = !1;
      }
      e && (this.tableElement.style.paddingRight = this.vDomPadRight + "px");
    }
    removeColLeft() {
      for (var e = !1, t = !0; t;) {
        let i = this.columns[this.leftCol];
        i && i.modules.vdomHoz.rightPos < this.vDomScrollPosLeft ? (e = !0, this.getVisibleRows().forEach(e => {
          if ("group" !== e.type) {
            var t = e.getCell(i);
            try {
              e.getElement().removeChild(t.getElement());
            } catch (e) {
              console.warn("Could not removeColLeft", e.message);
            }
          }
        }), this.vDomPadLeft += i.getWidth(), this.leftCol++, this.getVisibleRows().forEach(e => {
          "group" !== e.type && (e.modules.vdomHoz.leftCol = this.leftCol);
        })) : t = !1;
      }
      e && (this.tableElement.style.paddingLeft = this.vDomPadLeft + "px");
    }
    fitDataColActualWidthCheck(e) {
      var t, i;
      return e.modules.vdomHoz.fitDataCheck && (e.reinitializeWidth(), (i = (t = e.getWidth()) - e.modules.vdomHoz.width) && (e.modules.vdomHoz.rightPos += i, e.modules.vdomHoz.width = t, this.colPositionAdjust(this.columns.indexOf(e) + 1, this.columns.length, i)), e.modules.vdomHoz.fitDataCheck = !1), i;
    }
    initializeRow(e) {
      if ("group" !== e.type) {
        e.modules.vdomHoz = {
          leftCol: this.leftCol,
          rightCol: this.rightCol
        }, this.table.modules.frozenColumns && this.table.modules.frozenColumns.leftColumns.forEach(t => {
          this.appendCell(e, t);
        });
        for (let t = this.leftCol; t <= this.rightCol; t++) this.appendCell(e, this.columns[t]);
        this.table.modules.frozenColumns && this.table.modules.frozenColumns.rightColumns.forEach(t => {
          this.appendCell(e, t);
        });
      }
    }
    appendCell(e, t) {
      if (t && t.visible) {
        let i = e.getCell(t);
        e.getElement().appendChild(i.getElement()), i.cellRendered();
      }
    }
    reinitializeRow(e, t) {
      if ("group" !== e.type && (t || !e.modules.vdomHoz || e.modules.vdomHoz.leftCol !== this.leftCol || e.modules.vdomHoz.rightCol !== this.rightCol)) {
        for (var i = e.getElement(); i.firstChild;) i.removeChild(i.firstChild);
        this.initializeRow(e);
      }
    }
  }
  class u extends t {
    constructor(e) {
      super(e), this.blockHozScrollEvent = !1, this.headersElement = null, this.contentsElement = null, this.rowHeader = null, this.element = null, this.columns = [], this.columnsByIndex = [], this.columnsByField = {}, this.scrollLeft = 0, this.optionsList = new l(this.table, "column definition", s), this.redrawBlock = !1, this.redrawBlockUpdate = null, this.renderer = null;
    }
    initialize() {
      this.initializeRenderer(), this.headersElement = this.createHeadersElement(), this.contentsElement = this.createHeaderContentsElement(), this.element = this.createHeaderElement(), this.contentsElement.insertBefore(this.headersElement, this.contentsElement.firstChild), this.element.insertBefore(this.contentsElement, this.element.firstChild), this.initializeScrollWheelWatcher(), this.subscribe("scroll-horizontal", this.scrollHorizontal.bind(this)), this.subscribe("scrollbar-vertical", this.padVerticalScrollbar.bind(this));
    }
    padVerticalScrollbar(e) {
      this.table.rtl ? this.headersElement.style.marginLeft = e + "px" : this.headersElement.style.marginRight = e + "px";
    }
    initializeRenderer() {
      var e,
        t = {
          virtual: c,
          basic: d
        };
      (e = "string" == typeof this.table.options.renderHorizontal ? t[this.table.options.renderHorizontal] : this.table.options.renderHorizontal) ? (this.renderer = new e(this.table, this.element, this.tableElement), this.renderer.initialize()) : console.error("Unable to find matching renderer:", this.table.options.renderHorizontal);
    }
    createHeadersElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-headers"), e.setAttribute("role", "row"), e;
    }
    createHeaderContentsElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-header-contents"), e;
    }
    createHeaderElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-header"), e.setAttribute("role", "rowgroup"), this.table.options.headerVisible || e.classList.add("tabulator-header-hidden"), e;
    }
    getElement() {
      return this.element;
    }
    getContentsElement() {
      return this.contentsElement;
    }
    getHeadersElement() {
      return this.headersElement;
    }
    scrollHorizontal(e) {
      this.contentsElement.scrollLeft = e, this.scrollLeft = e, this.renderer.scrollColumns(e);
    }
    initializeScrollWheelWatcher() {
      this.contentsElement.addEventListener("wheel", e => {
        var t;
        e.deltaX && (t = this.contentsElement.scrollLeft + e.deltaX, this.table.rowManager.scrollHorizontal(t), this.table.columnManager.scrollHorizontal(t));
      });
    }
    generateColumnsFromRowData(e) {
      var t = [],
        i = {},
        s = "full" === this.table.options.autoColumns ? e : [e[0]],
        o = this.table.options.autoColumnsDefinitions;
      if (e && e.length) {
        if (s.forEach(e => {
          Object.keys(e).forEach((s, o) => {
            let n,
              r = e[s];
            i[s] ? !0 !== i[s] && void 0 !== r && (i[s].sorter = this.calculateSorterFromValue(r), i[s] = !0) : (n = {
              field: s,
              title: s,
              sorter: this.calculateSorterFromValue(r)
            }, t.splice(o, 0, n), i[s] = void 0 !== r || n);
          });
        }), o) switch (typeof o) {
          case "function":
            this.table.options.columns = o.call(this.table, t);
            break;
          case "object":
            Array.isArray(o) ? t.forEach(e => {
              var t = o.find(t => t.field === e.field);
              t && Object.assign(e, t);
            }) : t.forEach(e => {
              o[e.field] && Object.assign(e, o[e.field]);
            }), this.table.options.columns = t;
        } else this.table.options.columns = t;
        this.setColumns(this.table.options.columns);
      }
    }
    calculateSorterFromValue(e) {
      var t;
      switch (typeof e) {
        case "undefined":
          t = "string";
          break;
        case "boolean":
          t = "boolean";
          break;
        case "number":
          t = "number";
          break;
        case "object":
          t = Array.isArray(e) ? "array" : "string";
          break;
        default:
          t = isNaN(Number(e)) || "" === e ? e.match(/((^[0-9]+[a-z]+)|(^[a-z]+[0-9]+))+$/i) ? "alphanum" : "string" : "number";
      }
      return t;
    }
    setColumns(e, t) {
      for (; this.headersElement.firstChild;) this.headersElement.removeChild(this.headersElement.firstChild);
      this.columns = [], this.columnsByIndex = [], this.columnsByField = {}, this.dispatch("columns-loading"), this.dispatchExternal("columnsLoading"), this.table.options.rowHeader && (this.rowHeader = new r(!0 === this.table.options.rowHeader ? {} : this.table.options.rowHeader, this, !0), this.columns.push(this.rowHeader), this.headersElement.appendChild(this.rowHeader.getElement()), this.rowHeader.columnRendered()), e.forEach((e, t) => {
        this._addColumn(e);
      }), this._reIndexColumns(), this.dispatch("columns-loaded"), this.subscribedExternal("columnsLoaded") && this.dispatchExternal("columnsLoaded", this.getComponents()), this.rerenderColumns(!1, !0), this.redraw(!0);
    }
    _addColumn(e, t, i) {
      var s = new r(e, this),
        o = s.getElement(),
        n = i ? this.findColumnIndex(i) : i;
      if (!t || !this.rowHeader || i && i !== this.rowHeader || (t = !1, i = this.rowHeader, n = 0), i && n > -1) {
        var a = i.getTopColumn(),
          l = this.columns.indexOf(a),
          h = a.getElement();
        t ? (this.columns.splice(l, 0, s), h.parentNode.insertBefore(o, h)) : (this.columns.splice(l + 1, 0, s), h.parentNode.insertBefore(o, h.nextSibling));
      } else t ? (this.columns.unshift(s), this.headersElement.insertBefore(s.getElement(), this.headersElement.firstChild)) : (this.columns.push(s), this.headersElement.appendChild(s.getElement()));
      return s.columnRendered(), s;
    }
    registerColumnField(e) {
      e.definition.field && (this.columnsByField[e.definition.field] = e);
    }
    registerColumnPosition(e) {
      this.columnsByIndex.push(e);
    }
    _reIndexColumns() {
      this.columnsByIndex = [], this.columns.forEach(function (e) {
        e.reRegisterPosition();
      });
    }
    verticalAlignHeaders() {
      var e = 0;
      this.redrawBlock || (this.headersElement.style.height = "", this.columns.forEach(e => {
        e.clearVerticalAlign();
      }), this.columns.forEach(t => {
        var i = t.getHeight();
        i > e && (e = i);
      }), this.headersElement.style.height = e + "px", this.columns.forEach(t => {
        t.verticalAlign(this.table.options.columnHeaderVertAlign, e);
      }), this.table.rowManager.adjustTableSize());
    }
    findColumn(e) {
      var t;
      if ("object" != typeof e) return this.columnsByField[e] || !1;
      if (e instanceof r) return e;
      if (e instanceof i) return e._getSelf() || !1;
      if ("undefined" != typeof HTMLElement && e instanceof HTMLElement) {
        return t = [], this.columns.forEach(e => {
          t.push(e), t = t.concat(e.getColumns(!0));
        }), t.find(t => t.element === e) || !1;
      }
      return !1;
    }
    getColumnByField(e) {
      return this.columnsByField[e];
    }
    getColumnsByFieldRoot(e) {
      var t = [];
      return Object.keys(this.columnsByField).forEach(i => {
        (this.table.options.nestedFieldSeparator ? i.split(this.table.options.nestedFieldSeparator)[0] : i) === e && t.push(this.columnsByField[i]);
      }), t;
    }
    getColumnByIndex(e) {
      return this.columnsByIndex[e];
    }
    getFirstVisibleColumn() {
      var e = this.columnsByIndex.findIndex(e => e.visible);
      return e > -1 && this.columnsByIndex[e];
    }
    getVisibleColumnsByIndex() {
      return this.columnsByIndex.filter(e => e.visible);
    }
    getColumns() {
      return this.columns;
    }
    findColumnIndex(e) {
      return this.columnsByIndex.findIndex(t => e === t);
    }
    getRealColumns() {
      return this.columnsByIndex;
    }
    traverse(e) {
      this.columnsByIndex.forEach((t, i) => {
        e(t, i);
      });
    }
    getDefinitions(e) {
      var t = [];
      return this.columnsByIndex.forEach(i => {
        (!e || e && i.visible) && t.push(i.getDefinition());
      }), t;
    }
    getDefinitionTree() {
      var e = [];
      return this.columns.forEach(t => {
        e.push(t.getDefinition(!0));
      }), e;
    }
    getComponents(e) {
      var t = [];
      return (e ? this.columns : this.columnsByIndex).forEach(e => {
        t.push(e.getComponent());
      }), t;
    }
    getWidth() {
      var e = 0;
      return this.columnsByIndex.forEach(t => {
        t.visible && (e += t.getWidth());
      }), e;
    }
    moveColumn(e, t, i) {
      t.element.parentNode.insertBefore(e.element, t.element), i && t.element.parentNode.insertBefore(t.element, e.element), this.moveColumnActual(e, t, i), this.verticalAlignHeaders(), this.table.rowManager.reinitialize();
    }
    moveColumnActual(e, t, i) {
      e.parent.isGroup ? this._moveColumnInArray(e.parent.columns, e, t, i) : this._moveColumnInArray(this.columns, e, t, i), this._moveColumnInArray(this.columnsByIndex, e, t, i, !0), this.rerenderColumns(!0), this.dispatch("column-moved", e, t, i), this.subscribedExternal("columnMoved") && this.dispatchExternal("columnMoved", e.getComponent(), this.table.columnManager.getComponents());
    }
    _moveColumnInArray(e, t, i, s, o) {
      var n,
        r = e.indexOf(t);
      r > -1 && (e.splice(r, 1), (n = e.indexOf(i)) > -1 ? s && (n += 1) : n = r, e.splice(n, 0, t), o && (this.chain("column-moving-rows", [t, i, s], null, []) || []).concat(this.table.rowManager.rows).forEach(function (e) {
        if (e.cells.length) {
          var t = e.cells.splice(r, 1)[0];
          e.cells.splice(n, 0, t);
        }
      }));
    }
    scrollToColumn(e, t, i) {
      var s = 0,
        o = e.getLeftOffset(),
        n = 0,
        r = e.getElement();
      return new Promise((a, l) => {
        if (void 0 === t && (t = this.table.options.scrollToColumnPosition), void 0 === i && (i = this.table.options.scrollToColumnIfVisible), e.visible) {
          switch (t) {
            case "middle":
            case "center":
              n = -this.element.clientWidth / 2;
              break;
            case "right":
              n = r.clientWidth - this.headersElement.clientWidth;
          }
          if (!i && o > 0 && o + r.offsetWidth < this.element.clientWidth) return !1;
          s = o + n, s = Math.max(Math.min(s, this.table.rowManager.element.scrollWidth - this.table.rowManager.element.clientWidth), 0), this.table.rowManager.scrollHorizontal(s), this.scrollHorizontal(s), a();
        } else console.warn("Scroll Error - Column not visible"), l("Scroll Error - Column not visible");
      });
    }
    generateCells(e) {
      var t = [];
      return this.columnsByIndex.forEach(i => {
        t.push(i.generateCell(e));
      }), t;
    }
    getFlexBaseWidth() {
      var e = this.table.element.clientWidth,
        t = 0;
      return this.table.rowManager.element.scrollHeight > this.table.rowManager.element.clientHeight && (e -= this.table.rowManager.element.offsetWidth - this.table.rowManager.element.clientWidth), this.columnsByIndex.forEach(function (i) {
        var s, o, n;
        i.visible && (s = i.definition.width || 0, o = parseInt(i.minWidth), n = "string" == typeof s ? s.indexOf("%") > -1 ? e / 100 * parseInt(s) : parseInt(s) : s, t += n > o ? n : o);
      }), t;
    }
    addColumn(e, t, i) {
      return new Promise((s, o) => {
        var n = this._addColumn(e, t, i);
        this._reIndexColumns(), this.dispatch("column-add", e, t, i), "fitColumns" != this.layoutMode() && n.reinitializeWidth(), this.redraw(!0), this.table.rowManager.reinitialize(), this.rerenderColumns(), s(n);
      });
    }
    deregisterColumn(e) {
      var t,
        i = e.getField();
      i && delete this.columnsByField[i], (t = this.columnsByIndex.indexOf(e)) > -1 && this.columnsByIndex.splice(t, 1), (t = this.columns.indexOf(e)) > -1 && this.columns.splice(t, 1), this.verticalAlignHeaders(), this.redraw();
    }
    rerenderColumns(e, t) {
      this.redrawBlock ? (!1 === e || !0 === e && null === this.redrawBlockUpdate) && (this.redrawBlockUpdate = e) : this.renderer.rerenderColumns(e, t);
    }
    blockRedraw() {
      this.redrawBlock = !0, this.redrawBlockUpdate = null;
    }
    restoreRedraw() {
      this.redrawBlock = !1, this.verticalAlignHeaders(), this.renderer.rerenderColumns(this.redrawBlockUpdate);
    }
    redraw(e) {
      a.elVisible(this.element) && this.verticalAlignHeaders(), e && (this.table.rowManager.resetScroll(), this.table.rowManager.reinitialize()), this.confirm("table-redrawing", e) || this.layoutRefresh(e), this.dispatch("table-redraw", e), this.table.footerManager.redraw();
    }
  }
  class m {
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
    getIndex() {
      return this._row.getData("data")[this._row.table.options.index];
    }
    getPosition() {
      return this._row.getPosition();
    }
    watchPosition(e) {
      return this._row.watchPosition(e);
    }
    delete() {
      return this._row.delete();
    }
    scrollTo(e, t) {
      return this._row.table.rowManager.scrollToRow(this._row, e, t);
    }
    move(e, t) {
      this._row.moveToRow(e, t);
    }
    update(e) {
      return this._row.updateData(e);
    }
    normalizeHeight() {
      this._row.normalizeHeight(!0);
    }
    _getSelf() {
      return this._row;
    }
    reformat() {
      return this._row.reinitialize();
    }
    getTable() {
      return this._row.table;
    }
    getNextRow() {
      var e = this._row.nextRow();
      return e ? e.getComponent() : e;
    }
    getPrevRow() {
      var e = this._row.prevRow();
      return e ? e.getComponent() : e;
    }
  }
  class p extends t {
    static rowTemplate = p.createRowTemplate();
    constructor(e, t, i = "row") {
      super(t.table), this.parent = t, this.data = {}, this.type = i, this.element = !1, this.modules = {}, this.cells = [], this.height = 0, this.heightStyled = "", this.manualHeight = !1, this.outerHeight = 0, this.initialized = !1, this.heightInitialized = !1, this.position = 0, this.positionWatchers = [], this.component = null, this.created = !1, this.setData(e);
    }
    create() {
      this.created || (this.created = !0, this.generateElement());
    }
    createElement() {
      this.element = p.rowTemplate.cloneNode(!1);
    }
    getElement() {
      return this.create(), this.element;
    }
    detachElement() {
      this.element && this.element.parentNode && this.element.parentNode.removeChild(this.element);
    }
    generateElement() {
      this.createElement(), this.dispatch("row-init", this);
    }
    generateCells() {
      this.cells = this.table.columnManager.generateCells(this);
    }
    initialize(e, t) {
      if (this.create(), !this.initialized || e) {
        for (this.deleteCells(); this.element.firstChild;) this.element.removeChild(this.element.firstChild);
        this.dispatch("row-layout-before", this), this.generateCells(), this.initialized = !0, this.table.columnManager.renderer.renderRowCells(this, t), e && this.normalizeHeight(), this.dispatch("row-layout", this), this.table.options.rowFormatter && this.table.options.rowFormatter(this.getComponent()), this.dispatch("row-layout-after", this);
      } else this.table.columnManager.renderer.rerenderRowCells(this, t);
    }
    rendered() {
      this.cells.forEach(e => {
        e.cellRendered();
      });
    }
    reinitializeHeight() {
      this.heightInitialized = !1, this.element && null !== this.element.offsetParent && this.normalizeHeight(!0);
    }
    deinitialize() {
      this.initialized = !1;
    }
    deinitializeHeight() {
      this.heightInitialized = !1;
    }
    reinitialize(e) {
      this.initialized = !1, this.heightInitialized = !1, this.manualHeight || (this.height = 0, this.heightStyled = ""), this.element && null !== this.element.offsetParent && this.initialize(!0), this.dispatch("row-relayout", this);
    }
    calcHeight(e) {
      var t = 0,
        i = 0;
      this.table.options.rowHeight ? this.height = this.table.options.rowHeight : (i = this.calcMinHeight(), t = this.calcMaxHeight(), this.height = e ? Math.max(t, i) : this.manualHeight ? this.height : Math.max(t, i)), this.heightStyled = this.height ? this.height + "px" : "", this.outerHeight = this.element.offsetHeight;
    }
    calcMinHeight() {
      return this.table.options.resizableRows ? this.element.clientHeight : 0;
    }
    calcMaxHeight() {
      var e = 0;
      return this.cells.forEach(function (t) {
        var i = t.getHeight();
        i > e && (e = i);
      }), e;
    }
    setCellHeight() {
      this.cells.forEach(function (e) {
        e.setHeight();
      }), this.heightInitialized = !0;
    }
    clearCellHeight() {
      this.cells.forEach(function (e) {
        e.clearHeight();
      });
    }
    normalizeHeight(e) {
      e && !this.table.options.rowHeight && this.clearCellHeight(), this.calcHeight(e), this.setCellHeight();
    }
    setHeight(e, t) {
      (this.height != e || t) && (this.manualHeight = !0, this.height = e, this.heightStyled = e ? e + "px" : "", this.setCellHeight(), this.outerHeight = this.element.offsetHeight, this.subscribedExternal("rowHeight") && this.dispatchExternal("rowHeight", this.getComponent()));
    }
    getHeight() {
      return this.outerHeight;
    }
    getWidth() {
      return this.element.offsetWidth;
    }
    deleteCell(e) {
      var t = this.cells.indexOf(e);
      t > -1 && this.cells.splice(t, 1);
    }
    setData(e) {
      this.data = this.chain("row-data-init-before", [this, e], void 0, e), this.dispatch("row-data-init-after", this);
    }
    updateData(e) {
      var t,
        i = this.element && a.elVisible(this.element),
        s = {};
      return new Promise((o, n) => {
        "string" == typeof e && (e = JSON.parse(e)), this.dispatch("row-data-save-before", this), this.subscribed("row-data-changing") && (s = Object.assign(s, this.data), s = Object.assign(s, e)), t = this.chain("row-data-changing", [this, s, e], null, e);
        const r = [];
        for (let i in e) {
          this.table.columnManager.getColumnsByFieldRoot(i).forEach(e => {
            let i = this.getCell(e.getField());
            if (i) {
              let s = e.getFieldValue(t);
              i.getValue() !== s && r.push([i, s]);
            }
          });
        }
        for (let e in t) this.data[e] = t[e];
        this.dispatch("row-data-save-after", this), r.forEach(([e, t]) => {
          e.setValueProcessData(t), i && e.cellRendered();
        }), i ? (this.normalizeHeight(!0), this.table.options.rowFormatter && this.table.options.rowFormatter(this.getComponent())) : (this.initialized = !1, this.height = 0, this.heightStyled = ""), this.dispatch("row-data-changed", this, i, e), this.dispatchExternal("rowUpdated", this.getComponent()), this.subscribedExternal("dataChanged") && this.dispatchExternal("dataChanged", this.table.rowManager.getData()), o();
      });
    }
    getData(e) {
      return e ? this.chain("row-data-retrieve", [this, e], null, this.data) : this.data;
    }
    getCell(e) {
      return e = this.table.columnManager.findColumn(e), this.initialized || 0 !== this.cells.length || this.generateCells(), this.cells.find(function (t) {
        return t.column === e;
      });
    }
    getCellIndex(e) {
      return this.cells.findIndex(function (t) {
        return t === e;
      });
    }
    findCell(e) {
      return this.cells.find(t => t.element === e);
    }
    getCells() {
      return this.initialized || 0 !== this.cells.length || this.generateCells(), this.cells;
    }
    nextRow() {
      return this.table.rowManager.nextDisplayRow(this, !0) || !1;
    }
    prevRow() {
      return this.table.rowManager.prevDisplayRow(this, !0) || !1;
    }
    moveToRow(e, t) {
      var i = this.table.rowManager.findRow(e);
      i ? (this.table.rowManager.moveRowActual(this, i, !t), this.table.rowManager.refreshActiveData("display", !1, !0)) : console.warn("Move Error - No matching row found:", e);
    }
    delete() {
      return this.dispatch("row-delete", this), this.deleteActual(), Promise.resolve();
    }
    deleteActual(e) {
      this.detachModules(), this.table.rowManager.deleteRow(this, e), this.deleteCells(), this.initialized = !1, this.heightInitialized = !1, this.element = !1, this.dispatch("row-deleted", this);
    }
    detachModules() {
      this.dispatch("row-deleting", this);
    }
    deleteCells() {
      var e = this.cells.length;
      for (let t = 0; t < e; t++) this.cells[0].delete();
    }
    wipe() {
      if (this.detachModules(), this.deleteCells(), this.element) {
        for (; this.element.firstChild;) this.element.removeChild(this.element.firstChild);
        this.element.parentNode && this.element.parentNode.removeChild(this.element);
      }
      this.element = !1, this.modules = {};
    }
    isDisplayed() {
      return this.table.rowManager.getDisplayRows().includes(this);
    }
    getPosition() {
      return !!this.isDisplayed() && this.position;
    }
    setPosition(e) {
      e != this.position && (this.position = e, this.positionWatchers.forEach(e => {
        e(this.position);
      }));
    }
    watchPosition(e) {
      this.positionWatchers.push(e), e(this.position);
    }
    getGroup() {
      return this.modules.group || !1;
    }
    getComponent() {
      return this.component || (this.component = new m(this)), this.component;
    }
    static createRowTemplate() {
      const e = document.createElement("div");
      return e.classList.add("tabulator-row"), e.setAttribute("role", "row"), e;
    }
  }
  class g extends h {
    constructor(e) {
      super(e), this.verticalFillMode = "fill", this.scrollTop = 0, this.scrollLeft = 0, this.scrollTop = 0, this.scrollLeft = 0;
    }
    clearRows() {
      for (var e = this.tableElement; e.firstChild;) e.removeChild(e.firstChild);
      e.scrollTop = 0, e.scrollLeft = 0, e.style.minWidth = "", e.style.minHeight = "", e.style.display = "", e.style.visibility = "";
    }
    renderRows() {
      var e = this.tableElement,
        t = !0,
        i = document.createDocumentFragment(),
        s = this.rows();
      s.forEach((e, s) => {
        this.styleRow(e, s), e.initialize(!1, !0), "group" !== e.type && (t = !1), i.appendChild(e.getElement());
      }), e.appendChild(i), s.forEach(e => {
        e.rendered(), e.heightInitialized || e.calcHeight(!0);
      }), s.forEach(e => {
        e.heightInitialized || e.setCellHeight();
      }), e.style.minWidth = t ? this.table.columnManager.getWidth() + "px" : "";
    }
    rerenderRows(e) {
      let t = this.elementVertical.scrollTop;
      this.clearRows(), e && e(), this.renderRows(), this.rows().length ? this.elementVertical.scrollTop = t : this.table.rowManager.tableEmpty();
    }
    scrollToRowNearestTop(e) {
      var t = a.elOffset(e.getElement()).top;
      return !(Math.abs(this.elementVertical.scrollTop - t) > Math.abs(this.elementVertical.scrollTop + this.elementVertical.clientHeight - t));
    }
    scrollToRow(e) {
      var t = e.getElement();
      this.elementVertical.scrollTop = a.elOffset(t).top - a.elOffset(this.elementVertical).top + this.elementVertical.scrollTop;
    }
    visibleRows(e) {
      return this.rows();
    }
  }
  class b extends h {
    constructor(e) {
      super(e), this.verticalFillMode = "fill", this.scrollTop = 0, this.scrollLeft = 0, this.vDomRowHeight = 20, this.vDomTop = 0, this.vDomBottom = 0, this.vDomScrollPosTop = 0, this.vDomScrollPosBottom = 0, this.vDomTopPad = 0, this.vDomBottomPad = 0, this.vDomMaxRenderChain = 90, this.vDomWindowBuffer = 0, this.vDomWindowMinTotalRows = 20, this.vDomWindowMinMarginRows = 5, this.vDomTopNewRows = [], this.vDomBottomNewRows = [];
    }
    clearRows() {
      for (var e = this.tableElement; e.firstChild;) e.removeChild(e.firstChild);
      e.style.paddingTop = "", e.style.paddingBottom = "", e.style.minHeight = "", e.style.display = "", e.style.visibility = "", this.elementVertical.scrollTop = 0, this.elementVertical.scrollLeft = 0, this.scrollTop = 0, this.scrollLeft = 0, this.vDomTop = 0, this.vDomBottom = 0, this.vDomTopPad = 0, this.vDomBottomPad = 0, this.vDomScrollPosTop = 0, this.vDomScrollPosBottom = 0;
    }
    renderRows() {
      this._virtualRenderFill();
    }
    rerenderRows(e) {
      for (var t = this.elementVertical.scrollTop, i = !1, s = !1, o = this.table.rowManager.scrollLeft, n = this.rows(), r = this.vDomTop; r <= this.vDomBottom; r++) if (n[r]) {
        var a = t - n[r].getElement().offsetTop;
        if (!(!1 === s || Math.abs(a) < s)) break;
        s = a, i = r;
      }
      n.forEach(e => {
        e.deinitializeHeight();
      }), e && e(), this.rows().length ? (!1 === i && (i = n.length ? this.rows().length - 1 : 0), this._virtualRenderFill(i, !0, s || 0)) : (this.clear(), this.table.rowManager.tableEmpty()), this.scrollColumns(o);
    }
    scrollColumns(e) {
      this.table.rowManager.scrollHorizontal(e);
    }
    scrollRows(e, t) {
      var i = e - this.vDomScrollPosTop,
        s = e - this.vDomScrollPosBottom,
        o = 2 * this.vDomWindowBuffer,
        n = this.rows();
      if (this.scrollTop = e, -i > o || s > o) {
        var r = this.table.rowManager.scrollLeft;
        this._virtualRenderFill(Math.floor(this.elementVertical.scrollTop / this.elementVertical.scrollHeight * n.length)), this.scrollColumns(r);
      } else t ? (i < 0 && this._addTopRow(n, -i), s < 0 && (this.vDomScrollHeight - this.scrollTop > this.vDomWindowBuffer ? this._removeBottomRow(n, -s) : this.vDomScrollPosBottom = this.scrollTop)) : (s >= 0 && this._addBottomRow(n, s), i >= 0 && (this.scrollTop > this.vDomWindowBuffer ? this._removeTopRow(n, i) : this.vDomScrollPosTop = this.scrollTop));
    }
    resize() {
      this.vDomWindowBuffer = this.table.options.renderVerticalBuffer || this.elementVertical.clientHeight;
    }
    scrollToRowNearestTop(e) {
      var t = this.rows().indexOf(e);
      return !(Math.abs(this.vDomTop - t) > Math.abs(this.vDomBottom - t));
    }
    scrollToRow(e) {
      var t = this.rows().indexOf(e);
      t > -1 && this._virtualRenderFill(t, !0);
    }
    visibleRows(e) {
      var t = this.elementVertical.scrollTop,
        i = this.elementVertical.clientHeight + t,
        s = !1,
        o = 0,
        n = 0,
        r = this.rows();
      if (e) o = this.vDomTop, n = this.vDomBottom;else for (var a = this.vDomTop; a <= this.vDomBottom; a++) if (r[a]) if (s) {
        if (!(i - r[a].getElement().offsetTop >= 0)) break;
        n = a;
      } else if (t - r[a].getElement().offsetTop >= 0) o = a;else {
        if (s = !0, !(i - r[a].getElement().offsetTop >= 0)) break;
        n = a;
      }
      return r.slice(o, n + 1);
    }
    _virtualRenderFill(e, t, i) {
      var s,
        o,
        n = this.tableElement,
        r = this.elementVertical,
        l = 0,
        h = 0,
        d = 0,
        c = 0,
        u = 0,
        m = 0,
        p = this.rows(),
        g = p.length,
        b = 0,
        f = [],
        v = 0,
        w = 0,
        C = this.table.rowManager.fixedHeight,
        E = this.elementVertical.clientHeight,
        y = this.table.options.rowHeight,
        R = !0;
      if (i = i || 0, e = e || 0) {
        for (; n.firstChild;) n.removeChild(n.firstChild);
        (c = (g - e + 1) * this.vDomRowHeight) < E && (e -= Math.ceil((E - c) / this.vDomRowHeight)) < 0 && (e = 0), e -= l = Math.min(Math.max(Math.floor(this.vDomWindowBuffer / this.vDomRowHeight), this.vDomWindowMinMarginRows), e);
      } else this.clear();
      if (g && a.elVisible(this.elementVertical)) {
        for (this.vDomTop = e, this.vDomBottom = e - 1, C || this.table.options.maxHeight ? (y && (w = E / y + this.vDomWindowBuffer / y), w = Math.max(this.vDomWindowMinTotalRows, Math.ceil(w))) : w = g; (w == g || h <= E + this.vDomWindowBuffer || v < this.vDomWindowMinTotalRows) && this.vDomBottom < g - 1;) {
          for (f = [], o = document.createDocumentFragment(), m = 0; m < w && this.vDomBottom < g - 1;) s = p[b = this.vDomBottom + 1], this.styleRow(s, b), s.initialize(!1, !0), s.heightInitialized || this.table.options.rowHeight || s.clearCellHeight(), o.appendChild(s.getElement()), f.push(s), this.vDomBottom++, m++;
          if (!f.length) break;
          n.appendChild(o), f.forEach(e => {
            e.rendered();
          });
          const e = [];
          f.forEach(t => {
            t.heightInitialized && t.getHeight() || (t.calcHeight(!0), e.push(t));
          }), e.forEach(e => {
            e.setCellHeight();
          }), f.forEach(e => {
            d = e.getHeight() || this.vDomRowHeight, v < l ? u += d : h += d, d > this.vDomWindowBuffer && (this.vDomWindowBuffer = 2 * d), v++;
          }), R = this.table.rowManager.adjustTableSize(!0), E = this.elementVertical.clientHeight, R && (C || this.table.options.maxHeight) && (y = h / v, w = Math.max(this.vDomWindowMinTotalRows, Math.ceil(E / y + this.vDomWindowBuffer / y)));
        }
        e ? (this.vDomTopPad = t ? this.vDomRowHeight * this.vDomTop + i : this.scrollTop - u, this.vDomBottomPad = this.vDomBottom == g - 1 ? 0 : Math.max(this.vDomScrollHeight - this.vDomTopPad - h - u, 0)) : (this.vDomTopPad = 0, this.vDomRowHeight = Math.floor((h + u) / v), this.vDomBottomPad = this.vDomRowHeight * (g - this.vDomBottom - 1), this.vDomScrollHeight = u + h + this.vDomBottomPad - E), n.style.paddingTop = this.vDomTopPad + "px", n.style.paddingBottom = this.vDomBottomPad + "px", t && (this.scrollTop = this.vDomTopPad + u + i - (this.elementVertical.scrollWidth > this.elementVertical.clientWidth ? this.elementVertical.offsetHeight - E : 0)), this.scrollTop = Math.min(this.scrollTop, this.elementVertical.scrollHeight - E), this.elementVertical.scrollWidth > this.elementVertical.clientWidth && t && (this.scrollTop += this.elementVertical.offsetHeight - E), this.vDomScrollPosTop = this.scrollTop, this.vDomScrollPosBottom = this.scrollTop, r.scrollTop = this.scrollTop, this.dispatch("render-virtual-fill");
      }
    }
    _addTopRow(e, t) {
      for (var i = this.tableElement, s = [], o = 0, n = this.vDomTop - 1, r = 0, a = !0; a;) if (this.vDomTop) {
        let l,
          h,
          d = e[n];
        d && r < this.vDomMaxRenderChain ? (l = d.getHeight() || this.vDomRowHeight, h = d.initialized, t >= l ? (this.styleRow(d, n), i.insertBefore(d.getElement(), i.firstChild), d.initialized && d.heightInitialized || s.push(d), d.initialize(), h || (l = d.getElement().offsetHeight, l > this.vDomWindowBuffer && (this.vDomWindowBuffer = 2 * l)), t -= l, o += l, this.vDomTop--, n--, r++) : a = !1) : a = !1;
      } else a = !1;
      for (let e of s) e.clearCellHeight();
      this._quickNormalizeRowHeight(s), o && (this.vDomTopPad -= o, this.vDomTopPad < 0 && (this.vDomTopPad = n * this.vDomRowHeight), n < 1 && (this.vDomTopPad = 0), i.style.paddingTop = this.vDomTopPad + "px", this.vDomScrollPosTop -= o);
    }
    _removeTopRow(e, t) {
      for (var i = [], s = 0, o = 0, n = !0; n;) {
        let r,
          a = e[this.vDomTop];
        a && o < this.vDomMaxRenderChain ? (r = a.getHeight() || this.vDomRowHeight, t >= r ? (this.vDomTop++, t -= r, s += r, i.push(a), o++) : n = !1) : n = !1;
      }
      for (let e of i) {
        let t = e.getElement();
        t.parentNode && t.parentNode.removeChild(t);
      }
      s && (this.vDomTopPad += s, this.tableElement.style.paddingTop = this.vDomTopPad + "px", this.vDomScrollPosTop += this.vDomTop ? s : s + this.vDomWindowBuffer);
    }
    _addBottomRow(e, t) {
      for (var i = this.tableElement, s = [], o = 0, n = this.vDomBottom + 1, r = 0, a = !0; a;) {
        let l,
          h,
          d = e[n];
        d && r < this.vDomMaxRenderChain ? (l = d.getHeight() || this.vDomRowHeight, h = d.initialized, t >= l ? (this.styleRow(d, n), i.appendChild(d.getElement()), d.initialized && d.heightInitialized || s.push(d), d.initialize(), h || (l = d.getElement().offsetHeight, l > this.vDomWindowBuffer && (this.vDomWindowBuffer = 2 * l)), t -= l, o += l, this.vDomBottom++, n++, r++) : a = !1) : a = !1;
      }
      for (let e of s) e.clearCellHeight();
      this._quickNormalizeRowHeight(s), o && (this.vDomBottomPad -= o, (this.vDomBottomPad < 0 || n == e.length - 1) && (this.vDomBottomPad = 0), i.style.paddingBottom = this.vDomBottomPad + "px", this.vDomScrollPosBottom += o);
    }
    _removeBottomRow(e, t) {
      for (var i = [], s = 0, o = 0, n = !0; n;) {
        let r,
          a = e[this.vDomBottom];
        a && o < this.vDomMaxRenderChain ? (r = a.getHeight() || this.vDomRowHeight, t >= r ? (this.vDomBottom--, t -= r, s += r, i.push(a), o++) : n = !1) : n = !1;
      }
      for (let e of i) {
        let t = e.getElement();
        t.parentNode && t.parentNode.removeChild(t);
      }
      s && (this.vDomBottomPad += s, this.vDomBottomPad < 0 && (this.vDomBottomPad = 0), this.tableElement.style.paddingBottom = this.vDomBottomPad + "px", this.vDomScrollPosBottom -= s);
    }
    _quickNormalizeRowHeight(e) {
      for (let t of e) t.calcHeight();
      for (let t of e) t.setCellHeight();
    }
  }
  class f extends t {
    constructor(e) {
      super(e), this.element = this.createHolderElement(), this.tableElement = this.createTableElement(), this.heightFixer = this.createTableElement(), this.placeholder = null, this.placeholderContents = null, this.firstRender = !1, this.renderMode = "virtual", this.fixedHeight = !1, this.rows = [], this.activeRowsPipeline = [], this.activeRows = [], this.activeRowsCount = 0, this.displayRows = [], this.displayRowsCount = 0, this.scrollTop = 0, this.scrollLeft = 0, this.redrawBlock = !1, this.redrawBlockRestoreConfig = !1, this.redrawBlockRenderInPosition = !1, this.dataPipeline = [], this.displayPipeline = [], this.scrollbarWidth = 0, this.renderer = null;
    }
    createHolderElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-tableholder"), e.setAttribute("tabindex", 0), e;
    }
    createTableElement() {
      var e = document.createElement("div");
      return e.classList.add("tabulator-table"), e.setAttribute("role", "rowgroup"), e.setAttribute("id", "tabulator-table-body-" + this.table.instanceId), e;
    }
    initializePlaceholder() {
      var e = this.table.options.placeholder;
      if ("function" == typeof e && (e = e.call(this.table)), e = this.chain("placeholder", [e], e, e) || e) {
        let t = document.createElement("div");
        if (t.classList.add("tabulator-placeholder"), "string" == typeof e) {
          let i = document.createElement("div");
          i.classList.add("tabulator-placeholder-contents"), i.innerHTML = e, t.appendChild(i), this.placeholderContents = i;
        } else "undefined" != typeof HTMLElement && e instanceof HTMLElement ? (t.appendChild(e), this.placeholderContents = e) : (console.warn("Invalid placeholder provided, must be string or HTML Element", e), this.el = null);
        this.placeholder = t;
      }
    }
    getElement() {
      return this.element;
    }
    getTableElement() {
      return this.tableElement;
    }
    initialize() {
      this.initializePlaceholder(), this.initializeRenderer(), this.element.appendChild(this.tableElement), this.firstRender = !0, this.element.addEventListener("scroll", () => {
        var e = this.element.scrollLeft,
          t = this.scrollLeft > e,
          i = this.element.scrollTop,
          s = this.scrollTop > i;
        this.scrollLeft != e && (this.scrollLeft = e, this.dispatch("scroll-horizontal", e, t), this.dispatchExternal("scrollHorizontal", e, t), this._positionPlaceholder()), this.scrollTop != i && (this.scrollTop = i, this.renderer.scrollRows(i, s), this.dispatch("scroll-vertical", i, s), this.dispatchExternal("scrollVertical", i, s));
      });
    }
    findRow(e) {
      if ("object" != typeof e) {
        if (void 0 === e) return !1;
        return this.rows.find(t => t.data[this.table.options.index] == e) || !1;
      }
      if (e instanceof p) return e;
      if (e instanceof m) return e._getSelf() || !1;
      if ("undefined" != typeof HTMLElement && e instanceof HTMLElement) {
        return this.rows.find(t => t.getElement() === e) || !1;
      }
      return !1;
    }
    getRowFromDataObject(e) {
      return this.rows.find(t => t.data === e) || !1;
    }
    getRowFromPosition(e) {
      return this.getDisplayRows().find(t => "row" === t.type && t.getPosition() === e && t.isDisplayed());
    }
    scrollToRow(e, t, i) {
      return this.renderer.scrollToRowPosition(e, t, i);
    }
    setData(e, t, i) {
      return new Promise((s, o) => {
        t && this.getDisplayRows().length ? this.table.options.pagination ? this._setDataActual(e, !0) : this.reRenderInPosition(() => {
          this._setDataActual(e);
        }) : (this.table.options.autoColumns && i && this.table.initialized && this.table.columnManager.generateColumnsFromRowData(e), this.resetScroll(), this._setDataActual(e)), s();
      });
    }
    _setDataActual(e, t) {
      this.dispatchExternal("dataProcessing", e), this._wipeElements(), Array.isArray(e) ? (this.dispatch("data-processing", e), e.forEach((e, t) => {
        if (e && "object" == typeof e) {
          var i = new p(e, this);
          this.rows.push(i);
        } else console.warn("Data Loading Warning - Invalid row data detected and ignored, expecting object but received:", e);
      }), this.refreshActiveData(!1, !1, t), this.dispatch("data-processed", e), this.dispatchExternal("dataProcessed", e)) : console.error("Data Loading Error - Unable to process data due to invalid data type \nExpecting: array \nReceived: ", typeof e, "\nData:     ", e);
    }
    _wipeElements() {
      this.dispatch("rows-wipe"), this.destroy(), this.adjustTableSize(), this.dispatch("rows-wiped");
    }
    destroy() {
      this.rows.forEach(e => {
        e.wipe();
      }), this.rows = [], this.activeRows = [], this.activeRowsPipeline = [], this.activeRowsCount = 0, this.displayRows = [], this.displayRowsCount = 0;
    }
    deleteRow(e, t) {
      var i = this.rows.indexOf(e),
        s = this.activeRows.indexOf(e);
      s > -1 && this.activeRows.splice(s, 1), i > -1 && this.rows.splice(i, 1), this.setActiveRows(this.activeRows), this.displayRowIterator(t => {
        var i = t.indexOf(e);
        i > -1 && t.splice(i, 1);
      }), t || this.reRenderInPosition(), this.regenerateRowPositions(), this.dispatchExternal("rowDeleted", e.getComponent()), this.displayRowsCount || this.tableEmpty(), this.subscribedExternal("dataChanged") && this.dispatchExternal("dataChanged", this.getData());
    }
    addRow(e, t, i, s) {
      return this.addRowActual(e, t, i, s);
    }
    addRows(e, t, i, s) {
      var o = [];
      return new Promise((n, r) => {
        t = this.findAddRowPos(t), Array.isArray(e) || (e = [e]), (void 0 === i && t || void 0 !== i && !t) && e.reverse(), e.forEach((e, s) => {
          var n = this.addRow(e, t, i, !0);
          o.push(n), this.dispatch("row-added", n, e, t, i);
        }), this.refreshActiveData(!!s && "displayPipeline", !1, !0), this.regenerateRowPositions(), this.displayRowsCount && this._clearPlaceholder(), n(o);
      });
    }
    findAddRowPos(e) {
      return void 0 === e && (e = this.table.options.addRowPos), "pos" === e && (e = !0), "bottom" === e && (e = !1), e;
    }
    addRowActual(e, t, i, s) {
      var o,
        n,
        r = e instanceof p ? e : new p(e || {}, this),
        a = this.findAddRowPos(t),
        l = -1;
      return i || (n = this.chain("row-adding-position", [r, a], null, {
        index: i,
        top: a
      }), i = n.index, a = n.top), void 0 !== i && (i = this.findRow(i)), (i = this.chain("row-adding-index", [r, i, a], null, i)) && (l = this.rows.indexOf(i)), i && l > -1 ? (o = this.activeRows.indexOf(i), this.displayRowIterator(function (e) {
        var t = e.indexOf(i);
        t > -1 && e.splice(a ? t : t + 1, 0, r);
      }), o > -1 && this.activeRows.splice(a ? o : o + 1, 0, r), this.rows.splice(a ? l : l + 1, 0, r)) : a ? (this.displayRowIterator(function (e) {
        e.unshift(r);
      }), this.activeRows.unshift(r), this.rows.unshift(r)) : (this.displayRowIterator(function (e) {
        e.push(r);
      }), this.activeRows.push(r), this.rows.push(r)), this.setActiveRows(this.activeRows), this.dispatchExternal("rowAdded", r.getComponent()), this.subscribedExternal("dataChanged") && this.dispatchExternal("dataChanged", this.table.rowManager.getData()), s || this.reRenderInPosition(), r;
    }
    moveRow(e, t, i) {
      this.dispatch("row-move", e, t, i), this.moveRowActual(e, t, i), this.regenerateRowPositions(), this.dispatch("row-moved", e, t, i), this.dispatchExternal("rowMoved", e.getComponent());
    }
    moveRowActual(e, t, i) {
      this.moveRowInArray(this.rows, e, t, i), this.moveRowInArray(this.activeRows, e, t, i), this.displayRowIterator(s => {
        this.moveRowInArray(s, e, t, i);
      }), this.dispatch("row-moving", e, t, i);
    }
    moveRowInArray(e, t, i, s) {
      var o, n, r;
      if (t !== i && ((o = e.indexOf(t)) > -1 && (e.splice(o, 1), (n = e.indexOf(i)) > -1 ? s ? e.splice(n + 1, 0, t) : e.splice(n, 0, t) : e.splice(o, 0, t)), e === this.getDisplayRows())) {
        r = n > o ? n : o + 1;
        for (let t = o < n ? o : n; t <= r; t++) e[t] && this.styleRow(e[t], t);
      }
    }
    clearData() {
      this.setData([]);
    }
    getRowIndex(e) {
      return this.findRowIndex(e, this.rows);
    }
    getDisplayRowIndex(e) {
      var t = this.getDisplayRows().indexOf(e);
      return t > -1 && t;
    }
    nextDisplayRow(e, t) {
      var i = this.getDisplayRowIndex(e),
        s = !1;
      return !1 !== i && i < this.displayRowsCount - 1 && (s = this.getDisplayRows()[i + 1]), !s || s instanceof p && "row" == s.type ? s : this.nextDisplayRow(s, t);
    }
    prevDisplayRow(e, t) {
      var i = this.getDisplayRowIndex(e),
        s = !1;
      return i && (s = this.getDisplayRows()[i - 1]), !t || !s || s instanceof p && "row" == s.type ? s : this.prevDisplayRow(s, t);
    }
    findRowIndex(e, t) {
      var i;
      return !!((e = this.findRow(e)) && (i = t.indexOf(e)) > -1) && i;
    }
    getData(e, t) {
      var i = [];
      return this.getRows(e).forEach(function (e) {
        "row" == e.type && i.push(e.getData(t || "data"));
      }), i;
    }
    getComponents(e) {
      var t = [];
      return this.getRows(e).forEach(function (e) {
        t.push(e.getComponent());
      }), t;
    }
    getDataCount(e) {
      return this.getRows(e).length;
    }
    scrollHorizontal(e) {
      this.scrollLeft = e, this.element.scrollLeft = e, this.dispatch("scroll-horizontal", e);
    }
    registerDataPipelineHandler(e, t) {
      void 0 !== t ? (this.dataPipeline.push({
        handler: e,
        priority: t
      }), this.dataPipeline.sort((e, t) => e.priority - t.priority)) : console.error("Data pipeline handlers must have a priority in order to be registered");
    }
    registerDisplayPipelineHandler(e, t) {
      void 0 !== t ? (this.displayPipeline.push({
        handler: e,
        priority: t
      }), this.displayPipeline.sort((e, t) => e.priority - t.priority)) : console.error("Display pipeline handlers must have a priority in order to be registered");
    }
    refreshActiveData(e, t, i) {
      var s = this.table,
        o = "",
        n = 0,
        r = ["all", "dataPipeline", "display", "displayPipeline", "end"];
      if (!this.table.destroyed) {
        if ("function" == typeof e) {
          if ((n = this.dataPipeline.findIndex(t => t.handler === e)) > -1) o = "dataPipeline", t && (n == this.dataPipeline.length - 1 ? o = "display" : n++);else {
            if (!((n = this.displayPipeline.findIndex(t => t.handler === e)) > -1)) return void console.error("Unable to refresh data, invalid handler provided", e);
            o = "displayPipeline", t && (n == this.displayPipeline.length - 1 ? o = "end" : n++);
          }
        } else o = e || "all", n = 0;
        if (this.redrawBlock) return void ((!this.redrawBlockRestoreConfig || this.redrawBlockRestoreConfig && (this.redrawBlockRestoreConfig.stage === o && n < this.redrawBlockRestoreConfig.index || r.indexOf(o) < r.indexOf(this.redrawBlockRestoreConfig.stage))) && (this.redrawBlockRestoreConfig = {
          handler: e,
          skipStage: t,
          renderInPosition: i,
          stage: o,
          index: n
        }));
        a.elVisible(this.element) ? i ? this.reRenderInPosition(this.refreshPipelines.bind(this, e, o, n, i)) : (this.refreshPipelines(e, o, n, i), e || this.table.columnManager.renderer.renderColumns(), this.renderTable(), s.options.layoutColumnsOnNewData && this.table.columnManager.redraw(!0)) : this.refreshPipelines(e, o, n, i), this.dispatch("data-refreshed");
      }
    }
    refreshPipelines(e, t, i, s) {
      switch (this.dispatch("data-refreshing"), e && this.activeRowsPipeline[0] || (this.activeRowsPipeline[0] = this.rows.slice(0)), t) {
        case "all":
        case "dataPipeline":
          for (let e = i; e < this.dataPipeline.length; e++) {
            let t = this.dataPipeline[e].handler(this.activeRowsPipeline[e].slice(0));
            this.activeRowsPipeline[e + 1] = t || this.activeRowsPipeline[e].slice(0);
          }
          this.setActiveRows(this.activeRowsPipeline[this.dataPipeline.length]);
        case "display":
          i = 0, this.resetDisplayRows();
        case "displayPipeline":
          for (let e = i; e < this.displayPipeline.length; e++) {
            let t = this.displayPipeline[e].handler((e ? this.getDisplayRows(e - 1) : this.activeRows).slice(0), s);
            this.setDisplayRows(t || this.getDisplayRows(e - 1).slice(0), e);
          }
        case "end":
          this.regenerateRowPositions();
      }
      this.getDisplayRows().length && this._clearPlaceholder();
    }
    regenerateRowPositions() {
      var e = this.getDisplayRows(),
        t = 1;
      e.forEach(e => {
        "row" === e.type && (e.setPosition(t), t++);
      });
    }
    setActiveRows(e) {
      this.activeRows = e.slice(), this.activeRowsCount = this.activeRows.length;
    }
    resetDisplayRows() {
      this.displayRows = [], this.displayRows.push(this.activeRows.slice(0)), this.displayRowsCount = this.displayRows[0].length;
    }
    setDisplayRows(e, t) {
      this.displayRows[t] = e, t == this.displayRows.length - 1 && (this.displayRowsCount = this.displayRows[this.displayRows.length - 1].length);
    }
    getDisplayRows(e) {
      return void 0 === e ? this.displayRows.length ? this.displayRows[this.displayRows.length - 1] : [] : this.displayRows[e] || [];
    }
    getVisibleRows(e, t) {
      var i = Object.assign([], this.renderer.visibleRows(!t));
      return e && (i = this.chain("rows-visible", [t], i, i)), i;
    }
    displayRowIterator(e) {
      this.activeRowsPipeline.forEach(e), this.displayRows.forEach(e), this.displayRowsCount = this.displayRows[this.displayRows.length - 1].length;
    }
    getRows(e) {
      var t = [];
      switch (e) {
        case "active":
          t = this.activeRows;
          break;
        case "display":
          t = this.table.rowManager.getDisplayRows();
          break;
        case "visible":
          t = this.getVisibleRows(!1, !0);
          break;
        default:
          t = this.chain("rows-retrieve", e, null, this.rows) || this.rows;
      }
      return t;
    }
    reRenderInPosition(e) {
      this.redrawBlock ? e ? e() : this.redrawBlockRenderInPosition = !0 : (this.dispatchExternal("renderStarted"), this.renderer.rerenderRows(e), this.fixedHeight || this.adjustTableSize(), this.scrollBarCheck(), this.dispatchExternal("renderComplete"));
    }
    scrollBarCheck() {
      var e = 0;
      this.element.scrollHeight > this.element.clientHeight && (e = this.element.offsetWidth - this.element.clientWidth), e !== this.scrollbarWidth && (this.scrollbarWidth = e, this.dispatch("scrollbar-vertical", e));
    }
    initializeRenderer() {
      var e,
        t = {
          virtual: b,
          basic: g
        };
      (e = "string" == typeof this.table.options.renderVertical ? t[this.table.options.renderVertical] : this.table.options.renderVertical) ? (this.renderMode = this.table.options.renderVertical, this.renderer = new e(this.table, this.element, this.tableElement), this.renderer.initialize(), !this.table.element.clientHeight && !this.table.options.height || this.table.options.minHeight && this.table.options.maxHeight ? this.fixedHeight = !1 : this.fixedHeight = !0) : console.error("Unable to find matching renderer:", this.table.options.renderVertical);
    }
    getRenderMode() {
      return this.renderMode;
    }
    renderTable() {
      this.dispatchExternal("renderStarted"), this.element.scrollTop = 0, this._clearTable(), this.displayRowsCount ? (this.renderer.renderRows(), this.firstRender && (this.firstRender = !1, this.fixedHeight || this.adjustTableSize(), this.layoutRefresh(!0))) : this.renderEmptyScroll(), this.fixedHeight || this.adjustTableSize(), this.dispatch("table-layout"), this.displayRowsCount || this._showPlaceholder(), this.scrollBarCheck(), this.dispatchExternal("renderComplete");
    }
    renderEmptyScroll() {
      this.placeholder ? this.tableElement.style.display = "none" : this.tableElement.style.minWidth = this.table.columnManager.getWidth() + "px";
    }
    _clearTable() {
      this._clearPlaceholder(), this.scrollTop = 0, this.scrollLeft = 0, this.renderer.clearRows();
    }
    tableEmpty() {
      this.renderEmptyScroll(), this._showPlaceholder();
    }
    checkPlaceholder() {
      this.displayRowsCount ? this._clearPlaceholder() : this.tableEmpty();
    }
    _showPlaceholder() {
      this.placeholder && (this.placeholder && this.placeholder.parentNode && this.placeholder.parentNode.removeChild(this.placeholder), this.initializePlaceholder(), this.placeholder.setAttribute("tabulator-render-mode", this.renderMode), this.getElement().appendChild(this.placeholder), this._positionPlaceholder(), this.adjustTableSize());
    }
    _clearPlaceholder() {
      this.placeholder && this.placeholder.parentNode && this.placeholder.parentNode.removeChild(this.placeholder), this.tableElement.style.minWidth = "", this.tableElement.style.display = "";
    }
    _positionPlaceholder() {
      this.placeholder && this.placeholder.parentNode && (this.placeholder.style.width = this.table.columnManager.getWidth() + "px", this.placeholderContents.style.width = this.table.rowManager.element.clientWidth + "px", this.placeholderContents.style.marginLeft = this.scrollLeft + "px");
    }
    styleRow(e, t) {
      var i = e.getElement();
      t % 2 ? (i.classList.add("tabulator-row-even"), i.classList.remove("tabulator-row-odd")) : (i.classList.add("tabulator-row-odd"), i.classList.remove("tabulator-row-even"));
    }
    normalizeHeight(e) {
      this.activeRows.forEach(function (t) {
        t.normalizeHeight(e);
      });
    }
    adjustTableSize(e) {
      let t,
        i = this.element.clientHeight,
        s = !1;
      if ("fill" === this.renderer.verticalFillMode) {
        let o = Math.floor(this.table.columnManager.getElement().getBoundingClientRect().height + (this.table.footerManager && this.table.footerManager.active && !this.table.footerManager.external ? this.table.footerManager.getElement().getBoundingClientRect().height : 0));
        if (this.fixedHeight) {
          t = isNaN(this.table.options.minHeight) ? this.table.options.minHeight : this.table.options.minHeight + "px";
          const e = "calc(100% - " + o + "px)";
          this.element.style.minHeight = t || "calc(100% - " + o + "px)", this.element.style.height = e, this.element.style.maxHeight = e;
        } else this.element.style.height = "", this.element.style.height = Math.max(this.table.element.clientHeight - o, 0) + "px", this.element.scrollTop = this.scrollTop;
        this.renderer.resize(), this.fixedHeight || i == this.element.clientHeight || (s = !0, e || this.redrawing || (this.redrawing = !0, this.subscribed("table-resize") ? this.dispatch("table-resize") : this.redraw(), this.redrawing = !1)), this.scrollBarCheck();
      }
      return this._positionPlaceholder(), s;
    }
    reinitialize() {
      this.rows.forEach(function (e) {
        e.reinitialize(!0);
      });
    }
    blockRedraw() {
      this.redrawBlock = !0, this.redrawBlockRestoreConfig = !1;
    }
    restoreRedraw() {
      this.redrawBlock = !1, this.redrawBlockRestoreConfig ? (this.refreshActiveData(this.redrawBlockRestoreConfig.handler, this.redrawBlockRestoreConfig.skipStage, this.redrawBlockRestoreConfig.renderInPosition), this.redrawBlockRestoreConfig = !1) : this.redrawBlockRenderInPosition && this.reRenderInPosition(), this.redrawBlockRenderInPosition = !1;
    }
    redraw(e) {
      this.adjustTableSize(), this.table.tableWidth = this.table.element.clientWidth, e ? this.renderTable() : (this.reRenderInPosition(), this.scrollHorizontal(this.scrollLeft));
    }
    resetScroll() {
      if (this.element.scrollLeft = 0, this.element.scrollTop = 0, "ie" === this.table.browser) {
        var e = document.createEvent("Event");
        e.initEvent("scroll", !1, !0), this.element.dispatchEvent(e);
      } else this.element.dispatchEvent(new Event("scroll"));
    }
  }
