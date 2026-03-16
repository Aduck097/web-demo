import { _ as p, a as f, b as u, c as m, __tla as __tla_0 } from "./DTyB2DZM.js";
import { aN as b, aO as y, aP as x, aQ as g, aR as k, aS as v, aT as I, aU as w, aG as C, aH as D, aI as P, aK as n, aV as a, aE as S } from "#entry";
import { __tla as __tla_1 } from "./1CHczkMm.js";
import "./BfSOxmwJ.js";
import "./Al4IvajU.js";
import "./DqdlmFtj.js";
import "./D7ZBuJJ3.js";
import { __tla as __tla_2 } from "./sYxBKqAa.js";
let K;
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
  })()
]).then(async () => {
  try {
    (function() {
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, t = new e.Error().stack;
      t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "d6d2ef01-7ee1-4bd7-8080-fd3f9432214c", e._sentryDebugIdIdentifier = "sentry-dbid-d6d2ef01-7ee1-4bd7-8080-fd3f9432214c");
    })();
  } catch {
  }
  let T, h;
  T = {
    class: "container"
  };
  h = b({
    __name: "wip",
    setup(e) {
      const t = y("textPicker"), { preloadDone: r } = x(), c = g();
      k();
      const o = v();
      return I(() => {
        r.value = true, c.start(), w.delayedCall(1, () => {
          var _a;
          (_a = t.value) == null ? void 0 : _a.enter();
        });
      }), (B, s) => {
        const i = p, _ = f, d = u, l = m;
        return D(), C("div", {
          class: "scroll-container",
          onClick: s[0] || (s[0] = (E) => a(o).visible = !a(o).visible)
        }, [
          P("div", T, [
            n(i),
            n(_, {
              ref_key: "textPicker",
              ref: t
            }, null, 512)
          ]),
          n(d),
          n(l)
        ]);
      };
    }
  });
  K = S(h, [
    [
      "__scopeId",
      "data-v-b8f981e1"
    ]
  ]);
});
export {
  __tla,
  K as default
};
