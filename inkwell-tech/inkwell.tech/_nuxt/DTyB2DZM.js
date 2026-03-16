import { aN as Ee, b6 as Gt, aV as d, aY as P, b5 as Y, aZ as Yt, ba as xt, b1 as S, b9 as ie, aT as De, aU as O, bn as Jt, aS as kt, b7 as Qt, aG as V, aH as M, a_ as Tt, bc as te, b3 as nt, b4 as it, b8 as Xt, aE as Ae, aO as F, bo as ys, bp as St, aR as Kt, aQ as es, b0 as xs, b2 as ks, bb as bt, aI as v, aK as q, bq as bs, aL as J, aJ as he, aM as Pe, br as X, a$ as ws, bs as Ot, bt as pt, bu as Cs, bv as Ts, bj as He, bw as Ss, bx as ne, bi as Se, by as Os, bg as Es, bk as at, bh as As, bz as Re, bA as Is, bB as Ns } from "#entry";
import ts, { __tla as __tla_0 } from "./1CHczkMm.js";
import { u as Ge } from "./BfSOxmwJ.js";
import { V as rt } from "./Al4IvajU.js";
import { u as $s } from "./DqdlmFtj.js";
import { u as ss } from "./D7ZBuJJ3.js";
let hr, pr, mr, vr;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  try {
    (function() {
      var a = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, e = new a.Error().stack;
      e && (a._sentryDebugIds = a._sentryDebugIds || {}, a._sentryDebugIds[e] = "272da13c-b0c8-4dcd-a593-022fed2ecde5", a._sentryDebugIdIdentifier = "sentry-dbid-272da13c-b0c8-4dcd-a593-022fed2ecde5");
    })();
  } catch {
  }
  let Et, At, It, Nt, Rs, Zs, Ps, Ms, Vs, Ls, js, Ds, zs, Fs, Bs, Ws, Us, Hs, qs, Gs, Ys, Js, Qs, Xs;
  Et = 1.5;
  At = 2;
  It = 3;
  Nt = 8;
  Rs = Ee({
    __name: "Gradients",
    setup(a) {
      Gt((A) => ({
        v798fc4fe: d(u),
        v7e79f0a7: d(w),
        f8ebbce8: d($),
        v1b6fd790: d(f)
      }));
      const e = Y.Arr.create(11), { stackProgress: t } = Yt(), { isLg: s } = xt(), r = S(0), n = S(0);
      ie(() => t.cube > 0.8, (A) => {
        Xt(() => {
          O.to(r, {
            value: A ? s.value ? At : Et : 0,
            duration: 0.7,
            ease: "power1.out"
          }), O.to(n, {
            value: A ? s.value ? Nt : It : 0,
            duration: 0.7,
            ease: "power1.out"
          });
        });
      }), De(() => {
        const A = t.cube > 0.8;
        O.set(r, {
          value: A ? s.value ? At : Et : 0,
          duration: 0.7,
          ease: "power1.out"
        }), O.set(n, {
          value: A ? s.value ? Nt : It : 0,
          duration: 0.7,
          ease: "power1.out"
        });
      });
      const i = Jt(), o = kt(), l = Qt(), u = P(() => l.footerProgress), f = P(() => l.footerHeight), w = P(() => o.formProgress), $ = P(() => o.formWidth);
      return (A, B) => (M(), V("div", {
        class: te([
          "gradients",
          {
            "form-visible": d(o).visible
          }
        ]),
        style: Tt({
          "--padding-gradient": d(r) + "rem",
          "--round-gradient": d(n) + "rem"
        })
      }, [
        (M(true), V(nt, null, it(d(e), (L, G) => (M(), V("div", {
          key: G,
          class: te([
            "gradient",
            [
              `gradient-${G}`
            ]
          ]),
          style: Tt({
            opacity: ("N" in A ? A.N : d(Y)).Clamp((d(i).currentGradientIndex ?? 0) - G, 0, 1)
          })
        }, null, 6))), 128))
      ], 6));
    }
  });
  hr = Ae(Rs, [
    [
      "__scopeId",
      "data-v-ad85b44b"
    ]
  ]);
  Zs = [
    "viewBox"
  ];
  Ps = [
    "data-index",
    "d",
    "stroke-width",
    "opacity"
  ];
  Ms = [
    "cx",
    "cy",
    "r",
    "opacity"
  ];
  Vs = [
    "cx",
    "cy",
    "r"
  ];
  Ls = [
    "cx",
    "cy",
    "r"
  ];
  js = [
    "opacity",
    "transform"
  ];
  Ds = Ee({
    __name: "Circle",
    props: {
      segments: {},
      words: {}
    },
    setup(a, { expose: e }) {
      const t = a, s = F("el"), r = F("svg"), n = F("svgWrapper"), i = F("dotsEls"), o = F("mobileCursor"), l = ys({
        width: 0,
        height: 0
      }), u = St({
        x: 0,
        y: 0
      }), f = St({
        x: 0,
        y: 0
      }), w = P(() => t.segments), { vw: $ } = xt(), A = Kt(), B = P(() => 2 * Math.PI / w.value), L = P(() => 2 * Math.PI / t.words.length), G = P(() => -(Math.PI / w.value)), fe = P(() => A.value ? 4 : 1), C = P(() => A.value ? 35 : 20), _ = P(() => A.value ? 5 : 1.5), W = P(() => A.value ? 60 : 40), R = S(0), ae = S(0), ze = S(0), Ie = Y.Arr.create(w.value).map(() => S(0)), pe = Y.Arr.create(w.value).map(() => S(1)), be = S(1), we = Y.Arr.create(w.value).map(() => S(2)), Fe = Y.Arr.create(w.value).map(() => S(0)), U = P(() => ({
        x: l.width * 0.5,
        y: l.height * 0.5
      })), oe = es(), ee = P(() => (Math.min(l.width, l.height) * 0.5 - fe.value * 0.5 - W.value) * ae.value), Xe = P(() => Math.min(l.width, l.height) * 0.5 - fe.value * 0.5 - W.value), Ke = S(false), Ce = S(false), me = S(false), Be = S(false), Ne = S(false), { mouse: We } = xs(), et = S(null), $e = S(false), re = P(() => me.value && Ne.value ? et.value : null), j = P(() => {
        var _a2;
        return re.value === null ? false : ((_a2 = i.value) == null ? void 0 : _a2[re.value]) ?? false;
      });
      let g = null;
      const D = (y = 0) => (g == null ? void 0 : g.kill(), g = O.timeline(), g.fromTo(ae, {
        value: 0.5
      }, {
        value: 1,
        ease: "expo.inOut",
        duration: 2.2
      }, y), g.fromTo(be, {
        value: 0
      }, {
        value: 1,
        ease: "expo.inOut",
        duration: 2.2
      }, y), g.fromTo(R, {
        value: -Math.PI
      }, {
        value: 0,
        ease: "expo.inOut",
        duration: 2.2
      }, y), g.fromTo(ze, {
        value: 0
      }, {
        value: 1,
        ease: "none",
        duration: 0
      }, y), g.call(() => {
        Be.value = true, $e.value = true, oe.start();
      }), g), Ue = () => (g == null ? void 0 : g.kill(), g = O.timeline(), g.call(() => {
        Be.value = false, $e.value = false;
      }), g.to(Ie, {
        value: 0,
        ease: "expo.out",
        duration: 0.1
      }, 0), g.to(ae, {
        value: 0.5,
        ease: "expo.inOut",
        duration: 3
      }, 0), g.to(be, {
        value: 0,
        ease: "expo.inOut",
        duration: 3
      }, 0), g.to(R, {
        value: -Math.PI * 0.5,
        ease: "expo.inOut",
        duration: 3
      }, 0), g.to(ze, {
        value: 0,
        ease: "expo.out",
        duration: 2
      }, 1), g);
      let tt = null;
      const is = () => {
        tt == null ? void 0 : tt.kill(), tt = O.timeline();
      }, os = () => {
        tt == null ? void 0 : tt.kill(), tt = O.timeline();
      };
      let st = null;
      const ls = () => {
        st == null ? void 0 : st.kill();
        const y = st = O.timeline();
        y.to(pe, {
          value: 0.85,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto",
          stagger: {
            each: 0
          }
        }, 0), y.to(ae, {
          value: 0.95,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto"
        }, 0), y.to(Fe, {
          value: 1,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto",
          stagger: {
            each: 0.1
          }
        }, 0), y.to(we, {
          value: 1,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto",
          stagger: {
            each: 0.1
          }
        }, 0), y.to(Ie, {
          value: 1,
          ease: "expo.out",
          duration: 0.3,
          stagger: 0.09
        }, 0), y.call(() => {
          Ne.value = true;
        }, [], 0.8);
      }, us = () => {
        st == null ? void 0 : st.kill();
        const y = st = O.timeline();
        y.call(() => {
          Ne.value = false;
        }), y.to(ae, {
          value: 1,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto"
        }, 0), y.to(pe, {
          value: 1,
          ease: "expo.out",
          duration: 1.2,
          overwrite: "auto"
        }, 0), y.to(Fe, {
          value: 0,
          ease: "power1.in",
          duration: 0.3,
          overwrite: "auto"
        }, 0), y.to(we, {
          value: 2,
          ease: "power3.inOut",
          duration: 0.6,
          overwrite: "auto"
        }, 0), y.to(Ie, {
          value: 0,
          ease: "expo.out",
          duration: 0.1,
          overwrite: "auto"
        }, 0);
      }, Ct = (y) => {
        f.x = y.x - u.x, f.y = y.y - u.y;
      };
      let le = 0, ue = 0;
      ks(({ delta: y }) => {
        if (!(!o.value || A.value)) if (j.value) {
          const x = j.value.getBoundingClientRect(), z = new rt(x.x + x.width * 0.5 - u.x, x.y + x.height * 0.5 - u.y), I = z.distance(new rt(f.x, f.y)), Z = new rt(f.x, f.y).sub(z).normalize(), Q = new rt(Z.x * I * 0.1, Z.y * I * 0.1);
          le = Y.Damp(le, z.x + Q.x, 6e-3, y), ue = Y.Damp(ue, z.y + Q.y, 6e-3, y), le = Y.RoundWhenClose(le, z.x + Q.x), ue = Y.RoundWhenClose(ue, z.y + Q.y), Y.T(o.value, le, ue, "px");
        } else le = Y.Damp(le, f.x, 6e-3, y), ue = Y.Damp(ue, f.y, 6e-3, y), le = Y.RoundWhenClose(le, f.x), ue = Y.RoundWhenClose(ue, f.y), Y.T(o.value, le, ue, "px");
      }), De(async () => {
        Ge({
          active: Be,
          attached: j,
          mode: "default",
          id: "circle"
        }), ie(() => [
          me.value,
          Ne.value
        ], ([y, x], [z, I]) => {
          y && x ? is() : z && I && os();
        }), ie($e, (y) => {
          y ? ls() : us();
        });
      }), ie(We, () => {
        const y = We.value.x - u.x, x = We.value.y - u.y, z = y - U.value.x, I = x - U.value.y;
        let Z = Math.atan2(I, z) - G.value;
        Z < 0 && (Z += 2 * Math.PI), et.value = Math.floor(Z / (2 * Math.PI / w.value));
      });
      const ve = (y, x = 1e3) => Math.round(y * x) / x, cs = P(() => {
        const y = [];
        for (let x = 0; x < w.value; x++) {
          const z = x / w.value, I = (x + 1) / w.value, Z = Math.max(0, Math.min(1, O.utils.mapRange(z, I, 0, 1, be.value))), Q = G.value + R.value + x * B.value + (1 - pe[x].value) * B.value * 0.5, Te = O.utils.interpolate(Q, G.value + R.value + (x + 1) * B.value - (1 - pe[x].value) * B.value * 0.5, Z), ps = ve(l.width * 0.5 + ee.value * Math.cos(Q)), ms = ve(l.height * 0.5 + ee.value * Math.sin(Q)), vs = ve(l.width * 0.5 + ee.value * Math.cos(Te)), _s = ve(l.height * 0.5 + ee.value * Math.sin(Te)), gs = `M ${ps} ${ms} A ${ee.value} ${ee.value} 0 0 1 ${vs} ${_s}`;
          y.push({
            d: gs
          });
        }
        return y;
      }), ds = P(() => {
        const y = [];
        for (let x = 0; x < w.value; x++) {
          const z = R.value + x * B.value, I = ve(l.width * 0.5 + (ee.value - C.value * we[x].value) * Math.cos(z)), Z = ve(l.height * 0.5 + (ee.value - C.value * we[x].value) * Math.sin(z));
          y.push({
            x: I,
            y: Z
          });
        }
        return y;
      }), fs = P(() => {
        const y = [];
        for (let x = 0; x < t.words.length; x++) {
          const z = x * L.value, I = ve(U.value.x + (ee.value + W.value * 0.33) * Math.cos(z));
          let Z = ve(U.value.y + (ee.value + W.value * 0.33) * Math.sin(z));
          const Q = Math.atan2(U.value.y - Z, U.value.x - I);
          let Te = Q * (180 / Math.PI);
          Te = Q < 0 ? Te + 90 : Te - 90, Q < 0 && (Z += 10), y.push({
            x: I,
            y: Z,
            angle: Q,
            deg: Te,
            text: t.words[x]
          });
        }
        return y;
      }), hs = (y) => {
        if (re.value === null) return;
        const x = y * (w.value / t.words.length);
        if (x === re.value) return true;
        const z = O.utils.wrap(0, w.value), I = z(re.value - 1), Z = z(re.value + 1);
        return x === I || x === Z;
      };
      return bt(() => {
        if (s.value) {
          const y = s.value.getBoundingClientRect();
          u.x = y == null ? void 0 : y.x, u.y = y == null ? void 0 : y.y;
        }
        l.width = n.value.offsetWidth, l.height = n.value.offsetHeight;
      }), e({
        currentIndex: re,
        animateIn: D,
        animateOut: Ue,
        isHover: me,
        isHoverCircle: Ce,
        isInSegmentMode: $e
      }), (y, x) => {
        const z = bs;
        return M(), V("div", {
          ref_key: "el",
          ref: s,
          class: "circle",
          onPointerdown: x[4] || (x[4] = (I) => {
            Ct(I), Ke.value = true;
          }),
          onPointerup: x[5] || (x[5] = (I) => Ke.value = false),
          onPointermove: Ct
        }, [
          v("div", {
            ref_key: "svgWrapper",
            ref: n,
            class: "svg-wrapper"
          }, [
            q(z, null, {
              default: J(() => [
                (M(), V("svg", {
                  ref_key: "svg",
                  ref: r,
                  viewBox: `0 0 ${d(l).width} ${d(l).height}`
                }, [
                  (M(true), V(nt, null, it(d(cs), (I, Z) => (M(), V("path", {
                    key: Z,
                    "data-index": Z,
                    d: I.d,
                    stroke: "white",
                    "stroke-width": d(fe),
                    opacity: d(ze),
                    fill: "none",
                    class: te([
                      "arc",
                      {
                        active: d(re) === Z
                      }
                    ])
                  }, null, 10, Ps))), 128)),
                  (M(true), V(nt, null, it(d(ds), (I, Z) => (M(), V("circle", {
                    key: Z,
                    ref_for: true,
                    ref_key: "dotsEls",
                    ref: i,
                    class: te([
                      "dot",
                      {
                        active: d(re) === Z
                      }
                    ]),
                    cx: I.x,
                    cy: I.y,
                    r: d(_),
                    fill: "white",
                    "fill-opacity": "0.3",
                    opacity: d(Fe)[Z].value
                  }, null, 10, Ms))), 128)),
                  v("g", {
                    onPointerenter: x[2] || (x[2] = (I) => Ce.value = true),
                    onPointerleave: x[3] || (x[3] = (I) => Ce.value = false)
                  }, [
                    v("circle", {
                      cx: d(U).x,
                      cy: d(U).y,
                      r: d(Xe),
                      stroke: "none",
                      fill: "transparent",
                      onPointerenter: x[0] || (x[0] = (I) => me.value = true),
                      onPointerleave: x[1] || (x[1] = (I) => me.value = false)
                    }, null, 40, Vs),
                    v("circle", {
                      cx: d(U).x,
                      cy: d(U).y,
                      r: d(Xe) * 0.25,
                      stroke: "none",
                      fill: "transparent"
                    }, null, 8, Ls)
                  ], 32),
                  (M(true), V(nt, null, it(d(fs), (I, Z) => (M(), V("text", {
                    key: Z,
                    class: te([
                      "text",
                      {
                        active: hs(Z)
                      }
                    ]),
                    x: "0",
                    y: "0",
                    opacity: d(Ie)[Z].value,
                    "text-anchor": "middle",
                    transform: `translate(${I.x}, ${I.y}) rotate(${I.deg})`
                  }, he(I.text), 11, js))), 128))
                ], 8, Zs))
              ]),
              _: 1
            })
          ], 512),
          v("div", {
            ref_key: "mobileCursor",
            ref: o,
            class: "mobile-cursor"
          }, null, 512)
        ], 544);
      };
    }
  });
  zs = Ae(Ds, [
    [
      "__scopeId",
      "data-v-11c4ec72"
    ]
  ]);
  Fs = [
    "innerHTML"
  ];
  Bs = Ee({
    __name: "MainText",
    props: {
      disabled: {
        type: Boolean
      },
      text: {},
      currentHighlight: {}
    },
    setup(a, { expose: e }) {
      const t = a, { portalProgress: s } = Yt(), r = S(false), n = F("el"), i = F("parent");
      let o = null, l = null, u = null;
      const f = S([]);
      ie(() => t.currentHighlight, (C) => {
        if (f.value.forEach((_) => _.classList.remove("current")), (C ?? null) !== null) {
          const _ = f.value.find((W) => W.classList.contains(`hl-${C}`));
          _ && _.classList.add("current");
        }
      }), De(() => {
        var _a2, _b, _c;
        f.value = [
          ...n.value.querySelectorAll("span.hl")
        ], o = $s(n.value, true), O.set(n.value, {
          z: -500
        }), ((_a2 = o.split) == null ? void 0 : _a2.chars) && O.set((_b = o.split) == null ? void 0 : _b.chars, {
          opacity: 0,
          filter: "blur(5px)"
        }), u = O.timeline({
          paused: true
        }), u.to(n.value, {
          z: 0,
          autoAlpha: 1,
          duration: 0.9
        }, 0.05), u.to(o.lines.value, {
          autoAlpha: 1
        }, 0), u.to(o.linesExtraWords.value, {
          autoAlpha: 1,
          filter: "blur(0px)"
        }, 0), ((_c = o.split) == null ? void 0 : _c.chars) && u.to(o.split.chars, {
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.01
        }, 0), ie(s, (C) => {
          const _ = Y.iLerp(C, 0.75, 0.9, {
            clamp: true
          });
          u == null ? void 0 : u.progress(_);
        });
      });
      const w = S(false), $ = (C, _ = false) => (w.value || t.disabled) && !_ ? O.timeline() : (w.value = true, O.delayedCall(0.5, () => {
        r.value = false;
      }), l == null ? void 0 : l.kill(), l = O.timeline(), C === -1 && (l.to(n.value, {
        rotateY: 0,
        rotateZ: 0,
        autoAlpha: 1,
        y: 0,
        z: 0,
        duration: 2.2,
        ease: "power3.inOut",
        overwrite: "auto"
      }, 0.5), o.linesExtraWords.value.forEach((W, R) => {
        l.to(W, {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 2.2,
          ease: "power3.inOut",
          overwrite: "auto"
        }, 0);
      }), o == null ? void 0 : o.lines.value.forEach((W, R) => {
        l.fromTo(W, {
          yPercent: 1e3 * (R * 0.4),
          autoAlpha: 1
        }, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 2.2,
          ease: "power3.inOut"
        }, 0);
      })), l), A = (C, _ = false) => (!w.value || t.disabled) && !_ ? O.timeline() : (w.value = false, C === 0 && (l == null ? void 0 : l.kill()), l = O.timeline({
        onComplete: () => {
          r.value = true;
        }
      }), l), B = () => (l == null ? void 0 : l.kill(), l = O.timeline(), l.to(n.value, {
        autoAlpha: 1,
        z: 0,
        duration: 1.2,
        ease: "expo.out"
      }, 0), o.linesExtraWords.value.forEach((C, _) => {
        l.to(C, {
          filter: "blur(0px)",
          duration: 0.7,
          ease: "expo.out"
        }, _ * 0.06);
      }), o.lines.value.forEach((C, _) => {
        r.value && l.set(C, {
          yPercent: 100
        }, 0), l.to(C, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 1.4,
          ease: "expo.out"
        }, 0.1 + _ * 0.17);
      }), l.to(n.value, {
        rotateY: 25,
        rotateZ: 10,
        y: -window.innerHeight,
        duration: 1.8,
        ease: "power3.inOut"
      }, 1.4), l.to(n.value, {
        z: 0,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.inOut"
      }, 1.4), o == null ? void 0 : o.lines.value.forEach((C, _) => {
        l.to(C, {
          yPercent: 1e3 * (_ * 0.4),
          duration: 2.2,
          ease: "power3.inOut"
        }, 1.4);
      }), l);
      let L = null;
      return e({
        enter: $,
        leave: A,
        leaveFull: B,
        scaleUp: () => {
          L == null ? void 0 : L.kill(), L = O.timeline(), L.to(i.value, {
            scale: 0.9,
            ease: "expo.out",
            duration: 1.2
          });
        },
        scaleDown: () => {
          L == null ? void 0 : L.kill(), L = O.timeline(), L.to(i.value, {
            scale: 1,
            ease: "expo.out",
            duration: 1.2
          });
        }
      }), (C, _) => (M(), V("div", {
        ref_key: "parent",
        ref: i,
        class: "main-text"
      }, [
        v("div", {
          ref_key: "el",
          ref: n,
          class: "text",
          innerHTML: a.text
        }, null, 8, Fs)
      ], 512));
    }
  });
  Ws = Ae(Bs, [
    [
      "__scopeId",
      "data-v-2a128a7d"
    ]
  ]);
  Us = {
    class: "texts-wrapper"
  };
  Hs = {
    class: "main-text-wrapper"
  };
  qs = '<span class="n-hl">Inkwell is the </span><span class="hl hl-3">Intelligence Layer</span><br class="br-d br-m" /><span class="n-hl"> that </span><span class="hl hl-1">optimizes processes</span><span class="n-hl">, <br class="br-m" /> </span><span class="hl hl-2">reduces costs</span><br class="br-d" /><span class="n-hl"> and </span><span class="hl hl-0">fuels creativity.</span>';
  Gs = Ee({
    __name: "TextPicker",
    setup(a, { expose: e }) {
      const t = F("circleComponent"), s = F("mainTextComponent"), r = F("circlePointer"), n = F("keepScroll"), i = Jt(), o = S(false), l = S(true), u = S(false), f = [
        "Visionary",
        "Granular",
        "Operational",
        "High Level"
      ];
      let w;
      const $ = () => {
        u.value = true;
      }, A = (C) => {
        C.target.releasePointerCapture(C.pointerId), w = setTimeout($, 200);
      }, B = (C) => {
        u.value = false, clearTimeout(w), w = void 0;
      }, L = es();
      ie(u, (C) => {
        C ? L.stop() : L.start();
      });
      const G = (C) => {
        var _a2, _b;
        l.value = false;
        const _ = C === 1 ? 0.9 : 0.15, W = C === 1 ? 0 : 0.6, R = O.timeline();
        return R.set(o, {
          value: true,
          overwrite: true
        }), R.call(() => {
          i.currentGradientIndex = null;
        }, [], 1.7), R.add(((_a2 = t.value) == null ? void 0 : _a2.animateIn(W)) || (() => {
        }), W), R.add(((_b = s.value) == null ? void 0 : _b.enter(C, true)) || (() => {
        }), _), R.fromTo(r.value, {
          scale: 0.5,
          opacity: 0
        }, {
          scale: 1,
          opacity: 1,
          willChange: "transform",
          ease: "custom.fastInOut",
          duration: 1
        }, W), R.fromTo(n.value, {
          opacity: 0
        }, {
          opacity: 1,
          willChange: "transform",
          ease: "custom.fastInOut",
          duration: 1
        }, W), R;
      }, fe = (C) => {
        var _a2, _b, _c, _d;
        l.value = true, clearTimeout(w), w = void 0, L == null ? void 0 : L.start();
        const _ = O.timeline();
        return C === 1 ? (_.add(((_a2 = t.value) == null ? void 0 : _a2.animateOut()) || (() => {
        }), 0), _.add(((_b = s.value) == null ? void 0 : _b.leaveFull()) || (() => {
        }), 0.1), _.call(() => {
          i.currentGradientIndex = 8;
        }, [], 1.5)) : (_.add(((_c = s.value) == null ? void 0 : _c.leave(C, true)) || (() => {
        }), 0), _.add(((_d = t.value) == null ? void 0 : _d.animateOut()) || (() => {
        }), 0)), _.to(r.value, {
          scale: 0.5,
          opacity: 0,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), _.to(n.value, {
          opacity: 0,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), _.set(o, {
          value: false,
          overwrite: true
        }), _;
      };
      return De(() => {
        ie(() => {
          var _a2;
          return (_a2 = t.value) == null ? void 0 : _a2.isInSegmentMode;
        }, (C) => {
          var _a2, _b;
          C === true ? (_a2 = s.value) == null ? void 0 : _a2.scaleUp() : (_b = s.value) == null ? void 0 : _b.scaleDown();
        }), ie(() => {
          var _a2;
          return (_a2 = t.value) == null ? void 0 : _a2.currentIndex;
        }, (C) => {
          const _ = [
            5,
            1,
            3,
            2
          ];
          (C ?? null) !== null ? i.currentGradientIndex = _[C] : i.currentGradientIndex = null;
        });
      }), e({
        enter: G,
        leave: fe
      }), (C, _) => {
        var _a2;
        const W = ts, R = zs, ae = Ws;
        return M(), V("div", {
          class: te([
            "text-picker",
            {
              visible: d(o),
              disabled: d(l)
            }
          ])
        }, [
          v("div", {
            class: te([
              "mobile-hold",
              {
                hidden: d(u),
                disabled: d(l)
              }
            ])
          }, [
            v("div", {
              ref_key: "circlePointer",
              ref: r
            }, [
              q(W, null, {
                default: J(() => [
                  ..._[0] || (_[0] = [
                    Pe("Click & hold to change", -1),
                    v("br", null, null, -1),
                    Pe(" the tone of voice", -1)
                  ])
                ]),
                _: 1
              })
            ], 512),
            v("div", {
              ref_key: "keepScroll",
              ref: n,
              class: "keep-scroll"
            }, "Or keep scrolling", 512)
          ], 2),
          v("div", {
            class: te([
              "circle-wrapper",
              {
                visible: d(u)
              }
            ]),
            onPointerdown: X(A, [
              "prevent",
              "stop"
            ]),
            onPointerup: X(B, [
              "prevent",
              "stop"
            ]),
            onPointerleave: X(B, [
              "prevent",
              "stop"
            ]),
            onContextmenu: X(() => false, [
              "prevent"
            ])
          }, [
            q(R, {
              ref_key: "circleComponent",
              ref: t,
              segments: 4,
              words: f
            }, null, 512)
          ], 34),
          v("div", Us, [
            v("div", Hs, [
              q(ae, {
                ref_key: "mainTextComponent",
                ref: s,
                disabled: d(l),
                text: qs,
                "current-highlight": (_a2 = d(t)) == null ? void 0 : _a2.currentIndex
              }, null, 8, [
                "disabled",
                "current-highlight"
              ])
            ])
          ])
        ], 2);
      };
    }
  });
  pr = Ae(Gs, [
    [
      "__scopeId",
      "data-v-db83590d"
    ]
  ]);
  Ys = {
    ref: "refEl",
    class: "content-size"
  };
  Js = {
    class: "legal-links"
  };
  Qs = Ee({
    __name: "Inkwell",
    setup(a) {
      Gt(($) => ({
        v9785257e: d(i),
        v615de65c: d(n)
      }));
      const e = F("el"), t = F("logoWrapperEl"), s = Qt(), r = kt(), n = P(() => r.formProgress), i = P(() => r.formWidth), o = ss(), { isLg: l, vh: u, scale: f } = xt();
      De(() => {
        var _a2;
        (_a2 = e.value) == null ? void 0 : _a2.querySelectorAll("button").forEach(($) => {
          Ge({
            mode: "default",
            el: $,
            theme: "dark"
          });
        }), Xt(() => {
          const $ = O.timeline();
          if ($.fromTo(t.value, {
            scaleY: 0
          }, {
            scaleY: 1,
            ease: "none",
            duration: 1
          }), !e.value) return;
          const A = Ot.create({
            trigger: e.value,
            start: () => `${+!l.value * -20 * f.value} ${u.value - 15 * f.value * +!l.value}`,
            end: () => {
              var _a3;
              return `${(((_a3 = e.value) == null ? void 0 : _a3.offsetHeight) ?? 0) + 15 * f.value * +!l.value} ${u.value - 15 * f.value * +!l.value}`;
            },
            scrub: true,
            animation: $,
            onUpdate: ({ progress: L }) => {
              if (!l.value) return false;
              s.footerProgress = L;
            }
          }), B = Ot.create({
            trigger: e.value,
            start: () => `top ${u.value - 15 * f.value}`,
            end: () => `top ${15 * f.value}`,
            scrub: true,
            onUpdate: ({ progress: L }) => {
              if (l.value) return false;
              s.footerProgress = L;
            }
          });
          ie(() => [
            n.value,
            i.value
          ], () => {
            pt(() => {
              A.refresh(), A.update(), B.refresh(), B.update(), w();
            });
          });
        });
      });
      const w = () => {
        var _a2;
        s.footerHeight = l.value ? ((_a2 = e.value) == null ? void 0 : _a2.offsetHeight) || 0 : u.value;
      };
      return bt(() => {
        w();
      }), ($, A) => (M(), V("div", {
        ref_key: "el",
        ref: e,
        class: "footer"
      }, [
        v("div", {
          ref_key: "logoWrapperEl",
          ref: t,
          class: "logo-wrapper"
        }, [
          ...A[2] || (A[2] = [
            ws('<svg width="1559" height="349" viewBox="0 0 1559 349" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-5cabd1d3><path d="M1559 343.018H1497.28V0H1559V343.018Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M1448.72 343.018H1387V0H1448.72V343.018Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M1356.63 198.541C1356.63 203.644 1356.15 209.863 1355.19 217.199H1116.68C1120.67 239.365 1131.12 257.385 1148.02 271.259C1164.93 285.133 1185.34 292.07 1209.26 292.07C1240.68 292.07 1266.12 279.631 1285.58 254.754L1333.66 289.199C1318.19 308.654 1299.53 323.485 1277.68 333.691C1255.83 343.897 1232.55 349 1207.83 349C1179.28 349 1153.29 342.382 1129.84 329.146C1106.4 315.91 1088.06 297.89 1074.82 275.086C1061.58 252.123 1054.96 226.767 1054.96 199.019C1054.96 171.431 1061.42 146.235 1074.34 123.431C1087.42 100.468 1105.44 82.3678 1128.41 69.1319C1151.53 55.7365 1177.29 49.0388 1205.68 49.0388C1227.05 49.0388 1247.06 52.866 1265.72 60.5205C1284.38 68.0156 1300.33 78.3811 1313.56 91.617C1326.96 104.693 1337.49 120.481 1345.14 138.979C1352.8 157.478 1356.63 177.332 1356.63 198.541ZM1120.03 164.096H1294.43C1288.37 145.119 1277.52 130.448 1261.89 120.082C1246.42 109.717 1228 104.534 1206.63 104.534C1186.06 104.534 1167.96 109.876 1152.33 120.561C1136.86 131.245 1126.09 145.757 1120.03 164.096Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M939.897 281.303L995.158 55.0166H1054.96L990.373 295.416C985.908 312.16 979.848 324.838 972.192 333.45C964.697 342.061 954.41 346.367 941.333 346.367C927.936 346.367 917.41 342.061 909.755 333.45C902.259 324.679 896.438 311.682 892.292 294.459L848.753 128.931L805.214 294.459C801.227 311.523 795.406 324.44 787.751 333.21C780.255 341.981 769.889 346.367 756.652 346.367C743.415 346.367 733.049 342.141 725.553 333.689C718.057 325.077 712.077 312.32 707.611 295.416L643.021 55.0166H705.219L759.523 280.346L808.563 88.2659C811.115 77.5815 815.9 68.8905 822.917 62.1928C830.094 55.3356 839.184 51.907 850.188 51.907C861.512 51.907 870.762 55.3356 877.938 62.1928C885.275 69.0499 890.059 77.9005 892.292 88.7443L939.897 281.303Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M529.872 190.645L657.378 343.018H577.477L467.195 204.758V343.018H405.954V0H467.195V179.881L572.932 55.0168H649.962L529.872 190.645Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M251.419 49.0388C283.953 49.0388 310.188 59.1651 330.123 79.4176C350.218 99.5107 360.266 126.301 360.266 159.79V343.02H298.546V170.076C298.546 150.302 293.203 134.833 282.518 123.67C271.992 112.507 257.718 106.926 239.697 106.926C220.719 106.926 205.488 112.747 194.005 124.388C182.682 135.87 177.02 151.258 177.02 170.554V343.02H115.301V55.0189H174.15V83.4841C182.762 72.4807 193.766 64.0289 207.162 58.1285C220.718 52.0687 235.471 49.0388 251.419 49.0388Z" fill="#1E272D" data-v-5cabd1d3></path><path d="M62.1981 343.018H0V0H62.1981V343.018Z" fill="#1E272D" data-v-5cabd1d3></path></svg>', 1)
          ])
        ], 512),
        v("div", Ys, null, 512),
        v("div", Js, [
          v("button", {
            onClick: A[0] || (A[0] = X(() => d(o).setTermsVisible(true), [
              "prevent",
              "stop"
            ]))
          }, "Terms of services"),
          v("button", {
            onClick: A[1] || (A[1] = X(() => d(o).setPrivacyVisible(true), [
              "prevent",
              "stop"
            ]))
          }, "Privacy policy")
        ])
      ], 512));
    }
  });
  mr = Ae(Qs, [
    [
      "__scopeId",
      "data-v-5cabd1d3"
    ]
  ]);
  Xs = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "33",
    height: "32",
    fill: "none",
    viewBox: "0 0 33 32"
  };
  function Ks(a, e) {
    return M(), V("svg", Xs, [
      ...e[0] || (e[0] = [
        v("path", {
          fill: "#1C272D",
          d: "m30.528 11.325-9.263-9.336a6.7 6.7 0 0 0-9.528 0l-9.263 9.336c-2.632 2.652-2.632 6.95 0 9.602l9.263 9.335A6.7 6.7 0 0 0 14.686 32V21.783A1.38 1.38 0 0 0 14 20.582a5.13 5.13 0 0 1-2.563-4.885c.2-2.496 2.216-4.504 4.696-4.678 2.97-.21 5.446 2.157 5.446 5.106a5.12 5.12 0 0 1-2.565 4.448c-.432.248-.7.708-.7 1.209v10.216a6.7 6.7 0 0 0 2.95-1.738l9.262-9.335c2.632-2.652 2.632-6.95 0-9.602z"
        }, null, -1)
      ])
    ]);
  }
  const ea = {
    render: Ks
  }, ta = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "9",
    height: "8",
    fill: "none",
    viewBox: "0 0 9 8"
  };
  function sa(a, e) {
    return M(), V("svg", ta, [
      ...e[0] || (e[0] = [
        v("path", {
          fill: "#1E272D",
          stroke: "#E1E4E5",
          "stroke-width": ".1",
          d: "m2.379 5.035 1.94 1.94-.637.636L.571 4.5l3.111-3.111.636.636-1.94 1.94-.084.085H7.55V.55h.9v4.4H2.294z"
        }, null, -1)
      ])
    ]);
  }
  const aa = {
    render: sa
  }, ra = [
    "name",
    "type",
    "placeholder"
  ], na = {
    class: "label"
  }, ia = {
    class: "bottom"
  }, oa = {
    class: "errors"
  }, la = {
    key: 0,
    "aria-live": "assertive"
  }, ua = {
    class: "press"
  }, ca = Ee({
    __name: "Field",
    props: Cs({
      type: {},
      label: {},
      name: {},
      placeholder: {},
      errors: {}
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: [
      "update:modelValue"
    ],
    setup(a, { expose: e }) {
      const t = a, s = Ts(a, "modelValue"), r = F("el"), n = F("inputEl"), i = S(false), o = P(() => i.value), l = () => {
        var _a2;
        (_a2 = n.value) == null ? void 0 : _a2.focus();
      };
      return Ge({
        el: r,
        mode: "default",
        theme: "dark",
        id: `field-${t.label}`
      }), e({
        focus: l
      }), (u, f) => (M(), V("div", {
        ref_key: "el",
        ref: r,
        class: te([
          "form-field",
          {
            focused: d(i)
          }
        ])
      }, [
        v("label", null, [
          He(v("input", {
            ref_key: "inputEl",
            ref: n,
            "onUpdate:modelValue": f[0] || (f[0] = (w) => s.value = w),
            enterkeyhint: "next",
            name: t.name,
            type: t.type,
            placeholder: t.placeholder,
            class: te({
              placeholder: d(o),
              "has-content": !!s.value
            }),
            required: "",
            autocomplete: "off",
            onFocus: f[1] || (f[1] = (w) => i.value = true),
            onBlur: f[2] || (f[2] = (w) => i.value = false)
          }, null, 42, ra), [
            [
              Ss,
              s.value
            ]
          ]),
          v("span", na, he(t.label), 1)
        ]),
        v("div", ia, [
          v("div", oa, [
            q(ne, {
              name: "reveal-y",
              mode: "out-in"
            }, {
              default: J(() => {
                var _a2;
                return [
                  ((_a2 = t.errors) == null ? void 0 : _a2.length) ? (M(), V("p", la, he(t.errors[0]), 1)) : Se("", true)
                ];
              }),
              _: 1
            })
          ]),
          v("div", ua, [
            f[3] || (f[3] = v("span", null, "Press enter", -1)),
            f[4] || (f[4] = Pe()),
            q(d(aa))
          ])
        ])
      ], 2));
    }
  }), da = Ae(ca, [
    [
      "__scopeId",
      "data-v-3d6bb353"
    ]
  ]);
  var N;
  (function(a) {
    a.assertEqual = (r) => {
    };
    function e(r) {
    }
    a.assertIs = e;
    function t(r) {
      throw new Error();
    }
    a.assertNever = t, a.arrayToEnum = (r) => {
      const n = {};
      for (const i of r) n[i] = i;
      return n;
    }, a.getValidEnumValues = (r) => {
      const n = a.objectKeys(r).filter((o) => typeof r[r[o]] != "number"), i = {};
      for (const o of n) i[o] = r[o];
      return a.objectValues(i);
    }, a.objectValues = (r) => a.objectKeys(r).map(function(n) {
      return r[n];
    }), a.objectKeys = typeof Object.keys == "function" ? (r) => Object.keys(r) : (r) => {
      const n = [];
      for (const i in r) Object.prototype.hasOwnProperty.call(r, i) && n.push(i);
      return n;
    }, a.find = (r, n) => {
      for (const i of r) if (n(i)) return i;
    }, a.isInteger = typeof Number.isInteger == "function" ? (r) => Number.isInteger(r) : (r) => typeof r == "number" && Number.isFinite(r) && Math.floor(r) === r;
    function s(r, n = " | ") {
      return r.map((i) => typeof i == "string" ? `'${i}'` : i).join(n);
    }
    a.joinValues = s, a.jsonStringifyReplacer = (r, n) => typeof n == "bigint" ? n.toString() : n;
  })(N || (N = {}));
  var $t;
  (function(a) {
    a.mergeShapes = (e, t) => ({
      ...e,
      ...t
    });
  })($t || ($t = {}));
  const p = N.arrayToEnum([
    "string",
    "nan",
    "number",
    "integer",
    "float",
    "boolean",
    "date",
    "bigint",
    "symbol",
    "function",
    "undefined",
    "null",
    "array",
    "object",
    "unknown",
    "promise",
    "void",
    "never",
    "map",
    "set"
  ]), _e = (a) => {
    switch (typeof a) {
      case "undefined":
        return p.undefined;
      case "string":
        return p.string;
      case "number":
        return Number.isNaN(a) ? p.nan : p.number;
      case "boolean":
        return p.boolean;
      case "function":
        return p.function;
      case "bigint":
        return p.bigint;
      case "symbol":
        return p.symbol;
      case "object":
        return Array.isArray(a) ? p.array : a === null ? p.null : a.then && typeof a.then == "function" && a.catch && typeof a.catch == "function" ? p.promise : typeof Map < "u" && a instanceof Map ? p.map : typeof Set < "u" && a instanceof Set ? p.set : typeof Date < "u" && a instanceof Date ? p.date : p.object;
      default:
        return p.unknown;
    }
  }, c = N.arrayToEnum([
    "invalid_type",
    "invalid_literal",
    "custom",
    "invalid_union",
    "invalid_union_discriminator",
    "invalid_enum_value",
    "unrecognized_keys",
    "invalid_arguments",
    "invalid_return_type",
    "invalid_date",
    "invalid_string",
    "too_small",
    "too_big",
    "invalid_intersection_types",
    "not_multiple_of",
    "not_finite"
  ]);
  class de extends Error {
    get errors() {
      return this.issues;
    }
    constructor(e) {
      super(), this.issues = [], this.addIssue = (s) => {
        this.issues = [
          ...this.issues,
          s
        ];
      }, this.addIssues = (s = []) => {
        this.issues = [
          ...this.issues,
          ...s
        ];
      };
      const t = new.target.prototype;
      Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
    }
    format(e) {
      const t = e || function(n) {
        return n.message;
      }, s = {
        _errors: []
      }, r = (n) => {
        for (const i of n.issues) if (i.code === "invalid_union") i.unionErrors.map(r);
        else if (i.code === "invalid_return_type") r(i.returnTypeError);
        else if (i.code === "invalid_arguments") r(i.argumentsError);
        else if (i.path.length === 0) s._errors.push(t(i));
        else {
          let o = s, l = 0;
          for (; l < i.path.length; ) {
            const u = i.path[l];
            l === i.path.length - 1 ? (o[u] = o[u] || {
              _errors: []
            }, o[u]._errors.push(t(i))) : o[u] = o[u] || {
              _errors: []
            }, o = o[u], l++;
          }
        }
      };
      return r(this), s;
    }
    static assert(e) {
      if (!(e instanceof de)) throw new Error(`Not a ZodError: ${e}`);
    }
    toString() {
      return this.message;
    }
    get message() {
      return JSON.stringify(this.issues, N.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
      return this.issues.length === 0;
    }
    flatten(e = (t) => t.message) {
      const t = {}, s = [];
      for (const r of this.issues) if (r.path.length > 0) {
        const n = r.path[0];
        t[n] = t[n] || [], t[n].push(e(r));
      } else s.push(e(r));
      return {
        formErrors: s,
        fieldErrors: t
      };
    }
    get formErrors() {
      return this.flatten();
    }
  }
  de.create = (a) => new de(a);
  const mt = (a, e) => {
    let t;
    switch (a.code) {
      case c.invalid_type:
        a.received === p.undefined ? t = "Required" : t = `Expected ${a.expected}, received ${a.received}`;
        break;
      case c.invalid_literal:
        t = `Invalid literal value, expected ${JSON.stringify(a.expected, N.jsonStringifyReplacer)}`;
        break;
      case c.unrecognized_keys:
        t = `Unrecognized key(s) in object: ${N.joinValues(a.keys, ", ")}`;
        break;
      case c.invalid_union:
        t = "Invalid input";
        break;
      case c.invalid_union_discriminator:
        t = `Invalid discriminator value. Expected ${N.joinValues(a.options)}`;
        break;
      case c.invalid_enum_value:
        t = `Invalid enum value. Expected ${N.joinValues(a.options)}, received '${a.received}'`;
        break;
      case c.invalid_arguments:
        t = "Invalid function arguments";
        break;
      case c.invalid_return_type:
        t = "Invalid function return type";
        break;
      case c.invalid_date:
        t = "Invalid date";
        break;
      case c.invalid_string:
        typeof a.validation == "object" ? "includes" in a.validation ? (t = `Invalid input: must include "${a.validation.includes}"`, typeof a.validation.position == "number" && (t = `${t} at one or more positions greater than or equal to ${a.validation.position}`)) : "startsWith" in a.validation ? t = `Invalid input: must start with "${a.validation.startsWith}"` : "endsWith" in a.validation ? t = `Invalid input: must end with "${a.validation.endsWith}"` : N.assertNever(a.validation) : a.validation !== "regex" ? t = `Invalid ${a.validation}` : t = "Invalid";
        break;
      case c.too_small:
        a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "more than"} ${a.minimum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at least" : "over"} ${a.minimum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "bigint" ? t = `Number must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${a.minimum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly equal to " : a.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(a.minimum))}` : t = "Invalid input";
        break;
      case c.too_big:
        a.type === "array" ? t = `Array must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "less than"} ${a.maximum} element(s)` : a.type === "string" ? t = `String must contain ${a.exact ? "exactly" : a.inclusive ? "at most" : "under"} ${a.maximum} character(s)` : a.type === "number" ? t = `Number must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "bigint" ? t = `BigInt must be ${a.exact ? "exactly" : a.inclusive ? "less than or equal to" : "less than"} ${a.maximum}` : a.type === "date" ? t = `Date must be ${a.exact ? "exactly" : a.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(a.maximum))}` : t = "Invalid input";
        break;
      case c.custom:
        t = "Invalid input";
        break;
      case c.invalid_intersection_types:
        t = "Intersection results could not be merged";
        break;
      case c.not_multiple_of:
        t = `Number must be a multiple of ${a.multipleOf}`;
        break;
      case c.not_finite:
        t = "Number must be finite";
        break;
      default:
        t = e.defaultError, N.assertNever(a);
    }
    return {
      message: t
    };
  };
  let fa = mt;
  function ha() {
    return fa;
  }
  const pa = (a) => {
    const { data: e, path: t, errorMaps: s, issueData: r } = a, n = [
      ...t,
      ...r.path || []
    ], i = {
      ...r,
      path: n
    };
    if (r.message !== void 0) return {
      ...r,
      path: n,
      message: r.message
    };
    let o = "";
    const l = s.filter((u) => !!u).slice().reverse();
    for (const u of l) o = u(i, {
      data: e,
      defaultError: o
    }).message;
    return {
      ...r,
      path: n,
      message: o
    };
  };
  function h(a, e) {
    const t = ha(), s = pa({
      issueData: e,
      data: a.data,
      path: a.path,
      errorMaps: [
        a.common.contextualErrorMap,
        a.schemaErrorMap,
        t,
        t === mt ? void 0 : mt
      ].filter((r) => !!r)
    });
    a.common.issues.push(s);
  }
  class K {
    constructor() {
      this.value = "valid";
    }
    dirty() {
      this.value === "valid" && (this.value = "dirty");
    }
    abort() {
      this.value !== "aborted" && (this.value = "aborted");
    }
    static mergeArray(e, t) {
      const s = [];
      for (const r of t) {
        if (r.status === "aborted") return k;
        r.status === "dirty" && e.dirty(), s.push(r.value);
      }
      return {
        status: e.value,
        value: s
      };
    }
    static async mergeObjectAsync(e, t) {
      const s = [];
      for (const r of t) {
        const n = await r.key, i = await r.value;
        s.push({
          key: n,
          value: i
        });
      }
      return K.mergeObjectSync(e, s);
    }
    static mergeObjectSync(e, t) {
      const s = {};
      for (const r of t) {
        const { key: n, value: i } = r;
        if (n.status === "aborted" || i.status === "aborted") return k;
        n.status === "dirty" && e.dirty(), i.status === "dirty" && e.dirty(), n.value !== "__proto__" && (typeof i.value < "u" || r.alwaysSet) && (s[n.value] = i.value);
      }
      return {
        status: e.value,
        value: s
      };
    }
  }
  const k = Object.freeze({
    status: "aborted"
  }), qe = (a) => ({
    status: "dirty",
    value: a
  }), se = (a) => ({
    status: "valid",
    value: a
  }), Rt = (a) => a.status === "aborted", Zt = (a) => a.status === "dirty", Me = (a) => a.status === "valid", ot = (a) => typeof Promise < "u" && a instanceof Promise;
  var m;
  (function(a) {
    a.errToObj = (e) => typeof e == "string" ? {
      message: e
    } : e || {}, a.toString = (e) => typeof e == "string" ? e : e == null ? void 0 : e.message;
  })(m || (m = {}));
  class xe {
    constructor(e, t, s, r) {
      this._cachedPath = [], this.parent = e, this.data = t, this._path = s, this._key = r;
    }
    get path() {
      return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
    }
  }
  const Pt = (a, e) => {
    if (Me(e)) return {
      success: true,
      data: e.value
    };
    if (!a.common.issues.length) throw new Error("Validation failed but no issues detected.");
    return {
      success: false,
      get error() {
        if (this._error) return this._error;
        const t = new de(a.common.issues);
        return this._error = t, this._error;
      }
    };
  };
  function T(a) {
    if (!a) return {};
    const { errorMap: e, invalid_type_error: t, required_error: s, description: r } = a;
    if (e && (t || s)) throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
    return e ? {
      errorMap: e,
      description: r
    } : {
      errorMap: (i, o) => {
        const { message: l } = a;
        return i.code === "invalid_enum_value" ? {
          message: l ?? o.defaultError
        } : typeof o.data > "u" ? {
          message: l ?? s ?? o.defaultError
        } : i.code !== "invalid_type" ? {
          message: o.defaultError
        } : {
          message: l ?? t ?? o.defaultError
        };
      },
      description: r
    };
  }
  class E {
    get description() {
      return this._def.description;
    }
    _getType(e) {
      return _e(e.data);
    }
    _getOrReturnCtx(e, t) {
      return t || {
        common: e.parent.common,
        data: e.data,
        parsedType: _e(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      };
    }
    _processInputParams(e) {
      return {
        status: new K(),
        ctx: {
          common: e.parent.common,
          data: e.data,
          parsedType: _e(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent
        }
      };
    }
    _parseSync(e) {
      const t = this._parse(e);
      if (ot(t)) throw new Error("Synchronous parse encountered promise.");
      return t;
    }
    _parseAsync(e) {
      const t = this._parse(e);
      return Promise.resolve(t);
    }
    parse(e, t) {
      const s = this.safeParse(e, t);
      if (s.success) return s.data;
      throw s.error;
    }
    safeParse(e, t) {
      const s = {
        common: {
          issues: [],
          async: (t == null ? void 0 : t.async) ?? false,
          contextualErrorMap: t == null ? void 0 : t.errorMap
        },
        path: (t == null ? void 0 : t.path) || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: _e(e)
      }, r = this._parseSync({
        data: e,
        path: s.path,
        parent: s
      });
      return Pt(s, r);
    }
    "~validate"(e) {
      var _a2, _b;
      const t = {
        common: {
          issues: [],
          async: !!this["~standard"].async
        },
        path: [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: _e(e)
      };
      if (!this["~standard"].async) try {
        const s = this._parseSync({
          data: e,
          path: [],
          parent: t
        });
        return Me(s) ? {
          value: s.value
        } : {
          issues: t.common.issues
        };
      } catch (s) {
        ((_b = (_a2 = s == null ? void 0 : s.message) == null ? void 0 : _a2.toLowerCase()) == null ? void 0 : _b.includes("encountered")) && (this["~standard"].async = true), t.common = {
          issues: [],
          async: true
        };
      }
      return this._parseAsync({
        data: e,
        path: [],
        parent: t
      }).then((s) => Me(s) ? {
        value: s.value
      } : {
        issues: t.common.issues
      });
    }
    async parseAsync(e, t) {
      const s = await this.safeParseAsync(e, t);
      if (s.success) return s.data;
      throw s.error;
    }
    async safeParseAsync(e, t) {
      const s = {
        common: {
          issues: [],
          contextualErrorMap: t == null ? void 0 : t.errorMap,
          async: true
        },
        path: (t == null ? void 0 : t.path) || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: _e(e)
      }, r = this._parse({
        data: e,
        path: s.path,
        parent: s
      }), n = await (ot(r) ? r : Promise.resolve(r));
      return Pt(s, n);
    }
    refine(e, t) {
      const s = (r) => typeof t == "string" || typeof t > "u" ? {
        message: t
      } : typeof t == "function" ? t(r) : t;
      return this._refinement((r, n) => {
        const i = e(r), o = () => n.addIssue({
          code: c.custom,
          ...s(r)
        });
        return typeof Promise < "u" && i instanceof Promise ? i.then((l) => l ? true : (o(), false)) : i ? true : (o(), false);
      });
    }
    refinement(e, t) {
      return this._refinement((s, r) => e(s) ? true : (r.addIssue(typeof t == "function" ? t(s, r) : t), false));
    }
    _refinement(e) {
      return new Le({
        schema: this,
        typeName: b.ZodEffects,
        effect: {
          type: "refinement",
          refinement: e
        }
      });
    }
    superRefine(e) {
      return this._refinement(e);
    }
    constructor(e) {
      this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
        version: 1,
        vendor: "zod",
        validate: (t) => this["~validate"](t)
      };
    }
    optional() {
      return ye.create(this, this._def);
    }
    nullable() {
      return je.create(this, this._def);
    }
    nullish() {
      return this.nullable().optional();
    }
    array() {
      return ce.create(this);
    }
    promise() {
      return dt.create(this, this._def);
    }
    or(e) {
      return ut.create([
        this,
        e
      ], this._def);
    }
    and(e) {
      return ct.create(this, e, this._def);
    }
    transform(e) {
      return new Le({
        ...T(this._def),
        schema: this,
        typeName: b.ZodEffects,
        effect: {
          type: "transform",
          transform: e
        }
      });
    }
    default(e) {
      const t = typeof e == "function" ? e : () => e;
      return new _t({
        ...T(this._def),
        innerType: this,
        defaultValue: t,
        typeName: b.ZodDefault
      });
    }
    brand() {
      return new Va({
        typeName: b.ZodBranded,
        type: this,
        ...T(this._def)
      });
    }
    catch(e) {
      const t = typeof e == "function" ? e : () => e;
      return new gt({
        ...T(this._def),
        innerType: this,
        catchValue: t,
        typeName: b.ZodCatch
      });
    }
    describe(e) {
      const t = this.constructor;
      return new t({
        ...this._def,
        description: e
      });
    }
    pipe(e) {
      return wt.create(this, e);
    }
    readonly() {
      return yt.create(this);
    }
    isOptional() {
      return this.safeParse(void 0).success;
    }
    isNullable() {
      return this.safeParse(null).success;
    }
  }
  const ma = /^c[^\s-]{8,}$/i, va = /^[0-9a-z]+$/, _a = /^[0-9A-HJKMNP-TV-Z]{26}$/i, ga = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, ya = /^[a-z0-9_-]{21}$/i, xa = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, ka = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, ba = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, wa = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
  let ft;
  const Ca = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ta = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Sa = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Oa = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ea = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Aa = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, as = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Ia = new RegExp(`^${as}$`);
  function rs(a) {
    let e = "[0-5]\\d";
    a.precision ? e = `${e}\\.\\d{${a.precision}}` : a.precision == null && (e = `${e}(\\.\\d+)?`);
    const t = a.precision ? "+" : "?";
    return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`;
  }
  function Na(a) {
    return new RegExp(`^${rs(a)}$`);
  }
  function $a(a) {
    let e = `${as}T${rs(a)}`;
    const t = [];
    return t.push(a.local ? "Z?" : "Z"), a.offset && t.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${t.join("|")})`, new RegExp(`^${e}$`);
  }
  function Ra(a, e) {
    return !!((e === "v4" || !e) && Ca.test(a) || (e === "v6" || !e) && Sa.test(a));
  }
  function Za(a, e) {
    if (!xa.test(a)) return false;
    try {
      const [t] = a.split(".");
      if (!t) return false;
      const s = t.replace(/-/g, "+").replace(/_/g, "/").padEnd(t.length + (4 - t.length % 4) % 4, "="), r = JSON.parse(atob(s));
      return !(typeof r != "object" || r === null || "typ" in r && (r == null ? void 0 : r.typ) !== "JWT" || !r.alg || e && r.alg !== e);
    } catch {
      return false;
    }
  }
  function Pa(a, e) {
    return !!((e === "v4" || !e) && Ta.test(a) || (e === "v6" || !e) && Oa.test(a));
  }
  class ge extends E {
    _parse(e) {
      if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== p.string) {
        const n = this._getOrReturnCtx(e);
        return h(n, {
          code: c.invalid_type,
          expected: p.string,
          received: n.parsedType
        }), k;
      }
      const s = new K();
      let r;
      for (const n of this._def.checks) if (n.kind === "min") e.data.length < n.value && (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.too_small,
        minimum: n.value,
        type: "string",
        inclusive: true,
        exact: false,
        message: n.message
      }), s.dirty());
      else if (n.kind === "max") e.data.length > n.value && (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.too_big,
        maximum: n.value,
        type: "string",
        inclusive: true,
        exact: false,
        message: n.message
      }), s.dirty());
      else if (n.kind === "length") {
        const i = e.data.length > n.value, o = e.data.length < n.value;
        (i || o) && (r = this._getOrReturnCtx(e, r), i ? h(r, {
          code: c.too_big,
          maximum: n.value,
          type: "string",
          inclusive: true,
          exact: true,
          message: n.message
        }) : o && h(r, {
          code: c.too_small,
          minimum: n.value,
          type: "string",
          inclusive: true,
          exact: true,
          message: n.message
        }), s.dirty());
      } else if (n.kind === "email") ba.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "email",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "emoji") ft || (ft = new RegExp(wa, "u")), ft.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "emoji",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "uuid") ga.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "uuid",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "nanoid") ya.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "nanoid",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "cuid") ma.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "cuid",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "cuid2") va.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "cuid2",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "ulid") _a.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "ulid",
        code: c.invalid_string,
        message: n.message
      }), s.dirty());
      else if (n.kind === "url") try {
        new URL(e.data);
      } catch {
        r = this._getOrReturnCtx(e, r), h(r, {
          validation: "url",
          code: c.invalid_string,
          message: n.message
        }), s.dirty();
      }
      else n.kind === "regex" ? (n.regex.lastIndex = 0, n.regex.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "regex",
        code: c.invalid_string,
        message: n.message
      }), s.dirty())) : n.kind === "trim" ? e.data = e.data.trim() : n.kind === "includes" ? e.data.includes(n.value, n.position) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: {
          includes: n.value,
          position: n.position
        },
        message: n.message
      }), s.dirty()) : n.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : n.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : n.kind === "startsWith" ? e.data.startsWith(n.value) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: {
          startsWith: n.value
        },
        message: n.message
      }), s.dirty()) : n.kind === "endsWith" ? e.data.endsWith(n.value) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: {
          endsWith: n.value
        },
        message: n.message
      }), s.dirty()) : n.kind === "datetime" ? $a(n).test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: "datetime",
        message: n.message
      }), s.dirty()) : n.kind === "date" ? Ia.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: "date",
        message: n.message
      }), s.dirty()) : n.kind === "time" ? Na(n).test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.invalid_string,
        validation: "time",
        message: n.message
      }), s.dirty()) : n.kind === "duration" ? ka.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "duration",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : n.kind === "ip" ? Ra(e.data, n.version) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "ip",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : n.kind === "jwt" ? Za(e.data, n.alg) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "jwt",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : n.kind === "cidr" ? Pa(e.data, n.version) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "cidr",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : n.kind === "base64" ? Ea.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "base64",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : n.kind === "base64url" ? Aa.test(e.data) || (r = this._getOrReturnCtx(e, r), h(r, {
        validation: "base64url",
        code: c.invalid_string,
        message: n.message
      }), s.dirty()) : N.assertNever(n);
      return {
        status: s.value,
        value: e.data
      };
    }
    _regex(e, t, s) {
      return this.refinement((r) => e.test(r), {
        validation: t,
        code: c.invalid_string,
        ...m.errToObj(s)
      });
    }
    _addCheck(e) {
      return new ge({
        ...this._def,
        checks: [
          ...this._def.checks,
          e
        ]
      });
    }
    email(e) {
      return this._addCheck({
        kind: "email",
        ...m.errToObj(e)
      });
    }
    url(e) {
      return this._addCheck({
        kind: "url",
        ...m.errToObj(e)
      });
    }
    emoji(e) {
      return this._addCheck({
        kind: "emoji",
        ...m.errToObj(e)
      });
    }
    uuid(e) {
      return this._addCheck({
        kind: "uuid",
        ...m.errToObj(e)
      });
    }
    nanoid(e) {
      return this._addCheck({
        kind: "nanoid",
        ...m.errToObj(e)
      });
    }
    cuid(e) {
      return this._addCheck({
        kind: "cuid",
        ...m.errToObj(e)
      });
    }
    cuid2(e) {
      return this._addCheck({
        kind: "cuid2",
        ...m.errToObj(e)
      });
    }
    ulid(e) {
      return this._addCheck({
        kind: "ulid",
        ...m.errToObj(e)
      });
    }
    base64(e) {
      return this._addCheck({
        kind: "base64",
        ...m.errToObj(e)
      });
    }
    base64url(e) {
      return this._addCheck({
        kind: "base64url",
        ...m.errToObj(e)
      });
    }
    jwt(e) {
      return this._addCheck({
        kind: "jwt",
        ...m.errToObj(e)
      });
    }
    ip(e) {
      return this._addCheck({
        kind: "ip",
        ...m.errToObj(e)
      });
    }
    cidr(e) {
      return this._addCheck({
        kind: "cidr",
        ...m.errToObj(e)
      });
    }
    datetime(e) {
      return typeof e == "string" ? this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: e
      }) : this._addCheck({
        kind: "datetime",
        precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
        offset: (e == null ? void 0 : e.offset) ?? false,
        local: (e == null ? void 0 : e.local) ?? false,
        ...m.errToObj(e == null ? void 0 : e.message)
      });
    }
    date(e) {
      return this._addCheck({
        kind: "date",
        message: e
      });
    }
    time(e) {
      return typeof e == "string" ? this._addCheck({
        kind: "time",
        precision: null,
        message: e
      }) : this._addCheck({
        kind: "time",
        precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
        ...m.errToObj(e == null ? void 0 : e.message)
      });
    }
    duration(e) {
      return this._addCheck({
        kind: "duration",
        ...m.errToObj(e)
      });
    }
    regex(e, t) {
      return this._addCheck({
        kind: "regex",
        regex: e,
        ...m.errToObj(t)
      });
    }
    includes(e, t) {
      return this._addCheck({
        kind: "includes",
        value: e,
        position: t == null ? void 0 : t.position,
        ...m.errToObj(t == null ? void 0 : t.message)
      });
    }
    startsWith(e, t) {
      return this._addCheck({
        kind: "startsWith",
        value: e,
        ...m.errToObj(t)
      });
    }
    endsWith(e, t) {
      return this._addCheck({
        kind: "endsWith",
        value: e,
        ...m.errToObj(t)
      });
    }
    min(e, t) {
      return this._addCheck({
        kind: "min",
        value: e,
        ...m.errToObj(t)
      });
    }
    max(e, t) {
      return this._addCheck({
        kind: "max",
        value: e,
        ...m.errToObj(t)
      });
    }
    length(e, t) {
      return this._addCheck({
        kind: "length",
        value: e,
        ...m.errToObj(t)
      });
    }
    nonempty(e) {
      return this.min(1, m.errToObj(e));
    }
    trim() {
      return new ge({
        ...this._def,
        checks: [
          ...this._def.checks,
          {
            kind: "trim"
          }
        ]
      });
    }
    toLowerCase() {
      return new ge({
        ...this._def,
        checks: [
          ...this._def.checks,
          {
            kind: "toLowerCase"
          }
        ]
      });
    }
    toUpperCase() {
      return new ge({
        ...this._def,
        checks: [
          ...this._def.checks,
          {
            kind: "toUpperCase"
          }
        ]
      });
    }
    get isDatetime() {
      return !!this._def.checks.find((e) => e.kind === "datetime");
    }
    get isDate() {
      return !!this._def.checks.find((e) => e.kind === "date");
    }
    get isTime() {
      return !!this._def.checks.find((e) => e.kind === "time");
    }
    get isDuration() {
      return !!this._def.checks.find((e) => e.kind === "duration");
    }
    get isEmail() {
      return !!this._def.checks.find((e) => e.kind === "email");
    }
    get isURL() {
      return !!this._def.checks.find((e) => e.kind === "url");
    }
    get isEmoji() {
      return !!this._def.checks.find((e) => e.kind === "emoji");
    }
    get isUUID() {
      return !!this._def.checks.find((e) => e.kind === "uuid");
    }
    get isNANOID() {
      return !!this._def.checks.find((e) => e.kind === "nanoid");
    }
    get isCUID() {
      return !!this._def.checks.find((e) => e.kind === "cuid");
    }
    get isCUID2() {
      return !!this._def.checks.find((e) => e.kind === "cuid2");
    }
    get isULID() {
      return !!this._def.checks.find((e) => e.kind === "ulid");
    }
    get isIP() {
      return !!this._def.checks.find((e) => e.kind === "ip");
    }
    get isCIDR() {
      return !!this._def.checks.find((e) => e.kind === "cidr");
    }
    get isBase64() {
      return !!this._def.checks.find((e) => e.kind === "base64");
    }
    get isBase64url() {
      return !!this._def.checks.find((e) => e.kind === "base64url");
    }
    get minLength() {
      let e = null;
      for (const t of this._def.checks) t.kind === "min" && (e === null || t.value > e) && (e = t.value);
      return e;
    }
    get maxLength() {
      let e = null;
      for (const t of this._def.checks) t.kind === "max" && (e === null || t.value < e) && (e = t.value);
      return e;
    }
  }
  ge.create = (a) => new ge({
    checks: [],
    typeName: b.ZodString,
    coerce: (a == null ? void 0 : a.coerce) ?? false,
    ...T(a)
  });
  function Ma(a, e) {
    const t = (a.toString().split(".")[1] || "").length, s = (e.toString().split(".")[1] || "").length, r = t > s ? t : s, n = Number.parseInt(a.toFixed(r).replace(".", "")), i = Number.parseInt(e.toFixed(r).replace(".", ""));
    return n % i / 10 ** r;
  }
  class Ye extends E {
    constructor() {
      super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
    }
    _parse(e) {
      if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== p.number) {
        const n = this._getOrReturnCtx(e);
        return h(n, {
          code: c.invalid_type,
          expected: p.number,
          received: n.parsedType
        }), k;
      }
      let s;
      const r = new K();
      for (const n of this._def.checks) n.kind === "int" ? N.isInteger(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.invalid_type,
        expected: "integer",
        received: "float",
        message: n.message
      }), r.dirty()) : n.kind === "min" ? (n.inclusive ? e.data < n.value : e.data <= n.value) && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.too_small,
        minimum: n.value,
        type: "number",
        inclusive: n.inclusive,
        exact: false,
        message: n.message
      }), r.dirty()) : n.kind === "max" ? (n.inclusive ? e.data > n.value : e.data >= n.value) && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.too_big,
        maximum: n.value,
        type: "number",
        inclusive: n.inclusive,
        exact: false,
        message: n.message
      }), r.dirty()) : n.kind === "multipleOf" ? Ma(e.data, n.value) !== 0 && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.not_multiple_of,
        multipleOf: n.value,
        message: n.message
      }), r.dirty()) : n.kind === "finite" ? Number.isFinite(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.not_finite,
        message: n.message
      }), r.dirty()) : N.assertNever(n);
      return {
        status: r.value,
        value: e.data
      };
    }
    gte(e, t) {
      return this.setLimit("min", e, true, m.toString(t));
    }
    gt(e, t) {
      return this.setLimit("min", e, false, m.toString(t));
    }
    lte(e, t) {
      return this.setLimit("max", e, true, m.toString(t));
    }
    lt(e, t) {
      return this.setLimit("max", e, false, m.toString(t));
    }
    setLimit(e, t, s, r) {
      return new Ye({
        ...this._def,
        checks: [
          ...this._def.checks,
          {
            kind: e,
            value: t,
            inclusive: s,
            message: m.toString(r)
          }
        ]
      });
    }
    _addCheck(e) {
      return new Ye({
        ...this._def,
        checks: [
          ...this._def.checks,
          e
        ]
      });
    }
    int(e) {
      return this._addCheck({
        kind: "int",
        message: m.toString(e)
      });
    }
    positive(e) {
      return this._addCheck({
        kind: "min",
        value: 0,
        inclusive: false,
        message: m.toString(e)
      });
    }
    negative(e) {
      return this._addCheck({
        kind: "max",
        value: 0,
        inclusive: false,
        message: m.toString(e)
      });
    }
    nonpositive(e) {
      return this._addCheck({
        kind: "max",
        value: 0,
        inclusive: true,
        message: m.toString(e)
      });
    }
    nonnegative(e) {
      return this._addCheck({
        kind: "min",
        value: 0,
        inclusive: true,
        message: m.toString(e)
      });
    }
    multipleOf(e, t) {
      return this._addCheck({
        kind: "multipleOf",
        value: e,
        message: m.toString(t)
      });
    }
    finite(e) {
      return this._addCheck({
        kind: "finite",
        message: m.toString(e)
      });
    }
    safe(e) {
      return this._addCheck({
        kind: "min",
        inclusive: true,
        value: Number.MIN_SAFE_INTEGER,
        message: m.toString(e)
      })._addCheck({
        kind: "max",
        inclusive: true,
        value: Number.MAX_SAFE_INTEGER,
        message: m.toString(e)
      });
    }
    get minValue() {
      let e = null;
      for (const t of this._def.checks) t.kind === "min" && (e === null || t.value > e) && (e = t.value);
      return e;
    }
    get maxValue() {
      let e = null;
      for (const t of this._def.checks) t.kind === "max" && (e === null || t.value < e) && (e = t.value);
      return e;
    }
    get isInt() {
      return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && N.isInteger(e.value));
    }
    get isFinite() {
      let e = null, t = null;
      for (const s of this._def.checks) {
        if (s.kind === "finite" || s.kind === "int" || s.kind === "multipleOf") return true;
        s.kind === "min" ? (t === null || s.value > t) && (t = s.value) : s.kind === "max" && (e === null || s.value < e) && (e = s.value);
      }
      return Number.isFinite(t) && Number.isFinite(e);
    }
  }
  Ye.create = (a) => new Ye({
    checks: [],
    typeName: b.ZodNumber,
    coerce: (a == null ? void 0 : a.coerce) || false,
    ...T(a)
  });
  class Je extends E {
    constructor() {
      super(...arguments), this.min = this.gte, this.max = this.lte;
    }
    _parse(e) {
      if (this._def.coerce) try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
      if (this._getType(e) !== p.bigint) return this._getInvalidInput(e);
      let s;
      const r = new K();
      for (const n of this._def.checks) n.kind === "min" ? (n.inclusive ? e.data < n.value : e.data <= n.value) && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.too_small,
        type: "bigint",
        minimum: n.value,
        inclusive: n.inclusive,
        message: n.message
      }), r.dirty()) : n.kind === "max" ? (n.inclusive ? e.data > n.value : e.data >= n.value) && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.too_big,
        type: "bigint",
        maximum: n.value,
        inclusive: n.inclusive,
        message: n.message
      }), r.dirty()) : n.kind === "multipleOf" ? e.data % n.value !== BigInt(0) && (s = this._getOrReturnCtx(e, s), h(s, {
        code: c.not_multiple_of,
        multipleOf: n.value,
        message: n.message
      }), r.dirty()) : N.assertNever(n);
      return {
        status: r.value,
        value: e.data
      };
    }
    _getInvalidInput(e) {
      const t = this._getOrReturnCtx(e);
      return h(t, {
        code: c.invalid_type,
        expected: p.bigint,
        received: t.parsedType
      }), k;
    }
    gte(e, t) {
      return this.setLimit("min", e, true, m.toString(t));
    }
    gt(e, t) {
      return this.setLimit("min", e, false, m.toString(t));
    }
    lte(e, t) {
      return this.setLimit("max", e, true, m.toString(t));
    }
    lt(e, t) {
      return this.setLimit("max", e, false, m.toString(t));
    }
    setLimit(e, t, s, r) {
      return new Je({
        ...this._def,
        checks: [
          ...this._def.checks,
          {
            kind: e,
            value: t,
            inclusive: s,
            message: m.toString(r)
          }
        ]
      });
    }
    _addCheck(e) {
      return new Je({
        ...this._def,
        checks: [
          ...this._def.checks,
          e
        ]
      });
    }
    positive(e) {
      return this._addCheck({
        kind: "min",
        value: BigInt(0),
        inclusive: false,
        message: m.toString(e)
      });
    }
    negative(e) {
      return this._addCheck({
        kind: "max",
        value: BigInt(0),
        inclusive: false,
        message: m.toString(e)
      });
    }
    nonpositive(e) {
      return this._addCheck({
        kind: "max",
        value: BigInt(0),
        inclusive: true,
        message: m.toString(e)
      });
    }
    nonnegative(e) {
      return this._addCheck({
        kind: "min",
        value: BigInt(0),
        inclusive: true,
        message: m.toString(e)
      });
    }
    multipleOf(e, t) {
      return this._addCheck({
        kind: "multipleOf",
        value: e,
        message: m.toString(t)
      });
    }
    get minValue() {
      let e = null;
      for (const t of this._def.checks) t.kind === "min" && (e === null || t.value > e) && (e = t.value);
      return e;
    }
    get maxValue() {
      let e = null;
      for (const t of this._def.checks) t.kind === "max" && (e === null || t.value < e) && (e = t.value);
      return e;
    }
  }
  Je.create = (a) => new Je({
    checks: [],
    typeName: b.ZodBigInt,
    coerce: (a == null ? void 0 : a.coerce) ?? false,
    ...T(a)
  });
  class Mt extends E {
    _parse(e) {
      if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== p.boolean) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.boolean,
          received: s.parsedType
        }), k;
      }
      return se(e.data);
    }
  }
  Mt.create = (a) => new Mt({
    typeName: b.ZodBoolean,
    coerce: (a == null ? void 0 : a.coerce) || false,
    ...T(a)
  });
  class lt extends E {
    _parse(e) {
      if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== p.date) {
        const n = this._getOrReturnCtx(e);
        return h(n, {
          code: c.invalid_type,
          expected: p.date,
          received: n.parsedType
        }), k;
      }
      if (Number.isNaN(e.data.getTime())) {
        const n = this._getOrReturnCtx(e);
        return h(n, {
          code: c.invalid_date
        }), k;
      }
      const s = new K();
      let r;
      for (const n of this._def.checks) n.kind === "min" ? e.data.getTime() < n.value && (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.too_small,
        message: n.message,
        inclusive: true,
        exact: false,
        minimum: n.value,
        type: "date"
      }), s.dirty()) : n.kind === "max" ? e.data.getTime() > n.value && (r = this._getOrReturnCtx(e, r), h(r, {
        code: c.too_big,
        message: n.message,
        inclusive: true,
        exact: false,
        maximum: n.value,
        type: "date"
      }), s.dirty()) : N.assertNever(n);
      return {
        status: s.value,
        value: new Date(e.data.getTime())
      };
    }
    _addCheck(e) {
      return new lt({
        ...this._def,
        checks: [
          ...this._def.checks,
          e
        ]
      });
    }
    min(e, t) {
      return this._addCheck({
        kind: "min",
        value: e.getTime(),
        message: m.toString(t)
      });
    }
    max(e, t) {
      return this._addCheck({
        kind: "max",
        value: e.getTime(),
        message: m.toString(t)
      });
    }
    get minDate() {
      let e = null;
      for (const t of this._def.checks) t.kind === "min" && (e === null || t.value > e) && (e = t.value);
      return e != null ? new Date(e) : null;
    }
    get maxDate() {
      let e = null;
      for (const t of this._def.checks) t.kind === "max" && (e === null || t.value < e) && (e = t.value);
      return e != null ? new Date(e) : null;
    }
  }
  lt.create = (a) => new lt({
    checks: [],
    coerce: (a == null ? void 0 : a.coerce) || false,
    typeName: b.ZodDate,
    ...T(a)
  });
  class Vt extends E {
    _parse(e) {
      if (this._getType(e) !== p.symbol) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.symbol,
          received: s.parsedType
        }), k;
      }
      return se(e.data);
    }
  }
  Vt.create = (a) => new Vt({
    typeName: b.ZodSymbol,
    ...T(a)
  });
  class Lt extends E {
    _parse(e) {
      if (this._getType(e) !== p.undefined) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.undefined,
          received: s.parsedType
        }), k;
      }
      return se(e.data);
    }
  }
  Lt.create = (a) => new Lt({
    typeName: b.ZodUndefined,
    ...T(a)
  });
  class jt extends E {
    _parse(e) {
      if (this._getType(e) !== p.null) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.null,
          received: s.parsedType
        }), k;
      }
      return se(e.data);
    }
  }
  jt.create = (a) => new jt({
    typeName: b.ZodNull,
    ...T(a)
  });
  class Dt extends E {
    constructor() {
      super(...arguments), this._any = true;
    }
    _parse(e) {
      return se(e.data);
    }
  }
  Dt.create = (a) => new Dt({
    typeName: b.ZodAny,
    ...T(a)
  });
  class zt extends E {
    constructor() {
      super(...arguments), this._unknown = true;
    }
    _parse(e) {
      return se(e.data);
    }
  }
  zt.create = (a) => new zt({
    typeName: b.ZodUnknown,
    ...T(a)
  });
  class ke extends E {
    _parse(e) {
      const t = this._getOrReturnCtx(e);
      return h(t, {
        code: c.invalid_type,
        expected: p.never,
        received: t.parsedType
      }), k;
    }
  }
  ke.create = (a) => new ke({
    typeName: b.ZodNever,
    ...T(a)
  });
  class Ft extends E {
    _parse(e) {
      if (this._getType(e) !== p.undefined) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.void,
          received: s.parsedType
        }), k;
      }
      return se(e.data);
    }
  }
  Ft.create = (a) => new Ft({
    typeName: b.ZodVoid,
    ...T(a)
  });
  class ce extends E {
    _parse(e) {
      const { ctx: t, status: s } = this._processInputParams(e), r = this._def;
      if (t.parsedType !== p.array) return h(t, {
        code: c.invalid_type,
        expected: p.array,
        received: t.parsedType
      }), k;
      if (r.exactLength !== null) {
        const i = t.data.length > r.exactLength.value, o = t.data.length < r.exactLength.value;
        (i || o) && (h(t, {
          code: i ? c.too_big : c.too_small,
          minimum: o ? r.exactLength.value : void 0,
          maximum: i ? r.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: r.exactLength.message
        }), s.dirty());
      }
      if (r.minLength !== null && t.data.length < r.minLength.value && (h(t, {
        code: c.too_small,
        minimum: r.minLength.value,
        type: "array",
        inclusive: true,
        exact: false,
        message: r.minLength.message
      }), s.dirty()), r.maxLength !== null && t.data.length > r.maxLength.value && (h(t, {
        code: c.too_big,
        maximum: r.maxLength.value,
        type: "array",
        inclusive: true,
        exact: false,
        message: r.maxLength.message
      }), s.dirty()), t.common.async) return Promise.all([
        ...t.data
      ].map((i, o) => r.type._parseAsync(new xe(t, i, t.path, o)))).then((i) => K.mergeArray(s, i));
      const n = [
        ...t.data
      ].map((i, o) => r.type._parseSync(new xe(t, i, t.path, o)));
      return K.mergeArray(s, n);
    }
    get element() {
      return this._def.type;
    }
    min(e, t) {
      return new ce({
        ...this._def,
        minLength: {
          value: e,
          message: m.toString(t)
        }
      });
    }
    max(e, t) {
      return new ce({
        ...this._def,
        maxLength: {
          value: e,
          message: m.toString(t)
        }
      });
    }
    length(e, t) {
      return new ce({
        ...this._def,
        exactLength: {
          value: e,
          message: m.toString(t)
        }
      });
    }
    nonempty(e) {
      return this.min(1, e);
    }
  }
  ce.create = (a, e) => new ce({
    type: a,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: b.ZodArray,
    ...T(e)
  });
  function Ze(a) {
    if (a instanceof H) {
      const e = {};
      for (const t in a.shape) {
        const s = a.shape[t];
        e[t] = ye.create(Ze(s));
      }
      return new H({
        ...a._def,
        shape: () => e
      });
    } else return a instanceof ce ? new ce({
      ...a._def,
      type: Ze(a.element)
    }) : a instanceof ye ? ye.create(Ze(a.unwrap())) : a instanceof je ? je.create(Ze(a.unwrap())) : a instanceof Oe ? Oe.create(a.items.map((e) => Ze(e))) : a;
  }
  class H extends E {
    constructor() {
      super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
    }
    _getCached() {
      if (this._cached !== null) return this._cached;
      const e = this._def.shape(), t = N.objectKeys(e);
      return this._cached = {
        shape: e,
        keys: t
      }, this._cached;
    }
    _parse(e) {
      if (this._getType(e) !== p.object) {
        const u = this._getOrReturnCtx(e);
        return h(u, {
          code: c.invalid_type,
          expected: p.object,
          received: u.parsedType
        }), k;
      }
      const { status: s, ctx: r } = this._processInputParams(e), { shape: n, keys: i } = this._getCached(), o = [];
      if (!(this._def.catchall instanceof ke && this._def.unknownKeys === "strip")) for (const u in r.data) i.includes(u) || o.push(u);
      const l = [];
      for (const u of i) {
        const f = n[u], w = r.data[u];
        l.push({
          key: {
            status: "valid",
            value: u
          },
          value: f._parse(new xe(r, w, r.path, u)),
          alwaysSet: u in r.data
        });
      }
      if (this._def.catchall instanceof ke) {
        const u = this._def.unknownKeys;
        if (u === "passthrough") for (const f of o) l.push({
          key: {
            status: "valid",
            value: f
          },
          value: {
            status: "valid",
            value: r.data[f]
          }
        });
        else if (u === "strict") o.length > 0 && (h(r, {
          code: c.unrecognized_keys,
          keys: o
        }), s.dirty());
        else if (u !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
      } else {
        const u = this._def.catchall;
        for (const f of o) {
          const w = r.data[f];
          l.push({
            key: {
              status: "valid",
              value: f
            },
            value: u._parse(new xe(r, w, r.path, f)),
            alwaysSet: f in r.data
          });
        }
      }
      return r.common.async ? Promise.resolve().then(async () => {
        const u = [];
        for (const f of l) {
          const w = await f.key, $ = await f.value;
          u.push({
            key: w,
            value: $,
            alwaysSet: f.alwaysSet
          });
        }
        return u;
      }).then((u) => K.mergeObjectSync(s, u)) : K.mergeObjectSync(s, l);
    }
    get shape() {
      return this._def.shape();
    }
    strict(e) {
      return m.errToObj, new H({
        ...this._def,
        unknownKeys: "strict",
        ...e !== void 0 ? {
          errorMap: (t, s) => {
            var _a2, _b;
            const r = ((_b = (_a2 = this._def).errorMap) == null ? void 0 : _b.call(_a2, t, s).message) ?? s.defaultError;
            return t.code === "unrecognized_keys" ? {
              message: m.errToObj(e).message ?? r
            } : {
              message: r
            };
          }
        } : {}
      });
    }
    strip() {
      return new H({
        ...this._def,
        unknownKeys: "strip"
      });
    }
    passthrough() {
      return new H({
        ...this._def,
        unknownKeys: "passthrough"
      });
    }
    extend(e) {
      return new H({
        ...this._def,
        shape: () => ({
          ...this._def.shape(),
          ...e
        })
      });
    }
    merge(e) {
      return new H({
        unknownKeys: e._def.unknownKeys,
        catchall: e._def.catchall,
        shape: () => ({
          ...this._def.shape(),
          ...e._def.shape()
        }),
        typeName: b.ZodObject
      });
    }
    setKey(e, t) {
      return this.augment({
        [e]: t
      });
    }
    catchall(e) {
      return new H({
        ...this._def,
        catchall: e
      });
    }
    pick(e) {
      const t = {};
      for (const s of N.objectKeys(e)) e[s] && this.shape[s] && (t[s] = this.shape[s]);
      return new H({
        ...this._def,
        shape: () => t
      });
    }
    omit(e) {
      const t = {};
      for (const s of N.objectKeys(this.shape)) e[s] || (t[s] = this.shape[s]);
      return new H({
        ...this._def,
        shape: () => t
      });
    }
    deepPartial() {
      return Ze(this);
    }
    partial(e) {
      const t = {};
      for (const s of N.objectKeys(this.shape)) {
        const r = this.shape[s];
        e && !e[s] ? t[s] = r : t[s] = r.optional();
      }
      return new H({
        ...this._def,
        shape: () => t
      });
    }
    required(e) {
      const t = {};
      for (const s of N.objectKeys(this.shape)) if (e && !e[s]) t[s] = this.shape[s];
      else {
        let n = this.shape[s];
        for (; n instanceof ye; ) n = n._def.innerType;
        t[s] = n;
      }
      return new H({
        ...this._def,
        shape: () => t
      });
    }
    keyof() {
      return ns(N.objectKeys(this.shape));
    }
  }
  H.create = (a, e) => new H({
    shape: () => a,
    unknownKeys: "strip",
    catchall: ke.create(),
    typeName: b.ZodObject,
    ...T(e)
  });
  H.strictCreate = (a, e) => new H({
    shape: () => a,
    unknownKeys: "strict",
    catchall: ke.create(),
    typeName: b.ZodObject,
    ...T(e)
  });
  H.lazycreate = (a, e) => new H({
    shape: a,
    unknownKeys: "strip",
    catchall: ke.create(),
    typeName: b.ZodObject,
    ...T(e)
  });
  class ut extends E {
    _parse(e) {
      const { ctx: t } = this._processInputParams(e), s = this._def.options;
      function r(n) {
        for (const o of n) if (o.result.status === "valid") return o.result;
        for (const o of n) if (o.result.status === "dirty") return t.common.issues.push(...o.ctx.common.issues), o.result;
        const i = n.map((o) => new de(o.ctx.common.issues));
        return h(t, {
          code: c.invalid_union,
          unionErrors: i
        }), k;
      }
      if (t.common.async) return Promise.all(s.map(async (n) => {
        const i = {
          ...t,
          common: {
            ...t.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await n._parseAsync({
            data: t.data,
            path: t.path,
            parent: i
          }),
          ctx: i
        };
      })).then(r);
      {
        let n;
        const i = [];
        for (const l of s) {
          const u = {
            ...t,
            common: {
              ...t.common,
              issues: []
            },
            parent: null
          }, f = l._parseSync({
            data: t.data,
            path: t.path,
            parent: u
          });
          if (f.status === "valid") return f;
          f.status === "dirty" && !n && (n = {
            result: f,
            ctx: u
          }), u.common.issues.length && i.push(u.common.issues);
        }
        if (n) return t.common.issues.push(...n.ctx.common.issues), n.result;
        const o = i.map((l) => new de(l));
        return h(t, {
          code: c.invalid_union,
          unionErrors: o
        }), k;
      }
    }
    get options() {
      return this._def.options;
    }
  }
  ut.create = (a, e) => new ut({
    options: a,
    typeName: b.ZodUnion,
    ...T(e)
  });
  function vt(a, e) {
    const t = _e(a), s = _e(e);
    if (a === e) return {
      valid: true,
      data: a
    };
    if (t === p.object && s === p.object) {
      const r = N.objectKeys(e), n = N.objectKeys(a).filter((o) => r.indexOf(o) !== -1), i = {
        ...a,
        ...e
      };
      for (const o of n) {
        const l = vt(a[o], e[o]);
        if (!l.valid) return {
          valid: false
        };
        i[o] = l.data;
      }
      return {
        valid: true,
        data: i
      };
    } else if (t === p.array && s === p.array) {
      if (a.length !== e.length) return {
        valid: false
      };
      const r = [];
      for (let n = 0; n < a.length; n++) {
        const i = a[n], o = e[n], l = vt(i, o);
        if (!l.valid) return {
          valid: false
        };
        r.push(l.data);
      }
      return {
        valid: true,
        data: r
      };
    } else return t === p.date && s === p.date && +a == +e ? {
      valid: true,
      data: a
    } : {
      valid: false
    };
  }
  class ct extends E {
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e), r = (n, i) => {
        if (Rt(n) || Rt(i)) return k;
        const o = vt(n.value, i.value);
        return o.valid ? ((Zt(n) || Zt(i)) && t.dirty(), {
          status: t.value,
          value: o.data
        }) : (h(s, {
          code: c.invalid_intersection_types
        }), k);
      };
      return s.common.async ? Promise.all([
        this._def.left._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        }),
        this._def.right._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        })
      ]).then(([n, i]) => r(n, i)) : r(this._def.left._parseSync({
        data: s.data,
        path: s.path,
        parent: s
      }), this._def.right._parseSync({
        data: s.data,
        path: s.path,
        parent: s
      }));
    }
  }
  ct.create = (a, e, t) => new ct({
    left: a,
    right: e,
    typeName: b.ZodIntersection,
    ...T(t)
  });
  class Oe extends E {
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e);
      if (s.parsedType !== p.array) return h(s, {
        code: c.invalid_type,
        expected: p.array,
        received: s.parsedType
      }), k;
      if (s.data.length < this._def.items.length) return h(s, {
        code: c.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      }), k;
      !this._def.rest && s.data.length > this._def.items.length && (h(s, {
        code: c.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      }), t.dirty());
      const n = [
        ...s.data
      ].map((i, o) => {
        const l = this._def.items[o] || this._def.rest;
        return l ? l._parse(new xe(s, i, s.path, o)) : null;
      }).filter((i) => !!i);
      return s.common.async ? Promise.all(n).then((i) => K.mergeArray(t, i)) : K.mergeArray(t, n);
    }
    get items() {
      return this._def.items;
    }
    rest(e) {
      return new Oe({
        ...this._def,
        rest: e
      });
    }
  }
  Oe.create = (a, e) => {
    if (!Array.isArray(a)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
    return new Oe({
      items: a,
      typeName: b.ZodTuple,
      rest: null,
      ...T(e)
    });
  };
  class Bt extends E {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e);
      if (s.parsedType !== p.map) return h(s, {
        code: c.invalid_type,
        expected: p.map,
        received: s.parsedType
      }), k;
      const r = this._def.keyType, n = this._def.valueType, i = [
        ...s.data.entries()
      ].map(([o, l], u) => ({
        key: r._parse(new xe(s, o, s.path, [
          u,
          "key"
        ])),
        value: n._parse(new xe(s, l, s.path, [
          u,
          "value"
        ]))
      }));
      if (s.common.async) {
        const o = /* @__PURE__ */ new Map();
        return Promise.resolve().then(async () => {
          for (const l of i) {
            const u = await l.key, f = await l.value;
            if (u.status === "aborted" || f.status === "aborted") return k;
            (u.status === "dirty" || f.status === "dirty") && t.dirty(), o.set(u.value, f.value);
          }
          return {
            status: t.value,
            value: o
          };
        });
      } else {
        const o = /* @__PURE__ */ new Map();
        for (const l of i) {
          const u = l.key, f = l.value;
          if (u.status === "aborted" || f.status === "aborted") return k;
          (u.status === "dirty" || f.status === "dirty") && t.dirty(), o.set(u.value, f.value);
        }
        return {
          status: t.value,
          value: o
        };
      }
    }
  }
  Bt.create = (a, e, t) => new Bt({
    valueType: e,
    keyType: a,
    typeName: b.ZodMap,
    ...T(t)
  });
  class Qe extends E {
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e);
      if (s.parsedType !== p.set) return h(s, {
        code: c.invalid_type,
        expected: p.set,
        received: s.parsedType
      }), k;
      const r = this._def;
      r.minSize !== null && s.data.size < r.minSize.value && (h(s, {
        code: c.too_small,
        minimum: r.minSize.value,
        type: "set",
        inclusive: true,
        exact: false,
        message: r.minSize.message
      }), t.dirty()), r.maxSize !== null && s.data.size > r.maxSize.value && (h(s, {
        code: c.too_big,
        maximum: r.maxSize.value,
        type: "set",
        inclusive: true,
        exact: false,
        message: r.maxSize.message
      }), t.dirty());
      const n = this._def.valueType;
      function i(l) {
        const u = /* @__PURE__ */ new Set();
        for (const f of l) {
          if (f.status === "aborted") return k;
          f.status === "dirty" && t.dirty(), u.add(f.value);
        }
        return {
          status: t.value,
          value: u
        };
      }
      const o = [
        ...s.data.values()
      ].map((l, u) => n._parse(new xe(s, l, s.path, u)));
      return s.common.async ? Promise.all(o).then((l) => i(l)) : i(o);
    }
    min(e, t) {
      return new Qe({
        ...this._def,
        minSize: {
          value: e,
          message: m.toString(t)
        }
      });
    }
    max(e, t) {
      return new Qe({
        ...this._def,
        maxSize: {
          value: e,
          message: m.toString(t)
        }
      });
    }
    size(e, t) {
      return this.min(e, t).max(e, t);
    }
    nonempty(e) {
      return this.min(1, e);
    }
  }
  Qe.create = (a, e) => new Qe({
    valueType: a,
    minSize: null,
    maxSize: null,
    typeName: b.ZodSet,
    ...T(e)
  });
  class Wt extends E {
    get schema() {
      return this._def.getter();
    }
    _parse(e) {
      const { ctx: t } = this._processInputParams(e);
      return this._def.getter()._parse({
        data: t.data,
        path: t.path,
        parent: t
      });
    }
  }
  Wt.create = (a, e) => new Wt({
    getter: a,
    typeName: b.ZodLazy,
    ...T(e)
  });
  class Ut extends E {
    _parse(e) {
      if (e.data !== this._def.value) {
        const t = this._getOrReturnCtx(e);
        return h(t, {
          received: t.data,
          code: c.invalid_literal,
          expected: this._def.value
        }), k;
      }
      return {
        status: "valid",
        value: e.data
      };
    }
    get value() {
      return this._def.value;
    }
  }
  Ut.create = (a, e) => new Ut({
    value: a,
    typeName: b.ZodLiteral,
    ...T(e)
  });
  function ns(a, e) {
    return new Ve({
      values: a,
      typeName: b.ZodEnum,
      ...T(e)
    });
  }
  class Ve extends E {
    _parse(e) {
      if (typeof e.data != "string") {
        const t = this._getOrReturnCtx(e), s = this._def.values;
        return h(t, {
          expected: N.joinValues(s),
          received: t.parsedType,
          code: c.invalid_type
        }), k;
      }
      if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
        const t = this._getOrReturnCtx(e), s = this._def.values;
        return h(t, {
          received: t.data,
          code: c.invalid_enum_value,
          options: s
        }), k;
      }
      return se(e.data);
    }
    get options() {
      return this._def.values;
    }
    get enum() {
      const e = {};
      for (const t of this._def.values) e[t] = t;
      return e;
    }
    get Values() {
      const e = {};
      for (const t of this._def.values) e[t] = t;
      return e;
    }
    get Enum() {
      const e = {};
      for (const t of this._def.values) e[t] = t;
      return e;
    }
    extract(e, t = this._def) {
      return Ve.create(e, {
        ...this._def,
        ...t
      });
    }
    exclude(e, t = this._def) {
      return Ve.create(this.options.filter((s) => !e.includes(s)), {
        ...this._def,
        ...t
      });
    }
  }
  Ve.create = ns;
  class Ht extends E {
    _parse(e) {
      const t = N.getValidEnumValues(this._def.values), s = this._getOrReturnCtx(e);
      if (s.parsedType !== p.string && s.parsedType !== p.number) {
        const r = N.objectValues(t);
        return h(s, {
          expected: N.joinValues(r),
          received: s.parsedType,
          code: c.invalid_type
        }), k;
      }
      if (this._cache || (this._cache = new Set(N.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
        const r = N.objectValues(t);
        return h(s, {
          received: s.data,
          code: c.invalid_enum_value,
          options: r
        }), k;
      }
      return se(e.data);
    }
    get enum() {
      return this._def.values;
    }
  }
  Ht.create = (a, e) => new Ht({
    values: a,
    typeName: b.ZodNativeEnum,
    ...T(e)
  });
  class dt extends E {
    unwrap() {
      return this._def.type;
    }
    _parse(e) {
      const { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== p.promise && t.common.async === false) return h(t, {
        code: c.invalid_type,
        expected: p.promise,
        received: t.parsedType
      }), k;
      const s = t.parsedType === p.promise ? t.data : Promise.resolve(t.data);
      return se(s.then((r) => this._def.type.parseAsync(r, {
        path: t.path,
        errorMap: t.common.contextualErrorMap
      })));
    }
  }
  dt.create = (a, e) => new dt({
    type: a,
    typeName: b.ZodPromise,
    ...T(e)
  });
  class Le extends E {
    innerType() {
      return this._def.schema;
    }
    sourceType() {
      return this._def.schema._def.typeName === b.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
    }
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e), r = this._def.effect || null, n = {
        addIssue: (i) => {
          h(s, i), i.fatal ? t.abort() : t.dirty();
        },
        get path() {
          return s.path;
        }
      };
      if (n.addIssue = n.addIssue.bind(n), r.type === "preprocess") {
        const i = r.transform(s.data, n);
        if (s.common.async) return Promise.resolve(i).then(async (o) => {
          if (t.value === "aborted") return k;
          const l = await this._def.schema._parseAsync({
            data: o,
            path: s.path,
            parent: s
          });
          return l.status === "aborted" ? k : l.status === "dirty" || t.value === "dirty" ? qe(l.value) : l;
        });
        {
          if (t.value === "aborted") return k;
          const o = this._def.schema._parseSync({
            data: i,
            path: s.path,
            parent: s
          });
          return o.status === "aborted" ? k : o.status === "dirty" || t.value === "dirty" ? qe(o.value) : o;
        }
      }
      if (r.type === "refinement") {
        const i = (o) => {
          const l = r.refinement(o, n);
          if (s.common.async) return Promise.resolve(l);
          if (l instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
          return o;
        };
        if (s.common.async === false) {
          const o = this._def.schema._parseSync({
            data: s.data,
            path: s.path,
            parent: s
          });
          return o.status === "aborted" ? k : (o.status === "dirty" && t.dirty(), i(o.value), {
            status: t.value,
            value: o.value
          });
        } else return this._def.schema._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        }).then((o) => o.status === "aborted" ? k : (o.status === "dirty" && t.dirty(), i(o.value).then(() => ({
          status: t.value,
          value: o.value
        }))));
      }
      if (r.type === "transform") if (s.common.async === false) {
        const i = this._def.schema._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        });
        if (!Me(i)) return k;
        const o = r.transform(i.value, n);
        if (o instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return {
          status: t.value,
          value: o
        };
      } else return this._def.schema._parseAsync({
        data: s.data,
        path: s.path,
        parent: s
      }).then((i) => Me(i) ? Promise.resolve(r.transform(i.value, n)).then((o) => ({
        status: t.value,
        value: o
      })) : k);
      N.assertNever(r);
    }
  }
  Le.create = (a, e, t) => new Le({
    schema: a,
    typeName: b.ZodEffects,
    effect: e,
    ...T(t)
  });
  Le.createWithPreprocess = (a, e, t) => new Le({
    schema: e,
    effect: {
      type: "preprocess",
      transform: a
    },
    typeName: b.ZodEffects,
    ...T(t)
  });
  class ye extends E {
    _parse(e) {
      return this._getType(e) === p.undefined ? se(void 0) : this._def.innerType._parse(e);
    }
    unwrap() {
      return this._def.innerType;
    }
  }
  ye.create = (a, e) => new ye({
    innerType: a,
    typeName: b.ZodOptional,
    ...T(e)
  });
  class je extends E {
    _parse(e) {
      return this._getType(e) === p.null ? se(null) : this._def.innerType._parse(e);
    }
    unwrap() {
      return this._def.innerType;
    }
  }
  je.create = (a, e) => new je({
    innerType: a,
    typeName: b.ZodNullable,
    ...T(e)
  });
  class _t extends E {
    _parse(e) {
      const { ctx: t } = this._processInputParams(e);
      let s = t.data;
      return t.parsedType === p.undefined && (s = this._def.defaultValue()), this._def.innerType._parse({
        data: s,
        path: t.path,
        parent: t
      });
    }
    removeDefault() {
      return this._def.innerType;
    }
  }
  _t.create = (a, e) => new _t({
    innerType: a,
    typeName: b.ZodDefault,
    defaultValue: typeof e.default == "function" ? e.default : () => e.default,
    ...T(e)
  });
  class gt extends E {
    _parse(e) {
      const { ctx: t } = this._processInputParams(e), s = {
        ...t,
        common: {
          ...t.common,
          issues: []
        }
      }, r = this._def.innerType._parse({
        data: s.data,
        path: s.path,
        parent: {
          ...s
        }
      });
      return ot(r) ? r.then((n) => ({
        status: "valid",
        value: n.status === "valid" ? n.value : this._def.catchValue({
          get error() {
            return new de(s.common.issues);
          },
          input: s.data
        })
      })) : {
        status: "valid",
        value: r.status === "valid" ? r.value : this._def.catchValue({
          get error() {
            return new de(s.common.issues);
          },
          input: s.data
        })
      };
    }
    removeCatch() {
      return this._def.innerType;
    }
  }
  gt.create = (a, e) => new gt({
    innerType: a,
    typeName: b.ZodCatch,
    catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
    ...T(e)
  });
  class qt extends E {
    _parse(e) {
      if (this._getType(e) !== p.nan) {
        const s = this._getOrReturnCtx(e);
        return h(s, {
          code: c.invalid_type,
          expected: p.nan,
          received: s.parsedType
        }), k;
      }
      return {
        status: "valid",
        value: e.data
      };
    }
  }
  qt.create = (a) => new qt({
    typeName: b.ZodNaN,
    ...T(a)
  });
  class Va extends E {
    _parse(e) {
      const { ctx: t } = this._processInputParams(e), s = t.data;
      return this._def.type._parse({
        data: s,
        path: t.path,
        parent: t
      });
    }
    unwrap() {
      return this._def.type;
    }
  }
  class wt extends E {
    _parse(e) {
      const { status: t, ctx: s } = this._processInputParams(e);
      if (s.common.async) return (async () => {
        const n = await this._def.in._parseAsync({
          data: s.data,
          path: s.path,
          parent: s
        });
        return n.status === "aborted" ? k : n.status === "dirty" ? (t.dirty(), qe(n.value)) : this._def.out._parseAsync({
          data: n.value,
          path: s.path,
          parent: s
        });
      })();
      {
        const r = this._def.in._parseSync({
          data: s.data,
          path: s.path,
          parent: s
        });
        return r.status === "aborted" ? k : r.status === "dirty" ? (t.dirty(), {
          status: "dirty",
          value: r.value
        }) : this._def.out._parseSync({
          data: r.value,
          path: s.path,
          parent: s
        });
      }
    }
    static create(e, t) {
      return new wt({
        in: e,
        out: t,
        typeName: b.ZodPipeline
      });
    }
  }
  class yt extends E {
    _parse(e) {
      const t = this._def.innerType._parse(e), s = (r) => (Me(r) && (r.value = Object.freeze(r.value)), r);
      return ot(t) ? t.then((r) => s(r)) : s(t);
    }
    unwrap() {
      return this._def.innerType;
    }
  }
  yt.create = (a, e) => new yt({
    innerType: a,
    typeName: b.ZodReadonly,
    ...T(e)
  });
  var b;
  (function(a) {
    a.ZodString = "ZodString", a.ZodNumber = "ZodNumber", a.ZodNaN = "ZodNaN", a.ZodBigInt = "ZodBigInt", a.ZodBoolean = "ZodBoolean", a.ZodDate = "ZodDate", a.ZodSymbol = "ZodSymbol", a.ZodUndefined = "ZodUndefined", a.ZodNull = "ZodNull", a.ZodAny = "ZodAny", a.ZodUnknown = "ZodUnknown", a.ZodNever = "ZodNever", a.ZodVoid = "ZodVoid", a.ZodArray = "ZodArray", a.ZodObject = "ZodObject", a.ZodUnion = "ZodUnion", a.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", a.ZodIntersection = "ZodIntersection", a.ZodTuple = "ZodTuple", a.ZodRecord = "ZodRecord", a.ZodMap = "ZodMap", a.ZodSet = "ZodSet", a.ZodFunction = "ZodFunction", a.ZodLazy = "ZodLazy", a.ZodLiteral = "ZodLiteral", a.ZodEnum = "ZodEnum", a.ZodEffects = "ZodEffects", a.ZodNativeEnum = "ZodNativeEnum", a.ZodOptional = "ZodOptional", a.ZodNullable = "ZodNullable", a.ZodDefault = "ZodDefault", a.ZodCatch = "ZodCatch", a.ZodPromise = "ZodPromise", a.ZodBranded = "ZodBranded", a.ZodPipeline = "ZodPipeline", a.ZodReadonly = "ZodReadonly";
  })(b || (b = {}));
  const ht = ge.create;
  ke.create;
  ce.create;
  ut.create;
  ct.create;
  Oe.create;
  Ve.create;
  dt.create;
  ye.create;
  je.create;
  let La, ja, Da, za, Fa, Ba, Wa, Ua, Ha, qa, Ga, Ya, Ja, Qa, Xa, Ka, er, tr, sr, ar, rr, nr;
  La = {
    class: "top"
  };
  ja = {
    class: "form-title"
  };
  Da = {
    class: "form-step"
  };
  za = {
    class: "content"
  };
  Fa = {
    key: 0
  };
  Ba = {
    key: 1
  };
  Wa = {
    class: "line"
  };
  Ua = {
    key: 0,
    class: "name"
  };
  Ha = {
    class: "line"
  };
  qa = {
    key: 0,
    class: "company"
  };
  Ga = {
    key: 0
  };
  Ya = {
    class: "line"
  };
  Ja = {
    class: "mail"
  };
  Qa = {
    class: "bottom"
  };
  Xa = {
    class: "easter-wrapper"
  };
  Ka = {
    key: 0,
    class: "easter"
  };
  er = {
    class: "logo"
  };
  tr = {
    class: "submit-wrapper"
  };
  sr = {
    class: "form-step"
  };
  ar = {
    key: 0,
    class: "form-step"
  };
  rr = {
    class: "legal-links"
  };
  nr = Ee({
    __name: "Contact",
    setup(a) {
      const { pane: e } = Os(), t = F("el"), s = F("contactFormEl"), r = F("innerEl"), n = F("formWrapperEl"), i = F("storyEl"), o = F("formEl"), l = F("currentFieldComponent"), u = S(0), f = S(false), w = S(false), $ = S(false);
      S(false);
      const A = S(false), B = S(""), L = S(""), G = S(""), fe = ss(), C = [
        {
          model: B,
          name: "name",
          placeholder: "Your full name is preferred",
          label: "What\u2019s your name?",
          type: "text",
          errors: S([]),
          schema: ht().nonempty("Name is required")
        },
        {
          model: L,
          name: "company",
          placeholder: "Your company",
          label: "What\u2019s the name of your organisation?",
          type: "text",
          errors: S([]),
          schema: ht().nonempty("Organization is required")
        },
        {
          model: G,
          name: "email",
          errors: S([]),
          placeholder: "It has to have an @",
          label: "What\u2019s your email?",
          type: "email",
          schema: ht().email("Email format invalid").nonempty("Email is required")
        }
      ], _ = P(() => C[u.value] ?? null), W = P(() => B.value && L.value && G.value), R = kt(), ae = S(false), ze = Kt(), Ie = (j = false) => {
        u.value = 0, $.value = false, w.value = false, f.value = false, j && (B.value = "", L.value = "", G.value = "");
      };
      let pe = null, be = null;
      const we = P(() => u.value >= 3 ? $.value ? "Play again" : f.value ? "Sending..." : "Send request" : "Next step"), Fe = P(() => $.value ? "default" : "text");
      Ge({
        el: t,
        text: we,
        theme: "dark",
        id: "contact-el"
      }), Ge({
        el: i,
        mode: Fe,
        text: "Edit informations",
        theme: "dark",
        id: "story-el"
      }), ie(_, () => {
        Ce(true);
      });
      const U = () => {
        pe = Re.getState(i.value, {
          props: "height",
          simple: true
        });
      }, oe = () => {
        Re.killFlipsOf(i.value), pe && Re.from(pe, {
          duration: 0.6,
          ease: "power4.out",
          overwrite: "auto"
        });
      }, ee = () => {
        be = Re.getState(n.value, {
          props: "height",
          simple: true
        });
      }, Xe = () => {
        Re.killFlipsOf(i.value), be && Re.from(be, {
          duration: 0.6,
          ease: "power4.out",
          overwrite: "auto"
        });
      }, Ke = () => {
        const j = u.value + 1;
        u.value = Math.min(3, j), j > 3 && W.value && Be();
      }, Ce = (j = false) => {
        var _a2;
        const g = ((_a2 = o.value) == null ? void 0 : _a2.checkValidity()) ?? false;
        if (!j) {
          if (_.value) {
            try {
              _.value.schema.parse(_.value.model.value);
            } catch (D) {
              return D instanceof de && (_.value.errors.value = D.issues.map((Ue) => Ue.message)), ae.value = false, false;
            }
            _.value.errors.value = [];
          }
          return ae.value = g, g;
        }
      }, me = () => {
        var _a2;
        $.value ? Is({
          force: true
        }) : Ce() && ((_a2 = o.value) == null ? void 0 : _a2.requestSubmit());
      }, Be = async () => {
        if (!f.value) {
          f.value = true;
          try {
            await $fetch("/api/contact", {
              method: "POST",
              body: {
                name: B.value,
                email: G.value,
                organisation: L.value
              }
            }), w.value = true;
          } catch (j) {
            if (j instanceof Ns && j.statusCode === 400) {
              A.value = j.data.data.issues.map((g) => g.message);
              return;
            }
            A.value = [
              "an error occured"
            ];
          } finally {
            f.value = false;
          }
          $.value = true;
        }
      }, Ne = () => {
        Ie($.value);
      }, We = (j, g) => {
        const D = O.timeline();
        ee(), D.fromTo(j, {
          yPercent: 100
        }, {
          yPercent: 0
        }), D.call(() => {
          var _a2;
          (_a2 = l.value) == null ? void 0 : _a2.focus();
        }), D.call(g);
      }, et = (j, g) => {
        const D = O.timeline();
        D.to(j, {
          yPercent: -100
        }), D.call(() => {
          g(), Xe();
        });
      }, $e = (j, g) => {
        const D = O.timeline();
        D.to([
          s.value,
          r.value
        ], {
          xPercent: 0,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), D.to(R, {
          formProgress: 1,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), D.call(g), R.isToggleable || pt(() => {
          D.progress(1);
        });
      }, re = (j, g) => {
        const D = O.timeline();
        D.to(s.value, {
          xPercent: 100,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), D.to(r.value, {
          xPercent: -50,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), D.to(R, {
          formProgress: 0,
          ease: "custom.fastInOut",
          duration: 1
        }, 0), D.call(g), R.isToggleable || pt(() => {
          D.progress(1);
        });
      };
      return De(() => {
        var _a2, _b;
        const j = (_a2 = e.value) == null ? void 0 : _a2.addBinding(R, "visible"), g = (_b = e.value) == null ? void 0 : _b.addBinding($, "value");
        O.set(s.value, {
          xPercent: 100
        }), O.set(r.value, {
          xPercent: -50
        }), Es(() => {
          var _a3, _b2;
          j && ((_a3 = e.value) == null ? void 0 : _a3.remove(j)), g && ((_b2 = e.value) == null ? void 0 : _b2.remove(g));
        }), bt(() => {
          var _a3;
          R.formWidth = ((_a3 = t.value) == null ? void 0 : _a3.offsetWidth) || 0;
        });
      }), (j, g) => {
        const D = ts;
        return M(), V("div", {
          ref_key: "el",
          ref: t,
          class: te([
            "contact-form-wrapper",
            {
              visible: d(R).visible
            }
          ])
        }, [
          q(ne, {
            appear: "",
            onEnter: $e,
            onLeave: re
          }, {
            default: J(() => [
              He(v("div", {
                ref_key: "contactFormEl",
                ref: s,
                class: te([
                  "contact-form",
                  {
                    sending: d(f),
                    submited: d($)
                  }
                ]),
                onClick: g[3] || (g[3] = X(() => d(ze) ? me() : void 0, [
                  "prevent",
                  "stop"
                ]))
              }, [
                v("div", {
                  ref_key: "innerEl",
                  ref: r,
                  class: "inner"
                }, [
                  v("div", La, [
                    He(v("div", ja, [
                      q(ne, {
                        name: "reveal-y"
                      }, {
                        default: J(() => [
                          He(v("div", null, "REQUEST AN INTRODUCTION", 512), [
                            [
                              at,
                              !d($)
                            ]
                          ])
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [
                        at,
                        !d($)
                      ]
                    ]),
                    v("div", Da, [
                      q(ne, {
                        name: "reveal-y"
                      }, {
                        default: J(() => [
                          He(v("div", null, he(`${Math.min(d(u) + 1, 3)}`.padStart(2, "0")) + " / 03", 513), [
                            [
                              at,
                              !d($)
                            ]
                          ])
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  v("div", za, [
                    v("div", {
                      ref_key: "storyEl",
                      ref: i,
                      class: "story",
                      onClick: X(Ne, [
                        "prevent",
                        "stop"
                      ])
                    }, [
                      q(ne, {
                        name: "reveal-y",
                        mode: "out-in",
                        onBeforeEnter: U,
                        onEnter: oe,
                        onBeforeLeave: U,
                        onAfterLeave: oe
                      }, {
                        default: J(() => [
                          d($) ? (M(), V("div", Fa, [
                            ...g[6] || (g[6] = [
                              v("div", {
                                class: "line center small"
                              }, [
                                v("div", {
                                  class: "thanks"
                                }, "Thanks for your request!")
                              ], -1),
                              v("div", {
                                class: "line center small"
                              }, [
                                v("div", {
                                  class: "back"
                                }, "You can expect a reply from us within 48hrs.")
                              ], -1)
                            ])
                          ])) : (M(), V("div", Ba, [
                            v("div", Wa, [
                              q(ne, {
                                name: "reveal-y",
                                onBeforeEnter: U,
                                onEnter: oe,
                                onBeforeLeave: U,
                                onAfterLeave: oe
                              }, {
                                default: J(() => [
                                  d(B) && d(u) > 0 ? (M(), V("div", Ua, "Hi " + he(d(B)) + ",", 1)) : Se("", true)
                                ]),
                                _: 1
                              })
                            ]),
                            v("div", Ha, [
                              q(ne, {
                                name: "reveal-y",
                                onBeforeEnter: U,
                                onEnter: oe,
                                onBeforeLeave: U,
                                onAfterLeave: oe
                              }, {
                                default: J(() => [
                                  d(L) && d(u) > 1 ? (M(), V("div", qa, "We love " + he(d(L)) + ".", 1)) : Se("", true)
                                ]),
                                _: 1
                              })
                            ]),
                            q(ne, {
                              name: "reveal-y",
                              onBeforeEnter: U,
                              onEnter: oe,
                              onBeforeLeave: U,
                              onAfterLeave: oe
                            }, {
                              default: J(() => [
                                d(G) && d(W) && d(u) > 2 ? (M(), V("div", Ga, [
                                  v("div", Ya, [
                                    v("div", Ja, "And we can contact you at " + he(d(G)), 1)
                                  ]),
                                  g[7] || (g[7] = v("div", {
                                    class: "line"
                                  }, [
                                    v("div", {
                                      class: "confirm"
                                    }, "Everything looks correct?")
                                  ], -1))
                                ])) : Se("", true)
                              ]),
                              _: 1
                            })
                          ]))
                        ]),
                        _: 1
                      })
                    ], 512),
                    v("div", {
                      ref_key: "formWrapperEl",
                      ref: n,
                      class: "form-wrapper"
                    }, [
                      v("form", {
                        ref_key: "formEl",
                        ref: o,
                        class: "form",
                        onSubmit: X(Ke, [
                          "prevent"
                        ]),
                        onInput: g[2] || (g[2] = () => Ce())
                      }, [
                        q(ne, {
                          onEnter: We,
                          onLeave: et
                        }, {
                          default: J(() => [
                            d(_) ? (M(), As(da, {
                              ref_key: "currentFieldComponent",
                              ref: l,
                              key: d(_).name,
                              modelValue: d(_).model.value,
                              "onUpdate:modelValue": g[0] || (g[0] = (Ue) => d(_).model.value = Ue),
                              name: d(_).name,
                              placeholder: d(_).placeholder,
                              label: d(_).label,
                              type: d(_).type,
                              errors: d(_).errors.value,
                              onClick: g[1] || (g[1] = X(() => {
                              }, [
                                "stop"
                              ]))
                            }, null, 8, [
                              "modelValue",
                              "name",
                              "placeholder",
                              "label",
                              "type",
                              "errors"
                            ])) : Se("", true)
                          ]),
                          _: 1
                        })
                      ], 544)
                    ], 512)
                  ]),
                  v("div", Qa, [
                    v("div", Xa, [
                      q(ne, {
                        name: "reveal-y",
                        mode: "out-in"
                      }, {
                        default: J(() => [
                          d($) ? (M(), V("div", Ka, [
                            v("div", er, [
                              q(d(ea))
                            ]),
                            g[8] || (g[8] = v("p", null, [
                              Pe(" Designed in Silverlake."),
                              v("br"),
                              Pe(" Built by the world. ")
                            ], -1))
                          ])) : Se("", true)
                        ]),
                        _: 1
                      })
                    ]),
                    v("div", tr, [
                      q(D, {
                        tag: "button",
                        theme: "dark",
                        disabled: !d(ae),
                        onClick: X(me, [
                          "stop"
                        ])
                      }, {
                        default: J(() => [
                          Pe(he(d(we)), 1)
                        ]),
                        _: 1
                      }, 8, [
                        "disabled"
                      ])
                    ]),
                    v("div", sr, [
                      q(ne, {
                        name: "reveal-y"
                      }, {
                        default: J(() => [
                          d(u) < 3 ? (M(), V("div", ar, he(`${Math.min(d(u) + 1, 3)}`.padStart(2, "0")) + " / 03", 1)) : Se("", true)
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ], 512)
              ], 2), [
                [
                  at,
                  d(R).visible || !d(R).isToggleable
                ]
              ])
            ]),
            _: 1
          }),
          v("div", rr, [
            v("button", {
              onClick: g[4] || (g[4] = X(() => d(fe).setTermsVisible(true), [
                "prevent",
                "stop"
              ]))
            }, "Terms of services"),
            v("button", {
              onClick: g[5] || (g[5] = X(() => d(fe).setPrivacyVisible(true), [
                "prevent",
                "stop"
              ]))
            }, "Privacy policy")
          ])
        ], 2);
      };
    }
  });
  vr = Ae(nr, [
    [
      "__scopeId",
      "data-v-7ea920be"
    ]
  ]);
});
export {
  hr as _,
  __tla,
  pr as a,
  mr as b,
  vr as c
};
