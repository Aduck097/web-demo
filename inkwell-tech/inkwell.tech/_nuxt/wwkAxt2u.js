import _, { __tla as __tla_0 } from "./CGcsYm2W.js";
import { _ as u, __tla as __tla_1 } from "./CUiqVVh9.js";
import { aN as f, aW as m, aX as p, aY as g, aZ as y, aG as v, aI as s, aK as t, a_ as w, aV as n, aJ as I, aH as S, aE as h } from "#entry";
import "./Al4IvajU.js";
import { __tla as __tla_2 } from "./sYxBKqAa.js";
import "./BfSOxmwJ.js";
import "./Hyx5eAGr.js";
import "./Cg9jcglE.js";
let $;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new e.Error().stack;
      o && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[o] = "1e16ed91-4baa-4777-aa2d-ec83eec1df29", e._sentryDebugIdIdentifier = "sentry-dbid-1e16ed91-4baa-4777-aa2d-ec83eec1df29");
    })();
  } catch {
  }
  let B, D;
  B = {
    class: "current-blob"
  };
  D = f({
    __name: "blob",
    setup(e) {
      const { growProgress: o, growScaleTo: x, scale: N, domScale: r } = m(), { currentBlobHover: a, blobs: l } = p(), c = g(() => a.value === null ? "no blob hover" : l[a.value].name), { blobProgress: d } = y();
      return d.enter = 1, (k, C) => {
        const b = _, i = u;
        return S(), v("div", null, [
          s("div", {
            class: "logo-blob",
            style: w({
              transform: `translate(-50%, -50%) scale(${n(r)})`
            })
          }, null, 4),
          s("div", B, I(n(c)), 1),
          t(b),
          t(i, {
            route: "blob"
          })
        ]);
      };
    }
  });
  $ = h(D, [
    [
      "__scopeId",
      "data-v-8caa30af"
    ]
  ]);
});
export {
  __tla,
  $ as default
};
