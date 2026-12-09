function tn(t, e) {
    let n = [...t.parts()].filter(i => i.slot === e && !!i.el?.isConnected);
    return mp(n).map(({
      el: i,
      key: l,
      props: r
    }) => ({
      el: i,
      key: l,
      props: r
    }));
  }
  var c3 = "Loading",
    s3 = 1e3,
    TE = new WeakSet(),
    uh = t => (TE.add(t), t),
    f3 = t => !!t && typeof t.then == "function" && !TE.has(t),
    d3 = Symbol("canceled action");
  function OE(t, e, n) {
    let i = o => {
        n.failed(o);
      },
      l = () => Al(e, n.done),
      r;
    try {
      r = t({
        source: e
      });
    } catch (o) {
      return i(o);
    }
    if (r !== d3) {
      if (!f3(r)) return l();
      n.pending(!0), r.then(() => {
        n.pending(!1), l();
      }, o => {
        n.pending(!1), i(o);
      });
    }
  }
  function AE(t, e) {
    let n = () => {
        let o = t.options().pendingAnnouncement ?? c3;
        Promise.resolve().then(() => (cs(), ah)).then(({
          announce: a
        }) => l && a(o), () => {});
      },
      i,
      l = !1,
      r = t.store.subscribe(() => {
        let o = e();
        o !== l && (l = o, clearTimeout(i), o && (i = setTimeout(n, s3)));
      });
    t.onDestroy(() => {
      l = !1, clearTimeout(i), r();
    });
  }
  function xE(t, e) {
    return uh(Promise.resolve({
      reason: t,
      source: Fr(t, e)
    }));
  }
  function ME(t) {
    let {
        popup: e,
        store: n,
        rules: i = {}
      } = t,
      l = "imperative",
      r = "trigger-press",
      o,
      a,
      u;
    e.observe(S => {
      let O = S ? void 0 : a ?? {
        reason: l,
        source: "programmatic"
      };
      if (a = void 0, !!O) return o?.resolve(O), o = void 0, O;
    }), t.onDestroy(() => {
      o?.resolve({
        reason: "unmount",
        source: "programmatic"
      }), o = void 0;
    });
    function c(S) {
      if (!o) {
        let O;
        o = {
          promise: uh(new Promise(m => O = m)),
          resolve: O
        };
      }
      if (S && !S.aborted) {
        let O = () => e.requestClose("imperative");
        S.addEventListener("abort", O, {
          once: !0
        }), o.promise.then(() => S.removeEventListener("abort", O));
      }
      return o.promise;
    }
    function f(S = {}, O) {
      return p(S, O).result;
    }
    function p(S, O) {
      let {
        event: h,
        signal: m
      } = S;
      if (m?.aborted) return {
        opened: !1,
        result: xE(l)
      };
      let g = S.reason ?? (h ? r : l),
        v = O ?? g,
        E = {
          ...S,
          reason: v,
          payloadReason: g
        },
        D = !1,
        z = (T = S.by ?? "imperative") => {
          u = S.anchor;
          let N = t.payload?.opening(S.trigger, S.payload, {
            reason: g,
            event: h
          });
          return e.opening(T, h), D = t.change(!0, {
            reason: v,
            event: h
          }), D || N?.(), D;
        };
      return n.get().open ? (e.opener() === "hover" && S.by !== "hover" && e.opening(S.by ?? "imperative", h), S.trigger === void 0 && t.payload?.reopening(S, {
        reason: g
      }) && S.anchor && (u = S.anchor), i.reopen?.(E, z), {
        opened: D,
        result: c(m)
      }) : (i.open ? i.open(E, z) : z(), {
        opened: D,
        result: D ? c(m) : xE(v, h)
      });
    }
    function s(S = {}) {
      if (!n.get().open) return !1;
      let {
          event: O,
          returnValue: h
        } = S,
        m = S.reason ?? l;
      if (t.dismissal && !t.dismissal.allows(m, O)) return !1;
      let g = !1,
        v = () => {
          a = {
            reason: m,
            source: Fr(m, O),
            returnValue: h
          }, e.returnFocus(S.focus ?? t.returnFocus ?? !0);
          let E = t.change(!1, {
            reason: m,
            event: O,
            ...(h !== void 0 && {
              returnValue: h
            })
          });
          return E || (e.returnFocus(!0), a = void 0), g = E, E;
        };
      return i.close ? i.close({
        ...S,
        reason: m
      }, v) : v(), g;
    }
    function d({
      trigger: S,
      payload: O,
      anchor: h,
      reason: m,
      event: g
    }) {
      u = h, t.payload?.handOver(S, O, {
        reason: m,
        event: g
      });
    }
    let y = (S, O) => p({
      reason: l,
      event: O
    }, S).opened;
    return {
      api: {
        isOpen: () => n.get().open,
        setOpen: (S, {
          reason: O,
          event: h
        } = {}) => S ? y(O, h) : s({
          reason: O,
          event: h
        }),
        open: (S = {}) => f({
          ...S,
          reason: S.reason ?? l
        }),
        close: ({
          reason: S,
          event: O,
          returnValue: h
        } = {}) => s({
          reason: S,
          event: O,
          returnValue: h
        }),
        toggle: ({
          reason: S,
          event: O
        } = {}) => n.get().open ? s({
          reason: S,
          event: O
        }) : y(S, O)
      },
      show: f,
      attempt: p,
      hide: s,
      takeOver: d,
      result: c,
      anchor: () => u
    };
  }
  function ss(t, e) {
    let n = t,
      {
        store: i,
        element: l,
        options: r
      } = n,
      {
        preset: o
      } = e,
      a = e.slot ?? "content",
      u = e.trigger ?? "trigger",
      c = Jr(n),
      f = k => k !== void 0 && n.props(a, k) || tn(n, a)[0]?.props || n.props(a) || {},
      p = () => {
        if (h?.trigger) return h.trigger();
        let k = i.get().trigger;
        return k !== null && l(u, k) || l(u);
      },
      s = null,
      d,
      y = () => {
        let k = i.get().trigger;
        if (h?.trigger || k === null || k === s) return p();
        let G = d ?? tn(n, u).length <= 1;
        return l(u, k) ?? (G ? l(u) : void 0);
      },
      S = i.get().open;
    i.subscribe(() => {
      let {
        open: k,
        trigger: G
      } = i.get();
      k !== S && (S = k, k && (s = G !== null && !l(u, G) ? G : null, d = tn(n, u).length <= 1));
    });
    let O = {
        label: n.label,
        role: e.role ?? o.role,
        store: i,
        options: r,
        onOptions: n.onOptions,
        onDestroy: n.onDestroy,
        element: l,
        parts: n.parts,
        preset: o,
        get popup() {
          return F;
        },
        get control() {
          return Q;
        },
        triggerElement: p,
        triggerSlot: u,
        triggerDisabled: k => !!n.props(u, k)?.disabled,
        contentProps: f
      },
      h = O.rules = e.rules?.(O),
      m = o.dismissal?.(r, h),
      g = o.presentation?.(O, m),
      v = o.press?.(O),
      E = o.group?.(O),
      D = o.hover?.(O, E),
      z = o.focus?.(O),
      T = o.triggerName?.(O);
    o.resetStyles?.prepare(n.label, a), o.placement?.prepare();
    function N(k, G) {
      if (o.modal !== void 0) return {
        modal: k.modal ?? (G.presentation === "sheet" ? !0 : o.modal)
      };
    }
    function M() {
      let k = N(r(), i.get());
      k && i.set(k);
    }
    function V(k, G) {
      h?.dismiss ? h.dismiss(k, G) : Q.hide({
        reason: k,
        ...G
      });
    }
    let F = yE({
        ...e.behavior,
        preset: o.behavior,
        position: o.placement?.position,
        owner: {
          component: n.label,
          id: n.id
        },
        store: i,
        trigger: p,
        returnTrigger: y,
        contains: (k, G) => h?.contains ? h.contains(k, G) : !!p()?.contains(k) || !!v?.contains(k, G),
        close: V,
        modal: () => h?.modal?.() ?? pE(i.get().modal),
        parent: () => h?.parent?.(),
        persistent: () => h?.persistent?.() ?? [],
        finalFocus: () => f().finalFocus,
        onEscape: k => h?.onEscape ? h.onEscape(k) : V("escape-key", {
          event: k,
          focus: !0
        }),
        onShow: k => h?.onShow?.(k),
        onOpenChange(k, G) {
          if (h?.onOpenChange?.(k, G), E?.change(k), k) {
            g?.open(), M();
            return;
          }
          D?.clear(), z?.clear();
        },
        onOpenChangeComplete(k, G) {
          h?.onOpenChangeComplete?.(k, G), r().onOpenChangeComplete?.(k);
        }
      }),
      Q = ME({
        dismissal: m,
        popup: F,
        store: i,
        payload: o.payload?.(i, (k, G) => c("payload", k, G)),
        change: (k, G) => c("open", k, {
          ...G,
          ...h?.details?.()
        }),
        onDestroy: n.onDestroy,
        get returnFocus() {
          return h?.returnFocus;
        },
        rules: {
          open(k, G) {
            D?.clear(), E?.opening(k.event), h?.open ? h.open(k, G) : G();
          },
          reopen(k) {
            if (D?.clear(), h?.reopen) return h.reopen(k);
            let {
              trigger: G,
              payload: Z,
              payloadReason: rt,
              event: nt
            } = k;
            G !== void 0 && G !== i.get().trigger && Q.takeOver({
              trigger: G,
              payload: Z,
              reason: rt,
              event: nt
            });
          },
          close: (k, G) => h?.close ? h.close(k, G) : G()
        }
      });
    M(), jr(n, ["modal"], (k, G, Z) => N(Z, {
      ...G,
      ...k
    }));
    let J = i.get().modal;
    i.subscribe(() => {
      let {
        modal: k
      } = i.get();
      k !== J && (J = k, F.updateModal());
    });
    let P = {
      dismissal: m,
      presentation: g,
      press: v,
      group: E,
      hover: D,
      focus: z,
      triggerName: T,
      rules: h
    };
    return {
      ...{
        ...Q.api,
        getPayload: () => i.get().payload,
        focus: () => p()?.focus()
      },
      internal: Object.assign(O, P)
    };
  }
  function fs(t, e = {}) {
    let n = () => t().dismissible !== !1,
      i = (l, r) => t().onDismissAttempt?.({
        reason: l,
        event: r
      });
    return {
      allows(l, r) {
        let o = e.refusal?.(l) ?? (Cc(l) && !n() ? "attempt" : void 0);
        return o ? (o === "attempt" && l !== "focus-out" && l !== "window-blur" && (i(l, r), e.refused?.(l)), !1) : !0;
      },
      sheet: {
        dismissible: n,
        onDismissAttempt: l => i("swipe", l)
      }
    };
  }
  sn();
  var Wr = new Map(),
    CE = () => {},
    ch = CE,
    DE = t => Wr.forEach((e, n) => t.target instanceof Node && e?.contains(t.target) || n()),
    zE = t => Wr.forEach((e, n) => t.some(i => i.attributeName != "aria-activedescendant" && !e?.contains(i.target)) && n());
  function m3() {
    let t = new AbortController(),
      e = {
        capture: !0,
        passive: !0,
        signal: t.signal
      },
      n = [[document, ["scroll", "load", "input", "pointermove", "focusin", "transitionstart", "animationstart"]], [window, ["resize"]], [window.visualViewport, ["resize", "scroll"]], [document.fonts, ["loadingdone"]]];
    for (let [l, r] of n) for (let o of r) l?.addEventListener(o, DE, e);
    let i = new MutationObserver(zE);
    return i.observe(document, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      characterData: !0
    }), () => {
      t.abort(), i.disconnect();
    };
  }
  var ds = new Map();
  function p3(t) {
    let e = new AbortController(),
      n = {
        capture: !0,
        passive: !0,
        signal: e.signal
      };
    for (let l of ["scroll", "load", "transitionstart", "animationstart"]) t.addEventListener(l, DE, n);
    let i = new MutationObserver(zE);
    return i.observe(t, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      characterData: !0
    }), () => {
      e.abort(), i.disconnect();
    };
  }
  function NE(t) {
    let e = [];
    for (let n = t; n;) n.nodeType === 11 && "host" in n ? (e.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
    return e;
  }
  function RE(t) {
    let e = [...t];
    for (let n of e) {
      let i = ds.get(n) ?? {
        count: 0,
        stop: p3(n)
      };
      i.count++, ds.set(n, i);
    }
    return () => {
      for (let n of e.splice(0)) {
        let i = ds.get(n);
        --i.count || (i.stop(), ds.delete(n));
      }
    };
  }
  function _E(t, e) {
    Wr.size || (ch = m3());
    let n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : void 0;
    return e && n?.observe(e), Wr.set(t, n && e), () => {
      n?.disconnect(), Wr.delete(t), !Wr.size && (ch(), ch = CE);
    };
  }
  sh();
  Bi();
  function h3(t) {
    let e = t;
    if (!t.getClientRects().length && (getComputedStyle(t).display !== "contents" || (e = t.ownerDocument.createRange(), e.selectNodeContents(t), !e.getClientRects().length))) return;
    let {
      x: n,
      y: i,
      width: l,
      height: r
    } = e.getBoundingClientRect();
    return {
      x: n,
      y: i,
      width: l,
      height: r
    };
  }
  function g3(t) {
    let e = "getBoundingClientRect" in t ? t.getBoundingClientRect() : {
      width: 0,
      height: 0,
      ...t
    };
    return {
      x: e.x,
      y: e.y,
      width: e.width,
      height: e.height,
      left: e.x,
      top: e.y,
      right: e.x + e.width,
      bottom: e.y + e.height
    };
  }
  var Oa = t => t === "top" || t === "bottom",
    v3 = {
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    };
  function LE(t, e, n, i, l) {
    let {
        sideOffset: r,
        alignOffset: o
      } = l,
      a = n === "top" || n === "bottom",
      u = 0,
      c = 0;
    return n === "bottom" && (c = t.y + t.height + r), n === "top" && (c = t.y - e.height - r), n === "right" && (u = t.x + t.width + r), n === "left" && (u = t.x - e.width - r), a ? (i === "start" && (u = t.x + o), i === "center" && (u = t.x + t.width / 2 - e.width / 2 + o), i === "end" && (u = t.x + t.width - e.width - o)) : (i === "start" && (c = t.y + o), i === "center" && (c = t.y + t.height / 2 - e.height / 2 + o), i === "end" && (c = t.y + t.height - e.height - o)), {
      x: u,
      y: c
    };
  }
  function HE(t, e, n, i, l) {
    return t === "bottom" ? e.y + n.height - (i.y + i.height - l) : t === "top" ? i.y + l - e.y : t === "right" ? e.x + n.width - (i.x + i.width - l) : i.x + l - e.x;
  }
  function y3(t, e, n, i) {
    let {
        sideOffset: l,
        collisionPadding: r
      } = i,
      o = t === "bottom" ? n.y + n.height - r - (e.y + e.height + l) : t === "top" ? e.y - l - r - n.y : n.height - r * 2,
      a = t === "right" ? n.x + n.width - r - (e.x + e.width + l) : t === "left" ? e.x - l - r - n.x : n.width - r * 2;
    return {
      width: Math.max(0, a),
      height: Math.max(0, o)
    };
  }
  var ps = (t, e, n) => Math.min(Math.max(t, e), Math.max(e, n));
  function b3(t, e, n, i) {
    let l = {
        x: 0,
        y: 0,
        ...n
      },
      r = {
        ...i,
        side: ms(i.side, i.rtl)
      },
      o = r.side === "top" || r.side === "bottom",
      a = r.rtl && o && r.align !== "center" ? r.align === "start" ? "end" : "start" : r.align,
      u = r.side,
      c = LE(t, e, u, a, r),
      f = HE(u, c, e, l, r.collisionPadding);
    if (f > 0) {
      let s = v3[u],
        d = LE(t, e, s, a, r);
      HE(s, d, e, l, r.collisionPadding) < f && (u = s, c = d);
    }
    let p = r.collisionPadding;
    if (u === "top" || u === "bottom") {
      let s = ps(c.x, l.x + p, l.x + l.width - e.width - p);
      c.x = s === c.x ? s : ps(s, t.x - e.width, t.x + t.width);
    } else {
      let s = ps(c.y, l.y + p, l.y + l.height - e.height - p);
      c.y = s === c.y ? s : ps(s, t.y - e.height, t.y + t.height);
    }
    return {
      ...c,
      side: u,
      align: r.align,
      available: y3(u, t, l, r)
    };
  }
  var S3 = 3,
    w3 = 500,
    BE = ["--available-height", "--available-width"],
    UE = !1;
  function VE() {
    UE || (UE = !0, Xr(() => Ep(BE)));
  }
  function qE(t) {
    let e = new Map(),
      n = (i, l) => e.get(i) === l ? !1 : (e.set(i, l), !0);
    return {
      style(i, l) {
        n("style:".concat(i, ""), l) && t.style.setProperty(i, l);
      },
      attribute(i, l) {
        n(i, l) && (l === null ? t.removeAttribute(i) : t.setAttribute(i, l));
      },
      reset: () => e.clear()
    };
  }
  function E3() {
    let t = window.visualViewport;
    return {
      x: t?.offsetLeft ?? 0,
      y: t?.offsetTop ?? 0,
      width: t?.width ?? document.documentElement.clientWidth,
      height: t?.height ?? document.documentElement.clientHeight
    };
  }
  function YE(t, e, n = {}) {
    let i = () => typeof n == "function" ? n() : n,
      l = () => typeof t == "function" ? t() : t,
      r = M => ({
        side: M.side ?? "bottom",
        align: M.align ?? "start",
        sideOffset: Number(M.sideOffset ?? 4),
        alignOffset: Number(M.alignOffset ?? 0),
        collisionPadding: Number(M.collisionPadding ?? 8)
      });
    Ep(BE), Object.assign(e.style, {
      position: "fixed",
      inset: "auto",
      margin: "0",
      left: "0",
      top: "0"
    });
    let o = qE(e),
      a,
      u = "",
      c = !1,
      f = !1,
      p = !1,
      s = [],
      d = () => {};
    function y() {
      if (p) return !1;
      let M = i(),
        V = r(M),
        F = Number(M.arrowPadding ?? 6),
        Q = l();
      if (!Q) return !1;
      let J = "nodeType" in Q ? Q : void 0,
        P = J && h3(J);
      if (J && c && (!J.isConnected || !P)) return !1;
      let K = J ? NE(J) : [];
      (K.length !== s.length || K.some((Qt, dn) => Qt !== s[dn])) && (d(), s = K, d = RE(K)), f = !J && "getBoundingClientRect" in Q;
      let k = !c,
        G = e.style.transition;
      k && (e.style.transition = "none");
      let Z = g3(P ?? Q),
        rt = E3(),
        nt = {
          width: e.offsetWidth,
          height: e.offsetHeight
        },
        L = fh(M),
        x = L ? {
          width: L.offsetWidth,
          height: L.offsetHeight
        } : void 0,
        q = [Z.x, Z.y, Z.width, Z.height, nt.width, nt.height, rt.x, rt.y, rt.width, rt.height, x?.width, x?.height, ...Object.values(V), F].join();
      if (q === u && (!L || L === a?.el)) return !1;
      u = q;
      let Y = {
          left: e.clientLeft,
          top: e.clientTop,
          width: e.clientWidth,
          height: e.clientHeight
        },
        R = getComputedStyle(e),
        b = R.direction === "rtl",
        A = T3(R, nt),
        w = A3(e.getBoundingClientRect(), A, R),
        {
          scale: C
        } = w,
        _ = {
          width: A.width * C.x,
          height: A.height * C.y
        },
        H = b3({
          x: Z.x,
          y: Z.y,
          width: Z.width,
          height: Z.height
        }, _, rt, {
          ...V,
          sideOffset: V.sideOffset * (Oa(V.side) ? C.y : C.x),
          alignOffset: V.alignOffset * (Oa(V.side) ? C.x : C.y),
          rtl: b
        }),
        B = Oa(H.side) ? C.x : C.y,
        X = {
          x: w.x - (parseFloat(R.left) || 0) * C.x,
          y: w.y - (parseFloat(R.top) || 0) * C.y
        };
      o.style("left", "".concat((H.x - X.x) / C.x, "px")), o.style("top", "".concat((H.y - X.y) / C.y, "px")), k && (c = !0, getComputedStyle(e).left, e.style.transition = G), o.attribute("data-side", H.side), o.attribute("data-align", H.align), o.style("--available-height", "".concat(H.available.height / C.y, "px")), o.style("--available-width", "".concat(H.available.width / C.x, "px")), o.style("--anchor-width", "".concat(Z.width / C.x, "px")), o.style("--anchor-height", "".concat(Z.height / C.y, "px"));
      let [I, st] = C3(H.side, H.align, b, Z, _, H);
      o.style("--transform-origin", "".concat(Math.round(I / C.x), "px ").concat(Math.round(st / C.y), "px"));
      let ft = {
          x: H.x + Y.left * C.x,
          y: H.y + Y.top * C.y,
          width: Y.width * C.x,
          height: Y.height * C.y
        },
        yt = M3(Z, ft, H.side, F * B);
      if (o.style("--arrow-offset", "".concat(Math.round(yt / B), "px")), L && x) {
        let Qt = {
            ...ft,
            ..._
          },
          dn = {
            width: x.width * C.x,
            height: x.height * C.y
          },
          j = x3(Z, Qt, dn, H.side, F * B),
          lt = Math.round(j.offset / B);
        a?.el !== L && (a = {
          el: L,
          write: qE(L)
        });
        let {
          write: Wt
        } = a;
        Wt.style("position", "absolute"), Wt.style("left", Oa(H.side) ? "".concat(lt, "px") : ""), Wt.style("top", Oa(H.side) ? "" : "".concat(lt, "px")), Wt.attribute("data-side", H.side), Wt.attribute("data-align", H.align), Wt.attribute("data-arrow-clamped", j.clamped ? "" : null);
      }
      return !0;
    }
    let S = 0,
      O = 0;
    function h() {
      S = 0, O = y() ? 0 : O + 1, (O < S3 || f) && (S = requestAnimationFrame(h));
    }
    function m() {
      O = 0, S ||= requestAnimationFrame(h);
    }
    let g = _E(m, e),
      v = setInterval(() => S || y() && m(), w3);
    y(), m();
    let E = () => {
        cancelAnimationFrame(S), clearInterval(v), g(), d(), s = [], p = !0;
      },
      D = i(),
      z = kE(D),
      T = fh(D);
    function N() {
      let M = i(),
        V = kE(M),
        F = fh(M);
      V === z && F === T || (z = V, T = F, m());
    }
    return Object.assign(E, {
      follow: N,
      place() {
        c = !1, u = "", o.reset(), a?.write.reset(), y();
      }
    });
  }
  var fh = t => typeof t.arrow == "function" ? t.arrow() : t.arrow,
    kE = t => [t.side, t.align, t.sideOffset, t.alignOffset, t.collisionPadding, t.arrowPadding].join();
  function T3(t, e) {
    let n = a => parseFloat(t.getPropertyValue(a)) || 0,
      i = (a, u) => t.boxSizing === "border-box" ? 0 : n("padding-".concat(a, "")) + n("padding-".concat(u, "")) + n("border-".concat(a, "-width")) + n("border-".concat(u, "-width")),
      l = parseFloat(t.width) + i("left", "right"),
      r = parseFloat(t.height) + i("top", "bottom"),
      o = {
        width: Math.abs(l - e.width) < 1,
        height: Math.abs(r - e.height) < 1
      };
    return {
      width: o.width ? l : e.width,
      height: o.height ? r : e.height,
      exact: o
    };
  }
  var O3 = t => {
    let e = parseFloat(t) || 0;
    return t.endsWith("turn") ? e * 2 * Math.PI : t.endsWith("grad") ? e * Math.PI / 200 : t.endsWith("rad") ? e : e * Math.PI / 180;
  };
  function A3(t, e, n) {
    let [i = 0, l = 0] = n.transformOrigin.split(" ").map(b => parseFloat(b) || 0),
      r = (b, A) => b ? b.endsWith("%") ? parseFloat(b) / 100 * A : parseFloat(b) || 0 : 0,
      o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [],
      a = r(o[0], e.width),
      u = r(o[1], e.height),
      c = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [],
      f = {
        x: [1, 0, 0],
        y: [0, 1, 0],
        z: [0, 0, 1]
      }[c[0]],
      [p, s, d] = f ?? (c.length === 4 ? c.slice(0, 3).map(parseFloat) : [0, 0, 1]),
      y = Math.hypot(p, s, d) || 1,
      [S, O, h] = [p / y, s / y, d / y],
      m = c.length ? O3(c[c.length - 1]) : 0,
      [g, v] = [Math.cos(m), Math.sin(m)],
      E = [g + (1 - g) * S * S, (1 - g) * S * O - v * h, (1 - g) * S * O + v * h, g + (1 - g) * O * O],
      [D = 1, z = D] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [],
      T = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""),
      N = T?.[2].split(",").map(parseFloat) ?? [],
      [M, V, F, Q, J, P, K, k, G] = T ? T[1] ? [N[0], N[1], N[4], N[5], N[12], N[13], N[3], N[7], N[15]] : [...N, 0, 0, 1] : [1, 0, 0, 1, 0, 0, 0, 0, 1],
      Z = (b, A) => {
        let [w, C] = [b - i, A - l],
          _ = K * w + k * C + G || 1,
          H = D * (M * w + F * C + J) / _,
          B = z * (V * w + Q * C + P) / _;
        return [i + a + E[0] * H + E[1] * B, l + u + E[2] * H + E[3] * B];
      },
      rt = [Z(0, 0), Z(e.width, 0), Z(0, e.height), Z(e.width, e.height)],
      nt = rt.map(([b]) => b),
      L = rt.map(([, b]) => b),
      x = Math.min(...nt),
      q = Math.min(...L),
      Y = (b, A, w = !1) => A > .01 && Math.abs(b - A) >= (w ? .05 : 1) ? b / A : 1,
      R = {
        x: Y(t.width, Math.max(...nt) - x, e.exact?.width),
        y: Y(t.height, Math.max(...L) - q, e.exact?.height)
      };
    return {
      x: t.x - R.x * x,
      y: t.y - R.y * q,
      scale: R
    };
  }
  function x3(t, e, n, i, l) {
    let r = i === "top" || i === "bottom",
      o = r ? n.width : n.height,
      u = (r ? t.x + t.width / 2 - e.x : t.y + t.height / 2 - e.y) - o / 2,
      c = (r ? e.width : e.height) - o - l,
      f = Math.max(l, Math.min(u, c));
    return {
      offset: Math.round(f),
      clamped: Math.abs(f - u) > .5
    };
  }
  function M3(t, e, n, i) {
    let l = n === "top" || n === "bottom",
      r = l ? t.x + t.width / 2 - e.x : t.y + t.height / 2 - e.y,
      o = l ? e.width : e.height;
    return Math.round(Math.min(Math.max(r, i), Math.max(i, o - i)));
  }
  function C3(t, e, n, i, l, r) {
    if (t === "top" || t === "bottom") {
      let a = n ? i.right - r.x : i.left - r.x,
        u = n ? i.left - r.x : i.right - r.x;
      return [e === "center" ? i.left + i.width / 2 - r.x : e === "start" ? a : u, t === "bottom" ? 0 : l.height];
    }
    let o = e === "center" ? i.top + i.height / 2 - r.y : e === "start" ? i.top - r.y : i.bottom - r.y;
    return [t === "right" ? 0 : l.width, o];
  }
  var D3 = [["button", "button"], ["a[href]", "link"], ["input[type=checkbox][switch]", "switch"], ["input[type=checkbox]", "checkbox"], ["input[type=radio]", "radio"], ["input[type=range]", "slider"], ["dialog", "dialog"], ["h1, h2, h3, h4, h5, h6", "heading"]],
    z3 = new Set(["button", "cell", "checkbox", "columnheader", "gridcell", "heading", "link", "menuitem", "menuitemcheckbox", "menuitemradio", "option", "radio", "row", "rowheader", "switch", "tab", "treeitem"]);
  function N3(t) {
    let e = t.getAttribute("role")?.trim().split(/\s+/)[0];
    return e || (D3.find(([n]) => t.matches(n))?.[1] ?? "");
  }
  function jE(t) {
    if (t.hasAttribute("hidden") || t.getAttribute("aria-hidden") === "true") return !0;
    let e = t.ownerDocument.defaultView?.getComputedStyle(t);
    return e?.display === "none" || e?.visibility === "hidden";
  }
  function R3(t, e) {
    return t.getRootNode().getElementById?.(e) ?? null;
  }
  function XE(t) {
    return (t.getAttribute("aria-labelledby") ?? "").split(/\s+/).map(e => e && R3(t, e)).filter(e => !!e).map(e => e.getAttribute("aria-label") ?? hs(e, !0)).join(" ");
  }
  function GE(t) {
    return t.localName === "img" ? t.getAttribute("alt") ?? "" : t.localName !== "svg" ? "" : [...t.children].find(e => e.localName === "title")?.textContent ?? "";
  }
  function _3(t, e, n) {
    if (t.matches("input, select, textarea")) return "";
    let i = !e && XE(t) || t.getAttribute("aria-label")?.trim() || GE(t);
    if (i) return " ".concat(i, " ");
    if (t.localName === "svg") return "";
    let l = hs(t, e, n),
      r = t.getAttribute("title");
    return l || (r ? " ".concat(r, " ") : "");
  }
  function hs(t, e = !1, n = jE(t)) {
    let i = "";
    for (let l of t.childNodes) l.nodeType === Node.TEXT_NODE ? i += l.nodeValue : l.nodeType === Node.ELEMENT_NODE && (n || !jE(l)) && (i += _3(l, e, n));
    return i;
  }
  var L3 = t => t.replace(/\s+/g, " ").trim(),
    dh = t => [...(t.labels ?? [])].map(e => hs(e)).join(" "),
    KE = [XE, t => t.getAttribute("aria-label") ?? "", dh, GE, t => z3.has(N3(t)) ? hs(t) : "", t => t.getAttribute("title") ?? ""],
    n5 = [...KE.filter(t => t !== dh), dh];
  function H3(t, e) {
    for (let n of e) {
      let i = L3(n(t));
      if (i) return i;
    }
    return "";
  }
  function QE(t) {
    return H3(t, KE);
  }
  function mh(t, e, n) {
    if (typeof e != "string") return e ?? n();
    let i = t.getRootNode();
    return (i === t.ownerDocument ? null : i.querySelector(e)) ?? t.ownerDocument.querySelector(e);
  }
  function ph(t, e, n) {
    return {
      side: t.side ?? e.side ?? "bottom",
      align: t.align ?? e.align,
      sideOffset: t.sideOffset ?? e.sideOffset ?? 4,
      alignOffset: t.alignOffset ?? e.alignOffset ?? 0,
      collisionPadding: t.collisionPadding,
      arrow: n,
      arrowPadding: t.arrowPadding
    };
  }
  var FE = {
    position: YE,
    prepare: () => Ol(VE),
    anchor: mh,
    options: ph
  };
  function hh(t) {
    let {
      store: e,
      preset: n
    } = t;
    function i(l, r, o) {
      if (r.disabled) return;
      let a = os(o);
      if (!e.get().open) return t.control.show({
        event: o,
        by: a,
        reason: "trigger-press",
        trigger: l,
        payload: r.payload
      });
      let u = e.get().trigger;
      if (u !== null && u !== l) return t.control.takeOver({
        trigger: l,
        payload: r.payload,
        reason: "trigger-press",
        event: o
      });
      if (t.popup.opener() === "hover") return t.control.show({
        event: o,
        by: a
      });
      t.control.hide({
        reason: "trigger-press",
        event: o
      });
    }
    return {
      press: i,
      keydown(l, r, o, a) {
        return r.tagName === "BUTTON" || l.key !== "Enter" && l.key !== " " ? !1 : (l.preventDefault(), i(o, a, l), !0);
      },
      contains: (l, r) => !!r && tn(t, t.triggerSlot).some(({
        el: o,
        props: a
      }) => o.contains(l) && !a.disabled),
      initialFocus(l, r = "auto", o) {
        if (r !== "none") return r === "content" ? l : r === "auto" ? o?.() ?? ti(l)[0] ?? l : typeof r == "function" ? r() ?? l : typeof r == "string" ? l.querySelector(r) ?? l : zt && r instanceof HTMLElement ? r : l;
      },
      contentAttrs: (l, r, o) => ({
        "aria-labelledby": o ? l.titled ? "".concat(r, "-title") : "".concat(r, "-trigger") : void 0,
        "aria-describedby": l.described ? "".concat(r, "-description") : void 0,
        "aria-modal": (o === "dialog" || o === "alertdialog") && l.modal === !0 ? "true" : void 0,
        "data-presentation": n.presentation && l.presentation
      }),
      triggerAttrs(l, r, o, a, u) {
        let c = u === "menu" || u === "listbox" ? u : u && "dialog";
        return {
          ...hE(l, r, c ?? "", o),
          "aria-haspopup": c,
          type: "button",
          ...gE(a)
        };
      }
    };
  }
  var U3 = t => t && QE(t) || void 0;
  function gh(t) {
    return {
      contentAttrs: (e, n) => ({
        "aria-labelledby": e.titled !== !1 ? "".concat(n, "-title") : void 0,
        "aria-label": e.titled === !1 ? U3(t.triggerElement()) : void 0,
        "aria-modal": e.modal === !0 ? "true" : void 0
      })
    };
  }
  var ZE = new Map(),
    vh = {
      prepare(t, e) {
        let n = "".concat(t, "-").concat(e, ""),
          i = ZE.get(n) ?? ["[data-slot=\"".concat(n, "\"]"), "[data-slot=\"".concat(t, "-backdrop\"]")];
        ZE.set(n, i), Ol(() => vE(i));
      },
      bind(t) {
        ih(t.ownerDocument, ["[data-slot=\"".concat(t.getAttribute("data-slot"), "\"]")]);
      }
    };
  function yh(t, e) {
    return {
      opening(n, i, l) {
        let r = {
          trigger: t.get().trigger,
          payload: t.get().payload
        };
        return n !== void 0 && t.set({
          trigger: n
        }), e(i, l), () => t.set(r);
      },
      handOver(n, i, l) {
        t.set({
          trigger: n
        }), e(i, l);
      },
      reopening(n, i) {
        return "payload" in n && e(n.payload, i);
      }
    };
  }
  sn();
  var KT,
    XT = () => KT ??= Promise.resolve().then(() => (jT(), YT)),
    GT = t => zt && matchMedia(t).matches;
  function QT(t, e, n, i, l) {
    let r = () => {
        let u = n(),
          c = u === "auto" && GT("(max-width: 640px) and (pointer: coarse)");
        return u === "sheet" || c ? "sheet" : i;
      },
      o = () => t.set({
        presentation: r()
      }),
      a = n();
    return a === "sheet" && o(), zt && !KT && (a === "sheet" || a === "auto" && GT("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => XT().then(u => u.prepareVariables())), {
      open: o,
      resolve: r,
      bind(u, c) {
        let f = e();
        if (n() === "auto" && f.opener() === "initial" && t.get().open && queueMicrotask(o), t.get().presentation !== "sheet") return f.bind(u, c);
        let p,
          s = !1,
          d = S => s || (p = S());
        XT().then(({
          presentSheet: S
        }) => d(() => S(u, f, {
          ...l?.sheet,
          ...c
        })), () => d(() => f.bind(u, c))), u.hidden = !0;
        let y = Ki(u);
        return () => {
          s = !0, y(), p?.();
        };
      }
    };
  }
  function ZT(t, e) {
    let n = t.preset.behavior === "dialog";
    return n && t.store.set({
      presentation: "dialog"
    }), QT(t.store, () => t.popup, () => t.rules?.presentation ? t.rules.presentation() : t.options().presentation, n ? "dialog" : "popover", e);
  }
  var FT = {
      payload: yh,
      behavior: "dialog",
      role: "dialog",
      dismissal: fs,
      modal: !0,
      presentation: ZT,
      press: hh,
      triggerName: gh,
      resetStyles: vh
    },
    JT = {
      payload: yh,
      behavior: "dialog",
      role: "alertdialog",
      dismissal: fs,
      press: hh,
      triggerName: gh,
      resetStyles: vh
    };
  var PT = {
    behavior: "select",
    modal: "pointer",
    dismissal: fs,
    placement: FE,
    presentation: ZT
  };
  var IT = {};
  function WT(t, e, n) {
    let i;
    gS({
      store: t
    }, ["listing"], l => {
      let r = [...e.listingInputs(), ...(n?.inputs() ?? [])];
      if (!i || !It(r, i.inputs)) {
        let o = e.listing(n?.entry);
        i = {
          inputs: r,
          listing: N4(l.listing, o) ? l.listing : o
        };
      }
      return {
        listing: i.listing
      };
    }, {
      live: !1
    });
  }
  function N4(t, e) {
    for (let n in t) if (t[n] !== e[n]) return !1;
    for (let n in e) if (typeof t[n] != "string") return !1;
    return !0;
  }
  var kh = new WeakMap();
  function Bh(t, e) {
    let n = kh.get(t);
    if (n) return void n.push(e);
    let i = [e];
    kh.set(t, i), queueMicrotask(() => {
      kh.delete(t);
      let l = {};
      for (let r of i) r(l);
      t.set(l);
    });
  }
  function $T(t, e, n) {
    let i = o => Bh(t, a => {
        a[e] = o(a[e] ?? t.get()[e]);
      }),
      l = !0,
      r = !1;
    return i(o => l ? (r = !0, [...o, n]) : o), () => {
      l = !1, i(o => {
        if (!r) return o;
        let a = o.indexOf(n);
        return a === -1 ? o : o.filter((u, c) => c !== a);
      });
    };
  }
  function eo(t, e, {
    now: n = !1
  } = {}) {
    let i = l => n ? t.set({
      [e]: l
    }) : Bh(t, r => r[e] = l);
    return i(!0), () => i(!1);
  }
  function Ma(t, e) {
    Bh(t, n => {
      n[e] === void 0 && t.get()[e] === null && (n[e] = !1);
    });
  }
  sn();
  var tO = [],
    Vh = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "ctrl+n", "ctrl+p"],
    Ls = t => oe(t) || t.readOnly,
    Hs = t => ({
      "data-disabled": oe(t) ? "" : void 0,
      "data-readonly": t.readOnly ? "" : void 0,
      "data-required": t.required ? "" : void 0
    });
  function R4(t, e, n) {
    let i = t.ownerDocument.createDocumentFragment(),
      l = () => {
        e() && i.childNodes.length ? t.append(i) : !e() && t.childNodes.length && i.append(...Array.from(t.childNodes));
      };
    l();
    let r = n(l);
    return () => {
      r(), i.childNodes.length && t.append(i);
    };
  }
  function Yh(t, e, n, i = () => !1) {
    zt && setTimeout(() => {
      !t.isConnected || i() || t.getAttribute("aria-labelledby") || t.getAttribute("aria-label") || gp(t).length || void 0;
    }, 300);
  }
  function eO(t, e) {
    return t === void 0 ? {} : {
      "aria-posinset": String(t + 1),
      "aria-setsize": String(e.entries().length)
    };
  }
  function _4(t, {
    api: e,
    key: n,
    props: i
  }) {
    return e.internal.listbox.register(n, t, () => {
      let l = e.internal.itemProps(n) ?? i;
      return {
        value: l.value,
        label: l.label,
        keywords: l.keywords,
        disabled: l.disabled,
        group: l.group,
        index: l.index
      };
    });
  }
  function nO(t, {
    api: e,
    key: n,
    props: i
  }) {
    let l = _4(t, {
      api: e,
      key: n,
      props: i
    });
    return e.internal.selection.isSelected(n, i.value) && e.internal.selection.queueLabels(), l;
  }
  function iO() {
    return {
      props: {
        id: "id"
      },
      role: "group",
      attrs: (t, {
        id: e,
        key: n,
        api: i
      }) => ({
        "aria-labelledby": L4(t, e, n),
        hidden: i.internal.listbox.groupMatches(n) ? void 0 : ""
      })
    };
  }
  var L4 = (t, e, n) => t.groupLabels.includes(n) ? "".concat(e, "-group-").concat(Nl(n), "") : void 0;
  function lO() {
    return {
      role: "none",
      attrs: (t, {
        api: e
      }) => ({
        "aria-hidden": "true",
        hidden: e.internal.filterQuery() && !t.items ? "" : void 0
      })
    };
  }
  function rO() {
    let t = (e, n) => n.internal.isEmpty(e);
    return {
      props: {
        stash: "boolean"
      },
      state: (e, {
        api: n
      }) => ({
        loading: e.status === "loading",
        empty: t(e, n),
        query: e.query
      }),
      role: "status",
      attrs: (e, {
        api: n
      }) => ({
        "aria-live": "polite",
        "aria-atomic": "true",
        "data-empty": t(e, n) ? "" : void 0,
        "data-loading": e.status === "loading" ? "" : void 0
      }),
      bind(e, {
        api: n,
        store: i,
        props: l
      }) {
        if (l.stash) return R4(e, () => t(i.get(), n), i.subscribe);
      }
    };
  }
  function oO() {
    return {
      state: (t, {
        api: e
      }) => ({
        status: t.status,
        loading: t.status === "loading",
        count: e.internal.itemCount()
      }),
      role: "status",
      attrs: t => ({
        "aria-live": "polite",
        "aria-atomic": "true",
        "data-loading": t.status === "loading" ? "" : void 0
      })
    };
  }
  function aO({
    focusOnSelfClick: t
  }) {
    return {
      attrs: e => ({
        ...Hs(e),
        ...Rn(e.open)
      }),
      bind: (e, n) => H4(e, n, {
        focusOnSelfClick: t
      })
    };
  }
  function H4(t, {
    api: e,
    store: n
  }, {
    focusOnSelfClick: i
  }) {
    let {
        selection: l
      } = e.internal,
      r = eS(t, {
        value: () => {
          let u = l.keys();
          return n.get().multiple ? u : u[0] ?? null;
        },
        name: () => n.get().name,
        state: () => JSON.stringify(l.keys()),
        restore: e.internal.restore,
        valueMissing: () => n.get().required && l.keys().length === 0,
        message: () => P1("select"),
        anchor: e.internal.controlElement,
        focus: e.focus,
        reset: e.internal.reset,
        disabled: e.internal.setFormDisabled,
        subscribe: n.subscribe
      }),
      o = () => {};
    queueMicrotask(() => {
      let u = e.internal.controlElement();
      u && (o = iS(t, u));
    });
    let a = u => {
      u.target === t && e.focus();
    };
    return i && t.addEventListener("click", a), () => {
      r(), o(), t.removeEventListener("click", a);
    };
  }
  function uO(t) {
    return {
      attrs: (e, {
        id: n,
        api: i
      }) => {
        let l = i.internal.selection.keysOf(e.value);
        return {
          id: "".concat(n, "-").concat(t, ""),
          type: "text",
          name: e.multiple ? void 0 : e.name,
          value: e.multiple ? l.join(",") : l[0] ?? "",
          form: e.form,
          autocomplete: e.autoComplete,
          required: e.required ? "" : void 0,
          disabled: e.disabled ? "" : void 0,
          "aria-hidden": "true",
          tabindex: "-1",
          style: $1
        };
      },
      bind: (e, {
        api: n,
        store: i
      }) => tS(e, {
        value: () => {
          let l = n.internal.selection.keys();
          return i.get().multiple ? l.join(",") : l[0] ?? "";
        },
        subscribe: i.subscribe,
        focus: n.focus,
        autofill: n.internal.autofill,
        reset: n.internal.reset,
        disabled: n.internal.setFormDisabled
      })
    };
  }
  function cO() {
    return {
      props: {
        value: "string"
      },
      attrs: (t, {
        props: e
      }) => ({
        type: "hidden",
        name: t.name,
        value: e.value,
        form: t.form,
        disabled: oe(t) ? "" : void 0
      })
    };
  }
  function sO() {
    return {
      props: {
        item: {
          kind: "string",
          from: "item.value",
          required: !0
        },
        keepMounted: "boolean",
        id: "id"
      },
      present: (t, {
        props: e,
        api: n
      }) => !!e.keepMounted || n.internal.selection.isSelected(e.item),
      state: (t, {
        props: e,
        api: n
      }) => ({
        selected: n.internal.selection.isSelected(e.item)
      }),
      attrs: (t, {
        props: e,
        api: n
      }) => ({
        "aria-hidden": "true",
        "data-selected": n.internal.selection.isSelected(e.item) ? "" : void 0
      }),
      bind: (t, {
        api: e,
        props: n
      }) => e.internal.selection.isSelected(n.item) ? wa(t) : void 0
    };
  }
  function fO() {
    return {
      props: {
        id: {
          kind: "string",
          from: "group.id",
          required: !0
        },
        group: {
          kind: "string",
          from: "group.id",
          required: !0
        }
      },
      attrs: (t, {
        id: e,
        props: n
      }) => ({
        id: "".concat(e, "-group-").concat(Nl(n.group), "")
      }),
      bind: (t, {
        store: e,
        props: n
      }) => $T(e, "groupLabels", n.group)
    };
  }
  function dO() {
    return {
      state: t => ({
        open: t.open
      }),
      attrs: t => ({
        "aria-hidden": "true",
        ...Rn(t.open)
      }),
      bind(t, {
        api: e
      }) {
        e.internal.popup.checkPlacement();
      }
    };
  }
  cs();
  function U4(t) {
    return t.type === "removed" ? "".concat(t.label, " removed") : t.loading ? "Loading" : t.count ? t.count === 1 ? "1 result" : "".concat(t.count, " results") : "No results";
  }
  function mO(t) {
    return t === "contains" || t === "startsWith" || t === "fuzzy" ? t : void 0;
  }
  var q4 = t => ({
    segments: [{
      text: t,
      match: !1
    }],
    matched: !1
  });
  function pO() {
    let t = new WeakMap(),
      e = (n, i, l) => {
        let {
            matchQuery: r,
            matchMode: o
          } = n.internal,
          a = o() ? r() : "",
          u = t.get(n);
        u || t.set(n, u = new Map());
        let c = u.get(i);
        if (c && c.text === l && c.query === a) return c.state;
        let f = a.trim() ? Sw(l, a, o()) : [],
          p = f.length ? {
            segments: ww(l, f),
            matched: !0
          } : c && !c.state.matched && c.text === l ? c.state : q4(l);
        return u.set(i, {
          text: l,
          query: a,
          state: p
        }), p;
      };
    return {
      props: {
        text: "string",
        write: "boolean",
        id: "id"
      },
      state: (n, {
        api: i,
        key: l,
        props: r
      }) => e(i, l, r.text),
      attrs: (n, {
        api: i,
        key: l,
        props: r
      }) => ({
        "data-matched": e(i, l, r.text).matched ? "" : void 0
      }),
      bind(n, {
        api: i,
        key: l,
        props: r,
        store: o
      }) {
        if (!r.write) return;
        let a,
          u = () => {
            let f = e(i, l, r.text);
            f !== a && (a = f, n.replaceChildren(...f.segments.map(({
              text: p,
              match: s
            }) => {
              if (!s) return p;
              let d = n.ownerDocument.createElement("mark");
              return d.textContent = p, d;
            })));
          };
        u();
        let c = o.subscribe(u);
        return () => {
          c(), n.textContent = r.text;
        };
      }
    };
  }
  var hO = t => !!t && Vr(t) && Zr(t) === "virtual",
    k4 = 500;
  function gO({
    store: t,
    query: e,
    count: n,
    loading: i,
    shown: l,
    silent: r,
    announcement: o
  }) {
    let a,
      u = e(),
      c = i(),
      f = !1,
      p = () => {
        if (a = void 0, !l() || r() || !e().trim()) return;
        let s = {
            type: "results",
            count: n(),
            query: e(),
            loading: i()
          },
          d = (o() ?? U4)(s);
        d && oh(d), f = s.loading;
      };
    t.subscribe(() => {
      let s = e(),
        d = i(),
        y = s !== u,
        S = c && !d && f;
      u = s, c = d, !(!y && !S) && (clearTimeout(a), a = setTimeout(p, k4));
    });
  }
  function vO({
    count: t,
    status: e,
    onLoadMore: n
  }) {
    let i = -1;
    function l() {
      let o = n(),
        a = e();
      !o || a === "loading" || t() === i && a !== "error" || (i = t(), o());
    }
    function r(o) {
      let a = u => {
        let c = u.target;
        c instanceof HTMLElement && c.scrollTop + c.clientHeight >= c.scrollHeight - 40 && l();
      };
      return o.addEventListener("scroll", a, {
        capture: !0,
        passive: !0
      }), () => o.removeEventListener("scroll", a, {
        capture: !0
      });
    }
    return {
      reached: l,
      bind: r
    };
  }
  var B4 = "\0select-all";
  var jh = t => t.startsWith(B4);
  function yO(t, e) {
    return e.startsWith("\0") ? "".concat(t, "-").concat(e.slice(1).replace(/[^\w-]/g, "-"), "") : "".concat(t, "-option-").concat(Nl(e), "");
  }
  var V4 = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
  function Xh(t, {
    el: e
  }) {
    let n = t.target.closest(V4);
    n && !n.contains(e ?? null) || t.preventDefault();
  }
  function bO(t, e, n, i, l) {
    let {
        aligned: r
      } = l,
      o = !0;
    queueMicrotask(() => o && n.set({
      settled: !0
    }));
    let a = i.loadMore.bind(t),
      u = i.presentation.bind(t, {
        snapPoints: l.snapPoints,
        anchor: () => mh(t, i.contentProps(e).anchor, () => r?.() || l.anchor()),
        position: () => {
          let c = i.contentProps(e),
            f = r?.() ? {
              ...c,
              side: "bottom",
              align: "start",
              sideOffset: 0
            } : c;
          return ph(f, {
            align: "start"
          }, i.arrowElement());
        },
        rendered: c => Qr(l.part, c),
        initialFocus: i.initialFocus
      });
    return () => {
      o = !1, a(), u(), n.set({
        settled: !1
      });
    };
  }
  function Kh(t) {
    return {
      read: t,
      attach(e, n) {
        let i = "live:".concat(e.id, ""),
          l = () => wO(n, qS(e), i);
        l();
        let r = Kr(e, l);
        return () => {
          r(), wO(n, {}, i);
        };
      }
    };
  }
  function Qh(t) {
    let e = new WeakMap();
    return {
      names: t,
      attach: (n, i) => {
        let l = ji(n),
          r = e.get(i) ?? new Map();
        e.set(i, r);
        for (let [o, a] of r) l[o] === void 0 && i.getAttribute(o) === a && i.removeAttribute(o);
        return r.clear(), Kr(n, () => {
          let o = ji(n);
          for (let a of t) {
            let u = o[a];
            if (u === void 0) {
              l[a] !== void 0 && i.getAttribute(a) === l[a] && i.removeAttribute(a);
              continue;
            }
            let c = i.getAttribute(a);
            c !== u && (qc.has(a) && c !== null && c !== l[a] || (i.setAttribute(a, u), r.set(a, u)));
          }
          l = o;
        });
      }
    };
  }
  var SO = new WeakMap(),
    Ca = new WeakMap(),
    Gh;
  function wO(t, e, n = "render") {
    Y4(t, e, n, !1);
  }
  function Y4(t, e, n, i) {
    let l = Gh;
    Gh = t;
    try {
      j4(t, e, n, i);
    } finally {
      Gh = l;
    }
  }
  function j4(t, e, n, i) {
    let l = SO.get(t) ?? {},
      r = l[n] ?? new Map(),
      o = new Map(),
      a = e.style === void 0 ? [] : Q4(e.style);
    for (let [s, d] of a) o.set("style:".concat(s, ""), d);
    for (let [s, d] of Object.entries(e)) d !== void 0 && s !== "style" && o.set(s, d);
    let u = o.has("id") || r.has("id") ? t.getAttribute("id") : null,
      c = G4(u, l, n);
    c && o.delete("id");
    let f = new Set(),
      p = new Map();
    for (let s of new Set([...o.keys(), ...r.keys()])) {
      if (!qc.has(s)) continue;
      let d = t.getAttribute(s);
      p.set(s, d), !(d === null || d === o.get(s) || s === "aria-labelledby" && Cl(d)) && (Object.values(l).some(y => y.get(s) === d) || f.add(s));
    }
    for (let s of f) o.delete(s);
    for (let s of r.keys()) {
      if (o.has(s) || f.has(s) || s === "id" && c) continue;
      if (s.startsWith("style:")) {
        t.style.removeProperty(s.slice(6));
        continue;
      }
      if (!i) {
        t.removeAttribute(s), EO(t, n, s, null);
        continue;
      }
      let d = t.getAttribute(s);
      if (d !== r.get(s)) continue;
      let y = Ca.get(t)?.[n]?.get(s);
      y === void 0 ? t.removeAttribute(s) : d !== y && t.setAttribute(s, y);
    }
    for (let [s, d] of a) t.style.getPropertyValue(s) !== d && t.style.setProperty(s, d);
    for (let [s, d] of Object.entries(e)) {
      if (d === void 0 || !o.has(s)) continue;
      s === "value" && K4(t) && t.value !== d && (t.value = d);
      let y = s === "id" ? u : p.has(s) ? p.get(s) : t.getAttribute(s);
      y !== (r.get(s) ?? null) && EO(t, n, s, y), y !== d && t.setAttribute(s, d);
    }
    l[n] = o, SO.set(t, l), i && delete Ca.get(t)?.[n];
  }
  function EO(t, e, n, i) {
    let l = i == null || n === "id" ? void 0 : Uc.includes(n) ? X4(i) : i;
    if (l === void 0) return void Ca.get(t)?.[e]?.delete(n);
    let r = Ca.get(t);
    r || Ca.set(t, r = {}), (r[e] ??= new Map()).set(n, l);
  }
  var X4 = t => t.split(/\s+/).filter(e => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
  function G4(t, e, n) {
    return t === null || t === e[n]?.get("id") ? !1 : !t.startsWith("ui-sdk-") || Object.values(e).some(i => i.get("id") === t);
  }
  var K4 = t => t.localName === "textarea" || t.localName === "input" && t.type !== "file";
  function Q4(t) {
    let e = [];
    for (let n of t.split(";")) {
      let i = n.indexOf(":");
      i > 0 && e.push([n.slice(0, i).trim(), n.slice(i + 1).trim()]);
    }
    return e;
  }
  sn();
  Ve();
  function TO(t, e, n = () => !1, i = () => !1) {
    if (!t) return 0;
    let l = typeof t == "function" ? t() : t;
    if (!l || !l.isConnected) return null;
    if (n(l)) return 1 / 0;
    let r = e(l);
    return r ? r.order ?? 0 : i(l) ? null : 0;
  }
  function OO(t, e) {
    return t === null ? !1 : e === void 0 || t >= e;
  }
  function AO(t) {
    if (!t || !t.tagName) return !1;
    let e = t;
    if (e.isContentEditable || e.tagName === "TEXTAREA" || e.tagName === "SELECT") return !0;
    if (e.tagName !== "INPUT") return !1;
    let n = e.type;
    return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
  }
  var Da = t => (typeof t.keys == "function" ? t.keys() : t.keys) || void 0;
  function xO(t) {
    return Xi(t, !0).split("+").sort().join("+");
  }
  function MO() {
    let t = [],
      e = new Set(),
      n = 0,
      i;
    function l() {
      return es().filter(u => u.blocking).at(-1)?.order;
    }
    function r(u, c) {
      let {
        scope: f,
        when: p,
        layer: s
      } = u.options;
      if (f !== void 0 && !e.has(f) || p && !p()) return null;
      let d = TO(s, Ir, Ip, eE);
      return OO(d, c) ? d : null;
    }
    function o(u) {
      if (u.defaultPrevented || u.repeat || Vi(u)) return;
      let c,
        f,
        p = $e();
      for (let s of t) {
        let d = Da(s);
        if (!d || !dw(u, d, p) || (c ??= {
          typing: AO(u.composedPath()[0]),
          blocking: l()
        }, c.typing && !s.options.allowInInput && !mw(d))) continue;
        let y = r(s, c.blocking);
        y !== null && (!f || y > f.order || y === f.order && s.id > f.entry.id) && (f = {
          entry: s,
          order: y
        });
      }
      f && (u.preventDefault(), f.entry.handler(u));
    }
    function a() {
      i || !zt || (i = W(document, "keydown", o));
    }
    return {
      register(u, c, f = {}) {
        let p = typeof u == "string" ? xO(u) : void 0;
        et && p !== void 0 && !f.when && t.some(y => typeof y.keys == "string" && xO(y.keys) === p && y.options.scope === f.scope && y.options.layer === f.layer && !y.options.when) && ("".concat(u, ""), void 0);
        let d = {
          keys: u,
          handler: c,
          options: f,
          id: n++
        };
        return t.push(d), a(), () => {
          let y = t.indexOf(d);
          y !== -1 && t.splice(y, 1), t.length || (i?.(), i = void 0);
        };
      },
      list() {
        let u = zt ? l() : void 0,
          c = $e();
        return t.filter(f => !!Da(f) && r(f, u) !== null).map(f => ({
          keys: Da(f),
          hint: Jc(Da(f), c),
          ariaKeyshortcuts: Xi(Da(f), c),
          description: f.options.description,
          scope: f.options.scope
        }));
      },
      setScope(u, c) {
        c ? e.add(u) : e.delete(u);
      },
      isScopeActive: u => e.has(u),
      destroy() {
        t.length = 0, e.clear(), i?.(), i = void 0;
      }
    };
  }
  var Zh = globalThis[Symbol.for("ui-sdk.shortcuts@1")] ??= MO();
  function CO(t, e) {
    return t ? Jc(t, e) : "";
  }
  function Fh(t) {
    queueMicrotask(() => t.get().apple !== $e() && t.set({
      apple: $e()
    }));
  }
  function DO(t, e, n, i) {
    let l,
      r,
      o = () => {
        let u = t() || void 0;
        u !== l && (r?.(), l = u, r = u ? Zh.register(u, e, n) : void 0);
      };
    o();
    let a = i(o);
    return () => {
      a(), r?.();
    };
  }
  function zO(t, e, n, {
    beside: i = !1
  } = {}) {
    return tn(t, e).find(r => r.el.contains(n) || i && !!n.parentElement?.contains(r.el))?.props?.shortcut;
  }
  function NO(t, e) {
    return t({
      props: {
        shortcut: "string"
      },
      state: (n, {
        props: i,
        api: l
      }) => ({
        text: CO(i.shortcut ?? e(n, l), n.apple)
      }),
      attrs: () => ({
        "aria-hidden": "true",
        translate: "no"
      }),
      bind(n, {
        store: i,
        api: l,
        props: r
      }) {
        if (Fh(i), n.childNodes.length) return;
        let o = () => {
          let u = i.get();
          n.textContent = CO(r.shortcut ?? e(u, l, n), u.apple);
        };
        o();
        let a = i.subscribe(o);
        return () => {
          a(), n.textContent = "";
        };
      }
    });
  }
  var Jh = t => Ta(t.value).length > 0;
  function RO(t, e) {
    return {
      open: t.open,
      disabled: oe(t) || !!e.disabled,
      readOnly: t.readOnly,
      required: t.required,
      placeholder: !Jh(t)
    };
  }
  function _O(t, e, n, i) {
    return {
      highlighted: t.highlighted === e,
      selected: i.internal.selection.isSelected(e, n.value),
      disabled: !!n.disabled
    };
  }
  function LO(t, {
    api: e
  }) {
    return {
      open: t.open,
      presentation: t.presentation,
      multiple: t.multiple,
      items: e.internal.listbox.visibleData()?.list ?? tO,
      status: t.status
    };
  }
  var Z4 = {
      open: [],
      mounted: [],
      value: [],
      initial: [],
      trigger: [],
      prepared: [],
      listed: [],
      labeled: [],
      multiple: [],
      disabled: [],
      readOnly: [],
      required: [],
      name: [],
      form: [],
      autoComplete: [],
      formDisabled: [],
      placeholder: [],
      items: [],
      labels: [],
      icons: [],
      query: [],
      searchable: [],
      focusInList: [],
      status: [],
      mounts: [],
      settled: [],
      presentation: [],
      groupLabels: [],
      payload: [],
      titled: [],
      described: [],
      modal: []
    },
    Us = t => t.searchable && !t.focusInList,
    HO = t => ({
      root: t(aO({
        focusOnSelfClick: !0
      })),
      label: t({
        attrs: (e, {
          id: n
        }) => ({
          id: "".concat(n, "-label"),
          ...Hs(e)
        }),
        press: ({
          api: e
        }) => e.focus(),
        bind: (e, {
          store: n
        }) => eo(n, "labeled")
      }),
      trigger: t({
        role: "combobox",
        focus: "native",
        keys: ["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "typeahead"],
        props: {
          disabled: "boolean",
          named: {
            kind: "boolean",
            from: "field"
          }
        },
        state: (e, {
          props: n
        }) => RO(e, n),
        attrs: (e, {
          id: n,
          props: i
        }) => {
          let {
            disabled: l,
            placeholder: r
          } = RO(e, i);
          return {
            id: "".concat(n, "-trigger"),
            type: "button",
            "aria-haspopup": "listbox",
            "aria-expanded": String(e.open),
            "aria-controls": e.mounted ? "".concat(n, "-").concat(e.listed ? "list" : "content", "") : void 0,
            "aria-labelledby": e.labeled || e.labeled === null && !i.named ? "".concat(n, "-label") : void 0,
            "aria-readonly": e.readOnly ? "true" : void 0,
            "aria-required": e.required ? "true" : void 0,
            disabled: l ? "" : void 0,
            "data-placeholder": r ? "" : void 0,
            ...Rn(e.open),
            ...Hs(e),
            "data-disabled": l ? "" : void 0
          };
        },
        direct: Qh(["aria-labelledby"]),
        on: {
          keydown: (e, {
            api: n,
            el: i
          }) => n.internal.onTriggerKeyDown(e, i),
          pointerdown(e, {
            api: n,
            el: i,
            props: l,
            store: r
          }) {
            e.button !== 0 || e.pointerType === "touch" || l.disabled || oe(r.get()) || n.internal.pointerPress(i, e);
          },
          pointerenter: (e, {
            api: n
          }) => n.internal.prepare(),
          focusin: (e, {
            api: n
          }) => n.internal.prepare()
        },
        press({
          api: e,
          props: n,
          store: i
        }, l) {
          n.disabled || e.internal.consumePressClick() || (i.get().open ? e.internal.hide({
            reason: "trigger-press",
            event: l
          }) : e.internal.show({
            event: l,
            reason: "trigger-press"
          }));
        },
        bind(e, {
          api: n,
          id: i,
          store: l
        }) {
          Ma(l, "labeled"), !l.get().items && !n.internal.options().itemToLabel && queueMicrotask(() => n.internal.selection.needsItems(n.internal.hasValueIcon()) && n.internal.prepare()), et && Yh(e, "The trigger has no accessible name. Add a SelectLabel, a Field label or an aria-label.", {
            component: "select",
            id: i
          }, () => !!l.get().labeled);
        }
      }),
      value: t({
        props: {
          placeholder: "string",
          maxLabels: "number",
          getMoreLabel: "value",
          text: "boolean"
        },
        state: (e, {
          api: n,
          props: i
        }) => {
          let l = n.internal.selection.labels();
          return {
            value: e.value,
            label: lh(l, i),
            labels: l,
            placeholder: l.length === 0
          };
        },
        attrs: (e, {
          id: n
        }) => ({
          id: "".concat(n, "-value"),
          "data-placeholder": Jh(e) ? void 0 : ""
        }),
        bind(e, {
          api: n,
          store: i,
          props: l
        }) {
          if (!l.text) return;
          let r = () => {
            let o = n.internal.selection.labels(),
              a = o.length ? lh(o, l) : l.placeholder ?? i.get().placeholder ?? "";
            e.textContent !== a && (e.textContent = a);
          };
          return r(), i.subscribe(r);
        }
      }),
      content: t({
        props: {
          side: "string",
          align: "string",
          sideOffset: "number",
          alignOffset: "number",
          collisionPadding: "number",
          arrowPadding: "number",
          container: "value",
          anchor: "string",
          alignItemWithTrigger: "boolean",
          keepMounted: "boolean"
        },
        connect: Ki,
        state: LO,
        present: (e, {
          props: n
        }) => e.mounted || !!n.keepMounted || e.prepared,
        role: e => e.listed ? void 0 : "listbox",
        roles: ["listbox"],
        keys: e => Us(e) ? [...Vh, "Enter", "Tab"] : [...Vh, "Home", "End", "Enter", " ", "Tab", "typeahead"],
        attrs: (e, {
          id: n
        }) => ({
          ...as(e, n),
          "aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
          "aria-labelledby": e.listed ? void 0 : e.labeled ? "".concat(n, "-label") : "".concat(n, "-trigger"),
          "aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
          "data-presentation": e.presentation
        }),
        on: {
          keydown(e, {
            api: n,
            el: i
          }) {
            is(i, e) && n.internal.onContentKeyDown(e);
          }
        },
        bind(e, n) {
          let {
            internal: i
          } = n.api;
          return bO(e, n.key, n.store, i, {
            part: n,
            anchor: i.triggerElement,
            aligned: () => !!i.contentProps(n.key).alignItemWithTrigger && i.alignedAnchor(e)
          });
        }
      }),
      viewport: t({
        present: e => e.presentation === "sheet"
      }),
      list: t({
        role: "listbox",
        keys: {
          none: "The content around it handles them."
        },
        state: LO,
        attrs: (e, {
          id: n
        }) => ({
          id: "".concat(n, "-list"),
          "aria-multiselectable": e.multiple ? "true" : void 0,
          "aria-labelledby": e.labeled ? "".concat(n, "-label") : "".concat(n, "-trigger"),
          "aria-busy": e.status === "loading" ? "true" : void 0
        }),
        bind: (e, {
          store: n
        }) => eo(n, "listed")
      }),
      input: t({
        role: "combobox",
        focus: "native",
        keys: {
          none: "The content around it handles them as they bubble from the field."
        },
        state: e => ({
          open: e.open,
          disabled: oe(e)
        }),
        attrs: (e, {
          id: n
        }) => ({
          id: "".concat(n, "-input"),
          type: "text",
          value: e.query,
          autocomplete: "off",
          autocapitalize: "none",
          spellcheck: "false",
          "aria-autocomplete": "list",
          "aria-expanded": String(e.open),
          "aria-controls": "".concat(n, "-list"),
          disabled: oe(e) ? "" : void 0
        }),
        live: Kh((e, {
          api: n
        }) => ({
          "aria-activedescendant": n.internal.activeDescendant(e)
        })),
        on: {
          input: (e, {
            api: n
          }) => n.internal.typed(e)
        },
        bind(e, {
          api: n,
          id: i,
          store: l
        }) {
          l.set({
            searchable: !0
          });
          let r = e,
            o = () => {
              r.value !== l.get().query && (r.value = l.get().query);
            };
          o(), et && Yh(e, "The search field has no accessible name. Add an aria-label.", {
            component: "select",
            id: i
          });
          let a = l.subscribe(o);
          return () => {
            a(), queueMicrotask(() => !n.internal.searchElement() && l.set({
              searchable: !1
            }));
          };
        }
      }),
      item: t({
        role: "option",
        focus: e => Us(e) ? "active-descendant" : "roving",
        props: {
          label: "string",
          disabled: "boolean",
          index: "number",
          value: "key",
          group: {
            kind: "string",
            from: "group.id"
          }
        },
        selects: DS({
          highlighted: ({
            key: e
          }) => [e],
          listing: ({
            key: e
          }) => [e],
          ...Z4
        }),
        state: (e, {
          key: n,
          props: i,
          api: l
        }) => _O(e, n, i, l),
        attrs: (e, {
          id: n,
          key: i,
          props: l,
          api: r
        }) => {
          let {
            selected: o,
            disabled: a
          } = _O(e, i, l, r);
          return {
            id: "".concat(n, "-option-").concat(Nl(i), ""),
            tabindex: "-1",
            "aria-selected": String(o),
            "aria-disabled": a ? "true" : void 0,
            ...eO(l.index, r.internal.listbox),
            hidden: r.internal.listbox.matches(i, l) ? void 0 : "",
            "data-selected": o ? "" : void 0,
            "data-disabled": a ? "" : void 0
          };
        },
        direct: Qh(["hidden"]),
        live: Kh((e, {
          key: n
        }) => ({
          "data-highlighted": e.highlighted === n ? "" : void 0
        })),
        on: {
          pointermove: (e, {
            api: n,
            key: i
          }) => n.internal.hover(i, e),
          pointerdown: (e, n) => Us(n.store.get()) && Xh(e, n),
          mousedown: (e, n) => Us(n.store.get()) && Xh(e, n)
        },
        press: ({
          api: e,
          key: n
        }, i) => e.internal.choose(n, i),
        bind(e, n) {
          return nO(e, n);
        }
      }),
      "item-text": t(pO()),
      "item-indicator": t(sO()),
      group: t(iO()),
      "group-label": t(fO()),
      separator: t(lO()),
      empty: t(rO()),
      status: t(oO()),
      clear: t({
        props: {
          keepMounted: "boolean"
        },
        present: (e, {
          props: n
        }) => !!n.keepMounted || Jh(e) && !Ls(e),
        state: e => ({
          disabled: Ls(e)
        }),
        attrs: e => ({
          type: "button",
          disabled: oe(e) ? "" : void 0,
          "data-disabled": Ls(e) ? "" : void 0
        }),
        press({
          api: e
        }) {
          e.internal.focusTrigger({
            preventScroll: !0
          }), e.clear({
            reason: "clear-press"
          });
        }
      }),
      arrow: t(dO()),
      "form-input": t(uO("form-input")),
      "value-input": t(cO())
    });
  var Ih = {
      disabled: !1,
      required: !1,
      focused: !1,
      invalid: !1,
      valid: !1,
      message: ""
    },
    Wh = t => ({
      "data-slot": "field-".concat(t, "")
    });
  var F4 = 1e3,
    UO = new WeakSet(),
    Ph = t => t instanceof HTMLLabelElement ? !!t.control || t.htmlFor !== "" : !1,
    J4 = t => {
      let e = (t.textContent ?? "").replace(/\s+/g, " ").trim();
      return e.length > 40 ? "".concat(e.slice(0, 40), "…") : e;
    };
  function P4(t, e) {
    let n = new MutationObserver(() => {
      Ph(t) && l();
    });
    n.observe(t, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: ["for"]
    });
    let i,
      l = () => {
        n.disconnect(), clearTimeout(i);
      },
      r = 0,
      o = () => {
        i = setTimeout(() => {
          if (Ph(t)) return l();
          if (!t.isConnected) return ++r < 10 ? o() : l();
          l(), "".concat(J4(t), "").concat(e, "");
        }, F4);
      };
    o();
  }
  function qs(t, e, n = "Put the control inside it, or point its for at the control.") {
    if (!(!et || !t || UO.has(t) || typeof MutationObserver > "u")) {
      if (UO.add(t), e === "control") return void 0;
      e === "label" && !Ph(t) && P4(t, n);
    }
  }
  var ve = Lt(Ce(), 1);
  var mt = Lt(Ce(), 1);
  var ks = Lt(Ce(), 1);
  function W4(t) {
    let e = t;
    return !!(e?.isDefaultPrevented?.() ?? e?.defaultPrevented);
  }
  function za(...t) {
    let e = {};
    for (let n of t) for (let i in n) {
      let l = n[i];
      if (l === void 0) continue;
      let r = e[i];
      r === void 0 ? e[i] = l : i === "className" && r ? e.className = "".concat(r, " ").concat(l, "") : i === "style" && r ? e.style = $4(r, l) : i === "ref" && r ? e.ref = Bs(r, l) : /^on[A-Z]/.test(i) && typeof r == "function" && typeof l == "function" ? e[i] = (...o) => {
        l(...o), W4(o[0]) || r(...o);
      } : e[i] = l;
    }
    return e;
  }
  function $4(t, e) {
    if (typeof t != "function" && typeof e != "function") return {
      ...t,
      ...e
    };
    let n = (i, l) => typeof i == "function" ? i(l) : i;
    return i => ({
      ...n(t, i),
      ...n(e, i)
    });
  }
  var qO = new WeakMap();
  function $h(t, e) {
    if (typeof t == "function") return t(e);
    t && (t.current = e);
  }
  function Bs(t, e) {
    if (!t || !e) return t ?? e;
    let n = qO.get(t);
    n || qO.set(t, n = new WeakMap());
    let i = n.get(e);
    return i || (i = l => {
      let r = [$h(t, l), $h(e, l)];
      return () => r.forEach((o, a) => typeof o == "function" ? o() : $h(a ? e : t, null));
    }, n.set(e, i)), i;
  }
  function je(t, e, n, i = {}) {
    return typeof e.className == "function" && (e = {
      ...e,
      className: e.className(i)
    }), typeof e.style == "function" && (e = {
      ...e,
      style: e.style(i)
    }), typeof e.children == "function" && (e = {
      ...e,
      children: e.children(i)
    }), typeof n == "function" ? n(e, i) : n ? ks.cloneElement(n, za(e, n.props)) : ks.createElement(t, e);
  }
  var Gs = Lt(fn(), 1),
    KO = (t, e = "") => Object.fromEntries(t.split(" ").map(n => [n.toLowerCase(), e + n])),
    QO = {
      class: "className",
      for: "htmlFor",
      checked: "defaultChecked",
      ...KO("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
    },
    nz = new Set(["hidden", "disabled", "readonly", "required", "inert", "checked", "multiple"]),
    Ys = new Map();
  function iz(t) {
    let e = Ys.get(t);
    if (e) return e;
    e = {};
    for (let n of t.split(";")) {
      let i = n.indexOf(":");
      if (i === -1) continue;
      let l = n.slice(0, i).trim();
      e[l.startsWith("--") ? l : l.replace(/-(\w)/g, (r, o) => o.toUpperCase())] = n.slice(i + 1).trim();
    }
    return Ys.size >= 500 && Ys.clear(), Ys.set(t, e), e;
  }
  var ZO = Object.assign(KO("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
      dblclick: "onDoubleClick",
      focusin: "onFocus",
      focusout: "onBlur",
      input: "onChange",
      submit: "onSubmit"
    }),
    FO = {
      by: "framework",
      attaches: Object.keys(ZO)
    };
  function lz(t) {
    let e = {};
    for (let n in t) {
      let i = t[n];
      i !== void 0 && (e[QO[n] ?? n] = nz.has(n) ? !0 : n === "style" ? iz(i) : i);
    }
    return e;
  }
  function ii(t, e) {
    let n = "ui-sdk-".concat(mt.useId(), ""),
      i = (y = {}) => vp(() => t({
        ...e,
        ...y,
        controller: void 0,
        id: n
      })),
      [l, r] = mt.useState(() => i());
    mt.useLayoutEffect(() => da(l), [l]);
    let o = {
        ...e,
        id: n
      },
      a = az(e),
      u = l.get(),
      c = lg(a, () => l.preview(o)),
      f = c && {
        options: o,
        outers: a,
        base: u,
        state: c,
        handed: !1,
        pending: new Set()
      };
    mt.useLayoutEffect(() => {
      rz(l, o, f, a);
    });
    let p = mt.useRef({
      mounted: 0,
      destroyed: !1
    });
    mt.useEffect(() => {
      let y = p.current;
      return y.mounted++, Na.delete(l), YO?.unregister(y), y.destroyed && (y.destroyed = !1, r(i(cz(t, l, e)))), () => {
        y.mounted--, queueMicrotask(() => {
          if (y.mounted || y.destroyed) return;
          pa(l);
          let S = () => {
            y.destroyed = !0, l.destroy();
          };
          ag.has(l) ? ug(l) ? uz(l, S) : S() : YO?.register(y, l, y);
        });
      };
    }, [l]);
    let s = mt.useMemo(() => ({
      primitive: t,
      instance: l,
      get state() {
        return og(this);
      },
      get api() {
        return l.api;
      }
    }), [l]);
    if (!f) return s;
    let d = rg(s, {});
    return Ra.set(d, f), d;
  }
  var Ra = new WeakMap(),
    Xs;
  function rz(t, e, n, i) {
    n && (n.handed = !0);
    let l = Xs;
    Xs = n;
    try {
      lg(i, () => t.setOptions(e));
    } finally {
      Xs = l;
    }
  }
  var oz = new WeakMap();
  function az(t) {
    let e;
    for (let n in t) {
      let i = oz.get(t[n]);
      i && (e ??= []).push(i);
    }
    return e;
  }
  function lg(t, e) {
    if (!t) return e();
    let n = e;
    for (let i of t) {
      let l = n;
      n = () => Zi(i, l);
    }
    return n();
  }
  function rg(t, e) {
    let n = Object.defineProperties({}, {
        ...Object.getOwnPropertyDescriptors(t),
        ...Object.getOwnPropertyDescriptors(e),
        state: {
          get: () => og(n),
          enumerable: !0
        }
      }),
      i = Ra.get(t);
    return i && Ra.set(n, i), n;
  }
  function JO(t, e, n) {
    let i = t.instance.part(e, n);
    return Zi(t, l => Gr(i, i.props, l));
  }
  function no(t, e, n, i = {}) {
    let l = t.instance.part(e, n);
    return Zi(t, r => PO(l, l.props, i, r));
  }
  function og(t) {
    let {
        instance: e
      } = t,
      n = e.get(),
      i = Ra.get(t);
    return !i || i.handed ? n : (i.base !== n && (i.base = n, i.state = lg(i.outers, () => e.preview(i.options))), i.state ?? n);
  }
  function Zi(t, e, n) {
    let i = og(t);
    return i === t.instance.get() && !n ? e(i) : t.instance.view(i, () => e(i), n);
  }
  var ag = new WeakMap(),
    ug = t => !!ag.get(t)?.isConnected,
    YO = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(t => t.destroy()),
    Na = new Map(),
    tg;
  function uz(t, e) {
    Na.set(t, e), tg ??= setInterval(() => {
      for (let [n, i] of Na) ug(n) || (Na.delete(n), i());
      Na.size || (clearInterval(tg), tg = void 0);
    }, 1e3);
  }
  function cz(t, e, n) {
    let i = Yc(t).options,
      l = e.get(),
      r = {};
    for (let o in l) {
      let a = "default".concat(o[0].toUpperCase(), "").concat(o.slice(1), "");
      a in i && n[o] === void 0 && (r[a] = l[o]);
    }
    return r;
  }
  var jO = new WeakMap();
  function sz(t) {
    let e = jO.get(t);
    if (e) return e;
    let n = Vc(t, FO),
      i = !1;
    return e = l => {
      if (i = !l, l) return n(l);
      queueMicrotask(() => {
        i && n(null);
      });
    }, jO.set(t, e), e;
  }
  function PO(t, e, n, i) {
    _p(t, n.id);
    let l = {};
    for (let [o, a] of Object.entries(Bc(t))) {
      let u = ZO[o];
      u && (l[u] = c => {
        a(c.nativeEvent), c.nativeEvent.defaultPrevented && !c.isDefaultPrevented() && c.preventDefault();
      });
    }
    let r = Cp(ji(t, e, i), o => n[QO[o] ?? o] != null);
    return za(l, n, lz(r), {
      id: n.id,
      ref: sz(t)
    });
  }
  function fz(t, e, n = []) {
    let i = Object.keys(t);
    return i.length === Object.keys(e).length && i.every(l => t[l] === e[l] || n.includes(l));
  }
  var eg = new WeakMap();
  function dz(t, e) {
    for (let n in {
      ...t,
      ...e
    }) if (!(typeof t[n] == "function" && typeof e[n] == "function") && !It(t[n], e[n])) return !0;
    return !1;
  }
  function mz(t, e, n, i) {
    let {
        instance: l
      } = t,
      [, r] = mt.useReducer(d => d + 1, 0),
      o = l.part(e, n, !0),
      a = Zi(t, d => ({
        handle: t,
        around: i,
        props: n,
        snapshot: kc(o, n, d),
        read: new Set(),
        attrs: ji(o, n, d),
        present: Gr(o, n, d),
        version: Dl(l)
      }), i),
      u = new Proxy(a.snapshot, {
        get(d, y) {
          return typeof y == "string" && a.read.add(y), d[y];
        }
      }),
      c = mt.useRef(a),
      f = Ra.get(t);
    f && !f.handed && f.pending.add(c);
    let p = mt.useCallback((d, y = !1) => {
      let S = c.current;
      Zi(S.handle, h => {
        if (S.read.size) {
          let g = kc(o, S.props, h);
          for (let v of S.read) if (!Op(g[v], S.snapshot[v])) return S.snapshot = g, !0;
        }
        let m = Gr(o, S.props, h);
        return m !== S.present ? !0 : Dl(l) === S.version && !y ? !1 : (S.version = Dl(l), m && !fz(ji(o, S.props, h), S.attrs, d ? void 0 : Dp(o)));
      }, S.around) && r();
    }, [l, o]);
    mt.useLayoutEffect(() => {
      let d = o.props !== n && dz(o.props, n);
      Np(o, n), f?.pending.delete(c), o.el && !ug(l) && ag.set(l, o.el), c.current = a, p(!0), d && eg.get(l)?.forEach(y => y());
    });
    let s = zp(o, n);
    return mt.useLayoutEffect(() => {
      let d = () => p(!0, !0),
        y = eg.get(l);
      y || eg.set(l, y = new Set()), y.add(d);
      let S = Kr(o, () => {
        Xs?.pending.has(c) || p(!1);
      }, c.current.props);
      return () => {
        y.delete(d), S();
      };
    }, [o, s, p]), u;
  }
  var ng = t => typeof t == "object" ? t.kind : t,
    XO = (t, e) => {
      if (typeof t != "object") return;
      let [n, i = e] = t.from.split(".");
      return {
        slot: n,
        prop: i
      };
    },
    js = t => t.replace(/(^|-)(\w)/g, (e, n, i) => i.toUpperCase());
  function ig(t, e) {
    let n = {},
      i = {};
    for (let l in t) (l in e ? n : i)[l] = t[l];
    return [n, i];
  }
  var GO = new WeakMap();
  function Ks(t) {
    let e = GO.get(t);
    return e || GO.set(t, e = {
      context: mt.createContext(null),
      provides: new Set(),
      keyed: new Set()
    }), e;
  }
  function Ul({
    handle: t,
    children: e
  }) {
    let {
        context: n
      } = Ks(t.primitive),
      i = mt.useMemo(() => ({
        handle: t,
        around: {}
      }), [t]);
    return (0, Gs.jsx)(n.Provider, {
      value: i,
      children: e
    });
  }
  function ql(t) {
    return mt.useContext(Ks(t).context)?.handle;
  }
  function Qs(t) {
    let e = ql(t);
    if (!e) throw new Error("The ".concat(t.name, " parts must be used inside their root."));
    return e;
  }
  function Kt(t, e, n, i = {}, l = "div") {
    let r = typeof t == "function" ? t : t.primitive,
      {
        context: o,
        provides: a,
        keyed: u
      } = Ks(r),
      c = mt.useContext(o),
      f = typeof t == "function" ? c?.handle : t;
    if (!f) throw new Error("The ".concat(r.name, " ").concat(e, " part must be used inside its root."));
    let {
        render: p,
        ...s
      } = i,
      d = mt.useMemo(() => ({
        handle: f,
        around: {}
      }), [f]),
      y = c?.handle === f ? c : d,
      S = u.has(e) ? {
        ...n,
        value: n.id
      } : n,
      O = a.has(e) ? {
        handle: f,
        around: {
          ...y.around,
          [e]: S
        },
        shown: {
          ...y.shown,
          [e]: n
        }
      } : y,
      h = mz(f, e, n, O.shown),
      m = f.instance.part(e, n, !0);
    mt.useLayoutEffect(() => () => Vc(m, FO)(null), [m]);
    let g = mt.isValidElement(p) ? p.props.id : void 0,
      v = g === void 0 ? s : {
        ...s,
        id: g
      },
      E = Zi(f, z => Gr(m, n, z) ? PO(m, n, v, z) : void 0, O.shown),
      D = E ? je(l, E, p, h) : null;
    return O === c ? D : (0, Gs.jsx)(o.Provider, {
      value: O,
      children: D
    });
  }
  function io(t, e) {
    let n = Yc(t),
      {
        context: i,
        provides: l,
        keyed: r
      } = Ks(t);
    for (let [c, f] of Object.entries(n.slots)) for (let p in f) {
      let s = XO(f[p], p);
      s && l.add(s.slot), ng(f[p]) === "key" && r.add(c);
    }
    let o = js(t.name ?? ""),
      a = {};
    function u(c) {
      let [f, p] = ig(c, n.options),
        s = ii(t, f);
      return e.root ? Kt(s, "root", ...ig(p, n.slots.root ?? {}), e.root) : (0, Gs.jsx)(Ul, {
        handle: s,
        children: c.children
      });
    }
    u.displayName = o, a.Root = u;
    for (let [c, f] of Object.entries(e)) {
      if (c === "root") continue;
      let p = n.slots[c] ?? {},
        s = Object.keys(p).filter(S => ng(p[S]) === "id"),
        d = Object.keys(p).find(S => ng(p[S]) === "key"),
        y = S => {
          let [O, h] = ig(S, p);
          S.id !== void 0 && (h.id = S.id);
          for (let g of s) {
            let v = mt.useId();
            O[g] ??= v;
          }
          let m = mt.useContext(i);
          d && (O.id ??= m?.handle.api?.internal.keyOf(O[d]));
          for (let g in p) {
            let v = p[g],
              E = XO(v, g);
            if (!E || O[g] !== void 0) continue;
            let D = m?.around[E.slot];
            if (!D && v.required) throw new Error("<".concat(y.displayName, "> must be used inside <").concat(o, "").concat(js(E.slot), ">."));
            O[g] = D?.[E.prop];
          }
          return Kt(t, c, O, h, f);
        };
      y.displayName = o + js(c), a[js(c)] = y;
    }
    return a;
  }
  var Zs = ve.createContext(null),
    pz = () => () => {},
    hz = () => 0;
  function _a(t) {
    return gz(ve.useContext(Zs), t);
  }
  function gz(t, e) {
    let n = t ? () => Dl(t.instance) : hz;
    return ve.useSyncExternalStore(t ? t.instance.subscribe : pz, n, n), t ? {
      name: t.name,
      disabled: t.disabled,
      props: i => {
        let l = i["aria-labelledby"],
          r = no(t, "control", {
            id: (e ?? i).id,
            describedBy: i["aria-describedby"]
          }, {
            ...i,
            id: void 0,
            "aria-labelledby": Cl(l) ? void 0 : l
          });
        return {
          ...r,
          "aria-labelledby": r["aria-labelledby"] ?? l,
          "data-slot": i["data-slot"]
        };
      }
    } : null;
  }
  function IO(t, e) {
    let n = ve.isValidElement(e) ? e.props["aria-describedby"] : void 0;
    if (n === void 0 || !ve.isValidElement(e)) return [t, e];
    let i = ve.cloneElement(e, {
      "aria-describedby": void 0
    });
    return [{
      ...t,
      "aria-describedby": n
    }, i];
  }
  function Fs(t, e, n, i) {
    return !t && !i ? n : (l, r) => {
      let [o, a] = t ? IO(l, n) : [l, n];
      return ve.createElement(ve.Fragment, null, je(e, t ? t.props(o) : o, a, r), i);
    };
  }
  var vz = () => {};
  function WO(t, e) {
    return {
      disabled: t.disabled || e?.disabled,
      readOnly: t.readOnly,
      required: t.required
    };
  }
  function $O(t, e, n, i) {
    return {
      name: e?.name,
      ...t,
      value: n,
      defaultValue: i,
      onChange: t.onChange ?? (n === void 0 ? void 0 : vz)
    };
  }
  function tA({
    value: t,
    defaultValue: e,
    onValueChange: n,
    controller: i,
    debug: l,
    render: r,
    ...o
  }) {
    let a = _a(),
      u = ii(hw, {
        value: t,
        defaultValue: e,
        onValueChange: n,
        controller: i,
        debug: l
      }),
      c = {
        ...$O(o, a, t, e),
        render: Fs(a, "input", r)
      };
    return Kt(u, "root", WO(o, a), c, "input");
  }
  var yz = io(gw, {
    clear: "button"
  });
  var $8 = yz.Clear;
  var eA = '[data-slot="slider"],[data-slot="color-picker"],[data-slot="date-input"],[data-slot="time-input"],input:not([type="hidden"]):not([aria-hidden="true"]),select,textarea,[data-slot="checkbox-group"],[role="checkbox"],[role="switch"],[role="radiogroup"],[role="radio"],[role="combobox"],[role="slider"],[role="spinbutton"],[role="textbox"],[role="listbox"],[data-slot="file-input-trigger"]',
    nA = t => t.matches('[data-slot="slider"]') && !t.querySelector('[data-slot="slider-thumb"][data-index="1"]'),
    bz = t => t.matches(eA) && !nA(t);
  function iA(t, e = () => !0) {
    if (bz(t)) return t;
    for (let n of Array.from(t.querySelectorAll(eA))) if (e(n) && !nA(n)) return n;
  }
  function lA(t, e) {
    let n = t.getAttribute("role"),
      i = n === "checkbox" || n === "switch" || n === "radio" || t instanceof HTMLInputElement && (t.type === "checkbox" || t.type === "radio"),
      l = t instanceof HTMLButtonElement && !n;
    i || l || n === "radiogroup" ? t.click() : n === "group" ? (t.querySelector("input:not([type='hidden'])") ?? t.querySelector('[tabindex="0"]'))?.focus() : t.focus(), e?.preventDefault();
  }
  var cg = ["valueMissing", "typeMismatch", "patternMismatch", "tooLong", "tooShort", "rangeUnderflow", "rangeOverflow", "stepMismatch", "badInput", "customError"],
    sg = {
      valid: !0,
      flags: {},
      message: ""
    };
  function Sz(t) {
    return t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement || !!Dn(t) || wz(t);
  }
