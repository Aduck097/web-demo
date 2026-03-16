import { aN as le, b1 as u, aY as O, aT as ne, aG as o, aI as t, bi as v, aM as b, bj as k, bD as C, aV as n, bE as G, bF as se, b3 as A, b4 as B, aJ as d, br as P, bc as ae, aH as i, aE as oe } from "#entry";
import { u as ie } from "./Bm_xHAYC.js";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
let Xe;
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
      var y = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, $ = new y.Error().stack;
      $ && (y._sentryDebugIds = y._sentryDebugIds || {}, y._sentryDebugIds[$] = "31f05385-723a-4885-814b-de697ca87a66", y._sentryDebugIdIdentifier = "sentry-dbid-31f05385-723a-4885-814b-de697ca87a66");
    })();
  } catch {
  }
  let ue, re, de, fe, ce, ve, me, pe, ye, ge, be, ke, we, Ce, he, Ee, xe, _e, Ie, De, Se, $e, Fe, Le, Te, Ne, Ve, Me, Ue, Re, Oe, Ae, Be, Pe, je, qe, Je, Ge, ze, He, Qe;
  ue = {
    class: "admin-container"
  };
  re = {
    class: "admin-header"
  };
  de = {
    class: "header-actions"
  };
  fe = {
    class: "admin-content"
  };
  ce = {
    class: "filters"
  };
  ve = [
    "value"
  ];
  me = {
    class: "table-container"
  };
  pe = {
    class: "team-table"
  };
  ye = {
    key: 0
  };
  ge = {
    key: 0
  };
  be = {
    key: 0
  };
  ke = {
    key: 0
  };
  we = {
    class: "image-preview"
  };
  Ce = [
    "src",
    "alt"
  ];
  he = {
    key: 1,
    class: "no-image"
  };
  Ee = {
    class: "function-badge"
  };
  xe = [
    "href"
  ];
  _e = {
    class: "action-buttons"
  };
  Ie = [
    "onClick"
  ];
  De = [
    "onClick"
  ];
  Se = {
    class: "modal-header"
  };
  $e = {
    class: "form-grid"
  };
  Fe = {
    class: "form-group"
  };
  Le = {
    class: "form-group"
  };
  Te = {
    class: "form-group full-width"
  };
  Ne = {
    class: "form-group full-width"
  };
  Ve = {
    id: "function-list"
  };
  Me = [
    "value"
  ];
  Ue = {
    class: "form-group full-width"
  };
  Re = {
    class: "form-group full-width"
  };
  Oe = {
    class: "file-upload-area"
  };
  Ae = {
    key: 0,
    class: "image-preview-large"
  };
  Be = [
    "src"
  ];
  Pe = {
    key: 1,
    class: "current-file"
  };
  je = {
    key: 2,
    class: "upload-placeholder"
  };
  qe = {
    class: "modal-footer"
  };
  Je = [
    "disabled"
  ];
  Ge = {
    class: "modal-body"
  };
  ze = {
    class: "modal-footer"
  };
  He = {
    key: 2,
    class: "loading-overlay"
  };
  Qe = le({
    __name: "team",
    setup(y) {
      const { logout: $ } = ie();
      async function z() {
        await $();
      }
      const f = u([]), h = u(""), E = u(""), m = u("firstname"), p = u("asc"), V = u(false), x = u(false), _ = u(false), a = u({
        firstname: "",
        lastname: "",
        role: "",
        file: "",
        link: "",
        function: ""
      }), w = u(null), g = u(null), F = u(""), I = u(null), M = u(null), L = u(false), D = u(false), S = u({
        show: false,
        message: "",
        type: "success"
      }), j = O(() => {
        const s = f.value.map((e) => e.function);
        return [
          ...new Set(s)
        ].sort();
      }), H = O(() => {
        let s = [
          ...f.value
        ];
        if (h.value) {
          const e = h.value.toLowerCase();
          s = s.filter((l) => l.firstname.toLowerCase().includes(e) || l.lastname.toLowerCase().includes(e) || l.role.toLowerCase().includes(e) || l.function.toLowerCase().includes(e));
        }
        return E.value && (s = s.filter((e) => e.function === E.value)), s.sort((e, l) => {
          const r = e[m.value] || "", R = l[m.value] || "", J = r.localeCompare(R);
          return p.value === "asc" ? J : -J;
        }), s;
      }), Q = O(() => a.value.firstname && a.value.lastname && a.value.role && a.value.function && (a.value.file || I.value));
      function T(s) {
        m.value === s ? p.value = p.value === "asc" ? "desc" : "asc" : (m.value = s, p.value = "asc");
      }
      function W(s) {
        var _a;
        const l = (_a = s.target.files) == null ? void 0 : _a[0];
        if (l) {
          I.value = l;
          const r = new FileReader();
          r.onload = (R) => {
            var _a2;
            F.value = (_a2 = R.target) == null ? void 0 : _a2.result;
          }, r.readAsDataURL(l);
        }
      }
      function U() {
        I.value = null, F.value = "", a.value.file = "", M.value && (M.value.value = "");
      }
      function Y(s) {
        const e = s.target;
        e.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ENo Image%3C/text%3E%3C/svg%3E';
      }
      function K(s) {
        a.value = {
          ...s
        }, w.value = s, x.value = true;
      }
      function X(s) {
        g.value = s, _.value = true;
      }
      async function Z() {
        if (g.value) try {
          D.value = true;
          const s = f.value.findIndex((e) => e.firstname === g.value.firstname && e.lastname === g.value.lastname && e.file === g.value.file);
          s !== -1 ? (f.value.splice(s, 1), await q(), c("Employee deleted successfully", "success")) : c("Employee not found", "error"), _.value = false;
        } catch {
          c("Failed to delete employee", "error");
        } finally {
          D.value = false;
        }
      }
      async function ee() {
        try {
          L.value = true;
          let s = a.value.file;
          if (I.value) {
            const l = new FormData();
            l.append("image", I.value), l.append("firstname", a.value.firstname), l.append("lastname", a.value.lastname), s = (await $fetch("/api/admin/upload-image", {
              method: "POST",
              body: l
            })).filename;
          }
          const e = {
            ...a.value,
            file: s
          };
          if (x.value && w.value) {
            const l = f.value.findIndex((r) => r.firstname === w.value.firstname && r.lastname === w.value.lastname && r.file === w.value.file);
            if (l !== -1) f.value[l] = e, c("Employee updated successfully", "success");
            else {
              c("Employee not found", "error");
              return;
            }
          } else f.value.push(e), c("Employee added successfully", "success");
          await q(), N();
        } catch {
          c("Failed to save employee", "error");
        } finally {
          L.value = false;
        }
      }
      async function q() {
        await $fetch("/api/admin/update-team", {
          method: "POST",
          body: {
            team: f.value
          }
        });
      }
      function N() {
        V.value = false, x.value = false, a.value = {
          firstname: "",
          lastname: "",
          role: "",
          file: "",
          link: "",
          function: ""
        }, w.value = null, U();
      }
      function te() {
        const s = JSON.stringify(f.value, null, 4), e = new Blob([
          s
        ], {
          type: "application/json"
        }), l = URL.createObjectURL(e), r = document.createElement("a");
        r.href = l, r.download = `team-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`, r.click(), URL.revokeObjectURL(l), c("Team data exported", "success");
      }
      function c(s, e) {
        S.value = {
          show: true,
          message: s,
          type: e
        }, setTimeout(() => {
          S.value.show = false;
        }, 3e3);
      }
      return ne(async () => {
        try {
          D.value = true;
          const s = await $fetch("/api/admin/get-team");
          f.value = s.team;
        } catch {
          c("Failed to load team data", "error");
        } finally {
          D.value = false;
        }
      }), (s, e) => {
        var _a, _b;
        return i(), o("div", ue, [
          t("header", re, [
            e[17] || (e[17] = t("h1", null, "Team Management", -1)),
            t("div", de, [
              t("button", {
                class: "btn-primary",
                onClick: e[0] || (e[0] = (l) => V.value = true)
              }, [
                ...e[16] || (e[16] = [
                  t("span", null, "+", -1),
                  b(" Add Employee", -1)
                ])
              ]),
              t("button", {
                class: "btn-secondary",
                onClick: te
              }, "Export JSON"),
              t("button", {
                class: "btn-logout",
                onClick: z
              }, "Logout")
            ])
          ]),
          t("div", fe, [
            t("div", ce, [
              k(t("input", {
                "onUpdate:modelValue": e[1] || (e[1] = (l) => G(h) ? h.value = l : null),
                type: "text",
                placeholder: "Search by name, role, or function...",
                class: "search-input"
              }, null, 512), [
                [
                  C,
                  n(h)
                ]
              ]),
              k(t("select", {
                "onUpdate:modelValue": e[2] || (e[2] = (l) => G(E) ? E.value = l : null),
                class: "filter-select"
              }, [
                e[18] || (e[18] = t("option", {
                  value: ""
                }, "All Functions", -1)),
                (i(true), o(A, null, B(n(j), (l) => (i(), o("option", {
                  key: l,
                  value: l
                }, d(l), 9, ve))), 128))
              ], 512), [
                [
                  se,
                  n(E)
                ]
              ])
            ]),
            t("div", me, [
              t("table", pe, [
                t("thead", null, [
                  t("tr", null, [
                    e[23] || (e[23] = t("th", null, "Image", -1)),
                    t("th", {
                      onClick: e[3] || (e[3] = (l) => T("firstname"))
                    }, [
                      e[19] || (e[19] = b(" First Name ", -1)),
                      n(m) === "firstname" ? (i(), o("span", ye, d(n(p) === "asc" ? "\u2191" : "\u2193"), 1)) : v("", true)
                    ]),
                    t("th", {
                      onClick: e[4] || (e[4] = (l) => T("lastname"))
                    }, [
                      e[20] || (e[20] = b(" Last Name ", -1)),
                      n(m) === "lastname" ? (i(), o("span", ge, d(n(p) === "asc" ? "\u2191" : "\u2193"), 1)) : v("", true)
                    ]),
                    t("th", {
                      onClick: e[5] || (e[5] = (l) => T("role"))
                    }, [
                      e[21] || (e[21] = b(" Role ", -1)),
                      n(m) === "role" ? (i(), o("span", be, d(n(p) === "asc" ? "\u2191" : "\u2193"), 1)) : v("", true)
                    ]),
                    t("th", {
                      onClick: e[6] || (e[6] = (l) => T("function"))
                    }, [
                      e[22] || (e[22] = b(" Function ", -1)),
                      n(m) === "function" ? (i(), o("span", ke, d(n(p) === "asc" ? "\u2191" : "\u2193"), 1)) : v("", true)
                    ]),
                    e[24] || (e[24] = t("th", null, "LinkedIn", -1)),
                    e[25] || (e[25] = t("th", null, "Actions", -1))
                  ])
                ]),
                t("tbody", null, [
                  (i(true), o(A, null, B(n(H), (l) => (i(), o("tr", {
                    key: `${l.firstname}-${l.lastname}`
                  }, [
                    t("td", null, [
                      t("div", we, [
                        l.file ? (i(), o("img", {
                          key: 0,
                          src: `/inkwell-tech/static/team/${l.file}`,
                          alt: `${l.firstname} ${l.lastname}`,
                          onError: Y
                        }, null, 40, Ce)) : (i(), o("span", he, "No Image"))
                      ])
                    ]),
                    t("td", null, d(l.firstname), 1),
                    t("td", null, d(l.lastname), 1),
                    t("td", null, d(l.role), 1),
                    t("td", null, [
                      t("span", Ee, d(l.function), 1)
                    ]),
                    t("td", null, [
                      l.link ? (i(), o("a", {
                        key: 0,
                        href: l.link,
                        target: "_blank",
                        class: "link-icon"
                      }, "\u{1F517}", 8, xe)) : v("", true)
                    ]),
                    t("td", null, [
                      t("div", _e, [
                        t("button", {
                          class: "btn-edit",
                          title: "Edit",
                          onClick: (r) => K(l)
                        }, "\u270F\uFE0F", 8, Ie),
                        t("button", {
                          class: "btn-delete",
                          title: "Delete",
                          onClick: (r) => X(l)
                        }, "\u{1F5D1}\uFE0F", 8, De)
                      ])
                    ])
                  ]))), 128))
                ])
              ])
            ])
          ]),
          n(V) || n(x) ? (i(), o("div", {
            key: 0,
            class: "modal-overlay",
            onClick: N
          }, [
            t("div", {
              class: "modal-content",
              onClick: e[12] || (e[12] = P(() => {
              }, [
                "stop"
              ]))
            }, [
              t("div", Se, [
                t("h2", null, d(n(x) ? "Edit Employee" : "Add Employee"), 1),
                t("button", {
                  class: "btn-close",
                  onClick: N
                }, "\xD7")
              ]),
              t("form", {
                class: "employee-form",
                onSubmit: P(ee, [
                  "prevent"
                ])
              }, [
                t("div", $e, [
                  t("div", Fe, [
                    e[26] || (e[26] = t("label", null, "First Name *", -1)),
                    k(t("input", {
                      "onUpdate:modelValue": e[7] || (e[7] = (l) => n(a).firstname = l),
                      type: "text",
                      required: "",
                      placeholder: "John"
                    }, null, 512), [
                      [
                        C,
                        n(a).firstname
                      ]
                    ])
                  ]),
                  t("div", Le, [
                    e[27] || (e[27] = t("label", null, "Last Name *", -1)),
                    k(t("input", {
                      "onUpdate:modelValue": e[8] || (e[8] = (l) => n(a).lastname = l),
                      type: "text",
                      required: "",
                      placeholder: "Doe"
                    }, null, 512), [
                      [
                        C,
                        n(a).lastname
                      ]
                    ])
                  ]),
                  t("div", Te, [
                    e[28] || (e[28] = t("label", null, "Role *", -1)),
                    k(t("input", {
                      "onUpdate:modelValue": e[9] || (e[9] = (l) => n(a).role = l),
                      type: "text",
                      required: "",
                      placeholder: "Software Engineer"
                    }, null, 512), [
                      [
                        C,
                        n(a).role
                      ]
                    ])
                  ]),
                  t("div", Ne, [
                    e[29] || (e[29] = t("label", null, "Function *", -1)),
                    k(t("input", {
                      "onUpdate:modelValue": e[10] || (e[10] = (l) => n(a).function = l),
                      type: "text",
                      required: "",
                      placeholder: "Software",
                      list: "function-list"
                    }, null, 512), [
                      [
                        C,
                        n(a).function
                      ]
                    ]),
                    t("datalist", Ve, [
                      (i(true), o(A, null, B(n(j), (l) => (i(), o("option", {
                        key: l,
                        value: l
                      }, null, 8, Me))), 128))
                    ])
                  ]),
                  t("div", Ue, [
                    e[30] || (e[30] = t("label", null, "LinkedIn URL", -1)),
                    k(t("input", {
                      "onUpdate:modelValue": e[11] || (e[11] = (l) => n(a).link = l),
                      type: "url",
                      placeholder: "https://www.linkedin.com/in/..."
                    }, null, 512), [
                      [
                        C,
                        n(a).link
                      ]
                    ])
                  ]),
                  t("div", Re, [
                    e[32] || (e[32] = t("label", null, "Profile Image *", -1)),
                    t("div", Oe, [
                      t("input", {
                        ref_key: "fileInput",
                        ref: M,
                        type: "file",
                        accept: "image/png,image/jpeg,image/webp",
                        class: "file-input",
                        onChange: W
                      }, null, 544),
                      n(F) ? (i(), o("div", Ae, [
                        t("img", {
                          src: n(F),
                          alt: "Preview"
                        }, null, 8, Be),
                        t("button", {
                          type: "button",
                          class: "btn-remove-image",
                          onClick: U
                        }, "Remove")
                      ])) : n(a).file ? (i(), o("div", Pe, [
                        t("p", null, "Current: " + d(n(a).file), 1),
                        t("button", {
                          type: "button",
                          class: "btn-remove-image",
                          onClick: U
                        }, "Change Image")
                      ])) : (i(), o("div", je, [
                        ...e[31] || (e[31] = [
                          t("p", null, "Click to upload or drag and drop", -1),
                          t("small", null, "PNG, JPG, WEBP up to 10MB", -1)
                        ])
                      ]))
                    ])
                  ])
                ]),
                t("div", qe, [
                  t("button", {
                    type: "button",
                    class: "btn-secondary",
                    onClick: N
                  }, "Cancel"),
                  t("button", {
                    type: "submit",
                    class: "btn-primary",
                    disabled: n(L) || !n(Q)
                  }, d(n(L) ? "Saving..." : "Save Employee"), 9, Je)
                ])
              ], 32)
            ])
          ])) : v("", true),
          n(_) ? (i(), o("div", {
            key: 1,
            class: "modal-overlay",
            onClick: e[15] || (e[15] = (l) => _.value = false)
          }, [
            t("div", {
              class: "modal-content modal-small",
              onClick: e[14] || (e[14] = P(() => {
              }, [
                "stop"
              ]))
            }, [
              e[36] || (e[36] = t("div", {
                class: "modal-header"
              }, [
                t("h2", null, "Confirm Delete")
              ], -1)),
              t("div", Ge, [
                t("p", null, [
                  e[33] || (e[33] = b(" Are you sure you want to delete ", -1)),
                  t("strong", null, d((_a = n(g)) == null ? void 0 : _a.firstname) + " " + d((_b = n(g)) == null ? void 0 : _b.lastname), 1),
                  e[34] || (e[34] = b("? ", -1))
                ]),
                e[35] || (e[35] = t("p", {
                  class: "warning-text"
                }, "This action cannot be undone.", -1))
              ]),
              t("div", ze, [
                t("button", {
                  class: "btn-secondary",
                  onClick: e[13] || (e[13] = (l) => _.value = false)
                }, "Cancel"),
                t("button", {
                  class: "btn-danger",
                  onClick: Z
                }, "Delete")
              ])
            ])
          ])) : v("", true),
          n(D) ? (i(), o("div", He, [
            ...e[37] || (e[37] = [
              t("div", {
                class: "spinner"
              }, null, -1)
            ])
          ])) : v("", true),
          n(S).show ? (i(), o("div", {
            key: 3,
            class: ae([
              "toast",
              `toast-${n(S).type}`
            ])
          }, d(n(S).message), 3)) : v("", true)
        ]);
      };
    }
  });
  Xe = oe(Qe, [
    [
      "__scopeId",
      "data-v-e6de1eee"
    ]
  ]);
});
export {
  __tla,
  Xe as default
};
