function HS(t) {
    for (let e of t.released) {
      let n = "".concat(e.slot, ":").concat(e.key, "");
      !e.leases && t.parts.get(n) === e && t.parts.delete(n);
    }
    t.released = [];
  }
  function ji(t, e = t.props, n = t.store.get()) {
    let i = Ye(t),
      l = zn(t, e),
      r = i.attrs?.(n, l),
      o = i.role,
      a = typeof o == "function" ? o(n, l) : o;
    et && (t.slot, Yi(t).label, t.id, i.live?.read(n, l), void 0);
    let {
        name: u
      } = Yi(t),
      c = {
        "data-slot": t.slot === "root" ? u : "".concat(u, "-").concat(t.slot, ""),
        ...(o === void 0 ? void 0 : {
          role: a
        }),
        ...r
      };
    return o !== void 0 && (c.role = a), YS(t, c);
  }
  var qc = new Set(["aria-label", "aria-labelledby", "aria-description", "title", "autocomplete", "autocapitalize", "autocorrect", "spellcheck", "inputmode", "enterkeyhint"]);
  function Cp(t, e) {
    let n;
    for (let i in t) t[i] !== void 0 && qc.has(i) && e(i) && ((n ??= {
      ...t
    })[i] = void 0);
    return n ?? t;
  }
  var Cl = t => typeof t == "string" && t.split(/\s+/).every(e => e.startsWith("ui-sdk-"));
  function kc(t, e = t.props, n = t.store.get()) {
    return Ye(t).state?.(n, zn(t, e)) ?? {};
  }
  function Gr(t, e = t.props, n = t.store.get()) {
    return Ye(t).present?.(n, zn(t, e)) ?? !0;
  }
  var US = t => t.leases > 0;
  function qS(t, e = t.props) {
    return YS(t, Ye(t).live?.read(t.store.get(), zn(t, e)) ?? {});
  }
  var Dp = t => Ye(t).direct?.names,
    zp = (t, e = t.props) => Ye(t).selects?.selection(t, e) ?? "";
  var P2 = {};
  function Kr(t, e, n = t.props) {
    let i = Ye(t).selects,
      l = [_S(t), i ? i.subscribe(t, e, n) : Rc(t.store, P2, e)];
    return () => l.forEach(r => r());
  }
  function Bc(t) {
    let {
        on: e,
        press: n
      } = Ye(t),
      i = {};
    for (let l in e) {
      let r = e[l];
      i[l] = o => {
        o.defaultPrevented || nD(o) || (Yi(t).sleeping?.wake(), r(o, NS(t)));
      };
    }
    return typeof n == "function" && !i.click && (i.click = l => {
      l.defaultPrevented || (Yi(t).sleeping?.wake(), n(NS(t), l));
    }), i;
  }
  function Np(t, e) {
    t.props !== e && (t.props = e, Rp(t));
  }
  function Rp(t) {
    t.propsListeners?.forEach(e => e());
  }
  function Qr(t, e) {
    let n = t.propsListeners ??= new Set();
    return n.add(e), () => {
      n.delete(e);
    };
  }
  var RS = new WeakMap();
  function I2(t) {
    let e = Ye(t),
      n = RS.get(e);
    return n === void 0 && (n = !!e.attrs && "hidden" in e.attrs(t.store.get(), zn(t, t.props)), RS.set(e, n)), n;
  }
  function kS(t, e, n = {
    by: "core"
  }) {
    let i = t,
      {
        parts: l
      } = i.owner,
      r = "".concat(t.slot, ":").concat(t.key, "");
    if (!t.el && (l.get(r) ?? i) === i && (l.delete(r), l.set(r, i)), et) {
      BS(t, t.el, e);
      let {
        focus: s
      } = Ye(t);
      typeof s == "function" && s(t.store.get(), zn(t, t.props)), t.slot, Yi(t).label, t.id;
    }
    let o = {};
    t.el = e, i.binding = o;
    let a = [_S(i)];
    I2(t) && zc(e.ownerDocument);
    for (let [s, d] of Object.entries(Bc(t))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(s)) && a.push(W(e, s, d));
    let u = Ye(t);
    u.live && a.push(u.live.attach(t, e)), n.by === "framework" && u.direct && a.push(u.direct.attach(t, e));
    let c = u.asleep?.(e, t);
    c && a.push(c);
    let f = () => {
        let s = u.bind?.(e, t);
        s && a.push(s);
      },
      {
        sleeping: p
      } = i.owner;
    return p && u.bind ? (p.binds.add(f), a.push(() => p.binds.delete(f))) : f(), u.attrs && typeof MutationObserver < "u" && a.push($2(i, e)), () => {
      a.forEach(s => s()), i.binding === o && (t.el = i.binding = void 0, i.own !== void 0 && Mp(i));
    };
  }
  function BS(t, e, n) {
    !t.key || !e || e === n || queueMicrotask(() => {
      if (t.el !== n || !e.isConnected || !n.isConnected) return;
      let {
        parts: i,
        label: l
      } = Yi(t);
      for (let r of i.values()) if (r.el === e) return;
      "".concat(t.slot, "").concat(t.key, ""), t.id;
    });
  }
  function Vc(t, e) {
    let n = t;
    if (n.ref) return n.ref;
    let i = null,
      l = () => {};
    return n.ref = r => {
      r !== i && (et && r && BS(t, i, r), l(), i = r, l = r ? kS(t, r, e) : () => {});
    };
  }
  var Uc = ["aria-activedescendant", "aria-controls", "aria-describedby", "aria-details", "aria-errormessage", "aria-flowto", "aria-labelledby", "aria-owns", "for", "headers"],
    VS = t => Ye(t).attrs?.(t.store.get(), zn(t, {
      ...t.props,
      id: void 0
    })).id;
  function YS(t, e) {
    let {
      owner: n
    } = t;
    if (!n.named?.size || !Uc.some(r => e[r])) return e;
    let i = W2(n, t.store);
    if (!i.size) return e;
    let l = {
      ...e
    };
    for (let r of Uc) {
      let o = l[r];
      o && (l[r] = o.split(" ").map(a => i.get(a) ?? a).join(" "));
    }
    return l;
  }
  function W2(t, e) {
    let n = Lc(e);
    if (t.aliases?.version === n) return t.aliases.map;
    let i = new Map();
    for (let l of t.named) {
      let r = VS(l);
      r !== void 0 && r !== l.own && i.set(r, l.own);
    }
    return t.aliases = {
      version: n,
      map: i
    }, i;
  }
  function $2(t, e) {
    (e.hasAttribute("id") || t.own !== void 0) && Mp(t);
    let n = new MutationObserver(() => Mp(t));
    return n.observe(e, {
      attributeFilter: ["id"]
    }), () => n.disconnect();
  }
  function Mp(t) {
    let {
      owner: e
    } = t;
    e.unread || (e.unread = new Set(), queueMicrotask(() => tD(e, t.store))), e.unread.add(t);
  }
  function tD(t, e) {
    let n = t.unread;
    t.unread = void 0;
    let i = t.renamed === !0;
    t.renamed = void 0;
    for (let l of n) i = jS(l, l.el && eD(l.el)) || i;
    i && AS(e);
  }
  var eD = t => t.localName === "form" ? t.getAttribute("id") : t.id;
  function _p(t, e) {
    t.el || typeof e != "string" || !Ye(t).attrs || jS(t, e) && (Yi(t).renamed = !0);
  }
  function jS(t, e) {
    let n = VS(t),
      i = e && e !== n ? e : void 0;
    if (i === t.own) return !1;
    let {
      owner: l
    } = t;
    return t.own = i, l.named ??= new Set(), i === void 0 ? l.named.delete(t) : l.named.add(t), l.aliases = void 0, n !== void 0;
  }
  function nD(t) {
    return (t.type === "keydown" || t.type === "keyup") && Vi(t);
  }
  var ya = {},
    va = new Set(),
    iD = new WeakMap();
  function XS(t, e, n) {
    let i,
      l,
      r = () => {
        i?.(), i = void 0, l && va.delete(l), l = void 0;
      };
    Ol(() => {
      if (ya.add) i = ya.add(t, e, n);else if (typeof document < "u" && (va.add(l = new WeakRef(t)), iD.set(t, () => i = ya.add?.(t, e, n)), va.size % 1e3 === 0)) for (let o of va) o.deref() || va.delete(o);
      return r;
    });
  }
  function Wn(t) {
    let e = t.slots(o => o),
      n = t.name,
      i = t.label ?? n;
    et && void 0;
    let l = o => {
        let a = o,
          u = o.id,
          c = TS({
            ...t.state(a),
            ...t.sync?.(a)
          }, t.live ?? []),
          f = [],
          p = [],
          s = {
            component: i,
            id: u
          },
          d = et ? (t.controlled ?? ["open", "value", "checked"]).filter(K => K in c.get()) : [];
        et && void 0;
        let y = Object.create(et ? lS(e, s) : e),
          S = new Set();
        function O(K) {
          S.has(K) || (S.add(K), Object.assign(y, K.slots), M(), K.extend?.(T));
        }
        let h = {
            name: n,
            label: i,
            slots: y,
            parts: new Map(),
            released: []
          },
          {
            parts: m
          } = h;
        function g(K = {}) {
          return K.id ?? (K.value == null ? "" : String(K.value));
        }
        let v;
        function E(K, k = {}, G = !1) {
          let Z = g(k),
            rt = "".concat(K, ":").concat(Z, ""),
            nt = m.get(rt);
          if (!nt) m.set(rt, nt = {
            slot: K,
            key: Z,
            id: u,
            get api() {
              return T;
            },
            store: c,
            props: k,
            el: void 0,
            owner: h,
            leases: 0
          }), G && LS(nt);else if (G) return nt;
          return nt.props = k, Rp(nt), nt;
        }
        function D(K, k) {
          if (k === void 0) {
            for (let Z of m.values()) if (Z.slot === K && Z.el?.isConnected) return Z.el;
            return;
          }
          let G = m.get("".concat(K, ":").concat(k, ""))?.el;
          return G?.isConnected ? G : void 0;
        }
        let z = {
            id: u,
            label: i,
            store: c,
            options: () => a,
            onOptions: K => p.push(K),
            onDestroy: K => f.push(K),
            parts: () => m.values(),
            element: D,
            props: (K, k = "") => {
              let G = v?.[K];
              return G && g(G) === k ? G : m.get("".concat(K, ":").concat(k, ""))?.props;
            }
          },
          T;
        function N() {
          if (T = t.api(z), pS(z, T), et) for (let K of t.agent?.actions ?? []) typeof T[K] != "function" && ("".concat(K, ""), void 0);
        }
        function M() {
          let {
            sleeping: K
          } = h;
          if (K) {
            h.sleeping = void 0, sS(P, N);
            for (let k of [...K.binds]) k();
          }
        }
        t.asleep?.(a) ? h.sleeping = {
          wake: M,
          binds: new Set()
        } : N();
        let V = !1,
          F = !1,
          Q = !1,
          J = (K, k) => vS(c, K, t.sync?.(K), k),
          P = {
            types: void 0,
            name: n,
            id: u,
            get: c.get,
            subscribe: c.subscribe,
            get api() {
              return M(), T;
            },
            part: E,
            use: O,
            preview(K) {
              let k = J({
                  ...K,
                  id: u
                }, c.get()),
                G = c.get();
              for (let Z in k) if (!It(G[Z], k[Z])) return {
                ...G,
                ...k
              };
            },
            view(K, k, G) {
              let Z = v;
              v = G;
              try {
                return c.view(K, k);
              } finally {
                v = Z;
              }
            },
            setOptions(K) {
              let k = ga(c),
                G = K.id === u ? K : {
                  ...K,
                  id: u
                },
                Z = et && F ? J(G, k) : void 0;
              a = G, et && void 0, h.sleeping && !t.asleep(a) && M();
              let rt = J(a, k);
              if (et && Z) {
                let L = lD(Z, rt);
                L.length && ({
                  ...s
                }, void 0);
              }
              let nt;
              V = !0;
              try {
                for (let x of p) nt = x(a, rt) ?? nt;
                let L = ga(c) === k ? rt : J(a, ga(c));
                L && Al(nt, () => c.set(L, !0));
              } finally {
                V = !1;
              }
            },
            startState: K => t.state({
              ...K,
              id: u
            }),
            follow(K) {
              F = !0;
              let k,
                G,
                Z = (rt = ga(c), nt) => {
                  if (nt) return J({
                    ...nt,
                    id: u
                  }, rt);
                  if (Q) return G;
                  let L = K();
                  return (k?.options !== L || k.state !== rt) && (k = {
                    options: L,
                    state: rt
                  }, G = J({
                    ...L,
                    id: u
                  }, rt)), G;
                };
              return c.follow(Z), et && c.subscribe((rt, nt, L) => {
                V && !nt && !oS() && ({
                  ...s,
                  keys: [...L]
                }, void 0);
              }), Z;
            },
            destroy() {
              Q || (Q = !0, fS(P), uS(() => f.forEach(K => K())), et && ({
                ...s
              }, void 0));
            }
          };
        return OS(P, c), XS(P, m, t), et && ({
          ...s
        }, void 0), P;
      },
      r = o => cS(() => l(o));
    return Object.defineProperty(r, "name", {
      value: n
    }), Object.assign(r, {
      options: t.options,
      slots: e
    });
  }
  function lD(t, e) {
    let n = t,
      i = e ?? {};
    return [...new Set([...Object.keys(n), ...Object.keys(i)])].filter(r => !It(n[r], i[r]));
  }
  var GS = new WeakMap();
  function Yc(t) {
    let e = GS.get(t);
    if (!e) {
      let {
        options: n,
        slots: i = {}
      } = t;
      e = {
        options: {
          debug: "boolean",
          ...n
        },
        slots: Object.fromEntries(Object.entries(i).map(([l, r]) => [l, r.props ?? {}]))
      }, GS.set(t, e);
    }
    return e;
  }
  var Dl = t => Lc(t);
  Ve();
  var jc = new WeakMap(),
    QS = t => {
      let e = t.value ?? t.defaultValue ?? "";
      return {
        value: e,
        filled: e !== ""
      };
    },
    ZS = t => t.value === void 0 ? {} : {
      value: t.value,
      filled: t.value !== ""
    };
  function FS({
    store: t,
    options: e,
    element: n
  }, i, l) {
    let r = () => n(l),
      o = () => e().value !== void 0,
      a = !1,
      u = s => t.set({
        value: s,
        filled: s !== ""
      });
    function c(s, d, y) {
      if (!i("value", s, {
        reason: d,
        event: y
      })) return !1;
      o() || u(s);
      let S = r();
      return !S || S.value === s || (a = !0, El(S, s, {
        asUser: !0
      }), a = !1), !0;
    }
    function f(s, d) {
      if (a) return;
      let y = t.get().value,
        S = s.value;
      if (S === y) return;
      if (i("value", S, {
        reason: "input-change",
        event: d
      })) {
        o() || u(S);
        return;
      }
      if (d.isComposing) return;
      let O = S.length - y.length,
        h = Math.max(0, (s.selectionStart ?? S.length) - O);
      s.value = y, s.setSelectionRange?.(h, h);
    }
    let p = {
      getValue: () => t.get().value,
      setValue: (s, {
        reason: d = "imperative",
        event: y
      } = {}) => c(s, d, y),
      clear: ({
        reason: s = "imperative",
        event: d
      } = {}) => c("", s, d),
      focus: () => r()?.focus(),
      internal: {
        clearPress: s => c("", "clear-press", s),
        bind(s) {
          jc.set(s, p), o() || (s.value === "" && s.defaultValue === "" && El(s, t.get().value), u(s.value));
          let d = [Ac(s, y => {
            y === "write" && !o() && u(s.value);
          }), W(s, "input", y => f(s, y)), W(s, "compositionend", y => f(s, y)), W(s.ownerDocument, "reset", y => {
            y.target === s.form && wl(y, () => {
              s.value !== t.get().value && (i("value", s.value, {
                reason: "reset"
              }) ? o() || u(s.value) : s.value = t.get().value);
            });
          }, {
            capture: !0
          })];
          return () => {
            jc.delete(s), d.forEach(y => y());
          };
        }
      }
    };
    return p;
  }
  function JS(t, e, n) {
    let i = t?.target;
    if (!(i instanceof Element) || !e || !n) return;
    let l = i.closest("button, a[href], input, textarea, select, label, [tabindex]");
    l && e.contains(l) || n.focus();
  }
  var Up = "pointer",
    Lp = !1,
    PS = !1,
    IS = !1,
    WS = !1,
    qp = !1,
    ba = "mouse",
    Hp = !1,
    rD = () => Hp = !1,
    Xc = null,
    oD = () => Xc = null;
  function ew(t) {
    t.key !== "Enter" && t.key !== " " || (Xc = t.target, setTimeout(oD));
  }
  function aD(t) {
    ew(t), qp = !1;
    let e = t.metaKey || t.ctrlKey || t.altKey || /^(Meta|Control|Alt|Shift)$/.test(t.key);
    (t.key === "Tab" || !e) && (Up = "keyboard");
  }
  function $S(t) {
    if (Up = "pointer", qp = !1, !("pointerType" in t)) {
      Hp || (ba = "touch");
      return;
    }
    Hp = !0, setTimeout(rD);
    let e = t.pointerType;
    ba = nw(t) ? "virtual" : e === "touch" || e === "pen" ? e : "mouse";
  }
  function Gc() {
    Lp || typeof document > "u" || (Lp = !0, document.addEventListener("keydown", aD, !0), document.addEventListener("keyup", ew, !0), document.addEventListener("pointerdown", $S, !0), document.addEventListener("touchstart", $S, {
      capture: !0,
      passive: !0
    }), window.addEventListener("blur", t => {
      t.target === window && (qp = !0);
    }));
  }
  function Kc() {
    Lp || PS || (PS = !0, queueMicrotask(Gc));
  }
  function nw(t) {
    return t.type === "pointermove" ? !1 : t.width === 0 && t.height === 0 && t.pressure === 0 ? !0 : t.pointerType === "mouse" && t.width === 1 && t.height === 1 && t.pressure === 0 && t.detail === 0;
  }
  function uD(t) {
    return t.detail > 0 ? ba : !!Xc && Xc.contains(t.target) ? "keyboard" : "virtual";
  }
  var tw = () => Up === "keyboard" ? "keyboard" : ba;
  function Zr(t) {
    if (Gc(), !t) return tw();
    if (!Vr(t)) return "programmatic";
    if (t.type.startsWith("key")) return "keyboard";
    if (t.type.startsWith("touch")) return "touch";
    if (t.type === "click") return uD(t);
    let e = t.pointerType;
    return e === "mouse" || e === "touch" || e === "pen" ? nw(t) ? "virtual" : e : "button" in t ? ba : tw();
  }
  function iw(t) {
    Gc(), IS = !0;
    try {
      t.focus({
        preventScroll: !0
      });
    } finally {
      IS = !1;
    }
  }
  function lw(t) {
    Gc(), WS = !0;
    try {
      t.focus({
        preventScroll: !0
      });
    } finally {
      WS = !1;
    }
  }
  var rw = t => t === "pointer" || t === "touch" ? "pointer" : "keyboard";
  function ow(t, e, n = () => []) {
    let i = e,
      l,
      r = f => {
        i = f, t.getAttribute("data-modality") !== f && t.setAttribute("data-modality", f);
      };
    r(e);
    let o = f => {
        f.metaKey || f.ctrlKey || /^(Meta|Control|Alt|Shift)$/.test(f.key) || r("keyboard");
      },
      a = () => r("pointer"),
      u = f => {
        let p = {
            x: f.clientX,
            y: f.clientY
          },
          s = l && Math.hypot(p.x - l.x, p.y - l.y) > 2;
        l = p, s && i !== "pointer" && r("pointer");
      },
      c = [t, ...n().filter(f => !!f)];
    for (let f of c) f.addEventListener("keydown", o, !0);
    return t.addEventListener("pointerdown", a, !0), t.addEventListener("pointermove", u, !0), () => {
      for (let f of c) f.removeEventListener("keydown", o, !0);
      t.removeEventListener("pointerdown", a, !0), t.removeEventListener("pointermove", u, !0), t.removeAttribute("data-modality");
    };
  }
  var cD = t => "".concat(t[0].toUpperCase(), "").concat(t.slice(1), ""),
    aw = (t, e) => "on".concat(cD(t), "").concat(e, "");
  function uw(t, e, n, i, l) {
    et && t.options().debug && console.debug("[ui-sdk] ".concat(t.label, "#").concat(t.id, " ").concat(e, ": ").concat(String(n), " (").concat(i, ", ").concat(l, ")"));
  }
  function cw(t, e) {
    let {
        store: n,
        options: i
      } = t,
      l = new Map(),
      r = new Map(),
      o = new Map();
    return t.onOptions((a, u) => {
      if (et && void 0, !u) return;
      let c;
      for (let [f, p] of l) f in u && (It(u[f], p.value) && (c = p.source), l.delete(f));
      return c;
    }), et && t.onDestroy(() => void 0), (a, u, c) => {
      if (o.has(a) && It(o.get(a), u)) return !1;
      let f = (r.get(a) ?? 0) + 1;
      r.set(a, f);
      let p = n.get()[a];
      if (It(p, u)) return !1;
      let {
          reason: s,
          event: d
        } = c,
        y = bp(c, c.source ?? e(s, d));
      et && (t.label, t.id, void 0), uw(t, a, u, s, y.source);
      let S = i(),
        O = S[a] !== void 0,
        h = o.has(a),
        m = o.get(a);
      o.set(a, u);
      try {
        Al(y.source, () => {
          let g = aw(a, "Change"),
            v = S[g];
          if (typeof v == "function") {
            let D = et && !!d?.defaultPrevented;
            v(u, y), et && (t.label, t.id, void 0);
          }
          let E = r.get(a) !== f;
          !y.canceled && !O && !E && n.set({
            [a]: u
          });
        });
      } finally {
        h ? o.set(a, m) : o.delete(a);
      }
      return et && (t.label, t.id, y.source, y.canceled, void 0), y.canceled ? !1 : (ya.change?.(t.id, a, u, y, p), O && (l.set(a, {
        value: u,
        source: y.source
      }), et && (t.label, t.id, y.source, void 0)), !0);
    };
  }
  function kp(t, e, n, i) {
    let l = i.source ?? Dc(i.reason);
    et && (t.label, t.id, i.reason, void 0), uw(t, e, n, i.reason, l);
  }
  var Fr = (t, e) => Dc(t, e && (() => Zr(e)));
  function Bp() {
    return Kc(), Fr;
  }
  function Jr(t, e = Bp()) {
    return cw(t, e);
  }
  sn();
  function Fc() {
    return zt && typeof HTMLElement.prototype.showPopover == "function";
  }
  function Yp(t) {
    return t || (zt && !Fc() ? document.body : null);
  }
  function xe(t = document) {
    let e = t.activeElement;
    for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
    return e;
  }
  function Sa(t) {
    let e = [t],
      n = t;
    for (; n;) {
      let i = n.assignedSlot ?? n.parentNode ?? n.host;
      i && i !== n.parentNode && e.push(i), n = i;
    }
    return e;
  }
  function Nn(t, e) {
    return Sa(e).some(n => t.contains(n));
  }
  function fw(t, e) {
    for (let n of Sa(t)) {
      let i = n.closest?.(e);
      if (i) return i;
    }
    return null;
  }
  var Vp;
  var sD;
  function $e() {
    return Vp ? Vp === "apple" : sD ??= zt && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  }
  function jp() {
    return Vp === "apple";
  }
  var sw = {
    alt: "Alt",
    option: "Alt",
    opt: "Alt",
    shift: "Shift",
    ctrl: "Control",
    control: "Control",
    cmd: "Meta",
    command: "Meta",
    meta: "Meta",
    backspace: "Backspace",
    delete: "Delete",
    del: "Delete",
    enter: "Enter",
    return: "Enter",
    escape: "Escape",
    esc: "Escape",
    tab: "Tab",
    space: "Space",
    up: "ArrowUp",
    down: "ArrowDown",
    left: "ArrowLeft",
    right: "ArrowRight",
    arrowup: "ArrowUp",
    arrowdown: "ArrowDown",
    arrowleft: "ArrowLeft",
    arrowright: "ArrowRight",
    home: "Home",
    end: "End",
    pageup: "PageUp",
    pagedown: "PageDown"
  };
  function Xi(t, e = $e()) {
    return t.split("+").map(n => {
      let i = n.toLowerCase();
      return i === "mod" ? e ? "Meta" : "Control" : sw[i] ? sw[i] : n.length === 1 ? n.toUpperCase() : n[0].toUpperCase() + n.slice(1);
    }).join("+");
  }
  var fD = {
      Meta: "\u2318",
      Control: "\u2303",
      Alt: "\u2325",
      Shift: "\u21E7",
      Backspace: "\u232B",
      Delete: "\u2326",
      Enter: "\u21A9",
      Escape: "\u238B",
      Tab: "\u21E5",
      Space: "\u2423",
      ArrowUp: "\u2191",
      ArrowDown: "\u2193",
      ArrowLeft: "\u2190",
      ArrowRight: "\u2192",
      PageUp: "\u21DE",
      PageDown: "\u21DF",
      Home: "\u2196",
      End: "\u2198"
    },
    dD = {
      Control: "Ctrl",
      Delete: "Del",
      Escape: "Esc",
      ArrowUp: "Up",
      ArrowDown: "Down",
      ArrowLeft: "Left",
      ArrowRight: "Right"
    };
  function Jc(t, e = $e()) {
    let n = Xi(t, e).split("+");
    return "\u2066".concat(e ? n.map(l => fD[l] ?? l).join("") : n.map(l => dD[l] ?? l).join("+"), "\u2069");
  }
  function mD(t, e) {
    let n = t.key.length === 1 ? t.key.toLowerCase() : t.key;
    return e === "Space" ? n === " " : /^[A-Z0-9]$/.test(e) ? n === e.toLowerCase() ? !0 : /^[a-z0-9]$/.test(n) ? !1 : t.code === (/\d/.test(e) ? "Digit".concat(e, "") : "Key".concat(e, "")) : n.toLowerCase() === e.toLowerCase();
  }
  var pD = [new Map(), new Map()];
  function dw(t, e, n = $e()) {
    let i = pD[+n],
      l = i.get(e);
    return l || i.set(e, l = Xi(e, n).split("+")), mD(t, l.at(-1)) && t.metaKey === l.includes("Meta") && t.ctrlKey === l.includes("Control") && t.altKey === l.includes("Alt") && t.shiftKey === l.includes("Shift");
  }
  function mw(t) {
    return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(Xi(t, !0));
  }
  function hD(t, e) {
    return {
      filled: t.filled,
      disabled: !!e.disabled,
      readOnly: !!e.readOnly,
      required: !!e.required
    };
  }
  function gD(t, e) {
    return {
      "data-filled": t.filled ? "" : void 0,
      "data-disabled": e.disabled ? "" : void 0,
      "data-readonly": e.readOnly ? "" : void 0,
      "data-required": e.required ? "" : void 0
    };
  }
  var vD = Wn({
      name: "input",
      options: {
        value: "string",
        defaultValue: "string",
        onValueChange: "callback",
        controller: "value"
      },
      state: t => QS(t),
      live: ["value"],
      sync: ZS,
      api: t => FS(t, Jr(t), "root"),
      slots: t => ({
        root: t({
          props: {
            disabled: "boolean",
            readOnly: "boolean",
            required: "boolean"
          },
          state: (e, {
            props: n
          }) => hD(e, n),
          attrs: (e, {
            props: n
          }) => gD(e, n),
          bind: (e, {
            api: n
          }) => n.internal.bind(e)
        })
      }),
      agent: {
        actions: ["setValue", "clear"]
      }
    }),
    hw = vD;
  var yD = 'input:not([type="hidden"]), textarea';
  function pw(t) {
    return {
      "data-filled": t.filled ? "" : void 0,
      "data-disabled": t.disabled ? "" : void 0,
      "data-readonly": t.readOnly ? "" : void 0
    };
  }
  var bD = Wn({
      name: "input",
      state: t => ({
        filled: !1,
        disabled: !1,
        readOnly: !1
      }),
      api: ({
        store: t,
        element: e
      }) => {
        Bp();
        let n = () => e("group")?.querySelector(yD) ?? void 0;
        return {
          control: n,
          clear(i) {
            let l = n();
            if (!l || t.get().disabled || t.get().readOnly) return;
            let r = jc.get(l);
            r ? r.internal.clearPress(i) : El(l, "", {
              asUser: !0
            }), l.focus();
          },
          internal: {
            update: i => t.set(i)
          }
        };
      },
      slots: t => ({
        group: t({
          state: e => e,
          attrs: e => pw(e),
          press: ({
            api: e,
            el: n
          }, i) => JS(i, n, e.control()),
          bind: (e, {
            store: n,
            api: i
          }) => {
            let l,
              r = !1,
              o = [],
              a = !0,
              u = () => {
                l && n.set({
                  filled: l.value !== "",
                  disabled: l.disabled || r,
                  readOnly: l.readOnly
                });
              },
              c = () => {
                if (!a) return;
                let p = i.control();
                if (p === l || (o.forEach(d => d()), o = [], l = p, !l)) return;
                let s = new MutationObserver(u);
                s.observe(l, {
                  attributeFilter: ["disabled", "readonly"]
                }), o = [Ac(l, u), fa(l, d => {
                  r = d, u();
                }), () => s.disconnect()], u();
              };
            queueMicrotask(c);
            let f = new MutationObserver(c);
            return f.observe(e, {
              childList: !0,
              subtree: !0
            }), () => {
              a = !1, f.disconnect(), o.forEach(p => p());
            };
          }
        }),
        clear: t({
          present: e => e.filled && !e.disabled && !e.readOnly,
          state: e => e,
          attrs: e => ({
            type: "button",
            ...pw(e)
          }),
          press: ({
            api: e
          }, n) => e.clear(n)
        })
      }),
      agent: {
        actions: ["clear"]
      }
    }),
    gw = bD;
  function vw(t) {
    try {
      return Intl.getCanonicalLocales(t ? t.replace(/[.@].*$/, "").replaceAll("_", "-") : [])[0];
    } catch {}
  }
  function Xp() {
    if (!(typeof navigator > "u")) return vw(navigator.languages?.[0] ?? navigator.language);
  }
  function yw(t) {
    if (typeof document > "u") return;
    let e = (t ?? document.documentElement).closest("[lang]")?.getAttribute("lang");
    return vw(e) ?? Xp();
  }
  var SD = "abcdefghijklmnopqrstuvwxyz",
    wD = /\p{Diacritic}/gu,
    ED = /\p{Script=Latin}/u,
    TD = /^[\u0000-\u007f]*$/,
    OD = /^(tr|az|lt)\b/i;
  function AD(t) {
    let e = new Intl.Collator(t, {
        sensitivity: "base",
        usage: "search"
      }),
      n = OD.test(t ?? "") ? a => a.toLocaleLowerCase(t) : a => a.toLowerCase(),
      i = new Map(),
      l = new Map();
    function r(a) {
      let u = i.get(a);
      if (u !== void 0) return u;
      let c = n(a);
      if (a < "\x80") return i.set(a, c), c;
      let f = n(a.normalize("NFD").replace(wD, ""));
      return f.length === a.length && f !== c && e.compare(a, f) === 0 ? u = f : ED.test(a) && (u = [...SD].find(p => e.compare(a, p) === 0)), u ??= c.length === a.length ? c : a, i.set(a, u), u;
    }
    function o(a) {
      let u = l.get(a);
      if (u !== void 0) return u;
      if (TD.test(a)) u = n(a);else {
        u = "";
        for (let c of a) u += r(c);
      }
      return l.size > 5e4 && l.clear(), l.set(a, u), u;
    }
    return {
      locale: t,
      fold: o
    };
  }
  var Pc,
    bw = !1;
  function xD() {
    return Pc || (!bw && typeof window < "u" && (bw = !0, window.addEventListener("languagechange", () => Pc = void 0)), Pc = AD(Xp()));
  }
  var zl = t => xD().fold(t);
  function Gp(t) {
    let e = 0;
    for (; e < t.length && t.charCodeAt(e) <= 32;) e++;
    return e;
  }
  var MD = new Set([" ", "-", "_", "/", ".", ":", ",", "(", ")", "[", "]", "@", "#"]),
    CD = (t, e) => e === 0 || MD.has(t[e - 1]);
  function Sw(t, e, n) {
    let i = zl(e.trim());
    if (!i) return [];
    let l = zl(t),
      r = l.indexOf(i);
    if (n === "startsWith") {
      let o = Gp(l);
      return l.startsWith(i, o) ? [{
        start: o,
        end: o + i.length
      }] : [];
    }
    if (r !== -1) {
      let o = n === "fuzzy" ? DD(l, i, r) : r;
      return [{
        start: o,
        end: o + i.length
      }];
    }
    return n === "fuzzy" ? zD(l, i) : [];
  }
  function DD(t, e, n) {
    for (let i = n; i !== -1; i = t.indexOf(e, i + 1)) if (CD(t, i)) return i;
    return n;
  }
  function zD(t, e) {
    let n = [],
      i = 0;
    for (let l of e) {
      if (l === " ") continue;
      let r = t.indexOf(l, i);
      if (r === -1) return [];
      let o = n.at(-1);
      o && o.end === r ? o.end = r + 1 : n.push({
        start: r,
        end: r + 1
      }), i = r + 1;
    }
    return n;
  }
  function ww(t, e) {
    if (!e.length) return [{
      text: t,
      match: !1
    }];
    let n = [],
      i = 0;
    for (let {
      start: l,
      end: r
    } of e) l > i && n.push({
      text: t.slice(i, l),
      match: !1
    }), n.push({
      text: t.slice(l, r),
      match: !0
    }), i = r;
    return i < t.length && n.push({
      text: t.slice(i),
      match: !1
    }), n;
  }
  var Ew = t => zl(t).trim();
  function Kp(t) {
    return t.key.length === 1 && !t.ctrlKey && !t.metaKey && !t.altKey;
  }
  function ND(t) {
    let e = "",
      n = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    for (; n.nextNode();) {
      let i = n.currentNode,
        l = i.parentElement?.closest('[aria-hidden="true"], [hidden]');
      l && t.contains(l) && (l !== t || l.getAttribute("aria-hidden") === "true") || (e += i.textContent);
    }
    return e;
  }
  function Ow(t) {
    return ND(t).replace(/\s+/g, " ").trim() || (t.getAttribute("aria-label") ?? "");
  }
  function Tw(t, e) {
    return e.length === 1 ? t + 1 : Math.max(t, 0);
  }
  function Aw(t = 500) {
    let e = "",
      n = "",
      i = !1,
      l;
    function r() {
      e = "", n = "", i = !1, clearTimeout(l);
    }
    function o(u, c, f) {
      let p = u.length;
      for (let s = 0; s < p; s++) {
        let d = ((f + s) % p + p) % p;
        if (Ew(u[d]).startsWith(c)) return d;
      }
      return -1;
    }
    function a(u, c, f) {
      if (u.length !== 1 || u === " " && !e) return -1;
      clearTimeout(l), l = setTimeout(r, t);
      let p = Ew(u) || u;
      if (i = p === n && (i || e.length === 1), n = p, e += p, i) {
        let s = o(c, e, Math.max(f, 0));
        return s !== -1 ? s : o(c, p, Tw(f, p));
      }
      return o(c, e, Tw(f, e));
    }
    return Object.assign(a, {
      reset: r,
      active: () => e.length > 0
    });
  }
  function Qp(t, e, n, i) {
    if (e === "first") return 0;
    if (e === "last") return n - 1;
    let l = t + e;
    return i ? (l % n + n) % n : Math.max(0, Math.min(n - 1, l));
  }
  function xw(t, e, n, i, l = 0, r = 0) {
    return n - l < t ? Math.max(0, n - l) : n + i + r > t + e ? Math.max(0, n + i + r - e) : t;
  }
  function Fp(t, e) {
    if (t == null) return "";
    if (e) return e(t);
    if (typeof t == "string") return t;
    if (typeof t == "object") {
      let n = t.value ?? t.id;
      if (n != null && typeof n != "object") return String(n);
    }
    return String(t);
  }
  function Gi(t) {
    return typeof t == "string" ? {
      value: t,
      label: t
    } : t;
  }
  var Ic = t => typeof t == "object" && "type" in t && t.type === "group",
    Wc = t => typeof t == "object" && "type" in t && t.type === "separator";
  function Zp(t, e) {
    let n = [];
    return t.forEach((i, l) => {
      if (!Wc(i)) {
        if (Ic(i)) {
          for (let r of i.items) n.push(Mw(Gi(r), e, "group-".concat(l, "")));
          return;
        }
        n.push(Mw(Gi(i), e));
      }
    }), n;
  }
  function Mw(t, e, n) {
    return {
      key: e(t.value),
      value: t.value,
      label: t.label,
      keywords: t.keywords,
      disabled: !!t.disabled,
      group: n
    };
  }
  function $c(t, e) {
    for (let n = t.parentElement; n; n = n.parentElement) {
      let i = getComputedStyle(n);
      if (/(auto|scroll)/.test(i.overflowY) && n.scrollHeight > n.clientHeight) {
        let l = t.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop,
          r = parseFloat(i.scrollPaddingTop) || 0,
          o = parseFloat(i.scrollPaddingBottom) || 0,
          a = xw(n.scrollTop, n.clientHeight, l, t.offsetHeight, r, o),
          u = Math.min(a, n.scrollHeight - n.clientHeight);
        u !== n.scrollTop && (n.scrollTop = u);
        return;
      }
      if (n === e) return;
    }
  }
  function Cw(t, e) {
    let {
        store: n
      } = t,
      i = typeof t.focus == "function" ? t.focus : () => t.focus,
      l = K1(),
      r = new Map(),
      o = Aw(),
      a = new Set(),
      u,
      c,
      f,
      p,
      s = 0,
      d = 0,
      y = (b, A) => {
        if (A?.data === b) return A;
        let w = Zp(b, t.toKey);
        return {
          data: b,
          flat: w,
          byKey: new Map(w.map(C => [C.key, C]))
        };
      };
    function S() {
      let b = t.items();
      if (b) return u = y(b, u);
    }
    function O() {
      let b = t.emptyItems?.();
      return b && (c = y(b, c));
    }
    function h() {
      if (!(!t.items() || !(t.showEmpty?.() ?? !t.query().trim()))) return O();
    }
    function m(b) {
      return S()?.byKey.get(b) ?? O()?.byKey.get(b);
    }
    function g() {
      let b = h() ?? S();
      if (!b) return;
      let A = t.query(),
        w = t.filter(),
        C = t.rank?.() ?? !1;
      if (f?.data !== b.data || f.query !== A || f.filter !== w || f.rank !== C) {
        let _ = e.data(b.data, A, w, {
          rank: C
        });
        f = {
          data: b.data,
          query: A,
          filter: w,
          rank: C,
          list: _,
          flat: Zp(_, t.toKey)
        };
      }
      return f;
    }
    function v(b, A) {
      let w = l.get(b)?.el;
      if (!w || w === A || !w.isConnected) return;
      let C = A.getAttribute("data-slot") ?? "";
      "".concat(b, ""), C.replace(/-item$/, "");
    }
    function E(b, A) {
      let w = A.meta(),
        C = w.label ?? Ow(A.el);
      if (w.pinned) return C;
      let _ = r.get(b);
      return _?.label !== C && (r.set(b, {
        ..._,
        label: C,
        value: w.value
      }), s++), C;
    }
    function D(b, A) {
      let w = A.meta();
      return {
        key: b,
        value: w.value,
        label: E(b, A),
        keywords: w.keywords,
        get disabled() {
          return !!A.meta().disabled;
        },
        group: w.group,
        pinned: w.pinned
      };
    }
    let z = new Map(),
      T = (b, A) => !!S() || M(b, A);
    function N(b, A) {
      return z.set(b, A), T(b, A);
    }
    function M(b, A) {
      let w = l.get(b),
        C = A.label ?? (w ? E(b, w) : r.get(b)?.label) ?? (typeof A.value == "string" ? A.value : "");
      return e.matches({
        value: A.value,
        label: C,
        keywords: A.keywords
      }, t.query(), t.filter());
    }
    function V(b) {
      if (!a.size) return b;
      let A = b.length ? l.get(b[0].key)?.el : void 0,
        w = [],
        C = [];
      for (let _ of a) {
        let H = l.get(_);
        if (!H?.el.isConnected) continue;
        (!!A?.isConnected && cn(H.el, A) ? w : C).push(D(_, H));
      }
      return w.length || C.length ? [...w, ...b, ...C] : b;
    }
    function F() {
      let b = l.list(),
        A = t.query(),
        w = t.filter();
      if (p?.order === b && p.query === A && p.filter === w && p.version === s) return p.list;
      let C = b.map(_ => D(_.key, _)).filter((_, H) => b[H].meta().pinned || M(_.key, _));
      return p = {
        order: b,
        query: A,
        filter: w,
        version: s,
        list: C
      }, C;
    }
    function Q() {
      let b = g();
      return b ? V(b.flat) : F();
    }
    let J = b => b.disabled || !!t.blocked?.(b);
    function P(b) {
      if (b === null) return;
      let A = m(b);
      if (A) return A;
      let w = l.get(b);
      if (w) return D(b, w);
      let C = r.get(b);
      if (C) return {
        key: b,
        value: C.value,
        label: C.label,
        disabled: !1
      };
    }
    function K(b, A) {
      i() === "real" && A && t.active() && b.focus({
        preventScroll: !0
      }), t.keepInView?.() !== !1 && $c(b, (t.scrollRoot ?? t.container)?.());
    }
    function k(b, {
      focus: A = !0,
      event: w
    } = {}) {
      n.set({
        highlighted: b
      });
      let C = Q(),
        _ = b === null ? -1 : C.findIndex(X => X.key === b);
      t.onHighlight?.(b, _, w);
      let H = C.length - 1;
      if (t.skipDisabled) for (; H > 0 && C[H].disabled;) H--;
      if (_ !== -1 && _ === H && t.onLastReached?.(), b === null) return;
      let B = l.get(b)?.el;
      B?.isConnected && K(B, A);
    }
    function G(b, {
      loop: A = t.loop()
    } = {}) {
      let w = Q(),
        C = t.skipDisabled ? w.filter(X => !X.disabled) : w;
      if (!C.length) return;
      let _ = n.get().highlighted,
        H = C.findIndex(X => X.key === _);
      if (H !== -1 || typeof b != "number") return C[Qp(H, b, C.length, A)].key;
      let B = w.findIndex(X => X.key === _);
      if (B !== -1) {
        let X = w.slice(0, B).filter(I => !I.disabled).length;
        return C[Qp(b > 0 ? X - 1 : X, b, C.length, A)].key;
      }
      return C[b > 0 ? 0 : C.length - 1].key;
    }
    function Z(b, A) {
      let w = G(b);
      w !== void 0 && k(w, {
        event: A
      });
    }
    function rt(b, A) {
      let w = Q().filter(_ => !_.pinned),
        C = o(b, w.map(_ => J(_) ? "" : _.label), w.findIndex(_ => _.key === A));
      return C === -1 ? void 0 : w[C];
    }
    function nt(b) {
      let A = b.ownerDocument;
      return !A.activeElement || A.activeElement === A.body;
    }
    let L = typeof MutationObserver > "u" ? void 0 : new MutationObserver(x);
    function x() {
      let b = n.get().highlighted,
        A = b === null ? void 0 : l.get(b)?.el;
      A?.isConnected && nt(A) && K(A, !0);
    }
    function q(b, A) {
      let w = () => n.get().highlighted === b && t.active();
      i() !== "real" || !w() || A.ownerDocument.activeElement === A || queueMicrotask(() => {
        w() && A.isConnected && K(A, !0);
      });
    }
    function Y(b, A, w) {
      d++, et && v(b, A);
      let C = {
          key: b,
          el: A,
          meta: w
        },
        _ = l.add(C),
        H = w();
      if (H.pinned) a.add(b);else {
        let B = r.get(b);
        H.label !== void 0 && B?.label !== H.label && s++, r.set(b, {
          ...B,
          label: H.label ?? B?.label ?? "",
          value: H.value,
          keywords: H.keywords,
          group: H.group
        });
      }
      return queueMicrotask(() => {
        l.get(b) !== C || !C.el.isConnected || (E(b, C), C.el.parentNode && L?.observe(C.el.parentNode, {
          childList: !0
        }));
      }), t.onRegister?.(b), q(b, A), () => {
        l.get(b) === C && (_(), d++, a.delete(b), l.size() || L?.disconnect(), t.onRegister?.(b), queueMicrotask(() => R(b, A)));
      };
    }
    function R(b, A) {
      l.get(b) || m(b) || n.get().highlighted !== b || (n.set({
        highlighted: null
      }), i() === "real" && t.active() && nt(A) && t.container?.()?.focus({
        preventScroll: !0
      }));
    }
    return {
      entries: Q,
      visibleData: g,
      dataItems: () => S()?.flat,
      find: P,
      disabled: J,
      isItemDisabled: b => !!P(b)?.disabled,
      highlight: k,
      move: Z,
      stepKey: G,
      firstEnabled: () => Q().find(b => !b.pinned && !J(b))?.key,
      search: rt,
      register: Y,
      typing: () => o.active(),
      resetTyping: () => o.reset(),
      labelOf(b) {
        let A = m(b);
        if (A) return A.label;
        let w = l.get(b);
        return w ? E(b, w) : r.get(b)?.label;
      },
      valueOf(b) {
        let A = m(b);
        return A ? A.value : l.get(b)?.meta().value ?? r.get(b)?.value;
      },
      matches: N,
      listing(b) {
        let A = {},
          w,
          _ = !S() && !!t.query().trim() ? new Set(F().map(B => B.key)) : void 0,
          H = (B, X, I) => {
            if (typeof A[B] == "string") return;
            let st = l.get(B),
              ft = I ? X : st?.meta() ?? X,
              Qt = !_ || _.has(B) || !st?.el.isConnected && M(B, ft) ? "" : "-";
            ft.index !== void 0 && (Qt += w ??= Q().length), b && (Qt += b(B, ft.value)), A[B] = Qt;
          };
        for (let [B, X] of z) H(B, X, !0);
        for (let [B, X] of r) H(B, X, !1);
        for (let B of S()?.flat ?? []) H(B.key, B, !1);
        for (let B of O()?.flat ?? []) H(B.key, B, !1);
        return A;
      },
      listingInputs: () => [t.items() ? a.size : d, t.items() ? 0 : s, t.query(), t.filter(), t.items(), t.emptyItems?.(), t.showEmpty?.(), t.rank?.()],
      selectable(b) {
        let A = [];
        for (let w of Q()) w.pinned || w.disabled || b !== void 0 && (l.get(w.key)?.meta().group ?? w.group) !== b || A.push(w.key);
        return A;
      },
      count() {
        let b = 0;
        for (let A of Q()) A.pinned || b++;
        return b;
      },
      groupMatches(b) {
        return S() ? !0 : l.list().some(A => A.meta().group === b && M(A.key, A.meta()));
      },
      element: b => l.get(b)?.el,
      labelsVersion: () => s,
      remember(b, A, w, C) {
        let _ = r.get(b),
          H = _?.keywords,
          B = _?.label === A && (!C || H?.length === C.length && C.every((X, I) => X === H[I]));
        if (_ && B) {
          _.value !== w && r.set(b, {
            ..._,
            value: w
          });
          return;
        }
        r.set(b, {
          ..._,
          label: A,
          value: w,
          ...(C && {
            keywords: C
          })
        }), s++;
      }
    };
  }
  function RD(t, e, n) {
    let i = zl(e.trim());
    if (!i) return !0;
    let l = zl(t);
    return n === "startsWith" ? l.startsWith(i, Gp(l)) : l.includes(i);
  }
  function Jp(t, e, n) {
    if (n === !1 || n === void 0 || !e.trim()) return 1;
    if (typeof n == "function") {
      let i = n(t, e);
      return typeof i == "number" ? Math.max(0, i) : i ? 1 : 0;
    }
    return [t.label, ...(t.keywords ?? [])].some(i => RD(i, e, n)) ? 1 : 0;
  }
  function Pp(t, e, n) {
    return Jp(t, e, n) > 0;
  }
  function _D(t, e, n, {
    rank: i = !1
  } = {}) {
    if (n === !1 || n === void 0 || !e.trim()) return t;
    if (i) return LD(t, e, n);
    let l = [],
      r,
      o = a => {
        r && l.length && l.push(r), r = void 0, l.push(a);
      };
    for (let a of t) {
      if (Wc(a)) {
        r = a;
        continue;
      }
      if (Ic(a)) {
        let u = a.items.filter(c => Pp(Gi(c), e, n));
        u.length && o({
          ...a,
          items: u
        });
        continue;
      }
      Pp(Gi(a), e, n) && o(a);
    }
    return l;
  }
  var Dw = (t, e) => e.score - t.score;
  function LD(t, e, n) {
    let i = [],
      l,
      r = (a, u) => {
        i.push({
          entry: a,
          score: u,
          separator: i.length ? l : void 0
        }), l = void 0;
      };
    for (let a of t) {
      if (Wc(a)) {
        l = a;
        continue;
      }
      if (Ic(a)) {
        let c = [];
        for (let f of a.items) {
          let p = Jp(Gi(f), e, n);
          p > 0 && c.push({
            entry: f,
            score: p
          });
        }
        if (!c.length) continue;
        c.sort(Dw), r({
          ...a,
          items: c.map(f => f.entry)
        }, c[0].score);
        continue;
      }
      let u = Jp(Gi(a), e, n);
      u > 0 && r(a, u);
    }
    let o = [...i].sort(Dw);
    return o.some((a, u) => a !== i[u]) ? o.map(a => a.entry) : i.flatMap(a => a.separator ? [a.separator, a.entry] : [a.entry]);
  }
  var HD = {
    data: _D,
    matches: Pp
  };
  function zw(t) {
    return Cw(t, HD);
  }
  function Nw(t, e) {
    return n => {
      if (n !== null) return n === "false" ? !1 : t.includes(n) ? n : e;
    };
  }
  var Rw = 10;
  function _w(t, {
    apple: e
  }) {
    let {
      key: n
    } = t;
    if (n === "ArrowDown") return t.metaKey ? "last" : 1;
    if (n === "ArrowUp") return t.metaKey ? "first" : -1;
    if (n === "PageDown") return Rw;
    if (n === "PageUp") return -Rw;
    let i = e && t.ctrlKey && !t.metaKey && !t.altKey && !t.shiftKey;
    if (i && n === "n") return 1;
    if (i && n === "p") return -1;
  }
  function Rn(t) {
    return {
      "data-open": t ? "" : void 0,
      "data-closed": t ? void 0 : ""
    };
  }
  function Nl(t) {
    return t.replace(/[\s%]/g, encodeURIComponent);
  }
  Ve();
  Ve();
  function UD(t, e) {
    let {
        x: n,
        y: i
      } = t,
      {
        borders: l
      } = e,
      r = n >= l.left && n < e.width - l.right && i >= l.top && i < e.height - l.bottom,
      o = n >= e.clientLeft && n < e.clientLeft + e.clientWidth && i >= e.clientTop && i < e.clientTop + e.clientHeight;
    return r && !o;
  }
  function Lw(t, e) {
    if (!(e instanceof Element)) return !1;
    let n = e.ownerDocument;
    if (e === n.documentElement) return t.clientX >= e.clientWidth || t.clientY >= e.clientHeight;
    if (e.clientWidth === 0 && e.clientHeight === 0) return !1;
    let i = e.getBoundingClientRect(),
      l = getComputedStyle(e);
    return UD({
      x: t.clientX - i.left,
      y: t.clientY - i.top
    }, {
      width: i.width,
      height: i.height,
      clientLeft: e.clientLeft,
      clientTop: e.clientTop,
      clientWidth: e.clientWidth,
      clientHeight: e.clientHeight,
      borders: {
        top: parseFloat(l.borderTopWidth) || 0,
        right: parseFloat(l.borderRightWidth) || 0,
        bottom: parseFloat(l.borderBottomWidth) || 0,
        left: parseFloat(l.borderLeftWidth) || 0
      }
    });
  }
  var Yt = globalThis[Symbol.for("ui-sdk.layers@2")] ??= {
    stack: [],
    listening: new Map()
  };
  function Uw() {
    return Yt.persistent ??= new Set();
  }
  function Ip(t) {
    for (let e of Uw()) if (Nn(e, t)) return !0;
    return !1;
  }
  function qw() {
    return [...Uw()].filter(t => t.isConnected);
  }
  function kw() {
    return Yt.pushed ?? 0;
  }
  function Bw(t) {
    return Pr().some(e => (e.order ?? 0) > t);
  }
  function Pr() {
    return Yt.stack.filter(t => t.active());
  }
  function es() {
    return Pr();
  }
  function Vw() {
    return Yt.escapeAt ?? -1 / 0;
  }
  function ts(t, e, n) {
    return Yw(t, Sa(e), n);
  }
  function Yw(t, e, n) {
    return e.some(i => t.contains(i, n)) ? !0 : Pr().some(i => i.parent === t && Yw(i, e, n));
  }
  function qD(t, e) {
    let n = !1,
      i,
      l;
    function r(s, d, y) {
      let S = [],
        O = !1;
      if (Ip(d)) return {
        dismissed: S,
        consume: O
      };
      for (let h of [...Yt.stack].reverse()) if (h.active()) {
        if (ts(h, d, s) || (h.modal !== !1 && (O = !0), S.push(h), h.shield)) break;
      } else if (h.exiting?.()) {
        if (ts(h, d, s)) break;
        if (h.modal === !1) continue;
        h.overBackdrop?.(y.x, y.y) && (O = !0);
        break;
      }
      return {
        dismissed: S,
        consume: O
      };
    }
    function o(s, d, y) {
      let {
        dismissed: S,
        consume: O
      } = r(s, d, y);
      for (let h of S) h.onOutsidePress?.(s);
      return O;
    }
    let a = W(e, "pointerdown", s => {
        n = !1;
        let d = s.composedPath()[0];
        if (s.pointerType === "touch") {
          i = {
            x: s.clientX,
            y: s.clientY,
            target: d
          };
          return;
        }
        if (i = void 0, l = void 0, Lw(s, d)) return;
        let y = {
            x: s.clientX,
            y: s.clientY
          },
          {
            dismissed: S,
            consume: O
          } = r(s, d, y);
        if (S[0]?.outsidePress === "click") {
          if (s.button !== 0) return;
          l = {
            layer: S[0],
            target: d,
            point: y
          }, O && (s.preventDefault(), n = !0);
          return;
        }
        O && (s.preventDefault(), n = !0);
        for (let h of S) h.onOutsidePress?.(s);
      }, {
        capture: !0
      }),
      u = W(e, "pointerup", s => {
        let d = l;
        l = void 0, !(!d || !d.layer.active()) && (ts(d.layer, s.composedPath()[0], s) || o(s, d.target, d.point));
      }, {
        capture: !0
      }),
      c = W(e, "click", s => {
        if (n) {
          n = !1, s.preventDefault(), s.stopPropagation();
          return;
        }
        if (!i) return;
        let d = i;
        i = void 0, !(Math.hypot(s.clientX - d.x, s.clientY - d.y) > 10) && o(s, d.target, {
          x: d.x,
          y: d.y
        }) && (s.preventDefault(), s.stopPropagation());
      }, {
        capture: !0
      }),
      f = W(t, "keydown", s => {
        if (s.key !== "Escape" || s.defaultPrevented || Vi(s)) return;
        let d = Pr().filter(y => Gw(y) === t).at(-1);
        d?.onEscape && (Yt.escapeAt = performance.now()), d?.onEscape?.(s);
      }),
      p = W(e, "blur", s => {
        for (let d of Pr().reverse()) d.onBlur?.(s);
      });
    return () => {
      if (a(), u(), f(), p(), !n) return c();
      let s = () => (c(), d(), y()),
        d = W(e, "pointerdown", s, {
          capture: !0
        }),
        y = W(e, "click", s, {
          capture: !0
        });
    };
  }
  function Wp(t, e) {
    return ts(t, e);
  }
  function Ir(t) {
    let e = Sa(t);
    return Pr().reverse().find(n => e.some(i => n.contains(i)));
  }
  function jw(t) {
    Yt.closed = t, setTimeout(() => {
      Yt.closed === t && (Yt.closed = void 0);
    });
  }
  function Xw() {
    return Yt.closed;
  }
  function Hw() {
    et && (Yt.stack.map(t => ({
      component: t.component ?? "popup",
      id: t.id ?? "",
      modal: t.modal,
      blocking: !!t.blocking,
      el: t.el
    })), void 0);
  }
  function kD(t) {
    let e = t.defaultView;
    if (!e) return () => {};
    let n = Yt.listening.get(t);
    n || Yt.listening.set(t, n = {
      layers: 0,
      stop: qD(t, e)
    });
    let i = n;
    return i.layers++, () => {
      --i.layers > 0 || (Yt.listening.delete(t), i.stop());
    };
  }
  function Gw(t) {
    return t.el?.ownerDocument ?? document;
  }
  function Kw(t) {
    Yt.pushed = (Yt.pushed ?? 0) + 1, t.order = Yt.pushed, Yt.stack.push(t);
    let e = kD(Gw(t));
    Hw();
    let n = !1;
    return () => {
      if (n) return;
      n = !0;
      let i = Yt.stack.indexOf(t);
      i !== -1 && Yt.stack.splice(i, 1), e(), Hw();
    };
  }
  Ve();
  sn();
  Bi();
  var _n = globalThis[Symbol.for("ui-sdk.modal@2")] ??= {
    holders: new WeakMap(),
    thaw: new WeakMap(),
    inert: new WeakMap()
  };
  function Fw(t = document, e) {
    let n = {},
      i = _n.holders.get(t);
    i || _n.holders.set(t, i = new Set()), i.size || _n.thaw.set(t, VD(t)), i.add(n);
    let l = e && Qc() ? ZD(e) : void 0;
    return () => {
      i.delete(n) && (l?.(), !i.size && (_n.thaw.get(t)?.(), _n.thaw.delete(t)));
    };
  }
  function BD({
    scrollbar: t,
    gutter: e,
    padding: n
  }) {
    let i = {
      overflow: "hidden",
      "scroll-behavior": "auto"
    };
    return t > 0 && (e ? i["scrollbar-gutter"] = "stable" : i["padding-right"] = "".concat(n + t, "px")), i;
  }
  function VD(t) {
    let {
        scroller: e,
        gutter: n,
        padding: i
      } = ns.get(t) ?? Pw(t),
      l = BD({
        scrollbar: n,
        gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
        padding: i
      }),
      r = Object.entries(l).map(([o, a]) => ki(e, o, a));
    return r.push(ki(t.documentElement, "--scrollbar-width", "".concat(Math.max(0, n), "px"))), () => r.forEach(o => o());
  }
  var ns = new WeakMap();
  function Jw(t) {
    ns.has(t) || (ns.set(t, Pw(t)), setTimeout(() => ns.delete(t)));
  }
  function Pw(t) {
    let e = t.defaultView ?? window,
      n = YD(t, e),
      i = e.getComputedStyle(n);
    return {
      scroller: n,
      gutter: jD(n, t, e, i),
      padding: parseFloat(i.paddingRight) || 0
    };
  }
  function YD(t, e) {
    let {
      body: n,
      documentElement: i
    } = t;
    return !n || e.getComputedStyle(i).overflowY === "visible" ? i : /auto|scroll/.test(e.getComputedStyle(n).overflowY) ? n : i;
  }
  function jD(t, e, n, i) {
    if (t === e.documentElement) return n.innerWidth - t.clientWidth;
    let l = (parseFloat(i.borderLeftWidth) || 0) + (parseFloat(i.borderRightWidth) || 0);
    return t.offsetWidth - t.clientWidth - l;
  }
  function XD(t, e) {
    let n = e.getComputedStyle(t),
      i = /auto|scroll/.test(n.overflowY) && t.scrollHeight > t.clientHeight,
      l = /auto|scroll/.test(n.overflowX) && t.scrollWidth > t.clientWidth;
    return i || l;
  }
  function GD(t, e) {
    let {
      body: n,
      documentElement: i
    } = t.ownerDocument;
    for (let l = t; l && l !== n && l !== i; l = l.parentElement) if (XD(l, e)) return !0;
    return !1;
  }
  function KD(t) {
    return t.fingers > 1 || t.zoomed ? "browser" : t.scroller || t.slider || t.selecting ? "element" : "page";
  }
  var QD = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
  function ZD(t) {
    let e = t.ownerDocument,
      n = e.defaultView ?? window;
    xl(e, "ui-sdk-scroll-guard", QD);
    let i = !t.hasAttribute("data-scroll-guard");
    i && t.setAttribute("data-scroll-guard", "");
    let l = "browser",
      r = W(e, "touchstart", a => {
        let u = a.target instanceof Element ? a.target : null;
        l = KD({
          fingers: a.touches.length,
          zoomed: (n.visualViewport?.scale ?? 1) !== 1,
          scroller: !!u && GD(u, n),
          slider: !!u?.closest('input[type="range"]'),
          selecting: e.getSelection()?.type === "Range"
        });
      }, {
        capture: !0,
        passive: !0
      }),
      o = W(e, "touchmove", a => {
        l === "page" && a.cancelable && a.preventDefault();
      }, {
        passive: !1
      });
    return () => {
      r(), o(), i && t.removeAttribute("data-scroll-guard");
    };
  }
  var FD = '[aria-live]:not([aria-live="off"]),[role="status"],[role="alert"],[role="log"],output';
  function Qw(t) {
    let e = t.parentNode;
    return e instanceof ShadowRoot ? e.host : e;
  }
  function Zw(t) {
    let e = t[0]?.ownerDocument ?? document,
      n = [...t, ...Array.from(e.querySelectorAll(FD)), ...qw()],
      i = n.filter(o => !n.some(a => a !== o && a.contains(o))),
      l = new Set();
    for (let o of i) for (let a = o; a; a = Qw(a)) l.add(a);
    let r = [];
    for (let o of i) for (let a = o; a && a !== e.body; a = Qw(a)) for (let u of Array.from(a.parentNode?.children ?? [])) {
      if (l.has(u) || !(u instanceof HTMLElement)) continue;
      let c = _n.inert.get(u) ?? (u.inert ? 1 / 0 : 0);
      c === 0 && (u.inert = !0), c !== 1 / 0 && _n.inert.set(u, c + 1), r.push(u);
    }
    return () => {
      for (let o of r) {
        let a = _n.inert.get(o);
        a !== void 0 && (a <= 1 ? (o.inert = !1, _n.inert.delete(o)) : _n.inert.set(o, a - 1));
      }
    };
  }
  function Iw(t) {
    let e = t,
      n = Zw(e),
      i = !1,
      l = r => {
        let o = n;
        e = r, n = Zw(r), o();
      };
    return Object.assign(() => {
      i || (i = !0, n());
    }, {
      keep(r) {
        return i ? () => {} : (l([...e, r]), () => {
          i || l(e.filter(o => o !== r));
        });
      }
    });
  }
  sn();
  Bi();
  var $n = {
      tab: "close",
      blur: "always",
      outsidePress: "pointerdown",
      shield: !1,
      keepTrigger: !0,
      focusOnMount: !1,
      dismissOnFocusLoss: !0,
      closeWatcher: !1,
      blocking: !1,
      movesFocus: !0
    },
    Ww = t => t.trapFocus ? "trap" : "flow",
    JD = {
      menu: $n,
      select: $n,
      combobox: {
        ...$n,
        tab: "native"
      },
      popover: {
        ...$n,
        tab: Ww,
        blur: "iframe"
      },
      dialog: {
        ...$n,
        tab: Ww,
        blur: "never",
        outsidePress: "click",
        shield: !0,
        keepTrigger: !1,
        focusOnMount: !0,
        dismissOnFocusLoss: !1,
        closeWatcher: !0,
        blocking: t => t.inertAndLock
      },
      tooltip: {
        ...$n,
        tab: "native",
        movesFocus: !1
      },
      hoverCard: {
        ...$n,
        tab: "flow"
      },
      navigationMenu: {
        ...$n,
        tab: "flow",
        blur: "never"
      }
    };
  function $w(t, e) {
    let n = {
      ...JD[t]
    };
    for (let i of Object.keys($n)) {
      let l = e[i];
      l !== void 0 && Object.assign(n, {
        [i]: l
      });
    }
    return n;
  }
  var tE = () => globalThis[Symbol.for("ui-sdk.popup-elements@1")] ??= new WeakMap();
  function Ki(t) {
    let e = tE();
    e.set(t, (e.get(t) ?? 0) + 1);
    let n = !1;
    return () => {
      if (n) return;
      n = !0;
      let i = (e.get(t) ?? 1) - 1;
      i > 0 ? e.set(t, i) : e.delete(t);
    };
  }
  function eE(t) {
    let e = tE();
    for (let n = t; n; n = n.parentNode ?? n.host ?? null) if (e.has(n)) return !0;
    return !1;
  }
  function is(t, e, n = "[data-slot=\"".concat(t.getAttribute("data-slot"), "\"]")) {
    return e.target.closest(n) === t;
  }
  var ls = new WeakMap();
  function wa(t, e) {
    ls.get(t)?.();
    let n = t.getAnimations?.().every(o => !nE(o));
    if (t.setAttribute("data-starting-style", ""), n) for (let o of t.getAnimations()) nE(o) && o.finish();
    let i,
      l,
      r = requestAnimationFrame(() => l = setTimeout(() => {
        t.removeAttribute("data-starting-style"), e && (i = rE(t, e));
      }));
    return () => {
      cancelAnimationFrame(r), clearTimeout(l), i?.(), t.removeAttribute("data-starting-style");
    };
  }
  var nE = t => "transitionProperty" in t;
  function iE(t) {
    return t.split(",").map(e => {
      let n = parseFloat(e);
      return e.trim().endsWith("ms") ? n / 1e3 : n;
    });
  }
  function PD(t) {
    return Math.max(lE(getComputedStyle(t)), lE(getComputedStyle(t, "::backdrop")));
  }
  function lE(t) {
    let e = (n, i, l = "1") => {
      let r = iE(n),
        o = iE(i),
        a = l.split(",").map(u => u.trim() === "infinite" ? 1 : parseFloat(u) || 1);
      return r.map((u, c) => (u * (a[c % a.length] ?? 1) + (o[c % o.length] ?? 0)) * 1e3);
    };
    return Math.max(0, ...e(t.transitionDuration, t.transitionDelay), ...e(t.animationDuration, t.animationDelay, t.animationIterationCount));
  }
  function ID(t) {
    let e = 0;
    for (let n of t) {
      let i = n.effect?.getComputedTiming(),
        l = Number(i?.endTime);
      !i || !Number.isFinite(l) || (e = Math.max(e, l - (Number(i.localTime) || 0)));
    }
    return e;
  }
  function rE(t, e) {
    let n = !1,
      i = t.getAnimations({
        subtree: !0
      }),
      l = () => {
        n || (n = !0, clearTimeout(r), e());
      },
      r = i.length ? setTimeout(l, Math.max(PD(t), ID(i)) + 50) : void 0;
    return i.length ? Promise.allSettled(i.map(o => o.finished)).then(l) : rS(l), () => {
      n = !0, clearTimeout(r);
    };
  }
  function $p(t, e) {
    t.toggleAttribute("data-open", e), t.toggleAttribute("data-closed", !e);
  }
  function oE(t, e) {
    ls.get(t)?.(), t.removeAttribute("data-starting-style"), t.setAttribute("data-ending-style", ""), t.inert = !0;
    let n = 0,
      i = () => {
        cancelAnimationFrame(n), ls.delete(t), t.removeAttribute("data-ending-style"), t.inert = !1;
      },
      l = !1,
      r = rE(t, () => {
        if (!l) return i(), e();
        ls.set(t, i), n = requestAnimationFrame(() => {
          n = requestAnimationFrame(i);
        }), e();
      });
    return l = !0, () => {
      r(), i();
    };
  }
  var WD = ["a[href]", "area[href]", "button", "input:not([type='hidden'])", "select", "textarea", "iframe", "summary", "audio[controls]", "video[controls]", "[contenteditable]:not([contenteditable='false'])", "[tabindex]"].join(",");
  function Ea(t) {
    return !(t instanceof HTMLElement) || t.tabIndex < 0 || t.matches(":disabled") || t.closest("[inert]") || (t.checked ? [] : th(t)).some(n => n.checked && Ea(n)) ? !1 : typeof t.checkVisibility == "function" ? t.checkVisibility({
      visibilityProperty: !0
    }) : t.getClientRects().length > 0 && getComputedStyle(t).visibility !== "hidden";
  }
  function th(t) {
    return !(t instanceof HTMLInputElement) || t.type !== "radio" || !t.name ? [] : (t.form ? Array.from(t.form.elements) : Array.from(t.getRootNode().querySelectorAll("input[name=\"".concat(CSS.escape(t.name), "\"]")))).filter(n => n instanceof HTMLInputElement && n.type === "radio" && n.name === t.name && n.form === t.form);
  }
  function ti(t) {
    return Array.from(t.querySelectorAll(WD)).filter(Ea);
  }
  function aE(t, e) {
    let n = i => {
      for (let l = i; l && l !== e; l = l.parentElement) if (l.assignedSlot) return !0;
      return !1;
    };
    return t.filter(i => i.tabIndex > 0 && !n(i)).sort((i, l) => i.tabIndex - l.tabIndex);
  }
  function uE(t, e) {
    let n = t.ownerDocument ?? document;
    return ti(n.body).find(i => !i.contains(t) && !e?.contains(i) && cn(t, i));
  }
  function pE(t) {
    return {
      consumeOutsidePress: t === !0 || t === "pointer",
      trapFocus: t === !0 || t === "trap-focus",
      inertAndLock: t === !0
    };
  }
  var $D = {
      mouse: "pointer",
      pen: "pointer",
      touch: "touch",
      keyboard: "keyboard",
      virtual: "keyboard",
      programmatic: "imperative",
      agent: "imperative"
    },
    os = t => t ? $D[Zr(t)] : "imperative";
  function t3(t) {
    return t === "initial" || t === "hover" ? "none" : t === "touch" ? "popup" : "auto";
  }
  function e3(t) {
    return t.focusable && !t.consumed ? !1 : t.type === "pointerdown" ? "later" : !0;
  }
  function cE(t, e) {
    for (let n of t) {
      let i = n();
      if (i && e(i)) return i;
    }
  }
  function nh(t, e, n) {
    jr(t, e, (i, l) => "open" in i && i.open !== l.open ? n(!!i.open, l) : void 0);
  }
  function hE(t, e, n, i = "") {
    let l = t.trigger == null || t.trigger === i,
      r = t.open && l;
    return {
      id: l ? "".concat(e, "-trigger") : void 0,
      "aria-haspopup": n,
      "aria-expanded": String(r),
      "aria-controls": l && t.mounted ? "".concat(e, "-content") : void 0,
      ...Rn(r)
    };
  }
  function gE(t) {
    let e = t.disabled && t.focusableWhenDisabled;
    return {
      disabled: t.disabled && !e ? "" : void 0,
      "aria-disabled": e ? "true" : void 0,
      "data-disabled": t.disabled ? "" : void 0
    };
  }
  function as(t, e) {
    return {
      id: "".concat(e, "-content"),
      tabindex: "-1",
      hidden: t.mounted ? void 0 : "",
      ...Rn(t.open)
    };
  }
  var n3 = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
  function i3(t, e) {
    return typeof t == "function" ? t() ?? void 0 : typeof t == "string" ? e.querySelector(t) ?? void 0 : t;
  }
  function rs(t) {
    return t.isConnected && !t.closest("[inert]");
  }
  function l3() {
    let t = xe();
    return !t || t === t.ownerDocument.body || !rs(t) || t.checkVisibility?.() === !1;
  }
  function eh(t, e) {
    return t.x < e.left || t.x > e.right || t.y < e.top || t.y > e.bottom;
  }
  function sE(t) {
    return t.getRootNode().activeElement;
  }
  var fE = () => globalThis[Symbol.for("ui-sdk.popover-reset@2")] ??= new WeakMap();
  function ih(t, e) {
    let n = fE().get(t);
    n || fE().set(t, n = {
      selectors: new Set(),
      css: ""
    });
    let i = n.selectors;
    e.every(l => i.has(l)) || (e.forEach(l => i.add(l)), n.css = "@layer ui-sdk { :where(".concat([...i].map(l => "".concat(l, "[popover]")).join(", "), ") { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }")), n.css && xl(t, "ui-sdk-popover-reset", n.css);
  }
  var dE = new WeakSet();
  function vE(t) {
    !zt || dE.has(t) || (dE.add(t), Xr(() => {
      ih(document, t), zc(document);
    }));
  }
  function r3(t) {
    let e = globalThis.CloseWatcher;
    if (!e || !/Android/.test(navigator.userAgent)) return;
    let n;
    try {
      n = new e();
    } catch {
      return;
    }
    return n.addEventListener("close", i => {
      performance.now() - Vw() < 100 || t(i);
    }), () => n?.destroy();
  }
  var mE = new WeakMap();
  function yE(t) {
    let e = $w(t.preset, t),
      n = () => typeof e.tab == "function" ? e.tab(t.modal()) : e.tab,
      {
        store: i
      } = t,
      l,
      r,
      o,
      a,
      u,
      c,
      f = i.get().open ? "initial" : "imperative",
      p = e.focusOnMount && i.get().open,
      s = !1,
      d = !1,
      y = !0,
      S,
      O = i.get().open,
      h = () => {},
      m = [],
      g = t.returnTrigger ?? t.trigger,
      v,
      E,
      D,
      z,
      T = (x, q) => t.onOpenChangeComplete?.(x, q),
      N = x => x || !!r?.el && zt;
    nh({
      store: i
    }, ["mounted"], x => N(x) === x ? {
      mounted: x
    } : void 0);
    let M = i.get().open;
    i.subscribe(() => {
      let {
        open: x
      } = i.get();
      if (x === M) return;
      if (M = x, x) {
        if (z?.(!0), t.onOpenChange?.(!0), a?.(), a = void 0, r) for (let lt of [r.el, r.backdrop]) lt && $p(lt, !0);
        p = !0, s = !0, y = !0;
        let yt = zt ? xe() : null;
        S = yt && yt !== yt.ownerDocument.body ? yt : void 0, O = f === "imperative";
        let Qt = S && Ir(S),
          dn = Qt ? void 0 : Xw();
        h = Qt?.returnTarget ?? (() => dn);
        let j = !!r;
        i.set({
          mounted: !0
        }), l ? (j && nt(), G()) : zt || (s = !1, T(!0));
        return;
      }
      let q = e.movesFocus && y;
      y = !0, p = !1, s = !1, f = "imperative";
      let Y = z?.(!1),
        R = r?.el;
      o && jw(Q());
      let b = h;
      if (!R || !zt) {
        t.onOpenChange?.(!1, Y), i.set({
          mounted: !1
        }), T(!1, Y);
        return;
      }
      let A = xe(),
        w = t.trigger(),
        C = !A || A === R.ownerDocument.body || Nn(R, A) || !!o && Wp(o, A) && !(w && Nn(w, A));
      t.onOpenChange?.(!1, Y), l?.config.onClose?.();
      let _ = kw(),
        H = [R, ...(r?.backdrop ? [r.backdrop] : [])],
        B = H.length,
        X = H.map(yt => ($p(yt, !1), oE(yt, () => {
          --B > 0 || (a = void 0, i.set({
            mounted: !1
          }), nt(), T(!1, Y));
        })));
      if (a = () => X.forEach(yt => yt()), u?.(), u = void 0, c?.(), c = void 0, !q || !C) return;
      if (q === !0) return P(R, b);
      if (q === "unless-moved") {
        queueMicrotask(() => {
          let yt = xe();
          !(yt && yt !== R.ownerDocument.body && !Nn(R, yt)) && !Bw(_) && P(R, b);
        });
        return;
      }
      let I = () => {
          st(), clearTimeout(ft), setTimeout(() => {
            let yt = xe();
            (!yt || yt === R.ownerDocument.body) && P(R, b);
          });
        },
        st = W(window, "pointerup", I, {
          capture: !0
        }),
        ft = setTimeout(I, 1e3);
    });
    function V(x, q, Y = h) {
      let R = () => Y(q);
      return O ? [() => S, R, g, () => J(x), t.trigger] : [g, () => S, R, () => J(x), t.trigger];
    }
    let F = !1;
    function Q(x = rs) {
      if (!F) {
        F = !0;
        try {
          return cE(V(r?.el, x), x);
        } finally {
          F = !1;
        }
      }
    }
    function J(x) {
      let q = m[0]?.node;
      if (q?.isConnected && !x?.contains(q)) {
        for (let H of [...m.slice(1).map(B => B.node), q.ownerDocument.body]) {
          let B = ti(H).filter(I => !x?.contains(I)),
            X = B.find(I => cn(q, I) && !q.contains(I)) ?? B.filter(I => cn(I, q)).pop();
          if (X) return X;
        }
        return;
      }
      let Y = m.findIndex((H, B) => !H.node.isConnected && m[B + 1]?.node.isConnected);
      if (Y === -1) return;
      let {
          next: R,
          previous: b
        } = m[Y],
        A = m[Y + 1].node,
        w = H => !!H?.isConnected && H.parentNode === A,
        C = (H, B) => H.contains(B) || cn(H, B),
        _ = w(R) ? H => C(R, H) : w(b) ? H => cn(b, H) && !b.contains(H) : H => C(A, H);
      for (let {
        node: H
      } of m.slice(Y + 1)) {
        let B = ti(H).filter(st => !x?.contains(st)),
          X = w(b) ? B.filter(st => !C(b, st) || b.contains(st)).pop() : void 0,
          I = B.find(_) ?? X ?? B[0];
        if (I) return I;
      }
    }
    function P(x, q) {
      let Y = t.finalFocus?.() ?? "trigger";
      if (Y === "none") return;
      let R = A => !rs(A) || x.contains(A) ? !1 : (iw(A), xe() === A),
        b = V(x, R, q);
      Y !== "trigger" && b.unshift(() => i3(Y, x.ownerDocument)), cE(b, R);
    }
    function K(x) {
      if (!p || !r || !i.get().open || !e.movesFocus) return;
      p = !1;
      let q = f === "initial" && e.focusOnMount ? "auto" : t3(f);
      if (q === "none") return;
      let Y = () => {
        if (!r || !i.get().open) return;
        let R = q === "popup" ? r.el : x?.();
        R && lw(R);
      };
      d ? requestAnimationFrame(Y) : Y();
    }
    function k(x, q) {
      let Y = [],
        R = t.trigger(),
        b = q.host?.() ?? x;
      if (f === "initial" && !S) {
        let j = xe();
        j && j !== j.ownerDocument.body && !Nn(x, j) && (S = j);
      }
      x.removeAttribute("hidden"), b.removeAttribute("hidden");
      let A = r?.backdrop;
      if (A) {
        let j = Z(A);
        Y.push(() => {
          j(), rt(A);
        });
      }
      if (!q.inline) {
        b.setAttribute("popover", "manual");
        try {
          b.showPopover();
        } catch {}
      }
      if (q.position && t.position) {
        let j = t.position(() => q.anchor?.() ?? t.trigger(), x, q.position);
        v = j.place, E = j.follow, Y.push(j, () => v = E = void 0), q.rendered && Y.push(q.rendered(j.follow));
      }
      !Fc() && !b.style.zIndex && (b.style.zIndex = "2147483000"), Y.push(wa(x, s ? () => {
        s = !1, T(!0);
      } : void 0)), Kc();
      let w = t.modal(),
        C = e.blur,
        _ = t.persistent?.() ?? [],
        H = (j, lt) => j === x && !!lt && "clientX" in lt && eh({
          x: lt.clientX,
          y: lt.clientY
        }, x.getBoundingClientRect()),
        B = g();
      (B || !R) && (m = []);
      for (let j = B ?? null; j && j !== x.ownerDocument.body; j = j.parentElement) m.push({
        node: j,
        next: j.nextElementSibling,
        previous: j.previousElementSibling
      });
      let X = {
        parent: t.parent?.() ?? (R && Ir(R)),
        active: () => i.get().open,
        exiting: () => !i.get().open && i.get().mounted,
        modal: w.consumeOutsidePress,
        blocking: typeof e.blocking == "function" ? e.blocking(w) : e.blocking,
        outsidePress: e.outsidePress,
        shield: e.shield,
        component: t.owner?.component,
        id: t.owner?.id,
        el: x,
        contains: (j, lt) => x.contains(j) && !H(j, lt) || _.some(Wt => Wt.contains(j)) || (t.contains ? t.contains(j, lt) : !!t.trigger()?.contains(j)),
        overBackdrop: (j, lt) => !!r?.backdrop && !eh({
          x: j,
          y: lt
        }, r.backdrop.getBoundingClientRect()) && eh({
          x: j,
          y: lt
        }, x.getBoundingClientRect()),
        returnTarget: Q,
        onOutsidePress: j => {
          let lt = j.composedPath()[0];
          t.close("outside-press", {
            event: j,
            focus: e3({
              type: j.type,
              focusable: !!lt?.closest?.(n3),
              consumed: w.consumeOutsidePress
            })
          });
        },
        onEscape: j => {
          j.preventDefault(), t.onEscape ? t.onEscape(j) : t.close("escape-key", {
            event: j,
            focus: !0
          });
        },
        onBlur: C === "never" ? void 0 : C === "always" ? j => t.close("window-blur", {
          event: j,
          focus: !1
        }) : j => setTimeout(() => {
          let lt = sE(x) ?? x.ownerDocument.activeElement;
          lt?.tagName === "IFRAME" && !x.contains(lt) && t.close("focus-out", {
            event: j,
            focus: !1
          });
        })
      };
      o = X, mE.set(X, [x, ...(A ? [A] : [])]), Y.push(Kw(X));
      for (let j of [t.onShow, q.onShow]) {
        let lt = j?.(X);
        lt && Y.push(lt);
      }
      let I,
        st,
        ft,
        yt = () => {
          let j = [x, ...(r?.backdrop ? [r.backdrop] : []), ..._];
          R && e.keepTrigger && j.push(R);
          for (let Wt of es()) for (let ao = Wt.parent; ao; ao = ao.parent) ao === X && j.push(...(mE.get(Wt) ?? []));
          I = Fw(x.ownerDocument, x);
          let lt = Iw(j);
          X.keep = lt.keep, u = st = lt;
        },
        Qt = () => {
          ft?.(), st?.(), I?.(), u === st && (u = void 0), st = I = X.keep = void 0;
        };
      w.inertAndLock && (ft = wS(() => {
        if (ft = void 0, !i.get().open) return;
        let j = xe();
        yt(), n() === "trap" && j && !rs(j) && (p = !0, K(q.initialFocus));
      })), D = () => {
        let j = t.modal();
        X.modal = j.consumeOutsidePress, X.blocking = typeof e.blocking == "function" ? e.blocking(j) : e.blocking, j.inertAndLock && !w.inertAndLock && i.get().open ? yt() : !j.inertAndLock && w.inertAndLock && Qt(), w = j;
      }, Y.push(Qt, () => D = void 0);
      for (let j = X.parent; j; j = j.parent) if (j.keep) for (let lt of [x, ...(A ? [A] : [])]) Y.push(j.keep(lt));
      if (n() === "flow" && e.dismissOnFocusLoss) {
        let j;
        Y.push(W(x.ownerDocument, "mousedown", lt => {
          j = lt, setTimeout(() => {
            j === lt && (j = void 0);
          });
        }, {
          capture: !0
        }), W(x.ownerDocument, "focusin", lt => {
          let Wt = sE(x) ?? lt.target;
          !i.get().open || Wp(X, Wt) || j && X.contains(Wt, j) || t.close("focus-out", {
            event: lt,
            focus: !1
          });
        }));
      }
      if (e.closeWatcher) {
        let j = r3(lt => t.close("back", {
          event: lt,
          focus: !0
        }));
        j && (c = j, Y.push(() => {
          j(), c === j && (c = void 0);
        }));
      }
      let dn = j => {
        let lt = j.target,
          Wt = j.submitter;
        (Wt?.getAttribute("formmethod") ?? lt.getAttribute("method"))?.toLowerCase() !== "dialog" || Ir(lt) !== X || (j.preventDefault(), t.close("close-press", {
          event: j,
          focus: !0,
          returnValue: Wt?.value || void 0
        }));
      };
      return x.addEventListener("submit", dn), Y.push(() => x.removeEventListener("submit", dn)), i.get().open && !p && n() === "trap" && l3() && (p = !0), queueMicrotask(() => K(q.initialFocus)), () => {
        if (Y.forEach(j => j()), o === X && (o = void 0), !i.get().mounted && !q.inline) try {
          b.hidePopover();
        } catch {}
      };
    }
    function G() {
      if (!l || r) return;
      let {
        el: x,
        config: q
      } = l;
      r = {
        el: x,
        cleanup: () => {},
        backdrop: q.backdrop?.()
      }, r.cleanup = k(x, q);
    }
    function Z(x) {
      x.removeAttribute("hidden"), x.setAttribute("popover", "manual");
      try {
        x.showPopover();
      } catch {}
      return !Fc() && !x.style.zIndex && (x.style.zIndex = "2147483000"), wa(x);
    }
    function rt(x) {
      if (!i.get().mounted) try {
        x.hidePopover();
      } catch {}
    }
    function nt() {
      if (!r) return;
      let {
        cleanup: x
      } = r;
      r = void 0, x();
    }
    function L(x) {
      let q = r?.el;
      if (x.key !== "Tab" || !q) return;
      let Y = n();
      if (Y === "native") return;
      if (Y === "close") return t.close("focus-out", {
        event: x,
        focus: !1
      });
      let R = ti(q),
        b = R[0],
        A = R.at(-1),
        w = xe(),
        C = !b || w === b || w === q,
        _ = !A || w === A,
        H = Y === "trap" ? aE(R, q) : [];
      if (H.length) {
        let X = [...H, ...R.filter(dn => !H.includes(dn))],
          I = X.indexOf(w),
          st = w === q ? X.at(x.shiftKey ? -1 : 0) : X.at((I + (x.shiftKey ? -1 : 1)) % X.length),
          ft = H.includes(w) || !!st && H.includes(st),
          yt = w?.shadowRoot,
          Qt = !x.shiftKey && !!yt && ti(yt).length > 0;
        if (w !== q && (I < 0 || !ft || Qt)) return;
        x.preventDefault(), st?.focus({
          preventScroll: !0
        });
        return;
      }
      if (Y === "trap") {
        if (x.shiftKey ? C : _) {
          x.preventDefault(), ((x.shiftKey ? A : b) ?? q).focus({
            preventScroll: !0
          });
          return;
        }
        let X = R.indexOf(w),
          I = X < 0 ? void 0 : R[X + (x.shiftKey ? -1 : 1)],
          st = I && !I.checked ? th(I) : [];
        st.some(ft => ft.checked) && !st.includes(w) && (x.preventDefault(), I?.focus({
          preventScroll: !0
        }));
        return;
      }
      let B = t.trigger();
      if (B) {
        if (x.shiftKey && C) x.preventDefault(), B.focus({
          preventScroll: !0
        });else if (!x.shiftKey && _) {
          let X = uE(B, q);
          if (!X) return;
          x.preventDefault(), X.focus();
        }
      }
    }
    return {
      bind(x, q = {}) {
        let Y = !1,
          R = Ki(x),
          b = () => {
            l = {
              el: x,
              config: q
            }, i.get().mounted && (r && r.el !== x && nt(), G());
          };
        return x.isConnected ? b() : queueMicrotask(() => {
          !Y && x.isConnected && b();
        }), () => {
          Y = !0, R(), l?.el === x && (l = void 0, r?.el === x && nt());
        };
      },
      keydown: L,
      triggerKeydown(x) {
        let q = r?.el;
        x.key !== "Tab" || x.shiftKey || !q || !i.get().open || n() === "flow" && (x.preventDefault(), (ti(q)[0] ?? q).focus({
          preventScroll: !0
        }));
      },
      opening(x, q) {
        f = x, d = q?.type === "pointerdown";
      },
      opener: () => f,
      observe(x) {
        z = x;
      },
      requestClose: (x, q) => t.close(x, {
        event: q,
        focus: !0
      }),
      returnFocus(x) {
        y = x;
      },
      initialFocus: K,
      place: () => v?.(),
      checkPlacement: () => E?.(),
      updateModal: () => D?.(),
      layer: () => o,
      element: () => r?.el,
      mountedAs: N,
      backdrop(x) {
        if (!r || r.backdrop === x) return () => {};
        let {
            el: q
          } = r,
          Y = l?.config.host?.() ?? q;
        r.backdrop = x;
        let R = Z(x),
          b = xe();
        try {
          Y.hidePopover(), Y.showPopover();
        } catch {}
        b && b !== xe() && b.focus({
          preventScroll: !0
        });
        let A = o?.keep?.(x);
        return () => {
          A?.(), R(), r?.backdrop === x && (r.backdrop = void 0), rt(x);
        };
      }
    };
  }
  var bE = new Map();
  function lh(t, {
    maxLabels: e,
    getMoreLabel: n = i => "".concat(i, " more")
  } = {}) {
    if (e === void 0) return t.join(", ");
    let i = t.length > e ? [...t.slice(0, e), n(t.length - e)] : t;
    if (typeof Intl.ListFormat != "function") return i.join(", ");
    let l = yw(),
      r = bE.get(l);
    return r || bE.set(l, r = new Intl.ListFormat(l, {
      type: "conjunction"
    })), r.format(i);
  }
  function Ta(t) {
    return Array.isArray(t) ? t : t == null ? [] : [t];
  }
  var o3 = (t, e) => Array.isArray(e) ? It(t.values, e) : t.value === e;
  function SE(t) {
    let {
        store: e,
        options: n,
        listbox: i,
        toKey: l,
        onDestroy: r
      } = t,
      o,
      a = !1,
      u = !1,
      c = [],
      f,
      p,
      s = !1;
    r(y), jr({
      store: e
    }, ["value", "initial"], (E, D, z) => {
      if (E.multiple === void 0 || E.multiple === D.multiple) return;
      let T = N => E.multiple ? Ta(N) : Array.isArray(N) ? N[0] ?? null : N;
      return {
        initial: T(D.initial),
        ...(z.value === void 0 && {
          value: T(D.value)
        })
      };
    });
    function d(E) {
      let D = n(),
        {
          itemToValue: z
        } = D,
        T = f?.value === E ? f : void 0,
        N = o?.restoring === T ? o : void 0;
      if (N && N.value === E && N.options === D) return N;
      if (N && N.itemToValue === z && o3(N, E)) return N.value = E, N.options = D, N;
      let M = [...Ta(E)],
        V = M.map((F, Q) => T?.keys.get(Q) ?? l(F));
      return o = {
        value: E,
        options: D,
        itemToValue: z,
        values: M,
        keys: V,
        set: new Set(V),
        restoring: T
      };
    }
    function y() {
      p?.(), p = f = void 0;
    }
    function S() {
      let E = f;
      if (!E) return;
      if (e.get().value !== E.value) return y();
      let D = [...Ta(E.value)],
        z = new Map(E.keys);
      for (let [N, M] of E.keys) {
        let V = i.valueOf(M);
        V !== void 0 && (D[N] = V, z.delete(N));
      }
      if (z.size === E.keys.size) return;
      let T = Array.isArray(E.value) ? D : D[0];
      z.size ? f = {
        value: T,
        keys: z
      } : y(), s = !0;
      try {
        e.set({
          value: T
        });
      } finally {
        s = !1;
      }
    }
    let O = () => d(e.get().value).values,
      h = () => d(e.get().value).keys;
    function m(E, D) {
      let z = n().isItemEqualToValue;
      return z && D !== void 0 ? O().some(T => z(D, T)) : d(e.get().value).set.has(E);
    }
    function g(E) {
      let D = n().itemToLabel;
      if (D) return D(E);
      let z = i.labelOf(l(E));
      return z !== void 0 ? z : typeof E == "string" ? E : l(E);
    }
    let v = () => h().filter(E => i.labelOf(E) === void 0);
    return {
      values: O,
      keys: h,
      keysOf: E => d(E).keys,
      isSelected: m,
      labelOf: g,
      labels() {
        let E = O().map(g);
        return (E.length !== c.length || E.some((D, z) => D !== c[z])) && (c = E), c;
      },
      queueLabels() {
        a || (a = !0, queueMicrotask(() => {
          a = !1, e.set({
            labels: i.labelsVersion()
          });
        }));
      },
      learn(E) {
        if (u || n().itemToLabel) return !1;
        u = !0;
        let D = new Set(v());
        if (!D.size) return !1;
        let z = E(D);
        for (let {
          value: T,
          label: N
        } of z) i.remember(l(T), N, T);
        return z.length > 0;
      },
      needsItems: E => v().length > 0 || E && h().length > 0,
      toggled(E, D) {
        return m(E, D) ? O().filter(z => l(z) !== E) : [...O(), D];
      },
      without: E => O().filter(D => l(D) !== E),
      empty: () => e.get().multiple ? [] : null,
      restore(E, D) {
        y();
        let z = [];
        try {
          z = JSON.parse(E);
        } catch {}
        let {
          multiple: T
        } = e.get();
        T || (z = z.slice(0, 1));
        let N = new Map(),
          M = z.map((J, P) => {
            let K = i.valueOf(J);
            return K === void 0 && N.set(P, J), K ?? J;
          }),
          V = T ? M : M[0] ?? null;
        if (!N.size) return D(V);
        let F = {
          value: V,
          keys: N
        };
        if (f = F, D(V), f !== F) return;
        let Q = e.get().value;
        if (!It(Q, V)) return y();
        f = {
          value: Q,
          keys: N
        }, p = e.subscribe(S);
      },
      stopRestoring: y,
      isFilling: () => s
    };
  }
