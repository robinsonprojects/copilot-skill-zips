const labelBounds = ["<", ">"];
const labelSpace = " ";
const labelRangeSeparator = " - ";
function IB(r, e) {
    r.isDisposed() || r.dispatchAction({
      type: "dataZoom",
      animation: {
        easing: "cubicOut",
        duration: 100
      },
      batch: e
    });
  }
  function OB(r, e, t, i) {
    return r.coordinateSystem.containPoint([t, i]);
  }
  function LB(r, e, t) {
    var i,
      n = "type_",
      a = {
        type_true: 2,
        type_move: 1,
        type_false: 0,
        type_undefined: -1
      },
      o = !0,
      s,
      l;
    return r.each(function (u) {
      var f = u.model,
        c = f.get("disabled", !0) ? !1 : f.get("zoomLock", !0) ? "move" : !0;
      a[n + c] > a[n + i] && (i = c), o = o && f.get("preventDefaultMouseMove", !0), s = G(f.get("cursorGrab", !0), s), l = G(f.get("cursorGrabbing", !0), l);
    }), {
      controlType: i,
      opt: {
        zoomOnMouseWheel: !0,
        moveOnMouseMove: !0,
        moveOnMouseWheel: !0,
        preventDefaultMouseMove: !!o,
        api: t,
        zInfo: {
          component: e.model
        },
        triggerInfo: {
          roamTrigger: null,
          isInSelf: e.containsPoint
        },
        cursorGrab: s,
        cursorGrabbing: l
      }
    };
  }
  function AD(r) {
    r.registerUpdateLifecycle("coordsys:aftercreate", function (e, t) {
      var i = p0(t),
        n = i.coordSysRecordMap || (i.coordSysRecordMap = H());
      n.each(function (a) {
        a.dataZoomInfoMap = null;
      }), e.eachComponent({
        mainType: "dataZoom",
        subType: "inside"
      }, function (a) {
        var o = wh(a);
        T(o.infoList, function (s) {
          var l = s.model.uid,
            u = n.get(l) || n.set(l, EB(t, s.model)),
            f = u.dataZoomInfoMap || (u.dataZoomInfoMap = H());
          f.set(a.uid, {
            dzReferCoordSysInfo: s,
            model: a,
            getRange: null
          });
        });
      }), n.each(function (a) {
        var o = a.controller,
          s,
          l = a.dataZoomInfoMap;
        if (l) {
          var u = l.keys()[0];
          u != null && (s = l.get(u));
        }
        if (!s) {
          CD(n, a);
          return;
        }
        var f = LB(l, a, t);
        o.enable(f.controlType, f.opt), Mn(a, "dispatchAction", s.model.get("throttle", !0), "fixRate");
      });
    });
  }
  var RB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = "dataZoom.inside", t;
      }
      return e.prototype.render = function (t, i, n) {
        if (r.prototype.render.apply(this, arguments), t.noTarget()) {
          this._clear();
          return;
        }
        this.range = t.getPercentRange(), TD(n, t, {
          pan: W(h0.pan, this),
          zoom: W(h0.zoom, this),
          scrollMove: W(h0.scrollMove, this)
        });
      }, e.prototype.dispose = function () {
        this._clear(), r.prototype.dispose.apply(this, arguments);
      }, e.prototype._clear = function () {
        wD(this.api, this.dataZoomModel), this.range = null;
      }, e.type = "dataZoom.inside", e;
    }(Ah),
    h0 = {
      zoom: function (r, e, t, i) {
        var n = this.range,
          a = n.slice(),
          o = r.axisModels[0];
        if (o) {
          var s = v0[e](null, [i.originX, i.originY], o, t, r),
            l = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0],
            u = Math.max(1 / i.scale, 0);
          a[0] = (a[0] - l) * u + l, a[1] = (a[1] - l) * u + l;
          var f = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
          if (Kr(0, a, [0, 100], 0, f.minSpan, f.maxSpan), this.range = a, n[0] !== a[0] || n[1] !== a[1]) return a;
        }
      },
      pan: MD(function (r, e, t, i, n, a) {
        var o = v0[i]([a.oldX, a.oldY], [a.newX, a.newY], e, n, t);
        return o.signal * (r[1] - r[0]) * o.pixel / o.pixelLength;
      }),
      scrollMove: MD(function (r, e, t, i, n, a) {
        var o = v0[i]([0, 0], [a.scrollDelta, a.scrollDelta], e, n, t);
        return o.signal * (r[1] - r[0]) * a.scrollDelta;
      })
    };
  function MD(r) {
    return function (e, t, i, n) {
      var a = this.range,
        o = a.slice(),
        s = e.axisModels[0];
      if (s) {
        var l = r(o, s, e, t, i, n);
        if (Kr(l, o, [0, 100], "all"), this.range = o, a[0] !== o[0] || a[1] !== o[1]) return o;
      }
    };
  }
  var v0 = {
      grid: function (r, e, t, i, n) {
        var a = t.axis,
          o = {},
          s = n.model.coordinateSystem.getRect();
        return r = r || [0, 0], a.dim === "x" ? (o.pixel = e[0] - r[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - r[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
      },
      polar: function (r, e, t, i, n) {
        var a = t.axis,
          o = {},
          s = n.model.coordinateSystem,
          l = s.getRadiusAxis().getExtent(),
          u = s.getAngleAxis().getExtent();
        return r = r ? s.pointToCoord(r) : [0, 0], e = s.pointToCoord(e), t.mainType === "radiusAxis" ? (o.pixel = e[0] - r[0], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = e[1] - r[1], o.pixelLength = u[1] - u[0], o.pixelStart = u[0], o.signal = a.inverse ? -1 : 1), o;
      },
      singleAxis: function (r, e, t, i, n) {
        var a = t.axis,
          o = n.model.coordinateSystem.getRect(),
          s = {};
        return r = r || [0, 0], a.orient === "horizontal" ? (s.pixel = e[0] - r[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = e[1] - r[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
      }
    },
    DD = RB;
  function ED(r) {
    bu(r), r.registerComponentModel(bD), r.registerComponentView(DD), AD(r);
  }
  var NB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.type = "dataZoom.slider", e.layoutMode = "box", e.defaultOption = Ar(Ms.defaultOption, {
        show: !0,
        right: "ph",
        top: "ph",
        width: "ph",
        height: "ph",
        left: null,
        bottom: null,
        borderColor: F.color.accent10,
        borderRadius: 0,
        backgroundColor: F.color.transparent,
        dataBackground: {
          lineStyle: {
            color: F.color.accent30,
            width: .5
          },
          areaStyle: {
            color: F.color.accent20,
            opacity: .2
          }
        },
        selectedDataBackground: {
          lineStyle: {
            color: F.color.accent40,
            width: .5
          },
          areaStyle: {
            color: F.color.accent20,
            opacity: .3
          }
        },
        fillerColor: "rgba(135,175,274,0.2)",
        handleIcon: "path://M-9.35,34.56V42m0-40V9.5m-2,0h4a2,2,0,0,1,2,2v21a2,2,0,0,1-2,2h-4a2,2,0,0,1-2-2v-21A2,2,0,0,1-11.35,9.5Z",
        handleSize: "100%",
        handleStyle: {
          color: F.color.neutral00,
          borderColor: F.color.accent20
        },
        moveHandleSize: 7,
        moveHandleIcon: "path://M-320.9-50L-320.9-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-348-41-339-50-320.9-50z M-212.3-50L-212.3-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-239.4-41-230.4-50-212.3-50z M-103.7-50L-103.7-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-130.9-41-121.8-50-103.7-50z",
        moveHandleStyle: {
          color: F.color.accent40,
          opacity: .5
        },
        showDetail: !0,
        showDataShadow: "auto",
        realtime: !0,
        zoomLock: !1,
        textStyle: {
          color: F.color.tertiary
        },
        brushSelect: !0,
        brushStyle: {
          color: F.color.accent30,
          opacity: .3
        },
        emphasis: {
          handleLabel: {
            show: !0
          },
          handleStyle: {
            borderColor: F.color.accent40
          },
          moveHandleStyle: {
            opacity: .8
          }
        },
        defaultLocationEdgeGap: 15
      }), e;
    }(Ms),
    ID = NB;
  var Au = fe,
    kB = 1,
    d0 = 30,
    zB = 7,
    Mu = "horizontal",
    OD = "vertical",
    UB = 5,
    BB = ["line", "bar", "candlestick", "scatter"],
    VB = {
      easing: "cubicOut",
      duration: 100,
      delay: 0
    },
    FB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t._displayables = {}, t;
      }
      return e.prototype.init = function (t, i) {
        this.api = i, this._onBrush = W(this._onBrush, this), this._onBrushEnd = W(this._onBrushEnd, this);
      }, e.prototype.render = function (t, i, n, a) {
        if (r.prototype.render.apply(this, arguments), Mn(this, "_dispatchZoomAction", t.get("throttle"), "fixRate"), this._orient = t.getOrient(), t.get("show") === !1) {
          this.group.removeAll();
          return;
        }
        if (t.noTarget()) {
          this._clear(), this.group.removeAll();
          return;
        }
        (!a || a.type !== "dataZoom" || a.from !== this.uid) && this._buildView(), this._updateView();
      }, e.prototype.dispose = function () {
        this._clear(), r.prototype.dispose.apply(this, arguments);
      }, e.prototype._clear = function () {
        Ga(this, "_dispatchZoomAction");
        var t = this.api.getZr();
        t.off("mousemove", this._onBrush), t.off("mouseup", this._onBrushEnd);
      }, e.prototype._buildView = function () {
        var t = this.group;
        t.removeAll(), this._brushing = !1, this._displayables.brushRect = null, this._resetLocation(), this._resetInterval();
        var i = this._displayables.sliderGroup = new ge();
        this._renderBackground(), this._renderHandle(), this._renderDataShadow(), t.add(i), this._positionGroup();
      }, e.prototype._resetLocation = function () {
        var t = this.dataZoomModel,
          i = this.api,
          n = t.get("brushSelect"),
          a = n ? zB : 0,
          o = bn(t, i).refContainer,
          s = this._findCoordRect(),
          l = t.get("defaultLocationEdgeGap", !0) || 0,
          u = this._orient === Mu ? {
            right: o.width - s.x - s.width,
            top: o.height - d0 - l - a,
            width: s.width,
            height: d0
          } : {
            right: l,
            top: s.y,
            width: d0,
            height: s.height
          },
          f = Dr(t.option);
        T(["right", "top", "width", "height"], function (p) {
          f[p] === "ph" && (f[p] = u[p]);
        });
        var c = Rt(f, o);
        this._location = {
          x: c.x,
          y: c.y
        }, this._size = [c.width, c.height], this._orient === OD && this._size.reverse();
      }, e.prototype._positionGroup = function () {
        var t = this.group,
          i = this._location,
          n = this._orient,
          a = this.dataZoomModel.getFirstTargetAxisModel(),
          o = a && a.get("inverse"),
          s = this._displayables.sliderGroup,
          l = (this._dataShadowInfo || {}).otherAxisInverse;
        s.attr(n === Mu && !o ? {
          scaleY: l ? 1 : -1,
          scaleX: 1
        } : n === Mu && o ? {
          scaleY: l ? 1 : -1,
          scaleX: -1
        } : n === OD && !o ? {
          scaleY: l ? -1 : 1,
          scaleX: 1,
          rotation: Math.PI / 2
        } : {
          scaleY: l ? -1 : 1,
          scaleX: -1,
          rotation: Math.PI / 2
        });
        var u = t.getBoundingRect([s]),
          f = isNaN(u.x) ? 0 : u.x,
          c = isNaN(u.y) ? 0 : u.y;
        t.x = i.x - f, t.y = i.y - c, t.markRedraw();
      }, e.prototype._getViewExtent = function () {
        return [0, this._size[0]];
      }, e.prototype._renderBackground = function () {
        var t = this.dataZoomModel,
          i = this._size,
          n = this._displayables.sliderGroup,
          a = t.get("brushSelect");
        n.add(new Au({
          silent: !0,
          shape: {
            x: 0,
            y: 0,
            width: i[0],
            height: i[1]
          },
          style: {
            fill: t.get("backgroundColor")
          },
          z2: -40
        }));
        var o = new Au({
            shape: {
              x: 0,
              y: 0,
              width: i[0],
              height: i[1]
            },
            style: {
              fill: "transparent"
            },
            z2: 0,
            onclick: W(this._onClickPanel, this)
          }),
          s = this.api.getZr();
        a ? (o.on("mousedown", this._onBrushStart, this), o.cursor = "crosshair", s.on("mousemove", this._onBrush), s.on("mouseup", this._onBrushEnd)) : (s.off("mousemove", this._onBrush), s.off("mouseup", this._onBrushEnd)), n.add(o);
      }, e.prototype._renderDataShadow = function () {
        var t = this._dataShadowInfo = this._prepareDataShadowInfo();
        if (this._displayables.dataShadowSegs = [], !t) return;
        var i = this._size,
          n = this._shadowSize || [],
          a = t.series,
          o = a.getRawData(),
          s = a.getShadowDim && a.getShadowDim(),
          l = s && o.getDimensionInfo(s) ? a.getShadowDim() : t.otherDim;
        if (l == null) return;
        var u = this._shadowPolygonPts,
          f = this._shadowPolylinePts;
        if (o !== this._shadowData || l !== this._shadowDim || i[0] !== n[0] || i[1] !== n[1]) {
          var c = o.getDataExtent(t.thisDim),
            p = o.getDataExtent(l),
            h = (p[1] - p[0]) * .3;
          p = [p[0] - h, p[1] + h];
          var v = [0, i[1]],
            d = [0, i[0]],
            g = [[i[0], 0], [0, 0]],
            m = [],
            y = d[1] / Math.max(1, o.count() - 1),
            _ = i[0] / (c[1] - c[0]),
            x = t.thisAxis.type === "time",
            S = -y,
            b = Math.round(o.count() / i[0]),
            w;
          o.each([t.thisDim, l], function (I, E, O) {
            if (b > 0 && O % b) {
              x || (S += y);
              return;
            }
            S = x ? (+I - c[0]) * _ : S + y;
            var N = E == null || isNaN(E) || E === "",
              z = N ? 0 : be(E, p, v, !0);
            N && !w && O ? (g.push([g[g.length - 1][0], 0]), m.push([m[m.length - 1][0], 0])) : !N && w && (g.push([S, 0]), m.push([S, 0])), N || (g.push([S, z]), m.push([S, z])), w = N;
          }), u = this._shadowPolygonPts = g, f = this._shadowPolylinePts = m;
        }
        this._shadowData = o, this._shadowDim = l, this._shadowSize = [i[0], i[1]];
        var C = this.dataZoomModel;
        function M(I) {
          var E = C.getModel(I ? "selectedDataBackground" : "dataBackground"),
            O = new ge(),
            N = new Ri({
              shape: {
                points: u
              },
              segmentIgnoreThreshold: 1,
              style: E.getModel("areaStyle").getAreaStyle(),
              silent: !0,
              z2: -20
            }),
            z = new Sa({
              shape: {
                points: f
              },
              segmentIgnoreThreshold: 1,
              style: E.getModel("lineStyle").getLineStyle(),
              silent: !0,
              z2: -19
            });
          return O.add(N), O.add(z), O;
        }
        for (var A = 0; A < 3; A++) {
          var D = M(A === 1);
          this._displayables.sliderGroup.add(D), this._displayables.dataShadowSegs.push(D);
        }
      }, e.prototype._prepareDataShadowInfo = function () {
        var t = this.dataZoomModel,
          i = t.get("showDataShadow");
        if (i !== !1) {
          var n,
            a = this.ecModel;
          return t.eachTargetAxis(function (o, s) {
            var l = t.getAxisProxy(o, s).getTargetSeriesModels();
            T(l, function (u) {
              if (!n && !(i !== !0 && ae(BB, u.get("type")) < 0)) {
                var f = a.getComponent(Lr(o), s).axis,
                  c = HB(o),
                  p,
                  h = u.coordinateSystem;
                c != null && h.getOtherAxis && (p = h.getOtherAxis(f).inverse), c = u.getData().mapDimension(c);
                var v = u.getData().mapDimension(o);
                n = {
                  thisAxis: f,
                  series: u,
                  thisDim: v,
                  otherDim: c,
                  otherAxisInverse: p
                };
              }
            }, this);
          }, this), n;
        }
      }, e.prototype._renderHandle = function () {
        var t = this.group,
          i = this._displayables,
          n = i.handles = [null, null],
          a = i.handleLabels = [null, null],
          o = this._displayables.sliderGroup,
          s = this._size,
          l = this.dataZoomModel,
          u = this.api,
          f = l.get("borderRadius") || 0,
          c = l.get("brushSelect"),
          p = i.filler = new Au({
            silent: c,
            style: {
              fill: l.get("fillerColor")
            },
            textConfig: {
              position: "inside"
            }
          });
        o.add(p), o.add(new Au({
          silent: !0,
          subPixelOptimize: !0,
          shape: {
            x: 0,
            y: 0,
            width: s[0],
            height: s[1],
            r: f
          },
          style: {
            stroke: l.get("dataBackgroundColor") || l.get("borderColor"),
            lineWidth: kB,
            fill: F.color.transparent
          }
        })), T([0, 1], function (_) {
          var x = l.get("handleIcon");
          !Wl[x] && x.indexOf("path://") < 0 && x.indexOf("image://") < 0 && (x = "path://" + x);
          var S = et(x, -1, 0, 2, 2, null, !0);
          S.attr({
            cursor: GB(this._orient),
            draggable: !0,
            drift: W(this._onDragMove, this, _),
            ondragend: W(this._onDragEnd, this),
            onmouseover: W(this._onOverDataInfoTriggerArea, this, !0),
            onmouseout: W(this._onOverDataInfoTriggerArea, this, !1),
            z2: 5
          });
          var b = S.getBoundingRect(),
            w = l.get("handleSize");
          this._handleHeight = ze(w, this._size[1]), this._handleWidth = b.width / b.height * this._handleHeight, S.setStyle(l.getModel("handleStyle").getItemStyle()), S.style.strokeNoScale = !0, S.rectHover = !0, S.ensureState("emphasis").style = l.getModel(["emphasis", "handleStyle"]).getItemStyle(), gn(S);
          var C = l.get("handleColor");
          C != null && (S.style.fill = C), o.add(n[_] = S);
          var M = l.getModel("textStyle"),
            A = l.get("handleLabel") || {},
            D = A.show || !1;
          t.add(a[_] = new Se({
            silent: !0,
            invisible: !D,
            style: ot(M, {
              x: 0,
              y: 0,
              text: "",
              verticalAlign: "middle",
              align: "center",
              fill: M.getTextColor(),
              font: M.getFont()
            }),
            z2: 10
          }));
        }, this);
        var h = p;
        if (c) {
          var v = ze(l.get("moveHandleSize"), s[1]),
            d = i.moveHandle = new fe({
              style: l.getModel("moveHandleStyle").getItemStyle(),
              silent: !0,
              shape: {
                r: [0, 0, 2, 2],
                y: s[1] - .5,
                height: v
              }
            }),
            g = v * .8,
            m = i.moveHandleIcon = et(l.get("moveHandleIcon"), -g / 2, -g / 2, g, g, F.color.neutral00, !0);
          m.silent = !0, m.y = s[1] + v / 2 - .5, d.ensureState("emphasis").style = l.getModel(["emphasis", "moveHandleStyle"]).getItemStyle();
          var y = Math.min(s[1] / 2, Math.max(v, 10));
          h = i.moveZone = new fe({
            invisible: !0,
            shape: {
              y: s[1] - y,
              height: v + y
            }
          }), h.on("mouseover", function () {
            u.enterEmphasis(d);
          }).on("mouseout", function () {
            u.leaveEmphasis(d);
          }), o.add(d), o.add(m), o.add(h);
        }
        h.attr({
          draggable: !0,
          cursor: "grab",
          drift: W(this._onActualMoveZoneDrift, this),
          ondragstart: W(this._onActualMoveZoneDragStart, this),
          ondragend: W(this._onActualMoveZoneDragEnd, this),
          onmouseover: W(this._onOverDataInfoTriggerArea, this, !0),
          onmouseout: W(this._onOverDataInfoTriggerArea, this, !1)
        });
      }, e.prototype._resetInterval = function () {
        var t = this._range = this.dataZoomModel.getPercentRange(),
          i = this._getViewExtent();
        this._handleEnds = [be(t[0], [0, 100], i, !0), be(t[1], [0, 100], i, !0)];
      }, e.prototype._updateInterval = function (t, i) {
        var n = this.dataZoomModel,
          a = this._handleEnds,
          o = this._getViewExtent(),
          s = n.findRepresentativeAxisProxy().getMinMaxSpan(),
          l = [0, 100];
        Kr(i, a, o, n.get("zoomLock") ? "all" : t, s.minSpan != null ? be(s.minSpan, l, o, !0) : null, s.maxSpan != null ? be(s.maxSpan, l, o, !0) : null);
        var u = this._range,
          f = this._range = it([be(a[0], o, l, !0), be(a[1], o, l, !0)]);
        return !u || u[0] !== f[0] || u[1] !== f[1];
      }, e.prototype._updateView = function (t) {
        var i = this._displayables,
          n = this._handleEnds,
          a = it(n.slice()),
          o = this._size;
        T([0, 1], function (h) {
          var v = i.handles[h],
            d = this._handleHeight;
          v.attr({
            scaleX: d / 2,
            scaleY: d / 2,
            x: n[h] + (h ? -1 : 1),
            y: o[1] / 2 - d / 2
          });
        }, this), i.filler.setShape({
          x: a[0],
          y: 0,
          width: a[1] - a[0],
          height: o[1]
        });
        var s = {
          x: a[0],
          width: a[1] - a[0]
        };
        i.moveHandle && (i.moveHandle.setShape(s), i.moveZone.setShape(s), i.moveZone.getBoundingRect(), i.moveHandleIcon && i.moveHandleIcon.attr("x", s.x + s.width / 2));
        for (var l = i.dataShadowSegs, u = [0, a[0], a[1], o[0]], f = 0; f < l.length; f++) {
          var c = l[f],
            p = c.getClipPath();
          p || (p = new fe(), c.setClipPath(p)), p.setShape({
            x: u[f],
            y: 0,
            width: u[f + 1] - u[f],
            height: o[1]
          });
        }
        this._updateDataInfo(t);
      }, e.prototype._updateDataInfo = function (t) {
        var i = this.dataZoomModel,
          n = this._displayables,
          a = n.handleLabels,
          o = this._orient,
          s = ["", ""];
        if (i.get("showDetail")) {
          var l = i.findRepresentativeAxisProxy(),
            u = l.getAxisModel().axis.scale;
          if (l) {
            var f = this._range,
              c;
            if (t) {
              var p = {
                  start: f[0],
                  end: f[1]
                },
                h = Ch(i, l);
              if (h) {
                var v = h.calculateDataWindow(p).percentInverted;
                p = {
                  start: v[0],
                  end: v[1]
                };
              }
              c = l.calculateDataWindow(p);
            } else c = l.getWindow();
            s = [LD(i, 0, c, u), LD(i, 1, c, u)];
          }
        }
        var d = it(this._handleEnds.slice());
        g.call(this, 0), g.call(this, 1);
        function g(m) {
          var y = ki(n.handles[m].parent, this.group),
            _ = Ll(m === 0 ? "right" : "left", y),
            x = this._handleWidth / 2 + UB,
            S = Hr([d[m] + (m === 0 ? -x : x), this._size[1] / 2], y);
          a[m].setStyle({
            x: S[0],
            y: S[1],
            verticalAlign: o === Mu ? "middle" : _,
            align: o === Mu ? _ : "center",
            text: s[m]
          });
        }
      }, e.prototype._onOverDataInfoTriggerArea = function (t) {
        this._isOverDataInfoTriggerArea = t, this._showDataInfo(t);
      }, e.prototype._showDataInfo = function (t) {
        var i = this.dataZoomModel.get("handleLabel") || {},
          n = i.show || !1,
          a = this.dataZoomModel.getModel(["emphasis", "handleLabel"]),
          o = a.get("show") || !1,
          s = t || this._dragging ? o : n,
          l = this._displayables,
          u = l.handleLabels;
        u[0].attr("invisible", !s), u[1].attr("invisible", !s), l.moveHandle && this.api[s ? "enterEmphasis" : "leaveEmphasis"](l.moveHandle, 1);
      }, e.prototype._onActualMoveZoneDrift = function (t, i, n) {
        this.api.getZr().setCursorStyle("grabbing"), this._onDragMove("all", t, i, n);
      }, e.prototype._onActualMoveZoneDragStart = function (t) {
        t.target.attr("cursor", "grabbing"), this._showDataInfo(!0);
      }, e.prototype._onActualMoveZoneDragEnd = function (t) {
        t.target.attr("cursor", "grab"), this._onDragEnd();
      }, e.prototype._onDragMove = function (t, i, n, a) {
        this._dragging = !0, Vt(a.event);
        var o = this._displayables.sliderGroup.getLocalTransform(),
          s = Hr([i, n], o, !0),
          l = this._updateInterval(t, s[0]),
          u = this.dataZoomModel.get("realtime");
        this._updateView(!u), l && u && this._dispatchZoomAction(!0);
      }, e.prototype._onDragEnd = function () {
        this._dragging = !1, this._isOverDataInfoTriggerArea || this._showDataInfo(!1);
        var t = this.dataZoomModel.get("realtime");
        !t && this._dispatchZoomAction(!1);
      }, e.prototype._onClickPanel = function (t) {
        var i = this._size,
          n = this._displayables.sliderGroup.transformCoordToLocal(t.offsetX, t.offsetY);
        if (!(n[0] < 0 || n[0] > i[0] || n[1] < 0 || n[1] > i[1])) {
          var a = this._handleEnds,
            o = (a[0] + a[1]) / 2,
            s = this._updateInterval("all", n[0] - o);
          this._updateView(), s && this._dispatchZoomAction(!1);
        }
      }, e.prototype._onBrushStart = function (t) {
        var i = t.offsetX,
          n = t.offsetY;
        this._brushStart = new we(i, n), this._brushing = !0, this._brushStartTime = +new Date();
      }, e.prototype._onBrushEnd = function (t) {
        if (this._brushing) {
          var i = this._displayables.brushRect;
          if (this._brushing = !1, !!i) {
            i.attr("ignore", !0);
            var n = i.shape,
              a = +new Date();
            if (!(a - this._brushStartTime < 200 && Math.abs(n.width) < 5)) {
              var o = this._getViewExtent(),
                s = [0, 100],
                l = this._handleEnds = [n.x, n.x + n.width],
                u = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
              Kr(0, l, o, 0, u.minSpan != null ? be(u.minSpan, s, o, !0) : null, u.maxSpan != null ? be(u.maxSpan, s, o, !0) : null), this._range = it([be(l[0], o, s, !0), be(l[1], o, s, !0)]), this._updateView(), this._dispatchZoomAction(!1);
            }
          }
        }
      }, e.prototype._onBrush = function (t) {
        this._brushing && (Vt(t.event), this._updateBrushRect(t.offsetX, t.offsetY));
      }, e.prototype._updateBrushRect = function (t, i) {
        var n = this._displayables,
          a = this.dataZoomModel,
          o = n.brushRect;
        o || (o = n.brushRect = new Au({
          silent: !0,
          style: a.getModel("brushStyle").getItemStyle()
        }), n.sliderGroup.add(o)), o.attr("ignore", !1);
        var s = this._brushStart,
          l = this._displayables.sliderGroup,
          u = l.transformCoordToLocal(t, i),
          f = l.transformCoordToLocal(s.x, s.y),
          c = this._size;
        u[0] = Math.max(Math.min(c[0], u[0]), 0), o.setShape({
          x: f[0],
          y: 0,
          width: u[0] - f[0],
          height: c[1]
        });
      }, e.prototype._dispatchZoomAction = function (t) {
        var i = this._range;
        this.api.dispatchAction({
          type: "dataZoom",
          from: this.uid,
          dataZoomId: this.dataZoomModel.id,
          animation: t ? VB : null,
          start: i[0],
          end: i[1]
        });
      }, e.prototype._findCoordRect = function () {
        var t,
          i = wh(this.dataZoomModel).infoList;
        if (!t && i.length) {
          var n = i[0].model.coordinateSystem;
          t = n.getRect && n.getRect();
        }
        if (!t) {
          var a = this.api.getWidth(),
            o = this.api.getHeight();
          t = {
            x: a * .2,
            y: o * .2,
            width: a * .6,
            height: o * .6
          };
        }
        return t;
      }, e.type = "dataZoom.slider", e;
    }(Ah);
  function LD(r, e, t, i) {
    var n = r.get("labelFormatter"),
      a = r.get("labelPrecision");
    (a == null || a === "auto") && (a = t.valuePrecision);
    var o = t.value[e],
      s = o == null || isNaN(o) ? "" : Ze(i) || di(i) ? i.getLabel({
        value: Math.round(o)
      }) : isFinite(a) ? me(o, a, !0) : o + "";
    return Y(n) ? n(o, s) : U(n) ? n.replace("{value}", s) : s;
  }
  function HB(r) {
    var e = {
      x: "y",
      y: "x",
      radius: "angle",
      angle: "radius"
    };
    return e[r];
  }
  function GB(r) {
    return r === "vertical" ? "ns-resize" : "ew-resize";
  }
  var PD = FB;
  function RD(r) {
    r.registerComponentModel(ID), r.registerComponentView(PD), bu(r);
  }
  function m0(r) {
    tt(ED), tt(RD);
  }
  var WB = {
      get: function (r, e, t) {
        var i = Z((YB[r] || {})[e]);
        return t && P(i) ? i[i.length - 1] : i;
      }
    },
    YB = {
      color: {
        active: ["#006edd", "#e0ffff"],
        inactive: [F.color.transparent]
      },
      colorHue: {
        active: [0, 360],
        inactive: [0, 0]
      },
      colorSaturation: {
        active: [.3, 1],
        inactive: [0, 0]
      },
      colorLightness: {
        active: [.9, .5],
        inactive: [0, 0]
      },
      colorAlpha: {
        active: [.3, 1],
        inactive: [0, 0]
      },
      opacity: {
        active: [.3, 1],
        inactive: [0, 0]
      },
      symbol: {
        active: ["circle", "roundRect", "diamond"],
        inactive: ["none"]
      },
      symbolSize: {
        active: [10, 50],
        inactive: [0, 0]
      }
    },
    Oh = WB;
  var ND = pt.mapVisual,
    XB = pt.eachVisual,
    ZB = P,
    g0 = T,
    qB = it,
    KB = be,
    jB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.stateList = ["inRange", "outOfRange"], t.replacableOptionKeys = ["inRange", "outOfRange", "target", "controller", "color"], t.layoutMode = {
          type: "box",
          ignoreSize: !0
        }, t.dataBound = [-1 / 0, 1 / 0], t.targetVisuals = {}, t.controllerVisuals = {}, t;
      }
      return e.prototype.init = function (t, i, n) {
        this.mergeDefaultAndTheme(t, n);
      }, e.prototype.optionUpdated = function (t, i) {
        var n = this.option;
        !i && fD(n, t, this.replacableOptionKeys), this.textStyleModel = this.getModel("textStyle"), this.resetItemSize(), this.completeVisualOption();
      }, e.prototype.resetVisual = function (t) {
        var i = this.stateList;
        t = W(t, this), this.controllerVisuals = n0(this.option.controller, i, t), this.targetVisuals = n0(this.option.target, i, t);
      }, e.prototype.getItemSymbol = function () {
        return null;
      }, e.prototype.getTargetSeriesIndices = function () {
        var t = this,
          i = this.option.seriesTargets;
        if (i) {
          var n = [];
          return g0(i, function (l) {
            if (l.seriesIndex != null) n.push(l.seriesIndex);else if (l.seriesId != null) {
              var u;
              t.ecModel.eachSeries(function (f) {
                f.id === l.seriesId && (u = f);
              }), u && n.push(u.componentIndex);
            }
          }), n;
        }
        var a = this.option.seriesId,
          o = this.option.seriesIndex;
        o == null && a == null && (o = "all");
        var s = ti(this.ecModel, "series", {
          index: o,
          id: a
        }, {
          useDefault: !1,
          enableAll: !0,
          enableNone: !1
        }).models;
        return k(s, function (l) {
          return l.componentIndex;
        });
      }, e.prototype.eachTargetSeries = function (t, i) {
        T(this.getTargetSeriesIndices(), function (n) {
          var a = this.ecModel.getSeriesByIndex(n);
          a && t.call(i, a);
        }, this);
      }, e.prototype.isTargetSeries = function (t) {
        var i = !1;
        return this.eachTargetSeries(function (n) {
          n === t && (i = !0);
        }), i;
      }, e.prototype.formatValueText = function (t, i, n) {
        var a = this.option,
          o = a.precision,
          s = this.dataBound,
          l = a.formatter,
          u;
        n = n || labelBounds, P(t) && (t = t.slice(), u = !0);
        var f = i ? t : u ? [c(t[0]), c(t[1])] : c(t);
        if (U(l)) return l.replace("{value}", u ? f[0] : f).replace("{value2}", u ? f[1] : f);
        if (Y(l)) return u ? l(t[0], t[1]) : l(t);
        if (u) return t[0] === s[0] ? n[0] + labelSpace + f[1] : t[1] === s[1] ? n[1] + labelSpace + f[0] : f[0] + labelRangeSeparator + f[1];
        return f;
        function c(p) {
          return p === s[0] ? "min" : p === s[1] ? "max" : (+p).toFixed(Math.min(o, 20));
        }
      }, e.prototype.resetExtent = function () {
        var t = this.option,
          i = qB([t.min, t.max]);
        this._dataExtent = i;
      }, e.prototype.getDimension = function (t) {
        var i = this,
          n = this.option.seriesTargets;
        if (n) {
          var a = zs(n, function (o) {
            return o.seriesIndex != null && o.seriesIndex === t || o.seriesId != null && o.seriesId === i.ecModel.getSeriesByIndex(t).id;
          });
          if (a) return a.dimension;
        }
        return this.option.dimension;
      }, e.prototype.getDataDimensionIndex = function (t) {
        var i = t.hostModel.seriesIndex,
          n = this.getDimension(i);
        if (n != null) return t.getDimensionIndex(n);
        for (var a = t.dimensions, o = a.length - 1; o >= 0; o--) {
          var s = a[o],
            l = t.getDimensionInfo(s);
          if (!l.isCalculationCoord) return l.storeDimIndex;
        }
      }, e.prototype.getExtent = function () {
        return this._dataExtent.slice();
      }, e.prototype.completeVisualOption = function () {
        var t = this.ecModel,
          i = this.option,
          n = {
            inRange: i.inRange,
            outOfRange: i.outOfRange
          },
          a = i.target || (i.target = {}),
          o = i.controller || (i.controller = {});
        ue(a, n), ue(o, n);
        var s = this.isCategory();
        l.call(this, a), l.call(this, o), u.call(this, a, "inRange", "outOfRange"), f.call(this, o);
        function l(c) {
          ZB(i.color) && !c.inRange && (c.inRange = {
            color: i.color.slice().reverse()
          }), c.inRange = c.inRange || {
            color: t.get("gradientColor")
          };
        }
        function u(c, p, h) {
          var v = c[p],
            d = c[h];
          v && !d && (d = c[h] = {}, g0(v, function (g, m) {
            if (pt.isValidType(m)) {
              var y = Oh.get(m, "inactive", s);
              y != null && (d[m] = y, m === "color" && !d.hasOwnProperty("opacity") && !d.hasOwnProperty("colorAlpha") && (d.opacity = [0, 0]));
            }
          }));
        }
        function f(c) {
          var p = (c.inRange || {}).symbol || (c.outOfRange || {}).symbol,
            h = (c.inRange || {}).symbolSize || (c.outOfRange || {}).symbolSize,
            v = this.get("inactiveColor"),
            d = this.getItemSymbol(),
            g = d || "roundRect";
          g0(this.stateList, function (m) {
            var y = this.itemSize,
              _ = c[m];
            _ || (_ = c[m] = {
              color: s ? v : [v]
            }), _.symbol == null && (_.symbol = p && Z(p) || (s ? g : [g])), _.symbolSize == null && (_.symbolSize = h && Z(h) || (s ? y[0] : [y[0], y[0]])), _.symbol = ND(_.symbol, function (b) {
              return b === "none" ? g : b;
            });
            var x = _.symbolSize;
            if (x != null) {
              var S = -1 / 0;
              XB(x, function (b) {
                b > S && (S = b);
              }), _.symbolSize = ND(x, function (b) {
                return KB(b, [0, S], [0, y[0]], !0);
              });
            }
          }, this);
        }
      }, e.prototype.resetItemSize = function () {
        this.itemSize = [parseFloat(this.get("itemWidth")), parseFloat(this.get("itemHeight"))];
      }, e.prototype.isCategory = function () {
        return !!this.option.categories;
      }, e.prototype.setSelected = function (t) {}, e.prototype.getSelected = function () {
        return null;
      }, e.prototype.getValueState = function (t) {
        return null;
      }, e.prototype.getVisualMeta = function (t) {
        return null;
      }, e.type = "visualMap", e.dependencies = ["series"], e.defaultOption = {
        show: !0,
        z: 4,
        min: 0,
        max: 200,
        left: 0,
        right: null,
        top: null,
        bottom: 0,
        itemWidth: null,
        itemHeight: null,
        inverse: !1,
        orient: "vertical",
        backgroundColor: F.color.transparent,
        borderColor: F.color.borderTint,
        contentColor: F.color.theme[0],
        inactiveColor: F.color.disabled,
        borderWidth: 0,
        padding: F.size.m,
        textGap: 10,
        precision: 0,
        textStyle: {
          color: F.color.secondary
        }
      }, e;
    }(ye),
    Es = jB;
  var kD = [20, 140],
    QB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.optionUpdated = function (t, i) {
        r.prototype.optionUpdated.apply(this, arguments), this.resetExtent(), this.resetVisual(function (n) {
          n.mappingMethod = "linear", n.dataExtent = this.getExtent();
        }), this._resetRange();
      }, e.prototype.resetItemSize = function () {
        r.prototype.resetItemSize.apply(this, arguments);
        var t = this.itemSize;
        (t[0] == null || isNaN(t[0])) && (t[0] = kD[0]), (t[1] == null || isNaN(t[1])) && (t[1] = kD[1]);
      }, e.prototype._resetRange = function () {
        var t = this.getExtent(),
          i = this.option.range;
        !i || i.auto ? (t.auto = 1, this.option.range = t) : P(i) && (i[0] > i[1] && i.reverse(), i[0] = Math.max(i[0], t[0]), i[1] = Math.min(i[1], t[1]));
      }, e.prototype.completeVisualOption = function () {
        r.prototype.completeVisualOption.apply(this, arguments), T(this.stateList, function (t) {
          var i = this.option.controller[t].symbolSize;
          i && i[0] !== i[1] && (i[0] = i[1] / 3);
        }, this);
      }, e.prototype.setSelected = function (t) {
        this.option.range = t.slice(), this._resetRange();
      }, e.prototype.getSelected = function () {
        var t = this.getExtent(),
          i = it((this.get("range") || []).slice());
        return i[0] > t[1] && (i[0] = t[1]), i[1] > t[1] && (i[1] = t[1]), i[0] < t[0] && (i[0] = t[0]), i[1] < t[0] && (i[1] = t[0]), i;
      }, e.prototype.getValueState = function (t) {
        var i = this.option.range,
          n = this.getExtent(),
          a = G(this.option.unboundedRange, !0);
        return (a && i[0] <= n[0] || i[0] <= t) && (a && i[1] >= n[1] || t <= i[1]) ? "inRange" : "outOfRange";
      }, e.prototype.findTargetDataIndices = function (t) {
        var i = [];
        return this.eachTargetSeries(function (n) {
          var a = [],
            o = n.getData();
          o.each(this.getDataDimensionIndex(o), function (s, l) {
            t[0] <= s && s <= t[1] && a.push(l);
          }, this), i.push({
            seriesId: n.id,
            dataIndex: a
          });
        }, this), i;
      }, e.prototype.getVisualMeta = function (t) {
        var i = zD(this, "outOfRange", this.getExtent()),
          n = zD(this, "inRange", this.option.range.slice()),
          a = [];
        function o(h, v) {
          a.push({
            value: h,
            color: t(h, v)
          });
        }
        for (var s = 0, l = 0, u = n.length, f = i.length; l < f && (!n.length || i[l] <= n[0]); l++) i[l] < n[s] && o(i[l], "outOfRange");
        for (var c = 1; s < u; s++, c = 0) c && a.length && o(n[s], "outOfRange"), o(n[s], "inRange");
        for (var c = 1; l < f; l++) (!n.length || n[n.length - 1] < i[l]) && (c && (a.length && o(a[a.length - 1].value, "outOfRange"), c = 0), o(i[l], "outOfRange"));
        var p = a.length;
        return {
          stops: a,
          outerColors: [p ? a[0].color : "transparent", p ? a[p - 1].color : "transparent"]
        };
      }, e.type = "visualMap.continuous", e.defaultOption = Ar(Es.defaultOption, {
        align: "auto",
        calculable: !1,
        hoverLink: !0,
        realtime: !0,
        handleIcon: "path://M-11.39,9.77h0a3.5,3.5,0,0,1-3.5,3.5h-22a3.5,3.5,0,0,1-3.5-3.5h0a3.5,3.5,0,0,1,3.5-3.5h22A3.5,3.5,0,0,1-11.39,9.77Z",
        handleSize: "120%",
        handleStyle: {
          borderColor: F.color.neutral00,
          borderWidth: 1
        },
        indicatorIcon: "circle",
        indicatorSize: "50%",
        indicatorStyle: {
          borderColor: F.color.neutral00,
          borderWidth: 2,
          shadowBlur: 2,
          shadowOffsetX: 1,
          shadowOffsetY: 1,
          shadowColor: F.color.shadow
        }
      }), e;
    }(Es);
  function zD(r, e, t) {
    if (t[0] === t[1]) return t.slice();
    for (var i = 200, n = (t[1] - t[0]) / i, a = t[0], o = [], s = 0; s <= i && a < t[1]; s++) o.push(a), a += n;
    return o.push(t[1]), o;
  }
  var UD = QB;
  var JB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.autoPositionValues = {
          left: 1,
          right: 1,
          top: 1,
          bottom: 1
        }, t;
      }
      return e.prototype.init = function (t, i) {
        this.ecModel = t, this.api = i;
      }, e.prototype.render = function (t, i, n, a) {
        if (this.visualMapModel = t, t.get("show") === !1) {
          this.group.removeAll();
          return;
        }
        this.doRender(t, i, n, a);
      }, e.prototype.renderBackground = function (t) {
        var i = this.visualMapModel,
          n = Mr(i.get("padding") || 0),
          a = t.getBoundingRect();
        t.add(new fe({
          z2: -1,
          silent: !0,
          shape: {
            x: a.x - n[3],
            y: a.y - n[0],
            width: a.width + n[3] + n[1],
            height: a.height + n[0] + n[2]
          },
          style: {
            fill: i.get("backgroundColor"),
            stroke: i.get("borderColor"),
            lineWidth: i.get("borderWidth")
          }
        }));
      }, e.prototype.getControllerVisual = function (t, i, n) {
        n = n || {};
        var a = n.forceState,
          o = this.visualMapModel,
          s = {};
        if (i === "color") {
          var l = o.get("contentColor");
          s.color = l;
        }
        function u(h) {
          return s[h];
        }
        function f(h, v) {
          s[h] = v;
        }
        var c = o.controllerVisuals[a || o.getValueState(t)],
          p = pt.prepareVisualTypes(c);
        return T(p, function (h) {
          var v = c[h];
          n.convertOpacityToAlpha && h === "opacity" && (h = "colorAlpha", v = c.__alphaForOpacity), pt.dependsOn(h, i) && v && v.applyVisual(t, u, f);
        }), s[i];
      }, e.prototype.positionGroup = function (t) {
        var i = this.visualMapModel,
          n = this.api,
          a = bn(i, n).refContainer;
        Qb(t, i.getBoxLayoutParams(), a);
      }, e.prototype.doRender = function (t, i, n, a) {}, e.type = "visualMap", e;
    }(Ve),
    Lh = JB;
  var BD = [["left", "right", "width"], ["top", "bottom", "height"]];
  function Ph(r, e, t) {
    var i = r.option,
      n = i.align;
    if (n != null && n !== "auto") return n;
    for (var a = {
        width: e.getWidth(),
        height: e.getHeight()
      }, o = i.orient === "horizontal" ? 1 : 0, s = BD[o], l = [0, null, 10], u = {}, f = 0; f < 3; f++) u[BD[1 - o][f]] = l[f], u[s[f]] = f === 2 ? t[0] : i[s[f]];
    var c = [["x", "width", 3], ["y", "height", 0]][o],
      p = Rt(u, a, i.padding);
    return s[(p.margin[c[2]] || 0) + p[c[0]] + p[c[1]] * .5 < a[c[1]] * .5 ? 0 : 1];
  }
  function Is(r, e) {
    return T(r || [], function (t) {
      t.dataIndex != null && (t.dataIndexInside = t.dataIndex, t.dataIndex = null), t.highlightKey = "visualMap" + (e ? e.componentIndex : "");
    }), r;
  }
  var gi = be,
    $B = T,
    FD = Math.min,
    y0 = Math.max,
    eV = 12,
    tV = 6,
    rV = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t._shapes = {}, t._dataInterval = [], t._handleEnds = [], t._hoverLinkDataIndices = [], t;
      }
      return e.prototype.init = function (t, i) {
        r.prototype.init.call(this, t, i), this._hoverLinkFromSeriesMouseOver = W(this._hoverLinkFromSeriesMouseOver, this), this._hideIndicator = W(this._hideIndicator, this);
      }, e.prototype.doRender = function (t, i, n, a) {
        (!a || a.type !== "selectDataRange" || a.from !== this.uid) && this._buildView();
      }, e.prototype._buildView = function () {
        this.group.removeAll();
        var t = this.visualMapModel,
          i = this.group;
        this._orient = t.get("orient"), this._useHandle = t.get("calculable"), this._resetInterval(), this._renderBar(i);
        var n = t.get("text");
        this._renderEndsText(i, n, 0), this._renderEndsText(i, n, 1), this._updateView(!0), this.renderBackground(i), this._updateView(), this._enableHoverLinkToSeries(), this._enableHoverLinkFromSeries(), this.positionGroup(i);
      }, e.prototype._renderEndsText = function (t, i, n) {
        if (i) {
          var a = i[1 - n];
          a = a != null ? a + "" : "";
          var o = this.visualMapModel,
            s = o.get("textGap"),
            l = o.itemSize,
            u = this._shapes.mainGroup,
            f = this._applyTransform([l[0] / 2, n === 0 ? -s : l[1] + s], u),
            c = this._applyTransform(n === 0 ? "bottom" : "top", u),
            p = this._orient,
            h = this.visualMapModel.textStyleModel;
          this.group.add(new Se({
            style: ot(h, {
              x: f[0],
              y: f[1],
              verticalAlign: h.get("verticalAlign") || (p === "horizontal" ? "middle" : c),
              align: h.get("align") || (p === "horizontal" ? c : "center"),
              text: a
            })
          }));
        }
      }, e.prototype._renderBar = function (t) {
        var i = this.visualMapModel,
          n = this._shapes,
          a = i.itemSize,
          o = this._orient,
          s = this._useHandle,
          l = Ph(i, this.api, a),
          u = n.mainGroup = this._createBarGroup(l),
          f = new ge();
        u.add(f), f.add(n.outOfRange = HD()), f.add(n.inRange = HD(null, s ? WD(this._orient) : null, W(this._dragHandle, this, "all", !1), W(this._dragHandle, this, "all", !0))), f.setClipPath(new fe({
          shape: {
            x: 0,
            y: 0,
            width: a[0],
            height: a[1],
            r: 3
          }
        }));
        var c = i.textStyleModel.getTextRect("\u56FD"),
          p = y0(c.width, c.height);
        s && (n.handleThumbs = [], n.handleLabels = [], n.handleLabelPoints = [], this._createHandle(i, u, 0, a, p, o), this._createHandle(i, u, 1, a, p, o)), this._createIndicator(i, u, a, p, o), t.add(u);
      }, e.prototype._createHandle = function (t, i, n, a, o, s) {
        var l = W(this._dragHandle, this, n, !1),
          u = W(this._dragHandle, this, n, !0),
          f = Ht(t.get("handleSize"), a[0]),
          c = et(t.get("handleIcon"), -f / 2, -f / 2, f, f, null, !0),
          p = WD(this._orient);
        c.attr({
          cursor: p,
          draggable: !0,
          drift: l,
          ondragend: u,
          onmousemove: function (m) {
            Vt(m.event);
          }
        }), c.x = a[0] / 2, c.useStyle(t.getModel("handleStyle").getItemStyle()), c.setStyle({
          strokeNoScale: !0,
          strokeFirst: !0
        }), c.style.lineWidth *= 2, c.ensureState("emphasis").style = t.getModel(["emphasis", "handleStyle"]).getItemStyle(), Zf(c, !0), i.add(c);
        var h = this.visualMapModel.textStyleModel,
          v = new Se({
            cursor: p,
            draggable: !0,
            drift: l,
            onmousemove: function (m) {
              Vt(m.event);
            },
            ondragend: u,
            style: ot(h, {
              x: 0,
              y: 0,
              text: ""
            })
          });
        v.ensureState("blur").style = {
          opacity: .1
        }, v.stateTransition = {
          duration: 200
        }, this.group.add(v);
        var d = [f, 0],
          g = this._shapes;
        g.handleThumbs[n] = c, g.handleLabelPoints[n] = d, g.handleLabels[n] = v;
      }, e.prototype._createIndicator = function (t, i, n, a, o) {
        var s = Ht(t.get("indicatorSize"), n[0]),
          l = et(t.get("indicatorIcon"), -s / 2, -s / 2, s, s, null, !0);
        l.attr({
          cursor: "move",
          invisible: !0,
          silent: !0,
          x: n[0] / 2
        });
        var u = t.getModel("indicatorStyle").getItemStyle();
        if (l instanceof We) {
          var f = l.style;
          l.useStyle(R({
            image: f.image,
            x: f.x,
            y: f.y,
            width: f.width,
            height: f.height
          }, u));
        } else l.useStyle(u);
        i.add(l);
        var c = this.visualMapModel.textStyleModel,
          p = new Se({
            silent: !0,
            invisible: !0,
            style: ot(c, {
              x: 0,
              y: 0,
              text: ""
            })
          });
        this.group.add(p);
        var h = [(o === "horizontal" ? a / 2 : tV) + n[0] / 2, 0],
          v = this._shapes;
        v.indicator = l, v.indicatorLabel = p, v.indicatorLabelPoint = h, this._firstShowIndicator = !0;
      }, e.prototype._dragHandle = function (t, i, n, a) {
        if (this._useHandle) {
          if (this._dragging = !i, !i) {
            var o = this._applyTransform([n, a], this._shapes.mainGroup, !0);
            this._updateInterval(t, o[1]), this._hideIndicator(), this._updateView();
          }
          i === !this.visualMapModel.get("realtime") && this.api.dispatchAction({
            type: "selectDataRange",
            from: this.uid,
            visualMapId: this.visualMapModel.id,
            selected: this._dataInterval.slice()
          }), i ? !this._hovering && this._clearHoverLinkToSeries() : GD(this.visualMapModel) && this._doHoverLinkToSeries(this._handleEnds[t], !1);
        }
      }, e.prototype._resetInterval = function () {
        var t = this.visualMapModel,
          i = this._dataInterval = t.getSelected(),
          n = t.getExtent(),
          a = [0, t.itemSize[1]];
        this._handleEnds = [gi(i[0], n, a, !0), gi(i[1], n, a, !0)];
      }, e.prototype._updateInterval = function (t, i) {
        i = i || 0;
        var n = this.visualMapModel,
          a = this._handleEnds,
          o = [0, n.itemSize[1]];
        Kr(i, a, o, t, 0);
        var s = n.getExtent();
        this._dataInterval = [gi(a[0], o, s, !0), gi(a[1], o, s, !0)];
      }, e.prototype._updateView = function (t) {
        var i = this.visualMapModel,
          n = i.getExtent(),
          a = this._shapes,
          o = [0, i.itemSize[1]],
          s = t ? o : this._handleEnds,
          l = this._createBarVisual(this._dataInterval, n, s, "inRange"),
          u = this._createBarVisual(n, n, o, "outOfRange");
        a.inRange.setStyle({
          fill: l.barColor
        }).setShape("points", l.barPoints), a.outOfRange.setStyle({
          fill: u.barColor
        }).setShape("points", u.barPoints), this._updateHandle(s, l);
      }, e.prototype._createBarVisual = function (t, i, n, a) {
        var o = {
            forceState: a,
            convertOpacityToAlpha: !0
          },
          s = this._makeColorGradient(t, o),
          l = [this.getControllerVisual(t[0], "symbolSize", o), this.getControllerVisual(t[1], "symbolSize", o)],
          u = this._createBarPoints(n, l);
        return {
          barColor: new yn(0, 0, 0, 1, s),
          barPoints: u,
          handlesColor: [s[0].color, s[s.length - 1].color]
        };
      }, e.prototype._makeColorGradient = function (t, i) {
        var n = 100,
          a = [],
          o = (t[1] - t[0]) / n;
        a.push({
          color: this.getControllerVisual(t[0], "color", i),
          offset: 0
        });
        for (var s = 1; s < n; s++) {
          var l = t[0] + o * s;
          if (l > t[1]) break;
          a.push({
            color: this.getControllerVisual(l, "color", i),
            offset: s / n
          });
        }
        return a.push({
          color: this.getControllerVisual(t[1], "color", i),
          offset: 1
        }), a;
      }, e.prototype._createBarPoints = function (t, i) {
        var n = this.visualMapModel.itemSize;
        return [[n[0] - i[0], t[0]], [n[0], t[0]], [n[0], t[1]], [n[0] - i[1], t[1]]];
      }, e.prototype._createBarGroup = function (t) {
        var i = this._orient,
          n = this.visualMapModel.get("inverse");
        return new ge(i === "horizontal" && !n ? {
          scaleX: t === "bottom" ? 1 : -1,
          rotation: Math.PI / 2
        } : i === "horizontal" && n ? {
          scaleX: t === "bottom" ? -1 : 1,
          rotation: -Math.PI / 2
        } : i === "vertical" && !n ? {
          scaleX: t === "left" ? 1 : -1,
          scaleY: -1
        } : {
          scaleX: t === "left" ? 1 : -1
        });
      }, e.prototype._updateHandle = function (t, i) {
        if (this._useHandle) {
          var n = this._shapes,
            a = this.visualMapModel,
            o = n.handleThumbs,
            s = n.handleLabels,
            l = a.itemSize,
            u = a.getExtent(),
            f = this._applyTransform("left", n.mainGroup);
          $B([0, 1], function (c) {
            var p = o[c];
            p.setStyle("fill", i.handlesColor[c]), p.y = t[c];
            var h = gi(t[c], [0, l[1]], u, !0),
              v = this.getControllerVisual(h, "symbolSize");
            p.scaleX = p.scaleY = v / l[0], p.x = l[0] - v / 2;
            var d = Hr(n.handleLabelPoints[c], ki(p, this.group));
            if (this._orient === "horizontal") {
              var g = f === "left" || f === "top" ? (l[0] - v) / 2 : (l[0] - v) / -2;
              d[1] += g;
            }
            s[c].setStyle({
              x: d[0],
              y: d[1],
              text: a.formatValueText(this._dataInterval[c]),
              verticalAlign: "middle",
              align: this._orient === "vertical" ? this._applyTransform("left", n.mainGroup) : "center"
            });
          }, this);
        }
      }, e.prototype._showIndicator = function (t, i, n, a) {
        var o = this.visualMapModel,
          s = o.getExtent(),
          l = o.itemSize,
          u = [0, l[1]],
          f = this._shapes,
          c = f.indicator;
        if (c) {
          c.attr("invisible", !1);
          var p = {
              convertOpacityToAlpha: !0
            },
            h = this.getControllerVisual(t, "color", p),
            v = this.getControllerVisual(t, "symbolSize"),
            d = gi(t, s, u, !0),
            g = l[0] - v / 2,
            m = {
              x: c.x,
              y: c.y
            };
          c.y = d, c.x = g;
          var y = Hr(f.indicatorLabelPoint, ki(c, this.group)),
            _ = f.indicatorLabel;
          _.attr("invisible", !1);
          var x = this._applyTransform("left", f.mainGroup),
            S = this._orient,
            b = S === "horizontal";
          _.setStyle({
            text: (n || "") + o.formatValueText(i),
            verticalAlign: b ? x : "middle",
            align: b ? "center" : x
          });
          var w = {
              x: g,
              y: d,
              style: {
                fill: h
              }
            },
            C = {
              style: {
                x: y[0],
                y: y[1]
              }
            };
          if (o.ecModel.isAnimationEnabled() && !this._firstShowIndicator) {
            var M = {
              duration: 100,
              easing: "cubicInOut",
              additive: !0
            };
            c.x = m.x, c.y = m.y, c.animateTo(w, M), _.animateTo(C, M);
          } else c.attr(w), _.attr(C);
          this._firstShowIndicator = !1;
          var A = this._shapes.handleLabels;
          if (A) for (var D = 0; D < A.length; D++) this.api.enterBlur(A[D]);
        }
      }, e.prototype._enableHoverLinkToSeries = function () {
        var t = this;
        this._shapes.mainGroup.on("mousemove", function (i) {
          if (t._hovering = !0, !t._dragging) {
            var n = t.visualMapModel.itemSize,
              a = t._applyTransform([i.offsetX, i.offsetY], t._shapes.mainGroup, !0, !0);
            a[1] = FD(y0(0, a[1]), n[1]), t._doHoverLinkToSeries(a[1], 0 <= a[0] && a[0] <= n[0]);
          }
        }).on("mouseout", function () {
          t._hovering = !1, !t._dragging && t._clearHoverLinkToSeries();
        });
      }, e.prototype._enableHoverLinkFromSeries = function () {
        var t = this.api.getZr();
        this.visualMapModel.option.hoverLink ? (t.on("mouseover", this._hoverLinkFromSeriesMouseOver, this), t.on("mouseout", this._hideIndicator, this)) : this._clearHoverLinkFromSeries();
      }, e.prototype._doHoverLinkToSeries = function (t, i) {
        var n = this.visualMapModel,
          a = n.itemSize;
        if (n.option.hoverLink) {
          var o = [0, a[1]],
            s = n.getExtent();
          t = FD(y0(o[0], t), o[1]);
          var l = iV(n, s, o),
            u = [t - l, t + l],
            f = gi(t, o, s, !0),
            c = [gi(u[0], o, s, !0), gi(u[1], o, s, !0)];
          u[0] < o[0] && (c[0] = -1 / 0), u[1] > o[1] && (c[1] = 1 / 0), i && (c[0] === -1 / 0 ? this._showIndicator(f, c[1], "< ", l) : c[1] === 1 / 0 ? this._showIndicator(f, c[0], "> ", l) : this._showIndicator(f, f, "\u2248 ", l));
          var p = this._hoverLinkDataIndices,
            h = [];
          (i || GD(n)) && (h = this._hoverLinkDataIndices = n.findTargetDataIndices(c));
          var v = Cx(p, h);
          this._dispatchHighDown("downplay", Is(v[0], n)), this._dispatchHighDown("highlight", Is(v[1], n));
        }
      }, e.prototype._hoverLinkFromSeriesMouseOver = function (t) {
        var i;
        if (Hi(t.target, function (l) {
          var u = ve(l);
          if (u.dataIndex != null) return i = u, !0;
        }, !0), !!i) {
          var n = this.ecModel.getSeriesByIndex(i.seriesIndex),
            a = this.visualMapModel;
          if (a.isTargetSeries(n)) {
            var o = n.getData(i.dataType),
              s = o.getStore().get(a.getDataDimensionIndex(o), i.dataIndex);
            isNaN(s) || this._showIndicator(s, s);
          }
        }
      }, e.prototype._hideIndicator = function () {
        var t = this._shapes;
        t.indicator && t.indicator.attr("invisible", !0), t.indicatorLabel && t.indicatorLabel.attr("invisible", !0);
        var i = this._shapes.handleLabels;
        if (i) for (var n = 0; n < i.length; n++) this.api.leaveBlur(i[n]);
      }, e.prototype._clearHoverLinkToSeries = function () {
        this._hideIndicator();
        var t = this._hoverLinkDataIndices;
        this._dispatchHighDown("downplay", Is(t, this.visualMapModel)), t.length = 0;
      }, e.prototype._clearHoverLinkFromSeries = function () {
        this._hideIndicator();
        var t = this.api.getZr();
        t.off("mouseover", this._hoverLinkFromSeriesMouseOver), t.off("mouseout", this._hideIndicator);
      }, e.prototype._applyTransform = function (t, i, n, a) {
        var o = ki(i, a ? null : this.group);
        return P(t) ? Hr(t, o, n) : Ll(t, o, n);
      }, e.prototype._dispatchHighDown = function (t, i) {
        i && i.length && this.api.dispatchAction({
          type: t,
          batch: i
        });
      }, e.prototype.dispose = function () {
        this._clearHoverLinkFromSeries(), this._clearHoverLinkToSeries();
      }, e.type = "visualMap.continuous", e;
    }(Lh);
  function HD(r, e, t, i) {
    return new Ri({
      shape: {
        points: r
      },
      draggable: !!t,
      cursor: e,
      drift: t,
      onmousemove: function (n) {
        Vt(n.event);
      },
      ondragend: i
    });
  }
  function iV(r, e, t) {
    var i = eV / 2,
      n = r.get("hoverLinkDataSize");
    return n && (i = gi(n, e, t, !0) / 2), i;
  }
  function GD(r) {
    var e = r.get("hoverLinkOnHandle");
    return !!(e ?? r.get("realtime"));
  }
  function WD(r) {
    return r === "vertical" ? "ns-resize" : "ew-resize";
  }
  var YD = rV;
  var XD = {
      type: "selectDataRange",
      event: "dataRangeSelected",
      update: "update"
    },
    ZD = function (r, e) {
      e.eachComponent({
        mainType: "visualMap",
        query: r
      }, function (t) {
        t.setSelected(r.selected);
      });
    };
  var qD = [{
    createOnAllSeries: !0,
    reset: function (r, e) {
      var t = [];
      return e.eachComponent("visualMap", function (i) {
        var n = r.pipelineContext;
        !i.isTargetSeries(r) || n && n.large || t.push(cD(i.stateList, i.targetVisuals, W(i.getValueState, i), i.getDataDimensionIndex(r.getData())));
      }), t;
    }
  }, {
    createOnAllSeries: !0,
    reset: function (r, e) {
      var t = r.getData(),
        i = [];
      e.eachComponent("visualMap", function (n) {
        if (n.isTargetSeries(r)) {
          var a = n.getVisualMeta(W(nV, null, r, n)) || {
              stops: [],
              outerColors: []
            },
            o = n.getDataDimensionIndex(t);
          o >= 0 && (a.dimension = o, i.push(a));
        }
      }), r.getData().setVisual("visualMeta", i);
    }
  }];
  function nV(r, e, t, i) {
    for (var n = e.targetVisuals[i], a = pt.prepareVisualTypes(n), o = {
        color: rp(r.getData(), "color")
      }, s = 0, l = a.length; s < l; s++) {
      var u = a[s],
        f = n[u === "opacity" ? "__alphaForOpacity" : u];
      f && f.applyVisual(t, c, p);
    }
    return o.color;
    function c(h) {
      return o[h];
    }
    function p(h, v) {
      o[h] = v;
    }
  }
  var KD = T;
  function _0(r) {
    var e = r && r.visualMap;
    P(e) || (e = e ? [e] : []), KD(e, function (t) {
      if (t) {
        Os(t, "splitList") && !Os(t, "pieces") && (t.pieces = t.splitList, delete t.splitList);
        var i = t.pieces;
        if (i && P(i) && KD(i, function (a) {
          V(a) && (Os(a, "start") && !Os(a, "min") && (a.min = a.start), Os(a, "end") && !Os(a, "max") && (a.max = a.end));
        }), 0) var n;
      }
    });
  }
  function Os(r, e) {
    return r && r.hasOwnProperty && r.hasOwnProperty(e);
  }
  var jD = !1;
  function Du(r) {
    jD || (jD = !0, r.registerSubTypeDefaulter("visualMap", function (e) {
      return !e.categories && (!(e.pieces ? e.pieces.length > 0 : e.splitNumber > 0) || e.calculable) ? "continuous" : "piecewise";
    }), r.registerAction(XD, ZD), T(qD, function (e) {
      r.registerVisual(r.PRIORITY.VISUAL.COMPONENT, e);
    }), r.registerPreprocessor(_0));
  }
  function QD(r) {
    r.registerComponentModel(UD), r.registerComponentView(YD), Du(r);
  }
  var aV = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t._pieceList = [], t;
      }
      return e.prototype.optionUpdated = function (t, i) {
        r.prototype.optionUpdated.apply(this, arguments), this.resetExtent();
        var n = this._mode = this._determineMode();
        this._pieceList = [], oV[this._mode].call(this, this._pieceList), this._resetSelected(t, i);
        var a = this.option.categories;
        this.resetVisual(function (o, s) {
          n === "categories" ? (o.mappingMethod = "category", o.categories = Z(a)) : (o.dataExtent = this.getExtent(), o.mappingMethod = "piecewise", o.pieceList = k(this._pieceList, function (l) {
            return l = Z(l), s !== "inRange" && (l.visual = null), l;
          }));
        });
      }, e.prototype.completeVisualOption = function () {
        var t = this.option,
          i = {},
          n = pt.listVisualTypes(),
          a = this.isCategory();
        T(t.pieces, function (s) {
          T(n, function (l) {
            s.hasOwnProperty(l) && (i[l] = 1);
          });
        }), T(i, function (s, l) {
          var u = !1;
          T(this.stateList, function (f) {
            u = u || o(t, f, l) || o(t.target, f, l);
          }, this), !u && T(this.stateList, function (f) {
            (t[f] || (t[f] = {}))[l] = Oh.get(l, f === "inRange" ? "active" : "inactive", a);
          });
        }, this);
        function o(s, l, u) {
          return s && s[l] && s[l].hasOwnProperty(u);
        }
        r.prototype.completeVisualOption.apply(this, arguments);
      }, e.prototype._resetSelected = function (t, i) {
        var n = this.option,
          a = this._pieceList,
          o = (i ? n : t).selected || {};
        if (n.selected = o, T(a, function (l, u) {
          var f = this.getSelectedMapKey(l);
          o.hasOwnProperty(f) || (o[f] = !0);
        }, this), n.selectedMode === "single") {
          var s = !1;
          T(a, function (l, u) {
            var f = this.getSelectedMapKey(l);
            o[f] && (s ? o[f] = !1 : s = !0);
          }, this);
        }
      }, e.prototype.getItemSymbol = function () {
        return this.get("itemSymbol");
      }, e.prototype.getSelectedMapKey = function (t) {
        return this._mode === "categories" ? t.value + "" : t.index + "";
      }, e.prototype.getPieceList = function () {
        return this._pieceList;
      }, e.prototype._determineMode = function () {
        var t = this.option;
        return t.pieces && t.pieces.length > 0 ? "pieces" : this.option.categories ? "categories" : "splitNumber";
      }, e.prototype.setSelected = function (t) {
        this.option.selected = Z(t);
      }, e.prototype.getValueState = function (t) {
        var i = pt.findPieceIndex(t, this._pieceList);
        return i != null && this.option.selected[this.getSelectedMapKey(this._pieceList[i])] ? "inRange" : "outOfRange";
      }, e.prototype.findTargetDataIndices = function (t) {
        var i = [],
          n = this._pieceList;
        return this.eachTargetSeries(function (a) {
          var o = [],
            s = a.getData();
          s.each(this.getDataDimensionIndex(s), function (l, u) {
            var f = pt.findPieceIndex(l, n);
            f === t && o.push(u);
          }, this), i.push({
            seriesId: a.id,
            dataIndex: o
          });
        }, this), i;
      }, e.prototype.getRepresentValue = function (t) {
        var i;
        if (this.isCategory()) i = t.value;else if (t.value != null) i = t.value;else {
          var n = t.interval || [];
          i = n[0] === -1 / 0 && n[1] === 1 / 0 ? 0 : (n[0] + n[1]) / 2;
        }
        return i;
      }, e.prototype.getVisualMeta = function (t) {
        if (this.isCategory()) return;
        var i = [],
          n = ["", ""],
          a = this;
        function o(f, c) {
          var p = a.getRepresentValue({
            interval: f
          });
          c || (c = a.getValueState(p));
          var h = t(p, c);
          f[0] === -1 / 0 ? n[0] = h : f[1] === 1 / 0 ? n[1] = h : i.push({
            value: f[0],
            color: h
          }, {
            value: f[1],
            color: h
          });
        }
        var s = this._pieceList.slice();
        if (!s.length) s.push({
          interval: [-1 / 0, 1 / 0]
        });else {
          var l = s[0].interval[0];
          l !== -1 / 0 && s.unshift({
            interval: [-1 / 0, l]
          }), l = s[s.length - 1].interval[1], l !== 1 / 0 && s.push({
            interval: [l, 1 / 0]
          });
        }
        var u = -1 / 0;
        return T(s, function (f) {
          var c = f.interval;
          c && (c[0] > u && o([u, c[0]], "outOfRange"), o(c.slice()), u = c[1]);
        }, this), {
          stops: i,
          outerColors: n
        };
      }, e.type = "visualMap.piecewise", e.defaultOption = Ar(Es.defaultOption, {
        selected: null,
        minOpen: !1,
        maxOpen: !1,
        align: "auto",
        itemWidth: 20,
        itemHeight: 14,
        itemSymbol: "roundRect",
        pieces: null,
        categories: null,
        splitNumber: 5,
        selectedMode: "multiple",
        itemGap: 10,
        hoverLink: !0
      }), e;
    }(Es),
    oV = {
      splitNumber: function (r) {
        var e = this.option,
          t = Math.min(e.precision, 20),
          i = this.getExtent(),
          n = e.splitNumber;
        n = Math.max(parseInt(n, 10), 1), e.splitNumber = n;
        for (var a = (i[1] - i[0]) / n; +a.toFixed(t) !== a && t < 5;) t++;
        e.precision = t, a = +a.toFixed(t), e.minOpen && r.push({
          interval: [-1 / 0, i[0]],
          close: [0, 0]
        });
        for (var o = 0, s = i[0]; o < n; s += a, o++) {
          var l = o === n - 1 ? i[1] : s + a;
          r.push({
            interval: [s, l],
            close: [1, 1]
          });
        }
        e.maxOpen && r.push({
          interval: [i[1], 1 / 0],
          close: [0, 0]
        }), ol(r), T(r, function (u, f) {
          u.index = f, u.text = this.formatValueText(u.interval);
        }, this);
      },
      categories: function (r) {
        var e = this.option;
        T(e.categories, function (t) {
          r.push({
            text: this.formatValueText(t, !0),
            value: t
          });
        }, this), JD(e, r);
      },
      pieces: function (r) {
        var e = this.option;
        T(e.pieces, function (t, i) {
          V(t) || (t = {
            value: t
          });
          var n = {
            text: "",
            index: i
          };
          if (t.label != null && (n.text = t.label), t.hasOwnProperty("value")) {
            var a = n.value = t.value;
            n.interval = [a, a], n.close = [1, 1];
          } else {
            for (var o = n.interval = [], s = n.close = [0, 0], l = [1, 0, 1], u = [-1 / 0, 1 / 0], f = [], c = 0; c < 2; c++) {
              for (var p = [["gte", "gt", "min"], ["lte", "lt", "max"]][c], h = 0; h < 3 && o[c] == null; h++) o[c] = t[p[h]], s[c] = l[h], f[c] = h === 2;
              o[c] == null && (o[c] = u[c]);
            }
            f[0] && o[1] === 1 / 0 && (s[0] = 0), f[1] && o[0] === -1 / 0 && (s[1] = 0), o[0] === o[1] && s[0] && s[1] && (n.value = o[0]);
          }
          n.visual = pt.retrieveVisuals(t), r.push(n);
        }, this), JD(e, r), ol(r), T(r, function (t) {
          var i = t.close,
            n = [[labelBounds[0], "≤"][i[1]], [labelBounds[1], "≥"][i[0]]];
          t.text = t.text || this.formatValueText(t.value != null ? t.value : t.interval, !1, n);
        }, this);
      }
    };
  function JD(r, e) {
    var t = r.inverse;
    (r.orient === "vertical" ? !t : t) && e.reverse();
  }
  var $D = aV;
  var sV = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.doRender = function () {
        var t = this.group;
        t.removeAll();
        var i = this.visualMapModel,
          n = i.get("textGap"),
          a = i.textStyleModel,
          o = this._getItemAlign(),
          s = i.itemSize,
          l = this._getViewData(),
          u = l.endsText,
          f = _i(i.get("showLabel", !0), !u),
          c = !i.get("selectedMode");
        u && this._renderEndsText(t, u[0], s, f, o), T(l.viewPieceList, function (p) {
          var h = p.piece,
            v = new ge();
          v.onclick = W(this._onItemClick, this, h), this._enableHoverLink(v, p.indexInModelPieceList);
          var d = i.getRepresentValue(h);
          if (this._createItemSymbol(v, d, [0, 0, s[0], s[1]], c), f) {
            var g = this.visualMapModel.getValueState(d),
              m = a.get("align") || o;
            v.add(new Se({
              style: ot(a, {
                x: m === "right" ? -n : s[0] + n,
                y: s[1] / 2,
                text: h.text,
                verticalAlign: a.get("verticalAlign") || "middle",
                align: m,
                opacity: G(a.get("opacity"), g === "outOfRange" ? .5 : 1)
              }),
              silent: c
            }));
          }
          t.add(v);
        }, this), u && this._renderEndsText(t, u[1], s, f, o), Bi(i.get("orient"), t, i.get("itemGap")), this.renderBackground(t), this.positionGroup(t);
      }, e.prototype._enableHoverLink = function (t, i) {
        var n = this;
        t.on("mouseover", function () {
          return a("highlight");
        }).on("mouseout", function () {
          return a("downplay");
        });
        var a = function (o) {
          var s = n.visualMapModel;
          s.option.hoverLink && n.api.dispatchAction({
            type: o,
            batch: Is(s.findTargetDataIndices(i), s)
          });
        };
      }, e.prototype._getItemAlign = function () {
        var t = this.visualMapModel,
          i = t.option;
        if (i.orient === "vertical") return Ph(t, this.api, t.itemSize);
        var n = i.align;
        return (!n || n === "auto") && (n = "left"), n;
      }, e.prototype._renderEndsText = function (t, i, n, a, o) {
        if (i) {
          var s = new ge(),
            l = this.visualMapModel.textStyleModel;
          s.add(new Se({
            style: ot(l, {
              x: a ? o === "right" ? n[0] : 0 : n[0] / 2,
              y: n[1] / 2,
              verticalAlign: "middle",
              align: a ? o : "center",
              text: i
            })
          })), t.add(s);
        }
      }, e.prototype._getViewData = function () {
        var t = this.visualMapModel,
          i = k(t.getPieceList(), function (s, l) {
            return {
              piece: s,
              indexInModelPieceList: l
            };
          }),
          n = t.get("text"),
          a = t.get("orient"),
          o = t.get("inverse");
        return (a === "horizontal" ? o : !o) ? i.reverse() : n && (n = n.slice().reverse()), {
          viewPieceList: i,
          endsText: n
        };
      }, e.prototype._createItemSymbol = function (t, i, n, a) {
        var o = et(this.getControllerVisual(i, "symbol"), n[0], n[1], n[2], n[3], this.getControllerVisual(i, "color"));
        o.silent = a, t.add(o);
      }, e.prototype._onItemClick = function (t) {
        var i = this.visualMapModel,
          n = i.option,
          a = n.selectedMode;
        if (a) {
          var o = Z(n.selected),
            s = i.getSelectedMapKey(t);
          a === "single" || a === !0 ? (o[s] = !0, T(o, function (l, u) {
            o[u] = u === s;
          })) : o[s] = !o[s], this.api.dispatchAction({
            type: "selectDataRange",
            from: this.uid,
            visualMapId: this.visualMapModel.id,
            selected: o
          });
        }
      }, e.type = "visualMap.piecewise", e;
    }(Lh),
    eE = sV;
  function tE(r) {
    r.registerComponentModel($D), r.registerComponentView(eE), Du(r);
  }
  function x0(r) {
    tt(QD), tt(tE);
  }
  var lV = {
      label: {
        enabled: !0
      },
      decal: {
        show: !1
      }
    },
    rE = te(),
    iE = te(),
    nE = un(uV);
  function uV(r, e) {
    var t = r.getModel("aria");
    if (!t.get("enabled")) return;
    var i = iE(r).scope || (iE(r).scope = {}),
      n = Z(lV);
    ue(n.label, r.getLocaleModel().get("aria"), !1), ue(t.option, n, !1), a(), o();
    function a() {
      var f = t.getModel("decal"),
        c = f.get("show");
      if (c) {
        var p = H();
        r.eachSeries(function (h) {
          h.isColorBySeries() || (rE(h).scope = p.get(h.type) || p.set(h.type, {}));
        }), r.eachSeries(function (h) {
          if (Y(h.enableAriaDecal)) {
            h.enableAriaDecal();
            return;
          }
          var v = h.getData();
          if (h.isColorBySeries()) {
            var _ = Pm(h.ecModel, h.name, i, r.getSeriesCount()),
              x = v.getVisual("decal");
            v.setVisual("decal", S(x, _));
          } else {
            var d = h.getRawData(),
              g = {},
              m = rE(h).scope;
            v.each(function (b) {
              var w = v.getRawIndex(b);
              g[w] = b;
            });
            var y = d.count();
            d.each(function (b) {
              var w = g[b],
                C = d.getName(b) || b + "",
                M = Pm(h.ecModel, C, m, y),
                A = v.getItemVisual(w, "decal");
              v.setItemVisual(w, "decal", S(A, M));
            });
          }
          function S(b, w) {
            var C = b ? R(R({}, w), b) : w;
            return C.dirty = !0, C;
          }
        });
      }
    }
    function o() {
      var f = e.getZr().dom;
      if (f) {
        var c = r.getLocaleModel().get("aria"),
          p = t.getModel("label");
        if (p.option = ie(p.option, c), !!p.get("enabled")) {
          if (f.setAttribute("role", "img"), p.get("description")) {
            f.setAttribute("aria-label", p.get("description"));
            return;
          }
          var h = r.getSeriesCount(),
            v = p.get(["data", "maxCount"]) || 10,
            d = p.get(["series", "maxCount"]) || 10,
            g = Math.min(h, d),
            m;
          if (!(h < 1)) {
            var y = l();
            if (y) {
              var _ = p.get(["general", "withTitle"]);
              m = s(_, {
                title: y
              });
            } else m = p.get(["general", "withoutTitle"]);
            var x = [],
              S = h > 1 ? p.get(["series", "multiple", "prefix"]) : p.get(["series", "single", "prefix"]);
            m += s(S, {
              seriesCount: h
            }), r.eachSeries(function (M, A) {
              if (A < g) {
                var D = void 0,
                  I = M.get("name"),
                  E = I ? "withName" : "withoutName";
                D = h > 1 ? p.get(["series", "multiple", E]) : p.get(["series", "single", E]), D = s(D, {
                  seriesId: M.seriesIndex,
                  seriesName: M.get("name"),
                  seriesType: u(M.subType)
                });
                var O = M.getData();
                if (O.count() > v) {
                  var N = p.get(["data", "partialData"]);
                  D += s(N, {
                    displayCnt: v
                  });
                } else D += p.get(["data", "allData"]);
                for (var z = p.get(["data", "separator", "middle"]), X = p.get(["data", "separator", "end"]), B = p.get(["data", "excludeDimensionId"]), K = [], j = 0; j < O.count(); j++) if (j < v) {
                  var Q = O.getName(j),
                    $ = B ? Ae(O.getValues(j), function (J, de) {
                      return ae(B, de) === -1;
                    }) : O.getValues(j),
                    re = p.get(["data", Q ? "withName" : "withoutName"]);
                  K.push(s(re, {
                    name: Q,
                    value: $.join(z)
                  }));
                }
                D += K.join(z) + X, x.push(D);
              }
            });
            var b = p.getModel(["series", "multiple", "separator"]),
              w = b.get("middle"),
              C = b.get("end");
            m += x.join(w) + C, f.setAttribute("aria-label", m);
          }
        }
      }
    }
    function s(f, c) {
      if (!U(f)) return f;
      var p = f;
      return T(c, function (h, v) {
        p = p.replace(new RegExp("\\{\\s*" + v + "\\s*\\}", "g"), h);
      }), p;
    }
    function l() {
      var f = r.get("title");
      return f && f.length && (f = f[0]), f && f.text;
    }
    function u(f) {
      var c = r.getLocaleModel().get(["series", "typeNames"]);
      return c[f] || c.chart;
    }
  }
  function S0(r) {
    if (!(!r || !r.aria)) {
      var e = r.aria;
      e.show != null && (e.enabled = e.show), e.label = e.label || {}, T(["description", "general", "series", "data"], function (t) {
        e[t] != null && (e.label[t] = e[t]);
      });
    }
  }
  function b0(r) {
    r.registerPreprocessor(S0), r.registerVisual(r.PRIORITY.VISUAL.ARIA, nE);
  }
  var T0 = Math.sin,
    w0 = Math.cos,
    aE = Math.PI,
    io = Math.PI * 2,
    fV = 180 / aE,
    cV = function () {
      function r() {}
      return r.prototype.reset = function (e) {
        this._start = !0, this._d = [], this._str = "", this._p = Math.pow(10, e || 4);
      }, r.prototype.moveTo = function (e, t) {
        this._add("M", e, t);
      }, r.prototype.lineTo = function (e, t) {
        this._add("L", e, t);
      }, r.prototype.bezierCurveTo = function (e, t, i, n, a, o) {
        this._add("C", e, t, i, n, a, o);
      }, r.prototype.quadraticCurveTo = function (e, t, i, n) {
        this._add("Q", e, t, i, n);
      }, r.prototype.arc = function (e, t, i, n, a, o) {
        this.ellipse(e, t, i, i, 0, n, a, o);
      }, r.prototype.ellipse = function (e, t, i, n, a, o, s, l) {
        var u = s - o,
          f = !l,
          c = Math.abs(u),
          p = $r(c - io) || (f ? u >= io : -u >= io),
          h = u > 0 ? u % io : u % io + io,
          v = !1;
        p ? v = !0 : $r(c) ? v = !1 : v = h >= aE == !!f;
        var d = e + i * w0(o),
          g = t + n * T0(o);
        this._start && this._add("M", d, g);
        var m = Math.round(a * fV);
        if (p) {
          var y = 1 / this._p,
            _ = (f ? 1 : -1) * (io - y);
          this._add("A", i, n, m, 1, +f, e + i * w0(o + _), t + n * T0(o + _)), y > .01 && this._add("A", i, n, m, 0, +f, d, g);
        } else {
          var x = e + i * w0(s),
            S = t + n * T0(s);
          this._add("A", i, n, m, +v, +f, x, S);
        }
      }, r.prototype.rect = function (e, t, i, n) {
        this._add("M", e, t), this._add("l", i, 0), this._add("l", 0, n), this._add("l", -i, 0), this._add("Z");
      }, r.prototype.closePath = function () {
        this._d.length > 0 && this._add("Z");
      }, r.prototype._add = function (e, t, i, n, a, o, s, l, u) {
        for (var f = [], c = this._p, p = 1; p < arguments.length; p++) {
          var h = arguments[p];
          if (isNaN(h)) {
            this._invalid = !0;
            return;
          }
          f.push(Math.round(h * c) / c);
        }
        this._d.push(e + f.join(" ")), this._start = e === "Z";
      }, r.prototype.generateStr = function () {
        this._str = this._invalid ? "" : this._d.join(""), this._d = [];
      }, r.prototype.getStr = function () {
        return this._str;
      }, r;
    }(),
    Rh = cV;
  var Eu = "none",
    pV = Math.round;
  function hV(r) {
    var e = r.fill;
    return e != null && e !== Eu;
  }
  function vV(r) {
    var e = r.stroke;
    return e != null && e !== Eu;
  }
  var C0 = ["lineCap", "miterLimit", "lineJoin"],
    dV = k(C0, function (r) {
      return "stroke-" + r.toLowerCase();
    });
  function A0(r, e, t, i) {
    var n = e.opacity == null ? 1 : e.opacity;
    if (t instanceof We) {
      r("opacity", n);
      return;
    }
    if (hV(e)) {
      var a = nn(e.fill);
      r("fill", a.color);
      var o = e.fillOpacity != null ? e.fillOpacity * a.opacity * n : a.opacity * n;
      (i || o < 1) && r("fill-opacity", o);
    } else r("fill", Eu);
    if (vV(e)) {
      var s = nn(e.stroke);
      r("stroke", s.color);
      var l = e.strokeNoScale ? t.getLineScale() : 1,
        u = l ? (e.lineWidth || 0) / l : 0,
        f = e.strokeOpacity != null ? e.strokeOpacity * s.opacity * n : s.opacity * n,
        c = e.strokeFirst;
      if ((i || u !== 1) && r("stroke-width", u), (i || c) && r("paint-order", c ? "stroke" : "fill"), (i || f < 1) && r("stroke-opacity", f), e.lineDash) {
        var p = Yl(t),
          h = p[0],
          v = p[1];
        h && (v = pV(v || 0), r("stroke-dasharray", h.join(",")), (v || i) && r("stroke-dashoffset", v));
      } else i && r("stroke-dasharray", Eu);
      for (var d = 0; d < C0.length; d++) {
        var g = C0[d];
        if (i || e[g] !== Ro[g]) {
          var m = e[g] || Ro[g];
          m && r(dV[d], m);
        }
      }
    } else i && r("stroke", Eu);
  }
