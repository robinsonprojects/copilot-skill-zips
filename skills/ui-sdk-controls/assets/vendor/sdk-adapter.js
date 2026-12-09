function wz(t) {
    return !!t.constructor.formAssociated && "validity" in t;
  }
  function La(t) {
    return Array.from(t.querySelectorAll("*")).filter(e => Sz(e) && e.type !== "hidden" && e.closest('[data-slot="field"]') === t);
  }
  function rA(t) {
    let n = Dn(t) ?? t;
    return {
      willValidate: n.willValidate,
      validity: n.validity,
      message: n.validationMessage
    };
  }
  var oA = t => t.hasAttribute("required") || t.getAttribute("aria-required") === "true";
  function Fi(t, e) {
    let n = e.shown(),
      i = e.invalid();
    return {
      disabled: e.disabled(),
      required: t.required,
      focused: t.focused,
      invalid: n && i,
      valid: t.external === void 0 && n && !i
    };
  }
  function lo(t, e) {
    let {
      disabled: n,
      required: i,
      focused: l,
      invalid: r,
      valid: o
    } = Fi(t, e);
    return {
      "data-disabled": n ? "" : void 0,
      "data-required": i ? "" : void 0,
      "data-focused": l ? "" : void 0,
      "data-invalid": r ? "" : void 0,
      "data-valid": o ? "" : void 0
    };
  }
  function aA(t, e) {
    return {
      ...Fi(t, e),
      message: t.validity.message
    };
  }
  function Js(t, e, n) {
    return typeof n.match == "boolean" ? n.match : e.disabled() || !e.shown() || !e.invalid() ? !1 : typeof n.match == "string" ? t.external === void 0 && !!t.validity.flags[n.match] : !0;
  }
  function uA(t, e) {
    return t.bound ? t : {
      labels: ["".concat(e.id, "-label")],
      descriptions: ["".concat(e.id, "-description")],
      errors: Js(t, e, {}) ? ["".concat(e.id, "-error")] : []
    };
  }
  function fg(t, e, n, i) {
    let {
        invalid: l
      } = Fi(t, e),
      {
        labels: r,
        descriptions: o,
        errors: a
      } = uA(t, e),
      u = [n.describedBy, ...o, ...a].filter(Boolean),
      c = n.id ?? i,
      f = t.namedByContent && r.length ? [...r, c] : r;
    return {
      id: c,
      "aria-labelledby": f.length ? f.join(" ") : void 0,
      "aria-describedby": u.length ? u.join(" ") : void 0,
      "aria-invalid": l ? "true" : void 0,
      disabled: t.disabled ? "" : void 0,
      ...lo(t, e)
    };
  }
  function cA(t, e, n) {
    let i,
      l = new Map(),
      r = new Set(),
      o,
      a = () => {
        let d = i;
        if (!d || !t.contains(d) || e.internal.hasControlPart()) return;
        let y = n.get(),
          S = (d.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(T => T && !r.has(T)).join(" "),
          {
            id: O,
            ...h
          } = fg(y, e, {
            id: d.id,
            describedBy: S
          }, Tl(e.id)),
          {
            descriptions: m,
            errors: g
          } = uA(y, e);
        r = new Set([...m, ...g]);
        let v = new Map();
        for (let [T, N] of Object.entries(h)) {
          if (N === void 0) {
            l.has(T) && d.removeAttribute(T);
            continue;
          }
          let M = d.getAttribute(T);
          T === "aria-labelledby" && M !== null && M !== l.get(T) && !Cl(M) || (v.set(T, N), M !== N && d.setAttribute(T, N));
        }
        l = v;
        let E = y.name,
          D = Ez(d, t),
          z = D?.getAttribute("name");
        !D || z != null && (o?.el !== D || z !== o.name) || (E ? D.setAttribute("name", E) : z != null && D.removeAttribute("name"), o = {
          el: D,
          name: E
        });
      },
      u = d => {
        d.id || (d.id = Tl(e.id)), e.internal.adopt(d);
      },
      c = typeof MutationObserver > "u" ? void 0 : new MutationObserver(d => {
        i && d.some(y => y.attributeName === "id") && u(i), a();
      }),
      f = () => {
        if (e.internal.hasControlPart()) return;
        let d = e.control();
        d === i || d === void 0 || (i = d, r = new Set(), u(d), c?.disconnect(), c?.observe(d, {
          attributeFilter: ["aria-describedby", "id"]
        }), a());
      };
    queueMicrotask(f);
    let p = n.subscribe(() => {
        f(), a();
      }),
      s = typeof MutationObserver > "u" ? void 0 : new MutationObserver(f);
    return s?.observe(t, {
      childList: !0,
      subtree: !0
    }), () => {
      p(), s?.disconnect(), c?.disconnect();
    };
  }
  function Ez(t, e) {
    for (let n = t; n && n !== e; n = n.parentElement) if (Dn(n)) return n;
    return t.matches("input, select, textarea") ? t : void 0;
  }
  function Ps(t, e) {
    let n = t.id,
      i = e(n);
    if (typeof MutationObserver > "u") return () => i();
    let l = new MutationObserver(() => {
      t.id !== n && (n = t.id, i(), i = e(n));
    });
    return l.observe(t, {
      attributeFilter: ["id"]
    }), () => {
      l.disconnect(), i();
    };
  }
  Ve();
  var Tz = t => t === null ? void 0 : t === "" || t === "true" ? !0 : t === "false" ? !1 : t,
    Oz = t => e => e.closest('[data-slot="field"]') === t;
  function Az(t) {
    let {
        id: e,
        store: n,
        element: i,
        parts: l
      } = t,
      r,
      o = () => n.get().external ?? n.get().revealed,
      a = () => n.get().disabled || n.get().formDisabled,
      u = () => n.get().external ?? !n.get().validity.valid,
      c = () => {
        let g = n.get();
        for (let v of l()) if (!(v.slot !== "error" || !US(v) || v.el?.isConnected === !1) && Js(g, S, v.props)) return !0;
        return !1;
      },
      f = [],
      p = !0,
      s;
    function d() {
      p = !0, clearTimeout(s), s = setTimeout(() => p = !1);
    }
    function y(g) {
      f = g;
      let v = sg;
      for (let z of g) {
        let {
          willValidate: T,
          validity: N,
          message: M
        } = rA(z);
        if (!T || N.valid) continue;
        let V = {};
        for (let F of cg) N[F] && (V[F] = !0);
        v = {
          valid: !1,
          flags: V,
          message: M
        };
        break;
      }
      let E = g.some(oA);
      E !== n.get().required && n.set({
        required: E
      });
      let D = n.get().validity;
      (D.valid !== v.valid || D.message !== v.message || cg.some(z => !!D.flags[z] != !!v.flags[z])) && n.set({
        validity: v
      });
    }
    let S = {
        id: e,
        shown: o,
        disabled: a,
        invalid: u,
        control: () => i("control") ?? (r ? iA(r, Oz(r)) : void 0),
        activate(g) {
          let v = S.control();
          v && !a() && lA(v, g);
        },
        internal: {
          bindRoot(g) {
            return r = g, m(g);
          },
          register(g, v) {
            let E = !0;
            return queueMicrotask(() => {
              E && n.set({
                [g]: [...n.get()[g].filter(D => D !== v), v]
              });
            }), () => {
              E = !1, queueMicrotask(() => n.set({
                [g]: n.get()[g].filter(D => D !== v)
              }));
            };
          },
          message: () => n.get().validity.message,
          hasControlPart: () => !!i("control"),
          announce(g) {
            if (typeof MutationObserver > "u") return () => {};
            let v = () => g.textContent?.replace(/\s+/g, " ").trim() ?? "",
              E = p,
              D = "",
              z = () => {
                let M = v();
                !M || M === D || (D = M, !E && Promise.resolve().then(() => (cs(), ah)).then(({
                  announce: V
                }) => g.isConnected && V(M, {
                  doc: g.ownerDocument
                }), () => {}));
              },
              T = setTimeout(() => {
                E && (D = v()), E = !1, z();
              }),
              N = new MutationObserver(z);
            return N.observe(g, {
              childList: !0,
              characterData: !0,
              subtree: !0
            }), () => {
              clearTimeout(T), N.disconnect();
            };
          },
          adopt(g) {
            let v = g instanceof HTMLButtonElement && !g.hasAttribute("role");
            queueMicrotask(() => n.set({
              controlId: g.id || null,
              labelable: nS(g) && !v,
              namedByContent: v
            }));
          }
        }
      },
      O = !1,
      h = () => {
        O || (O = !0, queueMicrotask(() => {
          O = !1, r && y(La(r));
        }));
      };
    function m(g) {
      h(), d(), queueMicrotask(() => n.set({
        bound: !0
      }));
      let v = () => {
          let M = La(g)[0];
          return Dn(M)?.form ?? M?.form ?? g.closest("form");
        },
        E = [fa(g, M => n.set({
          formDisabled: M
        })), W(g, "focusin", () => n.set({
          focused: !0
        })), W(g, "focusout", M => {
          M.relatedTarget instanceof Node && g.contains(M.relatedTarget) || n.set({
            focused: !1
          });
        })],
        D = M => {
          M.target instanceof Node && g.contains(M.target) && h();
        };
      for (let M of ["input", "change"]) g.ownerDocument.addEventListener(M, D), E.push(() => g.ownerDocument.removeEventListener(M, D));
      let z = M => {
        let V = M.target;
        if (d(), n.set({
          revealed: !0
        }), y(La(g)), !c()) {
          J1(V, v()) && M.preventDefault();
          return;
        }
        M.preventDefault(), F1(V, v());
      };
      g.addEventListener("invalid", z, !0), E.push(() => g.removeEventListener("invalid", z, !0));
      let T = M => {
        M.target === v() && wl(M, () => {
          n.set({
            revealed: !1
          }), y(La(g));
        });
      };
      g.ownerDocument.addEventListener("reset", T, !0), E.push(() => g.ownerDocument.removeEventListener("reset", T, !0));
      let N = n.get().external;
      if (E.push(n.subscribe(() => {
        let M = n.get().external;
        if (M === void 0 == (N === void 0)) {
          N = M;
          return;
        }
        N = M, n.set({
          revealed: !1
        }), h();
      })), E.push(I1(M => {
        g.contains(M) && h();
      })), typeof MutationObserver < "u") {
        let M = new MutationObserver(V => {
          (f.some(Q => !g.contains(Q)) || V.some(Q => Q.type === "attributes")) && h();
        });
        M.observe(g, {
          subtree: !0,
          childList: !0,
          attributeFilter: ["required", "aria-required", "disabled", "pattern"]
        }), E.push(() => M.disconnect());
      }
      return () => {
        clearTimeout(s), E.forEach(M => M());
      };
    }
    return S;
  }
  var xz = Az,
    Mz = Wn({
      name: "field",
      options: {
        name: "string",
        disabled: "boolean",
        invalid: "boolean"
      },
      state: t => ({
        disabled: !!t.disabled,
        name: t.name,
        external: t.invalid,
        focused: !1,
        revealed: !1,
        formDisabled: !1,
        validity: sg,
        labels: [],
        descriptions: [],
        errors: [],
        bound: !1,
        controlId: null,
        labelable: !0,
        namedByContent: !1,
        required: !1
      }),
      sync: t => ({
        disabled: !!t.disabled,
        name: t.name,
        external: t.invalid
      }),
      api: t => xz(t),
      slots: t => ({
        root: t({
          state: (e, {
            api: n
          }) => Fi(e, n),
          attrs: (e, {
            api: n
          }) => lo(e, n),
          bind: (e, {
            api: n,
            store: i
          }) => {
            let l = [n.internal.bindRoot(e)];
            return n.internal.hasControlPart() || l.push(cA(e, n, i)), () => l.forEach(r => r());
          }
        }),
        label: t({
          props: {
            id: "string"
          },
          state: (e, {
            api: n
          }) => Fi(e, n),
          attrs: (e, {
            id: n,
            props: i,
            api: l
          }) => ({
            id: i.id ?? "".concat(n, "-label"),
            for: e.labelable ? e.controlId ?? Tl(n) : void 0,
            ...lo(e, l)
          }),
          press({
            api: e,
            el: n
          }, i) {
            n instanceof HTMLLabelElement && n.control || e.activate(i);
          },
          bind: (e, {
            api: n
          }) => Ps(e, i => n.internal.register("labels", i))
        }),
        description: t({
          props: {
            id: "string"
          },
          state: (e, {
            api: n
          }) => Fi(e, n),
          attrs: (e, {
            id: n,
            props: i,
            api: l
          }) => ({
            id: i.id ?? "".concat(n, "-description"),
            ...lo(e, l)
          }),
          bind: (e, {
            api: n
          }) => Ps(e, i => n.internal.register("descriptions", i))
        }),
        error: t({
          props: {
            id: "id",
            match: Tz
          },
          present: (e, {
            props: n,
            api: i
          }) => Js(e, i, n),
          state: (e, {
            api: n
          }) => aA(e, n),
          attrs: (e, {
            id: n,
            key: i,
            props: l,
            api: r
          }) => ({
            id: l.id ?? (i ? "".concat(n, "-error-").concat(i, "") : "".concat(n, "-error")),
            ...lo(e, r)
          }),
          bind: (e, {
            api: n
          }) => {
            let i = Ps(e, r => n.internal.register("errors", r)),
              l = n.internal.announce(e);
            return () => {
              i(), l();
            };
          }
        }),
        control: t({
          props: {
            id: "string",
            describedBy: "string"
          },
          state: (e, {
            api: n
          }) => Fi(e, n),
          attrs: (e, {
            id: n,
            props: i,
            api: l
          }) => fg(e, l, i, Tl(n)),
          bind: (e, {
            api: n
          }) => (n.internal.adopt(e), () => {})
        })
      }),
      agent: {
        shown: t => !!t.errors.length
      }
    }),
    sA = Mz;
  var kl = Lt(Ce(), 1);
  var Is = Lt(fn(), 1),
    Cz = kl.createContext(null),
    Dz = {
      label: t => qs(t, "label", "Put the control inside it, or point its htmlFor at the control."),
      control: t => qs(t, "control")
    };
  function zz(t, e, {
    render: n,
    ...i
  }) {
    let l = Dz[t];
    return je(e, za(Wh(t), i, {
      ref: l
    }), n, Ih);
  }
  function Nz({
    field: t,
    slot: e,
    part: n,
    props: i,
    tag: l
  }) {
    return Kt(t, e, n, i, l);
  }
  function fA({
    name: t,
    disabled: e,
    invalid: n,
    debug: i,
    ...l
  }) {
    let r = ii(sA, {
        name: t,
        disabled: e,
        invalid: n,
        debug: i
      }),
      o = kl.useMemo(() => rg(r, {
        name: t,
        disabled: e
      }), [r, t, e]);
    return (0, Is.jsx)(Zs.Provider, {
      value: o,
      children: (0, Is.jsx)(Cz.Provider, {
        value: r,
        children: Kt(r, "root", {}, l, "div")
      })
    });
  }
  function dA(t) {
    let e = kl.useContext(Zs);
    return e ? (0, Is.jsx)(Nz, {
      field: e,
      slot: "label",
      part: {
        id: t.id
      },
      props: t,
      tag: "label"
    }) : zz("label", "label", t);
  }
  function mA(t) {
    if (t !== null) return t === "false" ? !1 : t === "pointer" || t === "trap-focus" ? t : !0;
  }
  function pA(t) {
    if (t !== null) return t === "false" ? !1 : t === "pointer" ? "pointer" : !0;
  }
  Ve();
  var Rz = 200,
    _z = 4;
  function gA({
    store: t,
    listbox: e,
    selection: n,
    show: i,
    hide: l,
    choose: r,
    setValue: o,
    prepare: a,
    searchElement: u,
    popupKeyDown: c
  }) {
    let f = !1;
    function p(v) {
      let E = t.get();
      if (E.multiple || E.readOnly || oe(E)) return !1;
      let D = e.search(v.key, n.keys()[0] ?? null);
      if (!D) return v.key !== " ";
      let z = e.find(D.key) ?? D;
      return e.remember(z.key, z.label, z.value), o(z.value, {
        reason: "list-navigation",
        event: v
      }), !0;
    }
    function s(v, E) {
      if (t.get().open || v.key === " " && e.typing() && (v.preventDefault(), p(v))) return;
      let D = Lz(v.key);
      if (D) {
        v.preventDefault(), i({
          event: v,
          by: "keyboard",
          focus: D
        });
        return;
      }
      if (!(E?.tagName === "BUTTON") && (v.key === "Enter" || v.key === " ")) {
        v.preventDefault(), i({
          event: v,
          by: "keyboard"
        });
        return;
      }
      Kp(v) && v.key !== " " && (a(), p(v) && v.preventDefault());
    }
    function d(v) {
      if (v.target === u()) return y(v);
      let {
        highlighted: E
      } = t.get();
      if (v.altKey && v.key === "ArrowDown") return;
      if (v.altKey && v.key === "ArrowUp") return O(v);
      let D = hA(v, {
        field: !1
      });
      if (D !== void 0) return S(v, D);
      switch (v.key) {
        case "Tab":
          return c(v);
        case "Enter":
        case " ":
          return h(v, E);
      }
      Kp(v) && m(v, E);
    }
    function y(v) {
      if (Vi(v)) return;
      let {
        highlighted: E
      } = t.get();
      if (v.altKey && v.key === "ArrowUp") return O(v);
      let D = hA(v, {
        field: !0
      });
      if (D !== void 0) return S(v, D);
      switch (v.key) {
        case "Tab":
          return c(v);
        case "Enter":
          return v.preventDefault(), E === null ? void 0 : e.element(E)?.matches("a[href]") ? e.element(E)?.click() : r(E, v);
      }
    }
    function S(v, E) {
      v.preventDefault(), e.move(E, v);
    }
    function O(v) {
      let {
        highlighted: E,
        multiple: D
      } = t.get();
      v.preventDefault(), E !== null && !D ? r(E, v) : l({
        reason: "item-press",
        event: v
      });
    }
    function h(v, E) {
      if (v.key === " " && e.typing()) {
        if (m(v, E)) return;
        e.resetTyping();
      }
      if (v.preventDefault(), E === null) return;
      let D = e.element(E);
      if (D?.matches("a[href]")) return D.click();
      r(E, v);
    }
    function m(v, E) {
      let D = e.search(v.key, E);
      return D ? (v.preventDefault(), e.highlight(D.key, {
        event: v
      }), !0) : !1;
    }
    function g(v, E) {
      f = !0;
      let D = !t.get().open;
      D ? i({
        event: E,
        by: "pointer"
      }) : l({
        reason: "trigger-press",
        event: E
      });
      let z = {
          x: E.clientX,
          y: E.clientY,
          time: performance.now()
        },
        T = W(window, "pointerup", N => {
          T();
          let M = N.composedPath()[0];
          if (Nn(v, M) || (f = !1), !D) return;
          let V = performance.now() - z.time >= Rz,
            F = Math.hypot(N.clientX - z.x, N.clientY - z.y) > _z;
          if (!V && !F || Nn(v, M)) return;
          let Q = fw(M, '[role="option"]'),
            J = Q && e.entries().find(P => e.element(P.key) === Q);
          J && r(J.key, N);
        });
    }
    return {
      onTriggerKeyDown: s,
      onContentKeyDown: d,
      pointerPress: g,
      consumePressClick() {
        let v = f;
        return f = !1, v;
      }
    };
  }
  function hA(t, {
    field: e
  }) {
    return t.key === "PageUp" || !e && t.key === "Home" ? "first" : t.key === "PageDown" || !e && t.key === "End" ? "last" : _w(t, {
      apple: $e()
    });
  }
  function Lz(t) {
    if (t === "ArrowDown" || t === "ArrowUp") return "selected";
    if (t === "Home") return "first";
    if (t === "End") return "last";
  }
  function vA(t) {
    let e = () => t.multiple ? [] : null;
    return {
      open: t.defaultOpen ?? !1,
      mounted: t.open ?? t.defaultOpen ?? !1,
      payload: void 0,
      titled: !1,
      described: !1,
      modal: !1,
      value: t.value !== void 0 ? t.value : t.defaultValue ?? e(),
      initial: t.defaultValue ?? e(),
      highlighted: null,
      trigger: null,
      prepared: !1,
      listed: !1,
      labeled: null,
      multiple: !!t.multiple,
      disabled: !!t.disabled,
      readOnly: !!t.readOnly,
      required: !!t.required,
      name: t.name,
      form: t.form,
      autoComplete: t.autoComplete,
      formDisabled: !1,
      placeholder: t.placeholder,
      items: t.items,
      labels: 0,
      icons: 0,
      query: t.query ?? t.defaultQuery ?? "",
      searchable: !1,
      focusInList: !1,
      status: t.status ?? "idle",
      mounts: 0,
      settled: !1,
      presentation: "popover",
      groupLabels: [],
      listing: IT
    };
  }
  function yA(t) {
    return {
      multiple: !!t.multiple,
      disabled: !!t.disabled,
      readOnly: !!t.readOnly,
      required: !!t.required,
      name: t.name,
      form: t.form,
      autoComplete: t.autoComplete,
      placeholder: t.placeholder,
      items: t.items,
      status: t.status ?? "idle",
      ...(t.defaultValue === void 0 ? {} : {
        initial: t.defaultValue
      }),
      ...(t.open === void 0 ? {} : {
        open: t.open
      }),
      ...(t.value === void 0 ? {} : {
        value: t.value
      }),
      ...(t.query === void 0 ? {} : {
        query: t.query
      })
    };
  }
  function Hz(t) {
    let {
      id: e,
      store: n,
      options: i,
      element: l
    } = t;
    nh(t, ["highlighted", "prepared"], L => L ? void 0 : {
      highlighted: null,
      prepared: !0
    });
    let r = Jr(t),
      o = "selected",
      a,
      u = "imperative",
      c = !1,
      f = L => Fp(L, i().itemToValue),
      p = () => l("trigger"),
      s = L => p()?.focus(L),
      d = () => z.element() ?? l("content"),
      y = () => l("input"),
      S = () => n.get().searchable && !n.get().focusInList,
      O = () => {
        let {
          searchable: L,
          mounted: x,
          query: q
        } = n.get();
        return L && x ? q : "";
      },
      h = vO({
        count: () => m.count(),
        status: () => n.get().status,
        onLoadMore: () => i().onLoadMore
      }),
      m = zw({
        store: n,
        focus: () => S() ? "virtual" : "real",
        items: () => n.get().items,
        emptyItems: () => i().emptyItems,
        showEmpty: () => n.get().searchable && n.get().mounted && !n.get().query.trim(),
        toKey: f,
        filter: () => n.get().searchable ? i().filter ?? "contains" : void 0,
        rank: () => typeof i().filter == "function",
        query: O,
        loop: () => i().loop ?? !0,
        skipDisabled: !0,
        active: () => n.get().open,
        onHighlight: (L, x, q) => i().onHighlight?.(L === null || jh(L) ? null : m.valueOf(L) ?? null, {
          index: x,
          event: q
        }),
        onLastReached: h.reached,
        container: () => l("list") ?? d(),
        scrollRoot: d,
        onRegister() {
          c || (c = !0, queueMicrotask(() => {
            c = !1, n.set({
              mounts: n.get().mounts + 1
            });
          }));
        }
      }),
      g = SE({
        store: n,
        options: i,
        listbox: m,
        toKey: f,
        onDestroy: t.onDestroy
      });
    WT(n, m, {
      entry: (L, x) => g.isSelected(L, x) ? "s" : "",
      inputs: () => [n.get().value]
    });
    let v = {},
      E = ss(t, {
        preset: PT,
        rules: () => ({
          dismiss(L, {
            event: x,
            focus: q
          }) {
            if (L === "focus-out") return p()?.focus({
              preventScroll: !0
            }), M({
              reason: L,
              event: x,
              focus: !1
            });
            M({
              reason: L,
              event: x,
              focus: q
            });
          },
          onOpenChange(L) {
            L || (a = void 0, m.resetTyping(), n.set({
              highlighted: null
            }));
          },
          onOpenChangeComplete(L, x) {
            x && (n.set({
              focusInList: !1
            }), n.get().query && Q("", x.reason));
          },
          onShow() {
            n.get().presentation === "sheet" && queueMicrotask(V);
            let L = l("content");
            if (L) return ow(L, rw(u));
          },
          open(L, x) {
            let {
              event: q,
              by: Y
            } = L;
            if (oe(n.get())) return;
            o = L.focus ?? "selected";
            let R = hO(q);
            n.set({
              focusInList: R
            }), u = R ? "keyboard" : Y ?? os(q), x(u);
          }
        })
      }),
      {
        control: D,
        popup: z
      } = E.internal,
      T = E.internal.presentation,
      {
        show: N,
        hide: M
      } = D;
    function V() {
      let L = m.entries().find(q => g.isSelected(q.key, q.value)),
        x = L && m.element(L.key);
      x && $c(x, d());
    }
    function F() {
      let L = m.entries().filter(Y => !Y.pinned && !m.disabled(Y)),
        x = L.find(Y => g.isSelected(Y.key, Y.value)),
        q = o === "last" ? L.at(-1) : o === "first" ? L[0] : x ?? L[0];
      return o = "selected", q && m.highlight(q.key, {
        focus: !1
      }), S() ? y() ?? d() : q ? m.element(q.key) ?? d() : d();
    }
    function Q(L, x, q) {
      if (!r("query", L, {
        reason: x,
        event: q
      })) return !1;
      if (!n.get().open) return !0;
      let Y = m.firstEnabled() ?? null;
      return n.get().highlighted !== Y && m.highlight(Y, {
        focus: !1,
        event: q
      }), !0;
    }
    let J = () => {
      let L = l("root");
      return Dn(L) ? L : l("form-input");
    };
    function P(L, {
      reason: x = "imperative",
      event: q
    } = {}) {
      let Y = n.get();
      if (oe(Y) || Y.readOnly && x !== "reset") return !1;
      g.stopRestoring();
      let R = r("value", L, {
        reason: x,
        event: q
      });
      return R && x !== "reset" && x !== "restore" && W1(J()), R;
    }
    function K(L, x) {
      let q = n.get();
      if (jh(L)) {
        !oe(q) && !q.readOnly && v.choose?.(L, x);
        return;
      }
      let Y = m.find(L);
      if (!(!Y || m.disabled(Y) || oe(q) || q.readOnly)) {
        if (m.remember(L, Y.label, Y.value), q.multiple) {
          P(g.toggled(L, Y.value), {
            reason: "item-press",
            event: x
          });
          return;
        }
        P(Y.value, {
          reason: "item-press",
          event: x
        }), M({
          reason: "item-press",
          event: x
        });
      }
    }
    function k() {
      n.get().prepared || n.set({
        prepared: !0
      });
    }
    let G = gA({
      store: n,
      listbox: m,
      selection: g,
      show: N,
      hide: M,
      choose: K,
      setValue: P,
      prepare: k,
      searchElement: y,
      popupKeyDown: L => z.keydown(L)
    });
    gO({
      store: n,
      query: O,
      count: () => m.count(),
      loading: () => n.get().status === "loading",
      shown: () => n.get().open && n.get().searchable,
      silent: () => tn(t, "status").length > 0,
      announcement: () => i().announcement
    });
    function Z(L) {
      let x = p();
      if (!x || z.opener() === "touch") return null;
      let q = m.entries().find(_ => g.isSelected(_.key, _.value)),
        Y = q && m.element(q.key);
      if (!Y) return null;
      let R = x.getBoundingClientRect(),
        b = L.getBoundingClientRect(),
        A = Y.getBoundingClientRect();
      a ??= A.top - b.top + A.height / 2;
      let w = R.top + R.height / 2 - a,
        C = L.ownerDocument.documentElement;
      return w < 8 || w + b.height > C.clientHeight - 8 ? null : {
        getBoundingClientRect: () => ({
          x: R.x,
          y: w,
          width: R.width,
          height: 0
        })
      };
    }
    let rt = n.get().value;
    return n.subscribe(() => {
      let {
        value: L,
        items: x,
        prepared: q
      } = n.get();
      L !== rt && (rt = L, !(q || x || i().itemToLabel) && g.needsItems(!1) && n.set({
        prepared: !0
      }));
    }), {
      id: e,
      ...E,
      getValue: () => n.get().value,
      setValue: (L, {
        reason: x,
        event: q
      } = {}) => P(L, {
        reason: x,
        event: q
      }),
      clear: ({
        reason: L,
        event: x
      } = {}) => P(g.empty(), {
        reason: L,
        event: x
      }),
      getQuery: () => n.get().query,
      setQuery: (L, {
        reason: x = "imperative",
        event: q
      } = {}) => Q(L, x, q),
      focus: () => s(),
      internal: {
        focusTrigger: s,
        options: i,
        listbox: m,
        selection: g,
        hooks: v,
        store: n,
        get icons() {
          return v.icons;
        },
        changeValue: P,
        popup: z,
        presentation: T,
        show: N,
        hide: M,
        choose: K,
        hasValueIcon: () => t.props("value-icon") !== void 0,
        prepare: k,
        initialFocus: F,
        loadMore: h,
        searchElement: y,
        filterQuery: O,
        matchQuery: O,
        matchMode: () => mO(i().filter ?? "contains"),
        typed: L => Q(L.target.value, "input-change", L),
        hover(L, x) {
          let {
            open: q,
            highlighted: Y
          } = n.get();
          if (x.pointerType === "touch" || !q || m.isItemDisabled(L)) return;
          let R = m.element(L),
            b = S() || R?.ownerDocument.activeElement === R;
          (Y !== L || !b) && m.highlight(L, {
            event: x
          });
        },
        isEmpty: L => (!!L.items || L.settled) && m.count() === 0,
        itemCount: () => m.count(),
        activeDescendant(L) {
          let {
            highlighted: x
          } = L;
          if (!(!L.open || L.focusInList || x === null) && m.element(x)?.isConnected) return yO(e, x);
        },
        alignedAnchor: Z,
        triggerElement: p,
        controlElement: p,
        formElement: J,
        onContentKeyDown: G.onContentKeyDown,
        onTriggerKeyDown: G.onTriggerKeyDown,
        pointerPress: G.pointerPress,
        consumePressClick: G.consumePressClick,
        keyOf: f,
        isSelected: g.isSelected,
        labels: g.labels,
        queueLabels: g.queueLabels,
        learnLabels: g.learn,
        serialized: g.keys,
        arrowElement: () => l("arrow"),
        itemProps: L => t.props("item", L),
        contentProps: L => E.internal.contentProps(L),
        adoptValue: L => n.set({
          value: L
        }),
        reset() {
          P(n.get().initial, {
            reason: "reset"
          });
        },
        setFormDisabled(L) {
          n.set({
            formDisabled: L
          });
        },
        autofill(L) {
          let x = L.toLowerCase(),
            q = m.entries().find(Y => Y.key.toLowerCase() === x || Y.label.toLowerCase() === x);
          q && !n.get().multiple && P(q.value, {
            reason: "item-press"
          });
        },
        restore(L) {
          g.restore(L, x => r("value", x, {
            reason: "restore"
          }));
        }
      }
    };
  }
  var bA = Hz;
  var Uz = Wn({
      name: "select",
      options: {
        container: "value",
        value: "string",
        defaultValue: "string",
        onValueChange: "callback",
        open: "boolean",
        defaultOpen: "boolean",
        onOpenChange: "callback",
        onOpenChangeComplete: "callback",
        multiple: "boolean",
        items: "value",
        emptyItems: "value",
        query: "string",
        defaultQuery: "string",
        onQueryChange: "callback",
        filter: Nw(["contains", "startsWith"], "contains"),
        status: "string",
        onLoadMore: "callback",
        announcement: "value",
        placeholder: "string",
        itemToValue: "value",
        itemToLabel: "value",
        isItemEqualToValue: "value",
        onHighlight: "callback",
        loop: "boolean",
        modal: pA,
        presentation: "string",
        disabled: "boolean",
        readOnly: "boolean",
        required: "boolean",
        name: "string",
        form: "string",
        autoComplete: "string",
        controller: "value",
        dismissible: "boolean",
        onDismissAttempt: "callback"
      },
      state: vA,
      live: ["highlighted", "labels"],
      controlled: ["open", "value", "query"],
      sync: yA,
      api: bA,
      slots: t => HO(t),
      agent: {
        actions: ["setOpen", "setValue", "clear", "setQuery"],
        closed: !0
      }
    }),
    li = Uz;
  var vg = Lt(Ce(), 1);
  var fe = Lt(Ce(), 1);
  function dg(t, e) {
    for (let n of fe.Children.toArray(t)) if (fe.isValidElement(n) && (n.type === e || dg(n.props.children, e))) return !0;
    return !1;
  }
  var SA = fe.createContext(null);
  function wA(t) {
    let [e, n] = fe.useState(0),
      i = fe.useCallback(() => (n(l => l + 1), () => n(l => l - 1)), []);
    return [e > 0, t ? i : null];
  }
  var mg = SA.Provider;
  function EA() {
    let t = fe.useContext(SA);
    fe.useLayoutEffect(() => t?.(), [t]);
  }
  var qz = Symbol.for("ui-sdk.not-label");
  function TA(t, e, n) {
    t.learnLabels(i => {
      let l = [],
        r = a => typeof a == "string" || typeof a == "number" ? String(a) : Array.isArray(a) ? a.map(r).join("") : fe.isValidElement(a) && !n.has(a.type) && !a.type[qz] && !a.props["aria-hidden"] ? r(a.props.children) : "",
        o = a => {
          if (Array.isArray(a)) return a.forEach(o);
          if (!fe.isValidElement(a)) return;
          let {
            value: u,
            label: c,
            children: f
          } = a.props;
          if (u === void 0 || typeof a.type == "string" || !i.has(t.keyOf(u))) return o(f);
          let p = typeof c == "string" ? c : r(f).replace(/\s+/g, " ").trim();
          p && l.push({
            value: u,
            label: p
          });
        };
      return o(e), l;
    });
  }
  var Me = Lt(Ce(), 1),
    AA = Lt(Sf(), 1);
  var ro = Lt(Ce(), 1),
    pg = new WeakMap();
  function OA(t) {
    let e = pg.get(t);
    return e || pg.set(t, e = {
      value: void 0,
      listeners: new Set()
    }), e;
  }
  var kz = () => () => {};
  function hg(t, e) {
    let n = ro.useCallback(l => {
      if (!t) return () => {};
      let {
        listeners: r
      } = OA(t);
      return r.add(l), () => {
        r.delete(l);
      };
    }, [t]);
    return ro.useSyncExternalStore(t ? n : kz, () => t ? pg.get(t)?.value : void 0, () => {}) ?? e;
  }
  function Ha(t, e) {
    ro.useLayoutEffect(() => {
      if (!t) return;
      let n = OA(t);
      return n.value = e, n.listeners.forEach(i => i()), () => {
        n.value === e && (n.value = void 0, n.listeners.forEach(i => i()));
      };
    }, [t, e]);
  }
  var Ln = Lt(fn(), 1),
    xA = Me.createContext(void 0);
  function Ua(t) {
    let e = Me.useContext(xA);
    return t ?? e;
  }
  function Ws(t, e) {
    let n = Me.useContext(e);
    return t ?? n;
  }
  function qa(t, e) {
    return (0, Ln.jsx)(Bz, {
      element: t,
      container: e
    });
  }
  function Bz({
    element: t,
    container: e
  }) {
    let n = Yp(e),
      [i] = Me.useState(Vz);
    Me.useInsertionEffect(() => {
      n && i.placed(n);
    }, [i, n]);
    let l = t,
      r = Me.cloneElement(l, {
        ref: Bs(l.props.ref ?? null, i.track)
      }),
      o = e ? (0, Ln.jsx)(xA.Provider, {
        value: e,
        children: r
      }) : r;
    return (0, Ln.jsxs)(Ln.Fragment, {
      children: [(0, Ln.jsx)(Yz, {
        tree: i,
        target: n
      }), n ? (0, AA.createPortal)(o, n) : o]
    });
  }
  function Vz() {
    let t = [],
      e = !1,
      n,
      i = null,
      l = () => queueMicrotask(() => {
        if (e || n) return;
        let o = t.filter(a => a.isConnected).map(jz);
        o.length && (n = () => o.forEach(a => a()));
      }),
      r = o => {
        o instanceof HTMLElement && !t.includes(o) && (t = [...t.filter(a => a.isConnected), o]);
      };
    return {
      track: r,
      placing(o) {
        i = o.lastChild;
      },
      placed(o) {
        if (o.lastChild === i) return;
        let a = i ? i.parentNode === o ? i.nextSibling : o.lastChild : o.firstChild;
        for (let u = a; u; u = u.nextSibling) r(u);
        e || l();
      },
      shown() {
        e = !0, n?.(), n = void 0;
      },
      hidden() {
        e = !1, l();
      }
    };
  }
  function Yz({
    tree: t,
    target: e
  }) {
    return Me.useInsertionEffect(() => {
      e && t.placing(e);
    }, [t, e]), Me.useLayoutEffect(() => (t.shown(), t.hidden), [t]), null;
  }
  function jz(t) {
    let e = t.ownerDocument;
    t.contains(e.activeElement) && e.activeElement.blur();
    for (let r of [t, ...t.querySelectorAll("[popover]")]) try {
      r.hidePopover();
    } catch {}
    let {
      style: n
    } = t;
    if (n.display === "none") return () => {};
    let i = n.getPropertyValue("display"),
      l = n.getPropertyPriority("display");
    return n.setProperty("display", "none", "important"), () => n.setProperty("display", i, l);
  }
  function $s(t, e) {
    return (n, i) => {
      let l = je("div", n, e, i);
      return JO(t, "viewport") ? (0, Ln.jsx)("div", {
        ...no(t, "viewport", {}),
        children: l
      }) : l;
    };
  }
  function tf({
    primitive: t,
    controller: e,
    fallback: n,
    children: i
  }) {
    let l = ql(t),
      r = hg(e, l);
    return r ? e ? (0, Ln.jsx)(Ul, {
      handle: r,
      children: i
    }) : i : n();
  }
  var Bl = Lt(fn(), 1);
  function MA({
    handle: t
  }) {
    return Kt(t, "form-input", {}, {
      render: ({
        value: n,
        ...i
      }) => (0, Bl.jsxs)(Bl.Fragment, {
        children: [(0, Bl.jsx)("input", {
          ...i,
          defaultValue: n
        }), t.state.multiple && Zi(t, () => t.api.internal.serialized()).map(l => {
          let {
            value: r,
            ...o
          } = no(t, "value-input", {
            id: l,
            value: l
          });
          return (0, Bl.jsx)("input", {
            ...o,
            defaultValue: r
          }, l);
        })]
      })
    }, "input");
  }
  var Ji = Lt(fn(), 1);
  function gg({
    items: t,
    parts: e,
    keyOf: n
  }) {
    let {
      Item: i,
      Group: l,
      GroupLabel: r,
      Separator: o
    } = e;
    return t.map((a, u) => {
      if (typeof a == "string") return (0, Ji.jsx)(i, {
        value: a,
        children: a
      }, a);
      if ("type" in a && a.type === "separator") return (0, Ji.jsx)(o, {}, "separator-".concat(u, ""));
      if ("type" in a && a.type === "group") return (0, Ji.jsxs)(l, {
        children: [a.label && (0, Ji.jsx)(r, {
          children: a.label
        }), (0, Ji.jsx)(gg, {
          items: a.items,
          parts: e,
          keyOf: n
        })]
      }, "group-".concat(a.label ?? u, ""));
      let {
        value: c,
        label: f,
        disabled: p,
        keywords: s
      } = a;
      return (0, Ji.jsx)(i, {
        value: c,
        label: f,
        disabled: p,
        ...(s && {
          keywords: s
        }),
        children: f
      }, n(c));
    });
  }
  var ye = Lt(fn(), 1),
    Hn = io(li, {
      label: "div",
      input: "input",
      status: "div",
      item: "div",
      "item-indicator": "span",
      group: "div",
      "group-label": "div",
      separator: "div",
      clear: "button",
      arrow: "div"
    }),
    CA = vg.createContext(void 0);
  function yg() {
    return Qs(li);
  }
  function DA({
    children: t,
    container: e,
    ...n
  }) {
    let i = _a(),
      l = ii(li, {
        ...n,
        name: n.name ?? i?.name,
        disabled: n.disabled || i?.disabled
      });
    Ha(n.controller, l), TA(l.api.internal, t, Zz);
    let r = dg(t, ef),
      [o, a] = wA(!!n.items && !r),
      u = o || r;
    return (0, ye.jsx)(Ul, {
      handle: l,
      children: (0, ye.jsxs)(CA.Provider, {
        value: e,
        children: [(0, ye.jsx)(mg, {
          value: a,
          children: t
        }), (0, ye.jsx)(mg, {
          value: null,
          children: n.items && !u && (0, ye.jsx)(ef, {})
        }), (0, ye.jsx)(MA, {
          handle: l
        })]
      })
    });
  }
  var zA = Hn.Label;
  function NA({
    disabled: t,
    controller: e,
    render: n,
    ...i
  }) {
    return (0, ye.jsx)(tf, {
      primitive: li,
      controller: e,
      fallback: () => je("button", {
        type: "button",
        disabled: t,
        ...i
      }, n, {
        open: !1,
        disabled: !!t,
        readOnly: !1,
        required: !1,
        placeholder: !0
      }),
      children: (0, ye.jsx)(Xz, {
        disabled: t,
        render: n,
        ...i
      })
    });
  }
  function Xz({
    disabled: t,
    render: e,
    children: n = (0, ye.jsx)(bg, {}),
    ...i
  }) {
    let l = _a(i),
      r = {
        ...i,
        children: n,
        render: Fs(l, "button", e)
      };
    return Kt(li, "trigger", {
      disabled: t,
      named: !!l || i["aria-labelledby"] != null
    }, r, "button");
  }
  var Gz = {
    value: null,
    label: "",
    labels: [],
    placeholder: !0
  };
  function bg({
    placeholder: t,
    maxLabels: e,
    getMoreLabel: n,
    render: i,
    children: l,
    ...r
  }) {
    return ql(li) ? (0, ye.jsx)(Kz, {
      part: {
        placeholder: t,
        maxLabels: e,
        getMoreLabel: n
      },
      render: i,
      props: r,
      children: l
    }) : je("span", {
      ...r,
      children: l ?? t ?? null
    }, i, Gz);
  }
  function Kz({
    part: t,
    render: e,
    props: n,
    children: i
  }) {
    let l = yg(),
      {
        placeholder: r
      } = t;
    return Kt(l, "value", t, {
      ...n,
      children: a => typeof i == "function" ? i(a) : i ?? (a.placeholder ? r ?? l.state.placeholder ?? null : a.label),
      render: e
    }, "span");
  }
  function ef({
    side: t,
    align: e,
    sideOffset: n,
    alignOffset: i,
    collisionPadding: l,
    arrowPadding: r,
    anchor: o,
    alignItemWithTrigger: a,
    keepMounted: u,
    container: c,
    render: f,
    children: p,
    ...s
  }) {
    EA();
    let d = yg(),
      y = Ua(Ws(c, CA)),
      h = Kt(d, "content", {
        side: t,
        align: e,
        sideOffset: n,
        alignOffset: i,
        collisionPadding: l,
        arrowPadding: r,
        anchor: o,
        alignItemWithTrigger: a,
        keepMounted: u
      }, {
        ...s,
        children: m => typeof p == "function" ? p(m) : p ?? (m.items && d.state.items && (0, ye.jsx)(HA, {
          items: m.items
        })),
        render: $s(d, f)
      });
    return h && qa(h, y);
  }
  function RA({
    children: t = Qz,
    ...e
  }) {
    return Kt(li, "list", {}, {
      ...e,
      children: t
    });
  }
  var Qz = t => (0, ye.jsx)(HA, {
      items: t.items
    }),
    _A = Hn.Input;
  function LA({
    children: t,
    ...e
  }) {
    return Kt(li, "empty", {}, {
      ...e,
      children: i => typeof t == "function" ? t(i) : i.empty ? t : null
    });
  }
  var bH = Hn.Status,
    Sg = Hn.Item;
  var wg = Hn.ItemIndicator;
  var Zz = new Set([wg]);
  var Fz = Hn.Group,
    Jz = Hn.GroupLabel,
    Pz = Hn.Separator,
    SH = Hn.Clear,
    wH = Hn.Arrow;
  function HA({
    items: t
  }) {
    let e = yg();
    return (0, ye.jsx)(gg, {
      items: t,
      parts: Iz,
      keyOf: e.api.internal.keyOf
    });
  }
  var Iz = {
    Item: Sg,
    Group: Fz,
    GroupLabel: Jz,
    Separator: Pz
  };
  function Wz(t, e, n, i, l) {
    t.press?.keydown(e, n, i, l) || t.focus?.keydown(e) || t.popup.triggerKeydown(e);
  }
  function UA(t, e, n, i) {
    let {
        preset: l,
        control: r,
        contentProps: o,
        triggerElement: a,
        element: u,
        popup: c,
        press: f,
        rules: p,
        presentation: s
      } = e,
      {
        placement: d
      } = l;
    return l.resetStyles?.bind(t), (s ?? c).bind(t, {
      anchor: () => r.anchor() ?? d?.anchor(t, o().anchor, a),
      position: d && (() => d.options(o(n), {
        side: l.side,
        align: "center"
      }, u("arrow"))),
      rendered: i && (y => Qr(i, y)),
      initialFocus: f && (() => f.initialFocus(c.element(), o().initialFocus, p?.preferredFocus)),
      backdrop: () => u("backdrop"),
      ...p?.bind?.()
    });
  }
  function $z(t, e) {
    return t.get().trigger === null && t.set({
      trigger: e
    }), () => {
      t.get().trigger === e && !t.get().open && t.set({
        trigger: null
      });
    };
  }
  function qA(t) {
    return t({
      props: {
        id: "id",
        disabled: "boolean",
        focusableWhenDisabled: "boolean",
        payload: "value"
      },
      state: (e, {
        key: n,
        props: i
      }) => ({
        open: e.open && (e.trigger === null || e.trigger === n),
        disabled: !!i.disabled
      }),
      attrs: (e, {
        id: n,
        key: i,
        props: l,
        api: r
      }) => {
        let {
          press: o,
          focus: a,
          role: u
        } = r.internal;
        return (o ?? a)?.triggerAttrs(e, n, i, l, u) ?? {};
      },
      on: {
        pointerenter: (e, {
          api: n,
          key: i,
          props: l
        }) => !l.disabled && n.internal.hover?.enter(e, i, l.payload),
        pointerleave: (e, {
          api: n
        }) => n.internal.hover?.leave(e),
        focusin: (e, {
          api: n,
          key: i,
          props: l
        }) => !l.disabled && n.internal.focus?.enter(i, l.payload, e),
        focusout: (e, {
          api: n
        }) => n.internal.focus?.leave(e),
        keydown: (e, {
          api: n,
          el: i,
          key: l,
          props: r
        }) => i && Wz(n.internal, e, i, l, r)
      },
      press: ({
        api: e,
        key: n,
        props: i
      }, l) => e.internal.press?.press(n, i, l),
      bind(e, {
        api: n,
        key: i,
        id: l,
        store: r
      }) {
        return et && (n.internal.label, void 0), $z(r, i);
      }
    });
  }
  function kA(t) {
    return t({
      present: e => e.presentation === "sheet"
    });
  }
  function BA(t) {
    return t({
      attrs: (e, {
        id: n
      }) => ({
        id: "".concat(n, "-title")
      }),
      bind: (e, {
        store: n
      }) => eo(n, "titled", {
        now: !0
      })
    });
  }
  function VA(t) {
    return t({
      attrs: (e, {
        id: n
      }) => ({
        id: "".concat(n, "-description")
      }),
      bind: (e, {
        store: n
      }) => eo(n, "described", {
        now: !0
      })
    });
  }
  Ms();
  sn();
  var Eg = new WeakMap(),
    YA = "[data-slot=dialog-content],[data-slot=alert-dialog-content],[data-slot=drawer-content]",
    tN = ["imperative", "action", "parent-close"];
  function eN(t, e) {
    let n = Cc(t);
    if (e.pending && !tN.includes(t) || n && (!e.dismissible || t === "outside-press" && !e.outsidePress)) return n && !(t === "outside-press" && e.beside) ? "attempt" : "silent";
  }
  function nN(t) {
    return !t || !zt ? [] : typeof t == "function" ? t() : t.flatMap(e => typeof e == "string" ? Array.from(document.querySelectorAll(e)) : [e]);
  }
  function iN(t, e, n = {}) {
    let {
        store: i,
        element: l
      } = t,
      r = t.options;
    AE(t, () => i.get().pending !== null);
    let o = () => i.get().modal,
      a = 0,
      u = () => !e && (r().closeOnOutsidePress ?? o() !== !1),
      c,
      f = new Set();
    function p() {
      let h = f.size ? Math.max(...[...f].map(m => m.stack() + 1)) : 0;
      h !== i.get().stack && (i.set({
        stack: h
      }), c?.add(s));
    }
    let s = {
        close: h => y.hide({
          reason: h
        }),
        stack: () => i.get().stack,
        add(h) {
          f.add(h), p();
        },
        remove(h) {
          f.delete(h), p();
        }
      },
      d = ss(t, {
        preset: n.preset ?? JT,
        role: e ? "alertdialog" : "dialog",
        rules: h => ({
          persistent: () => nN(r().persistentElements),
          onEscape(m) {
            o() === !1 && !h.popup.element()?.contains(xe()) || h.control.hide({
              reason: "escape-key",
              event: m
            });
          },
          onShow(m) {
            Eg.set(m, s), c = void 0;
            for (let v = m.parent; v && !c; v = v.parent) c = Eg.get(v);
            c?.add(s), i.set({
              nested: !!c
            });
            let g = n.onShow?.(m);
            return () => {
              g?.(), Eg.delete(m);
            };
          },
          onOpenChange(m) {
            if (n.onOpenChange?.(m), m) {
              if (zt) {
                let g = h.triggerElement()?.ownerDocument ?? document;
                o() === !0 && Jw(g), aT(g.defaultView);
              }
              return;
            }
            a++, i.set({
              pending: null
            });
            for (let g of [...f]) g.close("parent-close");
            c?.remove(s), c = void 0;
          },
          open(m, g) {
            i.set({
              errors: {}
            }), g();
          },
          refusal: m => eN(m, {
            dismissible: r().dismissible !== !1,
            outsidePress: u(),
            pending: i.get().pending !== null,
            beside: o() !== !0 && !e
          }),
          refused: m => n.onRefuse?.(m),
          dismiss(m, g) {
            n.intercept?.(m, g.event) || h.control.hide({
              reason: m,
              ...g
            });
          },
          preferredFocus() {
            let g = h.popup.element()?.querySelector("[autofocus], [data-autofocus]");
            if (g && Ea(g)) return g;
            if (e) return tn(t, "close").find(({
              el: v
            }) => Ea(v))?.el;
          },
          bind: n.bind
        })
      }),
      {
        control: y
      } = d.internal;
    function S(h, m, g) {
      if (!i.get().open || i.get().pending !== null) return;
      let v = m.action;
      if (!v) return y.hide({
        reason: "close-press",
        event: g,
        returnValue: m.value
      });
      let {
        [h]: E,
        ...D
      } = i.get().errors;
      i.set({
        errors: D
      });
      let z = Fr("action", g),
        T = !1,
        N = a;
      OE(M => v(g, M), z, {
        pending(M) {
          N === a && (T = !0, i.set({
            pending: M ? h : null
          }), kp(t, "pending", M, {
            reason: "action",
            source: z
          }));
        },
        done() {
          N === a && y.hide({
            reason: "action",
            event: T ? void 0 : g,
            returnValue: m.value
          });
        },
        failed: M => {
          N === a && (i.set({
            errors: {
              ...i.get().errors,
              [h]: M
            }
          }), kp(t, "error", M, {
            reason: "action",
            source: z
          }));
        }
      });
    }
    function O(h, m) {
      let g = t.props("trigger", h) ?? {};
      if (!g.disabled) {
        if (i.get().open) return y.hide({
          reason: "shortcut",
          event: m
        });
        y.show({
          event: m,
          by: "keyboard",
          reason: "shortcut",
          trigger: h,
          payload: g.payload
        });
      }
    }
    return {
      ...d,
      internal: Object.assign(d.internal, {
        options: r,
        show: y.show,
        hide: y.hide,
        takeOver: y.takeOver,
        alert: e,
        initialFocus: () => {
          let {
            press: h,
            popup: m,
            contentProps: g,
            rules: v
          } = d.internal;
          return h.initialFocus(m.element(), g().initialFocus, v?.preferredFocus);
        },
        closePress: S,
        shortcutPress: O,
        shortcutOf: h => zO(t, "trigger", h, {
          beside: !0
        }),
        backdropElement: () => l("backdrop")
      })
    };
  }
  var jA = iN;
  Ms();
  function XA(t, {
    name: e
  }) {
    let n = qA(t);
    return {
      trigger: t({
        props: {
          id: "id",
          disabled: "boolean",
          focusableWhenDisabled: "boolean",
          payload: "value",
          shortcut: "string"
        },
        state: n.state,
        attrs: (i, l) => ({
          ...n.attrs(i, l),
          ...(i.modal === !0 && {
            "aria-expanded": void 0
          }),
          "aria-keyshortcuts": l.props.shortcut ? Xi(l.props.shortcut, i.apple) : void 0
        }),
        on: n.on,
        press: n.press,
        bind(i, l) {
          let {
              key: r,
              store: o,
              api: a
            } = l,
            u = n.bind(i, l);
          Fh(o);
          let c = DO(() => l.props.shortcut, f => a.internal.shortcutPress(r, f), {
            layer: i
          }, f => Qr(l, f));
          return () => {
            c(), u?.();
          };
        }
      }),
      backdrop: t({
        state: i => ({
          open: i.open,
          nested: i.nested,
          nestedOpen: i.stack > 0
        }),
        present: (i, {
          api: l
        }) => i.mounted || !!l.internal.contentProps().keepMounted,
        role: "presentation",
        attrs: i => ({
          hidden: i.mounted ? void 0 : "",
          ...Rn(i.open),
          "data-nested": i.nested ? "" : void 0,
          "data-nested-open": i.stack > 0 ? "" : void 0
        }),
        bind(i, {
          api: l
        }) {
          return l.internal.preset.resetStyles?.bind(i), l.internal.popup.backdrop(i);
        }
      }),
      content: t({
        props: {
          container: "value",
          initialFocus: "string",
          finalFocus: "string",
          keepMounted: "boolean"
        },
        connect: Ki,
        role: (i, {
          api: l
        }) => l.internal.role,
        roles: ["dialog", "alertdialog"],
        state: i => ({
          open: i.open,
          modal: i.modal,
          nested: i.nested,
          nestedOpen: i.stack > 0,
          stack: i.stack,
          payload: i.payload,
          pending: i.pending !== null,
          presentation: i.presentation
        }),
        present: (i, {
          props: l
        }) => i.mounted || !!l.keepMounted,
        attrs: (i, {
          id: l,
          api: r
        }) => ({
          ...as(i, l),
          ...r.internal.triggerName?.contentAttrs(i, l),
          "aria-describedby": i.described ? "".concat(l, "-description") : void 0,
          "data-nested": i.nested ? "" : void 0,
          "data-nested-open": i.stack > 0 ? "" : void 0,
          "data-presentation": r.internal.presentation && i.presentation
        }),
        on: {
          keydown(i, {
            api: l,
            el: r
          }) {
            is(r, i, YA) && l.internal.popup.keydown(i);
          }
        },
        bind(i, {
          api: l,
          store: r,
          id: o,
          key: a
        }) {
          let u = () => i.style.setProperty("--dialog-stack", String(r.get().stack));
          u();
          let c = r.subscribe(u);
          et && i.parentElement?.closest("form") && void 0;
          let f = UA(i, l.internal, a);
          Ma(r, "titled");
          let p = r.get().presentation === "sheet" ? void 0 : xs(i);
          return () => {
            c(), p?.(), f(), i.style.removeProperty("--dialog-stack");
          };
        }
      }),
      title: BA(t),
      description: VA(t),
      close: t({
        props: {
          id: "id",
          value: "string",
          action: "action"
        },
        state: (i, {
          key: l
        }) => ({
          pending: i.pending === l,
          error: i.errors[l]
        }),
        attrs: (i, {
          key: l
        }) => ({
          type: "button",
          "data-pending": i.pending === l ? "" : void 0,
          "aria-busy": i.pending === l ? "true" : void 0,
          "aria-disabled": i.pending === l ? "true" : void 0
        }),
        press: ({
          api: i,
          key: l,
          props: r
        }, o) => i.internal.closePress(l, r, o)
      }),
      shortcut: NO(t, (i, l, r) => r && l.internal.shortcutOf(r))
    };
  }
  function GA(t, e, n, i) {
    return Wn({
      name: t,
      options: {
        container: "value",
        open: "boolean",
        defaultOpen: "boolean",
        onOpenChangeComplete: "callback",
        dismissible: "boolean",
        onDismissAttempt: "callback",
        persistentElements: "list",
        pendingAnnouncement: "string",
        ...n
      },
      state: l => ({
        open: l.defaultOpen ?? !1,
        mounted: l.open ?? l.defaultOpen ?? !1,
        titled: null,
        described: !1,
        trigger: null,
        payload: void 0,
        modal: !0,
        nested: !1,
        stack: 0,
        pending: null,
        errors: {},
        apple: jp(),
        presentation: "dialog"
      }),
      sync: l => ({
        ...(l.open !== void 0 && {
          open: l.open
        }),
        modal: e ? !0 : l.modal ?? !0
      }),
      api: l => jA(l, e, i?.rules(l.store, l.options)),
      slots: l => ({
        ...XA(l, {
          name: t
        }),
        ...i?.slots(l)
      }),
      agent: {
        actions: ["setOpen"]
      }
    });
  }
  var lN = {
      rules() {
        let t;
        return {
          preset: FT,
          bind: () => ({
            onSheet: e => t = e
          }),
          onRefuse: () => t?.nudge()
        };
      },
      slots: t => ({
        viewport: kA(t)
      })
    },
    rN = GA("dialog", !1, {
      onOpenChange: "callback",
      onPayloadChange: "callback",
      modal: mA,
      closeOnOutsidePress: "boolean",
      presentation: "string",
      controller: "value"
    }, lN),
    KA = rN;
  var mU = Lt(Ce(), 1);
  var oo = Lt(Ce(), 1);
  var Vl = Lt(fn(), 1),
    QA = oo.createContext(null),
    oN = t => t.text;
  function ZA(t, e, n) {
    let i = io(t, {
        title: "h2",
        description: "p",
        close: "button",
        trigger: "button"
      }),
      l = oo.createContext(void 0);
    function r({
      children: p,
      container: s,
      ...d
    }) {
      let y = ii(t, d);
      return Ha(d.controller, y), (0, Vl.jsx)(Ul, {
        handle: y,
        children: (0, Vl.jsx)(l.Provider, {
          value: s,
          children: p
        })
      });
    }
    function o({
      controller: p,
      ...s
    }) {
      let {
          disabled: d,
          focusableWhenDisabled: y,
          payload: S,
          shortcut: O,
          render: h,
          ...m
        } = s,
        g = () => je("button", {
          type: "button",
          disabled: d && !y,
          "aria-disabled": d && y || void 0,
          ...m
        }, h, {
          open: !1,
          disabled: !!d
        });
      return (0, Vl.jsx)(QA.Provider, {
        value: {
          shortcut: O
        },
        children: (0, Vl.jsx)(tf, {
          primitive: t,
          controller: p,
          fallback: g,
          children: (0, Vl.jsx)(i.Trigger, {
            ...s
          })
        })
      });
    }
    function a(p) {
      let s = Ua(oo.useContext(l)),
        d = Kt(t, "backdrop", {}, p);
      return d && qa(d, s);
    }
    function u({
      initialFocus: p,
      finalFocus: s,
      keepMounted: d,
      container: y,
      render: S,
      ...O
    }) {
      let h = Qs(t),
        m = Ua(Ws(y, l)),
        g = {
          ...O,
          render: n ? n(h, S) : S
        },
        v = Kt(h, "content", {
          initialFocus: p,
          finalFocus: s,
          keepMounted: d
        }, g);
      return v && qa(v, m);
    }
    function c(p) {
      let s = oo.useContext(QA);
      if (ql(t)) return (0, Vl.jsx)(f, {
        inherited: s?.shortcut,
        ...p
      });
      if (s) return null;
      throw new Error("".concat(e, " parts must be used inside <").concat(e, ">."));
    }
    function f({
      inherited: p,
      shortcut: s,
      children: d = oN,
      ...y
    }) {
      return Kt(t, "shortcut", {
        shortcut: s ?? p
      }, {
        ...y,
        children: d
      }, "span");
    }
    return {
      Root: r,
      Trigger: o,
      Backdrop: a,
      Content: u,
      Title: i.Title,
      Description: i.Description,
      Close: i.Close,
      Shortcut: c
    };
  }
  var aN = Lt(fn(), 1),
    Yl = ZA(KA, "Dialog", $s),
    FA = Yl.Root;
  var gU = Yl.Backdrop,
    JA = Yl.Content,
    PA = Yl.Title,
    IA = Yl.Description,
    WA = Yl.Close,
    vU = Yl.Shortcut;
  var gt = Lt(fn());
  function uN(t, e) {
    let n = (0, nf.createRoot)(t),
      i = e.value ?? "",
      l = () => n.render((0, gt.jsxs)(fA, {
        children: [(0, gt.jsx)(dA, {
          className: "control-label",
          children: e.label
        }), (0, gt.jsx)(tA, {
          className: "control-input",
          id: e.id,
          type: "search",
          value: i,
          placeholder: "Search all displayed fields",
          onValueChange: r => {
            i = r, l(), e.onChange(r);
          }
        })]
      }));
    return l(), {
      setValue(r) {
        i = r, l();
      },
      unmount() {
        n.unmount();
      }
    };
  }
  function cN(t, e) {
    let n = (0, nf.createRoot)(t),
      i = e.value ?? "*",
      l = () => n.render((0, gt.jsxs)(DA, {
        items: e.items,
        value: i,
        onValueChange: r => {
          i = r ?? "*", l(), e.onChange(i);
        },
        children: [(0, gt.jsx)(zA, {
          className: "control-label",
          children: e.label
        }), (0, gt.jsxs)(NA, {
          className: "control-input sdk-select-trigger",
          children: [(0, gt.jsx)(bg, {}), (0, gt.jsx)("span", {
            "aria-hidden": "true",
            children: "\u2304"
          })]
        }), (0, gt.jsxs)(ef, {
          className: "sdk-select-content",
          sideOffset: 6,
          children: [e.searchable && (0, gt.jsxs)(gt.Fragment, {
            children: [(0, gt.jsx)(_A, {
              className: "control-input sdk-select-search",
              "aria-label": "Search ".concat(e.label, " choices"),
              placeholder: "Type to find a choice\u2026"
            }), (0, gt.jsx)(LA, {
              className: "sdk-select-empty",
              children: "No matching choices."
            })]
          }), (0, gt.jsx)(RA, {
            children: e.items.map(r => (0, gt.jsxs)(Sg, {
              className: "sdk-select-item",
              value: r.value,
              children: [(0, gt.jsx)("span", {
                children: r.label
              }), (0, gt.jsx)(wg, {
                children: (0, gt.jsx)("span", {
                  "aria-hidden": "true",
                  children: "\u2713"
                })
              })]
            }, r.value))
          })]
        })]
      }));
    return l(), {
      setValue(r) {
        i = r, l();
      },
      unmount() {
        n.unmount();
      }
    };
  }
  function sN(t) {
    let e = (0, nf.createRoot)(t),
      n = {
        title: "",
        description: "",
        fields: [],
        trigger: null
      },
      i = !1,
      l = () => e.render((0, gt.jsx)(FA, {
        open: i,
        onOpenChange: r => {
          i = r, l();
        },
        children: (0, gt.jsxs)(JA, {
          className: "record-dialog",
          finalFocus: () => n.trigger,
          children: [(0, gt.jsx)("p", {
            className: "eyebrow",
            children: "RECORD DETAILS"
          }), (0, gt.jsx)(PA, {
            children: n.title
          }), (0, gt.jsx)(IA, {
            children: n.description
          }), (0, gt.jsx)("dl", {
            className: "detail-fields",
            children: n.fields.map((r, o) => (0, gt.jsxs)("div", {
              children: [(0, gt.jsx)("dt", {
                children: r.label
              }), (0, gt.jsx)("dd", {
                children: r.value
              })]
            }, o))
          }), (0, gt.jsx)(WA, {
            className: "primary-button",
            children: "Close details"
          })]
        })
      }));
    return l(), {
      open(r) {
        n = r, i = !0, l();
      },
      unmount() {
        e.unmount();
      }
    };
  }
  globalThis.CopilotUiSdkControls = {
    version: "1.0.0",
    uiSdkVersion: "0.1.0-beta.1",
    mountSearch: uN,
    mountSelect: cN,
    mountDetails: sN
  };
