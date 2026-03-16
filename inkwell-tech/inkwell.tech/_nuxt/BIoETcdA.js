import { bV as C, b1 as p, aN as L, aZ as M, aO as _, aY as T, aT as B, bb as D, aU as d, b9 as E, bt as R, aG as x, aI as c, b3 as V, b4 as z, bc as y, aH as w, aV as S, aJ as W, aE as A } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let O;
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
      var t = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, s = new t.Error().stack;
      s && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[s] = "0abd1a7d-e293-41cb-9730-5d59c729afec", t._sentryDebugIdIdentifier = "sentry-dbid-0abd1a7d-e293-41cb-9730-5d59c729afec");
    })();
  } catch {
  }
  let N, F, G;
  N = C("lightStore", () => {
    const t = p(false);
    return {
      lightMode: t,
      setLightMode: (o) => {
        t.value = o;
      }
    };
  });
  F = {
    class: "steps-container"
  };
  G = L({
    __name: "ScrollIndicator",
    props: {
      behind: {
        type: Boolean
      }
    },
    setup(t) {
      const { stepScroll: s } = M(), o = N(), r = _("el"), u = _("wrapper"), g = p([]), I = t, i = [
        {
          name: "Intro",
          index: 0,
          progress: s.intro
        },
        {
          name: "Vision",
          index: 1,
          progress: s.vision
        },
        {
          name: "Intelligence",
          index: 2,
          progress: s.intelligence
        },
        {
          name: "Applications",
          index: 3,
          progress: s.applications
        },
        {
          name: "Talents",
          index: 4,
          progress: s.talents
        },
        {
          name: "Work",
          index: 5,
          progress: s.credit
        },
        {
          name: "Contact",
          index: 6,
          progress: s.contact
        }
      ], f = p(0), l = T(() => {
        let e;
        return e = i.find((a) => a.progress.value >= 0 && a.progress.value < 1), e || (e = i[i.length - 1]), e;
      }), b = p([]);
      B(() => {
        h(), D(h), d.to(r.value, {
          autoAlpha: 1,
          duration: 3.2,
          ease: "expo.out",
          delay: 0.8
        }), E(l, (e, a) => {
          var _a;
          e && (f.value = e.index, v(f.value), f.value > 2 ? (o.setLightMode(true), d.delayedCall(1.3, () => {
            var _a2;
            (_a2 = r.value) == null ? void 0 : _a2.classList.add("light");
          })) : (o.setLightMode(false), (_a = r.value) == null ? void 0 : _a.classList.remove("light")));
        });
      });
      const h = () => {
        d.set(u.value, {
          x: 0
        }), g.value.forEach((e, a) => {
          const n = e.getBoundingClientRect(), k = window.innerWidth / 2 - (n.left + n.width / 2);
          b.value[a] = k;
        }), R(() => {
          v(l.value.index, true);
        });
      }, v = (e, a = false) => {
        d.to(u.value, {
          x: b.value[e],
          duration: a ? 0 : 0.5,
          ease: "power2.out"
        });
      };
      return (e, a) => (w(), x("div", {
        ref_key: "el",
        ref: r,
        class: y([
          "text-indicator",
          {
            "--behind": I.behind
          }
        ])
      }, [
        c("div", {
          ref_key: "wrapper",
          ref: u,
          class: "indicator-wrapper"
        }, [
          c("div", F, [
            (w(), x(V, null, z(i, (n, m) => c("div", {
              ref_for: true,
              ref_key: "stepEl",
              ref: g,
              key: m
            }, [
              c("h2", {
                class: y([
                  "step-name",
                  {
                    active: S(l) === n,
                    passed: S(l).index > n.index
                  }
                ])
              }, W(n.name), 3)
            ])), 64))
          ])
        ], 512)
      ], 2));
    }
  });
  O = A(G, [
    [
      "__scopeId",
      "data-v-53b08169"
    ]
  ]);
});
export {
  __tla,
  O as default
};
