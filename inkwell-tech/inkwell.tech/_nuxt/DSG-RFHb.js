import { _ as Se, a as Ce, b as Ie, c as Te, __tla as __tla_0 } from "./DTyB2DZM.js";
import { aN as F, b6 as oe, aV as t, aY as i, aW as Le, aZ as D, aS as ne, b7 as re, aG as I, aH as g, a_ as N, b5 as $, aE as H, aX as G, aO as x, aT as z, b8 as se, b9 as y, b1 as R, aI as r, aU as _, aJ as O, ba as q, bb as Be, bc as J, b3 as ae, b4 as ie, bd as De, aQ as Ae, be as Ne, aR as $e, bf as Fe, bg as He, bh as V, bi as Ee, aK as m, bj as Q, bk as X, bl as Oe, bm as Ue } from "#entry";
import { u as le } from "./DqdlmFtj.js";
import Ve, { __tla as __tla_1 } from "./BIoETcdA.js";
import Ge, { __tla as __tla_2 } from "./DC3pGSay.js";
import { _ as Re, __tla as __tla_3 } from "./CUiqVVh9.js";
import ze, { __tla as __tla_4 } from "./CvntW6W_.js";
import { u as ee } from "./BfSOxmwJ.js";
import { __tla as __tla_5 } from "./1CHczkMm.js";
import "./Al4IvajU.js";
import "./D7ZBuJJ3.js";
import { __tla as __tla_6 } from "./sYxBKqAa.js";
import "./Hyx5eAGr.js";
import "./Cg9jcglE.js";
let ht;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_2;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_3;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_4;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_5;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_6;
    } catch {
    }
  })()
]).then(async () => {
  try {
    (function() {
      var p = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new p.Error().stack;
      o && (p._sentryDebugIds = p._sentryDebugIds || {}, p._sentryDebugIds[o] = "1c328803-7e79-4a82-917e-58beb43b98ff", p._sentryDebugIdIdentifier = "sentry-dbid-1c328803-7e79-4a82-917e-58beb43b98ff");
    })();
  } catch {
  }
  let We, Ye, Me, Ze, Ke, je, qe, Je, Qe, Xe, et, te, tt, ot, nt, rt, st;
  We = F({
    __name: "LogoBuble",
    setup(p) {
      oe((w) => ({
        v41e26b4e: t(C),
        v6b60f51a: t(h),
        v0854fa30: t(u),
        v52dcedea: t(d)
      }));
      const { growProgress: o, growScaleTo: s, scale: n, domScale: f, logoPosition: P, mousePosition: l, mouseActivate: v } = Le(), { blobProgress: b } = D(), c = ne(), e = re(), u = i(() => e.footerProgress), d = i(() => e.footerHeight), C = i(() => c.formProgress), h = i(() => c.formWidth);
      return (w, L) => (g(), I("div", {
        class: "section__wrapper",
        style: N({
          opacity: ("N" in w ? w.N : t($)).Clamp(("N" in w ? w.N : t($)).iLerp(t(b).enter * t(o), 0, 0.2), 0, 1)
        })
      }, null, 4));
    }
  });
  Ye = H(We, [
    [
      "__scopeId",
      "data-v-e8b0bf5b"
    ]
  ]);
  Me = {
    class: "blob-ui-content"
  };
  Ze = F({
    __name: "UIContent",
    setup(p, { expose: o }) {
      const s = re(), n = i(() => s.footerProgress), { blobProgress: f } = D(), { canDrag: P } = G(), l = x("blobTitle"), v = x("mobileDrag"), b = x("mobileIndications");
      let c = null, e = null, u = null;
      z(() => {
        c = le(l.value, true), se(() => {
          _.set(l.value, {
            rotateY: -50,
            rotateZ: 10,
            y: window.innerHeight
          }), u = _.timeline({
            paused: true
          }), u.to(c.lines.value, {
            opacity: 0,
            filter: "blur(3px)",
            stagger: 0.05,
            overwrite: "auto"
          }, 0), u.to(l.value, {
            scale: 0.95,
            overwrite: "auto"
          }, 0);
        }), y(() => f.textUiLeaveScrub, (a) => {
          u == null ? void 0 : u.progress(a);
        }), y(() => P.value, (a) => {
          a === true && U(0.3);
        }), y(() => n.value, (a) => {
          a > 0 ? w() : h();
        });
      });
      let d = null;
      const C = R(false), h = () => {
        C.value = false, d == null ? void 0 : d.kill(), d = _.timeline({
          defaults: {
            overwrite: "auto"
          }
        }), d.to(b.value, {
          opacity: 1,
          duration: 0.4,
          ease: "power3.inOut"
        }, 0);
      }, w = () => {
        C.value || (C.value = true, d == null ? void 0 : d.kill(), d = _.timeline({
          defaults: {
            overwrite: "auto"
          }
        }), d.to(b.value, {
          opacity: 0,
          duration: 0.1,
          ease: "power3.inOut"
        }, 0));
      };
      let L = null;
      const U = (a = 0) => {
        L == null ? void 0 : L.kill(), L = _.timeline({
          defaults: {
            delay: a,
            ease: "power3.inOut",
            duration: 0.3
          }
        }), L.to(v.value, {
          opacity: 1
        });
      };
      return o({
        enter: (a = 0) => (e == null ? void 0 : e.kill(), e = _.timeline(), e.to(l.value, {
          rotateY: 0,
          rotateZ: 0,
          y: 0,
          opacity: 1,
          duration: 2.2,
          ease: "power3.inOut",
          overwrite: "auto",
          delay: a
        }, 0), c == null ? void 0 : c.lines.value.forEach((T, B) => {
          e.fromTo(T, {
            yPercent: 1e3 * (B * 0.4)
          }, {
            yPercent: 0,
            duration: 2.2,
            ease: "power3.inOut"
          }, a);
        }), e),
        leave: (a = 0) => (e == null ? void 0 : e.kill(), e = _.timeline(), e.to(l.value, {
          rotateY: -25,
          rotateZ: -10,
          y: window.innerHeight,
          opacity: 0,
          duration: 2.2,
          ease: "power3.inOut",
          overwrite: "auto",
          delay: a
        }), c == null ? void 0 : c.lines.value.forEach((T, B) => {
          e.fromTo(T, {
            yPercent: 0
          }, {
            yPercent: 1e3 * (B * 0.2),
            duration: 2.2,
            ease: "power3.inOut"
          }, a);
        }), e)
      }), (a, T) => (g(), I("div", {
        style: N({
          opacity: t(f).enter
        })
      }, [
        r("div", Me, [
          r("div", {
            ref_key: "blobTitle",
            ref: l,
            class: "blob-title"
          }, [
            ...T[0] || (T[0] = [
              r("h2", null, "Bespoke AI and human ingenuity come together to radically transform your business", -1)
            ])
          ], 512)
        ]),
        r("div", {
          ref_key: "mobileIndications",
          ref: b,
          class: "mobile-indications"
        }, [
          r("p", {
            ref_key: "mobileDrag",
            ref: v
          }, "Keep Scrolling", 512)
        ], 512)
      ], 4));
    }
  });
  Ke = H(Ze, [
    [
      "__scopeId",
      "data-v-9d35c07d"
    ]
  ]);
  je = {
    class: "role"
  };
  qe = F({
    __name: "NameRole",
    props: {
      name: {},
      role: {},
      active: {
        type: Boolean
      }
    },
    setup(p) {
      const o = x("el");
      let s = null, n = null;
      const f = p;
      z(() => {
        n = le(o.value, true), y(() => f.active, (v) => {
          v === true ? P() : l();
        });
      });
      const P = () => {
        var _a, _b;
        s == null ? void 0 : s.kill(), s = _.timeline(), s.set(o.value, {
          autoAlpha: 1
        }), s.set(((_a = n == null ? void 0 : n.split) == null ? void 0 : _a.chars) || [], {
          autoAlpha: 0
        }), s.to(((_b = n == null ? void 0 : n.split) == null ? void 0 : _b.chars) || [], {
          autoAlpha: 1,
          stagger: 0.01,
          duration: 0.6,
          ease: "expo.out"
        });
      }, l = () => {
        var _a;
        s == null ? void 0 : s.kill(), s = _.timeline(), s.to(((_a = n == null ? void 0 : n.split) == null ? void 0 : _a.chars) || [], {
          autoAlpha: 0,
          stagger: 0.01,
          duration: 0.3,
          ease: "expo.out"
        });
      };
      return (v, b) => (g(), I("div", {
        ref_key: "el",
        ref: o,
        class: "name-role-container"
      }, [
        r("p", null, O(f.name), 1),
        r("p", je, O(f.role), 1)
      ], 512));
    }
  });
  Je = H(qe, [
    [
      "__scopeId",
      "data-v-30089178"
    ]
  ]);
  Qe = {
    class: "credit__wrapper"
  };
  Xe = {
    class: "title"
  };
  et = {
    class: "content"
  };
  te = 19;
  tt = F({
    __name: "Credit",
    setup(p) {
      const o = x("wrapper"), s = x("items"), n = x("separators"), { lenisVelocityDamp: f } = q();
      y(f, (e) => {
        n.value && (e = $.Clamp(e, -te, te), _.set(n.value, {
          scaleY: -(e > 0 ? 1 : -1) - e
        }));
      });
      const { creditDomSize: P, creditActive: l, blobProgress: v } = D(), b = i(() => v.logoGrow === 1);
      y(b, (e) => {
        se(() => {
          _.to(o.value, {
            opacity: e ? 1 : 0,
            duration: 1.2,
            delay: e ? 0.2 : 0,
            ease: "expo.out"
          }), _.to(s.value, {
            y: e ? 0 : "30vh",
            duration: 1.2,
            delay: e ? 0.2 : 0,
            ease: "expo.out",
            stagger: e ? 0.2 : 0
          });
        });
      }), Be(() => {
        var _a;
        P.value = (((_a = o.value) == null ? void 0 : _a.offsetHeight) ?? 0) + 80;
      });
      const { vh: c } = q();
      return y([
        () => v.credit,
        P
      ], ([e, u]) => {
        if (!o.value) return false;
        $.T(o.value, 0, -u * e, "px");
      }), (e, u) => (g(), I("div", Qe, [
        r("div", {
          ref_key: "wrapper",
          ref: o,
          class: J([
            "credit-list__wrapper",
            {
              show: t(v).credit > 0
            }
          ])
        }, [
          (g(true), I(ae, null, ie(t(De), ({ title: d, content: C }, h) => (g(), I("div", {
            ref_for: true,
            ref_key: "items",
            ref: s,
            key: h,
            class: J([
              "credit-list-item__wrapper",
              {
                active: t(l) - 1 === h
              }
            ])
          }, [
            r("div", Xe, O(d), 1),
            r("div", et, O(C), 1),
            r("div", {
              ref_for: true,
              ref_key: "separators",
              ref: n,
              class: "separator"
            }, null, 512)
          ], 2))), 128))
        ], 2)
      ]));
    }
  });
  ot = H(tt, [
    [
      "__scopeId",
      "data-v-d85e395a"
    ]
  ]);
  nt = {
    class: "index__wrapper"
  };
  rt = {
    class: "content-sticky"
  };
  st = F({
    __name: "index",
    setup(p) {
      oe((S) => ({
        v52051418: t(P)
      }));
      const o = Ae(), { stackProgress: s, blobProgress: n, scrollSize: f } = D(), P = i(() => `${f.value + 500}px`), { portalProgress: l } = D(), { activeGravity: v } = G();
      Ne();
      const b = $e(), c = ne(), e = x("textPicker"), u = x("blobContent"), d = x("indicatorUI"), { currentCard: C } = Fe(), h = R(false), { currentBlobHover: w, blobs: L } = G(), U = i(() => w.value === null ? null : L[w.value]), { isCubeAnimationScrub: W, canToggleForm: A, STEP: a, introProgress: T } = D(), B = i(() => s.cube >= (W.value, 0.8) && n.textPickerLeave < 1), ce = i(() => n.enter > 0), ue = i(() => !B.value && n.textPickerLeave <= 0), _e = i(() => h.value ? "dark" : "default"), pe = i(() => n.mouseActive), de = i(() => c.visible ? "Cancel" : A.value ? "Request an introduction" : ""), me = i(() => A.value ? "pointer" : null);
      y(A, (S) => {
        S || (c.visible = false);
      });
      const Y = () => {
        A.value && (c.visible = !c.visible);
      };
      ee({
        mode: "default",
        active: ue,
        theme: "dark",
        id: "main"
      }), ee({
        text: de,
        active: pe,
        theme: _e,
        cssBodyCursor: me,
        id: "form"
      });
      const M = R(1);
      return z(() => {
        document.addEventListener("click", Y), y(B, (S) => {
          const k = _.timeline();
          S ? k.add(e.value.enter(o.direction)) : (k.add(e.value.leave(o.direction)), o.direction === 1 && k.add(u.value.enter(), "-=2"));
        }), y(ce, (S) => {
          var _a;
          S || ((_a = u.value) == null ? void 0 : _a.leave());
        }), y(l, (S) => {
          const k = $.iLerp(S, 0.715, 0.75, {
            clamp: true
          });
          M.value = 1 - k;
        }), He(() => {
          document.removeEventListener("click", Y);
        });
      }), (S, k) => {
        const fe = Se, ve = Ce, be = Ie, ge = Te, ye = Ye, he = Ke, we = Je, Z = Ve, K = Ge, ke = ot, xe = Re, Pe = ze;
        return g(), I("div", null, [
          r("div", nt, [
            r("div", {
              style: N({
                opacity: +(t(s).cube > 0.6)
              }),
              class: "scroll-container"
            }, [
              r("div", rt, [
                m(fe),
                r("div", null, [
                  m(ve, {
                    ref_key: "textPicker",
                    ref: e
                  }, null, 512)
                ])
              ]),
              r("div", {
                class: "footer-wrapper",
                onMouseenter: k[0] || (k[0] = (E) => h.value = true),
                onMouseleave: k[1] || (k[1] = (E) => h.value = false)
              }, [
                m(be),
                m(ge)
              ], 32)
            ], 4),
            t(n).textPickerLeave !== 0 ? (g(), V(ye, {
              key: 0
            })) : Ee("", true),
            m(he, {
              ref_key: "blobContent",
              ref: u
            }, null, 512),
            r("div", {
              class: "name-container",
              style: N({
                opacity: t(n).enter
              })
            }, [
              (g(true), I(ae, null, ie(t(Ue), (E, j) => {
                var _a;
                return g(), V(we, {
                  key: j,
                  active: ((_a = t(U)) == null ? void 0 : _a.index) === j,
                  name: E == null ? void 0 : E.name,
                  role: E == null ? void 0 : E.function
                }, null, 8, [
                  "active",
                  "name",
                  "role"
                ]);
              }), 128))
            ], 4),
            m(Z, {
              behind: true
            }),
            Q(m(K, {
              behind: true
            }, null, 512), [
              [
                X,
                t(b)
              ]
            ]),
            m(ke),
            r("div", {
              ref_key: "indicatorUI",
              ref: d,
              class: "indicator-ui",
              style: N({
                opacity: t(M)
              })
            }, [
              m(Z),
              Q(m(K, null, null, 512), [
                [
                  X,
                  t(b)
                ]
              ])
            ], 4),
            m(xe, {
              route: "index"
            })
          ]),
          (g(), V(Oe, {
            to: "body"
          }, [
            m(Pe)
          ]))
        ]);
      };
    }
  });
  ht = H(st, [
    [
      "__scopeId",
      "data-v-9eea879a"
    ]
  ]);
});
export {
  __tla,
  ht as default
};
