import { aN as u, aZ as p, aO as n, aY as b, aT as _, b9 as t, b8 as y, aG as m, aI as l, bc as g, aH as h, aU as c, aE as v } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let B;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, a = new e.Error().stack;
      a && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[a] = "8d68170f-883f-4e50-9525-8a5b4dd4c8a0", e._sentryDebugIdIdentifier = "sentry-dbid-8d68170f-883f-4e50-9525-8a5b4dd4c8a0");
    })();
  } catch {
  }
  let w, I;
  w = {
    ref: "scrollbar",
    class: "scrollbar"
  };
  I = u({
    __name: "ScrollBar",
    props: {
      behind: {
        type: Boolean
      }
    },
    setup(e) {
      const { scrollProgress: a, remainingScrollProgress: d } = p(), o = n("el"), r = n("inner"), i = e, f = b(() => d.value <= 0);
      return _(() => {
        t(a, (s) => {
          r.value && (r.value.style.transform = `scaleY(${s})`);
        }), t(f, (s) => {
          s ? c.to(o.value, {
            scaleY: 1,
            opacity: 1,
            ease: "expo.out",
            duration: 1
          }) : c.to(o.value, {
            scaleY: 0,
            opacity: 0,
            ease: "expo.out",
            duration: 1
          });
        }), y(() => {
        });
      }), (s, x) => (h(), m("div", {
        ref_key: "el",
        ref: o,
        class: g([
          "wrapper scrollbar-wrapper",
          {
            behind: i.behind
          }
        ])
      }, [
        l("div", w, [
          l("div", {
            ref_key: "inner",
            ref: r,
            class: "scrollbar-inner"
          }, null, 512)
        ], 512)
      ], 2));
    }
  });
  B = v(I, [
    [
      "__scopeId",
      "data-v-c667d8f7"
    ]
  ]);
});
export {
  __tla,
  B as default
};
