import { bJ as k, aY as n } from "#entry";
try {
  (function() {
    var t = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, e = new t.Error().stack;
    e && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[e] = "d878da50-bc41-49f4-afb3-2fb2cdf8f6b2", t._sentryDebugIdIdentifier = "sentry-dbid-d878da50-bc41-49f4-afb3-2fb2cdf8f6b2");
  })();
} catch {
}
function b() {
  const e = k().$keycloak;
  if (!e) return { keycloak: { authenticated: false, token: void 0, idTokenParsed: null, tokenParsed: null, login: async () => {
  }, logout: async () => {
  } }, isAuthenticated: n(() => false), token: n(() => {
  }), user: n(() => ({})), roles: n(() => []), hasRole: () => false, hasAnyRole: () => false, login: async () => {
  }, logout: async () => {
  } };
  const a = n(() => e ? e.authenticated ?? false : false), s = n(() => {
    if (e) return e.token;
  }), i = n(() => e ? e.idTokenParsed || e.tokenParsed || {} : {}), r = n(() => {
    var _a, _b;
    return !e || !e.tokenParsed ? [] : ((_b = (_a = e.tokenParsed.resource_access) == null ? void 0 : _a["inkwell-website-admin"]) == null ? void 0 : _b.roles) || [];
  });
  function l(o) {
    return r.value.includes(o);
  }
  function u(o) {
    return o.some((f) => r.value.includes(f));
  }
  async function c(o) {
    e && await e.login({ redirectUri: (o == null ? void 0 : o.redirectUri) || window.location.href });
  }
  async function d() {
    e && await e.logout({ redirectUri: `${window.location.origin}/` });
  }
  return { keycloak: e, isAuthenticated: a, token: s, user: i, roles: r, hasRole: l, hasAnyRole: u, login: c, logout: d };
}
export {
  b as u
};
