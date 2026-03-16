import { aN as o, aP as t, aG as d, aI as s, a_ as l, aV as r, bc as c, aH as _, aE as f } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let m;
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
      a && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[a] = "3f85543e-54a0-47fc-9ba2-270e26d85177", e._sentryDebugIdIdentifier = "sentry-dbid-3f85543e-54a0-47fc-9ba2-270e26d85177");
    })();
  } catch {
  }
  let i, p;
  i = {
    class: "progress-bar__wrapper"
  };
  p = o({
    __name: "Preloader",
    setup(e) {
      const { percentage: a, preloadDone: n } = t();
      return (u, b) => (_(), d("div", {
        class: c([
          "preloader__wrapper",
          {
            hide: r(n)
          }
        ])
      }, [
        s("div", i, [
          s("div", {
            class: "progress-bar__value",
            style: l({
              transform: `scaleX(${r(a)})`
            })
          }, null, 4)
        ])
      ], 2));
    }
  });
  m = f(p, [
    [
      "__scopeId",
      "data-v-88123be7"
    ]
  ]);
});
export {
  __tla,
  m as default
};
