import I, { __tla as __tla_0 } from "./1CHczkMm.js";
import { aN as k, aP as D, aQ as T, b1 as v, aO as c, aZ as V, aY as N, aT as P, b0 as B, b9 as H, bj as _, bk as L, aV as M, aG as b, aK as O, aI as o, bC as R, aL as A, aH as p, aM as m, aE as G } from "#entry";
import { u as E } from "./BfSOxmwJ.js";
import { V as h } from "./Al4IvajU.js";
import { __tla as __tla_1 } from "./sYxBKqAa.js";
let q;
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
      var t = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, s = new t.Error().stack;
      s && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[s] = "24bd698e-c93c-44ea-88e6-1f8f5de00dd3", t._sentryDebugIdIdentifier = "sentry-dbid-24bd698e-c93c-44ea-88e6-1f8f5de00dd3");
    })();
  } catch {
  }
  let K, S, $;
  K = {
    class: "cursor-dev"
  };
  S = {
    class: "state state-1"
  };
  $ = k({
    __name: "cursor",
    setup(t) {
      const { preloadDone: s } = D(), g = T(), d = v(false), u = c("state3El"), i = c("state2El"), a = c("attachEl"), { blobProgress: y } = V(), n = v(false), w = N(() => n.value ? "grab-active" : "grab");
      P(() => {
        s.value = true, g.start(), E({
          el: u,
          attached: d,
          text: "plz attach me"
        }), E({
          el: i,
          mode: w
        });
      });
      const { mouse: C } = B();
      return H(C, (r) => {
        var _a;
        if (!a.value) return;
        const e = (_a = a.value) == null ? void 0 : _a.getBoundingClientRect(), l = new h(e.x + e.width * 0.5, e.y + e.height * 0.5).distance(new h(r.x, r.y));
        d.value = l < 100 ? a.value : false;
      }), (r, e) => {
        const f = I, l = R("cursor");
        return _((p(), b("div", K, [
          _((p(), b("div", S, [
            o("div", {
              ref_key: "state2El",
              ref: i,
              class: "state state-2",
              onPointerdown: e[0] || (e[0] = (x) => n.value = true),
              onPointerup: e[1] || (e[1] = (x) => n.value = false)
            }, [
              o("div", {
                ref_key: "state3El",
                ref: u,
                class: "state state-3"
              }, [
                o("div", {
                  ref_key: "attachEl",
                  ref: a,
                  class: "attach"
                }, null, 512)
              ], 512)
            ], 544)
          ])), [
            [
              l,
              {
                text: "HOVER CIRCLE TO CHANGE THE TONE",
                theme: "dark"
              }
            ]
          ]),
          O(f, null, {
            default: A(() => [
              ...e[2] || (e[2] = [
                m("CLICK & HOLD to change", -1),
                o("br", null, null, -1),
                m("the tone of voice", -1)
              ])
            ]),
            _: 1
          })
        ], 512)), [
          [
            L,
            !M(y).mouseActive
          ]
        ]);
      };
    }
  });
  q = G($, [
    [
      "__scopeId",
      "data-v-e0f65732"
    ]
  ]);
});
export {
  __tla,
  q as default
};
