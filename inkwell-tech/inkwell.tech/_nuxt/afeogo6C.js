import { aE as t, aG as d, aH as a, bL as o } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let l;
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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "58efe411-4bcc-4ed2-a92a-e39968b8e4c2", e._sentryDebugIdIdentifier = "sentry-dbid-58efe411-4bcc-4ed2-a92a-e39968b8e4c2");
    })();
  } catch {
  }
  const r = {};
  function s(e, n) {
    return a(), d("div", null, [
      o(e.$slots, "default")
    ]);
  }
  l = t(r, [
    [
      "render",
      s
    ]
  ]);
});
export {
  __tla,
  l as default
};
