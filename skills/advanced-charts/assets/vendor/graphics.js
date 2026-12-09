function hl(r, e, t, i, n) {
    if (r) {
      if (typeof r == "string") {
        if (e && e.__zrImageSrc === r || !t) return e;
        var a = ud.get(r),
          o = {
            hostEl: t,
            cb: i,
            cbPayload: n
          };
        return a ? (e = a.image, !Po(e) && a.pending.push(o)) : (e = He.loadImage(r, Ux, Ux), e.__zrImageSrc = r, ud.put(r, e.__cachedImgObj = {
          image: e,
          pending: [o]
        })), e;
      } else return r;
    } else return e;
  }
  function Ux() {
    var r = this.__cachedImgObj;
    this.onload = this.onerror = this.__cachedImgObj = null;
    for (var e = 0; e < r.pending.length; e++) {
      var t = r.pending[e],
        i = t.cb;
      i && i(this, t.cbPayload), t.hostEl.dirty();
    }
    r.pending.length = 0;
  }
  function Po(r) {
    return r && r.width && r.height;
  }
  var fd = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
  function pd(r, e, t, i, n) {
    var a = {};
    return Gx(a, r, e, t, i, n), a.text;
  }
  function Gx(r, e, t, i, n, a) {
    if (!t) {
      r.text = "", r.isTruncated = !1;
      return;
    }
    var o = (e + "").split("\n");
    a = Wx(t, i, n, a);
    for (var s = !1, l = {}, u = 0, f = o.length; u < f; u++) Yx(l, o[u], a), o[u] = l.textLine, s = s || l.isTruncated;
    r.text = o.join("\n"), r.isTruncated = s;
  }
  function Wx(r, e, t, i) {
    i = i || {};
    var n = R({}, i);
    t = G(t, "..."), n.maxIterations = G(i.maxIterations, 2);
    var a = n.minChar = G(i.minChar, 0),
      o = n.fontMeasureInfo = Ur(e),
      s = o.asciiCharWidth;
    n.placeholder = G(i.placeholder, "");
    for (var l = r = Math.max(0, r - 1), u = 0; u < a && l >= s; u++) l -= s;
    var f = Br(o, t);
    return f > l && (t = "", f = 0), l = r - f, n.ellipsis = t, n.ellipsisWidth = f, n.contentWidth = l, n.containerWidth = r, n;
  }
  function Yx(r, e, t) {
    var i = t.containerWidth,
      n = t.contentWidth,
      a = t.fontMeasureInfo;
    if (!i) {
      r.textLine = "", r.isTruncated = !1;
      return;
    }
    var o = Br(a, e);
    if (o <= i) {
      r.textLine = e, r.isTruncated = !1;
      return;
    }
    for (var s = 0;; s++) {
      if (o <= n || s >= t.maxIterations) {
        e += t.ellipsis;
        break;
      }
      var l = s === 0 ? GO(e, n, a) : o > 0 ? Math.floor(e.length * n / o) : 0;
      e = e.substr(0, l), o = Br(a, e);
    }
    e === "" && (e = t.placeholder), r.textLine = e, r.isTruncated = !0;
  }
  function GO(r, e, t) {
    for (var i = 0, n = 0, a = r.length; n < a && i < e; n++) i += Hv(t, r.charCodeAt(n));
    return n;
  }
  function Xx(r, e, t, i) {
    var n = vd(r),
      a = e.overflow,
      o = e.padding,
      s = o ? o[1] + o[3] : 0,
      l = o ? o[0] + o[2] : 0,
      u = e.font,
      f = a === "truncate",
      c = ia(u),
      p = G(e.lineHeight, c),
      h = e.lineOverflow === "truncate",
      v = !1,
      d = e.width;
    d == null && t != null && (d = t - s);
    var g = e.height;
    g == null && i != null && (g = i - l);
    var m;
    d != null && (a === "break" || a === "breakAll") ? m = n ? qx(n, e.font, d, a === "breakAll", 0).lines : [] : m = n ? n.split("\n") : [];
    var y = m.length * p;
    if (g == null && (g = y), y > g && h) {
      var _ = Math.floor(g / p);
      v = v || m.length > _, m = m.slice(0, _), y = m.length * p;
    }
    if (n && f && d != null) for (var x = Wx(d, u, e.ellipsis, {
        minChar: e.truncateMinChar,
        placeholder: e.placeholder
      }), S = {}, b = 0; b < m.length; b++) Yx(S, m[b], x), m[b] = S.textLine, v = v || S.isTruncated;
    for (var w = g, C = 0, M = Ur(u), b = 0; b < m.length; b++) C = Math.max(Br(M, m[b]), C);
    d == null && (d = C);
    var A = d;
    return w += l, A += s, {
      lines: m,
      height: g,
      outerWidth: A,
      outerHeight: w,
      lineHeight: p,
      calculatedLineHeight: c,
      contentWidth: C,
      contentHeight: y,
      width: d,
      isTruncated: v
    };
  }
  var WO = function () {
      function r() {}
      return r;
    }(),
    Vx = function () {
      function r(e) {
        this.tokens = [], e && (this.tokens = e);
      }
      return r;
    }(),
    YO = function () {
      function r() {
        this.width = 0, this.height = 0, this.contentWidth = 0, this.contentHeight = 0, this.outerWidth = 0, this.outerHeight = 0, this.lines = [], this.isTruncated = !1;
      }
      return r;
    }();
  function Zx(r, e, t, i, n) {
    var a = new YO(),
      o = vd(r);
    if (!o) return a;
    var s = e.padding,
      l = s ? s[1] + s[3] : 0,
      u = s ? s[0] + s[2] : 0,
      f = e.width;
    f == null && t != null && (f = t - l);
    var c = e.height;
    c == null && i != null && (c = i - u);
    for (var p = e.overflow, h = (p === "break" || p === "breakAll") && f != null ? {
        width: f,
        accumWidth: 0,
        breakAll: p === "breakAll"
      } : null, v = fd.lastIndex = 0, d; (d = fd.exec(o)) != null;) {
      var g = d.index;
      g > v && cd(a, o.substring(v, g), e, h), cd(a, d[2], e, h, d[1]), v = fd.lastIndex;
    }
    v < o.length && cd(a, o.substring(v, o.length), e, h);
    var m = [],
      y = 0,
      _ = 0,
      x = p === "truncate",
      S = e.lineOverflow === "truncate",
      b = {};
    function w(_e, yt, Tt) {
      _e.width = yt, _e.lineHeight = Tt, y += Tt, _ = Math.max(_, yt);
    }
    e: for (var C = 0; C < a.lines.length; C++) {
      for (var M = a.lines[C], A = 0, D = 0, I = 0; I < M.tokens.length; I++) {
        var E = M.tokens[I],
          O = E.styleName && e.rich[E.styleName] || {},
          N = E.textPadding = O.padding,
          z = N ? N[1] + N[3] : 0,
          X = E.font = O.font || e.font;
        E.contentHeight = ia(X);
        var B = G(O.height, E.contentHeight);
        if (E.innerHeight = B, N && (B += N[0] + N[2]), E.height = B, E.lineHeight = hr(O.lineHeight, e.lineHeight, B), E.align = O && O.align || n, E.verticalAlign = O && O.verticalAlign || "middle", S && c != null && y + E.lineHeight > c) {
          var K = a.lines.length;
          I > 0 ? (M.tokens = M.tokens.slice(0, I), w(M, D, A), a.lines = a.lines.slice(0, C + 1)) : a.lines = a.lines.slice(0, C), a.isTruncated = a.isTruncated || a.lines.length < K;
          break e;
        }
        var j = O.width,
          Q = j == null || j === "auto";
        if (typeof j == "string" && j.charAt(j.length - 1) === "%") E.percentWidth = j, m.push(E), E.contentWidth = Br(Ur(X), E.text);else {
          if (Q) {
            var $ = O.backgroundColor,
              re = $ && $.image;
            re && (re = Bx(re), Po(re) && (E.width = Math.max(E.width, re.width * B / re.height)));
          }
          var J = x && f != null ? f - D : null;
          J != null && J < E.width ? !Q || J < z ? (E.text = "", E.width = E.contentWidth = 0) : (Gx(b, E.text, J - z, X, e.ellipsis, {
            minChar: e.truncateMinChar
          }), E.text = b.text, a.isTruncated = a.isTruncated || b.isTruncated, E.width = E.contentWidth = Br(Ur(X), E.text)) : E.contentWidth = Br(Ur(X), E.text);
        }
        E.width += z, D += E.width, O && (A = Math.max(A, E.lineHeight));
      }
      w(M, D, A);
    }
    a.outerWidth = a.width = G(f, _), a.outerHeight = a.height = G(c, y), a.contentHeight = y, a.contentWidth = _, a.outerWidth += l, a.outerHeight += u;
    for (var C = 0; C < m.length; C++) {
      var E = m[C],
        de = E.percentWidth;
      E.width = parseInt(de, 10) / 100 * a.width;
    }
    return a;
  }
  function cd(r, e, t, i, n) {
    var a = e === "",
      o = n && t.rich[n] || {},
      s = r.lines,
      l = o.font || t.font,
      u = !1,
      f,
      c;
    if (i) {
      var p = o.padding,
        h = p ? p[1] + p[3] : 0;
      if (o.width != null && o.width !== "auto") {
        var v = Ht(o.width, i.width) + h;
        s.length > 0 && v + i.accumWidth > i.width && (f = e.split("\n"), u = !0), i.accumWidth = v;
      } else {
        var d = qx(e, l, i.width, i.breakAll, i.accumWidth);
        i.accumWidth = d.accumWidth + h, c = d.linesWidths, f = d.lines;
      }
    }
    f || (f = e.split("\n"));
    for (var g = Ur(l), m = 0; m < f.length; m++) {
      var y = f[m],
        _ = new WO();
      if (_.styleName = n, _.text = y, _.isLineHolder = !y && !a, typeof o.width == "number" ? _.width = o.width : _.width = c ? c[m] : Br(g, y), !m && !u) {
        var x = (s[s.length - 1] || (s[0] = new Vx())).tokens,
          S = x.length;
        S === 1 && x[0].isLineHolder ? x[0] = _ : (y || !S || a) && x.push(_);
      } else s.push(new Vx([_]));
    }
  }
  function XO(r) {
    var e = r.charCodeAt(0);
    return e >= 32 && e <= 591 || e >= 880 && e <= 4351 || e >= 4608 && e <= 5119 || e >= 7680 && e <= 8303;
  }
  var ZO = wt(",&?/;] ".split(""), function (r, e) {
    return r[e] = !0, r;
  }, {});
  function qO(r) {
    return XO(r) ? !!ZO[r] : !0;
  }
  function qx(r, e, t, i, n) {
    for (var a = [], o = [], s = "", l = "", u = 0, f = 0, c = Ur(e), p = 0; p < r.length; p++) {
      var h = r.charAt(p);
      if (h === "\n") {
        l && (s += l, f += u), a.push(s), o.push(f), s = "", l = "", u = 0, f = 0;
        continue;
      }
      var v = Hv(c, h.charCodeAt(0)),
        d = i ? !1 : !qO(h);
      if (a.length ? f + v > t : n + f + v > t) {
        f ? (s || l) && (d ? (s || (s = l, l = "", u = 0, f = u), a.push(s), o.push(f - u), l += h, u += v, s = "", f = u) : (l && (s += l, l = "", u = 0), a.push(s), o.push(f), s = h, f = v)) : d ? (a.push(l), o.push(u), l = h, u = v) : (a.push(h), o.push(v));
        continue;
      }
      f += v, d ? (l += h, u += v) : (l && (s += l, l = "", u = 0), s += h);
    }
    return l && (s += l), s && (a.push(s), o.push(f)), a.length === 1 && (f += n), {
      accumWidth: f,
      lines: a,
      linesWidths: o
    };
  }
  function hd(r, e, t, i, n, a) {
    if (r.baseX = t, r.baseY = i, r.outerWidth = r.outerHeight = null, !!e) {
      var o = e.width * 2,
        s = e.height * 2;
      oe.set(Fx, on(t, o, n), Ci(i, s, a), o, s), oe.intersect(e, Fx, null, Hx);
      var l = Hx.outIntersectRect;
      r.outerWidth = l.width, r.outerHeight = l.height, r.baseX = on(l.x, l.width, n, !0), r.baseY = Ci(l.y, l.height, a, !0);
    }
  }
  var Fx = new oe(0, 0, 0, 0),
    Hx = {
      outIntersectRect: {},
      clamp: !0
    };
  function vd(r) {
    return r != null ? r += "" : r = "";
  }
  function Kx(r) {
    var e = vd(r.text),
      t = r.font,
      i = Br(Ur(t), e),
      n = ia(t);
    return Pf(r, i, n, null);
  }
  function Pf(r, e, t, i) {
    var n = new oe(on(r.x || 0, e, r.textAlign), Ci(r.y || 0, t, r.textBaseline), e, t),
      a = i ?? (dd(r) ? r.lineWidth : 0);
    return a > 0 && (n.x -= a / 2, n.y -= a / 2, n.width += a, n.height += a), n;
  }
  function dd(r) {
    var e = r.stroke;
    return e != null && e !== "none" && r.lineWidth > 0;
  }
  var yd = "__zr_style_" + Math.round(Math.random() * 10),
    ii = {
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      shadowColor: "#000",
      opacity: 1,
      blend: "source-over"
    },
    la = {
      style: {
        shadowBlur: !0,
        shadowOffsetX: !0,
        shadowOffsetY: !0,
        shadowColor: !0,
        opacity: !0
      }
    };
  ii[yd] = !0;
  var jx = ["z", "z2", "invisible"],
    KO = ["invisible"],
    jO = function (r) {
      L(e, r);
      function e(t) {
        return r.call(this, t) || this;
      }
      return e.prototype._init = function (t) {
        for (var i = ne(t), n = 0; n < i.length; n++) {
          var a = i[n];
          a === "style" ? this.useStyle(t[a]) : r.prototype.attrKV.call(this, a, t[a]);
        }
        this.style || this.useStyle({});
      }, e.prototype.beforeBrush = function (t) {}, e.prototype.afterBrush = function () {}, e.prototype.innerBeforeBrush = function () {}, e.prototype.innerAfterBrush = function () {}, e.prototype.shouldBePainted = function (t, i, n, a) {
        var o = this.transform;
        if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && QO(this, t, i) || o && !o[0] && !o[3]) return !1;
        if (n && this.__clipPaths && this.__clipPaths.length) {
          for (var s = 0; s < this.__clipPaths.length; ++s) if (this.__clipPaths[s].isZeroArea()) return !1;
        }
        if (a && this.parent) for (var l = this.parent; l;) {
          if (l.ignore) return !1;
          l = l.parent;
        }
        return !0;
      }, e.prototype.contain = function (t, i) {
        return this.rectContain(t, i);
      }, e.prototype.traverse = function (t, i) {
        t.call(i, this);
      }, e.prototype.rectContain = function (t, i) {
        var n = this.transformCoordToLocal(t, i),
          a = this.getBoundingRect();
        return a.contain(n[0], n[1]);
      }, e.prototype.getPaintRect = function () {
        var t = this._paintRect;
        if (!this._paintRect || this.__dirty) {
          var i = this.transform,
            n = this.getBoundingRect(),
            a = this.style,
            o = a.shadowBlur || 0,
            s = a.shadowOffsetX || 0,
            l = a.shadowOffsetY || 0;
          t = this._paintRect || (this._paintRect = new oe(0, 0, 0, 0)), i ? oe.applyTransform(t, n, i) : t.copy(n), (o || s || l) && (t.width += o * 2 + Math.abs(s), t.height += o * 2 + Math.abs(l), t.x = Math.min(t.x, t.x + s - o), t.y = Math.min(t.y, t.y + l - o));
          var u = this.dirtyRectTolerance;
          t.isZero() || (t.x = Math.floor(t.x - u), t.y = Math.floor(t.y - u), t.width = Math.ceil(t.width + 1 + u * 2), t.height = Math.ceil(t.height + 1 + u * 2));
        }
        return t;
      }, e.prototype.setPrevPaintRect = function (t) {
        t ? (this._prevPaintRect = this._prevPaintRect || new oe(0, 0, 0, 0), this._prevPaintRect.copy(t)) : this._prevPaintRect = null;
      }, e.prototype.getPrevPaintRect = function () {
        return this._prevPaintRect;
      }, e.prototype.animateStyle = function (t) {
        return this.animate("style", t);
      }, e.prototype.updateDuringAnimation = function (t) {
        t === "style" ? this.dirtyStyle() : this.markRedraw();
      }, e.prototype.attrKV = function (t, i) {
        t !== "style" ? r.prototype.attrKV.call(this, t, i) : this.style ? this.setStyle(i) : this.useStyle(i);
      }, e.prototype.setStyle = function (t, i) {
        return typeof t == "string" ? this.style[t] = i : R(this.style, t), this.dirtyStyle(), this;
      }, e.prototype.dirtyStyle = function (t) {
        t || this.markRedraw(), this.__dirty |= Qn, this._rect && (this._rect = null);
      }, e.prototype.dirty = function () {
        this.dirtyStyle();
      }, e.prototype.styleChanged = function () {
        return !!(this.__dirty & Qn);
      }, e.prototype.styleUpdated = function () {
        this.__dirty &= ~Qn;
      }, e.prototype.createStyle = function (t) {
        return xi(ii, t);
      }, e.prototype.useStyle = function (t) {
        t[yd] || (t = this.createStyle(t)), this.style = t, this.dirtyStyle();
      }, e.prototype._useHoverStyle = function (t) {
        this.__hoverStyle = t;
      }, e.prototype.isStyleObject = function (t) {
        return t[yd];
      }, e.prototype._innerSaveToNormal = function (t) {
        r.prototype._innerSaveToNormal.call(this, t);
        var i = this._normalState;
        t.style && !i.style && (i.style = this._mergeStyle(this.createStyle(), this.style)), this._savePrimaryToNormal(t, i, jx);
      }, e.prototype._applyStateObj = function (t, i, n, a, o, s) {
        r.prototype._applyStateObj.call(this, t, i, n, a, o, s);
        var l = !(i && a),
          u = this.__inHover === wo,
          f;
        if (i && i.style ? o ? a ? f = i.style : (f = this._mergeStyle(this.createStyle(), n.style), this._mergeStyle(f, i.style)) : (f = this._mergeStyle(this.createStyle(), a ? this.style : n.style), this._mergeStyle(f, i.style)) : l && (f = n.style), f) if (o) {
          var c = this.style;
          if (this.style = this.createStyle(l ? {} : c), l) for (var p = ne(c), h = 0; h < p.length; h++) {
            var v = p[h];
            v in f && (f[v] = f[v], this.style[v] = c[v]);
          }
          for (var d = ne(f), h = 0; h < d.length; h++) {
            var v = d[h];
            this.style[v] = this.style[v];
          }
          this._transitionState(t, {
            style: f
          }, s, this.getAnimationStyleProps());
        } else u ? this._useHoverStyle(f) : this.useStyle(f);
        if (!u) for (var g = this.__inHover ? KO : jx, h = 0; h < g.length; h++) {
          var v = g[h];
          i && i[v] != null ? this[v] = i[v] : l && n[v] != null && (this[v] = n[v]);
        }
      }, e.prototype._mergeStates = function (t) {
        for (var i = r.prototype._mergeStates.call(this, t), n, a = 0; a < t.length; a++) {
          var o = t[a];
          o.style && (n = n || {}, this._mergeStyle(n, o.style));
        }
        return n && (i.style = n), i;
      }, e.prototype._mergeStyle = function (t, i) {
        return R(t, i), t;
      }, e.prototype.getAnimationStyleProps = function () {
        return la;
      }, e.initDefaultProps = function () {
        var t = e.prototype;
        t.type = "displayable", t.invisible = !1, t.z = 0, t.z2 = 0, t.zlevel = 0, t.culling = !1, t.cursor = "pointer", t.rectHover = !1, t.incremental = 0, t._rect = null, t.dirtyRectTolerance = 0, t.__dirty = Ct | Qn;
      }(), e;
    }(bf),
    md = new oe(0, 0, 0, 0),
    gd = new oe(0, 0, 0, 0);
  function QO(r, e, t) {
    return md.copy(r.getBoundingRect()), r.transform && md.applyTransform(r.transform), gd.width = e, gd.height = t, !md.intersect(gd);
  }
  var ni = jO;
  var Sr = Math.min,
    br = Math.max,
    _d = Math.sin,
    xd = Math.cos,
    ua = Math.PI * 2,
    Rf = Si(),
    Nf = Si(),
    kf = Si();
  function Sd(r, e, t, i, n, a) {
    n[0] = Sr(r, t), n[1] = Sr(e, i), a[0] = br(r, t), a[1] = br(e, i);
  }
  var Qx = [],
    Jx = [];
  function $x(r, e, t, i, n, a, o, s, l, u) {
    var f = Ju,
      c = ke,
      p = f(r, t, n, o, Qx);
    l[0] = 1 / 0, l[1] = 1 / 0, u[0] = -1 / 0, u[1] = -1 / 0;
    for (var h = 0; h < p; h++) {
      var v = c(r, t, n, o, Qx[h]);
      l[0] = Sr(v, l[0]), u[0] = br(v, u[0]);
    }
    p = f(e, i, a, s, Jx);
    for (var h = 0; h < p; h++) {
      var d = c(e, i, a, s, Jx[h]);
      l[1] = Sr(d, l[1]), u[1] = br(d, u[1]);
    }
    l[0] = Sr(r, l[0]), u[0] = br(r, u[0]), l[0] = Sr(o, l[0]), u[0] = br(o, u[0]), l[1] = Sr(e, l[1]), u[1] = br(e, u[1]), l[1] = Sr(s, l[1]), u[1] = br(s, u[1]);
  }
  function eS(r, e, t, i, n, a, o, s) {
    var l = $u,
      u = ut,
      f = br(Sr(l(r, t, n), 1), 0),
      c = br(Sr(l(e, i, a), 1), 0),
      p = u(r, t, n, f),
      h = u(e, i, a, c);
    o[0] = Sr(r, n, p), o[1] = Sr(e, a, h), s[0] = br(r, n, p), s[1] = br(e, a, h);
  }
  function tS(r, e, t, i, n, a, o, s, l) {
    var u = vr,
      f = dr,
      c = Math.abs(n - a);
    if (c % ua < 1e-4 && c > 1e-4) {
      s[0] = r - t, s[1] = e - i, l[0] = r + t, l[1] = e + i;
      return;
    }
    if (Rf[0] = xd(n) * t + r, Rf[1] = _d(n) * i + e, Nf[0] = xd(a) * t + r, Nf[1] = _d(a) * i + e, u(s, Rf, Nf), f(l, Rf, Nf), n = n % ua, n < 0 && (n = n + ua), a = a % ua, a < 0 && (a = a + ua), n > a && !o ? a += ua : n < a && o && (n += ua), o) {
      var p = a;
      a = n, n = p;
    }
    for (var h = 0; h < a; h += Math.PI / 2) h > n && (kf[0] = xd(h) * t + r, kf[1] = _d(h) * i + e, u(s, kf, s), f(l, kf, l));
  }
  var Ee = {
      M: 1,
      L: 2,
      C: 3,
      Q: 4,
      A: 5,
      Z: 6,
      R: 7
    },
    fa = [],
    ca = [],
    ai = [],
    cn = [],
    oi = [],
    si = [],
    bd = Math.min,
    Td = Math.max,
    pa = Math.cos,
    ha = Math.sin,
    Oi = Math.abs,
    Ad = Math.PI,
    pn = Ad * 2,
    wd = typeof Float32Array < "u",
    vl = [];
  function Cd(r) {
    var e = Math.round(r / Ad * 1e8) / 1e8;
    return e % 2 * Ad;
  }
  function JO(r, e) {
    var t = Cd(r[0]);
    t < 0 && (t += pn);
    var i = t - r[0],
      n = r[1];
    n += i, !e && n - t >= pn ? n = t + pn : e && t - n >= pn ? n = t - pn : !e && t > n ? n = t + (pn - Cd(t - n)) : e && t < n && (n = t - (pn - Cd(n - t))), r[0] = t, r[1] = n;
  }
  var $O = function () {
      function r(e) {
        this.dpr = 1, this._xi = 0, this._yi = 0, this._x0 = 0, this._y0 = 0, this._len = 0, e && (this._saveData = !1), this._saveData && (this.data = []);
      }
      return r.prototype.increaseVersion = function () {
        this._version++;
      }, r.prototype.getVersion = function () {
        return this._version;
      }, r.prototype.setScale = function (e, t, i) {
        i = i || 0, i > 0 && (this._ux = Oi(i / Uv / e) || 0, this._uy = Oi(i / Uv / t) || 0);
      }, r.prototype.setDPR = function (e) {
        this.dpr = e;
      }, r.prototype.setContext = function (e) {
        this._ctx = e;
      }, r.prototype.getContext = function () {
        return this._ctx;
      }, r.prototype.beginPath = function () {
        return this._ctx && this._ctx.beginPath(), this.reset(), this;
      }, r.prototype.reset = function () {
        this._saveData && (this._len = 0), this._pathSegLen && (this._pathSegLen = null, this._pathLen = 0), this._version++;
      }, r.prototype.moveTo = function (e, t) {
        return this._drawPendingPt(), this.addData(Ee.M, e, t), this._ctx && this._ctx.moveTo(e, t), this._x0 = e, this._y0 = t, this._xi = e, this._yi = t, this;
      }, r.prototype.lineTo = function (e, t) {
        var i = Oi(e - this._xi),
          n = Oi(t - this._yi),
          a = i > this._ux || n > this._uy;
        if (this.addData(Ee.L, e, t), this._ctx && a && this._ctx.lineTo(e, t), a) this._xi = e, this._yi = t, this._pendingPtDist = 0;else {
          var o = i * i + n * n;
          o > this._pendingPtDist && (this._pendingPtX = e, this._pendingPtY = t, this._pendingPtDist = o);
        }
        return this;
      }, r.prototype.bezierCurveTo = function (e, t, i, n, a, o) {
        return this._drawPendingPt(), this.addData(Ee.C, e, t, i, n, a, o), this._ctx && this._ctx.bezierCurveTo(e, t, i, n, a, o), this._xi = a, this._yi = o, this;
      }, r.prototype.quadraticCurveTo = function (e, t, i, n) {
        return this._drawPendingPt(), this.addData(Ee.Q, e, t, i, n), this._ctx && this._ctx.quadraticCurveTo(e, t, i, n), this._xi = i, this._yi = n, this;
      }, r.prototype.arc = function (e, t, i, n, a, o) {
        this._drawPendingPt(), vl[0] = n, vl[1] = a, JO(vl, o), n = vl[0], a = vl[1];
        var s = a - n;
        return this.addData(Ee.A, e, t, i, i, n, s, 0, o ? 0 : 1), this._ctx && this._ctx.arc(e, t, i, n, a, o), this._xi = pa(a) * i + e, this._yi = ha(a) * i + t, this;
      }, r.prototype.arcTo = function (e, t, i, n, a) {
        return this._drawPendingPt(), this._ctx && this._ctx.arcTo(e, t, i, n, a), this;
      }, r.prototype.rect = function (e, t, i, n) {
        return this._drawPendingPt(), this._ctx && this._ctx.rect(e, t, i, n), this.addData(Ee.R, e, t, i, n), this;
      }, r.prototype.closePath = function () {
        this._drawPendingPt(), this.addData(Ee.Z);
        var e = this._ctx,
          t = this._x0,
          i = this._y0;
        return e && e.closePath(), this._xi = t, this._yi = i, this;
      }, r.prototype.fill = function (e) {
        e && e.fill(), this.toStatic();
      }, r.prototype.stroke = function (e) {
        e && e.stroke(), this.toStatic();
      }, r.prototype.len = function () {
        return this._len;
      }, r.prototype.setData = function (e) {
        if (this._saveData) {
          var t = e.length;
          !(this.data && this.data.length === t) && wd && (this.data = new Float32Array(t));
          for (var i = 0; i < t; i++) this.data[i] = e[i];
          this._len = t;
        }
      }, r.prototype.appendPath = function (e) {
        if (this._saveData) {
          e instanceof Array || (e = [e]);
          for (var t = e.length, i = 0, n = this._len, a = 0; a < t; a++) i += e[a].len();
          var o = this.data;
          if (wd && (o instanceof Float32Array || !o) && (this.data = new Float32Array(n + i), n > 0 && o)) for (var s = 0; s < n; s++) this.data[s] = o[s];
          for (var a = 0; a < t; a++) for (var l = e[a].data, s = 0; s < l.length; s++) this.data[n++] = l[s];
          this._len = n;
        }
      }, r.prototype.addData = function (e, t, i, n, a, o, s, l, u) {
        if (this._saveData) {
          var f = this.data;
          this._len + arguments.length > f.length && (this._expandData(), f = this.data);
          for (var c = 0; c < arguments.length; c++) f[this._len++] = arguments[c];
        }
      }, r.prototype._drawPendingPt = function () {
        this._pendingPtDist > 0 && (this._ctx && this._ctx.lineTo(this._pendingPtX, this._pendingPtY), this._pendingPtDist = 0);
      }, r.prototype._expandData = function () {
        if (!(this.data instanceof Array)) {
          for (var e = [], t = 0; t < this._len; t++) e[t] = this.data[t];
          this.data = e;
        }
      }, r.prototype.toStatic = function () {
        if (this._saveData) {
          this._drawPendingPt();
          var e = this.data;
          e instanceof Array && (e.length = this._len, wd && this._len > 11 && (this.data = new Float32Array(e)));
        }
      }, r.prototype.getBoundingRect = function () {
        ai[0] = ai[1] = oi[0] = oi[1] = Number.MAX_VALUE, cn[0] = cn[1] = si[0] = si[1] = -Number.MAX_VALUE;
        var e = this.data,
          t = 0,
          i = 0,
          n = 0,
          a = 0,
          o;
        for (o = 0; o < this._len;) {
          var s = e[o++],
            l = o === 1;
          switch (l && (t = e[o], i = e[o + 1], n = t, a = i), s) {
            case Ee.M:
              t = n = e[o++], i = a = e[o++], oi[0] = n, oi[1] = a, si[0] = n, si[1] = a;
              break;
            case Ee.L:
              Sd(t, i, e[o], e[o + 1], oi, si), t = e[o++], i = e[o++];
              break;
            case Ee.C:
              $x(t, i, e[o++], e[o++], e[o++], e[o++], e[o], e[o + 1], oi, si), t = e[o++], i = e[o++];
              break;
            case Ee.Q:
              eS(t, i, e[o++], e[o++], e[o], e[o + 1], oi, si), t = e[o++], i = e[o++];
              break;
            case Ee.A:
              var u = e[o++],
                f = e[o++],
                c = e[o++],
                p = e[o++],
                h = e[o++],
                v = e[o++] + h;
              o += 1;
              var d = !e[o++];
              l && (n = pa(h) * c + u, a = ha(h) * p + f), tS(u, f, c, p, h, v, d, oi, si), t = pa(v) * c + u, i = ha(v) * p + f;
              break;
            case Ee.R:
              n = t = e[o++], a = i = e[o++];
              var g = e[o++],
                m = e[o++];
              Sd(n, a, n + g, a + m, oi, si);
              break;
            case Ee.Z:
              t = n, i = a;
              break;
          }
          vr(ai, ai, oi), dr(cn, cn, si);
        }
        return o === 0 && (ai[0] = ai[1] = cn[0] = cn[1] = 0), new oe(ai[0], ai[1], cn[0] - ai[0], cn[1] - ai[1]);
      }, r.prototype._calculateLength = function () {
        var e = this.data,
          t = this._len,
          i = this._ux,
          n = this._uy,
          a = 0,
          o = 0,
          s = 0,
          l = 0;
        this._pathSegLen || (this._pathSegLen = []);
        for (var u = this._pathSegLen, f = 0, c = 0, p = 0; p < t;) {
          var h = e[p++],
            v = p === 1;
          v && (a = e[p], o = e[p + 1], s = a, l = o);
          var d = -1;
          switch (h) {
            case Ee.M:
              a = s = e[p++], o = l = e[p++];
              break;
            case Ee.L:
              {
                var g = e[p++],
                  m = e[p++],
                  y = g - a,
                  _ = m - o;
                (Oi(y) > i || Oi(_) > n || p === t - 1) && (d = Math.sqrt(y * y + _ * _), a = g, o = m);
                break;
              }
            case Ee.C:
              {
                var x = e[p++],
                  S = e[p++],
                  g = e[p++],
                  m = e[p++],
                  b = e[p++],
                  w = e[p++];
                d = A_(a, o, x, S, g, m, b, w, 10), a = b, o = w;
                break;
              }
            case Ee.Q:
              {
                var x = e[p++],
                  S = e[p++],
                  g = e[p++],
                  m = e[p++];
                d = E_(a, o, x, S, g, m, 10), a = g, o = m;
                break;
              }
            case Ee.A:
              var C = e[p++],
                M = e[p++],
                A = e[p++],
                D = e[p++],
                I = e[p++],
                E = e[p++],
                O = E + I;
              p += 1, v && (s = pa(I) * A + C, l = ha(I) * D + M), d = Td(A, D) * bd(pn, Math.abs(E)), a = pa(O) * A + C, o = ha(O) * D + M;
              break;
            case Ee.R:
              {
                s = a = e[p++], l = o = e[p++];
                var N = e[p++],
                  z = e[p++];
                d = N * 2 + z * 2;
                break;
              }
            case Ee.Z:
              {
                var y = s - a,
                  _ = l - o;
                d = Math.sqrt(y * y + _ * _), a = s, o = l;
                break;
              }
          }
          d >= 0 && (u[c++] = d, f += d);
        }
        return this._pathLen = f, f;
      }, r.prototype.rebuildPath = function (e, t) {
        var i = this.data,
          n = this._ux,
          a = this._uy,
          o = this._len,
          s,
          l,
          u,
          f,
          c,
          p,
          h = t < 1,
          v,
          d,
          g = 0,
          m = 0,
          y,
          _ = 0,
          x,
          S;
        if (!(h && (this._pathSegLen || this._calculateLength(), v = this._pathSegLen, d = this._pathLen, y = t * d, !y))) e: for (var b = 0; b < o;) {
          var w = i[b++],
            C = b === 1;
          switch (C && (u = i[b], f = i[b + 1], s = u, l = f), w !== Ee.L && _ > 0 && (e.lineTo(x, S), _ = 0), w) {
            case Ee.M:
              s = u = i[b++], l = f = i[b++], e.moveTo(u, f);
              break;
            case Ee.L:
              {
                c = i[b++], p = i[b++];
                var M = Oi(c - u),
                  A = Oi(p - f);
                if (M > n || A > a) {
                  if (h) {
                    var D = v[m++];
                    if (g + D > y) {
                      var I = (y - g) / D;
                      e.lineTo(u * (1 - I) + c * I, f * (1 - I) + p * I);
                      break e;
                    }
                    g += D;
                  }
                  e.lineTo(c, p), u = c, f = p, _ = 0;
                } else {
                  var E = M * M + A * A;
                  E > _ && (x = c, S = p, _ = E);
                }
                break;
              }
            case Ee.C:
              {
                var O = i[b++],
                  N = i[b++],
                  z = i[b++],
                  X = i[b++],
                  B = i[b++],
                  K = i[b++];
                if (h) {
                  var D = v[m++];
                  if (g + D > y) {
                    var I = (y - g) / D;
                    ho(u, O, z, B, I, fa), ho(f, N, X, K, I, ca), e.bezierCurveTo(fa[1], ca[1], fa[2], ca[2], fa[3], ca[3]);
                    break e;
                  }
                  g += D;
                }
                e.bezierCurveTo(O, N, z, X, B, K), u = B, f = K;
                break;
              }
            case Ee.Q:
              {
                var O = i[b++],
                  N = i[b++],
                  z = i[b++],
                  X = i[b++];
                if (h) {
                  var D = v[m++];
                  if (g + D > y) {
                    var I = (y - g) / D;
                    vo(u, O, z, I, fa), vo(f, N, X, I, ca), e.quadraticCurveTo(fa[1], ca[1], fa[2], ca[2]);
                    break e;
                  }
                  g += D;
                }
                e.quadraticCurveTo(O, N, z, X), u = z, f = X;
                break;
              }
            case Ee.A:
              var j = i[b++],
                Q = i[b++],
                $ = i[b++],
                re = i[b++],
                J = i[b++],
                de = i[b++],
                _e = i[b++],
                yt = !i[b++],
                Tt = $ > re ? $ : re,
                Me = Oi($ - re) > .001,
                Fe = J + de,
                pe = !1;
              if (h) {
                var D = v[m++];
                g + D > y && (Fe = J + de * (y - g) / D, pe = !0), g += D;
              }
              if (Me && e.ellipse ? e.ellipse(j, Q, $, re, _e, J, Fe, yt) : e.arc(j, Q, Tt, J, Fe, yt), pe) break e;
              C && (s = pa(J) * $ + j, l = ha(J) * re + Q), u = pa(Fe) * $ + j, f = ha(Fe) * re + Q;
              break;
            case Ee.R:
              s = u = i[b], l = f = i[b + 1], c = i[b++], p = i[b++];
              var xe = i[b++],
                Pr = i[b++];
              if (h) {
                var D = v[m++];
                if (g + D > y) {
                  var lt = y - g;
                  e.moveTo(c, p), e.lineTo(c + bd(lt, xe), p), lt -= xe, lt > 0 && e.lineTo(c + xe, p + bd(lt, Pr)), lt -= Pr, lt > 0 && e.lineTo(c + Td(xe - lt, 0), p + Pr), lt -= xe, lt > 0 && e.lineTo(c, p + Td(Pr - lt, 0));
                  break e;
                }
                g += D;
              }
              e.rect(c, p, xe, Pr);
              break;
            case Ee.Z:
              if (h) {
                var D = v[m++];
                if (g + D > y) {
                  var I = (y - g) / D;
                  e.lineTo(u * (1 - I) + s * I, f * (1 - I) + l * I);
                  break e;
                }
                g += D;
              }
              e.closePath(), u = s, f = l;
          }
        }
      }, r.prototype.clone = function () {
        var e = new r(),
          t = this.data;
        return e.data = t.slice ? t.slice() : Array.prototype.slice.call(t), e._len = this._len, e;
      }, r.prototype.canSave = function () {
        return !!this._saveData;
      }, r.CMD = Ee, r.initDefaultProps = function () {
        var e = r.prototype;
        e._saveData = !0, e._ux = 0, e._uy = 0, e._pendingPtDist = 0, e._version = 0;
      }(), r;
    }(),
    Ot = $O;
  function va(r, e, t, i, n, a, o) {
    if (n === 0) return !1;
    var s = n,
      l = 0,
      u = r;
    if (o > e + s && o > i + s || o < e - s && o < i - s || a > r + s && a > t + s || a < r - s && a < t - s) return !1;
    if (r !== t) l = (e - i) / (r - t), u = (r * i - t * e) / (r - t);else return Math.abs(a - r) <= s / 2;
    var f = l * a - o + u,
      c = f * f / (l * l + 1);
    return c <= s / 2 * s / 2;
  }
  function rS(r, e, t, i, n, a, o, s, l, u, f) {
    if (l === 0) return !1;
    var c = l;
    if (f > e + c && f > i + c && f > a + c && f > s + c || f < e - c && f < i - c && f < a - c && f < s - c || u > r + c && u > t + c && u > n + c && u > o + c || u < r - c && u < t - c && u < n - c && u < o - c) return !1;
    var p = C_(r, e, t, i, n, a, o, s, u, f, null);
    return p <= c / 2;
  }
  function iS(r, e, t, i, n, a, o, s, l) {
    if (o === 0) return !1;
    var u = o;
    if (l > e + u && l > i + u && l > a + u || l < e - u && l < i - u && l < a - u || s > r + u && s > t + u && s > n + u || s < r - u && s < t - u && s < n - u) return !1;
    var f = D_(r, e, t, i, n, a, s, l, null);
    return f <= u / 2;
  }
  var nS = Math.PI * 2;
  function dl(r) {
    return r %= nS, r < 0 && (r += nS), r;
  }
  var ml = Math.PI * 2;
  function aS(r, e, t, i, n, a, o, s, l) {
    if (o === 0) return !1;
    var u = o;
    s -= r, l -= e;
    var f = Math.sqrt(s * s + l * l);
    if (f - u > t || f + u < t) return !1;
    if (Math.abs(i - n) % ml < 1e-4) return !0;
    if (a) {
      var c = i;
      i = dl(n), n = dl(c);
    } else i = dl(i), n = dl(n);
    i > n && (n += ml);
    var p = Math.atan2(l, s);
    return p < 0 && (p += ml), p >= i && p <= n || p + ml >= i && p + ml <= n;
  }
  function Tr(r, e, t, i, n, a) {
    if (a > e && a > i || a < e && a < i || i === e) return 0;
    var o = (a - e) / (i - e),
      s = i < e ? 1 : -1;
    (o === 1 || o === 0) && (s = i < e ? .5 : -.5);
    var l = o * (t - r) + r;
    return l === n ? 1 / 0 : l > n ? s : 0;
  }
  var hn = Ot.CMD,
    da = Math.PI * 2,
    nL = 1e-4;
  function aL(r, e) {
    return Math.abs(r - e) < nL;
  }
  var Lt = [-1, -1, -1],
    wr = [-1, -1];
  function oL() {
    var r = wr[0];
    wr[0] = wr[1], wr[1] = r;
  }
  function sL(r, e, t, i, n, a, o, s, l, u) {
    if (u > e && u > i && u > a && u > s || u < e && u < i && u < a && u < s) return 0;
    var f = Jn(e, i, a, s, u, Lt);
    if (f === 0) return 0;
    for (var c = 0, p = -1, h = void 0, v = void 0, d = 0; d < f; d++) {
      var g = Lt[d],
        m = g === 0 || g === 1 ? .5 : 1,
        y = ke(r, t, n, o, g);
      y < l || (p < 0 && (p = Ju(e, i, a, s, wr), wr[1] < wr[0] && p > 1 && oL(), h = ke(e, i, a, s, wr[0]), p > 1 && (v = ke(e, i, a, s, wr[1]))), p === 2 ? g < wr[0] ? c += h < e ? m : -m : g < wr[1] ? c += v < h ? m : -m : c += s < v ? m : -m : g < wr[0] ? c += h < e ? m : -m : c += s < h ? m : -m);
    }
    return c;
  }
  function lL(r, e, t, i, n, a, o, s) {
    if (s > e && s > i && s > a || s < e && s < i && s < a) return 0;
    var l = M_(e, i, a, s, Lt);
    if (l === 0) return 0;
    var u = $u(e, i, a);
    if (u >= 0 && u <= 1) {
      for (var f = 0, c = ut(e, i, a, u), p = 0; p < l; p++) {
        var h = Lt[p] === 0 || Lt[p] === 1 ? .5 : 1,
          v = ut(r, t, n, Lt[p]);
        v < o || (Lt[p] < u ? f += c < e ? h : -h : f += a < c ? h : -h);
      }
      return f;
    } else {
      var h = Lt[0] === 0 || Lt[0] === 1 ? .5 : 1,
        v = ut(r, t, n, Lt[0]);
      return v < o ? 0 : a < e ? h : -h;
    }
  }
  function uL(r, e, t, i, n, a, o, s) {
    if (s -= e, s > t || s < -t) return 0;
    var l = Math.sqrt(t * t - s * s);
    Lt[0] = -l, Lt[1] = l;
    var u = Math.abs(i - n);
    if (u < 1e-4) return 0;
    if (u >= da - 1e-4) {
      i = 0, n = da;
      var f = a ? 1 : -1;
      return o >= Lt[0] + r && o <= Lt[1] + r ? f : 0;
    }
    if (i > n) {
      var c = i;
      i = n, n = c;
    }
    i < 0 && (i += da, n += da);
    for (var p = 0, h = 0; h < 2; h++) {
      var v = Lt[h];
      if (v + r > o) {
        var d = Math.atan2(s, v),
          f = a ? 1 : -1;
        d < 0 && (d = da + d), (d >= i && d <= n || d + da >= i && d + da <= n) && (d > Math.PI / 2 && d < Math.PI * 1.5 && (f = -f), p += f);
      }
    }
    return p;
  }
  function oS(r, e, t, i, n) {
    for (var a = r.data, o = r.len(), s = 0, l = 0, u = 0, f = 0, c = 0, p, h, v = 0; v < o;) {
      var d = a[v++],
        g = v === 1;
      switch (d === hn.M && v > 1 && (t || (s += Tr(l, u, f, c, i, n))), g && (l = a[v], u = a[v + 1], f = l, c = u), d) {
        case hn.M:
          f = a[v++], c = a[v++], l = f, u = c;
          break;
        case hn.L:
          if (t) {
            if (va(l, u, a[v], a[v + 1], e, i, n)) return !0;
          } else s += Tr(l, u, a[v], a[v + 1], i, n) || 0;
          l = a[v++], u = a[v++];
          break;
        case hn.C:
          if (t) {
            if (rS(l, u, a[v++], a[v++], a[v++], a[v++], a[v], a[v + 1], e, i, n)) return !0;
          } else s += sL(l, u, a[v++], a[v++], a[v++], a[v++], a[v], a[v + 1], i, n) || 0;
          l = a[v++], u = a[v++];
          break;
        case hn.Q:
          if (t) {
            if (iS(l, u, a[v++], a[v++], a[v], a[v + 1], e, i, n)) return !0;
          } else s += lL(l, u, a[v++], a[v++], a[v], a[v + 1], i, n) || 0;
          l = a[v++], u = a[v++];
          break;
        case hn.A:
          var m = a[v++],
            y = a[v++],
            _ = a[v++],
            x = a[v++],
            S = a[v++],
            b = a[v++];
          v += 1;
          var w = !!(1 - a[v++]);
          p = Math.cos(S) * _ + m, h = Math.sin(S) * x + y, g ? (f = p, c = h) : s += Tr(l, u, p, h, i, n);
          var C = (i - m) * x / _ + m;
          if (t) {
            if (aS(m, y, x, S, S + b, w, e, C, n)) return !0;
          } else s += uL(m, y, x, S, S + b, w, C, n);
          l = Math.cos(S + b) * _ + m, u = Math.sin(S + b) * x + y;
          break;
        case hn.R:
          f = l = a[v++], c = u = a[v++];
          var M = a[v++],
            A = a[v++];
          if (p = f + M, h = c + A, t) {
            if (va(f, c, p, c, e, i, n) || va(p, c, p, h, e, i, n) || va(p, h, f, h, e, i, n) || va(f, h, f, c, e, i, n)) return !0;
          } else s += Tr(p, c, p, h, i, n), s += Tr(f, h, f, c, i, n);
          break;
        case hn.Z:
          if (t) {
            if (va(l, u, f, c, e, i, n)) return !0;
          } else s += Tr(l, u, f, c, i, n);
          l = f, u = c;
          break;
      }
    }
    return !t && !aL(u, c) && (s += Tr(l, u, f, c, i, n) || 0), s !== 0;
  }
  function sS(r, e, t) {
    return oS(r, 0, !1, e, t);
  }
  function lS(r, e, t, i) {
    return oS(r, e, !0, t, i);
  }
  var Ro = ie({
      fill: "#000",
      stroke: null,
      strokePercent: 1,
      fillOpacity: 1,
      strokeOpacity: 1,
      lineDashOffset: 0,
      lineWidth: 1,
      lineCap: "butt",
      miterLimit: 10,
      strokeNoScale: !1,
      strokeFirst: !1
    }, ii),
    cL = {
      style: ie({
        fill: !0,
        stroke: !0,
        strokePercent: !0,
        fillOpacity: !0,
        strokeOpacity: !0,
        lineDashOffset: !0,
        lineWidth: !0,
        miterLimit: !0
      }, la.style)
    },
    Md = So.concat(["invisible", "culling", "z", "z2", "zlevel", "parent"]),
    pL = function (r) {
      L(e, r);
      function e(t) {
        return r.call(this, t) || this;
      }
      return e.prototype.update = function () {
        var t = this;
        r.prototype.update.call(this);
        var i = this.style;
        if (i.decal) {
          var n = this._decalEl = this._decalEl || new e();
          n.buildPath === e.prototype.buildPath && (n.buildPath = function (l) {
            t.buildPath(l, t.shape);
          }), n.silent = !0;
          var a = n.style;
          for (var o in i) a[o] !== i[o] && (a[o] = i[o]);
          a.fill = i.fill ? i.decal : null, a.decal = null, a.shadowColor = null, i.strokeFirst && (a.stroke = null);
          for (var s = 0; s < Md.length; ++s) n[Md[s]] = this[Md[s]];
          n.__dirty |= Ct;
        } else this._decalEl && (this._decalEl = null);
      }, e.prototype.getDecalElement = function () {
        return this._decalEl;
      }, e.prototype._init = function (t) {
        var i = ne(t);
        this.shape = this.getDefaultShape();
        var n = this.getDefaultStyle();
        n && this.useStyle(n);
        for (var a = 0; a < i.length; a++) {
          var o = i[a],
            s = t[o];
          o === "style" ? this.style ? R(this.style, s) : this.useStyle(s) : o === "shape" ? R(this.shape, s) : r.prototype.attrKV.call(this, o, s);
        }
        this.style || this.useStyle({});
      }, e.prototype.getDefaultStyle = function () {
        return null;
      }, e.prototype.getDefaultShape = function () {
        return {};
      }, e.prototype.canBeInsideText = function () {
        return this.hasFill();
      }, e.prototype.getInsideTextFill = function () {
        var t = this.style.fill;
        if (t !== "none") {
          if (U(t)) {
            var i = $n(t, 0);
            return i > .5 ? tl : i > .2 ? $_ : rl;
          } else if (t) return rl;
        }
        return tl;
      }, e.prototype.getInsideTextStroke = function (t) {
        var i = this.style.fill;
        if (U(i)) {
          var n = this.__zr,
            a = !!(n && n.isDarkMode()),
            o = $n(t, 0) < el;
          if (a === o) return i;
        }
      }, e.prototype.buildPath = function (t, i, n) {}, e.prototype.pathUpdated = function () {
        this.__dirty &= ~Ji;
      }, e.prototype.getUpdatedPathProxy = function (t) {
        return !this.path && this.createPathProxy(), this.path.beginPath(), this.buildPath(this.path, this.shape, t), this.path;
      }, e.prototype.createPathProxy = function () {
        this.path = new Ot(!1);
      }, e.prototype.hasStroke = function () {
        var t = this.style,
          i = t.stroke;
        return !(i == null || i === "none" || !(t.lineWidth > 0));
      }, e.prototype.hasFill = function () {
        var t = this.style,
          i = t.fill;
        return i != null && i !== "none";
      }, e.prototype.getBoundingRect = function () {
        var t = this._rect,
          i = this.style,
          n = !t;
        if (n) {
          var a = !1;
          this.path || (a = !0, this.createPathProxy());
          var o = this.path;
          (a || this.__dirty & Ji) && (o.beginPath(), this.buildPath(o, this.shape, !1), this.pathUpdated()), t = o.getBoundingRect();
        }
        if (this._rect = t, this.hasStroke() && this.path && this.path.len() > 0) {
          var s = this._rectStroke || (this._rectStroke = t.clone());
          if (this.__dirty || n) {
            s.copy(t);
            var l = i.strokeNoScale ? this.getLineScale() : 1,
              u = i.lineWidth;
            if (!this.hasFill()) {
              var f = this.strokeContainThreshold;
              u = Math.max(u, f ?? 4);
            }
            l > 1e-10 && (s.width += u / l, s.height += u / l, s.x -= u / l / 2, s.y -= u / l / 2);
          }
          return s;
        }
        return t;
      }, e.prototype.contain = function (t, i) {
        var n = this.transformCoordToLocal(t, i),
          a = this.getBoundingRect(),
          o = this.style;
        if (t = n[0], i = n[1], a.contain(t, i)) {
          var s = this.path;
          if (this.hasStroke()) {
            var l = o.lineWidth,
              u = o.strokeNoScale ? this.getLineScale() : 1;
            if (u > 1e-10 && (this.hasFill() || (l = Math.max(l, this.strokeContainThreshold)), lS(s, l / u, t, i))) return !0;
          }
          if (this.hasFill()) return sS(s, t, i);
        }
        return !1;
      }, e.prototype.dirtyShape = function () {
        this.__dirty |= Ji, this._rect && (this._rect = null), this._decalEl && this._decalEl.dirtyShape(), this.markRedraw();
      }, e.prototype.dirty = function () {
        this.dirtyStyle(), this.dirtyShape();
      }, e.prototype.animateShape = function (t) {
        return this.animate("shape", t);
      }, e.prototype.updateDuringAnimation = function (t) {
        t === "style" ? this.dirtyStyle() : t === "shape" ? this.dirtyShape() : this.markRedraw();
      }, e.prototype.attrKV = function (t, i) {
        t === "shape" ? this.setShape(i) : r.prototype.attrKV.call(this, t, i);
      }, e.prototype.setShape = function (t, i) {
        var n = this.shape;
        return n || (n = this.shape = {}), typeof t == "string" ? n[t] = i : R(n, t), this.dirtyShape(), this;
      }, e.prototype.shapeChanged = function () {
        return !!(this.__dirty & Ji);
      }, e.prototype.createStyle = function (t) {
        return xi(Ro, t);
      }, e.prototype._innerSaveToNormal = function (t) {
        r.prototype._innerSaveToNormal.call(this, t);
        var i = this._normalState;
        t.shape && !i.shape && (i.shape = R({}, this.shape));
      }, e.prototype._applyStateObj = function (t, i, n, a, o, s) {
        if (r.prototype._applyStateObj.call(this, t, i, n, a, o, s), this.__inHover !== wo) {
          var l = !(i && a),
            u;
          if (i && i.shape ? o ? a ? u = i.shape : (u = R({}, n.shape), R(u, i.shape)) : (u = R({}, a ? this.shape : n.shape), R(u, i.shape)) : l && (u = n.shape), u) if (o) {
            this.shape = R({}, this.shape);
            for (var f = {}, c = ne(u), p = 0; p < c.length; p++) {
              var h = c[p];
              typeof u[h] == "object" ? this.shape[h] = u[h] : f[h] = u[h];
            }
            this._transitionState(t, {
              shape: f
            }, s);
          } else this.shape = u, this.dirtyShape();
        }
      }, e.prototype._mergeStates = function (t) {
        for (var i = r.prototype._mergeStates.call(this, t), n, a = 0; a < t.length; a++) {
          var o = t[a];
          o.shape && (n = n || {}, this._mergeStyle(n, o.shape));
        }
        return n && (i.shape = n), i;
      }, e.prototype.getAnimationStyleProps = function () {
        return cL;
      }, e.prototype.isZeroArea = function () {
        return !1;
      }, e.extend = function (t) {
        var i = function (a) {
          L(o, a);
          function o(s) {
            var l = a.call(this, s) || this;
            return t.init && t.init.call(l, s), l;
          }
          return o.prototype.getDefaultStyle = function () {
            return Z(t.style);
          }, o.prototype.getDefaultShape = function () {
            return Z(t.shape);
          }, o;
        }(e);
        for (var n in t) typeof t[n] == "function" && (i.prototype[n] = t[n]);
        return i;
      }, e.initDefaultProps = function () {
        var t = e.prototype;
        t.type = "path", t.strokeContainThreshold = 5, t.segmentIgnoreThreshold = 0, t.subPixelOptimize = !1, t.autoBatch = !1, t.__dirty = Ct | Qn | Ji;
      }(), e;
    }(ni),
    le = pL;
  var hL = ie({
      strokeFirst: !0,
      font: Ut,
      x: 0,
      y: 0,
      textAlign: "left",
      textBaseline: "top",
      miterLimit: 2
    }, Ro),
    uS = function (r) {
      L(e, r);
      function e() {
        return r !== null && r.apply(this, arguments) || this;
      }
      return e.prototype.hasStroke = function () {
        return dd(this.style);
      }, e.prototype.hasFill = function () {
        var t = this.style,
          i = t.fill;
        return i != null && i !== "none";
      }, e.prototype.createStyle = function (t) {
        return xi(hL, t);
      }, e.prototype.setBoundingRect = function (t) {
        this._rect = t;
      }, e.prototype.getBoundingRect = function () {
        return this._rect || (this._rect = Kx(this.style)), this._rect;
      }, e.initDefaultProps = function () {
        var t = e.prototype;
        t.dirtyRectTolerance = 10;
      }(), e;
    }(ni);
  uS.prototype.type = "tspan";
  var ma = uS;
  var vL = ie({
      x: 0,
      y: 0
    }, ii),
    dL = {
      style: ie({
        x: !0,
        y: !0,
        width: !0,
        height: !0,
        sx: !0,
        sy: !0,
        sWidth: !0,
        sHeight: !0
      }, la.style)
    };
  function mL(r) {
    return !!(r && typeof r != "string" && r.width && r.height);
  }
  var fS = function (r) {
    L(e, r);
    function e() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return e.prototype.createStyle = function (t) {
      return xi(vL, t);
    }, e.prototype._getSize = function (t) {
      var i = this.style,
        n = i[t];
      if (n != null) return n;
      var a = mL(i.image) ? i.image : this.__image;
      if (!a) return 0;
      var o = t === "width" ? "height" : "width",
        s = i[o];
      return s == null ? a[t] : a[t] / a[o] * s;
    }, e.prototype.getWidth = function () {
      return this._getSize("width");
    }, e.prototype.getHeight = function () {
      return this._getSize("height");
    }, e.prototype.getAnimationStyleProps = function () {
      return dL;
    }, e.prototype.getBoundingRect = function () {
      var t = this.style;
      return this._rect || (this._rect = new oe(t.x || 0, t.y || 0, this.getWidth(), this.getHeight())), this._rect;
    }, e;
  }(ni);
  fS.prototype.type = "image";
  var We = fS;
  function cS(r, e) {
    var t = e.x,
      i = e.y,
      n = e.width,
      a = e.height,
      o = e.r,
      s,
      l,
      u,
      f;
    n < 0 && (t = t + n, n = -n), a < 0 && (i = i + a, a = -a), typeof o == "number" ? s = l = u = f = o : o instanceof Array ? o.length === 1 ? s = l = u = f = o[0] : o.length === 2 ? (s = u = o[0], l = f = o[1]) : o.length === 3 ? (s = o[0], l = f = o[1], u = o[2]) : (s = o[0], l = o[1], u = o[2], f = o[3]) : s = l = u = f = 0;
    var c;
    s + l > n && (c = s + l, s *= n / c, l *= n / c), u + f > n && (c = u + f, u *= n / c, f *= n / c), l + u > a && (c = l + u, l *= a / c, u *= a / c), s + f > a && (c = s + f, s *= a / c, f *= a / c), r.moveTo(t + s, i), r.lineTo(t + n - l, i), l !== 0 && r.arc(t + n - l, i + l, l, -Math.PI / 2, 0), r.lineTo(t + n, i + a - u), u !== 0 && r.arc(t + n - u, i + a - u, u, 0, Math.PI / 2), r.lineTo(t + f, i + a), f !== 0 && r.arc(t + f, i + a - f, f, Math.PI / 2, Math.PI), r.lineTo(t, i + s), s !== 0 && r.arc(t + s, i + s, s, Math.PI, Math.PI * 1.5), r.closePath();
  }
  var No = Math.round;
  function zf(r, e, t) {
    if (e) {
      var i = e.x1,
        n = e.x2,
        a = e.y1,
        o = e.y2;
      r.x1 = i, r.x2 = n, r.y1 = a, r.y2 = o;
      var s = t && t.lineWidth;
      return s && (No(i * 2) === No(n * 2) && (r.x1 = r.x2 = vn(i, s, !0)), No(a * 2) === No(o * 2) && (r.y1 = r.y2 = vn(a, s, !0))), r;
    }
  }
  function Uf(r, e, t) {
    if (e) {
      var i = e.x,
        n = e.y,
        a = e.width,
        o = e.height;
      r.x = i, r.y = n, r.width = a, r.height = o;
      var s = t && t.lineWidth;
      return s && (r.x = vn(i, s, !0), r.y = vn(n, s, !0), r.width = Math.max(vn(i + a, s, !1) - r.x, a === 0 ? 0 : 1), r.height = Math.max(vn(n + o, s, !1) - r.y, o === 0 ? 0 : 1)), r;
    }
  }
  function vn(r, e, t) {
    if (!e) return r;
    var i = No(r * 2);
    return (i + No(e)) % 2 === 0 ? i / 2 : (i + (t ? 1 : -1)) / 2;
  }
  var _L = function () {
    function r() {
      this.x = 0, this.y = 0, this.width = 0, this.height = 0;
    }
    return r;
  }();
  var xL = {},
    pS = function (r) {
      L(e, r);
      function e(t) {
        return r.call(this, t) || this;
      }
      return e.prototype.getDefaultShape = function () {
        return new _L();
      }, e.prototype.buildPath = function (t, i) {
        var n, a, o, s;
        if (this.subPixelOptimize) {
          var l = Uf(xL, i, this.style);
          n = l.x, a = l.y, o = l.width, s = l.height, l.r = i.r, i = l;
        } else n = i.x, a = i.y, o = i.width, s = i.height;
        i.r ? cS(t, i) : t.rect(n, a, o, s);
      }, e.prototype.isZeroArea = function () {
        return !this.shape.width || !this.shape.height;
      }, e;
    }(le);
  pS.prototype.type = "rect";
  var fe = pS;
  var hS = {
      fill: "#000"
    },
    vS = 2,
    li = {},
    SL = {
      style: ie({
        fill: !0,
        stroke: !0,
        fillOpacity: !0,
        strokeOpacity: !0,
        lineWidth: !0,
        fontSize: !0,
        lineHeight: !0,
        width: !0,
        height: !0,
        textShadowColor: !0,
        textShadowBlur: !0,
        textShadowOffsetX: !0,
        textShadowOffsetY: !0,
        backgroundColor: !0,
        padding: !0,
        borderColor: !0,
        borderWidth: !0,
        borderRadius: !0
      }, la.style)
    },
    bS = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this) || this;
        return i.type = "text", i._children = [], i._defaultStyle = hS, i.attr(t), i;
      }
      return e.prototype.childrenRef = function () {
        return this._children;
      }, e.prototype.update = function () {
        r.prototype.update.call(this), this.styleChanged() && this._updateSubTexts();
        for (var t = 0; t < this._children.length; t++) {
          var i = this._children[t];
          i.zlevel = this.zlevel, i.z = this.z, i.z2 = this.z2, i.culling = this.culling, i.cursor = this.cursor, i.invisible = this.invisible;
        }
      }, e.prototype.updateTransform = function () {
        var t = this.innerTransformable;
        t ? (t.updateTransform(), t.transform && (this.transform = t.transform)) : r.prototype.updateTransform.call(this);
      }, e.prototype.getLocalTransform = function (t) {
        var i = this.innerTransformable;
        return i ? i.getLocalTransform(t) : r.prototype.getLocalTransform.call(this, t);
      }, e.prototype.getComputedTransform = function () {
        return this.__hostTarget && (this.__hostTarget.getComputedTransform(), this.__hostTarget.updateInnerText(!0)), r.prototype.getComputedTransform.call(this);
      }, e.prototype._updateSubTexts = function () {
        this._childCursor = 0, wL(this.style), this.style.rich ? this._updateRichTexts() : this._updatePlainTexts(), this._children.length = this._childCursor, this.styleUpdated();
      }, e.prototype.addSelfToZr = function (t) {
        r.prototype.addSelfToZr.call(this, t);
        for (var i = 0; i < this._children.length; i++) this._children[i].__zr = t;
      }, e.prototype.removeSelfFromZr = function (t) {
        r.prototype.removeSelfFromZr.call(this, t);
        for (var i = 0; i < this._children.length; i++) this._children[i].__zr = null;
      }, e.prototype.getBoundingRect = function () {
        if (this.styleChanged() && this._updateSubTexts(), !this._rect) {
          for (var t = new oe(0, 0, 0, 0), i = this._children, n = [], a = null, o = 0; o < i.length; o++) {
            var s = i[o],
              l = s.getBoundingRect(),
              u = s.getLocalTransform(n);
            u ? (t.copy(l), t.applyTransform(u), a = a || t.clone(), a.union(t)) : (a = a || l.clone(), a.union(l));
          }
          this._rect = a || t;
        }
        return this._rect;
      }, e.prototype.setDefaultTextStyle = function (t) {
        this._defaultStyle = t || hS;
      }, e.prototype.setTextContent = function (t) {}, e.prototype._mergeStyle = function (t, i) {
        if (!i) return t;
        var n = i.rich,
          a = t.rich || n && {};
        return R(t, i), n && a ? (this._mergeRich(a, n), t.rich = a) : a && (t.rich = a), t;
      }, e.prototype._mergeRich = function (t, i) {
        for (var n = ne(i), a = 0; a < n.length; a++) {
          var o = n[a];
          t[o] = t[o] || {}, R(t[o], i[o]);
        }
      }, e.prototype.getAnimationStyleProps = function () {
        return SL;
      }, e.prototype._getOrCreateChild = function (t) {
        var i = this._children[this._childCursor];
        return (!i || !(i instanceof t)) && (i = new t()), this._children[this._childCursor++] = i, i.__zr = this.__zr, i.parent = this, i;
      }, e.prototype._updatePlainTexts = function () {
        var t = this.style,
          i = t.font || Ut,
          n = t.padding,
          a = this._defaultStyle,
          o = t.x || 0,
          s = t.y || 0,
          l = t.align || a.align || "left",
          u = t.verticalAlign || a.verticalAlign || "top";
        hd(li, a.overflowRect, o, s, l, u), o = li.baseX, s = li.baseY;
        var f = SS(t),
          c = Xx(f, t, li.outerWidth, li.outerHeight),
          p = Dd(t),
          h = !!t.backgroundColor,
          v = c.outerHeight,
          d = c.outerWidth,
          g = c.lines,
          m = c.lineHeight;
        this.isTruncated = !!c.isTruncated;
        var y = o,
          _ = Ci(s, c.contentHeight, u);
        if (p || n) {
          var x = on(o, d, l),
            S = Ci(s, v, u);
          p && this._renderBackground(t, t, x, S, d, v);
        }
        _ += m / 2, n && (y = xS(o, l, n), u === "top" ? _ += n[0] : u === "bottom" && (_ -= n[2]));
        for (var b = 0, w = !1, C = !1, M = _S("fill" in t ? t.fill : (C = !0, a.fill)), A = yS("stroke" in t ? t.stroke : !h && (!a.autoStroke || C) ? (b = vS, w = !0, a.stroke) : null), D = t.textShadowBlur > 0, I = 0; I < g.length; I++) {
          var E = this._getOrCreateChild(ma),
            O = E.createStyle();
          E.useStyle(O), O.text = g[I], O.x = y, O.y = _, l && (O.textAlign = l), O.textBaseline = "middle", O.opacity = t.opacity, O.strokeFirst = !0, D && (O.shadowBlur = t.textShadowBlur || 0, O.shadowColor = t.textShadowColor || "transparent", O.shadowOffsetX = t.textShadowOffsetX || 0, O.shadowOffsetY = t.textShadowOffsetY || 0), O.stroke = A, O.fill = M, A && (O.lineWidth = t.lineWidth || b, O.lineDash = t.lineDash, O.lineDashOffset = t.lineDashOffset || 0), O.font = i, mS(O, t), _ += m, E.setBoundingRect(Pf(O, c.contentWidth, c.calculatedLineHeight, w ? 0 : null));
        }
      }, e.prototype._updateRichTexts = function () {
        var t = this.style,
          i = this._defaultStyle,
          n = t.align || i.align,
          a = t.verticalAlign || i.verticalAlign,
          o = t.x || 0,
          s = t.y || 0;
        hd(li, i.overflowRect, o, s, n, a), o = li.baseX, s = li.baseY;
        var l = SS(t),
          u = Zx(l, t, li.outerWidth, li.outerHeight, n),
          f = u.width,
          c = u.outerWidth,
          p = u.outerHeight,
          h = t.padding;
        this.isTruncated = !!u.isTruncated;
        var v = on(o, c, n),
          d = Ci(s, p, a),
          g = v,
          m = d;
        h && (g += h[3], m += h[0]);
        var y = g + f;
        Dd(t) && this._renderBackground(t, t, v, d, c, p);
        for (var _ = !!t.backgroundColor, x = 0; x < u.lines.length; x++) {
          for (var S = u.lines[x], b = S.tokens, w = b.length, C = S.lineHeight, M = S.width, A = 0, D = g, I = y, E = w - 1, O = void 0; A < w && (O = b[A], !O.align || O.align === "left");) this._placeToken(O, t, C, m, D, "left", _), M -= O.width, D += O.width, A++;
          for (; E >= 0 && (O = b[E], O.align === "right");) this._placeToken(O, t, C, m, I, "right", _), M -= O.width, I -= O.width, E--;
          for (D += (f - (D - g) - (y - I) - M) / 2; A <= E;) O = b[A], this._placeToken(O, t, C, m, D + O.width / 2, "center", _), D += O.width, A++;
          m += C;
        }
      }, e.prototype._placeToken = function (t, i, n, a, o, s, l) {
        var u = i.rich[t.styleName] || {};
        u.text = t.text;
        var f = t.verticalAlign,
          c = a + n / 2;
        f === "top" ? c = a + t.height / 2 : f === "bottom" && (c = a + n - t.height / 2);
        var p = !t.isLineHolder && Dd(u);
        p && this._renderBackground(u, i, s === "right" ? o - t.width : s === "center" ? o - t.width / 2 : o, c - t.height / 2, t.width, t.height);
        var h = !!u.backgroundColor,
          v = t.textPadding;
        v && (o = xS(o, s, v), c -= t.height / 2 - v[0] - t.innerHeight / 2);
        var d = this._getOrCreateChild(ma),
          g = d.createStyle();
        d.useStyle(g);
        var m = this._defaultStyle,
          y = !1,
          _ = 0,
          x = !1,
          S = _S("fill" in u ? u.fill : "fill" in i ? i.fill : (y = !0, m.fill)),
          b = yS("stroke" in u ? u.stroke : "stroke" in i ? i.stroke : !h && !l && (!m.autoStroke || y) ? (_ = vS, x = !0, m.stroke) : null),
          w = u.textShadowBlur > 0 || i.textShadowBlur > 0;
        g.text = t.text, g.x = o, g.y = c, w && (g.shadowBlur = u.textShadowBlur || i.textShadowBlur || 0, g.shadowColor = u.textShadowColor || i.textShadowColor || "transparent", g.shadowOffsetX = u.textShadowOffsetX || i.textShadowOffsetX || 0, g.shadowOffsetY = u.textShadowOffsetY || i.textShadowOffsetY || 0), g.textAlign = s, g.textBaseline = "middle", g.font = t.font || Ut, g.opacity = hr(u.opacity, i.opacity, 1), mS(g, u), b && (g.lineWidth = hr(u.lineWidth, i.lineWidth, _), g.lineDash = G(u.lineDash, i.lineDash), g.lineDashOffset = i.lineDashOffset || 0, g.stroke = b), S && (g.fill = S), d.setBoundingRect(Pf(g, t.contentWidth, t.contentHeight, x ? 0 : null));
      }, e.prototype._renderBackground = function (t, i, n, a, o, s) {
        var l = t.backgroundColor,
          u = t.borderWidth,
          f = t.borderColor,
          c = l && l.image,
          p = l && !c,
          h = t.borderRadius,
          v = this,
          d,
          g;
        if (p || t.lineHeight || u && f) {
          d = this._getOrCreateChild(fe), d.useStyle(d.createStyle()), d.style.fill = null;
          var m = d.shape;
          m.x = n, m.y = a, m.width = o, m.height = s, m.r = h, d.dirtyShape();
        }
        if (p) {
          var y = d.style;
          y.fill = l || null, y.fillOpacity = G(t.fillOpacity, 1);
        } else if (c) {
          g = this._getOrCreateChild(We), g.onload = function () {
            v.dirtyStyle();
          };
          var _ = g.style;
          _.image = l.image, _.x = n, _.y = a, _.width = o, _.height = s;
        }
        if (u && f) {
          var y = d.style;
          y.lineWidth = u, y.stroke = f, y.strokeOpacity = G(t.strokeOpacity, 1), y.lineDash = t.borderDash, y.lineDashOffset = t.borderDashOffset || 0, d.strokeContainThreshold = 0, d.hasFill() && d.hasStroke() && (y.strokeFirst = !0, y.lineWidth *= 2);
        }
        var x = (d || g).style;
        x.shadowBlur = t.shadowBlur || 0, x.shadowColor = t.shadowColor || "transparent", x.shadowOffsetX = t.shadowOffsetX || 0, x.shadowOffsetY = t.shadowOffsetY || 0, x.opacity = hr(t.opacity, i.opacity, 1);
      }, e.makeFont = function (t) {
        var i = "";
        return Id(t) && (i = [t.fontStyle, t.fontWeight, Ed(t.fontSize), t.fontFamily || "sans-serif"].join(" ")), i && vt(i) || t.textFont || t.font;
      }, e;
    }(ni),
    bL = {
      left: !0,
      right: 1,
      center: 1
    },
    TL = {
      top: 1,
      bottom: 1,
      middle: 1
    },
    dS = ["fontStyle", "fontWeight", "fontSize", "fontFamily"];
  function Ed(r) {
    return typeof r == "string" && (r.indexOf("px") !== -1 || r.indexOf("rem") !== -1 || r.indexOf("em") !== -1) ? r : isNaN(+r) ? Uu + "px" : r + "px";
  }
  function mS(r, e) {
    for (var t = 0; t < dS.length; t++) {
      var i = dS[t],
        n = e[i];
      n != null && (r[i] = n);
    }
  }
  function Id(r) {
    return r.fontSize != null || r.fontFamily || r.fontWeight;
  }
  function wL(r) {
    return gS(r), T(r.rich, gS), r;
  }
  function gS(r) {
    if (r) {
      r.font = bS.makeFont(r);
      var e = r.align;
      e === "middle" && (e = "center"), r.align = e == null || bL[e] ? e : "left";
      var t = r.verticalAlign;
      t === "center" && (t = "middle"), r.verticalAlign = t == null || TL[t] ? t : "top";
      var i = r.padding;
      i && (r.padding = Vn(r.padding));
    }
  }
  function yS(r, e) {
    return r == null || e <= 0 || r === "transparent" || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
  }
  function _S(r) {
    return r == null || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
  }
  function xS(r, e, t) {
    return e === "right" ? r - t[1] : e === "center" ? r + t[3] / 2 - t[1] / 2 : r + t[3];
  }
  function SS(r) {
    var e = r.text;
    return e != null && (e += ""), e;
  }
  function Dd(r) {
    return !!(r.backgroundColor || r.lineHeight || r.borderWidth && r.borderColor);
  }
  var Se = bS;
  var ve = te(),
    TS = function (r, e, t, i) {
      if (i) {
        var n = ve(i);
        n.dataIndex = t, n.dataType = e, n.seriesIndex = r, n.ssrType = "chart", i.type === "group" && i.traverse(function (a) {
          var o = ve(a);
          o.seriesIndex = r, o.dataIndex = t, o.dataType = e, o.ssrType = "chart";
        });
      }
    };
  var dn = "undefined",
    Bf = "series",
    Vf = H(["tooltip", "label", "itemName", "itemId", "itemGroupId", "itemChildGroupId", "seriesName"]),
    ft = "original",
    at = "arrayRows",
    Pt = "objectRows",
    nr = "keyedColumns",
    ar = "typedArray",
    Od = "unknown",
    or = "column",
    ui = "row";
  var CL = ["getDom", "getZr", "getWidth", "getHeight", "getDevicePixelRatio", "dispatchAction", "isSSR", "isDisposed", "on", "off", "getDataURL", "getConnectedDataURL", "getOption", "getId", "updateLabelLayout"],
    AL = function () {
      function r(e) {
        T(CL, function (t) {
          this[t] = W(e[t], e);
        }, this);
      }
      return r;
    }();
  function wS(r, e) {
    return e.mainType === Bf ? r.getViewOfSeriesModel(e) : r.getViewOfComponentModel(e);
  }
  var Ff = AL;
  var CS = 1,
    AS = {},
    OS = te(),
    Rd = te(),
    Nd = 0,
    gl = 1,
    yl = 2,
    Cr = ["emphasis", "blur", "select"],
    kd = ["normal", "emphasis", "blur", "select"],
    ML = 10,
    DL = 9,
    mn = "highlight",
    _l = "downplay",
    xl = "select",
    Gf = "unselect",
    Sl = "toggleSelect",
    Wf = "selectchanged";
  function ko(r) {
    return r != null && r !== "none";
  }
  function Yf(r, e, t) {
    r.onHoverStateChange && (r.hoverState || 0) !== t && r.onHoverStateChange(e), r.hoverState = t;
  }
  function LS(r) {
    Yf(r, "emphasis", yl);
  }
  function PS(r) {
    r.hoverState === yl && Yf(r, "normal", Nd);
  }
  function zd(r) {
    Yf(r, "blur", gl);
  }
  function RS(r) {
    r.hoverState === gl && Yf(r, "normal", Nd);
  }
  function EL(r) {
    r.selected = !0;
  }
  function IL(r) {
    r.selected = !1;
  }
  function MS(r, e, t) {
    e(r, t);
  }
  function Li(r, e, t) {
    MS(r, e, t), r.isGroup && r.traverse(function (i) {
      MS(i, e, t);
    });
  }
  function Ud(r, e) {
    switch (e) {
      case "emphasis":
        r.hoverState = yl;
        break;
      case "normal":
        r.hoverState = Nd;
        break;
      case "blur":
        r.hoverState = gl;
        break;
      case "select":
        r.selected = !0;
    }
  }
  function OL(r, e, t, i) {
    for (var n = r.style, a = {}, o = 0; o < e.length; o++) {
      var s = e[o],
        l = n[s];
      a[s] = l ?? (i && i[s]);
    }
    for (var o = 0; o < r.animators.length; o++) {
      var u = r.animators[o];
      u.__fromStateTransition && u.__fromStateTransition.indexOf(t) < 0 && u.targetName === "style" && u.saveTo(a, e);
    }
    return a;
  }
  function LL(r, e, t, i) {
    var n = t && ae(t, "select") >= 0,
      a = !1;
    if (r instanceof le) {
      var o = OS(r),
        s = n && o.selectFill || o.normalFill,
        l = n && o.selectStroke || o.normalStroke;
      if (ko(s) || ko(l)) {
        i = i || {};
        var u = i.style || {};
        u.fill === "inherit" ? (a = !0, i = R({}, i), u = R({}, u), u.fill = s) : !ko(u.fill) && ko(s) ? (a = !0, i = R({}, i), u = R({}, u), u.fill = _o(s)) : !ko(u.stroke) && ko(l) && (a || (i = R({}, i), u = R({}, u)), u.stroke = _o(l)), i.style = u;
      }
    }
    if (i && i.z2 == null) {
      a || (i = R({}, i));
      var f = r.z2EmphasisLift;
      i.z2 = r.z2 + (f ?? ML);
    }
    return i;
  }
  function PL(r, e, t) {
    if (t && t.z2 == null) {
      t = R({}, t);
      var i = r.z2SelectLift;
      t.z2 = r.z2 + (i ?? DL);
    }
    return t;
  }
  function RL(r, e, t) {
    var i = ae(r.currentStates, e) >= 0,
      n = r.style.opacity,
      a = i ? null : OL(r, ["opacity"], e, {
        opacity: 1
      });
    t = t || {};
    var o = t.style || {};
    return o.opacity == null && (t = R({}, t), o = R({
      opacity: i ? n : a.opacity * .1
    }, o), t.style = o), t;
  }
  function Ld(r, e) {
    var t = this.states[r];
    if (this.style) {
      if (r === "emphasis") return LL(this, r, e, t);
      if (r === "blur") return RL(this, r, t);
      if (r === "select") return PL(this, r, t);
    }
    return t;
  }
  function NL(r) {
    r.stateProxy = Ld;
    var e = r.getTextContent(),
      t = r.getTextGuideLine();
    e && (e.stateProxy = Ld), t && (t.stateProxy = Ld);
  }
  function DS(r, e) {
    !kS(r, e) && !r.__highByOuter && Li(r, LS);
  }
  function ES(r, e) {
    !kS(r, e) && !r.__highByOuter && Li(r, PS);
  }
  function ga(r, e) {
    r.__highByOuter |= 1 << (e || 0), Li(r, LS);
  }
  function ya(r, e) {
    !(r.__highByOuter &= ~(1 << (e || 0))) && Li(r, PS);
  }
  function NS(r) {
    Li(r, zd);
  }
  function Bd(r) {
    Li(r, RS);
  }
  function Vd(r) {
    Li(r, EL);
  }
  function Fd(r) {
    Li(r, IL);
  }
  function kS(r, e) {
    return r.__highDownSilentOnTouch && e.zrByTouch;
  }
  function Hd(r) {
    var e = r.getModel(),
      t = [],
      i = [];
    e.eachComponent(function (n, a) {
      var o = Rd(a),
        s = wS(r, a),
        l = n === "series";
      !l && i.push(s), o.isBlured && (s.group.traverse(function (u) {
        RS(u);
      }), l && t.push(a)), o.isBlured = !1;
    }), T(i, function (n) {
      n && n.toggleBlurSeries && n.toggleBlurSeries(t, !1, e);
    });
  }
  function Pd(r, e, t, i) {
    var n = i.getModel();
    t = t || "coordinateSystem";
    function a(u, f) {
      for (var c = 0; c < f.length; c++) {
        var p = u.getItemGraphicEl(f[c]);
        p && Bd(p);
      }
    }
    if (r != null && !(!e || e === "none")) {
      var o = n.getSeriesByIndex(r),
        s = o.coordinateSystem;
      s && s.master && (s = s.master);
      var l = [];
      n.eachSeries(function (u) {
        var f = o === u,
          c = u.coordinateSystem;
        c && c.master && (c = c.master);
        var p = c && s ? c === s : f;
        if (!(t === "series" && !f || t === "coordinateSystem" && !p || e === "series" && f)) {
          var h = i.getViewOfSeriesModel(u);
          if (h.group.traverse(function (g) {
            g.__highByOuter && f && e === "self" || zd(g);
          }), Ke(e)) a(u.getData(), e);else if (V(e)) for (var v = ne(e), d = 0; d < v.length; d++) a(u.getData(v[d]), e[v[d]]);
          l.push(u), Rd(u).isBlured = !0;
        }
      }), n.eachComponent(function (u, f) {
        if (u !== "series") {
          var c = i.getViewOfComponentModel(f);
          c && c.toggleBlurSeries && c.toggleBlurSeries(l, !0, n);
        }
      });
    }
  }
  function Hf(r, e, t) {
    if (!(r == null || e == null)) {
      var i = t.getModel().getComponent(r, e);
      if (i) {
        Rd(i).isBlured = !0;
        var n = t.getViewOfComponentModel(i);
        !n || !n.focusBlurEnabled || n.group.traverse(function (a) {
          zd(a);
        });
      }
    }
  }
  function zS(r, e, t) {
    var i = r.seriesIndex,
      n = r.getData(e.dataType);
    if (n) {
      var a = xr(n, e);
      a = (P(a) ? a[0] : a) || 0;
      var o = n.getItemGraphicEl(a);
      if (!o) for (var s = n.count(), l = 0; !o && l < s;) o = n.getItemGraphicEl(l++);
      if (o) {
        var u = ve(o);
        Pd(i, u.focus, u.blurScope, t);
      } else {
        var f = r.get(["emphasis", "focus"]),
          c = r.get(["emphasis", "blurScope"]);
        f != null && Pd(i, f, c, t);
      }
    }
  }
  function Xf(r, e, t, i) {
    var n = {
      focusSelf: !1,
      dispatchers: null
    };
    if (r == null || r === "series" || e == null || t == null) return n;
    var a = i.getModel().getComponent(r, e);
    if (!a) return n;
    var o = i.getViewOfComponentModel(a);
    if (!o || !o.findHighDownDispatchers) return n;
    for (var s = o.findHighDownDispatchers(t), l, u = 0; u < s.length; u++) if (ve(s[u]).focus === "self") {
      l = !0;
      break;
    }
    return {
      focusSelf: l,
      dispatchers: s
    };
  }
  function US(r, e, t) {
    var i = ve(r),
      n = Xf(i.componentMainType, i.componentIndex, i.componentHighDownName, t),
      a = n.dispatchers,
      o = n.focusSelf;
    a ? (o && Hf(i.componentMainType, i.componentIndex, t), T(a, function (s) {
      return DS(s, e);
    })) : (Pd(i.seriesIndex, i.focus, i.blurScope, t), i.focus === "self" && Hf(i.componentMainType, i.componentIndex, t), DS(r, e));
  }
  function BS(r, e, t) {
    Hd(t);
    var i = ve(r),
      n = Xf(i.componentMainType, i.componentIndex, i.componentHighDownName, t).dispatchers;
    n ? T(n, function (a) {
      return ES(a, e);
    }) : ES(r, e);
  }
  function VS(r, e, t) {
    if (qf(e)) {
      var i = e.dataType,
        n = r.getData(i),
        a = xr(n, e);
      P(a) || (a = [a]), r[e.type === Sl ? "toggleSelect" : e.type === xl ? "select" : "unselect"](a, i);
    }
  }
  function Gd(r) {
    var e = r.getAllData();
    T(e, function (t) {
      var i = t.data,
        n = t.type;
      i.eachItemGraphicEl(function (a, o) {
        r.isSelected(o, n) ? Vd(a) : Fd(a);
      });
    });
  }
  function FS(r) {
    var e = [];
    return r.eachSeries(function (t) {
      var i = t.getAllData();
      T(i, function (n) {
        var a = n.data,
          o = n.type,
          s = t.getSelectedDataIndices();
        if (s.length > 0) {
          var l = {
            dataIndex: s,
            seriesIndex: t.seriesIndex
          };
          o != null && (l.dataType = o), e.push(l);
        }
      });
    }), e;
  }
  function gn(r, e, t) {
    Zf(r, !0), Li(r, NL), zL(r, e, t);
  }
  function kL(r) {
    Zf(r, !1);
  }
  function Pi(r, e, t, i) {
    i ? kL(r) : gn(r, e, t);
  }
  function zL(r, e, t) {
    var i = ve(r);
    e != null ? (i.focus = e, i.blurScope = t) : i.focus && (i.focus = null);
  }
  var IS = ["emphasis", "blur", "select"],
    UL = {
      itemStyle: "getItemStyle",
      lineStyle: "getLineStyle",
      areaStyle: "getAreaStyle"
    };
  function bl(r, e, t, i) {
    t = t || "itemStyle";
    for (var n = 0; n < IS.length; n++) {
      var a = IS[n],
        o = e.getModel([a, t]),
        s = r.ensureState(a);
      s.style = i ? i(o) : o[UL[t]]();
    }
  }
  function Zf(r, e) {
    var t = e === !1,
      i = r;
    r.highDownSilentOnTouch && (i.__highDownSilentOnTouch = r.highDownSilentOnTouch), (!t || i.__highDownDispatcher) && (i.__highByOuter = i.__highByOuter || 0, i.__highDownDispatcher = !t);
  }
  function Tl(r) {
    return !!(r && r.__highDownDispatcher);
  }
  function HS(r) {
    var e = AS[r];
    return e == null && CS <= 32 && (e = AS[r] = CS++), e;
  }
  function qf(r) {
    var e = r.type;
    return e === xl || e === Gf || e === Sl;
  }
  function Wd(r) {
    var e = r.type;
    return e === mn || e === _l;
  }
  function GS(r) {
    var e = OS(r);
    e.normalFill = r.style.fill, e.normalStroke = r.style.stroke;
    var t = r.states.select || {};
    e.selectFill = t.style && t.style.fill || null, e.selectStroke = t.style && t.style.stroke || null;
  }
  var Je = {};
  $t(Je, {
    Arc: () => ba,
    BezierCurve: () => El,
    BoundingRect: () => oe,
    Circle: () => _a,
    CompoundPath: () => Bo,
    Ellipse: () => Cl,
    Group: () => ge,
    HOVER_LAYER_FOR_INCREMENTAL: () => Ma,
    HOVER_LAYER_FROM_THRESHOLD: () => rm,
    HOVER_LAYER_NO: () => tm,
    Image: () => We,
    IncrementalDisplayable: () => ac,
    Line: () => sr,
    LinearGradient: () => yn,
    OrientedBoundingRect: () => nc,
    Path: () => le,
    Point: () => we,
    Polygon: () => Ri,
    Polyline: () => Sa,
    RadialGradient: () => ec,
    Rect: () => fe,
    Ring: () => Dl,
    Sector: () => ci,
    Text: () => Se,
    WH: () => Aa,
    XY: () => Ni,
    applyTransform: () => Hr,
    calcZ2Range: () => SP,
    clipPointsByRect: () => lm,
    clipRectByRect: () => um,
    createIcon: () => Ea,
    decomposeTransform: () => TP,
    ensureCopyRect: () => Yo,
    ensureCopyTransform: () => fc,
    expandOrShrinkRect: () => Go,
    extendPath: () => nm,
    extendShape: () => im,
    getCurrentCanvasPainter: () => wP,
    getShapeClass: () => am,
    getTransform: () => ki,
    groupTransition: () => sm,
    initProps: () => Mt,
    isBoundingRectAxisAligned: () => uc,
    isElementRemoved: () => Ca,
    lineLineIntersect: () => _b,
    linePolygonIntersect: () => _P,
    makeImage: () => Ol,
    makePath: () => Ho,
    mergePath: () => om,
    payloadDisableAnimation: () => bP,
    registerShape: () => lr,
    removeElement: () => Vo,
    removeElementWithFadeOut: () => Fo,
    resizePath: () => lc,
    retrieveZInfo: () => _n,
    setTooltipConfig: () => Wo,
    subPixelOptimize: () => gP,
    subPixelOptimizeLine: () => Da,
    subPixelOptimizeRect: () => mP,
    transformDirection: () => Ll,
    traverseElements: () => zi,
    traverseUpdateZ: () => fm,
    updateProps: () => Ye
  });
  var zo = Ot.CMD,
    BL = [[], [], []],
    WS = Math.sqrt,
    VL = Math.atan2;
  function Yd(r, e) {
    if (e) {
      var t = r.data,
        i = r.len(),
        n,
        a,
        o,
        s,
        l,
        u,
        f = zo.M,
        c = zo.C,
        p = zo.L,
        h = zo.R,
        v = zo.A,
        d = zo.Q;
      for (o = 0, s = 0; o < i;) {
        switch (n = t[o++], s = o, a = 0, n) {
          case f:
            a = 1;
            break;
          case p:
            a = 1;
            break;
          case c:
            a = 3;
            break;
          case d:
            a = 2;
            break;
          case v:
            var g = e[4],
              m = e[5],
              y = WS(e[0] * e[0] + e[1] * e[1]),
              _ = WS(e[2] * e[2] + e[3] * e[3]),
              x = VL(-e[1] / _, e[0] / y);
            t[o] *= y, t[o++] += g, t[o] *= _, t[o++] += m, t[o++] *= y, t[o++] *= _, t[o++] += x, t[o++] += x, o += 2, s = o;
            break;
          case h:
            u[0] = t[o++], u[1] = t[o++], je(u, u, e), t[s++] = u[0], t[s++] = u[1], u[0] += t[o++], u[1] += t[o++], je(u, u, e), t[s++] = u[0], t[s++] = u[1];
        }
        for (l = 0; l < a; l++) {
          var S = BL[l];
          S[0] = t[o++], S[1] = t[o++], je(S, S, e), t[s++] = S[0], t[s++] = S[1];
        }
      }
      r.increaseVersion();
    }
  }
  var Xd = Math.sqrt,
    Kf = Math.sin,
    jf = Math.cos,
    wl = Math.PI;
  function YS(r) {
    return Math.sqrt(r[0] * r[0] + r[1] * r[1]);
  }
  function Zd(r, e) {
    return (r[0] * e[0] + r[1] * e[1]) / (YS(r) * YS(e));
  }
  function XS(r, e) {
    return (r[0] * e[1] < r[1] * e[0] ? -1 : 1) * Math.acos(Zd(r, e));
  }
  function ZS(r, e, t, i, n, a, o, s, l, u, f) {
    var c = l * (wl / 180),
      p = jf(c) * (r - t) / 2 + Kf(c) * (e - i) / 2,
      h = -1 * Kf(c) * (r - t) / 2 + jf(c) * (e - i) / 2,
      v = p * p / (o * o) + h * h / (s * s);
    v > 1 && (o *= Xd(v), s *= Xd(v));
    var d = (n === a ? -1 : 1) * Xd((o * o * (s * s) - o * o * (h * h) - s * s * (p * p)) / (o * o * (h * h) + s * s * (p * p))) || 0,
      g = d * o * h / s,
      m = d * -s * p / o,
      y = (r + t) / 2 + jf(c) * g - Kf(c) * m,
      _ = (e + i) / 2 + Kf(c) * g + jf(c) * m,
      x = XS([1, 0], [(p - g) / o, (h - m) / s]),
      S = [(p - g) / o, (h - m) / s],
      b = [(-1 * p - g) / o, (-1 * h - m) / s],
      w = XS(S, b);
    if (Zd(S, b) <= -1 && (w = wl), Zd(S, b) >= 1 && (w = 0), w < 0) {
      var C = Math.round(w / wl * 1e6) / 1e6;
      w = wl * 2 + C % 2 * wl;
    }
    f.addData(u, y, _, o, s, x, w, c, a);
  }
  var FL = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/ig,
    HL = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
  function GL(r) {
    var e = new Ot();
    if (!r) return e;
    var t = 0,
      i = 0,
      n = t,
      a = i,
      o,
      s = Ot.CMD,
      l = r.match(FL);
    if (!l) return e;
    for (var u = 0; u < l.length; u++) {
      for (var f = l[u], c = f.charAt(0), p = void 0, h = f.match(HL) || [], v = h.length, d = 0; d < v; d++) h[d] = parseFloat(h[d]);
      for (var g = 0; g < v;) {
        var m = void 0,
          y = void 0,
          _ = void 0,
          x = void 0,
          S = void 0,
          b = void 0,
          w = void 0,
          C = t,
          M = i,
          A = void 0,
          D = void 0;
        switch (c) {
          case "l":
            t += h[g++], i += h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "L":
            t = h[g++], i = h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "m":
            t += h[g++], i += h[g++], p = s.M, e.addData(p, t, i), n = t, a = i, c = "l";
            break;
          case "M":
            t = h[g++], i = h[g++], p = s.M, e.addData(p, t, i), n = t, a = i, c = "L";
            break;
          case "h":
            t += h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "H":
            t = h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "v":
            i += h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "V":
            i = h[g++], p = s.L, e.addData(p, t, i);
            break;
          case "C":
            p = s.C, e.addData(p, h[g++], h[g++], h[g++], h[g++], h[g++], h[g++]), t = h[g - 2], i = h[g - 1];
            break;
          case "c":
            p = s.C, e.addData(p, h[g++] + t, h[g++] + i, h[g++] + t, h[g++] + i, h[g++] + t, h[g++] + i), t += h[g - 2], i += h[g - 1];
            break;
          case "S":
            m = t, y = i, A = e.len(), D = e.data, o === s.C && (m += t - D[A - 4], y += i - D[A - 3]), p = s.C, C = h[g++], M = h[g++], t = h[g++], i = h[g++], e.addData(p, m, y, C, M, t, i);
            break;
          case "s":
            m = t, y = i, A = e.len(), D = e.data, o === s.C && (m += t - D[A - 4], y += i - D[A - 3]), p = s.C, C = t + h[g++], M = i + h[g++], t += h[g++], i += h[g++], e.addData(p, m, y, C, M, t, i);
            break;
          case "Q":
            C = h[g++], M = h[g++], t = h[g++], i = h[g++], p = s.Q, e.addData(p, C, M, t, i);
            break;
          case "q":
            C = h[g++] + t, M = h[g++] + i, t += h[g++], i += h[g++], p = s.Q, e.addData(p, C, M, t, i);
            break;
          case "T":
            m = t, y = i, A = e.len(), D = e.data, o === s.Q && (m += t - D[A - 4], y += i - D[A - 3]), t = h[g++], i = h[g++], p = s.Q, e.addData(p, m, y, t, i);
            break;
          case "t":
            m = t, y = i, A = e.len(), D = e.data, o === s.Q && (m += t - D[A - 4], y += i - D[A - 3]), t += h[g++], i += h[g++], p = s.Q, e.addData(p, m, y, t, i);
            break;
          case "A":
            _ = h[g++], x = h[g++], S = h[g++], b = h[g++], w = h[g++], C = t, M = i, t = h[g++], i = h[g++], p = s.A, ZS(C, M, t, i, b, w, _, x, S, p, e);
            break;
          case "a":
            _ = h[g++], x = h[g++], S = h[g++], b = h[g++], w = h[g++], C = t, M = i, t += h[g++], i += h[g++], p = s.A, ZS(C, M, t, i, b, w, _, x, S, p, e);
            break;
        }
      }
      (c === "z" || c === "Z") && (p = s.Z, e.addData(p), t = n, i = a), o = p;
    }
    return e.toStatic(), e;
  }
