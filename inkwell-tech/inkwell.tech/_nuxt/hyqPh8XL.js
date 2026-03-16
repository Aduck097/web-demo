import { aN as T, bY as w, bO as O, b1 as I, bJ as C, aT as j, bZ as B, b_ as N, bg as D, b$ as E, bW as _, bU as q, c0 as A, c1 as U, aY as g, bR as F, bG as H, c2 as V } from "#entry";
import { c as W, h as L, j as z, n as M, o as $, __tla as __tla_0 } from "./sYxBKqAa.js";
let ee;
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
      var t = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, u = new t.Error().stack;
      u && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[u] = "547904c9-fce6-4e53-801f-e8dac00d3d43", t._sentryDebugIdIdentifier = "sentry-dbid-547904c9-fce6-4e53-801f-e8dac00d3d43");
    })();
  } catch {
  }
  const G = (...t) => t.find((u) => u !== void 0);
  function Y(t) {
    const u = t.componentName || "NuxtLink";
    function v(e) {
      return typeof e == "string" && e.startsWith("#");
    }
    function S(e, i, f) {
      const n = f ?? t.trailingSlash;
      if (!e || n !== "append" && n !== "remove") return e;
      if (typeof e == "string") return R(e, n);
      const l = "path" in e && e.path !== void 0 ? e.path : i(e).path;
      return {
        ...e,
        name: void 0,
        path: R(l, n)
      };
    }
    function k(e) {
      const i = w(), f = F(), n = g(() => !!e.target && e.target !== "_self"), l = g(() => {
        const s = e.to || e.href || "";
        return typeof s == "string" && L(s, {
          acceptRelative: true
        });
      }), y = q("RouterLink"), h = y && typeof y != "string" ? y.useLink : void 0, c = g(() => {
        if (e.external) return true;
        const s = e.to || e.href || "";
        return typeof s == "object" ? false : s === "" || l.value;
      }), r = g(() => {
        const s = e.to || e.href || "";
        return c.value ? s : S(s, i.resolve, e.trailingSlash);
      }), b = c.value ? void 0 : h == null ? void 0 : h({
        ...e,
        to: r
      }), p = g(() => {
        var _a;
        const s = e.trailingSlash ?? t.trailingSlash;
        if (!r.value || l.value || v(r.value)) return r.value;
        if (c.value) {
          const m = typeof r.value == "object" && "path" in r.value ? A(r.value) : r.value, x = typeof m == "object" ? i.resolve(m).href : m;
          return R(x, s);
        }
        return typeof r.value == "object" ? ((_a = i.resolve(r.value)) == null ? void 0 : _a.href) ?? null : R(z(f.app.baseURL, r.value), s);
      });
      return {
        to: r,
        hasTarget: n,
        isAbsoluteUrl: l,
        isExternal: c,
        href: p,
        isActive: (b == null ? void 0 : b.isActive) ?? g(() => r.value === i.currentRoute.value.path),
        isExactActive: (b == null ? void 0 : b.isExactActive) ?? g(() => r.value === i.currentRoute.value.path),
        route: (b == null ? void 0 : b.route) ?? g(() => i.resolve(r.value)),
        async navigate(s) {
          await H(p.value, {
            replace: e.replace,
            external: c.value || n.value
          });
        }
      };
    }
    return T({
      name: u,
      props: {
        to: {
          type: [
            String,
            Object
          ],
          default: void 0,
          required: false
        },
        href: {
          type: [
            String,
            Object
          ],
          default: void 0,
          required: false
        },
        target: {
          type: String,
          default: void 0,
          required: false
        },
        rel: {
          type: String,
          default: void 0,
          required: false
        },
        noRel: {
          type: Boolean,
          default: void 0,
          required: false
        },
        prefetch: {
          type: Boolean,
          default: void 0,
          required: false
        },
        prefetchOn: {
          type: [
            String,
            Object
          ],
          default: void 0,
          required: false
        },
        noPrefetch: {
          type: Boolean,
          default: void 0,
          required: false
        },
        activeClass: {
          type: String,
          default: void 0,
          required: false
        },
        exactActiveClass: {
          type: String,
          default: void 0,
          required: false
        },
        prefetchedClass: {
          type: String,
          default: void 0,
          required: false
        },
        replace: {
          type: Boolean,
          default: void 0,
          required: false
        },
        ariaCurrentValue: {
          type: String,
          default: void 0,
          required: false
        },
        external: {
          type: Boolean,
          default: void 0,
          required: false
        },
        custom: {
          type: Boolean,
          default: void 0,
          required: false
        },
        trailingSlash: {
          type: String,
          default: void 0,
          required: false
        }
      },
      useLink: k,
      setup(e, { slots: i }) {
        const f = w(), { to: n, href: l, navigate: y, isExternal: h, hasTarget: c, isAbsoluteUrl: r } = k(e), b = O(false), p = I(null), s = (o) => {
          var _a;
          p.value = e.custom ? (_a = o == null ? void 0 : o.$el) == null ? void 0 : _a.nextElementSibling : o == null ? void 0 : o.$el;
        };
        function m(o) {
          var _a, _b;
          return !b.value && (typeof e.prefetchOn == "string" ? e.prefetchOn === o : ((_a = e.prefetchOn) == null ? void 0 : _a[o]) ?? ((_b = t.prefetchOn) == null ? void 0 : _b[o])) && (e.prefetch ?? t.prefetch) !== false && e.noPrefetch !== true && e.target !== "_blank" && !Z();
        }
        async function x(o = C()) {
          if (b.value) return;
          b.value = true;
          const d = typeof n.value == "string" ? n.value : h.value ? A(n.value) : f.resolve(n.value).fullPath, a = h.value ? new URL(d, window.location.href).href : d;
          await Promise.all([
            o.hooks.callHook("link:prefetch", a).catch(() => {
            }),
            !h.value && !c.value && U(n.value, f).catch(() => {
            })
          ]);
        }
        if (m("visibility")) {
          const o = C();
          let d, a = null;
          j(() => {
            const P = J();
            B(() => {
              d = N(() => {
                var _a;
                ((_a = p == null ? void 0 : p.value) == null ? void 0 : _a.tagName) && (a = P.observe(p.value, async () => {
                  a == null ? void 0 : a(), a = null, await x(o);
                }));
              });
            });
          }), D(() => {
            d && E(d), a == null ? void 0 : a(), a = null;
          });
        }
        return () => {
          var _a;
          if (!h.value && !c.value && !v(n.value)) {
            const a = {
              ref: s,
              to: n.value,
              activeClass: e.activeClass || t.activeClass,
              exactActiveClass: e.exactActiveClass || t.exactActiveClass,
              replace: e.replace,
              ariaCurrentValue: e.ariaCurrentValue,
              custom: e.custom
            };
            return e.custom || (m("interaction") && (a.onPointerenter = x.bind(null, void 0), a.onFocus = x.bind(null, void 0)), b.value && (a.class = e.prefetchedClass || t.prefetchedClass), a.rel = e.rel || void 0), _(q("RouterLink"), a, i.default);
          }
          const o = e.target || null, d = G(e.noRel ? "" : e.rel, t.externalRelAttribute, r.value || c.value ? "noopener noreferrer" : "") || null;
          return e.custom ? i.default ? i.default({
            href: l.value,
            navigate: y,
            prefetch: x,
            get route() {
              if (!l.value) return;
              const a = new URL(l.value, window.location.href);
              return {
                path: a.pathname,
                fullPath: a.pathname,
                get query() {
                  return W(a.search);
                },
                hash: a.hash,
                params: {},
                name: void 0,
                matched: [],
                redirectedFrom: void 0,
                meta: {},
                href: l.value
              };
            },
            rel: d,
            target: o,
            isExternal: h.value || c.value,
            isActive: false,
            isExactActive: false
          }) : null : _("a", {
            ref: p,
            href: l.value || null,
            rel: d,
            target: o,
            onClick: (a) => {
              if (!(h.value || c.value)) return a.preventDefault(), e.replace ? f.replace(l.value) : f.push(l.value);
            }
          }, (_a = i.default) == null ? void 0 : _a.call(i));
        };
      }
    });
  }
  ee = Y(V);
  function R(t, u) {
    const v = u === "append" ? M : $;
    return L(t) && !t.startsWith("http") ? t : v(t, true);
  }
  function J() {
    const t = C();
    if (t._observer) return t._observer;
    let u = null;
    const v = /* @__PURE__ */ new Map(), S = (e, i) => (u || (u = new IntersectionObserver((f) => {
      for (const n of f) {
        const l = v.get(n.target);
        (n.isIntersecting || n.intersectionRatio > 0) && l && l();
      }
    })), v.set(e, i), u.observe(e), () => {
      v.delete(e), u == null ? void 0 : u.unobserve(e), v.size === 0 && (u == null ? void 0 : u.disconnect(), u = null);
    });
    return t._observer = {
      observe: S
    };
  }
  const Q = /2g/;
  function Z() {
    const t = navigator.connection;
    return !!(t && (t.saveData || Q.test(t.effectiveType)));
  }
});
export {
  ee as _,
  __tla
};
