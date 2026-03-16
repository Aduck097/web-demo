import { cy as n, cz as s } from "#entry";
try {
  (function() {
    var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, d = new e.Error().stack;
    d && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[d] = "dd6e857d-8d9f-4799-b058-437823d4786c", e._sentryDebugIdIdentifier = "sentry-dbid-dd6e857d-8d9f-4799-b058-437823d4786c");
  })();
} catch {
}
var r = n.registerPlugin(s) || n;
r.core.Tween;
export {
  r as g
};
