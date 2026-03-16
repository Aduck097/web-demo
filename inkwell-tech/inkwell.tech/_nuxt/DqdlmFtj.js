import { bN as d, bO as f, bP as p, aU as l, bb as c } from "#entry";
try {
  (function() {
    var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, t = new e.Error().stack;
    t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "77e85a27-52f7-43f6-9771-2f4b73c8f442", e._sentryDebugIdIdentifier = "sentry-dbid-77e85a27-52f7-43f6-9771-2f4b73c8f442");
  })();
} catch {
}
const u = (e) => {
  let t = e.offsetLeft, s = e.offsetTop;
  const o = e.offsetParent;
  return o && (t += o.offsetLeft, s += o.offsetTop), { offsetLeft: t, offsetTop: s };
}, h = (e, t) => {
  const s = /* @__PURE__ */ new Map();
  return e.words.forEach((o) => {
    const a = u(o), n = [...s.keys()].find((r) => Math.abs(r - a.offsetTop) <= t) || a.offsetTop;
    s.has(n) || s.set(n, []), s.get(n).push(o);
  }), [...s.values()];
}, w = (e, t = "extra-split-line") => {
  const s = document.createElement("span");
  return s.style.display = "inline-block", s.classList.add(t), e.parentNode.replaceChild(s, e), s.appendChild(e), e;
}, g = (e, t) => {
  var _a, _b;
  const s = d(e), o = f([]), a = f([]);
  if (!s) return { lines: o, linesExtraWords: a };
  const n = new p(s, { type: t ? "chars,words" : "words", tag: "span", wordsClass: "--word", charsClass: "--char" });
  return ((_a = n.words) == null ? void 0 : _a.length) && l.set(n.words, { clearProps: "all" }), ((_b = n.chars) == null ? void 0 : _b.length) && l.set(n.chars, { clearProps: "all" }), n.words.forEach((r) => {
    w(r, "extra-split-word");
  }), c(() => {
    o.value = h(n, 3), a.value = o.value.map((r) => r.map((i) => i.parentElement));
  }), { lines: o, linesExtraWords: a, split: n };
};
export {
  g as u
};
