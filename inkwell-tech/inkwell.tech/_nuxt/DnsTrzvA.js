import { aN as o, bW as d, bX as r } from "#entry";
import { _ as t, __tla as __tla_0 } from "./hyqPh8XL.js";
import { __tla as __tla_1 } from "./sYxBKqAa.js";
let i;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, n = new e.Error().stack;
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9ee227f4-7123-41fd-aca2-c3bf58cb79dc", e._sentryDebugIdIdentifier = "sentry-dbid-9ee227f4-7123-41fd-aca2-c3bf58cb79dc");
    })();
  } catch {
  }
  i = o((e) => () => d({
    render: r(e.template),
    components: {
      NuxtLink: t,
      Link: t
    }
  }), {
    props: [
      "template"
    ]
  });
});
export {
  __tla,
  i as default
};
