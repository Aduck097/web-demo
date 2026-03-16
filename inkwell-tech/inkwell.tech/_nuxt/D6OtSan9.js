import { bQ as O, bJ as C, bR as ie, aY as f, aN as D, bS as re, b1 as z, aT as T, aG as y, bi as F, b3 as R, b4 as N, bT as j, aV as x, aH as h, aO as oe, bh as ae, b6 as ne, aE as se } from "#entry";
import { g as le, h as M, j as $, p as ce, a as L, k as H, w as V, s as de, l as A, m as pe, __tla as __tla_0 } from "./sYxBKqAa.js";
let Je;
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
      var e = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, t = new e.Error().stack;
      t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "81b985b6-fdaf-4d1d-98dd-3218d9d5a161", e._sentryDebugIdIdentifier = "sentry-dbid-81b985b6-fdaf-4d1d-98dd-3218d9d5a161");
    })();
  } catch {
  }
  function ue(e) {
    var _a;
    (_a = performance == null ? void 0 : performance.mark) == null ? void 0 : _a.call(performance, "mark_feature_usage", {
      detail: {
        feature: e
      }
    });
  }
  function me(e = "") {
    return e.split(/[?#]/).shift().split("/").pop().split(".").pop();
  }
  function E(e) {
    return (t) => t ? e[t] || t : e.missingValue;
  }
  function U({ formatter: e, keyMap: t, joinWith: i = "/", valueMap: r } = {}) {
    e || (e = (a, n) => `${a}=${n}`), t && typeof t != "function" && (t = E(t));
    const o = r || {};
    return Object.keys(o).forEach((a) => {
      typeof o[a] != "function" && (o[a] = E(o[a]));
    }), (a = {}) => Object.entries(a).filter(([s, l]) => typeof l < "u").map(([s, l]) => {
      const c = o[s];
      return typeof c == "function" && (l = c(a[s])), s = typeof t == "function" ? t(s) : s, e(s, l);
    }).join(i);
  }
  function w(e = "") {
    if (typeof e == "number") return e;
    if (typeof e == "string" && e.replace("px", "").match(/^\d+$/g)) return Number.parseInt(e, 10);
  }
  function fe(e = "") {
    if (e === void 0 || !e.length) return [];
    const t = /* @__PURE__ */ new Set();
    for (const i of e.split(" ")) {
      const r = Number.parseInt(i.replace("x", ""));
      r && t.add(r);
    }
    return Array.from(t);
  }
  function ge(e) {
    if (e.length === 0) throw new Error("`densities` must not be empty, configure to `1` to render regular size only (DPR 1.0)");
  }
  function he(e) {
    const t = {};
    if (typeof e == "string") for (const i of e.split(/[\s,]+/).filter((r) => r)) {
      const r = i.split(":");
      r.length !== 2 ? t["1px"] = r[0].trim() : t[r[0].trim()] = r[1].trim();
    }
    else Object.assign(t, e);
    return t;
  }
  async function be(e, t) {
    return await ye(t).catch((r) => ({
      width: 0,
      height: 0,
      ratio: 0
    }));
  }
  async function ye(e) {
    if (typeof Image > "u") throw new TypeError("Image not supported");
    return new Promise((t, i) => {
      const r = new Image();
      r.onload = () => {
        const o = {
          width: r.width,
          height: r.height,
          ratio: r.width / r.height
        };
        t(o);
      }, r.onerror = (o) => i(o), r.src = e;
    });
  }
  function ve(e) {
    const t = {
      options: e
    }, i = (o, a = {}) => Y(t, o, a), r = (o, a = {}, n = {}) => i(o, {
      ...n,
      modifiers: O(a, n.modifiers || {})
    }).url;
    for (const o in e.presets) r[o] = (a, n, s) => r(a, n, {
      ...e.presets[o],
      ...s
    });
    return r.options = e, r.getImage = i, r.getMeta = (o, a) => xe(t, o, a), r.getSizes = (o, a) => Se(t, o, a), t.$img = r, r;
  }
  async function xe(e, t, i) {
    const r = Y(e, t, {
      ...i
    });
    return typeof r.getMeta == "function" ? await r.getMeta() : await be(e, r.url);
  }
  function Y(e, t, i) {
    var _a, _b;
    if (t && typeof t != "string") throw new TypeError(`input must be a string (received ${typeof t}: ${JSON.stringify(t)})`);
    if (!t || t.startsWith("data:")) return {
      url: t
    };
    const { provider: r, defaults: o } = we(e, i.provider || e.options.provider), a = _e(e, i.preset);
    if (t = M(t) ? t : le(t), !r.supportsAlias) {
      for (const c in e.options.alias) if (t.startsWith(c)) {
        const g = e.options.alias[c];
        g && (t = $(g, t.slice(c.length)));
      }
    }
    if (r.validateDomains && M(t)) {
      const c = ce(t).host;
      if (!e.options.domains.find((g) => g === c)) return {
        url: t
      };
    }
    const n = O(i, a, o);
    n.modifiers = {
      ...n.modifiers
    };
    const s = n.modifiers.format;
    ((_a = n.modifiers) == null ? void 0 : _a.width) && (n.modifiers.width = w(n.modifiers.width)), ((_b = n.modifiers) == null ? void 0 : _b.height) && (n.modifiers.height = w(n.modifiers.height));
    const l = r.getImage(t, n, e);
    return l.format = l.format || s || "", l;
  }
  function we(e, t) {
    const i = e.options.providers[t];
    if (!i) throw new Error("Unknown provider: " + t);
    return i;
  }
  function _e(e, t) {
    if (!t) return {};
    if (!e.options.presets[t]) throw new Error("Unknown preset: " + t);
    return e.options.presets[t];
  }
  function Se(e, t, i) {
    var _a, _b, _c, _d, _e2;
    const r = w((_a = i.modifiers) == null ? void 0 : _a.width), o = w((_b = i.modifiers) == null ? void 0 : _b.height), a = he(i.sizes), n = ((_c = i.densities) == null ? void 0 : _c.trim()) ? fe(i.densities.trim()) : e.options.densities;
    ge(n);
    const s = r && o ? o / r : 0, l = [], c = [];
    if (Object.keys(a).length >= 1) {
      for (const u in a) {
        const m = W(u, String(a[u]), o, s, e);
        if (m !== void 0) {
          l.push({
            size: m.size,
            screenMaxWidth: m.screenMaxWidth,
            media: `(max-width: ${m.screenMaxWidth}px)`
          });
          for (const d of n) c.push({
            width: m._cWidth * d,
            src: B(e, t, i, m, d)
          });
        }
      }
      ke(l);
    } else for (const u of n) {
      const m = Object.keys(a)[0];
      let d = m ? W(m, String(a[m]), o, s, e) : void 0;
      d === void 0 && (d = {
        size: "",
        screenMaxWidth: 0,
        _cWidth: (_d = i.modifiers) == null ? void 0 : _d.width,
        _cHeight: (_e2 = i.modifiers) == null ? void 0 : _e2.height
      }), c.push({
        width: u,
        src: B(e, t, i, d, u)
      });
    }
    ze(c);
    const g = c[c.length - 1], S = l.length ? l.map((u) => `${u.media ? u.media + " " : ""}${u.size}`).join(", ") : void 0, b = S ? "w" : "x", _ = c.map((u) => `${u.src} ${u.width}${b}`).join(", ");
    return {
      sizes: S,
      srcset: _,
      src: g == null ? void 0 : g.src
    };
  }
  function W(e, t, i, r, o) {
    const a = o.options.screens && o.options.screens[e] || Number.parseInt(e), n = t.endsWith("vw");
    if (!n && /^\d+$/.test(t) && (t = t + "px"), !n && !t.endsWith("px")) return;
    let s = Number.parseInt(t);
    if (!a || !s) return;
    n && (s = Math.round(s / 100 * a));
    const l = r ? Math.round(s * r) : i;
    return {
      size: t,
      screenMaxWidth: a,
      _cWidth: s,
      _cHeight: l
    };
  }
  function B(e, t, i, r, o) {
    return e.$img(t, {
      ...i.modifiers,
      width: r._cWidth ? r._cWidth * o : void 0,
      height: r._cHeight ? r._cHeight * o : void 0
    }, i);
  }
  function ke(e) {
    var _a;
    e.sort((i, r) => i.screenMaxWidth - r.screenMaxWidth);
    let t = null;
    for (let i = e.length - 1; i >= 0; i--) {
      const r = e[i];
      r.media === t && e.splice(i, 1), t = r.media;
    }
    for (let i = 0; i < e.length; i++) e[i].media = ((_a = e[i + 1]) == null ? void 0 : _a.media) || "";
  }
  function ze(e) {
    e.sort((i, r) => i.width - r.width);
    let t = null;
    for (let i = e.length - 1; i >= 0; i--) {
      const r = e[i];
      r.width === t && e.splice(i, 1), t = r.width;
    }
  }
  const Q = U({
    keyMap: {
      width: "w",
      height: "h",
      format: "fm",
      quality: "q",
      backgroundColor: "bg",
      rotate: "rot",
      mask: "mask",
      auto: "auto",
      crop: "crop",
      brightness: "bri",
      contrast: "con",
      exposure: "exp",
      gamma: "gam",
      highlight: "high",
      hueShift: "hue",
      invert: "invert",
      saturation: "sat",
      shadow: "shad",
      sharpen: "sharp",
      unsharpMask: "usm",
      unsharpMaskRadius: "usmrad",
      vibrance: "vib",
      blend: "blend",
      blendAlign: "blend-align",
      blendAlpha: "blend-alpha",
      blendColor: "blend-color",
      blendCrop: "blend-crop",
      blendFit: "blend-fit",
      blendHeight: "blend-h",
      blendMode: "blend-mode",
      blendPadding: "blend-pad",
      blendSize: "blend-size",
      blendWidth: "blend-w",
      blendXPosition: "blend-x",
      blendYPosition: "blend-y",
      padding: "pad",
      borderBottom: "border-bottom",
      borderLeft: "border-left",
      innerBorderRadius: "border-radius-inner",
      outerBorderRadius: "border-radius",
      borderRight: "border-right",
      borderTop: "border-top",
      borderSizeColor: "border",
      paddingBottom: "pad-bottom",
      paddingLeft: "pad-left",
      paddingRight: "pad-right",
      paddingTop: "pad-top",
      paletteColorCount: "colors",
      colorPaletteExtraction: "palette",
      cssPrefix: "prefix",
      expirationTimestamp: "expires",
      faceIndex: "faceindex",
      facePadding: "facepad",
      jsonFaceData: "faces",
      fillMode: "fill",
      fillColor: "fill-color",
      gridColors: "grid-colors",
      gridSize: "grid-size",
      transparency: "transparency",
      focalPointDebug: "fp-debug",
      focalPointXPosition: "fp-x",
      focalPointYPosition: "fp-y",
      focalPointZoom: "fp-z",
      clientHints: "ch",
      chromaSubsampling: "chromasub",
      colorQuantization: "colorquant",
      colorSpace: "cs",
      download: "dl",
      dotsPerInch: "dpi",
      losslessCompression: "lossless",
      maskBackgroundColor: "mask-bg",
      maskCornerRadius: "corner-radius",
      noiseReductionSharp: "nrs",
      noiseReductionBound: "nr",
      pdfPageNumber: "page",
      pdfAnnotation: "pdf-annotation",
      pixelDensity: "dpr",
      orientation: "orient",
      flipAxis: "flip",
      aspectRatio: "ar",
      maximumHeight: "max-h",
      maximumWidth: "max-w",
      minimumHeight: "min-h",
      minimumWidth: "min-w",
      sourceRectangleRegion: "rect",
      gaussianBlur: "blur",
      duotoneAlpha: "duotone-alpha",
      duotone: "duotone",
      halftone: "htn",
      monochrome: "monochrome",
      pixellate: "px",
      sepiaTone: "sepia",
      textAlign: "txt-align",
      textClippingMode: "txt-clip",
      textColor: "txt-color",
      textFitMode: "txt-fit",
      textFont: "txt-font",
      textLigatures: "txt-lig",
      textOutlineColor: "txt-line-color",
      textOutline: "txt-line",
      textPadding: "txt-pad",
      textShadow: "txt-shad",
      textFontSize: "txt-size",
      textWidth: "txt-width",
      textString: "txt",
      trimColor: "trim-color",
      trimMeanDifference: "trim-md",
      trimStandardDeviation: "trim-sd",
      trimTolerance: "trim-tol",
      trimImage: "trim",
      textLeading: "txt-lead",
      textTracking: "txt-track",
      typesettingEndpoint: "~text",
      watermarkAlignment: "mark-align",
      watermarkAlpha: "mark-alpha",
      watermarkBaseURL: "mark-base",
      watermarkFitMode: "mark-fit",
      watermarkHeight: "mark-h",
      watermarkPadding: "mark-pad",
      watermarkRotation: "mark-rot",
      watermarkScale: "mark-sclae",
      watermarkTile: "mark-tile",
      watermarkWidth: "mark-w",
      watermarkXPosition: "mark-x",
      watermarkYPosition: "mark-y",
      watermarkImageURL: "mark"
    },
    valueMap: {
      fit: {
        fill: "scale",
        inside: "max",
        outside: "min",
        cover: "crop",
        contain: "fill",
        clamp: "clamp",
        clip: "clip",
        facearea: "facearea",
        fillMax: "fillmax"
      },
      format: {
        gif: "gif",
        jp2: "jp2",
        jpg: "jpg",
        json: "json",
        jxr: "jxr",
        pjpg: "pjpg",
        mp4: "mp4",
        png: "png",
        png8: "png8",
        png32: "png32",
        webm: "webm",
        webp: "webp",
        blurhash: "blurhash"
      }
    },
    joinWith: "&",
    formatter: (e, t) => `${e}=${t}`
  }), G = "https://images.unsplash.com/", je = (e, { modifiers: t = {}, baseURL: i = G } = {}) => {
    const r = Q(t);
    return {
      url: L(V(e, i), H("?" + r))
    };
  }, X = "https://images.prismic.io/", qe = (e, { modifiers: t = {}, baseURL: i = X } = {}, r) => {
    if (e.startsWith(G)) return je(e, {
      modifiers: t
    });
    const o = Q(t);
    return {
      url: L(V(e, i), H("?" + o))
    };
  }, Ie = Object.freeze(Object.defineProperty({
    __proto__: null,
    getImage: qe,
    prismicCDN: X
  }, Symbol.toStringTag, {
    value: "Module"
  })), Pe = (e, { modifiers: t, baseURL: i = "/_vercel/image" } = {}, r) => {
    const o = Object.values(r.options.screens || {}).sort((s, l) => s - l), a = o[o.length - 1] || 0;
    let n = Number((t == null ? void 0 : t.width) || 0);
    return n ? o.includes(n) || (n = o.find((s) => s > n) || a) : n = a, {
      url: i + "?" + de({
        url: e,
        w: String(n),
        q: String((t == null ? void 0 : t.quality) || "100")
      })
    };
  }, $e = true, Me = Object.freeze(Object.defineProperty({
    __proto__: null,
    getImage: Pe,
    validateDomains: $e
  }, Symbol.toStringTag, {
    value: "Module"
  })), J = U({
    keyMap: {
      format: "f",
      fit: "fit",
      width: "w",
      height: "h",
      resize: "s",
      quality: "q",
      background: "b"
    },
    joinWith: "&",
    formatter: (e, t) => A(e) + "_" + A(t)
  }), Ae = (e, { modifiers: t = {}, baseURL: i } = {}, r) => {
    t.width && t.height && (t.resize = `${t.width}x${t.height}`, delete t.width, delete t.height);
    const o = J(t) || "_";
    return i || (i = $(r.options.nuxt.baseURL, "/_ipx")), {
      url: $(i, o, pe(e))
    };
  }, Ee = true, We = true, Be = Object.freeze(Object.defineProperty({
    __proto__: null,
    getImage: Ae,
    operationsGenerator: J,
    supportsAlias: We,
    validateDomains: Ee
  }, Symbol.toStringTag, {
    value: "Module"
  })), Oe = {
    screens: {
      xs: 319,
      sm: 479,
      md: 767,
      lg: 1023,
      xl: 1439,
      xxl: 1679,
      "2xl": 1536,
      "3xl": 1919,
      "4xl": 2559
    },
    presets: {},
    provider: "ipx",
    domains: [
      "images.prismic.io"
    ],
    alias: {},
    densities: [
      1,
      2
    ],
    format: [
      "avif",
      "webp",
      "jpeg",
      "webp"
    ],
    providers: {
      prismic: {
        provider: Ie,
        defaults: {}
      },
      vercel: {
        provider: Me,
        defaults: {
          modifiers: {
            quality: "80"
          }
        }
      },
      ipx: {
        provider: Be,
        defaults: {}
      }
    }
  }, Z = (e) => {
    var _a;
    const t = ie(), i = C();
    return i.$img || i._img || (i._img = ve({
      ...Oe,
      event: (_a = i.ssrContext) == null ? void 0 : _a.event,
      nuxt: {
        baseURL: t.app.baseURL
      },
      runtimeConfig: t
    }));
  }, K = {
    src: {
      type: String,
      required: false
    },
    format: {
      type: String,
      required: false
    },
    quality: {
      type: [
        Number,
        String
      ],
      required: false
    },
    background: {
      type: String,
      required: false
    },
    fit: {
      type: String,
      required: false
    },
    modifiers: {
      type: Object,
      required: false
    },
    preset: {
      type: String,
      required: false
    },
    provider: {
      type: String,
      required: false
    },
    sizes: {
      type: [
        Object,
        String
      ],
      required: false
    },
    densities: {
      type: String,
      required: false
    },
    preload: {
      type: [
        Boolean,
        Object
      ],
      required: false
    },
    width: {
      type: [
        String,
        Number
      ],
      required: false
    },
    height: {
      type: [
        String,
        Number
      ],
      required: false
    },
    alt: {
      type: String,
      required: false
    },
    referrerpolicy: {
      type: String,
      required: false
    },
    usemap: {
      type: String,
      required: false
    },
    longdesc: {
      type: String,
      required: false
    },
    ismap: {
      type: Boolean,
      required: false
    },
    loading: {
      type: String,
      required: false,
      validator: (e) => [
        "lazy",
        "eager"
      ].includes(e)
    },
    crossorigin: {
      type: [
        Boolean,
        String
      ],
      required: false,
      validator: (e) => [
        "anonymous",
        "use-credentials",
        "",
        true,
        false
      ].includes(e)
    },
    decoding: {
      type: String,
      required: false,
      validator: (e) => [
        "async",
        "auto",
        "sync"
      ].includes(e)
    },
    nonce: {
      type: [
        String
      ],
      required: false
    }
  }, Ce = (e) => {
    const t = f(() => ({
      provider: e.provider,
      preset: e.preset
    })), i = f(() => ({
      width: w(e.width),
      height: w(e.height),
      alt: e.alt,
      referrerpolicy: e.referrerpolicy,
      usemap: e.usemap,
      longdesc: e.longdesc,
      ismap: e.ismap,
      crossorigin: e.crossorigin === true ? "anonymous" : e.crossorigin || void 0,
      loading: e.loading,
      decoding: e.decoding,
      nonce: e.nonce
    })), r = Z(), o = f(() => ({
      ...e.modifiers,
      width: w(e.width),
      height: w(e.height),
      format: e.format,
      quality: e.quality || r.options.quality,
      background: e.background,
      fit: e.fit
    }));
    return {
      options: t,
      attrs: i,
      modifiers: o
    };
  }, De = {
    ...K,
    legacyFormat: {
      type: String,
      default: null
    },
    imgAttrs: {
      type: Object,
      default: null
    }
  }, Te = [
    "type",
    "sizes",
    "srcset"
  ], Fe = [
    "src",
    "sizes",
    "srcset"
  ], Re = D({
    __name: "NuxtPicture",
    props: De,
    emits: [
      "load",
      "error"
    ],
    setup(e, { emit: t }) {
      const i = e, r = re(), o = t, a = false, n = Z(), { attrs: s, options: l, modifiers: c } = Ce(i), g = f(() => me(i.src)), S = f(() => [
        "png",
        "webp",
        "gif",
        "svg"
      ].includes(g.value)), b = f(() => i.legacyFormat ? i.legacyFormat : S.value ? "png" : "jpeg"), _ = f(() => {
        var _a, _b;
        const p = ((_a = i.format) == null ? void 0 : _a.split(",")) || (g.value === "svg" ? [
          "svg"
        ] : ((_b = n.options.format) == null ? void 0 : _b.length) ? [
          ...n.options.format
        ] : [
          "webp"
        ]);
        return p[0] === "svg" ? [
          {
            src: i.src
          }
        ] : (p.includes(b.value) && p.splice(p.indexOf(b.value), 1), p.push(b.value), p.map((v) => {
          const { srcset: k, sizes: ee, src: te } = n.getSizes(i.src, {
            ...l.value,
            sizes: i.sizes || n.options.screens,
            densities: i.densities,
            modifiers: {
              ...c.value,
              format: v
            }
          });
          return {
            src: te,
            type: `image/${v}`,
            sizes: ee,
            srcset: k
          };
        }));
      }), u = f(() => _.value[_.value.length - 1]), m = f(() => {
        const p = {
          ...i.imgAttrs,
          "data-nuxt-pic": ""
        };
        for (const v in r) v in K && !(v in p) && (p[v] = r[v]);
        return p;
      }), d = z(), P = C().isHydrating;
      return T(() => {
        d.value && (d.value.complete && P && (d.value.getAttribute("data-error") ? o("error", new Event("error")) : o("load", new Event("load"))), d.value.onload = (p) => {
          o("load", p);
        }, d.value.onerror = (p) => {
          o("error", p);
        }, ue("nuxt-picture"));
      }), (p, v) => (h(), y("picture", null, [
        (h(true), y(R, null, N(_.value.slice(0, -1), (k) => (h(), y("source", {
          key: k.src,
          type: k.type,
          sizes: k.sizes,
          srcset: k.srcset
        }, null, 8, Te))), 128)),
        u.value ? (h(), y("img", j({
          key: 0,
          ref_key: "imgEl",
          ref: d
        }, {
          ...x(s),
          ...x(a) ? {
            onerror: "this.setAttribute('data-error', 1)"
          } : {},
          ...m.value
        }, {
          src: u.value.src,
          sizes: u.value.sizes,
          srcset: u.value.srcset
        }), null, 16, Fe)) : F("", true)
      ]));
    }
  }), Ne = (e) => e.split(".").pop() || "", Le = (e = "txt") => (e = Ne(e), e[0] === "." && (e = e.substring(1)), {
    aac: "audio/aac",
    abw: "application/x-abiword",
    arc: "application/x-freearc",
    avi: "video/x-msvideo",
    azw: "application/vnd.amazon.ebook",
    bin: "application/octet-stream",
    bmp: "image/bmp",
    bz: "application/x-bzip",
    bz2: "application/x-bzip2",
    cda: "application/x-cdf",
    csh: "application/x-csh",
    css: "text/css",
    csv: "text/csv",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    eot: "application/vnd.ms-fontobject",
    epub: "application/epub+zip",
    gz: "application/gzip",
    gif: "image/gif",
    htm: "text/html",
    html: "text/html",
    ico: "image/vnd.microsoft.icon",
    ics: "text/calendar",
    jar: "application/java-archive",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    js: "text/javascript",
    json: "application/json",
    jsonld: "application/ld+json",
    mid: "audio/midi audio/x-midi",
    midi: "audio/midi audio/x-midi",
    mjs: "text/javascript",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
    mpeg: "video/mpeg",
    mpkg: "application/vnd.apple.installer+xml",
    odp: "application/vnd.oasis.opendocument.presentation",
    ods: "application/vnd.oasis.opendocument.spreadsheet",
    odt: "application/vnd.oasis.opendocument.text",
    oga: "audio/ogg",
    ogv: "video/ogg",
    ogx: "application/ogg",
    opus: "audio/opus",
    otf: "font/otf",
    png: "image/png",
    pdf: "application/pdf",
    php: "application/x-httpd-php",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    rar: "application/vnd.rar",
    rtf: "application/rtf",
    sh: "application/x-sh",
    svg: "image/svg+xml",
    swf: "application/x-shockwave-flash",
    tar: "application/x-tar",
    tif: "image/tiff",
    tiff: "image/tiff",
    ts: "video/mp2t",
    ttf: "font/ttf",
    txt: "text/plain",
    vsd: "application/vnd.visio",
    wav: "audio/wav",
    weba: "audio/webm",
    webm: "video/webm",
    webp: "image/webp",
    woff: "font/woff",
    woff2: "font/woff2",
    xhtml: "application/xhtml+xml",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    xml: "application/xml",
    xul: "application/vnd.mozilla.xul+xml",
    zip: "application/zip",
    "3gp": "video/3gpp",
    "3g2": "video/3gpp2",
    "7z": "application/x-7z-compressed"
  }[e] || "application/octet-stream"), He = (e) => new Promise((t) => {
    e.readyState >= e.HAVE_ENOUGH_DATA ? t() : (e.addEventListener("canplaythrough", () => t(), {
      once: true
    }), e.load(), e.autoplay && e.play().catch((i) => {
    }));
  });
  var q = ((e) => (e.VIDEO = "video", e.IMAGE = "image", e))(q || {});
  let Ve, Ue, Ye, Qe;
  Ve = [
    "preload",
    "autoplay",
    "loop",
    "controls"
  ];
  Ue = [
    "src",
    "type"
  ];
  Ye = [
    "src",
    "type"
  ];
  Qe = D({
    inheritAttrs: false,
    __name: "Media",
    props: {
      asset: {},
      lazy: {
        type: Boolean
      },
      autoplay: {
        type: Boolean,
        default: void 0
      },
      loop: {
        type: Boolean,
        default: true
      },
      controls: {
        type: Boolean
      },
      sizes: {
        default: void 0
      },
      fit: {
        default: "cover"
      },
      width: {},
      height: {},
      mediaAttrs: {},
      localEncoded: {
        type: Boolean
      }
    },
    setup(e, { expose: t }) {
      ne((d) => ({
        v49105d3c: i.width,
        v79b3610b: i.height
      }));
      const i = e, r = f(() => i.autoplay ?? !i.lazy), o = oe("el"), a = z(null), n = z(null), s = z(false), l = i.asset.type === q.VIDEO, c = f(() => i.localEncoded ? [
        {
          source: `${i.asset.src}-av1.webm`,
          type: "video/webm; codecs=av01.0.08M.08.0.110.01.01.01.1"
        },
        {
          source: `${i.asset.src}.webm`,
          type: "video/webm; codecs=vp9"
        },
        {
          source: `${i.asset.src}.mp4`,
          type: "video/mp4"
        }
      ] : []), g = f(() => Le(i.asset.src)), S = async () => {
        if (l) return He(a.value).then(() => {
          s.value = true, b();
        });
      }, b = async () => {
        if (l) return a.value.play();
      }, _ = async () => {
        if (l) return a.value.pause();
      }, u = () => {
        var _a;
        if (!l) return;
        const d = c.value.find((I) => a.value.canPlayType(I.type));
        d && ((_a = a.value) == null ? void 0 : _a.getAttribute("src")) !== d.source && (a.value.src = d.source);
      }, m = () => {
        l && (a.value.src = "");
      };
      return T(() => {
        n.value && (a.value = n.value.$el.querySelector("img"));
      }), t({
        el: o,
        assetEl: a,
        requestLoad: S,
        requestPlay: b,
        requestPause: _,
        requestMount: u,
        requestUnmount: m
      }), (d, I) => {
        const P = Re;
        return h(), y("div", j({
          ref_key: "el",
          ref: o,
          class: [
            "media",
            [
              i.asset.type,
              {
                loaded: x(s),
                ar: i.width && i.height,
                lazy: i.lazy,
                cover: i.fit === "cover",
                contain: i.fit === "contain"
              }
            ]
          ]
        }, d.$attrs), [
          i.asset.type === x(q).IMAGE ? (h(), ae(P, j({
            key: 0,
            ref_key: "nuxtImgComp",
            ref: n,
            "img-attrs": {
              draggable: false
            },
            src: i.asset.src,
            alt: i.asset.alt || "",
            sizes: i.sizes,
            width: e.width,
            height: e.height
          }, e.mediaAttrs), null, 16, [
            "src",
            "alt",
            "sizes",
            "width",
            "height"
          ])) : i.asset.type === x(q).VIDEO ? (h(), y("video", j({
            key: 1,
            ref_key: "assetEl",
            ref: a,
            draggable: "false",
            playsinline: "true",
            preload: i.lazy ? "none" : "auto",
            autoplay: x(r),
            muted: "true",
            loop: i.loop,
            controls: i.controls
          }, e.mediaAttrs), [
            i.localEncoded ? (h(true), y(R, {
              key: 0
            }, N(x(c), (p) => (h(), y("source", {
              key: p.source,
              src: p.source,
              type: p.type
            }, null, 8, Ue))), 128)) : (h(), y("source", {
              key: 1,
              src: `${i.asset.src}`,
              type: x(g)
            }, null, 8, Ye))
          ], 16, Ve)) : F("", true)
        ], 16);
      };
    }
  });
  Je = se(Qe, [
    [
      "__scopeId",
      "data-v-b0589734"
    ]
  ]);
});
export {
  __tla,
  Je as default
};
