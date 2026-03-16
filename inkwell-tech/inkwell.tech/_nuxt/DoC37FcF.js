import { aG as D, aH as S, a$ as T, aN as F, aO as x, b0 as O, b1 as q, aT as G, b2 as $, aI as h, b3 as N, b4 as X, aK as Y, aV as A, b5 as a, aE as U } from "#entry";
import { g as p } from "./Cg9jcglE.js";
import { u as V } from "./DqdlmFtj.js";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let se;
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
      var c = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, i = new c.Error().stack;
      i && (c._sentryDebugIds = c._sentryDebugIds || {}, c._sentryDebugIds[i] = "87a9ebf6-dce9-4557-9551-e46ba2c4fc87", c._sentryDebugIdIdentifier = "sentry-dbid-87a9ebf6-dce9-4557-9551-e46ba2c4fc87");
    })();
  } catch {
  }
  const H = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "97",
    height: "97",
    fill: "none",
    viewBox: "0 0 97 97"
  };
  function K(c, i) {
    return S(), D("svg", H, [
      ...i[0] || (i[0] = [
        T('<g filter="url(#a)"><mask id="c" fill="#fff"><path d="M15 48.5C15 29.999 29.999 15 48.5 15S82 29.999 82 48.5 67.001 82 48.5 82 15 67.001 15 48.5"></path></mask><path fill="#fff" fill-opacity=".12" d="M15 48.5C15 29.999 29.999 15 48.5 15S82 29.999 82 48.5 67.001 82 48.5 82 15 67.001 15 48.5"></path><path fill="url(#b)" fill-opacity=".73" d="M14 48c0-18.778 15.222-34 34-34s34 15.222 34 34v.5C82 30.55 67.001 16 48.5 16 30.55 16 16 30.55 16 48.5zm68 34H15zm-34 0c-18.778 0-34-15.222-34-34s15.222-34 34-34l.5 2C30.55 16 16 30.55 16 48.5 16 67.001 30.55 82 48.5 82zm34-67v67z" mask="url(#c)"></path></g><path stroke="#fff" stroke-linecap="square" stroke-linejoin="round" d="M52.226 4.887 48 .66l-4.226 4.227M92.227 52.452l4.226-4.226-4.226-4.227M5.226 44 1 48.225l4.226 4.226M43.774 92.226 48 96.452l4.226-4.226"></path><defs><linearGradient id="b" x1="41.169" x2="76.277" y1="82" y2="56.424" gradientUnits="userSpaceOnUse"><stop stop-color="#fff"></stop><stop offset="1" stop-color="#fff" stop-opacity=".34"></stop></linearGradient><filter id="a" width="91" height="91" x="3" y="3" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feGaussianBlur in="BackgroundImageFix" stdDeviation="6"></feGaussianBlur><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_328_20"></feComposite><feBlend in="SourceGraphic" in2="effect1_backgroundBlur_328_20" result="shape"></feBlend></filter></defs>', 3)
      ])
    ]);
  }
  let R, j, W, J, P;
  R = {
    render: K
  };
  j = {
    class: "container"
  };
  W = {
    class: "dalles"
  };
  J = {
    class: "cursor-inner"
  };
  P = F({
    __name: "test",
    setup(c) {
      const i = x("cursor"), g = x("cursorOuter"), I = x("cursorInner"), { mouse: d } = O(), B = x("active"), w = x("dalle");
      q("initial"), G(() => {
        p.set([
          ".cursor__wrapper",
          ".preloader__wrapper"
        ], {
          display: "none"
        }), C();
        let u = 0, s = 0, v = 0, m = 0, _ = false;
        const b = 100;
        let l = 0, o = 0;
        window.addEventListener("mousedown", (e) => {
          _ = true, l = e.clientX, o = e.clientY, g.value && p.to(g.value.$el, {
            scale: 1.2,
            duration: 1.3
          });
        });
        let M = null;
        window.addEventListener("mousemove", (e) => {
          var _a;
          if (!_) return;
          const t = e.clientX - l, n = e.clientY - o;
          if (Math.abs(t) < b && Math.abs(n) < b) return;
          let f = "", r = "";
          Math.abs(t) > b && (f = t > 0 ? "right" : "left"), Math.abs(n) > b && (r = n > 0 ? "bottom" : "top");
          const y = `${r || "null"}-${f || "null"}`, k = {
            "top-left": 0,
            "top-null": 1,
            "top-right": 2,
            "null-left": 3,
            "null-null": 4,
            "null-right": 5,
            "bottom-left": 6,
            "bottom-null": 7,
            "bottom-right": 8
          }[y];
          if (k !== M) {
            M !== null && ((_a = document.querySelectorAll(".grid-item")[M]) == null ? void 0 : _a.classList.remove("highlight"));
            const z = document.querySelectorAll(".grid-item")[k];
            z && z.classList.add("highlight"), M = k, p.to(w.value, {
              opacity: 0
            }), p.to(w.value[k], {
              opacity: 1
            });
          }
        }), window.addEventListener("mouseup", () => {
          p.to(w.value, {
            opacity: 0
          }), _ = false, l = 0, o = 0, g.value && (p.to(g.value.$el, {
            scale: 1,
            duration: 1.3
          }), p.to(B.value, {
            x: 0,
            y: 0,
            duration: 2,
            ease: "power2.out"
          }));
        });
        function L(e, t, n) {
          if (E([
            e,
            t
          ], [
            l,
            o
          ]) <= n) return {
            x: e,
            y: t
          };
          {
            e = e - l, t = t - o;
            const r = Math.atan2(t, e);
            return {
              x: Math.cos(r) * n + l,
              y: Math.sin(r) * n + o
            };
          }
        }
        function E(e, t) {
          const n = e[0], f = e[1], r = t[0], y = t[1];
          return Math.sqrt(Math.pow(n - r, 2) + Math.pow(f - y, 2));
        }
        $(({ delta: e }) => {
          if (i.value) {
            if (!_) u = a.Damp(u, d.value.x, 6e-3, e), s = a.Damp(s, d.value.y, 6e-3, e), a.T(i.value, u, s, "px"), v = a.Damp(v, d.value.x, 9e-3, e), m = a.Damp(m, d.value.y, 9e-3, e), a.T(I.value, v, m, "px");
            else {
              u = a.Damp(u, l, 6e-3, e), s = a.Damp(s, o, 6e-3, e), a.T(i.value, u, s, "px");
              const t = Math.abs(d.value.x - l), n = Math.abs(d.value.y - o), f = L(d.value.x, d.value.y, 40), r = a.Lerp(l, f.x, Math.sqrt(Math.min(1, Math.max(0, t * 1e-3)), 4)), y = a.Lerp(o, f.y, Math.sqrt(Math.min(1, Math.max(0, n * 1e-3)), 4));
              v = a.Damp(v, r, 8, e / 1e3), m = a.Damp(m, y, 8, e / 1e3);
            }
            a.T(I.value, v, m, "px");
          }
        });
      });
      const C = () => {
        document.querySelectorAll(".content-text").forEach((s) => {
          V(s, true);
        });
      };
      return (u, s) => (S(), D("div", j, [
        h("div", W, [
          (S(), D(N, null, X(9, (v) => h("div", {
            ref_for: true,
            ref_key: "dalle",
            ref: w,
            key: v,
            class: "dalle"
          })), 64))
        ]),
        s[0] || (s[0] = T('<div class="overlay" data-v-342667cc><div class="overlay-word top" data-v-342667cc>Complex</div><div class="overlay-word right" data-v-342667cc>Technical</div><div class="overlay-word bottom" data-v-342667cc>Simple</div><div class="overlay-word left" data-v-342667cc>Educational</div><div class="grid-lines" data-v-342667cc><div class="line line-horizontal lh1" data-v-342667cc></div><div class="line line-horizontal lh2" data-v-342667cc></div><div class="line line-vertical lv1" data-v-342667cc></div><div class="line line-vertical lv2" data-v-342667cc></div></div></div>', 1)),
        h("div", {
          ref_key: "active",
          ref: B,
          "data-tone": "initial",
          class: "active content-item initial"
        }, null, 512),
        s[1] || (s[1] = T('<div data-tone="educational" class="content-item educational" data-v-342667cc></div><div data-tone="complex" class="content-item complex" data-v-342667cc></div><div data-tone="technical" class="content-item technical" data-v-342667cc></div><div data-tone="simple" class="content-item simple" data-v-342667cc></div><div class="content" data-v-342667cc><p data-tone="initial" class="content-text active" data-v-342667cc> Inkwell is the Intelligence Layer\u2122\uFE0F that optimizes processes, reduces costs and fuels creativity. </p><p data-tone="educational" class="content-text" data-v-342667cc> Inkwell is an intelligent solution that optimizes processes, reduces costs, and fosters creativity. </p><p data-tone="complex" class="content-text" data-v-342667cc> Inkwell is an advanced intelligence layer that streamlines processes, reduces costs, and unlocks creativity. </p><p data-tone="technical" class="content-text" data-v-342667cc> Inkwell is an advanced intelligence framework optimizing workflows, reducing costs, and driving innovation. </p><p data-tone="simple" class="content-text" data-v-342667cc>Inkwell is a smart system that improves workflows, cuts costs, and boosts creativity.</p></div>', 5)),
        h("div", {
          ref_key: "cursor",
          ref: i,
          class: "cursor"
        }, [
          Y(A(R), {
            ref_key: "cursorOuter",
            ref: g,
            class: "cursor-outer"
          }, null, 512)
        ], 512),
        h("div", J, [
          h("div", {
            ref_key: "cursorInner",
            ref: I,
            class: "cursor-inner"
          }, null, 512)
        ])
      ]));
    }
  });
  se = U(P, [
    [
      "__scopeId",
      "data-v-342667cc"
    ]
  ]);
});
export {
  __tla,
  se as default
};
