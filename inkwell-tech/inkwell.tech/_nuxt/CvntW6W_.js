import { aN as O, aR as ae, aO as c, b1 as C, aT as N, aU as n, aG as w, aI as l, aH as P, aE as B, bb as se, b9 as k, b2 as ie, b3 as q, b4 as X, bc as V, aJ as H, bf as ee, bj as de, bk as ve, aV as D, aK as Y, aZ as R, aQ as te, bs as re, aM as F, b5 as z, aY as fe, bK as me } from "#entry";
import { u as ye } from "./DqdlmFtj.js";
import { u as ue } from "./Hyx5eAGr.js";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let We;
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
      var _ = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, b = new _.Error().stack;
      b && (_._sentryDebugIds = _._sentryDebugIds || {}, _._sentryDebugIds[b] = "2208bc40-355e-4640-9eb9-5eec53a91da1", _._sentryDebugIdIdentifier = "sentry-dbid-2208bc40-355e-4640-9eb9-5eec53a91da1");
    })();
  } catch {
  }
  let ge, be, _e, he, Se, xe, we, Pe, ke, le, Ae, Ce, Ie, Le, Te, De, Ee, $e, Oe;
  ge = {
    class: "step-container"
  };
  be = {
    class: "scroll-container"
  };
  _e = O({
    __name: "Step1",
    setup(_, { expose: b }) {
      const g = ae(), S = c("stepContent"), s = c("content"), y = c("scrollOne");
      let d = null, p = [];
      const v = C(false);
      return N(() => {
        var _a;
        p = ((_a = ye(s.value).split) == null ? void 0 : _a.words) || [], n.set(p, {
          yPercent: 100
        }), n.set(S.value, {
          autoAlpha: 1
        });
        const a = n.timeline({
          scrollTrigger: {
            start: 25,
            end: "+=200",
            scrub: true
          }
        });
        a.to(p, {
          yPercent: -120,
          stagger: 0.01
        }, 0), a.to(y.value, {
          yPercent: -200,
          duration: 0.5,
          ease: "none"
        }, 0);
      }), b({
        enter: () => {
          if (!v.value) return v.value = true, d == null ? void 0 : d.kill(), d = n.timeline(), d.to([
            p
          ], {
            yPercent: 0,
            duration: 1,
            ease: "power2.inOut",
            stagger: 0.01,
            onComplete: () => {
            }
          }, g ? 0.6 : 0), d.to(y.value, {
            autoAlpha: 1,
            delay: 1,
            duration: 1.6,
            ease: "expo.out"
          }, g ? 1.4 : 0.8), d.to(".scrollbar-wrapper", {
            scaleY: 1,
            ease: "expo.out",
            duration: 2
          }, 2.4), d;
        },
        leave: () => {
        }
      }), (f, a) => (P(), w("div", {
        ref_key: "stepContent",
        ref: S,
        class: "step-content"
      }, [
        l("div", ge, [
          l("p", {
            ref_key: "content",
            ref: s,
            class: "content"
          }, "The future is built on Artificial Intelligence.", 512),
          l("div", be, [
            l("p", {
              ref_key: "scrollOne",
              ref: y,
              class: "scroll-1"
            }, "Scroll to explore", 512)
          ])
        ])
      ], 512));
    }
  });
  he = B(_e, [
    [
      "__scopeId",
      "data-v-749336c0"
    ]
  ]);
  Se = {
    class: "list-number"
  };
  xe = O({
    __name: "ListNumber",
    props: {
      length: {},
      currentIndex: {}
    },
    setup(_) {
      const b = _, g = c("numbersList"), S = c("numberItems"), { target: s, damped: y } = ue({
        useCriticalDamping: true
      });
      N(() => {
        n.set(g.value, {
          y: 0
        }), se(d), k(() => b.currentIndex, (v) => {
          p(v);
        });
      });
      const d = () => {
        p(b.currentIndex);
      }, p = (v) => {
        var _a, _b;
        const i = ((_b = (_a = S.value) == null ? void 0 : _a[v]) == null ? void 0 : _b.offsetTop) || 0;
        s.value = i;
      };
      return ie(() => {
        g.value.style.transform = `translate3d(0, ${y.value}px, 0)`;
      }), (v, i) => (P(), w("div", Se, [
        l("div", {
          ref_key: "numbersList",
          ref: g,
          class: "numbers-list-container"
        }, [
          (P(true), w(q, null, X(_.length, (r) => (P(), w("div", {
            ref_for: true,
            ref_key: "numberItems",
            ref: S,
            key: r,
            class: V([
              "number-item",
              {
                active: _.currentIndex === r
              }
            ])
          }, H(_.length - (r - 1)), 3))), 128))
        ], 512)
      ]));
    }
  });
  we = B(xe, [
    [
      "__scopeId",
      "data-v-cdfa78e4"
    ]
  ]);
  Pe = {
    class: "item-word"
  };
  ke = O({
    __name: "StepList",
    setup(_, { expose: b }) {
      const g = C(0), S = ae(), s = c("container"), y = c("list"), d = c("number"), p = c("listContainer"), { currentCard: v } = ee(), i = c("items"), { target: r, damped: f } = ue({
        useCriticalDamping: true
      }), a = [
        "Pre-Design",
        "Client Consultation",
        "Site Analysis",
        "Budgeting",
        "Concept Development",
        "Schematic Design",
        "Site Plan Review",
        "Design Refinement",
        "Materials & 3D",
        "Design Development",
        "Cost & Drawings",
        "Specifications & Coordination",
        "Documentation & Permitting",
        "Compliance & Submission",
        "Approvals",
        "Procurement",
        "Bidding & Negotiation",
        "Construction Oversight",
        "Site Meetings",
        "Quality Control",
        "Handover",
        "Inspections & Punch List",
        "Occupancy & Training",
        "Post-Occupancy",
        "Warranty & Final Touches",
        "Opening Event"
      ];
      N(() => {
        n.set(y.value, {
          y: 0
        }), n.set([
          d.value,
          p.value
        ], {
          x: window.innerWidth * 0.075,
          autoAlpha: 0,
          opacity: 1,
          display: "block"
        }), n.set(s.value, {
          autoAlpha: 1
        }), se(h), k(v, (A) => {
          A >= 0 && (g.value = A);
        }), k(g, () => {
          I(g.value);
        });
      });
      const h = () => {
        I(g.value);
      }, I = (A) => {
        var _a;
        const T = (_a = i.value) == null ? void 0 : _a[A];
        T && (r.value = -T.offsetTop);
      };
      ie(() => {
        y.value.style.transform = `translate3d(0, ${f.value}px, 0)`;
      });
      let m = null;
      return b({
        enter: () => {
          m == null ? void 0 : m.kill(), m = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          }), m.to([
            d.value,
            p.value
          ], {
            x: 0,
            autoAlpha: 1,
            opacity: 1,
            stagger: 0.075,
            duration: 2.2,
            ease: "expo.out"
          });
        },
        leaveBack: () => {
          m == null ? void 0 : m.kill(), m = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          }), m.to([
            d.value,
            p.value
          ], {
            x: window.innerWidth * 0.075,
            stagger: {
              from: "end",
              amount: 0.075
            },
            duration: 2.2,
            ease: "expo.out"
          }, 0), m.to([
            d.value,
            p.value
          ], {
            autoAlpha: 0,
            opacity: 0,
            stagger: {
              from: "end",
              amount: 0.055
            },
            duration: 0.5,
            ease: "none"
          }, 0);
        },
        leave: () => {
          m == null ? void 0 : m.kill(), m = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          }), m.to([
            d.value,
            p.value
          ], {
            x: window.innerWidth * 0.075,
            stagger: {
              from: "end",
              amount: 0.075
            },
            duration: 2.2,
            ease: "expo.out"
          }, 0), m.to([
            d.value,
            p.value
          ], {
            autoAlpha: 0,
            opacity: 0,
            stagger: {
              from: "end",
              amount: 0.055
            },
            duration: 0.5,
            ease: "none"
          }, 0);
        }
      }), (A, T) => (P(), w("div", {
        ref_key: "container",
        ref: s,
        class: "step-list"
      }, [
        l("div", {
          ref_key: "number",
          ref: d,
          class: "number"
        }, [
          de(Y(we, {
            length: a.length,
            "current-index": D(g)
          }, null, 8, [
            "length",
            "current-index"
          ]), [
            [
              ve,
              D(S)
            ]
          ])
        ], 512),
        l("div", {
          ref_key: "listContainer",
          ref: p,
          class: "list-container"
        }, [
          l("div", {
            ref_key: "list",
            ref: y,
            class: "list"
          }, [
            (P(), w(q, null, X(a, ($, M) => l("div", {
              ref_for: true,
              ref: "items",
              key: $,
              class: V([
                "item",
                {
                  active: M === D(g)
                }
              ])
            }, [
              l("p", Pe, H($), 1)
            ], 2)), 64))
          ], 512)
        ], 512)
      ], 512));
    }
  });
  le = B(ke, [
    [
      "__scopeId",
      "data-v-aa9a03d5"
    ]
  ]);
  Ae = {
    class: "step-content"
  };
  Ce = {
    class: "step-container step2-2"
  };
  Ie = O({
    __name: "Step2",
    setup(_, { expose: b }) {
      const { currentCardRingZoom: g } = ee(), { portalProgress: S } = R(), s = te(), { STEP: y } = R(), d = C(null), p = [
        "Cybersecurity",
        "Urban Planning",
        "Civic Infrastructure",
        "Transportation",
        "Marketing",
        "Healthcare",
        "Pharmaceuticals",
        "Education",
        "Fashion",
        "Agriculture",
        "Architecture"
      ], v = c("info"), i = c("info2"), r = c("info3"), f = c("info4"), a = c("varying"), h = c("stepListEl"), I = c("stepContainer"), m = c("infoScrub"), x = c("varyingScrub"), E = C(true), W = n.matchMedia();
      N(() => {
        n.set(i.value, {
          yPercent: 300
        }), n.set(r.value, {
          yPercent: 200
        }), n.set(f.value, {
          y: 8
        }), n.set([
          m.value,
          x.value
        ], {
          autoAlpha: 0,
          yPercent: 100
        });
        const o = n.timeline({
          defaults: {
            overwrite: "auto"
          }
        });
        re.create({
          start: 50,
          end: 300,
          scrub: true,
          animation: o
        }), o.fromTo([
          m.value,
          x.value
        ], {
          yPercent: 100
        }, {
          yPercent: 0,
          stagger: 0.05,
          ease: "expo.out"
        }, 0), o.fromTo([
          m.value,
          x.value
        ], {
          autoAlpha: 0
        }, {
          autoAlpha: 1,
          ease: "none"
        }, 0), k(S, (e) => {
          const L = z.iLerp(e, 0.25, 0.3, {
            clamp: true
          }), J = 8 * (1 - L), ce = L, pe = 1 - z.iLerp(e, 0.6, 0.75, {
            clamp: true
          });
          f.value && (f.value.style.transform = `translate3d(0, ${J}px, 0)`, f.value.style.opacity = `${ce * pe}`);
        });
      });
      const A = (o) => {
      }, T = (o) => {
        E.value = false;
      }, $ = (o) => {
        if (o === 1) {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.to(a.value, {
            yPercent: -250,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(i.value, {
            yPercent: 100,
            duration: 2.2,
            ease: "expo.out"
          }, 0.05), e.to(i.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0.05);
        }
      }, M = (o) => {
        var _a;
        o === 1 ? n.timeline({
          defaults: {
            overwrite: "auto"
          }
        }).to(a.value, {
          yPercent: -400,
          duration: 2.2,
          ease: "expo.out"
        }, 0) : ((_a = h.value) == null ? void 0 : _a.leaveBack(), n.timeline().to(a.value, {
          xPercent: 0,
          duration: 2.2,
          ease: "expo.out"
        }, 0.1));
      }, j = (o) => {
        var _a, _b;
        if (o === 1) {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.to(a.value, {
            xPercent: -50,
            yPercent: -400,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(r.value, {
            yPercent: 0,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(r.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0), (_a = h.value) == null ? void 0 : _a.enter();
        } else {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.set(I.value, {
            autoAlpha: 1
          }), (_b = h.value) == null ? void 0 : _b.enter(), e.to(f.value, {
            yPercent: 200,
            opacity: 0,
            duration: 0.5,
            ease: "none"
          }, 0), e.to(a.value, {
            xPercent: -50,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(a.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none",
            overwrite: "auto"
          }, 0), e.to(r.value, {
            yPercent: 0,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(r.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0);
        }
      }, U = (o) => {
        o === 1 ? n.timeline() : n.timeline({
          defaults: {
            overwrite: "auto"
          }
        });
      }, Z = (o) => {
      }, G = (o) => {
        if (o === 1) {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.to(v.value, {
            yPercent: -250,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(v.value, {
            opacity: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        } else {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          E.value = true, e.to(i.value, {
            yPercent: 300,
            duration: 2.2,
            ease: "expo.out"
          }, 0);
        }
      }, K = (o) => {
        if (o === 1) {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          W.add("(min-width: 1024px)", () => {
            e.to(i.value, {
              yPercent: 300,
              ease: "expo.out",
              duration: 2.2
            }, 0), e.to(i.value, {
              autoAlpha: 0,
              ease: "none",
              duration: 0.5
            }, 0);
          });
        } else {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.to(v.value, {
            yPercent: 0,
            opacity: 1,
            ease: "expo.out",
            duration: 2.2
          }, 0), e.to(i.value, {
            yPercent: 300,
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0), e.to(a.value, {
            yPercent: 0,
            ease: "expo.out",
            duration: 2.2
          }, 0);
        }
      }, Q = (o) => {
        if (o !== 1) {
          const e = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          e.to(a.value, {
            yPercent: -250,
            ease: "expo.out",
            duration: 2.2
          }, 0), e.to(i.value, {
            yPercent: 100,
            ease: "expo.out",
            duration: 2.2
          }, 0), e.to(i.value, {
            autoAlpha: 1,
            ease: "none",
            duration: 0.5
          }, 0);
        }
      }, ne = (o) => {
        var _a;
        if (o === 1) {
          (_a = h.value) == null ? void 0 : _a.leave();
          const e = n.timeline();
          e.to(a.value, {
            xPercent: -100,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(i.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0), e.to(a.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none",
            overwrite: "auto"
          }, 0), e.to(r.value, {
            yPercent: 200,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(r.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        } else {
          const e = n.timeline();
          e.to(r.value, {
            yPercent: 200,
            duration: 2.2,
            ease: "expo.out"
          }, 0), e.to(r.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        }
      }, oe = (o) => {
      };
      return k(d, (o, e) => {
        o === 1 && A(s.direction), o === 2 && T(s.direction), o === 3 && $(s.direction), o === 4 && M(s.direction), o === 5 && j(s.direction), o === 6 && U(s.direction), e === 1 && Z(s.direction), e === 2 && G(s.direction), e === 3 && K(s.direction), e === 4 && Q(s.direction), e === 5 && ne(s.direction), e === 6 && oe(s.direction);
      }), k(() => y, (o) => {
        const e = Object.values(o).findIndex((L) => L.value);
        e !== -1 && (d.value = e);
      }, {
        deep: true
      }), b({
        enter: () => {
        },
        leave: () => {
        }
      }), (o, e) => (P(), w("div", Ae, [
        l("div", {
          ref_key: "stepContainer",
          ref: I,
          class: "step-container step2-1"
        }, [
          l("div", {
            ref_key: "infoScrub",
            ref: m,
            class: "info-scrub"
          }, [
            l("p", {
              ref_key: "info",
              ref: v,
              class: "faded info"
            }, "AI is changing the way we approach", 512)
          ], 512),
          l("div", {
            ref_key: "varyingScrub",
            ref: x,
            class: "varying-scrub"
          }, [
            l("span", {
              ref_key: "varying",
              ref: a,
              class: "varying"
            }, H(p[D(g)] || p[0]), 513)
          ], 512)
        ], 512),
        l("div", Ce, [
          l("p", {
            ref_key: "info2",
            ref: i,
            class: "faded info2"
          }, "AI transforms the 24-step, years-long building process into a parallel, real-time system.", 512)
        ]),
        l("p", {
          ref_key: "info3",
          ref: r,
          class: "info3"
        }, "This compresses timelines, eliminates waste, and drives massive cost savings.", 512),
        l("p", {
          ref_key: "info4",
          ref: f,
          class: "info4"
        }, [
          ...e[0] || (e[0] = [
            F(" Inkwell makes it possible by helping orchestrate through intelligent, end-to-end automation, ", -1),
            l("br", null, null, -1),
            F(" while proactively raising issues around costs and constraints to support better decision-making. ", -1)
          ])
        ], 512),
        Y(le, {
          ref_key: "stepListEl",
          ref: h
        }, null, 512)
      ]));
    }
  });
  Le = B(Ie, [
    [
      "__scopeId",
      "data-v-41976f2d"
    ]
  ]);
  Te = {
    class: "step-content step-mobile"
  };
  De = {
    class: "step-container step2-2"
  };
  Ee = O({
    __name: "Step2Mobile",
    setup(_, { expose: b }) {
      const { portalProgress: g } = R(), { currentCardRingZoom: S } = ee(), s = te(), { STEP: y } = R(), d = C(null), p = [
        "Cybersecurity",
        "Urban Planning",
        "Civic Infrastructure",
        "Transportation",
        "Marketing",
        "Healthcare",
        "Pharmaceuticals",
        "Education",
        "Fashion",
        "Agriculture",
        "Architecture"
      ], v = c("info"), i = c("info2"), r = c("info3"), f = c("info4"), a = c("varying"), h = c("stepListEl"), I = c("stepContainer"), m = c("infoScrub"), x = c("varyingScrub"), E = C(true), W = n.matchMedia();
      N(() => {
        n.set(i.value, {
          yPercent: 100
        }), n.set([
          m.value,
          x.value
        ], {
          autoAlpha: 0,
          yPercent: 100
        }), n.set(f.value, {
          y: 8
        });
        const u = n.timeline({
          defaults: {
            overwrite: "auto"
          }
        });
        re.create({
          start: 50,
          end: 300,
          scrub: true,
          animation: u
        }), u.fromTo([
          m.value,
          x.value
        ], {
          yPercent: 100
        }, {
          yPercent: 0,
          stagger: 0.05,
          ease: "expo.out"
        }, 0), u.fromTo([
          m.value,
          x.value
        ], {
          autoAlpha: 0
        }, {
          autoAlpha: 1,
          ease: "none"
        }, 0), k(g, (t) => {
          const o = z.iLerp(t, 0.25, 0.3, {
            clamp: true
          }), e = 8 * (1 - o), L = o, J = 1 - z.iLerp(t, 0.6, 0.75, {
            clamp: true
          });
          f.value && (f.value.style.transform = `translate3d(0, ${e}px, 0)`, f.value.style.opacity = `${L * J}`);
        });
      });
      const A = (u) => {
      }, T = (u) => {
        E.value = false;
      }, $ = (u) => {
        if (u === 1) {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(a.value, {
            yPercent: -250,
            duration: 2.2,
            ease: "expo.out"
          }, 0), t.to(i.value, {
            yPercent: -100,
            duration: 2.2,
            ease: "expo.out"
          }, 0.05), t.to(i.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0.05);
        } else {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(i.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0.3), t.to(r.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        }
      }, M = (u) => {
        var _a;
        u === 1 ? n.timeline({
          defaults: {
            overwrite: "auto"
          }
        }).to(a.value, {
          yPercent: -50,
          duration: 2.2,
          ease: "expo.out"
        }) : ((_a = h.value) == null ? void 0 : _a.leaveBack(), n.timeline({
          defaults: {
            overwrite: "auto"
          }
        }).to(a.value, {
          x: 0,
          duration: 2.2,
          ease: "expo.out"
        }, 0.1));
      }, j = (u) => {
        var _a, _b, _c;
        if (u === 1) {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          }), L = (((_b = (_a = a.value) == null ? void 0 : _a.getBoundingClientRect()) == null ? void 0 : _b.left) || 0) - 25;
          t.to(a.value, {
            x: -L,
            duration: 2.2,
            ease: "expo.out"
          }, 0), t.to(i.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0), t.to(r.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0.3), t.to(f.value, {
            yPercent: 200,
            opacity: 0,
            duration: 0.5,
            ease: "none"
          }, 0), (_c = h.value) == null ? void 0 : _c.enter();
        } else {
          const t = n.timeline({});
          t.set(I.value, {
            autoAlpha: 1
          }), t.call(() => {
            var _a2;
            (_a2 = h.value) == null ? void 0 : _a2.enter();
          }, [], 0), t.to(a.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none",
            overwrite: "auto"
          }, 0), t.to(r.value, {
            autoAlpha: 1,
            duration: 0.5,
            ease: "none"
          }, 0);
        }
      }, U = (u) => {
      }, Z = (u) => {
        if (u === 1) {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(v.value, {
            yPercent: -300,
            duration: 2.2,
            ease: "expo.out"
          }, 0), t.to(v.value, {
            opacity: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        } else {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          E.value = true, t.to(i.value, {
            yPercent: 300,
            duration: 2.2,
            ease: "expo.out"
          }, 0);
        }
      }, G = (u) => {
        if (u === 1) {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          W.add("(min-width: 1024px)", () => {
            t.to(i.value, {
              yPercent: 300,
              ease: "expo.out",
              duration: 2.2
            }, 0), t.to(i.value, {
              autoAlpha: 0,
              ease: "none",
              duration: 0.5
            }, 0);
          });
        } else {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(v.value, {
            yPercent: 0,
            opacity: 1,
            ease: "expo.out",
            duration: 2.2
          }, 0), t.to(i.value, {
            yPercent: 200,
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0), t.to(a.value, {
            yPercent: 0,
            ease: "expo.out",
            duration: 2.2
          }, 0);
        }
      }, K = (u) => {
        if (u !== 1) {
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(a.value, {
            yPercent: -100,
            ease: "expo.out",
            duration: 2.2
          }, 0), t.to(i.value, {
            yPercent: 200,
            ease: "expo.out",
            duration: 2.2
          }, 0), t.to(i.value, {
            autoAlpha: 1,
            ease: "none",
            duration: 0.5
          }, 0);
        }
      }, Q = (u) => {
        var _a, _b;
        if (u === 1) {
          (_a = h.value) == null ? void 0 : _a.leave();
          const t = n.timeline({
            defaults: {
              overwrite: "auto"
            }
          });
          t.to(a.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none",
            overwrite: "auto"
          }, 0), t.to(r.value, {
            autoAlpha: 0,
            duration: 0.5,
            ease: "none"
          }, 0);
        } else n.timeline({
          defaults: {
            overwrite: "auto"
          }
        }).to(a.value, {
          x: 0,
          duration: 2.2,
          ease: "expo.out"
        }, 0), (_b = h.value) == null ? void 0 : _b.leave();
      };
      return k(d, (u, t) => {
        u === 1 && A(s.direction), u === 2 && T(s.direction), u === 3 && $(s.direction), u === 4 && M(s.direction), u === 5 && j(s.direction), t === 1 && U(s.direction), t === 2 && Z(s.direction), t === 3 && G(s.direction), t === 4 && K(s.direction), t === 5 && Q(s.direction);
      }), k(() => y, (u) => {
        const t = Object.values(u).findIndex((o) => o.value);
        t !== -1 && (d.value = t);
      }, {
        deep: true
      }), b({
        enter: () => {
        },
        leave: () => {
        }
      }), (u, t) => (P(), w("div", Te, [
        l("div", {
          ref_key: "stepContainer",
          ref: I,
          class: "step-container step2-1"
        }, [
          l("div", {
            ref_key: "infoScrub",
            ref: m,
            class: "info-scrub"
          }, [
            l("p", {
              ref_key: "info",
              ref: v,
              class: "faded info"
            }, "AI is changing the way we approach", 512)
          ], 512),
          l("div", {
            ref_key: "varyingScrub",
            ref: x,
            class: "varying-scrub"
          }, [
            l("span", {
              ref_key: "varying",
              ref: a,
              class: "varying"
            }, H(p[D(S)] || p[0]), 513)
          ], 512)
        ], 512),
        l("div", De, [
          l("p", {
            ref_key: "info2",
            ref: i,
            class: "faded info2"
          }, "AI transforms the 24-step, years-long building process into a parallel, real-time system.", 512)
        ]),
        l("p", {
          ref_key: "info3",
          ref: r,
          class: "info3"
        }, "This compresses timelines, eliminates waste, and drives massive cost savings.", 512),
        l("p", {
          ref_key: "info4",
          ref: f,
          class: "info4"
        }, [
          ...t[0] || (t[0] = [
            F(" Inkwell makes it possible by helping orchestrate through intelligent, end-to-end automation, ", -1),
            l("br", null, null, -1),
            F(" while proactively raising issues around costs and constraints to support better decision-making. ", -1)
          ])
        ], 512),
        Y(le, {
          ref_key: "stepListEl",
          ref: h
        }, null, 512)
      ]));
    }
  });
  $e = B(Ee, [
    [
      "__scopeId",
      "data-v-f51edccb"
    ]
  ]);
  Oe = O({
    __name: "GlobalContent",
    setup(_) {
      const { stepComponents: b, interfaceEnabled: g } = R(), S = te(), s = [
        {
          component: he,
          condition: b.step1
        },
        {
          component: Le,
          condition: b.step2
        },
        {
          component: $e,
          condition: b.step2
        }
      ], y = C(null), d = C("down"), p = C([]), v = fe(() => {
        if (y.value !== null) return p.value[y.value];
      }), i = async (r) => {
        n.timeline();
        const f = y.value;
        let a;
        f !== null && (a = p.value[f]), d.value = S.direction > 0 ? "down" : "up", a && a.leave && a.leave(), y.value = r, v.value && v.value.enter && v.value.enter();
      };
      return k(() => b, () => {
        const r = s.findIndex((f) => f.condition.value);
        r !== -1 && r !== y.value && i(r);
      }, {
        deep: true
      }), (r, f) => (P(), w("div", {
        class: V([
          "global-content",
          {
            active: D(g)
          }
        ])
      }, [
        (P(), w(q, null, X(s, (a, h) => Y(me(a.component), {
          key: h,
          ref_for: true,
          ref_key: "stepComponents",
          ref: p,
          step: D(y)
        }, null, 8, [
          "step"
        ])), 64))
      ], 2));
    }
  });
  We = B(Oe, [
    [
      "__scopeId",
      "data-v-d6cb3889"
    ]
  ]);
});
export {
  __tla,
  We as default
};
