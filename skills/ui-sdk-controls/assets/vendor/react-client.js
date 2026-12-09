var X1 = mn((bN, j1) => {
    "use strict";

    function Y1() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Y1);
      } catch (t) {
        console.error(t);
      }
    }
    Y1(), j1.exports = V1();
  });
  function ki(t, e, n) {
    let i = t.style.getPropertyValue(e),
      l = t.style.getPropertyPriority(e);
    t.style.setProperty(e, n);
    let r = t.style.getPropertyValue(e);
    return () => {
      t.style.getPropertyValue(e) === r && (i ? t.style.setProperty(e, i, l) : t.style.removeProperty(e));
    };
  }
  function Ep(t) {
    if (!(typeof CSS > "u" || !CSS.registerProperty)) {
      for (let e of t) if (!yS.has(e)) {
        yS.add(e);
        try {
          CSS.registerProperty({
            name: e,
            syntax: "*",
            inherits: !1
          });
        } catch {}
      }
    }
  }
  function SS(t) {
    if (Sp.has(t)) return Sp.get(t);
    let e;
    for (let i = t; i && !e; i = i.defaultView?.frameElement?.ownerDocument) e = i.head?.querySelector('meta[property="csp-nonce"]');
    let n = e ? e.nonce || e.getAttribute("nonce") || "" : null;
    return Sp.set(t, n), n;
  }
  function xl(t, e, n) {
    if (!t.head) return;
    let i = t.defaultView;
    SS(t) === "" && i && "adoptedStyleSheets" in t ? Q2(t, i, e, n) : K2(t, e, n);
  }
  function K2(t, e, n) {
    let i = t.getElementById(e);
    if (i) {
      if (wp.get(i) === n) return;
      i.textContent !== n && (i.textContent = n), wp.set(i, n);
      return;
    }
    let l = t.createElement("style");
    l.id = e;
    let r = SS(t);
    r && (l.nonce = r), l.textContent = n, wp.set(l, n);
    let o = t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
    o.length ? o[o.length - 1].after(l) : t.head.prepend(l);
  }
  function Q2(t, e, n, i) {
    let l = bS().get(t);
    l || bS().set(t, l = new Map());
    let r = l.get(n);
    r || l.set(n, r = {
      sheet: new e.CSSStyleSheet(),
      css: ""
    }), r.css !== i && (r.sheet.replaceSync(i), r.css = i), t.adoptedStyleSheets.includes(r.sheet) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, r.sheet]);
  }
  function zc(t) {
    xl(t, "ui-sdk-hidden", '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }');
  }
  function Xr(t) {
    typeof window > "u" || (performance.getEntriesByType("paint").length ? ha ? ha.push(t) : (ha = [t], (window.requestIdleCallback ?? setTimeout)(() => {
      let e = ha;
      ha = void 0, e.forEach(n => n());
    })) : t());
  }
  function wS(t) {
    let e,
      n = requestAnimationFrame(() => {
        e = setTimeout(t);
      });
    return () => {
      cancelAnimationFrame(n), clearTimeout(e);
    };
  }
  var yS,
    bS,
    Sp,
    wp,
    ha,
    Bi = Dt(() => {
      yS = new Set();
      bS = () => globalThis[Symbol.for("ui-sdk.styles@1")] ??= new WeakMap(), Sp = new WeakMap();
      wp = new WeakMap();
    });
  function W(t, e, n, i) {
    return t.addEventListener(e, n, i), () => t.removeEventListener(e, n, i);
  }
  function Vi(t) {
    let e = "nativeEvent" in t ? t.nativeEvent : t;
    return e.isComposing === !0 || e.keyCode === 229;
  }
  var Ve = Dt(() => {});
  function Qc() {
    return zt && (/iP(hone|ad|od)/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function Zc(t) {
    return !!t && zt && getComputedStyle(t).direction === "rtl";
  }
  var zt,
    sn = Dt(() => {
      zt = typeof window < "u" && typeof document < "u";
    });
  var ah = {};
  Tg(ah, {
    announce: () => oh,
    prepareAnnouncements: () => u3,
    setAnnouncer: () => a3
  });
  function a3(t) {
    us = t;
  }
  function rh(t, e) {
    let n = wE.get(t);
    n || wE.set(t, n = {});
    let i = n[e];
    if (i?.isConnected) return i;
    let l = t.createElement("div");
    return l.setAttribute("role", e === "assertive" ? "alert" : "status"), l.setAttribute("aria-live", e), l.setAttribute("aria-atomic", "true"), l.setAttribute("data-ui-sdk-announcer", e === "assertive" ? "assertive" : ""), l.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", t.body.append(l), n[e] = l, l;
  }
  function u3(t) {
    us || !t.body || (rh(t, "polite"), rh(t, "assertive"));
  }
  function oh(t, {
    priority: e = "polite",
    doc: n = typeof document > "u" ? void 0 : document
  } = {}) {
    if (!t) return;
    if (us) return us(t, e);
    if (!n?.body) return;
    let i = rh(n, e);
    i.textContent = "", clearTimeout(EE[e]), EE[e] = setTimeout(() => {
      i.textContent = t;
    }, 100);
  }
  var wE,
    us,
    EE,
    cs = Dt(() => {
      wE = new WeakMap(), EE = {};
    });
  function ms(t, e = !1) {
    return t === "start" ? e ? "right" : "left" : t === "end" ? e ? "left" : "right" : t;
  }
  var sh = Dt(() => {});
  function gs(t) {
    return t.towardMore ? !t.atLargest && t.expandOnScroll ? "sheet" : "scroll" : t.scrollAtStart ? "sheet" : "scroll";
  }
  var bh = Dt(() => {});
  function q3(t, e) {
    return t * e / (1 - e);
  }
  function Sh(t) {
    let {
      extent: e,
      velocity: n,
      candidates: i
    } = t;
    if (Math.abs(n) < t.minFlingVelocity) return ei(i, e);
    let l = e + q3(n, t.rate),
      r = k3(i, e, Math.sign(n)),
      o = ei(i, l);
    return (n > 0 ? i[o] <= e + .5 : i[o] >= e - .5) && r !== -1 && (o = r), !t.skipSnapPoints && r !== -1 && (o = n > 0 ? Math.min(o, r) : Math.max(o, r)), o;
  }
  function ei(t, e) {
    let n = 0;
    for (let i = 1; i < t.length; i++) Math.abs(t[i] - e) < Math.abs(t[n] - e) && (n = i);
    return n;
  }
  function k3(t, e, n) {
    if (n > 0) return t.findIndex(i => i > e + .5);
    for (let i = t.length - 1; i >= 0; i--) if (t[i] < e - .5) return i;
    return -1;
  }
  var vs = Dt(() => {});
  function Eh(t, e, n = wh) {
    return t <= 0 ? 0 : (1 - 1 / (t * n / e + 1)) * e;
  }
  function ys(t, e, n = wh) {
    return t <= 0 ? 0 : (1 / (1 - Math.min(t / e, .999999)) - 1) * e / n;
  }
  function JE(t, e, n = wh) {
    if (t <= 0) return 1;
    let i = t * n / e + 1;
    return n / (i * i);
  }
  var wh,
    PE = Dt(() => {
      wh = .55;
    });
  function $r(t, e, n, i) {
    let l = 2 * Math.PI / (t * 1e3),
      r = e;
    return Math.abs(r - 1) < 1e-6 ? V3(l, n, i) : r < 1 ? B3(l, r, n, i) : Y3(l, r, n, i);
  }
  function B3(t, e, n, i) {
    let l = e * t,
      r = t * Math.sqrt(1 - e * e),
      o = (i + l * n) / r;
    return {
      position: a => Math.exp(-l * a) * (n * Math.cos(r * a) + o * Math.sin(r * a)),
      velocity: a => {
        let u = Math.cos(r * a),
          c = Math.sin(r * a);
        return Math.exp(-l * a) * ((o * r - l * n) * u - (n * r + l * o) * c);
      }
    };
  }
  function V3(t, e, n) {
    let i = n + t * e;
    return {
      position: l => Math.exp(-t * l) * (e + i * l),
      velocity: l => Math.exp(-t * l) * (i - t * (e + i * l))
    };
  }
  function Y3(t, e, n, i) {
    let l = Math.sqrt(e * e - 1),
      r = -t * (e + l),
      o = -t * (e - l),
      a = (i - r * n) / (o - r),
      u = n - a;
    return {
      position: c => a * Math.exp(o * c) + u * Math.exp(r * c),
      velocity: c => a * o * Math.exp(o * c) + u * r * Math.exp(r * c)
    };
  }
  function bs(t, {
    positionTolerance: e = .5,
    velocityTolerance: n = .02,
    step: i = 1,
    limit: l = 1e4
  } = {}) {
    for (let r = 0; r <= l; r += i) if (Math.abs(t.position(r)) <= e && Math.abs(t.velocity(r)) <= n) return r;
    return l;
  }
  function Ss(t, e, n, i, l = 1e3 / 120) {
    let r = n - e;
    if (Math.abs(r) < 1e-6) return "linear";
    let o = [];
    for (let a = 0; a < i; a += l) o.push(j3(1 + t.position(a) / r));
    return o.push("1"), "linear(".concat(o.join(", "), ")");
  }
  function j3(t) {
    return String(Math.round(t * 1e4) / 1e4);
  }
  var ws = Dt(() => {});
  function se(t, e) {
    return {
      phase: "idle",
      extent: t,
      restingIndex: e
    };
  }
  function Es(t, e, n) {
    switch (e.type) {
      case "down":
        return G3(t, e, n);
      case "move":
        return K3(t, e, n);
      case "up":
        return F3(t, e, n);
      case "settled":
        return J3(t);
      case "rest":
        return P3(t, e, n);
      case "snap-to":
        return I3(t, e, n);
      case "nudge":
        return W3(t, e, n);
      case "close":
        return Rl(t, n, {
          targetIndex: -1,
          motion: Th(t, e.time),
          time: e.time,
          reason: "imperative",
          outcome: {
            type: "dismiss",
            reason: "imperative"
          }
        });
    }
  }
  function Th(t, e) {
    if (t.phase !== "settling") return {
      extent: t.extent,
      velocity: 0
    };
    let n = $r(t.response, t.dampingRatio, t.from - t.to, t.velocity),
      i = Math.max(0, e - t.startTime);
    return {
      extent: t.to + n.position(i),
      velocity: n.velocity(i)
    };
  }
  function G3(t, e, n) {
    let i = e.pointer === "mouse" ? n.physics.mouseSlop : n.physics.touchSlop;
    if (t.phase === "idle" && t.restingIndex >= 0) return {
      state: {
        ...t,
        phase: "pending",
        originX: e.x,
        originY: e.y,
        slop: i
      },
      effects: en
    };
    if (t.phase !== "settling") return {
      state: t,
      effects: en
    };
    let {
      extent: l
    } = Th(t, e.time);
    return {
      state: {
        phase: "dragging",
        extent: l,
        restingIndex: t.restingIndex,
        anchorY: e.y,
        anchorExtent: $3(l, n),
        lastY: e.y,
        isScrollingContent: !1
      },
      effects: [{
        type: "move",
        extent: l
      }]
    };
  }
  function K3(t, e, n) {
    return t.phase === "pending" ? Q3(t, e, n) : t.phase === "scrolling" && n.contentScroll ? n.contentScroll.move(t, e) : t.phase === "dragging" ? Z3(t, e, n) : {
      state: t,
      effects: en
    };
  }
  function Q3(t, e, n) {
    let i = e.x - t.originX,
      l = e.y - t.originY;
    if (Math.max(Math.abs(i), Math.abs(l)) < t.slop) return {
      state: t,
      effects: en
    };
    if (Math.abs(i) > Math.abs(l)) return {
      state: se(t.extent, t.restingIndex),
      effects: en
    };
    let r = n.contentScroll?.claim(t, e, l < 0, n);
    if (r) return {
      state: r,
      effects: en
    };
    let o = {
        ...Oh(t, t.originY + Math.sign(l) * t.slop),
        lastY: e.y
      },
      a = IE(o.anchorExtent + (o.anchorY - e.y), n);
    return {
      state: {
        ...o,
        extent: a
      },
      effects: [{
        type: "move",
        extent: a
      }]
    };
  }
  function Oh(t, e) {
    return {
      phase: "dragging",
      extent: t.extent,
      restingIndex: t.restingIndex,
      anchorY: e,
      anchorExtent: t.extent,
      lastY: e,
      isScrollingContent: !1
    };
  }
  function Z3(t, e, n) {
    let i = t.lastY - e.y,
      l = t.isScrollingContent ? {
        anchorY: t.lastY,
        anchorExtent: t.extent
      } : t,
      r = l.anchorExtent + (l.anchorY - e.y),
      o = n.contentScroll?.drag(t, e, i, r, n);
    if (o) return o;
    let a = IE(r, n);
    return {
      state: {
        ...t,
        anchorY: l.anchorY,
        anchorExtent: l.anchorExtent,
        extent: a,
        lastY: e.y,
        isScrollingContent: !1
      },
      effects: [{
        type: "move",
        extent: a
      }]
    };
  }
  function F3(t, e, n) {
    if (t.phase === "pending" || t.phase === "scrolling") return {
      state: se(t.extent, t.restingIndex),
      effects: en
    };
    if (t.phase !== "dragging") return {
      state: t,
      effects: en
    };
    let i = n.contentScroll?.release(t, e, n);
    if (i) return i;
    let l = -e.velocity * t4(t.extent, n),
      r = [0, ...WE(n)],
      o = n.physics,
      a = {
        candidates: r,
        rate: o.projectionRate,
        minFlingVelocity: o.minFlingVelocity,
        skipSnapPoints: o.skipSnapPoints
      },
      u = Sh({
        ...a,
        extent: t.extent,
        velocity: l
      }),
      c = {
        motion: {
          extent: t.extent,
          velocity: l
        },
        time: e.time,
        reason: "swipe"
      };
    if (n.dismissible) return u > 0 ? Rl(t, n, {
      ...c,
      targetIndex: u - 1
    }) : Rl(t, n, {
      ...c,
      targetIndex: -1,
      outcome: {
        type: "dismiss",
        reason: "swipe"
      }
    });
    let f = t.anchorExtent + (t.anchorY - t.lastY),
      p = Sh({
        ...a,
        extent: f,
        velocity: -e.velocity
      }) === 0,
      s = Math.max(0, u - 1);
    return p ? Rl(t, n, {
      ...c,
      targetIndex: 0,
      outcome: {
        type: "attempt-dismiss",
        reason: "swipe"
      }
    }) : Rl(t, n, {
      ...c,
      targetIndex: s
    });
  }
  function J3(t) {
    return t.phase !== "settling" ? {
      state: t,
      effects: en
    } : {
      state: se(t.to, t.targetIndex),
      effects: en
    };
  }
  function P3(t, e, n) {
    if (e.extent < 1 && n.dismissible) return {
      state: se(0, -1),
      effects: [{
        type: "dismiss",
        reason: "swipe"
      }]
    };
    let i = ei(WE(n), e.extent),
      l = i === t.restingIndex ? [] : [{
        type: "snap",
        id: n.snapPoints[i].id,
        reason: "swipe"
      }];
    return {
      state: se(e.extent, i),
      effects: l
    };
  }
  function I3(t, e, n) {
    let i = n.snapPoints.findIndex(l => l.id === e.id);
    return i === -1 || t.phase === "dragging" ? {
      state: t,
      effects: en
    } : Rl(t, n, {
      targetIndex: i,
      motion: Th(t, e.time),
      time: e.time,
      reason: e.reason
    });
  }
  function W3(t, e, n) {
    return t.phase !== "idle" || t.restingIndex < 0 ? {
      state: t,
      effects: en
    } : Rl(t, n, {
      targetIndex: t.restingIndex,
      motion: {
        extent: t.extent,
        velocity: -X3
      },
      time: e.time,
      reason: "imperative"
    });
  }
  function Rl(t, e, n) {
    let {
        targetIndex: i,
        motion: l,
        time: r,
        reason: o
      } = n,
      a = e.physics,
      u = i < 0 ? 0 : e.snapPoints[i].extent,
      f = Math.abs(l.velocity) >= a.minFlingVelocity ? a.momentumDampingRatio : a.dampingRatio,
      p = {
        phase: "settling",
        extent: l.extent,
        restingIndex: t.restingIndex,
        targetIndex: i,
        from: l.extent,
        to: u,
        velocity: l.velocity,
        response: a.response,
        dampingRatio: f,
        startTime: r
      },
      s = [{
        type: "settle",
        from: l.extent,
        to: u,
        velocity: l.velocity,
        response: a.response,
        dampingRatio: f
      }];
    return i >= 0 && i !== t.restingIndex && s.push({
      type: "snap",
      id: e.snapPoints[i].id,
      reason: o
    }), n.outcome && s.push(n.outcome), {
      state: p,
      effects: s
    };
  }
  function IE(t, e) {
    let n = to(e),
      {
        coefficient: i,
        dimension: l
      } = Ah(e);
    if (t > n) return n + Eh(t - n, l, i);
    if (e.dismissible) return Math.max(0, t);
    let r = e.snapPoints[0].extent;
    return t < r ? r - Eh(r - t, l, i) : t;
  }
  function $3(t, e) {
    let n = to(e),
      {
        coefficient: i,
        dimension: l
      } = Ah(e);
    if (t > n) return n + ys(t - n, l, i);
    let r = e.snapPoints[0].extent;
    return !e.dismissible && t < r ? r - ys(r - t, l, i) : t;
  }
  function Ah(t) {
    return {
      coefficient: t.physics.rubberBand,
      dimension: t.physics.rubberBandDimension ?? t.dimension
    };
  }
  function t4(t, e) {
    let {
        coefficient: n,
        dimension: i
      } = Ah(e),
      l = to(e),
      r = e.snapPoints[0].extent,
      o = t > l ? t - l : !e.dismissible && t < r ? r - t : 0;
    return o <= 0 ? 1 : JE(ys(o, i, n), i, n);
  }
  function to(t) {
    return t.snapPoints[t.snapPoints.length - 1].extent;
  }
  function WE(t) {
    return t.snapPoints.map(e => e.extent);
  }
  var en,
    X3,
    Ts = Dt(() => {
      vs();
      PE();
      ws();
      en = [], X3 = 1;
    });
  var $E,
    tT,
    eT = Dt(() => {
      bh();
      Ts();
      $E = [], tT = {
        claim(t, e, n, i) {
          if (!(!e.scroll || gs({
            towardMore: n,
            scrollAtStart: e.scroll.atStart,
            atLargest: t.extent >= to(i) - .5,
            expandOnScroll: i.expandOnScroll
          }) !== "scroll")) return {
            phase: "scrolling",
            extent: t.extent,
            restingIndex: t.restingIndex,
            lastY: e.y
          };
        },
        move(t, e) {
          return e.y > t.lastY && e.scroll?.atStart ? {
            state: Oh(t, e.y),
            effects: $E
          } : {
            state: {
              ...t,
              lastY: e.y
            },
            effects: $E
          };
        },
        drag(t, e, n, i, l) {
          let r = e.scroll;
          if (!r) return;
          if (t.isScrollingContent && (n > 0 ? !r.atEnd : !r.atStart)) {
            let c = [{
              type: "scroll",
              delta: n
            }];
            return {
              state: {
                ...t,
                lastY: e.y
              },
              effects: c
            };
          }
          let o = to(l);
          if (!(n > 0 && i > o && t.extent <= o && !r.atEnd)) return;
          let a = [{
            type: "scroll",
            delta: i - o
          }];
          return t.extent !== o && a.unshift({
            type: "move",
            extent: o
          }), {
            state: {
              ...t,
              extent: o,
              anchorY: e.y,
              anchorExtent: o,
              lastY: e.y,
              isScrollingContent: !0
            },
            effects: a
          };
        },
        release(t, e, n) {
          if (!t.isScrollingContent) return;
          let i = n.snapPoints.length - 1,
            l = [{
              type: "fling-scroll",
              velocity: -e.velocity
            }];
          return t.restingIndex !== i && l.push({
            type: "snap",
            id: n.snapPoints[i].id,
            reason: "swipe"
          }), {
            state: se(t.extent, i),
            effects: l
          };
        }
      };
    });
  var Os,
    nT = Dt(() => {
      Os = {
        ios: {
          response: .34,
          dampingRatio: 1,
          momentumDampingRatio: .88,
          projectionRate: .99,
          minFlingVelocity: .5,
          skipSnapPoints: !0,
          rubberBand: 1.9,
          rubberBandDimension: 24,
          touchSlop: 8,
          mouseSlop: 4,
          dim: .2,
          velocityHorizon: 70
        }
      };
    });
  function e4(t) {
    return String(t);
  }
  function n4(t, e) {
    if (typeof t == "number") return t <= 1 ? t * e.container : t;
    if (t === "content") return e.content;
    let n = parseFloat(t);
    return t.endsWith("rem") ? n * e.rootFontSize : t.endsWith("%") ? n / 100 * e.container : t.endsWith("px") ? n : NaN;
  }
  function iT(t, e) {
    let n = t.map((l, r) => ({
        value: l,
        index: r,
        extent: Math.min(n4(l, e), e.content)
      })).filter(l => l.extent > 0).sort((l, r) => l.extent - r.extent || l.index - r.index),
      i = [];
    for (let l of n) {
      let r = e4(l.value),
        o = i[i.length - 1];
      if (o && l.extent - o.extent < 1) {
        o.ids.push(r), l.index > o.index && Object.assign(o, {
          id: r,
          value: l.value,
          index: l.index
        }), o.extent = Math.max(o.extent, l.extent);
        continue;
      }
      i.push({
        id: r,
        value: l.value,
        extent: Math.round(l.extent * 100) / 100,
        ids: [r],
        index: l.index
      });
    }
    return i.map(({
      index: l,
      ...r
    }) => r);
  }
  function _l(t, e) {
    if (e == null) return -1;
    let n = String(e);
    return t.findIndex(i => i.ids.includes(n));
  }
  function lT(t, e, n) {
    let i = _l(t, n),
      l = _l(t, e);
    return i >= 0 && l >= 0 && l <= i;
  }
  var rT = Dt(() => {});
  function i4(t, e, n) {
    let i = Math.max(0, e.layoutHeight - e.offsetTop - e.height);
    return Math.abs(e.height - e.layoutHeight) <= 1 && oT.set(t, e.scale), n > 0 ? Math.round(Math.min(n, i)) : e.scale > (oT.get(t) ?? 1) + .01 ? 0 : Math.round(i);
  }
  function xs(t, e) {
    let n = t.ownerDocument.defaultView,
      i = n?.visualViewport;
    if (!n || !i) return () => {};
    let l = null,
      r = a => {
        let u = i4(n, a, 0),
          c = l !== null && u !== l;
        l = u, c && e?.before(), t.style.setProperty("--keyboard-inset", "".concat(u, "px")), t.style.setProperty("--visual-viewport-height", "".concat(Math.round(a.height), "px")), u > 0 ? t.setAttribute("data-keyboard", "") : t.removeAttribute("data-keyboard"), c && e?.after();
      };
    r(As.get(n) ?? Mh(n, i));
    let o = r4(n, i, r);
    return () => {
      o(), t.style.removeProperty("--keyboard-inset"), t.style.removeProperty("--visual-viewport-height"), t.removeAttribute("data-keyboard");
    };
  }
  function Mh(t, e) {
    return {
      width: e.width,
      layoutHeight: t.innerHeight,
      height: e.height,
      offsetTop: e.offsetTop,
      scale: e.scale
    };
  }
  function l4(t, e) {
    let n = new Set(),
      i = o => {
        let a = Mh(t, e);
        for (let u of n) u(a, o);
      };
    e.addEventListener("resize", i), e.addEventListener("scroll", i);
    let r = {
      followers: n,
      stop: () => {
        e.removeEventListener("resize", i), e.removeEventListener("scroll", i), xh.delete(e);
      }
    };
    return xh.set(e, r), r;
  }
  function r4(t, e, n) {
    let {
      followers: i,
      stop: l
    } = xh.get(e) ?? l4(t, e);
    return i.add(n), () => {
      i.delete(n) && !i.size && l();
    };
  }
  function aT(t) {
    let e = t?.visualViewport;
    !t || !e || As.has(t) || (As.set(t, Mh(t, e)), setTimeout(() => As.delete(t)));
  }
  var oT,
    xh,
    As,
    Ms = Dt(() => {
      oT = new WeakMap();
      xh = new WeakMap();
      As = new WeakMap();
    });
  function Ch(t, e) {
    return ms(t, t === "start" || t === "end" ? Zc(e) : !1);
  }
  function Ll(t, e, n, i) {
    let l = ni(t);
    return i.y = (l ? n : e) * uT(t), i.x = l ? e : n, i;
  }
  function Aa(t, e) {
    let n = "".concat(Math.round(e * uT(t) * 100) / 100, "px");
    return ni(t) ? "0 ".concat(n, "") : "".concat(n, " 0");
  }
  function cT(t, e) {
    return ni(e) ? t.offsetHeight : t.offsetWidth;
  }
  function sT(t, e, n) {
    let i = Dh(t, e, n);
    if (!i) return null;
    let {
      start: l,
      end: r
    } = a4(i, n);
    return {
      atStart: l,
      atEnd: r,
      area: i
    };
  }
  function Dh(t, e, n) {
    let i = e.ownerDocument.defaultView;
    if (!i || !(t instanceof Element) || !e.contains(t)) return null;
    let l = ni(n);
    for (let r = t; r && r !== e.parentElement; r = r.parentElement) {
      if (!(l ? r.scrollHeight > r.clientHeight + 1 : r.scrollWidth > r.clientWidth + 1) || !(r instanceof HTMLElement)) continue;
      let a = l ? i.getComputedStyle(r).overflowY : i.getComputedStyle(r).overflowX;
      if (/auto|scroll/.test(a)) return r;
    }
    return null;
  }
  function o4(t, e) {
    if (ni(e)) {
      let r = t.scrollHeight - t.clientHeight;
      return {
        position: e === "bottom" ? t.scrollTop : r - t.scrollTop,
        max: r
      };
    }
    let n = t.scrollWidth - t.clientWidth,
      i = Math.abs(t.scrollLeft),
      l = Zc(t) ? n - i : i;
    return {
      position: e === "right" ? l : n - l,
      max: n
    };
  }
  function a4(t, e) {
    let {
      position: n,
      max: i
    } = o4(t, e);
    return {
      start: n <= .5,
      end: n >= i - 1
    };
  }
  function zh(t, e, n) {
    if (ni(e)) t.scrollTop += e === "bottom" ? n : -n;else {
      let i = e === "right" ? n : -n;
      t.scrollLeft += Zc(t) ? -i : i;
    }
  }
  var ni,
    uT,
    Nh = Dt(() => {
      sn();
      sh();
      ni = t => t === "bottom" || t === "top", uT = t => t === "bottom" || t === "right" ? 1 : -1;
    });
  function Ds(t, e) {
    t.requestAnimationFrame(() => t.requestAnimationFrame(e));
  }
  function zs(t) {
    return t === "bottom" ? -Qi : -32;
  }
  function Hl(t, e) {
    let n = Object.entries(e).map(([i, l]) => ki(t, i, l));
    return () => n.forEach(i => i());
  }
  var Cs,
    Qi,
    fT,
    dT,
    Ns = Dt(() => {
      Bi();
      Cs = 1e3;
      Qi = 120;
      fT = 200, dT = 150;
    });
  function mT(t, e, n = -1) {
    let i = n < 0 ? 0 : e[n],
      l = n < 0 ? e[0] : e[n + 1];
    return l === void 0 || l <= i ? t > i ? 1 : 0 : Rh((t - i) / (l - i));
  }
  function pT(t, e) {
    let n = e[e.length - 1],
      i = e.length > 1 ? e[e.length - 2] : 0;
    return n <= i ? t >= n ? 1 : 0 : Rh((t - i) / (n - i));
  }
  function hT(t, e) {
    let n = e[e.length - 1];
    return n > 0 ? Rh(t / n) : 0;
  }
  var Rh,
    gT = Dt(() => {
      Rh = t => Math.max(0, Math.min(1, t));
    });
  function wT(t) {
    let e = t.defaultView?.CSS;
    if (!(Lh.has(t) || !e?.registerProperty)) {
      Lh.add(t);
      for (let n of _h) try {
        e.registerProperty({
          name: n,
          syntax: "<number>",
          inherits: !1,
          initialValue: "0"
        });
      } catch {}
    }
  }
  function ET() {
    typeof document < "u" && !Lh.has(document) && Xr(() => wT(document));
  }
  function TT(t) {
    wT(t.sheet.ownerDocument);
    let e = [1],
      n = -1,
      i = [],
      l = new Map(),
      r = {
        dim: 0,
        progress: 0,
        expand: 0
      },
      o;
    function a(T) {
      e = T.snapExtents.length ? T.snapExtents : [1], n = T.undimmedIndex;
    }
    function u(T, N = r) {
      return N.dim = Rs(mT(T, e, n)), N.progress = Rs(hT(T, e)), N.expand = Rs(pT(T, e)), N;
    }
    let c = !1;
    function f(T, {
      rest: N = !1
    } = {}) {
      if (!c) {
        E(), u(T), p(r.dim), y(t.sheet, r), d(r.progress);
        for (let M of t.outlets()) y(M.el, r), M.keyframes && S(M, r.expand, N);
        N && t.themeColor?.(r.dim);
      }
    }
    function p(T) {
      let N = t.backdrop();
      N && (N.style.opacity = String(T));
      let M = s();
      M && (M.currentTime = T * 1e3);
    }
    function s() {
      return !t.dimmed || o || (o = t.dimmed.animate({
        opacity: [0, 1]
      }, {
        ...yT,
        duration: 1e3,
        fill: "both"
      }), o.pause(), o.currentTime = 0), o;
    }
    function d(T) {
      let N = t.ancestors();
      for (let M = 0; M < N.length; M++) N[M].style.setProperty("--drawer-stack", String(M + T));
    }
    function y(T, {
      dim: N,
      progress: M,
      expand: V
    }) {
      T.style.setProperty("--drawer-progress", String(M)), T.style.setProperty("--drawer-dim", String(N)), T.style.setProperty("--drawer-expand", String(V));
    }
    function S(T, N, M) {
      let V = l.get(T.el);
      V || (V = T.el.animate(bT(T.keyframes), {
        duration: 1e3,
        fill: "both"
      }), V.pause(), l.set(T.el, V)), V.currentTime = N * 1e3, M && (V.commitStyles?.(), V.cancel(), l.delete(T.el));
    }
    function O(T) {
      if (c) return;
      if (E(), D(), !u4()) return f(T.type === "settle" ? T.extentAt(T.duration) : 0, {
        rest: !0
      });
      let N = g(T);
      s();
      let M = T.type === "settle" ? {
          duration: Math.max(1, T.duration),
          fill: "both"
        } : {
          timeline: T.timeline,
          fill: "both"
        },
        V = (P, K, k, G) => {
          let Z = P.animate(K, {
            ...M,
            ...G,
            easing: c4(k)
          });
          T.type === "settle" && (Z.startTime = T.startTime), i.push(Z);
        },
        F = t.backdrop();
      F && V(F, {
        opacity: [0, 1]
      }, N.dim), t.dimmed && V(t.dimmed, {
        opacity: [0, 1]
      }, N.dim, yT), h(t.sheet, N, V), t.ancestors().forEach((P, K) => V(P, {
        "--drawer-stack": [K, K + 1]
      }, N.progress));
      for (let P of t.outlets()) h(P.el, N, V), P.keyframes && V(P.el, bT(P.keyframes), N.expand);
      if (T.type !== "settle") return;
      let Q = T.extentAt(T.duration);
      m(Q);
      let J = i;
      J[0] && (J[0].onfinish = () => i === J && E());
    }
    function h(T, N, M) {
      M(T, {
        "--drawer-progress": [0, 1]
      }, N.progress), M(T, {
        "--drawer-dim": [0, 1]
      }, N.dim), M(T, {
        "--drawer-expand": [0, 1]
      }, N.expand);
    }
    function m(T) {
      let N = u(T, {
        dim: 0,
        progress: 0,
        expand: 0
      });
      p(N.dim), y(t.sheet, N), d(N.progress);
      for (let M of t.outlets()) if (y(M.el, N), !!M.keyframes) for (let [V, F] of Object.entries(M.keyframes)) {
        let Q = F[N.expand >= .5 ? F.length - 1 : 0];
        M.el.style.setProperty(ST(V), String(Q));
      }
      t.themeColor?.(N.dim);
    }
    function g(T) {
      let N = {
          dim: [],
          progress: [],
          expand: []
        },
        M = {
          dim: 0,
          progress: 0,
          expand: 0
        },
        V = T.type === "settle" ? Math.max(2, Math.ceil(T.duration / vT) + 1) : 61;
      for (let F = 0; F < V; F++) {
        let Q = F / (V - 1),
          J = T.type === "settle" ? T.extentAt(Math.min(T.duration, F * vT)) : T.extentAt(Q);
        u(J, M), N.dim.push(M.dim), N.progress.push(M.progress), N.expand.push(M.expand);
      }
      return N;
    }
    function v(T) {
      for (let N of i) N.startTime = T;
    }
    function E() {
      if (i.length) {
        for (let T of i) T.cancel();
        i = [];
      }
    }
    function D() {
      for (let T of l.values()) T.cancel();
      l.clear();
    }
    function z() {
      c = !0, E(), D(), t.backdrop()?.style.removeProperty("opacity"), o?.cancel();
      for (let T of _h.slice(0, 3)) t.sheet.style.removeProperty(T);
      for (let T of t.outlets()) {
        for (let N of _h.slice(0, 3)) T.el.style.removeProperty(N);
        for (let N of Object.keys(T.keyframes ?? {})) T.el.style.removeProperty(ST(N));
      }
    }
    return {
      configure: a,
      compute: u,
      apply: f,
      play: O,
      sync: v,
      follow: O,
      stop: E,
      destroy: z
    };
  }
  function c4(t) {
    return "linear(".concat(t.map(Rs).join(", "), ")");
  }
  function ST(t) {
    return t.startsWith("--") ? t : t.replace(/[A-Z]/g, e => "-".concat(e.toLowerCase(), ""));
  }
  var vT,
    _h,
    Lh,
    u4,
    Rs,
    yT,
    bT,
    Hh = Dt(() => {
      gT();
      Bi();
      vT = 1e3 / 60, _h = ["--drawer-progress", "--drawer-dim", "--drawer-expand", "--drawer-stack"], Lh = new WeakSet();
      u4 = () => typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0, 1)"), Rs = t => Math.round(t * 1e4) / 1e4;
      yT = {
        pseudoElement: "::backdrop"
      };
      bT = t => t;
    });
  function f4(t, e, n = 0, i = t.length) {
    let l = i - n;
    if (l < 2) return 0;
    let r = t[i - 1];
    if (l < 4) return OT(t, e, n, i);
    let o = 0,
      a = 0,
      u = 0,
      c = 0,
      f = 0,
      p = 0,
      s = 0,
      d = 0;
    for (let O = n; O < i; O++) {
      let h = t[O] - r,
        m = e[O],
        g = h * h;
      o += 1, a += h, u += g, c += g * h, f += g * g, p += m, s += m * h, d += m * g;
    }
    let y = o * (u * f - c * c) - a * (a * f - c * u) + u * (a * c - u * u);
    return Math.abs(y) < 1e-9 ? OT(t, e, n, i) : (o * (s * f - c * d) - p * (a * f - c * u) + u * (a * d - s * u)) / y;
  }
  function OT(t, e, n, i) {
    let l = 0,
      r = 0,
      o = i - n;
    for (let c = n; c < i; c++) l += t[c] / o, r += e[c] / o;
    let a = 0,
      u = 0;
    for (let c = n; c < i; c++) {
      let f = t[c] - l;
      a += f * (e[c] - r), u += f * f;
    }
    return u > 0 ? a / u : 0;
  }
  function AT(t = {}) {
    let {
        horizon: e,
        staleAfter: n,
        maxSpeed: i,
        capacity: l
      } = {
        ...s4,
        ...t
      },
      r = new Float64Array(l),
      o = new Float64Array(l),
      a = new Float64Array(l),
      u = new Float64Array(l),
      c = 0,
      f = -1;
    function p(y, S) {
      c > 0 && y <= r[f] || (f = (f + 1) % l, r[f] = y, o[f] = S, c = Math.min(c + 1, l));
    }
    function s(y) {
      if (c < 2) return 0;
      let S = r[f];
      if (y - S > n) return 0;
      let O = 0;
      for (let m = c - 1; m >= 0; m--) {
        let g = (f - m + l) % l;
        S - r[g] > e || (a[O] = r[g], u[O] = o[g], O++);
      }
      let h = f4(a, u, 0, O);
      return Math.max(-i, Math.min(i, h));
    }
    function d() {
      c = 0, f = -1;
    }
    return {
      add: p,
      velocity: s,
      reset: d
    };
  }
  var s4,
    xT = Dt(() => {
      s4 = {
        horizon: 70,
        staleAfter: 40,
        maxSpeed: 8,
        capacity: 20
      };
    });
  function MT(t, e = !1, n) {
    let i = t.defaultView ?? window,
      l = c => n === void 0 || !("pointerId" in c) || c.pointerId === n,
      r = c => {
        l(c) && (c.preventDefault(), c.stopPropagation(), t.removeEventListener("click", r, !0));
      },
      o = () => {
        t.removeEventListener("click", r, !0), t.removeEventListener("pointerdown", a, !0), t.removeEventListener("pointerup", u, !0), t.removeEventListener("pointercancel", u, !0);
      },
      a = c => l(c) && o(),
      u = c => l(c) && i.setTimeout(o);
    if (t.addEventListener("click", r, !0), t.addEventListener("pointerdown", a, !0), !e) return i.setTimeout(o);
    t.addEventListener("pointerup", u, !0), t.addEventListener("pointercancel", u, !0);
  }
  var CT = Dt(() => {});
  function m4(t, e) {
    let n = [];
    for (let i = 0; i < t.duration; i += 1e3 / 60) n.push(e(t.extentAt(i)));
    return n.push(e(t.extentAt(t.duration))), n;
  }
  function DT(t) {
    let {
        sheet: e
      } = t,
      n = e.ownerDocument,
      i = n.defaultView ?? window,
      l = se(0, -1),
      r = 0,
      o = null,
      a = 0,
      u = 0,
      c = null,
      f = null,
      p = null,
      s = null,
      d = null,
      y = null,
      S = null,
      O = !1,
      h = !1,
      m = null,
      g = {
        x: 0,
        y: 0
      },
      v = AT({
        horizon: t.config().physics.velocityHorizon
      }),
      E = [W(n, "touchstart", rt, {
        capture: !0,
        passive: !0
      }), W(n, "touchmove", nt, {
        capture: !0,
        passive: !1
      }), W(n, "touchend", x, {
        capture: !0,
        passive: !0
      }), W(n, "touchcancel", x, {
        capture: !0,
        passive: !0
      }), W(e, "pointerdown", Y)],
      D = !1;
    function z(w) {
      D || (e.style.translate = Aa(t.side(), t.size() - w), r = w);
    }
    function T(w, C) {
      if (D) return;
      let _ = Es(l, w, t.config());
      l = _.state;
      let H = "time" in w ? w.time : performance.now();
      for (let X of _.effects) N(X, H, C);
      let B = l.phase === "dragging";
      B !== O && (O = B, t.onDragChange(O));
    }
    function N(w, C, _) {
      switch (w.type) {
        case "move":
          c ? (Q(), z(w.extent), t.onFrame(w.extent)) : (o = w.extent, P());
          return;
        case "settle":
          return M(w, C);
        case "scroll":
          return a += w.delta, P();
        case "fling-scroll":
          return d && (s = {
            velocity: w.velocity,
            startTime: C,
            startScroll: 0,
            area: d
          }), P();
        case "snap":
          return m = w.id, t.onSnap(w.id, w.reason, _);
        case "dismiss":
          return w.reason !== "swipe" ? void 0 : (p = "swipe", t.onDismiss(_));
        case "attempt-dismiss":
          return t.onDismissAttempt(_);
      }
    }
    function M(w, C) {
      Q(), o = null;
      let _ = t.closedExtent(),
        H = w.from <= 0 ? _ : w.from,
        B = w.to <= 0 ? _ : w.to,
        X = t.reducedMotion() && (H === _ || B === _),
        I = t.reducedMotion() ? F(H, B, X) : V(H, B, w);
      if (z(X ? Math.max(B, 0) : B), Math.abs(B - H) < .5 && w.velocity === 0 || I.duration === 0) return J();
      let st = t.size(),
        ft = t.side();
      c = X ? e.animate({
        opacity: H === _ ? [0, 1] : [1, 0]
      }, {
        duration: I.duration,
        fill: "both"
      }) : Math.abs(B - H) < 1 ? e.animate({
        translate: m4(I, Qt => Aa(ft, st - Qt))
      }, {
        duration: I.duration,
        fill: "backwards"
      }) : e.animate({
        translate: [Aa(ft, st - H), Aa(ft, st - B)]
      }, {
        duration: I.duration,
        easing: I.easing,
        fill: "backwards"
      }), X && (f = c);
      let yt = c;
      c.onfinish = () => {
        c === yt && J();
      }, c.startTime = C, t.onMotion({
        type: "settle",
        extentAt: I.extentAt,
        startTime: C,
        duration: I.duration
      });
    }
    function V(w, C, _) {
      let H = $r(_.response, _.dampingRatio, w - C, _.velocity),
        B = bs(H);
      return {
        duration: B,
        easing: Ss(H, w, C, B),
        extentAt: X => C + H.position(X)
      };
    }
    function F(w, C, _) {
      let H = _ ? dT : fT,
        B = X => 1 - (1 - X) ** 3;
      return {
        duration: H,
        easing: "cubic-bezier(0.33, 1, 0.68, 1)",
        extentAt: X => w + (C - w) * B(Math.min(1, X / H))
      };
    }
    function Q() {
      c?.cancel(), c = null, f && (f.cancel(), f = null);
    }
    function J() {
      if (Q(), T({
        type: "settled"
      }), l.phase === "idle") {
        if (l.restingIndex < 0) return p = null, m = null, t.onRest(null);
        m = t.config().snapPoints[l.restingIndex].id, t.onRest(m);
      }
    }
    function P() {
      u ||= i.requestAnimationFrame(K);
    }
    function K(w) {
      u = 0, a && d && (zh(d, t.side(), a), a = 0), s && k(w), o !== null && (z(o), o = null, t.onFrame(r));
    }
    function k(w) {
      if (!s) return;
      let C = Math.max(0, w - s.startTime),
        _ = s.velocity * (Uh ** C - 1) / Math.log(Uh);
      zh(s.area, t.side(), _ - s.startScroll), s.startScroll = _, Math.abs(s.velocity * Uh ** C) < .01 ? s = null : P();
    }
    function G(w) {
      return w instanceof Element && w.closest(d4) !== null;
    }
    function Z(w) {
      let C = sT(w, e, t.side());
      return d = C?.area ?? null, C && {
        atStart: C.atStart,
        atEnd: C.atEnd
      };
    }
    function rt(w) {
      if (y || w.touches.length > 1 || p || !t.owns(w.target) || G(w.target)) return;
      let C = w.changedTouches[0];
      y = {
        id: C.identifier,
        originX: C.clientX,
        originY: C.clientY
      }, s = null, v.reset(), Ll(t.side(), C.clientX, C.clientY, g), v.add(w.timeStamp, g.y), T({
        type: "down",
        time: w.timeStamp,
        x: g.x,
        y: g.y,
        pointer: "touch"
      }, w);
    }
    function nt(w) {
      let C = q(w.changedTouches);
      if (!C) return;
      Ll(t.side(), C.clientX, C.clientY, g), v.add(w.timeStamp, g.y);
      let _ = l.phase === "dragging",
        H = Z(w.target);
      if (T({
        type: "move",
        time: w.timeStamp,
        x: g.x,
        y: g.y,
        scroll: H
      }, w), l.phase === "pending") return L(w, C, H);
      l.phase === "dragging" && (w.cancelable ? w.preventDefault() : !_ && d && (d.style.overscrollBehavior = "none"));
    }
    function L(w, C, _) {
      if (!w.cancelable || !y) return;
      let H = Ll(t.side(), y.originX, y.originY, {
        x: 0,
        y: 0
      });
      if (Math.abs(g.y - H.y) < Math.abs(g.x - H.x)) return;
      let B = t.config().snapPoints.at(-1)?.extent ?? 0;
      (_ ? gs({
        towardMore: g.y < H.y,
        scrollAtStart: _.atStart,
        atLargest: r >= B - .5,
        expandOnScroll: t.config().expandOnScroll
      }) : "sheet") === "sheet" && w.preventDefault();
    }
    function x(w) {
      if (!q(w.changedTouches)) return;
      y = null, d && d.style.removeProperty("overscroll-behavior");
      let C = w.type === "touchcancel" ? 0 : v.velocity(w.timeStamp);
      T({
        type: "up",
        time: w.timeStamp,
        velocity: C
      }, w);
    }
    function q(w) {
      if (!y) return null;
      for (let C = 0; C < w.length; C++) if (w[C].identifier === y.id) return w[C];
      return null;
    }
    function Y(w) {
      if (w.pointerType === "touch" || w.button !== 0 || S !== null || p) return;
      let C = w.target;
      if (!t.owns(C) || G(C) || !(C instanceof Element) || !t.canMouseDrag(C)) return;
      S = w.pointerId, h = !1, s = null, v.reset(), Ll(t.side(), w.clientX, w.clientY, g), v.add(w.timeStamp, g.y), R = [W(n, "pointermove", b, {
        capture: !0
      }), W(n, "pointerup", A, {
        capture: !0
      }), W(n, "pointercancel", A, {
        capture: !0
      })];
      let _ = w.pointerType === "pen" ? "pen" : "mouse";
      T({
        type: "down",
        time: w.timeStamp,
        x: g.x,
        y: g.y,
        pointer: _
      }, w);
    }
    let R = [];
    function b(w) {
      if (w.pointerId !== S) return;
      let C = w.getCoalescedEvents?.();
      for (let _ of C?.length ? C : [w]) v.add(_.timeStamp, Ll(t.side(), _.clientX, _.clientY, g).y);
      if (Ll(t.side(), w.clientX, w.clientY, g), T({
        type: "move",
        time: w.timeStamp,
        x: g.x,
        y: g.y,
        scroll: Z(w.target)
      }, w), !(l.phase !== "dragging" || h)) {
        h = !0, n.getSelection()?.removeAllRanges(), e.style.userSelect = "none";
        try {
          e.setPointerCapture(w.pointerId);
        } catch {}
      }
    }
    function A(w) {
      if (w.pointerId !== S) return;
      S = null, R.forEach(_ => _()), R = [], e.style.removeProperty("user-select");
      let C = w.type === "pointercancel" ? 0 : v.velocity(w.timeStamp);
      T({
        type: "up",
        time: w.timeStamp,
        velocity: C
      }, w), h && MT(n);
    }
    return {
      open(w, C) {
        p = null, m = w, Q();
        let _ = t.config().snapPoints.findIndex(B => B.id === w);
        if (!C && _ >= 0) return l = se(t.config().snapPoints[_].extent, _), z(l.extent), t.onRest(w);
        l = se(0, -1), z(t.closedExtent()), T({
          type: "snap-to",
          time: performance.now() + Cs,
          id: w,
          reason: "imperative"
        });
        let H = c;
        H && Ds(i, B => {
          c !== H || l.phase !== "settling" || (H.startTime = B, l = {
            ...l,
            startTime: B
          }, t.onMotionStart(B));
        });
      },
      close() {
        let w = p;
        p = "close", w || T({
          type: "close",
          time: performance.now()
        });
      },
      snapTo(w, C) {
        p !== "close" && (p = null, T({
          type: "snap-to",
          time: performance.now(),
          id: w,
          reason: C
        }));
      },
      nudge() {
        !p && !t.reducedMotion() && T({
          type: "nudge",
          time: performance.now()
        });
      },
      relayout(w, C) {
        let _ = t.config().snapPoints;
        if (p || m === null || l.phase === "dragging" || l.phase === "pending") return z(r);
        let H = _.findIndex(ft => ft.id === m),
          B = _.findIndex(ft => ft.id === C),
          X = H >= 0 ? H : B >= 0 ? B : ei(_.map(ft => ft.extent), r),
          {
            id: I,
            extent: st
          } = _[X];
        if (l.phase === "idle" && (l = se(r, H), w || Math.abs(st - r) < .5)) return l = se(st, X), z(st), w ? (I !== m && N({
          type: "snap",
          id: I,
          reason: "content-resize"
        }, performance.now()), t.onRest(I)) : void 0;
        T({
          type: "snap-to",
          time: performance.now(),
          id: I,
          reason: "content-resize"
        });
      },
      target: () => p ? null : m,
      isMoving: () => l.phase !== "idle",
      destroy() {
        D = !0, Q(), u && i.cancelAnimationFrame(u), E.forEach(w => w()), R.forEach(w => w()), O && t.onDragChange(!1);
        for (let w of ["translate", "user-select", "opacity"]) e.style.removeProperty(w);
      }
    };
  }
  var Uh,
    d4,
    zT = Dt(() => {
      bh();
      Ts();
      vs();
      ws();
      xT();
      Ve();
      CT();
      Nh();
      Ns();
      Uh = .998, d4 = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]';
    });
  function RT(t) {
    let {
        sheet: e,
        host: n
      } = t,
      i = e.ownerDocument,
      l = i.defaultView ?? window,
      r = se(0, -1),
      o = 0,
      a = [],
      u = null,
      c = !1,
      f = !1,
      p = !1,
      s = null,
      d = 0,
      y = 0,
      S = null,
      O = [],
      h = null,
      m = Hl(n, {
        inset: "0 0 calc(var(--keyboard-inset, 0px) - ".concat(Qi, "px) 0"),
        display: "block",
        "overflow-y": "scroll",
        "overflow-x": "hidden",
        "scroll-snap-type": "y mandatory",
        "scrollbar-width": "none",
        "overscroll-behavior": "contain",
        "pointer-events": "auto"
      }),
      g = Hl(e, {
        position: "absolute",
        left: "0",
        right: "0"
      }),
      v = "onscrollend" in n,
      E = l.ScrollTimeline,
      D = [W(n, "scroll", J, {
        passive: !0
      }), ...(v ? [W(n, "scrollend", G)] : []), W(n, "touchstart", () => {
        c = !0, f = !1, u && !s && rt();
      }, {
        passive: !0
      }), W(n, "touchend", K, {
        passive: !0
      }), W(n, "touchcancel", K, {
        passive: !0
      })],
      z = new IntersectionObserver(Z, {
        root: n,
        rootMargin: "0px 0px -1px 0px",
        threshold: 0
      });
    z.observe(e);
    let T = () => t.config().dimension,
      N = () => t.config().snapPoints.at(-1)?.extent ?? 0,
      M = () => N() + p4 - o,
      V = () => Math.min(n.scrollTop + o, N());
    function F() {
      let b = t.config();
      o = b.dismissible ? -Qi : b.snapPoints[0].extent, e.style.top = "".concat(T() - o, "px");
      for (let C of a) C.remove();
      let A = b.snapPoints.map(C => C.extent);
      a = (b.dismissible ? [o, ...A] : A).map(C => Q(C - o, "start")), a.push(Q(M() + n.clientHeight - 1, "none")), n.append(...a), O = h4(e);
    }
    function Q(b, A) {
      let w = i.createElement("div");
      return w.setAttribute("aria-hidden", "true"), w.style.cssText = "position:absolute;left:0;width:1px;height:1px;top:".concat(b, "px;scroll-snap-align:").concat(A, ";pointer-events:none"), w;
    }
    function J() {
      u || s || (h && c && Math.abs(n.scrollTop - h.offsetTop) > 1 && nt(), c && !p && k(!0), E || (y ||= l.requestAnimationFrame(P)), l.clearTimeout(d), !v && !c && (d = l.setTimeout(G, NT)));
    }
    function P() {
      y = 0, t.onFrame(V());
    }
    function K() {
      if (c = !1, k(!1), h) {
        nt();
        let b = t.config().snapPoints,
          A = ei(b.map(w => w.extent), V());
        return R(b[A].id, "swipe");
      }
      !t.config().dismissible && n.scrollTop < -2 && t.onDismissAttempt(), (f || !v) && (d = l.setTimeout(G, NT)), f = !1;
    }
    function k(b) {
      p !== b && (p = b, t.onDragChange(b));
    }
    function G() {
      if (c) {
        f = !0;
        return;
      }
      if (u || s) return;
      let b = t.config(),
        A = Es(r, {
          type: "rest",
          extent: V()
        }, b);
      r = A.state;
      for (let w of A.effects) w.type === "snap" && (S = w.id, t.onSnap(w.id, w.reason));
      r.restingIndex >= 0 && q(b.snapPoints[r.restingIndex].id);
    }
    function Z(b) {
      b[b.length - 1].isIntersecting || u || s || S === null || !t.config().dismissible || (s = "swipe", S = null, t.onDismiss());
    }
    function rt() {
      if (!u) return;
      let b = Math.max(0, u.extentAt(performance.now() - u.startTime) - o);
      x(), h = Q(b, "start"), n.append(h), n.scrollTop = b, P(), Y();
    }
    function nt() {
      h?.remove(), h = null;
    }
    function L(b, A, w, C) {
      x();
      let _ = t.config().physics,
        H = $r(_.response, _.dampingRatio, A - b, 0),
        B = Math.max(1, bs(H)),
        X = Math.max(o, b);
      n.scrollTop = X - o;
      let I = yt => b + H.position(Math.max(0, yt)),
        st = Math.abs(b - A) < .5 ? "linear" : Ss(H, A, b, B),
        ft = e.animate({
          translate: ["0 ".concat(X - A, "px"), "0 ".concat(X - b, "px")]
        }, {
          duration: B,
          easing: st,
          fill: "both"
        });
      ft.startTime = w, u = {
        animation: ft,
        to: b,
        extentAt: I,
        startTime: w
      }, t.onMotion({
        type: "settle",
        extentAt: I,
        startTime: w,
        duration: B
      }), ft.onfinish = () => {
        u?.animation === ft && (u = null, C(), ft.cancel());
      };
    }
    function x() {
      u?.animation.cancel(), u = null;
    }
    function q(b) {
      let A = t.config(),
        w = A.snapPoints.findIndex(_ => _.id === b);
      r = se(A.snapPoints[w].extent, w), S = b, n.style.pointerEvents = t.isInteractive(b) ? "none" : "auto";
      let C = w === A.snapPoints.length - 1;
      for (let _ of O) _.style.overflowY = C ? "" : "hidden";
      t.onRest(b), Y();
    }
    function Y() {
      if (!E) return;
      let b = M(),
        A = new E({
          source: n,
          axis: "block"
        });
      t.onMotion({
        type: "timeline",
        timeline: A,
        extentAt: w => Math.min(N(), w * b + o)
      });
    }
    function R(b, A) {
      let w = t.config().snapPoints.find(_ => _.id === b);
      if (!w || s === "close") return;
      s = null, b !== S && (S = b, t.onSnap(b, A));
      let C = u ? u.extentAt(performance.now() - u.startTime) : V();
      L(w.extent, C, performance.now(), () => q(b));
    }
    return {
      open(b, A) {
        s = null, S = b, F();
        let w = t.config().snapPoints.find(_ => _.id === b);
        if (!w) return;
        if (!A) return n.scrollTop = w.extent - o, q(b);
        L(w.extent, -Qi, performance.now() + Cs, () => q(b));
        let C = u;
        Ds(l, _ => {
          !C || u !== C || (C.animation.startTime = _, C.startTime = _, t.onMotionStart(_));
        });
      },
      close() {
        let b = s;
        if (s = "close", b) return;
        S = null;
        let A = u ? u.extentAt(performance.now() - u.startTime) : V();
        L(-Qi, A, performance.now(), () => t.onRest(null));
      },
      snapTo: R,
      nudge() {
        if (s || t.reducedMotion() || S === null) return;
        let b = t.config().snapPoints.find(A => A.id === S);
        b && L(b.extent, b.extent - 20, performance.now(), () => q(b.id));
      },
      relayout(b, A) {
        if (s || c) return;
        let w = t.config().snapPoints,
          C = w.findIndex(X => X.id === S),
          _ = w.findIndex(X => X.id === A),
          H = C >= 0 ? C : _ >= 0 ? _ : ei(w.map(X => X.extent), V());
        F();
        let B = w[H];
        B.id !== S && (S = B.id, t.onSnap(B.id, "content-resize")), n.scrollTop = B.extent - o, q(B.id);
      },
      target: () => s ? null : S,
      isMoving: () => !!u || p,
      destroy() {
        x(), nt(), l.clearTimeout(d), y && l.cancelAnimationFrame(y), z.disconnect(), D.forEach(b => b());
        for (let b of a) b.remove();
        for (let b of O) b.style.removeProperty("overflow-y");
        p && t.onDragChange(!1), e.style.removeProperty("top"), g(), m();
      }
    };
  }
  function h4(t) {
    let e = t.ownerDocument.defaultView ?? window;
    return Array.from(t.querySelectorAll("*")).filter(n => /auto|scroll/.test(e.getComputedStyle(n).overflowY));
  }
  var NT,
    p4,
    _T = Dt(() => {
      Ts();
      vs();
      ws();
      Ve();
      Ns();
      NT = 120, p4 = 24;
    });
  function g4(t) {
    let e = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t);
    return e ? [e[1], e[2], e[3]].map(Number) : null;
  }
  function LT(t, e) {
    let n = Array.from(t.querySelectorAll('meta[name="theme-color"]')),
      i = n.map(u => u.content),
      l = i.map(u => g4(v4(t, u))),
      r = -1;
    function o(u) {
      let c = Math.round(u * e * 100) / 100;
      c !== r && (r = c, n.forEach((f, p) => {
        let s = l[p];
        s && (f.content = c ? "rgb(".concat(s.map(d => Math.round(d * (1 - c))).join(" "), ")") : i[p]);
      }));
    }
    function a() {
      n.forEach((u, c) => u.content = i[c]), r = -1;
    }
    return {
      write: o,
      restore: a
    };
  }
  function v4(t, e) {
    let n = t.createElement("span");
    n.style.color = e, n.style.display = "none", t.body.append(n);
    let i = t.defaultView?.getComputedStyle(n).color ?? e;
    return n.remove(), i;
  }
  var HT = Dt(() => {});
  function S4(t) {
    return {
      side: () => "bottom",
      snapPoints: () => ["content"],
      snapPoint: () => null,
      dismissible: () => !0,
      modalAbove: () => {},
      driver: () => "auto",
      expandOnScroll: () => !0,
      physics: () => {},
      backdrop: () => {},
      hostBackdrop: !1,
      outlets: () => [],
      parent: () => {},
      themeColor: () => !1,
      preventEdgeSwipe: () => !1,
      canMouseDrag: b4,
      onSnap: xa,
      onRest: xa,
      onDismissAttempt: xa,
      onDragChange: xa,
      onLayout: xa,
      ...w4(t)
    };
  }
  function w4(t) {
    return Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0));
  }
  function kT(t) {
    for (let e = t.parent; e; e = e.parent) {
      let n = _s.get(e);
      if (n) return n;
    }
  }
  function E4(t) {
    for (let e = t instanceof Element ? t : null; e;) {
      if (qh.has(e)) return e;
      let n = e.getRootNode();
      e = e.parentElement ?? (n instanceof ShadowRoot ? n.host : null);
    }
    return null;
  }
  function T4(t, e) {
    let n = e.driver();
    return n !== "auto" ? n === "scroll-snap" : e.modalAbove() === void 0 && e.expandOnScroll() && !!t.matchMedia?.("(hover: none) and (pointer: coarse)").matches;
  }
  function BT(t, e) {
    let n = S4(e),
      {
        host: i
      } = n,
      l = t.ownerDocument,
      r = l.defaultView ?? window,
      o = r.matchMedia?.("(prefers-reduced-motion: reduce)"),
      a = Ch(n.side(), t),
      u = [],
      c = 0,
      f,
      p = Os.ios,
      s,
      d,
      y = {
        snapPoints: [],
        dimension: 0,
        dismissible: !0,
        expandOnScroll: !0,
        physics: p,
        contentScroll: tT
      },
      S = a === "bottom" && T4(r, n);
    qh.add(t);
    let O = [qT(i, a, t), A4(t)],
      h = [],
      m = TT({
        sheet: t,
        backdrop: n.backdrop,
        dimmed: n.hostBackdrop ? i : void 0,
        outlets: n.outlets,
        ancestors: () => h,
        themeColor: R => s?.write(R)
      });
    function g() {
      let R = n.physics();
      return R !== f && (f = R, p = R ? {
        ...Os.ios,
        ...R
      } : Os.ios), y.physics = p, y.dismissible = n.dismissible(), y.expandOnScroll = n.expandOnScroll(), y;
    }
    function v() {
      let R = Ch(n.side(), t);
      R !== a && (a = R, O[0](), O[0] = qT(i, a, t));
      let b = (ni(a) ? i.clientHeight : i.clientWidth) - (S ? Qi : 0);
      c = cT(t, a);
      let A = parseFloat(r.getComputedStyle(l.documentElement).fontSize) || 16,
        w = iT(n.snapPoints(), {
          container: b,
          content: c,
          rootFontSize: A
        });
      w.length || w.push({
        id: "content",
        value: "content",
        extent: c,
        ids: ["content"]
      });
      let C = b !== y.dimension || w.length !== u.length || w.some((_, H) => _.id !== u[H].id || Math.abs(_.extent - u[H].extent) >= .5);
      return u = w, y.dimension = b, y.snapPoints = u.map(({
        id: _,
        extent: H
      }) => ({
        id: _,
        extent: H
      })), m.configure({
        snapExtents: y.snapPoints.map(_ => _.extent),
        undimmedIndex: _l(u, n.modalAbove())
      }), C && N(), C;
    }
    let E = !1,
      D = R => R === null ? null : u.find(b => b.id === R)?.value ?? null,
      z = {
        sheet: t,
        host: i,
        side: () => a,
        config: g,
        size: () => c,
        closedExtent: () => zs(a),
        reducedMotion: () => !!o?.matches,
        owns: R => E4(R) === t,
        canMouseDrag: n.canMouseDrag,
        onSnap: (R, b, A) => {
          let w = D(R);
          w !== null && n.onSnap(w, b, A);
        },
        onRest(R) {
          if (E) return;
          let b = u.find(A => A.id === R);
          m.apply(b?.extent ?? zs(a), {
            rest: !0
          }), n.onRest(D(R)), rt && R !== null && L(), rt = !1;
        },
        onDismiss: n.onDismiss,
        onDismissAttempt: n.onDismissAttempt,
        onDragChange: n.onDragChange,
        isInteractive: R => Y.isInteractiveAt(D(R)),
        onFrame: R => E || m.apply(R),
        onMotion: R => E || m.play(R),
        onMotionStart: R => E || m.sync(R)
      },
      T = !0;
    function N() {
      if (!T) return n.onLayout({
        side: a,
        snapPoints: u
      });
      queueMicrotask(() => E || n.onLayout({
        side: a,
        snapPoints: u
      }));
    }
    v(), g();
    let M = S ? RT(z) : DT(z);
    t.setAttribute("data-driver", S ? "scroll-snap" : "pointer"), T = !1;
    let V = new ResizeObserver(() => {
      x(!1);
    });
    V.observe(t), V.observe(i);
    let F = 0,
      Q = r.visualViewport?.height,
      J = null,
      K = [xs(i, {
        before: () => F = t.getBoundingClientRect().top,
        after: k
      }), ...(n.preventEdgeSwipe() ? [W(l, "touchstart", G, {
        capture: !0,
        passive: !1
      })] : []), ...(Qc() ? [W(l, "touchend", Z, {
        capture: !0,
        passive: !1
      })] : []), W(t, "focusin", nt)];
    function k() {
      x(!0), L();
      let R = r.visualViewport?.height;
      if (R === Q) return;
      Q = R, J?.cancel(), J = null;
      let b = F - t.getBoundingClientRect().top;
      Math.abs(b) < 1 || o?.matches || (J = i.animate({
        translate: ["0 ".concat(b, "px"), "0 0"]
      }, O4));
    }
    function G(R) {
      if (!R.cancelable) return;
      let b = R.touches[0];
      if (!b || b.clientX > UT && b.clientX < r.innerWidth - UT) return;
      let A = R.target;
      A && (i.contains(A) || n.backdrop()?.contains(A)) && R.preventDefault();
    }
    function Z(R) {
      let b = R.target;
      (b instanceof HTMLInputElement || b instanceof HTMLTextAreaElement) && (!t.contains(b) || b === l.activeElement || M.isMoving() || !R.cancelable || (R.preventDefault(), b.focus({
        preventScroll: !0
      })));
    }
    let rt = !1;
    function nt() {
      M.isMoving() ? rt = !0 : L();
    }
    function L() {
      let R = l.activeElement;
      if (!(R instanceof HTMLElement) || !t.contains(R) || R === t) return;
      let b = Dh(R, t, "bottom");
      if (!b) return;
      let A = r.visualViewport,
        w = Math.min(b.getBoundingClientRect().bottom, A ? A.offsetTop + A.height : r.innerHeight),
        {
          top: C,
          bottom: _
        } = R.getBoundingClientRect(),
        H = 16,
        B = b.getBoundingClientRect().top,
        X = _ + H > w ? _ + H - w : C - H < B ? C - H - B : 0;
      X && b.scrollBy({
        top: X,
        behavior: o?.matches ? "instant" : "smooth"
      });
    }
    function x(R) {
      v() && M.relayout(R, u[_l(u, n.snapPoint())]?.id);
    }
    function q(R) {
      let b = _l(u, R);
      return u[b >= 0 ? b : 0]?.id;
    }
    let Y = {
      element: t,
      parent: n.parent,
      open(R) {
        if (E) return;
        h = [];
        for (let A = n.parent(); A; A = A.parent()) h.push(A.element);
        v(), g(), n.themeColor() && (s ??= LT(l, p.dim)), R && m.apply(zs(a)), d?.();
        let b = n.backdrop();
        d = b && Hl(b, {
          "will-change": "opacity"
        }), M.open(q(n.snapPoint()), R);
      },
      close: () => E || M.close(),
      snapTo(R, b) {
        let A = _l(u, R);
        A >= 0 && u[A].id !== M.target() && M.snapTo(u[A].id, b);
      },
      nudge: () => M.nudge(),
      snapPoints: () => u,
      target: () => D(M.target()),
      isInteractiveAt: R => lT(u, R, n.modalAbove()),
      refresh() {
        x(!1);
      },
      destroy() {
        E = !0, V.disconnect(), J?.cancel(), K.forEach(R => R()), M.destroy(), m.destroy(), d?.(), s?.restore(), O.forEach(R => R()), t.removeAttribute("data-driver"), qh.delete(t);
      }
    };
    return Y;
  }
  function qT(t, e, n) {
    let i = ni(e),
      l = n.ownerDocument.defaultView?.getComputedStyle(t).direction === "rtl";
    return Hl(t, {
      position: "fixed",
      inset: "0 0 var(--keyboard-inset, 0px) 0",
      width: "auto",
      height: "auto",
      "max-width": "none",
      "max-height": "none",
      margin: "0",
      padding: "0",
      border: "0",
      background: "transparent",
      color: "inherit",
      overflow: "visible",
      display: "flex",
      "flex-direction": i ? "column" : "row",
      "justify-content": e === "bottom" || e === "right" !== l ? "flex-end" : "flex-start",
      "pointer-events": "none"
    });
  }
  function A4(t) {
    return Hl(t, {
      "pointer-events": "auto",
      "overscroll-behavior": "contain",
      "will-change": "translate"
    });
  }
  var y4,
    b4,
    xa,
    qh,
    _s,
    UT,
    O4,
    VT = Dt(() => {
      eT();
      nT();
      rT();
      Ve();
      Ms();
      sn();
      Nh();
      Ns();
      Hh();
      zT();
      _T();
      HT();
      y4 = 'a[href], button, label, summary, [role="button"], [role="link"], [role="slider"], [tabindex]:not([tabindex="-1"])', b4 = t => !t.closest(y4), xa = () => {};
      qh = new WeakSet(), _s = new WeakMap();
      UT = 24;
      O4 = {
        duration: 250,
        easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
      };
    });
  var YT = {};
  Tg(YT, {
    prepareVariables: () => ET,
    presentSheet: () => D4
  });
  function x4(t) {
    let e = t.getAttribute("data-slot");
    e && xl(t.ownerDocument, "ui-sdk-sheet-".concat(e, ""), "@layer ui-sdk { :where([data-slot=\"".concat(e, "\"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }"));
  }
  function M4(t, e) {
    let n = [],
      i = l => {
        for (let r of Array.from(l.children)) e.includes(r) || (e.some(o => o && r.contains(o)) ? i(r) : r instanceof HTMLElement && n.push(ki(r, "display", "none")));
      };
    return i(t), () => n.forEach(l => l());
  }
  function C4(t, e, n) {
    let i,
      l = e.bind(t, {
        ...n,
        position: void 0,
        inline: !0,
        onShow() {
          let [r, o] = n.drillIn();
          return r && (i = M4(r, [t, o])), () => i?.();
        },
        onClose() {
          i?.(), i = ki(t, "display", "none");
        }
      });
    return () => {
      l(), i?.();
    };
  }
  function D4(t, e, n) {
    if (n.drillIn) return C4(t, e, n);
    let i = t.parentElement;
    if (!i) return;
    x4(i);
    let l;
    return e.bind(t, {
      ...n,
      position: void 0,
      host: () => i,
      onShow(r) {
        let o = z4(t, i, e, n, r);
        return l = o.sheet, () => {
          o.hide(), l = void 0;
        };
      },
      onClose: () => l?.close()
    });
  }
  function z4(t, e, n, i, l) {
    let r = null,
      o = kT(l),
      a = !i.backdrop?.(),
      u = BT(t, {
        host: e,
        snapPoints: () => i.snapPoints ?? ["content"],
        snapPoint: () => r,
        backdrop: i.backdrop,
        hostBackdrop: a,
        dismissible: i.dismissible,
        onDismissAttempt: i.onDismissAttempt,
        parent: () => o?.(),
        onSnap: p => r = p,
        onDismiss(p) {
          n.requestClose("swipe", p), requestAnimationFrame(() => {
            let s = r ?? u.snapPoints()[0]?.value;
            l.active() && s !== void 0 && u.snapTo(s, "imperative");
          });
        }
      });
    _s.set(l, () => u), i.onSheet?.(u);
    let c = W(t, "focusin", p => {
        let s = u.snapPoints().at(-1);
        s && u.snapPoints().length > 1 && p.target.matches("input, textarea") && u.snapTo(s.value, "imperative");
      }),
      f = a ? getComputedStyle(t).getPropertyValue("--sheet-backdrop") : "transparent";
    return f && e.style.setProperty("--sheet-backdrop", f), l.active() && u.open(n.opener() !== "initial"), {
      sheet: u,
      hide() {
        c(), _s.delete(l), u.destroy(), i.onSheet?.(void 0), e.style.removeProperty("--sheet-backdrop");
      }
    };
  }
  var jT = Dt(() => {
    Ve();
    Bi();
    VT();
    Hh();
  });
  var BO = mn(Vs => {
    "use strict";

    /**
    * @license React
    * react-jsx-runtime.production.js
    *
    * Copyright (c) Meta Platforms, Inc. and affiliates.
    *
    * This source code is licensed under the MIT license found in the
    * LICENSE file in the root directory of this source tree.
    */
    var tz = Symbol.for("react.transitional.element"),
      ez = Symbol.for("react.fragment");
    function kO(t, e, n) {
      var i = null;
      if (n !== void 0 && (i = "" + n), e.key !== void 0 && (i = "" + e.key), "key" in e) {
        n = {};
        for (var l in e) l !== "key" && (n[l] = e[l]);
      } else n = e;
      return e = n.ref, {
        $$typeof: tz,
        type: t,
        key: i,
        ref: e !== void 0 ? e : null,
        props: n
      };
    }
    Vs.Fragment = ez;
    Vs.jsx = kO;
    Vs.jsxs = kO;
  });
  var fn = mn((Y8, VO) => {
    "use strict";

    VO.exports = BO();
  });
  var nf = Lt(X1());
  var Oc = new WeakMap();
  function G1(t) {
    return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), "value");
  }
  function wl(t, e) {
    setTimeout(() => {
      t.defaultPrevented || e();
    });
  }
  var D2 = new Set();
  function fp(t) {
    for (let e = t; e; e = e.parentElement) if (D2.has(e)) return !0;
    return !1;
  }
  function El(t, e, n) {
    n?.asUser && !fp(t) ? (G1(t).set.call(t, e), t.dispatchEvent(new Event("input", {
      bubbles: !0,
      composed: !0
    }))) : t.value !== e && (t.value = e);
  }
  function cp(t, e) {
    Oc.get(t)?.forEach(n => n(e));
  }
  function Ac(t, e) {
    let n = Oc.get(t);
    return n || (n = new Set(), Oc.set(t, n), z2(t)), n.add(e), () => {
      n.delete(e), !n.size && (Oc.delete(t), N2(t));
    };
  }
  var sp = new WeakMap();
  function z2(t) {
    let e = Object.getOwnPropertyDescriptor(t, "value"),
      n = e ?? G1(t);
    Object.defineProperty(t, "value", {
      configurable: !0,
      enumerable: n.enumerable,
      get() {
        return n.get.call(t);
      },
      set(r) {
        n.set.call(t, r), cp(t, "write");
      }
    });
    let i = () => cp(t, "input"),
      l = r => {
        r.target === t.form && wl(r, () => cp(t, "reset"));
      };
    t.addEventListener("input", i), t.ownerDocument.addEventListener("reset", l, !0), sp.set(t, () => {
      t.removeEventListener("input", i), t.ownerDocument.removeEventListener("reset", l, !0), e ? Object.defineProperty(t, "value", e) : delete t.value;
    });
  }
  function N2(t) {
    sp.get(t)?.(), sp.delete(t);
  }
  var R2 = 4,
    cn = (t, e) => !!(t.compareDocumentPosition(e) & R2),
    dp = (t, e) => cn(t, e) ? -1 : 1,
    _2 = 16,
    L2 = 32;
  function mp(t) {
    let e = t.length < _2 ? null : t[0].el.parentNode;
    for (; e && !t.every(({
      el: n
    }) => e.contains(n));) e = e.parentNode;
    if (e) {
      let n = new Map(t.map(o => [o.el, o])),
        i = [],
        l = t[0].el.ownerDocument.createTreeWalker(e, 1),
        r = t.length * L2;
      for (let o = e; o && r--; o = l.nextNode()) {
        let a = n.get(o);
        if (a && i.push(a) === t.length) return i;
      }
    }
    return t.sort((n, i) => dp(n.el, i.el));
  }
  function K1() {
    let t = new Map(),
      e,
      n = [],
      i = !1,
      l,
      r = new Set(),
      o = f => t.get(f.key) === f;
    function a(f, p) {
      l ??= new MutationObserver(() => e = void 0);
      let s = p[p.length - 1]?.el;
      for (let {
        el: d
      } of f) for (let y = d.parentNode; y && !r.has(y) && (r.add(y), l.observe(y, {
        childList: !0
      }), !y.contains(s)); y = y.parentNode);
    }
    function u() {
      let f = [...t.values()],
        p = mp(f.filter(s => s.el.isConnected));
      return p.length < f.length ? p : (typeof MutationObserver < "u" && (l?.disconnect(), r.clear(), a(p, p)), e = p);
    }
    function c(f) {
      let p = n.filter(o);
      if (p.some(d => !d.el.isConnected)) return;
      let s = f.filter(o);
      if (!(p.length * Math.log2(s.length + 2) > s.length)) {
        for (let d of p) {
          let y = 0,
            S = s.length;
          for (; y < S;) {
            let O = y + S >> 1;
            cn(s[O].el, d.el) ? y = O + 1 : S = O;
          }
          s.splice(y, 0, d);
        }
        return l && a(p, s), s;
      }
    }
    return {
      list() {
        return l?.takeRecords().length && (e = void 0), e && (n.length || i) && (e = c(e)), n = [], i = !1, e ?? u();
      },
      add(f) {
        return e && t.has(f.key) && (i = !0), t.set(f.key, f), e && n.push(f), () => {
          o(f) && (t.delete(f.key), i = !0, t.size || (l?.disconnect(), r.clear(), e = void 0));
        };
      },
      get: f => t.get(f),
      size: () => t.size
    };
  }
  var Vr = t => t.isTrusted;
  var hp = new WeakMap(),
    H2 = new WeakMap();
  function U2(t) {
    let e = H2.get(t);
    e ? e() : t.focus();
  }
  var xc = new WeakSet();
  function F1(t, e) {
    let n = e ?? t.ownerDocument;
    xc.has(n) || (xc.add(n), setTimeout(() => xc.delete(n)), U2(t));
  }
  function J1(t, e) {
    return xc.has(e ?? t.ownerDocument);
  }
  function Dn(t) {
    return t ? hp.get(t)?.internals : void 0;
  }
  var pp = new Map();
  function P1(t) {
    if (typeof document > "u") return "";
    if (!pp.has(t)) {
      let e = t === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), {
        type: t
      });
      e.name = "message", e.required = !0, pp.set(t, e.validationMessage);
    }
    return pp.get(t);
  }
  var Q1 = new Set();
  function I1(t) {
    return Q1.add(t), () => {
      Q1.delete(t);
    };
  }
  function W1(t, e = ["input", "change"]) {
    !t || fp(t) || queueMicrotask(() => {
      t.isConnected && (e.includes("input") && t.dispatchEvent(new Event("input", {
        bubbles: !0,
        composed: !0
      })), e.includes("change") && t.dispatchEvent(new Event("change", {
        bubbles: !0
      })));
    });
  }
  function q2(t) {
    for (let e = t.parentElement; e; e = e.parentElement) {
      if (!(e instanceof HTMLFieldSetElement) || !e.disabled) continue;
      if (!e.querySelector(":scope > legend")?.contains(t)) return !0;
    }
    return !1;
  }
  var $1 = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
  function k2(t, e) {
    let n = [],
      i = r => {
        r.target === t.form && wl(r, () => {
          e.reset(), e.write();
        });
      };
    t.ownerDocument.addEventListener("reset", i, !0), n.push(() => t.ownerDocument.removeEventListener("reset", i, !0));
    let l = () => e.focus();
    return t.addEventListener("focus", l), n.push(() => t.removeEventListener("focus", l)), n.push(fa(t, e.disabled)), () => n.forEach(r => r());
  }
  var Z1 = new WeakMap();
  function fa(t, e) {
    let n,
      i,
      l = !0,
      r = () => {
        if (i) {
          i.disconnect();
          for (let u = t.parentElement; u?.closest("fieldset"); u = u.parentElement) i.observe(u, {
            childList: !0,
            attributeFilter: ["disabled"]
          });
        }
        let a = q2(t);
        a !== n && e(n = a);
      },
      o = () => {
        l && (typeof MutationObserver < "u" && (i = new MutationObserver(r)), r(), Z1.set(t, r));
      };
    return t.isConnected ? o() : queueMicrotask(o), () => {
      l = !1, i?.disconnect(), Z1.delete(t);
    };
  }
  var oe = t => t.disabled || t.formDisabled;
  function tS(t, e) {
    let n = () => El(t, e.value());
    n();
    let i = r => {
      !Vr(r) || t.value === e.value() || (e.autofill?.(t.value), n());
    };
    t.addEventListener("change", i);
    let l = [e.subscribe(n), k2(t, {
      ...e,
      write: n
    }), () => t.removeEventListener("change", i)];
    return () => l.forEach(r => r());
  }
  function eS(t, e) {
    let n = hp.get(t);
    return n ? n.bind(t, n.internals, e) : () => {};
  }
  var B2 = 0,
    Tl = t => "".concat(t, "-control");
  function nS(t) {
    return t instanceof HTMLButtonElement || t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement || t instanceof HTMLMeterElement || t instanceof HTMLOutputElement || t instanceof HTMLProgressElement || hp.has(t);
  }
  function iS(t, e = t) {
    return Dn(t) ? V2(e, () => gp(t), t) : () => {};
  }
  function gp(t) {
    let e = [],
      n = t.closest("label");
    return n?.control === t && e.push(n), t.id && t.getRootNode().querySelectorAll("label[for=\"".concat(CSS.escape(t.id), "\"]")).forEach(l => {
      l !== n && l.control === t && e.push(l);
    }), e.sort(dp);
  }
  function V2(t, e, n = t) {
    let i,
      l = () => {
        let r = t.getAttribute("aria-labelledby");
        if (t.hasAttribute("aria-label") || r !== null && r !== i) return;
        let o = e();
        for (let u of o) u.id || (u.id = "ui-sdk-label-".concat(++B2, ""));
        let a = o.map(u => u.id).join(" ");
        if (!a) {
          i !== void 0 && t.removeAttribute("aria-labelledby"), i = void 0;
          return;
        }
        i = a, r !== a && t.setAttribute("aria-labelledby", a);
      };
    return queueMicrotask(l), n.addEventListener("focusin", l), () => n.removeEventListener("focusin", l);
  }
  var et = !1;
  function lS(t, e) {
    return t;
  }
  function rS(t) {
    t();
  }
  var oS = () => !1;
  var ma = new WeakMap(),
    Ui,
    Mc = !1,
    aS = 0;
  function uS(t) {
    aS++;
    try {
      t();
    } finally {
      aS--;
    }
  }
  function cS(t) {
    let e = Ui,
      n = {
        starts: []
      };
    Ui = n;
    let i;
    try {
      i = t();
    } finally {
      Ui = e;
    }
    return ma.set(i, n), e ? e.starts.push(() => (da(i), () => pa(i))) : !Mc && typeof document < "u" && da(i), i;
  }
  function vp(t) {
    let e = Mc;
    Mc = !0;
    try {
      return t();
    } finally {
      Mc = e;
    }
  }
  function Ol(t) {
    Ui ? Ui.starts.push(t) : et && void 0;
  }
  function sS(t, e) {
    let n = Ui,
      i = {
        starts: []
      };
    Ui = i;
    try {
      e();
    } finally {
      Ui = n;
    }
    let l = ma.get(t);
    if (l) {
      l.starts.push(...i.starts);
      for (let r of l.stops ? i.starts : []) {
        let o = r();
        o && l.stops.push(o);
      }
    }
  }
  function da(t) {
    let e = ma.get(t);
    if (!e || e.stops) return;
    let n = e.stops = [];
    for (let i of e.starts) {
      let l = i();
      l && n.push(l);
    }
  }
  function pa(t) {
    let e = ma.get(t),
      n = e?.stops;
    n && (e.stops = void 0, n.forEach(i => i()));
  }
  function fS(t) {
    pa(t), ma.delete(t);
  }
  var Y2 = Symbol.for("ui-sdk.controller.attach"),
    j2 = Symbol.for("ui-sdk.controller.detach");
  function dS(t, e) {
    t?.[Y2]?.(e);
  }
  function mS(t, e) {
    t?.[j2]?.(e);
  }
  function pS(t, e) {
    let n = t.options().controller,
      i = !1;
    Ol(() => (i = !0, dS(n, e), () => {
      i = !1, mS(n, e);
    })), t.onOptions(({
      controller: l
    }) => {
      l !== n && (mS(n, e), n = l, i && dS(l, e));
    });
  }
  var yp = new WeakMap();
  function hS(t, e) {
    let n = yp.get(t);
    n || yp.set(t, n = []), n.push(e);
  }
  function jr(t, e, n) {
    hS(t.store, {
      from: "options",
      keys: e,
      derive: n
    });
  }
  function gS(t, e, n, {
    live: i = !0
  } = {}) {
    let {
      store: l
    } = t;
    hS(l, {
      from: "state",
      keys: e,
      derive: n
    }), l.subscribe(r => {
      if (r && !i) return;
      let o = n(l.get());
      o && l.set(o);
    });
  }
  function vS(t, e, n, i) {
    let l = yp.get(t);
    if (!l) return n;
    let r = n ?? {};
    for (let o of l) {
      if (!n && o.from === "state") continue;
      let a = {
          ...i,
          ...r
        },
        u = o.from === "state" ? t.view(a, () => o.derive(a)) : o.derive(r, i, e);
      r = {
        ...r
      };
      for (let c of o.keys) u && c in u ? r[c] = u[c] : o.from === "state" && (r[c] = a[c]);
    }
    return n || Object.keys(r).length ? r : void 0;
  }
  var X2 = ["escape-key", "outside-press", "focus-out", "window-blur", "back", "swipe"];
  function Cc(t) {
    return X2.includes(t);
  }
  var G2 = new Set(["image-load", "image-error", "imperative", "item-removed", "unmount", "reset", "restore", "timeout", "resize", "page-hide"]),
    qi;
  function Dc(t, e) {
    if (qi === "agent") return qi;
    if (G2.has(t)) return "programmatic";
    if (e) {
      let n = e();
      return n === "programmatic" && qi ? qi : n;
    }
    return qi ?? "programmatic";
  }
  function Al(t, e) {
    let n = qi;
    qi = t;
    try {
      return e();
    } finally {
      qi = n;
    }
  }
  function bp(t, e, n = !0) {
    if (!n) return {
      ...t,
      source: e
    };
    let i = !1;
    return {
      ...t,
      source: e,
      cancel: () => {
        i = !0;
      },
      get canceled() {
        return i;
      }
    };
  }
  Bi();
  Ve();
  var Nc = new WeakSet();
  function It(t, e) {
    return Object.is(t, e) ? !0 : !Array.isArray(t) || !Array.isArray(e) || t.length !== e.length || Nc.has(t) || Nc.has(e) ? !1 : t.every((n, i) => Object.is(n, e[i]));
  }
  var ES = t => {
    if (typeof t != "object" || t === null) return !1;
    let e = Object.getPrototypeOf(t);
    return e === Object.prototype || e === null;
  };
  function Op(t, e) {
    return Tp(t, e, void 0);
  }
  function Tp(t, e, n) {
    if (Object.is(t, e)) return !0;
    let i = Array.isArray(t) && Array.isArray(e);
    if (!i && !(ES(t) && ES(e))) return !1;
    if (n) {
      for (let r = 0; r < n.length; r += 2) if (n[r] === t && n[r + 1] === e) return !0;
    }
    let l = n ?? [];
    l.push(t, e);
    try {
      if (i) {
        let u = t,
          c = e;
        if (u.length !== c.length || Nc.has(u) || Nc.has(c)) return !1;
        for (let f = 0; f < u.length; f++) if (!Tp(u[f], c[f], l)) return !1;
        return !0;
      }
      let r = t,
        o = e,
        a = Object.keys(r);
      if (a.length !== Object.keys(o).length) return !1;
      for (let u of a) if (!(u in o) || !Tp(r[u], o[u], l)) return !1;
      return !0;
    } finally {
      l.length -= 2;
    }
  }
  function TS(t, e) {
    let n = t,
      i = 0,
      l = 0,
      r,
      o,
      a = !1,
      u,
      c = new Set(),
      f = new Map(),
      p,
      s = {
        get() {
          return u ?? d();
        },
        set(S, O = !1) {
          if (r && !O && !a) {
            let v = d();
            if (v !== n) {
              let E = {
                ...v
              };
              for (let D in S) delete E[D];
              s.set(E, !0);
            }
          }
          let h = [];
          for (let v in S) It(n[v], S[v]) || h.push(v);
          if (!h.length) return;
          let m = n;
          n = {
            ...n,
            ...S
          };
          let g = h.every(v => e.includes(v));
          y(h, m, g, O);
        },
        subscribe(S) {
          return c.add(S), () => {
            c.delete(S);
          };
        },
        setFanout(S) {
          p = S;
        },
        follow(S) {
          r = S;
        },
        view(S, O) {
          let h = u;
          u = S;
          try {
            return O();
          } finally {
            u = h;
          }
        }
      };
    function d() {
      if (!r || a) return n;
      a = !0;
      let S;
      try {
        S = r(n);
      } finally {
        a = !1;
      }
      if (!S) return n;
      if (o?.state === n && o.over === S) return o.result;
      let O = n;
      for (let h in S) if (!It(n[h], S[h])) {
        O = {
          ...n,
          ...S
        };
        break;
      }
      return o = {
        state: n,
        over: S,
        result: O
      }, O;
    }
    function y(S, O, h, m) {
      h || i++, m || l++;
      let g = v => v(h, m, S);
      c.forEach(g);
      for (let [v, E] of f) (!S.length || S.some(D => !Object.hasOwn(v, D))) && E.forEach(g);
      p?.(S, O, g);
    }
    return Ml.set(s, {
      state: () => n,
      renders: () => i,
      writes: () => l,
      touch: () => y([], n, !1, !1),
      skipping: f
    }), s;
  }
  var Ml = new WeakMap();
  function Rc(t, e, n) {
    return _c(Ml.get(t).skipping, e, n);
  }
  function _c(t, e, n) {
    let i = t.get(e);
    return i || t.set(e, i = new Set()), i.add(n), () => {
      i.delete(n), !i.size && t.get(e) === i && t.delete(e);
    };
  }
  var ga = t => Ml.get(t).state();
  var Lc = t => Ml.get(t).renders(),
    OS = (t, e) => {
      Ml.set(t, Ml.get(e));
    },
    AS = t => Ml.get(t).touch();
  var Hc = t => typeof t == "object" && t !== null && !Array.isArray(t),
    xS = new WeakMap();
  function CS(t) {
    let e = xS.get(t);
    if (e) return e;
    let n = {
      selectors: new Map(),
      selecting: new Map()
    };
    return xS.set(t, n), t.setFanout((i, l, r) => {
      let o = t.get();
      for (let a of i) {
        let u = n.selecting.get(a);
        if (!u) continue;
        let c = p => n.selectors.get("".concat(String(a), ":").concat(p, ""))?.forEach(r),
          f = l[a];
        for (let [p, s] of u) p(f, o[a], c) === !0 && s.forEach(r);
      }
    }), n;
  }
  function DS(t) {
    let e = Object.entries(t).filter(([, l]) => Hc(l) || typeof l == "function" || l.length > 0),
      n = (l, r) => Hc(l) ? l.values(r) : typeof l == "function" ? l(r) : l,
      i = (l, r) => {
        let o = zn(l, r);
        return e.map(([a, u]) => [a, n(u, o)]);
      };
    return {
      reading(l, r) {
        let o = zn(l, r);
        return new Map(Object.entries(t).flatMap(([a, u]) => Hc(u) ? [] : [[a, n(u, o)]]));
      },
      selection(l, r) {
        let o = i(l, r);
        return o.length ? JSON.stringify(o) : "";
      },
      subscribe(l, r, o) {
        let a = [Rc(l.store, t, r)];
        for (let [u, c] of i(l, o)) {
          let f = t[u],
            p = Hc(f) ? f.moved : Ap;
          a.push(...c.map(s => Z2(l.store, u, s, r, p))), p !== Ap && a.push(zS(l.store, u, p, r));
        }
        return () => a.forEach(u => u());
      }
    };
  }
  function Z2(t, e, n, i, l = Ap) {
    let r = zS(t, e, l, () => {}),
      o = _c(CS(t).selectors, "".concat(String(e), ":").concat(n, ""), i);
    return () => {
      o(), r();
    };
  }
  function zS(t, e, n, i) {
    let {
        selecting: l
      } = CS(t),
      r = l.get(e);
    r || l.set(e, r = new Map());
    let o = _c(r, n, i);
    return () => {
      o(), !r.size && l.get(e) === r && l.delete(e);
    };
  }
  function Ap(t, e, n) {
    if (t == null ? t = MS(e, t) : e == null && (e = MS(t, e)), xp(t) && xp(e)) {
      for (let r in t) (!Object.hasOwn(e, r) || !Object.is(t[r], e[r])) && n(r);
      for (let r in e) Object.hasOwn(t, r) || n(r);
      return;
    }
    if (!Array.isArray(t) || !Array.isArray(e)) return [t, e].forEach(n);
    let i = 0,
      l = 0;
    for (; i < t.length && t[i] === e[i];) i++;
    for (; l < t.length - i && l < e.length - i && t[t.length - 1 - l] === e[e.length - 1 - l];) l++;
    for (let r of [t, e]) for (let o = i; o < r.length - l; o++) n(r[o]);
  }
  var xp = t => !!t && Object.getPrototypeOf(t) === Object.prototype,
    F2 = [],
    J2 = {},
    MS = (t, e) => Array.isArray(t) ? F2 : xp(t) ? J2 : e;
  var Yi = t => t.owner,
    Ye = t => Yi(t).slots[t.slot],
    zn = (t, e) => ({
      id: t.id,
      key: t.key,
      props: e,
      api: t.api
    }),
    NS = (t, e = t.props) => ({
      el: t.el,
      id: t.id,
      key: t.key,
      props: e,
      store: t.store,
      api: t.api
    });
  function _S(t) {
    let {
        parts: e
      } = t.owner,
      n = "".concat(t.slot, ":").concat(t.key, "");
    e.has(n) || e.set(n, t), t.leases++;
    let i = !0;
    return () => {
      if (!i || (i = !1, --t.leases)) return;
      let {
        owner: l
      } = t;
      l.released.length || queueMicrotask(() => HS(l)), l.released.push(t);
    };
  }
  function LS(t) {
    let {
      owner: e
    } = t;
    e.released.length || queueMicrotask(() => HS(e)), e.released.push(t);
  }
