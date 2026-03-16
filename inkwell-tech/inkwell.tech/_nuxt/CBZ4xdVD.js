import { bH as s, bI as u, bG as i } from "#entry";
import { u as l } from "./Bm_xHAYC.js";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let y;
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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b13917a5-4d84-42a4-b09d-861348d7638f", e._sentryDebugIdIdentifier = "sentry-dbid-b13917a5-4d84-42a4-b09d-861348d7638f");
    })();
  } catch {
  }
  y = s(async (e) => {
    let n, t;
    if (e.path === "/admin/login") return;
    const { isAuthenticated: d, hasAnyRole: r, keycloak: o } = l();
    if (o && ([n, t] = u(() => new Promise((a) => setTimeout(a, 200))), await n, t()), !d.value) return i(`/admin/login?redirect=${encodeURIComponent(e.fullPath)}`);
    if (!r([
      "website-admin:write",
      "website-admin:read"
    ])) return i(`/admin/login?error=AccessDenied&redirect=${encodeURIComponent(e.fullPath)}`);
  });
});
export {
  __tla,
  y as default
};
