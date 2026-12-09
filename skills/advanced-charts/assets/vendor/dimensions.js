var jg = {};
  $t(jg, {
    createDimensions: () => gw,
    createList: () => hk,
    createScale: () => dk,
    createSymbol: () => et,
    createTextStyle: () => gk,
    dataStack: () => vk,
    enableHoverEmphasis: () => gn,
    getECData: () => ve,
    getLayoutRect: () => Rt,
    mixinAxisModelCommonMethods: () => mk
  });
  function gw(r, e) {
    return Ap(r, e).dimensions;
  }
  function Ap(r, e) {
    is(r) || (r = ns(r)), e = e || {};
    var t = e.coordDimensions || [],
      i = e.dimensionsDefine || r.dimensionsDefine || [],
      n = H(),
      a = [],
      o = A2(r, t, i, e.dimensionsCount),
      s = e.canOmitUnusedDimensions && zg(o),
      l = i === r.dimensionsDefine,
      u = l ? kg(r) : Kl(i),
      f = e.encodeDefine;
    !f && e.encodeDefaulter && (f = e.encodeDefaulter(r, o));
    for (var c = H(f), p = new Xm(o), h = 0; h < p.length; h++) p[h] = -1;
    function v(M) {
      var A = p[M];
      if (A < 0) {
        var D = i[M],
          I = V(D) ? D : {
            name: D
          },
          E = new cs(),
          O = I.name;
        O != null && u.get(O) != null && (E.name = E.displayName = O), I.type != null && (E.type = I.type), I.displayName != null && (E.displayName = I.displayName);
        var N = a.length;
        return p[M] = N, E.storeDimIndex = M, a.push(E), E;
      }
      return a[A];
    }
    if (!s) for (var h = 0; h < o; h++) v(h);
    c.each(function (M, A) {
      var D = Re(M).slice();
      if (D.length === 1 && !U(D[0]) && D[0] < 0) {
        c.set(A, !1);
        return;
      }
      var I = c.set(A, []);
      T(D, function (E, O) {
        var N = U(E) ? u.get(E) : E;
        N != null && N < o && (I[O] = N, g(v(N), A, O));
      });
    });
    var d = 0;
    T(t, function (M) {
      var A, D, I, E;
      if (U(M)) A = M, E = {};else {
        E = M, A = E.name;
        var O = E.ordinalMeta;
        E.ordinalMeta = null, E = R({}, E), E.ordinalMeta = O, D = E.dimsDef, I = E.otherDims, E.name = E.coordDim = E.coordDimIndex = E.dimsDef = E.otherDims = null;
      }
      var N = c.get(A);
      if (N !== !1) {
        if (N = Re(N), !N.length) for (var z = 0; z < (D && D.length || 1); z++) {
          for (; d < o && v(d).coordDim != null;) d++;
          d < o && N.push(d++);
        }
        T(N, function (X, B) {
          var K = v(X);
          if (l && E.type != null && (K.type = E.type), g(ie(K, E), A, B), K.name == null && D) {
            var j = D[B];
            !V(j) && (j = {
              name: j
            }), K.name = K.displayName = j.name, K.defaultTooltip = j.defaultTooltip;
          }
          I && ie(K.otherDims, I);
        });
      }
    });
    function g(M, A, D) {
      Vf.get(A) != null ? M.otherDims[A] = D : (M.coordDim = A, M.coordDimIndex = D, n.set(A, !0));
    }
    var m = e.generateCoord,
      y = e.generateCoordCount,
      _ = y != null;
    y = m ? y || 1 : 0;
    var x = m || "value";
    function S(M) {
      M.name == null && (M.name = M.coordDim);
    }
    if (s) T(a, function (M) {
      S(M);
    }), a.sort(function (M, A) {
      return M.storeDimIndex - A.storeDimIndex;
    });else for (var b = 0; b < o; b++) {
      var w = v(b),
        C = w.coordDim;
      C == null && (w.coordDim = M2(x, n, _), w.coordDimIndex = 0, (!m || y <= 0) && (w.isExtraCoord = !0), y--), S(w), w.type == null && (zc(r, b) === Nt.Must || w.isExtraCoord && (w.otherDims.itemName != null || w.otherDims.seriesName != null)) && (w.type = "ordinal");
    }
    return Oo(a, function (M) {
      return M.name;
    }, function (M, A) {
      A > 0 && (M.name = M.name + (A - 1));
    }), new Ng({
      source: r,
      dimensions: a,
      fullDimensionCount: o,
      dimensionOmitted: s
    });
  }
  function A2(r, e, t, i) {
    var n = Math.max(r.dimensionsDetectedCount || 1, e.length, t.length, i || 0);
    return T(e, function (a) {
      var o;
      V(a) && (o = a.dimsDef) && (n = Math.max(n, o.length));
    }), n;
  }
  function M2(r, e, t) {
    if (t || e.hasKey(r)) {
      for (var i = 0; e.hasKey(r + i);) i++;
      r += i;
    }
    return e.set(r, !0), r;
  }
  var D2 = function () {
    function r(e) {
      this.coordSysDims = [], this.axisMap = H(), this.categoryAxisMap = H(), this.coordSysName = e;
    }
    return r;
  }();
  function yw(r) {
    var e = r.get("coordinateSystem"),
      t = new D2(e),
      i = E2[e];
    if (i) return i(r, t, t.axisMap, t.categoryAxisMap), t;
  }
  var E2 = {
    cartesian2d: function (r, e, t, i) {
      var n = r.getReferringComponents("xAxis", Ge).models[0],
        a = r.getReferringComponents("yAxis", Ge).models[0];
      e.coordSysDims = ["x", "y"], t.set("x", n), t.set("y", a), ps(n) && (i.set("x", n), e.firstCategoryDimIndex = 0), ps(a) && (i.set("y", a), e.firstCategoryDimIndex == null && (e.firstCategoryDimIndex = 1));
    },
    singleAxis: function (r, e, t, i) {
      var n = r.getReferringComponents("singleAxis", Ge).models[0];
      e.coordSysDims = ["single"], t.set("single", n), ps(n) && (i.set("single", n), e.firstCategoryDimIndex = 0);
    },
    polar: function (r, e, t, i) {
      var n = r.getReferringComponents("polar", Ge).models[0],
        a = n.findAxisModel("radiusAxis"),
        o = n.findAxisModel("angleAxis");
      e.coordSysDims = ["radius", "angle"], t.set("radius", a), t.set("angle", o), ps(a) && (i.set("radius", a), e.firstCategoryDimIndex = 0), ps(o) && (i.set("angle", o), e.firstCategoryDimIndex == null && (e.firstCategoryDimIndex = 1));
    },
    geo: function (r, e, t, i) {
      e.coordSysDims = ["lng", "lat"];
    },
    parallel: function (r, e, t, i) {
      var n = r.ecModel,
        a = n.getComponent("parallel", r.get("parallelIndex")),
        o = e.coordSysDims = a.dimensions.slice();
      T(a.parallelAxisIndex, function (s, l) {
        var u = n.getComponent("parallelAxis", s),
          f = o[l];
        t.set(f, u), ps(u) && (i.set(f, u), e.firstCategoryDimIndex == null && (e.firstCategoryDimIndex = l));
      });
    },
    matrix: function (r, e, t, i) {
      var n = r.getReferringComponents("matrix", Ge).models[0];
      e.coordSysDims = ["x", "y"];
      var a = n.getDimensionModel("x"),
        o = n.getDimensionModel("y");
      t.set("x", a), t.set("y", o), i.set("x", a), i.set("y", o);
    }
  };
  function ps(r) {
    return r.get("type") === "category";
  }
  function Mp(r, e, t) {
    t = t || {};
    var i = t.byIndex,
      n = t.stackedCoordDimension,
      a,
      o,
      s;
    I2(e) ? a = e : (o = e.schema, a = o.dimensions, s = e.store);
    var l = !!(r && r.get("stack")),
      u,
      f,
      c,
      p,
      h = !0;
    function v(x) {
      return x.type !== "ordinal" && x.type !== "time";
    }
    if (T(a, function (x, S) {
      U(x) && (a[S] = x = {
        name: x
      }), v(x) || (h = !1);
    }), T(a, function (x, S) {
      l && !x.isExtraCoord && (!i && !u && x.ordinalMeta && (u = x), !f && v(x) && (!h || x.coordDim !== "x" && x.coordDim !== "angle") && (!n || n === x.coordDim) && (f = x));
    }), f && !i && !u && (i = !0), f) {
      c = "__\0ecstackresult_" + r.id, p = "__\0ecstackedover_" + r.id, u && (u.createInvertedIndices = !0);
      var d = f.coordDim,
        g = f.type,
        m = 0;
      T(a, function (x) {
        x.coordDim === d && m++;
      });
      var y = {
          name: c,
          coordDim: d,
          coordDimIndex: m,
          type: g,
          isExtraCoord: !0,
          isCalculationCoord: !0,
          storeDimIndex: a.length
        },
        _ = {
          name: p,
          coordDim: p,
          coordDimIndex: m + 1,
          type: g,
          isExtraCoord: !0,
          isCalculationCoord: !0,
          storeDimIndex: a.length + 1
        };
      o ? (s && (y.storeDimIndex = s.ensureCalculationDimension(p, g), _.storeDimIndex = s.ensureCalculationDimension(c, g)), o.appendCalculationDimension(y), o.appendCalculationDimension(_)) : (a.push(y), a.push(_));
    }
    return {
      stackedDimension: f && f.name,
      stackedByDimension: u && u.name,
      isStackedByIndex: i,
      stackedOverDimension: p,
      stackResultDimension: c
    };
  }
  function I2(r) {
    return !Tp(r.schema);
  }
  function Xr(r, e) {
    return !!e && e === r.getCalculationInfo("stackedDimension");
  }
  function Dp(r, e) {
    return Xr(r, e) ? r.getCalculationInfo("stackResultDimension") : e;
  }
  function O2(r, e) {
    var t = r.get("coordinateSystem"),
      i = Sn.get(t),
      n;
    return e && e.coordSysDims && (n = k(e.coordSysDims, function (a) {
      var o = {
          name: a
        },
        s = e.axisMap.get(a);
      if (s) {
        var l = s.get("type");
        o.type = vw(l);
      }
      return o;
    })), n || (n = i && (i.getDimensionsInfo ? i.getDimensionsInfo() : i.dimensions.slice()) || ["x", "y"]), n;
  }
  function L2(r, e, t) {
    var i, n;
    return t && T(r, function (a, o) {
      var s = a.coordDim,
        l = t.categoryAxisMap.get(s);
      l && (i == null && (i = o), a.ordinalMeta = l.getOrdinalMeta(), e && (a.createInvertedIndices = !0)), a.otherDims.itemName != null && (n = !0);
    }), !n && i != null && (r[i].otherDims.itemName = 0), i;
  }
  function P2(r, e, t) {
    t = t || {};
    var i = e.getSourceManager(),
      n,
      a = !1;
    r ? (a = !0, n = ns(r)) : (n = i.getSource(), a = n.sourceFormat === ft);
    var o = yw(e),
      s = O2(e, o),
      l = t.useEncodeDefaulter,
      u = Y(l) ? l : l ? Te(rT, s, e) : null,
      f = {
        coordDimensions: s,
        generateCoord: t.generateCoord,
        encodeDefine: e.getEncode(),
        encodeDefaulter: u,
        canOmitUnusedDimensions: !a
      },
      c = Ap(n, f),
      p = L2(c.dimensions, t.createInvertedIndices, o),
      h = a ? null : i.getSharedDataStore(c),
      v = Mp(e, {
        schema: c,
        store: h
      }),
      d = new Cp(c, e);
    d.setCalculationInfo(v);
    var g = p != null && R2(n) ? function (m, y, _, x) {
      return x === p ? _ : this.defaultDimValueGetter(m, y, _, x);
    } : null;
    return d.hasItemOption = !1, d.initData(a ? n : h, null, g), d;
  }
  function R2(r) {
    if (r.sourceFormat === ft) {
      var e = N2(r.data || []);
      return !P(Di(e));
    }
  }
  function N2(r) {
    for (var e = 0; e < r.length && r[e] == null;) e++;
    return r[e];
  }
  var vi = P2;
  var _w = function () {
    function r() {}
    return r.prototype.isBlank = function () {
      return this._isBlank;
    }, r.prototype.setBlank = function (e) {
      this._isBlank = e;
    }, r;
  }();
  fn(_w);
  var zt = _w;
  var k2 = 0,
    z2 = function () {
      function r(e) {
        this.categories = e.categories || [], this._needCollect = e.needCollect, this._deduplication = e.deduplication, this.uid = ++k2, this._onCollect = e.onCollect;
      }
      return r.createByAxisModel = function (e) {
        var t = e.option,
          i = t.data,
          n = i && k(i, U2);
        return new r({
          categories: n,
          needCollect: !n,
          deduplication: t.dedplication !== !1
        });
      }, r.prototype.getOrdinal = function (e) {
        return this._getOrCreateMap().get(e);
      }, r.prototype.parseAndCollect = function (e) {
        var t,
          i = this._needCollect;
        if (!U(e) && !i) return e;
        if (i && !this._deduplication) return t = this.categories.length, this.categories[t] = e, this._onCollect && this._onCollect(e, t), t;
        var n = this._getOrCreateMap();
        return t = n.get(e), t == null && (i ? (t = this.categories.length, this.categories[t] = e, n.set(e, t), this._onCollect && this._onCollect(e, t)) : t = NaN), t;
      }, r.prototype._getOrCreateMap = function () {
        return this._map || (this._map = H(this.categories));
      }, r;
    }();
  function U2(r) {
    return V(r) && r.value != null ? r.value : r + "";
  }
  var eu = z2;
  var Kt = 0,
    hs = 1,
    B2 = {
      needTransform: 1,
      normalize: 1,
      scale: 1,
      transformIn: 1,
      transformOut: 1,
      contain: 1,
      getExtent: 1,
      getExtentUnsafe: 1,
      setExtent: 1,
      setExtent2: 1,
      getFilter: 1,
      sanitize: 1,
      getDefaultStartValue: 1,
      freeze: 1
    },
    Sw = ne(B2),
    vs = 2,
    bw = 3;
  function ds(r, e, t) {
    var i;
    r = r || {};
    var n = Be();
    if (n) {
      var a = n.createBreakScaleMapper(e, t);
      a.hasBreaks() && (T(Sw, function (o) {
        a[o] && (r[o] = W(a[o], a));
      }), i = a);
    }
    return i == null && V2(r, t), {
      brk: i,
      mapper: r
    };
  }
  function Ep(r, e) {
    T(Sw, function (t) {
      r[t] = e[t];
    });
  }
  function Ip(r, e) {
    r.freeze = De;
  }
  function Yi(r) {
    return r.getExtentUnsafe(Kt, vs);
  }
  function qa(r, e) {
    return r.getExtentUnsafe(hs, e) || r.getExtentUnsafe(Kt, e);
  }
  function Tw(r) {
    var e = qa(r, bw);
    return e[1] - e[0];
  }
  function ms(r) {
    var e = r.getExtentUnsafe(Kt, bw);
    return e[1] - e[0];
  }
  function V2(r, e) {
    var t = r || {},
      i = [];
    return t._extents = i, i[Kt] = e ? e.slice() : St(), R(t, F2), t;
  }
  var F2 = {
    needTransform: function () {
      return !1;
    },
    normalize: function (r) {
      var e = this._extents[hs] || this._extents[Kt];
      return e[1] === e[0] ? .5 : (r - e[0]) / (e[1] - e[0]);
    },
    scale: function (r) {
      var e = this._extents[hs] || this._extents[Kt];
      return r * (e[1] - e[0]) + e[0];
    },
    transformIn: function (r) {
      return r;
    },
    transformOut: function (r) {
      return r;
    },
    contain: function (r) {
      var e = qa(this, null);
      return r >= e[0] && r <= e[1];
    },
    getExtent: function () {
      return this._extents[Kt].slice();
    },
    getExtentUnsafe: function (r) {
      return this._extents[r];
    },
    setExtent: function (r, e) {
      xw(this._extents, Kt, r, e);
    },
    setExtent2: function (r, e, t) {
      var i = this._extents;
      i[r] || (i[r] = i[Kt].slice()), xw(i, r, e, t);
    },
    freeze: function () {}
  };
  function xw(r, e, t, i) {
    Ei(t, i) && (r[e][0] = t, r[e][1] = i);
  }
  function Op(r) {
    return gs(r) || mi(r);
  }
  function gs(r) {
    return r.type === "interval";
  }
  function di(r) {
    return r.type === "time";
  }
  function mi(r) {
    return r.type === "log";
  }
  function Ze(r) {
    return r.type === "ordinal";
  }
  function ww(r) {
    var e = Ao(r),
      t = ln(10, e),
      i = Gt(r / t);
    return i ? i === 2 ? i = 3 : i === 3 ? i = 5 : i *= 2 : i = 1, me(i * t, -e);
  }
  function Zr(r) {
    return ir(r) + 2;
  }
  function tu(r, e) {
    return sn(r) / sn(e);
  }
  function Lp(r, e, t) {
    var i = t && t.lookup;
    if (i) {
      for (var n = 0; n < i.from.length; n++) if (r === i.from[n]) return i.to[n];
    }
    return ln(e, r);
  }
  function Pp(r, e, t) {
    var i = r.slice();
    if (i[0] === i[1]) {
      var n = t && t.ctnShp;
      if (i[0] !== 0) {
        var a = Ie(i[0]);
        e[1] || (i[1] += a / 2), i[0] -= a / 2;
      } else n && (i[0] = -1), i[1] = 1;
    }
    return (!Vr(i[0]) || !Vr(i[1])) && (i[0] = 0, i[1] = 1), i[1] < i[0] && i.reverse(), i;
  }
  function Cw(r, e) {
    return [r[0] !== e[0], r[1] !== e[1]];
  }
  function ru(r, e) {
    return r = r || e, Gt(he(r, 1));
  }
  function Rp(r, e, t) {
    var i = Yi(r),
      n = i[0],
      a = r.count(),
      o = Math.max((e || 0) + 1, 1);
    n !== 0 && o > 1 && a / o > 2 && (n = Math.round(Math.ceil(n / o) * o)), n !== i[0] && l(i[0], !0, !0);
    for (var s = n; s <= i[1]; s += o) l(s, !1, s === i[0] || s === i[1]);
    s - o !== i[1] && l(i[1], !0, !0);
    function l(u, f, c) {
      t({
        value: u,
        offInterval: f
      }, c);
    }
  }
  var Aw = function (r) {
    L(e, r);
    function e(t) {
      var i = r.call(this) || this;
      i.type = "ordinal", i.parse = e.parse, Ep(i, e.decoratedMethods);
      var n = t.ordinalMeta;
      n || (n = new eu({})), P(n) && (n = new eu({
        categories: k(n, function (o) {
          return V(o) ? o.value : o;
        })
      })), i._ordinalMeta = n;
      var a = ds(null, null, t.extent || [0, n.categories.length - 1]);
      return i._mapper = a.mapper, Ip(i, a.mapper), i;
    }
    return e.parse = function (t) {
      return t == null ? t = NaN : U(t) ? (t = this._ordinalMeta.getOrdinal(t), t == null && (t = NaN)) : t = Gt(t), t;
    }, e.prototype.getTicks = function () {
      var t = [];
      return Rp(this, 0, function (i) {
        t.push(i);
      }), t;
    }, e.prototype.getMinorTicks = function (t) {}, e.prototype.setSortInfo = function (t) {
      if (t == null) {
        this._ordinalNumbersByTick = this._ticksByOrdinalNumber = null;
        return;
      }
      for (var i = t.ordinalNumbers, n = this._ordinalNumbersByTick = [], a = this._ticksByOrdinalNumber = [], o = 0, s = this._ordinalMeta.categories.length, l = Pe(s, i.length); o < l; ++o) {
        var u = n[o] = i[o];
        a[u] = o;
      }
      for (var f = 0; o < s; ++o) {
        for (; a[f] != null;) f++;
        n[o] = f, a[f] = o;
      }
    }, e.prototype._getTickNumber = function (t) {
      var i = this._ticksByOrdinalNumber;
      return i && t >= 0 && t < i.length ? i[t] : t;
    }, e.prototype.getRawOrdinalNumber = function (t) {
      var i = this._ordinalNumbersByTick;
      return i && t >= 0 && t < i.length ? i[t] : t;
    }, e.prototype.getLabel = function (t) {
      if (!this.isBlank()) {
        var i = this.getRawOrdinalNumber(t.value),
          n = this._ordinalMeta.categories[i];
        return n == null ? "" : n + "";
      }
    }, e.prototype.count = function () {
      var t = Yi(this._mapper);
      return t[1] - t[0] + 1;
    }, e.prototype.getOrdinalMeta = function () {
      return this._ordinalMeta;
    }, e.type = "ordinal", e.decoratedMethods = {
      needTransform: function () {
        return this._mapper.needTransform();
      },
      contain: function (t) {
        return this._mapper.contain(this._getTickNumber(t)) && t >= 0 && t < this._ordinalMeta.categories.length;
      },
      normalize: function (t) {
        return this._mapper.normalize(this._getTickNumber(t));
      },
      scale: function (t) {
        return this.getRawOrdinalNumber(Gt(this._mapper.scale(t)));
      },
      transformIn: function (t, i) {
        return this._mapper.transformIn(this._getTickNumber(t), i);
      },
      transformOut: function (t, i) {
        return this.getRawOrdinalNumber(this._mapper.transformOut(t, i));
      },
      getExtent: function () {
        return this._mapper.getExtent();
      },
      getExtentUnsafe: function (t, i) {
        return this._mapper.getExtentUnsafe(t, i);
      },
      setExtent: function (t, i) {
        return this._mapper.setExtent(t, i);
      },
      setExtent2: function (t, i, n) {
        return this._mapper.setExtent2(t, i, n);
      }
    }, e;
  }(zt);
  zt.registerClass(Aw);
  var Mw = Aw;
  function ys(r, e, t, i) {
    for (var n = r.getTicks({
        expandToNicedExtent: !0
      }), a = [], o = r.getExtent(), s = 1; s < n.length; s++) {
      var l = n[s],
        u = n[s - 1];
      if (!(u.break || l.break)) {
        for (var f = 0, c = [], p = l.value - u.value, h = p / e, v = Zr(h); f < e - 1;) {
          var d = me(u.value + (f + 1) * h, v);
          d > o[0] && d < o[1] && c.push(d), f++;
        }
        var g = Be();
        g && g.pruneTicksByBreak("auto", c, t, function (m) {
          return m;
        }, i, o), a.push(c);
      }
    }
    return a;
  }
  var Dw = function (r) {
    L(e, r);
    function e(t) {
      var i = r.call(this) || this;
      i.type = "interval", i.parse = e.parse, t = t || {};
      var n = mc(i, t),
        a = ds(i, n, null);
      return i.brk = a.brk, i._cfg = {
        interval: 0,
        intervalPrecision: 2,
        intervalCount: void 0,
        niceExtent: void 0
      }, i;
    }
    return e.parse = function (t) {
      return t == null || t === "" ? NaN : Number(t);
    }, e.prototype.getConfig = function () {
      return Z(this._cfg);
    }, e.prototype.setConfig = function (t) {
      var i = Yi(this);
      this._cfg = t = Z(t), t.niceExtent == null && (t.niceExtent = i.slice()), t.intervalPrecision == null && (t.intervalPrecision = Zr(t.interval));
    }, e.prototype.getTicks = function (t) {
      t = t || {};
      var i = this._cfg,
        n = i.interval,
        a = Yi(this),
        o = i.niceExtent,
        s = i.intervalPrecision,
        l = Be(),
        u = this.brk,
        f = l && u,
        c = [];
      if (!n) return c;
      if (t.breakTicks === "only_break" && f) return l.addBreaksToTicks(c, u.breaks, a), c;
      var p = 3e3;
      a[0] < o[0] && c.push({
        value: t.expandToNicedExtent ? me(o[0] - n, s) : a[0]
      });
      for (var h = function (_, x) {
          return Gt((x - _) / n);
        }, v = i.intervalCount, d = o[0], g = 0;; g++) {
        if (v == null) {
          if (d > o[1] || !isFinite(d) || !isFinite(o[1])) break;
        } else {
          if (g > v) break;
          d = Pe(d, o[1]), g === v && (d = o[1]);
        }
        if (c.push({
          value: d
        }), d = me(d + n, s), u) {
          var m = u.calcNiceTickMultiple(d, h);
          m >= 0 && (d = me(d + m * n, s));
        }
        if (c.length > 0 && d === c[c.length - 1].value) break;
        if (c.length > p) return [];
      }
      var y = c.length ? c[c.length - 1].value : o[1];
      return a[1] > y && c.push({
        value: t.expandToNicedExtent ? me(y + n, s) : a[1]
      }), f && l.pruneTicksByBreak(t.pruneByBreak, c, u.breaks, function (_) {
        return _.value;
      }, i.interval, a), f && t.breakTicks !== "none" && l.addBreaksToTicks(c, u.breaks, a), c;
    }, e.prototype.getMinorTicks = function (t) {
      return ys(this, t, La(this), this._cfg.interval);
    }, e.prototype.getLabel = function (t, i) {
      if (t == null) return "";
      var n = i && i.precision;
      n == null ? n = ir(t.value) || 0 : n === "auto" && (n = this._cfg.intervalPrecision);
      var a = me(t.value, n, !0);
      return Pl(a);
    }, e.type = "interval", e;
  }(zt);
  zt.registerClass(Dw);
  var Ka = Dw;
  var H2 = function (r, e, t, i) {
      for (; t < i;) {
        var n = t + i >>> 1;
        r[n][1] < e ? t = n + 1 : i = n;
      }
      return t;
    },
    Iw = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this) || this;
        i.type = "time", i.parse = e.parse, i._locale = t.locale, i._useUTC = t.useUTC, i._interval = 0;
        var n = mc(i, t),
          a = ds(i, n, null);
        return i.brk = a.brk, i;
      }
      return e.prototype.getLabel = function (t) {
        return Ui(t.value, _m[Hb(Ko(this._minLevelUnit))] || _m.second, this._useUTC, this._locale);
      }, e.prototype.getFormattedLabel = function (t, i, n) {
        return Gb(t, i, n, this._locale, this._useUTC);
      }, e.prototype.getTicks = function (t) {
        t = t || {};
        var i = this._interval,
          n = Yi(this),
          a = Be(),
          o = this.brk,
          s = a && o,
          l = [];
        if (!i) return l;
        var u = this._useUTC;
        if (s && t.breakTicks === "only_break") return Be().addBreaksToTicks(l, o.breaks, n), l;
        l = K2(this._minLevelUnit, this._approxInterval, u, n, ms(this), o);
        var f = qt.length - 1,
          c = 0;
        return T(l, function (p) {
          p.time && (f = Math.min(f, ae(qt, p.time.upperTimeUnit)), c = Math.max(c, p.time.level));
        }), s && Be().pruneTicksByBreak(t.pruneByBreak, l, o.breaks, function (p) {
          return p.value;
        }, this._approxInterval, n), s && t.breakTicks !== "none" && Be().addBreaksToTicks(l, o.breaks, n, function (p) {
          for (var h = Math.max(ae(qt, Ra(p.vmin, u)), ae(qt, Ra(p.vmax, u))), v = 0, d = 0; d < qt.length; d++) if (!Ow(qt[d], p.vmin, p.vmax, u)) {
            v = d;
            break;
          }
          var g = Math.min(v, f),
            m = Math.max(g, h);
          return {
            level: c,
            lowerTimeUnit: qt[m],
            upperTimeUnit: qt[g]
          };
        }), l;
      }, e.prototype.getMinorTicks = function (t) {
        return ys(this, t, La(this), this._interval);
      }, e.prototype.setTimeInterval = function (t) {
        this._interval = t.interval, this._approxInterval = t.approxInterval, this._minLevelUnit = t.minLevelUnit;
      }, e.parse = function (t) {
        return ce(t) ? Math.round(t) : +It(t);
      }, e.type = "time", e;
    }(zt),
    Np = [["second", _c], ["minute", xc], ["hour", qo], ["quarter-day", qo * 6], ["half-day", qo * 12], ["day", ur * 1.2], ["half-week", ur * 3.5], ["week", ur * 7], ["month", ur * 31], ["quarter", ur * 95], ["half-year", ym / 2], ["year", ym]];
  function Ow(r, e, t, i) {
    return jo(new Date(e), r, i).getTime() === jo(new Date(t), r, i).getTime();
  }
  function G2(r, e) {
    return r /= ur, r > 16 ? 16 : r > 7.5 ? 7 : r > 3.5 ? 4 : r > 1.5 ? 2 : 1;
  }
  function W2(r) {
    var e = 30 * ur;
    return r /= e, r > 6 ? 6 : r > 3 ? 3 : r > 2 ? 2 : 1;
  }
  function Y2(r) {
    return r /= qo, r > 12 ? 12 : r > 6 ? 6 : r > 3.5 ? 4 : r > 2 ? 2 : 1;
  }
  function Ew(r, e) {
    return r /= e ? xc : _c, r > 30 ? 30 : r > 20 ? 20 : r > 15 ? 15 : r > 10 ? 10 : r > 5 ? 5 : r > 2 ? 2 : 1;
  }
  function X2(r) {
    return he(Mi(r, !0), 1);
  }
  function Z2(r, e, t) {
    var i = Math.max(0, ae(qt, e) - 1);
    return jo(new Date(r), qt[i], t).getTime();
  }
  function q2(r, e) {
    var t = new Date(0);
    t[r](1);
    var i = t.getTime();
    t[r](1 + e);
    var n = t.getTime() - i;
    return function (a, o) {
      return Math.max(0, Math.round((o - a) / n));
    };
  }
  function K2(r, e, t, i, n, a) {
    var o = 3e3,
      s = Bb,
      l = 0;
    function u(z, X, B, K, j, Q, $) {
      for (var re = q2(j, z), J = X, de = new Date(J); J < B && J <= i[1] && ($.push({
        value: J
      }), !(l++ > o));) if (de[j](de[K]() + z), J = de.getTime(), a) {
        var _e = a.calcNiceTickMultiple(J, re);
        _e > 0 && (de[j](de[K]() + _e * z), J = de.getTime());
      }
      $.push({
        value: J,
        notAdd: J > i[1]
      });
    }
    function f(z, X, B) {
      var K = [],
        j = !X.length;
      if (!Ow(Ko(z), i[0], i[1], t)) {
        j && (X = [{
          value: Z2(i[0], z, t)
        }, {
          value: i[1]
        }]);
        for (var Q = 0; Q < X.length - 1; Q++) {
          var $ = X[Q].value,
            re = X[Q + 1].value;
          if ($ !== re) {
            var J = void 0,
              de = void 0,
              _e = void 0,
              yt = !1;
            switch (z) {
              case "year":
                J = Math.max(1, Math.round(e / ur / 365)), de = xm(t), _e = Wb(t);
                break;
              case "half-year":
              case "quarter":
              case "month":
                J = W2(e), de = Sc(t), _e = Sm(t);
                break;
              case "week":
              case "half-week":
              case "day":
                J = G2(e, 31), de = bc(t), _e = bm(t), yt = !0;
                break;
              case "half-day":
              case "quarter-day":
              case "hour":
                J = Y2(e), de = Tc(t), _e = Tm(t);
                break;
              case "minute":
                J = Ew(e, !0), de = wc(t), _e = wm(t);
                break;
              case "second":
                J = Ew(e, !1), de = Cc(t), _e = Cm(t);
                break;
              case "millisecond":
                J = X2(e), de = Ac(t), _e = Am(t);
                break;
            }
            re >= i[0] && $ <= i[1] && u(J, $, re, de, _e, yt, K), z === "year" && B.length > 1 && Q === 0 && B.unshift({
              value: B[0].value - J
            });
          }
        }
        for (var Q = 0; Q < K.length; Q++) B.push(K[Q]);
      }
    }
    for (var c = [], p = [], h = 0, v = 0, d = 0; d < s.length; ++d) {
      var g = Ko(s[d]);
      if (Fb(s[d])) {
        f(s[d], c[c.length - 1] || [], p);
        var m = s[d + 1] ? Ko(s[d + 1]) : null;
        if (g !== m) {
          if (p.length) {
            v = h, p.sort(function (z, X) {
              return z.value - X.value;
            });
            for (var y = [], _ = 0; _ < p.length; ++_) {
              var x = p[_].value;
              (_ === 0 || p[_ - 1].value !== x) && (y.push(p[_]), x >= i[0] && x <= i[1] && h++);
            }
            var S = n / e;
            if (h > S * 1.5 && v > S / 1.5 || (c.push(y), h > S || r === s[d])) break;
          }
          p = [];
        }
      }
    }
    for (var b = Ae(k(c, function (z) {
        return Ae(z, function (X) {
          return X.value >= i[0] && X.value <= i[1] && !X.notAdd;
        });
      }), function (z) {
        return z.length > 0;
      }), w = b.length - 1, C = [], d = 0; d < b.length; ++d) for (var M = b[d], A = 0; A < M.length; ++A) {
      var D = Ra(M[A].value, t);
      C.push({
        value: M[A].value,
        time: {
          level: w - d,
          upperTimeUnit: D,
          lowerTimeUnit: D
        }
      });
    }
    Oo(C, Lx, null), C.sort(function (z, X) {
      return z.value - X.value;
    });
    var I = C[0],
      E = C[C.length - 1],
      O = Ra(i[0], t),
      N = Ra(i[1], t);
    return (!I || I.value > i[0]) && C.unshift({
      value: i[0],
      time: {
        level: 0,
        upperTimeUnit: O,
        lowerTimeUnit: O
      },
      notNice: !0
    }), (!E || E.value < i[1]) && C.push({
      value: i[1],
      time: {
        level: 0,
        upperTimeUnit: N,
        lowerTimeUnit: N
      },
      notNice: !0
    }), C;
  }
  var Lw = function (r, e) {
    var t = r.getExtent();
    if (t[0] === t[1] && (t[0] -= ur, t[1] += ur), t[1] === -1 / 0 && t[0] === 1 / 0) {
      var i = new Date();
      t[1] = +new Date(i.getFullYear(), i.getMonth(), i.getDate()), t[0] = t[1] - ur;
    }
    r.setExtent(t[0], t[1]);
    var n = ru(e.splitNumber, 10),
      a = ms(r) / n,
      o = e.minInterval,
      s = e.maxInterval;
    o != null && a < o && (a = o), s != null && a > s && (a = s);
    var l = Np.length,
      u = Math.min(H2(Np, a, 0, l), l - 1),
      f = Np[u][1],
      c = Np[Math.max(u - 1, 0)][0];
    r.setTimeInterval({
      approxInterval: a,
      interval: f,
      minLevelUnit: c
    });
  };
  zt.registerClass(Iw);
  var Pw = Iw;
  var kp = 0,
    zp = 1,
    j2 = 2,
    zw = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this) || this;
        i.type = "log", i.parse = Ka.parse, i.base = t.logBase || 10;
        var n = [],
          a = [],
          o = i._lookup = {
            from: n,
            to: a
          };
        n[kp] = n[zp] = a[kp] = a[zp] = NaN, Ep(i, e.mapperMethods);
        var s = Be(),
          l = t.breakOption,
          u = {
            lookup: o
          };
        return s && s.parseAxisBreakOptionInwardTransform(l, i, {
          noNegative: !0
        }, j2, u), i.powStub = new Ka({
          breakParsed: u.original
        }), i.intervalStub = new Ka({
          breakParsed: u.transformed
        }), Ip(i, i.intervalStub), i;
      }
      return e.prototype.getTicks = function (t) {
        var i = this.base,
          n = this.powStub,
          a = Be(),
          o = this.intervalStub,
          s = o.getExtent(),
          l = n.getExtent(),
          u = {
            lookup: {
              from: s,
              to: l
            }
          };
        return k(o.getTicks(t || {}), function (f) {
          var c = f.value,
            p = Lp(c, i, u),
            h;
          if (a) {
            var v = a.getTicksBreakOutwardTransform(this, f, La(n), this._lookup);
            v && (h = v.vBreak, p = v.tickVal);
          }
          return {
            value: p,
            break: h
          };
        }, this);
      }, e.prototype.getMinorTicks = function (t) {
        return ys(this, t, La(this.powStub), this.intervalStub.getConfig().interval);
      }, e.prototype.getLabel = function (t, i) {
        return this.intervalStub.getLabel(t, i);
      }, e.type = "log", e.mapperMethods = {
        needTransform: function () {
          return !0;
        },
        normalize: function (t) {
          return this.intervalStub.normalize(tu(t, this.base));
        },
        scale: function (t) {
          return Lp(this.intervalStub.scale(t), this.base, null);
        },
        transformIn: function (t, i) {
          return t = tu(t, this.base), i && i.depth === vs ? t : this.intervalStub.transformIn(t, i);
        },
        transformOut: function (t, i) {
          var n = i ? i.depth : null;
          return Rw.depth = n, Nw.lookup = this._lookup, Lp(n === vs ? t : this.intervalStub.transformOut(t, Rw), this.base, Nw);
        },
        contain: function (t) {
          return this.powStub.contain(t);
        },
        setExtent: function (t, i) {
          this.setExtent2(Kt, t, i);
        },
        setExtent2: function (t, i, n) {
          if (!(!Ei(i, n) || i <= 0 || n <= 0)) {
            var a = kw,
              o = kw;
            if (t === Kt) {
              var s = this._lookup;
              a = s.to, o = s.from;
            }
            this.powStub.setExtent2(t, a[kp] = i, a[zp] = n);
            var l = this.base;
            this.intervalStub.setExtent2(t, o[kp] = tu(i, l), o[zp] = tu(n, l));
          }
        },
        getFilter: function () {
          return {
            g: 0
          };
        },
        sanitize: function (t, i) {
          return Ei(i[0], i[1]) && nt(t) && t <= 0 && (t = i[0]), t;
        },
        getDefaultStartValue: function () {
          return 1;
        },
        getExtent: function () {
          return this.powStub.getExtent();
        },
        getExtentUnsafe: function (t, i) {
          return i === null ? this.powStub.getExtentUnsafe(t, null) : this.intervalStub.getExtentUnsafe(t, i);
        }
      }, e;
    }(zt);
  zt.registerClass(zw);
  var Rw = {},
    Nw = {},
    kw = [],
    Uw = zw;
  var Up = {
    value: 1,
    category: 1,
    time: 1,
    log: 1
  };
  var Bw = te();
  function Vp(r) {
    var e = r.get("type");
    return (e == null || !Oe(Up, e) && !zt.getClass(e)) && (e = "value"), e;
  }
  function Fp(r, e, t) {
    var i = Be(),
      n;
    switch (i && (n = Vg(r, e, t)), e) {
      case "category":
        return new Mw({
          ordinalMeta: r.getOrdinalMeta ? r.getOrdinalMeta() : r.getCategories(),
          extent: St()
        });
      case "time":
        return new Pw({
          locale: r.ecModel.getLocaleModel(),
          useUTC: r.ecModel.get("useUTC"),
          breakOption: n
        });
      case "log":
        return new Uw({
          logBase: r.get("logBase"),
          breakOption: n
        });
      case "value":
        return new Ka({
          breakOption: n
        });
      default:
        return new (zt.getClass(e) || Ka)({});
    }
  }
  function Vw(r, e, t) {
    var i = t ? qa(r, null) : r.getExtentUnsafe(Kt, null),
      n = i[0],
      a = i[1];
    return Ei(n, a) ? n === e || a === e ? J2 : n < e && a > e ? Q2 : Bp : Bp;
  }
  var Q2 = 1,
    J2 = 2,
    Bp = 3;
  function Fw(r) {
    Bw(r).noOnMyZero = !0;
  }
  function Hw(r) {
    return Bw(r).noOnMyZero;
  }
  function iu(r) {
    var e = r.getLabelModel().get("formatter");
    if (r.type === "time") {
      var t = Vb(e);
      return function (n, a) {
        return r.scale.getFormattedLabel(n, a, t);
      };
    } else {
      if (U(e)) return function (n) {
        var a = r.scale.getLabel(n),
          o = e.replace("{value}", a ?? "");
        return o;
      };
      if (Y(e)) {
        if (r.type === "category") return function (n, a) {
          return e(_s(r, n), n.value - r.scale.getExtent()[0], null);
        };
        var i = Be();
        return function (n, a) {
          var o = null;
          return i && (o = i.makeAxisLabelFormatterParamBreak(o, n.break)), e(_s(r, n), a, o);
        };
      } else return function (n) {
        return r.scale.getLabel(n);
      };
    }
  }
  function _s(r, e) {
    var t = r.scale;
    return Ze(t) ? t.getLabel(e) : e.value;
  }
  function Hp(r) {
    var e = r.get("interval");
    return e ?? "auto";
  }
  function Gw(r) {
    return r.type === "category" && Hp(r.getLabelModel()) === 0;
  }
  function Ww(r, e) {
    var t = {};
    return T(r.mapDimensionsAll(e), function (i) {
      t[Dp(r, i)] = !0;
    }), ne(t);
  }
  function En(r) {
    return r === "middle" || r === "center";
  }
  function ja(r) {
    return r.getShallow("show");
  }
  function Vg(r, e, t) {
    var i = r.get("breaks", !0);
    if (i != null) {
      if (!Be()) return;
      if (!t || !$2(e)) {
        if (0) var n;
        return;
      }
      return i;
    }
  }
  function $2(r) {
    return r !== "category";
  }
  function Gp(r, e, t, i, n, a) {
    var o = mi(r),
      s = o ? r.intervalStub : r;
    if (s.setExtent(i[0], i[1]), o) {
      var l = r.powStub,
        u = {
          depth: vs
        },
        f = r.transformOut(i[0], u),
        c = r.transformOut(i[1], u),
        p = Cw(t, i);
      e[0] && !p[0] && (f = n[0]), e[1] && !p[1] && (c = n[1]), l.setExtent(f, c);
    }
    s.setConfig(a);
  }
  function Xi(r, e) {
    return Ze(r) ? r.getRawOrdinalNumber(e.value) : e.value;
  }
  function Wp(r, e) {
    return Ze(r) && !!e.get("boundaryGap");
  }
  var Yp = function () {
    function r() {}
    return r.prototype.needIncludeZero = function () {
      return !this.option.scale;
    }, r.prototype.getCoordSysModel = function () {}, r;
  }();
  var ek = Io(),
    Xp = "|&",
    xs = te(),
    Zp = -2,
    Yw = -1,
    tk = te();
  function Xw(r, e) {
    var t = r.model,
      i = xs(Wa(t.ecModel)).keyed,
      n = i && i.get(e);
    return n && n.get(t.uid);
  }
  function Zw(r, e) {
    return jw(Xw(r, e));
  }
  function qw(r, e) {
    var t = [];
    return Kw(r.model.ecModel, function (i) {
      for (var n = 0; n < e.length; n++) e[n] && i.serByIdx[e[n].seriesIndex] && t.push(jw(i));
    }), t;
  }
  function Kw(r, e) {
    var t = xs(Wa(r)).keyed;
    t && t.each(function (i, n) {
      i.each(function (a, o) {
        e(a, n, o);
      });
    });
  }
  function jw(r) {
    return {
      liPosMinGap: r ? r.liPosMinGap : void 0
    };
  }
  function Qw(r, e) {
    var t = r.model.ecModel,
      i = xs(Wa(t)).axSer;
    i && qp(t, i.get(r.model.uid), e);
  }
  function Wg(r, e, t) {
    var i = Xw(r, e);
    i && qp(r.model.ecModel, i.sers, t);
  }
  function qp(r, e, t) {
    if (e) for (var i = 0; i < e.length; i++) {
      var n = e[i];
      r.isSeriesFiltered(n) || t(n);
    }
  }
  function Jw(r, e, t) {
    var i = xs(Wa(r)).keyed,
      n = i && i.get(e);
    n && n.each(function (a) {
      t(a.axis);
    });
  }
  function Yg(r, e) {
    var t = r.model,
      i = xs(Wa(t.ecModel)).keys;
    i && T(i.get(t.uid), function (n) {
      if (0) var a;
      e(n);
    });
  }
  function rk(r) {
    var e = tk(ap(r)),
      t = e.keyed || (e.keyed = H());
    Kw(r, function (i, n, a) {
      var o = t.get(n) || t.set(n, H()),
        s = o.get(a) || o.set(a, {});
      i.metrics.liPosMinGap && eC.liPosMinGap(r, i, s);
    });
  }
  function $w(r, e) {
    eC[r] = e;
  }
  var eC = {};
  function Xg(r, e, t) {
    if (r) {
      var i = e.ecModel,
        n = xs(Wa(i)),
        a = r.model.uid;
      if (0) var o, s;
      var l = n.axSer || (n.axSer = H()),
        u = l.get(a) || l.set(a, []);
      if (0) var f;
      u.push(e);
      var c = e.subType,
        p = e.getBaseAxis() === r,
        h = Gg.get(Hg(c, p, t)) || Gg.get(Hg(c, p, null));
      if (h) {
        var v = n.keyed || (n.keyed = H()),
          d = n.keys || (n.keys = H()),
          g = h.key,
          m = v.get(g) || v.set(g, H()),
          y = m.get(a);
        y || (y = m.set(a, {
          axis: r,
          sers: [],
          serByIdx: []
        }), y.metrics = h.getMetrics(r), (d.get(a) || d.set(a, [])).push(g)), y.sers.push(e), y.serByIdx[e.seriesIndex] = e;
      }
    }
  }
  function Hg(r, e, t) {
    return r + Xp + G(e, !0) + Xp + (t || "");
  }
  function tC(r, e) {
    var t = Hg(e.seriesType, e.baseAxis, e.coordSysType);
    Gg.set(t, e), ek(r, function () {
      r.registerProcessor(r.PRIORITY.PROCESSOR.AXIS_STATISTICS, {
        overallReset: rk
      });
    });
  }
  var Gg = H();
  var ik = te(),
    nC = 1,
    aC = 2,
    nk = 3,
    oC = function () {
      function r(e, t, i, n, a) {
        var o = Ze(e),
          s = o ? t.getCategories().length : null,
          l;
        if (o) {
          var u = t.getCategories(!0);
          l = u && !u.length;
        }
        var f = i.slice();
        (gs(e) || mi(e) || di(e)) && (od(f, nu(e, t.get("dataMin", !0))), sd(f, nu(e, t.get("dataMax", !0)))), Ox(f) || (f[0] = f[1] = NaN);
        var c = [],
          p = [!1, !1],
          h = t.get("min", !0);
        h === "dataMin" ? (c[0] = f[0], p[0] = !0) : (c[0] = nu(e, Y(h) ? h({
          min: f[0],
          max: f[1]
        }) : h), p[0] = c[0] != null);
        var v = t.get("max", !0);
        v === "dataMax" ? (c[1] = f[1], p[1] = !0) : (c[1] = nu(e, Y(v) ? v({
          min: f[0],
          max: f[1]
        }) : v), p[1] = c[1] != null);
        var d = ak(e, t),
          g = o ? null : f[1] - f[0] || Math.abs(f[0]);
        c[0] == null && (c[0] = o ? l ? f[0] : s ? 0 : NaN : f[0] - d[0] * g), c[1] == null && (c[1] = o ? l ? f[1] : s ? s - 1 : NaN : f[1] + d[1] * g), !Vr(c[0]) && (c[0] = NaN), !Vr(c[1]) && (c[1] = NaN);
        var m = l || er(c[0]) || er(c[1]) || o && !s,
          y = gs(e),
          _ = y && t.needIncludeZero && t.needIncludeZero();
        _ && (c[0] > 0 && c[1] > 0 && !p[0] && (c[0] = 0), c[0] < 0 && c[1] < 0 && !p[1] && (c[1] = 0));
        var x = !1;
        c[0] > c[1] && (c.reverse(), x = !0);
        var S = nu(e, t.get("startValue", !0)),
          b = S != null;
        !nt(S) && n && (S = e.getDefaultStartValue ? e.getDefaultStartValue() : 0), nt(S) && (b || !y || _) && (S < c[0] && !p[0] ? (c[0] = S, p[0] = !0) : S > c[1] && !p[1] && (c[1] = S, p[1] = !0));
        var w = this._i = {
          scale: e,
          dataMM: f,
          noZoomEffMM: c,
          zoomMM: [],
          fixMM: p,
          zoomFixMM: [!1, !1],
          startValue: S,
          isBlank: m,
          incl0: _,
          tggAxInv: x,
          ctnShp: a
        };
        rC(w, c);
      }
      return r.prototype.makeNoZoom = function () {
        return this._i.noZoomEffMM.slice();
      }, r.prototype.makeFinal = function () {
        var e = this._i,
          t = e.zoomMM,
          i = e.noZoomEffMM,
          n = e.zoomFixMM,
          a = e.fixMM,
          o = {
            fixMM: a,
            zoomFixMM: n,
            isBlank: e.isBlank,
            incl0: e.incl0,
            tggAxInv: e.tggAxInv,
            ctnShp: e.ctnShp,
            effMM: i.slice()
          },
          s = o.effMM;
        return t[0] != null && (s[0] = t[0], a[0] = n[0] = !0), t[1] != null && (s[1] = t[1], a[1] = n[1] = !0), rC(e, s), o;
      }, r.prototype.makeRenderInfo = function () {
        return {
          startValue: this._i.startValue
        };
      }, r.prototype.setZoomMM = function (e, t) {
        this._i.zoomMM[e] = t;
      }, r;
    }();
  function rC(r, e) {
    var t = r.scale,
      i = r.dataMM;
    t.sanitize && (e[0] = t.sanitize(e[0], i), e[1] = t.sanitize(e[1], i), Eo(e));
  }
  function nu(r, e) {
    return e == null ? null : er(e) ? NaN : r.parse(e);
  }
  function ak(r, e) {
    var t;
    if (Ze(r)) t = [0, 0];else {
      var i = e.get("boundaryGap");
      typeof i == "boolean" && (i = null), t = P(i) ? i : [i, i];
    }
    return [iC(t[0]), iC(t[1])];
  }
  function iC(r) {
    return Ht(typeof r == "boolean" ? 0 : r, 1) || 0;
  }
  function sC(r) {
    var e = ik(r.scale);
    return e.extent || (e.extent = St()), e;
  }
  function lC(r, e) {
    sC(r).dimIdxInCoord = e.get(r.dim);
  }
  function Kp(r, e) {
    var t = r.scale,
      i = r.model,
      n = r.dim;
    t.rawExtentInfo || ok(t, r, n, i, e);
  }
  function ok(r, e, t, i, n) {
    var a = sC(e),
      o = a.extent,
      s = !1;
    Qw(e, function (f) {
      if (f.boxCoordinateSystem) {
        var c = Lc(f).coord,
          p = a.dimIdxInCoord;
        if (p >= 0) {
          if (P(c)) {
            var h = c[p];
            h != null && !P(h) && pl(o, r.parse(h));
          }
        }
      } else if (f.coordinateSystem) {
        var v = f.getData();
        if (v) {
          var d = r.getFilter ? r.getFilter() : null;
          T(Ww(v, t), function (g) {
            Ix(o, v.getApproximateExtent(g, d));
          });
        }
        f.__requireStartValue && f.__requireStartValue(e) && (s = !0);
      }
    });
    var l = lk(r, e, i),
      u = new oC(r, i, o, s, l);
    uC(r, u, n), a.extent = null;
  }
  function sk(r, e) {
    var t = r.scale;
    uC(t, new oC(t, r.model, e, !1, !1), nk);
  }
  function uC(r, e, t) {
    r.rawExtentInfo = e, e.from = t;
  }
  function fC(r, e) {
    Zg.set(r, e);
  }
  var Zg = H();
  function jp(r, e, t, i, n) {
    r.rawExtentInfo || sk({
      scale: r,
      model: e
    }, n || St());
    var a = r.rawExtentInfo.makeFinal(),
      o = a.effMM;
    return r.setExtent(o[0], o[1]), r.setBlank(a.isBlank), i && a.tggAxInv && t && !t.get("legacyMinMaxDontInverseAxis") && (i.inverse = !i.inverse), a;
  }
  function lk(r, e, t) {
    var i = Wp(r, t),
      n = t.get("containShape", !0);
    if (n == null && !i && (n = !0), !n) return !1;
    var a = !1;
    return Yg(e, function (o) {
      a = !!Zg.get(o) || a;
    }), a;
  }
  function cC(r, e, t, i) {
    if (t.ctnShp) {
      var n;
      if (Yg(r, function (s) {
        var l = Zg.get(s);
        if (l) {
          var u = l(r, i);
          u && (n = n || [0, 0], od(n, u[0]), sd(n, u[1]), Fw(r));
        }
      }), !!n) {
        var a = e.getExtent();
        if (Ze(e)) r.onBand || e.setExtent2(hs, Pe(a[0], a[0] + n[0]), he(a[1], a[1] + n[1]));else {
          var o = a.slice();
          t.zoomFixMM[0] || (o[0] = Pe(o[0], e.transformOut(e.transformIn(o[0], null) + n[0], null))), t.zoomFixMM[1] || (o[1] = he(o[1], e.transformOut(e.transformIn(o[1], null) + n[1], null))), (o[0] < a[0] || o[1] > a[1]) && e.setExtent2(hs, o[0], o[1]);
        }
      }
    }
  }
  function pC(r, e) {
    var t = mi(r),
      i = t ? r.intervalStub : r,
      n = e.fixMinMax || [],
      a = t ? r.getExtent() : null,
      o = i.getExtent(),
      s = Pp(o, n, e.rawExtentResult);
    i.setExtent(s[0], s[1]), s = i.getExtent();
    var l = t ? fk(i, e) : uk(i, e),
      u = l.intervalPrecision,
      f = l.interval,
      c = e.userInterval;
    c != null && (l.interval = c, l.intervalPrecision = Zr(c)), n[0] || (s[0] = me(Wt(s[0] / f) * f, u)), n[1] || (s[1] = me(ei(s[1] / f) * f, u)), c != null && (l.niceExtent = s.slice()), Gp(r, n, o, s, a, l);
  }
  function uk(r, e) {
    var t = ru(e.splitNumber, 5),
      i = ms(r),
      n = e.minInterval,
      a = e.maxInterval,
      o = Mi(i / t, !0);
    n != null && o < n && (o = n), a != null && o > a && (o = a);
    var s = Zr(o),
      l = r.getExtent(),
      u = [me(ei(l[0] / o) * o, s), me(Wt(l[1] / o) * o, s)];
    return {
      interval: o,
      intervalPrecision: s,
      niceExtent: u
    };
  }
  function fk(r, e) {
    var t = ru(e.splitNumber, 10),
      i = r.getExtent(),
      n = ms(r),
      a = he(Co(n), 1),
      o = t / n * a;
    o <= .5 && (a *= 10);
    var s = Zr(a),
      l = [me(ei(i[0] / a) * a, s), me(Wt(i[1] / a) * a, s)];
    return {
      intervalPrecision: s,
      interval: a,
      niceExtent: l
    };
  }
  function qg(r) {
    var e = r.scale,
      t = r.model,
      i = t.axis,
      n = t.ecModel;
    Kg(e, t, i, n, null);
  }
  function Kg(r, e, t, i, n) {
    var a = jp(r, e, i, t, n),
      o = gs(r) || di(r);
    ck(r, {
      splitNumber: e.get("splitNumber"),
      fixMinMax: a.fixMM,
      userInterval: e.get("interval"),
      minInterval: o ? e.get("minInterval") : null,
      maxInterval: o ? e.get("maxInterval") : null,
      rawExtentResult: a
    }), t && i && cC(t, r, a, i);
  }
  function ck(r, e) {
    pk[r.type](r, e);
  }
  var pk = {
    interval: pC,
    log: pC,
    time: Lw,
    ordinal: De
  };
  function hk(r) {
    return vi(null, r);
  }
  var vk = {
    isDimensionStacked: Xr,
    enableDataStack: Mp,
    getStackedDimension: Dp
  };
  function dk(r, e) {
    var t = e;
    e instanceof Ce || (t = new Ce(e));
    var i = Vp(t),
      n = Fp(t, i, !1);
    return r[1] < r[0] && (r = r.slice().reverse()), Kg(n, t, null, null, r), n;
  }
  function mk(r) {
    ht(r, Yp);
  }
  function gk(r, e) {
    return e = e || {}, ot(r, null, null, e.state !== "normal");
  }
  var hC = [],
    yk = {
      registerPreprocessor: xp,
      registerProcessor: Sp,
      registerPostInit: Ag,
      registerPostUpdate: Mg,
      registerUpdateLifecycle: Zl,
      registerAction: hi,
      registerCoordinateSystem: Dg,
      registerLayout: Eg,
      registerVisual: Wi,
      registerTransform: Lg,
      registerLoading: bp,
      registerMap: Og,
      registerImpl: x1,
      PRIORITY: Sg,
      ComponentModel: ye,
      ComponentView: Ve,
      SeriesModel: bt,
      ChartView: ct,
      registerComponentModel: function (r) {
        ye.registerClass(r);
      },
      registerComponentView: function (r) {
        Ve.registerClass(r);
      },
      registerSeriesModel: function (r) {
        bt.registerClass(r);
      },
      registerChartView: function (r) {
        ct.registerClass(r);
      },
      registerCustomSeries: function (r, e) {
        ip(r, e);
      },
      registerSubTypeDefaulter: function (r, e) {
        ye.registerSubTypeDefaulter(r, e);
      },
      registerPainter: function (r, e) {
        Kv(r, e);
      }
    };
  function tt(r) {
    if (P(r)) {
      T(r, function (e) {
        tt(e);
      });
      return;
    }
    ae(hC, r) >= 0 || (hC.push(r), Y(r) && (r = {
      install: r
    }), r.install(yk));
  }
  var _k = 1e-8;
  function vC(r, e) {
    return Math.abs(r - e) < _k;
  }
  function Qg(r, e, t) {
    var i = 0,
      n = r[0];
    if (!n) return !1;
    for (var a = 1; a < r.length; a++) {
      var o = r[a];
      i += Tr(n[0], n[1], o[0], o[1], e, t), n = o;
    }
    var s = r[0];
    return (!vC(n[0], s[0]) || !vC(n[1], s[1])) && (i += Tr(n[0], n[1], s[0], s[1], e, t)), i !== 0;
  }
  var Sk = [];
  function Jg(r, e) {
    for (var t = 0; t < r.length; t++) je(r[t], r[t], e);
  }
  function dC(r, e, t, i) {
    for (var n = 0; n < r.length; n++) {
      var a = r[n];
      i && (a = i.project(a)), a && isFinite(a[0]) && isFinite(a[1]) && (vr(e, e, a), dr(t, t, a));
    }
  }
  function bk(r) {
    for (var e = 0, t = 0, i = 0, n = r.length, a = r[n - 1][0], o = r[n - 1][1], s = 0; s < n; s++) {
      var l = r[s][0],
        u = r[s][1],
        f = a * u - l * o;
      e += f, t += (a + l) * f, i += (o + u) * f, a = l, o = u;
    }
    return e ? [t / e / 3, i / e / 3, e] : [r[0][0] || 0, r[0][1] || 0];
  }
  var mC = function () {
    function r(e) {
      this.name = e;
    }
    return r.prototype.setCenter = function (e) {
      this._center = e;
    }, r.prototype.getCenter = function () {
      var e = this._center;
      return e || (e = this._center = this.calcCenter()), e;
    }, r;
  }();
  var $g = function () {
    function r(e, t) {
      this.type = "polygon", this.exterior = e, this.interiors = t;
    }
    return r;
  }();
  var ey = function () {
    function r(e) {
      this.type = "linestring", this.points = e;
    }
    return r;
  }();
  var gC = function (r) {
    L(e, r);
    function e(t, i, n) {
      var a = r.call(this, t) || this;
      return a.type = "geoJSON", a.geometries = i, a._center = n && [n[0], n[1]], a;
    }
    return e.prototype.calcCenter = function () {
      for (var t = this.geometries, i, n = 0, a = 0; a < t.length; a++) {
        var o = t[a],
          s = o.exterior,
          l = s && s.length;
        l > n && (i = o, n = l);
      }
      if (i) return bk(i.exterior);
      var u = this.getBoundingRect();
      return [u.x + u.width / 2, u.y + u.height / 2];
    }, e.prototype.getBoundingRect = function (t) {
      var i = this._rect;
      if (i && !t) return i;
      var n = [1 / 0, 1 / 0],
        a = [-1 / 0, -1 / 0],
        o = this.geometries;
      return T(o, function (s) {
        s.type === "polygon" ? dC(s.exterior, n, a, t) : T(s.points, function (l) {
          dC(l, n, a, t);
        });
      }), isFinite(n[0]) && isFinite(n[1]) && isFinite(a[0]) && isFinite(a[1]) || (n[0] = n[1] = a[0] = a[1] = 0), i = new oe(n[0], n[1], a[0] - n[0], a[1] - n[1]), t || (this._rect = i), i;
    }, e.prototype.contain = function (t) {
      var i = this.getBoundingRect(),
        n = this.geometries;
      if (!i.contain(t[0], t[1])) return !1;
      e: for (var a = 0, o = n.length; a < o; a++) {
        var s = n[a];
        if (s.type === "polygon") {
          var l = s.exterior,
            u = s.interiors;
          if (Qg(l, t[0], t[1])) {
            for (var f = 0; f < (u ? u.length : 0); f++) if (Qg(u[f], t[0], t[1])) continue e;
            return !0;
          }
        }
      }
      return !1;
    }, e.prototype.transformTo = function (t, i, n, a) {
      var o = this.getBoundingRect(),
        s = o.width / o.height;
      n ? a || (a = n / s) : n = s * a;
      for (var l = new oe(t, i, n, a), u = o.calculateTransform(l), f = this.geometries, c = 0; c < f.length; c++) {
        var p = f[c];
        p.type === "polygon" ? (Jg(p.exterior, u), T(p.interiors, function (h) {
          Jg(h, u);
        })) : T(p.points, function (h) {
          Jg(h, u);
        });
      }
      o = this._rect, o.copy(l), this._center = [o.x + o.width / 2, o.y + o.height / 2];
    }, e.prototype.cloneShallow = function (t) {
      t == null && (t = this.name);
      var i = new e(t, this.geometries, this._center);
      return i._rect = this._rect, i.transformTo = null, i;
    }, e;
  }(mC);
  var a8 = function (r) {
    L(e, r);
    function e(t, i) {
      var n = r.call(this, t) || this;
      return n.type = "geoSVG", n._elOnlyForCalculate = i, n;
    }
    return e.prototype.calcCenter = function () {
      for (var t = this._elOnlyForCalculate, i = t.getBoundingRect(), n = [i.x + i.width / 2, i.y + i.height / 2], a = mr(Sk), o = t; o && !o.isGeoSVGGraphicRoot;) Nr(a, o.getLocalTransform(), a), o = o.parent;
      return tr(a, a), je(n, n, a), n;
    }, e;
  }(mC);
  function Tk(r) {
    if (!r.UTF8Encoding) return r;
    var e = r,
      t = e.UTF8Scale;
    t == null && (t = 1024);
    var i = e.features;
    return T(i, function (n) {
      var a = n.geometry,
        o = a.encodeOffsets,
        s = a.coordinates;
      if (o) switch (a.type) {
        case "LineString":
          a.coordinates = yC(s, o, t);
          break;
        case "Polygon":
          ty(s, o, t);
          break;
        case "MultiLineString":
          ty(s, o, t);
          break;
        case "MultiPolygon":
          T(s, function (l, u) {
            return ty(l, o[u], t);
          });
      }
    }), e.UTF8Encoding = !1, e;
  }
  function ty(r, e, t) {
    for (var i = 0; i < r.length; i++) r[i] = yC(r[i], e[i], t);
  }
  function yC(r, e, t) {
    for (var i = [], n = e[0], a = e[1], o = 0; o < r.length; o += 2) {
      var s = r.charCodeAt(o) - 64,
        l = r.charCodeAt(o + 1) - 64;
      s = s >> 1 ^ -(s & 1), l = l >> 1 ^ -(l & 1), s += n, l += a, n = s, a = l, i.push([s / t, l / t]);
    }
    return i;
  }
  function Qp(r, e) {
    return r = Tk(r), k(Ae(r.features, function (t) {
      return t.geometry && t.properties && t.geometry.coordinates.length > 0;
    }), function (t) {
      var i = t.properties,
        n = t.geometry,
        a = [];
      switch (n.type) {
        case "Polygon":
          var o = n.coordinates;
          a.push(new $g(o[0], o.slice(1)));
          break;
        case "MultiPolygon":
          T(n.coordinates, function (l) {
            l[0] && a.push(new $g(l[0], l.slice(1)));
          });
          break;
        case "LineString":
          a.push(new ey([n.coordinates]));
          break;
        case "MultiLineString":
          a.push(new ey(n.coordinates));
      }
      var s = new gC(i[e || "name"], a, i.cp);
      return s.properties = i, s;
    });
  }
  var ry = {};
  $t(ry, {
    MAX_SAFE_INTEGER: () => nl,
    asc: () => it,
    getPercentWithPrecision: () => vx,
    getPixelPrecision: () => hx,
    getPrecision: () => ir,
    getPrecisionSafe: () => Jv,
    isNumeric: () => sl,
    isRadianAroundZero: () => oa,
    linearMap: () => be,
    nice: () => Mi,
    numericToNumber: () => _r,
    parseDate: () => It,
    parsePercent: () => ze,
    quantile: () => dx,
    quantity: () => Co,
    quantityExponent: () => Ao,
    reformIntervals: () => ol,
    remRadian: () => al,
    round: () => px
  });
  var iy = {};
  $t(iy, {
    format: () => Ui,
    parse: () => It,
    roundTime: () => jo
  });
  var ny = {};
  $t(ny, {
    Arc: () => ba,
    BezierCurve: () => El,
    BoundingRect: () => oe,
    Circle: () => _a,
    CompoundPath: () => Bo,
    Ellipse: () => Cl,
    Group: () => ge,
    Image: () => We,
    IncrementalDisplayable: () => ac,
    Line: () => sr,
    LinearGradient: () => yn,
    Polygon: () => Ri,
    Polyline: () => Sa,
    RadialGradient: () => ec,
    Rect: () => fe,
    Ring: () => Dl,
    Sector: () => ci,
    Text: () => Se,
    clipPointsByRect: () => lm,
    clipRectByRect: () => um,
    createIcon: () => Ea,
    extendPath: () => nm,
    extendShape: () => im,
    getShapeClass: () => am,
    getTransform: () => ki,
    initProps: () => Mt,
    makeImage: () => Ol,
    makePath: () => Ho,
    mergePath: () => om,
    registerShape: () => lr,
    resizePath: () => lc,
    updateProps: () => Ye
  });
  var ay = {};
  $t(ay, {
    addCommas: () => Pl,
    capitalFirst: () => Zb,
    encodeHTML: () => Qe,
    formatTime: () => Xb,
    formatTpl: () => Jo,
    getTextRect: () => Mm,
    getTooltipMarker: () => Dc,
    normalizeCssArray: () => Mr,
    toCamelCase: () => Qo,
    truncateText: () => pd
  });
  var oy = {};
  $t(oy, {
    bind: () => W,
    clone: () => Z,
    curry: () => Te,
    defaults: () => ie,
    each: () => T,
    extend: () => R,
    filter: () => Ae,
    indexOf: () => ae,
    inherits: () => ks,
    isArray: () => P,
    isFunction: () => Y,
    isObject: () => V,
    isString: () => U,
    map: () => k,
    merge: () => ue,
    reduce: () => wt
  });
  var wk = te(),
    au = te(),
    jt = {
      estimate: 1,
      determine: 2
    };
  function Ss(r) {
    return {
      out: {
        noPxChangeTryDetermine: []
      },
      kind: r
    };
  }
  function _C(r, e) {
    var t = r.getLabelModel().get("customValues");
    if (t) {
      var i = r.scale;
      return {
        labels: k(SC(t, i), function (n, a) {
          return {
            formattedLabel: iu(r)(n, a),
            rawLabel: i.getLabel(n),
            tick: n
          };
        })
      };
    }
    return r.type === "category" ? Ck(r, e) : Mk(r);
  }
  function xC(r, e, t) {
    var i = r.scale,
      n = r.getTickModel().get("customValues");
    return n ? {
      ticks: SC(n, i)
    } : r.type === "category" ? Ak(r, e) : {
      ticks: i.getTicks(t)
    };
  }
  function SC(r, e) {
    var t = e.getExtent(),
      i = [];
    return T(r, function (n) {
      n = e.parse(n), n >= t[0] && n <= t[1] && i.push(n);
    }), Oo(i, Px, null), it(i), k(i, function (n) {
      return {
        value: n
      };
    });
  }
  function Ck(r, e) {
    var t = r.getLabelModel(),
      i = bC(r, t, e);
    return !t.get("show") || r.scale.isBlank() ? {
      labels: []
    } : i;
  }
  function bC(r, e, t) {
    var i = Ek(r),
      n = Hp(e),
      a = t.kind === jt.estimate;
    if (!a) {
      var o = wC(i, n);
      if (o) return o;
    }
    var s, l;
    Y(n) ? s = Jp(r, n, !1) : (l = n === "auto" ? Ik(r, t) : n, s = Jp(r, l, !1));
    var u = {
      labels: s,
      labelCategoryInterval: l
    };
    return a ? t.out.noPxChangeTryDetermine.push(function () {
      return sy(i, n, u), !0;
    }) : sy(i, n, u), u;
  }
  function Ak(r, e) {
    var t = Dk(r),
      i = Hp(e),
      n = wC(t, i);
    if (n) return n;
    var a, o;
    if ((!e.get("show") || r.scale.isBlank()) && (a = []), Y(i)) a = Jp(r, i, !0);else if (i === "auto") {
      var s = bC(r, r.getLabelModel(), Ss(jt.determine));
      o = s.labelCategoryInterval, a = k(s.labels, function (l) {
        return l.tick;
      });
    } else o = i, a = Jp(r, o, !0);
    return sy(t, i, {
      ticks: a,
      tickCategoryInterval: o
    });
  }
  function Mk(r) {
    var e = r.scale.getTicks(),
      t = iu(r);
    return {
      labels: k(e, function (i, n) {
        return {
          formattedLabel: t(i, n),
          rawLabel: r.scale.getLabel(i),
          tick: i
        };
      })
    };
  }
  var Dk = TC("axisTick"),
    Ek = TC("axisLabel");
  function TC(r) {
    return function (t) {
      return au(t)[r] || (au(t)[r] = {
        list: []
      });
    };
  }
  function wC(r, e) {
    for (var t = 0; t < r.list.length; t++) if (r.list[t].key === e) return r.list[t].value;
  }
  function sy(r, e, t) {
    return r.list.push({
      key: e,
      value: t
    }), t;
  }
  function Ik(r, e) {
    if (e.kind === jt.estimate) {
      var t = r.calculateCategoryInterval(e);
      return e.out.noPxChangeTryDetermine.push(function () {
        return au(r).autoInterval = t, !0;
      }), t;
    }
    var i = au(r).autoInterval;
    return i ?? (au(r).autoInterval = r.calculateCategoryInterval(e));
  }
  function CC(r, e) {
    var t = e.kind,
      i = Lk(r),
      n = iu(r),
      a = (i.axisRotate - i.labelRotate) / 180 * Math.PI,
      o = r.scale,
      s = o.getExtent(),
      l = o.count();
    if (s[1] - s[0] < 1) return 0;
    var u = 1,
      f = 40;
    l > f && (u = Math.max(1, Math.floor(l / f)));
    for (var c = s[0], p = r.dataToCoord(c + 1) - r.dataToCoord(c), h = Math.abs(p * Math.cos(a)), v = Math.abs(p * Math.sin(a)), d = 0, g = 0; c <= s[1]; c += u) {
      var m = 0,
        y = 0,
        _ = _f(n({
          value: c
        }), i.font, "center", "top");
      m = _.width * 1.3, y = _.height * 1.3, d = Math.max(d, m, 7), g = Math.max(g, y, 7);
    }
    var x = d / h,
      S = g / v;
    isNaN(x) && (x = 1 / 0), isNaN(S) && (S = 1 / 0);
    var b = Math.max(0, Math.floor(Math.min(x, S)));
    if (t === jt.estimate) return e.out.noPxChangeTryDetermine.push(W(Ok, null, r, b, l)), b;
    var w = AC(r, b, l);
    return w ?? b;
  }
  function Ok(r, e, t) {
    return AC(r, e, t) == null;
  }
  function AC(r, e, t) {
    var i = wk(r.model),
      n = r.getExtent(),
      a = i.lastAutoInterval,
      o = i.lastTickCount;
    if (a != null && o != null && Math.abs(a - e) <= 1 && Math.abs(o - t) <= 1 && a > e && i.axisExtent0 === n[0] && i.axisExtent1 === n[1]) return a;
    i.lastTickCount = t, i.lastAutoInterval = e, i.axisExtent0 = n[0], i.axisExtent1 = n[1];
  }
  function Lk(r) {
    var e = r.getLabelModel();
    return {
      axisRotate: r.getRotate ? r.getRotate() : r.isHorizontal && !r.isHorizontal() ? 90 : 0,
      labelRotate: e.get("rotate") || 0,
      font: e.getFont()
    };
  }
  function Jp(r, e, t) {
    var i = iu(r),
      n = r.scale,
      a = [],
      o = Y(e);
    return Rp(n, o ? 0 : e, function (s, l) {
      var u = n.getLabel(s);
      if (o) {
        var f = !!e(s.value, u);
        if (s.offInterval = !f, !f && !l) return;
      }
      a.push(t ? s : {
        formattedLabel: i(s),
        rawLabel: u,
        tick: s
      });
    }), a;
  }
  var Pk = .8;
  function Qt(r, e) {
    e = e || {};
    var t = {
        w: NaN,
        w2: NaN
      },
      i = r.scale,
      n = e.fromStat,
      a = e.min,
      o = Tw(i);
    nt(o) || (o = NaN);
    var s = r.getExtent(),
      l = Ie(s[1] - s[0]);
    return Ze(i) ? Rk(t, r, o, l) : n ? Nk(t, r, o, l, n) : a == null, a != null && (t.w = nt(t.w) ? he(a, t.w) : a), t;
  }
  function Rk(r, e, t, i) {
    var n = e.onBand,
      a = t + (n ? 1 : 0);
    a === 0 && (a = 1), r.w = i / a, !n && t && i && (r.w2 = r.w * t / i);
  }
  function Nk(r, e, t, i, n) {
    var a = !1,
      o = -1 / 0;
    T(n.key ? [Zw(e, n.key)] : qw(e, n.sers || []), function (s) {
      var l = s.liPosMinGap;
      l != null && (l > 0 ? (l > o && (o = l), a = !1) : l === Zp && (a = !0));
    }), nt(t) && t > 0 && nt(o) ? (r.w = i / t * o, r.w2 = o) : a && (r.w = i * Pk, r.w2 = r.w * t / i);
  }
  var MC = [0, 1],
    kk = function () {
      function r(e, t, i) {
        this.onBand = !1, this.inverse = !1, this.dim = e, this.scale = t, this._extent = i || [0, 0];
      }
      return r.prototype.contain = function (e) {
        var t = this._extent,
          i = Math.min(t[0], t[1]),
          n = Math.max(t[0], t[1]);
        return e >= i && e <= n;
      }, r.prototype.containData = function (e) {
        return this.scale.contain(this.scale.parse(e));
      }, r.prototype.getExtent = function () {
        return this._extent.slice();
      }, r.prototype.setExtent = function (e, t) {
        var i = this._extent;
        i[0] = e, i[1] = t;
      }, r.prototype.dataToCoord = function (e, t) {
        var i = this.scale;
        return e = i.normalize(i.parse(e)), be(e, MC, DC(this), t);
      }, r.prototype.coordToData = function (e, t) {
        var i = be(e, DC(this), MC, t);
        return this.scale.scale(i);
      }, r.prototype.pointToData = function (e, t) {}, r.prototype.getTicksCoords = function (e) {
        e = e || {};
        var t = e.tickModel || this.getTickModel(),
          i = xC(this, t, {
            breakTicks: e.breakTicks,
            pruneByBreak: e.pruneByBreak
          }),
          n = k(i.ticks, function (s) {
            return {
              coord: this.dataToCoord(Xi(this.scale, s)),
              tick: s
            };
          }, this),
          a = t.get("alignWithLabel"),
          o = zk(this, n, a);
        return k(n, function (s) {
          return {
            coord: s.coord,
            tickValue: s.tick.value,
            onBand: o
          };
        });
      }, r.prototype.getMinorTicksCoords = function () {
        if (Ze(this.scale)) return [];
        var e = this.model.getModel("minorTick"),
          t = e.get("splitNumber");
        t > 0 && t < 100 || (t = 5);
        var i = this.scale.getMinorTicks(t),
          n = k(i, function (a) {
            return k(a, function (o) {
              return {
                coord: this.dataToCoord(o),
                tickValue: o
              };
            }, this);
          }, this);
        return n;
      }, r.prototype.getViewLabels = function (e) {
        return e = e || Ss(jt.determine), _C(this, e).labels;
      }, r.prototype.getLabelModel = function () {
        return this.model.getModel("axisLabel");
      }, r.prototype.getTickModel = function () {
        return this.model.getModel("axisTick");
      }, r.prototype.getBandWidth = function () {
        return Qt(this, {
          min: 1
        }).w;
      }, r.prototype.calculateCategoryInterval = function (e) {
        return e = e || Ss(jt.determine), CC(this, e);
      }, r;
    }();
  function DC(r) {
    var e = r.getExtent();
    if (r.onBand) {
      var t = e[1] - e[0],
        i = t / r.scale.count() / 2;
      e[0] += i, e[1] -= i;
    }
    return e;
  }
  function zk(r, e, t) {
    var i = e.length;
    if (!r.onBand || t || !i) return !1;
    var n = Qt(r).w;
    if (!n) return !1;
    T(e, function (s) {
      s.coord -= n / 2;
    });
    var a = r.scale.getExtent(),
      o = e[i - 1];
    return o.tick.offInterval && e.pop(), e.push({
      coord: o.coord + n,
      tick: {
        value: a[1] + 1
      }
    }), !0;
  }
  var $p = kk;
  function Uk(r) {
    var e = ye.extend(r);
    return ye.registerClass(e), e;
  }
  function Bk(r) {
    var e = Ve.extend(r);
    return Ve.registerClass(e), e;
  }
  function Vk(r) {
    var e = bt.extend(r);
    return bt.registerClass(e), e;
  }
  function Fk(r) {
    var e = ct.extend(r);
    return ct.registerClass(e), e;
  }
  var EC = ["label", "labelLine", "layoutOption", "priority", "defaultAttr", "marginForce", "minMarginForce", "marginDefault", "suggestIgnore"],
    Hk = 1,
    eh = 2,
    OC = Hk | eh;
  function ou(r, e, t) {
    t = t || OC, e ? r.dirty |= t : r.dirty &= ~t;
  }
  function LC(r, e) {
    return e = e || OC, r.dirty == null || !!(r.dirty & e);
  }
  function qr(r) {
    if (r) return LC(r) && Gk(r, r.label, r), r;
  }
  function Gk(r, e, t) {
    var i = e.getComputedTransform();
    r.transform = fc(r.transform, i);
    var n = r.localRect = Yo(r.localRect, e.getBoundingRect()),
      a = e.style,
      o = a.margin,
      s = t && t.marginForce,
      l = t && t.minMarginForce,
      u = t && t.marginDefault,
      f = a.__marginType;
    f == null && u && (o = u, f = Ia.textMargin);
    for (var c = 0; c < 4; c++) ly[c] = f === Ia.minMargin && l && l[c] != null ? l[c] : s && s[c] != null ? s[c] : o ? o[c] : 0;
    f === Ia.textMargin && Go(n, ly, !1, !1);
    var p = r.rect = Yo(r.rect, n);
    return i && p.applyTransform(i), f === Ia.minMargin && Go(p, ly, !1, !1), r.axisAligned = uc(i), (r.label = r.label || {}).ignore = e.ignore, ou(r, !1), ou(r, !0, eh), r;
  }
  var ly = [0, 0, 0, 0];
  function PC(r, e, t) {
    return r.transform = fc(r.transform, t), r.localRect = Yo(r.localRect, e), r.rect = Yo(r.rect, e), t && r.rect.applyTransform(t), r.axisAligned = uc(t), r.obb = void 0, (r.label = r.label || {}).ignore = !1, r;
  }
  function RC(r, e) {
    if (r) {
      r.label.x += e.x, r.label.y += e.y, r.label.markRedraw();
      var t = r.transform;
      t && (t[4] += e.x, t[5] += e.y);
      var i = r.rect;
      i && (i.x += e.x, i.y += e.y);
      var n = r.obb;
      n && n.fromBoundingRect(r.localRect, t);
    }
  }
  function uy(r, e) {
    for (var t = 0; t < EC.length; t++) {
      var i = EC[t];
      r[i] == null && (r[i] = e[i]);
    }
    return qr(r);
  }
  function IC(r) {
    var e = r.obb;
    return (!e || LC(r, eh)) && (r.obb = e = e || new nc(), e.fromBoundingRect(r.localRect, r.transform), ou(r, !1, eh)), e;
  }
  function NC(r) {
    var e = [];
    r.sort(function (u, f) {
      return (f.suggestIgnore ? 1 : 0) - (u.suggestIgnore ? 1 : 0) || f.priority - u.priority;
    });
    function t(u) {
      if (!u.ignore) {
        var f = u.ensureState("emphasis");
        f.ignore == null && (f.ignore = !1);
      }
      u.ignore = !0;
    }
    for (var i = 0; i < r.length; i++) {
      var n = qr(r[i]);
      if (!n.label.ignore) {
        for (var a = n.label, o = n.labelLine, s = !1, l = 0; l < e.length; l++) if (th(n, e[l], null, {
          touchThreshold: .05
        })) {
          s = !0;
          break;
        }
        s ? (t(a), o && t(o)) : e.push(n);
      }
    }
  }
  function th(r, e, t, i) {
    return !r || !e || r.label && r.label.ignore || e.label && e.label.ignore || !r.rect.intersect(e.rect, t, i) ? !1 : r.axisAligned && e.axisAligned ? !0 : IC(r).intersect(IC(e), t, i);
  }
  var Wk = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t.hasSymbolVisual = !0, t;
      }
      return e.prototype.getInitialData = function (t) {
        if (0) var i;
        return vi(null, this, {
          useEncodeDefaulter: !0
        });
      }, e.prototype.getLegendIcon = function (t) {
        var i = new ge(),
          n = et("line", 0, t.itemHeight / 2, t.itemWidth, 0, t.lineStyle.stroke, !1);
        i.add(n), n.setStyle(t.lineStyle);
        var a = this.getData().getVisual("symbol"),
          o = this.getData().getVisual("symbolRotate"),
          s = a === "none" ? "circle" : a,
          l = t.itemHeight * .8,
          u = et(s, (t.itemWidth - l) / 2, (t.itemHeight - l) / 2, l, l, t.itemStyle.fill);
        i.add(u), u.setStyle(t.itemStyle);
        var f = t.iconRotate === "inherit" ? o : t.iconRotate || 0;
        return u.rotation = f * Math.PI / 180, u.setOrigin([t.itemWidth / 2, t.itemHeight / 2]), s.indexOf("empty") > -1 && (u.style.stroke = u.style.fill, u.style.fill = F.color.neutral00, u.style.lineWidth = 2), i;
      }, e.type = "series.line", e.dependencies = ["grid", "polar"], e.defaultOption = {
        z: 3,
        coordinateSystem: "cartesian2d",
        legendHoverLink: !0,
        clip: !0,
        label: {
          position: "top"
        },
        endLabel: {
          show: !1,
          valueAnimation: !0,
          distance: 8
        },
        lineStyle: {
          width: 2,
          type: "solid"
        },
        emphasis: {
          scale: !0
        },
        step: !1,
        smooth: !1,
        smoothMonotone: null,
        symbol: "emptyCircle",
        symbolSize: 6,
        symbolRotate: null,
        showSymbol: !0,
        showAllSymbol: "auto",
        connectNulls: !1,
        sampling: "none",
        animationEasing: "linear",
        progressive: 0,
        hoverLayerThreshold: 1 / 0,
        universalTransition: {
          divideShape: "clone"
        },
        triggerLineEvent: !1,
        triggerEvent: !1
      }, e;
    }(bt),
    kC = Wk;
  function bs(r, e) {
    var t = r.mapDimensionsAll("defaultedLabel"),
      i = t.length;
    if (i === 1) {
      var n = Fi(r, e, t[0]);
      return n != null ? n + "" : null;
    } else if (i) {
      for (var a = [], o = 0; o < t.length; o++) a.push(Fi(r, e, t[o]));
      return a.join(" ");
    }
  }
  function rh(r, e) {
    var t = r.mapDimensionsAll("defaultedLabel");
    if (!P(e)) return e + "";
    for (var i = [], n = 0; n < t.length; n++) {
      var a = r.getDimensionIndex(t[n]);
      a >= 0 && i.push(e[a]);
    }
    return i.join(" ");
  }
  var Yk = function (r) {
    L(e, r);
    function e(t, i, n, a) {
      var o = r.call(this) || this;
      return o.updateData(t, i, n, a), o;
    }
    return e.prototype._createSymbol = function (t, i, n, a, o, s) {
      this.removeAll();
      var l = et(t, -1, -1, 2, 2, null, s);
      l.attr({
        z2: G(o, 100),
        culling: !0,
        scaleX: a[0] / 2,
        scaleY: a[1] / 2
      }), l.drift = Xk, this._symbolType = t, this.add(l);
    }, e.prototype.stopSymbolAnimation = function (t) {
      this.childAt(0).stopAnimation(null, t);
    }, e.prototype.getSymbolType = function () {
      return this._symbolType;
    }, e.prototype.getSymbolPath = function () {
      return this.childAt(0);
    }, e.prototype.highlight = function () {
      ga(this.childAt(0));
    }, e.prototype.downplay = function () {
      ya(this.childAt(0));
    }, e.prototype.setZ = function (t, i) {
      var n = this.childAt(0);
      n.zlevel = t, n.z = i;
    }, e.prototype.setDraggable = function (t, i) {
      var n = this.childAt(0);
      n.draggable = t, n.cursor = !i && t ? "move" : n.cursor;
    }, e.prototype.updateData = function (t, i, n, a) {
      this.silent = !1;
      var o = t.getItemVisual(i, "symbol") || "circle",
        s = t.hostModel,
        l = e.getSymbolSize(t, i),
        u = e.getSymbolZ2(t, i),
        f = o !== this._symbolType,
        c = a && a.disableAnimation;
      if (f) {
        var p = t.getItemVisual(i, "symbolKeepAspect");
        this._createSymbol(o, t, i, l, u, p);
      } else {
        var h = this.childAt(0);
        h.silent = !1;
        var v = {
          scaleX: l[0] / 2,
          scaleY: l[1] / 2
        };
        c ? h.attr(v) : Ye(h, v, s, i), oc(h);
      }
      if (this._updateCommon(t, i, l, n, a), f) {
        var h = this.childAt(0);
        if (!c) {
          var v = {
            scaleX: this._sizeX,
            scaleY: this._sizeY,
            style: {
              opacity: h.style.opacity
            }
          };
          h.scaleX = h.scaleY = 0, h.style.opacity = 0, Mt(h, v, s, i);
        }
      }
      c && this.childAt(0).stopAnimation("leave");
    }, e.prototype._updateCommon = function (t, i, n, a, o) {
      var s = this.childAt(0),
        l = t.hostModel,
        u,
        f,
        c,
        p,
        h,
        v,
        d,
        g,
        m;
      if (a && (u = a.emphasisItemStyle, f = a.blurItemStyle, c = a.selectItemStyle, p = a.focus, h = a.blurScope, d = a.labelStatesModels, g = a.hoverScale, m = a.cursorStyle, v = a.emphasisDisabled), !a || t.hasItemOption) {
        var y = a && a.itemModel ? a.itemModel : t.getItemModel(i),
          _ = y.getModel("emphasis");
        u = _.getModel("itemStyle").getItemStyle(), c = y.getModel(["select", "itemStyle"]).getItemStyle(), f = y.getModel(["blur", "itemStyle"]).getItemStyle(), p = _.get("focus"), h = _.get("blurScope"), v = _.get("disabled"), d = Gr(y), g = _.getShallow("scale"), m = y.getShallow("cursor");
      }
      var x = t.getItemVisual(i, "symbolRotate");
      s.attr("rotation", (x || 0) * Math.PI / 180 || 0);
      var S = op(t.getItemVisual(i, "symbolOffset"), n);
      S && (s.x = S[0], s.y = S[1]), m && s.attr("cursor", m);
      var b = t.getItemVisual(i, "style"),
        w = b.fill;
      if (s instanceof We) {
        var C = s.style;
        s.useStyle(R({
          image: C.image,
          x: C.x,
          y: C.y,
          width: C.width,
          height: C.height
        }, b));
      } else s.__isEmptyBrush ? s.useStyle(R({}, b)) : s.useStyle(b), s.style.decal = null, s.setColor(w, o && o.symbolInnerColor), s.style.strokeNoScale = !0;
      var M = t.getItemVisual(i, "liftZ"),
        A = this._z2;
      M != null ? A == null && (this._z2 = s.z2, s.z2 += M) : A != null && (s.z2 = A, this._z2 = null);
      var D = o && o.useNameLabel;
      pi(s, d, {
        labelFetcher: l,
        labelDataIndex: i,
        defaultText: I,
        inheritColor: w,
        defaultOpacity: b.opacity
      });
      function I(N) {
        return D ? t.getName(N) : bs(t, N);
      }
      this._sizeX = n[0] / 2, this._sizeY = n[1] / 2;
      var E = s.ensureState("emphasis");
      E.style = u, s.ensureState("select").style = c, s.ensureState("blur").style = f;
      var O = g == null || g === !0 ? Math.max(1.1, 3 / this._sizeY) : isFinite(g) && g > 0 ? +g : 1;
      E.scaleX = this._sizeX * O, E.scaleY = this._sizeY * O, this.setSymbolScale(1), Pi(this, p, h, v);
    }, e.prototype.setSymbolScale = function (t) {
      this.scaleX = this.scaleY = t;
    }, e.prototype.fadeOut = function (t, i, n) {
      var a = this.childAt(0),
        o = ve(this).dataIndex,
        s = n && n.animation;
      if (this.silent = a.silent = !0, n && n.fadeLabel) {
        var l = a.getTextContent();
        l && Vo(l, {
          style: {
            opacity: 0
          }
        }, i, {
          dataIndex: o,
          removeOpt: s,
          cb: function () {
            a.removeTextContent();
          }
        });
      } else a.removeTextContent();
      Vo(a, {
        style: {
          opacity: 0
        },
        scaleX: 0,
        scaleY: 0
      }, i, {
        dataIndex: o,
        cb: t,
        removeOpt: s
      });
    }, e.getSymbolSize = function (t, i) {
      return w1(t.getItemVisual(i, "symbolSize"));
    }, e.getSymbolZ2 = function (t, i) {
      return t.getItemVisual(i, "z2");
    }, e;
  }(ge);
  function Xk(r, e) {
    this.parent.drift(r, e);
  }
  var su = Yk;
  function ih(r, e, t, i) {
    return e && !isNaN(e[0]) && !isNaN(e[1]) && !(i && i.isIgnore && i.isIgnore(t)) && !(i && i.clipShape && !i.clipShape.contain(e[0], e[1])) && r.getItemVisual(t, "symbol") !== "none";
  }
  function zC(r) {
    return r != null && !V(r) && (r = {
      isIgnore: r
    }), r || {};
  }
  function UC(r) {
    var e = r.hostModel,
      t = e.getModel("emphasis");
    return {
      emphasisItemStyle: t.getModel("itemStyle").getItemStyle(),
      blurItemStyle: e.getModel(["blur", "itemStyle"]).getItemStyle(),
      selectItemStyle: e.getModel(["select", "itemStyle"]).getItemStyle(),
      focus: t.get("focus"),
      blurScope: t.get("blurScope"),
      emphasisDisabled: t.get("disabled"),
      hoverScale: t.get("scale"),
      labelStatesModels: Gr(e),
      cursorStyle: e.get("cursor")
    };
  }
  function BC(r, e, t, i, n, a, o) {
    var s = new r(e, t, i, n);
    return s.setPosition(a), e.setItemGraphicEl(t, s), o.add(s), s;
  }
  var Zk = function () {
      function r(e) {
        this.group = new ge(), this._SymbolCtor = e || su;
      }
      return r.prototype.updateData = function (e, t) {
        this._progressiveEls = null, t = zC(t);
        var i = this.group,
          n = e.hostModel,
          a = this._data,
          o = this._SymbolCtor,
          s = t.disableAnimation,
          l = this._seriesScope = UC(e),
          u = {
            disableAnimation: s
          },
          f = t.getSymbolPoint || function (c) {
            return e.getItemLayout(c);
          };
        a || i.removeAll(), e.diff(a).add(function (c) {
          var p = f(c);
          ih(e, p, c, t) && BC(o, e, c, l, u, p, i);
        }).update(function (c, p) {
          var h = a.getItemGraphicEl(p),
            v = f(c);
          if (!ih(e, v, c, t)) {
            i.remove(h);
            return;
          }
          var d = e.getItemVisual(c, "symbol") || "circle",
            g = h && h.getSymbolType && h.getSymbolType();
          if (!h || g && g !== d) i.remove(h), h = new o(e, c, l, u), h.setPosition(v);else {
            h.updateData(e, c, l, u);
            var m = {
              x: v[0],
              y: v[1]
            };
            s ? h.attr(m) : Ye(h, m, n);
          }
          i.add(h), e.setItemGraphicEl(c, h);
        }).remove(function (c) {
          var p = a.getItemGraphicEl(c);
          p && p.fadeOut(function () {
            i.remove(p);
          }, n);
        }).execute(), this._getSymbolPoint = f, this._data = e;
      }, r.prototype.updateLayout = function (e) {
        var t = this._data;
        if (t) for (var i = this, n = t.getStore(), a = 0, o = n.count(); a < o; a++) {
          var s = t.getItemGraphicEl(a),
            l = i._getSymbolPoint(a);
          ih(t, l, a, e) ? (s = s || BC(i._SymbolCtor, t, a, i._seriesScope, {
            disableAnimation: !0
          }, l, i.group), s.stopAnimation(), s.setPosition(l), s.markRedraw()) : s && (i.group.remove(s), t.setItemGraphicEl(a, null));
        }
      }, r.prototype.incrementalPrepareUpdate = function (e) {
        this._seriesScope = UC(e), this._data = null, this.group.removeAll();
      }, r.prototype.incrementalUpdate = function (e, t, i, n) {
        this._progressiveEls = [], n = zC(n);
        function a(u) {
          u.isGroup || (u.incremental = i, u.ensureState("emphasis").hoverLayer = Ma);
        }
        for (var o = e.start; o < e.end; o++) {
          var s = t.getItemLayout(o);
          if (ih(t, s, o, n)) {
            var l = new this._SymbolCtor(t, o, this._seriesScope);
            l.traverse(a), l.setPosition(s), this.group.add(l), t.setItemGraphicEl(o, l), this._progressiveEls.push(l);
          }
        }
      }, r.prototype.eachRendered = function (e) {
        zi(this._progressiveEls || this.group, e);
      }, r.prototype.remove = function (e) {
        var t = this.group,
          i = this._data;
        i && e ? i.eachItemGraphicEl(function (n) {
          n.fadeOut(function () {
            t.remove(n);
          }, i.hostModel);
        }) : t.removeAll();
      }, r;
    }(),
    VC = Zk;
  function nh(r, e, t) {
    var i = r.getBaseAxis(),
      n = r.getOtherAxis(i),
      a = qk(n, t),
      o = i.dim,
      s = n.dim,
      l = e.mapDimension(s),
      u = e.mapDimension(o),
      f = s === "x" || s === "radius" ? 1 : 0,
      c = k(r.dimensions, function (v) {
        return e.mapDimension(v);
      }),
      p = !1,
      h = e.getCalculationInfo("stackResultDimension");
    return Xr(e, c[0]) && (p = !0, c[0] = h), Xr(e, c[1]) && (p = !0, c[1] = h), {
      dataDimsForPoint: c,
      valueStart: a,
      valueAxisDim: s,
      baseAxisDim: o,
      stacked: !!p,
      valueDim: l,
      baseDim: u,
      baseDataOffset: f,
      stackedOverDimension: e.getCalculationInfo("stackedOverDimension")
    };
  }
  function qk(r, e) {
    var t = 0,
      i = r.scale.getExtent();
    return e === "start" ? t = i[0] : e === "end" ? t = i[1] : ce(e) && !isNaN(e) ? t = e : i[0] > 0 ? t = i[0] : i[1] < 0 && (t = i[1]), t;
  }
  function ah(r, e, t, i) {
    var n = NaN;
    r.stacked && (n = t.get(t.getCalculationInfo("stackedOverDimension"), i)), isNaN(n) && (n = r.valueStart);
    var a = r.baseDataOffset,
      o = [];
    return o[a] = t.get(r.baseDim, i), o[1 - a] = n, e.dataToPoint(o);
  }
