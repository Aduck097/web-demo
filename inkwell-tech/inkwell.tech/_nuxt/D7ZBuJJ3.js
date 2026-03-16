import { bV as i } from "#entry";
try {
  (function() {
    var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, s = new e.Error().stack;
    s && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[s] = "a970fb15-616f-4746-bf15-65adde653a5b", e._sentryDebugIdIdentifier = "sentry-dbid-a970fb15-616f-4746-bf15-65adde653a5b");
  })();
} catch {
}
const a = i("legalStore", { state: () => ({ termsIsVisible: false, privacyIsVisible: false }), actions: { setTermsVisible(e) {
  this.termsIsVisible = e;
}, setPrivacyVisible(e) {
  this.privacyIsVisible = e;
} } });
export {
  a as u
};
