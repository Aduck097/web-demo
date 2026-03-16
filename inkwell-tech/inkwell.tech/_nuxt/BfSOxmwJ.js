import { cA as s, cq as t } from "#entry";
try {
  (function() {
    var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "50ad15db-7cfe-4862-9ce9-bbb6777aa70a", e._sentryDebugIdIdentifier = "sentry-dbid-50ad15db-7cfe-4862-9ce9-bbb6777aa70a");
  })();
} catch {
}
const d = (e) => {
  const { createState: n } = s();
  t(() => {
    n(e);
  });
};
export {
  d as u
};
