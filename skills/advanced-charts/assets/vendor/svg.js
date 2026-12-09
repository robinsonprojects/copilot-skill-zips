var oE = "http://www.w3.org/2000/svg",
    M0 = "http://www.w3.org/1999/xlink",
    sE = "http://www.w3.org/2000/xmlns/",
    lE = "http://www.w3.org/XML/1998/namespace",
    D0 = "ecmeta_";
  function Nh(r) {
    return document.createElementNS(oE, r);
  }
  function qe(r, e, t, i, n) {
    return {
      tag: r,
      attrs: t || {},
      children: i,
      text: n,
      key: e
    };
  }
  function mV(r, e) {
    var t = [];
    if (e) for (var i in e) {
      var n = e[i],
        a = i;
      n !== !1 && (n !== !0 && n != null && (a += '="' + n + '"'), t.push(a));
    }
    return "<" + r + " " + t.join(" ") + ">";
  }
  function gV(r) {
    return "</" + r + ">";
  }
  function Iu(r, e) {
    e = e || {};
    var t = e.newline ? "\n" : "";
    function i(n) {
      var a = n.children,
        o = n.tag,
        s = n.attrs,
        l = n.text;
      return mV(o, s) + (o !== "style" ? Qe(l) : l || "") + (a ? "" + t + k(a, function (u) {
        return i(u);
      }).join(t) + t : "") + gV(o);
    }
    return i(r);
  }
  function uE(r, e, t) {
    t = t || {};
    var i = t.newline ? "\n" : "",
      n = " {" + i,
      a = i + "}",
      o = k(ne(r), function (l) {
        return l + n + k(ne(r[l]), function (u) {
          return u + ":" + r[l][u] + ";";
        }).join(i) + a;
      }).join(i),
      s = k(ne(e), function (l) {
        return "@keyframes " + l + n + k(ne(e[l]), function (u) {
          return u + n + k(ne(e[l][u]), function (f) {
            var c = e[l][u][f];
            return f === "d" && (c = 'path("' + c + '")'), f + ":" + c + ";";
          }).join(i) + a;
        }).join(i) + a;
      }).join(i);
    return !o && !s ? "" : ["<![CDATA[", o, s, "]]>"].join(i);
  }
  function Ou(r) {
    return {
      zrId: r,
      shadowCache: {},
      patternCache: {},
      gradientCache: {},
      clipPathCache: {},
      defs: {},
      cssNodes: {},
      cssAnims: {},
      cssStyleCache: {},
      cssAnimIdx: 0,
      shadowIdx: 0,
      gradientIdx: 0,
      patternIdx: 0,
      clipPathIdx: 0
    };
  }
  function E0(r, e, t, i) {
    return qe("svg", "root", {
      width: r,
      height: e,
      xmlns: oE,
      "xmlns:xlink": M0,
      version: "1.1",
      baseProfile: "full",
      viewBox: i ? "0 0 " + r + " " + e : !1
    }, t);
  }
  var yV = 0;
  function kh() {
    return yV++;
  }
  var fE = {
      cubicIn: "0.32,0,0.67,0",
      cubicOut: "0.33,1,0.68,1",
      cubicInOut: "0.65,0,0.35,1",
      quadraticIn: "0.11,0,0.5,0",
      quadraticOut: "0.5,1,0.89,1",
      quadraticInOut: "0.45,0,0.55,1",
      quarticIn: "0.5,0,0.75,0",
      quarticOut: "0.25,1,0.5,1",
      quarticInOut: "0.76,0,0.24,1",
      quinticIn: "0.64,0,0.78,0",
      quinticOut: "0.22,1,0.36,1",
      quinticInOut: "0.83,0,0.17,1",
      sinusoidalIn: "0.12,0,0.39,0",
      sinusoidalOut: "0.61,1,0.88,1",
      sinusoidalInOut: "0.37,0,0.63,1",
      exponentialIn: "0.7,0,0.84,0",
      exponentialOut: "0.16,1,0.3,1",
      exponentialInOut: "0.87,0,0.13,1",
      circularIn: "0.55,0,1,0.45",
      circularOut: "0,0.55,0.45,1",
      circularInOut: "0.85,0,0.15,1"
    },
    no = "transform-origin";
  function _V(r, e, t) {
    var i = R({}, r.shape);
    R(i, e), r.buildPath(t, i);
    var n = new Rh();
    return n.reset(ff(r)), t.rebuildPath(n, 1), n.generateStr(), n.getStr();
  }
  function xV(r, e) {
    var t = e.originX,
      i = e.originY;
    (t || i) && (r[no] = t + "px " + i + "px");
  }
  var SV = {
    fill: "fill",
    opacity: "opacity",
    lineWidth: "stroke-width",
    lineDashOffset: "stroke-dashoffset"
  };
  function pE(r, e) {
    var t = e.zrId + "-ani-" + e.cssAnimIdx++;
    return e.cssAnims[t] = r, t;
  }
  function bV(r, e, t) {
    var i = r.shape.paths,
      n = {},
      a,
      o;
    if (T(i, function (l) {
      var u = Ou(t.zrId);
      u.animation = !0, Lu(l, {}, u, !0);
      var f = u.cssAnims,
        c = u.cssNodes,
        p = ne(f),
        h = p.length;
      if (h) {
        o = p[h - 1];
        var v = f[o];
        for (var d in v) {
          var g = v[d];
          n[d] = n[d] || {
            d: ""
          }, n[d].d += g.d || "";
        }
        for (var m in c) {
          var y = c[m].animation;
          y.indexOf(o) >= 0 && (a = y);
        }
      }
    }), !!a) {
      e.d = !1;
      var s = pE(n, t);
      return a.replace(o, s);
    }
  }
  function cE(r) {
    return U(r) ? fE[r] ? "cubic-bezier(" + fE[r] + ")" : mo(r) ? r : "" : "";
  }
  function Lu(r, e, t, i) {
    var n = r.animators,
      a = n.length,
      o = [];
    if (r instanceof Bo) {
      var s = bV(r, e, t);
      if (s) o.push(s);else if (!a) return;
    } else if (!a) return;
    for (var l = {}, u = 0; u < a; u++) {
      var f = n[u],
        c = [f.getMaxTime() / 1e3 + "s"],
        p = cE(f.getClip().easing),
        h = f.getDelay();
      p ? c.push(p) : c.push("linear"), h && c.push(h / 1e3 + "s"), f.getLoop() && c.push("infinite");
      var v = c.join(" ");
      l[v] = l[v] || [v, []], l[v][1].push(f);
    }
    function d(y) {
      var _ = y[1],
        x = _.length,
        S = {},
        b = {},
        w = {},
        C = "animation-timing-function";
      function M(Tt, Me, Fe) {
        for (var pe = Tt.getTracks(), xe = Tt.getMaxTime(), Pr = 0; Pr < pe.length; Pr++) {
          var lt = pe[Pr];
          if (lt.needsAnimate()) {
            var Ps = lt.keyframes,
              zn = lt.propName;
            if (Fe && (zn = Fe(zn)), zn) for (var Vh = 0; Vh < Ps.length; Vh++) {
              var ku = Ps[Vh],
                zu = Math.round(ku.time / xe * 100) + "%",
                W0 = cE(ku.easing),
                Y0 = ku.rawValue;
              (U(Y0) || ce(Y0)) && (Me[zu] = Me[zu] || {}, Me[zu][zn] = ku.rawValue, W0 && (Me[zu][C] = W0));
            }
          }
        }
      }
      for (var A = 0; A < x; A++) {
        var D = _[A],
          I = D.targetName;
        I ? I === "shape" && M(D, b) : !i && M(D, S);
      }
      for (var E in S) {
        var O = {};
        an(O, r), R(O, S[E]);
        var N = cf(O),
          z = S[E][C];
        w[E] = N ? {
          transform: N
        } : {}, xV(w[E], O), z && (w[E][C] = z);
      }
      var X,
        B = !0;
      for (var E in b) {
        w[E] = w[E] || {};
        var K = !X,
          z = b[E][C];
        K && (X = new Ot());
        var j = X.len();
        X.reset(), w[E].d = _V(r, b[E], X);
        var Q = X.len();
        if (!K && j !== Q) {
          B = !1;
          break;
        }
        z && (w[E][C] = z);
      }
      if (!B) for (var E in w) delete w[E].d;
      if (!i) for (var A = 0; A < x; A++) {
        var D = _[A],
          I = D.targetName;
        I === "style" && M(D, w, function (pe) {
          return SV[pe];
        });
      }
      for (var $ = ne(w), re = !0, J, A = 1; A < $.length; A++) {
        var de = $[A - 1],
          _e = $[A];
        if (w[de][no] !== w[_e][no]) {
          re = !1;
          break;
        }
        J = w[de][no];
      }
      if (re && J) {
        for (var E in w) w[E][no] && delete w[E][no];
        e[no] = J;
      }
      if (Ae($, function (Tt) {
        return ne(w[Tt]).length > 0;
      }).length) {
        var yt = pE(w, t);
        return yt + " " + y[0] + " both";
      }
    }
    for (var g in l) {
      var s = d(l[g]);
      s && o.push(s);
    }
    if (o.length) {
      var m = t.zrId + "-cls-" + kh();
      t.cssNodes["." + m] = {
        animation: o.join(",")
      }, e.class = m;
    }
  }
  function vE(r, e, t) {
    if (!r.ignore) if (r.isSilent()) {
      var i = {
        "pointer-events": "none"
      };
      hE(i, e, t, !0);
    } else {
      var n = r.states.emphasis && r.states.emphasis.style ? r.states.emphasis.style : {},
        a = n.fill;
      if (!a) {
        var o = r.style && r.style.fill,
          s = r.states.select && r.states.select.style && r.states.select.style.fill,
          l = r.currentStates.indexOf("select") >= 0 && s || o;
        l && (a = _o(l));
      }
      var u = n.lineWidth;
      if (u) {
        var f = !n.strokeNoScale && r.transform ? r.transform[0] : 1;
        u = u / f;
      }
      var i = {
        cursor: "pointer"
      };
      a && (i.fill = a), n.stroke && (i.stroke = n.stroke), u && (i["stroke-width"] = u), hE(i, e, t, !0);
    }
  }
  function hE(r, e, t, i) {
    var n = JSON.stringify(r),
      a = t.cssStyleCache[n];
    a || (a = t.zrId + "-cls-" + kh(), t.cssStyleCache[n] = a, t.cssNodes["." + a + (i ? ":hover" : "")] = r), e.class = e.class ? e.class + " " + a : a;
  }
  var Pu = Math.round;
  function yE(r) {
    return r && U(r.src);
  }
  function _E(r) {
    return r && Y(r.toDataURL);
  }
  function I0(r, e, t, i) {
    A0(function (n, a) {
      var o = n === "fill" || n === "stroke";
      o && uf(a) ? R0(e, r, n, i) : o && qs(a) ? N0(t, r, n, i) : r[n] = a, o && i.ssr && a === "none" && (r["pointer-events"] = "visible");
    }, e, t, !1), EV(t, r, i);
  }
  function O0(r, e) {
    var t = jv(e);
    t && (t.each(function (i, n) {
      i != null && (r[(D0 + n).toLowerCase()] = i + "");
    }), e.isSilent() && (r[D0 + "silent"] = "true"));
  }
  function dE(r) {
    return $r(r[0] - 1) && $r(r[1]) && $r(r[2]) && $r(r[3] - 1);
  }
  function TV(r) {
    return $r(r[4]) && $r(r[5]);
  }
  function L0(r, e, t) {
    if (e && !(TV(e) && dE(e))) {
      var i = t ? 10 : 1e4;
      r.transform = dE(e) ? "translate(" + Pu(e[4] * i) / i + " " + Pu(e[5] * i) / i + ")" : k_(e);
    }
  }
  function mE(r, e, t) {
    for (var i = r.points, n = [], a = 0; a < i.length; a++) n.push(Pu(i[a][0] * t) / t), n.push(Pu(i[a][1] * t) / t);
    e.points = n.join(" ");
  }
  function gE(r) {
    return !r.smooth;
  }
  function wV(r) {
    var e = k(r, function (t) {
      return typeof t == "string" ? [t, t] : t;
    });
    return function (t, i, n) {
      for (var a = 0; a < e.length; a++) {
        var o = e[a],
          s = t[o[0]];
        s != null && (i[o[1]] = Pu(s * n) / n);
      }
    };
  }
  var CV = {
    circle: [wV(["cx", "cy", "r"])],
    polyline: [mE, gE],
    polygon: [mE, gE]
  };
  function AV(r) {
    for (var e = r.animators, t = 0; t < e.length; t++) if (e[t].targetName === "shape") return !0;
    return !1;
  }
  function xE(r, e) {
    var t = r.style,
      i = r.shape,
      n = CV[r.type],
      a = {},
      o = e.animation,
      s = "path",
      l = r.style.strokePercent,
      u = e.compress && ff(r) || 4;
    if (n && !e.willUpdate && !(n[1] && !n[1](i)) && !(o && AV(r)) && !(l < 1)) {
      s = r.type;
      var f = Math.pow(10, u);
      n[0](i, a, f);
    } else {
      var c = !r.path || r.shapeChanged();
      r.path || r.createPathProxy();
      var p = r.path;
      c && (p.beginPath(), r.buildPath(p, r.shape), r.pathUpdated());
      var h = p.getVersion(),
        v = r,
        d = v.__svgPathBuilder;
      (v.__svgPathVersion !== h || !d || l !== v.__svgPathStrokePercent) && (d || (d = v.__svgPathBuilder = new Rh()), d.reset(u), p.rebuildPath(d, l), d.generateStr(), v.__svgPathVersion = h, v.__svgPathStrokePercent = l), a.d = d.getStr();
    }
    return L0(a, r.transform), I0(a, t, r, e), O0(a, r), e.animation && Lu(r, a, e), e.emphasis && vE(r, a, e), qe(s, r.id + "", a);
  }
  function MV(r, e) {
    var t = r.style,
      i = t.image;
    if (i && !U(i) && (yE(i) ? i = i.src : _E(i) && (i = i.toDataURL())), !!i) {
      var n = t.x || 0,
        a = t.y || 0,
        o = t.width,
        s = t.height,
        l = {
          href: i,
          width: o,
          height: s
        };
      return n && (l.x = n), a && (l.y = a), L0(l, r.transform), I0(l, t, r, e), O0(l, r), e.animation && Lu(r, l, e), qe("image", r.id + "", l);
    }
  }
  function DV(r, e) {
    var t = r.style,
      i = t.text;
    if (i != null && (i += ""), !(!i || isNaN(t.x) || isNaN(t.y))) {
      var n = t.font || Ut,
        a = t.x || 0,
        o = U_(t.y || 0, ia(n), t.textBaseline),
        s = z_[t.textAlign] || t.textAlign,
        l = {
          "dominant-baseline": "central",
          "text-anchor": s
        };
      if (Id(t)) {
        var u = "",
          f = t.fontStyle,
          c = Ed(t.fontSize);
        if (!parseFloat(c)) return;
        var p = t.fontFamily || Hh,
          h = t.fontWeight;
        u += "font-size:" + c + ";font-family:" + p + ";", f && f !== "normal" && (u += "font-style:" + f + ";"), h && h !== "normal" && (u += "font-weight:" + h + ";"), l.style = u;
      } else l.style = "font: " + n;
      return i.match(/\s/) && (l["xml:space"] = "preserve"), a && (l.x = a), o && (l.y = o), L0(l, r.transform), I0(l, t, r, e), O0(l, r), e.animation && Lu(r, l, e), qe("text", r.id + "", l, void 0, i);
    }
  }
  function P0(r, e) {
    if (r instanceof le) return xE(r, e);
    if (r instanceof We) return MV(r, e);
    if (r instanceof ma) return DV(r, e);
  }
  function EV(r, e, t) {
    var i = r.style;
    if (B_(i)) {
      var n = V_(r),
        a = t.shadowCache,
        o = a[n];
      if (!o) {
        var s = r.getGlobalScale(),
          l = s[0],
          u = s[1];
        if (!l || !u) return;
        var f = i.shadowOffsetX || 0,
          c = i.shadowOffsetY || 0,
          p = i.shadowBlur,
          h = nn(i.shadowColor),
          v = h.opacity,
          d = h.color,
          g = p / 2 / l,
          m = p / 2 / u,
          y = g + " " + m;
        o = t.zrId + "-s" + t.shadowIdx++, t.defs[o] = qe("filter", o, {
          id: o,
          x: "-100%",
          y: "-100%",
          width: "300%",
          height: "300%"
        }, [qe("feDropShadow", "", {
          dx: f / l,
          dy: c / u,
          stdDeviation: y,
          "flood-color": d,
          "flood-opacity": v
        })]), a[n] = o;
      }
      e.filter = Ks(o);
    }
  }
  function R0(r, e, t, i) {
    var n = r[t],
      a,
      o = {
        gradientUnits: n.global ? "userSpaceOnUse" : "objectBoundingBox"
      };
    if (sf(n)) a = "linearGradient", o.x1 = n.x, o.y1 = n.y, o.x2 = n.x2, o.y2 = n.y2;else if (lf(n)) a = "radialGradient", o.cx = G(n.x, .5), o.cy = G(n.y, .5), o.r = G(n.r, .5);else return;
    for (var s = n.colorStops, l = [], u = 0, f = s.length; u < f; ++u) {
      var c = of(s[u].offset) * 100 + "%",
        p = s[u].color,
        h = nn(p),
        v = h.color,
        d = h.opacity,
        g = {
          offset: c
        };
      g["stop-color"] = v, d < 1 && (g["stop-opacity"] = d), l.push(qe("stop", u + "", g));
    }
    var m = qe(a, "", o, l),
      y = Iu(m),
      _ = i.gradientCache,
      x = _[y];
    x || (x = i.zrId + "-g" + i.gradientIdx++, _[y] = x, o.id = x, i.defs[x] = qe(a, x, o, l)), e[t] = Ks(x);
  }
  function N0(r, e, t, i) {
    var n = r.style[t],
      a = r.getBoundingRect(),
      o = {},
      s = n.repeat,
      l = s === "no-repeat",
      u = s === "repeat-x",
      f = s === "repeat-y",
      c;
    if (Mv(n)) {
      var p = n.imageWidth,
        h = n.imageHeight,
        v = void 0,
        d = n.image;
      if (U(d) ? v = d : yE(d) ? v = d.src : _E(d) && (v = d.toDataURL()), typeof Image > "u") {
        var g = "Image width/height must been given explictly in svg-ssr renderer.";
        Le(p, g), Le(h, g);
      } else if (p == null || h == null) {
        var m = function (A, D) {
            if (A) {
              var I = A.elm,
                E = p || D.width,
                O = h || D.height;
              A.tag === "pattern" && (u ? (O = 1, E /= a.width) : f && (E = 1, O /= a.height)), A.attrs.width = E, A.attrs.height = O, I && (I.setAttribute("width", E), I.setAttribute("height", O));
            }
          },
          y = hl(v, null, r, function (A) {
            l || m(b, A), m(c, A);
          });
        y && y.width && y.height && (p = p || y.width, h = h || y.height);
      }
      c = qe("image", "img", {
        href: v,
        width: p,
        height: h
      }), o.width = p, o.height = h;
    } else n.svgElement && (c = Z(n.svgElement), o.width = n.svgWidth, o.height = n.svgHeight);
    if (c) {
      var _, x;
      l ? _ = x = 1 : u ? (x = 1, _ = o.width / a.width) : f ? (_ = 1, x = o.height / a.height) : o.patternUnits = "userSpaceOnUse", _ != null && !isNaN(_) && (o.width = _), x != null && !isNaN(x) && (o.height = x);
      var S = cf(n);
      S && (o.patternTransform = S);
      var b = qe("pattern", "", o, [c]),
        w = Iu(b),
        C = i.patternCache,
        M = C[w];
      M || (M = i.zrId + "-p" + i.patternIdx++, C[w] = M, o.id = M, b = i.defs[M] = qe("pattern", M, o, [c])), e[t] = Ks(M);
    }
  }
  function SE(r, e, t) {
    var i = t.clipPathCache,
      n = t.defs,
      a = i[r.id];
    if (!a) {
      a = t.zrId + "-c" + t.clipPathIdx++;
      var o = {
        id: a
      };
      i[r.id] = a, n[a] = qe("clipPath", a, o, [xE(r, t)]);
    }
    e["clip-path"] = Ks(a);
  }
  function k0(r) {
    return document.createTextNode(r);
  }
  function kn(r, e, t) {
    r.insertBefore(e, t);
  }
  function z0(r, e) {
    r.removeChild(e);
  }
  function U0(r, e) {
    r.appendChild(e);
  }
  function B0(r) {
    return r.parentNode;
  }
  function V0(r) {
    return r.nextSibling;
  }
  function zh(r, e) {
    r.textContent = e;
  }
  var bE = 58,
    OV = 120,
    LV = qe("", "");
  function F0(r) {
    return r === void 0;
  }
  function yi(r) {
    return r !== void 0;
  }
  function PV(r, e, t) {
    for (var i = {}, n = e; n <= t; ++n) {
      var a = r[n].key;
      a !== void 0 && (i[a] = n);
    }
    return i;
  }
  function Ru(r, e) {
    var t = r.key === e.key,
      i = r.tag === e.tag;
    return i && t;
  }
  function Nu(r) {
    var e,
      t = r.children,
      i = r.tag;
    if (yi(i)) {
      var n = r.elm = Nh(i);
      if (Bh(LV, r), P(t)) for (e = 0; e < t.length; ++e) {
        var a = t[e];
        a != null && U0(n, Nu(a));
      } else yi(r.text) && !V(r.text) && U0(n, k0(r.text));
    } else r.elm = k0(r.text);
    return r.elm;
  }
  function TE(r, e, t, i, n) {
    for (; i <= n; ++i) {
      var a = t[i];
      a != null && kn(r, Nu(a), e);
    }
  }
  function Uh(r, e, t, i) {
    for (; t <= i; ++t) {
      var n = e[t];
      if (n != null) if (yi(n.tag)) {
        var a = B0(n.elm);
        z0(a, n.elm);
      } else z0(r, n.elm);
    }
  }
  function Bh(r, e) {
    var t,
      i = e.elm,
      n = r && r.attrs || {},
      a = e.attrs || {};
    if (n !== a) {
      for (t in a) {
        var o = a[t],
          s = n[t];
        s !== o && (o === !0 ? i.setAttribute(t, "") : o === !1 ? i.removeAttribute(t) : t === "style" ? i.style.cssText = o : t.charCodeAt(0) !== OV ? i.setAttribute(t, o) : t === "xmlns:xlink" || t === "xmlns" ? i.setAttributeNS(sE, t, o) : t.charCodeAt(3) === bE ? i.setAttributeNS(lE, t, o) : t.charCodeAt(5) === bE ? i.setAttributeNS(M0, t, o) : i.setAttribute(t, o));
      }
      for (t in n) t in a || i.removeAttribute(t);
    }
  }
  function RV(r, e, t) {
    for (var i = 0, n = 0, a = e.length - 1, o = e[0], s = e[a], l = t.length - 1, u = t[0], f = t[l], c, p, h, v; i <= a && n <= l;) o == null ? o = e[++i] : s == null ? s = e[--a] : u == null ? u = t[++n] : f == null ? f = t[--l] : Ru(o, u) ? (Ls(o, u), o = e[++i], u = t[++n]) : Ru(s, f) ? (Ls(s, f), s = e[--a], f = t[--l]) : Ru(o, f) ? (Ls(o, f), kn(r, o.elm, V0(s.elm)), o = e[++i], f = t[--l]) : Ru(s, u) ? (Ls(s, u), kn(r, s.elm, o.elm), s = e[--a], u = t[++n]) : (F0(c) && (c = PV(e, i, a)), p = c[u.key], F0(p) ? kn(r, Nu(u), o.elm) : (h = e[p], h.tag !== u.tag ? kn(r, Nu(u), o.elm) : (Ls(h, u), e[p] = void 0, kn(r, h.elm, o.elm))), u = t[++n]);
    (i <= a || n <= l) && (i > a ? (v = t[l + 1] == null ? null : t[l + 1].elm, TE(r, v, t, n, l)) : Uh(r, e, i, a));
  }
  function Ls(r, e) {
    var t = e.elm = r.elm,
      i = r.children,
      n = e.children;
    r !== e && (Bh(r, e), F0(e.text) ? yi(i) && yi(n) ? i !== n && RV(t, i, n) : yi(n) ? (yi(r.text) && zh(t, ""), TE(t, null, n, 0, n.length - 1)) : yi(i) ? Uh(t, i, 0, i.length - 1) : yi(r.text) && zh(t, "") : r.text !== e.text && (yi(i) && Uh(t, i, 0, i.length - 1), zh(t, e.text)));
  }
  function H0(r, e) {
    if (Ru(r, e)) Ls(r, e);else {
      var t = r.elm,
        i = B0(t);
      Nu(e), i !== null && (kn(i, e.elm, V0(t)), Uh(i, [r], 0, 0));
    }
    return e;
  }
  var NV = 0,
    kV = function () {
      function r(e, t, i) {
        if (this.type = "svg", this.configLayer = zV("configLayer"), this.storage = t, this._opts = i = R({}, i), this.root = e, this._id = "zr" + NV++, this._oldVNode = E0(i.width, i.height), e && !i.ssr) {
          var n = this._viewport = document.createElement("div");
          n.style.cssText = "position:relative;overflow:hidden";
          var a = this._svgDom = this._oldVNode.elm = Nh("svg");
          Bh(null, this._oldVNode), n.appendChild(a), e.appendChild(n);
        }
        this.resize(i.width, i.height);
      }
      return r.prototype.getType = function () {
        return this.type;
      }, r.prototype.getViewportRoot = function () {
        return this._viewport;
      }, r.prototype.getViewportRootOffset = function () {
        var e = this.getViewportRoot();
        if (e) return {
          offsetLeft: e.offsetLeft || 0,
          offsetTop: e.offsetTop || 0
        };
      }, r.prototype.getSvgDom = function () {
        return this._svgDom;
      }, r.prototype.refresh = function () {
        if (this.root) {
          var e = this.renderToVNode({
            willUpdate: !0
          });
          e.attrs.style = "position:absolute;left:0;top:0;user-select:none", H0(this._oldVNode, e), this._oldVNode = e;
        }
      }, r.prototype.renderOneToVNode = function (e) {
        return P0(e, Ou(this._id));
      }, r.prototype.renderToVNode = function (e) {
        e = e || {};
        var t = this.storage.getDisplayList(!0),
          i = this._width,
          n = this._height,
          a = Ou(this._id);
        a.animation = e.animation, a.willUpdate = e.willUpdate, a.compress = e.compress, a.emphasis = e.emphasis, a.ssr = this._opts.ssr;
        var o = [],
          s = this._bgVNode = UV(i, n, this._backgroundColor, a);
        s && o.push(s);
        var l = e.compress ? null : this._mainVNode = qe("g", "main", {}, []);
        this._paintList(t, a, l ? l.children : o), l && o.push(l);
        var u = k(ne(a.defs), function (p) {
          return a.defs[p];
        });
        if (u.length && o.push(qe("defs", "defs", {}, u)), e.animation) {
          var f = uE(a.cssNodes, a.cssAnims, {
            newline: !0
          });
          if (f) {
            var c = qe("style", "stl", {}, [], f);
            o.push(c);
          }
        }
        return E0(i, n, o, e.useViewBox);
      }, r.prototype.renderToString = function (e) {
        return e = e || {}, Iu(this.renderToVNode({
          animation: G(e.cssAnimation, !0),
          emphasis: G(e.cssEmphasis, !0),
          willUpdate: !1,
          compress: !0,
          useViewBox: G(e.useViewBox, !0)
        }), {
          newline: !0
        });
      }, r.prototype.setBackgroundColor = function (e) {
        this._backgroundColor = e;
      }, r.prototype.getSvgRoot = function () {
        return this._mainVNode && this._mainVNode.elm;
      }, r.prototype._paintList = function (e, t, i) {
        for (var n = e.length, a = [], o = 0, s, l, u = 0, f = 0; f < n; f++) {
          var c = e[f];
          if (!c.invisible) {
            var p = c.__clipPaths,
              h = p && p.length || 0,
              v = l && l.length || 0,
              d = void 0;
            for (d = Math.max(h - 1, v - 1); d >= 0 && !(p && l && p[d] === l[d]); d--);
            for (var g = v - 1; g > d; g--) o--, s = a[o - 1];
            for (var m = d + 1; m < h; m++) {
              var y = {};
              SE(p[m], y, t);
              var _ = qe("g", "clip-g-" + u++, y, []);
              (s ? s.children : i).push(_), a[o++] = _, s = _;
            }
            l = p;
            var x = P0(c, t);
            x && (s ? s.children : i).push(x);
          }
        }
      }, r.prototype.resize = function (e, t) {
        var i = this._opts,
          n = this.root,
          a = this._viewport;
        if (e != null && (i.width = e), t != null && (i.height = t), n && a && (a.style.display = "none", e = ag(n, 0, i), t = ag(n, 1, i), a.style.display = ""), this._width !== e || this._height !== t) {
          if (this._width = e, this._height = t, a) {
            var o = a.style;
            o.width = e + "px", o.height = t + "px";
          }
          if (qs(this._backgroundColor)) this.refresh();else {
            var s = this._svgDom;
            s && (s.setAttribute("width", e), s.setAttribute("height", t));
            var l = this._bgVNode && this._bgVNode.elm;
            l && (l.setAttribute("width", e), l.setAttribute("height", t));
          }
        }
      }, r.prototype.getWidth = function () {
        return this._width;
      }, r.prototype.getHeight = function () {
        return this._height;
      }, r.prototype.dispose = function () {
        this.root && (this.root.innerHTML = ""), this._svgDom = this._viewport = this.storage = this._oldVNode = this._bgVNode = this._mainVNode = null;
      }, r.prototype.clear = function () {
        this._svgDom && (this._svgDom.innerHTML = null), this._oldVNode = null;
      }, r.prototype.toDataURL = function (e) {
        var t = this.renderToString(),
          i = "data:image/svg+xml;";
        return e ? (t = F_(t), t && i + "base64," + t) : i + "charset=UTF-8," + encodeURIComponent(t);
      }, r;
    }();
  function zV(r) {
    return function () {};
  }
  function UV(r, e, t, i) {
    var n;
    if (t && t !== "none") if (n = qe("rect", "bg", {
      width: r,
      height: e,
      x: "0",
      y: "0"
    }), uf(t)) R0({
      fill: t
    }, n.attrs, "fill", i);else if (qs(t)) N0({
      style: {
        fill: t
      },
      dirty: De,
      getBoundingRect: function () {
        return {
          width: r,
          height: e
        };
      }
    }, n.attrs, "fill", i);else {
      var a = nn(t),
        o = a.color,
        s = a.opacity;
      n.attrs.fill = o, s < 1 && (n.attrs["fill-opacity"] = s);
    }
    return n;
  }
  var wE = kV;
  function G0(r) {
    r.registerPainter("svg", wE);
  }
  tt([yy, Ey, Gy, jy, i0, c0, m0, x0, b0, G0]);
  globalThis.CopilotECharts = fy;
