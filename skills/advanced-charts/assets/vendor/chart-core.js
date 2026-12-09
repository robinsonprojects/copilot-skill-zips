
  var CE = Object.defineProperty;
  var $t = (r, e) => {
    for (var t in e) CE(r, t, {
      get: e[t],
      enumerable: !0
    });
  };
  var fy = {};
  $t(fy, {
    Axis: () => $p,
    ChartView: () => ct,
    ComponentModel: () => ye,
    ComponentView: () => Ve,
    List: () => Cp,
    Model: () => Ce,
    PRIORITY: () => Sg,
    SeriesModel: () => bt,
    color: () => Zs,
    connect: () => a2,
    dataTool: () => h2,
    dependencies: () => FN,
    disConnect: () => o2,
    disconnect: () => fw,
    dispose: () => s2,
    env: () => se,
    extendChartView: () => Fk,
    extendComponentModel: () => Uk,
    extendComponentView: () => Bk,
    extendSeriesModel: () => Vk,
    format: () => ay,
    getCoordinateSystemDimensions: () => u2,
    getInstanceByDom: () => wg,
    getInstanceById: () => l2,
    getMap: () => p2,
    graphic: () => ny,
    helper: () => jg,
    init: () => n2,
    innerDrawElementOnCanvas: () => fp,
    matrix: () => bi,
    number: () => ry,
    parseGeoJSON: () => Qp,
    parseGeoJson: () => Qp,
    registerAction: () => hi,
    registerCoordinateSystem: () => Dg,
    registerCustomSeries: () => f2,
    registerLayout: () => Eg,
    registerLoading: () => bp,
    registerLocale: () => dc,
    registerMap: () => Og,
    registerPostInit: () => Ag,
    registerPostUpdate: () => Mg,
    registerPreprocessor: () => xp,
    registerProcessor: () => Sp,
    registerTheme: () => Cg,
    registerTransform: () => Lg,
    registerUpdateLifecycle: () => Zl,
    registerVisual: () => Wi,
    setCanvasCreator: () => c2,
    setPlatformAPI: () => Bu,
    throttle: () => Ha,
    time: () => iy,
    use: () => tt,
    util: () => oy,
    vector: () => Rr,
    version: () => VN,
    zrUtil: () => ee,
    zrender: () => Cf
  }); /*! *****************************************************************************
      Copyright (c) Microsoft Corporation.
      Permission to use, copy, modify, and/or distribute this software for any
      purpose with or without fee is hereby granted.
      THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
      REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
      AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
      INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
      LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
      OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
      PERFORMANCE OF THIS SOFTWARE.
      ***************************************************************************** */
  var Fh = function (r, e) {
    return Fh = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, i) {
      t.__proto__ = i;
    } || function (t, i) {
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (t[n] = i[n]);
    }, Fh(r, e);
  };
  function L(r, e) {
    if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    Fh(r, e);
    function t() {
      this.constructor = r;
    }
    r.prototype = e === null ? Object.create(e) : (t.prototype = e.prototype, new t());
  }
  var Cf = {};
  $t(Cf, {
    dispose: () => fO,
    disposeAll: () => cO,
    getElementSSRData: () => jv,
    getInstance: () => pO,
    init: () => wf,
    registerPainter: () => Kv,
    registerSSRDataGetter: () => Qv,
    version: () => hO
  });
  var AE = function () {
      function r() {
        this.firefox = !1, this.ie = !1, this.edge = !1, this.newEdge = !1, this.weChat = !1;
      }
      return r;
    }(),
    ME = function () {
      function r() {
        this.browser = new AE(), this.node = !1, this.wxa = !1, this.worker = !1, this.svgSupported = !1, this.touchEventsSupported = !1, this.pointerEventsSupported = !1, this.domSupported = !1, this.transformSupported = !1, this.transform3dSupported = !1, this.hasGlobalWindow = typeof window < "u";
      }
      return r;
    }(),
    ji = new ME();
  typeof wx == "object" && typeof wx.getSystemInfoSync == "function" ? (ji.wxa = !0, ji.touchEventsSupported = !0) : typeof document > "u" && typeof self < "u" ? ji.worker = !0 : !ji.hasGlobalWindow || "Deno" in window || typeof navigator < "u" && typeof navigator.userAgent == "string" && navigator.userAgent.indexOf("Node.js") > -1 ? (ji.node = !0, ji.svgSupported = !0) : DE(navigator.userAgent, ji);
  function DE(r, e) {
    var t = e.browser,
      i = r.match(/Firefox\/([\d.]+)/),
      n = r.match(/MSIE\s([\d.]+)/) || r.match(/Trident\/.+?rv:(([\d.]+))/),
      a = r.match(/Edge?\/([\d.]+)/),
      o = /micromessenger/i.test(r);
    i && (t.firefox = !0, t.version = i[1]), n && (t.ie = !0, t.version = n[1]), a && (t.edge = !0, t.version = a[1], t.newEdge = +a[1].split(".")[0] > 18), o && (t.weChat = !0), e.svgSupported = typeof SVGRect < "u", e.touchEventsSupported = "ontouchstart" in window && !t.ie && !t.edge, e.pointerEventsSupported = "onpointerdown" in window && (t.edge || t.ie && +t.version >= 11);
    var s = e.domSupported = typeof document < "u";
    if (s) {
      var l = document.documentElement.style;
      e.transform3dSupported = (t.ie && "transition" in l || t.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in l) && !("OTransition" in l), e.transformSupported = e.transform3dSupported || t.ie && +t.version >= 9;
    }
  }
  var se = ji;
  var ee = {};
  $t(ee, {
    EPSILON: () => XE,
    HashMap: () => Q0,
    RADIAN_TO_DEGREE: () => Hn,
    assert: () => Le,
    assignProps: () => Zh,
    bind: () => W,
    clone: () => Z,
    concatArray: () => qh,
    createCanvas: () => BE,
    createHashMap: () => H,
    createObject: () => xi,
    curry: () => Te,
    defaults: () => ie,
    disableUserSelect: () => YE,
    each: () => T,
    eqNaN: () => er,
    extend: () => R,
    filter: () => Ae,
    find: () => zs,
    guid: () => Rs,
    hasOwn: () => Oe,
    indexOf: () => ae,
    inherits: () => ks,
    isArray: () => P,
    isArrayLike: () => Ke,
    isBuiltInObject: () => Wh,
    isDom: () => Un,
    isFunction: () => Y,
    isGradientObject: () => Bn,
    isImagePatternObject: () => FE,
    isNumber: () => ce,
    isObject: () => V,
    isPrimitive: () => ao,
    isRegExp: () => HE,
    isString: () => U,
    isStringSafe: () => so,
    isTypedArray: () => Ue,
    keys: () => ne,
    logError: () => Ns,
    map: () => k,
    merge: () => ue,
    mergeAll: () => UE,
    mixin: () => ht,
    noop: () => De,
    normalizeCssArray: () => Vn,
    reduce: () => wt,
    retrieve: () => _i,
    retrieve2: () => G,
    retrieve3: () => hr,
    setAsPrimitive: () => Fn,
    slice: () => Us,
    trim: () => vt
  });
  var Uu = 12,
    Hh = "sans-serif",
    Ut = Uu + "px " + Hh,
    EE = 20,
    IE = 100,
    OE = "007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N";
  function LE(r) {
    var e = {};
    if (typeof JSON > "u") return e;
    for (var t = 0; t < r.length; t++) {
      var i = String.fromCharCode(t + 32),
        n = (r.charCodeAt(t) - EE) / IE;
      e[i] = n;
    }
    return e;
  }
  var PE = LE(OE),
    He = {
      createCanvas: function () {
        return typeof document < "u" && document.createElement("canvas");
      },
      measureText: function () {
        var r, e;
        return function (t, i) {
          if (!r) {
            var n = He.createCanvas();
            r = n && n.getContext("2d");
          }
          if (r) return e !== i && (e = r.font = i || Ut), r.measureText(t);
          t = t || "", i = i || Ut;
          var a = /((?:\d+)?\.?\d*)px/.exec(i),
            o = a && +a[1] || Uu,
            s = 0;
          if (i.indexOf("mono") >= 0) s = o * t.length;else for (var l = 0; l < t.length; l++) {
            var u = PE[t[l]];
            s += u == null ? o : u * o;
          }
          return {
            width: s
          };
        };
      }(),
      loadImage: function (r, e, t) {
        var i = new Image();
        return i.onload = e, i.onerror = t, i.src = r, i;
      },
      getTime: function () {
        return Date.now ? Date.now() : +new Date();
      }
    };
  function Bu(r) {
    for (var e in He) He.hasOwnProperty(e) && r[e] && (He[e] = r[e]);
  }
  var Z0 = wt(["Function", "RegExp", "Date", "Error", "CanvasGradient", "CanvasPattern", "Image", "Canvas"], function (r, e) {
      return r["[object " + e + "]"] = !0, r;
    }, {}),
    q0 = wt(["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64"], function (r, e) {
      return r["[object " + e + "Array]"] = !0, r;
    }, {}),
    oo = Object.prototype.toString,
    Fu = Array.prototype,
    RE = Fu.forEach,
    NE = Fu.filter,
    Yh = Fu.slice,
    kE = Fu.map,
    X0 = function () {}.constructor,
    Vu = X0 ? X0.prototype : null,
    Xh = "__proto__",
    Gh = 2311,
    zE = Math.pow(2, 53) - 1;
  function Rs() {
    return Gh >= zE && (Gh = 0), Gh++;
  }
  function Ns() {
    for (var r = [], e = 0; e < arguments.length; e++) r[e] = arguments[e];
    typeof console < "u" && console.error.apply(console, r);
  }
  function Z(r) {
    if (r == null || typeof r != "object") return r;
    var e = r,
      t = oo.call(r);
    if (t === "[object Array]") {
      if (!ao(r)) {
        e = [];
        for (var i = 0, n = r.length; i < n; i++) e[i] = Z(r[i]);
      }
    } else if (q0[t]) {
      if (!ao(r)) {
        var a = r.constructor;
        if (a.from) e = a.from(r);else {
          e = new a(r.length);
          for (var i = 0, n = r.length; i < n; i++) e[i] = r[i];
        }
      }
    } else if (!Z0[t] && !ao(r) && !Un(r)) {
      e = {};
      for (var o in r) r.hasOwnProperty(o) && o !== Xh && (e[o] = Z(r[o]));
    }
    return e;
  }
  function ue(r, e, t) {
    if (!V(e) || !V(r)) return t ? Z(e) : r;
    for (var i in e) if (e.hasOwnProperty(i) && i !== Xh) {
      var n = r[i],
        a = e[i];
      V(a) && V(n) && !P(a) && !P(n) && !Un(a) && !Un(n) && !Wh(a) && !Wh(n) && !ao(a) && !ao(n) ? ue(n, a, t) : (t || !(i in r)) && (r[i] = Z(e[i]));
    }
    return r;
  }
  function UE(r, e) {
    for (var t = r[0], i = 1, n = r.length; i < n; i++) t = ue(t, r[i], e);
    return t;
  }
  function R(r, e) {
    if (Object.assign) Object.assign(r, e);else for (var t in e) e.hasOwnProperty(t) && t !== Xh && (r[t] = e[t]);
    return r;
  }
  function Zh(r, e, t) {
    r = r || {};
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      r[n] = e[n];
    }
    return r;
  }
  function ie(r, e, t) {
    for (var i = ne(e), n = 0, a = i.length; n < a; n++) {
      var o = i[n];
      (t ? e[o] != null : r[o] == null) && (r[o] = e[o]);
    }
    return r;
  }
  var BE = He.createCanvas;
  function ae(r, e) {
    if (r) {
      if (r.indexOf) return r.indexOf(e);
      for (var t = 0, i = r.length; t < i; t++) if (r[t] === e) return t;
    }
    return -1;
  }
  function ks(r, e) {
    var t = r.prototype;
    function i() {}
    i.prototype = e.prototype, r.prototype = new i();
    for (var n in t) t.hasOwnProperty(n) && (r.prototype[n] = t[n]);
    r.prototype.constructor = r, r.superClass = e;
  }
  function ht(r, e, t) {
    if (r = "prototype" in r ? r.prototype : r, e = "prototype" in e ? e.prototype : e, Object.getOwnPropertyNames) for (var i = Object.getOwnPropertyNames(e), n = 0; n < i.length; n++) {
      var a = i[n];
      a !== "constructor" && (t ? e[a] != null : r[a] == null) && (r[a] = e[a]);
    } else ie(r, e, t);
  }
  function Ke(r) {
    return !r || typeof r == "string" ? !1 : typeof r.length == "number";
  }
  function T(r, e, t) {
    if (r && e) if (r.forEach && r.forEach === RE) r.forEach(e, t);else if (r.length === +r.length) for (var i = 0, n = r.length; i < n; i++) e.call(t, r[i], i, r);else for (var a in r) r.hasOwnProperty(a) && e.call(t, r[a], a, r);
  }
  function k(r, e, t) {
    if (!r) return [];
    if (!e) return Us(r);
    if (r.map && r.map === kE) return r.map(e, t);
    for (var i = [], n = 0, a = r.length; n < a; n++) i.push(e.call(t, r[n], n, r));
    return i;
  }
  function wt(r, e, t, i) {
    if (r && e) {
      for (var n = 0, a = r.length; n < a; n++) t = e.call(i, t, r[n], n, r);
      return t;
    }
  }
  function Ae(r, e, t) {
    if (!r) return [];
    if (!e) return Us(r);
    if (r.filter && r.filter === NE) return r.filter(e, t);
    for (var i = [], n = 0, a = r.length; n < a; n++) e.call(t, r[n], n, r) && i.push(r[n]);
    return i;
  }
  function zs(r, e, t) {
    if (r && e) {
      for (var i = 0, n = r.length; i < n; i++) if (e.call(t, r[i], i, r)) return r[i];
    }
  }
  function ne(r) {
    if (!r) return [];
    if (Object.keys) return Object.keys(r);
    var e = [];
    for (var t in r) r.hasOwnProperty(t) && e.push(t);
    return e;
  }
  function VE(r, e) {
    for (var t = [], i = 2; i < arguments.length; i++) t[i - 2] = arguments[i];
    return function () {
      return r.apply(e, t.concat(Yh.call(arguments)));
    };
  }
  var W = Vu && Y(Vu.bind) ? Vu.call.bind(Vu.bind) : VE;
  function Te(r) {
    for (var e = [], t = 1; t < arguments.length; t++) e[t - 1] = arguments[t];
    return function () {
      return r.apply(this, e.concat(Yh.call(arguments)));
    };
  }
  function P(r) {
    return Array.isArray ? Array.isArray(r) : oo.call(r) === "[object Array]";
  }
  function Y(r) {
    return typeof r == "function";
  }
  function U(r) {
    return typeof r == "string";
  }
  function so(r) {
    return oo.call(r) === "[object String]";
  }
  function ce(r) {
    return typeof r == "number";
  }
  function V(r) {
    var e = typeof r;
    return e === "function" || !!r && e === "object";
  }
  function Wh(r) {
    return !!Z0[oo.call(r)];
  }
  function Ue(r) {
    return !!q0[oo.call(r)];
  }
  function Un(r) {
    return typeof r == "object" && typeof r.nodeType == "number" && typeof r.ownerDocument == "object";
  }
  function Bn(r) {
    return r.colorStops != null;
  }
  function FE(r) {
    return r.image != null;
  }
  function HE(r) {
    return oo.call(r) === "[object RegExp]";
  }
  function er(r) {
    return r !== r;
  }
  function _i() {
    for (var r = [], e = 0; e < arguments.length; e++) r[e] = arguments[e];
    for (var t = 0, i = r.length; t < i; t++) if (r[t] != null) return r[t];
  }
  function G(r, e) {
    return r ?? e;
  }
  function hr(r, e, t) {
    return r ?? e ?? t;
  }
  function Us(r) {
    for (var e = [], t = 1; t < arguments.length; t++) e[t - 1] = arguments[t];
    return Yh.apply(r, e);
  }
  function Vn(r) {
    if (typeof r == "number") return [r, r, r, r];
    var e = r.length;
    return e === 2 ? [r[0], r[1], r[0], r[1]] : e === 3 ? [r[0], r[1], r[2], r[1]] : r;
  }
  function Le(r, e) {
    if (!r) throw new Error(e);
  }
  function vt(r) {
    return r == null ? null : typeof r.trim == "function" ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  }
  var K0 = "__ec_primitive__";
  function Fn(r) {
    r[K0] = !0;
  }
  function ao(r) {
    return r[K0];
  }
  var GE = function () {
      function r() {
        this.data = {};
      }
      return r.prototype.delete = function (e) {
        var t = this.has(e);
        return t && delete this.data[e], t;
      }, r.prototype.has = function (e) {
        return this.data.hasOwnProperty(e);
      }, r.prototype.get = function (e) {
        return this.data[e];
      }, r.prototype.set = function (e, t) {
        return this.data[e] = t, this;
      }, r.prototype.keys = function () {
        return ne(this.data);
      }, r.prototype.forEach = function (e) {
        var t = this.data;
        for (var i in t) t.hasOwnProperty(i) && e(t[i], i);
      }, r;
    }(),
    j0 = typeof Map == "function";
  function WE() {
    return j0 ? new Map() : new GE();
  }
  var Q0 = function () {
    function r(e) {
      var t = P(e);
      this.data = WE();
      var i = this;
      e instanceof r ? e.each(n) : e && T(e, n);
      function n(a, o) {
        t ? i.set(a, o) : i.set(o, a);
      }
    }
    return r.prototype.hasKey = function (e) {
      return this.data.has(e);
    }, r.prototype.get = function (e) {
      return this.data.get(e);
    }, r.prototype.set = function (e, t) {
      return this.data.set(e, t), t;
    }, r.prototype.each = function (e, t) {
      this.data.forEach(function (i, n) {
        e.call(t, i, n);
      });
    }, r.prototype.keys = function () {
      var e = this.data.keys();
      return j0 ? Array.from(e) : e;
    }, r.prototype.removeKey = function (e) {
      this.data.delete(e);
    }, r;
  }();
  function H(r) {
    return new Q0(r);
  }
  function qh(r, e) {
    for (var t = new r.constructor(r.length + e.length), i = 0; i < r.length; i++) t[i] = r[i];
    for (var n = r.length, i = 0; i < e.length; i++) t[i + n] = e[i];
    return t;
  }
  function xi(r, e) {
    var t;
    if (Object.create) t = Object.create(r);else {
      var i = function () {};
      i.prototype = r, t = new i();
    }
    return e && R(t, e), t;
  }
  function YE(r) {
    var e = r.style;
    e.webkitUserSelect = "none", e.userSelect = "none", e.webkitTapHighlightColor = "rgba(0,0,0,0)", e["-webkit-touch-callout"] = "none";
  }
  function Oe(r, e) {
    return r.hasOwnProperty(e);
  }
  function De() {}
  var Hn = 180 / Math.PI,
    XE = Number.EPSILON || Math.pow(2, -52);
  var Rr = {};
  $t(Rr, {
    add: () => Hu,
    applyTransform: () => je,
    clone: () => Kh,
    copy: () => ZE,
    create: () => Si,
    dist: () => ev,
    distSquare: () => Qi,
    distance: () => Fs,
    distanceSquare: () => J0,
    div: () => JE,
    dot: () => $E,
    len: () => Qh,
    lenSquare: () => Jh,
    length: () => KE,
    lengthSquare: () => jE,
    lerp: () => tI,
    max: () => dr,
    min: () => vr,
    mul: () => QE,
    negate: () => eI,
    normalize: () => $h,
    scale: () => Vs,
    scaleAndAdd: () => qE,
    set: () => Bs,
    sub: () => jh
  });
  function Si(r, e) {
    return r == null && (r = 0), e == null && (e = 0), [r, e];
  }
  function ZE(r, e) {
    return r[0] = e[0], r[1] = e[1], r;
  }
  function Kh(r) {
    return [r[0], r[1]];
  }
  function Bs(r, e, t) {
    return r[0] = e, r[1] = t, r;
  }
  function Hu(r, e, t) {
    return r[0] = e[0] + t[0], r[1] = e[1] + t[1], r;
  }
  function qE(r, e, t, i) {
    return r[0] = e[0] + t[0] * i, r[1] = e[1] + t[1] * i, r;
  }
  function jh(r, e, t) {
    return r[0] = e[0] - t[0], r[1] = e[1] - t[1], r;
  }
  function Qh(r) {
    return Math.sqrt(Jh(r));
  }
  var KE = Qh;
  function Jh(r) {
    return r[0] * r[0] + r[1] * r[1];
  }
  var jE = Jh;
  function QE(r, e, t) {
    return r[0] = e[0] * t[0], r[1] = e[1] * t[1], r;
  }
  function JE(r, e, t) {
    return r[0] = e[0] / t[0], r[1] = e[1] / t[1], r;
  }
  function $E(r, e) {
    return r[0] * e[0] + r[1] * e[1];
  }
  function Vs(r, e, t) {
    return r[0] = e[0] * t, r[1] = e[1] * t, r;
  }
  function $h(r, e) {
    var t = Qh(e);
    return t === 0 ? (r[0] = 0, r[1] = 0) : (r[0] = e[0] / t, r[1] = e[1] / t), r;
  }
  function Fs(r, e) {
    return Math.sqrt((r[0] - e[0]) * (r[0] - e[0]) + (r[1] - e[1]) * (r[1] - e[1]));
  }
  var ev = Fs;
  function J0(r, e) {
    return (r[0] - e[0]) * (r[0] - e[0]) + (r[1] - e[1]) * (r[1] - e[1]);
  }
  var Qi = J0;
  function eI(r, e) {
    return r[0] = -e[0], r[1] = -e[1], r;
  }
  function tI(r, e, t, i) {
    return r[0] = e[0] + i * (t[0] - e[0]), r[1] = e[1] + i * (t[1] - e[1]), r;
  }
  function je(r, e, t) {
    var i = e[0],
      n = e[1];
    return r[0] = t[0] * i + t[2] * n + t[4], r[1] = t[1] * i + t[3] * n + t[5], r;
  }
  function vr(r, e, t) {
    return r[0] = Math.min(e[0], t[0]), r[1] = Math.min(e[1], t[1]), r;
  }
  function dr(r, e, t) {
    return r[0] = Math.max(e[0], t[0]), r[1] = Math.max(e[1], t[1]), r;
  }
  var lo = function () {
      function r(e, t) {
        this.target = e, this.topTarget = t && t.topTarget;
      }
      return r;
    }(),
    rI = function () {
      function r(e) {
        this.handler = e, e.on("mousedown", this._dragStart, this), e.on("mousemove", this._drag, this), e.on("mouseup", this._dragEnd, this);
      }
      return r.prototype._dragStart = function (e) {
        for (var t = e.target; t && !t.draggable;) t = t.parent || t.__hostTarget;
        t && (this._draggingTarget = t, t.dragging = !0, this._x = e.offsetX, this._y = e.offsetY, this.handler.dispatchToElement(new lo(t, e), "dragstart", e.event));
      }, r.prototype._drag = function (e) {
        var t = this._draggingTarget;
        if (t) {
          var i = e.offsetX,
            n = e.offsetY,
            a = i - this._x,
            o = n - this._y;
          this._x = i, this._y = n, t.drift(a, o, e), this.handler.dispatchToElement(new lo(t, e), "drag", e.event);
          var s = this.handler.findHover(i, n, t).target,
            l = this._dropTarget;
          this._dropTarget = s, t !== s && (l && s !== l && this.handler.dispatchToElement(new lo(l, e), "dragleave", e.event), s && s !== l && this.handler.dispatchToElement(new lo(s, e), "dragenter", e.event));
        }
      }, r.prototype._dragEnd = function (e) {
        var t = this._draggingTarget;
        t && (t.dragging = !1), this.handler.dispatchToElement(new lo(t, e), "dragend", e.event), this._dropTarget && this.handler.dispatchToElement(new lo(this._dropTarget, e), "drop", e.event), this._draggingTarget = null, this._dropTarget = null;
      }, r;
    }(),
    $0 = rI;
  var iI = function () {
      function r(e) {
        e && (this._$eventProcessor = e);
      }
      return r.prototype.on = function (e, t, i, n) {
        this._$handlers || (this._$handlers = {});
        var a = this._$handlers;
        if (typeof t == "function" && (n = i, i = t, t = null), !i || !e) return this;
        var o = this._$eventProcessor;
        t != null && o && o.normalizeQuery && (t = o.normalizeQuery(t)), a[e] || (a[e] = []);
        for (var s = 0; s < a[e].length; s++) if (a[e][s].h === i) return this;
        var l = {
            h: i,
            query: t,
            ctx: n || this,
            callAtLast: i.zrEventfulCallAtLast
          },
          u = a[e].length - 1,
          f = a[e][u];
        return f && f.callAtLast ? a[e].splice(u, 0, l) : a[e].push(l), this;
      }, r.prototype.isSilent = function (e) {
        var t = this._$handlers;
        return !t || !t[e] || !t[e].length;
      }, r.prototype.off = function (e, t) {
        var i = this._$handlers;
        if (!i) return this;
        if (!e) return this._$handlers = {}, this;
        if (t) {
          if (i[e]) {
            for (var n = [], a = 0, o = i[e].length; a < o; a++) i[e][a].h !== t && n.push(i[e][a]);
            i[e] = n;
          }
          i[e] && i[e].length === 0 && delete i[e];
        } else delete i[e];
        return this;
      }, r.prototype.trigger = function (e) {
        for (var t = [], i = 1; i < arguments.length; i++) t[i - 1] = arguments[i];
        if (!this._$handlers) return this;
        var n = this._$handlers[e],
          a = this._$eventProcessor;
        if (n) for (var o = t.length, s = n.length, l = 0; l < s; l++) {
          var u = n[l];
          if (!(a && a.filter && u.query != null && !a.filter(e, u.query))) switch (o) {
            case 0:
              u.h.call(u.ctx);
              break;
            case 1:
              u.h.call(u.ctx, t[0]);
              break;
            case 2:
              u.h.call(u.ctx, t[0], t[1]);
              break;
            default:
              u.h.apply(u.ctx, t);
              break;
          }
        }
        return a && a.afterTrigger && a.afterTrigger(e), this;
      }, r.prototype.triggerWithContext = function (e) {
        for (var t = [], i = 1; i < arguments.length; i++) t[i - 1] = arguments[i];
        if (!this._$handlers) return this;
        var n = this._$handlers[e],
          a = this._$eventProcessor;
        if (n) for (var o = t.length, s = t[o - 1], l = n.length, u = 0; u < l; u++) {
          var f = n[u];
          if (!(a && a.filter && f.query != null && !a.filter(e, f.query))) switch (o) {
            case 0:
              f.h.call(s);
              break;
            case 1:
              f.h.call(s, t[0]);
              break;
            case 2:
              f.h.call(s, t[0], t[1]);
              break;
            default:
              f.h.apply(s, t.slice(1, o - 1));
              break;
          }
        }
        return a && a.afterTrigger && a.afterTrigger(e), this;
      }, r;
    }(),
    _t = iI;
  var nI = Math.log(2);
  function tv(r, e, t, i, n, a) {
    var o = i + "-" + n,
      s = r.length;
    if (a.hasOwnProperty(o)) return a[o];
    if (e === 1) {
      var l = Math.round(Math.log((1 << s) - 1 & ~n) / nI);
      return r[t][l];
    }
    for (var u = i | 1 << t, f = t + 1; i & 1 << f;) f++;
    for (var c = 0, p = 0, h = 0; p < s; p++) {
      var v = 1 << p;
      v & n || (c += (h % 2 ? -1 : 1) * r[t][p] * tv(r, e - 1, f, u, n | v, a), h++);
    }
    return a[o] = c, c;
  }
  function rv(r, e) {
    var t = [[r[0], r[1], 1, 0, 0, 0, -e[0] * r[0], -e[0] * r[1]], [0, 0, 0, r[0], r[1], 1, -e[1] * r[0], -e[1] * r[1]], [r[2], r[3], 1, 0, 0, 0, -e[2] * r[2], -e[2] * r[3]], [0, 0, 0, r[2], r[3], 1, -e[3] * r[2], -e[3] * r[3]], [r[4], r[5], 1, 0, 0, 0, -e[4] * r[4], -e[4] * r[5]], [0, 0, 0, r[4], r[5], 1, -e[5] * r[4], -e[5] * r[5]], [r[6], r[7], 1, 0, 0, 0, -e[6] * r[6], -e[6] * r[7]], [0, 0, 0, r[6], r[7], 1, -e[7] * r[6], -e[7] * r[7]]],
      i = {},
      n = tv(t, 8, 0, 0, 0, i);
    if (n !== 0) {
      for (var a = [], o = 0; o < 8; o++) for (var s = 0; s < 8; s++) a[s] == null && (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * tv(t, 7, o === 0 ? 1 : 0, 1 << o, 1 << s, i) / n * e[o];
      return function (l, u, f) {
        var c = u * a[6] + f * a[7] + 1;
        l[0] = (u * a[0] + f * a[1] + a[2]) / c, l[1] = (u * a[3] + f * a[4] + a[5]) / c;
      };
    }
  }
  var Gu = "___zrEVENTSAVED",
    iv = [];
  function e_(r, e, t, i, n) {
    return Wu(iv, e, i, n, !0) && Wu(r, t, iv[0], iv[1]);
  }
  function t_(r, e) {
    r && t(r), e && t(e);
    function t(i) {
      var n = i[Gu];
      n && (n.clearMarkers && n.clearMarkers(), delete i[Gu]);
    }
  }
  function Wu(r, e, t, i, n) {
    if (e.getBoundingClientRect && se.domSupported && !nv(e)) {
      var a = e[Gu] || (e[Gu] = {}),
        o = aI(e, a),
        s = oI(o, a, n);
      if (s) return s(r, t, i), !0;
    }
    return !1;
  }
  function aI(r, e) {
    var t = e.markers;
    if (t) return t;
    t = e.markers = [];
    for (var i = ["left", "right"], n = ["top", "bottom"], a = 0; a < 4; a++) {
      var o = document.createElement("div"),
        s = o.style,
        l = a % 2,
        u = (a >> 1) % 2;
      s.cssText = ["position: absolute", "visibility: hidden", "padding: 0", "margin: 0", "border-width: 0", "user-select: none", "width:0", "height:0", i[l] + ":0", n[u] + ":0", i[1 - l] + ":auto", n[1 - u] + ":auto", ""].join("!important;"), r.appendChild(o), t.push(o);
    }
    return e.clearMarkers = function () {
      T(t, function (f) {
        f.parentNode && f.parentNode.removeChild(f);
      });
    }, t;
  }
  function oI(r, e, t) {
    for (var i = t ? "invTrans" : "trans", n = e[i], a = e.srcCoords, o = [], s = [], l = !0, u = 0; u < 4; u++) {
      var f = r[u].getBoundingClientRect(),
        c = 2 * u,
        p = f.left,
        h = f.top;
      o.push(p, h), l = l && a && p === a[c] && h === a[c + 1], s.push(r[u].offsetLeft, r[u].offsetTop);
    }
    return l && n ? n : (e.srcCoords = o, e[i] = t ? rv(s, o) : rv(o, s));
  }
  function nv(r) {
    return r.nodeName.toUpperCase() === "CANVAS";
  }
  // HTML entity lookup indexed by the matched punctuation's Unicode code point.
  var sI = /([&<>\u0022\u0027])/g,
    lI = {
      38: "&amp;",
      60: "&lt;",
      62: "&gt;",
      34: "&quot;",
      39: "&#39;"
    };
  function Qe(r) {
    return r == null ? "" : (r + "").replace(sI, function (e, t) {
      return lI[t.charCodeAt(0)];
    });
  }
  var uI = /^(?:mouse|pointer|contextmenu|drag|drop)|click/,
    av = [],
    fI = se.browser.firefox && +se.browser.version.split(".")[0] < 39;
  function Yu(r, e, t, i) {
    return t = t || {}, i ? r_(r, e, t) : fI && e.layerX != null && e.layerX !== e.offsetX ? (t.zrX = e.layerX, t.zrY = e.layerY) : e.offsetX != null ? (t.zrX = e.offsetX, t.zrY = e.offsetY) : r_(r, e, t), t;
  }
  function r_(r, e, t) {
    if (se.domSupported && r.getBoundingClientRect) {
      var i = e.clientX,
        n = e.clientY;
      if (nv(r)) {
        var a = r.getBoundingClientRect();
        t.zrX = i - a.left, t.zrY = n - a.top;
        return;
      } else if (Wu(av, r, i, n)) {
        t.zrX = av[0], t.zrY = av[1];
        return;
      }
    }
    t.zrX = t.zrY = 0;
  }
  function Xu(r) {
    return r || window.event;
  }
  function Bt(r, e, t) {
    if (e = Xu(e), e.zrX != null) return e;
    var i = e.type,
      n = i && i.indexOf("touch") >= 0;
    if (n) {
      var o = i !== "touchend" ? e.targetTouches[0] : e.changedTouches[0];
      o && Yu(r, o, e, t);
    } else {
      Yu(r, e, e, t);
      var a = cI(e);
      e.zrDelta = a ? a / 120 : -(e.detail || 0) / 3;
    }
    var s = e.button;
    return e.which == null && s !== void 0 && uI.test(e.type) && (e.which = s & 1 ? 1 : s & 2 ? 3 : s & 4 ? 2 : 0), e;
  }
  function cI(r) {
    var e = r.wheelDelta;
    if (e) return e;
    var t = r.deltaX,
      i = r.deltaY;
    if (t == null || i == null) return e;
    var n = Math.abs(i !== 0 ? i : t),
      a = i > 0 ? -1 : i < 0 ? 1 : t > 0 ? -1 : 1;
    return 3 * n * a;
  }
  function i_(r, e, t, i) {
    r.addEventListener(e, t, i);
  }
  function n_(r, e, t, i) {
    r.removeEventListener(e, t, i);
  }
  var Vt = function (r) {
    r.preventDefault(), r.stopPropagation(), r.cancelBubble = !0;
  };
  function ov(r) {
    return r.which === 2 || r.which === 3;
  }
  var o_ = function () {
    function r() {
      this._track = [];
    }
    return r.prototype.recognize = function (e, t, i) {
      return this._doTrack(e, t, i), this._recognize(e);
    }, r.prototype.clear = function () {
      return this._track.length = 0, this;
    }, r.prototype._doTrack = function (e, t, i) {
      var n = e.touches;
      if (n) {
        for (var a = {
            points: [],
            touches: [],
            target: t,
            event: e
          }, o = 0, s = n.length; o < s; o++) {
          var l = n[o],
            u = Yu(i, l, {});
          a.points.push([u.zrX, u.zrY]), a.touches.push(l);
        }
        this._track.push(a);
      }
    }, r.prototype._recognize = function (e) {
      for (var t in sv) if (sv.hasOwnProperty(t)) {
        var i = sv[t](this._track, e);
        if (i) return i;
      }
    }, r;
  }();
  function a_(r) {
    var e = r[1][0] - r[0][0],
      t = r[1][1] - r[0][1];
    return Math.sqrt(e * e + t * t);
  }
  function pI(r) {
    return [(r[0][0] + r[1][0]) / 2, (r[0][1] + r[1][1]) / 2];
  }
  var sv = {
    pinch: function (r, e) {
      var t = r.length;
      if (t) {
        var i = (r[t - 1] || {}).points,
          n = (r[t - 2] || {}).points || i;
        if (n && n.length > 1 && i && i.length > 1) {
          var a = a_(i) / a_(n);
          !isFinite(a) && (a = 1), e.pinchScale = a;
          var o = pI(i);
          return e.pinchX = o[0], e.pinchY = o[1], {
            type: "pinch",
            target: r[0].target,
            event: e
          };
        }
      }
    }
  };
  var bi = {};
  $t(bi, {
    clone: () => hI,
    copy: () => Gn,
    create: () => xt,
    identity: () => mr,
    invert: () => tr,
    mul: () => Nr,
    rotate: () => Wn,
    scale: () => lv,
    translate: () => fo
  });
  function xt() {
    return [1, 0, 0, 1, 0, 0];
  }
  function mr(r) {
    return r[0] = 1, r[1] = 0, r[2] = 0, r[3] = 1, r[4] = 0, r[5] = 0, r;
  }
  function Gn(r, e) {
    return r[0] = e[0], r[1] = e[1], r[2] = e[2], r[3] = e[3], r[4] = e[4], r[5] = e[5], r;
  }
  function Nr(r, e, t) {
    var i = e[0] * t[0] + e[2] * t[1],
      n = e[1] * t[0] + e[3] * t[1],
      a = e[0] * t[2] + e[2] * t[3],
      o = e[1] * t[2] + e[3] * t[3],
      s = e[0] * t[4] + e[2] * t[5] + e[4],
      l = e[1] * t[4] + e[3] * t[5] + e[5];
    return r[0] = i, r[1] = n, r[2] = a, r[3] = o, r[4] = s, r[5] = l, r;
  }
  function fo(r, e, t) {
    return r[0] = e[0], r[1] = e[1], r[2] = e[2], r[3] = e[3], r[4] = e[4] + t[0], r[5] = e[5] + t[1], r;
  }
  function Wn(r, e, t, i) {
    i === void 0 && (i = [0, 0]);
    var n = e[0],
      a = e[2],
      o = e[4],
      s = e[1],
      l = e[3],
      u = e[5],
      f = Math.sin(t),
      c = Math.cos(t);
    return r[0] = n * c + s * f, r[1] = -n * f + s * c, r[2] = a * c + l * f, r[3] = -a * f + c * l, r[4] = c * (o - i[0]) + f * (u - i[1]) + i[0], r[5] = c * (u - i[1]) - f * (o - i[0]) + i[1], r;
  }
  function lv(r, e, t) {
    var i = t[0],
      n = t[1];
    return r[0] = e[0] * i, r[1] = e[1] * n, r[2] = e[2] * i, r[3] = e[3] * n, r[4] = e[4] * i, r[5] = e[5] * n, r;
  }
  function tr(r, e) {
    var t = e[0],
      i = e[2],
      n = e[4],
      a = e[1],
      o = e[3],
      s = e[5],
      l = t * o - a * i;
    return l ? (l = 1 / l, r[0] = o * l, r[1] = -a * l, r[2] = -i * l, r[3] = t * l, r[4] = (i * s - o * n) * l, r[5] = (a * n - t * s) * l, r) : null;
  }
  function hI(r) {
    var e = xt();
    return Gn(e, r), e;
  }
  var vI = function () {
      function r(e, t) {
        this.x = e || 0, this.y = t || 0;
      }
      return r.prototype.copy = function (e) {
        return this.x = e.x, this.y = e.y, this;
      }, r.prototype.clone = function () {
        return new r(this.x, this.y);
      }, r.prototype.set = function (e, t) {
        return this.x = e, this.y = t, this;
      }, r.prototype.equal = function (e) {
        return e.x === this.x && e.y === this.y;
      }, r.prototype.add = function (e) {
        return this.x += e.x, this.y += e.y, this;
      }, r.prototype.scale = function (e) {
        this.x *= e, this.y *= e;
      }, r.prototype.scaleAndAdd = function (e, t) {
        this.x += e.x * t, this.y += e.y * t;
      }, r.prototype.sub = function (e) {
        return this.x -= e.x, this.y -= e.y, this;
      }, r.prototype.dot = function (e) {
        return this.x * e.x + this.y * e.y;
      }, r.prototype.len = function () {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }, r.prototype.lenSquare = function () {
        return this.x * this.x + this.y * this.y;
      }, r.prototype.normalize = function () {
        var e = this.len();
        return this.x /= e, this.y /= e, this;
      }, r.prototype.distance = function (e) {
        var t = this.x - e.x,
          i = this.y - e.y;
        return Math.sqrt(t * t + i * i);
      }, r.prototype.distanceSquare = function (e) {
        var t = this.x - e.x,
          i = this.y - e.y;
        return t * t + i * i;
      }, r.prototype.negate = function () {
        return this.x = -this.x, this.y = -this.y, this;
      }, r.prototype.transform = function (e) {
        if (e) {
          var t = this.x,
            i = this.y;
          return this.x = e[0] * t + e[2] * i + e[4], this.y = e[1] * t + e[3] * i + e[5], this;
        }
      }, r.prototype.toArray = function (e) {
        return e[0] = this.x, e[1] = this.y, e;
      }, r.prototype.fromArray = function (e) {
        this.x = e[0], this.y = e[1];
      }, r.set = function (e, t, i) {
        e.x = t, e.y = i;
      }, r.copy = function (e, t) {
        e.x = t.x, e.y = t.y;
      }, r.len = function (e) {
        return Math.sqrt(e.x * e.x + e.y * e.y);
      }, r.lenSquare = function (e) {
        return e.x * e.x + e.y * e.y;
      }, r.dot = function (e, t) {
        return e.x * t.x + e.y * t.y;
      }, r.add = function (e, t, i) {
        e.x = t.x + i.x, e.y = t.y + i.y;
      }, r.sub = function (e, t, i) {
        e.x = t.x - i.x, e.y = t.y - i.y;
      }, r.scale = function (e, t, i) {
        e.x = t.x * i, e.y = t.y * i;
      }, r.scaleAndAdd = function (e, t, i, n) {
        e.x = t.x + i.x * n, e.y = t.y + i.y * n;
      }, r.lerp = function (e, t, i, n) {
        var a = 1 - n;
        e.x = a * t.x + n * i.x, e.y = a * t.y + n * i.y;
      }, r;
    }(),
    we = vI;
  var Kn = Math.min,
    co = Math.max,
    cv = Math.abs,
    s_ = ["x", "y"],
    dI = ["width", "height"],
    Yn = new we(),
    Xn = new we(),
    Zn = new we(),
    qn = new we(),
    rr = hv(),
    Hs = rr.minTv,
    pv = rr.maxTv,
    Gs = [0, 0],
    Ti = function () {
      function r(e, t, i, n) {
        uv(this, e, t, i, n);
      }
      return r.set = function (e, t, i, n, a) {
        return n < 0 && (t = t + n, n = -n), a < 0 && (i = i + a, a = -a), e.x = t, e.y = i, e.width = n, e.height = a, e;
      }, r.prototype.union = function (e) {
        var t = Kn(e.x, this.x),
          i = Kn(e.y, this.y);
        isFinite(this.x) && isFinite(this.width) ? this.width = co(e.x + e.width, this.x + this.width) - t : this.width = e.width, isFinite(this.y) && isFinite(this.height) ? this.height = co(e.y + e.height, this.y + this.height) - i : this.height = e.height, this.x = t, this.y = i;
      }, r.prototype.applyTransform = function (e) {
        r.applyTransform(this, this, e);
      }, r.prototype.calculateTransform = function (e) {
        return mI(xt(), this, e);
      }, r.prototype.intersect = function (e, t, i) {
        return r.intersect(this, e, t, i);
      }, r.intersect = function (e, t, i, n) {
        i && we.set(i, 0, 0);
        var a = n && n.outIntersectRect || null,
          o = n && n.clamp;
        if (a && (a.x = a.y = a.width = a.height = NaN), !e || !t) return !1;
        e instanceof r || (e = uv(gI, e.x, e.y, e.width, e.height)), t instanceof r || (t = uv(yI, t.x, t.y, t.width, t.height));
        var s = !!i;
        rr.reset(n, s);
        var l = rr.touchThreshold,
          u = e.x + l,
          f = e.x + e.width - l,
          c = e.y + l,
          p = e.y + e.height - l,
          h = t.x + l,
          v = t.x + t.width - l,
          d = t.y + l,
          g = t.y + t.height - l;
        if (u > f || c > p || h > v || d > g) return !1;
        var m = !(f < h || v < u || p < d || g < c);
        return (s || a) && (Gs[0] = 1 / 0, Gs[1] = 0, u_(u, f, h, v, 0, s, a, o), u_(c, p, d, g, 1, s, a, o), s && we.copy(i, m ? rr.useDir ? rr.dirMinTv : Hs : pv)), m;
      }, r.contain = function (e, t, i) {
        return t >= e.x && t <= e.x + e.width && i >= e.y && i <= e.y + e.height;
      }, r.prototype.contain = function (e, t) {
        return r.contain(this, e, t);
      }, r.prototype.clone = function () {
        return new r(this.x, this.y, this.width, this.height);
      }, r.prototype.copy = function (e) {
        l_(this, e);
      }, r.prototype.plain = function () {
        return {
          x: this.x,
          y: this.y,
          width: this.width,
          height: this.height
        };
      }, r.prototype.isFinite = function () {
        return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
      }, r.prototype.isZero = function () {
        return this.width === 0 || this.height === 0;
      }, r.create = function (e) {
        return new r(e ? e.x : 0, e ? e.y : 0, e ? e.width : 0, e ? e.height : 0);
      }, r.copy = function (e, t) {
        return e.x = t.x, e.y = t.y, e.width = t.width, e.height = t.height, e;
      }, r.applyTransform = function (e, t, i) {
        if (!i) {
          e !== t && l_(e, t);
          return;
        }
        if (i[1] < 1e-5 && i[1] > -1e-5 && i[2] < 1e-5 && i[2] > -1e-5) {
          var n = i[0],
            a = i[3],
            o = i[4],
            s = i[5];
          e.x = t.x * n + o, e.y = t.y * a + s, e.width = t.width * n, e.height = t.height * a, e.width < 0 && (e.x += e.width, e.width = -e.width), e.height < 0 && (e.y += e.height, e.height = -e.height);
          return;
        }
        Yn.x = Zn.x = t.x, Yn.y = qn.y = t.y, Xn.x = qn.x = t.x + t.width, Xn.y = Zn.y = t.y + t.height, Yn.transform(i), qn.transform(i), Xn.transform(i), Zn.transform(i), e.x = Kn(Yn.x, Xn.x, Zn.x, qn.x), e.y = Kn(Yn.y, Xn.y, Zn.y, qn.y);
        var l = co(Yn.x, Xn.x, Zn.x, qn.x),
          u = co(Yn.y, Xn.y, Zn.y, qn.y);
        e.width = l - e.x, e.height = u - e.y;
      }, r.calculateTransform = function (e, t, i) {
        var n = i.width / t.width,
          a = i.height / t.height;
        return e = mr(e || []), fo(e, e, Bs(fv, -t.x, -t.y)), lv(e, e, Bs(fv, n, a)), fo(e, e, Bs(fv, i.x, i.y)), e;
      }, r;
    }(),
    rF = Ti.create,
    uv = Ti.set,
    l_ = Ti.copy,
    mI = Ti.calculateTransform,
    iF = Ti.applyTransform,
    nF = Ti.contain,
    gI = new Ti(0, 0, 0, 0),
    yI = new Ti(0, 0, 0, 0),
    fv = [];
  function u_(r, e, t, i, n, a, o, s) {
    var l = cv(e - t),
      u = cv(i - r),
      f = Kn(l, u),
      c = s_[n],
      p = s_[1 - n],
      h = dI[n];
    e < t || i < r ? l < u ? (a && (pv[c] = -l), s && (o[c] = e, o[h] = 0)) : (a && (pv[c] = u), s && (o[c] = r, o[h] = 0)) : (o && (o[c] = co(r, t), o[h] = Kn(e, i) - o[c]), a && (f < Gs[0] || rr.useDir) && (Gs[0] = Kn(f, Gs[0]), (l < u || !rr.bidirectional) && (Hs[c] = l, Hs[p] = 0, rr.useDir && rr.calcDirMTV()), (l >= u || !rr.bidirectional) && (Hs[c] = -u, Hs[p] = 0, rr.useDir && rr.calcDirMTV())));
  }
  function hv() {
    var r = 0,
      e = new we(),
      t = new we(),
      i = {
        minTv: new we(),
        maxTv: new we(),
        useDir: !1,
        dirMinTv: new we(),
        touchThreshold: 0,
        bidirectional: !0,
        negativeSize: !1,
        reset: function (a, o) {
          i.touchThreshold = 0, a && a.touchThreshold != null && (i.touchThreshold = co(0, a.touchThreshold)), i.negativeSize = !1, o && (i.minTv.set(1 / 0, 1 / 0), i.maxTv.set(0, 0), i.useDir = !1, a && a.direction != null && (i.useDir = !0, i.dirMinTv.copy(i.minTv), t.copy(i.minTv), r = a.direction, i.bidirectional = a.bidirectional == null || !!a.bidirectional, i.bidirectional || e.set(Math.cos(r), Math.sin(r))));
        },
        calcDirMTV: function () {
          var a = i.minTv,
            o = i.dirMinTv,
            s = a.y * a.y + a.x * a.x,
            l = Math.sin(r),
            u = Math.cos(r),
            f = l * a.y + u * a.x;
          if (n(f)) {
            n(a.x) && n(a.y) && o.set(0, 0);
            return;
          }
          if (t.x = s * u / f, t.y = s * l / f, n(t.x) && n(t.y)) {
            o.set(0, 0);
            return;
          }
          (i.bidirectional || e.dot(t) > 0) && t.len() < o.len() && o.copy(t);
        }
      };
    function n(a) {
      return cv(a) < 1e-10;
    }
    return i;
  }
  var oe = Ti;
  var c_ = "silent";
  function _I(r, e, t) {
    return {
      type: r,
      event: t,
      target: e.target,
      topTarget: e.topTarget,
      cancelBubble: !1,
      offsetX: t.zrX,
      offsetY: t.zrY,
      gestureEvent: t.gestureEvent,
      pinchX: t.pinchX,
      pinchY: t.pinchY,
      pinchScale: t.pinchScale,
      wheelDelta: t.zrDelta,
      zrByTouch: t.zrByTouch,
      which: t.which,
      stop: xI
    };
  }
  function xI() {
    Vt(this.event);
  }
  var SI = function (r) {
      L(e, r);
      function e() {
        var t = r !== null && r.apply(this, arguments) || this;
        return t.handler = null, t;
      }
      return e.prototype.dispose = function () {}, e.prototype.setCursor = function () {}, e;
    }(_t),
    Ws = function () {
      function r(e, t) {
        this.x = e, this.y = t;
      }
      return r;
    }(),
    bI = ["click", "dblclick", "mousewheel", "mouseout", "mouseup", "mousedown", "mousemove", "contextmenu"],
    vv = new oe(0, 0, 0, 0),
    p_ = function (r) {
      L(e, r);
      function e(t, i, n, a, o) {
        var s = r.call(this) || this;
        return s._hovered = new Ws(0, 0), s.storage = t, s.painter = i, s.painterRoot = a, s._pointerSize = o, n = n || new SI(), s.proxy = null, s.setHandlerProxy(n), s._draggingMgr = new $0(s), s;
      }
      return e.prototype.setHandlerProxy = function (t) {
        this.proxy && this.proxy.dispose(), t && (T(bI, function (i) {
          t.on && t.on(i, this[i], this);
        }, this), t.handler = this), this.proxy = t;
      }, e.prototype.mousemove = function (t) {
        var i = t.zrX,
          n = t.zrY,
          a = h_(this, i, n),
          o = this._hovered,
          s = o.target;
        s && !s.__zr && (o = this.findHover(o.x, o.y), s = o.target);
        var l = this._hovered = a ? new Ws(i, n) : this.findHover(i, n),
          u = l.target,
          f = this.proxy;
        f.setCursor && f.setCursor(u ? u.cursor : "default"), s && u !== s && this.dispatchToElement(o, "mouseout", t), this.dispatchToElement(l, "mousemove", t), u && u !== s && this.dispatchToElement(l, "mouseover", t);
      }, e.prototype.mouseout = function (t) {
        var i = t.zrEventControl;
        i !== "only_globalout" && this.dispatchToElement(this._hovered, "mouseout", t), i !== "no_globalout" && this.trigger("globalout", {
          type: "globalout",
          event: t
        });
      }, e.prototype.resize = function () {
        this._hovered = new Ws(0, 0);
      }, e.prototype.dispatch = function (t, i) {
        var n = this[t];
        n && n.call(this, i);
      }, e.prototype.dispose = function () {
        this.proxy.dispose(), this.storage = null, this.proxy = null, this.painter = null;
      }, e.prototype.setCursorStyle = function (t) {
        var i = this.proxy;
        i.setCursor && i.setCursor(t);
      }, e.prototype.dispatchToElement = function (t, i, n) {
        t = t || {};
        var a = t.target;
        if (!(a && a.silent)) {
          for (var o = "on" + i, s = _I(i, t, n); a && (a[o] && (s.cancelBubble = !!a[o].call(a, s)), a.trigger(i, s), a = a.__hostTarget ? a.__hostTarget : a.parent, !s.cancelBubble););
          s.cancelBubble || (this.trigger(i, s), this.painter && this.painter.eachOtherLayer && this.painter.eachOtherLayer(function (l) {
            typeof l[o] == "function" && l[o].call(l, s), l.trigger && l.trigger(i, s);
          }));
        }
      }, e.prototype.findHover = function (t, i, n) {
        var a = this.storage.getDisplayList(),
          o = new Ws(t, i);
        if (f_(a, o, t, i, n), this._pointerSize && !o.target) {
          for (var s = [], l = this._pointerSize, u = l / 2, f = new oe(t - u, i - u, l, l), c = a.length - 1; c >= 0; c--) {
            var p = a[c];
            p !== n && !p.ignore && !p.ignoreCoarsePointer && (!p.parent || !p.parent.ignoreCoarsePointer) && (vv.copy(p.getBoundingRect()), p.transform && vv.applyTransform(p.transform), vv.intersect(f) && s.push(p));
          }
          if (s.length) for (var h = 4, v = Math.PI / 12, d = Math.PI * 2, g = 0; g < u; g += h) for (var m = 0; m < d; m += v) {
            var y = t + g * Math.cos(m),
              _ = i + g * Math.sin(m);
            if (f_(s, o, y, _, n), o.target) return o;
          }
        }
        return o;
      }, e.prototype.processGesture = function (t, i) {
        this._gestureMgr || (this._gestureMgr = new o_());
        var n = this._gestureMgr;
        i === "start" && n.clear();
        var a = n.recognize(t, this.findHover(t.zrX, t.zrY, null).target, this.proxy.dom);
        if (i === "end" && n.clear(), a) {
          var o = a.type;
          t.gestureEvent = o;
          var s = new Ws();
          s.target = a.target, this.dispatchToElement(s, o, a.event);
        }
      }, e;
    }(_t);
  T(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function (r) {
    p_.prototype[r] = function (e) {
      var t = e.zrX,
        i = e.zrY,
        n = h_(this, t, i),
        a,
        o;
      if ((r !== "mouseup" || !n) && (a = this.findHover(t, i), o = a.target), r === "mousedown") this._downEl = o, this._downPoint = [e.zrX, e.zrY], this._upEl = o;else if (r === "mouseup") this._upEl = o;else if (r === "click") {
        if (this._downEl !== this._upEl || !this._downPoint || ev(this._downPoint, [e.zrX, e.zrY]) > 4) return;
        this._downPoint = null;
      }
      this.dispatchToElement(a, r, e);
    };
  });
  function TI(r, e, t) {
    if (r[r.rectHover ? "rectContain" : "contain"](e, t)) {
      for (var i = r, n = void 0, a = !1; i;) {
        if (i.ignoreClip && (a = !0), !a) {
          var o = i.getClipPath();
          if (o && !o.contain(e, t)) return !1;
        }
        i.silent && (n = !0);
        var s = i.__hostTarget;
        i = s ? i.ignoreHostSilent ? null : s : i.parent;
      }
      return n ? c_ : !0;
    }
    return !1;
  }
  function f_(r, e, t, i, n) {
    for (var a = r.length - 1; a >= 0; a--) {
      var o = r[a],
        s = void 0;
      if (o !== n && !o.ignore && (s = TI(o, t, i)) && (!e.topTarget && (e.topTarget = o), s !== c_)) {
        e.target = o;
        break;
      }
    }
  }
  function h_(r, e, t) {
    var i = r.painter;
    return e < 0 || e > i.getWidth() || t < 0 || t > i.getHeight();
  }
  var v_ = p_;
  var g_ = 32,
    Ys = 7;
  function wI(r) {
    for (var e = 0; r >= g_;) e |= r & 1, r >>= 1;
    return r + e;
  }
  function d_(r, e, t, i) {
    var n = e + 1;
    if (n === t) return 1;
    if (i(r[n++], r[e]) < 0) {
      for (; n < t && i(r[n], r[n - 1]) < 0;) n++;
      CI(r, e, n);
    } else for (; n < t && i(r[n], r[n - 1]) >= 0;) n++;
    return n - e;
  }
  function CI(r, e, t) {
    for (t--; e < t;) {
      var i = r[e];
      r[e++] = r[t], r[t--] = i;
    }
  }
  function m_(r, e, t, i, n) {
    for (i === e && i++; i < t; i++) {
      for (var a = r[i], o = e, s = i, l; o < s;) l = o + s >>> 1, n(a, r[l]) < 0 ? s = l : o = l + 1;
      var u = i - o;
      switch (u) {
        case 3:
          r[o + 3] = r[o + 2];
        case 2:
          r[o + 2] = r[o + 1];
        case 1:
          r[o + 1] = r[o];
          break;
        default:
          for (; u > 0;) r[o + u] = r[o + u - 1], u--;
      }
      r[o] = a;
    }
  }
  function dv(r, e, t, i, n, a) {
    var o = 0,
      s = 0,
      l = 1;
    if (a(r, e[t + n]) > 0) {
      for (s = i - n; l < s && a(r, e[t + n + l]) > 0;) o = l, l = (l << 1) + 1, l <= 0 && (l = s);
      l > s && (l = s), o += n, l += n;
    } else {
      for (s = n + 1; l < s && a(r, e[t + n - l]) <= 0;) o = l, l = (l << 1) + 1, l <= 0 && (l = s);
      l > s && (l = s);
      var u = o;
      o = n - l, l = n - u;
    }
    for (o++; o < l;) {
      var f = o + (l - o >>> 1);
      a(r, e[t + f]) > 0 ? o = f + 1 : l = f;
    }
    return l;
  }
  function mv(r, e, t, i, n, a) {
    var o = 0,
      s = 0,
      l = 1;
    if (a(r, e[t + n]) < 0) {
      for (s = n + 1; l < s && a(r, e[t + n - l]) < 0;) o = l, l = (l << 1) + 1, l <= 0 && (l = s);
      l > s && (l = s);
      var u = o;
      o = n - l, l = n - u;
    } else {
      for (s = i - n; l < s && a(r, e[t + n + l]) >= 0;) o = l, l = (l << 1) + 1, l <= 0 && (l = s);
      l > s && (l = s), o += n, l += n;
    }
    for (o++; o < l;) {
      var f = o + (l - o >>> 1);
      a(r, e[t + f]) < 0 ? l = f : o = f + 1;
    }
    return l;
  }
  function AI(r, e) {
    var t = Ys,
      i,
      n,
      a = 0,
      o = [];
    i = [], n = [];
    function s(h, v) {
      i[a] = h, n[a] = v, a += 1;
    }
    function l() {
      for (; a > 1;) {
        var h = a - 2;
        if (h >= 1 && n[h - 1] <= n[h] + n[h + 1] || h >= 2 && n[h - 2] <= n[h] + n[h - 1]) n[h - 1] < n[h + 1] && h--;else if (n[h] > n[h + 1]) break;
        f(h);
      }
    }
    function u() {
      for (; a > 1;) {
        var h = a - 2;
        h > 0 && n[h - 1] < n[h + 1] && h--, f(h);
      }
    }
    function f(h) {
      var v = i[h],
        d = n[h],
        g = i[h + 1],
        m = n[h + 1];
      n[h] = d + m, h === a - 3 && (i[h + 1] = i[h + 2], n[h + 1] = n[h + 2]), a--;
      var y = mv(r[g], r, v, d, 0, e);
      v += y, d -= y, d !== 0 && (m = dv(r[v + d - 1], r, g, m, m - 1, e), m !== 0 && (d <= m ? c(v, d, g, m) : p(v, d, g, m)));
    }
    function c(h, v, d, g) {
      var m = 0;
      for (m = 0; m < v; m++) o[m] = r[h + m];
      var y = 0,
        _ = d,
        x = h;
      if (r[x++] = r[_++], --g === 0) {
        for (m = 0; m < v; m++) r[x + m] = o[y + m];
        return;
      }
      if (v === 1) {
        for (m = 0; m < g; m++) r[x + m] = r[_ + m];
        r[x + g] = o[y];
        return;
      }
      for (var S = t, b, w, C;;) {
        b = 0, w = 0, C = !1;
        do if (e(r[_], o[y]) < 0) {
          if (r[x++] = r[_++], w++, b = 0, --g === 0) {
            C = !0;
            break;
          }
        } else if (r[x++] = o[y++], b++, w = 0, --v === 1) {
          C = !0;
          break;
        } while ((b | w) < S);
        if (C) break;
        do {
          if (b = mv(r[_], o, y, v, 0, e), b !== 0) {
            for (m = 0; m < b; m++) r[x + m] = o[y + m];
            if (x += b, y += b, v -= b, v <= 1) {
              C = !0;
              break;
            }
          }
          if (r[x++] = r[_++], --g === 0) {
            C = !0;
            break;
          }
          if (w = dv(o[y], r, _, g, 0, e), w !== 0) {
            for (m = 0; m < w; m++) r[x + m] = r[_ + m];
            if (x += w, _ += w, g -= w, g === 0) {
              C = !0;
              break;
            }
          }
          if (r[x++] = o[y++], --v === 1) {
            C = !0;
            break;
          }
          S--;
        } while (b >= Ys || w >= Ys);
        if (C) break;
        S < 0 && (S = 0), S += 2;
      }
      if (t = S, t < 1 && (t = 1), v === 1) {
        for (m = 0; m < g; m++) r[x + m] = r[_ + m];
        r[x + g] = o[y];
      } else {
        if (v === 0) throw new Error();
        for (m = 0; m < v; m++) r[x + m] = o[y + m];
      }
    }
    function p(h, v, d, g) {
      var m = 0;
      for (m = 0; m < g; m++) o[m] = r[d + m];
      var y = h + v - 1,
        _ = g - 1,
        x = d + g - 1,
        S = 0,
        b = 0;
      if (r[x--] = r[y--], --v === 0) {
        for (S = x - (g - 1), m = 0; m < g; m++) r[S + m] = o[m];
        return;
      }
      if (g === 1) {
        for (x -= v, y -= v, b = x + 1, S = y + 1, m = v - 1; m >= 0; m--) r[b + m] = r[S + m];
        r[x] = o[_];
        return;
      }
      for (var w = t;;) {
        var C = 0,
          M = 0,
          A = !1;
        do if (e(o[_], r[y]) < 0) {
          if (r[x--] = r[y--], C++, M = 0, --v === 0) {
            A = !0;
            break;
          }
        } else if (r[x--] = o[_--], M++, C = 0, --g === 1) {
          A = !0;
          break;
        } while ((C | M) < w);
        if (A) break;
        do {
          if (C = v - mv(o[_], r, h, v, v - 1, e), C !== 0) {
            for (x -= C, y -= C, v -= C, b = x + 1, S = y + 1, m = C - 1; m >= 0; m--) r[b + m] = r[S + m];
            if (v === 0) {
              A = !0;
              break;
            }
          }
          if (r[x--] = o[_--], --g === 1) {
            A = !0;
            break;
          }
          if (M = g - dv(r[y], o, 0, g, g - 1, e), M !== 0) {
            for (x -= M, _ -= M, g -= M, b = x + 1, S = _ + 1, m = 0; m < M; m++) r[b + m] = o[S + m];
            if (g <= 1) {
              A = !0;
              break;
            }
          }
          if (r[x--] = r[y--], --v === 0) {
            A = !0;
            break;
          }
          w--;
        } while (C >= Ys || M >= Ys);
        if (A) break;
        w < 0 && (w = 0), w += 2;
      }
      if (t = w, t < 1 && (t = 1), g === 1) {
        for (x -= v, y -= v, b = x + 1, S = y + 1, m = v - 1; m >= 0; m--) r[b + m] = r[S + m];
        r[x] = o[_];
      } else {
        if (g === 0) throw new Error();
        for (S = x - (g - 1), m = 0; m < g; m++) r[S + m] = o[m];
      }
    }
    return {
      mergeRuns: l,
      forceMergeRuns: u,
      pushRun: s
    };
  }
  function jn(r, e, t, i) {
    t || (t = 0), i || (i = r.length);
    var n = i - t;
    if (!(n < 2)) {
      var a = 0;
      if (n < g_) {
        a = d_(r, t, i, e), m_(r, t, i, t + a, e);
        return;
      }
      var o = AI(r, e),
        s = wI(n);
      do {
        if (a = d_(r, t, i, e), a < s) {
          var l = n;
          l > s && (l = s), m_(r, t, t + l, t + a, e), a = l;
        }
        o.pushRun(t, a), o.mergeRuns(), n -= a, t += a;
      } while (n !== 0);
      o.forceMergeRuns();
    }
  }
  var Ct = 1,
    Qn = 2,
    Ji = 4;
  var y_ = !1;
  function gv() {
    y_ || (y_ = !0, console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors"));
  }
  function __(r, e) {
    return r.zlevel === e.zlevel ? r.z === e.z ? r.z2 - e.z2 : r.z - e.z : r.zlevel - e.zlevel;
  }
  var MI = function () {
      function r() {
        this._roots = [], this._displayList = [], this._displayListLen = 0, this.displayableSortFunc = __;
      }
      return r.prototype.traverse = function (e, t) {
        for (var i = 0; i < this._roots.length; i++) this._roots[i].traverse(e, t);
      }, r.prototype.getDisplayList = function (e, t) {
        t = t || !1;
        var i = this._displayList;
        return (e || !i.length) && this.updateDisplayList(t), i;
      }, r.prototype.updateDisplayList = function (e) {
        this._displayListLen = 0;
        for (var t = this._roots, i = this._displayList, n = 0, a = t.length; n < a; n++) this._updateAndAddDisplayable(t[n], null, e);
        i.length = this._displayListLen, jn(i, __);
      }, r.prototype._updateAndAddDisplayable = function (e, t, i) {
        if (!(e.ignore && !i)) {
          e.beforeUpdate(), e.update(), e.afterUpdate();
          var n = e.getClipPath(),
            a = t && t.length,
            o = 0,
            s = e.__clipPaths;
          if (!e.ignoreClip && (a || n)) {
            if (s || (s = e.__clipPaths = []), a) for (var l = 0; l < t.length; l++) s[o++] = t[l];
            for (var u = n, f = e; u;) u.parent = f, u.updateTransform(), s[o++] = u, f = u, u = u.getClipPath();
          }
          if (s && (s.length = o), e.childrenRef) {
            for (var c = e.childrenRef(), p = 0; p < c.length; p++) {
              var h = c[p];
              e.__dirty && (h.__dirty |= Ct), this._updateAndAddDisplayable(h, s, i);
            }
            e.__dirty = 0;
          } else {
            var v = e;
            isNaN(v.z) && (gv(), v.z = 0), isNaN(v.z2) && (gv(), v.z2 = 0), isNaN(v.zlevel) && (gv(), v.zlevel = 0), this._displayList[this._displayListLen++] = v;
          }
          var d = e.getDecalElement && e.getDecalElement();
          d && this._updateAndAddDisplayable(d, s, i);
          var g = e.getTextGuideLine();
          g && this._updateAndAddDisplayable(g, s, i);
          var m = e.getTextContent();
          m && this._updateAndAddDisplayable(m, s, i);
        }
      }, r.prototype.addRoot = function (e) {
        e.__zr && e.__zr.storage === this || this._roots.push(e);
      }, r.prototype.delRoot = function (e) {
        if (e instanceof Array) {
          for (var t = 0, i = e.length; t < i; t++) this.delRoot(e[t]);
          return;
        }
        var n = ae(this._roots, e);
        n >= 0 && this._roots.splice(n, 1);
      }, r.prototype.delAllRoots = function () {
        this._roots = [], this._displayList = [], this._displayListLen = 0;
      }, r.prototype.getRoots = function () {
        return this._roots;
      }, r.prototype.dispose = function () {
        this._displayList = null, this._roots = null;
      }, r;
    }(),
    x_ = MI;
  var S_;
  S_ = se.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function (r) {
    return setTimeout(r, 16);
  };
  var yv = S_;
  var Zu = {
      linear: function (r) {
        return r;
      },
      quadraticIn: function (r) {
        return r * r;
      },
      quadraticOut: function (r) {
        return r * (2 - r);
      },
      quadraticInOut: function (r) {
        return (r *= 2) < 1 ? .5 * r * r : -.5 * (--r * (r - 2) - 1);
      },
      cubicIn: function (r) {
        return r * r * r;
      },
      cubicOut: function (r) {
        return --r * r * r + 1;
      },
      cubicInOut: function (r) {
        return (r *= 2) < 1 ? .5 * r * r * r : .5 * ((r -= 2) * r * r + 2);
      },
      quarticIn: function (r) {
        return r * r * r * r;
      },
      quarticOut: function (r) {
        return 1 - --r * r * r * r;
      },
      quarticInOut: function (r) {
        return (r *= 2) < 1 ? .5 * r * r * r * r : -.5 * ((r -= 2) * r * r * r - 2);
      },
      quinticIn: function (r) {
        return r * r * r * r * r;
      },
      quinticOut: function (r) {
        return --r * r * r * r * r + 1;
      },
      quinticInOut: function (r) {
        return (r *= 2) < 1 ? .5 * r * r * r * r * r : .5 * ((r -= 2) * r * r * r * r + 2);
      },
      sinusoidalIn: function (r) {
        return 1 - Math.cos(r * Math.PI / 2);
      },
      sinusoidalOut: function (r) {
        return Math.sin(r * Math.PI / 2);
      },
      sinusoidalInOut: function (r) {
        return .5 * (1 - Math.cos(Math.PI * r));
      },
      exponentialIn: function (r) {
        return r === 0 ? 0 : Math.pow(1024, r - 1);
      },
      exponentialOut: function (r) {
        return r === 1 ? 1 : 1 - Math.pow(2, -10 * r);
      },
      exponentialInOut: function (r) {
        return r === 0 ? 0 : r === 1 ? 1 : (r *= 2) < 1 ? .5 * Math.pow(1024, r - 1) : .5 * (-Math.pow(2, -10 * (r - 1)) + 2);
      },
      circularIn: function (r) {
        return 1 - Math.sqrt(1 - r * r);
      },
      circularOut: function (r) {
        return Math.sqrt(1 - --r * r);
      },
      circularInOut: function (r) {
        return (r *= 2) < 1 ? -.5 * (Math.sqrt(1 - r * r) - 1) : .5 * (Math.sqrt(1 - (r -= 2) * r) + 1);
      },
      elasticIn: function (r) {
        var e,
          t = .1,
          i = .4;
        return r === 0 ? 0 : r === 1 ? 1 : (!t || t < 1 ? (t = 1, e = i / 4) : e = i * Math.asin(1 / t) / (2 * Math.PI), -(t * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - e) * (2 * Math.PI) / i)));
      },
      elasticOut: function (r) {
        var e,
          t = .1,
          i = .4;
        return r === 0 ? 0 : r === 1 ? 1 : (!t || t < 1 ? (t = 1, e = i / 4) : e = i * Math.asin(1 / t) / (2 * Math.PI), t * Math.pow(2, -10 * r) * Math.sin((r - e) * (2 * Math.PI) / i) + 1);
      },
      elasticInOut: function (r) {
        var e,
          t = .1,
          i = .4;
        return r === 0 ? 0 : r === 1 ? 1 : (!t || t < 1 ? (t = 1, e = i / 4) : e = i * Math.asin(1 / t) / (2 * Math.PI), (r *= 2) < 1 ? -.5 * (t * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - e) * (2 * Math.PI) / i)) : t * Math.pow(2, -10 * (r -= 1)) * Math.sin((r - e) * (2 * Math.PI) / i) * .5 + 1);
      },
      backIn: function (r) {
        var e = 1.70158;
        return r * r * ((e + 1) * r - e);
      },
      backOut: function (r) {
        var e = 1.70158;
        return --r * r * ((e + 1) * r + e) + 1;
      },
      backInOut: function (r) {
        var e = 2.5949095;
        return (r *= 2) < 1 ? .5 * (r * r * ((e + 1) * r - e)) : .5 * ((r -= 2) * r * ((e + 1) * r + e) + 2);
      },
      bounceIn: function (r) {
        return 1 - Zu.bounceOut(1 - r);
      },
      bounceOut: function (r) {
        return r < .36363636363636365 ? 7.5625 * r * r : r < .7272727272727273 ? 7.5625 * (r -= .5454545454545454) * r + .75 : r < .9090909090909091 ? 7.5625 * (r -= .8181818181818182) * r + .9375 : 7.5625 * (r -= .9545454545454546) * r + .984375;
      },
      bounceInOut: function (r) {
        return r < .5 ? Zu.bounceIn(r * 2) * .5 : Zu.bounceOut(r * 2 - 1) * .5 + .5;
      }
    },
    qu = Zu;
  var Ku = Math.pow,
    en = Math.sqrt,
    Qu = 1e-8,
    T_ = 1e-4,
    b_ = en(3),
    ju = 1 / 3,
    jr = Si(),
    gr = Si(),
    po = Si();
  function $i(r) {
    return r > -Qu && r < Qu;
  }
  function w_(r) {
    return r > Qu || r < -Qu;
  }
  function ke(r, e, t, i, n) {
    var a = 1 - n;
    return a * a * (a * r + 3 * n * e) + n * n * (n * i + 3 * a * t);
  }
  function _v(r, e, t, i, n) {
    var a = 1 - n;
    return 3 * (((e - r) * a + 2 * (t - e) * n) * a + (i - t) * n * n);
  }
  function Jn(r, e, t, i, n, a) {
    var o = i + 3 * (e - t) - r,
      s = 3 * (t - e * 2 + r),
      l = 3 * (e - r),
      u = r - n,
      f = s * s - 3 * o * l,
      c = s * l - 9 * o * u,
      p = l * l - 3 * s * u,
      h = 0;
    if ($i(f) && $i(c)) {
      if ($i(s)) a[0] = 0;else {
        var v = -l / s;
        v >= 0 && v <= 1 && (a[h++] = v);
      }
    } else {
      var d = c * c - 4 * f * p;
      if ($i(d)) {
        var g = c / f,
          v = -s / o + g,
          m = -g / 2;
        v >= 0 && v <= 1 && (a[h++] = v), m >= 0 && m <= 1 && (a[h++] = m);
      } else if (d > 0) {
        var y = en(d),
          _ = f * s + 1.5 * o * (-c + y),
          x = f * s + 1.5 * o * (-c - y);
        _ < 0 ? _ = -Ku(-_, ju) : _ = Ku(_, ju), x < 0 ? x = -Ku(-x, ju) : x = Ku(x, ju);
        var v = (-s - (_ + x)) / (3 * o);
        v >= 0 && v <= 1 && (a[h++] = v);
      } else {
        var S = (2 * f * s - 3 * o * c) / (2 * en(f * f * f)),
          b = Math.acos(S) / 3,
          w = en(f),
          C = Math.cos(b),
          v = (-s - 2 * w * C) / (3 * o),
          m = (-s + w * (C + b_ * Math.sin(b))) / (3 * o),
          M = (-s + w * (C - b_ * Math.sin(b))) / (3 * o);
        v >= 0 && v <= 1 && (a[h++] = v), m >= 0 && m <= 1 && (a[h++] = m), M >= 0 && M <= 1 && (a[h++] = M);
      }
    }
    return h;
  }
  function Ju(r, e, t, i, n) {
    var a = 6 * t - 12 * e + 6 * r,
      o = 9 * e + 3 * i - 3 * r - 9 * t,
      s = 3 * e - 3 * r,
      l = 0;
    if ($i(o)) {
      if (w_(a)) {
        var u = -s / a;
        u >= 0 && u <= 1 && (n[l++] = u);
      }
    } else {
      var f = a * a - 4 * o * s;
      if ($i(f)) n[0] = -a / (2 * o);else if (f > 0) {
        var c = en(f),
          u = (-a + c) / (2 * o),
          p = (-a - c) / (2 * o);
        u >= 0 && u <= 1 && (n[l++] = u), p >= 0 && p <= 1 && (n[l++] = p);
      }
    }
    return l;
  }
  function ho(r, e, t, i, n, a) {
    var o = (e - r) * n + r,
      s = (t - e) * n + e,
      l = (i - t) * n + t,
      u = (s - o) * n + o,
      f = (l - s) * n + s,
      c = (f - u) * n + u;
    a[0] = r, a[1] = o, a[2] = u, a[3] = c, a[4] = c, a[5] = f, a[6] = l, a[7] = i;
  }
  function C_(r, e, t, i, n, a, o, s, l, u, f) {
    var c,
      p = .005,
      h = 1 / 0,
      v,
      d,
      g,
      m;
    jr[0] = l, jr[1] = u;
    for (var y = 0; y < 1; y += .05) gr[0] = ke(r, t, n, o, y), gr[1] = ke(e, i, a, s, y), g = Qi(jr, gr), g < h && (c = y, h = g);
    h = 1 / 0;
    for (var _ = 0; _ < 32 && !(p < T_); _++) v = c - p, d = c + p, gr[0] = ke(r, t, n, o, v), gr[1] = ke(e, i, a, s, v), g = Qi(gr, jr), v >= 0 && g < h ? (c = v, h = g) : (po[0] = ke(r, t, n, o, d), po[1] = ke(e, i, a, s, d), m = Qi(po, jr), d <= 1 && m < h ? (c = d, h = m) : p *= .5);
    return f && (f[0] = ke(r, t, n, o, c), f[1] = ke(e, i, a, s, c)), en(h);
  }
  function A_(r, e, t, i, n, a, o, s, l) {
    for (var u = r, f = e, c = 0, p = 1 / l, h = 1; h <= l; h++) {
      var v = h * p,
        d = ke(r, t, n, o, v),
        g = ke(e, i, a, s, v),
        m = d - u,
        y = g - f;
      c += Math.sqrt(m * m + y * y), u = d, f = g;
    }
    return c;
  }
  function ut(r, e, t, i) {
    var n = 1 - i;
    return n * (n * r + 2 * i * e) + i * i * t;
  }
  function xv(r, e, t, i) {
    return 2 * ((1 - i) * (e - r) + i * (t - e));
  }
  function M_(r, e, t, i, n) {
    var a = r - 2 * e + t,
      o = 2 * (e - r),
      s = r - i,
      l = 0;
    if ($i(a)) {
      if (w_(o)) {
        var u = -s / o;
        u >= 0 && u <= 1 && (n[l++] = u);
      }
    } else {
      var f = o * o - 4 * a * s;
      if ($i(f)) {
        var u = -o / (2 * a);
        u >= 0 && u <= 1 && (n[l++] = u);
      } else if (f > 0) {
        var c = en(f),
          u = (-o + c) / (2 * a),
          p = (-o - c) / (2 * a);
        u >= 0 && u <= 1 && (n[l++] = u), p >= 0 && p <= 1 && (n[l++] = p);
      }
    }
    return l;
  }
  function $u(r, e, t) {
    var i = r + t - 2 * e;
    return i === 0 ? .5 : (r - e) / i;
  }
  function vo(r, e, t, i, n) {
    var a = (e - r) * i + r,
      o = (t - e) * i + e,
      s = (o - a) * i + a;
    n[0] = r, n[1] = a, n[2] = s, n[3] = s, n[4] = o, n[5] = t;
  }
  function D_(r, e, t, i, n, a, o, s, l) {
    var u,
      f = .005,
      c = 1 / 0;
    jr[0] = o, jr[1] = s;
    for (var p = 0; p < 1; p += .05) {
      gr[0] = ut(r, t, n, p), gr[1] = ut(e, i, a, p);
      var h = Qi(jr, gr);
      h < c && (u = p, c = h);
    }
    c = 1 / 0;
    for (var v = 0; v < 32 && !(f < T_); v++) {
      var d = u - f,
        g = u + f;
      gr[0] = ut(r, t, n, d), gr[1] = ut(e, i, a, d);
      var h = Qi(gr, jr);
      if (d >= 0 && h < c) u = d, c = h;else {
        po[0] = ut(r, t, n, g), po[1] = ut(e, i, a, g);
        var m = Qi(po, jr);
        g <= 1 && m < c ? (u = g, c = m) : f *= .5;
      }
    }
    return l && (l[0] = ut(r, t, n, u), l[1] = ut(e, i, a, u)), en(c);
  }
  function E_(r, e, t, i, n, a, o) {
    for (var s = r, l = e, u = 0, f = 1 / o, c = 1; c <= o; c++) {
      var p = c * f,
        h = ut(r, t, n, p),
        v = ut(e, i, a, p),
        d = h - s,
        g = v - l;
      u += Math.sqrt(d * d + g * g), s = h, l = v;
    }
    return u;
  }
  var DI = /cubic-bezier\(([0-9,\.e ]+)\)/;
  function mo(r) {
    var e = r && DI.exec(r);
    if (e) {
      var t = e[1].split(","),
        i = +vt(t[0]),
        n = +vt(t[1]),
        a = +vt(t[2]),
        o = +vt(t[3]);
      if (isNaN(i + n + a + o)) return;
      var s = [];
      return function (l) {
        return l <= 0 ? 0 : l >= 1 ? 1 : Jn(0, i, a, 1, l, s) && ke(0, n, o, 1, s[0]);
      };
    }
  }
  var EI = function () {
      function r(e) {
        this._inited = !1, this._startTime = 0, this._pausedTime = 0, this._paused = !1, this._life = e.life || 1e3, this._delay = e.delay || 0, this.loop = e.loop || !1, this.onframe = e.onframe || De, this.ondestroy = e.ondestroy || De, this.onrestart = e.onrestart || De, e.easing && this.setEasing(e.easing);
      }
      return r.prototype.step = function (e, t) {
        if (this._inited || (this._startTime = e + this._delay, this._inited = !0), this._paused) {
          this._pausedTime += t;
          return;
        }
        var i = this._life,
          n = e - this._startTime - this._pausedTime,
          a = n / i;
        a < 0 && (a = 0), a = Math.min(a, 1);
        var o = this.easingFunc,
          s = o ? o(a) : a;
        if (this.onframe(s), a === 1) if (this.loop) {
          var l = n % i;
          this._startTime = e - l, this._pausedTime = 0, this.onrestart();
        } else return !0;
        return !1;
      }, r.prototype.pause = function () {
        this._paused = !0;
      }, r.prototype.resume = function () {
        this._paused = !1;
      }, r.prototype.setEasing = function (e) {
        this.easing = e, this.easingFunc = Y(e) ? e : qu[e] || mo(e);
      }, r;
    }(),
    I_ = EI;
  var Zs = {};
  $t(Zs, {
    fastLerp: () => yo,
    fastMapToColor: () => NI,
    lerp: () => rf,
    lift: () => Cv,
    liftColor: () => _o,
    lum: () => $n,
    mapToColor: () => kI,
    modifyAlpha: () => Av,
    modifyHSL: () => Jr,
    parse: () => rt,
    parseCssFloat: () => rn,
    parseCssInt: () => tf,
    random: () => zI,
    stringify: () => Ft,
    toHex: () => RI
  });
  var O_ = function () {
    function r(e) {
      this.value = e;
    }
    return r;
  }();
  var II = function () {
    function r() {
      this._len = 0;
    }
    return r.prototype.insert = function (e) {
      var t = new O_(e);
      return this.insertEntry(t), t;
    }, r.prototype.insertEntry = function (e) {
      this.head ? (this.tail.next = e, e.prev = this.tail, e.next = null, this.tail = e) : this.head = this.tail = e, this._len++;
    }, r.prototype.remove = function (e) {
      var t = e.prev,
        i = e.next;
      t ? t.next = i : this.head = i, i ? i.prev = t : this.tail = t, e.next = e.prev = null, this._len--;
    }, r.prototype.len = function () {
      return this._len;
    }, r.prototype.clear = function () {
      this.head = this.tail = null, this._len = 0;
    }, r;
  }();
  var OI = function () {
      function r(e) {
        this._list = new II(), this._maxSize = 10, this._map = {}, this._maxSize = e;
      }
      return r.prototype.put = function (e, t) {
        var i = this._list,
          n = this._map,
          a = null;
        if (n[e] == null) {
          var o = i.len(),
            s = this._lastRemovedEntry;
          if (o >= this._maxSize && o > 0) {
            var l = i.head;
            i.remove(l), delete n[l.key], a = l.value, this._lastRemovedEntry = l;
          }
          s ? s.value = t : s = new O_(t), s.key = e, i.insertEntry(s), n[e] = s;
        }
        return a;
      }, r.prototype.get = function (e) {
        var t = this._map[e],
          i = this._list;
        if (t != null) return t !== i.tail && (i.remove(t), i.insertEntry(t)), t.value;
      }, r.prototype.clear = function () {
        this._list.clear(), this._map = {};
      }, r.prototype.len = function () {
        return this._list.len();
      }, r;
    }(),
    Qr = OI;
  var L_ = {
    transparent: [0, 0, 0, 0],
    aliceblue: [240, 248, 255, 1],
    antiquewhite: [250, 235, 215, 1],
    aqua: [0, 255, 255, 1],
    aquamarine: [127, 255, 212, 1],
    azure: [240, 255, 255, 1],
    beige: [245, 245, 220, 1],
    bisque: [255, 228, 196, 1],
    black: [0, 0, 0, 1],
    blanchedalmond: [255, 235, 205, 1],
    blue: [0, 0, 255, 1],
    blueviolet: [138, 43, 226, 1],
    brown: [165, 42, 42, 1],
    burlywood: [222, 184, 135, 1],
    cadetblue: [95, 158, 160, 1],
    chartreuse: [127, 255, 0, 1],
    chocolate: [210, 105, 30, 1],
    coral: [255, 127, 80, 1],
    cornflowerblue: [100, 149, 237, 1],
    cornsilk: [255, 248, 220, 1],
    crimson: [220, 20, 60, 1],
    cyan: [0, 255, 255, 1],
    darkblue: [0, 0, 139, 1],
    darkcyan: [0, 139, 139, 1],
    darkgoldenrod: [184, 134, 11, 1],
    darkgray: [169, 169, 169, 1],
    darkgreen: [0, 100, 0, 1],
    darkgrey: [169, 169, 169, 1],
    darkkhaki: [189, 183, 107, 1],
    darkmagenta: [139, 0, 139, 1],
    darkolivegreen: [85, 107, 47, 1],
    darkorange: [255, 140, 0, 1],
    darkorchid: [153, 50, 204, 1],
    darkred: [139, 0, 0, 1],
    darksalmon: [233, 150, 122, 1],
    darkseagreen: [143, 188, 143, 1],
    darkslateblue: [72, 61, 139, 1],
    darkslategray: [47, 79, 79, 1],
    darkslategrey: [47, 79, 79, 1],
    darkturquoise: [0, 206, 209, 1],
    darkviolet: [148, 0, 211, 1],
    deeppink: [255, 20, 147, 1],
    deepskyblue: [0, 191, 255, 1],
    dimgray: [105, 105, 105, 1],
    dimgrey: [105, 105, 105, 1],
    dodgerblue: [30, 144, 255, 1],
    firebrick: [178, 34, 34, 1],
    floralwhite: [255, 250, 240, 1],
    forestgreen: [34, 139, 34, 1],
    fuchsia: [255, 0, 255, 1],
    gainsboro: [220, 220, 220, 1],
    ghostwhite: [248, 248, 255, 1],
    gold: [255, 215, 0, 1],
    goldenrod: [218, 165, 32, 1],
    gray: [128, 128, 128, 1],
    green: [0, 128, 0, 1],
    greenyellow: [173, 255, 47, 1],
    grey: [128, 128, 128, 1],
    honeydew: [240, 255, 240, 1],
    hotpink: [255, 105, 180, 1],
    indianred: [205, 92, 92, 1],
    indigo: [75, 0, 130, 1],
    ivory: [255, 255, 240, 1],
    khaki: [240, 230, 140, 1],
    lavender: [230, 230, 250, 1],
    lavenderblush: [255, 240, 245, 1],
    lawngreen: [124, 252, 0, 1],
    lemonchiffon: [255, 250, 205, 1],
    lightblue: [173, 216, 230, 1],
    lightcoral: [240, 128, 128, 1],
    lightcyan: [224, 255, 255, 1],
    lightgoldenrodyellow: [250, 250, 210, 1],
    lightgray: [211, 211, 211, 1],
    lightgreen: [144, 238, 144, 1],
    lightgrey: [211, 211, 211, 1],
    lightpink: [255, 182, 193, 1],
    lightsalmon: [255, 160, 122, 1],
    lightseagreen: [32, 178, 170, 1],
    lightskyblue: [135, 206, 250, 1],
    lightslategray: [119, 136, 153, 1],
    lightslategrey: [119, 136, 153, 1],
    lightsteelblue: [176, 196, 222, 1],
    lightyellow: [255, 255, 224, 1],
    lime: [0, 255, 0, 1],
    limegreen: [50, 205, 50, 1],
    linen: [250, 240, 230, 1],
    magenta: [255, 0, 255, 1],
    maroon: [128, 0, 0, 1],
    mediumaquamarine: [102, 205, 170, 1],
    mediumblue: [0, 0, 205, 1],
    mediumorchid: [186, 85, 211, 1],
    mediumpurple: [147, 112, 219, 1],
    mediumseagreen: [60, 179, 113, 1],
    mediumslateblue: [123, 104, 238, 1],
    mediumspringgreen: [0, 250, 154, 1],
    mediumturquoise: [72, 209, 204, 1],
    mediumvioletred: [199, 21, 133, 1],
    midnightblue: [25, 25, 112, 1],
    mintcream: [245, 255, 250, 1],
    mistyrose: [255, 228, 225, 1],
    moccasin: [255, 228, 181, 1],
    navajowhite: [255, 222, 173, 1],
    navy: [0, 0, 128, 1],
    oldlace: [253, 245, 230, 1],
    olive: [128, 128, 0, 1],
    olivedrab: [107, 142, 35, 1],
    orange: [255, 165, 0, 1],
    orangered: [255, 69, 0, 1],
    orchid: [218, 112, 214, 1],
    palegoldenrod: [238, 232, 170, 1],
    palegreen: [152, 251, 152, 1],
    paleturquoise: [175, 238, 238, 1],
    palevioletred: [219, 112, 147, 1],
    papayawhip: [255, 239, 213, 1],
    peachpuff: [255, 218, 185, 1],
    peru: [205, 133, 63, 1],
    pink: [255, 192, 203, 1],
    plum: [221, 160, 221, 1],
    powderblue: [176, 224, 230, 1],
    purple: [128, 0, 128, 1],
    red: [255, 0, 0, 1],
    rosybrown: [188, 143, 143, 1],
    royalblue: [65, 105, 225, 1],
    saddlebrown: [139, 69, 19, 1],
    salmon: [250, 128, 114, 1],
    sandybrown: [244, 164, 96, 1],
    seagreen: [46, 139, 87, 1],
    seashell: [255, 245, 238, 1],
    sienna: [160, 82, 45, 1],
    silver: [192, 192, 192, 1],
    skyblue: [135, 206, 235, 1],
    slateblue: [106, 90, 205, 1],
    slategray: [112, 128, 144, 1],
    slategrey: [112, 128, 144, 1],
    snow: [255, 250, 250, 1],
    springgreen: [0, 255, 127, 1],
    steelblue: [70, 130, 180, 1],
    tan: [210, 180, 140, 1],
    teal: [0, 128, 128, 1],
    thistle: [216, 191, 216, 1],
    tomato: [255, 99, 71, 1],
    turquoise: [64, 224, 208, 1],
    violet: [238, 130, 238, 1],
    wheat: [245, 222, 179, 1],
    white: [255, 255, 255, 1],
    whitesmoke: [245, 245, 245, 1],
    yellow: [255, 255, 0, 1],
    yellowgreen: [154, 205, 50, 1]
  };
  function kr(r) {
    return r = Math.round(r), r < 0 ? 0 : r > 255 ? 255 : r;
  }
  function LI(r) {
    return r = Math.round(r), r < 0 ? 0 : r > 360 ? 360 : r;
  }
  function Xs(r) {
    return r < 0 ? 0 : r > 1 ? 1 : r;
  }
  function tf(r) {
    var e = r;
    return e.length && e.charAt(e.length - 1) === "%" ? kr(parseFloat(e) / 100 * 255) : kr(parseInt(e, 10));
  }
  function rn(r) {
    var e = r;
    return e.length && e.charAt(e.length - 1) === "%" ? Xs(parseFloat(e) / 100) : Xs(parseFloat(e));
  }
  function bv(r, e, t) {
    return t < 0 ? t += 1 : t > 1 && (t -= 1), t * 6 < 1 ? r + (e - r) * t * 6 : t * 2 < 1 ? e : t * 3 < 2 ? r + (e - r) * (2 / 3 - t) * 6 : r;
  }
  function tn(r, e, t) {
    return r + (e - r) * t;
  }
  function yr(r, e, t, i, n) {
    return r[0] = e, r[1] = t, r[2] = i, r[3] = n, r;
  }
  function Tv(r, e) {
    return r[0] = e[0], r[1] = e[1], r[2] = e[2], r[3] = e[3], r;
  }
  var R_ = new Qr(20),
    ef = null;
  function go(r, e) {
    ef && Tv(ef, e), ef = R_.put(r, ef || e.slice());
  }
  function rt(r, e) {
    if (r) {
      e = e || [];
      var t = R_.get(r);
      if (t) return Tv(e, t);
      r = r + "";
      var i = r.replace(/ /g, "").toLowerCase();
      if (i in L_) return Tv(e, L_[i]), go(r, e), e;
      var n = i.length;
      if (i.charAt(0) === "#") {
        if (n === 4 || n === 5) {
          var a = parseInt(i.slice(1, 4), 16);
          if (!(a >= 0 && a <= 4095)) {
            yr(e, 0, 0, 0, 1);
            return;
          }
          return yr(e, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, n === 5 ? parseInt(i.slice(4), 16) / 15 : 1), go(r, e), e;
        } else if (n === 7 || n === 9) {
          var a = parseInt(i.slice(1, 7), 16);
          if (!(a >= 0 && a <= 16777215)) {
            yr(e, 0, 0, 0, 1);
            return;
          }
          return yr(e, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, n === 9 ? parseInt(i.slice(7), 16) / 255 : 1), go(r, e), e;
        }
        return;
      }
      var o = i.indexOf("("),
        s = i.indexOf(")");
      if (o !== -1 && s + 1 === n) {
        var l = i.substr(0, o),
          u = i.substr(o + 1, s - (o + 1)).split(","),
          f = 1;
        switch (l) {
          case "rgba":
            if (u.length !== 4) return u.length === 3 ? yr(e, +u[0], +u[1], +u[2], 1) : yr(e, 0, 0, 0, 1);
            f = rn(u.pop());
          case "rgb":
            if (u.length >= 3) return yr(e, tf(u[0]), tf(u[1]), tf(u[2]), u.length === 3 ? f : rn(u[3])), go(r, e), e;
            yr(e, 0, 0, 0, 1);
            return;
          case "hsla":
            if (u.length !== 4) {
              yr(e, 0, 0, 0, 1);
              return;
            }
            return u[3] = rn(u[3]), wv(u, e), go(r, e), e;
          case "hsl":
            if (u.length !== 3) {
              yr(e, 0, 0, 0, 1);
              return;
            }
            return wv(u, e), go(r, e), e;
          default:
            return;
        }
      }
      yr(e, 0, 0, 0, 1);
    }
  }
  function wv(r, e) {
    var t = (parseFloat(r[0]) % 360 + 360) % 360 / 360,
      i = rn(r[1]),
      n = rn(r[2]),
      a = n <= .5 ? n * (i + 1) : n + i - n * i,
      o = n * 2 - a;
    return e = e || [], yr(e, kr(bv(o, a, t + 1 / 3) * 255), kr(bv(o, a, t) * 255), kr(bv(o, a, t - 1 / 3) * 255), 1), r.length === 4 && (e[3] = r[3]), e;
  }
  function PI(r) {
    if (r) {
      var e = r[0] / 255,
        t = r[1] / 255,
        i = r[2] / 255,
        n = Math.min(e, t, i),
        a = Math.max(e, t, i),
        o = a - n,
        s = (a + n) / 2,
        l,
        u;
      if (o === 0) l = 0, u = 0;else {
        s < .5 ? u = o / (a + n) : u = o / (2 - a - n);
        var f = ((a - e) / 6 + o / 2) / o,
          c = ((a - t) / 6 + o / 2) / o,
          p = ((a - i) / 6 + o / 2) / o;
        e === a ? l = p - c : t === a ? l = 1 / 3 + f - p : i === a && (l = 2 / 3 + c - f), l < 0 && (l += 1), l > 1 && (l -= 1);
      }
      var h = [l * 360, u, s];
      return r[3] != null && h.push(r[3]), h;
    }
  }
  function Cv(r, e) {
    var t = rt(r);
    if (t) {
      for (var i = 0; i < 3; i++) e < 0 ? t[i] = t[i] * (1 - e) | 0 : t[i] = (255 - t[i]) * e + t[i] | 0, t[i] > 255 ? t[i] = 255 : t[i] < 0 && (t[i] = 0);
      return Ft(t, t.length === 4 ? "rgba" : "rgb");
    }
  }
  function RI(r) {
    var e = rt(r);
    if (e) return ((1 << 24) + (e[0] << 16) + (e[1] << 8) + +e[2]).toString(16).slice(1);
  }
  function yo(r, e, t) {
    if (!(!(e && e.length) || !(r >= 0 && r <= 1))) {
      t = t || [];
      var i = r * (e.length - 1),
        n = Math.floor(i),
        a = Math.ceil(i),
        o = e[n],
        s = e[a],
        l = i - n;
      return t[0] = kr(tn(o[0], s[0], l)), t[1] = kr(tn(o[1], s[1], l)), t[2] = kr(tn(o[2], s[2], l)), t[3] = Xs(tn(o[3], s[3], l)), t;
    }
  }
  var NI = yo;
  function rf(r, e, t) {
    if (!(!(e && e.length) || !(r >= 0 && r <= 1))) {
      var i = r * (e.length - 1),
        n = Math.floor(i),
        a = Math.ceil(i),
        o = rt(e[n]),
        s = rt(e[a]),
        l = i - n,
        u = Ft([kr(tn(o[0], s[0], l)), kr(tn(o[1], s[1], l)), kr(tn(o[2], s[2], l)), Xs(tn(o[3], s[3], l))], "rgba");
      return t ? {
        color: u,
        leftIndex: n,
        rightIndex: a,
        value: i
      } : u;
    }
  }
  var kI = rf;
  function Jr(r, e, t, i) {
    var n = rt(r);
    if (r) return n = PI(n), e != null && (n[0] = LI(Y(e) ? e(n[0]) : e)), t != null && (n[1] = rn(Y(t) ? t(n[1]) : t)), i != null && (n[2] = rn(Y(i) ? i(n[2]) : i)), Ft(wv(n), "rgba");
  }
  function Av(r, e) {
    var t = rt(r);
    if (t && e != null) return t[3] = Xs(e), Ft(t, "rgba");
  }
  function Ft(r, e) {
    if (!(!r || !r.length)) {
      var t = r[0] + "," + r[1] + "," + r[2];
      return (e === "rgba" || e === "hsva" || e === "hsla") && (t += "," + r[3]), e + "(" + t + ")";
    }
  }
  function $n(r, e) {
    var t = rt(r);
    return t ? (.299 * t[0] + .587 * t[1] + .114 * t[2]) * t[3] / 255 + (1 - t[3]) * e : 0;
  }
  function zI() {
    return Ft([Math.round(Math.random() * 255), Math.round(Math.random() * 255), Math.round(Math.random() * 255)], "rgb");
  }
  var P_ = new Qr(100);
  function _o(r) {
    if (U(r)) {
      var e = P_.get(r);
      return e || (e = Cv(r, -.1), P_.put(r, e)), e;
    } else if (Bn(r)) {
      var t = R({}, r);
      return t.colorStops = k(r.colorStops, function (i) {
        return {
          offset: i.offset,
          color: Cv(i.color, -.1)
        };
      }), t;
    }
    return r;
  }
