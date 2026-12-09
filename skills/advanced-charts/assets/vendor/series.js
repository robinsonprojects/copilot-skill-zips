function eR(r, e) {
    if (e) {
      var t = e.seriesIndex,
        i = e.seriesId,
        n = e.seriesName;
      return t != null && r.componentIndex !== t || i != null && r.id !== i || n != null && r.name !== n;
    }
  }
  function tR(r, e) {
    var t = r.color && !r.colorLayer;
    T(e, function (i, n) {
      n === "colorLayer" && t || n === "color" && r.color || ye.hasClass(n) || (typeof i == "object" ? r[n] = r[n] ? ue(r[n], i, !1) : Z(i) : r[n] == null && (r[n] = i));
    });
  }
  function uT(r, e, t) {
    if (P(e)) {
      var i = H();
      return T(e, function (a) {
        if (a != null) {
          var o = Yt(a, null);
          o != null && i.set(a, !0);
        }
      }), Ae(t, function (a) {
        return a && i.get(a[r]);
      });
    } else {
      var n = Yt(e, null);
      return Ae(t, function (a) {
        return a && n != null && a[r] === n;
      });
    }
  }
  function fT(r, e) {
    return e.hasOwnProperty("subType") ? Ae(r, function (t) {
      return t && t.subType === e.subType;
    }) : r;
  }
  function cT(r) {
    var e = H();
    return r && T(Re(r.replaceMerge), function (t) {
      e.set(t, !0);
    }), {
      replaceMergeMainTypeMap: e
    };
  }
  ht(pT, Rl);
  var Bc = pT;
  var rR = /^(min|max)?(.+)$/,
    iR = function () {
      function r(e) {
        this._timelineOptions = [], this._mediaList = [], this._currentMediaIndices = [], this._api = e;
      }
      return r.prototype.setOption = function (e, t, i) {
        e && (T(Re(e.series), function (o) {
          o && o.data && Ue(o.data) && Fn(o.data);
        }), T(Re(e.dataset), function (o) {
          o && o.source && Ue(o.source) && Fn(o.source);
        })), e = Z(e);
        var n = this._optionBackup,
          a = nR(e, t, !n);
        this._newBaseOption = a.baseOption, n ? (a.timelineOptions.length && (n.timelineOptions = a.timelineOptions), a.mediaList.length && (n.mediaList = a.mediaList), a.mediaDefault && (n.mediaDefault = a.mediaDefault)) : this._optionBackup = a;
      }, r.prototype.mountOption = function (e) {
        var t = this._optionBackup;
        return this._timelineOptions = t.timelineOptions, this._mediaList = t.mediaList, this._mediaDefault = t.mediaDefault, this._currentMediaIndices = [], Z(e ? t.baseOption : this._newBaseOption);
      }, r.prototype.getTimelineOption = function (e) {
        var t,
          i = this._timelineOptions;
        if (i.length) {
          var n = e.getComponent("timeline");
          n && (t = Z(i[n.getCurrentIndex()]));
        }
        return t;
      }, r.prototype.getMediaOption = function (e) {
        var t = this._api.getWidth(),
          i = this._api.getHeight(),
          n = this._mediaList,
          a = this._mediaDefault,
          o = [],
          s = [];
        if (!n.length && !a) return s;
        for (var l = 0, u = n.length; l < u; l++) aR(n[l].query, t, i) && o.push(l);
        return !o.length && a && (o = [-1]), o.length && !sR(o, this._currentMediaIndices) && (s = k(o, function (f) {
          return Z(f === -1 ? a.option : n[f].option);
        })), this._currentMediaIndices = o, s;
      }, r;
    }();
  function nR(r, e, t) {
    var i = [],
      n,
      a,
      o = r.baseOption,
      s = r.timeline,
      l = r.options,
      u = r.media,
      f = !!r.media,
      c = !!(l || s || o && o.timeline);
    o ? (a = o, a.timeline || (a.timeline = s)) : ((c || f) && (r.options = r.media = null), a = r), f && P(u) && T(u, function (h) {
      h && h.option && (h.query ? i.push(h) : n || (n = h));
    }), p(a), T(l, function (h) {
      return p(h);
    }), T(i, function (h) {
      return p(h.option);
    });
    function p(h) {
      T(e, function (v) {
        v(h, t);
      });
    }
    return {
      baseOption: a,
      timelineOptions: l || [],
      mediaDefault: n,
      mediaList: i
    };
  }
  function aR(r, e, t) {
    var i = {
        width: e,
        height: t,
        aspectratio: e / t
      },
      n = !0;
    return T(r, function (a, o) {
      var s = o.match(rR);
      if (!(!s || !s[1] || !s[2])) {
        var l = s[1],
          u = s[2].toLowerCase();
        oR(i[u], a, l) || (n = !1);
      }
    }), n;
  }
  function oR(r, e, t) {
    return t === "min" ? r >= e : t === "max" ? r <= e : r === e;
  }
  function sR(r, e) {
    return r.join(",") === e.join(",");
  }
  var hT = iR;
  var Yr = T,
    zl = V,
    vT = ["areaStyle", "lineStyle", "nodeStyle", "linkStyle", "chordStyle", "label", "labelLine"];
  function Rm(r) {
    var e = r && r.itemStyle;
    if (e) for (var t = 0, i = vT.length; t < i; t++) {
      var n = vT[t],
        a = e.normal,
        o = e.emphasis;
      a && a[n] && (r[n] = r[n] || {}, r[n].normal ? ue(r[n].normal, a[n]) : r[n].normal = a[n], a[n] = null), o && o[n] && (r[n] = r[n] || {}, r[n].emphasis ? ue(r[n].emphasis, o[n]) : r[n].emphasis = o[n], o[n] = null);
    }
  }
  function Et(r, e, t) {
    if (r && r[e] && (r[e].normal || r[e].emphasis)) {
      var i = r[e].normal,
        n = r[e].emphasis;
      i && (t ? (r[e].normal = r[e].emphasis = null, ie(r[e], i)) : r[e] = i), n && (r.emphasis = r.emphasis || {}, r.emphasis[e] = n, n.focus && (r.emphasis.focus = n.focus), n.blurScope && (r.emphasis.blurScope = n.blurScope));
    }
  }
  function kl(r) {
    Et(r, "itemStyle"), Et(r, "lineStyle"), Et(r, "areaStyle"), Et(r, "label"), Et(r, "labelLine"), Et(r, "upperLabel"), Et(r, "edgeLabel");
  }
  function $e(r, e) {
    var t = zl(r) && r[e],
      i = zl(t) && t.textStyle;
    if (i) for (var n = 0, a = id.length; n < a; n++) {
      var o = id[n];
      i.hasOwnProperty(o) && (t[o] = i[o]);
    }
  }
  function Er(r) {
    r && (kl(r), $e(r, "label"), r.emphasis && $e(r.emphasis, "label"));
  }
  function lR(r) {
    if (zl(r)) {
      Rm(r), kl(r), $e(r, "label"), $e(r, "upperLabel"), $e(r, "edgeLabel"), r.emphasis && ($e(r.emphasis, "label"), $e(r.emphasis, "upperLabel"), $e(r.emphasis, "edgeLabel"));
      var e = r.markPoint;
      e && (Rm(e), Er(e));
      var t = r.markLine;
      t && (Rm(t), Er(t));
      var i = r.markArea;
      i && Er(i);
      var n = r.data;
      if (r.type === "graph") {
        n = n || r.nodes;
        var a = r.links || r.edges;
        if (a && !Ue(a)) for (var o = 0; o < a.length; o++) Er(a[o]);
        T(r.categories, function (u) {
          kl(u);
        });
      }
      if (n && !Ue(n)) for (var o = 0; o < n.length; o++) Er(n[o]);
      if (e = r.markPoint, e && e.data) for (var s = e.data, o = 0; o < s.length; o++) Er(s[o]);
      if (t = r.markLine, t && t.data) for (var l = t.data, o = 0; o < l.length; o++) P(l[o]) ? (Er(l[o][0]), Er(l[o][1])) : Er(l[o]);
      r.type === "gauge" ? ($e(r, "axisLabel"), $e(r, "title"), $e(r, "detail")) : r.type === "treemap" ? (Et(r.breadcrumb, "itemStyle"), T(r.levels, function (u) {
        kl(u);
      })) : r.type === "tree" && kl(r.leaves);
    }
  }
  function Vi(r) {
    return P(r) ? r : r ? [r] : [];
  }
  function dT(r) {
    return (P(r) ? r[0] : r) || {};
  }
  function Nm(r, e) {
    Yr(Vi(r.series), function (i) {
      zl(i) && lR(i);
    });
    var t = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "parallelAxis", "radar"];
    e && t.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), Yr(t, function (i) {
      Yr(Vi(r[i]), function (n) {
        n && ($e(n, "axisLabel"), $e(n.axisPointer, "label"));
      });
    }), Yr(Vi(r.parallel), function (i) {
      var n = i && i.parallelAxisDefault;
      $e(n, "axisLabel"), $e(n && n.axisPointer, "label");
    }), Yr(Vi(r.calendar), function (i) {
      Et(i, "itemStyle"), $e(i, "dayLabel"), $e(i, "monthLabel"), $e(i, "yearLabel");
    }), Yr(Vi(r.radar), function (i) {
      $e(i, "name"), i.name && i.axisName == null && (i.axisName = i.name, delete i.name), i.nameGap != null && i.axisNameGap == null && (i.axisNameGap = i.nameGap, delete i.nameGap);
    }), Yr(Vi(r.geo), function (i) {
      zl(i) && (Er(i), Yr(Vi(i.regions), function (n) {
        Er(n);
      }));
    }), Yr(Vi(r.timeline), function (i) {
      Er(i), Et(i, "label"), Et(i, "itemStyle"), Et(i, "controlStyle", !0);
      var n = i.data;
      P(n) && T(n, function (a) {
        V(a) && (Et(a, "label"), Et(a, "itemStyle"));
      });
    }), Yr(Vi(r.toolbox), function (i) {
      Et(i, "iconStyle"), Yr(i.feature, function (n) {
        Et(n, "iconStyle");
      });
    }), $e(dT(r.axisPointer), "label"), $e(dT(r.tooltip).axisPointer, "label");
  }
  function uR(r, e) {
    for (var t = e.split(","), i = r, n = 0; n < t.length && (i = i && i[t[n]], i != null); n++);
    return i;
  }
  function fR(r, e, t, i) {
    for (var n = e.split(","), a = r, o, s = 0; s < n.length - 1; s++) o = n[s], a[o] == null && (a[o] = {}), a = a[o];
    (i || a[n[s]] == null) && (a[n[s]] = t);
  }
  function mT(r) {
    r && T(cR, function (e) {
      e[0] in r && !(e[1] in r) && (r[e[1]] = r[e[0]]);
    });
  }
  var cR = [["x", "left"], ["y", "top"], ["x2", "right"], ["y2", "bottom"]],
    pR = ["grid", "geo", "parallel", "legend", "toolbox", "title", "visualMap", "dataZoom", "timeline"],
    km = [["borderRadius", "barBorderRadius"], ["borderColor", "barBorderColor"], ["borderWidth", "barBorderWidth"]];
  function Ul(r) {
    var e = r && r.itemStyle;
    if (e) for (var t = 0; t < km.length; t++) {
      var i = km[t][1],
        n = km[t][0];
      e[i] != null && (e[n] = e[i]);
    }
  }
  function gT(r) {
    r && r.alignTo === "edge" && r.margin != null && r.edgeDistance == null && (r.edgeDistance = r.margin);
  }
  function yT(r) {
    r && r.downplay && !r.blur && (r.blur = r.downplay);
  }
  function hR(r) {
    r && r.focusNodeAdjacency != null && (r.emphasis = r.emphasis || {}, r.emphasis.focus == null && (r.emphasis.focus = "adjacency"));
  }
  function _T(r, e) {
    if (r) for (var t = 0; t < r.length; t++) e(r[t]), r[t] && _T(r[t].children, e);
  }
  function Vc(r, e) {
    Nm(r, e), r.series = Re(r.series), T(r.series, function (t) {
      if (V(t)) {
        var i = t.type;
        if (i === "line") t.clipOverflow != null && (t.clip = t.clipOverflow);else if (i === "pie" || i === "gauge") {
          t.clockWise != null && (t.clockwise = t.clockWise), gT(t.label);
          var n = t.data;
          if (n && !Ue(n)) for (var a = 0; a < n.length; a++) gT(n[a]);
          t.hoverOffset != null && (t.emphasis = t.emphasis || {}, (t.emphasis.scaleSize = null) && (t.emphasis.scaleSize = t.hoverOffset));
        } else if (i === "gauge") {
          var o = uR(t, "pointer.color");
          o != null && fR(t, "itemStyle.color", o);
        } else if (i === "bar") {
          Ul(t), Ul(t.backgroundStyle), Ul(t.emphasis);
          var n = t.data;
          if (n && !Ue(n)) for (var a = 0; a < n.length; a++) typeof n[a] == "object" && (Ul(n[a]), Ul(n[a] && n[a].emphasis));
        } else if (i === "sunburst") {
          var s = t.highlightPolicy;
          s && (t.emphasis = t.emphasis || {}, t.emphasis.focus || (t.emphasis.focus = s)), yT(t), _T(t.data, yT);
        } else i === "graph" || i === "sankey" ? hR(t) : i === "map" && (t.mapType && !t.map && (t.map = t.mapType), t.mapLocation && ie(t, t.mapLocation));
        t.hoverAnimation != null && (t.emphasis = t.emphasis || {}, t.emphasis && t.emphasis.scale == null && (t.emphasis.scale = t.hoverAnimation)), mT(t);
      }
    }), r.dataRange && (r.visualMap = r.dataRange), T(pR, function (t) {
      var i = r[t];
      i && (P(i) || (i = [i]), T(i, function (n) {
        mT(n);
      }));
    });
  }
  var xT = un(vR);
  function vR(r) {
    var e = H();
    r.eachSeries(function (t) {
      var i = t.get("stack");
      if (i) {
        var n = e.get(i) || e.set(i, []),
          a = t.getData(),
          o = {
            stackResultDimension: a.getCalculationInfo("stackResultDimension"),
            stackedOverDimension: a.getCalculationInfo("stackedOverDimension"),
            stackedDimension: a.getCalculationInfo("stackedDimension"),
            stackedByDimension: a.getCalculationInfo("stackedByDimension"),
            isStackedByIndex: a.getCalculationInfo("isStackedByIndex"),
            data: a,
            seriesModel: t
          };
        if (!o.stackedDimension || !(o.isStackedByIndex || o.stackedByDimension)) return;
        n.push(o);
      }
    }), e.each(function (t) {
      if (t.length !== 0) {
        var i = t[0].seriesModel,
          n = i.get("stackOrder") || "seriesAsc";
        n === "seriesDesc" && t.reverse(), T(t, function (a, o) {
          a.data.setCalculationInfo("stackedOnSeries", o > 0 ? t[o - 1].seriesModel : null);
        }), dR(t);
      }
    });
  }
  function dR(r) {
    T(r, function (e, t) {
      var i = [],
        n = [NaN, NaN],
        a = [e.stackResultDimension, e.stackedOverDimension],
        o = e.data,
        s = e.isStackedByIndex,
        l = e.seriesModel.get("stackStrategy") || "samesign";
      o.modify(a, function (u, f, c) {
        var p = o.get(e.stackedDimension, c);
        if (isNaN(p)) return n;
        var h, v;
        s ? v = o.getRawIndex(c) : h = o.get(e.stackedByDimension, c);
        for (var d = NaN, g = t - 1; g >= 0; g--) {
          var m = r[g];
          if (s || (v = m.data.rawIndexOf(m.stackedByDimension, h)), v >= 0) {
            var y = m.data.getByRawIndex(m.stackResultDimension, v);
            if (l === "all" || l === "positive" && y > 0 || l === "negative" && y < 0 || l === "samesign" && p >= 0 && y > 0 || l === "samesign" && p <= 0 && y < 0) {
              p = Ai(p, y), d = y;
              break;
            }
          }
        }
        return i[0] = p, i[1] = d, i;
      });
    });
  }
  var Fc = function () {
    function r(e) {
      this.data = e.data || (e.sourceFormat === nr ? {} : []), this.sourceFormat = e.sourceFormat || Od, this.seriesLayoutBy = e.seriesLayoutBy || or, this.startIndex = e.startIndex || 0, this.dimensionsDetectedCount = e.dimensionsDetectedCount, this.metaRawOption = e.metaRawOption;
      var t = this.dimensionsDefine = e.dimensionsDefine;
      if (t) for (var i = 0; i < t.length; i++) {
        var n = t[i];
        n.type == null && zc(this, i) === Nt.Must && (n.type = "ordinal");
      }
    }
    return r;
  }();
  function is(r) {
    return r instanceof Fc;
  }
  function Bl(r, e, t) {
    t = t || zm(r);
    var i = e.seriesLayoutBy,
      n = mR(r, t, i, e.sourceHeader, e.dimensions),
      a = new Fc({
        data: r,
        sourceFormat: t,
        seriesLayoutBy: i,
        dimensionsDefine: n.dimensionsDefine,
        startIndex: n.startIndex,
        dimensionsDetectedCount: n.dimensionsDetectedCount,
        metaRawOption: Z(e)
      });
    return a;
  }
  function ns(r) {
    return new Fc({
      data: r,
      sourceFormat: Ue(r) ? ar : ft
    });
  }
  function TT(r) {
    return new Fc({
      data: r.data,
      sourceFormat: r.sourceFormat,
      seriesLayoutBy: r.seriesLayoutBy,
      dimensionsDefine: Z(r.dimensionsDefine),
      startIndex: r.startIndex,
      dimensionsDetectedCount: r.dimensionsDetectedCount
    });
  }
  function zm(r) {
    var e = Od;
    if (Ue(r)) e = ar;else if (P(r)) {
      r.length === 0 && (e = at);
      for (var t = 0, i = r.length; t < i; t++) {
        var n = r[t];
        if (n != null) {
          if (P(n) || Ue(n)) {
            e = at;
            break;
          } else if (V(n)) {
            e = Pt;
            break;
          }
        }
      }
    } else if (V(r)) {
      for (var a in r) if (Oe(r, a) && Ke(r[a])) {
        e = nr;
        break;
      }
    }
    return e;
  }
  function mR(r, e, t, i, n) {
    var a, o;
    if (!r) return {
      dimensionsDefine: ST(n),
      startIndex: o,
      dimensionsDetectedCount: a
    };
    if (e === at) {
      var s = r;
      i === "auto" || i == null ? bT(function (u) {
        u != null && u !== "-" && (U(u) ? o == null && (o = 1) : o = 0);
      }, t, s, 10) : o = ce(i) ? i : i ? 1 : 0, !n && o === 1 && (n = [], bT(function (u, f) {
        n[f] = u != null ? u + "" : "";
      }, t, s, 1 / 0)), a = n ? n.length : t === ui ? s.length : s[0] ? s[0].length : null;
    } else if (e === Pt) n || (n = gR(r));else if (e === nr) n || (n = [], T(r, function (u, f) {
      n.push(f);
    }));else if (e === ft) {
      var l = Di(r[0]);
      a = P(l) && l.length || 1;
    }
    return {
      startIndex: o,
      dimensionsDefine: ST(n),
      dimensionsDetectedCount: a
    };
  }
  function gR(r) {
    for (var e = 0, t; e < r.length && !(t = r[e++]););
    if (t) return ne(t);
  }
  function ST(r) {
    if (r) {
      var e = H();
      return k(r, function (t, i) {
        t = V(t) ? t : {
          name: t
        };
        var n = {
          name: t.name,
          displayName: t.displayName,
          type: t.type
        };
        if (n.name == null) return n;
        n.name += "", n.displayName == null && (n.displayName = n.name);
        var a = e.get(n.name);
        return a ? n.name += "-" + a.count++ : e.set(n.name, {
          count: 1
        }), n;
      });
    }
  }
  function bT(r, e, t, i) {
    if (e === ui) for (var n = 0; n < t.length && n < i; n++) r(t[n] ? t[n][0] : null, n);else for (var a = t[0] || [], n = 0; n < a.length && n < i; n++) r(a[n], n);
  }
  function Hc(r) {
    var e = r.sourceFormat;
    return e === Pt || e === nr;
  }
  var ka,
    za,
    Ua,
    Ba,
    wT,
    CT,
    Wc = function () {
      function r(e, t) {
        var i = is(e) ? e : ns(e);
        this._source = i;
        var n = this._data = i.data,
          a = i.sourceFormat,
          o = i.seriesLayoutBy;
        if (a === ar && (this._offset = 0, this._dimSize = t, this._data = n), 0) var s;
        CT(this, n, i);
      }
      return r.prototype.getSource = function () {
        return this._source;
      }, r.prototype.count = function () {
        return 0;
      }, r.prototype.getItem = function (e, t) {}, r.prototype.appendData = function (e) {}, r.prototype.clean = function () {}, r.protoInitialize = function () {
        var e = r.prototype;
        e.pure = !1, e.persistent = !0;
      }(), r.internalField = function () {
        var e;
        CT = function (o, s, l) {
          var u = l.sourceFormat,
            f = l.seriesLayoutBy,
            c = l.startIndex,
            p = l.dimensionsDefine,
            h = wT[Hm(u, f)];
          if (R(o, h), u === ar) o.getItem = t, o.count = n, o.fillStorage = i;else {
            var v = Bm(u, f);
            o.getItem = W(v, null, s, c, p);
            var d = Vm(u, f);
            o.count = W(d, null, s, c, p);
          }
        };
        var t = function (o, s) {
            o = o - this._offset, s = s || [];
            for (var l = this._data, u = this._dimSize, f = u * o, c = 0; c < u; c++) s[c] = l[f + c];
            return s;
          },
          i = function (o, s, l, u) {
            for (var f = this._data, c = this._dimSize, p = 0; p < c; p++) {
              for (var h = u[p], v = h[0] == null ? 1 / 0 : h[0], d = h[1] == null ? -1 / 0 : h[1], g = s - o, m = l[p], y = 0; y < g; y++) {
                var _ = f[y * c + p];
                m[o + y] = _, _ < v && (v = _), _ > d && (d = _);
              }
              h[0] = v, h[1] = d;
            }
          },
          n = function () {
            return this._data ? this._data.length / this._dimSize : 0;
          };
        wT = (e = {}, e[at + "_" + or] = {
          pure: !0,
          appendData: a
        }, e[at + "_" + ui] = {
          pure: !0,
          appendData: function () {
            throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
          }
        }, e[Pt] = {
          pure: !0,
          appendData: a
        }, e[nr] = {
          pure: !0,
          appendData: function (o) {
            var s = this._data;
            T(o, function (l, u) {
              for (var f = s[u] || (s[u] = []), c = 0; c < (l || []).length; c++) f.push(l[c]);
            });
          }
        }, e[ft] = {
          appendData: a
        }, e[ar] = {
          persistent: !1,
          pure: !0,
          appendData: function (o) {
            this._data = o;
          },
          clean: function () {
            this._offset += this.count(), this._data = null;
          }
        }, e);
        function a(o) {
          for (var s = 0; s < o.length; s++) this._data.push(o[s]);
        }
      }(), r;
    }();
  var Gc = function (r) {
      P(r) || td("series.data or dataset.source must be an array.");
    },
    LY = (ka = {}, ka[at + "_" + or] = Gc, ka[at + "_" + ui] = Gc, ka[Pt] = Gc, ka[nr] = function (r, e) {
      for (var t = 0; t < e.length; t++) {
        var i = e[t].name;
        i == null && td("dimension name must not be null/undefined.");
      }
    }, ka[ft] = Gc, ka),
    AT = function (r, e, t, i) {
      return r[i];
    },
    yR = (za = {}, za[at + "_" + or] = function (r, e, t, i) {
      return r[i + e];
    }, za[at + "_" + ui] = function (r, e, t, i, n) {
      i += e;
      for (var a = n || [], o = r, s = 0; s < o.length; s++) {
        var l = o[s];
        a[s] = l ? l[i] : null;
      }
      return a;
    }, za[Pt] = AT, za[nr] = function (r, e, t, i, n) {
      for (var a = n || [], o = 0; o < t.length; o++) {
        var s = t[o].name,
          l = s != null ? r[s] : null;
        a[o] = l ? l[i] : null;
      }
      return a;
    }, za[ft] = AT, za);
  function Bm(r, e) {
    var t = yR[Hm(r, e)];
    return t;
  }
  var MT = function (r, e, t) {
      return r.length;
    },
    _R = (Ua = {}, Ua[at + "_" + or] = function (r, e, t) {
      return Math.max(0, r.length - e);
    }, Ua[at + "_" + ui] = function (r, e, t) {
      var i = r[0];
      return i ? Math.max(0, i.length - e) : 0;
    }, Ua[Pt] = MT, Ua[nr] = function (r, e, t) {
      var i = t[0].name,
        n = i != null ? r[i] : null;
      return n ? n.length : 0;
    }, Ua[ft] = MT, Ua);
  function Vm(r, e) {
    var t = _R[Hm(r, e)];
    return t;
  }
  var Um = function (r, e, t) {
      return r[e];
    },
    xR = (Ba = {}, Ba[at] = Um, Ba[Pt] = function (r, e, t) {
      return r[t];
    }, Ba[nr] = Um, Ba[ft] = function (r, e, t) {
      var i = Di(r);
      return i instanceof Array ? i[e] : i;
    }, Ba[ar] = Um, Ba);
  function Fm(r) {
    var e = xR[r];
    return e;
  }
  function Hm(r, e) {
    return r === at ? r + "_" + e : r;
  }
  function Fi(r, e, t) {
    if (r) {
      var i = r.getRawDataItem(e);
      if (i != null) {
        var n = r.getStore(),
          a = n.getSource().sourceFormat;
        if (t != null) {
          var o = r.getDimensionIndex(t),
            s = n.getDimensionProperty(o);
          return Fm(a)(i, o, s);
        } else {
          var l = i;
          return a === ft && (l = Di(i)), l;
        }
      }
    }
  }
  var SR = /\{@(.+?)\}/g,
    DT = function () {
      function r() {}
      return r.prototype.getDataParams = function (e, t) {
        var i = this.getData(t),
          n = this.getRawValue(e, t),
          a = i.getRawIndex(e),
          o = i.getName(e),
          s = i.getRawDataItem(e),
          l = i.getItemVisual(e, "style"),
          u = l && l[i.getItemVisual(e, "drawType") || "fill"],
          f = l && l.stroke,
          c = this.mainType,
          p = c === "series",
          h = i.userOutput && i.userOutput.get();
        return {
          componentType: c,
          componentSubType: this.subType,
          componentIndex: this.componentIndex,
          seriesType: p ? this.subType : null,
          seriesIndex: this.seriesIndex,
          seriesId: p ? this.id : null,
          seriesName: p ? this.name : null,
          name: o,
          dataIndex: a,
          data: s,
          dataType: t,
          value: n,
          color: u,
          borderColor: f,
          dimensionNames: h ? h.fullDimensions : null,
          encode: h ? h.encode : null,
          $vars: ["seriesName", "name", "value"]
        };
      }, r.prototype.getFormattedLabel = function (e, t, i, n, a, o) {
        t = t || "normal";
        var s = this.getData(i),
          l = this.getDataParams(e, i);
        if (o && (l.value = o.interpolatedValue), n != null && P(l.value) && (l.value = l.value[n]), !a) {
          var u = s.getItemModel(e);
          a = u.get(t === "normal" ? ["label", "formatter"] : [t, "label", "formatter"]);
        }
        if (Y(a)) return l.status = t, l.dimensionIndex = n, a(l);
        if (U(a)) {
          var f = Jo(a, l);
          return f.replace(SR, function (c, p) {
            var h = p.length,
              v = p;
            v.charAt(0) === "[" && v.charAt(h - 1) === "]" && (v = +v.slice(1, h - 1));
            var d = Fi(s, e, v);
            if (o && P(o.interpolatedValue)) {
              var g = s.getDimensionIndex(v);
              g >= 0 && (d = o.interpolatedValue[g]);
            }
            return d != null ? d + "" : "";
          });
        }
      }, r.prototype.getRawValue = function (e, t) {
        return Fi(this.getData(t), e);
      }, r.prototype.formatTooltip = function (e, t, i) {}, r;
    }();
  function Gm(r) {
    var e, t;
    return V(r) ? r.type && (t = r) : e = r, {
      text: e,
      frag: t
    };
  }
  function Cn(r) {
    return new bR(r);
  }
  var bR = function () {
    function r(e) {
      e = e || {}, this._reset = e.reset, this._plan = e.plan, this._count = e.count, this._onDirty = e.onDirty, this._dirty = !0;
    }
    return r.prototype.perform = function (e) {
      var t = this._upstream,
        i = e && e.skip;
      if (this._dirty && t) {
        var n = this.context;
        n.data = n.outputData = t.context.outputData;
      }
      this.__pipeline && (this.__pipeline.currentTask = this);
      var a;
      this._plan && !i && (a = this._plan(this.context));
      var o = f(this._modBy),
        s = this._modDataCount || 0,
        l = f(e && e.modBy),
        u = e && e.modDataCount || 0;
      (o !== l || s !== u) && (a = "reset");
      function f(y) {
        return !(y >= 1) && (y = 1), y;
      }
      var c;
      (this._dirty || a === "reset") && (this._dirty = !1, c = this._doReset(i)), this._modBy = l, this._modDataCount = u;
      var p = e && e.step;
      if (t ? this._dueEnd = t._outputDueEnd : this._dueEnd = this._count ? this._count(this.context) : 1 / 0, this._progress) {
        var h = this._dueIndex,
          v = Math.min(p != null ? this._dueIndex + p : 1 / 0, this._dueEnd);
        if (!i && (c || h < v)) {
          var d = this._progress;
          if (P(d)) for (var g = 0; g < d.length; g++) this._doProgress(d[g], h, v, l, u);else this._doProgress(d, h, v, l, u);
        }
        this._dueIndex = v;
        var m = this._settedOutputEnd != null ? this._settedOutputEnd : v;
        this._outputDueEnd = m;
      } else this._dueIndex = this._outputDueEnd = this._settedOutputEnd != null ? this._settedOutputEnd : this._dueEnd;
      return this.unfinished();
    }, r.prototype.dirty = function () {
      this._dirty = !0, this._onDirty && this._onDirty(this.context);
    }, r.prototype._doProgress = function (e, t, i, n, a) {
      ET.reset(t, i, n, a), this._callingProgress = e, this._callingProgress({
        start: t,
        end: i,
        count: i - t,
        next: ET.next
      }, this.context);
    }, r.prototype._doReset = function (e) {
      this._dueIndex = this._outputDueEnd = this._dueEnd = 0, this._settedOutputEnd = null;
      var t, i;
      !e && this._reset && (t = this._reset(this.context), t && t.progress && (i = t.forceFirstProgress, t = t.progress), P(t) && !t.length && (t = null)), this._progress = t, this._modBy = this._modDataCount = null;
      var n = this._downstream;
      return n && n.dirty(), i;
    }, r.prototype.unfinished = function () {
      return this._progress && this._dueIndex < this._dueEnd;
    }, r.prototype.pipe = function (e) {
      (this._downstream !== e || this._dirty) && (this._downstream = e, e._upstream = this, e.dirty());
    }, r.prototype.dispose = function () {
      this._disposed || (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, this._disposed = !0);
    }, r.prototype.getUpstream = function () {
      return this._upstream;
    }, r.prototype.getDownstream = function () {
      return this._downstream;
    }, r.prototype.setOutputEnd = function (e) {
      this._outputDueEnd = this._settedOutputEnd = e;
    }, r;
  }();
  var ET = function () {
    var r,
      e,
      t,
      i,
      n,
      a = {
        reset: function (l, u, f, c) {
          e = l, r = u, t = f, i = c, n = Math.ceil(i / t), a.next = t > 1 && i > 0 ? s : o;
        }
      };
    return a;
    function o() {
      return e < r ? e++ : null;
    }
    function s() {
      var l = e % n * t + Math.ceil(e / n),
        u = e >= r ? null : l < i ? l : e;
      return e++, u;
    }
  }();
  function as(r, e) {
    var t = e && e.type;
    return t === "ordinal" ? r : (t === "time" && !ce(r) && r != null && r !== "-" && (r = +It(r)), r == null || r === "" ? NaN : Number(r));
  }
  var GY = H({
    number: function (r) {
      return parseFloat(r);
    },
    time: function (r) {
      return +It(r);
    },
    trim: function (r) {
      return U(r) ? vt(r) : r;
    }
  });
  var TR = {
      lt: function (r, e) {
        return r < e;
      },
      lte: function (r, e) {
        return r <= e;
      },
      gt: function (r, e) {
        return r > e;
      },
      gte: function (r, e) {
        return r >= e;
      }
    },
    WY = function () {
      function r(e, t) {
        if (!ce(t)) {
          var i = "";
          dt(i);
        }
        this._opFn = TR[e], this._rvalFloat = _r(t);
      }
      return r.prototype.evaluate = function (e) {
        return ce(e) ? this._opFn(e, this._rvalFloat) : this._opFn(_r(e), this._rvalFloat);
      }, r;
    }(),
    IT = function () {
      function r(e, t) {
        var i = e === "desc";
        this._resultLT = i ? 1 : -1, t == null && (t = i ? "min" : "max"), this._incomparable = t === "min" ? -1 / 0 : 1 / 0;
      }
      return r.prototype.evaluate = function (e, t) {
        var i = ce(e) ? e : _r(e),
          n = ce(t) ? t : _r(t),
          a = isNaN(i),
          o = isNaN(n);
        if (a && (i = this._incomparable), o && (n = this._incomparable), a && o) {
          var s = U(e),
            l = U(t);
          s && (i = l ? e : 0), l && (n = s ? t : 0);
        }
        return i < n ? this._resultLT : i > n ? -this._resultLT : 0;
      }, r;
    }();
  var YY = function () {
    function r(e, t) {
      this._rval = t, this._isEQ = e, this._rvalTypeof = typeof t, this._rvalFloat = _r(t);
    }
    return r.prototype.evaluate = function (e) {
      var t = e === this._rval;
      if (!t) {
        var i = typeof e;
        i !== this._rvalTypeof && (i === "number" || this._rvalTypeof === "number") && (t = _r(e) === this._rvalFloat);
      }
      return this._isEQ ? t : !t;
    }, r;
  }();
  function Yc(r) {
    var e = "",
      t = -1 / 0,
      i = -1 / 0,
      n = 1 / 0,
      a = 1 / 0;
    return r && (r.g != null && (e += "G" + r.g, t = r.g), r.ge != null && (e += "GE" + r.ge, i = r.ge), r.l != null && (e += "L" + r.l, n = r.l), r.le != null && (e += "LE" + r.le, a = r.le)), {
      key: e,
      g: t,
      ge: i,
      l: n,
      le: a
    };
  }
  function Xc(r, e) {
    return e > r.g && e >= r.ge && e < r.l && e <= r.le;
  }
  var wR = function () {
    function r() {}
    return r.prototype.getRawData = function () {
      throw new Error("not supported");
    }, r.prototype.getRawDataItem = function (e) {
      throw new Error("not supported");
    }, r.prototype.cloneRawData = function () {}, r.prototype.getDimensionInfo = function (e) {}, r.prototype.cloneAllDimensionInfo = function () {}, r.prototype.count = function () {}, r.prototype.retrieveValue = function (e, t) {}, r.prototype.retrieveValueFromItem = function (e, t) {}, r.prototype.convertValue = function (e, t) {
      return as(e, t);
    }, r;
  }();
  function CR(r, e) {
    var t = new wR(),
      i = r.data,
      n = t.sourceFormat = r.sourceFormat,
      a = r.startIndex,
      o = "";
    r.seriesLayoutBy !== or && dt(o);
    var s = [],
      l = {},
      u = r.dimensionsDefine;
    if (u) T(u, function (d, g) {
      var m = d.name,
        y = {
          index: g,
          name: m,
          displayName: d.displayName
        };
      if (s.push(y), m != null) {
        var _ = "";
        Oe(l, m) && dt(_), l[m] = y;
      }
    });else for (var f = 0; f < r.dimensionsDetectedCount; f++) s.push({
      index: f
    });
    var c = Bm(n, or);
    e.__isBuiltIn && (t.getRawDataItem = function (d) {
      return c(i, a, s, d);
    }, t.getRawData = W(AR, null, r)), t.cloneRawData = W(MR, null, r);
    var p = Vm(n, or);
    t.count = W(p, null, i, a, s);
    var h = Fm(n);
    t.retrieveValue = function (d, g) {
      var m = c(i, a, s, d);
      return v(m, g);
    };
    var v = t.retrieveValueFromItem = function (d, g) {
      if (d != null) {
        var m = s[g];
        if (m) return h(d, g, m.name);
      }
    };
    return t.getDimensionInfo = W(DR, null, s, l), t.cloneAllDimensionInfo = W(ER, null, s), t;
  }
  function AR(r) {
    var e = r.sourceFormat;
    if (!Wm(e)) {
      var t = "";
      dt(t);
    }
    return r.data;
  }
  function MR(r) {
    var e = r.sourceFormat,
      t = r.data;
    if (!Wm(e)) {
      var i = "";
      dt(i);
    }
    if (e === at) {
      for (var n = [], a = 0, o = t.length; a < o; a++) n.push(t[a].slice());
      return n;
    } else if (e === Pt) {
      for (var n = [], a = 0, o = t.length; a < o; a++) n.push(R({}, t[a]));
      return n;
    }
  }
  function DR(r, e, t) {
    if (t != null) {
      if (ce(t) || !isNaN(t) && !Oe(e, t)) return r[t];
      if (Oe(e, t)) return e[t];
    }
  }
  function ER(r) {
    return Z(r);
  }
  var OT = H();
  function LT(r) {
    r = Z(r);
    var e = r.type,
      t = "";
    e || dt(t);
    var i = e.split(":");
    i.length !== 2 && dt(t);
    var n = !1;
    i[0] === "echarts" && (e = i[1], n = !0), r.__isBuiltIn = n, OT.set(e, r);
  }
  function PT(r, e, t) {
    var i = Re(r),
      n = i.length,
      a = "";
    n || dt(a);
    for (var o = 0, s = n; o < s; o++) {
      var l = i[o];
      e = IR(l, e, t, n === 1 ? null : o), o !== s - 1 && (e.length = Math.max(e.length, 1));
    }
    return e;
  }
  function IR(r, e, t, i) {
    var n = "";
    e.length || dt(n), V(r) || dt(n);
    var a = r.type,
      o = OT.get(a);
    o || dt(n);
    var s = k(e, function (f) {
        return CR(f, o);
      }),
      l = Re(o.transform({
        upstream: s[0],
        upstreamList: s,
        config: Z(r.config)
      }));
    if (0 && r.print) var u;
    return k(l, function (f, c) {
      var p = "";
      V(f) || dt(p), f.data || dt(p);
      var h = zm(f.data);
      Wm(h) || dt(p);
      var v,
        d = e[0];
      if (d && c === 0 && !f.dimensions) {
        var g = d.startIndex;
        g && (f.data = d.data.slice(0, g).concat(f.data)), v = {
          seriesLayoutBy: or,
          sourceHeader: g,
          dimensions: d.metaRawOption.dimensions
        };
      } else v = {
        seriesLayoutBy: or,
        sourceHeader: 0,
        dimensions: f.dimensions
      };
      return Bl(f.data, v, null);
    });
  }
  function Wm(r) {
    return r === at || r === Pt;
  }
  var OR = typeof Uint32Array === dn ? Array : Uint32Array,
    LR = typeof Uint16Array === dn ? Array : Uint16Array,
    Xm = typeof Int32Array === dn ? Array : Int32Array,
    RT = typeof Float64Array === dn ? Array : Float64Array,
    kT = {
      float: RT,
      int: Xm,
      ordinal: Array,
      number: Array,
      time: RT
    },
    Ym;
  function os(r) {
    return r > 65535 ? OR : LR;
  }
  function PR(r) {
    var e = r.constructor;
    return e === Array ? r.slice() : new e(r);
  }
  function NT(r, e, t, i, n) {
    var a = kT[t || "float"];
    if (n) {
      var o = r[e],
        s = o && o.length;
      if (s !== i) {
        for (var l = new a(i), u = 0; u < s; u++) l[u] = o[u];
        r[e] = l;
      }
    } else r[e] = new a(i);
  }
  var RR = function () {
      function r() {
        this._chunks = [], this._rawExtent = [], this._extent = [], this._count = 0, this._rawCount = 0, this._calcDimNameToIdx = H();
      }
      return r.prototype.initData = function (e, t, i) {
        this._provider = e, this._chunks = [], this._indices = null, this.getRawIndex = this._getRawIdxIdentity;
        var n = e.getSource(),
          a = this.defaultDimValueGetter = Ym[n.sourceFormat];
        this._dimValueGetter = i || a, this._rawExtent = [];
        var o = Hc(n);
        this._dimensions = k(t, function (s) {
          return {
            type: s.type,
            property: s.property
          };
        }), this._initDataFromProvider(0, e.count());
      }, r.prototype.getProvider = function () {
        return this._provider;
      }, r.prototype.getSource = function () {
        return this._provider.getSource();
      }, r.prototype.ensureCalculationDimension = function (e, t) {
        var i = this._calcDimNameToIdx,
          n = this._dimensions,
          a = i.get(e);
        if (a != null) {
          if (n[a].type === t) return a;
        } else a = n.length;
        return n[a] = {
          type: t
        }, i.set(e, a), this._chunks[a] = new kT[t || "float"](this._rawCount), this._rawExtent[a] = St(), a;
      }, r.prototype.collectOrdinalMeta = function (e, t) {
        var i = this._chunks[e],
          n = this._dimensions[e],
          a = this._rawExtent,
          o = n.ordinalOffset || 0,
          s = i.length;
        o === 0 && (a[e] = St());
        for (var l = a[e], u = o; u < s; u++) {
          var f = i[u] = t.parseAndCollect(i[u]);
          isNaN(f) || (l[0] = Math.min(f, l[0]), l[1] = Math.max(f, l[1]));
        }
        n.ordinalMeta = t, n.ordinalOffset = s, n.type = "ordinal";
      }, r.prototype.getOrdinalMeta = function (e) {
        var t = this._dimensions[e],
          i = t.ordinalMeta;
        return i;
      }, r.prototype.getDimensionProperty = function (e) {
        var t = this._dimensions[e];
        return t && t.property;
      }, r.prototype.appendData = function (e) {
        var t = this._provider,
          i = this.count();
        t.appendData(e);
        var n = t.count();
        return t.persistent || (n += i), i < n && this._initDataFromProvider(i, n, !0), [i, n];
      }, r.prototype.appendValues = function (e, t) {
        for (var i = this._chunks, n = this._dimensions, a = n.length, o = this._rawExtent, s = this.count(), l = s + Math.max(e.length, t || 0), u = 0; u < a; u++) {
          var f = n[u];
          NT(i, u, f.type, l, !0);
        }
        for (var c = [], p = s; p < l; p++) for (var h = p - s, v = 0; v < a; v++) {
          var f = n[v],
            d = Ym.arrayRows.call(this, e[h] || c, f.property, h, v);
          i[v][p] = d;
          var g = o[v];
          d < g[0] && (g[0] = d), d > g[1] && (g[1] = d);
        }
        return this._rawCount = this._count = l, {
          start: s,
          end: l
        };
      }, r.prototype._initDataFromProvider = function (e, t, i) {
        for (var n = this._provider, a = this._chunks, o = this._dimensions, s = o.length, l = this._rawExtent, u = k(o, function (y) {
            return y.property;
          }), f = 0; f < s; f++) {
          var c = o[f];
          l[f] || (l[f] = St()), NT(a, f, c.type, t, i);
        }
        if (n.fillStorage) n.fillStorage(e, t, a, l);else for (var p = [], h = e; h < t; h++) {
          p = n.getItem(h, p);
          for (var v = 0; v < s; v++) {
            var d = a[v],
              g = this._dimValueGetter(p, u[v], h, v);
            d[h] = g;
            var m = l[v];
            g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
          }
        }
        !n.persistent && n.clean && n.clean(), this._rawCount = this._count = t, this._extent = [];
      }, r.prototype.count = function () {
        return this._count;
      }, r.prototype.get = function (e, t) {
        if (!(t >= 0 && t < this._count)) return NaN;
        var i = this._chunks[e];
        return i ? i[this.getRawIndex(t)] : NaN;
      }, r.prototype.getValues = function (e, t) {
        var i = [],
          n = [];
        if (t == null) {
          t = e, e = [];
          for (var a = 0; a < this._dimensions.length; a++) n.push(a);
        } else n = e;
        for (var a = 0, o = n.length; a < o; a++) i.push(this.get(n[a], t));
        return i;
      }, r.prototype.getByRawIndex = function (e, t) {
        if (!(t >= 0 && t < this._rawCount)) return NaN;
        var i = this._chunks[e];
        return i ? i[t] : NaN;
      }, r.prototype.getSum = function (e) {
        var t = this._chunks[e],
          i = 0;
        if (t) for (var n = 0, a = this.count(); n < a; n++) {
          var o = this.get(e, n);
          isNaN(o) || (i += o);
        }
        return i;
      }, r.prototype.getMedian = function (e) {
        var t = [];
        this.each([e], function (n) {
          isNaN(n) || t.push(n);
        }), it(t);
        var i = this.count();
        return i === 0 ? 0 : i % 2 === 1 ? t[(i - 1) / 2] : (t[i / 2] + t[i / 2 - 1]) / 2;
      }, r.prototype.indexOfRawIndex = function (e) {
        if (e >= this._rawCount || e < 0) return -1;
        if (!this._indices) return e;
        var t = this._indices,
          i = t[e];
        if (i != null && i < this._count && i === e) return e;
        for (var n = 0, a = this._count - 1; n <= a;) {
          var o = (n + a) / 2 | 0;
          if (t[o] < e) n = o + 1;else if (t[o] > e) a = o - 1;else return o;
        }
        return -1;
      }, r.prototype.getIndices = function () {
        var e,
          t = this._indices;
        if (t) {
          var i = t.constructor,
            n = this._count;
          if (i === Array) {
            e = new i(n);
            for (var a = 0; a < n; a++) e[a] = t[a];
          } else e = new i(t.buffer, 0, n);
        } else {
          var i = os(this._rawCount);
          e = new i(this.count());
          for (var a = 0; a < e.length; a++) e[a] = a;
        }
        return e;
      }, r.prototype.filter = function (e, t) {
        if (!this._count) return this;
        for (var i = this.clone(), n = i.count(), a = os(i._rawCount), o = new a(n), s = [], l = e.length, u = 0, f = e[0], c = i._chunks, p = 0; p < n; p++) {
          var h = void 0,
            v = i.getRawIndex(p);
          if (l === 0) h = t(p);else if (l === 1) {
            var d = c[f][v];
            h = t(d, p);
          } else {
            for (var g = 0; g < l; g++) s[g] = c[e[g]][v];
            s[g] = p, h = t.apply(null, s);
          }
          h && (o[u++] = v);
        }
        return u < n && (i._indices = o), i._count = u, i._extent = [], i._updateGetRawIdx(), i;
      }, r.prototype.selectRange = function (e) {
        var t = this.clone(),
          i = t._count;
        if (!i) return this;
        var n = ne(e),
          a = n.length;
        if (!a) return this;
        var o = t.count(),
          s = os(t._rawCount),
          l = new s(o),
          u = 0,
          f = n[0],
          c = e[f][0],
          p = e[f][1],
          h = t._chunks,
          v = !1;
        if (!t._indices) {
          var d = 0;
          if (a === 1) {
            for (var g = h[n[0]], m = 0; m < i; m++) {
              var y = g[m];
              (y >= c && y <= p || isNaN(y)) && (l[u++] = d), d++;
            }
            v = !0;
          } else if (a === 2) {
            for (var g = h[n[0]], _ = h[n[1]], x = e[n[1]][0], S = e[n[1]][1], m = 0; m < i; m++) {
              var y = g[m],
                b = _[m];
              (y >= c && y <= p || isNaN(y)) && (b >= x && b <= S || isNaN(b)) && (l[u++] = d), d++;
            }
            v = !0;
          }
        }
        if (!v) if (a === 1) for (var m = 0; m < o; m++) {
          var w = t.getRawIndex(m),
            y = h[n[0]][w];
          (y >= c && y <= p || isNaN(y)) && (l[u++] = w);
        } else for (var m = 0; m < o; m++) {
          for (var C = !0, w = t.getRawIndex(m), M = 0; M < a; M++) {
            var A = n[M],
              y = h[A][w];
            (y < e[A][0] || y > e[A][1]) && (C = !1);
          }
          C && (l[u++] = t.getRawIndex(m));
        }
        return u < o && (t._indices = l), t._count = u, t._extent = [], t._updateGetRawIdx(), t;
      }, r.prototype.map = function (e, t) {
        var i = this.clone(e);
        return this._updateDims(i, e, t), i;
      }, r.prototype.modify = function (e, t) {
        this._updateDims(this, e, t);
      }, r.prototype._updateDims = function (e, t, i) {
        for (var n = e._chunks, a = [], o = t.length, s = e.count(), l = [], u = e._rawExtent, f = 0; f < t.length; f++) u[t[f]] = St();
        for (var c = 0; c < s; c++) {
          for (var p = e.getRawIndex(c), h = 0; h < o; h++) l[h] = n[t[h]][p];
          l[o] = c;
          var v = i && i.apply(null, l);
          if (v != null) {
            typeof v != "object" && (a[0] = v, v = a);
            for (var f = 0; f < v.length; f++) {
              var d = t[f],
                g = v[f],
                m = u[d],
                y = n[d];
              y && (y[p] = g), g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
            }
          }
        }
      }, r.prototype.lttbDownSample = function (e, t) {
        var i = this.clone([e], !0),
          n = i._chunks,
          a = n[e],
          o = this.count(),
          s = 0,
          l = Math.floor(1 / t),
          u = this.getRawIndex(0),
          f,
          c,
          p,
          h = new (os(this._rawCount))(Math.min((Math.ceil(o / l) + 2) * 2, o));
        h[s++] = u;
        for (var v = 1; v < o - 1; v += l) {
          for (var d = Math.min(v + l, o - 1), g = Math.min(v + l * 2, o), m = (g + d) / 2, y = 0, _ = d; _ < g; _++) {
            var x = this.getRawIndex(_),
              S = a[x];
            isNaN(S) || (y += S);
          }
          y /= g - d;
          var b = v,
            w = Math.min(v + l, o),
            C = v - 1,
            M = a[u];
          f = -1, p = b;
          for (var A = -1, D = 0, _ = b; _ < w; _++) {
            var x = this.getRawIndex(_),
              S = a[x];
            if (isNaN(S)) {
              D++, A < 0 && (A = x);
              continue;
            }
            c = Math.abs((C - m) * (S - M) - (C - _) * (y - M)), c > f && (f = c, p = x);
          }
          D > 0 && D < w - b && (h[s++] = Math.min(A, p), p = Math.max(A, p)), h[s++] = p, u = p;
        }
        return h[s++] = this.getRawIndex(o - 1), i._count = s, i._indices = h, i.getRawIndex = this._getRawIdx, i;
      }, r.prototype.minmaxDownSample = function (e, t) {
        for (var i = this.clone([e], !0), n = i._chunks, a = Math.floor(1 / t), o = n[e], s = this.count(), l = new (os(this._rawCount))(Math.ceil(s / a) * 2), u = 0, f = 0; f < s; f += a) {
          var c = f,
            p = o[this.getRawIndex(c)],
            h = f,
            v = o[this.getRawIndex(h)],
            d = a;
          f + a > s && (d = s - f);
          for (var g = 0; g < d; g++) {
            var m = this.getRawIndex(f + g),
              y = o[m];
            y < p && (p = y, c = f + g), y > v && (v = y, h = f + g);
          }
          var _ = this.getRawIndex(c),
            x = this.getRawIndex(h);
          c < h ? (l[u++] = _, l[u++] = x) : (l[u++] = x, l[u++] = _);
        }
        return i._count = u, i._indices = l, i._updateGetRawIdx(), i;
      }, r.prototype.downSample = function (e, t, i, n) {
        for (var a = this.clone([e], !0), o = a._chunks, s = [], l = Math.floor(1 / t), u = o[e], f = this.count(), c = a._rawExtent[e] = St(), p = new (os(this._rawCount))(Math.ceil(f / l)), h = 0, v = 0; v < f; v += l) {
          l > f - v && (l = f - v, s.length = l);
          for (var d = 0; d < l; d++) {
            var g = this.getRawIndex(v + d);
            s[d] = u[g];
          }
          var m = i(s),
            y = this.getRawIndex(Math.min(v + n(s, m) || 0, f - 1));
          u[y] = m, m < c[0] && (c[0] = m), m > c[1] && (c[1] = m), p[h++] = y;
        }
        return a._count = h, a._indices = p, a._updateGetRawIdx(), a;
      }, r.prototype.each = function (e, t) {
        if (this._count) for (var i = e.length, n = this._chunks, a = 0, o = this.count(); a < o; a++) {
          var s = this.getRawIndex(a);
          switch (i) {
            case 0:
              t(a);
              break;
            case 1:
              t(n[e[0]][s], a);
              break;
            case 2:
              t(n[e[0]][s], n[e[1]][s], a);
              break;
            default:
              for (var l = 0, u = []; l < i; l++) u[l] = n[e[l]][s];
              u[l] = a, t.apply(null, u);
          }
        }
      }, r.prototype.getDataExtent = function (e, t) {
        var i = this._chunks[e],
          n = St();
        if (!i) return n;
        var a = this.count(),
          o = !this._indices && !t;
        if (o) return this._rawExtent[e].slice();
        var s = this._extent,
          l = s[e] || (s[e] = {}),
          u = Yc(t),
          f = u.key,
          c = l[f];
        if (c) return c.slice();
        for (var p = n[0], h = n[1], v = 0; v < a; v++) {
          var d = this.getRawIndex(v),
            g = i[d];
          (!t || Xc(u, g)) && (g < p && (p = g), g > h && (h = g));
        }
        return l[f] = [p, h];
      }, r.prototype.getRawDataItem = function (e) {
        var t = this.getRawIndex(e);
        if (this._provider.persistent) return this._provider.getItem(t);
        for (var i = [], n = this._chunks, a = 0; a < n.length; a++) i.push(n[a][t]);
        return i;
      }, r.prototype.clone = function (e, t) {
        var i = new r(),
          n = this._chunks,
          a = e && wt(e, function (s, l) {
            return s[l] = !0, s;
          }, {});
        if (a) for (var o = 0; o < n.length; o++) i._chunks[o] = a[o] ? PR(n[o]) : n[o];else i._chunks = n;
        return this._copyCommonProps(i), t || (i._indices = this._cloneIndices()), i._updateGetRawIdx(), i;
      }, r.prototype._copyCommonProps = function (e) {
        e._count = this._count, e._rawCount = this._rawCount, e._provider = this._provider, e._dimensions = this._dimensions, e._extent = Z(this._extent), e._rawExtent = Z(this._rawExtent);
      }, r.prototype._cloneIndices = function () {
        if (this._indices) {
          var e = this._indices.constructor,
            t = void 0;
          if (e === Array) {
            var i = this._indices.length;
            t = new e(i);
            for (var n = 0; n < i; n++) t[n] = this._indices[n];
          } else t = new e(this._indices);
          return t;
        }
        return null;
      }, r.prototype._getRawIdxIdentity = function (e) {
        return e;
      }, r.prototype._getRawIdx = function (e) {
        return e < this._count && e >= 0 ? this._indices[e] : -1;
      }, r.prototype._updateGetRawIdx = function () {
        this.getRawIndex = this._indices ? this._getRawIdx : this._getRawIdxIdentity;
      }, r.internalField = function () {
        function e(t, i, n, a) {
          return as(t[a], this._dimensions[a]);
        }
        Ym = {
          arrayRows: e,
          objectRows: function (t, i, n, a) {
            return as(t[i], this._dimensions[a]);
          },
          keyedColumns: e,
          original: function (t, i, n, a) {
            var o = t && (t.value == null ? t : t.value);
            return as(o instanceof Array ? o[a] : o, this._dimensions[a]);
          },
          typedArray: function (t, i, n, a) {
            return t[a];
          }
        };
      }(), r;
    }(),
    Vl = RR;
  var UT = function () {
    function r(e) {
      this._sourceList = [], this._storeList = [], this._upstreamSignList = [], this._versionSignBase = 0, this._dirty = !0, this._sourceHost = e;
    }
    return r.prototype.dirty = function () {
      this._setLocalSource([], []), this._storeList = [], this._dirty = !0;
    }, r.prototype._setLocalSource = function (e, t) {
      this._sourceList = e, this._upstreamSignList = t, this._versionSignBase++, this._versionSignBase > 9e10 && (this._versionSignBase = 0);
    }, r.prototype._getVersionSign = function () {
      return this._sourceHost.uid + "_" + this._versionSignBase;
    }, r.prototype.prepareSource = function () {
      this._isDirty() && (this._createSource(), this._dirty = !1);
    }, r.prototype._createSource = function () {
      this._setLocalSource([], []);
      var e = this._sourceHost,
        t = this._getUpstreamSourceManagers(),
        i = !!t.length,
        n,
        a;
      if (Zc(e)) {
        var o = e,
          s = void 0,
          l = void 0,
          u = void 0;
        if (i) {
          var f = t[0];
          f.prepareSource(), u = f.getSource(), s = u.data, l = u.sourceFormat, a = [f._getVersionSign()];
        } else s = o.get("data", !0), l = Ue(s) ? ar : ft, a = [];
        var c = this._getSourceMetaRawOption() || {},
          p = u && u.metaRawOption || {},
          h = G(c.seriesLayoutBy, p.seriesLayoutBy) || null,
          v = G(c.sourceHeader, p.sourceHeader),
          d = G(c.dimensions, p.dimensions),
          g = h !== p.seriesLayoutBy || !!v != !!p.sourceHeader || d;
        n = g ? [Bl(s, {
          seriesLayoutBy: h,
          sourceHeader: v,
          dimensions: d
        }, l)] : [];
      } else {
        var m = e;
        if (i) {
          var y = this._applyTransform(t);
          n = y.sourceList, a = y.upstreamSignList;
        } else {
          var _ = m.get("source", !0);
          n = [Bl(_, this._getSourceMetaRawOption(), null)], a = [];
        }
      }
      this._setLocalSource(n, a);
    }, r.prototype._applyTransform = function (e) {
      var t = this._sourceHost,
        i = t.get("transform", !0),
        n = t.get("fromTransformResult", !0);
      if (n != null) {
        var a = "";
        e.length !== 1 && zT(a);
      }
      var o,
        s = [],
        l = [];
      return T(e, function (u) {
        u.prepareSource();
        var f = u.getSource(n || 0),
          c = "";
        n != null && !f && zT(c), s.push(f), l.push(u._getVersionSign());
      }), i ? o = PT(i, s, {
        datasetIndex: t.componentIndex
      }) : n != null && (o = [TT(s[0])]), {
        sourceList: o,
        upstreamSignList: l
      };
    }, r.prototype._isDirty = function () {
      if (this._dirty) return !0;
      for (var e = this._getUpstreamSourceManagers(), t = 0; t < e.length; t++) {
        var i = e[t];
        if (i._isDirty() || this._upstreamSignList[t] !== i._getVersionSign()) return !0;
      }
    }, r.prototype.getSource = function (e) {
      e = e || 0;
      var t = this._sourceList[e];
      if (!t) {
        var i = this._getUpstreamSourceManagers();
        return i[0] && i[0].getSource(e);
      }
      return t;
    }, r.prototype.getSharedDataStore = function (e) {
      var t = e.makeStoreSchema();
      return this._innerGetDataStore(t.dimensions, e.source, t.hash);
    }, r.prototype._innerGetDataStore = function (e, t, i) {
      var n = 0,
        a = this._storeList,
        o = a[n];
      o || (o = a[n] = {});
      var s = o[i];
      if (!s) {
        var l = this._getUpstreamSourceManagers()[0];
        Zc(this._sourceHost) && l ? s = l._innerGetDataStore(e, t, i) : (s = new Vl(), s.initData(new Wc(t, e.length), e)), o[i] = s;
      }
      return s;
    }, r.prototype._getUpstreamSourceManagers = function () {
      var e = this._sourceHost;
      if (Zc(e)) {
        var t = Lm(e);
        return t ? [t.getSourceManager()] : [];
      } else return k(iT(e), function (i) {
        return i.getSourceManager();
      });
    }, r.prototype._getSourceMetaRawOption = function () {
      var e = this._sourceHost,
        t,
        i,
        n;
      if (Zc(e)) t = e.get("seriesLayoutBy", !0), i = e.get("sourceHeader", !0), n = e.get("dimensions", !0);else if (!this._getUpstreamSourceManagers().length) {
        var a = e;
        t = a.get("seriesLayoutBy", !0), i = a.get("sourceHeader", !0), n = a.get("dimensions", !0);
      }
      return {
        seriesLayoutBy: t,
        sourceHeader: i,
        dimensions: n
      };
    }, r;
  }();
  function Zc(r) {
    return r.mainType === "series";
  }
  function zT(r) {
    throw new Error(r);
  }
  var NR = "line-height:1";
  function BT(r) {
    var e = r.lineHeight;
    return e == null ? NR : "line-height:" + Qe(e + "") + "px";
  }
  function VT(r, e) {
    var t = r.color || F.color.tertiary,
      i = r.fontSize || 12,
      n = r.fontWeight || "400",
      a = r.color || F.color.secondary,
      o = r.fontSize || 14,
      s = r.fontWeight || "900";
    return e === "html" ? {
      nameStyle: "font-size:" + Qe(i + "") + "px;color:" + Qe(t) + ";font-weight:" + Qe(n + ""),
      valueStyle: "font-size:" + Qe(o + "") + "px;color:" + Qe(a) + ";font-weight:" + Qe(s + "")
    } : {
      nameStyle: {
        fontSize: i,
        fill: t,
        fontWeight: n
      },
      valueStyle: {
        fontSize: o,
        fill: a,
        fontWeight: s
      }
    };
  }
  var kR = [0, 10, 20, 30],
    zR = ["", "\n", "\n\n", "\n\n\n"];
  function Va(r, e) {
    return e.type = r, e;
  }
  function Zm(r) {
    return r.type === "section";
  }
  function FT(r) {
    return Zm(r) ? UR : BR;
  }
  function HT(r) {
    if (Zm(r)) {
      var e = 0,
        t = r.blocks.length,
        i = t > 1 || t > 0 && !r.noHeader;
      return T(r.blocks, function (n) {
        var a = HT(n);
        a >= e && (e = a + +(i && (!a || Zm(n) && !n.noHeader)));
      }), e;
    }
    return 0;
  }
  function UR(r, e, t, i) {
    var n = e.noHeader,
      a = VR(HT(e)),
      o = [],
      s = e.blocks || [];
    Le(!s || P(s)), s = s || [];
    var l = r.orderMode;
    if (e.sortBlocks && l) {
      s = s.slice();
      var u = {
        valueAsc: "asc",
        valueDesc: "desc"
      };
      if (Oe(u, l)) {
        var f = new IT(u[l], null);
        s.sort(function (d, g) {
          return f.evaluate(d.sortParam, g.sortParam);
        });
      } else l === "seriesDesc" && s.reverse();
    }
    T(s, function (d, g) {
      var m = e.valueFormatter,
        y = FT(d)(m ? R(R({}, r), {
          valueFormatter: m
        }) : r, d, g > 0 ? a.html : 0, i);
      y != null && o.push(y);
    });
    var c = r.renderMode === "richText" ? o.join(a.richText) : qm(i, o.join(""), n ? t : a.html);
    if (n) return c;
    var p = Mc(e.header, "ordinal", r.useUTC),
      h = VT(i, r.renderMode).nameStyle,
      v = BT(i);
    return r.renderMode === "richText" ? GT(r, p, h) + a.richText + c : qm(i, '<div style="' + h + ";" + v + ';">' + Qe(p) + "</div>" + c, t);
  }
  function BR(r, e, t, i) {
    var n = r.renderMode,
      a = e.noName,
      o = e.noValue,
      s = !e.markerType,
      l = e.name,
      u = r.useUTC,
      f = e.valueFormatter || r.valueFormatter || function (x) {
        return x = P(x) ? x : [x], k(x, function (S, b) {
          return Mc(S, P(h) ? h[b] : h, u);
        });
      };
    if (!(a && o)) {
      var c = s ? "" : r.markupStyleCreator.makeTooltipMarker(e.markerType, e.markerColor || F.color.secondary, n),
        p = a ? "" : Mc(l, "ordinal", u),
        h = e.valueType,
        v = o ? [] : f(e.value, e.rawDataIndex),
        d = !s || !a,
        g = !s && a,
        m = VT(i, n),
        y = m.nameStyle,
        _ = m.valueStyle;
      return n === "richText" ? (s ? "" : c) + (a ? "" : GT(r, p, y)) + (o ? "" : GR(r, v, d, g, _)) : qm(i, (s ? "" : c) + (a ? "" : FR(p, !s, y)) + (o ? "" : HR(v, d, g, _)), t);
    }
  }
  function Km(r, e, t, i, n, a) {
    if (r) {
      var o = FT(r),
        s = {
          useUTC: n,
          renderMode: t,
          orderMode: i,
          markupStyleCreator: e,
          valueFormatter: r.valueFormatter
        };
      return o(s, r, 0, a);
    }
  }
  function VR(r) {
    return {
      html: kR[r],
      richText: zR[r]
    };
  }
  function qm(r, e, t) {
    var i = '<div style="clear:both"></div>',
      n = "margin: " + t + "px 0 0",
      a = BT(r);
    return '<div style="' + n + ";" + a + ';">' + e + i + "</div>";
  }
  function FR(r, e, t) {
    var i = e ? "margin-left:2px" : "";
    return '<span style="' + t + ";" + i + '">' + Qe(r) + "</span>";
  }
  function HR(r, e, t, i) {
    var n = t ? "10px" : "20px",
      a = e ? "float:right;margin-left:" + n : "";
    return r = P(r) ? r : [r], '<span style="' + a + ";" + i + '">' + k(r, function (o) {
      return Qe(o);
    }).join("&nbsp;&nbsp;") + "</span>";
  }
  function GT(r, e, t) {
    return r.markupStyleCreator.wrapRichTextStyle(e, t);
  }
  function GR(r, e, t, i, n) {
    var a = [n],
      o = i ? 10 : 20;
    return t && a.push({
      padding: [0, 0, 0, o],
      align: "right"
    }), r.markupStyleCreator.wrapRichTextStyle(P(e) ? e.join("  ") : e, a);
  }
  function WT(r, e) {
    var t = r.getData().getItemVisual(e, "style"),
      i = t[r.visualDrawType];
    return Wr(i);
  }
  function qc(r, e) {
    var t = r.get("padding");
    return t ?? (e === "richText" ? [8, 10] : 10);
  }
  var Kc = function () {
    function r() {
      this.richTextStyles = {}, this._nextStyleNameId = ll();
    }
    return r.prototype._generateStyleName = function () {
      return "__EC_aUTo_" + this._nextStyleNameId++;
    }, r.prototype.makeTooltipMarker = function (e, t, i) {
      var n = i === "richText" ? this._generateStyleName() : null,
        a = Dc({
          color: t,
          type: e,
          renderMode: i,
          markerId: n
        });
      return U(a) ? a : (this.richTextStyles[n] = a.style, a.content);
    }, r.prototype.wrapRichTextStyle = function (e, t) {
      var i = {};
      P(t) ? T(t, function (a) {
        return R(i, a);
      }) : R(i, t);
      var n = this._generateStyleName();
      return this.richTextStyles[n] = i, "{" + n + "|" + e + "}";
    }, r;
  }();
  function YT(r) {
    var e = r.series,
      t = r.dataIndex,
      i = r.multipleSeries,
      n = e.getData(),
      a = n.mapDimensionsAll("defaultedTooltip"),
      o = a.length,
      s = e.getRawValue(t),
      l = P(s),
      u = WT(e, t),
      f,
      c,
      p,
      h;
    if (o > 1 || l && !o) {
      var v = WR(s, e, t, a, u);
      f = v.inlineValues, c = v.inlineValueTypes, p = v.blocks, h = v.inlineValues[0];
    } else if (o) {
      var d = n.getDimensionInfo(a[0]);
      h = f = Fi(n, t, a[0]), c = d.type;
    } else h = f = l ? s[0] : s;
    var g = Do(e),
      m = g && e.name || "",
      y = n.getName(t),
      _ = i ? m : y;
    return Va("section", {
      header: m,
      noHeader: i || !g,
      sortParam: h,
      blocks: [Va("nameValue", {
        markerType: "item",
        markerColor: u,
        name: _,
        noName: !vt(_),
        value: f,
        valueType: c,
        rawDataIndex: n.getRawIndex(t)
      })].concat(p || [])
    });
  }
  function WR(r, e, t, i, n) {
    var a = e.getData(),
      o = wt(r, function (c, p, h) {
        var v = a.getDimensionInfo(h);
        return c = c || v && v.tooltip !== !1 && v.displayName != null;
      }, !1),
      s = [],
      l = [],
      u = [];
    i.length ? T(i, function (c) {
      f(Fi(a, t, c), c);
    }) : T(r, f);
    function f(c, p) {
      var h = a.getDimensionInfo(p);
      !h || h.otherDims.tooltip === !1 || (o ? u.push(Va("nameValue", {
        markerType: "subItem",
        markerColor: n,
        name: h.displayName,
        value: c,
        valueType: h.type
      })) : (s.push(c), l.push(h.type)));
    }
    return {
      inlineValues: s,
      inlineValueTypes: l,
      blocks: u
    };
  }
  var An = te();
  function jc(r, e) {
    return r.getName(e) || r.getId(e);
  }
  var YR = "__universalTransitionEnabled",
    Qc = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t._selectedDataIndicesMap = {}, t;
      }
      return e.prototype.init = function (t, i, n) {
        this.seriesIndex = this.componentIndex, this.dataTask = Cn({
          count: ZR,
          reset: qR
        }), this.dataTask.context = {
          model: this
        }, this.mergeDefaultAndTheme(t, n);
        var a = An(this).sourceManager = new UT(this);
        a.prepareSource();
        var o = this.getInitialData(t, n);
        ZT(o, this), this.dataTask.context.data = o, An(this).dataBeforeProcessed = o, XT(this), this._initSelectedMapFromData(o);
      }, e.prototype.mergeDefaultAndTheme = function (t, i) {
        var n = Tn(this),
          a = n ? Dr(t) : {},
          o = this.subType;
        ye.hasClass(o) && (o += "Series"), ue(t, i.getTheme().get(this.subType)), ue(t, this.getDefaultOption()), rd(t, "label", ["show"]), this.fillDataTextStyle(t.data), n && fr(t, a, n);
      }, e.prototype.mergeOption = function (t, i) {
        t = ue(this.option, t, !0), this.fillDataTextStyle(t.data);
        var n = Tn(this);
        n && fr(this.option, t, n);
        var a = An(this).sourceManager;
        a.dirty(), a.prepareSource();
        var o = this.getInitialData(t, i);
        ZT(o, this), this.dataTask.dirty(), this.dataTask.context.data = o, An(this).dataBeforeProcessed = o, XT(this), this._initSelectedMapFromData(o);
      }, e.prototype.fillDataTextStyle = function (t) {
        if (t && !Ue(t)) for (var i = ["show"], n = 0; n < t.length; n++) t[n] && t[n].label && rd(t[n], "label", i);
      }, e.prototype.getInitialData = function (t, i) {}, e.prototype.appendData = function (t) {
        var i = this.getRawData();
        i.appendData(t.data);
      }, e.prototype.getData = function (t) {
        var i = jm(this);
        if (i) {
          var n = i.context.data;
          return t == null || !n.getLinkedData ? n : n.getLinkedData(t);
        } else return An(this).data;
      }, e.prototype.getAllData = function () {
        var t = this.getData();
        return t && t.getLinkedDataAll ? t.getLinkedDataAll() : [{
          data: t
        }];
      }, e.prototype.setData = function (t) {
        var i = jm(this);
        if (i) {
          var n = i.context;
          n.outputData = t, i !== this.dataTask && (n.data = t);
        }
        An(this).data = t;
      }, e.prototype.getEncode = function () {
        var t = this.get("encode", !0);
        if (t) return H(t);
      }, e.prototype.getSourceManager = function () {
        return An(this).sourceManager;
      }, e.prototype.getSource = function () {
        return this.getSourceManager().getSource();
      }, e.prototype.getRawData = function () {
        return An(this).dataBeforeProcessed;
      }, e.prototype.getColorBy = function () {
        var t = this.get("colorBy");
        return t || "series";
      }, e.prototype.isColorBySeries = function () {
        return this.getColorBy() === "series";
      }, e.prototype.getBaseAxis = function () {
        var t = this.coordinateSystem;
        return t && t.getBaseAxis && t.getBaseAxis();
      }, e.prototype.indicesOfNearest = function (t, i, n, a) {
        var o = this.getData(),
          s = this.coordinateSystem,
          l = s && s.getAxis(t);
        if (!s || !l) return [];
        var u = l.dataToCoord(n);
        a == null && (a = 1 / 0);
        for (var f = [], c = 1 / 0, p = -1, h = 0, v = o.getDimensionIndex(i), d = o.getStore(), g = 0, m = d.count(); g < m; g++) {
          var y = d.get(v, g),
            _ = l.dataToCoord(y),
            x = u - _,
            S = Math.abs(x);
          S <= a && ((S < c || S === c && x >= 0 && p < 0) && (c = S, p = x, h = 0), x === p && (f[h++] = g));
        }
        return f.length = h, f;
      }, e.prototype.formatTooltip = function (t, i, n) {
        return YT({
          series: this,
          dataIndex: t,
          multipleSeries: i
        });
      }, e.prototype.isAnimationEnabled = function () {
        var t = this.ecModel;
        if (se.node && !(t && t.ssr)) return !1;
        var i = this.getShallow("animation");
        return i && this.getData().count() > this.getShallow("animationThreshold") && (i = !1), !!i;
      }, e.prototype.restoreData = function () {
        this.dataTask.dirty();
      }, e.prototype.getColorFromPalette = function (t, i, n) {
        var a = this.ecModel,
          o = Rl.prototype.getColorFromPalette.call(this, t, i, n);
        return o || (o = a.getColorFromPalette(t, i, n)), o;
      }, e.prototype.coordDimToDataDim = function (t) {
        return this.getRawData().mapDimensionsAll(t);
      }, e.prototype.getProgressive = function () {
        return this.get("progressive");
      }, e.prototype.getProgressiveThreshold = function () {
        return this.get("progressiveThreshold");
      }, e.prototype.select = function (t, i) {
        this._innerSelect(this.getData(i), t);
      }, e.prototype.unselect = function (t, i) {
        var n = this.option.selectedMap;
        if (n) {
          var a = this.option.selectedMode,
            o = this.getData(i);
          if (a === "series" || n === "all") {
            this.option.selectedMap = {}, this._selectedDataIndicesMap = {};
            return;
          }
          for (var s = 0; s < t.length; s++) {
            var l = t[s],
              u = jc(o, l);
            n[u] = !1, this._selectedDataIndicesMap[u] = -1;
          }
        }
      }, e.prototype.toggleSelect = function (t, i) {
        for (var n = [], a = 0; a < t.length; a++) n[0] = t[a], this.isSelected(t[a], i) ? this.unselect(n, i) : this.select(n, i);
      }, e.prototype.getSelectedDataIndices = function () {
        if (this.option.selectedMap === "all") return [].slice.call(this.getData().getIndices());
        for (var t = this._selectedDataIndicesMap, i = ne(t), n = [], a = 0; a < i.length; a++) {
          var o = t[i[a]];
          o >= 0 && n.push(o);
        }
        return n;
      }, e.prototype.isSelected = function (t, i) {
        var n = this.option.selectedMap;
        if (!n) return !1;
        var a = this.getData(i);
        return (n === "all" || n[jc(a, t)]) && !a.getItemModel(t).get(["select", "disabled"]);
      }, e.prototype.isUniversalTransitionEnabled = function () {
        if (this[YR]) return !0;
        var t = this.option.universalTransition;
        return t ? t === !0 ? !0 : t && t.enabled : !1;
      }, e.prototype._innerSelect = function (t, i) {
        var n,
          a,
          o = this.option,
          s = o.selectedMode,
          l = i.length;
        if (!(!s || !l)) {
          if (s === "series") o.selectedMap = "all";else if (s === "multiple") {
            V(o.selectedMap) || (o.selectedMap = {});
            for (var u = o.selectedMap, f = 0; f < l; f++) {
              var c = i[f],
                p = jc(t, c);
              u[p] = !0, this._selectedDataIndicesMap[p] = t.getRawIndex(c);
            }
          } else if (s === "single" || s === !0) {
            var h = i[l - 1],
              p = jc(t, h);
            o.selectedMap = (n = {}, n[p] = !0, n), this._selectedDataIndicesMap = (a = {}, a[p] = t.getRawIndex(h), a);
          }
        }
      }, e.prototype._initSelectedMapFromData = function (t) {
        if (!this.option.selectedMap) {
          var i = [];
          t.hasItemOption && t.each(function (n) {
            var a = t.getRawDataItem(n);
            a && a.selected && i.push(n);
          }), i.length > 0 && this._innerSelect(t, i);
        }
      }, e.registerClass = function (t) {
        return ye.registerClass(t);
      }, e.protoInitialize = function () {
        var t = e.prototype;
        t.type = "series.__base__", t.seriesIndex = 0, t.ignoreStyleOnData = !1, t.hasSymbolVisual = !1, t.defaultSymbol = "circle", t.visualStyleAccessPath = "itemStyle", t.visualDrawType = "fill";
      }(), e;
    }(ye);
  ht(Qc, DT);
  ht(Qc, Rl);
  Lf(Qc, ye);
  function XT(r) {
    var e = r.name;
    Do(r) || (r.name = XR(r) || e);
  }
  function XR(r) {
    var e = r.getRawData(),
      t = e.mapDimensionsAll("seriesName"),
      i = [];
    return T(t, function (n) {
      var a = e.getDimensionInfo(n);
      a.displayName && i.push(a.displayName);
    }), i.join(" ");
  }
  function ZR(r) {
    return r.model.getRawData().count();
  }
  function qR(r) {
    var e = r.model;
    return e.setData(e.getRawData().cloneShallow()), KR;
  }
  function KR(r, e) {
    e.outputData && r.end > e.outputData.count() && e.model.getRawData().cloneShallow(e.outputData);
  }
  function ZT(r, e) {
    T(qh(r.CHANGABLE_METHODS, r.DOWNSAMPLE_METHODS), function (t) {
      r.wrapMethod(t, Te(jR, e));
    });
  }
  function jR(r, e) {
    var t = jm(r);
    return t && t.setOutputEnd((e || this).count()), e;
  }
  function jm(r) {
    var e = (r.ecModel || {}).scheduler,
      t = e && e.getPipeline(r.uid);
    if (t) {
      var i = t.currentTask;
      if (i) {
        var n = i.agentStubMap;
        n && (i = n.get(r.uid));
      }
      return i;
    }
  }
  var bt = Qc;
  var Qm = function () {
    function r() {
      this.group = new ge(), this.uid = xn("viewComponent");
    }
    return r.prototype.init = function (e, t) {}, r.prototype.render = function (e, t, i, n) {}, r.prototype.dispose = function (e, t) {}, r.prototype.updateView = function (e, t, i, n) {}, r.prototype.updateLayout = function (e, t, i, n) {}, r.prototype.updateVisual = function (e, t, i, n) {}, r.prototype.toggleBlurSeries = function (e, t, i) {}, r.prototype.eachRendered = function (e) {
      var t = this.group;
      t && t.traverse(e);
    }, r;
  }();
  Lo(Qm);
  fn(Qm);
  var Ve = Qm;
  function Fa() {
    var r = te();
    return function (e) {
      var t = r(e),
        i = e.pipelineContext,
        n = !!t.large,
        a = !!t.progressiveRender,
        o = t.large = !!(i && i.large),
        s = t.progressiveRender = !!(i && i.progressiveRender);
      return (n !== o || a !== s) && "reset";
    };
  }
  var jT = te(),
    QR = Fa(),
    Jm = function () {
      function r() {
        this.group = new ge(), this.uid = xn("viewChart"), this.renderTask = Cn({
          plan: JR,
          reset: $R
        }), this.renderTask.context = {
          view: this
        };
      }
      return r.prototype.init = function (e, t) {}, r.prototype.render = function (e, t, i, n) {}, r.prototype.highlight = function (e, t, i, n) {
        var a = e.getData(n && n.dataType);
        a && KT(a, n, "emphasis");
      }, r.prototype.downplay = function (e, t, i, n) {
        var a = e.getData(n && n.dataType);
        a && KT(a, n, "normal");
      }, r.prototype.remove = function (e, t) {
        this.group.removeAll();
      }, r.prototype.dispose = function (e, t) {}, r.prototype.updateView = function (e, t, i, n) {
        this.render(e, t, i, n);
      }, r.prototype.updateVisual = function (e, t, i, n) {
        this.render(e, t, i, n);
      }, r.prototype.eachRendered = function (e) {
        zi(this.group, e);
      }, r.markUpdateMethod = function (e, t) {
        jT(e).updateMethod = t;
      }, r.protoInitialize = function () {
        var e = r.prototype;
        e.type = "chart";
      }(), r;
    }();
  function qT(r, e, t) {
    r && Tl(r) && (e === "emphasis" ? ga : ya)(r, t);
  }
  function KT(r, e, t) {
    var i = xr(r, e),
      n = e && e.highlightKey != null ? HS(e.highlightKey) : null;
    i != null ? T(Re(i), function (a) {
      qT(r.getItemGraphicEl(a), t, n);
    }) : r.eachItemGraphicEl(function (a) {
      qT(a, t, n);
    });
  }
  Lo(Jm, ["dispose"]);
  fn(Jm);
  function JR(r) {
    return QR(r.model);
  }
  function $R(r) {
    var e = r.model,
      t = r.ecModel,
      i = r.api,
      n = r.payload,
      a = e.pipelineContext.progressiveRender,
      o = r.view,
      s = n && jT(n).updateMethod,
      l = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
    return l !== "render" && o[l](e, t, i, n), eN[l];
  }
  var eN = {
      incrementalPrepareRender: {
        progress: function (r, e) {
          e.view.incrementalRender(r, e.model, e.ecModel, e.api, e.payload);
        }
      },
      render: {
        forceFirstProgress: !0,
        progress: function (r, e) {
          e.view.render(e.model, e.ecModel, e.api, e.payload);
        }
      }
    },
    ct = Jm;
  var Jc = "\0__throttleOriginMethod",
    QT = "\0__throttleRate",
    JT = "\0__throttleType";
  function Ha(r, e, t) {
    var i,
      n = 0,
      a = 0,
      o = null,
      s,
      l,
      u,
      f;
    e = e || 0;
    function c() {
      a = new Date().getTime(), o = null, r.apply(l, u || []);
    }
    var p = function () {
      for (var h = [], v = 0; v < arguments.length; v++) h[v] = arguments[v];
      i = new Date().getTime(), l = this, u = h;
      var d = f || e,
        g = f || t;
      f = null, s = i - (g ? n : a) - d, clearTimeout(o), g ? o = setTimeout(c, d) : s >= 0 ? c() : o = setTimeout(c, -s), n = i;
    };
    return p.clear = function () {
      o && (clearTimeout(o), o = null);
    }, p.debounceNextCall = function (h) {
      f = h;
    }, p;
  }
  function Mn(r, e, t, i) {
    var n = r[e];
    if (n) {
      var a = n[Jc] || n,
        o = n[JT],
        s = n[QT];
      if (s !== t || o !== i) {
        if (t == null || !i) return r[e] = a;
        n = r[e] = Ha(a, t, i === "debounce"), n[Jc] = a, n[JT] = i, n[QT] = t;
      }
      return n;
    }
  }
  function Ga(r, e) {
    var t = r[e];
    t && t[Jc] && (t.clear && t.clear(), r[e] = t[Jc]);
  }
  var $T = te(),
    e1 = {
      itemStyle: ri(vm, !0),
      lineStyle: ri(hm, !0)
    },
    tN = {
      lineStyle: "stroke",
      itemStyle: "fill"
    };
  function t1(r, e) {
    var t = r.visualStyleMapper || e1[e];
    return t || (console.warn("Unknown style type '" + e + "'."), e1.itemStyle);
  }
  function r1(r, e) {
    var t = r.visualDrawType || tN[e];
    return t || (console.warn("Unknown style type '" + e + "'."), "fill");
  }
  var i1 = {
      createOnAllSeries: !0,
      performRawSeries: !0,
      reset: function (r, e) {
        var t = r.getData(),
          i = r.visualStyleAccessPath || "itemStyle",
          n = r.getModel(i),
          a = t1(r, i),
          o = a(n),
          s = n.getShallow("decal");
        s && (t.setVisual("decal", s), s.dirty = !0);
        var l = r1(r, i),
          u = o[l],
          f = Y(u) ? u : null,
          c = o.fill === "auto" || o.stroke === "auto";
        if (!o[l] || f || c) {
          var p = r.getColorFromPalette(r.name, null, e.getSeriesCount());
          o[l] || (o[l] = p, t.setVisual("colorFromPalette", !0)), o.fill = o.fill === "auto" || Y(o.fill) ? p : o.fill, o.stroke = o.stroke === "auto" || Y(o.stroke) ? p : o.stroke;
        }
        if (t.setVisual("style", o), t.setVisual("drawType", l), !e.isSeriesFiltered(r) && f) return t.setVisual("colorFromPalette", !1), {
          dataEach: function (h, v) {
            var d = r.getDataParams(v),
              g = R({}, o);
            g[l] = f(d), h.setItemVisual(v, "style", g);
          }
        };
      }
    },
    Fl = new Ce(),
    n1 = {
      createOnAllSeries: !0,
      reset: function (r, e) {
        if (!r.ignoreStyleOnData) {
          var t = r.getData(),
            i = r.visualStyleAccessPath || "itemStyle",
            n = t1(r, i),
            a = t.getVisual("drawType");
          return {
            dataEach: t.hasItemOption ? function (o, s) {
              var l = o.getRawDataItem(s);
              if (l && l[i]) {
                Fl.option = l[i];
                var u = n(Fl),
                  f = o.ensureUniqueItemVisual(s, "style");
                R(f, u), Fl.option.decal && (o.setItemVisual(s, "decal", Fl.option.decal), Fl.option.decal.dirty = !0), a in u && o.setItemVisual(s, "colorFromPalette", !1);
              }
            } : null
          };
        }
      }
    },
    a1 = {
      performRawSeries: !0,
      overallReset: function (r) {
        var e = H();
        r.eachSeries(function (t) {
          if (!t.isColorBySeries()) {
            var i = t.type + "-" + t.getColorBy();
            $T(t).scope = e.get(i) || e.set(i, {});
          }
        }), r.eachSeries(function (t) {
          if (!t.isColorBySeries()) {
            var i = t.getRawData(),
              n = {},
              a = t.getData(),
              o = $T(t).scope,
              s = t.visualStyleAccessPath || "itemStyle",
              l = r1(t, s);
            a.each(function (u) {
              var f = a.getRawIndex(u);
              n[f] = u;
            }), i.each(function (u) {
              var f = n[u],
                c = a.getItemVisual(f, "colorFromPalette");
              if (c) {
                var p = a.ensureUniqueItemVisual(f, "style"),
                  h = i.getName(u) || u + "",
                  v = i.count();
                p[l] = t.getColorFromPalette(h, o, v);
              }
            });
          }
        });
      }
    };
  var $c = Math.PI;
  function eg(r, e) {
    e = e || {}, ie(e, {
      text: "loading",
      textColor: F.color.primary,
      fontSize: 12,
      fontWeight: "normal",
      fontStyle: "normal",
      fontFamily: "sans-serif",
      maskColor: "rgba(255,255,255,0.8)",
      showSpinner: !0,
      color: F.color.theme[0],
      spinnerRadius: 10,
      lineWidth: 5,
      zlevel: 0
    });
    var t = new ge(),
      i = new fe({
        style: {
          fill: e.maskColor
        },
        zlevel: e.zlevel,
        z: 1e4
      });
    t.add(i);
    var n = new Se({
        style: {
          text: e.text,
          fill: e.textColor,
          fontSize: e.fontSize,
          fontWeight: e.fontWeight,
          fontStyle: e.fontStyle,
          fontFamily: e.fontFamily
        },
        zlevel: e.zlevel,
        z: 10001
      }),
      a = new fe({
        style: {
          fill: "none"
        },
        textContent: n,
        textConfig: {
          position: "right",
          distance: 10
        },
        zlevel: e.zlevel,
        z: 10001
      });
    t.add(a);
    var o;
    return e.showSpinner && (o = new ba({
      shape: {
        startAngle: -$c / 2,
        endAngle: -$c / 2 + .1,
        r: e.spinnerRadius
      },
      style: {
        stroke: e.color,
        lineCap: "round",
        lineWidth: e.lineWidth
      },
      zlevel: e.zlevel,
      z: 10001
    }), o.animateShape(!0).when(1e3, {
      endAngle: $c * 3 / 2
    }).start("circularInOut"), o.animateShape(!0).when(1e3, {
      startAngle: $c * 3 / 2
    }).delay(300).start("circularInOut"), t.add(o)), t.resize = function () {
      var s = n.getBoundingRect().width,
        l = e.showSpinner ? e.spinnerRadius : 0,
        u = (r.getWidth() - l * 2 - (e.showSpinner && s ? 10 : 0) - s) / 2 - (e.showSpinner && s ? 0 : 5 + s / 2) + (e.showSpinner ? 0 : s / 2) + (s ? 0 : l),
        f = r.getHeight() / 2;
      e.showSpinner && o.setShape({
        cx: u,
        cy: f
      }), a.setShape({
        x: u - l,
        y: f - l,
        width: l * 2,
        height: l * 2
      }), i.setShape({
        x: 0,
        y: 0,
        width: r.getWidth(),
        height: r.getHeight()
      });
    }, t.resize(), t;
  }
  var rN = function () {
    function r(e, t, i, n) {
      this._stageTaskMap = H(), this.ecInstance = e, this.api = t, i = this._dataProcessorHandlers = i.slice(), n = this._visualHandlers = n.slice(), this._allHandlers = i.concat(n);
    }
    return r.prototype.restoreData = function (e, t) {
      e.restoreData(t), this._stageTaskMap.each(function (i) {
        var n = i.overallTask;
        n && n.dirty();
      });
    }, r.prototype.getPerformArgs = function (e, t) {
      if (e.__pipeline) {
        var i = this._pipelineMap.get(e.__pipeline.id),
          n = i.context,
          a = !t && i.progressiveEnabled && (!n || n.progressiveRender) && e.__idxInPipeline > i.blockIndex,
          o = a ? i.step : null,
          s = n && n.modDataCount,
          l = s != null ? Math.ceil(s / o) : null;
        return {
          step: o,
          modBy: l,
          modDataCount: s
        };
      }
    }, r.prototype.getPipeline = function (e) {
      return this._pipelineMap.get(e);
    }, r.prototype.updateStreamModes = function (e, t) {
      var i = this._pipelineMap.get(e.uid),
        n = e.__preparePipelineContext ? e.__preparePipelineContext(t, i) : Of(e, t, i);
      e.pipelineContext = i.context = n;
    }, r.prototype.restorePipelines = function (e, t) {
      var i = this,
        n = i._pipelineMap = H();
      t.eachSeries(function (a) {
        var o = e.painter.type === "canvas" && a.getProgressive(),
          s = a.uid;
        n.set(s, {
          id: s,
          head: null,
          tail: null,
          threshold: a.getProgressiveThreshold(),
          progressiveEnabled: o && !(a.preventIncremental && a.preventIncremental()),
          blockIndex: -1,
          step: Math.round(o || 700),
          count: 0
        }), i._pipe(a, a.dataTask);
      });
    }, r.prototype.prepareStageTasks = function () {
      var e = this._stageTaskMap,
        t = this.api.getModel(),
        i = this.api;
      T(this._allHandlers, function (n) {
        var a = e.get(n.uid) || e.set(n.uid, {}),
          o = "";
        Le(!(n.reset && n.overallReset), o), n.reset && this._createSeriesStageTask(n, a, t, i), n.overallReset && this._createOverallStageTask(n, a, t, i);
      }, this);
    }, r.prototype.prepareView = function (e, t, i, n) {
      var a = e.renderTask,
        o = a.context;
      o.model = t, o.ecModel = i, o.api = n, a.__block = !e.incrementalPrepareRender, this._pipe(t, a);
    }, r.prototype.performDataProcessorTasks = function (e, t) {
      this._performStageTasks(this._dataProcessorHandlers, e, t, {
        block: !0
      });
    }, r.prototype.performVisualTasks = function (e, t, i) {
      this._performStageTasks(this._visualHandlers, e, t, i);
    }, r.prototype._performStageTasks = function (e, t, i, n) {
      n = n || {};
      var a = !1,
        o = this;
      T(e, function (l, u) {
        if (!(n.visualType && n.visualType !== l.visualType)) {
          var f = o._stageTaskMap.get(l.uid),
            c = f.seriesTaskMap,
            p = f.overallTask;
          if (p) {
            var h,
              v = p.agentStubMap;
            v.each(function (g) {
              s(n, g) && (g.dirty(), h = !0);
            }), h && p.dirty(), o.updatePayload(p, i);
            var d = o.getPerformArgs(p, n.block);
            v.each(function (g) {
              g.perform(d);
            }), p.perform(d) && (a = !0);
          } else c && c.each(function (g, m) {
            s(n, g) && g.dirty();
            var y = o.getPerformArgs(g, n.block);
            y.skip = !l.performRawSeries && t.isSeriesFiltered(g.context.model), o.updatePayload(g, i), g.perform(y) && (a = !0);
          });
        }
      });
      function s(l, u) {
        return l.setDirty && (!l.dirtyMap || l.dirtyMap.get(u.__pipeline.id));
      }
      this.unfinished = a || this.unfinished;
    }, r.prototype.performSeriesTasks = function (e) {
      var t;
      e.eachSeries(function (i) {
        t = i.dataTask.perform() || t;
      }), this.unfinished = t || this.unfinished;
    }, r.prototype.plan = function () {
      this._pipelineMap.each(function (e) {
        var t = e.tail;
        do {
          if (t.__block) {
            e.blockIndex = t.__idxInPipeline;
            break;
          }
          t = t.getUpstream();
        } while (t);
      });
    }, r.prototype.updatePayload = function (e, t) {
      t !== "remain" && (e.context.payload = t);
    }, r.prototype._createSeriesStageTask = function (e, t, i, n) {
      var a = this,
        o = t.seriesTaskMap,
        s = t.seriesTaskMap = H(),
        l = e.seriesType,
        u = e.getTargetSeries;
      e.createOnAllSeries ? i.eachRawSeries(f) : l ? i.eachRawSeriesByType(l, f) : u && u(i, n).each(f);
      function f(c) {
        var p = c.uid,
          h = s.set(p, o && o.get(p) || Cn({
            plan: sN,
            reset: lN,
            count: fN
          }));
        h.context = {
          model: c,
          ecModel: i,
          api: n,
          useClearVisual: e.isVisual && !e.isLayout,
          plan: e.plan,
          reset: e.reset,
          scheduler: a
        }, a._pipe(c, h);
      }
    }, r.prototype._createOverallStageTask = function (e, t, i, n) {
      var a = this,
        o = t.overallTask = t.overallTask || Cn({
          reset: iN
        });
      o.context = {
        ecModel: i,
        api: n,
        overallReset: e.overallReset,
        scheduler: a
      };
      var s = o.agentStubMap,
        l = o.agentStubMap = H(),
        u = e.seriesType,
        f = e.getTargetSeries,
        c = e.dirtyOnOverallProgress,
        p = !1,
        h = "";
      Le(!e.createOnAllSeries, h), u ? i.eachRawSeriesByType(u, v) : f ? f(i, n).each(v) : T(i.getSeries(), v);
      function v(d) {
        var g = d.uid,
          m = l.set(g, s && s.get(g) || (p = !0, Cn({
            reset: nN,
            onDirty: oN
          })));
        m.context = {
          model: d,
          dirtyOnOverallProgress: c
        }, m.agent = o, m.__block = c, a._pipe(d, m);
      }
      p && o.dirty();
    }, r.prototype._pipe = function (e, t) {
      var i = e.uid,
        n = this._pipelineMap.get(i);
      !n.head && (n.head = t), n.tail && n.tail.pipe(t), n.tail = t, t.__idxInPipeline = n.count++, t.__pipeline = n;
    }, r.wrapStageHandler = function (e, t) {
      return Y(e) && (e = {
        overallReset: e,
        seriesType: cN(e)
      }), e.uid = xn("stageHandler"), t && (e.visualType = t), e;
    }, r;
  }();
