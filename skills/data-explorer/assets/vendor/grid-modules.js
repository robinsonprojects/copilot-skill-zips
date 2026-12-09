var Qe = Object.freeze({
    __proto__: null,
    AccessorModule: V,
    AjaxModule: J,
    ClipboardModule: $,
    ColumnCalcsModule: ee,
    DataTreeModule: class extends M {
      static moduleName = "dataTree";
      constructor(e) {
        super(e), this.indent = 10, this.field = "", this.collapseEl = null, this.expandEl = null, this.branchEl = null, this.elementField = !1, this.startOpen = function () {}, this.registerTableOption("dataTree", !1), this.registerTableOption("dataTreeFilter", !0), this.registerTableOption("dataTreeSort", !0), this.registerTableOption("dataTreeElementColumn", !1), this.registerTableOption("dataTreeBranchElement", !0), this.registerTableOption("dataTreeChildIndent", 9), this.registerTableOption("dataTreeChildField", "_children"), this.registerTableOption("dataTreeCollapseElement", !1), this.registerTableOption("dataTreeExpandElement", !1), this.registerTableOption("dataTreeStartExpanded", !1), this.registerTableOption("dataTreeChildColumnCalcs", !1), this.registerTableOption("dataTreeSelectPropagate", !1), this.registerComponentFunction("row", "treeCollapse", this.collapseRow.bind(this)), this.registerComponentFunction("row", "treeExpand", this.expandRow.bind(this)), this.registerComponentFunction("row", "treeToggle", this.toggleRow.bind(this)), this.registerComponentFunction("row", "getTreeParent", this.getTreeParent.bind(this)), this.registerComponentFunction("row", "getTreeChildren", this.getRowChildren.bind(this)), this.registerComponentFunction("row", "addTreeChild", this.addTreeChildRow.bind(this)), this.registerComponentFunction("row", "isTreeExpanded", this.isRowExpanded.bind(this));
      }
      initialize() {
        if (this.table.options.dataTree) {
          var e = null,
            t = this.table.options;
          switch (this.field = t.dataTreeChildField, this.indent = t.dataTreeChildIndent, this.options("movableRows") && console.warn("The movableRows option is not available with dataTree enabled, moving of child rows could result in unpredictable behavior"), t.dataTreeBranchElement ? !0 === t.dataTreeBranchElement ? (this.branchEl = document.createElement("div"), this.branchEl.classList.add("tabulator-data-tree-branch")) : "string" == typeof t.dataTreeBranchElement ? ((e = document.createElement("div")).innerHTML = t.dataTreeBranchElement, this.branchEl = e.firstChild) : this.branchEl = t.dataTreeBranchElement : (this.branchEl = document.createElement("div"), this.branchEl.classList.add("tabulator-data-tree-branch-empty")), t.dataTreeCollapseElement ? "string" == typeof t.dataTreeCollapseElement ? ((e = document.createElement("div")).innerHTML = t.dataTreeCollapseElement, this.collapseEl = e.firstChild) : this.collapseEl = t.dataTreeCollapseElement : (this.collapseEl = document.createElement("div"), this.collapseEl.classList.add("tabulator-data-tree-control"), this.collapseEl.tabIndex = 0, this.collapseEl.innerHTML = "<div class='tabulator-data-tree-control-collapse'></div>"), t.dataTreeExpandElement ? "string" == typeof t.dataTreeExpandElement ? ((e = document.createElement("div")).innerHTML = t.dataTreeExpandElement, this.expandEl = e.firstChild) : this.expandEl = t.dataTreeExpandElement : (this.expandEl = document.createElement("div"), this.expandEl.classList.add("tabulator-data-tree-control"), this.expandEl.tabIndex = 0, this.expandEl.innerHTML = "<div class='tabulator-data-tree-control-expand'></div>"), typeof t.dataTreeStartExpanded) {
            case "boolean":
              this.startOpen = function (e, i) {
                return t.dataTreeStartExpanded;
              };
              break;
            case "function":
              this.startOpen = t.dataTreeStartExpanded;
              break;
            default:
              this.startOpen = function (e, i) {
                return t.dataTreeStartExpanded[i];
              };
          }
          this.subscribe("row-init", this.initializeRow.bind(this)), this.subscribe("row-layout-after", this.layoutRow.bind(this)), this.subscribe("row-deleting", this.rowDeleting.bind(this)), this.subscribe("row-deleted", this.rowDelete.bind(this), 0), this.subscribe("row-data-changed", this.rowDataChanged.bind(this), 10), this.subscribe("cell-value-updated", this.cellValueChanged.bind(this)), this.subscribe("edit-cancelled", this.cellValueChanged.bind(this)), this.subscribe("column-moving-rows", this.columnMoving.bind(this)), this.subscribe("table-built", this.initializeElementField.bind(this)), this.subscribe("table-redrawing", this.tableRedrawing.bind(this)), this.registerDisplayHandler(this.getRows.bind(this), 30);
        }
      }
      tableRedrawing(e) {
        e && this.table.rowManager.getRows().forEach(e => {
          this.reinitializeRowChildren(e);
        });
      }
      initializeElementField() {
        var e = this.table.columnManager.getFirstVisibleColumn();
        this.elementField = this.table.options.dataTreeElementColumn || !!e && e.field;
      }
      getRowChildren(e) {
        return this.getTreeChildren(e, !0);
      }
      columnMoving() {
        var e = [];
        return this.table.rowManager.rows.forEach(t => {
          e = e.concat(this.getTreeChildren(t, !1, !0));
        }), e;
      }
      rowDataChanged(e, t, i) {
        this.redrawNeeded(i) && (this.initializeRow(e), t && (this.layoutRow(e), this.refreshData(!0)));
      }
      cellValueChanged(e) {
        e.column.getField() === this.elementField && this.layoutRow(e.row);
      }
      initializeRow(e) {
        var t = e.getData()[this.field],
          i = Array.isArray(t),
          s = i || !i && "object" == typeof t && null !== t;
        !s && e.modules.dataTree && e.modules.dataTree.branchEl && e.modules.dataTree.branchEl.parentNode && e.modules.dataTree.branchEl.parentNode.removeChild(e.modules.dataTree.branchEl), !s && e.modules.dataTree && e.modules.dataTree.controlEl && e.modules.dataTree.controlEl.parentNode && e.modules.dataTree.controlEl.parentNode.removeChild(e.modules.dataTree.controlEl), e.modules.dataTree = {
          index: e.modules.dataTree ? e.modules.dataTree.index : 0,
          open: !!s && (e.modules.dataTree ? e.modules.dataTree.open : this.startOpen(e.getComponent(), 0)),
          controlEl: !(!e.modules.dataTree || !s) && e.modules.dataTree.controlEl,
          branchEl: !(!e.modules.dataTree || !s) && e.modules.dataTree.branchEl,
          parent: !!e.modules.dataTree && e.modules.dataTree.parent,
          children: s
        };
      }
      reinitializeRowChildren(e) {
        this.getTreeChildren(e, !1, !0).forEach(function (e) {
          e.reinitialize(!0);
        });
      }
      layoutRow(e) {
        var t = (this.elementField ? e.getCell(this.elementField) : e.getCells()[0]).getElement(),
          i = e.modules.dataTree;
        if (i.branchEl && (i.branchEl.parentNode && i.branchEl.parentNode.removeChild(i.branchEl), i.branchEl = !1), i.controlEl && (i.controlEl.parentNode && i.controlEl.parentNode.removeChild(i.controlEl), i.controlEl = !1), this.generateControlElement(e, t), e.getElement().classList.add("tabulator-tree-level-" + i.index), i.index) if (this.branchEl) {
          i.branchEl = this.branchEl.cloneNode(!0), t.insertBefore(i.branchEl, t.firstChild);
          let e = window.getComputedStyle(i.branchEl),
            s = (this.table.rtl ? parseInt(e.marginRight) || 0 : parseInt(e.marginLeft) || 0) + i.index * this.indent + "px";
          this.table.rtl ? i.branchEl.style.marginRight = s : i.branchEl.style.marginLeft = s;
        } else {
          let e = window.getComputedStyle(t),
            s = (this.table.rtl ? parseInt(e.paddingRight) || 0 : parseInt(e.paddingLeft) || 0) + i.index * this.indent + "px";
          this.table.rtl ? t.style.paddingRight = s : t.style.paddingLeft = s;
        }
      }
      generateControlElement(e, t) {
        var i = e.modules.dataTree,
          s = i.controlEl;
        t = t || e.getCells()[0].getElement(), !1 !== i.children && (i.open ? (i.controlEl = this.collapseEl.cloneNode(!0), i.controlEl.addEventListener("click", t => {
          t.stopPropagation(), this.collapseRow(e);
        })) : (i.controlEl = this.expandEl.cloneNode(!0), i.controlEl.addEventListener("click", t => {
          t.stopPropagation(), this.expandRow(e);
        })), i.controlEl.addEventListener("mousedown", e => {
          e.stopPropagation();
        }), s && s.parentNode === t ? s.parentNode.replaceChild(i.controlEl, s) : t.insertBefore(i.controlEl, t.firstChild));
      }
      getRows(e) {
        var t = [];
        return e.forEach((e, i) => {
          var s;
          t.push(e), e instanceof p && (e.create(), (s = e.modules.dataTree).index || !1 === s.children || this.getChildren(e, !1, !0).forEach(e => {
            e.create(), t.push(e);
          }));
        }), t;
      }
      getChildren(e, t, i) {
        var s = e.modules.dataTree,
          o = [],
          n = [];
        return !1 !== s.children && (s.open || t) && (Array.isArray(s.children) || (s.children = this.generateChildren(e)), o = this.table.modExists("filter") && this.table.options.dataTreeFilter ? this.table.modules.filter.filter(s.children) : s.children, this.table.modExists("sort") && this.table.options.dataTreeSort && this.table.modules.sort.sort(o, i), o.forEach(e => {
          n.push(e), this.getChildren(e, !1, !0).forEach(e => {
            n.push(e);
          });
        })), n;
      }
      generateChildren(e) {
        var t = [],
          i = e.getData()[this.field];
        return Array.isArray(i) || (i = [i]), i.forEach(i => {
          var s = new p(i || {}, this.table.rowManager);
          s.create(), s.modules.dataTree.index = e.modules.dataTree.index + 1, s.modules.dataTree.parent = e, s.modules.dataTree.children && (s.modules.dataTree.open = this.startOpen(s.getComponent(), s.modules.dataTree.index)), t.push(s);
        }), t;
      }
      expandRow(e, t) {
        var i = e.modules.dataTree;
        !1 !== i.children && (i.open = !0, e.reinitialize(), this.refreshData(!0), this.dispatchExternal("dataTreeRowExpanded", e.getComponent(), e.modules.dataTree.index));
      }
      collapseRow(e) {
        var t = e.modules.dataTree;
        !1 !== t.children && (t.open = !1, e.reinitialize(), this.refreshData(!0), this.dispatchExternal("dataTreeRowCollapsed", e.getComponent(), e.modules.dataTree.index));
      }
      toggleRow(e) {
        var t = e.modules.dataTree;
        !1 !== t.children && (t.open ? this.collapseRow(e) : this.expandRow(e));
      }
      isRowExpanded(e) {
        return e.modules.dataTree.open;
      }
      getTreeParent(e) {
        return !!e.modules.dataTree.parent && e.modules.dataTree.parent.getComponent();
      }
      getTreeParentRoot(e) {
        return e.modules.dataTree && e.modules.dataTree.parent ? this.getTreeParentRoot(e.modules.dataTree.parent) : e;
      }
      getFilteredTreeChildren(e) {
        var t = e.modules.dataTree,
          i = [];
        return t.children && (Array.isArray(t.children) || (t.children = this.generateChildren(e)), (this.table.modExists("filter") && this.table.options.dataTreeFilter ? this.table.modules.filter.filter(t.children) : t.children).forEach(e => {
          e instanceof p && i.push(e);
        })), i;
      }
      rowDeleting(e) {
        var t = e.modules.dataTree;
        t && t.children && Array.isArray(t.children) && t.children.forEach(e => {
          e instanceof p && e.wipe();
        });
      }
      rowDelete(e) {
        var t,
          i = e.modules.dataTree.parent;
        i && (!1 !== (t = this.findChildIndex(e, i)) && i.data[this.field].splice(t, 1), i.data[this.field].length || delete i.data[this.field], this.initializeRow(i), this.layoutRow(i)), this.refreshData(!0);
      }
      addTreeChildRow(e, t, i, s) {
        var o = !1;
        "string" == typeof t && (t = JSON.parse(t)), Array.isArray(e.data[this.field]) || (e.data[this.field] = [], e.modules.dataTree.open = this.startOpen(e.getComponent(), e.modules.dataTree.index)), void 0 !== s && !1 !== (o = this.findChildIndex(s, e)) && e.data[this.field].splice(i ? o : o + 1, 0, t), !1 === o && (i ? e.data[this.field].unshift(t) : e.data[this.field].push(t)), this.initializeRow(e), this.layoutRow(e), this.refreshData(!0);
      }
      findChildIndex(e, t) {
        var i = !1;
        return "object" == typeof e ? e instanceof p ? i = e.data : e instanceof m ? i = e._getSelf().data : "undefined" != typeof HTMLElement && e instanceof HTMLElement ? t.modules.dataTree && (i = t.modules.dataTree.children.find(t => t instanceof p && t.element === e)) && (i = i.data) : null === e && (i = !1) : i = void 0 !== e && t.data[this.field].find(t => t.data[this.table.options.index] == e), i && (Array.isArray(t.data[this.field]) && (i = t.data[this.field].indexOf(i)), -1 == i && (i = !1)), i;
      }
      getTreeChildren(e, t, i) {
        var s = e.modules.dataTree,
          o = [];
        return s && s.children && (Array.isArray(s.children) || (s.children = this.generateChildren(e)), s.children.forEach(e => {
          e instanceof p && (o.push(t ? e.getComponent() : e), i && this.getTreeChildren(e, t, i).forEach(e => {
            o.push(e);
          }));
        })), o;
      }
      getChildField() {
        return this.field;
      }
      redrawNeeded(e) {
        return !!this.field && void 0 !== e[this.field] || !!this.elementField && void 0 !== e[this.elementField];
      }
    },
    DownloadModule: ie,
    EditModule: re,
    ExportModule: ce,
    FilterModule: me,
    FormatModule: ge,
    FrozenColumnsModule: class extends M {
      static moduleName = "frozenColumns";
      constructor(e) {
        super(e), this.leftColumns = [], this.rightColumns = [], this.initializationMode = "left", this.active = !1, this.blocked = !0, this.registerColumnOption("frozen");
      }
      reset() {
        this.initializationMode = "left", this.leftColumns = [], this.rightColumns = [], this.active = !1;
      }
      initialize() {
        this.subscribe("cell-layout", this.layoutCell.bind(this)), this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("column-width", this.layout.bind(this)), this.subscribe("row-layout-after", this.layoutRow.bind(this)), this.subscribe("table-layout", this.layout.bind(this)), this.subscribe("columns-loading", this.reset.bind(this)), this.subscribe("column-add", this.reinitializeColumns.bind(this)), this.subscribe("column-deleted", this.reinitializeColumns.bind(this)), this.subscribe("column-hide", this.reinitializeColumns.bind(this)), this.subscribe("column-show", this.reinitializeColumns.bind(this)), this.subscribe("columns-loaded", this.reinitializeColumns.bind(this)), this.subscribe("table-redraw", this.layout.bind(this)), this.subscribe("layout-refreshing", this.blockLayout.bind(this)), this.subscribe("layout-refreshed", this.unblockLayout.bind(this)), this.subscribe("scrollbar-vertical", this.adjustForScrollbar.bind(this));
      }
      blockLayout() {
        this.blocked = !0;
      }
      unblockLayout() {
        this.blocked = !1;
      }
      layoutCell(e) {
        this.layoutElement(e.element, e.column);
      }
      reinitializeColumns() {
        this.reset(), this.table.columnManager.columnsByIndex.forEach(e => {
          this.initializeColumn(e);
        }), this.layout();
      }
      initializeColumn(e) {
        var t = {
          margin: 0,
          edge: !1
        };
        e.isGroup || (this.frozenCheck(e) ? (t.position = this.initializationMode, "left" == this.initializationMode ? this.leftColumns.push(e) : this.rightColumns.unshift(e), this.active = !0, e.modules.frozen = t) : this.initializationMode = "right");
      }
      frozenCheck(e) {
        return e.parent.isGroup && e.definition.frozen && console.warn("Frozen Column Error - Parent column group must be frozen, not individual columns or sub column groups"), e.parent.isGroup ? this.frozenCheck(e.parent) : e.definition.frozen;
      }
      layoutCalcRows() {
        this.table.modExists("columnCalcs") && (this.table.modules.columnCalcs.topInitialized && this.table.modules.columnCalcs.topRow && this.layoutRow(this.table.modules.columnCalcs.topRow), this.table.modules.columnCalcs.botInitialized && this.table.modules.columnCalcs.botRow && this.layoutRow(this.table.modules.columnCalcs.botRow), this.table.modExists("groupRows") && this.layoutGroupCalcs(this.table.modules.groupRows.getGroups()));
      }
      layoutGroupCalcs(e) {
        e.forEach(e => {
          e.calcs.top && this.layoutRow(e.calcs.top), e.calcs.bottom && this.layoutRow(e.calcs.bottom), e.groupList && e.groupList.length && this.layoutGroupCalcs(e.groupList);
        });
      }
      layoutColumnPosition(e) {
        var t = [],
          i = 0,
          s = 0;
        this.leftColumns.forEach((s, o) => {
          if (s.modules.frozen.marginValue = i, s.modules.frozen.margin = s.modules.frozen.marginValue + "px", s.visible && (i += s.getWidth()), o == this.leftColumns.length - 1 ? s.modules.frozen.edge = !0 : s.modules.frozen.edge = !1, s.parent.isGroup) {
            var n = this.getColGroupParentElement(s);
            t.includes(n) || (this.layoutElement(n, s), t.push(n)), n.classList.toggle("tabulator-frozen-left", s.modules.frozen.edge && "left" === s.modules.frozen.position), n.classList.toggle("tabulator-frozen-right", s.modules.frozen.edge && "right" === s.modules.frozen.position);
          } else this.layoutElement(s.getElement(), s);
          e && s.cells.forEach(e => {
            this.layoutElement(e.getElement(!0), s);
          });
        }), this.rightColumns.forEach((t, i) => {
          t.modules.frozen.marginValue = s, t.modules.frozen.margin = t.modules.frozen.marginValue + "px", t.visible && (s += t.getWidth()), i == this.rightColumns.length - 1 ? t.modules.frozen.edge = !0 : t.modules.frozen.edge = !1, t.parent.isGroup ? this.layoutElement(this.getColGroupParentElement(t), t) : this.layoutElement(t.getElement(), t), e && t.cells.forEach(e => {
            this.layoutElement(e.getElement(!0), t);
          });
        });
      }
      getColGroupParentElement(e) {
        return e.parent.isGroup ? this.getColGroupParentElement(e.parent) : e.getElement();
      }
      layout() {
        this.active && !this.blocked && (this.layoutColumnPosition(), this.reinitializeRows(), this.layoutCalcRows());
      }
      reinitializeRows() {
        var e = this.table.rowManager.getVisibleRows(!0);
        this.table.rowManager.getRows().filter(t => !e.includes(t)).forEach(e => {
          e.deinitialize();
        }), e.forEach(e => {
          "row" === e.type && this.layoutRow(e);
        });
      }
      layoutRow(e) {
        "fitDataFill" === this.table.options.layout && this.rightColumns.length && (this.table.rowManager.getTableElement().style.minWidth = "calc(100% - " + this.rightMargin + ")"), this.leftColumns.forEach(t => {
          var i = e.getCell(t);
          i && this.layoutElement(i.getElement(!0), t);
        }), this.rightColumns.forEach(t => {
          var i = e.getCell(t);
          i && this.layoutElement(i.getElement(!0), t);
        });
      }
      layoutElement(e, t) {
        var i;
        t.modules.frozen && e && (e.style.position = "sticky", i = this.table.rtl ? "left" === t.modules.frozen.position ? "right" : "left" : t.modules.frozen.position, e.style[i] = t.modules.frozen.margin, e.classList.add("tabulator-frozen"), e.classList.toggle("tabulator-frozen-left", t.modules.frozen.edge && "left" === t.modules.frozen.position), e.classList.toggle("tabulator-frozen-right", t.modules.frozen.edge && "right" === t.modules.frozen.position));
      }
      adjustForScrollbar(e) {
        this.rightColumns.length && (this.table.columnManager.getContentsElement().style.width = "calc(100% - " + e + "px)");
      }
      getFrozenColumns() {
        return this.leftColumns.concat(this.rightColumns);
      }
      _calcSpace(e, t) {
        var i = 0;
        for (let s = 0; s < t; s++) e[s].visible && (i += e[s].getWidth());
        return i;
      }
    },
    FrozenRowsModule: class extends M {
      static moduleName = "frozenRows";
      constructor(e) {
        super(e), this.topElement = document.createElement("div"), this.rows = [], this.registerComponentFunction("row", "freeze", this.freezeRow.bind(this)), this.registerComponentFunction("row", "unfreeze", this.unfreezeRow.bind(this)), this.registerComponentFunction("row", "isFrozen", this.isRowFrozen.bind(this)), this.registerTableOption("frozenRowsField", "id"), this.registerTableOption("frozenRows", !1);
      }
      initialize() {
        var e = document.createDocumentFragment();
        this.rows = [], this.topElement.classList.add("tabulator-frozen-rows-holder"), e.appendChild(document.createElement("br")), e.appendChild(this.topElement), this.table.columnManager.getContentsElement().insertBefore(e, this.table.columnManager.headersElement.nextSibling), this.subscribe("row-deleting", this.detachRow.bind(this)), this.subscribe("rows-visible", this.visibleRows.bind(this)), this.registerDisplayHandler(this.getRows.bind(this), 10), this.table.options.frozenRows && (this.subscribe("data-processed", this.initializeRows.bind(this)), this.subscribe("row-added", this.initializeRow.bind(this)), this.subscribe("table-redrawing", this.resizeHolderWidth.bind(this)), this.subscribe("column-resized", this.resizeHolderWidth.bind(this)), this.subscribe("column-show", this.resizeHolderWidth.bind(this)), this.subscribe("column-hide", this.resizeHolderWidth.bind(this))), this.resizeHolderWidth();
      }
      resizeHolderWidth() {
        this.topElement.style.minWidth = this.table.columnManager.headersElement.offsetWidth + "px";
      }
      initializeRows() {
        this.table.rowManager.getRows().forEach(e => {
          this.initializeRow(e);
        });
      }
      initializeRow(e) {
        var t = this.table.options.frozenRows,
          i = typeof t;
        "number" === i ? e.getPosition() && e.getPosition() + this.rows.length <= t && this.freezeRow(e) : "function" === i ? t.call(this.table, e.getComponent()) && this.freezeRow(e) : Array.isArray(t) && t.includes(e.data[this.options("frozenRowsField")]) && this.freezeRow(e);
      }
      isRowFrozen(e) {
        return this.rows.indexOf(e) > -1;
      }
      isFrozen() {
        return !!this.rows.length;
      }
      visibleRows(e, t) {
        return this.rows.forEach(e => {
          t.push(e);
        }), t;
      }
      getRows(e) {
        var t = e.slice(0);
        return this.rows.forEach(function (e) {
          var i = t.indexOf(e);
          i > -1 && t.splice(i, 1);
        }), t;
      }
      freezeRow(e) {
        e.modules.frozen ? console.warn("Freeze Error - Row is already frozen") : (e.modules.frozen = !0, this.topElement.appendChild(e.getElement()), e.initialize(), e.normalizeHeight(), this.rows.push(e), this.refreshData(!1, "display"), this.table.rowManager.adjustTableSize(), this.styleRows());
      }
      unfreezeRow(e) {
        e.modules.frozen ? (e.modules.frozen = !1, this.detachRow(e), this.table.rowManager.adjustTableSize(), this.refreshData(!1, "display"), this.rows.length && this.styleRows()) : console.warn("Freeze Error - Row is already unfrozen");
      }
      detachRow(e) {
        var t = this.rows.indexOf(e);
        if (t > -1) {
          var i = e.getElement();
          i.parentNode && i.parentNode.removeChild(i), this.rows.splice(t, 1);
        }
      }
      styleRows(e) {
        this.rows.forEach((e, t) => {
          this.table.rowManager.styleRow(e, t);
        });
      }
    },
    GroupRowsModule: class extends M {
      static moduleName = "groupRows";
      constructor(e) {
        super(e), this.groupIDLookups = !1, this.startOpen = [function () {
          return !1;
        }], this.headerGenerator = [function () {
          return "";
        }], this.groupList = [], this.allowedValues = !1, this.groups = {}, this.displayHandler = this.getRows.bind(this), this.blockRedraw = !1, this.registerTableOption("groupBy", !1), this.registerTableOption("groupStartOpen", !0), this.registerTableOption("groupValues", !1), this.registerTableOption("groupUpdateOnCellEdit", !1), this.registerTableOption("groupHeader", !1), this.registerTableOption("groupHeaderPrint", null), this.registerTableOption("groupHeaderClipboard", null), this.registerTableOption("groupHeaderHtmlOutput", null), this.registerTableOption("groupHeaderDownload", null), this.registerTableOption("groupToggleElement", "arrow"), this.registerTableOption("groupClosedShowCalcs", !1), this.registerTableFunction("setGroupBy", this.setGroupBy.bind(this)), this.registerTableFunction("setGroupValues", this.setGroupValues.bind(this)), this.registerTableFunction("setGroupStartOpen", this.setGroupStartOpen.bind(this)), this.registerTableFunction("setGroupHeader", this.setGroupHeader.bind(this)), this.registerTableFunction("getGroups", this.userGetGroups.bind(this)), this.registerTableFunction("getGroupedData", this.userGetGroupedData.bind(this)), this.registerComponentFunction("row", "getGroup", this.rowGetGroup.bind(this));
      }
      initialize() {
        this.subscribe("table-destroy", this._blockRedrawing.bind(this)), this.subscribe("rows-wipe", this._blockRedrawing.bind(this)), this.subscribe("rows-wiped", this._restore_redrawing.bind(this)), this.table.options.groupBy && (this.table.options.groupUpdateOnCellEdit && (this.subscribe("cell-value-updated", this.cellUpdated.bind(this)), this.subscribe("row-data-changed", this.reassignRowToGroup.bind(this), 0)), this.subscribe("table-built", this.configureGroupSetup.bind(this)), this.subscribe("row-deleting", this.rowDeleting.bind(this)), this.subscribe("row-deleted", this.rowsUpdated.bind(this)), this.subscribe("scroll-horizontal", this.scrollHeaders.bind(this)), this.subscribe("rows-wipe", this.wipe.bind(this)), this.subscribe("rows-added", this.rowsUpdated.bind(this)), this.subscribe("row-moving", this.rowMoving.bind(this)), this.subscribe("row-adding-index", this.rowAddingIndex.bind(this)), this.subscribe("rows-sample", this.rowSample.bind(this)), this.subscribe("render-virtual-fill", this.virtualRenderFill.bind(this)), this.subscribe("table-layout", this.virtualRenderFill.bind(this)), this.registerDisplayHandler(this.displayHandler, 20), this.initialized = !0);
      }
      _blockRedrawing() {
        this.blockRedraw = !0;
      }
      _restore_redrawing() {
        this.blockRedraw = !1;
      }
      configureGroupSetup() {
        if (this.table.options.groupBy) {
          var e = this.table.options.groupBy,
            t = this.table.options.groupStartOpen,
            i = this.table.options.groupHeader;
          if (this.allowedValues = this.table.options.groupValues, Array.isArray(e) && Array.isArray(i) && e.length > i.length && console.warn("Error creating group headers, groupHeader array is shorter than groupBy array"), this.headerGenerator = [function () {
            return "";
          }], this.startOpen = [function () {
            return !1;
          }], this.langBind("groups|item", (e, t) => {
            this.headerGenerator[0] = (i, s, o) => (void 0 === i ? "" : i) + "<span>(" + s + " " + (1 === s ? e : t.groups.items) + ")</span>";
          }), this.groupIDLookups = [], e) this.table.modExists("columnCalcs") && "table" != this.table.options.columnCalcs && "both" != this.table.options.columnCalcs && this.table.modules.columnCalcs.removeCalcs();else if (this.table.modExists("columnCalcs") && "group" != this.table.options.columnCalcs) this.table.columnManager.getRealColumns().forEach(e => {
            e.definition.topCalc && this.table.modules.columnCalcs.initializeTopRow(), e.definition.bottomCalc && this.table.modules.columnCalcs.initializeBottomRow();
          });
          Array.isArray(e) || (e = [e]), e.forEach((e, t) => {
            var i, s;
            i = "function" == typeof e ? e : (s = this.table.columnManager.getColumnByField(e)) ? function (e) {
              return s.getFieldValue(e);
            } : function (t) {
              return t[e];
            }, this.groupIDLookups.push({
              field: "function" != typeof e && e,
              func: i,
              values: !!this.allowedValues && this.allowedValues[t]
            });
          }), t && (Array.isArray(t) || (t = [t]), t.forEach(e => {}), this.startOpen = t), i && (this.headerGenerator = Array.isArray(i) ? i : [i]);
        } else this.groupList = [], this.groups = {};
      }
      rowSample(e, t) {
        if (this.table.options.groupBy) {
          var i = this.getGroups(!1)[0];
          t.push(i.getRows(!1)[0]);
        }
        return t;
      }
      virtualRenderFill() {
        const e = this.layoutMode();
        "fitDataFill" !== e && "fitDataStretch" !== e && "fitColumns" !== e || (this.table.rowManager.tableElement.style.minWidth = this.table.columnManager.getWidth() + "px");
      }
      rowAddingIndex(e, t, i) {
        if (this.table.options.groupBy) {
          this.assignRowToGroup(e);
          var s = e.modules.group.rows;
          return s.length > 1 && (!t || t && -1 == s.indexOf(t) ? i ? s[0] !== e && (t = s[0], this.table.rowManager.moveRowInArray(e.modules.group.rows, e, t, !i)) : s[s.length - 1] !== e && (t = s[s.length - 1], this.table.rowManager.moveRowInArray(e.modules.group.rows, e, t, !i)) : this.table.rowManager.moveRowInArray(e.modules.group.rows, e, t, !i)), t;
        }
      }
      trackChanges() {
        this.dispatch("group-changed");
      }
      setGroupBy(e) {
        this.table.options.groupBy = e, this.initialized || this.initialize(), this.configureGroupSetup(), !e && this.table.modExists("columnCalcs") && !0 === this.table.options.columnCalcs && this.table.modules.columnCalcs.reinitializeCalcs(), this.refreshData(), this.trackChanges();
      }
      setGroupValues(e) {
        this.table.options.groupValues = e, this.configureGroupSetup(), this.refreshData(), this.trackChanges();
      }
      setGroupStartOpen(e) {
        this.table.options.groupStartOpen = e, this.configureGroupSetup(), this.table.options.groupBy ? (this.refreshData(), this.trackChanges()) : console.warn("Grouping Update - cant refresh view, no groups have been set");
      }
      setGroupHeader(e) {
        this.table.options.groupHeader = e, this.configureGroupSetup(), this.table.options.groupBy ? (this.refreshData(), this.trackChanges()) : console.warn("Grouping Update - cant refresh view, no groups have been set");
      }
      userGetGroups(e) {
        return this.getGroups(!0);
      }
      userGetGroupedData() {
        return this.table.options.groupBy ? this.getGroupedData() : this.getData();
      }
      rowGetGroup(e) {
        return !!e.modules.group && e.modules.group.getComponent();
      }
      rowMoving(e, t, i) {
        if (this.table.options.groupBy) {
          !i && t instanceof fe && (t = this.table.rowManager.prevDisplayRow(e) || t);
          var s = t instanceof fe ? t : t.modules.group,
            o = e instanceof fe ? e : e.modules.group;
          s === o ? this.table.rowManager.moveRowInArray(s.rows, e, t, i) : (o && o.removeRow(e), s.insertRow(e, t, i));
        }
      }
      rowDeleting(e) {
        this.table.options.groupBy && e.modules.group && e.modules.group.removeRow(e);
      }
      rowsUpdated(e) {
        this.table.options.groupBy && this.updateGroupRows(!0);
      }
      cellUpdated(e) {
        this.table.options.groupBy && this.reassignRowToGroup(e.row);
      }
      getRows(e) {
        return this.table.options.groupBy && this.groupIDLookups.length ? (this.dispatchExternal("dataGrouping"), this.generateGroups(e), this.subscribedExternal("dataGrouped") && this.dispatchExternal("dataGrouped", this.getGroups(!0)), this.updateGroupRows()) : e.slice(0);
      }
      getGroups(e) {
        var t = [];
        return this.groupList.forEach(function (i) {
          t.push(e ? i.getComponent() : i);
        }), t;
      }
      getChildGroups(e) {
        var t = [];
        return e || (e = this), e.groupList.forEach(e => {
          e.groupList.length ? t = t.concat(this.getChildGroups(e)) : t.push(e);
        }), t;
      }
      wipe() {
        this.table.options.groupBy && (this.groupList.forEach(function (e) {
          e.wipe();
        }), this.groupList = [], this.groups = {});
      }
      pullGroupListData(e) {
        var t = [];
        return e.forEach(e => {
          var i = {
              level: 0,
              rowCount: 0,
              headerContent: ""
            },
            s = [];
          e.hasSubGroups ? (s = this.pullGroupListData(e.groupList), i.level = e.level, i.rowCount = s.length - e.groupList.length, i.headerContent = e.generator(e.key, i.rowCount, e.rows, e), t.push(i), t = t.concat(s)) : (i.level = e.level, i.headerContent = e.generator(e.key, e.rows.length, e.rows, e), i.rowCount = e.getRows().length, t.push(i), e.getRows().forEach(e => {
            t.push(e.getData("data"));
          }));
        }), t;
      }
      getGroupedData() {
        return this.pullGroupListData(this.groupList);
      }
      getRowGroup(e) {
        var t = !1;
        return this.options("dataTree") && (e = this.table.modules.dataTree.getTreeParentRoot(e)), this.groupList.forEach(i => {
          var s = i.getRowGroup(e);
          s && (t = s);
        }), t;
      }
      countGroups() {
        return this.groupList.length;
      }
      generateGroups(e) {
        var t = this.groups;
        this.groups = {}, this.groupList = [], this.allowedValues && this.allowedValues[0] ? (this.allowedValues[0].forEach(e => {
          this.createGroup(e, 0, t);
        }), e.forEach(e => {
          this.assignRowToExistingGroup(e, t);
        })) : e.forEach(e => {
          this.assignRowToGroup(e, t);
        }), Object.values(t).forEach(e => {
          e.wipe(!0);
        });
      }
      createGroup(e, t, i) {
        var s,
          o = t + "_" + e;
        i = i || [], s = new fe(this, !1, t, e, this.groupIDLookups[0].field, this.headerGenerator[0], i[o]), this.groups[o] = s, this.groupList.push(s);
      }
      assignRowToExistingGroup(e, t) {
        var i = "0_" + this.groupIDLookups[0].func(e.getData());
        this.groups[i] && this.groups[i].addRow(e);
      }
      assignRowToGroup(e, t) {
        var i = this.groupIDLookups[0].func(e.getData()),
          s = !this.groups["0_" + i];
        return s && this.createGroup(i, 0, t), this.groups["0_" + i].addRow(e), !s;
      }
      reassignRowToGroup(e) {
        if ("row" === e.type) {
          var t = e.modules.group,
            i = t.getPath(),
            s = this.getExpectedPath(e);
          i.length == s.length && i.every((e, t) => e === s[t]) || (t.removeRow(e), this.assignRowToGroup(e, this.groups), this.refreshData(!0));
        }
      }
      getExpectedPath(e) {
        var t = [],
          i = e.getData();
        return this.groupIDLookups.forEach(e => {
          t.push(e.func(i));
        }), t;
      }
      updateGroupRows(e) {
        var t = [];
        return this.blockRedraw || (this.groupList.forEach(e => {
          t = t.concat(e.getHeadersAndRows());
        }), e && this.refreshData(!0)), t;
      }
      scrollHeaders(e) {
        this.table.options.groupBy && ("virtual" === this.table.options.renderHorizontal && (e -= this.table.columnManager.renderer.vDomPadLeft), e += "px", this.groupList.forEach(t => {
          t.scrollHeader(e);
        }));
      }
      removeGroup(e) {
        var t,
          i = e.level + "_" + e.key;
        this.groups[i] && (delete this.groups[i], (t = this.groupList.indexOf(e)) > -1 && this.groupList.splice(t, 1));
      }
      checkBasicModeGroupHeaderWidth() {
        var e = this.table.rowManager.tableElement,
          t = !0;
        this.table.rowManager.getDisplayRows().forEach((i, s) => {
          this.table.rowManager.styleRow(i, s), e.appendChild(i.getElement()), i.initialize(!0), "group" !== i.type && (t = !1);
        }), e.style.minWidth = t ? this.table.columnManager.getWidth() + "px" : "";
      }
    },
    HistoryModule: Ee,
    HtmlTableImportModule: class extends M {
      static moduleName = "htmlTableImport";
      constructor(e) {
        super(e), this.fieldIndex = [], this.hasIndex = !1;
      }
      initialize() {
        this.tableElementCheck();
      }
      tableElementCheck() {
        this.table.originalElement && "TABLE" === this.table.originalElement.tagName && (this.table.originalElement.childNodes.length ? this.parseTable() : console.warn("Unable to parse data from empty table tag, Tabulator should be initialized on a div tag unless importing data from a table element."));
      }
      parseTable() {
        var e = this.table.originalElement,
          t = this.table.options,
          i = e.getElementsByTagName("th"),
          s = e.getElementsByTagName("tbody")[0],
          o = [];
        this.hasIndex = !1, this.dispatchExternal("htmlImporting"), s = s ? s.getElementsByTagName("tr") : [], this._extractOptions(e, t), i.length ? this._extractHeaders(i, s) : this._generateBlankHeaders(i, s);
        for (var n = 0; n < s.length; n++) {
          var r = s[n].getElementsByTagName("td"),
            a = {};
          this.hasIndex || (a[t.index] = n);
          for (var l = 0; l < r.length; l++) {
            var h = r[l];
            void 0 !== this.fieldIndex[l] && (a[this.fieldIndex[l]] = h.innerHTML);
          }
          o.push(a);
        }
        t.data = o, this.dispatchExternal("htmlImported");
      }
      _extractOptions(e, t, i) {
        var s = e.attributes,
          o = i ? Object.keys(i) : Object.keys(t),
          n = {};
        for (var r in o.forEach(e => {
          n[e.toLowerCase()] = e;
        }), s) {
          var a,
            l = s[r];
          l && "object" == typeof l && l.name && 0 === l.name.indexOf("tabulator-") && (a = l.name.replace("tabulator-", ""), void 0 !== n[a] && (t[n[a]] = this._attribValue(l.value)));
        }
      }
      _attribValue(e) {
        return "true" === e || "false" !== e && e;
      }
      _findCol(e) {
        return this.table.options.columns.find(t => t.title === e) || !1;
      }
      _extractHeaders(e, t) {
        for (var i = 0; i < e.length; i++) {
          var s,
            o = e[i],
            n = !1,
            r = this._findCol(o.textContent);
          r ? n = !0 : r = {
            title: o.textContent.trim()
          }, r.field || (r.field = o.textContent.trim().toLowerCase().replaceAll(" ", "_")), (s = o.getAttribute("width")) && !r.width && (r.width = s), this._extractOptions(o, r, this.table.columnManager.optionsList.registeredDefaults), this.fieldIndex[i] = r.field, r.field == this.table.options.index && (this.hasIndex = !0), n || this.table.options.columns.push(r);
        }
      }
      _generateBlankHeaders(e, t) {
        for (var i = 0; i < e.length; i++) {
          var s = e[i],
            o = {
              title: "",
              field: "col" + i
            };
          this.fieldIndex[i] = o.field;
          var n = s.getAttribute("width");
          n && (o.width = n), this.table.options.columns.push(o);
        }
      }
    },
    ImportModule: Re,
    InteractionModule: class extends M {
      static moduleName = "interaction";
      constructor(e) {
        super(e), this.eventMap = {
          rowClick: "row-click",
          rowDblClick: "row-dblclick",
          rowContext: "row-contextmenu",
          rowMouseEnter: "row-mouseenter",
          rowMouseLeave: "row-mouseleave",
          rowMouseOver: "row-mouseover",
          rowMouseOut: "row-mouseout",
          rowMouseMove: "row-mousemove",
          rowMouseDown: "row-mousedown",
          rowMouseUp: "row-mouseup",
          rowTap: "row",
          rowDblTap: "row",
          rowTapHold: "row",
          cellClick: "cell-click",
          cellDblClick: "cell-dblclick",
          cellContext: "cell-contextmenu",
          cellMouseEnter: "cell-mouseenter",
          cellMouseLeave: "cell-mouseleave",
          cellMouseOver: "cell-mouseover",
          cellMouseOut: "cell-mouseout",
          cellMouseMove: "cell-mousemove",
          cellMouseDown: "cell-mousedown",
          cellMouseUp: "cell-mouseup",
          cellTap: "cell",
          cellDblTap: "cell",
          cellTapHold: "cell",
          headerClick: "column-click",
          headerDblClick: "column-dblclick",
          headerContext: "column-contextmenu",
          headerMouseEnter: "column-mouseenter",
          headerMouseLeave: "column-mouseleave",
          headerMouseOver: "column-mouseover",
          headerMouseOut: "column-mouseout",
          headerMouseMove: "column-mousemove",
          headerMouseDown: "column-mousedown",
          headerMouseUp: "column-mouseup",
          headerTap: "column",
          headerDblTap: "column",
          headerTapHold: "column",
          groupClick: "group-click",
          groupDblClick: "group-dblclick",
          groupContext: "group-contextmenu",
          groupMouseEnter: "group-mouseenter",
          groupMouseLeave: "group-mouseleave",
          groupMouseOver: "group-mouseover",
          groupMouseOut: "group-mouseout",
          groupMouseMove: "group-mousemove",
          groupMouseDown: "group-mousedown",
          groupMouseUp: "group-mouseup",
          groupTap: "group",
          groupDblTap: "group",
          groupTapHold: "group"
        }, this.subscribers = {}, this.touchSubscribers = {}, this.columnSubscribers = {}, this.touchWatchers = {
          row: {
            tap: null,
            tapDbl: null,
            tapHold: null
          },
          cell: {
            tap: null,
            tapDbl: null,
            tapHold: null
          },
          column: {
            tap: null,
            tapDbl: null,
            tapHold: null
          },
          group: {
            tap: null,
            tapDbl: null,
            tapHold: null
          }
        }, this.registerColumnOption("headerClick"), this.registerColumnOption("headerDblClick"), this.registerColumnOption("headerContext"), this.registerColumnOption("headerMouseEnter"), this.registerColumnOption("headerMouseLeave"), this.registerColumnOption("headerMouseOver"), this.registerColumnOption("headerMouseOut"), this.registerColumnOption("headerMouseMove"), this.registerColumnOption("headerMouseDown"), this.registerColumnOption("headerMouseUp"), this.registerColumnOption("headerTap"), this.registerColumnOption("headerDblTap"), this.registerColumnOption("headerTapHold"), this.registerColumnOption("cellClick"), this.registerColumnOption("cellDblClick"), this.registerColumnOption("cellContext"), this.registerColumnOption("cellMouseEnter"), this.registerColumnOption("cellMouseLeave"), this.registerColumnOption("cellMouseOver"), this.registerColumnOption("cellMouseOut"), this.registerColumnOption("cellMouseMove"), this.registerColumnOption("cellMouseDown"), this.registerColumnOption("cellMouseUp"), this.registerColumnOption("cellTap"), this.registerColumnOption("cellDblTap"), this.registerColumnOption("cellTapHold");
      }
      initialize() {
        this.initializeExternalEvents(), this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("cell-dblclick", this.cellContentsSelectionFixer.bind(this)), this.subscribe("scroll-horizontal", this.clearTouchWatchers.bind(this)), this.subscribe("scroll-vertical", this.clearTouchWatchers.bind(this));
      }
      clearTouchWatchers() {
        Object.values(this.touchWatchers).forEach(e => {
          clearTimeout(e.tapDbl), clearTimeout(e.tapHold);
          for (let t in e) e[t] = null;
        });
      }
      cellContentsSelectionFixer(e, t) {
        var i;
        if (!this.table.modExists("edit") || this.table.modules.edit.currentCell !== t) {
          e.preventDefault();
          try {
            document.selection ? ((i = document.body.createTextRange()).moveToElementText(t.getElement()), i.select()) : window.getSelection && ((i = document.createRange()).selectNode(t.getElement()), window.getSelection().removeAllRanges(), window.getSelection().addRange(i));
          } catch (e) {}
        }
      }
      initializeExternalEvents() {
        for (let e in this.eventMap) this.subscriptionChangeExternal(e, this.subscriptionChanged.bind(this, e));
      }
      subscriptionChanged(e, t) {
        t ? this.subscribers[e] || (this.eventMap[e].includes("-") ? (this.subscribers[e] = this.handle.bind(this, e), this.subscribe(this.eventMap[e], this.subscribers[e])) : this.subscribeTouchEvents(e)) : this.eventMap[e].includes("-") ? !this.subscribers[e] || this.columnSubscribers[e] || this.subscribedExternal(e) || (this.unsubscribe(this.eventMap[e], this.subscribers[e]), delete this.subscribers[e]) : this.unsubscribeTouchEvents(e);
      }
      subscribeTouchEvents(e) {
        var t = this.eventMap[e];
        this.touchSubscribers[t + "-touchstart"] || (this.touchSubscribers[t + "-touchstart"] = this.handleTouch.bind(this, t, "start"), this.touchSubscribers[t + "-touchend"] = this.handleTouch.bind(this, t, "end"), this.subscribe(t + "-touchstart", this.touchSubscribers[t + "-touchstart"]), this.subscribe(t + "-touchend", this.touchSubscribers[t + "-touchend"])), this.subscribers[e] = !0;
      }
      unsubscribeTouchEvents(e) {
        var t = !0,
          i = this.eventMap[e];
        if (this.subscribers[e] && !this.subscribedExternal(e)) {
          delete this.subscribers[e];
          for (let e in this.eventMap) this.eventMap[e] === i && this.subscribers[e] && (t = !1);
          t && (this.unsubscribe(i + "-touchstart", this.touchSubscribers[i + "-touchstart"]), this.unsubscribe(i + "-touchend", this.touchSubscribers[i + "-touchend"]), delete this.touchSubscribers[i + "-touchstart"], delete this.touchSubscribers[i + "-touchend"]);
        }
      }
      initializeColumn(e) {
        var t = e.definition;
        for (let i in this.eventMap) t[i] && (this.subscriptionChanged(i, !0), this.columnSubscribers[i] || (this.columnSubscribers[i] = []), this.columnSubscribers[i].push(e));
      }
      handle(e, t, i) {
        this.dispatchEvent(e, t, i);
      }
      handleTouch(e, t, i, s) {
        var o = this.touchWatchers[e];
        switch ("column" === e && (e = "header"), t) {
          case "start":
            o.tap = !0, clearTimeout(o.tapHold), o.tapHold = setTimeout(() => {
              clearTimeout(o.tapHold), o.tapHold = null, o.tap = null, clearTimeout(o.tapDbl), o.tapDbl = null, this.dispatchEvent(e + "TapHold", i, s);
            }, 1e3);
            break;
          case "end":
            o.tap && (o.tap = null, this.dispatchEvent(e + "Tap", i, s)), o.tapDbl ? (clearTimeout(o.tapDbl), o.tapDbl = null, this.dispatchEvent(e + "DblTap", i, s)) : o.tapDbl = setTimeout(() => {
              clearTimeout(o.tapDbl), o.tapDbl = null;
            }, 300), clearTimeout(o.tapHold), o.tapHold = null;
        }
      }
      dispatchEvent(e, t, i) {
        var s,
          o = i.getComponent();
        this.columnSubscribers[e] && (i instanceof n ? s = i.column.definition[e] : i instanceof r && (s = i.definition[e]), s && s(t, o)), this.dispatchExternal(e, t, o);
      }
    },
    KeybindingsModule: ke,
    MenuModule: class extends M {
      static moduleName = "menu";
      constructor(e) {
        super(e), this.menuContainer = null, this.nestedMenuBlock = !1, this.currentComponent = null, this.rootPopup = null, this.columnSubscribers = {}, this.registerTableOption("rowContextMenu", !1), this.registerTableOption("rowClickMenu", !1), this.registerTableOption("rowDblClickMenu", !1), this.registerTableOption("groupContextMenu", !1), this.registerTableOption("groupClickMenu", !1), this.registerTableOption("groupDblClickMenu", !1), this.registerColumnOption("headerContextMenu"), this.registerColumnOption("headerClickMenu"), this.registerColumnOption("headerDblClickMenu"), this.registerColumnOption("headerMenu"), this.registerColumnOption("headerMenuIcon"), this.registerColumnOption("contextMenu"), this.registerColumnOption("clickMenu"), this.registerColumnOption("dblClickMenu");
      }
      initialize() {
        this.deprecatedOptionsCheck(), this.initializeRowWatchers(), this.initializeGroupWatchers(), this.subscribe("column-init", this.initializeColumn.bind(this));
      }
      deprecatedOptionsCheck() {}
      initializeRowWatchers() {
        this.table.options.rowContextMenu && (this.subscribe("row-contextmenu", this.loadMenuEvent.bind(this, this.table.options.rowContextMenu)), this.table.on("rowTapHold", this.loadMenuEvent.bind(this, this.table.options.rowContextMenu))), this.table.options.rowClickMenu && this.subscribe("row-click", this.loadMenuEvent.bind(this, this.table.options.rowClickMenu)), this.table.options.rowDblClickMenu && this.subscribe("row-dblclick", this.loadMenuEvent.bind(this, this.table.options.rowDblClickMenu));
      }
      initializeGroupWatchers() {
        this.table.options.groupContextMenu && (this.subscribe("group-contextmenu", this.loadMenuEvent.bind(this, this.table.options.groupContextMenu)), this.table.on("groupTapHold", this.loadMenuEvent.bind(this, this.table.options.groupContextMenu))), this.table.options.groupClickMenu && this.subscribe("group-click", this.loadMenuEvent.bind(this, this.table.options.groupClickMenu)), this.table.options.groupDblClickMenu && this.subscribe("group-dblclick", this.loadMenuEvent.bind(this, this.table.options.groupDblClickMenu));
      }
      initializeColumn(e) {
        var t = e.definition;
        t.headerContextMenu && !this.columnSubscribers.headerContextMenu && (this.columnSubscribers.headerContextMenu = this.loadMenuTableColumnEvent.bind(this, "headerContextMenu"), this.subscribe("column-contextmenu", this.columnSubscribers.headerContextMenu), this.table.on("headerTapHold", this.loadMenuTableColumnEvent.bind(this, "headerContextMenu"))), t.headerClickMenu && !this.columnSubscribers.headerClickMenu && (this.columnSubscribers.headerClickMenu = this.loadMenuTableColumnEvent.bind(this, "headerClickMenu"), this.subscribe("column-click", this.columnSubscribers.headerClickMenu)), t.headerDblClickMenu && !this.columnSubscribers.headerDblClickMenu && (this.columnSubscribers.headerDblClickMenu = this.loadMenuTableColumnEvent.bind(this, "headerDblClickMenu"), this.subscribe("column-dblclick", this.columnSubscribers.headerDblClickMenu)), t.headerMenu && this.initializeColumnHeaderMenu(e), t.contextMenu && !this.columnSubscribers.contextMenu && (this.columnSubscribers.contextMenu = this.loadMenuTableCellEvent.bind(this, "contextMenu"), this.subscribe("cell-contextmenu", this.columnSubscribers.contextMenu), this.table.on("cellTapHold", this.loadMenuTableCellEvent.bind(this, "contextMenu"))), t.clickMenu && !this.columnSubscribers.clickMenu && (this.columnSubscribers.clickMenu = this.loadMenuTableCellEvent.bind(this, "clickMenu"), this.subscribe("cell-click", this.columnSubscribers.clickMenu)), t.dblClickMenu && !this.columnSubscribers.dblClickMenu && (this.columnSubscribers.dblClickMenu = this.loadMenuTableCellEvent.bind(this, "dblClickMenu"), this.subscribe("cell-dblclick", this.columnSubscribers.dblClickMenu));
      }
      initializeColumnHeaderMenu(e) {
        var t,
          i = e.definition.headerMenuIcon;
        (t = document.createElement("span")).classList.add("tabulator-header-popup-button"), i ? ("function" == typeof i && (i = i(e.getComponent())), i instanceof HTMLElement ? t.appendChild(i) : t.innerHTML = i) : t.innerHTML = "&vellip;", t.addEventListener("click", t => {
          t.stopPropagation(), t.preventDefault(), this.loadMenuEvent(e.definition.headerMenu, t, e);
        }), e.titleElement.insertBefore(t, e.titleElement.firstChild);
      }
      loadMenuTableCellEvent(e, t, i) {
        i._cell && (i = i._cell), i.column.definition[e] && this.loadMenuEvent(i.column.definition[e], t, i);
      }
      loadMenuTableColumnEvent(e, t, i) {
        i._column && (i = i._column), i.definition[e] && this.loadMenuEvent(i.definition[e], t, i);
      }
      loadMenuEvent(e, t, i) {
        i._group ? i = i._group : i._row && (i = i._row), e = "function" == typeof e ? e.call(this.table, t, i.getComponent()) : e, this.loadMenu(t, i, e);
      }
      loadMenu(e, t, i, s, o) {
        var n,
          r = !(e instanceof MouseEvent),
          a = document.createElement("div");
        if (a.classList.add("tabulator-menu"), r || e.preventDefault(), i && i.length) {
          if (s) n = o.child(a);else {
            if (this.nestedMenuBlock) {
              if (this.rootPopup) return;
            } else this.nestedMenuBlock = setTimeout(() => {
              this.nestedMenuBlock = !1;
            }, 100);
            this.rootPopup && this.rootPopup.hide(), this.rootPopup = n = this.popup(a);
          }
          i.forEach(e => {
            var i = document.createElement("div"),
              s = e.label,
              o = e.disabled;
            e.separator ? i.classList.add("tabulator-menu-separator") : (i.classList.add("tabulator-menu-item"), "function" == typeof s && (s = s.call(this.table, t.getComponent())), s instanceof Node ? i.appendChild(s) : i.innerHTML = s, "function" == typeof o && (o = o.call(this.table, t.getComponent())), o ? (i.classList.add("tabulator-menu-item-disabled"), i.addEventListener("click", e => {
              e.stopPropagation();
            })) : e.menu && e.menu.length ? i.addEventListener("click", s => {
              s.stopPropagation(), this.loadMenu(s, t, e.menu, i, n);
            }) : e.action && i.addEventListener("click", i => {
              e.action(i, t.getComponent());
            }), e.menu && e.menu.length && i.classList.add("tabulator-menu-item-submenu")), a.appendChild(i);
          }), a.addEventListener("click", e => {
            this.rootPopup && this.rootPopup.hide();
          }), n.show(s || e), n === this.rootPopup && (this.rootPopup.hideOnBlur(() => {
            this.rootPopup = null, this.currentComponent && (this.dispatch("menu-closed", i, n), this.dispatchExternal("menuClosed", this.currentComponent.getComponent()), this.currentComponent = null);
          }), this.currentComponent = t, this.dispatch("menu-opened", i, n), this.dispatchExternal("menuOpened", t.getComponent()));
        }
      }
    },
    MoveColumnsModule: class extends M {
      static moduleName = "moveColumn";
      constructor(e) {
        super(e), this.placeholderElement = this.createPlaceholderElement(), this.hoverElement = !1, this.checkTimeout = !1, this.checkPeriod = 250, this.moving = !1, this.toCol = !1, this.toColAfter = !1, this.startX = 0, this.autoScrollMargin = 40, this.autoScrollStep = 5, this.autoScrollTimeout = !1, this.touchMove = !1, this.moveHover = this.moveHover.bind(this), this.endMove = this.endMove.bind(this), this.registerTableOption("movableColumns", !1);
      }
      createPlaceholderElement() {
        var e = document.createElement("div");
        return e.classList.add("tabulator-col"), e.classList.add("tabulator-col-placeholder"), e;
      }
      initialize() {
        this.table.options.movableColumns && (this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("alert-show", this.abortMove.bind(this)));
      }
      abortMove() {
        clearTimeout(this.checkTimeout);
      }
      initializeColumn(e) {
        var t,
          i = this,
          s = {};
        e.modules.frozen || e.isGroup || e.isRowHeader || (t = e.getElement(), s.mousemove = function (s) {
          e.parent === i.moving.parent && ((i.touchMove ? s.touches[0].pageX : s.pageX) - a.elOffset(t).left + i.table.columnManager.contentsElement.scrollLeft > e.getWidth() / 2 ? i.toCol === e && i.toColAfter || (t.parentNode.insertBefore(i.placeholderElement, t.nextSibling), i.moveColumn(e, !0)) : (i.toCol !== e || i.toColAfter) && (t.parentNode.insertBefore(i.placeholderElement, t), i.moveColumn(e, !1)));
        }.bind(i), t.addEventListener("mousedown", function (t) {
          i.touchMove = !1, 1 === t.which && (i.checkTimeout = setTimeout(function () {
            i.startMove(t, e);
          }, i.checkPeriod));
        }), t.addEventListener("mouseup", function (e) {
          1 === e.which && i.checkTimeout && clearTimeout(i.checkTimeout);
        }), i.bindTouchEvents(e)), e.modules.moveColumn = s;
      }
      bindTouchEvents(e) {
        var t,
          i,
          s,
          o,
          n,
          r,
          a = e.getElement(),
          l = !1;
        a.addEventListener("touchstart", a => {
          this.checkTimeout = setTimeout(() => {
            this.touchMove = !0, t = e.nextColumn(), s = t ? t.getWidth() / 2 : 0, i = e.prevColumn(), o = i ? i.getWidth() / 2 : 0, n = 0, r = 0, l = !1, this.startMove(a, e);
          }, this.checkPeriod);
        }, {
          passive: !0
        }), a.addEventListener("touchmove", a => {
          var h, d;
          this.moving && (this.moveHover(a), l || (l = a.touches[0].pageX), (h = a.touches[0].pageX - l) > 0 ? t && h - n > s && (d = t) !== e && (l = a.touches[0].pageX, d.getElement().parentNode.insertBefore(this.placeholderElement, d.getElement().nextSibling), this.moveColumn(d, !0)) : i && -h - r > o && (d = i) !== e && (l = a.touches[0].pageX, d.getElement().parentNode.insertBefore(this.placeholderElement, d.getElement()), this.moveColumn(d, !1)), d && (t = d.nextColumn(), n = s, s = t ? t.getWidth() / 2 : 0, i = d.prevColumn(), r = o, o = i ? i.getWidth() / 2 : 0));
        }, {
          passive: !0
        }), a.addEventListener("touchend", e => {
          this.checkTimeout && clearTimeout(this.checkTimeout), this.moving && this.endMove(e);
        });
      }
      startMove(e, t) {
        var i = t.getElement(),
          s = this.table.columnManager.getContentsElement(),
          o = this.table.columnManager.getHeadersElement();
        this.table.modules.selectRange && this.table.modules.selectRange.columnSelection && this.table.modules.selectRange.mousedown && "column" === this.table.modules.selectRange.selecting || (this.moving = t, this.startX = (this.touchMove ? e.touches[0].pageX : e.pageX) - a.elOffset(i).left, this.table.element.classList.add("tabulator-block-select"), this.placeholderElement.style.width = t.getWidth() + "px", this.placeholderElement.style.height = t.getHeight() + "px", i.parentNode.insertBefore(this.placeholderElement, i), i.parentNode.removeChild(i), this.hoverElement = i.cloneNode(!0), this.hoverElement.classList.add("tabulator-moving"), s.appendChild(this.hoverElement), this.hoverElement.style.left = "0", this.hoverElement.style.bottom = s.clientHeight - o.offsetHeight + "px", this.touchMove || (this._bindMouseMove(), document.body.addEventListener("mousemove", this.moveHover), document.body.addEventListener("mouseup", this.endMove)), this.moveHover(e), this.dispatch("column-moving", e, this.moving));
      }
      _bindMouseMove() {
        this.table.columnManager.columnsByIndex.forEach(function (e) {
          e.modules.moveColumn.mousemove && e.getElement().addEventListener("mousemove", e.modules.moveColumn.mousemove);
        });
      }
      _unbindMouseMove() {
        this.table.columnManager.columnsByIndex.forEach(function (e) {
          e.modules.moveColumn.mousemove && e.getElement().removeEventListener("mousemove", e.modules.moveColumn.mousemove);
        });
      }
      moveColumn(e, t) {
        var i = this.moving.getCells();
        this.toCol = e, this.toColAfter = t, t ? e.getCells().forEach(function (e, t) {
          var s = e.getElement(!0);
          s.parentNode && i[t] && s.parentNode.insertBefore(i[t].getElement(), s.nextSibling);
        }) : e.getCells().forEach(function (e, t) {
          var s = e.getElement(!0);
          s.parentNode && i[t] && s.parentNode.insertBefore(i[t].getElement(), s);
        });
      }
      endMove(e) {
        (1 === e.which || this.touchMove) && (this._unbindMouseMove(), this.placeholderElement.parentNode.insertBefore(this.moving.getElement(), this.placeholderElement.nextSibling), this.placeholderElement.parentNode.removeChild(this.placeholderElement), this.hoverElement.parentNode.removeChild(this.hoverElement), this.table.element.classList.remove("tabulator-block-select"), this.toCol && this.table.columnManager.moveColumnActual(this.moving, this.toCol, this.toColAfter), this.moving = !1, this.toCol = !1, this.toColAfter = !1, this.touchMove || (document.body.removeEventListener("mousemove", this.moveHover), document.body.removeEventListener("mouseup", this.endMove)));
      }
      moveHover(e) {
        var t,
          i = this.table.columnManager.getContentsElement(),
          s = i.scrollLeft,
          o = (this.touchMove ? e.touches[0].pageX : e.pageX) - a.elOffset(i).left + s;
        this.hoverElement.style.left = o - this.startX + "px", o - s < this.autoScrollMargin && (this.autoScrollTimeout || (this.autoScrollTimeout = setTimeout(() => {
          t = Math.max(0, s - 5), this.table.rowManager.getElement().scrollLeft = t, this.autoScrollTimeout = !1;
        }, 1))), s + i.clientWidth - o < this.autoScrollMargin && (this.autoScrollTimeout || (this.autoScrollTimeout = setTimeout(() => {
          t = Math.min(i.clientWidth, s + 5), this.table.rowManager.getElement().scrollLeft = t, this.autoScrollTimeout = !1;
        }, 1)));
      }
    },
    MoveRowsModule: De,
    MutatorModule: ze,
    PageModule: He,
    PersistenceModule: _e,
    PopupModule: class extends M {
      static moduleName = "popup";
      constructor(e) {
        super(e), this.columnSubscribers = {}, this.registerTableOption("rowContextPopup", !1), this.registerTableOption("rowClickPopup", !1), this.registerTableOption("rowDblClickPopup", !1), this.registerTableOption("groupContextPopup", !1), this.registerTableOption("groupClickPopup", !1), this.registerTableOption("groupDblClickPopup", !1), this.registerColumnOption("headerContextPopup"), this.registerColumnOption("headerClickPopup"), this.registerColumnOption("headerDblClickPopup"), this.registerColumnOption("headerPopup"), this.registerColumnOption("headerPopupIcon"), this.registerColumnOption("contextPopup"), this.registerColumnOption("clickPopup"), this.registerColumnOption("dblClickPopup"), this.registerComponentFunction("cell", "popup", this._componentPopupCall.bind(this)), this.registerComponentFunction("column", "popup", this._componentPopupCall.bind(this)), this.registerComponentFunction("row", "popup", this._componentPopupCall.bind(this)), this.registerComponentFunction("group", "popup", this._componentPopupCall.bind(this));
      }
      initialize() {
        this.initializeRowWatchers(), this.initializeGroupWatchers(), this.subscribe("column-init", this.initializeColumn.bind(this));
      }
      _componentPopupCall(e, t, i) {
        this.loadPopupEvent(t, null, e, i);
      }
      initializeRowWatchers() {
        this.table.options.rowContextPopup && (this.subscribe("row-contextmenu", this.loadPopupEvent.bind(this, this.table.options.rowContextPopup)), this.table.on("rowTapHold", this.loadPopupEvent.bind(this, this.table.options.rowContextPopup))), this.table.options.rowClickPopup && this.subscribe("row-click", this.loadPopupEvent.bind(this, this.table.options.rowClickPopup)), this.table.options.rowDblClickPopup && this.subscribe("row-dblclick", this.loadPopupEvent.bind(this, this.table.options.rowDblClickPopup));
      }
      initializeGroupWatchers() {
        this.table.options.groupContextPopup && (this.subscribe("group-contextmenu", this.loadPopupEvent.bind(this, this.table.options.groupContextPopup)), this.table.on("groupTapHold", this.loadPopupEvent.bind(this, this.table.options.groupContextPopup))), this.table.options.groupClickPopup && this.subscribe("group-click", this.loadPopupEvent.bind(this, this.table.options.groupClickPopup)), this.table.options.groupDblClickPopup && this.subscribe("group-dblclick", this.loadPopupEvent.bind(this, this.table.options.groupDblClickPopup));
      }
      initializeColumn(e) {
        var t = e.definition;
        t.headerContextPopup && !this.columnSubscribers.headerContextPopup && (this.columnSubscribers.headerContextPopup = this.loadPopupTableColumnEvent.bind(this, "headerContextPopup"), this.subscribe("column-contextmenu", this.columnSubscribers.headerContextPopup), this.table.on("headerTapHold", this.loadPopupTableColumnEvent.bind(this, "headerContextPopup"))), t.headerClickPopup && !this.columnSubscribers.headerClickPopup && (this.columnSubscribers.headerClickPopup = this.loadPopupTableColumnEvent.bind(this, "headerClickPopup"), this.subscribe("column-click", this.columnSubscribers.headerClickPopup)), t.headerDblClickPopup && !this.columnSubscribers.headerDblClickPopup && (this.columnSubscribers.headerDblClickPopup = this.loadPopupTableColumnEvent.bind(this, "headerDblClickPopup"), this.subscribe("column-dblclick", this.columnSubscribers.headerDblClickPopup)), t.headerPopup && this.initializeColumnHeaderPopup(e), t.contextPopup && !this.columnSubscribers.contextPopup && (this.columnSubscribers.contextPopup = this.loadPopupTableCellEvent.bind(this, "contextPopup"), this.subscribe("cell-contextmenu", this.columnSubscribers.contextPopup), this.table.on("cellTapHold", this.loadPopupTableCellEvent.bind(this, "contextPopup"))), t.clickPopup && !this.columnSubscribers.clickPopup && (this.columnSubscribers.clickPopup = this.loadPopupTableCellEvent.bind(this, "clickPopup"), this.subscribe("cell-click", this.columnSubscribers.clickPopup)), t.dblClickPopup && !this.columnSubscribers.dblClickPopup && (this.columnSubscribers.dblClickPopup = this.loadPopupTableCellEvent.bind(this, "dblClickPopup"), this.subscribe("cell-click", this.columnSubscribers.dblClickPopup));
      }
      initializeColumnHeaderPopup(e) {
        var t,
          i = e.definition.headerPopupIcon;
        (t = document.createElement("span")).classList.add("tabulator-header-popup-button"), i ? ("function" == typeof i && (i = i(e.getComponent())), i instanceof HTMLElement ? t.appendChild(i) : t.innerHTML = i) : t.innerHTML = "&vellip;", t.addEventListener("click", t => {
          t.stopPropagation(), t.preventDefault(), this.loadPopupEvent(e.definition.headerPopup, t, e);
        }), e.titleElement.insertBefore(t, e.titleElement.firstChild);
      }
      loadPopupTableCellEvent(e, t, i) {
        i._cell && (i = i._cell), i.column.definition[e] && this.loadPopupEvent(i.column.definition[e], t, i);
      }
      loadPopupTableColumnEvent(e, t, i) {
        i._column && (i = i._column), i.definition[e] && this.loadPopupEvent(i.definition[e], t, i);
      }
      loadPopupEvent(e, t, i, s) {
        var o;
        i._group ? i = i._group : i._row && (i = i._row), e = "function" == typeof e ? e.call(this.table, t, i.getComponent(), function (e) {
          o = e;
        }) : e, this.loadPopup(t, i, e, o, s);
      }
      loadPopup(e, t, i, s, o) {
        var n,
          r,
          a = !(e instanceof MouseEvent);
        i instanceof HTMLElement ? n = i : (n = document.createElement("div")).innerHTML = i, n.classList.add("tabulator-popup"), n.addEventListener("click", e => {
          e.stopPropagation();
        }), a || e.preventDefault(), r = this.popup(n), "function" == typeof s && r.renderCallback(s), e ? r.show(e) : r.show(t.getElement(), o || "center"), r.hideOnBlur(() => {
          this.dispatchExternal("popupClosed", t.getComponent());
        }), this.dispatchExternal("popupOpened", t.getComponent());
      }
    },
    PrintModule: class extends M {
      static moduleName = "print";
      constructor(e) {
        super(e), this.element = !1, this.manualBlock = !1, this.beforeprintEventHandler = null, this.afterprintEventHandler = null, this.registerTableOption("printAsHtml", !1), this.registerTableOption("printFormatter", !1), this.registerTableOption("printHeader", !1), this.registerTableOption("printFooter", !1), this.registerTableOption("printStyled", !0), this.registerTableOption("printRowRange", "visible"), this.registerTableOption("printConfig", {}), this.registerColumnOption("print"), this.registerColumnOption("titlePrint");
      }
      initialize() {
        this.table.options.printAsHtml && (this.beforeprintEventHandler = this.replaceTable.bind(this), this.afterprintEventHandler = this.cleanup.bind(this), window.addEventListener("beforeprint", this.beforeprintEventHandler), window.addEventListener("afterprint", this.afterprintEventHandler), this.subscribe("table-destroy", this.destroy.bind(this))), this.registerTableFunction("print", this.printFullscreen.bind(this));
      }
      destroy() {
        this.table.options.printAsHtml && (window.removeEventListener("beforeprint", this.beforeprintEventHandler), window.removeEventListener("afterprint", this.afterprintEventHandler));
      }
      replaceTable() {
        this.manualBlock || (this.element = document.createElement("div"), this.element.classList.add("tabulator-print-table"), this.element.appendChild(this.table.modules.export.generateTable(this.table.options.printConfig, this.table.options.printStyled, this.table.options.printRowRange, "print")), this.table.element.style.display = "none", this.table.element.parentNode.insertBefore(this.element, this.table.element));
      }
      cleanup() {
        document.body.classList.remove("tabulator-print-fullscreen-hide"), this.element && this.element.parentNode && (this.element.parentNode.removeChild(this.element), this.table.element.style.display = "");
      }
      printFullscreen(e, t, i) {
        var s,
          o,
          n = window.scrollX,
          r = window.scrollY,
          a = document.createElement("div"),
          l = document.createElement("div"),
          h = this.table.modules.export.generateTable(void 0 !== i ? i : this.table.options.printConfig, void 0 !== t ? t : this.table.options.printStyled, e || this.table.options.printRowRange, "print");
        this.manualBlock = !0, this.element = document.createElement("div"), this.element.classList.add("tabulator-print-fullscreen"), this.table.options.printHeader && (a.classList.add("tabulator-print-header"), "string" == typeof (s = "function" == typeof this.table.options.printHeader ? this.table.options.printHeader.call(this.table) : this.table.options.printHeader) ? a.innerHTML = s : a.appendChild(s), this.element.appendChild(a)), this.element.appendChild(h), this.table.options.printFooter && (l.classList.add("tabulator-print-footer"), "string" == typeof (o = "function" == typeof this.table.options.printFooter ? this.table.options.printFooter.call(this.table) : this.table.options.printFooter) ? l.innerHTML = o : l.appendChild(o), this.element.appendChild(l)), document.body.classList.add("tabulator-print-fullscreen-hide"), document.body.appendChild(this.element), this.table.options.printFormatter && this.table.options.printFormatter(this.element, h), window.print(), this.cleanup(), window.scrollTo(n, r), this.manualBlock = !1;
      }
    },
    ReactiveDataModule: class extends M {
      static moduleName = "reactiveData";
      constructor(e) {
        super(e), this.data = !1, this.blocked = !1, this.origFuncs = {}, this.currentVersion = 0, this.registerTableOption("reactiveData", !1);
      }
      initialize() {
        this.table.options.reactiveData && (this.subscribe("cell-value-save-before", this.block.bind(this, "cellsave")), this.subscribe("cell-value-save-after", this.unblock.bind(this, "cellsave")), this.subscribe("row-data-save-before", this.block.bind(this, "rowsave")), this.subscribe("row-data-save-after", this.unblock.bind(this, "rowsave")), this.subscribe("row-data-init-after", this.watchRow.bind(this)), this.subscribe("data-processing", this.watchData.bind(this)), this.subscribe("table-destroy", this.unwatchData.bind(this)));
      }
      watchData(e) {
        var t,
          i = this;
        this.currentVersion++, t = this.currentVersion, this.unwatchData(), this.data = e, this.origFuncs.push = e.push, Object.defineProperty(this.data, "push", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s,
              o = Array.from(arguments);
            return i.blocked || t !== i.currentVersion || (i.block("data-push"), o.forEach(e => {
              i.table.rowManager.addRowActual(e, !1);
            }), s = Array.prototype.push.apply(e, arguments), i.unblock("data-push")), s;
          }
        }), this.origFuncs.unshift = e.unshift, Object.defineProperty(this.data, "unshift", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s,
              o = Array.from(arguments);
            return i.blocked || t !== i.currentVersion || (i.block("data-unshift"), o.forEach(e => {
              i.table.rowManager.addRowActual(e, !0);
            }), s = Array.prototype.unshift.apply(e, arguments), i.unblock("data-unshift")), s;
          }
        }), this.origFuncs.shift = e.shift, Object.defineProperty(this.data, "shift", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s, o;
            return i.blocked || t !== i.currentVersion || (i.block("data-shift"), i.data.length && (s = i.table.rowManager.getRowFromDataObject(i.data[0])) && s.deleteActual(), o = Array.prototype.shift.call(e), i.unblock("data-shift")), o;
          }
        }), this.origFuncs.pop = e.pop, Object.defineProperty(this.data, "pop", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s, o;
            return i.blocked || t !== i.currentVersion || (i.block("data-pop"), i.data.length && (s = i.table.rowManager.getRowFromDataObject(i.data[i.data.length - 1])) && s.deleteActual(), o = Array.prototype.pop.call(e), i.unblock("data-pop")), o;
          }
        }), this.origFuncs.splice = e.splice, Object.defineProperty(this.data, "splice", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s,
              o,
              n = Array.from(arguments),
              r = n[0] < 0 ? e.length + n[0] : n[0],
              a = n[1],
              l = !!n[2] && n.slice(2);
            if (!i.blocked && t === i.currentVersion) {
              if (i.block("data-splice"), l && ((s = !!e[r] && i.table.rowManager.getRowFromDataObject(e[r])) ? l.forEach(e => {
                i.table.rowManager.addRowActual(e, !0, s, !0);
              }) : (l = l.slice().reverse()).forEach(e => {
                i.table.rowManager.addRowActual(e, !0, !1, !0);
              })), 0 !== a) {
                var h = e.slice(r, void 0 === n[1] ? n[1] : r + a);
                h.forEach((e, t) => {
                  var s = i.table.rowManager.getRowFromDataObject(e);
                  s && s.deleteActual(t !== h.length - 1);
                });
              }
              (l || 0 !== a) && i.table.rowManager.reRenderInPosition(), o = Array.prototype.splice.apply(e, arguments), i.unblock("data-splice");
            }
            return o;
          }
        });
      }
      unwatchData() {
        if (!1 !== this.data) for (var e in this.origFuncs) Object.defineProperty(this.data, e, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: this.origFuncs[e]
        });
      }
      watchRow(e) {
        var t = e.getData();
        for (var i in t) this.watchKey(e, t, i);
        this.table.options.dataTree && this.watchTreeChildren(e);
      }
      watchTreeChildren(e) {
        var t = this,
          i = e.getData()[this.table.options.dataTreeChildField];
        i && (Object.defineProperty(i, "push", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s;
            return t.blocked || (t.block("tree-push"), s = Array.prototype.push.apply(i, arguments), t.rebuildTree(e), t.unblock("tree-push")), s;
          }
        }), Object.defineProperty(i, "unshift", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s;
            return t.blocked || (t.block("tree-unshift"), s = Array.prototype.unshift.apply(i, arguments), t.rebuildTree(e), t.unblock("tree-unshift")), s;
          }
        }), Object.defineProperty(i, "shift", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s;
            return t.blocked || (t.block("tree-shift"), s = Array.prototype.shift.call(i), t.rebuildTree(e), t.unblock("tree-shift")), s;
          }
        }), Object.defineProperty(i, "pop", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s;
            return t.blocked || (t.block("tree-pop"), s = Array.prototype.pop.call(i), t.rebuildTree(e), t.unblock("tree-pop")), s;
          }
        }), Object.defineProperty(i, "splice", {
          enumerable: !1,
          configurable: !0,
          value: function () {
            var s;
            return t.blocked || (t.block("tree-splice"), s = Array.prototype.splice.apply(i, arguments), t.rebuildTree(e), t.unblock("tree-splice")), s;
          }
        }));
      }
      rebuildTree(e) {
        this.table.modules.dataTree.initializeRow(e), this.table.modules.dataTree.layoutRow(e), this.table.rowManager.refreshActiveData("tree", !1, !0);
      }
      watchKey(e, t, i) {
        var s = this,
          o = Object.getOwnPropertyDescriptor(t, i),
          n = t[i],
          r = this.currentVersion;
        Object.defineProperty(t, i, {
          set: t => {
            if (n = t, !s.blocked && r === s.currentVersion) {
              s.block("key");
              var a = {};
              a[i] = t, e.updateData(a), s.unblock("key");
            }
            o.set && o.set(t);
          },
          get: () => (o.get && o.get(), n)
        });
      }
      unwatchRow(e) {
        var t = e.getData();
        for (var i in t) Object.defineProperty(t, i, {
          value: t[i]
        });
      }
      block(e) {
        this.blocked || (this.blocked = e);
      }
      unblock(e) {
        this.blocked === e && (this.blocked = !1);
      }
    },
    ResizeColumnsModule: class extends M {
      static moduleName = "resizeColumns";
      constructor(e) {
        super(e), this.startColumn = !1, this.startX = !1, this.startWidth = !1, this.latestX = !1, this.handle = null, this.initialNextColumn = null, this.nextColumn = null, this.initialized = !1, this.registerColumnOption("resizable", !0), this.registerTableOption("resizableColumnFit", !1), this.registerTableOption("resizableColumnGuide", !1);
      }
      initialize() {
        this.subscribe("column-rendered", this.layoutColumnHeader.bind(this));
      }
      initializeEventWatchers() {
        this.initialized || (this.subscribe("cell-rendered", this.layoutCellHandles.bind(this)), this.subscribe("cell-delete", this.deInitializeComponent.bind(this)), this.subscribe("cell-height", this.resizeHandle.bind(this)), this.subscribe("column-moved", this.columnLayoutUpdated.bind(this)), this.subscribe("column-hide", this.deInitializeColumn.bind(this)), this.subscribe("column-show", this.columnLayoutUpdated.bind(this)), this.subscribe("column-width", this.columnWidthUpdated.bind(this)), this.subscribe("column-delete", this.deInitializeComponent.bind(this)), this.subscribe("column-height", this.resizeHandle.bind(this)), this.initialized = !0);
      }
      layoutCellHandles(e) {
        "row" === e.row.type && (this.deInitializeComponent(e), this.initializeColumn("cell", e, e.column, e.element));
      }
      layoutColumnHeader(e) {
        e.definition.resizable && (this.initializeEventWatchers(), this.deInitializeComponent(e), this.initializeColumn("header", e, e, e.element));
      }
      columnLayoutUpdated(e) {
        var t = e.prevColumn();
        this.reinitializeColumn(e), t && this.reinitializeColumn(t);
      }
      columnWidthUpdated(e) {
        e.modules.frozen && (this.table.modules.frozenColumns.leftColumns.includes(e) ? this.table.modules.frozenColumns.leftColumns.forEach(e => {
          this.reinitializeColumn(e);
        }) : this.table.modules.frozenColumns.rightColumns.includes(e) && this.table.modules.frozenColumns.rightColumns.forEach(e => {
          this.reinitializeColumn(e);
        }));
      }
      frozenColumnOffset(e) {
        var t = !1;
        return e.modules.frozen && (t = e.modules.frozen.marginValue, "left" === e.modules.frozen.position ? t += e.getWidth() - 3 : t && (t -= 3)), !1 !== t && t + "px";
      }
      reinitializeColumn(e) {
        var t = this.frozenColumnOffset(e);
        e.cells.forEach(i => {
          i.modules.resize && i.modules.resize.handleEl && (t && (i.modules.resize.handleEl.style[e.modules.frozen.position] = t, i.modules.resize.handleEl.style["z-index"] = 11), i.element.after(i.modules.resize.handleEl));
        }), e.modules.resize && e.modules.resize.handleEl && (t && (e.modules.resize.handleEl.style[e.modules.frozen.position] = t), e.element.after(e.modules.resize.handleEl));
      }
      initializeColumn(e, t, i, s) {
        var o = this,
          n = i.definition.resizable,
          r = {},
          a = i.getLastColumn();
        if ("header" === e && (r = {
          variableHeight: "textarea" == i.definition.formatter || i.definition.variableHeight
        }), (!0 === n || n == e) && this._checkResizability(a)) {
          var l = document.createElement("span");
          l.className = "tabulator-col-resize-handle", l.addEventListener("click", function (e) {
            e.stopPropagation();
          });
          var h = function (e) {
            o.startColumn = i, o.initialNextColumn = o.nextColumn = a.nextColumn(), o._mouseDown(e, a, l);
          };
          l.addEventListener("mousedown", h), l.addEventListener("touchstart", h, {
            passive: !0
          }), l.addEventListener("dblclick", e => {
            var t = a.getWidth();
            e.stopPropagation(), a.reinitializeWidth(!0), t !== a.getWidth() && (o.dispatch("column-resized", a), o.dispatchExternal("columnResized", a.getComponent()));
          }), i.modules.frozen && (l.style.position = "sticky", l.style[i.modules.frozen.position] = this.frozenColumnOffset(i)), "cell" === e && (l.style.height = t.row.heightStyled), r.handleEl = l, s.parentNode && i.visible && s.after(l);
        }
        t.modules.resize = r;
      }
      deInitializeColumn(e) {
        this.deInitializeComponent(e), e.cells.forEach(e => {
          this.deInitializeComponent(e);
        });
      }
      deInitializeComponent(e) {
        var t;
        e.modules.resize && (t = e.modules.resize.handleEl) && t.parentElement && t.parentElement.removeChild(t);
      }
      resizeHandle(e, t) {
        e.modules.resize && e.modules.resize.handleEl && (e.modules.resize.handleEl.style.height = t);
      }
      getResizingClientX(e) {
        if (void 0 !== e.clientX) return e.clientX;
        const t = this.table.options.resizableColumnGuide ? e.changedTouches?.[0] : e.touches?.[0];
        return t?.clientX;
      }
      resize(e, t) {
        var i = this.getResizingClientX(e);
        if ("number" == typeof i && isFinite(i)) {
          var s,
            o,
            n = i - this.startX,
            r = i - this.latestX;
          if (this.latestX = i, this.table.rtl && (n = -n, r = -r), s = t.width == t.minWidth || t.width == t.maxWidth, t.setWidth(this.startWidth + n), o = t.width == t.minWidth || t.width == t.maxWidth, r < 0 && (this.nextColumn = this.initialNextColumn), this.table.options.resizableColumnFit && this.nextColumn && (!s || !o)) {
            let e = this.nextColumn.getWidth();
            r > 0 && e <= this.nextColumn.minWidth && (this.nextColumn = this.nextColumn.nextColumn()), this.nextColumn && this.nextColumn.setWidth(this.nextColumn.getWidth() - r);
          }
          this.table.columnManager.rerenderColumns(!0), !this.table.browserSlow && t.modules.resize && t.modules.resize.variableHeight && t.checkCellHeights();
        } else console.warn("ResizeColumns: could not resolve pointer X from event", e);
      }
      calcGuidePosition(e, t, i) {
        var s = void 0 === e.clientX ? e.touches[0].clientX : e.clientX,
          o = i.getBoundingClientRect().x - this.table.element.getBoundingClientRect().x,
          n = this.table.element.getBoundingClientRect().x,
          r = t.element.getBoundingClientRect().left - n,
          a = s - this.startX,
          l = Math.max(o + a, r + t.minWidth);
        return t.maxWidth && (l = Math.min(l, r + t.maxWidth)), l;
      }
      _checkResizability(e) {
        return e.definition.resizable;
      }
      _mouseDown(e, t, i) {
        var s,
          o = this;
        function n(e) {
          o.table.options.resizableColumnGuide ? s.style.left = o.calcGuidePosition(e, t, i) + "px" : o.resize(e, t);
        }
        function r(e) {
          o.table.options.resizableColumnGuide && (o.resize(e, t), s.remove()), o.startColumn.modules.edit && (o.startColumn.modules.edit.blocked = !1), o.table.browserSlow && t.modules.resize && t.modules.resize.variableHeight && t.checkCellHeights(), document.body.removeEventListener("mouseup", r), document.body.removeEventListener("mousemove", n), i.removeEventListener("touchmove", n), i.removeEventListener("touchend", r), o.table.element.classList.remove("tabulator-block-select"), o.startWidth !== t.getWidth() && (o.table.columnManager.verticalAlignHeaders(), o.dispatch("column-resized", t), o.dispatchExternal("columnResized", t.getComponent()));
        }
        this.dispatchExternal("columnResizing", t.getComponent()), o.table.options.resizableColumnGuide && ((s = document.createElement("span")).classList.add("tabulator-col-resize-guide"), o.table.element.appendChild(s), setTimeout(() => {
          s.style.left = o.calcGuidePosition(e, t, i) + "px";
        })), o.table.element.classList.add("tabulator-block-select"), e.stopPropagation(), o.startColumn.modules.edit && (o.startColumn.modules.edit.blocked = !0), o.startX = void 0 === e.clientX ? e.touches[0].clientX : e.clientX, o.latestX = o.startX, o.startWidth = t.getWidth(), document.body.addEventListener("mousemove", n), document.body.addEventListener("mouseup", r), i.addEventListener("touchmove", n, {
          passive: !0
        }), i.addEventListener("touchend", r);
      }
    },
    ResizeRowsModule: class extends M {
      static moduleName = "resizeRows";
      constructor(e) {
        super(e), this.startColumn = !1, this.startY = !1, this.startHeight = !1, this.handle = null, this.prevHandle = null, this.registerTableOption("resizableRows", !1), this.registerTableOption("resizableRowGuide", !1);
      }
      initialize() {
        this.table.options.resizableRows && this.subscribe("row-layout-after", this.initializeRow.bind(this));
      }
      initializeRow(e) {
        var t = this,
          i = e.getElement(),
          s = document.createElement("div");
        s.className = "tabulator-row-resize-handle";
        var o = document.createElement("div");
        o.className = "tabulator-row-resize-handle prev", s.addEventListener("click", function (e) {
          e.stopPropagation();
        });
        var n = function (i) {
          t.startRow = e, t._mouseDown(i, e, s);
        };
        s.addEventListener("mousedown", n), s.addEventListener("touchstart", n, {
          passive: !0
        }), o.addEventListener("click", function (e) {
          e.stopPropagation();
        });
        var r = function (i) {
          var s = t.table.rowManager.prevDisplayRow(e);
          s && (t.startRow = s, t._mouseDown(i, s, o));
        };
        o.addEventListener("mousedown", r), o.addEventListener("touchstart", r, {
          passive: !0
        }), i.appendChild(s), i.appendChild(o);
      }
      resize(e, t) {
        t.setHeight(this.startHeight + ((void 0 === e.screenY ? e.touches[0].screenY : e.screenY) - this.startY));
      }
      calcGuidePosition(e, t, i) {
        var s = void 0 === e.screenY ? e.touches[0].screenY : e.screenY,
          o = i.getBoundingClientRect().y - this.table.element.getBoundingClientRect().y,
          n = this.table.element.getBoundingClientRect().y,
          r = t.element.getBoundingClientRect().top - n,
          a = s - this.startY;
        return Math.max(o + a, r);
      }
      _mouseDown(e, t, i) {
        var s,
          o = this;
        function n(e) {
          o.table.options.resizableRowGuide ? s.style.top = o.calcGuidePosition(e, t, i) + "px" : o.resize(e, t);
        }
        function r(e) {
          o.table.options.resizableRowGuide && (o.resize(e, t), s.remove()), document.body.removeEventListener("mouseup", n), document.body.removeEventListener("mousemove", n), i.removeEventListener("touchmove", n), i.removeEventListener("touchend", r), o.table.element.classList.remove("tabulator-block-select"), o.dispatchExternal("rowResized", t.getComponent());
        }
        o.dispatchExternal("rowResizing", t.getComponent()), o.table.options.resizableRowGuide && ((s = document.createElement("span")).classList.add("tabulator-row-resize-guide"), o.table.element.appendChild(s), setTimeout(() => {
          s.style.top = o.calcGuidePosition(e, t, i) + "px";
        })), o.table.element.classList.add("tabulator-block-select"), e.stopPropagation(), o.startY = void 0 === e.screenY ? e.touches[0].screenY : e.screenY, o.startHeight = t.getHeight(), document.body.addEventListener("mousemove", n), document.body.addEventListener("mouseup", r), i.addEventListener("touchmove", n, {
          passive: !0
        }), i.addEventListener("touchend", r);
      }
    },
    ResizeTableModule: class extends M {
      static moduleName = "resizeTable";
      constructor(e) {
        super(e), this.binding = !1, this.visibilityObserver = !1, this.resizeObserver = !1, this.containerObserver = !1, this.tableHeight = 0, this.tableWidth = 0, this.containerHeight = 0, this.containerWidth = 0, this.autoResize = !1, this.visible = !1, this.initialized = !1, this.initialRedraw = !1, this.registerTableOption("autoResize", !0);
      }
      initialize() {
        if (this.table.options.autoResize) {
          var e,
            t = this.table;
          this.tableHeight = t.element.clientHeight, this.tableWidth = t.element.clientWidth, t.element.parentNode && (this.containerHeight = t.element.parentNode.clientHeight, this.containerWidth = t.element.parentNode.clientWidth), "undefined" != typeof IntersectionObserver && "undefined" != typeof ResizeObserver && "virtual" === t.rowManager.getRenderMode() ? (this.initializeVisibilityObserver(), this.autoResize = !0, this.resizeObserver = new ResizeObserver(e => {
            var i = Math.floor(e[0].contentRect.height),
              s = Math.floor(e[0].contentRect.width);
            this.tableHeight == i && this.tableWidth == s || (this.tableHeight = i, this.tableWidth = s, t.element.parentNode && (this.containerHeight = t.element.parentNode.clientHeight, this.containerWidth = t.element.parentNode.clientWidth), this.redrawTable());
          }), this.resizeObserver.observe(t.element), e = window.getComputedStyle(t.element), this.table.element.parentNode && !this.table.rowManager.fixedHeight && (e.getPropertyValue("max-height") || e.getPropertyValue("min-height")) && (this.containerObserver = new ResizeObserver(e => {
            var i = Math.floor(e[0].contentRect.height),
              s = Math.floor(e[0].contentRect.width);
            this.containerHeight == i && this.containerWidth == s || (this.containerHeight = i, this.containerWidth = s, this.tableHeight = t.element.clientHeight, this.tableWidth = t.element.clientWidth), this.redrawTable();
          }), this.containerObserver.observe(this.table.element.parentNode)), this.subscribe("table-resize", this.tableResized.bind(this))) : (this.binding = () => {
            t.columnManager.rerenderColumns(!0), t.redraw();
          }, window.addEventListener("resize", this.binding)), this.subscribe("table-destroy", this.clearBindings.bind(this));
        }
      }
      initializeVisibilityObserver() {
        this.visibilityObserver = new IntersectionObserver(e => {
          this.visible = e[e.length - 1].isIntersecting, this.initialized ? this.visible && (this.redrawTable(this.initialRedraw), this.initialRedraw = !1) : (this.initialized = !0, this.initialRedraw = !this.visible);
        }), this.visibilityObserver.observe(this.table.element);
      }
      redrawTable(e) {
        this.initialized && this.visible && (this.table.columnManager.rerenderColumns(!0), this.table.redraw(e));
      }
      tableResized() {
        this.table.rowManager.redraw();
      }
      clearBindings() {
        this.binding && window.removeEventListener("resize", this.binding), this.resizeObserver && this.resizeObserver.unobserve(this.table.element), this.visibilityObserver && this.visibilityObserver.unobserve(this.table.element), this.containerObserver && this.containerObserver.unobserve(this.table.element.parentNode);
      }
    },
    ResponsiveLayoutModule: class extends M {
      static moduleName = "responsiveLayout";
      static moduleExtensions = Oe;
      constructor(e) {
        super(e), this.columns = [], this.hiddenColumns = [], this.mode = "", this.index = 0, this.collapseFormatter = [], this.collapseStartOpen = !0, this.collapseHandleColumn = !1, this.registerTableOption("responsiveLayout", !1), this.registerTableOption("responsiveLayoutCollapseStartOpen", !0), this.registerTableOption("responsiveLayoutCollapseUseFormatters", !0), this.registerTableOption("responsiveLayoutCollapseFormatter", !1), this.registerColumnOption("responsive");
      }
      initialize() {
        this.table.options.responsiveLayout && (this.subscribe("column-layout", this.initializeColumn.bind(this)), this.subscribe("column-show", this.updateColumnVisibility.bind(this)), this.subscribe("column-hide", this.updateColumnVisibility.bind(this)), this.subscribe("columns-loaded", this.initializeResponsivity.bind(this)), this.subscribe("column-moved", this.initializeResponsivity.bind(this)), this.subscribe("column-add", this.initializeResponsivity.bind(this)), this.subscribe("column-delete", this.initializeResponsivity.bind(this)), this.subscribe("table-redrawing", this.tableRedraw.bind(this)), "collapse" === this.table.options.responsiveLayout && (this.subscribe("row-data-changed", this.generateCollapsedRowContent.bind(this)), this.subscribe("row-init", this.initializeRow.bind(this)), this.subscribe("row-layout", this.layoutRow.bind(this))));
      }
      tableRedraw(e) {
        -1 === ["fitColumns", "fitDataStretch"].indexOf(this.layoutMode()) && (e || this.update());
      }
      initializeResponsivity() {
        var e = [];
        this.mode = this.table.options.responsiveLayout, this.collapseFormatter = this.table.options.responsiveLayoutCollapseFormatter || this.formatCollapsedData, this.collapseStartOpen = this.table.options.responsiveLayoutCollapseStartOpen, this.hiddenColumns = [], this.collapseFormatter && (this.collapseFormatter = this.collapseFormatter.bind(this.table)), this.table.columnManager.columnsByIndex.forEach((t, i) => {
          t.modules.responsive && t.modules.responsive.order && t.modules.responsive.visible && (t.modules.responsive.index = i, e.push(t), t.visible || "collapse" !== this.mode || this.hiddenColumns.push(t));
        }), e = (e = e.reverse()).sort((e, t) => t.modules.responsive.order - e.modules.responsive.order || t.modules.responsive.index - e.modules.responsive.index), this.columns = e, "collapse" === this.mode && this.generateCollapsedContent();
        for (let e of this.table.columnManager.columnsByIndex) if ("responsiveCollapse" == e.definition.formatter) {
          this.collapseHandleColumn = e;
          break;
        }
        this.collapseHandleColumn && (this.hiddenColumns.length ? this.collapseHandleColumn.show() : this.collapseHandleColumn.hide());
      }
      initializeColumn(e) {
        var t = e.getDefinition();
        e.modules.responsive = {
          order: void 0 === t.responsive ? 1 : t.responsive,
          visible: !1 !== t.visible
        };
      }
      initializeRow(e) {
        var t;
        "calc" !== e.type && ((t = document.createElement("div")).classList.add("tabulator-responsive-collapse"), e.modules.responsiveLayout = {
          element: t,
          open: this.collapseStartOpen
        }, this.collapseStartOpen || (t.style.display = "none"));
      }
      layoutRow(e) {
        var t = e.getElement();
        e.modules.responsiveLayout && (t.appendChild(e.modules.responsiveLayout.element), this.generateCollapsedRowContent(e));
      }
      updateColumnVisibility(e, t) {
        !t && e.modules.responsive && (e.modules.responsive.visible = e.visible, this.initializeResponsivity());
      }
      hideColumn(e) {
        var t = this.hiddenColumns.length;
        e.hide(!1, !0), "collapse" === this.mode && (this.hiddenColumns.unshift(e), this.generateCollapsedContent(), this.collapseHandleColumn && !t && this.collapseHandleColumn.show());
      }
      showColumn(e) {
        var t;
        e.show(!1, !0), e.setWidth(e.getWidth()), "collapse" === this.mode && ((t = this.hiddenColumns.indexOf(e)) > -1 && this.hiddenColumns.splice(t, 1), this.generateCollapsedContent(), this.collapseHandleColumn && !this.hiddenColumns.length && this.collapseHandleColumn.hide());
      }
      update() {
        for (var e = !0; e;) {
          let t = "fitColumns" == this.table.modules.layout.getMode() ? this.table.columnManager.getFlexBaseWidth() : this.table.columnManager.getWidth(),
            i = (this.table.options.headerVisible ? this.table.columnManager.element.clientWidth : this.table.element.clientWidth) - t;
          if (i < 0) {
            let t = this.columns[this.index];
            t ? (this.hideColumn(t), this.index++) : e = !1;
          } else {
            let t = this.columns[this.index - 1];
            t && i > 0 && i >= t.getWidth() ? (this.showColumn(t), this.index--) : e = !1;
          }
          this.table.rowManager.activeRowsCount || this.table.rowManager.renderEmptyScroll();
        }
      }
      generateCollapsedContent() {
        this.table.rowManager.getDisplayRows().forEach(e => {
          this.generateCollapsedRowContent(e);
        });
      }
      generateCollapsedRowContent(e) {
        var t, i;
        if (e.modules.responsiveLayout) {
          for (t = e.modules.responsiveLayout.element; t.firstChild;) t.removeChild(t.firstChild);
          (i = this.collapseFormatter(this.generateCollapsedRowData(e))) && t.appendChild(i), e.calcHeight(!0);
        }
      }
      generateCollapsedRowData(e) {
        var t,
          i = e.getData(),
          s = [];
        return this.hiddenColumns.forEach(o => {
          var n = o.getFieldValue(i);
          if (o.definition.title && o.field) if (o.modules.format && this.table.options.responsiveLayoutCollapseUseFormatters) {
            function r(e) {
              e();
            }
            t = {
              value: !1,
              data: {},
              getValue: function () {
                return n;
              },
              getData: function () {
                return i;
              },
              getType: function () {
                return "cell";
              },
              getElement: function () {
                return document.createElement("div");
              },
              getRow: function () {
                return e.getComponent();
              },
              getColumn: function () {
                return o.getComponent();
              },
              getTable: () => this.table
            }, s.push({
              field: o.field,
              title: o.definition.title,
              value: o.modules.format.formatter.call(this.table.modules.format, t, o.modules.format.params, r)
            });
          } else s.push({
            field: o.field,
            title: o.definition.title,
            value: n
          });
        }), s;
      }
      formatCollapsedData(e) {
        var t = document.createElement("table");
        return e.forEach(e => {
          var i,
            s = document.createElement("tr"),
            o = document.createElement("td"),
            n = document.createElement("td"),
            r = document.createElement("strong");
          o.appendChild(r), this.modules.localize.bind("columns|" + e.field, function (t) {
            r.innerHTML = t || e.title;
          }), e.value instanceof Node ? ((i = document.createElement("div")).appendChild(e.value), n.appendChild(i)) : n.innerHTML = e.value, s.appendChild(o), s.appendChild(n), t.appendChild(s);
        }), Object.keys(e).length ? t : "";
      }
    },
    SelectRangeModule: class extends M {
      static moduleName = "selectRange";
      static moduleInitOrder = 1;
      static moduleExtensions = je;
      constructor(e) {
        super(e), this.selecting = "cell", this.mousedown = !1, this.ranges = [], this.overlay = null, this.rowHeader = null, this.layoutChangeTimeout = null, this.columnSelection = !1, this.rowSelection = !1, this.maxRanges = 0, this.activeRange = !1, this.blockKeydown = !1, this.tabAnchorCol = null, this.fillHandle = null, this.keyDownEvent = this._handleKeyDown.bind(this), this.editKeyDownEvent = this._handleEditKeyDown.bind(this), this.mouseUpEvent = this._handleMouseUp.bind(this), this.registerTableOption("selectableRange", !1), this.registerTableOption("selectableRangeColumns", !1), this.registerTableOption("selectableRangeRows", !1), this.registerTableOption("selectableRangeClearCells", !1), this.registerTableOption("selectableRangeClearCellsValue", void 0), this.registerTableOption("selectableRangeAutoFocus", !0), this.registerTableOption("selectableRangeInitializeDefault", !0), this.registerTableOption("selectableRangeBlurEditOnNavigate", void 0), this.registerTableOption("selectableRangeCommitEditOnNavigate", !1), this.registerTableOption("selectableRangeFill", !1), this.registerTableFunction("getRangesData", this.getRangesData.bind(this)), this.registerTableFunction("getRanges", this.getRanges.bind(this)), this.registerTableFunction("addRange", this.addRangeFromComponent.bind(this)), this.registerComponentFunction("cell", "getRanges", this.cellGetRanges.bind(this)), this.registerComponentFunction("row", "getRanges", this.rowGetRanges.bind(this)), this.registerComponentFunction("column", "getRanges", this.colGetRanges.bind(this));
      }
      initialize() {
        this.options("selectableRange") && (this.options("selectableRows") ? console.warn("SelectRange functionality cannot be used in conjunction with row selection") : (this.maxRanges = this.options("selectableRange"), this.initializeTable(), this.initializeWatchers()), this.options("columns").findIndex(e => e.frozen) > 0 && console.warn("Having frozen column in arbitrary position with selectRange option may result in unpredictable behavior."), this.options("columns").filter(e => e.frozen) > 1 && console.warn("Having multiple frozen columns with selectRange option may result in unpredictable behavior.")), this.subscribe("edit-nav-disabled", () => !0);
      }
      initializeTable() {
        this.overlay = document.createElement("div"), this.overlay.classList.add("tabulator-range-overlay"), this.rangeContainer = document.createElement("div"), this.rangeContainer.classList.add("tabulator-range-container"), this.activeRangeCellElement = document.createElement("div"), this.activeRangeCellElement.classList.add("tabulator-range-cell-active"), this.overlay.appendChild(this.rangeContainer), this.overlay.appendChild(this.activeRangeCellElement), this.options("selectableRangeFill") && (this.fillHandle = new We(this.table, this)), this.table.rowManager.element.addEventListener("keydown", this.keyDownEvent), this.setDefaultRange(), this.table.rowManager.element.appendChild(this.overlay), this.table.columnManager.element.setAttribute("tabindex", 0), this.table.element.classList.add("tabulator-ranges");
      }
      initializeWatchers() {
        this.columnSelection = this.options("selectableRangeColumns"), this.rowSelection = this.options("selectableRangeRows"), this.subscribe("column-init", this.initializeColumn.bind(this)), this.subscribe("column-mousedown", this.handleColumnMouseDown.bind(this)), this.subscribe("column-mousemove", this.handleColumnMouseMove.bind(this)), this.subscribe("column-resized", this.handleColumnResized.bind(this)), this.subscribe("column-moving", this.handleColumnMoving.bind(this)), this.subscribe("column-moved", this.handleColumnMoved.bind(this)), this.subscribe("column-width", this.layoutChange.bind(this)), this.subscribe("column-height", this.layoutChange.bind(this)), this.subscribe("column-resized", this.layoutChange.bind(this)), this.subscribe("columns-loaded", this.updateHeaderColumn.bind(this)), this.subscribe("cell-height", this.layoutChange.bind(this)), this.subscribe("cell-rendered", this.renderCell.bind(this)), this.subscribe("cell-mousedown", this.handleCellMouseDown.bind(this)), this.subscribe("cell-mousemove", this.handleCellMouseMove.bind(this)), this.subscribe("cell-click", this.handleCellClick.bind(this)), this.subscribe("cell-editing", this.handleEditingCell.bind(this)), this.subscribe("page-changed", this.redraw.bind(this)), this.subscribe("scroll-vertical", this.layoutChange.bind(this)), this.subscribe("scroll-horizontal", this.layoutChange.bind(this)), this.subscribe("data-destroy", this.tableDestroyed.bind(this)), this.subscribe("data-processed", this.setDefaultRange.bind(this)), this.subscribe("table-layout", this.layoutElement.bind(this)), this.subscribe("table-redraw", this.redraw.bind(this)), this.subscribe("table-destroy", this.tableDestroyed.bind(this)), this.subscribe("edit-editor-created", this.handleEditorCreated.bind(this)), this.subscribe("edit-editor-clear", this.finishEditingCell.bind(this)), this.subscribe("edit-blur", this.restoreFocus.bind(this)), this.subscribe("keybinding-nav-prev", this.keyNavigate.bind(this, "prev"), 20), this.subscribe("keybinding-nav-next", this.setTabAnchor.bind(this), 10), this.subscribe("keybinding-nav-next", this.keyNavigate.bind(this, "next"), 20), this.subscribe("keybinding-nav-left", this.keyNavigate.bind(this, "left")), this.subscribe("keybinding-nav-right", this.keyNavigate.bind(this, "right")), this.subscribe("keybinding-nav-up", this.keyNavigate.bind(this, "up")), this.subscribe("keybinding-nav-down", this.keyNavigate.bind(this, "down")), this.subscribe("keybinding-nav-range", this.keyNavigateRange.bind(this));
      }
      initializeColumn(e) {
        this.columnSelection && e.definition.headerSort && "icon" !== this.options("headerSortClickElement") && console.warn("Using column headerSort with selectableRangeColumns option may result in unpredictable behavior. Consider using headerSortClickElement: 'icon'.");
      }
      updateHeaderColumn() {
        var e;
        this.rowSelection && (this.rowHeader = this.table.columnManager.getVisibleColumnsByIndex()[0], this.rowHeader && (this.rowHeader.definition.cssClass = this.rowHeader.definition.cssClass + " tabulator-range-row-header", this.rowHeader.definition.headerSort && console.warn("Using column headerSort with selectableRangeRows option may result in unpredictable behavior"), this.rowHeader.definition.editor && console.warn("Using column editor with selectableRangeRows option may result in unpredictable behavior"))), this.table.modules.frozenColumns && this.table.modules.frozenColumns.active && ((e = this.table.modules.frozenColumns.getFrozenColumns()).length > 1 || 1 === e.length && e[0] !== this.rowHeader) && console.warn("Using frozen columns that are not the range header in combination with the selectRange option may result in unpredictable behavior");
      }
      getRanges() {
        return this.ranges.map(e => e.getComponent());
      }
      getRangesData() {
        return this.ranges.map(e => e.getData());
      }
      addRangeFromComponent(e, t) {
        return e = e ? e._cell : null, t = t ? t._cell : null, this.addRange(e, t);
      }
      cellGetRanges(e) {
        var t = [];
        return t = e.column === this.rowHeader ? this.ranges.filter(t => t.occupiesRow(e.row)) : this.ranges.filter(t => t.occupies(e)), t.map(e => e.getComponent());
      }
      rowGetRanges(e) {
        var t = this.ranges.filter(t => t.occupiesRow(e));
        return t.map(e => e.getComponent());
      }
      colGetRanges(e) {
        var t = this.ranges.filter(t => t.occupiesColumn(e));
        return t.map(e => e.getComponent());
      }
      _handleMouseUp(e) {
        this.mousedown = !1, document.removeEventListener("mouseup", this.mouseUpEvent);
      }
      _handleKeyDown(e) {
        if (!this.blockKeydown && (!this.table.modules.edit || this.table.modules.edit && !this.table.modules.edit.currentCell)) {
          if ("Enter" === e.key) {
            if (this.table.modules.edit && this.table.modules.edit.currentCell) return;
            var t = this.getActiveCell();
            if (!t) return;
            this.table.modules.edit.editCell(t), e.preventDefault();
          }
          "Backspace" !== e.key && "Delete" !== e.key || !this.options("selectableRangeClearCells") || this.activeRange && this.activeRange.clearValues();
        }
      }
      _handleEditKeyDown(e) {
        "Enter" === e.key && (e.ctrlKey || e.altKey || e.metaKey || this.table.modules.edit.checkEditing() || (e.shiftKey ? this.navigateToTabAnchor("up") : this.navigateToTabAnchor("down"), e.preventDefault()));
      }
      initializeFocus(e) {
        var t;
        this.restoreFocus();
        try {
          document.selection ? ((t = document.body.createTextRange()).moveToElementText(e.getElement()), t.select()) : window.getSelection && ((t = document.createRange()).selectNode(e.getElement()), window.getSelection().removeAllRanges(), window.getSelection().addRange(t));
        } catch (e) {}
      }
      restoreFocus(e) {
        return this.table.rowManager.element.focus(), !0;
      }
      handleColumnResized(e) {
        var t;
        "column" !== this.selecting && "all" !== this.selecting || (t = this.ranges.some(t => t.occupiesColumn(e)), t && this.ranges.forEach(t => {
          t.getColumns(!0).forEach(t => {
            t !== e && t.setWidth(e.width);
          });
        }));
      }
      handleColumnMoving(e, t) {
        this.resetRanges().setBounds(t), this.overlay.style.visibility = "hidden";
      }
      handleColumnMoved(e, t, i) {
        this.activeRange.setBounds(e), this.layoutElement();
      }
      handleColumnMouseDown(e, t) {
        (2 !== e.button || "column" !== this.selecting && "all" !== this.selecting || !this.activeRange.occupiesColumn(t)) && (this.table.options.movableColumns && "column" === this.selecting && this.activeRange.occupiesColumn(t) || (this.mousedown = !0, document.addEventListener("mouseup", this.mouseUpEvent), this.newSelection(e, t)));
      }
      handleColumnMouseMove(e, t) {
        t !== this.rowHeader && this.mousedown && "all" !== this.selecting && this.activeRange.setBounds(!1, t, !0);
      }
      renderCell(e) {
        var t = e.getElement(),
          i = this.ranges.findIndex(t => t.occupies(e));
        t.classList.toggle("tabulator-range-selected", -1 !== i), t.classList.toggle("tabulator-range-only-cell-selected", 1 === this.ranges.length && this.ranges[0].atTopLeft(e) && this.ranges[0].atBottomRight(e)), t.dataset.range = i;
      }
      handleCellMouseDown(e, t) {
        2 === e.button && (this.activeRange.occupies(t) || ("row" === this.selecting || "all" === this.selecting) && this.activeRange.occupiesRow(t.row)) || (this.mousedown = !0, document.addEventListener("mouseup", this.mouseUpEvent), this.newSelection(e, t));
      }
      handleCellMouseMove(e, t) {
        this.mousedown && "all" !== this.selecting && this.activeRange.setBounds(!1, t, !0);
      }
      handleCellClick(e, t) {
        this.initializeFocus(t);
      }
      handleEditingCell(e) {
        this.activeRange && this.activeRange.setBounds(e);
      }
      handleEditorCreated(e, t) {
        t.addEventListener("keydown", this.editKeyDownEvent);
      }
      finishEditingCell(e, t, i) {
        this.blockKeydown = !0, this.table.rowManager.element.focus(), setTimeout(() => {
          this.blockKeydown = !1;
        }, 10);
      }
      keyNavigate(e, t) {
        if (this.options("selectableRangeBlurEditOnNavigate")) {
          if (this.chain("edit-check-editing")) {
            if ("next" !== e && "prev" !== e) return !1;
            this.options("selectableRangeCommitEditOnNavigate") ? this.restoreFocus() : this.dispatch("edit-cancel-cell");
          }
        }
        "next" !== e && (this.tabAnchorCol = null), "prev" === e ? e = "left" : "next" === e && (e = "right"), this.navigate(!1, !1, e) && t.preventDefault();
      }
      setTabAnchor() {
        null === this.tabAnchorCol && (this.tabAnchorCol = this.activeRange.start.col);
      }
      navigateToTabAnchor(e) {
        const t = this.activeRange;
        null !== this.tabAnchorCol && (t.setStart(t.start.row, this.tabAnchorCol), t.setEnd(t.start.row, this.tabAnchorCol), this.tabAnchorCol = null, this.layoutElement()), this.navigate(!1, !1, e);
      }
      keyNavigateRange(e, t, i, s) {
        this.tabAnchorCol = null, this.navigate(i, s, t) && e.preventDefault();
      }
      navigate(e, t, i) {
        var s, o, n, r, a, l, h, d, c, u, m;
        if (this.table.modules.edit && this.table.modules.edit.currentCell) return !1;
        if (this.ranges.length > 1 && (this.ranges = this.ranges.filter(e => e === this.activeRange ? (e.setEnd(e.start.row, e.start.col), !0) : (e.destroy(), !1))), n = (s = this.activeRange).rect.clone(), r = (o = t ? s.end : s.start).row, a = o.col, e) switch (i) {
          case "left":
            a = this.findJumpCellLeft(s.start.row, o.col);
            break;
          case "right":
            a = this.findJumpCellRight(s.start.row, o.col);
            break;
          case "up":
            r = this.findJumpCellUp(o.row, s.start.col);
            break;
          case "down":
            r = this.findJumpCellDown(o.row, s.start.col);
        } else {
          if (t && ("row" === this.selecting && ("left" === i || "right" === i) || "column" === this.selecting && ("up" === i || "down" === i))) return;
          switch (i) {
            case "left":
              a = Math.max(a - 1, 0);
              break;
            case "right":
              a = Math.min(a + 1, this.getTableColumns().length - 1);
              break;
            case "up":
              r = Math.max(r - 1, 0);
              break;
            case "down":
              r = Math.min(r + 1, this.getTableRows().length - 1);
          }
        }
        return this.rowHeader && 0 === a && (a = 1), t || s.setStart(r, a), s.setEnd(r, a), t || (this.selecting = "cell"), !n.equals(s.rect) && (l = this.getRowByRangePos(s.end.row), h = this.getColumnByRangePos(s.end.col), d = l.getElement().getBoundingClientRect(), u = h.getElement().getBoundingClientRect(), c = this.table.rowManager.getElement().getBoundingClientRect(), m = this.table.columnManager.getElement().getBoundingClientRect(), d.top >= c.top && d.bottom <= c.bottom || (l.getElement().parentNode && h.getElement().parentNode ? this.autoScroll(s, l.getElement(), h.getElement()) : l.getComponent().scrollTo(void 0, !1)), u.left >= m.left + this.getRowHeaderWidth() && u.right <= m.right || (l.getElement().parentNode && h.getElement().parentNode ? this.autoScroll(s, l.getElement(), h.getElement()) : h.getComponent().scrollTo(void 0, !1)), this.layoutElement()), !0;
      }
      rangeRemoved(e) {
        this.ranges = this.ranges.filter(t => t !== e), this.activeRange === e && (this.ranges.length ? this.setActiveRange(this.ranges[this.ranges.length - 1]) : this.addRange()), this.layoutElement(!0);
      }
      findJumpRow(e, t, i, s, o) {
        return i && (t = t.reverse()), this.findJumpItem(s, o, t, function (t) {
          return t.getData()[e.getField()];
        });
      }
      findJumpCol(e, t, i, s, o) {
        return i && (t = t.reverse()), this.findJumpItem(s, o, t, function (t) {
          return e.getData()[t.getField()];
        });
      }
      findJumpItem(e, t, i, s) {
        var o;
        for (let n of i) {
          let i = s(n);
          if (e) {
            if (o = n, i) break;
          } else if (t) {
            if (o = n, i) break;
          } else {
            if (!i) break;
            o = n;
          }
        }
        return o;
      }
      findJumpCellLeft(e, t) {
        var i = this.getRowByRangePos(e),
          s = this.getTableColumns(),
          o = this.isEmpty(i.getData()[s[t].getField()]),
          n = !!s[t - 1] && this.isEmpty(i.getData()[s[t - 1].getField()]),
          r = this.rowHeader ? s.slice(1, t) : s.slice(0, t),
          a = this.findJumpCol(i, r, !0, o, n);
        return a ? a.getPosition() - 1 : t;
      }
      findJumpCellRight(e, t) {
        var i = this.getRowByRangePos(e),
          s = this.getTableColumns(),
          o = this.isEmpty(i.getData()[s[t].getField()]),
          n = !!s[t + 1] && this.isEmpty(i.getData()[s[t + 1].getField()]),
          r = this.findJumpCol(i, s.slice(t + 1, s.length), !1, o, n);
        return r ? r.getPosition() - 1 : t;
      }
      findJumpCellUp(e, t) {
        var i = this.getColumnByRangePos(t),
          s = this.getTableRows(),
          o = this.isEmpty(s[e].getData()[i.getField()]),
          n = !!s[e - 1] && this.isEmpty(s[e - 1].getData()[i.getField()]),
          r = this.findJumpRow(i, s.slice(0, e), !0, o, n);
        return r ? r.position - 1 : e;
      }
      findJumpCellDown(e, t) {
        var i = this.getColumnByRangePos(t),
          s = this.getTableRows(),
          o = this.isEmpty(s[e].getData()[i.getField()]),
          n = !!s[e + 1] && this.isEmpty(s[e + 1].getData()[i.getField()]),
          r = this.findJumpRow(i, s.slice(e + 1, s.length), !1, o, n);
        return r ? r.position - 1 : e;
      }
      newSelection(e, t) {
        var i;
        if ("column" === t.type) {
          if (!this.columnSelection) return;
          if (t === this.rowHeader) {
            i = this.resetRanges(), this.selecting = "all";
            var s,
              o = this.getCell(-1, -1);
            return s = this.rowHeader ? this.getCell(0, 1) : this.getCell(0, 0), void i.setBounds(s, o);
          }
          this.selecting = "column";
        } else t.column === this.rowHeader ? this.selecting = "row" : this.selecting = "cell";
        e.shiftKey ? this.activeRange.setBounds(!1, t, !0) : e.ctrlKey ? this.addRange().setBounds(t, void 0, !0) : this.resetRanges().setBounds(t, void 0, !0);
      }
      autoScroll(e, t, i) {
        var s,
          o,
          n,
          r = this.table.rowManager.element;
        void 0 === t && (t = this.getRowByRangePos(e.end.row).getElement()), void 0 === i && (i = this.getColumnByRangePos(e.end.col).getElement()), s = {
          left: i.offsetLeft,
          right: i.offsetLeft + i.offsetWidth,
          top: t.offsetTop,
          bottom: t.offsetTop + t.offsetHeight
        }, n = (o = {
          left: r.scrollLeft + this.getRowHeaderWidth(),
          right: Math.ceil(r.scrollLeft + r.clientWidth),
          top: r.scrollTop,
          bottom: r.scrollTop + r.offsetHeight - this.table.rowManager.scrollbarWidth
        }).top < s.top && s.top < o.bottom && o.top < s.bottom && s.bottom < o.bottom, o.left < s.left && s.left < o.right && o.left < s.right && s.right < o.right || (s.left < o.left ? r.scrollLeft = s.left - this.getRowHeaderWidth() : s.right > o.right && (r.scrollLeft = Math.min(s.right - r.clientWidth, s.left - this.getRowHeaderWidth()))), n || (s.top < o.top ? r.scrollTop = s.top : s.bottom > o.bottom && (r.scrollTop = s.bottom - r.clientHeight));
      }
      layoutChange() {
        this.overlay.style.visibility = "hidden", clearTimeout(this.layoutChangeTimeout), this.layoutChangeTimeout = setTimeout(this.layoutRanges.bind(this), 200);
      }
      redraw(e) {
        e && (this.selecting = "cell", this.setDefaultRange(), this.layoutElement());
      }
      layoutElement(e) {
        (e ? this.table.rowManager.getVisibleRows(!0) : this.table.rowManager.getRows()).forEach(e => {
          "row" === e.type && (this.layoutRow(e), e.cells.forEach(e => this.renderCell(e)));
        }), this.getTableColumns().forEach(e => {
          this.layoutColumn(e);
        }), this.layoutRanges();
      }
      layoutRow(e) {
        var t = e.getElement(),
          i = !1,
          s = this.ranges.some(t => t.occupiesRow(e));
        "row" === this.selecting ? i = s : "all" === this.selecting && (i = !0), t.classList.toggle("tabulator-range-selected", i), t.classList.toggle("tabulator-range-highlight", s);
      }
      layoutColumn(e) {
        var t = e.getElement(),
          i = !1,
          s = this.ranges.some(t => t.occupiesColumn(e));
        "column" === this.selecting ? i = s : "all" === this.selecting && (i = !0), t.classList.toggle("tabulator-range-selected", i), t.classList.toggle("tabulator-range-highlight", s);
      }
      layoutRanges() {
        var e, t, i;
        this.table.initialized && (e = this.getActiveCell()) && (t = e.getElement(), i = e.row.getElement(), this.table.rtl ? this.activeRangeCellElement.style.right = i.offsetWidth - t.offsetLeft - t.offsetWidth + "px" : this.activeRangeCellElement.style.left = i.offsetLeft + t.offsetLeft + "px", this.activeRangeCellElement.style.top = i.offsetTop + "px", this.activeRangeCellElement.style.width = t.offsetWidth + "px", this.activeRangeCellElement.style.height = i.offsetHeight + "px", this.ranges.forEach(e => e.layout()), this.overlay.style.visibility = "visible");
      }
      getCell(e, t) {
        var i;
        return t < 0 && (t = this.getTableColumns().length + t) < 0 ? null : (e < 0 && (e = this.getTableRows().length + e), (i = this.table.rowManager.getRowFromPosition(e + 1)) ? i.getCells(!1, !0).filter(e => e.column.visible)[t] : null);
      }
      getActiveCell() {
        if (this.activeRange) return this.getCell(this.activeRange.start.row, this.activeRange.start.col);
      }
      getRowByRangePos(e) {
        return this.getTableRows()[e];
      }
      getColumnByRangePos(e) {
        return this.getTableColumns()[e];
      }
      getTableRows() {
        return this.table.rowManager.getDisplayRows().filter(e => "row" === e.type);
      }
      getTableColumns() {
        return this.table.columnManager.getVisibleColumnsByIndex();
      }
      setActiveRange(e) {
        this.activeRange = e, this.dispatch("range-active-changed", e);
      }
      addRange(e, t) {
        var i;
        return !0 !== this.maxRanges && this.ranges.length >= this.maxRanges && this.ranges.shift().destroy(), i = new Ie(this.table, this, {
          start: e,
          end: t
        }), this.tabAnchorCol = null, this.setActiveRange(i), this.ranges.push(i), this.rangeContainer.appendChild(i.element), i;
      }
      createDefaultRange() {
        var e, t, i;
        return e = this.addRange(), this.table.rowManager.activeRows.length && (i = this.table.rowManager.activeRows[0].cells.filter(e => e.column.visible), (t = i[this.rowHeader ? 1 : 0]) && (e.setBounds(t), this.options("selectableRangeAutoFocus") && this.initializeFocus(t))), e;
      }
      clearRanges() {
        this.ranges.forEach(e => e.destroy()), this.ranges = [];
      }
      setDefaultRange() {
        this.clearRanges(), this.options("selectableRangeInitializeDefault") && this.createDefaultRange();
      }
      resetRanges() {
        return this.clearRanges(), this.createDefaultRange();
      }
      tableDestroyed() {
        document.removeEventListener("mouseup", this.mouseUpEvent), this.fillHandle?.destroy(), this.table.rowManager.element.removeEventListener("keydown", this.keyDownEvent);
      }
      selectedRows(e) {
        return e ? this.activeRange.getRows().map(e => e.getComponent()) : this.activeRange.getRows();
      }
      selectedColumns(e) {
        return e ? this.activeRange.getColumns().map(e => e.getComponent()) : this.activeRange.getColumns();
      }
      getRowHeaderWidth() {
        return this.rowHeader ? this.rowHeader.getElement().offsetWidth : 0;
      }
      isEmpty(e) {
        return null == e || "" === e;
      }
    },
    SelectRowModule: class extends M {
      static moduleName = "selectRow";
      static moduleExtensions = Be;
      constructor(e) {
        super(e), this.selecting = !1, this.lastClickedRow = !1, this.selectPrev = [], this.selectedRows = [], this.headerCheckboxElement = null, this.registerTableOption("selectableRows", "highlight"), this.registerTableOption("selectableRowsRangeMode", "drag"), this.registerTableOption("selectableRowsRollingSelection", !0), this.registerTableOption("selectableRowsPersistence", !0), this.registerTableOption("selectableRowsCheck", function (e, t) {
          return !0;
        }), this.registerTableFunction("selectRow", this.selectRows.bind(this)), this.registerTableFunction("deselectRow", this.deselectRows.bind(this)), this.registerTableFunction("toggleSelectRow", this.toggleRow.bind(this)), this.registerTableFunction("getSelectedRows", this.getSelectedRows.bind(this)), this.registerTableFunction("getSelectedData", this.getSelectedData.bind(this)), this.registerComponentFunction("row", "select", this.selectRows.bind(this)), this.registerComponentFunction("row", "deselect", this.deselectRows.bind(this)), this.registerComponentFunction("row", "toggleSelect", this.toggleRow.bind(this)), this.registerComponentFunction("row", "isSelected", this.isRowSelected.bind(this));
      }
      initialize() {
        this.deprecatedOptionsCheck(), "highlight" === this.table.options.selectableRows && this.table.options.selectableRange && (this.table.options.selectableRows = !1), !1 !== this.table.options.selectableRows && (this.subscribe("row-init", this.initializeRow.bind(this)), this.subscribe("row-deleting", this.rowDeleted.bind(this)), this.subscribe("rows-wipe", this.clearSelectionData.bind(this)), this.subscribe("rows-retrieve", this.rowRetrieve.bind(this)), this.table.options.selectableRows && !this.table.options.selectableRowsPersistence && this.subscribe("data-refreshing", this.deselectRows.bind(this)));
      }
      deprecatedOptionsCheck() {}
      rowRetrieve(e, t) {
        return "selected" === e ? this.selectedRows : t;
      }
      rowDeleted(e) {
        this._deselectRow(e, !0);
      }
      clearSelectionData(e) {
        var t = this.selectedRows.length;
        this.selecting = !1, this.lastClickedRow = !1, this.selectPrev = [], this.selectedRows = [], t && !0 !== e && this._rowSelectionChanged();
      }
      initializeRow(e) {
        var t = this,
          i = t.checkRowSelectability(e),
          s = e.getElement(),
          o = function () {
            setTimeout(function () {
              t.selecting = !1;
            }, 50), document.body.removeEventListener("mouseup", o);
          };
        e.modules.select = {
          selected: !1
        }, s.classList.toggle("tabulator-selectable", i), s.classList.toggle("tabulator-unselectable", !i), t.checkRowSelectability(e) && t.table.options.selectableRows && "highlight" != t.table.options.selectableRows && ("click" === t.table.options.selectableRowsRangeMode ? s.addEventListener("click", this.handleComplexRowClick.bind(this, e)) : (s.addEventListener("click", function (i) {
          t.table.modExists("edit") && t.table.modules.edit.getCurrentCell() || t.table._clearSelection(), t.selecting || t.toggleRow(e);
        }), s.addEventListener("mousedown", function (i) {
          if (i.shiftKey) return t.table._clearSelection(), t.selecting = !0, t.selectPrev = [], document.body.addEventListener("mouseup", o), document.body.addEventListener("keyup", o), t.toggleRow(e), !1;
        }), s.addEventListener("mouseenter", function (i) {
          t.selecting && (t.table._clearSelection(), t.toggleRow(e), t.selectPrev[1] == e && t.toggleRow(t.selectPrev[0]));
        }), s.addEventListener("mouseout", function (i) {
          t.selecting && (t.table._clearSelection(), t.selectPrev.unshift(e));
        })));
      }
      handleComplexRowClick(e, t) {
        if (t.shiftKey) {
          this.table._clearSelection(), this.lastClickedRow = this.lastClickedRow || e;
          var i = this.table.rowManager.getDisplayRowIndex(this.lastClickedRow),
            s = this.table.rowManager.getDisplayRowIndex(e),
            o = i <= s ? i : s,
            n = i >= s ? i : s,
            r = this.table.rowManager.getDisplayRows().slice(0).splice(o, n - o + 1);
          t.ctrlKey || t.metaKey ? (r.forEach(t => {
            t !== this.lastClickedRow && (!0 === this.table.options.selectableRows || this.isRowSelected(e) || this.selectedRows.length < this.table.options.selectableRows) && this.toggleRow(t);
          }), this.lastClickedRow = e) : (this.deselectRows(void 0, !0), !0 !== this.table.options.selectableRows && r.length > this.table.options.selectableRows && (r = r.slice(0, this.table.options.selectableRows)), this.selectRows(r)), this.table._clearSelection();
        } else t.ctrlKey || t.metaKey ? (this.toggleRow(e), this.lastClickedRow = e) : (this.deselectRows(void 0, !0), 1 === this.selectedRows.length && this.isRowSelected(e) || this.selectRows(e), this.lastClickedRow = e);
      }
      checkRowSelectability(e) {
        return !(!e || "row" !== e.type) && this.table.options.selectableRowsCheck.call(this.table, e.getComponent());
      }
      toggleRow(e) {
        this.checkRowSelectability(e) && (e.modules.select && e.modules.select.selected ? this._deselectRow(e) : this._selectRow(e));
      }
      selectRows(e) {
        var t,
          i,
          s = [];
        switch (typeof e) {
          case "undefined":
            t = this.table.rowManager.rows;
            break;
          case "number":
            t = this.table.rowManager.findRow(e);
            break;
          case "string":
            (t = this.table.rowManager.findRow(e)) || (t = this.table.rowManager.getRows(e));
            break;
          default:
            t = e;
        }
        Array.isArray(t) ? t.length && (t.forEach(e => {
          (i = this._selectRow(e, !0)) && s.push(i);
        }), this._rowSelectionChanged(!1, s)) : t && this._selectRow(t, !1);
      }
      _selectRow(e, t, i) {
        if (!isNaN(this.table.options.selectableRows) && !0 !== this.table.options.selectableRows && !i && this.selectedRows.length >= this.table.options.selectableRows) {
          if (!this.table.options.selectableRowsRollingSelection) return !1;
          this._deselectRow(this.selectedRows[0]);
        }
        var s = this.table.rowManager.findRow(e);
        if (s) {
          if (-1 == this.selectedRows.indexOf(s)) return s.getElement().classList.add("tabulator-selected"), s.modules.select || (s.modules.select = {}), s.modules.select.selected = !0, s.modules.select.checkboxEl && (s.modules.select.checkboxEl.checked = !0), this.selectedRows.push(s), this.table.options.dataTreeSelectPropagate && this.childRowSelection(s, !0), this.dispatchExternal("rowSelected", s.getComponent()), this._rowSelectionChanged(t, s), s;
        } else t || console.warn("Selection Error - No such row found, ignoring selection:" + e);
      }
      isRowSelected(e) {
        return -1 !== this.selectedRows.indexOf(e);
      }
      deselectRows(e, t) {
        var i,
          s,
          o = [];
        switch (typeof e) {
          case "undefined":
            i = Object.assign([], this.selectedRows);
            break;
          case "number":
            i = this.table.rowManager.findRow(e);
            break;
          case "string":
            (i = this.table.rowManager.findRow(e)) || (i = this.table.rowManager.getRows(e));
            break;
          default:
            i = e;
        }
        Array.isArray(i) ? i.length && (i.forEach(e => {
          (s = this._deselectRow(e, !0, !0)) && o.push(s);
        }), this._rowSelectionChanged(t, [], o)) : i && this._deselectRow(i, t, !0);
      }
      _deselectRow(e, t) {
        var i,
          s,
          o = this,
          n = o.table.rowManager.findRow(e);
        if (n) {
          if ((i = o.selectedRows.findIndex(function (e) {
            return e == n;
          })) > -1) return (s = n.getElement()) && s.classList.remove("tabulator-selected"), n.modules.select || (n.modules.select = {}), n.modules.select.selected = !1, n.modules.select.checkboxEl && (n.modules.select.checkboxEl.checked = !1), o.selectedRows.splice(i, 1), this.table.options.dataTreeSelectPropagate && this.childRowSelection(n, !1), this.dispatchExternal("rowDeselected", n.getComponent()), o._rowSelectionChanged(t, void 0, n), n;
        } else t || console.warn("Deselection Error - No such row found, ignoring selection:" + e);
      }
      getSelectedData() {
        var e = [];
        return this.selectedRows.forEach(function (t) {
          e.push(t.getData());
        }), e;
      }
      getSelectedRows() {
        var e = [];
        return this.selectedRows.forEach(function (t) {
          e.push(t.getComponent());
        }), e;
      }
      _rowSelectionChanged(e, t = [], i = []) {
        this.headerCheckboxElement && (0 === this.selectedRows.length ? (this.headerCheckboxElement.checked = !1, this.headerCheckboxElement.indeterminate = !1) : this.table.rowManager.rows.length === this.selectedRows.length ? (this.headerCheckboxElement.checked = !0, this.headerCheckboxElement.indeterminate = !1) : (this.headerCheckboxElement.indeterminate = !0, this.headerCheckboxElement.checked = !1)), e || (Array.isArray(t) || (t = [t]), t = t.map(e => e.getComponent()), Array.isArray(i) || (i = [i]), i = i.map(e => e.getComponent()), this.dispatchExternal("rowSelectionChanged", this.getSelectedData(), this.getSelectedRows(), t, i));
      }
      registerRowSelectCheckbox(e, t) {
        e._row.modules.select || (e._row.modules.select = {}), e._row.modules.select.checkboxEl = t;
      }
      registerHeaderSelectCheckbox(e) {
        this.headerCheckboxElement = e;
      }
      childRowSelection(e, t) {
        var i = this.table.modules.dataTree.getChildren(e, !0, !0);
        if (t) for (let e of i) this._selectRow(e, !0);else for (let e of i) this._deselectRow(e, !0);
      }
    },
    SortModule: Ke,
    SpreadsheetModule: class extends M {
      static moduleName = "spreadsheet";
      constructor(e) {
        super(e), this.sheets = [], this.element = null, this.registerTableOption("spreadsheet", !1), this.registerTableOption("spreadsheetRows", 50), this.registerTableOption("spreadsheetColumns", 50), this.registerTableOption("spreadsheetColumnDefinition", {}), this.registerTableOption("spreadsheetOutputFull", !1), this.registerTableOption("spreadsheetData", !1), this.registerTableOption("spreadsheetSheets", !1), this.registerTableOption("spreadsheetSheetTabs", !1), this.registerTableOption("spreadsheetSheetTabsElement", !1), this.registerTableFunction("setSheets", this.setSheets.bind(this)), this.registerTableFunction("addSheet", this.addSheet.bind(this)), this.registerTableFunction("getSheets", this.getSheets.bind(this)), this.registerTableFunction("getSheetDefinitions", this.getSheetDefinitions.bind(this)), this.registerTableFunction("setSheetData", this.setSheetData.bind(this)), this.registerTableFunction("getSheet", this.getSheet.bind(this)), this.registerTableFunction("getSheetData", this.getSheetData.bind(this)), this.registerTableFunction("clearSheet", this.clearSheet.bind(this)), this.registerTableFunction("removeSheet", this.removeSheetFunc.bind(this)), this.registerTableFunction("activeSheet", this.activeSheetFunc.bind(this));
      }
      initialize() {
        this.options("spreadsheet") && (this.subscribe("table-initialized", this.tableInitialized.bind(this)), this.subscribe("data-loaded", this.loadRemoteData.bind(this)), this.table.options.index = "_id", this.options("spreadsheetData") && this.options("spreadsheetSheets") && (console.warn("You cannot use spreadsheetData and spreadsheetSheets at the same time, ignoring spreadsheetData"), this.table.options.spreadsheetData = !1), this.compatibilityCheck(), this.options("spreadsheetSheetTabs") && this.initializeTabset());
      }
      compatibilityCheck() {
        this.options("data") && console.warn("Do not use the data option when working with spreadsheets, use either spreadsheetData or spreadsheetSheets to pass data into the table"), this.options("pagination") && console.warn("The spreadsheet module is not compatible with the pagination module"), this.options("groupBy") && console.warn("The spreadsheet module is not compatible with the row grouping module"), this.options("responsiveCollapse") && console.warn("The spreadsheet module is not compatible with the responsive collapse module");
      }
      initializeTabset() {
        this.element = document.createElement("div"), this.element.classList.add("tabulator-spreadsheet-tabs");
        var e = this.options("spreadsheetSheetTabsElement");
        !e || e instanceof HTMLElement || (e = document.querySelector(e)) || console.warn("Unable to find element matching spreadsheetSheetTabsElement selector:", this.options("spreadsheetSheetTabsElement")), e ? e.appendChild(this.element) : this.footerAppend(this.element);
      }
      tableInitialized() {
        this.sheets.length ? this.loadSheet(this.sheets[0]) : this.options("spreadsheetSheets") ? this.loadSheets(this.options("spreadsheetSheets")) : this.options("spreadsheetData") && this.loadData(this.options("spreadsheetData"));
      }
      loadRemoteData(e, t, i) {
        return console.log("data", e, t, i), Array.isArray(e) ? (this.table.dataLoader.clearAlert(), this.dispatchExternal("dataLoaded", e), !e.length || Array.isArray(e[0]) ? this.loadData(e) : this.loadSheets(e)) : console.error("Spreadsheet Loading Error - Unable to process remote data due to invalid data type \nExpecting: array \nReceived: ", typeof e, "\nData:     ", e), !1;
      }
      loadData(e) {
        var t = {
          data: e
        };
        this.loadSheet(this.newSheet(t));
      }
      destroySheets() {
        this.sheets.forEach(e => {
          e.destroy();
        }), this.sheets = [], this.activeSheet = null;
      }
      loadSheets(e) {
        Array.isArray(e) || (e = []), this.destroySheets(), e.forEach(e => {
          this.newSheet(e);
        }), this.loadSheet(this.sheets[0]);
      }
      loadSheet(e) {
        this.activeSheet !== e && (this.activeSheet && this.activeSheet.unload(), this.activeSheet = e, e.load());
      }
      newSheet(e = {}) {
        var t;
        return e.rows || (e.rows = this.options("spreadsheetRows")), e.columns || (e.columns = this.options("spreadsheetColumns")), t = new qe(this, e), this.sheets.push(t), this.element && this.element.appendChild(t.element), t;
      }
      removeSheet(e) {
        var t,
          i = this.sheets.indexOf(e);
        this.sheets.length > 1 ? i > -1 && (this.sheets.splice(i, 1), e.destroy(), this.activeSheet === e && ((t = this.sheets[i - 1] || this.sheets[0]) ? this.loadSheet(t) : this.activeSheet = null)) : console.warn("Unable to remove sheet, at least one sheet must be active");
      }
      lookupSheet(e) {
        return e ? e instanceof qe ? e : e instanceof Xe ? e._sheet : this.sheets.find(t => t.key === e) || !1 : this.activeSheet;
      }
      setSheets(e) {
        return this.loadSheets(e), this.getSheets();
      }
      addSheet(e) {
        return this.newSheet(e).getComponent();
      }
      getSheetDefinitions() {
        return this.sheets.map(e => e.getDefinition());
      }
      getSheets() {
        return this.sheets.map(e => e.getComponent());
      }
      getSheet(e) {
        var t = this.lookupSheet(e);
        return !!t && t.getComponent();
      }
      setSheetData(e, t) {
        e && !t && (t = e, e = !1);
        var i = this.lookupSheet(e);
        return !!i && i.setData(t);
      }
      getSheetData(e) {
        var t = this.lookupSheet(e);
        return !!t && t.getData();
      }
      clearSheet(e) {
        var t = this.lookupSheet(e);
        return !!t && t.clear();
      }
      removeSheetFunc(e) {
        var t = this.lookupSheet(e);
        t && this.removeSheet(t);
      }
      activeSheetFunc(e) {
        var t = this.lookupSheet(e);
        return !!t && this.loadSheet(t);
      }
    },
    TooltipModule: class extends M {
      static moduleName = "tooltip";
      constructor(e) {
        super(e), this.tooltipSubscriber = null, this.headerSubscriber = null, this.timeout = null, this.popupInstance = null, this.registerTableOption("tooltipDelay", 300), this.registerColumnOption("tooltip"), this.registerColumnOption("headerTooltip");
      }
      initialize() {
        this.deprecatedOptionsCheck(), this.subscribe("column-init", this.initializeColumn.bind(this));
      }
      deprecatedOptionsCheck() {}
      initializeColumn(e) {
        e.definition.headerTooltip && !this.headerSubscriber && (this.headerSubscriber = !0, this.subscribe("column-mousemove", this.mousemoveCheck.bind(this, "headerTooltip")), this.subscribe("column-mouseout", this.mouseoutCheck.bind(this, "headerTooltip"))), e.definition.tooltip && !this.tooltipSubscriber && (this.tooltipSubscriber = !0, this.subscribe("cell-mousemove", this.mousemoveCheck.bind(this, "tooltip")), this.subscribe("cell-mouseout", this.mouseoutCheck.bind(this, "tooltip")));
      }
      mousemoveCheck(e, t, i) {
        var s = "tooltip" === e ? i.column.definition.tooltip : i.definition.headerTooltip;
        s && (this.clearPopup(), this.timeout = setTimeout(this.loadTooltip.bind(this, t, i, s), this.table.options.tooltipDelay));
      }
      mouseoutCheck(e, t, i) {
        this.popupInstance || this.clearPopup();
      }
      clearPopup(e, t, i) {
        clearTimeout(this.timeout), this.timeout = null, this.popupInstance && this.popupInstance.hide();
      }
      loadTooltip(e, t, i) {
        var s, o, r;
        "function" == typeof i && (i = i(e, t.getComponent(), function (e) {
          o = e;
        })), i instanceof HTMLElement ? s = i : (s = document.createElement("div"), !0 === i && (t instanceof n ? i = t.value : t.definition.field ? this.langBind("columns|" + t.definition.field, e => {
          s.innerHTML = i = e || t.definition.title;
        }) : i = t.definition.title), s.innerHTML = i), (i || 0 === i || !1 === i) && (s.classList.add("tabulator-tooltip"), s.addEventListener("mousemove", e => e.preventDefault()), this.popupInstance = this.popup(s), "function" == typeof o && this.popupInstance.renderCallback(o), r = this.popupInstance.containerEventCoords(e), this.popupInstance.show(r.x + 15, r.y + 15).hideOnBlur(() => {
          this.dispatchExternal("TooltipClosed", t.getComponent()), this.popupInstance = null;
        }), this.dispatchExternal("TooltipOpened", t.getComponent()));
      }
    },
    ValidateModule: $e
  });
  globalThis.Tabulator = class extends O {
    static extendModule() {
      O.initializeModuleBinder(Qe), O._extendModule(...arguments);
    }
    static registerModule() {
      O.initializeModuleBinder(Qe), O._registerModule(...arguments);
    }
    constructor(e, t, i) {
      super(e, t, Qe);
    }
  };
