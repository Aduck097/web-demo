let P, V, Hr, Wt, Rp, Ep, Er, Wi, Sp, Cp, fp, Se, mp, Hi, vp, bp, vi, Mi, Ct, jr, jp, Ii, yp;
let __tla = (async () => {
  try {
    (function() {
      var n = typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : {}, t = new n.Error().stack;
      t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "a154dbda-feeb-4495-ae78-7cb940a3ba33", n._sentryDebugIdIdentifier = "sentry-dbid-a154dbda-feeb-4495-ae78-7cb940a3ba33");
    })();
  } catch {
  }
  const Sr = /#/g, Rr = /&/g, vr = /\//g, gi = /=/g, bi = /\?/g, Tt = /\+/g, mi = /%5e/gi, fi = /%60/gi, yi = /%7c/gi, Si = /%20/gi, Ri = /%252f/gi;
  function Cr(n) {
    return encodeURI("" + n).replace(yi, "|");
  }
  function se(n) {
    return Cr(typeof n == "string" ? n : JSON.stringify(n)).replace(Tt, "%2B").replace(Si, "+").replace(Sr, "%23").replace(Rr, "%26").replace(fi, "`").replace(mi, "^").replace(vr, "%2F");
  }
  function Kt(n) {
    return se(n).replace(gi, "%3D");
  }
  vi = function(n) {
    return Cr(n).replace(Sr, "%23").replace(bi, "%3F").replace(Ri, "%2F").replace(Rr, "%26").replace(Tt, "%2B");
  };
  bp = function(n) {
    return vi(n).replace(vr, "%2F");
  };
  function vt(n = "") {
    try {
      return decodeURIComponent("" + n);
    } catch {
      return "" + n;
    }
  }
  function Ci(n) {
    return vt(n.replace(Tt, " "));
  }
  function Ei(n) {
    return vt(n.replace(Tt, " "));
  }
  Er = function(n = "") {
    const t = /* @__PURE__ */ Object.create(null);
    n[0] === "?" && (n = n.slice(1));
    for (const e of n.split("&")) {
      const r = e.match(/([^=]+)=?(.*)/) || [];
      if (r.length < 2) continue;
      const a = Ci(r[1]);
      if (a === "__proto__" || a === "constructor") continue;
      const o = Ei(r[2] || "");
      t[a] === void 0 ? t[a] = o : Array.isArray(t[a]) ? t[a].push(o) : t[a] = [
        t[a],
        o
      ];
    }
    return t;
  };
  function Ai(n, t) {
    return (typeof t == "number" || typeof t == "boolean") && (t = String(t)), t ? Array.isArray(t) ? t.map((e) => `${Kt(n)}=${se(e)}`).join("&") : `${Kt(n)}=${se(t)}` : Kt(n);
  }
  Ii = function(n) {
    return Object.keys(n).filter((t) => n[t] !== void 0).map((t) => Ai(t, n[t])).filter(Boolean).join("&");
  };
  const xi = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/, ji = /^[\s\w\0+.-]{2,}:([/\\]{2})?/, Pi = /^([/\\]\s*){2,}[^/\\]/, Fi = /^[\s\0]*(blob|data|javascript|vbscript):$/i, Ti = /\/$|\/\?|\/#/, zi = /^\.?\//;
  Se = function(n, t = {}) {
    return typeof t == "boolean" && (t = {
      acceptRelative: t
    }), t.strict ? xi.test(n) : ji.test(n) || (t.acceptRelative ? Pi.test(n) : false);
  };
  mp = function(n) {
    return !!n && Fi.test(n);
  };
  function oe(n = "", t) {
    return t ? Ti.test(n) : n.endsWith("/");
  }
  Ct = function(n = "", t) {
    if (!t) return (oe(n) ? n.slice(0, -1) : n) || "/";
    if (!oe(n, true)) return n || "/";
    let e = n, r = "";
    const a = n.indexOf("#");
    a !== -1 && (e = n.slice(0, a), r = n.slice(a));
    const [o, ..._] = e.split("?");
    return ((o.endsWith("/") ? o.slice(0, -1) : o) || "/") + (_.length > 0 ? `?${_.join("?")}` : "") + r;
  };
  Mi = function(n = "", t) {
    if (!t) return n.endsWith("/") ? n : n + "/";
    if (oe(n, true)) return n || "/";
    let e = n, r = "";
    const a = n.indexOf("#");
    if (a !== -1 && (e = n.slice(0, a), r = n.slice(a), !e)) return r;
    const [o, ..._] = e.split("?");
    return o + "/" + (_.length > 0 ? `?${_.join("?")}` : "") + r;
  };
  function ki(n = "") {
    return n.startsWith("/");
  }
  fp = function(n = "") {
    return ki(n) ? n : "/" + n;
  };
  yp = function(n, t) {
    if (Ar(t) || Se(n)) return n;
    const e = Ct(t);
    return n.startsWith(e) ? n : Hi(e, n);
  };
  Sp = function(n, t) {
    if (Ar(t)) return n;
    const e = Ct(t);
    if (!n.startsWith(e)) return n;
    const r = n.slice(e.length);
    return r[0] === "/" ? r : "/" + r;
  };
  Rp = function(n, t) {
    const e = jr(n), r = {
      ...Er(e.search),
      ...t
    };
    return e.search = Ii(r), Di(e);
  };
  vp = function(n) {
    return Er(jr(n).search);
  };
  function Ar(n) {
    return !n || n === "/";
  }
  function Li(n) {
    return n && n !== "/";
  }
  Hi = function(n, ...t) {
    let e = n || "";
    for (const r of t.filter((a) => Li(a))) if (e) {
      const a = r.replace(zi, "");
      e = Mi(e) + a;
    } else e = r;
    return e;
  };
  function Ir(...n) {
    var _a2, _b, _c2, _d2;
    const t = /\/(?!\/)/, e = n.filter(Boolean), r = [];
    let a = 0;
    for (const _ of e) if (!(!_ || _ === "/")) {
      for (const [d, h] of _.split(t).entries()) if (!(!h || h === ".")) {
        if (h === "..") {
          if (r.length === 1 && Se(r[0])) continue;
          r.pop(), a--;
          continue;
        }
        if (d === 1 && ((_a2 = r[r.length - 1]) == null ? void 0 : _a2.endsWith(":/"))) {
          r[r.length - 1] += "/" + h;
          continue;
        }
        r.push(h), a++;
      }
    }
    let o = r.join("/");
    return a >= 0 ? ((_b = e[0]) == null ? void 0 : _b.startsWith("/")) && !o.startsWith("/") ? o = "/" + o : ((_c2 = e[0]) == null ? void 0 : _c2.startsWith("./")) && !o.startsWith("./") && (o = "./" + o) : o = "../".repeat(-1 * a) + o, ((_d2 = e[e.length - 1]) == null ? void 0 : _d2.endsWith("/")) && !o.endsWith("/") && (o += "/"), o;
  }
  Cp = function(n, t) {
    return vt(Ct(n)) === vt(Ct(t));
  };
  const xr = Symbol.for("ufo:protocolRelative");
  jr = function(n = "", t) {
    const e = n.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
    if (e) {
      const [, g, b = ""] = e;
      return {
        protocol: g.toLowerCase(),
        pathname: b,
        href: g + b,
        auth: "",
        host: "",
        search: "",
        hash: ""
      };
    }
    if (!Se(n, {
      acceptRelative: true
    })) return Je(n);
    const [, r = "", a, o = ""] = n.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
    let [, _ = "", d = ""] = o.match(/([^#/?]*)(.*)?/) || [];
    r === "file:" && (d = d.replace(/\/(?=[A-Za-z]:)/, ""));
    const { pathname: h, search: p, hash: u } = Je(d);
    return {
      protocol: r.toLowerCase(),
      auth: a ? a.slice(0, Math.max(0, a.length - 1)) : "",
      host: _,
      pathname: h,
      search: p,
      hash: u,
      [xr]: !r
    };
  };
  function Je(n = "") {
    const [t = "", e = "", r = ""] = (n.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
    return {
      pathname: t,
      search: e,
      hash: r
    };
  }
  function Di(n) {
    const t = n.pathname || "", e = n.search ? (n.search.startsWith("?") ? "" : "?") + n.search : "", r = n.hash || "", a = n.auth ? n.auth + "@" : "", o = n.host || "";
    return (n.protocol || n[xr] ? (n.protocol || "") + "//" : "") + a + o + t + e + r;
  }
  let Ni, Re, Gi, Pr;
  Ni = () => {
    var _a2;
    return ((_a2 = window == null ? void 0 : window.__NUXT__) == null ? void 0 : _a2.config) || {};
  };
  Re = () => Ni().app;
  Ep = () => Re().baseURL;
  Gi = () => Re().buildAssetsDir;
  Wi = (...n) => Ir(Pr(), Gi(), ...n);
  Pr = (...n) => {
    const t = Re(), e = t.cdnURL || t.baseURL;
    return n.length ? Ir(e, ...n) : e;
  };
  globalThis.__buildAssetsURL = Wi, globalThis.__publicAssetsURL = Pr;
  const Bi = "" + new URL("rapier_wasm3d_bg.F-GQkyDT.wasm", import.meta.url).href, Oi = async (n = {}, t) => {
    let e;
    if (t.startsWith("data:")) {
      const r = t.replace(/^data:.*?base64,/, "");
      let a;
      if (typeof Buffer == "function" && typeof Buffer.from == "function") a = Buffer.from(r, "base64");
      else if (typeof atob == "function") {
        const o = atob(r);
        a = new Uint8Array(o.length);
        for (let _ = 0; _ < o.length; _++) a[_] = o.charCodeAt(_);
      } else throw new Error("Cannot decode base64-encoded data URL");
      e = await WebAssembly.instantiate(a, n);
    } else {
      const r = await fetch(t), a = r.headers.get("Content-Type") || "";
      if ("instantiateStreaming" in WebAssembly && a.startsWith("application/wasm")) e = await WebAssembly.instantiateStreaming(r, n);
      else {
        const o = await r.arrayBuffer();
        e = await WebAssembly.instantiate(o, n);
      }
    }
    return e.instance.exports;
  };
  let i;
  function qi(n) {
    i = n;
  }
  const v = new Array(128).fill(void 0);
  v.push(void 0, null, true, false);
  function C(n) {
    return v[n];
  }
  let ct = v.length;
  function z(n) {
    ct === v.length && v.push(v.length + 1);
    const t = ct;
    return ct = v[t], v[t] = n, t;
  }
  function ve(n, t) {
    try {
      return n.apply(this, t);
    } catch (e) {
      i.__wbindgen_export_0(z(e));
    }
  }
  function f(n) {
    return n == null;
  }
  let nt = null;
  function T() {
    return (nt === null || nt.buffer.detached === true || nt.buffer.detached === void 0 && nt.buffer !== i.memory.buffer) && (nt = new DataView(i.memory.buffer)), nt;
  }
  function Ui(n) {
    n < 132 || (v[n] = ct, ct = n);
  }
  function lt(n) {
    const t = C(n);
    return Ui(n), t;
  }
  const Vi = typeof TextDecoder > "u" ? (0, module.require)("util").TextDecoder : TextDecoder;
  let Fr = new Vi("utf-8", {
    ignoreBOM: true,
    fatal: true
  });
  Fr.decode();
  let ft = null;
  function Xi() {
    return (ft === null || ft.byteLength === 0) && (ft = new Uint8Array(i.memory.buffer)), ft;
  }
  function Tr(n, t) {
    return n = n >>> 0, Fr.decode(Xi().subarray(n, n + t));
  }
  function Ji() {
    let n, t;
    try {
      const a = i.__wbindgen_add_to_stack_pointer(-16);
      i.version(a);
      var e = T().getInt32(a + 0, true), r = T().getInt32(a + 4, true);
      return n = e, t = r, Tr(e, r);
    } finally {
      i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_1(n, t, 1);
    }
  }
  function c(n, t) {
    if (!(n instanceof t)) throw new Error(`expected instance of ${t.name}`);
  }
  let E = 128;
  function x(n) {
    if (E == 1) throw new Error("out of js stack");
    return v[--E] = n, E;
  }
  let yt = null;
  function Ki() {
    return (yt === null || yt.byteLength === 0) && (yt = new Int32Array(i.memory.buffer)), yt;
  }
  function Yi(n, t) {
    return n = n >>> 0, Ki().subarray(n / 4, n / 4 + t);
  }
  let St = null;
  function zr() {
    return (St === null || St.byteLength === 0) && (St = new Float32Array(i.memory.buffer)), St;
  }
  function Ke(n, t) {
    return n = n >>> 0, zr().subarray(n / 4, n / 4 + t);
  }
  let Rt = null;
  function Mr() {
    return (Rt === null || Rt.byteLength === 0) && (Rt = new Uint32Array(i.memory.buffer)), Rt;
  }
  function Zi(n, t) {
    return n = n >>> 0, Mr().subarray(n / 4, n / 4 + t);
  }
  let N = 0;
  function _t(n, t) {
    const e = t(n.length * 4, 4) >>> 0;
    return Mr().set(n, e / 4), N = n.length, e;
  }
  function $(n, t) {
    const e = t(n.length * 4, 4) >>> 0;
    return zr().set(n, e / 4), N = n.length, e;
  }
  const Ap = Object.freeze({
    Vertex: 0,
    0: "Vertex",
    Edge: 1,
    1: "Edge",
    Face: 2,
    2: "Face",
    Unknown: 3,
    3: "Unknown"
  }), zt = Object.freeze({
    LinX: 0,
    0: "LinX",
    LinY: 1,
    1: "LinY",
    LinZ: 2,
    2: "LinZ",
    AngX: 3,
    3: "AngX",
    AngY: 4,
    4: "AngY",
    AngZ: 5,
    5: "AngZ"
  }), q = Object.freeze({
    Revolute: 0,
    0: "Revolute",
    Fixed: 1,
    1: "Fixed",
    Prismatic: 2,
    2: "Prismatic",
    Rope: 3,
    3: "Rope",
    Spring: 4,
    4: "Spring",
    Spherical: 5,
    5: "Spherical",
    Generic: 6,
    6: "Generic"
  }), Ip = Object.freeze({
    AccelerationBased: 0,
    0: "AccelerationBased",
    ForceBased: 1,
    1: "ForceBased"
  }), xp = Object.freeze({
    Dynamic: 0,
    0: "Dynamic",
    Fixed: 1,
    1: "Fixed",
    KinematicPositionBased: 2,
    2: "KinematicPositionBased",
    KinematicVelocityBased: 3,
    3: "KinematicVelocityBased"
  }), k = Object.freeze({
    Ball: 0,
    0: "Ball",
    Cuboid: 1,
    1: "Cuboid",
    Capsule: 2,
    2: "Capsule",
    Segment: 3,
    3: "Segment",
    Polyline: 4,
    4: "Polyline",
    Triangle: 5,
    5: "Triangle",
    TriMesh: 6,
    6: "TriMesh",
    HeightField: 7,
    7: "HeightField",
    Compound: 8,
    8: "Compound",
    ConvexPolyhedron: 9,
    9: "ConvexPolyhedron",
    Cylinder: 10,
    10: "Cylinder",
    Cone: 11,
    11: "Cone",
    RoundCuboid: 12,
    12: "RoundCuboid",
    RoundTriangle: 13,
    13: "RoundTriangle",
    RoundCylinder: 14,
    14: "RoundCylinder",
    RoundCone: 15,
    15: "RoundCone",
    RoundConvexPolyhedron: 16,
    16: "RoundConvexPolyhedron",
    HalfSpace: 17,
    17: "HalfSpace",
    Voxels: 18,
    18: "Voxels"
  }), $i = Object.freeze({
    PseudoBall: 0,
    0: "PseudoBall",
    PseudoCube: 1,
    1: "PseudoCube"
  }), Yt = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawbroadphase_free(n >>> 0, 1));
  class rt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(rt.prototype);
      return e.__wbg_ptr = t, Yt.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Yt.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawbroadphase_free(t, 0);
    }
    constructor() {
      const t = i.rawbroadphase_new();
      return this.__wbg_ptr = t >>> 0, Yt.register(this, this.__wbg_ptr, this), this;
    }
  }
  const Ye = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawccdsolver_free(n >>> 0, 1));
  class _e {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Ye.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawccdsolver_free(t, 0);
    }
    constructor() {
      const t = i.rawccdsolver_new();
      return this.__wbg_ptr = t >>> 0, Ye.register(this, this.__wbg_ptr, this), this;
    }
  }
  const Ze = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcharactercollision_free(n >>> 0, 1));
  class kr {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Ze.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcharactercollision_free(t, 0);
    }
    constructor() {
      const t = i.rawcharactercollision_new();
      return this.__wbg_ptr = t >>> 0, Ze.register(this, this.__wbg_ptr, this), this;
    }
    handle() {
      return i.rawcharactercollision_handle(this.__wbg_ptr);
    }
    translationDeltaApplied() {
      const t = i.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr);
      return l.__wrap(t);
    }
    translationDeltaRemaining() {
      const t = i.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr);
      return l.__wrap(t);
    }
    toi() {
      return i.rawcharactercollision_toi(this.__wbg_ptr);
    }
    worldWitness1() {
      const t = i.rawcharactercollision_worldWitness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    worldWitness2() {
      const t = i.rawcharactercollision_worldWitness2(this.__wbg_ptr);
      return l.__wrap(t);
    }
    worldNormal1() {
      const t = i.rawcharactercollision_worldNormal1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    worldNormal2() {
      const t = i.rawcharactercollision_worldNormal2(this.__wbg_ptr);
      return l.__wrap(t);
    }
  }
  const Zt = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcolliderset_free(n >>> 0, 1));
  class j {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(j.prototype);
      return e.__wbg_ptr = t, Zt.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Zt.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcolliderset_free(t, 0);
    }
    coTranslation(t) {
      const e = i.rawcolliderset_coTranslation(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    coRotation(t) {
      const e = i.rawcolliderset_coRotation(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    coSetTranslation(t, e, r, a) {
      i.rawcolliderset_coSetTranslation(this.__wbg_ptr, t, e, r, a);
    }
    coSetTranslationWrtParent(t, e, r, a) {
      i.rawcolliderset_coSetTranslationWrtParent(this.__wbg_ptr, t, e, r, a);
    }
    coSetRotation(t, e, r, a, o) {
      i.rawcolliderset_coSetRotation(this.__wbg_ptr, t, e, r, a, o);
    }
    coSetRotationWrtParent(t, e, r, a, o) {
      i.rawcolliderset_coSetRotationWrtParent(this.__wbg_ptr, t, e, r, a, o);
    }
    coIsSensor(t) {
      return i.rawcolliderset_coIsSensor(this.__wbg_ptr, t) !== 0;
    }
    coShapeType(t) {
      return i.rawcolliderset_coShapeType(this.__wbg_ptr, t);
    }
    coHalfspaceNormal(t) {
      const e = i.rawcolliderset_coHalfspaceNormal(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    coHalfExtents(t) {
      const e = i.rawcolliderset_coHalfExtents(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    coSetHalfExtents(t, e) {
      c(e, l), i.rawcolliderset_coSetHalfExtents(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    coRadius(t) {
      const e = i.rawcolliderset_coRadius(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coSetRadius(t, e) {
      i.rawcolliderset_coSetRadius(this.__wbg_ptr, t, e);
    }
    coHalfHeight(t) {
      const e = i.rawcolliderset_coHalfHeight(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coSetHalfHeight(t, e) {
      i.rawcolliderset_coSetHalfHeight(this.__wbg_ptr, t, e);
    }
    coRoundRadius(t) {
      const e = i.rawcolliderset_coRoundRadius(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coSetRoundRadius(t, e) {
      i.rawcolliderset_coSetRoundRadius(this.__wbg_ptr, t, e);
    }
    coVoxelData(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawcolliderset_coVoxelData(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getInt32(a + 4, true);
        let o;
        return e !== 0 && (o = Yi(e, r).slice(), i.__wbindgen_export_1(e, r * 4, 4)), o;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    coVoxelPrimitiveGeometry(t) {
      const e = i.rawcolliderset_coVoxelPrimitiveGeometry(this.__wbg_ptr, t);
      return e === 2 ? void 0 : e;
    }
    coVoxelSize(t) {
      const e = i.rawcolliderset_coVoxelSize(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    coSetVoxel(t, e, r, a, o) {
      i.rawcolliderset_coSetVoxel(this.__wbg_ptr, t, e, r, a, o);
    }
    coVertices(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawcolliderset_coVertices(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getInt32(a + 4, true);
        let o;
        return e !== 0 && (o = Ke(e, r).slice(), i.__wbindgen_export_1(e, r * 4, 4)), o;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    coIndices(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawcolliderset_coIndices(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getInt32(a + 4, true);
        let o;
        return e !== 0 && (o = Zi(e, r).slice(), i.__wbindgen_export_1(e, r * 4, 4)), o;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    coTriMeshFlags(t) {
      const e = i.rawcolliderset_coTriMeshFlags(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coHeightFieldFlags(t) {
      const e = i.rawcolliderset_coHeightFieldFlags(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coHeightfieldHeights(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawcolliderset_coHeightfieldHeights(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getInt32(a + 4, true);
        let o;
        return e !== 0 && (o = Ke(e, r).slice(), i.__wbindgen_export_1(e, r * 4, 4)), o;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    coHeightfieldScale(t) {
      const e = i.rawcolliderset_coHeightfieldScale(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    coHeightfieldNRows(t) {
      const e = i.rawcolliderset_coHeightfieldNRows(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coHeightfieldNCols(t) {
      const e = i.rawcolliderset_coHeightfieldNCols(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    coParent(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawcolliderset_coParent(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getFloat64(a + 8, true);
        return e === 0 ? void 0 : r;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    coSetEnabled(t, e) {
      i.rawcolliderset_coSetEnabled(this.__wbg_ptr, t, e);
    }
    coIsEnabled(t) {
      return i.rawcolliderset_coIsEnabled(this.__wbg_ptr, t) !== 0;
    }
    coSetContactSkin(t, e) {
      i.rawcolliderset_coSetContactSkin(this.__wbg_ptr, t, e);
    }
    coContactSkin(t) {
      return i.rawcolliderset_coContactSkin(this.__wbg_ptr, t);
    }
    coFriction(t) {
      return i.rawcolliderset_coFriction(this.__wbg_ptr, t);
    }
    coRestitution(t) {
      return i.rawcolliderset_coRestitution(this.__wbg_ptr, t);
    }
    coDensity(t) {
      return i.rawcolliderset_coDensity(this.__wbg_ptr, t);
    }
    coMass(t) {
      return i.rawcolliderset_coMass(this.__wbg_ptr, t);
    }
    coVolume(t) {
      return i.rawcolliderset_coVolume(this.__wbg_ptr, t);
    }
    coCollisionGroups(t) {
      return i.rawcolliderset_coCollisionGroups(this.__wbg_ptr, t) >>> 0;
    }
    coSolverGroups(t) {
      return i.rawcolliderset_coSolverGroups(this.__wbg_ptr, t) >>> 0;
    }
    coActiveHooks(t) {
      return i.rawcolliderset_coActiveHooks(this.__wbg_ptr, t) >>> 0;
    }
    coActiveCollisionTypes(t) {
      return i.rawcolliderset_coActiveCollisionTypes(this.__wbg_ptr, t);
    }
    coActiveEvents(t) {
      return i.rawcolliderset_coActiveEvents(this.__wbg_ptr, t) >>> 0;
    }
    coContactForceEventThreshold(t) {
      return i.rawcolliderset_coContactForceEventThreshold(this.__wbg_ptr, t);
    }
    coContainsPoint(t, e) {
      return c(e, l), i.rawcolliderset_coContainsPoint(this.__wbg_ptr, t, e.__wbg_ptr) !== 0;
    }
    coCastShape(t, e, r, a, o, _, d, h, p) {
      c(e, l), c(r, m), c(a, l), c(o, R), c(_, l);
      const u = i.rawcolliderset_coCastShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d, h, p);
      return u === 0 ? void 0 : Dt.__wrap(u);
    }
    coCastCollider(t, e, r, a, o, _, d) {
      c(e, l), c(a, l);
      const h = i.rawcolliderset_coCastCollider(this.__wbg_ptr, t, e.__wbg_ptr, r, a.__wbg_ptr, o, _, d);
      return h === 0 ? void 0 : Mt.__wrap(h);
    }
    coIntersectsShape(t, e, r, a) {
      return c(e, m), c(r, l), c(a, R), i.rawcolliderset_coIntersectsShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr) !== 0;
    }
    coContactShape(t, e, r, a, o) {
      c(e, m), c(r, l), c(a, R);
      const _ = i.rawcolliderset_coContactShape(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o);
      return _ === 0 ? void 0 : wt.__wrap(_);
    }
    coContactCollider(t, e, r) {
      const a = i.rawcolliderset_coContactCollider(this.__wbg_ptr, t, e, r);
      return a === 0 ? void 0 : wt.__wrap(a);
    }
    coProjectPoint(t, e, r) {
      c(e, l);
      const a = i.rawcolliderset_coProjectPoint(this.__wbg_ptr, t, e.__wbg_ptr, r);
      return kt.__wrap(a);
    }
    coIntersectsRay(t, e, r, a) {
      return c(e, l), c(r, l), i.rawcolliderset_coIntersectsRay(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a) !== 0;
    }
    coCastRay(t, e, r, a, o) {
      return c(e, l), c(r, l), i.rawcolliderset_coCastRay(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a, o);
    }
    coCastRayAndGetNormal(t, e, r, a, o) {
      c(e, l), c(r, l);
      const _ = i.rawcolliderset_coCastRayAndGetNormal(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a, o);
      return _ === 0 ? void 0 : Ht.__wrap(_);
    }
    coSetSensor(t, e) {
      i.rawcolliderset_coSetSensor(this.__wbg_ptr, t, e);
    }
    coSetRestitution(t, e) {
      i.rawcolliderset_coSetRestitution(this.__wbg_ptr, t, e);
    }
    coSetFriction(t, e) {
      i.rawcolliderset_coSetFriction(this.__wbg_ptr, t, e);
    }
    coFrictionCombineRule(t) {
      return i.rawcolliderset_coFrictionCombineRule(this.__wbg_ptr, t) >>> 0;
    }
    coSetFrictionCombineRule(t, e) {
      i.rawcolliderset_coSetFrictionCombineRule(this.__wbg_ptr, t, e);
    }
    coRestitutionCombineRule(t) {
      return i.rawcolliderset_coRestitutionCombineRule(this.__wbg_ptr, t) >>> 0;
    }
    coSetRestitutionCombineRule(t, e) {
      i.rawcolliderset_coSetRestitutionCombineRule(this.__wbg_ptr, t, e);
    }
    coSetCollisionGroups(t, e) {
      i.rawcolliderset_coSetCollisionGroups(this.__wbg_ptr, t, e);
    }
    coSetSolverGroups(t, e) {
      i.rawcolliderset_coSetSolverGroups(this.__wbg_ptr, t, e);
    }
    coSetActiveHooks(t, e) {
      i.rawcolliderset_coSetActiveHooks(this.__wbg_ptr, t, e);
    }
    coSetActiveEvents(t, e) {
      i.rawcolliderset_coSetActiveEvents(this.__wbg_ptr, t, e);
    }
    coSetActiveCollisionTypes(t, e) {
      i.rawcolliderset_coSetActiveCollisionTypes(this.__wbg_ptr, t, e);
    }
    coSetShape(t, e) {
      c(e, m), i.rawcolliderset_coSetShape(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    coSetContactForceEventThreshold(t, e) {
      i.rawcolliderset_coSetContactForceEventThreshold(this.__wbg_ptr, t, e);
    }
    coSetDensity(t, e) {
      i.rawcolliderset_coSetDensity(this.__wbg_ptr, t, e);
    }
    coSetMass(t, e) {
      i.rawcolliderset_coSetMass(this.__wbg_ptr, t, e);
    }
    coSetMassProperties(t, e, r, a, o) {
      c(r, l), c(a, l), c(o, R), i.rawcolliderset_coSetMassProperties(this.__wbg_ptr, t, e, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr);
    }
    constructor() {
      const t = i.rawcolliderset_new();
      return this.__wbg_ptr = t >>> 0, Zt.register(this, this.__wbg_ptr, this), this;
    }
    len() {
      return i.rawcolliderset_len(this.__wbg_ptr) >>> 0;
    }
    contains(t) {
      return i.rawcolliderset_contains(this.__wbg_ptr, t) !== 0;
    }
    createCollider(t, e, r, a, o, _, d, h, p, u, g, b, y, A, D, G, W, B, X, Bt, Ot, qt, Ut, Vt, mt) {
      try {
        const Jt = i.__wbindgen_add_to_stack_pointer(-16);
        c(e, m), c(r, l), c(a, R), c(d, l), c(h, l), c(p, R), c(mt, I), i.rawcolliderset_createCollider(Jt, this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _, d.__wbg_ptr, h.__wbg_ptr, p.__wbg_ptr, u, g, b, y, A, D, G, W, B, X, Bt, Ot, qt, Ut, Vt, mt.__wbg_ptr);
        var Xt = T().getInt32(Jt + 0, true), Xe = T().getFloat64(Jt + 8, true);
        return Xt === 0 ? void 0 : Xe;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    remove(t, e, r, a) {
      c(e, Y), c(r, I), i.rawcolliderset_remove(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a);
    }
    isHandleValid(t) {
      return i.rawcolliderset_contains(this.__wbg_ptr, t) !== 0;
    }
    forEachColliderHandle(t) {
      try {
        i.rawcolliderset_forEachColliderHandle(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
  }
  const $e = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcollidershapecasthit_free(n >>> 0, 1));
  class Mt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Mt.prototype);
      return e.__wbg_ptr = t, $e.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, $e.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcollidershapecasthit_free(t, 0);
    }
    colliderHandle() {
      return i.rawcharactercollision_handle(this.__wbg_ptr);
    }
    time_of_impact() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
    witness1() {
      const t = i.rawcollidershapecasthit_witness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    witness2() {
      const t = i.rawcollidershapecasthit_witness2(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal1() {
      const t = i.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal2() {
      const t = i.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr);
      return l.__wrap(t);
    }
  }
  const Qe = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcontactforceevent_free(n >>> 0, 1));
  class Ce {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Ce.prototype);
      return e.__wbg_ptr = t, Qe.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Qe.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcontactforceevent_free(t, 0);
    }
    collider1() {
      return i.rawcharactercollision_handle(this.__wbg_ptr);
    }
    collider2() {
      return i.rawcontactforceevent_collider2(this.__wbg_ptr);
    }
    total_force() {
      const t = i.rawcontactforceevent_total_force(this.__wbg_ptr);
      return l.__wrap(t);
    }
    total_force_magnitude() {
      return i.rawcontactforceevent_total_force_magnitude(this.__wbg_ptr);
    }
    max_force_direction() {
      const t = i.rawcontactforceevent_max_force_direction(this.__wbg_ptr);
      return l.__wrap(t);
    }
    max_force_magnitude() {
      return i.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr);
    }
  }
  const tr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcontactmanifold_free(n >>> 0, 1));
  class Ee {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Ee.prototype);
      return e.__wbg_ptr = t, tr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, tr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcontactmanifold_free(t, 0);
    }
    normal() {
      const t = i.rawcontactmanifold_normal(this.__wbg_ptr);
      return l.__wrap(t);
    }
    local_n1() {
      const t = i.rawcontactmanifold_local_n1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    local_n2() {
      const t = i.rawcontactmanifold_local_n2(this.__wbg_ptr);
      return l.__wrap(t);
    }
    subshape1() {
      return i.rawcontactmanifold_subshape1(this.__wbg_ptr) >>> 0;
    }
    subshape2() {
      return i.rawcontactmanifold_subshape2(this.__wbg_ptr) >>> 0;
    }
    num_contacts() {
      return i.rawcontactmanifold_num_contacts(this.__wbg_ptr) >>> 0;
    }
    contact_local_p1(t) {
      const e = i.rawcontactmanifold_contact_local_p1(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    contact_local_p2(t) {
      const e = i.rawcontactmanifold_contact_local_p2(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    contact_dist(t) {
      return i.rawcontactmanifold_contact_dist(this.__wbg_ptr, t);
    }
    contact_fid1(t) {
      return i.rawcontactmanifold_contact_fid1(this.__wbg_ptr, t) >>> 0;
    }
    contact_fid2(t) {
      return i.rawcontactmanifold_contact_fid2(this.__wbg_ptr, t) >>> 0;
    }
    contact_impulse(t) {
      return i.rawcontactmanifold_contact_impulse(this.__wbg_ptr, t);
    }
    contact_tangent_impulse_x(t) {
      return i.rawcontactmanifold_contact_tangent_impulse_x(this.__wbg_ptr, t);
    }
    contact_tangent_impulse_y(t) {
      return i.rawcontactmanifold_contact_tangent_impulse_y(this.__wbg_ptr, t);
    }
    num_solver_contacts() {
      return i.rawcontactmanifold_num_solver_contacts(this.__wbg_ptr) >>> 0;
    }
    solver_contact_point(t) {
      const e = i.rawcontactmanifold_solver_contact_point(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    solver_contact_dist(t) {
      return i.rawcontactmanifold_solver_contact_dist(this.__wbg_ptr, t);
    }
    solver_contact_friction(t) {
      return i.rawcontactmanifold_solver_contact_friction(this.__wbg_ptr, t);
    }
    solver_contact_restitution(t) {
      return i.rawcontactmanifold_solver_contact_restitution(this.__wbg_ptr, t);
    }
    solver_contact_tangent_velocity(t) {
      const e = i.rawcontactmanifold_solver_contact_tangent_velocity(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
  }
  const er = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawcontactpair_free(n >>> 0, 1));
  class Ae {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Ae.prototype);
      return e.__wbg_ptr = t, er.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, er.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawcontactpair_free(t, 0);
    }
    collider1() {
      return i.rawcontactpair_collider1(this.__wbg_ptr);
    }
    collider2() {
      return i.rawcontactpair_collider2(this.__wbg_ptr);
    }
    numContactManifolds() {
      return i.rawcontactpair_numContactManifolds(this.__wbg_ptr) >>> 0;
    }
    contactManifold(t) {
      const e = i.rawcontactpair_contactManifold(this.__wbg_ptr, t);
      return e === 0 ? void 0 : Ee.__wrap(e);
    }
  }
  const rr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawdebugrenderpipeline_free(n >>> 0, 1));
  class Qi {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, rr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawdebugrenderpipeline_free(t, 0);
    }
    constructor() {
      const t = i.rawdebugrenderpipeline_new();
      return this.__wbg_ptr = t >>> 0, rr.register(this, this.__wbg_ptr, this), this;
    }
    vertices() {
      const t = i.rawdebugrenderpipeline_vertices(this.__wbg_ptr);
      return lt(t);
    }
    colors() {
      const t = i.rawdebugrenderpipeline_colors(this.__wbg_ptr);
      return lt(t);
    }
    render(t, e, r, a, o) {
      c(t, I), c(e, j), c(r, K), c(a, Z), c(o, Q), i.rawdebugrenderpipeline_render(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr);
    }
  }
  const ir = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawdeserializedworld_free(n >>> 0, 1));
  class Ie {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Ie.prototype);
      return e.__wbg_ptr = t, ir.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ir.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawdeserializedworld_free(t, 0);
    }
    takeGravity() {
      const t = i.rawdeserializedworld_takeGravity(this.__wbg_ptr);
      return t === 0 ? void 0 : l.__wrap(t);
    }
    takeIntegrationParameters() {
      const t = i.rawdeserializedworld_takeIntegrationParameters(this.__wbg_ptr);
      return t === 0 ? void 0 : it.__wrap(t);
    }
    takeIslandManager() {
      const t = i.rawdeserializedworld_takeIslandManager(this.__wbg_ptr);
      return t === 0 ? void 0 : Y.__wrap(t);
    }
    takeBroadPhase() {
      const t = i.rawdeserializedworld_takeBroadPhase(this.__wbg_ptr);
      return t === 0 ? void 0 : rt.__wrap(t);
    }
    takeNarrowPhase() {
      const t = i.rawdeserializedworld_takeNarrowPhase(this.__wbg_ptr);
      return t === 0 ? void 0 : Q.__wrap(t);
    }
    takeBodies() {
      const t = i.rawdeserializedworld_takeBodies(this.__wbg_ptr);
      return t === 0 ? void 0 : I.__wrap(t);
    }
    takeColliders() {
      const t = i.rawdeserializedworld_takeColliders(this.__wbg_ptr);
      return t === 0 ? void 0 : j.__wrap(t);
    }
    takeImpulseJoints() {
      const t = i.rawdeserializedworld_takeImpulseJoints(this.__wbg_ptr);
      return t === 0 ? void 0 : K.__wrap(t);
    }
    takeMultibodyJoints() {
      const t = i.rawdeserializedworld_takeMultibodyJoints(this.__wbg_ptr);
      return t === 0 ? void 0 : Z.__wrap(t);
    }
  }
  const nr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawdynamicraycastvehiclecontroller_free(n >>> 0, 1));
  class tn {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, nr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawdynamicraycastvehiclecontroller_free(t, 0);
    }
    constructor(t) {
      const e = i.rawdynamicraycastvehiclecontroller_new(t);
      return this.__wbg_ptr = e >>> 0, nr.register(this, this.__wbg_ptr, this), this;
    }
    current_vehicle_speed() {
      return i.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr);
    }
    chassis() {
      return i.rawdynamicraycastvehiclecontroller_chassis(this.__wbg_ptr);
    }
    index_up_axis() {
      return i.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr) >>> 0;
    }
    set_index_up_axis(t) {
      i.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr, t);
    }
    index_forward_axis() {
      return i.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr) >>> 0;
    }
    set_index_forward_axis(t) {
      i.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr, t);
    }
    add_wheel(t, e, r, a, o) {
      c(t, l), c(e, l), c(r, l), i.rawdynamicraycastvehiclecontroller_add_wheel(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a, o);
    }
    num_wheels() {
      return i.rawdynamicraycastvehiclecontroller_num_wheels(this.__wbg_ptr) >>> 0;
    }
    update_vehicle(t, e, r, a, o, _, d) {
      try {
        c(e, I), c(r, j), c(a, xe), i.rawdynamicraycastvehiclecontroller_update_vehicle(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, f(_) ? 4294967297 : _ >>> 0, x(d));
      } finally {
        v[E++] = void 0;
      }
    }
    wheel_chassis_connection_point_cs(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    set_wheel_chassis_connection_point_cs(t, e) {
      c(e, l), i.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    wheel_suspension_rest_length(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_suspension_rest_length(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length(this.__wbg_ptr, t, e);
    }
    wheel_max_suspension_travel(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_max_suspension_travel(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel(this.__wbg_ptr, t, e);
    }
    wheel_radius(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_radius(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_radius(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_radius(this.__wbg_ptr, t, e);
    }
    wheel_suspension_stiffness(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_suspension_stiffness(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness(this.__wbg_ptr, t, e);
    }
    wheel_suspension_compression(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_compression(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_suspension_compression(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression(this.__wbg_ptr, t, e);
    }
    wheel_suspension_relaxation(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_suspension_relaxation(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation(this.__wbg_ptr, t, e);
    }
    wheel_max_suspension_force(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_max_suspension_force(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force(this.__wbg_ptr, t, e);
    }
    wheel_brake(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_brake(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_brake(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_brake(this.__wbg_ptr, t, e);
    }
    wheel_steering(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_steering(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_steering(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_steering(this.__wbg_ptr, t, e);
    }
    wheel_engine_force(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_engine_force(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_engine_force(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_engine_force(this.__wbg_ptr, t, e);
    }
    wheel_direction_cs(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_direction_cs(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    set_wheel_direction_cs(t, e) {
      c(e, l), i.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    wheel_axle_cs(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_axle_cs(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    set_wheel_axle_cs(t, e) {
      c(e, l), i.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    wheel_friction_slip(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_friction_slip(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_friction_slip(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip(this.__wbg_ptr, t, e);
    }
    wheel_side_friction_stiffness(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    set_wheel_side_friction_stiffness(t, e) {
      i.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness(this.__wbg_ptr, t, e);
    }
    wheel_rotation(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_rotation(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    wheel_forward_impulse(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_forward_impulse(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    wheel_side_impulse(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_side_impulse(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    wheel_suspension_force(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_force(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    wheel_contact_normal_ws(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    wheel_contact_point_ws(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    wheel_suspension_length(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_suspension_length(this.__wbg_ptr, t);
      return e === 4294967297 ? void 0 : e;
    }
    wheel_hard_point_ws(t) {
      const e = i.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws(this.__wbg_ptr, t);
      return e === 0 ? void 0 : l.__wrap(e);
    }
    wheel_is_in_contact(t) {
      return i.rawdynamicraycastvehiclecontroller_wheel_is_in_contact(this.__wbg_ptr, t) !== 0;
    }
    wheel_ground_object(t) {
      try {
        const a = i.__wbindgen_add_to_stack_pointer(-16);
        i.rawdynamicraycastvehiclecontroller_wheel_ground_object(a, this.__wbg_ptr, t);
        var e = T().getInt32(a + 0, true), r = T().getFloat64(a + 8, true);
        return e === 0 ? void 0 : r;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
  }
  const ar = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_raweventqueue_free(n >>> 0, 1));
  class Lr {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ar.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_raweventqueue_free(t, 0);
    }
    constructor(t) {
      const e = i.raweventqueue_new(t);
      return this.__wbg_ptr = e >>> 0, ar.register(this, this.__wbg_ptr, this), this;
    }
    drainCollisionEvents(t) {
      try {
        i.raweventqueue_drainCollisionEvents(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
    drainContactForceEvents(t) {
      try {
        i.raweventqueue_drainContactForceEvents(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
    clear() {
      i.raweventqueue_clear(this.__wbg_ptr);
    }
  }
  const sr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawgenericjoint_free(n >>> 0, 1));
  class L {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(L.prototype);
      return e.__wbg_ptr = t, sr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, sr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawgenericjoint_free(t, 0);
    }
    static generic(t, e, r, a) {
      c(t, l), c(e, l), c(r, l);
      const o = i.rawgenericjoint_generic(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a);
      return o === 0 ? void 0 : L.__wrap(o);
    }
    static spring(t, e, r, a, o) {
      c(a, l), c(o, l);
      const _ = i.rawgenericjoint_spring(t, e, r, a.__wbg_ptr, o.__wbg_ptr);
      return L.__wrap(_);
    }
    static rope(t, e, r) {
      c(e, l), c(r, l);
      const a = i.rawgenericjoint_rope(t, e.__wbg_ptr, r.__wbg_ptr);
      return L.__wrap(a);
    }
    static spherical(t, e) {
      c(t, l), c(e, l);
      const r = i.rawgenericjoint_spherical(t.__wbg_ptr, e.__wbg_ptr);
      return L.__wrap(r);
    }
    static prismatic(t, e, r, a, o, _) {
      c(t, l), c(e, l), c(r, l);
      const d = i.rawgenericjoint_prismatic(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a, o, _);
      return d === 0 ? void 0 : L.__wrap(d);
    }
    static fixed(t, e, r, a) {
      c(t, l), c(e, R), c(r, l), c(a, R);
      const o = i.rawgenericjoint_fixed(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr);
      return L.__wrap(o);
    }
    static revolute(t, e, r) {
      c(t, l), c(e, l), c(r, l);
      const a = i.rawgenericjoint_revolute(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr);
      return a === 0 ? void 0 : L.__wrap(a);
    }
  }
  const $t = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawimpulsejointset_free(n >>> 0, 1));
  class K {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(K.prototype);
      return e.__wbg_ptr = t, $t.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, $t.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawimpulsejointset_free(t, 0);
    }
    jointType(t) {
      return i.rawimpulsejointset_jointType(this.__wbg_ptr, t);
    }
    jointBodyHandle1(t) {
      return i.rawimpulsejointset_jointBodyHandle1(this.__wbg_ptr, t);
    }
    jointBodyHandle2(t) {
      return i.rawimpulsejointset_jointBodyHandle2(this.__wbg_ptr, t);
    }
    jointFrameX1(t) {
      const e = i.rawimpulsejointset_jointFrameX1(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    jointFrameX2(t) {
      const e = i.rawimpulsejointset_jointFrameX2(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    jointAnchor1(t) {
      const e = i.rawimpulsejointset_jointAnchor1(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    jointAnchor2(t) {
      const e = i.rawimpulsejointset_jointAnchor2(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    jointSetAnchor1(t, e) {
      c(e, l), i.rawimpulsejointset_jointSetAnchor1(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    jointSetAnchor2(t, e) {
      c(e, l), i.rawimpulsejointset_jointSetAnchor2(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    jointContactsEnabled(t) {
      return i.rawimpulsejointset_jointContactsEnabled(this.__wbg_ptr, t) !== 0;
    }
    jointSetContactsEnabled(t, e) {
      i.rawimpulsejointset_jointSetContactsEnabled(this.__wbg_ptr, t, e);
    }
    jointLimitsEnabled(t, e) {
      return i.rawimpulsejointset_jointLimitsEnabled(this.__wbg_ptr, t, e) !== 0;
    }
    jointLimitsMin(t, e) {
      return i.rawimpulsejointset_jointLimitsMin(this.__wbg_ptr, t, e);
    }
    jointLimitsMax(t, e) {
      return i.rawimpulsejointset_jointLimitsMax(this.__wbg_ptr, t, e);
    }
    jointSetLimits(t, e, r, a) {
      i.rawimpulsejointset_jointSetLimits(this.__wbg_ptr, t, e, r, a);
    }
    jointConfigureMotorModel(t, e, r) {
      i.rawimpulsejointset_jointConfigureMotorModel(this.__wbg_ptr, t, e, r);
    }
    jointConfigureMotorVelocity(t, e, r, a) {
      i.rawimpulsejointset_jointConfigureMotorVelocity(this.__wbg_ptr, t, e, r, a);
    }
    jointConfigureMotorPosition(t, e, r, a, o) {
      i.rawimpulsejointset_jointConfigureMotorPosition(this.__wbg_ptr, t, e, r, a, o);
    }
    jointConfigureMotor(t, e, r, a, o, _) {
      i.rawimpulsejointset_jointConfigureMotor(this.__wbg_ptr, t, e, r, a, o, _);
    }
    constructor() {
      const t = i.rawimpulsejointset_new();
      return this.__wbg_ptr = t >>> 0, $t.register(this, this.__wbg_ptr, this), this;
    }
    createJoint(t, e, r, a) {
      return c(t, L), i.rawimpulsejointset_createJoint(this.__wbg_ptr, t.__wbg_ptr, e, r, a);
    }
    remove(t, e) {
      i.rawimpulsejointset_remove(this.__wbg_ptr, t, e);
    }
    len() {
      return i.rawimpulsejointset_len(this.__wbg_ptr) >>> 0;
    }
    contains(t) {
      return i.rawimpulsejointset_contains(this.__wbg_ptr, t) !== 0;
    }
    forEachJointHandle(t) {
      try {
        i.rawimpulsejointset_forEachJointHandle(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
    forEachJointAttachedToRigidBody(t, e) {
      try {
        i.rawimpulsejointset_forEachJointAttachedToRigidBody(this.__wbg_ptr, t, x(e));
      } finally {
        v[E++] = void 0;
      }
    }
  }
  const Qt = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawintegrationparameters_free(n >>> 0, 1));
  class it {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(it.prototype);
      return e.__wbg_ptr = t, Qt.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Qt.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawintegrationparameters_free(t, 0);
    }
    constructor() {
      const t = i.rawintegrationparameters_new();
      return this.__wbg_ptr = t >>> 0, Qt.register(this, this.__wbg_ptr, this), this;
    }
    get dt() {
      return i.rawintegrationparameters_dt(this.__wbg_ptr);
    }
    get contact_erp() {
      return i.rawintegrationparameters_contact_erp(this.__wbg_ptr);
    }
    get normalizedAllowedLinearError() {
      return i.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr);
    }
    get normalizedPredictionDistance() {
      return i.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr);
    }
    get numSolverIterations() {
      return i.rawintegrationparameters_numSolverIterations(this.__wbg_ptr) >>> 0;
    }
    get numAdditionalFrictionIterations() {
      return i.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr) >>> 0;
    }
    get numInternalPgsIterations() {
      return i.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr) >>> 0;
    }
    get minIslandSize() {
      return i.rawintegrationparameters_minIslandSize(this.__wbg_ptr) >>> 0;
    }
    get maxCcdSubsteps() {
      return i.rawintegrationparameters_maxCcdSubsteps(this.__wbg_ptr) >>> 0;
    }
    get lengthUnit() {
      return i.rawintegrationparameters_lengthUnit(this.__wbg_ptr);
    }
    set dt(t) {
      i.rawintegrationparameters_set_dt(this.__wbg_ptr, t);
    }
    set contact_natural_frequency(t) {
      i.rawintegrationparameters_set_contact_natural_frequency(this.__wbg_ptr, t);
    }
    set normalizedAllowedLinearError(t) {
      i.rawintegrationparameters_set_normalizedAllowedLinearError(this.__wbg_ptr, t);
    }
    set normalizedPredictionDistance(t) {
      i.rawintegrationparameters_set_normalizedPredictionDistance(this.__wbg_ptr, t);
    }
    set numSolverIterations(t) {
      i.rawintegrationparameters_set_numSolverIterations(this.__wbg_ptr, t);
    }
    set numAdditionalFrictionIterations(t) {
      i.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr, t);
    }
    set numInternalPgsIterations(t) {
      i.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr, t);
    }
    set minIslandSize(t) {
      i.rawintegrationparameters_set_minIslandSize(this.__wbg_ptr, t);
    }
    set maxCcdSubsteps(t) {
      i.rawintegrationparameters_set_maxCcdSubsteps(this.__wbg_ptr, t);
    }
    set lengthUnit(t) {
      i.rawintegrationparameters_set_lengthUnit(this.__wbg_ptr, t);
    }
    switchToStandardPgsSolver() {
      i.rawintegrationparameters_switchToStandardPgsSolver(this.__wbg_ptr);
    }
    switchToSmallStepsPgsSolver() {
      i.rawintegrationparameters_switchToSmallStepsPgsSolver(this.__wbg_ptr);
    }
    switchToSmallStepsPgsSolverWithoutWarmstart() {
      i.rawintegrationparameters_switchToSmallStepsPgsSolverWithoutWarmstart(this.__wbg_ptr);
    }
  }
  const te = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawislandmanager_free(n >>> 0, 1));
  class Y {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Y.prototype);
      return e.__wbg_ptr = t, te.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, te.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawislandmanager_free(t, 0);
    }
    constructor() {
      const t = i.rawislandmanager_new();
      return this.__wbg_ptr = t >>> 0, te.register(this, this.__wbg_ptr, this), this;
    }
    forEachActiveRigidBodyHandle(t) {
      try {
        i.rawislandmanager_forEachActiveRigidBodyHandle(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
  }
  const or = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawkinematiccharactercontroller_free(n >>> 0, 1));
  class en {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, or.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawkinematiccharactercontroller_free(t, 0);
    }
    constructor(t) {
      const e = i.rawkinematiccharactercontroller_new(t);
      return this.__wbg_ptr = e >>> 0, or.register(this, this.__wbg_ptr, this), this;
    }
    up() {
      const t = i.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr);
      return l.__wrap(t);
    }
    setUp(t) {
      c(t, l), i.rawkinematiccharactercontroller_setUp(this.__wbg_ptr, t.__wbg_ptr);
    }
    normalNudgeFactor() {
      return i.rawkinematiccharactercontroller_normalNudgeFactor(this.__wbg_ptr);
    }
    setNormalNudgeFactor(t) {
      i.rawkinematiccharactercontroller_setNormalNudgeFactor(this.__wbg_ptr, t);
    }
    offset() {
      return i.rawintegrationparameters_dt(this.__wbg_ptr);
    }
    setOffset(t) {
      i.rawkinematiccharactercontroller_setOffset(this.__wbg_ptr, t);
    }
    slideEnabled() {
      return i.rawkinematiccharactercontroller_slideEnabled(this.__wbg_ptr) !== 0;
    }
    setSlideEnabled(t) {
      i.rawkinematiccharactercontroller_setSlideEnabled(this.__wbg_ptr, t);
    }
    autostepMaxHeight() {
      const t = i.rawkinematiccharactercontroller_autostepMaxHeight(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
    autostepMinWidth() {
      const t = i.rawkinematiccharactercontroller_autostepMinWidth(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
    autostepIncludesDynamicBodies() {
      const t = i.rawkinematiccharactercontroller_autostepIncludesDynamicBodies(this.__wbg_ptr);
      return t === 16777215 ? void 0 : t !== 0;
    }
    autostepEnabled() {
      return i.rawkinematiccharactercontroller_autostepEnabled(this.__wbg_ptr) !== 0;
    }
    enableAutostep(t, e, r) {
      i.rawkinematiccharactercontroller_enableAutostep(this.__wbg_ptr, t, e, r);
    }
    disableAutostep() {
      i.rawkinematiccharactercontroller_disableAutostep(this.__wbg_ptr);
    }
    maxSlopeClimbAngle() {
      return i.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr);
    }
    setMaxSlopeClimbAngle(t) {
      i.rawkinematiccharactercontroller_setMaxSlopeClimbAngle(this.__wbg_ptr, t);
    }
    minSlopeSlideAngle() {
      return i.rawkinematiccharactercontroller_minSlopeSlideAngle(this.__wbg_ptr);
    }
    setMinSlopeSlideAngle(t) {
      i.rawkinematiccharactercontroller_setMinSlopeSlideAngle(this.__wbg_ptr, t);
    }
    snapToGroundDistance() {
      const t = i.rawkinematiccharactercontroller_snapToGroundDistance(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
    enableSnapToGround(t) {
      i.rawkinematiccharactercontroller_enableSnapToGround(this.__wbg_ptr, t);
    }
    disableSnapToGround() {
      i.rawkinematiccharactercontroller_disableSnapToGround(this.__wbg_ptr);
    }
    snapToGroundEnabled() {
      return i.rawkinematiccharactercontroller_snapToGroundEnabled(this.__wbg_ptr) !== 0;
    }
    computeColliderMovement(t, e, r, a, o, _, d, h, p, u, g) {
      try {
        c(e, I), c(r, j), c(a, xe), c(_, l), i.rawkinematiccharactercontroller_computeColliderMovement(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _.__wbg_ptr, d, f(h) ? 4294967297 : Math.fround(h), p, f(u) ? 4294967297 : u >>> 0, x(g));
      } finally {
        v[E++] = void 0;
      }
    }
    computedMovement() {
      const t = i.rawkinematiccharactercontroller_computedMovement(this.__wbg_ptr);
      return l.__wrap(t);
    }
    computedGrounded() {
      return i.rawkinematiccharactercontroller_computedGrounded(this.__wbg_ptr) !== 0;
    }
    numComputedCollisions() {
      return i.rawkinematiccharactercontroller_numComputedCollisions(this.__wbg_ptr) >>> 0;
    }
    computedCollision(t, e) {
      return c(e, kr), i.rawkinematiccharactercontroller_computedCollision(this.__wbg_ptr, t, e.__wbg_ptr) !== 0;
    }
  }
  const ee = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawmultibodyjointset_free(n >>> 0, 1));
  class Z {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Z.prototype);
      return e.__wbg_ptr = t, ee.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ee.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawmultibodyjointset_free(t, 0);
    }
    jointType(t) {
      return i.rawmultibodyjointset_jointType(this.__wbg_ptr, t);
    }
    jointFrameX1(t) {
      const e = i.rawmultibodyjointset_jointFrameX1(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    jointFrameX2(t) {
      const e = i.rawmultibodyjointset_jointFrameX2(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    jointAnchor1(t) {
      const e = i.rawmultibodyjointset_jointAnchor1(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    jointAnchor2(t) {
      const e = i.rawmultibodyjointset_jointAnchor2(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    jointContactsEnabled(t) {
      return i.rawmultibodyjointset_jointContactsEnabled(this.__wbg_ptr, t) !== 0;
    }
    jointSetContactsEnabled(t, e) {
      i.rawmultibodyjointset_jointSetContactsEnabled(this.__wbg_ptr, t, e);
    }
    jointLimitsEnabled(t, e) {
      return i.rawmultibodyjointset_jointLimitsEnabled(this.__wbg_ptr, t, e) !== 0;
    }
    jointLimitsMin(t, e) {
      return i.rawmultibodyjointset_jointLimitsMin(this.__wbg_ptr, t, e);
    }
    jointLimitsMax(t, e) {
      return i.rawmultibodyjointset_jointLimitsMax(this.__wbg_ptr, t, e);
    }
    constructor() {
      const t = i.rawmultibodyjointset_new();
      return this.__wbg_ptr = t >>> 0, ee.register(this, this.__wbg_ptr, this), this;
    }
    createJoint(t, e, r, a) {
      return c(t, L), i.rawmultibodyjointset_createJoint(this.__wbg_ptr, t.__wbg_ptr, e, r, a);
    }
    remove(t, e) {
      i.rawmultibodyjointset_remove(this.__wbg_ptr, t, e);
    }
    contains(t) {
      return i.rawmultibodyjointset_contains(this.__wbg_ptr, t) !== 0;
    }
    forEachJointHandle(t) {
      try {
        i.rawmultibodyjointset_forEachJointHandle(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
    forEachJointAttachedToRigidBody(t, e) {
      try {
        i.rawmultibodyjointset_forEachJointAttachedToRigidBody(this.__wbg_ptr, t, x(e));
      } finally {
        v[E++] = void 0;
      }
    }
  }
  const re = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawnarrowphase_free(n >>> 0, 1));
  class Q {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Q.prototype);
      return e.__wbg_ptr = t, re.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, re.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawnarrowphase_free(t, 0);
    }
    constructor() {
      const t = i.rawnarrowphase_new();
      return this.__wbg_ptr = t >>> 0, re.register(this, this.__wbg_ptr, this), this;
    }
    contact_pairs_with(t, e) {
      i.rawnarrowphase_contact_pairs_with(this.__wbg_ptr, t, z(e));
    }
    contact_pair(t, e) {
      const r = i.rawnarrowphase_contact_pair(this.__wbg_ptr, t, e);
      return r === 0 ? void 0 : Ae.__wrap(r);
    }
    intersection_pairs_with(t, e) {
      i.rawnarrowphase_intersection_pairs_with(this.__wbg_ptr, t, z(e));
    }
    intersection_pair(t, e) {
      return i.rawnarrowphase_intersection_pair(this.__wbg_ptr, t, e) !== 0;
    }
  }
  const _r = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawphysicspipeline_free(n >>> 0, 1));
  class rn {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, _r.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawphysicspipeline_free(t, 0);
    }
    constructor() {
      const t = i.rawphysicspipeline_new();
      return this.__wbg_ptr = t >>> 0, _r.register(this, this.__wbg_ptr, this), this;
    }
    step(t, e, r, a, o, _, d, h, p, u) {
      c(t, l), c(e, it), c(r, Y), c(a, rt), c(o, Q), c(_, I), c(d, j), c(h, K), c(p, Z), c(u, _e), i.rawphysicspipeline_step(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d.__wbg_ptr, h.__wbg_ptr, p.__wbg_ptr, u.__wbg_ptr);
    }
    stepWithEvents(t, e, r, a, o, _, d, h, p, u, g, b, y, A) {
      c(t, l), c(e, it), c(r, Y), c(a, rt), c(o, Q), c(_, I), c(d, j), c(h, K), c(p, Z), c(u, _e), c(g, Lr), i.rawphysicspipeline_stepWithEvents(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d.__wbg_ptr, h.__wbg_ptr, p.__wbg_ptr, u.__wbg_ptr, g.__wbg_ptr, z(b), z(y), z(A));
    }
  }
  const cr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawpidcontroller_free(n >>> 0, 1));
  class nn {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, cr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawpidcontroller_free(t, 0);
    }
    constructor(t, e, r, a) {
      const o = i.rawpidcontroller_new(t, e, r, a);
      return this.__wbg_ptr = o >>> 0, cr.register(this, this.__wbg_ptr, this), this;
    }
    set_kp(t, e) {
      i.rawpidcontroller_set_kp(this.__wbg_ptr, t, e);
    }
    set_ki(t, e) {
      i.rawpidcontroller_set_ki(this.__wbg_ptr, t, e);
    }
    set_kd(t, e) {
      i.rawpidcontroller_set_kd(this.__wbg_ptr, t, e);
    }
    set_axes_mask(t) {
      i.rawpidcontroller_set_axes_mask(this.__wbg_ptr, t);
    }
    reset_integrals() {
      i.rawpidcontroller_reset_integrals(this.__wbg_ptr);
    }
    apply_linear_correction(t, e, r, a, o) {
      c(e, I), c(a, l), c(o, l), i.rawpidcontroller_apply_linear_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, a.__wbg_ptr, o.__wbg_ptr);
    }
    apply_angular_correction(t, e, r, a, o) {
      c(e, I), c(a, R), c(o, l), i.rawpidcontroller_apply_angular_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, a.__wbg_ptr, o.__wbg_ptr);
    }
    linear_correction(t, e, r, a, o) {
      c(e, I), c(a, l), c(o, l);
      const _ = i.rawpidcontroller_linear_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, a.__wbg_ptr, o.__wbg_ptr);
      return l.__wrap(_);
    }
    angular_correction(t, e, r, a, o) {
      c(e, I), c(a, R), c(o, l);
      const _ = i.rawpidcontroller_angular_correction(this.__wbg_ptr, t, e.__wbg_ptr, r, a.__wbg_ptr, o.__wbg_ptr);
      return l.__wrap(_);
    }
  }
  const lr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawpointcolliderprojection_free(n >>> 0, 1));
  class Et {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Et.prototype);
      return e.__wbg_ptr = t, lr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, lr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawpointcolliderprojection_free(t, 0);
    }
    colliderHandle() {
      return i.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr);
    }
    point() {
      const t = i.rawpointcolliderprojection_point(this.__wbg_ptr);
      return l.__wrap(t);
    }
    isInside() {
      return i.rawpointcolliderprojection_isInside(this.__wbg_ptr) !== 0;
    }
    featureType() {
      return i.rawpointcolliderprojection_featureType(this.__wbg_ptr);
    }
    featureId() {
      const t = i.rawpointcolliderprojection_featureId(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
  }
  const wr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawpointprojection_free(n >>> 0, 1));
  class kt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(kt.prototype);
      return e.__wbg_ptr = t, wr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, wr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawpointprojection_free(t, 0);
    }
    point() {
      const t = i.rawpointprojection_point(this.__wbg_ptr);
      return l.__wrap(t);
    }
    isInside() {
      return i.rawpointprojection_isInside(this.__wbg_ptr) !== 0;
    }
  }
  const dr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawquerypipeline_free(n >>> 0, 1));
  class xe {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, dr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawquerypipeline_free(t, 0);
    }
    constructor() {
      const t = i.rawquerypipeline_new();
      return this.__wbg_ptr = t >>> 0, dr.register(this, this.__wbg_ptr, this), this;
    }
    update(t) {
      c(t, j), i.rawquerypipeline_update(this.__wbg_ptr, t.__wbg_ptr);
    }
    castRay(t, e, r, a, o, _, d, h, p, u, g) {
      try {
        c(t, I), c(e, j), c(r, l), c(a, l);
        const b = i.rawquerypipeline_castRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _, d, f(h) ? 4294967297 : h >>> 0, !f(p), f(p) ? 0 : p, !f(u), f(u) ? 0 : u, x(g));
        return b === 0 ? void 0 : je.__wrap(b);
      } finally {
        v[E++] = void 0;
      }
    }
    castRayAndGetNormal(t, e, r, a, o, _, d, h, p, u, g) {
      try {
        c(t, I), c(e, j), c(r, l), c(a, l);
        const b = i.rawquerypipeline_castRayAndGetNormal(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _, d, f(h) ? 4294967297 : h >>> 0, !f(p), f(p) ? 0 : p, !f(u), f(u) ? 0 : u, x(g));
        return b === 0 ? void 0 : Lt.__wrap(b);
      } finally {
        v[E++] = void 0;
      }
    }
    intersectionsWithRay(t, e, r, a, o, _, d, h, p, u, g, b) {
      try {
        c(t, I), c(e, j), c(r, l), c(a, l), i.rawquerypipeline_intersectionsWithRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _, x(d), h, f(p) ? 4294967297 : p >>> 0, !f(u), f(u) ? 0 : u, !f(g), f(g) ? 0 : g, x(b));
      } finally {
        v[E++] = void 0, v[E++] = void 0;
      }
    }
    intersectionWithShape(t, e, r, a, o, _, d, h, p, u) {
      try {
        const y = i.__wbindgen_add_to_stack_pointer(-16);
        c(t, I), c(e, j), c(r, l), c(a, R), c(o, m), i.rawquerypipeline_intersectionWithShape(y, this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _, f(d) ? 4294967297 : d >>> 0, !f(h), f(h) ? 0 : h, !f(p), f(p) ? 0 : p, x(u));
        var g = T().getInt32(y + 0, true), b = T().getFloat64(y + 8, true);
        return g === 0 ? void 0 : b;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), v[E++] = void 0;
      }
    }
    projectPoint(t, e, r, a, o, _, d, h, p) {
      try {
        c(t, I), c(e, j), c(r, l);
        const u = i.rawquerypipeline_projectPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a, o, f(_) ? 4294967297 : _ >>> 0, !f(d), f(d) ? 0 : d, !f(h), f(h) ? 0 : h, x(p));
        return u === 0 ? void 0 : Et.__wrap(u);
      } finally {
        v[E++] = void 0;
      }
    }
    projectPointAndGetFeature(t, e, r, a, o, _, d, h) {
      try {
        c(t, I), c(e, j), c(r, l);
        const p = i.rawquerypipeline_projectPointAndGetFeature(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a, f(o) ? 4294967297 : o >>> 0, !f(_), f(_) ? 0 : _, !f(d), f(d) ? 0 : d, x(h));
        return p === 0 ? void 0 : Et.__wrap(p);
      } finally {
        v[E++] = void 0;
      }
    }
    intersectionsWithPoint(t, e, r, a, o, _, d, h, p) {
      try {
        c(t, I), c(e, j), c(r, l), i.rawquerypipeline_intersectionsWithPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, x(a), o, f(_) ? 4294967297 : _ >>> 0, !f(d), f(d) ? 0 : d, !f(h), f(h) ? 0 : h, x(p));
      } finally {
        v[E++] = void 0, v[E++] = void 0;
      }
    }
    castShape(t, e, r, a, o, _, d, h, p, u, g, b, y, A) {
      try {
        c(t, I), c(e, j), c(r, l), c(a, R), c(o, l), c(_, m);
        const D = i.rawquerypipeline_castShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d, h, p, u, f(g) ? 4294967297 : g >>> 0, !f(b), f(b) ? 0 : b, !f(y), f(y) ? 0 : y, x(A));
        return D === 0 ? void 0 : Mt.__wrap(D);
      } finally {
        v[E++] = void 0;
      }
    }
    intersectionsWithShape(t, e, r, a, o, _, d, h, p, u, g) {
      try {
        c(t, I), c(e, j), c(r, l), c(a, R), c(o, m), i.rawquerypipeline_intersectionsWithShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, x(_), d, f(h) ? 4294967297 : h >>> 0, !f(p), f(p) ? 0 : p, !f(u), f(u) ? 0 : u, x(g));
      } finally {
        v[E++] = void 0, v[E++] = void 0;
      }
    }
    collidersWithAabbIntersectingAabb(t, e, r) {
      try {
        c(t, l), c(e, l), i.rawquerypipeline_collidersWithAabbIntersectingAabb(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, x(r));
      } finally {
        v[E++] = void 0;
      }
    }
  }
  const hr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawraycolliderhit_free(n >>> 0, 1));
  class je {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(je.prototype);
      return e.__wbg_ptr = t, hr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, hr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawraycolliderhit_free(t, 0);
    }
    colliderHandle() {
      return i.rawcharactercollision_handle(this.__wbg_ptr);
    }
    timeOfImpact() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
  }
  const pr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawraycolliderintersection_free(n >>> 0, 1));
  class Lt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Lt.prototype);
      return e.__wbg_ptr = t, pr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, pr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawraycolliderintersection_free(t, 0);
    }
    colliderHandle() {
      return i.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr);
    }
    normal() {
      const t = i.rawcollidershapecasthit_witness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    time_of_impact() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
    featureType() {
      return i.rawpointcolliderprojection_featureType(this.__wbg_ptr);
    }
    featureId() {
      const t = i.rawpointcolliderprojection_featureId(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
  }
  const ur = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawrayintersection_free(n >>> 0, 1));
  class Ht {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Ht.prototype);
      return e.__wbg_ptr = t, ur.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ur.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawrayintersection_free(t, 0);
    }
    normal() {
      const t = i.rawcollidershapecasthit_witness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    time_of_impact() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
    featureType() {
      return i.rawpointcolliderprojection_featureType(this.__wbg_ptr);
    }
    featureId() {
      const t = i.rawpointcolliderprojection_featureId(this.__wbg_ptr);
      return t === 4294967297 ? void 0 : t;
    }
  }
  const ie = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawrigidbodyset_free(n >>> 0, 1));
  class I {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(I.prototype);
      return e.__wbg_ptr = t, ie.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ie.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawrigidbodyset_free(t, 0);
    }
    rbTranslation(t) {
      const e = i.rawrigidbodyset_rbTranslation(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbRotation(t) {
      const e = i.rawrigidbodyset_rbRotation(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    rbSleep(t) {
      i.rawrigidbodyset_rbSleep(this.__wbg_ptr, t);
    }
    rbIsSleeping(t) {
      return i.rawrigidbodyset_rbIsSleeping(this.__wbg_ptr, t) !== 0;
    }
    rbIsMoving(t) {
      return i.rawrigidbodyset_rbIsMoving(this.__wbg_ptr, t) !== 0;
    }
    rbNextTranslation(t) {
      const e = i.rawrigidbodyset_rbNextTranslation(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbNextRotation(t) {
      const e = i.rawrigidbodyset_rbNextRotation(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    rbSetTranslation(t, e, r, a, o) {
      i.rawrigidbodyset_rbSetTranslation(this.__wbg_ptr, t, e, r, a, o);
    }
    rbSetRotation(t, e, r, a, o, _) {
      i.rawrigidbodyset_rbSetRotation(this.__wbg_ptr, t, e, r, a, o, _);
    }
    rbSetLinvel(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbSetLinvel(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbSetAngvel(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbSetAngvel(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbSetNextKinematicTranslation(t, e, r, a) {
      i.rawrigidbodyset_rbSetNextKinematicTranslation(this.__wbg_ptr, t, e, r, a);
    }
    rbSetNextKinematicRotation(t, e, r, a, o) {
      i.rawrigidbodyset_rbSetNextKinematicRotation(this.__wbg_ptr, t, e, r, a, o);
    }
    rbRecomputeMassPropertiesFromColliders(t, e) {
      c(e, j), i.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders(this.__wbg_ptr, t, e.__wbg_ptr);
    }
    rbSetAdditionalMass(t, e, r) {
      i.rawrigidbodyset_rbSetAdditionalMass(this.__wbg_ptr, t, e, r);
    }
    rbSetAdditionalMassProperties(t, e, r, a, o, _) {
      c(r, l), c(a, l), c(o, R), i.rawrigidbodyset_rbSetAdditionalMassProperties(this.__wbg_ptr, t, e, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _);
    }
    rbLinvel(t) {
      const e = i.rawrigidbodyset_rbLinvel(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbAngvel(t) {
      const e = i.rawrigidbodyset_rbAngvel(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbVelocityAtPoint(t, e) {
      c(e, l);
      const r = i.rawrigidbodyset_rbVelocityAtPoint(this.__wbg_ptr, t, e.__wbg_ptr);
      return l.__wrap(r);
    }
    rbLockTranslations(t, e, r) {
      i.rawrigidbodyset_rbLockTranslations(this.__wbg_ptr, t, e, r);
    }
    rbSetEnabledTranslations(t, e, r, a, o) {
      i.rawrigidbodyset_rbSetEnabledTranslations(this.__wbg_ptr, t, e, r, a, o);
    }
    rbLockRotations(t, e, r) {
      i.rawrigidbodyset_rbLockRotations(this.__wbg_ptr, t, e, r);
    }
    rbSetEnabledRotations(t, e, r, a, o) {
      i.rawrigidbodyset_rbSetEnabledRotations(this.__wbg_ptr, t, e, r, a, o);
    }
    rbDominanceGroup(t) {
      return i.rawrigidbodyset_rbDominanceGroup(this.__wbg_ptr, t);
    }
    rbSetDominanceGroup(t, e) {
      i.rawrigidbodyset_rbSetDominanceGroup(this.__wbg_ptr, t, e);
    }
    rbEnableCcd(t, e) {
      i.rawrigidbodyset_rbEnableCcd(this.__wbg_ptr, t, e);
    }
    rbSetSoftCcdPrediction(t, e) {
      i.rawrigidbodyset_rbSetSoftCcdPrediction(this.__wbg_ptr, t, e);
    }
    rbMass(t) {
      return i.rawrigidbodyset_rbMass(this.__wbg_ptr, t);
    }
    rbInvMass(t) {
      return i.rawrigidbodyset_rbInvMass(this.__wbg_ptr, t);
    }
    rbEffectiveInvMass(t) {
      const e = i.rawrigidbodyset_rbEffectiveInvMass(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbLocalCom(t) {
      const e = i.rawrigidbodyset_rbLocalCom(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbWorldCom(t) {
      const e = i.rawrigidbodyset_rbWorldCom(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbInvPrincipalInertiaSqrt(t) {
      const e = i.rawrigidbodyset_rbInvPrincipalInertiaSqrt(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbPrincipalInertiaLocalFrame(t) {
      const e = i.rawrigidbodyset_rbPrincipalInertiaLocalFrame(this.__wbg_ptr, t);
      return R.__wrap(e);
    }
    rbPrincipalInertia(t) {
      const e = i.rawrigidbodyset_rbPrincipalInertia(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbEffectiveWorldInvInertiaSqrt(t) {
      const e = i.rawrigidbodyset_rbEffectiveWorldInvInertiaSqrt(this.__wbg_ptr, t);
      return At.__wrap(e);
    }
    rbEffectiveAngularInertia(t) {
      const e = i.rawrigidbodyset_rbEffectiveAngularInertia(this.__wbg_ptr, t);
      return At.__wrap(e);
    }
    rbWakeUp(t) {
      i.rawrigidbodyset_rbWakeUp(this.__wbg_ptr, t);
    }
    rbIsCcdEnabled(t) {
      return i.rawrigidbodyset_rbIsCcdEnabled(this.__wbg_ptr, t) !== 0;
    }
    rbSoftCcdPrediction(t) {
      return i.rawrigidbodyset_rbSoftCcdPrediction(this.__wbg_ptr, t);
    }
    rbNumColliders(t) {
      return i.rawrigidbodyset_rbNumColliders(this.__wbg_ptr, t) >>> 0;
    }
    rbCollider(t, e) {
      return i.rawrigidbodyset_rbCollider(this.__wbg_ptr, t, e);
    }
    rbBodyType(t) {
      return i.rawrigidbodyset_rbBodyType(this.__wbg_ptr, t);
    }
    rbSetBodyType(t, e, r) {
      i.rawrigidbodyset_rbSetBodyType(this.__wbg_ptr, t, e, r);
    }
    rbIsFixed(t) {
      return i.rawrigidbodyset_rbIsFixed(this.__wbg_ptr, t) !== 0;
    }
    rbIsKinematic(t) {
      return i.rawrigidbodyset_rbIsKinematic(this.__wbg_ptr, t) !== 0;
    }
    rbIsDynamic(t) {
      return i.rawrigidbodyset_rbIsDynamic(this.__wbg_ptr, t) !== 0;
    }
    rbLinearDamping(t) {
      return i.rawrigidbodyset_rbLinearDamping(this.__wbg_ptr, t);
    }
    rbAngularDamping(t) {
      return i.rawrigidbodyset_rbAngularDamping(this.__wbg_ptr, t);
    }
    rbSetLinearDamping(t, e) {
      i.rawrigidbodyset_rbSetLinearDamping(this.__wbg_ptr, t, e);
    }
    rbSetAngularDamping(t, e) {
      i.rawrigidbodyset_rbSetAngularDamping(this.__wbg_ptr, t, e);
    }
    rbSetEnabled(t, e) {
      i.rawrigidbodyset_rbSetEnabled(this.__wbg_ptr, t, e);
    }
    rbIsEnabled(t) {
      return i.rawrigidbodyset_rbIsEnabled(this.__wbg_ptr, t) !== 0;
    }
    rbGravityScale(t) {
      return i.rawrigidbodyset_rbGravityScale(this.__wbg_ptr, t);
    }
    rbSetGravityScale(t, e, r) {
      i.rawrigidbodyset_rbSetGravityScale(this.__wbg_ptr, t, e, r);
    }
    rbResetForces(t, e) {
      i.rawrigidbodyset_rbResetForces(this.__wbg_ptr, t, e);
    }
    rbResetTorques(t, e) {
      i.rawrigidbodyset_rbResetTorques(this.__wbg_ptr, t, e);
    }
    rbAddForce(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbAddForce(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbApplyImpulse(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbApplyImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbAddTorque(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbAddTorque(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbApplyTorqueImpulse(t, e, r) {
      c(e, l), i.rawrigidbodyset_rbApplyTorqueImpulse(this.__wbg_ptr, t, e.__wbg_ptr, r);
    }
    rbAddForceAtPoint(t, e, r, a) {
      c(e, l), c(r, l), i.rawrigidbodyset_rbAddForceAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a);
    }
    rbApplyImpulseAtPoint(t, e, r, a) {
      c(e, l), c(r, l), i.rawrigidbodyset_rbApplyImpulseAtPoint(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a);
    }
    rbAdditionalSolverIterations(t) {
      return i.rawrigidbodyset_rbAdditionalSolverIterations(this.__wbg_ptr, t) >>> 0;
    }
    rbSetAdditionalSolverIterations(t, e) {
      i.rawrigidbodyset_rbSetAdditionalSolverIterations(this.__wbg_ptr, t, e);
    }
    rbUserData(t) {
      return i.rawrigidbodyset_rbUserData(this.__wbg_ptr, t) >>> 0;
    }
    rbSetUserData(t, e) {
      i.rawrigidbodyset_rbSetUserData(this.__wbg_ptr, t, e);
    }
    rbUserForce(t) {
      const e = i.rawrigidbodyset_rbUserForce(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    rbUserTorque(t) {
      const e = i.rawrigidbodyset_rbUserTorque(this.__wbg_ptr, t);
      return l.__wrap(e);
    }
    constructor() {
      const t = i.rawrigidbodyset_new();
      return this.__wbg_ptr = t >>> 0, ie.register(this, this.__wbg_ptr, this), this;
    }
    createRigidBody(t, e, r, a, o, _, d, h, p, u, g, b, y, A, D, G, W, B, X, Bt, Ot, qt, Ut, Vt, mt, Xt) {
      return c(e, l), c(r, R), c(d, l), c(h, l), c(p, l), c(u, l), c(g, R), i.rawrigidbodyset_createRigidBody(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a, o, _, d.__wbg_ptr, h.__wbg_ptr, p.__wbg_ptr, u.__wbg_ptr, g.__wbg_ptr, b, y, A, D, G, W, B, X, Bt, Ot, qt, Ut, Vt, mt, Xt);
    }
    remove(t, e, r, a, o) {
      c(e, Y), c(r, j), c(a, K), c(o, Z), i.rawrigidbodyset_remove(this.__wbg_ptr, t, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr);
    }
    len() {
      return i.rawcolliderset_len(this.__wbg_ptr) >>> 0;
    }
    contains(t) {
      return i.rawrigidbodyset_contains(this.__wbg_ptr, t) !== 0;
    }
    forEachRigidBodyHandle(t) {
      try {
        i.rawrigidbodyset_forEachRigidBodyHandle(this.__wbg_ptr, x(t));
      } finally {
        v[E++] = void 0;
      }
    }
    propagateModifiedBodyPositionsToColliders(t) {
      c(t, j), i.rawrigidbodyset_propagateModifiedBodyPositionsToColliders(this.__wbg_ptr, t.__wbg_ptr);
    }
  }
  const ne = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawrotation_free(n >>> 0, 1));
  class R {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(R.prototype);
      return e.__wbg_ptr = t, ne.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ne.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawrotation_free(t, 0);
    }
    constructor(t, e, r, a) {
      const o = i.rawrotation_new(t, e, r, a);
      return this.__wbg_ptr = o >>> 0, ne.register(this, this.__wbg_ptr, this), this;
    }
    static identity() {
      const t = i.rawrotation_identity();
      return R.__wrap(t);
    }
    get x() {
      return i.rawrotation_x(this.__wbg_ptr);
    }
    get y() {
      return i.rawintegrationparameters_dt(this.__wbg_ptr);
    }
    get z() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
    get w() {
      return i.rawrotation_w(this.__wbg_ptr);
    }
  }
  const gr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawsdpmatrix3_free(n >>> 0, 1));
  class At {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(At.prototype);
      return e.__wbg_ptr = t, gr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, gr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawsdpmatrix3_free(t, 0);
    }
    elements() {
      const t = i.rawsdpmatrix3_elements(this.__wbg_ptr);
      return lt(t);
    }
  }
  const br = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawserializationpipeline_free(n >>> 0, 1));
  class an {
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, br.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawserializationpipeline_free(t, 0);
    }
    constructor() {
      const t = i.rawserializationpipeline_new();
      return this.__wbg_ptr = t >>> 0, br.register(this, this.__wbg_ptr, this), this;
    }
    serializeAll(t, e, r, a, o, _, d, h, p) {
      c(t, l), c(e, it), c(r, Y), c(a, rt), c(o, Q), c(_, I), c(d, j), c(h, K), c(p, Z);
      const u = i.rawserializationpipeline_serializeAll(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d.__wbg_ptr, h.__wbg_ptr, p.__wbg_ptr);
      return lt(u);
    }
    deserializeAll(t) {
      const e = i.rawserializationpipeline_deserializeAll(this.__wbg_ptr, z(t));
      return e === 0 ? void 0 : Ie.__wrap(e);
    }
  }
  const mr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawshape_free(n >>> 0, 1));
  class m {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(m.prototype);
      return e.__wbg_ptr = t, mr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, mr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawshape_free(t, 0);
    }
    static cuboid(t, e, r) {
      const a = i.rawshape_cuboid(t, e, r);
      return m.__wrap(a);
    }
    static roundCuboid(t, e, r, a) {
      const o = i.rawshape_roundCuboid(t, e, r, a);
      return m.__wrap(o);
    }
    static ball(t) {
      const e = i.rawshape_ball(t);
      return m.__wrap(e);
    }
    static halfspace(t) {
      c(t, l);
      const e = i.rawshape_halfspace(t.__wbg_ptr);
      return m.__wrap(e);
    }
    static capsule(t, e) {
      const r = i.rawshape_capsule(t, e);
      return m.__wrap(r);
    }
    static cylinder(t, e) {
      const r = i.rawshape_cylinder(t, e);
      return m.__wrap(r);
    }
    static roundCylinder(t, e, r) {
      const a = i.rawshape_roundCylinder(t, e, r);
      return m.__wrap(a);
    }
    static cone(t, e) {
      const r = i.rawshape_cone(t, e);
      return m.__wrap(r);
    }
    static roundCone(t, e, r) {
      const a = i.rawshape_roundCone(t, e, r);
      return m.__wrap(a);
    }
    static voxels(t, e, r) {
      c(e, l);
      const a = _t(r, i.__wbindgen_export_2), o = N, _ = i.rawshape_voxels(t, e.__wbg_ptr, a, o);
      return m.__wrap(_);
    }
    static voxelsFromPoints(t, e, r) {
      c(e, l);
      const a = $(r, i.__wbindgen_export_2), o = N, _ = i.rawshape_voxelsFromPoints(t, e.__wbg_ptr, a, o);
      return m.__wrap(_);
    }
    static polyline(t, e) {
      const r = $(t, i.__wbindgen_export_2), a = N, o = _t(e, i.__wbindgen_export_2), _ = N, d = i.rawshape_polyline(r, a, o, _);
      return m.__wrap(d);
    }
    static trimesh(t, e, r) {
      const a = $(t, i.__wbindgen_export_2), o = N, _ = _t(e, i.__wbindgen_export_2), d = N, h = i.rawshape_trimesh(a, o, _, d, r);
      return h === 0 ? void 0 : m.__wrap(h);
    }
    static heightfield(t, e, r, a, o) {
      const _ = $(r, i.__wbindgen_export_2), d = N;
      c(a, l);
      const h = i.rawshape_heightfield(t, e, _, d, a.__wbg_ptr, o);
      return m.__wrap(h);
    }
    static segment(t, e) {
      c(t, l), c(e, l);
      const r = i.rawshape_segment(t.__wbg_ptr, e.__wbg_ptr);
      return m.__wrap(r);
    }
    static triangle(t, e, r) {
      c(t, l), c(e, l), c(r, l);
      const a = i.rawshape_triangle(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr);
      return m.__wrap(a);
    }
    static roundTriangle(t, e, r, a) {
      c(t, l), c(e, l), c(r, l);
      const o = i.rawshape_roundTriangle(t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a);
      return m.__wrap(o);
    }
    static convexHull(t) {
      const e = $(t, i.__wbindgen_export_2), r = N, a = i.rawshape_convexHull(e, r);
      return a === 0 ? void 0 : m.__wrap(a);
    }
    static roundConvexHull(t, e) {
      const r = $(t, i.__wbindgen_export_2), a = N, o = i.rawshape_roundConvexHull(r, a, e);
      return o === 0 ? void 0 : m.__wrap(o);
    }
    static convexMesh(t, e) {
      const r = $(t, i.__wbindgen_export_2), a = N, o = _t(e, i.__wbindgen_export_2), _ = N, d = i.rawshape_convexMesh(r, a, o, _);
      return d === 0 ? void 0 : m.__wrap(d);
    }
    static roundConvexMesh(t, e, r) {
      const a = $(t, i.__wbindgen_export_2), o = N, _ = _t(e, i.__wbindgen_export_2), d = N, h = i.rawshape_roundConvexMesh(a, o, _, d, r);
      return h === 0 ? void 0 : m.__wrap(h);
    }
    castShape(t, e, r, a, o, _, d, h, p, u) {
      c(t, l), c(e, R), c(r, l), c(a, m), c(o, l), c(_, R), c(d, l);
      const g = i.rawshape_castShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _.__wbg_ptr, d.__wbg_ptr, h, p, u);
      return g === 0 ? void 0 : Dt.__wrap(g);
    }
    intersectsShape(t, e, r, a, o) {
      return c(t, l), c(e, R), c(r, m), c(a, l), c(o, R), i.rawshape_intersectsShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr) !== 0;
    }
    contactShape(t, e, r, a, o, _) {
      c(t, l), c(e, R), c(r, m), c(a, l), c(o, R);
      const d = i.rawshape_contactShape(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o.__wbg_ptr, _);
      return d === 0 ? void 0 : wt.__wrap(d);
    }
    containsPoint(t, e, r) {
      return c(t, l), c(e, R), c(r, l), i.rawshape_containsPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr) !== 0;
    }
    projectPoint(t, e, r, a) {
      c(t, l), c(e, R), c(r, l);
      const o = i.rawshape_projectPoint(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a);
      return kt.__wrap(o);
    }
    intersectsRay(t, e, r, a, o) {
      return c(t, l), c(e, R), c(r, l), c(a, l), i.rawshape_intersectsRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o) !== 0;
    }
    castRay(t, e, r, a, o, _) {
      return c(t, l), c(e, R), c(r, l), c(a, l), i.rawshape_castRay(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _);
    }
    castRayAndGetNormal(t, e, r, a, o, _) {
      c(t, l), c(e, R), c(r, l), c(a, l);
      const d = i.rawshape_castRayAndGetNormal(this.__wbg_ptr, t.__wbg_ptr, e.__wbg_ptr, r.__wbg_ptr, a.__wbg_ptr, o, _);
      return d === 0 ? void 0 : Ht.__wrap(d);
    }
  }
  const fr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawshapecasthit_free(n >>> 0, 1));
  class Dt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(Dt.prototype);
      return e.__wbg_ptr = t, fr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, fr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawshapecasthit_free(t, 0);
    }
    time_of_impact() {
      return i.rawrotation_x(this.__wbg_ptr);
    }
    witness1() {
      const t = i.rawshapecasthit_witness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    witness2() {
      const t = i.rawcontactforceevent_total_force(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal1() {
      const t = i.rawshapecasthit_normal1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal2() {
      const t = i.rawshapecasthit_normal2(this.__wbg_ptr);
      return l.__wrap(t);
    }
  }
  const yr = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawshapecontact_free(n >>> 0, 1));
  class wt {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(wt.prototype);
      return e.__wbg_ptr = t, yr.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, yr.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawshapecontact_free(t, 0);
    }
    distance() {
      return i.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr);
    }
    point1() {
      const t = i.rawpointprojection_point(this.__wbg_ptr);
      return l.__wrap(t);
    }
    point2() {
      const t = i.rawcollidershapecasthit_witness1(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal1() {
      const t = i.rawcollidershapecasthit_witness2(this.__wbg_ptr);
      return l.__wrap(t);
    }
    normal2() {
      const t = i.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr);
      return l.__wrap(t);
    }
  }
  const ae = typeof FinalizationRegistry > "u" ? {
    register: () => {
    },
    unregister: () => {
    }
  } : new FinalizationRegistry((n) => i.__wbg_rawvector_free(n >>> 0, 1));
  class l {
    static __wrap(t) {
      t = t >>> 0;
      const e = Object.create(l.prototype);
      return e.__wbg_ptr = t, ae.register(e, e.__wbg_ptr, e), e;
    }
    __destroy_into_raw() {
      const t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, ae.unregister(this), t;
    }
    free() {
      const t = this.__destroy_into_raw();
      i.__wbg_rawvector_free(t, 0);
    }
    static zero() {
      const t = i.rawvector_zero();
      return l.__wrap(t);
    }
    constructor(t, e, r) {
      const a = i.rawvector_new(t, e, r);
      return this.__wbg_ptr = a >>> 0, ae.register(this, this.__wbg_ptr, this), this;
    }
    get x() {
      return i.rawrotation_x(this.__wbg_ptr);
    }
    set x(t) {
      i.rawvector_set_x(this.__wbg_ptr, t);
    }
    get y() {
      return i.rawintegrationparameters_dt(this.__wbg_ptr);
    }
    set y(t) {
      i.rawintegrationparameters_set_dt(this.__wbg_ptr, t);
    }
    get z() {
      return i.rawcollidershapecasthit_time_of_impact(this.__wbg_ptr);
    }
    set z(t) {
      i.rawvector_set_z(this.__wbg_ptr, t);
    }
    xyz() {
      const t = i.rawvector_xyz(this.__wbg_ptr);
      return l.__wrap(t);
    }
    yxz() {
      const t = i.rawvector_yxz(this.__wbg_ptr);
      return l.__wrap(t);
    }
    zxy() {
      const t = i.rawvector_zxy(this.__wbg_ptr);
      return l.__wrap(t);
    }
    xzy() {
      const t = i.rawvector_xzy(this.__wbg_ptr);
      return l.__wrap(t);
    }
    yzx() {
      const t = i.rawvector_yzx(this.__wbg_ptr);
      return l.__wrap(t);
    }
    zyx() {
      const t = i.rawvector_zyx(this.__wbg_ptr);
      return l.__wrap(t);
    }
  }
  function sn(n, t, e, r) {
    const a = C(n).bind(C(t), C(e), C(r));
    return z(a);
  }
  function on(n) {
    const t = C(n).buffer;
    return z(t);
  }
  function _n() {
    return ve(function(n, t, e) {
      const r = C(n).call(C(t), C(e));
      return z(r);
    }, arguments);
  }
  function cn() {
    return ve(function(n, t, e, r) {
      const a = C(n).call(C(t), C(e), C(r));
      return z(a);
    }, arguments);
  }
  function ln() {
    return ve(function(n, t, e, r, a) {
      const o = C(n).call(C(t), C(e), C(r), C(a));
      return z(o);
    }, arguments);
  }
  function wn(n) {
    return C(n).length;
  }
  function dn(n) {
    return C(n).length;
  }
  function hn(n) {
    const t = new Uint8Array(C(n));
    return z(t);
  }
  function pn(n, t, e) {
    const r = new Uint8Array(C(n), t >>> 0, e >>> 0);
    return z(r);
  }
  function un(n, t, e) {
    const r = new Float32Array(C(n), t >>> 0, e >>> 0);
    return z(r);
  }
  function gn(n) {
    const t = new Float32Array(n >>> 0);
    return z(t);
  }
  function bn(n) {
    const t = Ce.__wrap(n);
    return z(t);
  }
  function mn(n) {
    const t = Lt.__wrap(n);
    return z(t);
  }
  function fn(n, t, e) {
    C(n).set(C(t), e >>> 0);
  }
  function yn(n, t, e) {
    C(n).set(C(t), e >>> 0);
  }
  function Sn(n) {
    const t = C(n);
    return typeof t == "boolean" ? t ? 1 : 0 : 2;
  }
  function Rn(n) {
    return typeof C(n) == "function";
  }
  function vn() {
    const n = i.memory;
    return z(n);
  }
  function Cn(n, t) {
    const e = C(t), r = typeof e == "number" ? e : void 0;
    T().setFloat64(n + 8, f(r) ? 0 : r, true), T().setInt32(n + 0, !f(r), true);
  }
  function En(n) {
    return z(n);
  }
  function An(n) {
    lt(n);
  }
  function In(n, t) {
    throw new Error(Tr(n, t));
  }
  URL = globalThis.URL;
  const s = await Oi({
    "./rapier_wasm3d_bg.js": {
      __wbindgen_number_new: En,
      __wbindgen_boolean_get: Sn,
      __wbindgen_object_drop_ref: An,
      __wbindgen_number_get: Cn,
      __wbindgen_is_function: Rn,
      __wbg_rawraycolliderintersection_new: mn,
      __wbg_rawcontactforceevent_new: bn,
      __wbg_call_7cccdd69e0791ae2: _n,
      __wbg_call_833bed5770ea2041: cn,
      __wbg_call_b8adc8b1d0a0d8eb: ln,
      __wbg_bind_c8359b1cba058168: sn,
      __wbg_buffer_609cc3eee51ed158: on,
      __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a: pn,
      __wbg_new_a12002a7f91c75be: hn,
      __wbg_set_65595bdd868b3009: yn,
      __wbg_length_a446193dc22c12f8: dn,
      __wbg_newwithbyteoffsetandlength_e6b7e69acd4c7354: un,
      __wbg_set_10bad9bee0e9c58b: fn,
      __wbg_length_3b4f022188ae8db6: wn,
      __wbg_newwithlength_5a5efe313cfd59f1: gn,
      __wbindgen_throw: In,
      __wbindgen_memory: vn
    }
  }, Bi), xn = s.memory, jn = s.version, Pn = s.__wbg_rawkinematiccharactercontroller_free, Fn = s.rawkinematiccharactercontroller_new, Tn = s.rawkinematiccharactercontroller_setUp, zn = s.rawkinematiccharactercontroller_normalNudgeFactor, Mn = s.rawkinematiccharactercontroller_setNormalNudgeFactor, kn = s.rawkinematiccharactercontroller_setOffset, Ln = s.rawkinematiccharactercontroller_slideEnabled, Hn = s.rawkinematiccharactercontroller_setSlideEnabled, Dn = s.rawkinematiccharactercontroller_autostepMaxHeight, Nn = s.rawkinematiccharactercontroller_autostepMinWidth, Gn = s.rawkinematiccharactercontroller_autostepIncludesDynamicBodies, Wn = s.rawkinematiccharactercontroller_autostepEnabled, Bn = s.rawkinematiccharactercontroller_enableAutostep, On = s.rawkinematiccharactercontroller_disableAutostep, qn = s.rawkinematiccharactercontroller_maxSlopeClimbAngle, Un = s.rawkinematiccharactercontroller_setMaxSlopeClimbAngle, Vn = s.rawkinematiccharactercontroller_minSlopeSlideAngle, Xn = s.rawkinematiccharactercontroller_setMinSlopeSlideAngle, Jn = s.rawkinematiccharactercontroller_snapToGroundDistance, Kn = s.rawkinematiccharactercontroller_enableSnapToGround, Yn = s.rawkinematiccharactercontroller_disableSnapToGround, Zn = s.rawkinematiccharactercontroller_snapToGroundEnabled, $n = s.rawkinematiccharactercontroller_computeColliderMovement, Qn = s.rawkinematiccharactercontroller_computedMovement, ta = s.rawkinematiccharactercontroller_computedGrounded, ea = s.rawkinematiccharactercontroller_numComputedCollisions, ra = s.rawkinematiccharactercontroller_computedCollision, ia = s.__wbg_rawcharactercollision_free, na = s.rawcharactercollision_new, aa = s.rawcharactercollision_handle, sa = s.rawcharactercollision_translationDeltaApplied, oa = s.rawcharactercollision_translationDeltaRemaining, _a = s.rawcharactercollision_toi, ca = s.rawcharactercollision_worldWitness1, la = s.rawcharactercollision_worldWitness2, wa = s.rawcharactercollision_worldNormal1, da = s.rawcharactercollision_worldNormal2, ha = s.__wbg_rawpidcontroller_free, pa = s.rawpidcontroller_new, ua = s.rawpidcontroller_set_kp, ga = s.rawpidcontroller_set_ki, ba = s.rawpidcontroller_set_kd, ma = s.rawpidcontroller_set_axes_mask, fa = s.rawpidcontroller_reset_integrals, ya = s.rawpidcontroller_apply_linear_correction, Sa = s.rawpidcontroller_apply_angular_correction, Ra = s.rawpidcontroller_linear_correction, va = s.rawpidcontroller_angular_correction, Ca = s.__wbg_rawdynamicraycastvehiclecontroller_free, Ea = s.rawdynamicraycastvehiclecontroller_new, Aa = s.rawdynamicraycastvehiclecontroller_current_vehicle_speed, Ia = s.rawdynamicraycastvehiclecontroller_chassis, xa = s.rawdynamicraycastvehiclecontroller_index_up_axis, ja = s.rawdynamicraycastvehiclecontroller_set_index_up_axis, Pa = s.rawdynamicraycastvehiclecontroller_index_forward_axis, Fa = s.rawdynamicraycastvehiclecontroller_set_index_forward_axis, Ta = s.rawdynamicraycastvehiclecontroller_add_wheel, za = s.rawdynamicraycastvehiclecontroller_num_wheels, Ma = s.rawdynamicraycastvehiclecontroller_update_vehicle, ka = s.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs, La = s.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs, Ha = s.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length, Da = s.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length, Na = s.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel, Ga = s.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel, Wa = s.rawdynamicraycastvehiclecontroller_wheel_radius, Ba = s.rawdynamicraycastvehiclecontroller_set_wheel_radius, Oa = s.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness, qa = s.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness, Ua = s.rawdynamicraycastvehiclecontroller_wheel_suspension_compression, Va = s.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression, Xa = s.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation, Ja = s.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation, Ka = s.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force, Ya = s.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force, Za = s.rawdynamicraycastvehiclecontroller_wheel_brake, $a = s.rawdynamicraycastvehiclecontroller_set_wheel_brake, Qa = s.rawdynamicraycastvehiclecontroller_wheel_steering, ts = s.rawdynamicraycastvehiclecontroller_set_wheel_steering, es = s.rawdynamicraycastvehiclecontroller_wheel_engine_force, rs = s.rawdynamicraycastvehiclecontroller_set_wheel_engine_force, is = s.rawdynamicraycastvehiclecontroller_wheel_direction_cs, ns = s.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs, as = s.rawdynamicraycastvehiclecontroller_wheel_axle_cs, ss = s.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs, os = s.rawdynamicraycastvehiclecontroller_wheel_friction_slip, _s = s.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip, cs = s.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness, ls = s.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness, ws = s.rawdynamicraycastvehiclecontroller_wheel_rotation, ds = s.rawdynamicraycastvehiclecontroller_wheel_forward_impulse, hs = s.rawdynamicraycastvehiclecontroller_wheel_side_impulse, ps = s.rawdynamicraycastvehiclecontroller_wheel_suspension_force, us = s.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws, gs = s.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws, bs = s.rawdynamicraycastvehiclecontroller_wheel_suspension_length, ms = s.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws, fs = s.rawdynamicraycastvehiclecontroller_wheel_is_in_contact, ys = s.rawdynamicraycastvehiclecontroller_wheel_ground_object, Ss = s.__wbg_rawccdsolver_free, Rs = s.rawccdsolver_new, vs = s.rawimpulsejointset_jointType, Cs = s.rawimpulsejointset_jointBodyHandle1, Es = s.rawimpulsejointset_jointBodyHandle2, As = s.rawimpulsejointset_jointFrameX1, Is = s.rawimpulsejointset_jointFrameX2, xs = s.rawimpulsejointset_jointAnchor1, js = s.rawimpulsejointset_jointAnchor2, Ps = s.rawimpulsejointset_jointSetAnchor1, Fs = s.rawimpulsejointset_jointSetAnchor2, Ts = s.rawimpulsejointset_jointContactsEnabled, zs = s.rawimpulsejointset_jointSetContactsEnabled, Ms = s.rawimpulsejointset_jointLimitsEnabled, ks = s.rawimpulsejointset_jointLimitsMin, Ls = s.rawimpulsejointset_jointLimitsMax, Hs = s.rawimpulsejointset_jointSetLimits, Ds = s.rawimpulsejointset_jointConfigureMotorModel, Ns = s.rawimpulsejointset_jointConfigureMotorVelocity, Gs = s.rawimpulsejointset_jointConfigureMotorPosition, Ws = s.rawimpulsejointset_jointConfigureMotor, Bs = s.__wbg_rawimpulsejointset_free, Os = s.rawimpulsejointset_new, qs = s.rawimpulsejointset_createJoint, Us = s.rawimpulsejointset_remove, Vs = s.rawimpulsejointset_len, Xs = s.rawimpulsejointset_contains, Js = s.rawimpulsejointset_forEachJointHandle, Ks = s.rawimpulsejointset_forEachJointAttachedToRigidBody, Ys = s.__wbg_rawintegrationparameters_free, Zs = s.rawintegrationparameters_new, $s = s.rawintegrationparameters_dt, Qs = s.rawintegrationparameters_contact_erp, to = s.rawintegrationparameters_numSolverIterations, eo = s.rawintegrationparameters_minIslandSize, ro = s.rawintegrationparameters_maxCcdSubsteps, io = s.rawintegrationparameters_lengthUnit, no = s.rawintegrationparameters_set_dt, ao = s.rawintegrationparameters_set_contact_natural_frequency, so = s.rawintegrationparameters_set_normalizedAllowedLinearError, oo = s.rawintegrationparameters_set_normalizedPredictionDistance, _o = s.rawintegrationparameters_set_numSolverIterations, co = s.rawintegrationparameters_set_minIslandSize, lo = s.rawintegrationparameters_set_maxCcdSubsteps, wo = s.rawintegrationparameters_set_lengthUnit, ho = s.rawintegrationparameters_switchToStandardPgsSolver, po = s.rawintegrationparameters_switchToSmallStepsPgsSolver, uo = s.rawintegrationparameters_switchToSmallStepsPgsSolverWithoutWarmstart, go = s.__wbg_rawislandmanager_free, bo = s.rawislandmanager_new, mo = s.rawislandmanager_forEachActiveRigidBodyHandle, fo = s.__wbg_rawgenericjoint_free, yo = s.rawgenericjoint_generic, So = s.rawgenericjoint_spring, Ro = s.rawgenericjoint_rope, vo = s.rawgenericjoint_spherical, Co = s.rawgenericjoint_prismatic, Eo = s.rawgenericjoint_fixed, Ao = s.rawgenericjoint_revolute, Io = s.rawmultibodyjointset_jointType, xo = s.rawmultibodyjointset_jointFrameX1, jo = s.rawmultibodyjointset_jointFrameX2, Po = s.rawmultibodyjointset_jointAnchor1, Fo = s.rawmultibodyjointset_jointAnchor2, To = s.rawmultibodyjointset_jointContactsEnabled, zo = s.rawmultibodyjointset_jointSetContactsEnabled, Mo = s.rawmultibodyjointset_jointLimitsEnabled, ko = s.rawmultibodyjointset_jointLimitsMin, Lo = s.rawmultibodyjointset_jointLimitsMax, Ho = s.__wbg_rawmultibodyjointset_free, Do = s.rawmultibodyjointset_new, No = s.rawmultibodyjointset_createJoint, Go = s.rawmultibodyjointset_remove, Wo = s.rawmultibodyjointset_contains, Bo = s.rawmultibodyjointset_forEachJointHandle, Oo = s.rawmultibodyjointset_forEachJointAttachedToRigidBody, qo = s.rawrigidbodyset_rbTranslation, Uo = s.rawrigidbodyset_rbRotation, Vo = s.rawrigidbodyset_rbSleep, Xo = s.rawrigidbodyset_rbIsSleeping, Jo = s.rawrigidbodyset_rbIsMoving, Ko = s.rawrigidbodyset_rbNextTranslation, Yo = s.rawrigidbodyset_rbNextRotation, Zo = s.rawrigidbodyset_rbSetTranslation, $o = s.rawrigidbodyset_rbSetRotation, Qo = s.rawrigidbodyset_rbSetLinvel, t_ = s.rawrigidbodyset_rbSetAngvel, e_ = s.rawrigidbodyset_rbSetNextKinematicTranslation, r_ = s.rawrigidbodyset_rbSetNextKinematicRotation, i_ = s.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders, n_ = s.rawrigidbodyset_rbSetAdditionalMass, a_ = s.rawrigidbodyset_rbSetAdditionalMassProperties, s_ = s.rawrigidbodyset_rbLinvel, o_ = s.rawrigidbodyset_rbAngvel, __ = s.rawrigidbodyset_rbVelocityAtPoint, c_ = s.rawrigidbodyset_rbLockTranslations, l_ = s.rawrigidbodyset_rbSetEnabledTranslations, w_ = s.rawrigidbodyset_rbLockRotations, d_ = s.rawrigidbodyset_rbSetEnabledRotations, h_ = s.rawrigidbodyset_rbDominanceGroup, p_ = s.rawrigidbodyset_rbSetDominanceGroup, u_ = s.rawrigidbodyset_rbEnableCcd, g_ = s.rawrigidbodyset_rbSetSoftCcdPrediction, b_ = s.rawrigidbodyset_rbMass, m_ = s.rawrigidbodyset_rbInvMass, f_ = s.rawrigidbodyset_rbEffectiveInvMass, y_ = s.rawrigidbodyset_rbLocalCom, S_ = s.rawrigidbodyset_rbWorldCom, R_ = s.rawrigidbodyset_rbInvPrincipalInertiaSqrt, v_ = s.rawrigidbodyset_rbPrincipalInertiaLocalFrame, C_ = s.rawrigidbodyset_rbPrincipalInertia, E_ = s.rawrigidbodyset_rbEffectiveWorldInvInertiaSqrt, A_ = s.rawrigidbodyset_rbEffectiveAngularInertia, I_ = s.rawrigidbodyset_rbWakeUp, x_ = s.rawrigidbodyset_rbIsCcdEnabled, j_ = s.rawrigidbodyset_rbSoftCcdPrediction, P_ = s.rawrigidbodyset_rbNumColliders, F_ = s.rawrigidbodyset_rbCollider, T_ = s.rawrigidbodyset_rbBodyType, z_ = s.rawrigidbodyset_rbSetBodyType, M_ = s.rawrigidbodyset_rbIsFixed, k_ = s.rawrigidbodyset_rbIsKinematic, L_ = s.rawrigidbodyset_rbIsDynamic, H_ = s.rawrigidbodyset_rbLinearDamping, D_ = s.rawrigidbodyset_rbAngularDamping, N_ = s.rawrigidbodyset_rbSetLinearDamping, G_ = s.rawrigidbodyset_rbSetAngularDamping, W_ = s.rawrigidbodyset_rbSetEnabled, B_ = s.rawrigidbodyset_rbIsEnabled, O_ = s.rawrigidbodyset_rbGravityScale, q_ = s.rawrigidbodyset_rbSetGravityScale, U_ = s.rawrigidbodyset_rbResetForces, V_ = s.rawrigidbodyset_rbResetTorques, X_ = s.rawrigidbodyset_rbAddForce, J_ = s.rawrigidbodyset_rbApplyImpulse, K_ = s.rawrigidbodyset_rbAddTorque, Y_ = s.rawrigidbodyset_rbApplyTorqueImpulse, Z_ = s.rawrigidbodyset_rbAddForceAtPoint, $_ = s.rawrigidbodyset_rbApplyImpulseAtPoint, Q_ = s.rawrigidbodyset_rbAdditionalSolverIterations, tc = s.rawrigidbodyset_rbSetAdditionalSolverIterations, ec = s.rawrigidbodyset_rbUserData, rc = s.rawrigidbodyset_rbSetUserData, ic = s.rawrigidbodyset_rbUserForce, nc = s.rawrigidbodyset_rbUserTorque, ac = s.__wbg_rawrigidbodyset_free, sc = s.rawrigidbodyset_new, oc = s.rawrigidbodyset_createRigidBody, _c = s.rawrigidbodyset_remove, cc = s.rawrigidbodyset_contains, lc = s.rawrigidbodyset_forEachRigidBodyHandle, wc = s.rawrigidbodyset_propagateModifiedBodyPositionsToColliders, dc = s.__wbg_rawbroadphase_free, hc = s.rawbroadphase_new, pc = s.rawcolliderset_coTranslation, uc = s.rawcolliderset_coRotation, gc = s.rawcolliderset_coSetTranslation, bc = s.rawcolliderset_coSetTranslationWrtParent, mc = s.rawcolliderset_coSetRotation, fc = s.rawcolliderset_coSetRotationWrtParent, yc = s.rawcolliderset_coIsSensor, Sc = s.rawcolliderset_coShapeType, Rc = s.rawcolliderset_coHalfspaceNormal, vc = s.rawcolliderset_coHalfExtents, Cc = s.rawcolliderset_coSetHalfExtents, Ec = s.rawcolliderset_coRadius, Ac = s.rawcolliderset_coSetRadius, Ic = s.rawcolliderset_coHalfHeight, xc = s.rawcolliderset_coSetHalfHeight, jc = s.rawcolliderset_coRoundRadius, Pc = s.rawcolliderset_coSetRoundRadius, Fc = s.rawcolliderset_coVoxelData, Tc = s.rawcolliderset_coVoxelPrimitiveGeometry, zc = s.rawcolliderset_coVoxelSize, Mc = s.rawcolliderset_coSetVoxel, kc = s.rawcolliderset_coVertices, Lc = s.rawcolliderset_coIndices, Hc = s.rawcolliderset_coTriMeshFlags, Dc = s.rawcolliderset_coHeightFieldFlags, Nc = s.rawcolliderset_coHeightfieldHeights, Gc = s.rawcolliderset_coHeightfieldScale, Wc = s.rawcolliderset_coHeightfieldNRows, Bc = s.rawcolliderset_coHeightfieldNCols, Oc = s.rawcolliderset_coParent, qc = s.rawcolliderset_coSetEnabled, Uc = s.rawcolliderset_coIsEnabled, Vc = s.rawcolliderset_coSetContactSkin, Xc = s.rawcolliderset_coContactSkin, Jc = s.rawcolliderset_coFriction, Kc = s.rawcolliderset_coRestitution, Yc = s.rawcolliderset_coDensity, Zc = s.rawcolliderset_coMass, $c = s.rawcolliderset_coVolume, Qc = s.rawcolliderset_coCollisionGroups, tl = s.rawcolliderset_coSolverGroups, el = s.rawcolliderset_coActiveHooks, rl = s.rawcolliderset_coActiveCollisionTypes, il = s.rawcolliderset_coActiveEvents, nl = s.rawcolliderset_coContactForceEventThreshold, al = s.rawcolliderset_coContainsPoint, sl = s.rawcolliderset_coCastShape, ol = s.rawcolliderset_coCastCollider, _l = s.rawcolliderset_coIntersectsShape, cl = s.rawcolliderset_coContactShape, ll = s.rawcolliderset_coContactCollider, wl = s.rawcolliderset_coProjectPoint, dl = s.rawcolliderset_coIntersectsRay, hl = s.rawcolliderset_coCastRay, pl = s.rawcolliderset_coCastRayAndGetNormal, ul = s.rawcolliderset_coSetSensor, gl = s.rawcolliderset_coSetRestitution, bl = s.rawcolliderset_coSetFriction, ml = s.rawcolliderset_coFrictionCombineRule, fl = s.rawcolliderset_coSetFrictionCombineRule, yl = s.rawcolliderset_coRestitutionCombineRule, Sl = s.rawcolliderset_coSetRestitutionCombineRule, Rl = s.rawcolliderset_coSetCollisionGroups, vl = s.rawcolliderset_coSetSolverGroups, Cl = s.rawcolliderset_coSetActiveHooks, El = s.rawcolliderset_coSetActiveEvents, Al = s.rawcolliderset_coSetActiveCollisionTypes, Il = s.rawcolliderset_coSetShape, xl = s.rawcolliderset_coSetContactForceEventThreshold, jl = s.rawcolliderset_coSetDensity, Pl = s.rawcolliderset_coSetMass, Fl = s.rawcolliderset_coSetMassProperties, Tl = s.__wbg_rawcolliderset_free, zl = s.rawcolliderset_new, Ml = s.rawcolliderset_len, kl = s.rawcolliderset_contains, Ll = s.rawcolliderset_createCollider, Hl = s.rawcolliderset_remove, Dl = s.rawcolliderset_forEachColliderHandle, Nl = s.__wbg_rawshapecontact_free, Gl = s.__wbg_rawnarrowphase_free, Wl = s.rawnarrowphase_new, Bl = s.rawnarrowphase_contact_pairs_with, Ol = s.rawnarrowphase_contact_pair, ql = s.rawnarrowphase_intersection_pairs_with, Ul = s.rawnarrowphase_intersection_pair, Vl = s.__wbg_rawcontactmanifold_free, Xl = s.rawcontactpair_collider1, Jl = s.rawcontactpair_collider2, Kl = s.rawcontactpair_numContactManifolds, Yl = s.rawcontactpair_contactManifold, Zl = s.rawcontactmanifold_normal, $l = s.rawcontactmanifold_local_n1, Ql = s.rawcontactmanifold_local_n2, tw = s.rawcontactmanifold_subshape1, ew = s.rawcontactmanifold_subshape2, rw = s.rawcontactmanifold_num_contacts, iw = s.rawcontactmanifold_contact_local_p1, nw = s.rawcontactmanifold_contact_local_p2, aw = s.rawcontactmanifold_contact_dist, sw = s.rawcontactmanifold_contact_fid1, ow = s.rawcontactmanifold_contact_fid2, _w = s.rawcontactmanifold_contact_impulse, cw = s.rawcontactmanifold_contact_tangent_impulse_x, lw = s.rawcontactmanifold_contact_tangent_impulse_y, ww = s.rawcontactmanifold_num_solver_contacts, dw = s.rawcontactmanifold_solver_contact_point, hw = s.rawcontactmanifold_solver_contact_dist, pw = s.rawcontactmanifold_solver_contact_friction, uw = s.rawcontactmanifold_solver_contact_restitution, gw = s.rawcontactmanifold_solver_contact_tangent_velocity, bw = s.__wbg_rawpointprojection_free, mw = s.rawpointprojection_point, fw = s.rawpointprojection_isInside, yw = s.__wbg_rawpointcolliderprojection_free, Sw = s.rawpointcolliderprojection_colliderHandle, Rw = s.rawpointcolliderprojection_point, vw = s.rawpointcolliderprojection_isInside, Cw = s.rawpointcolliderprojection_featureType, Ew = s.rawpointcolliderprojection_featureId, Aw = s.__wbg_rawrayintersection_free, Iw = s.__wbg_rawraycolliderhit_free, xw = s.__wbg_rawshape_free, jw = s.rawshape_cuboid, Pw = s.rawshape_roundCuboid, Fw = s.rawshape_ball, Tw = s.rawshape_halfspace, zw = s.rawshape_capsule, Mw = s.rawshape_cylinder, kw = s.rawshape_roundCylinder, Lw = s.rawshape_cone, Hw = s.rawshape_roundCone, Dw = s.rawshape_voxels, Nw = s.rawshape_voxelsFromPoints, Gw = s.rawshape_polyline, Ww = s.rawshape_trimesh, Bw = s.rawshape_heightfield, Ow = s.rawshape_segment, qw = s.rawshape_triangle, Uw = s.rawshape_roundTriangle, Vw = s.rawshape_convexHull, Xw = s.rawshape_roundConvexHull, Jw = s.rawshape_convexMesh, Kw = s.rawshape_roundConvexMesh, Yw = s.rawshape_castShape, Zw = s.rawshape_intersectsShape, $w = s.rawshape_contactShape, Qw = s.rawshape_containsPoint, td = s.rawshape_projectPoint, ed = s.rawshape_intersectsRay, rd = s.rawshape_castRay, id = s.rawshape_castRayAndGetNormal, nd = s.__wbg_rawshapecasthit_free, ad = s.rawshapecasthit_witness1, sd = s.rawshapecasthit_normal1, od = s.rawshapecasthit_normal2, _d = s.__wbg_rawcollidershapecasthit_free, cd = s.rawcollidershapecasthit_time_of_impact, ld = s.rawcollidershapecasthit_witness1, wd = s.rawcollidershapecasthit_witness2, dd = s.rawrotation_new, hd = s.rawrotation_identity, pd = s.rawrotation_x, ud = s.rawrotation_w, gd = s.rawvector_zero, bd = s.rawvector_new, md = s.rawvector_set_x, fd = s.rawvector_set_z, yd = s.rawvector_xyz, Sd = s.rawvector_yxz, Rd = s.rawvector_zxy, vd = s.rawvector_xzy, Cd = s.rawvector_yzx, Ed = s.rawvector_zyx, Ad = s.rawsdpmatrix3_elements, Id = s.__wbg_rawdebugrenderpipeline_free, xd = s.rawdebugrenderpipeline_new, jd = s.rawdebugrenderpipeline_vertices, Pd = s.rawdebugrenderpipeline_colors, Fd = s.rawdebugrenderpipeline_render, Td = s.__wbg_raweventqueue_free, zd = s.__wbg_rawcontactforceevent_free, Md = s.rawcontactforceevent_collider2, kd = s.rawcontactforceevent_total_force, Ld = s.rawcontactforceevent_total_force_magnitude, Hd = s.rawcontactforceevent_max_force_direction, Dd = s.rawcontactforceevent_max_force_magnitude, Nd = s.raweventqueue_new, Gd = s.raweventqueue_drainCollisionEvents, Wd = s.raweventqueue_drainContactForceEvents, Bd = s.raweventqueue_clear, Od = s.__wbg_rawphysicspipeline_free, qd = s.rawphysicspipeline_new, Ud = s.rawphysicspipeline_step, Vd = s.rawphysicspipeline_stepWithEvents, Xd = s.rawquerypipeline_new, Jd = s.rawquerypipeline_update, Kd = s.rawquerypipeline_castRay, Yd = s.rawquerypipeline_castRayAndGetNormal, Zd = s.rawquerypipeline_intersectionsWithRay, $d = s.rawquerypipeline_intersectionWithShape, Qd = s.rawquerypipeline_projectPoint, th = s.rawquerypipeline_projectPointAndGetFeature, eh = s.rawquerypipeline_intersectionsWithPoint, rh = s.rawquerypipeline_castShape, ih = s.rawquerypipeline_intersectionsWithShape, nh = s.rawquerypipeline_collidersWithAabbIntersectingAabb, ah = s.__wbg_rawdeserializedworld_free, sh = s.rawdeserializedworld_takeGravity, oh = s.rawdeserializedworld_takeIntegrationParameters, _h = s.rawdeserializedworld_takeIslandManager, ch = s.rawdeserializedworld_takeBroadPhase, lh = s.rawdeserializedworld_takeNarrowPhase, wh = s.rawdeserializedworld_takeBodies, dh = s.rawdeserializedworld_takeColliders, hh = s.rawdeserializedworld_takeImpulseJoints, ph = s.rawdeserializedworld_takeMultibodyJoints, uh = s.__wbg_rawserializationpipeline_free, gh = s.rawserializationpipeline_new, bh = s.rawserializationpipeline_serializeAll, mh = s.rawserializationpipeline_deserializeAll, fh = s.rawcolliderset_isHandleValid, yh = s.rawkinematiccharactercontroller_offset, Sh = s.rawintegrationparameters_normalizedAllowedLinearError, Rh = s.rawintegrationparameters_numAdditionalFrictionIterations, vh = s.rawintegrationparameters_numInternalPgsIterations, Ch = s.rawrigidbodyset_len, Eh = s.rawshapecontact_distance, Ah = s.rawrayintersection_featureType, Ih = s.rawraycolliderintersection_colliderHandle, xh = s.rawrayintersection_time_of_impact, jh = s.rawraycolliderintersection_featureType, Ph = s.rawraycolliderhit_colliderHandle, Fh = s.rawraycolliderintersection_time_of_impact, Th = s.rawcollidershapecasthit_colliderHandle, zh = s.rawraycolliderhit_timeOfImpact, Mh = s.rawshapecasthit_time_of_impact, kh = s.rawrotation_y, Lh = s.rawrotation_z, Hh = s.rawvector_x, Dh = s.rawvector_y, Nh = s.rawvector_z, Gh = s.rawcontactforceevent_collider1, Wh = s.rawintegrationparameters_normalizedPredictionDistance, Bh = s.__wbg_rawquerypipeline_free, Oh = s.rawrayintersection_featureId, qh = s.rawraycolliderintersection_featureId, Uh = s.rawkinematiccharactercontroller_up, Vh = s.rawshapecontact_normal2, Xh = s.rawshapecontact_point1, Jh = s.rawshapecontact_point2, Kh = s.rawrayintersection_normal, Yh = s.rawraycolliderintersection_normal, Zh = s.rawshapecontact_normal1, $h = s.rawcollidershapecasthit_normal1, Qh = s.rawcollidershapecasthit_normal2, tp = s.rawshapecasthit_witness2, ep = s.rawintegrationparameters_set_numAdditionalFrictionIterations, rp = s.rawintegrationparameters_set_numInternalPgsIterations, ip = s.rawvector_set_y, np = s.__wbg_rawrotation_free, ap = s.__wbg_rawvector_free, sp = s.__wbg_rawraycolliderintersection_free, op = s.__wbg_rawsdpmatrix3_free, _p = s.__wbg_rawcontactpair_free, cp = s.__wbindgen_export_0, lp = s.__wbindgen_add_to_stack_pointer, wp = s.__wbindgen_export_1, dp = s.__wbindgen_export_2, hp = Object.freeze(Object.defineProperty({
    __proto__: null,
    __wbg_rawbroadphase_free: dc,
    __wbg_rawccdsolver_free: Ss,
    __wbg_rawcharactercollision_free: ia,
    __wbg_rawcolliderset_free: Tl,
    __wbg_rawcollidershapecasthit_free: _d,
    __wbg_rawcontactforceevent_free: zd,
    __wbg_rawcontactmanifold_free: Vl,
    __wbg_rawcontactpair_free: _p,
    __wbg_rawdebugrenderpipeline_free: Id,
    __wbg_rawdeserializedworld_free: ah,
    __wbg_rawdynamicraycastvehiclecontroller_free: Ca,
    __wbg_raweventqueue_free: Td,
    __wbg_rawgenericjoint_free: fo,
    __wbg_rawimpulsejointset_free: Bs,
    __wbg_rawintegrationparameters_free: Ys,
    __wbg_rawislandmanager_free: go,
    __wbg_rawkinematiccharactercontroller_free: Pn,
    __wbg_rawmultibodyjointset_free: Ho,
    __wbg_rawnarrowphase_free: Gl,
    __wbg_rawphysicspipeline_free: Od,
    __wbg_rawpidcontroller_free: ha,
    __wbg_rawpointcolliderprojection_free: yw,
    __wbg_rawpointprojection_free: bw,
    __wbg_rawquerypipeline_free: Bh,
    __wbg_rawraycolliderhit_free: Iw,
    __wbg_rawraycolliderintersection_free: sp,
    __wbg_rawrayintersection_free: Aw,
    __wbg_rawrigidbodyset_free: ac,
    __wbg_rawrotation_free: np,
    __wbg_rawsdpmatrix3_free: op,
    __wbg_rawserializationpipeline_free: uh,
    __wbg_rawshape_free: xw,
    __wbg_rawshapecasthit_free: nd,
    __wbg_rawshapecontact_free: Nl,
    __wbg_rawvector_free: ap,
    __wbindgen_add_to_stack_pointer: lp,
    __wbindgen_export_0: cp,
    __wbindgen_export_1: wp,
    __wbindgen_export_2: dp,
    memory: xn,
    rawbroadphase_new: hc,
    rawccdsolver_new: Rs,
    rawcharactercollision_handle: aa,
    rawcharactercollision_new: na,
    rawcharactercollision_toi: _a,
    rawcharactercollision_translationDeltaApplied: sa,
    rawcharactercollision_translationDeltaRemaining: oa,
    rawcharactercollision_worldNormal1: wa,
    rawcharactercollision_worldNormal2: da,
    rawcharactercollision_worldWitness1: ca,
    rawcharactercollision_worldWitness2: la,
    rawcolliderset_coActiveCollisionTypes: rl,
    rawcolliderset_coActiveEvents: il,
    rawcolliderset_coActiveHooks: el,
    rawcolliderset_coCastCollider: ol,
    rawcolliderset_coCastRay: hl,
    rawcolliderset_coCastRayAndGetNormal: pl,
    rawcolliderset_coCastShape: sl,
    rawcolliderset_coCollisionGroups: Qc,
    rawcolliderset_coContactCollider: ll,
    rawcolliderset_coContactForceEventThreshold: nl,
    rawcolliderset_coContactShape: cl,
    rawcolliderset_coContactSkin: Xc,
    rawcolliderset_coContainsPoint: al,
    rawcolliderset_coDensity: Yc,
    rawcolliderset_coFriction: Jc,
    rawcolliderset_coFrictionCombineRule: ml,
    rawcolliderset_coHalfExtents: vc,
    rawcolliderset_coHalfHeight: Ic,
    rawcolliderset_coHalfspaceNormal: Rc,
    rawcolliderset_coHeightFieldFlags: Dc,
    rawcolliderset_coHeightfieldHeights: Nc,
    rawcolliderset_coHeightfieldNCols: Bc,
    rawcolliderset_coHeightfieldNRows: Wc,
    rawcolliderset_coHeightfieldScale: Gc,
    rawcolliderset_coIndices: Lc,
    rawcolliderset_coIntersectsRay: dl,
    rawcolliderset_coIntersectsShape: _l,
    rawcolliderset_coIsEnabled: Uc,
    rawcolliderset_coIsSensor: yc,
    rawcolliderset_coMass: Zc,
    rawcolliderset_coParent: Oc,
    rawcolliderset_coProjectPoint: wl,
    rawcolliderset_coRadius: Ec,
    rawcolliderset_coRestitution: Kc,
    rawcolliderset_coRestitutionCombineRule: yl,
    rawcolliderset_coRotation: uc,
    rawcolliderset_coRoundRadius: jc,
    rawcolliderset_coSetActiveCollisionTypes: Al,
    rawcolliderset_coSetActiveEvents: El,
    rawcolliderset_coSetActiveHooks: Cl,
    rawcolliderset_coSetCollisionGroups: Rl,
    rawcolliderset_coSetContactForceEventThreshold: xl,
    rawcolliderset_coSetContactSkin: Vc,
    rawcolliderset_coSetDensity: jl,
    rawcolliderset_coSetEnabled: qc,
    rawcolliderset_coSetFriction: bl,
    rawcolliderset_coSetFrictionCombineRule: fl,
    rawcolliderset_coSetHalfExtents: Cc,
    rawcolliderset_coSetHalfHeight: xc,
    rawcolliderset_coSetMass: Pl,
    rawcolliderset_coSetMassProperties: Fl,
    rawcolliderset_coSetRadius: Ac,
    rawcolliderset_coSetRestitution: gl,
    rawcolliderset_coSetRestitutionCombineRule: Sl,
    rawcolliderset_coSetRotation: mc,
    rawcolliderset_coSetRotationWrtParent: fc,
    rawcolliderset_coSetRoundRadius: Pc,
    rawcolliderset_coSetSensor: ul,
    rawcolliderset_coSetShape: Il,
    rawcolliderset_coSetSolverGroups: vl,
    rawcolliderset_coSetTranslation: gc,
    rawcolliderset_coSetTranslationWrtParent: bc,
    rawcolliderset_coSetVoxel: Mc,
    rawcolliderset_coShapeType: Sc,
    rawcolliderset_coSolverGroups: tl,
    rawcolliderset_coTranslation: pc,
    rawcolliderset_coTriMeshFlags: Hc,
    rawcolliderset_coVertices: kc,
    rawcolliderset_coVolume: $c,
    rawcolliderset_coVoxelData: Fc,
    rawcolliderset_coVoxelPrimitiveGeometry: Tc,
    rawcolliderset_coVoxelSize: zc,
    rawcolliderset_contains: kl,
    rawcolliderset_createCollider: Ll,
    rawcolliderset_forEachColliderHandle: Dl,
    rawcolliderset_isHandleValid: fh,
    rawcolliderset_len: Ml,
    rawcolliderset_new: zl,
    rawcolliderset_remove: Hl,
    rawcollidershapecasthit_colliderHandle: Th,
    rawcollidershapecasthit_normal1: $h,
    rawcollidershapecasthit_normal2: Qh,
    rawcollidershapecasthit_time_of_impact: cd,
    rawcollidershapecasthit_witness1: ld,
    rawcollidershapecasthit_witness2: wd,
    rawcontactforceevent_collider1: Gh,
    rawcontactforceevent_collider2: Md,
    rawcontactforceevent_max_force_direction: Hd,
    rawcontactforceevent_max_force_magnitude: Dd,
    rawcontactforceevent_total_force: kd,
    rawcontactforceevent_total_force_magnitude: Ld,
    rawcontactmanifold_contact_dist: aw,
    rawcontactmanifold_contact_fid1: sw,
    rawcontactmanifold_contact_fid2: ow,
    rawcontactmanifold_contact_impulse: _w,
    rawcontactmanifold_contact_local_p1: iw,
    rawcontactmanifold_contact_local_p2: nw,
    rawcontactmanifold_contact_tangent_impulse_x: cw,
    rawcontactmanifold_contact_tangent_impulse_y: lw,
    rawcontactmanifold_local_n1: $l,
    rawcontactmanifold_local_n2: Ql,
    rawcontactmanifold_normal: Zl,
    rawcontactmanifold_num_contacts: rw,
    rawcontactmanifold_num_solver_contacts: ww,
    rawcontactmanifold_solver_contact_dist: hw,
    rawcontactmanifold_solver_contact_friction: pw,
    rawcontactmanifold_solver_contact_point: dw,
    rawcontactmanifold_solver_contact_restitution: uw,
    rawcontactmanifold_solver_contact_tangent_velocity: gw,
    rawcontactmanifold_subshape1: tw,
    rawcontactmanifold_subshape2: ew,
    rawcontactpair_collider1: Xl,
    rawcontactpair_collider2: Jl,
    rawcontactpair_contactManifold: Yl,
    rawcontactpair_numContactManifolds: Kl,
    rawdebugrenderpipeline_colors: Pd,
    rawdebugrenderpipeline_new: xd,
    rawdebugrenderpipeline_render: Fd,
    rawdebugrenderpipeline_vertices: jd,
    rawdeserializedworld_takeBodies: wh,
    rawdeserializedworld_takeBroadPhase: ch,
    rawdeserializedworld_takeColliders: dh,
    rawdeserializedworld_takeGravity: sh,
    rawdeserializedworld_takeImpulseJoints: hh,
    rawdeserializedworld_takeIntegrationParameters: oh,
    rawdeserializedworld_takeIslandManager: _h,
    rawdeserializedworld_takeMultibodyJoints: ph,
    rawdeserializedworld_takeNarrowPhase: lh,
    rawdynamicraycastvehiclecontroller_add_wheel: Ta,
    rawdynamicraycastvehiclecontroller_chassis: Ia,
    rawdynamicraycastvehiclecontroller_current_vehicle_speed: Aa,
    rawdynamicraycastvehiclecontroller_index_forward_axis: Pa,
    rawdynamicraycastvehiclecontroller_index_up_axis: xa,
    rawdynamicraycastvehiclecontroller_new: Ea,
    rawdynamicraycastvehiclecontroller_num_wheels: za,
    rawdynamicraycastvehiclecontroller_set_index_forward_axis: Fa,
    rawdynamicraycastvehiclecontroller_set_index_up_axis: ja,
    rawdynamicraycastvehiclecontroller_set_wheel_axle_cs: ss,
    rawdynamicraycastvehiclecontroller_set_wheel_brake: $a,
    rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs: La,
    rawdynamicraycastvehiclecontroller_set_wheel_direction_cs: ns,
    rawdynamicraycastvehiclecontroller_set_wheel_engine_force: rs,
    rawdynamicraycastvehiclecontroller_set_wheel_friction_slip: _s,
    rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force: Ya,
    rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel: Ga,
    rawdynamicraycastvehiclecontroller_set_wheel_radius: Ba,
    rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness: ls,
    rawdynamicraycastvehiclecontroller_set_wheel_steering: ts,
    rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression: Va,
    rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation: Ja,
    rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length: Da,
    rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness: qa,
    rawdynamicraycastvehiclecontroller_update_vehicle: Ma,
    rawdynamicraycastvehiclecontroller_wheel_axle_cs: as,
    rawdynamicraycastvehiclecontroller_wheel_brake: Za,
    rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs: ka,
    rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws: us,
    rawdynamicraycastvehiclecontroller_wheel_contact_point_ws: gs,
    rawdynamicraycastvehiclecontroller_wheel_direction_cs: is,
    rawdynamicraycastvehiclecontroller_wheel_engine_force: es,
    rawdynamicraycastvehiclecontroller_wheel_forward_impulse: ds,
    rawdynamicraycastvehiclecontroller_wheel_friction_slip: os,
    rawdynamicraycastvehiclecontroller_wheel_ground_object: ys,
    rawdynamicraycastvehiclecontroller_wheel_hard_point_ws: ms,
    rawdynamicraycastvehiclecontroller_wheel_is_in_contact: fs,
    rawdynamicraycastvehiclecontroller_wheel_max_suspension_force: Ka,
    rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel: Na,
    rawdynamicraycastvehiclecontroller_wheel_radius: Wa,
    rawdynamicraycastvehiclecontroller_wheel_rotation: ws,
    rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness: cs,
    rawdynamicraycastvehiclecontroller_wheel_side_impulse: hs,
    rawdynamicraycastvehiclecontroller_wheel_steering: Qa,
    rawdynamicraycastvehiclecontroller_wheel_suspension_compression: Ua,
    rawdynamicraycastvehiclecontroller_wheel_suspension_force: ps,
    rawdynamicraycastvehiclecontroller_wheel_suspension_length: bs,
    rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation: Xa,
    rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length: Ha,
    rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness: Oa,
    raweventqueue_clear: Bd,
    raweventqueue_drainCollisionEvents: Gd,
    raweventqueue_drainContactForceEvents: Wd,
    raweventqueue_new: Nd,
    rawgenericjoint_fixed: Eo,
    rawgenericjoint_generic: yo,
    rawgenericjoint_prismatic: Co,
    rawgenericjoint_revolute: Ao,
    rawgenericjoint_rope: Ro,
    rawgenericjoint_spherical: vo,
    rawgenericjoint_spring: So,
    rawimpulsejointset_contains: Xs,
    rawimpulsejointset_createJoint: qs,
    rawimpulsejointset_forEachJointAttachedToRigidBody: Ks,
    rawimpulsejointset_forEachJointHandle: Js,
    rawimpulsejointset_jointAnchor1: xs,
    rawimpulsejointset_jointAnchor2: js,
    rawimpulsejointset_jointBodyHandle1: Cs,
    rawimpulsejointset_jointBodyHandle2: Es,
    rawimpulsejointset_jointConfigureMotor: Ws,
    rawimpulsejointset_jointConfigureMotorModel: Ds,
    rawimpulsejointset_jointConfigureMotorPosition: Gs,
    rawimpulsejointset_jointConfigureMotorVelocity: Ns,
    rawimpulsejointset_jointContactsEnabled: Ts,
    rawimpulsejointset_jointFrameX1: As,
    rawimpulsejointset_jointFrameX2: Is,
    rawimpulsejointset_jointLimitsEnabled: Ms,
    rawimpulsejointset_jointLimitsMax: Ls,
    rawimpulsejointset_jointLimitsMin: ks,
    rawimpulsejointset_jointSetAnchor1: Ps,
    rawimpulsejointset_jointSetAnchor2: Fs,
    rawimpulsejointset_jointSetContactsEnabled: zs,
    rawimpulsejointset_jointSetLimits: Hs,
    rawimpulsejointset_jointType: vs,
    rawimpulsejointset_len: Vs,
    rawimpulsejointset_new: Os,
    rawimpulsejointset_remove: Us,
    rawintegrationparameters_contact_erp: Qs,
    rawintegrationparameters_dt: $s,
    rawintegrationparameters_lengthUnit: io,
    rawintegrationparameters_maxCcdSubsteps: ro,
    rawintegrationparameters_minIslandSize: eo,
    rawintegrationparameters_new: Zs,
    rawintegrationparameters_normalizedAllowedLinearError: Sh,
    rawintegrationparameters_normalizedPredictionDistance: Wh,
    rawintegrationparameters_numAdditionalFrictionIterations: Rh,
    rawintegrationparameters_numInternalPgsIterations: vh,
    rawintegrationparameters_numSolverIterations: to,
    rawintegrationparameters_set_contact_natural_frequency: ao,
    rawintegrationparameters_set_dt: no,
    rawintegrationparameters_set_lengthUnit: wo,
    rawintegrationparameters_set_maxCcdSubsteps: lo,
    rawintegrationparameters_set_minIslandSize: co,
    rawintegrationparameters_set_normalizedAllowedLinearError: so,
    rawintegrationparameters_set_normalizedPredictionDistance: oo,
    rawintegrationparameters_set_numAdditionalFrictionIterations: ep,
    rawintegrationparameters_set_numInternalPgsIterations: rp,
    rawintegrationparameters_set_numSolverIterations: _o,
    rawintegrationparameters_switchToSmallStepsPgsSolver: po,
    rawintegrationparameters_switchToSmallStepsPgsSolverWithoutWarmstart: uo,
    rawintegrationparameters_switchToStandardPgsSolver: ho,
    rawislandmanager_forEachActiveRigidBodyHandle: mo,
    rawislandmanager_new: bo,
    rawkinematiccharactercontroller_autostepEnabled: Wn,
    rawkinematiccharactercontroller_autostepIncludesDynamicBodies: Gn,
    rawkinematiccharactercontroller_autostepMaxHeight: Dn,
    rawkinematiccharactercontroller_autostepMinWidth: Nn,
    rawkinematiccharactercontroller_computeColliderMovement: $n,
    rawkinematiccharactercontroller_computedCollision: ra,
    rawkinematiccharactercontroller_computedGrounded: ta,
    rawkinematiccharactercontroller_computedMovement: Qn,
    rawkinematiccharactercontroller_disableAutostep: On,
    rawkinematiccharactercontroller_disableSnapToGround: Yn,
    rawkinematiccharactercontroller_enableAutostep: Bn,
    rawkinematiccharactercontroller_enableSnapToGround: Kn,
    rawkinematiccharactercontroller_maxSlopeClimbAngle: qn,
    rawkinematiccharactercontroller_minSlopeSlideAngle: Vn,
    rawkinematiccharactercontroller_new: Fn,
    rawkinematiccharactercontroller_normalNudgeFactor: zn,
    rawkinematiccharactercontroller_numComputedCollisions: ea,
    rawkinematiccharactercontroller_offset: yh,
    rawkinematiccharactercontroller_setMaxSlopeClimbAngle: Un,
    rawkinematiccharactercontroller_setMinSlopeSlideAngle: Xn,
    rawkinematiccharactercontroller_setNormalNudgeFactor: Mn,
    rawkinematiccharactercontroller_setOffset: kn,
    rawkinematiccharactercontroller_setSlideEnabled: Hn,
    rawkinematiccharactercontroller_setUp: Tn,
    rawkinematiccharactercontroller_slideEnabled: Ln,
    rawkinematiccharactercontroller_snapToGroundDistance: Jn,
    rawkinematiccharactercontroller_snapToGroundEnabled: Zn,
    rawkinematiccharactercontroller_up: Uh,
    rawmultibodyjointset_contains: Wo,
    rawmultibodyjointset_createJoint: No,
    rawmultibodyjointset_forEachJointAttachedToRigidBody: Oo,
    rawmultibodyjointset_forEachJointHandle: Bo,
    rawmultibodyjointset_jointAnchor1: Po,
    rawmultibodyjointset_jointAnchor2: Fo,
    rawmultibodyjointset_jointContactsEnabled: To,
    rawmultibodyjointset_jointFrameX1: xo,
    rawmultibodyjointset_jointFrameX2: jo,
    rawmultibodyjointset_jointLimitsEnabled: Mo,
    rawmultibodyjointset_jointLimitsMax: Lo,
    rawmultibodyjointset_jointLimitsMin: ko,
    rawmultibodyjointset_jointSetContactsEnabled: zo,
    rawmultibodyjointset_jointType: Io,
    rawmultibodyjointset_new: Do,
    rawmultibodyjointset_remove: Go,
    rawnarrowphase_contact_pair: Ol,
    rawnarrowphase_contact_pairs_with: Bl,
    rawnarrowphase_intersection_pair: Ul,
    rawnarrowphase_intersection_pairs_with: ql,
    rawnarrowphase_new: Wl,
    rawphysicspipeline_new: qd,
    rawphysicspipeline_step: Ud,
    rawphysicspipeline_stepWithEvents: Vd,
    rawpidcontroller_angular_correction: va,
    rawpidcontroller_apply_angular_correction: Sa,
    rawpidcontroller_apply_linear_correction: ya,
    rawpidcontroller_linear_correction: Ra,
    rawpidcontroller_new: pa,
    rawpidcontroller_reset_integrals: fa,
    rawpidcontroller_set_axes_mask: ma,
    rawpidcontroller_set_kd: ba,
    rawpidcontroller_set_ki: ga,
    rawpidcontroller_set_kp: ua,
    rawpointcolliderprojection_colliderHandle: Sw,
    rawpointcolliderprojection_featureId: Ew,
    rawpointcolliderprojection_featureType: Cw,
    rawpointcolliderprojection_isInside: vw,
    rawpointcolliderprojection_point: Rw,
    rawpointprojection_isInside: fw,
    rawpointprojection_point: mw,
    rawquerypipeline_castRay: Kd,
    rawquerypipeline_castRayAndGetNormal: Yd,
    rawquerypipeline_castShape: rh,
    rawquerypipeline_collidersWithAabbIntersectingAabb: nh,
    rawquerypipeline_intersectionWithShape: $d,
    rawquerypipeline_intersectionsWithPoint: eh,
    rawquerypipeline_intersectionsWithRay: Zd,
    rawquerypipeline_intersectionsWithShape: ih,
    rawquerypipeline_new: Xd,
    rawquerypipeline_projectPoint: Qd,
    rawquerypipeline_projectPointAndGetFeature: th,
    rawquerypipeline_update: Jd,
    rawraycolliderhit_colliderHandle: Ph,
    rawraycolliderhit_timeOfImpact: zh,
    rawraycolliderintersection_colliderHandle: Ih,
    rawraycolliderintersection_featureId: qh,
    rawraycolliderintersection_featureType: jh,
    rawraycolliderintersection_normal: Yh,
    rawraycolliderintersection_time_of_impact: Fh,
    rawrayintersection_featureId: Oh,
    rawrayintersection_featureType: Ah,
    rawrayintersection_normal: Kh,
    rawrayintersection_time_of_impact: xh,
    rawrigidbodyset_contains: cc,
    rawrigidbodyset_createRigidBody: oc,
    rawrigidbodyset_forEachRigidBodyHandle: lc,
    rawrigidbodyset_len: Ch,
    rawrigidbodyset_new: sc,
    rawrigidbodyset_propagateModifiedBodyPositionsToColliders: wc,
    rawrigidbodyset_rbAddForce: X_,
    rawrigidbodyset_rbAddForceAtPoint: Z_,
    rawrigidbodyset_rbAddTorque: K_,
    rawrigidbodyset_rbAdditionalSolverIterations: Q_,
    rawrigidbodyset_rbAngularDamping: D_,
    rawrigidbodyset_rbAngvel: o_,
    rawrigidbodyset_rbApplyImpulse: J_,
    rawrigidbodyset_rbApplyImpulseAtPoint: $_,
    rawrigidbodyset_rbApplyTorqueImpulse: Y_,
    rawrigidbodyset_rbBodyType: T_,
    rawrigidbodyset_rbCollider: F_,
    rawrigidbodyset_rbDominanceGroup: h_,
    rawrigidbodyset_rbEffectiveAngularInertia: A_,
    rawrigidbodyset_rbEffectiveInvMass: f_,
    rawrigidbodyset_rbEffectiveWorldInvInertiaSqrt: E_,
    rawrigidbodyset_rbEnableCcd: u_,
    rawrigidbodyset_rbGravityScale: O_,
    rawrigidbodyset_rbInvMass: m_,
    rawrigidbodyset_rbInvPrincipalInertiaSqrt: R_,
    rawrigidbodyset_rbIsCcdEnabled: x_,
    rawrigidbodyset_rbIsDynamic: L_,
    rawrigidbodyset_rbIsEnabled: B_,
    rawrigidbodyset_rbIsFixed: M_,
    rawrigidbodyset_rbIsKinematic: k_,
    rawrigidbodyset_rbIsMoving: Jo,
    rawrigidbodyset_rbIsSleeping: Xo,
    rawrigidbodyset_rbLinearDamping: H_,
    rawrigidbodyset_rbLinvel: s_,
    rawrigidbodyset_rbLocalCom: y_,
    rawrigidbodyset_rbLockRotations: w_,
    rawrigidbodyset_rbLockTranslations: c_,
    rawrigidbodyset_rbMass: b_,
    rawrigidbodyset_rbNextRotation: Yo,
    rawrigidbodyset_rbNextTranslation: Ko,
    rawrigidbodyset_rbNumColliders: P_,
    rawrigidbodyset_rbPrincipalInertia: C_,
    rawrigidbodyset_rbPrincipalInertiaLocalFrame: v_,
    rawrigidbodyset_rbRecomputeMassPropertiesFromColliders: i_,
    rawrigidbodyset_rbResetForces: U_,
    rawrigidbodyset_rbResetTorques: V_,
    rawrigidbodyset_rbRotation: Uo,
    rawrigidbodyset_rbSetAdditionalMass: n_,
    rawrigidbodyset_rbSetAdditionalMassProperties: a_,
    rawrigidbodyset_rbSetAdditionalSolverIterations: tc,
    rawrigidbodyset_rbSetAngularDamping: G_,
    rawrigidbodyset_rbSetAngvel: t_,
    rawrigidbodyset_rbSetBodyType: z_,
    rawrigidbodyset_rbSetDominanceGroup: p_,
    rawrigidbodyset_rbSetEnabled: W_,
    rawrigidbodyset_rbSetEnabledRotations: d_,
    rawrigidbodyset_rbSetEnabledTranslations: l_,
    rawrigidbodyset_rbSetGravityScale: q_,
    rawrigidbodyset_rbSetLinearDamping: N_,
    rawrigidbodyset_rbSetLinvel: Qo,
    rawrigidbodyset_rbSetNextKinematicRotation: r_,
    rawrigidbodyset_rbSetNextKinematicTranslation: e_,
    rawrigidbodyset_rbSetRotation: $o,
    rawrigidbodyset_rbSetSoftCcdPrediction: g_,
    rawrigidbodyset_rbSetTranslation: Zo,
    rawrigidbodyset_rbSetUserData: rc,
    rawrigidbodyset_rbSleep: Vo,
    rawrigidbodyset_rbSoftCcdPrediction: j_,
    rawrigidbodyset_rbTranslation: qo,
    rawrigidbodyset_rbUserData: ec,
    rawrigidbodyset_rbUserForce: ic,
    rawrigidbodyset_rbUserTorque: nc,
    rawrigidbodyset_rbVelocityAtPoint: __,
    rawrigidbodyset_rbWakeUp: I_,
    rawrigidbodyset_rbWorldCom: S_,
    rawrigidbodyset_remove: _c,
    rawrotation_identity: hd,
    rawrotation_new: dd,
    rawrotation_w: ud,
    rawrotation_x: pd,
    rawrotation_y: kh,
    rawrotation_z: Lh,
    rawsdpmatrix3_elements: Ad,
    rawserializationpipeline_deserializeAll: mh,
    rawserializationpipeline_new: gh,
    rawserializationpipeline_serializeAll: bh,
    rawshape_ball: Fw,
    rawshape_capsule: zw,
    rawshape_castRay: rd,
    rawshape_castRayAndGetNormal: id,
    rawshape_castShape: Yw,
    rawshape_cone: Lw,
    rawshape_contactShape: $w,
    rawshape_containsPoint: Qw,
    rawshape_convexHull: Vw,
    rawshape_convexMesh: Jw,
    rawshape_cuboid: jw,
    rawshape_cylinder: Mw,
    rawshape_halfspace: Tw,
    rawshape_heightfield: Bw,
    rawshape_intersectsRay: ed,
    rawshape_intersectsShape: Zw,
    rawshape_polyline: Gw,
    rawshape_projectPoint: td,
    rawshape_roundCone: Hw,
    rawshape_roundConvexHull: Xw,
    rawshape_roundConvexMesh: Kw,
    rawshape_roundCuboid: Pw,
    rawshape_roundCylinder: kw,
    rawshape_roundTriangle: Uw,
    rawshape_segment: Ow,
    rawshape_triangle: qw,
    rawshape_trimesh: Ww,
    rawshape_voxels: Dw,
    rawshape_voxelsFromPoints: Nw,
    rawshapecasthit_normal1: sd,
    rawshapecasthit_normal2: od,
    rawshapecasthit_time_of_impact: Mh,
    rawshapecasthit_witness1: ad,
    rawshapecasthit_witness2: tp,
    rawshapecontact_distance: Eh,
    rawshapecontact_normal1: Zh,
    rawshapecontact_normal2: Vh,
    rawshapecontact_point1: Xh,
    rawshapecontact_point2: Jh,
    rawvector_new: bd,
    rawvector_set_x: md,
    rawvector_set_y: ip,
    rawvector_set_z: fd,
    rawvector_x: Hh,
    rawvector_xyz: yd,
    rawvector_xzy: vd,
    rawvector_y: Dh,
    rawvector_yxz: Sd,
    rawvector_yzx: Cd,
    rawvector_z: Nh,
    rawvector_zero: gd,
    rawvector_zxy: Rd,
    rawvector_zyx: Ed,
    version: jn
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  qi(hp);
  Hr = class {
    constructor(t, e, r) {
      this.x = t, this.y = e, this.z = r;
    }
  };
  class w {
    static new(t, e, r) {
      return new Hr(t, e, r);
    }
    static intoRaw(t) {
      return new l(t.x, t.y, t.z);
    }
    static zeros() {
      return w.new(0, 0, 0);
    }
    static fromRaw(t) {
      if (!t) return null;
      let e = w.new(t.x, t.y, t.z);
      return t.free(), e;
    }
    static copy(t, e) {
      t.x = e.x, t.y = e.y, t.z = e.z;
    }
  }
  class ce {
    constructor(t, e, r, a) {
      this.x = t, this.y = e, this.z = r, this.w = a;
    }
  }
  class S {
    static identity() {
      return new ce(0, 0, 0, 1);
    }
    static fromRaw(t) {
      if (!t) return null;
      let e = new ce(t.x, t.y, t.z, t.w);
      return t.free(), e;
    }
    static intoRaw(t) {
      return new R(t.x, t.y, t.z, t.w);
    }
    static copy(t, e) {
      t.x = e.x, t.y = e.y, t.z = e.z, t.w = e.w;
    }
  }
  class Dr {
    get m11() {
      return this.elements[0];
    }
    get m12() {
      return this.elements[1];
    }
    get m21() {
      return this.m12;
    }
    get m13() {
      return this.elements[2];
    }
    get m31() {
      return this.m13;
    }
    get m22() {
      return this.elements[3];
    }
    get m23() {
      return this.elements[4];
    }
    get m32() {
      return this.m23;
    }
    get m33() {
      return this.elements[5];
    }
    constructor(t) {
      this.elements = t;
    }
  }
  class le {
    static fromRaw(t) {
      const e = new Dr(t.elements());
      return t.free(), e;
    }
  }
  var O;
  (function(n) {
    n[n.Dynamic = 0] = "Dynamic", n[n.Fixed = 1] = "Fixed", n[n.KinematicPositionBased = 2] = "KinematicPositionBased", n[n.KinematicVelocityBased = 3] = "KinematicVelocityBased";
  })(O || (O = {}));
  class we {
    constructor(t, e, r) {
      this.rawSet = t, this.colliderSet = e, this.handle = r;
    }
    finalizeDeserialization(t) {
      this.colliderSet = t;
    }
    isValid() {
      return this.rawSet.contains(this.handle);
    }
    lockTranslations(t, e) {
      return this.rawSet.rbLockTranslations(this.handle, t, e);
    }
    lockRotations(t, e) {
      return this.rawSet.rbLockRotations(this.handle, t, e);
    }
    setEnabledTranslations(t, e, r, a) {
      return this.rawSet.rbSetEnabledTranslations(this.handle, t, e, r, a);
    }
    restrictTranslations(t, e, r, a) {
      this.setEnabledTranslations(t, e, r, a);
    }
    setEnabledRotations(t, e, r, a) {
      return this.rawSet.rbSetEnabledRotations(this.handle, t, e, r, a);
    }
    restrictRotations(t, e, r, a) {
      this.setEnabledRotations(t, e, r, a);
    }
    dominanceGroup() {
      return this.rawSet.rbDominanceGroup(this.handle);
    }
    setDominanceGroup(t) {
      this.rawSet.rbSetDominanceGroup(this.handle, t);
    }
    additionalSolverIterations() {
      return this.rawSet.rbAdditionalSolverIterations(this.handle);
    }
    setAdditionalSolverIterations(t) {
      this.rawSet.rbSetAdditionalSolverIterations(this.handle, t);
    }
    enableCcd(t) {
      this.rawSet.rbEnableCcd(this.handle, t);
    }
    setSoftCcdPrediction(t) {
      this.rawSet.rbSetSoftCcdPrediction(this.handle, t);
    }
    softCcdPrediction() {
      return this.rawSet.rbSoftCcdPrediction(this.handle);
    }
    translation() {
      let t = this.rawSet.rbTranslation(this.handle);
      return w.fromRaw(t);
    }
    rotation() {
      let t = this.rawSet.rbRotation(this.handle);
      return S.fromRaw(t);
    }
    nextTranslation() {
      let t = this.rawSet.rbNextTranslation(this.handle);
      return w.fromRaw(t);
    }
    nextRotation() {
      let t = this.rawSet.rbNextRotation(this.handle);
      return S.fromRaw(t);
    }
    setTranslation(t, e) {
      this.rawSet.rbSetTranslation(this.handle, t.x, t.y, t.z, e);
    }
    setLinvel(t, e) {
      let r = w.intoRaw(t);
      this.rawSet.rbSetLinvel(this.handle, r, e), r.free();
    }
    gravityScale() {
      return this.rawSet.rbGravityScale(this.handle);
    }
    setGravityScale(t, e) {
      this.rawSet.rbSetGravityScale(this.handle, t, e);
    }
    setRotation(t, e) {
      this.rawSet.rbSetRotation(this.handle, t.x, t.y, t.z, t.w, e);
    }
    setAngvel(t, e) {
      let r = w.intoRaw(t);
      this.rawSet.rbSetAngvel(this.handle, r, e), r.free();
    }
    setNextKinematicTranslation(t) {
      this.rawSet.rbSetNextKinematicTranslation(this.handle, t.x, t.y, t.z);
    }
    setNextKinematicRotation(t) {
      this.rawSet.rbSetNextKinematicRotation(this.handle, t.x, t.y, t.z, t.w);
    }
    linvel() {
      return w.fromRaw(this.rawSet.rbLinvel(this.handle));
    }
    velocityAtPoint(t) {
      const e = w.intoRaw(t);
      let r = w.fromRaw(this.rawSet.rbVelocityAtPoint(this.handle, e));
      return e.free(), r;
    }
    angvel() {
      return w.fromRaw(this.rawSet.rbAngvel(this.handle));
    }
    mass() {
      return this.rawSet.rbMass(this.handle);
    }
    effectiveInvMass() {
      return w.fromRaw(this.rawSet.rbEffectiveInvMass(this.handle));
    }
    invMass() {
      return this.rawSet.rbInvMass(this.handle);
    }
    localCom() {
      return w.fromRaw(this.rawSet.rbLocalCom(this.handle));
    }
    worldCom() {
      return w.fromRaw(this.rawSet.rbWorldCom(this.handle));
    }
    invPrincipalInertiaSqrt() {
      return w.fromRaw(this.rawSet.rbInvPrincipalInertiaSqrt(this.handle));
    }
    principalInertia() {
      return w.fromRaw(this.rawSet.rbPrincipalInertia(this.handle));
    }
    principalInertiaLocalFrame() {
      return S.fromRaw(this.rawSet.rbPrincipalInertiaLocalFrame(this.handle));
    }
    effectiveWorldInvInertiaSqrt() {
      return le.fromRaw(this.rawSet.rbEffectiveWorldInvInertiaSqrt(this.handle));
    }
    effectiveAngularInertia() {
      return le.fromRaw(this.rawSet.rbEffectiveAngularInertia(this.handle));
    }
    sleep() {
      this.rawSet.rbSleep(this.handle);
    }
    wakeUp() {
      this.rawSet.rbWakeUp(this.handle);
    }
    isCcdEnabled() {
      return this.rawSet.rbIsCcdEnabled(this.handle);
    }
    numColliders() {
      return this.rawSet.rbNumColliders(this.handle);
    }
    collider(t) {
      return this.colliderSet.get(this.rawSet.rbCollider(this.handle, t));
    }
    setEnabled(t) {
      this.rawSet.rbSetEnabled(this.handle, t);
    }
    isEnabled() {
      return this.rawSet.rbIsEnabled(this.handle);
    }
    bodyType() {
      return this.rawSet.rbBodyType(this.handle);
    }
    setBodyType(t, e) {
      return this.rawSet.rbSetBodyType(this.handle, t, e);
    }
    isSleeping() {
      return this.rawSet.rbIsSleeping(this.handle);
    }
    isMoving() {
      return this.rawSet.rbIsMoving(this.handle);
    }
    isFixed() {
      return this.rawSet.rbIsFixed(this.handle);
    }
    isKinematic() {
      return this.rawSet.rbIsKinematic(this.handle);
    }
    isDynamic() {
      return this.rawSet.rbIsDynamic(this.handle);
    }
    linearDamping() {
      return this.rawSet.rbLinearDamping(this.handle);
    }
    angularDamping() {
      return this.rawSet.rbAngularDamping(this.handle);
    }
    setLinearDamping(t) {
      this.rawSet.rbSetLinearDamping(this.handle, t);
    }
    recomputeMassPropertiesFromColliders() {
      this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle, this.colliderSet.raw);
    }
    setAdditionalMass(t, e) {
      this.rawSet.rbSetAdditionalMass(this.handle, t, e);
    }
    setAdditionalMassProperties(t, e, r, a, o) {
      let _ = w.intoRaw(e), d = w.intoRaw(r), h = S.intoRaw(a);
      this.rawSet.rbSetAdditionalMassProperties(this.handle, t, _, d, h, o), _.free(), d.free(), h.free();
    }
    setAngularDamping(t) {
      this.rawSet.rbSetAngularDamping(this.handle, t);
    }
    resetForces(t) {
      this.rawSet.rbResetForces(this.handle, t);
    }
    resetTorques(t) {
      this.rawSet.rbResetTorques(this.handle, t);
    }
    addForce(t, e) {
      const r = w.intoRaw(t);
      this.rawSet.rbAddForce(this.handle, r, e), r.free();
    }
    applyImpulse(t, e) {
      const r = w.intoRaw(t);
      this.rawSet.rbApplyImpulse(this.handle, r, e), r.free();
    }
    addTorque(t, e) {
      const r = w.intoRaw(t);
      this.rawSet.rbAddTorque(this.handle, r, e), r.free();
    }
    applyTorqueImpulse(t, e) {
      const r = w.intoRaw(t);
      this.rawSet.rbApplyTorqueImpulse(this.handle, r, e), r.free();
    }
    addForceAtPoint(t, e, r) {
      const a = w.intoRaw(t), o = w.intoRaw(e);
      this.rawSet.rbAddForceAtPoint(this.handle, a, o, r), a.free(), o.free();
    }
    applyImpulseAtPoint(t, e, r) {
      const a = w.intoRaw(t), o = w.intoRaw(e);
      this.rawSet.rbApplyImpulseAtPoint(this.handle, a, o, r), a.free(), o.free();
    }
    userForce() {
      return w.fromRaw(this.rawSet.rbUserForce(this.handle));
    }
    userTorque() {
      return w.fromRaw(this.rawSet.rbUserTorque(this.handle));
    }
  }
  V = class {
    constructor(t) {
      this.enabled = true, this.status = t, this.translation = w.zeros(), this.rotation = S.identity(), this.gravityScale = 1, this.linvel = w.zeros(), this.mass = 0, this.massOnly = false, this.centerOfMass = w.zeros(), this.translationsEnabledX = true, this.translationsEnabledY = true, this.angvel = w.zeros(), this.principalAngularInertia = w.zeros(), this.angularInertiaLocalFrame = S.identity(), this.translationsEnabledZ = true, this.rotationsEnabledX = true, this.rotationsEnabledY = true, this.rotationsEnabledZ = true, this.linearDamping = 0, this.angularDamping = 0, this.canSleep = true, this.sleeping = false, this.ccdEnabled = false, this.softCcdPrediction = 0, this.dominanceGroup = 0, this.additionalSolverIterations = 0;
    }
    static dynamic() {
      return new V(O.Dynamic);
    }
    static kinematicPositionBased() {
      return new V(O.KinematicPositionBased);
    }
    static kinematicVelocityBased() {
      return new V(O.KinematicVelocityBased);
    }
    static fixed() {
      return new V(O.Fixed);
    }
    static newDynamic() {
      return new V(O.Dynamic);
    }
    static newKinematicPositionBased() {
      return new V(O.KinematicPositionBased);
    }
    static newKinematicVelocityBased() {
      return new V(O.KinematicVelocityBased);
    }
    static newStatic() {
      return new V(O.Fixed);
    }
    setDominanceGroup(t) {
      return this.dominanceGroup = t, this;
    }
    setAdditionalSolverIterations(t) {
      return this.additionalSolverIterations = t, this;
    }
    setEnabled(t) {
      return this.enabled = t, this;
    }
    setTranslation(t, e, r) {
      if (typeof t != "number" || typeof e != "number" || typeof r != "number") throw TypeError("The translation components must be numbers.");
      return this.translation = {
        x: t,
        y: e,
        z: r
      }, this;
    }
    setRotation(t) {
      return S.copy(this.rotation, t), this;
    }
    setGravityScale(t) {
      return this.gravityScale = t, this;
    }
    setAdditionalMass(t) {
      return this.mass = t, this.massOnly = true, this;
    }
    setLinvel(t, e, r) {
      if (typeof t != "number" || typeof e != "number" || typeof r != "number") throw TypeError("The linvel components must be numbers.");
      return this.linvel = {
        x: t,
        y: e,
        z: r
      }, this;
    }
    setAngvel(t) {
      return w.copy(this.angvel, t), this;
    }
    setAdditionalMassProperties(t, e, r, a) {
      return this.mass = t, w.copy(this.centerOfMass, e), w.copy(this.principalAngularInertia, r), S.copy(this.angularInertiaLocalFrame, a), this.massOnly = false, this;
    }
    enabledTranslations(t, e, r) {
      return this.translationsEnabledX = t, this.translationsEnabledY = e, this.translationsEnabledZ = r, this;
    }
    restrictTranslations(t, e, r) {
      return this.enabledTranslations(t, e, r);
    }
    lockTranslations() {
      return this.enabledTranslations(false, false, false);
    }
    enabledRotations(t, e, r) {
      return this.rotationsEnabledX = t, this.rotationsEnabledY = e, this.rotationsEnabledZ = r, this;
    }
    restrictRotations(t, e, r) {
      return this.enabledRotations(t, e, r);
    }
    lockRotations() {
      return this.restrictRotations(false, false, false);
    }
    setLinearDamping(t) {
      return this.linearDamping = t, this;
    }
    setAngularDamping(t) {
      return this.angularDamping = t, this;
    }
    setCanSleep(t) {
      return this.canSleep = t, this;
    }
    setSleeping(t) {
      return this.sleeping = t, this;
    }
    setCcdEnabled(t) {
      return this.ccdEnabled = t, this;
    }
    setSoftCcdPrediction(t) {
      return this.softCcdPrediction = t, this;
    }
    setUserData(t) {
      return this.userData = t, this;
    }
  };
  class Nt {
    constructor() {
      this.fconv = new Float64Array(1), this.uconv = new Uint32Array(this.fconv.buffer), this.data = new Array(), this.size = 0;
    }
    set(t, e) {
      let r = this.index(t);
      for (; this.data.length <= r; ) this.data.push(null);
      this.data[r] == null && (this.size += 1), this.data[r] = e;
    }
    len() {
      return this.size;
    }
    delete(t) {
      let e = this.index(t);
      e < this.data.length && (this.data[e] != null && (this.size -= 1), this.data[e] = null);
    }
    clear() {
      this.data = new Array();
    }
    get(t) {
      let e = this.index(t);
      return e < this.data.length ? this.data[e] : null;
    }
    forEach(t) {
      for (const e of this.data) e != null && t(e);
    }
    getAll() {
      return this.data.filter((t) => t != null);
    }
    index(t) {
      return this.fconv[0] = t, this.uconv[0];
    }
  }
  class Nr {
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
    }
    constructor(t) {
      this.raw = t || new I(), this.map = new Nt(), t && t.forEachRigidBodyHandle((e) => {
        this.map.set(e, new we(t, null, e));
      });
    }
    finalizeDeserialization(t) {
      this.map.forEach((e) => e.finalizeDeserialization(t));
    }
    createRigidBody(t, e) {
      let r = w.intoRaw(e.translation), a = S.intoRaw(e.rotation), o = w.intoRaw(e.linvel), _ = w.intoRaw(e.centerOfMass), d = w.intoRaw(e.angvel), h = w.intoRaw(e.principalAngularInertia), p = S.intoRaw(e.angularInertiaLocalFrame), u = this.raw.createRigidBody(e.enabled, r, a, e.gravityScale, e.mass, e.massOnly, _, o, d, h, p, e.translationsEnabledX, e.translationsEnabledY, e.translationsEnabledZ, e.rotationsEnabledX, e.rotationsEnabledY, e.rotationsEnabledZ, e.linearDamping, e.angularDamping, e.status, e.canSleep, e.sleeping, e.softCcdPrediction, e.ccdEnabled, e.dominanceGroup, e.additionalSolverIterations);
      r.free(), a.free(), o.free(), _.free(), d.free(), h.free(), p.free();
      const g = new we(this.raw, t, u);
      return g.userData = e.userData, this.map.set(u, g), g;
    }
    remove(t, e, r, a, o) {
      for (let _ = 0; _ < this.raw.rbNumColliders(t); _ += 1) r.unmap(this.raw.rbCollider(t, _));
      a.forEachJointHandleAttachedToRigidBody(t, (_) => a.unmap(_)), o.forEachJointHandleAttachedToRigidBody(t, (_) => o.unmap(_)), this.raw.remove(t, e.raw, r.raw, a.raw, o.raw), this.map.delete(t);
    }
    len() {
      return this.map.len();
    }
    contains(t) {
      return this.get(t) != null;
    }
    get(t) {
      return this.map.get(t);
    }
    forEach(t) {
      this.map.forEach(t);
    }
    forEachActiveRigidBody(t, e) {
      t.forEachActiveRigidBodyHandle((r) => {
        e(this.get(r));
      });
    }
    getAll() {
      return this.map.getAll();
    }
  }
  class Gr {
    constructor(t) {
      this.raw = t || new it();
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    get dt() {
      return this.raw.dt;
    }
    get contact_erp() {
      return this.raw.contact_erp;
    }
    get lengthUnit() {
      return this.raw.lengthUnit;
    }
    get normalizedAllowedLinearError() {
      return this.raw.normalizedAllowedLinearError;
    }
    get normalizedPredictionDistance() {
      return this.raw.normalizedPredictionDistance;
    }
    get numSolverIterations() {
      return this.raw.numSolverIterations;
    }
    get numAdditionalFrictionIterations() {
      return this.raw.numAdditionalFrictionIterations;
    }
    get numInternalPgsIterations() {
      return this.raw.numInternalPgsIterations;
    }
    get minIslandSize() {
      return this.raw.minIslandSize;
    }
    get maxCcdSubsteps() {
      return this.raw.maxCcdSubsteps;
    }
    set dt(t) {
      this.raw.dt = t;
    }
    set contact_natural_frequency(t) {
      this.raw.contact_natural_frequency = t;
    }
    set lengthUnit(t) {
      this.raw.lengthUnit = t;
    }
    set normalizedAllowedLinearError(t) {
      this.raw.normalizedAllowedLinearError = t;
    }
    set normalizedPredictionDistance(t) {
      this.raw.normalizedPredictionDistance = t;
    }
    set numSolverIterations(t) {
      this.raw.numSolverIterations = t;
    }
    set numAdditionalFrictionIterations(t) {
      this.raw.numAdditionalFrictionIterations = t;
    }
    set numInternalPgsIterations(t) {
      this.raw.numInternalPgsIterations = t;
    }
    set minIslandSize(t) {
      this.raw.minIslandSize = t;
    }
    set maxCcdSubsteps(t) {
      this.raw.maxCcdSubsteps = t;
    }
    switchToStandardPgsSolver() {
      this.raw.switchToStandardPgsSolver();
    }
    switchToSmallStepsPgsSolver() {
      this.raw.switchToSmallStepsPgsSolver();
    }
    switchToSmallStepsPgsSolverWithoutWarmstart() {
      this.raw.switchToSmallStepsPgsSolverWithoutWarmstart();
    }
  }
  var H;
  (function(n) {
    n[n.Revolute = 0] = "Revolute", n[n.Fixed = 1] = "Fixed", n[n.Prismatic = 2] = "Prismatic", n[n.Rope = 3] = "Rope", n[n.Spring = 4] = "Spring", n[n.Spherical = 5] = "Spherical", n[n.Generic = 6] = "Generic";
  })(H || (H = {}));
  var de;
  (function(n) {
    n[n.AccelerationBased = 0] = "AccelerationBased", n[n.ForceBased = 1] = "ForceBased";
  })(de || (de = {}));
  var he;
  (function(n) {
    n[n.LinX = 1] = "LinX", n[n.LinY = 2] = "LinY", n[n.LinZ = 4] = "LinZ", n[n.AngX = 8] = "AngX", n[n.AngY = 16] = "AngY", n[n.AngZ = 32] = "AngZ";
  })(he || (he = {}));
  class U {
    constructor(t, e, r) {
      this.rawSet = t, this.bodySet = e, this.handle = r;
    }
    static newTyped(t, e, r) {
      switch (t.jointType(r)) {
        case q.Revolute:
          return new Ur(t, e, r);
        case q.Prismatic:
          return new qr(t, e, r);
        case q.Fixed:
          return new Wr(t, e, r);
        case q.Spring:
          return new Or(t, e, r);
        case q.Rope:
          return new Br(t, e, r);
        case q.Spherical:
          return new Xr(t, e, r);
        case q.Generic:
          return new Vr(t, e, r);
        default:
          return new U(t, e, r);
      }
    }
    finalizeDeserialization(t) {
      this.bodySet = t;
    }
    isValid() {
      return this.rawSet.contains(this.handle);
    }
    body1() {
      return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle));
    }
    body2() {
      return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle));
    }
    type() {
      return this.rawSet.jointType(this.handle);
    }
    frameX1() {
      return S.fromRaw(this.rawSet.jointFrameX1(this.handle));
    }
    frameX2() {
      return S.fromRaw(this.rawSet.jointFrameX2(this.handle));
    }
    anchor1() {
      return w.fromRaw(this.rawSet.jointAnchor1(this.handle));
    }
    anchor2() {
      return w.fromRaw(this.rawSet.jointAnchor2(this.handle));
    }
    setAnchor1(t) {
      const e = w.intoRaw(t);
      this.rawSet.jointSetAnchor1(this.handle, e), e.free();
    }
    setAnchor2(t) {
      const e = w.intoRaw(t);
      this.rawSet.jointSetAnchor2(this.handle, e), e.free();
    }
    setContactsEnabled(t) {
      this.rawSet.jointSetContactsEnabled(this.handle, t);
    }
    contactsEnabled() {
      return this.rawSet.jointContactsEnabled(this.handle);
    }
  }
  class Pe extends U {
    limitsEnabled() {
      return this.rawSet.jointLimitsEnabled(this.handle, this.rawAxis());
    }
    limitsMin() {
      return this.rawSet.jointLimitsMin(this.handle, this.rawAxis());
    }
    limitsMax() {
      return this.rawSet.jointLimitsMax(this.handle, this.rawAxis());
    }
    setLimits(t, e) {
      this.rawSet.jointSetLimits(this.handle, this.rawAxis(), t, e);
    }
    configureMotorModel(t) {
      this.rawSet.jointConfigureMotorModel(this.handle, this.rawAxis(), t);
    }
    configureMotorVelocity(t, e) {
      this.rawSet.jointConfigureMotorVelocity(this.handle, this.rawAxis(), t, e);
    }
    configureMotorPosition(t, e, r) {
      this.rawSet.jointConfigureMotorPosition(this.handle, this.rawAxis(), t, e, r);
    }
    configureMotor(t, e, r, a) {
      this.rawSet.jointConfigureMotor(this.handle, this.rawAxis(), t, e, r, a);
    }
  }
  class Wr extends U {
  }
  class Br extends U {
  }
  class Or extends U {
  }
  class qr extends Pe {
    rawAxis() {
      return zt.LinX;
    }
  }
  class Ur extends Pe {
    rawAxis() {
      return zt.AngX;
    }
  }
  class Vr extends U {
  }
  class Xr extends U {
  }
  class J {
    constructor() {
    }
    static fixed(t, e, r, a) {
      let o = new J();
      return o.anchor1 = t, o.anchor2 = r, o.frame1 = e, o.frame2 = a, o.jointType = H.Fixed, o;
    }
    static spring(t, e, r, a, o) {
      let _ = new J();
      return _.anchor1 = a, _.anchor2 = o, _.length = t, _.stiffness = e, _.damping = r, _.jointType = H.Spring, _;
    }
    static rope(t, e, r) {
      let a = new J();
      return a.anchor1 = e, a.anchor2 = r, a.length = t, a.jointType = H.Rope, a;
    }
    static generic(t, e, r, a) {
      let o = new J();
      return o.anchor1 = t, o.anchor2 = e, o.axis = r, o.axesMask = a, o.jointType = H.Generic, o;
    }
    static spherical(t, e) {
      let r = new J();
      return r.anchor1 = t, r.anchor2 = e, r.jointType = H.Spherical, r;
    }
    static prismatic(t, e, r) {
      let a = new J();
      return a.anchor1 = t, a.anchor2 = e, a.axis = r, a.jointType = H.Prismatic, a;
    }
    static revolute(t, e, r) {
      let a = new J();
      return a.anchor1 = t, a.anchor2 = e, a.axis = r, a.jointType = H.Revolute, a;
    }
    intoRaw() {
      let t = w.intoRaw(this.anchor1), e = w.intoRaw(this.anchor2), r, a, o = false, _ = 0, d = 0;
      switch (this.jointType) {
        case H.Fixed:
          let h = S.intoRaw(this.frame1), p = S.intoRaw(this.frame2);
          a = L.fixed(t, h, e, p), h.free(), p.free();
          break;
        case H.Spring:
          a = L.spring(this.length, this.stiffness, this.damping, t, e);
          break;
        case H.Rope:
          a = L.rope(this.length, t, e);
          break;
        case H.Prismatic:
          r = w.intoRaw(this.axis), this.limitsEnabled && (o = true, _ = this.limits[0], d = this.limits[1]), a = L.prismatic(t, e, r, o, _, d), r.free();
          break;
        case H.Generic:
          r = w.intoRaw(this.axis);
          let u = this.axesMask;
          a = L.generic(t, e, r, u);
          break;
        case H.Spherical:
          a = L.spherical(t, e);
          break;
        case H.Revolute:
          r = w.intoRaw(this.axis), a = L.revolute(t, e, r), r.free();
          break;
      }
      return t.free(), e.free(), a;
    }
  }
  class Jr {
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
    }
    constructor(t) {
      this.raw = t || new K(), this.map = new Nt(), t && t.forEachJointHandle((e) => {
        this.map.set(e, U.newTyped(t, null, e));
      });
    }
    finalizeDeserialization(t) {
      this.map.forEach((e) => e.finalizeDeserialization(t));
    }
    createJoint(t, e, r, a, o) {
      const _ = e.intoRaw(), d = this.raw.createJoint(_, r, a, o);
      _.free();
      let h = U.newTyped(this.raw, t, d);
      return this.map.set(d, h), h;
    }
    remove(t, e) {
      this.raw.remove(t, e), this.unmap(t);
    }
    forEachJointHandleAttachedToRigidBody(t, e) {
      this.raw.forEachJointAttachedToRigidBody(t, e);
    }
    unmap(t) {
      this.map.delete(t);
    }
    len() {
      return this.map.len();
    }
    contains(t) {
      return this.get(t) != null;
    }
    get(t) {
      return this.map.get(t);
    }
    forEach(t) {
      this.map.forEach(t);
    }
    getAll() {
      return this.map.getAll();
    }
  }
  class tt {
    constructor(t, e) {
      this.rawSet = t, this.handle = e;
    }
    static newTyped(t, e) {
      switch (t.jointType(e)) {
        case q.Revolute:
          return new Zr(t, e);
        case q.Prismatic:
          return new Yr(t, e);
        case q.Fixed:
          return new Kr(t, e);
        case q.Spherical:
          return new $r(t, e);
        default:
          return new tt(t, e);
      }
    }
    isValid() {
      return this.rawSet.contains(this.handle);
    }
    setContactsEnabled(t) {
      this.rawSet.jointSetContactsEnabled(this.handle, t);
    }
    contactsEnabled() {
      return this.rawSet.jointContactsEnabled(this.handle);
    }
  }
  class Fe extends tt {
  }
  class Kr extends tt {
  }
  class Yr extends Fe {
    rawAxis() {
      return zt.LinX;
    }
  }
  class Zr extends Fe {
    rawAxis() {
      return zt.AngX;
    }
  }
  class $r extends tt {
  }
  class Qr {
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
    }
    constructor(t) {
      this.raw = t || new Z(), this.map = new Nt(), t && t.forEachJointHandle((e) => {
        this.map.set(e, tt.newTyped(this.raw, e));
      });
    }
    createJoint(t, e, r, a) {
      const o = t.intoRaw(), _ = this.raw.createJoint(o, e, r, a);
      o.free();
      let d = tt.newTyped(this.raw, _);
      return this.map.set(_, d), d;
    }
    remove(t, e) {
      this.raw.remove(t, e), this.map.delete(t);
    }
    unmap(t) {
      this.map.delete(t);
    }
    len() {
      return this.map.len();
    }
    contains(t) {
      return this.get(t) != null;
    }
    get(t) {
      return this.map.get(t);
    }
    forEach(t) {
      this.map.forEach(t);
    }
    forEachJointHandleAttachedToRigidBody(t, e) {
      this.raw.forEachJointAttachedToRigidBody(t, e);
    }
    getAll() {
      return this.map.getAll();
    }
  }
  var dt;
  (function(n) {
    n[n.Average = 0] = "Average", n[n.Min = 1] = "Min", n[n.Multiply = 2] = "Multiply", n[n.Max = 3] = "Max";
  })(dt || (dt = {}));
  class ti {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new _e();
    }
  }
  class ei {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new Y();
    }
    forEachActiveRigidBodyHandle(t) {
      this.raw.forEachActiveRigidBodyHandle(t);
    }
  }
  class ri {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new rt();
    }
  }
  class ii {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new Q(), this.tempManifold = new ni(null);
    }
    contactPairsWith(t, e) {
      this.raw.contact_pairs_with(t, e);
    }
    intersectionPairsWith(t, e) {
      this.raw.intersection_pairs_with(t, e);
    }
    contactPair(t, e, r) {
      const a = this.raw.contact_pair(t, e);
      if (a) {
        const o = a.collider1() != t;
        let _;
        for (_ = 0; _ < a.numContactManifolds(); ++_) this.tempManifold.raw = a.contactManifold(_), this.tempManifold.raw && r(this.tempManifold, o), this.tempManifold.free();
        a.free();
      }
    }
    intersectionPair(t, e) {
      return this.raw.intersection_pair(t, e);
    }
  }
  class ni {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t;
    }
    normal() {
      return w.fromRaw(this.raw.normal());
    }
    localNormal1() {
      return w.fromRaw(this.raw.local_n1());
    }
    localNormal2() {
      return w.fromRaw(this.raw.local_n2());
    }
    subshape1() {
      return this.raw.subshape1();
    }
    subshape2() {
      return this.raw.subshape2();
    }
    numContacts() {
      return this.raw.num_contacts();
    }
    localContactPoint1(t) {
      return w.fromRaw(this.raw.contact_local_p1(t));
    }
    localContactPoint2(t) {
      return w.fromRaw(this.raw.contact_local_p2(t));
    }
    contactDist(t) {
      return this.raw.contact_dist(t);
    }
    contactFid1(t) {
      return this.raw.contact_fid1(t);
    }
    contactFid2(t) {
      return this.raw.contact_fid2(t);
    }
    contactImpulse(t) {
      return this.raw.contact_impulse(t);
    }
    contactTangentImpulseX(t) {
      return this.raw.contact_tangent_impulse_x(t);
    }
    contactTangentImpulseY(t) {
      return this.raw.contact_tangent_impulse_y(t);
    }
    numSolverContacts() {
      return this.raw.num_solver_contacts();
    }
    solverContactPoint(t) {
      return w.fromRaw(this.raw.solver_contact_point(t));
    }
    solverContactDist(t) {
      return this.raw.solver_contact_dist(t);
    }
    solverContactFriction(t) {
      return this.raw.solver_contact_friction(t);
    }
    solverContactRestitution(t) {
      return this.raw.solver_contact_restitution(t);
    }
    solverContactTangentVelocity(t) {
      return w.fromRaw(this.raw.solver_contact_tangent_velocity(t));
    }
  }
  class at {
    constructor(t, e, r, a, o) {
      this.distance = t, this.point1 = e, this.point2 = r, this.normal1 = a, this.normal2 = o;
    }
    static fromRaw(t) {
      if (!t) return null;
      const e = new at(t.distance(), w.fromRaw(t.point1()), w.fromRaw(t.point2()), w.fromRaw(t.normal1()), w.fromRaw(t.normal2()));
      return t.free(), e;
    }
  }
  var st;
  (function(n) {
    n[n.Vertex = 0] = "Vertex", n[n.Edge = 1] = "Edge", n[n.Face = 2] = "Face", n[n.Unknown = 3] = "Unknown";
  })(st || (st = {}));
  class ut {
    constructor(t, e) {
      this.point = t, this.isInside = e;
    }
    static fromRaw(t) {
      if (!t) return null;
      const e = new ut(w.fromRaw(t.point()), t.isInside());
      return t.free(), e;
    }
  }
  class ht {
    constructor(t, e, r, a, o) {
      this.featureType = st.Unknown, this.featureId = void 0, this.collider = t, this.point = e, this.isInside = r, o !== void 0 && (this.featureId = o), a !== void 0 && (this.featureType = a);
    }
    static fromRaw(t, e) {
      if (!e) return null;
      const r = new ht(t.get(e.colliderHandle()), w.fromRaw(e.point()), e.isInside(), e.featureType(), e.featureId());
      return e.free(), r;
    }
  }
  class pp {
    constructor(t, e) {
      this.origin = t, this.dir = e;
    }
    pointAt(t) {
      return {
        x: this.origin.x + this.dir.x * t,
        y: this.origin.y + this.dir.y * t,
        z: this.origin.z + this.dir.z * t
      };
    }
  }
  class gt {
    constructor(t, e, r, a) {
      this.featureType = st.Unknown, this.featureId = void 0, this.timeOfImpact = t, this.normal = e, a !== void 0 && (this.featureId = a), r !== void 0 && (this.featureType = r);
    }
    static fromRaw(t) {
      if (!t) return null;
      const e = new gt(t.time_of_impact(), w.fromRaw(t.normal()), t.featureType(), t.featureId());
      return t.free(), e;
    }
  }
  class pt {
    constructor(t, e, r, a, o) {
      this.featureType = st.Unknown, this.featureId = void 0, this.collider = t, this.timeOfImpact = e, this.normal = r, o !== void 0 && (this.featureId = o), a !== void 0 && (this.featureType = a);
    }
    static fromRaw(t, e) {
      if (!e) return null;
      const r = new pt(t.get(e.colliderHandle()), e.time_of_impact(), w.fromRaw(e.normal()), e.featureType(), e.featureId());
      return e.free(), r;
    }
  }
  class Gt {
    constructor(t, e) {
      this.collider = t, this.timeOfImpact = e;
    }
    static fromRaw(t, e) {
      if (!e) return null;
      const r = new Gt(t.get(e.colliderHandle()), e.timeOfImpact());
      return e.free(), r;
    }
  }
  class ot {
    constructor(t, e, r, a, o) {
      this.time_of_impact = t, this.witness1 = e, this.witness2 = r, this.normal1 = a, this.normal2 = o;
    }
    static fromRaw(t, e) {
      if (!e) return null;
      const r = new ot(e.time_of_impact(), w.fromRaw(e.witness1()), w.fromRaw(e.witness2()), w.fromRaw(e.normal1()), w.fromRaw(e.normal2()));
      return e.free(), r;
    }
  }
  class bt extends ot {
    constructor(t, e, r, a, o, _) {
      super(e, r, a, o, _), this.collider = t;
    }
    static fromRaw(t, e) {
      if (!e) return null;
      const r = new bt(t.get(e.colliderHandle()), e.time_of_impact(), w.fromRaw(e.witness1()), w.fromRaw(e.witness2()), w.fromRaw(e.normal1()), w.fromRaw(e.normal2()));
      return e.free(), r;
    }
  }
  class M {
    static fromRaw(t, e) {
      const r = t.coShapeType(e);
      let a, o, _, d, h, p, u;
      switch (r) {
        case k.Ball:
          return new Te(t.coRadius(e));
        case k.Cuboid:
          return a = t.coHalfExtents(e), new ze(a.x, a.y, a.z);
        case k.RoundCuboid:
          return a = t.coHalfExtents(e), o = t.coRoundRadius(e), new Me(a.x, a.y, a.z, o);
        case k.Capsule:
          return h = t.coHalfHeight(e), p = t.coRadius(e), new ke(h, p);
        case k.Segment:
          return _ = t.coVertices(e), new Le(w.new(_[0], _[1], _[2]), w.new(_[3], _[4], _[5]));
        case k.Polyline:
          return _ = t.coVertices(e), d = t.coIndices(e), new Ne(_, d);
        case k.Triangle:
          return _ = t.coVertices(e), new He(w.new(_[0], _[1], _[2]), w.new(_[3], _[4], _[5]), w.new(_[6], _[7], _[8]));
        case k.RoundTriangle:
          return _ = t.coVertices(e), o = t.coRoundRadius(e), new De(w.new(_[0], _[1], _[2]), w.new(_[3], _[4], _[5]), w.new(_[6], _[7], _[8]), o);
        case k.HalfSpace:
          return u = w.fromRaw(t.coHalfspaceNormal(e)), new ai(u);
        case k.Voxels:
          const g = t.coVoxelData(e), b = t.coVoxelPrimitiveGeometry(e), y = t.coVoxelSize(e);
          return new Ge(g, y, b);
        case k.TriMesh:
          _ = t.coVertices(e), d = t.coIndices(e);
          const A = t.coTriMeshFlags(e);
          return new We(_, d, A);
        case k.HeightField:
          const D = t.coHeightfieldScale(e), G = t.coHeightfieldHeights(e), W = t.coHeightfieldNRows(e), B = t.coHeightfieldNCols(e), X = t.coHeightFieldFlags(e);
          return new Be(W, B, G, D, X);
        case k.ConvexPolyhedron:
          return _ = t.coVertices(e), d = t.coIndices(e), new It(_, d);
        case k.RoundConvexPolyhedron:
          return _ = t.coVertices(e), d = t.coIndices(e), o = t.coRoundRadius(e), new xt(_, d, o);
        case k.Cylinder:
          return h = t.coHalfHeight(e), p = t.coRadius(e), new Oe(h, p);
        case k.RoundCylinder:
          return h = t.coHalfHeight(e), p = t.coRadius(e), o = t.coRoundRadius(e), new qe(h, p, o);
        case k.Cone:
          return h = t.coHalfHeight(e), p = t.coRadius(e), new Ue(h, p);
        case k.RoundCone:
          return h = t.coHalfHeight(e), p = t.coRadius(e), o = t.coRoundRadius(e), new Ve(h, p, o);
        default:
          throw new Error("unknown shape type: " + r);
      }
    }
    castShape(t, e, r, a, o, _, d, h, p, u) {
      let g = w.intoRaw(t), b = S.intoRaw(e), y = w.intoRaw(r), A = w.intoRaw(o), D = S.intoRaw(_), G = w.intoRaw(d), W = this.intoRaw(), B = a.intoRaw(), X = ot.fromRaw(null, W.castShape(g, b, y, B, A, D, G, h, p, u));
      return g.free(), b.free(), y.free(), A.free(), D.free(), G.free(), W.free(), B.free(), X;
    }
    intersectsShape(t, e, r, a, o) {
      let _ = w.intoRaw(t), d = S.intoRaw(e), h = w.intoRaw(a), p = S.intoRaw(o), u = this.intoRaw(), g = r.intoRaw(), b = u.intersectsShape(_, d, g, h, p);
      return _.free(), d.free(), h.free(), p.free(), u.free(), g.free(), b;
    }
    contactShape(t, e, r, a, o, _) {
      let d = w.intoRaw(t), h = S.intoRaw(e), p = w.intoRaw(a), u = S.intoRaw(o), g = this.intoRaw(), b = r.intoRaw(), y = at.fromRaw(g.contactShape(d, h, b, p, u, _));
      return d.free(), h.free(), p.free(), u.free(), g.free(), b.free(), y;
    }
    containsPoint(t, e, r) {
      let a = w.intoRaw(t), o = S.intoRaw(e), _ = w.intoRaw(r), d = this.intoRaw(), h = d.containsPoint(a, o, _);
      return a.free(), o.free(), _.free(), d.free(), h;
    }
    projectPoint(t, e, r, a) {
      let o = w.intoRaw(t), _ = S.intoRaw(e), d = w.intoRaw(r), h = this.intoRaw(), p = ut.fromRaw(h.projectPoint(o, _, d, a));
      return o.free(), _.free(), d.free(), h.free(), p;
    }
    intersectsRay(t, e, r, a) {
      let o = w.intoRaw(e), _ = S.intoRaw(r), d = w.intoRaw(t.origin), h = w.intoRaw(t.dir), p = this.intoRaw(), u = p.intersectsRay(o, _, d, h, a);
      return o.free(), _.free(), d.free(), h.free(), p.free(), u;
    }
    castRay(t, e, r, a, o) {
      let _ = w.intoRaw(e), d = S.intoRaw(r), h = w.intoRaw(t.origin), p = w.intoRaw(t.dir), u = this.intoRaw(), g = u.castRay(_, d, h, p, a, o);
      return _.free(), d.free(), h.free(), p.free(), u.free(), g;
    }
    castRayAndGetNormal(t, e, r, a, o) {
      let _ = w.intoRaw(e), d = S.intoRaw(r), h = w.intoRaw(t.origin), p = w.intoRaw(t.dir), u = this.intoRaw(), g = gt.fromRaw(u.castRayAndGetNormal(_, d, h, p, a, o));
      return _.free(), d.free(), h.free(), p.free(), u.free(), g;
    }
  }
  var F;
  (function(n) {
    n[n.Ball = 0] = "Ball", n[n.Cuboid = 1] = "Cuboid", n[n.Capsule = 2] = "Capsule", n[n.Segment = 3] = "Segment", n[n.Polyline = 4] = "Polyline", n[n.Triangle = 5] = "Triangle", n[n.TriMesh = 6] = "TriMesh", n[n.HeightField = 7] = "HeightField", n[n.ConvexPolyhedron = 9] = "ConvexPolyhedron", n[n.Cylinder = 10] = "Cylinder", n[n.Cone = 11] = "Cone", n[n.RoundCuboid = 12] = "RoundCuboid", n[n.RoundTriangle = 13] = "RoundTriangle", n[n.RoundCylinder = 14] = "RoundCylinder", n[n.RoundCone = 15] = "RoundCone", n[n.RoundConvexPolyhedron = 16] = "RoundConvexPolyhedron", n[n.HalfSpace = 17] = "HalfSpace", n[n.Voxels = 18] = "Voxels";
  })(F || (F = {}));
  var pe;
  (function(n) {
    n[n.FIX_INTERNAL_EDGES = 1] = "FIX_INTERNAL_EDGES";
  })(pe || (pe = {}));
  var ue;
  (function(n) {
    n[n.DELETE_BAD_TOPOLOGY_TRIANGLES = 4] = "DELETE_BAD_TOPOLOGY_TRIANGLES", n[n.ORIENTED = 8] = "ORIENTED", n[n.MERGE_DUPLICATE_VERTICES = 16] = "MERGE_DUPLICATE_VERTICES", n[n.DELETE_DEGENERATE_TRIANGLES = 32] = "DELETE_DEGENERATE_TRIANGLES", n[n.DELETE_DUPLICATE_TRIANGLES = 64] = "DELETE_DUPLICATE_TRIANGLES", n[n.FIX_INTERNAL_EDGES = 144] = "FIX_INTERNAL_EDGES";
  })(ue || (ue = {}));
  class Te extends M {
    constructor(t) {
      super(), this.type = F.Ball, this.radius = t;
    }
    intoRaw() {
      return m.ball(this.radius);
    }
  }
  class ai extends M {
    constructor(t) {
      super(), this.type = F.HalfSpace, this.normal = t;
    }
    intoRaw() {
      let t = w.intoRaw(this.normal), e = m.halfspace(t);
      return t.free(), e;
    }
  }
  class ze extends M {
    constructor(t, e, r) {
      super(), this.type = F.Cuboid, this.halfExtents = w.new(t, e, r);
    }
    intoRaw() {
      return m.cuboid(this.halfExtents.x, this.halfExtents.y, this.halfExtents.z);
    }
  }
  class Me extends M {
    constructor(t, e, r, a) {
      super(), this.type = F.RoundCuboid, this.halfExtents = w.new(t, e, r), this.borderRadius = a;
    }
    intoRaw() {
      return m.roundCuboid(this.halfExtents.x, this.halfExtents.y, this.halfExtents.z, this.borderRadius);
    }
  }
  class ke extends M {
    constructor(t, e) {
      super(), this.type = F.Capsule, this.halfHeight = t, this.radius = e;
    }
    intoRaw() {
      return m.capsule(this.halfHeight, this.radius);
    }
  }
  class Le extends M {
    constructor(t, e) {
      super(), this.type = F.Segment, this.a = t, this.b = e;
    }
    intoRaw() {
      let t = w.intoRaw(this.a), e = w.intoRaw(this.b), r = m.segment(t, e);
      return t.free(), e.free(), r;
    }
  }
  class He extends M {
    constructor(t, e, r) {
      super(), this.type = F.Triangle, this.a = t, this.b = e, this.c = r;
    }
    intoRaw() {
      let t = w.intoRaw(this.a), e = w.intoRaw(this.b), r = w.intoRaw(this.c), a = m.triangle(t, e, r);
      return t.free(), e.free(), r.free(), a;
    }
  }
  class De extends M {
    constructor(t, e, r, a) {
      super(), this.type = F.RoundTriangle, this.a = t, this.b = e, this.c = r, this.borderRadius = a;
    }
    intoRaw() {
      let t = w.intoRaw(this.a), e = w.intoRaw(this.b), r = w.intoRaw(this.c), a = m.roundTriangle(t, e, r, this.borderRadius);
      return t.free(), e.free(), r.free(), a;
    }
  }
  class Ne extends M {
    constructor(t, e) {
      super(), this.type = F.Polyline, this.vertices = t, this.indices = e ?? new Uint32Array(0);
    }
    intoRaw() {
      return m.polyline(this.vertices, this.indices);
    }
  }
  class Ge extends M {
    constructor(t, e, r) {
      super(), this.type = F.Voxels, this.data = t, this.voxelSize = e, r !== void 0 ? this.primitiveGeometry = r : this.primitiveGeometry = $i.PseudoCube;
    }
    intoRaw() {
      let t = w.intoRaw(this.voxelSize), e;
      return this.data instanceof Int32Array ? e = m.voxels(this.primitiveGeometry, t, this.data) : e = m.voxelsFromPoints(this.primitiveGeometry, t, this.data), t.free(), e;
    }
  }
  class We extends M {
    constructor(t, e, r) {
      super(), this.type = F.TriMesh, this.vertices = t, this.indices = e, this.flags = r;
    }
    intoRaw() {
      return m.trimesh(this.vertices, this.indices, this.flags);
    }
  }
  class It extends M {
    constructor(t, e) {
      super(), this.type = F.ConvexPolyhedron, this.vertices = t, this.indices = e;
    }
    intoRaw() {
      return this.indices ? m.convexMesh(this.vertices, this.indices) : m.convexHull(this.vertices);
    }
  }
  class xt extends M {
    constructor(t, e, r) {
      super(), this.type = F.RoundConvexPolyhedron, this.vertices = t, this.indices = e, this.borderRadius = r;
    }
    intoRaw() {
      return this.indices ? m.roundConvexMesh(this.vertices, this.indices, this.borderRadius) : m.roundConvexHull(this.vertices, this.borderRadius);
    }
  }
  class Be extends M {
    constructor(t, e, r, a, o) {
      super(), this.type = F.HeightField, this.nrows = t, this.ncols = e, this.heights = r, this.scale = a, this.flags = o;
    }
    intoRaw() {
      let t = w.intoRaw(this.scale), e = m.heightfield(this.nrows, this.ncols, this.heights, t, this.flags);
      return t.free(), e;
    }
  }
  class Oe extends M {
    constructor(t, e) {
      super(), this.type = F.Cylinder, this.halfHeight = t, this.radius = e;
    }
    intoRaw() {
      return m.cylinder(this.halfHeight, this.radius);
    }
  }
  class qe extends M {
    constructor(t, e, r) {
      super(), this.type = F.RoundCylinder, this.borderRadius = r, this.halfHeight = t, this.radius = e;
    }
    intoRaw() {
      return m.roundCylinder(this.halfHeight, this.radius, this.borderRadius);
    }
  }
  class Ue extends M {
    constructor(t, e) {
      super(), this.type = F.Cone, this.halfHeight = t, this.radius = e;
    }
    intoRaw() {
      return m.cone(this.halfHeight, this.radius);
    }
  }
  class Ve extends M {
    constructor(t, e, r) {
      super(), this.type = F.RoundCone, this.halfHeight = t, this.radius = e, this.borderRadius = r;
    }
    intoRaw() {
      return m.roundCone(this.halfHeight, this.radius, this.borderRadius);
    }
  }
  class si {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new rn();
    }
    step(t, e, r, a, o, _, d, h, p, u, g, b) {
      let y = w.intoRaw(t);
      g ? this.raw.stepWithEvents(y, e.raw, r.raw, a.raw, o.raw, _.raw, d.raw, h.raw, p.raw, u.raw, g.raw, b, b ? b.filterContactPair : null, b ? b.filterIntersectionPair : null) : this.raw.step(y, e.raw, r.raw, a.raw, o.raw, _.raw, d.raw, h.raw, p.raw, u.raw), y.free();
    }
  }
  var ge;
  (function(n) {
    n[n.EXCLUDE_FIXED = 1] = "EXCLUDE_FIXED", n[n.EXCLUDE_KINEMATIC = 2] = "EXCLUDE_KINEMATIC", n[n.EXCLUDE_DYNAMIC = 4] = "EXCLUDE_DYNAMIC", n[n.EXCLUDE_SENSORS = 8] = "EXCLUDE_SENSORS", n[n.EXCLUDE_SOLIDS = 16] = "EXCLUDE_SOLIDS", n[n.ONLY_DYNAMIC = 3] = "ONLY_DYNAMIC", n[n.ONLY_KINEMATIC = 5] = "ONLY_KINEMATIC", n[n.ONLY_FIXED = 6] = "ONLY_FIXED";
  })(ge || (ge = {}));
  class oi {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new xe();
    }
    update(t) {
      this.raw.update(t.raw);
    }
    castRay(t, e, r, a, o, _, d, h, p, u) {
      let g = w.intoRaw(r.origin), b = w.intoRaw(r.dir), y = Gt.fromRaw(e, this.raw.castRay(t.raw, e.raw, g, b, a, o, _, d, h, p, u));
      return g.free(), b.free(), y;
    }
    castRayAndGetNormal(t, e, r, a, o, _, d, h, p, u) {
      let g = w.intoRaw(r.origin), b = w.intoRaw(r.dir), y = pt.fromRaw(e, this.raw.castRayAndGetNormal(t.raw, e.raw, g, b, a, o, _, d, h, p, u));
      return g.free(), b.free(), y;
    }
    intersectionsWithRay(t, e, r, a, o, _, d, h, p, u, g) {
      let b = w.intoRaw(r.origin), y = w.intoRaw(r.dir), A = (D) => _(pt.fromRaw(e, D));
      this.raw.intersectionsWithRay(t.raw, e.raw, b, y, a, o, A, d, h, p, u, g), b.free(), y.free();
    }
    intersectionWithShape(t, e, r, a, o, _, d, h, p, u) {
      let g = w.intoRaw(r), b = S.intoRaw(a), y = o.intoRaw(), A = this.raw.intersectionWithShape(t.raw, e.raw, g, b, y, _, d, h, p, u);
      return g.free(), b.free(), y.free(), A;
    }
    projectPoint(t, e, r, a, o, _, d, h, p) {
      let u = w.intoRaw(r), g = ht.fromRaw(e, this.raw.projectPoint(t.raw, e.raw, u, a, o, _, d, h, p));
      return u.free(), g;
    }
    projectPointAndGetFeature(t, e, r, a, o, _, d, h) {
      let p = w.intoRaw(r), u = ht.fromRaw(e, this.raw.projectPointAndGetFeature(t.raw, e.raw, p, a, o, _, d, h));
      return p.free(), u;
    }
    intersectionsWithPoint(t, e, r, a, o, _, d, h, p) {
      let u = w.intoRaw(r);
      this.raw.intersectionsWithPoint(t.raw, e.raw, u, a, o, _, d, h, p), u.free();
    }
    castShape(t, e, r, a, o, _, d, h, p, u, g, b, y, A) {
      let D = w.intoRaw(r), G = S.intoRaw(a), W = w.intoRaw(o), B = _.intoRaw(), X = bt.fromRaw(e, this.raw.castShape(t.raw, e.raw, D, G, W, B, d, h, p, u, g, b, y, A));
      return D.free(), G.free(), W.free(), B.free(), X;
    }
    intersectionsWithShape(t, e, r, a, o, _, d, h, p, u, g) {
      let b = w.intoRaw(r), y = S.intoRaw(a), A = o.intoRaw();
      this.raw.intersectionsWithShape(t.raw, e.raw, b, y, A, _, d, h, p, u, g), b.free(), y.free(), A.free();
    }
    collidersWithAabbIntersectingAabb(t, e, r) {
      let a = w.intoRaw(t), o = w.intoRaw(e);
      this.raw.collidersWithAabbIntersectingAabb(a, o, r), a.free(), o.free();
    }
  }
  class be {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    constructor(t) {
      this.raw = t || new an();
    }
    serializeAll(t, e, r, a, o, _, d, h, p) {
      let u = w.intoRaw(t);
      const g = this.raw.serializeAll(u, e.raw, r.raw, a.raw, o.raw, _.raw, d.raw, h.raw, p.raw);
      return u.free(), g;
    }
    deserializeAll(t) {
      return Wt.fromRaw(this.raw.deserializeAll(t));
    }
  }
  class _i {
    constructor(t, e) {
      this.vertices = t, this.colors = e;
    }
  }
  class ci {
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.vertices = void 0, this.colors = void 0;
    }
    constructor(t) {
      this.raw = t || new Qi();
    }
    render(t, e, r, a, o) {
      this.raw.render(t.raw, e.raw, r.raw, a.raw, o.raw), this.vertices = this.raw.vertices(), this.colors = this.raw.colors();
    }
  }
  class li {
  }
  class wi {
    constructor(t, e, r, a, o) {
      this.params = e, this.bodies = r, this.colliders = a, this.queries = o, this.raw = new en(t), this.rawCharacterCollision = new kr(), this._applyImpulsesToDynamicBodies = false, this._characterMass = null;
    }
    free() {
      this.raw && (this.raw.free(), this.rawCharacterCollision.free()), this.raw = void 0, this.rawCharacterCollision = void 0;
    }
    up() {
      return this.raw.up();
    }
    setUp(t) {
      let e = w.intoRaw(t);
      return this.raw.setUp(e);
    }
    applyImpulsesToDynamicBodies() {
      return this._applyImpulsesToDynamicBodies;
    }
    setApplyImpulsesToDynamicBodies(t) {
      this._applyImpulsesToDynamicBodies = t;
    }
    characterMass() {
      return this._characterMass;
    }
    setCharacterMass(t) {
      this._characterMass = t;
    }
    offset() {
      return this.raw.offset();
    }
    setOffset(t) {
      this.raw.setOffset(t);
    }
    normalNudgeFactor() {
      return this.raw.normalNudgeFactor();
    }
    setNormalNudgeFactor(t) {
      this.raw.setNormalNudgeFactor(t);
    }
    slideEnabled() {
      return this.raw.slideEnabled();
    }
    setSlideEnabled(t) {
      this.raw.setSlideEnabled(t);
    }
    autostepMaxHeight() {
      return this.raw.autostepMaxHeight();
    }
    autostepMinWidth() {
      return this.raw.autostepMinWidth();
    }
    autostepIncludesDynamicBodies() {
      return this.raw.autostepIncludesDynamicBodies();
    }
    autostepEnabled() {
      return this.raw.autostepEnabled();
    }
    enableAutostep(t, e, r) {
      this.raw.enableAutostep(t, e, r);
    }
    disableAutostep() {
      return this.raw.disableAutostep();
    }
    maxSlopeClimbAngle() {
      return this.raw.maxSlopeClimbAngle();
    }
    setMaxSlopeClimbAngle(t) {
      this.raw.setMaxSlopeClimbAngle(t);
    }
    minSlopeSlideAngle() {
      return this.raw.minSlopeSlideAngle();
    }
    setMinSlopeSlideAngle(t) {
      this.raw.setMinSlopeSlideAngle(t);
    }
    snapToGroundDistance() {
      return this.raw.snapToGroundDistance();
    }
    enableSnapToGround(t) {
      this.raw.enableSnapToGround(t);
    }
    disableSnapToGround() {
      this.raw.disableSnapToGround();
    }
    snapToGroundEnabled() {
      return this.raw.snapToGroundEnabled();
    }
    computeColliderMovement(t, e, r, a, o) {
      let _ = w.intoRaw(e);
      this.raw.computeColliderMovement(this.params.dt, this.bodies.raw, this.colliders.raw, this.queries.raw, t.handle, _, this._applyImpulsesToDynamicBodies, this._characterMass, r, a, this.colliders.castClosure(o)), _.free();
    }
    computedMovement() {
      return w.fromRaw(this.raw.computedMovement());
    }
    computedGrounded() {
      return this.raw.computedGrounded();
    }
    numComputedCollisions() {
      return this.raw.numComputedCollisions();
    }
    computedCollision(t, e) {
      if (this.raw.computedCollision(t, this.rawCharacterCollision)) {
        let r = this.rawCharacterCollision;
        return e = e ?? new li(), e.translationDeltaApplied = w.fromRaw(r.translationDeltaApplied()), e.translationDeltaRemaining = w.fromRaw(r.translationDeltaRemaining()), e.toi = r.toi(), e.witness1 = w.fromRaw(r.worldWitness1()), e.witness2 = w.fromRaw(r.worldWitness2()), e.normal1 = w.fromRaw(r.worldNormal1()), e.normal2 = w.fromRaw(r.worldNormal2()), e.collider = this.colliders.get(r.handle()), e;
      } else return null;
    }
  }
  var me;
  (function(n) {
    n[n.None = 0] = "None", n[n.LinX = 1] = "LinX", n[n.LinY = 2] = "LinY", n[n.LinZ = 4] = "LinZ", n[n.AngX = 8] = "AngX", n[n.AngY = 16] = "AngY", n[n.AngZ = 32] = "AngZ", n[n.AllLin = 7] = "AllLin", n[n.AllAng = 56] = "AllAng", n[n.All = 63] = "All";
  })(me || (me = {}));
  class di {
    constructor(t, e, r, a, o, _) {
      this.params = t, this.bodies = e, this.raw = new nn(r, a, o, _);
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    setKp(t, e) {
      this.raw.set_kp(t, e);
    }
    setKi(t, e) {
      this.raw.set_kp(t, e);
    }
    setKd(t, e) {
      this.raw.set_kp(t, e);
    }
    setAxes(t) {
      this.raw.set_axes_mask(t);
    }
    resetIntegrals() {
      this.raw.reset_integrals();
    }
    applyLinearCorrection(t, e, r) {
      let a = w.intoRaw(e), o = w.intoRaw(r);
      this.raw.apply_linear_correction(this.params.dt, this.bodies.raw, t.handle, a, o), a.free(), o.free();
    }
    applyAngularCorrection(t, e, r) {
      let a = S.intoRaw(e), o = w.intoRaw(r);
      this.raw.apply_angular_correction(this.params.dt, this.bodies.raw, t.handle, a, o), a.free(), o.free();
    }
    linearCorrection(t, e, r) {
      let a = w.intoRaw(e), o = w.intoRaw(r), _ = this.raw.linear_correction(this.params.dt, this.bodies.raw, t.handle, a, o);
      return a.free(), o.free(), w.fromRaw(_);
    }
    angularCorrection(t, e, r) {
      let a = S.intoRaw(e), o = w.intoRaw(r), _ = this.raw.angular_correction(this.params.dt, this.bodies.raw, t.handle, a, o);
      return a.free(), o.free(), w.fromRaw(_);
    }
  }
  class hi {
    constructor(t, e, r, a) {
      this.raw = new tn(t.handle), this.bodies = e, this.colliders = r, this.queries = a, this._chassis = t;
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    updateVehicle(t, e, r, a) {
      this.raw.update_vehicle(t, this.bodies.raw, this.colliders.raw, this.queries.raw, e, r, this.colliders.castClosure(a));
    }
    currentVehicleSpeed() {
      return this.raw.current_vehicle_speed();
    }
    chassis() {
      return this._chassis;
    }
    get indexUpAxis() {
      return this.raw.index_up_axis();
    }
    set indexUpAxis(t) {
      this.raw.set_index_up_axis(t);
    }
    get indexForwardAxis() {
      return this.raw.index_forward_axis();
    }
    set setIndexForwardAxis(t) {
      this.raw.set_index_forward_axis(t);
    }
    addWheel(t, e, r, a, o) {
      let _ = w.intoRaw(t), d = w.intoRaw(e), h = w.intoRaw(r);
      this.raw.add_wheel(_, d, h, a, o), _.free(), d.free(), h.free();
    }
    numWheels() {
      return this.raw.num_wheels();
    }
    wheelChassisConnectionPointCs(t) {
      return w.fromRaw(this.raw.wheel_chassis_connection_point_cs(t));
    }
    setWheelChassisConnectionPointCs(t, e) {
      let r = w.intoRaw(e);
      this.raw.set_wheel_chassis_connection_point_cs(t, r), r.free();
    }
    wheelSuspensionRestLength(t) {
      return this.raw.wheel_suspension_rest_length(t);
    }
    setWheelSuspensionRestLength(t, e) {
      this.raw.set_wheel_suspension_rest_length(t, e);
    }
    wheelMaxSuspensionTravel(t) {
      return this.raw.wheel_max_suspension_travel(t);
    }
    setWheelMaxSuspensionTravel(t, e) {
      this.raw.set_wheel_max_suspension_travel(t, e);
    }
    wheelRadius(t) {
      return this.raw.wheel_radius(t);
    }
    setWheelRadius(t, e) {
      this.raw.set_wheel_radius(t, e);
    }
    wheelSuspensionStiffness(t) {
      return this.raw.wheel_suspension_stiffness(t);
    }
    setWheelSuspensionStiffness(t, e) {
      this.raw.set_wheel_suspension_stiffness(t, e);
    }
    wheelSuspensionCompression(t) {
      return this.raw.wheel_suspension_compression(t);
    }
    setWheelSuspensionCompression(t, e) {
      this.raw.set_wheel_suspension_compression(t, e);
    }
    wheelSuspensionRelaxation(t) {
      return this.raw.wheel_suspension_relaxation(t);
    }
    setWheelSuspensionRelaxation(t, e) {
      this.raw.set_wheel_suspension_relaxation(t, e);
    }
    wheelMaxSuspensionForce(t) {
      return this.raw.wheel_max_suspension_force(t);
    }
    setWheelMaxSuspensionForce(t, e) {
      this.raw.set_wheel_max_suspension_force(t, e);
    }
    wheelBrake(t) {
      return this.raw.wheel_brake(t);
    }
    setWheelBrake(t, e) {
      this.raw.set_wheel_brake(t, e);
    }
    wheelSteering(t) {
      return this.raw.wheel_steering(t);
    }
    setWheelSteering(t, e) {
      this.raw.set_wheel_steering(t, e);
    }
    wheelEngineForce(t) {
      return this.raw.wheel_engine_force(t);
    }
    setWheelEngineForce(t, e) {
      this.raw.set_wheel_engine_force(t, e);
    }
    wheelDirectionCs(t) {
      return w.fromRaw(this.raw.wheel_direction_cs(t));
    }
    setWheelDirectionCs(t, e) {
      let r = w.intoRaw(e);
      this.raw.set_wheel_direction_cs(t, r), r.free();
    }
    wheelAxleCs(t) {
      return w.fromRaw(this.raw.wheel_axle_cs(t));
    }
    setWheelAxleCs(t, e) {
      let r = w.intoRaw(e);
      this.raw.set_wheel_axle_cs(t, r), r.free();
    }
    wheelFrictionSlip(t) {
      return this.raw.wheel_friction_slip(t);
    }
    setWheelFrictionSlip(t, e) {
      this.raw.set_wheel_friction_slip(t, e);
    }
    wheelSideFrictionStiffness(t) {
      return this.raw.wheel_side_friction_stiffness(t);
    }
    setWheelSideFrictionStiffness(t, e) {
      this.raw.set_wheel_side_friction_stiffness(t, e);
    }
    wheelRotation(t) {
      return this.raw.wheel_rotation(t);
    }
    wheelForwardImpulse(t) {
      return this.raw.wheel_forward_impulse(t);
    }
    wheelSideImpulse(t) {
      return this.raw.wheel_side_impulse(t);
    }
    wheelSuspensionForce(t) {
      return this.raw.wheel_suspension_force(t);
    }
    wheelContactNormal(t) {
      return w.fromRaw(this.raw.wheel_contact_normal_ws(t));
    }
    wheelContactPoint(t) {
      return w.fromRaw(this.raw.wheel_contact_point_ws(t));
    }
    wheelSuspensionLength(t) {
      return this.raw.wheel_suspension_length(t);
    }
    wheelHardPoint(t) {
      return w.fromRaw(this.raw.wheel_hard_point_ws(t));
    }
    wheelIsInContact(t) {
      return this.raw.wheel_is_in_contact(t);
    }
    wheelGroundObject(t) {
      return this.colliders.get(this.raw.wheel_ground_object(t));
    }
  }
  Wt = class {
    free() {
      this.integrationParameters.free(), this.islands.free(), this.broadPhase.free(), this.narrowPhase.free(), this.bodies.free(), this.colliders.free(), this.impulseJoints.free(), this.multibodyJoints.free(), this.ccdSolver.free(), this.queryPipeline.free(), this.physicsPipeline.free(), this.serializationPipeline.free(), this.debugRenderPipeline.free(), this.characterControllers.forEach((t) => t.free()), this.pidControllers.forEach((t) => t.free()), this.vehicleControllers.forEach((t) => t.free()), this.integrationParameters = void 0, this.islands = void 0, this.broadPhase = void 0, this.narrowPhase = void 0, this.bodies = void 0, this.colliders = void 0, this.ccdSolver = void 0, this.impulseJoints = void 0, this.multibodyJoints = void 0, this.queryPipeline = void 0, this.physicsPipeline = void 0, this.serializationPipeline = void 0, this.debugRenderPipeline = void 0, this.characterControllers = void 0, this.pidControllers = void 0, this.vehicleControllers = void 0;
    }
    constructor(t, e, r, a, o, _, d, h, p, u, g, b, y, A) {
      this.gravity = t, this.integrationParameters = new Gr(e), this.islands = new ei(r), this.broadPhase = new ri(a), this.narrowPhase = new ii(o), this.bodies = new Nr(_), this.colliders = new ui(d), this.impulseJoints = new Jr(h), this.multibodyJoints = new Qr(p), this.ccdSolver = new ti(u), this.queryPipeline = new oi(g), this.physicsPipeline = new si(b), this.serializationPipeline = new be(y), this.debugRenderPipeline = new ci(A), this.characterControllers = /* @__PURE__ */ new Set(), this.pidControllers = /* @__PURE__ */ new Set(), this.vehicleControllers = /* @__PURE__ */ new Set(), this.impulseJoints.finalizeDeserialization(this.bodies), this.bodies.finalizeDeserialization(this.colliders), this.colliders.finalizeDeserialization(this.bodies);
    }
    static fromRaw(t) {
      return t ? new Wt(w.fromRaw(t.takeGravity()), t.takeIntegrationParameters(), t.takeIslandManager(), t.takeBroadPhase(), t.takeNarrowPhase(), t.takeBodies(), t.takeColliders(), t.takeImpulseJoints(), t.takeMultibodyJoints()) : null;
    }
    takeSnapshot() {
      return this.serializationPipeline.serializeAll(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints);
    }
    static restoreSnapshot(t) {
      return new be().deserializeAll(t);
    }
    debugRender() {
      return this.debugRenderPipeline.render(this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints, this.narrowPhase), new _i(this.debugRenderPipeline.vertices, this.debugRenderPipeline.colors);
    }
    step(t, e) {
      this.physicsPipeline.step(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints, this.ccdSolver, t, e), this.queryPipeline.update(this.colliders);
    }
    propagateModifiedBodyPositionsToColliders() {
      this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw);
    }
    updateSceneQueries() {
      this.propagateModifiedBodyPositionsToColliders(), this.queryPipeline.update(this.colliders);
    }
    get timestep() {
      return this.integrationParameters.dt;
    }
    set timestep(t) {
      this.integrationParameters.dt = t;
    }
    get lengthUnit() {
      return this.integrationParameters.lengthUnit;
    }
    set lengthUnit(t) {
      this.integrationParameters.lengthUnit = t;
    }
    get numSolverIterations() {
      return this.integrationParameters.numSolverIterations;
    }
    set numSolverIterations(t) {
      this.integrationParameters.numSolverIterations = t;
    }
    get numAdditionalFrictionIterations() {
      return this.integrationParameters.numAdditionalFrictionIterations;
    }
    set numAdditionalFrictionIterations(t) {
      this.integrationParameters.numAdditionalFrictionIterations = t;
    }
    get numInternalPgsIterations() {
      return this.integrationParameters.numInternalPgsIterations;
    }
    set numInternalPgsIterations(t) {
      this.integrationParameters.numInternalPgsIterations = t;
    }
    switchToStandardPgsSolver() {
      this.integrationParameters.switchToStandardPgsSolver();
    }
    switchToSmallStepsPgsSolver() {
      this.integrationParameters.switchToSmallStepsPgsSolver();
    }
    switchToSmallStepsPgsSolverWithoutWarmstart() {
      this.integrationParameters.switchToSmallStepsPgsSolverWithoutWarmstart();
    }
    createRigidBody(t) {
      return this.bodies.createRigidBody(this.colliders, t);
    }
    createCharacterController(t) {
      let e = new wi(t, this.integrationParameters, this.bodies, this.colliders, this.queryPipeline);
      return this.characterControllers.add(e), e;
    }
    removeCharacterController(t) {
      this.characterControllers.delete(t), t.free();
    }
    createPidController(t, e, r, a) {
      let o = new di(this.integrationParameters, this.bodies, t, e, r, a);
      return this.pidControllers.add(o), o;
    }
    removePidController(t) {
      this.pidControllers.delete(t), t.free();
    }
    createVehicleController(t) {
      let e = new hi(t, this.bodies, this.colliders, this.queryPipeline);
      return this.vehicleControllers.add(e), e;
    }
    removeVehicleController(t) {
      this.vehicleControllers.delete(t), t.free();
    }
    createCollider(t, e) {
      let r = e ? e.handle : void 0;
      return this.colliders.createCollider(this.bodies, t, r);
    }
    createImpulseJoint(t, e, r, a) {
      return this.impulseJoints.createJoint(this.bodies, t, e.handle, r.handle, a);
    }
    createMultibodyJoint(t, e, r, a) {
      return this.multibodyJoints.createJoint(t, e.handle, r.handle, a);
    }
    getRigidBody(t) {
      return this.bodies.get(t);
    }
    getCollider(t) {
      return this.colliders.get(t);
    }
    getImpulseJoint(t) {
      return this.impulseJoints.get(t);
    }
    getMultibodyJoint(t) {
      return this.multibodyJoints.get(t);
    }
    removeRigidBody(t) {
      this.bodies && this.bodies.remove(t.handle, this.islands, this.colliders, this.impulseJoints, this.multibodyJoints);
    }
    removeCollider(t, e) {
      this.colliders && this.colliders.remove(t.handle, this.islands, this.bodies, e);
    }
    removeImpulseJoint(t, e) {
      this.impulseJoints && this.impulseJoints.remove(t.handle, e);
    }
    removeMultibodyJoint(t, e) {
      this.impulseJoints && this.multibodyJoints.remove(t.handle, e);
    }
    forEachCollider(t) {
      this.colliders.forEach(t);
    }
    forEachRigidBody(t) {
      this.bodies.forEach(t);
    }
    forEachActiveRigidBody(t) {
      this.bodies.forEachActiveRigidBody(this.islands, t);
    }
    castRay(t, e, r, a, o, _, d, h) {
      return this.queryPipeline.castRay(this.bodies, this.colliders, t, e, r, a, o, _ ? _.handle : null, d ? d.handle : null, this.colliders.castClosure(h));
    }
    castRayAndGetNormal(t, e, r, a, o, _, d, h) {
      return this.queryPipeline.castRayAndGetNormal(this.bodies, this.colliders, t, e, r, a, o, _ ? _.handle : null, d ? d.handle : null, this.colliders.castClosure(h));
    }
    intersectionsWithRay(t, e, r, a, o, _, d, h, p) {
      this.queryPipeline.intersectionsWithRay(this.bodies, this.colliders, t, e, r, a, o, _, d ? d.handle : null, h ? h.handle : null, this.colliders.castClosure(p));
    }
    intersectionWithShape(t, e, r, a, o, _, d, h) {
      let p = this.queryPipeline.intersectionWithShape(this.bodies, this.colliders, t, e, r, a, o, _ ? _.handle : null, d ? d.handle : null, this.colliders.castClosure(h));
      return p != null ? this.colliders.get(p) : null;
    }
    projectPoint(t, e, r, a, o, _, d) {
      return this.queryPipeline.projectPoint(this.bodies, this.colliders, t, e, r, a, o ? o.handle : null, _ ? _.handle : null, this.colliders.castClosure(d));
    }
    projectPointAndGetFeature(t, e, r, a, o, _) {
      return this.queryPipeline.projectPointAndGetFeature(this.bodies, this.colliders, t, e, r, a ? a.handle : null, o ? o.handle : null, this.colliders.castClosure(_));
    }
    intersectionsWithPoint(t, e, r, a, o, _, d) {
      this.queryPipeline.intersectionsWithPoint(this.bodies, this.colliders, t, this.colliders.castClosure(e), r, a, o ? o.handle : null, _ ? _.handle : null, this.colliders.castClosure(d));
    }
    castShape(t, e, r, a, o, _, d, h, p, u, g, b) {
      return this.queryPipeline.castShape(this.bodies, this.colliders, t, e, r, a, o, _, d, h, p, u ? u.handle : null, g ? g.handle : null, this.colliders.castClosure(b));
    }
    intersectionsWithShape(t, e, r, a, o, _, d, h, p) {
      this.queryPipeline.intersectionsWithShape(this.bodies, this.colliders, t, e, r, this.colliders.castClosure(a), o, _, d ? d.handle : null, h ? h.handle : null, this.colliders.castClosure(p));
    }
    collidersWithAabbIntersectingAabb(t, e, r) {
      this.queryPipeline.collidersWithAabbIntersectingAabb(t, e, this.colliders.castClosure(r));
    }
    contactPairsWith(t, e) {
      this.narrowPhase.contactPairsWith(t.handle, this.colliders.castClosure(e));
    }
    intersectionPairsWith(t, e) {
      this.narrowPhase.intersectionPairsWith(t.handle, this.colliders.castClosure(e));
    }
    contactPair(t, e, r) {
      this.narrowPhase.contactPair(t.handle, e.handle, r);
    }
    intersectionPair(t, e) {
      return this.narrowPhase.intersectionPair(t.handle, e.handle);
    }
  };
  var jt;
  (function(n) {
    n[n.NONE = 0] = "NONE", n[n.COLLISION_EVENTS = 1] = "COLLISION_EVENTS", n[n.CONTACT_FORCE_EVENTS = 2] = "CONTACT_FORCE_EVENTS";
  })(jt || (jt = {}));
  class pi {
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    collider1() {
      return this.raw.collider1();
    }
    collider2() {
      return this.raw.collider2();
    }
    totalForce() {
      return w.fromRaw(this.raw.total_force());
    }
    totalForceMagnitude() {
      return this.raw.total_force_magnitude();
    }
    maxForceDirection() {
      return w.fromRaw(this.raw.max_force_direction());
    }
    maxForceMagnitude() {
      return this.raw.max_force_magnitude();
    }
  }
  class up {
    constructor(t, e) {
      this.raw = e || new Lr(t);
    }
    free() {
      this.raw && this.raw.free(), this.raw = void 0;
    }
    drainCollisionEvents(t) {
      this.raw.drainCollisionEvents(t);
    }
    drainContactForceEvents(t) {
      let e = new pi();
      this.raw.drainContactForceEvents((r) => {
        e.raw = r, t(e), e.free();
      });
    }
    clear() {
      this.raw.clear();
    }
  }
  var Pt;
  (function(n) {
    n[n.NONE = 0] = "NONE", n[n.FILTER_CONTACT_PAIRS = 1] = "FILTER_CONTACT_PAIRS", n[n.FILTER_INTERSECTION_PAIRS = 2] = "FILTER_INTERSECTION_PAIRS";
  })(Pt || (Pt = {}));
  var fe;
  (function(n) {
    n[n.EMPTY = 0] = "EMPTY", n[n.COMPUTE_IMPULSE = 1] = "COMPUTE_IMPULSE";
  })(fe || (fe = {}));
  var Ft;
  (function(n) {
    n[n.DYNAMIC_DYNAMIC = 1] = "DYNAMIC_DYNAMIC", n[n.DYNAMIC_KINEMATIC = 12] = "DYNAMIC_KINEMATIC", n[n.DYNAMIC_FIXED = 2] = "DYNAMIC_FIXED", n[n.KINEMATIC_KINEMATIC = 52224] = "KINEMATIC_KINEMATIC", n[n.KINEMATIC_FIXED = 8704] = "KINEMATIC_FIXED", n[n.FIXED_FIXED = 32] = "FIXED_FIXED", n[n.DEFAULT = 15] = "DEFAULT", n[n.ALL = 60943] = "ALL";
  })(Ft || (Ft = {}));
  class ye {
    constructor(t, e, r, a) {
      this.colliderSet = t, this.handle = e, this._parent = r, this._shape = a;
    }
    finalizeDeserialization(t) {
      this.handle != null && (this._parent = t.get(this.colliderSet.raw.coParent(this.handle)));
    }
    ensureShapeIsCached() {
      this._shape || (this._shape = M.fromRaw(this.colliderSet.raw, this.handle));
    }
    get shape() {
      return this.ensureShapeIsCached(), this._shape;
    }
    clearShapeCache() {
      this._shape = null;
    }
    isValid() {
      return this.colliderSet.raw.contains(this.handle);
    }
    translation() {
      return w.fromRaw(this.colliderSet.raw.coTranslation(this.handle));
    }
    rotation() {
      return S.fromRaw(this.colliderSet.raw.coRotation(this.handle));
    }
    isSensor() {
      return this.colliderSet.raw.coIsSensor(this.handle);
    }
    setSensor(t) {
      this.colliderSet.raw.coSetSensor(this.handle, t);
    }
    setShape(t) {
      let e = t.intoRaw();
      this.colliderSet.raw.coSetShape(this.handle, e), e.free(), this._shape = t;
    }
    setEnabled(t) {
      this.colliderSet.raw.coSetEnabled(this.handle, t);
    }
    isEnabled() {
      return this.colliderSet.raw.coIsEnabled(this.handle);
    }
    setRestitution(t) {
      this.colliderSet.raw.coSetRestitution(this.handle, t);
    }
    setFriction(t) {
      this.colliderSet.raw.coSetFriction(this.handle, t);
    }
    frictionCombineRule() {
      return this.colliderSet.raw.coFrictionCombineRule(this.handle);
    }
    setFrictionCombineRule(t) {
      this.colliderSet.raw.coSetFrictionCombineRule(this.handle, t);
    }
    restitutionCombineRule() {
      return this.colliderSet.raw.coRestitutionCombineRule(this.handle);
    }
    setRestitutionCombineRule(t) {
      this.colliderSet.raw.coSetRestitutionCombineRule(this.handle, t);
    }
    setCollisionGroups(t) {
      this.colliderSet.raw.coSetCollisionGroups(this.handle, t);
    }
    setSolverGroups(t) {
      this.colliderSet.raw.coSetSolverGroups(this.handle, t);
    }
    contactSkin() {
      return this.colliderSet.raw.coContactSkin(this.handle);
    }
    setContactSkin(t) {
      return this.colliderSet.raw.coSetContactSkin(this.handle, t);
    }
    activeHooks() {
      return this.colliderSet.raw.coActiveHooks(this.handle);
    }
    setActiveHooks(t) {
      this.colliderSet.raw.coSetActiveHooks(this.handle, t);
    }
    activeEvents() {
      return this.colliderSet.raw.coActiveEvents(this.handle);
    }
    setActiveEvents(t) {
      this.colliderSet.raw.coSetActiveEvents(this.handle, t);
    }
    activeCollisionTypes() {
      return this.colliderSet.raw.coActiveCollisionTypes(this.handle);
    }
    setContactForceEventThreshold(t) {
      return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle, t);
    }
    contactForceEventThreshold() {
      return this.colliderSet.raw.coContactForceEventThreshold(this.handle);
    }
    setActiveCollisionTypes(t) {
      this.colliderSet.raw.coSetActiveCollisionTypes(this.handle, t);
    }
    setDensity(t) {
      this.colliderSet.raw.coSetDensity(this.handle, t);
    }
    setMass(t) {
      this.colliderSet.raw.coSetMass(this.handle, t);
    }
    setMassProperties(t, e, r, a) {
      let o = w.intoRaw(e), _ = w.intoRaw(r), d = S.intoRaw(a);
      this.colliderSet.raw.coSetMassProperties(this.handle, t, o, _, d), o.free(), _.free(), d.free();
    }
    setTranslation(t) {
      this.colliderSet.raw.coSetTranslation(this.handle, t.x, t.y, t.z);
    }
    setTranslationWrtParent(t) {
      this.colliderSet.raw.coSetTranslationWrtParent(this.handle, t.x, t.y, t.z);
    }
    setRotation(t) {
      this.colliderSet.raw.coSetRotation(this.handle, t.x, t.y, t.z, t.w);
    }
    setRotationWrtParent(t) {
      this.colliderSet.raw.coSetRotationWrtParent(this.handle, t.x, t.y, t.z, t.w);
    }
    shapeType() {
      return this.colliderSet.raw.coShapeType(this.handle);
    }
    halfExtents() {
      return w.fromRaw(this.colliderSet.raw.coHalfExtents(this.handle));
    }
    setHalfExtents(t) {
      const e = w.intoRaw(t);
      this.colliderSet.raw.coSetHalfExtents(this.handle, e);
    }
    radius() {
      return this.colliderSet.raw.coRadius(this.handle);
    }
    setRadius(t) {
      this.colliderSet.raw.coSetRadius(this.handle, t);
    }
    roundRadius() {
      return this.colliderSet.raw.coRoundRadius(this.handle);
    }
    setRoundRadius(t) {
      this.colliderSet.raw.coSetRoundRadius(this.handle, t);
    }
    halfHeight() {
      return this.colliderSet.raw.coHalfHeight(this.handle);
    }
    setHalfHeight(t) {
      this.colliderSet.raw.coSetHalfHeight(this.handle, t);
    }
    setVoxel(t, e, r, a) {
      this.colliderSet.raw.coSetVoxel(this.handle, t, e, r, a), this._shape = null;
    }
    vertices() {
      return this.colliderSet.raw.coVertices(this.handle);
    }
    indices() {
      return this.colliderSet.raw.coIndices(this.handle);
    }
    heightfieldHeights() {
      return this.colliderSet.raw.coHeightfieldHeights(this.handle);
    }
    heightfieldScale() {
      let t = this.colliderSet.raw.coHeightfieldScale(this.handle);
      return w.fromRaw(t);
    }
    heightfieldNRows() {
      return this.colliderSet.raw.coHeightfieldNRows(this.handle);
    }
    heightfieldNCols() {
      return this.colliderSet.raw.coHeightfieldNCols(this.handle);
    }
    parent() {
      return this._parent;
    }
    friction() {
      return this.colliderSet.raw.coFriction(this.handle);
    }
    restitution() {
      return this.colliderSet.raw.coRestitution(this.handle);
    }
    density() {
      return this.colliderSet.raw.coDensity(this.handle);
    }
    mass() {
      return this.colliderSet.raw.coMass(this.handle);
    }
    volume() {
      return this.colliderSet.raw.coVolume(this.handle);
    }
    collisionGroups() {
      return this.colliderSet.raw.coCollisionGroups(this.handle);
    }
    solverGroups() {
      return this.colliderSet.raw.coSolverGroups(this.handle);
    }
    containsPoint(t) {
      let e = w.intoRaw(t), r = this.colliderSet.raw.coContainsPoint(this.handle, e);
      return e.free(), r;
    }
    projectPoint(t, e) {
      let r = w.intoRaw(t), a = ut.fromRaw(this.colliderSet.raw.coProjectPoint(this.handle, r, e));
      return r.free(), a;
    }
    intersectsRay(t, e) {
      let r = w.intoRaw(t.origin), a = w.intoRaw(t.dir), o = this.colliderSet.raw.coIntersectsRay(this.handle, r, a, e);
      return r.free(), a.free(), o;
    }
    castShape(t, e, r, a, o, _, d, h) {
      let p = w.intoRaw(t), u = w.intoRaw(r), g = S.intoRaw(a), b = w.intoRaw(o), y = e.intoRaw(), A = ot.fromRaw(this.colliderSet, this.colliderSet.raw.coCastShape(this.handle, p, y, u, g, b, _, d, h));
      return p.free(), u.free(), g.free(), b.free(), y.free(), A;
    }
    castCollider(t, e, r, a, o, _) {
      let d = w.intoRaw(t), h = w.intoRaw(r), p = bt.fromRaw(this.colliderSet, this.colliderSet.raw.coCastCollider(this.handle, d, e.handle, h, a, o, _));
      return d.free(), h.free(), p;
    }
    intersectsShape(t, e, r) {
      let a = w.intoRaw(e), o = S.intoRaw(r), _ = t.intoRaw(), d = this.colliderSet.raw.coIntersectsShape(this.handle, _, a, o);
      return a.free(), o.free(), _.free(), d;
    }
    contactShape(t, e, r, a) {
      let o = w.intoRaw(e), _ = S.intoRaw(r), d = t.intoRaw(), h = at.fromRaw(this.colliderSet.raw.coContactShape(this.handle, d, o, _, a));
      return o.free(), _.free(), d.free(), h;
    }
    contactCollider(t, e) {
      return at.fromRaw(this.colliderSet.raw.coContactCollider(this.handle, t.handle, e));
    }
    castRay(t, e, r) {
      let a = w.intoRaw(t.origin), o = w.intoRaw(t.dir), _ = this.colliderSet.raw.coCastRay(this.handle, a, o, e, r);
      return a.free(), o.free(), _;
    }
    castRayAndGetNormal(t, e, r) {
      let a = w.intoRaw(t.origin), o = w.intoRaw(t.dir), _ = gt.fromRaw(this.colliderSet.raw.coCastRayAndGetNormal(this.handle, a, o, e, r));
      return a.free(), o.free(), _;
    }
  }
  var et;
  (function(n) {
    n[n.Density = 0] = "Density", n[n.Mass = 1] = "Mass", n[n.MassProps = 2] = "MassProps";
  })(et || (et = {}));
  P = class {
    constructor(t) {
      this.enabled = true, this.shape = t, this.massPropsMode = et.Density, this.density = 1, this.friction = 0.5, this.restitution = 0, this.rotation = S.identity(), this.translation = w.zeros(), this.isSensor = false, this.collisionGroups = 4294967295, this.solverGroups = 4294967295, this.frictionCombineRule = dt.Average, this.restitutionCombineRule = dt.Average, this.activeCollisionTypes = Ft.DEFAULT, this.activeEvents = jt.NONE, this.activeHooks = Pt.NONE, this.mass = 0, this.centerOfMass = w.zeros(), this.contactForceEventThreshold = 0, this.contactSkin = 0, this.principalAngularInertia = w.zeros(), this.angularInertiaLocalFrame = S.identity();
    }
    static ball(t) {
      const e = new Te(t);
      return new P(e);
    }
    static capsule(t, e) {
      const r = new ke(t, e);
      return new P(r);
    }
    static segment(t, e) {
      const r = new Le(t, e);
      return new P(r);
    }
    static triangle(t, e, r) {
      const a = new He(t, e, r);
      return new P(a);
    }
    static roundTriangle(t, e, r, a) {
      const o = new De(t, e, r, a);
      return new P(o);
    }
    static polyline(t, e) {
      const r = new Ne(t, e);
      return new P(r);
    }
    static voxels(t, e, r) {
      const a = new Ge(t, e, r);
      return new P(a);
    }
    static trimesh(t, e, r) {
      const a = new We(t, e, r);
      return new P(a);
    }
    static cuboid(t, e, r) {
      const a = new ze(t, e, r);
      return new P(a);
    }
    static roundCuboid(t, e, r, a) {
      const o = new Me(t, e, r, a);
      return new P(o);
    }
    static heightfield(t, e, r, a, o) {
      const _ = new Be(t, e, r, a, o);
      return new P(_);
    }
    static cylinder(t, e) {
      const r = new Oe(t, e);
      return new P(r);
    }
    static roundCylinder(t, e, r) {
      const a = new qe(t, e, r);
      return new P(a);
    }
    static cone(t, e) {
      const r = new Ue(t, e);
      return new P(r);
    }
    static roundCone(t, e, r) {
      const a = new Ve(t, e, r);
      return new P(a);
    }
    static convexHull(t) {
      const e = new It(t, null);
      return new P(e);
    }
    static convexMesh(t, e) {
      const r = new It(t, e);
      return new P(r);
    }
    static roundConvexHull(t, e) {
      const r = new xt(t, null, e);
      return new P(r);
    }
    static roundConvexMesh(t, e, r) {
      const a = new xt(t, e, r);
      return new P(a);
    }
    setTranslation(t, e, r) {
      if (typeof t != "number" || typeof e != "number" || typeof r != "number") throw TypeError("The translation components must be numbers.");
      return this.translation = {
        x: t,
        y: e,
        z: r
      }, this;
    }
    setRotation(t) {
      return S.copy(this.rotation, t), this;
    }
    setSensor(t) {
      return this.isSensor = t, this;
    }
    setEnabled(t) {
      return this.enabled = t, this;
    }
    setContactSkin(t) {
      return this.contactSkin = t, this;
    }
    setDensity(t) {
      return this.massPropsMode = et.Density, this.density = t, this;
    }
    setMass(t) {
      return this.massPropsMode = et.Mass, this.mass = t, this;
    }
    setMassProperties(t, e, r, a) {
      return this.massPropsMode = et.MassProps, this.mass = t, w.copy(this.centerOfMass, e), w.copy(this.principalAngularInertia, r), S.copy(this.angularInertiaLocalFrame, a), this;
    }
    setRestitution(t) {
      return this.restitution = t, this;
    }
    setFriction(t) {
      return this.friction = t, this;
    }
    setFrictionCombineRule(t) {
      return this.frictionCombineRule = t, this;
    }
    setRestitutionCombineRule(t) {
      return this.restitutionCombineRule = t, this;
    }
    setCollisionGroups(t) {
      return this.collisionGroups = t, this;
    }
    setSolverGroups(t) {
      return this.solverGroups = t, this;
    }
    setActiveHooks(t) {
      return this.activeHooks = t, this;
    }
    setActiveEvents(t) {
      return this.activeEvents = t, this;
    }
    setActiveCollisionTypes(t) {
      return this.activeCollisionTypes = t, this;
    }
    setContactForceEventThreshold(t) {
      return this.contactForceEventThreshold = t, this;
    }
  };
  class ui {
    free() {
      this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
    }
    constructor(t) {
      this.raw = t || new j(), this.map = new Nt(), t && t.forEachColliderHandle((e) => {
        this.map.set(e, new ye(this, e, null));
      });
    }
    castClosure(t) {
      return (e) => {
        if (t) return t(this.get(e));
      };
    }
    finalizeDeserialization(t) {
      this.map.forEach((e) => e.finalizeDeserialization(t));
    }
    createCollider(t, e, r) {
      let a = r != null && r != null;
      if (a && isNaN(r)) throw Error("Cannot create a collider with a parent rigid-body handle that is not a number.");
      let o = e.shape.intoRaw(), _ = w.intoRaw(e.translation), d = S.intoRaw(e.rotation), h = w.intoRaw(e.centerOfMass), p = w.intoRaw(e.principalAngularInertia), u = S.intoRaw(e.angularInertiaLocalFrame), g = this.raw.createCollider(e.enabled, o, _, d, e.massPropsMode, e.mass, h, p, u, e.density, e.friction, e.restitution, e.frictionCombineRule, e.restitutionCombineRule, e.isSensor, e.collisionGroups, e.solverGroups, e.activeCollisionTypes, e.activeHooks, e.activeEvents, e.contactForceEventThreshold, e.contactSkin, a, a ? r : 0, t.raw);
      o.free(), _.free(), d.free(), h.free(), p.free(), u.free();
      let b = a ? t.get(r) : null, y = new ye(this, g, b, e.shape);
      return this.map.set(g, y), y;
    }
    remove(t, e, r, a) {
      this.raw.remove(t, e.raw, r.raw, a), this.unmap(t);
    }
    unmap(t) {
      this.map.delete(t);
    }
    get(t) {
      return this.map.get(t);
    }
    len() {
      return this.map.len();
    }
    contains(t) {
      return this.get(t) != null;
    }
    forEach(t) {
      this.map.forEach(t);
    }
    getAll() {
      return this.map.getAll();
    }
  }
  function gp() {
    return Ji();
  }
  jp = Object.freeze(Object.defineProperty({
    __proto__: null,
    get ActiveCollisionTypes() {
      return Ft;
    },
    get ActiveEvents() {
      return jt;
    },
    get ActiveHooks() {
      return Pt;
    },
    Ball: Te,
    BroadPhase: ri,
    CCDSolver: ti,
    Capsule: ke,
    CharacterCollision: li,
    get CoefficientCombineRule() {
      return dt;
    },
    Collider: ye,
    ColliderDesc: P,
    ColliderSet: ui,
    ColliderShapeCastHit: bt,
    Cone: Ue,
    ConvexPolyhedron: It,
    Cuboid: ze,
    Cylinder: Oe,
    DebugRenderBuffers: _i,
    DebugRenderPipeline: ci,
    DynamicRayCastVehicleController: hi,
    EventQueue: up,
    get FeatureType() {
      return st;
    },
    FixedImpulseJoint: Wr,
    FixedMultibodyJoint: Kr,
    GenericImpulseJoint: Vr,
    HalfSpace: ai,
    get HeightFieldFlags() {
      return pe;
    },
    Heightfield: Be,
    ImpulseJoint: U,
    ImpulseJointSet: Jr,
    IntegrationParameters: Gr,
    IslandManager: ei,
    get JointAxesMask() {
      return he;
    },
    JointData: J,
    get JointType() {
      return H;
    },
    KinematicCharacterController: wi,
    get MassPropsMode() {
      return et;
    },
    get MotorModel() {
      return de;
    },
    MultibodyJoint: tt,
    MultibodyJointSet: Qr,
    NarrowPhase: ii,
    PhysicsPipeline: si,
    get PidAxesMask() {
      return me;
    },
    PidController: di,
    PointColliderProjection: ht,
    PointProjection: ut,
    Polyline: Ne,
    PrismaticImpulseJoint: qr,
    PrismaticMultibodyJoint: Yr,
    Quaternion: ce,
    get QueryFilterFlags() {
      return ge;
    },
    QueryPipeline: oi,
    Ray: pp,
    RayColliderHit: Gt,
    RayColliderIntersection: pt,
    RayIntersection: gt,
    RevoluteImpulseJoint: Ur,
    RevoluteMultibodyJoint: Zr,
    RigidBody: we,
    RigidBodyDesc: V,
    RigidBodySet: Nr,
    get RigidBodyType() {
      return O;
    },
    RopeImpulseJoint: Br,
    RotationOps: S,
    RoundCone: Ve,
    RoundConvexPolyhedron: xt,
    RoundCuboid: Me,
    RoundCylinder: qe,
    RoundTriangle: De,
    SdpMatrix3: Dr,
    SdpMatrix3Ops: le,
    Segment: Le,
    SerializationPipeline: be,
    Shape: M,
    ShapeCastHit: ot,
    ShapeContact: at,
    get ShapeType() {
      return F;
    },
    get SolverFlags() {
      return fe;
    },
    SphericalImpulseJoint: Xr,
    SphericalMultibodyJoint: $r,
    SpringImpulseJoint: Or,
    TempContactForceEvent: pi,
    TempContactManifold: ni,
    TriMesh: We,
    get TriMeshFlags() {
      return ue;
    },
    Triangle: He,
    UnitImpulseJoint: Pe,
    UnitMultibodyJoint: Fe,
    Vector3: Hr,
    VectorOps: w,
    Voxels: Ge,
    World: Wt,
    version: gp
  }, Symbol.toStringTag, {
    value: "Module"
  }));
})();
export {
  P as C,
  V as R,
  Hr as V,
  Wt as W,
  __tla,
  Rp as a,
  Ep as b,
  Er as c,
  Wi as d,
  Sp as e,
  Cp as f,
  fp as g,
  Se as h,
  mp as i,
  Hi as j,
  vp as k,
  bp as l,
  vi as m,
  Mi as n,
  Ct as o,
  jr as p,
  jp as q,
  Ii as s,
  yp as w
};
