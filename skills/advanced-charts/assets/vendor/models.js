var qS = function (r) {
    L(e, r);
    function e() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return e.prototype.applyTransform = function (t) {}, e;
  }(le);
  function KS(r) {
    return r.setData != null;
  }
  function jS(r, e) {
    var t = GL(r),
      i = R({}, e);
    return i.buildPath = function (n) {
      var a = KS(n);
      if (a && n.canSave()) {
        n.appendPath(t);
        var o = n.getContext();
        o && n.rebuildPath(o, 1);
      } else {
        var o = a ? n.getContext() : n;
        o && t.rebuildPath(o, 1);
      }
    }, i.applyTransform = function (n) {
      Yd(t, n), this.dirtyShape();
    }, i;
  }
  function QS(r, e) {
    return new qS(jS(r, e));
  }
  function JS(r, e) {
    var t = jS(r, e),
      i = function (n) {
        L(a, n);
        function a(o) {
          var s = n.call(this, o) || this;
          return s.applyTransform = t.applyTransform, s.buildPath = t.buildPath, s;
        }
        return a;
      }(qS);
    return i;
  }
  function $S(r, e) {
    for (var t = [], i = r.length, n = 0; n < i; n++) {
      var a = r[n];
      t.push(a.getUpdatedPathProxy(!0));
    }
    var o = new le(e);
    return o.createPathProxy(), o.buildPath = function (s) {
      if (KS(s)) {
        s.appendPath(t);
        var l = s.getContext();
        l && s.rebuildPath(l, 1);
      }
    }, o;
  }
  var YL = function () {
    function r() {
      this.cx = 0, this.cy = 0, this.r = 0;
    }
    return r;
  }();
  var eb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultShape = function () {
      return new YL();
    }, e.prototype.buildPath = function (t, i) {
      t.moveTo(i.cx + i.r, i.cy), t.arc(i.cx, i.cy, i.r, 0, Math.PI * 2);
    }, e;
  }(le);
  eb.prototype.type = "circle";
  var _a = eb;
  var XL = function () {
    function r() {
      this.cx = 0, this.cy = 0, this.rx = 0, this.ry = 0;
    }
    return r;
  }();
  var tb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultShape = function () {
      return new XL();
    }, e.prototype.buildPath = function (t, i) {
      var n = .5522848,
        a = i.cx,
        o = i.cy,
        s = i.rx,
        l = i.ry,
        u = s * n,
        f = l * n;
      t.moveTo(a - s, o), t.bezierCurveTo(a - s, o - f, a - u, o - l, a, o - l), t.bezierCurveTo(a + u, o - l, a + s, o - f, a + s, o), t.bezierCurveTo(a + s, o + f, a + u, o + l, a, o + l), t.bezierCurveTo(a - u, o + l, a - s, o + f, a - s, o), t.closePath();
    }, e;
  }(le);
  tb.prototype.type = "ellipse";
  var Cl = tb;
  var ib = Math.PI,
    qd = ib * 2,
    xa = Math.sin,
    Uo = Math.cos,
    ZL = Math.acos,
    At = Math.atan2,
    rb = Math.abs,
    Ml = Math.sqrt,
    Al = Math.max,
    fi = Math.min,
    Fr = 1e-4;
  function qL(r, e, t, i, n, a, o, s) {
    var l = t - r,
      u = i - e,
      f = o - n,
      c = s - a,
      p = c * l - f * u;
    if (!(p * p < Fr)) return p = (f * (e - a) - c * (r - n)) / p, [r + p * l, e + p * u];
  }
  function Qf(r, e, t, i, n, a, o) {
    var s = r - t,
      l = e - i,
      u = (o ? a : -a) / Ml(s * s + l * l),
      f = u * l,
      c = -u * s,
      p = r + f,
      h = e + c,
      v = t + f,
      d = i + c,
      g = (p + v) / 2,
      m = (h + d) / 2,
      y = v - p,
      _ = d - h,
      x = y * y + _ * _,
      S = n - a,
      b = p * d - v * h,
      w = (_ < 0 ? -1 : 1) * Ml(Al(0, S * S * x - b * b)),
      C = (b * _ - y * w) / x,
      M = (-b * y - _ * w) / x,
      A = (b * _ + y * w) / x,
      D = (-b * y + _ * w) / x,
      I = C - g,
      E = M - m,
      O = A - g,
      N = D - m;
    return I * I + E * E > O * O + N * N && (C = A, M = D), {
      cx: C,
      cy: M,
      x0: -f,
      y0: -c,
      x1: C * (n / S - 1),
      y1: M * (n / S - 1)
    };
  }
  function KL(r) {
    var e;
    if (P(r)) {
      var t = r.length;
      if (!t) return r;
      t === 1 ? e = [r[0], r[0], 0, 0] : t === 2 ? e = [r[0], r[0], r[1], r[1]] : t === 3 ? e = r.concat(r[2]) : e = r;
    } else e = [r, r, r, r];
    return e;
  }
  function nb(r, e) {
    var t,
      i = Al(e.r, 0),
      n = Al(e.r0 || 0, 0),
      a = i > 0,
      o = n > 0;
    if (!(!a && !o)) {
      if (a || (i = n, n = 0), n > i) {
        var s = i;
        i = n, n = s;
      }
      var l = e.startAngle,
        u = e.endAngle;
      if (!(isNaN(l) || isNaN(u))) {
        var f = e.cx,
          c = e.cy,
          p = !!e.clockwise,
          h = rb(u - l),
          v = h > qd && h % qd;
        if (v > Fr && (h = v), !(i > Fr)) r.moveTo(f, c);else if (h > qd - Fr) r.moveTo(f + i * Uo(l), c + i * xa(l)), r.arc(f, c, i, l, u, !p), n > Fr && (r.moveTo(f + n * Uo(u), c + n * xa(u)), r.arc(f, c, n, u, l, p));else {
          var d = void 0,
            g = void 0,
            m = void 0,
            y = void 0,
            _ = void 0,
            x = void 0,
            S = void 0,
            b = void 0,
            w = void 0,
            C = void 0,
            M = void 0,
            A = void 0,
            D = void 0,
            I = void 0,
            E = void 0,
            O = void 0,
            N = i * Uo(l),
            z = i * xa(l),
            X = n * Uo(u),
            B = n * xa(u),
            K = h > Fr;
          if (K) {
            var j = e.cornerRadius;
            j && (t = KL(j), d = t[0], g = t[1], m = t[2], y = t[3]);
            var Q = rb(i - n) / 2;
            if (_ = fi(Q, m), x = fi(Q, y), S = fi(Q, d), b = fi(Q, g), M = w = Al(_, x), A = C = Al(S, b), (w > Fr || C > Fr) && (D = i * Uo(u), I = i * xa(u), E = n * Uo(l), O = n * xa(l), h < ib)) {
              var $ = qL(N, z, E, O, D, I, X, B);
              if ($) {
                var re = N - $[0],
                  J = z - $[1],
                  de = D - $[0],
                  _e = I - $[1],
                  yt = 1 / xa(ZL((re * de + J * _e) / (Ml(re * re + J * J) * Ml(de * de + _e * _e))) / 2),
                  Tt = Ml($[0] * $[0] + $[1] * $[1]);
                M = fi(w, (i - Tt) / (yt + 1)), A = fi(C, (n - Tt) / (yt - 1));
              }
            }
          }
          if (!K) r.moveTo(f + N, c + z);else if (M > Fr) {
            var Me = fi(m, M),
              Fe = fi(y, M),
              pe = Qf(E, O, N, z, i, Me, p),
              xe = Qf(D, I, X, B, i, Fe, p);
            r.moveTo(f + pe.cx + pe.x0, c + pe.cy + pe.y0), M < w && Me === Fe ? r.arc(f + pe.cx, c + pe.cy, M, At(pe.y0, pe.x0), At(xe.y0, xe.x0), !p) : (Me > 0 && r.arc(f + pe.cx, c + pe.cy, Me, At(pe.y0, pe.x0), At(pe.y1, pe.x1), !p), r.arc(f, c, i, At(pe.cy + pe.y1, pe.cx + pe.x1), At(xe.cy + xe.y1, xe.cx + xe.x1), !p), Fe > 0 && r.arc(f + xe.cx, c + xe.cy, Fe, At(xe.y1, xe.x1), At(xe.y0, xe.x0), !p));
          } else r.moveTo(f + N, c + z), r.arc(f, c, i, l, u, !p);
          if (!(n > Fr) || !K) r.lineTo(f + X, c + B);else if (A > Fr) {
            var Me = fi(d, A),
              Fe = fi(g, A),
              pe = Qf(X, B, D, I, n, -Fe, p),
              xe = Qf(N, z, E, O, n, -Me, p);
            r.lineTo(f + pe.cx + pe.x0, c + pe.cy + pe.y0), A < C && Me === Fe ? r.arc(f + pe.cx, c + pe.cy, A, At(pe.y0, pe.x0), At(xe.y0, xe.x0), !p) : (Fe > 0 && r.arc(f + pe.cx, c + pe.cy, Fe, At(pe.y0, pe.x0), At(pe.y1, pe.x1), !p), r.arc(f, c, n, At(pe.cy + pe.y1, pe.cx + pe.x1), At(xe.cy + xe.y1, xe.cx + xe.x1), p), Me > 0 && r.arc(f + xe.cx, c + xe.cy, Me, At(xe.y1, xe.x1), At(xe.y0, xe.x0), !p));
          } else r.lineTo(f + X, c + B), r.arc(f, c, n, u, l, p);
        }
        r.closePath();
      }
    }
  }
  var QL = function () {
    function r() {
      this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0, this.cornerRadius = 0;
    }
    return r;
  }();
  var ab = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultShape = function () {
      return new QL();
    }, e.prototype.buildPath = function (t, i) {
      nb(t, i);
    }, e.prototype.isZeroArea = function () {
      return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
    }, e;
  }(le);
  ab.prototype.type = "sector";
  var ci = ab;
  var JL = function () {
    function r() {
      this.cx = 0, this.cy = 0, this.r = 0, this.r0 = 0;
    }
    return r;
  }();
  var ob = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultShape = function () {
      return new JL();
    }, e.prototype.buildPath = function (t, i) {
      var n = i.cx,
        a = i.cy,
        o = Math.PI * 2;
      t.moveTo(n + i.r, a), t.arc(n, a, i.r, 0, o, !1), t.moveTo(n + i.r0, a), t.arc(n, a, i.r0, 0, o, !0);
    }, e;
  }(le);
  ob.prototype.type = "ring";
  var Dl = ob;
  function Kd(r, e, t, i) {
    var n = [],
      a = [],
      o = [],
      s = [],
      l,
      u,
      f,
      c;
    if (i) {
      f = [1 / 0, 1 / 0], c = [-1 / 0, -1 / 0];
      for (var p = 0, h = r.length; p < h; p++) vr(f, f, r[p]), dr(c, c, r[p]);
      vr(f, f, i[0]), dr(c, c, i[1]);
    }
    for (var p = 0, h = r.length; p < h; p++) {
      var v = r[p];
      if (t) l = r[p ? p - 1 : h - 1], u = r[(p + 1) % h];else if (p === 0 || p === h - 1) {
        n.push(Kh(r[p]));
        continue;
      } else l = r[p - 1], u = r[p + 1];
      jh(a, u, l), Vs(a, a, e);
      var d = Fs(v, l),
        g = Fs(v, u),
        m = d + g;
      m !== 0 && (d /= m, g /= m), Vs(o, a, -d), Vs(s, a, g);
      var y = Hu([], v, o),
        _ = Hu([], v, s);
      i && (dr(y, y, f), vr(y, y, c), dr(_, _, f), vr(_, _, c)), n.push(y), n.push(_);
    }
    return t && n.push(n.shift()), n;
  }
  function Jf(r, e, t) {
    var i = e.smooth,
      n = e.points;
    if (n && n.length >= 2) {
      if (i) {
        var a = Kd(n, i, t, e.smoothConstraint);
        r.moveTo(n[0][0], n[0][1]);
        for (var o = n.length, s = 0; s < (t ? o : o - 1); s++) {
          var l = a[s * 2],
            u = a[s * 2 + 1],
            f = n[(s + 1) % o];
          r.bezierCurveTo(l[0], l[1], u[0], u[1], f[0], f[1]);
        }
      } else {
        r.moveTo(n[0][0], n[0][1]);
        for (var s = 1, c = n.length; s < c; s++) r.lineTo(n[s][0], n[s][1]);
      }
      t && r.closePath();
    }
  }
  var $L = function () {
    function r() {
      this.points = null, this.smooth = 0, this.smoothConstraint = null;
    }
    return r;
  }();
  var lb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultShape = function () {
      return new $L();
    }, e.prototype.buildPath = function (t, i) {
      Jf(t, i, !0);
    }, e;
  }(le);
  lb.prototype.type = "polygon";
  var Ri = lb;
  var eP = function () {
    function r() {
      this.points = null, this.percent = 1, this.smooth = 0, this.smoothConstraint = null;
    }
    return r;
  }();
  var ub = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultStyle = function () {
      return {
        stroke: "#000",
        fill: null
      };
    }, e.prototype.getDefaultShape = function () {
      return new eP();
    }, e.prototype.buildPath = function (t, i) {
      Jf(t, i, !1);
    }, e;
  }(le);
  ub.prototype.type = "polyline";
  var Sa = ub;
  var tP = {},
    rP = function () {
      function r() {
        this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
      }
      return r;
    }();
  var fb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultStyle = function () {
      return {
        stroke: "#000",
        fill: null
      };
    }, e.prototype.getDefaultShape = function () {
      return new rP();
    }, e.prototype.buildPath = function (t, i) {
      var n, a, o, s;
      if (this.subPixelOptimize) {
        var l = zf(tP, i, this.style);
        n = l.x1, a = l.y1, o = l.x2, s = l.y2;
      } else n = i.x1, a = i.y1, o = i.x2, s = i.y2;
      var u = i.percent;
      u !== 0 && (t.moveTo(n, a), u < 1 && (o = n * (1 - u) + o * u, s = a * (1 - u) + s * u), t.lineTo(o, s));
    }, e.prototype.pointAt = function (t) {
      var i = this.shape;
      return [i.x1 * (1 - t) + i.x2 * t, i.y1 * (1 - t) + i.y2 * t];
    }, e;
  }(le);
  fb.prototype.type = "line";
  var sr = fb;
  var Zt = [],
    iP = function () {
      function r() {
        this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.cpx1 = 0, this.cpy1 = 0, this.percent = 1;
      }
      return r;
    }();
  function cb(r, e, t) {
    var i = r.cpx2,
      n = r.cpy2;
    return i != null || n != null ? [(t ? _v : ke)(r.x1, r.cpx1, r.cpx2, r.x2, e), (t ? _v : ke)(r.y1, r.cpy1, r.cpy2, r.y2, e)] : [(t ? xv : ut)(r.x1, r.cpx1, r.x2, e), (t ? xv : ut)(r.y1, r.cpy1, r.y2, e)];
  }
  var pb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultStyle = function () {
      return {
        stroke: "#000",
        fill: null
      };
    }, e.prototype.getDefaultShape = function () {
      return new iP();
    }, e.prototype.buildPath = function (t, i) {
      var n = i.x1,
        a = i.y1,
        o = i.x2,
        s = i.y2,
        l = i.cpx1,
        u = i.cpy1,
        f = i.cpx2,
        c = i.cpy2,
        p = i.percent;
      p !== 0 && (t.moveTo(n, a), f == null || c == null ? (p < 1 && (vo(n, l, o, p, Zt), l = Zt[1], o = Zt[2], vo(a, u, s, p, Zt), u = Zt[1], s = Zt[2]), t.quadraticCurveTo(l, u, o, s)) : (p < 1 && (ho(n, l, f, o, p, Zt), l = Zt[1], f = Zt[2], o = Zt[3], ho(a, u, c, s, p, Zt), u = Zt[1], c = Zt[2], s = Zt[3]), t.bezierCurveTo(l, u, f, c, o, s)));
    }, e.prototype.pointAt = function (t) {
      return cb(this.shape, t, !1);
    }, e.prototype.tangentAt = function (t) {
      var i = cb(this.shape, t, !0);
      return $h(i, i);
    }, e;
  }(le);
  pb.prototype.type = "bezier-curve";
  var El = pb;
  var nP = function () {
    function r() {
      this.cx = 0, this.cy = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
    }
    return r;
  }();
  var hb = function (r) {
    L(e, r);
    function e(t) {
      return r.call(this, t) || this;
    }
    return e.prototype.getDefaultStyle = function () {
      return {
        stroke: "#000",
        fill: null
      };
    }, e.prototype.getDefaultShape = function () {
      return new nP();
    }, e.prototype.buildPath = function (t, i) {
      var n = i.cx,
        a = i.cy,
        o = Math.max(i.r, 0),
        s = i.startAngle,
        l = i.endAngle,
        u = i.clockwise,
        f = Math.cos(s),
        c = Math.sin(s);
      t.moveTo(f * o + n, c * o + a), t.arc(n, a, o, s, l, !u);
    }, e;
  }(le);
  hb.prototype.type = "arc";
  var ba = hb;
  var aP = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.type = "compound", t;
      }
      return e.prototype._updatePathDirty = function () {
        for (var t = this.shape.paths, i = this.shapeChanged(), n = 0; n < t.length; n++) i = i || t[n].shapeChanged();
        i && this.dirtyShape();
      }, e.prototype.beforeBrush = function () {
        this._updatePathDirty();
        for (var t = this.shape.paths || [], i = this.getGlobalScale(), n = 0; n < t.length; n++) t[n].path || t[n].createPathProxy(), t[n].path.setScale(i[0], i[1], t[n].segmentIgnoreThreshold);
      }, e.prototype.buildPath = function (t, i) {
        for (var n = i.paths || [], a = 0; a < n.length; a++) n[a].buildPath(t, n[a].shape, !0);
      }, e.prototype.afterBrush = function () {
        for (var t = this.shape.paths || [], i = 0; i < t.length; i++) t[i].pathUpdated();
      }, e.prototype.getBoundingRect = function () {
        return this._updatePathDirty.call(this), le.prototype.getBoundingRect.call(this);
      }, e;
    }(le),
    Bo = aP;
  var oP = function () {
      function r(e) {
        this.colorStops = e || [];
      }
      return r.prototype.addColorStop = function (e, t) {
        this.colorStops.push({
          offset: e,
          color: t
        });
      }, r;
    }(),
    $f = oP;
  var sP = function (r) {
      L(e, r);
      function e(t, i, n, a, o, s) {
        var l = r.call(this, o) || this;
        return l.x = t ?? 0, l.y = i ?? 0, l.x2 = n ?? 1, l.y2 = a ?? 0, l.type = "linear", l.global = s || !1, l;
      }
      return e;
    }($f),
    yn = sP;
  var lP = function (r) {
      L(e, r);
      function e(t, i, n, a, o) {
        var s = r.call(this, a) || this;
        return s.x = t ?? .5, s.y = i ?? .5, s.r = n ?? .5, s.type = "radial", s.global = o || !1, s;
      }
      return e;
    }($f),
    ec = lP;
  var jd = Math.min,
    uP = Math.max,
    tc = Math.abs,
    Ta = [0, 0],
    wa = [0, 0],
    mt = hv(),
    rc = mt.minTv,
    ic = mt.maxTv,
    fP = function () {
      function r(e, t) {
        this._corners = [], this._axes = [], this._origin = [0, 0];
        for (var i = 0; i < 4; i++) this._corners[i] = new we();
        for (var i = 0; i < 2; i++) this._axes[i] = new we();
        e && this.fromBoundingRect(e, t);
      }
      return r.prototype.fromBoundingRect = function (e, t) {
        var i = this._corners,
          n = this._axes,
          a = e.x,
          o = e.y,
          s = a + e.width,
          l = o + e.height;
        if (i[0].set(a, o), i[1].set(s, o), i[2].set(s, l), i[3].set(a, l), t) for (var u = 0; u < 4; u++) i[u].transform(t);
        we.sub(n[0], i[1], i[0]), we.sub(n[1], i[3], i[0]), n[0].normalize(), n[1].normalize();
        for (var u = 0; u < 2; u++) this._origin[u] = n[u].dot(i[0]);
      }, r.prototype.intersect = function (e, t, i) {
        var n = !0,
          a = !t;
        return t && we.set(t, 0, 0), mt.reset(i, !a), !this._intersectCheckOneSide(this, e, a, 1) && (n = !1, a) || !this._intersectCheckOneSide(e, this, a, -1) && (n = !1, a) || !a && !mt.negativeSize && we.copy(t, n ? mt.useDir ? mt.dirMinTv : rc : ic), n;
      }, r.prototype._intersectCheckOneSide = function (e, t, i, n) {
        for (var a = !0, o = 0; o < 2; o++) {
          var s = e._axes[o];
          if (e._getProjMinMaxOnAxis(o, e._corners, Ta), e._getProjMinMaxOnAxis(o, t._corners, wa), mt.negativeSize || Ta[1] < wa[0] || Ta[0] > wa[1]) {
            if (a = !1, mt.negativeSize || i) return a;
            var l = tc(wa[0] - Ta[1]),
              u = tc(Ta[0] - wa[1]);
            jd(l, u) > ic.len() && (l < u ? we.scale(ic, s, -l * n) : we.scale(ic, s, u * n));
          } else if (!i) {
            var l = tc(wa[0] - Ta[1]),
              u = tc(Ta[0] - wa[1]);
            (mt.useDir || jd(l, u) < rc.len()) && ((l < u || !mt.bidirectional) && (we.scale(rc, s, l * n), mt.useDir && mt.calcDirMTV()), (l >= u || !mt.bidirectional) && (we.scale(rc, s, -u * n), mt.useDir && mt.calcDirMTV()));
          }
        }
        return a;
      }, r.prototype._getProjMinMaxOnAxis = function (e, t, i) {
        for (var n = this._axes[e], a = this._origin, o = t[0].dot(n) + a[e], s = o, l = o, u = 1; u < t.length; u++) {
          var f = t[u].dot(n) + a[e];
          s = jd(f, s), l = uP(f, l);
        }
        i[0] = s + mt.touchThreshold, i[1] = l - mt.touchThreshold, mt.negativeSize = i[1] < i[0];
      }, r;
    }(),
    nc = fP;
  var vb = 1;
  var cP = [],
    pP = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.notClear = !0, t.incremental = vb, t._displayables = [], t._temporaryDisplayables = [], t._cursor = 0, t;
      }
      return e.prototype.traverse = function (t, i) {
        t.call(i, this);
      }, e.prototype.useStyle = function () {
        this.style = {};
      }, e.prototype._useHoverStyle = function () {
        this.__hoverStyle = null;
      }, e.prototype.getCursor = function () {
        return this._cursor;
      }, e.prototype.innerAfterBrush = function () {
        this._cursor = this._displayables.length;
      }, e.prototype.clearDisplaybles = function () {
        this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.markRedraw(), this.notClear = !1;
      }, e.prototype.clearTemporalDisplayables = function () {
        this._temporaryDisplayables = [];
      }, e.prototype.addDisplayable = function (t, i) {
        i ? this._temporaryDisplayables.push(t) : this._displayables.push(t), this.markRedraw();
      }, e.prototype.addDisplayables = function (t, i) {
        i = i || !1;
        for (var n = 0; n < t.length; n++) this.addDisplayable(t[n], i);
      }, e.prototype.getDisplayables = function () {
        return this._displayables;
      }, e.prototype.getTemporalDisplayables = function () {
        return this._temporaryDisplayables;
      }, e.prototype.eachPendingDisplayable = function (t) {
        for (var i = this._cursor; i < this._displayables.length; i++) t && t(this._displayables[i]);
        for (var i = 0; i < this._temporaryDisplayables.length; i++) t && t(this._temporaryDisplayables[i]);
      }, e.prototype.update = function () {
        this.updateTransform();
        for (var t = this._cursor; t < this._displayables.length; t++) {
          var i = this._displayables[t];
          i.parent = this, i.update(), i.parent = null;
        }
        for (var t = 0; t < this._temporaryDisplayables.length; t++) {
          var i = this._temporaryDisplayables[t];
          i.parent = this, i.update(), i.parent = null;
        }
      }, e.prototype.getBoundingRect = function () {
        if (!this._rect) {
          for (var t = new oe(1 / 0, 1 / 0, -1 / 0, -1 / 0), i = 0; i < this._displayables.length; i++) {
            var n = this._displayables[i],
              a = n.getBoundingRect().clone();
            n.needLocalTransform() && a.applyTransform(n.getLocalTransform(cP)), t.union(a);
          }
          this._rect = t;
        }
        return this._rect;
      }, e.prototype.contain = function (t, i) {
        var n = this.transformCoordToLocal(t, i),
          a = this.getBoundingRect();
        if (a.contain(n[0], n[1])) for (var o = 0; o < this._displayables.length; o++) {
          var s = this._displayables[o];
          if (s.contain(t, i)) return !0;
        }
        return !1;
      }, e;
    }(ni),
    ac = pP;
  var hP = te();
  function vP(r, e, t, i, n) {
    var a;
    if (e && e.ecModel) {
      var o = e.ecModel.getUpdatePayload();
      a = o && o.animation;
    }
    var s = e && e.isAnimationEnabled(),
      l = r === "update";
    if (s) {
      var u = void 0,
        f = void 0,
        c = void 0;
      i ? (u = G(i.duration, 200), f = G(i.easing, "cubicOut"), c = 0) : (u = e.getShallow(l ? "animationDurationUpdate" : "animationDuration"), f = e.getShallow(l ? "animationEasingUpdate" : "animationEasing"), c = e.getShallow(l ? "animationDelayUpdate" : "animationDelay")), a && (a.duration != null && (u = a.duration), a.easing != null && (f = a.easing), a.delay != null && (c = a.delay)), Y(c) && (c = c(t, n)), Y(u) && (u = u(t));
      var p = {
        duration: u || 0,
        delay: c,
        easing: f
      };
      return p;
    } else return null;
  }
  function Qd(r, e, t, i, n, a, o) {
    var s = !1,
      l;
    Y(n) ? (o = a, a = n, n = null) : V(n) && (a = n.cb, o = n.during, s = n.isFrom, l = n.removeOpt, n = n.dataIndex);
    var u = r === "leave";
    u || e.stopAnimation("leave");
    var f = vP(r, i, n, u ? l || {} : null, i && i.getAnimationDelayParams ? i.getAnimationDelayParams(e, n) : null);
    if (f && f.duration > 0) {
      var c = f.duration,
        p = f.delay,
        h = f.easing,
        v = {
          duration: c,
          delay: p || 0,
          easing: h,
          done: a,
          force: !!a || !!o,
          setToFinal: !u,
          scope: r,
          during: o
        };
      s ? e.animateFrom(t, v) : e.animateTo(t, v);
    } else e.stopAnimation(), !s && e.attr(t), o && o(1), a && a();
  }
  function Ye(r, e, t, i, n, a) {
    Qd("update", r, e, t, i, n, a);
  }
  function Mt(r, e, t, i, n, a) {
    Qd("enter", r, e, t, i, n, a);
  }
  function Ca(r) {
    if (!r.__zr) return !0;
    for (var e = 0; e < r.animators.length; e++) {
      var t = r.animators[e];
      if (t.scope === "leave") return !0;
    }
    return !1;
  }
  function Vo(r, e, t, i, n, a) {
    Ca(r) || Qd("leave", r, e, t, i, n, a);
  }
  function db(r, e, t, i) {
    r.removeTextContent(), r.removeTextGuideLine(), Vo(r, {
      style: {
        opacity: 0
      }
    }, e, t, i);
  }
  function Fo(r, e, t) {
    function i() {
      r.parent && r.parent.remove(r);
    }
    r.isGroup ? r.traverse(function (n) {
      n.isGroup || db(n, e, t, i);
    }) : db(r, e, t, i);
  }
  function oc(r) {
    hP(r).oldStyle = r.style;
  }
  var registeredActions = {},
    Ni = ["x", "y"],
    Aa = ["width", "height"],
    tm = 0,
    rm = 1,
    Ma = 2;
  function im(r) {
    return le.extend(r);
  }
  var dP = JS;
  function nm(r, e) {
    return dP(r, e);
  }
  function lr(r, e) {
    registeredActions[r] = e;
  }
  function am(r) {
    if (registeredActions.hasOwnProperty(r)) return registeredActions[r];
  }
  function Ho(r, e, t, i) {
    var n = QS(r, e);
    return t && (i === "center" && (t = yb(t, n.getBoundingRect())), lc(n, t)), n;
  }
  function Ol(r, e, t) {
    var i = new We({
      style: {
        image: r,
        x: e.x,
        y: e.y,
        width: e.width,
        height: e.height
      },
      onload: function (n) {
        if (t === "center") {
          var a = {
            width: n.width,
            height: n.height
          };
          i.setStyle(yb(e, a));
        }
      }
    });
    return i;
  }
  function yb(r, e) {
    var t = e.width / e.height,
      i = r.height * t,
      n;
    i <= r.width ? n = r.height : (i = r.width, n = i / t);
    var a = r.x + r.width / 2,
      o = r.y + r.height / 2;
    return {
      x: a - i / 2,
      y: o - n / 2,
      width: i,
      height: n
    };
  }
  var om = $S;
  function lc(r, e) {
    if (r.applyTransform) {
      var t = r.getBoundingRect(),
        i = t.calculateTransform(e);
      r.applyTransform(i);
    }
  }
  function Da(r, e) {
    return zf(r, r, {
      lineWidth: e
    }), r;
  }
  function mP(r, e) {
    return Uf(r, r, e), r;
  }
  var gP = vn;
  function ki(r, e) {
    for (var t = mr([]); r && r !== e;) Nr(t, r.getLocalTransform(), t), r = r.parent;
    return t;
  }
  function Hr(r, e, t) {
    return e && !Ke(e) && (e = bo.getLocalTransform(e)), t && (e = tr([], e)), je([], r, e);
  }
  function Ll(r, e, t) {
    var i = e[4] === 0 || e[5] === 0 || e[0] === 0 ? 1 : Ie(2 * e[4] / e[0]),
      n = e[4] === 0 || e[5] === 0 || e[2] === 0 ? 1 : Ie(2 * e[4] / e[2]),
      a = [r === "left" ? -i : r === "right" ? i : 0, r === "top" ? -n : r === "bottom" ? n : 0];
    return a = Hr(a, e, t), Ie(a[0]) > Ie(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
  }
  function mb(r) {
    return !r.isGroup;
  }
  function yP(r) {
    return r.shape != null;
  }
  function sm(r, e, t) {
    if (!r || !e) return;
    function i(o) {
      var s = {};
      return o.traverse(function (l) {
        mb(l) && l.anid && (s[l.anid] = l);
      }), s;
    }
    function n(o) {
      var s = {
        x: o.x,
        y: o.y,
        rotation: o.rotation
      };
      return yP(o) && (s.shape = Z(o.shape)), s;
    }
    var a = i(r);
    e.traverse(function (o) {
      if (mb(o) && o.anid) {
        var s = a[o.anid];
        if (s) {
          var l = n(o);
          o.attr(n(s)), Ye(o, l, t, ve(o).dataIndex);
        }
      }
    });
  }
  function lm(r, e) {
    return k(r, function (t) {
      var i = t[0];
      i = he(i, e.x), i = Pe(i, e.x + e.width);
      var n = t[1];
      return n = he(n, e.y), n = Pe(n, e.y + e.height), [i, n];
    });
  }
  function um(r, e) {
    var t = he(r.x, e.x),
      i = Pe(r.x + r.width, e.x + e.width),
      n = he(r.y, e.y),
      a = Pe(r.y + r.height, e.y + e.height);
    if (i >= t && a >= n) return {
      x: t,
      y: n,
      width: i - t,
      height: a - n
    };
  }
  function Ea(r, e, t) {
    var i = R({
        rectHover: !0
      }, e),
      n = i.style = {
        strokeNoScale: !0
      };
    if (t = t || {
      x: -1,
      y: -1,
      width: 2,
      height: 2
    }, r) return r.indexOf("image://") === 0 ? (n.image = r.slice(8), ie(n, t), new We(i)) : Ho(r.replace("path://", ""), i, t, "center");
  }
  function _P(r, e, t, i, n) {
    for (var a = 0, o = n[n.length - 1]; a < n.length; a++) {
      var s = n[a];
      if (_b(r, e, t, i, s[0], s[1], o[0], o[1])) return !0;
      o = s;
    }
  }
  function _b(r, e, t, i, n, a, o, s) {
    var l = t - r,
      u = i - e,
      f = o - n,
      c = s - a,
      p = Jd(f, c, l, u);
    if (xP(p)) return !1;
    var h = r - n,
      v = e - a,
      d = Jd(h, v, l, u) / p;
    if (d < 0 || d > 1) return !1;
    var g = Jd(h, v, f, c) / p;
    return !(g < 0 || g > 1);
  }
  function Jd(r, e, t, i) {
    return r * i - t * e;
  }
  function xP(r) {
    return r <= 1e-6 && r >= -1e-6;
  }
  function Go(r, e, t, i, n) {
    return e == null || (ce(e) ? Ne[0] = Ne[1] = Ne[2] = Ne[3] = e : (Ne[0] = e[0], Ne[1] = e[1], Ne[2] = e[2], Ne[3] = e[3]), i && (Ne[0] = he(0, Ne[0]), Ne[1] = he(0, Ne[1]), Ne[2] = he(0, Ne[2]), Ne[3] = he(0, Ne[3])), t && (Ne[0] = -Ne[0], Ne[1] = -Ne[1], Ne[2] = -Ne[2], Ne[3] = -Ne[3]), gb(r, Ne, "x", "width", 3, 1, n && n[0] || 0), gb(r, Ne, "y", "height", 0, 2, n && n[1] || 0)), r;
  }
  var Ne = [0, 0, 0, 0];
  function gb(r, e, t, i, n, a, o) {
    var s = e[a] + e[n],
      l = r[i];
    r[i] += s, o = he(0, Pe(o, l)), r[i] < o ? (r[i] = o, r[t] += e[n] >= 0 ? -e[n] : e[a] >= 0 ? l + e[a] : Ie(s) > 1e-8 ? (l - o) * e[n] / s : 0) : r[t] -= e[n];
  }
  function Wo(r) {
    var e = r.itemTooltipOption,
      t = r.componentModel,
      i = r.itemName,
      n = U(e) ? {
        formatter: e
      } : e,
      a = t.mainType,
      o = t.componentIndex,
      s = {
        componentType: a,
        name: i,
        $vars: ["name"]
      };
    s[a + "Index"] = o;
    var l = r.formatterParamsExtra;
    l && T(ne(l), function (f) {
      Oe(s, f) || (s[f] = l[f], s.$vars.push(f));
    });
    var u = ve(r.el);
    u.componentMainType = a, u.componentIndex = o, u.tooltipConfig = {
      name: i,
      option: ie({
        content: i,
        encodeHTMLContent: !0,
        formatterParams: s
      }, n)
    };
  }
  function em(r, e) {
    var t;
    r.isGroup && (t = e(r)), t || r.traverse(e);
  }
  function zi(r, e) {
    if (r) if (P(r)) for (var t = 0; t < r.length; t++) em(r[t], e);else em(r, e);
  }
  function uc(r) {
    return !r || Ie(r[1]) < sc && Ie(r[2]) < sc || Ie(r[0]) < sc && Ie(r[3]) < sc;
  }
  var sc = 1e-5;
  function Yo(r, e) {
    return r ? oe.copy(r, e) : e.clone();
  }
  function fc(r, e) {
    return e ? Gn(r || xt(), e) : void 0;
  }
  function _n(r) {
    return {
      z: r.get("z") || 0,
      zlevel: r.get("zlevel") || 0
    };
  }
  function SP(r) {
    var e = -1 / 0,
      t = 1 / 0;
    em(r, function (a) {
      i(a), i(a.getTextContent()), i(a.getTextGuideLine());
    });
    function i(a) {
      if (!(!a || a.isGroup)) {
        var o = a.currentStates;
        if (o.length) for (var s = 0; s < o.length; s++) n(a.states[o[s]]);
        n(a);
      }
    }
    function n(a) {
      if (a) {
        var o = a.z2;
        o > e && (e = o), o < t && (t = o);
      }
    }
    return t > e && (t = e = 0), {
      min: t,
      max: e
    };
  }
  function fm(r, e, t) {
    xb(r, e, t, -1 / 0);
  }
  function xb(r, e, t, i) {
    if (r.ignoreModelZ) return i;
    var n = r.getTextContent(),
      a = r.getTextGuideLine(),
      o = r.isGroup;
    if (o) for (var s = r.childrenRef(), l = 0; l < s.length; l++) i = he(xb(s[l], e, t, i), i);else r.z = e, r.zlevel = t, i = he(r.z2 || 0, i);
    if (n && (n.z = e, n.zlevel = t, isFinite(i) && (n.z2 = i + 2)), a) {
      var u = r.textGuideLineConfig;
      a.z = e, a.zlevel = t, isFinite(i) && (a.z2 = i + (u && u.showAbove ? 1 : -1));
    }
    return i;
  }
  function bP(r) {
    return r.animation = {
      duration: 0
    }, r;
  }
  function TP(r, e) {
    return e ? Gn(Il.transform, e) : mr(Il.transform), Il.decomposeTransform(), an(r, Il), r;
  }
  var Il = new bo();
  Il.transform = xt();
  function wP(r) {
    var e = r.getZr().painter;
    return e.getType() === "canvas" ? e : null;
  }
  lr("circle", _a);
  lr("ellipse", Cl);
  lr("sector", ci);
  lr("ring", Dl);
  lr("polygon", Ri);
  lr("polyline", Sa);
  lr("rect", fe);
  lr("line", sr);
  lr("bezierCurve", El);
  lr("arc", ba);
  var cc = {};
  function CP(r, e) {
    for (var t = 0; t < Cr.length; t++) {
      var i = Cr[t],
        n = e[i],
        a = r.ensureState(i);
      a.style = a.style || {}, a.style.text = n;
    }
    var o = r.currentStates.slice();
    r.clearStates(!0), r.setStyle({
      text: e.normal
    }), r.useStates(o, !0);
  }
  function Sb(r, e, t) {
    var i = r.labelFetcher,
      n = r.labelDataIndex,
      a = r.labelDimIndex,
      o = e.normal,
      s;
    i && (s = i.getFormattedLabel(n, "normal", null, a, o && o.get("formatter"), t != null ? {
      interpolatedValue: t
    } : null)), s == null && (s = Y(r.defaultText) ? r.defaultText(n, r, t) : r.defaultText);
    for (var l = {
        normal: s
      }, u = 0; u < Cr.length; u++) {
      var f = Cr[u],
        c = e[f];
      l[f] = G(i ? i.getFormattedLabel(n, f, null, a, c && c.get("formatter")) : null, s);
    }
    return l;
  }
  function pi(r, e, t, i) {
    t = t || cc;
    for (var n = r instanceof Se, a = !1, o = 0; o < kd.length; o++) {
      var s = e[kd[o]];
      if (s && s.getShallow("show")) {
        a = !0;
        break;
      }
    }
    var l = n ? r : r.getTextContent();
    if (a) {
      n || (l || (l = new Se(), r.setTextContent(l)), r.stateProxy && (l.stateProxy = r.stateProxy));
      var u = Sb(t, e),
        f = e.normal,
        c = !!f.getShallow("show"),
        p = ot(f, i && i.normal, t, !1, !n);
      p.text = u.normal, n || r.setTextConfig(bb(f, t, !1));
      for (var o = 0; o < Cr.length; o++) {
        var h = Cr[o],
          s = e[h];
        if (s) {
          var v = l.ensureState(h),
            d = !!G(s.getShallow("show"), c);
          if (d !== c && (v.ignore = !d), v.style = ot(s, i && i[h], t, !0, !n), v.style.text = u[h], !n) {
            var g = r.ensureState(h);
            g.textConfig = bb(s, t, !0);
          }
        }
      }
      l.silent = !!f.getShallow("silent"), l.style.x != null && (p.x = l.style.x), l.style.y != null && (p.y = l.style.y), l.ignore = !c, l.useStyle(p), l.dirty(), t.enableTextSetter && (Xo(l).setLabelText = function (m) {
        var y = Sb(t, e, m);
        CP(l, y);
      });
    } else l && (l.ignore = !0);
    r.dirty();
  }
  function Gr(r, e) {
    e = e || "label";
    for (var t = {
        normal: r.getModel(e)
      }, i = 0; i < Cr.length; i++) {
      var n = Cr[i];
      t[n] = r.getModel([n, e]);
    }
    return t;
  }
  function ot(r, e, t, i, n) {
    var a = {};
    return AP(a, r, t, i, n), e && R(a, e), a;
  }
  function bb(r, e, t) {
    e = e || {};
    var i = {},
      n,
      a = r.getShallow("rotate"),
      o = G(r.getShallow("distance"), t ? null : 5),
      s = r.getShallow("offset");
    return n = r.getShallow("position") || (t ? null : "inside"), n === "outside" && (n = e.defaultOutsidePosition || "top"), n != null && (i.position = n), s != null && (i.offset = s), a != null && (a *= Math.PI / 180, i.rotation = a), o != null && (i.distance = o), i.outsideFill = r.get("color") === "inherit" ? e.inheritColor || null : "auto", e.autoOverflowArea != null && (i.autoOverflowArea = e.autoOverflowArea), e.layoutRect != null && (i.layoutRect = e.layoutRect), i;
  }
  function AP(r, e, t, i, n) {
    t = t || cc;
    var a = e.ecModel,
      o = a && a.option.textStyle,
      s = MP(e),
      l;
    if (s) {
      l = {};
      var u = "richInheritPlainLabel",
        f = G(e.get(u), a ? a.get(u) : void 0);
      for (var c in s) if (s.hasOwnProperty(c)) {
        var p = e.getModel(["rich", c]);
        Ab(l[c] = {}, p, o, e, f, t, i, n, !1, !0);
      }
    }
    l && (r.rich = l);
    var h = e.get("overflow");
    h && (r.overflow = h);
    var v = e.get("lineOverflow");
    v && (r.lineOverflow = v);
    var d = r,
      g = e.get("minMargin");
    if (g != null) g = ce(g) ? g / 2 : 0, d.margin = [g, g, g, g], d.__marginType = Ia.minMargin;else {
      var m = e.get("textMargin");
      m != null && (d.margin = Vn(m), d.__marginType = Ia.textMargin);
    }
    Ab(r, e, o, null, null, t, i, n, !0, !1);
  }
  function MP(r) {
    for (var e; r && r !== r.ecModel;) {
      var t = (r.option || cc).rich;
      if (t) {
        e = e || {};
        for (var i = ne(t), n = 0; n < i.length; n++) {
          var a = i[n];
          e[a] = 1;
        }
      }
      r = r.parentModel;
    }
    return e;
  }
  var Tb = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"],
    wb = ["align", "lineHeight", "width", "height", "tag", "verticalAlign", "ellipsis"],
    Cb = ["padding", "borderWidth", "borderRadius", "borderDashOffset", "backgroundColor", "borderColor", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"];
  function Ab(r, e, t, i, n, a, o, s, l, u) {
    t = !o && t || cc;
    var f = a && a.inheritColor,
      c = e.getShallow("color"),
      p = e.getShallow("textBorderColor"),
      h = G(e.getShallow("opacity"), t.opacity);
    (c === "inherit" || c === "auto") && (f ? c = f : c = null), (p === "inherit" || p === "auto") && (f ? p = f : p = null), s || (c = c || t.color, p = p || t.textBorderColor), c != null && (r.fill = c), p != null && (r.stroke = p);
    var v = G(e.getShallow("textBorderWidth"), t.textBorderWidth);
    v != null && (r.lineWidth = v);
    var d = G(e.getShallow("textBorderType"), t.textBorderType);
    d != null && (r.lineDash = d);
    var g = G(e.getShallow("textBorderDashOffset"), t.textBorderDashOffset);
    g != null && (r.lineDashOffset = g), !o && h == null && !u && (h = a && a.defaultOpacity), h != null && (r.opacity = h), !o && !s && r.fill == null && a.inheritColor && (r.fill = a.inheritColor);
    for (var m = 0; m < Tb.length; m++) {
      var y = Tb[m],
        _ = n !== !1 && i ? hr(e.getShallow(y), i.getShallow(y), t[y]) : G(e.getShallow(y), t[y]);
      _ != null && (r[y] = _);
    }
    for (var m = 0; m < wb.length; m++) {
      var y = wb[m],
        _ = e.getShallow(y);
      _ != null && (r[y] = _);
    }
    if (r.verticalAlign == null) {
      var x = e.getShallow("baseline");
      x != null && (r.verticalAlign = x);
    }
    if (!l || !a.disableBox) {
      for (var m = 0; m < Cb.length; m++) {
        var y = Cb[m],
          _ = e.getShallow(y);
        _ != null && (r[y] = _);
      }
      var S = e.getShallow("borderType");
      S != null && (r.borderDash = S), (r.backgroundColor === "auto" || r.backgroundColor === "inherit") && f && (r.backgroundColor = f), (r.borderColor === "auto" || r.borderColor === "inherit") && f && (r.borderColor = f);
    }
  }
  function Mb(r, e) {
    var t = e && e.getModel("textStyle");
    return vt([r.fontStyle || t && t.getShallow("fontStyle") || "", r.fontWeight || t && t.getShallow("fontWeight") || "", (r.fontSize || t && t.getShallow("fontSize") || 12) + "px", r.fontFamily || t && t.getShallow("fontFamily") || "sans-serif"].join(" "));
  }
  var Xo = te();
  function Db(r, e, t, i) {
    if (r) {
      var n = Xo(r);
      n.prevValue = n.value, n.value = t;
      var a = e.normal;
      n.valueAnimation = a.get("valueAnimation"), n.valueAnimation && (n.precision = a.get("precision"), n.defaultInterpolatedText = i, n.statesModels = e);
    }
  }
  var Ia = {
    minMargin: 1,
    textMargin: 2
  };
  var DP = ["textStyle", "color"],
    cm = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "padding", "lineHeight", "rich", "width", "height", "overflow"],
    pm = new Se(),
    EP = function () {
      function r() {}
      return r.prototype.getTextColor = function (e) {
        var t = this.ecModel;
        return this.getShallow("color") || (!e && t ? t.get(DP) : null);
      }, r.prototype.getFont = function () {
        return Mb({
          fontStyle: this.getShallow("fontStyle"),
          fontWeight: this.getShallow("fontWeight"),
          fontSize: this.getShallow("fontSize"),
          fontFamily: this.getShallow("fontFamily")
        }, this.ecModel);
      }, r.prototype.getTextRect = function (e) {
        for (var t = {
            text: e,
            verticalAlign: this.getShallow("verticalAlign") || this.getShallow("baseline")
          }, i = 0; i < cm.length; i++) t[cm[i]] = this.getShallow(cm[i]);
        return pm.useStyle(t), pm.update(), pm.getBoundingRect();
      }, r;
    }(),
    Eb = EP;
  var hm = [["lineWidth", "width"], ["stroke", "color"], ["opacity"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["shadowColor"], ["lineDash", "type"], ["lineDashOffset", "dashOffset"], ["lineCap", "cap"], ["lineJoin", "join"], ["miterLimit"]],
    IP = ri(hm),
    Ib = function () {
      function r() {}
      return r.prototype.getLineStyle = function (e) {
        return IP(this, e);
      }, r;
    }();
  var vm = [["fill", "color"], ["stroke", "borderColor"], ["lineWidth", "borderWidth"], ["opacity"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["shadowColor"], ["lineDash", "borderType"], ["lineDashOffset", "borderDashOffset"], ["lineCap", "borderCap"], ["lineJoin", "borderJoin"], ["miterLimit", "borderMiterLimit"]],
    OP = ri(vm),
    Ob = function () {
      function r() {}
      return r.prototype.getItemStyle = function (e, t) {
        return OP(this, e, t);
      }, r;
    }();
  var Oa = function () {
    function r(e, t, i) {
      this.parentModel = t, this.ecModel = i, this.option = e;
    }
    return r.prototype.init = function (e, t, i) {
      for (var n = [], a = 3; a < arguments.length; a++) n[a - 3] = arguments[a];
    }, r.prototype.mergeOption = function (e, t) {
      ue(this.option, e, !0);
    }, r.prototype.get = function (e, t) {
      return e == null ? this.option : this._doGet(this.parsePath(e), !t && this.parentModel);
    }, r.prototype.getShallow = function (e, t) {
      var i = this.option,
        n = i == null ? i : i[e];
      if (n == null && !t) {
        var a = this.parentModel;
        a && (n = a.getShallow(e));
      }
      return n;
    }, r.prototype.getModel = function (e, t) {
      var i = e != null,
        n = i ? this.parsePath(e) : null,
        a = i ? this._doGet(n) : this.option;
      return t = t || this.parentModel && this.parentModel.getModel(this.resolveParentPath(n)), new r(a, t, this.ecModel);
    }, r.prototype.isEmpty = function () {
      return this.option == null;
    }, r.prototype.restoreData = function () {}, r.prototype.clone = function () {
      var e = this.constructor;
      return new e(Z(this.option));
    }, r.prototype.parsePath = function (e) {
      return typeof e == "string" ? e.split(".") : e;
    }, r.prototype.resolveParentPath = function (e) {
      return e;
    }, r.prototype.isAnimationEnabled = function () {
      if (!se.node && this.option) {
        if (this.option.animation != null) return !!this.option.animation;
        if (this.parentModel) return this.parentModel.isAnimationEnabled();
      }
    }, r.prototype._doGet = function (e, t) {
      var i = this.option;
      if (!e) return i;
      for (var n = 0; n < e.length && !(e[n] && (i = i && typeof i == "object" ? i[e[n]] : null, i == null)); n++);
      return i == null && t && (i = t._doGet(this.resolveParentPath(e), t.parentModel)), i;
    }, r;
  }();
  Lo(Oa);
  kx(Oa);
  ht(Oa, Ib);
  ht(Oa, Ob);
  ht(Oa, zx);
  ht(Oa, Eb);
  var Ce = Oa;
  var LP = Math.round(Math.random() * 10);
  function xn(r) {
    return [r || "", LP++].join("_");
  }
  function Lb(r) {
    var e = {};
    r.registerSubTypeDefaulter = function (t, i) {
      var n = Xt(t);
      e[n.main] = i;
    }, r.determineSubType = function (t, i) {
      var n = i.type;
      if (!n) {
        var a = Xt(t).main;
        r.hasSubTypes(t) && e[a] && (n = e[a](i));
      }
      return n;
    };
  }
  function Pb(r, e) {
    r.topologicalTravel = function (a, o, s, l) {
      if (!a.length) return;
      var u = t(o),
        f = u.graph,
        c = u.noEntryList,
        p = {};
      for (T(a, function (y) {
        p[y] = !0;
      }); c.length;) {
        var h = c.pop(),
          v = f[h],
          d = !!p[h];
        d && (s.call(l, h, v.originalDeps.slice()), delete p[h]), T(v.successor, d ? m : g);
      }
      T(p, function () {
        var y = "";
        throw new Error(y);
      });
      function g(y) {
        f[y].entryCount--, f[y].entryCount === 0 && c.push(y);
      }
      function m(y) {
        p[y] = !0, g(y);
      }
    };
    function t(a) {
      var o = {},
        s = [];
      return T(a, function (l) {
        var u = i(o, l),
          f = u.originalDeps = e(l),
          c = n(f, a);
        u.entryCount = c.length, u.entryCount === 0 && s.push(l), T(c, function (p) {
          ae(u.predecessor, p) < 0 && u.predecessor.push(p);
          var h = i(o, p);
          ae(h.successor, p) < 0 && h.successor.push(l);
        });
      }), {
        graph: o,
        noEntryList: s
      };
    }
    function i(a, o) {
      return a[o] || (a[o] = {
        predecessor: [],
        successor: []
      }), a[o];
    }
    function n(a, o) {
      var s = [];
      return T(a, function (l) {
        ae(o, l) >= 0 && s.push(l);
      }), s;
    }
  }
  function Ar(r, e) {
    return ue(ue({}, r, !0), e, !0);
  }
  var Rb = {
    time: {
      month: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      monthAbbr: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      dayOfWeekAbbr: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    },
    legend: {
      selector: {
        all: "All",
        inverse: "Inv"
      }
    },
    toolbox: {
      brush: {
        title: {
          rect: "Box Select",
          polygon: "Lasso Select",
          lineX: "Horizontally Select",
          lineY: "Vertically Select",
          keep: "Keep Selections",
          clear: "Clear Selections"
        }
      },
      dataView: {
        title: "Data View",
        lang: ["Data View", "Close", "Refresh"]
      },
      dataZoom: {
        title: {
          zoom: "Zoom",
          back: "Zoom Reset"
        }
      },
      magicType: {
        title: {
          line: "Switch to Line Chart",
          bar: "Switch to Bar Chart",
          stack: "Stack",
          tiled: "Tile"
        }
      },
      restore: {
        title: "Restore"
      },
      saveAsImage: {
        title: "Save as Image",
        lang: ["Right Click to Save Image"]
      }
    },
    series: {
      typeNames: {
        pie: "Pie chart",
        bar: "Bar chart",
        line: "Line chart",
        scatter: "Scatter plot",
        effectScatter: "Ripple scatter plot",
        radar: "Radar chart",
        tree: "Tree",
        treemap: "Treemap",
        boxplot: "Boxplot",
        candlestick: "Candlestick",
        k: "K line chart",
        heatmap: "Heat map",
        map: "Map",
        parallel: "Parallel coordinate map",
        lines: "Line graph",
        graph: "Relationship graph",
        sankey: "Sankey diagram",
        funnel: "Funnel chart",
        gauge: "Gauge",
        pictorialBar: "Pictorial bar",
        themeRiver: "Theme River Map",
        sunburst: "Sunburst",
        custom: "Custom chart",
        chart: "Chart"
      }
    },
    aria: {
      general: {
        withTitle: 'This is a chart about "{title}"',
        withoutTitle: "This is a chart"
      },
      series: {
        single: {
          prefix: "",
          withName: " with type {seriesType} named {seriesName}.",
          withoutName: " with type {seriesType}."
        },
        multiple: {
          prefix: ". It consists of {seriesCount} series count.",
          withName: " The {seriesId} series is a {seriesType} representing {seriesName}.",
          withoutName: " The {seriesId} series is a {seriesType}.",
          separator: {
            middle: "",
            end: ""
          }
        }
      },
      data: {
        allData: "The data is as follows: ",
        partialData: "The first {displayCnt} items are: ",
        withName: "the data for {name} is {value}",
        withoutName: "{value}",
        separator: {
          middle: ", ",
          end: ". "
        }
      }
    }
  };
  var Nb = {
    time: {
      month: ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"],
      monthAbbr: ["1\u6708", "2\u6708", "3\u6708", "4\u6708", "5\u6708", "6\u6708", "7\u6708", "8\u6708", "9\u6708", "10\u6708", "11\u6708", "12\u6708"],
      dayOfWeek: ["\u661F\u671F\u65E5", "\u661F\u671F\u4E00", "\u661F\u671F\u4E8C", "\u661F\u671F\u4E09", "\u661F\u671F\u56DB", "\u661F\u671F\u4E94", "\u661F\u671F\u516D"],
      dayOfWeekAbbr: ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"]
    },
    legend: {
      selector: {
        all: "\u5168\u9009",
        inverse: "\u53CD\u9009"
      }
    },
    toolbox: {
      brush: {
        title: {
          rect: "\u77E9\u5F62\u9009\u62E9",
          polygon: "\u5708\u9009",
          lineX: "\u6A2A\u5411\u9009\u62E9",
          lineY: "\u7EB5\u5411\u9009\u62E9",
          keep: "\u4FDD\u6301\u9009\u62E9",
          clear: "\u6E05\u9664\u9009\u62E9"
        }
      },
      dataView: {
        title: "\u6570\u636E\u89C6\u56FE",
        lang: ["\u6570\u636E\u89C6\u56FE", "\u5173\u95ED", "\u5237\u65B0"]
      },
      dataZoom: {
        title: {
          zoom: "\u533A\u57DF\u7F29\u653E",
          back: "\u533A\u57DF\u7F29\u653E\u8FD8\u539F"
        }
      },
      magicType: {
        title: {
          line: "\u5207\u6362\u4E3A\u6298\u7EBF\u56FE",
          bar: "\u5207\u6362\u4E3A\u67F1\u72B6\u56FE",
          stack: "\u5207\u6362\u4E3A\u5806\u53E0",
          tiled: "\u5207\u6362\u4E3A\u5E73\u94FA"
        }
      },
      restore: {
        title: "\u8FD8\u539F"
      },
      saveAsImage: {
        title: "\u4FDD\u5B58\u4E3A\u56FE\u7247",
        lang: ["\u53F3\u952E\u53E6\u5B58\u4E3A\u56FE\u7247"]
      }
    },
    series: {
      typeNames: {
        pie: "\u997C\u56FE",
        bar: "\u67F1\u72B6\u56FE",
        line: "\u6298\u7EBF\u56FE",
        scatter: "\u6563\u70B9\u56FE",
        effectScatter: "\u6D9F\u6F2A\u6563\u70B9\u56FE",
        radar: "\u96F7\u8FBE\u56FE",
        tree: "\u6811\u56FE",
        treemap: "\u77E9\u5F62\u6811\u56FE",
        boxplot: "\u7BB1\u578B\u56FE",
        candlestick: "K\u7EBF\u56FE",
        k: "K\u7EBF\u56FE",
        heatmap: "\u70ED\u529B\u56FE",
        map: "\u5730\u56FE",
        parallel: "\u5E73\u884C\u5750\u6807\u56FE",
        lines: "\u7EBF\u56FE",
        graph: "\u5173\u7CFB\u56FE",
        sankey: "\u6851\u57FA\u56FE",
        funnel: "\u6F0F\u6597\u56FE",
        gauge: "\u4EEA\u8868\u76D8\u56FE",
        pictorialBar: "\u8C61\u5F62\u67F1\u56FE",
        themeRiver: "\u4E3B\u9898\u6CB3\u6D41\u56FE",
        sunburst: "\u65ED\u65E5\u56FE",
        custom: "\u81EA\u5B9A\u4E49\u56FE\u8868",
        chart: "\u56FE\u8868"
      }
    },
    aria: {
      general: {
        withTitle: "\u8FD9\u662F\u4E00\u4E2A\u5173\u4E8E\u201C{title}\u201D\u7684\u56FE\u8868\u3002",
        withoutTitle: "\u8FD9\u662F\u4E00\u4E2A\u56FE\u8868\uFF0C"
      },
      series: {
        single: {
          prefix: "",
          withName: "\u56FE\u8868\u7C7B\u578B\u662F{seriesType}\uFF0C\u8868\u793A{seriesName}\u3002",
          withoutName: "\u56FE\u8868\u7C7B\u578B\u662F{seriesType}\u3002"
        },
        multiple: {
          prefix: "\u5B83\u7531{seriesCount}\u4E2A\u56FE\u8868\u7CFB\u5217\u7EC4\u6210\u3002",
          withName: "\u7B2C{seriesId}\u4E2A\u7CFB\u5217\u662F\u4E00\u4E2A\u8868\u793A{seriesName}\u7684{seriesType}\uFF0C",
          withoutName: "\u7B2C{seriesId}\u4E2A\u7CFB\u5217\u662F\u4E00\u4E2A{seriesType}\uFF0C",
          separator: {
            middle: "\uFF1B",
            end: "\u3002"
          }
        }
      },
      data: {
        allData: "\u5176\u6570\u636E\u662F\u2014\u2014",
        partialData: "\u5176\u4E2D\uFF0C\u524D{displayCnt}\u9879\u662F\u2014\u2014",
        withName: "{name}\u7684\u6570\u636E\u662F{value}",
        withoutName: "{value}",
        separator: {
          middle: "\uFF0C",
          end: ""
        }
      }
    }
  };
  var hc = "ZH",
    mm = "EN",
    Zo = mm,
    pc = {},
    gm = {},
    vc = se.domSupported ? function () {
      var r = (document.documentElement.lang || navigator.language || navigator.browserLanguage || Zo).toUpperCase();
      return r.indexOf(hc) > -1 ? hc : Zo;
    }() : Zo;
  function dc(r, e) {
    r = r.toUpperCase(), gm[r] = new Ce(e), pc[r] = e;
  }
  function kb(r) {
    if (U(r)) {
      var e = pc[r.toUpperCase()] || {};
      return r === hc || r === mm ? Z(e) : ue(Z(e), Z(pc[Zo]), !1);
    } else return ue(Z(r), Z(pc[Zo]), !1);
  }
  function zb(r) {
    return gm[r];
  }
  function Ub() {
    return gm[Zo];
  }
  dc(mm, Rb);
  dc(hc, Nb);
  var PP = null;
  function Be() {
    return PP;
  }
  function mc(r, e) {
    var t = Be(),
      i = e.breakOption,
      n = e.breakParsed;
    return !n && t && (n = t.parseAxisBreakOption(i, r)), n;
  }
  function La(r) {
    var e = r.brk;
    return e ? e.breaks : [];
  }
  function Pa(r) {
    var e = r.brk;
    return e ? e.hasBreaks() : !1;
  }
  var _c = 1e3,
    xc = _c * 60,
    qo = xc * 60,
    ur = qo * 24,
    ym = ur * 365,
    RP = {
      year: /({yyyy}|{yy})/,
      month: /({MMMM}|{MMM}|{MM}|{M})/,
      day: /({dd}|{d})/,
      hour: /({HH}|{H}|{hh}|{h})/,
      minute: /({mm}|{m})/,
      second: /({ss}|{s})/,
      millisecond: /({SSS}|{S})/
    },
    yc = {
      year: "{yyyy}",
      month: "{MMM}",
      day: "{d}",
      hour: "{HH}:{mm}",
      minute: "{HH}:{mm}",
      second: "{HH}:{mm}:{ss}",
      millisecond: "{HH}:{mm}:{ss} {SSS}"
    },
    NP = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss} {SSS}",
    gc = "{yyyy}-{MM}-{dd}",
    _m = {
      year: "{yyyy}",
      month: "{yyyy}-{MM}",
      day: gc,
      hour: gc + " " + yc.hour,
      minute: gc + " " + yc.minute,
      second: gc + " " + yc.second,
      millisecond: NP
    },
    qt = ["year", "month", "day", "hour", "minute", "second", "millisecond"],
    Bb = ["year", "half-year", "quarter", "month", "week", "half-week", "day", "half-day", "quarter-day", "hour", "minute", "second", "millisecond"];
  function Vb(r) {
    return !U(r) && !Y(r) ? kP(r) : r;
  }
  function kP(r) {
    r = r || {};
    var e = {},
      t = !0;
    return T(qt, function (i) {
      t && (t = r[i] == null);
    }), T(qt, function (i, n) {
      var a = r[i];
      e[i] = {};
      for (var o = null, s = n; s >= 0; s--) {
        var l = qt[s],
          u = V(a) && !P(a) ? a[l] : a,
          f = void 0;
        P(u) ? (f = u.slice(), o = f[0] || "") : U(u) ? (o = u, f = [o]) : (o == null ? o = yc[i] : RP[l].test(o) || (o = e[l][l][0] + " " + o), f = [o], t && (f[1] = "{primary|" + o + "}")), e[i][l] = f;
      }
    }), e;
  }
  function Dt(r, e) {
    return r += "", "0000".substr(0, e - r.length) + r;
  }
  function Ko(r) {
    switch (r) {
      case "half-year":
      case "quarter":
        return "month";
      case "week":
      case "half-week":
        return "day";
      case "half-day":
      case "quarter-day":
        return "hour";
      default:
        return r;
    }
  }
  function Fb(r) {
    return r === Ko(r);
  }
  function Hb(r) {
    switch (r) {
      case "year":
      case "month":
        return "day";
      case "millisecond":
        return "millisecond";
      default:
        return "second";
    }
  }
  function Ui(r, e, t, i) {
    var n = It(r),
      a = n[xm(t)](),
      o = n[Sc(t)]() + 1,
      s = Math.floor((o - 1) / 3) + 1,
      l = n[bc(t)](),
      u = n["get" + (t ? "UTC" : "") + "Day"](),
      f = n[Tc(t)](),
      c = (f - 1) % 12 + 1,
      p = n[wc(t)](),
      h = n[Cc(t)](),
      v = n[Ac(t)](),
      d = f >= 12 ? "pm" : "am",
      g = d.toUpperCase(),
      m = i instanceof Ce ? i : zb(i || vc) || Ub(),
      y = m.getModel("time"),
      _ = y.get("month"),
      x = y.get("monthAbbr"),
      S = y.get("dayOfWeek"),
      b = y.get("dayOfWeekAbbr");
    return (e || "").replace(/{a}/g, d + "").replace(/{A}/g, g + "").replace(/{yyyy}/g, a + "").replace(/{yy}/g, Dt(a % 100 + "", 2)).replace(/{Q}/g, s + "").replace(/{MMMM}/g, _[o - 1]).replace(/{MMM}/g, x[o - 1]).replace(/{MM}/g, Dt(o, 2)).replace(/{M}/g, o + "").replace(/{dd}/g, Dt(l, 2)).replace(/{d}/g, l + "").replace(/{eeee}/g, S[u]).replace(/{ee}/g, b[u]).replace(/{e}/g, u + "").replace(/{HH}/g, Dt(f, 2)).replace(/{H}/g, f + "").replace(/{hh}/g, Dt(c + "", 2)).replace(/{h}/g, c + "").replace(/{mm}/g, Dt(p, 2)).replace(/{m}/g, p + "").replace(/{ss}/g, Dt(h, 2)).replace(/{s}/g, h + "").replace(/{SSS}/g, Dt(v, 3)).replace(/{S}/g, v + "");
  }
  function Gb(r, e, t, i, n) {
    var a = null;
    if (U(t)) a = t;else if (Y(t)) {
      var o = {
          time: r.time,
          level: r.time ? r.time.level : 0
        },
        s = Be();
      s && s.makeAxisLabelFormatterParamBreak(o, r.break), a = t(r.value, e, o);
    } else {
      var l = r.time;
      if (l) {
        var u = t[l.lowerTimeUnit][l.upperTimeUnit];
        a = u[Math.min(l.level, u.length - 1)] || "";
      } else {
        var f = Ra(r.value, n);
        a = t[f][f][0];
      }
    }
    return Ui(new Date(r.value), a, n, i);
  }
  function Ra(r, e) {
    var t = It(r),
      i = t[Sc(e)]() + 1,
      n = t[bc(e)](),
      a = t[Tc(e)](),
      o = t[wc(e)](),
      s = t[Cc(e)](),
      l = t[Ac(e)](),
      u = l === 0,
      f = u && s === 0,
      c = f && o === 0,
      p = c && a === 0,
      h = p && n === 1,
      v = h && i === 1;
    return v ? "year" : h ? "month" : p ? "day" : c ? "hour" : f ? "minute" : u ? "second" : "millisecond";
  }
  function jo(r, e, t) {
    switch (e) {
      case "year":
        r[Sm(t)](0);
      case "month":
        r[bm(t)](1);
      case "day":
        r[Tm(t)](0);
      case "hour":
        r[wm(t)](0);
      case "minute":
        r[Cm(t)](0);
      case "second":
        r[Am(t)](0);
    }
    return r;
  }
  function xm(r) {
    return r ? "getUTCFullYear" : "getFullYear";
  }
  function Sc(r) {
    return r ? "getUTCMonth" : "getMonth";
  }
  function bc(r) {
    return r ? "getUTCDate" : "getDate";
  }
  function Tc(r) {
    return r ? "getUTCHours" : "getHours";
  }
  function wc(r) {
    return r ? "getUTCMinutes" : "getMinutes";
  }
  function Cc(r) {
    return r ? "getUTCSeconds" : "getSeconds";
  }
  function Ac(r) {
    return r ? "getUTCMilliseconds" : "getMilliseconds";
  }
  function Wb(r) {
    return r ? "setUTCFullYear" : "setFullYear";
  }
  function Sm(r) {
    return r ? "setUTCMonth" : "setMonth";
  }
  function bm(r) {
    return r ? "setUTCDate" : "setDate";
  }
  function Tm(r) {
    return r ? "setUTCHours" : "setHours";
  }
  function wm(r) {
    return r ? "setUTCMinutes" : "setMinutes";
  }
  function Cm(r) {
    return r ? "setUTCSeconds" : "setSeconds";
  }
  function Am(r) {
    return r ? "setUTCMilliseconds" : "setMilliseconds";
  }
  function Mm(r, e, t, i, n, a, o, s) {
    var l = new Se({
      style: {
        text: r,
        font: e,
        align: t,
        verticalAlign: i,
        padding: n,
        rich: a,
        overflow: o ? "truncate" : null,
        lineHeight: s
      }
    });
    return l.getBoundingRect();
  }
  function Pl(r) {
    if (!sl(r)) return U(r) ? r : "-";
    var e = (r + "").split(".");
    return e[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (e.length > 1 ? "." + e[1] : "");
  }
  function Qo(r, e) {
    return r = (r || "").toLowerCase().replace(/-(.)/g, function (t, i) {
      return i.toUpperCase();
    }), e && r && (r = r.charAt(0).toUpperCase() + r.slice(1)), r;
  }
  var Mr = Vn;
  function Mc(r, e, t) {
    var i = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
    function n(f) {
      return f && vt(f) ? f : "-";
    }
    function a(f) {
      return nt(f);
    }
    var o = e === "time",
      s = r instanceof Date;
    if (o || s) {
      var l = o ? It(r) : r;
      if (isNaN(+l)) {
        if (s) return "-";
      } else return Ui(l, i, t);
    }
    if (e === "ordinal") return so(r) ? n(r) : ce(r) && a(r) ? r + "" : "-";
    var u = _r(r);
    return a(u) ? Pl(u) : so(r) ? n(r) : typeof r == "boolean" ? r + "" : "-";
  }
  var Yb = ["a", "b", "c", "d", "e", "f", "g"],
    Dm = function (r, e) {
      return "{" + r + (e ?? "") + "}";
    };
  function Jo(r, e, t) {
    P(e) || (e = [e]);
    var i = e.length;
    if (!i) return "";
    for (var n = e[0].$vars || [], a = 0; a < n.length; a++) {
      var o = Yb[a];
      r = r.replace(Dm(o), Dm(o, 0));
    }
    for (var s = 0; s < i; s++) for (var l = 0; l < n.length; l++) {
      var u = e[s][n[l]];
      r = r.replace(Dm(Yb[l], s), t ? Qe(u) : u);
    }
    return r;
  }
  function Dc(r, e) {
    var t = U(r) ? {
        color: r,
        extraCssText: e
      } : r || {},
      i = t.color,
      n = t.type;
    e = t.extraCssText;
    var a = t.renderMode || "html";
    if (!i) return "";
    if (a === "html") return n === "subItem" ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + Qe(i) + ";" + (e || "") + '"></span>' : '<span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:' + Qe(i) + ";" + (e || "") + '"></span>';
    var o = t.markerId || "markerX";
    return {
      renderMode: a,
      content: "{" + o + "|}  ",
      style: n === "subItem" ? {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: i
      } : {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: i
      }
    };
  }
  function Xb(r, e, t) {
    (r === "week" || r === "month" || r === "quarter" || r === "half-year" || r === "year") && (r = "MM-dd\nyyyy");
    var i = It(e),
      n = t ? "getUTC" : "get",
      a = i[n + "FullYear"](),
      o = i[n + "Month"]() + 1,
      s = i[n + "Date"](),
      l = i[n + "Hours"](),
      u = i[n + "Minutes"](),
      f = i[n + "Seconds"](),
      c = i[n + "Milliseconds"]();
    return r = r.replace("MM", Dt(o, 2)).replace("M", o).replace("yyyy", a).replace("yy", Dt(a % 100 + "", 2)).replace("dd", Dt(s, 2)).replace("d", s).replace("hh", Dt(l, 2)).replace("h", l).replace("mm", Dt(u, 2)).replace("m", u).replace("ss", Dt(f, 2)).replace("s", f).replace("SSS", Dt(c, 3)), r;
  }
  function Zb(r) {
    return r && r.charAt(0).toUpperCase() + r.substr(1);
  }
  function Wr(r, e) {
    return e = e || "transparent", U(r) ? r : V(r) && r.colorStops && (r.colorStops[0] || {}).color || e;
  }
  var Ic = {},
    Em = {},
    zP = function () {
      function r() {
        this._normalMasterList = [], this._nonSeriesBoxMasterList = [];
      }
      return r.prototype.create = function (e, t) {
        this._nonSeriesBoxMasterList = i(Ic, !0), this._normalMasterList = i(Em, !1);
        function i(n, a) {
          var o = [];
          return T(n, function (s, l) {
            var u = s.create(e, t);
            o = o.concat(u || []);
          }), o;
        }
      }, r.prototype.update = function (e, t) {
        T(this._normalMasterList, function (i) {
          i.update && i.update(e, t);
        });
      }, r.prototype.getCoordinateSystems = function () {
        return this._normalMasterList.concat(this._nonSeriesBoxMasterList);
      }, r.register = function (e, t) {
        if (e === "matrix" || e === "calendar") {
          Ic[e] = t;
          return;
        }
        Em[e] = t;
      }, r.get = function (e) {
        return Em[e] || Ic[e];
      }, r;
    }();
  function UP(r) {
    return !!Ic[r];
  }
  var BP = 1,
    qb = 2;
  var VP = H();
  function Lc(r) {
    var e = r.getShallow("coord", !0),
      t = BP;
    if (e == null) {
      var i = VP.get(r.type);
      i && i.getCoord2 && (t = qb, e = i.getCoord2(r));
    }
    return {
      coord: e,
      from: t
    };
  }
  var $o = 0,
    Oc = 1,
    FP = 2;
  function HP(r, e) {
    var t = r.getShallow("coordinateSystem"),
      i = r.getShallow("coordinateSystemUsage", !0),
      n = i != null,
      a = $o;
    if (t) {
      var o = r.mainType === "series";
      i == null && (i = o ? "data" : "box"), i === "data" ? (a = Oc, o || (a = $o)) : i === "box" && (a = FP, !o && !UP(t) && (a = $o));
    }
    return {
      coordSysType: t,
      kind: a
    };
  }
  function Kb(r) {
    var e = r.targetModel,
      t = r.coordSysType,
      i = r.coordSysProvider,
      n = r.isDefaultDataCoordSys,
      a = r.allowNotFound,
      o = HP(e, !0),
      s = o.kind,
      l = o.coordSysType;
    if (n && s !== Oc && (s = Oc, l = t), s === $o || l !== t) return $o;
    var u = i(t, e);
    return u ? (s === Oc ? e.coordinateSystem = u : e.boxCoordinateSystem = u, s) : $o;
  }
  var Sn = zP;
  var Nc = T,
    GP = ["left", "right", "top", "bottom", "width", "height"],
    Pc = [["width", "left", "right"], ["height", "top", "bottom"]];
  function Im(r, e, t, i, n) {
    var a = 0,
      o = 0;
    i == null && (i = 1 / 0), n == null && (n = 1 / 0);
    var s = 0;
    e.eachChild(function (l, u) {
      var f = l.getBoundingRect(),
        c = e.childAt(u + 1),
        p = c && c.getBoundingRect(),
        h,
        v;
      if (r === "horizontal") {
        var d = f.width + (p ? -p.x + f.x : 0);
        h = a + d, h > i || l.newline ? (a = 0, h = d, o += s + t, s = f.height) : s = Math.max(s, f.height);
      } else {
        var g = f.height + (p ? -p.y + f.y : 0);
        v = o + g, v > n || l.newline ? (a += s + t, o = 0, v = g, s = f.width) : s = Math.max(s, f.width);
      }
      l.newline || (l.x = a, l.y = o, l.markRedraw(), r === "horizontal" ? a = h + t : o = v + t);
    });
  }
  var Bi = Im,
    EW = Te(Im, "vertical"),
    IW = Te(Im, "horizontal");
  function jb(r, e) {
    return {
      left: r.getShallow("left", e),
      top: r.getShallow("top", e),
      right: r.getShallow("right", e),
      bottom: r.getShallow("bottom", e),
      width: r.getShallow("width", e),
      height: r.getShallow("height", e)
    };
  }
  function Rt(r, e, t) {
    t = Mr(t || 0);
    var i = e.width,
      n = e.height,
      a = ze(r.left, i),
      o = ze(r.top, n),
      s = ze(r.right, i),
      l = ze(r.bottom, n),
      u = ze(r.width, i),
      f = ze(r.height, n),
      c = t[2] + t[0],
      p = t[1] + t[3],
      h = r.aspect;
    switch (isNaN(u) && (u = i - s - p - a), isNaN(f) && (f = n - l - c - o), h != null && (isNaN(u) && isNaN(f) && (h > i / n ? u = i * .8 : f = n * .8), isNaN(u) && (u = h * f), isNaN(f) && (f = u / h)), isNaN(a) && (a = i - s - u - p), isNaN(o) && (o = n - l - f - c), r.left || r.right) {
      case "center":
        a = i / 2 - u / 2 - t[3];
        break;
      case "right":
        a = i - u - p;
        break;
    }
    switch (r.top || r.bottom) {
      case "middle":
      case "center":
        o = n / 2 - f / 2 - t[0];
        break;
      case "bottom":
        o = n - f - c;
        break;
    }
    a = a || 0, o = o || 0, isNaN(u) && (u = i - p - a - (s || 0)), isNaN(f) && (f = n - c - o - (l || 0));
    var v = new oe((e.x || 0) + a + t[3], (e.y || 0) + o + t[0], u, f);
    return v.margin = t, v;
  }
  var Rc = {
    rect: 1,
    point: 2
  };
  function bn(r, e, t) {
    var i,
      n,
      a,
      o = r.boxCoordinateSystem,
      s;
    if (o) {
      var l = Lc(r),
        u = l.coord,
        f = l.from;
      if (o.dataToLayout) {
        a = Rc.rect, s = f;
        var c = o.dataToLayout(u);
        i = c.contentRect || c.rect;
      } else t && t.enableLayoutOnlyByCenter && o.dataToPoint && (a = Rc.point, s = f, n = o.dataToPoint(u));
    }
    return a == null && (a = Rc.rect), a === Rc.rect && (i || (i = {
      x: 0,
      y: 0,
      width: e.getWidth(),
      height: e.getHeight()
    }), n = [i.x + i.width / 2, i.y + i.height / 2]), {
      type: a,
      refContainer: i,
      refPoint: n,
      boxCoordFrom: s
    };
  }
  function Qb(r, e, t, i, n, a) {
    var o = !n || !n.hv || n.hv[0],
      s = !n || !n.hv || n.hv[1],
      l = n && n.boundingMode || "all";
    if (a = a || r, a.x = r.x, a.y = r.y, !o && !s) return !1;
    var u;
    if (l === "raw") u = r.type === "group" ? new oe(0, 0, +e.width || 0, +e.height || 0) : r.getBoundingRect();else if (u = r.getBoundingRect(), r.needLocalTransform()) {
      var f = r.getLocalTransform();
      u = u.clone(), u.applyTransform(f);
    }
    var c = Rt(ie({
        width: u.width,
        height: u.height
      }, e), t, i),
      p = o ? c.x - u.x : 0,
      h = s ? c.y - u.y : 0;
    return l === "raw" ? (a.x = p, a.y = h) : (a.x += p, a.y += h), a === r && r.markRedraw(), !0;
  }
  function Tn(r) {
    var e = r.layoutMode || r.constructor.layoutMode;
    return V(e) ? e : e ? {
      type: e
    } : null;
  }
  function fr(r, e, t) {
    var i = t && t.ignoreSize;
    !P(i) && (i = [i, i]);
    var n = o(Pc[0], 0),
      a = o(Pc[1], 1);
    l(Pc[0], r, n), l(Pc[1], r, a);
    function o(u, f) {
      var c = {},
        p = 0,
        h = {},
        v = 0,
        d = 2;
      if (Nc(u, function (y) {
        h[y] = r[y];
      }), Nc(u, function (y) {
        Oe(e, y) && (c[y] = h[y] = e[y]), s(c, y) && p++, s(h, y) && v++;
      }), i[f]) return s(e, u[1]) ? h[u[2]] = null : s(e, u[2]) && (h[u[1]] = null), h;
      if (v === d || !p) return h;
      if (p >= d) return c;
      for (var g = 0; g < u.length; g++) {
        var m = u[g];
        if (!Oe(c, m) && Oe(r, m)) {
          c[m] = r[m];
          break;
        }
      }
      return c;
    }
    function s(u, f) {
      return u[f] != null && u[f] !== "auto";
    }
    function l(u, f, c) {
      Nc(u, function (p) {
        f[p] = c[p];
      });
    }
  }
  function Dr(r) {
    return WP({}, r);
  }
  function WP(r, e) {
    return e && r && Nc(GP, function (t) {
      Oe(e, t) && (r[t] = e[t]);
    }), r;
  }
  var YP = te(),
    ts = function (r) {
      L(e, r);
      function e(t, i, n) {
        var a = r.call(this, t, i, n) || this;
        return a.uid = xn("ec_cpt_model"), a;
      }
      return e.prototype.init = function (t, i, n) {
        this.mergeDefaultAndTheme(t, n);
      }, e.prototype.mergeDefaultAndTheme = function (t, i) {
        var n = Tn(this),
          a = n ? Dr(t) : {},
          o = i.getTheme();
        ue(t, o.get(this.mainType)), ue(t, this.getDefaultOption()), n && fr(t, a, n);
      }, e.prototype.mergeOption = function (t, i) {
        ue(this.option, t, !0);
        var n = Tn(this);
        n && fr(this.option, t, n);
      }, e.prototype.optionUpdated = function (t, i) {}, e.prototype.getDefaultOption = function () {
        var t = this.constructor;
        if (!Nx(t)) return t.defaultOption;
        var i = YP(this);
        if (!i.defaultOption) {
          for (var n = [], a = t; a;) {
            var o = a.prototype.defaultOption;
            o && n.push(o), a = a.superClass;
          }
          for (var s = {}, l = n.length - 1; l >= 0; l--) s = ue(s, n[l], !0);
          i.defaultOption = s;
        }
        return i.defaultOption;
      }, e.prototype.getReferringComponents = function (t, i) {
        var n = t + "Index",
          a = t + "Id";
        return ti(this.ecModel, t, {
          index: this.get(n, !0),
          id: this.get(a, !0)
        }, i);
      }, e.prototype.getBoxLayoutParams = function () {
        return jb(this, !1);
      }, e.prototype.getZLevelKey = function () {
        return "";
      }, e.prototype.setZLevel = function (t) {
        this.option.zlevel = t;
      }, e.protoInitialize = function () {
        var t = e.prototype;
        t.type = "component", t.id = "", t.name = "", t.mainType = "", t.subType = "", t.componentIndex = 0;
      }(), e;
    }(Ce);
  Lf(ts, Ce);
  fn(ts);
  Lb(ts);
  Pb(ts, XP);
  function XP(r) {
    var e = [];
    return T(ts.getClassesByMainType(r), function (t) {
      e = e.concat(t.dependencies || t.prototype.dependencies || []);
    }), e = k(e, function (t) {
      return Xt(t).main;
    }), r !== "dataset" && ae(e, "dataset") <= 0 && e.unshift("dataset"), e;
  }
  var ye = ts;
  var Na = {
      color: {},
      darkColor: {},
      size: {}
    },
    Xe = Na.color = {
      theme: ["#5070dd", "#b6d634", "#505372", "#ff994d", "#0ca8df", "#ffd10a", "#fb628b", "#785db0", "#3fbe95"],
      neutral00: "#fff",
      neutral05: "#f4f7fd",
      neutral10: "#e8ebf0",
      neutral15: "#dbdee4",
      neutral20: "#cfd2d7",
      neutral25: "#c3c5cb",
      neutral30: "#b7b9be",
      neutral35: "#aaacb2",
      neutral40: "#9ea0a5",
      neutral45: "#929399",
      neutral50: "#86878c",
      neutral55: "#797b7f",
      neutral60: "#6d6e73",
      neutral65: "#616266",
      neutral70: "#54555a",
      neutral75: "#48494d",
      neutral80: "#3c3c41",
      neutral85: "#303034",
      neutral90: "#232328",
      neutral95: "#17171b",
      neutral99: "#000",
      accent05: "#eff1f9",
      accent10: "#e0e4f2",
      accent15: "#d0d6ec",
      accent20: "#c0c9e6",
      accent25: "#b1bbdf",
      accent30: "#a1aed9",
      accent35: "#91a0d3",
      accent40: "#8292cc",
      accent45: "#7285c6",
      accent50: "#6578ba",
      accent55: "#5c6da9",
      accent60: "#536298",
      accent65: "#4a5787",
      accent70: "#404c76",
      accent75: "#374165",
      accent80: "#2e3654",
      accent85: "#252b43",
      accent90: "#1b2032",
      accent95: "#121521",
      transparent: "rgba(0,0,0,0)",
      highlight: "rgba(255,231,130,0.8)"
    };
  R(Xe, {
    primary: Xe.neutral80,
    secondary: Xe.neutral70,
    tertiary: Xe.neutral60,
    quaternary: Xe.neutral50,
    disabled: Xe.neutral20,
    border: Xe.neutral30,
    borderTint: Xe.neutral20,
    borderShade: Xe.neutral40,
    background: Xe.neutral05,
    backgroundTint: "rgba(234,237,245,0.5)",
    backgroundTransparent: "rgba(255,255,255,0)",
    backgroundShade: Xe.neutral10,
    shadow: "rgba(0,0,0,0.2)",
    shadowTint: "rgba(129,130,136,0.2)",
    axisLine: Xe.neutral70,
    axisLineTint: Xe.neutral40,
    axisTick: Xe.neutral70,
    axisTickMinor: Xe.neutral60,
    axisLabel: Xe.neutral70,
    axisSplitLine: Xe.neutral15,
    axisMinorSplitLine: Xe.neutral05
  });
  for (wn in Xe) Xe.hasOwnProperty(wn) && (Om = Xe[wn], wn === "theme" ? Na.darkColor.theme = Xe.theme.slice() : wn === "highlight" ? Na.darkColor.highlight = "rgba(255,231,130,0.4)" : wn.indexOf("accent") === 0 ? Na.darkColor[wn] = Jr(Om, null, function (r) {
    return r * .5;
  }, function (r) {
    return Math.min(1, 1.3 - r);
  }) : Na.darkColor[wn] = Jr(Om, null, function (r) {
    return r * .9;
  }, function (r) {
    return 1 - Math.pow(r, 1.5);
  }));
  var Om, wn;
  Na.size = {
    xxs: 2,
    xs: 5,
    s: 10,
    m: 15,
    l: 20,
    xl: 30,
    xxl: 40,
    xxxl: 50
  };
  var F = Na;
  var Jb = "";
  typeof navigator < "u" && (Jb = navigator.platform || "");
  var rs = "rgba(0, 0, 0, 0.2)",
    $b = F.color.theme[0],
    ZP = Jr($b, null, null, .9),
    kc = {
      darkMode: "auto",
      colorBy: "series",
      color: F.color.theme,
      gradientColor: [ZP, $b],
      aria: {
        decal: {
          decals: [{
            color: rs,
            dashArrayX: [1, 0],
            dashArrayY: [2, 5],
            symbolSize: 1,
            rotation: Math.PI / 6
          }, {
            color: rs,
            symbol: "circle",
            dashArrayX: [[8, 8], [0, 8, 8, 0]],
            dashArrayY: [6, 0],
            symbolSize: .8
          }, {
            color: rs,
            dashArrayX: [1, 0],
            dashArrayY: [4, 3],
            rotation: -Math.PI / 4
          }, {
            color: rs,
            dashArrayX: [[6, 6], [0, 6, 6, 0]],
            dashArrayY: [6, 0]
          }, {
            color: rs,
            dashArrayX: [[1, 0], [1, 6]],
            dashArrayY: [1, 0, 6, 0],
            rotation: Math.PI / 4
          }, {
            color: rs,
            symbol: "triangle",
            dashArrayX: [[9, 9], [0, 9, 9, 0]],
            dashArrayY: [7, 2],
            symbolSize: .75
          }]
        }
      },
      textStyle: {
        fontFamily: Jb.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
        fontSize: 12,
        fontStyle: "normal",
        fontWeight: "normal"
      },
      blendMode: null,
      stateAnimation: {
        duration: 300,
        easing: "cubicOut"
      },
      animation: "auto",
      animationDuration: 1e3,
      animationDurationUpdate: 500,
      animationEasing: "cubicInOut",
      animationEasingUpdate: "cubicInOut",
      animationThreshold: 2e3,
      progressiveThreshold: 3e3,
      progressive: 400,
      hoverLayerThreshold: 3e3,
      useUTC: !1
    };
  var Nt = {
      Must: 1,
      Might: 2,
      Not: 3
    },
    eT = te();
  function tT(r) {
    eT(r).datasetMap = H();
  }
  function rT(r, e, t) {
    var i = {},
      n = Lm(e);
    if (!n || !r) return i;
    var a = [],
      o = [],
      s = e.ecModel,
      l = eT(s).datasetMap,
      u = n.uid + "_" + t.seriesLayoutBy,
      f,
      c;
    r = r.slice(), T(r, function (d, g) {
      var m = V(d) ? d : r[g] = {
        name: d
      };
      m.type === "ordinal" && f == null && (f = g, c = v(m)), i[m.name] = [];
    });
    var p = l.get(u) || l.set(u, {
      categoryWayDim: c,
      valueWayDim: 0
    });
    T(r, function (d, g) {
      var m = d.name,
        y = v(d);
      if (f == null) {
        var _ = p.valueWayDim;
        h(i[m], _, y), h(o, _, y), p.valueWayDim += y;
      } else if (f === g) h(i[m], 0, y), h(a, 0, y);else {
        var _ = p.categoryWayDim;
        h(i[m], _, y), h(o, _, y), p.categoryWayDim += y;
      }
    });
    function h(d, g, m) {
      for (var y = 0; y < m; y++) d.push(g + y);
    }
    function v(d) {
      var g = d.dimsDef;
      return g ? g.length : 1;
    }
    return a.length && (i.itemName = a), o.length && (i.seriesName = o), i;
  }
  function Lm(r) {
    var e = r.get("data", !0);
    if (!e) return ti(r.ecModel, "dataset", {
      index: r.get("datasetIndex", !0),
      id: r.get("datasetId", !0)
    }, Ge).models[0];
  }
  function iT(r) {
    return !r.get("transform", !0) && !r.get("fromTransformResult", !0) ? [] : ti(r.ecModel, "dataset", {
      index: r.get("fromDatasetIndex", !0),
      id: r.get("fromDatasetId", !0)
    }, Ge).models;
  }
  function zc(r, e) {
    return qP(r.data, r.sourceFormat, r.seriesLayoutBy, r.dimensionsDefine, r.startIndex, e);
  }
  function qP(r, e, t, i, n, a) {
    var o,
      s = 5;
    if (Ue(r)) return Nt.Not;
    var l, u;
    if (i) {
      var f = i[a];
      V(f) ? (l = f.name, u = f.type) : U(f) && (l = f);
    }
    if (u != null) return u === "ordinal" ? Nt.Must : Nt.Not;
    if (e === at) {
      var c = r;
      if (t === ui) {
        for (var p = c[a], h = 0; h < (p || []).length && h < s; h++) if ((o = x(p[n + h])) != null) return o;
      } else for (var h = 0; h < c.length && h < s; h++) {
        var v = c[n + h];
        if (v && (o = x(v[a])) != null) return o;
      }
    } else if (e === Pt) {
      var d = r;
      if (!l) return Nt.Not;
      for (var h = 0; h < d.length && h < s; h++) {
        var g = d[h];
        if (g && (o = x(g[l])) != null) return o;
      }
    } else if (e === nr) {
      var m = r;
      if (!l) return Nt.Not;
      var p = m[l];
      if (!p || Ue(p)) return Nt.Not;
      for (var h = 0; h < p.length && h < s; h++) if ((o = x(p[h])) != null) return o;
    } else if (e === ft) for (var y = r, h = 0; h < y.length && h < s; h++) {
      var g = y[h],
        _ = Di(g);
      if (!P(_)) return Nt.Not;
      if ((o = x(_[a])) != null) return o;
    }
    function x(S) {
      var b = U(S);
      if (S != null && isFinite(Number(S)) && S !== "") return b ? Nt.Might : Nt.Not;
      if (b && S !== "-") return Nt.Must;
    }
    return Nt.Not;
  }
  var KP = H();
  function nT(r, e, t) {
    var i = KP.get(e);
    if (!i) return t;
    var n = i(r);
    if (!n) return t;
    if (0) for (var a; a < n.length; a++);
    return t.concat(n);
  }
  var aT = te(),
    jP = te(),
    Rl = function () {
      function r() {}
      return r.prototype.getColorFromPalette = function (e, t, i) {
        var n = Re(this.get("color", !0)),
          a = this.get("colorLayer", !0);
        return oT(this, aT, n, a, e, t, i);
      }, r.prototype.clearColorPalette = function () {
        JP(this, aT);
      }, r;
    }();
  function Pm(r, e, t, i) {
    var n = Re(r.get(["aria", "decal", "decals"]));
    return oT(r, jP, n, null, e, t, i);
  }
  function QP(r, e) {
    for (var t = r.length, i = 0; i < t; i++) if (r[i].length > e) return r[i];
    return r[t - 1];
  }
  function oT(r, e, t, i, n, a, o) {
    a = a || r;
    var s = e(a),
      l = s.paletteIdx || 0,
      u = s.paletteNameMap = s.paletteNameMap || {};
    if (u.hasOwnProperty(n)) return u[n];
    var f = o == null || !i ? t : QP(i, o);
    if (f = f || t, !(!f || !f.length)) {
      var c = f[l];
      return n && (u[n] = c), s.paletteIdx = (l + 1) % f.length, c;
    }
  }
  function JP(r, e) {
    e(r).paletteIdx = 0, e(r).paletteNameMap = {};
  }
  var Uc,
    Nl,
    sT,
    lT = "\0_ec_inner",
    $P = 1;
  var pT = function (r) {
    L(e, r);
    function e() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return e.prototype.init = function (t, i, n, a, o, s) {
      a = a || {}, this.option = null, this._theme = new Ce(a), this._locale = new Ce(o), this._optionManager = s;
    }, e.prototype.setOption = function (t, i, n) {
      var a = cT(i);
      this._optionManager.setOption(t, n, a), this._resetOption(null, a);
    }, e.prototype.resetOption = function (t, i) {
      return this._resetOption(t, cT(i));
    }, e.prototype._resetOption = function (t, i) {
      var n = !1,
        a = this._optionManager;
      if (!t || t === "recreate") {
        var o = a.mountOption(t === "recreate");
        !this.option || t === "recreate" ? sT(this, o) : (this.restoreData(), this._mergeOption(o, i)), n = !0;
      }
      if ((t === "timeline" || t === "media") && this.restoreData(), !t || t === "recreate" || t === "timeline") {
        var s = a.getTimelineOption(this);
        s && (n = !0, this._mergeOption(s, i));
      }
      if (!t || t === "recreate" || t === "media") {
        var l = a.getMediaOption(this);
        l.length && T(l, function (u) {
          n = !0, this._mergeOption(u, i);
        }, this);
      }
      return n;
    }, e.prototype.mergeOption = function (t) {
      this._mergeOption(t, null);
    }, e.prototype._mergeOption = function (t, i) {
      var n = this.option,
        a = this._componentsMap,
        o = this._componentsCount,
        s = [],
        l = H(),
        u = i && i.replaceMergeMainTypeMap;
      tT(this), T(t, function (c, p) {
        c != null && (ye.hasClass(p) ? p && (s.push(p), l.set(p, !0)) : n[p] = n[p] == null ? Z(c) : ue(n[p], c, !0));
      }), u && u.each(function (c, p) {
        ye.hasClass(p) && !l.get(p) && (s.push(p), l.set(p, !0));
      }), ye.topologicalTravel(s, ye.getAllClassMainTypes(), f, this);
      function f(c) {
        var p = nT(this, c, Re(t[c])),
          h = a.get(c),
          v = h ? u && u.get(c) ? "replaceMerge" : "normalMerge" : "replaceAll",
          d = Sx(h, p, v);
        Tx(d, c, ye), n[c] = null, a.set(c, null), o.set(c, 0);
        var g = [],
          m = [],
          y = 0,
          _,
          x;
        T(d, function (S, b) {
          var w = S.existing,
            C = S.newOption;
          if (!C) w && (w.mergeOption({}, this), w.optionUpdated({}, !1));else {
            var M = c === "series",
              A = ye.getClass(c, S.keyInfo.subType, !M);
            if (!A) {
              if (0) var D, I;
              return;
            }
            if (c === "tooltip") {
              if (_) return;
              _ = !0;
            }
            if (w && w.constructor === A) w.name = S.keyInfo.name, w.mergeOption(C, this), w.optionUpdated(C, !1);else {
              var E = R({
                componentIndex: b
              }, S.keyInfo);
              w = new A(C, this, this, E), R(w, E), S.brandNew && (w.__requireNewView = !0), w.init(C, this, this), w.optionUpdated(null, !0);
            }
          }
          w ? (g.push(w.option), m.push(w), y++) : (g.push(void 0), m.push(void 0));
        }, this), n[c] = g, a.set(c, m), o.set(c, y), c === "series" && Uc(this);
      }
      this._seriesIndices || Uc(this);
    }, e.prototype.getOption = function () {
      var t = Z(this.option);
      return T(t, function (i, n) {
        if (ye.hasClass(n)) {
          for (var a = Re(i), o = a.length, s = !1, l = o - 1; l >= 0; l--) a[l] && !Mo(a[l]) ? s = !0 : (a[l] = null, !s && o--);
          a.length = o, t[n] = a;
        }
      }), delete t[lT], t;
    }, e.prototype.setTheme = function (t) {
      this._theme = new Ce(t), this._resetOption("recreate", null);
    }, e.prototype.getTheme = function () {
      return this._theme;
    }, e.prototype.getLocaleModel = function () {
      return this._locale;
    }, e.prototype.setUpdatePayload = function (t) {
      this._payload = t;
    }, e.prototype.getUpdatePayload = function () {
      return this._payload;
    }, e.prototype.getComponent = function (t, i) {
      var n = this._componentsMap.get(t);
      if (n) {
        var a = n[i || 0];
        if (a) return a;
        if (i == null) {
          for (var o = 0; o < n.length; o++) if (n[o]) return n[o];
        }
      }
    }, e.prototype.queryComponents = function (t) {
      var i = t.mainType;
      if (!i) return [];
      var n = t.index,
        a = t.id,
        o = t.name,
        s = this._componentsMap.get(i);
      if (!s || !s.length) return [];
      var l;
      return n != null ? (l = [], T(Re(n), function (u) {
        s[u] && l.push(s[u]);
      })) : a != null ? l = uT("id", a, s) : o != null ? l = uT("name", o, s) : l = Ae(s, function (u) {
        return !!u;
      }), fT(l, t);
    }, e.prototype.findComponents = function (t) {
      var i = t.query,
        n = t.mainType,
        a = s(i),
        o = a ? this.queryComponents(a) : Ae(this._componentsMap.get(n), function (u) {
          return !!u;
        });
      return l(fT(o, t));
      function s(u) {
        var f = n + "Index",
          c = n + "Id",
          p = n + "Name";
        return u && (u[f] != null || u[c] != null || u[p] != null) ? {
          mainType: n,
          index: u[f],
          id: u[c],
          name: u[p]
        } : null;
      }
      function l(u) {
        return t.filter ? Ae(u, t.filter) : u;
      }
    }, e.prototype.eachComponent = function (t, i, n) {
      var a = this._componentsMap;
      if (Y(t)) {
        var o = i,
          s = t;
        a.each(function (c, p) {
          for (var h = 0; c && h < c.length; h++) {
            var v = c[h];
            v && s.call(o, p, v, v.componentIndex);
          }
        });
      } else for (var l = U(t) ? a.get(t) : V(t) ? this.findComponents(t) : null, u = 0; l && u < l.length; u++) {
        var f = l[u];
        f && i.call(n, f, f.componentIndex);
      }
    }, e.prototype.getSeriesByName = function (t) {
      var i = Yt(t, null);
      return Ae(this._componentsMap.get("series"), function (n) {
        return !!n && i != null && n.name === i;
      });
    }, e.prototype.getSeriesByIndex = function (t) {
      return this._componentsMap.get("series")[t];
    }, e.prototype.getSeriesByType = function (t) {
      return Ae(this._componentsMap.get("series"), function (i) {
        return !!i && i.subType === t;
      });
    }, e.prototype.getSeries = function () {
      return Ae(this._componentsMap.get("series"), function (t) {
        return !!t;
      });
    }, e.prototype.getSeriesCount = function () {
      return this._componentsCount.get("series");
    }, e.prototype.eachSeries = function (t, i) {
      Nl(this), T(this._seriesIndices, function (n) {
        var a = this._componentsMap.get("series")[n];
        t.call(i, a, n);
      }, this);
    }, e.prototype.eachRawSeries = function (t, i) {
      T(this._componentsMap.get("series"), function (n) {
        n && t.call(i, n, n.componentIndex);
      });
    }, e.prototype.eachSeriesByType = function (t, i, n) {
      Nl(this), T(this._seriesIndices, function (a) {
        var o = this._componentsMap.get("series")[a];
        o.subType === t && i.call(n, o, a);
      }, this);
    }, e.prototype.eachRawSeriesByType = function (t, i, n) {
      return T(this.getSeriesByType(t), i, n);
    }, e.prototype.isSeriesFiltered = function (t) {
      return Nl(this), this._seriesIndicesMap.get(t.componentIndex) == null;
    }, e.prototype.getCurrentSeriesIndices = function () {
      return (this._seriesIndices || []).slice();
    }, e.prototype.filterSeries = function (t, i) {
      Nl(this);
      var n = [];
      T(this._seriesIndices, function (a) {
        var o = this._componentsMap.get("series")[a];
        t.call(i, o, a) && n.push(a);
      }, this), this._seriesIndices = n, this._seriesIndicesMap = H(n);
    }, e.prototype.restoreData = function (t) {
      Uc(this);
      var i = this._componentsMap,
        n = [];
      i.each(function (a, o) {
        ye.hasClass(o) && n.push(o);
      }), ye.topologicalTravel(n, ye.getAllClassMainTypes(), function (a) {
        T(i.get(a), function (o) {
          o && (a !== "series" || !eR(o, t)) && o.restoreData();
        });
      });
    }, e.internalField = function () {
      Uc = function (t) {
        var i = t._seriesIndices = [];
        T(t._componentsMap.get("series"), function (n) {
          n && i.push(n.componentIndex);
        }), t._seriesIndicesMap = H(i);
      }, Nl = function (t) {}, sT = function (t, i) {
        t.option = {}, t.option[lT] = $P, t._componentsMap = H({
          series: []
        }), t._componentsCount = H();
        var n = i.aria;
        V(n) && n.enabled == null && (n.enabled = !0), tR(i, t._theme.option), ue(i, kc, !1), t._mergeOption(i, null);
      };
    }(), e;
  }(Ce);
