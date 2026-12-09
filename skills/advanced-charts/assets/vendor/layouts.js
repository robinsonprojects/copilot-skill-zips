function Hz(r) {
    return r.startAngle != null && r.endAngle != null && r.startAngle === r.endAngle;
  }
  function kA(r) {
    return function (e) {
      var t = e ? "Arc" : "Angle";
      return function (i) {
        switch (i) {
          case "start":
          case "insideStart":
          case "end":
          case "insideEnd":
            return i + t;
          default:
            return i;
        }
      };
    }(r);
  }
  function LA(r, e, t, i, n, a, o, s) {
    var l = e.getItemVisual(t, "style");
    if (s) {
      if (!a.get("roundCap")) {
        var f = r.shape,
          c = AA(i.getModel("itemStyle"), f, !0);
        R(f, c), r.setShape(f);
      }
    } else {
      var u = i.get(["itemStyle", "borderRadius"]) || 0;
      r.setShape("r", u);
    }
    r.useStyle(l);
    var p = i.getShallow("cursor");
    p && r.attr("cursor", p);
    var h = s ? o ? n.r >= n.r0 ? "endArc" : "startArc" : n.endAngle >= n.startAngle ? "endAngle" : "startAngle" : o ? Zz(n, a.coordinateSystem) : qz(n, a.coordinateSystem),
      v = Gr(i);
    pi(r, v, {
      labelFetcher: a,
      labelDataIndex: t,
      defaultText: bs(a.getData(), t),
      inheritColor: l.fill,
      defaultOpacity: l.opacity,
      defaultOutsidePosition: h
    });
    var d = r.getTextContent();
    if (s && d) {
      var g = i.get(["label", "position"]);
      r.textConfig.inside = g === "middle" ? !0 : null, CA(r, g === "outside" ? h : g, kA(o), i.get(["label", "rotate"]));
    }
    Db(d, v, a.getRawValue(t), function (y) {
      return rh(e, y);
    });
    var m = i.getModel(["emphasis"]);
    Pi(r, m.get("focus"), m.get("blurScope"), m.get("disabled")), bl(r, i), Hz(n) && (r.style.fill = "none", r.style.stroke = "none", T(r.states, function (y) {
      y.style && (y.style.fill = y.style.stroke = "none");
    }));
  }
  function Gz(r, e) {
    var t = r.get(["itemStyle", "borderColor"]);
    if (!t || t === "none") return 0;
    var i = r.get(["itemStyle", "borderWidth"]) || 0,
      n = isNaN(e.width) ? Number.MAX_VALUE : Math.abs(e.width),
      a = isNaN(e.height) ? Number.MAX_VALUE : Math.abs(e.height);
    return Math.min(i, n, a);
  }
  var Wz = function () {
      function r() {}
      return r;
    }(),
    PA = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this, t) || this;
        return i.type = "largeBar", i;
      }
      return e.prototype.getDefaultShape = function () {
        return new Wz();
      }, e.prototype.buildPath = function (t, i) {
        for (var n = i.points, a = this.baseDimIdx, o = 1 - this.baseDimIdx, s = [], l = [], u = this.barWidth, f = 0; f < n.length; f += 3) l[a] = u, l[o] = n[f + 2], s[a] = n[f + a], s[o] = n[f + o], t.rect(s[0], s[1], l[0], l[1]);
      }, e;
    }(le);
  function RA(r, e, t, i) {
    var n = r.getData(),
      a = n.getLayout("valueAxisHorizontal") ? 1 : 0,
      o = n.getLayout("largeDataIndices"),
      s = n.getLayout("size"),
      l = r.getModel("backgroundStyle"),
      u = n.getLayout("largeBackgroundPoints"),
      f = i ? If(r) : 0;
    if (u) {
      var c = new PA({
        shape: {
          points: u
        },
        incremental: f,
        silent: !0,
        z2: 0
      });
      c.baseDimIdx = a, c.largeDataIndices = o, c.barWidth = s, c.useStyle(l.getItemStyle()), e.add(c), t && t.push(c);
    }
    var p = new PA({
      shape: {
        points: n.getLayout("largePoints")
      },
      incremental: f,
      ignoreCoarsePointer: !0,
      z2: 1
    });
    p.baseDimIdx = a, p.largeDataIndices = o, p.barWidth = s, e.add(p), p.useStyle(n.getVisual("style")), p.style.stroke = null, ve(p).seriesIndex = r.seriesIndex, r.get("silent") || (p.on("mousedown", NA), p.on("mousemove", NA)), t && t.push(p);
  }
  var NA = Ha(function (r) {
    var e = this,
      t = Yz(e, r.offsetX, r.offsetY);
    ve(e).dataIndex = t >= 0 ? t : null;
  }, 30, !1);
  function Yz(r, e, t) {
    for (var i = r.baseDimIdx, n = 1 - i, a = r.shape.points, o = r.largeDataIndices, s = [], l = [], u = r.barWidth, f = 0, c = a.length / 3; f < c; f++) {
      var p = f * 3;
      if (l[i] = u, l[n] = a[p + 2], s[i] = a[p + i], s[n] = a[p + n], l[n] < 0 && (s[n] += l[n], l[n] = -l[n]), e >= s[0] && e <= s[0] + l[0] && t >= s[1] && t <= s[1] + l[1]) return o[f];
    }
    return -1;
  }
  function zA(r, e, t) {
    if (Qa(t, "cartesian2d")) {
      var i = e,
        n = t.getArea();
      return {
        x: r ? i.x : n.x,
        y: r ? n.y : i.y,
        width: r ? i.width : n.width,
        height: r ? n.height : i.height
      };
    } else {
      var n = t.getArea(),
        a = e;
      return {
        cx: n.cx,
        cy: n.cy,
        r0: r ? n.r0 : a.r0,
        r: r ? n.r : a.r,
        startAngle: r ? a.startAngle : 0,
        endAngle: r ? a.endAngle : Math.PI * 2
      };
    }
  }
  function Xz(r, e, t) {
    var i = r.type === "polar" ? ci : fe;
    return new i({
      shape: zA(e, t, r),
      silent: !0,
      z2: 0
    });
  }
  function Zz(r, e) {
    if (r.height === 0) {
      var t = e.getOtherAxis(e.getBaseAxis());
      return t.inverse ? "bottom" : "top";
    }
    return r.height > 0 ? "bottom" : "top";
  }
  function qz(r, e) {
    if (r.width === 0) {
      var t = e.getOtherAxis(e.getBaseAxis());
      return t.inverse ? "left" : "right";
    }
    return r.width >= 0 ? "right" : "left";
  }
  var UA = Uz;
  function Ey(r) {
    r.registerChartView(UA), r.registerSeriesModel(TA), r.registerLayout(r.PRIORITY.VISUAL.LAYOUT, yA(qi)), r.registerLayout(r.PRIORITY.VISUAL.PROGRESSIVE_LAYOUT, _A(qi)), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, lu(qi)), r.registerAction({
      type: "changeAxisOrder",
      event: "changeAxisOrder",
      update: "update"
    }, function (e, t) {
      var i = e.componentType || "series";
      t.eachComponent({
        mainType: i,
        query: e
      }, function (n) {
        e.sortInfo && n.axis.setCategorySortInfo(e.sortInfo);
      });
    }), SA(r);
  }
  var ph = function (r) {
    L(e, r);
    function e() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return e.prototype.getCoordSysModel = function () {
      return this.getReferringComponents("grid", Ge).models[0];
    }, e.type = "cartesian2dAxis", e;
  }(ye);
  ht(ph, Yp);
  var BA = {
      show: !0,
      z: 0,
      inverse: !1,
      name: "",
      nameLocation: "end",
      nameRotate: null,
      nameTruncate: {
        maxWidth: null,
        ellipsis: "...",
        placeholder: "."
      },
      nameTextStyle: {},
      nameGap: 15,
      silent: !1,
      triggerEvent: !1,
      tooltip: {
        show: !1
      },
      axisPointer: {},
      axisLine: {
        show: !0,
        onZero: "auto",
        onZeroAxisIndex: null,
        lineStyle: {
          color: F.color.axisLine,
          width: 1,
          type: "solid"
        },
        symbol: ["none", "none"],
        symbolSize: [10, 15],
        breakLine: !0
      },
      axisTick: {
        show: !0,
        inside: !1,
        length: 5,
        lineStyle: {
          width: 1
        }
      },
      axisLabel: {
        show: !0,
        inside: !1,
        rotate: 0,
        showMinLabel: null,
        showMaxLabel: null,
        margin: 8,
        fontSize: 12,
        color: F.color.axisLabel,
        textMargin: [0, 3]
      },
      splitLine: {
        show: !0,
        showMinLine: !0,
        showMaxLine: !0,
        lineStyle: {
          color: F.color.axisSplitLine,
          width: 1,
          type: "solid"
        }
      },
      splitArea: {
        show: !1,
        areaStyle: {
          color: [F.color.backgroundTint, F.color.backgroundTransparent]
        }
      },
      breakArea: {
        show: !0,
        itemStyle: {
          color: F.color.neutral00,
          borderColor: F.color.border,
          borderWidth: 1,
          borderType: [3, 3],
          opacity: .6
        },
        zigzagAmplitude: 4,
        zigzagMinSpan: 4,
        zigzagMaxSpan: 20,
        zigzagZ: 100,
        expandOnClick: !0
      },
      breakLabelLayout: {
        moveOverlap: "auto"
      }
    },
    Kz = ue({
      boundaryGap: !0,
      deduplication: null,
      jitter: 0,
      jitterOverlap: !0,
      jitterMargin: 2,
      splitLine: {
        show: !1
      },
      axisTick: {
        alignWithLabel: !1,
        interval: "auto",
        show: "auto"
      },
      axisLabel: {
        interval: "auto"
      }
    }, BA),
    Iy = ue({
      boundaryGap: [0, 0],
      axisLine: {
        show: "auto"
      },
      axisTick: {
        show: "auto"
      },
      splitNumber: 5,
      minorTick: {
        show: !1,
        splitNumber: 5,
        length: 3,
        lineStyle: {}
      },
      minorSplitLine: {
        show: !1,
        lineStyle: {
          color: F.color.axisMinorSplitLine,
          width: 1
        }
      }
    }, BA),
    jz = ue({
      splitNumber: 6,
      axisLabel: {
        rich: {
          primary: {
            fontWeight: "bold"
          }
        }
      },
      splitLine: {
        show: !1
      }
    }, Iy),
    Qz = ie({
      logBase: 10
    }, Iy),
    VA = {
      category: Kz,
      value: Iy,
      time: jz,
      log: Qz
    };
  function hh(r, e, t, i) {
    T(Up, function (n, a) {
      var o = ue(ue({}, VA[a], !0), i, !0),
        s = function (l) {
          L(u, l);
          function u() {
            var f = l !== null && l.apply(this, arguments) || this;
            return f.type = e + "Axis." + a, f;
          }
          return u.prototype.mergeDefaultAndTheme = function (f, c) {
            var p = Tn(this),
              h = p ? Dr(f) : {},
              v = c.getTheme();
            ue(f, v.get(a + "Axis")), ue(f, this.getDefaultOption()), f.type = FA(f), p && fr(f, h, p);
          }, u.prototype.optionUpdated = function () {
            var f = this.option;
            f.type === "category" && (this.__ordinalMeta = eu.createByAxisModel(this));
          }, u.prototype.getCategories = function (f) {
            var c = this.option;
            if (c.type === "category") return f ? c.data : this.__ordinalMeta.categories;
          }, u.prototype.getOrdinalMeta = function () {
            return this.__ordinalMeta;
          }, u.prototype.updateAxisBreaks = function (f) {
            var c = Ja();
            return c ? c.updateModelAxisBreak(this, f) : {
              breaks: []
            };
          }, u.type = e + "Axis." + a, u.defaultOption = o, u;
        }(t);
      r.registerComponentModel(s);
    }), r.registerSubTypeDefaulter(e + "Axis", FA);
  }
  function FA(r) {
    return r.type || (r.data ? "category" : "value");
  }
  var Jz = function () {
      function r(e) {
        this.type = "cartesian", this._dimList = [], this._axes = {}, this.name = e || "";
      }
      return r.prototype.getAxis = function (e) {
        return this._axes[e];
      }, r.prototype.getAxes = function () {
        return k(this._dimList, function (e) {
          return this._axes[e];
        }, this);
      }, r.prototype.getAxesByScale = function (e) {
        return e = e.toLowerCase(), Ae(this.getAxes(), function (t) {
          return t.scale.type === e;
        });
      }, r.prototype.addAxis = function (e) {
        var t = e.dim;
        this._axes[t] = e, this._dimList.push(t);
      }, r;
    }(),
    HA = Jz;
  var hu = ["x", "y"];
  function GA(r) {
    return (r.type === "interval" || r.type === "time") && !Pa(r);
  }
  var $z = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = Or, t.dimensions = hu, t;
      }
      return e.prototype.calcAffineTransform = function () {
        this._transform = this._invTransform = null;
        var t = this.getAxis("x").scale,
          i = this.getAxis("y").scale;
        if (!(!GA(t) || !GA(i))) {
          var n = qa(t, null),
            a = qa(i, null),
            o = this.dataToPoint([n[0], a[0]]),
            s = this.dataToPoint([n[1], a[1]]),
            l = n[1] - n[0],
            u = a[1] - a[0];
          if (!(!l || !u)) {
            var f = (s[0] - o[0]) / l,
              c = (s[1] - o[1]) / u,
              p = o[0] - n[0] * f,
              h = o[1] - a[0] * c,
              v = this._transform = [f, 0, 0, c, p, h];
            this._invTransform = tr([], v);
          }
        }
      }, e.prototype.getBaseAxis = function () {
        return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
      }, e.prototype.containPoint = function (t) {
        var i = this.getAxis("x"),
          n = this.getAxis("y");
        return i.contain(i.toLocalCoord(t[0])) && n.contain(n.toLocalCoord(t[1]));
      }, e.prototype.containData = function (t) {
        return this.getAxis("x").containData(t[0]) && this.getAxis("y").containData(t[1]);
      }, e.prototype.containZone = function (t, i) {
        var n = this.dataToPoint(t),
          a = this.dataToPoint(i),
          o = this.getArea(),
          s = new oe(n[0], n[1], a[0] - n[0], a[1] - n[1]);
        return o.intersect(s);
      }, e.prototype.dataToPoint = function (t, i, n) {
        n = n || [];
        var a = t[0],
          o = t[1];
        if (this._transform && a != null && isFinite(a) && o != null && isFinite(o)) return je(n, t, this._transform);
        var s = this.getAxis("x"),
          l = this.getAxis("y");
        return n[0] = s.toGlobalCoord(s.dataToCoord(a, i)), n[1] = l.toGlobalCoord(l.dataToCoord(o, i)), n;
      }, e.prototype.clampData = function (t, i) {
        var n = this.getAxis("x").scale,
          a = this.getAxis("y").scale,
          o = n.getExtent(),
          s = a.getExtent(),
          l = n.parse(t[0]),
          u = a.parse(t[1]);
        return i = i || [], i[0] = Math.min(Math.max(Math.min(o[0], o[1]), l), Math.max(o[0], o[1])), i[1] = Math.min(Math.max(Math.min(s[0], s[1]), u), Math.max(s[0], s[1])), i;
      }, e.prototype.pointToData = function (t, i, n) {
        if (n = n || [], this._invTransform) return je(n, t, this._invTransform);
        var a = this.getAxis("x"),
          o = this.getAxis("y");
        return n[0] = a.coordToData(a.toLocalCoord(t[0]), i), n[1] = o.coordToData(o.toLocalCoord(t[1]), i), n;
      }, e.prototype.getOtherAxis = function (t) {
        return this.getAxis(t.dim === "x" ? "y" : "x");
      }, e.prototype.getArea = function (t) {
        t = t || 0;
        var i = this.getAxis("x").getGlobalExtent(),
          n = this.getAxis("y").getGlobalExtent(),
          a = Math.min(i[0], i[1]) - t,
          o = Math.min(n[0], n[1]) - t,
          s = Math.max(i[0], i[1]) - a + t,
          l = Math.max(n[0], n[1]) - o + t;
        return new oe(a, o, s, l);
      }, e;
    }(HA),
    WA = $z;
  function YA(r, e) {
    var t = r.scale,
      i = r.model,
      n = jp(t, i, i.ecModel, r, null),
      a = mi(t),
      o = mi(e) ? e.intervalStub : e,
      s = a ? t.intervalStub : t,
      l = t.base,
      u = o.getTicks(),
      f = o.getTicks({
        expandToNicedExtent: !0
      }),
      c = u.length - 1,
      p,
      h,
      v;
    if (c === 1) p = h = 0, v = 1;else if (c === 2) {
      var d = Ie(u[0].value - u[1].value),
        g = Ie(u[1].value - u[2].value);
      p = h = 0, d === g ? v = 2 : (v = 1, d < g ? p = d / g : h = g / d);
    } else {
      var m = o.getConfig().interval;
      p = (1 - (u[0].value - f[0].value) / m) % 1, h = (1 - (f[c].value - u[c].value) / m) % 1, v = c - (p ? 1 : 0) - (h ? 1 : 0);
    }
    var y = n.zoomFixMM,
      _ = y[0] || y[1],
      x = [n.fixMM[0] || _, n.fixMM[1] || _],
      S = t.getExtent(),
      b = s.getExtent(),
      w = Pp(b, x),
      C,
      M,
      A,
      D,
      I,
      E;
    function O($) {
      for (var re = 50, J = 0; J < re && !$(); J++) A = a ? A * he(l, 2) : ww(A), D = Zr(A);
    }
    function N() {
      C = me(E - A * p, D);
    }
    function z() {
      M = me(I + A * h, D);
    }
    function X() {
      E = p ? me(C + A * p, D) : C;
    }
    function B() {
      I = h ? me(M - A * h, D) : M;
    }
    if (x[0] && x[1]) {
      C = w[0], M = w[1], A = (M - C) / (v + p + h);
      var K = r.getExtent(),
        j = Ie(K[1] - K[0]);
      D = Df([M, C], j, .5 / v), X(), B(), nt(D) && (A = me(A, D));
    } else {
      var Q = w[1] - w[0];
      A = a ? he(Co(Q), 1) : Mi(Q / v, $v), D = Zr(A), x[0] ? (C = w[0], O(function () {
        if (X(), I = me(E + A * v, D), z(), M >= w[1]) return !0;
      })) : x[1] ? (M = w[1], O(function () {
        if (B(), E = me(I - A * v, D), N(), C <= w[0]) return !0;
      })) : O(function () {
        E = me(ei(w[0] / A) * A, D), I = me(Wt(w[1] / A) * A, D);
        var $ = Gt((I - E) / A);
        if ($ <= v) {
          var re = v - $,
            J = void 0,
            de = n.incl0 || a;
          if (de && w[0] === 0) J = [0, re];else if (de && w[1] === 0) J = [re, 0];else {
            var _e = Wt(re / 2);
            J = re % 2 === 0 ? [_e, _e] : C + M < w[0] + w[1] ? [_e, _e + 1] : [_e + 1, _e];
          }
          if (E = me(E - A * J[0], D), I = me(I + A * J[1], D), N(), z(), C <= w[0] && M >= w[1]) return !0;
        }
      });
    }
    Gp(t, x, b, [C, M], S, {
      interval: A,
      intervalCount: v,
      intervalPrecision: D,
      niceExtent: [E, I]
    });
  }
  var XA = [[3, 1], [0, 2]],
    eU = function () {
      function r(e, t, i) {
        this.type = "grid", this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this.axisPointerEnabled = !0, this.dimensions = hu, this._initCartesian(e, t, i), this.model = e;
      }
      return r.prototype.getRect = function () {
        return this._rect;
      }, r.prototype.update = function (e, t) {
        var i = this._axesMap;
        T(this._axesList, function (o) {
          Kp(o, nC);
          var s = o.scale;
          Ze(s) && s.setSortInfo(o.model.get("categorySortInfo"));
        });
        function n(o) {
          for (var s = ne(o), l = [], u = s.length - 1; u >= 0; u--) {
            var f = o[+s[u]];
            f.__alignTo ? l.push(f) : qg(f);
          }
          T(l, function (c) {
            rU(c, c.__alignTo) ? qg(c) : YA(c, c.__alignTo.scale);
          });
        }
        n(i.x), n(i.y);
        var a = {};
        T(i.x, function (o) {
          ZA(i, "y", o, a);
        }), T(i.y, function (o) {
          ZA(i, "x", o, a);
        }), this.resize(this.model, t);
      }, r.prototype.resize = function (e, t, i) {
        var n = bn(e, t),
          a = this._rect = Rt(e.getBoxLayoutParams(), n.refContainer),
          o = this._axesMap,
          s = this._coordsList,
          l = e.get("containLabel");
        if (Oy(o, a), !i) {
          var u = nU(a, s, o, l, t),
            f = void 0;
          if (l) QA ? (QA(this._axesList, a), Oy(o, a)) : f = JA(a.clone(), "axisLabel", null, a, o, u, n);else {
            var c = aU(e, a, n),
              p = c.outerBoundsRect,
              h = c.parsedOuterBoundsContain,
              v = c.outerBoundsClamp;
            p && (f = JA(p, h, v, a, o, u, n));
          }
          $A(a, o, jt.determine, null, f, n), T(this._coordsList, function (d) {
            d.calcAffineTransform();
          });
        }
      }, r.prototype.getAxis = function (e, t) {
        var i = this._axesMap[e];
        if (i != null) return i[t || 0];
      }, r.prototype.getAxes = function () {
        return this._axesList.slice();
      }, r.prototype.getCartesian = function (e, t) {
        if (e != null && t != null) {
          var i = "x" + e + "y" + t;
          return this._coordsMap[i];
        }
        V(e) && (t = e.yAxisIndex, e = e.xAxisIndex);
        for (var n = 0, a = this._coordsList; n < a.length; n++) if (a[n].getAxis("x").index === e || a[n].getAxis("y").index === t) return a[n];
      }, r.prototype.getCartesians = function () {
        return this._coordsList.slice();
      }, r.prototype.convertToPixel = function (e, t, i) {
        var n = this._findConvertTarget(t);
        return n.cartesian ? n.cartesian.dataToPoint(i) : n.axis ? n.axis.toGlobalCoord(n.axis.dataToCoord(i)) : null;
      }, r.prototype.convertFromPixel = function (e, t, i) {
        var n = this._findConvertTarget(t);
        return n.cartesian ? n.cartesian.pointToData(i) : n.axis ? n.axis.coordToData(n.axis.toLocalCoord(i)) : null;
      }, r.prototype._findConvertTarget = function (e) {
        var t = e.seriesModel,
          i = e.xAxisModel || t && t.getReferringComponents("xAxis", Ge).models[0],
          n = e.yAxisModel || t && t.getReferringComponents("yAxis", Ge).models[0],
          a = e.gridModel,
          o = this._coordsList,
          s,
          l;
        if (t) s = t.coordinateSystem, ae(o, s) < 0 && (s = null);else if (i && n) s = this.getCartesian(i.componentIndex, n.componentIndex);else if (i) l = this.getAxis("x", i.componentIndex);else if (n) l = this.getAxis("y", n.componentIndex);else if (a) {
          var u = a.coordinateSystem;
          u === this && (s = this._coordsList[0]);
        }
        return {
          cartesian: s,
          axis: l
        };
      }, r.prototype.containPoint = function (e) {
        var t = this._coordsList[0];
        if (t) return t.containPoint(e);
      }, r.prototype._initCartesian = function (e, t, i) {
        var n = this,
          a = this,
          o = {
            left: !1,
            right: !1,
            top: !1,
            bottom: !1
          },
          s = {
            x: {},
            y: {}
          },
          l = {
            x: 0,
            y: 0
          };
        if (t.eachComponent("xAxis", u("x"), this), t.eachComponent("yAxis", u("y"), this), !l.x || !l.y) {
          this._axesMap = {}, this._axesList = [];
          return;
        }
        this._axesMap = s, T(s.x, function (f, c) {
          T(s.y, function (p, h) {
            var v = "x" + c + "y" + h,
              d = new WA(v);
            d.master = n, d.model = e, n._coordsMap[v] = d, n._coordsList.push(d), d.addAxis(f), d.addAxis(p);
          });
        }), KA(s.x), KA(s.y);
        function u(f) {
          return function (c, p) {
            if (tU(c, e)) {
              var h = c.get("position");
              f === "x" ? h !== "top" && h !== "bottom" && (h = o.bottom ? "top" : "bottom") : h !== "left" && h !== "right" && (h = o.left ? "right" : "left"), o[h] = !0;
              var v = Vp(c),
                d = new $C(f, Fp(c, v, !0), [0, 0], v, h);
              d.onBand = Wp(d.scale, c), d.inverse = c.get("inverse"), c.axis = d, d.model = c, d.grid = a, d.index = p, a._axesList.push(d), s[f][p] = d, l[f]++;
            }
          };
        }
      }, r.prototype.getTooltipAxes = function (e) {
        var t = [],
          i = [];
        return T(this.getCartesians(), function (n) {
          var a = e != null && e !== "auto" ? n.getAxis(e) : n.getBaseAxis(),
            o = n.getOtherAxis(a);
          ae(t, a) < 0 && t.push(a), ae(i, o) < 0 && i.push(o);
        }), {
          baseAxes: t,
          otherAxes: i
        };
      }, r.create = function (e, t) {
        var i = [];
        return e.eachComponent("grid", function (n, a) {
          var o = new r(n, e, t);
          o.name = "grid_" + a, o.resize(n, t, !0), n.coordinateSystem = o, i.push(o), T(o._axesList, function (s) {
            lC(s, r.dimIdxMap);
          });
        }), e.eachSeries(function (n) {
          var a, o;
          Kb({
            targetModel: n,
            coordSysType: Or,
            coordSysProvider: s
          });
          function s() {
            var l = lA(n),
              u = l.xAxisModel,
              f = l.yAxisModel;
            a = u.axis, o = f.axis;
            var c = u.getCoordSysModel(),
              p = c.coordinateSystem;
            return p.getCartesian(u.componentIndex, f.componentIndex);
          }
          a && o && (Xg(a, n, Or), Xg(o, n, Or));
        }, this), i;
      }, r.dimensions = hu, r.dimIdxMap = Kl(hu), r;
    }();
  function tU(r, e) {
    return r.getCoordSysModel() === e;
  }
  function ZA(r, e, t, i) {
    t.getAxesOnZeroOf = function () {
      return a ? [a] : [];
    };
    var n = r[e],
      a,
      o = t.model,
      s = o.get(["axisLine", "onZero"]),
      l = o.get(["axisLine", "onZeroAxisIndex"]);
    if (!s) return;
    if (l != null) qA(s, n[l]) && (a = n[l]);else for (var u in n) if (Oe(n, u) && qA(s, n[u]) && !i[f(n[u])]) {
      a = n[u];
      break;
    }
    a && (i[f(a)] = !0);
    function f(c) {
      return c.dim + "_" + c.index;
    }
  }
  function qA(r, e) {
    if (!e) return !1;
    var t = e.scale,
      i = Vw(t, 0, !1),
      n = e && e.type !== "category" && e.type !== "time" && i !== Bp;
    return n && r === "auto" && Hw(e) && (n = !1), n;
  }
  function KA(r) {
    for (var e = ne(r), t, i = [], n = e.length - 1; n >= 0; n--) {
      var a = r[+e[n]];
      Op(a.scale) && Vg(a.model, a.type, !0) == null && (a.model.get("alignTicks") && a.model.get("interval") == null ? i.push(a) : t = a);
    }
    t || (t = i.pop()), t && T(i, function (o) {
      o.__alignTo = t;
    });
  }
  function rU(r, e) {
    return Pa(r.scale) || Pa(e.scale) || e.scale.getTicks().length < 2;
  }
  function iU(r, e) {
    var t = r.getExtent(),
      i = t[0] + t[1];
    r.toGlobalCoord = r.dim === "x" ? function (n) {
      return n + e;
    } : function (n) {
      return i - n + e;
    }, r.toLocalCoord = r.dim === "x" ? function (n) {
      return n - e;
    } : function (n) {
      return i - n + e;
    };
  }
  function Oy(r, e) {
    T(r.x, function (t) {
      return jA(t, e.x, e.width);
    }), T(r.y, function (t) {
      return jA(t, e.y, e.height);
    });
  }
  function jA(r, e, t) {
    var i = [0, t],
      n = r.inverse ? 1 : 0;
    r.setExtent(i[n], i[1 - n]), iU(r, e);
  }
  var QA;
  function JA(r, e, t, i, n, a, o) {
    $A(i, n, jt.estimate, e, !1, o);
    var s = [0, 0, 0, 0];
    u(0), u(1), f(i, 0, NaN), f(i, 1, NaN);
    var l = zs(s, function (p) {
      return p > 0;
    }) == null;
    return Go(i, s, !0, !0, t), Oy(n, i), l;
    function u(p) {
      T(n[Ni[p]], function (h) {
        if (ja(h.model)) {
          var v = a.ensureRecord(h.model),
            d = v.labelInfoList;
          if (d) for (var g = 0; g < d.length; g++) {
            var m = d[g],
              y = h.scale.normalize(Xi(h.scale, Rn(m.label).labelInfo.tick));
            y = p === 1 ? 1 - y : y, f(m.rect, p, y), f(m.rect, 1 - p, NaN);
          }
          var _ = v.nameLayout;
          if (_) {
            var y = En(v.nameLocation) ? .5 : NaN;
            f(_.rect, p, y), f(_.rect, 1 - p, NaN);
          }
        }
      });
    }
    function f(p, h, v) {
      var d = r[Ni[h]] - p[Ni[h]],
        g = p[Aa[h]] + p[Ni[h]] - (r[Aa[h]] + r[Ni[h]]);
      d = c(d, 1 - v), g = c(g, v);
      var m = XA[h][0],
        y = XA[h][1];
      s[m] = he(s[m], d), s[y] = he(s[y], g);
    }
    function c(p, h) {
      return p > 0 && !er(h) && h > 1e-4 && (p /= h), p;
    }
  }
  function nU(r, e, t, i, n) {
    var a = new xy(oU);
    return T(t, function (o) {
      return T(o, function (s) {
        if (ja(s.model)) {
          var l = !i;
          s.axisBuilder = uA(r, e, s.model, n, a, l);
        }
      });
    }), a;
  }
  function $A(r, e, t, i, n, a) {
    var o = t === jt.determine;
    T(e, function (u) {
      return T(u, function (f) {
        ja(f.model) && (fA(f.axisBuilder, r, f.model), f.axisBuilder.build(o ? {
          axisTickLabelDetermine: !0
        } : {
          axisTickLabelEstimate: !0
        }, {
          noPxChange: n
        }));
      });
    });
    var s = {
      x: 0,
      y: 0
    };
    l(0), l(1);
    function l(u) {
      s[Ni[1 - u]] = r[Aa[u]] <= a.refContainer[Aa[u]] * .5 ? 0 : 1 - u === 1 ? 2 : 1;
    }
    T(e, function (u, f) {
      return T(u, function (c) {
        ja(c.model) && ((i === "all" || o) && c.axisBuilder.build({
          axisName: !0
        }, {
          nameMarginLevel: s[f]
        }), o && c.axisBuilder.build({
          axisLine: !0
        }));
      });
    });
  }
  function aU(r, e, t) {
    var i,
      n = r.get("outerBoundsMode", !0);
    n === "same" ? i = e.clone() : (n == null || n === "auto") && (i = Rt(r.get("outerBounds", !0) || wy, t.refContainer));
    var a = r.get("outerBoundsContain", !0),
      o;
    a == null || a === "auto" || ae(["all", "axisLabel"], a) < 0 ? o = "all" : o = a;
    var s = [Mf(G(r.get("outerBoundsClampWidth", !0), pu[0]), e.width), Mf(G(r.get("outerBoundsClampHeight", !0), pu[1]), e.height)];
    return {
      outerBoundsRect: i,
      parsedOuterBoundsContain: o,
      outerBoundsClamp: s
    };
  }
  var oU = function (r, e, t, i, n, a) {
      var o = t.axis.dim === "x" ? "y" : "x";
      Sy(r, e, t, i, n, a), En(r.nameLocation) || T(e.recordMap[o], function (s) {
        s && s.labelInfoList && s.dirVec && by(s.labelInfoList, s.dirVec, i, n);
      });
    },
    eM = eU;
  function tM(r, e) {
    var t = {
      axesInfo: {},
      seriesInvolved: !1,
      coordSysAxesInfo: {},
      coordSysMap: {}
    };
    return sU(t, r, e), t.seriesInvolved && uU(t, r), t;
  }
  function sU(r, e, t) {
    var i = e.getComponent("tooltip"),
      n = e.getComponent("axisPointer"),
      a = n.get("link", !0) || [],
      o = [];
    T(t.getCoordinateSystems(), function (s) {
      if (!s.axisPointerEnabled) return;
      var l = ws(s.model),
        u = r.coordSysAxesInfo[l] = {};
      r.coordSysMap[l] = s;
      var f = s.model,
        c = f.getModel("tooltip", i);
      if (T(s.getAxes(), Te(d, !1, null)), s.getTooltipAxes && i && c.get("show")) {
        var p = c.get("trigger") === "axis",
          h = c.get(["axisPointer", "type"]) === "cross",
          v = s.getTooltipAxes(c.get(["axisPointer", "axis"]));
        (p || h) && T(v.baseAxes, Te(d, h ? "cross" : !0, p)), h && T(v.otherAxes, Te(d, "cross", !1));
      }
      function d(g, m, y) {
        var _ = y.model.getModel("axisPointer", n),
          x = _.get("show");
        if (!(!x || x === "auto" && !g && !Py(_))) {
          m == null && (m = _.get("triggerTooltip")), _ = g ? lU(y, c, n, e, g, m) : _;
          var S = _.get("snap"),
            b = _.get("triggerEmphasis"),
            w = ws(y.model),
            C = m || S || y.type === "category",
            M = r.axesInfo[w] = {
              key: w,
              axis: y,
              coordSys: s,
              axisPointerModel: _,
              triggerTooltip: m,
              triggerEmphasis: b,
              involveSeries: C,
              snap: S,
              useHandle: Py(_),
              seriesModels: [],
              linkGroup: null
            };
          u[w] = M, r.seriesInvolved = r.seriesInvolved || C;
          var A = fU(a, y);
          if (A != null) {
            var D = o[A] || (o[A] = {
              axesInfo: {}
            });
            D.axesInfo[w] = M, D.mapper = a[A].mapper, M.linkGroup = D;
          }
        }
      }
    });
  }
  function lU(r, e, t, i, n, a) {
    var o = e.getModel("axisPointer"),
      s = ["type", "snap", "lineStyle", "shadowStyle", "label", "animation", "animationDurationUpdate", "animationEasingUpdate", "z"],
      l = {};
    T(s, function (p) {
      l[p] = Z(o.get(p));
    }), l.snap = r.type !== "category" && !!a, o.get("type") === "cross" && (l.type = "line");
    var u = l.label || (l.label = {});
    if (u.show == null && (u.show = !1), n === "cross") {
      var f = o.get(["label", "show"]);
      if (u.show = f ?? !0, !a) {
        var c = l.lineStyle = o.get("crossStyle");
        c && ie(u, c.textStyle);
      }
    }
    return r.model.getModel("axisPointer", new Ce(l, t, i));
  }
  function uU(r, e) {
    e.eachSeries(function (t) {
      var i = t.coordinateSystem,
        n = t.get(["tooltip", "trigger"], !0),
        a = t.get(["tooltip", "show"], !0);
      !i || !i.model || n === "none" || n === !1 || n === "item" || a === !1 || t.get(["axisPointer", "show"], !0) === !1 || T(r.coordSysAxesInfo[ws(i.model)], function (o) {
        var s = o.axis;
        i.getAxis(s.dim) === s && (o.seriesModels.push(t), o.seriesDataCount == null && (o.seriesDataCount = 0), o.seriesDataCount += t.getData().count());
      });
    });
  }
  function fU(r, e) {
    for (var t = e.model, i = e.dim, n = 0; n < r.length; n++) {
      var a = r[n] || {};
      if (Ly(a[i + "AxisId"], t.id) || Ly(a[i + "AxisIndex"], t.componentIndex) || Ly(a[i + "AxisName"], t.name)) return n;
    }
  }
  function Ly(r, e) {
    return r === "all" || P(r) && ae(r, e) >= 0 || r === e;
  }
  function rM(r) {
    var e = vh(r);
    if (e) {
      var t = e.axisPointerModel,
        i = e.axis.scale,
        n = t.option,
        a = t.get("status"),
        o = t.get("value");
      o != null && (o = i.parse(o));
      var s = Py(t);
      a == null && (n.status = s ? "show" : "hide");
      var l = i.getExtent();
      (o == null || o > l[1]) && (o = l[1]), o < l[0] && (o = l[0]), n.value = o, s && (n.status = e.axis.scale.isBlank() ? "hide" : "show");
    }
  }
  function vh(r) {
    var e = (r.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
    return e && e.axesInfo[ws(r)];
  }
  function iM(r) {
    var e = vh(r);
    return e && e.axisPointerModel;
  }
  function Py(r) {
    return !!r.get(["handle", "show"]);
  }
  function ws(r) {
    return r.type + "||" + r.id;
  }
  var nM = {},
    cU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.render = function (t, i, n, a) {
        this.axisPointerClass && rM(t), r.prototype.render.apply(this, arguments), this._doUpdateAxisPointerClass(t, n, !0);
      }, e.prototype.updateAxisPointer = function (t, i, n, a) {
        this._doUpdateAxisPointerClass(t, n, !1);
      }, e.prototype.remove = function (t, i) {
        var n = this._axisPointer;
        n && n.remove(i);
      }, e.prototype.dispose = function (t, i) {
        this._disposeAxisPointer(i), r.prototype.dispose.apply(this, arguments);
      }, e.prototype._doUpdateAxisPointerClass = function (t, i, n) {
        var a = e.getAxisPointerClass(this.axisPointerClass);
        if (a) {
          var o = iM(t);
          o ? (this._axisPointer || (this._axisPointer = new a())).render(t, o, i, n) : this._disposeAxisPointer(i);
        }
      }, e.prototype._disposeAxisPointer = function (t) {
        this._axisPointer && this._axisPointer.dispose(t), this._axisPointer = null;
      }, e.registerAxisPointerClass = function (t, i) {
        nM[t] = i;
      }, e.getAxisPointerClass = function (t) {
        return t && nM[t];
      }, e.type = "axis", e;
    }(Ve),
    dh = cU;
  var Ny = te();
  function aM(r, e, t, i) {
    var n = t.axis;
    if (!n.scale.isBlank()) {
      var a = t.getModel("splitArea"),
        o = a.getModel("areaStyle"),
        s = o.get("color"),
        l = i.coordinateSystem.getRect(),
        u = n.getTicksCoords({
          tickModel: a,
          breakTicks: "none",
          pruneByBreak: "preserve_extent_bound"
        });
      if (u.length) {
        var f = s.length,
          c = Ny(r).splitAreaColors,
          p = H(),
          h = 0;
        if (c) for (var v = 0; v < u.length; v++) {
          var d = c.get(u[v].tickValue);
          if (d != null) {
            h = (d + (f - 1) * v) % f;
            break;
          }
        }
        var g = n.toGlobalCoord(u[0].coord),
          m = o.getAreaStyle();
        s = P(s) ? s : [s];
        for (var v = 1; v < u.length; v++) {
          var y = n.toGlobalCoord(u[v].coord),
            _ = void 0,
            x = void 0,
            S = void 0,
            b = void 0;
          n.isHorizontal() ? (_ = g, x = l.y, S = y - _, b = l.height, g = _ + S) : (_ = l.x, x = g, S = l.width, b = y - x, g = x + b);
          var w = u[v - 1].tickValue;
          w != null && p.set(w, h), e.add(new fe({
            anid: w != null ? "area_" + w : null,
            shape: {
              x: _,
              y: x,
              width: S,
              height: b
            },
            style: ie({
              fill: s[h]
            }, m),
            autoBatch: !0,
            silent: !0
          })), h = (h + 1) % f;
        }
        Ny(r).splitAreaColors = p;
      }
    }
  }
  function oM(r) {
    Ny(r).splitAreaColors = null;
  }
  var pU = ["splitArea", "splitLine", "minorSplitLine", "breakArea"],
    sM = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.axisPointerClass = "CartesianAxisPointer", t;
      }
      return e.prototype.render = function (t, i, n, a) {
        this.group.removeAll();
        var o = this._axisGroup;
        if (this._axisGroup = new ge(), this.group.add(this._axisGroup), !!ja(t)) {
          this._axisGroup.add(t.axis.axisBuilder.group), T(pU, function (l) {
            t.get([l, "show"]) && hU[l](this, this._axisGroup, t, t.getCoordSysModel(), n);
          }, this);
          var s = a && a.type === "changeAxisOrder" && a.isInitSort;
          s || sm(o, this._axisGroup, t), r.prototype.render.call(this, t, i, n, a);
        }
      }, e.prototype.remove = function () {
        oM(this);
      }, e.type = "cartesianAxis", e;
    }(dh),
    hU = {
      splitLine: function (r, e, t, i, n) {
        var a = t.axis;
        if (!a.scale.isBlank()) {
          var o = t.getModel("splitLine"),
            s = o.getModel("lineStyle"),
            l = s.get("color"),
            u = o.get("showMinLine") !== !1,
            f = o.get("showMaxLine") !== !1;
          l = P(l) ? l : [l];
          for (var c = i.coordinateSystem.getRect(), p = a.isHorizontal(), h = 0, v = a.getTicksCoords({
              tickModel: o,
              breakTicks: "none",
              pruneByBreak: "preserve_extent_bound"
            }), d = [], g = [], m = s.getLineStyle(), y = 0; y < v.length; y++) {
            var _ = a.toGlobalCoord(v[y].coord);
            if (!(y === 0 && !u || y === v.length - 1 && !f)) {
              var x = v[y].tickValue;
              p ? (d[0] = _, d[1] = c.y, g[0] = _, g[1] = c.y + c.height) : (d[0] = c.x, d[1] = _, g[0] = c.x + c.width, g[1] = _);
              var S = h++ % l.length,
                b = new sr({
                  anid: x != null ? "line_" + x : null,
                  autoBatch: !0,
                  shape: {
                    x1: d[0],
                    y1: d[1],
                    x2: g[0],
                    y2: g[1]
                  },
                  style: ie({
                    stroke: l[S]
                  }, m),
                  silent: !0
                });
              Da(b.shape, m.lineWidth), e.add(b);
            }
          }
        }
      },
      minorSplitLine: function (r, e, t, i, n) {
        var a = t.axis,
          o = t.getModel("minorSplitLine"),
          s = o.getModel("lineStyle"),
          l = i.coordinateSystem.getRect(),
          u = a.isHorizontal(),
          f = a.getMinorTicksCoords();
        if (f.length) for (var c = [], p = [], h = s.getLineStyle(), v = 0; v < f.length; v++) for (var d = 0; d < f[v].length; d++) {
          var g = a.toGlobalCoord(f[v][d].coord);
          u ? (c[0] = g, c[1] = l.y, p[0] = g, p[1] = l.y + l.height) : (c[0] = l.x, c[1] = g, p[0] = l.x + l.width, p[1] = g);
          var m = new sr({
            anid: "minor_line_" + f[v][d].tickValue,
            autoBatch: !0,
            shape: {
              x1: c[0],
              y1: c[1],
              x2: p[0],
              y2: p[1]
            },
            style: h,
            silent: !0
          });
          Da(m.shape, h.lineWidth), e.add(m);
        }
      },
      splitArea: function (r, e, t, i, n) {
        aM(r, e, t, i);
      },
      breakArea: function (r, e, t, i, n) {
        var a = Ja(),
          o = t.axis.scale;
        a && o.type !== "ordinal" && a.rectCoordBuildBreakAxis(e, r, t, i.coordinateSystem.getRect(), n);
      }
    },
    ky = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.type = "xAxis", e;
    }(sM);
  var lM = function (r) {
    L(e, r);
    function e() {
      var t = r !== null && r.apply(this, arguments) || this;
      return t.type = ky.type, t;
    }
    return e.type = "yAxis", e;
  }(sM);
  var vU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = "grid", t;
      }
      return e.prototype.render = function (t, i) {
        this.group.removeAll(), t.get("show") && this.group.add(new fe({
          shape: t.coordinateSystem.getRect(),
          style: ie({
            fill: t.get("backgroundColor")
          }, t.getItemStyle()),
          silent: !0,
          z2: -1
        }));
      }, e.type = "grid", e;
    }(Ve),
    uM = {
      offset: 0
    };
  function fM(r) {
    r.registerComponentView(vU), r.registerComponentModel(mA), r.registerCoordinateSystem("cartesian2d", eM), hh(r, "x", ph, uM), hh(r, "y", ph, uM), r.registerComponentView(ky), r.registerComponentView(lM), r.registerPreprocessor(function (e) {
      e.xAxis && e.yAxis && !e.grid && (e.grid = {});
    });
  }
  var dU = te();
  function zy(r, e) {
    return !!dU(r)[e];
  }
  hi({
    type: "takeGlobalCursor",
    event: "globalCursorTaken",
    update: "update"
  }, De);
  var gU = {
    axisPointer: 1,
    tooltip: 1,
    brush: 1
  };
  function cM(r, e, t) {
    var i = e.getComponentByElement(r.topTarget);
    if (!i || i === t || gU.hasOwnProperty(i.mainType)) return !1;
    var n = i.coordinateSystem;
    if (!n || n.model === t) return !1;
    var a = _n(i),
      o = _n(t);
    return !((a.zlevel - o.zlevel || a.z - o.z) <= 0);
  }
  var yU = function (r) {
    L(e, r);
    function e(t) {
      var i = r.call(this) || this;
      i._zr = t;
      var n = W(i._mousedownHandler, i),
        a = W(i._mousemoveHandler, i),
        o = W(i._mouseupHandler, i),
        s = W(i._mousewheelHandler, i),
        l = W(i._pinchHandler, i);
      return i.enable = function (u, f) {
        var c = f.zInfo,
          p = _n(c.component),
          h = p.z,
          v = p.zlevel,
          d = {
            component: c.component,
            z: h,
            zlevel: v,
            z2: G(c.z2, -1 / 0)
          },
          g = R({}, f.triggerInfo);
        this._opt = ie(R({}, f), {
          zoomOnMouseWheel: !0,
          moveOnMouseMove: !0,
          moveOnMouseWheel: !1,
          preventDefaultMouseMove: !0,
          zInfoParsed: d,
          triggerInfo: g,
          cursorGrab: "grab",
          cursorGrabbing: "grabbing"
        }), u == null && (u = !0), (!this._enabled || this._controlType !== u) && (this.disable(), this._enabled = !0, (u === !0 || u === "move" || u === "pan") && (du(t, "mousedown", n, d), du(t, "mousemove", a, d), du(t, "mouseup", o, d)), (u === !0 || u === "scale" || u === "zoom") && (du(t, "mousewheel", s, d), du(t, "pinch", l, d)));
      }, i.disable = function () {
        this._enabled && (this._enabled = !1, mu(t, "mousedown", n), mu(t, "mousemove", a), mu(t, "mouseup", o), mu(t, "mousewheel", s), mu(t, "pinch", l));
      }, i;
    }
    return e.prototype.isDragging = function () {
      return this._dragging;
    }, e.prototype.isPinching = function () {
      return this._pinching;
    }, e.prototype._checkPointer = function (t, i, n) {
      var a = this._opt,
        o = a.zInfoParsed;
      if (cM(t, a.api, o.component)) return !1;
      var s = a.triggerInfo,
        l = s.roamTrigger,
        u = !1;
      return l === "global" && (u = !0), u || (u = s.isInSelf(t, i, n)), u && s.isInClip && !s.isInClip(t, i, n) && (u = !1), u;
    }, e.prototype._decideCursorStyle = function (t, i, n, a) {
      var o = t.target;
      if (!o && this._checkPointer(t, i, n)) return this._opt.cursorGrab;
      if (a) return o && o.cursor || "default";
    }, e.prototype.dispose = function () {
      this.disable();
    }, e.prototype._mousedownHandler = function (t) {
      if (!(ov(t) || vu(t))) {
        for (var i = t.target; i;) {
          if (i.draggable) return;
          i = i.__hostTarget || i.parent;
        }
        var n = t.offsetX,
          a = t.offsetY;
        this._checkPointer(t, n, a) && (this._x = n, this._y = a, this._dragging = !0);
      }
    }, e.prototype._mousemoveHandler = function (t) {
      var i = this._zr;
      if (!(t.gestureEvent === "pinch" || zy(i, "globalPan") || vu(t))) {
        var n = t.offsetX,
          a = t.offsetY;
        if (!this._dragging || !mh("moveOnMouseMove", t, this._opt)) {
          var o = this._decideCursorStyle(t, n, a, !1);
          o && i.setCursorStyle(o);
          return;
        }
        i.setCursorStyle(this._opt.cursorGrabbing);
        var s = this._x,
          l = this._y,
          u = n - s,
          f = a - l;
        this._x = n, this._y = a, this._opt.preventDefaultMouseMove && Vt(t.event), t.__ecRoamConsumed = !0, pM(this, "pan", "moveOnMouseMove", t, {
          dx: u,
          dy: f,
          oldX: s,
          oldY: l,
          newX: n,
          newY: a,
          isAvailableBehavior: null
        });
      }
    }, e.prototype._mouseupHandler = function (t) {
      if (!vu(t)) {
        var i = this._zr;
        if (!ov(t)) {
          this._dragging = !1;
          var n = this._decideCursorStyle(t, t.offsetX, t.offsetY, !0);
          n && i.setCursorStyle(n);
        }
      }
    }, e.prototype._mousewheelHandler = function (t) {
      if (!vu(t)) {
        var i = mh("zoomOnMouseWheel", t, this._opt),
          n = mh("moveOnMouseWheel", t, this._opt),
          a = t.wheelDelta,
          o = Math.abs(a),
          s = t.offsetX,
          l = t.offsetY;
        if (!(a === 0 || !i && !n)) {
          if (i) {
            var u = o > 3 ? 1.4 : o > 1 ? 1.2 : 1.1,
              f = a > 0 ? u : 1 / u;
            this._checkTriggerMoveZoom(this, "zoom", "zoomOnMouseWheel", t, {
              scale: f,
              originX: s,
              originY: l,
              isAvailableBehavior: null
            });
          }
          if (n) {
            var c = Math.abs(a),
              p = (a > 0 ? 1 : -1) * (c > 3 ? .4 : c > 1 ? .15 : .05);
            this._checkTriggerMoveZoom(this, "scrollMove", "moveOnMouseWheel", t, {
              scrollDelta: p,
              originX: s,
              originY: l,
              isAvailableBehavior: null
            });
          }
        }
      }
    }, e.prototype._pinchHandler = function (t) {
      if (!(zy(this._zr, "globalPan") || vu(t))) {
        var i = t.pinchScale > 1 ? 1.1 : 1 / 1.1;
        this._checkTriggerMoveZoom(this, "zoom", null, t, {
          scale: i,
          originX: t.pinchX,
          originY: t.pinchY,
          isAvailableBehavior: null
        });
      }
    }, e.prototype._checkTriggerMoveZoom = function (t, i, n, a, o) {
      t._checkPointer(a, o.originX, o.originY) && (Vt(a.event), a.__ecRoamConsumed = !0, pM(t, i, n, a, o));
    }, e;
  }(_t);
  function vu(r) {
    return r.__ecRoamConsumed;
  }
  var _U = te();
  function gh(r) {
    var e = _U(r);
    return e.roam = e.roam || {}, e.uniform = e.uniform || {}, e;
  }
  function du(r, e, t, i) {
    for (var n = gh(r), a = n.roam, o = a[e] = a[e] || [], s = 0; s < o.length; s++) {
      var l = o[s].zInfoParsed;
      if ((l.zlevel - i.zlevel || l.z - i.z || l.z2 - i.z2) <= 0) break;
    }
    o.splice(s, 0, {
      listener: t,
      zInfoParsed: i
    }), xU(r, e);
  }
  function mu(r, e, t) {
    for (var i = gh(r), n = i.roam[e] || [], a = 0; a < n.length; a++) if (n[a].listener === t) {
      n.splice(a, 1), n.length || SU(r, e);
      return;
    }
  }
  function xU(r, e) {
    var t = gh(r);
    t.uniform[e] || r.on(e, t.uniform[e] = function (i) {
      var n = t.roam[e];
      if (n) for (var a = 0; a < n.length; a++) n[a].listener(i);
    });
  }
  function SU(r, e) {
    var t = gh(r),
      i = t.uniform;
    i[e] && (r.off(e, i[e]), i[e] = null);
  }
  function pM(r, e, t, i, n) {
    n.isAvailableBehavior = W(mh, null, t, i), r.trigger(e, n);
  }
  function mh(r, e, t) {
    var i = t[r];
    return !r || i && (!U(i) || e.event[i + "Key"]);
  }
  var hM = yU;
  var _u = T,
    bU = V,
    xh = -1,
    Fy = function () {
      function r(e) {
        var t = e.mappingMethod,
          i = e.type,
          n = this.option = Z(e);
        this.type = i, this.mappingMethod = t, this._normalizeData = CU[t];
        var a = r.visualHandlers[i];
        this.applyVisual = a.applyVisual, this.getColorMapper = a.getColorMapper, this._normalizedToVisual = a._normalizedToVisual[t], t === "piecewise" ? (Uy(n), TU(n)) : t === "category" ? n.categories ? wU(n) : Uy(n, !0) : (Le(t !== "linear" || n.dataExtent), Uy(n));
      }
      return r.prototype.mapValueToVisual = function (e) {
        var t = this._normalizeData(e);
        return this._normalizedToVisual(t, e);
      }, r.prototype.getNormalizer = function () {
        return W(this._normalizeData, this);
      }, r.listVisualTypes = function () {
        return ne(r.visualHandlers);
      }, r.isValidType = function (e) {
        return r.visualHandlers.hasOwnProperty(e);
      }, r.eachVisual = function (e, t, i) {
        V(e) ? T(e, t, i) : t.call(i, e);
      }, r.mapVisual = function (e, t, i) {
        var n,
          a = P(e) ? [] : V(e) ? {} : (n = !0, null);
        return r.eachVisual(e, function (o, s) {
          var l = t.call(i, o, s);
          n ? a = l : a[s] = l;
        }), a;
      }, r.retrieveVisuals = function (e) {
        var t = {},
          i;
        return e && _u(r.visualHandlers, function (n, a) {
          e.hasOwnProperty(a) && (t[a] = e[a], i = !0);
        }), i ? t : null;
      }, r.prepareVisualTypes = function (e) {
        if (P(e)) e = e.slice();else if (bU(e)) {
          var t = [];
          _u(e, function (i, n) {
            t.push(n);
          }), e = t;
        } else return [];
        return e.sort(function (i, n) {
          return n === "color" && i !== "color" && i.indexOf("color") === 0 ? 1 : -1;
        }), e;
      }, r.dependsOn = function (e, t) {
        return t === "color" ? !!(e && e.indexOf(t) === 0) : e === t;
      }, r.findPieceIndex = function (e, t, i) {
        for (var n, a = 1 / 0, o = 0, s = t.length; o < s; o++) {
          var l = t[o].value;
          if (l != null) {
            if (l === e || U(l) && l === e + "") return o;
            i && p(l, o);
          }
        }
        for (var o = 0, s = t.length; o < s; o++) {
          var u = t[o],
            f = u.interval,
            c = u.close;
          if (f) {
            if (f[0] === -1 / 0) {
              if (_h(c[1], e, f[1])) return o;
            } else if (f[1] === 1 / 0) {
              if (_h(c[0], f[0], e)) return o;
            } else if (_h(c[0], f[0], e) && _h(c[1], e, f[1])) return o;
            i && p(f[0], o), i && p(f[1], o);
          }
        }
        if (i) return e === 1 / 0 ? t.length - 1 : e === -1 / 0 ? 0 : n;
        function p(h, v) {
          var d = Math.abs(h - e);
          d < a && (a = d, n = v);
        }
      }, r.visualHandlers = {
        color: {
          applyVisual: gu("color"),
          getColorMapper: function () {
            var e = this.option;
            return W(e.mappingMethod === "category" ? function (t, i) {
              return !i && (t = this._normalizeData(t)), yu.call(this, t);
            } : function (t, i, n) {
              var a = !!n;
              return !i && (t = this._normalizeData(t)), n = yo(t, e.parsedVisual, n), a ? n : Ft(n, "rgba");
            }, this);
          },
          _normalizedToVisual: {
            linear: function (e) {
              return Ft(yo(e, this.option.parsedVisual), "rgba");
            },
            category: yu,
            piecewise: function (e, t) {
              var i = Vy.call(this, t);
              return i == null && (i = Ft(yo(e, this.option.parsedVisual), "rgba")), i;
            },
            fixed: to
          }
        },
        colorHue: yh(function (e, t) {
          return Jr(e, t);
        }),
        colorSaturation: yh(function (e, t) {
          return Jr(e, null, t);
        }),
        colorLightness: yh(function (e, t) {
          return Jr(e, null, null, t);
        }),
        colorAlpha: yh(function (e, t) {
          return Av(e, t);
        }),
        decal: {
          applyVisual: gu("decal"),
          _normalizedToVisual: {
            linear: null,
            category: yu,
            piecewise: null,
            fixed: null
          }
        },
        opacity: {
          applyVisual: gu("opacity"),
          _normalizedToVisual: By([0, 1])
        },
        liftZ: {
          applyVisual: gu("liftZ"),
          _normalizedToVisual: {
            linear: to,
            category: to,
            piecewise: to,
            fixed: to
          }
        },
        symbol: {
          applyVisual: function (e, t, i) {
            var n = this.mapValueToVisual(e);
            i("symbol", n);
          },
          _normalizedToVisual: {
            linear: vM,
            category: yu,
            piecewise: function (e, t) {
              var i = Vy.call(this, t);
              return i == null && (i = vM.call(this, e)), i;
            },
            fixed: to
          }
        },
        symbolSize: {
          applyVisual: gu("symbolSize"),
          _normalizedToVisual: By([0, 1])
        }
      }, r;
    }();
  function TU(r) {
    var e = r.pieceList;
    r.hasSpecialVisual = !1, T(e, function (t, i) {
      t.originIndex = i, t.visual != null && (r.hasSpecialVisual = !0);
    });
  }
  function wU(r) {
    var e = r.categories,
      t = r.categoryMap = {},
      i = r.visual;
    if (_u(e, function (o, s) {
      t[o] = s;
    }), !P(i)) {
      var n = [];
      V(i) ? _u(i, function (o, s) {
        var l = t[s];
        n[l ?? xh] = o;
      }) : n[xh] = i, i = dM(r, n);
    }
    for (var a = e.length - 1; a >= 0; a--) i[a] == null && (delete t[e[a]], e.pop());
  }
  function Uy(r, e) {
    var t = r.visual,
      i = [];
    V(t) ? _u(t, function (a) {
      i.push(a);
    }) : t != null && i.push(t);
    var n = {
      color: 1,
      symbol: 1
    };
    !e && i.length === 1 && !n.hasOwnProperty(r.type) && (i[1] = i[0]), dM(r, i);
  }
  function yh(r) {
    return {
      applyVisual: function (e, t, i) {
        var n = this.mapValueToVisual(e);
        i("color", r(t("color"), n));
      },
      _normalizedToVisual: By([0, 1])
    };
  }
  function vM(r) {
    var e = this.option.visual;
    return e[Math.round(be(r, [0, 1], [0, e.length - 1], !0))] || {};
  }
  function gu(r) {
    return function (e, t, i) {
      i(r, this.mapValueToVisual(e));
    };
  }
  function yu(r) {
    var e = this.option.visual;
    return e[this.option.loop && r !== xh ? r % e.length : r];
  }
  function to() {
    return this.option.visual[0];
  }
  function By(r) {
    return {
      linear: function (e) {
        return be(e, r, this.option.visual, !0);
      },
      category: yu,
      piecewise: function (e, t) {
        var i = Vy.call(this, t);
        return i == null && (i = be(e, r, this.option.visual, !0)), i;
      },
      fixed: to
    };
  }
  function Vy(r) {
    var e = this.option,
      t = e.pieceList;
    if (e.hasSpecialVisual) {
      var i = Fy.findPieceIndex(r, t),
        n = t[i];
      if (n && n.visual) return n.visual[this.type];
    }
  }
  function dM(r, e) {
    return r.visual = e, r.type === "color" && (r.parsedVisual = k(e, function (t) {
      var i = rt(t);
      return i || [0, 0, 0, 1];
    })), e;
  }
  var CU = {
    linear: function (r) {
      return be(r, this.option.dataExtent, [0, 1], !0);
    },
    piecewise: function (r) {
      var e = this.option.pieceList,
        t = Fy.findPieceIndex(r, e, !0);
      if (t != null) return be(t, [0, e.length - 1], [0, 1], !0);
    },
    category: function (r) {
      var e = this.option.categories ? this.option.categoryMap[r] : r;
      return e ?? xh;
    },
    fixed: De
  };
  function _h(r, e, t) {
    return r ? e <= t : e < t;
  }
  var pt = Fy;
  function Kr(r, e, t, i, n, a) {
    r = r || 0;
    var o = Ai(t[1], -t[0]);
    if (n != null && (n = Cs(n, [0, o])), a != null && (a = Math.max(a, n ?? 0)), i === "all") {
      var s = Math.abs(Ai(e[1], -e[0]));
      s = Cs(s, [0, o]), n = a = Cs(s, [n, a]), i = 0;
    }
    e[0] = Cs(e[0], t), e[1] = Cs(e[1], t);
    var l = Hy(e, i);
    e[i] += r;
    var u = n || 0,
      f = t.slice();
    l.sign < 0 ? f[0] = Ai(f[0], u) : f[1] = Ai(f[1], -u), e[i] = Cs(e[i], f);
    var c;
    return c = Hy(e, i), n != null && (c.sign !== l.sign || c.span < n) && (e[1 - i] = Ai(e[i], l.sign * n)), c = Hy(e, i), a != null && c.span > a && (e[1 - i] = Ai(e[i], c.sign * a)), e;
  }
  function Hy(r, e) {
    var t = r[e] - r[1 - e];
    return {
      span: Math.abs(t),
      sign: t > 0 ? -1 : t < 0 ? 1 : e ? -1 : 1
    };
  }
  function Cs(r, e) {
    return Math.min(e[1] != null ? e[1] : 1 / 0, Math.max(e[0] != null ? e[0] : -1 / 0, r));
  }
  var AU = 256,
    MU = function () {
      function r() {
        this.blurSize = 30, this.pointSize = 20, this.maxOpacity = 1, this.minOpacity = 0, this._gradientPixels = {
          inRange: null,
          outOfRange: null
        };
        var e = He.createCanvas();
        this.canvas = e;
      }
      return r.prototype.update = function (e, t, i, n, a, o) {
        var s = this._getBrush(),
          l = this._getGradient(a, "inRange"),
          u = this._getGradient(a, "outOfRange"),
          f = this.pointSize + this.blurSize,
          c = this.canvas,
          p = c.getContext("2d"),
          h = e.length;
        c.width = t, c.height = i;
        for (var v = 0; v < h; ++v) {
          var d = e[v],
            g = d[0],
            m = d[1],
            y = d[2],
            _ = n(y);
          p.globalAlpha = _, p.drawImage(s, g - f, m - f);
        }
        if (!c.width || !c.height) return c;
        for (var x = p.getImageData(0, 0, c.width, c.height), S = x.data, b = 0, w = S.length, C = this.minOpacity, M = this.maxOpacity, A = M - C; b < w;) {
          var _ = S[b + 3] / 256,
            D = Math.floor(_ * (AU - 1)) * 4;
          if (_ > 0) {
            var I = o(_) ? l : u;
            _ > 0 && (_ = _ * A + C), S[b++] = I[D], S[b++] = I[D + 1], S[b++] = I[D + 2], S[b++] = I[D + 3] * _ * 256;
          } else b += 4;
        }
        return p.putImageData(x, 0, 0), c;
      }, r.prototype._getBrush = function () {
        var e = this._brushCanvas || (this._brushCanvas = He.createCanvas()),
          t = this.pointSize + this.blurSize,
          i = t * 2;
        e.width = i, e.height = i;
        var n = e.getContext("2d");
        return n.clearRect(0, 0, i, i), n.shadowOffsetX = i, n.shadowBlur = this.blurSize, n.shadowColor = F.color.neutral99, n.beginPath(), n.arc(-t, t, this.pointSize, 0, Math.PI * 2, !0), n.closePath(), n.fill(), e;
      }, r.prototype._getGradient = function (e, t) {
        for (var i = this._gradientPixels, n = i[t] || (i[t] = new Uint8ClampedArray(256 * 4)), a = [0, 0, 0, 0], o = 0, s = 0; s < 256; s++) e[t](s / 255, !0, a), n[o++] = a[0], n[o++] = a[1], n[o++] = a[2], n[o++] = a[3];
        return n;
      }, r;
    }(),
    mM = MU;
  function DU(r, e, t) {
    var i = r[1] - r[0];
    e = k(e, function (o) {
      return {
        interval: [(o.interval[0] - r[0]) / i, (o.interval[1] - r[0]) / i]
      };
    });
    var n = e.length,
      a = 0;
    return function (o) {
      var s;
      for (s = a; s < n; s++) {
        var l = e[s].interval;
        if (l[0] <= o && o <= l[1]) {
          a = s;
          break;
        }
      }
      if (s === n) for (s = a - 1; s >= 0; s--) {
        var l = e[s].interval;
        if (l[0] <= o && o <= l[1]) {
          a = s;
          break;
        }
      }
      return s >= 0 && s < n && t[s];
    };
  }
  function EU(r, e) {
    var t = r[1] - r[0];
    return e = [(e[0] - r[0]) / t, (e[1] - r[0]) / t], function (i) {
      return i >= e[0] && i <= e[1];
    };
  }
  var IU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.render = function (t, i, n) {
        var a;
        i.eachComponent("visualMap", function (s) {
          s.eachTargetSeries(function (l) {
            l === t && (a = s);
          });
        }), this._progressiveEls = null, this.group.removeAll();
        var o = t.coordinateSystem;
        o.type === "cartesian2d" || o.type === "calendar" || o.type === "matrix" ? this._renderOnGridLike(t, n, 0, t.getData().count()) : dy(o) && this._renderOnGeo(o, t, a, n);
      }, e.prototype.incrementalPrepareRender = function (t, i, n) {
        this.group.removeAll();
      }, e.prototype.incrementalRender = function (t, i, n, a) {
        var o = i.coordinateSystem;
        o && (dy(o) ? this.render(i, n, a) : (this._progressiveEls = [], this._renderOnGridLike(i, a, t.start, t.end, !0)));
      }, e.prototype.eachRendered = function (t) {
        zi(this._progressiveEls || this.group, t);
      }, e.prototype._renderOnGridLike = function (t, i, n, a, o) {
        var s = t.coordinateSystem,
          l = Qa(s, "cartesian2d"),
          u = Qa(s, "matrix"),
          f,
          c,
          p,
          h;
        if (l) {
          var v = s.getAxis("x"),
            d = s.getAxis("y");
          f = Qt(v).w + .5, c = Qt(d).w + .5, p = v.scale.getExtent(), h = d.scale.getExtent();
        }
        for (var g = this.group, m = t.getData(), y = t.getModel(["emphasis", "itemStyle"]).getItemStyle(), _ = t.getModel(["blur", "itemStyle"]).getItemStyle(), x = t.getModel(["select", "itemStyle"]).getItemStyle(), S = t.get(["itemStyle", "borderRadius"]), b = Gr(t), w = t.getModel("emphasis"), C = w.get("focus"), M = w.get("blurScope"), A = w.get("disabled"), D = l || u ? [m.mapDimension("x"), m.mapDimension("y"), m.mapDimension("value")] : [m.mapDimension("time"), m.mapDimension("value")], I = n; I < a; I++) {
          var E = void 0,
            O = m.getItemVisual(I, "style");
          if (l) {
            var N = m.get(D[0], I),
              z = m.get(D[1], I);
            if (isNaN(m.get(D[2], I)) || isNaN(N) || isNaN(z) || N < p[0] || N > p[1] || z < h[0] || z > h[1]) continue;
            var X = s.dataToPoint([N, z]);
            E = new fe({
              shape: {
                x: X[0] - f / 2,
                y: X[1] - c / 2,
                width: f,
                height: c
              },
              style: O
            });
          } else if (u) {
            var B = s.dataToLayout([m.get(D[0], I), m.get(D[1], I)]).rect;
            if (er(B.x)) continue;
            E = new fe({
              z2: 1,
              shape: B,
              style: O
            });
          } else {
            if (isNaN(m.get(D[1], I))) continue;
            var K = s.dataToLayout([m.get(D[0], I)]),
              B = K.contentRect || K.rect;
            if (er(B.x) || er(B.y)) continue;
            E = new fe({
              z2: 1,
              shape: B,
              style: O
            });
          }
          if (m.hasItemOption) {
            var j = m.getItemModel(I),
              Q = j.getModel("emphasis");
            y = Q.getModel("itemStyle").getItemStyle(), _ = j.getModel(["blur", "itemStyle"]).getItemStyle(), x = j.getModel(["select", "itemStyle"]).getItemStyle(), S = j.get(["itemStyle", "borderRadius"]), C = Q.get("focus"), M = Q.get("blurScope"), A = Q.get("disabled"), b = Gr(j);
          }
          E.shape.r = S;
          var $ = t.getRawValue(I),
            re = "-";
          $ && $[2] != null && (re = $[2] + ""), pi(E, b, {
            labelFetcher: t,
            labelDataIndex: I,
            defaultOpacity: O.opacity,
            defaultText: re
          }), E.ensureState("emphasis").style = y, E.ensureState("blur").style = _, E.ensureState("select").style = x, Pi(E, C, M, A), E.incremental = If(t, o), o && (E.states.emphasis.hoverLayer = Ma), g.add(E), m.setItemGraphicEl(I, E), this._progressiveEls && this._progressiveEls.push(E);
        }
      }, e.prototype._renderOnGeo = function (t, i, n, a) {
        var o = n.targetVisuals.inRange,
          s = n.targetVisuals.outOfRange,
          l = i.getData(),
          u = this._hmLayer || this._hmLayer || new mM();
        u.blurSize = i.get("blurSize"), u.pointSize = i.get("pointSize"), u.minOpacity = i.get("minOpacity"), u.maxOpacity = i.get("maxOpacity");
        var f = t.getViewRect().clone(),
          c = t.getRoamTransform();
        f.applyTransform(c);
        var p = Math.max(f.x, 0),
          h = Math.max(f.y, 0),
          v = Math.min(f.width + f.x, a.getWidth()),
          d = Math.min(f.height + f.y, a.getHeight()),
          g = v - p,
          m = d - h,
          y = [l.mapDimension("lng"), l.mapDimension("lat"), l.mapDimension("value")],
          _ = l.mapArray(y, function (w, C, M) {
            var A = t.dataToPoint([w, C]);
            return A[0] -= p, A[1] -= h, A.push(M), A;
          }),
          x = n.getExtent(),
          S = n.type === "visualMap.continuous" ? EU(x, n.option.range) : DU(x, n.getPieceList(), n.option.selected);
        u.update(_, g, m, o.color.getNormalizer(), {
          inRange: o.color.getColorMapper(),
          outOfRange: s.color.getColorMapper()
        }, S);
        var b = new We({
          style: {
            width: g,
            height: m,
            x: p,
            y: h,
            image: u.canvas
          },
          silent: !0
        });
        this.group.add(b);
      }, e.type = "heatmap", e;
    }(ct),
    gM = IU;
  var OU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.getInitialData = function (t, i) {
        return vi(null, this, {
          generateCoord: "value"
        });
      }, e.prototype.preventIncremental = function () {
        var t = Sn.get(this.get("coordinateSystem"));
        if (t && t.dimensions) return t.dimensions[0] === "lng" && t.dimensions[1] === "lat";
      }, e.type = "series.heatmap", e.dependencies = ["grid", "geo", "calendar", "matrix"], e.defaultOption = {
        coordinateSystem: "cartesian2d",
        z: 2,
        geoIndex: 0,
        blurSize: 30,
        pointSize: 20,
        maxOpacity: 1,
        minOpacity: 0,
        select: {
          itemStyle: {
            borderColor: F.color.primary
          }
        }
      }, e;
    }(bt),
    yM = OU;
  function Gy(r) {
    r.registerChartView(gM), r.registerSeriesModel(yM);
  }
  var ro = te(),
    _M = Z,
    Wy = W,
    LU = function () {
      function r() {
        this._dragging = !1, this.animationThreshold = 15;
      }
      return r.prototype.render = function (e, t, i, n) {
        var a = t.get("value"),
          o = t.get("status");
        if (this._axisModel = e, this._axisPointerModel = t, this._api = i, !(!n && this._lastValue === a && this._lastStatus === o)) {
          this._lastValue = a, this._lastStatus = o;
          var s = this._group,
            l = this._handle;
          if (!o || o === "hide") {
            s && s.hide(), l && l.hide();
            return;
          }
          s && s.show(), l && l.show();
          var u = {};
          this.makeElOption(u, a, e, t, i);
          var f = u.graphicKey;
          f !== this._lastGraphicKey && this.clear(i), this._lastGraphicKey = f;
          var c = this._moveAnimation = this.determineAnimation(e, t);
          if (!s) s = this._group = new ge(), this.createPointerEl(s, u, e, t), this.createLabelEl(s, u, e, t), i.getZr().add(s);else {
            var p = Te(xM, t, c);
            this.updatePointerEl(s, u, p), this.updateLabelEl(s, u, p, t);
          }
          bM(s, t, !0), this._renderHandle(a);
        }
      }, r.prototype.remove = function (e) {
        this.clear(e);
      }, r.prototype.dispose = function (e) {
        this.clear(e);
      }, r.prototype.determineAnimation = function (e, t) {
        var i = t.get("animation"),
          n = e.axis,
          a = n.type === "category",
          o = t.get("snap");
        if (!o && !a) return !1;
        if (i === "auto" || i == null) {
          var s = this.animationThreshold;
          if (a && Qt(n).w > s) return !0;
          if (o) {
            var l = vh(e).seriesDataCount,
              u = n.getExtent();
            return Math.abs(u[0] - u[1]) / l > s;
          }
          return !1;
        }
        return i === !0;
      }, r.prototype.makeElOption = function (e, t, i, n, a) {}, r.prototype.createPointerEl = function (e, t, i, n) {
        var a = t.pointer;
        if (a) {
          var o = ro(e).pointerEl = new Je[a.type](_M(t.pointer));
          e.add(o);
        }
      }, r.prototype.createLabelEl = function (e, t, i, n) {
        if (t.label) {
          var a = ro(e).labelEl = new Se(_M(t.label));
          e.add(a), SM(a, n);
        }
      }, r.prototype.updatePointerEl = function (e, t, i) {
        var n = ro(e).pointerEl;
        n && t.pointer && (n.setStyle(t.pointer.style), i(n, {
          shape: t.pointer.shape
        }));
      }, r.prototype.updateLabelEl = function (e, t, i, n) {
        var a = ro(e).labelEl;
        a && (a.setStyle(t.label.style), i(a, {
          x: t.label.x,
          y: t.label.y
        }), SM(a, n));
      }, r.prototype._renderHandle = function (e) {
        if (!(this._dragging || !this.updateHandleTransform)) {
          var t = this._axisPointerModel,
            i = this._api.getZr(),
            n = this._handle,
            a = t.getModel("handle"),
            o = t.get("status");
          if (!a.get("show") || !o || o === "hide") {
            n && i.remove(n), this._handle = null;
            return;
          }
          var s;
          this._handle || (s = !0, n = this._handle = Ea(a.get("icon"), {
            cursor: "move",
            draggable: !0,
            onmousemove: function (u) {
              Vt(u.event);
            },
            onmousedown: Wy(this._onHandleDragMove, this, 0, 0),
            drift: Wy(this._onHandleDragMove, this),
            ondragend: Wy(this._onHandleDragEnd, this)
          }), i.add(n)), bM(n, t, !1), n.setStyle(a.getItemStyle(null, ["color", "borderColor", "borderWidth", "opacity", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"]));
          var l = a.get("size");
          P(l) || (l = [l, l]), n.scaleX = l[0] / 2, n.scaleY = l[1] / 2, Mn(this, "_doDispatchAxisPointer", a.get("throttle") || 0, "fixRate"), this._moveHandleToValue(e, s);
        }
      }, r.prototype._moveHandleToValue = function (e, t) {
        xM(this._axisPointerModel, !t && this._moveAnimation, this._handle, Yy(this.getHandleTransform(e, this._axisModel, this._axisPointerModel)));
      }, r.prototype._onHandleDragMove = function (e, t) {
        var i = this._handle;
        if (i) {
          this._dragging = !0;
          var n = this.updateHandleTransform(Yy(i), [e, t], this._axisModel, this._axisPointerModel);
          this._payloadInfo = n, i.stopAnimation(), i.attr(Yy(n)), ro(i).lastProp = null, this._doDispatchAxisPointer();
        }
      }, r.prototype._doDispatchAxisPointer = function () {
        var e = this._handle;
        if (e) {
          var t = this._payloadInfo,
            i = this._axisModel;
          this._api.dispatchAction({
            type: "updateAxisPointer",
            x: t.cursorPoint[0],
            y: t.cursorPoint[1],
            tooltipOption: t.tooltipOption,
            axesInfo: [{
              axisDim: i.axis.dim,
              axisIndex: i.componentIndex
            }]
          });
        }
      }, r.prototype._onHandleDragEnd = function () {
        this._dragging = !1;
        var e = this._handle;
        if (e) {
          var t = this._axisPointerModel.get("value");
          this._moveHandleToValue(t), this._api.dispatchAction({
            type: "hideTip"
          });
        }
      }, r.prototype.clear = function (e) {
        this._lastValue = null, this._lastStatus = null;
        var t = e.getZr(),
          i = this._group,
          n = this._handle;
        t && i && (this._lastGraphicKey = null, i && t.remove(i), n && t.remove(n), this._group = null, this._handle = null, this._payloadInfo = null), Ga(this, "_doDispatchAxisPointer");
      }, r.prototype.doClear = function () {}, r.prototype.buildLabel = function (e, t, i) {
        return i = i || 0, {
          x: e[i],
          y: e[1 - i],
          width: t[i],
          height: t[1 - i]
        };
      }, r;
    }();
  function xM(r, e, t, i) {
    TM(ro(t).lastProp, i) || (ro(t).lastProp = i, e ? Ye(t, i, r) : (t.stopAnimation(), t.attr(i)));
  }
  function TM(r, e) {
    if (V(r) && V(e)) {
      var t = !0;
      return T(e, function (i, n) {
        t = t && TM(r[n], i);
      }), !!t;
    } else return r === e;
  }
  function SM(r, e) {
    r[e.get(["label", "show"]) ? "show" : "hide"]();
  }
  function Yy(r) {
    return {
      x: r.x || 0,
      y: r.y || 0,
      rotation: r.rotation || 0
    };
  }
  function bM(r, e, t) {
    var i = e.get("z"),
      n = e.get("zlevel");
    r && r.traverse(function (a) {
      a.type !== "group" && (i != null && (a.z = i), n != null && (a.zlevel = n), a.silent = t);
    });
  }
  var wM = LU;
  function CM(r) {
    var e = r.get("type"),
      t = r.getModel(e + "Style"),
      i;
    return e === "line" ? (i = t.getLineStyle(), i.fill = null) : e === "shadow" && (i = t.getAreaStyle(), i.stroke = null), i;
  }
  function PU(r, e, t, i, n) {
    var a = t.get("value"),
      o = Xy(a, e.axis, e.ecModel, t.get("seriesDataIndices"), {
        precision: t.get(["label", "precision"]),
        formatter: t.get(["label", "formatter"])
      }),
      s = t.getModel("label"),
      l = Mr(s.get("padding") || 0),
      u = s.getFont(),
      f = _f(o, u),
      c = n.position,
      p = f.width + l[1] + l[3],
      h = f.height + l[0] + l[2],
      v = n.align;
    v === "right" && (c[0] -= p), v === "center" && (c[0] -= p / 2);
    var d = n.verticalAlign;
    d === "bottom" && (c[1] -= h), d === "middle" && (c[1] -= h / 2), RU(c, p, h, i);
    var g = s.get("backgroundColor");
    (!g || g === "auto") && (g = e.get(["axisLine", "lineStyle", "color"])), r.label = {
      x: c[0],
      y: c[1],
      style: ot(s, {
        text: o,
        font: u,
        fill: s.getTextColor(),
        padding: l,
        backgroundColor: g
      }),
      z2: 10
    };
  }
  function RU(r, e, t, i) {
    var n = i.getWidth(),
      a = i.getHeight();
    r[0] = Math.min(r[0] + e, n) - e, r[1] = Math.min(r[1] + t, a) - t, r[0] = Math.max(r[0], 0), r[1] = Math.max(r[1], 0);
  }
  function Xy(r, e, t, i, n) {
    r = e.scale.parse(r);
    var a = e.scale.getLabel({
        value: r
      }, {
        precision: n.precision
      }),
      o = n.formatter;
    if (o) {
      var s = {
        value: _s(e, {
          value: r
        }),
        axisDimension: e.dim,
        axisIndex: e.index,
        seriesData: []
      };
      T(i, function (l) {
        var u = t.getSeriesByIndex(l.seriesIndex),
          f = l.dataIndexInside,
          c = u && u.getDataParams(f);
        c && s.seriesData.push(c);
      }), U(o) ? a = o.replace("{value}", a) : Y(o) && (a = o(s));
    }
    return a;
  }
  function Zy(r, e, t) {
    var i = xt();
    return Wn(i, i, t.rotation), fo(i, i, t.position), Hr([r.dataToCoord(e), (t.labelOffset || 0) + (t.labelDirection || 1) * (t.labelMargin || 0)], i);
  }
  function AM(r, e, t, i, n, a) {
    var o = lh.innerTextLayout(t.rotation, 0, t.labelDirection);
    t.labelMargin = n.get(["label", "margin"]), PU(e, i, n, a, {
      position: Zy(i.axis, r, t),
      align: o.textAlign,
      verticalAlign: o.textVerticalAlign
    });
  }
  function MM(r, e, t) {
    return t = t || 0, {
      x1: r[t],
      y1: r[1 - t],
      x2: e[t],
      y2: e[1 - t]
    };
  }
  function DM(r, e, t) {
    return t = t || 0, {
      x: r[t],
      y: r[1 - t],
      width: e[t],
      height: e[1 - t]
    };
  }
  function EM(r, e, t) {
    return Qt(r, {
      fromStat: {
        sers: k(e, function (i) {
          return t.getSeriesByIndex(i.seriesIndex);
        })
      },
      min: 1
    }).w;
  }
  function IM(r, e, t) {
    return [he(Pe(e[0], e[1]), r - t / 2), Pe(r + t / 2, he(e[0], e[1]))];
  }
  var NU = function (r) {
    L(e, r);
    function e() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return e.prototype.makeElOption = function (t, i, n, a, o) {
      var s = n.axis,
        l = s.grid,
        u = a.get("type"),
        f = s.getGlobalExtent(),
        c = LM(l, s).getOtherAxis(s).getGlobalExtent(),
        p = s.toGlobalCoord(s.dataToCoord(i, !0));
      if (u && u !== "none") {
        var h = CM(a),
          v = kU[u](s, p, f, c, a.get("seriesDataIndices"), a.ecModel);
        v.style = h, t.graphicKey = v.type, t.pointer = v;
      }
      var d = fu(l.getRect(), n);
      AM(i, t, d, n, a, o);
    }, e.prototype.getHandleTransform = function (t, i, n) {
      var a = fu(i.axis.grid.getRect(), i, {
        labelInside: !1
      });
      a.labelMargin = n.get(["handle", "margin"]);
      var o = Zy(i.axis, t, a);
      return {
        x: o[0],
        y: o[1],
        rotation: a.rotation + (a.labelDirection < 0 ? Math.PI : 0)
      };
    }, e.prototype.updateHandleTransform = function (t, i, n, a) {
      var o = n.axis,
        s = o.grid,
        l = o.getGlobalExtent(!0),
        u = LM(s, o).getOtherAxis(o).getGlobalExtent(),
        f = o.dim === "x" ? 0 : 1,
        c = [t.x, t.y];
      c[f] += i[f], c[f] = Pe(l[1], c[f]), c[f] = he(l[0], c[f]);
      var p = (u[1] + u[0]) / 2,
        h = [p, p];
      h[f] = c[f];
      var v = [{
        verticalAlign: "middle"
      }, {
        align: "center"
      }];
      return {
        x: c[0],
        y: c[1],
        rotation: t.rotation,
        cursorPoint: h,
        tooltipOption: v[f]
      };
    }, e;
  }(wM);
  function LM(r, e) {
    var t = {};
    return t[e.dim + "AxisIndex"] = e.index, r.getCartesian(t);
  }
  var kU = {
    line: function (r, e, t, i) {
      var n = MM([e, i[0]], [e, i[1]], PM(r));
      return {
        type: "Line",
        subPixelOptimize: !0,
        shape: n
      };
    },
    shadow: function (r, e, t, i, n, a) {
      var o = EM(r, n, a),
        s = i[1] - i[0],
        l = IM(e, t, o),
        u = l[0],
        f = l[1];
      return {
        type: "Rect",
        shape: DM([u, i[0]], [f - u, s], PM(r))
      };
    }
  };
  function PM(r) {
    return r.dim === "x" ? 0 : 1;
  }
  var RM = NU;
  var zU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.type = "axisPointer", e.defaultOption = {
        show: "auto",
        z: 50,
        type: "line",
        snap: !1,
        triggerTooltip: !0,
        triggerEmphasis: !0,
        value: null,
        status: null,
        link: [],
        animation: null,
        animationDurationUpdate: 200,
        lineStyle: {
          color: F.color.border,
          width: 1,
          type: "dashed"
        },
        shadowStyle: {
          color: F.color.shadowTint
        },
        label: {
          show: !0,
          formatter: null,
          precision: "auto",
          margin: 3,
          color: F.color.neutral00,
          padding: [5, 7, 5, 7],
          backgroundColor: F.color.accent60,
          borderColor: null,
          borderWidth: 0,
          borderRadius: 3
        },
        handle: {
          show: !1,
          icon: "M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z",
          size: 45,
          margin: 50,
          color: F.color.accent40,
          throttle: 40
        }
      }, e;
    }(ye),
    NM = zU;
  var Ki = te(),
    UU = T;
  function Sh(r, e, t) {
    if (!se.node) {
      var i = e.getZr();
      Ki(i).records || (Ki(i).records = {}), BU(i, e);
      var n = Ki(i).records[r] || (Ki(i).records[r] = {});
      n.handler = t;
    }
  }
  function BU(r, e) {
    if (Ki(r).initialized) return;
    Ki(r).initialized = !0, t("click", Te(qy, "click")), t("mousemove", Te(qy, "mousemove")), t("mousewheel", Te(qy, "mousewheel")), t("globalout", FU);
    function t(i, n) {
      r.on(i, function (a) {
        var o = HU(e);
        UU(Ki(r).records, function (s) {
          s && n(s, a, o.dispatchAction);
        }), VU(o.pendings, e);
      });
    }
  }
  function VU(r, e) {
    var t = r.showTip.length,
      i = r.hideTip.length,
      n;
    t ? n = r.showTip[t - 1] : i && (n = r.hideTip[i - 1]), n && (n.dispatchAction = null, e.dispatchAction(n));
  }
  function FU(r, e, t) {
    r.handler("leave", null, t);
  }
  function qy(r, e, t, i) {
    e.handler(r, t, i);
  }
  function HU(r) {
    var e = {
        showTip: [],
        hideTip: []
      },
      t = function (i) {
        var n = e[i.type];
        n ? n.push(i) : (i.dispatchAction = t, r.dispatchAction(i));
      };
    return {
      dispatchAction: t,
      pendings: e
    };
  }
  function xu(r, e) {
    if (!se.node) {
      var t = e.getZr(),
        i = (Ki(t).records || {})[r];
      i && (Ki(t).records[r] = null);
    }
  }
  var GU = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.render = function (t, i, n) {
        var a = i.getComponent("tooltip"),
          o = t.get("triggerOn") || a && a.get("triggerOn") || "mousemove|click|mousewheel";
        Sh("axisPointer", n, function (s, l, u) {
          o !== "none" && (s === "leave" || o.indexOf(s) >= 0) && u({
            type: "updateAxisPointer",
            currTrigger: s,
            x: l && l.offsetX,
            y: l && l.offsetY
          });
        });
      }, e.prototype.remove = function (t, i) {
        xu("axisPointer", i);
      }, e.prototype.dispose = function (t, i) {
        xu("axisPointer", i);
      }, e.type = "axisPointer", e;
    }(Ve),
    zM = GU;
  function Su(r, e) {
    var t = [],
      i = r.seriesIndex,
      n;
    if (i == null || !(n = e.getSeriesByIndex(i))) return {
      point: []
    };
    var a = n.getData(),
      o = xr(a, r);
    if (o == null || o < 0 || P(o)) return {
      point: []
    };
    var s = a.getItemGraphicEl(o),
      l = n.coordinateSystem;
    if (n.getTooltipPosition) t = n.getTooltipPosition(o) || [];else if (l && l.dataToPoint) {
      if (r.isStacked) {
        var u = l.getBaseAxis(),
          f = l.getOtherAxis(u),
          c = f.dim,
          p = u.dim,
          h = c === "x" || c === "radius" ? 1 : 0,
          v = a.mapDimension(p),
          d = [];
        d[h] = a.get(v, o), d[1 - h] = a.get(a.getCalculationInfo("stackResultDimension"), o), t = l.dataToPoint(d) || [];
      } else t = l.dataToPoint(a.getValues(k(l.dimensions, function (m) {
        return a.mapDimension(m);
      }), o)) || [];
    } else if (s) {
      var g = s.getBoundingRect().clone();
      g.applyTransform(s.transform), t = [g.x + g.width / 2, g.y + g.height / 2];
    }
    return {
      point: t,
      el: s
    };
  }
  var UM = te();
  function Ky(r, e, t) {
    var i = r.currTrigger,
      n = [r.x, r.y],
      a = r,
      o = r.dispatchAction || W(t.dispatchAction, t),
      s = e.getComponent("axisPointer").coordSysAxesInfo;
    if (s) {
      bh(n) && (n = Su({
        seriesIndex: a.seriesIndex,
        dataIndex: a.dataIndex
      }, e).point);
      var l = bh(n),
        u = a.axesInfo,
        f = s.axesInfo,
        c = i === "leave" || bh(n),
        p = {},
        h = {},
        v = {
          list: [],
          map: {}
        },
        d = {
          showPointer: Te(YU, h),
          showTooltip: Te(XU, v)
        };
      T(s.coordSysMap, function (m, y) {
        var _ = l || m.containPoint(n);
        T(s.coordSysAxesInfo[y], function (x, S) {
          var b = x.axis,
            w = jU(u, x);
          if (!c && _ && (!u || w)) {
            var C = w && w.value;
            C == null && !l && (C = b.pointToData(n)), C != null && BM(x, C, d, !1, p);
          }
        });
      });
      var g = {};
      return T(f, function (m, y) {
        var _ = m.linkGroup;
        _ && !h[y] && T(_.axesInfo, function (x, S) {
          var b = h[S];
          if (x !== m && b) {
            var w = b.value;
            _.mapper && (w = m.axis.scale.parse(_.mapper(w, VM(x), VM(m)))), g[m.key] = w;
          }
        });
      }), T(g, function (m, y) {
        BM(f[y], m, d, !0, p);
      }), ZU(h, f, p), qU(v, n, r, o), KU(f, o, t), p;
    }
  }
