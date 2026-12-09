function qd(t, e) {
      if (t.tag === 30) {
        var n = t.stateNode,
          i = t.memoizedProps,
          l = Gn(i, n),
          r = Pn(i.default, n.paired ? i.share : i.enter);
        r !== "none" ? Ur(t, l, r, null, !1) ? (Su(t), n.paired || e || Ar(t, i.onEnter)) : xn(t.child, !1) : Su(t);
      } else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) qd(t, e), t = t.sibling;else Su(t);
    }
    function kd(t) {
      if (Re !== null && Re.size !== 0) {
        var e = Re;
        if ((t.subtreeFlags & 18874368) !== 0) for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps,
                i = n.name;
              if (i != null && i !== "auto") {
                var l = e.get(i);
                if (l !== void 0) {
                  var r = Pn(n.default, n.share);
                  if (r !== "none" && (Ur(t, i, r, null, !1) ? (r = t.stateNode, l.paired = r, r.paired = l, Ar(t, n.onShare)) : xn(t.child, !1)), e.delete(i), e.size === 0) break;
                }
              }
            }
            kd(t);
          }
          t = t.sibling;
        }
      }
    }
    function Bd(t) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          n = Gn(e, t.stateNode),
          i = Re !== null ? Re.get(n) : void 0,
          l = Pn(e.default, i !== void 0 ? e.share : e.exit);
        l !== "none" && (Ur(t, n, l, null, !1) ? i !== void 0 ? (l = t.stateNode, i.paired = l, l.paired = i, Re.delete(n), Ar(t, e.onShare)) : Ar(t, e.onExit) : xn(t.child, !1)), Re !== null && kd(t);
      } else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) Bd(t), t = t.sibling;else Re !== null && kd(t);
    }
    function Lb(t) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            n = Gn(e, t.stateNode);
          e = Pn(e.default, e.update), t.flags &= -5, e !== "none" && Ur(t, n, e, t.memoizedState = [], !1);
        } else (t.subtreeFlags & 33554432) !== 0 && Lb(t);
        t = t.sibling;
      }
    }
    function Vd(t) {
      if ((t.subtreeFlags & 18874368) !== 0) for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, xn(t.child, !1));
          }
          Vd(t);
        }
        t = t.sibling;
      }
    }
    function wu(t) {
      if (t.tag === 30) t.stateNode.paired = null, xn(t.child, !1), Vd(t);else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) wu(t), t = t.sibling;else Vd(t);
    }
    function Hb(t) {
      for (t = t.child; t !== null;) t.tag === 30 ? xn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Hb(t), t = t.sibling;
    }
    function Zm(t, e, n, i, l, r, o) {
      for (var a = !1; e !== null;) {
        if (e.tag === 5) {
          var u = e.stateNode;
          if (r !== null && we < r.length) {
            var c = r[we],
              f = nm(u);
            (c.view || f.view) && (a = !0);
            var p;
            if (p = (t.flags & 4) === 0) if (f.clip) p = !0;else {
              p = c.rect;
              var s = f.rect;
              p = p.y !== s.y || p.x !== s.x || p.height !== s.height || p.width !== s.width;
            }
            p && (t.flags |= 4), f.abs ? f = !c.abs : (c = c.rect, f = f.rect, f = c.height !== f.height || c.width !== f.width), f && (t.flags |= 32);
          } else t.flags |= 32;
          (t.flags & 4) !== 0 && v1(u, we === 0 ? n : n + "_" + we, l), a && (t.flags & 4) !== 0 || (bn === null && (bn = []), bn.push(u, we === 0 ? i : i + "_" + we, e.memoizedProps)), we++;
        } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : Zm(t, e.child, n, i, l, r, o) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function Ub(t, e) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var n = t.memoizedProps,
            i = t.stateNode,
            l = Gn(n, i),
            r = Pn(n.default, n.update);
          if (e) {
            i = i.clones;
            var o = i === null ? null : i.map(jC);
          } else o = t.memoizedState, t.memoizedState = null;
          i = t;
          var a = t.child;
          we = 0, l = Zm(i, a, l, l, r, o, !1), (t.flags & 4) !== 0 && l && (e || Ar(t, n.onUpdate));
        } else (t.subtreeFlags & 33554432) !== 0 && Ub(t, e);
        t = t.sibling;
      }
    }
    var Zt = !1,
      vt = !1,
      hn = !1,
      Xf = !1,
      oy = typeof WeakSet == "function" ? WeakSet : Set,
      Ft = null,
      gn = !1,
      To = !1,
      Ju = !1,
      Yd = !1;
    function mC(t, e, n) {
      if (t = t.containerInfo, $d = Nr, t = w0(t), bm(t)) {
        if ("selectionStart" in t) var i = {
          start: t.selectionStart,
          end: t.selectionEnd
        };else t: {
          i = (i = t.ownerDocument) && i.defaultView || window;
          var l = i.getSelection && i.getSelection();
          if (l && l.rangeCount !== 0) {
            i = l.anchorNode;
            var r = l.anchorOffset,
              o = l.focusNode;
            l = l.focusOffset;
            try {
              i.nodeType, o.nodeType;
            } catch {
              i = null;
              break t;
            }
            var a = 0,
              u = -1,
              c = -1,
              f = 0,
              p = 0,
              s = t,
              d = null;
            e: for (;;) {
              for (var y; s !== i || r !== 0 && s.nodeType !== 3 || (u = a + r), s !== o || l !== 0 && s.nodeType !== 3 || (c = a + l), s.nodeType === 3 && (a += s.nodeValue.length), (y = s.firstChild) !== null;) d = s, s = y;
              for (;;) {
                if (s === t) break e;
                if (d === i && ++f === r && (u = a), d === o && ++p === l && (c = a), (y = s.nextSibling) !== null) break;
                s = d, d = s.parentNode;
              }
              s = y;
            }
            i = u === -1 || c === -1 ? null : {
              start: u,
              end: c
            };
          } else i = null;
        }
        i = i || {
          start: 0,
          end: 0
        };
      } else i = null;
      for (tm = {
        focusedElem: t,
        selectionRange: i
      }, Nr = !1, n = (n & 335544064) === n, Ft = e, e = n ? 9270 : 1024; Ft !== null;) {
        if (t = Ft, n && (i = t.deletions, i !== null)) for (r = 0; r < i.length; r++) n && Bd(i[r]);
        if (t.alternate === null && (t.flags & 2) !== 0) n && ly(t), iu(n);else {
          if (t.tag === 22) {
            if (i = t.alternate, t.memoizedState !== null) {
              i !== null && i.memoizedState === null && n && Bd(i), iu(n);
              continue;
            } else if (i !== null && i.memoizedState !== null) {
              n && ly(t), iu(n);
              continue;
            }
          }
          i = t.child, (t.subtreeFlags & e) !== 0 && i !== null ? (i.return = t, Ft = i) : (n && Lb(t), iu(n));
        }
      }
      Re = null;
    }
    function iu(t) {
      for (; Ft !== null;) {
        var e = Ft,
          n = t,
          i = e.alternate,
          l = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((l & 1024) !== 0 && i !== null) {
              n = void 0, l = i.memoizedProps, i = i.memoizedState;
              var r = e.stateNode;
              try {
                var o = pl(e.type, l);
                n = r.getSnapshotBeforeUpdate(o, i), r.__reactInternalSnapshotBeforeUpdate = n;
              } catch (a) {
                wt(e, e.return, a);
              }
            }
            break;
          case 3:
            if ((l & 1024) !== 0) {
              if (i = e.stateNode.containerInfo, n = i.nodeType, n === 9) im(i);else if (n === 1) switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  im(i);
                  break;
                default:
                  i.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n && i !== null && (n = Gn(i.memoizedProps, i.stateNode), l = e.memoizedProps, l = Pn(l.default, l.update), l !== "none" && Ur(i, n, l, i.memoizedState = [], !0));
            break;
          default:
            if ((l & 1024) !== 0) throw Error(U(163));
        }
        if (i = e.sibling, i !== null) {
          i.return = e.return, Ft = i;
          break;
        }
        Ft = e.return;
      }
    }
    function qb(t, e, n) {
      var i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          vn(t, n), i & 4 && aa(5, n);
          break;
        case 1:
          if (vn(t, n), i & 4) if (t = n.stateNode, e === null) try {
            t.componentDidMount();
          } catch (o) {
            wt(n, n.return, o);
          } else {
            var l = pl(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(l, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (o) {
              wt(n, n.return, o);
            }
          }
          i & 64 && Db(n), i & 512 && yn(n, n.return);
          break;
        case 3:
          if (vn(t, n), i & 64 && (t = n.updateQueue, t !== null)) {
            if (e = null, n.child !== null) switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
            try {
              B0(t, e);
            } catch (o) {
              wt(n, n.return, o);
            }
          }
          break;
        case 27:
          e === null && i & 4 && Rb(n);
        case 26:
        case 5:
          vn(t, n), e === null && i & 4 && Hd(n), i & 512 && yn(n, n.return);
          break;
        case 12:
          vn(t, n);
          break;
        case 31:
          vn(t, n), i & 4 && Yb(t, n);
          break;
        case 13:
          vn(t, n), i & 4 && jb(t, n), i & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = AC.bind(null, n), l2(t, n))));
          break;
        case 22:
          if (i = n.memoizedState !== null || Zt, !i) {
            var r = e !== null && e.memoizedState !== null || vt;
            e = Zt, l = vt, Zt = i, (vt = r) && !l ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), ln(t, n, i)) : vn(t, n), Zt = e, vt = l;
          }
          break;
        case 30:
          vn(t, n), i & 512 && yn(n, n.return);
          break;
        case 7:
          i & 512 && yn(n, n.return);
        default:
          vn(t, n);
      }
    }
    function jd(t, e) {
      for (t = t.child; t !== null;) kb(t, e), t = t.sibling;
    }
    function kb(t, e) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var n = t.stateNode;
            if (e) {
              var i = n.style;
              typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
            } else {
              var l = t.stateNode,
                r = t.memoizedProps.style,
                o = r != null && r.hasOwnProperty("display") ? r.display : null;
              l.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
            }
          } catch (u) {
            wt(t, t.return, u);
          }
          Xd(t, e);
          break;
        case 6:
          try {
            t.stateNode.nodeValue = e ? "" : t.memoizedProps, dt = !0;
          } catch (u) {
            wt(t, t.return, u);
          }
          break;
        case 18:
          try {
            var a = t.stateNode;
            e ? Ey(a, !0) : Ey(t.stateNode, !1);
          } catch (u) {
            wt(t, t.return, u);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && jd(t, e);
          break;
        default:
          jd(t, e);
      }
    }
    function Xd(t, e) {
      if (t.subtreeFlags & 67108864) for (t = t.child; t !== null;) {
        t: {
          var n = t,
            i = e;
          switch (n.tag) {
            case 4:
              kb(n, i);
              break t;
            case 22:
              n.memoizedState === null && Xd(n, i);
              break t;
            default:
              Xd(n, i);
          }
        }
        t = t.sibling;
      }
    }
    function Bb(t) {
      var e = t.alternate;
      e !== null && (t.alternate = null, Bb(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && rc(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
    }
    var Rt = null,
      be = !1;
    function nn(t, e, n) {
      for (n = n.child; n !== null;) Vb(t, e, n), n = n.sibling;
    }
    function Vb(t, e, n) {
      if (He && typeof He.onCommitFiberUnmount == "function") try {
        He.onCommitFiberUnmount(ta, n);
      } catch {}
      switch (n.tag) {
        case 26:
          vt || $t(n, e), nn(t, e, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !vt && (n = n.stateNode, n.parentNode.removeChild(n));
          break;
        case 27:
          vt || $t(n, e), _o(n);
          var i = Rt,
            l = be;
          Hi(n.type) && (Rt = n.stateNode, be = !1), nn(t, e, n), M1(n.stateNode, n.type, n.memoizedProps), Rt = i, be = l;
          break;
        case 5:
          vt || $t(n, e), _o(n);
        case 6:
          if (n.tag === 6 && _o(n), i = Rt, l = be, Rt = null, nn(t, e, n), Rt = i, be = l, Rt !== null) if (be) try {
            (Rt.nodeType === 9 ? Rt.body : Rt.nodeName === "HTML" ? Rt.ownerDocument.body : Rt).removeChild(n.stateNode), dt = !0;
          } catch (r) {
            wt(n, e, r);
          } else try {
            Rt.removeChild(n.stateNode), dt = !0;
          } catch (r) {
            wt(n, e, r);
          }
          break;
        case 18:
          Rt !== null && (be ? (t = Rt, wy(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.stateNode), Rr(t)) : wy(Rt, n.stateNode));
          break;
        case 4:
          i = Rt, l = be, Rt = n.stateNode.containerInfo, be = !0, nn(t, e, n), Rt = i, be = l;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Ri(2, n, e), vt || Ri(4, n, e), nn(t, e, n);
          break;
        case 1:
          vt || ($t(n, e), i = n.stateNode, typeof i.componentWillUnmount == "function" && zb(n, e, i)), nn(t, e, n);
          break;
        case 21:
          nn(t, e, n);
          break;
        case 22:
          vt = (i = vt) || n.memoizedState !== null, nn(t, e, n), vt = i;
          break;
        case 30:
          $t(n, e), nn(t, e, n);
          break;
        case 7:
          vt || $t(n, e), nn(t, e, n);
          break;
        default:
          nn(t, e, n);
      }
    }
    function Yb(t, e) {
      if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
        t = t.dehydrated;
        try {
          Rr(t);
        } catch (n) {
          wt(e, e.return, n);
        }
      }
    }
    function jb(t, e) {
      if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
        Rr(t);
      } catch (n) {
        wt(e, e.return, n);
      }
    }
    function pC(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return e === null && (e = t.stateNode = new oy()), e;
        case 22:
          return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new oy()), e;
        default:
          throw Error(U(435, t.tag));
      }
    }
    function lu(t, e) {
      var n = pC(t);
      e.forEach(function (i) {
        if (!n.has(i)) {
          n.add(i);
          var l = xC.bind(null, t, i);
          i.then(l, l);
        }
      });
    }
    function me(t, e, n) {
      var i = e.deletions;
      if (i !== null) for (var l = 0; l < i.length; l++) {
        var r = i[l],
          o = t,
          a = e,
          u = a;
        t: for (; u !== null;) {
          switch (u.tag) {
            case 27:
              if (Hi(u.type)) {
                Rt = u.stateNode, be = !1;
                break t;
              }
              break;
            case 5:
              Rt = u.stateNode, be = !1;
              break t;
            case 3:
            case 4:
              Rt = u.stateNode.containerInfo, be = !0;
              break t;
          }
          u = u.return;
        }
        if (Rt === null) throw Error(U(160));
        Vb(o, a, r), Rt = null, be = !1, o = r.alternate, o !== null && (o.return = null), r.return = null;
      }
      if (e.subtreeFlags & 13886) for (e = e.child; e !== null;) Xb(e, t, n), e = e.sibling;
    }
    var rn = null;
    function Xb(t, e, n) {
      var i = t.alternate,
        l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (l & 4 && (i = t.updateQueue, i = i !== null ? i.events : null, i !== null)) for (var r = 0; r < i.length; r++) {
            var o = i[r];
            o.ref.impl = o.nextImpl;
          }
          me(e, t, n), pe(t), l & 4 && (Ri(3, t, t.return), aa(3, t), Ri(5, t, t.return));
          break;
        case 1:
          me(e, t, n), pe(t), l & 512 && (vt || i === null || $t(i, i.return)), l & 64 && Zt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
          break;
        case 26:
          if (r = rn, me(e, t, n), pe(t), l & 512 && (vt || i === null || $t(i, i.return)), l & 4) if (l = i !== null ? i.memoizedState : null, n = t.memoizedState, i === null) {
            if (n === null) {
              if (t.stateNode === null) {
                if (Zt) t.stateNode = g1(t.type, t.memoizedProps, e.containerInfo, t);else {
                  t: {
                    e = t.type, n = t.memoizedProps, l = r.ownerDocument || r;
                    e: switch (e) {
                      case "title":
                        i = l.getElementsByTagName("title")[0], (!i || i[ia] || i[te] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = l.createElement(e), l.head.insertBefore(i, l.querySelector("head > title"))), le(i, e, n), i[te] = t, Jt(i), e = i;
                        break t;
                      case "link":
                        if (r = zy("link", "href", l).get(e + (n.href || ""))) {
                          for (o = 0; o < r.length; o++) if (i = r[o], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            r.splice(o, 1);
                            break e;
                          }
                        }
                        i = l.createElement(e), le(i, e, n), l.head.appendChild(i);
                        break;
                      case "meta":
                        if (r = zy("meta", "content", l).get(e + (n.content || ""))) {
                          for (o = 0; o < r.length; o++) if (i = r[o], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            r.splice(o, 1);
                            break e;
                          }
                        }
                        i = l.createElement(e), le(i, e, n), l.head.appendChild(i);
                        break;
                      default:
                        throw Error(U(468, e));
                    }
                    i[te] = t, Jt(i), e = i;
                  }
                  t.stateNode = e;
                }
              } else Zt || om(r, t.type, t.stateNode);
            } else t.stateNode = Dy(r, n, t.memoizedProps);
          } else l !== n ? (l === null ? (e = i.stateNode, e === null || vt || e.parentNode.removeChild(e)) : l.count--, n === null ? Zt || om(r, t.type, t.stateNode) : Dy(r, n, t.memoizedProps)) : n === null && t.stateNode !== null && Yf(t, t.memoizedProps, i.memoizedProps);
          break;
        case 27:
          me(e, t, n), pe(t), l & 512 && (vt || i === null || $t(i, i.return)), i !== null && l & 4 && Yf(t, t.memoizedProps, i.memoizedProps);
          break;
        case 5:
          if (r = hn, hn = !1, me(e, t, n), hn = r, pe(t), l & 512 && (vt || i === null || $t(i, i.return)), t.flags & 32) {
            e = t.stateNode;
            try {
              Er(e, ""), dt = !0;
            } catch (f) {
              wt(t, t.return, f);
            }
          }
          l & 4 && t.stateNode != null && (e = t.memoizedProps, Yf(t, e, i !== null ? i.memoizedProps : e)), l & 1024 && (Xf = !0);
          break;
        case 6:
          if (me(e, t, n), pe(t), l & 4) {
            if (t.stateNode === null) throw Error(U(162));
            e = t.memoizedProps, n = t.stateNode;
            try {
              n.nodeValue = e, dt = !0;
            } catch (f) {
              wt(t, t.return, f);
            }
          }
          break;
        case 3:
          if (dt = !1, Au = null, r = rn, rn = Jo(e.containerInfo), me(e, t, n), rn = r, pe(t), l & 4 && i !== null && i.memoizedState.isDehydrated) try {
            Rr(e.containerInfo);
          } catch (f) {
            wt(t, t.return, f);
          }
          Xf && (Xf = !1, Gb(t)), dt = !1;
          break;
        case 4:
          l = hn, hn = Zt, i = dv(), r = rn, rn = Jo(t.stateNode.containerInfo), me(e, t, n), pe(t), rn = r, dt && To && (Ju = !0), dt = i, hn = l;
          break;
        case 12:
          me(e, t, n), pe(t);
          break;
        case 31:
          me(e, t, n), pe(t), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, lu(t, e)));
          break;
        case 13:
          me(e, t, n), pe(t), t.child.flags & 8192 && t.memoizedState !== null != (i !== null && i.memoizedState !== null) && (yc = Le()), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, lu(t, e)));
          break;
        case 22:
          r = t.memoizedState !== null, o = i !== null && i.memoizedState !== null;
          var a = Zt,
            u = vt,
            c = hn;
          Zt = a || r, hn = c || r, vt = u || o, me(e, t, n), vt = u, hn = c, Zt = a, pe(t), l & 8192 && (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, !r || i === null || o || Zt || vt || (e = o || vt, n = Zt, i = vt, Zt = r || Zt, vt = e, ci(t, 2), Zt = n, vt = i), !r && hn || jd(t, r)), l & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, lu(t, n))));
          break;
        case 19:
          me(e, t, n), pe(t), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, lu(t, e)));
          break;
        case 30:
          l & 512 && (vt || i === null || $t(i, i.return)), l = dv(), r = To, o = (n & 335544064) === n, a = t.memoizedProps, To = o && Pn(a.default, a.update) !== "none", me(e, t, n), pe(t), o && i !== null && dt && (t.flags |= 4), To = r, dt = l;
          break;
        case 21:
          break;
        case 7:
          l & 512 && (vt || i === null || $t(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = t);
        default:
          me(e, t, n), pe(t);
      }
    }
    function pe(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var n, i = t.return; i !== null;) {
            if (Nb(i)) {
              n = i;
              break;
            }
            i = i.return;
          }
          i = null;
          for (var l = t.return; l !== null;) {
            if (Qm(l)) {
              var r = l.stateNode;
              i === null ? i = [r] : i.push(r);
            }
            if (Km(l)) break;
            l = l.return;
          }
          var o = i;
          if (n == null) throw Error(U(160));
          switch (n.tag) {
            case 27:
              var a = n.stateNode,
                u = jf(t);
              Zu(t, u, a, o);
              break;
            case 5:
              var c = n.stateNode;
              n.flags & 32 && (Er(c, ""), n.flags &= -33);
              var f = jf(t);
              Zu(t, f, c, o);
              break;
            case 3:
            case 4:
              var p = n.stateNode.containerInfo,
                s = jf(t);
              Ud(t, s, p, o);
              break;
            default:
              throw Error(U(161));
          }
        } catch (d) {
          wt(t, t.return, d);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function Gb(t) {
      if (t.subtreeFlags & 1024) for (t = t.child; t !== null;) {
        var e = t;
        Gb(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Nr = !0, e.reset(), Nr = !1), t = t.sibling;
      }
    }
    function Fl(t, e) {
      if (e.subtreeFlags & 9270) for (e = e.child; e !== null;) Kb(e, t), e = e.sibling;else Ub(e, !1);
    }
    function Kb(t, e) {
      var n = t.alternate;
      if (n === null) qd(t, !1);else switch (t.tag) {
        case 3:
          if (Yd = gn = !1, ry(), Fl(e, t), !gn && !Ju) {
            if (t = bn, t !== null) for (var i = 0; i < t.length; i += 3) {
              n = t[i];
              var l = t[i + 1];
              y1(n, t[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
                opacity: [0, 0],
                pointerEvents: ["none", "none"]
              }, {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(" + l + ")"
              });
            }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate({
              opacity: [0, 0],
              pointerEvents: ["none", "none"]
            }, {
              duration: 0,
              fill: "forwards",
              pseudoElement: "::view-transition-group(root)"
            }), t.animate({
              width: [0, 0],
              height: [0, 0]
            }, {
              duration: 0,
              fill: "forwards",
              pseudoElement: "::view-transition"
            })), Yd = !0;
          }
          bn = null;
          break;
        case 5:
          Fl(e, t);
          break;
        case 4:
          i = gn, gn = !1, Fl(e, t), gn && (Ju = !0), gn = i;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? qd(t, !1) : Fl(e, t));
          break;
        case 30:
          i = gn, l = ry(), gn = !1, Fl(e, t), gn && (t.flags |= 4);
          var r = t.memoizedProps,
            o = t.stateNode;
          e = Gn(r, o), o = Gn(n.memoizedProps, o);
          var a = Pn(r.default, r.update);
          a === "none" ? e = !1 : (r = n.memoizedState, n.memoizedState = null, n = t.child, we = 0, e = Zm(t, n, e, o, a, r, !0), we !== (r === null ? 0 : r.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Ar(t, t.memoizedProps.onUpdate), bn = l) : l !== null && (l.push.apply(l, bn), bn = l), gn = (t.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Fl(e, t);
      }
    }
    function vn(t, e) {
      if (e.subtreeFlags & 8772) for (e = e.child; e !== null;) qb(t, e.alternate, e), e = e.sibling;
    }
    function ci(t, e) {
      for (t = t.child; t !== null;) {
        var n = t,
          i = e;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Ri(4, n, n.return), ci(n, i);
            break;
          case 1:
            $t(n, n.return);
            var l = n.stateNode;
            typeof l.componentWillUnmount == "function" && zb(n, n.return, l), ci(n, i);
            break;
          case 27:
            (i & 2) !== 0 && M1(n.stateNode, n.type, n.memoizedProps);
          case 5:
            $t(n, n.return), n.tag !== 5 && n.tag !== 27 || _o(n), ci(n, i);
            break;
          case 6:
            _o(n);
            break;
          case 26:
            $t(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || vt || l.parentNode.removeChild(l), ci(n, i);
            break;
          case 22:
            n.memoizedState === null && ci(n, i);
            break;
          case 30:
            $t(n, n.return), ci(n, i);
            break;
          case 7:
            $t(n, n.return);
          default:
            ci(n, i);
        }
        t = t.sibling;
      }
    }
    function ln(t, e, n) {
      for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null;) {
        var i = e.alternate,
          l = t,
          r = e,
          o = r.flags,
          a = (n & 1) !== 0;
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            ln(l, r, n), aa(4, r);
            break;
          case 1:
            if (ln(l, r, n), i = r, l = i.stateNode, typeof l.componentDidMount == "function") try {
              l.componentDidMount();
            } catch (f) {
              wt(i, i.return, f);
            }
            if (i = r, l = i.updateQueue, l !== null) {
              var u = i.stateNode;
              try {
                var c = l.shared.hiddenCallbacks;
                if (c !== null) for (l.shared.hiddenCallbacks = null, l = 0; l < c.length; l++) k0(c[l], u);
              } catch (f) {
                wt(i, i.return, f);
              }
            }
            a && o & 64 && Db(r), yn(r, r.return);
            break;
          case 27:
            (n & 2) !== 0 && Rb(r);
          case 5:
            r.tag !== 5 && r.tag !== 27 || iy(r), ln(l, r, n), a && i === null && o & 4 && Hd(r), yn(r, r.return);
            break;
          case 6:
            iy(r);
            break;
          case 26:
            u = r.stateNode, r.memoizedState !== null || u === null || Zt || om(Jo(u.ownerDocument), r.type, u), ln(l, r, n), a && i === null && o & 4 && Hd(r), yn(r, r.return);
            break;
          case 12:
            ln(l, r, n);
            break;
          case 31:
            ln(l, r, n), a && o & 4 && Yb(l, r);
            break;
          case 13:
            ln(l, r, n), a && o & 4 && jb(l, r);
            break;
          case 22:
            r.memoizedState === null && ln(l, r, n), yn(r, r.return);
            break;
          case 30:
            ln(l, r, n), yn(r, r.return);
            break;
          case 7:
            yn(r, r.return);
          default:
            ln(l, r, n);
        }
        e = e.sibling;
      }
    }
    function Fm(t, e) {
      var n = null;
      t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && ra(n));
    }
    function Jm(t, e) {
      t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ra(t));
    }
    function Ge(t, e, n, i) {
      var l = (n & 335544064) === n;
      if (e.subtreeFlags & (l ? 10262 : 10256)) for (e = e.child; e !== null;) Qb(t, e, n, i), e = e.sibling;else l && Hb(e);
    }
    function Qb(t, e, n, i) {
      var l = (n & 335544064) === n;
      l && e.alternate === null && e.return !== null && e.return.alternate !== null && wu(e);
      var r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ge(t, e, n, i), r & 2048 && aa(9, e);
          break;
        case 1:
          Ge(t, e, n, i);
          break;
        case 3:
          Ge(t, e, n, i), l && Yd && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), r & 2048 && (r = null, e.alternate !== null && (r = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== r && (e.refCount++, r != null && ra(r)));
          break;
        case 12:
          if (r & 2048) {
            Ge(t, e, n, i), r = e.stateNode;
            try {
              var o = e.memoizedProps,
                a = o.id,
                u = o.onPostCommit;
              typeof u == "function" && u(a, e.alternate === null ? "mount" : "update", r.passiveEffectDuration, -0);
            } catch (c) {
              wt(e, e.return, c);
            }
          } else Ge(t, e, n, i);
          break;
        case 31:
          Ge(t, e, n, i);
          break;
        case 13:
          Ge(t, e, n, i);
          break;
        case 23:
          break;
        case 22:
          o = e.stateNode, a = e.alternate, e.memoizedState !== null ? (l && a !== null && a.memoizedState === null && wu(a), o._visibility & 2 ? Ge(t, e, n, i) : Lo(t, e)) : (l && a !== null && a.memoizedState !== null && wu(e), o._visibility & 2 ? Ge(t, e, n, i) : (o._visibility |= 2, Pl(t, e, n, i, (e.subtreeFlags & 10256) !== 0 || !1))), r & 2048 && Fm(a, e);
          break;
        case 24:
          Ge(t, e, n, i), r & 2048 && Jm(e.alternate, e);
          break;
        case 30:
          l && (r = e.alternate, r !== null && (xn(r.child, !0), xn(e.child, !0))), Ge(t, e, n, i);
          break;
        default:
          Ge(t, e, n, i);
      }
    }
    function Pl(t, e, n, i, l) {
      for (l = l && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null;) {
        var r = t,
          o = e,
          a = n,
          u = i,
          c = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            Pl(r, o, a, u, l), aa(8, o);
            break;
          case 23:
            break;
          case 22:
            var f = o.stateNode;
            o.memoizedState !== null ? f._visibility & 2 ? Pl(r, o, a, u, l) : Lo(r, o) : (f._visibility |= 2, Pl(r, o, a, u, l)), l && c & 2048 && Fm(o.alternate, o);
            break;
          case 24:
            Pl(r, o, a, u, l), l && c & 2048 && Jm(o.alternate, o);
            break;
          default:
            Pl(r, o, a, u, l);
        }
        e = e.sibling;
      }
    }
    function Lo(t, e) {
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) {
        var n = t,
          i = e,
          l = i.flags;
        switch (i.tag) {
          case 22:
            Lo(n, i), l & 2048 && Fm(i.alternate, i);
            break;
          case 24:
            Lo(n, i), l & 2048 && Jm(i.alternate, i);
            break;
          default:
            Lo(n, i);
        }
        e = e.sibling;
      }
    }
    var tl = 8192;
    function Ii(t, e, n) {
      if (t.subtreeFlags & tl) for (t = t.child; t !== null;) Zb(t, e, n), t = t.sibling;
    }
    function Zb(t, e, n) {
      switch (t.tag) {
        case 26:
          Ii(t, e, n), t.flags & tl && (t.memoizedState !== null ? y2(n, rn, t.memoizedState, t.memoizedProps) : (t = t.stateNode, (e & 335544128) === e && Ry(n, t)));
          break;
        case 5:
          Ii(t, e, n), t.flags & tl && (t = t.stateNode, (e & 335544128) === e && Ry(n, t));
          break;
        case 3:
        case 4:
          var i = rn;
          rn = Jo(t.stateNode.containerInfo), Ii(t, e, n), rn = i;
          break;
        case 22:
          t.memoizedState === null && (i = t.alternate, i !== null && i.memoizedState !== null ? (i = tl, tl = 16777216, Ii(t, e, n), tl = i) : Ii(t, e, n));
          break;
        case 30:
          if ((t.flags & tl) !== 0 && (i = t.memoizedProps.name, i != null && i !== "auto")) {
            var l = t.stateNode;
            l.paired = null, Re === null && (Re = new Map()), Re.set(i, l);
          }
          Ii(t, e, n);
          break;
        default:
          Ii(t, e, n);
      }
    }
    function Fb(t) {
      var e = t.alternate;
      if (e !== null && (t = e.child, t !== null)) {
        e.child = null;
        do e = t.sibling, t.sibling = null, t = e; while (t !== null);
      }
    }
    function go(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null) for (var n = 0; n < e.length; n++) {
          var i = e[n];
          Ft = i, Pb(i, t);
        }
        Fb(t);
      }
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Jb(t), t = t.sibling;
    }
    function Jb(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          go(t), t.flags & 2048 && Ri(9, t, t.return);
          break;
        case 3:
          go(t);
          break;
        case 12:
          go(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Eu(t)) : go(t);
          break;
        default:
          go(t);
      }
    }
    function Eu(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null) for (var n = 0; n < e.length; n++) {
          var i = e[n];
          Ft = i, Pb(i, t);
        }
        Fb(t);
      }
      for (t = t.child; t !== null;) {
        switch (e = t, e.tag) {
          case 0:
          case 11:
          case 15:
            Ri(8, e, e.return), Eu(e);
            break;
          case 22:
            n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Eu(e));
            break;
          default:
            Eu(e);
        }
        t = t.sibling;
      }
    }
    function Pb(t, e) {
      for (; Ft !== null;) {
        var n = Ft;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Ri(8, n, e);
            break;
          case 23:
          case 22:
            if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
              var i = n.memoizedState.cachePool.pool;
              i != null && i.refCount++;
            }
            break;
          case 24:
            ra(n.memoizedState.cache);
        }
        if (i = n.child, i !== null) i.return = n, Ft = i;else t: for (n = t; Ft !== null;) {
          i = Ft;
          var l = i.sibling,
            r = i.return;
          if (Bb(i), i === n) {
            Ft = null;
            break t;
          }
          if (l !== null) {
            l.return = r, Ft = l;
            break t;
          }
          Ft = r;
        }
      }
    }
    var hC = {
        getCacheForType: function (t) {
          var e = ee(Bt),
            n = e.data.get(t);
          return n === void 0 && (n = t(), e.data.set(t, n)), n;
        },
        cacheSignal: function () {
          return ee(Bt).controller.signal;
        }
      },
      gC = typeof WeakMap == "function" ? WeakMap : Map,
      pt = 0,
      Tt = null,
      ut = null,
      ct = 0,
      bt = 0,
      De = null,
      gi = !1,
      qr = !1,
      Pm = !1,
      Fn = 0,
      Ut = 0,
      _i = 0,
      al = 0,
      Pu = 0,
      _e = 0,
      Or = 0,
      Ho = null,
      Se = null,
      Gd = !1,
      yc = 0,
      Ib = 0,
      Iu = 1 / 0,
      Wu = null,
      Ai = null,
      _t = 0,
      an = null,
      hl = null,
      An = 0,
      Kd = 0,
      Qd = null,
      Wb = null,
      vr = null,
      yr = null,
      br = null,
      Uo = 0,
      Tu = null;
    function qe() {
      return (pt & 2) !== 0 && ct !== 0 ? ct & -ct : $.T !== null ? Wm() : n0();
    }
    function $b() {
      if (_e === 0) if ((ct & 536870912) === 0 || ot) {
        var t = Ka;
        Ka <<= 1, (Ka & 3932160) === 0 && (Ka = 262144), _e = t;
      } else _e = 536870912;
      return t = re.current, t !== null && (t.flags |= 32), _e;
    }
    function Ar(t, e) {
      if (e != null) {
        var n = t.stateNode,
          i = n.ref;
        i === null && (i = n.ref = S1(Gn(t.memoizedProps, n))), yr === null && (yr = []), yr.push(e.bind(null, i));
      }
    }
    function Te(t, e, n) {
      (t === Tt && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null) && (xr(t, 0), vi(t, ct, _e, !1)), na(t, n), ((pt & 2) === 0 || t !== Tt) && (t === Tt && ((pt & 2) === 0 && (al |= n), Ut === 4 && vi(t, ct, _e, !1)), Cn(t));
    }
    function t1(t, e, n) {
      if ((pt & 6) !== 0) throw Error(U(327));
      var i = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || ea(t, e),
        l = i ? bC(t, e) : Gf(t, e, !0),
        r = i;
      do {
        if (l === 0) {
          qr && !i && vi(t, e, 0, !1);
          break;
        } else {
          if (n = t.current.alternate, r && !vC(n)) {
            l = Gf(t, e, !1), r = !1;
            continue;
          }
          if (l === 2) {
            if (r = e, t.errorRecoveryDisabledLanes & r) var o = 0;else o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
            if (o !== 0) {
              e = o;
              t: {
                var a = t;
                l = Ho;
                var u = a.current.memoizedState.isDehydrated;
                if (u && (xr(a, o).flags |= 256), o = Gf(a, o, !1), o !== 2 && o !== 6) {
                  if (Pm && !u) {
                    a.errorRecoveryDisabledLanes |= r, al |= r, l = 4;
                    break t;
                  }
                  r = Se, Se = l, r !== null && (Se === null ? Se = r : Se.push.apply(Se, r));
                }
                l = o;
              }
              if (r = !1, l !== 2) continue;
            }
          }
          if (l === 1) {
            xr(t, 0), vi(t, e, 0, !0);
            break;
          }
          t: {
            switch (i = t, r = l, r) {
              case 0:
              case 1:
                throw Error(U(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                vi(i, e, _e, !gi);
                break t;
              case 2:
                Se = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(U(329));
            }
            if ((e & 62914560) === e && (l = yc + 300 - Le(), 10 < l)) {
              if (vi(i, e, _e, !gi), lc(i, 0, !0) !== 0) break t;
              An = e, i.timeoutHandle = tp(ay.bind(null, i, n, Se, Wu, Gd, e, _e, al, Or, gi, r, "Throttled", -0, 0), l);
              break t;
            }
            ay(i, n, Se, Wu, Gd, e, _e, al, Or, gi, r, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Cn(t);
    }
    function ay(t, e, n, i, l, r, o, a, u, c, f, p, s, d) {
      t.timeoutHandle = -1;
      var y = e.subtreeFlags,
        S = (r & 335544064) === r;
      if (p = null, (S || y & 8192 || (y & 16785408) === 16785408) && (p = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: wn
      }, Re = null, Zb(e, r, p), S && (y = p, S = t.containerInfo, S = (S.nodeType === 9 ? S : S.ownerDocument).__reactViewTransition, S != null && (y.count++, y.waitingForViewTransition = !0, y = Po.bind(y), S.finished.then(y, y))), y = (r & 62914560) === r ? yc - Le() : (r & 4194048) === r ? Ib - Le() : 0, y = b2(p, y), y !== null)) {
        An = r, t.cancelPendingCommit = y(cy.bind(null, t, e, r, n, i, l, o, a, u, c, f, p, null, s, d)), vi(t, r, o, !c);
        return;
      }
      cy(t, e, r, n, i, l, o, a, u, c, f, p);
    }
    function vC(t) {
      for (var e = t;;) {
        var n = e.tag;
        if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null))) for (var i = 0; i < n.length; i++) {
          var l = n[i],
            r = l.getSnapshot;
          l = l.value;
          try {
            if (!ke(r(), l)) return !1;
          } catch {
            return !1;
          }
        }
        if (n = e.child, e.subtreeFlags & 16384 && n !== null) n.return = e, e = n;else {
          if (e === t) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
      }
      return !0;
    }
    function vi(t, e, n, i) {
      e = Iy(t, e), e &= ~Pu, e &= ~al, t.suspendedLanes |= e, t.pingedLanes &= ~e, i && (t.warmLanes |= e), i = t.expirationTimes;
      for (var l = e; 0 < l;) {
        var r = 31 - Ue(l),
          o = 1 << r;
        i[r] = -1, l &= ~o;
      }
      n !== 0 && $y(t, n, e);
    }
    function bc() {
      return (pt & 6) === 0 ? (ua(0, !1), !1) : !0;
    }
    function Im() {
      if (ut !== null) {
        if (bt === 0) var t = ut.return;else t = ut, Vn = Sl = null, Lm(t), pr = null, Xo = 0, t = ut;
        for (; t !== null;) Cb(t.alternate, t), t = t.return;
        ut = null;
      }
    }
    function xr(t, e) {
      var n = t.timeoutHandle;
      return n !== -1 && (t.timeoutHandle = -1, BC(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), An = 0, Im(), Tt = t, ut = n = Yn(t.current, null), ct = e, bt = 0, De = null, gi = !1, qr = ea(t, e), Pm = !1, Or = _e = Pu = al = _i = Ut = 0, Se = Ho = null, Gd = !1, Fn = Iy(t, e), cc(), n;
    }
    function e1(t, e) {
      it = null, $.H = Gu, e === Hr || e === dc ? (e = Lv(), bt = 3) : e === xm ? (e = Lv(), bt = 4) : bt = e === jm ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, De = e, ut === null && (Ut = 1, Ku(t, Je(e, t.current)));
    }
    function n1() {
      var t = re.current;
      return t === null ? !0 : (ct & 4194048) === ct ? ce === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? t === ce : !1;
    }
    function i1() {
      var t = $.H;
      return $.H = Gu, t === null ? Gu : t;
    }
    function l1() {
      var t = $.A;
      return $.A = hC, t;
    }
    function $u() {
      Ut = 4, gi || (ct & 4194048) !== ct && re.current !== null || (qr = !0), (_i & 134217727) === 0 && (al & 134217727) === 0 || Tt === null || vi(Tt, ct, _e, !1);
    }
    function Gf(t, e, n) {
      var i = pt;
      pt |= 2;
      var l = i1(),
        r = l1();
      (Tt !== t || ct !== e) && (Wu = null, xr(t, e)), e = !1;
      var o = Ut;
      t: do try {
        if (bt !== 0 && ut !== null) {
          var a = ut,
            u = De;
          switch (bt) {
            case 8:
              Im(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              re.current === null && (e = !0);
              var c = bt;
              if (bt = 0, De = null, cr(t, a, u, c), n && qr) {
                o = 0;
                break t;
              }
              break;
            default:
              c = bt, bt = 0, De = null, cr(t, a, u, c);
          }
        }
        yC(), o = Ut;
        break;
      } catch (f) {
        e1(t, f);
      } while (!0);
      return e && t.shellSuspendCounter++, Vn = Sl = null, pt = i, $.H = l, $.A = r, ut === null && (Tt = null, ct = 0, cc()), o;
    }
    function yC() {
      for (; ut !== null;) r1(ut);
    }
    function bC(t, e) {
      var n = pt;
      pt |= 2;
      var i = i1(),
        l = l1();
      Tt !== t || ct !== e ? (Wu = null, Iu = Le() + 500, xr(t, e)) : qr = ea(t, e);
      t: do try {
        if (bt !== 0 && ut !== null) {
          e = ut;
          var r = De;
          e: switch (bt) {
            case 1:
              bt = 0, De = null, cr(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (_v(r)) {
                bt = 0, De = null, uy(e);
                break;
              }
              e = function () {
                bt !== 2 && bt !== 9 || Tt !== t || (bt = 7), Cn(t);
              }, r.then(e, e);
              break t;
            case 3:
              bt = 7;
              break t;
            case 4:
              bt = 5;
              break t;
            case 7:
              _v(r) ? (bt = 0, De = null, uy(e)) : (bt = 0, De = null, cr(t, e, r, 7));
              break;
            case 5:
              var o = null;
              switch (ut.tag) {
                case 26:
                  o = ut.memoizedState;
                case 5:
                case 27:
                  var a = ut;
                  if (o ? z1(o) : a.stateNode.complete) {
                    bt = 0, De = null;
                    var u = a.sibling;
                    if (u !== null) ut = u;else {
                      var c = a.return;
                      c !== null ? (ut = c, Sc(c)) : ut = null;
                    }
                    break e;
                  }
              }
              bt = 0, De = null, cr(t, e, r, 5);
              break;
            case 6:
              bt = 0, De = null, cr(t, e, r, 6);
              break;
            case 8:
              Im(), Ut = 6;
              break t;
            default:
              throw Error(U(462));
          }
        }
        SC();
        break;
      } catch (f) {
        e1(t, f);
      } while (!0);
      return Vn = Sl = null, $.H = i, $.A = l, pt = n, ut !== null ? 0 : (Tt = null, ct = 0, cc(), Ut);
    }
    function SC() {
      for (; ut !== null && !qx();) r1(ut);
    }
    function r1(t) {
      var e = Mb(t.alternate, t, Fn);
      t.memoizedProps = t.pendingProps, e === null ? Sc(t) : ut = e;
    }
    function uy(t) {
      var e = t,
        n = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = Pv(n, e, e.pendingProps, e.type, void 0, ct);
          break;
        case 11:
          e = Pv(n, e, e.pendingProps, e.type.render, e.ref, ct);
          break;
        case 5:
          Lm(e);
          var i = e;
          i === Pt && (ot ? (qu(i), i.tag === 5 && i.stateNode != null && (Mt = i.stateNode)) : (qu(i), ot = !0));
        default:
          Cb(n, e), e = ut = D0(e, Fn), e = Mb(n, e, Fn);
      }
      t.memoizedProps = t.pendingProps, e === null ? Sc(t) : ut = e;
    }
    function cr(t, e, n, i) {
      Vn = Sl = null, Lm(e), pr = null, Xo = 0;
      var l = e.return;
      try {
        if (aC(t, l, e, n, ct)) {
          Ut = 1, Ku(t, Je(n, t.current)), ut = null;
          return;
        }
      } catch (r) {
        if (l !== null) throw ut = l, r;
        Ut = 1, Ku(t, Je(n, t.current)), ut = null;
        return;
      }
      e.flags & 32768 ? (ot || i === 1 ? t = !0 : qr || (ct & 536870912) !== 0 ? t = !1 : (gi = t = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = re.current, i !== null && i.tag === 13 && (i.flags |= 16384))), o1(e, t)) : Sc(e);
    }
    function Sc(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          o1(e, gi);
          return;
        }
        t = e.return;
        var n = fC(e.alternate, e, Fn);
        if (n !== null) {
          ut = n;
          return;
        }
        if (e = e.sibling, e !== null) {
          ut = e;
          return;
        }
        ut = e = t;
      } while (e !== null);
      Ut === 0 && (Ut = 5);
    }
    function o1(t, e) {
      do {
        var n = dC(t.alternate, t);
        if (n !== null) {
          n.flags &= 32767, ut = n;
          return;
        }
        if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
          ut = t;
          return;
        }
        ut = t = n;
      } while (t !== null);
      Ut = 6, ut = null;
    }
    function cy(t, e, n, i, l, r, o, a, u, c, f, p) {
      t.cancelPendingCommit = null;
      do wc(); while (_t !== 0);
      if ((pt & 6) !== 0) throw Error(U(327));
      if (e !== null) {
        if (e === t.current) throw Error(U(177));
        t === Tt && (ut = Tt = null, ct = 0), hl = e, an = t, An = n, Qd = l, Wb = i, wC(t, e, n, o, a, u, p);
      }
    }
    function wC(t, e, n, i, l, r, o) {
      var a = e.lanes | e.childLanes;
      if (Kd = a, a |= Sm, Zx(t, n, a, i, l, r), yr = null, (n & 335544064) === n ? (br = JM(t), i = 10262) : (br = null, i = 10256), (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, MC(Ru, function () {
        return Pd(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), Fu = !1, i = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || i) {
        i = $.T, $.T = null, l = ht.p, ht.p = 2, r = pt, pt |= 4;
        try {
          mC(t, e, n);
        } finally {
          pt = r, ht.p = l, $.T = i;
        }
      }
      _t = 1, Fu ? vr = KC(o, t.containerInfo, br, Zd, Fd, TC, Jd, Pd, EC, null, null) : (Zd(), Fd(), Jd());
    }
    function EC(t) {
      if (_t !== 0) {
        var e = an.onRecoverableError;
        e(t, {
          componentStack: null
        });
      }
    }
    function TC() {
      _t === 3 && (_t = 0, Kb(hl, an), _t = 4);
    }
    function Zd() {
      if (_t === 1) {
        _t = 0;
        var t = an,
          e = hl,
          n = An,
          i = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || i) {
          i = $.T, $.T = null;
          var l = ht.p;
          ht.p = 2;
          var r = pt;
          pt |= 4;
          try {
            To = Ju = !1, Xb(e, t, n), n = tm;
            var o = w0(t.containerInfo),
              a = n.focusedElem,
              u = n.selectionRange;
            if (o !== a && a && a.ownerDocument && S0(a.ownerDocument.documentElement, a)) {
              if (u !== null && bm(a)) {
                var c = u.start,
                  f = u.end;
                if (f === void 0 && (f = c), "selectionStart" in a) a.selectionStart = c, a.selectionEnd = Math.min(f, a.value.length);else {
                  var p = a.ownerDocument || document,
                    s = p && p.defaultView || window;
                  if (s.getSelection) {
                    var d = s.getSelection(),
                      y = a.textContent.length,
                      S = Math.min(u.start, y),
                      O = u.end === void 0 ? S : Math.min(u.end, y);
                    !d.extend && S > O && (o = O, O = S, S = o);
                    var h = Av(a, S),
                      m = Av(a, O);
                    if (h && m && (d.rangeCount !== 1 || d.anchorNode !== h.node || d.anchorOffset !== h.offset || d.focusNode !== m.node || d.focusOffset !== m.offset)) {
                      var g = p.createRange();
                      g.setStart(h.node, h.offset), d.removeAllRanges(), S > O ? (d.addRange(g), d.extend(m.node, m.offset)) : (g.setEnd(m.node, m.offset), d.addRange(g));
                    }
                  }
                }
              }
              for (p = [], d = a; d = d.parentNode;) d.nodeType === 1 && p.push({
                element: d,
                left: d.scrollLeft,
                top: d.scrollTop
              });
              for (typeof a.focus == "function" && a.focus(), a = 0; a < p.length; a++) {
                var v = p[a];
                v.element.scrollLeft = v.left, v.element.scrollTop = v.top;
              }
            }
            Nr = !!$d, tm = $d = null;
          } finally {
            pt = r, ht.p = l, $.T = i;
          }
        }
        t.current = e, _t = 2;
      }
    }
    function Fd() {
      if (_t === 2) {
        _t = 0;
        var t = an,
          e = hl,
          n = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || n) {
          n = $.T, $.T = null;
          var i = ht.p;
          ht.p = 2;
          var l = pt;
          pt |= 4;
          try {
            qb(t, e.alternate, e);
          } finally {
            pt = l, ht.p = i, $.T = n;
          }
        }
        _t = 3;
      }
    }
    function Jd() {
      if (_t === 4 || _t === 3) {
        _t = 0;
        var t = vr;
        vr = null, kx();
        var e = an,
          n = hl,
          i = An,
          l = Wb,
          r = (i & 335544064) === i ? 10262 : 10256;
        if ((n.subtreeFlags & r) !== 0 || (n.flags & r) !== 0 ? _t = 5 : (_t = 0, hl = an = null, a1(e, e.pendingLanes)), r = e.pendingLanes, r === 0 && (Ai = null), mm(i), n = n.stateNode, He && typeof He.onCommitFiberRoot == "function") try {
          He.onCommitFiberRoot(ta, n, void 0, (n.current.flags & 128) === 128);
        } catch {}
        if (l !== null) {
          n = $.T, r = ht.p, ht.p = 2, $.T = null;
          try {
            for (var o = e.onRecoverableError, a = 0; a < l.length; a++) {
              var u = l[a];
              o(u.value, {
                componentStack: u.stack
              });
            }
          } finally {
            $.T = n, ht.p = r;
          }
        }
        if (l = yr, o = br, br = null, l !== null && (yr = null, o === null && (o = []), t !== null)) for (u = 0; u < l.length; u++) n = (0, l[u])(o), n !== void 0 && t.finished.finally(n);
        (An & 3) !== 0 && wc(), Cn(e), r = e.pendingLanes, (i & 261930) !== 0 && (r & 42) !== 0 ? e === Tu ? Uo++ : (Uo = 0, Tu = e) : (Uo = 0, Tu = null), ua(0, !1);
      }
    }
    function a1(t, e) {
      (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, ra(e)));
    }
    function wc() {
      return vr !== null && (vr.skipTransition(), vr = null), Zd(), Fd(), Jd(), Pd();
    }
    function Pd() {
      if (_t !== 5) return !1;
      var t = an,
        e = Kd;
      Kd = 0;
      var n = mm(An),
        i = $.T,
        l = ht.p;
      try {
        ht.p = 32 > n ? 32 : n, $.T = null, n = Qd, Qd = null;
        var r = an,
          o = An;
        if (_t = 0, hl = an = null, An = 0, (pt & 6) !== 0) throw Error(U(331));
        var a = pt;
        if (pt |= 4, Jb(r.current), Qb(r, r.current, o, n), pt = a, ua(0, !1), He && typeof He.onPostCommitFiberRoot == "function") try {
          He.onPostCommitFiberRoot(ta, r);
        } catch {}
        return !0;
      } finally {
        ht.p = l, $.T = i, a1(t, e);
      }
    }
    function sy(t, e, n) {
      e = Je(n, e), e = Dd(t.stateNode, e, 2), t = Ei(t, e, 2), t !== null && (na(t, 2), Cn(t));
    }
    function wt(t, e, n) {
      if (t.tag === 3) sy(t, t, n);else for (; e !== null;) {
        if (e.tag === 3) {
          sy(e, t, n);
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Ai === null || !Ai.has(i))) {
            t = Je(n, t), n = Eb(2), i = Ei(e, n, 2), i !== null && (Tb(n, i, e, t), na(i, 2), Cn(i));
            break;
          }
        }
        e = e.return;
      }
    }
    function Kf(t, e, n) {
      var i = t.pingCache;
      if (i === null) {
        i = t.pingCache = new gC();
        var l = new Set();
        i.set(e, l);
      } else l = i.get(e), l === void 0 && (l = new Set(), i.set(e, l));
      l.has(n) || (Pm = !0, l.add(n), t = OC.bind(null, t, e, n), e.then(t, t));
    }
    function OC(t, e, n) {
      var i = t.pingCache;
      i !== null && i.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, Tt === t && (ct & n) === n && ((Ut === 4 || Ut === 3 && (ct & 62914560) === ct && 300 > Le() - yc) && (pt & 2) === 0 ? xr(t, 0) : Pu |= n, Or === ct && (Or = 0)), Cn(t);
    }
    function u1(t, e) {
      e === 0 && (e = Wy()), t = bl(t, e), t !== null && (na(t, e), Cn(t));
    }
    function AC(t) {
      var e = t.memoizedState,
        n = 0;
      e !== null && (n = e.retryLane), u1(t, n);
    }
    function xC(t, e) {
      var n = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var i = t.stateNode,
            l = t.memoizedState;
          l !== null && (n = l.retryLane);
          break;
        case 19:
          i = t.stateNode;
          break;
        case 22:
          i = t.stateNode._retryCache;
          break;
        default:
          throw Error(U(314));
      }
      i !== null && i.delete(e), u1(t, n);
    }
    function MC(t, e) {
      return fm(t, e);
    }
    var Mr = null,
      Il = null,
      Id = !1,
      tc = !1,
      Qf = !1,
      yi = 0;
    function Cn(t) {
      t !== Il && t.next === null && (Il === null ? Mr = Il = t : Il = Il.next = t), tc = !0, Id || (Id = !0, DC());
    }
    function ua(t, e) {
      if (!Qf && tc) {
        Qf = !0;
        do for (var n = !1, i = Mr; i !== null;) {
          if (!e) if (t !== 0) {
            var l = i.pendingLanes;
            if (l === 0) var r = 0;else {
              var o = i.suspendedLanes,
                a = i.pingedLanes;
              r = (1 << 31 - Ue(42 | t) + 1) - 1, r &= l & ~(o & ~a), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (n = !0, fy(i, r));
          } else r = ct, r = lc(i, i === Tt ? r : 0, i.cancelPendingCommit !== null || i.timeoutHandle !== -1), (r & 3) === 0 || ea(i, r) || (n = !0, fy(i, r));
          i = i.next;
        } while (n);
        Qf = !1;
      }
    }
    function CC() {
      c1();
    }
    function c1() {
      tc = Id = !1;
      var t = 0;
      yi !== 0 && kC() && (t = yi);
      for (var e = Le(), n = null, i = Mr; i !== null;) {
        var l = i.next,
          r = s1(i, e);
        r === 0 ? (i.next = null, n === null ? Mr = l : n.next = l, l === null && (Il = n)) : (n = i, (t !== 0 || (r & 3) !== 0) && (tc = !0)), i = l;
      }
      _t !== 0 && _t !== 5 || ua(t, !1), yi !== 0 && (yi = 0);
    }
    function s1(t, e) {
      for (var n = t.suspendedLanes, i = t.pingedLanes, l = t.expirationTimes, r = t.pendingLanes & -62914561; 0 < r;) {
        var o = 31 - Ue(r),
          a = 1 << o,
          u = l[o];
        u === -1 ? ((a & n) === 0 || (a & i) !== 0) && (l[o] = Qx(a, e)) : u <= e && (t.expiredLanes |= a), r &= ~a;
      }
      if (e = Tt, n = ct, n = lc(t, t === e ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), i = t.callbackNode, n === 0 || t === e && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null) return i !== null && i !== null && Of(i), t.callbackNode = null, t.callbackPriority = 0;
      if ((n & 3) === 0 || ea(t, n)) {
        if (e = n & -n, e === t.callbackPriority) return e;
        switch (i !== null && Of(i), mm(n)) {
          case 2:
          case 8:
            n = Jy;
            break;
          case 32:
            n = Ru;
            break;
          case 268435456:
            n = Py;
            break;
          default:
            n = Ru;
        }
        return i = f1.bind(null, t), n = fm(n, i), t.callbackPriority = e, t.callbackNode = n, e;
      }
      return i !== null && i !== null && Of(i), t.callbackPriority = 2, t.callbackNode = null, 2;
    }
    function f1(t, e) {
      if (_t !== 0 && _t !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
      var n = t.callbackNode;
      if (wc() && t.callbackNode !== n) return null;
      var i = ct;
      return i = lc(t, t === Tt ? i : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), i === 0 ? null : (t1(t, i, e), s1(t, Le()), t.callbackNode != null && t.callbackNode === n ? f1.bind(null, t) : null);
    }
    function fy(t, e) {
      if (wc()) return null;
      t1(t, e, !0);
    }
    function DC() {
      VC(function () {
        (pt & 6) !== 0 ? fm(Fy, CC) : c1();
      });
    }
    function Wm() {
      if (yi === 0) {
        var t = fl;
        t === 0 && (t = Ga, Ga <<= 1, (Ga & 261888) === 0 && (Ga = 256)), yi = t;
      }
      return yi;
    }
    function dy(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : fu(t);
    }
    function zC(t, e, n, i, l) {
      if (e === "submit" && n && n.stateNode === l) {
        var r = dy((l[Ae] || null).action),
          o = i.submitter;
        o && (e = (e = o[Ae] || null) ? dy(e.formAction) : o.getAttribute("formAction"), e !== null && (r = e, o = null));
        var a = new oc("action", "action", null, i, l);
        t.push({
          event: a,
          listeners: [{
            instance: null,
            listener: function () {
              if (i.defaultPrevented) {
                if (yi !== 0) {
                  var u = new FormData(l, o);
                  Md(n, {
                    pending: !0,
                    data: u,
                    method: l.method,
                    action: r
                  }, null, u);
                }
              } else typeof r == "function" && (a.preventDefault(), u = new FormData(l, o), Md(n, {
                pending: !0,
                data: u,
                method: l.method,
                action: r
              }, r, u));
            },
            currentTarget: l
          }]
        });
      }
    }
    for (ru = 0; ru < gd.length; ru++) ou = gd[ru], my = ou.toLowerCase(), py = ou[0].toUpperCase() + ou.slice(1), un(my, "on" + py);
    var ou, my, py, ru;
    un(T0, "onAnimationEnd");
    un(O0, "onAnimationIteration");
    un(A0, "onAnimationStart");
    un("dblclick", "onDoubleClick");
    un("focusin", "onFocus");
    un("focusout", "onBlur");
    un(YM, "onTransitionRun");
    un(jM, "onTransitionStart");
    un(XM, "onTransitionCancel");
    un(x0, "onTransitionEnd");
    wr("onMouseEnter", ["mouseout", "mouseover"]);
    wr("onMouseLeave", ["mouseout", "mouseover"]);
    wr("onPointerEnter", ["pointerout", "pointerover"]);
    wr("onPointerLeave", ["pointerout", "pointerover"]);
    vl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    vl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    vl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    vl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    vl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    vl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Qo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
      NC = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));
    function d1(t, e) {
      e = (e & 4) !== 0;
      for (var n = 0; n < t.length; n++) {
        var i = t[n],
          l = i.event;
        i = i.listeners;
        t: {
          var r = void 0;
          if (e) for (var o = i.length - 1; 0 <= o; o--) {
            var a = i[o],
              u = a.instance,
              c = a.currentTarget;
            if (a = a.listener, u !== r && l.isPropagationStopped()) break t;
            r = a, l.currentTarget = c;
            try {
              r(l);
            } catch (f) {
              Lu(f);
            }
            l.currentTarget = null, r = u;
          } else for (o = 0; o < i.length; o++) {
            if (a = i[o], u = a.instance, c = a.currentTarget, a = a.listener, u !== r && l.isPropagationStopped()) break t;
            r = a, l.currentTarget = c;
            try {
              r(l);
            } catch (f) {
              Lu(f);
            }
            l.currentTarget = null, r = u;
          }
        }
      }
    }
    function at(t, e) {
      var n = e[uv];
      n === void 0 && (n = e[uv] = new Set());
      var i = t + "__bubble";
      n.has(i) || (m1(e, t, 2, !1), n.add(i));
    }
    function Zf(t, e, n) {
      var i = 0;
      e && (i |= 4), m1(n, t, i, e);
    }
    var au = "_reactListening" + Math.random().toString(36).slice(2);
    function $m(t) {
      if (!t[au]) {
        t[au] = !0, l0.forEach(function (n) {
          n !== "selectionchange" && (NC.has(n) || Zf(n, !1, t), Zf(n, !0, t));
        });
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[au] || (e[au] = !0, Zf("selectionchange", !1, e));
      }
    }
    function m1(t, e, n, i) {
      switch (q1(e)) {
        case 2:
          var l = T2;
          break;
        case 8:
          l = O2;
          break;
        default:
          l = op;
      }
      n = l.bind(null, e, n, t), l = void 0, !dd || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (l = !0), i ? l !== void 0 ? t.addEventListener(e, n, {
        capture: !0,
        passive: l
      }) : t.addEventListener(e, n, !0) : l !== void 0 ? t.addEventListener(e, n, {
        passive: l
      }) : t.addEventListener(e, n, !1);
    }
    function Ff(t, e, n, i, l) {
      var r = i;
      if ((e & 1) === 0 && (e & 2) === 0 && i !== null) t: for (;;) {
        if (i === null) return;
        var o = i.tag;
        if (o === 3 || o === 4) {
          var a = i.stateNode.containerInfo;
          if (a === l) break;
          if (o === 4) for (o = i.return; o !== null;) {
            var u = o.tag;
            if ((u === 3 || u === 4) && o.stateNode.containerInfo === l) return;
            o = o.return;
          }
          for (; a !== null;) {
            if (o = el(a), o === null) return;
            if (u = o.tag, u === 5 || u === 6 || u === 26 || u === 27) {
              i = r = o;
              continue t;
            }
            a = a.parentNode;
          }
        }
        i = i.return;
      }
      d0(function () {
        var c = r,
          f = hm(n),
          p = [];
        t: {
          var s = M0.get(t);
          if (s !== void 0) {
            var d = oc,
              y = t;
            switch (t) {
              case "keypress":
                if (mu(n) === 0) break t;
              case "keydown":
              case "keyup":
                d = vM;
                break;
              case "focusin":
                y = "focus", d = zf;
                break;
              case "focusout":
                y = "blur", d = zf;
                break;
              case "beforeblur":
              case "afterblur":
                d = zf;
                break;
              case "click":
                if (n.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                d = gv;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                d = rM;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                d = EM;
                break;
              case T0:
              case O0:
              case A0:
                d = uM;
                break;
              case x0:
                d = OM;
                break;
              case "scroll":
              case "scrollend":
                d = iM;
                break;
              case "wheel":
                d = xM;
                break;
              case "copy":
              case "cut":
              case "paste":
                d = sM;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                d = yv;
                break;
              case "submit":
                d = SM;
                break;
              case "toggle":
              case "beforetoggle":
                d = CM;
            }
            var S = (e & 4) !== 0,
              O = !S && (t === "scroll" || t === "scrollend"),
              h = S ? s !== null ? s + "Capture" : null : s;
            S = [];
            for (var m = c, g; m !== null;) {
              var v = m;
              if (g = v.stateNode, v = v.tag, v !== 5 && v !== 26 && v !== 27 || g === null || h === null || (v = ko(m, h), v != null && S.push(Zo(m, v, g))), O) break;
              m = m.return;
            }
            0 < S.length && (s = new d(s, y, null, n, f), p.push({
              event: s,
              listeners: S
            }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (d = t === "mouseover" || t === "pointerover", s = t === "mouseout" || t === "pointerout", d && n !== fd && (y = n.relatedTarget || n.fromElement) && (el(y) || y[_r])) break t;
            (s || d) && (y = f.window === f ? f : (d = f.ownerDocument) ? d.defaultView || d.parentWindow : window, s ? (d = n.relatedTarget || n.toElement, s = c, d = d ? el(d) : null, d !== null && (O = $o(d), S = d.tag, d !== O || S !== 5 && S !== 27 && S !== 6) && (d = null)) : (s = null, d = c), s !== d && (S = gv, v = "onMouseLeave", h = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (S = yv, v = "onPointerLeave", h = "onPointerEnter", m = "pointer"), O = s == null ? y : wo(s), g = d == null ? y : wo(d), y = new S(v, m + "leave", s, n, f), y.target = O, y.relatedTarget = g, v = null, el(f) === c && (S = new S(h, m + "enter", d, n, f), S.target = g, S.relatedTarget = O, v = S), O = v, S = s && d ? $f(s, d, RC) : null, s !== null && hy(p, y, s, S, !1), d !== null && O !== null && hy(p, O, d, S, !0)));
          }
          t: {
            if (s = c ? wo(c) : window, d = s.nodeName && s.nodeName.toLowerCase(), d === "select" || d === "input" && s.type === "file") var E = Ev;else if (wv(s)) {
              if (y0) E = kM;else {
                E = UM;
                var D = HM;
              }
            } else d = s.nodeName, !d || d.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? c && pm(c.elementType) && (E = Ev) : E = qM;
            if (E && (E = E(t, c))) {
              v0(p, E, n, f);
              break t;
            }
            D && D(t, s, c);
          }
          switch (D = c ? wo(c) : window, t) {
            case "focusin":
              (wv(D) || D.contentEditable === "true") && (ir = D, pd = c, xo = null);
              break;
            case "focusout":
              xo = pd = ir = null;
              break;
            case "mousedown":
              hd = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              hd = !1, xv(p, n, f);
              break;
            case "selectionchange":
              if (VM) break;
            case "keydown":
            case "keyup":
              xv(p, n, f);
          }
          var z;
          if (ym) t: {
            switch (t) {
              case "compositionstart":
                var T = "onCompositionStart";
                break t;
              case "compositionend":
                T = "onCompositionEnd";
                break t;
              case "compositionupdate":
                T = "onCompositionUpdate";
                break t;
            }
            T = void 0;
          } else nr ? h0(t, n) && (T = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
          T && (p0 && n.locale !== "ko" && (nr || T !== "onCompositionStart" ? T === "onCompositionEnd" && nr && (z = m0()) : (pi = f, gm = "value" in pi ? pi.value : pi.textContent, nr = !0)), D = ec(c, T), 0 < D.length && (T = new vv(T, t, null, n, f), p.push({
            event: T,
            listeners: D
          }), z ? T.data = z : (z = g0(n), z !== null && (T.data = z)))), (z = zM ? NM(t, n) : RM(t, n)) && (T = ec(c, "onBeforeInput"), 0 < T.length && (D = new vv("onBeforeInput", "beforeinput", null, n, f), p.push({
            event: D,
            listeners: T
          }), D.data = z)), zC(p, t, c, n, f);
        }
        d1(p, e);
      });
    }
    function Zo(t, e, n) {
      return {
        instance: t,
        listener: e,
        currentTarget: n
      };
    }
    function ec(t, e) {
      for (var n = e + "Capture", i = []; t !== null;) {
        var l = t,
          r = l.stateNode;
        if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || r === null || (l = ko(t, n), l != null && i.unshift(Zo(t, l, r)), l = ko(t, e), l != null && i.push(Zo(t, l, r))), t.tag === 3) return i;
        t = t.return;
      }
      return [];
    }
    function RC(t) {
      if (t === null) return null;
      do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function hy(t, e, n, i, l) {
      for (var r = e._reactName, o = []; n !== null && n !== i;) {
        var a = n,
          u = a.alternate,
          c = a.stateNode;
        if (a = a.tag, u !== null && u === i) break;
        a !== 5 && a !== 26 && a !== 27 || c === null || (u = c, l ? (c = ko(n, r), c != null && o.unshift(Zo(n, c, u))) : l || (c = ko(n, r), c != null && o.push(Zo(n, c, u)))), n = n.return;
      }
      o.length !== 0 && t.push({
        event: e,
        listeners: o
      });
    }
    var _C = /\r\n?/g,
      LC = /\u0000|\uFFFD/g;
    function gy(t) {
      return (typeof t == "string" ? t : "" + t).replace(_C, "\n").replace(LC, "");
    }
    function p1(t, e) {
      return e = gy(e), gy(t) === e;
    }
    function St(t, e, n, i, l, r) {
      switch (n) {
        case "children":
          if (typeof i == "string") e === "body" || e === "textarea" && i === "" || Er(t, i);else if (typeof i == "number" || typeof i == "bigint") e !== "body" && Er(t, "" + i);else return;
          break;
        case "className":
          Za(t, "class", i);
          break;
        case "tabIndex":
          Za(t, "tabindex", i);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Za(t, n, i);
          break;
        case "style":
          f0(t, i, r);
          return;
        case "data":
          if (e !== "object") {
            Za(t, "data", i);
            break;
          }
        case "src":
        case "href":
          if (i === "" && (e !== "a" || n !== "href")) {
            t.removeAttribute(n);
            break;
          }
          if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
            t.removeAttribute(n);
            break;
          }
          i = fu(i), t.setAttribute(n, i);
          break;
        case "action":
        case "formAction":
          if (typeof i == "function") {
            t.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof r == "function" && (n === "formAction" ? (e !== "input" && St(t, e, "name", l.name, l, null), St(t, e, "formEncType", l.formEncType, l, null), St(t, e, "formMethod", l.formMethod, l, null), St(t, e, "formTarget", l.formTarget, l, null)) : (St(t, e, "encType", l.encType, l, null), St(t, e, "method", l.method, l, null), St(t, e, "target", l.target, l, null)));
          if (i == null || typeof i == "symbol" || typeof i == "boolean") {
            t.removeAttribute(n);
            break;
          }
          i = fu(i), t.setAttribute(n, i);
          break;
        case "onClick":
          i != null && (t.onclick = wn);
          return;
        case "onScroll":
          i != null && at("scroll", t);
          return;
        case "onScrollEnd":
          i != null && at("scrollend", t);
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
        case "multiple":
          t.multiple = i && typeof i != "function" && typeof i != "symbol";
          break;
        case "muted":
          t.muted = i && typeof i != "function" && typeof i != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
            t.removeAttribute("xlink:href");
            break;
          }
          n = fu(i), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          i && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
          break;
        case "capture":
        case "download":
          i === !0 ? t.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? t.setAttribute(n, i) : t.removeAttribute(n);
          break;
        case "rowSpan":
        case "start":
          i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? t.removeAttribute(n) : t.setAttribute(n, i);
          break;
        case "popover":
          at("beforetoggle", t), at("toggle", t), su(t, "popover", i);
          break;
        case "xlinkActuate":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", i);
          break;
        case "xlinkArcrole":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", i);
          break;
        case "xlinkRole":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:role", i);
          break;
        case "xlinkShow":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:show", i);
          break;
        case "xlinkTitle":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:title", i);
          break;
        case "xlinkType":
          qn(t, "http://www.w3.org/1999/xlink", "xlink:type", i);
          break;
        case "xmlBase":
          qn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", i);
          break;
        case "xmlLang":
          qn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", i);
          break;
        case "xmlSpace":
          qn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", i);
          break;
        case "is":
          su(t, "is", i);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = eM.get(n) || n, su(t, n, i);else return;
      }
      dt = !0;
    }
