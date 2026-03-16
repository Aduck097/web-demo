import { _ as n, __tla as __tla_0 } from "./CUiqVVh9.js";
import { aN as c, aW as l, aX as d, aY as f, aZ as i, aG as p, aK as u, aH as _, aE as b } from "#entry";
import { __tla as __tla_1 } from "./sYxBKqAa.js";
import "./BfSOxmwJ.js";
import "./Al4IvajU.js";
import "./Hyx5eAGr.js";
import "./Cg9jcglE.js";
let C;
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
  })()
]).then(async () => {
  try {
    (function() {
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new e.Error().stack;
      o && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[o] = "bd5fcd8a-ceae-4f0c-8fe2-1f321f3f41a1", e._sentryDebugIdIdentifier = "sentry-dbid-bd5fcd8a-ceae-4f0c-8fe2-1f321f3f41a1");
    })();
  } catch {
  }
  let m, g;
  m = {
    class: "wrapper"
  };
  g = c({
    __name: "logo",
    setup(e) {
      const { growProgress: o, growScaleTo: y, scale: w, domScale: v } = l(), { currentBlobHover: a, blobs: s } = d();
      f(() => a.value === null ? "no blob hover" : s[a.value].name);
      const { blobProgress: t } = i();
      return t.enter = 1, (h, I) => {
        const r = n;
        return _(), p("div", m, [
          u(r, {
            route: "logo"
          })
        ]);
      };
    }
  });
  C = b(g, [
    [
      "__scopeId",
      "data-v-6c4d2eaa"
    ]
  ]);
});
export {
  __tla,
  C as default
};
