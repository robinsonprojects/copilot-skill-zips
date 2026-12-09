function Wd(t, e, n, i, l, r) {
      switch (n) {
        case "style":
          f0(t, i, r);
          return;
        case "dangerouslySetInnerHTML":
          if (i != null) {
            if (typeof i != "object" || !("__html" in i)) throw Error(U(61));
            if (n = i.__html, n != null) {
              if (l.children != null) throw Error(U(60));
              r?.__html !== n && (t.innerHTML = n);
            }
          }
          break;
        case "children":
          if (typeof i == "string") Er(t, i);else if (typeof i == "number" || typeof i == "bigint") Er(t, "" + i);else return;
          break;
        case "onScroll":
          i != null && at("scroll", t);
          return;
        case "onScrollEnd":
          i != null && at("scrollend", t);
          return;
        case "onClick":
          i != null && (t.onclick = wn);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!r0.hasOwnProperty(n)) t: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), r = n.slice(2, l ? n.length - 7 : void 0), e = t[Ae] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(r, e, l), typeof i == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(r, i, l);
              break t;
            }
            dt = !0, n in t ? t[n] = i : i === !0 ? t.setAttribute(n, "") : su(t, n, i);
          }
          return;
      }
      dt = !0;
    }
    function le(t, e, n) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          at("error", t), at("load", t);
          var i = !1,
            l = !1,
            r;
          for (r in n) if (n.hasOwnProperty(r)) {
            var o = n[r];
            if (o != null) switch (r) {
              case "src":
                i = !0;
                break;
              case "srcSet":
                l = !0;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(U(137, e));
              default:
                St(t, e, r, o, n, null);
            }
          }
          l && St(t, e, "srcSet", n.srcSet, n, null), i && St(t, e, "src", n.src, n, null);
          return;
        case "input":
          at("invalid", t);
          var a = r = o = l = null,
            u = null,
            c = null;
          for (i in n) if (n.hasOwnProperty(i)) {
            var f = n[i];
            if (f != null) switch (i) {
              case "name":
                l = f;
                break;
              case "type":
                o = f;
                break;
              case "checked":
                u = f;
                break;
              case "defaultChecked":
                c = f;
                break;
              case "value":
                r = f;
                break;
              case "defaultValue":
                a = f;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(U(137, e));
                break;
              default:
                St(t, e, i, f, n, null);
            }
          }
          u0(t, r, a, u, c, o, l, !1);
          return;
        case "select":
          at("invalid", t), i = o = r = null;
          for (l in n) if (n.hasOwnProperty(l) && (a = n[l], a != null)) switch (l) {
            case "value":
              r = a;
              break;
            case "defaultValue":
              o = a;
              break;
            case "multiple":
              i = a;
            default:
              St(t, e, l, a, n, null);
          }
          e = r, n = o, t.multiple = !!i, e != null ? fr(t, !!i, e, !1) : n != null && fr(t, !!i, n, !0);
          return;
        case "textarea":
          at("invalid", t), r = l = i = null;
          for (o in n) if (n.hasOwnProperty(o) && (a = n[o], a != null)) switch (o) {
            case "value":
              i = a;
              break;
            case "defaultValue":
              l = a;
              break;
            case "children":
              r = a;
              break;
            case "dangerouslySetInnerHTML":
              if (a != null) throw Error(U(91));
              break;
            default:
              St(t, e, o, a, n, null);
          }
          s0(t, i, l, r);
          return;
        case "option":
          for (u in n) n.hasOwnProperty(u) && (i = n[u], i != null) && (u === "selected" ? t.selected = i && typeof i != "function" && typeof i != "symbol" : St(t, e, u, i, n, null));
          return;
        case "dialog":
          at("beforetoggle", t), at("toggle", t), at("cancel", t), at("close", t);
          break;
        case "iframe":
        case "object":
          at("load", t);
          break;
        case "video":
        case "audio":
          for (i = 0; i < Qo.length; i++) at(Qo[i], t);
          break;
        case "image":
          at("error", t), at("load", t);
          break;
        case "details":
          at("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          at("error", t), at("load", t);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (c in n) if (n.hasOwnProperty(c) && (i = n[c], i != null)) switch (c) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(U(137, e));
            default:
              St(t, e, c, i, n, null);
          }
          return;
        default:
          if (pm(e)) {
            for (f in n) n.hasOwnProperty(f) && (i = n[f], i !== void 0 && Wd(t, e, f, i, n, void 0));
            return;
          }
      }
      for (a in n) n.hasOwnProperty(a) && (i = n[a], i != null && St(t, e, a, i, n, null));
    }
    var HC = {};
    function UC(t, e, n, i) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var l = null,
            r = null,
            o = null,
            a = null,
            u = null,
            c = null,
            f = null;
          for (d in n) {
            var p = n[d];
            if (n.hasOwnProperty(d) && p != null) switch (d) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                u = p;
              default:
                i.hasOwnProperty(d) || St(t, e, d, null, i, p);
            }
          }
          for (var s in i) {
            var d = i[s];
            if (p = n[s], i.hasOwnProperty(s) && (d != null || p != null)) switch (s) {
              case "type":
                d !== p && (dt = !0), r = d;
                break;
              case "name":
                d !== p && (dt = !0), l = d;
                break;
              case "checked":
                d !== p && (dt = !0), c = d;
                break;
              case "defaultChecked":
                d !== p && (dt = !0), f = d;
                break;
              case "value":
                d !== p && (dt = !0), o = d;
                break;
              case "defaultValue":
                d !== p && (dt = !0), a = d;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(U(137, e));
                break;
              default:
                d !== p && St(t, e, s, d, i, p);
            }
          }
          sd(t, o, a, u, c, f, r, l);
          return;
        case "select":
          d = o = a = s = null;
          for (r in n) if (u = n[r], n.hasOwnProperty(r) && u != null) switch (r) {
            case "value":
              break;
            case "multiple":
              d = u;
            default:
              i.hasOwnProperty(r) || St(t, e, r, null, i, u);
          }
          for (l in i) if (r = i[l], u = n[l], i.hasOwnProperty(l) && (r != null || u != null)) switch (l) {
            case "value":
              r !== u && (dt = !0), s = r;
              break;
            case "defaultValue":
              r !== u && (dt = !0), a = r;
              break;
            case "multiple":
              r !== u && (dt = !0), o = r;
            default:
              r !== u && St(t, e, l, r, i, u);
          }
          e = a, n = o, i = d, s != null ? fr(t, !!n, s, !1) : !!i != !!n && (e != null ? fr(t, !!n, e, !0) : fr(t, !!n, n ? [] : "", !1));
          return;
        case "textarea":
          d = s = null;
          for (a in n) if (l = n[a], n.hasOwnProperty(a) && l != null && !i.hasOwnProperty(a)) switch (a) {
            case "value":
              break;
            case "children":
              break;
            default:
              St(t, e, a, null, i, l);
          }
          for (o in i) if (l = i[o], r = n[o], i.hasOwnProperty(o) && (l != null || r != null)) switch (o) {
            case "value":
              l !== r && (dt = !0), s = l;
              break;
            case "defaultValue":
              l !== r && (dt = !0), d = l;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (l != null) throw Error(U(91));
              break;
            default:
              l !== r && St(t, e, o, l, i, r);
          }
          c0(t, s, d);
          return;
        case "option":
          for (var y in n) s = n[y], n.hasOwnProperty(y) && s != null && !i.hasOwnProperty(y) && (y === "selected" ? t.selected = !1 : St(t, e, y, null, i, s));
          for (u in i) s = i[u], d = n[u], i.hasOwnProperty(u) && s !== d && (s != null || d != null) && (u === "selected" ? (s !== d && (dt = !0), t.selected = s && typeof s != "function" && typeof s != "symbol") : St(t, e, u, s, i, d));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var S in n) s = n[S], n.hasOwnProperty(S) && s != null && !i.hasOwnProperty(S) && St(t, e, S, null, i, s);
          for (c in i) if (s = i[c], d = n[c], i.hasOwnProperty(c) && s !== d && (s != null || d != null)) switch (c) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (s != null) throw Error(U(137, e));
              break;
            default:
              St(t, e, c, s, i, d);
          }
          return;
        default:
          if (pm(e)) {
            for (var O in n) s = n[O], n.hasOwnProperty(O) && s !== void 0 && !i.hasOwnProperty(O) && Wd(t, e, O, void 0, i, s);
            for (f in i) s = i[f], d = n[f], !i.hasOwnProperty(f) || s === d || s === void 0 && d === void 0 || Wd(t, e, f, s, i, d);
            return;
          }
      }
      for (var h in n) s = n[h], n.hasOwnProperty(h) && s != null && !i.hasOwnProperty(h) && St(t, e, h, null, i, s);
      for (p in i) s = i[p], d = n[p], !i.hasOwnProperty(p) || s === d || s == null && d == null || St(t, e, p, s, i, d);
    }
    function vy(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function qC() {
      if (typeof performance.getEntriesByType == "function") {
        for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
          var l = n[i],
            r = l.transferSize,
            o = l.initiatorType,
            a = l.duration;
          if (r && a && vy(o)) {
            for (o = 0, a = l.responseEnd, i += 1; i < n.length; i++) {
              var u = n[i],
                c = u.startTime;
              if (c > a) break;
              var f = u.transferSize,
                p = u.initiatorType;
              f && vy(p) && (u = u.responseEnd, o += f * (u < a ? 1 : (a - c) / (u - c)));
            }
            if (--i, e += 8 * (r + o) / (l.duration / 1e3), t++, 10 < t) break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
    }
    var $d = null,
      tm = null;
    function Fo(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function yy(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function h1(t, e) {
      if (t === 0) switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function g1(t, e, n, i) {
      return n = Fo(n).createElement(t), n[te] = i, n[Ae] = e, le(n, t, e), Jt(n), n;
    }
    function em(t, e) {
      return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
    }
    var Jf = null;
    function kC() {
      var t = window.event;
      return t && t.type === "popstate" ? t === Jf ? !1 : (Jf = t, !0) : (Jf = null, !1);
    }
    var tp = typeof setTimeout == "function" ? setTimeout : void 0,
      BC = typeof clearTimeout == "function" ? clearTimeout : void 0,
      by = typeof Promise == "function" ? Promise : void 0,
      Sy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : tp,
      VC = typeof queueMicrotask == "function" ? queueMicrotask : typeof by < "u" ? function (t) {
        return by.resolve(null).then(t).catch(YC);
      } : tp;
    function YC(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function Hi(t) {
      return t === "head";
    }
    function wy(t, e) {
      var n = e,
        i = 0;
      do {
        var l = n.nextSibling;
        if (t.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$" || n === "/&") {
          if (i === 0) {
            t.removeChild(l), Rr(e);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") i++;else if (n === "html") If(t.ownerDocument.documentElement);else if (n === "head") {
          n = t.ownerDocument.head, If(n);
          for (var r = n.firstChild; r;) {
            var o = r.nextSibling,
              a = r.nodeName;
            r[ia] || a === "SCRIPT" || a === "STYLE" || a === "LINK" && r.rel.toLowerCase() === "stylesheet" || n.removeChild(r), r = o;
          }
        } else n === "body" && If(t.ownerDocument.body);
        n = l;
      } while (n);
      Rr(e);
    }
    function Ey(t, e) {
      var n = t;
      t = 0;
      do {
        var i = n.nextSibling;
        if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8) if (n = i.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
        n = i;
      } while (n);
    }
    function v1(t, e, n) {
      if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
        if (e = t.getClientRects(), e.length === 1) var i = 1;else for (var l = i = 0; l < e.length; l++) {
          var r = e[l];
          0 < r.width && 0 < r.height && i++;
        }
        i === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
      }
    }
    function y1(t, e) {
      t = t.style, e = e.style;
      var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
      t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
    }
    function b1(t, e, n) {
      return n = n.ownerDocument.defaultView, {
        rect: t,
        abs: e.position === "absolute" || e.position === "fixed",
        clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
        view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
      };
    }
    function nm(t) {
      var e = t.getBoundingClientRect(),
        n = getComputedStyle(t);
      return b1(e, n, t);
    }
    function jC(t) {
      var e = t.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var n = getComputedStyle(t);
      return b1(e, n, t);
    }
    function XC(t) {
      return t.documentElement.clientHeight;
    }
    function GC(t) {
      this.addEventListener("load", t), this.addEventListener("error", t);
    }
    function KC(t, e, n, i, l, r, o, a, u) {
      var c = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var f = c.startViewTransition({
          update: function () {
            var s = c.defaultView,
              d = s.navigation && s.navigation.transition,
              y = c.fonts.status;
            i();
            var S = [];
            if (y === "loaded" && (XC(c), c.fonts.status === "loading" && S.push(c.fonts.ready)), y = S.length, t !== null) for (var O = t.suspenseyImages, h = 0, m = 0; m < O.length; m++) {
              var g = O[m];
              if (!g.complete) {
                var v = g.getBoundingClientRect();
                if (0 < v.bottom && 0 < v.right && v.top < s.innerHeight && v.left < s.innerWidth) {
                  if (h += N1(g), h > xu) {
                    S.length = y;
                    break;
                  }
                  g = new Promise(GC.bind(g)), S.push(g);
                }
              }
            }
            if (0 < S.length) return s = Promise.race([Promise.all(S), new Promise(function (E) {
              return setTimeout(E, 500);
            })]).then(l, l), (d ? Promise.allSettled([d.finished, s]) : s).then(r, r);
            if (l(), d) return d.finished.then(r, r);
            r();
          },
          types: n
        });
        c.__reactViewTransition = f;
        var p = [];
        return f.ready.then(function () {
          for (var s = c.documentElement.getAnimations({
              subtree: !0
            }), d = 0; d < s.length; d++) {
            var y = s[d],
              S = y.effect,
              O = S.pseudoElement;
            if (O != null && O.startsWith("::view-transition")) {
              p.push(y), y = S.getKeyframes();
              for (var h = O = void 0, m = !0, g = 0; g < y.length; g++) {
                var v = y[g],
                  E = v.width;
                if (O === void 0) O = E;else if (O !== E) {
                  m = !1;
                  break;
                }
                if (E = v.height, h === void 0) h = E;else if (h !== E) {
                  m = !1;
                  break;
                }
                delete v.width, delete v.height, v.transform === "none" && delete v.transform;
              }
              m && O !== void 0 && h !== void 0 && (S.setKeyframes(y), m = getComputedStyle(S.target, S.pseudoElement), m.width !== O || m.height !== h) && (m = y[0], m.width = O, m.height = h, m = y[y.length - 1], m.width = O, m.height = h, S.setKeyframes(y));
            }
          }
          o();
        }, function (s) {
          c.__reactViewTransition === f && (c.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && u(s);
          } finally {
            i(), l(), o();
          }
        }), f.finished.finally(function () {
          for (var s = 0; s < p.length; s++) p[s].cancel();
          c.__reactViewTransition === f && (c.__reactViewTransition = null), a();
        }), f;
      } catch {
        return i(), l(), o(), null;
      }
    }
    function nl(t, e) {
      this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
    }
    nl.prototype.animate = function (t, e) {
      return e = typeof e == "number" ? {
        duration: e
      } : Ot({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
    };
    nl.prototype.getAnimations = function () {
      for (var t = this._scope, e = this._selector, n = t.getAnimations({
          subtree: !0
        }), i = [], l = 0; l < n.length; l++) {
        var r = n[l].effect;
        r !== null && r.target === t && r.pseudoElement === e && i.push(n[l]);
      }
      return i;
    };
    nl.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function S1(t) {
      return {
        name: t,
        group: new nl("group", t),
        imagePair: new nl("image-pair", t),
        old: new nl("old", t),
        new: new nl("new", t)
      };
    }
    function Be(t) {
      this._fragmentFiber = t, this._observers = this._eventListeners = null;
    }
    Be.prototype.addEventListener = function (t, e, n) {
      var i = null,
        l = null;
      if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
        this._eventListeners === null && (this._eventListeners = []);
        var r = this._eventListeners;
        if (w1(r, t, e, n) === -1) {
          var o = this,
            a = e;
          n != null && typeof n != "boolean" && n.once === !0 && (a = function (u) {
            o.removeEventListener(t, e, n), typeof e == "function" ? e.call(this, u) : e.handleEvent(u);
          }), i !== null && (l = o.removeEventListener.bind(o, t, e, n), i.addEventListener("abort", l, {
            once: !0
          }), l = i.removeEventListener.bind(i, "abort", l)), i = Cr(n), r.push({
            type: t,
            listener: e,
            optionsOrUseCapture: n,
            attachedListener: a,
            cleanup: l
          }), Oe(this._fragmentFiber.child, !1, QC, t, a, i);
        }
        this._eventListeners = r;
      }
    };
    function QC(t, e, n, i) {
      return Xt(t).addEventListener(e, n, i), !1;
    }
    Be.prototype.removeEventListener = function (t, e, n) {
      var i = this._eventListeners;
      if (i !== null && (e = w1(i, t, e, n), e !== -1)) {
        var l = i[e];
        n = l.attachedListener;
        var r = l.cleanup;
        l = Cr(l.optionsOrUseCapture), Oe(this._fragmentFiber.child, !1, ZC, t, n, l), i.splice(e, 1), r !== null && r();
      }
    };
    function ZC(t, e, n, i) {
      return Xt(t).removeEventListener(e, n, i), !1;
    }
    function Cr(t) {
      return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? {
        capture: t.capture,
        passive: t.passive
      } : t;
    }
    function Ty(t) {
      return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
    }
    function w1(t, e, n, i) {
      if (t.length === 0) return -1;
      i = Ty(i);
      for (var l = 0; l < t.length; l++) {
        var r = t[l];
        if (r.type === e && r.listener === n && Ty(r.optionsOrUseCapture) === i) return l;
      }
      return -1;
    }
    Be.prototype.dispatchEvent = function (t) {
      var e = gl(this._fragmentFiber);
      if (e === null) return !0;
      e = Xt(e);
      var n = this._eventListeners;
      if (n !== null && 0 < n.length || !t.bubbles) {
        var i = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (n) for (var l = 0; l < n.length; l++) {
          var r = n[l];
          i.addEventListener(r.type, r.attachedListener, Cr(r.optionsOrUseCapture));
        }
        if (e.appendChild(i), t = i.dispatchEvent(t), n) for (l = 0; l < n.length; l++) r = n[l], i.removeEventListener(r.type, r.attachedListener, Cr(r.optionsOrUseCapture));
        return e.removeChild(i), t;
      }
      return e.dispatchEvent(t);
    };
    Be.prototype.focus = function (t) {
      Oe(this._fragmentFiber.child, !0, E1, t, void 0, void 0);
    };
    function E1(t, e) {
      return t.tag === 6 ? !1 : (t = Xt(t), r2(t, e));
    }
    Be.prototype.focusLast = function (t) {
      var e = [];
      Oe(this._fragmentFiber.child, !0, ep, e, void 0, void 0);
      for (var n = e.length - 1; 0 <= n && !E1(e[n], t); n--);
    };
    function ep(t, e) {
      return e.push(t), !1;
    }
    Be.prototype.blur = function () {
      var t = gl(this._fragmentFiber);
      t !== null && (t = Xt(t), t = Fo(t).activeElement, t !== null && Oe(this._fragmentFiber.child, !1, FC, t, void 0, void 0));
    };
    function FC(t, e) {
      return t.tag === 6 ? !1 : (t = Xt(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
    }
    Be.prototype.observeUsing = function (t) {
      this._observers === null && (this._observers = new Set()), this._observers.add(t), Oe(this._fragmentFiber.child, !1, JC, t, void 0, void 0);
    };
    function JC(t, e) {
      return t.tag === 6 || (t = Xt(t), e.observe(t)), !1;
    }
    Be.prototype.unobserveUsing = function (t) {
      var e = this._observers;
      if (e !== null && e.has(t)) {
        e.delete(t), Oe(this._fragmentFiber.child, !1, PC, t, void 0, void 0);
        for (var n = e = 0; n < on.length; n++) {
          var i = on[n];
          i.fragmentInstance === this && i.observer === t ? t.unobserve(i.instance) : on[e++] = i;
        }
        on.length = e;
      }
    };
    function PC(t, e) {
      return t.tag === 6 || (t = Xt(t), e.unobserve(t)), !1;
    }
    var on = [],
      Pf = !1;
    function IC(t, e, n) {
      on.push({
        fragmentInstance: t,
        observer: e,
        instance: n
      }), Pf || (Pf = !0, o2(function () {
        Pf = !1;
        var i = on;
        on = [];
        for (var l = 0; l < i.length; l++) {
          var r = i[l];
          r.observer.unobserve(r.instance);
        }
      }));
    }
    Be.prototype.getClientRects = function () {
      var t = [];
      return Oe(this._fragmentFiber.child, !1, WC, t, void 0, void 0), t;
    };
    function WC(t, e) {
      if (t.tag === 6) {
        t = t.stateNode;
        var n = t.ownerDocument.createRange();
        n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
      } else t = Xt(t), e.push.apply(e, t.getClientRects());
      return !1;
    }
    Be.prototype.getRootNode = function (t) {
      var e = gl(this._fragmentFiber);
      return e === null ? this : Xt(e).getRootNode(t);
    };
    Be.prototype.compareDocumentPosition = function (t) {
      var e = gl(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var n = [];
      Oe(this._fragmentFiber.child, !1, ep, n, void 0, void 0);
      var i = Xt(e);
      if (n.length === 0) {
        if (n = i, nv(this._fragmentFiber)) {
          t: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (n = e);
        }
        e = this._fragmentFiber;
        var l = i = n.compareDocumentPosition(t);
        return n === t ? l = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = Gy(e)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (t = Xt(n).compareDocumentPosition(t), l = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
      }
      e = Xt(n[0]), l = Xt(n[n.length - 1]);
      var r = nv(this._fragmentFiber) ? e.parentElement : i;
      if (r == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      i = r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      var o = e.compareDocumentPosition(t),
        a = l.compareDocumentPosition(t),
        u = o & Node.DOCUMENT_POSITION_CONTAINED_BY || a & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return a = i && r && o & Node.DOCUMENT_POSITION_FOLLOWING && a & Node.DOCUMENT_POSITION_PRECEDING, e = i && e === t || r && l === t || u || a ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && e === t || !r && l === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || $C(e, this._fragmentFiber, n[0], n[n.length - 1], t) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    };
    function $C(t, e, n, i, l) {
      var r = el(l);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (n = !!r) t: {
          for (; r !== null;) {
            if (r.tag === 7 && (r === e || r.alternate === e)) {
              n = !0;
              break t;
            }
            r = r.return;
          }
          n = !1;
        }
        return n;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (r === null) return r = l.ownerDocument, l === r || l === r.documentElement || l === r.body;
        t: {
          for (r = e, e = gl(e); r !== null;) {
            if (!(r.tag !== 5 && r.tag !== 3 && r.tag !== 27 || r !== e && r.alternate !== e)) {
              r = !0;
              break t;
            }
            r = r.return;
          }
          r = !1;
        }
        return r;
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!r) && !(e = r === n) && (e = $f(n, r, iv), e === null ? e = !1 : (Oe(e, !0, Dx, r, n), r = Wl, Wl = null, e = r !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!r) && !(e = r === i) && (e = $f(i, r, iv), e === null ? e = !1 : (Oe(e, !0, zx, r, i), r = Wl, Wf = Wl = null, e = r !== null)), e) : !1;
    }
    function Oy(t, e) {
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(window.scrollX + t.left, e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight);
    }
    Be.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(U(566));
      var e = [];
      Oe(this._fragmentFiber.child, !1, ep, e, void 0, void 0);
      var n = t !== !1;
      if (e.length === 0) {
        var i = Gy(this._fragmentFiber);
        if (i = n ? i[1] || i[0] || gl(this._fragmentFiber) : i[0] || i[1], i === null) return;
        if (i.tag === 6) {
          t = Xt(i), Oy(t, n);
          return;
        }
        if (i = Xt(i), i.nodeType !== 9) {
          if (i.nodeType === 11) {
            n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(t);
            return;
          }
          i.scrollIntoView(t);
        }
      }
      for (i = n ? e.length - 1 : 0; i !== (n ? -1 : e.length);) {
        var l = e[i];
        l.tag === 6 ? (l = Xt(l), Oy(l, n)) : Xt(l).scrollIntoView(t), i += n ? -1 : 1;
      }
    };
    function t2(t, e) {
      return t = Xt(t), T1(t, e), !1;
    }
    function T1(t, e) {
      t.reactFragments == null && (t.reactFragments = new Set()), t.reactFragments.add(e);
    }
    function O1(t, e) {
      var n = e._eventListeners;
      if (n !== null) for (var i = 0; i < n.length; i++) {
        var l = n[i];
        t.addEventListener(l.type, l.attachedListener, Cr(l.optionsOrUseCapture));
      }
      t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function (r) {
        for (var o = 0, a = 0; a < on.length; a++) {
          var u = on[a];
          (u.fragmentInstance !== e || u.observer !== r || u.instance !== t) && (on[o++] = u);
        }
        on.length = o, r.observe(t);
      }), T1(t, e));
    }
    function e2(t, e) {
      var n = e._eventListeners;
      if (n !== null) for (var i = 0; i < n.length; i++) {
        var l = n[i];
        t.removeEventListener(l.type, l.attachedListener, Cr(l.optionsOrUseCapture));
      }
      t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function (r) {
        typeof r.rootMargin == "string" ? IC(e, r, t) : r.unobserve(t);
      }), t.reactFragments != null && t.reactFragments.delete(e));
    }
    function im(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
        var n = e;
        switch (e = e.nextSibling, n.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            im(n), rc(n);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (n.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(n);
      }
    }
    function n2(t, e, n, i) {
      for (; t.nodeType === 1;) {
        var l = n;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (i) {
          if (!t[ia]) switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (r = t.getAttribute("rel"), r === "stylesheet" && t.hasAttribute("data-precedence")) break;
              if (r !== l.rel || t.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || t.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || t.getAttribute("title") !== (l.title == null ? null : l.title)) break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (r = t.getAttribute("src"), (r !== (l.src == null ? null : l.src) || t.getAttribute("type") !== (l.type == null ? null : l.type) || t.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && r && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
              return t;
            default:
              return t;
          }
        } else if (e === "input" && t.type === "hidden") {
          var r = l.name == null ? null : "" + l.name;
          if (l.type === "hidden" && t.getAttribute("name") === r) return t;
        } else return t;
        if (t = Ie(t.nextSibling), t === null) break;
      }
      return null;
    }
    function i2(t, e, n) {
      if (e === "") return null;
      for (; t.nodeType !== 3;) if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ie(t.nextSibling), t === null)) return null;
      return t;
    }
    function A1(t, e) {
      for (; t.nodeType !== 8;) if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ie(t.nextSibling), t === null)) return null;
      return t;
    }
    function lm(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function np(t) {
      return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
    }
    function l2(t, e) {
      var n = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;else if (t.data !== "$?" || n.readyState !== "loading") e();else {
        var i = function () {
          e(), n.removeEventListener("DOMContentLoaded", i);
        };
        n.addEventListener("DOMContentLoaded", i), t._reactRetry = i;
      }
    }
    function Ie(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var rm = null;
    function Ay(t) {
      t = t.nextSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (n === "/$" || n === "/&") {
            if (e === 0) return Ie(t.nextSibling);
            e--;
          } else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function xy(t) {
      t = t.previousSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
            if (e === 0) return t;
            e--;
          } else n !== "/$" && n !== "/&" || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function r2(t, e) {
      function n() {
        i = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var i = !1;
      try {
        t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
      } finally {
        t.ownerDocument.removeEventListener("focus", n, !0);
      }
      return i;
    }
    function o2(t) {
      Sy(function () {
        Sy(function (e) {
          return t(e);
        });
      });
    }
    function x1(t, e, n) {
      switch (e = Fo(n), t) {
        case "html":
          if (t = e.documentElement, !t) throw Error(U(452));
          return t;
        case "head":
          if (t = e.head, !t) throw Error(U(453));
          return t;
        case "body":
          if (t = e.body, !t) throw Error(U(454));
          return t;
        default:
          throw Error(U(451));
      }
    }
    function M1(t, e, n) {
      for (var i in n) {
        var l = n[i];
        n.hasOwnProperty(i) && l != null && St(t, e, i, null, HC, l);
      }
      n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === wn && (t.onclick = null), rc(t);
    }
    function If(t) {
      for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
      rc(t);
    }
    var We = new Map(),
      My = new Set();
    function Jo(t) {
      if (typeof t.getRootNode == "function") {
        var e = t.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var In = ht.d;
    ht.d = {
      f: a2,
      r: u2,
      D: c2,
      C: s2,
      L: f2,
      m: d2,
      X: p2,
      S: m2,
      M: h2
    };
    function a2() {
      var t = In.f(),
        e = bc();
      return t || e;
    }
    function u2(t) {
      var e = Lr(t);
      e !== null && e.tag === 5 && e.type === "form" ? fb(e) : In.r(t);
    }
    var kr = typeof document > "u" ? null : document;
    function C1(t, e, n) {
      var i = kr;
      if (i && typeof e == "string" && e) {
        var l = Fe(e);
        l = 'link[rel="' + t + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), My.has(l) || (My.add(l), t = {
          rel: t,
          crossOrigin: n,
          href: e
        }, i.querySelector(l) === null && (e = i.createElement("link"), le(e, "link", t), Jt(e), i.head.appendChild(e)));
      }
    }
    function c2(t) {
      In.D(t), C1("dns-prefetch", t, null);
    }
    function s2(t, e) {
      In.C(t, e), C1("preconnect", t, e);
    }
    function f2(t, e, n) {
      In.L(t, e, n);
      var i = kr;
      if (i && t && e) {
        var l = 'link[rel="preload"][as="' + Fe(e) + '"]';
        e === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + Fe(n.imageSrcSet) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + Fe(n.imageSizes) + '"]')) : l += '[href="' + Fe(t) + '"]';
        var r = l;
        switch (e) {
          case "style":
            r = Dr(t);
            break;
          case "script":
            r = Br(t);
        }
        if (!(We.has(r) || (t = Ot({
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        }, n), We.set(r, t), i.querySelector(l) !== null || e === "style" && i.querySelector(ca(r)) || e === "script" && i.querySelector(sa(r))))) {
          var o = i.createElement("link");
          le(o, "link", t), e === "style" && (o[_u] = !0, o.onload = o.onerror = function () {
            i0(o);
          }), Jt(o), i.head.appendChild(o);
        }
      }
    }
    function d2(t, e) {
      In.m(t, e);
      var n = kr;
      if (n && t) {
        var i = e && typeof e.as == "string" ? e.as : "script",
          l = 'link[rel="modulepreload"][as="' + Fe(i) + '"][href="' + Fe(t) + '"]',
          r = l;
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            r = Br(t);
        }
        if (!We.has(r) && (t = Ot({
          rel: "modulepreload",
          href: t
        }, e), We.set(r, t), n.querySelector(l) === null)) {
          switch (i) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (n.querySelector(sa(r))) return;
          }
          i = n.createElement("link"), le(i, "link", t), Jt(i), n.head.appendChild(i);
        }
      }
    }
    function m2(t, e, n) {
      In.S(t, e, n);
      var i = kr;
      if (i && t) {
        var l = sr(i).hoistableStyles,
          r = Dr(t);
        e = e || "default";
        var o = l.get(r);
        if (!o) {
          var a = {
            loading: 0,
            preload: null
          };
          if (o = i.querySelector(ca(r))) a.loading = 5;else {
            t = Ot({
              rel: "stylesheet",
              href: t,
              "data-precedence": e
            }, n), (n = We.get(r)) && ip(t, n);
            var u = o = i.createElement("link");
            Jt(u), le(u, "link", t), u._p = new Promise(function (c, f) {
              u.onload = c, u.onerror = f;
            }), u.addEventListener("load", function () {
              a.loading |= 1;
            }), u.addEventListener("error", function () {
              a.loading |= 2;
            }), a.loading |= 4, Ou(o, e, i);
          }
          o = {
            type: "stylesheet",
            instance: o,
            count: 1,
            state: a
          }, l.set(r, o);
        }
      }
    }
    function p2(t, e) {
      In.X(t, e);
      var n = kr;
      if (n && t) {
        var i = sr(n).hoistableScripts,
          l = Br(t),
          r = i.get(l);
        r || (r = n.querySelector(sa(l)), r || (t = Ot({
          src: t,
          async: !0
        }, e), (e = We.get(l)) && lp(t, e), r = n.createElement("script"), Jt(r), le(r, "link", t), n.head.appendChild(r)), r = {
          type: "script",
          instance: r,
          count: 1,
          state: null
        }, i.set(l, r));
      }
    }
    function h2(t, e) {
      In.M(t, e);
      var n = kr;
      if (n && t) {
        var i = sr(n).hoistableScripts,
          l = Br(t),
          r = i.get(l);
        r || (r = n.querySelector(sa(l)), r || (t = Ot({
          src: t,
          async: !0,
          type: "module"
        }, e), (e = We.get(l)) && lp(t, e), r = n.createElement("script"), Jt(r), le(r, "link", t), n.head.appendChild(r)), r = {
          type: "script",
          instance: r,
          count: 1,
          state: null
        }, i.set(l, r));
      }
    }
    function Cy(t, e, n, i) {
      var l = (l = bi.current) ? Jo(l) : null;
      if (!l) throw Error(U(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Dr(n.href), e = sr(l).hoistableStyles, i = e.get(n), i || (i = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, e.set(n, i)), i) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        case "link":
          if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
            t = Dr(n.href);
            var r = sr(l).hoistableStyles,
              o = r.get(t);
            if (o || (l = l.ownerDocument || l, o = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null
              }
            }, r.set(t, o), (r = l.querySelector(ca(t))) ? r._p || (o.instance = r, o.state.loading = 5) : (r = We.get(t), r || (r = {
              rel: "preload",
              as: "style",
              href: n.href,
              crossOrigin: n.crossOrigin,
              integrity: n.integrity,
              media: n.media,
              hrefLang: n.hrefLang,
              referrerPolicy: n.referrerPolicy
            }, We.set(t, r)), g2(l, t, r, o.state))), e && i === null) throw Error(U(528, ""));
            return o;
          }
          if (e && i !== null) throw Error(U(529, ""));
          return null;
        case "script":
          return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = Br(n), e = sr(l).hoistableScripts, i = e.get(n), i || (i = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, e.set(n, i)), i) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(U(444, t));
      }
    }
    function Dr(t) {
      return 'href="' + Fe(t) + '"';
    }
    function ca(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function D1(t) {
      return Ot({}, t, {
        "data-precedence": t.precedence,
        precedence: null
      });
    }
    function g2(t, e, n, i) {
      if (e = t.querySelector('link[rel="preload"][as="style"][' + e + "]")) {
        if (e[_u] !== !0) {
          i.loading = 1;
          return;
        }
      } else e = t.createElement("link"), e[_u] = !0, e.onload = e.onerror = i0.bind(null, e), le(e, "link", n), Jt(e), t.head.appendChild(e);
      i.preload = e, e.addEventListener("load", function () {
        return i.loading |= 1;
      }), e.addEventListener("error", function () {
        return i.loading |= 2;
      });
    }
    function Br(t) {
      return '[src="' + Fe(t) + '"]';
    }
    function sa(t) {
      return "script[async]" + t;
    }
    function Dy(t, e, n) {
      if (e.count++, e.instance === null) switch (e.type) {
        case "style":
          var i = t.querySelector('style[data-href~="' + Fe(n.href) + '"]');
          if (i) return e.instance = i, Jt(i), i;
          var l = Ot({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (t.ownerDocument || t).createElement("style"), Jt(i), le(i, "style", l), Ou(i, n.precedence, t), e.instance = i;
        case "stylesheet":
          l = Dr(n.href);
          var r = t.querySelector(ca(l));
          if (r) return e.state.loading |= 4, e.instance = r, Jt(r), r;
          i = D1(n), (l = We.get(l)) && ip(i, l), r = (t.ownerDocument || t).createElement("link"), Jt(r);
          var o = r;
          return o._p = new Promise(function (a, u) {
            o.onload = a, o.onerror = u;
          }), le(r, "link", i), e.state.loading |= 4, Ou(r, n.precedence, t), e.instance = r;
        case "script":
          return r = Br(n.src), (l = t.querySelector(sa(r))) ? (e.instance = l, Jt(l), l) : (i = n, (l = We.get(r)) && (i = Ot({}, n), lp(i, l)), t = t.ownerDocument || t, l = t.createElement("script"), Jt(l), le(l, "link", i), t.head.appendChild(l), e.instance = l);
        case "void":
          return null;
        default:
          throw Error(U(443, e.type));
      } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (i = e.instance, e.state.loading |= 4, Ou(i, n.precedence, t));
      return e.instance;
    }
    function Ou(t, e, n) {
      for (var i = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), l = i.length ? i[i.length - 1] : null, r = l, o = 0; o < i.length; o++) {
        var a = i[o];
        if (a.dataset.precedence === e) r = a;else if (r !== l) break;
      }
      r ? r.parentNode.insertBefore(t, r.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
    }
    function ip(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
    }
    function lp(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
    }
    var Au = null;
    function zy(t, e, n) {
      if (Au === null) {
        var i = new Map(),
          l = Au = new Map();
        l.set(n, i);
      } else l = Au, i = l.get(n), i || (i = new Map(), l.set(n, i));
      if (i.has(t)) return i;
      for (i.set(t, null), n = n.getElementsByTagName(t), l = 0; l < n.length; l++) {
        var r = n[l];
        if (!(r[ia] || r[te] || t === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
          var o = r.getAttribute(e) || "";
          o = t + o;
          var a = i.get(o);
          a ? a.push(r) : i.set(o, [r]);
        }
      }
      return i;
    }
    function om(t, e, n) {
      t = t.ownerDocument || t, t.head.insertBefore(n, e === "title" ? t.querySelector("head > title") : null);
    }
    function v2(t, e, n) {
      if (n === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
          return !0;
        case "link":
          if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
          return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
        case "script":
          if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0;
      }
      return !1;
    }
    function Ny(t, e) {
      return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
    }
    function z1(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function N1(t) {
      return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
    }
    function Ry(t, e) {
      typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += N1(e), t.suspenseyImages.push(e)), t = S2.bind(t), e.decode().then(t, t));
    }
    function y2(t, e, n, i) {
      if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
        if (n.instance === null) {
          var l = Dr(i.href),
            r = e.querySelector(ca(l));
          if (r) {
            e = r._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Po.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = r, Jt(r);
            return;
          }
          r = e.ownerDocument || e, i = D1(i), (l = We.get(l)) && ip(i, l), r = r.createElement("link"), Jt(r);
          var o = r;
          o._p = new Promise(function (a, u) {
            o.onload = a, o.onerror = u;
          }), le(r, "link", i), n.instance = r;
        }
        t.stylesheets === null && (t.stylesheets = new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = Po.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
      }
    }
    var xu = 0;
    function b2(t, e) {
      return t.stylesheets && t.count === 0 && Mu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function (n) {
        var i = setTimeout(function () {
          if (t.stylesheets && Mu(t, t.stylesheets), t.unsuspend) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        }, 6e4 + e);
        0 < t.imgBytes && xu === 0 && (xu = 62500 * qC());
        var l = setTimeout(function () {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Mu(t, t.stylesheets), t.unsuspend)) {
            var r = t.unsuspend;
            t.unsuspend = null, r();
          }
        }, (t.imgBytes > xu ? 50 : 800) + e);
        return t.unsuspend = n, function () {
          t.unsuspend = null, clearTimeout(i), clearTimeout(l);
        };
      } : null;
    }
    function R1(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) Mu(t, t.stylesheets);else if (t.unsuspend) {
          var e = t.unsuspend;
          t.unsuspend = null, e();
        }
      }
    }
    function Po() {
      this.count--, R1(this);
    }
    function S2() {
      this.imgCount--, R1(this);
    }
    var nc = null;
    function Mu(t, e) {
      t.stylesheets = null, t.unsuspend !== null && (t.count++, nc = new Map(), e.forEach(w2, t), nc = null, Po.call(t));
    }
    function w2(t, e) {
      if (!(e.state.loading & 4)) {
        var n = nc.get(t);
        if (n) var i = n.get(null);else {
          n = new Map(), nc.set(t, n);
          for (var l = t.querySelectorAll("link[data-precedence],style[data-precedence]"), r = 0; r < l.length; r++) {
            var o = l[r];
            (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), i = o);
          }
          i && n.set(null, i);
        }
        l = e.instance, o = l.getAttribute("data-precedence"), r = n.get(o) || i, r === i && n.set(null, l), n.set(o, l), this.count++, i = Po.bind(this), l.addEventListener("load", i), l.addEventListener("error", i), r ? r.parentNode.insertBefore(l, r.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(l, t.firstChild)), e.state.loading |= 4;
      }
    }
    var zr = {
      $$typeof: Sn,
      Provider: null,
      Consumer: null,
      _currentValue: il,
      _currentValue2: il,
      _threadCount: 0
    };
    function E2(t, e, n, i, l, r, o, a, u) {
      this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Af(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Af(0), this.hiddenUpdates = Af(null), this.identifierPrefix = i, this.onUncaughtError = l, this.onCaughtError = r, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = u, this.transitionTypes = null, this.incompleteTransitions = new Map();
    }
    function _1(t, e, n, i, l, r, o, a, u, c, f, p) {
      return t = new E2(t, e, n, o, u, c, f, p, a), e = 1, r === !0 && (e |= 24), r = Ee(3, null, null, e), t.current = r, r.stateNode = t, e = Om(), e.refCount++, t.pooledCache = e, e.refCount++, r.memoizedState = {
        element: i,
        isDehydrated: n,
        cache: e
      }, Mm(r), t;
    }
    function L1(t) {
      return t ? (t = or, t) : or;
    }
    function H1(t, e, n, i, l, r) {
      l = L1(l), i.context === null ? i.context = l : i.pendingContext = l, i = wi(e), i.payload = {
        element: n
      }, r = r === void 0 ? null : r, r !== null && (i.callback = r), n = Ei(t, i, e), n !== null && (Te(n, t, e), Co(n, t, e));
    }
    function _y(t, e) {
      if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
        var n = t.retryLane;
        t.retryLane = n !== 0 && n < e ? n : e;
      }
    }
    function rp(t, e) {
      _y(t, e), (t = t.alternate) && _y(t, e);
    }
    function U1(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = bl(t, 67108864);
        e !== null && Te(e, t, 67108864), rp(t, 67108864);
      }
    }
    function Ly(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = qe();
        e = dm(e);
        var n = bl(t, e);
        n !== null && Te(n, t, e), rp(t, e);
      }
    }
    var Nr = !0;
    function T2(t, e, n, i) {
      var l = $.T;
      $.T = null;
      var r = ht.p;
      try {
        ht.p = 2, op(t, e, n, i);
      } finally {
        ht.p = r, $.T = l;
      }
    }
    function O2(t, e, n, i) {
      var l = $.T;
      $.T = null;
      var r = ht.p;
      try {
        ht.p = 8, op(t, e, n, i);
      } finally {
        ht.p = r, $.T = l;
      }
    }
    function op(t, e, n, i) {
      if (Nr) {
        var l = am(i);
        if (l === null) Ff(t, e, i, ic, n), Hy(t, i);else if (x2(l, t, e, n, i)) i.stopPropagation();else if (Hy(t, i), e & 4 && -1 < A2.indexOf(t)) {
          for (; l !== null;) {
            var r = Lr(l);
            if (r !== null) switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var o = Wi(r.pendingLanes);
                  if (o !== 0) {
                    var a = r;
                    for (a.pendingLanes |= 2, a.entangledLanes |= 2; o;) {
                      var u = 1 << 31 - Ue(o);
                      a.entanglements[1] |= u, o &= ~u;
                    }
                    Cn(r), (pt & 6) === 0 && (Iu = Le() + 500, ua(0, !1));
                  }
                }
                break;
              case 31:
              case 13:
                a = bl(r, 2), a !== null && Te(a, r, 2), bc(), rp(r, 2);
            }
            if (r = am(i), r === null && Ff(t, e, i, ic, n), r === l) break;
            l = r;
          }
          l !== null && i.stopPropagation();
        } else Ff(t, e, i, null, n);
      }
    }
    function am(t) {
      return t = hm(t), ap(t);
    }
    var ic = null;
    function ap(t) {
      if (ic = null, t = el(t), t !== null) {
        var e = $o(t);
        if (e === null) t = null;else {
          var n = e.tag;
          if (n === 13) {
            if (t = Yy(e), t !== null) return t;
            t = null;
          } else if (n === 31) {
            if (t = jy(e), t !== null) return t;
            t = null;
          } else if (n === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return ic = t, null;
    }
    function q1(t) {
      switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Bx()) {
            case Fy:
              return 2;
            case Jy:
              return 8;
            case Ru:
            case Vx:
              return 32;
            case Py:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var um = !1,
      xi = null,
      Mi = null,
      Ci = null,
      Io = new Map(),
      Wo = new Map(),
      di = [],
      A2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Hy(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          xi = null;
          break;
        case "dragenter":
        case "dragleave":
          Mi = null;
          break;
        case "mouseover":
        case "mouseout":
          Ci = null;
          break;
        case "pointerover":
        case "pointerout":
          Io.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Wo.delete(e.pointerId);
      }
    }
    function vo(t, e, n, i, l, r) {
      return t === null || t.nativeEvent !== r ? (t = {
        blockedOn: e,
        domEventName: n,
        eventSystemFlags: i,
        nativeEvent: r,
        targetContainers: [l]
      }, e !== null && (e = Lr(e), e !== null && U1(e)), t) : (t.eventSystemFlags |= i, e = t.targetContainers, l !== null && e.indexOf(l) === -1 && e.push(l), t);
    }
    function x2(t, e, n, i, l) {
      switch (e) {
        case "focusin":
          return xi = vo(xi, t, e, n, i, l), !0;
        case "dragenter":
          return Mi = vo(Mi, t, e, n, i, l), !0;
        case "mouseover":
          return Ci = vo(Ci, t, e, n, i, l), !0;
        case "pointerover":
          var r = l.pointerId;
          return Io.set(r, vo(Io.get(r) || null, t, e, n, i, l)), !0;
        case "gotpointercapture":
          return r = l.pointerId, Wo.set(r, vo(Wo.get(r) || null, t, e, n, i, l)), !0;
      }
      return !1;
    }
    function k1(t) {
      var e = el(t.target);
      if (e !== null) {
        var n = $o(e);
        if (n !== null) {
          if (e = n.tag, e === 13) {
            if (e = Yy(n), e !== null) {
              t.blockedOn = e, av(t.priority, function () {
                Ly(n);
              });
              return;
            }
          } else if (e === 31) {
            if (e = jy(n), e !== null) {
              t.blockedOn = e, av(t.priority, function () {
                Ly(n);
              });
              return;
            }
          } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Cu(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length;) {
        var n = am(t.nativeEvent);
        if (n === null) {
          n = t.nativeEvent;
          var i = new n.constructor(n.type, n);
          fd = i, n.target.dispatchEvent(i), fd = null;
        } else return e = Lr(n), e !== null && U1(e), t.blockedOn = n, !1;
        e.shift();
      }
      return !0;
    }
    function Uy(t, e, n) {
      Cu(t) && n.delete(e);
    }
    function M2() {
      um = !1, xi !== null && Cu(xi) && (xi = null), Mi !== null && Cu(Mi) && (Mi = null), Ci !== null && Cu(Ci) && (Ci = null), Io.forEach(Uy), Wo.forEach(Uy);
    }
    function uu(t, e) {
      t.blockedOn === e && (t.blockedOn = null, um || (um = !0, Gt.unstable_scheduleCallback(Gt.unstable_NormalPriority, M2)));
    }
    var cu = null;
    function qy(t) {
      cu !== t && (cu = t, Gt.unstable_scheduleCallback(Gt.unstable_NormalPriority, function () {
        cu === t && (cu = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e],
            i = t[e + 1],
            l = t[e + 2];
          if (typeof i != "function") {
            if (ap(i || n) === null) continue;
            break;
          }
          var r = Lr(n);
          r !== null && (t.splice(e, 3), e -= 3, Md(r, {
            pending: !0,
            data: l,
            method: n.method,
            action: i
          }, i, l));
        }
      }));
    }
    function Rr(t) {
      function e(u) {
        return uu(u, t);
      }
      xi !== null && uu(xi, t), Mi !== null && uu(Mi, t), Ci !== null && uu(Ci, t), Io.forEach(e), Wo.forEach(e);
      for (var n = 0; n < di.length; n++) {
        var i = di[n];
        i.blockedOn === t && (i.blockedOn = null);
      }
      for (; 0 < di.length && (n = di[0], n.blockedOn === null);) k1(n), n.blockedOn === null && di.shift();
      if (n = (t.ownerDocument || t).$$reactFormReplay, n != null) for (i = 0; i < n.length; i += 3) {
        var l = n[i],
          r = n[i + 1],
          o = l[Ae] || null;
        if (typeof r == "function") o || qy(n);else if (o) {
          var a = null;
          if (r && r.hasAttribute("formAction")) {
            if (l = r, o = r[Ae] || null) a = o.formAction;else if (ap(l) !== null) continue;
          } else a = o.action;
          typeof a == "function" ? n[i + 1] = a : (n.splice(i, 3), i -= 3), qy(n);
        }
      }
    }
    function B1() {
      function t(r) {
        r.canIntercept && r.info === "react-transition" && r.intercept({
          handler: function () {
            return new Promise(function (o) {
              return l = o;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function e() {
        l !== null && (l(), l = null), i || setTimeout(n, 20);
      }
      function n() {
        if (!i && !navigation.transition) {
          var r = navigation.currentEntry;
          r && r.url != null && navigation.navigate(r.url, {
            state: r.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var i = !1,
          l = null;
        return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function () {
          i = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), l !== null && (l(), l = null);
        };
      }
    }
    function up(t) {
      this._internalRoot = t;
    }
    Ec.prototype.render = up.prototype.render = function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(U(409));
      var n = e.current,
        i = qe();
      H1(n, i, t, e, null, null);
    };
    Ec.prototype.unmount = up.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        H1(t.current, 2, null, t, null, null), bc(), e[_r] = null;
      }
    };
    function Ec(t) {
      this._internalRoot = t;
    }
    Ec.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = n0();
        t = {
          blockedOn: null,
          target: t,
          priority: e
        };
        for (var n = 0; n < di.length && e !== 0 && e < di[n].priority; n++);
        di.splice(n, 0, t), n === 0 && k1(t);
      }
    };
    var ky = By.version;
    if (ky !== "19.3.1") throw Error(U(527, ky, "19.3.1"));
    ht.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0) throw typeof t.render == "function" ? Error(U(188)) : (t = Object.keys(t).join(","), Error(U(268, t)));
      return t = Cx(e), t = t !== null ? Xy(t) : null, t = t === null ? null : t.stateNode, t;
    };
    var C2 = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: $,
      reconcilerVersion: "19.3.1"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (yo = __REACT_DEVTOOLS_GLOBAL_HOOK__, !yo.isDisabled && yo.supportsFiber)) try {
      ta = yo.inject(C2), He = yo;
    } catch {}
    var yo;
    Tc.createRoot = function (t, e) {
      if (!Vy(t)) throw Error(U(299));
      var n = !1,
        i = "",
        l = bb,
        r = Sb,
        o = wb;
      return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (i = e.identifierPrefix), e.onUncaughtError !== void 0 && (l = e.onUncaughtError), e.onCaughtError !== void 0 && (r = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = _1(t, 1, !1, null, null, n, i, null, l, r, o, B1), t[_r] = e.current, $m(t), new up(e);
    };
    Tc.hydrateRoot = function (t, e, n) {
      if (!Vy(t)) throw Error(U(299));
      var i = !1,
        l = "",
        r = bb,
        o = Sb,
        a = wb,
        u = null;
      return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (a = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), e = _1(t, 1, !0, e, n ?? null, i, l, u, r, o, a, B1), e.context = L1(null), n = e.current, i = qe(), i = dm(i), l = wi(i), l.callback = null, Ei(n, l, i), n = i, e.current.lanes = n, na(e, n), Cn(e), t[_r] = e.current, $m(t), new Ec(e);
    };
    Tc.version = "19.3.1";
