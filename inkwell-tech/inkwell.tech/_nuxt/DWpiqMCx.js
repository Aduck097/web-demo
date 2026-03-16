import I, { __tla as __tla_0 } from "./CGcsYm2W.js";
import { aN as d, aQ as g, aY as S, b9 as C, bj as k, bk as E, aG as h, aH as u, br as b, aI as e, bL as y, aE as M, bh as f, aL as c, aM as l, aT as P, aK as p, bl as L, bq as W, aV as v } from "#entry";
import { u as V } from "./BfSOxmwJ.js";
import { u as m } from "./D7ZBuJJ3.js";
import "./Al4IvajU.js";
import { __tla as __tla_1 } from "./sYxBKqAa.js";
let K;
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
      var t = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, n = new t.Error().stack;
      n && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[n] = "d148ca2c-58d3-4aa6-aec1-ba8a5dabf75a", t._sentryDebugIdIdentifier = "sentry-dbid-d148ca2c-58d3-4aa6-aec1-ba8a5dabf75a");
    })();
  } catch {
  }
  let x, R, $, _, O, B, A, D, Y, q, N, F;
  x = {
    class: "scroller"
  };
  R = {
    class: "scroll-content"
  };
  $ = d({
    __name: "LegalModal",
    props: {
      visible: {
        type: Boolean
      }
    },
    setup(t) {
      const n = t, s = g(), a = S(() => n.visible);
      return V({
        active: a,
        mode: "default",
        theme: "default"
      }), C(() => n.visible, (i) => {
        i ? s.stop() : s.start();
      }), (i, o) => k((u(), h("div", {
        class: "modal-wrapper",
        "data-lenis-prevent": "",
        onClick: o[0] || (o[0] = b(() => {
        }, [
          "stop",
          "prevent"
        ]))
      }, [
        e("div", x, [
          e("div", R, [
            y(i.$slots, "default", {}, void 0, true)
          ])
        ]),
        y(i.$slots, "outside", {}, void 0, true)
      ], 512)), [
        [
          E,
          n.visible
        ]
      ]);
    }
  });
  _ = M($, [
    [
      "__scopeId",
      "data-v-8fbc0fcd"
    ]
  ]);
  O = {
    class: "legal-bar bar-top"
  };
  B = {
    ref: "page",
    class: "page-legal"
  };
  A = {
    ref: "legalContent",
    class: "legal-content"
  };
  D = d({
    __name: "TermsOfServiceModal",
    props: {
      visible: {
        type: Boolean
      }
    },
    setup(t) {
      const n = t, s = m(), a = () => {
        s.setTermsVisible(false);
      };
      return (i, o) => {
        const r = _;
        return u(), f(r, {
          visible: n.visible
        }, {
          outside: c(() => [
            e("div", O, [
              o[0] || (o[0] = e("p", null, "TERMS OF SERVICE", -1)),
              e("button", {
                class: "legal-close",
                onClick: b(a, [
                  "prevent",
                  "stop"
                ])
              }, "X CLOSE"),
              o[1] || (o[1] = e("p", null, "TERMS OF SERVICE", -1))
            ]),
            o[2] || (o[2] = e("div", {
              class: "legal-bar bar-bottom"
            }, [
              e("p", null, "TERMS OF SERVICE"),
              e("p", null, "TERMS OF SERVICE")
            ], -1))
          ]),
          default: c(() => [
            e("div", B, [
              e("div", A, [
                ...o[3] || (o[3] = [
                  e("p", null, "Effective Date: April 08, 2025", -1),
                  e("p", null, " These Terms of Service (\u201CTerms\u201D) govern your use of the website operated by Inkwell Technology Studios, Inc. (\u201CInkwell\u201D, \u201Cwe\u201D, or \u201Cour\u201D). By accessing or using our website, you agree to be bound by these Terms. ", -1),
                  e("p", null, [
                    l("1. Website Use"),
                    e("br"),
                    l("You agree to use the site only for lawful purposes and not to:")
                  ], -1),
                  e("p", null, "- Violate any laws or regulations", -1),
                  e("p", null, "- Transmit harmful or abusive content", -1),
                  e("p", null, "- Attempt to gain unauthorized access to any part of the site", -1),
                  e("p", null, [
                    l(" 2. Intellectual Property"),
                    e("br"),
                    l("All content on this site (text, code, graphics, logos, etc.) is the property of Inkwell or its licensors and protected by applicable laws. You may not reproduce or distribute without written permission. ")
                  ], -1),
                  e("p", null, [
                    l(" 3. Disclaimer"),
                    e("br"),
                    l("This website is provided \u201Cas is\u201D without warranties of any kind. We do not guarantee the accuracy or reliability of any content. ")
                  ], -1),
                  e("p", null, [
                    l(" 4. Limitation of Liability"),
                    e("br"),
                    l("To the fullest extent permitted by law, Inkwell is not liable for any damages arising out of your use of the site. ")
                  ], -1),
                  e("p", null, [
                    l("5. Links to Other Sites"),
                    e("br"),
                    l("We may link to third-party websites. We are not responsible for their content or practices.")
                  ], -1),
                  e("p", null, [
                    l("6. Changes to These Terms"),
                    e("br"),
                    l("We may update these Terms at any time. Continued use of the site indicates acceptance of the changes.")
                  ], -1),
                  e("p", null, [
                    l("7. Governing Law"),
                    e("br"),
                    l("These Terms are governed by the laws of the State of California, without regard to conflict of law principles.")
                  ], -1),
                  e("p", null, [
                    l("8. Contact"),
                    e("br"),
                    l("Inkwell Technology Studios, Inc.")
                  ], -1),
                  e("p", null, "4205 Santa Monica Blvd", -1),
                  e("p", null, "Los Angeles, CA 90029", -1),
                  e("p", null, "Email: hi@inkwell.tech", -1)
                ])
              ], 512)
            ], 512)
          ]),
          _: 1
        }, 8, [
          "visible"
        ]);
      };
    }
  });
  Y = {
    class: "legal-bar bar-top"
  };
  q = {
    ref: "page",
    class: "page-legal"
  };
  N = {
    ref: "legalContent",
    class: "legal-content"
  };
  F = d({
    __name: "PrivacyPolicyModal",
    props: {
      visible: {
        type: Boolean
      }
    },
    setup(t) {
      const n = t, s = m(), a = () => {
        s.setPrivacyVisible(false);
      };
      return (i, o) => {
        const r = _;
        return u(), f(r, {
          visible: n.visible
        }, {
          outside: c(() => [
            e("div", Y, [
              o[0] || (o[0] = e("p", null, "Privacy Policy", -1)),
              e("button", {
                class: "legal-close",
                onClick: b(a, [
                  "prevent",
                  "stop"
                ])
              }, "X CLOSE"),
              o[1] || (o[1] = e("p", null, "Privacy Policy", -1))
            ]),
            o[2] || (o[2] = e("div", {
              class: "legal-bar bar-bottom"
            }, [
              e("p", null, "Privacy Policy"),
              e("p", null, "Privacy Policy")
            ], -1))
          ]),
          default: c(() => [
            e("div", q, [
              e("div", N, [
                ...o[3] || (o[3] = [
                  e("p", null, "Effective Date: April 08, 2025", -1),
                  e("p", null, " Inkwell Technology Studios, Inc. (\u201CInkwell\u201D, \u201Cwe\u201D, \u201Cus\u201D, or \u201Cour\u201D) values your privacy. This Privacy Policy explains how we collect, use, and disclose your information when you visit our website or interact with us online. ", -1),
                  e("p", null, "1. Information We Collect", -1),
                  e("p", null, "When you submit a form or contact us, we may collect:", -1),
                  e("p", null, "- Name", -1),
                  e("p", null, "- Email address", -1),
                  e("p", null, "- Company or affiliation", -1),
                  e("p", null, "- Any message or inquiry you send", -1),
                  e("p", null, " We may also collect non-personally identifiable information like browser type, IP address, and pages visited, through cookies or analytics tools. ", -1),
                  e("p", null, "2. How We Use Your Information", -1),
                  e("p", null, "We use your information to:", -1),
                  e("p", null, "- Respond to your inquiries", -1),
                  e("p", null, "- Improve our services and website", -1),
                  e("p", null, "- Send occasional updates (if you opt-in)", -1),
                  e("p", null, "3. How We Share Information", -1),
                  e("p", null, " We do not sell your personal information. We may share it with trusted service providers (e.g. web hosting, analytics platforms) under confidentiality agreements. ", -1),
                  e("p", null, "4. Your Rights", -1),
                  e("p", null, "You may:", -1),
                  e("p", null, "- Request access to your data", -1),
                  e("p", null, "- Request deletion of your data", -1),
                  e("p", null, "- Opt out of any communications at any time", -1),
                  e("p", null, "To exercise your rights, email us at [your email].", -1),
                  e("p", null, "5. Data Security", -1),
                  e("p", null, "We implement reasonable technical and organizational safeguards to protect your data.", -1),
                  e("p", null, "6. Changes to This Policy", -1),
                  e("p", null, "We may update this policy and will notify you by updating the effective date above.", -1),
                  e("p", null, "7. Contact", -1),
                  e("p", null, "Inkwell Technology Studios, Inc.", -1),
                  e("p", null, "4205 Santa Monica Blvd", -1),
                  e("p", null, "Los Angeles, CA 90029", -1),
                  e("p", null, "Email: hi@inkwell.tech", -1)
                ])
              ], 512)
            ], 512)
          ]),
          _: 1
        }, 8, [
          "visible"
        ]);
      };
    }
  });
  K = d({
    __name: "default",
    setup(t) {
      const n = m(), s = g();
      return P(() => {
        s.scrollTo(0, {
          immediate: true
        }), s.stop();
      }), (a, i) => {
        const o = I, r = D, w = F, T = W;
        return u(), h("div", null, [
          (u(), f(L, {
            to: "body"
          }, [
            p(T, null, {
              default: c(() => [
                p(o),
                p(r, {
                  visible: v(n).termsIsVisible
                }, null, 8, [
                  "visible"
                ]),
                p(w, {
                  visible: v(n).privacyIsVisible
                }, null, 8, [
                  "visible"
                ])
              ]),
              _: 1
            })
          ])),
          e("main", null, [
            y(a.$slots, "default")
          ])
        ]);
      };
    }
  });
});
export {
  __tla,
  K as default
};
