function Jt(r, e) {
    return !isFinite(r) || !isFinite(e);
  }
  var Kk = typeof Float32Array !== dn ? Float32Array : void 0,
    FC = typeof Float64Array !== dn ? Float64Array : void 0;
  function pr(r) {
    return oh({
      ctor: Kk
    }, r).arr;
  }
  function oh(r, e) {
    var t = r.arr,
      i = r.ctor;
    if (e > nl && (e = nl), !t || r.typed && t.length < e) {
      var n = void 0;
      if (i) try {
        n = new i(e), r.typed = !0, t && n.set(t);
      } catch {}
      if (!n && (n = [], r.typed = !1, t)) for (var a = 0, o = t.length; a < o; a++) n[a] = t[a];
      r.arr = n;
    }
    return r;
  }
  function jk(r, e) {
    var t = [];
    return e.diff(r).add(function (i) {
      t.push({
        cmd: "+",
        idx: i
      });
    }).update(function (i, n) {
      t.push({
        cmd: "=",
        idx: n,
        idx1: i
      });
    }).remove(function (i) {
      t.push({
        cmd: "-",
        idx: i
      });
    }).execute(), t;
  }
  function cy(r, e, t, i, n, a, o, s) {
    for (var l = jk(r, e), u = [], f = [], c = [], p = [], h = [], v = [], d = [], g = nh(n, e, o), m = r.getLayout("points") || [], y = e.getLayout("points") || [], _ = 0; _ < l.length; _++) {
      var x = l[_],
        S = !0,
        b = void 0,
        w = void 0;
      switch (x.cmd) {
        case "=":
          b = x.idx * 2, w = x.idx1 * 2;
          var C = m[b],
            M = m[b + 1],
            A = y[w],
            D = y[w + 1];
          (isNaN(C) || isNaN(M)) && (C = A, M = D), u.push(C, M), f.push(A, D), c.push(t[b], t[b + 1]), p.push(i[w], i[w + 1]), d.push(e.getRawIndex(x.idx1));
          break;
        case "+":
          var I = x.idx,
            E = g.dataDimsForPoint,
            O = n.dataToPoint([e.get(E[0], I), e.get(E[1], I)]);
          w = I * 2, u.push(O[0], O[1]), f.push(y[w], y[w + 1]);
          var N = ah(g, n, e, I);
          c.push(N[0], N[1]), p.push(i[w], i[w + 1]), d.push(e.getRawIndex(I));
          break;
        case "-":
          S = !1;
      }
      S && (h.push(x), v.push(v.length));
    }
    v.sort(function (de, _e) {
      return d[de] - d[_e];
    });
    for (var z = u.length, X = pr(z), B = pr(z), K = pr(z), j = pr(z), Q = [], _ = 0; _ < v.length; _++) {
      var $ = v[_],
        re = _ * 2,
        J = $ * 2;
      X[re] = u[J], X[re + 1] = u[J + 1], B[re] = f[J], B[re + 1] = f[J + 1], K[re] = c[J], K[re + 1] = c[J + 1], j[re] = p[J], j[re + 1] = p[J + 1], Q[_] = h[$];
    }
    return {
      current: X,
      next: B,
      stackedOnCurrent: K,
      stackedOnNext: j,
      status: Q
    };
  }
  var In = Math.min,
    On = Math.max;
  function py(r, e, t, i, n, a, o, s, l) {
    for (var u, f, c, p, h, v, d = t, g = 0; g < i; g++) {
      var m = e[d * 2],
        y = e[d * 2 + 1];
      if (d >= n || d < 0) break;
      if (Jt(m, y)) {
        if (l) {
          d += a;
          continue;
        }
        break;
      }
      if (d === t) r[a > 0 ? "moveTo" : "lineTo"](m, y), c = m, p = y;else {
        var _ = m - u,
          x = y - f;
        if (_ * _ + x * x < .5) {
          d += a;
          continue;
        }
        if (o > 0) {
          for (var S = d + a, b = e[S * 2], w = e[S * 2 + 1]; b === m && w === y && g < i;) g++, S += a, d += a, b = e[S * 2], w = e[S * 2 + 1], m = e[d * 2], y = e[d * 2 + 1], _ = m - u, x = y - f;
          var C = g + 1;
          if (l) for (; Jt(b, w) && C < i;) C++, S += a, b = e[S * 2], w = e[S * 2 + 1];
          var M = .5,
            A = 0,
            D = 0,
            I = void 0,
            E = void 0;
          if (C >= i || Jt(b, w)) h = m, v = y;else {
            A = b - u, D = w - f;
            var O = m - u,
              N = b - m,
              z = y - f,
              X = w - y,
              B = void 0,
              K = void 0;
            if (s === "x") {
              B = Math.abs(O), K = Math.abs(N);
              var j = A > 0 ? 1 : -1;
              h = m - j * B * o, v = y, I = m + j * K * o, E = y;
            } else if (s === "y") {
              B = Math.abs(z), K = Math.abs(X);
              var Q = D > 0 ? 1 : -1;
              h = m, v = y - Q * B * o, I = m, E = y + Q * K * o;
            } else B = Math.sqrt(O * O + z * z), K = Math.sqrt(N * N + X * X), M = K / (K + B), h = m - A * o * (1 - M), v = y - D * o * (1 - M), I = m + A * o * M, E = y + D * o * M, I = In(I, On(b, m)), E = In(E, On(w, y)), I = On(I, In(b, m)), E = On(E, In(w, y)), A = I - m, D = E - y, h = m - A * B / K, v = y - D * B / K, h = In(h, On(u, m)), v = In(v, On(f, y)), h = On(h, In(u, m)), v = On(v, In(f, y)), A = m - h, D = y - v, I = m + A * K / B, E = y + D * K / B;
          }
          r.bezierCurveTo(c, p, h, v, m, y), c = I, p = E;
        } else r.lineTo(m, y);
      }
      u = m, f = y, d += a;
    }
    return g;
  }
  var HC = function () {
      function r() {
        this.smooth = 0, this.smoothConstraint = !0;
      }
      return r;
    }(),
    GC = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this, t) || this;
        return i.type = "ec-polyline", i;
      }
      return e.prototype.getDefaultStyle = function () {
        return {
          stroke: F.color.neutral99,
          fill: null
        };
      }, e.prototype.getDefaultShape = function () {
        return new HC();
      }, e.prototype.buildPath = function (t, i) {
        var n = i.points,
          a = 0,
          o = n.length / 2;
        if (i.connectNulls) {
          for (; o > 0 && Jt(n[o * 2 - 2], n[o * 2 - 1]); o--);
          for (; a < o && Jt(n[a * 2], n[a * 2 + 1]); a++);
        }
        for (; a < o;) a += py(t, n, a, o, o, 1, i.smooth, i.smoothMonotone, i.connectNulls) + 1;
      }, e.prototype.getPointOn = function (t, i) {
        this.path || (this.createPathProxy(), this.buildPath(this.path, this.shape));
        for (var n = this.path, a = n.data, o = Ot.CMD, s, l, u = i === "x", f = [], c = 0; c < a.length;) {
          var p = a[c++],
            h = void 0,
            v = void 0,
            d = void 0,
            g = void 0,
            m = void 0,
            y = void 0,
            _ = void 0;
          switch (p) {
            case o.M:
              s = a[c++], l = a[c++];
              break;
            case o.L:
              if (h = a[c++], v = a[c++], _ = u ? (t - s) / (h - s) : (t - l) / (v - l), _ <= 1 && _ >= 0) {
                var x = u ? (v - l) * _ + l : (h - s) * _ + s;
                return u ? [t, x] : [x, t];
              }
              s = h, l = v;
              break;
            case o.C:
              h = a[c++], v = a[c++], d = a[c++], g = a[c++], m = a[c++], y = a[c++];
              var S = u ? Jn(s, h, d, m, t, f) : Jn(l, v, g, y, t, f);
              if (S > 0) for (var b = 0; b < S; b++) {
                var w = f[b];
                if (w <= 1 && w >= 0) {
                  var x = u ? ke(l, v, g, y, w) : ke(s, h, d, m, w);
                  return u ? [t, x] : [x, t];
                }
              }
              s = m, l = y;
              break;
          }
        }
      }, e;
    }(le);
  var Qk = function (r) {
      L(e, r);
      function e() {
        return r !== null && r.apply(this, arguments) || this;
      }
      return e;
    }(HC),
    WC = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this, t) || this;
        return i.type = "ec-polygon", i;
      }
      return e.prototype.getDefaultShape = function () {
        return new Qk();
      }, e.prototype.buildPath = function (t, i) {
        var n = i.points,
          a = i.stackedOnPoints,
          o = 0,
          s = n.length / 2,
          l = i.smoothMonotone;
        if (i.connectNulls) {
          for (; s > 0 && Jt(n[s * 2 - 2], n[s * 2 - 1]); s--);
          for (; o < s && Jt(n[o * 2], n[o * 2 + 1]); o++);
        }
        for (; o < s;) {
          var u = py(t, n, o, s, s, 1, i.smooth, l, i.connectNulls);
          py(t, a, o + u - 1, u, s, -1, i.stackedOnSmooth, l, i.connectNulls), o += u + 1, t.closePath();
        }
      }, e;
    }(le);
  function hy(r, e, t, i, n) {
    var a = r.getArea(),
      o = a.x,
      s = a.y,
      l = a.width,
      u = a.height,
      f = t.get(["lineStyle", "width"]) || 0;
    o -= f / 2, s -= f / 2, l += f, u += f, l = Math.ceil(l), o !== Math.floor(o) && (o = Math.floor(o), l++);
    var c = new fe({
      shape: {
        x: o,
        y: s,
        width: l,
        height: u
      }
    });
    if (e) {
      var p = r.getBaseAxis(),
        h = p.isHorizontal(),
        v = p.inverse;
      h ? (v && (c.shape.x += l), c.shape.width = 0) : (v || (c.shape.y += u), c.shape.height = 0);
      var d = Y(n) ? function (g) {
        n(g, c);
      } : null;
      Mt(c, {
        shape: {
          width: l,
          height: u,
          x: o,
          y: s
        }
      }, t, null, i, d);
    }
    return c;
  }
  function vy(r, e, t) {
    var i = r.getArea(),
      n = me(i.r0, 1),
      a = me(i.r, 1),
      o = new ci({
        shape: {
          cx: me(r.cx, 1),
          cy: me(r.cy, 1),
          r0: n,
          r: a,
          startAngle: i.startAngle,
          endAngle: i.endAngle,
          clockwise: i.clockwise
        }
      });
    if (e) {
      var s = r.getBaseAxis().dim === "angle";
      s ? o.shape.endAngle = i.startAngle : o.shape.r = n, Mt(o, {
        shape: {
          endAngle: i.endAngle,
          r: a
        }
      }, t);
    }
    return o;
  }
  function YC(r, e, t, i, n) {
    if (r) {
      if (r.type === "polar") return vy(r, e, t);
      if (r.type === "cartesian2d") return hy(r, e, t, i, n);
    } else return null;
    return null;
  }
  function Qa(r, e) {
    return r.type === e;
  }
  function dy(r) {
    var e = r.dimensions;
    return e[0] === "lng" && e[1] === "lat" && !!r.getViewRect;
  }
  function XC(r, e) {
    if (r.length === e.length) {
      for (var t = 0; t < r.length; t++) if (r[t] !== e[t]) return;
      return !0;
    }
  }
  function ZC(r) {
    for (var e = St(), t = St(), i = 0; i < r.length;) {
      var n = r[i++],
        a = r[i++];
      Jt(n, a) || (pl(e, n), pl(t, a));
    }
    return [e, t];
  }
  function qC(r, e) {
    var t = ZC(r),
      i = t[0],
      n = t[1],
      a = ZC(e),
      o = a[0],
      s = a[1];
    return Math.max(Math.abs(i[0] - o[0]), Math.abs(n[0] - s[0]), Math.abs(i[1] - o[1]), Math.abs(n[1] - s[1]));
  }
  function KC(r) {
    return ce(r) ? r : r ? .5 : 0;
  }
  function Jk(r, e, t) {
    if (t.valueDim == null) return [];
    for (var i = e.count(), n = pr(i * 2), a = 0; a < i; a++) {
      var o = ah(t, r, e, a);
      n[a * 2] = o[0], n[a * 2 + 1] = o[1];
    }
    return n;
  }
  function Ln(r, e, t, i, n) {
    var a = t.getBaseAxis(),
      o = a.dim === "x" || a.dim === "radius" ? 0 : 1,
      s = [],
      l = 0,
      u = [],
      f = [],
      c = [],
      p = [];
    if (n) {
      for (l = 0; l < r.length; l += 2) {
        var h = e || r;
        Jt(h[l], h[l + 1]) || p.push(r[l], r[l + 1]);
      }
      r = p;
    }
    for (l = 0; l < r.length - 2; l += 2) switch (c[0] = r[l + 2], c[1] = r[l + 3], f[0] = r[l], f[1] = r[l + 1], s.push(f[0], f[1]), i) {
      case "end":
        u[o] = c[o], u[1 - o] = f[1 - o], s.push(u[0], u[1]);
        break;
      case "middle":
        var v = (f[o] + c[o]) / 2,
          d = [];
        u[o] = d[o] = v, u[1 - o] = f[1 - o], d[1 - o] = c[1 - o], s.push(u[0], u[1]), s.push(d[0], d[1]);
        break;
      default:
        u[o] = f[o], u[1 - o] = c[1 - o], s.push(u[0], u[1]);
    }
    return s.push(r[l++], r[l++]), s;
  }
  function $k(r, e) {
    var t = [],
      i = r.length,
      n,
      a;
    function o(f, c, p) {
      var h = f.coord,
        v = (p - h) / (c.coord - h),
        d = rf(v, [f.color, c.color]);
      return {
        coord: p,
        color: d
      };
    }
    for (var s = 0; s < i; s++) {
      var l = r[s],
        u = l.coord;
      if (u < 0) n = l;else if (u > e) {
        a ? t.push(o(a, l, e)) : n && t.push(o(n, l, 0), o(n, l, e));
        break;
      } else n && (t.push(o(n, l, 0)), n = null), t.push(l), a = l;
    }
    return t;
  }
  function ez(r, e, t) {
    var i = r.getVisual("visualMeta");
    if (!(!i || !i.length || !r.count()) && e.type === "cartesian2d") {
      for (var n, a, o = i.length - 1; o >= 0; o--) {
        var s = r.getDimensionInfo(i[o].dimension);
        if (n = s && s.coordDim, n === "x" || n === "y") {
          a = i[o];
          break;
        }
      }
      if (a) {
        var l = e.getAxis(n),
          u = k(a.stops, function (_) {
            return {
              coord: l.toGlobalCoord(l.dataToCoord(_.value)),
              color: _.color
            };
          }),
          f = u.length,
          c = a.outerColors.slice();
        f && u[0].coord > u[f - 1].coord && (u.reverse(), c.reverse());
        var p = $k(u, n === "x" ? t.getWidth() : t.getHeight()),
          h = p.length;
        if (!h && f) return u[0].coord < 0 ? c[1] ? c[1] : u[f - 1].color : c[0] ? c[0] : u[0].color;
        var v = 10,
          d = p[0].coord - v,
          g = p[h - 1].coord + v,
          m = g - d;
        if (m < .001) return "transparent";
        T(p, function (_) {
          _.offset = (_.coord - d) / m;
        }), p.push({
          offset: h ? p[h - 1].offset : .5,
          color: c[1] || "transparent"
        }), p.unshift({
          offset: h ? p[0].offset : .5,
          color: c[0] || "transparent"
        });
        var y = new yn(0, 0, 0, 0, p, !0);
        return y[n] = d, y[n + "2"] = g, y;
      }
    }
  }
  function tz(r, e, t) {
    var i = r.get("showAllSymbol"),
      n = i === "auto";
    if (!(i && !n)) {
      var a = t.getAxesByScale("ordinal")[0];
      if (a && !(n && rz(a, e))) {
        var o = e.mapDimension(a.dim),
          s = {};
        return T(a.getViewLabels(), function (l) {
          l.tick.offInterval || (s[Xi(a.scale, l.tick)] = 1);
        }), function (l) {
          return !s.hasOwnProperty(e.get(o, l));
        };
      }
    }
  }
  function rz(r, e) {
    var t = r.getExtent(),
      i = Math.abs(t[1] - t[0]) / r.scale.count();
    isNaN(i) && (i = 0);
    for (var n = e.count(), a = Math.max(1, Math.round(n / 5)), o = 0; o < n; o += a) if (su.getSymbolSize(e, o)[r.isHorizontal() ? 1 : 0] * 1.5 > i) return !1;
    return !0;
  }
  function iz(r) {
    for (var e = r.length / 2; e > 0 && Jt(r[e * 2 - 2], r[e * 2 - 1]); e--);
    return e - 1;
  }
  function jC(r, e) {
    return [r[e * 2], r[e * 2 + 1]];
  }
  function nz(r, e, t) {
    for (var i = r.length / 2, n = t === "x" ? 0 : 1, a, o, s = 0, l = -1, u = 0; u < i; u++) if (o = r[u * 2 + n], !Jt(o, r[u * 2 + 1 - n])) {
      if (u === 0) {
        a = o;
        continue;
      }
      if (a <= e && o >= e || a >= e && o <= e) {
        l = u;
        break;
      }
      s = u, a = o;
    }
    return {
      range: [s, l],
      t: (e - a) / (o - a)
    };
  }
  function QC(r) {
    if (r.get(["endLabel", "show"])) return !0;
    for (var e = 0; e < Cr.length; e++) if (r.get([Cr[e], "endLabel", "show"])) return !0;
    return !1;
  }
  function my(r, e, t, i) {
    if (Qa(e, "cartesian2d")) {
      var n = i.getModel("endLabel"),
        a = n.get("valueAnimation"),
        o = i.getData(),
        s = {
          lastFrameIndex: 0
        },
        l = QC(i) ? function (h, v) {
          r._endLabelOnDuring(h, v, o, s, a, n, e);
        } : null,
        u = e.getBaseAxis().isHorizontal(),
        f = hy(e, t, i, function () {
          var h = r._endLabel;
          h && t && s.originalX != null && h.attr({
            x: s.originalX,
            y: s.originalY
          });
        }, l);
      if (!i.get("clip", !0)) {
        var c = f.shape,
          p = Math.max(c.width, c.height);
        u ? (c.y -= p, c.height += p * 2) : (c.x -= p, c.width += p * 2);
      }
      return l && l(1, f), f;
    } else return vy(e, t, i);
  }
  function az(r, e) {
    var t = e.getBaseAxis(),
      i = t.isHorizontal(),
      n = t.inverse,
      a = i ? n ? "right" : "left" : "center",
      o = i ? "middle" : n ? "top" : "bottom";
    return {
      normal: {
        align: r.get("align") || a,
        verticalAlign: r.get("verticalAlign") || o
      }
    };
  }
  var oz = function (r) {
      L(e, r);
      function e() {
        return r !== null && r.apply(this, arguments) || this;
      }
      return e.prototype.init = function () {
        var t = new ge(),
          i = new VC();
        this.group.add(i.group), this._symbolDraw = i, this._lineGroup = t, this._changePolyState = W(this._changePolyState, this);
      }, e.prototype.render = function (t, i, n) {
        var a = t.coordinateSystem,
          o = this.group,
          s = t.getData(),
          l = t.getModel("lineStyle"),
          u = t.getModel("areaStyle"),
          f = s.getLayout("points") || [],
          c = a.type === "polar",
          p = this._coordSys,
          h = this._symbolDraw,
          v = this._polyline,
          d = this._polygon,
          g = this._lineGroup,
          m = !i.ssr && t.get("animation"),
          y = !u.isEmpty(),
          _ = u.get("origin"),
          x = nh(a, s, _),
          S = y && Jk(a, s, x),
          b = t.get("showSymbol"),
          w = t.get("connectNulls"),
          C = b && !c && tz(t, s, a),
          M = this._data;
        M && M.eachItemGraphicEl(function (Me, Fe) {
          Me.__temp && (o.remove(Me), M.setItemGraphicEl(Fe, null));
        }), b || h.remove(), o.add(g);
        var A = c ? !1 : t.get("step"),
          D;
        a && a.getArea && t.get("clip", !0) && (D = a.getArea(), D.width != null ? (D.x -= .1, D.y -= .1, D.width += .2, D.height += .2) : D.r0 && (D.r0 -= .5, D.r += .5)), this._clipShapeForSymbol = D;
        var I = ez(s, a, n) || s.getVisual("style")[s.getVisual("drawType")];
        if (!(v && p.type === a.type && A === this._step)) b && h.updateData(s, {
          isIgnore: C,
          clipShape: D,
          disableAnimation: !0,
          getSymbolPoint: function (Me) {
            return [f[Me * 2], f[Me * 2 + 1]];
          }
        }), m && this._initSymbolLabelAnimation(s, a, D), A && (S && (S = Ln(S, f, a, A, w)), f = Ln(f, null, a, A, w)), v = this._newPolyline(f), y ? d = this._newPolygon(f, S) : d && (g.remove(d), d = this._polygon = null), c || this._initOrUpdateEndLabel(t, a, Wr(I)), g.setClipPath(my(this, a, !0, t));else {
          y && !d ? d = this._newPolygon(f, S) : d && !y && (g.remove(d), d = this._polygon = null), c || this._initOrUpdateEndLabel(t, a, Wr(I));
          var E = g.getClipPath();
          if (E) {
            var O = my(this, a, !1, t);
            Mt(E, {
              shape: O.shape
            }, t);
          } else g.setClipPath(my(this, a, !0, t));
          b && h.updateData(s, {
            isIgnore: C,
            clipShape: D,
            disableAnimation: !0,
            getSymbolPoint: function (Me) {
              return [f[Me * 2], f[Me * 2 + 1]];
            }
          }), (!XC(this._stackedOnPoints, S) || !XC(this._points, f)) && (m ? this._doUpdateAnimation(s, S, a, n, A, _, w) : (A && (S && (S = Ln(S, f, a, A, w)), f = Ln(f, null, a, A, w)), v.setShape({
            points: f
          }), d && d.setShape({
            points: f,
            stackedOnPoints: S
          })));
        }
        var N = t.getModel("emphasis"),
          z = N.get("focus"),
          X = N.get("blurScope"),
          B = N.get("disabled");
        if (v.useStyle(ie(l.getLineStyle(), {
          fill: "none",
          stroke: I,
          lineJoin: "bevel"
        })), bl(v, t, "lineStyle"), v.style.lineWidth > 0 && t.get(["emphasis", "lineStyle", "width"]) === "bolder") {
          var K = v.getState("emphasis").style;
          K.lineWidth = +v.style.lineWidth + 1;
        }
        ve(v).seriesIndex = t.seriesIndex, Pi(v, z, X, B);
        var j = KC(t.get("smooth")),
          Q = t.get("smoothMonotone");
        if (v.setShape({
          smooth: j,
          smoothMonotone: Q,
          connectNulls: w
        }), d) {
          var $ = s.getCalculationInfo("stackedOnSeries"),
            re = 0;
          d.useStyle(ie(u.getAreaStyle(), {
            fill: I,
            opacity: .7,
            lineJoin: "bevel",
            decal: s.getVisual("style").decal
          })), $ && (re = KC($.get("smooth"))), d.setShape({
            smooth: j,
            stackedOnSmooth: re,
            smoothMonotone: Q,
            connectNulls: w
          }), bl(d, t, "areaStyle"), ve(d).seriesIndex = t.seriesIndex, Pi(d, z, X, B);
        }
        var J = this._changePolyState;
        s.eachItemGraphicEl(function (Me) {
          Me && (Me.onHoverStateChange = J);
        }), this._polyline.onHoverStateChange = J, this._data = s, this._coordSys = a, this._stackedOnPoints = S, this._points = f, this._step = A, this._valueOrigin = _;
        var de = t.get("triggerEvent"),
          _e = t.get("triggerLineEvent"),
          yt = _e === !0 || de === !0 || de === "line",
          Tt = _e === !0 || de === !0 || de === "area";
        this.packEventData(t, v, yt), d && this.packEventData(t, d, Tt);
      }, e.prototype.packEventData = function (t, i, n) {
        ve(i).eventData = n ? {
          componentType: "series",
          componentSubType: "line",
          componentIndex: t.componentIndex,
          seriesIndex: t.seriesIndex,
          seriesName: t.name,
          seriesType: "line",
          selfType: i === this._polygon ? "area" : "line"
        } : null;
      }, e.prototype.highlight = function (t, i, n, a) {
        var o = t.getData(),
          s = xr(o, a);
        if (this._changePolyState("emphasis"), !(s instanceof Array) && s != null && s >= 0) {
          var l = o.getLayout("points"),
            u = o.getItemGraphicEl(s);
          if (!u) {
            var f = l[s * 2],
              c = l[s * 2 + 1];
            if (Jt(f, c) || this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(f, c)) return;
            var p = t.get("zlevel") || 0,
              h = t.get("z") || 0;
            u = new su(o, s), u.x = f, u.y = c, u.setZ(p, h);
            var v = u.getSymbolPath().getTextContent();
            v && (v.zlevel = p, v.z = h, v.z2 = this._polyline.z2 + 1), u.__temp = !0, o.setItemGraphicEl(s, u), u.stopSymbolAnimation(!0), this.group.add(u);
          }
          u.highlight();
        } else ct.prototype.highlight.call(this, t, i, n, a);
      }, e.prototype.downplay = function (t, i, n, a) {
        var o = t.getData(),
          s = xr(o, a);
        if (this._changePolyState("normal"), s != null && s >= 0) {
          var l = o.getItemGraphicEl(s);
          l && (l.__temp ? (o.setItemGraphicEl(s, null), this.group.remove(l)) : l.downplay());
        } else ct.prototype.downplay.call(this, t, i, n, a);
      }, e.prototype._changePolyState = function (t) {
        var i = this._polygon;
        Ud(this._polyline, t), i && Ud(i, t);
      }, e.prototype._newPolyline = function (t) {
        var i = this._polyline;
        return i && this._lineGroup.remove(i), i = new GC({
          shape: {
            points: t
          },
          segmentIgnoreThreshold: 2,
          z2: 10
        }), this._lineGroup.add(i), this._polyline = i, i;
      }, e.prototype._newPolygon = function (t, i) {
        var n = this._polygon;
        return n && this._lineGroup.remove(n), n = new WC({
          shape: {
            points: t,
            stackedOnPoints: i
          },
          segmentIgnoreThreshold: 2
        }), this._lineGroup.add(n), this._polygon = n, n;
      }, e.prototype._initSymbolLabelAnimation = function (t, i, n) {
        var a,
          o,
          s = i.getBaseAxis(),
          l = s.inverse;
        i.type === "cartesian2d" ? (a = s.isHorizontal(), o = !1) : i.type === "polar" && (a = s.dim === "angle", o = !0);
        var u = t.hostModel,
          f = u.get("animationDuration");
        Y(f) && (f = f(null));
        var c = u.get("animationDelay") || 0,
          p = Y(c) ? c(null) : c;
        t.eachItemGraphicEl(function (h, v) {
          var d = h;
          if (d) {
            var g = [h.x, h.y],
              m = void 0,
              y = void 0,
              _ = void 0;
            if (n) if (o) {
              var x = n,
                S = i.pointToCoord(g);
              a ? (m = x.startAngle, y = x.endAngle, _ = -S[1] / 180 * Math.PI) : (m = x.r0, y = x.r, _ = S[0]);
            } else {
              var b = n;
              a ? (m = b.x, y = b.x + b.width, _ = h.x) : (m = b.y + b.height, y = b.y, _ = h.y);
            }
            var w = y === m ? 0 : (_ - m) / (y - m);
            l && (w = 1 - w);
            var C = Y(c) ? c(v) : f * w + p,
              M = d.getSymbolPath(),
              A = M.getTextContent();
            d.attr({
              scaleX: 0,
              scaleY: 0
            }), d.animateTo({
              scaleX: 1,
              scaleY: 1
            }, {
              duration: 200,
              setToFinal: !0,
              delay: C
            }), A && A.animateFrom({
              style: {
                opacity: 0
              }
            }, {
              duration: 300,
              delay: C
            }), M.disableLabelAnimation = !0;
          }
        });
      }, e.prototype._initOrUpdateEndLabel = function (t, i, n) {
        var a = t.getModel("endLabel");
        if (QC(t)) {
          var o = t.getData(),
            s = this._polyline,
            l = o.getLayout("points");
          if (!l) {
            s.removeTextContent(), this._endLabel = null;
            return;
          }
          var u = this._endLabel;
          u || (u = this._endLabel = new Se({
            z2: 200
          }), u.ignoreClip = !0, s.setTextContent(this._endLabel), s.disableLabelAnimation = !0);
          var f = iz(l);
          f >= 0 && (pi(s, Gr(t, "endLabel"), {
            inheritColor: n,
            labelFetcher: t,
            labelDataIndex: f,
            defaultText: function (c, p, h) {
              return h != null ? rh(o, h) : bs(o, c);
            },
            enableTextSetter: !0
          }, az(a, i)), s.textConfig.position = null);
        } else this._endLabel && (this._polyline.removeTextContent(), this._endLabel = null);
      }, e.prototype._endLabelOnDuring = function (t, i, n, a, o, s, l) {
        var u = this._endLabel,
          f = this._polyline;
        if (u) {
          t < 1 && a.originalX == null && (a.originalX = u.x, a.originalY = u.y);
          var c = n.getLayout("points"),
            p = n.hostModel,
            h = p.get("connectNulls"),
            v = s.get("precision"),
            d = s.get("distance") || 0,
            g = l.getBaseAxis(),
            m = g.isHorizontal(),
            y = g.inverse,
            _ = i.shape,
            x = y ? m ? _.x : _.y + _.height : m ? _.x + _.width : _.y,
            S = (m ? d : 0) * (y ? -1 : 1),
            b = (m ? 0 : -d) * (y ? -1 : 1),
            w = m ? "x" : "y",
            C = nz(c, x, w),
            M = C.range,
            A = M[1] - M[0],
            D = void 0;
          if (A >= 1) {
            if (A > 1 && !h) {
              var I = jC(c, M[0]);
              u.attr({
                x: I[0] + S,
                y: I[1] + b
              }), o && (D = p.getRawValue(M[0]));
            } else {
              var I = f.getPointOn(x, w);
              I && u.attr({
                x: I[0] + S,
                y: I[1] + b
              });
              var E = p.getRawValue(M[0]),
                O = p.getRawValue(M[1]);
              o && (D = ad(n, v, E, O, C.t));
            }
            a.lastFrameIndex = M[0];
          } else {
            var N = t === 1 || a.lastFrameIndex > 0 ? M[0] : 0,
              I = jC(c, N);
            o && (D = p.getRawValue(N)), u.attr({
              x: I[0] + S,
              y: I[1] + b
            });
          }
          if (o) {
            var z = Xo(u);
            typeof z.setLabelText == "function" && z.setLabelText(D);
          }
        }
      }, e.prototype._doUpdateAnimation = function (t, i, n, a, o, s, l) {
        var u = this._polyline,
          f = this._polygon,
          c = t.hostModel,
          p = cy(this._data, t, this._stackedOnPoints, i, this._coordSys, n, this._valueOrigin, s),
          h = p.current,
          v = p.stackedOnCurrent,
          d = p.next,
          g = p.stackedOnNext;
        if (o && (v = Ln(p.stackedOnCurrent, p.current, n, o, l), h = Ln(p.current, null, n, o, l), g = Ln(p.stackedOnNext, p.next, n, o, l), d = Ln(p.next, null, n, o, l)), qC(h, d) > 3e3 || f && qC(v, g) > 3e3) {
          u.stopAnimation(), u.setShape({
            points: d
          }), f && (f.stopAnimation(), f.setShape({
            points: d,
            stackedOnPoints: g
          }));
          return;
        }
        u.shape.__points = p.current, u.shape.points = h;
        var m = {
          shape: {
            points: d
          }
        };
        p.current !== h && (m.shape.__points = p.next), u.stopAnimation(), Ye(u, m, c), f && (f.setShape({
          points: h,
          stackedOnPoints: v
        }), f.stopAnimation(), Ye(f, {
          shape: {
            stackedOnPoints: g
          }
        }, c), u.shape.points !== f.shape.points && (f.shape.points = u.shape.points));
        for (var y = [], _ = p.status, x = 0; x < _.length; x++) {
          var S = _[x].cmd;
          if (S === "=") {
            var b = t.getItemGraphicEl(_[x].idx1);
            b && y.push({
              el: b,
              ptIdx: x
            });
          }
        }
        u.animators && u.animators.length && u.animators[0].during(function () {
          f && f.dirtyShape();
          for (var w = u.shape.__points, C = 0; C < y.length; C++) {
            var M = y[C].el,
              A = y[C].ptIdx * 2;
            M.x = w[A], M.y = w[A + 1], M.markRedraw();
          }
        });
      }, e.prototype.remove = function (t) {
        var i = this.group,
          n = this._data;
        this._lineGroup.removeAll(), this._symbolDraw.remove(!0), n && n.eachItemGraphicEl(function (a, o) {
          a.__temp && (i.remove(a), n.setItemGraphicEl(o, null));
        }), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._endLabel = this._data = null;
      }, e.type = "line", e;
    }(ct),
    JC = oz;
  function gy(r, e) {
    return {
      seriesType: r,
      plan: Fa(),
      reset: function (t) {
        var i = t.getData(),
          n = t.coordinateSystem,
          a = t.pipelineContext,
          o = e || a.large;
        if (n) {
          var s = k(n.dimensions, function (h) {
              return i.mapDimension(h);
            }).slice(0, 2),
            l = s.length,
            u = i.getCalculationInfo("stackResultDimension");
          Xr(i, s[0]) && (s[0] = u), Xr(i, s[1]) && (s[1] = u);
          var f = i.getStore(),
            c = i.getDimensionIndex(s[0]),
            p = i.getDimensionIndex(s[1]);
          return l && {
            progress: function (h, v) {
              for (var d = h.end - h.start, g = o && pr(d * l), m = [], y = [], _ = h.start, x = 0; _ < h.end; _++) {
                var S = void 0;
                if (l === 1) {
                  var b = f.get(c, _);
                  S = n.dataToPoint(b, null, y);
                } else m[0] = f.get(c, _), m[1] = f.get(p, _), S = n.dataToPoint(m, null, y);
                o ? (g[x++] = S[0], g[x++] = S[1]) : v.setItemLayout(_, S.slice());
              }
              o && (v.setLayout("points", g), v.setLayout("pointsRange", {
                start: h.start,
                end: h.end
              }));
            }
          };
        }
      }
    };
  }
  var sz = {
      average: function (r) {
        for (var e = 0, t = 0, i = 0; i < r.length; i++) isNaN(r[i]) || (e += r[i], t++);
        return t === 0 ? NaN : e / t;
      },
      sum: function (r) {
        for (var e = 0, t = 0; t < r.length; t++) e += r[t] || 0;
        return e;
      },
      max: function (r) {
        for (var e = -1 / 0, t = 0; t < r.length; t++) r[t] > e && (e = r[t]);
        return isFinite(e) ? e : NaN;
      },
      min: function (r) {
        for (var e = 1 / 0, t = 0; t < r.length; t++) r[t] < e && (e = r[t]);
        return isFinite(e) ? e : NaN;
      },
      nearest: function (r) {
        return r[0];
      }
    },
    lz = function (r) {
      return Math.round(r.length / 2);
    };
  function lu(r) {
    return {
      seriesType: r,
      reset: function (e, t, i) {
        var n = e.getData(),
          a = e.get("sampling"),
          o = e.coordinateSystem,
          s = n.count();
        if (s > 10 && o.type === "cartesian2d" && a) {
          var l = o.getBaseAxis(),
            u = o.getOtherAxis(l),
            f = l.getExtent(),
            c = i.getDevicePixelRatio(),
            p = Math.abs(f[1] - f[0]) * (c || 1),
            h = Math.round(s / p);
          if (isFinite(h) && h > 1) {
            a === "lttb" ? e.setData(n.lttbDownSample(n.mapDimension(u.dim), 1 / h)) : a === "minmax" && e.setData(n.minmaxDownSample(n.mapDimension(u.dim), 1 / h));
            var v = void 0;
            U(a) ? v = sz[a] : Y(a) && (v = a), v && e.setData(n.downSample(n.mapDimension(u.dim), 1 / h, v, lz));
          }
        }
      }
    };
  }
  function yy(r) {
    r.registerChartView(JC), r.registerSeriesModel(kC), r.registerLayout(gy("line", !0)), r.registerVisual({
      seriesType: "line",
      reset: function (e) {
        var t = e.getData(),
          i = e.getModel("lineStyle").getLineStyle();
        i && !i.stroke && (i.stroke = t.getVisual("style").fill), t.setVisual("legendLineStyle", i);
      }
    }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, lu("line"));
  }
  var uz = function (r) {
      L(e, r);
      function e(t, i, n, a, o) {
        var s = r.call(this, t, i, n) || this;
        return s.index = 0, s.type = a || "value", s.position = o || "bottom", s;
      }
      return e.prototype.isHorizontal = function () {
        var t = this.position;
        return t === "top" || t === "bottom";
      }, e.prototype.getGlobalExtent = function (t) {
        var i = this.getExtent();
        return i[0] = this.toGlobalCoord(i[0]), i[1] = this.toGlobalCoord(i[1]), t && i[0] > i[1] && i.reverse(), i;
      }, e.prototype.pointToData = function (t, i) {
        return this.coordToData(this.toLocalCoord(t[this.dim === "x" ? 0 : 1]), i);
      }, e.prototype.setCategorySortInfo = function (t) {
        if (this.type !== "category") return !1;
        this.model.option.categorySortInfo = t, this.scale.setSortInfo(t);
      }, e;
    }($p),
    $C = uz;
  var fz = null;
  function Ja() {
    return fz;
  }
  var eA = "expandAxisBreak";
  var Pn = Math.PI,
    cz = [[1, 2, 1, 2], [5, 3, 5, 3], [8, 3, 8, 3]],
    pz = [[0, 1, 0, 1], [0, 3, 0, 3], [0, 3, 0, 3]],
    Rn = te(),
    iA = te(),
    xy = function () {
      function r(e) {
        this.recordMap = {}, this.resolveAxisNameOverlap = e;
      }
      return r.prototype.ensureRecord = function (e) {
        var t = e.axis.dim,
          i = e.componentIndex,
          n = this.recordMap,
          a = n[t] || (n[t] = []);
        return a[i] || (a[i] = {
          ready: {}
        });
      }, r;
    }();
  function hz(r, e, t, i) {
    var n = t.axis,
      a = e.ensureRecord(t),
      o = [],
      s,
      l = Ty(r.axisName) && En(r.nameLocation);
    T(i, function (v) {
      var d = qr(v);
      if (!(!d || d.label.ignore)) {
        o.push(d);
        var g = a.transGroup;
        l && (g.transform ? tr(uu, g.transform) : mr(uu), d.transform && Nr(uu, uu, d.transform), oe.copy(sh, d.localRect), sh.applyTransform(uu), s ? s.union(sh) : oe.copy(s = new oe(0, 0, 0, 0), sh));
      }
    });
    var u = Math.abs(a.dirVec.x) > .1 ? "x" : "y",
      f = a.transGroup[u];
    if (o.sort(function (v, d) {
      return Math.abs(v.label[u] - f) - Math.abs(d.label[u] - f);
    }), l && s) {
      var c = n.getExtent(),
        p = Math.min(c[0], c[1]),
        h = Math.max(c[0], c[1]) - p;
      s.union(new oe(p, 0, h, 1));
    }
    a.stOccupiedRect = s, a.labelInfoList = o;
  }
  var uu = xt(),
    sh = new oe(0, 0, 0, 0),
    Sy = function (r, e, t, i, n, a) {
      if (En(r.nameLocation)) {
        var o = a.stOccupiedRect;
        o && nA(PC({}, o, a.transGroup.transform), i, n);
      } else by(a.labelInfoList, a.dirVec, i, n);
    };
  function nA(r, e, t) {
    var i = new we();
    th(r, e, i, {
      direction: Math.atan2(t.y, t.x),
      bidirectional: !1,
      touchThreshold: .05
    }) && RC(e, i);
  }
  function by(r, e, t, i) {
    for (var n = we.dot(i, e) >= 0, a = 0, o = r.length; a < o; a++) {
      var s = r[n ? a : o - 1 - a];
      s.label.ignore || nA(s, t, i);
    }
  }
  var $a = function () {
      function r(e, t, i, n) {
        this.group = new ge(), this._axisModel = e, this._api = t, this._local = {}, this._shared = n || new xy(Sy), this._resetCfgDetermined(i);
      }
      return r.prototype.updateCfg = function (e) {
        if (0) var t;
        var i = this._cfg.raw;
        i.position = e.position, i.labelOffset = e.labelOffset, this._resetCfgDetermined(i);
      }, r.prototype.__getRawCfg = function () {
        return this._cfg.raw;
      }, r.prototype._resetCfgDetermined = function (e) {
        var t = this._axisModel,
          i = t.getDefaultOption ? t.getDefaultOption() : {},
          n = G(e.axisName, t.get("name")),
          a = t.get("nameMoveOverlap");
        (a == null || a === "auto") && (a = G(e.defaultNameMoveOverlap, !0));
        var o = {
          raw: e,
          position: e.position,
          rotation: e.rotation,
          nameDirection: G(e.nameDirection, 1),
          tickDirection: G(e.tickDirection, 1),
          labelDirection: G(e.labelDirection, 1),
          labelOffset: G(e.labelOffset, 0),
          silent: G(e.silent, !0),
          axisName: n,
          nameLocation: hr(t.get("nameLocation"), i.nameLocation, "end"),
          shouldNameMoveOverlap: Ty(n) && a,
          optionHideOverlap: t.get(["axisLabel", "hideOverlap"]),
          showMinorTicks: t.get(["minorTick", "show"])
        };
        this._cfg = o;
        var s = new ge({
          x: o.position[0],
          y: o.position[1],
          rotation: o.rotation
        });
        s.updateTransform(), this._transformGroup = s;
        var l = this._shared.ensureRecord(t);
        l.transGroup = this._transformGroup, l.dirVec = new we(Math.cos(-o.rotation), Math.sin(-o.rotation));
      }, r.prototype.build = function (e, t) {
        var i = this;
        return e || (e = {
          axisLine: !0,
          axisTickLabelEstimate: !1,
          axisTickLabelDetermine: !0,
          axisName: !0
        }), T(vz, function (n) {
          e[n] && dz[n](i._cfg, i._local, i._shared, i._axisModel, i.group, i._transformGroup, i._api, t || {});
        }), this;
      }, r.innerTextLayout = function (e, t, i) {
        var n = al(t - e),
          a,
          o;
        return oa(n) ? (o = i > 0 ? "top" : "bottom", a = "center") : oa(n - Pn) ? (o = i > 0 ? "bottom" : "top", a = "center") : (o = "middle", n > 0 && n < Pn ? a = i > 0 ? "right" : "left" : a = i > 0 ? "left" : "right"), {
          rotation: n,
          textAlign: a,
          textVerticalAlign: o
        };
      }, r.makeAxisEventDataBase = function (e) {
        var t = {
          componentType: e.mainType,
          componentIndex: e.componentIndex
        };
        return t[e.mainType + "Index"] = e.componentIndex, t;
      }, r.isLabelSilent = function (e) {
        var t = e.get("tooltip");
        return e.get("silent") || !(e.get("triggerEvent") || t && t.show);
      }, r;
    }(),
    vz = ["axisLine", "axisTickLabelEstimate", "axisTickLabelDetermine", "axisName"],
    dz = {
      axisLine: function (r, e, t, i, n, a, o) {
        if (0) var s;
        var l = i.get(["axisLine", "show"]);
        if (l === "auto" && (l = !0, r.raw.axisLineAutoShow != null && (l = !!r.raw.axisLineAutoShow)), !!l) {
          var u = i.axis.getExtent(),
            f = a.transform,
            c = [u[0], 0],
            p = [u[1], 0],
            h = c[0] > p[0];
          f && (je(c, c, f), je(p, p, f));
          var v = R({
              lineCap: "round"
            }, i.getModel(["axisLine", "lineStyle"]).getLineStyle()),
            d = {
              strokeContainThreshold: r.raw.strokeContainThreshold || 5,
              silent: !0,
              z2: 1,
              style: v
            };
          if (i.get(["axisLine", "breakLine"]) && Pa(i.axis.scale)) Ja().buildAxisBreakLine(i, n, a, d);else {
            var g = new sr(R({
              shape: {
                x1: c[0],
                y1: c[1],
                x2: p[0],
                y2: p[1]
              }
            }, d));
            Da(g.shape, g.style.lineWidth), g.anid = "line", n.add(g);
          }
          var m = i.get(["axisLine", "symbol"]);
          if (m != null) {
            var y = i.get(["axisLine", "symbolSize"]);
            U(m) && (m = [m, m]), (U(y) || ce(y)) && (y = [y, y]);
            var _ = op(i.get(["axisLine", "symbolOffset"]) || 0, y),
              x = y[0],
              S = y[1];
            T([{
              rotate: r.rotation + Math.PI / 2,
              offset: _[0],
              r: 0
            }, {
              rotate: r.rotation - Math.PI / 2,
              offset: _[1],
              r: Math.sqrt((c[0] - p[0]) * (c[0] - p[0]) + (c[1] - p[1]) * (c[1] - p[1]))
            }], function (b, w) {
              if (m[w] !== "none" && m[w] != null) {
                var C = et(m[w], -x / 2, -S / 2, x, S, v.stroke, !0),
                  M = b.r + b.offset,
                  A = h ? p : c;
                C.attr({
                  rotation: b.rotate,
                  x: A[0] + M * Math.cos(r.rotation),
                  y: A[1] - M * Math.sin(r.rotation),
                  silent: !0,
                  z2: 11
                }), n.add(C);
              }
            });
          }
        }
      },
      axisTickLabelEstimate: function (r, e, t, i, n, a, o, s) {
        if (0) var l;
        var u = rA(e, n, s);
        u && tA(r, e, t, i, n, a, o, jt.estimate);
      },
      axisTickLabelDetermine: function (r, e, t, i, n, a, o, s) {
        if (0) var l;
        var u = rA(e, n, s);
        u && tA(r, e, t, i, n, a, o, jt.determine);
        var f = _z(r, n, a, i);
        yz(r, e.labelLayoutList, f), xz(r, n, a, i, r.tickDirection);
      },
      axisName: function (r, e, t, i, n, a, o, s) {
        var l = t.ensureRecord(i);
        if (0) var u;
        e.nameEl && (n.remove(e.nameEl), e.nameEl = l.nameLayout = l.nameLocation = null);
        var f = r.axisName;
        if (Ty(f)) {
          var c = r.nameLocation,
            p = r.nameDirection,
            h = i.getModel("nameTextStyle"),
            v = i.get("nameGap") || 0,
            d = i.axis.getExtent(),
            g = i.axis.inverse ? -1 : 1,
            m = new we(0, 0),
            y = new we(0, 0);
          c === "start" ? (m.x = d[0] - g * v, y.x = -g) : c === "end" ? (m.x = d[1] + g * v, y.x = g) : (m.x = (d[0] + d[1]) / 2, m.y = r.labelOffset + p * v, y.y = p);
          var _ = xt();
          y.transform(Wn(_, _, r.rotation));
          var x = i.get("nameRotate");
          x != null && (x = x * Pn / 180);
          var S, b;
          En(c) ? S = $a.innerTextLayout(r.rotation, x ?? r.rotation, p) : (S = mz(r.rotation, c, x || 0, d), b = r.raw.axisNameAvailableWidth, b != null && (b = Math.abs(b / Math.sin(S.rotation)), !isFinite(b) && (b = null)));
          var w = h.getFont(),
            C = i.get("nameTruncate", !0) || {},
            M = C.ellipsis,
            A = _i(r.raw.nameTruncateMaxWidth, C.maxWidth, b),
            D = s.nameMarginLevel || 0,
            I = new Se({
              x: m.x,
              y: m.y,
              rotation: S.rotation,
              silent: $a.isLabelSilent(i),
              style: ot(h, {
                text: f,
                font: w,
                overflow: "truncate",
                width: A,
                ellipsis: M,
                fill: h.getTextColor() || i.get(["axisLine", "lineStyle", "color"]),
                align: h.get("align") || S.textAlign,
                verticalAlign: h.get("verticalAlign") || S.textVerticalAlign
              }),
              z2: 1
            });
          if (Wo({
            el: I,
            componentModel: i,
            itemName: f
          }), I.__fullText = f, I.anid = "name", i.get("triggerEvent")) {
            var E = $a.makeAxisEventDataBase(i);
            E.targetType = "axisName", E.name = f, ve(I).eventData = E;
          }
          a.add(I), I.updateTransform(), e.nameEl = I;
          var O = l.nameLayout = qr({
            label: I,
            priority: I.z2,
            defaultAttr: {
              ignore: I.ignore
            },
            marginDefault: En(c) ? cz[D] : pz[D]
          });
          if (l.nameLocation = c, n.add(I), I.decomposeTransform(), r.shouldNameMoveOverlap && O) {
            var N = t.ensureRecord(i);
            t.resolveAxisNameOverlap(r, t, i, O, y, N);
          }
        }
      }
    };
  function tA(r, e, t, i, n, a, o, s) {
    oA(e) || Sz(r, e, n, s, i, o);
    var l = e.labelLayoutList;
    bz(r, i, l, a), Cz(i, r.rotation, l);
    var u = r.optionHideOverlap;
    gz(i, l, u), u && NC(Ae(l, function (f) {
      return f && !f.label.ignore;
    })), hz(r, t, i, l);
  }
  function mz(r, e, t, i) {
    var n = al(t - r),
      a,
      o,
      s = i[0] > i[1],
      l = e === "start" && !s || e !== "start" && s;
    return oa(n - Pn / 2) ? (o = l ? "bottom" : "top", a = "center") : oa(n - Pn * 1.5) ? (o = l ? "top" : "bottom", a = "center") : (o = "middle", n < Pn * 1.5 && n > Pn / 2 ? a = l ? "left" : "right" : a = l ? "right" : "left"), {
      rotation: n,
      textAlign: a,
      textVerticalAlign: o
    };
  }
  function gz(r, e, t) {
    var i = r.axis,
      n = r.get(["axisLabel", "customValues"]);
    if (Gw(i)) return;
    function a(u, f, c) {
      var p = qr(e[f]),
        h = qr(e[c]),
        v = i.scale;
      if (!(!p || !h)) {
        if (u == null) {
          if (!t && n) return;
          var d = Rn(p.label).labelInfo.tick;
          if (di(v) && d.notNice || Ze(v) && d.offInterval) {
            Ts(p.label);
            return;
          }
        }
        if (u === !1 || p.suggestIgnore) {
          Ts(p.label);
          return;
        }
        if (h.suggestIgnore) {
          Ts(h.label);
          return;
        }
        var g = .1;
        if (!t) {
          var m = [0, 0, 0, 0];
          p = uy({
            marginForce: m
          }, p), h = uy({
            marginForce: m
          }, h);
        }
        th(p, h, null, {
          touchThreshold: g
        }) && Ts(u ? h.label : p.label);
      }
    }
    var o = r.get(["axisLabel", "showMinLabel"]),
      s = r.get(["axisLabel", "showMaxLabel"]),
      l = e.length;
    a(o, 0, 1), a(s, l - 1, l - 2);
  }
  function yz(r, e, t) {
    r.showMinorTicks || T(e, function (i) {
      if (i && i.label.ignore) for (var n = 0; n < t.length; n++) {
        var a = t[n],
          o = iA(a),
          s = Rn(i.label);
        if (o.tickValue != null && !o.onBand && o.tickValue === s.labelInfo.tick.value) {
          Ts(a);
          return;
        }
      }
    });
  }
  function Ts(r) {
    r && (r.ignore = !0);
  }
  function aA(r, e, t, i, n) {
    for (var a = [], o = [], s = [], l = 0; l < r.length; l++) {
      var u = r[l].coord;
      o[0] = u, o[1] = 0, s[0] = u, s[1] = t, e && (je(o, o, e), je(s, s, e));
      var f = new sr({
        shape: {
          x1: o[0],
          y1: o[1],
          x2: s[0],
          y2: s[1]
        },
        style: i,
        z2: 2,
        autoBatch: !0,
        silent: !0
      });
      Da(f.shape, f.style.lineWidth), f.anid = n + "_" + r[l].tickValue, a.push(f);
      var c = iA(f);
      c.onBand = !!r[l].onBand, c.tickValue = r[l].tickValue;
    }
    return a;
  }
  function _z(r, e, t, i) {
    var n = i.axis,
      a = i.getModel("axisTick"),
      o = a.get("show");
    if (o === "auto" && (o = !0, r.raw.axisTickAutoShow != null && (o = !!r.raw.axisTickAutoShow)), !o || n.scale.isBlank()) return [];
    for (var s = a.getModel("lineStyle"), l = r.tickDirection * a.get("length"), u = n.getTicksCoords(), f = aA(u, t.transform, l, ie(s.getLineStyle(), {
        stroke: i.get(["axisLine", "lineStyle", "color"])
      }), "ticks"), c = 0; c < f.length; c++) e.add(f[c]);
    return f;
  }
  function xz(r, e, t, i, n) {
    var a = i.axis,
      o = i.getModel("minorTick");
    if (!(!r.showMinorTicks || a.scale.isBlank())) {
      var s = a.getMinorTicksCoords();
      if (s.length) for (var l = o.getModel("lineStyle"), u = n * o.get("length"), f = ie(l.getLineStyle(), ie(i.getModel("axisTick").getLineStyle(), {
          stroke: i.get(["axisLine", "lineStyle", "color"])
        })), c = 0; c < s.length; c++) for (var p = aA(s[c], t.transform, u, f, "minorticks_" + c), h = 0; h < p.length; h++) e.add(p[h]);
    }
  }
  function rA(r, e, t) {
    if (oA(r)) {
      var i = r.axisLabelsCreationContext,
        n = i.out.noPxChangeTryDetermine;
      if (t.noPxChange) {
        for (var a = !0, o = 0; o < n.length; o++) a = a && n[o]();
        if (a) return !1;
      }
      n.length && (e.remove(r.labelGroup), _y(r, null, null, null));
    }
    return !0;
  }
  function Sz(r, e, t, i, n, a) {
    var o = n.axis,
      s = _i(r.raw.axisLabelShow, n.get(["axisLabel", "show"])),
      l = new ge();
    t.add(l);
    var u = Ss(i);
    if (!s || o.scale.isBlank()) {
      _y(e, [], l, u);
      return;
    }
    var f = n.getModel("axisLabel"),
      c = o.getViewLabels(u),
      p = (_i(r.raw.labelRotate, f.get("rotate")) || 0) * Pn / 180,
      h = $a.innerTextLayout(r.rotation, p, r.labelDirection),
      v = n.getCategories && n.getCategories(!0),
      d = [],
      g = n.get("triggerEvent"),
      m = 1 / 0,
      y = -1 / 0;
    T(c, function (x, S) {
      var b,
        w = x.tick,
        C = x.formattedLabel,
        M = x.rawLabel,
        A = f,
        D = Xi(o.scale, w);
      if (v && v[D]) {
        var I = v[D];
        V(I) && I.textStyle && (A = new Ce(I.textStyle, f, n.ecModel));
      }
      var E = A.getTextColor() || n.get(["axisLine", "lineStyle", "color"]),
        O = A.getShallow("align", !0) || h.textAlign,
        N = G(A.getShallow("alignMinLabel", !0), O),
        z = G(A.getShallow("alignMaxLabel", !0), O),
        X = A.getShallow("verticalAlign", !0) || A.getShallow("baseline", !0) || h.textVerticalAlign,
        B = G(A.getShallow("verticalAlignMinLabel", !0), X),
        K = G(A.getShallow("verticalAlignMaxLabel", !0), X),
        j = 10 + (((b = w.time) === null || b === void 0 ? void 0 : b.level) || 0);
      m = Math.min(m, j), y = Math.max(y, j);
      var Q = new Se({
        x: 0,
        y: 0,
        rotation: 0,
        silent: $a.isLabelSilent(n),
        z2: j,
        style: ot(A, {
          text: C,
          align: S === 0 ? N : S === c.length - 1 ? z : O,
          verticalAlign: S === 0 ? B : S === c.length - 1 ? K : X,
          fill: Y(E) ? E(o.type === "category" ? M : o.type === "value" ? D + "" : D, S) : E
        })
      });
      Q.anid = "label_" + D;
      var $ = Rn(Q);
      if ($.labelInfo = x, $.layoutRotation = h.rotation, Wo({
        el: Q,
        componentModel: n,
        itemName: C,
        formatterParamsExtra: {
          isTruncated: function () {
            return Q.isTruncated;
          },
          value: M,
          tickIndex: S
        }
      }), g) {
        var re = $a.makeAxisEventDataBase(n);
        re.targetType = "axisLabel", re.value = M, re.tickIndex = S;
        var J = x.tick.break;
        if (J) {
          var de = J.parsedBreak;
          re.break = {
            start: de.vmin,
            end: de.vmax
          };
        }
        o.type === "category" && (re.dataIndex = D), ve(Q).eventData = re, J && wz(n, a, Q, J);
      }
      d.push(Q), l.add(Q);
    });
    var _ = k(d, function (x) {
      return {
        label: x,
        priority: Rn(x).labelInfo.tick.break ? x.z2 + (y - m + 1) : x.z2,
        defaultAttr: {
          ignore: x.ignore
        }
      };
    });
    _y(e, _, l, u);
  }
  function oA(r) {
    return !!r.labelLayoutList;
  }
  function _y(r, e, t, i) {
    r.labelLayoutList = e, r.labelGroup = t, r.axisLabelsCreationContext = i;
  }
  function bz(r, e, t, i) {
    var n = e.get(["axisLabel", "margin"]);
    T(t, function (a, o) {
      var s = qr(a);
      if (s) {
        var l = s.label,
          u = Rn(l);
        s.suggestIgnore = l.ignore, l.ignore = !1, an(Zi, Tz);
        var f = e.axis;
        Zi.x = f.dataToCoord(Xi(f.scale, u.labelInfo.tick)), Zi.y = r.labelOffset + r.labelDirection * n, Zi.rotation = u.layoutRotation, i.add(Zi), Zi.updateTransform(), i.remove(Zi), Zi.decomposeTransform(), an(l, Zi), l.markRedraw(), ou(s, !0), qr(s);
      }
    });
  }
  var Zi = new fe(),
    Tz = new fe();
  function Ty(r) {
    return !!r;
  }
  function wz(r, e, t, i) {
    t.on("click", function (n) {
      var a = {
        type: eA,
        breaks: [{
          start: i.parsedBreak.breakOption.start,
          end: i.parsedBreak.breakOption.end
        }]
      };
      a[r.axis.dim + "AxisIndex"] = r.componentIndex, e.dispatchAction(a);
    });
  }
  function Cz(r, e, t) {
    var i = Be();
    if (i) {
      var n = i.retrieveAxisBreakPairs(t, function (o) {
          return o && Rn(o.label).labelInfo.tick.break;
        }, !0),
        a = r.get(["breakLabelLayout", "moveOverlap"], !0);
      (a === !0 || a === "auto") && T(n, function (o) {
        Ja().adjustBreakLabelPair(r.axis.inverse, e, [qr(t[o[0]]), qr(t[o[1]])]);
      });
    }
  }
  var lh = $a;
  function fu(r, e, t) {
    t = t || {};
    var i = e.axis,
      n = {},
      a = i.getAxesOnZeroOf()[0],
      o = i.position,
      s = a ? "onZero" : o,
      l = i.dim,
      u = [r.x, r.x + r.width, r.y, r.y + r.height],
      f = {
        left: 0,
        right: 1,
        top: 0,
        bottom: 1,
        onZero: 2
      },
      c = e.get("offset") || 0,
      p = l === "x" ? [u[2] - c, u[3] + c] : [u[0] - c, u[1] + c];
    if (a) {
      var h = a.toGlobalCoord(a.dataToCoord(0));
      p[f.onZero] = Math.max(Math.min(h, p[1]), p[0]);
    }
    n.position = [l === "y" ? p[f[s]] : u[0], l === "x" ? p[f[s]] : u[3]], n.rotation = Math.PI / 2 * (l === "x" ? 0 : 1);
    var v = {
      top: -1,
      bottom: 1,
      left: -1,
      right: 1
    };
    n.labelDirection = n.tickDirection = n.nameDirection = v[o], n.labelOffset = a ? p[f[o]] - p[f.onZero] : 0, e.get(["axisTick", "inside"]) && (n.tickDirection = -n.tickDirection), _i(t.labelInside, e.get(["axisLabel", "inside"])) && (n.labelDirection = -n.labelDirection);
    var d = e.get(["axisLabel", "rotate"]);
    return n.labelRotate = s === "top" ? -d : d, n.z2 = 1, n;
  }
  function sA(r) {
    return r.coordinateSystem && r.coordinateSystem.type === "cartesian2d";
  }
  function lA(r) {
    var e = {
      xAxisModel: null,
      yAxisModel: null
    };
    return T(e, function (t, i) {
      var n = i.replace(/Model$/, ""),
        a = r.getReferringComponents(n, Ge).models[0];
      e[i] = a;
    }), e;
  }
  function uA(r, e, t, i, n, a) {
    for (var o = fu(r, t), s = !1, l = !1, u = 0; u < e.length; u++) Op(e[u].getOtherAxis(t.axis).scale) && (s = l = !0, t.axis.type === "category" && t.axis.onBand && (l = !1));
    return o.axisLineAutoShow = s, o.axisTickAutoShow = l, o.defaultNameMoveOverlap = a, new lh(t, i, o, n);
  }
  function fA(r, e, t) {
    var i = fu(e, t);
    if (0) var n;
    r.updateCfg(i);
  }
  function cA() {
    $w("liPosMinGap", Mz);
  }
  function Mz(r, e, t) {
    var i = H(),
      n = t.serUids,
      a = t.liPosMinGap,
      o,
      s = e.axis,
      l = s.scale,
      u = l.needTransform(),
      f = l.getFilter ? l.getFilter() : null,
      c = Yc(f);
    function p(_) {
      qp(r, e.sers, function (x) {
        var S = x.getRawData(),
          b = S.getDimensionIndex(S.mapDimension(s.dim));
        b >= 0 && _(b, x, S.getStore());
      });
    }
    var h = 0;
    if (p(function (_, x, S) {
      i.set(x.uid, 1), (!n || !n.hasKey(x.uid)) && (o = !0), h += S.count();
    }), (!n || n.keys().length !== i.keys().length) && (o = !0), !o && a != null) {
      e.liPosMinGap = a;
      return;
    }
    oh(eo, h);
    var v = 0;
    p(function (_, x, S) {
      for (var b = 0, w = S.count(); b < w; ++b) {
        var C = S.get(_, b);
        isFinite(C) && (!f || Xc(c, C)) && (u && (C = l.transformIn(C, null)), eo.arr[v++] = C);
      }
    });
    var d = eo.typed ? eo.arr.subarray(0, v) : (eo.arr.length = v, eo.arr);
    eo.typed ? d.sort() : it(d);
    for (var g = 1 / 0, m = 1; m < v; ++m) {
      var y = d[m] - d[m - 1];
      y > 0 && y < g && (g = y);
    }
    t.liPosMinGap = e.liPosMinGap = nt(g) ? g : v > 0 ? Zp : Yw, t.serUids = i;
  }
  var eo = oh({
    ctor: FC
  }, 50);
  function pA(r) {
    return function (e, t) {
      var i = Qt(e, {
        fromStat: {
          key: r
        }
      });
      if (nt(i.w2)) return [-i.w2 / 2, i.w2 / 2];
    };
  }
  function cu(r, e) {
    return r + Xp + e;
  }
  function hA(r) {
    return cA(), {
      liPosMinGap: !Ze(r.scale)
    };
  }
  var qi = "bar";
  function vA(r, e, t, i) {
    tC(r, {
      key: e,
      seriesType: t,
      coordSysType: i,
      getMetrics: hA
    });
  }
  function dA(r) {
    var e = r.scale.rawExtentInfo.makeRenderInfo().startValue;
    return e;
  }
  var wy = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    },
    pu = ["25%", "25%"],
    Or = "cartesian2d",
    Dz = function (r) {
      L(e, r);
      function e() {
        return r !== null && r.apply(this, arguments) || this;
      }
      return e.prototype.mergeDefaultAndTheme = function (t, i) {
        var n = Dr(t.outerBounds);
        r.prototype.mergeDefaultAndTheme.apply(this, arguments), n && t.outerBounds && fr(t.outerBounds, n);
      }, e.prototype.mergeOption = function (t, i) {
        r.prototype.mergeOption.apply(this, arguments), this.option.outerBounds && t.outerBounds && fr(this.option.outerBounds, t.outerBounds);
      }, e.type = "grid", e.dependencies = ["xAxis", "yAxis"], e.layoutMode = "box", e.defaultOption = {
        show: !1,
        z: 0,
        left: "15%",
        top: 65,
        right: "10%",
        bottom: 80,
        containLabel: !1,
        outerBoundsMode: "auto",
        outerBounds: wy,
        outerBoundsContain: "all",
        outerBoundsClampWidth: pu[0],
        outerBoundsClampHeight: pu[1],
        backgroundColor: F.color.transparent,
        borderWidth: 1,
        borderColor: F.color.neutral30
      }, e;
    }(ye),
    mA = Dz;
  var Ez = Io(),
    Iz = "__ec_stack_";
  function gA(r) {
    return r.get("stack") || Iz + r.seriesIndex;
  }
  function Oz(r, e) {
    var t = Lz(r, e);
    return t.columnMap = Pz(t), t;
  }
  function Lz(r, e) {
    var t = cu(e, Or),
      i = [],
      n = Qt(r, {
        fromStat: {
          key: t
        },
        min: 1
      });
    return Wg(r, t, function (a) {
      i.push({
        barWidth: ze(a.get("barWidth"), n.w),
        barMaxWidth: ze(a.get("barMaxWidth"), n.w),
        barMinWidth: ze(a.get("barMinWidth") || (xA(a) ? .5 : 1), n.w),
        barGap: a.get("barGap"),
        barCategoryGap: a.get("barCategoryGap"),
        defaultBarGap: a.get("defaultBarGap"),
        stackId: gA(a)
      });
    }), {
      bandWidthResult: n,
      seriesInfo: i
    };
  }
  function Pz(r) {
    var e = r.bandWidthResult.w,
      t = e,
      i = 0,
      n,
      a,
      o = [],
      s = {};
    T(r.seriesInfo, function (d, g) {
      g || (a = d.defaultBarGap || 0);
      var m = d.stackId;
      Oe(s, m) || i++;
      var y = s[m];
      y || (y = s[m] = {
        width: 0,
        maxWidth: 0
      }, o.push(m));
      var _ = d.barWidth;
      _ && !y.width && (y.width = _, _ = Pe(t, _), t -= _);
      var x = d.barMaxWidth;
      x && (y.maxWidth = x);
      var S = d.barMinWidth;
      S && (y.minWidth = S);
      var b = d.barGap;
      b != null && (a = b);
      var w = d.barCategoryGap;
      w != null && (n = w);
    }), n == null && (n = he(35 - o.length * 4, 15) + "%");
    var l = ze(n, e),
      u = ze(a, 1),
      f = (t - l) / (i + (i - 1) * u);
    f = he(f, 0), T(o, function (d) {
      var g = s[d],
        m = g.maxWidth,
        y = g.minWidth;
      if (g.width) {
        var _ = g.width;
        m && (_ = Pe(_, m)), y && (_ = he(_, y)), g.width = _, t -= _ + u * _, i--;
      } else {
        var _ = f;
        m && m < _ && (_ = Pe(m, t)), y && y > _ && (_ = y), _ !== f && (g.width = _, t -= _ + u * _, i--);
      }
    }), f = (t - l) / (i + (i - 1) * u), f = he(f, 0);
    var c = 0,
      p;
    T(o, function (d) {
      var g = s[d];
      g.width || (g.width = f), p = g, c += g.width * (1 + u);
    }), p && (c -= p.width * u);
    var h = {},
      v = -c / 2;
    return T(o, function (d) {
      var g = s[d];
      h[d] = h[d] || {
        bandWidth: e,
        offset: v,
        width: g.width
      }, v += g.width * (1 + u);
    }), h;
  }
  function yA(r) {
    return {
      seriesType: r,
      overallReset: function (e) {
        var t = cu(r, Or);
        Jw(e, t, function (i) {
          var n = Oz(i, r);
          Wg(i, t, function (a) {
            var o = n.columnMap[gA(a)];
            a.getData().setLayout({
              bandWidth: o.bandWidth,
              offset: o.offset,
              size: o.width
            });
          });
        });
      }
    };
  }
  function _A(r) {
    return {
      seriesType: r,
      plan: Fa(),
      reset: function (e) {
        if (sA(e)) {
          var t = e.getData(),
            i = e.coordinateSystem,
            n = i.getBaseAxis(),
            a = i.getOtherAxis(n),
            o = t.getDimensionIndex(t.mapDimension(a.dim)),
            s = t.getDimensionIndex(t.mapDimension(n.dim)),
            l = e.get("showBackground", !0),
            u = t.mapDimension(a.dim),
            f = t.getCalculationInfo("stackResultDimension"),
            c = Xr(t, u) && !!t.getCalculationInfo("stackedOnSeries"),
            p = a.isHorizontal(),
            h = a.toGlobalCoord(a.dataToCoord(dA(a))),
            v = xA(e),
            d = e.get("barMinHeight") || 0,
            g = f && t.getDimensionIndex(f),
            m = t.getLayout("size"),
            y = t.getLayout("offset");
          return {
            progress: function (_, x) {
              for (var S = _.count, b = v && pr(S * 3), w = v && l && pr(S * 3), C = v && pr(S), M = i.master.getRect(), A = p ? M.width : M.height, D, I = x.getStore(), E = 0; (D = _.next()) != null;) {
                var O = I.get(c ? g : o, D),
                  N = I.get(s, D),
                  z = h,
                  X = void 0;
                c && (X = +O - I.get(o, D));
                var B = void 0,
                  K = void 0,
                  j = void 0,
                  Q = void 0;
                if (p) {
                  var $ = i.dataToPoint([O, N]);
                  c && (z = i.dataToPoint([X, N])[0]), B = z, K = $[1] + y, j = $[0] - z, Q = m, Ie(j) < d && (j = (j < 0 ? -1 : 1) * d);
                } else {
                  var $ = i.dataToPoint([N, O]);
                  c && (z = i.dataToPoint([N, X])[1]), B = $[0] + y, K = z, j = m, Q = $[1] - z, Ie(Q) < d && (Q = (Q <= 0 ? -1 : 1) * d);
                }
                v ? (b[E] = B, b[E + 1] = K, b[E + 2] = p ? j : Q, w && (w[E] = p ? M.x : B, w[E + 1] = p ? K : M.y, w[E + 2] = A), C[D] = D) : x.setItemLayout(D, {
                  x: B,
                  y: K,
                  width: j,
                  height: Q
                }), E += 3;
              }
              v && x.setLayout({
                largePoints: b,
                largeDataIndices: C,
                largeBackgroundPoints: w,
                valueAxisHorizontal: p
              });
            }
          };
        }
      }
    };
  }
  function xA(r) {
    return r.pipelineContext && r.pipelineContext.large;
  }
  function Rz(r) {
    return pA(cu(r, Or));
  }
  function SA(r) {
    Ez(r, function () {
      function e(t) {
        var i = cu(t, Or);
        vA(r, i, t, Or), fC(i, Rz(t));
      }
      e("bar"), e("pictorialBar");
    });
  }
  var bA = function (r) {
    L(e, r);
    function e() {
      var t = r !== null && r.apply(this, arguments) || this;
      return t.type = e.type, t;
    }
    return e.prototype.getInitialData = function (t, i) {
      return vi(null, this, {
        useEncodeDefaulter: !0
      });
    }, e.prototype.getMarkerPosition = function (t, i, n) {
      var a = this.coordinateSystem;
      if (a && a.clampData) {
        var o = a.clampData(t),
          s = a.dataToPoint(o);
        if (n) T(a.getAxes(), function (p, h) {
          if (p.type === "category" && i != null) {
            var v = p.getTicksCoords(),
              d = p.getTickModel().get("alignWithLabel"),
              g = o[h],
              m = i[h] === "x1" || i[h] === "y1";
            if (m && !d && (g += 1), v.length < 2) return;
            if (v.length === 2) {
              s[h] = p.toGlobalCoord(p.getExtent()[m ? 1 : 0]);
              return;
            }
            for (var y = void 0, _ = void 0, x = 1, S = 0; S < v.length; S++) {
              var b = v[S].coord,
                w = S === v.length - 1 ? v[S - 1].tickValue + x : v[S].tickValue;
              if (w === g) {
                _ = b;
                break;
              } else if (w < g) y = b;else if (y != null && w > g) {
                _ = (b + y) / 2;
                break;
              }
              S === 1 && (x = w - v[0].tickValue);
            }
            _ == null && (y ? y && (_ = v[v.length - 1].coord) : _ = v[0].coord), s[h] = p.toGlobalCoord(_);
          }
        });else {
          var l = this.getData(),
            u = l.getLayout("offset"),
            f = l.getLayout("size"),
            c = a.getBaseAxis().isHorizontal() ? 0 : 1;
          s[c] += u + f / 2;
        }
        return s;
      }
      return [NaN, NaN];
    }, e.prototype.__requireStartValue = function (t) {
      return this.getBaseAxis() !== t;
    }, e.type = "series.__base_bar__", e.defaultOption = {
      z: 2,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      barMinHeight: 0,
      barMinAngle: 0,
      large: !1,
      largeThreshold: 400,
      progressive: 3e3,
      progressiveChunkMode: "mod",
      defaultBarGap: "10%"
    }, e;
  }(bt);
  bt.registerClass(bA);
  var Cy = bA;
  var Nz = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = e.type, t;
      }
      return e.prototype.getInitialData = function () {
        return vi(null, this, {
          useEncodeDefaulter: !0,
          createInvertedIndices: !!this.get("realtimeSort", !0) || null
        });
      }, e.prototype.getProgressive = function () {
        return this.get("large") ? this.get("progressive") : !1;
      }, e.prototype.__preparePipelineContext = function (t, i) {
        var n = Of(this, t, i);
        return n.progressiveRender && (n.large = !0), n;
      }, e.prototype.brushSelector = function (t, i, n) {
        return n.rect(i.getItemLayout(t));
      }, e.type = "series." + qi, e.dependencies = ["grid", "polar"], e.defaultOption = Ar(Cy.defaultOption, {
        clip: !0,
        roundCap: !1,
        showBackground: !1,
        backgroundStyle: {
          color: "rgba(180, 180, 180, 0.2)",
          borderColor: null,
          borderWidth: 0,
          borderType: "solid",
          borderRadius: 0,
          shadowBlur: 0,
          shadowColor: null,
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          opacity: 1
        },
        select: {
          itemStyle: {
            borderColor: F.color.primary,
            borderWidth: 2
          }
        },
        realtimeSort: !1
      }), e;
    }(Cy),
    TA = Nz;
  var kz = function () {
      function r() {
        this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
      }
      return r;
    }(),
    zz = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this, t) || this;
        return i.type = "sausage", i;
      }
      return e.prototype.getDefaultShape = function () {
        return new kz();
      }, e.prototype.buildPath = function (t, i) {
        var n = i.cx,
          a = i.cy,
          o = Math.max(i.r0 || 0, 0),
          s = Math.max(i.r, 0),
          l = (s - o) * .5,
          u = o + l,
          f = i.startAngle,
          c = i.endAngle,
          p = i.clockwise,
          h = Math.PI * 2,
          v = p ? c - f < h : f - c < h;
        v || (f = c - (p ? h : -h));
        var d = Math.cos(f),
          g = Math.sin(f),
          m = Math.cos(c),
          y = Math.sin(c);
        v ? (t.moveTo(d * o + n, g * o + a), t.arc(d * u + n, g * u + a, l, -Math.PI + f, f, !p)) : t.moveTo(d * s + n, g * s + a), t.arc(n, a, s, f, c, !p), t.arc(m * u + n, y * u + a, l, c - Math.PI * 2, c - Math.PI, !p), o !== 0 && t.arc(n, a, o, c, f, p);
      }, e;
    }(le),
    Ay = zz;
  function wA(r, e) {
    e = e || {};
    var t = e.isRoundCap;
    return function (i, n, a) {
      var o = n.position;
      if (!o || o instanceof Array) return na(i, n, a);
      var s = r(o),
        l = n.distance != null ? n.distance : 5,
        u = this.shape,
        f = u.cx,
        c = u.cy,
        p = u.r,
        h = u.r0,
        v = (p + h) / 2,
        d = u.startAngle,
        g = u.endAngle,
        m = (d + g) / 2,
        y = t ? Math.abs(p - h) / 2 : 0,
        _ = Math.cos,
        x = Math.sin,
        S = f + p * _(d),
        b = c + p * x(d),
        w = "left",
        C = "top";
      switch (s) {
        case "startArc":
          S = f + (h - l) * _(m), b = c + (h - l) * x(m), w = "center", C = "top";
          break;
        case "insideStartArc":
          S = f + (h + l) * _(m), b = c + (h + l) * x(m), w = "center", C = "bottom";
          break;
        case "startAngle":
          S = f + v * _(d) + uh(d, l + y, !1), b = c + v * x(d) + fh(d, l + y, !1), w = "right", C = "middle";
          break;
        case "insideStartAngle":
          S = f + v * _(d) + uh(d, -l + y, !1), b = c + v * x(d) + fh(d, -l + y, !1), w = "left", C = "middle";
          break;
        case "middle":
          S = f + v * _(m), b = c + v * x(m), w = "center", C = "middle";
          break;
        case "endArc":
          S = f + (p + l) * _(m), b = c + (p + l) * x(m), w = "center", C = "bottom";
          break;
        case "insideEndArc":
          S = f + (p - l) * _(m), b = c + (p - l) * x(m), w = "center", C = "top";
          break;
        case "endAngle":
          S = f + v * _(g) + uh(g, l + y, !0), b = c + v * x(g) + fh(g, l + y, !0), w = "left", C = "middle";
          break;
        case "insideEndAngle":
          S = f + v * _(g) + uh(g, -l + y, !0), b = c + v * x(g) + fh(g, -l + y, !0), w = "right", C = "middle";
          break;
        default:
          return na(i, n, a);
      }
      return i = i || {}, i.x = S, i.y = b, i.align = w, i.verticalAlign = C, i;
    };
  }
  function CA(r, e, t, i) {
    if (ce(i)) {
      r.setTextConfig({
        rotation: i
      });
      return;
    } else if (P(e)) {
      r.setTextConfig({
        rotation: 0
      });
      return;
    }
    var n = r.shape,
      a = n.clockwise ? n.startAngle : n.endAngle,
      o = n.clockwise ? n.endAngle : n.startAngle,
      s = (a + o) / 2,
      l,
      u = t(e);
    switch (u) {
      case "startArc":
      case "insideStartArc":
      case "middle":
      case "insideEndArc":
      case "endArc":
        l = s;
        break;
      case "startAngle":
      case "insideStartAngle":
        l = a;
        break;
      case "endAngle":
      case "insideEndAngle":
        l = o;
        break;
      default:
        r.setTextConfig({
          rotation: 0
        });
        return;
    }
    var f = Math.PI * 1.5 - l;
    u === "middle" && f > Math.PI / 2 && f < Math.PI * 1.5 && (f -= Math.PI), r.setTextConfig({
      rotation: f
    });
  }
  function uh(r, e, t) {
    return e * Math.sin(r) * (t ? -1 : 1);
  }
  function fh(r, e, t) {
    return e * Math.cos(r) * (t ? 1 : -1);
  }
  function AA(r, e, t) {
    var i = r.get("borderRadius");
    if (i == null) return t ? {
      cornerRadius: 0
    } : null;
    P(i) || (i = [i, i, i, i]);
    var n = Math.abs(e.r || 0 - e.r0 || 0);
    return {
      cornerRadius: k(i, function (a) {
        return Ht(a, n);
      })
    };
  }
  var My = Math.max,
    Dy = Math.min,
    Uz = function (r) {
      L(e, r);
      function e() {
        var t = r.call(this) || this;
        return t.type = qi, t._isFirstFrame = !0, t;
      }
      return e.prototype.render = function (t, i, n, a) {
        this._model = t, this._removeOnRenderedListener(n), this._updateDrawMode(t);
        var o = t.get("coordinateSystem");
        (o === "cartesian2d" || o === "polar") && (this._progressiveEls = null, this._isLargeDraw ? this._renderLarge(t, i, n) : this._renderNormal(t, i, n, a));
      }, e.prototype.incrementalPrepareRender = function (t) {
        this._clear(), this._updateDrawMode(t), this._updateLargeClip(t);
      }, e.prototype.incrementalRender = function (t, i) {
        this._progressiveEls = [], this._incrementalRenderLarge(t, i);
      }, e.prototype.eachRendered = function (t) {
        zi(this._progressiveEls || this.group, t);
      }, e.prototype._updateDrawMode = function (t) {
        var i = t.pipelineContext.large;
        (this._isLargeDraw == null || i !== this._isLargeDraw) && (this._isLargeDraw = i, this._clear());
      }, e.prototype._renderNormal = function (t, i, n, a) {
        var o = this.group,
          s = t.getData(),
          l = this._data,
          u = t.coordinateSystem,
          f = u.getBaseAxis(),
          c;
        u.type === "cartesian2d" ? c = f.isHorizontal() : u.type === "polar" && (c = f.dim === "angle");
        var p = t.isAnimationEnabled() ? t : null,
          h = Bz(t, u);
        h && this._enableRealtimeSort(h, s, n);
        var v = t.get("clip", !0) || h,
          d = u.getArea();
        o.removeClipPath();
        var g = t.get("roundCap", !0),
          m = t.get("showBackground", !0),
          y = t.getModel("backgroundStyle"),
          _ = y.get("borderRadius") || 0,
          x = [],
          S = this._backgroundEls,
          b = a && a.isInitSort,
          w = a && a.type === "changeAxisOrder";
        function C(D) {
          var I = ch[u.type](s, D);
          if (!I) return null;
          var E = Xz(u, c, I);
          return E.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? E.setShape("r", _) : E.setShape("cornerRadius", _), x[D] = E, E;
        }
        s.diff(l).add(function (D) {
          var I = s.getItemModel(D),
            E = ch[u.type](s, D, I);
          if (E && (m && C(D), !(!s.hasValue(D) || !OA[u.type](E)))) {
            var O = !1;
            v && (O = MA[u.type](d, E));
            var N = DA[u.type](t, s, D, E, c, p, f.model, !1, g);
            h && (N.forceLabelAnimation = !0), LA(N, s, D, I, E, t, c, u.type === "polar"), b ? N.attr({
              shape: E
            }) : h ? EA(h, p, N, E, D, c, !1, !1) : Mt(N, {
              shape: E
            }, t, D), s.setItemGraphicEl(D, N), o.add(N), N.ignore = O;
          }
        }).update(function (D, I) {
          var E = s.getItemModel(D),
            O = ch[u.type](s, D, E);
          if (O) {
            if (m) {
              var N = void 0;
              S.length === 0 ? N = C(I) : (N = S[I], N.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? N.setShape("r", _) : N.setShape("cornerRadius", _), x[D] = N);
              var z = ch[u.type](s, D),
                X = zA(c, z, u);
              Ye(N, {
                shape: X
              }, p, D);
            }
            var B = l.getItemGraphicEl(I);
            if (!s.hasValue(D) || !OA[u.type](O)) {
              o.remove(B);
              return;
            }
            var K = !1;
            v && (K = MA[u.type](d, O), K && o.remove(B));
            var j = B && (B.type === "sector" && g || B.type === "sausage" && !g);
            if (j && (B && Fo(B, t, I), B = null), B ? oc(B) : B = DA[u.type](t, s, D, O, c, p, f.model, !0, g), h && (B.forceLabelAnimation = !0), w) {
              var Q = B.getTextContent();
              if (Q) {
                var $ = Xo(Q);
                $.prevValue != null && ($.prevValue = $.value);
              }
            } else LA(B, s, D, E, O, t, c, u.type === "polar");
            b ? B.attr({
              shape: O
            }) : h ? EA(h, p, B, O, D, c, !0, w) : Ye(B, {
              shape: O
            }, t, D, null), s.setItemGraphicEl(D, B), B.ignore = K, o.add(B);
          }
        }).remove(function (D) {
          var I = l.getItemGraphicEl(D);
          I && Fo(I, t, D);
        }).execute();
        var M = this._backgroundGroup || (this._backgroundGroup = new ge());
        M.removeAll();
        for (var A = 0; A < x.length; ++A) M.add(x[A]);
        o.add(M), this._backgroundEls = x, this._data = s;
      }, e.prototype._renderLarge = function (t, i, n) {
        this._clear(), RA(t, this.group), this._updateLargeClip(t);
      }, e.prototype._incrementalRenderLarge = function (t, i) {
        this._removeBackground(), RA(i, this.group, this._progressiveEls, !0);
      }, e.prototype._updateLargeClip = function (t) {
        var i = t.get("clip", !0) && YC(t.coordinateSystem, !1, t),
          n = this.group;
        i ? n.setClipPath(i) : n.removeClipPath();
      }, e.prototype._enableRealtimeSort = function (t, i, n) {
        var a = this;
        if (i.count()) {
          var o = t.baseAxis;
          if (this._isFirstFrame) this._dispatchInitSort(i, t, n), this._isFirstFrame = !1;else {
            var s = function (l) {
              var u = i.getItemGraphicEl(l),
                f = u && u.shape;
              return f && Math.abs(o.isHorizontal() ? f.height : f.width) || 0;
            };
            this._onRendered = function () {
              a._updateSortWithinSameData(i, s, o, n);
            }, n.getZr().on("rendered", this._onRendered);
          }
        }
      }, e.prototype._dataSort = function (t, i, n) {
        var a = [];
        return t.each(t.mapDimension(i.dim), function (o, s) {
          var l = n(s);
          l = l ?? NaN, a.push({
            dataIndex: s,
            mappedValue: l,
            ordinalNumber: o
          });
        }), a.sort(function (o, s) {
          return s.mappedValue - o.mappedValue;
        }), {
          ordinalNumbers: k(a, function (o) {
            return o.ordinalNumber;
          })
        };
      }, e.prototype._isOrderChangedWithinSameData = function (t, i, n) {
        for (var a = n.scale, o = t.mapDimension(n.dim), s = Number.MAX_VALUE, l = 0, u = a.getOrdinalMeta().categories.length; l < u; ++l) {
          var f = t.rawIndexOf(o, a.getRawOrdinalNumber(l)),
            c = f < 0 ? Number.MIN_VALUE : i(t.indexOfRawIndex(f));
          if (c > s) return !0;
          s = c;
        }
        return !1;
      }, e.prototype._isOrderDifferentInView = function (t, i) {
        for (var n = i.scale, a = n.getExtent(), o = Math.max(0, a[0]), s = Math.min(a[1], n.getOrdinalMeta().categories.length - 1); o <= s; ++o) if (t.ordinalNumbers[o] !== n.getRawOrdinalNumber(o)) return !0;
      }, e.prototype._updateSortWithinSameData = function (t, i, n, a) {
        if (this._isOrderChangedWithinSameData(t, i, n)) {
          var o = this._dataSort(t, n, i);
          this._isOrderDifferentInView(o, n) && (this._removeOnRenderedListener(a), a.dispatchAction({
            type: "changeAxisOrder",
            componentType: n.dim + "Axis",
            axisId: n.index,
            sortInfo: o
          }));
        }
      }, e.prototype._dispatchInitSort = function (t, i, n) {
        var a = i.baseAxis,
          o = this._dataSort(t, a, function (s) {
            return t.get(t.mapDimension(i.otherAxis.dim), s);
          });
        n.dispatchAction({
          type: "changeAxisOrder",
          componentType: a.dim + "Axis",
          isInitSort: !0,
          axisId: a.index,
          sortInfo: o
        });
      }, e.prototype.remove = function (t, i) {
        this._clear(this._model), this._removeOnRenderedListener(i);
      }, e.prototype.dispose = function (t, i) {
        this._removeOnRenderedListener(i);
      }, e.prototype._removeOnRenderedListener = function (t) {
        this._onRendered && (t.getZr().off("rendered", this._onRendered), this._onRendered = null);
      }, e.prototype._clear = function (t) {
        var i = this.group,
          n = this._data;
        t && t.isAnimationEnabled() && n && !this._isLargeDraw ? (this._removeBackground(), this._backgroundEls = [], n.eachItemGraphicEl(function (a) {
          Fo(a, t, ve(a).dataIndex);
        })) : i.removeAll(), this._data = null, this._isFirstFrame = !0;
      }, e.prototype._removeBackground = function () {
        this.group.remove(this._backgroundGroup), this._backgroundGroup = null;
      }, e.type = qi, e;
    }(ct),
    MA = {
      cartesian2d: function (r, e) {
        var t = e.width < 0 ? -1 : 1,
          i = e.height < 0 ? -1 : 1;
        t < 0 && (e.x += e.width, e.width = -e.width), i < 0 && (e.y += e.height, e.height = -e.height);
        var n = r.x + r.width,
          a = r.y + r.height,
          o = My(e.x, r.x),
          s = Dy(e.x + e.width, n),
          l = My(e.y, r.y),
          u = Dy(e.y + e.height, a),
          f = s < o,
          c = u < l;
        return e.x = f && o > n ? s : o, e.y = c && l > a ? u : l, e.width = f ? 0 : s - o, e.height = c ? 0 : u - l, t < 0 && (e.x += e.width, e.width = -e.width), i < 0 && (e.y += e.height, e.height = -e.height), f || c;
      },
      polar: function (r, e) {
        var t = e.r0 <= e.r ? 1 : -1;
        if (t < 0) {
          var i = e.r;
          e.r = e.r0, e.r0 = i;
        }
        var n = Dy(e.r, r.r),
          a = My(e.r0, r.r0);
        e.r = n, e.r0 = a;
        var o = n - a < 0;
        if (t < 0) {
          var i = e.r;
          e.r = e.r0, e.r0 = i;
        }
        return o;
      }
    },
    DA = {
      cartesian2d: function (r, e, t, i, n, a, o, s, l) {
        var u = new fe({
          shape: R({}, i),
          z2: 1
        });
        if (u.__dataIndex = t, u.name = "item", a) {
          var f = u.shape,
            c = n ? "height" : "width";
          f[c] = 0;
        }
        return u;
      },
      polar: function (r, e, t, i, n, a, o, s, l) {
        var u = !n && l ? Ay : ci,
          f = new u({
            shape: i,
            z2: 1
          });
        f.name = "item";
        var c = kA(n);
        if (f.calculateTextPosition = wA(c, {
          isRoundCap: u === Ay
        }), a) {
          var p = f.shape,
            h = n ? "r" : "endAngle",
            v = {};
          p[h] = n ? i.r0 : i.startAngle, v[h] = i[h], (s ? Ye : Mt)(f, {
            shape: v
          }, a);
        }
        return f;
      }
    };
  function Bz(r, e) {
    var t = r.get("realtimeSort", !0),
      i = e.getBaseAxis();
    if (t && i.type === "category" && e.type === "cartesian2d") return {
      baseAxis: i,
      otherAxis: e.getOtherAxis(i)
    };
  }
  function EA(r, e, t, i, n, a, o, s) {
    var l, u;
    a ? (u = {
      x: i.x,
      width: i.width
    }, l = {
      y: i.y,
      height: i.height
    }) : (u = {
      y: i.y,
      height: i.height
    }, l = {
      x: i.x,
      width: i.width
    }), s || (o ? Ye : Mt)(t, {
      shape: l
    }, e, n, null);
    var f = e ? r.baseAxis.model : null;
    (o ? Ye : Mt)(t, {
      shape: u
    }, f, n);
  }
  function IA(r, e) {
    for (var t = 0; t < e.length; t++) if (!isFinite(r[e[t]])) return !0;
    return !1;
  }
  var Vz = ["x", "y", "width", "height"],
    Fz = ["cx", "cy", "r", "startAngle", "endAngle"],
    OA = {
      cartesian2d: function (r) {
        return !IA(r, Vz);
      },
      polar: function (r) {
        return !IA(r, Fz);
      }
    },
    ch = {
      cartesian2d: function (r, e, t) {
        var i = r.getItemLayout(e);
        if (!i) return null;
        var n = t ? Gz(t, i) : 0,
          a = i.width > 0 ? 1 : -1,
          o = i.height > 0 ? 1 : -1;
        return {
          x: i.x + a * n / 2,
          y: i.y + o * n / 2,
          width: i.width - a * n,
          height: i.height - o * n
        };
      },
      polar: function (r, e, t) {
        var i = r.getItemLayout(e);
        return {
          cx: i.cx,
          cy: i.cy,
          r0: i.r0,
          r: i.r,
          startAngle: i.startAngle,
          endAngle: i.endAngle,
          clockwise: i.clockwise
        };
      }
    };
