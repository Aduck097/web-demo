import { aN as l, aG as u, bL as f, bh as a, bi as n, aH as t, bU as r } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let _;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new e.Error().stack;
      o && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[o] = "90d37617-8408-40a5-a7b7-53b7ca0b2573", e._sentryDebugIdIdentifier = "sentry-dbid-90d37617-8408-40a5-a7b7-53b7ca0b2573");
    })();
  } catch {
  }
  let b;
  b = {
    class: "page"
  };
  _ = l({
    __name: "Page",
    props: {
      footer: {
        type: Boolean,
        default: true
      }
    },
    setup(e) {
      const o = e;
      return (s, i) => {
        const d = r("LayoutFooter"), c = r("LayoutFooterLarge");
        return t(), u("div", b, [
          f(s.$slots, "default"),
          o.footer ? (t(), a(d, {
            key: 0
          })) : n("", true),
          o.footer ? (t(), a(c, {
            key: 1
          })) : n("", true)
        ]);
      };
    }
  });
});
export {
  __tla,
  _ as default
};
