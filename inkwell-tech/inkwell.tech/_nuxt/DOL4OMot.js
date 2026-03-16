import { aE as u, b1 as i, aT as f, bM as w, aG as o, aH as r, b3 as g, b4 as b, aV as c, bc as _ } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let k;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, n = new e.Error().stack;
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7a59d8db-573c-4ca6-90ec-da0e12631853", e._sentryDebugIdIdentifier = "sentry-dbid-7a59d8db-573c-4ca6-90ec-da0e12631853");
    })();
  } catch {
  }
  let y;
  y = {
    __name: "DesignGrid",
    setup(e) {
      const n = i(false), s = i(6), t = (a) => {
        (a.key === "g" || a.key === "G") && (n.value = !n.value);
      };
      f(() => {
        window.addEventListener("keydown", t), window.addEventListener("resize", d), d();
      });
      const d = () => {
        window.innerWidth < 1024 ? s.value = 6 : s.value = 12;
      };
      return w(() => {
        window.removeEventListener("keydown", t), window.removeEventListener("resize", d);
      }), (a, m) => (r(), o("div", {
        class: _([
          "design-grid",
          {
            "show-grid": c(n)
          }
        ])
      }, [
        (r(true), o(g, null, b(c(s), (l) => (r(), o("div", {
          key: l,
          class: "grid-column"
        }))), 128))
      ], 2));
    }
  };
  k = u(y, [
    [
      "__scopeId",
      "data-v-e56178f5"
    ]
  ]);
});
export {
  __tla,
  k as default
};
