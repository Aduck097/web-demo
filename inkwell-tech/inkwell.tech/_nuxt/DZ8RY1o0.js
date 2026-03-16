import { _ as L, __tla as __tla_0 } from "./hyqPh8XL.js";
import { aN as T, be as R, b1 as v, aY as z, aT as B, bt as k, bG as b, b9 as H, aG as c, aI as n, bi as p, aV as a, bc as M, aJ as N, aM as y, aK as Y, aL as $, aH as l, aE as K } from "#entry";
import { u as A } from "./Bm_xHAYC.js";
import { __tla as __tla_1 } from "./sYxBKqAa.js";
let Z;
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
      var r = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, o = new r.Error().stack;
      o && (r._sentryDebugIds = r._sentryDebugIds || {}, r._sentryDebugIds[o] = "38c635f7-1ba8-439c-aeaf-673ad9b4eb5c", r._sentryDebugIdIdentifier = "sentry-dbid-38c635f7-1ba8-439c-aeaf-673ad9b4eb5c");
    })();
  } catch {
  }
  let S, E, G, U, J, O, j;
  S = globalThis.setInterval;
  E = {
    class: "login-container"
  };
  G = {
    class: "login-card"
  };
  U = {
    key: 0,
    class: "info-message"
  };
  J = {
    key: 2,
    class: "info-message"
  };
  O = {
    key: 3,
    class: "info-message"
  };
  j = T({
    __name: "login",
    setup(r) {
      const { isAuthenticated: o, login: P, hasAnyRole: q, keycloak: _ } = A(), s = R(), d = v(false), u = v(""), f = v(false), g = v(true), h = v(false), x = z(() => {
        if (typeof window > "u") return false;
        const t = window.location.hash;
        return t.includes("code=") && t.includes("state=");
      });
      B(async () => {
        if (x.value) {
          h.value = true, await k(), await new Promise((m) => setTimeout(m, 300));
          let t = 0;
          const e = 30, i = S(() => {
            t++, (_.authenticated && _.tokenParsed || t >= e) && (clearInterval(i), h.value = false, k(() => {
              const w = s.query.redirect || "/admin/team";
              b(w, {
                replace: true
              });
            }));
          }, 100);
        } else await k(), C();
      });
      function C() {
        if (s.query.error === "AccessDenied") d.value = true, f.value = true, u.value = "Access denied. You do not have the required permissions to access this page. Please contact an administrator if you need access.", o.value && (g.value = false);
        else if (s.query.error) d.value = true, u.value = "An error occurred during sign in. Please try again.";
        else if (o.value && !q([
          "website-admin:write",
          "website-admin:read"
        ])) {
          d.value = true, f.value = true, u.value = "Access denied. You do not have the required permissions to access this page. Please contact an administrator if you need access.", g.value = false;
          const i = s.query.redirect ? `&redirect=${encodeURIComponent(s.query.redirect)}` : "";
          b(`/admin/login?error=AccessDenied${i}`, {
            replace: true
          });
        }
      }
      H([
        o,
        () => s.query.error,
        h,
        () => s.query.redirect
      ], ([t, e, i, m]) => {
        if (!(i || e === "AccessDenied")) if (t && m) if (q([
          "website-admin:write",
          "website-admin:read"
        ])) {
          const D = s.query.redirect;
          b(D, {
            replace: true
          });
        } else d.value = true, f.value = true, u.value = "Access denied. You do not have the required permissions to access this page. Please contact an administrator if you need access.", g.value = false;
        else t && !m && (g.value = false);
      }, {
        immediate: false
      });
      async function I() {
        try {
          if (o.value) {
            const w = s.query.redirect || "/admin/team";
            b(w);
            return;
          }
          const t = s.query.redirect, e = t ? `?redirect=${encodeURIComponent(t)}` : "", i = `${window.location.origin}/admin/login${e}`;
          await P({
            redirectUri: i
          });
        } catch {
          d.value = true, u.value = "An error occurred during sign in. Please try again.";
        }
      }
      async function V() {
        const { logout: t } = A();
        await t();
      }
      return (t, e) => {
        const i = L;
        return l(), c("div", E, [
          n("div", G, [
            e[7] || (e[7] = n("h1", null, "Admin Login", -1)),
            e[8] || (e[8] = n("p", {
              class: "login-description"
            }, "Sign in with your Keycloak account to access the admin panel", -1)),
            a(h) ? (l(), c("div", U, [
              ...e[0] || (e[0] = [
                n("p", null, "Processing authentication...", -1)
              ])
            ])) : p("", true),
            a(d) ? (l(), c("div", {
              key: 1,
              class: M([
                "error-message",
                {
                  "error-access-denied": a(f)
                }
              ])
            }, [
              n("p", null, N(a(u)), 1)
            ], 2)) : p("", true),
            a(f) && a(o) ? (l(), c("div", J, [
              ...e[1] || (e[1] = [
                n("p", null, " You are logged in, but you don't have permission to access the admin panel. Please log out and contact an administrator if you need access. ", -1)
              ])
            ])) : a(o) && !a(s).query.redirect ? (l(), c("div", O, [
              n("p", null, [
                e[3] || (e[3] = y("You are already logged in. ", -1)),
                Y(i, {
                  to: "/admin/team",
                  class: "link"
                }, {
                  default: $(() => [
                    ...e[2] || (e[2] = [
                      y("Go to admin panel", -1)
                    ])
                  ]),
                  _: 1
                }),
                e[4] || (e[4] = y(" or log out to use a different account.", -1))
              ])
            ])) : p("", true),
            a(g) ? (l(), c("button", {
              key: 4,
              class: "btn-login",
              onClick: I
            }, [
              ...e[5] || (e[5] = [
                n("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 24 24",
                  width: "24",
                  height: "24",
                  fill: "currentColor"
                }, [
                  n("path", {
                    d: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
                  })
                ], -1),
                y(" Sign in with Keycloak ", -1)
              ])
            ])) : p("", true),
            a(f) && a(o) ? (l(), c("button", {
              key: 5,
              class: "btn-logout",
              onClick: V
            }, [
              ...e[6] || (e[6] = [
                n("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 24 24",
                  width: "24",
                  height: "24",
                  fill: "currentColor"
                }, [
                  n("path", {
                    d: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"
                  })
                ], -1),
                y(" Log Out ", -1)
              ])
            ])) : p("", true)
          ])
        ]);
      };
    }
  });
  Z = K(j, [
    [
      "__scopeId",
      "data-v-43e78747"
    ]
  ]);
});
export {
  __tla,
  Z as default
};
