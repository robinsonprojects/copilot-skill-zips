var af = Math.round;
  function nn(r) {
    var e;
    if (!r || r === "transparent") r = "none";else if (typeof r == "string" && r.indexOf("rgba") > -1) {
      var t = rt(r);
      t && (r = "rgb(" + t[0] + "," + t[1] + "," + t[2] + ")", e = t[3]);
    }
    return {
      color: r,
      opacity: e ?? 1
    };
  }
  var N_ = 1e-4;
  function $r(r) {
    return r < N_ && r > -N_;
  }
  function nf(r) {
    return af(r * 1e3) / 1e3;
  }
  function of(r) {
    return af(r * 1e4) / 1e4;
  }
  function k_(r) {
    return "matrix(" + nf(r[0]) + "," + nf(r[1]) + "," + nf(r[2]) + "," + nf(r[3]) + "," + of(r[4]) + "," + of(r[5]) + ")";
  }
  var z_ = {
    left: "start",
    right: "end",
    center: "middle",
    middle: "middle"
  };
  function U_(r, e, t) {
    return t === "top" ? r += e / 2 : t === "bottom" && (r -= e / 2), r;
  }
  function B_(r) {
    return r && (r.shadowBlur || r.shadowOffsetX || r.shadowOffsetY);
  }
  function V_(r) {
    var e = r.style,
      t = r.getGlobalScale();
    return [e.shadowColor, (e.shadowBlur || 0).toFixed(2), (e.shadowOffsetX || 0).toFixed(2), (e.shadowOffsetY || 0).toFixed(2), t[0], t[1]].join(",");
  }
  function Mv(r) {
    return r && !!r.image;
  }
  function UI(r) {
    return r && !!r.svgElement;
  }
  function qs(r) {
    return Mv(r) || UI(r);
  }
  function sf(r) {
    return r.type === "linear";
  }
  function lf(r) {
    return r.type === "radial";
  }
  function uf(r) {
    return r && (r.type === "linear" || r.type === "radial");
  }
  function Ks(r) {
    return "url(#" + r + ")";
  }
  function ff(r) {
    var e = r.getGlobalScale(),
      t = Math.max(e[0], e[1]);
    return Math.max(Math.ceil(Math.log(t) / Math.log(10)), 1);
  }
  function cf(r) {
    var e = r.x || 0,
      t = r.y || 0,
      i = (r.rotation || 0) * Hn,
      n = G(r.scaleX, 1),
      a = G(r.scaleY, 1),
      o = r.skewX || 0,
      s = r.skewY || 0,
      l = [];
    return (e || t) && l.push("translate(" + e + "px," + t + "px)"), i && l.push("rotate(" + i + ")"), (n !== 1 || a !== 1) && l.push("scale(" + n + "," + a + ")"), (o || s) && l.push("skew(" + af(o * Hn) + "deg, " + af(s * Hn) + "deg)"), l.join(" ");
  }
  var F_ = function () {
    return typeof Buffer < "u" && typeof Buffer.from == "function" ? function (r) {
      return Buffer.from(r).toString("base64");
    } : typeof btoa == "function" && typeof unescape == "function" && typeof encodeURIComponent == "function" ? function (r) {
      return btoa(unescape(encodeURIComponent(r)));
    } : function (r) {
      return null;
    };
  }();
  var Ev = Array.prototype.slice;
  function wi(r, e, t) {
    return (e - r) * t + r;
  }
  function Dv(r, e, t, i) {
    for (var n = e.length, a = 0; a < n; a++) r[a] = wi(e[a], t[a], i);
    return r;
  }
  function BI(r, e, t, i) {
    for (var n = e.length, a = n && e[0].length, o = 0; o < n; o++) {
      r[o] || (r[o] = []);
      for (var s = 0; s < a; s++) r[o][s] = wi(e[o][s], t[o][s], i);
    }
    return r;
  }
  function pf(r, e, t, i) {
    for (var n = e.length, a = 0; a < n; a++) r[a] = e[a] + t[a] * i;
    return r;
  }
  function H_(r, e, t, i) {
    for (var n = e.length, a = n && e[0].length, o = 0; o < n; o++) {
      r[o] || (r[o] = []);
      for (var s = 0; s < a; s++) r[o][s] = e[o][s] + t[o][s] * i;
    }
    return r;
  }
  function VI(r, e) {
    for (var t = r.length, i = e.length, n = t > i ? e : r, a = Math.min(t, i), o = n[a - 1] || {
        color: [0, 0, 0, 0],
        offset: 0
      }, s = a; s < Math.max(t, i); s++) n.push({
      offset: o.offset,
      color: o.color.slice()
    });
  }
  function FI(r, e, t) {
    var i = r,
      n = e;
    if (!(!i.push || !n.push)) {
      var a = i.length,
        o = n.length;
      if (a !== o) {
        var s = a > o;
        if (s) i.length = o;else for (var l = a; l < o; l++) i.push(t === 1 ? n[l] : Ev.call(n[l]));
      }
      for (var u = i[0] && i[0].length, l = 0; l < i.length; l++) if (t === 1) isNaN(i[l]) && (i[l] = n[l]);else for (var f = 0; f < u; f++) isNaN(i[l][f]) && (i[l][f] = n[l][f]);
    }
  }
  function Js(r) {
    if (Ke(r)) {
      var e = r.length;
      if (Ke(r[0])) {
        for (var t = [], i = 0; i < e; i++) t.push(Ev.call(r[i]));
        return t;
      }
      return Ev.call(r);
    }
    return r;
  }
  function df(r) {
    return r[0] = Math.floor(r[0]) || 0, r[1] = Math.floor(r[1]) || 0, r[2] = Math.floor(r[2]) || 0, r[3] = r[3] == null ? 1 : r[3], "rgba(" + r.join(",") + ")";
  }
  function HI(r) {
    return Ke(r && r[0]) ? 2 : 1;
  }
  var hf = 0,
    mf = 1,
    Y_ = 2,
    Qs = 3,
    Iv = 4,
    Ov = 5,
    G_ = 6;
  function W_(r) {
    return r === Iv || r === Ov;
  }
  function vf(r) {
    return r === mf || r === Y_;
  }
  var js = [0, 0, 0, 0],
    GI = function () {
      function r(e) {
        this.keyframes = [], this.discrete = !1, this._invalid = !1, this._needsSort = !1, this._lastFr = 0, this._lastFrP = 0, this.propName = e;
      }
      return r.prototype.isFinished = function () {
        return this._finished;
      }, r.prototype.setFinished = function () {
        this._finished = !0, this._additiveTrack && this._additiveTrack.setFinished();
      }, r.prototype.needsAnimate = function () {
        return this.keyframes.length >= 1;
      }, r.prototype.getAdditiveTrack = function () {
        return this._additiveTrack;
      }, r.prototype.addKeyframe = function (e, t, i) {
        this._needsSort = !0;
        var n = this.keyframes,
          a = n.length,
          o = !1,
          s = G_,
          l = t;
        if (Ke(t)) {
          var u = HI(t);
          s = u, (u === 1 && !ce(t[0]) || u === 2 && !ce(t[0][0])) && (o = !0);
        } else if (ce(t) && !er(t)) s = hf;else if (U(t)) {
          if (!isNaN(+t)) s = hf;else {
            var f = rt(t);
            f && (l = f, s = Qs);
          }
        } else if (Bn(t)) {
          var c = R({}, l);
          c.colorStops = k(t.colorStops, function (h) {
            return {
              offset: h.offset,
              color: rt(h.color)
            };
          }), sf(t) ? s = Iv : lf(t) && (s = Ov), l = c;
        }
        a === 0 ? this.valType = s : (s !== this.valType || s === G_) && (o = !0), this.discrete = this.discrete || o;
        var p = {
          time: e,
          value: l,
          rawValue: t,
          percent: 0
        };
        return i && (p.easing = i, p.easingFunc = Y(i) ? i : qu[i] || mo(i)), n.push(p), p;
      }, r.prototype.prepare = function (e, t) {
        var i = this.keyframes;
        this._needsSort && i.sort(function (d, g) {
          return d.time - g.time;
        });
        for (var n = this.valType, a = i.length, o = i[a - 1], s = this.discrete, l = vf(n), u = W_(n), f = 0; f < a; f++) {
          var c = i[f],
            p = c.value,
            h = o.value;
          c.percent = c.time / e, s || (l && f !== a - 1 ? FI(p, h, n) : u && VI(p.colorStops, h.colorStops));
        }
        if (!s && n !== Ov && t && this.needsAnimate() && t.needsAnimate() && n === t.valType && !t._finished) {
          this._additiveTrack = t;
          for (var v = i[0].value, f = 0; f < a; f++) n === hf ? i[f].additiveValue = i[f].value - v : n === Qs ? i[f].additiveValue = pf([], i[f].value, v, -1) : vf(n) && (i[f].additiveValue = n === mf ? pf([], i[f].value, v, -1) : H_([], i[f].value, v, -1));
        }
      }, r.prototype.step = function (e, t) {
        if (!this._finished) {
          this._additiveTrack && this._additiveTrack._finished && (this._additiveTrack = null);
          var i = this._additiveTrack != null,
            n = i ? "additiveValue" : "value",
            a = this.valType,
            o = this.keyframes,
            s = o.length,
            l = this.propName,
            u = a === Qs,
            f,
            c = this._lastFr,
            p = Math.min,
            h,
            v;
          if (s === 1) h = v = o[0];else {
            if (t < 0) f = 0;else if (t < this._lastFrP) {
              var d = p(c + 1, s - 1);
              for (f = d; f >= 0 && !(o[f].percent <= t); f--);
              f = p(f, s - 2);
            } else {
              for (f = c; f < s && !(o[f].percent > t); f++);
              f = p(f - 1, s - 2);
            }
            v = o[f + 1], h = o[f];
          }
          if (h && v) {
            this._lastFr = f, this._lastFrP = t;
            var g = v.percent - h.percent,
              m = g === 0 ? 1 : p((t - h.percent) / g, 1);
            v.easingFunc && (m = v.easingFunc(m));
            var y = i ? this._additiveValue : u ? js : e[l];
            if ((vf(a) || u) && !y && (y = this._additiveValue = []), this.discrete) e[l] = m < 1 ? h.rawValue : v.rawValue;else if (vf(a)) a === mf ? Dv(y, h[n], v[n], m) : BI(y, h[n], v[n], m);else if (W_(a)) {
              var _ = h[n],
                x = v[n],
                S = a === Iv;
              e[l] = {
                type: S ? "linear" : "radial",
                x: wi(_.x, x.x, m),
                y: wi(_.y, x.y, m),
                colorStops: k(_.colorStops, function (w, C) {
                  var M = x.colorStops[C];
                  return {
                    offset: wi(w.offset, M.offset, m),
                    color: df(Dv([], w.color, M.color, m))
                  };
                }),
                global: x.global
              }, S ? (e[l].x2 = wi(_.x2, x.x2, m), e[l].y2 = wi(_.y2, x.y2, m)) : e[l].r = wi(_.r, x.r, m);
            } else if (u) Dv(y, h[n], v[n], m), i || (e[l] = df(y));else {
              var b = wi(h[n], v[n], m);
              i ? this._additiveValue = b : e[l] = b;
            }
            i && this._addToTarget(e);
          }
        }
      }, r.prototype._addToTarget = function (e) {
        var t = this.valType,
          i = this.propName,
          n = this._additiveValue;
        t === hf ? e[i] = e[i] + n : t === Qs ? (rt(e[i], js), pf(js, js, n, 1), e[i] = df(js)) : t === mf ? pf(e[i], e[i], n, 1) : t === Y_ && H_(e[i], e[i], n, 1);
      }, r;
    }(),
    WI = function () {
      function r(e, t, i, n) {
        if (this._tracks = {}, this._trackKeys = [], this._maxTime = 0, this._started = 0, this._clip = null, this._target = e, this._loop = t, t && n) {
          Ns("Can' use additive animation on looped animation.");
          return;
        }
        this._additiveAnimators = n, this._allowDiscrete = i;
      }
      return r.prototype.getMaxTime = function () {
        return this._maxTime;
      }, r.prototype.getDelay = function () {
        return this._delay;
      }, r.prototype.getLoop = function () {
        return this._loop;
      }, r.prototype.getTarget = function () {
        return this._target;
      }, r.prototype.changeTarget = function (e) {
        this._target = e;
      }, r.prototype.when = function (e, t, i) {
        return this.whenWithKeys(e, t, ne(t), i);
      }, r.prototype.whenWithKeys = function (e, t, i, n) {
        for (var a = this._tracks, o = 0; o < i.length; o++) {
          var s = i[o],
            l = a[s];
          if (!l) {
            l = a[s] = new GI(s);
            var u = void 0,
              f = this._getAdditiveTrack(s);
            if (f) {
              var c = f.keyframes,
                p = c[c.length - 1];
              u = p && p.value, f.valType === Qs && u && (u = df(u));
            } else u = this._target[s];
            if (u == null) continue;
            e > 0 && l.addKeyframe(0, Js(u), n), this._trackKeys.push(s);
          }
          l.addKeyframe(e, Js(t[s]), n);
        }
        return this._maxTime = Math.max(this._maxTime, e), this;
      }, r.prototype.pause = function () {
        this._clip.pause(), this._paused = !0;
      }, r.prototype.resume = function () {
        this._clip.resume(), this._paused = !1;
      }, r.prototype.isPaused = function () {
        return !!this._paused;
      }, r.prototype.duration = function (e) {
        return this._maxTime = e, this._force = !0, this;
      }, r.prototype._doneCallback = function () {
        this._setTracksFinished(), this._clip = null;
        var e = this._doneCbs;
        if (e) for (var t = e.length, i = 0; i < t; i++) e[i].call(this);
      }, r.prototype._abortedCallback = function () {
        this._setTracksFinished();
        var e = this.animation,
          t = this._abortedCbs;
        if (e && e.removeClip(this._clip), this._clip = null, t) for (var i = 0; i < t.length; i++) t[i].call(this);
      }, r.prototype._setTracksFinished = function () {
        for (var e = this._tracks, t = this._trackKeys, i = 0; i < t.length; i++) e[t[i]].setFinished();
      }, r.prototype._getAdditiveTrack = function (e) {
        var t,
          i = this._additiveAnimators;
        if (i) for (var n = 0; n < i.length; n++) {
          var a = i[n].getTrack(e);
          a && (t = a);
        }
        return t;
      }, r.prototype.start = function (e) {
        if (!(this._started > 0)) {
          this._started = 1;
          for (var t = this, i = [], n = this._maxTime || 0, a = 0; a < this._trackKeys.length; a++) {
            var o = this._trackKeys[a],
              s = this._tracks[o],
              l = this._getAdditiveTrack(o),
              u = s.keyframes,
              f = u.length;
            if (s.prepare(n, l), s.needsAnimate()) if (!this._allowDiscrete && s.discrete) {
              var c = u[f - 1];
              c && (t._target[s.propName] = c.rawValue), s.setFinished();
            } else i.push(s);
          }
          if (i.length || this._force) {
            var p = new I_({
              life: n,
              loop: this._loop,
              delay: this._delay || 0,
              onframe: function (h) {
                t._started = 2;
                var v = t._additiveAnimators;
                if (v) {
                  for (var d = !1, g = 0; g < v.length; g++) if (v[g]._clip) {
                    d = !0;
                    break;
                  }
                  d || (t._additiveAnimators = null);
                }
                for (var g = 0; g < i.length; g++) i[g].step(t._target, h);
                var m = t._onframeCbs;
                if (m) for (var g = 0; g < m.length; g++) m[g](t._target, h);
              },
              ondestroy: function () {
                t._doneCallback();
              }
            });
            this._clip = p, this.animation && this.animation.addClip(p), e && p.setEasing(e);
          } else this._doneCallback();
          return this;
        }
      }, r.prototype.stop = function (e) {
        if (this._clip) {
          var t = this._clip;
          e && t.onframe(1), this._abortedCallback();
        }
      }, r.prototype.delay = function (e) {
        return this._delay = e, this;
      }, r.prototype.during = function (e) {
        return e && (this._onframeCbs || (this._onframeCbs = []), this._onframeCbs.push(e)), this;
      }, r.prototype.done = function (e) {
        return e && (this._doneCbs || (this._doneCbs = []), this._doneCbs.push(e)), this;
      }, r.prototype.aborted = function (e) {
        return e && (this._abortedCbs || (this._abortedCbs = []), this._abortedCbs.push(e)), this;
      }, r.prototype.getClip = function () {
        return this._clip;
      }, r.prototype.getTrack = function (e) {
        return this._tracks[e];
      }, r.prototype.getTracks = function () {
        var e = this;
        return k(this._trackKeys, function (t) {
          return e._tracks[t];
        });
      }, r.prototype.stopTracks = function (e, t) {
        if (!e.length || !this._clip) return !0;
        for (var i = this._tracks, n = this._trackKeys, a = 0; a < e.length; a++) {
          var o = i[e[a]];
          o && !o.isFinished() && (t ? o.step(this._target, 1) : this._started === 1 && o.step(this._target, 0), o.setFinished());
        }
        for (var s = !0, a = 0; a < n.length; a++) if (!i[n[a]].isFinished()) {
          s = !1;
          break;
        }
        return s && this._abortedCallback(), s;
      }, r.prototype.saveTo = function (e, t, i) {
        if (e) {
          t = t || this._trackKeys;
          for (var n = 0; n < t.length; n++) {
            var a = t[n],
              o = this._tracks[a];
            if (!(!o || o.isFinished())) {
              var s = o.keyframes,
                l = s[i ? 0 : s.length - 1];
              l && (e[a] = Js(l.rawValue));
            }
          }
        }
      }, r.prototype.__changeFinalValue = function (e, t) {
        t = t || ne(e);
        for (var i = 0; i < t.length; i++) {
          var n = t[i],
            a = this._tracks[n];
          if (a) {
            var o = a.keyframes;
            if (o.length > 1) {
              var s = o.pop();
              a.addKeyframe(s.time, e[n]), a.prepare(this._maxTime, a.getAdditiveTrack());
            }
          }
        }
      }, r;
    }(),
    $s = WI;
  function ea() {
    return new Date().getTime();
  }
  var YI = function (r) {
      L(e, r);
      function e(t) {
        var i = r.call(this) || this;
        return i._running = !1, i._time = 0, i._pausedTime = 0, i._pauseStart = 0, i._paused = !1, t = t || {}, i.stage = t.stage || {}, i;
      }
      return e.prototype.addClip = function (t) {
        t.animation && this.removeClip(t), this._head ? (this._tail.next = t, t.prev = this._tail, t.next = null, this._tail = t) : this._head = this._tail = t, t.animation = this;
      }, e.prototype.addAnimator = function (t) {
        t.animation = this;
        var i = t.getClip();
        i && this.addClip(i);
      }, e.prototype.removeClip = function (t) {
        if (t.animation) {
          var i = t.prev,
            n = t.next;
          i ? i.next = n : this._head = n, n ? n.prev = i : this._tail = i, t.next = t.prev = t.animation = null;
        }
      }, e.prototype.removeAnimator = function (t) {
        var i = t.getClip();
        i && this.removeClip(i), t.animation = null;
      }, e.prototype.update = function (t) {
        for (var i = ea() - this._pausedTime, n = i - this._time, a = this._head; a;) {
          var o = a.next,
            s = a.step(i, n);
          s && (a.ondestroy(), this.removeClip(a)), a = o;
        }
        this._time = i, t || (this.trigger("frame", n), this.stage.update && this.stage.update());
      }, e.prototype._startLoop = function () {
        var t = this;
        this._running = !0;
        function i() {
          t._running && (yv(i), !t._paused && t.update());
        }
        yv(i);
      }, e.prototype.start = function () {
        this._running || (this._time = ea(), this._pausedTime = 0, this._startLoop());
      }, e.prototype.stop = function () {
        this._running = !1;
      }, e.prototype.pause = function () {
        this._paused || (this._pauseStart = ea(), this._paused = !0);
      }, e.prototype.resume = function () {
        this._paused && (this._pausedTime += ea() - this._pauseStart, this._paused = !1);
      }, e.prototype.clear = function () {
        for (var t = this._head; t;) {
          var i = t.next;
          t.prev = t.next = t.animation = null, t = i;
        }
        this._head = this._tail = null;
      }, e.prototype.isFinished = function () {
        return this._head == null;
      }, e.prototype.animate = function (t, i) {
        i = i || {}, this.start();
        var n = new $s(t, i.loop);
        return this.addAnimator(n), n;
      }, e;
    }(_t),
    X_ = YI;
  var XI = 300,
    Lv = se.domSupported,
    Pv = function () {
      var r = ["click", "dblclick", "mousewheel", "wheel", "mouseout", "mouseup", "mousedown", "mousemove", "contextmenu"],
        e = ["touchstart", "touchend", "touchmove"],
        t = {
          pointerdown: 1,
          pointerup: 1,
          pointermove: 1,
          pointerout: 1
        },
        i = k(r, function (n) {
          var a = n.replace("mouse", "pointer");
          return t.hasOwnProperty(a) ? a : n;
        });
      return {
        mouse: r,
        touch: e,
        pointer: i
      };
    }(),
    Z_ = {
      mouse: ["mousemove", "mouseup"],
      pointer: ["pointermove", "pointerup"]
    },
    q_ = !1;
  function kv(r) {
    var e = r.pointerType;
    return e === "pen" || e === "touch";
  }
  function ZI(r) {
    r.touching = !0, r.touchTimer != null && (clearTimeout(r.touchTimer), r.touchTimer = null), r.touchTimer = setTimeout(function () {
      r.touching = !1, r.touchTimer = null;
    }, 700);
  }
  function Rv(r) {
    r && (r.zrByTouch = !0);
  }
  function qI(r, e) {
    return Bt(r.dom, new KI(r, e), !0);
  }
  function j_(r, e) {
    for (var t = e, i = !1; t && t.nodeType !== 9 && !(i = t.domBelongToZr || t !== e && t === r.painterRoot);) t = t.parentNode;
    return i;
  }
  var KI = function () {
      function r(e, t) {
        this.stopPropagation = De, this.stopImmediatePropagation = De, this.preventDefault = De, this.type = t.type, this.target = this.currentTarget = e.dom, this.pointerType = t.pointerType, this.clientX = t.clientX, this.clientY = t.clientY;
      }
      return r;
    }(),
    zr = {
      mousedown: function (r) {
        r = Bt(this.dom, r), this.__mayPointerCapture = [r.zrX, r.zrY], this.trigger("mousedown", r);
      },
      mousemove: function (r) {
        r = Bt(this.dom, r);
        var e = this.__mayPointerCapture;
        e && (r.zrX !== e[0] || r.zrY !== e[1]) && this.__togglePointerCapture(!0), this.trigger("mousemove", r);
      },
      mouseup: function (r) {
        r = Bt(this.dom, r), this.__togglePointerCapture(!1), this.trigger("mouseup", r);
      },
      mouseout: function (r) {
        r = Bt(this.dom, r);
        var e = r.toElement || r.relatedTarget;
        j_(this, e) || (this.__pointerCapturing && (r.zrEventControl = "no_globalout"), this.trigger("mouseout", r));
      },
      wheel: function (r) {
        q_ = !0, r = Bt(this.dom, r), this.trigger("mousewheel", r);
      },
      mousewheel: function (r) {
        q_ || (r = Bt(this.dom, r), this.trigger("mousewheel", r));
      },
      touchstart: function (r) {
        r = Bt(this.dom, r), Rv(r), this.__lastTouchMoment = new Date(), this.handler.processGesture(r, "start"), zr.mousemove.call(this, r), zr.mousedown.call(this, r);
      },
      touchmove: function (r) {
        r = Bt(this.dom, r), Rv(r), this.handler.processGesture(r, "change"), zr.mousemove.call(this, r);
      },
      touchend: function (r) {
        r = Bt(this.dom, r), Rv(r), this.handler.processGesture(r, "end"), zr.mouseup.call(this, r), +new Date() - +this.__lastTouchMoment < XI && zr.click.call(this, r);
      },
      pointerdown: function (r) {
        zr.mousedown.call(this, r);
      },
      pointermove: function (r) {
        kv(r) || zr.mousemove.call(this, r);
      },
      pointerup: function (r) {
        zr.mouseup.call(this, r);
      },
      pointerout: function (r) {
        kv(r) || zr.mouseout.call(this, r);
      }
    };
  T(["click", "dblclick", "contextmenu"], function (r) {
    zr[r] = function (e) {
      e = Bt(this.dom, e), this.trigger(r, e);
    };
  });
  var zv = {
    pointermove: function (r) {
      kv(r) || zv.mousemove.call(this, r);
    },
    pointerup: function (r) {
      zv.mouseup.call(this, r);
    },
    mousemove: function (r) {
      this.trigger("mousemove", r);
    },
    mouseup: function (r) {
      var e = this.__pointerCapturing;
      this.__togglePointerCapture(!1), this.trigger("mouseup", r), e && (r.zrEventControl = "only_globalout", this.trigger("mouseout", r));
    }
  };
  function jI(r, e) {
    var t = e.domHandlers;
    se.pointerEventsSupported ? T(Pv.pointer, function (i) {
      gf(e, i, function (n) {
        t[i].call(r, n);
      });
    }) : (se.touchEventsSupported && T(Pv.touch, function (i) {
      gf(e, i, function (n) {
        t[i].call(r, n), ZI(e);
      });
    }), T(Pv.mouse, function (i) {
      gf(e, i, function (n) {
        n = Xu(n), e.touching || t[i].call(r, n);
      });
    }));
  }
  function QI(r, e) {
    se.pointerEventsSupported ? T(Z_.pointer, t) : se.touchEventsSupported || T(Z_.mouse, t);
    function t(i) {
      function n(a) {
        a = Xu(a), j_(r, a.target) || (a = qI(r, a), e.domHandlers[i].call(r, a));
      }
      gf(e, i, n, {
        capture: !0
      });
    }
  }
  function gf(r, e, t, i) {
    r.mounted[e] = t, r.listenerOpts[e] = i, i_(r.domTarget, e, t, i);
  }
  function Nv(r) {
    var e = r.mounted;
    for (var t in e) e.hasOwnProperty(t) && n_(r.domTarget, t, e[t], r.listenerOpts[t]);
    r.mounted = {};
  }
  var K_ = function () {
      function r(e, t) {
        this.mounted = {}, this.listenerOpts = {}, this.touching = !1, this.domTarget = e, this.domHandlers = t;
      }
      return r;
    }(),
    JI = function (r) {
      L(e, r);
      function e(t, i) {
        var n = r.call(this) || this;
        return n.__pointerCapturing = !1, n.dom = t, n.painterRoot = i, n._localHandlerScope = new K_(t, zr), Lv && (n._globalHandlerScope = new K_(document, zv)), jI(n, n._localHandlerScope), n;
      }
      return e.prototype.dispose = function () {
        Nv(this._localHandlerScope), Lv && Nv(this._globalHandlerScope);
      }, e.prototype.setCursor = function (t) {
        this.dom.style && (this.dom.style.cursor = t || "default");
      }, e.prototype.__togglePointerCapture = function (t) {
        if (this.__mayPointerCapture = null, Lv && +this.__pointerCapturing ^ +t) {
          this.__pointerCapturing = t;
          var i = this._globalHandlerScope;
          t ? QI(this, i) : Nv(i);
        }
      }, e;
    }(_t),
    Q_ = JI;
  var J_ = 1;
  se.hasGlobalWindow && (J_ = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1));
  var Uv = J_,
    el = .4,
    tl = "#333",
    rl = "#ccc",
    $_ = "#eee";
  var ex = mr,
    tx = 5e-5;
  function ta(r) {
    return r > tx || r < -tx;
  }
  var ra = [],
    xo = [],
    Bv = xt(),
    Vv = Math.abs,
    rx = function () {
      function r() {}
      return r.prototype.getLocalTransform = function (e) {
        return $I(this, e);
      }, r.prototype.setPosition = function (e) {
        this.x = e[0], this.y = e[1];
      }, r.prototype.setScale = function (e) {
        this.scaleX = e[0], this.scaleY = e[1];
      }, r.prototype.setSkew = function (e) {
        this.skewX = e[0], this.skewY = e[1];
      }, r.prototype.setOrigin = function (e) {
        this.originX = e[0], this.originY = e[1];
      }, r.prototype.needLocalTransform = function () {
        return ta(this.rotation) || ta(this.x) || ta(this.y) || ta(this.scaleX - 1) || ta(this.scaleY - 1) || ta(this.skewX) || ta(this.skewY);
      }, r.prototype.updateTransform = function () {
        var e = this.parent && this.parent.transform,
          t = this.needLocalTransform(),
          i = this.transform;
        if (!(t || e)) {
          i && (ex(i), this.invTransform = null);
          return;
        }
        i = i || xt(), t ? this.getLocalTransform(i) : ex(i), e && (t ? Nr(i, e, i) : Gn(i, e)), this.transform = i, this._resolveGlobalScaleRatio(i), this.invTransform = this.invTransform || xt(), tr(this.invTransform, i);
      }, r.prototype._resolveGlobalScaleRatio = function (e) {
        var t = this.globalScaleRatio;
        if (t != null && t !== 1) {
          this.getGlobalScale(ra);
          var i = ra[0] < 0 ? -1 : 1,
            n = ra[1] < 0 ? -1 : 1,
            a = ((ra[0] - i) * t + i) / ra[0] || 0,
            o = ((ra[1] - n) * t + n) / ra[1] || 0;
          e[0] *= a, e[1] *= a, e[2] *= o, e[3] *= o;
        }
      }, r.prototype.getComputedTransform = function () {
        for (var e = this, t = []; e;) t.push(e), e = e.parent;
        for (; e = t.pop();) e.updateTransform();
        return this.transform;
      }, r.prototype.setLocalTransform = function (e) {
        if (e) {
          var t = e[0] * e[0] + e[1] * e[1],
            i = e[2] * e[2] + e[3] * e[3],
            n = Math.atan2(e[1], e[0]),
            a = Math.PI / 2 + n - Math.atan2(e[3], e[2]);
          i = Math.sqrt(i) * Math.cos(a), t = Math.sqrt(t), this.skewX = a, this.skewY = 0, this.rotation = -n, this.x = +e[4], this.y = +e[5], this.scaleX = t, this.scaleY = i, this.originX = 0, this.originY = 0;
        }
      }, r.prototype.decomposeTransform = function () {
        if (this.transform) {
          var e = this.parent,
            t = this.transform;
          e && e.transform && (e.invTransform = e.invTransform || xt(), Nr(xo, e.invTransform, t), t = xo);
          var i = this.originX,
            n = this.originY;
          (i || n) && (Bv[4] = i, Bv[5] = n, Nr(xo, t, Bv), xo[4] -= i, xo[5] -= n, t = xo), this.setLocalTransform(t);
        }
      }, r.prototype.getGlobalScale = function (e) {
        var t = this.transform;
        return e = e || [], t ? (e[0] = Math.sqrt(t[0] * t[0] + t[1] * t[1]), e[1] = Math.sqrt(t[2] * t[2] + t[3] * t[3]), t[0] < 0 && (e[0] = -e[0]), t[3] < 0 && (e[1] = -e[1]), e) : (e[0] = 1, e[1] = 1, e);
      }, r.prototype.transformCoordToLocal = function (e, t) {
        var i = [e, t],
          n = this.invTransform;
        return n && je(i, i, n), i;
      }, r.prototype.transformCoordToGlobal = function (e, t) {
        var i = [e, t],
          n = this.transform;
        return n && je(i, i, n), i;
      }, r.prototype.getLineScale = function () {
        var e = this.transform;
        return e && Vv(e[0] - 1) > 1e-10 && Vv(e[3] - 1) > 1e-10 ? Math.sqrt(Vv(e[0] * e[3] - e[2] * e[1])) : 1;
      }, r.prototype.copyTransform = function (e) {
        an(this, e);
      }, r.getLocalTransform = function (e, t) {
        t = t || [];
        var i = e.originX || 0,
          n = e.originY || 0,
          a = e.scaleX,
          o = e.scaleY,
          s = e.anchorX,
          l = e.anchorY,
          u = e.rotation || 0,
          f = e.x,
          c = e.y,
          p = e.skewX ? Math.tan(e.skewX) : 0,
          h = e.skewY ? Math.tan(-e.skewY) : 0;
        if (i || n || s || l) {
          var v = i + s,
            d = n + l;
          t[4] = -v * a - p * d * o, t[5] = -d * o - h * v * a;
        } else t[4] = t[5] = 0;
        return t[0] = a, t[3] = o, t[1] = h * a, t[2] = p * o, u && Wn(t, t, u), t[4] += i + f, t[5] += n + c, t;
      }, r.initDefaultProps = function () {
        var e = r.prototype;
        e.scaleX = e.scaleY = e.globalScaleRatio = 1, e.x = e.y = e.originX = e.originY = e.skewX = e.skewY = e.rotation = e.anchorX = e.anchorY = 0;
      }(), r;
    }(),
    $I = rx.getLocalTransform;
  var So = ["x", "y", "originX", "originY", "anchorX", "anchorY", "rotation", "scaleX", "scaleY", "skewX", "skewY"];
  function an(r, e) {
    return Zh(r, e, So);
  }
  var bo = rx;
  function Ur(r) {
    yf || (yf = new Qr(100)), r = r || Ut;
    var e = yf.get(r);
    return e || (e = {
      font: r,
      strWidthCache: new Qr(500),
      asciiWidthMap: null,
      asciiWidthMapTried: !1,
      stWideCharWidth: He.measureText("\u56FD", r).width,
      asciiCharWidth: He.measureText("a", r).width
    }, yf.put(r, e)), e;
  }
  var yf;
  function eO(r) {
    if (!(Fv >= ix)) {
      r = r || Ut;
      for (var e = [], t = +new Date(), i = 0; i <= 127; i++) e[i] = He.measureText(String.fromCharCode(i), r).width;
      var n = +new Date() - t;
      return n > 16 ? Fv = ix : n > 2 && Fv++, e;
    }
  }
  var Fv = 0,
    ix = 5;
  function Hv(r, e) {
    return r.asciiWidthMapTried || (r.asciiWidthMap = eO(r.font), r.asciiWidthMapTried = !0), 0 <= e && e <= 127 ? r.asciiWidthMap != null ? r.asciiWidthMap[e] : r.asciiCharWidth : r.stWideCharWidth;
  }
  function Br(r, e) {
    var t = r.strWidthCache,
      i = t.get(e);
    return i == null && (i = He.measureText(e, r.font).width, t.put(e, i)), i;
  }
  function nx(r, e, t, i) {
    var n = Br(Ur(e), r),
      a = ia(e),
      o = on(0, n, t),
      s = Ci(0, a, i),
      l = new oe(o, s, n, a);
    return l;
  }
  function _f(r, e, t, i) {
    var n = ((r || "") + "").split("\n"),
      a = n.length;
    if (a === 1) return nx(n[0], e, t, i);
    for (var o = new oe(0, 0, 0, 0), s = 0; s < n.length; s++) {
      var l = nx(n[s], e, t, i);
      s === 0 ? o.copy(l) : o.union(l);
    }
    return o;
  }
  function on(r, e, t, i) {
    return t === "right" ? i ? r += e : r -= e : t === "center" && (i ? r += e / 2 : r -= e / 2), r;
  }
  function Ci(r, e, t, i) {
    return t === "middle" ? i ? r += e / 2 : r -= e / 2 : t === "bottom" && (i ? r += e : r -= e), r;
  }
  function ia(r) {
    return Ur(r).stWideCharWidth;
  }
  function Ht(r, e) {
    return typeof r == "string" ? r.lastIndexOf("%") >= 0 ? parseFloat(r) / 100 * e : parseFloat(r) : r;
  }
  function na(r, e, t) {
    var i = e.position || "inside",
      n = e.distance != null ? e.distance : 5,
      a = t.height,
      o = t.width,
      s = a / 2,
      l = t.x,
      u = t.y,
      f = "left",
      c = "top";
    if (i instanceof Array) l += Ht(i[0], t.width), u += Ht(i[1], t.height), f = null, c = null;else switch (i) {
      case "left":
        l -= n, u += s, f = "right", c = "middle";
        break;
      case "right":
        l += n + o, u += s, c = "middle";
        break;
      case "top":
        l += o / 2, u -= n, f = "center", c = "bottom";
        break;
      case "bottom":
        l += o / 2, u += a + n, f = "center";
        break;
      case "inside":
        l += o / 2, u += s, f = "center", c = "middle";
        break;
      case "insideLeft":
        l += n, u += s, c = "middle";
        break;
      case "insideRight":
        l += o - n, u += s, f = "right", c = "middle";
        break;
      case "insideTop":
        l += o / 2, u += n, f = "center";
        break;
      case "insideBottom":
        l += o / 2, u += a - n, f = "center", c = "bottom";
        break;
      case "insideTopLeft":
        l += n, u += n;
        break;
      case "insideTopRight":
        l += o - n, u += n, f = "right";
        break;
      case "insideBottomLeft":
        l += n, u += a - n, c = "bottom";
        break;
      case "insideBottomRight":
        l += o - n, u += a - n, f = "right", c = "bottom";
        break;
    }
    return r = r || {}, r.x = l, r.y = u, r.align = f, r.verticalAlign = c, r;
  }
  var Gv = "__zr_normal__",
    Wv = So.concat(["ignore"]),
    tO = wt(So, function (r, e) {
      return r[e] = !0, r;
    }, {
      ignore: !1
    }),
    To = {},
    rO = new oe(0, 0, 0, 0),
    xf = [],
    Sf = 0,
    wo = 1,
    Zv = function () {
      function r(e) {
        this.id = Rs(), this.animators = [], this.currentStates = [], this.states = {}, this._init(e);
      }
      return r.prototype._init = function (e) {
        this.attr(e);
      }, r.prototype.drift = function (e, t, i) {
        switch (this.draggable) {
          case "horizontal":
            t = 0;
            break;
          case "vertical":
            e = 0;
            break;
        }
        var n = this.transform;
        n || (n = this.transform = [1, 0, 0, 1, 0, 0]), n[4] += e, n[5] += t, this.decomposeTransform(), this.markRedraw();
      }, r.prototype.beforeUpdate = function () {}, r.prototype.afterUpdate = function () {}, r.prototype.update = function () {
        this.updateTransform(), this.__dirty && this.updateInnerText();
      }, r.prototype.updateInnerText = function (e) {
        var t = this._textContent;
        if (t && (!t.ignore || e)) {
          this.textConfig || (this.textConfig = {});
          var i = this.textConfig,
            n = i.local,
            a = t.innerTransformable,
            o = void 0,
            s = void 0,
            l = !1;
          a.parent = n ? this : null;
          var u = !1;
          a.copyTransform(t);
          var f = i.position != null,
            c = i.autoOverflowArea,
            p = void 0;
          if ((c || f) && (p = rO, i.layoutRect ? p.copy(i.layoutRect) : p.copy(this.getBoundingRect()), n || p.applyTransform(this.transform)), f) {
            this.calculateTextPosition ? this.calculateTextPosition(To, i, p) : na(To, i, p), a.x = To.x, a.y = To.y, o = To.align, s = To.verticalAlign;
            var h = i.origin;
            if (h && i.rotation != null) {
              var v = void 0,
                d = void 0;
              h === "center" ? (v = p.width * .5, d = p.height * .5) : (v = Ht(h[0], p.width), d = Ht(h[1], p.height)), u = !0, a.originX = -a.x + v + (n ? 0 : p.x), a.originY = -a.y + d + (n ? 0 : p.y);
            }
          }
          i.rotation != null && (a.rotation = i.rotation);
          var g = i.offset;
          g && (a.x += g[0], a.y += g[1], u || (a.originX = -g[0], a.originY = -g[1]));
          var m = this._innerTextDefaultStyle || (this._innerTextDefaultStyle = {});
          if (c) {
            var y = m.overflowRect = m.overflowRect || new oe(0, 0, 0, 0);
            a.getLocalTransform(xf), tr(xf, xf), oe.copy(y, p), y.applyTransform(xf);
          } else m.overflowRect = null;
          var _ = i.inside == null ? typeof i.position == "string" && i.position.indexOf("inside") >= 0 : i.inside,
            x = void 0,
            S = void 0,
            b = void 0;
          _ && this.canBeInsideText() ? (x = i.insideFill, S = i.insideStroke, (x == null || x === "auto") && (x = this.getInsideTextFill()), (S == null || S === "auto") && (S = this.getInsideTextStroke(x), b = !0)) : (x = i.outsideFill, S = i.outsideStroke, (x == null || x === "auto") && (x = this.getOutsideFill()), (S == null || S === "auto") && (S = this.getOutsideStroke(x), b = !0)), x = x || "#000", (x !== m.fill || S !== m.stroke || b !== m.autoStroke || o !== m.align || s !== m.verticalAlign) && (l = !0, m.fill = x, m.stroke = S, m.autoStroke = b, m.align = o, m.verticalAlign = s, t.setDefaultTextStyle(m)), t.__dirty |= Ct, l && t.dirtyStyle(!0);
        }
      }, r.prototype.canBeInsideText = function () {
        return !0;
      }, r.prototype.getInsideTextFill = function () {
        return "#fff";
      }, r.prototype.getInsideTextStroke = function (e) {
        return "#000";
      }, r.prototype.getOutsideFill = function () {
        return this.__zr && this.__zr.isDarkMode() ? rl : tl;
      }, r.prototype.getOutsideStroke = function (e) {
        var t = this.__zr && this.__zr.getBackgroundColor(),
          i = typeof t == "string" && rt(t);
        i || (i = [255, 255, 255, 1]);
        for (var n = i[3], a = this.__zr.isDarkMode(), o = 0; o < 3; o++) i[o] = i[o] * n + (a ? 0 : 255) * (1 - n);
        return i[3] = 1, Ft(i, "rgba");
      }, r.prototype.traverse = function (e, t) {}, r.prototype.attrKV = function (e, t) {
        e === "textConfig" ? this.setTextConfig(t) : e === "textContent" ? this.setTextContent(t) : e === "clipPath" ? this.setClipPath(t) : e === "extra" ? (this.extra = this.extra || {}, R(this.extra, t)) : this[e] = t;
      }, r.prototype.hide = function () {
        this.ignore = !0, this.markRedraw();
      }, r.prototype.show = function () {
        this.ignore = !1, this.markRedraw();
      }, r.prototype.attr = function (e, t) {
        if (typeof e == "string") this.attrKV(e, t);else if (V(e)) for (var i = e, n = ne(i), a = 0; a < n.length; a++) {
          var o = n[a];
          this.attrKV(o, e[o]);
        }
        return this.markRedraw(), this;
      }, r.prototype.saveCurrentToNormalState = function (e) {
        this._innerSaveToNormal(e);
        for (var t = this._normalState, i = 0; i < this.animators.length; i++) {
          var n = this.animators[i],
            a = n.__fromStateTransition;
          if (!(n.getLoop() || a && a !== Gv)) {
            var o = n.targetName,
              s = o ? t[o] : t;
            n.saveTo(s);
          }
        }
      }, r.prototype._innerSaveToNormal = function (e) {
        var t = this._normalState;
        t || (t = this._normalState = {}), e.textConfig && !t.textConfig && (t.textConfig = this.textConfig), this._savePrimaryToNormal(e, t, Wv);
      }, r.prototype._savePrimaryToNormal = function (e, t, i) {
        for (var n = 0; n < i.length; n++) {
          var a = i[n];
          e[a] != null && !(a in t) && (t[a] = this[a]);
        }
      }, r.prototype.hasState = function () {
        return this.currentStates.length > 0;
      }, r.prototype.getState = function (e) {
        return this.states[e];
      }, r.prototype.ensureState = function (e) {
        var t = this.states;
        return t[e] || (t[e] = {}), t[e];
      }, r.prototype.clearStates = function (e) {
        this.useState(Gv, !1, e);
      }, r.prototype.useState = function (e, t, i, n) {
        var a = e === Gv,
          o = this.hasState();
        if (!(!o && a)) {
          var s = this.currentStates,
            l = this.stateTransition;
          if (!(ae(s, e) >= 0 && (t || s.length === 1))) {
            var u;
            if (this.stateProxy && !a && (u = this.stateProxy(e)), u || (u = this.states && this.states[e]), !u && !a) {
              Ns("State " + e + " not exists.");
              return;
            }
            a || this.saveCurrentToNormalState(u);
            var f = this._textContent,
              c = ox(this, f, u, n);
            c && !this.__inHover && (this.__inHover = c), this._applyStateObj(e, u, this._normalState, t, lx(this, i, l), l);
            var p = this._textGuide;
            return f && f.useState(e, t, i, !!c), p && p.useState(e, t, i, !!c), a ? (this.currentStates = [], this._normalState = {}) : t ? this.currentStates.push(e) : this.currentStates = [e], this._updateAnimationTargets(), this.markRedraw(), !c && this.__inHover && (this.__inHover = Sf, this.__dirty &= ~Ct), u;
          }
        }
      }, r.prototype.useStates = function (e, t, i) {
        if (!e.length) this.clearStates();else {
          var n = [],
            a = this.currentStates,
            o = e.length,
            s = o === a.length;
          if (s) {
            for (var l = 0; l < o; l++) if (e[l] !== a[l]) {
              s = !1;
              break;
            }
          }
          if (s) return;
          for (var l = 0; l < o; l++) {
            var u = e[l],
              f = void 0;
            this.stateProxy && (f = this.stateProxy(u, e)), f || (f = this.states[u]), f && n.push(f);
          }
          var c = n[o - 1],
            p = this._textContent,
            h = ox(this, p, c, i);
          h && !this.__inHover && (this.__inHover = h);
          var v = this._mergeStates(n),
            d = this.stateTransition;
          this.saveCurrentToNormalState(v), this._applyStateObj(e.join(","), v, this._normalState, !1, lx(this, t, d), d);
          var g = this._textGuide;
          p && p.useStates(e, t, !!h), g && g.useStates(e, t, !!h), this._updateAnimationTargets(), this.currentStates = e.slice(), this.markRedraw(), !h && this.__inHover && (this.__inHover = Sf, this.__dirty &= ~Ct);
        }
      }, r.prototype.isSilent = function () {
        for (var e = this; e;) {
          if (e.silent) return !0;
          var t = e.__hostTarget;
          e = t ? e.ignoreHostSilent ? null : t : e.parent;
        }
        return !1;
      }, r.prototype._updateAnimationTargets = function () {
        for (var e = 0; e < this.animators.length; e++) {
          var t = this.animators[e];
          t.targetName && t.changeTarget(this[t.targetName]);
        }
      }, r.prototype.removeState = function (e) {
        var t = ae(this.currentStates, e);
        if (t >= 0) {
          var i = this.currentStates.slice();
          i.splice(t, 1), this.useStates(i);
        }
      }, r.prototype.replaceState = function (e, t, i) {
        var n = this.currentStates.slice(),
          a = ae(n, e),
          o = ae(n, t) >= 0;
        a >= 0 ? o ? n.splice(a, 1) : n[a] = t : i && !o && n.push(t), this.useStates(n);
      }, r.prototype.toggleState = function (e, t) {
        t ? this.useState(e, !0) : this.removeState(e);
      }, r.prototype._mergeStates = function (e) {
        for (var t = {}, i, n = 0; n < e.length; n++) {
          var a = e[n];
          R(t, a), a.textConfig && (i = i || {}, R(i, a.textConfig));
        }
        return i && (t.textConfig = i), t;
      }, r.prototype._applyStateObj = function (e, t, i, n, a, o) {
        if (this.__inHover !== wo) {
          var s = !(t && n);
          t && t.textConfig ? (this.textConfig = R({}, n ? this.textConfig : i.textConfig), R(this.textConfig, t.textConfig)) : s && i.textConfig && (this.textConfig = i.textConfig);
          for (var l = {}, u = !1, f = 0; f < Wv.length; f++) {
            var c = Wv[f],
              p = a && tO[c];
            t && t[c] != null ? p ? (u = !0, l[c] = t[c]) : this[c] = t[c] : s && i[c] != null && (p ? (u = !0, l[c] = i[c]) : this[c] = i[c]);
          }
          if (!a) for (var f = 0; f < this.animators.length; f++) {
            var h = this.animators[f],
              v = h.targetName;
            h.getLoop() || h.__changeFinalValue(v ? (t || i)[v] : t || i);
          }
          u && this._transitionState(e, l, o);
        }
      }, r.prototype._attachComponent = function (e) {
        if (!(e.__zr && !e.__hostTarget) && e !== this) {
          var t = this.__zr;
          t && e.addSelfToZr(t), e.__zr = t, e.__hostTarget = this;
        }
      }, r.prototype._detachComponent = function (e) {
        e.__zr && e.removeSelfFromZr(e.__zr), e.__zr = null, e.__hostTarget = null;
      }, r.prototype.getClipPath = function () {
        return this._clipPath;
      }, r.prototype.setClipPath = function (e) {
        this._clipPath && this._clipPath !== e && this.removeClipPath(), this._attachComponent(e), this._clipPath = e, this.markRedraw();
      }, r.prototype.removeClipPath = function () {
        var e = this._clipPath;
        e && (this._detachComponent(e), this._clipPath = null, this.markRedraw());
      }, r.prototype.getTextContent = function () {
        return this._textContent;
      }, r.prototype.setTextContent = function (e) {
        var t = this._textContent;
        t !== e && (t && t !== e && this.removeTextContent(), e.innerTransformable = new bo(), this._attachComponent(e), this._textContent = e, this.markRedraw());
      }, r.prototype.setTextConfig = function (e) {
        this.textConfig || (this.textConfig = {}), R(this.textConfig, e), this.markRedraw();
      }, r.prototype.removeTextConfig = function () {
        this.textConfig = null, this.markRedraw();
      }, r.prototype.removeTextContent = function () {
        var e = this._textContent;
        e && (e.innerTransformable = null, this._detachComponent(e), this._textContent = null, this._innerTextDefaultStyle = null, this.markRedraw());
      }, r.prototype.getTextGuideLine = function () {
        return this._textGuide;
      }, r.prototype.setTextGuideLine = function (e) {
        this._textGuide && this._textGuide !== e && this.removeTextGuideLine(), this._attachComponent(e), this._textGuide = e, this.markRedraw();
      }, r.prototype.removeTextGuideLine = function () {
        var e = this._textGuide;
        e && (this._detachComponent(e), this._textGuide = null, this.markRedraw());
      }, r.prototype.markRedraw = function () {
        this.__dirty |= Ct;
        var e = this.__zr;
        e && (this.__inHover ? e.refreshHover() : e.refresh()), this.__hostTarget && this.__hostTarget.markRedraw();
      }, r.prototype.dirty = function () {
        this.markRedraw();
      }, r.prototype.addSelfToZr = function (e) {
        if (this.__zr !== e) {
          this.__zr = e;
          var t = this.animators;
          if (t) for (var i = 0; i < t.length; i++) e.animation.addAnimator(t[i]);
          this._clipPath && this._clipPath.addSelfToZr(e), this._textContent && this._textContent.addSelfToZr(e), this._textGuide && this._textGuide.addSelfToZr(e);
        }
      }, r.prototype.removeSelfFromZr = function (e) {
        if (this.__zr) {
          this.__zr = null;
          var t = this.animators;
          if (t) for (var i = 0; i < t.length; i++) e.animation.removeAnimator(t[i]);
          this._clipPath && this._clipPath.removeSelfFromZr(e), this._textContent && this._textContent.removeSelfFromZr(e), this._textGuide && this._textGuide.removeSelfFromZr(e);
        }
      }, r.prototype.animate = function (e, t, i) {
        var n = e ? this[e] : this,
          a = new $s(n, t, i);
        return e && (a.targetName = e), this.addAnimator(a, e), a;
      }, r.prototype.addAnimator = function (e, t) {
        var i = this.__zr,
          n = this;
        e.during(function () {
          n.updateDuringAnimation(t);
        }).done(function () {
          var a = n.animators,
            o = ae(a, e);
          o >= 0 && a.splice(o, 1);
        }), this.animators.push(e), i && i.animation.addAnimator(e), i && i.wakeUp();
      }, r.prototype.updateDuringAnimation = function (e) {
        this.markRedraw();
      }, r.prototype.stopAnimation = function (e, t) {
        for (var i = this.animators, n = i.length, a = [], o = 0; o < n; o++) {
          var s = i[o];
          !e || e === s.scope ? s.stop(t) : a.push(s);
        }
        return this.animators = a, this;
      }, r.prototype.animateTo = function (e, t, i) {
        Yv(this, e, t, i);
      }, r.prototype.animateFrom = function (e, t, i) {
        Yv(this, e, t, i, !0);
      }, r.prototype._transitionState = function (e, t, i, n) {
        for (var a = Yv(this, t, i, n), o = 0; o < a.length; o++) a[o].__fromStateTransition = e;
      }, r.prototype.getBoundingRect = function () {
        return null;
      }, r.prototype.getPaintRect = function () {
        return null;
      }, r.initDefaultProps = function () {
        var e = r.prototype;
        e.type = "element", e.name = "", e.ignore = e.silent = e.ignoreHostSilent = e.isGroup = e.draggable = e.dragging = e.ignoreClip = !1, e.__inHover = Sf, e.__dirty = Ct;
        var t = {};
        function i(a, o, s) {
          t[a + o + s] || (console.warn("DEPRECATED: '" + a + "' has been deprecated. use '" + o + "', '" + s + "' instead"), t[a + o + s] = !0);
        }
        function n(a, o, s, l) {
          Object.defineProperty(e, a, {
            get: function () {
              if (!this[o]) {
                var f = this[o] = [];
                u(this, f);
              }
              return this[o];
            },
            set: function (f) {
              this[s] = f[0], this[l] = f[1], this[o] = f, u(this, f);
            }
          });
          function u(f, c) {
            Object.defineProperty(c, 0, {
              get: function () {
                return f[s];
              },
              set: function (p) {
                f[s] = p;
              }
            }), Object.defineProperty(c, 1, {
              get: function () {
                return f[l];
              },
              set: function (p) {
                f[l] = p;
              }
            });
          }
        }
        Object.defineProperty && (n("position", "_legacyPos", "x", "y"), n("scale", "_legacyScale", "scaleX", "scaleY"), n("origin", "_legacyOrigin", "originX", "originY"));
      }(), r;
    }();
  ht(Zv, _t);
  ht(Zv, bo);
  function Yv(r, e, t, i, n) {
    t = t || {};
    var a = [];
    ux(r, "", r, e, t, i, a, n);
    var o = a.length,
      s = !1,
      l = t.done,
      u = t.aborted,
      f = function () {
        s = !0, o--, o <= 0 && (s ? l && l() : u && u());
      },
      c = function () {
        o--, o <= 0 && (s ? l && l() : u && u());
      };
    o || l && l(), a.length > 0 && t.during && a[0].during(function (v, d) {
      t.during(d);
    });
    for (var p = 0; p < a.length; p++) {
      var h = a[p];
      f && h.done(f), c && h.aborted(c), t.force && h.duration(t.duration), h.start(t.easing);
    }
    return a;
  }
  function Xv(r, e, t) {
    for (var i = 0; i < t; i++) r[i] = e[i];
  }
  function iO(r) {
    return Ke(r[0]);
  }
  function nO(r, e, t) {
    if (Ke(e[t])) {
      if (Ke(r[t]) || (r[t] = []), Ue(e[t])) {
        var i = e[t].length;
        r[t].length !== i && (r[t] = new e[t].constructor(i), Xv(r[t], e[t], i));
      } else {
        var n = e[t],
          a = r[t],
          o = n.length;
        if (iO(n)) for (var s = n[0].length, l = 0; l < o; l++) a[l] ? Xv(a[l], n[l], s) : a[l] = Array.prototype.slice.call(n[l]);else Xv(a, n, o);
        a.length = n.length;
      }
    } else r[t] = e[t];
  }
  function aO(r, e) {
    return r === e || Ke(r) && Ke(e) && oO(r, e);
  }
  function oO(r, e) {
    var t = r.length;
    if (t !== e.length) return !1;
    for (var i = 0; i < t; i++) if (r[i] !== e[i]) return !1;
    return !0;
  }
  function ux(r, e, t, i, n, a, o, s) {
    for (var l = ne(i), u = n.duration, f = n.delay, c = n.additive, p = n.setToFinal, h = !V(a), v = r.animators, d = [], g = 0; g < l.length; g++) {
      var m = l[g],
        y = i[m];
      if (y != null && t[m] != null && (h || a[m])) {
        if (V(y) && !Ke(y) && !Bn(y)) {
          if (e) {
            s || (t[m] = y, r.updateDuringAnimation(e));
            continue;
          }
          ux(r, m, t[m], y, n, a && a[m], o, s);
        } else d.push(m);
      } else s || (t[m] = y, r.updateDuringAnimation(e), d.push(m));
    }
    var _ = d.length;
    if (!c && _) for (var x = 0; x < v.length; x++) {
      var S = v[x];
      if (S.targetName === e) {
        var b = S.stopTracks(d);
        if (b) {
          var w = ae(v, S);
          v.splice(w, 1);
        }
      }
    }
    if (n.force || (d = Ae(d, function (D) {
      return !aO(i[D], t[D]);
    }), _ = d.length), _ > 0 || n.force && !o.length) {
      var C = void 0,
        M = void 0,
        A = void 0;
      if (s) {
        M = {}, p && (C = {});
        for (var x = 0; x < _; x++) {
          var m = d[x];
          M[m] = t[m], p ? C[m] = i[m] : t[m] = i[m];
        }
      } else if (p) {
        A = {};
        for (var x = 0; x < _; x++) {
          var m = d[x];
          A[m] = Js(t[m]), nO(t, i, m);
        }
      }
      var S = new $s(t, !1, !1, c ? Ae(v, function (I) {
        return I.targetName === e;
      }) : null);
      S.targetName = e, n.scope && (S.scope = n.scope), p && C && S.whenWithKeys(0, C, d), A && S.whenWithKeys(0, A, d), S.whenWithKeys(u ?? 500, s ? M : i, d).delay(f || 0), r.addAnimator(S, e), o.push(S);
    }
  }
  function ox(r, e, t, i) {
    return !(t && t.hoverLayer || i) || sx(r) || e && sx(e) ? Sf : wo;
  }
  function sx(r) {
    return r.type === "text" || r.type === "tspan";
  }
  function lx(r, e, t) {
    return !e && !r.__inHover && t && t.duration > 0;
  }
  var bf = Zv;
  var fx = function (r) {
    L(e, r);
    function e(t) {
      var i = r.call(this) || this;
      return i.isGroup = !0, i._children = [], i.attr(t), i;
    }
    return e.prototype.childrenRef = function () {
      return this._children;
    }, e.prototype.children = function () {
      return this._children.slice();
    }, e.prototype.childAt = function (t) {
      return this._children[t];
    }, e.prototype.childOfName = function (t) {
      for (var i = this._children, n = 0; n < i.length; n++) if (i[n].name === t) return i[n];
    }, e.prototype.childCount = function () {
      return this._children.length;
    }, e.prototype.add = function (t) {
      return t && t !== this && t.parent !== this && (this._children.push(t), this._doAdd(t)), this;
    }, e.prototype.addBefore = function (t, i) {
      if (t && t !== this && t.parent !== this && i && i.parent === this) {
        var n = this._children,
          a = n.indexOf(i);
        a >= 0 && (n.splice(a, 0, t), this._doAdd(t));
      }
      return this;
    }, e.prototype.replace = function (t, i) {
      var n = ae(this._children, t);
      return n >= 0 && this.replaceAt(i, n), this;
    }, e.prototype.replaceAt = function (t, i) {
      var n = this._children,
        a = n[i];
      if (t && t !== this && t.parent !== this && t !== a) {
        n[i] = t, a.parent = null;
        var o = this.__zr;
        o && a.removeSelfFromZr(o), this._doAdd(t);
      }
      return this;
    }, e.prototype._doAdd = function (t) {
      t.parent && t.parent.remove(t), t.parent = this;
      var i = this.__zr;
      i && i !== t.__zr && t.addSelfToZr(i), i && i.refresh();
    }, e.prototype.remove = function (t) {
      var i = this.__zr,
        n = this._children,
        a = ae(n, t);
      return a < 0 ? this : (n.splice(a, 1), t.parent = null, i && t.removeSelfFromZr(i), i && i.refresh(), this);
    }, e.prototype.removeAll = function () {
      for (var t = this._children, i = this.__zr, n = 0; n < t.length; n++) {
        var a = t[n];
        i && a.removeSelfFromZr(i), a.parent = null;
      }
      return t.length = 0, this;
    }, e.prototype.eachChild = function (t, i) {
      for (var n = this._children, a = 0; a < n.length; a++) {
        var o = n[a];
        t.call(i, o, a);
      }
      return this;
    }, e.prototype.traverse = function (t, i) {
      for (var n = 0; n < this._children.length; n++) {
        var a = this._children[n],
          o = t.call(i, a);
        a.isGroup && !o && a.traverse(t, i);
      }
      return this;
    }, e.prototype.addSelfToZr = function (t) {
      r.prototype.addSelfToZr.call(this, t);
      for (var i = 0; i < this._children.length; i++) {
        var n = this._children[i];
        n.addSelfToZr(t);
      }
    }, e.prototype.removeSelfFromZr = function (t) {
      r.prototype.removeSelfFromZr.call(this, t);
      for (var i = 0; i < this._children.length; i++) {
        var n = this._children[i];
        n.removeSelfFromZr(t);
      }
    }, e.prototype.getBoundingRect = function (t) {
      for (var i = new oe(0, 0, 0, 0), n = t || this._children, a = [], o = null, s = 0; s < n.length; s++) {
        var l = n[s];
        if (!(l.ignore || l.invisible)) {
          var u = l.getBoundingRect(),
            f = l.getLocalTransform(a);
          f ? (oe.applyTransform(i, u, f), o = o || i.clone(), o.union(i)) : (o = o || u.clone(), o.union(u));
        }
      }
      return o || i;
    }, e;
  }(bf);
  fx.prototype.type = "group";
  var ge = fx; /*!
               * ZRender, a high performance 2d drawing library.
               *
               * Copyright (c) 2013, Baidu Inc.
               * All rights reserved.
               *
               * LICENSE
               * https://github.com/ecomfe/zrender/blob/master/LICENSE
               */
  var Tf = {},
    aa = {};
  function sO(r) {
    delete aa[r];
  }
  function lO(r) {
    if (!r) return !1;
    if (typeof r == "string") return $n(r, 1) < el;
    if (r.colorStops) {
      for (var e = r.colorStops, t = 0, i = e.length, n = 0; n < i; n++) t += $n(e[n].color, 1);
      return t /= i, t < el;
    }
    return !1;
  }
  var uO = function () {
    function r(e, t, i) {
      var n = this;
      this._sleepAfterStill = 10, this._stillFrameAccum = 0, this._needsRefresh = !0, this._needsRefreshHover = !1, this._darkMode = !1, i = i || {}, this.dom = t, this.id = e;
      var a = new x_(),
        o = i.renderer || "canvas";
      Tf[o] || (o = ne(Tf)[0]), i.useDirtyRect = i.useDirtyRect == null ? !1 : i.useDirtyRect;
      var s = new Tf[o](t, a, i, e),
        l = i.ssr || s.ssrOnly;
      this.storage = a, this.painter = s;
      var u = !se.node && !se.worker && !l ? new Q_(s.getViewportRoot(), s.root) : null,
        f = i.useCoarsePointer,
        c = f == null || f === "auto" ? se.touchEventsSupported : !!f,
        p = 44,
        h;
      c && (h = G(i.pointerSize, p)), this.handler = new v_(a, s, u, s.root, h), this.animation = new X_({
        stage: {
          update: l ? null : function () {
            return n._flush(!1);
          }
        }
      }), l || this.animation.start();
    }
    return r.prototype.add = function (e) {
      this._disposed || !e || (this.storage.addRoot(e), e.addSelfToZr(this), this.refresh());
    }, r.prototype.remove = function (e) {
      this._disposed || !e || (this.storage.delRoot(e), e.removeSelfFromZr(this), this.refresh());
    }, r.prototype.configLayer = function (e, t) {
      this._disposed || (this.painter.configLayer && this.painter.configLayer(e, t), this.refresh());
    }, r.prototype.setBackgroundColor = function (e) {
      this._disposed || (this.painter.setBackgroundColor && this.painter.setBackgroundColor(e), this.refresh(), this._backgroundColor = e, this._darkMode = lO(e));
    }, r.prototype.getBackgroundColor = function () {
      return this._backgroundColor;
    }, r.prototype.setDarkMode = function (e) {
      this._darkMode = e;
    }, r.prototype.isDarkMode = function () {
      return this._darkMode;
    }, r.prototype.refreshImmediately = function (e) {
      this._disposed || this._refresh({
        animUpdate: !e,
        refresh: !0,
        refreshHover: !1
      });
    }, r.prototype._refresh = function (e) {
      e.animUpdate && this.animation.update(!0), this._needsRefresh = this._needsRefreshHover = !1, this.painter.refresh({
        refresh: e.refresh,
        refreshHover: e.refreshHover
      }), this._needsRefresh = this._needsRefreshHover = !1;
    }, r.prototype.refresh = function () {
      this._disposed || (this._needsRefresh = !0, this.animation.start());
    }, r.prototype.flush = function () {
      this._disposed || this._flush(!0);
    }, r.prototype._flush = function (e) {
      var t,
        i = ea(),
        n = this._needsRefresh,
        a = this._needsRefreshHover;
      (n || a) && (t = !0, this._refresh({
        animUpdate: e,
        refresh: n,
        refreshHover: a
      }));
      var o = ea();
      t ? (this._stillFrameAccum = 0, this.trigger("rendered", {
        elapsedTime: o - i
      })) : this._sleepAfterStill > 0 && (this._stillFrameAccum++, this._stillFrameAccum > this._sleepAfterStill && this.animation.stop());
    }, r.prototype.setSleepAfterStill = function (e) {
      this._sleepAfterStill = e;
    }, r.prototype.wakeUp = function () {
      this._disposed || (this.animation.start(), this._stillFrameAccum = 0);
    }, r.prototype.refreshHover = function () {
      this._needsRefreshHover = !0;
    }, r.prototype.refreshHoverImmediately = function () {
      this._disposed || this._refresh({
        animUpdate: !1,
        refresh: !1,
        refreshHover: !0
      });
    }, r.prototype.resize = function (e) {
      this._disposed || (e = e || {}, this.painter.resize(e.width, e.height), this.handler.resize());
    }, r.prototype.clearAnimation = function () {
      this._disposed || this.animation.clear();
    }, r.prototype.getWidth = function () {
      if (!this._disposed) return this.painter.getWidth();
    }, r.prototype.getHeight = function () {
      if (!this._disposed) return this.painter.getHeight();
    }, r.prototype.setCursorStyle = function (e) {
      this._disposed || this.handler.setCursorStyle(e);
    }, r.prototype.findHover = function (e, t) {
      if (!this._disposed) return this.handler.findHover(e, t);
    }, r.prototype.on = function (e, t, i) {
      return this._disposed || this.handler.on(e, t, i), this;
    }, r.prototype.off = function (e, t) {
      this._disposed || this.handler.off(e, t);
    }, r.prototype.trigger = function (e, t) {
      this._disposed || this.handler.trigger(e, t);
    }, r.prototype.clear = function () {
      if (!this._disposed) {
        for (var e = this.storage.getRoots(), t = 0; t < e.length; t++) e[t] instanceof ge && e[t].removeSelfFromZr(this);
        this.storage.delAllRoots(), this.painter.clear();
      }
    }, r.prototype.dispose = function () {
      this._disposed || (this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, this._disposed = !0, sO(this.id));
    }, r;
  }();
  function wf(r, e) {
    var t = new uO(Rs(), r, e);
    return aa[t.id] = t, t;
  }
  function fO(r) {
    r.dispose();
  }
  function cO() {
    for (var r in aa) aa.hasOwnProperty(r) && aa[r].dispose();
    aa = {};
  }
  function pO(r) {
    return aa[r];
  }
  function Kv(r, e) {
    Tf[r] = e;
  }
  var qv;
  function jv(r) {
    if (typeof qv == "function") return qv(r);
  }
  function Qv(r) {
    qv = r;
  }
  var hO = "6.1.0";
  var cx = 1e-4,
    Af = 20;
  function vO(r) {
    return r.replace(/^\s+|\s+$/g, "");
  }
  var Pe = Math.min,
    he = Math.max,
    Ie = Math.abs,
    Gt = Math.round,
    Wt = Math.floor,
    ei = Math.ceil,
    ln = Math.pow,
    sn = Math.log,
    il = Math.LN10,
    dO = Math.PI,
    mO = Math.random;
  function be(r, e, t, i) {
    var n = e[0],
      a = e[1],
      o = t[0],
      s = t[1],
      l = a - n,
      u = s - o;
    if (l === 0) return u === 0 ? o : (o + s) / 2;
    if (i) {
      if (l > 0) {
        if (r <= n) return o;
        if (r >= a) return s;
      } else {
        if (r >= n) return o;
        if (r <= a) return s;
      }
    } else {
      if (r === n) return o;
      if (r === a) return s;
    }
    return (r - n) / l * u + o;
  }
  var ze = gO;
  function gO(r, e, t) {
    switch (r) {
      case "center":
      case "middle":
        r = "50%";
        break;
      case "left":
      case "top":
        r = "0%";
        break;
      case "right":
      case "bottom":
        r = "100%";
        break;
    }
    return Mf(r, e, t);
  }
  function Mf(r, e, t) {
    return U(r) ? yO(r) ? parseFloat(r) / 100 * e + (t || 0) : parseFloat(r) : r == null ? NaN : +r;
  }
  function yO(r) {
    return !!vO(r).match(/%$/);
  }
  function me(r, e, t) {
    return isNaN(e) ? t ? "" + r : +r : (e = Pe(he(0, e), Af), r = (+r).toFixed(e), t ? r : +r);
  }
  function px(r, e, t) {
    return e == null && (e = 10), me(r, e, t);
  }
  function it(r) {
    return r.sort(function (e, t) {
      return e - t;
    }), r;
  }
  function ir(r) {
    if (r = +r, isNaN(r)) return 0;
    if (r > 1e-14) {
      for (var e = 1, t = 0; t < 15; t++, e *= 10) if (Gt(r * e) / e === r) return t;
    }
    return Jv(r);
  }
  function Jv(r) {
    var e = r.toString().toLowerCase(),
      t = e.indexOf("e"),
      i = t > 0 ? +e.slice(t + 1) : 0,
      n = t > 0 ? t : e.length,
      a = e.indexOf("."),
      o = a < 0 ? 0 : n - 1 - a;
    return he(0, o - i);
  }
  function hx(r, e) {
    var t = Wt(sn(r[1] - r[0]) / il),
      i = Gt(sn(Ie(e[1] - e[0])) / il),
      n = Pe(he(-t + i, 0), Af);
    return isFinite(n) ? n : Af;
  }
  function Df(r, e, t) {
    var i = Ie(r[1] - r[0]);
    if (!isFinite(i) || i === 0) return NaN;
    var n = sn(2 * Ie(t || 1) * Ie(i)) / il,
      a = sn(Ie(e)) / il,
      o = he(0, ei(-n + a));
    return isFinite(o) || (o = NaN), o;
  }
  function vx(r, e, t) {
    if (!r[e]) return 0;
    var i = _O(r, t);
    return i[e] || 0;
  }
  function _O(r, e) {
    var t = wt(r, function (h, v) {
      return h + (isNaN(v) ? 0 : v);
    }, 0);
    if (t === 0) return [];
    for (var i = ln(10, e), n = k(r, function (h) {
        return (isNaN(h) ? 0 : h) / t * i * 100;
      }), a = i * 100, o = k(n, function (h) {
        return Wt(h);
      }), s = wt(o, function (h, v) {
        return h + v;
      }, 0), l = k(n, function (h, v) {
        return h - o[v];
      }); s < a;) {
      for (var u = Number.NEGATIVE_INFINITY, f = null, c = 0, p = l.length; c < p; ++c) l[c] > u && (u = l[c], f = c);
      ++o[f], l[f] = 0, ++s;
    }
    return k(o, function (h) {
      return h / i;
    });
  }
  function Ai(r, e) {
    var t = he(ir(r), ir(e)),
      i = r + e;
    return t > Af ? i : me(i, t);
  }
  var nl = ln(2, 53) - 1;
  function al(r) {
    var e = dO * 2;
    return (r % e + e) % e;
  }
  function oa(r) {
    return r > -cx && r < cx;
  }
  var xO = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
  function It(r) {
    if (r instanceof Date) return r;
    if (U(r)) {
      var e = xO.exec(r);
      if (!e) return new Date(NaN);
      if (e[8]) {
        var t = +e[4] || 0;
        return e[8].toUpperCase() !== "Z" && (t -= +e[8].slice(0, 3)), new Date(Date.UTC(+e[1], +(e[2] || 1) - 1, +e[3] || 1, t, +(e[5] || 0), +e[6] || 0, e[7] ? +e[7].substring(0, 3) : 0));
      } else return new Date(+e[1], +(e[2] || 1) - 1, +e[3] || 1, +e[4] || 0, +(e[5] || 0), +e[6] || 0, e[7] ? +e[7].substring(0, 3) : 0);
    } else if (r == null) return new Date(NaN);
    return new Date(Gt(r));
  }
  function Co(r) {
    return ln(10, Ao(r));
  }
  function Ao(r) {
    if (r === 0) return 0;
    var e = Wt(sn(r) / il);
    return r / ln(10, e) >= 10 && e++, e;
  }
  var $v = 2;
  function Mi(r, e) {
    var t = Ao(r),
      i = ln(10, t),
      n = r / i,
      a;
    return e === $v ? a = 1 : e ? n < 1.5 ? a = 1 : n < 2.5 ? a = 2 : n < 4 ? a = 3 : n < 7 ? a = 5 : a = 10 : n < 1 ? a = 1 : n < 2 ? a = 2 : n < 3 ? a = 3 : n < 5 ? a = 5 : a = 10, r = a * i, me(r, -t);
  }
  function dx(r, e) {
    var t = (r.length - 1) * e + 1,
      i = Wt(t),
      n = +r[i - 1],
      a = t - i;
    return a ? n + a * (r[i] - n) : n;
  }
  function ol(r) {
    r.sort(function (l, u) {
      return s(l, u, 0) ? -1 : 1;
    });
    for (var e = -1 / 0, t = 1, i = 0; i < r.length;) {
      for (var n = r[i].interval, a = r[i].close, o = 0; o < 2; o++) n[o] <= e && (n[o] = e, a[o] = o ? 1 : 1 - t), e = n[o], t = a[o];
      n[0] === n[1] && a[0] * a[1] !== 1 ? r.splice(i, 1) : i++;
    }
    return r;
    function s(l, u, f) {
      return l.interval[f] < u.interval[f] || l.interval[f] === u.interval[f] && (l.close[f] - u.close[f] === (f ? -1 : 1) || !f && s(l, u, 1));
    }
  }
  function _r(r) {
    var e = parseFloat(r);
    return e == r && (e !== 0 || !U(r) || r.indexOf("x") <= 0) ? e : NaN;
  }
  function sl(r) {
    return !isNaN(_r(r));
  }
  function ll() {
    return Gt(mO() * 9);
  }
  function mx(r, e) {
    return e === 0 ? r : mx(e, r % e);
  }
  function ed(r, e) {
    return r == null ? e : e == null ? r : r * e / mx(r, e);
  }
  function nt(r) {
    return r != null && isFinite(r);
  }
  var SO = "[ECharts] ",
    gx = {},
    bO = typeof console < "u" && console.warn && console.log;
  function TO(r, e, t) {
    if (bO) {
      if (t) {
        if (gx[e]) return;
        gx[e] = !0;
      }
      console[r](SO + e);
    }
  }
  function td(r, e) {
    TO("error", r, e);
  }
  function dt(r) {
    throw new Error(r);
  }
  function yx(r, e, t) {
    return (e - r) * t + r;
  }
  var _x = "series\0",
    wO = "\0_ec_\0";
  function Re(r) {
    return r instanceof Array ? r : r == null ? [] : [r];
  }
  function rd(r, e, t) {
    if (r) {
      r[e] = r[e] || {}, r.emphasis = r.emphasis || {}, r.emphasis[e] = r.emphasis[e] || {};
      for (var i = 0, n = t.length; i < n; i++) {
        var a = t[i];
        !r.emphasis[e].hasOwnProperty(a) && r[e].hasOwnProperty(a) && (r.emphasis[e][a] = r[e][a]);
      }
    }
  }
  var id = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "rich", "tag", "color", "textBorderColor", "textBorderWidth", "width", "height", "lineHeight", "align", "verticalAlign", "baseline", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY", "backgroundColor", "borderColor", "borderWidth", "borderRadius", "padding"];
  function Di(r) {
    return V(r) && !P(r) && !(r instanceof Date) ? r.value : r;
  }
  function xx(r) {
    return V(r) && !(r instanceof Array);
  }
  function Sx(r, e, t) {
    var i = t === "normalMerge",
      n = t === "replaceMerge",
      a = t === "replaceAll";
    r = r || [], e = (e || []).slice();
    var o = H();
    T(e, function (l, u) {
      if (!V(l)) {
        e[u] = null;
        return;
      }
    });
    var s = CO(r, o, t);
    return (i || n) && AO(s, r, o, e), i && MO(s, e), i || n ? DO(s, e, n) : a && EO(s, e), IO(s), s;
  }
  function CO(r, e, t) {
    var i = [];
    if (t === "replaceAll") return i;
    for (var n = 0; n < r.length; n++) {
      var a = r[n];
      a && a.id != null && e.set(a.id, n), i.push({
        existing: t === "replaceMerge" || Mo(a) ? null : a,
        newOption: null,
        keyInfo: null,
        brandNew: null
      });
    }
    return i;
  }
  function AO(r, e, t, i) {
    T(i, function (n, a) {
      if (!(!n || n.id == null)) {
        var o = fl(n.id),
          s = t.get(o);
        if (s != null) {
          var l = r[s];
          Le(!l.newOption, 'Duplicated option on id "' + o + '".'), l.newOption = n, l.existing = e[s], i[a] = null;
        }
      }
    });
  }
  function MO(r, e) {
    T(e, function (t, i) {
      if (!(!t || t.name == null)) for (var n = 0; n < r.length; n++) {
        var a = r[n].existing;
        if (!r[n].newOption && a && (a.id == null || t.id == null) && !Mo(t) && !Mo(a) && bx("name", a, t)) {
          r[n].newOption = t, e[i] = null;
          return;
        }
      }
    });
  }
  function DO(r, e, t) {
    T(e, function (i) {
      if (i) {
        for (var n, a = 0; (n = r[a]) && (n.newOption || Mo(n.existing) || n.existing && i.id != null && !bx("id", i, n.existing));) a++;
        n ? (n.newOption = i, n.brandNew = t) : r.push({
          newOption: i,
          brandNew: t,
          existing: null,
          keyInfo: null
        }), a++;
      }
    });
  }
  function EO(r, e) {
    T(e, function (t) {
      r.push({
        newOption: t,
        brandNew: !0,
        existing: null,
        keyInfo: null
      });
    });
  }
  function IO(r) {
    var e = H();
    T(r, function (t) {
      var i = t.existing;
      i && e.set(i.id, t);
    }), T(r, function (t) {
      var i = t.newOption;
      Le(!i || i.id == null || !e.get(i.id) || e.get(i.id) === t, "id duplicates: " + (i && i.id)), i && i.id != null && e.set(i.id, t), !t.keyInfo && (t.keyInfo = {});
    }), T(r, function (t, i) {
      var n = t.existing,
        a = t.newOption,
        o = t.keyInfo;
      if (V(a)) {
        if (o.name = a.name != null ? fl(a.name) : n ? n.name : _x + i, n) o.id = fl(n.id);else if (a.id != null) o.id = fl(a.id);else {
          var s = 0;
          do o.id = "\0" + o.name + "\0" + s++; while (e.get(o.id));
        }
        e.set(o.id, t);
      }
    });
  }
  function bx(r, e, t) {
    var i = Yt(e[r], null),
      n = Yt(t[r], null);
    return i != null && n != null && i === n;
  }
  function fl(r) {
    return Yt(r, "");
  }
  function Yt(r, e) {
    return r == null ? e : U(r) ? r : ce(r) || so(r) ? r + "" : e;
  }
  function Do(r) {
    var e = r.name;
    return !!(e && e.indexOf(_x));
  }
  function Mo(r) {
    return r && r.id != null && fl(r.id).indexOf(wO) === 0;
  }
  function Tx(r, e, t) {
    T(r, function (i) {
      var n = i.newOption;
      V(n) && (i.keyInfo.mainType = e, i.keyInfo.subType = OO(e, n, i.existing, t));
    });
  }
  function OO(r, e, t, i) {
    var n = e.type ? e.type : t ? t.subType : i.determineSubType(r, e);
    return n;
  }
  function Cx(r, e) {
    var t = {},
      i = {};
    return n(r || [], t), n(e || [], i, t), [a(t), a(i)];
    function n(o, s, l) {
      for (var u = 0, f = o.length; u < f; u++) {
        var c = Yt(o[u].seriesId, null);
        if (c == null) return;
        for (var p = Re(o[u].dataIndex), h = l && l[c], v = 0, d = p.length; v < d; v++) {
          var g = p[v];
          h && h[g] ? h[g] = null : (s[c] || (s[c] = {}))[g] = 1;
        }
      }
    }
    function a(o, s) {
      var l = [];
      for (var u in o) if (o.hasOwnProperty(u) && o[u] != null) if (s) l.push(+u);else {
        var f = a(o[u], !0);
        f.length && l.push({
          seriesId: u,
          dataIndex: f
        });
      }
      return l;
    }
  }
  function xr(r, e) {
    if (e.dataIndexInside != null) return e.dataIndexInside;
    if (e.dataIndex != null) return P(e.dataIndex) ? k(e.dataIndex, function (t) {
      return r.indexOfRawIndex(t);
    }) : r.indexOfRawIndex(e.dataIndex);
    if (e.name != null) return P(e.name) ? k(e.name, function (t) {
      return r.indexOfName(t);
    }) : r.indexOfName(e.name);
  }
  function te() {
    var r = "__ec_inner_" + LO++;
    return function (e) {
      return e[r] || (e[r] = {});
    };
  }
  var LO = ll();
  function Ef(r, e, t) {
    var i = cl(e, t),
      n = i.mainTypeSpecified,
      a = i.queryOptionMap,
      o = i.others,
      s = o,
      l = t ? t.defaultMainType : null;
    return !n && l && a.set(l, {}), a.each(function (u, f) {
      var c = ti(r, f, u, {
        useDefault: l === f,
        enableAll: t && t.enableAll != null ? t.enableAll : !0,
        enableNone: t && t.enableNone != null ? t.enableNone : !0
      });
      s[f + "Models"] = c.models, s[f + "Model"] = c.models[0];
    }), s;
  }
  function cl(r, e) {
    var t;
    if (U(r)) {
      var i = {};
      i[r + "Index"] = 0, t = i;
    } else t = r;
    var n = H(),
      a = {},
      o = !1;
    return T(t, function (s, l) {
      if (l === "dataIndex" || l === "dataIndexInside") {
        a[l] = s;
        return;
      }
      var u = l.match(/^(\w+)(Index|Id|Name)$/) || [],
        f = u[1],
        c = (u[2] || "").toLowerCase();
      if (!(!f || !c || e && e.includeMainTypes && ae(e.includeMainTypes, f) < 0)) {
        o = o || !!f;
        var p = n.get(f) || n.set(f, {});
        p[c] = s;
      }
    }), {
      mainTypeSpecified: o,
      queryOptionMap: n,
      others: a
    };
  }
  var Ge = {
      useDefault: !0,
      enableAll: !1,
      enableNone: !1
    },
    Ax = {
      useDefault: !1,
      enableAll: !0,
      enableNone: !0
    };
  function ti(r, e, t, i) {
    i = i || Ge;
    var n = t.index,
      a = t.id,
      o = t.name,
      s = {
        models: null,
        specified: n != null || a != null || o != null
      };
    if (!s.specified) {
      var l = void 0;
      return s.models = i.useDefault && (l = r.getComponent(e)) ? [l] : [], s;
    }
    if (n === "none" || n === !1) {
      if (i.enableNone) return s.models = [], s;
      n = -1;
    }
    return n === "all" && (i.enableAll ? n = a = o = null : n = -1), s.models = r.queryComponents({
      mainType: e,
      index: n,
      id: a,
      name: o
    }), s;
  }
  function Mx(r, e, t) {
    var i = {};
    i[e + "Id"] = r[e + "Id"], i[e + "Index"] = r[e + "Index"], i[e + "Name"] = r[e + "Name"];
    var n = {
      mainType: e,
      query: i
    };
    return t && (n.subType = t), n;
  }
  function nd(r, e, t) {
    r.setAttribute ? r.setAttribute(e, t) : r[e] = t;
  }
  function Dx(r, e) {
    return r.getAttribute ? r.getAttribute(e) : r[e];
  }
  function Ex(r) {
    return r === "auto" ? se.domSupported ? "html" : "richText" : r || "html";
  }
  function ad(r, e, t, i, n) {
    var a = e == null || e === "auto";
    if (i == null) return i;
    if (ce(i)) {
      var o = yx(t || 0, i, n);
      return me(o, a ? Math.max(ir(t || 0), ir(i)) : e);
    } else {
      if (U(i)) return n < 1 ? t : i;
      for (var s = [], l = t, u = i, f = Math.max(l ? l.length : 0, u.length), c = 0; c < f; ++c) {
        var p = r.getDimensionInfo(c);
        if (p && p.type === "ordinal") s[c] = (n < 1 && l ? l : u)[c];else {
          var h = l && l[c] ? l[c] : 0,
            v = u[c],
            o = yx(h, v, n);
          s[c] = me(o, a ? Math.max(ir(h), ir(v)) : e);
        }
      }
      return s;
    }
  }
  var OH = function () {
    function r() {}
    return r.prototype.reset = function (e, t, i, n) {
      return this._list = e, this._step = n = n || 1, this._idx = t, this._end = i ?? (n > 0 ? e.length : 0), this.item = null, this.key = NaN, this;
    }, r.prototype.next = function () {
      return (this._step > 0 ? this._idx < this._end : this._idx >= this._end) ? (this.item = this._list[this._idx], this.key = this._idx = this._idx + this._step, !0) : !1;
    }, r;
  }();
  function St() {
    return [1 / 0, -1 / 0];
  }
  function pl(r, e) {
    Vr(e) && (e < r[0] && (r[0] = e), e > r[1] && (r[1] = e));
  }
  function od(r, e) {
    Vr(e) && e < r[0] && (r[0] = e);
  }
  function sd(r, e) {
    Vr(e) && e > r[1] && (r[1] = e);
  }
  function Ix(r, e) {
    Ei(e[0], e[1]) && (e[0] < r[0] && (r[0] = e[0]), e[1] > r[1] && (r[1] = e[1]));
  }
  function Vr(r) {
    return r != null && isFinite(r);
  }
  function Ei(r, e) {
    return Vr(r) && Vr(e) && r <= e;
  }
  function Ox(r) {
    var e = r[1] - r[0];
    return isFinite(e) && e >= 0;
  }
  function Eo(r) {
    Ei(r[0], r[1]) && r[0] > r[1] && (r[0] = r[1]);
  }
  function Io() {
    var r = "__ec_once_" + PO++;
    return function (e, t) {
      Oe(e, r) || (e[r] = 1, t());
    };
  }
  var PO = ll();
  function Oo(r, e, t) {
    var i = H(),
      n = 0;
    T(r, function (a) {
      var o = e(a),
        s = i.get(o) || 0;
      t && t(a, s), !s && !t && (r[n++] = a), i.set(o, s + 1);
    }), t || (r.length = n);
  }
  function Lx(r) {
    return r.value + "";
  }
  function Px(r) {
    return r + "";
  }
  function If(r, e) {
    return G(e, !0) ? r.seriesIndex + 2 : 0;
  }
  function Of(r, e, t) {
    var i = r.getData().count();
    return {
      progressiveRender: t.progressiveEnabled && e.incrementalPrepareRender && i >= t.threshold,
      large: r.get("large") && i >= r.get("largeThreshold"),
      modDataCount: r.get("progressiveChunkMode") === "mod" ? r.getData().count() : null
    };
  }
  function un(r) {
    return {
      overallReset: r
    };
  }
  var RO = ".",
    sa = "___EC__COMPONENT__CONTAINER___",
    Rx = "___EC__EXTENDED_CLASS___";
  function Xt(r) {
    var e = {
      main: "",
      sub: ""
    };
    if (r) {
      var t = r.split(RO);
      e.main = t[0] || "", e.sub = t[1] || "";
    }
    return e;
  }
  function NO(r) {
    Le(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(r), 'componentType "' + r + '" illegal');
  }
  function Nx(r) {
    return !!(r && r[Rx]);
  }
  function Lo(r, e) {
    r.$constructor = r, r.extend = function (t) {
      var i = this,
        n;
      return kO(i) ? n = function (a) {
        L(o, a);
        function o() {
          return a.apply(this, arguments) || this;
        }
        return o;
      }(i) : (n = function () {
        (t.$constructor || i).apply(this, arguments);
      }, ks(n, this)), R(n.prototype, t), n[Rx] = !0, n.extend = this.extend, n.superCall = UO, n.superApply = BO, n.superClass = i, n;
    };
  }
  function kO(r) {
    return Y(r) && /^class\s/.test(Function.prototype.toString.call(r));
  }
  function Lf(r, e) {
    r.extend = e.extend;
  }
  var zO = Math.round(Math.random() * 10);
  function kx(r) {
    var e = ["__\0is_clz", zO++].join("_");
    r.prototype[e] = !0, r.isInstance = function (t) {
      return !!(t && t[e]);
    };
  }
  function UO(r, e) {
    for (var t = [], i = 2; i < arguments.length; i++) t[i - 2] = arguments[i];
    return this.superClass.prototype[e].apply(r, t);
  }
  function BO(r, e, t) {
    return this.superClass.prototype[e].apply(r, t);
  }
  function fn(r) {
    var e = {};
    r.registerClass = function (i) {
      var n = i.type || i.prototype.type;
      if (n) {
        NO(n), i.prototype.type = n;
        var a = Xt(n);
        if (!a.sub) e[a.main] = i;else if (a.sub !== sa) {
          var o = t(a);
          o[a.sub] = i;
        }
      }
      return i;
    }, r.getClass = function (i, n, a) {
      var o = e[i];
      if (o && o[sa] && (o = n ? o[n] : null), a && !o) throw new Error(n ? "Component " + i + "." + (n || "") + " is used but not imported." : i + ".type should be specified.");
      return o;
    }, r.getClassesByMainType = function (i) {
      var n = Xt(i),
        a = [],
        o = e[n.main];
      return o && o[sa] ? T(o, function (s, l) {
        l !== sa && a.push(s);
      }) : a.push(o), a;
    }, r.hasClass = function (i) {
      var n = Xt(i);
      return !!e[n.main];
    }, r.getAllClassMainTypes = function () {
      var i = [];
      return T(e, function (n, a) {
        i.push(a);
      }), i;
    }, r.hasSubTypes = function (i) {
      var n = Xt(i),
        a = e[n.main];
      return a && a[sa];
    };
    function t(i) {
      var n = e[i.main];
      return (!n || !n[sa]) && (n = e[i.main] = {}, n[sa] = !0), n;
    }
  }
  function ri(r, e) {
    for (var t = 0; t < r.length; t++) r[t][1] || (r[t][1] = r[t][0]);
    return e = e || !1, function (i, n, a) {
      for (var o = {}, s = 0; s < r.length; s++) {
        var l = r[s][1];
        if (!(n && ae(n, l) >= 0 || a && ae(a, l) < 0)) {
          var u = i.getShallow(l, e);
          u != null && (o[r[s][0]] = u);
        }
      }
      return o;
    };
  }
  var VO = [["fill", "color"], ["shadowBlur"], ["shadowOffsetX"], ["shadowOffsetY"], ["opacity"], ["shadowColor"]],
    FO = ri(VO),
    zx = function () {
      function r() {}
      return r.prototype.getAreaStyle = function (e, t) {
        return FO(this, e, t);
      }, r;
    }();
  var ud = new Qr(50);
  function Bx(r) {
    if (typeof r == "string") {
      var e = ud.get(r);
      return e && e.image;
    } else return r;
  }
