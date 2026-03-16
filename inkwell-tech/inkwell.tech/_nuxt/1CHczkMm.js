import { aN as i, bp as u, aY as r, bh as b, aL as f, bc as p, bK as _, aV as o, aH as g, aI as a, bL as m, b6 as v, aE as h } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let D;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, s = new e.Error().stack;
      s && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[s] = "6b177738-398e-46aa-acca-46f1ffd3e870", e._sentryDebugIdIdentifier = "sentry-dbid-6b177738-398e-46aa-acca-46f1ffd3e870");
    })();
  } catch {
  }
  let y, I, w, k, x;
  y = {
    class: "glass__wrapper"
  };
  I = {
    class: "glass"
  };
  w = {
    class: "cursor-glass"
  };
  k = {
    class: "text-wrapper"
  };
  x = i({
    __name: "BlurredCircle",
    props: {
      tag: {},
      theme: {},
      disabled: {
        type: Boolean
      }
    },
    setup(e) {
      v((d) => ({
        v699833f9: o(l)
      }));
      const s = e, n = u({
        current: 0,
        target: 0
      }), l = r(() => `${Math.round((n.current + Math.PI * 0.5) * (180 / Math.PI))}deg`), c = r(() => s.tag ?? "div");
      return (d, t) => (g(), b(_(o(c)), {
        class: p([
          "blurred-circle",
          [
            `theme-${s.theme}`,
            {
              disabled: s.disabled
            }
          ]
        ]),
        disabled: s.disabled
      }, {
        default: f(() => [
          a("div", y, [
            a("div", I, [
              a("div", w, [
                t[0] || (t[0] = a("div", {
                  class: "cursor-glass-background"
                }, null, -1)),
                t[1] || (t[1] = a("div", {
                  class: "cursor-glass-background-dark"
                }, null, -1)),
                a("div", k, [
                  m(d.$slots, "default", {}, void 0, true)
                ])
              ])
            ])
          ])
        ]),
        _: 3
      }, 8, [
        "class",
        "disabled"
      ]));
    }
  });
  D = h(x, [
    [
      "__scopeId",
      "data-v-081046b8"
    ]
  ]);
});
export {
  __tla,
  D as default
};
