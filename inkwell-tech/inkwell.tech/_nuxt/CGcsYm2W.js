import { aG as g, aH as y, aI as t, aN as L, aO as I, cA as N, cB as P, aR as F, b0 as W, ba as A, bp as E, aY as T, aT as H, b2 as O, b9 as z, aK as i, aL as B, bx as M, bc as f, aV as e, b3 as j, bi as G, b6 as K, b5 as a, aE as Y } from "#entry";
import { V as b } from "./Al4IvajU.js";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let ie;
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
      var u = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new u.Error().stack;
      o && (u._sentryDebugIds = u._sentryDebugIds || {}, u._sentryDebugIds[o] = "3f4878ed-9db8-4a9b-928b-28b601d88d9d", u._sentryDebugIdIdentifier = "sentry-dbid-3f4878ed-9db8-4a9b-928b-28b601d88d9d");
    })();
  } catch {
  }
  const q = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "6",
    height: "10",
    fill: "none",
    viewBox: "0 0 6 10"
  };
  function J(u, o) {
    return y(), g("svg", q, [
      ...o[0] || (o[0] = [
        t("path", {
          stroke: "#fff",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          d: "M1.274 9.226 5.5 5 1.274.774"
        }, null, -1)
      ])
    ]);
  }
  let m, Q, U, X, Z, ee, se, te, re, ae, oe, ne;
  m = {
    render: J
  };
  Q = {
    class: "glass__wrapper"
  };
  U = {
    class: "glass"
  };
  X = {
    class: "cursor-glass"
  };
  Z = {
    class: "text-wrapper"
  };
  ee = [
    "innerHTML"
  ];
  se = {
    class: "icon-wrapper"
  };
  te = {
    class: "chevron chevron-left"
  };
  re = {
    class: "chevron chevron-right"
  };
  ae = {
    class: "chevron chevron-up"
  };
  oe = {
    class: "chevron chevron-down"
  };
  ne = L({
    __name: "Cursor",
    setup(u) {
      K((r) => ({
        v10789d65: e($)
      }));
      const o = I("cursor"), x = I("dotCursor"), n = N(), w = P(), D = F(), { mouse: c, cursorOpacity: ce, movedOnce: R } = W(), { vw: S, vh: V } = A(), v = E({
        current: 0,
        target: 0
      }), $ = T(() => `${Math.round((v.current + Math.PI * 0.5) * (180 / Math.PI))}deg`), h = T(() => [
        "grab",
        "grab-active"
      ].includes(n.currentState.mode.value) ? "grab" : null);
      return H(() => {
        if (!o.value) return;
        let r = 0, s = 0;
        O(({ delta: d }) => {
          if (!(!o.value || !x.value)) {
            if (n.currentState.attached.value) {
              const _ = n.currentState.attached.value.getBoundingClientRect(), l = new b(_.x + _.width * 0.5, _.y + _.height * 0.5), C = l.distance(new b(c.value.x, c.value.y)), k = new b(c.value.x, c.value.y).sub(l).normalize(), p = new b(k.x * C * 0.2, k.y * C * 0.2);
              r = a.Damp(r, l.x + p.x, 6e-3, d), s = a.Damp(s, l.y + p.y, 6e-3, d), r = a.RoundWhenClose(r, l.x + p.x), s = a.RoundWhenClose(s, l.y + p.y), a.T(o.value, r, s, "px");
            } else r = a.Damp(r, c.value.x, 6e-3, d), s = a.Damp(s, c.value.y, 6e-3, d), r = a.RoundWhenClose(r, c.value.x), s = a.RoundWhenClose(s, c.value.y), a.T(o.value, r, s, "px");
            a.T(x.value, c.value.x, c.value.y, "px"), v.target = Math.atan2(-s + V.value * 0.5, -r + S.value * 0.5), v.current = a.rLerp(v.current, v.target, d * 1e-3 * 12);
          }
        }), z(() => n.cssBodyCursor, (d) => {
          document.body.style.cursor = d ?? "";
        }, {
          immediate: true
        });
      }), (r, s) => (y(), g(j, null, [
        t("div", {
          ref_key: "cursor",
          ref: o,
          class: f([
            "cursor__wrapper",
            [
              `theme-${e(n).theme}`,
              `mode-${e(n).mode}`,
              {
                attached: e(n).currentState.attached.value
              },
              {
                disabled: !e(w) || !e(D)
              },
              {
                moved: e(R)
              }
            ]
          ])
        }, [
          t("div", Q, [
            t("div", U, [
              t("div", X, [
                s[0] || (s[0] = t("div", {
                  class: "cursor-glass-background"
                }, null, -1)),
                s[1] || (s[1] = t("div", {
                  class: "cursor-glass-background-dark"
                }, null, -1)),
                t("div", Z, [
                  i(M, {
                    name: "reveal-y"
                  }, {
                    default: B(() => [
                      (y(), g("span", {
                        key: e(n).text,
                        class: "cursor-text",
                        innerHTML: e(n).text
                      }, null, 8, ee))
                    ]),
                    _: 1
                  })
                ]),
                t("div", se, [
                  i(M, {
                    name: "reveal-y"
                  }, {
                    default: B(() => [
                      e(h) ? (y(), g("div", {
                        key: e(h),
                        class: "cursor-icon__wrapper"
                      }, [
                        t("div", {
                          class: f([
                            "cursor-icon",
                            `icon-${e(h)}`
                          ])
                        }, [
                          t("span", te, [
                            i(e(m))
                          ]),
                          t("span", re, [
                            i(e(m))
                          ])
                        ], 2),
                        t("div", {
                          class: f([
                            "cursor-icon",
                            "vertical",
                            `icon-${e(h)}`
                          ])
                        }, [
                          t("span", ae, [
                            i(e(m))
                          ]),
                          t("span", oe, [
                            i(e(m))
                          ])
                        ], 2)
                      ])) : G("", true)
                    ]),
                    _: 1
                  })
                ])
              ])
            ])
          ])
        ], 2),
        t("div", {
          ref_key: "dotCursor",
          ref: x,
          class: f([
            "dot-cursor",
            [
              `theme-${e(n).theme}`,
              {
                "has-body-cursor": e(n).cssBodyCursor
              },
              {
                disabled: !e(w)
              }
            ]
          ])
        }, null, 2)
      ], 64));
    }
  });
  ie = Y(ne, [
    [
      "__scopeId",
      "data-v-b66f1503"
    ]
  ]);
});
export {
  __tla,
  ie as default
};
