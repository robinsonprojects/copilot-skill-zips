function iN(r) {
    r.overallReset(r.ecModel, r.api, r.payload);
  }
  function nN(r) {
    return r.dirtyOnOverallProgress && aN;
  }
  function aN() {
    this.agent.dirty(), this.getDownstream().dirty();
  }
  function oN() {
    this.agent && this.agent.dirty();
  }
  function sN(r) {
    return r.plan ? r.plan(r.model, r.ecModel, r.api, r.payload) : null;
  }
  function lN(r) {
    r.useClearVisual && r.data.clearAllVisual();
    var e = r.resetDefines = Re(r.reset(r.model, r.ecModel, r.api, r.payload));
    return e.length > 1 ? k(e, function (t, i) {
      return o1(i);
    }) : uN;
  }
  var uN = o1(0);
  function o1(r) {
    return function (e, t) {
      var i = t.data,
        n = t.resetDefines[r];
      if (n && n.dataEach) for (var a = e.start; a < e.end; a++) n.dataEach(i, a);else n && n.progress && n.progress(e, i);
    };
  }
  function fN(r) {
    return r.data.count();
  }
  function cN(r) {
    ep = null;
    try {
      r(Hl, s1);
    } catch {}
    return ep;
  }
  var Hl = {},
    s1 = {},
    ep;
  l1(Hl, Bc);
  l1(s1, Ff);
  Hl.eachSeriesByType = Hl.eachRawSeriesByType = function (r) {
    ep = r;
  };
  Hl.eachComponent = function (r) {
    r.mainType === "series" && r.subType && (ep = r.subType);
  };
  function l1(r, e) {
    for (var t in e.prototype) r[t] = De;
  }
  var tg = rN;
  var q = F.darkColor,
    u1 = q.background,
    Gl = function () {
      return {
        axisLine: {
          lineStyle: {
            color: q.axisLine
          }
        },
        splitLine: {
          lineStyle: {
            color: q.axisSplitLine
          }
        },
        splitArea: {
          areaStyle: {
            color: [q.backgroundTint, q.backgroundTransparent]
          }
        },
        minorSplitLine: {
          lineStyle: {
            color: q.axisMinorSplitLine
          }
        },
        axisLabel: {
          color: q.axisLabel
        },
        axisName: {}
      };
    },
    f1 = {
      label: {
        color: q.secondary
      },
      itemStyle: {
        borderColor: q.borderTint
      },
      dividerLineStyle: {
        color: q.border
      }
    },
    c1 = {
      darkMode: !0,
      color: q.theme,
      backgroundColor: u1,
      axisPointer: {
        lineStyle: {
          color: q.border
        },
        crossStyle: {
          color: q.borderShade
        },
        label: {
          color: q.tertiary
        }
      },
      legend: {
        textStyle: {
          color: q.secondary
        },
        pageTextStyle: {
          color: q.tertiary
        }
      },
      textStyle: {
        color: q.secondary
      },
      title: {
        textStyle: {
          color: q.primary
        },
        subtextStyle: {
          color: q.quaternary
        }
      },
      toolbox: {
        iconStyle: {
          borderColor: q.accent50
        },
        feature: {
          dataView: {
            backgroundColor: u1,
            textColor: q.primary,
            textareaColor: q.background,
            textareaBorderColor: q.border,
            buttonColor: q.accent50,
            buttonTextColor: q.neutral00
          }
        }
      },
      tooltip: {
        backgroundColor: q.neutral20,
        defaultBorderColor: q.border,
        textStyle: {
          color: q.tertiary
        }
      },
      dataZoom: {
        borderColor: q.accent10,
        textStyle: {
          color: q.tertiary
        },
        brushStyle: {
          color: q.backgroundTint
        },
        handleStyle: {
          color: q.neutral00,
          borderColor: q.accent20
        },
        moveHandleStyle: {
          color: q.accent40
        },
        emphasis: {
          handleStyle: {
            borderColor: q.accent50
          }
        },
        dataBackground: {
          lineStyle: {
            color: q.accent30
          },
          areaStyle: {
            color: q.accent20
          }
        },
        selectedDataBackground: {
          lineStyle: {
            color: q.accent50
          },
          areaStyle: {
            color: q.accent30
          }
        }
      },
      visualMap: {
        textStyle: {
          color: q.secondary
        },
        handleStyle: {
          borderColor: q.neutral30
        }
      },
      timeline: {
        lineStyle: {
          color: q.accent10
        },
        label: {
          color: q.tertiary
        },
        controlStyle: {
          color: q.accent30,
          borderColor: q.accent30
        }
      },
      calendar: {
        itemStyle: {
          color: q.neutral00,
          borderColor: q.neutral20
        },
        dayLabel: {
          color: q.tertiary
        },
        monthLabel: {
          color: q.secondary
        },
        yearLabel: {
          color: q.secondary
        }
      },
      matrix: {
        x: f1,
        y: f1,
        backgroundColor: {
          borderColor: q.axisLine
        },
        body: {
          itemStyle: {
            borderColor: q.borderTint
          }
        }
      },
      timeAxis: Gl(),
      logAxis: Gl(),
      valueAxis: Gl(),
      categoryAxis: Gl(),
      line: {
        symbol: "circle"
      },
      graph: {
        color: q.theme
      },
      gauge: {
        title: {
          color: q.secondary
        },
        axisLine: {
          lineStyle: {
            color: [[1, q.neutral05]]
          }
        },
        axisLabel: {
          color: q.axisLabel
        },
        detail: {
          color: q.primary
        }
      },
      candlestick: {
        itemStyle: {
          color: "#f64e56",
          color0: "#54ea92",
          borderColor: "#f64e56",
          borderColor0: "#54ea92"
        }
      },
      funnel: {
        itemStyle: {
          borderColor: q.background
        }
      },
      radar: function () {
        var r = Gl();
        return r.axisName = {
          color: q.axisLabel
        }, r.axisLine.lineStyle.color = q.neutral20, r;
      }(),
      treemap: {
        breadcrumb: {
          itemStyle: {
            color: q.neutral20,
            textStyle: {
              color: q.secondary
            }
          },
          emphasis: {
            itemStyle: {
              color: q.neutral30
            }
          }
        }
      },
      sunburst: {
        itemStyle: {
          borderColor: q.background
        }
      },
      map: {
        itemStyle: {
          borderColor: q.border,
          areaColor: q.neutral10
        },
        label: {
          color: q.tertiary
        },
        emphasis: {
          label: {
            color: q.primary
          },
          itemStyle: {
            areaColor: q.highlight
          }
        },
        select: {
          label: {
            color: q.primary
          },
          itemStyle: {
            areaColor: q.highlight
          }
        }
      },
      geo: {
        itemStyle: {
          borderColor: q.border,
          areaColor: q.neutral10
        },
        emphasis: {
          label: {
            color: q.primary
          },
          itemStyle: {
            areaColor: q.highlight
          }
        },
        select: {
          label: {
            color: q.primary
          },
          itemStyle: {
            color: q.highlight
          }
        }
      }
    };
  c1.categoryAxis.splitLine.show = !1;
  var p1 = c1;
  var h1 = function () {
    function r() {}
    return r.prototype.normalizeQuery = function (e) {
      var t = {},
        i = {},
        n = {};
      if (U(e)) {
        var a = Xt(e);
        t.mainType = a.main || null, t.subType = a.sub || null;
      } else {
        var o = ["Index", "Name", "Id"],
          s = {
            name: 1,
            dataIndex: 1,
            dataType: 1
          };
        T(e, function (l, u) {
          for (var f = !1, c = 0; c < o.length; c++) {
            var p = o[c],
              h = u.lastIndexOf(p);
            if (h > 0 && h === u.length - p.length) {
              var v = u.slice(0, h);
              v !== "data" && (t.mainType = v, t[p.toLowerCase()] = l, f = !0);
            }
          }
          s.hasOwnProperty(u) && (i[u] = l, f = !0), f || (n[u] = l);
        });
      }
      return {
        cptQuery: t,
        dataQuery: i,
        otherQuery: n
      };
    }, r.prototype.filter = function (e, t) {
      var i = this.eventInfo;
      if (!i) return !0;
      var n = i.targetEl,
        a = i.packedEvent,
        o = i.model,
        s = i.view;
      if (!o || !s) return !0;
      var l = t.cptQuery,
        u = t.dataQuery;
      return f(l, o, "mainType") && f(l, o, "subType") && f(l, o, "index", "componentIndex") && f(l, o, "name") && f(l, o, "id") && f(u, a, "name") && f(u, a, "dataIndex") && f(u, a, "dataType") && (!s.filterForExposedEvent || s.filterForExposedEvent(e, t.otherQuery, n, a));
      function f(c, p, h, v) {
        return c[h] == null || p[v || h] === c[h];
      }
    }, r.prototype.afterTrigger = function () {
      this.eventInfo = null;
    }, r;
  }();
  var rg = ["symbol", "symbolSize", "symbolRotate", "symbolOffset"],
    v1 = rg.concat(["symbolKeepAspect"]),
    d1 = {
      createOnAllSeries: !0,
      performRawSeries: !0,
      reset: function (r, e) {
        var t = r.getData();
        if (r.legendIcon && t.setVisual("legendIcon", r.legendIcon), !r.hasSymbolVisual) return;
        for (var i = {}, n = {}, a = !1, o = 0; o < rg.length; o++) {
          var s = rg[o],
            l = r.get(s);
          Y(l) ? (a = !0, n[s] = l) : i[s] = l;
        }
        if (i.symbol = i.symbol || r.defaultSymbol, t.setVisual(R({
          legendIcon: r.legendIcon || i.symbol,
          symbolKeepAspect: r.get("symbolKeepAspect")
        }, i)), e.isSeriesFiltered(r)) return;
        var u = ne(n);
        function f(c, p) {
          for (var h = r.getRawValue(p), v = r.getDataParams(p), d = 0; d < u.length; d++) {
            var g = u[d];
            c.setItemVisual(p, g, n[g](h, v));
          }
        }
        return {
          dataEach: a ? f : null
        };
      }
    },
    m1 = {
      createOnAllSeries: !0,
      performRawSeries: !0,
      reset: function (r, e) {
        if (!r.hasSymbolVisual || e.isSeriesFiltered(r)) return;
        var t = r.getData();
        function i(n, a) {
          for (var o = n.getItemModel(a), s = 0; s < v1.length; s++) {
            var l = v1[s],
              u = o.getShallow(l, !0);
            u != null && n.setItemVisual(a, l, u);
          }
        }
        return {
          dataEach: t.hasItemOption ? i : null
        };
      }
    };
  function tp(r, e, t) {
    switch (t) {
      case "color":
        var i = r.getItemVisual(e, "style");
        return i[r.getVisual("drawType")];
      case "opacity":
        return r.getItemVisual(e, "style").opacity;
      case "symbol":
      case "symbolSize":
      case "liftZ":
        return r.getItemVisual(e, t);
      default:
    }
  }
  function rp(r, e) {
    switch (e) {
      case "color":
        var t = r.getVisual("style");
        return t[r.getVisual("drawType")];
      case "opacity":
        return r.getVisual("style").opacity;
      case "symbol":
      case "symbolSize":
      case "liftZ":
        return r.getVisual(e);
      default:
    }
  }
  function g1(r, e, t, i) {
    switch (t) {
      case "color":
        var n = r.ensureUniqueItemVisual(e, "style");
        n[r.getVisual("drawType")] = i, r.setItemVisual(e, "colorFromPalette", !1);
        break;
      case "opacity":
        r.ensureUniqueItemVisual(e, "style").opacity = i;
        break;
      case "symbol":
      case "symbolSize":
      case "liftZ":
        r.setItemVisual(e, t, i);
        break;
      default:
    }
  }
  function ss(r, e, t, i, n) {
    var a = r + e;
    t.isSilent(a) || i.eachComponent({
      mainType: "series",
      subType: "pie"
    }, function (o) {
      for (var s = o.seriesIndex, l = o.option.selectedMap, u = n.selected, f = 0; f < u.length; f++) if (u[f].seriesIndex === s) {
        var c = o.getData(),
          p = xr(c, n.fromActionPayload);
        t.trigger(a, {
          type: a,
          seriesId: o.id,
          name: P(p) ? c.getName(p[0]) : c.getName(p),
          selected: U(l) ? l : R({}, l)
        });
      }
    });
  }
  function y1(r, e, t) {
    r.on("selectchanged", function (i) {
      var n = t.getModel();
      i.isFromClick ? (ss("map", "selectchanged", e, n, i), ss("pie", "selectchanged", e, n, i)) : i.fromAction === "select" ? (ss("map", "selected", e, n, i), ss("pie", "selected", e, n, i)) : i.fromAction === "unselect" && (ss("map", "unselected", e, n, i), ss("pie", "unselected", e, n, i));
    });
  }
  function Hi(r, e, t) {
    for (var i; r && !(e(r) && (i = r, t));) r = r.__hostTarget || r.parent;
    return i;
  }
  var pN = new _t(),
    cr = pN;
  var _1 = {};
  function x1(r, e) {
    _1[r] = e;
  }
  function ig(r) {
    return _1[r];
  }
  var hN = {};
  function ip(r, e) {
    hN[r] = e;
  }
  var np = te();
  function S1(r) {
    np(r).prepare = {};
  }
  function b1(r) {
    np(r).fullUpdate = {};
  }
  function ap(r) {
    return np(r).prepare;
  }
  function Wa(r) {
    return np(r).fullUpdate;
  }
  var vN = Math.round(Math.random() * 9),
    dN = typeof Object.defineProperty == "function",
    mN = function () {
      function r() {
        this._id = "__ec_inner_" + vN++;
      }
      return r.prototype.get = function (e) {
        return this._guard(e)[this._id];
      }, r.prototype.set = function (e, t) {
        var i = this._guard(e);
        return dN ? Object.defineProperty(i, this._id, {
          value: t,
          enumerable: !1,
          configurable: !0
        }) : i[this._id] = t, this;
      }, r.prototype.delete = function (e) {
        return this.has(e) ? (delete this._guard(e)[this._id], !0) : !1;
      }, r.prototype.has = function (e) {
        return !!this._guard(e)[this._id];
      }, r.prototype._guard = function (e) {
        if (e !== Object(e)) throw TypeError("Value of WeakMap is not a non-null object.");
        return e;
      }, r;
    }(),
    T1 = mN;
  var gN = le.extend({
      type: "triangle",
      shape: {
        cx: 0,
        cy: 0,
        width: 0,
        height: 0
      },
      buildPath: function (r, e) {
        var t = e.cx,
          i = e.cy,
          n = e.width / 2,
          a = e.height / 2;
        r.moveTo(t, i - a), r.lineTo(t + n, i + a), r.lineTo(t - n, i + a), r.closePath();
      }
    }),
    yN = le.extend({
      type: "diamond",
      shape: {
        cx: 0,
        cy: 0,
        width: 0,
        height: 0
      },
      buildPath: function (r, e) {
        var t = e.cx,
          i = e.cy,
          n = e.width / 2,
          a = e.height / 2;
        r.moveTo(t, i - a), r.lineTo(t + n, i), r.lineTo(t, i + a), r.lineTo(t - n, i), r.closePath();
      }
    }),
    _N = le.extend({
      type: "pin",
      shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      buildPath: function (r, e) {
        var t = e.x,
          i = e.y,
          n = e.width / 5 * 3,
          a = Math.max(n, e.height),
          o = n / 2,
          s = o * o / (a - o),
          l = i - a + o + s,
          u = Math.asin(s / o),
          f = Math.cos(u) * o,
          c = Math.sin(u),
          p = Math.cos(u),
          h = o * .6,
          v = o * .7;
        r.moveTo(t - f, l + s), r.arc(t, l, o, Math.PI - u, Math.PI * 2 + u), r.bezierCurveTo(t + f - c * h, l + s + p * h, t, i - v, t, i), r.bezierCurveTo(t, i - v, t - f + c * h, l + s + p * h, t - f, l + s), r.closePath();
      }
    }),
    xN = le.extend({
      type: "arrow",
      shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      buildPath: function (r, e) {
        var t = e.height,
          i = e.width,
          n = e.x,
          a = e.y,
          o = i / 3 * 2;
        r.moveTo(n, a), r.lineTo(n + o, a + t), r.lineTo(n, a + t / 4 * 3), r.lineTo(n - o, a + t), r.lineTo(n, a), r.closePath();
      }
    }),
    SN = {
      line: sr,
      rect: fe,
      roundRect: fe,
      square: fe,
      circle: _a,
      diamond: yN,
      pin: _N,
      arrow: xN,
      triangle: gN
    },
    bN = {
      line: function (r, e, t, i, n) {
        n.x1 = r, n.y1 = e + i / 2, n.x2 = r + t, n.y2 = e + i / 2;
      },
      rect: function (r, e, t, i, n) {
        n.x = r, n.y = e, n.width = t, n.height = i;
      },
      roundRect: function (r, e, t, i, n) {
        n.x = r, n.y = e, n.width = t, n.height = i, n.r = Math.min(t, i) / 4;
      },
      square: function (r, e, t, i, n) {
        var a = Math.min(t, i);
        n.x = r, n.y = e, n.width = a, n.height = a;
      },
      circle: function (r, e, t, i, n) {
        n.cx = r + t / 2, n.cy = e + i / 2, n.r = Math.min(t, i) / 2;
      },
      diamond: function (r, e, t, i, n) {
        n.cx = r + t / 2, n.cy = e + i / 2, n.width = t, n.height = i;
      },
      pin: function (r, e, t, i, n) {
        n.x = r + t / 2, n.y = e + i / 2, n.width = t, n.height = i;
      },
      arrow: function (r, e, t, i, n) {
        n.x = r + t / 2, n.y = e + i / 2, n.width = t, n.height = i;
      },
      triangle: function (r, e, t, i, n) {
        n.cx = r + t / 2, n.cy = e + i / 2, n.width = t, n.height = i;
      }
    },
    Wl = {};
  T(SN, function (r, e) {
    Wl[e] = new r();
  });
  var TN = le.extend({
    type: "symbol",
    shape: {
      symbolType: "",
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    calculateTextPosition: function (r, e, t) {
      var i = na(r, e, t),
        n = this.shape;
      return n && n.symbolType === "pin" && e.position === "inside" && (i.y = t.y + t.height * .4), i;
    },
    buildPath: function (r, e, t) {
      var i = e.symbolType;
      if (i !== "none") {
        var n = Wl[i];
        n || (i = "rect", n = Wl[i]), bN[i](e.x, e.y, e.width, e.height, n.shape), n.buildPath(r, n.shape, t);
      }
    }
  });
  function wN(r, e) {
    if (this.type !== "image") {
      var t = this.style;
      this.__isEmptyBrush ? (t.stroke = r, t.fill = e || F.color.neutral00, t.lineWidth = 2) : this.shape.symbolType === "line" ? t.stroke = r : t.fill = r, this.markRedraw();
    }
  }
  function et(r, e, t, i, n, a, o) {
    var s = r.indexOf("empty") === 0;
    s && (r = r.substr(5, 1).toLowerCase() + r.substr(6));
    var l;
    return r.indexOf("image://") === 0 ? l = Ol(r.slice(8), new oe(e, t, i, n), o ? "center" : "cover") : r.indexOf("path://") === 0 ? l = Ho(r.slice(7), {}, new oe(e, t, i, n), o ? "center" : "cover") : l = new TN({
      shape: {
        symbolType: r,
        x: e,
        y: t,
        width: i,
        height: n
      }
    }), l.__isEmptyBrush = s, l.setColor = wN, a && l.setColor(a), l;
  }
  function w1(r) {
    return P(r) || (r = [+r, +r]), [r[0] || 0, r[1] || 0];
  }
  function op(r, e) {
    if (r != null) return P(r) || (r = [r, r]), [ze(r[0], e[0]) || 0, ze(G(r[1], r[0]), e[1]) || 0];
  }
  function Ya(r) {
    return isFinite(r);
  }
  function CN(r, e, t) {
    var i = e.x == null ? 0 : e.x,
      n = e.x2 == null ? 1 : e.x2,
      a = e.y == null ? 0 : e.y,
      o = e.y2 == null ? 0 : e.y2;
    e.global || (i = i * t.width + t.x, n = n * t.width + t.x, a = a * t.height + t.y, o = o * t.height + t.y), i = Ya(i) ? i : 0, n = Ya(n) ? n : 1, a = Ya(a) ? a : 0, o = Ya(o) ? o : 0;
    var s = r.createLinearGradient(i, a, n, o);
    return s;
  }
  function AN(r, e, t) {
    var i = t.width,
      n = t.height,
      a = Math.min(i, n),
      o = e.x == null ? .5 : e.x,
      s = e.y == null ? .5 : e.y,
      l = e.r == null ? .5 : e.r;
    e.global || (o = o * i + t.x, s = s * n + t.y, l = l * a), o = Ya(o) ? o : .5, s = Ya(s) ? s : .5, l = l >= 0 && Ya(l) ? l : .5;
    var u = r.createRadialGradient(o, s, 0, o, s, l);
    return u;
  }
  function ng(r, e, t) {
    for (var i = e.type === "radial" ? AN(r, e, t) : CN(r, e, t), n = e.colorStops, a = 0; a < n.length; a++) i.addColorStop(n[a].offset, n[a].color);
    return i;
  }
  function C1(r, e) {
    if (r === e || !r && !e) return !1;
    if (!r || !e || r.length !== e.length) return !0;
    for (var t = 0; t < r.length; t++) if (r[t] !== e[t]) return !0;
    return !1;
  }
  function sp(r) {
    return parseInt(r, 10);
  }
  function ag(r, e, t) {
    var i = ["width", "height"][e],
      n = ["clientWidth", "clientHeight"][e],
      a = ["paddingLeft", "paddingTop"][e],
      o = ["paddingRight", "paddingBottom"][e];
    if (t[i] != null && t[i] !== "auto") return parseFloat(t[i]);
    var s = document.defaultView.getComputedStyle(r);
    return (r[n] || sp(s[i]) || sp(r.style[i])) - (sp(s[a]) || 0) - (sp(s[o]) || 0) || 0;
  }
  function MN(r, e) {
    return !r || r === "solid" || !(e > 0) ? null : r === "dashed" ? [4 * e, 2 * e] : r === "dotted" ? [e] : ce(r) ? [r] : P(r) ? r : null;
  }
  function Yl(r) {
    var e = r.style,
      t = e.lineDash && e.lineWidth > 0 && MN(e.lineDash, e.lineWidth),
      i = e.lineDashOffset;
    if (t) {
      var n = e.strokeNoScale && r.getLineScale ? r.getLineScale() : 1;
      n && n !== 1 && (t = k(t, function (a) {
        return a / n;
      }), i /= n);
    }
    return [t, i];
  }
  var DN = new Ot(!0);
  function lp(r) {
    var e = r.stroke;
    return !(e == null || e === "none" || !(r.lineWidth > 0));
  }
  function A1(r) {
    return typeof r == "string" && r !== "none";
  }
  function up(r) {
    var e = r.fill;
    return e != null && e !== "none";
  }
  function M1(r, e) {
    if (e.fillOpacity != null && e.fillOpacity !== 1) {
      var t = r.globalAlpha;
      r.globalAlpha = e.fillOpacity * e.opacity, r.fill(), r.globalAlpha = t;
    } else r.fill();
  }
  function D1(r, e) {
    if (e.strokeOpacity != null && e.strokeOpacity !== 1) {
      var t = r.globalAlpha;
      r.globalAlpha = e.strokeOpacity * e.opacity, r.stroke(), r.globalAlpha = t;
    } else r.stroke();
  }
  function E1(r, e, t) {
    var i = hl(e.image, e.__image, t);
    if (Po(i)) {
      var n = r.createPattern(i, e.repeat || "repeat");
      if (typeof DOMMatrix == "function" && n && n.setTransform) {
        var a = new DOMMatrix();
        a.translateSelf(e.x || 0, e.y || 0), a.rotateSelf(0, 0, (e.rotation || 0) * Hn), a.scaleSelf(e.scaleX || 1, e.scaleY || 1), n.setTransform(a);
      }
      return n;
    }
  }
  function EN(r, e, t, i, n) {
    var a,
      o = lp(t),
      s = up(t),
      l = t.strokePercent,
      u = l < 1,
      f = !e.path;
    (!e.silent || u) && f && e.createPathProxy();
    var c = e.path || DN,
      p = e.__dirty;
    if (!i) {
      var h = t.fill,
        v = t.stroke,
        d = s && !!h.colorStops,
        g = o && !!v.colorStops,
        m = s && !!h.image,
        y = o && !!v.image,
        _ = void 0,
        x = void 0,
        S = void 0,
        b = void 0,
        w = void 0;
      (d || g) && (w = e.getBoundingRect()), d && (_ = p ? ng(r, h, w) : e.__canvasFillGradient, e.__canvasFillGradient = _), g && (x = p ? ng(r, v, w) : e.__canvasStrokeGradient, e.__canvasStrokeGradient = x), m && (S = p || !e.__canvasFillPattern ? E1(r, h, e) : e.__canvasFillPattern, e.__canvasFillPattern = S), y && (b = p || !e.__canvasStrokePattern ? E1(r, v, e) : e.__canvasStrokePattern, e.__canvasStrokePattern = b), d ? r.fillStyle = _ : m && (S ? r.fillStyle = S : s = !1), g ? r.strokeStyle = x : y && (b ? r.strokeStyle = b : o = !1);
    }
    var C = e.getGlobalScale();
    c.setScale(C[0], C[1], e.segmentIgnoreThreshold);
    var M, A;
    r.setLineDash && t.lineDash && (a = Yl(e), M = a[0], A = a[1]);
    var D = !0;
    (f || p & Ji) && (c.setDPR(r.dpr), u ? c.setContext(null) : (c.setContext(r), D = !1), c.reset(), e.buildPath(c, e.shape, i), c.toStatic(), e.pathUpdated()), D && c.rebuildPath(r, u ? l : 1), M && (r.setLineDash(M), r.lineDashOffset = A), i ? (n.batchFill = s, n.batchStroke = o) : t.strokeFirst ? (o && D1(r, t), s && M1(r, t)) : (s && M1(r, t), o && D1(r, t)), M && r.setLineDash([]);
  }
  function IN(r, e, t) {
    var i = e.__image = hl(t.image, e.__image, e, e.onload);
    if (!(!i || !Po(i))) {
      var n = t.x || 0,
        a = t.y || 0,
        o = e.getWidth(),
        s = e.getHeight(),
        l = i.width / i.height;
      if (o == null && s != null ? o = s * l : s == null && o != null ? s = o / l : o == null && s == null && (o = i.width, s = i.height), t.sWidth && t.sHeight) {
        var u = t.sx || 0,
          f = t.sy || 0;
        r.drawImage(i, u, f, t.sWidth, t.sHeight, n, a, o, s);
      } else if (t.sx && t.sy) {
        var u = t.sx,
          f = t.sy,
          c = o - u,
          p = s - f;
        r.drawImage(i, u, f, c, p, n, a, o, s);
      } else r.drawImage(i, n, a, o, s);
    }
  }
  function ON(r, e, t) {
    var i,
      n = t.text;
    if (n != null && (n += ""), n) {
      r.font = t.font || Ut, r.textAlign = t.textAlign, r.textBaseline = t.textBaseline;
      var a = void 0,
        o = void 0;
      r.setLineDash && t.lineDash && (i = Yl(e), a = i[0], o = i[1]), a && (r.setLineDash(a), r.lineDashOffset = o), t.strokeFirst ? (lp(t) && r.strokeText(n, t.x, t.y), up(t) && r.fillText(n, t.x, t.y)) : (up(t) && r.fillText(n, t.x, t.y), lp(t) && r.strokeText(n, t.x, t.y)), a && r.setLineDash([]);
    }
  }
  var I1 = ["shadowBlur", "shadowOffsetX", "shadowOffsetY"],
    O1 = [["lineCap", "butt"], ["lineJoin", "miter"], ["miterLimit", 10]];
  function z1(r, e, t, i, n) {
    var a = !1;
    if (!i && (t = t || {}, e === t)) return !1;
    if (i || e.opacity !== t.opacity) {
      kt(r, n), a = !0;
      var o = Math.max(Math.min(e.opacity, 1), 0);
      r.globalAlpha = isNaN(o) ? ii.opacity : o;
    }
    (i || e.blend !== t.blend) && (a || (kt(r, n), a = !0), r.globalCompositeOperation = e.blend || ii.blend);
    for (var s = 0; s < I1.length; s++) {
      var l = I1[s];
      (i || e[l] !== t[l]) && (a || (kt(r, n), a = !0), r[l] = r.dpr * (e[l] || 0));
    }
    return (i || e.shadowColor !== t.shadowColor) && (a || (kt(r, n), a = !0), r.shadowColor = e.shadowColor || ii.shadowColor), a;
  }
  function L1(r, e, t, i, n) {
    var a = e.style,
      o = i ? null : t && t.style || {};
    if (a === o) return !1;
    var s = z1(r, a, o, i, n);
    if ((i || a.fill !== o.fill) && (s || (kt(r, n), s = !0), A1(a.fill) && (r.fillStyle = a.fill)), (i || a.stroke !== o.stroke) && (s || (kt(r, n), s = !0), A1(a.stroke) && (r.strokeStyle = a.stroke)), (i || a.opacity !== o.opacity) && (s || (kt(r, n), s = !0), r.globalAlpha = a.opacity == null ? 1 : a.opacity), e.hasStroke()) {
      var l = a.lineWidth,
        u = l / (a.strokeNoScale && e.getLineScale ? e.getLineScale() : 1);
      r.lineWidth !== u && (s || (kt(r, n), s = !0), r.lineWidth = u);
    }
    for (var f = 0; f < O1.length; f++) {
      var c = O1[f],
        p = c[0];
      (i || a[p] !== o[p]) && (s || (kt(r, n), s = !0), r[p] = a[p] || c[1]);
    }
    return s;
  }
  function LN(r, e, t, i, n) {
    return z1(r, e.style, t && t.style, i, n);
  }
  function U1(r, e) {
    var t = e.transform,
      i = r.dpr || 1;
    t ? r.setTransform(i * t[0], i * t[1], i * t[2], i * t[3], i * t[4], i * t[5]) : r.setTransform(i, 0, 0, i, 0, 0);
  }
  function PN(r, e, t) {
    for (var i = !1, n = 0; n < r.length; n++) {
      var a = r[n];
      i = i || a.isZeroArea(), U1(e, a), e.beginPath(), a.buildPath(e, a.shape), e.clip();
    }
    t.allClipped = i;
  }
  function RN(r, e) {
    return r && e ? r[0] !== e[0] || r[1] !== e[1] || r[2] !== e[2] || r[3] !== e[3] || r[4] !== e[4] || r[5] !== e[5] : !(!r && !e);
  }
  var P1 = 1,
    R1 = 2,
    N1 = 3,
    k1 = 4;
  function NN(r) {
    var e = up(r),
      t = lp(r);
    return !(r.lineDash || !(+e ^ +t) || e && typeof r.fill != "string" || t && typeof r.stroke != "string" || r.strokePercent < 1 || r.strokeOpacity < 1 || r.fillOpacity < 1);
  }
  function kt(r, e) {
    e.batchFill && (e.batchFill = !1, r.fill()), e.batchStroke && (e.batchStroke = !1, r.stroke());
  }
  function fp(r, e) {
    var t = {
      inHover: !1,
      viewWidth: 0,
      viewHeight: 0,
      beforeBrushParam: {}
    };
    og(r, e, t), sg(r, t);
  }
  function og(r, e, t) {
    var i = e.transform;
    if (!e.shouldBePainted(t.viewWidth, t.viewHeight, !1, !1)) {
      e.__dirty &= ~Ct, e.__isRendered = !1;
      return;
    }
    var n = e.__clipPaths,
      a = t.prevElClipPaths,
      o = e.style,
      s = !1,
      l = !1;
    if ((!a || C1(n, a)) && (a && (kt(r, t), r.restore(), l = s = !0, t.prevElClipPaths = null, t.allClipped = !1, t.prevEl = null), n && n.length && (kt(r, t), r.save(), PN(n, r, t), s = !0, t.prevElClipPaths = n)), t.allClipped) {
      e.__dirty &= ~Ct, e.__isRendered = !1;
      return;
    }
    e.beforeBrush && e.beforeBrush(t.beforeBrushParam), e.innerBeforeBrush();
    var u = t.prevEl;
    u || (l = s = !0);
    var f = e instanceof le && e.autoBatch && NN(o);
    s || RN(i, u.transform) ? (kt(r, t), U1(r, e)) : f || kt(r, t), e instanceof le ? (t.lastDrawType !== P1 && (l = !0, t.lastDrawType = P1), L1(r, e, u, l, t), (!f || !t.batchFill && !t.batchStroke) && r.beginPath(), EN(r, e, o, f, t)) : e instanceof ma ? (t.lastDrawType !== N1 && (l = !0, t.lastDrawType = N1), L1(r, e, u, l, t), ON(r, e, o)) : e instanceof We ? (t.lastDrawType !== R1 && (l = !0, t.lastDrawType = R1), LN(r, e, u, l, t), IN(r, e, o)) : e.getTemporalDisplayables && (t.lastDrawType !== k1 && (l = !0, t.lastDrawType = k1), kN(r, e, t)), e.innerAfterBrush(), e.afterBrush && (f && kt(r, t), e.afterBrush()), t.prevEl = e, e.__dirty = 0, e.__isRendered = !0;
  }
  function sg(r, e) {
    kt(r, e), e.prevElClipPaths && r.restore();
  }
  function kN(r, e, t) {
    var i = e.getDisplayables(),
      n = e.getTemporalDisplayables();
    r.save();
    var a = {
        prevElClipPaths: null,
        prevEl: null,
        allClipped: !1,
        viewWidth: t.viewWidth,
        viewHeight: t.viewHeight,
        inHover: t.inHover,
        beforeBrushParam: {}
      },
      o,
      s;
    for (o = e.getCursor(), s = i.length; o < s; o++) {
      var l = i[o];
      l.beforeBrush && l.beforeBrush(t.beforeBrushParam), l.innerBeforeBrush(), og(r, l, a), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
    }
    sg(r, a);
    for (var u = 0, f = n.length; u < f; u++) {
      var l = n[u];
      l.beforeBrush && l.beforeBrush(t.beforeBrushParam), l.innerBeforeBrush(), og(r, l, a), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
    }
    sg(r, a), e.clearTemporalDisplayables(), e.notClear = !0, r.restore();
  }
  var lg = new T1(),
    B1 = new Qr(100),
    V1 = ["symbol", "symbolSize", "symbolKeepAspect", "color", "backgroundColor", "dashArrayX", "dashArrayY", "maxTileWidth", "maxTileHeight"];
  function Xl(r, e) {
    if (r === "none") return null;
    var t = e.getDevicePixelRatio(),
      i = e.getZr(),
      n = i.painter.type === "svg";
    r.dirty && lg.delete(r);
    var a = lg.get(r);
    if (a) return a;
    var o = ie(r, {
      symbol: "rect",
      symbolSize: 1,
      symbolKeepAspect: !0,
      color: "rgba(0, 0, 0, 0.2)",
      backgroundColor: null,
      dashArrayX: 5,
      dashArrayY: 5,
      rotation: 0,
      maxTileWidth: 512,
      maxTileHeight: 512
    });
    o.backgroundColor === "none" && (o.backgroundColor = null);
    var s = {
      repeat: "repeat"
    };
    return l(s), s.rotation = o.rotation, s.scaleX = s.scaleY = n ? 1 : 1 / t, lg.set(r, s), r.dirty = !1, s;
    function l(u) {
      for (var f = [t], c = !0, p = 0; p < V1.length; ++p) {
        var h = o[V1[p]];
        if (h != null && !P(h) && !U(h) && !ce(h) && typeof h != "boolean") {
          c = !1;
          break;
        }
        f.push(h);
      }
      var v;
      if (c) {
        v = f.join(",") + (n ? "-svg" : "");
        var d = B1.get(v);
        d && (n ? u.svgElement = d : u.image = d);
      }
      var g = H1(o.dashArrayX),
        m = zN(o.dashArrayY),
        y = F1(o.symbol),
        _ = UN(g),
        x = G1(m),
        S = !n && He.createCanvas(),
        b = n && {
          tag: "g",
          attrs: {},
          key: "dcl",
          children: []
        },
        w = M(),
        C;
      S && (S.width = w.width * t, S.height = w.height * t, C = S.getContext("2d")), A(), c && B1.put(v, S || b), u.image = S, u.svgElement = b, u.svgWidth = w.width, u.svgHeight = w.height;
      function M() {
        for (var D = 1, I = 0, E = _.length; I < E; ++I) D = ed(D, _[I]);
        for (var O = 1, I = 0, E = y.length; I < E; ++I) O = ed(O, y[I].length);
        D *= O;
        var N = x * _.length * y.length;
        if (0) var z;
        return {
          width: Math.max(1, Math.min(D, o.maxTileWidth)),
          height: Math.max(1, Math.min(N, o.maxTileHeight))
        };
      }
      function A() {
        C && (C.clearRect(0, 0, S.width, S.height), o.backgroundColor && (C.fillStyle = o.backgroundColor, C.fillRect(0, 0, S.width, S.height)));
        for (var D = 0, I = 0; I < m.length; ++I) D += m[I];
        if (D <= 0) return;
        for (var E = -x, O = 0, N = 0, z = 0; E < w.height;) {
          if (O % 2 === 0) {
            for (var X = N / 2 % y.length, B = 0, K = 0, j = 0; B < w.width * 2;) {
              for (var Q = 0, I = 0; I < g[z].length; ++I) Q += g[z][I];
              if (Q <= 0) break;
              if (K % 2 === 0) {
                var $ = (1 - o.symbolSize) * .5,
                  re = B + g[z][K] * $,
                  J = E + m[O] * $,
                  de = g[z][K] * o.symbolSize,
                  _e = m[O] * o.symbolSize,
                  yt = j / 2 % y[X].length;
                Tt(re, J, de, _e, y[X][yt]);
              }
              B += g[z][K], ++j, ++K, K === g[z].length && (K = 0);
            }
            ++z, z === g.length && (z = 0);
          }
          E += m[O], ++N, ++O, O === m.length && (O = 0);
        }
        function Tt(Me, Fe, pe, xe, Pr) {
          var lt = n ? 1 : t,
            Ps = et(Pr, Me * lt, Fe * lt, pe * lt, xe * lt, o.color, o.symbolKeepAspect);
          if (n) {
            var zn = i.painter.renderOneToVNode(Ps);
            zn && b.children.push(zn);
          } else fp(C, Ps);
        }
      }
    }
  }
  function F1(r) {
    if (!r || r.length === 0) return [["rect"]];
    if (U(r)) return [[r]];
    for (var e = !0, t = 0; t < r.length; ++t) if (!U(r[t])) {
      e = !1;
      break;
    }
    if (e) return F1([r]);
    for (var i = [], t = 0; t < r.length; ++t) U(r[t]) ? i.push([r[t]]) : i.push(r[t]);
    return i;
  }
  function H1(r) {
    if (!r || r.length === 0) return [[0, 0]];
    if (ce(r)) {
      var e = Math.ceil(r);
      return [[e, e]];
    }
    for (var t = !0, i = 0; i < r.length; ++i) if (!ce(r[i])) {
      t = !1;
      break;
    }
    if (t) return H1([r]);
    for (var n = [], i = 0; i < r.length; ++i) if (ce(r[i])) {
      var e = Math.ceil(r[i]);
      n.push([e, e]);
    } else {
      var e = k(r[i], function (s) {
        return Math.ceil(s);
      });
      e.length % 2 === 1 ? n.push(e.concat(e)) : n.push(e);
    }
    return n;
  }
  function zN(r) {
    if (!r || typeof r == "object" && r.length === 0) return [0, 0];
    if (ce(r)) {
      var e = Math.ceil(r);
      return [e, e];
    }
    var t = k(r, function (i) {
      return Math.ceil(i);
    });
    return r.length % 2 ? t.concat(t) : t;
  }
  function UN(r) {
    return k(r, function (e) {
      return G1(e);
    });
  }
  function G1(r) {
    for (var e = 0, t = 0; t < r.length; ++t) e += r[t];
    return r.length % 2 === 1 ? e * 2 : e;
  }
  var W1 = un(BN);
  function BN(r, e) {
    r.eachRawSeries(function (t) {
      if (!r.isSeriesFiltered(t)) {
        var i = t.getData();
        i.hasItemVisual() && i.each(function (o) {
          var s = i.getItemVisual(o, "decal");
          if (s) {
            var l = i.ensureUniqueItemVisual(o, "style");
            l.decal = Xl(s, e);
          }
        });
        var n = i.getVisual("decal");
        if (n) {
          var a = i.getVisual("style");
          a.decal = Xl(n, e);
        }
      }
    });
  }
  var VN = "6.1.0",
    FN = {
      zrender: "6.1.0"
    },
    HN = 1,
    GN = 800,
    WN = 900,
    YN = 920,
    XN = 1e3,
    ZN = 2e3,
    Y1 = 5e3,
    ew = 1e3,
    qN = 1100,
    xg = 2e3,
    tw = 3e3,
    KN = 4e3,
    _p = 4500,
    jN = 4600,
    QN = 5e3,
    JN = 6e3,
    rw = 7e3,
    Sg = {
      PROCESSOR: {
        SERIES_FILTER: GN,
        AXIS_STATISTICS: YN,
        FILTER: XN,
        STATISTIC: Y1,
        STATISTICS: Y1
      },
      VISUAL: {
        LAYOUT: ew,
        PROGRESSIVE_LAYOUT: qN,
        GLOBAL: xg,
        CHART: tw,
        POST_CHART_LAYOUT: jN,
        COMPONENT: KN,
        BRUSH: QN,
        CHART_ITEM: _p,
        ARIA: JN,
        DECAL: rw
      }
    },
    st = "__flagInMainProcess",
    cp = "__mainProcessVersion",
    gt = "__pendingUpdate",
    ug = "__needsUpdateStatus",
    X1 = /^[a-zA-Z0-9_]+$/,
    fg = "__connectUpdateStatus",
    Z1 = 0,
    $N = 1,
    e2 = 2;
  function iw(r) {
    return function () {
      for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
      if (this.isDisposed()) {
        this.id;
        return;
      }
      return aw(this, r, e);
    };
  }
  function nw(r) {
    return function () {
      for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
      return aw(this, r, e);
    };
  }
  function aw(r, e, t) {
    return t[0] = t[0] && t[0].toLowerCase(), _t.prototype[e].apply(r, t);
  }
  var ow = function (r) {
      L(e, r);
      function e() {
        return r !== null && r.apply(this, arguments) || this;
      }
      return e;
    }(_t),
    sw = ow.prototype;
  sw.on = nw("on");
  sw.off = nw("off");
  var Xa,
    cg,
    pp,
    Gi,
    hp,
    pg,
    hg,
    ls,
    us,
    q1,
    K1,
    vg,
    j1,
    vp,
    Q1,
    lw,
    Ir,
    J1,
    fs,
    dp = function (r) {
      L(e, r);
      function e(t, i, n) {
        var a = r.call(this, new h1()) || this;
        a._chartsViews = [], a._chartsMap = {}, a._componentsViews = [], a._componentsMap = {}, a._pendingActions = [], n = n || {}, a.__v_skip = !0, a._dom = t;
        var o = "canvas",
          s = "auto",
          l = !1;
        if (a[cp] = 1, 0) var u;
        n.ssr && Qv(function (h) {
          var v = ve(h),
            d = v.dataIndex;
          if (d != null) {
            var g = H();
            return g.set("series_index", v.seriesIndex), g.set("data_index", d), v.ssrType && g.set("ssr_type", v.ssrType), g;
          }
        });
        var f = a._zr = wf(t, {
          renderer: n.renderer || o,
          devicePixelRatio: n.devicePixelRatio,
          width: n.width,
          height: n.height,
          ssr: n.ssr,
          useDirtyRect: G(n.useDirtyRect, l),
          useCoarsePointer: G(n.useCoarsePointer, s),
          pointerSize: n.pointerSize
        });
        a._ssr = n.ssr, a._throttledZrFlush = Ha(W(f.flush, f), 17), a._updateTheme(i), a._locale = kb(n.locale || vc), a._coordSysMgr = new Sn();
        var c = a._api = Q1(a);
        function p(h, v) {
          return h.__prio - v.__prio;
        }
        return jn(gp, p), jn(gg, p), a._scheduler = new tg(a, c, gg, gp), a._messageCenter = new ow(), a._initEvents(), a.resize = W(a.resize, a), f.animation.on("frame", a._onframe, a), q1(f, a), K1(f, a), Fn(a), a;
      }
      return e.prototype._onframe = function () {
        if (!this._disposed) {
          var t = this._scheduler,
            i = this._model,
            n = this._api;
          if (J1(this), this[gt]) {
            var a = this[gt].silent;
            this[st] = !0, fs(this);
            try {
              Xa(this), Gi.update.call(this, null, this[gt].updateParams);
            } catch (l) {
              throw this[st] = !1, this[gt] = null, l;
            }
            this._zr.flush(), this[st] = !1, this[gt] = null, ls.call(this, a), us.call(this, a);
          } else if (t.unfinished) {
            var o = HN;
            do {
              t.unfinished = !1;
              var s = He.getTime();
              t.performSeriesTasks(i), t.performDataProcessorTasks(i), pg(this, i), t.performVisualTasks(i), vp(this, this._model, n, "remain", {}), o -= He.getTime() - s;
            } while (o > 0 && t.unfinished);
            t.unfinished || this._zr.flush();
          }
        }
      }, e.prototype.getDom = function () {
        return this._dom;
      }, e.prototype.getId = function () {
        return this.id;
      }, e.prototype.getZr = function () {
        return this._zr;
      }, e.prototype.isSSR = function () {
        return this._ssr;
      }, e.prototype.setOption = function (t, i, n) {
        if (!this[st]) {
          if (this._disposed) {
            this.id;
            return;
          }
          var a, o, s;
          if (V(i) && (n = i.lazyUpdate, a = i.silent, o = i.replaceMerge, s = i.transition, i = i.notMerge), this[st] = !0, fs(this), !this._model || i) {
            var l = new hT(this._api),
              u = this._theme,
              f = this._model = new Bc();
            f.scheduler = this._scheduler, f.ssr = this._ssr, f.init(null, null, null, u, this._locale, l);
          }
          this._model.setOption(t, {
            replaceMerge: o
          }, yg);
          var c = {
            seriesTransition: s,
            optionChanged: !0
          };
          if (n) this[gt] = {
            silent: a,
            updateParams: c
          }, this[st] = !1, this.getZr().wakeUp();else {
            try {
              Xa(this), Gi.update.call(this, null, c);
            } catch (p) {
              throw this[gt] = null, this[st] = !1, p;
            }
            this._ssr || this._zr.flush(), this[gt] = null, this[st] = !1, ls.call(this, a), us.call(this, a);
          }
        }
      }, e.prototype.setTheme = function (t, i) {
        if (!this[st]) {
          if (this._disposed) {
            this.id;
            return;
          }
          var n = this._model;
          if (n) {
            var a = i && i.silent,
              o = null;
            this[gt] && (a == null && (a = this[gt].silent), o = this[gt].updateParams, this[gt] = null), this[st] = !0, fs(this);
            try {
              this._updateTheme(t), n.setTheme(this._theme), Xa(this), Gi.update.call(this, {
                type: "setTheme"
              }, o);
            } catch (s) {
              throw this[st] = !1, s;
            }
            this[st] = !1, ls.call(this, a), us.call(this, a);
          }
        }
      }, e.prototype._updateTheme = function (t) {
        U(t) && (t = uw[t]), t && (t = Z(t), t && Vc(t, !0), this._theme = t);
      }, e.prototype.getModel = function () {
        return this._model;
      }, e.prototype.getOption = function () {
        return this._model && this._model.getOption();
      }, e.prototype.getWidth = function () {
        return this._zr.getWidth();
      }, e.prototype.getHeight = function () {
        return this._zr.getHeight();
      }, e.prototype.getDevicePixelRatio = function () {
        return this._zr.painter.dpr || se.hasGlobalWindow && window.devicePixelRatio || 1;
      }, e.prototype.getRenderedCanvas = function (t) {
        return this.renderToCanvas(t);
      }, e.prototype.renderToCanvas = function (t) {
        t = t || {};
        var i = this._zr.painter;
        return i.getRenderedCanvas({
          backgroundColor: t.backgroundColor || this._model.get("backgroundColor"),
          pixelRatio: t.pixelRatio || this.getDevicePixelRatio()
        });
      }, e.prototype.renderToSVGString = function (t) {
        t = t || {};
        var i = this._zr.painter;
        return i.renderToString({
          useViewBox: t.useViewBox
        });
      }, e.prototype.getSvgDataURL = function () {
        var t = this._zr,
          i = t.storage.getDisplayList();
        return T(i, function (n) {
          n.stopAnimation(null, !0);
        }), t.painter.toDataURL();
      }, e.prototype.getDataURL = function (t) {
        if (this._disposed) {
          this.id;
          return;
        }
        t = t || {};
        var i = t.excludeComponents,
          n = this._model,
          a = [],
          o = this;
        T(i, function (l) {
          n.eachComponent({
            mainType: l
          }, function (u) {
            var f = o._componentsMap[u.__viewId];
            f.group.ignore || (a.push(f), f.group.ignore = !0);
          });
        });
        var s = this._zr.painter.getType() === "svg" ? this.getSvgDataURL() : this.renderToCanvas(t).toDataURL("image/" + (t && t.type || "png"));
        return T(a, function (l) {
          l.group.ignore = !1;
        }), s;
      }, e.prototype.getConnectedDataURL = function (t) {
        if (this._disposed) {
          this.id;
          return;
        }
        var i = t.type === "svg",
          n = this.group,
          a = Math.min,
          o = Math.max,
          s = 1 / 0;
        if (yp[n]) {
          var l = s,
            u = s,
            f = -s,
            c = -s,
            p = [],
            h = t && t.pixelRatio || this.getDevicePixelRatio();
          T(Za, function (_, x) {
            if (_.group === n) {
              var S = i ? _.getZr().painter.getSvgDom().innerHTML : _.renderToCanvas(Z(t)),
                b = _.getDom().getBoundingClientRect();
              l = a(b.left, l), u = a(b.top, u), f = o(b.right, f), c = o(b.bottom, c), p.push({
                dom: S,
                left: b.left,
                top: b.top
              });
            }
          }), l *= h, u *= h, f *= h, c *= h;
          var v = f - l,
            d = c - u,
            g = He.createCanvas(),
            m = wf(g, {
              renderer: i ? "svg" : "canvas"
            });
          if (m.resize({
            width: v,
            height: d
          }), i) {
            var y = "";
            return T(p, function (_) {
              var x = _.left - l,
                S = _.top - u;
              y += '<g transform="translate(' + x + "," + S + ')">' + _.dom + "</g>";
            }), m.painter.getSvgRoot().innerHTML = y, t.connectedBackgroundColor && m.painter.setBackgroundColor(t.connectedBackgroundColor), m.refreshImmediately(), m.painter.toDataURL();
          } else return t.connectedBackgroundColor && m.add(new fe({
            shape: {
              x: 0,
              y: 0,
              width: v,
              height: d
            },
            style: {
              fill: t.connectedBackgroundColor
            }
          })), T(p, function (_) {
            var x = new We({
              style: {
                x: _.left * h - l,
                y: _.top * h - u,
                image: _.dom
              }
            });
            m.add(x);
          }), m.refreshImmediately(), g.toDataURL("image/" + (t && t.type || "png"));
        } else return this.getDataURL(t);
      }, e.prototype.convertToPixel = function (t, i, n) {
        return hp(this, "convertToPixel", t, i, n);
      }, e.prototype.convertToLayout = function (t, i, n) {
        return hp(this, "convertToLayout", t, i, n);
      }, e.prototype.convertFromPixel = function (t, i, n) {
        return hp(this, "convertFromPixel", t, i, n);
      }, e.prototype.containPixel = function (t, i) {
        if (this._disposed) {
          this.id;
          return;
        }
        var n = this._model,
          a,
          o = Ef(n, t);
        return T(o, function (s, l) {
          l.indexOf("Models") >= 0 && T(s, function (u) {
            var f = u.coordinateSystem;
            if (f && f.containPoint) a = a || !!f.containPoint(i);else if (l === "seriesModels") {
              var c = this._chartsMap[u.__viewId];
              c && c.containPoint && (a = a || c.containPoint(i, u));
            }
          }, this);
        }, this), !!a;
      }, e.prototype.getVisual = function (t, i) {
        var n = this._model,
          a = Ef(n, t, {
            defaultMainType: "series"
          }),
          o = a.seriesModel,
          s = o.getData(),
          l = a.hasOwnProperty("dataIndexInside") ? a.dataIndexInside : a.hasOwnProperty("dataIndex") ? s.indexOfRawIndex(a.dataIndex) : null;
        return l != null ? tp(s, l, i) : rp(s, i);
      }, e.prototype.getViewOfComponentModel = function (t) {
        return this._componentsMap[t.__viewId];
      }, e.prototype.getViewOfSeriesModel = function (t) {
        return this._chartsMap[t.__viewId];
      }, e.prototype._initEvents = function () {
        var t = this;
        T(t2, function (n) {
          var a = function (o) {
            var s = t.getModel(),
              l = o.target,
              u,
              f = n === "globalout";
            if (f ? u = {} : l && Hi(l, function (d) {
              var g = ve(d);
              if (g && g.dataIndex != null) {
                var m = g.dataModel || s.getSeriesByIndex(g.seriesIndex);
                return u = m && m.getDataParams(g.dataIndex, g.dataType, l) || {}, !0;
              } else if (g.eventData) return u = R({}, g.eventData), !0;
            }, !0), u) {
              var c = u.componentType,
                p = u.componentIndex;
              (c === "markLine" || c === "markPoint" || c === "markArea") && (c = "series", p = u.seriesIndex);
              var h = c && p != null && s.getComponent(c, p),
                v = h && t[h.mainType === "series" ? "_chartsMap" : "_componentsMap"][h.__viewId];
              u.event = o, u.type = n, t._$eventProcessor.eventInfo = {
                targetEl: l,
                packedEvent: u,
                model: h,
                view: v
              }, t.trigger(n, u);
            }
          };
          a.zrEventfulCallAtLast = !0, t._zr.on(n, a, t);
        });
        var i = this._messageCenter;
        T(mg, function (n, a) {
          i.on(a, function (o) {
            t.trigger(a, o);
          });
        }), y1(i, this, this._api);
      }, e.prototype.isDisposed = function () {
        return this._disposed;
      }, e.prototype.clear = function () {
        if (this._disposed) {
          this.id;
          return;
        }
        this.setOption({
          series: []
        }, !0);
      }, e.prototype.dispose = function () {
        if (this._disposed) {
          this.id;
          return;
        }
        this._disposed = !0;
        var t = this.getDom();
        t && nd(this.getDom(), Tg, "");
        var i = this,
          n = i._api,
          a = i._model;
        T(i._componentsViews, function (o) {
          o.dispose(a, n);
        }), T(i._chartsViews, function (o) {
          o.dispose(a, n);
        }), i._zr.dispose(), i._dom = i._model = i._chartsMap = i._componentsMap = i._chartsViews = i._componentsViews = i._scheduler = i._api = i._zr = i._throttledZrFlush = i._theme = i._coordSysMgr = i._messageCenter = null, delete Za[i.id];
      }, e.prototype.resize = function (t) {
        if (!this[st]) {
          if (this._disposed) {
            this.id;
            return;
          }
          this._zr.resize(t);
          var i = this._model;
          if (this._loadingFX && this._loadingFX.resize(), !!i) {
            var n = i.resetOption("media"),
              a = t && t.silent;
            this[gt] && (a == null && (a = this[gt].silent), n = !0, this[gt] = null), this[st] = !0, fs(this);
            try {
              n && Xa(this), Gi.update.call(this, {
                type: "resize",
                animation: R({
                  duration: 0
                }, t && t.animation)
              });
            } catch (o) {
              throw this[st] = !1, o;
            }
            this[st] = !1, ls.call(this, a), us.call(this, a);
          }
        }
      }, e.prototype.showLoading = function (t, i) {
        if (this._disposed) {
          this.id;
          return;
        }
        if (V(t) && (i = t, t = ""), t = t || "default", this.hideLoading(), !!_g[t]) {
          var n = _g[t](this._api, i),
            a = this._zr;
          this._loadingFX = n, a.add(n);
        }
      }, e.prototype.hideLoading = function () {
        if (this._disposed) {
          this.id;
          return;
        }
        this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null;
      }, e.prototype.makeActionFromEvent = function (t) {
        var i = R({}, t);
        return i.type = dg[t.type], i;
      }, e.prototype.dispatchAction = function (t, i) {
        if (this._disposed) {
          this.id;
          return;
        }
        if (V(i) || (i = {
          silent: !!i
        }), !!mp[t.type] && this._model) {
          if (this[st]) {
            this._pendingActions.push(t);
            return;
          }
          var n = i.silent;
          hg.call(this, t, n);
          var a = i.flush;
          a ? this._zr.flush() : a !== !1 && se.browser.weChat && this._throttledZrFlush(), ls.call(this, n), us.call(this, n);
        }
      }, e.prototype.updateLabelLayout = function () {
        cr.trigger("series:layoutlabels", this._model, this._api, {
          updatedSeries: []
        });
      }, e.prototype.appendData = function (t) {
        if (this._disposed) {
          this.id;
          return;
        }
        var i = t.seriesIndex,
          n = this.getModel(),
          a = n.getSeriesByIndex(i);
        a.appendData(t), this._scheduler.unfinished = !0, this.getZr().wakeUp();
      }, e.internalField = function () {
        Xa = function (c) {
          S1(c._model);
          var p = c._scheduler;
          p.restorePipelines(c._zr, c._model), p.prepareStageTasks(), cg(c, !0), cg(c, !1), p.plan();
        }, cg = function (c, p) {
          for (var h = c._model, v = c._scheduler, d = p ? c._componentsViews : c._chartsViews, g = p ? c._componentsMap : c._chartsMap, m = c._zr, y = c._api, _ = 0; _ < d.length; _++) d[_].__alive = !1;
          p ? h.eachComponent(function (b, w) {
            b !== "series" && x(w);
          }) : h.eachSeries(x);
          function x(b) {
            var w = b.__requireNewView;
            b.__requireNewView = !1;
            var C = "_ec_" + b.id + "_" + b.type,
              M = !w && g[C];
            if (!M) {
              var A = Xt(b.type),
                D = p ? Ve.getClass(A.main, A.sub) : ct.getClass(A.sub);
              M = new D(), M.init(h, y), g[C] = M, d.push(M), m.add(M.group);
            }
            b.__viewId = M.__id = C, M.__alive = !0, M.__model = b, M.group.__ecComponentInfo = {
              mainType: b.mainType,
              index: b.componentIndex
            }, !p && v.prepareView(M, b, h, y);
          }
          for (var _ = 0; _ < d.length;) {
            var S = d[_];
            S.__alive ? _++ : (!p && S.renderTask.dispose(), m.remove(S.group), S.dispose(h, y), d.splice(_, 1), g[S.__id] === S && delete g[S.__id], S.__id = S.group.__ecComponentInfo = null);
          }
        }, pp = function (c, p, h, v, d) {
          var g = c._model;
          if (g.setUpdatePayload(h), !v) {
            T([].concat(c._componentsViews).concat(c._chartsViews), x);
            return;
          }
          var m = Mx(h, v, d),
            y = h.excludeSeriesId,
            _;
          y != null && (_ = H(), T(Re(y), function (S) {
            var b = Yt(S, null);
            b != null && _.set(b, !0);
          })), g && g.eachComponent(m, function (S) {
            var b = _ && _.get(S.id) != null;
            if (!b) if (Wd(h)) {
              if (S instanceof bt) h.type === mn && !h.notBlur && !S.get(["emphasis", "disabled"]) && zS(S, h, c._api);else {
                var w = Xf(S.mainType, S.componentIndex, h.name, c._api),
                  C = w.focusSelf,
                  M = w.dispatchers;
                h.type === mn && C && !h.notBlur && Hf(S.mainType, S.componentIndex, c._api), M && T(M, function (A) {
                  h.type === mn ? ga(A) : ya(A);
                });
              }
            } else qf(h) && S instanceof bt && (VS(S, h, c._api), Gd(S), Ir(c));
          }, c), g && g.eachComponent(m, function (S) {
            var b = _ && _.get(S.id) != null;
            b || x(c[v === "series" ? "_chartsMap" : "_componentsMap"][S.__viewId]);
          }, c);
          function x(S) {
            S && S.__alive && S[p] && S[p](S.__model, g, c._api, h);
          }
        }, Gi = {
          prepareAndUpdate: function (c) {
            Xa(this), Gi.update.call(this, c, c && {
              optionChanged: c.newOption != null
            });
          },
          update: function (c, p) {
            var h = this._model,
              v = this._api,
              d = this._zr,
              g = this._coordSysMgr,
              m = this._scheduler;
            if (h) {
              b1(h), h.setUpdatePayload(c), m.restoreData(h, c), m.performSeriesTasks(h), g.create(h, v), cr.trigger("coordsys:aftercreate", h, v), m.performDataProcessorTasks(h, c), pg(this, h), g.update(h, v), i(h), m.performVisualTasks(h, c);
              var y = h.get("backgroundColor") || "transparent";
              d.setBackgroundColor(y);
              var _ = h.get("darkMode");
              _ != null && _ !== "auto" && d.setDarkMode(_), vg(this, h, v, c, p), cr.trigger("afterupdate", h, v);
            }
          },
          updateTransform: function (c) {
            var p = this,
              h = p._model,
              v = p._api;
            if (h) {
              h.setUpdatePayload(c);
              var d = [];
              h.eachComponent(function (m, y) {
                if (m !== Bf) {
                  var _ = p.getViewOfComponentModel(y);
                  if (_ && _.__alive) if (_.updateTransform) {
                    var x = _.updateTransform(y, h, v, c);
                    x && x.update && d.push(_);
                  } else d.push(_);
                }
              });
              var g = H();
              h.eachSeries(function (m) {
                var y = p._chartsMap[m.__viewId],
                  _ = m.pipelineContext;
                if (y.updateTransform && !_.progressiveRender) {
                  var x = y.updateTransform(m, h, v, c);
                  x && x.update && g.set(m.uid, 1);
                } else g.set(m.uid, 1);
              }), p._scheduler.performVisualTasks(h, c, {
                setDirty: !0,
                dirtyMap: g
              }), vp(p, h, v, c, {}, g), cr.trigger("afterupdate", h, v);
            }
          },
          updateView: function (c) {
            var p = this._model;
            p && (p.setUpdatePayload(c), ct.markUpdateMethod(c, "updateView"), i(p), this._scheduler.performVisualTasks(p, c, {
              setDirty: !0
            }), vg(this, p, this._api, c, {}), cr.trigger("afterupdate", p, this._api));
          },
          updateVisual: function (c) {
            var p = this,
              h = this._model;
            h && (h.setUpdatePayload(c), h.eachSeries(function (v) {
              v.getData().clearAllVisual();
            }), ct.markUpdateMethod(c, "updateVisual"), i(h), this._scheduler.performVisualTasks(h, c, {
              visualType: "visual",
              setDirty: !0
            }), h.eachComponent(function (v, d) {
              if (v !== "series") {
                var g = p.getViewOfComponentModel(d);
                g && g.__alive && g.updateVisual(d, h, p._api, c);
              }
            }), h.eachSeries(function (v) {
              var d = p._chartsMap[v.__viewId];
              d.updateVisual(v, h, p._api, c);
            }), cr.trigger("afterupdate", h, this._api));
          },
          updateLayout: function (c) {
            Gi.update.call(this, c);
          }
        };
        function t(c, p, h, v, d) {
          if (c._disposed) {
            c.id;
            return;
          }
          for (var g = c._model, m = c._coordSysMgr.getCoordinateSystems(), y, _ = Ef(g, h), x = 0; x < m.length; x++) {
            var S = m[x];
            if (S[p] && (y = S[p](g, _, v, d)) != null) return y;
          }
        }
        hp = t, pg = function (c, p) {
          var h = c._chartsMap,
            v = c._scheduler;
          p.eachSeries(function (d) {
            v.updateStreamModes(d, h[d.__viewId]);
          });
        }, hg = function (c, p) {
          var h = this,
            v = this.getModel(),
            d = c.type,
            g = c.escapeConnect,
            m = mp[d],
            y = (m.update || "update").split(":"),
            _ = y.pop(),
            x = y[0] != null && Xt(y[0]);
          this[st] = !0, fs(this);
          var S = [c],
            b = !1;
          c.batch && (b = !0, S = k(c.batch, function (z) {
            return z = ie(R({}, z), c), z.batch = null, z;
          }));
          var w = [],
            C,
            M = [],
            A = m.nonRefinedEventType,
            D = qf(c),
            I = Wd(c);
          if (I && Hd(this._api), T(S, function (z) {
            var X = m.action(z, v, h._api);
            if (m.refineEvent ? M.push(X) : C = X, C = C || R({}, z), C.type = A, w.push(C), I) {
              var B = cl(c),
                K = B.queryOptionMap,
                j = B.mainTypeSpecified,
                Q = j ? K.keys()[0] : "series";
              pp(h, _, z, Q), Ir(h);
            } else D ? (pp(h, _, z, "series"), Ir(h)) : x && pp(h, _, z, x.main, x.sub);
          }), _ !== "none" && !I && !D && !x) try {
            this[gt] ? (Xa(this), Gi.update.call(this, c), this[gt] = null) : Gi[_].call(this, c);
          } catch (z) {
            throw this[st] = !1, z;
          }
          if (b ? C = {
            type: A,
            escapeConnect: g,
            batch: w
          } : C = w[0], this[st] = !1, !p) {
            var E = void 0;
            if (m.refineEvent) {
              var O = m.refineEvent(M, c, v, this._api).eventContent;
              Le(V(O)), E = ie({
                type: m.refinedEventType
              }, O), E.fromAction = c.type, E.fromActionPayload = c, E.escapeConnect = !0;
            }
            var N = this._messageCenter;
            N.trigger(C.type, C), E && N.trigger(E.type, E);
          }
        }, ls = function (c) {
          for (var p = this._pendingActions; p.length;) {
            var h = p.shift();
            hg.call(this, h, c);
          }
        }, us = function (c) {
          !c && this.trigger("updated");
        }, q1 = function (c, p) {
          c.on("rendered", function (h) {
            p.trigger("rendered", h), c.animation.isFinished() && !p[gt] && !p._scheduler.unfinished && !p._pendingActions.length ? p.trigger("finished") : c.refresh();
          });
        }, K1 = function (c, p) {
          c.on("mouseover", function (h) {
            var v = h.target,
              d = Hi(v, Tl);
            d && (US(d, h, p._api), Ir(p));
          }).on("mouseout", function (h) {
            var v = h.target,
              d = Hi(v, Tl);
            d && (BS(d, h, p._api), Ir(p));
          }).on("click", function (h) {
            var v = h.target,
              d = Hi(v, function (y) {
                return ve(y).dataIndex != null;
              }, !0);
            if (d) {
              var g = d.selected ? "unselect" : "select",
                m = ve(d);
              p._api.dispatchAction({
                type: g,
                dataType: m.dataType,
                dataIndexInside: m.dataIndex,
                seriesIndex: m.seriesIndex,
                isFromClick: !0
              });
            }
          });
        };
        function i(c) {
          c.clearColorPalette(), c.eachSeries(function (p) {
            p.clearColorPalette();
          });
        }
        function n(c) {
          var p = [],
            h = [],
            v = !1;
          if (c.eachComponent(function (y, _) {
            var x = _.get("zlevel") || 0,
              S = _.get("z") || 0,
              b = _.getZLevelKey();
            v = v || !!b, (y === "series" ? h : p).push({
              zlevel: x,
              z: S,
              idx: _.componentIndex,
              type: y,
              key: b
            });
          }), v) {
            var d = p.concat(h),
              g,
              m;
            jn(d, function (y, _) {
              return y.zlevel === _.zlevel ? y.z - _.z : y.zlevel - _.zlevel;
            }), T(d, function (y) {
              var _ = c.getComponent(y.type, y.idx),
                x = y.zlevel,
                S = y.key;
              g != null && (x = Math.max(g, x)), S ? (x === g && S !== m && x++, m = S) : m && (x === g && x++, m = ""), g = x, _.setZLevel(x);
            });
          }
        }
        vg = function (c, p, h, v, d) {
          n(p), j1(c, p, h, v, d), T(c._chartsViews, function (g) {
            g.__alive = !1;
          }), vp(c, p, h, v, d), T(c._chartsViews, function (g) {
            g.__alive || g.remove(p, h);
          });
        }, j1 = function (c, p, h, v, d, g) {
          T(g || c._componentsViews, function (m) {
            var y = m.__model;
            u(y, m), m.render(y, p, h, v), l(y, m), f(y, m);
          });
        }, vp = function (c, p, h, v, d, g) {
          var m = c._scheduler;
          d = R(d || {}, {
            updatedSeries: p.getSeries()
          }), cr.trigger("series:beforeupdate", p, h, d);
          var y = !1;
          p.eachSeries(function (_) {
            var x = c._chartsMap[_.__viewId];
            x.__alive = !0;
            var S = x.renderTask;
            m.updatePayload(S, v), u(_, x), g && g.get(_.uid) && S.dirty(), S.perform(m.getPerformArgs(S)) && (y = !0), x.group.silent = !!_.get("silent"), s(_, x), Gd(_);
          }), m.unfinished = y || m.unfinished, cr.trigger("series:layoutlabels", p, h, d), cr.trigger("series:transition", p, h, d), p.eachSeries(function (_) {
            var x = c._chartsMap[_.__viewId];
            l(_, x), f(_, x);
          }), o(c, p), cr.trigger("series:afterupdate", p, h, d);
        }, Ir = function (c) {
          c[ug] = !0, c.getZr().wakeUp();
        }, fs = function (c) {
          c[cp] = (c[cp] + 1) % 1e6;
        }, J1 = function (c) {
          c[ug] && (c.getZr().storage.traverse(function (p) {
            Ca(p) || a(p);
          }), c[ug] = !1);
        };
        function a(c) {
          for (var p = [], h = c.currentStates, v = 0; v < h.length; v++) {
            var d = h[v];
            d === "emphasis" || d === "blur" || d === "select" || p.push(d);
          }
          c.selected && c.states.select && p.push("select"), c.hoverState === yl && c.states.emphasis ? p.push("emphasis") : c.hoverState === gl && c.states.blur && p.push("blur"), c.useStates(p);
        }
        function o(c, p) {
          var h = c._zr;
          if (h.painter.type === "canvas") {
            var v = h.storage,
              d = 0;
            v.traverse(function (m) {
              m.isGroup || d++;
            });
            var g = d > G(p.get("hoverLayerThreshold"), kc.hoverLayerThreshold) && !se.node && !se.worker;
            (c._usingTHL || g) && (p.eachSeries(function (m) {
              if (!m.preventUsingHoverLayer) {
                var y = c._chartsMap[m.__viewId];
                y.__alive && y.eachRendered(function (_) {
                  var x = _.states.emphasis;
                  x && x.hoverLayer !== Ma && (x.hoverLayer = g ? rm : tm);
                });
              }
            }), c._usingTHL = g);
          }
        }
        function s(c, p) {
          var h = c.get("blendMode") || null;
          p.eachRendered(function (v) {
            v.isGroup || (v.style.blend = h);
          });
        }
        function l(c, p) {
          if (!c.preventAutoZ) {
            var h = _n(c);
            p.eachRendered(function (v) {
              return fm(v, h.z, h.zlevel), !0;
            });
          }
        }
        function u(c, p) {
          p.eachRendered(function (h) {
            if (!Ca(h)) {
              var v = h.getTextContent(),
                d = h.getTextGuideLine();
              h.stateTransition && (h.stateTransition = null), v && v.stateTransition && (v.stateTransition = null), d && d.stateTransition && (d.stateTransition = null), h.hasState() ? (h.prevStates = h.currentStates, h.clearStates()) : h.prevStates && (h.prevStates = null);
            }
          });
        }
        function f(c, p) {
          var h = c.getModel("stateAnimation"),
            v = c.isAnimationEnabled(),
            d = h.get("duration"),
            g = d > 0 ? {
              duration: d,
              delay: h.get("delay"),
              easing: h.get("easing")
            } : null;
          p.eachRendered(function (m) {
            if (m.states && m.states.emphasis) {
              if (Ca(m)) return;
              if (m instanceof le && GS(m), m.__dirty) {
                var y = m.prevStates;
                y && m.useStates(y);
              }
              if (v) {
                m.stateTransition = g;
                var _ = m.getTextContent(),
                  x = m.getTextGuideLine();
                _ && (_.stateTransition = g), x && (x.stateTransition = g);
              }
              m.__dirty && a(m);
            }
          });
        }
        Q1 = function (c) {
          return new (function (p) {
            L(h, p);
            function h() {
              return p !== null && p.apply(this, arguments) || this;
            }
            return h.prototype.getCoordinateSystems = function () {
              return c._coordSysMgr.getCoordinateSystems();
            }, h.prototype.getComponentByElement = function (v) {
              for (; v;) {
                var d = v.__ecComponentInfo;
                if (d != null) return c._model.getComponent(d.mainType, d.index);
                v = v.parent;
              }
            }, h.prototype.enterEmphasis = function (v, d) {
              ga(v, d), Ir(c);
            }, h.prototype.leaveEmphasis = function (v, d) {
              ya(v, d), Ir(c);
            }, h.prototype.enterBlur = function (v) {
              NS(v), Ir(c);
            }, h.prototype.leaveBlur = function (v) {
              Bd(v), Ir(c);
            }, h.prototype.enterSelect = function (v) {
              Vd(v), Ir(c);
            }, h.prototype.leaveSelect = function (v) {
              Fd(v), Ir(c);
            }, h.prototype.getModel = function () {
              return c.getModel();
            }, h.prototype.getViewOfComponentModel = function (v) {
              return c.getViewOfComponentModel(v);
            }, h.prototype.getViewOfSeriesModel = function (v) {
              return c.getViewOfSeriesModel(v);
            }, h.prototype.getECUpdateCycleVersion = function () {
              return c[cp];
            }, h.prototype.usingTHL = function () {
              return c._usingTHL;
            }, h;
          }(Ff))(c);
        }, lw = function (c) {
          function p(h, v) {
            for (var d = 0; d < h.length; d++) {
              var g = h[d];
              g[fg] = v;
            }
          }
          T(dg, function (h, v) {
            c._messageCenter.on(v, function (d) {
              if (yp[c.group] && c[fg] !== Z1) {
                if (d && d.escapeConnect) return;
                var g = c.makeActionFromEvent(d),
                  m = [];
                T(Za, function (y) {
                  y !== c && y.group === c.group && m.push(y);
                }), p(m, Z1), T(m, function (y) {
                  y[fg] !== $N && y.dispatchAction(g);
                }), p(m, e2);
              }
            });
          });
        };
      }(), e;
    }(_t),
    bg = dp.prototype;
  bg.on = iw("on");
  bg.off = iw("off");
  bg.one = function (r, e, t) {
    var i = this;
    function n() {
      for (var a = [], o = 0; o < arguments.length; o++) a[o] = arguments[o];
      e && e.apply && e.apply(this, a), i.off(r, n);
    }
    this.on.call(this, r, n, t);
  };
  var t2 = ["click", "dblclick", "mouseover", "mouseout", "mousemove", "mousedown", "mouseup", "globalout", "contextmenu"];
  var mp = {},
    dg = {},
    mg = {},
    gg = [],
    yg = [],
    gp = [],
    uw = {},
    _g = {},
    Za = {},
    yp = {},
    r2 = +new Date() - 0,
    i2 = +new Date() - 0,
    Tg = "_echarts_instance_";
  function n2(r, e, t) {
    var i = !(t && t.ssr);
    if (i) {
      var n = wg(r);
      if (n) return n;
    }
    var a = new dp(r, e, t);
    return a.id = "ec_" + r2++, Za[a.id] = a, i && nd(r, Tg, a.id), lw(a), cr.trigger("afterinit", a), a;
  }
  function a2(r) {
    if (P(r)) {
      var e = r;
      r = null, T(e, function (t) {
        t.group != null && (r = t.group);
      }), r = r || "g_" + i2++, T(e, function (t) {
        t.group = r;
      });
    }
    return yp[r] = !0, r;
  }
  function fw(r) {
    yp[r] = !1;
  }
  var o2 = fw;
  function s2(r) {
    U(r) ? r = Za[r] : r instanceof dp || (r = wg(r)), r instanceof dp && !r.isDisposed() && r.dispose();
  }
  function wg(r) {
    return Za[Dx(r, Tg)];
  }
  function l2(r) {
    return Za[r];
  }
  function Cg(r, e) {
    uw[r] = e;
  }
  function xp(r) {
    ae(yg, r) < 0 && yg.push(r);
  }
  function Sp(r, e) {
    Ig(gg, r, e, ZN);
  }
  function Ag(r) {
    Zl("afterinit", r);
  }
  function Mg(r) {
    Zl("afterupdate", r);
  }
  function Zl(r, e) {
    cr.on(r, e);
  }
  function hi(r, e, t) {
    var i, n, a, o, s;
    Y(e) && (t = e, e = ""), V(r) ? (i = r.type, n = r.event, o = r.update, s = r.publishNonRefinedEvent, t || (t = r.action), a = r.refineEvent) : (i = r, n = e);
    function l(f) {
      return f.toLowerCase();
    }
    n = l(n || i);
    var u = a ? l(i) : n;
    mp[i] || (Le(X1.test(i) && X1.test(n)), a && Le(n !== i), mp[i] = {
      actionType: i,
      refinedEventType: n,
      nonRefinedEventType: u,
      update: o,
      action: t,
      refineEvent: a
    }, mg[n] = 1, a && s && (mg[u] = 1), dg[u] = i);
  }
  function Dg(r, e) {
    Sn.register(r, e);
  }
  function u2(r) {
    var e = Sn.get(r);
    if (e) return e.getDimensionsInfo ? e.getDimensionsInfo() : e.dimensions.slice();
  }
  function f2(r, e) {
    ip(r, e);
  }
  function Eg(r, e) {
    Ig(gp, r, e, ew, "layout", !0);
  }
  function Wi(r, e) {
    Ig(gp, r, e, tw, "visual", !0);
  }
  var $1 = [];
  function Ig(r, e, t, i, n, a) {
    if ((Y(e) || V(e)) && (t = e, e = i), !(ae($1, t) >= 0)) {
      $1.push(t);
      var o = tg.wrapStageHandler(t, n);
      o.__prio = e, o.__raw = t, r.push(o);
    }
  }
  function bp(r, e) {
    _g[r] = e;
  }
  function c2(r) {
    Bu({
      createCanvas: r
    });
  }
  function Og(r, e, t) {
    var i = ig("registerMap");
    i && i(r, e, t);
  }
  function p2(r) {
    var e = ig("getMap");
    return e && e(r);
  }
  var Lg = LT;
  Wi(xg, i1);
  Wi(_p, n1);
  Wi(_p, a1);
  Wi(xg, d1);
  Wi(_p, m1);
  Wi(rw, W1);
  xp(Vc);
  Sp(WN, xT);
  bp("default", eg);
  hi({
    type: mn,
    event: mn,
    update: mn
  }, De);
  hi({
    type: _l,
    event: _l,
    update: _l
  }, De);
  hi({
    type: xl,
    event: Wf,
    update: xl,
    action: De,
    refineEvent: Pg,
    publishNonRefinedEvent: !0
  });
  hi({
    type: Gf,
    event: Wf,
    update: Gf,
    action: De,
    refineEvent: Pg,
    publishNonRefinedEvent: !0
  });
  hi({
    type: Sl,
    event: Wf,
    update: Sl,
    action: De,
    refineEvent: Pg,
    publishNonRefinedEvent: !0
  });
  function Pg(r, e, t, i) {
    return {
      eventContent: {
        selected: FS(t),
        isFromClick: e.isFromClick || !1
      }
    };
  }
  Cg("default", {});
  Cg("dark", p1);
  var h2 = {};
  function ql(r) {
    return r == null ? 0 : r.length || 1;
  }
  function cw(r) {
    return r;
  }
  var d2 = function () {
      function r(e, t, i, n, a, o) {
        this._old = e, this._new = t, this._oldKeyGetter = i || cw, this._newKeyGetter = n || cw, this.context = a, this._diffModeMultiple = o === "multiple";
      }
      return r.prototype.add = function (e) {
        return this._add = e, this;
      }, r.prototype.update = function (e) {
        return this._update = e, this;
      }, r.prototype.updateManyToOne = function (e) {
        return this._updateManyToOne = e, this;
      }, r.prototype.updateOneToMany = function (e) {
        return this._updateOneToMany = e, this;
      }, r.prototype.updateManyToMany = function (e) {
        return this._updateManyToMany = e, this;
      }, r.prototype.remove = function (e) {
        return this._remove = e, this;
      }, r.prototype.execute = function () {
        this[this._diffModeMultiple ? "_executeMultiple" : "_executeOneToOne"]();
      }, r.prototype._executeOneToOne = function () {
        var e = this._old,
          t = this._new,
          i = {},
          n = new Array(e.length),
          a = new Array(t.length);
        this._initIndexMap(e, null, n, "_oldKeyGetter"), this._initIndexMap(t, i, a, "_newKeyGetter");
        for (var o = 0; o < e.length; o++) {
          var s = n[o],
            l = i[s],
            u = ql(l);
          if (u > 1) {
            var f = l.shift();
            l.length === 1 && (i[s] = l[0]), this._update && this._update(f, o);
          } else u === 1 ? (i[s] = null, this._update && this._update(l, o)) : this._remove && this._remove(o);
        }
        this._performRestAdd(a, i);
      }, r.prototype._executeMultiple = function () {
        var e = this._old,
          t = this._new,
          i = {},
          n = {},
          a = [],
          o = [];
        this._initIndexMap(e, i, a, "_oldKeyGetter"), this._initIndexMap(t, n, o, "_newKeyGetter");
        for (var s = 0; s < a.length; s++) {
          var l = a[s],
            u = i[l],
            f = n[l],
            c = ql(u),
            p = ql(f);
          if (c > 1 && p === 1) this._updateManyToOne && this._updateManyToOne(f, u), n[l] = null;else if (c === 1 && p > 1) this._updateOneToMany && this._updateOneToMany(f, u), n[l] = null;else if (c === 1 && p === 1) this._update && this._update(f, u), n[l] = null;else if (c > 1 && p > 1) this._updateManyToMany && this._updateManyToMany(f, u), n[l] = null;else if (c > 1) for (var h = 0; h < c; h++) this._remove && this._remove(u[h]);else this._remove && this._remove(u);
        }
        this._performRestAdd(o, n);
      }, r.prototype._performRestAdd = function (e, t) {
        for (var i = 0; i < e.length; i++) {
          var n = e[i],
            a = t[n],
            o = ql(a);
          if (o > 1) for (var s = 0; s < o; s++) this._add && this._add(a[s]);else o === 1 && this._add && this._add(a);
          t[n] = null;
        }
      }, r.prototype._initIndexMap = function (e, t, i, n) {
        for (var a = this._diffModeMultiple, o = 0; o < e.length; o++) {
          var s = "_ec_" + this[n](e[o], o);
          if (a || (i[o] = s), !!t) {
            var l = t[s],
              u = ql(l);
            u === 0 ? (t[s] = o, a && i.push(s)) : u === 1 ? t[s] = [l, o] : l.push(o);
          }
        }
      }, r;
    }(),
    pw = d2;
  var m2 = function () {
    function r(e, t) {
      this._encode = e, this._schema = t;
    }
    return r.prototype.get = function () {
      return {
        fullDimensions: this._getFullDimensionNames(),
        encode: this._encode
      };
    }, r.prototype._getFullDimensionNames = function () {
      return this._cachedDimNames || (this._cachedDimNames = this._schema ? this._schema.makeOutputDimensionNames() : []), this._cachedDimNames;
    }, r;
  }();
  function hw(r, e) {
    var t = {},
      i = t.encode = {},
      n = H(),
      a = [],
      o = [],
      s = {};
    T(r.dimensions, function (p) {
      var h = r.getDimensionInfo(p),
        v = h.coordDim;
      if (v) {
        var d = h.coordDimIndex;
        Rg(i, v)[d] = p, h.isExtraCoord || (n.set(v, 1), g2(h.type) && (a[0] = p), Rg(s, v)[d] = r.getDimensionIndex(h.name)), h.defaultTooltip && o.push(p);
      }
      Vf.each(function (g, m) {
        var y = Rg(i, m),
          _ = h.otherDims[m];
        _ != null && _ !== !1 && (y[_] = h.name);
      });
    });
    var l = [],
      u = {};
    n.each(function (p, h) {
      var v = i[h];
      u[h] = v[0], l = l.concat(v);
    }), t.dataDimsOnCoord = l, t.dataDimIndicesOnCoord = k(l, function (p) {
      return r.getDimensionInfo(p).storeDimIndex;
    }), t.encodeFirstDimNotExtra = u;
    var f = i.label;
    f && f.length && (a = f.slice());
    var c = i.tooltip;
    return c && c.length ? o = c.slice() : o.length || (o = a.slice()), i.defaultedLabel = a, i.defaultedTooltip = o, t.userOutput = new m2(s, e), t;
  }
  function Rg(r, e) {
    return r.hasOwnProperty(e) || (r[e] = []), r[e];
  }
  function vw(r) {
    return r === "category" ? "ordinal" : r === "time" ? "time" : "float";
  }
  function g2(r) {
    return !(r === "ordinal" || r === "time");
  }
  var y2 = function () {
      function r(e) {
        this.otherDims = {}, e != null && R(this, e);
      }
      return r;
    }(),
    cs = y2;
  var _2 = te(),
    x2 = {
      float: "f",
      int: "i",
      ordinal: "o",
      number: "n",
      time: "t"
    },
    Ng = function () {
      function r(e) {
        this.dimensions = e.dimensions, this._dimOmitted = e.dimensionOmitted, this.source = e.source, this._fullDimCount = e.fullDimensionCount, this._updateDimOmitted(e.dimensionOmitted);
      }
      return r.prototype.isDimensionOmitted = function () {
        return this._dimOmitted;
      }, r.prototype._updateDimOmitted = function (e) {
        this._dimOmitted = e, e && (this._dimNameMap || (this._dimNameMap = kg(this.source)));
      }, r.prototype.getSourceDimensionIndex = function (e) {
        return G(this._dimNameMap.get(e), -1);
      }, r.prototype.getSourceDimension = function (e) {
        var t = this.source.dimensionsDefine;
        if (t) return t[e];
      }, r.prototype.makeStoreSchema = function () {
        for (var e = this._fullDimCount, t = Hc(this.source), i = !zg(e), n = "", a = [], o = 0, s = 0; o < e; o++) {
          var l = void 0,
            u = void 0,
            f = void 0,
            c = this.dimensions[s];
          if (c && c.storeDimIndex === o) l = t ? c.name : null, u = c.type, f = c.ordinalMeta, s++;else {
            var p = this.getSourceDimension(o);
            p && (l = t ? p.name : null, u = p.type);
          }
          a.push({
            property: l,
            type: u,
            ordinalMeta: f
          }), t && l != null && (!c || !c.isCalculationCoord) && (n += i ? l.replace(/\u0060/g, "\u00601").replace(/\$/g, "\u00602") : l), n += "$", n += x2[u] || "f", f && (n += f.uid), n += "$";
        }
        var h = this.source,
          v = [h.seriesLayoutBy, h.startIndex, n].join("$$");
        return {
          dimensions: a,
          hash: v
        };
      }, r.prototype.makeOutputDimensionNames = function () {
        for (var e = [], t = 0, i = 0; t < this._fullDimCount; t++) {
          var n = void 0,
            a = this.dimensions[i];
          if (a && a.storeDimIndex === t) a.isCalculationCoord || (n = a.name), i++;else {
            var o = this.getSourceDimension(t);
            o && (n = o.name);
          }
          e.push(n);
        }
        return e;
      }, r.prototype.appendCalculationDimension = function (e) {
        this.dimensions.push(e), e.isCalculationCoord = !0, this._fullDimCount++, this._updateDimOmitted(!0);
      }, r;
    }();
  function Tp(r) {
    return r instanceof Ng;
  }
  function Kl(r) {
    for (var e = H(), t = 0; t < (r || []).length; t++) {
      var i = r[t],
        n = V(i) ? i.name : i;
      n != null && e.get(n) == null && e.set(n, t);
    }
    return e;
  }
  function kg(r) {
    var e = _2(r);
    return e.dimNameMap || (e.dimNameMap = Kl(r.dimensionsDefine));
  }
  function zg(r) {
    return r > 30;
  }
  var jl = V,
    Dn = k,
    S2 = typeof Int32Array > "u" ? Array : Int32Array,
    b2 = "e\0\0",
    dw = -1,
    T2 = ["hasItemOption", "_nameList", "_idList", "_invertedIndicesMap", "_dimSummary", "userOutput", "_rawData", "_dimValueGetter", "_nameDimIdx", "_idDimIdx", "_nameRepeatCount"],
    w2 = ["_approximateExtent"],
    mw,
    wp,
    Ql,
    Jl,
    Ug,
    $l,
    Bg,
    C2 = function () {
      function r(e, t) {
        this.type = "list", this._dimOmitted = !1, this._nameList = [], this._idList = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this._itemLayouts = [], this._graphicEls = [], this._approximateExtent = {}, this._calculationInfo = {}, this.hasItemOption = !1, this.TRANSFERABLE_METHODS = ["cloneShallow", "downSample", "minmaxDownSample", "lttbDownSample", "map"], this.CHANGABLE_METHODS = ["filterSelf", "selectRange"], this.DOWNSAMPLE_METHODS = ["downSample", "minmaxDownSample", "lttbDownSample"];
        var i,
          n = !1;
        Tp(e) ? (i = e.dimensions, this._dimOmitted = e.isDimensionOmitted(), this._schema = e) : (n = !0, i = e), i = i || ["x", "y"];
        for (var a = {}, o = [], s = {}, l = !1, u = {}, f = 0; f < i.length; f++) {
          var c = i[f],
            p = U(c) ? new cs({
              name: c
            }) : c instanceof cs ? c : new cs(c),
            h = p.name;
          p.type = p.type || "float", p.coordDim || (p.coordDim = h, p.coordDimIndex = 0);
          var v = p.otherDims = p.otherDims || {};
          o.push(h), a[h] = p, u[h] != null && (l = !0), p.createInvertedIndices && (s[h] = []), n && (p.storeDimIndex = f), v.itemName === 0 && (this._nameDimIdx = p.storeDimIndex), v.itemId === 0 && (this._idDimIdx = p.storeDimIndex);
        }
        if (this.dimensions = o, this._dimInfos = a, this._initGetDimensionInfo(l), this.hostModel = t, this._invertedIndicesMap = s, this._dimOmitted) {
          var d = this._dimIdxToName = H();
          T(o, function (g) {
            d.set(a[g].storeDimIndex, g);
          });
        }
      }
      return r.prototype.getDimension = function (e) {
        var t = this._recognizeDimIndex(e);
        if (t == null) return e;
        if (t = e, !this._dimOmitted) return this.dimensions[t];
        var i = this._dimIdxToName.get(t);
        if (i != null) return i;
        var n = this._schema.getSourceDimension(t);
        if (n) return n.name;
      }, r.prototype.getDimensionIndex = function (e) {
        var t = this._recognizeDimIndex(e);
        if (t != null) return t;
        if (e == null) return -1;
        var i = this._getDimInfo(e);
        return i ? i.storeDimIndex : this._dimOmitted ? this._schema.getSourceDimensionIndex(e) : -1;
      }, r.prototype._recognizeDimIndex = function (e) {
        if (ce(e) || e != null && !isNaN(e) && !this._getDimInfo(e) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(e) < 0)) return +e;
      }, r.prototype._getStoreDimIndex = function (e) {
        var t = this.getDimensionIndex(e);
        return t;
      }, r.prototype.getDimensionInfo = function (e) {
        return this._getDimInfo(this.getDimension(e));
      }, r.prototype._initGetDimensionInfo = function (e) {
        var t = this._dimInfos;
        this._getDimInfo = e ? function (i) {
          return t.hasOwnProperty(i) ? t[i] : void 0;
        } : function (i) {
          return t[i];
        };
      }, r.prototype.getDimensionsOnCoord = function () {
        return this._dimSummary.dataDimsOnCoord.slice();
      }, r.prototype.mapDimension = function (e, t) {
        var i = this._dimSummary;
        if (t == null) return i.encodeFirstDimNotExtra[e];
        var n = i.encode[e];
        return n ? n[t] : null;
      }, r.prototype.mapDimensionsAll = function (e) {
        var t = this._dimSummary,
          i = t.encode[e];
        return (i || []).slice();
      }, r.prototype.getStore = function () {
        return this._store;
      }, r.prototype.initData = function (e, t, i) {
        var n = this,
          a;
        if (e instanceof Vl && (a = e), !a) {
          var o = this.dimensions,
            s = is(e) || Ke(e) ? new Wc(e, o.length) : e;
          a = new Vl();
          var l = Dn(o, function (u) {
            return {
              type: n._dimInfos[u].type,
              property: u
            };
          });
          a.initData(s, l, i);
        }
        this._store = a, this._nameList = (t || []).slice(), this._idList = [], this._nameRepeatCount = {}, this._doInit(0, a.count()), this._dimSummary = hw(this, this._schema), this.userOutput = this._dimSummary.userOutput;
      }, r.prototype.appendData = function (e) {
        var t = this._store.appendData(e);
        this._doInit(t[0], t[1]);
      }, r.prototype.appendValues = function (e, t) {
        var i = this._store.appendValues(e, t && t.length),
          n = i.start,
          a = i.end,
          o = this._shouldMakeIdFromName();
        if (this._updateOrdinalMeta(), t) for (var s = n; s < a; s++) {
          var l = s - n;
          this._nameList[s] = t[l], o && Bg(this, s);
        }
      }, r.prototype._updateOrdinalMeta = function () {
        for (var e = this._store, t = this.dimensions, i = 0; i < t.length; i++) {
          var n = this._dimInfos[t[i]];
          n.ordinalMeta && e.collectOrdinalMeta(n.storeDimIndex, n.ordinalMeta);
        }
      }, r.prototype._shouldMakeIdFromName = function () {
        var e = this._store.getProvider();
        return this._idDimIdx == null && e.getSource().sourceFormat !== ar && !e.fillStorage;
      }, r.prototype._doInit = function (e, t) {
        if (!(e >= t)) {
          var i = this._store,
            n = i.getProvider();
          this._updateOrdinalMeta();
          var a = this._nameList,
            o = this._idList,
            s = n.getSource().sourceFormat,
            l = s === ft;
          if (l && !n.pure) for (var u = [], f = e; f < t; f++) {
            var c = n.getItem(f, u);
            if (!this.hasItemOption && xx(c) && (this.hasItemOption = !0), c) {
              var p = c.name;
              a[f] == null && p != null && (a[f] = Yt(p, null));
              var h = c.id;
              o[f] == null && h != null && (o[f] = Yt(h, null));
            }
          }
          if (this._shouldMakeIdFromName()) for (var f = e; f < t; f++) Bg(this, f);
          mw(this);
        }
      }, r.prototype.getApproximateExtent = function (e, t) {
        return this._approximateExtent[e] || this._store.getDataExtent(this._getStoreDimIndex(e), t);
      }, r.prototype.setApproximateExtent = function (e, t) {
        t = this.getDimension(t), this._approximateExtent[t] = e.slice();
      }, r.prototype.getCalculationInfo = function (e) {
        return this._calculationInfo[e];
      }, r.prototype.setCalculationInfo = function (e, t) {
        jl(e) ? R(this._calculationInfo, e) : this._calculationInfo[e] = t;
      }, r.prototype.getName = function (e) {
        var t = this.getRawIndex(e),
          i = this._nameList[t];
        return i == null && this._nameDimIdx != null && (i = Ql(this, this._nameDimIdx, t)), i == null && (i = ""), i;
      }, r.prototype._getCategory = function (e, t) {
        var i = this._store.get(e, t),
          n = this._store.getOrdinalMeta(e);
        return n ? n.categories[i] : i;
      }, r.prototype.getId = function (e) {
        return wp(this, this.getRawIndex(e));
      }, r.prototype.count = function () {
        return this._store.count();
      }, r.prototype.get = function (e, t) {
        var i = this._store,
          n = this._dimInfos[e];
        if (n) return i.get(n.storeDimIndex, t);
      }, r.prototype.getByRawIndex = function (e, t) {
        var i = this._store,
          n = this._dimInfos[e];
        if (n) return i.getByRawIndex(n.storeDimIndex, t);
      }, r.prototype.getIndices = function () {
        return this._store.getIndices();
      }, r.prototype.getDataExtent = function (e) {
        return this._store.getDataExtent(this._getStoreDimIndex(e), null);
      }, r.prototype.getSum = function (e) {
        return this._store.getSum(this._getStoreDimIndex(e));
      }, r.prototype.getMedian = function (e) {
        return this._store.getMedian(this._getStoreDimIndex(e));
      }, r.prototype.getValues = function (e, t) {
        var i = this,
          n = this._store;
        return P(e) ? n.getValues(Dn(e, function (a) {
          return i._getStoreDimIndex(a);
        }), t) : n.getValues(e);
      }, r.prototype.hasValue = function (e) {
        for (var t = this._dimSummary.dataDimIndicesOnCoord, i = 0, n = t.length; i < n; i++) if (isNaN(this._store.get(t[i], e))) return !1;
        return !0;
      }, r.prototype.indexOfName = function (e) {
        for (var t = 0, i = this._store.count(); t < i; t++) if (this.getName(t) === e) return t;
        return -1;
      }, r.prototype.getRawIndex = function (e) {
        return this._store.getRawIndex(e);
      }, r.prototype.indexOfRawIndex = function (e) {
        return this._store.indexOfRawIndex(e);
      }, r.prototype.rawIndexOf = function (e, t) {
        var i = e && this._invertedIndicesMap[e],
          n = i && i[t];
        return n == null || isNaN(n) ? dw : n;
      }, r.prototype.each = function (e, t, i) {
        "use strict";

        Y(e) && (i = t, t = e, e = []);
        var n = i || this,
          a = Dn(Jl(e), this._getStoreDimIndex, this);
        this._store.each(a, n ? W(t, n) : t);
      }, r.prototype.filterSelf = function (e, t, i) {
        "use strict";

        Y(e) && (i = t, t = e, e = []);
        var n = i || this,
          a = Dn(Jl(e), this._getStoreDimIndex, this);
        return this._store = this._store.filter(a, n ? W(t, n) : t), this;
      }, r.prototype.selectRange = function (e) {
        "use strict";

        var t = this,
          i = {},
          n = ne(e),
          a = [];
        return T(n, function (o) {
          var s = t._getStoreDimIndex(o);
          i[s] = e[o], a.push(s);
        }), this._store = this._store.selectRange(i), this;
      }, r.prototype.mapArray = function (e, t, i) {
        "use strict";

        Y(e) && (i = t, t = e, e = []), i = i || this;
        var n = [];
        return this.each(e, function () {
          n.push(t && t.apply(this, arguments));
        }, i), n;
      }, r.prototype.map = function (e, t, i, n) {
        "use strict";

        var a = i || n || this,
          o = Dn(Jl(e), this._getStoreDimIndex, this),
          s = $l(this);
        return s._store = this._store.map(o, a ? W(t, a) : t), s;
      }, r.prototype.modify = function (e, t, i, n) {
        var a = this,
          o = i || n || this,
          s = Dn(Jl(e), this._getStoreDimIndex, this);
        this._store.modify(s, o ? W(t, o) : t);
      }, r.prototype.downSample = function (e, t, i, n) {
        var a = $l(this);
        return a._store = this._store.downSample(this._getStoreDimIndex(e), t, i, n), a;
      }, r.prototype.minmaxDownSample = function (e, t) {
        var i = $l(this);
        return i._store = this._store.minmaxDownSample(this._getStoreDimIndex(e), t), i;
      }, r.prototype.lttbDownSample = function (e, t) {
        var i = $l(this);
        return i._store = this._store.lttbDownSample(this._getStoreDimIndex(e), t), i;
      }, r.prototype.getRawDataItem = function (e) {
        return this._store.getRawDataItem(e);
      }, r.prototype.getItemModel = function (e) {
        var t = this.hostModel,
          i = this.getRawDataItem(e);
        return new Ce(i, t, t && t.ecModel);
      }, r.prototype.diff = function (e) {
        var t = this;
        return new pw(e ? e.getStore().getIndices() : [], this.getStore().getIndices(), function (i) {
          return wp(e, i);
        }, function (i) {
          return wp(t, i);
        });
      }, r.prototype.getVisual = function (e) {
        var t = this._visual;
        return t && t[e];
      }, r.prototype.setVisual = function (e, t) {
        this._visual = this._visual || {}, jl(e) ? R(this._visual, e) : this._visual[e] = t;
      }, r.prototype.getItemVisual = function (e, t) {
        var i = this._itemVisuals[e],
          n = i && i[t];
        return n ?? this.getVisual(t);
      }, r.prototype.hasItemVisual = function () {
        return this._itemVisuals.length > 0;
      }, r.prototype.ensureUniqueItemVisual = function (e, t) {
        var i = this._itemVisuals,
          n = i[e];
        n || (n = i[e] = {});
        var a = n[t];
        return a == null && (a = this.getVisual(t), P(a) ? a = a.slice() : jl(a) && (a = R({}, a)), n[t] = a), a;
      }, r.prototype.setItemVisual = function (e, t, i) {
        var n = this._itemVisuals[e] || {};
        this._itemVisuals[e] = n, jl(t) ? R(n, t) : n[t] = i;
      }, r.prototype.clearAllVisual = function () {
        this._visual = {}, this._itemVisuals = [];
      }, r.prototype.setLayout = function (e, t) {
        jl(e) ? R(this._layout, e) : this._layout[e] = t;
      }, r.prototype.getLayout = function (e) {
        return this._layout[e];
      }, r.prototype.getItemLayout = function (e) {
        return this._itemLayouts[e];
      }, r.prototype.setItemLayout = function (e, t, i) {
        this._itemLayouts[e] = i ? R(this._itemLayouts[e] || {}, t) : t;
      }, r.prototype.clearItemLayouts = function () {
        this._itemLayouts.length = 0;
      }, r.prototype.setItemGraphicEl = function (e, t) {
        var i = this.hostModel && this.hostModel.seriesIndex;
        TS(i, this.dataType, e, t), this._graphicEls[e] = t;
      }, r.prototype.getItemGraphicEl = function (e) {
        return this._graphicEls[e];
      }, r.prototype.eachItemGraphicEl = function (e, t) {
        T(this._graphicEls, function (i, n) {
          i && e && e.call(t, i, n);
        });
      }, r.prototype.cloneShallow = function (e) {
        return e || (e = new r(this._schema ? this._schema : Dn(this.dimensions, this._getDimInfo, this), this.hostModel)), Ug(e, this), e._store = this._store, e;
      }, r.prototype.wrapMethod = function (e, t) {
        var i = this[e];
        Y(i) && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(e), this[e] = function () {
          var n = i.apply(this, arguments);
          return t.apply(this, [n].concat(Us(arguments)));
        });
      }, r.internalField = function () {
        mw = function (e) {
          var t = e._invertedIndicesMap;
          T(t, function (i, n) {
            var a = e._dimInfos[n],
              o = a.ordinalMeta,
              s = e._store;
            if (o) {
              i = t[n] = new S2(o.categories.length);
              for (var l = 0; l < i.length; l++) i[l] = dw;
              for (var l = 0; l < s.count(); l++) i[s.get(a.storeDimIndex, l)] = l;
            }
          });
        }, Ql = function (e, t, i) {
          return Yt(e._getCategory(t, i), null);
        }, wp = function (e, t) {
          var i = e._idList[t];
          return i == null && e._idDimIdx != null && (i = Ql(e, e._idDimIdx, t)), i == null && (i = b2 + t), i;
        }, Jl = function (e) {
          return P(e) || (e = e != null ? [e] : []), e;
        }, $l = function (e) {
          var t = new r(e._schema ? e._schema : Dn(e.dimensions, e._getDimInfo, e), e.hostModel);
          return Ug(t, e), t;
        }, Ug = function (e, t) {
          T(T2.concat(t.__wrappedMethods || []), function (i) {
            t.hasOwnProperty(i) && (e[i] = t[i]);
          }), e.__wrappedMethods = t.__wrappedMethods, T(w2, function (i) {
            e[i] = Z(t[i]);
          }), e._calculationInfo = R({}, t._calculationInfo);
        }, Bg = function (e, t) {
          var i = e._nameList,
            n = e._idList,
            a = e._nameDimIdx,
            o = e._idDimIdx,
            s = i[t],
            l = n[t];
          if (s == null && a != null && (i[t] = s = Ql(e, a, t)), l == null && o != null && (n[t] = l = Ql(e, o, t)), l == null && s != null) {
            var u = e._nameRepeatCount,
              f = u[s] = (u[s] || 0) + 1;
            l = s, f > 1 && (l += "__ec__" + f), n[t] = l;
          }
        };
      }(), r;
    }(),
    Cp = C2;
