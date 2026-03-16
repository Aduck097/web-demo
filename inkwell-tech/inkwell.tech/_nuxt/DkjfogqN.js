import { d as Z, c as $, g as We, r as Q, a as qe, f as ue, D as m, b as p, s as Tt, e as le, h as ze, S as Ge, i as Xe, m as It, u as N, j as de, k as fe, l as wt, n as pe, o as Ot, p as kt, q as Rt, t as xt, v as At, w as Nt, x as Lt, y as Mt, z as Dt, A as ee, B as Ye, C as Ve, E as C, F as Ft, G as me, H as ge, I as $t, J as Ct, K as Bt, L as q, M as te, N as he, O as _, P as y, Q as Ke, R as v, T as B, U as z, V as Je, W as Ze, X as x, Y as Pt, Z as E, _ as _e, $ as Qe, a0 as Ee, a1 as et, a2 as ye, a3 as Ut, a4 as be, a5 as jt, a6 as ne, a7 as D, a8 as Ht, a9 as Wt, aa as g, ab as qt, ac as b, ad as ve, ae as zt, af as Gt, ag as Xt, ah as I, ai as Yt, aj as Vt, ak as tt, al as Kt, am as j, an as P, ao as Jt, ap as Zt, aq as Se, ar as O, as as w, at as Te, au as Ie, av as Qt, aw as nt, ax as rt, ay as en, az as st, aA as tn, aB as nn, aC as rn, aD as sn } from "#entry";
import { __tla as __tla_0 } from "./sYxBKqAa.js";
Promise.all([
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
      t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "6ba9b63c-e49e-433b-89a9-02af3b3e823f", e._sentryDebugIdIdentifier = "sentry-dbid-6ba9b63c-e49e-433b-89a9-02af3b3e823f");
    })();
  } catch {
  }
  const on = "7";
  function an(e) {
    const t = e.protocol ? `${e.protocol}:` : "", n = e.port ? `:${e.port}` : "";
    return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
  }
  function cn(e) {
    return `${an(e)}${e.projectId}/envelope/`;
  }
  function un(e, t) {
    const n = {
      sentry_version: on
    };
    return e.publicKey && (n.sentry_key = e.publicKey), t && (n.sentry_client = `${t.name}/${t.version}`), new URLSearchParams(n).toString();
  }
  function ln(e, t, n) {
    return t || `${cn(e)}?${un(e, n)}`;
  }
  function dn(e) {
    return [
      {
        type: "log",
        item_count: e.length,
        content_type: "application/vnd.sentry.items.log+json"
      },
      {
        items: e
      }
    ];
  }
  function fn(e, t, n, r) {
    const s = {};
    return (t == null ? void 0 : t.sdk) && (s.sdk = {
      name: t.sdk.name,
      version: t.sdk.version
    }), n && r && (s.dsn = Z(r)), $(s, [
      dn(e)
    ]);
  }
  function ot(e, t) {
    const n = t ?? pn(e) ?? [];
    if (n.length === 0) return;
    const r = e.getOptions(), s = fn(n, r._metadata, r.tunnel, e.getDsn());
    it().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
  }
  function pn(e) {
    return it().get(e);
  }
  function it() {
    return We("clientToLogBufferMap", () => /* @__PURE__ */ new WeakMap());
  }
  function mn(e) {
    return [
      {
        type: "trace_metric",
        item_count: e.length,
        content_type: "application/vnd.sentry.items.trace-metric+json"
      },
      {
        items: e
      }
    ];
  }
  function gn(e, t, n, r) {
    const s = {};
    return (t == null ? void 0 : t.sdk) && (s.sdk = {
      name: t.sdk.name,
      version: t.sdk.version
    }), n && r && (s.dsn = Z(r)), $(s, [
      mn(e)
    ]);
  }
  function at(e, t) {
    const n = t ?? hn(e) ?? [];
    if (n.length === 0) return;
    const r = e.getOptions(), s = gn(n, r._metadata, r.tunnel, e.getDsn());
    ct().set(e, []), e.emit("flushMetrics"), e.sendEnvelope(s);
  }
  function hn(e) {
    return ct().get(e);
  }
  function ct() {
    return We("clientToMetricBufferMap", () => /* @__PURE__ */ new WeakMap());
  }
  const re = Symbol.for("SentryBufferFullError");
  function se(e = 100) {
    const t = /* @__PURE__ */ new Set();
    function n() {
      return t.size < e;
    }
    function r(i) {
      t.delete(i);
    }
    function s(i) {
      if (!n()) return qe(re);
      const a = i();
      return t.add(a), a.then(() => r(a), () => r(a)), a;
    }
    function o(i) {
      if (!t.size) return Q(true);
      const a = Promise.allSettled(Array.from(t)).then(() => true);
      if (!i) return a;
      const c = [
        a,
        new Promise((u) => setTimeout(() => u(false), i))
      ];
      return Promise.race(c);
    }
    return {
      get $() {
        return Array.from(t);
      },
      add: s,
      drain: o
    };
  }
  const _n = 60 * 1e3;
  function En(e, t = Date.now()) {
    const n = parseInt(`${e}`, 10);
    if (!isNaN(n)) return n * 1e3;
    const r = Date.parse(`${e}`);
    return isNaN(r) ? _n : r - t;
  }
  function yn(e, t) {
    return e[t] || e.all || 0;
  }
  function bn(e, t, n = Date.now()) {
    return yn(e, t) > n;
  }
  function vn(e, { statusCode: t, headers: n }, r = Date.now()) {
    const s = {
      ...e
    }, o = n == null ? void 0 : n["x-sentry-rate-limits"], i = n == null ? void 0 : n["retry-after"];
    if (o) for (const a of o.trim().split(",")) {
      const [c, u, , , d] = a.split(":", 5), l = parseInt(c, 10), h = (isNaN(l) ? 60 : l) * 1e3;
      if (!u) s.all = r + h;
      else for (const f of u.split(";")) f === "metric_bucket" ? (!d || d.split(";").includes("custom")) && (s[f] = r + h) : s[f] = r + h;
    }
    else i ? s.all = r + En(i, r) : t === 429 && (s.all = r + 60 * 1e3);
    return s;
  }
  const ut = 64;
  function Sn(e, t, n = se(e.bufferSize || ut)) {
    let r = {};
    const s = (i) => n.drain(i);
    function o(i) {
      const a = [];
      if (ue(i, (l, h) => {
        const f = le(h);
        bn(r, f) ? e.recordDroppedEvent("ratelimit_backoff", f) : a.push(l);
      }), a.length === 0) return Promise.resolve({});
      const c = $(i[0], a), u = (l) => {
        ue(c, (h, f) => {
          e.recordDroppedEvent(l, le(f));
        });
      }, d = () => t({
        body: Tt(c)
      }).then((l) => (l.statusCode !== void 0 && (l.statusCode < 200 || l.statusCode >= 300) && m && p.warn(`Sentry responded with status code ${l.statusCode} to sent event.`), r = vn(r, l), l), (l) => {
        throw u("network_error"), m && p.error("Encountered error running transport request:", l), l;
      });
      return n.add(d).then((l) => l, (l) => {
        if (l === re) return m && p.error("Skipped sending event because buffer is full."), u("queue_overflow"), Promise.resolve({});
        throw l;
      });
    }
    return {
      send: o,
      flush: s
    };
  }
  function Tn(e, t, n) {
    const r = [
      {
        type: "client_report"
      },
      {
        timestamp: ze(),
        discarded_events: e
      }
    ];
    return $(t ? {
      dsn: t
    } : {}, [
      r
    ]);
  }
  function lt(e) {
    const t = [];
    e.message && t.push(e.message);
    try {
      const n = e.exception.values[e.exception.values.length - 1];
      (n == null ? void 0 : n.value) && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
    } catch {
    }
    return t;
  }
  function In(e) {
    var _a;
    const { trace_id: t, parent_span_id: n, span_id: r, status: s, origin: o, data: i, op: a } = ((_a = e.contexts) == null ? void 0 : _a.trace) ?? {};
    return {
      data: i ?? {},
      description: e.transaction,
      op: a,
      parent_span_id: n,
      span_id: r ?? "",
      start_timestamp: e.start_timestamp ?? 0,
      status: s,
      timestamp: e.timestamp,
      trace_id: t ?? "",
      origin: o,
      profile_id: i == null ? void 0 : i[Xe],
      exclusive_time: i == null ? void 0 : i[Ge],
      measurements: e.measurements,
      is_segment: true
    };
  }
  function wn(e) {
    return {
      type: "transaction",
      timestamp: e.timestamp,
      start_timestamp: e.start_timestamp,
      transaction: e.description,
      contexts: {
        trace: {
          trace_id: e.trace_id,
          span_id: e.span_id,
          parent_span_id: e.parent_span_id,
          op: e.op,
          status: e.status,
          origin: e.origin,
          data: {
            ...e.data,
            ...e.profile_id && {
              [Xe]: e.profile_id
            },
            ...e.exclusive_time && {
              [Ge]: e.exclusive_time
            }
          }
        }
      },
      measurements: e.measurements
    };
  }
  const we = "Not capturing exception because it's already been captured.", Oe = "Discarded session because of missing or non-string release", dt = Symbol.for("SentryInternalError"), ft = Symbol.for("SentryDoNotSendEventError"), On = 5e3;
  function L(e) {
    return {
      message: e,
      [dt]: true
    };
  }
  function H(e) {
    return {
      message: e,
      [ft]: true
    };
  }
  function ke(e) {
    return !!e && typeof e == "object" && dt in e;
  }
  function Re(e) {
    return !!e && typeof e == "object" && ft in e;
  }
  function xe(e, t, n, r, s) {
    let o = 0, i, a = false;
    e.on(n, () => {
      o = 0, clearTimeout(i), a = false;
    }), e.on(t, (c) => {
      o += r(c), o >= 8e5 ? s(e) : a || (a = true, i = setTimeout(() => {
        s(e);
      }, On));
    }), e.on("flush", () => {
      s(e);
    });
  }
  class kn {
    constructor(t) {
      var _a, _b, _c;
      if (this._options = t, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], this._promiseBuffer = se(((_a = t.transportOptions) == null ? void 0 : _a.bufferSize) ?? ut), t.dsn ? this._dsn = It(t.dsn) : m && p.warn("No DSN provided, client will not send events."), this._dsn) {
        const r = ln(this._dsn, t.tunnel, t._metadata ? t._metadata.sdk : void 0);
        this._transport = t.transport({
          tunnel: this._options.tunnel,
          recordDroppedEvent: this.recordDroppedEvent.bind(this),
          ...t.transportOptions,
          url: r
        });
      }
      this._options.enableLogs = this._options.enableLogs ?? ((_b = this._options._experiments) == null ? void 0 : _b.enableLogs), this._options.enableLogs && xe(this, "afterCaptureLog", "flushLogs", Nn, ot), (this._options.enableMetrics ?? ((_c = this._options._experiments) == null ? void 0 : _c.enableMetrics) ?? true) && xe(this, "afterCaptureMetric", "flushMetrics", An, at);
    }
    captureException(t, n, r) {
      const s = N();
      if (de(t)) return m && p.log(we), s;
      const o = {
        event_id: s,
        ...n
      };
      return this._process(() => this.eventFromException(t, o).then((i) => this._captureEvent(i, o, r)).then((i) => i), "error"), o.event_id;
    }
    captureMessage(t, n, r, s) {
      const o = {
        event_id: N(),
        ...r
      }, i = Ve(t) ? t : String(t), a = C(t), c = a ? this.eventFromMessage(i, n, o) : this.eventFromException(t, o);
      return this._process(() => c.then((u) => this._captureEvent(u, o, s)), a ? "unknown" : "error"), o.event_id;
    }
    captureEvent(t, n, r) {
      const s = N();
      if ((n == null ? void 0 : n.originalException) && de(n.originalException)) return m && p.log(we), s;
      const o = {
        event_id: s,
        ...n
      }, i = t.sdkProcessingMetadata || {}, a = i.capturedSpanScope, c = i.capturedSpanIsolationScope, u = Ae(t.type);
      return this._process(() => this._captureEvent(t, o, a || r, c), u), o.event_id;
    }
    captureSession(t) {
      this.sendSession(t), fe(t, {
        init: false
      });
    }
    getDsn() {
      return this._dsn;
    }
    getOptions() {
      return this._options;
    }
    getSdkMetadata() {
      return this._options._metadata;
    }
    getTransport() {
      return this._transport;
    }
    async flush(t) {
      const n = this._transport;
      if (!n) return true;
      this.emit("flush");
      const r = await this._isClientDoneProcessing(t), s = await n.flush(t);
      return r && s;
    }
    async close(t) {
      const n = await this.flush(t);
      return this.getOptions().enabled = false, this.emit("close"), n;
    }
    getEventProcessors() {
      return this._eventProcessors;
    }
    addEventProcessor(t) {
      this._eventProcessors.push(t);
    }
    init() {
      (this._isEnabled() || this._options.integrations.some(({ name: t }) => t.startsWith("Spotlight"))) && this._setupIntegrations();
    }
    getIntegrationByName(t) {
      return this._integrations[t];
    }
    addIntegration(t) {
      const n = this._integrations[t.name];
      wt(this, t, this._integrations), n || pe(this, [
        t
      ]);
    }
    sendEvent(t, n = {}) {
      this.emit("beforeSendEvent", t, n);
      let r = Ot(t, this._dsn, this._options._metadata, this._options.tunnel);
      for (const s of n.attachments || []) r = kt(r, Rt(s));
      this.sendEnvelope(r).then((s) => this.emit("afterSendEvent", t, s));
    }
    sendSession(t) {
      const { release: n, environment: r = xt } = this._options;
      if ("aggregates" in t) {
        const o = t.attrs || {};
        if (!o.release && !n) {
          m && p.warn(Oe);
          return;
        }
        o.release = o.release || n, o.environment = o.environment || r, t.attrs = o;
      } else {
        if (!t.release && !n) {
          m && p.warn(Oe);
          return;
        }
        t.release = t.release || n, t.environment = t.environment || r;
      }
      this.emit("beforeSendSession", t);
      const s = At(t, this._dsn, this._options._metadata, this._options.tunnel);
      this.sendEnvelope(s);
    }
    recordDroppedEvent(t, n, r = 1) {
      if (this._options.sendClientReports) {
        const s = `${t}:${n}`;
        m && p.log(`Recording outcome: "${s}"${r > 1 ? ` (${r} times)` : ""}`), this._outcomes[s] = (this._outcomes[s] || 0) + r;
      }
    }
    on(t, n) {
      const r = this._hooks[t] = this._hooks[t] || /* @__PURE__ */ new Set(), s = (...o) => n(...o);
      return r.add(s), () => {
        r.delete(s);
      };
    }
    emit(t, ...n) {
      const r = this._hooks[t];
      r && r.forEach((s) => s(...n));
    }
    async sendEnvelope(t) {
      if (this.emit("beforeEnvelope", t), this._isEnabled() && this._transport) try {
        return await this._transport.send(t);
      } catch (n) {
        return m && p.error("Error while sending envelope:", n), {};
      }
      return m && p.error("Transport disabled"), {};
    }
    _setupIntegrations() {
      const { integrations: t } = this._options;
      this._integrations = Nt(this, t), pe(this, t);
    }
    _updateSessionFromEvent(t, n) {
      var _a, _b;
      let r = n.level === "fatal", s = false;
      const o = (_a = n.exception) == null ? void 0 : _a.values;
      if (o) {
        s = true, r = false;
        for (const c of o) if (((_b = c.mechanism) == null ? void 0 : _b.handled) === false) {
          r = true;
          break;
        }
      }
      const i = t.status === "ok";
      (i && t.errors === 0 || i && r) && (fe(t, {
        ...r && {
          status: "crashed"
        },
        errors: t.errors || Number(s || r)
      }), this.captureSession(t));
    }
    async _isClientDoneProcessing(t) {
      let n = 0;
      for (; !t || n < t; ) {
        if (await new Promise((r) => setTimeout(r, 1)), !this._numProcessing) return true;
        n++;
      }
      return false;
    }
    _isEnabled() {
      return this.getOptions().enabled !== false && this._transport !== void 0;
    }
    _prepareEvent(t, n, r, s) {
      const o = this.getOptions(), i = Object.keys(this._integrations);
      return !n.integrations && (i == null ? void 0 : i.length) && (n.integrations = i), this.emit("preprocessEvent", t, n), t.type || s.setLastEventId(t.event_id || n.event_id), Lt(o, t, n, r, this, s).then((a) => {
        if (a === null) return a;
        this.emit("postprocessEvent", a, n), a.contexts = {
          trace: Mt(r),
          ...a.contexts
        };
        const c = Dt(this, r);
        return a.sdkProcessingMetadata = {
          dynamicSamplingContext: c,
          ...a.sdkProcessingMetadata
        }, a;
      });
    }
    _captureEvent(t, n = {}, r = ee(), s = Ye()) {
      return m && G(t) && p.log(`Captured error event \`${lt(t)[0] || "<unknown>"}\``), this._processEvent(t, n, r, s).then((o) => o.event_id, (o) => {
        m && (Re(o) ? p.log(o.message) : ke(o) ? p.warn(o.message) : p.warn(o));
      });
    }
    _processEvent(t, n, r, s) {
      const o = this.getOptions(), { sampleRate: i } = o, a = pt(t), c = G(t), d = `before send for type \`${t.type || "error"}\``, l = typeof i > "u" ? void 0 : Ft(i);
      if (c && typeof l == "number" && Math.random() > l) return this.recordDroppedEvent("sample_rate", "error"), qe(H(`Discarding event because it's not included in the random sample (sampling rate = ${i})`));
      const h = Ae(t.type);
      return this._prepareEvent(t, n, r, s).then((f) => {
        if (f === null) throw this.recordDroppedEvent("event_processor", h), H("An event processor returned `null`, will not send event.");
        if (n.data && n.data.__sentry__ === true) return f;
        const k = xn(this, o, f, n);
        return Rn(k, d);
      }).then((f) => {
        var _a;
        if (f === null) {
          if (this.recordDroppedEvent("before_send", h), a) {
            const U = 1 + (t.spans || []).length;
            this.recordDroppedEvent("before_send", "span", U);
          }
          throw H(`${d} returned \`null\`, will not send event.`);
        }
        const T = r.getSession() || s.getSession();
        if (c && T && this._updateSessionFromEvent(T, f), a) {
          const R = ((_a = f.sdkProcessingMetadata) == null ? void 0 : _a.spanCountBeforeProcessing) || 0, U = f.spans ? f.spans.length : 0, ce = R - U;
          ce > 0 && this.recordDroppedEvent("before_send", "span", ce);
        }
        const k = f.transaction_info;
        if (a && k && f.transaction !== t.transaction) {
          const R = "custom";
          f.transaction_info = {
            ...k,
            source: R
          };
        }
        return this.sendEvent(f, n), f;
      }).then(null, (f) => {
        throw Re(f) || ke(f) ? f : (this.captureException(f, {
          mechanism: {
            handled: false,
            type: "internal"
          },
          data: {
            __sentry__: true
          },
          originalException: f
        }), L(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${f}`));
      });
    }
    _process(t, n) {
      this._numProcessing++, this._promiseBuffer.add(t).then((r) => (this._numProcessing--, r), (r) => (this._numProcessing--, r === re && this.recordDroppedEvent("queue_overflow", n), r));
    }
    _clearOutcomes() {
      const t = this._outcomes;
      return this._outcomes = {}, Object.entries(t).map(([n, r]) => {
        const [s, o] = n.split(":");
        return {
          reason: s,
          category: o,
          quantity: r
        };
      });
    }
    _flushOutcomes() {
      m && p.log("Flushing outcomes...");
      const t = this._clearOutcomes();
      if (t.length === 0) {
        m && p.log("No outcomes to send");
        return;
      }
      if (!this._dsn) {
        m && p.log("No dsn provided, will not send outcomes");
        return;
      }
      m && p.log("Sending outcomes:", t);
      const n = Tn(t, this._options.tunnel && Z(this._dsn));
      this.sendEnvelope(n);
    }
  }
  function Ae(e) {
    return e === "replay_event" ? "replay" : e || "error";
  }
  function Rn(e, t) {
    const n = `${t} must return \`null\` or a valid event.`;
    if (Bt(e)) return e.then((r) => {
      if (!q(r) && r !== null) throw L(n);
      return r;
    }, (r) => {
      throw L(`${t} rejected with ${r}`);
    });
    if (!q(e) && e !== null) throw L(n);
    return e;
  }
  function xn(e, t, n, r) {
    const { beforeSend: s, beforeSendTransaction: o, beforeSendSpan: i, ignoreSpans: a } = t;
    let c = n;
    if (G(c) && s) return s(c, r);
    if (pt(c)) {
      if (i || a) {
        const u = In(c);
        if ((a == null ? void 0 : a.length) && me(u, a)) return null;
        if (i) {
          const d = i(u);
          d ? c = $t(n, wn(d)) : ge();
        }
        if (c.spans) {
          const d = [], l = c.spans;
          for (const f of l) {
            if ((a == null ? void 0 : a.length) && me(f, a)) {
              Ct(l, f);
              continue;
            }
            if (i) {
              const T = i(f);
              T ? d.push(T) : (ge(), d.push(f));
            } else d.push(f);
          }
          const h = c.spans.length - d.length;
          h && e.recordDroppedEvent("before_send", "span", h), c.spans = d;
        }
      }
      if (o) {
        if (c.spans) {
          const u = c.spans.length;
          c.sdkProcessingMetadata = {
            ...n.sdkProcessingMetadata,
            spanCountBeforeProcessing: u
          };
        }
        return o(c, r);
      }
    }
    return c;
  }
  function G(e) {
    return e.type === void 0;
  }
  function pt(e) {
    return e.type === "transaction";
  }
  function An(e) {
    let t = 0;
    return e.name && (t += e.name.length * 2), t += 8, t + mt(e.attributes);
  }
  function Nn(e) {
    let t = 0;
    return e.message && (t += e.message.length * 2), t + mt(e.attributes);
  }
  function mt(e) {
    if (!e) return 0;
    let t = 0;
    return Object.values(e).forEach((n) => {
      Array.isArray(n) ? t += n.length * Ne(n[0]) : C(n) ? t += Ne(n) : t += 100;
    }), t;
  }
  function Ne(e) {
    return typeof e == "string" ? e.length * 2 : typeof e == "number" ? 8 : typeof e == "boolean" ? 4 : 0;
  }
  function Ln(e, t) {
    t.debug === true && (m ? p.enable() : te(() => {
    })), ee().update(t.initialScope);
    const r = new e(t);
    return Mn(r), r.init(), r;
  }
  function Mn(e) {
    ee().setClient(e);
  }
  function Dn(e) {
    var _a;
    "aggregates" in e ? ((_a = e.attrs) == null ? void 0 : _a.ip_address) === void 0 && (e.attrs = {
      ...e.attrs,
      ip_address: "{{auto}}"
    }) : e.ipAddress === void 0 && (e.ipAddress = "{{auto}}");
  }
  function gt(e, t, n = [
    t
  ], r = "npm") {
    const s = e._metadata || {};
    s.sdk || (s.sdk = {
      name: `sentry.javascript.${t}`,
      packages: n.map((o) => ({
        name: `${r}:@sentry/${o}`,
        version: he
      })),
      version: he
    }), e._metadata = s;
  }
  const Fn = 100;
  function S(e, t) {
    const n = _(), r = Ye();
    if (!n) return;
    const { beforeBreadcrumb: s = null, maxBreadcrumbs: o = Fn } = n.getOptions();
    if (o <= 0) return;
    const a = {
      timestamp: ze(),
      ...e
    }, c = s ? te(() => s(a, t)) : a;
    c !== null && (n.emit && n.emit("beforeAddBreadcrumb", c, t), r.addBreadcrumb(c, o));
  }
  let Le;
  const $n = "FunctionToString", Me = /* @__PURE__ */ new WeakMap(), Cn = (() => ({
    name: $n,
    setupOnce() {
      Le = Function.prototype.toString;
      try {
        Function.prototype.toString = function(...e) {
          const t = Ke(this), n = Me.has(_()) && t !== void 0 ? t : this;
          return Le.apply(n, e);
        };
      } catch {
      }
    },
    setup(e) {
      Me.set(e, true);
    }
  })), Bn = y(Cn), Pn = [
    /^Script error\.?$/,
    /^Javascript error: Script error\.? on line 0$/,
    /^ResizeObserver loop completed with undelivered notifications.$/,
    /^Cannot redefine property: googletag$/,
    /^Can't find variable: gmo$/,
    /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
    `can't redefine non-configurable property "solana"`,
    "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)",
    "Can't find variable: _AutofillCallbackHandler",
    /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/,
    /^Java exception was raised during method invocation$/
  ], Un = "EventFilters", jn = y((e = {}) => {
    let t;
    return {
      name: Un,
      setup(n) {
        const r = n.getOptions();
        t = De(e, r);
      },
      processEvent(n, r, s) {
        if (!t) {
          const o = s.getOptions();
          t = De(e, o);
        }
        return Wn(n, t) ? null : n;
      }
    };
  }), Hn = y(((e = {}) => ({
    ...jn(e),
    name: "InboundFilters"
  })));
  function De(e = {}, t = {}) {
    return {
      allowUrls: [
        ...e.allowUrls || [],
        ...t.allowUrls || []
      ],
      denyUrls: [
        ...e.denyUrls || [],
        ...t.denyUrls || []
      ],
      ignoreErrors: [
        ...e.ignoreErrors || [],
        ...t.ignoreErrors || [],
        ...e.disableErrorDefaults ? [] : Pn
      ],
      ignoreTransactions: [
        ...e.ignoreTransactions || [],
        ...t.ignoreTransactions || []
      ]
    };
  }
  function Wn(e, t) {
    if (e.type) {
      if (e.type === "transaction" && zn(e, t.ignoreTransactions)) return m && p.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${v(e)}`), true;
    } else {
      if (qn(e, t.ignoreErrors)) return m && p.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${v(e)}`), true;
      if (Vn(e)) return m && p.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${v(e)}`), true;
      if (Gn(e, t.denyUrls)) return m && p.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${v(e)}.
Url: ${F(e)}`), true;
      if (!Xn(e, t.allowUrls)) return m && p.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${v(e)}.
Url: ${F(e)}`), true;
    }
    return false;
  }
  function qn(e, t) {
    return (t == null ? void 0 : t.length) ? lt(e).some((n) => B(n, t)) : false;
  }
  function zn(e, t) {
    if (!(t == null ? void 0 : t.length)) return false;
    const n = e.transaction;
    return n ? B(n, t) : false;
  }
  function Gn(e, t) {
    if (!(t == null ? void 0 : t.length)) return false;
    const n = F(e);
    return n ? B(n, t) : false;
  }
  function Xn(e, t) {
    if (!(t == null ? void 0 : t.length)) return true;
    const n = F(e);
    return n ? B(n, t) : true;
  }
  function Yn(e = []) {
    for (let t = e.length - 1; t >= 0; t--) {
      const n = e[t];
      if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]") return n.filename || null;
    }
    return null;
  }
  function F(e) {
    var _a, _b, _c;
    try {
      const n = (_c = (_b = [
        ...((_a = e.exception) == null ? void 0 : _a.values) ?? []
      ].reverse().find((r) => {
        var _a2, _b2, _c2;
        return ((_a2 = r.mechanism) == null ? void 0 : _a2.parent_id) === void 0 && ((_c2 = (_b2 = r.stacktrace) == null ? void 0 : _b2.frames) == null ? void 0 : _c2.length);
      })) == null ? void 0 : _b.stacktrace) == null ? void 0 : _c.frames;
      return n ? Yn(n) : null;
    } catch {
      return m && p.error(`Cannot extract url for event ${v(e)}`), null;
    }
  }
  function Vn(e) {
    var _a, _b;
    return ((_b = (_a = e.exception) == null ? void 0 : _a.values) == null ? void 0 : _b.length) ? !e.message && !e.exception.values.some((t) => t.stacktrace || t.type && t.type !== "Error" || t.value) : false;
  }
  function Kn(e, t, n, r, s, o) {
    var _a;
    if (!((_a = s.exception) == null ? void 0 : _a.values) || !o || !z(o.originalException, Error)) return;
    const i = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
    i && (s.exception.values = X(e, t, r, o.originalException, n, s.exception.values, i, 0));
  }
  function X(e, t, n, r, s, o, i, a) {
    if (o.length >= n + 1) return o;
    let c = [
      ...o
    ];
    if (z(r[s], Error)) {
      Fe(i, a);
      const u = e(t, r[s]), d = c.length;
      $e(u, s, d, a), c = X(e, t, n, r[s], s, [
        u,
        ...c
      ], u, d);
    }
    return Array.isArray(r.errors) && r.errors.forEach((u, d) => {
      if (z(u, Error)) {
        Fe(i, a);
        const l = e(t, u), h = c.length;
        $e(l, `errors[${d}]`, h, a), c = X(e, t, n, u, s, [
          l,
          ...c
        ], l, h);
      }
    }), c;
  }
  function Fe(e, t) {
    e.mechanism = {
      handled: true,
      type: "auto.core.linked_errors",
      ...e.mechanism,
      ...e.type === "AggregateError" && {
        is_exception_group: true
      },
      exception_id: t
    };
  }
  function $e(e, t, n, r) {
    e.mechanism = {
      handled: true,
      ...e.mechanism,
      type: "chained",
      source: t,
      exception_id: n,
      parent_id: r
    };
  }
  function Jn(e) {
    const t = "console";
    Je(t, e), Ze(t, Zn);
  }
  function Zn() {
    "console" in x && Pt.forEach(function(e) {
      e in x.console && E(x.console, e, function(t) {
        return _e[e] = t, function(...n) {
          var _a;
          Qe("console", {
            args: n,
            level: e
          }), (_a = _e[e]) == null ? void 0 : _a.apply(x.console, n);
        };
      });
    });
  }
  function Qn(e) {
    return e === "warn" ? "warning" : [
      "fatal",
      "error",
      "warning",
      "log",
      "info",
      "debug"
    ].includes(e) ? e : "log";
  }
  const er = "Dedupe", tr = (() => {
    let e;
    return {
      name: er,
      processEvent(t) {
        if (t.type) return t;
        try {
          if (rr(t, e)) return m && p.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch {
        }
        return e = t;
      }
    };
  }), nr = y(tr);
  function rr(e, t) {
    return t ? !!(sr(e, t) || or(e, t)) : false;
  }
  function sr(e, t) {
    const n = e.message, r = t.message;
    return !(!n && !r || n && !r || !n && r || n !== r || !_t(e, t) || !ht(e, t));
  }
  function or(e, t) {
    const n = Ce(t), r = Ce(e);
    return !(!n || !r || n.type !== r.type || n.value !== r.value || !_t(e, t) || !ht(e, t));
  }
  function ht(e, t) {
    let n = Ee(e), r = Ee(t);
    if (!n && !r) return true;
    if (n && !r || !n && r || (n = n, r = r, r.length !== n.length)) return false;
    for (let s = 0; s < r.length; s++) {
      const o = r[s], i = n[s];
      if (o.filename !== i.filename || o.lineno !== i.lineno || o.colno !== i.colno || o.function !== i.function) return false;
    }
    return true;
  }
  function _t(e, t) {
    let n = e.fingerprint, r = t.fingerprint;
    if (!n && !r) return true;
    if (n && !r || !n && r) return false;
    n = n, r = r;
    try {
      return n.join("") === r.join("");
    } catch {
      return false;
    }
  }
  function Ce(e) {
    var _a, _b;
    return (_b = (_a = e.exception) == null ? void 0 : _a.values) == null ? void 0 : _b[0];
  }
  function Et(e) {
    if (e !== void 0) return e >= 400 && e < 500 ? "warning" : e >= 500 ? "error" : void 0;
  }
  function oe(e, t) {
    const n = ie(e, t), r = {
      type: lr(t),
      value: dr(t)
    };
    return n.length && (r.stacktrace = {
      frames: n
    }), r.type === void 0 && r.value === "" && (r.value = "Unrecoverable error caught"), r;
  }
  function ir(e, t, n, r) {
    var _a;
    const o = (_a = _()) == null ? void 0 : _a.getOptions().normalizeDepth, i = hr(t), a = {
      __serialized__: Ht(t, o)
    };
    if (i) return {
      exception: {
        values: [
          oe(e, i)
        ]
      },
      extra: a
    };
    const c = {
      exception: {
        values: [
          {
            type: ne(t) ? t.constructor.name : r ? "UnhandledRejection" : "Error",
            value: mr(t, {
              isUnhandledRejection: r
            })
          }
        ]
      },
      extra: a
    };
    if (n) {
      const u = ie(e, n);
      u.length && (c.exception.values[0].stacktrace = {
        frames: u
      });
    }
    return c;
  }
  function W(e, t) {
    return {
      exception: {
        values: [
          oe(e, t)
        ]
      }
    };
  }
  function ie(e, t) {
    const n = t.stacktrace || t.stack || "", r = cr(t), s = ur(t);
    try {
      return e(n, r, s);
    } catch {
    }
    return [];
  }
  const ar = /Minified React error #\d+;/i;
  function cr(e) {
    return e && ar.test(e.message) ? 1 : 0;
  }
  function ur(e) {
    return typeof e.framesToPop == "number" ? e.framesToPop : 0;
  }
  function yt(e) {
    return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u" ? e instanceof WebAssembly.Exception : false;
  }
  function lr(e) {
    const t = e == null ? void 0 : e.name;
    return !t && yt(e) ? e.message && Array.isArray(e.message) && e.message.length == 2 ? e.message[0] : "WebAssembly.Exception" : t;
  }
  function dr(e) {
    const t = e == null ? void 0 : e.message;
    return yt(e) ? Array.isArray(e.message) && e.message.length == 2 ? e.message[1] : "wasm exception" : t ? t.error && typeof t.error.message == "string" ? t.error.message : t : "No error message";
  }
  function fr(e, t, n, r) {
    const s = (n == null ? void 0 : n.syntheticException) || void 0, o = ae(e, t, s, r);
    return D(o), o.level = "error", (n == null ? void 0 : n.event_id) && (o.event_id = n.event_id), Q(o);
  }
  function pr(e, t, n = "info", r, s) {
    const o = (r == null ? void 0 : r.syntheticException) || void 0, i = Y(e, t, o, s);
    return i.level = n, (r == null ? void 0 : r.event_id) && (i.event_id = r.event_id), Q(i);
  }
  function ae(e, t, n, r, s) {
    let o;
    if (et(t) && t.error) return W(e, t.error);
    if (ye(t) || Ut(t)) {
      const i = t;
      if ("stack" in t) o = W(e, t);
      else {
        const a = i.name || (ye(i) ? "DOMError" : "DOMException"), c = i.message ? `${a}: ${i.message}` : a;
        o = Y(e, c, n, r), be(o, c);
      }
      return "code" in i && (o.tags = {
        ...o.tags,
        "DOMException.code": `${i.code}`
      }), o;
    }
    return jt(t) ? W(e, t) : q(t) || ne(t) ? (o = ir(e, t, n, s), D(o, {
      synthetic: true
    }), o) : (o = Y(e, t, n, r), be(o, `${t}`), D(o, {
      synthetic: true
    }), o);
  }
  function Y(e, t, n, r) {
    const s = {};
    if (r && n) {
      const o = ie(e, n);
      o.length && (s.exception = {
        values: [
          {
            value: t,
            stacktrace: {
              frames: o
            }
          }
        ]
      }), D(s, {
        synthetic: true
      });
    }
    if (Ve(t)) {
      const { __sentry_template_string__: o, __sentry_template_values__: i } = t;
      return s.logentry = {
        message: o,
        params: i
      }, s;
    }
    return s.message = t, s;
  }
  function mr(e, { isUnhandledRejection: t }) {
    const n = Wt(e), r = t ? "promise rejection" : "exception";
    return et(e) ? `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\`` : ne(e) ? `Event \`${gr(e)}\` (type=${e.type}) captured as ${r}` : `Object captured as ${r} with keys: ${n}`;
  }
  function gr(e) {
    try {
      const t = Object.getPrototypeOf(e);
      return t ? t.constructor.name : void 0;
    } catch {
    }
  }
  function hr(e) {
    for (const t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
      const n = e[t];
      if (n instanceof Error) return n;
    }
  }
  class _r extends kn {
    constructor(t) {
      var _a;
      const n = Er(t), r = g.SENTRY_SDK_SOURCE || qt();
      gt(n, "browser", [
        "browser"
      ], r), ((_a = n._metadata) == null ? void 0 : _a.sdk) && (n._metadata.sdk.settings = {
        infer_ip: n.sendDefaultPii ? "auto" : "never",
        ...n._metadata.sdk.settings
      }), super(n);
      const { sendDefaultPii: s, sendClientReports: o, enableLogs: i, _experiments: a, enableMetrics: c } = this._options, u = c ?? (a == null ? void 0 : a.enableMetrics) ?? true;
      g.document && (o || i || u) && g.document.addEventListener("visibilitychange", () => {
        g.document.visibilityState === "hidden" && (o && this._flushOutcomes(), i && ot(this), u && at(this));
      }), s && this.on("beforeSendSession", Dn);
    }
    eventFromException(t, n) {
      return fr(this._options.stackParser, t, n, this._options.attachStacktrace);
    }
    eventFromMessage(t, n = "info", r) {
      return pr(this._options.stackParser, t, n, r, this._options.attachStacktrace);
    }
    _prepareEvent(t, n, r, s) {
      return t.platform = t.platform || "javascript", super._prepareEvent(t, n, r, s);
    }
  }
  function Er(e) {
    var _a;
    return {
      release: typeof __SENTRY_RELEASE__ == "string" ? __SENTRY_RELEASE__ : (_a = g.SENTRY_RELEASE) == null ? void 0 : _a.id,
      sendClientReports: true,
      parentSpanIsAlwaysRootSpan: true,
      ...e
    };
  }
  const yr = 1e3;
  let Be, V, K;
  function br(e) {
    Je("dom", e), Ze("dom", vr);
  }
  function vr() {
    if (!b.document) return;
    const e = Qe.bind(null, "dom"), t = Pe(e, true);
    b.document.addEventListener("click", t, false), b.document.addEventListener("keypress", t, false), [
      "EventTarget",
      "Node"
    ].forEach((n) => {
      var _a, _b;
      const s = (_a = b[n]) == null ? void 0 : _a.prototype;
      ((_b = s == null ? void 0 : s.hasOwnProperty) == null ? void 0 : _b.call(s, "addEventListener")) && (E(s, "addEventListener", function(o) {
        return function(i, a, c) {
          if (i === "click" || i == "keypress") try {
            const u = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {}, d = u[i] = u[i] || {
              refCount: 0
            };
            if (!d.handler) {
              const l = Pe(e);
              d.handler = l, o.call(this, i, l, c);
            }
            d.refCount++;
          } catch {
          }
          return o.call(this, i, a, c);
        };
      }), E(s, "removeEventListener", function(o) {
        return function(i, a, c) {
          if (i === "click" || i == "keypress") try {
            const u = this.__sentry_instrumentation_handlers__ || {}, d = u[i];
            d && (d.refCount--, d.refCount <= 0 && (o.call(this, i, d.handler, c), d.handler = void 0, delete u[i]), Object.keys(u).length === 0 && delete this.__sentry_instrumentation_handlers__);
          } catch {
          }
          return o.call(this, i, a, c);
        };
      }));
    });
  }
  function Sr(e) {
    if (e.type !== V) return false;
    try {
      if (!e.target || e.target._sentryId !== K) return false;
    } catch {
    }
    return true;
  }
  function Tr(e, t) {
    return e !== "keypress" ? false : (t == null ? void 0 : t.tagName) ? !(t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) : true;
  }
  function Pe(e, t = false) {
    return (n) => {
      if (!n || n._sentryCaptured) return;
      const r = Ir(n);
      if (Tr(n.type, r)) return;
      ve(n, "_sentryCaptured", true), r && !r._sentryId && ve(r, "_sentryId", N());
      const s = n.type === "keypress" ? "input" : n.type;
      Sr(n) || (e({
        event: n,
        name: s,
        global: t
      }), V = n.type, K = r ? r._sentryId : void 0), clearTimeout(Be), Be = b.setTimeout(() => {
        K = void 0, V = void 0;
      }, yr);
    };
  }
  function Ir(e) {
    try {
      return e.target;
    } catch {
      return null;
    }
  }
  const M = {};
  function wr(e) {
    const t = M[e];
    if (t) return t;
    let n = b[e];
    if (zt(n)) return M[e] = n.bind(b);
    const r = b.document;
    if (r && typeof r.createElement == "function") try {
      const s = r.createElement("iframe");
      s.hidden = true, r.head.appendChild(s);
      const o = s.contentWindow;
      (o == null ? void 0 : o[e]) && (n = o[e]), r.head.removeChild(s);
    } catch (s) {
      Gt && p.warn(`Could not create sandbox iframe for ${e} check, bailing to window.${e}: `, s);
    }
    return n && (M[e] = n.bind(b));
  }
  function Or(e) {
    M[e] = void 0;
  }
  const kr = 40;
  function Rr(e, t = wr("fetch")) {
    let n = 0, r = 0;
    async function s(o) {
      const i = o.body.length;
      n += i, r++;
      const a = {
        body: o.body,
        method: "POST",
        referrerPolicy: "strict-origin",
        headers: e.headers,
        keepalive: n <= 6e4 && r < 15,
        ...e.fetchOptions
      };
      try {
        const c = await t(e.url, a);
        return {
          statusCode: c.status,
          headers: {
            "x-sentry-rate-limits": c.headers.get("X-Sentry-Rate-Limits"),
            "retry-after": c.headers.get("Retry-After")
          }
        };
      } catch (c) {
        throw Or("fetch"), c;
      } finally {
        n -= i, r--;
      }
    }
    return Sn(e, s, se(e.bufferSize || kr));
  }
  const xr = 30, Ar = 50;
  function J(e, t, n, r) {
    const s = {
      filename: e,
      function: t === "<anonymous>" ? I : t,
      in_app: true
    };
    return n !== void 0 && (s.lineno = n), r !== void 0 && (s.colno = r), s;
  }
  const Nr = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, Lr = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Mr = /\((\S*)(?::(\d+))(?::(\d+))\)/, Dr = /at (.+?) ?\(data:(.+?),/, Fr = (e) => {
    const t = e.match(Dr);
    if (t) return {
      filename: `<data:${t[2]}>`,
      function: t[1]
    };
    const n = Nr.exec(e);
    if (n) {
      const [, s, o, i] = n;
      return J(s, I, +o, +i);
    }
    const r = Lr.exec(e);
    if (r) {
      if (r[2] && r[2].indexOf("eval") === 0) {
        const a = Mr.exec(r[2]);
        a && (r[2] = a[1], r[3] = a[2], r[4] = a[3]);
      }
      const [o, i] = bt(r[1] || I, r[2]);
      return J(i, o, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
    }
  }, $r = [
    xr,
    Fr
  ], Cr = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, Br = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, Pr = (e) => {
    const t = Cr.exec(e);
    if (t) {
      if (t[3] && t[3].indexOf(" > eval") > -1) {
        const o = Br.exec(t[3]);
        o && (t[1] = t[1] || "eval", t[3] = o[1], t[4] = o[2], t[5] = "");
      }
      let r = t[3], s = t[1] || I;
      return [s, r] = bt(s, r), J(r, s, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
    }
  }, Ur = [
    Ar,
    Pr
  ], jr = [
    $r,
    Ur
  ], Hr = Xt(...jr), bt = (e, t) => {
    const n = e.indexOf("safari-extension") !== -1, r = e.indexOf("safari-web-extension") !== -1;
    return n || r ? [
      e.indexOf("@") !== -1 ? e.split("@")[0] : I,
      n ? `safari-extension:${t}` : `safari-web-extension:${t}`
    ] : [
      e,
      t
    ];
  }, A = 1024, Wr = "Breadcrumbs", qr = ((e = {}) => {
    const t = {
      console: true,
      dom: true,
      fetch: true,
      history: true,
      sentry: true,
      xhr: true,
      ...e
    };
    return {
      name: Wr,
      setup(n) {
        t.console && Jn(Yr(n)), t.dom && br(Xr(n, t.dom)), t.xhr && Yt(Vr(n)), t.fetch && Vt(Kr(n)), t.history && tt(Jr(n)), t.sentry && n.on("beforeSendEvent", Gr(n));
      }
    };
  }), zr = y(qr);
  function Gr(e) {
    return function(n) {
      _() === e && S({
        category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
        event_id: n.event_id,
        level: n.level,
        message: v(n)
      }, {
        event: n
      });
    };
  }
  function Xr(e, t) {
    return function(r) {
      if (_() !== e) return;
      let s, o, i = typeof t == "object" ? t.serializeAttribute : void 0, a = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
      a && a > A && (P && p.warn(`\`dom.maxStringLength\` cannot exceed ${A}, but a value of ${a} was configured. Sentry will use ${A} instead.`), a = A), typeof i == "string" && (i = [
        i
      ]);
      try {
        const u = r.event, d = Zr(u) ? u.target : u;
        s = Jt(d, {
          keyAttrs: i,
          maxStringLength: a
        }), o = Zt(d);
      } catch {
        s = "<unknown>";
      }
      if (s.length === 0) return;
      const c = {
        category: `ui.${r.name}`,
        message: s
      };
      o && (c.data = {
        "ui.component_name": o
      }), S(c, {
        event: r.event,
        name: r.name,
        global: r.global
      });
    };
  }
  function Yr(e) {
    return function(n) {
      if (_() !== e) return;
      const r = {
        category: "console",
        data: {
          arguments: n.args,
          logger: "console"
        },
        level: Qn(n.level),
        message: Se(n.args, " ")
      };
      if (n.level === "assert") if (n.args[0] === false) r.message = `Assertion failed: ${Se(n.args.slice(1), " ") || "console.assert"}`, r.data.arguments = n.args.slice(1);
      else return;
      S(r, {
        input: n.args,
        level: n.level
      });
    };
  }
  function Vr(e) {
    return function(n) {
      if (_() !== e) return;
      const { startTimestamp: r, endTimestamp: s } = n, o = n.xhr[Kt];
      if (!r || !s || !o) return;
      const { method: i, url: a, status_code: c, body: u } = o, d = {
        method: i,
        url: a,
        status_code: c
      }, l = {
        xhr: n.xhr,
        input: u,
        startTimestamp: r,
        endTimestamp: s
      }, h = {
        category: "xhr",
        data: d,
        type: "http",
        level: Et(c)
      };
      e.emit("beforeOutgoingRequestBreadcrumb", h, l), S(h, l);
    };
  }
  function Kr(e) {
    return function(n) {
      if (_() !== e) return;
      const { startTimestamp: r, endTimestamp: s } = n;
      if (s && !(n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST")) if (n.fetchData.method, n.fetchData.url, n.error) {
        const o = n.fetchData, i = {
          data: n.error,
          input: n.args,
          startTimestamp: r,
          endTimestamp: s
        }, a = {
          category: "fetch",
          data: o,
          level: "error",
          type: "http"
        };
        e.emit("beforeOutgoingRequestBreadcrumb", a, i), S(a, i);
      } else {
        const o = n.response, i = {
          ...n.fetchData,
          status_code: o == null ? void 0 : o.status
        };
        n.fetchData.request_body_size, n.fetchData.response_body_size, o == null ? void 0 : o.status;
        const a = {
          input: n.args,
          response: o,
          startTimestamp: r,
          endTimestamp: s
        }, c = {
          category: "fetch",
          data: i,
          type: "http",
          level: Et(i.status_code)
        };
        e.emit("beforeOutgoingRequestBreadcrumb", c, a), S(c, a);
      }
    };
  }
  function Jr(e) {
    return function(n) {
      if (_() !== e) return;
      let r = n.from, s = n.to;
      const o = j(g.location.href);
      let i = r ? j(r) : void 0;
      const a = j(s);
      (i == null ? void 0 : i.path) || (i = o), o.protocol === a.protocol && o.host === a.host && (s = a.relative), o.protocol === i.protocol && o.host === i.host && (r = i.relative), S({
        category: "navigation",
        data: {
          from: r,
          to: s
        }
      });
    };
  }
  function Zr(e) {
    return !!e && !!e.target;
  }
  const Qr = [
    "EventTarget",
    "Window",
    "Node",
    "ApplicationCache",
    "AudioTrackList",
    "BroadcastChannel",
    "ChannelMergerNode",
    "CryptoOperation",
    "EventSource",
    "FileReader",
    "HTMLUnknownElement",
    "IDBDatabase",
    "IDBRequest",
    "IDBTransaction",
    "KeyOperation",
    "MediaController",
    "MessagePort",
    "ModalWindow",
    "Notification",
    "SVGElementInstance",
    "Screen",
    "SharedWorker",
    "TextTrack",
    "TextTrackCue",
    "TextTrackList",
    "WebSocket",
    "WebSocketWorker",
    "Worker",
    "XMLHttpRequest",
    "XMLHttpRequestEventTarget",
    "XMLHttpRequestUpload"
  ], es = "BrowserApiErrors", ts = ((e = {}) => {
    const t = {
      XMLHttpRequest: true,
      eventTarget: true,
      requestAnimationFrame: true,
      setInterval: true,
      setTimeout: true,
      unregisterOriginalCallbacks: false,
      ...e
    };
    return {
      name: es,
      setupOnce() {
        t.setTimeout && E(g, "setTimeout", Ue), t.setInterval && E(g, "setInterval", Ue), t.requestAnimationFrame && E(g, "requestAnimationFrame", rs), t.XMLHttpRequest && "XMLHttpRequest" in g && E(XMLHttpRequest.prototype, "send", ss);
        const n = t.eventTarget;
        n && (Array.isArray(n) ? n : Qr).forEach((s) => os(s, t));
      }
    };
  }), ns = y(ts);
  function Ue(e) {
    return function(...t) {
      const n = t[0];
      return t[0] = O(n, {
        mechanism: {
          handled: false,
          type: `auto.browser.browserapierrors.${w(e)}`
        }
      }), e.apply(this, t);
    };
  }
  function rs(e) {
    return function(t) {
      return e.apply(this, [
        O(t, {
          mechanism: {
            data: {
              handler: w(e)
            },
            handled: false,
            type: "auto.browser.browserapierrors.requestAnimationFrame"
          }
        })
      ]);
    };
  }
  function ss(e) {
    return function(...t) {
      const n = this;
      return [
        "onload",
        "onerror",
        "onprogress",
        "onreadystatechange"
      ].forEach((s) => {
        s in n && typeof n[s] == "function" && E(n, s, function(o) {
          const i = {
            mechanism: {
              data: {
                handler: w(o)
              },
              handled: false,
              type: `auto.browser.browserapierrors.xhr.${s}`
            }
          }, a = Ke(o);
          return a && (i.mechanism.data.handler = w(a)), O(o, i);
        });
      }), e.apply(this, t);
    };
  }
  function os(e, t) {
    var _a, _b;
    const r = (_a = g[e]) == null ? void 0 : _a.prototype;
    ((_b = r == null ? void 0 : r.hasOwnProperty) == null ? void 0 : _b.call(r, "addEventListener")) && (E(r, "addEventListener", function(s) {
      return function(o, i, a) {
        try {
          is(i) && (i.handleEvent = O(i.handleEvent, {
            mechanism: {
              data: {
                handler: w(i),
                target: e
              },
              handled: false,
              type: "auto.browser.browserapierrors.handleEvent"
            }
          }));
        } catch {
        }
        return t.unregisterOriginalCallbacks && as(this, o, i), s.apply(this, [
          o,
          O(i, {
            mechanism: {
              data: {
                handler: w(i),
                target: e
              },
              handled: false,
              type: "auto.browser.browserapierrors.addEventListener"
            }
          }),
          a
        ]);
      };
    }), E(r, "removeEventListener", function(s) {
      return function(o, i, a) {
        try {
          const c = i.__sentry_wrapped__;
          c && s.call(this, o, c, a);
        } catch {
        }
        return s.call(this, o, i, a);
      };
    }));
  }
  function is(e) {
    return typeof e.handleEvent == "function";
  }
  function as(e, t, n) {
    e && typeof e == "object" && "removeEventListener" in e && typeof e.removeEventListener == "function" && e.removeEventListener(t, n);
  }
  const cs = y(() => ({
    name: "BrowserSession",
    setupOnce() {
      if (typeof g.document > "u") {
        P && p.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
        return;
      }
      Te({
        ignoreDuration: true
      }), Ie(), tt(({ from: e, to: t }) => {
        e !== void 0 && e !== t && (Te({
          ignoreDuration: true
        }), Ie());
      });
    }
  })), us = "GlobalHandlers", ls = ((e = {}) => {
    const t = {
      onerror: true,
      onunhandledrejection: true,
      ...e
    };
    return {
      name: us,
      setupOnce() {
        Error.stackTraceLimit = 50;
      },
      setup(n) {
        t.onerror && (fs(n), je("onerror")), t.onunhandledrejection && (ps(n), je("onunhandledrejection"));
      }
    };
  }), ds = y(ls);
  function fs(e) {
    Qt((t) => {
      const { stackParser: n, attachStacktrace: r } = vt();
      if (_() !== e || nt()) return;
      const { msg: s, url: o, line: i, column: a, error: c } = t, u = hs(ae(n, c || s, void 0, r, false), o, i, a);
      u.level = "error", rt(u, {
        originalException: c,
        mechanism: {
          handled: false,
          type: "auto.browser.global_handlers.onerror"
        }
      });
    });
  }
  function ps(e) {
    en((t) => {
      const { stackParser: n, attachStacktrace: r } = vt();
      if (_() !== e || nt()) return;
      const s = ms(t), o = C(s) ? gs(s) : ae(n, s, void 0, r, true);
      o.level = "error", rt(o, {
        originalException: s,
        mechanism: {
          handled: false,
          type: "auto.browser.global_handlers.onunhandledrejection"
        }
      });
    });
  }
  function ms(e) {
    if (C(e)) return e;
    try {
      if ("reason" in e) return e.reason;
      if ("detail" in e && "reason" in e.detail) return e.detail.reason;
    } catch {
    }
    return e;
  }
  function gs(e) {
    return {
      exception: {
        values: [
          {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(e)}`
          }
        ]
      }
    };
  }
  function hs(e, t, n, r) {
    const s = e.exception = e.exception || {}, o = s.values = s.values || [], i = o[0] = o[0] || {}, a = i.stacktrace = i.stacktrace || {}, c = a.frames = a.frames || [], u = r, d = n, l = _s(t) ?? st();
    return c.length === 0 && c.push({
      colno: u,
      filename: l,
      function: I,
      in_app: true,
      lineno: d
    }), e;
  }
  function je(e) {
    P && p.log(`Global Handler attached: ${e}`);
  }
  function vt() {
    var _a;
    return ((_a = _()) == null ? void 0 : _a.getOptions()) || {
      stackParser: () => [],
      attachStacktrace: false
    };
  }
  function _s(e) {
    if (!(!tn(e) || e.length === 0)) {
      if (e.startsWith("data:")) {
        const t = e.match(/^data:([^;]+)/), n = t ? t[1] : "text/javascript", r = e.includes("base64,");
        return `<data:${n}${r ? ",base64" : ""}>`;
      }
      return e;
    }
  }
  const Es = y(() => ({
    name: "HttpContext",
    preprocessEvent(e) {
      var _a;
      if (!g.navigator && !g.location && !g.document) return;
      const t = nn(), n = {
        ...t.headers,
        ...(_a = e.request) == null ? void 0 : _a.headers
      };
      e.request = {
        ...t,
        ...e.request,
        headers: n
      };
    }
  })), ys = "cause", bs = 5, vs = "LinkedErrors", Ss = ((e = {}) => {
    const t = e.limit || bs, n = e.key || ys;
    return {
      name: vs,
      preprocessEvent(r, s, o) {
        const i = o.getOptions();
        Kn(oe, i.stackParser, n, t, r, s);
      }
    };
  }), Ts = y(Ss);
  function Is() {
    return ws() ? (P && te(() => {
    }), true) : false;
  }
  function ws() {
    var _a, _b;
    if (typeof g.window > "u") return false;
    const e = g;
    if (e.nw || !((_b = (_a = e.chrome || e.browser) == null ? void 0 : _a.runtime) == null ? void 0 : _b.id)) return false;
    const n = st(), r = [
      "chrome-extension",
      "moz-extension",
      "ms-browser-extension",
      "safari-web-extension"
    ];
    return !(g === g.top && r.some((o) => n.startsWith(`${o}://`)));
  }
  function St(e) {
    return [
      Hn(),
      Bn(),
      ns(),
      zr(),
      ds(),
      Ts(),
      nr(),
      Es(),
      cs()
    ];
  }
  function Os(e = {}) {
    const t = !e.skipBrowserExtensionCheck && Is();
    let n = e.defaultIntegrations == null ? St() : e.defaultIntegrations;
    const r = {
      ...e,
      enabled: t ? false : e.enabled,
      stackParser: sn(e.stackParser || Hr),
      integrations: rn({
        integrations: e.integrations,
        defaultIntegrations: n
      }),
      transport: e.transport || Rr
    };
    return Ln(_r, r);
  }
  function ks(e) {
    const t = {
      defaultIntegrations: [
        ...St()
      ],
      ...e
    };
    return gt(t, "nuxt", [
      "nuxt",
      "vue"
    ]), Os(t);
  }
  var He = {};
  ks({
    dsn: He.NUXT_SENTRY_DSN || "",
    tracesSampleRate: 0.2,
    enableLogs: true,
    environment: He.NUXT_ENVIRONMENT || "development",
    sendDefaultPii: false,
    debug: false
  });
});
