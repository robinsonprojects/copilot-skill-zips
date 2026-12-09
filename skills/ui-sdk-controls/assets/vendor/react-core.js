
  var $A = Object.create;
  var lf = Object.defineProperty;
  var tx = Object.getOwnPropertyDescriptor;
  var ex = Object.getOwnPropertyNames;
  var nx = Object.getPrototypeOf,
    ix = Object.prototype.hasOwnProperty;
  var Dt = (t, e, n) => () => {
    if (n) throw n[0];
    try {
      return t && (e = t(t = 0)), e;
    } catch (i) {
      throw n = [i], i;
    }
  };
  var mn = (t, e) => () => {
      try {
        return e || t((e = {
          exports: {}
        }).exports, e), e.exports;
      } catch (n) {
        throw e = 0, n;
      }
    },
    Tg = (t, e) => {
      for (var n in e) lf(t, n, {
        get: e[n],
        enumerable: !0
      });
    },
    lx = (t, e, n, i) => {
      if (e && typeof e == "object" || typeof e == "function") for (let l of ex(e)) !ix.call(t, l) && l !== n && lf(t, l, {
        get: () => e[l],
        enumerable: !(i = tx(e, l)) || i.enumerable
      });
      return t;
    };
  var Lt = (t, e, n) => (n = t != null ? $A(nx(t)) : {}, lx(e || !t || !t.__esModule ? lf(n, "default", {
    value: t,
    enumerable: !0
  }) : n, t));
  var _g = mn(Nt => {
    "use strict";

    /**
    * @license React
    * scheduler.production.js
    *
    * Copyright (c) Meta Platforms, Inc. and affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    function uf(t, e) {
      var n = t.length;
      t.push(e);
      t: for (; 0 < n;) {
        var i = n - 1 >>> 1,
          l = t[i];
        if (0 < ka(l, e)) t[i] = e, t[n] = l, n = i;else break t;
      }
    }
    function pn(t) {
      return t.length === 0 ? null : t[0];
    }
    function Va(t) {
      if (t.length === 0) return null;
      var e = t[0],
        n = t.pop();
      if (n !== e) {
        t[0] = n;
        t: for (var i = 0, l = t.length, r = l >>> 1; i < r;) {
          var o = 2 * (i + 1) - 1,
            a = t[o],
            u = o + 1,
            c = t[u];
          if (0 > ka(a, n)) u < l && 0 > ka(c, a) ? (t[i] = c, t[u] = n, i = u) : (t[i] = a, t[o] = n, i = o);else if (u < l && 0 > ka(c, n)) t[i] = c, t[u] = n, i = u;else break t;
        }
      }
      return e;
    }
    function ka(t, e) {
      var n = t.sortIndex - e.sortIndex;
      return n !== 0 ? n : t.id - e.id;
    }
    Nt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Og = performance, Nt.unstable_now = function () {
      return Og.now();
    }) : (rf = Date, Ag = rf.now(), Nt.unstable_now = function () {
      return rf.now() - Ag;
    });
    var Og,
      rf,
      Ag,
      Un = [],
      ri = [],
      rx = 1,
      Xe = null,
      ae = 3,
      cf = !1,
      uo = !1,
      co = !1,
      sf = !1,
      Cg = typeof setTimeout == "function" ? setTimeout : null,
      Dg = typeof clearTimeout == "function" ? clearTimeout : null,
      xg = typeof setImmediate < "u" ? setImmediate : null;
    function Ba(t) {
      for (var e = pn(ri); e !== null;) {
        if (e.callback === null) Va(ri);else if (e.startTime <= t) Va(ri), e.sortIndex = e.expirationTime, uf(Un, e);else break;
        e = pn(ri);
      }
    }
    function ff(t) {
      if (co = !1, Ba(t), !uo) if (pn(Un) !== null) uo = !0, Xl || (Xl = !0, jl());else {
        var e = pn(ri);
        e !== null && df(ff, e.startTime - t);
      }
    }
    var Xl = !1,
      so = -1,
      zg = 5,
      Ng = -1;
    function Rg() {
      return sf ? !0 : !(Nt.unstable_now() - Ng < zg);
    }
    function of() {
      if (sf = !1, Xl) {
        var t = Nt.unstable_now();
        Ng = t;
        var e = !0;
        try {
          t: {
            uo = !1, co && (co = !1, Dg(so), so = -1), cf = !0;
            var n = ae;
            try {
              e: {
                for (Ba(t), Xe = pn(Un); Xe !== null && !(Xe.expirationTime > t && Rg());) {
                  var i = Xe.callback;
                  if (typeof i == "function") {
                    Xe.callback = null, ae = Xe.priorityLevel;
                    var l = i(Xe.expirationTime <= t);
                    if (t = Nt.unstable_now(), typeof l == "function") {
                      Xe.callback = l, Ba(t), e = !0;
                      break e;
                    }
                    Xe === pn(Un) && Va(Un), Ba(t);
                  } else Va(Un);
                  Xe = pn(Un);
                }
                if (Xe !== null) e = !0;else {
                  var r = pn(ri);
                  r !== null && df(ff, r.startTime - t), e = !1;
                }
              }
              break t;
            } finally {
              Xe = null, ae = n, cf = !1;
            }
            e = void 0;
          }
        } finally {
          e ? jl() : Xl = !1;
        }
      }
    }
    var jl;
    typeof xg == "function" ? jl = function () {
      xg(of);
    } : typeof MessageChannel < "u" ? (af = new MessageChannel(), Mg = af.port2, af.port1.onmessage = of, jl = function () {
      Mg.postMessage(null);
    }) : jl = function () {
      Cg(of, 0);
    };
    var af, Mg;
    function df(t, e) {
      so = Cg(function () {
        t(Nt.unstable_now());
      }, e);
    }
    Nt.unstable_IdlePriority = 5;
    Nt.unstable_ImmediatePriority = 1;
    Nt.unstable_LowPriority = 4;
    Nt.unstable_NormalPriority = 3;
    Nt.unstable_Profiling = null;
    Nt.unstable_UserBlockingPriority = 2;
    Nt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    Nt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : zg = 0 < t ? Math.floor(1e3 / t) : 5;
    };
    Nt.unstable_getCurrentPriorityLevel = function () {
      return ae;
    };
    Nt.unstable_next = function (t) {
      switch (ae) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = ae;
      }
      var n = ae;
      ae = e;
      try {
        return t();
      } finally {
        ae = n;
      }
    };
    Nt.unstable_requestPaint = function () {
      sf = !0;
    };
    Nt.unstable_runWithPriority = function (t, e) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var n = ae;
      ae = t;
      try {
        return e();
      } finally {
        ae = n;
      }
    };
    Nt.unstable_scheduleCallback = function (t, e, n) {
      var i = Nt.unstable_now();
      switch (typeof n == "object" && n !== null ? (n = n.delay, n = typeof n == "number" && 0 < n ? i + n : i) : n = i, t) {
        case 1:
          var l = -1;
          break;
        case 2:
          l = 250;
          break;
        case 5:
          l = 1073741823;
          break;
        case 4:
          l = 1e4;
          break;
        default:
          l = 5e3;
      }
      return l = n + l, t = {
        id: rx++,
        callback: e,
        priorityLevel: t,
        startTime: n,
        expirationTime: l,
        sortIndex: -1
      }, n > i ? (t.sortIndex = n, uf(ri, t), pn(Un) === null && t === pn(ri) && (co ? (Dg(so), so = -1) : co = !0, df(ff, n - i))) : (t.sortIndex = l, uf(Un, t), uo || cf || (uo = !0, Xl || (Xl = !0, jl()))), t;
    };
    Nt.unstable_shouldYield = Rg;
    Nt.unstable_wrapCallback = function (t) {
      var e = ae;
      return function () {
        var n = ae;
        ae = e;
        try {
          return t.apply(this, arguments);
        } finally {
          ae = n;
        }
      };
    };
  });
  var Hg = mn((mN, Lg) => {
    "use strict";

    Lg.exports = _g();
  });
  var Fg = mn(tt => {
    "use strict";

    /**
    * @license React
    * react.production.js
    *
    * Copyright (c) Meta Platforms, Inc. and affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var hf = Symbol.for("react.transitional.element"),
      ox = Symbol.for("react.portal"),
      ax = Symbol.for("react.fragment"),
      ux = Symbol.for("react.strict_mode"),
      cx = Symbol.for("react.profiler"),
      sx = Symbol.for("react.consumer"),
      fx = Symbol.for("react.context"),
      dx = Symbol.for("react.forward_ref"),
      mx = Symbol.for("react.suspense"),
      px = Symbol.for("react.memo"),
      Vg = Symbol.for("react.lazy"),
      hx = Symbol.for("react.activity"),
      gx = Symbol.for("react.view_transition"),
      Ug = Symbol.iterator;
    function vx(t) {
      return t === null || typeof t != "object" ? null : (t = Ug && t[Ug] || t["@@iterator"], typeof t == "function" ? t : null);
    }
    var Yg = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {}
      },
      jg = Object.assign,
      Xg = {};
    function Kl(t, e, n) {
      this.props = t, this.context = e, this.refs = Xg, this.updater = n || Yg;
    }
    Kl.prototype.isReactComponent = {};
    Kl.prototype.setState = function (t, e) {
      if (typeof t != "object" && typeof t != "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, t, e, "setState");
    };
    Kl.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function Gg() {}
    Gg.prototype = Kl.prototype;
    function gf(t, e, n) {
      this.props = t, this.context = e, this.refs = Xg, this.updater = n || Yg;
    }
    var vf = gf.prototype = new Gg();
    vf.constructor = gf;
    jg(vf, Kl.prototype);
    vf.isPureReactComponent = !0;
    var qg = Array.isArray;
    function pf() {}
    var At = {
        H: null,
        A: null,
        T: null,
        S: null
      },
      Kg = Object.prototype.hasOwnProperty;
    function yf(t, e, n) {
      var i = n.ref;
      return {
        $$typeof: hf,
        type: t,
        key: e,
        ref: i !== void 0 ? i : null,
        props: n
      };
    }
    function yx(t, e) {
      return yf(t.type, e, t.props);
    }
    function bf(t) {
      return typeof t == "object" && t !== null && t.$$typeof === hf;
    }
    function bx(t) {
      var e = {
        "=": "=0",
        ":": "=2"
      };
      return "$" + t.replace(/[=:]/g, function (n) {
        return e[n];
      });
    }
    var kg = /\/+/g;
    function mf(t, e) {
      return typeof t == "object" && t !== null && t.key != null ? bx("" + t.key) : e.toString(36);
    }
    function Sx(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (typeof t.status == "string" ? t.then(pf, pf) : (t.status = "pending", t.then(function (e) {
            t.status === "pending" && (t.status = "fulfilled", t.value = e);
          }, function (e) {
            t.status === "pending" && (t.status = "rejected", t.reason = e);
          })), t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Gl(t, e, n, i, l) {
      var r = typeof t;
      (r === "undefined" || r === "boolean") && (t = null);
      var o = !1;
      if (t === null) o = !0;else switch (r) {
        case "bigint":
        case "string":
        case "number":
          o = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case hf:
            case ox:
              o = !0;
              break;
            case Vg:
              return o = t._init, Gl(o(t._payload), e, n, i, l);
          }
      }
      if (o) return l = l(t), o = i === "" ? "." + mf(t, 0) : i, qg(l) ? (n = "", o != null && (n = o.replace(kg, "$&/") + "/"), Gl(l, e, n, "", function (c) {
        return c;
      })) : l != null && (bf(l) && (l = yx(l, n + (l.key == null || t && t.key === l.key ? "" : ("" + l.key).replace(kg, "$&/") + "/") + o)), e.push(l)), 1;
      o = 0;
      var a = i === "" ? "." : i + ":";
      if (qg(t)) for (var u = 0; u < t.length; u++) i = t[u], r = a + mf(i, u), o += Gl(i, e, n, r, l);else if (u = vx(t), typeof u == "function") for (t = u.call(t), u = 0; !(i = t.next()).done;) i = i.value, r = a + mf(i, u++), o += Gl(i, e, n, r, l);else if (r === "object") {
        if (typeof t.then == "function") return Gl(Sx(t), e, n, i, l);
        throw e = String(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead.");
      }
      return o;
    }
    function Ya(t, e, n) {
      if (t == null) return t;
      var i = [],
        l = 0;
      return Gl(t, i, "", "", function (r) {
        return e.call(n, r, l++);
      }), i;
    }
    function wx(t) {
      if (t._status === -1) {
        var e = t._result,
          n = e();
        n.then(function (i) {
          (t._status === 0 || t._status === -1) && (t._status = 1, t._result = i, n.status === void 0 && (n.status = "fulfilled", n.value = i));
        }, function (i) {
          (t._status === 0 || t._status === -1) && (t._status = 2, t._result = i, n.status === void 0 && (n.status = "rejected", n.reason = i));
        }), t._status === -1 && (t._status = 0, t._result = n);
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var Bg = typeof reportError == "function" ? reportError : function (t) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var e = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
          error: t
        });
        if (!window.dispatchEvent(e)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", t);
        return;
      }
      console.error(t);
    };
    function Qg(t) {
      var e = At.T,
        n = {};
      n.types = e !== null ? e.types : null, At.T = n;
      try {
        var i = t(),
          l = At.S;
        l !== null && l(n, i), typeof i == "object" && i !== null && typeof i.then == "function" && i.then(pf, Bg);
      } catch (r) {
        Bg(r);
      } finally {
        e !== null && n.types !== null && (e.types = n.types), At.T = e;
      }
    }
    function Zg(t) {
      var e = At.T;
      if (e !== null) {
        var n = e.types;
        n === null ? e.types = [t] : n.indexOf(t) === -1 && n.push(t);
      } else Qg(Zg.bind(null, t));
    }
    var Ex = {
      map: Ya,
      forEach: function (t, e, n) {
        Ya(t, function () {
          e.apply(this, arguments);
        }, n);
      },
      count: function (t) {
        var e = 0;
        return Ya(t, function () {
          e++;
        }), e;
      },
      toArray: function (t) {
        return Ya(t, function (e) {
          return e;
        }) || [];
      },
      only: function (t) {
        if (!bf(t)) throw Error("React.Children.only expected to receive a single React element child.");
        return t;
      }
    };
    tt.Activity = hx;
    tt.Children = Ex;
    tt.Component = Kl;
    tt.Fragment = ax;
    tt.Profiler = cx;
    tt.PureComponent = gf;
    tt.StrictMode = ux;
    tt.Suspense = mx;
    tt.ViewTransition = gx;
    tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = At;
    tt.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return At.H.useMemoCache(t);
      }
    };
    tt.addTransitionType = Zg;
    tt.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    tt.cacheSignal = function () {
      return null;
    };
    tt.cloneElement = function (t, e, n) {
      if (t == null) throw Error("The argument must be a React element, but you passed " + t + ".");
      var i = jg({}, t.props),
        l = t.key;
      if (e != null) for (r in e.key !== void 0 && (l = "" + e.key), e) !Kg.call(e, r) || r === "key" || r === "__self" || r === "__source" || r === "ref" && e.ref === void 0 || (i[r] = e[r]);
      var r = arguments.length - 2;
      if (r === 1) i.children = n;else if (1 < r) {
        for (var o = Array(r), a = 0; a < r; a++) o[a] = arguments[a + 2];
        i.children = o;
      }
      return yf(t.type, l, i);
    };
    tt.createContext = function (t) {
      return t = {
        $$typeof: fx,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, t.Provider = t, t.Consumer = {
        $$typeof: sx,
        _context: t
      }, t;
    };
    tt.createElement = function (t, e, n) {
      var i,
        l = {},
        r = null;
      if (e != null) for (i in e.key !== void 0 && (r = "" + e.key), e) Kg.call(e, i) && i !== "key" && i !== "__self" && i !== "__source" && (l[i] = e[i]);
      var o = arguments.length - 2;
      if (o === 1) l.children = n;else if (1 < o) {
        for (var a = Array(o), u = 0; u < o; u++) a[u] = arguments[u + 2];
        l.children = a;
      }
      if (t && t.defaultProps) for (i in o = t.defaultProps, o) l[i] === void 0 && (l[i] = o[i]);
      return yf(t, r, l);
    };
    tt.createRef = function () {
      return {
        current: null
      };
    };
    tt.forwardRef = function (t) {
      return {
        $$typeof: dx,
        render: t
      };
    };
    tt.isValidElement = bf;
    tt.lazy = function (t) {
      return {
        $$typeof: Vg,
        _payload: {
          _status: -1,
          _result: t
        },
        _init: wx
      };
    };
    tt.memo = function (t, e) {
      return {
        $$typeof: px,
        type: t,
        compare: e === void 0 ? null : e
      };
    };
    tt.startTransition = Qg;
    tt.unstable_useCacheRefresh = function () {
      return At.H.useCacheRefresh();
    };
    tt.use = function (t) {
      return At.H.use(t);
    };
    tt.useActionState = function (t, e, n) {
      return At.H.useActionState(t, e, n);
    };
    tt.useCallback = function (t, e) {
      return At.H.useCallback(t, e);
    };
    tt.useContext = function (t) {
      return At.H.useContext(t);
    };
    tt.useDebugValue = function () {};
    tt.useDeferredValue = function (t, e) {
      return At.H.useDeferredValue(t, e);
    };
    tt.useEffect = function (t, e) {
      return At.H.useEffect(t, e);
    };
    tt.useEffectEvent = function (t) {
      return At.H.useEffectEvent(t);
    };
    tt.useId = function () {
      return At.H.useId();
    };
    tt.useImperativeHandle = function (t, e, n) {
      return At.H.useImperativeHandle(t, e, n);
    };
    tt.useInsertionEffect = function (t, e) {
      return At.H.useInsertionEffect(t, e);
    };
    tt.useLayoutEffect = function (t, e) {
      return At.H.useLayoutEffect(t, e);
    };
    tt.useMemo = function (t, e) {
      return At.H.useMemo(t, e);
    };
    tt.useOptimistic = function (t, e) {
      return At.H.useOptimistic(t, e);
    };
    tt.useReducer = function (t, e, n) {
      return At.H.useReducer(t, e, n);
    };
    tt.useRef = function (t) {
      return At.H.useRef(t);
    };
    tt.useState = function (t) {
      return At.H.useState(t);
    };
    tt.useSyncExternalStore = function (t, e, n) {
      return At.H.useSyncExternalStore(t, e, n);
    };
    tt.useTransition = function () {
      return At.H.useTransition();
    };
    tt.version = "19.3.1";
  });
  var Ce = mn((hN, Jg) => {
    "use strict";

    Jg.exports = Fg();
  });
  var Wg = mn(ue => {
    "use strict";

    /**
    * @license React
    * react-dom.production.js
    *
    * Copyright (c) Meta Platforms, Inc. and affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var Tx = Ce();
    function Ig(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++) e += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function oi() {}
    var de = {
        d: {
          f: oi,
          r: function () {
            throw Error(Ig(522));
          },
          D: oi,
          C: oi,
          L: oi,
          m: oi,
          X: oi,
          S: oi,
          M: oi
        },
        p: 0,
        findDOMNode: null
      },
      Ox = Symbol.for("react.portal"),
      Ax = Symbol.for("react.recoverable"),
      Pg = Symbol.for("react.optimistic_key");
    function xx(t, e, n) {
      var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: Ox,
        key: i == null ? null : i === Pg ? Pg : "" + i,
        children: t,
        containerInfo: e,
        implementation: n
      };
    }
    var fo = Tx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function ja(t, e) {
      if (t === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : "";
    }
    ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = de;
    ue.browser = function (t) {
      return {
        $$typeof: Ax,
        _reason: t
      };
    };
    ue.createPortal = function (t, e) {
      var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(Ig(299));
      return xx(t, e, null, n);
    };
    ue.flushSync = function (t) {
      var e = fo.T,
        n = de.p;
      try {
        if (fo.T = null, de.p = 2, t) return t();
      } finally {
        fo.T = e, de.p = n, de.d.f();
      }
    };
    ue.preconnect = function (t, e) {
      typeof t == "string" && (e ? (e = e.crossOrigin, e = typeof e == "string" ? e === "use-credentials" ? e : "" : void 0) : e = null, de.d.C(t, e));
    };
    ue.prefetchDNS = function (t) {
      typeof t == "string" && de.d.D(t);
    };
    ue.preinit = function (t, e) {
      if (typeof t == "string" && e && typeof e.as == "string") {
        var n = e.as,
          i = ja(n, e.crossOrigin),
          l = typeof e.integrity == "string" ? e.integrity : void 0,
          r = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        n === "style" ? de.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
          crossOrigin: i,
          integrity: l,
          fetchPriority: r
        }) : n === "script" && de.d.X(t, {
          crossOrigin: i,
          integrity: l,
          fetchPriority: r,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0
        });
      }
    };
    ue.preinitModule = function (t, e) {
      if (typeof t == "string") if (typeof e == "object" && e !== null) {
        if (e.as == null || e.as === "script") {
          var n = ja(e.as, e.crossOrigin);
          de.d.M(t, {
            crossOrigin: n,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0
          });
        }
      } else e == null && de.d.M(t);
    };
    ue.preload = function (t, e) {
      if (typeof t == "string" && typeof e == "object" && e !== null && typeof e.as == "string") {
        var n = e.as,
          i = ja(n, e.crossOrigin);
        de.d.L(t, n, {
          crossOrigin: i,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy: typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet: typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0
        });
      }
    };
    ue.preloadModule = function (t, e) {
      if (typeof t == "string") if (e) {
        var n = ja(e.as, e.crossOrigin);
        de.d.m(t, {
          as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
          crossOrigin: n,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0
        });
      } else de.d.m(t);
    };
    ue.requestFormReset = function (t) {
      de.d.r(t);
    };
    ue.unstable_batchedUpdates = function (t, e) {
      return t(e);
    };
    ue.useFormState = function (t, e, n) {
      return fo.H.useFormState(t, e, n);
    };
    ue.useFormStatus = function () {
      return fo.H.useHostTransitionStatus();
    };
    ue.version = "19.3.1";
  });
  var Sf = mn((vN, tv) => {
    "use strict";

    function $g() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($g);
      } catch (t) {
        console.error(t);
      }
    }
    $g(), tv.exports = Wg();
  });
