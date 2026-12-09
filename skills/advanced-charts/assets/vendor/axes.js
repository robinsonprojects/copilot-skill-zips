function BM(r, e, t, i, n) {
    var a = r.axis;
    if (!(a.scale.isBlank() || !a.containData(e))) {
      if (!r.involveSeries) {
        t.showPointer(r, e);
        return;
      }
      var o = WU(e, r),
        s = o.payloadBatch,
        l = o.snapToValue;
      s[0] && n.seriesIndex == null && R(n, s[0]), !i && r.snap && a.containData(l) && l != null && (e = l), t.showPointer(r, e, s), t.showTooltip(r, o, l);
    }
  }
  function WU(r, e) {
    var t = e.axis,
      i = t.dim,
      n = r,
      a = [],
      o = Number.MAX_VALUE,
      s = -1;
    return T(e.seriesModels, function (l, u) {
      var f = l.getData().mapDimensionsAll(i),
        c,
        p;
      if (l.getAxisTooltipData) {
        var h = l.getAxisTooltipData(f, r, t);
        p = h.dataIndices, c = h.nestestValue;
      } else {
        if (p = l.indicesOfNearest(i, f[0], r, t.type === "category" ? .5 : null), !p.length) return;
        c = l.getData().get(f[0], p[0]);
      }
      if (nt(c)) {
        var v = r - c,
          d = Math.abs(v);
        d <= o && ((d < o || v >= 0 && s < 0) && (o = d, s = v, n = c, a.length = 0), T(p, function (g) {
          a.push({
            seriesIndex: l.seriesIndex,
            dataIndexInside: g,
            dataIndex: l.getData().getRawIndex(g)
          });
        }));
      }
    }), {
      payloadBatch: a,
      snapToValue: n
    };
  }
  function YU(r, e, t, i) {
    r[e.key] = {
      value: t,
      payloadBatch: i
    };
  }
  function XU(r, e, t, i) {
    var n = t.payloadBatch,
      a = e.axis,
      o = a.model,
      s = e.axisPointerModel;
    if (!(!e.triggerTooltip || !n.length)) {
      var l = e.coordSys.model,
        u = ws(l),
        f = r.map[u];
      f || (f = r.map[u] = {
        coordSysId: l.id,
        coordSysIndex: l.componentIndex,
        coordSysType: l.type,
        coordSysMainType: l.mainType,
        dataByAxis: []
      }, r.list.push(f)), f.dataByAxis.push({
        axisDim: a.dim,
        axisIndex: o.componentIndex,
        axisType: o.type,
        axisId: o.id,
        value: i,
        valueLabelOpt: {
          precision: s.get(["label", "precision"]),
          formatter: s.get(["label", "formatter"])
        },
        seriesDataIndices: n.slice()
      });
    }
  }
  function ZU(r, e, t) {
    var i = t.axesInfo = [];
    T(e, function (n, a) {
      var o = n.axisPointerModel.option,
        s = r[a];
      s ? (!n.useHandle && (o.status = "show"), o.value = s.value, o.seriesDataIndices = (s.payloadBatch || []).slice()) : !n.useHandle && (o.status = "hide"), o.status === "show" && i.push({
        axisDim: n.axis.dim,
        axisIndex: n.axis.model.componentIndex,
        value: o.value
      });
    });
  }
  function qU(r, e, t, i) {
    if (bh(e) || !r.list.length) {
      i({
        type: "hideTip"
      });
      return;
    }
    var n = ((r.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
    i({
      type: "showTip",
      escapeConnect: !0,
      x: e[0],
      y: e[1],
      tooltipOption: t.tooltipOption,
      position: t.position,
      dataIndexInside: n.dataIndexInside,
      dataIndex: n.dataIndex,
      seriesIndex: n.seriesIndex,
      dataByCoordSys: r.list
    });
  }
  function KU(r, e, t) {
    var i = t.getZr(),
      n = "axisPointerLastHighlights",
      a = UM(i)[n] || {},
      o = UM(i)[n] = {};
    T(r, function (f, c) {
      var p = f.axisPointerModel.option;
      p.status === "show" && f.triggerEmphasis && T(p.seriesDataIndices, function (h) {
        o[h.seriesIndex + "|" + h.dataIndex] = h;
      });
    });
    var s = [],
      l = [];
    function u(f) {
      return {
        seriesIndex: f.seriesIndex,
        dataIndex: f.dataIndex
      };
    }
    T(a, function (f, c) {
      !o[c] && l.push(u(f));
    }), T(o, function (f, c) {
      !a[c] && s.push(u(f));
    }), l.length && t.dispatchAction({
      type: "downplay",
      escapeConnect: !0,
      notBlur: !0,
      batch: l
    }), s.length && t.dispatchAction({
      type: "highlight",
      escapeConnect: !0,
      notBlur: !0,
      batch: s
    });
  }
  function jU(r, e) {
    for (var t = 0; t < (r || []).length; t++) {
      var i = r[t];
      if (e.axis.dim === i.axisDim && e.axis.model.componentIndex === i.axisIndex) return i;
    }
  }
  function VM(r) {
    var e = r.axis.model,
      t = {},
      i = t.axisDim = r.axis.dim;
    return t.axisIndex = t[i + "AxisIndex"] = e.componentIndex, t.axisName = t[i + "AxisName"] = e.name, t.axisId = t[i + "AxisId"] = e.id, t;
  }
  function bh(r) {
    return !r || r[0] == null || isNaN(r[0]) || r[1] == null || isNaN(r[1]);
  }
  function Th(r) {
    dh.registerAxisPointerClass("CartesianAxisPointer", RM), r.registerComponentModel(NM), r.registerComponentView(zM), r.registerPreprocessor(function (e) {
      if (e) {
        (!e.axisPointer || e.axisPointer.length === 0) && (e.axisPointer = {});
        var t = e.axisPointer.link;
        t && !P(t) && (e.axisPointer.link = [t]);
      }
    }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, {
      overallReset: function (e, t) {
        e.getComponent("axisPointer").coordSysAxesInfo = tM(e, t);
      }
    }), r.registerAction({
      type: "updateAxisPointer",
      event: "updateAxisPointer",
      update: ":updateAxisPointer"
    }, Ky);
  }
  function jy(r) {
    tt(fM), tt(Th);
  }
  var Qy = ["x", "y", "radius", "angle", "single"],
    QU = te(),
    JU = ["cartesian2d", "polar", "singleAxis"];
  function FM(r) {
    var e = r.get("coordinateSystem");
    return ae(JU, e) >= 0;
  }
  function Lr(r) {
    return r + "Axis";
  }
  function HM(r, e) {
    var t = H(),
      i = [],
      n = H();
    r.eachComponent({
      mainType: "dataZoom",
      query: e
    }, function (f) {
      n.get(f.uid) || s(f);
    });
    var a;
    do a = !1, r.eachComponent("dataZoom", o); while (a);
    function o(f) {
      !n.get(f.uid) && l(f) && (s(f), a = !0);
    }
    function s(f) {
      n.set(f.uid, !0), i.push(f), u(f);
    }
    function l(f) {
      var c = !1;
      return f.eachTargetAxis(function (p, h) {
        var v = t.get(p);
        v && v[h] && (c = !0);
      }), c;
    }
    function u(f) {
      f.eachTargetAxis(function (c, p) {
        (t.get(c) || t.set(c, []))[p] = !0;
      });
    }
    return i;
  }
  function wh(r) {
    var e = r.ecModel,
      t = {
        infoList: [],
        infoMap: H()
      };
    return r.eachTargetAxis(function (i, n) {
      var a = e.getComponent(Lr(i), n);
      if (a) {
        var o = a.getCoordSysModel();
        if (o) {
          var s = o.uid,
            l = t.infoMap.get(s);
          l || (l = {
            model: o,
            axisModels: []
          }, t.infoList.push(l), t.infoMap.set(s, l)), l.axisModels.push(a);
        }
      }
    }), t;
  }
  function GM(r) {
    var e = QU(ap(r));
    return e.axisProxyMap || (e.axisProxyMap = H());
  }
  function As(r) {
    if (r) return GM(r.ecModel).get(r.uid);
  }
  function WM(r, e) {
    GM(r.ecModel).set(r.uid, e);
  }
  function Ch(r, e) {
    var t = e.getAxisModel().axis.__alignTo;
    return t && r.getAxisProxy(t.dim, t.model.componentIndex) ? As(t.model) : null;
  }
  var Jy = function () {
      function r() {
        this.indexList = [], this.indexMap = [];
      }
      return r.prototype.add = function (e) {
        this.indexMap[e] || (this.indexList.push(e), this.indexMap[e] = !0);
      }, r;
    }(),
    $U = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t._autoThrottle = !0, t._noTarget = !0, t._rangePropMode = ["percent", "percent"], t;
      }
      return e.prototype.init = function (t, i, n) {
        var a = YM(t);
        this.settledOption = a, this.mergeDefaultAndTheme(t, n), this._doInit(a);
      }, e.prototype.mergeOption = function (t) {
        var i = YM(t);
        ue(this.option, t, !0), ue(this.settledOption, i, !0), this._doInit(i);
      }, e.prototype._doInit = function (t) {
        var i = this.option;
        this._setDefaultThrottle(t), this._updateRangeUse(t);
        var n = this.settledOption;
        T([["start", "startValue"], ["end", "endValue"]], function (a, o) {
          this._rangePropMode[o] === "value" && (i[a[0]] = n[a[0]] = null);
        }, this), this._resetTarget();
      }, e.prototype._resetTarget = function () {
        var t = this.get("orient", !0),
          i = this._targetAxisInfoMap = H(),
          n = this._fillSpecifiedTargetAxis(i);
        n ? this._orient = t || this._makeAutoOrientByTargetAxis() : (this._orient = t || "horizontal", this._fillAutoTargetAxisByOrient(i, this._orient)), this._noTarget = !0, i.each(function (a) {
          a.indexList.length && (this._noTarget = !1);
        }, this);
      }, e.prototype._fillSpecifiedTargetAxis = function (t) {
        var i = !1;
        return T(Qy, function (n) {
          var a = this.getReferringComponents(Lr(n), Ax);
          if (a.specified) {
            i = !0;
            var o = new Jy();
            T(a.models, function (s) {
              o.add(s.componentIndex);
            }), t.set(n, o);
          }
        }, this), i;
      }, e.prototype._fillAutoTargetAxisByOrient = function (t, i) {
        var n = this.ecModel,
          a = !0;
        if (a) {
          var o = i === "vertical" ? "y" : "x",
            s = n.findComponents({
              mainType: o + "Axis"
            });
          l(s, o);
        }
        if (a) {
          var s = n.findComponents({
            mainType: "singleAxis",
            filter: function (f) {
              return f.get("orient", !0) === i;
            }
          });
          l(s, "single");
        }
        function l(u, f) {
          var c = u[0];
          if (c) {
            var p = new Jy();
            if (p.add(c.componentIndex), t.set(f, p), a = !1, f === "x" || f === "y") {
              var h = c.getReferringComponents("grid", Ge).models[0];
              h && T(u, function (v) {
                c.componentIndex !== v.componentIndex && h === v.getReferringComponents("grid", Ge).models[0] && p.add(v.componentIndex);
              });
            }
          }
        }
        a && T(Qy, function (u) {
          if (a) {
            var f = n.findComponents({
              mainType: Lr(u),
              filter: function (p) {
                return p.get("type", !0) === "category";
              }
            });
            if (f[0]) {
              var c = new Jy();
              c.add(f[0].componentIndex), t.set(u, c), a = !1;
            }
          }
        }, this);
      }, e.prototype._makeAutoOrientByTargetAxis = function () {
        var t;
        return this.eachTargetAxis(function (i) {
          !t && (t = i);
        }, this), t === "y" ? "vertical" : "horizontal";
      }, e.prototype._setDefaultThrottle = function (t) {
        if (t.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
          var i = this.ecModel.option;
          this.option.throttle = i.animation && i.animationDurationUpdate > 0 ? 100 : 20;
        }
      }, e.prototype._updateRangeUse = function (t) {
        var i = this._rangePropMode,
          n = this.get("rangeMode");
        T([["start", "startValue"], ["end", "endValue"]], function (a, o) {
          var s = t[a[0]] != null,
            l = t[a[1]] != null;
          s && !l ? i[o] = "percent" : !s && l ? i[o] = "value" : n ? i[o] = n[o] : s && (i[o] = "percent");
        });
      }, e.prototype.noTarget = function () {
        return this._noTarget;
      }, e.prototype.getFirstTargetAxisModel = function () {
        var t;
        return this.eachTargetAxis(function (i, n) {
          t == null && (t = this.ecModel.getComponent(Lr(i), n));
        }, this), t;
      }, e.prototype.eachTargetAxis = function (t, i) {
        this._targetAxisInfoMap.each(function (n, a) {
          T(n.indexList, function (o) {
            t.call(i, a, o);
          });
        });
      }, e.prototype.getAxisProxy = function (t, i) {
        return As(this.getAxisModel(t, i));
      }, e.prototype.getAxisModel = function (t, i) {
        var n = this._targetAxisInfoMap.get(t);
        if (n && n.indexMap[i]) return this.ecModel.getComponent(Lr(t), i);
      }, e.prototype.setRawRange = function (t) {
        var i = this.option,
          n = this.settledOption;
        T([["start", "startValue"], ["end", "endValue"]], function (a) {
          (t[a[0]] != null || t[a[1]] != null) && (i[a[0]] = n[a[0]] = t[a[0]], i[a[1]] = n[a[1]] = t[a[1]]);
        }, this), this._updateRangeUse(t);
      }, e.prototype.setCalculatedRange = function (t) {
        var i = this.option;
        T(["start", "startValue", "end", "endValue"], function (n) {
          i[n] = t[n];
        });
      }, e.prototype.getPercentRange = function () {
        var t = this.findRepresentativeAxisProxy();
        if (t) return t.getWindow().percent;
      }, e.prototype.getValueRange = function (t, i) {
        if (t == null && i == null) {
          var n = this.findRepresentativeAxisProxy();
          if (n) return n.getWindow().value;
        } else return this.getAxisProxy(t, i).getWindow().value;
      }, e.prototype.findRepresentativeAxisProxy = function (t) {
        if (t) return As(t);
        for (var i, n = this._targetAxisInfoMap.keys(), a = 0; a < n.length; a++) for (var o = n[a], s = this._targetAxisInfoMap.get(o), l = 0; l < s.indexList.length; l++) {
          var u = this.getAxisProxy(o, s.indexList[l]);
          if (u.hostedBy(this)) return u;
          i || (i = u);
        }
        return i;
      }, e.prototype.getRangePropMode = function () {
        return this._rangePropMode.slice();
      }, e.prototype.getOrient = function () {
        return this._orient;
      }, e.type = "dataZoom", e.dependencies = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "series", "toolbox"], e.defaultOption = {
        z: 4,
        filterMode: "filter",
        start: 0,
        end: 100
      }, e;
    }(ye);
  function YM(r) {
    var e = {};
    return T(["start", "end", "startValue", "endValue", "throttle"], function (t) {
      r.hasOwnProperty(t) && (e[t] = r[t]);
    }), e;
  }
  var Ms = $U;
  var eB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.render = function (t, i, n, a) {
        this.dataZoomModel = t, this.ecModel = i, this.api = n;
      }, e.type = "dataZoom", e;
    }(Ve),
    Ah = eB;
  var tB = function () {
      function r(e, t, i, n) {
        this._dimName = e, this._axisIndex = t, this.ecModel = n, this._dataZoomModel = i;
      }
      return r.prototype.hostedBy = function (e) {
        return this._dataZoomModel === e;
      }, r.prototype.getWindow = function () {
        return Z(this._window);
      }, r.prototype.getTargetSeriesModels = function () {
        var e = [];
        return this.ecModel.eachSeries(function (t) {
          if (FM(t)) {
            var i = Lr(this._dimName),
              n = t.getReferringComponents(i, Ge).models[0];
            n && this._axisIndex === n.componentIndex && e.push(t);
          }
        }, this), e;
      }, r.prototype.getAxisModel = function () {
        return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
      }, r.prototype.getMinMaxSpan = function () {
        return Z(this._minMaxSpan);
      }, r.prototype.calculateDataWindow = function (e) {
        var t = this._extent,
          i = this.getAxisModel().axis,
          n = i.scale,
          a = this._dataZoomModel,
          o = a.getRangePropMode(),
          s = [0, 100],
          l = [],
          u = [],
          f,
          c = [!1, !1];
        T(["start", "end"], function (_, x) {
          var S = e[_],
            b = e[_ + "Value"];
          o[x] === "percent" ? (S == null && (S = s[x]), b = be(S, s, t), c[x] = !0) : (f = !0, b == null ? b = t[x] : (b = n.parse(b), n.sanitize && (b = n.sanitize(b, t))), S = be(b, t, s)), u[x] = b == null || isNaN(b) ? t[x] : b, l[x] = S == null || isNaN(S) ? s[x] : S;
        }), it(u), it(l);
        var p = this._minMaxSpan;
        f ? h(u, l, t, s, !1) : h(l, u, s, t, !0);
        function h(_, x, S, b, w) {
          var C = w ? "Span" : "ValueSpan";
          Kr(0, _, S, "all", p["min" + C], p["max" + C]);
          for (var M = 0; M < 2; M++) x[M] = be(_[M], S, b, !0), w && (x[M] = x[M], c[M] = !0);
          Eo(x);
        }
        var v = Ze(n) || di(n),
          d = i.getExtent(),
          g = Ie(d[1] - d[0]),
          m = v ? 0 : Df(u, g, .5);
        T([[0, ei], [1, Wt]], function (_) {
          var x = _[0],
            S = _[1];
          !c[x] || !isFinite(m) || (u[x] = me(u[x], m), u[x] = Pe(t[1], he(t[0], u[x])), l[x] === s[x] && (u[x] = t[x], v && (u[x] = S(u[x]))));
        }), Eo(u);
        var y = [be(u[0], t, s, !0), be(u[1], t, s, !0)];
        return Eo(y), {
          value: u,
          percent: l,
          percentInverted: y,
          valuePrecision: m
        };
      }, r.prototype.reset = function (e, t) {
        if (this.hostedBy(e)) {
          var i = this.getAxisModel().axis;
          Kp(i, aC);
          var n = i.scale.rawExtentInfo;
          this._extent = n.makeNoZoom(), this._updateMinMaxSpan();
          var a = e.settledOption;
          t && (a = ie({
            start: t[0],
            end: t[1]
          }, a));
          var o = this._window = this.calculateDataWindow(a),
            s = o.percent,
            l = o.value;
          s[0] !== 0 && n.setZoomMM(0, l[0]), s[1] !== 100 && n.setZoomMM(1, l[1]);
        }
      }, r.prototype.filterData = function (e, t) {
        if (!this.hostedBy(e)) return;
        var i = this._dimName,
          n = this.getTargetSeriesModels(),
          a = e.get("filterMode"),
          o = this._window.value;
        if (a === "none") return;
        T(n, function (l) {
          var u = l.getData(),
            f = u.mapDimensionsAll(i);
          if (f.length) {
            if (a === "weakFilter") {
              var c = u.getStore(),
                p = k(f, function (h) {
                  return u.getDimensionIndex(h);
                }, u);
              u.filterSelf(function (h) {
                for (var v, d, g, m = 0; m < f.length; m++) {
                  var y = c.get(p[m], h),
                    _ = !isNaN(y),
                    x = y < o[0],
                    S = y > o[1];
                  if (_ && !x && !S) return !0;
                  _ && (g = !0), x && (v = !0), S && (d = !0);
                }
                return g && v && d;
              });
            } else T(f, function (h) {
              if (a === "empty") l.setData(u = u.map(h, function (d) {
                return s(d) ? d : NaN;
              }));else {
                var v = {};
                v[h] = o, u.selectRange(v);
              }
            });
            T(f, function (h) {
              u.setApproximateExtent(o, h);
            });
          }
        });
        function s(l) {
          return l >= o[0] && l <= o[1];
        }
      }, r.prototype._updateMinMaxSpan = function () {
        var e = this._minMaxSpan = {},
          t = this._dataZoomModel,
          i = this._extent;
        T(["min", "max"], function (n) {
          var a = t.get(n + "Span"),
            o = t.get(n + "ValueSpan");
          o != null && (o = this.getAxisModel().axis.scale.parse(o)), o != null ? a = be(i[0] + o, i, [0, 100], !0) : a != null && (o = be(a, [0, 100], i, !0) - i[0]), e[n + "Span"] = a, e[n + "ValueSpan"] = o;
        }, this);
      }, r;
    }(),
    XM = tB;
  var rB = {
      dirtyOnOverallProgress: !0,
      getTargetSeries: function (r) {
        function e(n) {
          r.eachComponent("dataZoom", function (a) {
            a.eachTargetAxis(function (o, s) {
              var l = r.getComponent(Lr(o), s);
              n(o, s, l, a);
            });
          });
        }
        var t = [];
        e(function (n, a, o, s) {
          if (!As(o)) {
            var l = new XM(n, a, s, r);
            t.push(l), WM(o, l);
          }
        });
        var i = H();
        return T(t, function (n) {
          T(n.getTargetSeriesModels(), function (a) {
            i.set(a.uid, a);
          });
        }), i;
      },
      overallReset: function (r, e) {
        r.eachComponent("dataZoom", function (t) {
          var i = [];
          t.eachTargetAxis(function (n, a) {
            var o = t.getAxisProxy(n, a),
              s = Ch(t, o);
            s ? i.push([o, s]) : o.reset(t, null);
          }), T(i, function (n) {
            n[0].reset(t, n[1].getWindow().percentInverted);
          }), t.eachTargetAxis(function (n, a) {
            t.getAxisProxy(n, a).filterData(t, e);
          });
        }), r.eachComponent("dataZoom", function (t) {
          var i = t.findRepresentativeAxisProxy();
          if (i) {
            var n = i.getWindow(),
              a = n.percent,
              o = n.value;
            t.setCalculatedRange({
              start: a[0],
              end: a[1],
              startValue: o[0],
              endValue: o[1]
            });
          }
        });
      }
    },
    ZM = rB;
  function $y(r) {
    r.registerAction("dataZoom", function (e, t) {
      var i = HM(t, e);
      T(i, function (n) {
        n.setRawRange({
          start: e.start,
          end: e.end,
          startValue: e.startValue,
          endValue: e.endValue
        });
      });
    });
  }
  var iB = Io();
  function bu(r) {
    iB(r, function () {
      r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, ZM), $y(r), r.registerSubTypeDefaulter("dataZoom", function () {
        return "slider";
      });
    });
  }
  function qM(r, e) {
    var t = Mr(e.get("padding")),
      i = e.getItemStyle(["color", "opacity"]);
    i.fill = e.get("backgroundColor");
    var n = new fe({
      shape: {
        x: r.x - t[3],
        y: r.y - t[0],
        width: r.width + t[1] + t[3],
        height: r.height + t[0] + t[2],
        r: e.get("borderRadius")
      },
      style: i,
      silent: !0,
      z2: -1
    });
    return n;
  }
  var nB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.type = "tooltip", e.dependencies = ["axisPointer"], e.defaultOption = {
        z: 60,
        show: !0,
        showContent: !0,
        trigger: "item",
        triggerOn: "mousemove|click|mousewheel",
        alwaysShowContent: !1,
        renderMode: "auto",
        confine: null,
        showDelay: 0,
        hideDelay: 100,
        transitionDuration: .4,
        displayTransition: !0,
        enterable: !1,
        backgroundColor: F.color.neutral00,
        shadowBlur: 10,
        shadowColor: "rgba(0, 0, 0, .2)",
        shadowOffsetX: 1,
        shadowOffsetY: 2,
        borderRadius: 4,
        borderWidth: 1,
        defaultBorderColor: F.color.border,
        padding: null,
        extraCssText: "",
        axisPointer: {
          type: "line",
          axis: "auto",
          animation: "auto",
          animationDurationUpdate: 200,
          animationEasingUpdate: "exponentialOut",
          crossStyle: {
            color: F.color.borderShade,
            width: 1,
            type: "dashed",
            textStyle: {}
          }
        },
        textStyle: {
          color: F.color.tertiary,
          fontSize: 14
        }
      }, e;
    }(ye),
    KM = nB;
  function Mh(r) {
    var e = r.get("confine");
    return e != null ? !!e : r.get("renderMode") === "richText";
  }
  function jM(r) {
    if (se.domSupported) {
      for (var e = document.documentElement.style, t = 0, i = r.length; t < i; t++) if (r[t] in e) return r[t];
    }
  }
  var e0 = jM(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]),
    QM = jM(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]);
  function t0(r, e) {
    if (!r) return e;
    e = Qo(e, !0);
    var t = r.indexOf(e);
    return r = t === -1 ? e : "-" + r.slice(0, t) + "-" + e, r.toLowerCase();
  }
  function JM(r, e) {
    var t = r.currentStyle || document.defaultView && document.defaultView.getComputedStyle(r);
    return t ? e ? t[e] : t : null;
  }
  var aB = t0(QM, "transition"),
    r0 = t0(e0, "transform"),
    oB = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + (se.transform3dSupported ? "will-change:transform;" : "");
  function sB(r) {
    return r = r === "left" ? "right" : r === "right" ? "left" : r === "top" ? "bottom" : "top", r;
  }
  function lB(r, e, t) {
    if (!U(t) || t === "inside") return "";
    var i = r.get("backgroundColor"),
      n = r.get("borderWidth");
    e = Wr(e);
    var a = sB(t),
      o = Math.max(Math.round(n) * 1.5, 6),
      s = "",
      l = r0 + ":",
      u;
    ae(["left", "right"], a) > -1 ? (s += "top:50%", l += "translateY(-50%) rotate(" + (u = a === "left" ? -225 : -45) + "deg)") : (s += "left:50%", l += "translateX(-50%) rotate(" + (u = a === "top" ? 225 : 45) + "deg)");
    var f = u * Math.PI / 180,
      c = o + n,
      p = c * Math.abs(Math.cos(f)) + c * Math.abs(Math.sin(f)),
      h = Math.round(((p - Math.SQRT2 * n) / 2 + Math.SQRT2 * n - (p - c) / 2) * 100) / 100;
    s += ";" + a + ":-" + h + "px";
    var v = e + " solid " + n + "px;",
      d = ["position:absolute;width:" + o + "px;height:" + o + "px;z-index:-1;", s + ";" + l + ";", "border-bottom:" + v, "border-right:" + v, "background-color:" + i + ";"];
    return '<div style="' + d.join("") + '"></div>';
  }
  function uB(r, e, t) {
    var i = "cubic-bezier(0.23,1,0.32,1)",
      n = "",
      a = "";
    return t && (n = " " + r / 2 + "s " + i, a = "opacity" + n + ",visibility" + n), e || (n = " " + r + "s " + i, a += (a.length ? "," : "") + (se.transformSupported ? "" + r0 + n : ",left" + n + ",top" + n)), aB + ":" + a;
  }
  function $M(r, e, t) {
    var i = r.toFixed(0) + "px",
      n = e.toFixed(0) + "px";
    if (!se.transformSupported) return t ? "top:" + n + ";left:" + i + ";" : [["top", n], ["left", i]];
    var a = se.transform3dSupported,
      o = "translate" + (a ? "3d" : "") + "(" + i + "," + n + (a ? ",0" : "") + ")";
    return t ? "top:0;left:0;" + r0 + ":" + o + ";" : [["top", 0], ["left", 0], [e0, o]];
  }
  function fB(r) {
    var e = [],
      t = r.get("fontSize"),
      i = r.getTextColor();
    i && e.push("color:" + i), e.push("font:" + r.getFont());
    var n = G(r.get("lineHeight"), Math.round(t * 3 / 2));
    t && e.push("line-height:" + n + "px");
    var a = r.get("textShadowColor"),
      o = r.get("textShadowBlur") || 0,
      s = r.get("textShadowOffsetX") || 0,
      l = r.get("textShadowOffsetY") || 0;
    return a && o && e.push("text-shadow:" + s + "px " + l + "px " + o + "px " + a), T(["decoration", "align"], function (u) {
      var f = r.get(u);
      f && e.push("text-" + u + ":" + f);
    }), e.join(";");
  }
  function cB(r, e, t, i) {
    var n = [],
      a = r.get("transitionDuration"),
      o = r.get("backgroundColor"),
      s = r.get("shadowBlur"),
      l = r.get("shadowColor"),
      u = r.get("shadowOffsetX"),
      f = r.get("shadowOffsetY"),
      c = r.getModel("textStyle"),
      p = qc(r, "html"),
      h = u + "px " + f + "px " + s + "px " + l;
    return n.push("box-shadow:" + h), e && a > 0 && n.push(uB(a, t, i)), o && n.push("background-color:" + o), T(["width", "color", "radius"], function (v) {
      var d = "border-" + v,
        g = Qo(d),
        m = r.get(g);
      m != null && n.push(d + ":" + m + (v === "color" ? "" : "px"));
    }), n.push(fB(c)), p != null && n.push("padding:" + Mr(p).join("px ") + "px"), n.join(";") + ";";
  }
  function eD(r, e, t, i, n) {
    var a = e && e.painter;
    if (t) {
      var o = a && a.getViewportRoot();
      o && e_(r, o, t, i, n);
    } else {
      r[0] = i, r[1] = n;
      var s = a && a.getViewportRootOffset();
      s && (r[0] += s.offsetLeft, r[1] += s.offsetTop);
    }
    r[2] = r[0] / e.getWidth(), r[3] = r[1] / e.getHeight();
  }
  var pB = function () {
      function r(e, t) {
        if (this._show = !1, this._styleCoord = [0, 0, 0, 0], this._enterable = !0, this._alwaysShowContent = !1, this._firstShow = !0, this._longHide = !0, se.wxa) return null;
        var i = document.createElement("div");
        i.domBelongToZr = !0, this.el = i;
        var n = this._zr = e.getZr(),
          a = t.appendTo,
          o = a && (U(a) ? document.querySelector(a) : Un(a) ? a : Y(a) && a(e.getDom()));
        eD(this._styleCoord, n, o, e.getWidth() / 2, e.getHeight() / 2), (o || e.getDom()).appendChild(i), this._api = e, this._container = o;
        var s = this;
        i.onmouseenter = function () {
          s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
        }, i.onmousemove = function (l) {
          if (l = l || window.event, !s._enterable) {
            var u = n.handler,
              f = n.painter.getViewportRoot();
            Bt(f, l, !0), u.dispatch("mousemove", l);
          }
        }, i.onmouseleave = function () {
          s._inContent = !1, s._enterable && s._show && s.hideLater(s._hideDelay);
        };
      }
      return r.prototype.update = function (e) {
        if (!this._container) {
          var t = this._api.getDom(),
            i = JM(t, "position"),
            n = t.style;
          n.position !== "absolute" && i !== "absolute" && (n.position = "relative");
        }
        var a = e.get("alwaysShowContent");
        a && this._moveIfResized(), this._alwaysShowContent = a, this._enableDisplayTransition = e.get("displayTransition") && e.get("transitionDuration") > 0, this.el.className = e.get("className") || "";
      }, r.prototype.show = function (e, t) {
        clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
        var i = this.el,
          n = i.style,
          a = this._styleCoord;
        i.innerHTML ? n.cssText = oB + cB(e, !this._firstShow, this._longHide, this._enableDisplayTransition) + $M(a[0], a[1], !0) + ("border-color:" + Wr(t) + ";") + (e.get("extraCssText") || "") + (";pointer-events:" + (this._enterable ? "auto" : "none")) : n.display = "none", this._show = !0, this._firstShow = !1, this._longHide = !1;
      }, r.prototype.setContent = function (e, t, i, n, a) {
        var o = this.el;
        if (e == null) {
          o.innerHTML = "";
          return;
        }
        var s = "";
        if (U(a) && i.get("trigger") === "item" && !Mh(i) && (s = lB(i, n, a)), U(e)) o.innerHTML = e + s;else if (e) {
          o.innerHTML = "", P(e) || (e = [e]);
          for (var l = 0; l < e.length; l++) Un(e[l]) && e[l].parentNode !== o && o.appendChild(e[l]);
          if (s && o.childNodes.length) {
            var u = document.createElement("div");
            u.innerHTML = s, o.appendChild(u);
          }
        }
      }, r.prototype.setEnterable = function (e) {
        this._enterable = e;
      }, r.prototype.getSize = function () {
        var e = this.el;
        return e ? [e.offsetWidth, e.offsetHeight] : [0, 0];
      }, r.prototype.moveTo = function (e, t) {
        if (this.el) {
          var i = this._styleCoord;
          if (eD(i, this._zr, this._container, e, t), i[0] != null && i[1] != null) {
            var n = this.el.style,
              a = $M(i[0], i[1]);
            T(a, function (o) {
              n[o[0]] = o[1];
            });
          }
        }
      }, r.prototype._moveIfResized = function () {
        var e = this._styleCoord[2],
          t = this._styleCoord[3];
        this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
      }, r.prototype.hide = function () {
        var e = this,
          t = this.el.style;
        this._enableDisplayTransition ? (t.visibility = "hidden", t.opacity = "0") : t.display = "none", se.transform3dSupported && (t.willChange = ""), this._show = !1, this._longHideTimeout = setTimeout(function () {
          return e._longHide = !0;
        }, 500);
      }, r.prototype.hideLater = function (e) {
        this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (e ? (this._hideDelay = e, this._show = !1, this._hideTimeout = setTimeout(W(this.hide, this), e)) : this.hide());
      }, r.prototype.isShow = function () {
        return this._show;
      }, r.prototype.dispose = function () {
        clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
        var e = this._zr;
        t_(e && e.painter && e.painter.getViewportRoot(), this._container);
        var t = this.el;
        if (t) {
          t.onmouseenter = t.onmousemove = t.onmouseleave = null;
          var i = t.parentNode;
          i && i.removeChild(t);
        }
        this.el = this._container = null;
      }, r;
    }(),
    tD = pB;
  var hB = function () {
    function r(e) {
      this._show = !1, this._styleCoord = [0, 0, 0, 0], this._alwaysShowContent = !1, this._enterable = !0, this._zr = e.getZr(), iD(this._styleCoord, this._zr, e.getWidth() / 2, e.getHeight() / 2);
    }
    return r.prototype.update = function (e) {
      var t = e.get("alwaysShowContent");
      t && this._moveIfResized(), this._alwaysShowContent = t;
    }, r.prototype.show = function () {
      this._hideTimeout && clearTimeout(this._hideTimeout), this.el.show(), this._show = !0;
    }, r.prototype.setContent = function (e, t, i, n, a) {
      var o = this;
      V(e) && dt(""), this.el && this._zr.remove(this.el);
      var s = i.getModel("textStyle");
      this.el = new Se({
        style: {
          rich: t.richTextStyles,
          text: e,
          lineHeight: 22,
          borderWidth: 1,
          borderColor: n,
          textShadowColor: s.get("textShadowColor"),
          fill: i.get(["textStyle", "color"]),
          padding: qc(i, "richText"),
          verticalAlign: "top",
          align: "left"
        },
        z: i.get("z")
      }), T(["backgroundColor", "borderRadius", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"], function (u) {
        o.el.style[u] = i.get(u);
      }), T(["textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], function (u) {
        o.el.style[u] = s.get(u) || 0;
      }), this._zr.add(this.el);
      var l = this;
      this.el.on("mouseover", function () {
        l._enterable && (clearTimeout(l._hideTimeout), l._show = !0), l._inContent = !0;
      }), this.el.on("mouseout", function () {
        l._enterable && l._show && l.hideLater(l._hideDelay), l._inContent = !1;
      });
    }, r.prototype.setEnterable = function (e) {
      this._enterable = e;
    }, r.prototype.getSize = function () {
      var e = this.el,
        t = this.el.getBoundingRect(),
        i = rD(e.style);
      return [t.width + i.left + i.right, t.height + i.top + i.bottom];
    }, r.prototype.moveTo = function (e, t) {
      var i = this.el;
      if (i) {
        var n = this._styleCoord;
        iD(n, this._zr, e, t), e = n[0], t = n[1];
        var a = i.style,
          o = Nn(a.borderWidth || 0),
          s = rD(a);
        i.x = e + o + s.left, i.y = t + o + s.top, i.markRedraw();
      }
    }, r.prototype._moveIfResized = function () {
      var e = this._styleCoord[2],
        t = this._styleCoord[3];
      this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
    }, r.prototype.hide = function () {
      this.el && this.el.hide(), this._show = !1;
    }, r.prototype.hideLater = function (e) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (e ? (this._hideDelay = e, this._show = !1, this._hideTimeout = setTimeout(W(this.hide, this), e)) : this.hide());
    }, r.prototype.isShow = function () {
      return this._show;
    }, r.prototype.dispose = function () {
      this._zr.remove(this.el);
    }, r;
  }();
  function Nn(r) {
    return Math.max(0, r);
  }
  function rD(r) {
    var e = Nn(r.shadowBlur || 0),
      t = Nn(r.shadowOffsetX || 0),
      i = Nn(r.shadowOffsetY || 0);
    return {
      left: Nn(e - t),
      right: Nn(e + t),
      top: Nn(e - i),
      bottom: Nn(e + i)
    };
  }
  function iD(r, e, t, i) {
    r[0] = t, r[1] = i, r[2] = r[0] / e.getWidth(), r[3] = r[1] / e.getHeight();
  }
  var nD = hB;
  var vB = new fe({
      shape: {
        x: -1,
        y: -1,
        width: 2,
        height: 2
      }
    }),
    dB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.init = function (t, i) {
        if (!(se.node || !i.getDom())) {
          var n = t.getComponent("tooltip"),
            a = this._renderMode = Ex(n.get("renderMode"));
          this._tooltipContent = a === "richText" ? new nD(i) : new tD(i, {
            appendTo: n.get("appendToBody", !0) ? "body" : n.get("appendTo", !0)
          });
        }
      }, e.prototype.render = function (t, i, n) {
        if (!(se.node || !n.getDom())) {
          this.group.removeAll(), this._tooltipModel = t, this._ecModel = i, this._api = n;
          var a = this._tooltipContent;
          a.update(t), a.setEnterable(t.get("enterable")), this._initGlobalListener(), this._keepShow(), this._renderMode !== "richText" && t.get("transitionDuration") ? Mn(this, "_updatePosition", 50, "fixRate") : Ga(this, "_updatePosition");
        }
      }, e.prototype._initGlobalListener = function () {
        var t = this._tooltipModel,
          i = t.get("triggerOn");
        Sh("itemTooltip", this._api, W(function (n, a, o) {
          i !== "none" && (i.indexOf(n) >= 0 ? this._tryShow(a, o) : n === "leave" && this._hide(o));
        }, this));
      }, e.prototype._keepShow = function () {
        var t = this._tooltipModel,
          i = this._ecModel,
          n = this._api,
          a = t.get("triggerOn");
        if (t.get("trigger") !== "axis" && (this._lastDataByCoordSys = null, this._cbParamsList = null), this._lastX != null && this._lastY != null && a !== "none" && a !== "click") {
          var o = this;
          clearTimeout(this._refreshUpdateTimeout), this._refreshUpdateTimeout = setTimeout(function () {
            !n.isDisposed() && o.manuallyShowTip(t, i, n, {
              x: o._lastX,
              y: o._lastY,
              dataByCoordSys: o._lastDataByCoordSys
            });
          });
        }
      }, e.prototype.manuallyShowTip = function (t, i, n, a) {
        if (!(a.from === this.uid || se.node || !n.getDom())) {
          var o = aD(a, n);
          this._ticket = "";
          var s = a.dataByCoordSys,
            l = _B(a, i, n);
          if (l) {
            var u = l.el.getBoundingRect().clone();
            u.applyTransform(l.el.transform), this._tryShow({
              offsetX: u.x + u.width / 2,
              offsetY: u.y + u.height / 2,
              target: l.el,
              position: a.position,
              positionDefault: "bottom"
            }, o);
          } else if (a.tooltip && a.x != null && a.y != null) {
            var f = vB;
            f.x = a.x, f.y = a.y, f.update(), ve(f).tooltipConfig = {
              name: null,
              option: a.tooltip
            }, this._tryShow({
              offsetX: a.x,
              offsetY: a.y,
              target: f
            }, o);
          } else if (s) this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            position: a.position,
            dataByCoordSys: s,
            tooltipOption: a.tooltipOption
          }, o);else if (a.seriesIndex != null) {
            if (this._manuallyAxisShowTip(t, i, n, a)) return;
            var c = Su(a, i),
              p = c.point[0],
              h = c.point[1];
            p != null && h != null && this._tryShow({
              offsetX: p,
              offsetY: h,
              target: c.el,
              position: a.position,
              positionDefault: "bottom"
            }, o);
          } else a.x != null && a.y != null && (n.dispatchAction({
            type: "updateAxisPointer",
            x: a.x,
            y: a.y
          }), this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            position: a.position,
            target: n.getZr().findHover(a.x, a.y).target
          }, o));
        }
      }, e.prototype.manuallyHideTip = function (t, i, n, a) {
        var o = this._tooltipContent;
        this._tooltipModel && o.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = this._lastDataByCoordSys = null, this._cbParamsList = null, a.from !== this.uid && this._hide(aD(a, n));
      }, e.prototype._manuallyAxisShowTip = function (t, i, n, a) {
        var o = a.seriesIndex,
          s = a.dataIndex,
          l = i.getComponent("axisPointer").coordSysAxesInfo;
        if (!(o == null || s == null || l == null)) {
          var u = i.getSeriesByIndex(o);
          if (u) {
            var f = u.getData(),
              c = Tu([f.getItemModel(s), u, (u.coordinateSystem || {}).model], this._tooltipModel);
            if (c.get("trigger") === "axis") return n.dispatchAction({
              type: "updateAxisPointer",
              seriesIndex: o,
              dataIndex: s,
              position: a.position
            }), !0;
          }
        }
      }, e.prototype._tryShow = function (t, i) {
        var n = t.target,
          a = this._tooltipModel;
        if (a) {
          this._lastX = t.offsetX, this._lastY = t.offsetY;
          var o = t.dataByCoordSys;
          if (o && o.length) this._showAxisTooltip(o, t);else if (n) {
            var s = ve(n);
            if (s.ssrType === "legend") return;
            this._lastDataByCoordSys = null, this._cbParamsList = null;
            var l, u;
            Hi(n, function (f) {
              if (f.tooltipDisabled) return l = u = null, !0;
              l || u || (ve(f).dataIndex != null ? l = f : ve(f).tooltipConfig != null && (u = f));
            }, !0), l ? this._showSeriesItemTooltip(t, l, i) : u ? this._showComponentItemTooltip(t, u, i) : this._hide(i);
          } else this._lastDataByCoordSys = null, this._cbParamsList = null, this._hide(i);
        }
      }, e.prototype._showOrMove = function (t, i) {
        var n = t.get("showDelay");
        i = W(i, this), clearTimeout(this._showTimout), n > 0 ? this._showTimout = setTimeout(i, n) : i();
      }, e.prototype._showAxisTooltip = function (t, i) {
        var n = this._ecModel,
          a = this._tooltipModel,
          o = [i.offsetX, i.offsetY],
          s = Tu([i.tooltipOption], a),
          l = this._renderMode,
          u = [],
          f = Va("section", {
            blocks: [],
            noHeader: !0
          }),
          c = [],
          p = new Kc();
        T(t, function (y) {
          T(y.dataByAxis, function (_) {
            var x = n.getComponent(_.axisDim + "Axis", _.axisIndex),
              S = _.value,
              b = x.axis,
              w = b.scale.parse(S);
            if (!(!x || S == null)) {
              var C = Xy(S, b, n, _.seriesDataIndices, _.valueLabelOpt),
                M = Va("section", {
                  header: C,
                  noHeader: !vt(C),
                  sortBlocks: !0,
                  blocks: []
                });
              f.blocks.push(M), T(_.seriesDataIndices, function (A) {
                var D = n.getSeriesByIndex(A.seriesIndex),
                  I = A.dataIndexInside,
                  E = D.getDataParams(I);
                if (!(E.dataIndex < 0)) {
                  E.axisDim = _.axisDim, E.axisIndex = _.axisIndex, E.axisType = _.axisType, E.axisId = _.axisId, E.axisValue = _s(x.axis, {
                    value: w
                  }), E.axisValueLabel = C, E.marker = p.makeTooltipMarker("item", Wr(E.color), l);
                  var O = Gm(D.formatTooltip(I, !0, null)),
                    N = O.frag;
                  if (N) {
                    var z = Tu([D], a).get("valueFormatter");
                    M.blocks.push(z ? R({
                      valueFormatter: z
                    }, N) : N);
                  }
                  O.text && c.push(O.text), u.push(E);
                }
              });
            }
          });
        }), f.blocks.reverse(), c.reverse();
        var h = i.position,
          v = s.get("order"),
          d = Km(f, p, l, v, n.get("useUTC"), s.get("textStyle"));
        d && c.unshift(d);
        var g = l === "richText" ? "\n\n" : "<br/>",
          m = c.join(g);
        this._showOrMove(s, function () {
          this._updateContentNotChangedOnAxis(t, u) ? this._updatePosition(s, h, o[0], o[1], this._tooltipContent, u) : this._showTooltipContent(s, m, u, Math.random() + "", o[0], o[1], h, null, p);
        });
      }, e.prototype._showSeriesItemTooltip = function (t, i, n) {
        var a = this._ecModel,
          o = ve(i),
          s = o.seriesIndex,
          l = a.getSeriesByIndex(s),
          u = o.dataModel || l,
          f = o.dataIndex,
          c = o.dataType,
          p = u.getData(c),
          h = this._renderMode,
          v = t.positionDefault,
          d = Tu([p.getItemModel(f), u, l && (l.coordinateSystem || {}).model], this._tooltipModel, v ? {
            position: v
          } : null),
          g = d.get("trigger");
        if (!(g != null && g !== "item")) {
          var m = u.getDataParams(f, c),
            y = new Kc();
          m.marker = y.makeTooltipMarker("item", Wr(m.color), h);
          var _ = Gm(u.formatTooltip(f, !1, c)),
            x = d.get("order"),
            S = d.get("valueFormatter"),
            b = _.frag,
            w = b ? Km(S ? R({
              valueFormatter: S
            }, b) : b, y, h, x, a.get("useUTC"), d.get("textStyle")) : _.text,
            C = "item_" + u.name + "_" + f;
          this._showOrMove(d, function () {
            this._showTooltipContent(d, w, m, C, t.offsetX, t.offsetY, t.position, t.target, y);
          }), n({
            type: "showTip",
            dataIndexInside: f,
            dataIndex: p.getRawIndex(f),
            seriesIndex: s,
            from: this.uid
          });
        }
      }, e.prototype._showComponentItemTooltip = function (t, i, n) {
        var a = this._renderMode === "html",
          o = ve(i),
          s = o.tooltipConfig,
          l = s.option || {},
          u = l.encodeHTMLContent;
        if (U(l)) {
          var f = l;
          l = {
            content: f,
            formatter: f
          }, u = !0;
        }
        u && a && l.content && (l = Z(l), l.content = Qe(l.content));
        var c = [l],
          p = this._ecModel.getComponent(o.componentMainType, o.componentIndex);
        p && c.push(p), c.push({
          formatter: l.content
        });
        var h = t.positionDefault,
          v = Tu(c, this._tooltipModel, h ? {
            position: h
          } : null),
          d = v.get("content"),
          g = Math.random() + "",
          m = new Kc();
        this._showOrMove(v, function () {
          var y = Z(v.get("formatterParams") || {});
          this._showTooltipContent(v, d, y, g, t.offsetX, t.offsetY, t.position, i, m);
        }), n({
          type: "showTip",
          from: this.uid
        });
      }, e.prototype._showTooltipContent = function (t, i, n, a, o, s, l, u, f) {
        if (this._ticket = "", !(!t.get("showContent") || !t.get("show"))) {
          var c = this._tooltipContent;
          c.setEnterable(t.get("enterable"));
          var p = t.get("formatter");
          l = l || t.get("position");
          var h = i,
            v = this._getNearestPoint([o, s], n, t.get("trigger"), t.get("borderColor"), t.get("defaultBorderColor", !0)),
            d = v.color;
          if (p) if (U(p)) {
            var g = t.ecModel.get("useUTC"),
              m = P(n) ? n[0] : n,
              y = m && m.axisType && m.axisType.indexOf("time") >= 0;
            h = p, y && (h = Ui(m.axisValue, h, g)), h = Jo(h, n, !0);
          } else if (Y(p)) {
            var _ = W(function (x, S) {
              x === this._ticket && (c.setContent(S, f, t, d, l), this._updatePosition(t, l, o, s, c, n, u));
            }, this);
            this._ticket = a, h = p(n, a, _);
          } else h = p;
          c.setContent(h, f, t, d, l), c.show(t, d), this._updatePosition(t, l, o, s, c, n, u);
        }
      }, e.prototype._getNearestPoint = function (t, i, n, a, o) {
        if (n === "axis" || P(i)) return {
          color: a || o
        };
        if (!P(i)) return {
          color: a || i.color || i.borderColor
        };
      }, e.prototype._updatePosition = function (t, i, n, a, o, s, l) {
        var u = this._api.getWidth(),
          f = this._api.getHeight();
        i = i || t.get("position");
        var c = o.getSize(),
          p = t.get("align"),
          h = t.get("verticalAlign"),
          v = l && l.getBoundingRect().clone();
        if (l && v.applyTransform(l.transform), Y(i) && (i = i([n, a], s, o.el, v, {
          viewSize: [u, f],
          contentSize: c.slice()
        })), P(i)) n = ze(i[0], u), a = ze(i[1], f);else if (V(i)) {
          var d = i;
          d.width = c[0], d.height = c[1];
          var g = Rt(d, {
            width: u,
            height: f
          });
          n = g.x, a = g.y, p = null, h = null;
        } else if (U(i) && l) {
          var m = yB(i, v, c, t.get("borderWidth"));
          n = m[0], a = m[1];
        } else {
          var m = mB(n, a, o, u, f, p ? null : 20, h ? null : 20);
          n = m[0], a = m[1];
        }
        if (p && (n -= oD(p) ? c[0] / 2 : p === "right" ? c[0] : 0), h && (a -= oD(h) ? c[1] / 2 : h === "bottom" ? c[1] : 0), Mh(t)) {
          var m = gB(n, a, o, u, f);
          n = m[0], a = m[1];
        }
        o.moveTo(n, a);
      }, e.prototype._updateContentNotChangedOnAxis = function (t, i) {
        var n = this._lastDataByCoordSys,
          a = this._cbParamsList,
          o = !!n && n.length === t.length;
        return o && T(n, function (s, l) {
          var u = s.dataByAxis || [],
            f = t[l] || {},
            c = f.dataByAxis || [];
          o = o && u.length === c.length, o && T(u, function (p, h) {
            var v = c[h] || {},
              d = p.seriesDataIndices || [],
              g = v.seriesDataIndices || [];
            o = o && p.value === v.value && p.axisType === v.axisType && p.axisId === v.axisId && d.length === g.length, o && T(d, function (m, y) {
              var _ = g[y];
              o = o && m.seriesIndex === _.seriesIndex && m.dataIndex === _.dataIndex;
            }), a && T(p.seriesDataIndices, function (m) {
              var y = m.seriesIndex,
                _ = i[y],
                x = a[y];
              _ && x && x.data !== _.data && (o = !1);
            });
          });
        }), this._lastDataByCoordSys = t, this._cbParamsList = i, !!o;
      }, e.prototype._hide = function (t) {
        this._lastDataByCoordSys = null, this._cbParamsList = null, t({
          type: "hideTip",
          from: this.uid
        });
      }, e.prototype.dispose = function (t, i) {
        se.node || !i.getDom() || (Ga(this, "_updatePosition"), this._tooltipContent.dispose(), xu("itemTooltip", i), this._tooltipContent = null, this._tooltipModel = null, this._lastDataByCoordSys = null, this._cbParamsList = null);
      }, e.type = "tooltip", e;
    }(Ve);
  function Tu(r, e, t) {
    var i = e.ecModel,
      n;
    t ? (n = new Ce(t, i, i), n = new Ce(e.option, n, i)) : n = e;
    for (var a = r.length - 1; a >= 0; a--) {
      var o = r[a];
      o && (o instanceof Ce && (o = o.get("tooltip", !0)), U(o) && (o = {
        formatter: o
      }), o && (n = new Ce(o, n, i)));
    }
    return n;
  }
  function aD(r, e) {
    return r.dispatchAction || W(e.dispatchAction, e);
  }
  function mB(r, e, t, i, n, a, o) {
    var s = t.getSize(),
      l = s[0],
      u = s[1];
    return a != null && (r + l + a + 2 > i ? r -= l + a : r += a), o != null && (e + u + o > n ? e -= u + o : e += o), [r, e];
  }
  function gB(r, e, t, i, n) {
    var a = t.getSize(),
      o = a[0],
      s = a[1];
    return r = Math.min(r + o, i) - o, e = Math.min(e + s, n) - s, r = Math.max(r, 0), e = Math.max(e, 0), [r, e];
  }
  function yB(r, e, t, i) {
    var n = t[0],
      a = t[1],
      o = Math.ceil(Math.SQRT2 * i) + 8,
      s = 0,
      l = 0,
      u = e.width,
      f = e.height;
    switch (r) {
      case "inside":
        s = e.x + u / 2 - n / 2, l = e.y + f / 2 - a / 2;
        break;
      case "top":
        s = e.x + u / 2 - n / 2, l = e.y - a - o;
        break;
      case "bottom":
        s = e.x + u / 2 - n / 2, l = e.y + f + o;
        break;
      case "left":
        s = e.x - n - o, l = e.y + f / 2 - a / 2;
        break;
      case "right":
        s = e.x + u + o, l = e.y + f / 2 - a / 2;
    }
    return [s, l];
  }
  function oD(r) {
    return r === "center" || r === "middle";
  }
  function _B(r, e, t) {
    var i = cl(r).queryOptionMap,
      n = i.keys()[0];
    if (!(!n || n === "series")) {
      var a = ti(e, n, i.get(n), {
          useDefault: !1,
          enableAll: !1,
          enableNone: !1
        }),
        o = a.models[0];
      if (o) {
        var s = t.getViewOfComponentModel(o),
          l;
        if (s.group.traverse(function (u) {
          var f = ve(u).tooltipConfig;
          if (f && f.name === r.name) return l = u, !0;
        }), l) return {
          componentMainType: n,
          componentIndex: o.componentIndex,
          el: l
        };
      }
    }
  }
  var sD = dB;
  function i0(r) {
    tt(Th), r.registerComponentModel(KM), r.registerComponentView(sD), r.registerAction({
      type: "showTip",
      event: "showTip",
      update: "tooltip:manuallyShowTip"
    }, De), r.registerAction({
      type: "hideTip",
      event: "hideTip",
      update: "tooltip:manuallyHideTip"
    }, De);
  }
  var lD = T;
  function uD(r) {
    if (r) {
      for (var e in r) if (r.hasOwnProperty(e)) return !0;
    }
  }
  function n0(r, e, t) {
    var i = {};
    return lD(e, function (a) {
      var o = i[a] = n();
      lD(r[a], function (s, l) {
        if (pt.isValidType(l)) {
          var u = {
            type: l,
            visual: s
          };
          t && t(u, a), o[l] = new pt(u), l === "opacity" && (u = Z(u), u.type = "colorAlpha", o.__hidden.__alphaForOpacity = new pt(u));
        }
      });
    }), i;
    function n() {
      var a = function () {};
      a.prototype.__hidden = a.prototype;
      var o = new a();
      return o;
    }
  }
  function fD(r, e, t) {
    var i;
    T(t, function (n) {
      e.hasOwnProperty(n) && uD(e[n]) && (i = !0);
    }), i && T(t, function (n) {
      e.hasOwnProperty(n) && uD(e[n]) ? r[n] = Z(e[n]) : delete r[n];
    });
  }
  function cD(r, e, t, i) {
    var n = {};
    return T(r, function (a) {
      var o = pt.prepareVisualTypes(e[a]);
      n[a] = o;
    }), {
      progress: function (o, s) {
        var l;
        i != null && (l = s.getDimensionIndex(i));
        function u(S) {
          return tp(s, c, S);
        }
        function f(S, b) {
          g1(s, c, S, b);
        }
        for (var c, p = s.getStore(); (c = o.next()) != null;) {
          var h = s.getRawDataItem(c);
          if (!(h && h.visualMap === !1)) for (var v = i != null ? p.get(l, c) : c, d = t(v), g = e[d], m = n[d], y = 0, _ = m.length; y < _; y++) {
            var x = m[y];
            g[x] && g[x].applyVisual(v, u, f);
          }
        }
      }
    };
  }
  var xB = function (r, e) {
      if (e === "all") return {
        type: "all",
        title: r.getLocaleModel().get(["legend", "selector", "all"])
      };
      if (e === "inverse") return {
        type: "inverse",
        title: r.getLocaleModel().get(["legend", "selector", "inverse"])
      };
    },
    SB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.layoutMode = {
          type: "box",
          ignoreSize: !0
        }, t;
      }
      return e.prototype.init = function (t, i, n) {
        this.mergeDefaultAndTheme(t, n), t.selected = t.selected || {}, this._updateSelector(t);
      }, e.prototype.mergeOption = function (t, i) {
        r.prototype.mergeOption.call(this, t, i), this._updateSelector(t);
      }, e.prototype._updateSelector = function (t) {
        var i = t.selector,
          n = this.ecModel;
        i === !0 && (i = t.selector = ["all", "inverse"]), P(i) && T(i, function (a, o) {
          U(a) && (a = {
            type: a
          }), i[o] = ue(a, xB(n, a.type));
        });
      }, e.prototype.optionUpdated = function () {
        this._updateData(this.ecModel);
        var t = this._data;
        if (t[0] && this.get("selectedMode") === "single") {
          for (var i = !1, n = 0; n < t.length; n++) {
            var a = t[n].get("name");
            if (this.isSelected(a)) {
              this.select(a), i = !0;
              break;
            }
          }
          !i && this.select(t[0].get("name"));
        }
      }, e.prototype._updateData = function (t) {
        var i = [],
          n = [];
        t.eachRawSeries(function (l) {
          var u = l.name;
          n.push(u);
          var f;
          if (l.legendVisualProvider) {
            var c = l.legendVisualProvider,
              p = c.getAllNames();
            t.isSeriesFiltered(l) || (n = n.concat(p)), p.length ? i = i.concat(p) : f = !0;
          } else f = !0;
          f && Do(l) && i.push(l.name);
        }), this._availableNames = n;
        var a = this.get("data") || i,
          o = H(),
          s = k(a, function (l) {
            return (U(l) || ce(l)) && (l = {
              name: l
            }), o.get(l.name) ? null : (o.set(l.name, !0), new Ce(l, this, this.ecModel));
          }, this);
        this._data = Ae(s, function (l) {
          return !!l;
        });
      }, e.prototype.getData = function () {
        return this._data;
      }, e.prototype.select = function (t) {
        var i = this.option.selected,
          n = this.get("selectedMode");
        if (n === "single") {
          var a = this._data;
          T(a, function (o) {
            i[o.get("name")] = !1;
          });
        }
        i[t] = !0;
      }, e.prototype.unSelect = function (t) {
        this.get("selectedMode") !== "single" && (this.option.selected[t] = !1);
      }, e.prototype.toggleSelected = function (t) {
        var i = this.option.selected;
        i.hasOwnProperty(t) || (i[t] = !0), this[i[t] ? "unSelect" : "select"](t);
      }, e.prototype.allSelect = function () {
        var t = this._data,
          i = this.option.selected;
        T(t, function (n) {
          i[n.get("name", !0)] = !0;
        });
      }, e.prototype.inverseSelect = function () {
        var t = this._data,
          i = this.option.selected;
        T(t, function (n) {
          var a = n.get("name", !0);
          i.hasOwnProperty(a) || (i[a] = !0), i[a] = !i[a];
        });
      }, e.prototype.isSelected = function (t) {
        var i = this.option.selected;
        return !(i.hasOwnProperty(t) && !i[t]) && ae(this._availableNames, t) >= 0;
      }, e.prototype.getOrient = function () {
        return this.get("orient") === "vertical" ? {
          index: 1,
          name: "vertical"
        } : {
          index: 0,
          name: "horizontal"
        };
      }, e.type = "legend.plain", e.dependencies = ["series"], e.defaultOption = {
        z: 4,
        show: !0,
        orient: "horizontal",
        left: "center",
        bottom: F.size.m,
        align: "auto",
        backgroundColor: F.color.transparent,
        borderColor: F.color.border,
        borderRadius: 0,
        borderWidth: 0,
        padding: 5,
        itemGap: 8,
        itemWidth: 25,
        itemHeight: 14,
        symbolRotate: "inherit",
        symbolKeepAspect: !0,
        inactiveColor: F.color.disabled,
        inactiveBorderColor: F.color.disabled,
        inactiveBorderWidth: "auto",
        itemStyle: {
          color: "inherit",
          opacity: "inherit",
          borderColor: "inherit",
          borderWidth: "auto",
          borderCap: "inherit",
          borderJoin: "inherit",
          borderDashOffset: "inherit",
          borderMiterLimit: "inherit"
        },
        lineStyle: {
          width: "auto",
          color: "inherit",
          inactiveColor: F.color.disabled,
          inactiveWidth: 2,
          opacity: "inherit",
          type: "inherit",
          cap: "inherit",
          join: "inherit",
          dashOffset: "inherit",
          miterLimit: "inherit"
        },
        textStyle: {
          color: F.color.secondary
        },
        selectedMode: !0,
        selector: !1,
        selectorLabel: {
          show: !0,
          borderRadius: 10,
          padding: [3, 5, 3, 5],
          fontSize: 12,
          fontFamily: "sans-serif",
          color: F.color.tertiary,
          borderWidth: 1,
          borderColor: F.color.border
        },
        emphasis: {
          selectorLabel: {
            show: !0,
            color: F.color.quaternary
          }
        },
        selectorPosition: "auto",
        selectorItemGap: 7,
        selectorButtonGap: 10,
        tooltip: {
          show: !1
        },
        triggerEvent: !1
      }, e;
    }(ye),
    wu = SB;
  var Ds = Te,
    a0 = T,
    Dh = ge,
    bB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.newlineDisabled = !1, t;
      }
      return e.prototype.init = function () {
        this.group.add(this._contentGroup = new Dh()), this.group.add(this._selectorGroup = new Dh()), this._isFirstRender = !0;
      }, e.prototype.getContentGroup = function () {
        return this._contentGroup;
      }, e.prototype.getSelectorGroup = function () {
        return this._selectorGroup;
      }, e.prototype.render = function (t, i, n) {
        var a = this._isFirstRender;
        if (this._isFirstRender = !1, this.resetInner(), !!t.get("show", !0)) {
          var o = t.get("align"),
            s = t.get("orient");
          (!o || o === "auto") && (o = t.get("left") === "right" && s === "vertical" ? "right" : "left");
          var l = t.get("selector", !0),
            u = t.get("selectorPosition", !0);
          l && (!u || u === "auto") && (u = s === "horizontal" ? "end" : "start"), this.renderInner(o, t, i, n, l, s, u);
          var f = bn(t, n).refContainer,
            c = t.getBoxLayoutParams(),
            p = t.get("padding"),
            h = Rt(c, f, p),
            v = this.layoutInner(t, o, h, a, l, u),
            d = Rt(ie({
              width: v.width,
              height: v.height
            }, c), f, p);
          this.group.x = d.x - v.x, this.group.y = d.y - v.y, this.group.markRedraw(), this.group.add(this._backgroundEl = qM(v, t));
        }
      }, e.prototype.resetInner = function () {
        this.getContentGroup().removeAll(), this._backgroundEl && this.group.remove(this._backgroundEl), this.getSelectorGroup().removeAll();
      }, e.prototype.renderInner = function (t, i, n, a, o, s, l) {
        var u = this.getContentGroup(),
          f = H(),
          c = i.get("selectedMode"),
          p = i.get("triggerEvent"),
          h = [];
        n.eachRawSeries(function (v) {
          !v.get("legendHoverLink") && h.push(v.id);
        }), a0(i.getData(), function (v, d) {
          var g = this,
            m = v.get("name");
          if (!this.newlineDisabled && (m === "" || m === "\n")) {
            var y = new Dh();
            y.newline = !0, u.add(y);
            return;
          }
          var _ = n.getSeriesByName(m)[0];
          if (!f.get(m)) if (_) {
            var x = _.getData(),
              S = x.getVisual("legendLineStyle") || {},
              b = x.getVisual("legendIcon"),
              w = x.getVisual("style"),
              C = this._createItem(_, m, d, v, i, t, S, w, b, c, a);
            C.on("click", Ds(hD, m, null, a, h)).on("mouseover", Ds(o0, _.name, null, a, h)).on("mouseout", Ds(s0, _.name, null, a, h)), n.ssr && C.eachChild(function (M) {
              var A = ve(M);
              A.seriesIndex = _.seriesIndex, A.dataIndex = d, A.ssrType = "legend";
            }), p && C.eachChild(function (M) {
              g.packEventData(M, i, _, d, m);
            }), f.set(m, !0);
          } else n.eachRawSeries(function (M) {
            var A = this;
            if (!f.get(m) && M.legendVisualProvider) {
              var D = M.legendVisualProvider;
              if (!D.containName(m)) return;
              var I = D.indexOfName(m),
                E = D.getItemVisual(I, "style"),
                O = D.getItemVisual(I, "legendIcon"),
                N = rt(E.fill);
              N && N[3] === 0 && (N[3] = .2, E = R(R({}, E), {
                fill: Ft(N, "rgba")
              }));
              var z = this._createItem(M, m, d, v, i, t, {}, E, O, c, a);
              z.on("click", Ds(hD, null, m, a, h)).on("mouseover", Ds(o0, null, m, a, h)).on("mouseout", Ds(s0, null, m, a, h)), n.ssr && z.eachChild(function (X) {
                var B = ve(X);
                B.seriesIndex = M.seriesIndex, B.dataIndex = d, B.ssrType = "legend";
              }), p && z.eachChild(function (X) {
                A.packEventData(X, i, M, d, m);
              }), f.set(m, !0);
            }
          }, this);
        }, this), o && this._createSelector(o, i, a, s, l);
      }, e.prototype.packEventData = function (t, i, n, a, o) {
        var s = {
          componentType: "legend",
          componentIndex: i.componentIndex,
          dataIndex: a,
          value: o,
          seriesIndex: n.seriesIndex
        };
        ve(t).eventData = s;
      }, e.prototype._createSelector = function (t, i, n, a, o) {
        var s = this.getSelectorGroup();
        a0(t, function (u) {
          var f = u.type,
            c = new Se({
              style: {
                x: 0,
                y: 0,
                align: "center",
                verticalAlign: "middle"
              },
              onclick: function () {
                n.dispatchAction({
                  type: f === "all" ? "legendAllSelect" : "legendInverseSelect",
                  legendId: i.id
                });
              }
            });
          s.add(c);
          var p = i.getModel("selectorLabel"),
            h = i.getModel(["emphasis", "selectorLabel"]);
          pi(c, {
            normal: p,
            emphasis: h
          }, {
            defaultText: u.title
          }), gn(c);
        });
      }, e.prototype._createItem = function (t, i, n, a, o, s, l, u, f, c, p) {
        var h = t.visualDrawType,
          v = o.get("itemWidth"),
          d = o.get("itemHeight"),
          g = o.isSelected(i),
          m = a.get("symbolRotate"),
          y = a.get("symbolKeepAspect"),
          _ = a.get("icon");
        f = _ || f || "roundRect";
        var x = TB(f, a, l, u, h, g, p),
          S = new Dh(),
          b = a.getModel("textStyle");
        if (Y(t.getLegendIcon) && (!_ || _ === "inherit")) S.add(t.getLegendIcon({
          itemWidth: v,
          itemHeight: d,
          icon: f,
          iconRotate: m,
          itemStyle: x.itemStyle,
          lineStyle: x.lineStyle,
          symbolKeepAspect: y
        }));else {
          var w = _ === "inherit" && t.getData().getVisual("symbol") ? m === "inherit" ? t.getData().getVisual("symbolRotate") : m : 0;
          S.add(wB({
            itemWidth: v,
            itemHeight: d,
            icon: f,
            iconRotate: w,
            itemStyle: x.itemStyle,
            lineStyle: x.lineStyle,
            symbolKeepAspect: y
          }));
        }
        var C = s === "left" ? v + 5 : -5,
          M = s,
          A = o.get("formatter"),
          D = i;
        U(A) && A ? D = A.replace("{name}", i ?? "") : Y(A) && (D = A(i));
        var I = g ? b.getTextColor() : a.get("inactiveColor");
        S.add(new Se({
          style: ot(b, {
            text: D,
            x: C,
            y: d / 2,
            fill: I,
            align: M,
            verticalAlign: "middle"
          }, {
            inheritColor: I
          })
        }));
        var E = new fe({
            shape: S.getBoundingRect(),
            style: {
              fill: "transparent"
            }
          }),
          O = a.getModel("tooltip");
        return O.get("show") && Wo({
          el: E,
          componentModel: o,
          itemName: i,
          itemTooltipOption: O.option
        }), S.add(E), S.eachChild(function (N) {
          N.silent = !0;
        }), E.silent = !c, this.getContentGroup().add(S), gn(S), S.__legendDataIndex = n, S;
      }, e.prototype.layoutInner = function (t, i, n, a, o, s) {
        var l = this.getContentGroup(),
          u = this.getSelectorGroup();
        Bi(t.get("orient"), l, t.get("itemGap"), n.width, n.height);
        var f = l.getBoundingRect(),
          c = [-f.x, -f.y];
        if (u.markRedraw(), l.markRedraw(), o) {
          Bi("horizontal", u, t.get("selectorItemGap", !0));
          var p = u.getBoundingRect(),
            h = [-p.x, -p.y],
            v = t.get("selectorButtonGap", !0),
            d = t.getOrient().index,
            g = d === 0 ? "width" : "height",
            m = d === 0 ? "height" : "width",
            y = d === 0 ? "y" : "x";
          s === "end" ? h[d] += f[g] + v : c[d] += p[g] + v, h[1 - d] += f[m] / 2 - p[m] / 2, u.x = h[0], u.y = h[1], l.x = c[0], l.y = c[1];
          var _ = {
            x: 0,
            y: 0
          };
          return _[g] = f[g] + v + p[g], _[m] = Math.max(f[m], p[m]), _[y] = Math.min(0, p[y] + h[1 - d]), _;
        } else return l.x = c[0], l.y = c[1], this.group.getBoundingRect();
      }, e.prototype.remove = function () {
        this.getContentGroup().removeAll(), this._isFirstRender = !0;
      }, e.type = "legend.plain", e;
    }(Ve);
  function TB(r, e, t, i, n, a, o) {
    function s(g, m) {
      g.lineWidth === "auto" && (g.lineWidth = m.lineWidth > 0 ? 2 : 0), a0(g, function (y, _) {
        g[_] === "inherit" && (g[_] = m[_]);
      });
    }
    var l = e.getModel("itemStyle"),
      u = l.getItemStyle(),
      f = r.lastIndexOf("empty", 0) === 0 ? "fill" : "stroke",
      c = l.getShallow("decal");
    u.decal = !c || c === "inherit" ? i.decal : Xl(c, o), u.fill === "inherit" && (u.fill = i[n]), u.stroke === "inherit" && (u.stroke = i[f]), u.opacity === "inherit" && (u.opacity = (n === "fill" ? i : t).opacity), s(u, i);
    var p = e.getModel("lineStyle"),
      h = p.getLineStyle();
    if (s(h, t), u.fill === "auto" && (u.fill = i.fill), u.stroke === "auto" && (u.stroke = i.fill), h.stroke === "auto" && (h.stroke = i.fill), !a) {
      var v = e.get("inactiveBorderWidth"),
        d = u[f];
      u.lineWidth = v === "auto" ? i.lineWidth > 0 && d ? 2 : 0 : u.lineWidth, u.fill = e.get("inactiveColor"), u.stroke = e.get("inactiveBorderColor"), h.stroke = p.get("inactiveColor"), h.lineWidth = p.get("inactiveWidth");
    }
    return {
      itemStyle: u,
      lineStyle: h
    };
  }
  function wB(r) {
    var e = r.icon || "roundRect",
      t = et(e, 0, 0, r.itemWidth, r.itemHeight, r.itemStyle.fill, r.symbolKeepAspect);
    return t.setStyle(r.itemStyle), t.rotation = (r.iconRotate || 0) * Math.PI / 180, t.setOrigin([r.itemWidth / 2, r.itemHeight / 2]), e.indexOf("empty") > -1 && (t.style.stroke = t.style.fill, t.style.fill = F.color.neutral00, t.style.lineWidth = 2), t;
  }
  function hD(r, e, t, i) {
    s0(r, e, t, i), t.dispatchAction({
      type: "legendToggleSelect",
      name: r ?? e
    }), o0(r, e, t, i);
  }
  function o0(r, e, t, i) {
    t.usingTHL() || t.dispatchAction({
      type: "highlight",
      seriesName: r,
      name: e,
      excludeSeriesId: i
    });
  }
  function s0(r, e, t, i) {
    t.usingTHL() || t.dispatchAction({
      type: "downplay",
      seriesName: r,
      name: e,
      excludeSeriesId: i
    });
  }
  var Eh = bB;
  function Cu(r, e, t) {
    var i = r === "allSelect" || r === "inverseSelect",
      n = {},
      a = [];
    t.eachComponent({
      mainType: "legend",
      query: e
    }, function (s) {
      i ? s[r]() : s[r](e.name), vD(s, n), a.push(s.componentIndex);
    });
    var o = {};
    return t.eachComponent("legend", function (s) {
      T(n, function (l, u) {
        s[l ? "select" : "unSelect"](u);
      }), vD(s, o);
    }), i ? {
      selected: o,
      legendIndex: a
    } : {
      name: e.name,
      selected: o
    };
  }
  function vD(r, e) {
    var t = e || {};
    return T(r.getData(), function (i) {
      var n = i.get("name");
      if (!(n === "\n" || n === "")) {
        var a = r.isSelected(n);
        Oe(t, n) ? t[n] = t[n] && a : t[n] = a;
      }
    }), t;
  }
  function dD(r) {
    r.registerAction("legendToggleSelect", "legendselectchanged", Te(Cu, "toggleSelected")), r.registerAction("legendAllSelect", "legendselectall", Te(Cu, "allSelect")), r.registerAction("legendInverseSelect", "legendinverseselect", Te(Cu, "inverseSelect")), r.registerAction("legendSelect", "legendselected", Te(Cu, "select")), r.registerAction("legendUnSelect", "legendunselected", Te(Cu, "unSelect"));
  }
  var mD = un(CB);
  function CB(r) {
    var e = r.findComponents({
      mainType: "legend"
    });
    e && e.length && r.filterSeries(function (t) {
      for (var i = 0; i < e.length; i++) if (!e[i].isSelected(t.name)) return !1;
      return !0;
    });
  }
  function Ih(r) {
    r.registerComponentModel(wu), r.registerComponentView(Eh), r.registerProcessor(r.PRIORITY.PROCESSOR.SERIES_FILTER, mD), r.registerSubTypeDefaulter("legend", function () {
      return "plain";
    }), dD(r);
  }
  var AB = function (r) {
    L(e, r);
    function e() {
      var t = r !== null && r.apply(this, arguments) || this;
      return t.type = e.type, t;
    }
    return e.prototype.setScrollDataIndex = function (t) {
      this.option.scrollDataIndex = t;
    }, e.prototype.init = function (t, i, n) {
      var a = Dr(t);
      r.prototype.init.call(this, t, i, n), gD(this, t, a);
    }, e.prototype.mergeOption = function (t, i) {
      r.prototype.mergeOption.call(this, t, i), gD(this, this.option, t);
    }, e.type = "legend.scroll", e.defaultOption = Ar(wu.defaultOption, {
      scrollDataIndex: 0,
      pageButtonItemGap: 5,
      pageButtonGap: null,
      pageButtonPosition: "end",
      pageFormatter: "{current}/{total}",
      pageIcons: {
        horizontal: ["M0,0L12,-10L12,10z", "M0,0L-12,-10L-12,10z"],
        vertical: ["M0,0L20,0L10,-20z", "M0,0L20,0L10,20z"]
      },
      pageIconColor: F.color.accent50,
      pageIconInactiveColor: F.color.accent10,
      pageIconSize: 15,
      pageTextStyle: {
        color: F.color.tertiary
      },
      animationDurationUpdate: 800
    }), e;
  }(wu);
  function gD(r, e, t) {
    var i = r.getOrient(),
      n = [1, 1];
    n[i.index] = 0, fr(e, t, {
      type: "box",
      ignoreSize: !!n
    });
  }
  var yD = AB;
  var _D = ge,
    l0 = ["width", "height"],
    u0 = ["x", "y"],
    MB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.newlineDisabled = !0, t._currentIndex = 0, t;
      }
      return e.prototype.init = function () {
        r.prototype.init.call(this), this.group.add(this._containerGroup = new _D()), this._containerGroup.add(this.getContentGroup()), this.group.add(this._controllerGroup = new _D());
      }, e.prototype.resetInner = function () {
        r.prototype.resetInner.call(this), this._controllerGroup.removeAll(), this._containerGroup.removeClipPath(), this._containerGroup.__rectSize = null;
      }, e.prototype.renderInner = function (t, i, n, a, o, s, l) {
        var u = this;
        r.prototype.renderInner.call(this, t, i, n, a, o, s, l);
        var f = this._controllerGroup,
          c = i.get("pageIconSize", !0),
          p = P(c) ? c : [c, c];
        v("pagePrev", 0);
        var h = i.getModel("pageTextStyle");
        f.add(new Se({
          name: "pageText",
          style: {
            text: "xx/xx",
            fill: h.getTextColor(),
            font: h.getFont(),
            verticalAlign: "middle",
            align: "center"
          },
          silent: !0
        })), v("pageNext", 1);
        function v(d, g) {
          var m = d + "DataIndex",
            y = Ea(i.get("pageIcons", !0)[i.getOrient().name][g], {
              onclick: W(u._pageGo, u, m, i, a)
            }, {
              x: -p[0] / 2,
              y: -p[1] / 2,
              width: p[0],
              height: p[1]
            });
          y.name = d, f.add(y);
        }
      }, e.prototype.layoutInner = function (t, i, n, a, o, s) {
        var l = this.getSelectorGroup(),
          u = t.getOrient().index,
          f = l0[u],
          c = u0[u],
          p = l0[1 - u],
          h = u0[1 - u];
        o && Bi("horizontal", l, t.get("selectorItemGap", !0));
        var v = t.get("selectorButtonGap", !0),
          d = l.getBoundingRect(),
          g = [-d.x, -d.y],
          m = Z(n);
        o && (m[f] = n[f] - d[f] - v);
        var y = this._layoutContentAndController(t, a, m, u, f, p, h, c);
        if (o) {
          if (s === "end") g[u] += y[f] + v;else {
            var _ = d[f] + v;
            g[u] -= _, y[c] -= _;
          }
          y[f] += d[f] + v, g[1 - u] += y[h] + y[p] / 2 - d[p] / 2, y[p] = Math.max(y[p], d[p]), y[h] = Math.min(y[h], d[h] + g[1 - u]), l.x = g[0], l.y = g[1], l.markRedraw();
        }
        return y;
      }, e.prototype._layoutContentAndController = function (t, i, n, a, o, s, l, u) {
        var f = this.getContentGroup(),
          c = this._containerGroup,
          p = this._controllerGroup;
        Bi(t.get("orient"), f, t.get("itemGap"), a ? n.width : null, a ? null : n.height), Bi("horizontal", p, t.get("pageButtonItemGap", !0));
        var h = f.getBoundingRect(),
          v = p.getBoundingRect(),
          d = this._showController = h[o] > n[o],
          g = [-h.x, -h.y];
        i || (g[a] = f[u]);
        var m = [0, 0],
          y = [-v.x, -v.y],
          _ = G(t.get("pageButtonGap", !0), t.get("itemGap", !0));
        if (d) {
          var x = t.get("pageButtonPosition", !0);
          x === "end" ? y[a] += n[o] - v[o] : m[a] += v[o] + _;
        }
        y[1 - a] += h[s] / 2 - v[s] / 2, f.setPosition(g), c.setPosition(m), p.setPosition(y);
        var S = {
          x: 0,
          y: 0
        };
        if (S[o] = d ? n[o] : h[o], S[s] = Math.max(h[s], v[s]), S[l] = Math.min(0, v[l] + y[1 - a]), c.__rectSize = n[o], d) {
          var b = {
            x: 0,
            y: 0
          };
          b[o] = Math.max(n[o] - v[o] - _, 0), b[s] = S[s], c.setClipPath(new fe({
            shape: b
          })), c.__rectSize = b[o];
        } else p.eachChild(function (C) {
          C.attr({
            invisible: !0,
            silent: !0
          });
        });
        var w = this._getPageInfo(t);
        return w.pageIndex != null && Ye(f, {
          x: w.contentPosition[0],
          y: w.contentPosition[1]
        }, d ? t : null), this._updatePageInfoView(t, w), S;
      }, e.prototype._pageGo = function (t, i, n) {
        var a = this._getPageInfo(i)[t];
        a != null && n.dispatchAction({
          type: "legendScroll",
          scrollDataIndex: a,
          legendId: i.id
        });
      }, e.prototype._updatePageInfoView = function (t, i) {
        var n = this._controllerGroup;
        T(["pagePrev", "pageNext"], function (f) {
          var c = f + "DataIndex",
            p = i[c] != null,
            h = n.childOfName(f);
          h && (h.setStyle("fill", p ? t.get("pageIconColor", !0) : t.get("pageIconInactiveColor", !0)), h.cursor = p ? "pointer" : "default");
        });
        var a = n.childOfName("pageText"),
          o = t.get("pageFormatter"),
          s = i.pageIndex,
          l = s != null ? s + 1 : 0,
          u = i.pageCount;
        a && o && a.setStyle("text", U(o) ? o.replace("{current}", l == null ? "" : l + "").replace("{total}", u == null ? "" : u + "") : o({
          current: l,
          total: u
        }));
      }, e.prototype._getPageInfo = function (t) {
        var i = t.get("scrollDataIndex", !0),
          n = this.getContentGroup(),
          a = this._containerGroup.__rectSize,
          o = t.getOrient().index,
          s = l0[o],
          l = u0[o],
          u = this._findTargetItemIndex(i),
          f = n.children(),
          c = f[u],
          p = f.length,
          h = p ? 1 : 0,
          v = {
            contentPosition: [n.x, n.y],
            pageCount: h,
            pageIndex: h - 1,
            pagePrevDataIndex: null,
            pageNextDataIndex: null
          };
        if (!c) return v;
        var d = x(c);
        v.contentPosition[o] = -d.s;
        for (var g = u + 1, m = d, y = d, _ = null; g <= p; ++g) _ = x(f[g]), (!_ && y.e > m.s + a || _ && !S(_, m.s)) && (y.i > m.i ? m = y : m = _, m && (v.pageNextDataIndex == null && (v.pageNextDataIndex = m.i), ++v.pageCount)), y = _;
        for (var g = u - 1, m = d, y = d, _ = null; g >= -1; --g) _ = x(f[g]), (!_ || !S(y, _.s)) && m.i < y.i && (y = m, v.pagePrevDataIndex == null && (v.pagePrevDataIndex = m.i), ++v.pageCount, ++v.pageIndex), m = _;
        return v;
        function x(b) {
          if (b) {
            var w = b.getBoundingRect(),
              C = w[l] + b[l];
            return {
              s: C,
              e: C + w[s],
              i: b.__legendDataIndex
            };
          }
        }
        function S(b, w) {
          return b.e >= w && b.s <= w + a;
        }
      }, e.prototype._findTargetItemIndex = function (t) {
        if (!this._showController) return 0;
        var i,
          n = this.getContentGroup(),
          a;
        return n.eachChild(function (o, s) {
          var l = o.__legendDataIndex;
          a == null && l != null && (a = s), l === t && (i = s);
        }), i ?? a;
      }, e.type = "legend.scroll", e;
    }(Eh),
    xD = MB;
  function f0(r) {
    r.registerAction("legendScroll", "legendscroll", function (e, t) {
      var i = e.scrollDataIndex;
      i != null && t.eachComponent({
        mainType: "legend",
        subType: "scroll",
        query: e
      }, function (n) {
        n.setScrollDataIndex(i);
      });
    });
  }
  function SD(r) {
    tt(Ih), r.registerComponentModel(yD), r.registerComponentView(xD), f0(r);
  }
  function c0(r) {
    tt(Ih), tt(SD);
  }
  var DB = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.type = "dataZoom.inside", e.defaultOption = Ar(Ms.defaultOption, {
        disabled: !1,
        zoomLock: !1,
        zoomOnMouseWheel: !0,
        moveOnMouseMove: !0,
        moveOnMouseWheel: !1,
        preventDefaultMouseMove: !0
      }), e;
    }(Ms),
    bD = DB;
  var p0 = te();
  function TD(r, e, t) {
    p0(r).coordSysRecordMap.each(function (i) {
      var n = i.dataZoomInfoMap.get(e.uid);
      n && (n.getRange = t);
    });
  }
  function wD(r, e) {
    for (var t = p0(r).coordSysRecordMap, i = t.keys(), n = 0; n < i.length; n++) {
      var a = i[n],
        o = t.get(a),
        s = o.dataZoomInfoMap;
      if (s) {
        var l = e.uid,
          u = s.get(l);
        u && (s.removeKey(l), s.keys().length || CD(t, o));
      }
    }
  }
  function CD(r, e) {
    if (e) {
      r.removeKey(e.model.uid);
      var t = e.controller;
      t && t.dispose();
    }
  }
  function EB(r, e) {
    var t = {
        model: e,
        containsPoint: Te(OB, e),
        dispatchAction: Te(IB, r),
        dataZoomInfoMap: null,
        controller: null
      },
      i = t.controller = new hM(r.getZr());
    return T(["pan", "zoom", "scrollMove"], function (n) {
      i.on(n, function (a) {
        var o = [];
        t.dataZoomInfoMap.each(function (s) {
          if (a.isAvailableBehavior(s.model.option)) {
            var l = (s.getRange || {})[n],
              u = l && l(s.dzReferCoordSysInfo, t.model.mainType, t.controller, a);
            !s.model.get("disabled", !0) && u && o.push({
              dataZoomId: s.model.id,
              start: u[0],
              end: u[1]
            });
          }
        }), o.length && t.dispatchAction(o);
      });
    }), t;
  }
