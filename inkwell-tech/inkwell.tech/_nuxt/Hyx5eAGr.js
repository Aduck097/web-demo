import { cu as a, b1 as r, b2 as s } from "#entry";
try {
  (function() {
    var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, u = new e.Error().stack;
    u && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[u] = "cdd1e79c-28c5-4f10-9e8f-8e046d220d94", e._sentryDebugIdIdentifier = "sentry-dbid-cdd1e79c-28c5-4f10-9e8f-8e046d220d94");
  })();
} catch {
}
const v = ({ target: e = r(0), damped: u = r(0), velocity: l = r(0), damping: f = r(0.5), stiffness: n = r(50), useCriticalDamping: b = false } = {}) => {
  e = a(e), u = a(u), l = a(l), f = a(f), n = a(n);
  const o = r(0);
  return b && (f.value = 2 * Math.sqrt(n.value)), s(({ delta: d }) => {
    o.value = (e.value - u.value) * n.value, o.value -= l.value * f.value, l.value += o.value * d * 1e-3, u.value += l.value * d * 1e-3;
  }), { target: e, damped: u, velocity: l, stiffness: n };
};
export {
  v as u
};
