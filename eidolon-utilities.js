var bf = Object.defineProperty;
var pS = Object.getPrototypeOf;
var yS = Reflect.get;
var vf = (e) => {
  throw TypeError(e);
};
var bS = (e, t, n) => t in e ? bf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var l = (e, t) => bf(e, "name", { value: t, configurable: !0 });
var j = (e, t, n) => bS(e, typeof t != "symbol" ? t + "" : t, n), Tl = (e, t, n) => t.has(e) || vf("Cannot " + n);
var y = (e, t, n) => (Tl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? vf("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), k = (e, t, n, i) => (Tl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), N = (e, t, n) => (Tl(e, t, "access private method"), n);
var Cl = (e, t, n, i) => ({
  set _(r) {
    k(e, t, r, n);
  },
  get _() {
    return y(e, t, i);
  }
}), te = (e, t, n) => yS(pS(e), n, t);
const Jh = "eidolon-utilities";
let Sf = 0;
function vS() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, Jh, "debug"));
  } catch {
    return !1;
  }
}
l(vS, "resolveDebugSetting");
function SS(e) {
  return e ?? globalThis.console;
}
l(SS, "resolveConsole");
function wS(e) {
  return !e || typeof e != "object" ? null : e;
}
l(wS, "normalizeContext");
function ES(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : vS();
}
l(ES, "resolveDebugEnabled");
function TS(e, t = null) {
  const n = [Jh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
l(TS, "formatPrefix");
function Xo(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: s = null
}) {
  const a = SS(s), c = (a == null ? void 0 : a[e]) ?? (a == null ? void 0 : a.log);
  if (typeof c != "function") return;
  const u = [TS(t, n), i], d = wS(r);
  d && u.push(d), o && u.push(o), c.apply(a, u);
}
l(Xo, "write");
function CS(e = "op") {
  return Sf += 1, `${e}-${Date.now().toString(36)}-${Sf.toString(36)}`;
}
l(CS, "createOperationId");
function P(e, {
  consoleRef: t = null,
  debugEnabled: n,
  operationId: i = null
} = {}) {
  function r(s, a = {}) {
    const c = s ? `${e}:${s}` : e;
    return P(c, {
      consoleRef: t,
      debugEnabled: n,
      operationId: i,
      ...a
    });
  }
  l(r, "child");
  function o(s = CS(e || "op")) {
    return P(e, {
      consoleRef: t,
      debugEnabled: n,
      operationId: s
    });
  }
  return l(o, "withOperation"), {
    child: r,
    withOperation: o,
    get operationId() {
      return i;
    },
    debug(s, a) {
      ES(n) && Xo("debug", { namespace: e, operationId: i, message: s, context: a, consoleRef: t });
    },
    info(s, a) {
      Xo("info", { namespace: e, operationId: i, message: s, context: a, consoleRef: t });
    },
    warn(s, a) {
      Xo("warn", { namespace: e, operationId: i, message: s, context: a, consoleRef: t });
    },
    error(s, a, c) {
      const u = a instanceof Error;
      Xo("error", {
        namespace: e,
        operationId: i,
        message: s,
        context: u ? c : a,
        error: u ? a : null,
        consoleRef: t
      });
    },
    event(s, a = {}, c = "debug") {
      const u = `event:${s}`;
      c === "debug" ? this.debug(u, a) : c === "warn" ? this.warn(u, a) : c === "error" ? this.error(u, a) : this.info(u, a);
    }
  };
}
l(P, "createLogger");
const wf = Symbol.for("eidolon-utilities.region-movement-geometry.14.367"), LS = P("compat.region-movement");
function IS({
  version: e = ((i) => (i = globalThis.game) == null ? void 0 : i.version)(),
  regionClass: t = ((o) => (o = ((r) => (r = globalThis.CONFIG) == null ? void 0 : r.Region)()) == null ? void 0 : o.documentClass)(),
  logger: n = LS
} = {}) {
  if (e !== "14.367") return !1;
  const s = t == null ? void 0 : t.prototype;
  if (!s || typeof s.segmentizeMovementPath != "function" || !("polygonTree" in s))
    return n.warn("Region movement compatibility unavailable: core contract missing.", { version: e }), !1;
  if (Object.hasOwn(s, wf)) return !0;
  const a = s.segmentizeMovementPath;
  return s.segmentizeMovementPath = /* @__PURE__ */ l(function(u, d, ...f) {
    return u.length > 1 && d.length > 0 && this.polygonTree, a.call(this, u, d, ...f);
  }, "segmentizeWithPreparedGeometry"), Object.defineProperty(s, wf, { value: { original: a } }), n.info("Region movement geometry compatibility installed.", { version: e }), !0;
}
l(IS, "installRegionMovementGeometryCompatibility");
function oe(e, { logger: t = null } = {}) {
  let n = !1;
  return {
    get registered() {
      return n;
    },
    run(i) {
      var r, o;
      return n ? ((r = t == null ? void 0 : t.debug) == null || r.call(t, "Hook registration skipped; already registered.", { name: e }), !1) : (n = !0, i(), (o = t == null ? void 0 : t.debug) == null || o.call(t, "Hook registration completed.", { name: e }), !0);
    }
  };
}
l(oe, "createHookRegistrationGuard");
const kS = P("runtime-compat"), AS = oe("runtime-compat", { logger: kS });
AS.run(() => {
  Hooks.once("init", () => IS());
});
const x = "eidolon-utilities", Is = "timeTriggerActive", rc = "timeTriggerHideWindow", oc = "timeTriggerShowPlayerWindow", qu = "timeTriggerAllowRealTime", Xh = "timeTriggers", ds = "timeTriggerHistory", sc = "debug", ac = "timeFormat", lc = "manageTime", cc = "secondsPerRound", le = "12h", Se = "24h", OS = [-30, -15, -5, 5, 15, 30], Bi = 1440 * 60, ks = "playSound", Ho = 6, MS = P("time-triggers.setting-change-channel");
function za({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ l((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ l((r, o) => MS.error(r, o), "onError")
}) {
  const r = /* @__PURE__ */ new Set();
  let o = t(e);
  function s(u) {
    o = t(u);
    for (const d of r)
      c(d);
  }
  l(s, "notify");
  function a(u) {
    return typeof u != "function" ? () => {
    } : (r.add(u), c(u), () => {
      r.delete(u);
    });
  }
  l(a, "subscribe");
  function c(u) {
    try {
      u(o);
    } catch (d) {
      i(n, d);
    }
  }
  return l(c, "callHandler"), {
    notify: s,
    subscribe: a,
    get value() {
      return o;
    }
  };
}
l(za, "createSettingChangeChannel");
function C(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
l(C, "localize$1");
function Nt(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
l(Nt, "escapeHtml$1");
function Re(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
l(Re, "duplicateData");
function NS() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
l(NS, "generateTriggerId");
function Qh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
l(Qh, "parseTriggerTimeToSeconds");
function Mr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
l(Mr, "getActiveScene");
function Me(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
l(Me, "getSceneFromApplication");
function we(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
l(we, "hasSceneDocument");
let Ef = !1;
const qo = P("time-triggers.settings");
function xS(e) {
  return e === Se ? Se : le;
}
l(xS, "normalizeTimeFormatValue");
function Zh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Ho : t;
}
l(Zh, "normalizeSecondsPerRoundValue");
const ju = za({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${x} | Debug change handler failed`
}), eg = za({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${x} | Manage time change handler failed`
}), tg = za({
  defaultValue: Ho,
  normalize: Zh,
  errorMessage: `${x} | Seconds-per-round change handler failed`
}), ng = za({
  defaultValue: le,
  normalize: xS,
  errorMessage: `${x} | Time format change handler failed`
});
function fs(e) {
  ju.notify(e);
}
l(fs, "notifyDebugChange");
function Ll(e) {
  eg.notify(e);
}
l(Ll, "notifyManageTimeChange");
function Il(e) {
  tg.notify(e);
}
l(Il, "notifySecondsPerRoundChange");
function kl(e) {
  ng.notify(e);
}
l(kl, "notifyTimeFormatChange");
function _S() {
  var t;
  if (Ef) return;
  if (Ef = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    qo.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(x, sc, {
    name: C("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: C(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : fs
  }), e && game.settings.registerChange(x, sc, fs), fs(Uu()), game.settings.register(x, lc, {
    name: C("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: C(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Ll
  }), e && game.settings.registerChange(x, lc, Ll), Ll(PS()), game.settings.register(x, cc, {
    name: C(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingName",
      "Seconds Per Combat Round"
    ),
    hint: C(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingHint",
      "Amount of world seconds to add whenever a combat round ends while time management is active."
    ),
    scope: "world",
    config: !0,
    type: Number,
    default: Ho,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : Il
  }), e && game.settings.registerChange(
    x,
    cc,
    Il
  ), Il(DS()), game.settings.register(x, ac, {
    name: C("EIDOLON.TimeTrigger.TimeFormatSettingName", "Trigger Time Format"),
    hint: C(
      "EIDOLON.TimeTrigger.TimeFormatSettingHint",
      "Control whether trigger times use a 12-hour or 24-hour clock."
    ),
    scope: "world",
    config: !0,
    type: String,
    choices: {
      [le]: C(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice12Hour",
        "12-hour (e.g. 2:30 PM)"
      ),
      [Se]: C(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice24Hour",
        "24-hour (e.g. 14:30)"
      )
    },
    default: le,
    onChange: e ? void 0 : kl
  }), e && game.settings.registerChange(x, ac, kl), kl(yr());
}
l(_S, "registerTimeTriggerSettings");
function Uu() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(x, sc);
  } catch (t) {
    qo.error("Failed to read debug setting.", t);
  }
  return !1;
}
l(Uu, "getDebugSetting");
function $S() {
  return fs(Uu()), ju.value;
}
l($S, "refreshDebugSettingCache");
function PS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(x, lc);
  } catch (t) {
    qo.error("Failed to read manage time setting.", t);
  }
  return !1;
}
l(PS, "getManageTimeSetting");
function yr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(x, ac) === Se ? Se : le;
  } catch (t) {
    qo.error("Failed to read time format setting.", t);
  }
  return le;
}
l(yr, "getTimeFormatSetting");
function DS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(x, cc);
      return Zh(t);
    }
  } catch (t) {
    qo.error("Failed to read seconds-per-round setting.", t);
  }
  return Ho;
}
l(DS, "getSecondsPerRoundSetting");
function FS(e) {
  return ju.subscribe(e);
}
l(FS, "onDebugSettingChange");
function ig(e) {
  return eg.subscribe(e);
}
l(ig, "onManageTimeSettingChange");
function Wu(e) {
  return ng.subscribe(e);
}
l(Wu, "onTimeFormatSettingChange");
function RS(e) {
  return tg.subscribe(e);
}
l(RS, "onSecondsPerRoundSettingChange");
let jo = !1, uc = !1;
const Vu = P("time-triggers", { debugEnabled: /* @__PURE__ */ l(() => jo, "debugEnabled") });
function dc(e) {
  jo = !!e;
}
l(dc, "updateDebugState");
function rg() {
  uc || (uc = !0, dc(Uu()), FS((e) => {
    dc(e), Vu.info(`Debug ${jo ? "enabled" : "disabled"}.`);
  }));
}
l(rg, "ensureInitialized");
function Gu() {
  return uc || rg(), jo;
}
l(Gu, "shouldLog");
function BS() {
  rg();
}
l(BS, "initializeDebug");
function HS() {
  return dc($S()), jo;
}
l(HS, "syncDebugState");
function $(...e) {
  if (!Gu()) return;
  const [t = "", n = null] = e;
  Vu.debug(t, n);
}
l($, "debugLog");
function br(...e) {
  if (!Gu()) return;
  const [t = "", n = null] = e;
  Vu.debug(t, n);
}
l(br, "debugGroup");
function vr() {
  Gu();
}
l(vr, "debugGroupEnd");
var Rh;
const { ApplicationV2: Be, HandlebarsApplicationMixin: He } = ((Rh = foundry.applications) == null ? void 0 : Rh.api) ?? {};
if (!Be || !He)
  throw new Error(
    `${x} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function Ka(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : null;
  return !Number.isInteger(i) || !Number.isInteger(r) || i < 0 || i > 23 || r < 0 || r > 59 || o !== null && (!Number.isInteger(o) || o < 0 || o > 59) ? null : {
    hours: i,
    minutes: r,
    seconds: o
  };
}
l(Ka, "parseCanonicalTimeString");
function xt({ hours: e, minutes: t, seconds: n }) {
  if (!Number.isInteger(e) || !Number.isInteger(t) || e < 0 || e > 23 || t < 0 || t > 59) return null;
  const i = String(e).padStart(2, "0"), r = String(t).padStart(2, "0");
  if (Number.isInteger(n)) {
    if (n < 0 || n > 59) return null;
    const o = String(n).padStart(2, "0");
    return `${i}:${r}:${o}`;
  }
  return `${i}:${r}`;
}
l(xt, "formatCanonicalTime");
const kn = "AM", pi = "PM";
function fc(e) {
  return e === kn ? C("EIDOLON.TimeTrigger.TimePeriodAM", kn) : C("EIDOLON.TimeTrigger.TimePeriodPM", pi);
}
l(fc, "getPeriodLabel");
function qS() {
  return [
    {
      value: kn,
      label: fc(kn)
    },
    {
      value: pi,
      label: fc(pi)
    }
  ];
}
l(qS, "getPeriodOptions");
function jS(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, s = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const a = t ?? yr();
  return Ya(
    {
      hours: n,
      minutes: i,
      seconds: s
    },
    a
  );
}
l(jS, "formatTimeComponentsForDisplay");
function og(e, { format: t } = {}) {
  const n = Ka(e);
  if (!n) return "";
  const i = t ?? yr();
  return Ya(n, i);
}
l(og, "formatTriggerTimeForDisplay");
function Ya(e, t = le) {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === Se) {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const s = n >= 12 ? pi : kn, a = n % 12 === 0 ? 12 : n % 12, c = String(a), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = fc(s);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
l(Ya, "formatTimeParts");
function sg(e, t = yr()) {
  const n = Ka(e);
  if (t === Se)
    return {
      format: t,
      canonical: n ? xt(n) ?? "" : "",
      hour: n ? String(n.hours).padStart(2, "0") : "",
      minute: n ? String(n.minutes).padStart(2, "0") : ""
    };
  if (!n)
    return {
      format: t,
      canonical: "",
      hour: "",
      minute: "",
      period: kn
    };
  const i = n.hours >= 12 ? pi : kn, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: xt(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
l(sg, "getTimeFormValues");
function US({ hour: e, minute: t, period: n, time: i }, r = yr()) {
  return r === Se ? WS({ hour: e, minute: t, time: i }) : VS({ hour: e, minute: t, period: n });
}
l(US, "normalizeFormTimeInput");
function WS({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Ka(o);
    return c ? { canonical: xt(c) ?? "", error: null } : {
      canonical: "",
      error: C(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    };
  }
  if (!i || !r)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.")
    };
  const s = Number(i), a = Number(r);
  return !Number.isInteger(s) || s < 0 || s > 23 ? {
    canonical: "",
    error: C(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : !Number.isInteger(a) || a < 0 || a > 59 ? {
    canonical: "",
    error: C(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : {
    canonical: xt({ hours: s, minutes: a }) ?? "",
    error: null
  };
}
l(WS, "normalize24HourFormInput");
function VS({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== kn && o !== pi)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  const s = Number(i), a = Number(r);
  if (!Number.isInteger(s) || s < 1 || s > 12)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  if (!Number.isInteger(a) || a < 0 || a > 59)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  const c = s % 12, u = o === pi ? c + 12 : c;
  return {
    canonical: xt({ hours: u, minutes: a }) ?? "",
    error: null
  };
}
l(VS, "normalize12HourFormInput");
function zu() {
  return yr();
}
l(zu, "getConfiguredTimeFormat");
function GS({
  components: e = {},
  worldTime: t,
  timeFormat: n,
  showControls: i,
  manageTimeEnabled: r,
  sceneAllowsRealTime: o,
  isGM: s,
  isEditingTime: a,
  editValue: c,
  localizeFn: u = C
} = {}) {
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? jS(e, { format: n }) : null) ?? zS(t, n), h = n === Se, m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", p = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", v = OS.map((I) => ({
    minutes: I,
    label: I > 0 ? `+${I}` : `${I}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), w = u(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  ), S = u(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  return {
    formattedTime: f,
    deltas: v,
    manageTimeEnabled: !!r,
    sceneAllowsRealTime: !!o,
    realTimeButtonLabel: r ? o ? w : b : S,
    isGM: !!s,
    showControls: !!i,
    editHint: g,
    editLabel: p,
    editPlaceholder: m,
    timeFormat: n,
    is24Hour: h,
    isEditingTime: !!a,
    editValue: a ? c ?? "" : ""
  };
}
l(GS, "buildTimeTriggerWindowContext");
function zS(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), s = i % 60;
  return Ya({ hours: r, minutes: o, seconds: s }, t);
}
l(zS, "formatFallbackTime");
function ag({ localizeFn: e = C } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = Tf(t), s = Tf(n), a = `${o}|${s}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: a
  };
}
l(ag, "getPeriodMatchData");
function KS({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, s = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? xt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: s && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
l(KS, "getCurrentCanonicalTime");
function YS(e, { timeFormat: t, localizeFn: n = C } = {}) {
  if (!e) return "";
  if (t === Se)
    return e;
  const i = Ka(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), s = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const a = Number.isFinite(s), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = a ? `:${String(s).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = ag({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
l(YS, "getInitialTimeEditValue");
function JS(e, { localizeFn: t = C } = {}) {
  const n = t(
    "EIDOLON.TimeTrigger.EditTimeInvalid",
    "Enter a valid time like 14:30 or 2:30 PM."
  );
  if (typeof e != "string")
    return { error: n };
  const i = e.trim();
  if (!i)
    return { error: n };
  const r = i.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (r)
    return XS(r, n);
  const { amLower: o, pmLower: s, periodPattern: a } = ag({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${a})$`,
      "i"
    )
  );
  if (c)
    return QS(c, { amLower: o, pmLower: s, fallbackError: n });
  const u = Qh(i);
  if (u !== null) {
    const d = Math.floor(u / 3600), f = Math.floor(u % 3600 / 60), h = u % 60, m = h !== 0;
    return {
      canonical: xt({
        hours: d,
        minutes: f,
        seconds: m ? h : void 0
      }),
      seconds: u,
      includeSeconds: m,
      error: null
    };
  }
  return { error: n };
}
l(JS, "parseEditableTime");
function XS(e, t) {
  const n = Number(e[1]), i = Number(e[2]), r = e[3] !== void 0 ? Number(e[3]) : void 0;
  if (Number.isInteger(n) && n >= 0 && n <= 23 && Number.isInteger(i) && i >= 0 && i <= 59 && (r === void 0 || Number.isInteger(r) && r >= 0 && r <= 59)) {
    const o = n * 3600 + i * 60 + (r ?? 0);
    return {
      canonical: xt({ hours: n, minutes: i, seconds: r }),
      seconds: o,
      includeSeconds: r !== void 0,
      error: null
    };
  }
  return { error: t };
}
l(XS, "parseCanonicalEditMatch");
function QS(e, { amLower: t, pmLower: n, fallbackError: i }) {
  var u;
  let r = Number(e[1]);
  const o = Number(e[2]), s = e[3] !== void 0 ? Number(e[3]) : void 0, a = e[4] ?? "", c = typeof a == "string" ? ((u = a.toLocaleLowerCase) == null ? void 0 : u.call(a)) ?? a.toLowerCase() : "";
  if (Number.isInteger(r) && r >= 1 && r <= 12 && Number.isInteger(o) && o >= 0 && o <= 59 && (s === void 0 || Number.isInteger(s) && s >= 0 && s <= 59) && (c === t || c === n || c === "am" || c === "pm")) {
    r %= 12, (c === n || c === "pm") && (r += 12);
    const f = r * 3600 + o * 60 + (s ?? 0);
    return {
      canonical: xt({ hours: r, minutes: o, seconds: s }),
      seconds: f,
      includeSeconds: s !== void 0,
      error: null
    };
  }
  return { error: i };
}
l(QS, "parsePeriodEditMatch");
function Tf(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
l(Tf, "escapeForRegex");
async function ZS({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: s = null,
  localizeFn: a = C,
  logger: c = console,
  debug: u = $
} = {}) {
  var w, S, E, I;
  if (typeof n != "number" || !Number.isFinite(n))
    return (w = o == null ? void 0 : o.error) == null || w.call(
      o,
      a(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Bi)
    return (S = o == null ? void 0 : o.error) == null || S.call(
      o,
      a(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / Bi) * Bi + e - n;
  if (!Number.isFinite(m) || m === 0)
    return !0;
  const g = Math.floor(e / 3600), p = Math.floor(e % 3600 / 60), v = e % 60, b = xt({
    hours: g,
    minutes: p,
    seconds: t ? v : void 0
  });
  try {
    u("Updating world time directly", {
      sceneId: i,
      targetCanonical: b ?? null,
      diff: m
    }), await r(m);
    const T = s ?? zu(), L = Ya(
      {
        hours: g,
        minutes: p,
        seconds: t ? v : null
      },
      T
    );
    (E = o == null ? void 0 : o.info) == null || E.call(
      o,
      a(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (T) {
    return c.error(`${x} | Failed to set world time`, T), (I = o == null ? void 0 : o.error) == null || I.call(
      o,
      a(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
l(ZS, "applyTargetTimeSeconds");
function ew(e, { debug: t = $ } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(x, qu);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
l(ew, "readSceneRealTimeFlag");
async function tw({
  scene: e,
  currentAllowsRealTime: t,
  manageTimeEnabled: n,
  notifications: i = ((s) => (s = globalThis.ui) == null ? void 0 : s.notifications)(),
  localizeFn: r = C,
  logger: o = console
} = {}) {
  var u, d, f, h;
  const a = !!t;
  if (!n)
    return (u = i == null ? void 0 : i.error) == null || u.call(
      i,
      r(
        "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
        "Enable Manage Time in module settings to allow automatic real-time flow."
      )
    ), {
      sceneAllowsRealTime: a,
      shouldRender: !1,
      success: !1
    };
  if (!e || typeof e.setFlag != "function")
    return (d = i == null ? void 0 : i.error) == null || d.call(
      i,
      r(
        "EIDOLON.TimeTrigger.SceneUnavailable",
        "The active scene is unavailable. Try again after reloading the world."
      )
    ), {
      sceneAllowsRealTime: a,
      shouldRender: !1,
      success: !1
    };
  const c = !a;
  try {
    await e.setFlag(x, qu, c);
    const m = c ? r(
      "EIDOLON.TimeTrigger.SceneRealTimeEnabled",
      "Automatic real-time flow enabled for this scene."
    ) : r(
      "EIDOLON.TimeTrigger.SceneRealTimeDisabled",
      "Automatic real-time flow disabled for this scene."
    );
    return (f = i == null ? void 0 : i.info) == null || f.call(i, m), {
      sceneAllowsRealTime: c,
      shouldRender: !0,
      success: !0
    };
  } catch (m) {
    return o.error(`${x} | Failed to toggle scene real-time flow`, m), (h = i == null ? void 0 : i.error) == null || h.call(
      i,
      r(
        "EIDOLON.TimeTrigger.SceneRealTimeToggleError",
        "Failed to update the scene's real-time flow setting."
      )
    ), {
      sceneAllowsRealTime: a,
      shouldRender: !0,
      success: !1
    };
  }
}
l(tw, "toggleSceneRealTime");
function nw({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ l(() => {
    var b, w;
    return !!((w = (b = globalThis.game) == null ? void 0 : b.user) != null && w.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ l(() => {
    var b, w;
    return (w = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : w.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ l(() => {
    var b, w;
    return (w = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : w.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ l((b) => {
    var w, S, E;
    return (E = (S = (w = globalThis.game) == null ? void 0 : w.time) == null ? void 0 : S.advance) == null ? void 0 : E.call(S, b);
  }, "advanceWorldTime"),
  getTimeFormat: s = zu,
  render: a = /* @__PURE__ */ l(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ l(() => !1, "isRendered"),
  notifications: u = ((v) => (v = globalThis.ui) == null ? void 0 : v.notifications)(),
  logger: d = console,
  debug: f = $,
  localizeFn: h = C,
  readSceneRealTime: m = ew,
  toggleRealTime: g = tw,
  applyTargetSeconds: p = ZS
} = {}) {
  const b = {
    isEditingTime: !1,
    editValue: "",
    commitTimeInProgress: !1,
    suppressBlurCommit: !1,
    manageTimeEnabled: !1,
    sceneAllowsRealTime: m(e)
  };
  function w() {
    return {
      isEditingTime: b.isEditingTime,
      editValue: b.editValue,
      manageTimeEnabled: b.manageTimeEnabled,
      sceneAllowsRealTime: b.sceneAllowsRealTime,
      suppressBlurCommit: b.suppressBlurCommit,
      commitTimeInProgress: b.commitTimeInProgress
    };
  }
  l(w, "getSnapshot");
  function S() {
    a({ force: !0 });
  }
  l(S, "requestRender");
  function E() {
    const I = KS({
      worldTime: i(),
      components: r()
    });
    return YS(I, {
      timeFormat: s(),
      localizeFn: h
    });
  }
  return l(E, "getInitialEditValue"), {
    getSnapshot: w,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(I) {
      var L, A;
      const T = I * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: I, seconds: T }), !n())
        return (L = u == null ? void 0 : u.warn) == null || L.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(T), !0;
      } catch (M) {
        return d.error(`${x} | Failed to advance time`, M), (A = u == null ? void 0 : u.error) == null || A.call(
          u,
          h("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        ), f("Failed to advance time from window", {
          sceneId: (e == null ? void 0 : e.id) ?? null,
          minutes: I,
          message: (M == null ? void 0 : M.message) ?? String(M)
        }), !1;
      }
    },
    enterTimeEditMode() {
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = E(), S(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, S();
    },
    async commitTimeInput(I) {
      var A;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const T = typeof I == "string" ? I.trim() : "";
      if (!T)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, S(), b.commitTimeInProgress = !1, !0;
      const L = JS(T, { localizeFn: h });
      if (L.error)
        return (A = u == null ? void 0 : u.error) == null || A.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = T, S(), b.commitTimeInProgress = !1, !1;
      try {
        const M = await p({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: s()
        });
        return M ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = T, S(), M;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(I) {
      const T = !!I;
      return b.manageTimeEnabled === T ? !1 : (b.manageTimeEnabled = T, c() && S(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const I = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = I.sceneAllowsRealTime, I.shouldRender && S(), I.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = E()), S(), !0) : !1;
    }
  };
}
l(nw, "createTimeTriggerWindowController");
function iw({
  element: e,
  showControls: t,
  onDeltaClick: n,
  onTimeDoubleClick: i,
  onTimeInputKeydown: r,
  onTimeInputBlur: o,
  onRealTimeToggleClick: s
}) {
  if (!e || !t) return { deltaButtonCount: 0 };
  const a = Array.from(e.querySelectorAll("[data-delta]"));
  for (const f of a)
    f.addEventListener("click", n);
  const c = e.querySelector('.time-trigger-window__time-value[data-editable="true"]');
  c && c.addEventListener("dblclick", i, { once: !1 });
  const u = e.querySelector(".time-trigger-window__time-input");
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), rw(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", s), { deltaButtonCount: a.length };
}
l(iw, "bindTimeTriggerWindowInteractions");
function rw(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
l(rw, "focusTimeInput");
const Cf = P("time-triggers.window");
var Un, Wn, ma, ha, Qe, ow, lg, hc, ga, pa, ya, ba, va, cg, ug;
const Hn = class Hn extends He(Be) {
  constructor(n = {}) {
    var s;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    O(this, Qe);
    O(this, Un, null);
    O(this, Wn, null);
    O(this, ma, /* @__PURE__ */ l((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && ($("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    O(this, ha, /* @__PURE__ */ l((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    O(this, ga, /* @__PURE__ */ l((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          N(this, Qe, hc).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), N(this, Qe, lg).call(this));
    }, "#onTimeInputKeydown"));
    O(this, pa, /* @__PURE__ */ l((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      N(this, Qe, hc).call(this, o);
    }, "#onTimeInputBlur"));
    O(this, ya, /* @__PURE__ */ l((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    O(this, ba, /* @__PURE__ */ l(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    O(this, va, /* @__PURE__ */ l(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.controller = nw({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ l((a) => this.render(a), "render"),
      isRendered: /* @__PURE__ */ l(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), k(this, Un, Wu(y(this, va))), k(this, Wn, ig(y(this, ya)));
  }
  async _prepareContext() {
    var r, o, s;
    const n = zu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return GS({
      components: ((r = game.time) == null ? void 0 : r.components) ?? {},
      worldTime: (o = game.time) == null ? void 0 : o.worldTime,
      timeFormat: n,
      showControls: this.showControls,
      manageTimeEnabled: i.manageTimeEnabled,
      sceneAllowsRealTime: i.sceneAllowsRealTime,
      isGM: ((s = game.user) == null ? void 0 : s.isGM) ?? !1,
      isEditingTime: i.isEditingTime,
      editValue: i.editValue
    });
  }
  async close(n = {}) {
    var r, o;
    if (!n.force)
      return (this.rendered ?? this.isRendered ?? !1) || ($("TimeTriggerWindow close request rerendering", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null
      }), this.render({ force: !0 })), this;
    $("Closing time trigger window", { sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null, force: !0 });
    const i = await super.close(n);
    return N(this, Qe, cg).call(this), N(this, Qe, ug).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = iw({
      element: r,
      showControls: this.showControls,
      onDeltaClick: y(this, ma),
      onTimeDoubleClick: y(this, ha),
      onTimeInputKeydown: y(this, ga),
      onTimeInputBlur: y(this, pa),
      onRealTimeToggleClick: y(this, ba)
    });
    this.showControls && $("Binding time trigger interactions", {
      sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
Un = new WeakMap(), Wn = new WeakMap(), ma = new WeakMap(), ha = new WeakMap(), Qe = new WeakSet(), ow = /* @__PURE__ */ l(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), lg = /* @__PURE__ */ l(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), hc = /* @__PURE__ */ l(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), ga = new WeakMap(), pa = new WeakMap(), ya = new WeakMap(), ba = new WeakMap(), va = new WeakMap(), cg = /* @__PURE__ */ l(function() {
  if (typeof y(this, Un) == "function")
    try {
      y(this, Un).call(this);
    } catch (n) {
      Cf.error("Failed to dispose time format subscription.", n);
    }
  k(this, Un, null);
}, "#disposeTimeFormatSubscription"), ug = /* @__PURE__ */ l(function() {
  if (typeof y(this, Wn) == "function")
    try {
      y(this, Wn).call(this);
    } catch (n) {
      Cf.error("Failed to dispose manage time subscription.", n);
    }
  k(this, Wn, null);
}, "#disposeManageTimeSubscription"), l(Hn, "TimeTriggerWindow"), j(Hn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Hn, Hn, "DEFAULT_OPTIONS"),
  {
    id: `${x}-time-trigger`,
    window: {
      title: C("EIDOLON.TimeTrigger.Title", "Time Trigger"),
      resizable: !1
    },
    position: {
      width: "auto",
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Hn, "PARTS", {
  content: {
    template: `modules/${x}/templates/time-trigger.html`
  }
});
let mc = Hn;
function wi(e, t = {}) {
  if (typeof e != "function")
    throw new TypeError("createApplicationFactory requires a constructor function.");
  const n = /* @__PURE__ */ l(function(r = {}) {
    const o = foundry.utils.mergeObject(
      t ?? {},
      r ?? {},
      { inplace: !1 }
    );
    return new e(o);
  }, "applicationFactory");
  return n.__eidolonFactorySignature = "options", n.__eidolonFactoryTarget = e, n;
}
l(wi, "createApplicationFactory");
const As = /* @__PURE__ */ new Map(), Lf = /* @__PURE__ */ new Set(), Ku = P("time-triggers.actions");
function sw(e) {
  if (!(e != null && e.id))
    throw new Error(`${x} | Action definitions require an id.`);
  if (As.has(e.id))
    throw new Error(`${x} | Duplicate time trigger action id: ${e.id}`);
  As.set(e.id, {
    ...e
  }), $("Registered time trigger action", { actionId: e.id });
}
l(sw, "registerAction");
function Uo(e) {
  return As.get(e) ?? null;
}
l(Uo, "getAction");
function aw(e) {
  const t = Uo(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
l(aw, "getActionLabel");
function lw() {
  return Array.from(As.values());
}
l(lw, "listActions");
async function dg(e, t) {
  var i, r;
  const n = Uo(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = C(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Ku.warn("Unknown time trigger action.", { trigger: t }), $("Encountered unknown time trigger action", {
      triggerId: (t == null ? void 0 : t.id) ?? null,
      actionId: (t == null ? void 0 : t.action) ?? null
    });
    return;
  }
  $("Executing action handler", {
    actionId: n.id,
    triggerId: (t == null ? void 0 : t.id) ?? null,
    sceneId: (e == null ? void 0 : e.id) ?? null
  }), await n.execute({ scene: e, trigger: t });
}
l(dg, "executeTriggerAction");
function cw(e) {
  const t = Uo(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Nt, localize: C }) ?? [];
}
l(cw, "buildActionSummaryParts");
function uw(e) {
  const t = Uo(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Nt, localize: C }) ?? "";
}
l(uw, "buildActionFormSection");
function dw(e, t) {
  const n = Uo(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
l(dw, "applyActionFormData");
function fw(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (Lf.has(i)) return;
  Lf.add(i);
  const r = C(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), Ku.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
l(fw, "warnMissingTriggerData");
async function mw({ scene: e, trigger: t }) {
  var o, s, a, c, u;
  const n = (a = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : a.call(s);
  if (!n) {
    fw(e, t, "missing-audio-path");
    return;
  }
  const i = {
    src: n,
    autoplay: !0,
    loop: !1
  }, r = (() => {
    var d, f, h, m, g;
    return typeof ((f = (d = foundry == null ? void 0 : foundry.audio) == null ? void 0 : d.AudioHelper) == null ? void 0 : f.play) == "function" ? foundry.audio.AudioHelper.play(i, !0) : typeof ((m = (h = game == null ? void 0 : game.audio) == null ? void 0 : h.constructor) == null ? void 0 : m.play) == "function" ? game.audio.constructor.play(i, !0) : typeof ((g = game == null ? void 0 : game.audio) == null ? void 0 : g.play) == "function" ? game.audio.play(i, !0) : null;
  })();
  if (!r) {
    Ku.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
      c,
      C(
        "EIDOLON.TimeTrigger.AudioHelperUnavailable",
        "Unable to play audio for a time trigger because the Foundry audio helper is unavailable."
      )
    );
    return;
  }
  await r;
}
l(mw, "executePlaySoundAction");
sw({
  id: ks,
  label: /* @__PURE__ */ l(() => C("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: mw,
  buildSummaryParts: /* @__PURE__ */ l(({ trigger: e, escapeHtml: t, localize: n }) => {
    var r;
    return (r = e == null ? void 0 : e.data) != null && r.path ? [`${t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File"))}: ${t(e.data.path)}`] : [];
  }, "buildSummaryParts"),
  buildFormContent: /* @__PURE__ */ l(({ trigger: e, escapeHtml: t, localize: n }) => {
    var a;
    const i = t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File")), r = t(
      n("EIDOLON.TimeTrigger.TriggerChooseFile", "Select File")
    ), o = t(
      n(
        "EIDOLON.TimeTrigger.TriggerSoundNotes",
        "Select or upload the audio file that should play when this trigger fires."
      )
    ), s = t(((a = e == null ? void 0 : e.data) == null ? void 0 : a.path) ?? "");
    return `
      <label>${i}</label>
      <div class="form-fields">
        <input type="text" name="playSoundPath" value="${s}" data-dtype="String">
        <button
          type="button"
          class="file-picker icon-only"
          data-action-file-picker
          data-type="audio"
          data-target="playSoundPath"
          aria-label="${r}"
          title="${r}"
        >
          <i class="fa-solid fa-folder-open" aria-hidden="true"></i>
        </button>
      </div>
      <p class="hint">${o}</p>
    `;
  }, "buildFormContent"),
  prepareFormData: /* @__PURE__ */ l(({ trigger: e, formData: t }) => {
    var n, i;
    e.data.path = ((i = (n = t.playSoundPath) == null ? void 0 : n.trim) == null ? void 0 : i.call(n)) ?? "";
  }, "prepareFormData")
});
const hw = P("time-triggers.storage");
function Sr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, x, Xh);
  if (!t) return [];
  const n = Re(t), i = Array.isArray(n) ? n : [];
  return $("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
l(Sr, "getTimeTriggers");
async function fg(e, t) {
  e != null && e.setFlag && ($("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(x, Xh, t));
}
l(fg, "setTimeTriggers");
function gw(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, x, ds);
  if (!t) return {};
  const n = Re(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, s] of Object.entries(n))
    typeof s == "number" && Number.isFinite(s) && (i[o] = s);
  return $("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
l(gw, "getTimeTriggerHistory");
async function Al(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, x, ds)) ?? {}, r = {};
  if (i && typeof i == "object")
    for (const [h, m] of Object.entries(i))
      typeof m == "number" && Number.isFinite(m) && (r[h] = m);
  const o = Object.keys(n), s = Object.keys(r);
  if (typeof ((u = foundry == null ? void 0 : foundry.utils) == null ? void 0 : u.deepEqual) == "function" ? foundry.utils.deepEqual(r, n) : JSON.stringify(r) === JSON.stringify(n)) {
    $("Skip history update because state is unchanged", {
      sceneId: (e == null ? void 0 : e.id) ?? null
    });
    return;
  }
  $("Updating time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: o,
    removedKeys: s.filter((h) => !o.includes(h))
  });
  try {
    s.length && typeof e.unsetFlag == "function" && await e.unsetFlag(x, ds), o.length && await e.setFlag(x, ds, n);
  } catch (h) {
    hw.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      C(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
l(Al, "updateTimeTriggerHistory");
function pw({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = Qh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, s = yw(e), a = [], c = [];
  let u = bw(o, s, a);
  if (i <= n)
    return u = vw({
      triggers: e,
      history: o,
      currentWorldTime: i,
      historyChanged: u,
      diagnostics: a
    }), {
      mode: "rewind",
      history: o,
      historyChanged: u,
      triggersToFire: [],
      invalidTriggers: c,
      diagnostics: a
    };
  const d = Sw({
    triggers: e,
    history: o,
    start: n,
    end: i,
    parseTriggerTime: r,
    invalidTriggers: c,
    diagnostics: a
  });
  return {
    mode: "forward",
    history: o,
    historyChanged: u,
    triggersToFire: d,
    invalidTriggers: c,
    diagnostics: a
  };
}
l(pw, "createTimeTriggerEvaluationPlan");
function yw(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
l(yw, "collectValidTriggerIds");
function bw(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
l(bw, "pruneDeletedTriggerHistory");
function vw({
  triggers: e,
  history: t,
  currentWorldTime: n,
  historyChanged: i,
  diagnostics: r
}) {
  let o = !!i;
  for (const s of e) {
    if (!(s != null && s.id) || !s.allowReplayOnRewind) continue;
    const a = t[s.id];
    if (typeof a != "number") {
      r.push({ type: "rewind-history-missing", triggerId: s.id });
      continue;
    }
    n < a ? (delete t[s.id], o = !0, r.push({
      type: "rewind-history-cleared",
      triggerId: s.id,
      lastFired: a,
      currentWorldTime: n
    })) : r.push({
      type: "rewind-history-preserved",
      triggerId: s.id,
      lastFired: a,
      currentWorldTime: n
    });
  }
  return o;
}
l(vw, "handleWorldTimeRewind");
function Sw({
  triggers: e,
  history: t,
  start: n,
  end: i,
  parseTriggerTime: r,
  invalidTriggers: o,
  diagnostics: s
}) {
  const a = [], c = Math.floor(n / Bi), u = Math.floor(i / Bi);
  for (const d of e) {
    if (!(d != null && d.id)) continue;
    const f = r(d.time);
    if (f === null) {
      o.push(d), s.push({
        type: "invalid-trigger-time",
        triggerId: d.id,
        time: d.time
      });
      continue;
    }
    for (let h = c; h <= u; h++) {
      const m = h * Bi + f;
      if (m < n || m > i) continue;
      const g = t[d.id];
      if (typeof g == "number" && g >= m) {
        s.push({
          type: "already-fired",
          triggerId: d.id,
          lastFired: g,
          absoluteTime: m
        });
        continue;
      }
      a.push({ trigger: d, absoluteTime: m });
    }
  }
  return a.sort((d, f) => d.absoluteTime - f.absoluteTime), a;
}
l(Sw, "collectTriggersToFire");
const If = /* @__PURE__ */ new Set(), mg = P("time-triggers.evaluator");
async function ww(e, t, n) {
  var a, c;
  if (!((c = (a = globalThis.game) == null ? void 0 : a.user) != null && c.isGM)) {
    $("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    $("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(x, Is)) {
    $("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = Sr(e);
  if (!o.length) {
    $("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const s = gw(e);
  br("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = pw({
      triggers: o,
      history: s,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (Tw(u.diagnostics), Cw(e, u.invalidTriggers), u.mode === "rewind") {
      $("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && ($("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await Al(e, u.history));
      return;
    }
    if ($("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await Al(e, u.history), $("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await Ew({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), $("Persisting trigger history updates", { sceneId: e.id }), await Al(e, u.history);
  } finally {
    vr();
  }
}
l(ww, "evaluateSceneTimeTriggers");
async function Ew({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, s;
  for (const a of t)
    try {
      $("Executing time trigger action", {
        triggerId: a.trigger.id,
        absoluteTime: a.absoluteTime
      }), await dg(e, a.trigger);
    } catch (c) {
      mg.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = a.trigger) == null ? void 0 : i.id) ?? null
      }), (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || s.call(
        o,
        C(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), $("Trigger execution failed", {
        triggerId: a.trigger.id,
        message: (c == null ? void 0 : c.message) ?? String(c)
      });
    } finally {
      n[a.trigger.id] = a.absoluteTime, $("Recorded trigger execution", {
        triggerId: a.trigger.id,
        absoluteTime: a.absoluteTime
      });
    }
}
l(Ew, "executeQueuedTimeTriggers");
function Tw(e) {
  for (const t of e ?? [])
    t.type === "history-pruned" ? $("Pruned deleted trigger history", { triggerId: t.triggerId }) : t.type === "rewind-history-cleared" ? $("Clearing trigger history due to rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-preserved" ? $("Preserving trigger history after rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-missing" ? $("No history stored for rewind-enabled trigger", {
      triggerId: t.triggerId
    }) : t.type === "invalid-trigger-time" ? $("Skipping trigger with invalid time", {
      triggerId: t.triggerId,
      time: t.time
    }) : t.type === "already-fired" && $("Skipping trigger because it already fired within window", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      absoluteTime: t.absoluteTime
    });
}
l(Tw, "logEvaluationPlanDiagnostics");
function Cw(e, t) {
  for (const n of t ?? [])
    Lw(e, n);
}
l(Cw, "warnInvalidTriggerTimes");
function Lw(e, t) {
  var r, o, s;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (If.has(n)) return;
  If.add(n);
  const i = C(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || s.call(o, i), mg.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
l(Lw, "warnInvalidTriggerTime");
const Iw = P("time-triggers.manager");
var pe, $e, Vn, Sa, hg;
const ef = class ef {
  constructor({ windowFactory: t } = {}) {
    O(this, Sa);
    O(this, pe, null);
    O(this, $e, null);
    O(this, Vn);
    const n = wi(mc);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? k(this, Vn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : k(this, Vn, t) : k(this, Vn, /* @__PURE__ */ l((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    $("TimeTriggerManager#onReady", { worldTime: t }), t !== null && k(this, $e, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? Mr();
    $("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = Mr();
    $("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    $("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!y(this, pe)
    }), y(this, pe) && y(this, pe).render();
    const i = Mr(), r = N(this, Sa, hg).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(x, Is), r = !!t.getFlag(x, rc), o = !!t.getFlag(x, oc);
    if ($("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      y(this, pe) && ($("Closing time trigger window", { reason: "not-visible" }), y(this, pe).close({ force: !0 }), k(this, pe, null));
      return;
    }
    const a = !!n;
    if (y(this, pe) && ((u = y(this, pe).scene) == null ? void 0 : u.id) === t.id) {
      $("Refreshing existing time trigger window", { sceneId: t.id }), y(this, pe).showControls = a, y(this, pe).render();
      return;
    }
    y(this, pe) && ($("Closing existing window before creating new instance", {
      previousSceneId: ((d = y(this, pe).scene) == null ? void 0 : d.id) ?? null
    }), y(this, pe).close({ force: !0 })), k(this, pe, y(this, Vn).call(this, t, { showControls: a })), $("Rendering new time trigger window", { sceneId: t.id }), y(this, pe).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? Mr();
    if (!r) {
      $("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && k(this, $e, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, a = s !== null ? s : typeof y(this, $e) == "number" && Number.isFinite(y(this, $e)) ? y(this, $e) : o;
    br("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: a,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await ww(r, a, o);
    } catch (u) {
      Iw.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), $("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      k(this, $e, o), vr();
    }
  }
};
pe = new WeakMap(), $e = new WeakMap(), Vn = new WeakMap(), Sa = new WeakSet(), hg = /* @__PURE__ */ l(function(t, n) {
  return typeof y(this, $e) == "number" && Number.isFinite(y(this, $e)) ? ($("Resolved previous world time from cache", {
    previousWorldTime: y(this, $e)
  }), y(this, $e)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? ($("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), l(ef, "TimeTriggerManager");
let gc = ef;
function Qo(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
l(Qo, "canControlTime");
function pc(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
l(pc, "isCombatDocumentActive");
function kf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
l(kf, "hasCombatStarted");
function Af(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (pc(r, e) && kf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && pc(n, e) && kf(n));
}
l(Af, "isCombatRunning");
function kw(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
l(kw, "hydrateRoundTracking");
function Aw({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, s = n.get(e.id), a = s ? Math.max(s, 1) : 1, c = o > 1 ? Math.max(o - a, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
l(Aw, "resolveCombatRoundChange");
function gg() {
  const e = Mr();
  return we(e) ? e : null;
}
l(gg, "getActiveSceneDocument");
function Ow(e) {
  if (!we(e)) return !1;
  try {
    return !!e.getFlag(x, qu);
  } catch (t) {
    return $("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
l(Ow, "isSceneRealTimeAllowed");
function Mw(e) {
  const t = we(e) ? e : gg();
  return {
    scene: t,
    allows: Ow(t)
  };
}
l(Mw, "resolveSceneAutomationState");
var Ut, Gn, vt, Gi, zn, V, wa, pg;
const tf = class tf {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ l(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: s = Nw,
    advanceTime: a = null,
    getAdvanceTime: c = /* @__PURE__ */ l(() => {
      var w, S;
      const b = (S = (w = globalThis.game) == null ? void 0 : w.time) == null ? void 0 : S.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ l(() => {
      var b, w;
      return ((w = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : w.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((p) => (p = globalThis.setInterval) == null ? void 0 : p.bind(globalThis))(),
    clearIntervalFn: f = ((v) => (v = globalThis.clearInterval) == null ? void 0 : v.bind(globalThis))(),
    debug: h = $,
    logger: m = console,
    moduleId: g = x
  }) {
    O(this, wa);
    O(this, Ut, null);
    O(this, Gn, null);
    O(this, vt, 0);
    O(this, Gi, null);
    O(this, zn, !1);
    O(this, V);
    k(this, V, {
      isEnabled: t,
      isSceneAllowed: n,
      canControlTime: i,
      isCombatRunning: r,
      getPaused: o,
      getTimestamp: s,
      advanceTime: a,
      getAdvanceTime: c,
      getWorldTime: u,
      setIntervalFn: d,
      clearIntervalFn: f,
      debug: h,
      logger: m,
      moduleId: g
    });
  }
  get isRunning() {
    return y(this, Ut) !== null;
  }
  start() {
    y(this, Ut) === null && typeof y(this, V).setIntervalFn == "function" && (k(this, Gn, y(this, V).getTimestamp()), k(this, Ut, y(this, V).setIntervalFn(() => this.tick(), 1e3)), y(this, V).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    y(this, Ut) !== null && ((n = (t = y(this, V)).clearIntervalFn) == null || n.call(t, y(this, Ut)), k(this, Ut, null), y(this, V).debug("GameTimeAutomation | Stopped real-time ticker")), k(this, Gn, null), k(this, vt, 0), k(this, zn, !1);
  }
  tick() {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || !y(this, V).canControlTime()) {
      this.stop();
      return;
    }
    const t = y(this, V).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = y(this, Gn) ?? t, i = (t - n) / 1e3;
    if (k(this, Gn, t), !Number.isFinite(i) || i <= 0) return;
    const r = y(this, V).getPaused(), o = y(this, V).isCombatRunning();
    if (r || o) {
      y(this, zn) || y(this, V).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), k(this, zn, !0), k(this, vt, 0);
      return;
    }
    k(this, zn, !1), y(this, V).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (k(this, vt, y(this, vt) + n), !y(this, Gi) && k(this, Gi, N(this, wa, pg).call(this)));
  }
};
Ut = new WeakMap(), Gn = new WeakMap(), vt = new WeakMap(), Gi = new WeakMap(), zn = new WeakMap(), V = new WeakMap(), wa = new WeakSet(), pg = /* @__PURE__ */ l(async function() {
  var t, n, i, r;
  for (; y(this, vt) > 0; ) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || y(this, V).getPaused() || !y(this, V).canControlTime() || y(this, V).isCombatRunning()) {
      k(this, vt, 0);
      break;
    }
    const o = y(this, vt);
    k(this, vt, 0);
    try {
      const s = y(this, V).advanceTime ?? y(this, V).getAdvanceTime();
      if (typeof s == "function")
        y(this, V).debug("GameTimeAutomation | Advancing world time", { delta: o }), await s(o), y(this, V).debug("GameTimeAutomation | World time advanced", {
          worldTime: y(this, V).getWorldTime()
        });
      else {
        (n = (t = y(this, V).logger).warn) == null || n.call(
          t,
          `${y(this, V).moduleId} | game.time.advance is unavailable; cannot manage world time.`
        );
        break;
      }
    } catch (s) {
      (r = (i = y(this, V).logger).error) == null || r.call(i, `${y(this, V).moduleId} | Failed to advance world time`, s);
      break;
    }
  }
  k(this, Gi, null);
}, "#flushQueue"), l(tf, "RealTimeAdvanceController");
let yc = tf;
function Nw() {
  var e;
  try {
    if (typeof ((e = globalThis.performance) == null ? void 0 : e.now) == "function")
      return globalThis.performance.now();
  } catch (t) {
    $("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: (t == null ? void 0 : t.message) ?? String(t)
    });
  }
  return Date.now();
}
l(Nw, "defaultTimestamp");
var Wt, oo, St, Ea, Ta, so, ao, sn, Kn, me, vc, bt, Ca, La, Ia, ka, Aa, Oa, ms, Ma, Na;
const nf = class nf {
  constructor() {
    O(this, me);
    O(this, Wt, !1);
    O(this, oo, Ho);
    O(this, St, /* @__PURE__ */ new Map());
    O(this, Ea, null);
    O(this, Ta, null);
    O(this, so, !1);
    O(this, ao, !1);
    O(this, sn, !1);
    O(this, Kn, null);
    O(this, Ca, /* @__PURE__ */ l((t, n = {}) => {
      $("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), N(this, me, bt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    O(this, La, /* @__PURE__ */ l((t) => {
      t != null && t.id && (y(this, St).set(t.id, Math.max(t.round ?? 0, 1)), $("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), N(this, me, bt).call(this));
    }, "#handleCombatStart"));
    O(this, Ia, /* @__PURE__ */ l((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = Aw({
        combat: t,
        round: n,
        processedRounds: y(this, St),
        secondsPerRound: y(this, oo)
      });
      $("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: y(this, Wt),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && y(this, Wt) && y(this, sn) && !(game != null && game.paused) && Qo() && pc(t) && o > 0 && ($("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), y(this, Kn).queue(o)), y(this, St).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, ka, /* @__PURE__ */ l((t) => {
      t != null && t.id && (y(this, St).delete(t.id), $("GameTimeAutomation | Combat ended", { combatId: t.id }), N(this, me, bt).call(this));
    }, "#handleCombatEnd"));
    O(this, Aa, /* @__PURE__ */ l((t) => {
      t != null && t.id && (y(this, St).delete(t.id), $("GameTimeAutomation | Combat deleted", { combatId: t.id }), N(this, me, bt).call(this));
    }, "#handleCombatDelete"));
    O(this, Oa, /* @__PURE__ */ l((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          y(this, St).set(t.id, i), $("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && N(this, me, bt).call(this);
      }
    }, "#handleCombatUpdate"));
    O(this, Ma, /* @__PURE__ */ l((t) => {
      N(this, me, ms).call(this, t == null ? void 0 : t.scene), N(this, me, bt).call(this);
    }, "#handleCanvasReady"));
    O(this, Na, /* @__PURE__ */ l((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = gg();
      if (!n || n.id !== t.id) return;
      N(this, me, ms).call(this, t) && N(this, me, bt).call(this);
    }, "#handleSceneUpdate"));
    k(this, Kn, new yc({
      isEnabled: /* @__PURE__ */ l(() => y(this, Wt), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ l(() => y(this, sn), "isSceneAllowed"),
      canControlTime: Qo,
      isCombatRunning: Af
    }));
  }
  registerHooks() {
    y(this, so) || (k(this, so, !0), Hooks.on("pauseGame", y(this, Ca)), Hooks.on("combatStart", y(this, La)), Hooks.on("combatRound", y(this, Ia)), Hooks.on("combatEnd", y(this, ka)), Hooks.on("deleteCombat", y(this, Aa)), Hooks.on("updateCombat", y(this, Oa)), Hooks.on("canvasReady", y(this, Ma)), Hooks.on("updateScene", y(this, Na)));
  }
  initialize() {
    y(this, ao) || (k(this, ao, !0), k(this, Ea, ig((t) => {
      const n = !!t, i = n !== y(this, Wt);
      k(this, Wt, n), $("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && N(this, me, vc).call(this), N(this, me, bt).call(this);
    })), k(this, Ta, RS((t) => {
      k(this, oo, t), $("GameTimeAutomation | Seconds per round updated", { value: t });
    })), N(this, me, vc).call(this), N(this, me, ms).call(this), N(this, me, bt).call(this));
  }
};
Wt = new WeakMap(), oo = new WeakMap(), St = new WeakMap(), Ea = new WeakMap(), Ta = new WeakMap(), so = new WeakMap(), ao = new WeakMap(), sn = new WeakMap(), Kn = new WeakMap(), me = new WeakSet(), vc = /* @__PURE__ */ l(function() {
  kw(y(this, St));
}, "#hydrateRoundTracking"), bt = /* @__PURE__ */ l(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = y(this, Wt), r = y(this, sn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Qo(),
    combatRunning: Af(),
    overrideApplied: typeof t == "boolean"
  };
  if ($("GameTimeAutomation | Sync running state", s), !o || !Qo()) {
    y(this, Kn).stop();
    return;
  }
  y(this, Kn).start();
}, "#syncRunningState"), Ca = new WeakMap(), La = new WeakMap(), Ia = new WeakMap(), ka = new WeakMap(), Aa = new WeakMap(), Oa = new WeakMap(), ms = /* @__PURE__ */ l(function(t) {
  const { scene: n, allows: i } = Mw(t), r = y(this, sn);
  return k(this, sn, i), r !== i ? ($("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Ma = new WeakMap(), Na = new WeakMap(), l(nf, "GameTimeAutomation");
let bc = nf;
function xw({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ l(() => "", "buildActionSection"),
  getTimeValues: i = sg,
  getPeriods: r = qS,
  localizeFn: o = C
} = {}) {
  const s = e ?? { action: ks, data: {} }, a = s.action ?? ks, c = i(s.time), u = c.format ?? le, d = u === le ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === le ? d.map((m) => ({
    ...m,
    selected: m.value === f
  })) : [];
  return {
    timeValue: c.canonical ?? "",
    timeHourValue: c.hour ?? "",
    timeMinuteValue: c.minute ?? "",
    timePeriodValue: f ?? "",
    timeFormat: u,
    is12HourFormat: u === le,
    is24HourFormat: u === Se,
    timePeriodOptions: h,
    actions: _w(t, a),
    actionSections: $w(t, s, a, n),
    allowReplayOnRewind: !!s.allowReplayOnRewind,
    labels: Pw(o)
  };
}
l(xw, "buildTriggerFormContext");
function _w(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
l(_w, "buildActionOptions");
function $w(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, s = i(o);
    return s ? {
      id: r.id,
      visible: r.id === n,
      content: s
    } : null;
  }).filter(Boolean);
}
l($w, "buildActionSections");
function Pw(e) {
  return {
    time: e("EIDOLON.TimeTrigger.TriggerTime", "Trigger Time"),
    hour: e("EIDOLON.TimeTrigger.TriggerTimeHour", "Hour"),
    minute: e("EIDOLON.TimeTrigger.TriggerTimeMinute", "Minute"),
    period: e("EIDOLON.TimeTrigger.TriggerTimePeriod", "AM / PM"),
    action: e("EIDOLON.TimeTrigger.TriggerAction", "Action"),
    allowReplayOnRewind: e(
      "EIDOLON.TimeTrigger.AllowReplayOnRewind",
      "Allow replay after rewinding time"
    ),
    allowReplayOnRewindHint: e(
      "EIDOLON.TimeTrigger.AllowReplayOnRewindHint",
      "When enabled, this trigger can fire again if world time moves backward."
    ),
    save: e("EIDOLON.TimeTrigger.TriggerSave", "Save Trigger")
  };
}
l(Pw, "buildTriggerFormLabels");
async function Dw({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = Sr,
  setTriggers: s = fg,
  generateId: a = NS,
  applyActionData: c = /* @__PURE__ */ l(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = C,
  logger: f = console,
  debug: h = $
} = {}) {
  var v;
  const g = {
    id: (t == null ? void 0 : t.id) ?? a(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? ks,
    allowReplayOnRewind: !!(i != null && i.allowReplayOnRewind),
    data: {}
  };
  h("Persisting trigger from form", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    triggerId: g.id,
    existingIndex: n
  }), c(g, i ?? {});
  const p = o(e);
  n !== null && p[n] ? p[n] = g : p.push(g);
  try {
    await s(e, p), h("Trigger list saved", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      triggerCount: p.length
    });
  } catch (b) {
    throw f.error(`${x} | Failed to save time trigger`, b), (v = u == null ? void 0 : u.error) == null || v.call(
      u,
      d(
        "EIDOLON.TimeTrigger.TriggerSaveError",
        "Failed to save the scene's time triggers."
      )
    ), b;
  }
  if (typeof r == "function")
    try {
      r(p);
    } catch (b) {
      f.error(`${x} | Trigger onSave callback failed`, b), h("Trigger onSave callback failed", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    }
  return {
    trigger: g,
    triggers: p
  };
}
l(Dw, "persistTriggerFormData");
function Fw({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = sg
} = {}) {
  const r = t === Se ? Se : le, o = n[0] ?? "";
  if (!e)
    return {
      canonical: "",
      hour: "",
      minute: "",
      period: r === le ? o : ""
    };
  const s = typeof e.canonical == "string" ? e.canonical : "", a = typeof e.period == "string" ? e.period : "", c = typeof e.hour == "string" ? e.hour : "", u = typeof e.minute == "string" ? e.minute : "";
  let d = "", f = "", h = a, m = s;
  if (s) {
    const g = i(s, r);
    d = g.hour ?? "", f = g.minute ?? "", m = g.canonical ?? s, h = r === le ? g.period ?? a : "";
  } else
    d = c, f = u, r !== le && (h = "");
  return {
    canonical: m ?? "",
    hour: d ?? "",
    minute: f ?? "",
    period: Rw(h, n, r)
  };
}
l(Fw, "resolveRestoredTimeInputs");
function Rw(e, t, n) {
  return n !== le ? "" : t.includes(e) ? e : t[0] ?? "";
}
l(Rw, "resolvePeriodValue");
function Bw(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = jw(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: Ww(t)
  };
}
l(Bw, "captureTriggerFormState");
function Hw(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  Vw(e, i), Gw(e, r, { syncTimeInputValue: n });
}
l(Hw, "restoreTriggerFormState");
function qw(e, { debug: t = /* @__PURE__ */ l(() => {
}, "debug"), sceneId: n = null, triggerId: i = null } = {}) {
  var h;
  if (!(e instanceof HTMLFormElement)) return { cleanup: null, sync: null };
  const r = e.querySelector("[data-time-format]"), o = ((h = r == null ? void 0 : r.dataset) == null ? void 0 : h.timeFormat) ?? null;
  if (o !== le && o !== Se)
    return { cleanup: null, sync: null };
  const s = r.querySelector("[data-time-hidden]"), a = r.querySelector("[data-time-hour]"), c = r.querySelector("[data-time-minute]"), u = o === le ? r.querySelector("[data-time-period]") : null;
  if (!s || !a || !c || o === le && !u)
    return t("Trigger form time inputs missing elements", {
      format: o,
      hasHidden: !!s,
      hasHour: !!a,
      hasMinute: !!c,
      hasPeriod: !!u
    }), { cleanup: null, sync: null };
  const d = [a, c, ...u ? [u] : []], f = /* @__PURE__ */ l(() => {
    const { canonical: m, error: g } = US(
      {
        hour: a.value,
        minute: c.value,
        period: (u == null ? void 0 : u.value) ?? null,
        time: s.value
      },
      o
    );
    s.value = m ?? "";
    const p = g ?? "";
    s.setCustomValidity(p), d.forEach((v) => {
      v.setCustomValidity(p);
    });
  }, "sync");
  return d.forEach((m) => {
    m.addEventListener("input", f), m.addEventListener("change", f);
  }), f(), t("Trigger form configured for time input", {
    format: o,
    sceneId: n,
    triggerId: i
  }), {
    cleanup: /* @__PURE__ */ l(() => {
      d.forEach((m) => {
        m.removeEventListener("input", f), m.removeEventListener("change", f);
      });
    }, "cleanup"),
    sync: f
  };
}
l(qw, "setupTriggerTimeInput");
function jw(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || Uw(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
    kind: e.type,
    name: e.name,
    value: e.value,
    checked: e.checked
  } : {
    kind: "value",
    name: e.name,
    value: e.value
  } : e instanceof HTMLSelectElement ? e.multiple ? {
    kind: "select-multiple",
    name: e.name,
    values: Array.from(e.selectedOptions ?? []).map((t) => t.value)
  } : {
    kind: "value",
    name: e.name,
    value: e.value
  } : {
    kind: "value",
    name: e.name,
    value: e.value
  };
}
l(jw, "captureControlState");
function Uw(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
l(Uw, "isTimeControl");
function Ww(e) {
  var s;
  const t = e.querySelector("[data-time-format]");
  if (!(t instanceof HTMLElement)) return null;
  const n = t.querySelector("[data-time-hidden]"), i = t.querySelector("[data-time-hour]"), r = t.querySelector("[data-time-minute]"), o = t.querySelector("[data-time-period]");
  return {
    format: ((s = t.dataset) == null ? void 0 : s.timeFormat) ?? null,
    canonical: n instanceof HTMLInputElement ? n.value : "",
    hour: i instanceof HTMLInputElement ? i.value : "",
    minute: r instanceof HTMLInputElement ? r.value : "",
    period: o instanceof HTMLSelectElement ? o.value : ""
  };
}
l(Ww, "captureTimeState");
function Vw(e, t) {
  if (!Array.isArray(t) || t.length === 0) return;
  const n = typeof (CSS == null ? void 0 : CSS.escape) == "function" ? CSS.escape : (i) => i;
  for (const i of t) {
    if (!i || typeof i.name != "string") continue;
    const r = n(i.name);
    if (i.kind === "checkbox" || i.kind === "radio") {
      const s = `input[type="${i.kind}"][name="${r}"]`, a = e.querySelectorAll(s);
      a.forEach((c) => {
        c instanceof HTMLInputElement && (a.length === 1 || c.value === i.value) && (c.checked = !!i.checked);
      });
      continue;
    }
    if (i.kind === "select-multiple") {
      const s = e.querySelector(`select[name="${r}"]`);
      if (!(s instanceof HTMLSelectElement)) continue;
      const a = new Set(Array.isArray(i.values) ? i.values : []);
      Array.from(s.options ?? []).forEach((c) => {
        c.selected = a.has(c.value);
      });
      continue;
    }
    const o = e.querySelector(`[name="${r}"]`);
    (o instanceof HTMLInputElement || o instanceof HTMLSelectElement || o instanceof HTMLTextAreaElement) && (o.value = i.value ?? "");
  }
}
l(Vw, "restoreFieldValues");
function Gw(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === Se ? Se : le, o = i.querySelector("[data-time-hour]"), s = i.querySelector("[data-time-minute]"), a = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((a == null ? void 0 : a.options) ?? []).map((h) => h.value), d = Fw({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), s instanceof HTMLInputElement && (s.value = d.minute), a instanceof HTMLSelectElement && (a.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
l(Gw, "restoreTimeInputs");
function zw({
  form: e,
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ l(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  if (!(e instanceof HTMLFormElement)) return;
  const o = e.querySelector("[data-action-select]");
  o && (o.addEventListener("change", (s) => {
    const a = s.currentTarget, c = a == null ? void 0 : a.closest("form");
    c && (i("Trigger action selection changed", {
      sceneId: t,
      triggerId: n,
      actionId: (a == null ? void 0 : a.value) ?? null
    }), Of(a.value, c));
  }), Of(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((s) => {
    s.addEventListener("click", (a) => {
      Kw(a, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
l(zw, "bindTriggerActionControls");
function Of(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
l(Of, "updateTriggerActionSections");
function Kw(e, {
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ l(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  var f, h, m;
  e.preventDefault();
  const o = e.currentTarget, s = o == null ? void 0 : o.closest("form");
  if (!s) return;
  const a = (f = o.dataset) == null ? void 0 : f.target;
  if (!a) return;
  const c = typeof ((h = globalThis.CSS) == null ? void 0 : h.escape) == "function" ? globalThis.CSS.escape : (g) => g, u = s.querySelector(`[name="${c(a)}"]`);
  if (!u) return;
  i("Opening file picker for trigger", {
    sceneId: t,
    triggerId: n,
    target: a
  }), new r({
    type: ((m = o.dataset) == null ? void 0 : m.type) || "audio",
    current: u.value,
    callback: /* @__PURE__ */ l((g) => {
      u.value = g, u.dispatchEvent(new Event("change")), i("Trigger form file selected", {
        sceneId: t,
        triggerId: n,
        target: a,
        path: g
      });
    }, "callback")
  }).render({ force: !0 });
}
l(Kw, "onTriggerFilePickerClick");
const Yw = P("time-triggers.trigger-form");
var Bh, an, Vt, Yn, Gt, xa, _t, yg, bg, _a, vg, Sg;
const Rt = class Rt extends He(Be) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: s, ...a } = n ?? {};
    super(a);
    O(this, _t);
    O(this, an, null);
    O(this, Vt, null);
    O(this, Yn, null);
    O(this, Gt, null);
    O(this, xa, /* @__PURE__ */ l(() => {
      (this.rendered ?? this.isRendered ?? !1) && (k(this, Gt, Bw(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, _a, /* @__PURE__ */ l(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && ($("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await N(this, _t, vg).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, k(this, Yn, Wu(y(this, xa)));
  }
  async _prepareContext() {
    var n, i;
    br("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return xw({
        trigger: this.trigger,
        actions: lw(),
        buildActionSection: uw
      });
    } finally {
      vr();
    }
  }
  _onRender(n, i) {
    var a, c, u, d, f;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    $("Trigger form rendered", {
      sceneId: ((a = this.scene) == null ? void 0 : a.id) ?? null,
      triggerId: ((c = this.trigger) == null ? void 0 : c.id) ?? null
    });
    const o = Array.from(((u = document == null ? void 0 : document.body) == null ? void 0 : u.classList) ?? []).find(
      (h) => h.startsWith("theme-")
    );
    o && r.classList.add(o);
    const s = r.querySelector("form");
    s && (N(this, _t, bg).call(this, s), N(this, _t, yg).call(this, s), s.addEventListener("submit", y(this, _a)), zw({
      form: s,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: $
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = y(this, an)) == null || i.call(this), k(this, an, null), k(this, Vt, null), k(this, Gt, null), typeof y(this, Yn) == "function")
      try {
        y(this, Yn).call(this);
      } catch (r) {
        Yw.error("Failed to dispose trigger form time format subscription.", r);
      }
    return k(this, Yn, null), super.close(n);
  }
};
an = new WeakMap(), Vt = new WeakMap(), Yn = new WeakMap(), Gt = new WeakMap(), xa = new WeakMap(), _t = new WeakSet(), yg = /* @__PURE__ */ l(function(n) {
  if (!y(this, Gt)) return;
  if (!(n instanceof HTMLFormElement)) {
    k(this, Gt, null);
    return;
  }
  const i = y(this, Gt);
  k(this, Gt, null), Hw(n, i, {
    syncTimeInputValue: y(this, Vt)
  });
}, "#restorePendingFormState"), bg = /* @__PURE__ */ l(function(n) {
  var r, o, s;
  (r = y(this, an)) == null || r.call(this), k(this, an, null), k(this, Vt, null);
  const i = qw(n, {
    debug: $,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
  });
  k(this, an, i.cleanup), k(this, Vt, i.sync);
}, "#setupTimeInput"), _a = new WeakMap(), vg = /* @__PURE__ */ l(async function(n) {
  var o, s, a, c, u;
  if (typeof y(this, Vt) == "function" && y(this, Vt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), $("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((a = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : a.checked) ?? !1, $("Processing trigger form submission", {
    sceneId: ((c = this.scene) == null ? void 0 : c.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await N(this, _t, Sg).call(this, r), await this.close();
}, "#handleSubmit"), Sg = /* @__PURE__ */ l(async function(n) {
  await Dw({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: dw
  });
}, "#persistTrigger"), l(Rt, "TriggerFormApplication"), j(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${x}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Bh = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Bh.classes) ?? [], "standard-form", "themed"])
    ),
    window: {
      title: C("EIDOLON.TimeTrigger.TriggerFormTitle", "Configure Time Trigger"),
      resizable: !1
    },
    position: {
      width: 400,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Rt, "PARTS", {
  content: {
    template: `modules/${x}/templates/time-trigger-form.html`
  }
});
let Sc = Rt;
function Jw({
  scene: e,
  triggers: t = [],
  formatTime: n = og,
  getActionLabel: i = /* @__PURE__ */ l((s) => s, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ l(() => [], "buildActionSummaryParts"),
  localizeFn: o = C
} = {}) {
  var m, g, p;
  const s = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), a = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((v, b) => {
    const E = (v.time ? n(v.time) : "") || v.time || "" || f, I = i(v.action), T = [
      `${u} ${E}`,
      `${d} ${I}`,
      ...r(v)
    ];
    return {
      index: b,
      summaryParts: T,
      tooltips: {
        triggerNow: s,
        edit: a,
        delete: c
      }
    };
  });
  return {
    flags: {
      active: `flags.${x}.${Is}`,
      hideWindow: `flags.${x}.${rc}`,
      showPlayerWindow: `flags.${x}.${oc}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, x, Is)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, x, rc)),
      showPlayerWindow: !!((p = e == null ? void 0 : e.getFlag) != null && p.call(e, x, oc))
    },
    labels: {
      activate: o("EIDOLON.TimeTrigger.Activate", "Activate Time Trigger"),
      hideWindow: o("EIDOLON.TimeTrigger.HideWindowLabel", "Hide Floating Time Window"),
      showPlayerWindow: o(
        "EIDOLON.TimeTrigger.ShowPlayerWindowLabel",
        "Share Floating Time Window with Players"
      ),
      triggerList: o("EIDOLON.TimeTrigger.TriggerListLabel", "Scene Time Triggers"),
      empty: o(
        "EIDOLON.TimeTrigger.TriggerListEmpty",
        "No time triggers configured for this scene."
      ),
      add: o("EIDOLON.TimeTrigger.AddTrigger", "Add Trigger")
    },
    hints: {
      activate: o(
        "EIDOLON.TimeTrigger.Description",
        "Enable scene time triggers so scheduled actions can run automatically."
      ),
      hideWindow: o(
        "EIDOLON.TimeTrigger.HideWindowDescription",
        "Keep the floating time control window hidden while leaving time triggers active."
      ),
      showPlayerWindow: o(
        "EIDOLON.TimeTrigger.ShowPlayerWindowDescription",
        "Let non-GM players see the floating time window (without time controls)."
      )
    },
    triggers: h,
    hasTriggers: h.length > 0
  };
}
l(Jw, "buildTimeTriggerSceneTabContext");
async function Xw({
  scene: e,
  index: t,
  getTriggers: n = Sr,
  setTriggers: i = fg,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = C,
  logger: s = console,
  debug: a = $
} = {}) {
  var f;
  if (!Number.isInteger(t)) return { success: !1, changed: !1, triggers: null };
  const u = n(e), d = u[t];
  if (!d) return { success: !1, changed: !1, triggers: u };
  u.splice(t, 1);
  try {
    a("Deleting trigger", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      index: t,
      triggerId: (d == null ? void 0 : d.id) ?? null
    }), await i(e, u);
  } catch (h) {
    return s.error(`${x} | Failed to delete time trigger`, h), (f = r == null ? void 0 : r.error) == null || f.call(
      r,
      o(
        "EIDOLON.TimeTrigger.TriggerDeleteError",
        "Failed to remove the selected time trigger."
      )
    ), { success: !1, changed: !1, triggers: u, error: h };
  }
  return {
    success: !0,
    changed: !0,
    trigger: d,
    triggers: u
  };
}
l(Xw, "deleteSceneTimeTrigger");
async function Qw({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = Sr,
  executeAction: r = /* @__PURE__ */ l(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: s = C,
  logger: a = console,
  debug: c = $
} = {}) {
  var h, m, g;
  if (!Number.isInteger(t)) return { success: !1, trigger: null };
  const f = i(e)[t];
  if (!f) return { success: !1, trigger: null };
  if (!n)
    return (h = o == null ? void 0 : o.warn) == null || h.call(
      o,
      s("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
    ), { success: !1, trigger: f };
  try {
    return c("Manually firing trigger", { sceneId: (e == null ? void 0 : e.id) ?? null, triggerId: f.id, index: t }), await r(e, f), (m = o == null ? void 0 : o.info) == null || m.call(
      o,
      s(
        "EIDOLON.TimeTrigger.TriggerNowSuccess",
        "Triggered the selected time trigger."
      )
    ), { success: !0, trigger: f };
  } catch (p) {
    return a.error(`${x} | Failed to execute time trigger manually`, p), (g = o == null ? void 0 : o.error) == null || g.call(
      o,
      s(
        "EIDOLON.TimeTrigger.TriggerNowError",
        "Failed to execute the selected time trigger."
      )
    ), c("Manual trigger execution failed", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      triggerId: f.id,
      index: t,
      message: (p == null ? void 0 : p.message) ?? String(p)
    }), { success: !1, trigger: f, error: p };
  }
}
l(Qw, "fireSceneTimeTrigger");
function ge(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
l(ge, "asHTMLElement");
function Ja(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
l(Ja, "isAppV2");
function Yu(e, t, n, i = {}) {
  if (Ja(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((s) => s._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      Zw(e, t);
    }
  }
}
l(Yu, "setActiveTab");
function Zw(e, t) {
  var s;
  const n = ((s = e.element) == null ? void 0 : s[0]) ?? e.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("nav.sheet-tabs") ?? n.querySelector("nav.tabs");
  i && i.querySelectorAll("[data-tab]").forEach((a) => a.classList.remove("active")), n.querySelectorAll(".tab[data-tab]").forEach((a) => {
    a.classList.remove("active"), a.setAttribute("hidden", "true");
  });
  const r = i == null ? void 0 : i.querySelector(`[data-tab="${t}"]`), o = n.querySelector(`.tab[data-tab="${t}"]`);
  r == null || r.classList.add("active"), o && (o.classList.add("active"), o.removeAttribute("hidden"));
}
l(Zw, "_manualTabActivation");
function Oe(e) {
  var t, n, i, r;
  return typeof e != "string" ? "" : typeof ((n = (t = globalThis.foundry) == null ? void 0 : t.utils) == null ? void 0 : n.escapeHTML) == "function" ? globalThis.foundry.utils.escapeHTML(e) : typeof ((r = (i = globalThis.Handlebars) == null ? void 0 : i.Utils) == null ? void 0 : r.escapeExpression) == "function" ? globalThis.Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
l(Oe, "escapeHTML");
function wc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
l(wc, "sharedPathDepth");
function wg(e) {
  var n, i;
  if (!(e instanceof HTMLFormElement)) return {};
  const t = ((i = (n = foundry == null ? void 0 : foundry.applications) == null ? void 0 : n.ux) == null ? void 0 : i.FormDataExtended) ?? globalThis.FormDataExtended ?? (typeof FormDataExtended < "u" ? FormDataExtended : null);
  if (!t) return {};
  try {
    const r = new t(e), o = typeof r.object == "object" ? r.object : {};
    return foundry.utils.expandObject(o);
  } catch {
    return {};
  }
}
l(wg, "readFormData");
const Mf = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function eE({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ l(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Ja({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const s = o[Mf] ?? /* @__PURE__ */ new Set();
  if (s.has(e)) return;
  s.add(e), o[Mf] = s;
  const a = (g = o.TABS) == null ? void 0 : g.sheet;
  if (a && Array.isArray(a.tabs) && !a.tabs.some((p) => p.id === e)) {
    const p = i({ app: null, scene: null }) ?? e;
    a.tabs.push({
      id: e,
      icon: t,
      label: p
    });
  }
  o.PARTS && !o.PARTS[e] && (o.PARTS[e] = {
    template: `modules/${n}/templates/scene-config-tab-mount.hbs`,
    scrollable: [`.tab[data-tab="${e}"]`]
  }), r("Patched v13 SceneConfig TABS/PARTS", { tabId: e });
}
l(eE, "patchV13SceneConfigTabs");
function Eg(e, t, { tabIcon: n, v2: i }) {
  var s;
  if (!n) {
    e.textContent = t;
    return;
  }
  const r = (s = e.querySelector("i")) == null ? void 0 : s.cloneNode(!0);
  e.textContent = "";
  const o = r ?? document.createElement("i");
  if (r || (o.className = n, i && (o.inert = !0)), e.append(o, " "), i) {
    const a = document.createElement("span");
    a.textContent = t, e.append(a);
  } else
    e.append(document.createTextNode(t));
}
l(Eg, "setSceneConfigButtonContent");
function Tg(e, t, n) {
  if (!e) return;
  const i = e == null ? void 0 : e[t];
  if (Array.isArray(i))
    for (; i.length > 0; ) {
      const r = i.pop();
      if (typeof r == "function")
        try {
          r();
        } catch (o) {
          n("Cleanup failed", { message: (o == null ? void 0 : o.message) ?? String(o) });
        }
    }
}
l(Tg, "invokeSceneConfigTabCleanup");
function Cg({ tab: e, tabButton: t }) {
  const n = /* @__PURE__ */ l(() => {
    var r, o;
    ((r = t.classList) != null && r.contains("active") || e.classList.contains("active")) && ((o = t.classList) == null || o.add("active"), e.classList.add("active"), e.removeAttribute("hidden"), e.removeAttribute("aria-hidden"), e.style.display === "none" && (e.style.display = ""));
  }, "ensureTabVisible");
  return {
    ensureTabVisible: n,
    scheduleEnsureTabVisible: /* @__PURE__ */ l(() => {
      n(), requestAnimationFrame(n);
    }, "scheduleEnsureTabVisible")
  };
}
l(Cg, "createSceneConfigTabVisibilityController");
function Lg({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: s
}) {
  const { renderContent: a, onAfterRender: c, log: u } = o;
  Tg(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: s.ensureTabVisible,
    scheduleEnsureTabVisible: s.scheduleEnsureTabVisible
  }, f = a(d);
  typeof f == "function" && tE(e, r, f), c == null || c(d);
}
l(Lg, "renderSceneConfigTabContent");
function tE(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
l(tE, "registerSceneConfigTabCleanup");
function Ig(e) {
  if (!(e instanceof HTMLElement)) return null;
  const t = [
    ":scope > footer.sheet-footer",
    ":scope > footer.form-footer",
    ":scope > .sheet-footer",
    ":scope > .form-footer",
    ":scope > footer"
  ];
  for (const n of t) {
    const i = e.querySelector(n);
    if (i instanceof HTMLElement) return i;
  }
  return null;
}
l(Ig, "findFooterElement");
function nE(e, t) {
  var a, c, u, d, f, h, m, g, p, v, b, w, S, E, I;
  const i = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ].map((T) => t.querySelector(T)).find((T) => T instanceof HTMLElement), o = [
    (a = t.querySelector(".tab[data-tab]")) == null ? void 0 : a.parentElement,
    t.querySelector(".sheet-body"),
    (u = (c = i == null ? void 0 : i.parentElement) == null ? void 0 : c.querySelector) == null ? void 0 : u.call(c, ":scope > .sheet-body"),
    i == null ? void 0 : i.parentElement
  ].find((T) => T instanceof HTMLElement), s = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((v = (p = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : p.dataset) == null ? void 0 : v.group) ?? ((S = (w = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : w.dataset) == null ? void 0 : S.group) ?? ((I = (E = e._tabs) == null ? void 0 : E[0]) == null ? void 0 : I._group) ?? null;
  return { nav: i, body: o, groupName: s };
}
l(nE, "resolveSceneConfigV1Mount");
function iE({
  app: e,
  nav: t,
  scene: n,
  tabId: i,
  tabIcon: r,
  groupName: o,
  label: s,
  onButtonCreate: a,
  log: c,
  isV2: u
}) {
  var f;
  let d = t.querySelector(`[data-tab="${i}"]`);
  if (!d) {
    d = document.createElement("a"), d.dataset.action = "tab", o && (d.dataset.group = o), d.dataset.tab = i;
    const h = t.querySelector("a[data-tab]");
    (f = h == null ? void 0 : h.classList) != null && f.contains("item") && d.classList.add("item"), t.appendChild(d), a == null || a({ app: e, button: d, nav: t, scene: n }), c("Created tab button", { tabId: i, group: o });
  }
  return Eg(d, s, {
    tabIcon: r,
    v2: u
  }), d;
}
l(iE, "ensureSceneConfigV1Button");
function rE({
  app: e,
  body: t,
  scene: n,
  tabId: i,
  groupName: r,
  onTabCreate: o,
  log: s
}) {
  let a = t.querySelector(`.tab[data-tab="${i}"]`), c = !1;
  if (!a) {
    c = !0, a = document.createElement("div"), a.classList.add("tab"), a.dataset.tab = i, r && (a.dataset.group = r);
    const u = Ig(t);
    t.insertBefore(a, u ?? null), o == null || o({ app: e, tab: a, body: t, scene: n }), s("Created tab container", { tabId: i, group: r });
  }
  return { tab: a, isNewTab: c };
}
l(rE, "ensureSceneConfigV1Panel");
function oE({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
  var a;
  if (e._eidolonActiveTab === i || ((a = r.classList) == null ? void 0 : a.contains("active")) || o.classList.contains("active")) {
    t.querySelectorAll("[data-tab].active").forEach((c) => {
      c !== r && c.classList.remove("active");
    }), n.querySelectorAll(".tab[data-tab].active").forEach((c) => {
      c !== o && (c.classList.remove("active"), c.setAttribute("hidden", "true"));
    }), r.classList.add("active"), o.classList.add("active"), o.removeAttribute("hidden");
    return;
  }
  r.classList.remove("active"), o.classList.remove("active"), o.setAttribute("hidden", "true");
}
l(oE, "syncSceneConfigV1InitialState");
function sE({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, Yu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const s = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(s) || (t.addEventListener("click", (a) => {
    const c = a.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(s, "true"));
}
l(sE, "bindSceneConfigV1TabActivation");
function aE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Ja(e) ? lE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : kg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
l(aE, "renderSceneConfigTab");
function kg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var I;
  const {
    tabId: o,
    tabIcon: s,
    renderLabel: a,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = nE(e, t), { nav: g, body: p, groupName: v } = m;
  if (!g || !p) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!p
    });
    return;
  }
  const b = iE({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: s,
    groupName: v,
    label: a({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Ja(e)
  }), { tab: w, isNewTab: S } = rE({
    app: e,
    body: p,
    scene: n,
    tabId: o,
    groupName: v,
    onTabCreate: d,
    log: h
  });
  oE({ app: e, nav: g, body: p, tabId: o, tabButton: b, tab: w });
  const E = Cg({ tab: w, tabButton: b });
  sE({ app: e, nav: g, tabId: o, tabButton: b, groupName: v, visibility: E }), Lg({
    app: e,
    scene: n,
    tab: w,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: E
  }), S && ((I = e.setPosition) == null || I.call(e, { height: "auto" }));
}
l(kg, "renderSceneConfigTabV1");
function lE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: s, tabIcon: a, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), kg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  Eg(d, s({ app: e, scene: n }) ?? o, {
    tabIcon: a,
    v2: !0
  });
  const f = Cg({ tab: u, tabButton: d });
  Lg({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
l(lE, "renderSceneConfigTabV2");
function Ju(e = {}) {
  const t = cE(e), {
    tabId: n,
    moduleId: i,
    tabIcon: r,
    renderLabel: o,
    resolveScene: s,
    canApply: a,
    cleanupSymbol: c,
    log: u,
    group: d,
    groupEnd: f
  } = t;
  function h(v, b) {
    var S, E;
    const w = s(v);
    if (!a(v, w)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((S = v == null ? void 0 : v.constructor) == null ? void 0 : S.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (w == null ? void 0 : w.id) ?? null,
      constructor: ((E = v == null ? void 0 : v.constructor) == null ? void 0 : E.name) ?? null
    });
    try {
      const I = ge(b) ?? ge(v.element);
      if (!I) {
        u("Missing root element", { tabId: n });
        return;
      }
      aE({ app: v, root: I, scene: w, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  l(h, "handleRender");
  function m(v) {
    Tg(v, c, u);
  }
  l(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      eE({
        tabId: n,
        tabIcon: r,
        moduleId: i,
        renderLabel: o,
        log: u
      });
    }), Hooks.on("renderSceneConfig", h), Hooks.on("closeSceneConfig", m), () => p();
  }
  l(g, "register");
  function p() {
    Hooks.off("renderSceneConfig", h), Hooks.off("closeSceneConfig", m);
  }
  return l(p, "unregister"), { register: g, unregister: p };
}
l(Ju, "createSceneConfigTabFactory");
function cE(e = {}) {
  const {
    tabId: t,
    tabLabel: n,
    getScene: i,
    isApplicable: r,
    renderContent: o,
    debugNamespace: s = "SceneConfigTab",
    onButtonCreate: a,
    onTabCreate: c,
    onAfterRender: u,
    logger: d = {},
    moduleId: f = "eidolon-utilities",
    tabIcon: h = "fa-solid fa-puzzle-piece"
  } = e ?? {};
  if (!t)
    throw new Error("createSceneConfigTabFactory requires a tabId.");
  if (typeof o != "function")
    throw new TypeError("createSceneConfigTabFactory requires a renderContent callback.");
  return {
    tabId: t,
    tabIcon: h,
    moduleId: f,
    renderContent: o,
    onButtonCreate: a,
    onTabCreate: c,
    onAfterRender: u,
    cleanupSymbol: Symbol(`EIDOLON_SCENE_CONFIG_TAB_CLEANUP_${t}`),
    resolveScene: typeof i == "function" ? i : () => null,
    canApply: typeof r == "function" ? r : () => !0,
    renderLabel: typeof n == "function" ? n : () => typeof n == "string" ? n : t,
    ...uE({ logger: d, debugNamespace: s })
  };
}
l(cE, "normalizeSceneConfigTabOptions");
function uE({ logger: e, debugNamespace: t }) {
  const n = P(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
l(uE, "normalizeSceneConfigLogger");
const dE = wi(Sc), fE = `modules/${x}/templates/time-trigger-scene-tab.html`, Os = P("time-triggers.scene-config-tab"), mE = Ju({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ l(() => C("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: Me,
  isApplicable: yE,
  renderContent: /* @__PURE__ */ l(({ app: e, scene: t, tab: n }) => gE(e, n, t), "renderContent"),
  logger: {
    log: $,
    group: br,
    groupEnd: vr
  }
});
function hE() {
  return $("Registering SceneConfig render hook"), mE.register();
}
l(hE, "registerSceneConfigHook");
function gE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = we(n) ? n : Me(e);
  Ms(e, t, i);
  const r = Wu(() => {
    Ms(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        Os.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
l(gE, "renderTimeTriggerTab");
async function Ms(e, t, n) {
  var r, o;
  const i = n ?? Me(e);
  br("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!we(i)) {
      const f = C(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, $("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const s = Sr(i);
    $("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: s.length
    });
    const a = C(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = Jw({
      scene: i,
      triggers: s,
      formatTime: og,
      getActionLabel: aw,
      buildActionSummaryParts: cw
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      Os.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${a}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(fE, c);
    } catch (f) {
      Os.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${a}</p>`;
      return;
    }
    t.innerHTML = d, pE(e, t, i);
  } finally {
    vr();
  }
}
l(Ms, "renderTimeTriggersTabContent");
function pE(e, t, n) {
  const i = n ?? Me(e);
  if (!we(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    $("Add trigger button clicked", { sceneId: i.id }), Nf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const c = Sr(i)[s];
      c && ($("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: s }), Nf(e, { trigger: c, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const s = Number(o.dataset.index);
      (await Xw({ scene: i, index: s })).changed && await Ms(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var a;
      const s = Number(o.dataset.index);
      await Qw({
        scene: i,
        index: s,
        isGM: ((a = game.user) == null ? void 0 : a.isGM) ?? !1,
        executeAction: dg
      });
    });
  });
}
l(pE, "bindTimeTriggerTabEvents");
function Nf(e, t = {}) {
  var s;
  const n = t.scene ?? null, i = n && we(n) ? n : Me(e);
  if (!we(i)) {
    Os.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  $("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((s = t.trigger) == null ? void 0 : s.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), dE({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ l(() => {
      var c, u;
      const a = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      a && Ms(e, a, i);
    }, "onSave")
  }).render({ force: !0 });
}
l(Nf, "openTriggerForm");
function yE(e, t) {
  var o, s, a, c, u;
  if (!e) return !1;
  const n = ((s = (o = foundry == null ? void 0 : foundry.applications) == null ? void 0 : o.sheets) == null ? void 0 : s.SceneConfig) ?? (globalThis == null ? void 0 : globalThis.SceneConfig);
  if (n && e instanceof n) return !0;
  const i = (a = e == null ? void 0 : e.constructor) == null ? void 0 : a.name;
  if (typeof i == "string" && i.includes("SceneConfig")) return !0;
  if (t) {
    const d = globalThis == null ? void 0 : globalThis.Scene;
    if (d && t instanceof d || (t == null ? void 0 : t.documentName) === "Scene" || (t == null ? void 0 : t.documentName) === "scenes" || (t == null ? void 0 : t.collection) === "scenes") return !0;
  }
  const r = ((c = e == null ? void 0 : e.options) == null ? void 0 : c.baseApplication) ?? ((u = e == null ? void 0 : e.options) == null ? void 0 : u.id);
  return !!(typeof r == "string" && r.includes("SceneConfig"));
}
l(yE, "isRecognizedSceneConfig");
const Zo = new gc(), xf = new bc(), bE = oe("time-triggers", {
  logger: { debug: $ }
});
function vE() {
  return bE.run(() => {
    $("Registering time trigger hooks"), Hooks.once("init", () => {
      _S(), BS(), $("Time trigger settings registered during init");
    }), hE(), $("Scene config hook registered"), xf.registerHooks(), $("Time automation hooks registered"), Hooks.once("ready", () => {
      HS(), $("Ready hook fired"), Zo.onReady(), xf.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      $("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), Zo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      $("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), Zo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      $("updateWorldTime hook received", { worldTime: e, diff: t }), Zo.onUpdateWorldTime(e, t);
    });
  });
}
l(vE, "registerTimeTriggerHooks");
vE();
const Je = x, Ag = "criteria", Ns = "state", SE = "criteriaVersion", wE = 1, Og = "enableCriteriaSurfaces";
let _f = !1;
const Mg = P("scene-criteria.settings");
function EE() {
  var e;
  if (!_f) {
    if (_f = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      Mg.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(Je, Og, {
      name: C("EIDOLON.SceneCriteria.EnableSurfacesSettingName", "Enable Criteria Editor Surfaces"),
      hint: C(
        "EIDOLON.SceneCriteria.EnableSurfacesSettingHint",
        "Show criteria authoring surfaces (Scene > Criteria tab and tile/light/wall editor controls). The Criteria Switcher remains available."
      ),
      scope: "world",
      config: !0,
      type: Boolean,
      default: !0,
      onChange: /* @__PURE__ */ l(() => {
        TE();
      }, "onChange")
    });
  }
}
l(EE, "registerSceneCriteriaSettings");
function Wo() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Je, Og);
  } catch (t) {
    Mg.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
l(Wo, "getCriteriaSurfacesEnabled");
function TE() {
  var o, s, a, c, u;
  const e = C("EIDOLON.SceneCriteria.ReloadPromptTitle", "Reload Required"), t = `<p>${C(
    "EIDOLON.SceneCriteria.ReloadPromptBody",
    "Changes to criteria editor surfaces require a reload. Reload now?"
  )}</p>`, n = typeof ((o = foundry == null ? void 0 : foundry.utils) == null ? void 0 : o.debouncedReload) == "function", i = /* @__PURE__ */ l(() => {
    n ? foundry.utils.debouncedReload() : window.location.reload();
  }, "reload"), r = (a = (s = foundry == null ? void 0 : foundry.applications) == null ? void 0 : s.api) == null ? void 0 : a.DialogV2;
  if (typeof (r == null ? void 0 : r.confirm) == "function") {
    r.confirm({
      window: { title: e },
      content: t
    }).then((d) => {
      d && i();
    });
    return;
  }
  if (typeof (Dialog == null ? void 0 : Dialog.confirm) == "function") {
    Dialog.confirm({
      title: e,
      content: t,
      yes: /* @__PURE__ */ l(() => i(), "yes"),
      no: /* @__PURE__ */ l(() => {
      }, "no")
    });
    return;
  }
  (u = (c = ui.notifications) == null ? void 0 : c.info) == null || u.call(
    c,
    C(
      "EIDOLON.SceneCriteria.ReloadNotice",
      "Please reload the world to apply criteria editor surface changes."
    )
  );
}
l(TE, "promptReloadForCriteriaSurfaces");
const xs = "Standard", CE = P("scene-criteria.storage");
function Ne(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Je, Ag);
  return t ? Ng(t) : [];
}
l(Ne, "getSceneCriteria");
async function Xa(e, t, n = {}) {
  var a;
  if (!(e != null && e.update)) return;
  const i = Ng(t), r = Re(((a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, Je, Ns)) ?? {}), o = Qa(r, i), s = { ...o };
  for (const c of Object.keys(r))
    Object.hasOwn(o, c) || (s[`-=${c}`] = null);
  await e.update({
    [`flags.${Je}.${Ag}`]: i,
    [`flags.${Je}.${SE}`]: wE,
    // Foundry deep-merges parent objects. Its `-=key` syntax is therefore required
    // to remove state members whose criteria were deleted or renamed.
    [`flags.${Je}.${Ns}`]: s
  }, n);
}
l(Xa, "setSceneCriteria");
function Vo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Ne(e), i = Re(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Je, Ns)) ?? {});
  return Qa(i, n);
}
l(Vo, "getSceneCriteriaState");
async function LE(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Ne(e), r = Qa(t, i);
  await e.setFlag(Je, Ns, r);
}
l(LE, "setSceneCriteriaState");
function Xu(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = _g(Ec(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: $g(),
    key: n,
    label: t,
    values: [xs],
    default: xs,
    order: 0
  };
}
l(Xu, "createSceneCriterion");
function Ng(e) {
  const t = Array.isArray(e) ? Re(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Qu(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
l(Ng, "sanitizeCriteria$1");
function Qu(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : $g(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? Ec(e.key) : Ec(o || `criterion-${Number(t) + 1}`), a = _g(s, n), c = IE(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? xs), c.includes(u) || c.unshift(u);
  const d = Number.isFinite(e.order) ? Number(e.order) : Number(t);
  return {
    id: i,
    key: a,
    label: o,
    values: c,
    default: u,
    order: d
  };
}
l(Qu, "sanitizeCriterion");
function Qa(e, t = []) {
  const n = e && typeof e == "object" ? Re(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
l(Qa, "sanitizeSceneCriteriaState");
function xg(e) {
  return Ne(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
l(xg, "getSceneCriteriaCategories");
function IE(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(xs), n;
}
l(IE, "sanitizeCriterionValues");
function Ec(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
l(Ec, "slugifyCriterionKey$1");
function _g(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
l(_g, "ensureUniqueCriterionKey");
function $g() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
l($g, "generateCriterionId");
function Pg(e) {
  var t, n;
  CE.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    C(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
l(Pg, "notifyPersistError");
function kE(e) {
  const t = Qu(e, 0, /* @__PURE__ */ new Set()) ?? Xu(C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
l(kE, "createCategoryEditorState");
function AE({ state: e, isNew: t, keyIsCustom: n }) {
  const i = Array.isArray(e == null ? void 0 : e.values) ? e.values : [];
  return {
    isNew: t,
    key: (e == null ? void 0 : e.key) ?? "",
    label: (e == null ? void 0 : e.label) ?? "",
    defaultValue: (e == null ? void 0 : e.default) ?? "",
    values: i.map((r, o) => ({
      index: o,
      value: r,
      selected: r === (e == null ? void 0 : e.default)
    })),
    hasValues: i.length > 0,
    labels: NE(t),
    keyIsCustom: n
  };
}
l(AE, "buildCategoryEditorContext");
function OE(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = Dg(e), a = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return Qu(
    {
      id: t.id,
      key: r,
      label: i,
      values: o,
      default: a,
      order: Number(t.order ?? 0)
    },
    0,
    /* @__PURE__ */ new Set()
  );
}
l(OE, "readCategoryEditorStateFromForm");
function Dg(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
l(Dg, "readCriterionValuesFromForm");
function Nr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
l(Nr, "slugifyCriterionKey");
function ME(e) {
  return (e == null ? void 0 : e.key) !== Nr(e == null ? void 0 : e.label);
}
l(ME, "isCustomCriterionKey");
function NE(e) {
  return {
    label: C("EIDOLON.SceneCriteria.CategoryNameLabel", "Criterion Label"),
    key: C("EIDOLON.SceneCriteria.CriteriaKey", "Key"),
    values: C("EIDOLON.SceneCriteria.ValuesLabel", "Allowed Values"),
    default: C("EIDOLON.SceneCriteria.DefaultValue", "Default Value"),
    empty: C(
      "EIDOLON.SceneCriteria.ValueListEmpty",
      "No values have been added to this criterion."
    ),
    addValue: C("EIDOLON.SceneCriteria.AddValue", "Add Value"),
    removeValue: C("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"),
    valuePlaceholder: C("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value"),
    resetAutoKey: C("EIDOLON.SceneCriteria.ResetAutoKey", "Reset to Auto"),
    save: e ? C("EIDOLON.SceneCriteria.CreateCategory", "Add Criterion") : C("EIDOLON.SceneCriteria.SaveCategory", "Save Criterion"),
    cancel: C("EIDOLON.SceneCriteria.CancelEdit", "Cancel")
  };
}
l(NE, "buildCategoryEditorLabels");
function xE(e, {
  keyIsCustom: t,
  onSubmit: n,
  onAddValue: i,
  onLabelInput: r,
  onKeyInput: o,
  onResetAutoKey: s,
  onRemoveValue: a,
  onValuesChanged: c,
  onCancel: u
}) {
  var d, f, h, m, g;
  e.addEventListener("submit", n), (d = e.querySelector('[data-action="add-value"]')) == null || d.addEventListener("click", i), (f = e.querySelector('input[name="criterionLabel"]')) == null || f.addEventListener("input", r), (h = e.querySelector('input[name="criterionKey"]')) == null || h.addEventListener("input", o), (m = e.querySelector('[data-action="reset-auto-key"]')) == null || m.addEventListener("click", s), e.querySelectorAll('[data-action="remove-value"]').forEach((p) => {
    p.addEventListener("click", a);
  }), e.querySelectorAll('input[name="criterionValues"]').forEach((p) => {
    p.addEventListener("input", c);
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), Tc(e, t), _s(e);
}
l(xE, "bindCategoryEditorForm");
function _E(e, { onRemoveValue: t, onValuesChanged: n }) {
  var a, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (a = i.querySelector(".scene-criterion-editor__empty")) == null || a.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = Nt(C("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), s = Nt(C("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${s}" title="${s}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), _s(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
l(_E, "appendCriterionValueRow");
function $E(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = C(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
l($E, "ensureCriterionValueEmptyState");
function Tc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
l(Tc, "syncAutoKeyButton");
function _s(e) {
  var s, a;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((a = (s = t.value) == null ? void 0 : s.trim) == null ? void 0 : a.call(s)) ?? "", i = Dg(e), r = t.dataset.emptyLabel || C("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
  if (t.innerHTML = "", !i.length) {
    const c = document.createElement("option");
    c.value = "", c.textContent = r, c.selected = !0, t.appendChild(c);
    return;
  }
  const o = i.includes(n) ? n : i[0];
  for (const c of i) {
    const u = document.createElement("option");
    u.value = c, u.textContent = c, u.selected = c === o, t.appendChild(u);
  }
}
l(_s, "syncDefaultOptions");
var Hh, Ce, it, gr, Fg, $a, Pa, Da, Fa, Ra, lo, Ba, co, Rg;
const Bt = class Bt extends He(Be) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: s, ...a } = n ?? {};
    super(a);
    O(this, gr);
    O(this, Ce, null);
    O(this, it, !1);
    O(this, $a, /* @__PURE__ */ l(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = OE(i, y(this, Ce));
      r && (k(this, Ce, r), await N(this, gr, Rg).call(this), this.close());
    }, "#onSubmit"));
    O(this, Pa, /* @__PURE__ */ l((n) => {
      var s;
      if (y(this, it)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((s = this.element) == null ? void 0 : s.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Nr(i.value));
    }, "#onLabelInput"));
    O(this, Da, /* @__PURE__ */ l((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), s = Nr(o instanceof HTMLInputElement ? o.value : ""), a = Nr(i.value);
      k(this, it, a !== s), i.value = a, Tc(r, y(this, it));
    }, "#onKeyInput"));
    O(this, Fa, /* @__PURE__ */ l((n) => {
      var s, a;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Nr(r instanceof HTMLInputElement ? r.value : ""), k(this, it, !1), Tc(i, y(this, it)));
    }, "#onResetAutoKey"));
    O(this, Ra, /* @__PURE__ */ l((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && _E(i, {
        onRemoveValue: y(this, lo),
        onValuesChanged: y(this, co)
      });
    }, "#onAddValue"));
    O(this, lo, /* @__PURE__ */ l((n) => {
      var r, o, s, a;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      i instanceof HTMLFormElement && ($E(i), _s(i));
    }, "#onRemoveValue"));
    O(this, Ba, /* @__PURE__ */ l((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, co, /* @__PURE__ */ l((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && _s(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, k(this, Ce, N(this, gr, Fg).call(this)), k(this, it, ME(y(this, Ce)));
  }
  async _prepareContext() {
    return AE({
      state: y(this, Ce),
      isNew: this.isNew,
      keyIsCustom: y(this, it)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && xE(r, {
      keyIsCustom: y(this, it),
      onSubmit: y(this, $a),
      onAddValue: y(this, Ra),
      onLabelInput: y(this, Pa),
      onKeyInput: y(this, Da),
      onResetAutoKey: y(this, Fa),
      onRemoveValue: y(this, lo),
      onValuesChanged: y(this, co),
      onCancel: y(this, Ba)
    });
  }
};
Ce = new WeakMap(), it = new WeakMap(), gr = new WeakSet(), Fg = /* @__PURE__ */ l(function() {
  return kE(this.criterion);
}, "#initializeState"), $a = new WeakMap(), Pa = new WeakMap(), Da = new WeakMap(), Fa = new WeakMap(), Ra = new WeakMap(), lo = new WeakMap(), Ba = new WeakMap(), co = new WeakMap(), Rg = /* @__PURE__ */ l(async function() {
  if (!this.scene) return;
  const n = Ne(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === y(this, Ce).id);
  i < 0 ? (y(this, Ce).order = n.length, n.push(y(this, Ce))) : (y(this, Ce).order = n[i].order, n.splice(i, 1, y(this, Ce)));
  try {
    await Xa(this.scene, n), this.onSave && await this.onSave(y(this, Ce));
  } catch (r) {
    Pg(r);
  }
}, "#persist"), l(Bt, "CategoryEditorApplication"), j(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${Je}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Hh = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : Hh.classes) ?? [], "standard-form", "themed"])
    ),
    window: {
      title: C("EIDOLON.SceneCriteria.EditCategory", "Edit Criterion"),
      resizable: !1
    },
    position: {
      width: 460,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Bt, "PARTS", {
  content: {
    template: `modules/${Je}/templates/scene-criteria-editor.html`
  }
});
let Cc = Bt;
const PE = `modules/${Je}/templates/scene-criteria-tab.html`, Ni = P("scene-criteria.config-tab"), Lc = {
  log: Ni.debug.bind(Ni),
  group: Ni.debug.bind(Ni),
  groupEnd: /* @__PURE__ */ l(() => {
  }, "groupEnd")
}, DE = wi(Cc), FE = Ju({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ l(() => C("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: Me,
  isApplicable: /* @__PURE__ */ l(() => Wo(), "isApplicable"),
  renderContent: /* @__PURE__ */ l(({ app: e, tab: t, scene: n }) => BE(e, t, n), "renderContent"),
  logger: Lc
});
function RE() {
  return FE.register();
}
l(RE, "registerSceneCriteriaConfigHook");
function BE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = we(n) ? n : Me(e);
  Li(e, t, i);
}
l(BE, "renderCriteriaTab");
async function Li(e, t, n) {
  var r, o;
  const i = n ?? Me(e);
  Lc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!we(i)) {
      const d = C(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const s = Ne(i).sort((d, f) => d.order - f.order), a = Vo(i, s), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(PE, {
      description: C(
        "EIDOLON.SceneCriteria.Description",
        "Define scene criteria dimensions and allowed values used by matching rules."
      ),
      labels: {
        list: C("EIDOLON.SceneCriteria.CategoryListLabel", "Scene Criteria"),
        empty: C(
          "EIDOLON.SceneCriteria.CategoryListEmpty",
          "No criteria configured for this scene."
        ),
        add: C("EIDOLON.SceneCriteria.AddCategory", "Add Criterion"),
        edit: C("EIDOLON.SceneCriteria.EditCategory", "Edit Criterion"),
        remove: C("EIDOLON.SceneCriteria.RemoveCategory", "Remove Criterion"),
        moveUp: C("EIDOLON.SceneCriteria.MoveUp", "Move Up"),
        moveDown: C("EIDOLON.SceneCriteria.MoveDown", "Move Down"),
        values: C("EIDOLON.SceneCriteria.ValuesLabel", "Allowed Values"),
        unnamed: C("EIDOLON.SceneCriteria.UnnamedCategory", "Unnamed Criterion")
      },
      summary: {
        criteriaCount: s.length,
        valueCount: s.reduce((d, f) => d + f.values.length, 0)
      },
      criteria: s.map((d, f) => {
        var h, m;
        return {
          id: d.id,
          label: d.label,
          displayName: ((m = (h = d.label) == null ? void 0 : h.trim) == null ? void 0 : m.call(h)) || C("EIDOLON.SceneCriteria.UnnamedCategory", "Unnamed Criterion"),
          hasValues: d.values.length > 0,
          values: d.values.map((g) => ({
            value: g,
            isCurrent: (a[d.key] ?? d.default) === g
          })),
          valueCountLabel: qE(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, HE(e, t, i);
  } catch (s) {
    Ni.error("Failed to render criteria tab.", s, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    Lc.groupEnd();
  }
}
l(Li, "renderCriteriaTabContent");
function HE(e, t, n) {
  const i = n ?? Me(e);
  if (!we(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    $f(e, {
      scene: i,
      criterion: Xu(
        C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ l(() => Li(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const a = Ne(i).find((c) => c.id === s);
      a && $f(e, {
        scene: i,
        criterion: a,
        onSave: /* @__PURE__ */ l(() => Li(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Ol(i, (c) => {
        const u = c.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (c.splice(u, 1), Ml(c), !0);
      }) && await Li(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Ol(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), Ml(c), !0;
      }) && await Li(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Ol(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), Ml(c), !0;
      }) && await Li(e, t, i);
    });
  });
}
l(HE, "bindCriteriaTabEvents");
async function Ol(e, t) {
  const n = Ne(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await Xa(e, n, { render: !1 }), !0;
  } catch (r) {
    return Pg(r), !1;
  }
}
l(Ol, "mutateCriteria");
function $f(e, t = {}) {
  const n = t.scene ?? null, i = n && we(n) ? n : Me(e);
  if (!we(i))
    return;
  DE({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
l($f, "openCriterionEditor");
function Ml(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
l(Ml, "reindexCriteriaOrder");
function qE(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      Ni.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
l(qE, "formatValueCount");
let Pf = !1;
const jE = P("scene-criteria"), UE = oe("scene-criteria", { logger: jE });
function WE() {
  return UE.run(() => {
    Hooks.once("init", () => {
      EE();
    }), Hooks.once("ready", () => {
      Wo() && (Pf || (RE(), Pf = !0));
    });
  });
}
l(WE, "registerSceneCriteriaHooks");
WE();
const X = x, Bg = "criteriaEngineVersion", di = "fileIndex", fi = "tileCriteria", Zu = {
  LEGACY: 1,
  CRITERIA: 2
}, Ic = Zu.CRITERIA;
function Hg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, Bg)) ?? Zu.LEGACY;
}
l(Hg, "getSceneEngineVersion");
function VE(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const a of n)
    o[a] = t[a];
  const s = Df(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const a = { ...o };
    for (const c of i) {
      if (!(c in a)) continue;
      a[c] = r[c] ?? "Standard";
      const u = Df(e, a, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
l(VE, "findBestMatch");
function Df(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
l(Df, "findExactMatch");
function GE(e, t) {
  if (!(e != null && e.length)) return -1;
  let n = -1, i = -1;
  for (let r = 0; r < e.length; r += 1) {
    const o = e[r] ?? {}, s = Object.keys(o);
    if (s.length === 0) {
      i < 0 && (n = r, i = 0);
      continue;
    }
    let a = !0;
    for (const c of s)
      if (o[c] !== t[c]) {
        a = !1;
        break;
      }
    a && s.length > i && (n = r, i = s.length);
  }
  return n;
}
l(GE, "findFileIndex");
function hs(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
l(hs, "isPlainObject$2");
function Ff(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
l(Ff, "deepClone");
function zE(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!hs(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
l(zE, "deletePath");
function qg(e, t) {
  const n = Ff(e ?? {});
  if (!hs(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      zE(n, i.slice(2));
      continue;
    }
    hs(r) && hs(n[i]) ? n[i] = qg(n[i], r) : n[i] = Ff(r);
  }
  return n;
}
l(qg, "fallbackMerge");
function KE(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : qg(e, t);
}
l(KE, "defaultMerge");
function YE(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
l(YE, "criteriaMatch");
function jg(e, t, n, i) {
  const r = i ?? KE;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let a = 0; a < t.length; a += 1) {
    const c = t[a];
    if (YE(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      s.push({ specificity: u, index: a, delta: c == null ? void 0 : c.delta });
    }
  }
  s.sort((a, c) => a.specificity - c.specificity || a.index - c.index);
  for (const a of s)
    a.delta && (o = r(o, a.delta));
  return o;
}
l(jg, "resolveRules");
function Za(e = null) {
  var i;
  const t = (game == null ? void 0 : game.user) ?? null;
  if (!t) return !1;
  if (t.isGM) return !0;
  const n = e ?? ((i = game == null ? void 0 : game.scenes) == null ? void 0 : i.viewed) ?? null;
  if (!n) return !1;
  if (typeof n.canUserModify == "function")
    try {
      return !!n.canUserModify(t, "update");
    } catch {
    }
  if (typeof n.testUserPermission == "function")
    try {
      return !!n.testUserPermission(t, "OWNER");
    } catch {
    }
  return !!n.isOwner;
}
l(Za, "canManageCriteria");
function JE(e = null) {
  if (!Za(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
l(JE, "requireCriteriaAccess");
const Rf = 200;
function Ug(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
l(Ug, "getCollectionSize");
function ft() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
l(ft, "nowMs");
function Wg(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
l(Wg, "uniqueStringKeys");
function XE(e, t = Rf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : Rf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
l(XE, "chunkArray");
function xi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
l(xi, "isPlainObject$1");
function kc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!kc(e[n], t[n])) return !1;
    return !0;
  }
  if (xi(e) || xi(t)) {
    if (!xi(e) || !xi(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!kc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
l(kc, "areValuesEqual");
function lr(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  if (!t) return "";
  const n = t.replace(/\\/g, "/");
  try {
    return decodeURIComponent(n);
  } catch {
    return n;
  }
}
l(lr, "normalizeFilePath");
function Vg(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
l(Vg, "getFilePath");
function ed(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = lr(Vg(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
    t.set(o, s + 1);
    const a = {
      indexHint: i
    };
    return r && (a.path = r, a.occurrence = s), {
      index: i,
      path: r,
      occurrence: s,
      target: a,
      label: r.split("/").pop() || `File ${i + 1}`
    };
  });
}
l(ed, "buildTileFileEntries");
function An(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = ed(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
l(An, "createTileTargetFromIndex");
function el(e) {
  if (!e || typeof e != "object") return null;
  const t = lr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
l(el, "normalizeTileTarget");
function Hr(e, t) {
  const n = el(e);
  if (!n) return -1;
  const i = ed(t);
  if (!i.length) return -1;
  if (n.path) {
    const r = i.filter((o) => o.path === n.path);
    if (r.length > 0) {
      const o = Number.isInteger(n.occurrence) ? n.occurrence : 0;
      if (r[o]) return r[o].index;
      if (Number.isInteger(n.indexHint)) {
        const s = r.find((a) => a.index === n.indexHint);
        if (s) return s.index;
      }
      return r[0].index;
    }
  }
  return Number.isInteger(n.indexHint) && n.indexHint < i.length ? n.indexHint : -1;
}
l(Hr, "resolveTileTargetIndex");
function On(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
l(On, "sanitizeCriteria");
function QE(e) {
  return Object.entries(On(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
l(QE, "serializeCriteria");
function ZE(e) {
  return Object.keys(On(e)).length;
}
l(ZE, "getCriteriaSpecificity");
function eT(e, t) {
  const n = On(e), i = On(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
l(eT, "areCriteriaCompatible");
function tT(e, t) {
  const n = Hr(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = el(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
l(tT, "getTargetIdentity");
function Gg(e, t = {}) {
  var a;
  const n = Array.isArray(t.files) ? t.files : [], i = yi(e, { files: n });
  if (!((a = i == null ? void 0 : i.variants) != null && a.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: On(c.criteria),
    specificity: ZE(c.criteria),
    criteriaSignature: QE(c.criteria),
    targetIdentity: tT(c.target, n)
  })), o = [], s = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !eT(u.criteria, f.criteria)) continue;
      if (!(!!u.targetIdentity && u.targetIdentity === f.targetIdentity)) {
        o.push({
          leftIndex: u.index,
          rightIndex: f.index,
          type: u.criteriaSignature === f.criteriaSignature ? "equivalent" : "overlap",
          specificity: u.specificity
        });
        continue;
      }
      u.criteriaSignature === f.criteriaSignature && s.push({
        leftIndex: u.index,
        rightIndex: f.index,
        type: "duplicate"
      });
    }
  }
  return {
    errors: o,
    warnings: s
  };
}
l(Gg, "detectTileCriteriaConflicts");
function nT(e, t) {
  if (!e || typeof e != "object") return null;
  let n = el(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = An(t, i));
  }
  return n ? {
    criteria: On(e.criteria),
    target: n
  } : null;
}
l(nT, "normalizeTileVariant");
function zg(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: On(c),
    target: An(n, u)
  })).filter((c) => c.target);
  if (!i.length) return null;
  const r = i.find((c) => Object.keys(c.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let s = null;
  const a = Number(t.defaultFileIndex);
  return Number.isInteger(a) && a >= 0 && (s = An(n, a)), s || (s = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: s
  };
}
l(zg, "buildTileCriteriaFromFileIndex");
function yi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return zg(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => nT(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = el(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = An(n, o));
  }
  if (!r) {
    const o = i.find((s) => Object.keys(s.criteria).length === 0);
    r = (o == null ? void 0 : o.target) ?? i[0].target;
  }
  return {
    strategy: "select-one",
    variants: i,
    defaultTarget: r
  };
}
l(yi, "normalizeTileCriteria");
let $s = /* @__PURE__ */ new WeakMap();
function iT(e, t) {
  const n = yi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const s = On(o.criteria), a = Hr(o.target, t);
    return !Number.isInteger(a) || a < 0 ? null : {
      criteria: s,
      keys: Object.keys(s),
      targetIndex: a
    };
  }).filter(Boolean), r = Hr(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
l(iT, "compileTileMatcher");
function rT(e, t, n) {
  const i = $s.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = iT(t, n);
  return $s.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
l(rT, "getCompiledTileMatcher");
function oT(e, t) {
  if (!e) return -1;
  let n = -1, i = -1;
  for (const r of e.variants) {
    const o = r.keys;
    let s = !0;
    for (const a of o)
      if (r.criteria[a] !== (t == null ? void 0 : t[a])) {
        s = !1;
        break;
      }
    s && o.length > i && (i = o.length, n = r.targetIndex);
  }
  return n >= 0 ? n : e.defaultIndex;
}
l(oT, "selectTileFileIndexFromCompiled");
function Bf(e = null) {
  e ? $s.delete(e) : $s = /* @__PURE__ */ new WeakMap();
}
l(Bf, "invalidateTileMatcherCache");
function sT({ extractKeys: e, label: t = "doc" }) {
  let n = /* @__PURE__ */ new WeakMap();
  function i(a, c) {
    const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
    for (const f of c) {
      const h = e(f);
      if (h) {
        d.add(f.id);
        for (const m of h)
          u.has(m) || u.set(m, /* @__PURE__ */ new Set()), u.get(m).add(f.id);
      }
    }
    return { collection: c, keyToDocIds: u, allDocIds: d };
  }
  l(i, "build");
  function r(a, c) {
    const u = n.get(a);
    if ((u == null ? void 0 : u.collection) === c) return u;
    const d = i(a, c);
    return n.set(a, d), d;
  }
  l(r, "get");
  function o(a, c, u) {
    const d = Wg(u), f = r(a, c);
    if (!d.length)
      return typeof (c == null ? void 0 : c.get) == "function" ? Array.from(f.allDocIds).map((m) => c.get(m)).filter(Boolean) : Array.from(c ?? []).filter((m) => f.allDocIds.has(m.id));
    const h = /* @__PURE__ */ new Set();
    for (const m of d) {
      const g = f.keyToDocIds.get(m);
      if (g)
        for (const p of g) h.add(p);
    }
    return h.size ? typeof (c == null ? void 0 : c.get) == "function" ? Array.from(h).map((m) => c.get(m)).filter(Boolean) : Array.from(c ?? []).filter((m) => h.has(m.id)) : [];
  }
  l(o, "getAffectedDocs");
  function s(a = null) {
    a ? n.delete(a) : n = /* @__PURE__ */ new WeakMap();
  }
  return l(s, "invalidate"), { getAffectedDocs: o, invalidate: s };
}
l(sT, "createDependencyIndexManager");
async function Kg(e, t, n, i) {
  const r = XE(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
l(Kg, "updateDocumentsInChunks");
const aT = P("criteria-engine.tiles");
function lT(e, t, n) {
  const i = e.getFlag(X, fi) ?? e.getFlag(X, di);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = cT(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return aT.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const s = uT(e, r, o);
  return s || (n.skipped.unchanged += 1, null);
}
l(lT, "buildTileCriteriaUpdate");
function cT(e, t, n, i) {
  const r = rT(e, t, n);
  return oT(r, i);
}
l(cT, "resolveMatchedFileIndex");
function uT(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, s = t.some((p, v) => !!(p != null && p.selected) != (v === n)), a = lr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Vg(t[n]), u = lr(c), d = !!u && u !== a;
  if (!s && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return s && (f["flags.monks-active-tiles.files"] = t.map((p, v) => ({
    ...p,
    selected: v === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
l(uT, "buildTileUpdatePayload");
const dT = 2, fT = 6e4, mT = 5e3, hT = 4096 * 4096;
function gT(e, t, n) {
  var o, s, a, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = ST(e, t, u._id), f = ((s = d == null ? void 0 : d.texture) == null ? void 0 : s.src) ?? ((c = (a = d == null ? void 0 : d._source) == null ? void 0 : a.texture) == null ? void 0 : c.src);
    f && i.set(lr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
l(gT, "collectTileTextureTransitionSources");
async function pT(e) {
  var s;
  const t = [...e];
  let n = 0;
  const i = (s = canvas == null ? void 0 : canvas.app) == null ? void 0 : s.renderer;
  async function r() {
    var a, c, u;
    for (; t.length > 0; ) {
      const d = t.shift();
      try {
        const f = await yT(d);
        if (!f) continue;
        const h = Number((f == null ? void 0 : f.width) ?? ((a = f == null ? void 0 : f.baseTexture) == null ? void 0 : a.width) ?? 0), m = Number((f == null ? void 0 : f.height) ?? ((c = f == null ? void 0 : f.baseTexture) == null ? void 0 : c.height) ?? 0), g = h * m, p = g > 0 && g <= hT;
        i && ((u = f == null ? void 0 : f.baseTexture) != null && u.valid) && p && i.texture.bind(f.baseTexture), n++, await new Promise((v) => requestAnimationFrame(v));
      } catch {
      }
    }
  }
  l(r, "worker");
  const o = Math.min(dT, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
l(pT, "preloadTexturesThrottled");
function yT(e) {
  let t;
  const n = new Promise((i) => {
    t = setTimeout(() => i(null), mT);
  });
  return Promise.race([loadTexture(e), n]).finally(() => clearTimeout(t));
}
l(yT, "loadTextureWithTimeout");
function bT(e, t, { log: n = /* @__PURE__ */ l(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var a;
    const r = (a = game.scenes) == null ? void 0 : a.get(i);
    if (!r) return;
    const o = vT(r);
    let s = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), s++;
        } catch {
        }
    s > 0 && n(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, fT);
}
l(bT, "scheduleTextureCleanup");
function vT(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const s of n) {
    const a = ((i = s.texture) == null ? void 0 : i.src) ?? ((o = (r = s._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    a && t.add(lr(a));
  }
  return t;
}
l(vT, "collectActiveTextureSources");
function ST(e, t, n) {
  var o, s, a;
  if (!n) return null;
  const i = (s = (o = e == null ? void 0 : e.tiles) == null ? void 0 : o.get) == null ? void 0 : s.call(o, n);
  if (i) return i;
  const r = (a = e == null ? void 0 : e.getEmbeddedDocument) == null ? void 0 : a.call(e, "Tile", n);
  if (r) return r;
  if (t && typeof t.get == "function") {
    const c = t.get(n);
    if (c) return c;
  }
  if (t && typeof t[Symbol.iterator] == "function") {
    for (const c of t)
      if ((c == null ? void 0 : c._id) === n || (c == null ? void 0 : c.id) === n) return c;
  }
  return null;
}
l(ST, "getTileDocumentById");
const wT = P("criteria-engine.tiles"), Nl = /* @__PURE__ */ l((e, t = {}) => wT.debug(e, t), "log"), ET = 4096 * 4096, Yg = sT({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, fi) ?? e.getFlag(X, di);
    if (!t) return null;
    const n = yi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const s of Object.keys(o.criteria ?? {}))
        s && i.push(s);
    return i;
  }
});
function TT(e = null, t = null) {
  Yg.invalidate(e ?? void 0), t ? Bf(t) : e || Bf(null);
}
l(TT, "invalidateTileCriteriaCaches");
async function Jg(e, t, n = {}) {
  var c, u;
  const i = ft(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    skipped: {
      unaffected: 0,
      noCriteria: 0,
      noFiles: 0,
      noMatch: 0,
      unchanged: 0
    },
    durationMs: 0
  };
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t)
    return r.durationMs = ft() - i, r;
  const o = t.getEmbeddedCollection("Tile") ?? [];
  r.total = Ug(o);
  const s = Yg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = ft() - i, r;
  const a = [];
  for (const d of s) {
    const f = lT(d, e, r);
    f && (a.push(f), (u = f.texture) != null && u.src && Nl("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (a.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = gT(t, o, a), h = a.some((p) => {
      var w, S, E, I;
      if (!((w = p.texture) != null && w.src)) return !1;
      const v = ((E = (S = t.tiles) == null ? void 0 : S.get) == null ? void 0 : E.call(S, p._id)) ?? ((I = o == null ? void 0 : o.get) == null ? void 0 : I.call(o, p._id));
      return Number((v == null ? void 0 : v.width) ?? 0) * Number((v == null ? void 0 : v.height) ?? 0) > ET;
    });
    if (f.length > 1 && !h) {
      const p = await pT(f);
      p > 0 && Nl("Pre-loaded tile textures.", { preloaded: p, total: f.length });
    }
    const g = a.filter((p) => {
      var v;
      return !!((v = p.texture) != null && v.src);
    }).length > 1 ? 1 : n.chunkSize;
    r.chunks = await Kg(t, "Tile", a, g), r.updated = a.length, d.size > 0 && bT(t, d, { log: Nl });
  }
  return r.durationMs = ft() - i, r;
}
l(Jg, "updateTiles");
const CT = P("criteria-engine.hooks-registry"), qr = [];
function Xg(e) {
  typeof e == "function" && (qr.includes(e) || qr.push(e));
}
l(Xg, "registerHiddenLightProvider");
function LT(e) {
  const t = qr.indexOf(e);
  t >= 0 && qr.splice(t, 1);
}
l(LT, "unregisterHiddenLightProvider");
function IT(e = ((n) => (n = ((t) => (t = globalThis.game) == null ? void 0 : t.scenes)()) == null ? void 0 : n.viewed)()) {
  const i = /* @__PURE__ */ new Set();
  for (const r of qr)
    try {
      const o = r(e);
      if (Array.isArray(o))
        for (const s of o)
          s && i.add(s);
    } catch (o) {
      CT.warn("Hidden light provider failed.", { error: o });
    }
  return i;
}
l(IT, "getHiddenLightIds");
const td = /* @__PURE__ */ new Map(), jr = [];
function xr(e) {
  e != null && e.tag && td.set(e.tag, { ...e });
}
l(xr, "registerTileConvention");
function kT(e) {
  td.delete(e);
}
l(kT, "unregisterTileConvention");
function Qg() {
  return td;
}
l(Qg, "getTileConventions");
function AT(e) {
  typeof e == "function" && (jr.includes(e) || jr.push(e));
}
l(AT, "registerIndexingHook");
function OT(e) {
  const t = jr.indexOf(e);
  t >= 0 && jr.splice(t, 1);
}
l(OT, "unregisterIndexingHook");
function MT() {
  return jr;
}
l(MT, "getIndexingHooks");
function Zg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (xi(o) && xi(s)) {
      const a = Zg(s, { _id: t._id, ...o });
      if (!a) continue;
      const c = Object.keys(a).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = a[u];
      }
      continue;
    }
    kc(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
l(Zg, "buildChangedPayload");
let Ps = /* @__PURE__ */ new WeakMap();
function NT(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = Ps.get(e);
  if (r && n.every((s) => r.collectionsByType.get(s) === t.get(s)))
    return r;
  const o = $T(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return Ps.set(e, o), o;
}
l(NT, "getPlaceableDependencyIndex");
function xT(e, t, n) {
  if (!t || !e) return [];
  const i = Wg(n);
  if (!i.length)
    return typeof e.get == "function" ? Array.from(t.allDocIds).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => t.allDocIds.has(o.id));
  const r = /* @__PURE__ */ new Set();
  for (const o of i) {
    const s = t.keyToDocIds.get(o);
    if (s)
      for (const a of s) r.add(a);
  }
  return r.size ? typeof e.get == "function" ? Array.from(r).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => r.has(o.id)) : [];
}
l(xT, "getDocsForChangedKeys");
function _T(e = null) {
  e ? Ps.delete(e) : Ps = /* @__PURE__ */ new WeakMap();
}
l(_T, "invalidatePlaceableDependencyIndex");
function $T(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        s.add(c.id);
        for (const d of PT(u))
          a.has(d) || a.set(d, /* @__PURE__ */ new Set()), a.get(d).add(c.id);
      }
    }
    i.set(r, {
      allDocIds: s,
      keyToDocIds: a
    });
  }
  return {
    collectionsByType: e,
    byType: i
  };
}
l($T, "buildPlaceableDependencyIndex");
function PT(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
l(PT, "getPresetDependencyKeys");
const gs = x, ps = "lightCriteria";
function wr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = Hf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = qf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = Hf(n), o = qf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
l(wr, "sanitizeCriteriaCategories");
function Ei(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
l(Ei, "computeCriteriaMappingKey");
function ep(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = wr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
l(ep, "sanitizeCurrentSelection");
function nd() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
l(nd, "generateCriteriaMappingId");
function Hf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
l(Hf, "normalizeCategoryId");
function qf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
l(qf, "normalizeCategoryValue");
function tp(e, t, {
  sanitizeConfigPayload: n,
  invalidConfigMessage: i = "Invalid configuration payload."
}) {
  const r = n(t);
  if (!r)
    throw new Error(i);
  return {
    ...e,
    base: r
  };
}
l(tp, "setCriteriaMappingBase");
function np(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: s = nd,
  emptyCategoriesMessage: a = "Cannot create a mapping without at least one category selection.",
  invalidConfigMessage: c = "Invalid configuration payload.",
  sanitizeFailedMessage: u = "Failed to sanitize criteria mapping entry."
}) {
  const d = wr(t);
  if (!d)
    throw new Error(a);
  const f = r(n);
  if (!f)
    throw new Error(c);
  const h = Ei(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((w) => (w == null ? void 0 : w.key) === h), p = g >= 0 ? m[g] : null, v = typeof (p == null ? void 0 : p.id) == "string" && p.id.trim() ? p.id.trim() : s(), b = o({
    id: v,
    key: h,
    categories: d,
    config: f,
    label: typeof i == "string" ? i : (p == null ? void 0 : p.label) ?? null,
    updatedAt: Date.now()
  });
  if (!b)
    throw new Error(u);
  return g >= 0 ? m[g] = b : m.push(b), {
    ...e,
    mappings: m
  };
}
l(np, "upsertCriteriaMapping");
function ip(e, t, n, i, {
  replaceExisting: r = !1,
  sanitizeConfigPayload: o,
  sanitizeMappingEntry: s,
  missingIdMessage: a = "A mapping id is required to retarget criteria.",
  emptyCategoriesMessage: c = "Cannot retarget mapping without at least one category selection.",
  invalidConfigMessage: u = "Invalid configuration payload.",
  missingMappingMessage: d = "The selected mapping no longer exists.",
  conflictMessage: f = "A mapping already exists for the selected criteria.",
  sanitizeFailedMessage: h = "Failed to sanitize updated mapping."
}) {
  const m = typeof t == "string" ? t.trim() : "";
  if (!m)
    throw new Error(a);
  const g = wr(n);
  if (!g)
    throw new Error(c);
  const p = o(i);
  if (!p)
    throw new Error(u);
  const v = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = v.findIndex((M) => (M == null ? void 0 : M.id) === m);
  if (b < 0)
    throw new Error(d);
  const w = Ei(g), S = v.findIndex(
    (M, _) => _ !== b && (M == null ? void 0 : M.key) === w
  );
  if (S >= 0 && !r)
    throw new Error(f);
  const E = Date.now(), I = v[b], T = s({
    ...I,
    id: m,
    key: w,
    categories: g,
    config: p,
    updatedAt: E
  });
  if (!T)
    throw new Error(h);
  v[b] = T;
  let L = null;
  if (S >= 0) {
    const [M] = v.splice(S, 1);
    L = (M == null ? void 0 : M.id) ?? null;
  }
  let A = (e == null ? void 0 : e.current) ?? null;
  return A && typeof A == "object" && (A.mappingId === m ? A = {
    ...A,
    mappingId: m,
    categories: g,
    updatedAt: E
  } : L && A.mappingId === L && (A = {
    ...A,
    mappingId: m,
    categories: g,
    updatedAt: E
  })), {
    ...e,
    mappings: v,
    current: A
  };
}
l(ip, "retargetCriteriaMapping");
function rp(e, t, {
  missingIdMessage: n = "A mapping id is required to remove a mapping."
} = {}) {
  const i = typeof t == "string" ? t.trim() : "";
  if (!i)
    throw new Error(n);
  const r = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], o = r.findIndex((a) => (a == null ? void 0 : a.id) === i);
  if (o < 0) return e;
  r.splice(o, 1);
  let s = (e == null ? void 0 : e.current) ?? null;
  return (s == null ? void 0 : s.mappingId) === i && (s = null), {
    ...e,
    mappings: r,
    current: s
  };
}
l(rp, "removeCriteriaMapping");
function op(e, t) {
  return {
    ...e,
    current: ep(t)
  };
}
l(op, "setCurrentCriteriaSelection");
const id = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function mi(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
l(mi, "isPlainObject");
function sp(e, t) {
  if (!mi(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (mi(r) && mi(o)) {
      const s = sp(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Re(r));
  }
  return n;
}
l(sp, "computeDelta");
function ap(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Re(e);
  if (!i || typeof i != "object")
    return Re(id);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], s = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && s.set(h.key, h);
  }
  const a = Array.from(s.values()), c = new Map(a.map((f) => [f.id, f]));
  let u = ep(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = a.find((m) => m.key === Ei(u.categories))) == null ? void 0 : d.id) ?? null : null;
      h ? u = {
        ...u,
        mappingId: h
      } : f && (u = {
        mappingId: null,
        categories: u.categories,
        updatedAt: u.updatedAt
      });
    }
  }
  return {
    base: r ?? null,
    mappings: a,
    current: u
  };
}
l(ap, "sanitizeCriteriaMappingState");
function lp(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const s = wr(o == null ? void 0 : o.categories);
    if (!s) continue;
    const a = sp(i, (o == null ? void 0 : o.config) ?? {});
    Object.keys(a).length !== 0 && r.push({
      criteria: s,
      delta: a
    });
  }
  return {
    base: i,
    rules: r
  };
}
l(lp, "convertCriteriaStateToPresets");
function cp(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = DT(t), s = n(e), a = /* @__PURE__ */ l((d) => FT(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = s.mappings.map((d) => {
    const f = a(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: Ei(f)
    }) : null;
  }).filter(Boolean);
  let u = s.current;
  if (u != null && u.categories) {
    const d = a(u.categories);
    u = d ? {
      ...u,
      categories: d
    } : null;
  }
  return n({
    ...s,
    mappings: c,
    current: u
  });
}
l(cp, "migrateCriteriaCategoriesToKeys");
function DT(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
l(DT, "buildCriteriaCategoryKeyIndex");
function FT(e, { idToKey: t, knownKeys: n }) {
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const s = String(r ?? "").trim(), a = typeof o == "string" ? o.trim() : "";
    if (!s || !a) continue;
    if (n.has(s)) {
      i[s] = a;
      continue;
    }
    const c = t.get(s);
    c && (i[c] = a);
  }
  return Object.keys(i).length ? i : null;
}
l(FT, "remapCriteriaCategoriesToKeys");
const up = id;
function dp(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, gs, ps)) ?? up;
  return tl(t);
}
l(dp, "getLightCriteriaState");
async function fp(e, t) {
  const n = tl(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(gs, ps) : await e.setFlag(gs, ps, null), up) : (await e.setFlag(gs, ps, n), n);
}
l(fp, "setLightCriteriaState");
async function Go(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Re(dp(e)), i = await t(n);
  return fp(e, i);
}
l(Go, "updateLightCriteriaState");
async function jf(e, t) {
  return Go(
    e,
    (n) => tp(n, t, {
      sanitizeConfigPayload: bi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
l(jf, "storeBaseLighting");
async function Uf(e, t, n, { label: i } = {}) {
  return Go(
    e,
    (r) => np(r, t, n, {
      label: i,
      sanitizeConfigPayload: bi,
      sanitizeMappingEntry: nl,
      generateMappingId: mp,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
l(Uf, "upsertLightCriteriaMapping");
async function RT(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Go(
    e,
    (o) => ip(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: bi,
      sanitizeMappingEntry: nl,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
l(RT, "retargetLightCriteriaMapping");
async function BT(e, t) {
  return Go(e, (n) => rp(n, t));
}
l(BT, "removeLightCriteriaMapping");
async function HT(e, t) {
  return Go(e, (n) => op(n, t));
}
l(HT, "storeCurrentCriteriaSelection");
function qT(e) {
  return lp(e, {
    sanitizeState: tl
  });
}
l(qT, "convertLightCriteriaStateToPresets");
function jT(e, t = []) {
  return cp(e, t, {
    sanitizeState: tl,
    sanitizeMappingEntry: nl
  });
}
l(jT, "migrateLightCriteriaCategoriesToKeys");
function tl(e) {
  return ap(e, {
    sanitizeConfigPayload: bi,
    sanitizeMappingEntry: nl
  });
}
l(tl, "sanitizeLightCriteriaState");
function bi(e) {
  const t = Re(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
l(bi, "sanitizeLightConfigPayload");
function nl(e) {
  if (!e || typeof e != "object") return null;
  const t = wr(e.categories);
  if (!t) return null;
  const n = bi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : mp(), r = Ei(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
l(nl, "sanitizeCriteriaMappingEntry$1");
function mp() {
  return nd();
}
l(mp, "generateLightMappingId");
const Hi = x, ys = "wallCriteria", hp = id;
function gp(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Hi, ys)) ?? hp;
  return il(t);
}
l(gp, "getWallCriteriaState");
async function pp(e, t) {
  const n = il(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Hi, ys) : await e.setFlag(Hi, ys, null), hp) : (await e.setFlag(Hi, ys, n), n);
}
l(pp, "setWallCriteriaState");
async function zo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Re(gp(e)), i = await t(n);
  return pp(e, i);
}
l(zo, "updateWallCriteriaState");
async function Wf(e, t) {
  return zo(
    e,
    (n) => tp(n, t, {
      sanitizeConfigPayload: Er,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
l(Wf, "storeBaseWallState");
async function Vf(e, t, n, { label: i } = {}) {
  return zo(
    e,
    (r) => np(r, t, n, {
      label: i,
      sanitizeConfigPayload: Er,
      sanitizeMappingEntry: rl,
      generateMappingId: yp,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
l(Vf, "upsertWallCriteriaMapping");
async function UT(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return zo(
    e,
    (o) => ip(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: Er,
      sanitizeMappingEntry: rl,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
l(UT, "retargetWallCriteriaMapping");
async function WT(e, t) {
  return zo(e, (n) => rp(n, t));
}
l(WT, "removeWallCriteriaMapping");
async function VT(e, t) {
  return zo(e, (n) => op(n, t));
}
l(VT, "storeCurrentWallCriteriaSelection");
function GT(e) {
  return lp(e, {
    sanitizeState: il
  });
}
l(GT, "convertWallCriteriaStateToPresets");
function zT(e, t = []) {
  return cp(e, t, {
    sanitizeState: il,
    sanitizeMappingEntry: rl
  });
}
l(zT, "migrateWallCriteriaCategoriesToKeys");
function il(e) {
  return ap(e, {
    sanitizeConfigPayload: Er,
    sanitizeMappingEntry: rl
  });
}
l(il, "sanitizeWallCriteriaState");
function Er(e) {
  const t = Re(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold", "flags"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  for (const i of ["door", "ds", "dir", "light", "move", "sight", "sound"]) {
    if (!(i in t)) continue;
    const r = Number(t[i]);
    Number.isFinite(r) ? t[i] = r : delete t[i];
  }
  if ("threshold" in t && !mi(t.threshold) && delete t.threshold, "flags" in t) {
    const i = KT(t.flags);
    i ? t.flags = i : delete t.flags;
  }
  return Object.keys(t).length > 0 ? t : null;
}
l(Er, "sanitizeWallConfigPayload");
function KT(e) {
  if (!mi(e)) return null;
  const t = e[Hi];
  if (!mi(t)) return null;
  const n = {}, i = Gf(t.tokenOccluder);
  i && (n.tokenOccluder = i);
  const r = Gf(t.regionalSightWall);
  return r && (n.regionalSightWall = r), Object.keys(n).length === 0 ? null : { [Hi]: n };
}
l(KT, "sanitizeWallCriteriaFlags");
function Gf(e) {
  return !mi(e) || !("enabled" in e) ? null : { enabled: !!e.enabled };
}
l(Gf, "sanitizeEnabledFlag");
function rl(e) {
  if (!e || typeof e != "object") return null;
  const t = wr(e.categories);
  if (!t) return null;
  const n = Er(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : yp(), r = Ei(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
l(rl, "sanitizeCriteriaMappingEntry");
function yp() {
  return nd();
}
l(yp, "generateWallMappingId");
let Ds = /* @__PURE__ */ new WeakMap();
function zf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = Ds.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  const a = YT(n, t);
  return Ds.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: a
  }), a;
}
l(zf, "getPresetsForDocument");
function Kf(e = null) {
  e ? Ds.delete(e) : Ds = /* @__PURE__ */ new WeakMap();
}
l(Kf, "invalidatePlaceablePresetCache");
function YT(e, t) {
  const n = JT(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? Yf(qT(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? Yf(GT(e.wallCriteria)) : null);
}
l(YT, "resolvePresetsFromFlags");
function JT(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
l(JT, "resolveDirectPresets");
function Yf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
l(Yf, "resolveConvertedPresets");
const xl = ["AmbientLight", "Wall", "AmbientSound"], XT = P("criteria-engine.placeables");
function QT(e = null, t = null) {
  _T(e), t ? Kf(t) : e || Kf();
}
l(QT, "invalidatePlaceableCriteriaCaches");
async function bp(e, t, n = {}) {
  var u, d;
  const i = ft(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    byType: {},
    durationMs: 0
  };
  if (t = t ?? ((u = game.scenes) == null ? void 0 : u.viewed), !t)
    return r.durationMs = ft() - i, r;
  const o = IT(t), s = new Map(
    xl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), a = NT(t, s, {
    placeableTypes: xl,
    getPresetsForDocument: zf
  }), c = [];
  for (const f of xl) {
    const h = s.get(f) ?? [], m = {
      total: Ug(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = a.byType.get(f) ?? null, p = xT(h, g, n.changedKeys);
    if (m.scanned = p.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !p.length) continue;
    const v = [];
    for (const b of p) {
      const w = zf(b, f);
      if (!(w != null && w.base)) continue;
      const S = jg(w.base, w.rules ?? [], e);
      S._id = b._id, f === "AmbientLight" && o.has(b._id) && (S.hidden = !0);
      const E = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, I = Zg(E, S);
      I && v.push(I);
    }
    v.length > 0 && c.push({ type: f, updates: v, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await Kg(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, XT.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ft() - i, r;
}
l(bp, "updatePlaceables");
const es = /* @__PURE__ */ new Map(), ZT = P("criteria-engine.state");
function eC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Vo(e) : null;
}
l(eC, "getState");
async function tC(e, t, n = 0) {
  var m;
  const i = ft();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  JE(t);
  const r = Ne(t);
  if (!r.length)
    return ZT.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = Vo(t, r), s = Qa({ ...o, ...e ?? {} }, r), a = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), c = a.length > 0;
  c && await LE(t, s, r);
  const u = c ? s : o, [d, f] = await Promise.all([
    Jg(u, t, { changedKeys: a }),
    bp(u, t, { changedKeys: a })
  ]), h = ft() - i;
  return $("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: a,
    didChange: c,
    queuedMs: n,
    durationMs: h,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
l(tC, "applyStateInternal");
async function rd(e, t) {
  var a;
  if (t = t ?? ((a = game.scenes) == null ? void 0 : a.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ft(), s = (es.get(n) ?? Promise.resolve()).catch(() => null).then(async () => {
    const c = ft() - i;
    return tC(e, t, c);
  }).finally(() => {
    es.get(n) === s && es.delete(n);
  });
  return es.set(n, s), s;
}
l(rd, "applyState$1");
function nC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Hg(e) : null;
}
l(nC, "getVersion");
async function vp(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, Bg, Number(e));
}
l(vp, "setVersion");
async function iC(e) {
  return vp(Ic, e);
}
l(iC, "markCurrentVersion");
function rC() {
  xr({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), xr({ tag: "Floor", positionMap: "inherit" }), xr({ tag: "Roof", positionMap: "inherit" }), xr({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
l(rC, "registerDefaultConventions");
function Sp(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
l(Sp, "resolvePositionMap");
function Jf(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
l(Jf, "resolvePrimaryPositionMap");
function oC(e) {
  const t = Array.isArray(e) ? e : Qg().values(), n = /* @__PURE__ */ new Map();
  for (const i of t)
    i != null && i.tag && n.set(i.tag, {
      ...i,
      positionMap: i.positionMap && typeof i.positionMap == "object" ? { ...i.positionMap } : i.positionMap,
      positionMap4: i.positionMap4 ? { ...i.positionMap4 } : i.positionMap4,
      valueOverrides: i.valueOverrides ? structuredClone(i.valueOverrides) : i.valueOverrides
    });
  return n;
}
l(oC, "resolveConventions");
const qn = "Standard";
function ol(e) {
  if (typeof e != "string") return null;
  let t = e;
  try {
    t = decodeURIComponent(e);
  } catch {
  }
  const n = t.match(/\[([^\]]+)\]/);
  if (!n) return null;
  const i = n[1].split(",").map((r) => r.trim()).filter(Boolean);
  return i.length ? i : null;
}
l(ol, "parseFileTags");
function sC(e, t, n = qn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var a;
    const o = ol(r == null ? void 0 : r.name);
    if (!o) return {};
    const s = {};
    for (const [c, u] of Object.entries(t)) {
      const d = o[Number(c)];
      if (d == null) continue;
      const f = (a = i == null ? void 0 : i[c]) == null ? void 0 : a[d], h = f ?? u;
      (d !== n || f) && (s[h] = d);
    }
    return s;
  }) : [];
}
l(sC, "buildFileIndex");
const aC = {
  nolights: "No Lights"
};
function lC(e, t, n = {}) {
  return e.map((i, r) => {
    const o = [...t[i] ?? /* @__PURE__ */ new Set()].sort(), a = o.includes(qn) ? qn : o[0] ?? qn, c = Xu(i);
    return c.key = i, c.label = n[i] ?? aC[i] ?? i.charAt(0).toUpperCase() + i.slice(1), c.values = o.length ? o : [qn], c.default = c.values.includes(a) ? a : c.values[0], c.order = r, c;
  });
}
l(lC, "buildCriteriaDefinitions");
function cC(e, t) {
  const n = [], i = Object.keys(e).map(Number).sort((r, o) => r - o);
  for (const r of i) {
    const o = e[r];
    n.includes(o) || n.push(o);
  }
  for (const [, r] of t)
    if (r.valueOverrides)
      for (const o of Object.values(r.valueOverrides))
        for (const s of Object.values(o))
          n.includes(s) || n.push(s);
  return n;
}
l(cC, "buildCriterionOrder");
function uC(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
  const o = {};
  for (const s of e)
    o[s] = /* @__PURE__ */ new Set();
  for (const [, s] of t)
    if (s.valueOverrides)
      for (const a of Object.values(s.valueOverrides))
        for (const c of Object.values(a))
          o[c] && o[c].add(qn);
  for (const [, s] of t) {
    if (s.positionMap === "inherit") continue;
    const a = r(s, n, i);
    for (const c of Object.values(a))
      o[c] || (o[c] = /* @__PURE__ */ new Set(), e.includes(c) || e.push(c));
  }
  return o;
}
l(uC, "seedValuesByKey");
async function wp(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = sC(o, t, qn, r), a = zg(s, { files: o });
  return dC({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, fi, a), typeof e.unsetFlag == "function" && await e.unsetFlag(X, di)), { files: o.length };
}
l(wp, "indexTile");
function dC({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const s = ol(o == null ? void 0 : o.name);
    if (s)
      for (const [a, c] of Object.entries(t)) {
        const u = s[Number(a)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[a]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
l(dC, "collectTileValues");
const Xf = /^[a-z][a-z0-9_-]*$/;
function fC(e, t) {
  if (!Array.isArray(e) || e.length !== t)
    throw new Error(`Reviewed axes must name all ${t} bracket positions.`);
  const n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((o) => {
    const s = Number(o == null ? void 0 : o.position), a = typeof (o == null ? void 0 : o.key) == "string" ? o.key.trim() : "", c = typeof (o == null ? void 0 : o.label) == "string" ? o.label.trim() : "";
    if (!Number.isInteger(s) || s < 0 || s >= t)
      throw new Error(`Reviewed axis position must be an integer from 0 to ${t - 1}.`);
    if (n.has(s)) throw new Error(`Reviewed axis position ${s} is duplicated.`);
    if (!Xf.test(a))
      throw new Error(`Reviewed axis key "${a}" must match ${Xf}.`);
    if (i.has(a)) throw new Error(`Reviewed axis key "${a}" is duplicated.`);
    if (!c) throw new Error(`Reviewed axis ${s} requires a non-empty label.`);
    return n.add(s), i.add(a), { position: s, key: a, label: c };
  }).sort((o, s) => o.position - s.position);
}
l(fC, "normalizeReviewedAxes");
function mC({ conventions: e, primaryTag: t, primaryConvention: n, tagCount: i, reviewedAxes: r }) {
  const o = fC(r, i), s = Object.fromEntries(o.map((u) => [u.position, u.key])), a = i >= 4 && n.positionMap4 ? "positionMap4" : "positionMap", c = {
    ...n,
    [a]: s
  };
  return e.set(t, c), {
    axes: o,
    convention: c,
    labelsByKey: Object.fromEntries(o.map((u) => [u.key, u.label]))
  };
}
l(mC, "applyReviewedAxes");
function hC(e, t, n = null) {
  const i = new Map((n ?? []).map((r) => [r.position, r]));
  return Object.keys(t).map(Number).sort((r, o) => r - o).map((r) => {
    const o = /* @__PURE__ */ new Set();
    for (const a of e ?? []) {
      const c = ol(a == null ? void 0 : a.name);
      (c == null ? void 0 : c[r]) != null && o.add(c[r]);
    }
    const s = i.get(r);
    return {
      position: r,
      values: [...o].sort(),
      suggestedKey: t[r] ?? null,
      reviewedKey: (s == null ? void 0 : s.key) ?? null,
      reviewedLabel: (s == null ? void 0 : s.label) ?? null
    };
  });
}
l(hC, "buildAxisReview");
async function gC(e) {
  var i;
  if (!((i = globalThis.crypto) != null && i.subtle) || typeof TextEncoder != "function")
    throw new Error("Web Crypto is required to fingerprint an indexing proposal.");
  const t = new TextEncoder().encode(Ac(e)), n = await globalThis.crypto.subtle.digest("SHA-256", t);
  return [...new Uint8Array(n)].map((r) => r.toString(16).padStart(2, "0")).join("");
}
l(gC, "createProposalFingerprint");
function pC({
  dryRun: e,
  hasExplicitConventions: t,
  reviewedAxes: n,
  proposalFingerprint: i,
  currentFingerprint: r
}) {
  if (!e) {
    if (!t && !(n != null && n.length))
      throw new Error(
        "Indexing writes require manually reviewed axes. Run a dry preview, supply reviewedAxes, and preview again."
      );
    if (!i)
      throw new Error(
        "Indexing writes require the proposalFingerprint returned by the reviewed dry preview."
      );
    if (i !== r)
      throw new Error(
        "The indexing proposal changed after review. Run another dry preview and review the current axes before writing."
      );
  }
}
l(pC, "assertReviewedWrite");
function Ac(e) {
  return Array.isArray(e) ? `[${e.map((t) => Ac(t)).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map((t) => `${JSON.stringify(t)}:${Ac(e[t])}`).join(",")}}` : JSON.stringify(e);
}
l(Ac, "stableStringify");
const Ep = P("criteria-engine.indexer");
async function yC(e, t = {}) {
  var E, I;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !0, force: i = !1 } = t;
  if (e = e ?? ((E = game.scenes) == null ? void 0 : E.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Hg(e) >= Ic)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = oC(t.conventions), s = { sceneId: e.id };
  let a = bC({ conventions: o, taggerOpts: s });
  const c = Jf(a.convention, a.tagCount);
  let u = null, d = {};
  if (t.reviewedAxes != null) {
    const T = mC({
      conventions: o,
      primaryTag: a.tag,
      primaryConvention: a.convention,
      tagCount: a.tagCount,
      reviewedAxes: t.reviewedAxes
    });
    u = T.axes, d = T.labelsByKey, a = { ...a, convention: T.convention };
  }
  const f = Jf(a.convention, a.tagCount), h = cC(f, o), m = uC(h, o, {
    tagCount: a.tagCount,
    primaryMap: f,
    resolvePositionMap: Sp
  });
  let g = await Qf({
    conventions: o,
    taggerOpts: s,
    tagCount: a.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !0
  });
  await Zf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !0
  });
  const p = lC(h, m, d), v = hC(a.files, c, u), b = vC({ conventions: o, taggerOpts: s }), w = await gC({
    schemaVersion: Ic,
    sceneId: e.id,
    axes: v,
    criteria: p.map(({ key: T, label: L, values: A, default: M, order: _ }) => ({
      key: T,
      label: L,
      values: A,
      default: M,
      order: _
    })),
    inventory: b
  });
  pC({
    dryRun: n,
    hasExplicitConventions: r,
    reviewedAxes: u,
    proposalFingerprint: t.proposalFingerprint,
    currentFingerprint: w
  }), n || (g = await Qf({
    conventions: o,
    taggerOpts: s,
    tagCount: a.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !1
  }), await Zf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !1
  }), await Xa(e, p), await iC(e));
  const S = a.convention.tag.toLowerCase();
  return Ep.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: p.length,
    primaryTag: a.convention.tag.toLowerCase(),
    primaryFiles: ((I = g[S]) == null ? void 0 : I.files) ?? 0
  }), {
    criteria: p,
    state: wC(p),
    tiles: g,
    overlayMode: EC({ conventions: o, primaryConvention: a.convention, tileSummary: g }),
    review: {
      status: n ? "preview" : "applied",
      proposalFingerprint: w,
      axes: v,
      requiresManualAxes: !u && !r,
      writeRequirements: {
        reviewedAxes: !r,
        proposalFingerprint: !0,
        dryRun: !1
      }
    }
  };
}
l(yC, "indexScene");
function bC({ conventions: e, taggerOpts: t }) {
  var n, i;
  for (const [r, o] of e) {
    if (!o.required) continue;
    const s = Tagger.getByTag(r, t) ?? [];
    if (!s.length) throw new Error(`No ${r} tile found.`);
    if (o.maxCount && s.length > o.maxCount)
      throw new Error(`Expected ${o.maxCount} ${r} tile(s), found ${s.length}.`);
    const a = s[0], c = a.getFlag("monks-active-tiles", "files");
    if (!(c != null && c.length)) throw new Error(`${r} tile has no MATT files.`);
    const u = ol((n = c[0]) == null ? void 0 : n.name);
    if (!(u != null && u.length))
      throw new Error(`Cannot parse bracket tags from: ${((i = c[0]) == null ? void 0 : i.name) ?? "<unknown>"}`);
    if (u.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${u.length}.`);
    return {
      tag: r,
      convention: o,
      primaryTile: a,
      files: c,
      tagCount: u.length
    };
  }
  throw new Error("No required tile convention registered. Register conventions before indexing.");
}
l(bC, "resolvePrimaryConvention");
function vC({ conventions: e, taggerOpts: t }) {
  return Array.from(e.keys()).map((n) => {
    const i = Tagger.getByTag(n, t) ?? [];
    return {
      tag: n,
      tiles: i.map((r) => ({
        id: r.id ?? r._id ?? null,
        files: (r.getFlag("monks-active-tiles", "files") ?? []).map((o) => (o == null ? void 0 : o.name) ?? null)
      }))
    };
  });
}
l(vC, "collectConventionInventory");
async function Qf({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const s = {};
  for (const [a, c] of e) {
    const u = Tagger.getByTag(a, t) ?? [], d = Sp(c, n, i), f = a.toLowerCase(), h = [];
    for (const m of u) {
      const g = await wp(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    s[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return s;
}
l(Qf, "indexConventionTiles");
async function Zf({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var a, c;
  const r = MT();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], s = new Set(t.keys());
  for (const u of o) {
    if ((((c = (a = globalThis.Tagger) == null ? void 0 : a.getTags) == null ? void 0 : c.call(a, u)) ?? []).some((h) => s.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await SC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
l(Zf, "indexUnmatchedTilesWithHooks");
async function SC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const s of i)
    try {
      const a = s(e, t, n);
      if (a != null && a.positionMap) {
        await wp(t, a.positionMap, r, { dryRun: o });
        break;
      }
    } catch (a) {
      Ep.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: a
      });
    }
}
l(SC, "indexTileWithHooks");
function wC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
l(wC, "buildDefaultState");
function EC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
l(EC, "hasOverlayTiles");
const TC = {
  SCHEMA_VERSION: Zu,
  applyState: rd,
  getState: eC,
  getVersion: nC,
  setVersion: vp,
  getCriteria(e) {
    var t;
    return Ne(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return Xa(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: Jg,
  updatePlaceables: bp,
  indexScene: yC,
  findBestMatch: VE,
  findFileIndex: GE,
  resolveRules: jg,
  // Convention registration API
  registerTileConvention: xr,
  unregisterTileConvention: kT,
  getTileConventions: Qg,
  // Hidden light provider API
  registerHiddenLightProvider: Xg,
  unregisterHiddenLightProvider: LT,
  // Indexing hook API
  registerIndexingHook: AT,
  unregisterIndexingHook: OT
};
function CC(e, {
  onCriteriaChange: t,
  onResetDefaults: n,
  onClose: i
}) {
  var r, o;
  e instanceof HTMLElement && (e.querySelectorAll("[data-criteria-key]").forEach((s) => {
    s.addEventListener("change", (a) => {
      const c = a.currentTarget;
      if (!(c instanceof HTMLSelectElement)) return;
      const u = c.dataset.criteriaKey;
      u && (t == null || t(u, c.value));
    });
  }), (r = e.querySelector("[data-action='reset-defaults']")) == null || r.addEventListener("click", () => {
    n == null || n();
  }), (o = e.querySelector("[data-action='close-switcher']")) == null || o.addEventListener("click", () => {
    i == null || i();
  }));
}
l(CC, "bindCriteriaSwitcherEvents");
function LC({
  scene: e,
  criteria: t,
  state: n,
  localizeFn: i = C
}) {
  const r = !!e, o = r && t.length > 0;
  return {
    hasScene: r,
    hasCriteria: o,
    sceneName: (e == null ? void 0 : e.name) ?? i("EIDOLON.CriteriaSwitcher.NoScene", "No active scene"),
    labels: {
      subtitle: i(
        "EIDOLON.CriteriaSwitcher.Subtitle",
        "Switch criteria live and immediately apply all mapped updates."
      ),
      empty: i(
        "EIDOLON.CriteriaSwitcher.Empty",
        "No criteria found for this scene. Configure criteria first."
      ),
      reset: i("EIDOLON.CriteriaSwitcher.Reset", "Reset Defaults"),
      close: i("EIDOLON.CriteriaSwitcher.Close", "Close"),
      applying: i("EIDOLON.CriteriaSwitcher.Applying", "Applying changes..."),
      ready: i("EIDOLON.CriteriaSwitcher.Ready", "Ready")
    },
    criteria: t.map((s) => ({
      key: s.key,
      label: s.label || s.key,
      values: s.values.map((a) => ({
        value: a,
        selected: (n == null ? void 0 : n[s.key]) === a
      })),
      defaultValue: s.default
    })),
    stateSummary: Tp(t, n)
  };
}
l(LC, "buildCriteriaSwitcherContext");
function Tp(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
l(Tp, "formatCriteriaSwitcherStateSummary");
function IC(e, {
  mode: t,
  detail: n = "",
  summary: i = "",
  localizeFn: r = C
}) {
  if (!(e instanceof HTMLElement)) return;
  const o = e.querySelector("[data-role='status']");
  if (o instanceof HTMLElement)
    switch (o.dataset.mode = t, t) {
      case "applying":
        o.textContent = r("EIDOLON.CriteriaSwitcher.Applying", "Applying changes...");
        break;
      case "error":
        o.textContent = `${r("EIDOLON.CriteriaSwitcher.Error", "Error")}: ${n}`;
        break;
      case "ready":
      default:
        o.textContent = `${r("EIDOLON.CriteriaSwitcher.Ready", "Ready")}: ${i}`;
        break;
    }
}
l(IC, "updateCriteriaSwitcherStatus");
const kC = P("criteria-engine.switcher");
var qh, Le, wt, Ge, Jn, Pe, Et, ln, Ha, ee, Cp, Lp, Ip, Mc, kp, Nc, Ap, _r, Op;
const et = class et extends He(Be) {
  constructor(n = {}) {
    var i;
    super(n);
    O(this, ee);
    O(this, Le, null);
    O(this, wt, []);
    O(this, Ge, {});
    O(this, Jn, !1);
    O(this, Pe, null);
    O(this, Et, null);
    O(this, ln, null);
    O(this, Ha, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    k(this, Le, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), N(this, ee, Cp).call(this);
  }
  get scene() {
    return y(this, Le);
  }
  async _prepareContext() {
    return LC({
      scene: y(this, Le),
      criteria: y(this, wt),
      state: y(this, Ge)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), N(this, ee, Lp).call(this), N(this, ee, Ip).call(this);
  }
  async _onClose(n) {
    return y(this, Pe) !== null && (clearTimeout(y(this, Pe)), k(this, Pe, null)), y(this, ln) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", y(this, ln)), k(this, ln, null)), super._onClose(n);
  }
};
Le = new WeakMap(), wt = new WeakMap(), Ge = new WeakMap(), Jn = new WeakMap(), Pe = new WeakMap(), Et = new WeakMap(), ln = new WeakMap(), Ha = new WeakMap(), ee = new WeakSet(), Cp = /* @__PURE__ */ l(function() {
  if (!y(this, Le)) {
    k(this, wt, []), k(this, Ge, {});
    return;
  }
  k(this, wt, Ne(y(this, Le)).sort((n, i) => n.order - i.order)), k(this, Ge, Vo(y(this, Le), y(this, wt)));
}, "#hydrateFromScene"), Lp = /* @__PURE__ */ l(function() {
  CC(this.element, {
    onCriteriaChange: /* @__PURE__ */ l((n, i) => {
      k(this, Ge, {
        ...y(this, Ge),
        [n]: i
      }), N(this, ee, kp).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ l(() => {
      N(this, ee, Ap).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ l(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), Ip = /* @__PURE__ */ l(function() {
  y(this, ln) === null && k(this, ln, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !y(this, Le) || (n == null ? void 0 : n.id) !== y(this, Le).id || y(this, Jn) || (k(this, Ge, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), Mc = /* @__PURE__ */ l(async function(n) {
  var i, r, o;
  if (y(this, Le)) {
    N(this, ee, _r).call(this, "applying"), k(this, Jn, !0);
    try {
      const s = await rd(n, y(this, Le));
      s && k(this, Ge, s), N(this, ee, _r).call(this, "ready"), this.render({ force: !0 });
    } catch (s) {
      kC.error("Failed to apply criteria state.", s, {
        sceneId: ((i = y(this, Le)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        C(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), N(this, ee, _r).call(this, "error", (s == null ? void 0 : s.message) ?? "Unknown error");
    } finally {
      k(this, Jn, !1), y(this, Et) && N(this, ee, Nc).call(this);
    }
  }
}, "#applyPartialState"), kp = /* @__PURE__ */ l(function(n) {
  k(this, Et, {
    ...y(this, Et) ?? {},
    ...n ?? {}
  }), y(this, Pe) !== null && clearTimeout(y(this, Pe)), N(this, ee, _r).call(this, "applying"), k(this, Pe, setTimeout(() => {
    k(this, Pe, null), N(this, ee, Nc).call(this);
  }, y(this, Ha)));
}, "#queuePartialState"), Nc = /* @__PURE__ */ l(async function() {
  if (y(this, Jn) || !y(this, Et)) return;
  const n = y(this, Et);
  k(this, Et, null), await N(this, ee, Mc).call(this, n);
}, "#flushPendingState"), Ap = /* @__PURE__ */ l(async function() {
  if (!y(this, wt).length) return;
  const n = y(this, wt).reduce((i, r) => (i[r.key] = r.default, i), {});
  k(this, Ge, n), y(this, Pe) !== null && (clearTimeout(y(this, Pe)), k(this, Pe, null)), k(this, Et, null), await N(this, ee, Mc).call(this, n);
}, "#resetToDefaults"), _r = /* @__PURE__ */ l(function(n, i = "") {
  IC(this.element, {
    mode: n,
    detail: i,
    summary: N(this, ee, Op).call(this)
  });
}, "#setStatus"), Op = /* @__PURE__ */ l(function() {
  return Tp(y(this, wt), y(this, Ge));
}, "#formatStateSummary"), l(et, "CriteriaSwitcherApplication"), j(et, "APP_ID", `${X}-criteria-switcher`), j(et, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(et, et, "DEFAULT_OPTIONS"),
  {
    id: et.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((qh = te(et, et, "DEFAULT_OPTIONS")) == null ? void 0 : qh.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
    ),
    tag: "section",
    window: {
      title: C("EIDOLON.CriteriaSwitcher.Title", "Criteria Switcher"),
      icon: "fa-solid fa-sliders",
      resizable: !1
    },
    position: {
      width: 420,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(et, "PARTS", {
  content: {
    template: `modules/${X}/templates/criteria-switcher.html`
  }
});
let Oc = et;
const AC = wi(Oc);
let hi = null;
function OC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
l(OC, "resolveScene$2");
function MC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
l(MC, "isRendered");
function sl() {
  return MC(hi) ? hi : (hi = null, null);
}
l(sl, "getCriteriaSwitcher");
function Mp(e) {
  var i, r, o, s, a;
  const t = OC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Za(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = sl();
  return n ? (n.setScene(t), n.render({ force: !0 }), (a = n.bringToFront) == null || a.call(n), n) : (hi = AC({ scene: t }), hi.render({ force: !0 }), hi);
}
l(Mp, "openCriteriaSwitcher");
function Np() {
  const e = sl();
  e && (e.close(), hi = null);
}
l(Np, "closeCriteriaSwitcher");
function xc(e) {
  return sl() ? (Np(), null) : Mp(e);
}
l(xc, "toggleCriteriaSwitcher");
function _c(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
l(_c, "elementDepth");
function NC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
l(NC, "getAppTabGroups");
function xp(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
l(xp, "getElementTabGroup");
function xC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
l(xC, "countPanelsForGroup");
function _C(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
l(_C, "collectParentTabContainers");
function $C(e, t = null) {
  var s;
  if (!(e instanceof HTMLElement)) return null;
  const n = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ], i = [];
  for (const a of n)
    for (const c of e.querySelectorAll(a))
      !(c instanceof HTMLElement) || i.includes(c) || i.push(c);
  if (!i.length) return null;
  const r = NC(t), o = i.map((a) => {
    const c = xp(a), u = xC(e, c), d = _c(a, e), f = c && r.has(c) ? 100 : 0;
    return {
      nav: a,
      group: c,
      panelCount: u,
      depth: d,
      score: f + u * 10 - d
    };
  });
  return o.sort((a, c) => c.score - a.score || a.depth - c.depth), ((s = o[0]) == null ? void 0 : s.nav) ?? null;
}
l($C, "findTabNav");
function PC(e, t) {
  var s, a, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = xp(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = _C(e, n).sort((u, d) => d.tabCount - u.tabCount || _c(u.element, e) - _c(d.element, e)).map((u) => u.element);
  return [
    (a = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : a.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
l(PC, "findTabBody");
function DC(e, t) {
  var n, i, r, o, s, a, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (a = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : a.dataset) == null ? void 0 : c.group) ?? null;
}
l(DC, "getTabGroup");
function FC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
l(FC, "setTabButtonContent");
function RC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
l(RC, "createTabButton");
function BC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = Ig(e);
  return e.insertBefore(i, r ?? null), i;
}
l(BC, "createTabPanel");
function $c(e, t, n, i, r) {
  var a;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (a = e == null ? void 0 : e.tabGroups) == null ? void 0 : a[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
l($c, "syncTabVisibility");
function od(e, t, n, i, r) {
  const o = $C(t, e), s = PC(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const a = DC(o, s);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = RC(o, a, n), o.appendChild(c)), FC(c, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = BC(s, a, n)), HC({ app: e, group: a, tabId: n, tabButton: c, tabPanel: u }), qC({ app: e, group: a, tabId: n, tabButton: c, tabPanel: u }), jC(e, o), u;
}
l(od, "ensureTileConfigTab");
function HC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    Yu(e, n, t), requestAnimationFrame(() => {
      $c(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
l(HC, "bindTileConfigTabActivation");
function qC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  $c(e, t, n, i, r), requestAnimationFrame(() => {
    $c(e, t, n, i, r);
  });
}
l(qC, "syncTileConfigTabVisibility");
function jC(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
l(jC, "fitNavWidth");
function _p(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
l(_p, "getTileFiles$1");
function UC(e = []) {
  return {
    strategy: "select-one",
    defaultTarget: An(e, 0) ?? { indexHint: 0 },
    variants: [
      {
        criteria: {},
        target: An(e, 0) ?? { indexHint: 0 }
      }
    ]
  };
}
l(UC, "createDefaultTileCriteria");
function WC(e, t = {}) {
  var s, a;
  const { allowLegacy: n = !0 } = t, i = _p(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, X, fi);
  if (r) return yi(r, { files: i });
  if (!n) return null;
  const o = (a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, X, di);
  return o ? yi(o, { files: i }) : null;
}
l(WC, "getTileCriteria");
async function $p(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = _p(e), o = yi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, fi), await e.unsetFlag(X, di)) : (await e.setFlag(X, fi, null), await e.setFlag(X, di, null)), null;
  if (i) {
    const s = Gg(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, fi, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, di), o;
}
l($p, "setTileCriteria");
function VC(e) {
  const t = {
    folders: /* @__PURE__ */ new Map(),
    files: []
  };
  for (const n of e) {
    const r = (n.path || n.label).split("/").filter(Boolean);
    if (!r.length) {
      t.files.push({ entry: n, name: n.label });
      continue;
    }
    const o = r.pop();
    let s = t;
    for (const a of r)
      s.folders.has(a) || s.folders.set(a, {
        folders: /* @__PURE__ */ new Map(),
        files: []
      }), s = s.folders.get(a);
    s.files.push({ entry: n, name: o || n.label });
  }
  return t;
}
l(VC, "buildTree");
function GC(e, t) {
  const n = [e];
  let i = t;
  for (; i.files.length === 0 && i.folders.size === 1; ) {
    const [r, o] = i.folders.entries().next().value;
    n.push(r), i = o;
  }
  return {
    label: n.join("/"),
    node: i
  };
}
l(GC, "collapseFolderBranch");
function zC(e, t) {
  const n = e.rulesByFile.get(t) ?? [], i = [];
  for (const r of n) {
    const o = Object.entries(r.criteria ?? {}).filter(([, a]) => typeof a == "string" && a.trim());
    if (!o.length) {
      i.push("*");
      continue;
    }
    const s = o.map(([a, c]) => `${e.criteriaLabels.get(a) ?? a}: ${c}`).join(" · ");
    i.push(s);
  }
  return i;
}
l(zC, "getRuleSummariesForFile");
function KC(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
l(KC, "sanitizeRuleCriteria");
function Pp(e) {
  const t = An(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const a = An(e.files, o);
    if (a)
      for (const [c, u] of s.entries()) {
        const d = KC(u.criteria);
        n.push({
          criteria: d,
          target: { ...a }
        }), i.push({
          fileIndex: o,
          ruleId: u.id,
          rulePosition: c,
          criteria: d
        });
      }
  }
  return n.length || (n.push({
    criteria: {},
    target: { ...t }
  }), i.push({
    fileIndex: e.defaultIndex,
    ruleId: null,
    rulePosition: null,
    criteria: {},
    isFallback: !0
  })), {
    normalized: yi(
      {
        strategy: "select-one",
        defaultTarget: t,
        variants: n
      },
      { files: e.files }
    ),
    sources: i
  };
}
l(Pp, "buildTileCriteriaDraft");
function YC(e) {
  var t;
  return ((t = Pp(e)) == null ? void 0 : t.normalized) ?? null;
}
l(YC, "exportTileCriteria");
function Dp(e) {
  const t = Pp(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = Gg(t.normalized, { files: e.files }), i = /* @__PURE__ */ l((a) => {
    const c = t.sources[a.leftIndex] ?? null, u = t.sources[a.rightIndex] ?? null;
    return {
      ...a,
      leftFileIndex: c == null ? void 0 : c.fileIndex,
      rightFileIndex: u == null ? void 0 : u.fileIndex
    };
  }, "mapConflict"), r = n.errors.map((a) => i(a)), o = n.warnings.map((a) => i(a)), s = /* @__PURE__ */ l((a) => {
    const c = /* @__PURE__ */ new Set();
    for (const u of a)
      Number.isInteger(u.leftFileIndex) && c.add(u.leftFileIndex), Number.isInteger(u.rightFileIndex) && c.add(u.rightFileIndex);
    return [...c];
  }, "toFileIndexes");
  return {
    errors: r,
    warnings: o,
    errorFileIndexes: s(r),
    warningFileIndexes: s(o)
  };
}
l(Dp, "analyzeRuleConflicts");
const Ko = ["all", "unmapped", "mapped", "conflicts"];
function JC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
l(JC, "getTileFiles");
function XC(e, t) {
  var a;
  const n = (e == null ? void 0 : e.parent) ?? ((a = game.scenes) == null ? void 0 : a.viewed) ?? null, r = Ne(n).sort((c, u) => c.order - u.order).map((c) => ({
    key: c.key,
    label: c.label || c.key,
    values: [...c.values ?? []]
  })), o = new Set(r.map((c) => c.key)), s = /* @__PURE__ */ new Map();
  for (const c of (t == null ? void 0 : t.variants) ?? [])
    for (const [u, d] of Object.entries((c == null ? void 0 : c.criteria) ?? {}))
      o.has(u) || (s.has(u) || s.set(u, /* @__PURE__ */ new Set()), typeof d == "string" && d.trim() && s.get(u).add(d.trim()));
  for (const [c, u] of s.entries())
    r.push({
      key: c,
      label: c,
      values: [...u]
    });
  return r;
}
l(XC, "getCriteriaDefinitions");
function sd(e) {
  var m, g;
  const t = JC(e), n = ed(t), i = WC(e, { allowLegacy: !0 }) ?? UC(t), r = XC(e, i), o = new Map(r.map((p) => [p.key, p.label])), s = new Map(
    n.map((p) => [
      p.index,
      p.path || p.label
    ])
  ), a = Hr(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = a >= 0 ? a : c, d = new Map(n.map((p) => [p.index, []]));
  let f = 1;
  for (const p of i.variants ?? []) {
    const v = Hr(p.target, t);
    v < 0 || (d.has(v) || d.set(v, []), d.get(v).push({
      id: f,
      criteria: { ...p.criteria ?? {} }
    }), f += 1);
  }
  const h = n.some((p) => p.index === u) ? u : ((g = n[0]) == null ? void 0 : g.index) ?? null;
  return {
    files: t,
    fileEntries: n,
    criteriaDefinitions: r,
    criteriaLabels: o,
    relativePaths: s,
    defaultIndex: u,
    selectedFileIndex: h,
    filterQuery: "",
    filterMode: "all",
    nextRuleId: f,
    rulesByFile: d,
    status: {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Ready", "Ready")
    }
  };
}
l(sd, "buildEditorState");
function al(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
l(al, "getRulesForFile");
const Fp = Symbol.for("eidolon.tileCriteriaUiState"), Rp = P("criteria-engine.tile-editor");
function QC(e) {
  const t = e == null ? void 0 : e[Fp];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: Ko.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
l(QC, "readUiState");
function ZC(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Ko.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
l(ZC, "applyUiState");
function Bp(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
l(Bp, "preserveUiState");
function eL(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Fp] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Ko.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
l(eL, "persistTileCriteriaUiState");
function tL({ tile: e, app: t = null, section: n }) {
  const i = sd(e);
  return ZC(i, QC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
l(tL, "createTileCriteriaController");
function nL(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
l(nL, "selectTileCriteriaFile");
function iL(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
l(iL, "setTileCriteriaDefaultFile");
function rL(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
l(rL, "clearTileCriteriaFileRules");
function oL(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((s) => s.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, al(n, t).push(r), r;
}
l(oL, "addTileCriteriaRule");
function sL(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const s = typeof i == "string" ? i.trim() : "";
  if (!s) return !1;
  const a = al(o, t).find((u) => u.id === n);
  if (!a) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? a.criteria[s] = c : delete a.criteria[s], !0;
}
l(sL, "updateTileCriteriaRuleValue");
function aL(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = al(i, t), o = r.filter((s) => s.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
l(aL, "removeTileCriteriaRule");
function lL(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Ko.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
l(lL, "setTileCriteriaFilterMode");
function cL(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
l(cL, "ensureTileCriteriaFilterMode");
function uL(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
l(uL, "setTileCriteriaFilterQuery");
async function dL(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = Dp(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: C(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = YC(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: C("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await $p(e.tile, o);
    const s = sd(e.tile);
    return Bp(t, s), s.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = s, !0;
  } catch (r) {
    return Rp.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
l(dL, "saveTileCriteriaController");
async function fL(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await $p(e.tile, null);
    const r = sd(e.tile);
    return Bp(t, r), r.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return Rp.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
l(fL, "clearTileCriteriaController");
function mL(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), a = n.slice(-o).trimStart();
  return `${s}...${a}`;
}
l(mL, "middleEllipsis");
function hL(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t)
    return {
      error: "",
      matches: /* @__PURE__ */ l(() => !0, "matches")
    };
  let n = t, i = "i";
  if (t.startsWith("/") && t.length > 1) {
    const r = t.lastIndexOf("/");
    r > 0 && (n = t.slice(1, r), i = t.slice(r + 1) || "i");
  }
  i = i.replace(/g/g, "");
  try {
    const r = new RegExp(n, i);
    return {
      error: "",
      matches: /* @__PURE__ */ l((o) => r.test(String(o ?? "")), "matches")
    };
  } catch (r) {
    return {
      error: (r == null ? void 0 : r.message) ?? C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: /* @__PURE__ */ l(() => !0, "matches")
    };
  }
}
l(hL, "createRegexFilter");
function Pc(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
l(Pc, "hasRulesForFile");
function Hp(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
l(Hp, "hasConflictForFile");
function gL(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Pc(e, t.index);
    case "mapped":
      return Pc(e, t.index);
    case "conflicts":
      return Hp(n, t.index);
    case "all":
    default:
      return !0;
  }
}
l(gL, "matchesFilterMode");
function pL(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Pc(e, o.index) ? n += 1 : i += 1, Hp(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
l(pL, "getFilterModeCounts");
function yL(e) {
  switch (e) {
    case "unmapped":
      return C("EIDOLON.TileCriteria.FilterModeUnmapped", "Unmapped");
    case "mapped":
      return C("EIDOLON.TileCriteria.FilterModeMapped", "Mapped");
    case "conflicts":
      return C("EIDOLON.TileCriteria.FilterModeConflicts", "Clashes");
    case "all":
    default:
      return C("EIDOLON.TileCriteria.FilterModeAll", "All");
  }
}
l(yL, "getFilterModeLabel");
function bL(e, t) {
  return Ko.map((n) => {
    const i = n === "all" || t[n] > 0, r = C(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: yL(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
l(bL, "buildFilterModeViewModels");
function vL(e, t) {
  const n = hL(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return gL(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
l(vL, "buildFilteredFileEntries");
function SL(e, t, n, i) {
  var h, m;
  const r = zC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), s = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), a = e.relativePaths.get(t.index) || t.path || n, c = [a];
  o ? c.push(
    C(
      "EIDOLON.TileCriteria.ConflictFileHint",
      "This file participates in one or more conflicting rules."
    )
  ) : s && c.push(
    C(
      "EIDOLON.TileCriteria.WarningFileHint",
      "This file has potentially redundant rules."
    )
  ), r.length || c.push(
    C(
      "EIDOLON.TileCriteria.UnmappedHint",
      "No criteria rules map to this file."
    )
  );
  const u = t.index === e.defaultIndex, d = r.slice(0, 2), f = [];
  u && f.push({
    kind: "default",
    text: C("EIDOLON.TileCriteria.DefaultBadge", "Default")
  });
  for (const g of d)
    f.push({
      kind: "rule",
      text: g
    });
  return r.length > d.length && f.push({
    kind: "meta",
    text: `+${r.length - d.length}`
  }), {
    index: t.index,
    isSelected: t.index === e.selectedFileIndex,
    isDefault: u,
    summaries: r,
    fullLabel: a,
    tooltip: c.join(`
`),
    title: mL(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : s ? "warning" : "",
    badges: f
  };
}
l(SL, "buildFileRowViewModel");
function wL(e) {
  var t, n;
  return !((t = e == null ? void 0 : e.errors) != null && t.length) && !((n = e == null ? void 0 : e.warnings) != null && n.length) ? null : e.errors.length ? {
    mode: "error",
    text: C(
      "EIDOLON.TileCriteria.ConflictSummary",
      `${e.errors.length} conflict(s) must be resolved before saving${e.warnings.length ? ` (${e.warnings.length} warning(s))` : ""}.`
    ),
    hint: C(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    )
  } : {
    mode: "warning",
    text: C(
      "EIDOLON.TileCriteria.WarningSummary",
      `${e.warnings.length} potential issue(s) detected.`
    ),
    hint: C(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    )
  };
}
l(wL, "buildConflictSummaryViewModel");
function EL(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
l(EL, "buildStatusViewModel");
const Dc = "__eidolon_any__", bs = /* @__PURE__ */ new WeakMap(), TL = P("criteria-engine.rule-editor");
function CL(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = Dc, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const s = document.createElement("option");
    s.value = o, s.textContent = o, n.appendChild(s);
  }
  return n.value = t ?? Dc, n;
}
l(CL, "createCriterionSelect");
function LL(e, t, n, i, r) {
  var c;
  const o = document.createElement("div");
  o.classList.add("eidolon-tile-criteria__rule-editor");
  const s = document.createElement("div");
  s.classList.add("eidolon-tile-criteria__rule-grid");
  for (const u of t.criteriaDefinitions) {
    const d = document.createElement("label");
    d.classList.add("eidolon-tile-criteria__rule-field");
    const f = document.createElement("span");
    f.classList.add("eidolon-tile-criteria__criterion-label"), f.textContent = u.label, d.appendChild(f);
    const h = CL(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Dc ? null : h.value;
      sL(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), s.appendChild(d);
  }
  o.appendChild(s);
  const a = document.createElement("button");
  return a.type = "button", a.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), a.textContent = C("EIDOLON.TileCriteria.RemoveRule", "Remove"), a.addEventListener("click", () => {
    aL(i, n, e.id), r();
  }), o.appendChild(a), o;
}
l(LL, "renderRuleEditor");
function qp(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
l(qp, "getDialogOwner");
function IL(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
l(IL, "findDialogRoot$1");
function kL(e, t, { renderEditor: n, onRefresh: i }) {
  const r = e.state, o = r.fileEntries.find((b) => b.index === t);
  if (!o) return document.createElement("div");
  const s = /* @__PURE__ */ l(() => {
    n == null || n(), i == null || i();
  }, "refreshAll"), a = document.createElement("section");
  a.classList.add("eidolon-tile-criteria__dialog-content");
  const c = document.createElement("header");
  c.classList.add("eidolon-tile-criteria__editor-header");
  const u = document.createElement("h4");
  u.textContent = r.relativePaths.get(o.index) || o.label, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = `#${o.index + 1} · ${o.path || C("EIDOLON.TileCriteria.UnknownPath", "Unknown path")}`, c.appendChild(d), a.appendChild(c);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__editor-controls");
  const h = document.createElement("button");
  h.type = "button", h.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), r.defaultIndex === o.index ? (h.textContent = C("EIDOLON.TileCriteria.IsDefault", "Default Target"), h.disabled = !0) : (h.textContent = C("EIDOLON.TileCriteria.SetDefault", "Set As Default"), h.addEventListener("click", () => {
    iL(e, o.index), s();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = C("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    rL(e, o.index), s();
  }), f.appendChild(m), a.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const p = al(r, o.index);
  if (p.length)
    for (const b of p)
      g.appendChild(LL(b, r, o.index, e, s));
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = C(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), g.appendChild(b);
  }
  a.appendChild(g);
  const v = document.createElement("button");
  return v.type = "button", v.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), v.textContent = C("EIDOLON.TileCriteria.AddRule", "Add Rule"), v.disabled = !r.criteriaDefinitions.length, v.addEventListener("click", () => {
    oL(e, o.index), s();
  }), a.appendChild(v), a;
}
l(kL, "buildRuleEditorContent");
function AL(e, t, { renderEditor: n } = {}) {
  var h, m, g, p;
  const i = qp(e);
  if (!i) return;
  const r = bs.get(i);
  if (r) {
    r.controller = e, r.fileIndex = t, r.renderEditor = n, (h = r.refresh) == null || h.call(r);
    return;
  }
  const o = {
    controller: e,
    fileIndex: t,
    renderEditor: n,
    host: null,
    refresh: null
  };
  bs.set(i, o);
  const s = /* @__PURE__ */ l(() => {
    bs.delete(i);
  }, "closeDialog"), a = /* @__PURE__ */ l(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      kL(o.controller, o.fileIndex, {
        renderEditor: o.renderEditor,
        onRefresh: a
      })
    );
  }, "refreshDialog");
  o.refresh = a;
  const c = C("EIDOLON.TileCriteria.EditorTitle", "Edit Tile Criteria Rules"), u = '<div class="eidolon-tile-criteria-editor-host"></div>', d = C("EIDOLON.TileCriteria.CloseEditor", "Close"), f = (p = (g = (m = globalThis.foundry) == null ? void 0 : m.applications) == null ? void 0 : g.api) == null ? void 0 : p.DialogV2;
  if (typeof (f == null ? void 0 : f.wait) == "function") {
    f.wait({
      window: { title: c },
      content: u,
      buttons: [{ action: "close", label: d, default: !0 }],
      render: /* @__PURE__ */ l((...v) => {
        var S;
        const b = IL(v), w = (S = b == null ? void 0 : b.querySelector) == null ? void 0 : S.call(b, ".eidolon-tile-criteria-editor-host");
        w instanceof HTMLElement && (o.host = w, a());
      }, "render"),
      close: s,
      rejectClose: !1
    }).catch((v) => {
      TL.warn("Rule editor dialog failed.", { error: v }), s();
    });
    return;
  }
  s();
}
l(AL, "openTileCriteriaRuleEditorDialog");
function em(e) {
  var i;
  const t = qp(e);
  if (!t) return;
  const n = bs.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
l(em, "refreshOpenTileCriteriaRuleEditor");
function jp(e, t, n, i, r, o) {
  const s = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of s) {
    const u = GC(c, e.folders.get(c));
    r.appendChild(OL(u, t, n, i, o));
  }
  const a = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  a.length && r.appendChild(ML(a, t, n, i, o));
}
l(jp, "renderTileCriteriaTreeNode");
function OL(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const s = document.createElement("div");
  s.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const a = document.createElement("i");
  a.classList.add("fa-solid", "fa-folder-open"), s.appendChild(a);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, s.appendChild(c), o.appendChild(s);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, jp(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
l(OL, "renderFolderNode");
function ML(e, t, n, i, r) {
  const o = document.createElement("li"), s = document.createElement("ul");
  s.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const a of e)
    s.appendChild(NL(a, t, n, i, r));
  return o.appendChild(s), o;
}
l(ML, "renderFileList");
function NL(e, t, n, i, r) {
  const o = e.entry, s = SL(t, o, e.name, i), a = document.createElement("li");
  a.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), s.conflictMode === "error" ? c.classList.add("has-conflict") : s.conflictMode === "warning" && c.classList.add("has-warning"), c.title = s.tooltip, s.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    nL(n, o.index), r(), AL(n, o.index, { renderEditor: r });
  }), xL(c, s), a.appendChild(c), a;
}
l(NL, "renderFileItem");
function xL(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const s = tm(t.indexBadge, "meta");
  s.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(s), i.appendChild(r);
  const a = document.createElement("span");
  a.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    a.appendChild(tm(c.text, c.kind));
  if (i.appendChild(a), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
l(xL, "appendFileRowContent");
function tm(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
l(tm, "createTileCriteriaBadge");
function _L(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const s = pL(e, n);
  cL(t, s);
  const a = bL(e, s), c = vL(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const S of a) {
    const E = document.createElement("button");
    E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), E.dataset.mode = S.mode, E.textContent = S.label, E.disabled = !S.isApplicable, S.isApplicable || (E.dataset.tooltip = S.tooltip, E.title = S.tooltip), S.isActive ? (E.classList.add("is-active"), E.setAttribute("aria-pressed", "true")) : E.setAttribute("aria-pressed", "false"), E.addEventListener("click", () => {
      lL(t, S.mode) && (r == null || r());
    }), d.appendChild(E);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = C("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (S) => {
    S.stopPropagation(), S.key === "Enter" && S.preventDefault();
  }), h.addEventListener("keyup", (S) => {
    S.stopPropagation();
  }), h.addEventListener("change", (S) => {
    S.stopPropagation();
  }), h.addEventListener("input", (S) => {
    S.stopPropagation();
    const E = h.selectionStart ?? h.value.length, I = h.selectionEnd ?? E;
    uL(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const T = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (T instanceof HTMLInputElement) {
        T.focus();
        try {
          T.setSelectionRange(E, I);
        } catch {
        }
      }
    });
  }), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("eidolon-tile-criteria__toolbar-actions");
  const g = document.createElement("button");
  g.type = "button";
  const p = C("EIDOLON.TileCriteria.Save", "Save Rules");
  g.classList.add("control", "ui-control", "eidolon-tile-criteria__toolbar-action", "icon-only"), g.dataset.tooltip = p, g.setAttribute("aria-label", p), g.title = p, g.innerHTML = '<i class="fa-solid fa-floppy-disk" inert=""></i>', g.disabled = n.errors.length > 0, g.addEventListener("click", () => {
    var S;
    (S = i.onSave) == null || S.call(i);
  }), m.appendChild(g);
  const v = document.createElement("button");
  v.type = "button";
  const b = C("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (v.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), v.dataset.tooltip = b, v.setAttribute("aria-label", b), v.title = b, v.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', v.addEventListener("click", () => {
    var S;
    (S = i.onClear) == null || S.call(i);
  }), m.appendChild(v), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const S = document.createElement("p");
    S.classList.add("notes", "eidolon-tile-criteria__filter-error"), S.textContent = `${C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(S);
  }
  const w = document.createElement("div");
  if (w.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const S = document.createElement("ul");
      S.classList.add("eidolon-tile-criteria__tree"), jp(VC(c.entries), e, t, n, S, r), w.appendChild(S);
    } else {
      const S = document.createElement("p");
      S.classList.add("notes"), S.textContent = C("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), w.appendChild(S);
    }
  else {
    const S = document.createElement("p");
    S.classList.add("notes"), S.textContent = C("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), w.appendChild(S);
  }
  return o.appendChild(w), o;
}
l(_L, "renderTileCriteriaTreePanel");
function vs(e) {
  const { section: t, state: n } = e, i = Dp(n);
  eL(e), t.replaceChildren();
  const r = /* @__PURE__ */ l(async () => {
    const c = await dL(e);
    vs(e), c && em(e);
  }, "handleSave"), o = /* @__PURE__ */ l(async () => {
    const c = await fL(e);
    vs(e), c && em(e);
  }, "handleClear");
  t.appendChild(
    _L(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ l(() => vs(e), "renderEditor")
    })
  );
  const s = wL(i);
  if (s) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = s.mode, u.textContent = s.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = s.hint, c.appendChild(d), t.appendChild(c);
  }
  const a = EL(n);
  if (a) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = a.mode, c.textContent = a.message, t.appendChild(c);
  }
}
l(vs, "renderTileCriteriaEditor");
function $L(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = tL({
    app: t,
    tile: e,
    section: n
  });
  return vs(i), i;
}
l($L, "createTileCriteriaEditor");
const Fs = "eidolon-tile-criteria", PL = "fa-solid fa-sliders", DL = "monks-active-tiles", FL = P("criteria-engine.tile-config-controls");
function RL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
l(RL, "getTileDocument");
function BL(e, t) {
  return od(
    e,
    t,
    Fs,
    C("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    PL
  );
}
l(BL, "ensureTileCriteriaTab");
function HL(e, t) {
  var i;
  return [
    ge(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    ge(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
l(HL, "resolveTileConfigRoot");
function qL() {
  var e;
  return ((e = game.modules.get(DL)) == null ? void 0 : e.active) === !0;
}
l(qL, "isMattActive");
function jL(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${Fs}']`).forEach((t) => t.remove());
}
l(jL, "removeInjectedTileCriteria");
function UL() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, a, c;
    const n = HL(e, t);
    if (!n) return;
    const i = RL(e);
    if (!i || (jL(n), !qL()))
      return;
    if (!Wo()) {
      (s = n.querySelector(`.item[data-tab='${Fs}']`)) == null || s.remove(), (a = n.querySelector(`.tab[data-tab='${Fs}']`)) == null || a.remove();
      return;
    }
    const r = $L(i, e), o = BL(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    FL.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
l(UL, "registerTileCriteriaConfigControls");
const Up = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], WL = /* @__PURE__ */ new Set([
  ...Up,
  "Checked",
  "Unchecked",
  "Individual",
  "All"
]);
function VL(e = ((n) => (n = ((t) => (t = globalThis.game) == null ? void 0 : t.scenes)()) == null ? void 0 : n.viewed)()) {
  if (!(e != null && e.id) || !globalThis.Tagger) return [];
  const i = { sceneId: e.id }, r = Tagger.getByTag(Up, i) ?? [], o = new Set([
    ...Tagger.getByTag("Disable Automation", i) ?? [],
    ...Tagger.getByTag("Settings", i) ?? []
  ].map((c) => c.id ?? c._id)), s = new Set(Array.from(e.lights ?? [], (c) => c.id ?? c._id)), a = /* @__PURE__ */ new Set();
  for (const c of r) {
    if (c.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const u = Tagger.getTags(c) ?? [], d = u.filter((h) => !WL.has(h));
    if (!d.length && !u.includes("All")) continue;
    const f = d.length ? Tagger.getByTag(d, i) ?? [] : e.lights ?? [];
    for (const h of f) {
      const m = h.id ?? h._id;
      s.has(m) && !o.has(m) && a.add(m);
    }
  }
  return Array.from(a);
}
l(VL, "buildLightControlsMap");
function GL() {
  Xg(VL);
}
l(GL, "registerCheckboxLightProvider");
const Wp = P("criteria"), zL = oe("criteria-engine", { logger: Wp });
function KL(e) {
  if (Array.isArray(e)) return e;
  if (e instanceof Map) return Array.from(e.values());
  if (e && typeof e == "object") {
    if (typeof e.values == "function")
      try {
        const t = Array.from(e.values());
        if (t.length > 0) return t;
      } catch {
      }
    return Object.values(e);
  }
  return [];
}
l(KL, "toList");
function YL(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
l(YL, "hasTool");
function JL(e, t) {
  if (Array.isArray(e.tools)) {
    e.tools.push(t);
    return;
  }
  if (e.tools instanceof Map) {
    e.tools.set(t.name, t);
    return;
  }
  if (e.tools && typeof e.tools == "object") {
    e.tools[t.name] = t;
    return;
  }
  e.tools = [t];
}
l(JL, "addTool");
function XL() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = KL(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (YL(n, "eidolonCriteriaSwitcher") || JL(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Za(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ l(() => xc(), "onClick")
    }));
  });
}
l(XL, "registerSceneControlButton");
function Ar(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
l(Ar, "hasOwnPath");
function QL() {
  const e = /* @__PURE__ */ l((i, r = null) => {
    i && TT(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ l((i, r = null) => {
    i && QT(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Ar(r, `flags.${X}.tileCriteria`) || Ar(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ l((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const s = Ar(o, `flags.${X}.presets`), a = i === "AmbientLight" && Ar(o, `flags.${X}.lightCriteria`), c = i === "Wall" && Ar(o, `flags.${X}.wallCriteria`);
      !s && !a && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
l(QL, "registerCriteriaCacheInvalidationHooks");
function ZL() {
  return zL.run(() => {
    rC(), GL(), XL(), UL(), QL(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ l(() => {
          var n, i, r;
          return Za(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (xc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = sl();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...TC,
        openCriteriaSwitcher: Mp,
        closeCriteriaSwitcher: Np,
        toggleCriteriaSwitcher: xc
      }, Wp.info("Criteria engine API registered."));
    });
  });
}
l(ZL, "registerCriteriaEngineHooks");
ZL();
function Vp(e, t) {
  if (!(e != null && e.isEmbedded)) return null;
  const n = e.parent ?? null;
  if (!n) return e;
  if (typeof n.getEmbeddedDocument == "function") {
    const r = n.getEmbeddedDocument(e.documentName, e.id);
    if (r) return r;
  }
  const i = typeof t == "string" ? n[t] : null;
  if (i != null && i.get) {
    const r = i.get(e.id);
    if (r) return r;
  }
  return e;
}
l(Vp, "getPersistedEmbeddedDocument");
const Yo = "__eidolon_default__";
function Gp(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (!i) continue;
    const r = typeof i.id == "string" ? i.id : null;
    if (!r) continue;
    const o = typeof i.name == "string" && i.name.trim() ? i.name.trim() : t;
    n.has(r) || n.set(r, o);
  }
  return n;
}
l(Gp, "buildCriteriaCategoryNameLookup");
function zp(e, t, n = [], {
  unnamedMappingLabel: i = "Unnamed Mapping",
  unnamedCategoryLabel: r = "Unnamed Category"
} = {}) {
  if (!e || typeof e != "object")
    return i;
  if (typeof e.label == "string" && e.label.trim())
    return e.label.trim();
  const o = e.categories ?? {}, s = [], a = /* @__PURE__ */ new Set();
  for (const u of n)
    !u || a.has(u) || (s.push(u), a.add(u));
  for (const u of Object.keys(o).sort((d, f) => d.localeCompare(f)))
    a.has(u) || (s.push(u), a.add(u));
  const c = s.map((u) => {
    var m;
    const d = o == null ? void 0 : o[u];
    if (typeof d != "string" || !d.trim()) return null;
    const f = d.trim();
    return `${((m = t == null ? void 0 : t.get) == null ? void 0 : m.call(t, u)) ?? r}=${f}`;
  }).filter(Boolean);
  return c.length > 0 ? c.join(" | ") : i;
}
l(zp, "formatCriteriaMappingOptionLabel");
function eI(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && Kp(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [a, c] of r)
      if ((s == null ? void 0 : s[a]) !== c) return !1;
    return !0;
  }) : i.slice();
}
l(eI, "filterCriteriaMappingsByCriteria");
function Kp(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
l(Kp, "isCriteriaMappingStaleForScene");
function Rs(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = Ei(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
l(Rs, "findCriteriaMappingIdByCategories");
function Cn(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
l(Cn, "getCriteriaMappingById");
function Fc(e, { baseSelectValue: t = Yo } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = Rs(e, n.categories);
    if (i) return i;
  }
  return "";
}
l(Fc, "resolveInitialCriteriaMappingSelection");
function tI(e, t, {
  baseSelectValue: n = Yo,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), s = r && r !== n ? !!Cn(e, r) : !1, a = !r || (r === n ? !o : !s);
  let c = !0;
  r === n ? c = i ? !1 : !o : r && (c = !s);
  const u = !r || r === n || !s, d = !r || r === n || !s;
  return {
    selectedValue: r,
    hasBase: o,
    mappingExists: s,
    applyDisabled: a,
    updateDisabled: c,
    editCriteriaDisabled: u,
    removeDisabled: d,
    hasEnabledAction: !c || !u || !d
  };
}
l(tI, "buildCriteriaMappingSwitcherState");
const nI = P("criteria-engine.mapping-selection");
async function Yp({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = Yo,
  warningMessage: o = "eidolon-utilities | Failed to persist mapping selection"
}) {
  if (!e || typeof i != "function") return null;
  try {
    if (!n)
      return await i(e, {});
    if (n === r)
      return await i(e, {
        mappingId: r,
        categories: null,
        updatedAt: Date.now()
      });
    const s = Cn(t, n);
    return s ? await i(e, {
      mappingId: s.id,
      categories: s.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (s) {
    return nI.warn("Failed to persist mapping selection.", { warningMessage: o, error: s }), null;
  }
}
l(Yp, "persistCriteriaMappingSelection");
const Tr = "__eidolon_default__";
function iI({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = Tr
}) {
  let i = t, r = Fc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ l(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), a = /* @__PURE__ */ l((S) => (r = S ?? "", s()), "selectMapping"), c = /* @__PURE__ */ l(() => (o = null, s()), "beginCreate"), u = /* @__PURE__ */ l((S = r) => {
    if (!S || S === n) return null;
    const E = Cn(i, S);
    return E ? (o = E.id, r = E.id, E) : null;
  }, "beginEdit"), d = /* @__PURE__ */ l(() => (o = null, s()), "cancelEdit"), f = /* @__PURE__ */ l(async (S) => (i = await jf(e, S), r = n, o = null, s()), "setBase"), h = /* @__PURE__ */ l((S) => {
    if (!o) return null;
    const E = Rs(i, S);
    return E && E !== o ? E : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ l(async ({ categories: S, config: E, replaceExisting: I = !1 }) => (i = o ? await RT(e, o, S, E, {
    replaceExisting: I
  }) : await Uf(e, S, E, {}), r = Rs(i, S) ?? o ?? "", o = null, s()), "saveMapping"), g = /* @__PURE__ */ l(() => Cn(i, r), "getSelectedMapping");
  return {
    snapshot: s,
    selectMapping: a,
    beginCreate: c,
    beginEdit: u,
    cancelEdit: d,
    setBase: f,
    findConflictForCategories: h,
    saveMapping: m,
    getSelectedMapping: g,
    getSelectedConfig: /* @__PURE__ */ l(() => {
      var S;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((S = g()) == null ? void 0 : S.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ l(async () => {
      const S = await Yp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: HT,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return S && (i = S), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ l(async (S) => {
      if (r === n)
        i = await jf(e, S);
      else if (r) {
        const E = g();
        if (!E) return s();
        i = await Uf(e, E.categories, S, {
          label: E.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ l(async () => (!r || r === n || (i = await BT(e, r), r = "", o = null), s()), "removeSelected")
  };
}
l(iI, "createAmbientLightCriteriaPanelController");
function Bs(e, t) {
  var c, u, d;
  const n = t ?? sI(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = bi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? wg(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (rI(r, s), oI(r, s));
  const a = bi(s);
  return $("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = a == null ? void 0 : a.config) != null && u.color),
    color: ((d = a == null ? void 0 : a.config) == null ? void 0 : d.color) ?? null
  }), a;
}
l(Bs, "captureAmbientLightFormConfig");
async function nm(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && ($("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
l(nm, "applyFormlessProperties");
function rI(e, t) {
  e.querySelectorAll("color-picker[name]").forEach((n) => {
    var c, u;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = typeof n.value == "string" ? n.value : "", o = ((c = n.ui) == null ? void 0 : c.input) ?? ((u = n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]')), s = (o == null ? void 0 : o.value) ?? "", a = r || s;
    typeof a != "string" || !a || (foundry.utils.setProperty(t, i, a), $("LightCriteria | Captured color-picker value", {
      path: i,
      pickerValue: r,
      swatchValue: s,
      chosenValue: a
    }));
  }), e.querySelectorAll("range-picker[name]").forEach((n) => {
    var h, m;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = n.value !== void 0 && n.value !== null ? String(n.value) : "", o = (h = n.querySelector) == null ? void 0 : h.call(n, 'input[type="range"]'), s = (m = n.querySelector) == null ? void 0 : m.call(n, 'input[type="number"]'), a = o instanceof HTMLInputElement ? o.value : "", c = s instanceof HTMLInputElement ? s.value : "", u = r || c || a;
    if (typeof u != "string" || !u.length) return;
    const d = Number(u), f = Number.isFinite(d) ? d : u;
    foundry.utils.setProperty(t, i, f), $("LightCriteria | Captured range-picker value", {
      path: i,
      elementValue: r,
      numberValue: c,
      rangeValue: a,
      chosenValue: f
    });
  });
}
l(rI, "captureCustomPickerValues");
function oI(e, t) {
  e.querySelectorAll("input[name], select[name], textarea[name]").forEach((n) => {
    const i = n.parentElement;
    if ((i == null ? void 0 : i.tagName) === "COLOR-PICKER" || (i == null ? void 0 : i.tagName) === "RANGE-PICKER") return;
    const r = n.getAttribute("name");
    if (r)
      if (n instanceof HTMLInputElement)
        if (n.type === "checkbox")
          foundry.utils.setProperty(t, r, n.checked);
        else if (n.type === "number" || n.type === "range") {
          const o = Number(n.value);
          Number.isFinite(o) && foundry.utils.setProperty(t, r, o);
        } else
          foundry.utils.setProperty(t, r, n.value);
      else (n instanceof HTMLSelectElement || n instanceof HTMLTextAreaElement) && foundry.utils.setProperty(t, r, n.value);
  });
}
l(oI, "capturePlainControlValues");
function sI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
l(sI, "getAmbientLightDocument$1");
const aI = P("light-criteria.form-fields");
function Hs(e, t, n) {
  if (!n || typeof n != "object") return;
  const i = foundry.utils.flattenObject(n, { safe: !0 });
  for (const [r, o] of Object.entries(i)) {
    const s = t.querySelectorAll(`[name="${r}"]`);
    if (s.length) {
      $("LightCriteria | Applying field", {
        path: r,
        value: o,
        elementCount: s.length
      });
      for (const a of s)
        a instanceof HTMLElement && a.tagName === "COLOR-PICKER" ? cI(a, o) : a instanceof HTMLElement && a.tagName === "RANGE-PICKER" ? uI(a, o) : a instanceof HTMLInputElement ? lI(a, o) : a instanceof HTMLSelectElement ? dI(a, o) : a instanceof HTMLTextAreaElement && fI(a, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
l(Hs, "applyConfigToForm");
function im(e, t = {}) {
  var s, a, c, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((s = n == null ? void 0 : n.ui) == null ? void 0 : s.text) ?? ((a = n == null ? void 0 : n.querySelector) == null ? void 0 : a.call(n, 'input[type="text"]')), o = ((c = n == null ? void 0 : n.ui) == null ? void 0 : c.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  $("LightCriteria | Color state after apply", {
    ...t,
    pickerValue: i,
    textValue: (r == null ? void 0 : r.value) ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
l(im, "logAppliedColorState");
function lI(e, t) {
  const n = e.type;
  if (n === "checkbox") {
    const o = !!t;
    e.checked !== o && (e.checked = o, gt(e));
    return;
  }
  if (n === "radio") {
    const o = t == null ? "" : String(t), s = e.value === o;
    e.checked !== s && (e.checked = s, s && gt(e));
    return;
  }
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, r = !0), r && gt(e);
}
l(lI, "applyValueToInput");
function cI(e, t) {
  var s, a, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (s = e.ui) != null && s.setValue && e.ui.setValue(n), i = !0);
  const r = ((a = e.ui) == null ? void 0 : a.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, gt(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, gt(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), $("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && gt(e);
}
l(cI, "applyValueToColorPicker");
function uI(e, t) {
  var c, u;
  const n = t == null ? "" : String(t), i = Number(n), r = Number.isFinite(i) ? i : n;
  let o = !1;
  e.value !== void 0 && e.value !== r && (e.value = r, o = !0), e.getAttribute("value") !== n && (e.setAttribute("value", n), o = !0);
  const s = (c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="range"]');
  s instanceof HTMLInputElement && s.value !== n && (s.value = n, gt(s));
  const a = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="number"]');
  if (a instanceof HTMLInputElement && a.value !== n && (a.value = n, gt(a)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (d) {
      aI.error("Range picker commit failed.", d);
    }
  $("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (s == null ? void 0 : s.value) ?? null,
    numberValue: (a == null ? void 0 : a.value) ?? null
  }), o && gt(e);
}
l(uI, "applyValueToRangePicker");
function dI(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, gt(e));
}
l(dI, "applyValueToSelect");
function fI(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, gt(e));
}
l(fI, "applyValueToTextarea");
function gt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
l(gt, "triggerInputChange");
function mI(e, {
  classBase: t,
  unnamedCategoryLabel: n,
  placeholderLabel: i
}) {
  var o, s;
  const r = document.createElement("div");
  r.classList.add(`${t}__category-list`);
  for (const a of e ?? []) {
    const c = document.createElement("label");
    c.classList.add(`${t}__category`);
    const u = document.createElement("span");
    u.classList.add(`${t}__category-name`), u.textContent = (s = (o = a.name) == null ? void 0 : o.trim) != null && s.call(o) ? a.name.trim() : n, c.appendChild(u);
    const d = document.createElement("select");
    d.dataset.categoryId = a.id, d.classList.add(`${t}__category-select`);
    const f = document.createElement("option");
    f.value = "", f.textContent = i, d.appendChild(f);
    for (const h of a.values ?? []) {
      const m = document.createElement("option");
      m.value = h, m.textContent = h, d.appendChild(m);
    }
    c.appendChild(d), r.appendChild(c);
  }
  return r;
}
l(mI, "createCriteriaCategorySelectionList");
function Jp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
l(Jp, "readCriteriaCategorySelections");
function ad(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
l(ad, "resetCriteriaCategorySelections");
function Xp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
l(Xp, "setCriteriaCategorySelections");
const rm = P("common.manager-dialog");
function Qp({
  app: e,
  homeContainer: t,
  registry: n,
  fieldset: i,
  action: r,
  tooltip: o,
  iconClass: s,
  title: a,
  closeLabel: c,
  fallbackWarning: u,
  hostClass: d = "eidolon-light-criteria-manager-host",
  onBeforeAttach: f = null
}) {
  const h = yI(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = hI(m, { action: r, tooltip: o, iconClass: s });
    const p = gI(m);
    p ? p.before(g) : m.append(g);
  }
  g.onclick = (p) => {
    p.preventDefault(), p.stopPropagation(), ld({
      app: e,
      registry: n,
      fieldset: i,
      title: a,
      closeLabel: c,
      fallbackWarning: u,
      hostClass: d,
      onBeforeAttach: f
    });
  };
}
l(Qp, "ensureManagerHeaderButton");
function ld({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: s = "eidolon-light-criteria-manager-host",
  onBeforeAttach: a = null
}) {
  var p, v, b, w, S, E, I;
  const c = (p = t == null ? void 0 : t.get) == null ? void 0 : p.call(t, e);
  if (c != null && c.rendered) {
    (v = c.bringToTop) == null || v.call(c);
    return;
  }
  const u = /* @__PURE__ */ l((...T) => {
    var M;
    const L = pI(T), A = (M = L == null ? void 0 : L.querySelector) == null ? void 0 : M.call(L, `.${s}`);
    A instanceof HTMLElement && (typeof a == "function" && a(n), n.hidden = !1, A.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ l(() => {
    var T;
    n.remove(), n.hidden = !0, (T = t == null ? void 0 : t.delete) == null || T.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${s}"></div>`, h = (S = (w = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : w.api) == null ? void 0 : S.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let T = !1;
      const L = /* @__PURE__ */ l(() => {
        T || (T = !0, d());
      }, "closeOnce");
      (E = t == null ? void 0 : t.set) == null || E.call(t, e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ l(() => {
        }, "bringToTop")
      }), h.wait({
        window: { title: i },
        content: f,
        buttons: [{ action: "close", label: r, default: !0 }],
        render: /* @__PURE__ */ l((...A) => u(...A), "render"),
        close: L,
        rejectClose: !1
      }).catch((A) => {
        rm.warn(o, { error: A }), L();
      });
      return;
    } catch (T) {
      rm.warn(o, { error: T }), d();
    }
  const m = globalThis.Dialog;
  if (typeof m != "function") return;
  const g = new m(
    {
      title: i,
      content: f,
      buttons: {
        close: {
          label: r
        }
      },
      render: /* @__PURE__ */ l((...T) => u(...T), "render"),
      close: d
    },
    {
      width: 640,
      resizable: !0
    }
  );
  (I = t == null ? void 0 : t.set) == null || I.call(t, e, g), g.render(!0);
}
l(ld, "openManagerDialog");
function hI(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
l(hI, "createHeaderActionControl");
function gI(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
l(gI, "findHeaderInsertAnchor");
function pI(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
l(pI, "findDialogRoot");
function yI(e, t) {
  var i;
  const n = ge(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
l(yI, "resolveApplicationRoot");
const Zp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function bI({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  Qp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: C("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Zp,
    onBeforeAttach: ey
  });
}
l(bI, "ensureAmbientLightCriteriaManagerHeaderButton");
function vI({ app: e, fieldset: t, registry: n }) {
  ld({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Zp,
    onBeforeAttach: ey
  });
}
l(vI, "openAmbientLightCriteriaManagerDialog");
function ey(e) {
  if (!(e instanceof HTMLElement) || e.dataset.managerLayout === "true") return;
  e.dataset.managerLayout = "true", e.classList.add("is-manager");
  const t = e.querySelector("legend"), n = e.querySelector("p.notes:not(.eidolon-light-criteria__status)"), i = e.querySelector(".eidolon-light-criteria__controls"), r = e.querySelector(".eidolon-light-criteria__status"), o = e.querySelector(".eidolon-light-criteria__creation"), s = Array.from(e.querySelectorAll(".eidolon-light-criteria__warning")), a = document.createElement("div");
  a.classList.add("eidolon-light-criteria-manager");
  const c = document.createElement("section");
  c.classList.add("eidolon-light-criteria-manager__section", "is-top"), a.appendChild(c);
  const u = document.createElement("section");
  u.classList.add("eidolon-light-criteria-manager__section", "is-bottom"), a.appendChild(u);
  const d = document.createElement("div");
  if (d.classList.add("eidolon-light-criteria-manager__header"), d.textContent = C("EIDOLON.LightCriteria.ManagerHeader", "Base State"), c.appendChild(d), r && c.appendChild(r), i && c.appendChild(i), s.length) {
    const h = document.createElement("div");
    h.classList.add("eidolon-light-criteria-manager__warnings");
    for (const m of s) h.appendChild(m);
    c.appendChild(h);
  }
  const f = document.createElement("div");
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = C("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(a), cd(e, o);
}
l(ey, "applyAmbientLightCriteriaManagerLayout");
function cd(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
l(cd, "syncAmbientLightCriteriaManagerSectionVisibility");
function om({
  app: e,
  fieldset: t,
  createButton: n,
  creationSection: i,
  categoryList: r,
  form: o,
  persistedLight: s,
  stateEntry: a,
  mode: c,
  mapping: u,
  preloadConfig: d
}) {
  a && (a.restoreConfig = Bs(e, s), a.editorMode = c, a.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Hs(e, o, d), c === "retarget" && (u != null && u.categories) ? Xp(r, u.categories) : ad(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? C(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? C("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), cd(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
l(om, "openAmbientLightCriteriaMappingEditor");
function qs({
  fieldset: e,
  creationSection: t,
  createButton: n,
  stateEntry: i
}) {
  i && (i.restoreConfig = null, i.editorMode = "create", i.editingMappingId = null), t.hidden = !0, n.setAttribute("aria-expanded", "false");
  const r = t.querySelector("p.notes");
  r instanceof HTMLElement && (r.textContent = C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const o = t.querySelector('button[data-action="save-mapping"]');
  o instanceof HTMLButtonElement && (o.textContent = C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), cd(e, t), requestAnimationFrame(() => {
    var s, a;
    (a = (s = i == null ? void 0 : i.app) == null ? void 0 : s.setPosition) == null || a.call(s, { height: "auto" });
  });
}
l(qs, "hideAmbientLightCriteriaMappingEditor");
function ty(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const s = !!(t != null && t.base), a = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = s ? n : i, u = typeof r == "function" ? r(a) : String(r ?? "").replace("{count}", String(a));
  e.textContent = [c, u].filter(Boolean).join(o);
}
l(ty, "updateCriteriaMappingStatus");
function SI(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), s = o && n;
  e.disabled = !s, e.title = s ? "" : o ? r : i;
}
l(SI, "updateCriteriaMappingCreateButtonState");
function ny(e, {
  categories: t,
  categoriesWithValues: n,
  className: i,
  noCategoriesText: r,
  noValuesText: o
}) {
  if (!(e instanceof HTMLElement)) return null;
  let s = null;
  if (!Array.isArray(t) || t.length === 0 ? s = r : (!Array.isArray(n) || n.length === 0) && (s = o), !s) return null;
  const a = document.createElement("p");
  return a.classList.add("notification", "warning", i), a.textContent = s, e.appendChild(a), a;
}
l(ny, "appendCriteriaMappingAvailabilityWarning");
function iy(e, {
  classBase: t,
  description: n,
  unnamedCategoryLabel: i,
  categoryPlaceholderLabel: r,
  saveLabel: o,
  cancelLabel: s,
  includeSectionDataset: a = !1,
  saveAction: c = null,
  cancelAction: u = null
}) {
  const d = document.createElement("div");
  d.classList.add(`${t}__creation`), d.hidden = !0, a && (d.dataset.section = "creation");
  const f = document.createElement("p");
  f.classList.add("notes"), f.textContent = n, d.appendChild(f);
  const h = mI(e, {
    classBase: t,
    unnamedCategoryLabel: i,
    placeholderLabel: r
  });
  d.appendChild(h);
  const m = document.createElement("div");
  m.classList.add(`${t}__creation-actions`), d.appendChild(m);
  const g = document.createElement("button");
  g.type = "button", c && (g.dataset.action = c), g.classList.add(`${t}__button`, "primary"), g.textContent = o, m.appendChild(g);
  const p = document.createElement("button");
  return p.type = "button", u && (p.dataset.action = u), p.classList.add(`${t}__button`, "secondary"), p.textContent = s, m.appendChild(p), {
    section: d,
    intro: f,
    categoryList: h,
    saveButton: g,
    cancelButton: p
  };
}
l(iy, "createCriteriaMappingCreationSection");
function wI(e, {
  classBase: t,
  headingLabel: n,
  unnamedCategoryLabel: i,
  anyLabel: r,
  clearLabel: o
}) {
  var g, p;
  const s = document.createElement("details");
  s.classList.add(`${t}__filter-details`);
  const a = document.createElement("summary");
  a.classList.add(`${t}__filter-summary`);
  const c = document.createElement("span");
  c.classList.add(`${t}__filter-summary-label`), c.textContent = n, a.appendChild(c);
  const u = document.createElement("span");
  u.classList.add(`${t}__filter-meta`), a.appendChild(u), s.appendChild(a);
  const d = document.createElement("div");
  d.classList.add(`${t}__filter-panel`);
  const f = document.createElement("div");
  f.classList.add(`${t}__filter-grid`);
  for (const v of e ?? []) {
    const b = document.createElement("label");
    b.classList.add(`${t}__filter`);
    const w = document.createElement("span");
    w.classList.add(`${t}__filter-name`), w.textContent = (p = (g = v.name) == null ? void 0 : g.trim) != null && p.call(g) ? v.name.trim() : i, b.appendChild(w);
    const S = document.createElement("select");
    S.dataset.filterCategoryId = v.id, S.classList.add(`${t}__filter-select`);
    const E = document.createElement("option");
    E.value = "", E.textContent = r, S.appendChild(E);
    for (const I of v.values ?? []) {
      const T = document.createElement("option");
      T.value = I, T.textContent = I, S.appendChild(T);
    }
    b.appendChild(S), f.appendChild(b);
  }
  d.appendChild(f);
  const h = document.createElement("div");
  h.classList.add(`${t}__filter-actions`);
  const m = document.createElement("button");
  return m.type = "button", m.dataset.action = "clear-mapping-filters", m.classList.add(`${t}__button`, "secondary", "compact"), m.textContent = o, h.appendChild(m), d.appendChild(h), s.appendChild(d), s.hidden = !Array.isArray(e) || e.length === 0, {
    details: s,
    grid: f,
    meta: u,
    clearButton: m
  };
}
l(wI, "createCriteriaMappingFilterControls");
function EI(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
l(EI, "readCriteriaMappingFilterSelections");
function TI(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
l(TI, "resetCriteriaMappingFilterSelections");
function CI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
  allLabel: o,
  activeLabel: s
}) {
  if (e instanceof HTMLElement) {
    if (!i) {
      e.textContent = o.replace("{count}", String(t));
      return;
    }
    e.textContent = s.replace("{active}", String(r)).replace("{visible}", String(n)).replace("{total}", String(t));
  }
}
l(CI, "updateCriteriaMappingFilterMeta");
function Ur(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
l(Ur, "addClassNames");
function ry({
  fieldsetClasses: e,
  legendText: t,
  descriptionText: n,
  controlsClassName: i,
  buttonClassName: r,
  statusClassNames: o,
  setBaseButton: s = {},
  createButton: a = {}
}) {
  const c = document.createElement("fieldset");
  Ur(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = sm({
    classNames: r,
    ...s
  });
  f.appendChild(h);
  const m = sm({
    classNames: r,
    ...a
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return Ur(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
l(ry, "createCriteriaMappingPanelShell");
function oy({
  selectId: e,
  regionClasses: t,
  switcherClassName: n,
  switcherLabelClassName: i,
  switcherControlsClassName: r,
  selectClassName: o,
  buttonClassName: s,
  menuClassName: a,
  menuToggleClassName: c,
  menuListClassName: u,
  menuItemClassName: d,
  emptyStateClasses: f,
  selectLabel: h,
  applyLabel: m,
  emptyStateText: g,
  moreActionsLabel: p,
  filterElement: v = null,
  selectAction: b = null,
  applyAction: w = null,
  menuAction: S = null,
  menuItems: E = []
}) {
  const I = document.createElement("div");
  Ur(I, t);
  const T = document.createElement("div");
  T.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, T.appendChild(L), (v == null ? void 0 : v.nodeType) === 1 && T.appendChild(v);
  const A = document.createElement("div");
  A.classList.add(r), T.appendChild(A);
  const M = document.createElement("select");
  M.id = e, M.classList.add(o), b && (M.dataset.action = b), A.appendChild(M);
  const _ = document.createElement("button");
  _.type = "button", w && (_.dataset.action = w), _.classList.add(s, "secondary"), _.textContent = m, A.appendChild(_);
  const { actionsMenu: D, actionsSummary: F, buttons: U } = LI({
    menuClassName: a,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: p,
    menuAction: S,
    menuItems: E
  });
  A.appendChild(D), I.appendChild(T);
  const R = document.createElement("p");
  return Ur(R, f), R.textContent = g, I.appendChild(R), {
    switcherRegion: I,
    switcher: T,
    switcherEmptyState: R,
    switcherControls: A,
    mappingSelect: M,
    applyButton: _,
    actionsMenu: D,
    actionsSummary: F,
    menuButtons: U
  };
}
l(oy, "createCriteriaMappingSwitcherPanel");
function sm({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), Ur(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
l(sm, "createPanelButton");
function LI({
  menuClassName: e,
  menuToggleClassName: t,
  menuListClassName: n,
  menuItemClassName: i,
  moreActionsLabel: r,
  menuAction: o,
  menuItems: s
}) {
  const a = document.createElement("details");
  a.classList.add(e), o && (a.dataset.action = o);
  const c = document.createElement("summary");
  c.classList.add(t), c.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>', c.setAttribute("aria-label", r), c.dataset.tooltip = r, a.appendChild(c);
  const u = document.createElement("div");
  u.classList.add(n), a.appendChild(u);
  const d = {};
  for (const f of s) {
    const h = document.createElement("button");
    h.type = "button", f.action && (h.dataset.action = f.action), h.classList.add(i), f.danger && h.classList.add("danger"), h.textContent = f.label, u.appendChild(h), f.key && (d[f.key] = h);
  }
  return { actionsMenu: a, actionsSummary: c, menuList: u, buttons: d };
}
l(LI, "createCriteriaMappingActionsMenu");
function II({
  app: e,
  ambientLight: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: s,
    statusLine: a
  } = ry({
    fieldsetClasses: "eidolon-light-criteria",
    legendText: C("EIDOLON.LightCriteria.Legend", "Scene Criteria Lighting"),
    descriptionText: C(
      "EIDOLON.LightCriteria.Description",
      "Capture a base lighting state, then map criteria values to lighting configurations."
    ),
    controlsClassName: "eidolon-light-criteria__controls",
    buttonClassName: "eidolon-light-criteria__button",
    statusClassNames: ["notes", "eidolon-light-criteria__status"],
    setBaseButton: {
      label: C("EIDOLON.LightCriteria.SetBase", "Set Base"),
      action: "make-default"
    },
    createButton: {
      label: C("EIDOLON.LightCriteria.CreateMapping", "Add Criteria Mapping"),
      action: "create-mapping",
      ariaExpanded: !1
    }
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = kI(i), d = AI(c, u.filterDetails);
  ny(r, {
    categories: n,
    categoriesWithValues: i,
    className: "eidolon-light-criteria__warning",
    noCategoriesText: C(
      "EIDOLON.LightCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven lighting."
    ),
    noValuesText: C(
      "EIDOLON.LightCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    )
  });
  const f = OI(i);
  return r.appendChild(f.creationSection), {
    fieldset: r,
    ...d,
    makeDefaultButton: o,
    createButton: s,
    statusLine: a,
    ...u,
    ...f
  };
}
l(II, "createAmbientLightCriteriaPanelElements");
function kI(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = wI(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: C("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: C("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: C("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
l(kI, "createAmbientLightCriteriaFilterControls");
function AI(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: s,
    actionsMenu: a,
    actionsSummary: c,
    menuButtons: u
  } = oy({
    selectId: e,
    regionClasses: "eidolon-light-criteria-main-switcher",
    switcherClassName: "eidolon-light-criteria__switcher",
    switcherLabelClassName: "eidolon-light-criteria__switcher-label",
    switcherControlsClassName: "eidolon-light-criteria__switcher-controls",
    selectClassName: "eidolon-light-criteria__select",
    buttonClassName: "eidolon-light-criteria__button",
    menuClassName: "eidolon-light-criteria__menu",
    menuToggleClassName: "eidolon-light-criteria__menu-toggle",
    menuListClassName: "eidolon-light-criteria__menu-list",
    menuItemClassName: "eidolon-light-criteria__menu-item",
    emptyStateClasses: ["notes", "eidolon-light-criteria-main-switcher__empty"],
    selectLabel: C("EIDOLON.LightCriteria.SelectLabel", "Criteria Mapping"),
    applyLabel: C("EIDOLON.LightCriteria.ApplyButton", "Apply"),
    emptyStateText: C(
      "EIDOLON.LightCriteria.ActiveRequiresBase",
      "Set Base Lighting to enable mapping selection and actions."
    ),
    moreActionsLabel: C("EIDOLON.LightCriteria.MoreActions", "More actions"),
    filterElement: t,
    selectAction: "select-mapping",
    applyAction: "apply-selected-mapping",
    menuAction: "mapping-actions-menu",
    menuItems: [
      {
        key: "update",
        action: "update-selected-mapping",
        label: C(
          "EIDOLON.LightCriteria.UpdateSelected",
          "Save current config to selected"
        )
      },
      {
        key: "editCriteria",
        action: "edit-selected-mapping-criteria",
        label: C(
          "EIDOLON.LightCriteria.EditSelectedCriteria",
          "Edit selected mapping criteria"
        )
      },
      {
        key: "remove",
        action: "remove-selected-mapping",
        danger: !0,
        label: C("EIDOLON.LightCriteria.RemoveSelected", "Delete selected mapping")
      }
    ]
  });
  return {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyMappingButton: s,
    actionsMenu: a,
    actionsSummary: c,
    updateMappingButton: u.update,
    editCriteriaButton: u.editCriteria,
    removeMappingButton: u.remove
  };
}
l(AI, "createAmbientLightCriteriaSwitcherPanel");
function OI(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = iy(e, {
    classBase: "eidolon-light-criteria",
    description: C(
      "EIDOLON.LightCriteria.CreateDescription",
      "Assign scene criteria values to map the current configuration."
    ),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    categoryPlaceholderLabel: C("EIDOLON.LightCriteria.IgnoreCategory", "Ignore"),
    saveLabel: C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping"),
    cancelLabel: C("EIDOLON.LightCriteria.Cancel", "Cancel"),
    includeSectionDataset: !0,
    saveAction: "save-mapping",
    cancelAction: "cancel-create"
  });
  return { creationSection: t, categoryList: n, saveMappingButton: i, cancelMappingButton: r };
}
l(OI, "createAmbientLightCriteriaCreationSection");
async function sy({ title: e, content: t, defaultYes: n = !1 }) {
  var o, s, a;
  const i = (a = (s = (o = globalThis.foundry) == null ? void 0 : o.applications) == null ? void 0 : s.api) == null ? void 0 : a.DialogV2;
  if (typeof (i == null ? void 0 : i.confirm) == "function")
    return i.confirm({
      window: { title: e },
      content: t,
      rejectClose: !1
    });
  const r = globalThis.Dialog;
  return typeof (r == null ? void 0 : r.confirm) != "function" ? !1 : r.confirm({
    title: e,
    content: t,
    yes: /* @__PURE__ */ l(() => !0, "yes"),
    no: /* @__PURE__ */ l(() => !1, "no"),
    defaultYes: n
  });
}
l(sy, "confirmDialog");
function ay(e, t, n, i, {
  baseSelectValue: r = Yo,
  categoryOrder: o = [],
  mappings: s = null,
  placeholderLabel: a = "Select a mapping",
  baseLabel: c = "Base State",
  unnamedMappingLabel: u = "Unnamed Mapping",
  unnamedCategoryLabel: d = "Unnamed Category",
  preservePreviousSelection: f = !1,
  isStaleMapping: h = null,
  stalePrefix: m = "⚠ "
} = {}) {
  if (!(e instanceof HTMLSelectElement)) return;
  const g = typeof i == "string" ? i : "", p = !!(t != null && t.base), v = Array.isArray(s) ? s.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], b = e.value;
  e.innerHTML = "";
  const w = document.createElement("option");
  w.value = "", w.textContent = a, w.disabled = p, e.appendChild(w);
  const S = document.createElement("option");
  S.value = r, S.textContent = c, S.disabled = !p, e.appendChild(S), v.slice().sort((L, A) => {
    var D, F;
    const M = _l(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), _ = _l(A, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return M.localeCompare(_, ((F = (D = globalThis.game) == null ? void 0 : D.i18n) == null ? void 0 : F.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((L) => {
    if (!(L != null && L.id)) return;
    const A = document.createElement("option");
    A.value = L.id;
    const M = _l(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(L) ? (A.textContent = `${m}${M}`, A.style.fontStyle = "italic", A.dataset.stale = "true") : A.textContent = M, e.appendChild(A);
  });
  const E = new Set(
    Array.from(e.options).filter((L) => !L.disabled).map((L) => L.value)
  ), I = p && b === "" ? "" : b, T = g || (f && E.has(I) ? I : "");
  T && E.has(T) ? e.value = T : p ? e.value = r : e.value = "";
}
l(ay, "populateCriteriaMappingSelector");
function _l(e, t, n, i) {
  return zp(e, t, n, i);
}
l(_l, "formatMappingLabel");
function ly({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s,
  baseSelectValue: a = Yo,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = tI(s, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: a,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
l(ly, "syncCriteriaMappingSwitcherControls");
function cy({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
l(cy, "syncCriteriaMappingActiveVisibility");
const uy = Tr;
async function MI() {
  return sy({
    title: C("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
l(MI, "confirmAmbientLightCriteriaConflict");
async function NI() {
  return sy({
    title: C("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
l(NI, "confirmAmbientLightCriteriaMappingRemoval");
function Rc(e, t) {
  ty(e, t, {
    baseReadyLabel: C("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: C(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: C("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
l(Rc, "updateAmbientLightCriteriaStatusLine");
function xI(e, { state: t, hasCategories: n }) {
  SI(e, {
    state: t,
    hasCategories: n,
    noBaseTitle: C(
      "EIDOLON.LightCriteria.CreateDisabledNoBase",
      "Save a base lighting state before creating criteria mappings."
    ),
    noCategoriesTitle: C(
      "EIDOLON.LightCriteria.CreateDisabledNoCategories",
      "Add scene criteria with values before creating mappings."
    )
  });
}
l(xI, "updateAmbientLightCriteriaCreateButtonState");
function _I({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  ly({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: uy,
    allowBaseUpdateWithoutBase: !0
  });
}
l(_I, "syncAmbientLightCriteriaMappingSwitcherState");
function $I(e) {
  return Gp(e, {
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
l($I, "buildAmbientLightCriteriaCategoryNameLookup");
function PI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  CI(
    e,
    { totalCount: t, visibleCount: n, hasFilters: i, activeFilterCount: r },
    {
      allLabel: C("EIDOLON.LightCriteria.FilterSummaryAll", "All ({count})"),
      activeLabel: C(
        "EIDOLON.LightCriteria.FilterSummaryActive",
        "{active} filters · {visible}/{total}"
      )
    }
  );
}
l(PI, "updateAmbientLightCriteriaMappingFilterMeta");
function DI(e, t, n, i, r = {}) {
  ay(e, t, n, i, {
    baseSelectValue: uy,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: C("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ l((o) => Kp(o, n), "isStaleMapping")
  });
}
l(DI, "populateAmbientLightCriteriaMappingSelector");
function Bc(e, t, n = []) {
  return zp(e, t, n, {
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
l(Bc, "formatAmbientLightCriteriaMappingOptionLabel");
function Hc({ switcher: e, emptyState: t, state: n }) {
  cy({ switcher: e, emptyState: t, state: n });
}
l(Hc, "syncAmbientLightCriteriaActiveMappingVisibility");
const $l = Tr;
function FI({
  app: e,
  form: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: s,
  stateEntry: a,
  getCurrentState: c,
  syncControllerSnapshot: u,
  syncStatusAndControls: d,
  refreshMappingSelector: f,
  closeActionsMenu: h
}) {
  const {
    fieldset: m,
    createButton: g,
    mappingSelect: p,
    applyMappingButton: v,
    creationSection: b
  } = r, w = /* @__PURE__ */ l(async () => {
    var T, L, A, M, _, D, F, U, R, W, G, q, H, ue, Z;
    const S = p.value ?? "";
    if (!S) {
      (L = (T = ui.notifications) == null ? void 0 : T.warn) == null || L.call(
        T,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(a.selectedMapping);
      return;
    }
    if (S === $l) {
      const de = c();
      if (!(de != null && de.base)) {
        (M = (A = ui.notifications) == null ? void 0 : A.warn) == null || M.call(
          A,
          C(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      qs({ fieldset: m, creationSection: b, createButton: g, stateEntry: a }), Hs(e, t, de.base), await nm(n, de.base), i.selectMapping($l), await i.persistSelectedMapping(), u(), f(a.selectedMapping), d(), im(t, {
        mappingId: $l,
        color: ((F = (D = (_ = c()) == null ? void 0 : _.base) == null ? void 0 : D.config) == null ? void 0 : F.color) ?? null
      }), (R = (U = ui.notifications) == null ? void 0 : U.info) == null || R.call(
        U,
        C(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), h();
      return;
    }
    i.selectMapping(S);
    const E = i.getSelectedMapping();
    if (!E) {
      (G = (W = ui.notifications) == null ? void 0 : W.warn) == null || G.call(
        W,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), a.selectedMapping = "", f(a.selectedMapping);
      return;
    }
    qs({ fieldset: m, creationSection: b, createButton: g, stateEntry: a }), Hs(e, t, E.config), await nm(n, E.config), i.selectMapping(E.id), await i.persistSelectedMapping(), u(), f(a.selectedMapping), d(), im(t, {
      mappingId: E.id,
      color: ((H = (q = E.config) == null ? void 0 : q.config) == null ? void 0 : H.color) ?? null
    });
    const I = Bc(
      E,
      o,
      s
    );
    (Z = (ue = ui.notifications) == null ? void 0 : ue.info) == null || Z.call(
      ue,
      C(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", I)
    ), h();
  }, "applySelectedMapping");
  v.addEventListener("click", () => {
    w();
  }), p.addEventListener("keydown", (S) => {
    S.key === "Enter" && (S.preventDefault(), w());
  });
}
l(FI, "bindAmbientLightCriteriaApplyActions");
const am = Tr, RI = P("light-criteria.editor-actions");
function BI({
  app: e,
  form: t,
  persistedLight: n,
  controller: i,
  elements: r,
  categoriesWithValues: o,
  managerDialogs: s,
  stateEntry: a,
  getCurrentState: c,
  syncControllerSnapshot: u,
  refreshMappingSelector: d,
  closeActionsMenu: f
}) {
  const {
    fieldset: h,
    switcher: m,
    switcherEmptyState: g,
    createButton: p,
    statusLine: v,
    editCriteriaButton: b,
    removeMappingButton: w,
    creationSection: S,
    categoryList: E,
    saveMappingButton: I,
    cancelMappingButton: T
  } = r;
  p.addEventListener("click", () => {
    var A, M, _, D;
    const L = c();
    if (!(L != null && L.base)) {
      (M = (A = ui.notifications) == null ? void 0 : A.warn) == null || M.call(
        A,
        C(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (o.length === 0) {
      (D = (_ = ui.notifications) == null ? void 0 : _.warn) == null || D.call(
        _,
        C(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    i.beginCreate(), u(), om({
      app: e,
      fieldset: h,
      createButton: p,
      creationSection: S,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: a,
      mode: "create",
      mapping: null,
      preloadConfig: c().base
    });
  }), b.addEventListener("click", () => {
    var M, _, D, F;
    const L = a.selectedMapping;
    if (!L || L === am) {
      (_ = (M = ui.notifications) == null ? void 0 : M.warn) == null || _.call(
        M,
        C(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    i.selectMapping(L);
    const A = i.beginEdit(L);
    if (!A) {
      (F = (D = ui.notifications) == null ? void 0 : D.warn) == null || F.call(
        D,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), vI({ app: e, fieldset: h, registry: s }), om({
      app: e,
      fieldset: h,
      createButton: p,
      creationSection: S,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: a,
      mode: "retarget",
      mapping: A,
      preloadConfig: A.config
    });
  }), I.addEventListener("click", async () => {
    var A, M, _, D, F, U, R, W, G, q;
    const L = Jp(E);
    if (!L) {
      (M = (A = ui.notifications) == null ? void 0 : A.warn) == null || M.call(
        A,
        C(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    I.disabled = !0;
    try {
      const H = Bs(e, n);
      if (a.editorMode === "retarget" && a.editingMappingId) {
        const Z = a.editingMappingId, de = i.findConflictForCategories(L);
        let ie = !1;
        if (de && (ie = await MI(), !ie)) {
          I.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: L,
          config: H,
          replaceExisting: ie
        }), u(), $("LightCriteria | Mapping criteria retargeted", {
          mappingId: Z,
          categories: L,
          replaced: ie,
          configColor: ((_ = H == null ? void 0 : H.config) == null ? void 0 : _.color) ?? null
        }), (F = (D = ui.notifications) == null ? void 0 : D.info) == null || F.call(
          D,
          C(
            "EIDOLON.LightCriteria.MappingCriteriaUpdated",
            "Updated mapping criteria for the selected mapping."
          )
        );
      } else
        await i.saveMapping({
          categories: L,
          config: H
        }), u(), $("LightCriteria | Mapping saved from editor", {
          categories: L,
          configColor: ((U = H == null ? void 0 : H.config) == null ? void 0 : U.color) ?? null
        }), (W = (R = ui.notifications) == null ? void 0 : R.info) == null || W.call(
          R,
          C(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const ue = c();
      Rc(v, ue), Hc({
        switcher: m,
        emptyState: g,
        state: ue
      }), d(a.selectedMapping), qs({ fieldset: h, creationSection: S, createButton: p, stateEntry: a }), f();
    } catch (H) {
      RI.error("Failed to persist light criteria mapping.", H, {
        lightId: (n == null ? void 0 : n.id) ?? (n == null ? void 0 : n._id) ?? null
      }), (q = (G = ui.notifications) == null ? void 0 : G.error) == null || q.call(
        G,
        C(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      I.disabled = !1;
    }
  }), T.addEventListener("click", () => {
    a != null && a.restoreConfig && Hs(e, t, a.restoreConfig), qs({ fieldset: h, creationSection: S, createButton: p, stateEntry: a });
  }), w.addEventListener("click", async () => {
    var _, D;
    const L = a.selectedMapping;
    if (!L || L === am || !await NI()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const M = c();
    Rc(v, M), Hc({
      switcher: m,
      emptyState: g,
      state: M
    }), d(a.selectedMapping), f(), (D = (_ = ui.notifications) == null ? void 0 : _.info) == null || D.call(
      _,
      C("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
l(BI, "bindAmbientLightCriteriaEditorActions");
const lm = Tr, cm = P("light-criteria.update-actions");
function HI({
  app: e,
  persistedLight: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: s,
  stateEntry: a,
  getCurrentState: c,
  syncControllerSnapshot: u,
  syncStatusAndControls: d,
  refreshMappingSelector: f,
  closeActionsMenu: h,
  syncSwitcher: m
}) {
  const {
    makeDefaultButton: g,
    updateMappingButton: p
  } = r, v = /* @__PURE__ */ l(async () => {
    var w, S, E, I, T, L, A, M, _, D, F, U, R, W, G, q, H, ue;
    const b = a.selectedMapping;
    if (!b) {
      (S = (w = ui.notifications) == null ? void 0 : w.warn) == null || S.call(
        w,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }
    p.disabled = !0;
    try {
      const Z = Bs(e, t);
      if (b === lm)
        await i.updateSelected(Z), u(), $("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((E = Z == null ? void 0 : Z.config) == null ? void 0 : E.color) ?? null
        }), (T = (I = ui.notifications) == null ? void 0 : I.info) == null || T.call(
          I,
          C(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), a.selectedMapping = lm;
      else {
        i.selectMapping(b);
        const de = i.getSelectedMapping();
        if (!de) {
          (A = (L = ui.notifications) == null ? void 0 : L.warn) == null || A.call(
            L,
            C(
              "EIDOLON.LightCriteria.MappingUnavailable",
              "The selected criteria mapping is no longer available."
            )
          ), a.selectedMapping = "", f(a.selectedMapping);
          return;
        }
        await i.updateSelected(Z), u();
        const ie = c();
        $("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((M = Z == null ? void 0 : Z.config) != null && M.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((_ = ie.mappings.find((Y) => (Y == null ? void 0 : Y.id) === b)) == null ? void 0 : _.config) ?? null : null
        });
        const fe = Cn(ie, b), xe = Bc(fe || de, o, s);
        $("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: de.categories,
          updatedColor: ((D = Z == null ? void 0 : Z.config) == null ? void 0 : D.color) ?? null,
          storedColor: ((U = (F = fe == null ? void 0 : fe.config) == null ? void 0 : F.config) == null ? void 0 : U.color) ?? ((W = (R = de.config) == null ? void 0 : R.config) == null ? void 0 : W.color) ?? null
        }), (q = (G = ui.notifications) == null ? void 0 : G.info) == null || q.call(
          G,
          C(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", xe)
        ), a.selectedMapping = b;
      }
      d(), f(a.selectedMapping), h();
    } catch (Z) {
      cm.error("Failed to update light criteria mapping.", Z, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (ue = (H = ui.notifications) == null ? void 0 : H.error) == null || ue.call(
        H,
        C(
          "EIDOLON.LightCriteria.MappingUpdateError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      p.disabled = !1, m();
    }
  }, "updateSelectedMapping");
  p.addEventListener("click", () => {
    v();
  }), g.addEventListener("click", async () => {
    var b, w, S, E, I;
    g.disabled = !0;
    try {
      const T = Bs(e, t);
      await i.setBase(T), u(), $("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = T == null ? void 0 : T.config) == null ? void 0 : b.color) ?? null
      }), (S = (w = ui.notifications) == null ? void 0 : w.info) == null || S.call(
        w,
        C(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(a.selectedMapping);
    } catch (T) {
      cm.error("Failed to store base light criteria state.", T, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (I = (E = ui.notifications) == null ? void 0 : E.error) == null || I.call(
        E,
        C(
          "EIDOLON.LightCriteria.BaseError",
          "Failed to save the base lighting state. Check the console for details."
        )
      );
    } finally {
      g.disabled = !1;
    }
  });
}
l(HI, "bindAmbientLightCriteriaUpdateActions");
function qI({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  controller: r,
  elements: o,
  categoriesWithValues: s,
  categoryNameLookup: a,
  categoryOrder: c,
  managerDialogs: u,
  session: d
}) {
  const { stateEntry: f } = d;
  let h = d.getCurrentState();
  const m = /* @__PURE__ */ l(() => {
    d.syncControllerSnapshot(), h = d.getCurrentState();
  }, "syncControllerSnapshot"), g = /* @__PURE__ */ l(() => {
    d.syncStatusAndControls(), h = d.getCurrentState();
  }, "syncStatusAndControls"), p = /* @__PURE__ */ l((...w) => {
    d.refreshMappingSelector(...w), h = d.getCurrentState();
  }, "refreshMappingSelector"), v = /* @__PURE__ */ l(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ l(() => h, "getCurrentState");
  FI({
    app: e,
    form: t,
    lightDocument: i,
    controller: r,
    elements: o,
    categoryNameLookup: a,
    categoryOrder: c,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    syncStatusAndControls: g,
    refreshMappingSelector: p,
    closeActionsMenu: v
  }), HI({
    app: e,
    persistedLight: n,
    lightDocument: i,
    controller: r,
    elements: o,
    categoryNameLookup: a,
    categoryOrder: c,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    syncStatusAndControls: g,
    refreshMappingSelector: p,
    closeActionsMenu: v,
    syncSwitcher: d.syncSwitcher
  }), p(f.selectedMapping), BI({
    app: e,
    form: t,
    persistedLight: n,
    controller: r,
    elements: o,
    categoriesWithValues: s,
    managerDialogs: u,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    refreshMappingSelector: p,
    closeActionsMenu: v
  });
}
l(qI, "bindAmbientLightCriteriaPanelCommandActions");
function jI({
  app: e,
  controller: t,
  elements: n,
  categoriesWithValues: i,
  categoryNameLookup: r,
  categoryOrder: o
}) {
  const {
    switcher: s,
    switcherEmptyState: a,
    createButton: c,
    statusLine: u,
    filterDetails: d,
    filterGrid: f,
    filterMeta: h,
    clearFiltersButton: m,
    mappingSelect: g,
    applyMappingButton: p,
    actionsMenu: v,
    actionsSummary: b,
    updateMappingButton: w,
    editCriteriaButton: S,
    removeMappingButton: E
  } = n;
  let { state: I } = t.snapshot();
  const T = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, L = /* @__PURE__ */ l(() => I, "getCurrentState"), A = /* @__PURE__ */ l(() => {
    v.open = !1;
  }, "closeActionsMenu"), M = /* @__PURE__ */ l(() => {
    const R = t.snapshot();
    I = R.state, T.selectedMapping = R.selectedMappingId, T.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), _ = /* @__PURE__ */ l(() => {
    Rc(u, I), Hc({
      switcher: s,
      emptyState: a,
      state: I
    }), xI(c, {
      state: I,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), D = /* @__PURE__ */ l(() => {
    _I({
      mappingSelect: g,
      applyMappingButton: p,
      updateMappingButton: w,
      editCriteriaButton: S,
      removeMappingButton: E,
      actionsMenu: v,
      state: I
    });
  }, "syncSwitcher"), F = /* @__PURE__ */ l((R = T.selectedMapping) => {
    const W = EI(f), G = Array.isArray(I == null ? void 0 : I.mappings) ? I.mappings : [], q = eI(G, W, r), H = Object.keys(W).length;
    T.mappingFilters = W, m.disabled = H === 0, PI(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: H > 0,
      activeFilterCount: H
    }), d.classList.toggle("has-active-filters", H > 0), DI(
      g,
      I,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), T.selectedMapping = g.value ?? "", t.selectMapping(T.selectedMapping), D(), v.classList.contains("is-disabled") && A();
  }, "refreshMappingSelector"), U = /* @__PURE__ */ l(() => {
    b.addEventListener("click", (R) => {
      v.classList.contains("is-disabled") && (R.preventDefault(), A());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const W = T.selectedMapping;
        F(W), T.selectedMapping !== W && t.persistSelectedMapping().then(() => {
          M();
        });
      });
    }), m.addEventListener("click", () => {
      TI(f);
      const R = T.selectedMapping;
      F(R), d.open = !1, T.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        M();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: T.selectedMapping } = t.selectMapping(g.value ?? "")), D(), t.persistSelectedMapping().then(() => {
        M();
      });
    });
  }, "bindSelectionEvents");
  return _(), {
    stateEntry: T,
    getCurrentState: L,
    closeActionsMenu: A,
    syncControllerSnapshot: M,
    syncStatusAndControls: _,
    syncSwitcher: D,
    refreshMappingSelector: F,
    bindSelectionEvents: U
  };
}
l(jI, "createAmbientLightCriteriaPanelSession");
function UI({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  ambientLight: r,
  scene: o,
  controller: s,
  elements: a,
  categoriesWithValues: c,
  categoryNameLookup: u,
  categoryOrder: d,
  managerDialogs: f
}) {
  const h = jI({
    app: e,
    controller: s,
    elements: a,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d
  }), m = h.getCurrentState();
  $("LightCriteria | Controls injected", {
    sceneId: (o == null ? void 0 : o.id) ?? null,
    lightId: (r == null ? void 0 : r.id) ?? null,
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    categories: c.length
  }), h.bindSelectionEvents(), qI({
    app: e,
    form: t,
    persistedLight: n,
    lightDocument: i,
    controller: s,
    elements: a,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: f,
    session: h
  });
}
l(UI, "bindAmbientLightCriteriaPanelActions");
const um = /* @__PURE__ */ new WeakMap(), WI = Tr, dy = P("light-criteria.controls");
function VI() {
  Hooks.on("renderAmbientLightConfig", GI), $("LightCriteria | AmbientLightConfig controls registered");
}
l(VI, "registerAmbientLightCriteriaControls");
function GI(e, t) {
  var n;
  br("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = ge(t);
    if (!i) return;
    if (!Wo()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    zI(e, i);
  } catch (i) {
    dy.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    vr();
  }
}
l(GI, "handleAmbientLightConfigRender");
function zI(e, t) {
  var xe;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (xe = t == null ? void 0 : t.closest) == null ? void 0 : xe.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = KI(e);
  if (!r) return;
  const o = YI(r);
  $("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, a = s ? xg(s) : [], c = a.filter(
    (Y) => Array.isArray(Y == null ? void 0 : Y.values) && Y.values.length > 0
  ), u = $I(a), d = a.map((Y) => typeof (Y == null ? void 0 : Y.id) == "string" ? Y.id : null).filter((Y) => !!Y), f = o ?? r, h = s ? Ne(s) : [];
  let m = dp(f);
  const g = jT(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, fp(f, g).catch((Y) => {
    dy.warn("Failed to persist migrated light criteria keys.", { error: Y });
  })), $("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((Y) => {
      var kr, yf;
      return {
        id: Y.id,
        key: Y.key,
        hasColor: !!((yf = (kr = Y.config) == null ? void 0 : kr.config) != null && yf.color)
      };
    }) : []
  });
  const p = i.querySelector(".eidolon-light-criteria");
  p && p.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((Y) => Y.remove());
  const {
    fieldset: v,
    switcherRegion: b,
    switcher: w,
    switcherEmptyState: S,
    makeDefaultButton: E,
    createButton: I,
    statusLine: T,
    filterDetails: L,
    filterGrid: A,
    filterMeta: M,
    clearFiltersButton: _,
    mappingSelect: D,
    applyMappingButton: F,
    actionsMenu: U,
    actionsSummary: R,
    updateMappingButton: W,
    editCriteriaButton: G,
    removeMappingButton: q,
    creationSection: H,
    categoryList: ue,
    saveMappingButton: Z,
    cancelMappingButton: de
  } = II({
    app: e,
    ambientLight: r,
    categoriesRaw: a,
    categoriesWithValues: c
  });
  i.prepend(b), v.hidden = !0, bI({
    app: e,
    fieldset: v,
    homeContainer: i,
    registry: um
  }), requestAnimationFrame(() => {
    var Y;
    (Y = e.setPosition) == null || Y.call(e, { height: "auto" });
  });
  const ie = o ?? r, fe = iI({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: WI
  });
  UI({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: s,
    controller: fe,
    elements: {
      fieldset: v,
      switcher: w,
      switcherEmptyState: S,
      makeDefaultButton: E,
      createButton: I,
      statusLine: T,
      filterDetails: L,
      filterGrid: A,
      filterMeta: M,
      clearFiltersButton: _,
      mappingSelect: D,
      applyMappingButton: F,
      actionsMenu: U,
      actionsSummary: R,
      updateMappingButton: W,
      editCriteriaButton: G,
      removeMappingButton: q,
      creationSection: H,
      categoryList: ue,
      saveMappingButton: Z,
      cancelMappingButton: de
    },
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: um
  });
}
l(zI, "enhanceAmbientLightConfig");
function KI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
l(KI, "getAmbientLightDocument");
function YI(e) {
  return Vp(e, "lights");
}
l(YI, "getPersistedAmbientLightDocument");
const JI = P("light-criteria"), XI = oe("light-criteria", { logger: JI });
function QI() {
  return XI.run(() => {
    VI();
  });
}
l(QI, "registerLightCriteriaHooks");
QI();
const ll = "__eidolon_default__";
function ZI({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = ll
}) {
  let i = t, r = Fc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ l(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot");
  return {
    snapshot: s,
    selectMapping: /* @__PURE__ */ l((b) => (r = b ?? "", s()), "selectMapping"),
    beginCreate: /* @__PURE__ */ l(() => (o = null, s()), "beginCreate"),
    beginEdit: /* @__PURE__ */ l((b = r) => {
      if (!b || b === n) return null;
      const w = Cn(i, b);
      return w ? (o = w.id, r = w.id, w) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ l(() => (o = null, s()), "cancelEdit"),
    setBase: /* @__PURE__ */ l(async (b) => (i = await Wf(e, b), r = n, o = null, s()), "setBase"),
    saveMapping: /* @__PURE__ */ l(async ({ categories: b, config: w }) => (i = o ? await UT(e, o, b, w) : await Vf(e, b, w), r = o || (Rs(i, b) ?? ""), o = null, s()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ l(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = Cn(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ l(async () => {
      const b = await Yp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: VT,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ l(async (b) => {
      if (r === n)
        i = await Wf(e, b);
      else if (r) {
        const w = Cn(i, r);
        if (!w) return s();
        i = await Vf(e, w.categories, b, {
          label: w.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ l(async () => (!r || r === n || (i = await WT(e, r), r = Fc(i, { baseSelectValue: n }), o = null), s()), "removeSelected")
  };
}
l(ZI, "createWallCriteriaPanelController");
function Pl(e, t) {
  var r;
  const n = wg(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return Er({
    door: n.door ?? i.door,
    ds: n.ds ?? i.ds,
    dir: n.dir ?? i.dir,
    light: n.light ?? i.light,
    move: n.move ?? i.move,
    sight: n.sight ?? i.sight,
    sound: n.sound ?? i.sound,
    threshold: n.threshold ?? i.threshold,
    flags: e0(n, i)
  });
}
l(Pl, "captureWallFormConfig");
function e0(e, t) {
  var r, o, s, a, c, u;
  const n = ((r = e == null ? void 0 : e.flags) == null ? void 0 : r["eidolon-utilities"]) ?? {}, i = ((o = t == null ? void 0 : t.flags) == null ? void 0 : o["eidolon-utilities"]) ?? {};
  return {
    "eidolon-utilities": {
      tokenOccluder: {
        enabled: ((s = n.tokenOccluder) == null ? void 0 : s.enabled) ?? ((a = i.tokenOccluder) == null ? void 0 : a.enabled) ?? !1
      },
      regionalSightWall: {
        enabled: ((c = n.regionalSightWall) == null ? void 0 : c.enabled) ?? ((u = i.regionalSightWall) == null ? void 0 : u.enabled) ?? !1
      }
    }
  };
}
l(e0, "captureWallCriteriaFlags");
function t0(e, t) {
  const n = fy(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && n0(o, r);
  }
}
l(t0, "applyWallConfigToForm");
function n0(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
l(n0, "applyValueToControl");
function fy(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? fy(r, o, n) : n[o] = r;
  }
  return n;
}
l(fy, "flattenObject");
const my = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function i0({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  Qp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: C("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: my
  });
}
l(i0, "ensureWallCriteriaManagerHeaderButton");
function r0({ app: e, fieldset: t, registry: n }) {
  ld({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: my
  });
}
l(r0, "openWallCriteriaManagerDialog");
const hy = ll;
function o0({
  app: e,
  activeWall: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: s,
    statusLine: a
  } = ry({
    fieldsetClasses: ["eidolon-light-criteria", "eidolon-wall-criteria"],
    legendText: C("EIDOLON.WallCriteria.Legend", "Scene Criteria Walls"),
    descriptionText: C(
      "EIDOLON.WallCriteria.Description",
      "Capture a base wall state, then map criteria values to wall restrictions and door states."
    ),
    controlsClassName: "eidolon-light-criteria__controls",
    buttonClassName: "eidolon-light-criteria__button",
    statusClassNames: ["notes", "eidolon-light-criteria__status"],
    setBaseButton: {
      label: C("EIDOLON.WallCriteria.SetBase", "Set Base")
    },
    createButton: {
      label: C("EIDOLON.WallCriteria.CreateMapping", "Add Criteria Mapping")
    }
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-wall"}-mapping-select`, {
    switcherRegion: u,
    switcher: d,
    switcherEmptyState: f,
    mappingSelect: h,
    applyButton: m,
    actionsMenu: g,
    menuButtons: p
  } = oy({
    selectId: c,
    regionClasses: ["eidolon-light-criteria-main-switcher", "eidolon-wall-criteria-main-switcher"],
    switcherClassName: "eidolon-light-criteria__switcher",
    switcherLabelClassName: "eidolon-light-criteria__switcher-label",
    switcherControlsClassName: "eidolon-light-criteria__switcher-controls",
    selectClassName: "eidolon-light-criteria__select",
    buttonClassName: "eidolon-light-criteria__button",
    menuClassName: "eidolon-light-criteria__menu",
    menuToggleClassName: "eidolon-light-criteria__menu-toggle",
    menuListClassName: "eidolon-light-criteria__menu-list",
    menuItemClassName: "eidolon-light-criteria__menu-item",
    emptyStateClasses: ["notes", "eidolon-light-criteria-main-switcher__empty"],
    selectLabel: C("EIDOLON.WallCriteria.SelectLabel", "Criteria Mapping"),
    applyLabel: C("EIDOLON.WallCriteria.Apply", "Apply"),
    emptyStateText: C(
      "EIDOLON.WallCriteria.ActiveRequiresBase",
      "Set Base Wall State to enable mapping selection and actions."
    ),
    moreActionsLabel: C("EIDOLON.WallCriteria.MoreActions", "More actions"),
    menuItems: [
      {
        key: "update",
        label: C(
          "EIDOLON.WallCriteria.UpdateSelected",
          "Save current config to selected"
        )
      },
      {
        key: "editCriteria",
        label: C(
          "EIDOLON.WallCriteria.EditSelectedCriteria",
          "Edit selected mapping criteria"
        )
      },
      {
        key: "remove",
        danger: !0,
        label: C("EIDOLON.WallCriteria.RemoveSelected", "Delete selected mapping")
      }
    ]
  }), v = p.update, b = p.editCriteria, w = p.remove, {
    section: S,
    categoryList: E,
    saveButton: I,
    cancelButton: T
  } = iy(i, {
    classBase: "eidolon-light-criteria",
    description: C(
      "EIDOLON.WallCriteria.CreateDescription",
      "Assign scene criteria values to map the current wall configuration."
    ),
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category"),
    categoryPlaceholderLabel: C("EIDOLON.WallCriteria.IgnoreCategory", "Ignore"),
    saveLabel: C("EIDOLON.WallCriteria.SaveMapping", "Save Mapping"),
    cancelLabel: C("EIDOLON.WallCriteria.Cancel", "Cancel")
  });
  return ny(r, {
    categories: n,
    categoriesWithValues: i,
    className: "eidolon-light-criteria__warning",
    noCategoriesText: C(
      "EIDOLON.WallCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven wall states."
    ),
    noValuesText: C(
      "EIDOLON.WallCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    )
  }), r.appendChild(S), {
    fieldset: r,
    switcherRegion: u,
    setBaseButton: o,
    createButton: s,
    statusLine: a,
    switcher: d,
    switcherEmptyState: f,
    mappingSelect: h,
    applyButton: m,
    actionsMenu: g,
    updateButton: v,
    editCriteriaButton: b,
    removeButton: w,
    creationSection: S,
    categoryList: E,
    saveMappingButton: I,
    cancelMappingButton: T
  };
}
l(o0, "createWallCriteriaPanelElements");
function s0(e, t) {
  ty(e, t, {
    baseReadyLabel: C("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: C("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ l((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
l(s0, "updateWallCriteriaStatus");
function a0(e) {
  return Gp(e, {
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
l(a0, "buildWallCriteriaCategoryNameLookup");
function l0(e, t, n, i, r = {}) {
  ay(e, t, n, i, {
    baseSelectValue: hy,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: C("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: C("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
l(l0, "populateWallCriteriaMappingSelector");
function dm({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  ly({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: hy
  });
}
l(dm, "syncWallCriteriaMappingSwitcherState");
function c0({ switcher: e, emptyState: t, state: n }) {
  cy({ switcher: e, emptyState: t, state: n });
}
l(c0, "syncWallCriteriaActiveMappingVisibility");
function fm({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), Xp(n, i.categories)) : (e.beginCreate(), ad(n)), t.hidden = !1;
}
l(fm, "openWallCriteriaMappingEditor");
function Dl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), ad(n);
}
l(Dl, "hideWallCriteriaMappingEditor");
const mm = ll;
function u0({
  app: e,
  form: t,
  activeWall: n,
  fieldset: i,
  controller: r,
  elements: o,
  categoryNameLookup: s,
  categoryOrder: a,
  managerDialogs: c
}) {
  var D;
  const {
    setBaseButton: u,
    createButton: d,
    statusLine: f,
    switcher: h,
    switcherEmptyState: m,
    mappingSelect: g,
    applyButton: p,
    actionsMenu: v,
    updateButton: b,
    editCriteriaButton: w,
    removeButton: S,
    creationSection: E,
    categoryList: I,
    saveMappingButton: T,
    cancelMappingButton: L
  } = o;
  let { state: A, selectedMappingId: M } = r.snapshot();
  const _ = /* @__PURE__ */ l(() => {
    ({ state: A, selectedMappingId: M } = r.snapshot()), l0(g, A, s, M, { categoryOrder: a }), M = g.value, r.selectMapping(M), s0(f, A), c0({ switcher: h, emptyState: m, state: A }), dm({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: w,
      removeButton: S,
      actionsMenu: v,
      state: A
    }), E.hidden || Dl({ controller: r, creationSection: E, categoryList: I });
  }, "refresh");
  u.addEventListener("click", async () => {
    const F = Pl(t, n);
    await r.setBase(F), _();
  }), d.addEventListener("click", () => {
    fm({ controller: r, creationSection: E, categoryList: I });
  }), L.addEventListener("click", () => {
    Dl({ controller: r, creationSection: E, categoryList: I });
  }), T.addEventListener("click", async () => {
    var F, U;
    try {
      const R = Jp(I), W = Pl(t, n);
      await r.saveMapping({ categories: R, config: W }), Dl({ controller: r, creationSection: E, categoryList: I }), _();
    } catch (R) {
      (U = (F = ui.notifications) == null ? void 0 : F.error) == null || U.call(F, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: M } = r.selectMapping(g.value)), dm({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: w,
      removeButton: S,
      actionsMenu: v,
      state: A
    });
  }), p.addEventListener("click", async () => {
    if (!M) return;
    const F = r.getSelectedConfig();
    F && (t0(t, F), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var F, U;
    try {
      const R = Pl(t, n);
      await r.updateSelected(R), _();
    } catch (R) {
      (U = (F = ui.notifications) == null ? void 0 : F.error) == null || U.call(F, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), w.addEventListener("click", () => {
    if (!M || M === mm) return;
    const F = r.beginEdit(M);
    F && (r0({ app: e, fieldset: i, registry: c }), fm({ controller: r, creationSection: E, categoryList: I, mapping: F }));
  }), S.addEventListener("click", async () => {
    !M || M === mm || (await r.removeSelected(), _());
  }), _(), (D = e.setPosition) == null || D.call(e, { height: "auto" });
}
l(u0, "bindWallCriteriaPanelActions");
const d0 = "eidolon-wall-criteria", f0 = "eidolon-wall-criteria-main-switcher", m0 = ll, hm = /* @__PURE__ */ new WeakMap(), gy = P("wall-criteria.controls");
function h0() {
  Hooks.on("renderWallConfig", g0);
}
l(h0, "registerWallCriteriaControls");
function g0(e, t) {
  const n = ge(t);
  if (n && (n.querySelectorAll(`.${d0}, .${f0}`).forEach((i) => i.remove()), !!Wo()))
    try {
      p0(e, n);
    } catch (i) {
      gy.error("Failed to enhance WallConfig UI.", i);
    }
}
l(g0, "handleWallConfigRender");
function p0(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = y0(e);
  if (!i) return;
  const o = b0(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, a = s ? xg(s) : [], c = a.filter(
    (H) => Array.isArray(H == null ? void 0 : H.values) && H.values.length > 0
  ), u = a0(a), d = a.map((H) => typeof (H == null ? void 0 : H.id) == "string" ? H.id : null).filter(Boolean), f = s ? Ne(s) : [];
  let h = gp(o);
  const m = zT(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, pp(o, m).catch((H) => {
    gy.warn("Failed to persist migrated wall criteria keys.", { error: H });
  }));
  const {
    fieldset: g,
    switcherRegion: p,
    setBaseButton: v,
    createButton: b,
    statusLine: w,
    switcher: S,
    switcherEmptyState: E,
    mappingSelect: I,
    applyButton: T,
    actionsMenu: L,
    updateButton: A,
    editCriteriaButton: M,
    removeButton: _,
    creationSection: D,
    categoryList: F,
    saveMappingButton: U,
    cancelMappingButton: R
  } = o0({ app: e, activeWall: o, categoriesRaw: a, categoriesWithValues: c }), W = v0(t);
  if (!W) return;
  W.appendChild(p), g.hidden = !0, i0({ app: e, fieldset: g, homeContainer: W, registry: hm });
  const G = ZI({
    wallDocument: o,
    initialState: h,
    baseSelectValue: m0
  });
  u0({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: v,
      createButton: b,
      statusLine: w,
      switcher: S,
      switcherEmptyState: E,
      mappingSelect: I,
      applyButton: T,
      actionsMenu: L,
      updateButton: A,
      editCriteriaButton: M,
      removeButton: _,
      creationSection: D,
      categoryList: F,
      saveMappingButton: U,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: hm
  });
}
l(p0, "enhanceWallConfig");
function y0(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
l(y0, "getWallDocument");
function b0(e) {
  return Vp(e, "walls");
}
l(b0, "getPersistedWallDocument");
function v0(e) {
  const t = e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable");
  if (t) return t;
  const n = e.querySelector("form");
  if (!n) return null;
  const i = n.querySelector(":scope > footer") ?? n.querySelector(".form-footer");
  if ((i == null ? void 0 : i.parentElement) === n) {
    const r = document.createElement("div");
    return n.insertBefore(r, i), r;
  }
  return n;
}
l(v0, "findMountPoint$2");
const S0 = P("wall-criteria"), w0 = oe("wall-criteria", { logger: S0 });
function E0() {
  return w0.run(() => {
    h0();
  });
}
l(E0, "registerWallCriteriaHooks");
E0();
const qc = /* @__PURE__ */ new Map();
let jc = !1;
const js = P("socket");
function ud(e, t) {
  qc.has(e) && js.warn("Socket handler already registered; overwriting.", { type: e }), qc.set(e, t);
}
l(ud, "registerSocketHandler");
function Uc(e, t) {
  if (!jc) {
    js.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${x}`, { type: e, payload: t });
}
l(Uc, "emitSocket");
function T0() {
  jc || (game.socket.on(`module.${x}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = qc.get(t);
    i ? i(n) : js.warn("No socket handler for message type.", { type: t });
  }), jc = !0, js.info("Socket initialized.", { channel: `module.${x}` }));
}
l(T0, "initializeSocket");
const py = "tween", yy = "tween-sequence", Wc = "tween-sequence-cancel", ae = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), Mn = Object.freeze({
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  FAILED: "failed"
}), dt = Object.freeze({
  BEFORE_ALL: "beforeAll",
  BEFORE_STEP: "before",
  ENTRY: "entry",
  AFTER_STEP: "after",
  RUNTIME: "runtime",
  VALIDATION: "validation",
  AWAIT: "await",
  EMIT: "emit",
  PARALLEL: "parallel"
}), Us = /* @__PURE__ */ new Map(), C0 = P("tween.registry");
function yt({ type: e, execute: t, validate: n }) {
  Us.has(e) && C0.warn("Tween type already registered; overwriting.", { type: e }), Us.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
l(yt, "registerTweenType");
function Cr(e) {
  return Us.get(e);
}
l(Cr, "getTweenType");
function L0(e, t = {}) {
  const n = Cr(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
l(L0, "validateTweenEntry");
function Vc() {
  return [...Us.keys()];
}
l(Vc, "listTweenTypes");
const qi = {
  easeInQuad: /* @__PURE__ */ l((e) => e * e, "easeInQuad"),
  easeOutQuad: /* @__PURE__ */ l((e) => e * (2 - e), "easeOutQuad"),
  easeInOutQuad: /* @__PURE__ */ l((e) => e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e, "easeInOutQuad"),
  easeInCubic: /* @__PURE__ */ l((e) => e * e * e, "easeInCubic"),
  easeOutCubic: /* @__PURE__ */ l((e) => {
    const t = e - 1;
    return t * t * t + 1;
  }, "easeOutCubic"),
  easeInOutCubic: /* @__PURE__ */ l((e) => e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1, "easeInOutCubic"),
  easeOutBounce: /* @__PURE__ */ l((e) => {
    if (e < 1 / 2.75) return 7.5625 * e * e;
    if (e < 2 / 2.75) {
      const n = e - 0.5454545454545454;
      return 7.5625 * n * n + 0.75;
    }
    if (e < 2.5 / 2.75) {
      const n = e - 0.8181818181818182;
      return 7.5625 * n * n + 0.9375;
    }
    const t = e - 2.625 / 2.75;
    return 7.5625 * t * t + 0.984375;
  }, "easeOutBounce"),
  easeInBounce: /* @__PURE__ */ l((e) => 1 - qi.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ l((e) => e < 0.5 ? (1 - qi.easeOutBounce(1 - 2 * e)) / 2 : (1 + qi.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ l((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ l((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function qe(e) {
  if (e && qi[e])
    return qi[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
l(qe, "resolveEasing");
function dd() {
  return ["linear", "easeInOutCosine", ...Object.keys(qi)];
}
l(dd, "listEasingNames");
function Ws(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
l(Ws, "srgbToLinear");
function ji(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
l(ji, "linearToSrgb");
function gm(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), a = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * a - 0.0040720468 * c,
    1.9779984951 * s - 2.428592205 * a + 0.4505937099 * c,
    0.0259040371 * s + 0.7827717662 * a - 0.808675766 * c
  ];
}
l(gm, "linearRgbToOklab");
function I0(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
l(I0, "oklabToLinearRgb");
function Vs(e) {
  return [e.r, e.g, e.b];
}
l(Vs, "colorToRgb");
function by(e, t, n) {
  const i = /* @__PURE__ */ l((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ l((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
l(by, "rgbToHex");
function k0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [a, c, u] = t.hsl, d = (a - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = s + (u - s) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
l(k0, "interpolateHsl");
function A0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Vs(e).map(Ws), [s, a, c] = Vs(t).map(Ws), u = ji(i + (s - i) * n), d = ji(r + (a - r) * n), f = ji(o + (c - o) * n);
  return by(u, d, f);
}
l(A0, "interpolateRgb");
function O0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Vs(e).map(Ws), [s, a, c] = Vs(t).map(Ws), [u, d, f] = gm(i, r, o), [h, m, g] = gm(s, a, c), p = 0.02, v = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let w, S, E;
  if (v < p || b < p)
    w = u + (h - u) * n, S = d + (m - d) * n, E = f + (g - f) * n;
  else {
    const A = Math.atan2(f, d);
    let _ = Math.atan2(g, m) - A;
    _ > Math.PI && (_ -= 2 * Math.PI), _ < -Math.PI && (_ += 2 * Math.PI), w = u + (h - u) * n;
    const D = v + (b - v) * n, F = A + _ * n;
    S = D * Math.cos(F), E = D * Math.sin(F);
  }
  const [I, T, L] = I0(w, S, E);
  return by(ji(I), ji(T), ji(L));
}
l(O0, "interpolateOklch");
const Gc = {
  hsl: k0,
  rgb: A0,
  oklch: O0
};
function fd(e = "hsl") {
  return Gc[e] ?? Gc.hsl;
}
l(fd, "getInterpolator");
function cr() {
  return Object.keys(Gc);
}
l(cr, "listInterpolationModes");
const pm = P("tween.executor.light-color");
function M0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-color tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (e.toColor == null && e.toAlpha == null)
    throw new Error("light-color tween: at least one of 'toColor' or 'toAlpha' is required.");
  if (e.toColor != null) {
    if (typeof e.toColor != "string")
      throw new Error("light-color tween: 'toColor' must be a CSS color string.");
    if (!foundry.utils.Color.fromString(e.toColor).valid)
      throw new Error(`light-color tween: invalid target color "${e.toColor}".`);
  }
  if (e.toAlpha != null && (typeof e.toAlpha != "number" || e.toAlpha < 0 || e.toAlpha > 1))
    throw new Error("light-color tween: 'toAlpha' must be a number between 0 and 1.");
  if (e.mode && !cr().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${cr().join(", ")}`
    );
}
l(M0, "validate$7");
async function N0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: a = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return pm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = qe(d), p = o != null, v = s != null, b = p ? fd(a) : null, w = p ? i.fromString(o) : null;
  if (p && !w.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function S(I) {
    var W, G;
    if (m != null && m.aborted) return !1;
    const T = await fromUuid(I);
    if (!T) return !1;
    const L = T.object;
    if (!L) return !1;
    let A;
    if (p) {
      const q = (W = T.config) == null ? void 0 : W.color;
      q != null && q.valid || pm.warn("Source color invalid; using white.", { id: I }), A = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const M = v ? ((G = T._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, _ = { t: 0 }, D = `ambient-hue-tween:${I}`;
    n.terminateAnimation(D), m && m.addEventListener("abort", () => {
      n.terminateAnimation(D);
    }, { once: !0 });
    const F = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, U = /* @__PURE__ */ l((q) => {
      const H = {};
      p && (H.color = b(A, w, q)), v && (H.alpha = M + (s - M) * q), T.updateSource({ config: H }), L.initializeLightSource();
    }, "applyFrame");
    F > 0 && (_.t = F / u, U(_.t));
    const R = await n.animate(
      [{ parent: _, attribute: "t", to: 1 }],
      {
        name: D,
        duration: u,
        easing: g,
        time: F,
        ontick: /* @__PURE__ */ l(() => U(_.t), "ontick")
      }
    );
    if (R !== !1) {
      if (m != null && m.aborted) return !1;
      const q = {};
      p && (q.color = w.toHTML()), v && (q.alpha = s), T.updateSource({ config: q }), L.initializeLightSource();
    }
    if (f && R !== !1 && T.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, H = {};
      p && (q.color = A.toHTML(), H["config.color"] = w.toHTML()), v && (q.alpha = M, H["config.alpha"] = s), T.updateSource({ config: q }), await T.update(H);
    }
    return R !== !1;
  }
  return l(S, "animateOne"), (await Promise.all(c.map(S))).every(Boolean);
}
l(N0, "execute$7");
function x0() {
  yt({ type: "light-color", execute: N0, validate: M0 });
}
l(x0, "registerLightColorTween");
const _0 = P("tween.executor.light-state"), tn = /* @__PURE__ */ new WeakMap();
function $0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
l($0, "validate$6");
async function P0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return _0.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: s = 2e3,
    easing: a = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = qe(a);
  async function h(g) {
    var T, L, A, M;
    if (d != null && d.aborted) return !1;
    const p = await fromUuid(g);
    if (!p) return !1;
    const v = p.object;
    if (!v) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const w = tn.get(p) ?? {
      hidden: p._source.hidden,
      alpha: ((T = p._source.config) == null ? void 0 : T.alpha) ?? 0.5
    };
    if (tn.set(p, w), $(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(w)} | _source.hidden=${p._source.hidden}, _source.config.alpha=${(L = p._source.config) == null ? void 0 : L.alpha}`), r && !w.hidden || !r && w.hidden)
      return tn.delete(p), !0;
    const S = w.alpha, E = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, I = /* @__PURE__ */ l((_) => {
      p.updateSource({ config: { alpha: _ } }), v.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      p.updateSource({ hidden: !1, config: { alpha: 0 } }), v.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const _ = { t: 0 };
      E > 0 && (_.t = E / s, I(S * _.t));
      const D = await n.animate(
        [{ parent: _, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ l(() => I(S * _.t), "ontick")
        }
      );
      return D !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (p.updateSource({ hidden: !0, config: { alpha: S } }), await p.update({ hidden: !1 }), $(`light-state FADE-IN committed. _source.hidden=${p._source.hidden}, _source.config.alpha=${(A = p._source.config) == null ? void 0 : A.alpha}`), tn.delete(p)) : D === !1 || tn.delete(p), D !== !1;
    } else {
      p.updateSource({ hidden: !1, config: { alpha: w.alpha } }), v.initializeLightSource();
      const _ = { t: 0 };
      E > 0 && (_.t = E / s, I(S * (1 - _.t)));
      const D = await n.animate(
        [{ parent: _, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ l(() => I(S * (1 - _.t)), "ontick")
        }
      );
      return D !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (await p.update({ hidden: !0 }), p.updateSource({ config: { alpha: S } }), v.initializeLightSource(), $(`light-state FADE-OUT committed+restored. _source.hidden=${p._source.hidden}, _source.config.alpha=${(M = p._source.config) == null ? void 0 : M.alpha}`), tn.delete(p)) : D === !1 || (p.updateSource({ hidden: !0, config: { alpha: S } }), v.initializeLightSource(), tn.delete(p)), D !== !1;
    }
  }
  return l(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
l(P0, "execute$6");
function D0() {
  yt({ type: "light-state", execute: P0, validate: $0 });
}
l(D0, "registerLightStateTween");
const ym = P("tween.executor.tile-prop");
function cl(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
l(cl, "validate$5");
async function ul(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, s = Array.isArray(i) ? i : [i];
  if (s.length === 0)
    return ym.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: a = 2e3,
    easing: c = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, h = qe(c);
  async function m(p) {
    if (f != null && f.aborted) return !1;
    const v = await fromUuid(p);
    if (!v) return !1;
    const b = v.object;
    if (!b) return !1;
    const w = foundry.utils.getProperty(v._source, r);
    if (typeof w != "number")
      return ym.warn("Source value is not numeric; skipping.", {
        id: p,
        attribute: r,
        sourceType: typeof w
      }), !1;
    const S = `tile-prop-tween:${r}:${p}`;
    n.terminateAnimation(S), f && f.addEventListener("abort", () => {
      n.terminateAnimation(S);
    }, { once: !0 });
    const E = typeof d == "number" ? Math.max(0, Math.min(a, Date.now() - d)) : 0, I = /* @__PURE__ */ l((A) => {
      const M = w + (o - w) * A;
      v.updateSource(foundry.utils.expandObject({ [r]: M })), b.refresh();
    }, "applyFrame"), T = { t: 0 };
    E > 0 && (T.t = E / a, I(T.t));
    const L = await n.animate(
      [{ parent: T, attribute: "t", to: 1 }],
      {
        name: S,
        duration: a,
        easing: h,
        time: E,
        ontick: /* @__PURE__ */ l(() => I(T.t), "ontick")
      }
    );
    if (L !== !1) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && L !== !1 && v.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: w })), await v.update({ [r]: o });
    }
    return L !== !1;
  }
  return l(m, "animateOne"), (await Promise.all(s.map(m))).every(Boolean);
}
l(ul, "execute$5");
function F0() {
  yt({ type: "tile-prop", execute: ul, validate: cl });
}
l(F0, "registerTilePropTween");
const bm = P("tween.executor.particles-prop");
function R0(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
l(R0, "validate$4");
async function B0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: a = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return bm.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return bm.warn("Current particle property value is not numeric; skipping.", {
      attribute: i,
      sourceType: typeof d
    }), !1;
  const f = qe(s), h = `particles-prop-tween:${i}`;
  n.terminateAnimation(h), c && c.addEventListener("abort", () => {
    n.terminateAnimation(h);
  }, { once: !0 });
  const m = typeof a == "number" ? Math.max(0, Math.min(o, Date.now() - a)) : 0, g = /* @__PURE__ */ l((b) => {
    u[i] = d + (r - d) * b;
  }, "applyFrame"), p = { t: 0 };
  m > 0 && (p.t = m / o, g(p.t));
  const v = await n.animate(
    [{ parent: p, attribute: "t", to: 1 }],
    {
      name: h,
      duration: o,
      easing: f,
      time: m,
      ontick: /* @__PURE__ */ l(() => g(p.t), "ontick")
    }
  );
  if (v !== !1) {
    if (c != null && c.aborted) return !1;
    u[i] = r;
  }
  return v !== !1;
}
l(B0, "execute$4");
function H0() {
  yt({ type: "particles-prop", execute: B0, validate: R0 });
}
l(H0, "registerParticlesPropTween");
function md(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== ae.ABORT && e.errorPolicy !== ae.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  vy(e.timeline, "timeline", 0);
}
l(md, "validateSequenceJSON");
function vy(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      q0(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      j0(r, o);
      continue;
    }
    if (r.await !== void 0) {
      U0(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      W0(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      V0(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
l(vy, "validateSegmentsJSON");
function q0(e, t) {
  if (e.length === 0)
    throw new Error(`Sequence JSON: ${t} is an empty step.`);
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (!i || typeof i != "object")
      throw new Error(`Sequence JSON: ${t}[${n}] must be an object.`);
    if (typeof i.type != "string" || !i.type)
      throw new Error(`Sequence JSON: ${t}[${n}].type must be a non-empty string.`);
    if (i.params != null && typeof i.params != "object")
      throw new Error(`Sequence JSON: ${t}[${n}].params must be an object.`);
    if (i.opts != null && typeof i.opts != "object")
      throw new Error(`Sequence JSON: ${t}[${n}].opts must be an object.`);
    if (i.detach != null && typeof i.detach != "boolean")
      throw new Error(`Sequence JSON: ${t}[${n}].detach must be a boolean.`);
  }
}
l(q0, "validateStepSegmentJSON");
function j0(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
l(j0, "validateDelaySegmentJSON");
function U0(e, t) {
  const n = e.await;
  if (!n || typeof n != "object")
    throw new Error(`Sequence JSON: ${t}.await must be an object.`);
  if (typeof n.event != "string" || !n.event)
    throw new Error(`Sequence JSON: ${t}.await.event must be a non-empty string.`);
  if (n.event === "signal" && (typeof n.name != "string" || !n.name))
    throw new Error(`Sequence JSON: ${t}.await signal requires a non-empty "name".`);
  if (n.event === "keypress" && n.key != null && typeof n.key != "string")
    throw new Error(`Sequence JSON: ${t}.await keypress "key" must be a string.`);
  if (n.timeout != null && (typeof n.timeout != "number" || n.timeout <= 0))
    throw new Error(`Sequence JSON: ${t}.await.timeout must be a positive number.`);
}
l(U0, "validateAwaitSegmentJSON");
function W0(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
l(W0, "validateEmitSegmentJSON");
function V0(e, t, n) {
  if (n >= 8)
    throw new Error(`Sequence JSON: ${t} exceeds maximum parallel nesting depth of 8.`);
  if (!e || typeof e != "object")
    throw new Error(`Sequence JSON: ${t}.parallel must be an object.`);
  if (!Array.isArray(e.branches) || e.branches.length === 0)
    throw new Error(`Sequence JSON: ${t}.parallel.branches must be a non-empty array.`);
  const i = e.join ?? "all";
  if (i !== "all" && i !== "any" && (typeof i != "number" || !Number.isInteger(i) || i < 1 || i > e.branches.length))
    throw new Error(`Sequence JSON: ${t}.parallel.join must be "all", "any", or 1..${e.branches.length}.`);
  const r = e.overflow ?? "detach";
  if (r !== "detach" && r !== "cancel")
    throw new Error(`Sequence JSON: ${t}.parallel.overflow must be "detach" or "cancel".`);
  for (let o = 0; o < e.branches.length; o++) {
    const s = e.branches[o];
    if (!Array.isArray(s))
      throw new Error(`Sequence JSON: ${t}.parallel.branches[${o}] must be an array.`);
    vy(s, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
l(V0, "validateParallelSegmentJSON");
function Sy(e) {
  md(e), wy(e.timeline, "timeline");
}
l(Sy, "validateSequenceSemantics");
function wy(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          L0(s.type, s.params ?? {});
        } catch (a) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${a.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        wy(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
l(wy, "validateSegmentsSemantics");
var cn, uo, fo, mo, ho, go, zi;
const rf = class rf {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    O(this, cn);
    O(this, uo);
    O(this, fo);
    O(this, mo);
    O(this, ho);
    O(this, go, !1);
    O(this, zi, null);
    k(this, cn, t), k(this, mo, new Promise((n) => {
      k(this, uo, n);
    })), k(this, ho, new Promise((n) => {
      k(this, fo, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return y(this, mo);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return y(this, ho);
  }
  /** @returns {boolean} */
  get cancelled() {
    return y(this, cn).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return y(this, cn).signal;
  }
  /** @returns {string} */
  get status() {
    return y(this, zi) ? y(this, zi).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    y(this, cn).signal.aborted || y(this, cn).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (y(this, go)) return;
    k(this, go, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    k(this, zi, n), y(this, uo).call(this, n.status === "completed"), y(this, fo).call(this, n);
  }
};
cn = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), mo = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), zi = new WeakMap(), l(rf, "TimelineHandle");
let zc = rf;
var Xn, Ki, Qn;
const of = class of {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    O(this, Xn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    O(this, Ki, /* @__PURE__ */ new Set());
    O(this, Qn, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (y(this, Qn)) return () => {
    };
    let i = y(this, Xn).get(t);
    return i || (i = /* @__PURE__ */ new Set(), y(this, Xn).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (y(this, Qn)) return;
    y(this, Ki).add(t);
    const n = y(this, Xn).get(t);
    if (n)
      for (const i of n)
        i();
  }
  /**
   * Returns a promise that resolves when the signal fires, or rejects
   * if the abort signal fires first.
   * @param {string} signal
   * @param {AbortSignal} [abortSignal]
   * @returns {Promise<void>}
   */
  waitFor(t, n) {
    return y(this, Qn) ? Promise.reject(new Error("EventBus destroyed")) : y(this, Ki).has(t) ? Promise.resolve() : new Promise((i, r) => {
      if (n != null && n.aborted)
        return r(n.reason ?? "aborted");
      const o = this.on(t, () => {
        o(), s && (n == null || n.removeEventListener("abort", s)), i();
      });
      let s;
      n && (s = /* @__PURE__ */ l(() => {
        o(), r(n.reason ?? "aborted");
      }, "onAbort"), n.addEventListener("abort", s, { once: !0 }));
    });
  }
  /**
   * Tear down the bus, clearing all listeners.
   */
  destroy() {
    k(this, Qn, !0), y(this, Xn).clear(), y(this, Ki).clear();
  }
};
Xn = new WeakMap(), Ki = new WeakMap(), Qn = new WeakMap(), l(of, "EventBus");
let Kc = of;
var Ie, un, po, yo;
const sf = class sf {
  constructor(t) {
    O(this, Ie);
    O(this, un, []);
    O(this, po, null);
    O(this, yo, null);
    k(this, Ie, t);
  }
  /**
   * Add a tween entry to this step.
   * @param {string} type Registered tween type name.
   * @param {object} params Type-specific parameters.
   * @param {object} [opts] Options such as durationMS and easing.
   * @returns {StepBuilder}
   */
  add(t, n, i) {
    return y(this, un).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget.
   * @returns {StepBuilder}
   */
  detach() {
    if (y(this, un).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return y(this, un)[y(this, un).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  before(t) {
    return k(this, po, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return k(this, yo, t), this;
  }
  step() {
    return y(this, Ie).step();
  }
  delay(t) {
    return y(this, Ie).delay(t);
  }
  await(t) {
    return y(this, Ie).await(t);
  }
  emit(t) {
    return y(this, Ie).emit(t);
  }
  parallel(t, n) {
    return y(this, Ie).parallel(t, n);
  }
  onComplete(t) {
    return y(this, Ie).onComplete(t);
  }
  onCancel(t) {
    return y(this, Ie).onCancel(t);
  }
  onError(t) {
    return y(this, Ie).onError(t);
  }
  run(t) {
    return y(this, Ie).run(t);
  }
  toJSON() {
    return y(this, Ie).toJSON();
  }
  /** @returns {{ entries: Array, before: Function|null, after: Function|null }} */
  finalize() {
    return {
      entries: y(this, un),
      before: y(this, po),
      after: y(this, yo)
    };
  }
};
Ie = new WeakMap(), un = new WeakMap(), po = new WeakMap(), yo = new WeakMap(), l(sf, "StepBuilder");
let Yc = sf;
const Ey = /* @__PURE__ */ new Map();
function dl(e, t) {
  Ey.set(e, t);
}
l(dl, "registerAwaitProvider");
function Ty(e, t) {
  const n = Ey.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
l(Ty, "createAwaitPromise");
dl("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
dl("click", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ l(() => {
    s(), n();
  }, "onClick"), o = /* @__PURE__ */ l(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ l(() => {
    document.removeEventListener("click", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("click", r, { once: !0 }), t.signal.addEventListener("abort", o, { once: !0 });
}));
dl("keypress", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ l((a) => {
    e.key && a.key !== e.key || (s(), n());
  }, "onKey"), o = /* @__PURE__ */ l(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ l(() => {
    document.removeEventListener("keydown", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("keydown", r), t.signal.addEventListener("abort", o, { once: !0 });
}));
function G0({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = Cr(e.type);
  if (!o)
    return {
      failure: r(
        new Error(`TweenTimeline: unknown tween type "${e.type}"`),
        dt.ENTRY,
        n,
        e.type
      )
    };
  const s = {
    ...e.opts,
    commit: t.commit,
    startEpochMS: t.startEpochMS + i,
    signal: t.signal
  }, a = s.durationMS ?? 2e3;
  return { promise: Promise.resolve().then(() => o.execute(e.params, s)).then((u) => u === !1 ? {
    ok: !1,
    failure: r(
      new Error("Tween entry returned false."),
      dt.ENTRY,
      n,
      e.type
    )
  } : { ok: !0 }).catch((u) => ({
    ok: !1,
    failure: r(u, dt.ENTRY, n, e.type)
  })), durationMS: a };
}
l(G0, "createTimelineEntryPromise");
function Ze(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: Mn.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
l(Ze, "cancelledTimelineOutcome");
function Rn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: Mn.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
l(Rn, "failedTimelineOutcome");
function vm(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
l(vm, "drainDetachedTimelinePromises");
const z0 = P("tween.timeline.hooks");
async function K0(e, t, n, { errorPolicy: i = ae.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Rn(r, t, n ?? void 0);
    return i === ae.CONTINUE && z0.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
l(K0, "runTimelineHook");
function Y0({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = ae.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: s, overflow: a } = e, c = o.length, u = s === "all" ? c : s === "any" ? 1 : s, d = o.map(() => J0(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((p) => {
    let v = !1;
    const b = /* @__PURE__ */ l(() => {
      if (v) return;
      if (f >= u) {
        v = !0, w(), p(null);
        return;
      }
      const S = c - f - h;
      if (f + S >= u) return;
      v = !0, w();
      const E = Q0(u, f, h);
      i === ae.ABORT ? p(E) : (t.errors.push(E), t.errors.push(...Z0(m)), p(null));
    }, "checkJoin"), w = /* @__PURE__ */ l(() => {
      a === "cancel" && ek(d, m), tk(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((S, E) => {
      const I = X0(t, d[E].signal, n);
      return r(S, I).then((T) => {
        T ? (m[E] = T, (T.status !== Mn.CANCELLED || !d[E].signal.aborted) && h++) : (m[E] = { status: Mn.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      v = !0, p(Ze(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      v || (v = !0, p(Ze(t.signal.reason)));
    }, { once: !0 });
  });
}
l(Y0, "executeParallelTimelineSegment");
function J0(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
l(J0, "createBranchAbortController");
function X0(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
l(X0, "createBranchContext");
function Q0(e, t, n) {
  return Rn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    dt.PARALLEL
  );
}
l(Q0, "buildImpossibleJoinFailure");
function Z0(e) {
  return e.filter((t) => t && t.status === Mn.FAILED);
}
l(Z0, "getFailedBranchResults");
function ek(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
l(ek, "abortUnfinishedBranches");
function tk(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
l(tk, "detachUnfinishedBranches");
function Sm(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
l(Sm, "cancellableDelay");
function nk(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ l(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
l(nk, "waitForStepPromises");
const Fl = P("tween.timeline");
var bo, ke, vo, he, Xc, Cy, Ly, Iy, ky, Ay, Ss;
const af = class af {
  constructor({ segments: t, errorPolicy: n = ae.ABORT, beforeAll: i = null } = {}) {
    O(this, he);
    O(this, bo);
    O(this, ke);
    O(this, vo);
    k(this, bo, Array.isArray(t) ? t : []), k(this, ke, n), k(this, vo, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Ze(n.signal.reason);
      const i = await N(this, he, Ss).call(this, y(this, vo), dt.BEFORE_ALL, null);
      if (i) {
        if (y(this, ke) === ae.ABORT) return i;
        n.errors.push(i);
      }
      const r = await N(this, he, Xc).call(this, y(this, bo), n);
      if (r)
        return vm(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const s of o)
          if (s.status === "rejected") {
            const a = Rn(s.reason, dt.ENTRY);
            if (y(this, ke) === ae.ABORT) return a;
            n.errors.push(a);
          }
      }
      return n.signal.aborted ? Ze(n.signal.reason) : {
        status: Mn.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return vm(n.detachedPromises), n.signal.aborted ? Ze(n.signal.reason) : (Fl.error("Timeline execution failed.", i), Rn(i, dt.RUNTIME));
    }
  }
};
bo = new WeakMap(), ke = new WeakMap(), vo = new WeakMap(), he = new WeakSet(), Xc = /* @__PURE__ */ l(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Ze(n.signal.reason);
    if (o.kind === "delay") {
      const a = await N(this, he, Cy).call(this, o, n);
      if (a) return a;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const a = await N(this, he, Ly).call(this, o, n);
      if (a) return a;
      continue;
    }
    if (o.kind === "emit") {
      const a = N(this, he, Iy).call(this, o, n);
      if (a) return a;
      continue;
    }
    if (o.kind === "parallel") {
      const a = await N(this, he, Ay).call(this, o, n, r);
      if (a) return a;
      continue;
    }
    i += 1;
    const s = await N(this, he, ky).call(this, o, n, i, r);
    if (s != null && s.status) return s;
    r += (s == null ? void 0 : s.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), Cy = /* @__PURE__ */ l(async function(t, n) {
  try {
    return await Sm(t.ms, n.signal), null;
  } catch {
    return Ze(n.signal.reason);
  }
}, "#executeDelaySegment"), Ly = /* @__PURE__ */ l(async function(t, n) {
  try {
    let i = Ty(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      Sm(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Ze(n.signal.reason);
    const r = Rn(i, dt.AWAIT);
    if (y(this, ke) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), Iy = /* @__PURE__ */ l(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Rn(i, dt.EMIT);
    if (y(this, ke) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), ky = /* @__PURE__ */ l(async function(t, n, i, r) {
  const { entries: o, before: s, after: a } = t.data, c = await N(this, he, Ss).call(this, s, dt.BEFORE_STEP, i);
  if (c)
    return y(this, ke) === ae.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Ze(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = G0({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Rn
    });
    if (!g.promise) {
      if (y(this, ke) === ae.ABORT) return g.failure;
      n.errors.push(g.failure), Fl.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await nk(u, n.signal);
  if (f === null) return Ze(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (y(this, ke) === ae.ABORT) return m.failure;
      n.errors.push(m.failure), Fl.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await N(this, he, Ss).call(this, a, dt.AFTER_STEP, i);
  if (h) {
    if (y(this, ke) === ae.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Ze(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), Ay = /* @__PURE__ */ l(async function(t, n, i = 0) {
  return Y0({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: y(this, ke),
    executeSegments: /* @__PURE__ */ l((r, o) => N(this, he, Xc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
Ss = /* @__PURE__ */ l(function(t, n, i) {
  return K0(t, n, i, { errorPolicy: y(this, ke) });
}, "#runHook"), l(af, "TimelineExecutionController");
let Jc = af;
const _i = /* @__PURE__ */ new Map();
function ik(e, t) {
  const n = _i.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), _i.set(e, t), t.finished.then(() => {
    _i.get(e) === t && _i.delete(e);
  });
}
l(ik, "registerTimeline");
function Oy(e) {
  const t = _i.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
l(Oy, "cancelTimeline");
function rk(e) {
  return _i.get(e);
}
l(rk, "getTimeline");
function My(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => My(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(ok(n.data.entries));
  return t;
}
l(My, "serializeTimelineSegments");
function ok(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
l(ok, "serializeStepEntries");
function sk(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return ak({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((s) => {
    const a = n();
    return s(a), a._finalizeCurrentStepForBranch(), a._segmentsForBranch;
  }), join: i, overflow: r };
}
l(sk, "buildParallelSegment");
function ak({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
l(ak, "validateParallelOptions");
function lk(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
l(lk, "createTimelineAbortController");
function ck(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: s
}) {
  if (e.status === Mn.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === Mn.CANCELLED) {
    r == null || r(), t && n && s(Wc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && s(Wc, {
    name: n,
    reason: "failed"
  });
}
l(ck, "notifyTimelineRunOutcome");
var rt, Zn, ot, dn, So, wo, Eo, To, st, Dt;
const qa = class qa {
  constructor() {
    O(this, st);
    O(this, rt, null);
    O(this, Zn, ae.ABORT);
    O(this, ot, []);
    O(this, dn, null);
    O(this, So, null);
    O(this, wo, null);
    O(this, Eo, null);
    O(this, To, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return k(this, rt, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== ae.ABORT && t !== ae.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return k(this, Zn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return N(this, st, Dt).call(this), k(this, dn, new Yc(this)), y(this, dn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return N(this, st, Dt).call(this), y(this, ot).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return N(this, st, Dt).call(this), y(this, ot).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return N(this, st, Dt).call(this), y(this, ot).push({ kind: "emit", signal: t }), this;
  }
  /**
   * Fork branches with a join strategy.
   * @param {Array<(tl: TweenTimeline) => void>} branchFns
   * @param {object} [opts]
   * @param {"all"|"any"|number} [opts.join="all"]
   * @param {"detach"|"cancel"} [opts.overflow="detach"]
   * @returns {TweenTimeline}
   */
  parallel(t, n = {}) {
    return N(this, st, Dt).call(this), y(this, ot).push(sk(t, n, {
      createTimeline: /* @__PURE__ */ l(() => new qa(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return k(this, So, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return k(this, wo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return k(this, Eo, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return k(this, To, t), this;
  }
  /**
   * Execute the timeline.
   * @param {object} [opts]
   * @param {boolean} [opts.commit]
   * @param {number} [opts.startEpochMS]
   * @param {boolean} [opts.broadcast]
   * @param {AbortSignal} [opts.signal]
   * @returns {TimelineHandle}
   */
  run(t = {}) {
    N(this, st, Dt).call(this);
    const n = lk(t.signal), i = new zc(n);
    y(this, rt) && ik(y(this, rt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && y(this, rt) && Uc(yy, {
      name: y(this, rt),
      data: this.toJSON(),
      startEpochMS: s
    });
    const a = new Kc(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: s,
      eventBus: a,
      errors: [],
      detachedPromises: []
    };
    return new Jc({
      segments: y(this, ot),
      errorPolicy: y(this, Zn),
      beforeAll: y(this, So)
    }).execute(i, c).then((d) => {
      a.destroy(), i._resolve(d), ck(d, {
        broadcast: r,
        name: y(this, rt),
        onComplete: y(this, wo),
        onCancel: y(this, Eo),
        onError: y(this, To),
        emitSocket: Uc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    N(this, st, Dt).call(this);
    const t = { timeline: My(y(this, ot)) };
    return y(this, rt) && (t.name = y(this, rt)), y(this, Zn) !== ae.ABORT && (t.errorPolicy = y(this, Zn)), t;
  }
  get _segmentsForBranch() {
    return y(this, ot);
  }
  _finalizeCurrentStepForBranch() {
    N(this, st, Dt).call(this);
  }
};
rt = new WeakMap(), Zn = new WeakMap(), ot = new WeakMap(), dn = new WeakMap(), So = new WeakMap(), wo = new WeakMap(), Eo = new WeakMap(), To = new WeakMap(), st = new WeakSet(), Dt = /* @__PURE__ */ l(function() {
  y(this, dn) && (y(this, ot).push({ kind: "step", data: y(this, dn).finalize() }), k(this, dn, null));
}, "#finalizeCurrentStep"), l(qa, "TweenTimeline");
let Gs = qa;
function hd(e, t = {}) {
  md(e), t.validateSemantics && Sy(e);
  const n = new Gs();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Ny(e.timeline, n), n;
}
l(hd, "compileSequence");
function Ny(e, t) {
  for (const n of e) {
    if (Array.isArray(n)) {
      const i = t.step();
      for (const r of n)
        i.add(r.type, r.params ?? {}, r.opts), r.detach && i.detach();
      continue;
    }
    if (n.delay !== void 0) {
      t.delay(n.delay);
      continue;
    }
    if (n.await !== void 0) {
      t.await(n.await);
      continue;
    }
    if (n.emit !== void 0) {
      t.emit(n.emit);
      continue;
    }
    if (n.parallel !== void 0) {
      const i = n.parallel, r = i.branches.map((o) => (s) => Ny(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
l(Ny, "compileSegments");
function uk(e) {
  md(e), Sy(e);
}
l(uk, "validate$3");
async function dk(e, t = {}) {
  return hd(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
l(dk, "execute$3");
function fk() {
  yt({ type: "sequence", execute: dk, validate: uk });
}
l(fk, "registerSequenceTween");
function mk(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
l(mk, "validate$2");
async function hk(e, t = {}) {
  const {
    durationMS: n = 2e3,
    startEpochMS: i = null,
    signal: r = null
  } = t;
  if (r != null && r.aborted) return !1;
  const o = typeof i == "number" ? Math.max(0, Math.min(n, Date.now() - i)) : 0, s = Math.max(0, n - o), a = { duration: s };
  if (e.x != null && (a.x = e.x), e.y != null && (a.y = e.y), e.scale != null && (a.scale = e.scale), s <= 0)
    return await canvas.animatePan({ ...a, duration: 0 }), !0;
  const c = canvas.animatePan(a);
  return r ? new Promise((u) => {
    const d = /* @__PURE__ */ l(() => {
      u(!1);
    }, "onAbort");
    r.addEventListener("abort", d, { once: !0 }), c.then(() => {
      r.removeEventListener("abort", d), u(!r.aborted);
    }).catch(() => {
      r.removeEventListener("abort", d), u(!1);
    });
  }) : (await c, !0);
}
l(hk, "execute$2");
function gk() {
  yt({ type: "camera-pan", execute: hk, validate: mk });
}
l(gk, "registerCameraPanTween");
const wm = P("tween.executor.tile-tint");
function pk(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !cr().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${cr().join(", ")}`
    );
}
l(pk, "validate$1");
async function yk(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, a = Array.isArray(r) ? r : [r];
  if (a.length === 0)
    return wm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = qe(u), g = fd(s), p = i.fromString(o);
  if (!p.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function v(w) {
    var U, R;
    if (h != null && h.aborted) return !1;
    const S = await fromUuid(w);
    if (!S) return !1;
    const E = S.object;
    if (!E) return !1;
    const I = ((R = (U = S._source) == null ? void 0 : U.texture) == null ? void 0 : R.tint) ?? "#ffffff", T = i.fromString(I);
    T.valid || wm.warn("Source tint invalid; using white.", { id: w, sourceTint: I });
    const L = T.valid ? T : i.fromString("#ffffff"), A = { t: 0 }, M = `tile-tint-tween:${w}`;
    n.terminateAnimation(M), h && h.addEventListener("abort", () => {
      n.terminateAnimation(M);
    }, { once: !0 });
    const _ = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, D = /* @__PURE__ */ l((W) => {
      const G = g(L, p, W);
      S.updateSource({ texture: { tint: G } }), E.refresh();
    }, "applyFrame");
    _ > 0 && (A.t = _ / c, D(A.t));
    const F = await n.animate(
      [{ parent: A, attribute: "t", to: 1 }],
      {
        name: M,
        duration: c,
        easing: m,
        time: _,
        ontick: /* @__PURE__ */ l(() => D(A.t), "ontick")
      }
    );
    if (F !== !1) {
      if (h != null && h.aborted) return !1;
      S.updateSource({ texture: { tint: p.toHTML() } }), E.refresh();
    }
    if (d && F !== !1 && S.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      S.updateSource({ texture: { tint: L.toHTML() } }), await S.update({ "texture.tint": p.toHTML() });
    }
    return F !== !1;
  }
  return l(v, "animateOne"), (await Promise.all(a.map(v))).every(Boolean);
}
l(yk, "execute$1");
function bk() {
  yt({ type: "tile-tint", execute: yk, validate: pk });
}
l(bk, "registerTileTintTween");
function vk(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
l(vk, "validate");
async function Sk(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: a, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, p = qe(f), v = o * r, b = s * r, w = a - v / 2, S = c - b / 2;
  async function E(T) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(T);
    if (!L) return !1;
    const A = L.object;
    if (!A) return !1;
    const M = L._source.width, _ = L._source.height, D = L._source.x, F = L._source.y, U = `tile-scale-tween:${T}`;
    n.terminateAnimation(U), g && g.addEventListener("abort", () => {
      n.terminateAnimation(U);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, W = /* @__PURE__ */ l((H) => {
      const ue = M + (v - M) * H, Z = _ + (b - _) * H, de = D + (w - D) * H, ie = F + (S - F) * H;
      L.updateSource({ width: ue, height: Z, x: de, y: ie }), A.refresh();
    }, "applyFrame"), G = { t: 0 };
    R > 0 && (G.t = R / d, W(G.t));
    const q = await n.animate(
      [{ parent: G, attribute: "t", to: 1 }],
      {
        name: U,
        duration: d,
        easing: p,
        time: R,
        ontick: /* @__PURE__ */ l(() => W(G.t), "ontick")
      }
    );
    if (q !== !1) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: v, height: b, x: w, y: S }), A.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: M, height: _, x: D, y: F }), await L.update({ width: v, height: b, x: w, y: S });
    }
    return q !== !1;
  }
  return l(E, "animateOne"), (await Promise.all(u.map(E))).every(Boolean);
}
l(Sk, "execute");
function wk() {
  yt({ type: "tile-scale", execute: Sk, validate: vk });
}
l(wk, "registerTileScaleTween");
const Ek = P("tween.dispatcher");
async function Tk(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = Cr(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Vc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, a = Date.now();
  return Uc(py, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: a,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: a });
}
l(Tk, "dispatchTween");
function Ck(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, a = Cr(t);
  if (!a) {
    Ek.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  a.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
l(Ck, "handleTweenSocketMessage");
const zs = P("tween"), Lk = oe("tween", { logger: zs });
x0();
D0();
F0();
H0();
fk();
gk();
bk();
wk();
yt({ type: "token-prop", execute: ul, validate: cl });
yt({ type: "drawing-prop", execute: ul, validate: cl });
yt({ type: "sound-prop", execute: ul, validate: cl });
ud(py, Ck);
ud(yy, Ik);
ud(Wc, kk);
function Ik(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    zs.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    hd(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    zs.error("Failed to run received tween sequence.", i);
  }
}
l(Ik, "handleSequenceSocketMessage");
function kk(e) {
  const { name: t } = e ?? {};
  t && Oy(t);
}
l(kk, "handleSequenceCancelMessage");
function Ak() {
  return Lk.run(() => {
    Hooks.once("ready", () => {
      T0();
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: Tk,
        types: Vc,
        Timeline: Gs,
        ErrorPolicy: ae,
        compileSequence: hd,
        cancelTimeline: Oy,
        getTimeline: rk
      }, zs.info("Tween API registered.", { types: Vc() });
    });
  });
}
l(Ak, "registerTweenHooks");
Ak();
const Ok = P("cinematic.state-allowlist"), Mk = {
  Tile: /* @__PURE__ */ new Set([
    "alpha",
    "hidden",
    "rotation",
    "elevation",
    "x",
    "y",
    "width",
    "height",
    "sort",
    "z",
    "texture.src",
    "texture.scaleX",
    "texture.scaleY",
    "occlusion.alpha",
    "occlusion.mode",
    "tint"
  ]),
  AmbientLight: /* @__PURE__ */ new Set([
    "hidden",
    "config.color",
    "config.alpha",
    "config.dim",
    "config.bright",
    "config.luminosity",
    "config.angle",
    "config.rotation"
  ]),
  Token: /* @__PURE__ */ new Set([
    "alpha",
    "hidden",
    "rotation",
    "elevation",
    "x",
    "y",
    "width",
    "height",
    "texture.src",
    "texture.scaleX",
    "texture.scaleY",
    "tint"
  ]),
  Drawing: /* @__PURE__ */ new Set([
    "hidden",
    "x",
    "y",
    "rotation",
    "shape.width",
    "shape.height",
    "fillAlpha",
    "strokeAlpha"
  ]),
  AmbientSound: /* @__PURE__ */ new Set([
    "hidden",
    "x",
    "y",
    "radius",
    "volume"
  ])
}, Nk = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function Em(e) {
  return Mk[e] ?? null;
}
l(Em, "getAllowedStateProps");
function Rl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : Ok.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
l(Rl, "filterOverrides");
const Tm = P("cinematic.state-controller");
function xk(e, t) {
  if (!e) return {};
  const n = {};
  for (const [i, r] of Object.entries(e)) {
    const o = t.get(i);
    if (o)
      if (o.kind === "particles") {
        if (o.target.destroyed) continue;
        const s = {};
        for (const a of Object.keys(r))
          s[a] = o.target[a];
        n[i] = s;
      } else if (o.kind === "multi-placeable") {
        const s = o.placeables[0];
        if (!(s != null && s.doc)) continue;
        const a = {};
        for (const c of Object.keys(r))
          a[c] = foundry.utils.getProperty(s.doc._source, c);
        n[i] = a;
      } else {
        if (!o.doc) continue;
        const s = {};
        for (const a of Object.keys(r))
          s[a] = foundry.utils.getProperty(o.doc._source, a);
        n[i] = s;
      }
  }
  return n;
}
l(xk, "captureSnapshot");
function ve(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const a = t.get(o);
    if (a)
      if (a.kind === "particles") {
        if (a.target.destroyed) continue;
        const c = Rl(s, Nk, "$particles");
        for (const [u, d] of Object.entries(c))
          a.target[u] = d;
      } else if (a.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of a.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = Em(d);
          if (!f) {
            Tm.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = Rl(s, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = a.doc) != null && i.parent) || !((r = a.placeable) != null && r.scene)) continue;
        const c = a.doc.documentName, u = Em(c);
        if (!u) {
          Tm.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
          continue;
        }
        const d = Rl(s, u, `${c} "${o}"`);
        a.doc.updateSource(d), n.push(a.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
l(ve, "applyState");
function ur(e, t) {
  var n;
  if (e)
    for (const i of Object.keys(e)) {
      const r = t.get(i);
      if ((r == null ? void 0 : r.kind) === "placeable" && ((n = r.doc) == null ? void 0 : n.documentName) === "AmbientLight") {
        canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
        return;
      }
      if ((r == null ? void 0 : r.kind) === "multi-placeable") {
        for (const { doc: o } of r.placeables)
          if ((o == null ? void 0 : o.documentName) === "AmbientLight") {
            canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
            return;
          }
      }
    }
}
l(ur, "refreshPerceptionIfNeeded");
const Wr = /* @__PURE__ */ new Map();
let _k = 0;
const jn = P("cinematic.sound");
async function $k(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    jn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const s = t || `__auto_${++_k}`, a = {
    src: n,
    autoplay: !0,
    loop: r,
    volume: i
  };
  let c = null;
  try {
    typeof ((d = (u = foundry == null ? void 0 : foundry.audio) == null ? void 0 : u.AudioHelper) == null ? void 0 : d.play) == "function" ? c = await foundry.audio.AudioHelper.play(a, !1) : typeof ((h = (f = game == null ? void 0 : game.audio) == null ? void 0 : f.constructor) == null ? void 0 : h.play) == "function" ? c = await game.audio.constructor.play(a, !1) : typeof ((m = game == null ? void 0 : game.audio) == null ? void 0 : m.play) == "function" && (c = await game.audio.play(a, !1));
  } catch (g) {
    jn.error("Failed to play local cinematic sound.", g, { src: n });
    return;
  }
  if (!c) {
    jn.warn("Audio helper unavailable for local cinematic sound.", { src: n });
    return;
  }
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), Wr.set(s, { sound: c, config: e }), jn.debug("Playing local cinematic sound.", { src: n, soundId: s, loop: r, volume: i });
}
l($k, "playLocalSound");
function Qc(e) {
  var i, r;
  const t = Wr.get(e);
  if (!t) {
    jn.warn("No active cinematic sound for id.", { id: e });
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, s;
      return (s = (o = t.sound).stop) == null ? void 0 : s.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    jn.warn("Error stopping cinematic sound.", { id: e, error: o });
  }
  Wr.delete(e);
}
l(Qc, "stopCinematicSound");
function Pk() {
  var e, t;
  for (const [n, i] of Wr)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      jn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Wr.clear();
}
l(Pk, "stopAllCinematicSounds");
const Dk = P("cinematic.tween-compiler"), Fk = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, Rk = /* @__PURE__ */ new Set(["easing"]), Bk = /* @__PURE__ */ new Set(["type", "target"]);
function Hk(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
l(Hk, "resolveTweenTargetParams");
function xy(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return Dk.warn("Tween entry missing type; skipping."), null;
  const o = Hk(i, t);
  if (o === null) return null;
  const s = { ...o }, a = {}, c = Fk[n];
  for (const [u, d] of Object.entries(r))
    Bk.has(u) || (Rk.has(u) ? a[u] = d : (c != null && c.has(u), s[u] = d));
  return { type: n, params: s, opts: a };
}
l(xy, "compileTween");
const Nn = P("cinematic.timeline-compiler");
function qk(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, a = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return a.beforeAll(() => {
    var c;
    try {
      ve(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw Nn.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), $y(e.timeline, a, t, { skipToStep: r, onStepComplete: o }), { tl: a };
}
l(qk, "buildTimeline");
function _y(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            ve(r.before, t), ur(r.before, t);
          } catch (o) {
            Nn.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            ve(r.after, t), ur(r.after, t);
          } catch (o) {
            Nn.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && _y(r.parallel.branches, t);
      }
}
l(_y, "applyParallelStatesForSkip");
function $y(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const a of e) {
    if (a.sound != null) {
      if (r != null && s < r) continue;
      jk(a.sound, t);
      continue;
    }
    if (a.stopSound != null) {
      if (r != null && s < r) continue;
      const c = a.stopSound;
      t.step().before(() => {
        Qc(c);
      });
      continue;
    }
    if (a.delay != null) {
      if (r != null && s < r) continue;
      t.delay(a.delay);
      continue;
    }
    if (a.await != null) {
      if (r != null && s < r) continue;
      t.await(a.await);
      continue;
    }
    if (a.emit != null) {
      if (r != null && s < r) continue;
      t.emit(a.emit);
      continue;
    }
    if (a.parallel) {
      if (r != null && s < r) {
        _y(a.parallel.branches, n);
        continue;
      }
      const c = a.parallel, u = c.branches.map((d) => (f) => $y(d, f, n));
      t.parallel(u, {
        join: c.join ?? "all",
        overflow: c.overflow ?? "detach"
      });
      continue;
    }
    if (!a.tweens || !Array.isArray(a.tweens)) {
      Nn.warn("Timeline entry has no tweens array; skipping.");
      continue;
    }
    if (s++, r != null && s < r) {
      Uk(a, n);
      continue;
    }
    Wk(a, t, n, s, o);
  }
}
l($y, "compileCinematicEntries");
function jk(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    $k(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const s = e.id, a = n;
        o.before(() => {
          setTimeout(() => Qc(s), a);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      Qc(e.id);
    });
  }
}
l(jk, "compileSoundEntry");
function Uk(e, t) {
  if (e.before)
    try {
      ve(e.before, t), ur(e.before, t);
    } catch (n) {
      Nn.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      ve(e.after, t), ur(e.after, t);
    } catch (n) {
      Nn.warn("Error applying skipped step.after.", { error: n });
    }
}
l(Uk, "applySkippedStepState");
function Wk(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var a;
    try {
      ve(e.before, n), ur(e.before, n);
    } catch (c) {
      throw Nn.error("Error in step.before callback.", c, { sceneId: ((a = canvas.scene) == null ? void 0 : a.id) ?? null, stepIndex: i }), c;
    }
  });
  const s = e.duration ?? 500;
  for (const a of e.tweens) {
    const c = xy(a, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: s });
  }
  o.after(() => {
    var a;
    try {
      e.after && (ve(e.after, n), ur(e.after, n)), r == null || r(i);
    } catch (c) {
      throw Nn.error("Error in step.after callback.", c, { sceneId: ((a = canvas.scene) == null ? void 0 : a.id) ?? null, stepIndex: i }), c;
    }
  });
}
l(Wk, "compileTweenStep");
const Vk = ["tag", "tag-all", "id", "tags-any", "tags-all"], Gk = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function gd(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of Vk)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = Gk.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
l(gd, "parseSelector");
function zk(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
l(zk, "buildSelector");
function Py(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
l(Py, "buildTagSelector");
const pd = P("placeable-picker.resolver");
function fl(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
l(fl, "normalizePlaceable");
function Dy() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
l(Dy, "getTaggerAPI");
function xn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = gd(e);
  switch (i.type) {
    case "special":
      return Kk(i.value);
    case "tag":
      return Cm(i.value, n);
    case "tag-all":
      return Cm(i.value, n);
    case "id":
      return Yk(i.value, n);
    case "tags-any":
      return Lm(i.value, n, !0);
    case "tags-all":
      return Lm(i.value, n, !1);
    case "uuid":
      return Jk(i.value);
    default:
      return null;
  }
}
l(xn, "resolveSelector");
function Kk(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return pd.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
l(Kk, "resolveSpecial");
function Cm(e, t, n) {
  const i = Dy();
  if (!i)
    return pd.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const a = fl(s);
    a && o.push(a);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
l(Cm, "resolveTag");
function Yk(e, t) {
  const n = [
    t.tiles,
    t.lights,
    t.tokens,
    t.drawings,
    t.sounds
  ];
  for (const i of n) {
    const r = i == null ? void 0 : i.get(e);
    if (r) {
      const o = fl(r);
      if (o)
        return {
          kind: "placeable",
          documents: [o.doc],
          placeables: [o]
        };
    }
  }
  return null;
}
l(Yk, "resolveById");
function Lm(e, t, n) {
  const i = Dy();
  if (!i)
    return pd.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const a = fl(s);
    a && o.push(a);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
l(Lm, "resolveMultiTag");
function Jk(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = fl(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
l(Jk, "resolveUUID");
function Xk(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
l(Xk, "mergeStateMapInto");
function Qk(e) {
  const t = {}, n = /* @__PURE__ */ l((i) => Xk(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Zc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Zc(e.timeline, t, n);
  return t;
}
l(Qk, "gatherAllStateMaps");
function Zc(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Zc(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
l(Zc, "gatherStateMapsFromEntries");
function Zk(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && nn(e.setup, t), e.landing && nn(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && nn(i.setup, t), i.landing && nn(i.landing, t), i.timeline && eu(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && nn(e.setup, t), e.landing && nn(e.landing, t), e.timeline && eu(e.timeline, t);
  return t;
}
l(Zk, "collectTargetSelectors");
function nn(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
l(nn, "addStateSelectors");
function eu(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          eu(r, t);
        continue;
      }
      if (i.before && nn(i.before, t), i.after && nn(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
l(eu, "collectSelectorsFromEntries");
function eA(e) {
  var t;
  if (!e) return null;
  if (e.kind === "particles")
    return { kind: "particles", target: e.target };
  if (e.kind === "multi-placeable")
    return { kind: "multi-placeable", placeables: e.placeables };
  if ((t = e.placeables) != null && t.length) {
    const n = e.placeables[0];
    return { kind: "placeable", placeable: n.placeable, doc: n.doc };
  }
  return null;
}
l(eA, "adaptResolvedCinematicTarget");
function yd(e, {
  collectSelectors: t = Zk,
  resolve: n = xn,
  logger: i = console,
  moduleId: r = x
} = {}) {
  var a;
  const o = /* @__PURE__ */ new Map(), s = [];
  for (const c of t(e)) {
    const u = eA(n(c));
    u ? o.set(c, u) : s.push(c);
  }
  return s.length && ((a = i.warn) == null || a.call(i, `[${r}] Cinematic: ${s.length} unresolved target(s): ${s.join(", ")}`)), { targets: o, unresolved: s };
}
l(yd, "resolveAllTargets");
function $i(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
l($i, "validateCinematicStateMap");
function tu(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const s = e[o], a = `${t}[${o}]`;
    if (!(s.delay != null || s.await != null || s.emit != null) && !(s.transitionTo != null || s.sound != null || s.stopSound != null)) {
      if ((r = s.parallel) != null && r.branches) {
        for (let c = 0; c < s.parallel.branches.length; c++)
          tu(s.parallel.branches[c], `${a}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if ($i(s.before, `${a}.before`, i), $i(s.after, `${a}.after`, i), s.tweens)
        for (let c = 0; c < s.tweens.length; c++)
          tA(s.tweens[c], `${a}.tweens[${c}]`, n, i);
    }
  }
}
l(tu, "validateCinematicEntries");
function tA(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = Cr(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = xy(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
l(tA, "validateCinematicTween");
function nA(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    iA(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      $i(r.setup, `${o}.setup`, n), $i(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && tu(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    $i(e.setup, "setup", n), $i(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && tu(e.timeline, "timeline", t, n);
  return n;
}
l(nA, "validateCinematicDeep");
function iA(e, t) {
  var r;
  if (!e.entry) {
    t.push({ path: "entry", level: "error", message: "Missing 'entry' field" });
    return;
  }
  e.segments[e.entry] || t.push({ path: "entry", level: "error", message: `Entry segment "${e.entry}" not found in segments` });
  const n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string"; ) {
    if (n.has(i)) {
      t.push({ path: `segments.${i}.next`, level: "error", message: `Cycle detected in segment graph at "${i}"` });
      break;
    }
    n.add(i), i = (r = e.segments[i]) == null ? void 0 : r.next;
  }
}
l(iA, "validateSegmentGraph");
function rA(e, { resolveTargets: t = yd, validate: n = nA } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((s) => ({ path: "targets", level: "warn", message: `Unresolved target: "${s}"` })),
    ...o
  ];
}
l(rA, "collectCinematicValidationIssues");
function oA(e, { escape: t = Nt } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
l(oA, "buildCinematicValidationDialogContent");
function sA({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = rA
} = {}) {
  var s;
  const o = i(e);
  return o.length === 0 ? ((s = n == null ? void 0 : n.info) == null || s.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: oA(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
l(sA, "validateCinematicFromEditor");
async function aA({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "Unsaved Changes",
      content: "<p>You have unsaved cinematic changes.</p>",
      buttons: {
        save: { label: "Save & Close", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ l(() => t("save"), "callback") },
        discard: { label: "Discard", icon: '<i class="fas fa-trash"></i>', callback: /* @__PURE__ */ l(() => t("discard"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ l(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ l(() => t("cancel"), "close")
    }).render(!0);
  });
}
l(aA, "promptUnsavedChangesAction");
async function lA({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await aA({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
l(lA, "resolveCinematicEditorClose");
async function cA({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "External Changes Detected",
      content: "<p>The scene's cinematic data was modified externally. Overwrite with your changes?</p>",
      buttons: {
        overwrite: { label: "Overwrite", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ l(() => t("overwrite"), "callback") },
        reload: { label: "Reload", icon: '<i class="fas fa-sync"></i>', callback: /* @__PURE__ */ l(() => t("reload"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ l(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ l(() => t("cancel"), "close")
    }).render(!0);
  });
}
l(cA, "promptExternalChangesAction");
async function uA({
  scene: e,
  state: t,
  loadState: n,
  flushPending: i = null,
  DialogClass: r = globalThis.Dialog,
  notifications: o = ((a) => (a = globalThis.ui) == null ? void 0 : a.notifications)(),
  logger: s = globalThis.console
} = {}) {
  var c, u;
  if (!e || !t) return { status: "missing-scene", state: t };
  if (i == null || i(), t.isStale(e)) {
    const d = await cA({ DialogClass: r });
    if (d === "reload")
      return {
        status: "reloaded",
        state: n(e, t.activeCinematicName),
        dirty: !1,
        resetHistory: !0,
        notify: "Cinematic reloaded from scene."
      };
    if (d !== "overwrite") return { status: "cancelled", state: t };
  }
  try {
    return await t.save(e), {
      status: "saved",
      state: n(e, t.activeCinematicName),
      dirty: !1,
      notify: "Cinematic saved."
    };
  } catch (d) {
    return (c = s == null ? void 0 : s.error) == null || c.call(s, `${x} | Cinematic save failed`, d), (u = o == null ? void 0 : o.error) == null || u.call(o, "Failed to save cinematic data."), { status: "failed", state: t, error: d };
  }
}
l(uA, "saveCinematicFromEditor");
async function dA({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((a) => (a = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, x))()) == null ? void 0 : a.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
l(dA, "playCinematicFromEditor");
async function fA({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((a) => (a = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, x))()) == null ? void 0 : a.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
l(fA, "resetCinematicTrackingFromEditor");
async function mA({
  data: e,
  clipboard: t = ((o) => (o = globalThis.navigator) == null ? void 0 : o.clipboard)(),
  DialogClass: n = globalThis.Dialog,
  notifications: i = ((s) => (s = globalThis.ui) == null ? void 0 : s.notifications)(),
  escape: r = Nt
} = {}) {
  var c;
  const a = JSON.stringify(e, null, 2);
  try {
    if (!(t != null && t.writeText)) throw new Error("Clipboard API unavailable.");
    return await t.writeText(a), (c = i == null ? void 0 : i.info) == null || c.call(i, "Cinematic JSON copied to clipboard."), { copied: !0, json: a };
  } catch {
    return new n({
      title: "Cinematic JSON",
      content: `<textarea style="width:100%;height:300px;font-family:monospace;font-size:0.8rem">${r(a)}</textarea>`,
      buttons: { ok: { label: "Close" } }
    }).render(!0), { copied: !1, json: a };
  }
}
l(mA, "exportCinematicJsonFromEditor");
const Ln = 40, Vr = 24, Gr = 50, Im = 50, nu = 60, Ks = 10, Bl = 16, hA = 40, gA = 20, pA = 90, km = 70, Am = 8, Om = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], Fy = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, yA = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function Mm(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
l(Mm, "soundIdFromPath");
function Nm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
l(Nm, "loadAudioDurationMs");
const Ry = "cinematic-editor__segment-node--playing", By = "cinematic-editor__segment-node--gate-waiting";
function bd(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
l(bd, "listSegmentNodes");
function bA(e, t) {
  return bd(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
l(bA, "findSegmentNode");
function xm(e, t) {
  var n;
  for (const i of bd(e))
    i.classList.toggle(Ry, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
l(xm, "markPlayingSegment");
function _m(e, t, n) {
  var i;
  (i = bA(e, t)) == null || i.classList.toggle(By, n);
}
l(_m, "setSegmentGateWaiting");
function vA(e) {
  for (const t of bd(e))
    t.classList.remove(Ry, By);
}
l(vA, "clearPlaybackSegmentClasses");
var at, ei, fn, lt, ti, Co, mn, Yi, Lo, Ot, ru, $r;
const lf = class lf {
  constructor({
    getRoot: t,
    getActiveSegmentName: n,
    switchSegment: i,
    now: r = /* @__PURE__ */ l(() => {
      var a, c;
      return ((c = (a = globalThis.performance) == null ? void 0 : a.now) == null ? void 0 : c.call(a)) ?? Date.now();
    }, "now"),
    requestAnimationFrameFn: o = /* @__PURE__ */ l((a) => {
      var c;
      return (c = globalThis.requestAnimationFrame) == null ? void 0 : c.call(globalThis, a);
    }, "requestAnimationFrameFn"),
    cancelAnimationFrameFn: s = /* @__PURE__ */ l((a) => {
      var c;
      return (c = globalThis.cancelAnimationFrame) == null ? void 0 : c.call(globalThis, a);
    }, "cancelAnimationFrameFn")
  } = {}) {
    O(this, Ot);
    O(this, at, null);
    O(this, ei, null);
    O(this, fn, null);
    O(this, lt);
    O(this, ti);
    O(this, Co);
    O(this, mn);
    O(this, Yi);
    O(this, Lo);
    k(this, lt, t), k(this, ti, n), k(this, Co, i), k(this, mn, r), k(this, Yi, o), k(this, Lo, s);
  }
  restoreAfterRender() {
    var i;
    if (!y(this, ei) || (xm(y(this, lt).call(this), y(this, ei)), ((i = y(this, at)) == null ? void 0 : i.segmentName) !== y(this, ti).call(this))) return;
    const t = y(this, mn).call(this) - y(this, at).startTime;
    y(this, at).durationMs - t > 0 && N(this, Ot, ru).call(this, y(this, at).durationMs, y(this, at).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        k(this, ei, t.segmentName), t.segmentName !== y(this, ti).call(this) ? (n = y(this, Co)) == null || n.call(this, t.segmentName) : xm(y(this, lt).call(this), t.segmentName);
        break;
      case "gate-wait":
        _m(y(this, lt).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        _m(y(this, lt).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        k(this, at, { segmentName: t.segmentName, startTime: y(this, mn).call(this), durationMs: t.durationMs }), t.segmentName === y(this, ti).call(this) && N(this, Ot, ru).call(this, t.durationMs);
        break;
      case "timeline-end":
        N(this, Ot, $r).call(this), k(this, at, null);
        break;
      case "playback-end":
        N(this, Ot, $r).call(this), k(this, at, null), k(this, ei, null), vA(y(this, lt).call(this));
        break;
    }
  }
  dispose() {
    N(this, Ot, $r).call(this);
  }
};
at = new WeakMap(), ei = new WeakMap(), fn = new WeakMap(), lt = new WeakMap(), ti = new WeakMap(), Co = new WeakMap(), mn = new WeakMap(), Yi = new WeakMap(), Lo = new WeakMap(), Ot = new WeakSet(), ru = /* @__PURE__ */ l(function(t, n = null) {
  var u, d;
  N(this, Ot, $r).call(this);
  const i = y(this, lt).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const s = n ?? y(this, mn).call(this), a = o.scrollWidth, c = /* @__PURE__ */ l(() => {
    const f = y(this, mn).call(this) - s, h = Math.min(f / t, 1), m = Gr + h * (a - Gr);
    r.style.left = `${m}px`, h < 1 && k(this, fn, y(this, Yi).call(this, c));
  }, "tick");
  k(this, fn, y(this, Yi).call(this, c));
}, "#startCursorAnimation"), $r = /* @__PURE__ */ l(function() {
  var n, i;
  y(this, fn) && (y(this, Lo).call(this, y(this, fn)), k(this, fn, null));
  const t = (i = (n = y(this, lt).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), l(lf, "CinematicEditorPlaybackController");
let iu = lf;
var ni, Io, ko, Ji;
const cf = class cf {
  constructor({
    getApi: t = /* @__PURE__ */ l(() => {
      var r, o, s, a, c;
      return (c = (a = (s = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : s.call(o, x)) == null ? void 0 : a.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    O(this, ni, null);
    O(this, Io);
    O(this, ko);
    O(this, Ji);
    k(this, Io, t), k(this, ko, n), k(this, Ji, i);
  }
  bind() {
    var n, i, r, o;
    if (y(this, ni)) return;
    const t = y(this, Io).call(this);
    t != null && t.onPlaybackProgress ? (k(this, ni, t.onPlaybackProgress((s) => {
      var a;
      return (a = y(this, ko)) == null ? void 0 : a.call(this, s);
    })), (i = (n = y(this, Ji)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = y(this, Ji)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = y(this, ni)) == null || t.call(this), k(this, ni, null);
  }
};
ni = new WeakMap(), Io = new WeakMap(), ko = new WeakMap(), Ji = new WeakMap(), l(cf, "CinematicPlaybackSubscriptionController");
let ou = cf;
var Xi, Qi, Zi, Ao;
const uf = class uf {
  constructor({
    getRoot: t,
    getBody: n = /* @__PURE__ */ l(() => {
      var r;
      return ((r = globalThis.document) == null ? void 0 : r.body) ?? null;
    }, "getBody"),
    getViewportHeight: i = /* @__PURE__ */ l(() => {
      var r;
      return ((r = globalThis.window) == null ? void 0 : r.innerHeight) ?? 0;
    }, "getViewportHeight")
  } = {}) {
    O(this, Xi, null);
    O(this, Qi);
    O(this, Zi);
    O(this, Ao);
    k(this, Qi, t), k(this, Zi, n), k(this, Ao, i);
  }
  get state() {
    return y(this, Xi);
  }
  show(t, n, i) {
    var u;
    const r = y(this, Qi).call(this), o = y(this, Zi).call(this), s = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!s || !o) return;
    const a = t.getBoundingClientRect();
    o.appendChild(s), s.style.display = "", s.style.position = "fixed", s.style.left = `${a.left}px`;
    const c = s.offsetHeight || 200;
    a.bottom + 4 + c > y(this, Ao).call(this) ? s.style.top = `${a.top - c - 4}px` : s.style.top = `${a.bottom + 4}px`, k(this, Xi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, s;
    const t = y(this, Qi).call(this), n = y(this, Zi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const a = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".cinematic-editor");
      a && i.parentNode !== a && a.appendChild(i);
    }
    k(this, Xi, null);
  }
};
Xi = new WeakMap(), Qi = new WeakMap(), Zi = new WeakMap(), Ao = new WeakMap(), l(uf, "CinematicInsertMenuController");
let su = uf;
function $n(e) {
  if (!e) return null;
  if (e === "setup") return { type: "setup" };
  if (e === "landing") return { type: "landing" };
  const t = e.split(".");
  if (t[0] === "timeline") {
    const n = Number(t[1]);
    if (t.length === 2) return { type: "timeline", index: n };
    if (t[2] === "parallel" && t[3] === "branches" && t.length >= 6)
      return {
        type: "branch",
        index: n,
        branchIndex: Number(t[4]),
        branchEntryIndex: Number(t[5])
      };
  }
  return null;
}
l($n, "parseEntryPath");
function ml(e, t) {
  var i, r, o, s;
  const n = $n(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (s = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : s[n.branchEntryIndex] : null : null;
}
l(ml, "getEntryAtPath");
function $m(e) {
  const t = $n(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
l($m, "getTimelineIndexFromPath");
function SA(e) {
  var o, s;
  const t = /* @__PURE__ */ new Set(), i = (o = e.data.cinematics) == null ? void 0 : o[e.activeCinematicName];
  if (!i) return 0;
  function r(a) {
    var c;
    for (const u of a ?? []) {
      if (u.tweens)
        for (const d of u.tweens)
          d.target && t.add(d.target);
      if (u.before) for (const d of Object.keys(u.before)) t.add(d);
      if (u.after) for (const d of Object.keys(u.after)) t.add(d);
      if ((c = u.parallel) != null && c.branches)
        for (const d of u.parallel.branches) r(d);
    }
  }
  if (l(r, "collectFromTimeline"), i.segments)
    for (const a of Object.values(i.segments)) {
      if (a.setup) for (const c of Object.keys(a.setup)) t.add(c);
      if (a.landing) for (const c of Object.keys(a.landing)) t.add(c);
      (s = a.gate) != null && s.target && t.add(a.gate.target), r(a.timeline);
    }
  else {
    if (i.setup) for (const a of Object.keys(i.setup)) t.add(a);
    if (i.landing) for (const a of Object.keys(i.landing)) t.add(a);
    r(i.timeline);
  }
  return t.size;
}
l(SA, "countUniqueTargets");
function wA(e, t) {
  var i, r, o;
  const n = $n(e);
  if (!n) return 0;
  if (n.type === "timeline") {
    let s = 0;
    for (let a = 0; a <= n.index; a++) {
      const c = t.timeline[a];
      c && c.delay == null && c.emit == null && c.parallel == null && c.sound == null && c.stopSound == null && s++;
    }
    return s;
  }
  if (n.type === "branch") {
    const s = ((o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) ?? [];
    let a = 0;
    for (let c = 0; c <= n.branchEntryIndex; c++) {
      const u = s[c];
      u && u.delay == null && u.emit == null && u.sound == null && u.stopSound == null && a++;
    }
    return a;
  }
  return 0;
}
l(wA, "stepNumberForPath");
function EA(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
l(EA, "buildSetupDetail");
function TA(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
l(TA, "buildLandingDetail");
function CA(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
l(CA, "buildDelayDetail");
function LA(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
l(LA, "buildEmitDetail");
function IA(e) {
  const t = (e.sound.src || "").split("/").pop() || "";
  return {
    type: "sound",
    isSound: !0,
    soundSrc: e.sound.src ?? "",
    soundFilename: t,
    soundId: e.sound.id ?? "",
    soundVolume: e.sound.volume ?? 0.8,
    soundLoop: e.sound.loop ?? !1,
    soundFadeIn: e.sound.fadeIn ?? "",
    soundFadeOut: e.sound.fadeOut ?? "",
    soundDuration: e.sound.duration ?? 0,
    soundFireAndForget: e.sound.fireAndForget ?? !1,
    soundModeForever: (e.sound.loop ?? !1) && !((e.sound.duration ?? 0) > 0)
  };
}
l(IA, "buildSoundDetail");
function kA(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
l(kA, "buildStopSoundDetail");
function AA(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((a, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (a ?? []).map((u, d) => {
      var S, E;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, p = u.stopSound != null, v = !f && !h && !m && !g && !p;
      let b, w;
      return f ? (b = `${u.delay}ms`, w = "delay") : h ? (b = "Await", w = ((S = u.await) == null ? void 0 : S.event) ?? "click") : m ? (b = "Emit", w = u.emit || "(unnamed)") : g ? (b = "Sound", w = (u.sound.src || "").split("/").pop() || "(none)") : p ? (b = "Stop Sound", w = u.stopSound || "(no id)") : (b = "Step", w = `${((E = u.tweens) == null ? void 0 : E.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: p, isStep: v, label: b, sub: w };
    })
  }));
  return {
    type: "parallel",
    isParallel: !0,
    branchCount: ((s = n.branches) == null ? void 0 : s.length) ?? 0,
    join: i,
    overflow: r,
    joinIsAll: i === "all",
    joinIsAny: i === "any",
    overflowIsDetach: r === "detach",
    overflowIsCancel: r === "cancel",
    branches: o
  };
}
l(AA, "buildParallelDetail");
function OA(e, t, n, i) {
  const r = dd(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = Om.find((b) => b.value === h), g = Fy[h], p = (g == null ? void 0 : g.form) ?? "prop", v = c.mode ?? "oklch";
    return {
      tweenIndex: u,
      isExpanded: f,
      type: h,
      typeLabel: (m == null ? void 0 : m.label) ?? c.type ?? "Tile Prop",
      target: c.target ?? "",
      attribute: c.attribute ?? "",
      attributePlaceholder: (g == null ? void 0 : g.placeholder) ?? "",
      value: c.value ?? "",
      easing: c.easing ?? "",
      // Form group flags
      formGroup: p,
      formIsProp: p === "prop",
      formIsParticles: p === "particles",
      formIsCamera: p === "camera",
      formIsLightColor: p === "lightColor",
      formIsLightState: p === "lightState",
      // Camera fields
      camX: c.x ?? "",
      camY: c.y ?? "",
      camScale: c.scale ?? "",
      // Light-color fields
      toColor: c.toColor ?? "#ffffff",
      toAlpha: c.toAlpha ?? "",
      colorMode: v,
      colorModeIsOklch: v === "oklch",
      colorModeIsHsl: v === "hsl",
      colorModeIsRgb: v === "rgb",
      // Light-state fields
      enabled: c.enabled ?? !0,
      typeOptions: Om.map((b) => ({
        ...b,
        selected: b.value === (c.type ?? "tile-prop")
      })),
      easingOptions: [
        { value: "", label: "(default)", selected: !c.easing },
        ...r.map((b) => ({
          value: b,
          label: b,
          selected: c.easing === b
        }))
      ]
    };
  }), s = Object.keys(e.before ?? {}), a = Object.keys(e.after ?? {});
  return {
    type: "step",
    isStep: !0,
    isDelay: !1,
    stepNumber: wA(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: a.length ? `${a.length} target${a.length !== 1 ? "s" : ""}` : "(none)"
  };
}
l(OA, "buildStepDetail");
function MA(e, { state: t, expandedTweens: n }) {
  const i = $n(e);
  if (!i) return null;
  if (i.type === "setup") return EA(t);
  if (i.type === "landing") return TA(t);
  const r = ml(e, t);
  return r ? r.delay != null ? CA(r) : r.emit != null ? LA(r) : r.sound != null ? IA(r) : r.stopSound != null ? kA(r) : r.parallel != null && i.type === "timeline" ? AA(r) : OA(r, e, n, t) : null;
}
l(MA, "buildDetail");
const vd = 5, Pm = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function Sd(e) {
  var p;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: s = [] } = e;
  if (!s.some(
    (v) => {
      var b;
      return v.await != null && Pm.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const v = s.filter((S) => S.transitionTo == null), b = s.find((S) => S.transitionTo != null), w = { timeline: v };
    if (r && Object.keys(r).length && (w.setup = r), o && Object.keys(o).length && (w.landing = o), b) {
      const S = b.transitionTo;
      S.scene && S.cinematic && (w.next = { segment: S.cinematic, scene: S.scene });
    }
    return {
      trigger: t,
      tracking: n,
      ...i ? { synchronized: i } : {},
      entry: "main",
      segments: { main: w }
    };
  }
  const c = {};
  let u = [], d = 1, f = null;
  const h = [];
  function m() {
    const v = `segment-${d++}`, b = { timeline: [...u] };
    return f && (b.gate = f), c[v] = b, h.push(v), u = [], f = null, v;
  }
  l(m, "flushSegment");
  for (const v of s)
    if (v.transitionTo == null) {
      if (v.await != null && Pm.has(((p = v.await) == null ? void 0 : p.event) ?? "click")) {
        m(), f = { ...v.await }, delete f.event, f = { event: v.await.event ?? "click", ...f };
        continue;
      }
      u.push(v);
    }
  (u.length > 0 || f) && m();
  for (let v = 0; v < h.length - 1; v++)
    c[h[v]].next = h[v + 1];
  h.length > 0 && (r && Object.keys(r).length && (c[h[0]].setup = r), o && Object.keys(o).length && (c[h[h.length - 1]].landing = o));
  const g = s.find((v) => v.transitionTo != null);
  if (g && h.length > 0) {
    const v = g.transitionTo, b = c[h[h.length - 1]];
    v.scene && v.cinematic && (b.next = { segment: v.cinematic, scene: v.scene });
  }
  return {
    trigger: t,
    tracking: n,
    ...i ? { synchronized: i } : {},
    entry: h[0] ?? "main",
    segments: c
  };
}
l(Sd, "migrateCinematicV3ToV4");
function wd(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = Hy(i.timeline));
  return t;
}
l(wd, "migrateCinematicV4ToV5");
function ts(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
l(ts, "stripTween");
function Hy(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const a = r.parallel.branches.map(
        (c) => Hy(c)
      );
      t.push({ ...r, parallel: { ...r.parallel, branches: a } });
      continue;
    }
    if (!((i = r.tweens) != null && i.length)) {
      t.push({ duration: 500, ...r });
      continue;
    }
    const o = [], s = [];
    for (const a of r.tweens)
      a.detach ? s.push(a) : o.push(a);
    if (s.length === 0) {
      const a = Math.max(500, ...r.tweens.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: a,
        tweens: c.map(ts)
      });
    } else if (o.length === 0) {
      const a = Math.max(500, ...s.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: a,
        tweens: s.map(ts)
      });
    } else {
      const a = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...s.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: a, tweens: o.map(ts) }],
            [{ duration: c, tweens: s.map(ts) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
l(Hy, "migrateTimelineEntriesV5");
function Ed() {
  return { timeline: [] };
}
l(Ed, "emptyCinematicSegment");
function Td() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: Ed()
    }
  };
}
l(Td, "emptyCinematic");
function NA() {
  return {
    version: vd,
    cinematics: {
      default: Td()
    }
  };
}
l(NA, "emptyCinematicState");
function xA(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
l(xA, "getInitialSegmentName");
function _A(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = Sd(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = wd(o);
    n.version = vd;
  }
  return { data: n, loadedHash: i };
}
l(_A, "migrateCinematicFlagData");
function $A({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
l($A, "isCinematicFlagStale");
function PA(e, t, n, { clone: i }) {
  var r, o, s;
  return (s = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && s[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
l(PA, "switchActiveSegment");
function DA(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const s = r(e), a = s.cinematics[t];
  if (a.segments[n] = Ed(), i && a.segments[i]) {
    const d = a.segments[i].next;
    a.segments[i].next = n, d && (a.segments[n].next = d);
  }
  return {
    data: s,
    activeSegmentName: n
  };
}
l(DA, "addSegmentToCinematic");
function FA(e, t, n, i, { clone: r }) {
  var d, f, h;
  const o = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (Object.keys((o == null ? void 0 : o.segments) ?? {}).length <= 1 || !((f = o == null ? void 0 : o.segments) != null && f[i])) return null;
  const a = r(e), c = a.cinematics[t], u = c.segments[i].next;
  for (const m of Object.values(c.segments))
    (m.next === i || typeof m.next == "object" && ((h = m.next) == null ? void 0 : h.segment) === i) && (m.next = u ?? void 0, m.next || delete m.next);
  return delete c.segments[i], c.entry === i && (c.entry = Object.keys(c.segments)[0]), {
    data: a,
    activeSegmentName: n === i ? c.entry : n
  };
}
l(FA, "removeSegmentFromCinematic");
function RA(e, t, n, i, r, { clone: o }) {
  var d, f, h, m;
  const s = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (!i || !r || i === r || !((f = s == null ? void 0 : s.segments) != null && f[i]) || (h = s == null ? void 0 : s.segments) != null && h[r]) return null;
  const a = o(e), c = a.cinematics[t], u = {};
  for (const [g, p] of Object.entries(c.segments))
    u[g === i ? r : g] = p;
  c.segments = u;
  for (const g of Object.values(c.segments))
    g.next === i ? g.next = r : typeof g.next == "object" && ((m = g.next) == null ? void 0 : m.segment) === i && (g.next.segment = r);
  return c.entry === i && (c.entry = r), {
    data: a,
    activeSegmentName: n === i ? r : n
  };
}
l(RA, "renameSegmentInCinematic");
function BA(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
l(BA, "switchActiveCinematic");
function HA(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = Td(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
l(HA, "addCinematicToList");
function qA(e, t, n, { clone: i }) {
  var c;
  if (Object.keys((e == null ? void 0 : e.cinematics) ?? {}).length <= 1 || !((c = e == null ? void 0 : e.cinematics) != null && c[n])) return null;
  const o = i(e);
  delete o.cinematics[n];
  const s = t === n ? Object.keys(o.cinematics)[0] : t, a = o.cinematics[s];
  return {
    data: o,
    activeCinematicName: s,
    activeSegmentName: (a == null ? void 0 : a.entry) ?? "main"
  };
}
l(qA, "removeCinematicFromList");
function jA(e, t, n, i, r, { clone: o }) {
  var u, d;
  if (!i || !r || i === r || !((u = e == null ? void 0 : e.cinematics) != null && u[i]) || (d = e == null ? void 0 : e.cinematics) != null && d[r]) return null;
  const s = o(e), a = {};
  for (const [f, h] of Object.entries(s.cinematics))
    a[f === i ? r : f] = h;
  return s.cinematics = a, {
    data: s,
    activeCinematicName: t === i ? r : t,
    activeSegmentName: n
  };
}
l(jA, "renameCinematicInList");
const qy = { duration: 1e3, tweens: [] }, UA = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, WA = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function VA(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
l(VA, "insertTimelineEntry");
function GA(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
l(GA, "moveTimelineEntry");
function zA(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
l(zA, "removeTimelineEntry");
function KA(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
l(KA, "updateTimelineEntry");
function YA(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
l(YA, "mutateTimelineEntry");
function JA(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...WA }]
  };
}
l(JA, "addTweenToEntry");
function XA(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
l(XA, "updateEntryTween");
function QA(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
l(QA, "removeEntryTween");
function ZA(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
l(ZA, "setEntryDuration");
function eO(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
l(eO, "addParallelBranch");
function tO(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
l(tO, "removeParallelBranch");
function nO(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...qy, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
l(nO, "addParallelBranchEntry");
function iO(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((s, a) => a !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
l(iO, "removeParallelBranchEntry");
function rO(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((s, a) => a !== t ? s : s.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
l(rO, "updateParallelBranchEntry");
function oO(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, s) => {
    if (s !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const a = [...o], [c] = a.splice(n, 1);
    return a.splice(i, 0, c), a;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
l(oO, "moveParallelBranchEntry");
function sO(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
l(sO, "removeUndefinedProperties");
function aO(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
l(aO, "patchActiveCinematic");
function Lr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const s = r(e), a = s.cinematics[t].segments[n];
  return Object.assign(a, i), sO(a), { data: s };
}
l(Lr, "patchActiveSegment");
function Pt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const s = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!s || i < 0 || i >= s.timeline.length) return null;
  const a = YA(s.timeline, i, r, o);
  return Lr(e, t, n, { timeline: a }, { clone: o });
}
l(Pt, "mutateActiveSegmentTimelineEntry");
function hl(e, t, n) {
  var i, r, o, s;
  return ((s = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : s.timeline) ?? null;
}
l(hl, "getActiveTimeline");
function Ir(e, t, n, i, r, { clone: o }) {
  const s = hl(e, t, n);
  return s ? Lr(
    e,
    t,
    n,
    { timeline: VA(s, i, r) },
    { clone: o }
  ) : null;
}
l(Ir, "insertActiveTimelineEntry");
function lO(e, t, n, i = -1, { clone: r }) {
  return Ir(e, t, n, { ...qy, tweens: [] }, i, { clone: r });
}
l(lO, "addStepEntry");
function cO(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return Ir(e, t, n, { delay: r }, i, { clone: o });
}
l(cO, "addDelayEntry");
function uO(e, t, n, i = -1, r = "", { clone: o }) {
  return Ir(e, t, n, { emit: r }, i, { clone: o });
}
l(uO, "addEmitEntry");
function dO(e, t, n, i = -1, { clone: r }) {
  return Ir(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
l(dO, "addParallelEntry");
function fO(e, t, n, i = -1, r = null, { clone: o }) {
  return Ir(e, t, n, { sound: r ?? { ...UA } }, i, { clone: o });
}
l(fO, "addSoundEntry");
function mO(e, t, n, i = -1, r = "", { clone: o }) {
  return Ir(e, t, n, { stopSound: r }, i, { clone: o });
}
l(mO, "addStopSoundEntry");
function hO(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const s = hl(e, t, n);
  if (!s) return null;
  const a = GA(s, i, r);
  return a === s ? null : Lr(e, t, n, { timeline: a }, { clone: o });
}
l(hO, "moveActiveTimelineEntry");
function gO(e, t, n, i, { clone: r }) {
  const o = hl(e, t, n);
  if (!o) return null;
  const s = zA(o, i);
  return s === o ? null : Lr(e, t, n, { timeline: s }, { clone: r });
}
l(gO, "removeActiveTimelineEntry");
function pO(e, t, n, i, r, { clone: o }) {
  const s = hl(e, t, n);
  return s ? Lr(
    e,
    t,
    n,
    { timeline: KA(s, i, r, o) },
    { clone: o }
  ) : null;
}
l(pO, "updateActiveTimelineEntry");
function yO(e, t, n, i, r = null, { clone: o }) {
  return Pt(e, t, n, i, (s) => JA(s, r), { clone: o });
}
l(yO, "addTweenToActiveEntry");
function bO(e, t, n, i, r, o, { clone: s }) {
  return Pt(e, t, n, i, (a) => XA(a, r, o), { clone: s });
}
l(bO, "updateActiveEntryTween");
function vO(e, t, n, i, r, { clone: o }) {
  return Pt(e, t, n, i, (s) => QA(s, r), { clone: o });
}
l(vO, "removeActiveEntryTween");
function SO(e, t, n, i, r, { clone: o }) {
  return Pt(e, t, n, i, (s) => ZA(s, r), { clone: o });
}
l(SO, "updateActiveStepDuration");
function wO(e, t, n, i, { clone: r }) {
  return Pt(e, t, n, i, eO, { clone: r });
}
l(wO, "addActiveParallelBranch");
function EO(e, t, n, i, r, { clone: o }) {
  return Pt(e, t, n, i, (s) => tO(s, r), { clone: o });
}
l(EO, "removeActiveParallelBranch");
function TO(e, t, n, i, r, o = null, { clone: s }) {
  return Pt(e, t, n, i, (a) => nO(a, r, o), { clone: s });
}
l(TO, "addActiveParallelBranchEntry");
function CO(e, t, n, i, r, o, { clone: s }) {
  return Pt(e, t, n, i, (a) => iO(a, r, o), { clone: s });
}
l(CO, "removeActiveParallelBranchEntry");
function LO(e, t, n, i, r, o, s, { clone: a }) {
  return Pt(
    e,
    t,
    n,
    i,
    (c) => rO(c, r, o, s, a),
    { clone: a }
  );
}
l(LO, "updateActiveParallelBranchEntry");
function IO(e, t, n, i, r, o, s, { clone: a }) {
  return o === s ? null : Pt(
    e,
    t,
    n,
    i,
    (c) => oO(c, r, o, s),
    { clone: a }
  );
}
l(IO, "moveActiveParallelBranchEntry");
const Dm = P("cinematic.state"), kO = vd;
var re, ye, ze, er, B, Ft, ws, Dn, se, je;
const Ri = class Ri {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, B);
    O(this, re);
    O(this, ye);
    O(this, ze);
    O(this, er);
    k(this, re, t ?? Ri.empty()), k(this, ye, i), k(this, er, n), k(this, ze, xA(y(this, re), y(this, ye), r));
  }
  static empty() {
    return NA();
  }
  static emptyCinematic() {
    return Td();
  }
  static emptySegment() {
    return Ed();
  }
  static migrateV3toV4(t) {
    return Sd(t);
  }
  static migrateV4toV5(t) {
    return wd(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(x, "cinematic"), { data: r, loadedHash: o } = _A(i, { clone: foundry.utils.deepClone });
    return new Ri(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(x, "cinematic");
    return $A({
      loadedHash: y(this, er),
      currentFlag: n,
      objectsEqual: foundry.utils.objectsEqual
    });
  }
  // ── Read ──────────────────────────────────────────────────────────────
  get data() {
    return y(this, re);
  }
  get trigger() {
    return y(this, B, Ft).trigger;
  }
  get tracking() {
    return y(this, B, Ft).tracking;
  }
  get synchronized() {
    return y(this, B, Ft).synchronized ?? !1;
  }
  get activeCinematicName() {
    return y(this, ye);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return y(this, B, Ft).segments;
  }
  get entry() {
    return y(this, B, Ft).entry;
  }
  get activeSegmentName() {
    return y(this, ze);
  }
  get activeSegment() {
    var t;
    return ((t = y(this, B, Ft).segments) == null ? void 0 : t[y(this, ze)]) ?? null;
  }
  // ── Compatibility bridge: route through active segment ───────────────
  get timeline() {
    var t;
    return ((t = this.activeSegment) == null ? void 0 : t.timeline) ?? [];
  }
  get setup() {
    var t;
    return ((t = this.activeSegment) == null ? void 0 : t.setup) ?? {};
  }
  get landing() {
    var t;
    return ((t = this.activeSegment) == null ? void 0 : t.landing) ?? {};
  }
  get isEmpty() {
    var t, n;
    return !((n = (t = this.activeSegment) == null ? void 0 : t.timeline) != null && n.length);
  }
  // ── Multi-cinematic management ────────────────────────────────────────
  listCinematicNames() {
    return Object.keys(y(this, re).cinematics);
  }
  switchCinematic(t) {
    const n = BA(y(this, re), t, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, n);
  }
  addCinematic(t) {
    const n = HA(y(this, re), t, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, n);
  }
  removeCinematic(t) {
    const n = qA(y(this, re), y(this, ye), t, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, n);
  }
  renameCinematic(t, n) {
    const i = jA(y(this, re), y(this, ye), y(this, ze), t, n, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return N(this, B, ws).call(this, { trigger: t });
  }
  setTracking(t) {
    return N(this, B, ws).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return N(this, B, ws).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return N(this, B, Dn).call(this, { setup: t });
  }
  setLanding(t) {
    return N(this, B, Dn).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = PA(y(this, re), y(this, ye), t, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, n);
  }
  addSegment(t, n = null) {
    const i = DA(y(this, re), y(this, ye), t, n, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, i);
  }
  removeSegment(t) {
    const n = FA(y(this, re), y(this, ye), y(this, ze), t, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, n);
  }
  renameSegment(t, n) {
    const i = RA(y(this, re), y(this, ye), y(this, ze), t, n, { clone: foundry.utils.deepClone });
    return N(this, B, je).call(this, i);
  }
  setSegmentGate(t) {
    return N(this, B, Dn).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return N(this, B, Dn).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return N(this, B, Dn).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return N(this, B, Dn).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(y(this, B, Ft).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return N(this, B, se).call(this, lO, t);
  }
  addDelay(t = -1, n = 1e3) {
    return N(this, B, se).call(this, cO, t, n);
  }
  addAwait(t = -1, n = null) {
    return Dm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return N(this, B, se).call(this, uO, t, n);
  }
  addParallel(t = -1) {
    return N(this, B, se).call(this, dO, t);
  }
  addTransitionTo(t = -1, n = null) {
    return Dm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return N(this, B, se).call(this, fO, t, n);
  }
  addStopSound(t = -1, n = "") {
    return N(this, B, se).call(this, mO, t, n);
  }
  moveEntry(t, n) {
    return N(this, B, se).call(this, hO, t, n);
  }
  removeEntry(t) {
    return N(this, B, se).call(this, gO, t);
  }
  updateEntry(t, n) {
    return N(this, B, se).call(this, pO, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return N(this, B, se).call(this, yO, t, n);
  }
  updateTween(t, n, i) {
    return N(this, B, se).call(this, bO, t, n, i);
  }
  removeTween(t, n) {
    return N(this, B, se).call(this, vO, t, n);
  }
  updateStepDuration(t, n) {
    return N(this, B, se).call(this, SO, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return N(this, B, se).call(this, wO, t);
  }
  removeBranch(t, n) {
    return N(this, B, se).call(this, EO, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return N(this, B, se).call(this, TO, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return N(this, B, se).call(this, CO, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return N(this, B, se).call(this, LO, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return N(this, B, se).call(this, IO, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(y(this, re)), version: kO };
    await t.setFlag(x, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(y(this, B, Ft));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(y(this, re));
  }
};
re = new WeakMap(), ye = new WeakMap(), ze = new WeakMap(), er = new WeakMap(), B = new WeakSet(), Ft = /* @__PURE__ */ l(function() {
  return y(this, re).cinematics[y(this, ye)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
ws = /* @__PURE__ */ l(function(t) {
  const n = aO(y(this, re), y(this, ye), t, { clone: foundry.utils.deepClone });
  return N(this, B, je).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
Dn = /* @__PURE__ */ l(function(t) {
  const n = Lr(y(this, re), y(this, ye), y(this, ze), t, { clone: foundry.utils.deepClone });
  return N(this, B, je).call(this, n);
}, "#cloneActiveSegment"), se = /* @__PURE__ */ l(function(t, ...n) {
  return N(this, B, je).call(this, t(
    y(this, re),
    y(this, ye),
    y(this, ze),
    ...n,
    { clone: foundry.utils.deepClone }
  ));
}, "#timelineAction"), je = /* @__PURE__ */ l(function(t) {
  return t ? new Ri(t.data, {
    loadedHash: y(this, er),
    cinematicName: t.activeCinematicName ?? y(this, ye),
    segmentName: t.activeSegmentName ?? y(this, ze)
  }) : this;
}, "#fromMutationResult"), l(Ri, "CinematicState");
let gi = Ri;
function AO({ state: e, mutate: t }) {
  new Dialog({
    title: "Import Cinematic JSON",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">Paste cinematic JSON data below. This will replace the current editor state. Accepts v3 or v4 format (v3 auto-migrates).</p>
			<textarea id="cinematic-import-json" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem" placeholder='{"version":4,"cinematics":{"default":{...}}}'></textarea>
		`,
    buttons: {
      import: {
        label: "Import",
        icon: '<i class="fas fa-file-import"></i>',
        callback: /* @__PURE__ */ l((n) => {
          var r, o, s, a;
          const i = n.find("#cinematic-import-json").val();
          try {
            const c = JSON.parse(i);
            if (typeof c != "object" || c === null || Array.isArray(c))
              throw new Error("Expected a JSON object");
            if (c.cinematics)
              t(() => new gi(c));
            else if (c.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: c } };
              t(() => new gi(u, { cinematicName: e.activeCinematicName }));
            } else if (c.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: c } };
              t(() => new gi(u, { cinematicName: e.activeCinematicName }));
            } else
              throw new Error("Expected v3/v4 wrapper or single cinematic with 'segments' or 'timeline'");
            (o = (r = ui.notifications) == null ? void 0 : r.info) == null || o.call(r, "Cinematic JSON imported.");
          } catch (c) {
            (a = (s = ui.notifications) == null ? void 0 : s.error) == null || a.call(s, `Import failed: ${c.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "import"
  }).render(!0);
}
l(AO, "showImportDialog");
function Ys(e, { state: t, mutate: n }) {
  const i = e === "setup" ? t.setup : t.landing, r = JSON.stringify(i ?? {}, null, 2);
  new Dialog({
    title: `Edit ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${Nt(r)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ l((o) => {
          var a, c;
          const s = o.find("#cinematic-json-edit").val();
          try {
            const u = JSON.parse(s);
            n(e === "setup" ? (d) => d.setSetup(u) : (d) => d.setLanding(u));
          } catch (u) {
            (c = (a = ui.notifications) == null ? void 0 : a.error) == null || c.call(a, `Invalid JSON: ${u.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
l(Ys, "showEditJsonDialog");
function Fm(e, { selectedPath: t, state: n, mutate: i }) {
  const r = ml(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, s = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${Nt(s)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ l((a) => {
          var u, d;
          const c = a.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(c), h = $n(t);
            (h == null ? void 0 : h.type) === "timeline" ? i((m) => m.updateEntry(h.index, { [e]: f })) : (h == null ? void 0 : h.type) === "branch" && i((m) => m.updateBranchEntry(h.index, h.branchIndex, h.branchEntryIndex, { [e]: f }));
          } catch (f) {
            (d = (u = ui.notifications) == null ? void 0 : u.error) == null || d.call(u, `Invalid JSON: ${f.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
l(Fm, "showEditStepStateDialog");
function OO({ selectedPath: e, state: t, mutate: n }) {
  const i = $n(e);
  if (!i || i.type !== "timeline") return;
  const r = t.timeline[i.index];
  if (!(r != null && r.parallel)) return;
  const o = JSON.stringify(r.parallel.branches ?? [], null, 2);
  new Dialog({
    title: "Edit Parallel Branches",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON array of branch timelines:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem">${Nt(o)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ l((s) => {
          var c, u;
          const a = s.find("#cinematic-json-edit").val();
          try {
            const d = JSON.parse(a);
            if (!Array.isArray(d)) throw new Error("Expected an array of branches");
            n((f) => f.updateEntry(i.index, {
              parallel: { ...r.parallel, branches: d }
            }));
          } catch (d) {
            (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(c, `Invalid JSON: ${d.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
l(OO, "showEditParallelJsonDialog");
function MO({
  getState: e,
  getSelectedPath: t,
  getScene: n,
  getExpandedTweens: i,
  getInsertMenuState: r,
  mutate: o,
  setSelectedPath: s,
  render: a,
  switchCinematic: c,
  selectSegment: u,
  queueTweenChange: d,
  flushTweenChanges: f,
  flushTweenChangesImmediate: h,
  showInsertMenu: m,
  hideInsertMenu: g,
  save: p,
  play: v,
  resetTracking: b,
  exportJSON: w,
  validate: S,
  undo: E,
  redo: I,
  importJSON: T = /* @__PURE__ */ l(() => AO({ state: e(), mutate: o }), "importJSON")
} = {}) {
  return {
    get state() {
      return e();
    },
    get selectedPath() {
      return t();
    },
    get scene() {
      return n();
    },
    get expandedTweens() {
      return i();
    },
    get insertMenuState() {
      return r();
    },
    mutate: o,
    setSelectedPath: s,
    render: a,
    switchCinematic: c,
    selectSegment: u,
    addSegment: /* @__PURE__ */ l((L) => o((A) => A.addSegment(L, A.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ l((L) => o((A) => A.removeSegment(L)), "removeSegment"),
    renameSegment: /* @__PURE__ */ l((L, A) => o((M) => M.renameSegment(L, A)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ l((L) => o((A) => A.setSegmentGate(L)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ l((L) => o((A) => A.setSegmentNext(L)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: $n,
    getEntryAtPath: /* @__PURE__ */ l((L) => ml(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: p,
    play: v,
    resetTracking: b,
    exportJSON: w,
    validate: S,
    importJSON: T,
    undo: E,
    redo: I
  };
}
l(MO, "createCinematicEditorEventContext");
var ii, Oo, Mo, zt, ja, jy;
const df = class df {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    O(this, ja);
    O(this, ii);
    O(this, Oo);
    O(this, Mo);
    O(this, zt, null);
    k(this, ii, t), k(this, Oo, n), k(this, Mo, i);
  }
  bind() {
    var t;
    y(this, zt) || !((t = y(this, ii)) != null && t.addEventListener) || (k(this, zt, (n) => N(this, ja, jy).call(this, n)), y(this, ii).addEventListener("keydown", y(this, zt)));
  }
  dispose() {
    var t, n;
    y(this, zt) && ((n = (t = y(this, ii)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", y(this, zt)), k(this, zt, null));
  }
};
ii = new WeakMap(), Oo = new WeakMap(), Mo = new WeakMap(), zt = new WeakMap(), ja = new WeakSet(), jy = /* @__PURE__ */ l(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = y(this, Oo)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = y(this, Mo)) == null || i.call(this)));
}, "#handleKeydown"), l(df, "EditorKeyboardShortcutController");
let au = df;
function NO(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = $n(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = ml(t, e);
    if (!o) return { state: e, applied: !1 };
    const s = (o.tweens ?? []).map((a, c) => c === n ? { ...a, ...i } : a);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
l(NO, "applyTweenChangeToState");
var Ee, De, No;
const ff = class ff {
  constructor(t = 50) {
    O(this, Ee, []);
    O(this, De, -1);
    O(this, No);
    k(this, No, t);
  }
  get canUndo() {
    return y(this, De) >= 0;
  }
  get canRedo() {
    return y(this, De) < y(this, Ee).length - 2;
  }
  reset() {
    k(this, Ee, []), k(this, De, -1);
  }
  record(t) {
    k(this, Ee, y(this, Ee).slice(0, y(this, De) + 1)), y(this, Ee).push(t), y(this, Ee).length > y(this, No) && y(this, Ee).shift(), k(this, De, y(this, Ee).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    y(this, De) === y(this, Ee).length - 1 && y(this, Ee).push(t);
    const n = y(this, Ee)[y(this, De)];
    return Cl(this, De)._--, n;
  }
  redo() {
    return this.canRedo ? (Cl(this, De)._++, y(this, Ee)[y(this, De) + 1]) : null;
  }
};
Ee = new WeakMap(), De = new WeakMap(), No = new WeakMap(), l(ff, "EditorHistoryStack");
let lu = ff;
var ct, hn, xo, _o, $o, Po;
const mf = class mf {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    O(this, ct, null);
    O(this, hn, null);
    O(this, xo);
    O(this, _o);
    O(this, $o);
    O(this, Po);
    k(this, xo, t), k(this, _o, n), k(this, $o, i), k(this, Po, r);
  }
  get hasPending() {
    return y(this, ct) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (k(this, ct, {
      ...y(this, ct) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = y(this, ct)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), k(this, hn, y(this, _o).call(this, () => {
      k(this, hn, null), this.flush();
    }, y(this, xo))));
  }
  flush() {
    var n;
    if (!y(this, ct)) return null;
    const t = y(this, ct);
    return k(this, ct, null), (n = y(this, Po)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    y(this, hn) !== null && (y(this, $o).call(this, y(this, hn)), k(this, hn, null));
  }
  dispose() {
    this.cancelTimer(), k(this, ct, null);
  }
};
ct = new WeakMap(), hn = new WeakMap(), xo = new WeakMap(), _o = new WeakMap(), $o = new WeakMap(), Po = new WeakMap(), l(mf, "EditorTweenChangeBuffer");
let cu = mf;
function Uy(e) {
  return Math.max(500, e.duration ?? 500);
}
l(Uy, "computeStepDuration");
function xO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      o += Wy(s);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
l(xO, "computeParallelDuration");
function Wy(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? xO(e) : Uy(e);
}
l(Wy, "computeTimelineEntryDuration");
function Cd(e = []) {
  return e.reduce((t, n) => t + Wy(n), 0);
}
l(Cd, "computeTotalDuration");
function _O(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
l(_O, "formatDuration");
function $O(e, t) {
  var m, g, p, v;
  const n = e.segments ?? {}, i = e.entry ?? "main", r = Object.keys(n);
  if (r.length === 0)
    return { nodes: [], edges: [], totalWidthPx: 0 };
  const o = /* @__PURE__ */ new Set(), s = [];
  let a = i;
  for (; a && typeof a == "string" && n[a] && !o.has(a); )
    o.add(a), s.push(a), a = n[a].next;
  for (const b of r)
    o.has(b) || s.push(b);
  const c = [];
  let u = Am;
  for (const b of s) {
    const w = n[b], S = Cd(w.timeline ?? []), E = _O(S), I = b === i, T = b === t, L = !o.has(b), A = pA;
    c.push({
      name: b,
      durationMs: S,
      durationLabel: E,
      isEntry: I,
      isActive: T,
      isOrphan: L,
      leftPx: u,
      widthPx: A,
      hasGate: !!w.gate,
      gateEvent: ((m = w.gate) == null ? void 0 : m.event) ?? null
    }), u += A + km;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of s) {
    const w = n[b];
    if (!w.next) continue;
    const S = typeof w.next == "string" ? w.next : (g = w.next) == null ? void 0 : g.segment;
    if (!S) continue;
    const E = f.get(b), I = f.get(S);
    if (!E || !I) continue;
    const T = n[S], L = ((p = T == null ? void 0 : T.gate) == null ? void 0 : p.event) ?? null, A = typeof w.next == "object" && ((v = w.next) == null ? void 0 : v.scene);
    d.push({
      fromName: b,
      toName: S,
      gateLabel: L,
      isCrossScene: A,
      fromRightPx: E.leftPx + E.widthPx,
      toLeftPx: I.leftPx
    });
  }
  const h = u - km + Am;
  return { nodes: c, edges: d, totalWidthPx: h };
}
l($O, "computeSegmentGraph");
function PO(e) {
  return { stepDuration: Uy(e), detachOverflow: 0 };
}
l(PO, "computeStepDurations");
function DO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
l(DO, "computeSwimlaneScale");
function FO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
l(FO, "deriveStepLabel");
function Vy({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(gA, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
l(Vy, "createDelayBlock");
function Gy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Ks, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Ks / 2 }
  };
}
l(Gy, "createEmitBlock");
function zy({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Ks, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
l(zy, "createStopSoundBlock");
function Js({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const s = (e.sound.src || "").split("/").pop() || "Sound", a = e.sound.duration ?? 0, c = o ? Ks : a > 0 ? Math.max(nu, a * n) : nu, u = (e.sound.loop ?? !1) && a <= 0 && !o;
  return {
    type: "sound",
    leftPx: t,
    widthPx: c,
    label: s,
    entryPath: i,
    selected: r,
    ...u ? { hasTrailingArrow: u } : {},
    ...o ? { isMarker: !0 } : {}
  };
}
l(Js, "createSoundBlock");
function Ky({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = PO(e), s = Math.max(hA, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: s, label: FO(e), entryPath: i, selected: r },
    widthPx: s
  };
}
l(Ky, "createStepBlock");
function RO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var s, a;
  const r = ((s = e.await) == null ? void 0 : s.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: Bl,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((a = e.await) == null ? void 0 : a.event) === "signal" ? { signal: e.await.signal, centerPx: t + Bl / 2 } : null,
    widthPx: Bl
  };
}
l(RO, "createAwaitBlock");
function BO(e, t, n, i, r) {
  const o = [], s = [], a = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = Vy({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: p } = RO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && a.push(g), c += p;
    } else if (d.emit != null) {
      const { block: m, signal: g } = Gy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), s.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Js({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Js({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(zy({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = Ky({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: s, awaits: a };
}
l(BO, "computeBranchLane");
function HO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const s = Js({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
  let a = !1;
  for (const c of e)
    if (c.rightEdgePx <= n) {
      c.blocks.push(s), c.rightEdgePx = n + s.widthPx, a = !0;
      break;
    }
  a || e.push({
    label: "♫ F&F",
    blocks: [s],
    rightEdgePx: n + s.widthPx
  });
}
l(HO, "packFireAndForgetSound");
function qO(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = Rm(n.laneIndex) + Ln / 2, s = i.centerPx, a = Rm(i.laneIndex) + Ln / 2, c = a - o, u = (r + s) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = a - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${s} ${a}`,
        signal: n.signal
      });
    }
  return t;
}
l(qO, "computeSignalArcs");
function jO(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const s = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: Gr + o * t, label: s });
  }
  return n;
}
l(jO, "computeTimeMarkers");
function UO(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, s = Vr + Ln / 2;
    let a;
    if (i.entryPath === "setup")
      a = 0;
    else {
      if (i.entryPath === "landing")
        continue;
      if (i.entryPath.startsWith("timeline.")) {
        const u = i.entryPath.split(".");
        a = Number(u[1]) + 1;
      } else
        continue;
    }
    const c = r.entryPath === "landing";
    t.push({ leftPx: o, topPx: s, insertIndex: a, lane: "main", isEnd: c });
  }
  return t;
}
l(UO, "computeInsertionPoints");
function WO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const s = o.leftPx, a = Vr + Ln, c = Vr + (1 + r) * Ln + Ln / 2;
      n.push({ x: s, y1: a, y2: c });
    }
  }
  return n;
}
l(WO, "computeFireAndForgetConnectors");
function Rm(e) {
  return Vr + e * Ln;
}
l(Rm, "laneIndexToY");
function VO(e, { selectedPath: t, windowWidth: n }) {
  const i = Cd(e), r = n - 70 - 100, o = DO(i, r), s = [], a = [], c = { emits: [], awaits: [] }, u = [];
  s.push({
    type: "setup",
    leftPx: 0,
    widthPx: Gr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = Gr;
  for (let m = 0; m < e.length; m++) {
    const g = GO({
      entry: e[m],
      index: m,
      cursorPx: d,
      scale: o,
      selectedPath: t,
      subLaneGroups: a,
      signals: c,
      fafLanes: u
    });
    g.block && s.push(g.block), d += g.advancePx;
  }
  s.push({
    type: "landing",
    leftPx: d,
    widthPx: Im,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Im;
  const f = a.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: qO(c),
    fafConnectors: WO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: jO(i, o),
    insertionPoints: UO(s),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: Vr + (1 + f.length) * Ln,
    totalDurationMs: i
  };
}
l(VO, "computeLanes");
function GO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  subLaneGroups: o,
  signals: s,
  fafLanes: a
}) {
  const c = `timeline.${t}`, u = r === c;
  if (e.delay != null) {
    const { block: h, widthPx: m } = Vy({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = Gy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return s.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return zO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: a });
  if (e.stopSound != null)
    return { block: zy({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return KO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: s
    });
  const { block: d, widthPx: f } = Ky({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
l(GO, "layoutTimelineEntry");
function zO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return HO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const a = Js({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: a, advancePx: a.widthPx };
}
l(zO, "layoutSoundEntry");
function KO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  selected: o,
  subLaneGroups: s,
  signals: a
}) {
  const c = e.parallel.branches ?? [], u = [];
  let d = 0;
  for (let h = 0; h < c.length; h++) {
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: p, emits: v, awaits: b } = BO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, p);
    const w = s.length * 10 + h + 1;
    for (const S of v) a.emits.push({ ...S, laneIndex: w });
    for (const S of b) a.awaits.push({ ...S, laneIndex: w });
  }
  const f = Math.max(nu, d);
  return s.push({ parallelEntryIndex: t, startPx: n, lanes: u }), {
    block: {
      type: "parallel",
      leftPx: n,
      widthPx: f,
      label: `${c.length} br`,
      entryPath: `timeline.${t}`,
      selected: o
    },
    advancePx: f
  };
}
l(KO, "layoutParallelEntry");
function YO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: s = !1,
  windowWidth: a = 1100
}) {
  const c = $O(t, t.activeSegmentName), u = VO(t.timeline, { selectedPath: n, windowWidth: a }), d = n != null ? MA(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, p = t.activeSegment, v = (p == null ? void 0 : p.gate) ?? null, b = (p == null ? void 0 : p.next) ?? null, w = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
  return {
    // Toolbar
    sceneName: (e == null ? void 0 : e.name) ?? "No scene",
    dirty: r,
    canUndo: o,
    canRedo: s,
    // Cinematic selector
    cinematicNames: f,
    activeCinematicName: h,
    cinematicOptions: f.map((S) => ({
      value: S,
      label: S,
      selected: S === h
    })),
    hasMultipleCinematics: f.length > 1,
    // Segment graph
    segmentGraph: c,
    activeSegmentName: t.activeSegmentName,
    hasMultipleSegments: g,
    // Swimlane
    timeMarkers: u.timeMarkers,
    mainBlocks: u.mainBlocks,
    subLanes: u.subLanes,
    signalArcs: u.signalArcs,
    fafConnectors: u.fafConnectors,
    totalWidthPx: u.totalWidthPx,
    swimlaneHeightPx: u.swimlaneHeightPx,
    insertionPoints: u.insertionPoints,
    // Detail
    detail: d,
    // Active segment detail
    activeSegmentGate: v,
    activeSegmentNext: w,
    activeSegmentSetupCount: Object.keys((p == null ? void 0 : p.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((p == null ? void 0 : p.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: yA.map((S) => ({
      ...S,
      selected: S.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: SA(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
l(YO, "buildCinematicEditorContext");
var jh, gn, In, Es, Yy;
const tt = class tt extends He(Be) {
  constructor(n = {}) {
    super(n);
    O(this, In);
    O(this, gn, null);
    k(this, gn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = y(this, In, Es), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = y(this, gn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((s = y(this, gn)) == null ? void 0 : s.name) ?? "No scene",
      users: i.map((a) => ({
        ...a,
        statusLabel: a.seen ? "Seen" : "Not seen",
        statusClass: a.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((a) => a.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), N(this, In, Yy).call(this);
  }
};
gn = new WeakMap(), In = new WeakSet(), Es = /* @__PURE__ */ l(function() {
  var n, i;
  return (i = (n = game.modules.get(x)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Yy = /* @__PURE__ */ l(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const s = o.dataset.userId;
      if (!s) return;
      const a = y(this, In, Es);
      a != null && a.resetForUser && (await a.resetForUser((c = y(this, gn)) == null ? void 0 : c.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = y(this, In, Es);
    o != null && o.resetForAll && (await o.resetForAll((s = y(this, gn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), l(tt, "CinematicTrackingApplication"), j(tt, "APP_ID", `${x}-cinematic-tracking`), j(tt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(tt, tt, "DEFAULT_OPTIONS"),
  {
    id: tt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((jh = te(tt, tt, "DEFAULT_OPTIONS")) == null ? void 0 : jh.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
    ),
    tag: "section",
    window: {
      title: "Cinematic Tracking",
      icon: "fa-solid fa-eye",
      resizable: !0
    },
    position: {
      width: 340,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(tt, "PARTS", {
  content: {
    template: `modules/${x}/templates/cinematic-tracking.html`
  }
});
let uu = tt;
function JO(e, t) {
  var n, i, r, o, s, a, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (a = e.querySelector("[data-action='redo']")) == null || a.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new uu({ scene: t.scene }).render(!0);
  });
}
l(JO, "bindToolbarEvents");
function XO(e, t) {
  var n, i, r, o;
  (n = e.querySelector("[data-action='change-cinematic']")) == null || n.addEventListener("change", (s) => {
    t.flushTweenChanges(), t.switchCinematic(s.target.value);
  }), (i = e.querySelector("[data-action='add-cinematic']")) == null || i.addEventListener("click", () => {
    new Dialog({
      title: "New Cinematic",
      content: '<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-new-name" type="text" style="flex:1" placeholder="intro" /></label>',
      buttons: {
        ok: {
          label: "Create",
          callback: /* @__PURE__ */ l((s) => {
            var c, u, d, f, h, m, g;
            const a = (c = s.find("#cinematic-new-name").val()) == null ? void 0 : c.trim();
            if (!a) {
              (d = (u = ui.notifications) == null ? void 0 : u.warn) == null || d.call(u, "Name cannot be empty.");
              return;
            }
            if (/[.\s]/.test(a)) {
              (h = (f = ui.notifications) == null ? void 0 : f.warn) == null || h.call(f, "Name cannot contain dots or spaces.");
              return;
            }
            if (t.state.listCinematicNames().includes(a)) {
              (g = (m = ui.notifications) == null ? void 0 : m.warn) == null || g.call(m, "Name already exists.");
              return;
            }
            t.mutate((p) => p.addCinematic(a));
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  }), (r = e.querySelector("[data-action='remove-cinematic']")) == null || r.addEventListener("click", () => {
    var c, u;
    if (t.state.listCinematicNames().length <= 1) {
      (u = (c = ui.notifications) == null ? void 0 : c.warn) == null || u.call(c, "Cannot remove the last cinematic.");
      return;
    }
    const a = t.state.activeCinematicName;
    new Dialog({
      title: "Remove Cinematic",
      content: `<p>Remove cinematic "${a}"? This cannot be undone after saving.</p>`,
      buttons: {
        ok: {
          label: "Remove",
          callback: /* @__PURE__ */ l(() => {
            t.setSelectedPath(null), t.mutate((d) => d.removeCinematic(a));
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "cancel"
    }).render(!0);
  }), (o = e.querySelector("[data-action='rename-cinematic']")) == null || o.addEventListener("click", () => {
    const s = t.state.activeCinematicName;
    new Dialog({
      title: "Rename Cinematic",
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${Nt(s)}" /></label>`,
      buttons: {
        ok: {
          label: "Rename",
          callback: /* @__PURE__ */ l((a) => {
            var u, d, f, h, m, g, p;
            const c = (u = a.find("#cinematic-rename").val()) == null ? void 0 : u.trim();
            if (!c) {
              (f = (d = ui.notifications) == null ? void 0 : d.warn) == null || f.call(d, "Name cannot be empty.");
              return;
            }
            if (/[.\s]/.test(c)) {
              (m = (h = ui.notifications) == null ? void 0 : h.warn) == null || m.call(h, "Name cannot contain dots or spaces.");
              return;
            }
            if (c !== s) {
              if (t.state.listCinematicNames().includes(c)) {
                (p = (g = ui.notifications) == null ? void 0 : g.warn) == null || p.call(g, "Name already exists.");
                return;
              }
              t.mutate((v) => v.renameCinematic(s, c));
            }
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  });
}
l(XO, "bindCinematicSelectorEvents");
function QO(e, t) {
  e.querySelectorAll("[data-action='select-block']").forEach((i) => {
    i.addEventListener("click", (r) => {
      if (r.target.closest("button")) return;
      const o = i.dataset.entryPath;
      t.setSelectedPath(t.selectedPath === o ? null : o);
    });
  });
  let n = null;
  e.querySelectorAll(".cinematic-editor__lane--main [data-action='select-block']").forEach((i) => {
    const r = i.dataset.entryPath;
    r === "setup" || r === "landing" || (i.addEventListener("dragstart", (o) => {
      n = r, i.classList.add("dragging"), o.dataTransfer.effectAllowed = "move";
    }), i.addEventListener("dragover", (o) => {
      o.preventDefault(), o.dataTransfer.dropEffect = "move";
    }), i.addEventListener("dragenter", (o) => {
      o.preventDefault(), i.classList.add("cinematic-editor__block--drag-over");
    }), i.addEventListener("dragleave", () => {
      i.classList.remove("cinematic-editor__block--drag-over");
    }), i.addEventListener("drop", (o) => {
      o.preventDefault(), i.classList.remove("cinematic-editor__block--drag-over");
      const s = i.dataset.entryPath;
      if (n && n !== s) {
        const a = $m(n), c = $m(s);
        a != null && c != null && (t.selectedPath === n && t.setSelectedPath(s), t.mutate((u) => u.moveEntry(a, c)));
      }
      n = null;
    }), i.addEventListener("dragend", () => {
      i.classList.remove("dragging"), n = null;
    }));
  }), e.querySelectorAll("[data-action='show-insert-menu']").forEach((i) => {
    i.addEventListener("click", (r) => {
      r.stopPropagation();
      const o = Number(i.dataset.insertIndex), s = i.dataset.lane;
      t.showInsertMenu(i, o, s);
    });
  }), e.querySelectorAll("[data-action='insert-entry']").forEach((i) => {
    i.addEventListener("click", () => {
      if (!t.insertMenuState) return;
      const r = i.dataset.insertType, { insertIndex: o } = t.insertMenuState;
      switch (r) {
        case "step":
          t.mutate((s) => s.addStep(o));
          break;
        case "delay":
          t.mutate((s) => s.addDelay(o));
          break;
        case "emit":
          t.mutate((s) => s.addEmit(o));
          break;
        case "parallel":
          t.mutate((s) => s.addParallel(o));
          break;
        case "sound":
          t.mutate((s) => s.addSound(o));
          break;
        case "stopSound":
          t.mutate((s) => s.addStopSound(o));
          break;
      }
      t.hideInsertMenu();
    });
  }), document.addEventListener("click", (i) => {
    t.insertMenuState && !i.target.closest(".cinematic-editor__insert-menu") && !i.target.closest("[data-action='show-insert-menu']") && t.hideInsertMenu();
  });
}
l(QO, "bindSwimlaneEvents");
function ZO(e, t) {
  var n, i, r, o, s, a, c, u, d, f, h;
  (n = e.querySelector("[data-action='delete-entry']")) == null || n.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    m && (m.type === "timeline" ? (t.mutate((g) => g.removeEntry(m.index)), t.setSelectedPath(null)) : m.type === "branch" && (t.mutate((g) => g.removeBranchEntry(m.index, m.branchIndex, m.branchEntryIndex)), t.setSelectedPath(null)));
  }), (i = e.querySelector("[data-action='step-duration']")) == null || i.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((v) => v.updateStepDuration(g.index, p)) : g.type === "branch" && t.mutate((v) => v.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { duration: Math.max(0, p) }));
  }), (r = e.querySelector("[data-action='add-tween']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (m) {
      if (m.type === "timeline")
        t.mutate((g) => g.addTween(m.index));
      else if (m.type === "branch") {
        const g = t.getEntryAtPath(t.selectedPath);
        if (!g) return;
        const p = { type: "tile-prop", target: "", attribute: "alpha", value: 1 }, v = [...g.tweens ?? [], p];
        t.mutate((b) => b.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { tweens: v }));
      }
    }
  }), (o = e.querySelector("[data-action='change-delay']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((v) => v.updateEntry(g.index, { delay: p })) : g.type === "branch" && t.mutate((v) => v.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { delay: p }));
  }), (s = e.querySelector("[data-action='edit-setup']")) == null || s.addEventListener("click", () => {
    Ys("setup", { state: t.state, mutate: t.mutate });
  }), (a = e.querySelector("[data-action='edit-landing']")) == null || a.addEventListener("click", () => {
    Ys("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    Fm("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    Fm("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
l(ZO, "bindDetailPanelEvents");
function Bm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
l(Bm, "createPlaceablePickerState");
function eM(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Py(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
l(eM, "addTagSelectorToPickerState");
function tM(e, t) {
  const n = Xy(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
l(tM, "addIdSelectorToPickerState");
function nM(e, t) {
  const n = Xy(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
l(nM, "toggleIdSelectorInPickerState");
function iM(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
l(iM, "removePickerSelectionAt");
function Jy(e, t = xn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = gd(i);
    if (r.type === "id") {
      n.add(r.value);
      continue;
    }
    const o = t(i);
    if (o != null && o.placeables)
      for (const { doc: s } of o.placeables)
        s != null && s.id && n.add(s.id);
  }
  return n;
}
l(Jy, "getPickerSelectedIds");
function rM({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = xn
}) {
  const i = Jy(e.selections, n), r = t.map((o, s) => {
    var d, f;
    const a = o.document, c = a.id, u = (d = a.texture) != null && d.src ? a.texture.src.split("/").pop().replace(/\.[^.]+$/, "") : `Tile ${s + 1}`;
    return {
      id: c,
      name: u.length > 20 ? `${u.slice(0, 18)}...` : u,
      thumbnailSrc: ((f = a.texture) == null ? void 0 : f.src) ?? null,
      selected: i.has(c)
    };
  });
  return {
    selections: e.selections,
    selectionCount: e.selections.length,
    tagModeIsAny: e.tagMode === "any",
    tagModeIsAll: e.tagMode === "all",
    tagPreviewCount: 0,
    tiles: r,
    tileCount: r.length
  };
}
l(rM, "createPlaceablePickerViewModel");
function oM({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
  const r = typeof e == "string" ? e.trim() : "";
  if (!r) return "";
  const o = r.split(",").map((c) => c.trim()).filter(Boolean);
  if (o.length === 0) return "";
  if (!n) return "Tagger not available";
  const s = n.getByTag(o, {
    sceneId: i,
    matchAny: t === "any"
  });
  return `${(s == null ? void 0 : s.length) ?? 0} matching placeable(s)`;
}
l(oM, "getTagPreviewMessage");
function Xy(e) {
  return e ? `id:${e}` : "";
}
l(Xy, "buildIdSelector");
function sM({
  root: e,
  state: t,
  render: n,
  togglePickMode: i,
  apply: r,
  cancel: o,
  highlightController: s,
  getTagger: a,
  getSceneId: c
}) {
  var f, h, m, g;
  if (!(e instanceof HTMLElement)) return;
  const u = e.querySelector("[data-role='tag-input']"), d = e.querySelector("[data-role='tag-mode']");
  d == null || d.addEventListener("change", (p) => {
    t.tagMode = p.target.value;
  }), u == null || u.addEventListener("input", () => {
    aM({ root: e, state: t, getTagger: a, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (p) => {
    p.key === "Enter" && (p.preventDefault(), Hm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    Hm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = p.dataset.docId;
      v && nM(t, v) && n();
    }), p.addEventListener("mouseenter", () => {
      const v = p.dataset.docId;
      v && s.hoverByDocumentId(v);
    }), p.addEventListener("mouseleave", () => {
      s.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = Number(p.dataset.selectionIndex);
      iM(t, v) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
l(sM, "bindPlaceablePickerEvents");
function Hm({ root: e, state: t, render: n }) {
  var s;
  const i = e.querySelector("[data-role='tag-input']"), r = (s = i == null ? void 0 : i.value) == null ? void 0 : s.trim(), o = eM(t, r);
  i && (i.value = ""), o && n();
}
l(Hm, "addTagSelector");
function aM({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = oM({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
l(aM, "updateTagPreview");
const lM = {
  hover: {
    borderColor: 52945,
    borderAlpha: 0.9,
    borderWidth: 3,
    spriteTint: 52945,
    spriteAlpha: 0.35,
    pulse: !1
  },
  selected: {
    borderColor: 14263361,
    borderAlpha: 0.8,
    borderWidth: 3,
    spriteTint: 14263361,
    spriteAlpha: 0.18,
    pulse: !0
  },
  pick: {
    borderColor: 65416,
    borderAlpha: 0.7,
    borderWidth: 2,
    spriteTint: 65416,
    spriteAlpha: 0.25,
    pulse: !1
  },
  interactive: {
    borderColor: 4513279,
    borderAlpha: 0.85,
    borderWidth: 3,
    spriteTint: 4513279,
    spriteAlpha: 0.22,
    pulse: !0
  },
  interactiveHover: {
    borderColor: 16777215,
    borderAlpha: 1,
    borderWidth: 4,
    spriteTint: 16777215,
    spriteAlpha: 0.35,
    pulse: !1
  }
};
function cM(e = {}, t = lM) {
  const n = e.mode ?? (e.color != null ? "custom" : "hover"), i = t[n] ?? t.hover;
  return {
    mode: n,
    borderColor: e.color ?? i.borderColor,
    borderAlpha: e.alpha ?? i.borderAlpha,
    borderWidth: i.borderWidth,
    spriteTint: e.color ?? i.spriteTint,
    spriteAlpha: i.spriteAlpha,
    pulse: e.pulse ?? i.pulse
  };
}
l(cM, "resolveHighlightStyle");
function uM(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = cM(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, s = dM(e, r, i);
  e.addChild(s), o.border = s;
  const a = mM(e, r, i);
  if (a && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, a), o.sprite = a), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = fM(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
l(uM, "createHighlightEntry");
function Qy(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (qm(e.border), e.border = null), e.sprite && (qm(e.sprite), e.sprite = null));
}
l(Qy, "destroyHighlightEntry");
function dM(e, t, n) {
  var s, a;
  const i = ((s = e.document) == null ? void 0 : s.width) ?? e.w ?? 100, r = ((a = e.document) == null ? void 0 : a.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
l(dM, "createBorderGraphic");
function fM(e, t) {
  const n = {
    elapsed: 0,
    fn: /* @__PURE__ */ l((i) => {
      n.elapsed += i;
      const r = (Math.sin(n.elapsed * 0.05) + 1) / 2;
      e.border && (e.border.alpha = t.borderAlpha * (0.4 + 0.6 * r)), e.sprite && (e.sprite.alpha = t.spriteAlpha * (0.5 + 0.5 * r));
    }, "fn")
  };
  return n;
}
l(fM, "createPulseData");
function mM(e, t, n) {
  var o, s;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((s = n == null ? void 0 : n.Sprite) != null && s.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
l(mM, "createTintSprite");
function qm(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
l(qm, "removeAndDestroy");
const zr = /* @__PURE__ */ new WeakMap(), Xs = /* @__PURE__ */ new Set();
function Qs(e, t = {}) {
  if (!e) return !1;
  dr(e);
  const n = uM(e, t);
  return n ? (zr.set(e, n), Xs.add(n), !0) : !1;
}
l(Qs, "addHighlight");
function dr(e) {
  if (!e) return;
  const t = zr.get(e);
  t && (Qy(t), Xs.delete(t), zr.delete(e));
}
l(dr, "removeHighlight");
function Zy(e) {
  return zr.has(e);
}
l(Zy, "hasHighlight");
function eb() {
  for (const e of Xs)
    Qy(e), zr.delete(e.placeable);
  Xs.clear();
}
l(eb, "clearAllHighlights");
function hM({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = xn
}) {
  let i = null;
  const r = /* @__PURE__ */ l(() => {
    var d;
    const c = Jy(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, p = Zy(f);
      m && !g && !p ? Qs(f, { mode: "selected" }) : !m && p && !g && dr(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ l((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, Qs(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ l(() => {
      i && (dr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ l(() => {
      i = null, eb();
    }, "clearAll")
  };
}
l(hM, "createPlaceablePickerHighlightController");
let jm = null, Ii = null;
async function gM() {
  return jm ?? (jm = Promise.resolve().then(() => gS).then((e) => (Ii = e, e))), jm;
}
l(gM, "loadPickModeApi");
function ns() {
  var e;
  (e = Ii == null ? void 0 : Ii.cancelPickMode) == null || e.call(Ii);
}
l(ns, "cancelLoadedPickMode");
var Uh, Tt, Ae, Do, Fo, Fe, Kt, $t, tb, nb, ib, rb;
const Ue = class Ue extends He(Be) {
  /**
   * @param {object} options
   * @param {string[]} [options.selections]  Initial selections
   * @param {string} [options.placeableType]  "Tile", "Token", etc.
   * @param {(selectors: string[]) => void} [options.onApply]
   * @param {() => void} [options.onCancel]
   */
  constructor(n = {}) {
    super(n);
    O(this, $t);
    /** @type {{selections: string[], placeableType: string, tagMode: string}} */
    O(this, Tt, Bm());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ae, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, Do, null);
    /** @type {(() => void) | null} */
    O(this, Fo, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, Fe, null);
    O(this, Kt, null);
    k(this, Tt, Bm(n)), k(this, Do, n.onApply ?? null), k(this, Fo, n.onCancel ?? null), k(this, Kt, hM({
      getSelections: /* @__PURE__ */ l(() => y(this, Tt).selections, "getSelections"),
      getTilePlaceables: /* @__PURE__ */ l(() => {
        var i;
        return ((i = canvas.tiles) == null ? void 0 : i.placeables) ?? [];
      }, "getTilePlaceables"),
      resolveSelectorFn: xn
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return {
      ...rM({
        state: y(this, Tt),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: xn
      }),
      pickModeActive: y(this, Ae)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), sM({
      root: this.element,
      state: y(this, Tt),
      render: /* @__PURE__ */ l(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ l(() => N(this, $t, tb).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ l(() => N(this, $t, ib).call(this), "apply"),
      cancel: /* @__PURE__ */ l(() => N(this, $t, rb).call(this), "cancel"),
      highlightController: y(this, Kt),
      getTagger: /* @__PURE__ */ l(() => {
        var r;
        return window.Tagger ?? ((r = game.modules.get("tagger")) == null ? void 0 : r.api);
      }, "getTagger"),
      getSceneId: /* @__PURE__ */ l(() => {
        var r;
        return (r = canvas.scene) == null ? void 0 : r.id;
      }, "getSceneId")
    }), y(this, Kt).refreshSelectionHighlights();
  }
  async _onClose(n) {
    return y(this, Ae) && (ns(), k(this, Ae, !1)), y(this, Kt).clearAll(), y(this, Fe) && (y(this, Fe).call(this, null), k(this, Fe, null)), super._onClose(n);
  }
  // ── Promise-based API ────────────────────────────────────────────────
  /**
   * Open the picker and return a Promise that resolves with the selected
   * selector strings (or null if cancelled).
   *
   * @param {object} [options]
   * @param {string[]} [options.selections]  Initial selections
   * @param {string} [options.placeableType]  Placeable type filter
   * @returns {Promise<string[] | null>}
   */
  static open(n = {}) {
    return new Promise((i) => {
      const r = new Ue({
        ...n,
        onApply: /* @__PURE__ */ l((o) => i(o), "onApply"),
        onCancel: /* @__PURE__ */ l(() => i(null), "onCancel")
      });
      k(r, Fe, i), r.render(!0);
    });
  }
};
Tt = new WeakMap(), Ae = new WeakMap(), Do = new WeakMap(), Fo = new WeakMap(), Fe = new WeakMap(), Kt = new WeakMap(), $t = new WeakSet(), tb = /* @__PURE__ */ l(async function() {
  if (y(this, Ae)) {
    ns(), k(this, Ae, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await gM();
  k(this, Ae, !0), n({
    placeableType: y(this, Tt).placeableType,
    onPick: /* @__PURE__ */ l((i) => {
      N(this, $t, nb).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ l(() => {
      k(this, Ae, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), nb = /* @__PURE__ */ l(function(n) {
  tM(y(this, Tt), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
ib = /* @__PURE__ */ l(function() {
  var i;
  y(this, Ae) && (ns(), k(this, Ae, !1)), y(this, Kt).clearAll();
  const n = [...y(this, Tt).selections];
  (i = y(this, Do)) == null || i.call(this, n), y(this, Fe) && (y(this, Fe).call(this, n), k(this, Fe, null)), this.close({ force: !0 });
}, "#doApply"), rb = /* @__PURE__ */ l(function() {
  var n;
  y(this, Ae) && (ns(), k(this, Ae, !1)), y(this, Kt).clearAll(), (n = y(this, Fo)) == null || n.call(this), y(this, Fe) && (y(this, Fe).call(this, null), k(this, Fe, null)), this.close({ force: !0 });
}, "#doCancel"), l(Ue, "PlaceablePickerApplication"), j(Ue, "APP_ID", `${x}-placeable-picker`), j(Ue, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ue, Ue, "DEFAULT_OPTIONS"),
  {
    id: Ue.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Uh = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : Uh.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
    ),
    tag: "section",
    window: {
      title: "Placeable Picker",
      icon: "fa-solid fa-crosshairs",
      resizable: !0
    },
    position: {
      width: 500,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Ue, "PARTS", {
  content: {
    template: `modules/${x}/templates/placeable-picker.html`
  }
});
let Zs = Ue;
function pM(e, t) {
  e.querySelectorAll("[data-action='toggle-tween-card']").forEach((n) => {
    n.addEventListener("click", (i) => {
      if (i.target.closest("[data-action='delete-tween']")) return;
      const r = Number(n.dataset.tweenIndex), o = `${t.selectedPath}.tweens.${r}`;
      t.expandedTweens.has(o) ? t.expandedTweens.delete(o) : t.expandedTweens.add(o), t.render();
    });
  }), e.querySelectorAll("[data-action='pick-target']").forEach((n) => {
    n.addEventListener("click", async () => {
      var u, d;
      const i = Number(n.dataset.tweenIndex), r = t.parseEntryPath(t.selectedPath);
      if (!r || Number.isNaN(i)) return;
      const o = t.getEntryAtPath(t.selectedPath), s = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", a = s ? [s] : [], c = await Zs.open({ selections: a });
      if (c && c.length > 0) {
        if (r.type === "timeline")
          t.mutate((f) => f.updateTween(r.index, i, { target: c[0] }));
        else if (r.type === "branch") {
          const f = (o.tweens ?? []).map((h, m) => m === i ? { ...h, target: c[0] } : h);
          t.mutate((h) => h.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: f }));
        }
      }
    });
  }), e.querySelectorAll("[data-action='delete-tween']").forEach((n) => {
    n.addEventListener("click", () => {
      const i = Number(n.dataset.tweenIndex), r = t.parseEntryPath(t.selectedPath);
      if (!(!r || Number.isNaN(i))) {
        if (r.type === "timeline")
          t.mutate((o) => o.removeTween(r.index, i));
        else if (r.type === "branch") {
          const o = t.getEntryAtPath(t.selectedPath);
          if (!o) return;
          const s = (o.tweens ?? []).filter((a, c) => c !== i);
          t.mutate((a) => a.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }));
        }
      }
    });
  }), e.querySelectorAll(".cinematic-editor__tween-card-body").forEach((n) => {
    const i = Number(n.dataset.tweenIndex);
    n.querySelectorAll("[data-field]").forEach((r) => {
      const o = r.dataset.field, s = r.tagName === "SELECT" || r.type === "checkbox" ? "change" : "input";
      r.addEventListener(s, () => {
        let a;
        if (r.type === "checkbox" ? a = r.checked : o === "x" || o === "y" || o === "scale" || o === "toAlpha" ? a = r.value.trim() === "" ? "" : Number(r.value) || 0 : o === "value" && !Number.isNaN(Number(r.value)) && r.value.trim() !== "" ? a = Number(r.value) : a = r.value, o === "type") {
          const c = Fy[a], u = { type: a };
          if (c) {
            const d = c.form ?? "prop";
            d === "prop" || d === "particles" ? Object.assign(u, { attribute: c.attribute, value: c.value }) : d === "camera" ? Object.assign(u, { x: c.x, y: c.y, scale: c.scale }) : d === "lightColor" ? Object.assign(u, { toColor: c.toColor, toAlpha: c.toAlpha, mode: c.mode }) : d === "lightState" && Object.assign(u, { enabled: c.enabled });
          }
          t.queueTweenChange(i, u), t.flushTweenChangesImmediate(), t.render();
        } else
          t.queueTweenChange(i, { [o]: a });
      });
    });
  });
}
l(pM, "bindTweenFieldEvents");
function yM(e, t) {
  var i, r, o, s, a, c, u, d, f, h;
  function n(m, g, p) {
    m.type === "timeline" ? t.mutate((v) => v.updateEntry(m.index, { sound: p })) : m.type === "branch" && t.mutate((v) => v.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { sound: p }));
  }
  l(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    if (!(p != null && p.sound)) return;
    const v = m.target.value, b = { ...p.sound, src: v };
    b.id || (b.id = Mm(v));
    const w = await Nm(v);
    w > 0 && (b.duration = w), n(g, p, b);
  }), (r = e.querySelector("[data-action='pick-sound-src']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (!m) return;
    const g = t.getEntryAtPath(t.selectedPath);
    if (!(g != null && g.sound)) return;
    new FilePicker({
      type: "audio",
      current: g.sound.src || "",
      callback: /* @__PURE__ */ l(async (v) => {
        const b = { ...g.sound, src: v };
        b.id || (b.id = Mm(v));
        const w = await Nm(v);
        w > 0 && (b.duration = w), n(m, g, b);
      }, "callback")
    }).render(!0);
  }), (o = e.querySelector("[data-action='change-sound-id']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, id: m.target.value || void 0 });
  }), (s = e.querySelector("[data-action='change-sound-volume']")) == null || s.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, volume: Number(m.target.value) || 0.8 });
  }), (a = e.querySelector("[data-action='change-sound-loop']")) == null || a.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, loop: m.target.checked });
  }), (c = e.querySelector("[data-action='change-sound-fadein']")) == null || c.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, fadeIn: Number(m.target.value) || void 0 });
  }), (u = e.querySelector("[data-action='change-sound-fadeout']")) == null || u.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, fadeOut: Number(m.target.value) || void 0 });
  }), (d = e.querySelector("[data-action='change-sound-duration']")) == null || d.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, duration: Number(m.target.value) || 0 });
  }), (f = e.querySelector("[data-action='change-sound-fireandforget']")) == null || f.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    p != null && p.sound && n(g, p, { ...p.sound, fireAndForget: m.target.checked });
  }), (h = e.querySelector("[data-action='change-stopsound-id']")) == null || h.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    g && (g.type === "timeline" ? t.mutate((p) => p.updateEntry(g.index, { stopSound: m.target.value })) : g.type === "branch" && t.mutate((p) => p.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { stopSound: m.target.value })));
  });
}
l(yM, "bindSoundFieldEvents");
function bM(e, t) {
  var n, i, r, o, s;
  (n = e.querySelector("[data-action='change-emit-signal']")) == null || n.addEventListener("change", (a) => {
    const c = t.parseEntryPath(t.selectedPath);
    c && c.type === "timeline" && t.mutate((u) => u.updateEntry(c.index, { emit: a.target.value }));
  }), (i = e.querySelector("[data-action='change-parallel-join']")) == null || i.addEventListener("change", (a) => {
    const c = t.parseEntryPath(t.selectedPath);
    if (!c || c.type !== "timeline") return;
    const u = t.state.timeline[c.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(c.index, { parallel: { ...u.parallel, join: a.target.value } }));
  }), (r = e.querySelector("[data-action='change-parallel-overflow']")) == null || r.addEventListener("change", (a) => {
    const c = t.parseEntryPath(t.selectedPath);
    if (!c || c.type !== "timeline") return;
    const u = t.state.timeline[c.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(c.index, { parallel: { ...u.parallel, overflow: a.target.value } }));
  }), (o = e.querySelector("[data-action='edit-parallel-json']")) == null || o.addEventListener("click", () => {
    OO({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (s = e.querySelector("[data-action='add-branch']")) == null || s.addEventListener("click", () => {
    const a = t.parseEntryPath(t.selectedPath);
    !a || a.type !== "timeline" || t.mutate((c) => c.addBranch(a.index));
  }), e.querySelectorAll("[data-action='remove-branch']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.removeBranch(u.index, c));
    });
  }), e.querySelectorAll("[data-action='add-branch-step']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { tweens: [] }));
    });
  }), e.querySelectorAll("[data-action='add-branch-delay']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { delay: 1e3 }));
    });
  }), e.querySelectorAll("[data-action='add-branch-sound']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { sound: { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 } }));
    });
  }), e.querySelectorAll("[data-action='add-branch-stopSound']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { stopSound: "" }));
    });
  }), e.querySelectorAll("[data-action='remove-branch-entry']").forEach((a) => {
    a.addEventListener("click", () => {
      const c = Number(a.dataset.branchIndex), u = Number(a.dataset.branchEntryIndex), d = t.parseEntryPath(t.selectedPath);
      !d || d.type !== "timeline" || Number.isNaN(c) || Number.isNaN(u) || t.mutate((f) => f.removeBranchEntry(d.index, c, u));
    });
  });
}
l(bM, "bindSpecialEntryEvents");
function vM(e, t) {
  var n;
  e.querySelectorAll("[data-action='select-segment']").forEach((i) => {
    i.addEventListener("click", () => {
      const r = i.dataset.segmentName;
      r && t.selectSegment(r);
    });
  }), (n = e.querySelector("[data-action='add-segment']")) == null || n.addEventListener("click", async () => {
    const i = await new Promise((r) => {
      new Dialog({
        title: "Add Segment",
        content: '<label style="font-size:0.82rem">Segment name:<input type="text" id="seg-name" value="" style="width:100%;margin-top:0.3rem" /></label>',
        buttons: {
          ok: {
            label: "Add",
            callback: /* @__PURE__ */ l((o) => {
              var s;
              return r((s = o.find("#seg-name").val()) == null ? void 0 : s.trim());
            }, "callback")
          },
          cancel: { label: "Cancel", callback: /* @__PURE__ */ l(() => r(null), "callback") }
        },
        default: "ok",
        close: /* @__PURE__ */ l(() => r(null), "close")
      }).render(!0);
    });
    i && t.addSegment(i);
  }), e.querySelectorAll("[data-action='remove-segment']").forEach((i) => {
    i.addEventListener("click", () => {
      const r = i.dataset.segmentName;
      r && t.removeSegment(r);
    });
  }), e.querySelectorAll("[data-action='rename-segment']").forEach((i) => {
    i.addEventListener("click", async () => {
      const r = i.dataset.segmentName;
      if (!r) return;
      const o = await new Promise((s) => {
        new Dialog({
          title: "Rename Segment",
          content: `<label style="font-size:0.82rem">New name:<input type="text" id="seg-name" value="${r}" style="width:100%;margin-top:0.3rem" /></label>`,
          buttons: {
            ok: {
              label: "Rename",
              callback: /* @__PURE__ */ l((a) => {
                var c;
                return s((c = a.find("#seg-name").val()) == null ? void 0 : c.trim());
              }, "callback")
            },
            cancel: { label: "Cancel", callback: /* @__PURE__ */ l(() => s(null), "callback") }
          },
          default: "ok",
          close: /* @__PURE__ */ l(() => s(null), "close")
        }).render(!0);
      });
      o && o !== r && t.renameSegment(r, o);
    });
  });
}
l(vM, "bindSegmentGraphEvents");
function SM(e, t) {
  var n, i, r, o, s, a, c;
  (n = e.querySelector("[data-action='change-gate-event']")) == null || n.addEventListener("change", (u) => {
    var f;
    const d = u.target.value;
    if (!d)
      t.setSegmentGate(null);
    else {
      const h = ((f = t.state.activeSegment) == null ? void 0 : f.gate) ?? {};
      t.setSegmentGate({ ...h, event: d });
    }
  }), (i = e.querySelector("[data-action='change-gate-target']")) == null || i.addEventListener("change", (u) => {
    var f;
    const d = (f = t.state.activeSegment) == null ? void 0 : f.gate;
    d && t.setSegmentGate({ ...d, target: u.target.value || void 0 });
  }), (r = e.querySelector("[data-action='pick-gate-target']")) == null || r.addEventListener("click", async () => {
    var f;
    const u = (f = t.state.activeSegment) == null ? void 0 : f.gate;
    if (!u) return;
    const { enterPickMode: d } = await Promise.resolve().then(() => gS);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ l((h) => {
        var p, v;
        const m = (v = (p = h.flags) == null ? void 0 : p.tagger) == null ? void 0 : v.tags, g = m != null && m.length ? `tag:${m[0]}` : `id:${h.id}`;
        t.setSegmentGate({ ...u, target: g });
      }, "onPick")
    });
  });
  for (const [u, d] of [["change-gate-anim-idle", "idle"], ["change-gate-anim-hover", "hover"], ["change-gate-anim-dim", "dim"]])
    (o = e.querySelector(`[data-action='${u}']`)) == null || o.addEventListener("change", (f) => {
      var b;
      const h = (b = t.state.activeSegment) == null ? void 0 : b.gate;
      if (!h) return;
      const m = f.target.value.trim(), g = m ? m.split(",").map((w) => w.trim()).filter(Boolean) : void 0, p = { ...h.animation ?? {} };
      g != null && g.length ? p[d] = g.length === 1 ? g[0] : g : delete p[d];
      const v = { ...h, animation: Object.keys(p).length ? p : void 0 };
      v.animation || delete v.animation, t.setSegmentGate(v);
    });
  (s = e.querySelector("[data-action='change-segment-next']")) == null || s.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (a = e.querySelector("[data-action='edit-segment-setup']")) == null || a.addEventListener("click", () => {
    Ys("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Ys("landing", { state: t.state, mutate: t.mutate });
  });
}
l(SM, "bindSegmentDetailEvents");
function wM(e, t) {
  e instanceof HTMLElement && (JO(e, t), XO(e, t), vM(e, t), QO(e, t), ZO(e, t), pM(e, t), yM(e, t), bM(e, t), SM(e, t));
}
l(wM, "bindCinematicEditorEvents");
const EM = Object.freeze([
  "toolbar",
  "cinematic-bar",
  "segment-graph",
  "segment-detail-bar",
  "swimlane",
  "insert-menu",
  "detail-panel",
  "detail-header",
  "detail-sound",
  "detail-stop-sound",
  "detail-emit",
  "detail-parallel",
  "detail-step",
  "footer"
]), TM = Object.freeze(
  EM.map((e) => `modules/${x}/templates/cinematic-editor/${e}.html`)
);
let Um = null;
async function CM(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (Um ?? (Um = t(TM)), await Um);
}
l(CM, "ensureCinematicEditorPartialsLoaded");
const LM = P("cinematic.editor");
var Wh, Ct, J, ut, pn, Lt, Yt, be, tr, ri, oi, nr, z, ob, sb, ab, lb, fu, mu, cb, hu, ub, db, fb, mb, hb;
const nt = class nt extends He(Be) {
  constructor(n = {}) {
    super(n);
    O(this, z);
    O(this, Ct, null);
    O(this, J, null);
    O(this, ut, null);
    O(this, pn, /* @__PURE__ */ new Set());
    O(this, Lt, !1);
    O(this, Yt, new lu(50));
    O(this, be, new cu({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ l((n) => {
        const i = NO(y(this, J), n);
        i.applied && (k(this, J, i.state), k(this, Lt, !0));
      }, "onFlush")
    }));
    O(this, tr, null);
    O(this, ri, null);
    O(this, oi, null);
    O(this, nr, null);
    k(this, Ct, n.scene ?? canvas.scene ?? null), k(this, J, gi.fromScene(y(this, Ct))), k(this, tr, new au({
      target: document,
      onUndo: /* @__PURE__ */ l(() => N(this, z, fu).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ l(() => N(this, z, mu).call(this), "onRedo")
    })), k(this, ri, new su({
      getRoot: /* @__PURE__ */ l(() => this.element, "getRoot")
    })), k(this, oi, new iu({
      getRoot: /* @__PURE__ */ l(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ l(() => y(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ l((i) => {
        k(this, J, y(this, J).switchSegment(i)), k(this, ut, null), y(this, pn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), k(this, nr, new ou({
      getApi: /* @__PURE__ */ l(() => {
        var i, r;
        return (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ l((i) => N(this, z, hb).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await CM(), YO({
      scene: y(this, Ct),
      state: y(this, J),
      selectedPath: y(this, ut),
      expandedTweens: y(this, pn),
      dirty: y(this, Lt),
      canUndo: y(this, z, ab),
      canRedo: y(this, z, lb),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), wM(this.element, N(this, z, ob).call(this)), y(this, nr).bind(), y(this, oi).restoreAfterRender(), y(this, tr).bind();
  }
  async close(n = {}) {
    if ((await lA({
      dirty: y(this, Lt),
      force: n.force,
      flushPending: /* @__PURE__ */ l(() => {
        y(this, be).hasPending && y(this, be).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ l(() => N(this, z, hu).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return y(this, be).dispose(), y(this, tr).dispose(), y(this, nr).dispose(), y(this, oi).dispose(), super._onClose(n);
  }
};
Ct = new WeakMap(), J = new WeakMap(), ut = new WeakMap(), pn = new WeakMap(), Lt = new WeakMap(), Yt = new WeakMap(), be = new WeakMap(), tr = new WeakMap(), ri = new WeakMap(), oi = new WeakMap(), nr = new WeakMap(), z = new WeakSet(), ob = /* @__PURE__ */ l(function() {
  return MO({
    getState: /* @__PURE__ */ l(() => y(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ l(() => y(this, ut), "getSelectedPath"),
    getScene: /* @__PURE__ */ l(() => y(this, Ct), "getScene"),
    getExpandedTweens: /* @__PURE__ */ l(() => y(this, pn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ l(() => y(this, ri).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ l((n) => N(this, z, sb).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ l((n) => {
      k(this, ut, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ l(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ l((n) => {
      y(this, be).hasPending && y(this, be).flush(), k(this, J, y(this, J).switchCinematic(n)), k(this, ut, null), y(this, pn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ l((n) => {
      y(this, be).hasPending && y(this, be).flush(), k(this, J, y(this, J).switchSegment(n)), k(this, ut, null), y(this, pn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ l((n, i) => N(this, z, cb).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ l(() => {
      y(this, be).hasPending && y(this, be).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ l(() => {
      y(this, be).cancelTimer(), y(this, be).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ l((n, i, r) => y(this, ri).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ l(() => y(this, ri).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ l(() => N(this, z, hu).call(this), "save"),
    play: /* @__PURE__ */ l(() => N(this, z, ub).call(this), "play"),
    resetTracking: /* @__PURE__ */ l(() => N(this, z, db).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ l(() => N(this, z, fb).call(this), "exportJSON"),
    validate: /* @__PURE__ */ l(() => N(this, z, mb).call(this), "validate"),
    undo: /* @__PURE__ */ l(() => N(this, z, fu).call(this), "undo"),
    redo: /* @__PURE__ */ l(() => N(this, z, mu).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
sb = /* @__PURE__ */ l(function(n) {
  y(this, Yt).record(y(this, J)), k(this, J, n(y(this, J))), k(this, Lt, !0), this.render({ force: !0 });
}, "#mutate"), ab = /* @__PURE__ */ l(function() {
  return y(this, Yt).canUndo;
}, "#canUndo"), lb = /* @__PURE__ */ l(function() {
  return y(this, Yt).canRedo;
}, "#canRedo"), fu = /* @__PURE__ */ l(function() {
  const n = y(this, Yt).undo(y(this, J));
  n && (k(this, J, n), k(this, Lt, !0), this.render({ force: !0 }));
}, "#undo"), mu = /* @__PURE__ */ l(function() {
  const n = y(this, Yt).redo();
  n && (k(this, J, n), k(this, Lt, !0), this.render({ force: !0 }));
}, "#redo"), cb = /* @__PURE__ */ l(function(n, i) {
  y(this, ut) != null && y(this, be).queue({ entryPath: y(this, ut), tweenIndex: n, patch: i });
}, "#queueTweenChange"), hu = /* @__PURE__ */ l(async function() {
  var i, r;
  const n = await uA({
    scene: y(this, Ct),
    state: y(this, J),
    loadState: /* @__PURE__ */ l((o, s) => gi.fromScene(o, s), "loadState"),
    flushPending: /* @__PURE__ */ l(() => {
      y(this, be).hasPending && y(this, be).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (k(this, J, n.state), k(this, Lt, n.dirty), n.resetHistory && y(this, Yt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), ub = /* @__PURE__ */ l(async function() {
  var n, i, r;
  await dA({
    sceneId: (n = y(this, Ct)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), db = /* @__PURE__ */ l(async function() {
  var n, i, r;
  await fA({
    sceneId: (n = y(this, Ct)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), fb = /* @__PURE__ */ l(async function() {
  await mA({
    data: y(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), mb = /* @__PURE__ */ l(function() {
  sA({
    data: y(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
hb = /* @__PURE__ */ l(function(n) {
  LM.debug("Playback event.", { type: n.type, event: n }), y(this, oi).handleEvent(n);
}, "#onPlaybackEvent"), l(nt, "CinematicEditorApplication"), j(nt, "APP_ID", `${x}-cinematic-editor`), j(nt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(nt, nt, "DEFAULT_OPTIONS"),
  {
    id: nt.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Wh = te(nt, nt, "DEFAULT_OPTIONS")) == null ? void 0 : Wh.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
    ),
    tag: "section",
    window: {
      title: "Cinematic Editor",
      icon: "fa-solid fa-film",
      resizable: !0
    },
    position: {
      width: 1100,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(nt, "PARTS", {
  content: {
    template: `modules/${x}/templates/cinematic-editor.html`
  }
});
let du = nt;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
l(Q, "getAnimationTarget");
const gb = /* @__PURE__ */ new Map();
function ne(e, t) {
  gb.set(e, t);
}
l(ne, "registerBehaviour");
function Ld(e) {
  return gb.get(e);
}
l(Ld, "getBehaviour");
ne("pulse", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.minAlpha ?? 0.6, r = t.maxAlpha ?? 1, o = t.speed ?? 0.05, s = n.alpha;
  let a = Math.PI / 2;
  return {
    update(c) {
      a += c * o;
      const u = (Math.sin(a) + 1) / 2;
      n.alpha = i + (r - i) * u;
    },
    detach() {
      n.alpha = s;
    }
  };
});
ne("none", () => ({ update() {
}, detach() {
} }));
ne("scale", (e, t = {}, n) => {
  var w, S, E, I, T, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = qe(t.easing ?? "easeOutCubic"), a = i.scale.x, c = i.scale.y, u = a * r, d = c * r, h = !(!!e.mesh || ((w = i.pivot) == null ? void 0 : w.x) || ((S = i.pivot) == null ? void 0 : S.y)), m = h ? (((I = (E = e.document) == null ? void 0 : E.shape) == null ? void 0 : I.width) ?? 0) / 2 : 0, g = h ? (((L = (T = e.document) == null ? void 0 : T.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, p = (n == null ? void 0 : n.x) ?? i.position.x, v = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(A) {
      if (b >= o) return;
      b += A;
      const M = Math.min(b / o, 1), _ = s(M), D = a + (u - a) * _, F = c + (d - c) * _;
      i.scale.x = D, i.scale.y = F, h && (i.position.x = p - m * (D - a), i.position.y = v - g * (F - c));
    },
    detach() {
      i.scale.x = a, i.scale.y = c, h && (i.position.x = p, i.position.y = v);
    }
  };
});
ne("wobble", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.15, r = t.angle ?? 2.5, o = n.angle;
  let s = 0;
  return {
    update(a) {
      s += a, n.angle = o + Math.sin(s * i) * r;
    },
    detach() {
      n.angle = o;
    }
  };
});
ne("spin", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.5, r = n.angle;
  let o = 0;
  return {
    update(s) {
      o += s, n.angle = r + o * i;
    },
    detach() {
      n.angle = r;
    }
  };
});
ne("breathe", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.factor ?? 1.03, r = t.speed ?? 0.02, o = n.scale.x, s = n.scale.y;
  let a = 0;
  return {
    update(c) {
      a += c;
      const u = Math.sin(a * r);
      n.scale.x = o * (1 + (i - 1) * u), n.scale.y = s * (1 + (i - 1) * u);
    },
    detach() {
      n.scale.x = o, n.scale.y = s;
    }
  };
});
ne("tiltFollow", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.maxAngle ?? 3, r = t.smoothing ?? 0.15, o = e.document, s = n.angle;
  let a = 0;
  return {
    update() {
      const c = canvas.mousePosition;
      if (!c) return;
      const u = Math.abs(o.width), d = o.x + u / 2, f = c.x - d, h = Math.max(-i, Math.min(i, f / (u / 2) * i));
      a += (h - a) * r, n.angle = s + a;
    },
    detach() {
      n.angle = s;
    }
  };
});
ne("float", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.04, r = t.amplitude ?? 3, o = n.position.y;
  let s = 0;
  return {
    update(a) {
      s += a, n.position.y = o + Math.sin(s * i) * r;
    },
    detach() {
      n.position.y = o;
    }
  };
});
ne("bounce", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.02, r = t.amplitude ?? 6, o = qe("easeOutBounce"), s = n.position.y;
  let a = 0;
  return {
    update(c) {
      a += c;
      const u = Math.abs(a * i % 2 - 1);
      n.position.y = s + o(u) * r;
    },
    detach() {
      n.position.y = s;
    }
  };
});
ne("slideReveal", (e, t = {}, n) => {
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  if (n) return { update() {
  }, detach() {
  } };
  const r = t.offsetX ?? 0, o = t.offsetY ?? 20, s = t.durationFrames ?? 20, a = qe(t.easing ?? "easeOutCubic"), c = t.delay ?? 0, u = i.position.x, d = i.position.y, f = i.alpha;
  i.position.x = u + r, i.position.y = d + o, i.alpha = 0;
  let h = -c;
  return {
    update(m) {
      if (h += m, h < 0) return;
      if (h >= s) {
        i.position.x = u, i.position.y = d, i.alpha = f;
        return;
      }
      const g = Math.min(h / s, 1), p = a(g);
      i.position.x = u + r * (1 - p), i.position.y = d + o * (1 - p), i.alpha = f * p;
    },
    detach() {
      i.position.x = u, i.position.y = d, i.alpha = f;
    }
  };
});
const IM = P("cinematic.sprite-visual-behaviours");
function kM(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ l((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), a = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - a;
    i = s(c, a, e + 1 / 3), r = s(c, a, e), o = s(c, a, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
l(kM, "hslToInt");
ne("glow", (e, t = {}) => {
  var p, v;
  const n = Q(e);
  if (!((p = n == null ? void 0 : n.texture) != null && p.baseTexture)) return { update() {
  }, detach() {
  } };
  const i = e.document, r = t.color ?? 4513279, o = t.alpha ?? 0.5, s = t.blur ?? 8, a = t.pulseSpeed ?? 0.03, c = Math.abs(i.width), u = Math.abs(i.height), d = PIXI.Sprite.from(n.texture);
  d.anchor.set(0.5, 0.5), d.scale.set(n.scale.x, n.scale.y), d.position.set(c / 2, u / 2), d.angle = i.rotation ?? 0, d.alpha = o, d.tint = r;
  const f = PIXI.BlurFilter ?? ((v = PIXI.filters) == null ? void 0 : v.BlurFilter), h = new f(s);
  d.filters = [h], e.addChildAt(d, 0);
  const m = n.angle;
  let g = 0;
  return {
    update(b) {
      g += b;
      const w = (Math.sin(g * a) + 1) / 2;
      d.visible = n.visible !== !1, d.alpha = o * (0.5 + 0.5 * w) * (n.alpha ?? 1), d.scale.set(n.scale.x, n.scale.y), d.angle = (i.rotation ?? 0) + (n.angle - m);
    },
    detach() {
      d.parent && d.parent.removeChild(d), d.destroy({ children: !0 });
    }
  };
});
ne("colorCycle", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 5e-3, r = t.saturation ?? 0.6, o = t.lightness ?? 0.6, s = n.tint;
  let a = 0;
  return {
    update(c) {
      a = (a + c * i) % 1, n.tint = kM(a, r, o);
    },
    detach() {
      n.tint = s;
    }
  };
});
ne("shadowLift", (e, t = {}) => {
  var m, g, p;
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = PIXI.DropShadowFilter ?? ((m = PIXI.filters) == null ? void 0 : m.DropShadowFilter) ?? ((p = (g = globalThis.PIXI) == null ? void 0 : g.filters) == null ? void 0 : p.DropShadowFilter);
  if (!i)
    return IM.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
    }, detach() {
    } };
  const r = t.offsetY ?? 6, o = t.blur ?? 6, s = t.alpha ?? 0.35, a = t.color ?? 0, c = t.durationFrames ?? 12, u = qe(t.easing ?? "easeOutCubic"), d = new i();
  d.blur = o, d.alpha = 0, d.color = a, d.quality = 3, d.distance = 0, d.rotation = 90;
  const f = n.filters ? [...n.filters] : [];
  n.filters = [...f, d];
  let h = 0;
  return {
    update(v) {
      if (h < c) {
        h += v;
        const b = Math.min(h / c, 1), w = u(b);
        d.distance = r * w, d.alpha = s * w;
      }
    },
    detach() {
      n.filters && (n.filters = n.filters.filter((v) => v !== d), n.filters.length === 0 && (n.filters = null)), d.destroy();
    }
  };
});
ne("borderTrace", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), a = t.speed ?? 1.5, c = t.length ?? 60, u = t.color ?? 4513279, d = t.alpha ?? 0.8, f = t.lineWidth ?? 2, h = new PIXI.Graphics();
  h.alpha = d, h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2), e.addChildAt(h, 0);
  const m = n.scale.x, g = n.scale.y, p = n.angle;
  let v = 0;
  function b(w) {
    return w = (w % s + s) % s, w < r ? { x: w, y: 0 } : (w -= r, w < o ? { x: r, y: w } : (w -= o, w < r ? { x: r - w, y: o } : (w -= r, { x: 0, y: o - w })));
  }
  return l(b, "perimeterPoint"), {
    update(w) {
      v = (v + w * a) % s, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - p, h.clear(), h.lineStyle(f, u, 1);
      const S = 16, E = c / S, I = b(v);
      h.moveTo(I.x, I.y);
      for (let T = 1; T <= S; T++) {
        const L = b(v + T * E);
        h.lineTo(L.x, L.y);
      }
    },
    detach() {
      h.parent && h.parent.removeChild(h), h.destroy({ children: !0 });
    }
  };
});
ne("shimmer", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.speed ?? 1, a = t.bandWidth ?? 40, c = t.alpha ?? 0.15, u = t.pause ?? 120, d = r + o + a, f = d + u * s, h = new PIXI.Container();
  h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2);
  const m = new PIXI.Graphics();
  m.alpha = c;
  const g = new PIXI.Graphics();
  g.beginFill(16777215), g.drawRect(0, 0, r, o), g.endFill(), h.addChild(g), m.mask = g, h.addChild(m), e.addChild(h);
  const p = n.scale.x, v = n.scale.y, b = n.angle;
  let w = 0;
  return {
    update(S) {
      if (w = (w + S * s) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / p, n.scale.y / v), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), w < d) {
        const E = w - a;
        m.beginFill(16777215, 1), m.moveTo(E, 0), m.lineTo(E + a, 0), m.lineTo(E + a - o, o), m.lineTo(E - o, o), m.closePath(), m.endFill();
      }
    },
    detach() {
      m.mask = null, h.parent && h.parent.removeChild(h), h.destroy({ children: !0 });
    }
  };
});
ne("embers", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.count ?? 12, a = t.speed ?? 0.5, c = t.color ?? 16737792, u = t.alpha ?? 0.6, d = t.size ?? 2, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics();
  f.addChild(h), e.addChild(f);
  const m = n.scale.x, g = n.scale.y, p = n.angle, v = [];
  function b() {
    const w = Math.random();
    let S, E;
    return w < 0.7 ? (S = Math.random() * r, E = o) : w < 0.85 ? (S = 0, E = o * 0.5 + Math.random() * o * 0.5) : (S = r, E = o * 0.5 + Math.random() * o * 0.5), {
      x: S,
      y: E,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -a * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return l(b, "spawnParticle"), {
    update(w) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - p, v.length < s && v.push(b());
      for (let S = v.length - 1; S >= 0; S--) {
        const E = v[S];
        if (E.life += w, E.life >= E.maxLife) {
          v.splice(S, 1);
          continue;
        }
        E.x += E.vx * w, E.y += E.vy * w, E.vx += (Math.random() - 0.5) * 0.05 * w;
      }
      h.clear();
      for (const S of v) {
        const E = 1 - S.life / S.maxLife;
        h.beginFill(c, u * E * (n.alpha ?? 1)), h.drawCircle(S.x, S.y, S.size), h.endFill();
      }
    },
    detach() {
      f.parent && f.parent.removeChild(f), f.destroy({ children: !0 });
    }
  };
});
ne("ripple", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.maxRadius ?? Math.sqrt(r * r + o * o) / 2, a = t.rings ?? 3, c = t.interval ?? 30, u = t.speed ?? 1.5, d = t.color ?? 4513279, f = t.alpha ?? 0.4, h = t.lineWidth ?? 1.5, m = new PIXI.Container();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2);
  const g = new PIXI.Graphics();
  m.addChild(g), e.addChild(m);
  const p = n.scale.x, v = n.scale.y, b = n.angle, w = [];
  let S = 0, E = 0;
  return {
    update(I) {
      S += I, m.visible = n.visible !== !1, m.scale.set(n.scale.x / p, n.scale.y / v), m.angle = n.angle - b, S >= E && w.length < a && (w.push({ radius: 0, alpha: f }), E = S + c);
      for (let A = w.length - 1; A >= 0; A--) {
        const M = w[A];
        M.radius += u * I, M.alpha = f * (1 - M.radius / s), M.radius >= s && w.splice(A, 1);
      }
      g.clear();
      const T = r / 2, L = o / 2;
      for (const A of w)
        g.lineStyle(h, d, A.alpha * (n.alpha ?? 1)), g.drawCircle(T, L, A.radius);
    },
    detach() {
      m.parent && m.parent.removeChild(m), m.destroy({ children: !0 });
    }
  };
});
ne("runeGlow", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), a = t.dots ?? 3, c = t.speed ?? 1.2, u = t.color ?? 4513279, d = t.color2 ?? 8930559, f = t.radius ?? 3, h = t.alpha ?? 0.7, m = new PIXI.Graphics();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2), e.addChildAt(m, 0);
  const g = n.scale.x, p = n.scale.y, v = n.angle, b = [];
  for (let E = 0; E < a; E++)
    b.push({
      phase: E / a * s,
      speedMul: 0.7 + Math.random() * 0.6,
      color: E % 2 === 0 ? u : d
    });
  function w(E) {
    return E = (E % s + s) % s, E < r ? { x: E, y: 0 } : (E -= r, E < o ? { x: r, y: E } : (E -= o, E < r ? { x: r - E, y: o } : (E -= r, { x: 0, y: o - E })));
  }
  l(w, "perimeterPoint");
  let S = 0;
  return {
    update(E) {
      S += E, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / p), m.angle = n.angle - v, m.clear();
      for (const I of b) {
        const T = w(I.phase + S * c * I.speedMul);
        m.beginFill(I.color, 1), m.drawCircle(T.x, T.y, f), m.endFill();
      }
    },
    detach() {
      m.parent && m.parent.removeChild(m), m.destroy({ children: !0 });
    }
  };
});
ne("frostEdge", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.segments ?? 20, a = t.maxLength ?? 15, c = t.color ?? 11197951, u = t.alpha ?? 0.5, d = t.growSpeed ?? 0.02, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics(), m = new PIXI.Graphics();
  m.beginFill(16777215), m.drawRect(0, 0, r, o), m.endFill(), f.addChild(m), h.mask = m, f.addChild(h), e.addChild(f);
  const g = n.scale.x, p = n.scale.y, v = n.angle, b = [];
  for (let E = 0; E < s; E++) {
    const I = Math.floor(Math.random() * 4);
    let T, L, A;
    switch (I) {
      case 0:
        T = Math.random() * r, L = 0, A = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        T = r, L = Math.random() * o, A = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        T = Math.random() * r, L = o, A = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        T = 0, L = Math.random() * o, A = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: T, sy: L, angle: A, targetLength: a * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let w = !1, S = 0;
  return {
    update(E) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / p), f.angle = n.angle - v, w)
        S += E * 0.03;
      else {
        w = !0;
        for (const T of b)
          T.grown || (T.currentLength += (T.targetLength - T.currentLength) * d * E, T.currentLength >= T.targetLength * 0.99 ? (T.currentLength = T.targetLength, T.grown = !0) : w = !1);
      }
      const I = w ? u * (0.7 + 0.3 * Math.sin(S)) : u;
      h.clear(), h.lineStyle(1.5, c, I * (n.alpha ?? 1));
      for (const T of b)
        T.currentLength <= 0 || (h.moveTo(T.sx, T.sy), h.lineTo(T.sx + Math.cos(T.angle) * T.currentLength, T.sy + Math.sin(T.angle) * T.currentLength));
    },
    detach() {
      h.mask = null, f.parent && f.parent.removeChild(f), f.destroy({ children: !0 });
    }
  };
});
ne("tween-prop", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.attribute ?? "alpha", r = t.from ?? 0.85, o = t.to ?? 1, s = t.period ?? 1500, a = qe(t.easing ?? "easeInOutCosine"), u = { alpha: "alpha", rotation: "angle" }[i] ?? i, d = n[u];
  let f = 0;
  return {
    update(h) {
      f += h;
      const m = s / 16.667, g = Math.abs(f / m % 2 - 1), p = a(g);
      n[u] = r + (o - r) * p;
    },
    detach() {
      n[u] = d;
    }
  };
});
ne("tween-tint", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", s = t.period ?? 3e3, a = qe(t.easing ?? "easeInOutCosine"), c = fd(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const p = s / 16.667, v = Math.abs(m / p % 2 - 1), b = a(v), w = c(d, f, b);
      n.tint = u.from(w).valueOf();
    },
    detach() {
      n.tint = h;
    }
  };
});
ne("tween-scale", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.fromScale ?? 0.95, r = t.toScale ?? 1.05, o = t.period ?? 2e3, s = qe(t.easing ?? "easeInOutCosine"), a = n.scale.x, c = n.scale.y;
  let u = 0;
  return {
    update(d) {
      u += d;
      const f = o / 16.667, h = Math.abs(u / f % 2 - 1), m = s(h), g = i + (r - i) * m;
      n.scale.set(a * g, c * g);
    },
    detach() {
      n.scale.set(a, c);
    }
  };
});
const Or = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function is(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
l(is, "normalizeBehaviourList");
function AM(e) {
  return e ? {
    always: is(e.always, Or.always),
    idle: is(e.idle, Or.idle),
    hover: is(e.hover, Or.hover),
    dim: is(e.dim, Or.dim)
  } : { ...Or };
}
l(AM, "normalizeConfig");
function pb(e) {
  return e ? {
    x: e.position.x,
    y: e.position.y,
    scaleX: e.scale.x,
    scaleY: e.scale.y,
    angle: e.angle,
    alpha: e.alpha,
    tint: e.tint
  } : null;
}
l(pb, "captureAnimationTargetState");
function OM(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
l(OM, "restoreAnimationTargetState");
function MM(e) {
  return 1 - (1 - e) ** 3;
}
l(MM, "easeOutCubic");
function NM(e, t, n) {
  if (!e || !t) return;
  const i = MM(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
l(NM, "blendAnimationTargetState");
function xM(e) {
  const t = Q(e);
  return {
    blendFrom: pb(t),
    blendElapsed: 0
  };
}
l(xM, "captureTileAnimationBlendStart");
function _M({
  placeable: e,
  blendFrom: t,
  blendElapsed: n,
  dt: i,
  blendFrames: r,
  logger: o = console
}) {
  var u, d;
  if (!t) return { blendFrom: t, blendElapsed: n };
  const s = n + i, a = Math.min(s / r, 1);
  if (a >= 1) {
    const f = ((u = e.document) == null ? void 0 : u.id) ?? "?";
    return (d = o.log) == null || d.call(o, `%c[TileAnimator ${f}] blend complete`, "color: #88FF88"), { blendFrom: null, blendElapsed: s };
  }
  const c = Q(e);
  return c ? ($M({ placeable: e, mesh: c, blendFrom: t, blendElapsed: s, dt: i, t: a, logger: o }), NM(c, t, a), PM({ mesh: c, blendElapsed: s, dt: i, logger: o }), { blendFrom: t, blendElapsed: s }) : { blendFrom: t, blendElapsed: s };
}
l(_M, "applyTileAnimationBlendFrame");
function $M({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: s }) {
  var d, f;
  if (i > r * 3) return;
  const a = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = s.log) == null || f.call(
    s,
    `  [blend ${a} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
l($M, "logBlendFrame");
function PM({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
l(PM, "logBlendResult");
function gu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
l(gu, "resolveAnimationStateEntries");
function fr(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
l(fr, "getBehaviourEntryName");
function yb(e) {
  return typeof e == "string" ? void 0 : e;
}
l(yb, "getBehaviourEntryOptions");
function Wm({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = Ld,
  logger: o = console
}) {
  var a;
  const s = [];
  for (const c of e ?? []) {
    const u = fr(c), d = yb(c), f = r(u);
    if (!f) {
      (a = o.warn) == null || a.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    s.push(f(t, d, n));
  }
  return s;
}
l(Wm, "createBehaviourInstances");
function DM(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = fr(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
l(DM, "mapBehaviourInstancesByName");
function FM(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = fr(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
l(FM, "collectReusableBehaviourNames");
function RM({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: s,
  restoreCanonical: a,
  logger: c = console,
  getBehaviourFn: u = Ld
}) {
  var b, w, S;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = gu(t, n), m = gu(t, i), g = DM(h, r), p = FM(m, g);
  qM({
    logger: c,
    tileId: d,
    currentState: n,
    nextState: i,
    oldEntries: h,
    newEntries: m,
    mesh: f,
    canonicalState: o
  }), (w = c.log) == null || w.call(
    c,
    `  reused: [${[...p].join(", ")}]  detaching: [${[...g.keys()].filter((E) => !p.has(E)).join(", ")}]`
  ), s(), BM({ oldByName: g, reusable: p, mesh: f, logger: c }), a(), f && ((S = c.log) == null || S.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const v = HM({
    newEntries: m,
    oldByName: g,
    reusable: p,
    placeable: e,
    canonicalState: o,
    mesh: f,
    logger: c,
    getBehaviourFn: u
  });
  return {
    currentState: i,
    activeBehaviours: v
  };
}
l(RM, "transitionTileAnimationState");
function BM({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, s] of e)
    t.has(o) || (s.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
l(BM, "detachStaleBehaviours");
function HM({
  newEntries: e,
  oldByName: t,
  reusable: n,
  placeable: i,
  canonicalState: r,
  mesh: o,
  logger: s,
  getBehaviourFn: a
}) {
  var u, d, f;
  const c = [];
  for (const h of e) {
    const m = fr(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = s.log) == null || u.call(s, `  → reuse "${m}"`);
      continue;
    }
    const g = yb(h), p = a(m);
    if (!p) {
      (d = s.warn) == null || d.call(s, `TileAnimator: unknown behaviour "${m}"`);
      continue;
    }
    c.push(p(i, g, r)), o && ((f = s.log) == null || f.call(
      s,
      `  → create "${m}" — mesh after factory: scale=(${o.scale.x.toFixed(4)}, ${o.scale.y.toFixed(4)}) alpha=${o.alpha.toFixed(4)} pos=(${o.position.x.toFixed(2)}, ${o.position.y.toFixed(2)})`
    ));
  }
  return c;
}
l(HM, "buildNextActiveBehaviours");
function qM({
  logger: e,
  tileId: t,
  currentState: n,
  nextState: i,
  oldEntries: r,
  newEntries: o,
  mesh: s,
  canonicalState: a
}) {
  var d, f, h, m;
  const c = r.map((g) => fr(g)), u = o.map((g) => fr(g));
  (d = e.log) == null || d.call(
    e,
    `%c[TileAnimator ${t}] setState: ${n} → ${i}`,
    "color: #44DDFF; font-weight: bold"
  ), (f = e.log) == null || f.call(e, `  old behaviours: [${c.join(", ")}]  →  new: [${u.join(", ")}]`), s && ((h = e.log) == null || h.call(
    e,
    `  mesh BEFORE detach: pos=(${s.position.x.toFixed(2)}, ${s.position.y.toFixed(2)}) scale=(${s.scale.x.toFixed(4)}, ${s.scale.y.toFixed(4)}) alpha=${s.alpha.toFixed(4)} angle=${s.angle.toFixed(2)}`
  )), a && ((m = e.log) == null || m.call(
    e,
    `  canonical: pos=(${a.x.toFixed(2)}, ${a.y.toFixed(2)}) scale=(${a.scaleX.toFixed(4)}, ${a.scaleY.toFixed(4)}) alpha=${a.alpha.toFixed(4)} angle=${a.angle.toFixed(2)}`
  ));
}
l(qM, "logTransitionStart");
const jM = P("cinematic.tile-animator");
var Te, si, Ke, It, yn, bn, Jt, kt, ir, ce, bb, Ts, vb, Sb, wb, Eb, Tb, Cb;
const Br = class Br {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    O(this, ce);
    O(this, Te);
    O(this, si);
    O(this, Ke, null);
    O(this, It, []);
    O(this, yn, []);
    O(this, bn, null);
    O(this, Jt, null);
    O(this, kt, null);
    O(this, ir, 0);
    k(this, Te, t), k(this, si, AM(n));
  }
  /** Current animation state name. */
  get state() {
    return y(this, Ke);
  }
  /**
   * Start animating in the given state.
   * @param {string} [state="idle"]
   */
  start(t = "idle") {
    k(this, Ke, t), k(this, bn, (n) => {
      if (y(this, Te).destroyed || !y(this, Te).transform) {
        this.detach();
        return;
      }
      if (!y(this, Jt)) {
        if (N(this, ce, bb).call(this), !y(this, Jt)) return;
        N(this, ce, Tb).call(this), N(this, ce, wb).call(this, y(this, Ke));
        return;
      }
      y(this, kt) && N(this, ce, Ts).call(this);
      for (const i of y(this, yn)) i.update(n);
      for (const i of y(this, It)) i.update(n);
      N(this, ce, Sb).call(this, n);
    }), canvas.app.ticker.add(y(this, bn));
  }
  /**
   * Transition to a new state. Behaviours shared between old and new state
   * (matched by name) are kept alive — only the diff is detached/attached.
   * Mesh is restored to canonical before constructing new behaviours so they
   * always capture clean "original" values (no drift). A short blend smooths
   * the visual transition so the canonical restore isn't visible.
   * No-op if already in the requested state.
   * @param {string} state
   */
  setState(t) {
    if (t === y(this, Ke)) return;
    if (!y(this, Jt)) {
      k(this, Ke, t);
      return;
    }
    const n = RM({
      placeable: y(this, Te),
      config: y(this, si),
      currentState: y(this, Ke),
      nextState: t,
      activeBehaviours: y(this, It),
      canonicalState: y(this, Jt),
      captureBlendStart: /* @__PURE__ */ l(() => N(this, ce, vb).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ l(() => N(this, ce, Ts).call(this), "restoreCanonical")
    });
    if (y(this, kt)) {
      const i = y(this, kt);
      jM.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    k(this, Ke, n.currentState), k(this, It, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    y(this, Te).destroyed || !y(this, Te).transform ? (k(this, It, []), k(this, yn, [])) : (N(this, ce, Eb).call(this), N(this, ce, Cb).call(this), N(this, ce, Ts).call(this)), k(this, kt, null), k(this, Ke, null), y(this, bn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(y(this, bn)), k(this, bn, null));
  }
};
Te = new WeakMap(), si = new WeakMap(), Ke = new WeakMap(), It = new WeakMap(), yn = new WeakMap(), bn = new WeakMap(), Jt = new WeakMap(), kt = new WeakMap(), ir = new WeakMap(), ce = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
bb = /* @__PURE__ */ l(function() {
  const t = Q(y(this, Te));
  k(this, Jt, pb(t));
}, "#captureCanonical"), Ts = /* @__PURE__ */ l(function() {
  const t = Q(y(this, Te));
  OM(t, y(this, Jt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
vb = /* @__PURE__ */ l(function() {
  const { blendFrom: t, blendElapsed: n } = xM(y(this, Te));
  k(this, kt, t), k(this, ir, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
Sb = /* @__PURE__ */ l(function(t) {
  const n = _M({
    placeable: y(this, Te),
    blendFrom: y(this, kt),
    blendElapsed: y(this, ir),
    dt: t,
    blendFrames: Br.BLEND_FRAMES
  });
  k(this, kt, n.blendFrom), k(this, ir, n.blendElapsed);
}, "#applyBlend"), wb = /* @__PURE__ */ l(function(t) {
  k(this, Ke, t), y(this, It).push(
    ...Wm({
      entries: gu(y(this, si), t),
      placeable: y(this, Te)
    })
  );
}, "#attachBehaviours"), Eb = /* @__PURE__ */ l(function() {
  for (const t of y(this, It)) t.detach();
  k(this, It, []);
}, "#detachBehaviours"), Tb = /* @__PURE__ */ l(function() {
  y(this, yn).push(
    ...Wm({
      entries: y(this, si).always ?? [],
      placeable: y(this, Te),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), Cb = /* @__PURE__ */ l(function() {
  for (const t of y(this, yn)) t.detach();
  k(this, yn, []);
}, "#detachAlwaysBehaviours"), l(Br, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
j(Br, "BLEND_FRAMES", 8);
let vi = Br;
const Lb = P("cinematic.dependency-waits");
function UM({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
l(UM, "waitForReady");
async function WM(e = 1e4, {
  gameRef: t = globalThis.game,
  uiRef: n = globalThis.ui,
  now: i = /* @__PURE__ */ l(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval,
  setTimeoutFn: s = setTimeout,
  clearTimeoutFn: a = clearTimeout
} = {}) {
  var u, d;
  const c = (d = (u = t.modules.get(x)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
  return c != null && c.Timeline ? c.Timeline : new Promise((f) => {
    const h = i(), m = s(() => {
      var p, v;
      (v = (p = n.notifications) == null ? void 0 : p.info) == null || v.call(p, `[${x}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var v, b, w, S;
      const p = (b = (v = t.modules.get(x)) == null ? void 0 : v.api) == null ? void 0 : b.tween;
      p != null && p.Timeline ? (o(g), a(m), f(p.Timeline)) : i() - h > e && (o(g), a(m), Lb.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (S = (w = n.notifications) == null ? void 0 : w.warn) == null || S.call(w, `[${x}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
l(WM, "waitForTweenAPI");
async function Ib(e = 5e3, {
  gameRef: t = globalThis.game,
  windowRef: n = globalThis.window,
  now: i = /* @__PURE__ */ l(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval
} = {}) {
  var s;
  return n.Tagger ?? ((s = t.modules.get("tagger")) == null ? void 0 : s.api) ? !0 : new Promise((a) => {
    const c = i(), u = r(() => {
      var d;
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), a(!0)) : i() - c > e && (o(u), Lb.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), a(!1));
    }, 200);
  });
}
l(Ib, "waitForTagger");
const Qt = P("cinematic.segments");
function kb(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
l(kb, "getSegmentOrder");
function VM(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const s of r) i.add(s);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
l(VM, "resolveSavedSegmentProgress");
function GM(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      ve(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Qt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
l(GM, "applyCinematicSetup");
function zM(e, t, n, i) {
  for (let r = 0; r < i; r++) {
    const o = n[r], s = e.segments[o];
    if (s.setup)
      try {
        ve(s.setup, t);
      } catch (a) {
        Qt.warn("Error applying setup for completed segment.", { segmentName: o, error: a });
      }
    if (s.landing)
      try {
        ve(s.landing, t);
      } catch (a) {
        Qt.warn("Error applying landing for completed segment.", { segmentName: o, error: a });
      }
  }
}
l(zM, "applyCompletedSegmentStates");
function KM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      ve(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Qt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
l(KM, "applySegmentSetup");
function YM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      ve(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Qt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
l(YM, "applySegmentLanding");
function Ab(e, t) {
  if (e.setup)
    try {
      ve(e.setup, t);
    } catch (i) {
      Qt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = kb(e);
  for (const i of n) {
    const r = e.segments[i];
    if (r.setup)
      try {
        ve(r.setup, t);
      } catch (o) {
        Qt.warn("Error applying setup for segment.", { segmentName: i, error: o });
      }
    if (r.landing)
      try {
        ve(r.landing, t);
      } catch (o) {
        Qt.warn("Error applying landing for segment.", { segmentName: i, error: o });
      }
  }
  if (e.landing)
    try {
      ve(e.landing, t);
    } catch (i) {
      Qt.warn("Error applying cinematic-level landing.", { error: i });
    }
  canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
}
l(Ab, "applyAllSegmentLandingStates");
const JM = "cinematic", Hl = 5, _e = P("cinematic.data-store");
function XM(e, t) {
  var n;
  if (e == null) return null;
  if (typeof e != "object" || Array.isArray(e))
    return _e.warn("Invalid cinematic data; expected object.", { label: t }), null;
  if (e.trigger !== void 0 && typeof e.trigger != "string")
    return _e.warn("Invalid cinematic trigger; expected string.", { label: t }), null;
  if (e.tracking !== void 0 && typeof e.tracking != "boolean")
    return _e.warn("Invalid cinematic tracking flag; expected boolean.", { label: t }), null;
  if (e.synchronized !== void 0 && typeof e.synchronized != "boolean")
    return _e.warn("Invalid cinematic synchronized flag; expected boolean.", { label: t }), null;
  if (e.segments) {
    if (typeof e.segments != "object" || Array.isArray(e.segments))
      return _e.warn("Invalid cinematic segments; expected object.", { label: t }), null;
    for (const [i, r] of Object.entries(e.segments)) {
      if (!r || typeof r != "object" || Array.isArray(r)) {
        _e.warn("Invalid cinematic segment; removing.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      if (r.timeline !== void 0 && !Array.isArray(r.timeline)) {
        _e.warn("Invalid cinematic segment timeline; removing segment.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      (n = r.timeline) != null && n.length && (r.timeline = r.timeline.filter((o, s) => !o || typeof o != "object" || Array.isArray(o) ? (_e.warn("Invalid cinematic timeline entry; removing.", { label: t, segment: i, index: s }), !1) : !0));
    }
    if (Object.keys(e.segments).length === 0)
      return _e.warn("No valid cinematic segments; ignoring entry.", { label: t }), null;
  }
  return e.timeline !== void 0 && !Array.isArray(e.timeline) ? (_e.warn("Invalid cinematic timeline; expected array.", { label: t }), null) : e;
}
l(XM, "validateSingleCinematic");
function QM(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
l(QM, "getSceneForCinematicData");
function gl(e) {
  const t = QM(e);
  let n = (t == null ? void 0 : t.getFlag(x, JM)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return _e.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = Sd(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = wd(r);
    n.version = Hl;
  }
  if (n.version > Hl)
    return _e.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: Hl
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return _e.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = XM(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
l(gl, "getCinematicData");
function ea(e, t = "default") {
  var i;
  const n = gl(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
l(ea, "getNamedCinematic");
function ZM(e) {
  const t = gl(e);
  return t ? Object.keys(t.cinematics) : [];
}
l(ZM, "listCinematicNames");
const eN = P("cinematic.progress");
function Id(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
l(Id, "progressFlagKey");
function tN(e, t, n, i) {
  game.user.setFlag(x, Id(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
l(tN, "saveSegmentProgress");
function Ob(e, t = "default") {
  game.user.unsetFlag(x, Id(e, t)).catch(() => {
  });
}
l(Ob, "clearProgress");
function Mb(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(x, Id(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
l(Mb, "getSavedProgress");
function Ti(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
l(Ti, "seenFlagKey");
function nN(e, t = "default") {
  return !!game.user.getFlag(x, Ti(e, t));
}
l(nN, "hasSeenCinematic");
function iN(e = 3e5) {
  var i;
  const t = (i = game.user.flags) == null ? void 0 : i[x];
  if (!t) return;
  const n = Date.now();
  for (const r of Object.keys(t)) {
    if (!r.startsWith("cinematic-progress-")) continue;
    const o = t[r];
    if (!o || typeof o.timestamp != "number") {
      game.user.unsetFlag(x, r).catch(() => {
      });
      continue;
    }
    n - o.timestamp > e && (eN.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(x, r).catch(() => {
    }));
  }
}
l(iN, "cleanupStaleProgressFlags");
function Jo(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
l(Jo, "resolveSceneId");
async function rN({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var a;
  const s = Jo(e, i);
  return !s || !n ? !1 : (await n.unsetFlag(x, Ti(s, t)), (a = r == null ? void 0 : r.log) == null || a.call(r, `[${x}] Cinematic: cleared seen flag for "${t}" on scene ${s}.`), !0);
}
l(rN, "resetCinematicSeen");
async function oN({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const s = Jo(e, r);
  if (!s || !t) return !1;
  const a = i.users.get(t);
  return a ? (await a.unsetFlag(x, Ti(s, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${x}] Cinematic: cleared seen flag for user ${a.name} on "${n}" scene ${s}.`), !0) : !1;
}
l(oN, "resetCinematicSeenForUser");
async function sN({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Jo(e, i);
  if (!o) return !1;
  const s = Ti(o, t), a = n.users.map((d) => d.getFlag(x, s) ? d.unsetFlag(x, s) : Promise.resolve());
  return await Promise.all(a), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${x}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
l(sN, "resetCinematicSeenForAll");
function aN({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Jo(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = Ti(r, t);
  return n.users.map((s) => ({
    userId: s.id,
    name: s.name,
    color: s.color ?? "#888888",
    isGM: s.isGM,
    seen: !!s.getFlag(x, o)
  }));
}
l(aN, "getCinematicSeenStatus");
function lN({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = ea,
  getWrapper: r = gl
} = {}) {
  const o = Jo(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
l(lN, "hasCinematicData");
const Nb = "eidolonCinematicEditor";
function cN(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
l(cN, "getSceneControlList");
function uN(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
l(uN, "getPreferredEditorControl");
function dN(e, t = Nb) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
l(dN, "hasSceneControlTool");
function fN(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
l(fN, "addSceneControlTool");
function mN({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Nb
} = {}) {
  if (!t) return !1;
  const r = cN(e);
  if (!r.length) return !1;
  const o = uN(r);
  return !o || dN(o.tools, i) ? !1 : (fN(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
l(mN, "registerCinematicEditorButton");
function hN(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
l(hN, "listCanvasReadyCinematics");
function gN(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
l(gN, "findSavedProgressCandidate");
function xb(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
l(xb, "isCinematicSeen");
function pN(e, t, n) {
  return t.find((i) => !xb(e, i, n)) ?? null;
}
l(pN, "findFirstUnseenCinematic");
function yN(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : xb(e, r, n));
}
l(yN, "listSeenCinematics");
const hf = class hf {
  constructor() {
    j(this, "activeHandle", null);
    j(this, "activeWalkerAbort", null);
    j(this, "preSnapshot", null);
    j(this, "preTargets", null);
  }
  cancelRunning(t) {
    var n;
    ((n = this.activeHandle) == null ? void 0 : n.status) === "running" && this.activeHandle.cancel(t), this.activeHandle = null, this.activeWalkerAbort && (this.activeWalkerAbort.abort(t), this.activeWalkerAbort = null);
  }
  cancelActiveHandle(t) {
    var n;
    ((n = this.activeHandle) == null ? void 0 : n.status) === "running" && this.activeHandle.cancel(t), this.activeHandle = null;
  }
  setSnapshot(t, n) {
    this.preSnapshot = t, this.preTargets = n;
  }
  clearSnapshot() {
    this.preSnapshot = null, this.preTargets = null;
  }
  clearActiveRun() {
    this.activeHandle = null, this.activeWalkerAbort = null;
  }
  startWalker(t = globalThis.AbortController) {
    const n = new t();
    return this.activeWalkerAbort = n, n;
  }
  setActiveHandle(t) {
    this.activeHandle = t;
  }
  revert({
    applyState: t,
    canvas: n = globalThis.canvas,
    logger: i = globalThis.console
  } = {}) {
    var r, o, s, a, c;
    if (!this.preSnapshot || !this.preTargets)
      return (r = i == null ? void 0 : i.warn) == null || r.call(i, `[${x}] Cinematic: no snapshot available for revert.`), !1;
    this.cancelRunning("reverted");
    try {
      t(this.preSnapshot, this.preTargets), (s = (o = n == null ? void 0 : n.perception) == null ? void 0 : o.update) == null || s.call(o, { refreshLighting: !0, refreshVision: !0 }), (a = i == null ? void 0 : i.log) == null || a.call(i, `[${x}] Cinematic: reverted to pre-cinematic state.`);
    } catch (u) {
      (c = i == null ? void 0 : i.error) == null || c.call(i, `[${x}] Cinematic: error during revert:`, u);
    }
    return this.clearSnapshot(), !0;
  }
};
l(hf, "CinematicPlaybackSession");
let pu = hf;
const yu = /* @__PURE__ */ new Set(), bN = P("cinematic.playback-progress");
function vN(e) {
  for (const t of yu)
    try {
      t(e);
    } catch (n) {
      bN.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
l(vN, "emitPlaybackEvent");
function SN(e) {
  return yu.add(e), () => yu.delete(e);
}
l(SN, "onPlaybackProgress");
const wN = P("cinematic.gates");
async function EN(e, t, n, {
  AnimatorClass: i = vi,
  createAwaitPromiseFn: r = Ty,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const s = { ...e };
  wN.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
  let a = null;
  if (e.event === "tile-click" && e.target && e.animation) {
    const c = t.get(e.target);
    (c == null ? void 0 : c.kind) === "placeable" && c.placeable && (a = new i(c.placeable, e.animation), a.start());
  }
  try {
    if (e.timeout && e.timeout > 0) {
      const c = new Promise((d) => o(d, e.timeout)), u = r(s, { signal: n.signal, eventBus: null });
      await Promise.race([u, c]);
    } else
      await r(s, { signal: n.signal, eventBus: null });
  } finally {
    a && a.detach();
  }
}
l(EN, "processGate");
function TN(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
l(TN, "getCrossSceneTransition");
async function CN({
  sceneId: e,
  cinematicName: t,
  data: n,
  segment: i,
  visitedChain: r,
  game: o = globalThis.game,
  clearProgress: s,
  stopSounds: a,
  logger: c = globalThis.console
} = {}) {
  var m, g;
  const u = TN(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${x}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), s == null || s(e, t), a == null || a(), n.tracking !== !1 && await o.user.setFlag(x, Ti(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${x}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
l(CN, "handleCrossSceneTransition");
async function LN({
  id: e,
  cinematicName: t,
  segmentName: n,
  segment: i,
  targets: r,
  Timeline: o,
  isSynchronized: s,
  abortController: a,
  playbackSession: c,
  emitEvent: u,
  buildSegmentTimeline: d = qk,
  computeDuration: f = Cd
}) {
  const h = f(i.timeline);
  u({ type: "timeline-start", segmentName: n, durationMs: h });
  const { tl: m } = d(
    { setup: {}, timeline: i.timeline },
    r,
    o,
    {
      timelineName: `cinematic-${e}-${t}-${n}`,
      onStepComplete: /* @__PURE__ */ l((p) => {
        u({ type: "step-complete", segmentName: n, stepIndex: p });
      }, "onStepComplete")
    }
  ), g = m.run({
    broadcast: s,
    commit: s
  });
  c.setActiveHandle(g);
  try {
    await IN({ tl: m, abortController: a });
  } catch (p) {
    if (p.message === "cancelled" || a.signal.aborted)
      return { cancelled: !0 };
    throw p;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
l(LN, "runSegmentTimeline");
function IN({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
l(IN, "waitForTimelineOutcome");
async function kN({
  id: e,
  cinematicName: t,
  data: n,
  targets: i,
  cancelled: r,
  errored: o,
  playbackSession: s,
  clearSceneProgress: a,
  stopSounds: c,
  emitEvent: u,
  logger: d,
  setSeenFlag: f = /* @__PURE__ */ l((g) => game.user.setFlag(x, g, !0), "setSeenFlag"),
  seenKey: h = Ti,
  applyLandingStates: m = Ab
}) {
  return s.clearActiveRun(), a(e, t), c(), s.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${x}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${x}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
l(kN, "finalizeCinematicPlayback");
function AN({
  playbackSession: e,
  setPendingCinematic: t,
  getSceneId: n = /* @__PURE__ */ l(() => {
    var v;
    return (v = canvas.scene) == null ? void 0 : v.id;
  }, "getSceneId"),
  getSceneName: i = /* @__PURE__ */ l(() => {
    var v;
    return (v = canvas.scene) == null ? void 0 : v.name;
  }, "getSceneName"),
  getSceneCinematic: r = ea,
  resolveTargets: o = yd,
  waitForTimeline: s = WM,
  waitForSelectorDependencies: a = Ib,
  stopSounds: c = Pk,
  emitEvent: u = vN,
  getProgress: d = Mb,
  saveProgress: f = tN,
  clearSceneProgress: h = Ob,
  handleTransition: m = CN,
  logger: g = console,
  notifications: p = /* @__PURE__ */ l(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function v(b, w = "default", S = null) {
    var ue, Z, de;
    const E = b ?? n();
    if (!E) return;
    const I = `${E}:${w}`;
    if (S || (S = /* @__PURE__ */ new Set()), S.has(I)) {
      g.warn(`[${x}] Cinematic: circular transition detected at "${I}". Stopping chain.`), (Z = (ue = p()) == null ? void 0 : ue.warn) == null || Z.call(ue, "Cinematic: circular transition detected, stopping.");
      return;
    }
    S.add(I), e.cancelRunning("replaced");
    const T = r(E, w);
    if (!T) {
      g.warn(`[${x}] Cinematic: no cinematic "${w}" on scene ${E}.`);
      return;
    }
    const L = await s();
    if (!L || n() !== E || (await a(), n() !== E)) return;
    const { targets: A, unresolved: M } = o(T);
    if (g.log(`[${x}] Cinematic "${w}": resolved ${A.size} targets`), M.length && g.warn(`[${x}] Cinematic "${w}": skipping ${M.length} unresolved: ${M.join(", ")}`), A.size === 0) {
      g.warn(`[${x}] Cinematic "${w}": no targets could be resolved on scene ${E}.`);
      return;
    }
    const _ = Qk(T);
    e.setSnapshot(xk(_, A), A);
    const D = d(E, w), F = e.startWalker(), U = T.synchronized === !0 && game.user.isGM, R = kb(T);
    if (R.length === 0) {
      g.warn(`[${x}] Cinematic "${w}": no segments to execute.`);
      return;
    }
    const { startIdx: W, completedSegments: G } = VM(R, D);
    D && W > 0 && g.log(`[${x}] Cinematic "${w}": resuming from segment "${D.currentSegment}" (${G.size} completed)`), GM(T, A, { cinematicName: w }), zM(T, A, R, W);
    let q = !1, H = !1;
    u({ type: "playback-start", sceneName: i() ?? E });
    try {
      for (let ie = W; ie < R.length; ie++) {
        if (F.signal.aborted) {
          q = !0;
          break;
        }
        if (n() !== E) {
          q = !0;
          break;
        }
        const fe = R[ie], xe = T.segments[fe];
        if (g.log(`[${x}] Cinematic "${w}": entering segment "${fe}"`), u({ type: "segment-start", segmentName: fe }), f(E, w, fe, [...G]), xe.gate) {
          u({ type: "gate-wait", segmentName: fe, gate: xe.gate });
          try {
            await EN(xe.gate, A, F);
          } catch (kr) {
            if (F.signal.aborted) {
              q = !0;
              break;
            }
            throw kr;
          }
          u({ type: "gate-resolved", segmentName: fe });
        }
        if (F.signal.aborted) {
          q = !0;
          break;
        }
        if (KM(xe, A, { cinematicName: w, segmentName: fe }), (de = xe.timeline) != null && de.length && (await LN({
          id: E,
          cinematicName: w,
          segmentName: fe,
          segment: xe,
          targets: A,
          Timeline: L,
          isSynchronized: U,
          abortController: F,
          playbackSession: e,
          emitEvent: u
        })).cancelled) {
          q = !0;
          break;
        }
        if (F.signal.aborted) {
          q = !0;
          break;
        }
        YM(xe, A, { cinematicName: w, segmentName: fe }), u({ type: "segment-complete", segmentName: fe }), G.add(fe);
        const Y = await m({
          sceneId: E,
          cinematicName: w,
          data: T,
          segment: xe,
          visitedChain: S,
          clearProgress: h,
          stopSounds: c
        });
        if (Y.handled) {
          e.clearActiveRun(), t == null || t(Y.pending);
          return;
        }
      }
    } catch (ie) {
      H = !0, g.error(`[${x}] Cinematic "${w}" error on scene ${E}:`, ie);
    }
    await kN({
      id: E,
      cinematicName: w,
      data: T,
      targets: A,
      cancelled: q,
      errored: H,
      playbackSession: e,
      clearSceneProgress: h,
      stopSounds: c,
      emitEvent: u,
      logger: g
    });
  }
  return l(v, "playCinematic"), { playCinematic: v };
}
l(AN, "createCinematicPlaybackController");
function ON({
  logger: e,
  playCinematic: t,
  playbackSession: n,
  waitForReady: i,
  waitForTagger: r,
  getCinematicData: o,
  listCanvasReadyCinematics: s,
  findSavedProgressCandidate: a,
  findFirstUnseenCinematic: c,
  listSeenCinematics: u,
  getSavedProgress: d,
  hasSeenCinematic: f,
  clearProgress: h,
  resolveAllTargets: m,
  applyAllSegmentLandingStates: g,
  getCanvas: p = /* @__PURE__ */ l(() => globalThis.canvas, "getCanvas"),
  getGame: v = /* @__PURE__ */ l(() => globalThis.game, "getGame")
}) {
  let b = 0, w = null;
  function S(I) {
    w = I;
  }
  l(S, "setPendingCinematic");
  async function E() {
    var U;
    const I = ++b, T = e.withOperation(`canvas-ready-${I}`);
    if (T.event("canvas-ready", { generation: I, gameReady: (U = v()) == null ? void 0 : U.ready }), await i(), I !== b) return;
    T.debug("Game is ready.");
    const L = p(), A = L == null ? void 0 : L.scene;
    if (!A) {
      T.debug("No canvas scene; exiting.");
      return;
    }
    if (w && w.sceneId === A.id) {
      const R = w;
      w = null, T.info("Picking up pending cross-scene transition.", {
        sceneId: A.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(A.id, R.cinematicName, R.visitedChain);
      } catch (W) {
        T.error("Pending transition playback failed.", W, {
          sceneId: A.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    w = null;
    const M = o(A.id);
    if (!M) {
      T.debug("No cinematic flag on scene; exiting.", { sceneId: A.id });
      return;
    }
    T.debug("Found cinematic flag data.", {
      sceneId: A.id,
      count: Object.keys(M.cinematics).length
    });
    const _ = s(M);
    if (_.length === 0) {
      T.debug("No canvasReady cinematics; exiting.", { sceneId: A.id });
      return;
    }
    const D = a(A.id, _, d);
    if (I !== b) return;
    if (D) {
      T.info("Resuming saved cinematic progress.", {
        sceneId: A.id,
        cinematicName: D.name,
        segmentName: D.savedProgress.currentSegment
      });
      try {
        await t(A.id, D.name);
      } catch (R) {
        T.error("Resumed cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: D.name
        });
      }
      return;
    }
    const F = c(A.id, _, f);
    if (!F) {
      if (T.debug("All canvasReady cinematics already seen.", { sceneId: A.id }), MN(A.id, _, h), n.cancelActiveHandle("already-seen"), await r(), I !== b) return;
      Vm({
        cinematics: _,
        sceneId: A.id,
        runLogger: T,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), L.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (I === b && (T.info("Playing first unseen canvasReady cinematic.", {
      sceneId: A.id,
      cinematicName: F.name
    }), await r(), I === b)) {
      Vm({
        cinematics: u(A.id, _, f, { exceptName: F.name }),
        sceneId: A.id,
        runLogger: T,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(A.id, F.name);
      } catch (R) {
        T.error("CanvasReady cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: F.name
        });
      }
    }
  }
  return l(E, "onCanvasReady"), { onCanvasReady: E, setPendingCinematic: S };
}
l(ON, "createCinematicCanvasReadyController");
function MN(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
l(MN, "clearAllCanvasReadyProgress");
function Vm({
  cinematics: e,
  sceneId: t,
  runLogger: n,
  resolveAllTargets: i,
  applyAllSegmentLandingStates: r
}) {
  for (const { name: o, data: s } of e)
    try {
      const { targets: a } = i(s);
      r(s, a);
    } catch (a) {
      n.error("Failed to apply landing states for seen cinematic.", a, {
        sceneId: t,
        cinematicName: o
      });
    }
}
l(Vm, "applyLandingStatesForCinematics");
const kd = new pu(), Ad = P("cinematic"), NN = oe("cinematic", { logger: Ad });
let ta = null;
const _b = ON({
  logger: Ad,
  playbackSession: kd,
  playCinematic: /* @__PURE__ */ l((...e) => ta(...e), "playCinematic"),
  waitForReady: UM,
  waitForTagger: Ib,
  getCinematicData: gl,
  listCanvasReadyCinematics: hN,
  findSavedProgressCandidate: gN,
  findFirstUnseenCinematic: pN,
  listSeenCinematics: yN,
  getSavedProgress: Mb,
  hasSeenCinematic: nN,
  clearProgress: Ob,
  resolveAllTargets: yd,
  applyAllSegmentLandingStates: Ab
});
({ playCinematic: ta } = AN({
  playbackSession: kd,
  setPendingCinematic: _b.setPendingCinematic
}));
const xN = /* @__PURE__ */ l((e, t = "default") => rN({ sceneId: e, cinematicName: t }), "resetCinematic"), _N = /* @__PURE__ */ l((e, t, n = "default") => oN({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), $N = /* @__PURE__ */ l((e, t = "default") => sN({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), PN = /* @__PURE__ */ l((e, t = "default") => aN({ sceneId: e, cinematicName: t }), "getSeenStatus"), DN = /* @__PURE__ */ l((e, t) => lN({ sceneId: e, cinematicName: t }), "hasCinematic");
function FN() {
  kd.revert({ applyState: ve, canvas });
}
l(FN, "revertCinematic");
function RN() {
  Hooks.on("getSceneControlButtons", (e) => {
    mN({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ l(() => {
        new du({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
l(RN, "registerEditorButton");
function BN() {
  return NN.run(() => {
    Hooks.on("canvasReady", _b.onCanvasReady), RN(), Hooks.once("ready", () => {
      iN();
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.cinematic = {
        play: ta,
        reset: xN,
        resetForUser: _N,
        resetForAll: $N,
        getSeenStatus: PN,
        has: DN,
        get: ea,
        list: ZM,
        revert: FN,
        onPlaybackProgress: SN,
        TileAnimator: vi,
        registerBehaviour: ne,
        getBehaviour: Ld,
        trigger: /* @__PURE__ */ l(async (t, n, i = "default") => {
          var s;
          const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
          if (!r) return;
          const o = ea(r, i);
          o && (o.trigger && o.trigger !== t || await ta(r, i));
        }, "trigger")
      }, Ad.info("Cinematic API registered.", { version: 5 });
    });
  });
}
l(BN, "registerCinematicHooks");
function bu(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let s = t.x - (e.x + r), a = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * s + d * a, h = u * a - d * s;
    s = f, a = h;
  }
  return s += r, a += o, s >= 0 && s <= n && a >= 0 && a <= i;
}
l(bu, "pointWithinTile");
dl("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = xn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, s = [];
  for (const { placeable: g } of o) {
    const p = new vi(g, e.animation);
    p.start("idle"), s.push({ placeable: g, animator: p });
  }
  const a = document.getElementById("board");
  let c = null;
  const u = /* @__PURE__ */ l((g) => {
    const p = canvas.activeLayer;
    if (!p) return;
    const v = p.toLocal(g);
    if (!v || isNaN(v.x) || isNaN(v.y)) return;
    let b = !1;
    for (const { placeable: w, animator: S } of s)
      bu(w.document, v) ? (b = !0, S.state !== "hover" && S.setState("hover")) : S.state === "hover" && S.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  a == null || a.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ l((g) => {
    if (g.button !== 0) return;
    const p = canvas.activeLayer;
    if (!p) return;
    const v = p.toLocal(g);
    isNaN(v.x) || isNaN(v.y) || !o.filter(({ doc: w }) => bu(w, v)).sort((w, S) => (S.doc.sort ?? 0) - (w.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
  }, "onPointerDown");
  a == null || a.addEventListener("pointerdown", d, { capture: !0 });
  const f = /* @__PURE__ */ l(() => {
    h(), i(t.signal.reason ?? "aborted");
  }, "onAbort");
  t.signal.addEventListener("abort", f, { once: !0 });
  function h() {
    a == null || a.removeEventListener("pointerdown", d, { capture: !0 }), a == null || a.removeEventListener("pointermove", u), t.signal.removeEventListener("abort", f);
    for (const { animator: g } of s)
      g.detach();
    c !== null ? (document.body.style.cursor = c, c = null) : document.body.style.cursor = "";
  }
  l(h, "cleanup");
}) : Promise.reject(new Error('await tile-click: "target" is required')));
BN();
const $b = P("placeable-picker"), HN = oe("placeable-picker", { logger: $b });
function qN() {
  return HN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ l((t) => Zs.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: xn,
        /** Parse a selector string into { type, value }. */
        parseSelector: gd,
        /** Build a selector string from { type, value }. */
        buildSelector: zk,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Py,
        /** Canvas highlight utilities. */
        highlight: {
          add: Qs,
          remove: dr,
          has: Zy,
          clearAll: eb
        }
      }, $b.info("API registered.");
    });
  });
}
l(qN, "registerPlaceablePickerHooks");
qN();
const Kr = "canvas-popup", jN = 100;
function UN(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
l(UN, "canvasToScreen");
function WN() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
l(WN, "getZoom");
function vu(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
l(vu, "resolveUnit");
function Gm(e) {
  if (!e) throw new Error("CanvasPopup: anchor is required");
  if (e.placeable) return { placeable: e.placeable };
  if (e.document) {
    const t = e.document.object;
    if (t) return { placeable: t };
    throw new Error("CanvasPopup: anchor.document has no rendered object on the canvas");
  }
  if (e.x != null && e.y != null) return { x: e.x, y: e.y };
  throw new Error("CanvasPopup: anchor must be { x, y }, { placeable }, or { document }");
}
l(Gm, "resolveCanvasPopupAnchor");
function VN({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? GN(t).width : vu(e, n);
}
l(VN, "resolveCanvasPopupWidth");
function GN(e) {
  var i, r, o, s, a;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((a = (s = globalThis.canvas) == null ? void 0 : s.grid) == null ? void 0 : a.size) ?? 100)
  } : { width: 0, height: 0 };
}
l(GN, "getCanvasPopupAnchorSize");
function zN(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
l(zN, "getCanvasPopupAnchorPoint");
function KN(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 0 && (e.contains(r.target) || t());
  }
  return l(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
l(KN, "attachClickOutside");
function YN(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 2 && (e.contains(r.target) || t());
  }
  return l(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
l(YN, "attachRightClickOutside");
function JN(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return l(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
l(JN, "attachEscape");
function XN({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(KN(e, () => n("clickOutside"))), t.rightClickOutside && i.push(YN(e, () => n("rightClickOutside"))), t.escape && i.push(JN(e, () => n("escape"))), i;
}
l(XN, "attachCanvasPopupDismissals");
function QN({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = Kr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = jN;
  const n = document.createElement("div");
  return n.className = `${Kr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
l(QN, "createCanvasPopupDom");
function ZN({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = VN({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
l(ZN, "applyCanvasPopupContentWidth");
function ex(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
l(ex, "setCanvasPopupContent");
function tx(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${Kr}--visible`);
    });
    return;
  }
  e.classList.add(`${Kr}--visible`);
}
l(tx, "revealCanvasPopupElement");
function nx(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${Kr}--visible`);
  const n = /* @__PURE__ */ l(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
l(nx, "removeCanvasPopupElement");
const rs = 8, zm = 0.5, Km = Object.freeze({ x: -99999, y: -99999 });
function ix({
  element: e,
  anchor: t,
  offset: n,
  anchorX: i,
  anchorY: r,
  sizeUnit: o,
  clampToViewport: s,
  lastScreenPos: a
}) {
  if (!e) return { moved: !1, lastScreenPos: a };
  const c = zN(t);
  if (!c) return { moved: !1, lastScreenPos: a };
  const u = WN(), d = o !== "screen", f = {
    x: c.x + vu(n.x, o),
    y: c.y + vu(n.y, o)
  }, h = UN(f);
  if (Math.abs(h.x - a.x) < zm && Math.abs(h.y - a.y) < zm)
    return { moved: !1, lastScreenPos: a };
  rx({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = ox({ rect: m, anchorX: i, anchorY: r }), p = s ? sx({
    x: h.x + g.x,
    y: h.y + g.y,
    rect: m
  }) : {
    x: h.x + g.x,
    y: h.y + g.y
  };
  return e.style.left = `${p.x}px`, e.style.top = `${p.y}px`, {
    moved: !0,
    lastScreenPos: { x: h.x, y: h.y },
    position: p
  };
}
l(ix, "repositionCanvasPopup");
function rx({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
l(rx, "applyPopupScale");
function ox({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
l(ox, "computePopupOriginOffset");
function sx({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - rs, r = window.innerHeight - n.height - rs;
  return {
    x: Math.max(rs, Math.min(e, i)),
    y: Math.max(rs, Math.min(t, r))
  };
}
l(sx, "clampPopupPosition");
function ax({ logger: e }) {
  const t = /* @__PURE__ */ new Map();
  return {
    on(n, i) {
      t.has(n) || t.set(n, /* @__PURE__ */ new Set()), t.get(n).add(i);
    },
    off(n, i) {
      var r;
      (r = t.get(n)) == null || r.delete(i);
    },
    emit(n, i, ...r) {
      const o = t.get(i);
      if (o)
        for (const s of o)
          try {
            s(n, ...r);
          } catch (a) {
            e.error("Canvas popup listener failed.", a, { event: i });
          }
    }
  };
}
l(ax, "createCanvasPopupEventBus");
var vn, Ye, ai;
const gf = class gf {
  constructor() {
    O(this, vn, null);
    O(this, Ye, null);
    O(this, ai, null);
  }
  bind(t, n) {
    k(this, ai, n), y(this, vn) == null && k(this, vn, Hooks.on("canvasPan", () => {
      var i;
      return (i = y(this, ai)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !y(this, Ye)) {
      k(this, Ye, () => {
        var o;
        return (o = y(this, ai)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(y(this, Ye));
      return;
    }
    !n && y(this, Ye) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(y(this, Ye)), k(this, Ye, null));
  }
  dispose() {
    var t;
    y(this, vn) != null && (Hooks.off("canvasPan", y(this, vn)), k(this, vn, null)), y(this, Ye) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(y(this, Ye)), k(this, Ye, null)), k(this, ai, null);
  }
};
vn = new WeakMap(), Ye = new WeakMap(), ai = new WeakMap(), l(gf, "CanvasPopupTrackingController");
let Su = gf;
const ql = /* @__PURE__ */ new Set(), lx = P("canvas-popup.core"), pf = class pf {
  /**
   * @param {object} options
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} options.anchor
   * @param {{ x?: number, y?: number }} [options.offset]
   * @param {"left" | "center" | "right"} [options.anchorX]
   * @param {"top" | "center" | "bottom"} [options.anchorY]
   * @param {"grid" | "canvas" | "screen"} [options.sizeUnit]
   * @param {{ clickOutside?: boolean, rightClickOutside?: boolean, escape?: boolean }} [options.dismiss]
   * @param {string} [options.cssClass]
   * @param {boolean} [options.animate]
   * @param {number | "anchor"} [options.width]
   * @param {boolean} [options.clampToViewport]
   * @param {HTMLElement | string} [options.content]
   */
  constructor(t = {}) {
    var n, i, r, o, s;
    this._anchor = Gm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = ax({ logger: lx }), this._tracking = new Su(), this._lastScreenPos = { ...Km };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = QN({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, ZN({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), tx(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ l((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...XN({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, ql.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, ql.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (nx(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
  }
  /**
   * Replace inner content.
   * @param {HTMLElement | string} content
   */
  setContent(t) {
    if (!this._contentWrap) {
      this._initialContent = t;
      return;
    }
    ex(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = Gm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...Km }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = ix({
      element: this.element,
      anchor: this._anchor,
      offset: this._offset,
      anchorX: this._anchorX,
      anchorY: this._anchorY,
      sizeUnit: this._sizeUnit,
      clampToViewport: this._clampToViewport,
      lastScreenPos: this._lastScreenPos
    });
    this._lastScreenPos = t.lastScreenPos, t.moved && this._emit("reposition", t.position);
  }
  // ── Event emitter ─────────────────────────────────────────────────────
  /**
   * Register a lifecycle callback.
   * @param {"open" | "close" | "dismiss" | "reposition"} event
   * @param {Function} fn
   * @returns {this}
   */
  on(t, n) {
    return this._events.on(t, n), this;
  }
  /**
   * Unregister a lifecycle callback.
   * @param {"open" | "close" | "dismiss" | "reposition"} event
   * @param {Function} fn
   * @returns {this}
   */
  off(t, n) {
    return this._events.off(t, n), this;
  }
  // ── Static ────────────────────────────────────────────────────────────
  /**
   * Destroy all mounted popup instances.
   */
  static destroyAll() {
    for (const t of [...ql])
      t.destroy();
  }
  // ── Internal ──────────────────────────────────────────────────────────
  /**
   * Emit a lifecycle event.
   * @param {string} event
   * @param  {...any} args
   */
  _emit(t, ...n) {
    this._events.emit(this, t, ...n);
  }
};
l(pf, "CanvasPopup");
let na = pf;
const Pn = "canvas-popup-options", cx = P("canvas-popup.option-list");
function ux({ sections: e = [] } = {}) {
  const t = /* @__PURE__ */ new Map(), n = document.createElement("div");
  n.className = Pn;
  for (const a of e) {
    const c = document.createElement("div");
    c.className = `${Pn}__section`;
    const u = document.createElement("div");
    u.className = `${Pn}__header`, u.textContent = a.label, c.appendChild(u);
    for (const d of a.items) {
      const f = document.createElement("div");
      f.className = `${Pn}__item`, d.active && f.classList.add(`${Pn}__item--active`), f.dataset.key = a.key, f.dataset.value = d.value;
      const h = document.createElement("span");
      h.className = `${Pn}__dot`, f.appendChild(h);
      const m = document.createElement("span");
      m.className = `${Pn}__label`, m.textContent = d.label, f.appendChild(m), f.addEventListener("click", (g) => {
        i("select", a.key, d.value, d, g);
      }), f.addEventListener("mouseenter", () => {
        i("hover", a.key, d.value, d);
      }), f.addEventListener("mouseleave", () => {
        i("hoverEnd", a.key, d.value, d);
      }), c.appendChild(f);
    }
    n.appendChild(c);
  }
  function i(a, ...c) {
    const u = t.get(a);
    if (u)
      for (const d of u)
        try {
          d(...c);
        } catch (f) {
          cx.error("Option list listener failed.", f, { event: a });
        }
  }
  l(i, "emit");
  function r(a, c) {
    t.has(a) || t.set(a, /* @__PURE__ */ new Set()), t.get(a).add(c);
  }
  l(r, "on");
  function o(a, c) {
    var u;
    (u = t.get(a)) == null || u.delete(c);
  }
  l(o, "off");
  function s() {
    t.clear(), n.remove();
  }
  return l(s, "destroy"), { element: n, on: r, off: o, destroy: s };
}
l(ux, "createOptionList");
const Pb = P("canvas-popup"), dx = oe("canvas-popup", { logger: Pb });
function fx() {
  return dx.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: na,
        content: { createOptionList: ux }
      }, Pb.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => na.destroyAll());
  });
}
l(fx, "registerCanvasPopupHooks");
fx();
function mx(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
l(mx, "buildAnimatorConfig");
function hx(e, t, n, i, {
  AnimatorClass: r = vi
} = {}) {
  Db(e, i);
  const o = mx(n), s = new r(t, o);
  return s.start("idle"), i.set(e, s), s;
}
l(hx, "startHoverAnimator");
function Db(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
l(Db, "stopHoverAnimator");
const gx = P("tile-interactions.click-animation");
function jl(e, t, n, i) {
  return t.type === "tile-tint" ? {
    uuid: e,
    toColor: n ? t.toColor : t.fromColor,
    mode: t.mode
  } : t.type === "tile-scale" ? {
    uuid: e,
    toScale: n ? t.toScale : t.fromScale,
    ...i
  } : {
    uuid: e,
    attribute: t.attribute,
    value: n ? t.to : t.from
  };
}
l(jl, "buildClickParams");
function px(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
l(px, "captureRefGeometry");
async function yx(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = Cr
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", s = i(o);
  if (!s) {
    gx.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const a = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? px(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await s.execute(
      jl(r, t, m, d),
      { durationMS: a, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = a / 2;
  await s.execute(
    jl(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await s.execute(
    jl(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
l(yx, "playClickAnimation");
function Fb(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
l(Fb, "hasAnimationStates");
function bx({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = Fb(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
  return !r && !o && !s ? null : {
    doc: e,
    placeable: t,
    animConfig: i,
    clickConfig: o,
    macroUuid: s,
    placeableType: n,
    hasAnimations: r
  };
}
l(bx, "buildWatchedPlaceableEntry");
const vx = "eidolon-utilities";
async function Sx(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: s = /* @__PURE__ */ l(() => null, "getHoveredPlaceableId"),
  playAnimation: a = yx,
  resolveUuid: c = globalThis.fromUuid,
  logger: u = console
} = {}) {
  var f, h;
  const d = e.doc.id;
  if (t.has(d)) return !1;
  t.add(d);
  try {
    if (i(d), (f = e.clickConfig) != null && f.length) {
      const m = e.clickConfig.map((g) => a(e.doc, g, { toggleStates: n }));
      await Promise.all(m);
    }
    if (e.macroUuid) {
      const m = await c(e.macroUuid);
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${vx}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), Fb(e.animConfig) && (r(d, e.placeable, e.animConfig), s() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
l(Sx, "handleWatchedPlaceableClick");
function wx(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, s = n.height ?? 0, a = e.rotation ?? 0, c = i + o / 2, u = r + s / 2;
  let d = t.x - c, f = t.y - u;
  if (a !== 0) {
    const h = Math.toRadians(a), m = Math.cos(h), g = Math.sin(h), p = m * d + g * f, v = m * f - g * d;
    d = p, f = v;
  }
  switch (d += o / 2, f += s / 2, n.type) {
    case "r":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    case "e": {
      const h = o / 2, m = s / 2;
      if (h <= 0 || m <= 0) return !1;
      const g = (d - h) / h, p = (f - m) / m;
      return g * g + p * p <= 1;
    }
    case "p": {
      const h = n.points;
      return !Array.isArray(h) || h.length < 6 ? !1 : Ex(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
l(wx, "pointWithinDrawing");
function Ex(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const a = n[o], c = n[o + 1], u = n[s], d = n[s + 1];
    c > t != d > t && e < (u - a) * (t - c) / (d - c) + a && (i = !i);
  }
  return i;
}
l(Ex, "pointInPolygon");
function Ym(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
l(Ym, "canvasEventToLocalPoint");
function Jm(e, t, {
  pointWithinTileFn: n = bu,
  pointWithinDrawingFn: i = wx
} = {}) {
  let r = null, o = -1 / 0;
  for (const s of t.values()) {
    if (!(s.placeableType === "drawing" ? i(s.doc, e) : n(s.doc, e))) continue;
    const c = Tx(s);
    c > o && (r = s, o = c);
  }
  return r;
}
l(Jm, "hitTestWatchedPlaceables");
function Tx(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
l(Tx, "getPlaceableSortScore");
function Cx({
  hit: e,
  currentHoveredId: t,
  activeHoverAnimators: n,
  board: i,
  onTokenLayer: r,
  savedCursor: o
}) {
  var f, h, m, g;
  const s = (e == null ? void 0 : e.doc.id) ?? null;
  if (s === t)
    return { hoveredPlaceableId: t, savedCursor: o };
  t && ((f = n.get(t)) == null || f.setState("idle")), s && ((h = n.get(s)) == null || h.setState("hover"));
  const a = (m = e == null ? void 0 : e.animConfig) == null ? void 0 : m.cursor, c = !!((g = e == null ? void 0 : e.clickConfig) != null && g.length || e != null && e.macroUuid), u = !!(r && s && (a === !0 || a !== !1 && c));
  let d = o;
  return u ? (d === null && (d = (i == null ? void 0 : i.style.cursor) ?? ""), i && (i.style.cursor = "pointer")) : d !== null && (i && (i.style.cursor = d), d = null), { hoveredPlaceableId: s, savedCursor: d };
}
l(Cx, "updatePlaceableHoverState");
function Lx({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
l(Lx, "resetPlaceableHoverState");
function Ix({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(s) {
    var f;
    const a = Ym(s);
    if (!a) return;
    const c = Jm(a, e.watchedPlaceables), u = document.getElementById("board"), d = Cx({
      hit: c,
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: u,
      onTokenLayer: (f = canvas.tokens) == null ? void 0 : f.active,
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = d.hoveredPlaceableId, e.savedCursor = d.savedCursor;
  }
  l(i, "onPointerMove");
  function r(s) {
    var u, d;
    if (s.button !== 0 || !((u = canvas.tokens) != null && u.active)) return;
    const a = Ym(s);
    if (!a) return;
    const c = Jm(a, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || Sx(c, {
      clickingPlaceables: e.clickingPlaceables,
      toggleStates: e.toggleStates,
      stopHoverAnimator: n,
      startHoverAnimator: t,
      activeHoverAnimators: e.activeHoverAnimators,
      getHoveredPlaceableId: /* @__PURE__ */ l(() => e.hoveredPlaceableId, "getHoveredPlaceableId")
    }));
  }
  l(r, "onPointerDown");
  function o() {
    const s = Lx({
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: document.getElementById("board"),
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = s.hoveredPlaceableId, e.savedCursor = s.savedCursor;
  }
  return l(o, "onPointerLeave"), {
    onPointerMove: i,
    onPointerDown: r,
    onPointerLeave: o
  };
}
l(Ix, "createBoardPointerController");
const Ul = "eidolon-utilities", kx = "tile-animations", Ax = "tile-interactions", Ox = "idle-animation";
function Mx(e) {
  const t = e.type ?? "tile-prop";
  return t === "tile-tint" ? {
    name: "tween-tint",
    fromColor: e.fromColor,
    toColor: e.toColor,
    mode: e.mode,
    period: e.period,
    easing: e.easing
  } : t === "tile-scale" ? {
    name: "tween-scale",
    fromScale: e.fromScale,
    toScale: e.toScale,
    period: e.period,
    easing: e.easing
  } : {
    name: "tween-prop",
    attribute: e.attribute,
    from: e.from,
    to: e.to,
    period: e.period,
    easing: e.easing
  };
}
l(Mx, "migrateIdleTweenToAlways");
function Rb(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Ul, kx);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Ul, Ox), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Ul, Ax);
  let r = [], o = [], s = [], a = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(Mx);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (a = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || a.length > 0 ? { always: r, idle: o, hover: s, click: a } : null;
}
l(Rb, "readUnifiedConfig");
function Nx({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Rb,
  buildEntry: i = bx,
  getBoard: r = /* @__PURE__ */ l(() => document.getElementById("board"), "getBoard")
} = {}) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new Set(), u = {
    watchedPlaceables: o,
    activeHoverAnimators: s,
    toggleStates: a,
    clickingPlaceables: c,
    hoveredPlaceableId: null,
    savedCursor: null
  };
  function d(b, w, S) {
    return e == null ? void 0 : e(b, w, S, s);
  }
  l(d, "startAnimator");
  function f(b) {
    return t == null ? void 0 : t(b, s);
  }
  l(f, "stopAnimator");
  function h() {
    for (const b of Array.from(s.keys()))
      f(b);
    o.clear(), c.clear(), u.hoveredPlaceableId = null, v();
  }
  l(h, "resetForRebuild");
  function m(b, w, S) {
    const E = n(b), I = i({ doc: b, placeable: w, placeableType: S, config: E });
    return I ? (o.set(b.id, I), I.hasAnimations && d(b.id, w, E), I) : null;
  }
  l(m, "registerPlaceable");
  function g(b, w) {
    const S = b == null ? void 0 : b.id;
    if (!S) return null;
    const E = b.object;
    if (!E)
      return p(b), null;
    const I = n(b), T = i({ doc: b, placeable: E, placeableType: w, config: I });
    return T ? (f(S), o.set(S, T), T.hasAnimations && d(S, E, I), T) : (p(b), null);
  }
  l(g, "updatePlaceable");
  function p(b) {
    const w = b == null ? void 0 : b.id;
    return w ? (f(w), o.delete(w), c.delete(w), u.hoveredPlaceableId === w && (u.hoveredPlaceableId = null, v()), !0) : !1;
  }
  l(p, "removePlaceable");
  function v() {
    if (u.savedCursor === null) return;
    const b = r();
    b && (b.style.cursor = u.savedCursor), u.savedCursor = null;
  }
  return l(v, "restoreSavedCursor"), {
    state: u,
    get watchedCount() {
      return o.size;
    },
    get hasWatchedPlaceables() {
      return o.size > 0;
    },
    resetForRebuild: h,
    registerPlaceable: m,
    updatePlaceable: g,
    removePlaceable: p,
    startAnimator: d,
    stopAnimator: f
  };
}
l(Nx, "createInteractionSession");
function xx(e, t) {
  var r, o;
  const n = (r = e == null ? void 0 : e.tiles) == null ? void 0 : r.placeables;
  if (Array.isArray(n))
    for (const s of n)
      t(s.document, s, "tile");
  const i = (o = e == null ? void 0 : e.drawings) == null ? void 0 : o.placeables;
  if (Array.isArray(i))
    for (const s of i)
      t(s.document, s, "drawing");
}
l(xx, "scanCanvasInteractionPlaceables");
function _x(e, {
  onPointerMove: t,
  onPointerDown: n,
  onPointerLeave: i
}) {
  return e instanceof HTMLElement ? (e.addEventListener("pointermove", t), e.addEventListener("pointerdown", n), e.addEventListener("pointerleave", i), {
    pointerMove: t,
    pointerDown: n,
    pointerLeave: i
  }) : {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
l(_x, "attachBoardInteractionListeners");
function $x(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
l($x, "detachBoardInteractionListeners");
let ia = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const en = Nx({
  startHoverAnimator: hx,
  stopHoverAnimator: Db
}), Wl = Ix({
  state: en.state,
  startHoverAnimator: en.startAnimator,
  stopHoverAnimator: en.stopAnimator
});
function Px(e, t, n) {
  en.registerPlaceable(e, t, n);
}
l(Px, "registerPlaceable");
function pl() {
  en.resetForRebuild(), Vb(), xx(canvas, Px), en.hasWatchedPlaceables && Wb();
}
l(pl, "rebuild");
function Dx() {
  pl();
}
l(Dx, "refreshInteractions");
function Bb(e) {
  qb(e, "tile");
}
l(Bb, "updateTile");
function Fx(e) {
  jb(e);
}
l(Fx, "removeTile");
function Hb(e) {
  qb(e, "drawing");
}
l(Hb, "updateDrawing");
function Rx(e) {
  jb(e);
}
l(Rx, "removeDrawing");
function qb(e, t) {
  en.updatePlaceable(e, t), Ub();
}
l(qb, "updatePlaceable");
function jb(e) {
  en.removePlaceable(e), Ub();
}
l(jb, "removePlaceable");
function Ub() {
  if (!en.hasWatchedPlaceables) {
    Vb();
    return;
  }
  ia.pointerMove || Wb();
}
l(Ub, "syncListeners");
function Wb() {
  const e = document.getElementById("board");
  ia = _x(e, {
    onPointerMove: Wl.onPointerMove,
    onPointerDown: Wl.onPointerDown,
    onPointerLeave: Wl.onPointerLeave
  });
}
l(Wb, "attachCurrentBoardListeners");
function Vb() {
  const e = document.getElementById("board");
  ia = $x(e, ia);
}
l(Vb, "detachCurrentBoardListeners");
const Gb = [
  { value: "float", label: "Float" },
  { value: "pulse", label: "Pulse" },
  { value: "scale", label: "Scale" },
  { value: "glow", label: "Glow" },
  { value: "wobble", label: "Wobble" },
  { value: "colorCycle", label: "Color Cycle" },
  { value: "spin", label: "Spin" },
  { value: "bounce", label: "Bounce" },
  { value: "borderTrace", label: "Border Trace" },
  { value: "shimmer", label: "Shimmer" },
  { value: "breathe", label: "Breathe" },
  { value: "tiltFollow", label: "Tilt Follow" },
  { value: "slideReveal", label: "Slide Reveal" },
  { value: "embers", label: "Embers" },
  { value: "runeGlow", label: "Rune Glow" },
  { value: "ripple", label: "Ripple" },
  { value: "frostEdge", label: "Frost Edge" },
  { value: "shadowLift", label: "Shadow Lift" }
], Bx = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], ra = {
  float: [
    { key: "speed", label: "Speed", type: "number", default: 0.04, attrs: { step: "0.01", min: "0.001" } },
    { key: "amplitude", label: "Amplitude (px)", type: "number", default: 3, attrs: { step: "1", min: "1" } }
  ],
  pulse: [
    { key: "minAlpha", label: "Min Alpha", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "maxAlpha", label: "Max Alpha", type: "number", default: 1, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "speed", label: "Speed", type: "number", default: 0.05, attrs: { step: "0.01", min: "0.001" } }
  ],
  scale: [
    { key: "factor", label: "Factor", type: "number", default: 1.12, attrs: { step: "0.01", min: "0.5", max: "3" } },
    { key: "durationFrames", label: "Duration (frames)", type: "number", default: 15, attrs: { step: "1", min: "1" } },
    { key: "easing", label: "Easing", type: "select", default: "easeOutCubic" }
  ],
  glow: [
    { key: "color", label: "Color", type: "color", default: "#44DDFF" },
    { key: "alpha", label: "Alpha", type: "number", default: 0.5, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "blur", label: "Blur", type: "number", default: 8, attrs: { step: "1", min: "1", max: "32" } },
    { key: "pulseSpeed", label: "Pulse Speed", type: "number", default: 0.03, attrs: { step: "0.01", min: "0" } }
  ],
  wobble: [
    { key: "speed", label: "Speed", type: "number", default: 0.15, attrs: { step: "0.01", min: "0.001" } },
    { key: "angle", label: "Angle (°)", type: "number", default: 2.5, attrs: { step: "0.5", min: "0.1", max: "45" } }
  ],
  colorCycle: [
    { key: "speed", label: "Speed", type: "number", default: 5e-3, attrs: { step: "0.001", min: "0.001" } },
    { key: "saturation", label: "Saturation", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "lightness", label: "Lightness", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } }
  ],
  spin: [
    { key: "speed", label: "Speed (°/frame)", type: "number", default: 0.5, attrs: { step: "0.1", min: "-10", max: "10" } }
  ],
  bounce: [
    { key: "speed", label: "Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } },
    { key: "amplitude", label: "Amplitude (px)", type: "number", default: 6, attrs: { step: "1", min: "1" } }
  ],
  borderTrace: [
    { key: "speed", label: "Speed (px/frame)", type: "number", default: 1.5, attrs: { step: "0.1", min: "0.1" } },
    { key: "length", label: "Trail Length (px)", type: "number", default: 60, attrs: { step: "5", min: "5" } },
    { key: "color", label: "Color", type: "color", default: "#44DDFF" },
    { key: "alpha", label: "Alpha", type: "number", default: 0.8, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "lineWidth", label: "Line Width", type: "number", default: 2, attrs: { step: "1", min: "1", max: "10" } }
  ],
  shimmer: [
    { key: "speed", label: "Speed", type: "number", default: 1, attrs: { step: "0.1", min: "0.1" } },
    { key: "bandWidth", label: "Band Width (px)", type: "number", default: 40, attrs: { step: "5", min: "5" } },
    { key: "alpha", label: "Alpha", type: "number", default: 0.15, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "pause", label: "Pause (frames)", type: "number", default: 120, attrs: { step: "10", min: "0" } }
  ],
  breathe: [
    { key: "factor", label: "Factor", type: "number", default: 1.03, attrs: { step: "0.01", min: "1.001", max: "1.2" } },
    { key: "speed", label: "Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } }
  ],
  tiltFollow: [
    { key: "maxAngle", label: "Max Angle (°)", type: "number", default: 3, attrs: { step: "0.5", min: "0.5", max: "15" } },
    { key: "smoothing", label: "Smoothing", type: "number", default: 0.15, attrs: { step: "0.05", min: "0.01", max: "1" } }
  ],
  slideReveal: [
    { key: "offsetX", label: "Offset X (px)", type: "number", default: 0, attrs: { step: "5" } },
    { key: "offsetY", label: "Offset Y (px)", type: "number", default: 20, attrs: { step: "5" } },
    { key: "durationFrames", label: "Duration (frames)", type: "number", default: 20, attrs: { step: "1", min: "1" } },
    { key: "easing", label: "Easing", type: "select", default: "easeOutCubic" },
    { key: "delay", label: "Delay (frames)", type: "number", default: 0, attrs: { step: "1", min: "0" } }
  ],
  embers: [
    { key: "count", label: "Count", type: "number", default: 12, attrs: { step: "1", min: "1", max: "50" } },
    { key: "speed", label: "Speed", type: "number", default: 0.5, attrs: { step: "0.1", min: "0.1" } },
    { key: "color", label: "Color", type: "color", default: "#FF6600" },
    { key: "alpha", label: "Alpha", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "size", label: "Size (px)", type: "number", default: 2, attrs: { step: "0.5", min: "0.5", max: "10" } }
  ],
  runeGlow: [
    { key: "dots", label: "Dots", type: "number", default: 3, attrs: { step: "1", min: "1", max: "12" } },
    { key: "speed", label: "Speed", type: "number", default: 1.2, attrs: { step: "0.1", min: "0.1" } },
    { key: "color", label: "Color 1", type: "color", default: "#44DDFF" },
    { key: "color2", label: "Color 2", type: "color", default: "#8844FF" },
    { key: "radius", label: "Dot Radius (px)", type: "number", default: 3, attrs: { step: "0.5", min: "0.5", max: "10" } },
    { key: "alpha", label: "Alpha", type: "number", default: 0.7, attrs: { step: "0.05", min: "0", max: "1" } }
  ],
  ripple: [
    { key: "rings", label: "Max Rings", type: "number", default: 3, attrs: { step: "1", min: "1", max: "10" } },
    { key: "interval", label: "Spawn Interval (frames)", type: "number", default: 30, attrs: { step: "5", min: "5" } },
    { key: "speed", label: "Speed", type: "number", default: 1.5, attrs: { step: "0.1", min: "0.1" } },
    { key: "color", label: "Color", type: "color", default: "#44DDFF" },
    { key: "alpha", label: "Alpha", type: "number", default: 0.4, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "lineWidth", label: "Line Width", type: "number", default: 1.5, attrs: { step: "0.5", min: "0.5", max: "5" } }
  ],
  frostEdge: [
    { key: "segments", label: "Segments", type: "number", default: 20, attrs: { step: "1", min: "5", max: "60" } },
    { key: "maxLength", label: "Max Length (px)", type: "number", default: 15, attrs: { step: "1", min: "3", max: "50" } },
    { key: "color", label: "Color", type: "color", default: "#AADDFF" },
    { key: "alpha", label: "Alpha", type: "number", default: 0.5, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "growSpeed", label: "Grow Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } }
  ],
  shadowLift: [
    { key: "offsetY", label: "Offset Y (px)", type: "number", default: 6, attrs: { step: "1", min: "1", max: "20" } },
    { key: "blur", label: "Blur", type: "number", default: 6, attrs: { step: "1", min: "1", max: "20" } },
    { key: "alpha", label: "Alpha", type: "number", default: 0.35, attrs: { step: "0.05", min: "0", max: "1" } },
    { key: "color", label: "Color", type: "color", default: "#000000" },
    { key: "durationFrames", label: "Duration (frames)", type: "number", default: 12, attrs: { step: "1", min: "1" } },
    { key: "easing", label: "Easing", type: "select", default: "easeOutCubic" }
  ],
  "tween-prop": [
    { key: "attribute", label: "Attribute", type: "select", default: "alpha", options: [
      { value: "alpha", label: "Alpha (Opacity)" },
      { value: "rotation", label: "Rotation" }
    ] },
    { key: "from", label: "From", type: "number", default: 0.85, attrs: { step: "0.01" } },
    { key: "to", label: "To", type: "number", default: 1, attrs: { step: "0.01" } },
    { key: "period", label: "Period (ms)", type: "number", default: 1500, attrs: { min: "100", step: "100" } },
    { key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" }
  ],
  "tween-tint": [
    { key: "fromColor", label: "From", type: "color", default: "#ffffff" },
    { key: "toColor", label: "To", type: "color", default: "#ffcc88" },
    { key: "mode", label: "Interpolation", type: "select", default: "oklch", options: "interpolation" },
    { key: "period", label: "Period (ms)", type: "number", default: 3e3, attrs: { min: "100", step: "100" } },
    { key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" }
  ],
  "tween-scale": [
    { key: "fromScale", label: "From", type: "number", default: 0.95, attrs: { step: "0.01", min: "0.01" } },
    { key: "toScale", label: "To", type: "number", default: 1.05, attrs: { step: "0.01", min: "0.01" } },
    { key: "period", label: "Period (ms)", type: "number", default: 2e3, attrs: { min: "100", step: "100" } },
    { key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" }
  ]
}, ki = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, Pi = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, Cs = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, zb = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function Kb(e, t) {
  var o;
  const n = ((o = e.querySelector(".ti-effect__type")) == null ? void 0 : o.value) ?? "float", i = t[n], r = { name: n };
  if (i)
    for (const s of i) {
      const a = e.querySelector(`.ti-effect__${s.key}`);
      if (a)
        if (s.type === "color")
          r[s.key] = a.value;
        else if (s.type === "select")
          r[s.key] = a.value;
        else {
          const c = Number.parseFloat(a.value);
          Number.isNaN(c) || (r[s.key] = c);
        }
    }
  return r;
}
l(Kb, "readEffectSlot");
function Yb(e) {
  var u, d, f, h, m, g, p, v, b, w, S, E, I, T;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? Pi.fromColor, A = ((p = e.querySelector(".ti-click__to-color")) == null ? void 0 : p.value) ?? ((v = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : v.value) ?? Pi.toColor, M = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: A, mode: M, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((w = e.querySelector(".ti-click__from-scale")) == null ? void 0 : w.value), A = Number.parseFloat((S = e.querySelector(".ti-click__to-scale")) == null ? void 0 : S.value);
    return Number.isNaN(L) || Number.isNaN(A) || L <= 0 || A <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: A, ...o };
  }
  const s = ((E = e.querySelector(".ti-click__attribute")) == null ? void 0 : E.value) ?? ki.attribute, a = Number.parseFloat((I = e.querySelector(".ti-click__from")) == null ? void 0 : I.value), c = Number.parseFloat((T = e.querySelector(".ti-click__to")) == null ? void 0 : T.value);
  return Number.isNaN(a) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: s, from: a, to: c, ...o };
}
l(Yb, "readClickSlot");
function Xm(e, t) {
  var o, s, a;
  const n = ((s = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : s.trim()) || null, i = ((a = e.querySelector(".ti-cursor-check")) == null ? void 0 : a.checked) ?? !1, r = {
    always: Vl(e, "ti-always-slot", t),
    idle: Vl(e, "ti-idle-slot", t),
    hover: Vl(e, "ti-hover-slot", t),
    click: Hx(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
l(Xm, "readTileAnimationFormConfig");
function Vl(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = Kb(r, n);
    o && i.push(o);
  }
  return i;
}
l(Vl, "readAllEffectSlots");
function Hx(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Yb(n);
    i && t.push(i);
  }
  return t;
}
l(Hx, "readAllClickConfigs");
const os = "eidolon-utilities", Qm = "tile-animations", qx = "tile-interactions", jx = "idle-animation";
let Ui = null;
function Ux({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (Ui) {
      Zm(i);
      return;
    }
    const o = Xm(t, ra);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (Ui = new vi(r, o), Ui.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    Zm();
    const r = Xm(t, ra), o = Wx(r), s = {
      [`flags.${os}.-=${Qm}`]: null,
      [`flags.${os}.-=${qx}`]: null,
      [`flags.${os}.-=${jx}`]: null
    };
    e.update(s).then(() => {
      if (o)
        return e.update({ [`flags.${os}.${Qm}`]: r });
    });
  });
}
l(Ux, "bindTileAnimationSectionActions");
function Wx(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
l(Wx, "hasTileAnimationFormData");
function Zm(e = null) {
  Ui && (Ui.detach(), Ui = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
l(Zm, "stopPreview");
function Vx(e, t) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Options", n.appendChild(i), e.appendChild(n);
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = "Pointer cursor on hover";
  const s = document.createElement("input");
  s.type = "checkbox", s.classList.add("ti-cursor-check"), s.checked = t.cursor ?? !1, r.append(o, s), e.appendChild(r);
}
l(Vx, "appendInteractionOptions");
function Gx(e, t) {
  const n = document.createElement("p");
  n.classList.add("idle-anim__hint"), n.textContent = "Execute a macro when clicked. Drag a macro here or paste its UUID.", e.appendChild(n);
  const i = document.createElement("div");
  i.classList.add("form-group", "ti-macro");
  const r = document.createElement("label");
  r.textContent = "Macro", i.appendChild(r);
  const o = document.createElement("input");
  o.type = "text", o.classList.add("ti-macro__uuid"), o.placeholder = "Drag a macro here or paste UUID", o.value = t.macro ?? "", i.appendChild(o);
  const s = document.createElement("button");
  s.type = "button", s.classList.add("ti-macro__clear"), s.innerHTML = '<i class="fa-solid fa-xmark"></i>', s.title = "Clear macro", s.addEventListener("click", () => {
    o.value = "";
  }), i.appendChild(s), Kx(i, o), e.appendChild(i);
}
l(Gx, "appendMacroField");
function zx(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
l(zx, "appendPreviewActions");
function Kx(e, t) {
  e.addEventListener("dragover", (n) => {
    n.preventDefault(), n.dataTransfer.dropEffect = "link";
  }), e.addEventListener("drop", (n) => {
    n.preventDefault();
    try {
      const i = n.dataTransfer.getData("text/plain"), r = JSON.parse(i);
      r.type === "Macro" && r.uuid && (t.value = r.uuid);
    } catch {
    }
  });
}
l(Kx, "bindMacroDrop");
let K = null;
function Gl() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
l(Gl, "clearInsertIndicators");
function eh(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
l(eh, "setDragActive");
function oa(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
l(oa, "notifyReorder");
function Jb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    K = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), eh(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!K || K.group !== t || K.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), s = o.top + o.height / 2, a = r.clientY < s ? "before" : "after";
    (K.insertTarget !== e || K.insertMode !== a) && (Gl(), e.classList.add(a === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), K.insertTarget = e, K.insertMode = a);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (K == null ? void 0 : K.insertTarget) === e && (K.insertTarget = null, K.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), Gl(), !K || K.group !== t || K.card === e) return;
    const o = K.card, s = K.sourceContainer, a = e.parentElement;
    K.insertMode === "after" ? a.insertBefore(o, e.nextSibling) : a.insertBefore(o, e), oa(a, o), s !== a && oa(s, o), K = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), Gl(), eh(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    K = null;
  });
}
l(Jb, "makeDraggable");
function Xb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !K || K.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !K || K.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !K || K.group !== t) return;
    const r = K.card, o = K.sourceContainer;
    e.appendChild(r), oa(e, r), o !== e && oa(o, r), K = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
l(Xb, "makeDropContainer");
function Ai(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("select");
  o.classList.add(t);
  for (const s of n) {
    const a = document.createElement("option");
    a.value = s.value, a.textContent = s.label, s.selected && (a.selected = !0), o.appendChild(a);
  }
  return i.append(r, o), i;
}
l(Ai, "buildSelectGroup");
function Oi(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const s = document.createElement("input");
  s.type = "number", s.classList.add(t), s.value = String(n);
  for (const [a, c] of Object.entries(i)) s.setAttribute(a, c);
  return r.append(o, s), r;
}
l(Oi, "buildNumberGroup");
function wu(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("div");
  o.classList.add("idle-anim__color-wrapper");
  const s = document.createElement("input");
  s.type = "color", s.classList.add(t), s.value = n;
  const a = document.createElement("input");
  return a.type = "text", a.classList.add(`${t}-text`), a.value = n, a.maxLength = 7, s.addEventListener("input", () => {
    a.value = s.value;
  }), a.addEventListener("change", () => {
    /^#[0-9a-f]{6}$/i.test(a.value) && (s.value = a.value);
  }), o.append(s, a), i.append(r, o), i;
}
l(wu, "buildColorGroup");
function th(e) {
  if (!e) return "";
  const t = e.name ?? "float";
  if (t === "tween-prop")
    return `Tween ${e.attribute ?? "alpha"} ${e.from ?? "?"}→${e.to ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tween-tint")
    return `Tween Tint ${e.fromColor ?? "?"}→${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tween-scale") {
    const i = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", r = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `Tween Scale ${i}→${r} (${e.period ?? "?"}ms)`;
  }
  const n = Gb.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
l(th, "summarizeEffectConfig");
function nh(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", a = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${a} (${e.period ?? "?"}ms)`;
  }
  const r = zb.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
l(nh, "summarizeClickConfig");
function yl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
l(yl, "renumberSlots");
function ih(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = dd(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const a = document.createElement("i");
  a.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = nh(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", s.append(a, c, u, d), o.appendChild(s);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const h = document.createElement("div");
  h.classList.add("idle-anim__range-row"), h.appendChild(Ai("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), h.appendChild(Ai("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("idle-anim__type-fields"), f.appendChild(m);
  function g(w, S) {
    if (m.innerHTML = "", w === "tile-tint") {
      const E = cr(), I = S.fromColor ?? Pi.fromColor, T = S.toColor ?? Pi.toColor, L = S.mode ?? "oklch", A = document.createElement("div");
      A.classList.add("idle-anim__range-row"), A.appendChild(wu("From", "ti-click__from-color", I)), A.appendChild(wu("To", "ti-click__to-color", T)), m.appendChild(A), m.appendChild(Ai(
        "Interpolation",
        "ti-click__color-mode",
        E.map((M) => ({ value: M, label: M, selected: M === L }))
      ));
    } else if (w === "tile-scale") {
      const E = S.fromScale ?? Cs.fromScale, I = S.toScale ?? Cs.toScale, T = document.createElement("div");
      T.classList.add("idle-anim__range-row"), T.appendChild(Oi("From", "ti-click__from-scale", E, { step: "0.01", min: "0.01" })), T.appendChild(Oi("To", "ti-click__to-scale", I, { step: "0.01", min: "0.01" })), m.appendChild(T);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const E = S.attribute ?? ki.attribute, I = S.from ?? ki.from, T = S.to ?? ki.to;
      m.appendChild(Ai(
        "Attribute",
        "ti-click__attribute",
        zb.map((A) => ({ value: A.value, label: A.label, selected: A.value === E }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(Oi("From", "ti-click__from", I, { step: "0.01" })), L.appendChild(Oi("To", "ti-click__to", T, { step: "0.01" })), m.appendChild(L);
    }
  }
  l(g, "renderTypeFields"), g(n, e);
  const p = e.period ?? (n === "tile-tint" ? Pi.period : ki.period), v = e.easing ?? "easeOutCubic";
  f.appendChild(Oi("Period (ms)", "ti-click__period", p, { min: "50", step: "50" })), f.appendChild(Ai(
    "Easing",
    "ti-click__easing",
    r.map((w) => ({ value: w, label: w, selected: w === v }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const w = b.value;
    g(w, w === "tile-tint" ? Pi : w === "tile-scale" ? Cs : ki);
  }), s.addEventListener("click", (w) => {
    if (!w.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const S = Yb(o);
      S && (u.textContent = nh(S));
    }
  }), d.addEventListener("click", (w) => {
    w.stopPropagation();
    const S = o.parentElement;
    o.remove(), S && yl(S, "ti-click-slot", "Animation");
  }), Jb(o, { dropGroup: "click" }), o;
}
l(ih, "buildClickSlot");
function rh(e, t, n, i) {
  const r = e.name ?? "float", o = dd(), s = cr(), a = document.createElement("div");
  a.classList.add("idle-anim__slot", "is-collapsed", n), a.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = th(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), a.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(Yx(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function p(b, w) {
    g.innerHTML = "";
    const S = ra[b];
    if (S)
      for (const E of S) {
        const I = w[E.key] ?? E.default;
        if (E.type === "color")
          g.appendChild(wu(E.label, `ti-effect__${E.key}`, I));
        else if (E.type === "select") {
          let T;
          E.options === "interpolation" ? T = s.map((L) => ({ value: L, label: L, selected: L === I })) : Array.isArray(E.options) ? T = E.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === I })) : T = o.map((L) => ({ value: L, label: L, selected: L === I })), g.appendChild(Ai(E.label, `ti-effect__${E.key}`, T));
        } else
          g.appendChild(Oi(E.label, `ti-effect__${E.key}`, I, E.attrs ?? {}));
      }
  }
  l(p, "renderParams"), p(r, e), a.appendChild(m);
  const v = a.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    p(v.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (a.classList.toggle("is-collapsed"), a.classList.contains("is-collapsed"))) {
      const w = Kb(a, ra);
      w && (f.textContent = th(w));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const w = a.parentElement;
    a.remove(), w && yl(w, n, i);
  }), Jb(a, { dropGroup: "effect" }), a;
}
l(rh, "buildEffectSlot");
function Yx(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const a of Gb) {
    const c = document.createElement("option");
    c.value = a.value, c.textContent = a.label, a.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const a of Bx) {
    const c = document.createElement("option");
    c.value = a.value, c.textContent = a.label, a.value === e && (c.selected = !0), s.appendChild(c);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
l(Yx, "buildEffectTypeSelect");
function Jx(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const a = r.querySelectorAll(".ti-click-slot").length, c = ih(Cs, a);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const s = document.createElement("p");
  s.classList.add("idle-anim__hint"), s.textContent = "One-shot animation on click.", e.appendChild(s);
  for (let a = 0; a < t.length; a++)
    r.appendChild(ih(t[a], a));
  return e.appendChild(r), Xb(r, {
    dropGroup: "click",
    onDrop() {
      yl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
l(Jx, "appendClickSection");
const Xx = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
function zl(e, {
  heading: t,
  hint: n,
  configs: i,
  slotClass: r,
  titlePrefix: o,
  dropGroup: s,
  defaultEffect: a
}) {
  const c = document.createElement("div");
  c.classList.add("ti-section-heading");
  const u = document.createElement("h3");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("div");
  d.classList.add("idle-anim__slots", `${r}s`);
  const f = document.createElement("button");
  f.type = "button", f.classList.add("ti-section-heading__add"), f.innerHTML = '<i class="fa-solid fa-plus"></i>', f.title = `Add ${t.toLowerCase()} effect`, f.addEventListener("click", () => {
    const m = d.querySelectorAll(`.${r}`).length, g = rh(a, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(rh(i[m], m, r, o));
  return e.appendChild(d), Xb(d, {
    dropGroup: s,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of Xx)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      yl(d, r, o);
    }
  }), d;
}
l(zl, "buildEffectCategory");
const Qx = "eidolon-idle-animation", Zx = "fa-solid fa-wave-pulse";
function e_(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
l(e_, "getPlaceableDocument");
function t_(e) {
  const t = Rb(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  return n.classList.add("eidolon-tile-interactions"), zl(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), zl(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), zl(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  }), Jx(n, t.click ?? []), Vx(n, t), Gx(n, t), zx(n), n;
}
l(t_, "buildSectionContent");
function Qb(e, t) {
  var a;
  const n = ge(t);
  if (!n) return;
  const i = e_(e);
  if (!i) return;
  const r = od(e, n, Qx, "Animations", Zx);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = t_(i);
  r.appendChild(s), (a = e.setPosition) == null || a.call(e, { height: "auto" }), Ux({ doc: i, section: s, parentForm: o });
}
l(Qb, "renderAnimationSection");
P("idle-animations.loop-runner");
const sa = /* @__PURE__ */ new Map();
function Zb(e) {
  const t = sa.get(e);
  t && (t.controller.abort(), sa.delete(e), t.restore());
}
l(Zb, "stopLoopByKey");
function ev(e) {
  const t = `${e}::`;
  for (const n of [...sa.keys()])
    n.startsWith(t) && Zb(n);
}
l(ev, "stopLoopsForTile");
function tv() {
  for (const e of [...sa.keys()])
    Zb(e);
}
l(tv, "stopAllLoops");
const Od = "eidolon-utilities", nv = P("tile-interactions"), n_ = oe("tile-interactions", { logger: nv }), iv = ["tile-animations", "tile-interactions", "idle-animation"];
function i_() {
  tv(), pl();
}
l(i_, "onCanvasTearDown");
function r_() {
  tv(), pl();
}
l(r_, "onCanvasReady$3");
function o_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Od];
  !n || !iv.some((o) => o in n || `-=${o}` in n) || (ev(e.id), Bb(e));
}
l(o_, "onUpdateTile");
function s_(e) {
  Bb(e);
}
l(s_, "onCreateTile");
function a_(e) {
  ev(e.id), Fx(e);
}
l(a_, "onDeleteTile");
function l_(e, t) {
  Qb(e, t);
}
l(l_, "onRenderTileConfig");
function c_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Od];
  !n || !iv.some((o) => o in n || `-=${o}` in n) || Hb(e);
}
l(c_, "onUpdateDrawing");
function u_(e) {
  Hb(e);
}
l(u_, "onCreateDrawing");
function d_(e) {
  Rx(e);
}
l(d_, "onDeleteDrawing");
function f_(e, t) {
  Qb(e, t);
}
l(f_, "onRenderDrawingConfig");
function m_() {
  return n_.run(() => {
    Hooks.on("canvasTearDown", i_), Hooks.on("canvasReady", r_), Hooks.on("createTile", s_), Hooks.on("updateTile", o_), Hooks.on("deleteTile", a_), Hooks.on("renderTileConfig", l_), Hooks.on("createDrawing", u_), Hooks.on("updateDrawing", c_), Hooks.on("deleteDrawing", d_), Hooks.on("renderDrawingConfig", f_), Hooks.once("ready", () => {
      const e = game.modules.get(Od);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: pl,
        refresh: Dx
      }, nv.info("Tile Interactions API registered."));
    });
  });
}
l(m_, "registerTileInteractionHooks");
m_();
const aa = /* @__PURE__ */ new Map(), h_ = P("door-links.behavior-registry");
function Md(e, t) {
  aa.has(e) && h_.warn("Door-link behavior already registered; overwriting.", { name: e }), aa.set(e, t);
}
l(Md, "registerBehavior");
function rv(e) {
  return aa.get(e);
}
l(rv, "getBehavior");
function la() {
  return aa;
}
l(la, "getAllBehaviors");
const g_ = {
  label: "Reflect",
  icon: "fa-solid fa-arrows-left-right",
  description: "Wall fully disappears when door opens.",
  highlightColor: 16739115,
  apply() {
    return { light: 0, move: 0, sight: 0, sound: 0 };
  },
  revert(e, t) {
    return { ...t };
  }
}, p_ = {
  label: "Pass-thru",
  icon: "fa-solid fa-person-walking-dashed-line-arrow-right",
  description: "Wall allows movement when door opens, keeps other restrictions.",
  highlightColor: 14263361,
  apply(e, t) {
    return { light: t.light, move: 0, sight: t.sight, sound: t.sound };
  },
  revert(e, t) {
    return { ...t };
  }
}, Yr = "eidolon-utilities", Eu = "door-links", ov = "door-link-default";
function Mt(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Yr]) == null ? void 0 : n[Eu]) ?? {};
}
l(Mt, "getDoorLinks");
function Jr(e, t) {
  const n = { [`flags.${Yr}.${Eu}`]: t }, i = Mt(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${Yr}.${Eu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
l(Jr, "setDoorLinks");
function y_(e, t) {
  const n = Mt(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const a = s.filter((c) => c !== t);
    a.length !== s.length && (i = !0), a.length > 0 && (r[o] = a);
  }
  return i ? Jr(e, r) : null;
}
l(y_, "removeWallFromAllLinks");
function Nd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Yr]) == null ? void 0 : n[ov]) ?? null;
}
l(Nd, "getDefaultState");
function sv(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${Yr}.${ov}`]: t }, { render: !1 });
}
l(sv, "captureDefaultState");
function av(e) {
  return Nd(e) ? Promise.resolve() : sv(e);
}
l(av, "ensureDefaultState");
const b_ = P("door-links.controller");
async function lv(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = Mt(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let a = null;
  for (const c of r) {
    const u = rv(c);
    if (!u) {
      b_.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = Nd(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            s.push({ _id: f, ...g });
          } else {
            a || (a = v_(n, e.id));
            const g = a.get(f);
            if ((g == null ? void 0 : g.length) > 0)
              continue;
            const p = u.revert(h, m);
            s.push({ _id: f, ...p });
          }
      }
  }
  s.length > 0 && await n.updateEmbeddedDocuments("Wall", s);
}
l(lv, "onDoorStateChange");
function v_(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = Mt(i);
    for (const o of Object.values(r))
      for (const s of o)
        n.has(s) || n.set(s, []), n.get(s).push(i);
  }
  return n;
}
l(v_, "buildReverseIndex");
const Xr = /* @__PURE__ */ new WeakMap(), ca = /* @__PURE__ */ new Set();
function xd(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  Tu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [s, a, c, u] = e.document.c, d = s - e.x, f = a - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), p = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const w of p)
    g.lineStyle(w.w, n, w.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const v = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const w = {
      elapsed: 0,
      fn: /* @__PURE__ */ l((S) => {
        w.elapsed += S;
        const E = (Math.sin(w.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * E);
      }, "fn")
    };
    canvas.app.ticker.add(w.fn), v.pulseData = w, ca.add(w);
  }
  return Xr.set(e, v), !0;
}
l(xd, "highlightWall");
function Tu(e) {
  var n, i;
  if (!e) return;
  const t = Xr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), ca.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Xr.delete(e));
}
l(Tu, "removeWallHighlight");
function cv() {
  var t, n, i;
  for (const r of ca)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  ca.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Xr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Xr.delete(r));
    }
}
l(cv, "clearWallHighlights");
let Bn = null;
function S_(e) {
  var p, v, b, w, S;
  Bn && Bn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: s } = e;
  let a = null;
  (p = canvas.walls) == null || p.activate();
  for (const E of ((v = canvas.walls) == null ? void 0 : v.controlled) ?? [])
    (b = E.release) == null || b.call(E);
  const c = /* @__PURE__ */ l((E, I) => {
    var A, M, _;
    if (!I) return;
    const T = E.document ?? E;
    if (s && T.id === s) {
      (A = ui.notifications) == null || A.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(T.id)) {
      (M = E.release) == null || M.call(E), n == null || n(T);
      return;
    }
    (_ = E.release) == null || _.call(E), t(T);
  }, "onControl"), u = /* @__PURE__ */ l((E, I) => {
    I ? (a = E, xd(E, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : a === E && (Tu(E), a = null);
  }, "onHover"), d = /* @__PURE__ */ l((E) => {
    E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ l((E) => {
    E.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (w = canvas.stage) == null || w.addEventListener("rightclick", f), (S = ui.notifications) == null || S.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var E;
    Bn && (Bn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (E = canvas.stage) == null || E.removeEventListener("rightclick", f), a && (Tu(a), a = null), i == null || i());
  }
  return l(g, "cancel"), Bn = { cancel: g }, { cancel: g };
}
l(S_, "enterWallPickMode");
function w_() {
  Bn && Bn.cancel();
}
l(w_, "cancelWallPickMode");
function E_(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
l(E_, "formatWallCoords");
function T_(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
l(T_, "shortWallId");
function uv(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
l(uv, "collectLinkedWallIds");
function C_(e) {
  const t = e.sight ?? 20, n = e.move ?? 20;
  if (t === 0) return { label: "Invisible Wall", cssClass: "dl-pill--invisible" };
  if (t === 10) return { label: "Terrain Wall", cssClass: "dl-pill--terrain" };
  if ([30, 40].includes(t)) return { label: "Window", cssClass: "dl-pill--window" };
  if (n === 0 && e.door === 0) return { label: "Ethereal Wall", cssClass: "dl-pill--ethereal" };
  if (e.door === 1) {
    const i = e.ds ?? 0;
    return i === 2 ? { label: "Locked Door", cssClass: "dl-pill--door-locked" } : i === 1 ? { label: "Open Door", cssClass: "dl-pill--door-open" } : { label: "Door", cssClass: "dl-pill--door" };
  }
  if (e.door === 2) {
    const i = e.ds ?? 0;
    return i === 2 ? { label: "Locked Secret Door", cssClass: "dl-pill--door-locked" } : i === 1 ? { label: "Open Secret Door", cssClass: "dl-pill--secret-open" } : { label: "Secret Door", cssClass: "dl-pill--secret" };
  }
  return { label: "Basic Wall", cssClass: "dl-pill--wall" };
}
l(C_, "classifyWall");
function L_(e, t) {
  let n = !1;
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const s = o.filter((a) => t(a));
    s.length !== o.length && (n = !0), s.length > 0 && (i[r] = s);
  }
  return {
    links: i,
    pruned: n
  };
}
l(L_, "pruneDoorLinks");
async function I_({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ l(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = uv(n), o = [];
  for (const s of e) {
    const a = s == null ? void 0 : s.document;
    !a || a.id === t || r.has(a.id) || (await i(a), r.add(a.id), o.push(a));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
l(I_, "addSelectedWallsToBehavior");
async function k_({
  links: e = {},
  getWall: t,
  captureDefaultState: n = /* @__PURE__ */ l(async () => {
  }, "captureDefaultState")
} = {}) {
  let i = 0;
  for (const r of Object.values(e))
    for (const o of r) {
      const s = t == null ? void 0 : t(o);
      s && (await n(s), i++);
    }
  return { count: i };
}
l(k_, "recaptureLinkedWallDefaults");
function A_({
  wallIds: e = [],
  getWall: t,
  canvasWalls: n = ((r) => (r = globalThis.canvas) == null ? void 0 : r.walls)(),
  notifications: i = ((o) => (o = globalThis.ui) == null ? void 0 : o.notifications)()
} = {}) {
  var u, d, f, h;
  if (!Array.isArray(e) || e.length === 0)
    return (u = i == null ? void 0 : i.info) == null || u.call(i, "No walls to select."), { selected: 0, deselected: !1 };
  (d = n == null ? void 0 : n.activate) == null || d.call(n);
  const s = e.map((m) => {
    var g;
    return (g = t == null ? void 0 : t(m)) == null ? void 0 : g.object;
  }).filter(Boolean);
  if (s.length > 0 && s.every((m) => m.controlled)) {
    for (const m of s) m.release();
    return { selected: 0, deselected: !0 };
  }
  (f = n == null ? void 0 : n.releaseAll) == null || f.call(n);
  let c = 0;
  for (const m of s)
    m.control({ releaseOthers: !1 }), c++;
  return (h = i == null ? void 0 : i.info) == null || h.call(i, `Selected ${c} wall(s).`), { selected: c, deselected: !1 };
}
l(A_, "selectLinkedWallPlaceables");
function O_({
  links: e = {},
  getWall: t,
  behaviors: n,
  highlightWall: i,
  defaultColor: r = 16739115
} = {}) {
  var s, a;
  let o = 0;
  for (const [c, u] of Object.entries(e)) {
    const d = ((a = (s = n == null ? void 0 : n.get) == null ? void 0 : s.call(n, c)) == null ? void 0 : a.highlightColor) ?? r;
    for (const f of u) {
      const h = t == null ? void 0 : t(f), m = h == null ? void 0 : h.object;
      m && (i(m, { color: d }), o++);
    }
  }
  return { highlighted: o };
}
l(O_, "highlightLinkedWalls");
function _d(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, p;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((p = globalThis.keyboard) != null && p.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = C_(e);
  r.classList.add(s), r.title = o;
  const a = document.createElement("div");
  a.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${T_(e.id)}  ${E_(e)}`, a.appendChild(c);
  const u = Nd(e);
  if (u) {
    const m = document.createElement("span");
    m.classList.add("dl-wall-entry__defaults"), m.textContent = `L:${u.light} M:${u.move} S:${u.sight} Snd:${u.sound}`, a.appendChild(m);
  }
  const d = document.createElement("span");
  d.classList.add("dl-wall-entry__actions");
  const f = document.createElement("button");
  f.type = "button", f.classList.add("dl-wall-entry__btn"), f.innerHTML = '<i class="fa-solid fa-eye"></i>', f.title = "Highlight on canvas", f.addEventListener("click", (m) => {
    var p;
    m.stopPropagation();
    const g = e.object;
    g && xd(g, { color: ((p = la().get(t)) == null ? void 0 : p.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(a, d), r;
}
l(_d, "buildWallEntry");
function ua(e) {
  if (!e) return {};
  const t = {};
  for (const n of e.querySelectorAll(".dl-behavior-section")) {
    const i = n.dataset.behavior, r = [];
    for (const o of n.querySelectorAll(".dl-wall-entry"))
      o.dataset.wallId && r.push(o.dataset.wallId);
    r.length > 0 && (t[i] = r);
  }
  return t;
}
l(ua, "readLinksFromDOM");
const pt = "eidolon-door-links";
function M_(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const { count: a, wallList: c } = N_(s, t, n);
  function u() {
    const f = c.querySelectorAll(".dl-wall-entry");
    a.textContent = `(${f.length})`;
  }
  l(u, "updateCount");
  function d(f, h) {
    u(), o();
  }
  l(d, "handleRemove");
  for (const f of n) {
    const h = r.walls.get(f);
    h && c.appendChild(_d(h, e, i, d));
  }
  return x_(s, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), __(s, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), $_(s, c, r), s;
}
l(M_, "buildBehaviorSection");
function N_(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("dl-behavior-section__header");
  const r = document.createElement("i");
  r.className = t.icon;
  const o = document.createElement("span");
  o.classList.add("dl-behavior-section__title"), o.textContent = t.label;
  const s = document.createElement("span");
  s.classList.add("dl-behavior-section__count"), s.textContent = `(${n.length})`;
  const a = document.createElement("span");
  a.classList.add("dl-behavior-section__header-actions"), a.append(
    Kl("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
    Kl("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
    Kl("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
  ), i.append(r, o, s, a), e.appendChild(i);
  const c = document.createElement("p");
  c.classList.add("dl-behavior-section__desc"), c.textContent = t.description, e.appendChild(c);
  const u = document.createElement("div");
  return u.classList.add("dl-behavior-section__walls"), e.appendChild(u), { count: s, wallList: u };
}
l(N_, "appendBehaviorSectionChrome");
function Kl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
l(Kl, "createHeaderButton");
function x_(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var a;
  (a = e.querySelector(".dl-pick-wall")) == null || a.addEventListener("click", (c) => {
    c.stopPropagation(), S_({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ l(() => uv(ua(e.closest(`.${pt}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ l(async (u) => {
        await av(u), t.appendChild(_d(u, n, i, s)), o(), r();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ l((u) => {
        const d = e.closest(`.${pt}`), f = d == null ? void 0 : d.querySelector(`.dl-wall-entry[data-wall-id="${u.id}"]`);
        if (f) {
          f.remove();
          for (const h of d.querySelectorAll(".dl-behavior-section")) {
            const m = h.querySelectorAll(".dl-wall-entry");
            h.querySelector(".dl-behavior-section__count").textContent = `(${m.length})`;
          }
          r();
        }
      }, "onUnpick")
    });
  });
}
l(x_, "bindPickButton");
function __(e, t, {
  behaviorDef: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var a;
  (a = e.querySelector(".dl-add-selected")) == null || a.addEventListener("click", async (c) => {
    var f, h, m, g;
    c.stopPropagation();
    const u = ((f = canvas.walls) == null ? void 0 : f.controlled) ?? [];
    if (u.length === 0) {
      (h = ui.notifications) == null || h.warn("No walls selected. Select walls on the canvas first.");
      return;
    }
    const d = await I_({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: ua(e.closest(`.${pt}`)),
      ensureDefaultState: av
    });
    for (const p of d.addedDocs)
      t.appendChild(_d(p, e.dataset.behavior, i, s));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
l(__, "bindAddSelectedButton");
function $_(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((s) => s.dataset.wallId);
    A_({
      wallIds: o,
      getWall: /* @__PURE__ */ l((s) => n.walls.get(s), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
l($_, "bindSelectAllButton");
function mr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(pt);
  const r = Mt(e), { links: o, pruned: s } = L_(r, (m) => t.walls.has(m));
  s && Jr(e, o);
  const a = la(), c = /* @__PURE__ */ l(() => {
    const m = ua(i);
    Jr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of a) {
    const p = o[m] ?? [];
    i.appendChild(M_(m, g, p, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var v;
    m.stopPropagation();
    const g = ua(i), p = await k_({
      links: g,
      getWall: /* @__PURE__ */ l((b) => t.walls.get(b), "getWall"),
      captureDefaultState: sv
    });
    (v = ui.notifications) == null || v.info(`Re-captured defaults for ${p.count} linked wall(s).`), n();
  }), i.appendChild(u), O_({
    links: o,
    getWall: /* @__PURE__ */ l((m) => t.walls.get(m), "getWall"),
    behaviors: la(),
    highlightWall: xd
  });
  const d = /* @__PURE__ */ l((m, g) => {
    var b;
    const p = ((b = m.document) == null ? void 0 : b.id) ?? m.id, v = i.querySelector(`.dl-wall-entry[data-wall-id="${p}"]`);
    v && v.classList.toggle("dl-wall-entry--selected", g);
  }, "syncSelection"), f = Hooks.on("controlWall", d);
  i._dlSelectionHookId = f;
  for (const m of i.querySelectorAll(".dl-wall-entry")) {
    const g = t.walls.get(m.dataset.wallId);
    (h = g == null ? void 0 : g.object) != null && h.controlled && m.classList.add("dl-wall-entry--selected");
  }
  return i;
}
l(mr, "buildDoorLinksContent");
const ss = "eidolon-door-links", P_ = "Links", D_ = "fa-solid fa-link";
function F_(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
l(F_, "findV2Body");
function R_(e, t, n, i) {
  const r = F_(t);
  if (!r) return !1;
  if (r.querySelector(`.${pt}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const a = /* @__PURE__ */ l(() => {
    var c;
    (c = o.querySelector(`.${pt}`)) == null || c.remove(), o.appendChild(mr(n, i, a));
  }, "refresh");
  return o.appendChild(mr(n, i, a)), r.appendChild(o), !0;
}
l(R_, "injectAsFieldset");
function B_(e, t, n, i) {
  var a;
  const r = od(e, t, ss, P_, D_);
  if (!r) return !1;
  if (e._eidolonActiveTab === ss && Yu(e, ss), r.querySelector(`.${pt}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ l(() => {
    var c;
    e._eidolonActiveTab = ss, (c = r.querySelector(`.${pt}`)) == null || c.remove(), r.appendChild(mr(n, i, s));
  }, "refresh");
  return r.appendChild(mr(n, i, s)), (a = e.setPosition) == null || a.call(e, { height: "auto" }), !0;
}
l(B_, "injectAsTab");
function H_(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${pt}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const a = /* @__PURE__ */ l(() => {
    var d;
    (d = o.querySelector(`.${pt}`)) == null || d.remove(), o.appendChild(mr(n, i, a));
  }, "refresh");
  o.appendChild(mr(n, i, a));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
l(H_, "injectAsFormSection");
function Yl(e, t) {
  var c;
  const n = ge(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(R_(e, n, i, r) || B_(e, n, i, r) || H_(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, a = Hooks.on(s, (u) => {
    if (u === e) {
      cv(), w_();
      const d = n.querySelector(`.${pt}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, a);
    }
  });
}
l(Yl, "renderDoorLinksTab");
const q_ = "eidolon-utilities", dv = P("door-links"), j_ = oe("door-links", { logger: dv });
function U_(e, t) {
  t.ds !== void 0 && e.door !== 0 && lv(e, t.ds);
}
l(U_, "onUpdateWall");
function W_(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && y_(i, n);
}
l(W_, "onDeleteWall");
function V_(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    Yl(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    Yl(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), Yl(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (s) => {
    s === e && i.disconnect();
  });
}
l(V_, "onRenderWallConfig$1");
async function G_(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = Mt(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(Mt(u)))
      for (const f of d)
        n.has(f) || i.add(f);
  if (i.size === 0) return;
  const r = [...i][0];
  let o = null;
  for (const u of game.scenes)
    if (u.id !== e.id && u.walls.get(r)) {
      o = u;
      break;
    }
  if (!o) return;
  const s = /* @__PURE__ */ l((u) => u.join(","), "coordKey"), a = /* @__PURE__ */ new Map();
  for (const u of e.walls)
    a.set(s(u.c), u.id);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = o.walls.get(u);
    if (!d) continue;
    const f = a.get(s(d.c));
    f && c.set(u, f);
  }
  for (const u of t) {
    const d = Mt(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((p) => {
        const v = c.get(p);
        return v ? (h = !0, v) : p;
      });
    h && await Jr(u, f);
  }
}
l(G_, "onCreateScene");
function z_() {
  cv();
}
l(z_, "onCanvasReady$2");
function K_() {
  return j_.run(() => {
    Hooks.on("updateWall", U_), Hooks.on("deleteWall", W_), Hooks.on("renderWallConfig", V_), Hooks.on("createScene", G_), Hooks.on("canvasReady", z_), Hooks.once("ready", () => {
      const e = game.modules.get(q_);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: Md,
        getBehavior: rv,
        getAllBehaviors: la,
        getDoorLinks: Mt,
        setDoorLinks: Jr,
        triggerDoor: lv
      }, dv.info("API registered.");
    });
  });
}
l(K_, "registerDoorLinksHooks");
const Qr = "eidolon-utilities", da = "tokenOccluder", oh = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function $d(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of mv(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const s = Mt(r);
    Object.values(s).some((a) => Array.isArray(a) && a.includes(n)) && i.push(o);
  }
  return i;
}
l($d, "getLinkedDoorIds");
function fv(e, t = e == null ? void 0 : e.parent) {
  var r, o, s;
  const n = $d(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Qr, da)) ?? ((s = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Qr]) == null ? void 0 : s[da]) ?? {};
  return {
    enabled: i.enabled ?? oh.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : oh.gateByLinkedDoors)
  };
}
l(fv, "getTokenOccluderConfig");
function Y_(e, t = e == null ? void 0 : e.parent) {
  const n = fv(e, t);
  if (!n.enabled) return !1;
  const i = $d(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = X_(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
l(Y_, "isTokenOccluderActive");
function J_(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Qr}.${da}`) || t != null && t(e, `flags.${Qr}.door-links`));
}
l(J_, "touchesTokenOccluderState");
function mv(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
l(mv, "getSceneWalls");
function X_(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : mv(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
l(X_, "getSceneWall");
function Pd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
l(Pd, "getTokenCenter$1");
function Q_(e) {
  const t = Pd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, a = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return e$([
    t,
    { x: s, y: c },
    { x: a, y: c },
    { x: s, y: u },
    { x: a, y: u }
  ]);
}
l(Q_, "getTokenTestPoints");
function hv(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = Z_(o, t, n, i);
  if (!s)
    return { wallId: r, blocks: !1, reason: "no-segment-intersection", intersectionRatio: null, directionalAllows: null, coords: i };
  const a = s.t1 ?? null, c = { angle: Math.atan2(n.y - t.y, n.x - t.x) };
  if (typeof (e == null ? void 0 : e.canRayIntersect) == "function") {
    const m = e.canRayIntersect(c);
    return {
      wallId: r,
      blocks: m,
      reason: m ? "intersects-and-direction-allows" : "intersects-but-direction-blocks",
      intersectionRatio: a,
      directionalAllows: m,
      coords: i,
      rayAngle: c.angle
    };
  }
  return {
    wallId: r,
    blocks: !0,
    reason: "intersects-no-direction-check",
    intersectionRatio: a,
    directionalAllows: null,
    coords: i,
    rayAngle: c.angle
  };
}
l(hv, "inspectWallIntersection");
function Z_(e, t, n, i) {
  var a, c, u, d, f, h, m, g, p, v, b;
  const r = (d = (u = (c = (a = globalThis.foundry) == null ? void 0 : a.canvas) == null ? void 0 : c.geometry) == null ? void 0 : u.edges) == null ? void 0 : d.Edge, o = (g = (m = (h = (f = globalThis.foundry) == null ? void 0 : f.canvas) == null ? void 0 : h.geometry) == null ? void 0 : m.edges) == null ? void 0 : g.PolygonVertex;
  if (e && r && (o != null && o.fromPoint)) {
    const w = new r(
      o.fromPoint(t),
      o.fromPoint(n),
      { type: "sight" }
    );
    return e.getIntersection(w) ?? null;
  }
  const s = ((b = (v = (p = globalThis.foundry) == null ? void 0 : p.utils) == null ? void 0 : v.lineLineIntersection) == null ? void 0 : b.call(
    v,
    { x: i[0], y: i[1] },
    { x: i[2], y: i[3] },
    t,
    n,
    { t1: !0 }
  )) ?? null;
  return !s || s.t0 < 0 || s.t0 > 1 || s.t1 < 0 || s.t1 > 1 ? null : s;
}
l(Z_, "getWallIntersection");
function e$(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
l(e$, "dedupePoints");
function t$({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = Pd,
  getTestPoints: o = Q_,
  inspectIntersection: s = hv
}) {
  var f;
  if (!t)
    return { occluded: !1, reason: "canvas-not-ready", visionSourceCount: 0, wallCount: 0, viewers: [] };
  if (n.length === 0)
    return { occluded: !1, reason: "no-vision-sources", visionSourceCount: 0, wallCount: 0, viewers: [] };
  if (new Set(n.map((h) => {
    var m;
    return (m = h.object) == null ? void 0 : m.id;
  }).filter(Boolean)).has(e.id))
    return { occluded: !1, reason: "token-is-vision-source", visionSourceCount: n.length, wallCount: 0, viewers: [] };
  if (i.length === 0)
    return { occluded: !1, reason: "no-active-occluder-walls", visionSourceCount: n.length, wallCount: 0, viewers: [] };
  const c = r(e), u = o(e), d = [];
  for (const h of n) {
    if (((f = h.object) == null ? void 0 : f.id) === e.id)
      return { occluded: !1, reason: "token-is-vision-source", visionSourceCount: n.length, wallCount: i.length, viewers: d };
    const m = n$({
      source: h,
      targetPoints: u,
      occluderWalls: i,
      inspectIntersection: s
    });
    if (d.push(m), !m.blocked)
      return {
        occluded: !1,
        reason: "visible-to-at-least-one-viewer",
        visionSourceCount: n.length,
        wallCount: i.length,
        target: c,
        targetPoints: u,
        viewers: d
      };
  }
  return {
    occluded: !0,
    reason: "blocked-for-all-viewers",
    visionSourceCount: n.length,
    wallCount: i.length,
    target: c,
    targetPoints: u,
    viewers: d
  };
}
l(t$, "evaluateTokenOcclusionState");
function n$({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
  var s, a;
  const r = { x: e.x, y: e.y }, o = {
    viewerTokenId: ((s = e.object) == null ? void 0 : s.id) ?? null,
    viewerTokenName: ((a = e.object) == null ? void 0 : a.name) ?? null,
    sourcePoint: r,
    blocked: !0,
    visibleSampleIndex: null,
    visibleSamplePoint: null,
    sampleChecks: []
  };
  for (const [c, u] of t.entries()) {
    const d = i$({
      sampleIndex: c,
      samplePoint: u,
      sourcePoint: r,
      occluderWalls: n,
      inspectIntersection: i
    });
    if (o.sampleChecks.push(d), !d.blocked) {
      o.blocked = !1, o.visibleSampleIndex = c, o.visibleSamplePoint = u;
      break;
    }
  }
  return o;
}
l(n$, "evaluateViewerOcclusion");
function i$({
  sampleIndex: e,
  samplePoint: t,
  sourcePoint: n,
  occluderWalls: i,
  inspectIntersection: r
}) {
  const o = {
    sampleIndex: e,
    targetPoint: t,
    blocked: !1,
    blockingWallId: null,
    wallChecks: []
  };
  for (const s of i) {
    const a = r(s, n, t);
    if (o.wallChecks.push(a), a.blocks) {
      o.blocked = !0, o.blockingWallId = a.wallId;
      break;
    }
  }
  return o;
}
l(i$, "evaluateSampleOcclusion");
function r$({
  token: e,
  occlusion: t,
  mouse: n = globalThis.MouseInteractionManager,
  canvas: i = globalThis.canvas,
  constants: r = globalThis.CONST
}) {
  var a, c, u, d, f;
  if (!(t != null && t.occluded)) return { changed: !1, refreshedOcclusion: !1 };
  const o = e.visible;
  e.visible = !1, e.mesh && (e.mesh.visible = !1), e.visible !== o && ((a = n == null ? void 0 : n.emulateMoveEvent) == null || a.call(n));
  const s = ((c = e.layer) == null ? void 0 : c.occlusionMode) === ((u = r == null ? void 0 : r.TOKEN_OCCLUSION_MODES) == null ? void 0 : u.VISIBLE);
  return s && ((f = (d = i == null ? void 0 : i.perception) == null ? void 0 : d.update) == null || f.call(d, { refreshOcclusion: !0 })), {
    changed: e.visible !== o,
    refreshedOcclusion: !!s
  };
}
l(r$, "applyOccludedTokenVisibility");
const o$ = "eidolon-utilities", Jl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), Dd = P("token-occluders");
let Mi = null, Wi = !1, Fd = 0;
function s$() {
  Mi = null;
}
l(s$, "invalidateTokenOccluderCache");
function Rd() {
  s$();
  const e = canvas == null ? void 0 : canvas.perception;
  if (e != null && e.update) {
    try {
      e.update({ refreshVisibility: !0 });
      return;
    } catch (t) {
      if (!String((t == null ? void 0 : t.message) ?? t).includes("refreshVisibility")) throw t;
    }
    e.update({ refreshVision: !0 });
  }
}
l(Rd, "refreshTokenOccluders");
function a$(e) {
  return Wi = !!e, Dd.info(`Token occluder debug ${Wi ? "enabled" : "disabled"}.`), Wi;
}
l(a$, "setTokenOccluderDebug");
function l$() {
  return {
    debugEnabled: Wi,
    visibilityCheckCount: Fd,
    activeWallIds: qd().map((e) => e.document.id),
    visionSourceIds: Hd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
l(l$, "getTokenOccluderDebugState");
function Cu() {
  var i;
  const e = c$();
  if (!e) return !1;
  if (e[Jl]) return !0;
  const t = /* @__PURE__ */ l(function(o, ...s) {
    o(...s), sh(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(o$, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Jl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ l(function(...o) {
    n.apply(this, o), sh(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Jl] = { mode: "direct", original: n }, !0;
}
l(Cu, "patchTokenVisibilityGetter");
function gv(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
l(gv, "getOriginalTokenVisibility");
function c$() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
l(c$, "findRefreshVisibilityOwner");
function sh(e) {
  Fd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Wi && ah(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Bd(e);
  Wi && ah(e, t, n), n.occluded && r$({ token: e, occlusion: n });
}
l(sh, "applyTokenOccluderVisibility");
function Bd(e) {
  return t$({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: Hd(),
    occluderWalls: qd()
  });
}
l(Bd, "evaluateTokenOcclusion");
function Hd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
l(Hd, "getVisionSources");
function qd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Mi == null ? void 0 : Mi.sceneId) === e) return Mi.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => Y_(r.document));
  return Mi = { sceneId: e, walls: t }, t;
}
l(qd, "getActiveOccluderWalls");
function ah(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  Dd.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: Fd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
l(ah, "logVisibilityCheck");
function u$({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((s) => s.document.id),
    selectedWallIds: n.map((s) => s.document.id),
    activeOccluderWallIds: qd().map((s) => s.document.id),
    visionSourceIds: Hd().map((s) => {
      var a;
      return (a = s.object) == null ? void 0 : a.id;
    }).filter(Boolean),
    tokens: t.map((s) => ({
      tokenId: s.document.id,
      name: s.name,
      center: Pd(s),
      coreVisible: gv(s),
      isVisible: s.isVisible,
      occlusion: Bd(s)
    }))
  };
  return e && Dd.info("Token occluder debug report.", i), i;
}
l(u$, "debugSelectedTokenOccluders");
const lh = "eidolon-token-occluder";
function d$(e, t) {
  var f, h;
  const n = ge(t);
  if (!n || n.querySelector(`.${lh}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = fv(i), o = $d(i), s = `flags.${Qr}.${da}`, a = document.createElement("fieldset");
  a.className = lh, a.innerHTML = `
		<legend>Token Occluder</legend>
		<div class="form-group">
			<label>Hide Tokens Only</label>
			<input type="checkbox" name="${s}.enabled" ${r.enabled ? "checked" : ""}>
		</div>
		<p class="hint">Treat this wall like a normal vision blocker for token rendering only. LOS, fog, and lighting remain unchanged.</p>
		<div class="form-group eidolon-token-occluder-gating" ${r.enabled ? "" : 'style="opacity: 0.5"'}>
			<label>Follow Linked Doors</label>
			<input type="checkbox" name="${s}.gateByLinkedDoors" ${r.gateByLinkedDoors ? "checked" : ""} ${o.length === 0 ? "disabled" : ""}>
		</div>
		<p class="hint">${o.length > 0 ? `Active only while at least one linked door is closed or locked. Linked doors: ${o.join(", ")}.` : "No linked door metadata found on this wall. When enabled, occlusion is always active."}</p>
	`;
  const c = f$(n);
  if (!c) return;
  c.appendChild(a);
  const u = a.querySelector(`input[name="${s}.enabled"]`), d = a.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
l(d$, "renderTokenOccluderWallConfig");
function f$(e) {
  const t = e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable");
  if (t) return t;
  const n = e.querySelector("form");
  if (!n) return null;
  const i = n.querySelector(":scope > footer") ?? n.querySelector(".form-footer");
  if ((i == null ? void 0 : i.parentElement) === n) {
    const r = document.createElement("div");
    return n.insertBefore(r, i), r;
  }
  return n;
}
l(f$, "findMountPoint$1");
const m$ = "eidolon-utilities", h$ = P("token-occluders"), g$ = oe("token-occluders", { logger: h$ });
function p$() {
  Cu(), Rd();
}
l(p$, "onCanvasReady$1");
function Xl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !J_(t) || Rd());
}
l(Xl, "onWallMutation$1");
function y$(e, t) {
  d$(e, t);
}
l(y$, "onRenderWallConfig");
function ch() {
  const e = game.modules.get(m$);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Rd,
    setDebug: a$,
    getDebugState: l$,
    debugSelection: u$,
    evaluateToken: /* @__PURE__ */ l((t) => Bd(uh(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ l((t, n, i) => hv(b$(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ l((t) => gv(uh(t)), "getOriginalVisibility")
  });
}
l(ch, "registerApi");
function pv() {
  return g$.run(() => {
    Hooks.on("canvasReady", p$), Hooks.on("renderWallConfig", y$), Hooks.on("createWall", (e) => Xl(e)), Hooks.on("deleteWall", (e) => Xl(e)), Hooks.on("updateWall", Xl), Hooks.once("ready", () => {
      Cu(), ch();
    }), game.ready && (Cu(), ch());
  });
}
l(pv, "registerTokenOccluderHooks");
function uh(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
l(uh, "resolveToken");
function b$(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
l(b$, "resolveWall");
pv();
Md("reflect", g_);
Md("passthru", p_);
K_();
pv();
const Zr = "eidolon-utilities", eo = "regionalSightWall", dh = {
  enabled: !1,
  regionUuids: []
};
function bl(e) {
  var n, i, r;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Zr, eo)) ?? ((r = (i = e == null ? void 0 : e.flags) == null ? void 0 : i[Zr]) == null ? void 0 : r[eo]) ?? {};
  return {
    enabled: t.enabled ?? dh.enabled,
    regionUuids: yv(t.regionUuids ?? t.regions ?? dh.regionUuids)
  };
}
l(bl, "getRegionalSightWallConfig");
function v$(e) {
  const t = bl(e);
  return t.enabled && t.regionUuids.length > 0;
}
l(v$, "isRegionalSightWallConfigured");
function S$(e) {
  var n, i, r, o;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.sight !== void 0 || e.dir !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return t != null && t(e, `flags.${Zr}.${eo}`) ? !0 : !!((o = (r = e.flags) == null ? void 0 : r[Zr]) != null && o[eo]);
}
l(S$, "touchesRegionalSightWallState");
function yv(e) {
  const t = Array.isArray(e) ? e : typeof e == "string" ? e.split(",") : [], n = /* @__PURE__ */ new Set(), i = [];
  for (const r of t) {
    if (Array.isArray(r))
      throw new TypeError("Regional sight wall regionUuids must be a flat string array.");
    const o = String(r ?? "").trim();
    !o || n.has(o) || (n.add(o), i.push(o));
  }
  return i;
}
l(yv, "normalizeRegionUuids");
function bv(e, t, {
  fromUuidSyncFn: n = globalThis.fromUuidSync,
  cache: i = null
} = {}) {
  if (!e || !Array.isArray(t) || t.length === 0) return !1;
  let r = null;
  i && (r = i.get(e), r || (r = /* @__PURE__ */ new Map(), i.set(e, r)));
  for (const o of t) {
    const s = T$(e), a = r == null ? void 0 : r.get(o);
    if ((a == null ? void 0 : a.signature) === s) {
      if (a.inside) return !0;
      continue;
    }
    const c = w$(o, n), u = E$(e, c);
    if (r == null || r.set(o, { signature: s, inside: u }), u) return !0;
  }
  return !1;
}
l(bv, "isTokenInsideAnyRegion");
function w$(e, t = globalThis.fromUuidSync) {
  if (!e || typeof t != "function") return null;
  try {
    return t(e) ?? null;
  } catch {
    return null;
  }
}
l(w$, "resolveRegionDocument");
function E$(e, t) {
  var o, s, a;
  if (!e || !t) return !1;
  const n = t.object ?? t;
  if ((o = e.document) != null && o.parent && t.parent && e.document.parent !== t.parent) return !1;
  const i = vv(e);
  if (typeof e.testInsideRegion == "function")
    try {
      if (e.testInsideRegion(n, i)) return !0;
    } catch {
    }
  const r = C$(e, i);
  if (!r) return !1;
  try {
    if ((a = (s = n == null ? void 0 : n.polygonTree) == null ? void 0 : s.testPoint) != null && a.call(s, r) || Array.isArray(n == null ? void 0 : n.polygons) && n.polygons.some((c) => {
      var u;
      return (u = c == null ? void 0 : c.contains) == null ? void 0 : u.call(c, r.x, r.y);
    }))
      return fh(n, e);
  } catch {
    return !1;
  }
  return !1;
}
l(E$, "isTokenInsideRegion");
function vv(e) {
  var t, n, i;
  return {
    x: Number(e.x ?? ((t = e.document) == null ? void 0 : t.x) ?? 0),
    y: Number(e.y ?? ((n = e.document) == null ? void 0 : n.y) ?? 0),
    elevation: Number(((i = e.document) == null ? void 0 : i.elevation) ?? e.elevation ?? 0)
  };
}
l(vv, "getTokenPosition");
function T$(e) {
  var i, r;
  const t = vv(e);
  return `${((r = (i = e == null ? void 0 : e.document) == null ? void 0 : i.parent) == null ? void 0 : r.id) ?? ""}:${t.x}:${t.y}:${t.elevation}`;
}
l(T$, "getTokenMembershipSignature");
function C$(e, t) {
  if (typeof e.getCenterPoint == "function")
    try {
      return e.getCenterPoint(t);
    } catch {
    }
  if (e.center) return e.center;
  const n = Number(e.w ?? e.width ?? 0), i = Number(e.h ?? e.height ?? 0);
  return {
    x: t.x + n / 2,
    y: t.y + i / 2,
    elevation: t.elevation
  };
}
l(C$, "getTokenCenterPoint");
function fh(e, t) {
  var o, s, a, c, u;
  const n = Number(((o = t.document) == null ? void 0 : o.elevation) ?? t.elevation ?? 0), i = mh(e.bottom ?? ((a = (s = e.document) == null ? void 0 : s.elevation) == null ? void 0 : a.bottom)), r = mh(e.top ?? ((u = (c = e.document) == null ? void 0 : c.elevation) == null ? void 0 : u.top));
  return !(i != null && n < i || r != null && n > r);
}
l(fh, "elevationMatches");
function mh(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
l(mh, "toFiniteNumber$1");
const L$ = "eidolon-utilities", hh = Symbol("eidolonRegionalSightWallsPatch"), gh = Symbol("eidolonRegionalSightWallsLevelsPatch"), Ci = P("regional-sight-walls");
let Vi = !1, Sv = 0, jd = /* @__PURE__ */ new WeakMap();
const ph = /* @__PURE__ */ new Set();
function to() {
  Dr();
  const e = canvas == null ? void 0 : canvas.perception;
  if (e != null && e.update)
    try {
      e.update({ refreshVision: !0 });
    } catch (t) {
      Ci.warn("Unable to refresh vision after regional sight wall change.", { error: String((t == null ? void 0 : t.message) ?? t) });
    }
}
l(to, "refreshRegionalSightWalls");
function Dr() {
  jd = /* @__PURE__ */ new WeakMap();
}
l(Dr, "clearRegionalSightWallCache");
function I$(e) {
  return Vi = !!e, Ci.info(`Regional sight wall debug ${Vi ? "enabled" : "disabled"}.`), Vi;
}
l(I$, "setRegionalSightWallDebug");
function k$() {
  return {
    debugEnabled: Vi,
    edgeCheckCount: Sv,
    configuredWallIds: x$().map((e) => {
      var t;
      return ((t = e.document) == null ? void 0 : t.id) ?? e.id;
    }).filter(Boolean)
  };
}
l(k$, "getRegionalSightWallDebugState");
function Lu() {
  const e = P$(), t = e == null ? void 0 : e.prototype;
  if (!t || typeof t._testEdgeInclusion != "function") return !1;
  if (!t[hh]) {
    const n = t._testEdgeInclusion;
    t._testEdgeInclusion = /* @__PURE__ */ l(function(r, o, ...s) {
      const a = n.call(this, r, o, ...s);
      return a && (wv({
        polygon: this,
        edge: r,
        edgeTypes: o,
        coreIncluded: a
      }) ? a : !1);
    }, "patchedRegionalSightWallEdgeInclusion"), t[hh] = { original: n }, Ci.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion.");
  }
  return A$(), !0;
}
l(Lu, "patchRegionalSightWalls");
function A$() {
  var n, i, r;
  const e = (r = (i = (n = globalThis.CONFIG) == null ? void 0 : n.Levels) == null ? void 0 : i.handlers) == null ? void 0 : r.SightHandler;
  if (!e || typeof e.shouldIgnoreWall != "function") return !1;
  if (e[gh]) return !0;
  const t = e.shouldIgnoreWall;
  return e.shouldIgnoreWall = /* @__PURE__ */ l(function(s, a, c, u, ...d) {
    const f = t.call(this, s, a, c, u, ...d);
    return f || (O$({ wall: s, collisionType: a, options: c, edge: u }) ? !0 : f);
  }, "patchedLevelsRegionalSightWallIgnore"), e[gh] = { original: t }, Ci.debug("Patched Levels SightHandler.shouldIgnoreWall."), !0;
}
l(A$, "patchLevelsRegionalSightWalls");
function O$({
  wall: e,
  collisionType: t,
  options: n = {},
  edge: i = null,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = jd
} = {}) {
  var f;
  if (!$$(t)) return !1;
  const s = Ud(i) ?? (e == null ? void 0 : e.document) ?? e ?? null, a = Wd(s);
  if (!(a != null && a.configured)) return !1;
  const c = M$(n), u = a.config, d = bv(c, u.regionUuids, { fromUuidSyncFn: r, cache: o });
  return Vi && Ci.debug("Levels regional sight wall check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (i == null ? void 0 : i.id) ?? null,
    viewerTokenId: ((f = c == null ? void 0 : c.document) == null ? void 0 : f.id) ?? (c == null ? void 0 : c.id) ?? null,
    viewerInRegion: d,
    regionUuids: u.regionUuids
  }), !d;
}
l(O$, "shouldIgnoreRegionalSightWallForLevels");
function wv({
  polygon: e,
  edge: t,
  edgeTypes: n = null,
  coreIncluded: i = !0,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = jd
} = {}) {
  var f;
  if (Sv += 1, !i) return !1;
  if (!N$(e, n)) return !0;
  const s = Ud(t), a = Wd(s);
  if (!(a != null && a.configured)) return !0;
  const c = a.config, u = Ev(e), d = bv(u, c.regionUuids, { fromUuidSyncFn: r, cache: o });
  return Vi && Ci.debug("Regional sight wall edge check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (t == null ? void 0 : t.id) ?? null,
    viewerTokenId: ((f = u == null ? void 0 : u.document) == null ? void 0 : f.id) ?? (u == null ? void 0 : u.id) ?? null,
    viewerInRegion: d,
    regionUuids: c.regionUuids
  }), d;
}
l(wv, "shouldIncludeRegionalSightWallEdge");
function Ev(e) {
  var i, r;
  const t = ((i = e == null ? void 0 : e.config) == null ? void 0 : i.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (r = n == null ? void 0 : n.object) != null && r.document ? n.object : null;
}
l(Ev, "resolveViewerTokenFromPolygon");
function M$(e = {}) {
  var i, r, o, s;
  const t = ((r = (i = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : i.config) == null ? void 0 : r.source) ?? ((o = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : o.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (s = n == null ? void 0 : n.object) != null && s.document ? n.object : null;
}
l(M$, "resolveViewerTokenFromLevelsOptions");
function Ud(e) {
  var i, r, o, s, a, c;
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.wall) ?? null;
  if (t != null && t.document) return t.document;
  if (e != null && e.document) return e.document;
  const n = e == null ? void 0 : e.id;
  return n ? ((o = (r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((u) => {
    var d;
    return ((d = u.document) == null ? void 0 : d.id) === n;
  })) == null ? void 0 : o.document) ?? ((c = (a = (s = canvas == null ? void 0 : canvas.scene) == null ? void 0 : s.walls) == null ? void 0 : a.get) == null ? void 0 : c.call(a, n)) ?? null : null;
}
l(Ud, "resolveWallDocumentFromEdge");
function N$(e, t = null) {
  var r, o, s;
  const n = ((r = e == null ? void 0 : e.config) == null ? void 0 : r.type) ?? (e == null ? void 0 : e.type) ?? ((s = (o = e == null ? void 0 : e.config) == null ? void 0 : o.source) == null ? void 0 : s.sourceType) ?? null;
  if (n === "sight") return !0;
  if (n && n !== "sight") return !1;
  const i = t && typeof t == "object" ? Object.keys(t) : [];
  return i.length === 0 ? !1 : yh(t.sight) && !i.some((a) => a !== "sight" && yh(t[a]));
}
l(N$, "isSightPolygon");
function x$() {
  var e;
  return (((e = canvas == null ? void 0 : canvas.walls) == null ? void 0 : e.placeables) ?? []).filter((t) => {
    var n;
    return !!((n = Wd(t.document)) != null && n.configured);
  });
}
l(x$, "getConfiguredRegionalSightWalls");
function Wd(e) {
  try {
    const t = bl(e);
    return {
      config: t,
      configured: t.enabled && t.regionUuids.length > 0
    };
  } catch (t) {
    return _$(e, t), null;
  }
}
l(Wd, "getRegionalSightWallRuntimeConfig");
function _$(e, t) {
  var r, o;
  const n = (e == null ? void 0 : e.uuid) ?? (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? "unknown-wall";
  if (ph.has(n)) return;
  ph.add(n);
  const i = `Invalid regional sight wall config on ${n}; treating it as a normal wall until the flag data is fixed.`;
  Ci.error(i, t), (o = (r = ui == null ? void 0 : ui.notifications) == null ? void 0 : r.error) == null || o.call(r, i);
}
l(_$, "reportInvalidRegionalSightWallConfig");
function yh(e) {
  return e ? typeof e == "number" ? e > 0 : typeof e == "object" && "mode" in e ? Number(e.mode) > 0 : !!e : !1;
}
l(yh, "isEdgeTypeActive");
function $$(e) {
  return e === 0 || e === "sight";
}
l($$, "isLevelsSightCollision");
function P$() {
  var e, t, n, i, r, o;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.geometry) == null ? void 0 : n.ClockwiseSweepPolygon) ?? ((o = (r = (i = globalThis.CONFIG) == null ? void 0 : i.Canvas) == null ? void 0 : r.polygonBackends) == null ? void 0 : o.sight) ?? globalThis.ClockwiseSweepPolygon ?? null;
}
l(P$, "getClockwiseSweepPolygonClass");
const D$ = {
  refresh: to,
  clearCache: Dr,
  setDebug: I$,
  getDebugState: k$,
  getConfig: bl,
  isConfigured: v$,
  shouldIncludeEdge: wv,
  resolveViewerToken: Ev,
  resolveWallDocument: Ud
};
function bh() {
  var t, n;
  const e = (n = (t = game == null ? void 0 : game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, L$);
  e && (e.api || (e.api = {}), e.api.regionalSightWalls = D$);
}
l(bh, "registerRegionalSightWallsApi");
function F$(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = Vd(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, s = r.name || "Unnamed Region", a = n.name || "Unnamed Scene", c = `${i} ${a} ${s}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: s, sceneName: a, folderPath: i, searchText: c });
    }
  }
  return t;
}
l(F$, "buildRegionIndex");
function Vd(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
l(Vd, "buildFolderPath");
function R$(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
l(R$, "filterRegionIndex");
function B$(e, {
  currentSceneId: t = null,
  currentSceneFolder: n = "",
  sharedPathDepth: i = /* @__PURE__ */ l(() => 0, "sharedPathDepth")
} = {}) {
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const a of e ?? []) {
    const c = a.sceneName + (a.folderPath ? ` (${a.folderPath})` : "");
    r.has(c) || (r.set(c, []), o.set(c, a.sceneId), s.set(c, a.folderPath)), r.get(c).push(a);
  }
  return [...r.keys()].sort((a, c) => {
    const u = o.get(a) === t, d = o.get(c) === t;
    if (u !== d) return u ? -1 : 1;
    const f = i(n, s.get(a)), h = i(n, s.get(c));
    return f !== h ? h - f : a.localeCompare(c);
  }).map((a) => ({
    key: a,
    isCurrentScene: o.get(a) === t,
    items: r.get(a)
  }));
}
l(B$, "buildRegionGroups");
function H$(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
l(H$, "parseRegionUuid");
function q$(e, t) {
  var o, s, a;
  const n = H$(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((a = (s = i.regions) == null ? void 0 : s.get) == null ? void 0 : a.call(s, n.regionId)) ?? null : null;
}
l(q$, "resolveRegionUuid");
function Tv(e, t, n, i = {}) {
  const { onSelect: r = null, resetAfterSelect: o = !1 } = i, s = e.querySelector('input[type="hidden"]'), a = e.querySelector(".eidutil-region-search"), c = e.querySelector(".eidutil-region-uuid"), u = e.querySelector(".eidutil-region-mode"), d = e.querySelector(".eidutil-region-clear"), f = e.querySelector(".eidutil-region-dropdown");
  if (!s || !a || !c || !u || !f) return;
  let h = null, m = a.value || "", g = !1;
  const p = /* @__PURE__ */ l(() => (h || (h = F$(game.scenes)), h), "ensureIndex"), v = /* @__PURE__ */ l((T) => {
    const L = p(), A = R$(L, T);
    if (A.length === 0) {
      f.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const M = B$(A, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: wc
    });
    let _ = "";
    for (const D of M) {
      _ += `<div class="eidutil-region-group-label"${D.isCurrentScene ? ' data-current-scene="true"' : ""}>${Oe(D.key)}</div>`;
      for (const F of D.items)
        _ += `<a class="eidutil-region-option" data-uuid="${Oe(F.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${Oe(F.regionName)}</a>`;
    }
    f.innerHTML = _;
  }, "renderOptions"), b = /* @__PURE__ */ l(() => {
    v(a.value === m ? "" : a.value), f.style.display = "block", requestAnimationFrame(() => {
      const T = f.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      T && T.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const T = /* @__PURE__ */ l((L) => {
        e.contains(L.target) || (w(), document.removeEventListener("pointerdown", T, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", T, !0);
    }, 0);
  }, "openDropdown"), w = /* @__PURE__ */ l(() => {
    f.style.display = "none", a.value = m;
  }, "closeDropdown"), S = /* @__PURE__ */ l((T, L) => {
    s.value = T, m = L, a.value = L, d && (d.style.display = T ? "" : "none"), f.style.display = "none", T && (r == null || r(T, L), o && (s.value = "", m = "", a.value = "", c.value = "", d && (d.style.display = "none")));
  }, "select");
  a.addEventListener("focus", () => {
    a.select(), b();
  }), a.addEventListener("input", () => {
    v(a.value), f.style.display = "block";
  }), f.addEventListener("pointerdown", (T) => {
    const L = T.target.closest(".eidutil-region-option");
    if (!L) return;
    T.preventDefault(), T.stopPropagation();
    const A = L.dataset.uuid, M = L.textContent.trim(), _ = p().find((D) => D.uuid === A);
    S(A, _ ? `${_.regionName} — ${_.sceneName}` : M);
  }), d && d.addEventListener("click", (T) => {
    T.preventDefault(), S("", ""), c.value = "", a.focus();
  });
  const E = /* @__PURE__ */ l((T) => {
    g = T, a.style.display = T ? "none" : "", c.style.display = T ? "" : "none", f.style.display = "none", u.querySelector("i").className = T ? "fa-solid fa-search" : "fa-solid fa-keyboard", u.title = T ? "Switch to search" : "Switch to UUID paste", T ? (c.value = s.value, c.focus(), c.select()) : (a.value = m, a.focus(), a.select());
  }, "setMode");
  u.addEventListener("click", (T) => {
    T.preventDefault(), E(!g);
  });
  const I = /* @__PURE__ */ l(() => {
    const T = c.value.trim();
    if (!T) {
      S("", "");
      return;
    }
    const L = q$(T, game.scenes);
    if (L) {
      const A = L.parent;
      S(T, `${L.name} — ${(A == null ? void 0 : A.name) || "?"}`), c.value = T;
    } else
      c.classList.add("eidutil-region-uuid-error"), setTimeout(() => c.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  c.addEventListener("keydown", (T) => {
    T.key === "Enter" ? (T.preventDefault(), I()) : T.key === "Escape" && c.blur();
  }), c.addEventListener("blur", I), a.addEventListener("keydown", (T) => {
    if (T.key === "Escape")
      w(), a.blur();
    else if (T.key === "Enter") {
      T.preventDefault();
      const L = f.querySelector(".eidutil-region-option");
      L && L.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
l(Tv, "activateRegionPicker");
const no = ["left", "right", "up", "down"], Iu = { left: "Left", right: "Right", up: "Up", down: "Down" }, ku = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, j$ = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, U$ = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function Cv(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
l(Cv, "detectDirection");
function Lv(e, t) {
  return kv(e, t == null ? void 0 : t.ENTER, "first");
}
l(Lv, "findEnterSegment");
function Iv(e, t) {
  return kv(e, t == null ? void 0 : t.EXIT, "last");
}
l(Iv, "findExitSegment");
function W$(e, t, n, i) {
  const r = V$(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? Lv(e, i) : Iv(e, i);
  if (!o) return !1;
  const s = Cv(o.from, o.to);
  return n === "enter" ? r.has(U$[s]) : r.has(s);
}
l(W$, "matchesDirection");
function V$(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => no.includes(n)));
}
l(V$, "parseDirectionSet");
function kv(e, t, n) {
  var i;
  if (!Array.isArray(e) || t === void 0) return null;
  if (n === "last") {
    for (let r = e.length - 1; r >= 0; r--)
      if (((i = e[r]) == null ? void 0 : i.type) === t) return e[r];
    return null;
  }
  for (const r of e)
    if ((r == null ? void 0 : r.type) === t) return r;
  return null;
}
l(kv, "findMovementSegment");
function Av(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  if (!e) return "";
  try {
    const n = t == null ? void 0 : t(e);
    if (!n) return e;
    const i = n.parent;
    return `${n.name} — ${(i == null ? void 0 : i.name) || "?"}`;
  } catch {
    return e;
  }
}
l(Av, "getRegionPickerDisplayLabel");
function Ov({ name: e, uuid: t = "", displayLabel: n = "", escape: i, disabled: r = !1 }) {
  return `<input type="hidden"${e ? ` name="${i(e)}"` : ""}${r ? " disabled" : ""} value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
l(Ov, "buildRegionPickerInputHtml");
function G$({ name: e, currentValue: t = "", escape: n }) {
  const i = z$(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${ku[c]}"></i> <span>${Iu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", s = i.length >= no.length ? ' style="display:none"' : "", a = no.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${ku[c]}"></i> ${Iu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${s}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${a}</div></div>`;
}
l(G$, "buildDirectionPillsInputHtml");
function z$(e) {
  return e ? e.split(",").filter((t) => no.includes(t)) : [];
}
l(z$, "getSelectedDirections");
function K$(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  return (Array.isArray(e) ? e : []).map((i) => ({
    uuid: i,
    label: Av(i, { fromUuidSyncFn: t }) || i
  }));
}
l(K$, "buildRegionEntries");
function Mv({ uuid: e, label: t, escape: n = Oe }) {
  return `<span class="eidutil-pill" data-uuid="${n(e)}"><i class="fa-solid fa-draw-polygon"></i> <span>${n(t || e)}</span><a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a></span>`;
}
l(Mv, "buildRegionPillHtml");
function Y$({ name: e, entries: t = [], escape: n = Oe }) {
  const i = t.map((r) => `<option value="${n(r.uuid)}" selected>${n(r.label || r.uuid)}</option>`).join("");
  return `<select class="eidutil-rsw-uuids" name="${n(e)}" multiple style="display:none">${i}</select>`;
}
l(Y$, "buildHiddenRegionSelectHtml");
function J$({ selectName: e, entries: t = [], escape: n = Oe }) {
  const i = t.map((a) => Mv({ uuid: a.uuid, label: a.label, escape: n })).join(""), r = Y$({ name: e, entries: t, escape: n }), o = t.length > 0 ? ' style="display:none"' : "", s = '<div class="eidutil-region-picker">' + Ov({ name: "", uuid: "", displayLabel: "", escape: n, disabled: !0 }) + "</div>";
  return r + `<div class="eidutil-rsw-pills"><span class="eidutil-pill-empty-hint"${o}>No regions selected</span>` + i + `</div><div class="eidutil-rsw-add">${s}</div>`;
}
l(J$, "buildRegionMultiSelectHtml");
function X$(e, { currentSceneId: t, currentSceneFolder: n } = {}) {
  const i = e.querySelector(".eidutil-rsw-uuids"), r = e.querySelector(".eidutil-rsw-pills"), o = e.querySelector(".eidutil-pill-empty-hint"), s = e.querySelector(".eidutil-rsw-add .eidutil-region-picker");
  if (!i || !r || !s) return;
  const a = /* @__PURE__ */ l(() => [...r.querySelectorAll(".eidutil-pill")].map((f) => f.dataset.uuid), "currentUuids"), c = /* @__PURE__ */ l(() => {
    const h = a().map((m) => {
      const g = document.createElement("option");
      return g.value = m, g.selected = !0, g;
    });
    i.replaceChildren(...h);
  }, "syncHiddenSelect"), u = /* @__PURE__ */ l(() => {
    o && (o.style.display = a().length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ l((f, h) => {
    const m = a();
    yv([...m, f]).length !== m.length && (r.insertAdjacentHTML("beforeend", Mv({ uuid: f, label: h })), c(), u());
  }, "addRegion");
  r.addEventListener("click", (f) => {
    var m;
    const h = f.target.closest(".eidutil-pill-remove");
    h && (f.preventDefault(), (m = h.closest(".eidutil-pill")) == null || m.remove(), c(), u());
  }), Tv(s, t, n, {
    onSelect: d,
    resetAfterSelect: !0
  }), c(), u();
}
l(X$, "activateRegionMultiSelect");
const vh = "eidolon-regional-sight-wall";
function Q$(e, t) {
  var g, p;
  const n = ge(t);
  if (!n || n.querySelector(`.${vh}`)) return;
  const i = e.document ?? ((g = e.object) == null ? void 0 : g.document) ?? e.object;
  if (!i) return;
  const r = bl(i), o = `flags.${Zr}.${eo}`, s = K$(r.regionUuids), a = r.enabled ? "" : " eidutil-rsw-disabled", c = document.createElement("fieldset");
  c.className = vh, c.insertAdjacentHTML(
    "afterbegin",
    `
		<legend><i class="fa-solid fa-eye-low-vision"></i> Regional Sight Wall</legend>
		<div class="form-group">
			<label>Block Sight By Region</label>
			<input type="checkbox" name="${o}.enabled" ${r.enabled ? "checked" : ""}>
		</div>
		<p class="hint">Make this a real vision blocker only while the viewing token stands inside one of the selected regions. Line of sight, fog, and lighting are all affected — unlike Token Occluder, this is not a token-rendering-only effect.</p>
		<div class="form-group eidutil-rsw-regions${a}">
			<label>Active In Regions</label>
			<div class="eidutil-rsw-control">${J$({ selectName: `${o}.regionUuids`, entries: s })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
  );
  const u = Z$(n);
  if (!u) return;
  u.appendChild(c);
  const d = i.parent, f = c.querySelector(".eidutil-rsw-control");
  f && X$(f, {
    currentSceneId: d == null ? void 0 : d.id,
    currentSceneFolder: Vd(d == null ? void 0 : d.folder)
  });
  const h = c.querySelector(`input[name="${o}.enabled"]`), m = c.querySelector(".eidutil-rsw-regions");
  h == null || h.addEventListener("change", () => {
    m == null || m.classList.toggle("eidutil-rsw-disabled", !h.checked);
  }), (p = e.setPosition) == null || p.call(e, { height: "auto" });
}
l(Q$, "renderRegionalSightWallConfig");
function Z$(e) {
  const t = e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable");
  if (t) return t;
  const n = e.querySelector("form");
  if (!n) return null;
  const i = n.querySelector(":scope > footer") ?? n.querySelector(".form-footer");
  if ((i == null ? void 0 : i.parentElement) === n) {
    const r = document.createElement("div");
    return n.insertBefore(r, i), r;
  }
  return n;
}
l(Z$, "findMountPoint");
const eP = P("regional-sight-walls"), tP = oe("regional-sight-walls", { logger: eP });
function nP() {
  Lu(), to();
}
l(nP, "onCanvasReady");
function Ql(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !S$(t) || to());
}
l(Ql, "onWallMutation");
function iP() {
  return tP.run(() => {
    Hooks.on("canvasReady", nP), Hooks.on("renderWallConfig", Q$), Hooks.on("createWall", (e) => Ql(e)), Hooks.on("deleteWall", (e) => Ql(e)), Hooks.on("updateWall", Ql), Hooks.on("updateToken", () => {
      Dr();
    }), Hooks.on("updateRegion", () => {
      Dr(), to();
    }), Hooks.on("deleteRegion", () => {
      Dr(), to();
    }), Hooks.once("ready", () => {
      Lu(), bh();
    }), game.ready && (Lu(), bh());
  });
}
l(iP, "registerRegionalSightWallHooks");
iP();
const vl = "eidolon-utilities", Nv = "sceneLinks";
function Xe(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[vl]) == null ? void 0 : n[Nv]) ?? [];
}
l(Xe, "getSceneLinks");
function Sl(e, t, n = {}) {
  return e.update({ [`flags.${vl}.${Nv}`]: t }, n);
}
l(Sl, "setSceneLinks");
function fa(e, { label: t, target: n }, i = {}) {
  const r = Xe(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : Sl(e, [...r, { label: t, target: n }], i);
}
l(fa, "addSceneLink");
function io(e, t, n = {}) {
  const i = Xe(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : Sl(e, r, n);
}
l(io, "removeSceneLink");
function rP(e, t) {
  const n = t.toLowerCase();
  return Xe(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
l(rP, "findLinkByLabel");
function oP(e, t, n, i = {}) {
  const o = Xe(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return Sl(e, o, i);
}
l(oP, "updateLinkLabel");
const xv = "syncLinkedCriteria";
function Gd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[vl]) == null ? void 0 : n[xv]) === !0;
}
l(Gd, "getSyncLinkedCriteria");
function _v(e, t, n = {}) {
  return e.update({ [`flags.${vl}.${xv}`]: !!t }, n);
}
l(_v, "setSyncLinkedCriteria");
function hr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
l(hr, "resolveScene$1");
async function $v(e) {
  const t = hr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
l($v, "navigateToLink");
let Si = !1;
function sP() {
  return Si;
}
l(sP, "isSyncing");
async function aP(e, t, n, i) {
  Si = !0;
  try {
    await fa(e, { label: n, target: t.id }), await fa(t, { label: i, target: e.id });
  } finally {
    Si = !1;
  }
}
l(aP, "addBidirectionalLink");
async function lP(e, t) {
  Si = !0;
  try {
    await io(e, t.id), await io(t, e.id);
  } finally {
    Si = !1;
  }
}
l(lP, "removeBidirectionalLink");
async function cP(e) {
  Si = !0;
  try {
    for (const t of game.scenes)
      Xe(t).some((i) => i.target === e) && await io(t, e);
  } finally {
    Si = !1;
  }
}
l(cP, "cleanupDanglingLinks");
let Zl = !1;
async function uP(e, t) {
  if (Zl || !Gd(e)) return;
  const n = Xe(e);
  if (!n.length) return;
  Zl = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const s = Ne(o);
      if (!s.length) continue;
      const a = {}, c = Vo(o, s);
      for (const [u, d] of Object.entries(t)) {
        const f = s.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (a[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(a).length > 0 && await rd(a, o);
    }
  } finally {
    Zl = !1;
  }
  if (i.length > 0) {
    const r = i.map((s) => `${s.label}: "${s.value}" not available for ${s.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
l(uP, "onCriteriaStateApplied");
function dP({
  currentScene: e,
  scenes: t,
  localizeFn: n = C
} = {}) {
  const i = fP(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: mP(n)
  };
}
l(dP, "buildAddLinkContext");
function fP(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Pv(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
l(fP, "buildSceneGroups");
function Pv(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
l(Pv, "getFolderPath");
function mP(e) {
  return {
    target: e("EIDOLON.SceneLinks.Target", "Target Scene"),
    label: e("EIDOLON.SceneLinks.Label", "Label"),
    reverseLink: e(
      "EIDOLON.SceneLinks.AddDialog.ReverseLink",
      "Also add reverse link on target scene"
    ),
    reverseLabel: e("EIDOLON.SceneLinks.AddDialog.ReverseLabel", "Reverse label"),
    add: e("EIDOLON.SceneLinks.AddLink", "Add Link"),
    cancel: e("EIDOLON.SceneLinks.Cancel", "Cancel"),
    browseTitle: e("EIDOLON.SceneLinks.Picker.Browse", "Browse scenes by folder"),
    uuidTitle: e("EIDOLON.SceneLinks.Picker.UUID", "Enter scene ID or UUID"),
    sidebarTitle: e("EIDOLON.SceneLinks.Picker.Sidebar", "Click a scene in the sidebar"),
    sidebarWaiting: e(
      "EIDOLON.SceneLinks.Picker.SidebarWaiting",
      "Click a scene in the Scenes sidebar…"
    )
  };
}
l(mP, "buildAddLinkLabels");
async function hP({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = hr,
  addLink: s = fa,
  addBidirectional: a = aP,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, p;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await a(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await s(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((p = c == null ? void 0 : c.warn) == null || p.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
l(hP, "submitSceneLink");
function gP({
  root: e,
  hiddenTarget: t,
  currentFolder: n = "",
  onSelect: i = /* @__PURE__ */ l(() => {
  }, "onSelect"),
  onClose: r = /* @__PURE__ */ l(() => {
  }, "onClose")
} = {}) {
  const o = e.querySelector(".eidutil-scene-picker");
  if (!o) return;
  const s = o.querySelector(".eidutil-scene-search"), a = o.querySelector(".eidutil-scene-clear"), c = e.querySelector(".eidutil-scene-dropdown-data");
  if (!s || !c) return;
  const u = document.createElement("div");
  u.classList.add("eidutil-scene-dropdown"), u.style.display = "none", u.innerHTML = c.innerHTML, document.body.appendChild(u);
  const d = [...u.querySelectorAll(".eidutil-scene-group-label")];
  let f = "";
  const h = /* @__PURE__ */ l(() => {
    const S = s.getBoundingClientRect();
    u.style.top = `${S.bottom + 2}px`, u.style.left = `${S.left}px`, u.style.width = `${S.width}px`;
  }, "positionDropdown"), m = pP(d), g = /* @__PURE__ */ l((S) => {
    const E = (S || "").toLowerCase().trim();
    if (!E) {
      m.sort((T, L) => T.folderPath.localeCompare(L.folderPath));
      for (const T of m) {
        T.groupEl.style.display = "", u.appendChild(T.groupEl);
        for (const L of T.options)
          L.style.display = "", u.appendChild(L);
      }
      return;
    }
    for (const T of m) {
      const L = T.folderPath.toLowerCase();
      let A = !1;
      for (const M of T.options) {
        const D = M.textContent.toLowerCase().includes(E) || L.includes(E);
        M.style.display = D ? "" : "none", D && (A = !0);
      }
      T.groupEl.style.display = A ? "" : "none", T._hasVisible = A;
    }
    const I = [...m].sort((T, L) => {
      if (T._hasVisible !== L._hasVisible) return T._hasVisible ? -1 : 1;
      const A = wc(n, T.folderPath), M = wc(n, L.folderPath);
      return A !== M ? M - A : T.folderPath.localeCompare(L.folderPath);
    });
    for (const T of I) {
      u.appendChild(T.groupEl);
      for (const L of T.options)
        u.appendChild(L);
    }
  }, "filter"), p = /* @__PURE__ */ l(() => {
    requestAnimationFrame(() => {
      const S = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      S && S.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), v = /* @__PURE__ */ l(() => {
    g(s.value === f ? "" : s.value), h(), u.style.display = "block", p(), setTimeout(() => {
      const S = /* @__PURE__ */ l((E) => {
        o.contains(E.target) || u.contains(E.target) || (b(), document.removeEventListener("pointerdown", S, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", S, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ l(() => {
    u.style.display = "none", s.value = f;
  }, "closeDropdown"), w = /* @__PURE__ */ l((S, E) => {
    i(S), t && (t.value = S), f = E, s.value = E, a && (a.style.display = S ? "" : "none"), u.style.display = "none";
  }, "select");
  s.addEventListener("focus", () => {
    s.select(), v();
  }), s.addEventListener("input", () => {
    g(s.value), h(), u.style.display = "block", s.value.trim() || p();
  }), u.addEventListener("pointerdown", (S) => {
    const E = S.target.closest(".eidutil-scene-option");
    E && (S.preventDefault(), S.stopPropagation(), w(E.dataset.id, E.textContent.trim()));
  }), a && a.addEventListener("click", (S) => {
    S.preventDefault(), w("", ""), s.focus();
  }), s.addEventListener("keydown", (S) => {
    if (S.key === "Escape")
      b(), s.blur();
    else if (S.key === "Enter") {
      S.preventDefault();
      const E = u.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      E && E.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), r(() => u.remove());
}
l(gP, "activateScenePicker");
function pP(e) {
  const t = [];
  for (const n of e) {
    const i = n.dataset.folder || "", r = [];
    let o = n.nextElementSibling;
    for (; o && !o.classList.contains("eidutil-scene-group-label"); )
      o.classList.contains("eidutil-scene-option") && r.push(o), o = o.nextElementSibling;
    t.push({ groupEl: n, folderPath: i, options: r });
  }
  return t;
}
l(pP, "buildDropdownGroupIndex");
const Sh = "eidolon-utilities";
var Vh, Sn, rr, Ro, li, Ua, or, ht, Dv, Fv, Pr, Wa;
const Ht = class Ht extends He(Be) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    O(this, ht);
    O(this, Sn, null);
    O(this, rr, null);
    O(this, Ro, "browse");
    O(this, li, null);
    O(this, Ua, null);
    O(this, or, null);
    // ── Submit ────────────────────────────────────────────────────────────
    O(this, Wa, /* @__PURE__ */ l(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), s = String(r.get("label") ?? "").trim(), a = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await hP({
        sourceScene: y(this, Sn),
        targetId: o,
        label: s,
        addReverse: a,
        reverseLabel: c
      })).success && (y(this, rr) && y(this, rr).call(this), this.close());
    }, "#onSubmit"));
    k(this, Sn, i ?? null), k(this, rr, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return dP({
      currentScene: y(this, Sn),
      scenes: game.scenes
    });
  }
  _onRender(n, i) {
    var d;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    r.querySelectorAll("[data-picker-mode]").forEach((f) => {
      f.addEventListener("click", (h) => {
        h.preventDefault(), N(this, ht, Dv).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    gP({
      root: r,
      hiddenTarget: o,
      currentFolder: Pv(y(this, Sn)),
      onSelect: /* @__PURE__ */ l((f) => {
        k(this, or, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ l((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const s = r.querySelector('input[name="targetUuid"]');
    s && s.addEventListener("input", () => {
      if (y(this, Ro) !== "uuid") return;
      const f = s.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const a = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    a && c && a.addEventListener("change", () => {
      c.style.display = a.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", y(this, Wa)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    N(this, ht, Pr).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
Sn = new WeakMap(), rr = new WeakMap(), Ro = new WeakMap(), li = new WeakMap(), Ua = new WeakMap(), or = new WeakMap(), ht = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
Dv = /* @__PURE__ */ l(function(n) {
  k(this, Ro, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && y(this, or) && (r.value = y(this, or)), N(this, ht, Pr).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    N(this, ht, Pr).call(this);
  } else n === "sidebar" && N(this, ht, Fv).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
Fv = /* @__PURE__ */ l(function() {
  var d;
  N(this, ht, Pr).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = y(this, Sn)) == null ? void 0 : d.id, o = this.element, s = o == null ? void 0 : o.querySelector('input[name="target"]'), a = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ l((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), k(this, Ua, m), s && (s.value = m), a && (a.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), k(this, li, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), Pr = /* @__PURE__ */ l(function() {
  y(this, li) && (y(this, li).call(this), k(this, li, null));
}, "#cleanupSidebar"), Wa = new WeakMap(), l(Ht, "AddLinkApplication"), j(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${Sh}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Vh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : Vh.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: C("EIDOLON.SceneLinks.AddDialog.Title", "Add Scene Link"),
      resizable: !1
    },
    position: {
      width: 420,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Ht, "PARTS", {
  content: {
    template: `modules/${Sh}/templates/scene-links-add.html`
  }
});
let Au = Ht;
const wh = "eidolon-utilities";
var Gh, Bo, wn, sr, Va;
const qt = class qt extends He(Be) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, Bo, null);
    O(this, wn, null);
    O(this, sr, null);
    O(this, Va, /* @__PURE__ */ l(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await oP(y(this, Bo), y(this, wn).target, r), y(this, sr) && y(this, sr).call(this), this.close());
    }, "#onSubmit"));
    k(this, Bo, i ?? null), k(this, wn, r ?? null), k(this, sr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = hr((i = y(this, wn)) == null ? void 0 : i.target);
    return {
      label: ((r = y(this, wn)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = y(this, wn)) == null ? void 0 : o.target) ?? "",
      labels: {
        label: C("EIDOLON.SceneLinks.Label", "Label"),
        save: C("EIDOLON.SceneLinks.Save", "Save"),
        cancel: C("EIDOLON.SceneLinks.Cancel", "Cancel")
      }
    };
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", y(this, Va)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (a) => {
      a.preventDefault(), this.close();
    });
  }
};
Bo = new WeakMap(), wn = new WeakMap(), sr = new WeakMap(), Va = new WeakMap(), l(qt, "EditLinkApplication"), j(qt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qt, qt, "DEFAULT_OPTIONS"),
  {
    id: `${wh}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Gh = te(qt, qt, "DEFAULT_OPTIONS")) == null ? void 0 : Gh.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: C("EIDOLON.SceneLinks.EditDialog.Title", "Edit Link Label"),
      resizable: !1
    },
    position: {
      width: 380,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(qt, "PARTS", {
  content: {
    template: `modules/${wh}/templates/scene-links-edit.html`
  }
});
let Ou = qt;
const Eh = "eidolon-utilities";
var zh, ci, En, ar, Ga;
const jt = class jt extends He(Be) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, ci, null);
    O(this, En, null);
    O(this, ar, null);
    O(this, Ga, /* @__PURE__ */ l(async (n) => {
      var s;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = hr(y(this, En));
      r && o ? await lP(y(this, ci), o) : await io(y(this, ci), y(this, En)), y(this, ar) && y(this, ar).call(this), this.close();
    }, "#onSubmit"));
    k(this, ci, i ?? null), k(this, En, r ?? null), k(this, ar, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = hr(y(this, En)), i = n ? Xe(n).some((r) => {
      var o;
      return r.target === ((o = y(this, ci)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? y(this, En) ?? "",
      hasReverseLink: i,
      labels: {
        alsoRemoveReverse: C(
          "EIDOLON.SceneLinks.RemoveDialog.AlsoRemoveReverse",
          "Also remove the reverse link on the target scene?"
        ),
        remove: C("EIDOLON.SceneLinks.Remove", "Remove"),
        cancel: C("EIDOLON.SceneLinks.Cancel", "Cancel")
      }
    };
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", y(this, Ga)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (a) => {
      a.preventDefault(), this.close();
    });
  }
};
ci = new WeakMap(), En = new WeakMap(), ar = new WeakMap(), Ga = new WeakMap(), l(jt, "RemoveLinkApplication"), j(jt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(jt, jt, "DEFAULT_OPTIONS"),
  {
    id: `${Eh}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((zh = te(jt, jt, "DEFAULT_OPTIONS")) == null ? void 0 : zh.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: C("EIDOLON.SceneLinks.RemoveDialog.Title", "Remove Scene Link"),
      resizable: !1
    },
    position: {
      width: 380,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(jt, "PARTS", {
  content: {
    template: `modules/${Eh}/templates/scene-links-remove.html`
  }
});
let Mu = jt;
const yP = "eidolon-utilities", bP = `modules/${yP}/templates/scene-links-tab.html`, as = P("scene-links.config-tab"), vP = {
  log: as.debug.bind(as),
  group: as.debug.bind(as),
  groupEnd: /* @__PURE__ */ l(() => {
  }, "groupEnd")
}, SP = wi(Au), wP = wi(Ou), EP = wi(Mu), TP = Ju({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ l(() => C("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: Me,
  isApplicable: /* @__PURE__ */ l(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ l(({ app: e, tab: t, scene: n }) => LP(e, t, n), "renderContent"),
  logger: vP
});
function CP() {
  return TP.register();
}
l(CP, "registerSceneLinksConfigTab");
function LP(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = we(n) ? n : Me(e);
  wl(e, t, i);
}
l(LP, "renderLinksTab");
async function wl(e, t, n) {
  var c, u, d;
  const i = n ?? Me(e);
  if (!we(i)) {
    t.innerHTML = `<p class="notes">${C("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Xe(i).map((f) => {
    const h = hr(f.target);
    return {
      label: f.label,
      target: f.target,
      sceneName: (h == null ? void 0 : h.name) ?? `[Missing: ${f.target}]`,
      isMissing: !h
    };
  }), s = ((u = (c = foundry == null ? void 0 : foundry.applications) == null ? void 0 : c.handlebars) == null ? void 0 : u.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
  if (typeof s != "function") {
    t.innerHTML = `<p class="notes">${C("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const a = await s(bP, {
    description: C("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Gd(i),
    labels: {
      noLinks: C("EIDOLON.SceneLinks.NoLinks", "No linked scenes."),
      addLink: C("EIDOLON.SceneLinks.AddLink", "Add Link"),
      navigate: C("EIDOLON.SceneLinks.Navigate", "Navigate"),
      edit: C("EIDOLON.SceneLinks.Edit", "Edit"),
      remove: C("EIDOLON.SceneLinks.Remove", "Remove"),
      syncCriteria: C("EIDOLON.SceneLinks.SyncCriteria", "Sync live criteria to linked scenes"),
      syncCriteriaHint: C("EIDOLON.SceneLinks.SyncCriteriaHint", "When criteria change on this scene, apply matching values to all linked scenes.")
    }
  });
  t.innerHTML = a, IP(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
l(wl, "renderLinksTabContent");
function IP(e, t, n) {
  const i = n ?? Me(e);
  if (!we(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (a) => {
      a.preventDefault();
      const c = s.dataset.target;
      c && $v(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (a) => {
      a.preventDefault();
      const c = s.dataset.target;
      if (!c) return;
      const u = Xe(i).find((d) => d.target === c);
      u && await OP(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (a) => {
      a.preventDefault();
      const c = s.dataset.target;
      c && await AP(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await kP(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", _v(i, o.checked);
  });
}
l(IP, "bindTabEvents");
function kP(e, t, n) {
  e._eidolonActiveTab = "scene-links", SP({
    scene: n,
    onComplete: /* @__PURE__ */ l(() => {
      e._eidolonActiveTab = "scene-links", wl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
l(kP, "openAddDialog");
function AP(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", EP({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ l(() => {
      e._eidolonActiveTab = "scene-links", wl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
l(AP, "openRemoveDialog");
function OP(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", wP({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ l(() => {
      e._eidolonActiveTab = "scene-links", wl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
l(OP, "openEditDialog");
const MP = "eidolon-utilities", Rv = P("scene-links"), NP = oe("scene-links", { logger: Rv });
function xP(e) {
  sP() || cP(e.id);
}
l(xP, "onDeleteScene");
function _P() {
  return NP.run(() => {
    CP(), Hooks.on("deleteScene", xP), Hooks.on("eidolon-utilities.criteriaStateApplied", uP), Hooks.once("ready", () => {
      const e = game.modules.get(MP);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Xe,
        setSceneLinks: Sl,
        addSceneLink: fa,
        removeSceneLink: io,
        findLinkByLabel: rP,
        navigateToLink: $v,
        getSyncLinkedCriteria: Gd,
        setSyncLinkedCriteria: _v
      }, Rv.info("API registered.");
    });
  });
}
l(_P, "registerSceneLinksHooks");
_P();
const Fn = "application/x-foundry-region-shape";
function $P({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
l($P, "serializeShapeDragPayload");
function PP(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
l(PP, "parseShapeDragPayload");
function DP({
  payload: e,
  targetRegionUuid: t,
  targetShapes: n,
  insertIndex: i,
  isMove: r,
  clone: o
}) {
  if (!(e != null && e.shape) || e.sourceRegionUuid == null) return null;
  const s = Number(e.sourceIndex);
  if (!Number.isInteger(s) || s < 0) return null;
  const a = e.sourceRegionUuid === t, c = Th(i, n.length);
  if (a && !r && (c === s || c === s + 1))
    return null;
  const u = o(e.shape);
  if (a) {
    const f = o(n);
    f.splice(s, 1);
    const h = Th(i, f.length), m = s < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: s } : null
  };
}
l(DP, "createShapeDropPlan");
function Th(e, t) {
  return e === -1 ? t : e;
}
l(Th, "resolveInsertIndex");
const Ch = ["rs-shape--insert-before", "rs-shape--insert-after"], Lh = ["is-dragging", "rs-drop-over"];
function zd(e = document) {
  for (const t of e.querySelectorAll(Ch.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...Ch);
}
l(zd, "clearAllShapeDragIndicators");
function Bv(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
l(Bv, "setShapeDragContainersActive");
function FP(e, t = document) {
  zd(t), Bv(e, !1);
  for (const n of t.querySelectorAll(Lh.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...Lh);
}
l(FP, "cleanupShapeDragClasses");
function RP(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
l(RP, "ensureShapeDragHandle");
function Ih(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
l(Ih, "computeShapeDropMode");
function BP(e, t) {
  zd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
l(BP, "markShapeInsertPosition");
const Kd = /* @__PURE__ */ new Map();
function kh() {
  return Array.from(Kd.values(), (e) => e.container);
}
l(kh, "trackedContainers");
async function Ah(e, t, n) {
  const i = PP(e.dataTransfer.getData(Fn)), r = DP({
    payload: i,
    targetRegionUuid: t.uuid,
    targetShapes: t.shapes,
    insertIndex: n,
    isMove: e.ctrlKey || e.metaKey,
    clone: foundry.utils.deepClone
  });
  if (r && (await t.update({ shapes: r.targetShapes }), r.sourceRemoval)) {
    const o = await fromUuid(r.sourceRemoval.sourceRegionUuid);
    if (!o) return;
    const s = foundry.utils.deepClone(o.shapes);
    s.splice(r.sourceRemoval.sourceIndex, 1), await o.update({ shapes: s });
  }
}
l(Ah, "handleShapeDrop");
function HP(e, t) {
  const n = ge(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const a of s) {
    const c = Number(a.dataset.shapeIndex);
    RP(a), a.setAttribute("draggable", "true"), a.classList.add("rs-shape-fieldset");
    let u = !1;
    a.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), a.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = $P({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(Fn, h), d.dataTransfer.effectAllowed = "copyMove", a.classList.add("is-dragging"), Bv(kh(), !0);
    }), a.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(Fn) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", BP(a, Ih(a, d.clientY)));
    }), a.addEventListener("dragleave", () => {
      a.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), a.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), zd(), !d.dataTransfer.types.includes(Fn)) return;
      const h = Ih(a, d.clientY) === "before" ? c : c + 1;
      Ah(d, i, h);
    }), a.addEventListener("dragend", () => {
      FP(kh());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (a) => {
    a.dataTransfer.types.includes(Fn) && (a.preventDefault(), a.dataTransfer.dropEffect = a.ctrlKey || a.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (a) => {
    a.dataTransfer.types.includes(Fn) && (a.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (a) => {
    a.relatedTarget && o.contains(a.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (a) => {
    a.preventDefault(), o.classList.remove("rs-drop-over"), a.dataTransfer.types.includes(Fn) && Ah(a, i, -1);
  }), Kd.set(i.uuid, { app: e, container: o });
}
l(HP, "injectShapeDragHandles");
function qP(e) {
  const t = e.document;
  t && Kd.delete(t.uuid);
}
l(qP, "cleanupShapeDrag");
function Nu(e) {
  const t = [], n = [], i = e.Childs();
  for (let r = i.length - 1; r >= 0; r--)
    n.push(i[r]);
  for (; n.length > 0; ) {
    const r = n.pop();
    t.push({ path: r.Contour(), hole: r.IsHole() });
    const o = r.Childs();
    for (let s = o.length - 1; s >= 0; s--)
      n.push(o[s]);
  }
  return t;
}
l(Nu, "walkClipperPolyTree");
const jP = 32;
function UP(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
l(UP, "polygonToPath");
function WP(e, t, n) {
  const { x: i, y: r, width: o, height: s, rotation: a } = e;
  let c = i * t, u = r * t, d = (i + o) * t, f = (r + s) * t;
  if (!a)
    return c = Math.round(c), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(c, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(c, f)];
  const h = (c + d) / 2, m = (u + f) / 2;
  c -= h, u -= m, d -= h, f -= m;
  const g = a * Math.PI / 180, p = Math.cos(g), v = Math.sin(g);
  return [
    new n.IntPoint(Math.round(p * c - v * u + h), Math.round(v * c + p * u + m)),
    new n.IntPoint(Math.round(p * d - v * u + h), Math.round(v * d + p * u + m)),
    new n.IntPoint(Math.round(p * d - v * f + h), Math.round(v * d + p * f + m)),
    new n.IntPoint(Math.round(p * c - v * f + h), Math.round(v * c + p * f + m))
  ];
}
l(WP, "rectangleToPath");
function VP(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, a = r * t, c = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(a + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
l(VP, "circleToPath");
function GP(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: a, rotation: c } = e, u = r * t, d = o * t, f = s * t, h = a * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), p = Math.sin(m), v = [];
  for (let b = 0; b < i; b++) {
    const w = 2 * Math.PI * b / i, S = Math.cos(w) * f, E = Math.sin(w) * h;
    v.push(new n.IntPoint(Math.round(u + g * S - p * E), Math.round(d + p * S + g * E)));
  }
  return v;
}
l(GP, "ellipseToPath");
function xu(e, t, n, i = {}) {
  const r = i.vertexCount ?? jP;
  switch (e.type) {
    case "polygon":
      return UP(e.points, t, n);
    case "rectangle":
      return WP(e, t, n);
    case "circle":
      return VP(e, t, n, r);
    case "ellipse":
      return GP(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
l(xu, "shapeToClipperPath");
function Hv(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
l(Hv, "clipperPathToPolygonShape");
const zP = 100, KP = 32;
function qv(e, t, n = {}) {
  const i = n.scalingFactor ?? zP, r = n.vertexCount ?? KP, o = [], s = [];
  for (const h of e)
    h.hole ? s.push(h) : o.push(h);
  if (o.length <= 1 && s.length === 0 || o.length === 0) return null;
  const a = [];
  for (const h of o)
    a.push(xu(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(a, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (s.length > 0) {
    const h = [];
    for (const { path: w, hole: S } of Nu(u))
      S || h.push(w);
    const m = [];
    for (const w of s) {
      const S = xu(w, i, t, { vertexCount: r });
      t.Clipper.Orientation(S) || S.reverse(), m.push(S);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const p = new t.Paths();
    g.Execute(t.ClipType.ctUnion, p, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const v = [];
    for (const w of p)
      t.Clipper.Orientation(w) && w.reverse(), v.push(w);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(v, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of Nu(d))
    f.push(Hv(h, i, m));
  return f;
}
l(qv, "mergeShapes");
function YP(e, t) {
  const n = ge(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector("header.region-element.region-shape .region-element-controls");
  if (!r || r.querySelector('[data-action="shapeMergeOverlapping"]')) return;
  const o = document.createElement("a");
  o.className = "control", o.dataset.action = "shapeMergeOverlapping", o.dataset.tooltip = "Merge shapes & apply holes", o.setAttribute("aria-label", "Merge shapes and apply holes"), o.innerHTML = '<i class="fa-solid fa-object-union fa-fw"></i>';
  const s = i.shapes.filter((c) => !c.hole).length, a = i.shapes.filter((c) => c.hole).length;
  s < 2 && (s === 0 || a === 0) && (o.classList.add("disabled"), o.dataset.tooltip = "Need 2+ shapes to merge, or shapes with holes to subtract"), o.addEventListener("click", async (c) => {
    if (c.preventDefault(), o.classList.contains("disabled")) return;
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = qv(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
l(YP, "injectMergeButton");
var Kh, pr, jv, Uv;
const We = class We extends He(Be) {
  constructor() {
    super(...arguments);
    O(this, pr);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var a, c, u;
    const n = CONST.REGION_VISIBILITY, i = ((c = (a = canvas.scene) == null ? void 0 : a.regions) == null ? void 0 : c.contents) ?? [], r = {};
    for (const d of i) {
      const f = d.visibility ?? n.LAYER;
      r[f] = (r[f] ?? 0) + 1;
    }
    const o = (u = Object.entries(r).sort((d, f) => f[1] - d[1])[0]) == null ? void 0 : u[0], s = o != null ? Number(o) : n.GAMEMASTER;
    return {
      options: Object.entries(n).map(([d, f]) => ({
        value: f,
        label: game.i18n.localize(`REGION.VISIBILITY.${d}.label`),
        selected: f === s
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), N(this, pr, jv).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  static open() {
    var r, o;
    if ((((o = (r = canvas.scene) == null ? void 0 : r.regions) == null ? void 0 : o.contents) ?? []).length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    new We().render(!0);
  }
};
pr = new WeakSet(), jv = /* @__PURE__ */ l(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => N(this, pr, Uv).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Uv = /* @__PURE__ */ l(async function() {
  var u, d, f;
  const i = this.element.querySelector("[data-role='visibility-select']"), r = Number(i.value), o = ((d = (u = canvas.scene) == null ? void 0 : u.regions) == null ? void 0 : d.contents) ?? [];
  if (o.length === 0) {
    ui.notifications.info("No regions on this scene."), this.close();
    return;
  }
  const s = o.filter((h) => h.visibility !== r).map((h) => ({ _id: h.id, visibility: r }));
  if (s.length === 0) {
    ui.notifications.info("All regions already have the selected visibility."), this.close();
    return;
  }
  await canvas.scene.updateEmbeddedDocuments("Region", s);
  const a = CONST.REGION_VISIBILITY, c = game.i18n.localize(
    `REGION.VISIBILITY.${(f = Object.entries(a).find(([, h]) => h === r)) == null ? void 0 : f[0]}.label`
  );
  ui.notifications.info(`Set visibility to "${c}" on ${s.length} region(s).`), this.close();
}, "#doApply"), l(We, "GlobalVisibilityApplication"), j(We, "APP_ID", `${x}-global-visibility`), j(We, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(We, We, "DEFAULT_OPTIONS"),
  {
    id: We.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Kh = te(We, We, "DEFAULT_OPTIONS")) == null ? void 0 : Kh.classes) ?? [], "eidolon-global-visibility-window", "themed"])
    ),
    tag: "section",
    window: {
      title: "Global Region Visibility",
      icon: "fa-solid fa-eye",
      resizable: !1
    },
    position: {
      width: 320,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(We, "PARTS", {
  content: {
    template: `modules/${x}/templates/global-visibility.html`
  }
});
let _u = We;
function Wv(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(xu(o, t, n, { vertexCount: i }));
  return r;
}
l(Wv, "nonHoleShapePaths");
function Oh(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
l(Oh, "unionClipperPaths");
function JP(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((a) => Math.abs(n.Clipper.Area(a)) > s);
}
l(JP, "clipperPathsHaveAreaIntersection");
function XP(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
l(XP, "subtractClipperPathsToPolyTree");
function QP(e) {
  let t = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0, o = !1;
  for (const s of e)
    if (!s.hole)
      switch (s.type) {
        case "polygon":
          for (let a = 0; a < s.points.length; a += 2) {
            const c = s.points[a], u = s.points[a + 1];
            c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          }
          break;
        case "rectangle": {
          const a = [
            [s.x, s.y],
            [s.x + s.width, s.y],
            [s.x + s.width, s.y + s.height],
            [s.x, s.y + s.height]
          ];
          if (s.rotation) {
            const c = s.x + s.width / 2, u = s.y + s.height / 2, d = s.rotation * Math.PI / 180, f = Math.cos(d), h = Math.sin(d);
            for (const [m, g] of a) {
              const p = m - c, v = g - u, b = f * p - h * v + c, w = h * p + f * v + u;
              b < t && (t = b), w < n && (n = w), b > i && (i = b), w > r && (r = w), o = !0;
            }
          } else
            for (const [c, u] of a)
              c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          break;
        }
        case "circle": {
          const a = s.radius;
          s.x - a < t && (t = s.x - a), s.y - a < n && (n = s.y - a), s.x + a > i && (i = s.x + a), s.y + a > r && (r = s.y + a), o = !0;
          break;
        }
        case "ellipse": {
          const a = s.radiusX, c = s.radiusY;
          s.x - a < t && (t = s.x - a), s.y - c < n && (n = s.y - c), s.x + a > i && (i = s.x + a), s.y + c > r && (r = s.y + c), o = !0;
          break;
        }
      }
  return o ? { minX: t, minY: n, maxX: i, maxY: r } : null;
}
l(QP, "regionShapesBBox");
function ZP(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
l(ZP, "bboxesOverlap");
const Vv = 100, Gv = 32;
function eD(e, t, n = {}) {
  const i = n.scalingFactor ?? Vv, r = n.vertexCount ?? Gv, o = [];
  for (const a of e) {
    const c = a.shapes ?? [], u = QP(c);
    if (!u) continue;
    const d = Wv(c, i, t, r);
    d.length !== 0 && o.push({ region: a, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let a = 0; a < o.length; a++)
    for (let c = a + 1; c < o.length; c++)
      ZP(o[a].bbox, o[c].bbox) && JP(o[a].paths, o[c].paths, t, i) && (s.add(o[a].region), s.add(o[c].region));
  return [...s];
}
l(eD, "findOverlappingRegions");
function tD(e, t, n = {}) {
  const i = n.scalingFactor ?? Vv, r = n.vertexCount ?? Gv;
  let o = [];
  const s = [];
  for (let a = 0; a < e.length; a++) {
    const c = e[a], u = c.shapes ?? [], d = Wv(u, i, t, r);
    if (a === 0) {
      o = Oh(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = XP(d, o, t), h = [];
    for (const { path: g, hole: p } of Nu(f))
      h.push(Hv(g, i, p));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    s.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = Oh(m, t);
  }
  return s;
}
l(tD, "resolveOverlaps");
var Yh, Xt, Tn, At, _n, zv, Kv, Yv;
const Ve = class Ve extends He(Be) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    O(this, _n);
    /** @type {object[]} Ordered region documents. */
    O(this, Xt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    O(this, Tn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    O(this, At, null);
    k(this, Xt, [...n.regions ?? []]);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    return {
      regions: y(this, Xt).map((n) => ({
        id: n.id,
        name: n.name,
        color: n.color ?? "#999999",
        shapeCount: (n.shapes ?? []).length,
        isSingle: (n.shapes ?? []).length === 1,
        excluded: y(this, Tn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), N(this, _n, zv).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  /**
   * Open the resolver. Detects overlapping regions first; if none overlap,
   * shows a notification and does not open.
   */
  static open() {
    var o, s;
    const n = ((s = (o = canvas.scene) == null ? void 0 : o.regions) == null ? void 0 : s.contents) ?? [];
    if (n.length < 2) {
      ui.notifications.info("Need at least 2 regions to check for overlaps.");
      return;
    }
    const i = eD(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new Ve({ regions: i }).render(!0);
  }
};
Xt = new WeakMap(), Tn = new WeakMap(), At = new WeakMap(), _n = new WeakSet(), zv = /* @__PURE__ */ l(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && N(this, _n, Kv).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (a) => {
      a.stopPropagation();
      const c = Number(s.dataset.index), u = y(this, Xt)[c];
      u && (y(this, Tn).has(u.id) ? y(this, Tn).delete(u.id) : y(this, Tn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => N(this, _n, Yv).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Kv = /* @__PURE__ */ l(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      k(this, At, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(y(this, At))), requestAnimationFrame(() => r.classList.add("is-dragging"));
    }), r.addEventListener("dragover", (o) => {
      o.preventDefault(), o.dataTransfer.dropEffect = "move";
      const s = r.getBoundingClientRect(), a = s.top + s.height / 2, c = o.clientY < a;
      for (const u of n.querySelectorAll(".overlap-resolver__item"))
        u.classList.remove("or--insert-before", "or--insert-after");
      r.classList.add(c ? "or--insert-before" : "or--insert-after");
    }), r.addEventListener("dragleave", () => {
      r.classList.remove("or--insert-before", "or--insert-after");
    }), r.addEventListener("drop", (o) => {
      o.preventDefault();
      for (const h of n.querySelectorAll(".overlap-resolver__item"))
        h.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
      if (y(this, At) == null) return;
      const s = Number(r.dataset.index), a = r.getBoundingClientRect(), c = a.top + a.height / 2;
      let u = o.clientY < c ? s : s + 1;
      const d = y(this, At);
      if (d === u || d + 1 === u) {
        k(this, At, null);
        return;
      }
      const [f] = y(this, Xt).splice(d, 1);
      d < u && u--, y(this, Xt).splice(u, 0, f), k(this, At, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      k(this, At, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Yv = /* @__PURE__ */ l(async function() {
  const n = y(this, Xt).filter((s) => !y(this, Tn).has(s.id)), i = tD(n, ClipperLib);
  if (i.length === 0) {
    ui.notifications.info("No overlaps found after applying priority order."), this.close();
    return;
  }
  const r = i.map(({ region: s, newShapes: a }) => ({
    _id: s.id,
    shapes: a
  }));
  await canvas.scene.updateEmbeddedDocuments("Region", r);
  const o = i.map(({ region: s }) => s.name).join(", ");
  ui.notifications.info(`Resolved overlaps: updated ${i.length} region(s) (${o}).`), this.close();
}, "#doResolve"), l(Ve, "OverlapResolverApplication"), j(Ve, "APP_ID", `${x}-overlap-resolver`), j(Ve, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ve, Ve, "DEFAULT_OPTIONS"),
  {
    id: Ve.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Yh = te(Ve, Ve, "DEFAULT_OPTIONS")) == null ? void 0 : Yh.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
    ),
    tag: "section",
    window: {
      title: "Overlap Resolver",
      icon: "fa-solid fa-scissors",
      resizable: !1
    },
    position: {
      width: 360,
      height: "auto"
    }
  },
  { inplace: !1 }
)), j(Ve, "PARTS", {
  content: {
    template: `modules/${x}/templates/overlap-resolver.html`
  }
});
let $u = Ve;
const nD = 0.01;
function Jv(e, t, n = nD) {
  return Math.abs(Number(e ?? 0) - Number(t ?? 0)) <= n;
}
l(Jv, "numericValuesEqual");
function iD(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) ? e === t : e.length !== t.length ? !1 : e.every((n, i) => Jv(n, t[i]));
}
l(iD, "pointArraysEqual");
function rD(e, t) {
  if (!e || !t) return e === t;
  if (e.type !== t.type || !!e.hole != !!t.hole) return !1;
  if (e.type === "polygon") return iD(e.points, t.points);
  for (const n of ["x", "y", "width", "height", "radius", "rotation"])
    if (!Jv(e[n], t[n])) return !1;
  return !0;
}
l(rD, "shapesEqual");
function oD(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !0 : e.some((n, i) => !rD(n, t[i]));
}
l(oD, "shapesDiffer");
function sD(e, t) {
  var u;
  const n = ge(t);
  if (!n) return;
  const i = n.querySelector("header.window-header") ?? ((u = n.closest("section")) == null ? void 0 : u.querySelector("header.window-header"));
  if (!i || i.querySelector('[data-action="openGlobalVisibility"]')) return;
  const r = i.querySelector("button.close") ?? i.querySelector('[data-action="close"]'), o = /* @__PURE__ */ l((d) => r ? r.before(d) : i.append(d), "insertBefore"), s = document.createElement("button");
  s.type = "button", s.className = "header-control fa-solid fa-object-union", s.dataset.action = "mergeAllRegionShapes", s.dataset.tooltip = "Merge shapes in all regions", s.setAttribute("aria-label", "Merge shapes in all regions"), s.addEventListener("click", async (d) => {
    var g, p;
    d.preventDefault(), d.stopPropagation();
    const f = ((p = (g = canvas.scene) == null ? void 0 : g.regions) == null ? void 0 : p.contents) ?? [];
    if (f.length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    const h = [];
    for (const v of f) {
      const b = (v.shapes ?? []).map((S) => foundry.utils.deepClone(S)), w = qv(b, ClipperLib);
      w && oD(b, w) && h.push({ _id: v.id, shapes: w });
    }
    if (h.length === 0) {
      ui.notifications.info("Nothing to merge — all regions already have simple shapes.");
      return;
    }
    await canvas.scene.updateEmbeddedDocuments("Region", h);
    const m = h.reduce((v, b) => v + b.shapes.length, 0);
    ui.notifications.info(`Merged shapes in ${h.length} region(s) (${m} shapes total).`);
  }), o(s);
  const a = document.createElement("button");
  a.type = "button", a.className = "header-control fa-solid fa-eye", a.dataset.action = "openGlobalVisibility", a.dataset.tooltip = "Global Region Visibility", a.setAttribute("aria-label", "Set visibility for all regions"), a.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), _u.open();
  }), o(a);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), $u.open();
  }), o(c);
}
l(sD, "injectRegionLegendButtons");
const aD = P("region-shapes"), lD = oe("region-shapes", { logger: aD });
function cD() {
  return lD.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      HP(e, t), YP(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      qP(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      sD(e, t);
    });
  });
}
l(cD, "registerRegionShapeHooks");
cD();
const Di = x, Yd = "softVisionAttenuation", Jd = "softVisionBrightness", Xd = "softVisionContrast", Qd = "softVisionSaturation", Fr = "softFade", Fi = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function ls(e) {
  try {
    const t = Number(game.settings.get(Di, e));
    return Number.isFinite(t) ? t : Fi[Mh(e)];
  } catch {
    return Fi[Mh(e)] ?? 0;
  }
}
l(ls, "getNumberSetting");
function Mh(e) {
  return {
    [Yd]: "attenuation",
    [Jd]: "brightness",
    [Xd]: "contrast",
    [Qd]: "saturation"
  }[e];
}
l(Mh, "settingToDefaultKey");
function uD(e) {
  game.settings.register(Di, Yd, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: Fi.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Di, Jd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: Fi.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Di, Xd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Fi.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Di, Qd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Fi.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
l(uD, "registerSettings");
const dD = P("soft-vision.vision-mode");
function fD() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
l(fD, "getVisionModeClass");
function mD() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
l(mD, "getColorAdjustmentsShader");
function hD() {
  const e = fD(), t = mD();
  return !e || !t ? null : new e({
    id: Fr,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: ls(Yd),
        brightness: ls(Jd),
        contrast: ls(Xd),
        saturation: ls(Qd)
      }
    }
  });
}
l(hD, "buildSoftVisionMode");
function ec() {
  var t;
  const e = hD();
  return e ? (CONFIG.Canvas.visionModes[Fr] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (dD.warn("Required classes not available yet; deferring."), !1);
}
l(ec, "refreshVisionMode");
const Xv = P("soft-vision"), gD = oe("soft-vision", { logger: Xv });
function pD() {
  return gD.run(() => {
    Hooks.once("init", () => {
      uD(ec);
    }), Hooks.once("setup", () => {
      ec();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[Fr] || ec();
      const e = game.modules.get(Di);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: Fr,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(Fr, !0);
        }
      }, Xv.info("API registered.");
    });
  });
}
l(pD, "registerSoftVisionHooks");
pD();
const Pu = x, Du = "softLightFade", mt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), Nh = P("soft-light.shader-patch"), yD = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, bD = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, tc = "uniform float saturation;", vD = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function SD() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(CONFIG.Canvas.lightAnimations))
    t.illuminationShader && e.add(t.illuminationShader);
  if (e.size > 0) {
    const t = e.values().next().value;
    let n = Object.getPrototypeOf(t);
    for (; n && n !== Function.prototype; ) {
      if (n.hasOwnProperty("SHADER_HEADER") && typeof n.fragmentShader == "string") {
        e.add(n);
        break;
      }
      n = Object.getPrototypeOf(n);
    }
  }
  return e;
}
l(SD, "collectIlluminationShaders");
function wD(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(tc);
  if (n === -1)
    return Nh.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + tc.length) + yD + t.slice(n + tc.length), r = i.indexOf(vD);
  if (r === -1)
    return Nh.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + bD + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: mt.enabled,
    softFadeThreshold: mt.threshold,
    softFadeSaturation: mt.saturation,
    softFadeBrightness: mt.brightness
  }), !0;
}
l(wD, "patchShaderClass");
function ED() {
  const e = SD();
  let t = 0;
  for (const n of e)
    wD(n) && t++;
  return t;
}
l(ED, "patchIlluminationShaders");
const TD = P("soft-light.uniforms");
function CD() {
  var n, i;
  const e = (i = (n = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : n.sources) == null ? void 0 : i.PointLightSource;
  if (!e) return null;
  let t = e.prototype;
  for (; t; ) {
    if (t.hasOwnProperty("_updateCommonUniforms")) return t;
    t = Object.getPrototypeOf(t);
  }
  return null;
}
l(CD, "getBaseLightSourceProto");
function LD() {
  const e = CD();
  if (!e)
    return TD.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
  const t = e._updateCommonUniforms;
  return e._updateCommonUniforms = /* @__PURE__ */ l(function(i) {
    var a, c;
    t.call(this, i);
    const r = i == null ? void 0 : i.uniforms;
    if (!r || !("softFadeEnabled" in r)) return;
    const o = (a = this.object) == null ? void 0 : a.document;
    if (!o) {
      r.softFadeEnabled = !1;
      return;
    }
    const s = (c = o.getFlag) == null ? void 0 : c.call(o, Pu, Du);
    if (!(s != null && s.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = s.threshold ?? mt.threshold, r.softFadeSaturation = s.saturation ?? mt.saturation, r.softFadeBrightness = s.brightness ?? mt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
l(LD, "patchUniformUpdater");
function ID() {
  Hooks.on("renderAmbientLightConfig", kD);
}
l(ID, "registerLightConfigUI");
function kD(e, t) {
  var b, w, S, E;
  const n = ge(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((w = r.getFlag) == null ? void 0 : w.call(r, Pu, Du)) ?? {}, s = o.enabled ?? mt.enabled, a = o.threshold ?? mt.threshold, c = o.saturation ?? mt.saturation, u = o.brightness ?? mt.brightness, d = `flags.${Pu}.${Du}`, f = document.createElement("fieldset");
  f.className = "eidolon-soft-light-fade", f.innerHTML = `
		<legend>Soft Fade</legend>
		<div class="form-group">
			<label>Enable Soft Fade</label>
			<input type="checkbox" name="${d}.enabled" ${s ? "checked" : ""}>
		</div>
		<div class="form-group eidolon-soft-light-threshold-group" ${s ? "" : 'style="opacity: 0.5"'}>
			<label>Fade Threshold</label>
			<div class="form-fields">
				<input type="range" name="${d}.threshold"
					min="0" max="0.95" step="0.05"
					value="${a}">
				<span class="range-value">${a}</span>
			</div>
			<p class="hint">How far from center the fade begins (0 = edge only, 0.95 = almost center).</p>
		</div>
		<div class="form-group eidolon-soft-light-saturation-group" ${s ? "" : 'style="opacity: 0.5"'}>
			<label>Edge Saturation</label>
			<div class="form-fields">
				<input type="range" name="${d}.saturation"
					min="-1" max="0" step="0.05"
					value="${c}">
				<span class="range-value">${c}</span>
			</div>
			<p class="hint">Desaturation strength at the edge (-1 = full greyscale, 0 = no change).</p>
		</div>
		<div class="form-group eidolon-soft-light-brightness-group" ${s ? "" : 'style="opacity: 0.5"'}>
			<label>Edge Brightness</label>
			<div class="form-fields">
				<input type="range" name="${d}.brightness"
					min="-0.5" max="0" step="0.05"
					value="${u}">
				<span class="range-value">${u}</span>
			</div>
			<p class="hint">Darkening at the edge (-0.5 = strong, 0 = no change).</p>
		</div>
	`, i.appendChild(f);
  const h = f.querySelector('input[type="checkbox"]'), m = f.querySelector(".eidolon-soft-light-threshold-group"), g = f.querySelector(".eidolon-soft-light-saturation-group"), p = f.querySelector(".eidolon-soft-light-brightness-group"), v = [m, g, p];
  h == null || h.addEventListener("change", () => {
    const I = h.checked;
    for (const T of v)
      T && (T.style.opacity = I ? "" : "0.5");
  });
  for (const I of f.querySelectorAll('input[type="range"]')) {
    const T = (S = I.parentElement) == null ? void 0 : S.querySelector(".range-value");
    T && I.addEventListener("input", () => {
      T.textContent = I.value;
    });
  }
  (E = e.setPosition) == null || E.call(e, { height: "auto" });
}
l(kD, "handleRender");
const Fu = P("soft-light"), AD = oe("soft-light", { logger: Fu });
function OD() {
  return AD.run(() => {
    Hooks.once("init", () => {
      const e = ED();
      Fu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      LD() && Fu.info("Uniform updater installed.");
    }), ID();
  });
}
l(OD, "registerSoftLightHooks");
OD();
function Zd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (Qv() ? void 0 : globalThis.CanvasAnimation);
}
l(Zd, "getCanvasAnimationClass");
function El() {
  var e, t, n, i, r, o, s;
  return ((e = globalThis.TokenDocument) == null ? void 0 : e.implementation) ?? ((i = (n = (t = globalThis.foundry) == null ? void 0 : t.documents) == null ? void 0 : n.TokenDocument) == null ? void 0 : i.implementation) ?? ((s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.documentClass) == null ? void 0 : s.implementation);
}
l(El, "getTokenDocumentImplementation");
function Qv() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
l(Qv, "isFoundryV13OrLater");
function Zv() {
  var n, i, r, o, s;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = ((s = (o = globalThis.game) == null ? void 0 : o.release) == null ? void 0 : s.generation) ?? Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 14;
}
l(Zv, "isFoundryV14OrLater");
function Ru(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = MD(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => ND(r == null ? void 0 : r.action));
  if (Qv()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
l(Ru, "isForcedMovementEvent");
function MD(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
l(MD, "getMovementWaypoints");
function ND(e) {
  var i, r, o, s, a, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (a = (s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : s.actions) == null ? void 0 : a[e]) == null ? void 0 : c.teleport) === !0;
}
l(ND, "isForcedMovementAction");
function Bu(e, t = []) {
  const n = [];
  for (const i of t) {
    const r = Array.from(i.combatants).filter((o) => {
      var a;
      return (o.sceneId ?? ((a = i.scene) == null ? void 0 : a.id) ?? i.scene) === e.parent.id && o.tokenId === e.id;
    }).map((o) => o.id);
    r.length && n.push({ combat: i, ids: r });
  }
  return n;
}
l(Bu, "getTeleportCombatants");
function eS({ token: e, destination: t, user: n, users: i = [], combats: r = ((o) => (o = globalThis.game) == null ? void 0 : o.combats)() ?? [] } = {}) {
  if (!e || !t || !n) return !1;
  const s = Zv() && e.parent !== t.parent && Bu(e, r).length > 0;
  if ((e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) && (!s || n.isGM)) return !!n.isSelf;
  const c = Array.from(i ?? []).filter(
    (u) => u.active && u.isGM && u.can("TOKEN_CREATE") && u.can("TOKEN_DELETE")
  );
  return c.length === 0 ? !1 : (c.sort(xD), !!c[0].isSelf);
}
l(eS, "shouldTeleport");
function xD(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || _D(e.id, t.id);
}
l(xD, "compareTeleportExecutors");
function _D(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
l(_D, "compareUserIds");
async function $D({
  behavior: e,
  event: t,
  fromUuidSyncFn: n,
  RegionDocumentClass: i,
  canvasAnimation: r,
  confirmDialog: o,
  teleportToken: s,
  shouldTeleport: a,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Directional Teleport:"
} = {}) {
  var m, g;
  const d = n == null ? void 0 : n(e == null ? void 0 : e.destination);
  if (!(d instanceof i))
    return c.error(`${u} ${e == null ? void 0 : e.destination} does not exist`), { teleported: !1, reason: "missing-destination" };
  const f = (m = t == null ? void 0 : t.data) == null ? void 0 : m.token, h = t == null ? void 0 : t.user;
  if (!a(f, d, h))
    return { teleported: !1, reason: "permission" };
  if (f.object) {
    const p = (g = r == null ? void 0 : r.getAnimation) == null ? void 0 : g.call(r, f.object.animationName);
    p && await p.promise;
  }
  return e != null && e.choice && (h != null && h.isSelf) && !await o(f, d) ? { teleported: !1, reason: "cancelled" } : (await s(f, d, h), { teleported: !0, reason: "teleported" });
}
l($D, "handleDirectionalTeleportEvent");
function tS(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = nS
} = {}) {
  const s = e.document.parent, a = s.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!a.isGridless) {
    const p = [], [v, b, w, S] = a.getOffsetRange(
      new i(0, 0, s.dimensions.width, s.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let E = v; E < w; E++)
      for (let I = b; I < S; I++) {
        const T = a.getCenterPoint({ i: E, j: I });
        if (!e.polygonTree.testPoint(T)) continue;
        const L = t.getSnappedPosition({ x: T.x - u.x, y: T.y - u.y });
        L.x = Math.round(L.x), L.y = Math.round(L.y), L.elevation = c, e.polygonTree.testPoint(t.getCenterPoint(L)) && t.testInsideRegion(e, L) && p.push(L);
      }
    p.length !== 0 && (d = p[Math.floor(n() * p.length)]);
  }
  if (d) return d;
  const { vertices: f, indices: h } = e.triangulation, m = [];
  let g = 0;
  for (let p = 0; p < h.length; p += 3) {
    const v = h[p] * 2, b = h[p + 1] * 2, w = h[p + 2] * 2, S = Math.abs(
      (f[b] - f[v]) * (f[w + 1] - f[v + 1]) - (f[w] - f[v]) * (f[b + 1] - f[v + 1])
    ) / 2;
    g += S, m.push(S);
  }
  for (let p = 0; p < 10; p++) {
    let v, b = g * n();
    for (v = 0; v < m.length - 1 && (b -= m[v], !(b < 0)); v++)
      ;
    const w = 3 * v, S = h[w] * 2, E = h[w + 1] * 2, I = h[w + 2] * 2, T = Math.sqrt(n()), L = n(), A = T * (1 - L), M = T * L, _ = Math.round(
      f[S] + (f[E] - f[S]) * A + (f[I] - f[S]) * M - u.x
    ), D = Math.round(
      f[S + 1] + (f[E + 1] - f[S + 1]) * A + (f[I + 1] - f[S + 1]) * M - u.y
    ), F = { x: _, y: D, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint(F)) && t.testInsideRegion(e, F)) {
      d = F;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
l(tS, "getRandomDestination");
function nS(e, t) {
  const n = t.document.elevation, i = Hu(e.bottom), r = Hu(e.top), o = i != null, s = r != null;
  return o && s ? DD(n, i, r) : o ? Math.max(n, i) : s ? Math.min(n, r) : n;
}
l(nS, "resolveClampedTokenElevation");
function PD(e, t) {
  const n = Hu(e.bottom);
  return n ?? nS(e, t);
}
l(PD, "resolveRegionBottomElevation");
function Hu(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
l(Hu, "toFiniteNumber");
function DD(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
l(DD, "clamp");
async function FD(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: s = El(),
  combats: a = ((p) => (p = globalThis.game) == null ? void 0 : p.combats)() ?? [],
  socket: c = ((v) => (v = globalThis.game) == null ? void 0 : v.socket)(),
  panToToken: u = !1,
  canvas: d = globalThis.canvas
} = {}) {
  const b = t.parent, w = e.parent, S = t.object ?? new r(t);
  let E;
  if (w === b)
    E = e;
  else {
    if (!s)
      throw new Error("Token document implementation is unavailable.");
    const A = e.toObject();
    delete A._id, E = s.fromSource(A, { parent: b });
  }
  const I = E.object ?? new o(E);
  I.animationContexts.size !== 0 && E.reset();
  let T;
  try {
    T = i(S, I);
  } finally {
    t.object || S.destroy({ children: !0 }), (!E.id || !E.object) && I.destroy({ children: !0 });
  }
  if (e === E)
    return await e.update(T, { teleport: !0, forced: !0 }), u && n.isSelf && await xh({ token: e, destination: T, canvas: d }), { destinationToken: e, destination: T, crossScene: !1 };
  E.updateSource(T);
  const L = E.toObject();
  b.tokens.has(e.id) ? delete L._id : L._id = e.id, E = await s.create(E, {
    parent: b,
    keepId: !0
  });
  for (const A of a) {
    const M = [];
    for (const _ of A.combatants)
      _.sceneId === w.id && _.tokenId === e.id && M.push({
        _id: _.id,
        sceneId: b.id,
        tokenId: E.id
      });
    M.length && await A.updateEmbeddedDocuments("Combatant", M);
  }
  return await e.delete(), n.isSelf ? (w.isView && await b.view(), u && await xh({ token: E, destination: T, canvas: d })) : w.id === n.viewedScene && await c.emit("pullToScene", b.id, n.id), { destinationToken: E, destination: T, crossScene: !0 };
}
l(FD, "teleportTokenLegacy");
async function xh({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = RD({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
l(xh, "panCanvasToToken");
function RD({ token: e, destination: t, canvas: n }) {
  var a, c, u, d, f, h, m, g;
  const i = (a = e == null ? void 0 : e.object) == null ? void 0 : a.center;
  if (Number.isFinite(i == null ? void 0 : i.x) && Number.isFinite(i == null ? void 0 : i.y)) return {
    x: i.x,
    y: i.y
  };
  const r = ((u = (c = e == null ? void 0 : e.parent) == null ? void 0 : c.grid) == null ? void 0 : u.size) ?? ((f = (d = n == null ? void 0 : n.scene) == null ? void 0 : d.grid) == null ? void 0 : f.size) ?? ((h = n == null ? void 0 : n.grid) == null ? void 0 : h.size), o = Number((e == null ? void 0 : e.width) ?? ((m = e == null ? void 0 : e.document) == null ? void 0 : m.width) ?? 1), s = Number((e == null ? void 0 : e.height) ?? ((g = e == null ? void 0 : e.document) == null ? void 0 : g.height) ?? 1);
  return !Number.isFinite(t == null ? void 0 : t.x) || !Number.isFinite(t == null ? void 0 : t.y) || !Number.isFinite(r) ? null : {
    x: t.x + o * r / 2,
    y: t.y + s * r / 2
  };
}
l(RD, "getTokenCenter");
function BD(e, t) {
  const n = t.parent, i = Array.from(t.levels ?? []), r = i.length ? i : Array.from(n.levels.keys());
  if (r.some((o) => !n.levels.has(o)))
    throw new Error(`${t.uuid} references a missing destination Level.`);
  if (r.length === 1) return r[0];
  if (e.parent === n && r.includes(e.level)) return e.level;
  throw new Error(`${t.uuid} has no unambiguous destination Level. Assign the destination Region to one Level.`);
}
l(BD, "resolveDestinationLevel");
async function HD(e, t, n, {
  executor: i = ((a) => (a = globalThis.game) == null ? void 0 : a.user)(),
  combats: r = ((c) => (c = globalThis.game) == null ? void 0 : c.combats)() ?? [],
  TokenDocumentImplementation: o = El(),
  randomID: s = ((d) => (d = ((u) => (u = globalThis.foundry) == null ? void 0 : u.utils)()) == null ? void 0 : d.randomID)()
} = {}) {
  if (typeof t.spawnTokens != "function" || !(o != null && o.create))
    throw new Error("Native token placement and document creation are unavailable.");
  if (!e.isOwner || !(i != null && i.can("TOKEN_CREATE")) || !(i != null && i.can("TOKEN_DELETE")))
    throw new Error("Cross-scene teleport requires token ownership and TOKEN_CREATE/TOKEN_DELETE permissions.");
  const f = Bu(e, r).map(({ combat: S, ids: E }) => ({
    combat: S,
    before: E.map((I) => {
      const T = S.combatants.get(I);
      return { _id: I, sceneId: T.sceneId, tokenId: T.tokenId };
    })
  }));
  if (f.length && !i.isGM)
    throw new Error("A GM must execute cross-scene teleport for a token in combat.");
  const h = t.parent, [m] = await t.spawnTokens([e], { ...n, create: !1 });
  if (!m) throw new Error("No valid native teleport placement was produced.");
  const g = m.toObject();
  let p = e.id;
  for (; !p || h.tokens.has(p); ) p = s();
  g._id = p;
  let v;
  try {
    v = await o.create(g, { parent: h, keepId: !0 });
  } catch (S) {
    throw cs(
      "Destination creation was not confirmed; origin retained. Inspect the destination before retrying.",
      S,
      e,
      { uuid: `Scene.${h.id}.Token.${p}` }
    );
  }
  if (!v) throw new Error("Destination token creation was cancelled; the origin is unchanged.");
  let b = !1, w = !1;
  try {
    if (v.level !== n.level || !v.testInsideRegion(t))
      throw new Error("Destination token creation did not preserve the requested placement.");
    for (const { combat: E, before: I } of f) {
      const T = I.map(({ _id: L }) => ({ _id: L, sceneId: h.id, tokenId: v.id }));
      await _h(E, T);
    }
    b = !0;
    const S = await e.delete({ replacements: { [e.id]: v.uuid } });
    if (w = !0, !S || e.parent.tokens.has(e.id))
      throw new Error("Origin token deletion was cancelled.");
    return v;
  } catch (S) {
    if (b && !w)
      throw cs("Could not confirm origin deletion; the destination and combat references were retained for review.", S, e, v);
    try {
      for (const { combat: I, before: T } of [...f].reverse()) {
        const L = [];
        for (const A of T) {
          const M = I.combatants.get(A._id);
          if (!iS(M, A)) {
            if ((M == null ? void 0 : M.sceneId) !== h.id || (M == null ? void 0 : M.tokenId) !== v.id)
              throw new Error(`Combatant ${A._id} changed independently; recovery requires review.`);
            L.push(A);
          }
        }
        L.length && await _h(I, L);
      }
      if (!e.parent.tokens.has(e.id)) throw new Error("Origin is unavailable; destination retained.");
      if (Bu(v, r).length) throw new Error("Destination gained combat references; destination retained.");
      if (!await v.delete() || h.tokens.has(v.id)) throw new Error("Destination cleanup was cancelled.");
    } catch (E) {
      throw cs("Teleport interrupted; automatic recovery could not finish. Retained tokens require review.", new AggregateError([S, E]), e, v);
    }
    throw cs("Teleport cancelled; origin and combat references restored.", S, e, v);
  }
}
l(HD, "transferTokenNative");
async function _h(e, t) {
  if (await e.updateEmbeddedDocuments("Combatant", t), t.some((n) => !iS(e.combatants.get(n._id), n)))
    throw new Error(`Combat ${e.id} did not accept all teleport reference updates.`);
}
l(_h, "updateReferences");
function iS(e, t) {
  return e && e.sceneId === t.sceneId && e.tokenId === t.tokenId;
}
l(iS, "matchesReference");
function cs(e, t, n, i) {
  const r = new Error(`${e} Origin: ${n.uuid}; destination: ${i.uuid}`, { cause: t });
  return r.originToken = n.uuid, r.destinationToken = i.uuid, r;
}
l(cs, "transferError");
const qD = P("teleport.native"), us = /* @__PURE__ */ new Map();
async function jD(e, t, n, i = {}) {
  const r = e.uuid;
  if (us.has(r)) return us.get(r);
  const o = Promise.resolve().then(() => UD(e, t, n, i));
  us.set(r, o);
  try {
    return await o;
  } finally {
    us.delete(r);
  }
}
l(jD, "teleportTokenNative");
async function UD(e, t, n, {
  elevationMode: i = "clamp",
  panToToken: r = !1,
  canvas: o = globalThis.canvas,
  executor: s = ((u) => (u = globalThis.game) == null ? void 0 : u.user)(),
  logger: a = qD,
  combats: c = ((d) => (d = globalThis.game) == null ? void 0 : d.combats)() ?? []
} = {}) {
  var w, S, E;
  a = ((w = a.withOperation) == null ? void 0 : w.call(a)) ?? a;
  const f = e.parent, h = t.parent, m = e.level, g = f !== h, p = {
    originToken: e.uuid,
    destinationRegion: t.uuid,
    originLevel: m,
    elevationMode: i,
    runtime: (S = globalThis.game) == null ? void 0 : S.version
  };
  let v;
  try {
    if (typeof t.teleportToken != "function" || typeof t.clone != "function")
      throw new Error("Native Region teleportation is unavailable on this Foundry runtime.");
    const I = BD(e, t);
    if (i !== "bottom" && i !== "clamp")
      throw new Error(`Unknown teleport elevation mode: ${i}`);
    const T = t.elevation.bottom;
    Object.assign(p, { destinationLevel: I });
    const L = i === "bottom" && Number.isFinite(T) ? t.clone({ elevation: { bottom: T, top: T, topInclusive: !0 } }) : t, A = { level: I, placement: "random", snap: !0, avoidOccupied: !1, pan: !1 };
    if (v = g ? await HD(e, L, A, { executor: s, combats: c }) : await L.teleportToken(e, A), v.level !== I || !v.testInsideRegion(L))
      throw new Error("Native teleport did not establish the requested destination membership.");
  } catch (I) {
    throw a.error("Native teleport failed.", I, { ...p, retainedDestination: I.destinationToken }), I;
  }
  const b = {
    x: v.x,
    y: v.y,
    elevation: v.elevation,
    level: v.level
  };
  a.event("teleport.completed", { ...p, destinationToken: v.uuid, crossScene: g });
  try {
    const I = { level: b.level, controlledTokens: [v.id] };
    if (n.isSelf && f.isView && ((E = o == null ? void 0 : o.level) == null ? void 0 : E.id) === m) {
      if ((g || m !== b.level) && await h.view(I), r && typeof (o == null ? void 0 : o.animatePan) == "function") {
        const { x: T, y: L } = v.getCenterPoint();
        await o.animatePan({ x: T, y: L });
      }
    } else !n.isSelf && (s != null && s.isGM) && n.viewedScene === f.id && (g || n.viewedLevel === m) && h.pullUsers([n], I);
  } catch (I) {
    a.error("Token teleported, but its destination view could not be synchronized.", I, {
      ...p,
      destinationToken: v.uuid,
      teleportCompleted: !0
    });
  }
  return { destinationToken: v, destination: b, crossScene: g };
}
l(UD, "executeNativeTeleport");
async function rS(e, t, n, i = {}) {
  return Zv() ? jD(e, t, n, i) : FD(e, t, n, i);
}
l(rS, "teleportTokenToRegion");
function WD({
  RegionBehaviorType: e,
  BooleanField: t,
  StringField: n,
  RegionPickerField: i,
  DirectionPillField: r,
  logPrefix: o
}) {
  var s;
  return s = class extends e {
    static defineSchema() {
      return {
        destination: new i({
          required: !1,
          initial: "",
          nullable: !1
        }),
        choice: new t(),
        directions: new r({
          required: !0,
          initial: "",
          nullable: !1
        }),
        event: new n({
          required: !0,
          initial: "enter",
          choices: {
            enter: "On Enter (from)",
            exit: "On Exit (toward)"
          }
        })
      };
    }
    static _detectDirection(c, u) {
      return Cv(c, u);
    }
    static _findEnterSegment(c) {
      return Lv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return Iv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return W$(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || Ru(c) || s._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await s._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || Ru(c) || s._matchesDirection(
        c.data.segments,
        this.directions,
        "exit"
      ) && await s._handleTeleport.call(this, c);
    }
    static async _onTokenPreMove(c) {
      if (!(this.event !== "enter" || !this.destination) && s._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      )) {
        for (const u of c.data.segments)
          if (u.type === Region.MOVEMENT_SEGMENT_TYPES.ENTER) {
            c.data.destination = u.to;
            break;
          }
      }
    }
    static async _handleTeleport(c) {
      await $D({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: Zd(),
        confirmDialog: /* @__PURE__ */ l((u, d) => s._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ l((u, d, f) => s._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ l((u, d, f) => s._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return eS({ token: c, destination: u, user: d, users: game.users });
    }
    static async _confirmDialog(c, u) {
      var m, g;
      const d = ((g = (m = foundry.applications) == null ? void 0 : m.api) == null ? void 0 : g.DialogV2) ?? Dialog, f = game.user.isGM ? "EIDUTIL.TYPES.directionalTeleport.ConfirmGM" : "EIDUTIL.TYPES.directionalTeleport.Confirm", h = game.i18n.format(f, {
        token: c.name,
        region: u.name,
        scene: u.parent.name
      });
      return d.confirm({
        window: { title: game.i18n.localize("EIDUTIL.directionalTeleport.typeLabel") },
        content: `<p>${h}</p>`,
        rejectClose: !1
      });
    }
    static _getRandomDestination(c, u) {
      return tS(c, u);
    }
    static async _teleportToken(c, u, d) {
      await rS(c, u, d, {
        getDestination: /* @__PURE__ */ l((f, h) => s._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: El(),
        combats: game.combats,
        socket: game.socket
      });
    }
  }, l(s, "DirectionalTeleportRegionBehaviorType"), j(s, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.directionalTeleport"]), j(s, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: s._onTokenMoveIn,
    [CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: s._onTokenPreMove,
    [CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: s._onTokenMoveOut
  }), s;
}
l(WD, "createDirectionalTeleportRegionBehaviorType");
function VD(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), s = e.querySelector(".eidutil-pill-add"), a = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !s || !a) return;
  $h(e, t), t && t.addEventListener("change", () => $h(e, t));
  const c = /* @__PURE__ */ l(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ l(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ l(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= no.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ l(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of a.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ l((m) => {
    const g = oS(t), p = document.createElement("span");
    p.classList.add("eidutil-pill"), p.dataset.value = m, p.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${Iu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(p);
  }, "addPill");
  i.addEventListener("click", (m) => {
    const g = m.target.closest(".eidutil-pill-remove");
    g && (m.preventDefault(), g.closest(".eidutil-pill").remove(), c(), u(), d(), f());
  }), s.addEventListener("pointerdown", (m) => {
    m.preventDefault(), m.stopPropagation(), f();
    const g = a.style.display === "none";
    a.style.display = g ? "block" : "none", g && setTimeout(() => {
      const p = /* @__PURE__ */ l((v) => {
        a.contains(v.target) || (a.style.display = "none", document.removeEventListener("pointerdown", p, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", p, !0);
    }, 0);
  }), a.addEventListener("pointerdown", (m) => {
    const g = m.target.closest(".eidutil-pill-option");
    g && (m.preventDefault(), m.stopPropagation(), h(g.dataset.value), c(), a.style.display = "none", u(), d());
  });
}
l(VD, "activateDirectionPills");
function oS(e) {
  return (e == null ? void 0 : e.value) === "enter" ? j$ : ku;
}
l(oS, "getDirectionIconMap");
function $h(e, t) {
  const n = oS(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
l($h, "refreshDirectionPillIcons");
function GD(e, t) {
  var a, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) VD(d, u);
  }
  const i = (c = (a = e.document) == null ? void 0 : a.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = Vd(i == null ? void 0 : i.folder), s = t.querySelectorAll(".eidutil-region-picker");
  for (const u of s) Tv(u, r, o);
}
l(GD, "bindDirectionalTeleportConfigInteractions");
function zD({ StringField: e, escape: t = Oe }) {
  const r = class r extends e {
    /** @override */
    _toInput(a) {
      const c = a.value || "", u = Av(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = Ov({
        name: a.name,
        uuid: c,
        displayLabel: u,
        escape: t
      }), d;
    }
  };
  l(r, "RegionPickerField");
  let n = r;
  const o = class o extends e {
    /** @override — returns static HTML, no event listeners */
    _toInput(a) {
      const c = a.value || "", u = document.createElement("div");
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = G$({
        name: a.name,
        currentValue: c,
        escape: t
      }), u;
    }
  };
  l(o, "DirectionPillField");
  let i = o;
  return { RegionPickerField: n, DirectionPillField: i };
}
l(zD, "createDirectionalTeleportFieldClasses");
const sS = "eidolon-utilities", KD = "directionalTeleport", nc = `${sS}.${KD}`, YD = `[${sS}] Directional Teleport:`, aS = P("directional-teleport"), JD = oe("directional-teleport", { logger: aS });
JD.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = zD({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", GD);
    const o = WD({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: YD
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [nc]: o
    }), CONFIG.RegionBehavior.typeLabels[nc] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[nc] = "fa-solid fa-compass", aS.info("Behavior registered.");
  });
});
const lS = "eidolon-utilities", cS = "elevatorStop", Ls = `${lS}.${cS}`, Zt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, ro = "__eidolon_dialog_cancel__";
async function XD({
  title: e,
  prompt: t,
  fieldLabel: n,
  options: i,
  checkboxes: r = [],
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: a = "fa-solid fa-check",
  cancelIconClass: c = "fa-solid fa-xmark",
  returnDetails: u = !1,
  dialogV2: d = ((g) => (g = ((m) => (m = ((h) => (h = globalThis.foundry) == null ? void 0 : h.applications)()) == null ? void 0 : m.api)()) == null ? void 0 : g.DialogV2)(),
  legacyDialog: f = globalThis.Dialog
} = {}) {
  const p = tF(i);
  if (p.length === 0) return null;
  const v = nF(r), b = eF({ prompt: t, fieldLabel: n, choices: p, checkboxes: v });
  return typeof (d == null ? void 0 : d.wait) == "function" ? QD({
    DialogV2: d,
    title: e,
    content: b,
    choices: p,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: a,
    cancelIconClass: c,
    returnDetails: u
  }) : typeof f == "function" ? ZD({
    DialogClass: f,
    title: e,
    content: b,
    choices: p,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: a,
    cancelIconClass: c,
    returnDetails: u
  }) : null;
}
l(XD, "chooseSelectOptionDialog");
async function QD({
  DialogV2: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: a,
  cancelIconClass: c,
  returnDetails: u
}) {
  const d = await e.wait({
    window: { title: t },
    content: n,
    buttons: [
      {
        action: "choose",
        label: o,
        icon: a,
        default: !0,
        callback: /* @__PURE__ */ l((f, h, m) => uS(rF({ event: f, button: h, dialog: m }), r), "callback")
      },
      {
        action: "cancel",
        label: s,
        icon: c,
        callback: /* @__PURE__ */ l(() => ro, "callback")
      }
    ],
    rejectClose: !1
  });
  return dS(i, d, u);
}
l(QD, "chooseWithDialogV2");
function ZD({
  DialogClass: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: a,
  cancelIconClass: c,
  returnDetails: u
}) {
  return new Promise((d) => {
    let f = !1;
    const h = /* @__PURE__ */ l((m) => {
      f || (f = !0, d(dS(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${Oe(a)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ l((m) => h(uS(m, r)), "callback")
        },
        cancel: {
          icon: `<i class="${Oe(c)}"></i>`,
          label: s,
          callback: /* @__PURE__ */ l(() => h(ro), "callback")
        }
      },
      default: "choose",
      close: /* @__PURE__ */ l(() => h(ro), "close")
    }).render(!0);
  });
}
l(ZD, "chooseWithLegacyDialog");
function eF({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((a, c) => `<option value="${c}">${Oe(a.label)}</option>`).join(""), o = i.map((a) => `<label class="checkbox"><input type="checkbox" name="${Oe(a.name)}" ${a.checked ? "checked" : ""}> ${Oe(a.label)}</label>`).join(""), s = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${Oe(e)}</p><div class="form-group"><label>${Oe(t)}</label><select name="choiceIndex">${r}</select></div>${s}</form>`;
}
l(eF, "buildSelectContent");
function tF(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
l(tF, "normalizeOptions");
function nF(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
l(nF, "normalizeCheckboxes");
function uS(e, t) {
  var s, a;
  const n = iF(e) ? e : (e == null ? void 0 : e[0]) ?? e, i = (a = (s = n == null ? void 0 : n.querySelector) == null ? void 0 : s.call(n, '[name="choiceIndex"]')) == null ? void 0 : a.value, r = Number(i);
  if (!Number.isInteger(r)) return ro;
  const o = Object.fromEntries(
    t.map((c) => {
      var u, d;
      return [
        c.name,
        !!((d = (u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, `[name="${c.name}"]`)) != null && d.checked)
      ];
    })
  );
  return { index: r, options: o };
}
l(uS, "readDialogResult");
function iF(e) {
  return (e == null ? void 0 : e.nodeType) === 1;
}
l(iF, "isDomElement");
function rF({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
l(rF, "resolveDialogRoot");
function dS(e, t, n) {
  var r;
  if (!t || t === ro || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
l(dS, "resolveChoice");
async function oF({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Zt.AUTO,
  chooseOptionDialog: r = XD,
  confirmDialog: o,
  i18n: s = ((a) => (a = globalThis.game) == null ? void 0 : a.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Zt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Zt.PICKER ? await sF({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: s
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : aF({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: s
  });
}
l(oF, "chooseElevatorStop");
async function sF({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, s = i ?? (o == null ? void 0 : o.confirm);
  if (typeof s != "function") return !0;
  const a = n.elevatorName || (t == null ? void 0 : t.elevatorName) || rn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = fS(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? rn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: a,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return s.call(i ? void 0 : o, {
    window: { title: a },
    content: `<p>${lF(c)}</p>`,
    rejectClose: !1
  });
}
l(sF, "confirmElevatorStop");
async function aF({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || rn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), s = fS(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
    token: (e == null ? void 0 : e.name) ?? rn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: o
  }, `Choose a destination for ${(e == null ? void 0 : e.name) ?? "token"}.`), a = await i({
    title: o,
    prompt: s,
    fieldLabel: rn(r, "EIDUTIL.TYPES.elevatorStop.FloorLabel", "Floor"),
    options: n.map((d) => {
      var f;
      return {
        label: (f = d.scene) != null && f.name && d.scene.name !== d.stopLabel ? `${d.stopLabel} — ${d.scene.name}` : d.stopLabel,
        value: d
      };
    }),
    checkboxes: [{
      name: "panToToken",
      label: rn(r, "EIDUTIL.TYPES.elevatorStop.PanToToken", "Center view on token"),
      checked: !0
    }],
    chooseLabel: rn(r, "EIDUTIL.TYPES.elevatorStop.Go", "Go"),
    cancelLabel: rn(r, "Cancel", "Cancel"),
    chooseIconClass: "fa-solid fa-elevator",
    cancelIconClass: "fa-solid fa-xmark",
    returnDetails: !0
  });
  return a ? {
    stop: a.value,
    panToToken: ((u = a.options) == null ? void 0 : u.panToToken) !== !1
  } : null;
}
l(aF, "pickElevatorStop");
function rn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
l(rn, "localize");
function fS(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
l(fS, "localizeFormat");
function lF(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
l(lF, "escapeHtml");
function cF(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), s = new Map(r.map((d) => [d.uuid, d])), a = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || a.has(d.id))) {
      a.add(d.id), c.push(d);
      for (const f of dF(d, r, o, s, n))
        a.has(f.id) || u.push(f);
    }
  }
  return c;
}
l(cF, "getLinkedSceneGroup");
function mS({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Rr(t);
  if (!e || !o) return [];
  const s = cF(e.parent, { scenes: n, fromUuidSyncFn: i }), a = [];
  for (const c of s)
    for (const u of fF(c))
      for (const d of mF(u)) {
        const f = hF(d);
        !f || Rr(f.elevatorId) !== o || a.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Rr(f.elevatorName),
          stopLabel: gF(f, c),
          stopOrder: pF(f.stopOrder),
          scene: c,
          isOrigin: yF(u, e)
        });
      }
  return a.sort(bF);
}
l(mS, "getElevatorStops");
function uF(e = {}) {
  return mS(e).filter((t) => !t.isOrigin);
}
l(uF, "getDestinationStops");
function dF(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const s of Xe(e)) {
    const a = Ph(s.target, n, i, r);
    a && o.set(a.id, a);
  }
  for (const s of t) {
    if (!s || s.id === e.id) continue;
    Xe(s).some((c) => {
      const u = Ph(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(s.id, s);
  }
  return Array.from(o.values());
}
l(dF, "getAdjacentScenes");
function Ph(e, t, n, i) {
  var r;
  if (!e) return null;
  if (t.has(e)) return t.get(e);
  if (n.has(e)) return n.get(e);
  try {
    const o = i == null ? void 0 : i(e);
    if ((o == null ? void 0 : o.documentName) === "Scene" || ((r = o == null ? void 0 : o.constructor) == null ? void 0 : r.name) === "Scene") return o;
    if (o != null && o.id && t.has(o.id)) return t.get(o.id);
  } catch {
    return null;
  }
  return null;
}
l(Ph, "resolveScene");
function fF(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
l(fF, "getSceneRegions");
function mF(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
l(mF, "getRegionBehaviors");
function hF(e) {
  if (!e || e.type && e.type !== Ls) return null;
  const t = e.system ?? e;
  return Rr(t.elevatorId) ? t : null;
}
l(hF, "getElevatorStopSystem");
function gF(e, t) {
  return Rr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
l(gF, "getStopLabel");
function Rr(e) {
  return typeof e == "string" ? e.trim() : "";
}
l(Rr, "normalizeString$1");
function pF(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
l(pF, "normalizeOrder");
function yF(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
l(yF, "sameRegion");
function bF(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
l(bF, "compareStops");
async function vF({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = Zd(),
  chooseStop: o,
  teleportToken: s,
  shouldTeleport: a,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var T, L, A, M;
  const f = wF(e, t), h = EF(e), m = ic(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (T = t == null ? void 0 : t.data) == null ? void 0 : T.token, p = t == null ? void 0 : t.user, v = mS({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((_) => _.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: ic(h.elevatorName),
    stopLabel: ic(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = uF({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (A = c.warn) == null || A.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const w = b.filter(
    (_) => a(g, _.region, p)
  );
  if (w.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const _ = (M = r == null ? void 0 : r.getAnimation) == null ? void 0 : M.call(r, g.object.animationName);
    _ && await _.promise;
  }
  const S = TF(h.promptMode), E = SF(await o({
    token: g,
    originStop: v,
    stops: w,
    promptMode: S
  })), I = E == null ? void 0 : E.stop;
  return I ? (await s(g, I.region, p, {
    panToToken: E.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: I
  }) : { teleported: !1, reason: "cancelled" };
}
l(vF, "handleElevatorStopEvent");
function SF(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
l(SF, "normalizeChoice");
function wF(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
l(wF, "getOriginRegion");
function EF(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
l(EF, "getBehaviorSystem$1");
function TF(e) {
  return Object.values(Zt).includes(e) ? e : Zt.AUTO;
}
l(TF, "normalizePromptMode");
function ic(e) {
  return typeof e == "string" ? e.trim() : "";
}
l(ic, "normalizeString");
function CF({
  RegionBehaviorType: e,
  BooleanField: t,
  NumberField: n,
  StringField: i,
  logPrefix: r
}) {
  var o;
  return o = class extends e {
    static defineSchema() {
      return {
        elevatorId: new i({
          required: !0,
          initial: "",
          nullable: !1
        }),
        elevatorName: new i({
          required: !1,
          initial: "",
          nullable: !1
        }),
        stopLabel: new i({
          required: !1,
          initial: "",
          nullable: !1
        }),
        stopOrder: new n({
          required: !0,
          initial: 0,
          integer: !0,
          nullable: !1
        }),
        promptMode: new i({
          required: !0,
          initial: Zt.AUTO,
          nullable: !1,
          choices: {
            [Zt.AUTO]: "Auto",
            [Zt.CONFIRM]: "Confirm",
            [Zt.PICKER]: "Floor Picker"
          }
        }),
        playersOnly: new t({
          initial: !1
        })
      };
    }
    static async _onTokenMoveIn(a) {
      var c;
      Ru(a) || LF(this).playersOnly && ((c = a.user) != null && c.isGM) || await o._handleElevatorStop.call(this, a);
    }
    static async _handleElevatorStop(a) {
      await vF({
        behavior: this,
        event: a,
        chooseStop: /* @__PURE__ */ l((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ l((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ l((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: Zd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(a, c, u) {
      return eS({ token: a, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(a) {
      return oF(a);
    }
    static async _teleportToken(a, c, u, { panToToken: d = !0 } = {}) {
      await rS(a, c, u, {
        elevationMode: "bottom",
        getDestination: /* @__PURE__ */ l((f, h) => tS(f, h, {
          resolveElevation: PD
        }), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: El(),
        combats: game.combats,
        socket: game.socket,
        panToToken: d,
        canvas
      });
    }
  }, l(o, "ElevatorStopRegionBehaviorType"), j(o, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.elevatorStop"]), j(o, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: o._onTokenMoveIn
  }), o;
}
l(CF, "createElevatorStopRegionBehaviorType");
function LF(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
l(LF, "getBehaviorSystem");
const IF = `[${lS}] Elevator Stop:`, hS = P("elevator-stops"), kF = oe("elevator-stops", { logger: hS });
kF.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = CF({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: IF
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Ls]: r
    }), CONFIG.RegionBehavior.typeLabels[Ls] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[Ls] = "fa-solid fa-elevator", hS.info("Behavior registered.", { type: cS });
  });
});
function AF({ occluded: e, tiles: t = [], tokens: n = [] }) {
  var o;
  const i = t.flatMap((s) => {
    var u, d, f;
    const a = (d = (u = s.document) == null ? void 0 : u.flags) == null ? void 0 : d.betterroofs, c = typeof (a == null ? void 0 : a.occlusionLinkId) == "string" ? a.occlusionLinkId.split(",").map((h) => h.trim()).filter(Boolean) : [];
    return !c.length || !((f = s.mesh) != null && f.isOccludable) ? [] : [{ tile: s, groups: c, source: a.occlusionLinkSource === !0 }];
  }), r = new Set(e);
  for (const s of n) {
    const a = (o = s.document) == null ? void 0 : o.elevation;
    if (!Number.isFinite(a)) continue;
    const c = /* @__PURE__ */ new Set();
    for (const { tile: u, groups: d, source: f } of i)
      if (!(!f || !r.has(u.mesh) || u.document.elevation <= a) && u.mesh.testOcclusion(s))
        for (const h of d) c.add(h);
    if (c.size)
      for (const { tile: u, groups: d } of i)
        u.document.elevation > a && d.some((f) => c.has(f)) && e.add(u.mesh);
  }
  return e;
}
l(AF, "expandLinkedOcclusion");
const Dh = Symbol.for("eidolon-utilities.native-linked-occlusion"), Fh = P("native-linked-occlusion");
function OF({
  generation: e = Number.parseInt(((i) => (i = globalThis.game) == null ? void 0 : i.version)(), 10),
  maskClass: t = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.foundry) == null ? void 0 : r.canvas)()) == null ? void 0 : o.layers)()) == null ? void 0 : s.CanvasOcclusionMask)(),
  getTiles: n = /* @__PURE__ */ l(() => {
    var a, c;
    return ((c = (a = globalThis.canvas) == null ? void 0 : a.tiles) == null ? void 0 : c.placeables) ?? [];
  }, "getTiles")
} = {}) {
  if (e !== 14) return !1;
  const a = t == null ? void 0 : t.prototype;
  if (!a || typeof a._identifyOccludedObjects != "function")
    return Fh.warn("Native roof groups unavailable: occlusion mask contract missing.", { generation: e }), !1;
  if (Object.hasOwn(a, Dh)) return !0;
  const c = a._identifyOccludedObjects;
  return a._identifyOccludedObjects = /* @__PURE__ */ l(function(d, ...f) {
    const h = c.call(this, d, ...f);
    return AF({ occluded: h, tokens: d, tiles: n() });
  }, "identifyLinkedOccludedObjects"), Object.defineProperty(a, Dh, { value: { original: c } }), Fh.debug("Native roof group occlusion installed.", { generation: e }), !0;
}
l(OF, "installNativeLinkedOcclusion");
const MF = P("betterroofs-multilink"), NF = oe("betterroofs-multilink", { logger: MF });
NF.run(() => {
  Hooks.on("init", () => {
    if (Number.parseInt(game.version, 10) === 14) {
      OF();
      return;
    }
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ l(function(n, ...i) {
        var s, a, c, u, d, f, h, m, g, p, v, b, w;
        const r = n(...i), o = [];
        for (const S of canvas.tiles.placeables) {
          const E = (a = (s = S.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : a.occlusionLinkId;
          if (!E || !E.includes(",") || r.has(S.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= S.document.elevation)
            continue;
          const I = E.split(",").map((L) => L.trim());
          let T = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === S.id) continue;
            const A = (p = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : p.occlusionLinkSource, M = (b = (v = L.document.flags) == null ? void 0 : v.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (A && I.includes(M)) {
              T = !0;
              break;
            }
          }
          T && (r.add(S.mesh), o.push(S));
        }
        for (const S of o)
          (w = globalThis._betterRoofsHelpers) == null || w.hideTileThroughFog(S);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let on = null;
function xF(e) {
  var g, p, v;
  on && on.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, a = /* @__PURE__ */ l((b, w) => {
    var E;
    if (!w) return;
    const S = b.document ?? b;
    (E = b.release) == null || E.call(b), n(S);
  }, "onControl"), c = /* @__PURE__ */ l((b, w) => {
    w ? (r = b, Qs(b, { mode: "pick" })) : r === b && (dr(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ l((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ l((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, a), h = Hooks.on(s, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (v = (p = ui.notifications) == null ? void 0 : p.info) == null || v.call(p, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    on && (on = null, Hooks.off(o, f), Hooks.off(s, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (dr(r), r = null), i == null || i());
  }
  return l(m, "cancel"), on = { cancel: m }, { cancel: m };
}
l(xF, "enterPickMode");
function _F() {
  return on !== null;
}
l(_F, "isPickModeActive");
function $F() {
  on && on.cancel();
}
l($F, "cancelPickMode");
const gS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: $F,
  enterPickMode: xF,
  isPickModeActive: _F
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
