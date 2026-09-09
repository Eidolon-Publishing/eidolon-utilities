var pf = Object.defineProperty;
var dE = Object.getPrototypeOf;
var fE = Reflect.get;
var yf = (e) => {
  throw TypeError(e);
};
var mE = (e, t, n) => t in e ? pf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var a = (e, t) => pf(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => mE(e, typeof t != "symbol" ? t + "" : t, n), Sl = (e, t, n) => t.has(e) || yf("Cannot " + n);
var y = (e, t, n) => (Sl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? yf("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), A = (e, t, n, i) => (Sl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), N = (e, t, n) => (Sl(e, t, "access private method"), n);
var Tl = (e, t, n, i) => ({
  set _(r) {
    A(e, t, r, n);
  },
  get _() {
    return y(e, t, i);
  }
}), te = (e, t, n) => fE(dE(e), n, t);
const _ = "eidolon-utilities", Cs = "timeTriggerActive", nc = "timeTriggerHideWindow", ic = "timeTriggerShowPlayerWindow", Hu = "timeTriggerAllowRealTime", Vh = "timeTriggers", cs = "timeTriggerHistory", rc = "debug", oc = "timeFormat", sc = "manageTime", ac = "secondsPerRound";
const hE = [-30, -15, -5, 5, 15, 30], Di = 1440 * 60, Ls = "playSound", Ro = 6, Gh = "eidolon-utilities";
let bf = 0;
function gE() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, Gh, "debug"));
  } catch {
    return !1;
  }
}
a(gE, "resolveDebugSetting");
function pE(e) {
  return e ?? globalThis.console;
}
a(pE, "resolveConsole");
function yE(e) {
  return !e || typeof e != "object" ? null : e;
}
a(yE, "normalizeContext");
function bE(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : gE();
}
a(bE, "resolveDebugEnabled");
function vE(e, t = null) {
  const n = [Gh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
a(vE, "formatPrefix");
function Yo(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: s = null
}) {
  const l = pE(s), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [vE(t, n), i], d = yE(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
a(Yo, "write");
function EE(e = "op") {
  return bf += 1, `${e}-${Date.now().toString(36)}-${bf.toString(36)}`;
}
a(EE, "createOperationId");
function P(e, {
  consoleRef: t = null,
  debugEnabled: n,
  operationId: i = null
} = {}) {
  function r(s, l = {}) {
    const c = s ? `${e}:${s}` : e;
    return P(c, {
      consoleRef: t,
      debugEnabled: n,
      operationId: i,
      ...l
    });
  }
  a(r, "child");
  function o(s = EE(e || "op")) {
    return P(e, {
      consoleRef: t,
      debugEnabled: n,
      operationId: s
    });
  }
  return a(o, "withOperation"), {
    child: r,
    withOperation: o,
    get operationId() {
      return i;
    },
    debug(s, l) {
      bE(n) && Yo("debug", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    info(s, l) {
      Yo("info", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    warn(s, l) {
      Yo("warn", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    error(s, l, c) {
      const u = l instanceof Error;
      Yo("error", {
        namespace: e,
        operationId: i,
        message: s,
        context: u ? c : l,
        error: u ? l : null,
        consoleRef: t
      });
    },
    event(s, l = {}, c = "debug") {
      const u = `event:${s}`;
      c === "debug" ? this.debug(u, l) : c === "warn" ? this.warn(u, l) : c === "error" ? this.error(u, l) : this.info(u, l);
    }
  };
}
a(P, "createLogger");
const SE = P("time-triggers.setting-change-channel");
function Va({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ a((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ a((r, o) => SE.error(r, o), "onError")
}) {
  const r = /* @__PURE__ */ new Set();
  let o = t(e);
  function s(u) {
    o = t(u);
    for (const d of r)
      c(d);
  }
  a(s, "notify");
  function l(u) {
    return typeof u != "function" ? () => {
    } : (r.add(u), c(u), () => {
      r.delete(u);
    });
  }
  a(l, "subscribe");
  function c(u) {
    try {
      u(o);
    } catch (d) {
      i(n, d);
    }
  }
  return a(c, "callHandler"), {
    notify: s,
    subscribe: l,
    get value() {
      return o;
    }
  };
}
a(Va, "createSettingChangeChannel");
function C(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
a(C, "localize$1");
function Ot(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(Ot, "escapeHtml$1");
function Fe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
a(Fe, "duplicateData");
function TE() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(TE, "generateTriggerId");
function zh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
a(zh, "parseTriggerTimeToSeconds");
function kr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
a(kr, "getActiveScene");
function ke(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
a(ke, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
a(ve, "hasSceneDocument");
let vf = !1;
const Ho = P("time-triggers.settings");
function wE(e) {
  return e === "24h" ? "24h" : "12h";
}
a(wE, "normalizeTimeFormatValue");
function Kh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Ro : t;
}
a(Kh, "normalizeSecondsPerRoundValue");
const Bu = Va({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Debug change handler failed`
}), Yh = Va({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Manage time change handler failed`
}), Jh = Va({
  defaultValue: Ro,
  normalize: Kh,
  errorMessage: `${_} | Seconds-per-round change handler failed`
}), Xh = Va({
  defaultValue: "12h",
  normalize: wE,
  errorMessage: `${_} | Time format change handler failed`
});
function us(e) {
  Bu.notify(e);
}
a(us, "notifyDebugChange");
function wl(e) {
  Yh.notify(e);
}
a(wl, "notifyManageTimeChange");
function Cl(e) {
  Jh.notify(e);
}
a(Cl, "notifySecondsPerRoundChange");
function Ll(e) {
  Xh.notify(e);
}
a(Ll, "notifyTimeFormatChange");
function CE() {
  var t;
  if (vf) return;
  if (vf = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Ho.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(_, rc, {
    name: C("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: C(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : us
  }), e && game.settings.registerChange(_, rc, us), us(qu()), game.settings.register(_, sc, {
    name: C("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: C(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : wl
  }), e && game.settings.registerChange(_, sc, wl), wl(IE()), game.settings.register(_, ac, {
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
    default: Ro,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : Cl
  }), e && game.settings.registerChange(
    _,
    ac,
    Cl
  ), Cl(AE()), game.settings.register(_, oc, {
    name: C("EIDOLON.TimeTrigger.TimeFormatSettingName", "Trigger Time Format"),
    hint: C(
      "EIDOLON.TimeTrigger.TimeFormatSettingHint",
      "Control whether trigger times use a 12-hour or 24-hour clock."
    ),
    scope: "world",
    config: !0,
    type: String,
    choices: {
      "12h": C(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice12Hour",
        "12-hour (e.g. 2:30 PM)"
      ),
      "24h": C(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice24Hour",
        "24-hour (e.g. 14:30)"
      )
    },
    default: "12h",
    onChange: e ? void 0 : Ll
  }), e && game.settings.registerChange(_, oc, Ll), Ll(gr());
}
a(CE, "registerTimeTriggerSettings");
function qu() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, rc);
  } catch (t) {
    Ho.error("Failed to read debug setting.", t);
  }
  return !1;
}
a(qu, "getDebugSetting");
function LE() {
  return us(qu()), Bu.value;
}
a(LE, "refreshDebugSettingCache");
function IE() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, sc);
  } catch (t) {
    Ho.error("Failed to read manage time setting.", t);
  }
  return !1;
}
a(IE, "getManageTimeSetting");
function gr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(_, oc) === "24h" ? "24h" : "12h";
  } catch (t) {
    Ho.error("Failed to read time format setting.", t);
  }
  return "12h";
}
a(gr, "getTimeFormatSetting");
function AE() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(_, ac);
      return Kh(t);
    }
  } catch (t) {
    Ho.error("Failed to read seconds-per-round setting.", t);
  }
  return Ro;
}
a(AE, "getSecondsPerRoundSetting");
function kE(e) {
  return Bu.subscribe(e);
}
a(kE, "onDebugSettingChange");
function Qh(e) {
  return Yh.subscribe(e);
}
a(Qh, "onManageTimeSettingChange");
function Uu(e) {
  return Xh.subscribe(e);
}
a(Uu, "onTimeFormatSettingChange");
function OE(e) {
  return Jh.subscribe(e);
}
a(OE, "onSecondsPerRoundSettingChange");
let Bo = !1, lc = !1;
const ju = P("time-triggers", { debugEnabled: /* @__PURE__ */ a(() => Bo, "debugEnabled") });
function cc(e) {
  Bo = !!e;
}
a(cc, "updateDebugState");
function Zh() {
  lc || (lc = !0, cc(qu()), kE((e) => {
    cc(e), ju.info(`Debug ${Bo ? "enabled" : "disabled"}.`);
  }));
}
a(Zh, "ensureInitialized");
function Wu() {
  return lc || Zh(), Bo;
}
a(Wu, "shouldLog");
function ME() {
  Zh();
}
a(ME, "initializeDebug");
function NE() {
  return cc(LE()), Bo;
}
a(NE, "syncDebugState");
function $(...e) {
  if (!Wu()) return;
  const [t = "", n = null] = e;
  ju.debug(t, n);
}
a($, "debugLog");
function pr(...e) {
  if (!Wu()) return;
  const [t = "", n = null] = e;
  ju.debug(t, n);
}
a(pr, "debugGroup");
function yr() {
  Wu();
}
a(yr, "debugGroupEnd");
var xh;
const { ApplicationV2: De, HandlebarsApplicationMixin: Re } = ((xh = foundry.applications) == null ? void 0 : xh.api) ?? {};
if (!De || !Re)
  throw new Error(
    `${_} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function Ga(e) {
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
a(Ga, "parseCanonicalTimeString");
function Mt({ hours: e, minutes: t, seconds: n }) {
  if (!Number.isInteger(e) || !Number.isInteger(t) || e < 0 || e > 23 || t < 0 || t > 59) return null;
  const i = String(e).padStart(2, "0"), r = String(t).padStart(2, "0");
  if (Number.isInteger(n)) {
    if (n < 0 || n > 59) return null;
    const o = String(n).padStart(2, "0");
    return `${i}:${r}:${o}`;
  }
  return `${i}:${r}`;
}
a(Mt, "formatCanonicalTime");
const Ln = "AM", hi = "PM";
function uc(e) {
  return e === Ln ? C("EIDOLON.TimeTrigger.TimePeriodAM", Ln) : C("EIDOLON.TimeTrigger.TimePeriodPM", hi);
}
a(uc, "getPeriodLabel");
function _E() {
  return [
    {
      value: Ln,
      label: uc(Ln)
    },
    {
      value: hi,
      label: uc(hi)
    }
  ];
}
a(_E, "getPeriodOptions");
function xE(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, s = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? gr();
  return za(
    {
      hours: n,
      minutes: i,
      seconds: s
    },
    l
  );
}
a(xE, "formatTimeComponentsForDisplay");
function eg(e, { format: t } = {}) {
  const n = Ga(e);
  if (!n) return "";
  const i = t ?? gr();
  return za(n, i);
}
a(eg, "formatTriggerTimeForDisplay");
function za(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const s = n >= 12 ? hi : Ln, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = uc(s);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
a(za, "formatTimeParts");
function tg(e, t = gr()) {
  const n = Ga(e);
  if (t === "24h")
    return {
      format: t,
      canonical: n ? Mt(n) ?? "" : "",
      hour: n ? String(n.hours).padStart(2, "0") : "",
      minute: n ? String(n.minutes).padStart(2, "0") : ""
    };
  if (!n)
    return {
      format: t,
      canonical: "",
      hour: "",
      minute: "",
      period: Ln
    };
  const i = n.hours >= 12 ? hi : Ln, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: Mt(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
a(tg, "getTimeFormValues");
function $E({ hour: e, minute: t, period: n, time: i }, r = gr()) {
  return r === "24h" ? PE({ hour: e, minute: t, time: i }) : FE({ hour: e, minute: t, period: n });
}
a($E, "normalizeFormTimeInput");
function PE({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Ga(o);
    return c ? { canonical: Mt(c) ?? "", error: null } : {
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
  const s = Number(i), l = Number(r);
  return !Number.isInteger(s) || s < 0 || s > 23 ? {
    canonical: "",
    error: C(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : !Number.isInteger(l) || l < 0 || l > 59 ? {
    canonical: "",
    error: C(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : {
    canonical: Mt({ hours: s, minutes: l }) ?? "",
    error: null
  };
}
a(PE, "normalize24HourFormInput");
function FE({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Ln && o !== hi)
    return { canonical: "", error: C("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  const s = Number(i), l = Number(r);
  if (!Number.isInteger(s) || s < 1 || s > 12)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  if (!Number.isInteger(l) || l < 0 || l > 59)
    return {
      canonical: "",
      error: C("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  const c = s % 12, u = o === hi ? c + 12 : c;
  return {
    canonical: Mt({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
a(FE, "normalize12HourFormInput");
function Vu() {
  return gr();
}
a(Vu, "getConfiguredTimeFormat");
function DE({
  components: e = {},
  worldTime: t,
  timeFormat: n,
  showControls: i,
  manageTimeEnabled: r,
  sceneAllowsRealTime: o,
  isGM: s,
  isEditingTime: l,
  editValue: c,
  localizeFn: u = C
} = {}) {
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? xE(e, { format: n }) : null) ?? RE(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", p = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", v = hE.map((I) => ({
    minutes: I,
    label: I > 0 ? `+${I}` : `${I}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), S = u(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  ), E = u(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  return {
    formattedTime: f,
    deltas: v,
    manageTimeEnabled: !!r,
    sceneAllowsRealTime: !!o,
    realTimeButtonLabel: r ? o ? S : b : E,
    isGM: !!s,
    showControls: !!i,
    editHint: g,
    editLabel: p,
    editPlaceholder: m,
    timeFormat: n,
    is24Hour: h,
    isEditingTime: !!l,
    editValue: l ? c ?? "" : ""
  };
}
a(DE, "buildTimeTriggerWindowContext");
function RE(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), s = i % 60;
  return za({ hours: r, minutes: o, seconds: s }, t);
}
a(RE, "formatFallbackTime");
function ng({ localizeFn: e = C } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = Ef(t), s = Ef(n), l = `${o}|${s}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
a(ng, "getPeriodMatchData");
function HE({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, s = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? Mt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: s && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
a(HE, "getCurrentCanonicalTime");
function BE(e, { timeFormat: t, localizeFn: n = C } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Ga(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), s = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(s), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(s).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = ng({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
a(BE, "getInitialTimeEditValue");
function qE(e, { localizeFn: t = C } = {}) {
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
    return UE(r, n);
  const { amLower: o, pmLower: s, periodPattern: l } = ng({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return jE(c, { amLower: o, pmLower: s, fallbackError: n });
  const u = zh(i);
  if (u !== null) {
    const d = Math.floor(u / 3600), f = Math.floor(u % 3600 / 60), h = u % 60, m = h !== 0;
    return {
      canonical: Mt({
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
a(qE, "parseEditableTime");
function UE(e, t) {
  const n = Number(e[1]), i = Number(e[2]), r = e[3] !== void 0 ? Number(e[3]) : void 0;
  if (Number.isInteger(n) && n >= 0 && n <= 23 && Number.isInteger(i) && i >= 0 && i <= 59 && (r === void 0 || Number.isInteger(r) && r >= 0 && r <= 59)) {
    const o = n * 3600 + i * 60 + (r ?? 0);
    return {
      canonical: Mt({ hours: n, minutes: i, seconds: r }),
      seconds: o,
      includeSeconds: r !== void 0,
      error: null
    };
  }
  return { error: t };
}
a(UE, "parseCanonicalEditMatch");
function jE(e, { amLower: t, pmLower: n, fallbackError: i }) {
  var u;
  let r = Number(e[1]);
  const o = Number(e[2]), s = e[3] !== void 0 ? Number(e[3]) : void 0, l = e[4] ?? "", c = typeof l == "string" ? ((u = l.toLocaleLowerCase) == null ? void 0 : u.call(l)) ?? l.toLowerCase() : "";
  if (Number.isInteger(r) && r >= 1 && r <= 12 && Number.isInteger(o) && o >= 0 && o <= 59 && (s === void 0 || Number.isInteger(s) && s >= 0 && s <= 59) && (c === t || c === n || c === "am" || c === "pm")) {
    r %= 12, (c === n || c === "pm") && (r += 12);
    const f = r * 3600 + o * 60 + (s ?? 0);
    return {
      canonical: Mt({ hours: r, minutes: o, seconds: s }),
      seconds: f,
      includeSeconds: s !== void 0,
      error: null
    };
  }
  return { error: i };
}
a(jE, "parsePeriodEditMatch");
function Ef(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
a(Ef, "escapeForRegex");
async function WE({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: s = null,
  localizeFn: l = C,
  logger: c = console,
  debug: u = $
} = {}) {
  var S, E, T, I;
  if (typeof n != "number" || !Number.isFinite(n))
    return (S = o == null ? void 0 : o.error) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Di)
    return (E = o == null ? void 0 : o.error) == null || E.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / Di) * Di + e - n;
  if (!Number.isFinite(m) || m === 0)
    return !0;
  const g = Math.floor(e / 3600), p = Math.floor(e % 3600 / 60), v = e % 60, b = Mt({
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
    const w = s ?? Vu(), L = za(
      {
        hours: g,
        minutes: p,
        seconds: t ? v : null
      },
      w
    );
    (T = o == null ? void 0 : o.info) == null || T.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (w) {
    return c.error(`${_} | Failed to set world time`, w), (I = o == null ? void 0 : o.error) == null || I.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
a(WE, "applyTargetTimeSeconds");
function VE(e, { debug: t = $ } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(_, Hu);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
a(VE, "readSceneRealTimeFlag");
async function GE({
  scene: e,
  currentAllowsRealTime: t,
  manageTimeEnabled: n,
  notifications: i = ((s) => (s = globalThis.ui) == null ? void 0 : s.notifications)(),
  localizeFn: r = C,
  logger: o = console
} = {}) {
  var u, d, f, h;
  const l = !!t;
  if (!n)
    return (u = i == null ? void 0 : i.error) == null || u.call(
      i,
      r(
        "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
        "Enable Manage Time in module settings to allow automatic real-time flow."
      )
    ), {
      sceneAllowsRealTime: l,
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
      sceneAllowsRealTime: l,
      shouldRender: !1,
      success: !1
    };
  const c = !l;
  try {
    await e.setFlag(_, Hu, c);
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
    return o.error(`${_} | Failed to toggle scene real-time flow`, m), (h = i == null ? void 0 : i.error) == null || h.call(
      i,
      r(
        "EIDOLON.TimeTrigger.SceneRealTimeToggleError",
        "Failed to update the scene's real-time flow setting."
      )
    ), {
      sceneAllowsRealTime: l,
      shouldRender: !0,
      success: !1
    };
  }
}
a(GE, "toggleSceneRealTime");
function zE({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ a(() => {
    var b, S;
    return !!((S = (b = globalThis.game) == null ? void 0 : b.user) != null && S.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ a(() => {
    var b, S;
    return (S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ a(() => {
    var b, S;
    return (S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ a((b) => {
    var S, E, T;
    return (T = (E = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : E.advance) == null ? void 0 : T.call(E, b);
  }, "advanceWorldTime"),
  getTimeFormat: s = Vu,
  render: l = /* @__PURE__ */ a(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ a(() => !1, "isRendered"),
  notifications: u = ((v) => (v = globalThis.ui) == null ? void 0 : v.notifications)(),
  logger: d = console,
  debug: f = $,
  localizeFn: h = C,
  readSceneRealTime: m = VE,
  toggleRealTime: g = GE,
  applyTargetSeconds: p = WE
} = {}) {
  const b = {
    isEditingTime: !1,
    editValue: "",
    commitTimeInProgress: !1,
    suppressBlurCommit: !1,
    manageTimeEnabled: !1,
    sceneAllowsRealTime: m(e)
  };
  function S() {
    return {
      isEditingTime: b.isEditingTime,
      editValue: b.editValue,
      manageTimeEnabled: b.manageTimeEnabled,
      sceneAllowsRealTime: b.sceneAllowsRealTime,
      suppressBlurCommit: b.suppressBlurCommit,
      commitTimeInProgress: b.commitTimeInProgress
    };
  }
  a(S, "getSnapshot");
  function E() {
    l({ force: !0 });
  }
  a(E, "requestRender");
  function T() {
    const I = HE({
      worldTime: i(),
      components: r()
    });
    return BE(I, {
      timeFormat: s(),
      localizeFn: h
    });
  }
  return a(T, "getInitialEditValue"), {
    getSnapshot: S,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(I) {
      var L, k;
      const w = I * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: I, seconds: w }), !n())
        return (L = u == null ? void 0 : u.warn) == null || L.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(w), !0;
      } catch (M) {
        return d.error(`${_} | Failed to advance time`, M), (k = u == null ? void 0 : u.error) == null || k.call(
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
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = T(), E(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, E();
    },
    async commitTimeInput(I) {
      var k;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const w = typeof I == "string" ? I.trim() : "";
      if (!w)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, E(), b.commitTimeInProgress = !1, !0;
      const L = qE(w, { localizeFn: h });
      if (L.error)
        return (k = u == null ? void 0 : u.error) == null || k.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = w, E(), b.commitTimeInProgress = !1, !1;
      try {
        const M = await p({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: s()
        });
        return M ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = w, E(), M;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(I) {
      const w = !!I;
      return b.manageTimeEnabled === w ? !1 : (b.manageTimeEnabled = w, c() && E(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const I = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = I.sceneAllowsRealTime, I.shouldRender && E(), I.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = T()), E(), !0) : !1;
    }
  };
}
a(zE, "createTimeTriggerWindowController");
function KE({
  element: e,
  showControls: t,
  onDeltaClick: n,
  onTimeDoubleClick: i,
  onTimeInputKeydown: r,
  onTimeInputBlur: o,
  onRealTimeToggleClick: s
}) {
  if (!e || !t) return { deltaButtonCount: 0 };
  const l = Array.from(e.querySelectorAll("[data-delta]"));
  for (const f of l)
    f.addEventListener("click", n);
  const c = e.querySelector('.time-trigger-window__time-value[data-editable="true"]');
  c && c.addEventListener("dblclick", i, { once: !1 });
  const u = e.querySelector(".time-trigger-window__time-input");
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), YE(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", s), { deltaButtonCount: l.length };
}
a(KE, "bindTimeTriggerWindowInteractions");
function YE(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
a(YE, "focusTimeInput");
const Sf = P("time-triggers.window");
var qn, Un, da, fa, Je, JE, ig, fc, ma, ha, ga, pa, ya, rg, og;
const Rn = class Rn extends Re(De) {
  constructor(n = {}) {
    var s;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    O(this, Je);
    O(this, qn, null);
    O(this, Un, null);
    O(this, da, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && ($("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    O(this, fa, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    O(this, ma, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          N(this, Je, fc).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), N(this, Je, ig).call(this));
    }, "#onTimeInputKeydown"));
    O(this, ha, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      N(this, Je, fc).call(this, o);
    }, "#onTimeInputBlur"));
    O(this, ga, /* @__PURE__ */ a((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    O(this, pa, /* @__PURE__ */ a(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    O(this, ya, /* @__PURE__ */ a(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.controller = zE({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ a((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ a(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), A(this, qn, Uu(y(this, ya))), A(this, Un, Qh(y(this, ga)));
  }
  async _prepareContext() {
    var r, o, s;
    const n = Vu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return DE({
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
    return N(this, Je, rg).call(this), N(this, Je, og).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = KE({
      element: r,
      showControls: this.showControls,
      onDeltaClick: y(this, da),
      onTimeDoubleClick: y(this, fa),
      onTimeInputKeydown: y(this, ma),
      onTimeInputBlur: y(this, ha),
      onRealTimeToggleClick: y(this, pa)
    });
    this.showControls && $("Binding time trigger interactions", {
      sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
qn = new WeakMap(), Un = new WeakMap(), da = new WeakMap(), fa = new WeakMap(), Je = new WeakSet(), JE = /* @__PURE__ */ a(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), ig = /* @__PURE__ */ a(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), fc = /* @__PURE__ */ a(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), ma = new WeakMap(), ha = new WeakMap(), ga = new WeakMap(), pa = new WeakMap(), ya = new WeakMap(), rg = /* @__PURE__ */ a(function() {
  if (typeof y(this, qn) == "function")
    try {
      y(this, qn).call(this);
    } catch (n) {
      Sf.error("Failed to dispose time format subscription.", n);
    }
  A(this, qn, null);
}, "#disposeTimeFormatSubscription"), og = /* @__PURE__ */ a(function() {
  if (typeof y(this, Un) == "function")
    try {
      y(this, Un).call(this);
    } catch (n) {
      Sf.error("Failed to dispose manage time subscription.", n);
    }
  A(this, Un, null);
}, "#disposeManageTimeSubscription"), a(Rn, "TimeTriggerWindow"), U(Rn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rn, Rn, "DEFAULT_OPTIONS"),
  {
    id: `${_}-time-trigger`,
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
)), U(Rn, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger.html`
  }
});
let dc = Rn;
function vi(e, t = {}) {
  if (typeof e != "function")
    throw new TypeError("createApplicationFactory requires a constructor function.");
  const n = /* @__PURE__ */ a(function(r = {}) {
    const o = foundry.utils.mergeObject(
      t ?? {},
      r ?? {},
      { inplace: !1 }
    );
    return new e(o);
  }, "applicationFactory");
  return n.__eidolonFactorySignature = "options", n.__eidolonFactoryTarget = e, n;
}
a(vi, "createApplicationFactory");
const Is = /* @__PURE__ */ new Map(), Tf = /* @__PURE__ */ new Set(), Gu = P("time-triggers.actions");
function XE(e) {
  if (!(e != null && e.id))
    throw new Error(`${_} | Action definitions require an id.`);
  if (Is.has(e.id))
    throw new Error(`${_} | Duplicate time trigger action id: ${e.id}`);
  Is.set(e.id, {
    ...e
  }), $("Registered time trigger action", { actionId: e.id });
}
a(XE, "registerAction");
function qo(e) {
  return Is.get(e) ?? null;
}
a(qo, "getAction");
function QE(e) {
  const t = qo(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
a(QE, "getActionLabel");
function ZE() {
  return Array.from(Is.values());
}
a(ZE, "listActions");
async function sg(e, t) {
  var i, r;
  const n = qo(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = C(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Gu.warn("Unknown time trigger action.", { trigger: t }), $("Encountered unknown time trigger action", {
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
a(sg, "executeTriggerAction");
function eS(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Ot, localize: C }) ?? [];
}
a(eS, "buildActionSummaryParts");
function tS(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Ot, localize: C }) ?? "";
}
a(tS, "buildActionFormSection");
function nS(e, t) {
  const n = qo(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
a(nS, "applyActionFormData");
function iS(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (Tf.has(i)) return;
  Tf.add(i);
  const r = C(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), Gu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(iS, "warnMissingTriggerData");
async function rS({ scene: e, trigger: t }) {
  var o, s, l, c, u;
  const n = (l = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : l.call(s);
  if (!n) {
    iS(e, t, "missing-audio-path");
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
    Gu.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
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
a(rS, "executePlaySoundAction");
XE({
  id: Ls,
  label: /* @__PURE__ */ a(() => C("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: rS,
  buildSummaryParts: /* @__PURE__ */ a(({ trigger: e, escapeHtml: t, localize: n }) => {
    var r;
    return (r = e == null ? void 0 : e.data) != null && r.path ? [`${t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File"))}: ${t(e.data.path)}`] : [];
  }, "buildSummaryParts"),
  buildFormContent: /* @__PURE__ */ a(({ trigger: e, escapeHtml: t, localize: n }) => {
    var l;
    const i = t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File")), r = t(
      n("EIDOLON.TimeTrigger.TriggerChooseFile", "Select File")
    ), o = t(
      n(
        "EIDOLON.TimeTrigger.TriggerSoundNotes",
        "Select or upload the audio file that should play when this trigger fires."
      )
    ), s = t(((l = e == null ? void 0 : e.data) == null ? void 0 : l.path) ?? "");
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
  prepareFormData: /* @__PURE__ */ a(({ trigger: e, formData: t }) => {
    var n, i;
    e.data.path = ((i = (n = t.playSoundPath) == null ? void 0 : n.trim) == null ? void 0 : i.call(n)) ?? "";
  }, "prepareFormData")
});
const oS = P("time-triggers.storage");
function br(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, Vh);
  if (!t) return [];
  const n = Fe(t), i = Array.isArray(n) ? n : [];
  return $("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
a(br, "getTimeTriggers");
async function ag(e, t) {
  e != null && e.setFlag && ($("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(_, Vh, t));
}
a(ag, "setTimeTriggers");
function sS(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, cs);
  if (!t) return {};
  const n = Fe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, s] of Object.entries(n))
    typeof s == "number" && Number.isFinite(s) && (i[o] = s);
  return $("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
a(sS, "getTimeTriggerHistory");
async function Il(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, _, cs)) ?? {}, r = {};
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
    s.length && typeof e.unsetFlag == "function" && await e.unsetFlag(_, cs), o.length && await e.setFlag(_, cs, n);
  } catch (h) {
    oS.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      C(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
a(Il, "updateTimeTriggerHistory");
function aS({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = zh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, s = lS(e), l = [], c = [];
  let u = cS(o, s, l);
  if (i <= n)
    return u = uS({
      triggers: e,
      history: o,
      currentWorldTime: i,
      historyChanged: u,
      diagnostics: l
    }), {
      mode: "rewind",
      history: o,
      historyChanged: u,
      triggersToFire: [],
      invalidTriggers: c,
      diagnostics: l
    };
  const d = dS({
    triggers: e,
    history: o,
    start: n,
    end: i,
    parseTriggerTime: r,
    invalidTriggers: c,
    diagnostics: l
  });
  return {
    mode: "forward",
    history: o,
    historyChanged: u,
    triggersToFire: d,
    invalidTriggers: c,
    diagnostics: l
  };
}
a(aS, "createTimeTriggerEvaluationPlan");
function lS(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
a(lS, "collectValidTriggerIds");
function cS(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
a(cS, "pruneDeletedTriggerHistory");
function uS({
  triggers: e,
  history: t,
  currentWorldTime: n,
  historyChanged: i,
  diagnostics: r
}) {
  let o = !!i;
  for (const s of e) {
    if (!(s != null && s.id) || !s.allowReplayOnRewind) continue;
    const l = t[s.id];
    if (typeof l != "number") {
      r.push({ type: "rewind-history-missing", triggerId: s.id });
      continue;
    }
    n < l ? (delete t[s.id], o = !0, r.push({
      type: "rewind-history-cleared",
      triggerId: s.id,
      lastFired: l,
      currentWorldTime: n
    })) : r.push({
      type: "rewind-history-preserved",
      triggerId: s.id,
      lastFired: l,
      currentWorldTime: n
    });
  }
  return o;
}
a(uS, "handleWorldTimeRewind");
function dS({
  triggers: e,
  history: t,
  start: n,
  end: i,
  parseTriggerTime: r,
  invalidTriggers: o,
  diagnostics: s
}) {
  const l = [], c = Math.floor(n / Di), u = Math.floor(i / Di);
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
      const m = h * Di + f;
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
      l.push({ trigger: d, absoluteTime: m });
    }
  }
  return l.sort((d, f) => d.absoluteTime - f.absoluteTime), l;
}
a(dS, "collectTriggersToFire");
const wf = /* @__PURE__ */ new Set(), lg = P("time-triggers.evaluator");
async function fS(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    $("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    $("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(_, Cs)) {
    $("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = br(e);
  if (!o.length) {
    $("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const s = sS(e);
  pr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = aS({
      triggers: o,
      history: s,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (hS(u.diagnostics), gS(e, u.invalidTriggers), u.mode === "rewind") {
      $("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && ($("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await Il(e, u.history));
      return;
    }
    if ($("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await Il(e, u.history), $("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await mS({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), $("Persisting trigger history updates", { sceneId: e.id }), await Il(e, u.history);
  } finally {
    yr();
  }
}
a(fS, "evaluateSceneTimeTriggers");
async function mS({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, s;
  for (const l of t)
    try {
      $("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await sg(e, l.trigger);
    } catch (c) {
      lg.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || s.call(
        o,
        C(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), $("Trigger execution failed", {
        triggerId: l.trigger.id,
        message: (c == null ? void 0 : c.message) ?? String(c)
      });
    } finally {
      n[l.trigger.id] = l.absoluteTime, $("Recorded trigger execution", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      });
    }
}
a(mS, "executeQueuedTimeTriggers");
function hS(e) {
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
a(hS, "logEvaluationPlanDiagnostics");
function gS(e, t) {
  for (const n of t ?? [])
    pS(e, n);
}
a(gS, "warnInvalidTriggerTimes");
function pS(e, t) {
  var r, o, s;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (wf.has(n)) return;
  wf.add(n);
  const i = C(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || s.call(o, i), lg.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(pS, "warnInvalidTriggerTime");
const yS = P("time-triggers.manager");
var ge, _e, jn, ba, cg;
const Qd = class Qd {
  constructor({ windowFactory: t } = {}) {
    O(this, ba);
    O(this, ge, null);
    O(this, _e, null);
    O(this, jn);
    const n = vi(dc);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? A(this, jn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : A(this, jn, t) : A(this, jn, /* @__PURE__ */ a((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    $("TimeTriggerManager#onReady", { worldTime: t }), t !== null && A(this, _e, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? kr();
    $("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = kr();
    $("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    $("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!y(this, ge)
    }), y(this, ge) && y(this, ge).render();
    const i = kr(), r = N(this, ba, cg).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(_, Cs), r = !!t.getFlag(_, nc), o = !!t.getFlag(_, ic);
    if ($("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      y(this, ge) && ($("Closing time trigger window", { reason: "not-visible" }), y(this, ge).close({ force: !0 }), A(this, ge, null));
      return;
    }
    const l = !!n;
    if (y(this, ge) && ((u = y(this, ge).scene) == null ? void 0 : u.id) === t.id) {
      $("Refreshing existing time trigger window", { sceneId: t.id }), y(this, ge).showControls = l, y(this, ge).render();
      return;
    }
    y(this, ge) && ($("Closing existing window before creating new instance", {
      previousSceneId: ((d = y(this, ge).scene) == null ? void 0 : d.id) ?? null
    }), y(this, ge).close({ force: !0 })), A(this, ge, y(this, jn).call(this, t, { showControls: l })), $("Rendering new time trigger window", { sceneId: t.id }), y(this, ge).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? kr();
    if (!r) {
      $("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && A(this, _e, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, l = s !== null ? s : typeof y(this, _e) == "number" && Number.isFinite(y(this, _e)) ? y(this, _e) : o;
    pr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await fS(r, l, o);
    } catch (u) {
      yS.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), $("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      A(this, _e, o), yr();
    }
  }
};
ge = new WeakMap(), _e = new WeakMap(), jn = new WeakMap(), ba = new WeakSet(), cg = /* @__PURE__ */ a(function(t, n) {
  return typeof y(this, _e) == "number" && Number.isFinite(y(this, _e)) ? ($("Resolved previous world time from cache", {
    previousWorldTime: y(this, _e)
  }), y(this, _e)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? ($("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), a(Qd, "TimeTriggerManager");
let mc = Qd;
function le(e, { logger: t = null } = {}) {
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
a(le, "createHookRegistrationGuard");
function Jo(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
a(Jo, "canControlTime");
function hc(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
a(hc, "isCombatDocumentActive");
function Cf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
a(Cf, "hasCombatStarted");
function Lf(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (hc(r, e) && Cf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && hc(n, e) && Cf(n));
}
a(Lf, "isCombatRunning");
function bS(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
a(bS, "hydrateRoundTracking");
function vS({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, s = n.get(e.id), l = s ? Math.max(s, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
a(vS, "resolveCombatRoundChange");
function ug() {
  const e = kr();
  return ve(e) ? e : null;
}
a(ug, "getActiveSceneDocument");
function ES(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(_, Hu);
  } catch (t) {
    return $("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
a(ES, "isSceneRealTimeAllowed");
function SS(e) {
  const t = ve(e) ? e : ug();
  return {
    scene: t,
    allows: ES(t)
  };
}
a(SS, "resolveSceneAutomationState");
var qt, Wn, yt, Wi, Vn, V, va, dg;
const Zd = class Zd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ a(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: s = TS,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ a(() => {
      var S, E;
      const b = (E = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : E.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ a(() => {
      var b, S;
      return ((S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((p) => (p = globalThis.setInterval) == null ? void 0 : p.bind(globalThis))(),
    clearIntervalFn: f = ((v) => (v = globalThis.clearInterval) == null ? void 0 : v.bind(globalThis))(),
    debug: h = $,
    logger: m = console,
    moduleId: g = _
  }) {
    O(this, va);
    O(this, qt, null);
    O(this, Wn, null);
    O(this, yt, 0);
    O(this, Wi, null);
    O(this, Vn, !1);
    O(this, V);
    A(this, V, {
      isEnabled: t,
      isSceneAllowed: n,
      canControlTime: i,
      isCombatRunning: r,
      getPaused: o,
      getTimestamp: s,
      advanceTime: l,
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
    return y(this, qt) !== null;
  }
  start() {
    y(this, qt) === null && typeof y(this, V).setIntervalFn == "function" && (A(this, Wn, y(this, V).getTimestamp()), A(this, qt, y(this, V).setIntervalFn(() => this.tick(), 1e3)), y(this, V).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    y(this, qt) !== null && ((n = (t = y(this, V)).clearIntervalFn) == null || n.call(t, y(this, qt)), A(this, qt, null), y(this, V).debug("GameTimeAutomation | Stopped real-time ticker")), A(this, Wn, null), A(this, yt, 0), A(this, Vn, !1);
  }
  tick() {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || !y(this, V).canControlTime()) {
      this.stop();
      return;
    }
    const t = y(this, V).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = y(this, Wn) ?? t, i = (t - n) / 1e3;
    if (A(this, Wn, t), !Number.isFinite(i) || i <= 0) return;
    const r = y(this, V).getPaused(), o = y(this, V).isCombatRunning();
    if (r || o) {
      y(this, Vn) || y(this, V).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), A(this, Vn, !0), A(this, yt, 0);
      return;
    }
    A(this, Vn, !1), y(this, V).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (A(this, yt, y(this, yt) + n), !y(this, Wi) && A(this, Wi, N(this, va, dg).call(this)));
  }
};
qt = new WeakMap(), Wn = new WeakMap(), yt = new WeakMap(), Wi = new WeakMap(), Vn = new WeakMap(), V = new WeakMap(), va = new WeakSet(), dg = /* @__PURE__ */ a(async function() {
  var t, n, i, r;
  for (; y(this, yt) > 0; ) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || y(this, V).getPaused() || !y(this, V).canControlTime() || y(this, V).isCombatRunning()) {
      A(this, yt, 0);
      break;
    }
    const o = y(this, yt);
    A(this, yt, 0);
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
  A(this, Wi, null);
}, "#flushQueue"), a(Zd, "RealTimeAdvanceController");
let gc = Zd;
function TS() {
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
a(TS, "defaultTimestamp");
var Ut, io, bt, Ea, Sa, ro, oo, rn, Gn, fe, yc, pt, Ta, wa, Ca, La, Ia, Aa, ds, ka, Oa;
const ef = class ef {
  constructor() {
    O(this, fe);
    O(this, Ut, !1);
    O(this, io, Ro);
    O(this, bt, /* @__PURE__ */ new Map());
    O(this, Ea, null);
    O(this, Sa, null);
    O(this, ro, !1);
    O(this, oo, !1);
    O(this, rn, !1);
    O(this, Gn, null);
    O(this, Ta, /* @__PURE__ */ a((t, n = {}) => {
      $("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), N(this, fe, pt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    O(this, wa, /* @__PURE__ */ a((t) => {
      t != null && t.id && (y(this, bt).set(t.id, Math.max(t.round ?? 0, 1)), $("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), N(this, fe, pt).call(this));
    }, "#handleCombatStart"));
    O(this, Ca, /* @__PURE__ */ a((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = vS({
        combat: t,
        round: n,
        processedRounds: y(this, bt),
        secondsPerRound: y(this, io)
      });
      $("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: y(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && y(this, Ut) && y(this, rn) && !(game != null && game.paused) && Jo() && hc(t) && o > 0 && ($("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), y(this, Gn).queue(o)), y(this, bt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, La, /* @__PURE__ */ a((t) => {
      t != null && t.id && (y(this, bt).delete(t.id), $("GameTimeAutomation | Combat ended", { combatId: t.id }), N(this, fe, pt).call(this));
    }, "#handleCombatEnd"));
    O(this, Ia, /* @__PURE__ */ a((t) => {
      t != null && t.id && (y(this, bt).delete(t.id), $("GameTimeAutomation | Combat deleted", { combatId: t.id }), N(this, fe, pt).call(this));
    }, "#handleCombatDelete"));
    O(this, Aa, /* @__PURE__ */ a((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          y(this, bt).set(t.id, i), $("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && N(this, fe, pt).call(this);
      }
    }, "#handleCombatUpdate"));
    O(this, ka, /* @__PURE__ */ a((t) => {
      N(this, fe, ds).call(this, t == null ? void 0 : t.scene), N(this, fe, pt).call(this);
    }, "#handleCanvasReady"));
    O(this, Oa, /* @__PURE__ */ a((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = ug();
      if (!n || n.id !== t.id) return;
      N(this, fe, ds).call(this, t) && N(this, fe, pt).call(this);
    }, "#handleSceneUpdate"));
    A(this, Gn, new gc({
      isEnabled: /* @__PURE__ */ a(() => y(this, Ut), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ a(() => y(this, rn), "isSceneAllowed"),
      canControlTime: Jo,
      isCombatRunning: Lf
    }));
  }
  registerHooks() {
    y(this, ro) || (A(this, ro, !0), Hooks.on("pauseGame", y(this, Ta)), Hooks.on("combatStart", y(this, wa)), Hooks.on("combatRound", y(this, Ca)), Hooks.on("combatEnd", y(this, La)), Hooks.on("deleteCombat", y(this, Ia)), Hooks.on("updateCombat", y(this, Aa)), Hooks.on("canvasReady", y(this, ka)), Hooks.on("updateScene", y(this, Oa)));
  }
  initialize() {
    y(this, oo) || (A(this, oo, !0), A(this, Ea, Qh((t) => {
      const n = !!t, i = n !== y(this, Ut);
      A(this, Ut, n), $("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && N(this, fe, yc).call(this), N(this, fe, pt).call(this);
    })), A(this, Sa, OE((t) => {
      A(this, io, t), $("GameTimeAutomation | Seconds per round updated", { value: t });
    })), N(this, fe, yc).call(this), N(this, fe, ds).call(this), N(this, fe, pt).call(this));
  }
};
Ut = new WeakMap(), io = new WeakMap(), bt = new WeakMap(), Ea = new WeakMap(), Sa = new WeakMap(), ro = new WeakMap(), oo = new WeakMap(), rn = new WeakMap(), Gn = new WeakMap(), fe = new WeakSet(), yc = /* @__PURE__ */ a(function() {
  bS(y(this, bt));
}, "#hydrateRoundTracking"), pt = /* @__PURE__ */ a(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = y(this, Ut), r = y(this, rn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Jo(),
    combatRunning: Lf(),
    overrideApplied: typeof t == "boolean"
  };
  if ($("GameTimeAutomation | Sync running state", s), !o || !Jo()) {
    y(this, Gn).stop();
    return;
  }
  y(this, Gn).start();
}, "#syncRunningState"), Ta = new WeakMap(), wa = new WeakMap(), Ca = new WeakMap(), La = new WeakMap(), Ia = new WeakMap(), Aa = new WeakMap(), ds = /* @__PURE__ */ a(function(t) {
  const { scene: n, allows: i } = SS(t), r = y(this, rn);
  return A(this, rn, i), r !== i ? ($("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), ka = new WeakMap(), Oa = new WeakMap(), a(ef, "GameTimeAutomation");
let pc = ef;
function wS({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ a(() => "", "buildActionSection"),
  getTimeValues: i = tg,
  getPeriods: r = _E,
  localizeFn: o = C
} = {}) {
  const s = e ?? { action: Ls, data: {} }, l = s.action ?? Ls, c = i(s.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
    ...m,
    selected: m.value === f
  })) : [];
  return {
    timeValue: c.canonical ?? "",
    timeHourValue: c.hour ?? "",
    timeMinuteValue: c.minute ?? "",
    timePeriodValue: f ?? "",
    timeFormat: u,
    is12HourFormat: u === "12h",
    is24HourFormat: u === "24h",
    timePeriodOptions: h,
    actions: CS(t, l),
    actionSections: LS(t, s, l, n),
    allowReplayOnRewind: !!s.allowReplayOnRewind,
    labels: IS(o)
  };
}
a(wS, "buildTriggerFormContext");
function CS(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
a(CS, "buildActionOptions");
function LS(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, s = i(o);
    return s ? {
      id: r.id,
      visible: r.id === n,
      content: s
    } : null;
  }).filter(Boolean);
}
a(LS, "buildActionSections");
function IS(e) {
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
a(IS, "buildTriggerFormLabels");
async function AS({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = br,
  setTriggers: s = ag,
  generateId: l = TE,
  applyActionData: c = /* @__PURE__ */ a(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = C,
  logger: f = console,
  debug: h = $
} = {}) {
  var v;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? Ls,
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
    throw f.error(`${_} | Failed to save time trigger`, b), (v = u == null ? void 0 : u.error) == null || v.call(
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
      f.error(`${_} | Trigger onSave callback failed`, b), h("Trigger onSave callback failed", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    }
  return {
    trigger: g,
    triggers: p
  };
}
a(AS, "persistTriggerFormData");
function kS({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = tg
} = {}) {
  const r = t === "24h" ? "24h" : "12h", o = n[0] ?? "";
  if (!e)
    return {
      canonical: "",
      hour: "",
      minute: "",
      period: r === "12h" ? o : ""
    };
  const s = typeof e.canonical == "string" ? e.canonical : "", l = typeof e.period == "string" ? e.period : "", c = typeof e.hour == "string" ? e.hour : "", u = typeof e.minute == "string" ? e.minute : "";
  let d = "", f = "", h = l, m = s;
  if (s) {
    const g = i(s, r);
    d = g.hour ?? "", f = g.minute ?? "", m = g.canonical ?? s, h = r === "12h" ? g.period ?? l : "";
  } else
    d = c, f = u, r !== "12h" && (h = "");
  return {
    canonical: m ?? "",
    hour: d ?? "",
    minute: f ?? "",
    period: OS(h, n, r)
  };
}
a(kS, "resolveRestoredTimeInputs");
function OS(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
a(OS, "resolvePeriodValue");
function MS(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = xS(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: PS(t)
  };
}
a(MS, "captureTriggerFormState");
function NS(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  FS(e, i), DS(e, r, { syncTimeInputValue: n });
}
a(NS, "restoreTriggerFormState");
function _S(e, { debug: t = /* @__PURE__ */ a(() => {
}, "debug"), sceneId: n = null, triggerId: i = null } = {}) {
  var h;
  if (!(e instanceof HTMLFormElement)) return { cleanup: null, sync: null };
  const r = e.querySelector("[data-time-format]"), o = ((h = r == null ? void 0 : r.dataset) == null ? void 0 : h.timeFormat) ?? null;
  if (o !== "12h" && o !== "24h")
    return { cleanup: null, sync: null };
  const s = r.querySelector("[data-time-hidden]"), l = r.querySelector("[data-time-hour]"), c = r.querySelector("[data-time-minute]"), u = o === "12h" ? r.querySelector("[data-time-period]") : null;
  if (!s || !l || !c || o === "12h" && !u)
    return t("Trigger form time inputs missing elements", {
      format: o,
      hasHidden: !!s,
      hasHour: !!l,
      hasMinute: !!c,
      hasPeriod: !!u
    }), { cleanup: null, sync: null };
  const d = [l, c, ...u ? [u] : []], f = /* @__PURE__ */ a(() => {
    const { canonical: m, error: g } = $E(
      {
        hour: l.value,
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
    cleanup: /* @__PURE__ */ a(() => {
      d.forEach((m) => {
        m.removeEventListener("input", f), m.removeEventListener("change", f);
      });
    }, "cleanup"),
    sync: f
  };
}
a(_S, "setupTriggerTimeInput");
function xS(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || $S(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
a(xS, "captureControlState");
function $S(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
a($S, "isTimeControl");
function PS(e) {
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
a(PS, "captureTimeState");
function FS(e, t) {
  if (!Array.isArray(t) || t.length === 0) return;
  const n = typeof (CSS == null ? void 0 : CSS.escape) == "function" ? CSS.escape : (i) => i;
  for (const i of t) {
    if (!i || typeof i.name != "string") continue;
    const r = n(i.name);
    if (i.kind === "checkbox" || i.kind === "radio") {
      const s = `input[type="${i.kind}"][name="${r}"]`, l = e.querySelectorAll(s);
      l.forEach((c) => {
        c instanceof HTMLInputElement && (l.length === 1 || c.value === i.value) && (c.checked = !!i.checked);
      });
      continue;
    }
    if (i.kind === "select-multiple") {
      const s = e.querySelector(`select[name="${r}"]`);
      if (!(s instanceof HTMLSelectElement)) continue;
      const l = new Set(Array.isArray(i.values) ? i.values : []);
      Array.from(s.options ?? []).forEach((c) => {
        c.selected = l.has(c.value);
      });
      continue;
    }
    const o = e.querySelector(`[name="${r}"]`);
    (o instanceof HTMLInputElement || o instanceof HTMLSelectElement || o instanceof HTMLTextAreaElement) && (o.value = i.value ?? "");
  }
}
a(FS, "restoreFieldValues");
function DS(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), s = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = kS({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), s instanceof HTMLInputElement && (s.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
a(DS, "restoreTimeInputs");
function RS({
  form: e,
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ a(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  if (!(e instanceof HTMLFormElement)) return;
  const o = e.querySelector("[data-action-select]");
  o && (o.addEventListener("change", (s) => {
    const l = s.currentTarget, c = l == null ? void 0 : l.closest("form");
    c && (i("Trigger action selection changed", {
      sceneId: t,
      triggerId: n,
      actionId: (l == null ? void 0 : l.value) ?? null
    }), If(l.value, c));
  }), If(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((s) => {
    s.addEventListener("click", (l) => {
      HS(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
a(RS, "bindTriggerActionControls");
function If(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
a(If, "updateTriggerActionSections");
function HS(e, {
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ a(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  var f, h, m;
  e.preventDefault();
  const o = e.currentTarget, s = o == null ? void 0 : o.closest("form");
  if (!s) return;
  const l = (f = o.dataset) == null ? void 0 : f.target;
  if (!l) return;
  const c = typeof ((h = globalThis.CSS) == null ? void 0 : h.escape) == "function" ? globalThis.CSS.escape : (g) => g, u = s.querySelector(`[name="${c(l)}"]`);
  if (!u) return;
  i("Opening file picker for trigger", {
    sceneId: t,
    triggerId: n,
    target: l
  }), new r({
    type: ((m = o.dataset) == null ? void 0 : m.type) || "audio",
    current: u.value,
    callback: /* @__PURE__ */ a((g) => {
      u.value = g, u.dispatchEvent(new Event("change")), i("Trigger form file selected", {
        sceneId: t,
        triggerId: n,
        target: l,
        path: g
      });
    }, "callback")
  }).render({ force: !0 });
}
a(HS, "onTriggerFilePickerClick");
const BS = P("time-triggers.trigger-form");
var $h, on, jt, zn, Wt, Ma, Nt, fg, mg, Na, hg, gg;
const Ft = class Ft extends Re(De) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, Nt);
    O(this, on, null);
    O(this, jt, null);
    O(this, zn, null);
    O(this, Wt, null);
    O(this, Ma, /* @__PURE__ */ a(() => {
      (this.rendered ?? this.isRendered ?? !1) && (A(this, Wt, MS(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, Na, /* @__PURE__ */ a(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && ($("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await N(this, Nt, hg).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, A(this, zn, Uu(y(this, Ma)));
  }
  async _prepareContext() {
    var n, i;
    pr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return wS({
        trigger: this.trigger,
        actions: ZE(),
        buildActionSection: tS
      });
    } finally {
      yr();
    }
  }
  _onRender(n, i) {
    var l, c, u, d, f;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    $("Trigger form rendered", {
      sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
      triggerId: ((c = this.trigger) == null ? void 0 : c.id) ?? null
    });
    const o = Array.from(((u = document == null ? void 0 : document.body) == null ? void 0 : u.classList) ?? []).find(
      (h) => h.startsWith("theme-")
    );
    o && r.classList.add(o);
    const s = r.querySelector("form");
    s && (N(this, Nt, mg).call(this, s), N(this, Nt, fg).call(this, s), s.addEventListener("submit", y(this, Na)), RS({
      form: s,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: $
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = y(this, on)) == null || i.call(this), A(this, on, null), A(this, jt, null), A(this, Wt, null), typeof y(this, zn) == "function")
      try {
        y(this, zn).call(this);
      } catch (r) {
        BS.error("Failed to dispose trigger form time format subscription.", r);
      }
    return A(this, zn, null), super.close(n);
  }
};
on = new WeakMap(), jt = new WeakMap(), zn = new WeakMap(), Wt = new WeakMap(), Ma = new WeakMap(), Nt = new WeakSet(), fg = /* @__PURE__ */ a(function(n) {
  if (!y(this, Wt)) return;
  if (!(n instanceof HTMLFormElement)) {
    A(this, Wt, null);
    return;
  }
  const i = y(this, Wt);
  A(this, Wt, null), NS(n, i, {
    syncTimeInputValue: y(this, jt)
  });
}, "#restorePendingFormState"), mg = /* @__PURE__ */ a(function(n) {
  var r, o, s;
  (r = y(this, on)) == null || r.call(this), A(this, on, null), A(this, jt, null);
  const i = _S(n, {
    debug: $,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
  });
  A(this, on, i.cleanup), A(this, jt, i.sync);
}, "#setupTimeInput"), Na = new WeakMap(), hg = /* @__PURE__ */ a(async function(n) {
  var o, s, l, c, u;
  if (typeof y(this, jt) == "function" && y(this, jt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), $("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((l = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : l.checked) ?? !1, $("Processing trigger form submission", {
    sceneId: ((c = this.scene) == null ? void 0 : c.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await N(this, Nt, gg).call(this, r), await this.close();
}, "#handleSubmit"), gg = /* @__PURE__ */ a(async function(n) {
  await AS({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: nS
  });
}, "#persistTrigger"), a(Ft, "TriggerFormApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${_}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...(($h = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : $h.classes) ?? [], "standard-form", "themed"])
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
)), U(Ft, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger-form.html`
  }
});
let bc = Ft;
function qS({
  scene: e,
  triggers: t = [],
  formatTime: n = eg,
  getActionLabel: i = /* @__PURE__ */ a((s) => s, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ a(() => [], "buildActionSummaryParts"),
  localizeFn: o = C
} = {}) {
  var m, g, p;
  const s = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((v, b) => {
    const T = (v.time ? n(v.time) : "") || v.time || "" || f, I = i(v.action), w = [
      `${u} ${T}`,
      `${d} ${I}`,
      ...r(v)
    ];
    return {
      index: b,
      summaryParts: w,
      tooltips: {
        triggerNow: s,
        edit: l,
        delete: c
      }
    };
  });
  return {
    flags: {
      active: `flags.${_}.${Cs}`,
      hideWindow: `flags.${_}.${nc}`,
      showPlayerWindow: `flags.${_}.${ic}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, _, Cs)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, _, nc)),
      showPlayerWindow: !!((p = e == null ? void 0 : e.getFlag) != null && p.call(e, _, ic))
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
a(qS, "buildTimeTriggerSceneTabContext");
async function US({
  scene: e,
  index: t,
  getTriggers: n = br,
  setTriggers: i = ag,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = C,
  logger: s = console,
  debug: l = $
} = {}) {
  var f;
  if (!Number.isInteger(t)) return { success: !1, changed: !1, triggers: null };
  const u = n(e), d = u[t];
  if (!d) return { success: !1, changed: !1, triggers: u };
  u.splice(t, 1);
  try {
    l("Deleting trigger", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      index: t,
      triggerId: (d == null ? void 0 : d.id) ?? null
    }), await i(e, u);
  } catch (h) {
    return s.error(`${_} | Failed to delete time trigger`, h), (f = r == null ? void 0 : r.error) == null || f.call(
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
a(US, "deleteSceneTimeTrigger");
async function jS({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = br,
  executeAction: r = /* @__PURE__ */ a(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: s = C,
  logger: l = console,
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
    return l.error(`${_} | Failed to execute time trigger manually`, p), (g = o == null ? void 0 : o.error) == null || g.call(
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
a(jS, "fireSceneTimeTrigger");
function he(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
a(he, "asHTMLElement");
function Ka(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
a(Ka, "isAppV2");
function zu(e, t, n, i = {}) {
  if (Ka(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((s) => s._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      WS(e, t);
    }
  }
}
a(zu, "setActiveTab");
function WS(e, t) {
  var s;
  const n = ((s = e.element) == null ? void 0 : s[0]) ?? e.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("nav.sheet-tabs") ?? n.querySelector("nav.tabs");
  i && i.querySelectorAll("[data-tab]").forEach((l) => l.classList.remove("active")), n.querySelectorAll(".tab[data-tab]").forEach((l) => {
    l.classList.remove("active"), l.setAttribute("hidden", "true");
  });
  const r = i == null ? void 0 : i.querySelector(`[data-tab="${t}"]`), o = n.querySelector(`.tab[data-tab="${t}"]`);
  r == null || r.classList.add("active"), o && (o.classList.add("active"), o.removeAttribute("hidden"));
}
a(WS, "_manualTabActivation");
function Ae(e) {
  var t, n, i, r;
  return typeof e != "string" ? "" : typeof ((n = (t = globalThis.foundry) == null ? void 0 : t.utils) == null ? void 0 : n.escapeHTML) == "function" ? globalThis.foundry.utils.escapeHTML(e) : typeof ((r = (i = globalThis.Handlebars) == null ? void 0 : i.Utils) == null ? void 0 : r.escapeExpression) == "function" ? globalThis.Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
a(Ae, "escapeHTML");
function vc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
a(vc, "sharedPathDepth");
function pg(e) {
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
a(pg, "readFormData");
const Af = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function VS({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ a(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Ka({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const s = o[Af] ?? /* @__PURE__ */ new Set();
  if (s.has(e)) return;
  s.add(e), o[Af] = s;
  const l = (g = o.TABS) == null ? void 0 : g.sheet;
  if (l && Array.isArray(l.tabs) && !l.tabs.some((p) => p.id === e)) {
    const p = i({ app: null, scene: null }) ?? e;
    l.tabs.push({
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
a(VS, "patchV13SceneConfigTabs");
function yg(e, t, { tabIcon: n, v2: i }) {
  var s;
  if (!n) {
    e.textContent = t;
    return;
  }
  const r = (s = e.querySelector("i")) == null ? void 0 : s.cloneNode(!0);
  e.textContent = "";
  const o = r ?? document.createElement("i");
  if (r || (o.className = n, i && (o.inert = !0)), e.append(o, " "), i) {
    const l = document.createElement("span");
    l.textContent = t, e.append(l);
  } else
    e.append(document.createTextNode(t));
}
a(yg, "setSceneConfigButtonContent");
function bg(e, t, n) {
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
a(bg, "invokeSceneConfigTabCleanup");
function vg({ tab: e, tabButton: t }) {
  const n = /* @__PURE__ */ a(() => {
    var r, o;
    ((r = t.classList) != null && r.contains("active") || e.classList.contains("active")) && ((o = t.classList) == null || o.add("active"), e.classList.add("active"), e.removeAttribute("hidden"), e.removeAttribute("aria-hidden"), e.style.display === "none" && (e.style.display = ""));
  }, "ensureTabVisible");
  return {
    ensureTabVisible: n,
    scheduleEnsureTabVisible: /* @__PURE__ */ a(() => {
      n(), requestAnimationFrame(n);
    }, "scheduleEnsureTabVisible")
  };
}
a(vg, "createSceneConfigTabVisibilityController");
function Eg({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: s
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  bg(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: s.ensureTabVisible,
    scheduleEnsureTabVisible: s.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && GS(e, r, f), c == null || c(d);
}
a(Eg, "renderSceneConfigTabContent");
function GS(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
a(GS, "registerSceneConfigTabCleanup");
function Sg(e) {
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
a(Sg, "findFooterElement");
function zS(e, t) {
  var l, c, u, d, f, h, m, g, p, v, b, S, E, T, I;
  const i = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ].map((w) => t.querySelector(w)).find((w) => w instanceof HTMLElement), o = [
    (l = t.querySelector(".tab[data-tab]")) == null ? void 0 : l.parentElement,
    t.querySelector(".sheet-body"),
    (u = (c = i == null ? void 0 : i.parentElement) == null ? void 0 : c.querySelector) == null ? void 0 : u.call(c, ":scope > .sheet-body"),
    i == null ? void 0 : i.parentElement
  ].find((w) => w instanceof HTMLElement), s = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((v = (p = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : p.dataset) == null ? void 0 : v.group) ?? ((E = (S = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : S.dataset) == null ? void 0 : E.group) ?? ((I = (T = e._tabs) == null ? void 0 : T[0]) == null ? void 0 : I._group) ?? null;
  return { nav: i, body: o, groupName: s };
}
a(zS, "resolveSceneConfigV1Mount");
function KS({
  app: e,
  nav: t,
  scene: n,
  tabId: i,
  tabIcon: r,
  groupName: o,
  label: s,
  onButtonCreate: l,
  log: c,
  isV2: u
}) {
  var f;
  let d = t.querySelector(`[data-tab="${i}"]`);
  if (!d) {
    d = document.createElement("a"), d.dataset.action = "tab", o && (d.dataset.group = o), d.dataset.tab = i;
    const h = t.querySelector("a[data-tab]");
    (f = h == null ? void 0 : h.classList) != null && f.contains("item") && d.classList.add("item"), t.appendChild(d), l == null || l({ app: e, button: d, nav: t, scene: n }), c("Created tab button", { tabId: i, group: o });
  }
  return yg(d, s, {
    tabIcon: r,
    v2: u
  }), d;
}
a(KS, "ensureSceneConfigV1Button");
function YS({
  app: e,
  body: t,
  scene: n,
  tabId: i,
  groupName: r,
  onTabCreate: o,
  log: s
}) {
  let l = t.querySelector(`.tab[data-tab="${i}"]`), c = !1;
  if (!l) {
    c = !0, l = document.createElement("div"), l.classList.add("tab"), l.dataset.tab = i, r && (l.dataset.group = r);
    const u = Sg(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), s("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
a(YS, "ensureSceneConfigV1Panel");
function JS({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
  var l;
  if (e._eidolonActiveTab === i || ((l = r.classList) == null ? void 0 : l.contains("active")) || o.classList.contains("active")) {
    t.querySelectorAll("[data-tab].active").forEach((c) => {
      c !== r && c.classList.remove("active");
    }), n.querySelectorAll(".tab[data-tab].active").forEach((c) => {
      c !== o && (c.classList.remove("active"), c.setAttribute("hidden", "true"));
    }), r.classList.add("active"), o.classList.add("active"), o.removeAttribute("hidden");
    return;
  }
  r.classList.remove("active"), o.classList.remove("active"), o.setAttribute("hidden", "true");
}
a(JS, "syncSceneConfigV1InitialState");
function XS({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, zu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const s = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(s) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(s, "true"));
}
a(XS, "bindSceneConfigV1TabActivation");
function QS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Ka(e) ? ZS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : Tg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
a(QS, "renderSceneConfigTab");
function Tg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var I;
  const {
    tabId: o,
    tabIcon: s,
    renderLabel: l,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = zS(e, t), { nav: g, body: p, groupName: v } = m;
  if (!g || !p) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!p
    });
    return;
  }
  const b = KS({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: s,
    groupName: v,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Ka(e)
  }), { tab: S, isNewTab: E } = YS({
    app: e,
    body: p,
    scene: n,
    tabId: o,
    groupName: v,
    onTabCreate: d,
    log: h
  });
  JS({ app: e, nav: g, body: p, tabId: o, tabButton: b, tab: S });
  const T = vg({ tab: S, tabButton: b });
  XS({ app: e, nav: g, tabId: o, tabButton: b, groupName: v, visibility: T }), Eg({
    app: e,
    scene: n,
    tab: S,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: T
  }), E && ((I = e.setPosition) == null || I.call(e, { height: "auto" }));
}
a(Tg, "renderSceneConfigTabV1");
function ZS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: s, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), Tg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  yg(d, s({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = vg({ tab: u, tabButton: d });
  Eg({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
a(ZS, "renderSceneConfigTabV2");
function Ku(e = {}) {
  const t = eT(e), {
    tabId: n,
    moduleId: i,
    tabIcon: r,
    renderLabel: o,
    resolveScene: s,
    canApply: l,
    cleanupSymbol: c,
    log: u,
    group: d,
    groupEnd: f
  } = t;
  function h(v, b) {
    var E, T;
    const S = s(v);
    if (!l(v, S)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((E = v == null ? void 0 : v.constructor) == null ? void 0 : E.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (S == null ? void 0 : S.id) ?? null,
      constructor: ((T = v == null ? void 0 : v.constructor) == null ? void 0 : T.name) ?? null
    });
    try {
      const I = he(b) ?? he(v.element);
      if (!I) {
        u("Missing root element", { tabId: n });
        return;
      }
      QS({ app: v, root: I, scene: S, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  a(h, "handleRender");
  function m(v) {
    bg(v, c, u);
  }
  a(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      VS({
        tabId: n,
        tabIcon: r,
        moduleId: i,
        renderLabel: o,
        log: u
      });
    }), Hooks.on("renderSceneConfig", h), Hooks.on("closeSceneConfig", m), () => p();
  }
  a(g, "register");
  function p() {
    Hooks.off("renderSceneConfig", h), Hooks.off("closeSceneConfig", m);
  }
  return a(p, "unregister"), { register: g, unregister: p };
}
a(Ku, "createSceneConfigTabFactory");
function eT(e = {}) {
  const {
    tabId: t,
    tabLabel: n,
    getScene: i,
    isApplicable: r,
    renderContent: o,
    debugNamespace: s = "SceneConfigTab",
    onButtonCreate: l,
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
    onButtonCreate: l,
    onTabCreate: c,
    onAfterRender: u,
    cleanupSymbol: Symbol(`EIDOLON_SCENE_CONFIG_TAB_CLEANUP_${t}`),
    resolveScene: typeof i == "function" ? i : () => null,
    canApply: typeof r == "function" ? r : () => !0,
    renderLabel: typeof n == "function" ? n : () => typeof n == "string" ? n : t,
    ...tT({ logger: d, debugNamespace: s })
  };
}
a(eT, "normalizeSceneConfigTabOptions");
function tT({ logger: e, debugNamespace: t }) {
  const n = P(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
a(tT, "normalizeSceneConfigLogger");
const nT = vi(bc), iT = `modules/${_}/templates/time-trigger-scene-tab.html`, As = P("time-triggers.scene-config-tab"), rT = Ku({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: ke,
  isApplicable: lT,
  renderContent: /* @__PURE__ */ a(({ app: e, scene: t, tab: n }) => sT(e, n, t), "renderContent"),
  logger: {
    log: $,
    group: pr,
    groupEnd: yr
  }
});
function oT() {
  return $("Registering SceneConfig render hook"), rT.register();
}
a(oT, "registerSceneConfigHook");
function sT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  ks(e, t, i);
  const r = Uu(() => {
    ks(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        As.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
a(sT, "renderTimeTriggerTab");
async function ks(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  pr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = C(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, $("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const s = br(i);
    $("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: s.length
    });
    const l = C(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = qS({
      scene: i,
      triggers: s,
      formatTime: eg,
      getActionLabel: QE,
      buildActionSummaryParts: eS
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      As.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(iT, c);
    } catch (f) {
      As.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, aT(e, t, i);
  } finally {
    yr();
  }
}
a(ks, "renderTimeTriggersTabContent");
function aT(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    $("Add trigger button clicked", { sceneId: i.id }), kf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const c = br(i)[s];
      c && ($("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: s }), kf(e, { trigger: c, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const s = Number(o.dataset.index);
      (await US({ scene: i, index: s })).changed && await ks(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const s = Number(o.dataset.index);
      await jS({
        scene: i,
        index: s,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: sg
      });
    });
  });
}
a(aT, "bindTimeTriggerTabEvents");
function kf(e, t = {}) {
  var s;
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i)) {
    As.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  $("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((s = t.trigger) == null ? void 0 : s.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), nT({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ a(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && ks(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
a(kf, "openTriggerForm");
function lT(e, t) {
  var o, s, l, c, u;
  if (!e) return !1;
  const n = ((s = (o = foundry == null ? void 0 : foundry.applications) == null ? void 0 : o.sheets) == null ? void 0 : s.SceneConfig) ?? (globalThis == null ? void 0 : globalThis.SceneConfig);
  if (n && e instanceof n) return !0;
  const i = (l = e == null ? void 0 : e.constructor) == null ? void 0 : l.name;
  if (typeof i == "string" && i.includes("SceneConfig")) return !0;
  if (t) {
    const d = globalThis == null ? void 0 : globalThis.Scene;
    if (d && t instanceof d || (t == null ? void 0 : t.documentName) === "Scene" || (t == null ? void 0 : t.documentName) === "scenes" || (t == null ? void 0 : t.collection) === "scenes") return !0;
  }
  const r = ((c = e == null ? void 0 : e.options) == null ? void 0 : c.baseApplication) ?? ((u = e == null ? void 0 : e.options) == null ? void 0 : u.id);
  return !!(typeof r == "string" && r.includes("SceneConfig"));
}
a(lT, "isRecognizedSceneConfig");
const Xo = new mc(), Of = new pc(), cT = le("time-triggers", {
  logger: { debug: $ }
});
function uT() {
  return cT.run(() => {
    $("Registering time trigger hooks"), Hooks.once("init", () => {
      CE(), ME(), $("Time trigger settings registered during init");
    }), oT(), $("Scene config hook registered"), Of.registerHooks(), $("Time automation hooks registered"), Hooks.once("ready", () => {
      NE(), $("Ready hook fired"), Xo.onReady(), Of.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      $("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), Xo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      $("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), Xo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      $("updateWorldTime hook received", { worldTime: e, diff: t }), Xo.onUpdateWorldTime(e, t);
    });
  });
}
a(uT, "registerTimeTriggerHooks");
uT();
const Ke = _, wg = "criteria", Os = "state", dT = "criteriaVersion", fT = 1, Cg = "enableCriteriaSurfaces";
let Mf = !1;
const Lg = P("scene-criteria.settings");
function mT() {
  var e;
  if (!Mf) {
    if (Mf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      Lg.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(Ke, Cg, {
      name: C("EIDOLON.SceneCriteria.EnableSurfacesSettingName", "Enable Criteria Editor Surfaces"),
      hint: C(
        "EIDOLON.SceneCriteria.EnableSurfacesSettingHint",
        "Show criteria authoring surfaces (Scene > Criteria tab and tile/light/wall editor controls). The Criteria Switcher remains available."
      ),
      scope: "world",
      config: !0,
      type: Boolean,
      default: !0,
      onChange: /* @__PURE__ */ a(() => {
        hT();
      }, "onChange")
    });
  }
}
a(mT, "registerSceneCriteriaSettings");
function Uo() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Ke, Cg);
  } catch (t) {
    Lg.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
a(Uo, "getCriteriaSurfacesEnabled");
function hT() {
  var o, s, l, c, u;
  const e = C("EIDOLON.SceneCriteria.ReloadPromptTitle", "Reload Required"), t = `<p>${C(
    "EIDOLON.SceneCriteria.ReloadPromptBody",
    "Changes to criteria editor surfaces require a reload. Reload now?"
  )}</p>`, n = typeof ((o = foundry == null ? void 0 : foundry.utils) == null ? void 0 : o.debouncedReload) == "function", i = /* @__PURE__ */ a(() => {
    n ? foundry.utils.debouncedReload() : window.location.reload();
  }, "reload"), r = (l = (s = foundry == null ? void 0 : foundry.applications) == null ? void 0 : s.api) == null ? void 0 : l.DialogV2;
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
      yes: /* @__PURE__ */ a(() => i(), "yes"),
      no: /* @__PURE__ */ a(() => {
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
a(hT, "promptReloadForCriteriaSurfaces");
const Ms = "Standard", gT = P("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ke, wg);
  return t ? Ig(t) : [];
}
a(Oe, "getSceneCriteria");
async function Ya(e, t, n = {}) {
  var l;
  if (!(e != null && e.update)) return;
  const i = Ig(t), r = Fe(((l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, Ke, Os)) ?? {}), o = Ja(r, i), s = { ...o };
  for (const c of Object.keys(r))
    Object.hasOwn(o, c) || (s[`-=${c}`] = null);
  await e.update({
    [`flags.${Ke}.${wg}`]: i,
    [`flags.${Ke}.${dT}`]: fT,
    // Foundry deep-merges parent objects. Its `-=key` syntax is therefore required
    // to remove state members whose criteria were deleted or renamed.
    [`flags.${Ke}.${Os}`]: s
  }, n);
}
a(Ya, "setSceneCriteria");
function jo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Fe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Ke, Os)) ?? {});
  return Ja(i, n);
}
a(jo, "getSceneCriteriaState");
async function pT(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = Ja(t, i);
  await e.setFlag(Ke, Os, r);
}
a(pT, "setSceneCriteriaState");
function Yu(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = kg(Ec(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Og(),
    key: n,
    label: t,
    values: [Ms],
    default: Ms,
    order: 0
  };
}
a(Yu, "createSceneCriterion");
function Ig(e) {
  const t = Array.isArray(e) ? Fe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Ju(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
a(Ig, "sanitizeCriteria$1");
function Ju(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Og(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? Ec(e.key) : Ec(o || `criterion-${Number(t) + 1}`), l = kg(s, n), c = yT(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? Ms), c.includes(u) || c.unshift(u);
  const d = Number.isFinite(e.order) ? Number(e.order) : Number(t);
  return {
    id: i,
    key: l,
    label: o,
    values: c,
    default: u,
    order: d
  };
}
a(Ju, "sanitizeCriterion");
function Ja(e, t = []) {
  const n = e && typeof e == "object" ? Fe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
a(Ja, "sanitizeSceneCriteriaState");
function Ag(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
a(Ag, "getSceneCriteriaCategories");
function yT(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(Ms), n;
}
a(yT, "sanitizeCriterionValues");
function Ec(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(Ec, "slugifyCriterionKey$1");
function kg(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
a(kg, "ensureUniqueCriterionKey");
function Og() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
a(Og, "generateCriterionId");
function Mg(e) {
  var t, n;
  gT.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    C(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
a(Mg, "notifyPersistError");
function bT(e) {
  const t = Ju(e, 0, /* @__PURE__ */ new Set()) ?? Yu(C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
a(bT, "createCategoryEditorState");
function vT({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: TT(t),
    keyIsCustom: n
  };
}
a(vT, "buildCategoryEditorContext");
function ET(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = Ng(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return Ju(
    {
      id: t.id,
      key: r,
      label: i,
      values: o,
      default: l,
      order: Number(t.order ?? 0)
    },
    0,
    /* @__PURE__ */ new Set()
  );
}
a(ET, "readCategoryEditorStateFromForm");
function Ng(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
a(Ng, "readCriterionValuesFromForm");
function Or(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(Or, "slugifyCriterionKey");
function ST(e) {
  return (e == null ? void 0 : e.key) !== Or(e == null ? void 0 : e.label);
}
a(ST, "isCustomCriterionKey");
function TT(e) {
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
a(TT, "buildCategoryEditorLabels");
function wT(e, {
  keyIsCustom: t,
  onSubmit: n,
  onAddValue: i,
  onLabelInput: r,
  onKeyInput: o,
  onResetAutoKey: s,
  onRemoveValue: l,
  onValuesChanged: c,
  onCancel: u
}) {
  var d, f, h, m, g;
  e.addEventListener("submit", n), (d = e.querySelector('[data-action="add-value"]')) == null || d.addEventListener("click", i), (f = e.querySelector('input[name="criterionLabel"]')) == null || f.addEventListener("input", r), (h = e.querySelector('input[name="criterionKey"]')) == null || h.addEventListener("input", o), (m = e.querySelector('[data-action="reset-auto-key"]')) == null || m.addEventListener("click", s), e.querySelectorAll('[data-action="remove-value"]').forEach((p) => {
    p.addEventListener("click", l);
  }), e.querySelectorAll('input[name="criterionValues"]').forEach((p) => {
    p.addEventListener("input", c);
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), Sc(e, t), Ns(e);
}
a(wT, "bindCategoryEditorForm");
function CT(e, { onRemoveValue: t, onValuesChanged: n }) {
  var l, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (l = i.querySelector(".scene-criterion-editor__empty")) == null || l.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = Ot(C("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), s = Ot(C("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${s}" title="${s}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), Ns(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
a(CT, "appendCriterionValueRow");
function LT(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = C(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
a(LT, "ensureCriterionValueEmptyState");
function Sc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
a(Sc, "syncAutoKeyButton");
function Ns(e) {
  var s, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (s = t.value) == null ? void 0 : s.trim) == null ? void 0 : l.call(s)) ?? "", i = Ng(e), r = t.dataset.emptyLabel || C("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
a(Ns, "syncDefaultOptions");
var Ph, Te, tt, mr, _g, _a, xa, $a, Pa, Fa, so, Da, ao, xg;
const Dt = class Dt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, mr);
    O(this, Te, null);
    O(this, tt, !1);
    O(this, _a, /* @__PURE__ */ a(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ET(i, y(this, Te));
      r && (A(this, Te, r), await N(this, mr, xg).call(this), this.close());
    }, "#onSubmit"));
    O(this, xa, /* @__PURE__ */ a((n) => {
      var s;
      if (y(this, tt)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((s = this.element) == null ? void 0 : s.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Or(i.value));
    }, "#onLabelInput"));
    O(this, $a, /* @__PURE__ */ a((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), s = Or(o instanceof HTMLInputElement ? o.value : ""), l = Or(i.value);
      A(this, tt, l !== s), i.value = l, Sc(r, y(this, tt));
    }, "#onKeyInput"));
    O(this, Pa, /* @__PURE__ */ a((n) => {
      var s, l;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Or(r instanceof HTMLInputElement ? r.value : ""), A(this, tt, !1), Sc(i, y(this, tt)));
    }, "#onResetAutoKey"));
    O(this, Fa, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && CT(i, {
        onRemoveValue: y(this, so),
        onValuesChanged: y(this, ao)
      });
    }, "#onAddValue"));
    O(this, so, /* @__PURE__ */ a((n) => {
      var r, o, s, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (LT(i), Ns(i));
    }, "#onRemoveValue"));
    O(this, Da, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, ao, /* @__PURE__ */ a((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && Ns(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, A(this, Te, N(this, mr, _g).call(this)), A(this, tt, ST(y(this, Te)));
  }
  async _prepareContext() {
    return vT({
      state: y(this, Te),
      isNew: this.isNew,
      keyIsCustom: y(this, tt)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && wT(r, {
      keyIsCustom: y(this, tt),
      onSubmit: y(this, _a),
      onAddValue: y(this, Fa),
      onLabelInput: y(this, xa),
      onKeyInput: y(this, $a),
      onResetAutoKey: y(this, Pa),
      onRemoveValue: y(this, so),
      onValuesChanged: y(this, ao),
      onCancel: y(this, Da)
    });
  }
};
Te = new WeakMap(), tt = new WeakMap(), mr = new WeakSet(), _g = /* @__PURE__ */ a(function() {
  return bT(this.criterion);
}, "#initializeState"), _a = new WeakMap(), xa = new WeakMap(), $a = new WeakMap(), Pa = new WeakMap(), Fa = new WeakMap(), so = new WeakMap(), Da = new WeakMap(), ao = new WeakMap(), xg = /* @__PURE__ */ a(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === y(this, Te).id);
  i < 0 ? (y(this, Te).order = n.length, n.push(y(this, Te))) : (y(this, Te).order = n[i].order, n.splice(i, 1, y(this, Te)));
  try {
    await Ya(this.scene, n), this.onSave && await this.onSave(y(this, Te));
  } catch (r) {
    Mg(r);
  }
}, "#persist"), a(Dt, "CategoryEditorApplication"), U(Dt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Dt, Dt, "DEFAULT_OPTIONS"),
  {
    id: `${Ke}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ph = te(Dt, Dt, "DEFAULT_OPTIONS")) == null ? void 0 : Ph.classes) ?? [], "standard-form", "themed"])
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
)), U(Dt, "PARTS", {
  content: {
    template: `modules/${Ke}/templates/scene-criteria-editor.html`
  }
});
let Tc = Dt;
const IT = `modules/${Ke}/templates/scene-criteria-tab.html`, Oi = P("scene-criteria.config-tab"), wc = {
  log: Oi.debug.bind(Oi),
  group: Oi.debug.bind(Oi),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, AT = vi(Tc), kT = Ku({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: ke,
  isApplicable: /* @__PURE__ */ a(() => Uo(), "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => MT(e, t, n), "renderContent"),
  logger: wc
});
function OT() {
  return kT.register();
}
a(OT, "registerSceneCriteriaConfigHook");
function MT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  wi(e, t, i);
}
a(MT, "renderCriteriaTab");
async function wi(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  wc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const d = C(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const s = Oe(i).sort((d, f) => d.order - f.order), l = jo(i, s), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(IT, {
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
            isCurrent: (l[d.key] ?? d.default) === g
          })),
          valueCountLabel: _T(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, NT(e, t, i);
  } catch (s) {
    Oi.error("Failed to render criteria tab.", s, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    wc.groupEnd();
  }
}
a(wi, "renderCriteriaTabContent");
function NT(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    Nf(e, {
      scene: i,
      criterion: Yu(
        C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ a(() => wi(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === s);
      l && Nf(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ a(() => wi(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Al(i, (c) => {
        const u = c.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (c.splice(u, 1), kl(c), !0);
      }) && await wi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Al(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), kl(c), !0;
      }) && await wi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Al(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), kl(c), !0;
      }) && await wi(e, t, i);
    });
  });
}
a(NT, "bindCriteriaTabEvents");
async function Al(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await Ya(e, n, { render: !1 }), !0;
  } catch (r) {
    return Mg(r), !1;
  }
}
a(Al, "mutateCriteria");
function Nf(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i))
    return;
  AT({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
a(Nf, "openCriterionEditor");
function kl(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
a(kl, "reindexCriteriaOrder");
function _T(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      Oi.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
a(_T, "formatValueCount");
let _f = !1;
const xT = P("scene-criteria"), $T = le("scene-criteria", { logger: xT });
function PT() {
  return $T.run(() => {
    Hooks.once("init", () => {
      mT();
    }), Hooks.once("ready", () => {
      Uo() && (_f || (OT(), _f = !0));
    });
  });
}
a(PT, "registerSceneCriteriaHooks");
PT();
const X = _, $g = "criteriaEngineVersion", li = "fileIndex", ci = "tileCriteria", Xu = {
  LEGACY: 1,
  CRITERIA: 2
}, Cc = Xu.CRITERIA;
function Pg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, $g)) ?? Xu.LEGACY;
}
a(Pg, "getSceneEngineVersion");
function FT(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const s = xf(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = xf(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
a(FT, "findBestMatch");
function xf(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
a(xf, "findExactMatch");
function DT(e, t) {
  if (!(e != null && e.length)) return -1;
  let n = -1, i = -1;
  for (let r = 0; r < e.length; r += 1) {
    const o = e[r] ?? {}, s = Object.keys(o);
    if (s.length === 0) {
      i < 0 && (n = r, i = 0);
      continue;
    }
    let l = !0;
    for (const c of s)
      if (o[c] !== t[c]) {
        l = !1;
        break;
      }
    l && s.length > i && (n = r, i = s.length);
  }
  return n;
}
a(DT, "findFileIndex");
function fs(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(fs, "isPlainObject$2");
function $f(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
a($f, "deepClone");
function RT(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!fs(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
a(RT, "deletePath");
function Fg(e, t) {
  const n = $f(e ?? {});
  if (!fs(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      RT(n, i.slice(2));
      continue;
    }
    fs(r) && fs(n[i]) ? n[i] = Fg(n[i], r) : n[i] = $f(r);
  }
  return n;
}
a(Fg, "fallbackMerge");
function HT(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : Fg(e, t);
}
a(HT, "defaultMerge");
function BT(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
a(BT, "criteriaMatch");
function Dg(e, t, n, i) {
  const r = i ?? HT;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (BT(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      s.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  s.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of s)
    l.delta && (o = r(o, l.delta));
  return o;
}
a(Dg, "resolveRules");
function Xa(e = null) {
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
a(Xa, "canManageCriteria");
function qT(e = null) {
  if (!Xa(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
a(qT, "requireCriteriaAccess");
const Pf = 200;
function Rg(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
a(Rg, "getCollectionSize");
function ut() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
a(ut, "nowMs");
function Hg(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
a(Hg, "uniqueStringKeys");
function UT(e, t = Pf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : Pf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
a(UT, "chunkArray");
function Mi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
a(Mi, "isPlainObject$1");
function Lc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!Lc(e[n], t[n])) return !1;
    return !0;
  }
  if (Mi(e) || Mi(t)) {
    if (!Mi(e) || !Mi(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!Lc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
a(Lc, "areValuesEqual");
function sr(e) {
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
a(sr, "normalizeFilePath");
function Bg(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
a(Bg, "getFilePath");
function Qu(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = sr(Bg(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
    t.set(o, s + 1);
    const l = {
      indexHint: i
    };
    return r && (l.path = r, l.occurrence = s), {
      index: i,
      path: r,
      occurrence: s,
      target: l,
      label: r.split("/").pop() || `File ${i + 1}`
    };
  });
}
a(Qu, "buildTileFileEntries");
function In(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = Qu(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
a(In, "createTileTargetFromIndex");
function Qa(e) {
  if (!e || typeof e != "object") return null;
  const t = sr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
a(Qa, "normalizeTileTarget");
function Rr(e, t) {
  const n = Qa(e);
  if (!n) return -1;
  const i = Qu(t);
  if (!i.length) return -1;
  if (n.path) {
    const r = i.filter((o) => o.path === n.path);
    if (r.length > 0) {
      const o = Number.isInteger(n.occurrence) ? n.occurrence : 0;
      if (r[o]) return r[o].index;
      if (Number.isInteger(n.indexHint)) {
        const s = r.find((l) => l.index === n.indexHint);
        if (s) return s.index;
      }
      return r[0].index;
    }
  }
  return Number.isInteger(n.indexHint) && n.indexHint < i.length ? n.indexHint : -1;
}
a(Rr, "resolveTileTargetIndex");
function An(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
a(An, "sanitizeCriteria");
function jT(e) {
  return Object.entries(An(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
a(jT, "serializeCriteria");
function WT(e) {
  return Object.keys(An(e)).length;
}
a(WT, "getCriteriaSpecificity");
function VT(e, t) {
  const n = An(e), i = An(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
a(VT, "areCriteriaCompatible");
function GT(e, t) {
  const n = Rr(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = Qa(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
a(GT, "getTargetIdentity");
function qg(e, t = {}) {
  var l;
  const n = Array.isArray(t.files) ? t.files : [], i = gi(e, { files: n });
  if (!((l = i == null ? void 0 : i.variants) != null && l.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: An(c.criteria),
    specificity: WT(c.criteria),
    criteriaSignature: jT(c.criteria),
    targetIdentity: GT(c.target, n)
  })), o = [], s = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !VT(u.criteria, f.criteria)) continue;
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
a(qg, "detectTileCriteriaConflicts");
function zT(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Qa(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = In(t, i));
  }
  return n ? {
    criteria: An(e.criteria),
    target: n
  } : null;
}
a(zT, "normalizeTileVariant");
function Ug(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: An(c),
    target: In(n, u)
  })).filter((c) => c.target);
  if (!i.length) return null;
  const r = i.find((c) => Object.keys(c.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let s = null;
  const l = Number(t.defaultFileIndex);
  return Number.isInteger(l) && l >= 0 && (s = In(n, l)), s || (s = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: s
  };
}
a(Ug, "buildTileCriteriaFromFileIndex");
function gi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return Ug(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => zT(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Qa(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = In(n, o));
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
a(gi, "normalizeTileCriteria");
let _s = /* @__PURE__ */ new WeakMap();
function KT(e, t) {
  const n = gi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const s = An(o.criteria), l = Rr(o.target, t);
    return !Number.isInteger(l) || l < 0 ? null : {
      criteria: s,
      keys: Object.keys(s),
      targetIndex: l
    };
  }).filter(Boolean), r = Rr(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
a(KT, "compileTileMatcher");
function YT(e, t, n) {
  const i = _s.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = KT(t, n);
  return _s.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
a(YT, "getCompiledTileMatcher");
function JT(e, t) {
  if (!e) return -1;
  let n = -1, i = -1;
  for (const r of e.variants) {
    const o = r.keys;
    let s = !0;
    for (const l of o)
      if (r.criteria[l] !== (t == null ? void 0 : t[l])) {
        s = !1;
        break;
      }
    s && o.length > i && (i = o.length, n = r.targetIndex);
  }
  return n >= 0 ? n : e.defaultIndex;
}
a(JT, "selectTileFileIndexFromCompiled");
function Ff(e = null) {
  e ? _s.delete(e) : _s = /* @__PURE__ */ new WeakMap();
}
a(Ff, "invalidateTileMatcherCache");
function XT({ extractKeys: e, label: t = "doc" }) {
  let n = /* @__PURE__ */ new WeakMap();
  function i(l, c) {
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
  a(i, "build");
  function r(l, c) {
    const u = n.get(l);
    if ((u == null ? void 0 : u.collection) === c) return u;
    const d = i(l, c);
    return n.set(l, d), d;
  }
  a(r, "get");
  function o(l, c, u) {
    const d = Hg(u), f = r(l, c);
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
  a(o, "getAffectedDocs");
  function s(l = null) {
    l ? n.delete(l) : n = /* @__PURE__ */ new WeakMap();
  }
  return a(s, "invalidate"), { getAffectedDocs: o, invalidate: s };
}
a(XT, "createDependencyIndexManager");
async function jg(e, t, n, i) {
  const r = UT(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
a(jg, "updateDocumentsInChunks");
const QT = P("criteria-engine.tiles");
function ZT(e, t, n) {
  const i = e.getFlag(X, ci) ?? e.getFlag(X, li);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = ew(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return QT.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const s = tw(e, r, o);
  return s || (n.skipped.unchanged += 1, null);
}
a(ZT, "buildTileCriteriaUpdate");
function ew(e, t, n, i) {
  const r = YT(e, t, n);
  return JT(r, i);
}
a(ew, "resolveMatchedFileIndex");
function tw(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, s = t.some((p, v) => !!(p != null && p.selected) != (v === n)), l = sr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Bg(t[n]), u = sr(c), d = !!u && u !== l;
  if (!s && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return s && (f["flags.monks-active-tiles.files"] = t.map((p, v) => ({
    ...p,
    selected: v === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
a(tw, "buildTileUpdatePayload");
const nw = 2, iw = 6e4, rw = 5e3, ow = 4096 * 4096;
function sw(e, t, n) {
  var o, s, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = dw(e, t, u._id), f = ((s = d == null ? void 0 : d.texture) == null ? void 0 : s.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(sr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
a(sw, "collectTileTextureTransitionSources");
async function aw(e) {
  var s;
  const t = [...e];
  let n = 0;
  const i = (s = canvas == null ? void 0 : canvas.app) == null ? void 0 : s.renderer;
  async function r() {
    var l, c, u;
    for (; t.length > 0; ) {
      const d = t.shift();
      try {
        const f = await lw(d);
        if (!f) continue;
        const h = Number((f == null ? void 0 : f.width) ?? ((l = f == null ? void 0 : f.baseTexture) == null ? void 0 : l.width) ?? 0), m = Number((f == null ? void 0 : f.height) ?? ((c = f == null ? void 0 : f.baseTexture) == null ? void 0 : c.height) ?? 0), g = h * m, p = g > 0 && g <= ow;
        i && ((u = f == null ? void 0 : f.baseTexture) != null && u.valid) && p && i.texture.bind(f.baseTexture), n++, await new Promise((v) => requestAnimationFrame(v));
      } catch {
      }
    }
  }
  a(r, "worker");
  const o = Math.min(nw, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
a(aw, "preloadTexturesThrottled");
function lw(e) {
  let t;
  const n = new Promise((i) => {
    t = setTimeout(() => i(null), rw);
  });
  return Promise.race([loadTexture(e), n]).finally(() => clearTimeout(t));
}
a(lw, "loadTextureWithTimeout");
function cw(e, t, { log: n = /* @__PURE__ */ a(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = uw(r);
    let s = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), s++;
        } catch {
        }
    s > 0 && n(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, iw);
}
a(cw, "scheduleTextureCleanup");
function uw(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const s of n) {
    const l = ((i = s.texture) == null ? void 0 : i.src) ?? ((o = (r = s._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(sr(l));
  }
  return t;
}
a(uw, "collectActiveTextureSources");
function dw(e, t, n) {
  var o, s, l;
  if (!n) return null;
  const i = (s = (o = e == null ? void 0 : e.tiles) == null ? void 0 : o.get) == null ? void 0 : s.call(o, n);
  if (i) return i;
  const r = (l = e == null ? void 0 : e.getEmbeddedDocument) == null ? void 0 : l.call(e, "Tile", n);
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
a(dw, "getTileDocumentById");
const fw = P("criteria-engine.tiles"), Ol = /* @__PURE__ */ a((e, t = {}) => fw.debug(e, t), "log"), mw = 4096 * 4096, Wg = XT({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, ci) ?? e.getFlag(X, li);
    if (!t) return null;
    const n = gi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const s of Object.keys(o.criteria ?? {}))
        s && i.push(s);
    return i;
  }
});
function hw(e = null, t = null) {
  Wg.invalidate(e ?? void 0), t ? Ff(t) : e || Ff(null);
}
a(hw, "invalidateTileCriteriaCaches");
async function Vg(e, t, n = {}) {
  var c, u;
  const i = ut(), r = {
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
    return r.durationMs = ut() - i, r;
  const o = t.getEmbeddedCollection("Tile") ?? [];
  r.total = Rg(o);
  const s = Wg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = ut() - i, r;
  const l = [];
  for (const d of s) {
    const f = ZT(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && Ol("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = sw(t, o, l), h = l.some((p) => {
      var S, E, T, I;
      if (!((S = p.texture) != null && S.src)) return !1;
      const v = ((T = (E = t.tiles) == null ? void 0 : E.get) == null ? void 0 : T.call(E, p._id)) ?? ((I = o == null ? void 0 : o.get) == null ? void 0 : I.call(o, p._id));
      return Number((v == null ? void 0 : v.width) ?? 0) * Number((v == null ? void 0 : v.height) ?? 0) > mw;
    });
    if (f.length > 1 && !h) {
      const p = await aw(f);
      p > 0 && Ol("Pre-loaded tile textures.", { preloaded: p, total: f.length });
    }
    const g = l.filter((p) => {
      var v;
      return !!((v = p.texture) != null && v.src);
    }).length > 1 ? 1 : n.chunkSize;
    r.chunks = await jg(t, "Tile", l, g), r.updated = l.length, d.size > 0 && cw(t, d, { log: Ol });
  }
  return r.durationMs = ut() - i, r;
}
a(Vg, "updateTiles");
const gw = P("criteria-engine.hooks-registry"), Hr = [];
function Gg(e) {
  typeof e == "function" && (Hr.includes(e) || Hr.push(e));
}
a(Gg, "registerHiddenLightProvider");
function pw(e) {
  const t = Hr.indexOf(e);
  t >= 0 && Hr.splice(t, 1);
}
a(pw, "unregisterHiddenLightProvider");
function yw(e = ((n) => (n = ((t) => (t = globalThis.game) == null ? void 0 : t.scenes)()) == null ? void 0 : n.viewed)()) {
  const i = /* @__PURE__ */ new Set();
  for (const r of Hr)
    try {
      const o = r(e);
      if (Array.isArray(o))
        for (const s of o)
          s && i.add(s);
    } catch (o) {
      gw.warn("Hidden light provider failed.", { error: o });
    }
  return i;
}
a(yw, "getHiddenLightIds");
const Zu = /* @__PURE__ */ new Map(), Br = [];
function Mr(e) {
  e != null && e.tag && Zu.set(e.tag, { ...e });
}
a(Mr, "registerTileConvention");
function bw(e) {
  Zu.delete(e);
}
a(bw, "unregisterTileConvention");
function zg() {
  return Zu;
}
a(zg, "getTileConventions");
function vw(e) {
  typeof e == "function" && (Br.includes(e) || Br.push(e));
}
a(vw, "registerIndexingHook");
function Ew(e) {
  const t = Br.indexOf(e);
  t >= 0 && Br.splice(t, 1);
}
a(Ew, "unregisterIndexingHook");
function Sw() {
  return Br;
}
a(Sw, "getIndexingHooks");
function Kg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (Mi(o) && Mi(s)) {
      const l = Kg(s, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    Lc(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
a(Kg, "buildChangedPayload");
let xs = /* @__PURE__ */ new WeakMap();
function Tw(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = xs.get(e);
  if (r && n.every((s) => r.collectionsByType.get(s) === t.get(s)))
    return r;
  const o = Lw(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return xs.set(e, o), o;
}
a(Tw, "getPlaceableDependencyIndex");
function ww(e, t, n) {
  if (!t || !e) return [];
  const i = Hg(n);
  if (!i.length)
    return typeof e.get == "function" ? Array.from(t.allDocIds).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => t.allDocIds.has(o.id));
  const r = /* @__PURE__ */ new Set();
  for (const o of i) {
    const s = t.keyToDocIds.get(o);
    if (s)
      for (const l of s) r.add(l);
  }
  return r.size ? typeof e.get == "function" ? Array.from(r).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => r.has(o.id)) : [];
}
a(ww, "getDocsForChangedKeys");
function Cw(e = null) {
  e ? xs.delete(e) : xs = /* @__PURE__ */ new WeakMap();
}
a(Cw, "invalidatePlaceableDependencyIndex");
function Lw(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        s.add(c.id);
        for (const d of Iw(u))
          l.has(d) || l.set(d, /* @__PURE__ */ new Set()), l.get(d).add(c.id);
      }
    }
    i.set(r, {
      allDocIds: s,
      keyToDocIds: l
    });
  }
  return {
    collectionsByType: e,
    byType: i
  };
}
a(Lw, "buildPlaceableDependencyIndex");
function Iw(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
a(Iw, "getPresetDependencyKeys");
const ms = _, hs = "lightCriteria";
function vr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = Df((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = Rf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = Df(n), o = Rf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
a(vr, "sanitizeCriteriaCategories");
function Ei(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
a(Ei, "computeCriteriaMappingKey");
function Yg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = vr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
a(Yg, "sanitizeCurrentSelection");
function ed() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(ed, "generateCriteriaMappingId");
function Df(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(Df, "normalizeCategoryId");
function Rf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(Rf, "normalizeCategoryValue");
function Jg(e, t, {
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
a(Jg, "setCriteriaMappingBase");
function Xg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: s = ed,
  emptyCategoriesMessage: l = "Cannot create a mapping without at least one category selection.",
  invalidConfigMessage: c = "Invalid configuration payload.",
  sanitizeFailedMessage: u = "Failed to sanitize criteria mapping entry."
}) {
  const d = vr(t);
  if (!d)
    throw new Error(l);
  const f = r(n);
  if (!f)
    throw new Error(c);
  const h = Ei(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((S) => (S == null ? void 0 : S.key) === h), p = g >= 0 ? m[g] : null, v = typeof (p == null ? void 0 : p.id) == "string" && p.id.trim() ? p.id.trim() : s(), b = o({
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
a(Xg, "upsertCriteriaMapping");
function Qg(e, t, n, i, {
  replaceExisting: r = !1,
  sanitizeConfigPayload: o,
  sanitizeMappingEntry: s,
  missingIdMessage: l = "A mapping id is required to retarget criteria.",
  emptyCategoriesMessage: c = "Cannot retarget mapping without at least one category selection.",
  invalidConfigMessage: u = "Invalid configuration payload.",
  missingMappingMessage: d = "The selected mapping no longer exists.",
  conflictMessage: f = "A mapping already exists for the selected criteria.",
  sanitizeFailedMessage: h = "Failed to sanitize updated mapping."
}) {
  const m = typeof t == "string" ? t.trim() : "";
  if (!m)
    throw new Error(l);
  const g = vr(n);
  if (!g)
    throw new Error(c);
  const p = o(i);
  if (!p)
    throw new Error(u);
  const v = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = v.findIndex((M) => (M == null ? void 0 : M.id) === m);
  if (b < 0)
    throw new Error(d);
  const S = Ei(g), E = v.findIndex(
    (M, x) => x !== b && (M == null ? void 0 : M.key) === S
  );
  if (E >= 0 && !r)
    throw new Error(f);
  const T = Date.now(), I = v[b], w = s({
    ...I,
    id: m,
    key: S,
    categories: g,
    config: p,
    updatedAt: T
  });
  if (!w)
    throw new Error(h);
  v[b] = w;
  let L = null;
  if (E >= 0) {
    const [M] = v.splice(E, 1);
    L = (M == null ? void 0 : M.id) ?? null;
  }
  let k = (e == null ? void 0 : e.current) ?? null;
  return k && typeof k == "object" && (k.mappingId === m ? k = {
    ...k,
    mappingId: m,
    categories: g,
    updatedAt: T
  } : L && k.mappingId === L && (k = {
    ...k,
    mappingId: m,
    categories: g,
    updatedAt: T
  })), {
    ...e,
    mappings: v,
    current: k
  };
}
a(Qg, "retargetCriteriaMapping");
function Zg(e, t, {
  missingIdMessage: n = "A mapping id is required to remove a mapping."
} = {}) {
  const i = typeof t == "string" ? t.trim() : "";
  if (!i)
    throw new Error(n);
  const r = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], o = r.findIndex((l) => (l == null ? void 0 : l.id) === i);
  if (o < 0) return e;
  r.splice(o, 1);
  let s = (e == null ? void 0 : e.current) ?? null;
  return (s == null ? void 0 : s.mappingId) === i && (s = null), {
    ...e,
    mappings: r,
    current: s
  };
}
a(Zg, "removeCriteriaMapping");
function ep(e, t) {
  return {
    ...e,
    current: Yg(t)
  };
}
a(ep, "setCurrentCriteriaSelection");
const td = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function di(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(di, "isPlainObject");
function tp(e, t) {
  if (!di(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (di(r) && di(o)) {
      const s = tp(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Fe(r));
  }
  return n;
}
a(tp, "computeDelta");
function np(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Fe(e);
  if (!i || typeof i != "object")
    return Fe(td);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], s = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && s.set(h.key, h);
  }
  const l = Array.from(s.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = Yg(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = l.find((m) => m.key === Ei(u.categories))) == null ? void 0 : d.id) ?? null : null;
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
    mappings: l,
    current: u
  };
}
a(np, "sanitizeCriteriaMappingState");
function ip(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const s = vr(o == null ? void 0 : o.categories);
    if (!s) continue;
    const l = tp(i, (o == null ? void 0 : o.config) ?? {});
    Object.keys(l).length !== 0 && r.push({
      criteria: s,
      delta: l
    });
  }
  return {
    base: i,
    rules: r
  };
}
a(ip, "convertCriteriaStateToPresets");
function rp(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = Aw(t), s = n(e), l = /* @__PURE__ */ a((d) => kw(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = s.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: Ei(f)
    }) : null;
  }).filter(Boolean);
  let u = s.current;
  if (u != null && u.categories) {
    const d = l(u.categories);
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
a(rp, "migrateCriteriaCategoriesToKeys");
function Aw(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
a(Aw, "buildCriteriaCategoryKeyIndex");
function kw(e, { idToKey: t, knownKeys: n }) {
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const s = String(r ?? "").trim(), l = typeof o == "string" ? o.trim() : "";
    if (!s || !l) continue;
    if (n.has(s)) {
      i[s] = l;
      continue;
    }
    const c = t.get(s);
    c && (i[c] = l);
  }
  return Object.keys(i).length ? i : null;
}
a(kw, "remapCriteriaCategoriesToKeys");
const op = td;
function sp(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ms, hs)) ?? op;
  return Za(t);
}
a(sp, "getLightCriteriaState");
async function ap(e, t) {
  const n = Za(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ms, hs) : await e.setFlag(ms, hs, null), op) : (await e.setFlag(ms, hs, n), n);
}
a(ap, "setLightCriteriaState");
async function Wo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Fe(sp(e)), i = await t(n);
  return ap(e, i);
}
a(Wo, "updateLightCriteriaState");
async function Hf(e, t) {
  return Wo(
    e,
    (n) => Jg(n, t, {
      sanitizeConfigPayload: pi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Hf, "storeBaseLighting");
async function Bf(e, t, n, { label: i } = {}) {
  return Wo(
    e,
    (r) => Xg(r, t, n, {
      label: i,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: el,
      generateMappingId: lp,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Bf, "upsertLightCriteriaMapping");
async function Ow(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Wo(
    e,
    (o) => Qg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: el,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Ow, "retargetLightCriteriaMapping");
async function Mw(e, t) {
  return Wo(e, (n) => Zg(n, t));
}
a(Mw, "removeLightCriteriaMapping");
async function Nw(e, t) {
  return Wo(e, (n) => ep(n, t));
}
a(Nw, "storeCurrentCriteriaSelection");
function _w(e) {
  return ip(e, {
    sanitizeState: Za
  });
}
a(_w, "convertLightCriteriaStateToPresets");
function xw(e, t = []) {
  return rp(e, t, {
    sanitizeState: Za,
    sanitizeMappingEntry: el
  });
}
a(xw, "migrateLightCriteriaCategoriesToKeys");
function Za(e) {
  return np(e, {
    sanitizeConfigPayload: pi,
    sanitizeMappingEntry: el
  });
}
a(Za, "sanitizeLightCriteriaState");
function pi(e) {
  const t = Fe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
a(pi, "sanitizeLightConfigPayload");
function el(e) {
  if (!e || typeof e != "object") return null;
  const t = vr(e.categories);
  if (!t) return null;
  const n = pi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : lp(), r = Ei(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(el, "sanitizeCriteriaMappingEntry$1");
function lp() {
  return ed();
}
a(lp, "generateLightMappingId");
const Ri = _, gs = "wallCriteria", cp = td;
function up(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ri, gs)) ?? cp;
  return tl(t);
}
a(up, "getWallCriteriaState");
async function dp(e, t) {
  const n = tl(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Ri, gs) : await e.setFlag(Ri, gs, null), cp) : (await e.setFlag(Ri, gs, n), n);
}
a(dp, "setWallCriteriaState");
async function Vo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Fe(up(e)), i = await t(n);
  return dp(e, i);
}
a(Vo, "updateWallCriteriaState");
async function qf(e, t) {
  return Vo(
    e,
    (n) => Jg(n, t, {
      sanitizeConfigPayload: Er,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(qf, "storeBaseWallState");
async function Uf(e, t, n, { label: i } = {}) {
  return Vo(
    e,
    (r) => Xg(r, t, n, {
      label: i,
      sanitizeConfigPayload: Er,
      sanitizeMappingEntry: nl,
      generateMappingId: fp,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Uf, "upsertWallCriteriaMapping");
async function $w(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Vo(
    e,
    (o) => Qg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: Er,
      sanitizeMappingEntry: nl,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a($w, "retargetWallCriteriaMapping");
async function Pw(e, t) {
  return Vo(e, (n) => Zg(n, t));
}
a(Pw, "removeWallCriteriaMapping");
async function Fw(e, t) {
  return Vo(e, (n) => ep(n, t));
}
a(Fw, "storeCurrentWallCriteriaSelection");
function Dw(e) {
  return ip(e, {
    sanitizeState: tl
  });
}
a(Dw, "convertWallCriteriaStateToPresets");
function Rw(e, t = []) {
  return rp(e, t, {
    sanitizeState: tl,
    sanitizeMappingEntry: nl
  });
}
a(Rw, "migrateWallCriteriaCategoriesToKeys");
function tl(e) {
  return np(e, {
    sanitizeConfigPayload: Er,
    sanitizeMappingEntry: nl
  });
}
a(tl, "sanitizeWallCriteriaState");
function Er(e) {
  const t = Fe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold", "flags"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  for (const i of ["door", "ds", "dir", "light", "move", "sight", "sound"]) {
    if (!(i in t)) continue;
    const r = Number(t[i]);
    Number.isFinite(r) ? t[i] = r : delete t[i];
  }
  if ("threshold" in t && !di(t.threshold) && delete t.threshold, "flags" in t) {
    const i = Hw(t.flags);
    i ? t.flags = i : delete t.flags;
  }
  return Object.keys(t).length > 0 ? t : null;
}
a(Er, "sanitizeWallConfigPayload");
function Hw(e) {
  if (!di(e)) return null;
  const t = e[Ri];
  if (!di(t)) return null;
  const n = {}, i = jf(t.tokenOccluder);
  i && (n.tokenOccluder = i);
  const r = jf(t.regionalSightWall);
  return r && (n.regionalSightWall = r), Object.keys(n).length === 0 ? null : { [Ri]: n };
}
a(Hw, "sanitizeWallCriteriaFlags");
function jf(e) {
  return !di(e) || !("enabled" in e) ? null : { enabled: !!e.enabled };
}
a(jf, "sanitizeEnabledFlag");
function nl(e) {
  if (!e || typeof e != "object") return null;
  const t = vr(e.categories);
  if (!t) return null;
  const n = Er(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : fp(), r = Ei(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(nl, "sanitizeCriteriaMappingEntry");
function fp() {
  return ed();
}
a(fp, "generateWallMappingId");
let $s = /* @__PURE__ */ new WeakMap();
function Wf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = $s.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  const l = Bw(n, t);
  return $s.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
a(Wf, "getPresetsForDocument");
function Vf(e = null) {
  e ? $s.delete(e) : $s = /* @__PURE__ */ new WeakMap();
}
a(Vf, "invalidatePlaceablePresetCache");
function Bw(e, t) {
  const n = qw(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? Gf(_w(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? Gf(Dw(e.wallCriteria)) : null);
}
a(Bw, "resolvePresetsFromFlags");
function qw(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
a(qw, "resolveDirectPresets");
function Gf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
a(Gf, "resolveConvertedPresets");
const Ml = ["AmbientLight", "Wall", "AmbientSound"], Uw = P("criteria-engine.placeables");
function jw(e = null, t = null) {
  Cw(e), t ? Vf(t) : e || Vf();
}
a(jw, "invalidatePlaceableCriteriaCaches");
async function mp(e, t, n = {}) {
  var u, d;
  const i = ut(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    byType: {},
    durationMs: 0
  };
  if (t = t ?? ((u = game.scenes) == null ? void 0 : u.viewed), !t)
    return r.durationMs = ut() - i, r;
  const o = yw(t), s = new Map(
    Ml.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = Tw(t, s, {
    placeableTypes: Ml,
    getPresetsForDocument: Wf
  }), c = [];
  for (const f of Ml) {
    const h = s.get(f) ?? [], m = {
      total: Rg(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, p = ww(h, g, n.changedKeys);
    if (m.scanned = p.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !p.length) continue;
    const v = [];
    for (const b of p) {
      const S = Wf(b, f);
      if (!(S != null && S.base)) continue;
      const E = Dg(S.base, S.rules ?? [], e);
      E._id = b._id, f === "AmbientLight" && o.has(b._id) && (E.hidden = !0);
      const T = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, I = Kg(T, E);
      I && v.push(I);
    }
    v.length > 0 && c.push({ type: f, updates: v, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await jg(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, Uw.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ut() - i, r;
}
a(mp, "updatePlaceables");
const Qo = /* @__PURE__ */ new Map(), Ww = P("criteria-engine.state");
function Vw(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? jo(e) : null;
}
a(Vw, "getState");
async function Gw(e, t, n = 0) {
  var m;
  const i = ut();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  qT(t);
  const r = Oe(t);
  if (!r.length)
    return Ww.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = jo(t, r), s = Ja({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), c = l.length > 0;
  c && await pT(t, s, r);
  const u = c ? s : o, [d, f] = await Promise.all([
    Vg(u, t, { changedKeys: l }),
    mp(u, t, { changedKeys: l })
  ]), h = ut() - i;
  return $("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: l,
    didChange: c,
    queuedMs: n,
    durationMs: h,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
a(Gw, "applyStateInternal");
async function nd(e, t) {
  var l;
  if (t = t ?? ((l = game.scenes) == null ? void 0 : l.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ut(), s = (Qo.get(n) ?? Promise.resolve()).catch(() => null).then(async () => {
    const c = ut() - i;
    return Gw(e, t, c);
  }).finally(() => {
    Qo.get(n) === s && Qo.delete(n);
  });
  return Qo.set(n, s), s;
}
a(nd, "applyState$1");
function zw(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Pg(e) : null;
}
a(zw, "getVersion");
async function hp(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, $g, Number(e));
}
a(hp, "setVersion");
async function Kw(e) {
  return hp(Cc, e);
}
a(Kw, "markCurrentVersion");
function Yw() {
  Mr({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), Mr({ tag: "Floor", positionMap: "inherit" }), Mr({ tag: "Roof", positionMap: "inherit" }), Mr({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
a(Yw, "registerDefaultConventions");
function gp(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(gp, "resolvePositionMap");
function zf(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(zf, "resolvePrimaryPositionMap");
function Jw(e) {
  const t = Array.isArray(e) ? e : zg().values(), n = /* @__PURE__ */ new Map();
  for (const i of t)
    i != null && i.tag && n.set(i.tag, {
      ...i,
      positionMap: i.positionMap && typeof i.positionMap == "object" ? { ...i.positionMap } : i.positionMap,
      positionMap4: i.positionMap4 ? { ...i.positionMap4 } : i.positionMap4,
      valueOverrides: i.valueOverrides ? structuredClone(i.valueOverrides) : i.valueOverrides
    });
  return n;
}
a(Jw, "resolveConventions");
const Hn = "Standard";
function il(e) {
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
a(il, "parseFileTags");
function Xw(e, t, n = Hn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var l;
    const o = il(r == null ? void 0 : r.name);
    if (!o) return {};
    const s = {};
    for (const [c, u] of Object.entries(t)) {
      const d = o[Number(c)];
      if (d == null) continue;
      const f = (l = i == null ? void 0 : i[c]) == null ? void 0 : l[d], h = f ?? u;
      (d !== n || f) && (s[h] = d);
    }
    return s;
  }) : [];
}
a(Xw, "buildFileIndex");
const Qw = {
  nolights: "No Lights"
};
function Zw(e, t, n = {}) {
  return e.map((i, r) => {
    const o = [...t[i] ?? /* @__PURE__ */ new Set()].sort(), l = o.includes(Hn) ? Hn : o[0] ?? Hn, c = Yu(i);
    return c.key = i, c.label = n[i] ?? Qw[i] ?? i.charAt(0).toUpperCase() + i.slice(1), c.values = o.length ? o : [Hn], c.default = c.values.includes(l) ? l : c.values[0], c.order = r, c;
  });
}
a(Zw, "buildCriteriaDefinitions");
function eC(e, t) {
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
a(eC, "buildCriterionOrder");
function tC(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
  const o = {};
  for (const s of e)
    o[s] = /* @__PURE__ */ new Set();
  for (const [, s] of t)
    if (s.valueOverrides)
      for (const l of Object.values(s.valueOverrides))
        for (const c of Object.values(l))
          o[c] && o[c].add(Hn);
  for (const [, s] of t) {
    if (s.positionMap === "inherit") continue;
    const l = r(s, n, i);
    for (const c of Object.values(l))
      o[c] || (o[c] = /* @__PURE__ */ new Set(), e.includes(c) || e.push(c));
  }
  return o;
}
a(tC, "seedValuesByKey");
async function pp(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = Xw(o, t, Hn, r), l = Ug(s, { files: o });
  return nC({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ci, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li)), { files: o.length };
}
a(pp, "indexTile");
function nC({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const s = il(o == null ? void 0 : o.name);
    if (s)
      for (const [l, c] of Object.entries(t)) {
        const u = s[Number(l)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[l]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
a(nC, "collectTileValues");
const Kf = /^[a-z][a-z0-9_-]*$/;
function iC(e, t) {
  if (!Array.isArray(e) || e.length !== t)
    throw new Error(`Reviewed axes must name all ${t} bracket positions.`);
  const n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((o) => {
    const s = Number(o == null ? void 0 : o.position), l = typeof (o == null ? void 0 : o.key) == "string" ? o.key.trim() : "", c = typeof (o == null ? void 0 : o.label) == "string" ? o.label.trim() : "";
    if (!Number.isInteger(s) || s < 0 || s >= t)
      throw new Error(`Reviewed axis position must be an integer from 0 to ${t - 1}.`);
    if (n.has(s)) throw new Error(`Reviewed axis position ${s} is duplicated.`);
    if (!Kf.test(l))
      throw new Error(`Reviewed axis key "${l}" must match ${Kf}.`);
    if (i.has(l)) throw new Error(`Reviewed axis key "${l}" is duplicated.`);
    if (!c) throw new Error(`Reviewed axis ${s} requires a non-empty label.`);
    return n.add(s), i.add(l), { position: s, key: l, label: c };
  }).sort((o, s) => o.position - s.position);
}
a(iC, "normalizeReviewedAxes");
function rC({ conventions: e, primaryTag: t, primaryConvention: n, tagCount: i, reviewedAxes: r }) {
  const o = iC(r, i), s = Object.fromEntries(o.map((u) => [u.position, u.key])), l = i >= 4 && n.positionMap4 ? "positionMap4" : "positionMap", c = {
    ...n,
    [l]: s
  };
  return e.set(t, c), {
    axes: o,
    convention: c,
    labelsByKey: Object.fromEntries(o.map((u) => [u.key, u.label]))
  };
}
a(rC, "applyReviewedAxes");
function oC(e, t, n = null) {
  const i = new Map((n ?? []).map((r) => [r.position, r]));
  return Object.keys(t).map(Number).sort((r, o) => r - o).map((r) => {
    const o = /* @__PURE__ */ new Set();
    for (const l of e ?? []) {
      const c = il(l == null ? void 0 : l.name);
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
a(oC, "buildAxisReview");
async function sC(e) {
  var i;
  if (!((i = globalThis.crypto) != null && i.subtle) || typeof TextEncoder != "function")
    throw new Error("Web Crypto is required to fingerprint an indexing proposal.");
  const t = new TextEncoder().encode(Ic(e)), n = await globalThis.crypto.subtle.digest("SHA-256", t);
  return [...new Uint8Array(n)].map((r) => r.toString(16).padStart(2, "0")).join("");
}
a(sC, "createProposalFingerprint");
function aC({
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
a(aC, "assertReviewedWrite");
function Ic(e) {
  return Array.isArray(e) ? `[${e.map((t) => Ic(t)).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map((t) => `${JSON.stringify(t)}:${Ic(e[t])}`).join(",")}}` : JSON.stringify(e);
}
a(Ic, "stableStringify");
const yp = P("criteria-engine.indexer");
async function lC(e, t = {}) {
  var T, I;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !0, force: i = !1 } = t;
  if (e = e ?? ((T = game.scenes) == null ? void 0 : T.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Pg(e) >= Cc)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = Jw(t.conventions), s = { sceneId: e.id };
  let l = cC({ conventions: o, taggerOpts: s });
  const c = zf(l.convention, l.tagCount);
  let u = null, d = {};
  if (t.reviewedAxes != null) {
    const w = rC({
      conventions: o,
      primaryTag: l.tag,
      primaryConvention: l.convention,
      tagCount: l.tagCount,
      reviewedAxes: t.reviewedAxes
    });
    u = w.axes, d = w.labelsByKey, l = { ...l, convention: w.convention };
  }
  const f = zf(l.convention, l.tagCount), h = eC(f, o), m = tC(h, o, {
    tagCount: l.tagCount,
    primaryMap: f,
    resolvePositionMap: gp
  });
  let g = await Yf({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !0
  });
  await Jf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !0
  });
  const p = Zw(h, m, d), v = oC(l.files, c, u), b = uC({ conventions: o, taggerOpts: s }), S = await sC({
    schemaVersion: Cc,
    sceneId: e.id,
    axes: v,
    criteria: p.map(({ key: w, label: L, values: k, default: M, order: x }) => ({
      key: w,
      label: L,
      values: k,
      default: M,
      order: x
    })),
    inventory: b
  });
  aC({
    dryRun: n,
    hasExplicitConventions: r,
    reviewedAxes: u,
    proposalFingerprint: t.proposalFingerprint,
    currentFingerprint: S
  }), n || (g = await Yf({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !1
  }), await Jf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !1
  }), await Ya(e, p), await Kw(e));
  const E = l.convention.tag.toLowerCase();
  return yp.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: p.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((I = g[E]) == null ? void 0 : I.files) ?? 0
  }), {
    criteria: p,
    state: fC(p),
    tiles: g,
    overlayMode: mC({ conventions: o, primaryConvention: l.convention, tileSummary: g }),
    review: {
      status: n ? "preview" : "applied",
      proposalFingerprint: S,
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
a(lC, "indexScene");
function cC({ conventions: e, taggerOpts: t }) {
  var n, i;
  for (const [r, o] of e) {
    if (!o.required) continue;
    const s = Tagger.getByTag(r, t) ?? [];
    if (!s.length) throw new Error(`No ${r} tile found.`);
    if (o.maxCount && s.length > o.maxCount)
      throw new Error(`Expected ${o.maxCount} ${r} tile(s), found ${s.length}.`);
    const l = s[0], c = l.getFlag("monks-active-tiles", "files");
    if (!(c != null && c.length)) throw new Error(`${r} tile has no MATT files.`);
    const u = il((n = c[0]) == null ? void 0 : n.name);
    if (!(u != null && u.length))
      throw new Error(`Cannot parse bracket tags from: ${((i = c[0]) == null ? void 0 : i.name) ?? "<unknown>"}`);
    if (u.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${u.length}.`);
    return {
      tag: r,
      convention: o,
      primaryTile: l,
      files: c,
      tagCount: u.length
    };
  }
  throw new Error("No required tile convention registered. Register conventions before indexing.");
}
a(cC, "resolvePrimaryConvention");
function uC({ conventions: e, taggerOpts: t }) {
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
a(uC, "collectConventionInventory");
async function Yf({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const s = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = gp(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await pp(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    s[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return s;
}
a(Yf, "indexConventionTiles");
async function Jf({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = Sw();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], s = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => s.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await dC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
a(Jf, "indexUnmatchedTilesWithHooks");
async function dC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const s of i)
    try {
      const l = s(e, t, n);
      if (l != null && l.positionMap) {
        await pp(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      yp.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
a(dC, "indexTileWithHooks");
function fC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
a(fC, "buildDefaultState");
function mC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
a(mC, "hasOverlayTiles");
const hC = {
  SCHEMA_VERSION: Xu,
  applyState: nd,
  getState: Vw,
  getVersion: zw,
  setVersion: hp,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return Ya(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: Vg,
  updatePlaceables: mp,
  indexScene: lC,
  findBestMatch: FT,
  findFileIndex: DT,
  resolveRules: Dg,
  // Convention registration API
  registerTileConvention: Mr,
  unregisterTileConvention: bw,
  getTileConventions: zg,
  // Hidden light provider API
  registerHiddenLightProvider: Gg,
  unregisterHiddenLightProvider: pw,
  // Indexing hook API
  registerIndexingHook: vw,
  unregisterIndexingHook: Ew
};
function gC(e, {
  onCriteriaChange: t,
  onResetDefaults: n,
  onClose: i
}) {
  var r, o;
  e instanceof HTMLElement && (e.querySelectorAll("[data-criteria-key]").forEach((s) => {
    s.addEventListener("change", (l) => {
      const c = l.currentTarget;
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
a(gC, "bindCriteriaSwitcherEvents");
function pC({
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
      values: s.values.map((l) => ({
        value: l,
        selected: (n == null ? void 0 : n[s.key]) === l
      })),
      defaultValue: s.default
    })),
    stateSummary: bp(t, n)
  };
}
a(pC, "buildCriteriaSwitcherContext");
function bp(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
a(bp, "formatCriteriaSwitcherStateSummary");
function yC(e, {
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
a(yC, "updateCriteriaSwitcherStatus");
const bC = P("criteria-engine.switcher");
var Fh, we, vt, We, Kn, xe, Et, sn, Ra, ee, vp, Ep, Sp, kc, Tp, Oc, wp, Nr, Cp;
const Qe = class Qe extends Re(De) {
  constructor(n = {}) {
    var i;
    super(n);
    O(this, ee);
    O(this, we, null);
    O(this, vt, []);
    O(this, We, {});
    O(this, Kn, !1);
    O(this, xe, null);
    O(this, Et, null);
    O(this, sn, null);
    O(this, Ra, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    A(this, we, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), N(this, ee, vp).call(this);
  }
  get scene() {
    return y(this, we);
  }
  async _prepareContext() {
    return pC({
      scene: y(this, we),
      criteria: y(this, vt),
      state: y(this, We)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), N(this, ee, Ep).call(this), N(this, ee, Sp).call(this);
  }
  async _onClose(n) {
    return y(this, xe) !== null && (clearTimeout(y(this, xe)), A(this, xe, null)), y(this, sn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", y(this, sn)), A(this, sn, null)), super._onClose(n);
  }
};
we = new WeakMap(), vt = new WeakMap(), We = new WeakMap(), Kn = new WeakMap(), xe = new WeakMap(), Et = new WeakMap(), sn = new WeakMap(), Ra = new WeakMap(), ee = new WeakSet(), vp = /* @__PURE__ */ a(function() {
  if (!y(this, we)) {
    A(this, vt, []), A(this, We, {});
    return;
  }
  A(this, vt, Oe(y(this, we)).sort((n, i) => n.order - i.order)), A(this, We, jo(y(this, we), y(this, vt)));
}, "#hydrateFromScene"), Ep = /* @__PURE__ */ a(function() {
  gC(this.element, {
    onCriteriaChange: /* @__PURE__ */ a((n, i) => {
      A(this, We, {
        ...y(this, We),
        [n]: i
      }), N(this, ee, Tp).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ a(() => {
      N(this, ee, wp).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ a(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), Sp = /* @__PURE__ */ a(function() {
  y(this, sn) === null && A(this, sn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !y(this, we) || (n == null ? void 0 : n.id) !== y(this, we).id || y(this, Kn) || (A(this, We, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), kc = /* @__PURE__ */ a(async function(n) {
  var i, r, o;
  if (y(this, we)) {
    N(this, ee, Nr).call(this, "applying"), A(this, Kn, !0);
    try {
      const s = await nd(n, y(this, we));
      s && A(this, We, s), N(this, ee, Nr).call(this, "ready"), this.render({ force: !0 });
    } catch (s) {
      bC.error("Failed to apply criteria state.", s, {
        sceneId: ((i = y(this, we)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        C(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), N(this, ee, Nr).call(this, "error", (s == null ? void 0 : s.message) ?? "Unknown error");
    } finally {
      A(this, Kn, !1), y(this, Et) && N(this, ee, Oc).call(this);
    }
  }
}, "#applyPartialState"), Tp = /* @__PURE__ */ a(function(n) {
  A(this, Et, {
    ...y(this, Et) ?? {},
    ...n ?? {}
  }), y(this, xe) !== null && clearTimeout(y(this, xe)), N(this, ee, Nr).call(this, "applying"), A(this, xe, setTimeout(() => {
    A(this, xe, null), N(this, ee, Oc).call(this);
  }, y(this, Ra)));
}, "#queuePartialState"), Oc = /* @__PURE__ */ a(async function() {
  if (y(this, Kn) || !y(this, Et)) return;
  const n = y(this, Et);
  A(this, Et, null), await N(this, ee, kc).call(this, n);
}, "#flushPendingState"), wp = /* @__PURE__ */ a(async function() {
  if (!y(this, vt).length) return;
  const n = y(this, vt).reduce((i, r) => (i[r.key] = r.default, i), {});
  A(this, We, n), y(this, xe) !== null && (clearTimeout(y(this, xe)), A(this, xe, null)), A(this, Et, null), await N(this, ee, kc).call(this, n);
}, "#resetToDefaults"), Nr = /* @__PURE__ */ a(function(n, i = "") {
  yC(this.element, {
    mode: n,
    detail: i,
    summary: N(this, ee, Cp).call(this)
  });
}, "#setStatus"), Cp = /* @__PURE__ */ a(function() {
  return bp(y(this, vt), y(this, We));
}, "#formatStateSummary"), a(Qe, "CriteriaSwitcherApplication"), U(Qe, "APP_ID", `${X}-criteria-switcher`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Fh = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : Fh.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
)), U(Qe, "PARTS", {
  content: {
    template: `modules/${X}/templates/criteria-switcher.html`
  }
});
let Ac = Qe;
const vC = vi(Ac);
let fi = null;
function EC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
a(EC, "resolveScene$2");
function SC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
a(SC, "isRendered");
function rl() {
  return SC(fi) ? fi : (fi = null, null);
}
a(rl, "getCriteriaSwitcher");
function Lp(e) {
  var i, r, o, s, l;
  const t = EC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Xa(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = rl();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (fi = vC({ scene: t }), fi.render({ force: !0 }), fi);
}
a(Lp, "openCriteriaSwitcher");
function Ip() {
  const e = rl();
  e && (e.close(), fi = null);
}
a(Ip, "closeCriteriaSwitcher");
function Mc(e) {
  return rl() ? (Ip(), null) : Lp(e);
}
a(Mc, "toggleCriteriaSwitcher");
function Nc(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
a(Nc, "elementDepth");
function TC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
a(TC, "getAppTabGroups");
function Ap(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
a(Ap, "getElementTabGroup");
function wC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
a(wC, "countPanelsForGroup");
function CC(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
a(CC, "collectParentTabContainers");
function LC(e, t = null) {
  var s;
  if (!(e instanceof HTMLElement)) return null;
  const n = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ], i = [];
  for (const l of n)
    for (const c of e.querySelectorAll(l))
      !(c instanceof HTMLElement) || i.includes(c) || i.push(c);
  if (!i.length) return null;
  const r = TC(t), o = i.map((l) => {
    const c = Ap(l), u = wC(e, c), d = Nc(l, e), f = c && r.has(c) ? 100 : 0;
    return {
      nav: l,
      group: c,
      panelCount: u,
      depth: d,
      score: f + u * 10 - d
    };
  });
  return o.sort((l, c) => c.score - l.score || l.depth - c.depth), ((s = o[0]) == null ? void 0 : s.nav) ?? null;
}
a(LC, "findTabNav");
function IC(e, t) {
  var s, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = Ap(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = CC(e, n).sort((u, d) => d.tabCount - u.tabCount || Nc(u.element, e) - Nc(d.element, e)).map((u) => u.element);
  return [
    (l = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : l.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
a(IC, "findTabBody");
function AC(e, t) {
  var n, i, r, o, s, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
a(AC, "getTabGroup");
function kC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
a(kC, "setTabButtonContent");
function OC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
a(OC, "createTabButton");
function MC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = Sg(e);
  return e.insertBefore(i, r ?? null), i;
}
a(MC, "createTabPanel");
function _c(e, t, n, i, r) {
  var l;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (l = e == null ? void 0 : e.tabGroups) == null ? void 0 : l[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
a(_c, "syncTabVisibility");
function id(e, t, n, i, r) {
  const o = LC(t, e), s = IC(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const l = AC(o, s);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = OC(o, l, n), o.appendChild(c)), kC(c, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = MC(s, l, n)), NC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), _C({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), xC(e, o), u;
}
a(id, "ensureTileConfigTab");
function NC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    zu(e, n, t), requestAnimationFrame(() => {
      _c(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
a(NC, "bindTileConfigTabActivation");
function _C({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  _c(e, t, n, i, r), requestAnimationFrame(() => {
    _c(e, t, n, i, r);
  });
}
a(_C, "syncTileConfigTabVisibility");
function xC(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
a(xC, "fitNavWidth");
function kp(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(kp, "getTileFiles$1");
function $C(e = []) {
  return {
    strategy: "select-one",
    defaultTarget: In(e, 0) ?? { indexHint: 0 },
    variants: [
      {
        criteria: {},
        target: In(e, 0) ?? { indexHint: 0 }
      }
    ]
  };
}
a($C, "createDefaultTileCriteria");
function PC(e, t = {}) {
  var s, l;
  const { allowLegacy: n = !0 } = t, i = kp(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, X, ci);
  if (r) return gi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, li);
  return o ? gi(o, { files: i }) : null;
}
a(PC, "getTileCriteria");
async function Op(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = kp(e), o = gi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ci), await e.unsetFlag(X, li)) : (await e.setFlag(X, ci, null), await e.setFlag(X, li, null)), null;
  if (i) {
    const s = qg(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ci, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li), o;
}
a(Op, "setTileCriteria");
function FC(e) {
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
    for (const l of r)
      s.folders.has(l) || s.folders.set(l, {
        folders: /* @__PURE__ */ new Map(),
        files: []
      }), s = s.folders.get(l);
    s.files.push({ entry: n, name: o || n.label });
  }
  return t;
}
a(FC, "buildTree");
function DC(e, t) {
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
a(DC, "collapseFolderBranch");
function RC(e, t) {
  const n = e.rulesByFile.get(t) ?? [], i = [];
  for (const r of n) {
    const o = Object.entries(r.criteria ?? {}).filter(([, l]) => typeof l == "string" && l.trim());
    if (!o.length) {
      i.push("*");
      continue;
    }
    const s = o.map(([l, c]) => `${e.criteriaLabels.get(l) ?? l}: ${c}`).join(" · ");
    i.push(s);
  }
  return i;
}
a(RC, "getRuleSummariesForFile");
function HC(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
a(HC, "sanitizeRuleCriteria");
function Mp(e) {
  const t = In(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const l = In(e.files, o);
    if (l)
      for (const [c, u] of s.entries()) {
        const d = HC(u.criteria);
        n.push({
          criteria: d,
          target: { ...l }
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
    normalized: gi(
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
a(Mp, "buildTileCriteriaDraft");
function BC(e) {
  var t;
  return ((t = Mp(e)) == null ? void 0 : t.normalized) ?? null;
}
a(BC, "exportTileCriteria");
function Np(e) {
  const t = Mp(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = qg(t.normalized, { files: e.files }), i = /* @__PURE__ */ a((l) => {
    const c = t.sources[l.leftIndex] ?? null, u = t.sources[l.rightIndex] ?? null;
    return {
      ...l,
      leftFileIndex: c == null ? void 0 : c.fileIndex,
      rightFileIndex: u == null ? void 0 : u.fileIndex
    };
  }, "mapConflict"), r = n.errors.map((l) => i(l)), o = n.warnings.map((l) => i(l)), s = /* @__PURE__ */ a((l) => {
    const c = /* @__PURE__ */ new Set();
    for (const u of l)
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
a(Np, "analyzeRuleConflicts");
const Go = ["all", "unmapped", "mapped", "conflicts"];
function qC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(qC, "getTileFiles");
function UC(e, t) {
  var l;
  const n = (e == null ? void 0 : e.parent) ?? ((l = game.scenes) == null ? void 0 : l.viewed) ?? null, r = Oe(n).sort((c, u) => c.order - u.order).map((c) => ({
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
a(UC, "getCriteriaDefinitions");
function rd(e) {
  var m, g;
  const t = qC(e), n = Qu(t), i = PC(e, { allowLegacy: !0 }) ?? $C(t), r = UC(e, i), o = new Map(r.map((p) => [p.key, p.label])), s = new Map(
    n.map((p) => [
      p.index,
      p.path || p.label
    ])
  ), l = Rr(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((p) => [p.index, []]));
  let f = 1;
  for (const p of i.variants ?? []) {
    const v = Rr(p.target, t);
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
a(rd, "buildEditorState");
function ol(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
a(ol, "getRulesForFile");
const _p = Symbol.for("eidolon.tileCriteriaUiState"), xp = P("criteria-engine.tile-editor");
function jC(e) {
  const t = e == null ? void 0 : e[_p];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: Go.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
a(jC, "readUiState");
function WC(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Go.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
a(WC, "applyUiState");
function $p(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
a($p, "preserveUiState");
function VC(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[_p] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Go.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
a(VC, "persistTileCriteriaUiState");
function GC({ tile: e, app: t = null, section: n }) {
  const i = rd(e);
  return WC(i, jC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
a(GC, "createTileCriteriaController");
function zC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
a(zC, "selectTileCriteriaFile");
function KC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
a(KC, "setTileCriteriaDefaultFile");
function YC(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
a(YC, "clearTileCriteriaFileRules");
function JC(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((s) => s.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, ol(n, t).push(r), r;
}
a(JC, "addTileCriteriaRule");
function XC(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const s = typeof i == "string" ? i.trim() : "";
  if (!s) return !1;
  const l = ol(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[s] = c : delete l.criteria[s], !0;
}
a(XC, "updateTileCriteriaRuleValue");
function QC(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = ol(i, t), o = r.filter((s) => s.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
a(QC, "removeTileCriteriaRule");
function ZC(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Go.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
a(ZC, "setTileCriteriaFilterMode");
function eL(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
a(eL, "ensureTileCriteriaFilterMode");
function tL(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
a(tL, "setTileCriteriaFilterQuery");
async function nL(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = Np(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: C(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = BC(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: C("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Op(e.tile, o);
    const s = rd(e.tile);
    return $p(t, s), s.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = s, !0;
  } catch (r) {
    return xp.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
a(nL, "saveTileCriteriaController");
async function iL(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Op(e.tile, null);
    const r = rd(e.tile);
    return $p(t, r), r.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return xp.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
a(iL, "clearTileCriteriaController");
function rL(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${s}...${l}`;
}
a(rL, "middleEllipsis");
function oL(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t)
    return {
      error: "",
      matches: /* @__PURE__ */ a(() => !0, "matches")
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
      matches: /* @__PURE__ */ a((o) => r.test(String(o ?? "")), "matches")
    };
  } catch (r) {
    return {
      error: (r == null ? void 0 : r.message) ?? C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: /* @__PURE__ */ a(() => !0, "matches")
    };
  }
}
a(oL, "createRegexFilter");
function xc(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
a(xc, "hasRulesForFile");
function Pp(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
a(Pp, "hasConflictForFile");
function sL(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !xc(e, t.index);
    case "mapped":
      return xc(e, t.index);
    case "conflicts":
      return Pp(n, t.index);
    case "all":
    default:
      return !0;
  }
}
a(sL, "matchesFilterMode");
function aL(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    xc(e, o.index) ? n += 1 : i += 1, Pp(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
a(aL, "getFilterModeCounts");
function lL(e) {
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
a(lL, "getFilterModeLabel");
function cL(e, t) {
  return Go.map((n) => {
    const i = n === "all" || t[n] > 0, r = C(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: lL(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
a(cL, "buildFilterModeViewModels");
function uL(e, t) {
  const n = oL(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return sL(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
a(uL, "buildFilteredFileEntries");
function dL(e, t, n, i) {
  var h, m;
  const r = RC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), s = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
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
    fullLabel: l,
    tooltip: c.join(`
`),
    title: rL(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : s ? "warning" : "",
    badges: f
  };
}
a(dL, "buildFileRowViewModel");
function fL(e) {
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
a(fL, "buildConflictSummaryViewModel");
function mL(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
a(mL, "buildStatusViewModel");
const $c = "__eidolon_any__", ps = /* @__PURE__ */ new WeakMap(), hL = P("criteria-engine.rule-editor");
function gL(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = $c, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const s = document.createElement("option");
    s.value = o, s.textContent = o, n.appendChild(s);
  }
  return n.value = t ?? $c, n;
}
a(gL, "createCriterionSelect");
function pL(e, t, n, i, r) {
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
    const h = gL(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === $c ? null : h.value;
      XC(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), s.appendChild(d);
  }
  o.appendChild(s);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = C("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    QC(i, n, e.id), r();
  }), o.appendChild(l), o;
}
a(pL, "renderRuleEditor");
function Fp(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
a(Fp, "getDialogOwner");
function yL(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(yL, "findDialogRoot$1");
function bL(e, t, { renderEditor: n, onRefresh: i }) {
  const r = e.state, o = r.fileEntries.find((b) => b.index === t);
  if (!o) return document.createElement("div");
  const s = /* @__PURE__ */ a(() => {
    n == null || n(), i == null || i();
  }, "refreshAll"), l = document.createElement("section");
  l.classList.add("eidolon-tile-criteria__dialog-content");
  const c = document.createElement("header");
  c.classList.add("eidolon-tile-criteria__editor-header");
  const u = document.createElement("h4");
  u.textContent = r.relativePaths.get(o.index) || o.label, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = `#${o.index + 1} · ${o.path || C("EIDOLON.TileCriteria.UnknownPath", "Unknown path")}`, c.appendChild(d), l.appendChild(c);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__editor-controls");
  const h = document.createElement("button");
  h.type = "button", h.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), r.defaultIndex === o.index ? (h.textContent = C("EIDOLON.TileCriteria.IsDefault", "Default Target"), h.disabled = !0) : (h.textContent = C("EIDOLON.TileCriteria.SetDefault", "Set As Default"), h.addEventListener("click", () => {
    KC(e, o.index), s();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = C("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    YC(e, o.index), s();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const p = ol(r, o.index);
  if (p.length)
    for (const b of p)
      g.appendChild(pL(b, r, o.index, e, s));
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = C(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), g.appendChild(b);
  }
  l.appendChild(g);
  const v = document.createElement("button");
  return v.type = "button", v.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), v.textContent = C("EIDOLON.TileCriteria.AddRule", "Add Rule"), v.disabled = !r.criteriaDefinitions.length, v.addEventListener("click", () => {
    JC(e, o.index), s();
  }), l.appendChild(v), l;
}
a(bL, "buildRuleEditorContent");
function vL(e, t, { renderEditor: n } = {}) {
  var h, m, g, p;
  const i = Fp(e);
  if (!i) return;
  const r = ps.get(i);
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
  ps.set(i, o);
  const s = /* @__PURE__ */ a(() => {
    ps.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ a(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      bL(o.controller, o.fileIndex, {
        renderEditor: o.renderEditor,
        onRefresh: l
      })
    );
  }, "refreshDialog");
  o.refresh = l;
  const c = C("EIDOLON.TileCriteria.EditorTitle", "Edit Tile Criteria Rules"), u = '<div class="eidolon-tile-criteria-editor-host"></div>', d = C("EIDOLON.TileCriteria.CloseEditor", "Close"), f = (p = (g = (m = globalThis.foundry) == null ? void 0 : m.applications) == null ? void 0 : g.api) == null ? void 0 : p.DialogV2;
  if (typeof (f == null ? void 0 : f.wait) == "function") {
    f.wait({
      window: { title: c },
      content: u,
      buttons: [{ action: "close", label: d, default: !0 }],
      render: /* @__PURE__ */ a((...v) => {
        var E;
        const b = yL(v), S = (E = b == null ? void 0 : b.querySelector) == null ? void 0 : E.call(b, ".eidolon-tile-criteria-editor-host");
        S instanceof HTMLElement && (o.host = S, l());
      }, "render"),
      close: s,
      rejectClose: !1
    }).catch((v) => {
      hL.warn("Rule editor dialog failed.", { error: v }), s();
    });
    return;
  }
  s();
}
a(vL, "openTileCriteriaRuleEditorDialog");
function Xf(e) {
  var i;
  const t = Fp(e);
  if (!t) return;
  const n = ps.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
a(Xf, "refreshOpenTileCriteriaRuleEditor");
function Dp(e, t, n, i, r, o) {
  const s = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of s) {
    const u = DC(c, e.folders.get(c));
    r.appendChild(EL(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(SL(l, t, n, i, o));
}
a(Dp, "renderTileCriteriaTreeNode");
function EL(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const s = document.createElement("div");
  s.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), s.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, s.appendChild(c), o.appendChild(s);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, Dp(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
a(EL, "renderFolderNode");
function SL(e, t, n, i, r) {
  const o = document.createElement("li"), s = document.createElement("ul");
  s.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    s.appendChild(TL(l, t, n, i, r));
  return o.appendChild(s), o;
}
a(SL, "renderFileList");
function TL(e, t, n, i, r) {
  const o = e.entry, s = dL(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), s.conflictMode === "error" ? c.classList.add("has-conflict") : s.conflictMode === "warning" && c.classList.add("has-warning"), c.title = s.tooltip, s.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    zC(n, o.index), r(), vL(n, o.index, { renderEditor: r });
  }), wL(c, s), l.appendChild(c), l;
}
a(TL, "renderFileItem");
function wL(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const s = Qf(t.indexBadge, "meta");
  s.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(s), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(Qf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
a(wL, "appendFileRowContent");
function Qf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
a(Qf, "createTileCriteriaBadge");
function CL(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const s = aL(e, n);
  eL(t, s);
  const l = cL(e, s), c = uL(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const E of l) {
    const T = document.createElement("button");
    T.type = "button", T.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), T.dataset.mode = E.mode, T.textContent = E.label, T.disabled = !E.isApplicable, E.isApplicable || (T.dataset.tooltip = E.tooltip, T.title = E.tooltip), E.isActive ? (T.classList.add("is-active"), T.setAttribute("aria-pressed", "true")) : T.setAttribute("aria-pressed", "false"), T.addEventListener("click", () => {
      ZC(t, E.mode) && (r == null || r());
    }), d.appendChild(T);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = C("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (E) => {
    E.stopPropagation(), E.key === "Enter" && E.preventDefault();
  }), h.addEventListener("keyup", (E) => {
    E.stopPropagation();
  }), h.addEventListener("change", (E) => {
    E.stopPropagation();
  }), h.addEventListener("input", (E) => {
    E.stopPropagation();
    const T = h.selectionStart ?? h.value.length, I = h.selectionEnd ?? T;
    tL(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const w = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (w instanceof HTMLInputElement) {
        w.focus();
        try {
          w.setSelectionRange(T, I);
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
    var E;
    (E = i.onSave) == null || E.call(i);
  }), m.appendChild(g);
  const v = document.createElement("button");
  v.type = "button";
  const b = C("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (v.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), v.dataset.tooltip = b, v.setAttribute("aria-label", b), v.title = b, v.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', v.addEventListener("click", () => {
    var E;
    (E = i.onClear) == null || E.call(i);
  }), m.appendChild(v), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const E = document.createElement("p");
    E.classList.add("notes", "eidolon-tile-criteria__filter-error"), E.textContent = `${C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(E);
  }
  const S = document.createElement("div");
  if (S.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const E = document.createElement("ul");
      E.classList.add("eidolon-tile-criteria__tree"), Dp(FC(c.entries), e, t, n, E, r), S.appendChild(E);
    } else {
      const E = document.createElement("p");
      E.classList.add("notes"), E.textContent = C("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), S.appendChild(E);
    }
  else {
    const E = document.createElement("p");
    E.classList.add("notes"), E.textContent = C("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), S.appendChild(E);
  }
  return o.appendChild(S), o;
}
a(CL, "renderTileCriteriaTreePanel");
function ys(e) {
  const { section: t, state: n } = e, i = Np(n);
  VC(e), t.replaceChildren();
  const r = /* @__PURE__ */ a(async () => {
    const c = await nL(e);
    ys(e), c && Xf(e);
  }, "handleSave"), o = /* @__PURE__ */ a(async () => {
    const c = await iL(e);
    ys(e), c && Xf(e);
  }, "handleClear");
  t.appendChild(
    CL(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ a(() => ys(e), "renderEditor")
    })
  );
  const s = fL(i);
  if (s) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = s.mode, u.textContent = s.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = s.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = mL(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
a(ys, "renderTileCriteriaEditor");
function LL(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = GC({
    app: t,
    tile: e,
    section: n
  });
  return ys(i), i;
}
a(LL, "createTileCriteriaEditor");
const Ps = "eidolon-tile-criteria", IL = "fa-solid fa-sliders", AL = "monks-active-tiles", kL = P("criteria-engine.tile-config-controls");
function OL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
a(OL, "getTileDocument");
function ML(e, t) {
  return id(
    e,
    t,
    Ps,
    C("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    IL
  );
}
a(ML, "ensureTileCriteriaTab");
function NL(e, t) {
  var i;
  return [
    he(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    he(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
a(NL, "resolveTileConfigRoot");
function _L() {
  var e;
  return ((e = game.modules.get(AL)) == null ? void 0 : e.active) === !0;
}
a(_L, "isMattActive");
function xL(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${Ps}']`).forEach((t) => t.remove());
}
a(xL, "removeInjectedTileCriteria");
function $L() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, l, c;
    const n = NL(e, t);
    if (!n) return;
    const i = OL(e);
    if (!i || (xL(n), !_L()))
      return;
    if (!Uo()) {
      (s = n.querySelector(`.item[data-tab='${Ps}']`)) == null || s.remove(), (l = n.querySelector(`.tab[data-tab='${Ps}']`)) == null || l.remove();
      return;
    }
    const r = LL(i, e), o = ML(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    kL.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
a($L, "registerTileCriteriaConfigControls");
const Rp = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], PL = /* @__PURE__ */ new Set([
  ...Rp,
  "Checked",
  "Unchecked",
  "Individual",
  "All"
]);
function FL(e = ((n) => (n = ((t) => (t = globalThis.game) == null ? void 0 : t.scenes)()) == null ? void 0 : n.viewed)()) {
  if (!(e != null && e.id) || !globalThis.Tagger) return [];
  const i = { sceneId: e.id }, r = Tagger.getByTag(Rp, i) ?? [], o = new Set([
    ...Tagger.getByTag("Disable Automation", i) ?? [],
    ...Tagger.getByTag("Settings", i) ?? []
  ].map((c) => c.id ?? c._id)), s = new Set(Array.from(e.lights ?? [], (c) => c.id ?? c._id)), l = /* @__PURE__ */ new Set();
  for (const c of r) {
    if (c.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const u = Tagger.getTags(c) ?? [], d = u.filter((h) => !PL.has(h));
    if (!d.length && !u.includes("All")) continue;
    const f = d.length ? Tagger.getByTag(d, i) ?? [] : e.lights ?? [];
    for (const h of f) {
      const m = h.id ?? h._id;
      s.has(m) && !o.has(m) && l.add(m);
    }
  }
  return Array.from(l);
}
a(FL, "buildLightControlsMap");
function DL() {
  Gg(FL);
}
a(DL, "registerCheckboxLightProvider");
const Hp = P("criteria"), RL = le("criteria-engine", { logger: Hp });
function HL(e) {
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
a(HL, "toList");
function BL(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
a(BL, "hasTool");
function qL(e, t) {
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
a(qL, "addTool");
function UL() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = HL(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (BL(n, "eidolonCriteriaSwitcher") || qL(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Xa(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ a(() => Mc(), "onClick")
    }));
  });
}
a(UL, "registerSceneControlButton");
function Ir(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
a(Ir, "hasOwnPath");
function jL() {
  const e = /* @__PURE__ */ a((i, r = null) => {
    i && hw(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ a((i, r = null) => {
    i && jw(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Ir(r, `flags.${X}.tileCriteria`) || Ir(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ a((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const s = Ir(o, `flags.${X}.presets`), l = i === "AmbientLight" && Ir(o, `flags.${X}.lightCriteria`), c = i === "Wall" && Ir(o, `flags.${X}.wallCriteria`);
      !s && !l && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
a(jL, "registerCriteriaCacheInvalidationHooks");
function WL() {
  return RL.run(() => {
    Yw(), DL(), UL(), $L(), jL(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ a(() => {
          var n, i, r;
          return Xa(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (Mc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = rl();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...hC,
        openCriteriaSwitcher: Lp,
        closeCriteriaSwitcher: Ip,
        toggleCriteriaSwitcher: Mc
      }, Hp.info("Criteria engine API registered."));
    });
  });
}
a(WL, "registerCriteriaEngineHooks");
WL();
function Bp(e, t) {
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
a(Bp, "getPersistedEmbeddedDocument");
const zo = "__eidolon_default__";
function qp(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
a(qp, "buildCriteriaCategoryNameLookup");
function Up(e, t, n = [], {
  unnamedMappingLabel: i = "Unnamed Mapping",
  unnamedCategoryLabel: r = "Unnamed Category"
} = {}) {
  if (!e || typeof e != "object")
    return i;
  if (typeof e.label == "string" && e.label.trim())
    return e.label.trim();
  const o = e.categories ?? {}, s = [], l = /* @__PURE__ */ new Set();
  for (const u of n)
    !u || l.has(u) || (s.push(u), l.add(u));
  for (const u of Object.keys(o).sort((d, f) => d.localeCompare(f)))
    l.has(u) || (s.push(u), l.add(u));
  const c = s.map((u) => {
    var m;
    const d = o == null ? void 0 : o[u];
    if (typeof d != "string" || !d.trim()) return null;
    const f = d.trim();
    return `${((m = t == null ? void 0 : t.get) == null ? void 0 : m.call(t, u)) ?? r}=${f}`;
  }).filter(Boolean);
  return c.length > 0 ? c.join(" | ") : i;
}
a(Up, "formatCriteriaMappingOptionLabel");
function VL(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && jp(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [l, c] of r)
      if ((s == null ? void 0 : s[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
a(VL, "filterCriteriaMappingsByCriteria");
function jp(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
a(jp, "isCriteriaMappingStaleForScene");
function Fs(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = Ei(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
a(Fs, "findCriteriaMappingIdByCategories");
function Tn(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
a(Tn, "getCriteriaMappingById");
function Pc(e, { baseSelectValue: t = zo } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = Fs(e, n.categories);
    if (i) return i;
  }
  return "";
}
a(Pc, "resolveInitialCriteriaMappingSelection");
function GL(e, t, {
  baseSelectValue: n = zo,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), s = r && r !== n ? !!Tn(e, r) : !1, l = !r || (r === n ? !o : !s);
  let c = !0;
  r === n ? c = i ? !1 : !o : r && (c = !s);
  const u = !r || r === n || !s, d = !r || r === n || !s;
  return {
    selectedValue: r,
    hasBase: o,
    mappingExists: s,
    applyDisabled: l,
    updateDisabled: c,
    editCriteriaDisabled: u,
    removeDisabled: d,
    hasEnabledAction: !c || !u || !d
  };
}
a(GL, "buildCriteriaMappingSwitcherState");
const zL = P("criteria-engine.mapping-selection");
async function Wp({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = zo,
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
    const s = Tn(t, n);
    return s ? await i(e, {
      mappingId: s.id,
      categories: s.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (s) {
    return zL.warn("Failed to persist mapping selection.", { warningMessage: o, error: s }), null;
  }
}
a(Wp, "persistCriteriaMappingSelection");
const Sr = "__eidolon_default__";
function KL({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = Sr
}) {
  let i = t, r = Pc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ a(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ a((E) => (r = E ?? "", s()), "selectMapping"), c = /* @__PURE__ */ a(() => (o = null, s()), "beginCreate"), u = /* @__PURE__ */ a((E = r) => {
    if (!E || E === n) return null;
    const T = Tn(i, E);
    return T ? (o = T.id, r = T.id, T) : null;
  }, "beginEdit"), d = /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"), f = /* @__PURE__ */ a(async (E) => (i = await Hf(e, E), r = n, o = null, s()), "setBase"), h = /* @__PURE__ */ a((E) => {
    if (!o) return null;
    const T = Fs(i, E);
    return T && T !== o ? T : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ a(async ({ categories: E, config: T, replaceExisting: I = !1 }) => (i = o ? await Ow(e, o, E, T, {
    replaceExisting: I
  }) : await Bf(e, E, T, {}), r = Fs(i, E) ?? o ?? "", o = null, s()), "saveMapping"), g = /* @__PURE__ */ a(() => Tn(i, r), "getSelectedMapping");
  return {
    snapshot: s,
    selectMapping: l,
    beginCreate: c,
    beginEdit: u,
    cancelEdit: d,
    setBase: f,
    findConflictForCategories: h,
    saveMapping: m,
    getSelectedMapping: g,
    getSelectedConfig: /* @__PURE__ */ a(() => {
      var E;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((E = g()) == null ? void 0 : E.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const E = await Wp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: Nw,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return E && (i = E), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (E) => {
      if (r === n)
        i = await Hf(e, E);
      else if (r) {
        const T = g();
        if (!T) return s();
        i = await Bf(e, T.categories, E, {
          label: T.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await Mw(e, r), r = "", o = null), s()), "removeSelected")
  };
}
a(KL, "createAmbientLightCriteriaPanelController");
function Ds(e, t) {
  var c, u, d;
  const n = t ?? XL(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = pi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? pg(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (YL(r, s), JL(r, s));
  const l = pi(s);
  return $("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
a(Ds, "captureAmbientLightFormConfig");
async function Zf(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && ($("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
a(Zf, "applyFormlessProperties");
function YL(e, t) {
  e.querySelectorAll("color-picker[name]").forEach((n) => {
    var c, u;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = typeof n.value == "string" ? n.value : "", o = ((c = n.ui) == null ? void 0 : c.input) ?? ((u = n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]')), s = (o == null ? void 0 : o.value) ?? "", l = r || s;
    typeof l != "string" || !l || (foundry.utils.setProperty(t, i, l), $("LightCriteria | Captured color-picker value", {
      path: i,
      pickerValue: r,
      swatchValue: s,
      chosenValue: l
    }));
  }), e.querySelectorAll("range-picker[name]").forEach((n) => {
    var h, m;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = n.value !== void 0 && n.value !== null ? String(n.value) : "", o = (h = n.querySelector) == null ? void 0 : h.call(n, 'input[type="range"]'), s = (m = n.querySelector) == null ? void 0 : m.call(n, 'input[type="number"]'), l = o instanceof HTMLInputElement ? o.value : "", c = s instanceof HTMLInputElement ? s.value : "", u = r || c || l;
    if (typeof u != "string" || !u.length) return;
    const d = Number(u), f = Number.isFinite(d) ? d : u;
    foundry.utils.setProperty(t, i, f), $("LightCriteria | Captured range-picker value", {
      path: i,
      elementValue: r,
      numberValue: c,
      rangeValue: l,
      chosenValue: f
    });
  });
}
a(YL, "captureCustomPickerValues");
function JL(e, t) {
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
a(JL, "capturePlainControlValues");
function XL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(XL, "getAmbientLightDocument$1");
const QL = P("light-criteria.form-fields");
function Rs(e, t, n) {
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
      for (const l of s)
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? eI(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? tI(l, o) : l instanceof HTMLInputElement ? ZL(l, o) : l instanceof HTMLSelectElement ? nI(l, o) : l instanceof HTMLTextAreaElement && iI(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
a(Rs, "applyConfigToForm");
function em(e, t = {}) {
  var s, l, c, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((s = n == null ? void 0 : n.ui) == null ? void 0 : s.text) ?? ((l = n == null ? void 0 : n.querySelector) == null ? void 0 : l.call(n, 'input[type="text"]')), o = ((c = n == null ? void 0 : n.ui) == null ? void 0 : c.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  $("LightCriteria | Color state after apply", {
    ...t,
    pickerValue: i,
    textValue: (r == null ? void 0 : r.value) ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
a(em, "logAppliedColorState");
function ZL(e, t) {
  const n = e.type;
  if (n === "checkbox") {
    const o = !!t;
    e.checked !== o && (e.checked = o, mt(e));
    return;
  }
  if (n === "radio") {
    const o = t == null ? "" : String(t), s = e.value === o;
    e.checked !== s && (e.checked = s, s && mt(e));
    return;
  }
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, r = !0), r && mt(e);
}
a(ZL, "applyValueToInput");
function eI(e, t) {
  var s, l, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (s = e.ui) != null && s.setValue && e.ui.setValue(n), i = !0);
  const r = ((l = e.ui) == null ? void 0 : l.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, mt(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, mt(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), $("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && mt(e);
}
a(eI, "applyValueToColorPicker");
function tI(e, t) {
  var c, u;
  const n = t == null ? "" : String(t), i = Number(n), r = Number.isFinite(i) ? i : n;
  let o = !1;
  e.value !== void 0 && e.value !== r && (e.value = r, o = !0), e.getAttribute("value") !== n && (e.setAttribute("value", n), o = !0);
  const s = (c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="range"]');
  s instanceof HTMLInputElement && s.value !== n && (s.value = n, mt(s));
  const l = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="number"]');
  if (l instanceof HTMLInputElement && l.value !== n && (l.value = n, mt(l)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (d) {
      QL.error("Range picker commit failed.", d);
    }
  $("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (s == null ? void 0 : s.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && mt(e);
}
a(tI, "applyValueToRangePicker");
function nI(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(nI, "applyValueToSelect");
function iI(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(iI, "applyValueToTextarea");
function mt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(mt, "triggerInputChange");
function rI(e, {
  classBase: t,
  unnamedCategoryLabel: n,
  placeholderLabel: i
}) {
  var o, s;
  const r = document.createElement("div");
  r.classList.add(`${t}__category-list`);
  for (const l of e ?? []) {
    const c = document.createElement("label");
    c.classList.add(`${t}__category`);
    const u = document.createElement("span");
    u.classList.add(`${t}__category-name`), u.textContent = (s = (o = l.name) == null ? void 0 : o.trim) != null && s.call(o) ? l.name.trim() : n, c.appendChild(u);
    const d = document.createElement("select");
    d.dataset.categoryId = l.id, d.classList.add(`${t}__category-select`);
    const f = document.createElement("option");
    f.value = "", f.textContent = i, d.appendChild(f);
    for (const h of l.values ?? []) {
      const m = document.createElement("option");
      m.value = h, m.textContent = h, d.appendChild(m);
    }
    c.appendChild(d), r.appendChild(c);
  }
  return r;
}
a(rI, "createCriteriaCategorySelectionList");
function Vp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
a(Vp, "readCriteriaCategorySelections");
function od(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(od, "resetCriteriaCategorySelections");
function Gp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
a(Gp, "setCriteriaCategorySelections");
const tm = P("common.manager-dialog");
function zp({
  app: e,
  homeContainer: t,
  registry: n,
  fieldset: i,
  action: r,
  tooltip: o,
  iconClass: s,
  title: l,
  closeLabel: c,
  fallbackWarning: u,
  hostClass: d = "eidolon-light-criteria-manager-host",
  onBeforeAttach: f = null
}) {
  const h = lI(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = oI(m, { action: r, tooltip: o, iconClass: s });
    const p = sI(m);
    p ? p.before(g) : m.append(g);
  }
  g.onclick = (p) => {
    p.preventDefault(), p.stopPropagation(), sd({
      app: e,
      registry: n,
      fieldset: i,
      title: l,
      closeLabel: c,
      fallbackWarning: u,
      hostClass: d,
      onBeforeAttach: f
    });
  };
}
a(zp, "ensureManagerHeaderButton");
function sd({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: s = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var p, v, b, S, E, T, I;
  const c = (p = t == null ? void 0 : t.get) == null ? void 0 : p.call(t, e);
  if (c != null && c.rendered) {
    (v = c.bringToTop) == null || v.call(c);
    return;
  }
  const u = /* @__PURE__ */ a((...w) => {
    var M;
    const L = aI(w), k = (M = L == null ? void 0 : L.querySelector) == null ? void 0 : M.call(L, `.${s}`);
    k instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, k.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ a(() => {
    var w;
    n.remove(), n.hidden = !0, (w = t == null ? void 0 : t.delete) == null || w.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${s}"></div>`, h = (E = (S = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : S.api) == null ? void 0 : E.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let w = !1;
      const L = /* @__PURE__ */ a(() => {
        w || (w = !0, d());
      }, "closeOnce");
      (T = t == null ? void 0 : t.set) == null || T.call(t, e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ a(() => {
        }, "bringToTop")
      }), h.wait({
        window: { title: i },
        content: f,
        buttons: [{ action: "close", label: r, default: !0 }],
        render: /* @__PURE__ */ a((...k) => u(...k), "render"),
        close: L,
        rejectClose: !1
      }).catch((k) => {
        tm.warn(o, { error: k }), L();
      });
      return;
    } catch (w) {
      tm.warn(o, { error: w }), d();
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
      render: /* @__PURE__ */ a((...w) => u(...w), "render"),
      close: d
    },
    {
      width: 640,
      resizable: !0
    }
  );
  (I = t == null ? void 0 : t.set) == null || I.call(t, e, g), g.render(!0);
}
a(sd, "openManagerDialog");
function oI(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
a(oI, "createHeaderActionControl");
function sI(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
a(sI, "findHeaderInsertAnchor");
function aI(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(aI, "findDialogRoot");
function lI(e, t) {
  var i;
  const n = he(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
a(lI, "resolveApplicationRoot");
const Kp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function cI({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  zp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: C("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Kp,
    onBeforeAttach: Yp
  });
}
a(cI, "ensureAmbientLightCriteriaManagerHeaderButton");
function uI({ app: e, fieldset: t, registry: n }) {
  sd({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Kp,
    onBeforeAttach: Yp
  });
}
a(uI, "openAmbientLightCriteriaManagerDialog");
function Yp(e) {
  if (!(e instanceof HTMLElement) || e.dataset.managerLayout === "true") return;
  e.dataset.managerLayout = "true", e.classList.add("is-manager");
  const t = e.querySelector("legend"), n = e.querySelector("p.notes:not(.eidolon-light-criteria__status)"), i = e.querySelector(".eidolon-light-criteria__controls"), r = e.querySelector(".eidolon-light-criteria__status"), o = e.querySelector(".eidolon-light-criteria__creation"), s = Array.from(e.querySelectorAll(".eidolon-light-criteria__warning")), l = document.createElement("div");
  l.classList.add("eidolon-light-criteria-manager");
  const c = document.createElement("section");
  c.classList.add("eidolon-light-criteria-manager__section", "is-top"), l.appendChild(c);
  const u = document.createElement("section");
  u.classList.add("eidolon-light-criteria-manager__section", "is-bottom"), l.appendChild(u);
  const d = document.createElement("div");
  if (d.classList.add("eidolon-light-criteria-manager__header"), d.textContent = C("EIDOLON.LightCriteria.ManagerHeader", "Base State"), c.appendChild(d), r && c.appendChild(r), i && c.appendChild(i), s.length) {
    const h = document.createElement("div");
    h.classList.add("eidolon-light-criteria-manager__warnings");
    for (const m of s) h.appendChild(m);
    c.appendChild(h);
  }
  const f = document.createElement("div");
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = C("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), ad(e, o);
}
a(Yp, "applyAmbientLightCriteriaManagerLayout");
function ad(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
a(ad, "syncAmbientLightCriteriaManagerSectionVisibility");
function nm({
  app: e,
  fieldset: t,
  createButton: n,
  creationSection: i,
  categoryList: r,
  form: o,
  persistedLight: s,
  stateEntry: l,
  mode: c,
  mapping: u,
  preloadConfig: d
}) {
  l && (l.restoreConfig = Ds(e, s), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Rs(e, o, d), c === "retarget" && (u != null && u.categories) ? Gp(r, u.categories) : od(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? C(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? C("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), ad(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
a(nm, "openAmbientLightCriteriaMappingEditor");
function Hs({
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
  o instanceof HTMLButtonElement && (o.textContent = C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), ad(e, t), requestAnimationFrame(() => {
    var s, l;
    (l = (s = i == null ? void 0 : i.app) == null ? void 0 : s.setPosition) == null || l.call(s, { height: "auto" });
  });
}
a(Hs, "hideAmbientLightCriteriaMappingEditor");
function Jp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const s = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = s ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
a(Jp, "updateCriteriaMappingStatus");
function dI(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), s = o && n;
  e.disabled = !s, e.title = s ? "" : o ? r : i;
}
a(dI, "updateCriteriaMappingCreateButtonState");
function Xp(e, {
  categories: t,
  categoriesWithValues: n,
  className: i,
  noCategoriesText: r,
  noValuesText: o
}) {
  if (!(e instanceof HTMLElement)) return null;
  let s = null;
  if (!Array.isArray(t) || t.length === 0 ? s = r : (!Array.isArray(n) || n.length === 0) && (s = o), !s) return null;
  const l = document.createElement("p");
  return l.classList.add("notification", "warning", i), l.textContent = s, e.appendChild(l), l;
}
a(Xp, "appendCriteriaMappingAvailabilityWarning");
function Qp(e, {
  classBase: t,
  description: n,
  unnamedCategoryLabel: i,
  categoryPlaceholderLabel: r,
  saveLabel: o,
  cancelLabel: s,
  includeSectionDataset: l = !1,
  saveAction: c = null,
  cancelAction: u = null
}) {
  const d = document.createElement("div");
  d.classList.add(`${t}__creation`), d.hidden = !0, l && (d.dataset.section = "creation");
  const f = document.createElement("p");
  f.classList.add("notes"), f.textContent = n, d.appendChild(f);
  const h = rI(e, {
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
a(Qp, "createCriteriaMappingCreationSection");
function fI(e, {
  classBase: t,
  headingLabel: n,
  unnamedCategoryLabel: i,
  anyLabel: r,
  clearLabel: o
}) {
  var g, p;
  const s = document.createElement("details");
  s.classList.add(`${t}__filter-details`);
  const l = document.createElement("summary");
  l.classList.add(`${t}__filter-summary`);
  const c = document.createElement("span");
  c.classList.add(`${t}__filter-summary-label`), c.textContent = n, l.appendChild(c);
  const u = document.createElement("span");
  u.classList.add(`${t}__filter-meta`), l.appendChild(u), s.appendChild(l);
  const d = document.createElement("div");
  d.classList.add(`${t}__filter-panel`);
  const f = document.createElement("div");
  f.classList.add(`${t}__filter-grid`);
  for (const v of e ?? []) {
    const b = document.createElement("label");
    b.classList.add(`${t}__filter`);
    const S = document.createElement("span");
    S.classList.add(`${t}__filter-name`), S.textContent = (p = (g = v.name) == null ? void 0 : g.trim) != null && p.call(g) ? v.name.trim() : i, b.appendChild(S);
    const E = document.createElement("select");
    E.dataset.filterCategoryId = v.id, E.classList.add(`${t}__filter-select`);
    const T = document.createElement("option");
    T.value = "", T.textContent = r, E.appendChild(T);
    for (const I of v.values ?? []) {
      const w = document.createElement("option");
      w.value = I, w.textContent = I, E.appendChild(w);
    }
    b.appendChild(E), f.appendChild(b);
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
a(fI, "createCriteriaMappingFilterControls");
function mI(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
a(mI, "readCriteriaMappingFilterSelections");
function hI(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(hI, "resetCriteriaMappingFilterSelections");
function gI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
a(gI, "updateCriteriaMappingFilterMeta");
function qr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
a(qr, "addClassNames");
function Zp({
  fieldsetClasses: e,
  legendText: t,
  descriptionText: n,
  controlsClassName: i,
  buttonClassName: r,
  statusClassNames: o,
  setBaseButton: s = {},
  createButton: l = {}
}) {
  const c = document.createElement("fieldset");
  qr(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = im({
    classNames: r,
    ...s
  });
  f.appendChild(h);
  const m = im({
    classNames: r,
    ...l
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return qr(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
a(Zp, "createCriteriaMappingPanelShell");
function ey({
  selectId: e,
  regionClasses: t,
  switcherClassName: n,
  switcherLabelClassName: i,
  switcherControlsClassName: r,
  selectClassName: o,
  buttonClassName: s,
  menuClassName: l,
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
  applyAction: S = null,
  menuAction: E = null,
  menuItems: T = []
}) {
  const I = document.createElement("div");
  qr(I, t);
  const w = document.createElement("div");
  w.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, w.appendChild(L), (v == null ? void 0 : v.nodeType) === 1 && w.appendChild(v);
  const k = document.createElement("div");
  k.classList.add(r), w.appendChild(k);
  const M = document.createElement("select");
  M.id = e, M.classList.add(o), b && (M.dataset.action = b), k.appendChild(M);
  const x = document.createElement("button");
  x.type = "button", S && (x.dataset.action = S), x.classList.add(s, "secondary"), x.textContent = m, k.appendChild(x);
  const { actionsMenu: F, actionsSummary: D, buttons: j } = pI({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: p,
    menuAction: E,
    menuItems: T
  });
  k.appendChild(F), I.appendChild(w);
  const R = document.createElement("p");
  return qr(R, f), R.textContent = g, I.appendChild(R), {
    switcherRegion: I,
    switcher: w,
    switcherEmptyState: R,
    switcherControls: k,
    mappingSelect: M,
    applyButton: x,
    actionsMenu: F,
    actionsSummary: D,
    menuButtons: j
  };
}
a(ey, "createCriteriaMappingSwitcherPanel");
function im({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), qr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
a(im, "createPanelButton");
function pI({
  menuClassName: e,
  menuToggleClassName: t,
  menuListClassName: n,
  menuItemClassName: i,
  moreActionsLabel: r,
  menuAction: o,
  menuItems: s
}) {
  const l = document.createElement("details");
  l.classList.add(e), o && (l.dataset.action = o);
  const c = document.createElement("summary");
  c.classList.add(t), c.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>', c.setAttribute("aria-label", r), c.dataset.tooltip = r, l.appendChild(c);
  const u = document.createElement("div");
  u.classList.add(n), l.appendChild(u);
  const d = {};
  for (const f of s) {
    const h = document.createElement("button");
    h.type = "button", f.action && (h.dataset.action = f.action), h.classList.add(i), f.danger && h.classList.add("danger"), h.textContent = f.label, u.appendChild(h), f.key && (d[f.key] = h);
  }
  return { actionsMenu: l, actionsSummary: c, menuList: u, buttons: d };
}
a(pI, "createCriteriaMappingActionsMenu");
function yI({
  app: e,
  ambientLight: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: s,
    statusLine: l
  } = Zp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = bI(i), d = vI(c, u.filterDetails);
  Xp(r, {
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
  const f = EI(i);
  return r.appendChild(f.creationSection), {
    fieldset: r,
    ...d,
    makeDefaultButton: o,
    createButton: s,
    statusLine: l,
    ...u,
    ...f
  };
}
a(yI, "createAmbientLightCriteriaPanelElements");
function bI(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = fI(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: C("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: C("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: C("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
a(bI, "createAmbientLightCriteriaFilterControls");
function vI(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: s,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = ey({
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
    actionsMenu: l,
    actionsSummary: c,
    updateMappingButton: u.update,
    editCriteriaButton: u.editCriteria,
    removeMappingButton: u.remove
  };
}
a(vI, "createAmbientLightCriteriaSwitcherPanel");
function EI(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = Qp(e, {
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
a(EI, "createAmbientLightCriteriaCreationSection");
async function ty({ title: e, content: t, defaultYes: n = !1 }) {
  var o, s, l;
  const i = (l = (s = (o = globalThis.foundry) == null ? void 0 : o.applications) == null ? void 0 : s.api) == null ? void 0 : l.DialogV2;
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
    yes: /* @__PURE__ */ a(() => !0, "yes"),
    no: /* @__PURE__ */ a(() => !1, "no"),
    defaultYes: n
  });
}
a(ty, "confirmDialog");
function ny(e, t, n, i, {
  baseSelectValue: r = zo,
  categoryOrder: o = [],
  mappings: s = null,
  placeholderLabel: l = "Select a mapping",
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
  const S = document.createElement("option");
  S.value = "", S.textContent = l, S.disabled = p, e.appendChild(S);
  const E = document.createElement("option");
  E.value = r, E.textContent = c, E.disabled = !p, e.appendChild(E), v.slice().sort((L, k) => {
    var F, D;
    const M = Nl(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), x = Nl(k, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return M.localeCompare(x, ((D = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : D.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((L) => {
    if (!(L != null && L.id)) return;
    const k = document.createElement("option");
    k.value = L.id;
    const M = Nl(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(L) ? (k.textContent = `${m}${M}`, k.style.fontStyle = "italic", k.dataset.stale = "true") : k.textContent = M, e.appendChild(k);
  });
  const T = new Set(
    Array.from(e.options).filter((L) => !L.disabled).map((L) => L.value)
  ), I = p && b === "" ? "" : b, w = g || (f && T.has(I) ? I : "");
  w && T.has(w) ? e.value = w : p ? e.value = r : e.value = "";
}
a(ny, "populateCriteriaMappingSelector");
function Nl(e, t, n, i) {
  return Up(e, t, n, i);
}
a(Nl, "formatMappingLabel");
function iy({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s,
  baseSelectValue: l = zo,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = GL(s, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
a(iy, "syncCriteriaMappingSwitcherControls");
function ry({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
a(ry, "syncCriteriaMappingActiveVisibility");
const oy = Sr;
async function SI() {
  return ty({
    title: C("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
a(SI, "confirmAmbientLightCriteriaConflict");
async function TI() {
  return ty({
    title: C("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
a(TI, "confirmAmbientLightCriteriaMappingRemoval");
function Fc(e, t) {
  Jp(e, t, {
    baseReadyLabel: C("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: C(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: C("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
a(Fc, "updateAmbientLightCriteriaStatusLine");
function wI(e, { state: t, hasCategories: n }) {
  dI(e, {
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
a(wI, "updateAmbientLightCriteriaCreateButtonState");
function CI({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  iy({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: oy,
    allowBaseUpdateWithoutBase: !0
  });
}
a(CI, "syncAmbientLightCriteriaMappingSwitcherState");
function LI(e) {
  return qp(e, {
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(LI, "buildAmbientLightCriteriaCategoryNameLookup");
function II(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  gI(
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
a(II, "updateAmbientLightCriteriaMappingFilterMeta");
function AI(e, t, n, i, r = {}) {
  ny(e, t, n, i, {
    baseSelectValue: oy,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: C("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ a((o) => jp(o, n), "isStaleMapping")
  });
}
a(AI, "populateAmbientLightCriteriaMappingSelector");
function Dc(e, t, n = []) {
  return Up(e, t, n, {
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(Dc, "formatAmbientLightCriteriaMappingOptionLabel");
function Rc({ switcher: e, emptyState: t, state: n }) {
  ry({ switcher: e, emptyState: t, state: n });
}
a(Rc, "syncAmbientLightCriteriaActiveMappingVisibility");
const _l = Sr;
function kI({
  app: e,
  form: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: s,
  stateEntry: l,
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
  } = r, S = /* @__PURE__ */ a(async () => {
    var w, L, k, M, x, F, D, j, R, W, G, q, B, ce, Z;
    const E = p.value ?? "";
    if (!E) {
      (L = (w = ui.notifications) == null ? void 0 : w.warn) == null || L.call(
        w,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(l.selectedMapping);
      return;
    }
    if (E === _l) {
      const ue = c();
      if (!(ue != null && ue.base)) {
        (M = (k = ui.notifications) == null ? void 0 : k.warn) == null || M.call(
          k,
          C(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      Hs({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Rs(e, t, ue.base), await Zf(n, ue.base), i.selectMapping(_l), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), em(t, {
        mappingId: _l,
        color: ((D = (F = (x = c()) == null ? void 0 : x.base) == null ? void 0 : F.config) == null ? void 0 : D.color) ?? null
      }), (R = (j = ui.notifications) == null ? void 0 : j.info) == null || R.call(
        j,
        C(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), h();
      return;
    }
    i.selectMapping(E);
    const T = i.getSelectedMapping();
    if (!T) {
      (G = (W = ui.notifications) == null ? void 0 : W.warn) == null || G.call(
        W,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), l.selectedMapping = "", f(l.selectedMapping);
      return;
    }
    Hs({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Rs(e, t, T.config), await Zf(n, T.config), i.selectMapping(T.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), em(t, {
      mappingId: T.id,
      color: ((B = (q = T.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const I = Dc(
      T,
      o,
      s
    );
    (Z = (ce = ui.notifications) == null ? void 0 : ce.info) == null || Z.call(
      ce,
      C(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", I)
    ), h();
  }, "applySelectedMapping");
  v.addEventListener("click", () => {
    S();
  }), p.addEventListener("keydown", (E) => {
    E.key === "Enter" && (E.preventDefault(), S());
  });
}
a(kI, "bindAmbientLightCriteriaApplyActions");
const rm = Sr, OI = P("light-criteria.editor-actions");
function MI({
  app: e,
  form: t,
  persistedLight: n,
  controller: i,
  elements: r,
  categoriesWithValues: o,
  managerDialogs: s,
  stateEntry: l,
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
    removeMappingButton: S,
    creationSection: E,
    categoryList: T,
    saveMappingButton: I,
    cancelMappingButton: w
  } = r;
  p.addEventListener("click", () => {
    var k, M, x, F;
    const L = c();
    if (!(L != null && L.base)) {
      (M = (k = ui.notifications) == null ? void 0 : k.warn) == null || M.call(
        k,
        C(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (o.length === 0) {
      (F = (x = ui.notifications) == null ? void 0 : x.warn) == null || F.call(
        x,
        C(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    i.beginCreate(), u(), nm({
      app: e,
      fieldset: h,
      createButton: p,
      creationSection: E,
      categoryList: T,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "create",
      mapping: null,
      preloadConfig: c().base
    });
  }), b.addEventListener("click", () => {
    var M, x, F, D;
    const L = l.selectedMapping;
    if (!L || L === rm) {
      (x = (M = ui.notifications) == null ? void 0 : M.warn) == null || x.call(
        M,
        C(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    i.selectMapping(L);
    const k = i.beginEdit(L);
    if (!k) {
      (D = (F = ui.notifications) == null ? void 0 : F.warn) == null || D.call(
        F,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), uI({ app: e, fieldset: h, registry: s }), nm({
      app: e,
      fieldset: h,
      createButton: p,
      creationSection: E,
      categoryList: T,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: k,
      preloadConfig: k.config
    });
  }), I.addEventListener("click", async () => {
    var k, M, x, F, D, j, R, W, G, q;
    const L = Vp(T);
    if (!L) {
      (M = (k = ui.notifications) == null ? void 0 : k.warn) == null || M.call(
        k,
        C(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    I.disabled = !0;
    try {
      const B = Ds(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ue = i.findConflictForCategories(L);
        let ie = !1;
        if (ue && (ie = await SI(), !ie)) {
          I.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: L,
          config: B,
          replaceExisting: ie
        }), u(), $("LightCriteria | Mapping criteria retargeted", {
          mappingId: Z,
          categories: L,
          replaced: ie,
          configColor: ((x = B == null ? void 0 : B.config) == null ? void 0 : x.color) ?? null
        }), (D = (F = ui.notifications) == null ? void 0 : F.info) == null || D.call(
          F,
          C(
            "EIDOLON.LightCriteria.MappingCriteriaUpdated",
            "Updated mapping criteria for the selected mapping."
          )
        );
      } else
        await i.saveMapping({
          categories: L,
          config: B
        }), u(), $("LightCriteria | Mapping saved from editor", {
          categories: L,
          configColor: ((j = B == null ? void 0 : B.config) == null ? void 0 : j.color) ?? null
        }), (W = (R = ui.notifications) == null ? void 0 : R.info) == null || W.call(
          R,
          C(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const ce = c();
      Fc(v, ce), Rc({
        switcher: m,
        emptyState: g,
        state: ce
      }), d(l.selectedMapping), Hs({ fieldset: h, creationSection: E, createButton: p, stateEntry: l }), f();
    } catch (B) {
      OI.error("Failed to persist light criteria mapping.", B, {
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
  }), w.addEventListener("click", () => {
    l != null && l.restoreConfig && Rs(e, t, l.restoreConfig), Hs({ fieldset: h, creationSection: E, createButton: p, stateEntry: l });
  }), S.addEventListener("click", async () => {
    var x, F;
    const L = l.selectedMapping;
    if (!L || L === rm || !await TI()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const M = c();
    Fc(v, M), Rc({
      switcher: m,
      emptyState: g,
      state: M
    }), d(l.selectedMapping), f(), (F = (x = ui.notifications) == null ? void 0 : x.info) == null || F.call(
      x,
      C("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
a(MI, "bindAmbientLightCriteriaEditorActions");
const om = Sr, sm = P("light-criteria.update-actions");
function NI({
  app: e,
  persistedLight: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: s,
  stateEntry: l,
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
  } = r, v = /* @__PURE__ */ a(async () => {
    var S, E, T, I, w, L, k, M, x, F, D, j, R, W, G, q, B, ce;
    const b = l.selectedMapping;
    if (!b) {
      (E = (S = ui.notifications) == null ? void 0 : S.warn) == null || E.call(
        S,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }
    p.disabled = !0;
    try {
      const Z = Ds(e, t);
      if (b === om)
        await i.updateSelected(Z), u(), $("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((T = Z == null ? void 0 : Z.config) == null ? void 0 : T.color) ?? null
        }), (w = (I = ui.notifications) == null ? void 0 : I.info) == null || w.call(
          I,
          C(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = om;
      else {
        i.selectMapping(b);
        const ue = i.getSelectedMapping();
        if (!ue) {
          (k = (L = ui.notifications) == null ? void 0 : L.warn) == null || k.call(
            L,
            C(
              "EIDOLON.LightCriteria.MappingUnavailable",
              "The selected criteria mapping is no longer available."
            )
          ), l.selectedMapping = "", f(l.selectedMapping);
          return;
        }
        await i.updateSelected(Z), u();
        const ie = c();
        $("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((M = Z == null ? void 0 : Z.config) != null && M.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((x = ie.mappings.find((Y) => (Y == null ? void 0 : Y.id) === b)) == null ? void 0 : x.config) ?? null : null
        });
        const de = Tn(ie, b), Me = Dc(de || ue, o, s);
        $("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: ue.categories,
          updatedColor: ((F = Z == null ? void 0 : Z.config) == null ? void 0 : F.color) ?? null,
          storedColor: ((j = (D = de == null ? void 0 : de.config) == null ? void 0 : D.config) == null ? void 0 : j.color) ?? ((W = (R = ue.config) == null ? void 0 : R.config) == null ? void 0 : W.color) ?? null
        }), (q = (G = ui.notifications) == null ? void 0 : G.info) == null || q.call(
          G,
          C(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", Me)
        ), l.selectedMapping = b;
      }
      d(), f(l.selectedMapping), h();
    } catch (Z) {
      sm.error("Failed to update light criteria mapping.", Z, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (ce = (B = ui.notifications) == null ? void 0 : B.error) == null || ce.call(
        B,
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
    var b, S, E, T, I;
    g.disabled = !0;
    try {
      const w = Ds(e, t);
      await i.setBase(w), u(), $("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = w == null ? void 0 : w.config) == null ? void 0 : b.color) ?? null
      }), (E = (S = ui.notifications) == null ? void 0 : S.info) == null || E.call(
        S,
        C(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (w) {
      sm.error("Failed to store base light criteria state.", w, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (I = (T = ui.notifications) == null ? void 0 : T.error) == null || I.call(
        T,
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
a(NI, "bindAmbientLightCriteriaUpdateActions");
function _I({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  controller: r,
  elements: o,
  categoriesWithValues: s,
  categoryNameLookup: l,
  categoryOrder: c,
  managerDialogs: u,
  session: d
}) {
  const { stateEntry: f } = d;
  let h = d.getCurrentState();
  const m = /* @__PURE__ */ a(() => {
    d.syncControllerSnapshot(), h = d.getCurrentState();
  }, "syncControllerSnapshot"), g = /* @__PURE__ */ a(() => {
    d.syncStatusAndControls(), h = d.getCurrentState();
  }, "syncStatusAndControls"), p = /* @__PURE__ */ a((...S) => {
    d.refreshMappingSelector(...S), h = d.getCurrentState();
  }, "refreshMappingSelector"), v = /* @__PURE__ */ a(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ a(() => h, "getCurrentState");
  kI({
    app: e,
    form: t,
    lightDocument: i,
    controller: r,
    elements: o,
    categoryNameLookup: l,
    categoryOrder: c,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    syncStatusAndControls: g,
    refreshMappingSelector: p,
    closeActionsMenu: v
  }), NI({
    app: e,
    persistedLight: n,
    lightDocument: i,
    controller: r,
    elements: o,
    categoryNameLookup: l,
    categoryOrder: c,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    syncStatusAndControls: g,
    refreshMappingSelector: p,
    closeActionsMenu: v,
    syncSwitcher: d.syncSwitcher
  }), p(f.selectedMapping), MI({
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
a(_I, "bindAmbientLightCriteriaPanelCommandActions");
function xI({
  app: e,
  controller: t,
  elements: n,
  categoriesWithValues: i,
  categoryNameLookup: r,
  categoryOrder: o
}) {
  const {
    switcher: s,
    switcherEmptyState: l,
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
    updateMappingButton: S,
    editCriteriaButton: E,
    removeMappingButton: T
  } = n;
  let { state: I } = t.snapshot();
  const w = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, L = /* @__PURE__ */ a(() => I, "getCurrentState"), k = /* @__PURE__ */ a(() => {
    v.open = !1;
  }, "closeActionsMenu"), M = /* @__PURE__ */ a(() => {
    const R = t.snapshot();
    I = R.state, w.selectedMapping = R.selectedMappingId, w.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), x = /* @__PURE__ */ a(() => {
    Fc(u, I), Rc({
      switcher: s,
      emptyState: l,
      state: I
    }), wI(c, {
      state: I,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ a(() => {
    CI({
      mappingSelect: g,
      applyMappingButton: p,
      updateMappingButton: S,
      editCriteriaButton: E,
      removeMappingButton: T,
      actionsMenu: v,
      state: I
    });
  }, "syncSwitcher"), D = /* @__PURE__ */ a((R = w.selectedMapping) => {
    const W = mI(f), G = Array.isArray(I == null ? void 0 : I.mappings) ? I.mappings : [], q = VL(G, W, r), B = Object.keys(W).length;
    w.mappingFilters = W, m.disabled = B === 0, II(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), AI(
      g,
      I,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), w.selectedMapping = g.value ?? "", t.selectMapping(w.selectedMapping), F(), v.classList.contains("is-disabled") && k();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ a(() => {
    b.addEventListener("click", (R) => {
      v.classList.contains("is-disabled") && (R.preventDefault(), k());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const W = w.selectedMapping;
        D(W), w.selectedMapping !== W && t.persistSelectedMapping().then(() => {
          M();
        });
      });
    }), m.addEventListener("click", () => {
      hI(f);
      const R = w.selectedMapping;
      D(R), d.open = !1, w.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        M();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: w.selectedMapping } = t.selectMapping(g.value ?? "")), F(), t.persistSelectedMapping().then(() => {
        M();
      });
    });
  }, "bindSelectionEvents");
  return x(), {
    stateEntry: w,
    getCurrentState: L,
    closeActionsMenu: k,
    syncControllerSnapshot: M,
    syncStatusAndControls: x,
    syncSwitcher: F,
    refreshMappingSelector: D,
    bindSelectionEvents: j
  };
}
a(xI, "createAmbientLightCriteriaPanelSession");
function $I({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  ambientLight: r,
  scene: o,
  controller: s,
  elements: l,
  categoriesWithValues: c,
  categoryNameLookup: u,
  categoryOrder: d,
  managerDialogs: f
}) {
  const h = xI({
    app: e,
    controller: s,
    elements: l,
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
  }), h.bindSelectionEvents(), _I({
    app: e,
    form: t,
    persistedLight: n,
    lightDocument: i,
    controller: s,
    elements: l,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: f,
    session: h
  });
}
a($I, "bindAmbientLightCriteriaPanelActions");
const am = /* @__PURE__ */ new WeakMap(), PI = Sr, sy = P("light-criteria.controls");
function FI() {
  Hooks.on("renderAmbientLightConfig", DI), $("LightCriteria | AmbientLightConfig controls registered");
}
a(FI, "registerAmbientLightCriteriaControls");
function DI(e, t) {
  var n;
  pr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = he(t);
    if (!i) return;
    if (!Uo()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    RI(e, i);
  } catch (i) {
    sy.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    yr();
  }
}
a(DI, "handleAmbientLightConfigRender");
function RI(e, t) {
  var Me;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Me = t == null ? void 0 : t.closest) == null ? void 0 : Me.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = HI(e);
  if (!r) return;
  const o = BI(r);
  $("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = s ? Ag(s) : [], c = l.filter(
    (Y) => Array.isArray(Y == null ? void 0 : Y.values) && Y.values.length > 0
  ), u = LI(l), d = l.map((Y) => typeof (Y == null ? void 0 : Y.id) == "string" ? Y.id : null).filter((Y) => !!Y), f = o ?? r, h = s ? Oe(s) : [];
  let m = sp(f);
  const g = xw(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, ap(f, g).catch((Y) => {
    sy.warn("Failed to persist migrated light criteria keys.", { error: Y });
  })), $("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((Y) => {
      var Lr, gf;
      return {
        id: Y.id,
        key: Y.key,
        hasColor: !!((gf = (Lr = Y.config) == null ? void 0 : Lr.config) != null && gf.color)
      };
    }) : []
  });
  const p = i.querySelector(".eidolon-light-criteria");
  p && p.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((Y) => Y.remove());
  const {
    fieldset: v,
    switcherRegion: b,
    switcher: S,
    switcherEmptyState: E,
    makeDefaultButton: T,
    createButton: I,
    statusLine: w,
    filterDetails: L,
    filterGrid: k,
    filterMeta: M,
    clearFiltersButton: x,
    mappingSelect: F,
    applyMappingButton: D,
    actionsMenu: j,
    actionsSummary: R,
    updateMappingButton: W,
    editCriteriaButton: G,
    removeMappingButton: q,
    creationSection: B,
    categoryList: ce,
    saveMappingButton: Z,
    cancelMappingButton: ue
  } = yI({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), v.hidden = !0, cI({
    app: e,
    fieldset: v,
    homeContainer: i,
    registry: am
  }), requestAnimationFrame(() => {
    var Y;
    (Y = e.setPosition) == null || Y.call(e, { height: "auto" });
  });
  const ie = o ?? r, de = KL({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: PI
  });
  $I({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: s,
    controller: de,
    elements: {
      fieldset: v,
      switcher: S,
      switcherEmptyState: E,
      makeDefaultButton: T,
      createButton: I,
      statusLine: w,
      filterDetails: L,
      filterGrid: k,
      filterMeta: M,
      clearFiltersButton: x,
      mappingSelect: F,
      applyMappingButton: D,
      actionsMenu: j,
      actionsSummary: R,
      updateMappingButton: W,
      editCriteriaButton: G,
      removeMappingButton: q,
      creationSection: B,
      categoryList: ce,
      saveMappingButton: Z,
      cancelMappingButton: ue
    },
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: am
  });
}
a(RI, "enhanceAmbientLightConfig");
function HI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(HI, "getAmbientLightDocument");
function BI(e) {
  return Bp(e, "lights");
}
a(BI, "getPersistedAmbientLightDocument");
const qI = P("light-criteria"), UI = le("light-criteria", { logger: qI });
function jI() {
  return UI.run(() => {
    FI();
  });
}
a(jI, "registerLightCriteriaHooks");
jI();
const sl = "__eidolon_default__";
function WI({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = sl
}) {
  let i = t, r = Pc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ a(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot");
  return {
    snapshot: s,
    selectMapping: /* @__PURE__ */ a((b) => (r = b ?? "", s()), "selectMapping"),
    beginCreate: /* @__PURE__ */ a(() => (o = null, s()), "beginCreate"),
    beginEdit: /* @__PURE__ */ a((b = r) => {
      if (!b || b === n) return null;
      const S = Tn(i, b);
      return S ? (o = S.id, r = S.id, S) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"),
    setBase: /* @__PURE__ */ a(async (b) => (i = await qf(e, b), r = n, o = null, s()), "setBase"),
    saveMapping: /* @__PURE__ */ a(async ({ categories: b, config: S }) => (i = o ? await $w(e, o, b, S) : await Uf(e, b, S), r = o || (Fs(i, b) ?? ""), o = null, s()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ a(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = Tn(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const b = await Wp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: Fw,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (b) => {
      if (r === n)
        i = await qf(e, b);
      else if (r) {
        const S = Tn(i, r);
        if (!S) return s();
        i = await Uf(e, S.categories, b, {
          label: S.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await Pw(e, r), r = Pc(i, { baseSelectValue: n }), o = null), s()), "removeSelected")
  };
}
a(WI, "createWallCriteriaPanelController");
function xl(e, t) {
  var r;
  const n = pg(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return Er({
    door: n.door ?? i.door,
    ds: n.ds ?? i.ds,
    dir: n.dir ?? i.dir,
    light: n.light ?? i.light,
    move: n.move ?? i.move,
    sight: n.sight ?? i.sight,
    sound: n.sound ?? i.sound,
    threshold: n.threshold ?? i.threshold,
    flags: VI(n, i)
  });
}
a(xl, "captureWallFormConfig");
function VI(e, t) {
  var r, o, s, l, c, u;
  const n = ((r = e == null ? void 0 : e.flags) == null ? void 0 : r["eidolon-utilities"]) ?? {}, i = ((o = t == null ? void 0 : t.flags) == null ? void 0 : o["eidolon-utilities"]) ?? {};
  return {
    "eidolon-utilities": {
      tokenOccluder: {
        enabled: ((s = n.tokenOccluder) == null ? void 0 : s.enabled) ?? ((l = i.tokenOccluder) == null ? void 0 : l.enabled) ?? !1
      },
      regionalSightWall: {
        enabled: ((c = n.regionalSightWall) == null ? void 0 : c.enabled) ?? ((u = i.regionalSightWall) == null ? void 0 : u.enabled) ?? !1
      }
    }
  };
}
a(VI, "captureWallCriteriaFlags");
function GI(e, t) {
  const n = ay(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && zI(o, r);
  }
}
a(GI, "applyWallConfigToForm");
function zI(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(zI, "applyValueToControl");
function ay(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? ay(r, o, n) : n[o] = r;
  }
  return n;
}
a(ay, "flattenObject");
const ly = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function KI({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  zp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: C("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: ly
  });
}
a(KI, "ensureWallCriteriaManagerHeaderButton");
function YI({ app: e, fieldset: t, registry: n }) {
  sd({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: ly
  });
}
a(YI, "openWallCriteriaManagerDialog");
const cy = sl;
function JI({
  app: e,
  activeWall: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: s,
    statusLine: l
  } = Zp({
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
  } = ey({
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
  }), v = p.update, b = p.editCriteria, S = p.remove, {
    section: E,
    categoryList: T,
    saveButton: I,
    cancelButton: w
  } = Qp(i, {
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
  return Xp(r, {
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
  }), r.appendChild(E), {
    fieldset: r,
    switcherRegion: u,
    setBaseButton: o,
    createButton: s,
    statusLine: l,
    switcher: d,
    switcherEmptyState: f,
    mappingSelect: h,
    applyButton: m,
    actionsMenu: g,
    updateButton: v,
    editCriteriaButton: b,
    removeButton: S,
    creationSection: E,
    categoryList: T,
    saveMappingButton: I,
    cancelMappingButton: w
  };
}
a(JI, "createWallCriteriaPanelElements");
function XI(e, t) {
  Jp(e, t, {
    baseReadyLabel: C("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: C("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ a((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
a(XI, "updateWallCriteriaStatus");
function QI(e) {
  return qp(e, {
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(QI, "buildWallCriteriaCategoryNameLookup");
function ZI(e, t, n, i, r = {}) {
  ny(e, t, n, i, {
    baseSelectValue: cy,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: C("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: C("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(ZI, "populateWallCriteriaMappingSelector");
function lm({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  iy({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: cy
  });
}
a(lm, "syncWallCriteriaMappingSwitcherState");
function e0({ switcher: e, emptyState: t, state: n }) {
  ry({ switcher: e, emptyState: t, state: n });
}
a(e0, "syncWallCriteriaActiveMappingVisibility");
function cm({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), Gp(n, i.categories)) : (e.beginCreate(), od(n)), t.hidden = !1;
}
a(cm, "openWallCriteriaMappingEditor");
function $l({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), od(n);
}
a($l, "hideWallCriteriaMappingEditor");
const um = sl;
function t0({
  app: e,
  form: t,
  activeWall: n,
  fieldset: i,
  controller: r,
  elements: o,
  categoryNameLookup: s,
  categoryOrder: l,
  managerDialogs: c
}) {
  var F;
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
    editCriteriaButton: S,
    removeButton: E,
    creationSection: T,
    categoryList: I,
    saveMappingButton: w,
    cancelMappingButton: L
  } = o;
  let { state: k, selectedMappingId: M } = r.snapshot();
  const x = /* @__PURE__ */ a(() => {
    ({ state: k, selectedMappingId: M } = r.snapshot()), ZI(g, k, s, M, { categoryOrder: l }), M = g.value, r.selectMapping(M), XI(f, k), e0({ switcher: h, emptyState: m, state: k }), lm({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: E,
      actionsMenu: v,
      state: k
    }), T.hidden || $l({ controller: r, creationSection: T, categoryList: I });
  }, "refresh");
  u.addEventListener("click", async () => {
    const D = xl(t, n);
    await r.setBase(D), x();
  }), d.addEventListener("click", () => {
    cm({ controller: r, creationSection: T, categoryList: I });
  }), L.addEventListener("click", () => {
    $l({ controller: r, creationSection: T, categoryList: I });
  }), w.addEventListener("click", async () => {
    var D, j;
    try {
      const R = Vp(I), W = xl(t, n);
      await r.saveMapping({ categories: R, config: W }), $l({ controller: r, creationSection: T, categoryList: I }), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: M } = r.selectMapping(g.value)), lm({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: E,
      actionsMenu: v,
      state: k
    });
  }), p.addEventListener("click", async () => {
    if (!M) return;
    const D = r.getSelectedConfig();
    D && (GI(t, D), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var D, j;
    try {
      const R = xl(t, n);
      await r.updateSelected(R), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), S.addEventListener("click", () => {
    if (!M || M === um) return;
    const D = r.beginEdit(M);
    D && (YI({ app: e, fieldset: i, registry: c }), cm({ controller: r, creationSection: T, categoryList: I, mapping: D }));
  }), E.addEventListener("click", async () => {
    !M || M === um || (await r.removeSelected(), x());
  }), x(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
a(t0, "bindWallCriteriaPanelActions");
const n0 = "eidolon-wall-criteria", i0 = "eidolon-wall-criteria-main-switcher", r0 = sl, dm = /* @__PURE__ */ new WeakMap(), uy = P("wall-criteria.controls");
function o0() {
  Hooks.on("renderWallConfig", s0);
}
a(o0, "registerWallCriteriaControls");
function s0(e, t) {
  const n = he(t);
  if (n && (n.querySelectorAll(`.${n0}, .${i0}`).forEach((i) => i.remove()), !!Uo()))
    try {
      a0(e, n);
    } catch (i) {
      uy.error("Failed to enhance WallConfig UI.", i);
    }
}
a(s0, "handleWallConfigRender");
function a0(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = l0(e);
  if (!i) return;
  const o = c0(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, l = s ? Ag(s) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = QI(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = s ? Oe(s) : [];
  let h = up(o);
  const m = Rw(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, dp(o, m).catch((B) => {
    uy.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: p,
    setBaseButton: v,
    createButton: b,
    statusLine: S,
    switcher: E,
    switcherEmptyState: T,
    mappingSelect: I,
    applyButton: w,
    actionsMenu: L,
    updateButton: k,
    editCriteriaButton: M,
    removeButton: x,
    creationSection: F,
    categoryList: D,
    saveMappingButton: j,
    cancelMappingButton: R
  } = JI({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), W = u0(t);
  if (!W) return;
  W.appendChild(p), g.hidden = !0, KI({ app: e, fieldset: g, homeContainer: W, registry: dm });
  const G = WI({
    wallDocument: o,
    initialState: h,
    baseSelectValue: r0
  });
  t0({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: v,
      createButton: b,
      statusLine: S,
      switcher: E,
      switcherEmptyState: T,
      mappingSelect: I,
      applyButton: w,
      actionsMenu: L,
      updateButton: k,
      editCriteriaButton: M,
      removeButton: x,
      creationSection: F,
      categoryList: D,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: dm
  });
}
a(a0, "enhanceWallConfig");
function l0(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
a(l0, "getWallDocument");
function c0(e) {
  return Bp(e, "walls");
}
a(c0, "getPersistedWallDocument");
function u0(e) {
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
a(u0, "findMountPoint$2");
const d0 = P("wall-criteria"), f0 = le("wall-criteria", { logger: d0 });
function m0() {
  return f0.run(() => {
    o0();
  });
}
a(m0, "registerWallCriteriaHooks");
m0();
const Hc = /* @__PURE__ */ new Map();
let Bc = !1;
const Bs = P("socket");
function ld(e, t) {
  Hc.has(e) && Bs.warn("Socket handler already registered; overwriting.", { type: e }), Hc.set(e, t);
}
a(ld, "registerSocketHandler");
function qc(e, t) {
  if (!Bc) {
    Bs.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${_}`, { type: e, payload: t });
}
a(qc, "emitSocket");
function h0() {
  Bc || (game.socket.on(`module.${_}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Hc.get(t);
    i ? i(n) : Bs.warn("No socket handler for message type.", { type: t });
  }), Bc = !0, Bs.info("Socket initialized.", { channel: `module.${_}` }));
}
a(h0, "initializeSocket");
const dy = "tween", fy = "tween-sequence", Uc = "tween-sequence-cancel", se = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), kn = Object.freeze({
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  FAILED: "failed"
}), ct = Object.freeze({
  BEFORE_ALL: "beforeAll",
  BEFORE_STEP: "before",
  ENTRY: "entry",
  AFTER_STEP: "after",
  RUNTIME: "runtime",
  VALIDATION: "validation",
  AWAIT: "await",
  EMIT: "emit",
  PARALLEL: "parallel"
}), qs = /* @__PURE__ */ new Map(), g0 = P("tween.registry");
function gt({ type: e, execute: t, validate: n }) {
  qs.has(e) && g0.warn("Tween type already registered; overwriting.", { type: e }), qs.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
a(gt, "registerTweenType");
function Tr(e) {
  return qs.get(e);
}
a(Tr, "getTweenType");
function p0(e, t = {}) {
  const n = Tr(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
a(p0, "validateTweenEntry");
function jc() {
  return [...qs.keys()];
}
a(jc, "listTweenTypes");
const Hi = {
  easeInQuad: /* @__PURE__ */ a((e) => e * e, "easeInQuad"),
  easeOutQuad: /* @__PURE__ */ a((e) => e * (2 - e), "easeOutQuad"),
  easeInOutQuad: /* @__PURE__ */ a((e) => e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e, "easeInOutQuad"),
  easeInCubic: /* @__PURE__ */ a((e) => e * e * e, "easeInCubic"),
  easeOutCubic: /* @__PURE__ */ a((e) => {
    const t = e - 1;
    return t * t * t + 1;
  }, "easeOutCubic"),
  easeInOutCubic: /* @__PURE__ */ a((e) => e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1, "easeInOutCubic"),
  easeOutBounce: /* @__PURE__ */ a((e) => {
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
  easeInBounce: /* @__PURE__ */ a((e) => 1 - Hi.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ a((e) => e < 0.5 ? (1 - Hi.easeOutBounce(1 - 2 * e)) / 2 : (1 + Hi.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ a((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ a((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function He(e) {
  if (e && Hi[e])
    return Hi[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
a(He, "resolveEasing");
function cd() {
  return ["linear", "easeInOutCosine", ...Object.keys(Hi)];
}
a(cd, "listEasingNames");
function Us(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
a(Us, "srgbToLinear");
function Bi(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
a(Bi, "linearToSrgb");
function fm(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * s - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * s + 0.7827717662 * l - 0.808675766 * c
  ];
}
a(fm, "linearRgbToOklab");
function y0(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
a(y0, "oklabToLinearRgb");
function js(e) {
  return [e.r, e.g, e.b];
}
a(js, "colorToRgb");
function my(e, t, n) {
  const i = /* @__PURE__ */ a((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ a((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
a(my, "rgbToHex");
function b0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = s + (u - s) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
a(b0, "interpolateHsl");
function v0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = js(e).map(Us), [s, l, c] = js(t).map(Us), u = Bi(i + (s - i) * n), d = Bi(r + (l - r) * n), f = Bi(o + (c - o) * n);
  return my(u, d, f);
}
a(v0, "interpolateRgb");
function E0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = js(e).map(Us), [s, l, c] = js(t).map(Us), [u, d, f] = fm(i, r, o), [h, m, g] = fm(s, l, c), p = 0.02, v = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let S, E, T;
  if (v < p || b < p)
    S = u + (h - u) * n, E = d + (m - d) * n, T = f + (g - f) * n;
  else {
    const k = Math.atan2(f, d);
    let x = Math.atan2(g, m) - k;
    x > Math.PI && (x -= 2 * Math.PI), x < -Math.PI && (x += 2 * Math.PI), S = u + (h - u) * n;
    const F = v + (b - v) * n, D = k + x * n;
    E = F * Math.cos(D), T = F * Math.sin(D);
  }
  const [I, w, L] = y0(S, E, T);
  return my(Bi(I), Bi(w), Bi(L));
}
a(E0, "interpolateOklch");
const Wc = {
  hsl: b0,
  rgb: v0,
  oklch: E0
};
function ud(e = "hsl") {
  return Wc[e] ?? Wc.hsl;
}
a(ud, "getInterpolator");
function ar() {
  return Object.keys(Wc);
}
a(ar, "listInterpolationModes");
const mm = P("tween.executor.light-color");
function S0(e) {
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
  if (e.mode && !ar().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${ar().join(", ")}`
    );
}
a(S0, "validate$7");
async function T0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return mm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = He(d), p = o != null, v = s != null, b = p ? ud(l) : null, S = p ? i.fromString(o) : null;
  if (p && !S.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function E(I) {
    var W, G;
    if (m != null && m.aborted) return !1;
    const w = await fromUuid(I);
    if (!w) return !1;
    const L = w.object;
    if (!L) return !1;
    let k;
    if (p) {
      const q = (W = w.config) == null ? void 0 : W.color;
      q != null && q.valid || mm.warn("Source color invalid; using white.", { id: I }), k = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const M = v ? ((G = w._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, x = { t: 0 }, F = `ambient-hue-tween:${I}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const D = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ a((q) => {
      const B = {};
      p && (B.color = b(k, S, q)), v && (B.alpha = M + (s - M) * q), w.updateSource({ config: B }), L.initializeLightSource();
    }, "applyFrame");
    D > 0 && (x.t = D / u, j(x.t));
    const R = await n.animate(
      [{ parent: x, attribute: "t", to: 1 }],
      {
        name: F,
        duration: u,
        easing: g,
        time: D,
        ontick: /* @__PURE__ */ a(() => j(x.t), "ontick")
      }
    );
    if (R !== !1) {
      if (m != null && m.aborted) return !1;
      const q = {};
      p && (q.color = S.toHTML()), v && (q.alpha = s), w.updateSource({ config: q }), L.initializeLightSource();
    }
    if (f && R !== !1 && w.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      p && (q.color = k.toHTML(), B["config.color"] = S.toHTML()), v && (q.alpha = M, B["config.alpha"] = s), w.updateSource({ config: q }), await w.update(B);
    }
    return R !== !1;
  }
  return a(E, "animateOne"), (await Promise.all(c.map(E))).every(Boolean);
}
a(T0, "execute$7");
function w0() {
  gt({ type: "light-color", execute: T0, validate: S0 });
}
a(w0, "registerLightColorTween");
const C0 = P("tween.executor.light-state"), Zt = /* @__PURE__ */ new WeakMap();
function L0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
a(L0, "validate$6");
async function I0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return C0.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: s = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = He(l);
  async function h(g) {
    var w, L, k, M;
    if (d != null && d.aborted) return !1;
    const p = await fromUuid(g);
    if (!p) return !1;
    const v = p.object;
    if (!v) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const S = Zt.get(p) ?? {
      hidden: p._source.hidden,
      alpha: ((w = p._source.config) == null ? void 0 : w.alpha) ?? 0.5
    };
    if (Zt.set(p, S), $(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(S)} | _source.hidden=${p._source.hidden}, _source.config.alpha=${(L = p._source.config) == null ? void 0 : L.alpha}`), r && !S.hidden || !r && S.hidden)
      return Zt.delete(p), !0;
    const E = S.alpha, T = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, I = /* @__PURE__ */ a((x) => {
      p.updateSource({ config: { alpha: x } }), v.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      p.updateSource({ hidden: !1, config: { alpha: 0 } }), v.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const x = { t: 0 };
      T > 0 && (x.t = T / s, I(E * x.t));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: T,
          ontick: /* @__PURE__ */ a(() => I(E * x.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (p.updateSource({ hidden: !0, config: { alpha: E } }), await p.update({ hidden: !1 }), $(`light-state FADE-IN committed. _source.hidden=${p._source.hidden}, _source.config.alpha=${(k = p._source.config) == null ? void 0 : k.alpha}`), Zt.delete(p)) : F === !1 || Zt.delete(p), F !== !1;
    } else {
      p.updateSource({ hidden: !1, config: { alpha: S.alpha } }), v.initializeLightSource();
      const x = { t: 0 };
      T > 0 && (x.t = T / s, I(E * (1 - x.t)));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: T,
          ontick: /* @__PURE__ */ a(() => I(E * (1 - x.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (await p.update({ hidden: !0 }), p.updateSource({ config: { alpha: E } }), v.initializeLightSource(), $(`light-state FADE-OUT committed+restored. _source.hidden=${p._source.hidden}, _source.config.alpha=${(M = p._source.config) == null ? void 0 : M.alpha}`), Zt.delete(p)) : F === !1 || (p.updateSource({ hidden: !0, config: { alpha: E } }), v.initializeLightSource(), Zt.delete(p)), F !== !1;
    }
  }
  return a(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
a(I0, "execute$6");
function A0() {
  gt({ type: "light-state", execute: I0, validate: L0 });
}
a(A0, "registerLightStateTween");
const hm = P("tween.executor.tile-prop");
function al(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(al, "validate$5");
async function ll(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, s = Array.isArray(i) ? i : [i];
  if (s.length === 0)
    return hm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: l = 2e3,
    easing: c = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, h = He(c);
  async function m(p) {
    if (f != null && f.aborted) return !1;
    const v = await fromUuid(p);
    if (!v) return !1;
    const b = v.object;
    if (!b) return !1;
    const S = foundry.utils.getProperty(v._source, r);
    if (typeof S != "number")
      return hm.warn("Source value is not numeric; skipping.", {
        id: p,
        attribute: r,
        sourceType: typeof S
      }), !1;
    const E = `tile-prop-tween:${r}:${p}`;
    n.terminateAnimation(E), f && f.addEventListener("abort", () => {
      n.terminateAnimation(E);
    }, { once: !0 });
    const T = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, I = /* @__PURE__ */ a((k) => {
      const M = S + (o - S) * k;
      v.updateSource(foundry.utils.expandObject({ [r]: M })), b.refresh();
    }, "applyFrame"), w = { t: 0 };
    T > 0 && (w.t = T / l, I(w.t));
    const L = await n.animate(
      [{ parent: w, attribute: "t", to: 1 }],
      {
        name: E,
        duration: l,
        easing: h,
        time: T,
        ontick: /* @__PURE__ */ a(() => I(w.t), "ontick")
      }
    );
    if (L !== !1) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && L !== !1 && v.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: S })), await v.update({ [r]: o });
    }
    return L !== !1;
  }
  return a(m, "animateOne"), (await Promise.all(s.map(m))).every(Boolean);
}
a(ll, "execute$5");
function k0() {
  gt({ type: "tile-prop", execute: ll, validate: al });
}
a(k0, "registerTilePropTween");
const gm = P("tween.executor.particles-prop");
function O0(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(O0, "validate$4");
async function M0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return gm.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return gm.warn("Current particle property value is not numeric; skipping.", {
      attribute: i,
      sourceType: typeof d
    }), !1;
  const f = He(s), h = `particles-prop-tween:${i}`;
  n.terminateAnimation(h), c && c.addEventListener("abort", () => {
    n.terminateAnimation(h);
  }, { once: !0 });
  const m = typeof l == "number" ? Math.max(0, Math.min(o, Date.now() - l)) : 0, g = /* @__PURE__ */ a((b) => {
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
      ontick: /* @__PURE__ */ a(() => g(p.t), "ontick")
    }
  );
  if (v !== !1) {
    if (c != null && c.aborted) return !1;
    u[i] = r;
  }
  return v !== !1;
}
a(M0, "execute$4");
function N0() {
  gt({ type: "particles-prop", execute: M0, validate: O0 });
}
a(N0, "registerParticlesPropTween");
function dd(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== se.ABORT && e.errorPolicy !== se.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  hy(e.timeline, "timeline", 0);
}
a(dd, "validateSequenceJSON");
function hy(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      _0(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      x0(r, o);
      continue;
    }
    if (r.await !== void 0) {
      $0(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      P0(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      F0(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
a(hy, "validateSegmentsJSON");
function _0(e, t) {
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
a(_0, "validateStepSegmentJSON");
function x0(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
a(x0, "validateDelaySegmentJSON");
function $0(e, t) {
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
a($0, "validateAwaitSegmentJSON");
function P0(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
a(P0, "validateEmitSegmentJSON");
function F0(e, t, n) {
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
    hy(s, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
a(F0, "validateParallelSegmentJSON");
function gy(e) {
  dd(e), py(e.timeline, "timeline");
}
a(gy, "validateSequenceSemantics");
function py(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          p0(s.type, s.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        py(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
a(py, "validateSegmentsSemantics");
var an, lo, co, uo, fo, mo, Vi;
const tf = class tf {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    O(this, an);
    O(this, lo);
    O(this, co);
    O(this, uo);
    O(this, fo);
    O(this, mo, !1);
    O(this, Vi, null);
    A(this, an, t), A(this, uo, new Promise((n) => {
      A(this, lo, n);
    })), A(this, fo, new Promise((n) => {
      A(this, co, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return y(this, uo);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return y(this, fo);
  }
  /** @returns {boolean} */
  get cancelled() {
    return y(this, an).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return y(this, an).signal;
  }
  /** @returns {string} */
  get status() {
    return y(this, Vi) ? y(this, Vi).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    y(this, an).signal.aborted || y(this, an).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (y(this, mo)) return;
    A(this, mo, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    A(this, Vi, n), y(this, lo).call(this, n.status === "completed"), y(this, co).call(this, n);
  }
};
an = new WeakMap(), lo = new WeakMap(), co = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), mo = new WeakMap(), Vi = new WeakMap(), a(tf, "TimelineHandle");
let Vc = tf;
var Yn, Gi, Jn;
const nf = class nf {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    O(this, Yn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    O(this, Gi, /* @__PURE__ */ new Set());
    O(this, Jn, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (y(this, Jn)) return () => {
    };
    let i = y(this, Yn).get(t);
    return i || (i = /* @__PURE__ */ new Set(), y(this, Yn).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (y(this, Jn)) return;
    y(this, Gi).add(t);
    const n = y(this, Yn).get(t);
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
    return y(this, Jn) ? Promise.reject(new Error("EventBus destroyed")) : y(this, Gi).has(t) ? Promise.resolve() : new Promise((i, r) => {
      if (n != null && n.aborted)
        return r(n.reason ?? "aborted");
      const o = this.on(t, () => {
        o(), s && (n == null || n.removeEventListener("abort", s)), i();
      });
      let s;
      n && (s = /* @__PURE__ */ a(() => {
        o(), r(n.reason ?? "aborted");
      }, "onAbort"), n.addEventListener("abort", s, { once: !0 }));
    });
  }
  /**
   * Tear down the bus, clearing all listeners.
   */
  destroy() {
    A(this, Jn, !0), y(this, Yn).clear(), y(this, Gi).clear();
  }
};
Yn = new WeakMap(), Gi = new WeakMap(), Jn = new WeakMap(), a(nf, "EventBus");
let Gc = nf;
var Ce, ln, ho, go;
const rf = class rf {
  constructor(t) {
    O(this, Ce);
    O(this, ln, []);
    O(this, ho, null);
    O(this, go, null);
    A(this, Ce, t);
  }
  /**
   * Add a tween entry to this step.
   * @param {string} type Registered tween type name.
   * @param {object} params Type-specific parameters.
   * @param {object} [opts] Options such as durationMS and easing.
   * @returns {StepBuilder}
   */
  add(t, n, i) {
    return y(this, ln).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget.
   * @returns {StepBuilder}
   */
  detach() {
    if (y(this, ln).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return y(this, ln)[y(this, ln).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  before(t) {
    return A(this, ho, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return A(this, go, t), this;
  }
  step() {
    return y(this, Ce).step();
  }
  delay(t) {
    return y(this, Ce).delay(t);
  }
  await(t) {
    return y(this, Ce).await(t);
  }
  emit(t) {
    return y(this, Ce).emit(t);
  }
  parallel(t, n) {
    return y(this, Ce).parallel(t, n);
  }
  onComplete(t) {
    return y(this, Ce).onComplete(t);
  }
  onCancel(t) {
    return y(this, Ce).onCancel(t);
  }
  onError(t) {
    return y(this, Ce).onError(t);
  }
  run(t) {
    return y(this, Ce).run(t);
  }
  toJSON() {
    return y(this, Ce).toJSON();
  }
  /** @returns {{ entries: Array, before: Function|null, after: Function|null }} */
  finalize() {
    return {
      entries: y(this, ln),
      before: y(this, ho),
      after: y(this, go)
    };
  }
};
Ce = new WeakMap(), ln = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), a(rf, "StepBuilder");
let zc = rf;
const yy = /* @__PURE__ */ new Map();
function cl(e, t) {
  yy.set(e, t);
}
a(cl, "registerAwaitProvider");
function by(e, t) {
  const n = yy.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
a(by, "createAwaitPromise");
cl("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
cl("click", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ a(() => {
    s(), n();
  }, "onClick"), o = /* @__PURE__ */ a(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ a(() => {
    document.removeEventListener("click", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("click", r, { once: !0 }), t.signal.addEventListener("abort", o, { once: !0 });
}));
cl("keypress", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ a((l) => {
    e.key && l.key !== e.key || (s(), n());
  }, "onKey"), o = /* @__PURE__ */ a(() => {
    s(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), s = /* @__PURE__ */ a(() => {
    document.removeEventListener("keydown", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("keydown", r), t.signal.addEventListener("abort", o, { once: !0 });
}));
function D0({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = Tr(e.type);
  if (!o)
    return {
      failure: r(
        new Error(`TweenTimeline: unknown tween type "${e.type}"`),
        ct.ENTRY,
        n,
        e.type
      )
    };
  const s = {
    ...e.opts,
    commit: t.commit,
    startEpochMS: t.startEpochMS + i,
    signal: t.signal
  }, l = s.durationMS ?? 2e3;
  return { promise: Promise.resolve().then(() => o.execute(e.params, s)).then((u) => u === !1 ? {
    ok: !1,
    failure: r(
      new Error("Tween entry returned false."),
      ct.ENTRY,
      n,
      e.type
    )
  } : { ok: !0 }).catch((u) => ({
    ok: !1,
    failure: r(u, ct.ENTRY, n, e.type)
  })), durationMS: l };
}
a(D0, "createTimelineEntryPromise");
function Xe(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: kn.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
a(Xe, "cancelledTimelineOutcome");
function Fn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: kn.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
a(Fn, "failedTimelineOutcome");
function pm(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
a(pm, "drainDetachedTimelinePromises");
const R0 = P("tween.timeline.hooks");
async function H0(e, t, n, { errorPolicy: i = se.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Fn(r, t, n ?? void 0);
    return i === se.CONTINUE && R0.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
a(H0, "runTimelineHook");
function B0({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = se.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: s, overflow: l } = e, c = o.length, u = s === "all" ? c : s === "any" ? 1 : s, d = o.map(() => q0(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((p) => {
    let v = !1;
    const b = /* @__PURE__ */ a(() => {
      if (v) return;
      if (f >= u) {
        v = !0, S(), p(null);
        return;
      }
      const E = c - f - h;
      if (f + E >= u) return;
      v = !0, S();
      const T = j0(u, f, h);
      i === se.ABORT ? p(T) : (t.errors.push(T), t.errors.push(...W0(m)), p(null));
    }, "checkJoin"), S = /* @__PURE__ */ a(() => {
      l === "cancel" && V0(d, m), G0(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((E, T) => {
      const I = U0(t, d[T].signal, n);
      return r(E, I).then((w) => {
        w ? (m[T] = w, (w.status !== kn.CANCELLED || !d[T].signal.aborted) && h++) : (m[T] = { status: kn.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      v = !0, p(Xe(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      v || (v = !0, p(Xe(t.signal.reason)));
    }, { once: !0 });
  });
}
a(B0, "executeParallelTimelineSegment");
function q0(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
a(q0, "createBranchAbortController");
function U0(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
a(U0, "createBranchContext");
function j0(e, t, n) {
  return Fn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    ct.PARALLEL
  );
}
a(j0, "buildImpossibleJoinFailure");
function W0(e) {
  return e.filter((t) => t && t.status === kn.FAILED);
}
a(W0, "getFailedBranchResults");
function V0(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
a(V0, "abortUnfinishedBranches");
function G0(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
a(G0, "detachUnfinishedBranches");
function ym(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
a(ym, "cancellableDelay");
function z0(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ a(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
a(z0, "waitForStepPromises");
const Pl = P("tween.timeline");
var po, Le, yo, me, Yc, vy, Ey, Sy, Ty, wy, bs;
const of = class of {
  constructor({ segments: t, errorPolicy: n = se.ABORT, beforeAll: i = null } = {}) {
    O(this, me);
    O(this, po);
    O(this, Le);
    O(this, yo);
    A(this, po, Array.isArray(t) ? t : []), A(this, Le, n), A(this, yo, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Xe(n.signal.reason);
      const i = await N(this, me, bs).call(this, y(this, yo), ct.BEFORE_ALL, null);
      if (i) {
        if (y(this, Le) === se.ABORT) return i;
        n.errors.push(i);
      }
      const r = await N(this, me, Yc).call(this, y(this, po), n);
      if (r)
        return pm(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const s of o)
          if (s.status === "rejected") {
            const l = Fn(s.reason, ct.ENTRY);
            if (y(this, Le) === se.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Xe(n.signal.reason) : {
        status: kn.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return pm(n.detachedPromises), n.signal.aborted ? Xe(n.signal.reason) : (Pl.error("Timeline execution failed.", i), Fn(i, ct.RUNTIME));
    }
  }
};
po = new WeakMap(), Le = new WeakMap(), yo = new WeakMap(), me = new WeakSet(), Yc = /* @__PURE__ */ a(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    if (o.kind === "delay") {
      const l = await N(this, me, vy).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await N(this, me, Ey).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = N(this, me, Sy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await N(this, me, wy).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const s = await N(this, me, Ty).call(this, o, n, i, r);
    if (s != null && s.status) return s;
    r += (s == null ? void 0 : s.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), vy = /* @__PURE__ */ a(async function(t, n) {
  try {
    return await ym(t.ms, n.signal), null;
  } catch {
    return Xe(n.signal.reason);
  }
}, "#executeDelaySegment"), Ey = /* @__PURE__ */ a(async function(t, n) {
  try {
    let i = by(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      ym(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    const r = Fn(i, ct.AWAIT);
    if (y(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), Sy = /* @__PURE__ */ a(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Fn(i, ct.EMIT);
    if (y(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), Ty = /* @__PURE__ */ a(async function(t, n, i, r) {
  const { entries: o, before: s, after: l } = t.data, c = await N(this, me, bs).call(this, s, ct.BEFORE_STEP, i);
  if (c)
    return y(this, Le) === se.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Xe(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = D0({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Fn
    });
    if (!g.promise) {
      if (y(this, Le) === se.ABORT) return g.failure;
      n.errors.push(g.failure), Pl.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await z0(u, n.signal);
  if (f === null) return Xe(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (y(this, Le) === se.ABORT) return m.failure;
      n.errors.push(m.failure), Pl.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await N(this, me, bs).call(this, l, ct.AFTER_STEP, i);
  if (h) {
    if (y(this, Le) === se.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Xe(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), wy = /* @__PURE__ */ a(async function(t, n, i = 0) {
  return B0({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: y(this, Le),
    executeSegments: /* @__PURE__ */ a((r, o) => N(this, me, Yc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
bs = /* @__PURE__ */ a(function(t, n, i) {
  return H0(t, n, i, { errorPolicy: y(this, Le) });
}, "#runHook"), a(of, "TimelineExecutionController");
let Kc = of;
const Ni = /* @__PURE__ */ new Map();
function K0(e, t) {
  const n = Ni.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Ni.set(e, t), t.finished.then(() => {
    Ni.get(e) === t && Ni.delete(e);
  });
}
a(K0, "registerTimeline");
function Cy(e) {
  const t = Ni.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
a(Cy, "cancelTimeline");
function Y0(e) {
  return Ni.get(e);
}
a(Y0, "getTimeline");
function Ly(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => Ly(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(J0(n.data.entries));
  return t;
}
a(Ly, "serializeTimelineSegments");
function J0(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
a(J0, "serializeStepEntries");
function X0(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return Q0({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((s) => {
    const l = n();
    return s(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
a(X0, "buildParallelSegment");
function Q0({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
a(Q0, "validateParallelOptions");
function Z0(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
a(Z0, "createTimelineAbortController");
function eA(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: s
}) {
  if (e.status === kn.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === kn.CANCELLED) {
    r == null || r(), t && n && s(Uc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && s(Uc, {
    name: n,
    reason: "failed"
  });
}
a(eA, "notifyTimelineRunOutcome");
var nt, Xn, it, cn, bo, vo, Eo, So, rt, $t;
const Ha = class Ha {
  constructor() {
    O(this, rt);
    O(this, nt, null);
    O(this, Xn, se.ABORT);
    O(this, it, []);
    O(this, cn, null);
    O(this, bo, null);
    O(this, vo, null);
    O(this, Eo, null);
    O(this, So, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return A(this, nt, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== se.ABORT && t !== se.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return A(this, Xn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return N(this, rt, $t).call(this), A(this, cn, new zc(this)), y(this, cn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return N(this, rt, $t).call(this), y(this, it).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return N(this, rt, $t).call(this), y(this, it).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return N(this, rt, $t).call(this), y(this, it).push({ kind: "emit", signal: t }), this;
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
    return N(this, rt, $t).call(this), y(this, it).push(X0(t, n, {
      createTimeline: /* @__PURE__ */ a(() => new Ha(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return A(this, bo, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return A(this, vo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return A(this, Eo, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return A(this, So, t), this;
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
    N(this, rt, $t).call(this);
    const n = Z0(t.signal), i = new Vc(n);
    y(this, nt) && K0(y(this, nt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && y(this, nt) && qc(fy, {
      name: y(this, nt),
      data: this.toJSON(),
      startEpochMS: s
    });
    const l = new Gc(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: s,
      eventBus: l,
      errors: [],
      detachedPromises: []
    };
    return new Kc({
      segments: y(this, it),
      errorPolicy: y(this, Xn),
      beforeAll: y(this, bo)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), eA(d, {
        broadcast: r,
        name: y(this, nt),
        onComplete: y(this, vo),
        onCancel: y(this, Eo),
        onError: y(this, So),
        emitSocket: qc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    N(this, rt, $t).call(this);
    const t = { timeline: Ly(y(this, it)) };
    return y(this, nt) && (t.name = y(this, nt)), y(this, Xn) !== se.ABORT && (t.errorPolicy = y(this, Xn)), t;
  }
  get _segmentsForBranch() {
    return y(this, it);
  }
  _finalizeCurrentStepForBranch() {
    N(this, rt, $t).call(this);
  }
};
nt = new WeakMap(), Xn = new WeakMap(), it = new WeakMap(), cn = new WeakMap(), bo = new WeakMap(), vo = new WeakMap(), Eo = new WeakMap(), So = new WeakMap(), rt = new WeakSet(), $t = /* @__PURE__ */ a(function() {
  y(this, cn) && (y(this, it).push({ kind: "step", data: y(this, cn).finalize() }), A(this, cn, null));
}, "#finalizeCurrentStep"), a(Ha, "TweenTimeline");
let Ws = Ha;
function fd(e, t = {}) {
  dd(e), t.validateSemantics && gy(e);
  const n = new Ws();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Iy(e.timeline, n), n;
}
a(fd, "compileSequence");
function Iy(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (s) => Iy(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
a(Iy, "compileSegments");
function tA(e) {
  dd(e), gy(e);
}
a(tA, "validate$3");
async function nA(e, t = {}) {
  return fd(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
a(nA, "execute$3");
function iA() {
  gt({ type: "sequence", execute: nA, validate: tA });
}
a(iA, "registerSequenceTween");
function rA(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
a(rA, "validate$2");
async function oA(e, t = {}) {
  const {
    durationMS: n = 2e3,
    startEpochMS: i = null,
    signal: r = null
  } = t;
  if (r != null && r.aborted) return !1;
  const o = typeof i == "number" ? Math.max(0, Math.min(n, Date.now() - i)) : 0, s = Math.max(0, n - o), l = { duration: s };
  if (e.x != null && (l.x = e.x), e.y != null && (l.y = e.y), e.scale != null && (l.scale = e.scale), s <= 0)
    return await canvas.animatePan({ ...l, duration: 0 }), !0;
  const c = canvas.animatePan(l);
  return r ? new Promise((u) => {
    const d = /* @__PURE__ */ a(() => {
      u(!1);
    }, "onAbort");
    r.addEventListener("abort", d, { once: !0 }), c.then(() => {
      r.removeEventListener("abort", d), u(!r.aborted);
    }).catch(() => {
      r.removeEventListener("abort", d), u(!1);
    });
  }) : (await c, !0);
}
a(oA, "execute$2");
function sA() {
  gt({ type: "camera-pan", execute: oA, validate: rA });
}
a(sA, "registerCameraPanTween");
const bm = P("tween.executor.tile-tint");
function aA(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !ar().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${ar().join(", ")}`
    );
}
a(aA, "validate$1");
async function lA(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return bm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = He(u), g = ud(s), p = i.fromString(o);
  if (!p.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function v(S) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const E = await fromUuid(S);
    if (!E) return !1;
    const T = E.object;
    if (!T) return !1;
    const I = ((R = (j = E._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", w = i.fromString(I);
    w.valid || bm.warn("Source tint invalid; using white.", { id: S, sourceTint: I });
    const L = w.valid ? w : i.fromString("#ffffff"), k = { t: 0 }, M = `tile-tint-tween:${S}`;
    n.terminateAnimation(M), h && h.addEventListener("abort", () => {
      n.terminateAnimation(M);
    }, { once: !0 });
    const x = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ a((W) => {
      const G = g(L, p, W);
      E.updateSource({ texture: { tint: G } }), T.refresh();
    }, "applyFrame");
    x > 0 && (k.t = x / c, F(k.t));
    const D = await n.animate(
      [{ parent: k, attribute: "t", to: 1 }],
      {
        name: M,
        duration: c,
        easing: m,
        time: x,
        ontick: /* @__PURE__ */ a(() => F(k.t), "ontick")
      }
    );
    if (D !== !1) {
      if (h != null && h.aborted) return !1;
      E.updateSource({ texture: { tint: p.toHTML() } }), T.refresh();
    }
    if (d && D !== !1 && E.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      E.updateSource({ texture: { tint: L.toHTML() } }), await E.update({ "texture.tint": p.toHTML() });
    }
    return D !== !1;
  }
  return a(v, "animateOne"), (await Promise.all(l.map(v))).every(Boolean);
}
a(lA, "execute$1");
function cA() {
  gt({ type: "tile-tint", execute: lA, validate: aA });
}
a(cA, "registerTileTintTween");
function uA(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
a(uA, "validate");
async function dA(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, p = He(f), v = o * r, b = s * r, S = l - v / 2, E = c - b / 2;
  async function T(w) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(w);
    if (!L) return !1;
    const k = L.object;
    if (!k) return !1;
    const M = L._source.width, x = L._source.height, F = L._source.x, D = L._source.y, j = `tile-scale-tween:${w}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, W = /* @__PURE__ */ a((B) => {
      const ce = M + (v - M) * B, Z = x + (b - x) * B, ue = F + (S - F) * B, ie = D + (E - D) * B;
      L.updateSource({ width: ce, height: Z, x: ue, y: ie }), k.refresh();
    }, "applyFrame"), G = { t: 0 };
    R > 0 && (G.t = R / d, W(G.t));
    const q = await n.animate(
      [{ parent: G, attribute: "t", to: 1 }],
      {
        name: j,
        duration: d,
        easing: p,
        time: R,
        ontick: /* @__PURE__ */ a(() => W(G.t), "ontick")
      }
    );
    if (q !== !1) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: v, height: b, x: S, y: E }), k.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: M, height: x, x: F, y: D }), await L.update({ width: v, height: b, x: S, y: E });
    }
    return q !== !1;
  }
  return a(T, "animateOne"), (await Promise.all(u.map(T))).every(Boolean);
}
a(dA, "execute");
function fA() {
  gt({ type: "tile-scale", execute: dA, validate: uA });
}
a(fA, "registerTileScaleTween");
const mA = P("tween.dispatcher");
async function hA(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = Tr(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${jc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, l = Date.now();
  return qc(dy, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: l });
}
a(hA, "dispatchTween");
function gA(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, l = Tr(t);
  if (!l) {
    mA.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
a(gA, "handleTweenSocketMessage");
const Vs = P("tween"), pA = le("tween", { logger: Vs });
w0();
A0();
k0();
N0();
iA();
sA();
cA();
fA();
gt({ type: "token-prop", execute: ll, validate: al });
gt({ type: "drawing-prop", execute: ll, validate: al });
gt({ type: "sound-prop", execute: ll, validate: al });
ld(dy, gA);
ld(fy, yA);
ld(Uc, bA);
function yA(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    Vs.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    fd(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    Vs.error("Failed to run received tween sequence.", i);
  }
}
a(yA, "handleSequenceSocketMessage");
function bA(e) {
  const { name: t } = e ?? {};
  t && Cy(t);
}
a(bA, "handleSequenceCancelMessage");
function vA() {
  return pA.run(() => {
    Hooks.once("ready", () => {
      h0();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: hA,
        types: jc,
        Timeline: Ws,
        ErrorPolicy: se,
        compileSequence: fd,
        cancelTimeline: Cy,
        getTimeline: Y0
      }, Vs.info("Tween API registered.", { types: jc() });
    });
  });
}
a(vA, "registerTweenHooks");
vA();
const EA = P("cinematic.state-allowlist"), SA = {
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
}, TA = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function vm(e) {
  return SA[e] ?? null;
}
a(vm, "getAllowedStateProps");
function Fl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : EA.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
a(Fl, "filterOverrides");
const Em = P("cinematic.state-controller");
function wA(e, t) {
  if (!e) return {};
  const n = {};
  for (const [i, r] of Object.entries(e)) {
    const o = t.get(i);
    if (o)
      if (o.kind === "particles") {
        if (o.target.destroyed) continue;
        const s = {};
        for (const l of Object.keys(r))
          s[l] = o.target[l];
        n[i] = s;
      } else if (o.kind === "multi-placeable") {
        const s = o.placeables[0];
        if (!(s != null && s.doc)) continue;
        const l = {};
        for (const c of Object.keys(r))
          l[c] = foundry.utils.getProperty(s.doc._source, c);
        n[i] = l;
      } else {
        if (!o.doc) continue;
        const s = {};
        for (const l of Object.keys(r))
          s[l] = foundry.utils.getProperty(o.doc._source, l);
        n[i] = s;
      }
  }
  return n;
}
a(wA, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = Fl(s, TA, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = vm(d);
          if (!f) {
            Em.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = Fl(s, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = vm(c);
        if (!u) {
          Em.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
          continue;
        }
        const d = Fl(s, u, `${c} "${o}"`);
        l.doc.updateSource(d), n.push(l.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
a(be, "applyState");
function lr(e, t) {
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
a(lr, "refreshPerceptionIfNeeded");
const Ur = /* @__PURE__ */ new Map();
let CA = 0;
const Bn = P("cinematic.sound");
async function LA(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Bn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const s = t || `__auto_${++CA}`, l = {
    src: n,
    autoplay: !0,
    loop: r,
    volume: i
  };
  let c = null;
  try {
    typeof ((d = (u = foundry == null ? void 0 : foundry.audio) == null ? void 0 : u.AudioHelper) == null ? void 0 : d.play) == "function" ? c = await foundry.audio.AudioHelper.play(l, !1) : typeof ((h = (f = game == null ? void 0 : game.audio) == null ? void 0 : f.constructor) == null ? void 0 : h.play) == "function" ? c = await game.audio.constructor.play(l, !1) : typeof ((m = game == null ? void 0 : game.audio) == null ? void 0 : m.play) == "function" && (c = await game.audio.play(l, !1));
  } catch (g) {
    Bn.error("Failed to play local cinematic sound.", g, { src: n });
    return;
  }
  if (!c) {
    Bn.warn("Audio helper unavailable for local cinematic sound.", { src: n });
    return;
  }
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), Ur.set(s, { sound: c, config: e }), Bn.debug("Playing local cinematic sound.", { src: n, soundId: s, loop: r, volume: i });
}
a(LA, "playLocalSound");
function Jc(e) {
  var i, r;
  const t = Ur.get(e);
  if (!t) {
    Bn.warn("No active cinematic sound for id.", { id: e });
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, s;
      return (s = (o = t.sound).stop) == null ? void 0 : s.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    Bn.warn("Error stopping cinematic sound.", { id: e, error: o });
  }
  Ur.delete(e);
}
a(Jc, "stopCinematicSound");
function IA() {
  var e, t;
  for (const [n, i] of Ur)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Bn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Ur.clear();
}
a(IA, "stopAllCinematicSounds");
const AA = P("cinematic.tween-compiler"), kA = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, OA = /* @__PURE__ */ new Set(["easing"]), MA = /* @__PURE__ */ new Set(["type", "target"]);
function NA(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
a(NA, "resolveTweenTargetParams");
function Ay(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return AA.warn("Tween entry missing type; skipping."), null;
  const o = NA(i, t);
  if (o === null) return null;
  const s = { ...o }, l = {}, c = kA[n];
  for (const [u, d] of Object.entries(r))
    MA.has(u) || (OA.has(u) ? l[u] = d : (c != null && c.has(u), s[u] = d));
  return { type: n, params: s, opts: l };
}
a(Ay, "compileTween");
const On = P("cinematic.timeline-compiler");
function _A(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, l = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw On.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), Oy(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
a(_A, "buildTimeline");
function ky(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            be(r.before, t), lr(r.before, t);
          } catch (o) {
            On.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            be(r.after, t), lr(r.after, t);
          } catch (o) {
            On.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && ky(r.parallel.branches, t);
      }
}
a(ky, "applyParallelStatesForSkip");
function Oy(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && s < r) continue;
      xA(l.sound, t);
      continue;
    }
    if (l.stopSound != null) {
      if (r != null && s < r) continue;
      const c = l.stopSound;
      t.step().before(() => {
        Jc(c);
      });
      continue;
    }
    if (l.delay != null) {
      if (r != null && s < r) continue;
      t.delay(l.delay);
      continue;
    }
    if (l.await != null) {
      if (r != null && s < r) continue;
      t.await(l.await);
      continue;
    }
    if (l.emit != null) {
      if (r != null && s < r) continue;
      t.emit(l.emit);
      continue;
    }
    if (l.parallel) {
      if (r != null && s < r) {
        ky(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => Oy(d, f, n));
      t.parallel(u, {
        join: c.join ?? "all",
        overflow: c.overflow ?? "detach"
      });
      continue;
    }
    if (!l.tweens || !Array.isArray(l.tweens)) {
      On.warn("Timeline entry has no tweens array; skipping.");
      continue;
    }
    if (s++, r != null && s < r) {
      $A(l, n);
      continue;
    }
    PA(l, t, n, s, o);
  }
}
a(Oy, "compileCinematicEntries");
function xA(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    LA(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const s = e.id, l = n;
        o.before(() => {
          setTimeout(() => Jc(s), l);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      Jc(e.id);
    });
  }
}
a(xA, "compileSoundEntry");
function $A(e, t) {
  if (e.before)
    try {
      be(e.before, t), lr(e.before, t);
    } catch (n) {
      On.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      be(e.after, t), lr(e.after, t);
    } catch (n) {
      On.warn("Error applying skipped step.after.", { error: n });
    }
}
a($A, "applySkippedStepState");
function PA(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var l;
    try {
      be(e.before, n), lr(e.before, n);
    } catch (c) {
      throw On.error("Error in step.before callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
  const s = e.duration ?? 500;
  for (const l of e.tweens) {
    const c = Ay(l, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: s });
  }
  o.after(() => {
    var l;
    try {
      e.after && (be(e.after, n), lr(e.after, n)), r == null || r(i);
    } catch (c) {
      throw On.error("Error in step.after callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
}
a(PA, "compileTweenStep");
const FA = ["tag", "tag-all", "id", "tags-any", "tags-all"], DA = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function md(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of FA)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = DA.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
a(md, "parseSelector");
function RA(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
a(RA, "buildSelector");
function My(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
a(My, "buildTagSelector");
const hd = P("placeable-picker.resolver");
function ul(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
a(ul, "normalizePlaceable");
function Ny() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
a(Ny, "getTaggerAPI");
function Mn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = md(e);
  switch (i.type) {
    case "special":
      return HA(i.value);
    case "tag":
      return Sm(i.value, n);
    case "tag-all":
      return Sm(i.value, n);
    case "id":
      return BA(i.value, n);
    case "tags-any":
      return Tm(i.value, n, !0);
    case "tags-all":
      return Tm(i.value, n, !1);
    case "uuid":
      return qA(i.value);
    default:
      return null;
  }
}
a(Mn, "resolveSelector");
function HA(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return hd.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
a(HA, "resolveSpecial");
function Sm(e, t, n) {
  const i = Ny();
  if (!i)
    return hd.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = ul(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(Sm, "resolveTag");
function BA(e, t) {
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
      const o = ul(r);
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
a(BA, "resolveById");
function Tm(e, t, n) {
  const i = Ny();
  if (!i)
    return hd.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = ul(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(Tm, "resolveMultiTag");
function qA(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = ul(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
a(qA, "resolveUUID");
function UA(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
a(UA, "mergeStateMapInto");
function jA(e) {
  const t = {}, n = /* @__PURE__ */ a((i) => UA(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Xc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Xc(e.timeline, t, n);
  return t;
}
a(jA, "gatherAllStateMaps");
function Xc(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Xc(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
a(Xc, "gatherStateMapsFromEntries");
function WA(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && en(e.setup, t), e.landing && en(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && en(i.setup, t), i.landing && en(i.landing, t), i.timeline && Qc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && en(e.setup, t), e.landing && en(e.landing, t), e.timeline && Qc(e.timeline, t);
  return t;
}
a(WA, "collectTargetSelectors");
function en(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
a(en, "addStateSelectors");
function Qc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          Qc(r, t);
        continue;
      }
      if (i.before && en(i.before, t), i.after && en(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
a(Qc, "collectSelectorsFromEntries");
function VA(e) {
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
a(VA, "adaptResolvedCinematicTarget");
function gd(e, {
  collectSelectors: t = WA,
  resolve: n = Mn,
  logger: i = console,
  moduleId: r = _
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), s = [];
  for (const c of t(e)) {
    const u = VA(n(c));
    u ? o.set(c, u) : s.push(c);
  }
  return s.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${s.length} unresolved target(s): ${s.join(", ")}`)), { targets: o, unresolved: s };
}
a(gd, "resolveAllTargets");
function _i(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
a(_i, "validateCinematicStateMap");
function Zc(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const s = e[o], l = `${t}[${o}]`;
    if (!(s.delay != null || s.await != null || s.emit != null) && !(s.transitionTo != null || s.sound != null || s.stopSound != null)) {
      if ((r = s.parallel) != null && r.branches) {
        for (let c = 0; c < s.parallel.branches.length; c++)
          Zc(s.parallel.branches[c], `${l}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if (_i(s.before, `${l}.before`, i), _i(s.after, `${l}.after`, i), s.tweens)
        for (let c = 0; c < s.tweens.length; c++)
          GA(s.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
a(Zc, "validateCinematicEntries");
function GA(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = Tr(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = Ay(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
a(GA, "validateCinematicTween");
function zA(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    KA(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      _i(r.setup, `${o}.setup`, n), _i(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Zc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    _i(e.setup, "setup", n), _i(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Zc(e.timeline, "timeline", t, n);
  return n;
}
a(zA, "validateCinematicDeep");
function KA(e, t) {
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
a(KA, "validateSegmentGraph");
function YA(e, { resolveTargets: t = gd, validate: n = zA } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((s) => ({ path: "targets", level: "warn", message: `Unresolved target: "${s}"` })),
    ...o
  ];
}
a(YA, "collectCinematicValidationIssues");
function JA(e, { escape: t = Ot } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
a(JA, "buildCinematicValidationDialogContent");
function XA({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = YA
} = {}) {
  var s;
  const o = i(e);
  return o.length === 0 ? ((s = n == null ? void 0 : n.info) == null || s.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: JA(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
a(XA, "validateCinematicFromEditor");
async function QA({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "Unsaved Changes",
      content: "<p>You have unsaved cinematic changes.</p>",
      buttons: {
        save: { label: "Save & Close", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ a(() => t("save"), "callback") },
        discard: { label: "Discard", icon: '<i class="fas fa-trash"></i>', callback: /* @__PURE__ */ a(() => t("discard"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ a(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ a(() => t("cancel"), "close")
    }).render(!0);
  });
}
a(QA, "promptUnsavedChangesAction");
async function ZA({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await QA({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
a(ZA, "resolveCinematicEditorClose");
async function ek({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "External Changes Detected",
      content: "<p>The scene's cinematic data was modified externally. Overwrite with your changes?</p>",
      buttons: {
        overwrite: { label: "Overwrite", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ a(() => t("overwrite"), "callback") },
        reload: { label: "Reload", icon: '<i class="fas fa-sync"></i>', callback: /* @__PURE__ */ a(() => t("reload"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ a(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ a(() => t("cancel"), "close")
    }).render(!0);
  });
}
a(ek, "promptExternalChangesAction");
async function tk({
  scene: e,
  state: t,
  loadState: n,
  flushPending: i = null,
  DialogClass: r = globalThis.Dialog,
  notifications: o = ((l) => (l = globalThis.ui) == null ? void 0 : l.notifications)(),
  logger: s = globalThis.console
} = {}) {
  var c, u;
  if (!e || !t) return { status: "missing-scene", state: t };
  if (i == null || i(), t.isStale(e)) {
    const d = await ek({ DialogClass: r });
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
    return (c = s == null ? void 0 : s.error) == null || c.call(s, `${_} | Cinematic save failed`, d), (u = o == null ? void 0 : o.error) == null || u.call(o, "Failed to save cinematic data."), { status: "failed", state: t, error: d };
  }
}
a(tk, "saveCinematicFromEditor");
async function nk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
a(nk, "playCinematicFromEditor");
async function ik({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
a(ik, "resetCinematicTrackingFromEditor");
async function rk({
  data: e,
  clipboard: t = ((o) => (o = globalThis.navigator) == null ? void 0 : o.clipboard)(),
  DialogClass: n = globalThis.Dialog,
  notifications: i = ((s) => (s = globalThis.ui) == null ? void 0 : s.notifications)(),
  escape: r = Ot
} = {}) {
  var c;
  const l = JSON.stringify(e, null, 2);
  try {
    if (!(t != null && t.writeText)) throw new Error("Clipboard API unavailable.");
    return await t.writeText(l), (c = i == null ? void 0 : i.info) == null || c.call(i, "Cinematic JSON copied to clipboard."), { copied: !0, json: l };
  } catch {
    return new n({
      title: "Cinematic JSON",
      content: `<textarea style="width:100%;height:300px;font-family:monospace;font-size:0.8rem">${r(l)}</textarea>`,
      buttons: { ok: { label: "Close" } }
    }).render(!0), { copied: !1, json: l };
  }
}
a(rk, "exportCinematicJsonFromEditor");
const wn = 40, jr = 24, Wr = 50, wm = 50, eu = 60, Gs = 10, Dl = 16, ok = 40, sk = 20, ak = 90, Cm = 70, Lm = 8, Im = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], _y = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, lk = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function Am(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
a(Am, "soundIdFromPath");
function km(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
a(km, "loadAudioDurationMs");
const xy = "cinematic-editor__segment-node--playing", $y = "cinematic-editor__segment-node--gate-waiting";
function pd(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
a(pd, "listSegmentNodes");
function ck(e, t) {
  return pd(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
a(ck, "findSegmentNode");
function Om(e, t) {
  var n;
  for (const i of pd(e))
    i.classList.toggle(xy, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
a(Om, "markPlayingSegment");
function Mm(e, t, n) {
  var i;
  (i = ck(e, t)) == null || i.classList.toggle($y, n);
}
a(Mm, "setSegmentGateWaiting");
function uk(e) {
  for (const t of pd(e))
    t.classList.remove(xy, $y);
}
a(uk, "clearPlaybackSegmentClasses");
var ot, Qn, un, st, Zn, To, dn, zi, wo, At, nu, _r;
const sf = class sf {
  constructor({
    getRoot: t,
    getActiveSegmentName: n,
    switchSegment: i,
    now: r = /* @__PURE__ */ a(() => {
      var l, c;
      return ((c = (l = globalThis.performance) == null ? void 0 : l.now) == null ? void 0 : c.call(l)) ?? Date.now();
    }, "now"),
    requestAnimationFrameFn: o = /* @__PURE__ */ a((l) => {
      var c;
      return (c = globalThis.requestAnimationFrame) == null ? void 0 : c.call(globalThis, l);
    }, "requestAnimationFrameFn"),
    cancelAnimationFrameFn: s = /* @__PURE__ */ a((l) => {
      var c;
      return (c = globalThis.cancelAnimationFrame) == null ? void 0 : c.call(globalThis, l);
    }, "cancelAnimationFrameFn")
  } = {}) {
    O(this, At);
    O(this, ot, null);
    O(this, Qn, null);
    O(this, un, null);
    O(this, st);
    O(this, Zn);
    O(this, To);
    O(this, dn);
    O(this, zi);
    O(this, wo);
    A(this, st, t), A(this, Zn, n), A(this, To, i), A(this, dn, r), A(this, zi, o), A(this, wo, s);
  }
  restoreAfterRender() {
    var i;
    if (!y(this, Qn) || (Om(y(this, st).call(this), y(this, Qn)), ((i = y(this, ot)) == null ? void 0 : i.segmentName) !== y(this, Zn).call(this))) return;
    const t = y(this, dn).call(this) - y(this, ot).startTime;
    y(this, ot).durationMs - t > 0 && N(this, At, nu).call(this, y(this, ot).durationMs, y(this, ot).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        A(this, Qn, t.segmentName), t.segmentName !== y(this, Zn).call(this) ? (n = y(this, To)) == null || n.call(this, t.segmentName) : Om(y(this, st).call(this), t.segmentName);
        break;
      case "gate-wait":
        Mm(y(this, st).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        Mm(y(this, st).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        A(this, ot, { segmentName: t.segmentName, startTime: y(this, dn).call(this), durationMs: t.durationMs }), t.segmentName === y(this, Zn).call(this) && N(this, At, nu).call(this, t.durationMs);
        break;
      case "timeline-end":
        N(this, At, _r).call(this), A(this, ot, null);
        break;
      case "playback-end":
        N(this, At, _r).call(this), A(this, ot, null), A(this, Qn, null), uk(y(this, st).call(this));
        break;
    }
  }
  dispose() {
    N(this, At, _r).call(this);
  }
};
ot = new WeakMap(), Qn = new WeakMap(), un = new WeakMap(), st = new WeakMap(), Zn = new WeakMap(), To = new WeakMap(), dn = new WeakMap(), zi = new WeakMap(), wo = new WeakMap(), At = new WeakSet(), nu = /* @__PURE__ */ a(function(t, n = null) {
  var u, d;
  N(this, At, _r).call(this);
  const i = y(this, st).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const s = n ?? y(this, dn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ a(() => {
    const f = y(this, dn).call(this) - s, h = Math.min(f / t, 1), m = Wr + h * (l - Wr);
    r.style.left = `${m}px`, h < 1 && A(this, un, y(this, zi).call(this, c));
  }, "tick");
  A(this, un, y(this, zi).call(this, c));
}, "#startCursorAnimation"), _r = /* @__PURE__ */ a(function() {
  var n, i;
  y(this, un) && (y(this, wo).call(this, y(this, un)), A(this, un, null));
  const t = (i = (n = y(this, st).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), a(sf, "CinematicEditorPlaybackController");
let tu = sf;
var ei, Co, Lo, Ki;
const af = class af {
  constructor({
    getApi: t = /* @__PURE__ */ a(() => {
      var r, o, s, l, c;
      return (c = (l = (s = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : s.call(o, _)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    O(this, ei, null);
    O(this, Co);
    O(this, Lo);
    O(this, Ki);
    A(this, Co, t), A(this, Lo, n), A(this, Ki, i);
  }
  bind() {
    var n, i, r, o;
    if (y(this, ei)) return;
    const t = y(this, Co).call(this);
    t != null && t.onPlaybackProgress ? (A(this, ei, t.onPlaybackProgress((s) => {
      var l;
      return (l = y(this, Lo)) == null ? void 0 : l.call(this, s);
    })), (i = (n = y(this, Ki)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = y(this, Ki)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = y(this, ei)) == null || t.call(this), A(this, ei, null);
  }
};
ei = new WeakMap(), Co = new WeakMap(), Lo = new WeakMap(), Ki = new WeakMap(), a(af, "CinematicPlaybackSubscriptionController");
let iu = af;
var Yi, Ji, Xi, Io;
const lf = class lf {
  constructor({
    getRoot: t,
    getBody: n = /* @__PURE__ */ a(() => {
      var r;
      return ((r = globalThis.document) == null ? void 0 : r.body) ?? null;
    }, "getBody"),
    getViewportHeight: i = /* @__PURE__ */ a(() => {
      var r;
      return ((r = globalThis.window) == null ? void 0 : r.innerHeight) ?? 0;
    }, "getViewportHeight")
  } = {}) {
    O(this, Yi, null);
    O(this, Ji);
    O(this, Xi);
    O(this, Io);
    A(this, Ji, t), A(this, Xi, n), A(this, Io, i);
  }
  get state() {
    return y(this, Yi);
  }
  show(t, n, i) {
    var u;
    const r = y(this, Ji).call(this), o = y(this, Xi).call(this), s = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!s || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(s), s.style.display = "", s.style.position = "fixed", s.style.left = `${l.left}px`;
    const c = s.offsetHeight || 200;
    l.bottom + 4 + c > y(this, Io).call(this) ? s.style.top = `${l.top - c - 4}px` : s.style.top = `${l.bottom + 4}px`, A(this, Yi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, s;
    const t = y(this, Ji).call(this), n = y(this, Xi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    A(this, Yi, null);
  }
};
Yi = new WeakMap(), Ji = new WeakMap(), Xi = new WeakMap(), Io = new WeakMap(), a(lf, "CinematicInsertMenuController");
let ru = lf;
function _n(e) {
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
a(_n, "parseEntryPath");
function dl(e, t) {
  var i, r, o, s;
  const n = _n(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (s = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : s[n.branchEntryIndex] : null : null;
}
a(dl, "getEntryAtPath");
function Nm(e) {
  const t = _n(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
a(Nm, "getTimelineIndexFromPath");
function dk(e) {
  var o, s;
  const t = /* @__PURE__ */ new Set(), i = (o = e.data.cinematics) == null ? void 0 : o[e.activeCinematicName];
  if (!i) return 0;
  function r(l) {
    var c;
    for (const u of l ?? []) {
      if (u.tweens)
        for (const d of u.tweens)
          d.target && t.add(d.target);
      if (u.before) for (const d of Object.keys(u.before)) t.add(d);
      if (u.after) for (const d of Object.keys(u.after)) t.add(d);
      if ((c = u.parallel) != null && c.branches)
        for (const d of u.parallel.branches) r(d);
    }
  }
  if (a(r, "collectFromTimeline"), i.segments)
    for (const l of Object.values(i.segments)) {
      if (l.setup) for (const c of Object.keys(l.setup)) t.add(c);
      if (l.landing) for (const c of Object.keys(l.landing)) t.add(c);
      (s = l.gate) != null && s.target && t.add(l.gate.target), r(l.timeline);
    }
  else {
    if (i.setup) for (const l of Object.keys(i.setup)) t.add(l);
    if (i.landing) for (const l of Object.keys(i.landing)) t.add(l);
    r(i.timeline);
  }
  return t.size;
}
a(dk, "countUniqueTargets");
function fk(e, t) {
  var i, r, o;
  const n = _n(e);
  if (!n) return 0;
  if (n.type === "timeline") {
    let s = 0;
    for (let l = 0; l <= n.index; l++) {
      const c = t.timeline[l];
      c && c.delay == null && c.emit == null && c.parallel == null && c.sound == null && c.stopSound == null && s++;
    }
    return s;
  }
  if (n.type === "branch") {
    const s = ((o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) ?? [];
    let l = 0;
    for (let c = 0; c <= n.branchEntryIndex; c++) {
      const u = s[c];
      u && u.delay == null && u.emit == null && u.sound == null && u.stopSound == null && l++;
    }
    return l;
  }
  return 0;
}
a(fk, "stepNumberForPath");
function mk(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
a(mk, "buildSetupDetail");
function hk(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
a(hk, "buildLandingDetail");
function gk(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
a(gk, "buildDelayDetail");
function pk(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
a(pk, "buildEmitDetail");
function yk(e) {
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
a(yk, "buildSoundDetail");
function bk(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
a(bk, "buildStopSoundDetail");
function vk(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var E, T;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, p = u.stopSound != null, v = !f && !h && !m && !g && !p;
      let b, S;
      return f ? (b = `${u.delay}ms`, S = "delay") : h ? (b = "Await", S = ((E = u.await) == null ? void 0 : E.event) ?? "click") : m ? (b = "Emit", S = u.emit || "(unnamed)") : g ? (b = "Sound", S = (u.sound.src || "").split("/").pop() || "(none)") : p ? (b = "Stop Sound", S = u.stopSound || "(no id)") : (b = "Step", S = `${((T = u.tweens) == null ? void 0 : T.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: p, isStep: v, label: b, sub: S };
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
a(vk, "buildParallelDetail");
function Ek(e, t, n, i) {
  const r = cd(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = Im.find((b) => b.value === h), g = _y[h], p = (g == null ? void 0 : g.form) ?? "prop", v = c.mode ?? "oklch";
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
      typeOptions: Im.map((b) => ({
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
  }), s = Object.keys(e.before ?? {}), l = Object.keys(e.after ?? {});
  return {
    type: "step",
    isStep: !0,
    isDelay: !1,
    stepNumber: fk(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
a(Ek, "buildStepDetail");
function Sk(e, { state: t, expandedTweens: n }) {
  const i = _n(e);
  if (!i) return null;
  if (i.type === "setup") return mk(t);
  if (i.type === "landing") return hk(t);
  const r = dl(e, t);
  return r ? r.delay != null ? gk(r) : r.emit != null ? pk(r) : r.sound != null ? yk(r) : r.stopSound != null ? bk(r) : r.parallel != null && i.type === "timeline" ? vk(r) : Ek(r, e, n, t) : null;
}
a(Sk, "buildDetail");
const yd = 5, _m = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function bd(e) {
  var p;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: s = [] } = e;
  if (!s.some(
    (v) => {
      var b;
      return v.await != null && _m.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const v = s.filter((E) => E.transitionTo == null), b = s.find((E) => E.transitionTo != null), S = { timeline: v };
    if (r && Object.keys(r).length && (S.setup = r), o && Object.keys(o).length && (S.landing = o), b) {
      const E = b.transitionTo;
      E.scene && E.cinematic && (S.next = { segment: E.cinematic, scene: E.scene });
    }
    return {
      trigger: t,
      tracking: n,
      ...i ? { synchronized: i } : {},
      entry: "main",
      segments: { main: S }
    };
  }
  const c = {};
  let u = [], d = 1, f = null;
  const h = [];
  function m() {
    const v = `segment-${d++}`, b = { timeline: [...u] };
    return f && (b.gate = f), c[v] = b, h.push(v), u = [], f = null, v;
  }
  a(m, "flushSegment");
  for (const v of s)
    if (v.transitionTo == null) {
      if (v.await != null && _m.has(((p = v.await) == null ? void 0 : p.event) ?? "click")) {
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
a(bd, "migrateCinematicV3ToV4");
function vd(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = Py(i.timeline));
  return t;
}
a(vd, "migrateCinematicV4ToV5");
function Zo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
a(Zo, "stripTween");
function Py(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => Py(c)
      );
      t.push({ ...r, parallel: { ...r.parallel, branches: l } });
      continue;
    }
    if (!((i = r.tweens) != null && i.length)) {
      t.push({ duration: 500, ...r });
      continue;
    }
    const o = [], s = [];
    for (const l of r.tweens)
      l.detach ? s.push(l) : o.push(l);
    if (s.length === 0) {
      const l = Math.max(500, ...r.tweens.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: c.map(Zo)
      });
    } else if (o.length === 0) {
      const l = Math.max(500, ...s.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: s.map(Zo)
      });
    } else {
      const l = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...s.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: l, tweens: o.map(Zo) }],
            [{ duration: c, tweens: s.map(Zo) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
a(Py, "migrateTimelineEntriesV5");
function Ed() {
  return { timeline: [] };
}
a(Ed, "emptyCinematicSegment");
function Sd() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: Ed()
    }
  };
}
a(Sd, "emptyCinematic");
function Tk() {
  return {
    version: yd,
    cinematics: {
      default: Sd()
    }
  };
}
a(Tk, "emptyCinematicState");
function wk(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
a(wk, "getInitialSegmentName");
function Ck(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = bd(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = vd(o);
    n.version = yd;
  }
  return { data: n, loadedHash: i };
}
a(Ck, "migrateCinematicFlagData");
function Lk({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
a(Lk, "isCinematicFlagStale");
function Ik(e, t, n, { clone: i }) {
  var r, o, s;
  return (s = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && s[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
a(Ik, "switchActiveSegment");
function Ak(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const s = r(e), l = s.cinematics[t];
  if (l.segments[n] = Ed(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: s,
    activeSegmentName: n
  };
}
a(Ak, "addSegmentToCinematic");
function kk(e, t, n, i, { clone: r }) {
  var d, f, h;
  const o = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (Object.keys((o == null ? void 0 : o.segments) ?? {}).length <= 1 || !((f = o == null ? void 0 : o.segments) != null && f[i])) return null;
  const l = r(e), c = l.cinematics[t], u = c.segments[i].next;
  for (const m of Object.values(c.segments))
    (m.next === i || typeof m.next == "object" && ((h = m.next) == null ? void 0 : h.segment) === i) && (m.next = u ?? void 0, m.next || delete m.next);
  return delete c.segments[i], c.entry === i && (c.entry = Object.keys(c.segments)[0]), {
    data: l,
    activeSegmentName: n === i ? c.entry : n
  };
}
a(kk, "removeSegmentFromCinematic");
function Ok(e, t, n, i, r, { clone: o }) {
  var d, f, h, m;
  const s = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (!i || !r || i === r || !((f = s == null ? void 0 : s.segments) != null && f[i]) || (h = s == null ? void 0 : s.segments) != null && h[r]) return null;
  const l = o(e), c = l.cinematics[t], u = {};
  for (const [g, p] of Object.entries(c.segments))
    u[g === i ? r : g] = p;
  c.segments = u;
  for (const g of Object.values(c.segments))
    g.next === i ? g.next = r : typeof g.next == "object" && ((m = g.next) == null ? void 0 : m.segment) === i && (g.next.segment = r);
  return c.entry === i && (c.entry = r), {
    data: l,
    activeSegmentName: n === i ? r : n
  };
}
a(Ok, "renameSegmentInCinematic");
function Mk(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
a(Mk, "switchActiveCinematic");
function Nk(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = Sd(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
a(Nk, "addCinematicToList");
function _k(e, t, n, { clone: i }) {
  var c;
  if (Object.keys((e == null ? void 0 : e.cinematics) ?? {}).length <= 1 || !((c = e == null ? void 0 : e.cinematics) != null && c[n])) return null;
  const o = i(e);
  delete o.cinematics[n];
  const s = t === n ? Object.keys(o.cinematics)[0] : t, l = o.cinematics[s];
  return {
    data: o,
    activeCinematicName: s,
    activeSegmentName: (l == null ? void 0 : l.entry) ?? "main"
  };
}
a(_k, "removeCinematicFromList");
function xk(e, t, n, i, r, { clone: o }) {
  var u, d;
  if (!i || !r || i === r || !((u = e == null ? void 0 : e.cinematics) != null && u[i]) || (d = e == null ? void 0 : e.cinematics) != null && d[r]) return null;
  const s = o(e), l = {};
  for (const [f, h] of Object.entries(s.cinematics))
    l[f === i ? r : f] = h;
  return s.cinematics = l, {
    data: s,
    activeCinematicName: t === i ? r : t,
    activeSegmentName: n
  };
}
a(xk, "renameCinematicInList");
const Fy = { duration: 1e3, tweens: [] }, $k = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, Pk = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function Fk(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
a(Fk, "insertTimelineEntry");
function Dk(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
a(Dk, "moveTimelineEntry");
function Rk(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
a(Rk, "removeTimelineEntry");
function Hk(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
a(Hk, "updateTimelineEntry");
function Bk(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
a(Bk, "mutateTimelineEntry");
function qk(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...Pk }]
  };
}
a(qk, "addTweenToEntry");
function Uk(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
a(Uk, "updateEntryTween");
function jk(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
a(jk, "removeEntryTween");
function Wk(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
a(Wk, "setEntryDuration");
function Vk(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
a(Vk, "addParallelBranch");
function Gk(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
a(Gk, "removeParallelBranch");
function zk(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Fy, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(zk, "addParallelBranchEntry");
function Kk(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((s, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(Kk, "removeParallelBranchEntry");
function Yk(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((s, l) => l !== t ? s : s.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
a(Yk, "updateParallelBranchEntry");
function Jk(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, s) => {
    if (s !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
a(Jk, "moveParallelBranchEntry");
function Xk(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
a(Xk, "removeUndefinedProperties");
function Qk(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
a(Qk, "patchActiveCinematic");
function wr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const s = r(e), l = s.cinematics[t].segments[n];
  return Object.assign(l, i), Xk(l), { data: s };
}
a(wr, "patchActiveSegment");
function xt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const s = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!s || i < 0 || i >= s.timeline.length) return null;
  const l = Bk(s.timeline, i, r, o);
  return wr(e, t, n, { timeline: l }, { clone: o });
}
a(xt, "mutateActiveSegmentTimelineEntry");
function fl(e, t, n) {
  var i, r, o, s;
  return ((s = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : s.timeline) ?? null;
}
a(fl, "getActiveTimeline");
function Cr(e, t, n, i, r, { clone: o }) {
  const s = fl(e, t, n);
  return s ? wr(
    e,
    t,
    n,
    { timeline: Fk(s, i, r) },
    { clone: o }
  ) : null;
}
a(Cr, "insertActiveTimelineEntry");
function Zk(e, t, n, i = -1, { clone: r }) {
  return Cr(e, t, n, { ...Fy, tweens: [] }, i, { clone: r });
}
a(Zk, "addStepEntry");
function eO(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return Cr(e, t, n, { delay: r }, i, { clone: o });
}
a(eO, "addDelayEntry");
function tO(e, t, n, i = -1, r = "", { clone: o }) {
  return Cr(e, t, n, { emit: r }, i, { clone: o });
}
a(tO, "addEmitEntry");
function nO(e, t, n, i = -1, { clone: r }) {
  return Cr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
a(nO, "addParallelEntry");
function iO(e, t, n, i = -1, r = null, { clone: o }) {
  return Cr(e, t, n, { sound: r ?? { ...$k } }, i, { clone: o });
}
a(iO, "addSoundEntry");
function rO(e, t, n, i = -1, r = "", { clone: o }) {
  return Cr(e, t, n, { stopSound: r }, i, { clone: o });
}
a(rO, "addStopSoundEntry");
function oO(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const s = fl(e, t, n);
  if (!s) return null;
  const l = Dk(s, i, r);
  return l === s ? null : wr(e, t, n, { timeline: l }, { clone: o });
}
a(oO, "moveActiveTimelineEntry");
function sO(e, t, n, i, { clone: r }) {
  const o = fl(e, t, n);
  if (!o) return null;
  const s = Rk(o, i);
  return s === o ? null : wr(e, t, n, { timeline: s }, { clone: r });
}
a(sO, "removeActiveTimelineEntry");
function aO(e, t, n, i, r, { clone: o }) {
  const s = fl(e, t, n);
  return s ? wr(
    e,
    t,
    n,
    { timeline: Hk(s, i, r, o) },
    { clone: o }
  ) : null;
}
a(aO, "updateActiveTimelineEntry");
function lO(e, t, n, i, r = null, { clone: o }) {
  return xt(e, t, n, i, (s) => qk(s, r), { clone: o });
}
a(lO, "addTweenToActiveEntry");
function cO(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => Uk(l, r, o), { clone: s });
}
a(cO, "updateActiveEntryTween");
function uO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => jk(s, r), { clone: o });
}
a(uO, "removeActiveEntryTween");
function dO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => Wk(s, r), { clone: o });
}
a(dO, "updateActiveStepDuration");
function fO(e, t, n, i, { clone: r }) {
  return xt(e, t, n, i, Vk, { clone: r });
}
a(fO, "addActiveParallelBranch");
function mO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => Gk(s, r), { clone: o });
}
a(mO, "removeActiveParallelBranch");
function hO(e, t, n, i, r, o = null, { clone: s }) {
  return xt(e, t, n, i, (l) => zk(l, r, o), { clone: s });
}
a(hO, "addActiveParallelBranchEntry");
function gO(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => Kk(l, r, o), { clone: s });
}
a(gO, "removeActiveParallelBranchEntry");
function pO(e, t, n, i, r, o, s, { clone: l }) {
  return xt(
    e,
    t,
    n,
    i,
    (c) => Yk(c, r, o, s, l),
    { clone: l }
  );
}
a(pO, "updateActiveParallelBranchEntry");
function yO(e, t, n, i, r, o, s, { clone: l }) {
  return o === s ? null : xt(
    e,
    t,
    n,
    i,
    (c) => Jk(c, r, o, s),
    { clone: l }
  );
}
a(yO, "moveActiveParallelBranchEntry");
const xm = P("cinematic.state"), bO = yd;
var re, pe, Ve, Qi, H, Pt, vs, $n, oe, Be;
const Fi = class Fi {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, H);
    O(this, re);
    O(this, pe);
    O(this, Ve);
    O(this, Qi);
    A(this, re, t ?? Fi.empty()), A(this, pe, i), A(this, Qi, n), A(this, Ve, wk(y(this, re), y(this, pe), r));
  }
  static empty() {
    return Tk();
  }
  static emptyCinematic() {
    return Sd();
  }
  static emptySegment() {
    return Ed();
  }
  static migrateV3toV4(t) {
    return bd(t);
  }
  static migrateV4toV5(t) {
    return vd(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(_, "cinematic"), { data: r, loadedHash: o } = Ck(i, { clone: foundry.utils.deepClone });
    return new Fi(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(_, "cinematic");
    return Lk({
      loadedHash: y(this, Qi),
      currentFlag: n,
      objectsEqual: foundry.utils.objectsEqual
    });
  }
  // ── Read ──────────────────────────────────────────────────────────────
  get data() {
    return y(this, re);
  }
  get trigger() {
    return y(this, H, Pt).trigger;
  }
  get tracking() {
    return y(this, H, Pt).tracking;
  }
  get synchronized() {
    return y(this, H, Pt).synchronized ?? !1;
  }
  get activeCinematicName() {
    return y(this, pe);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return y(this, H, Pt).segments;
  }
  get entry() {
    return y(this, H, Pt).entry;
  }
  get activeSegmentName() {
    return y(this, Ve);
  }
  get activeSegment() {
    var t;
    return ((t = y(this, H, Pt).segments) == null ? void 0 : t[y(this, Ve)]) ?? null;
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
    const n = Mk(y(this, re), t, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, n);
  }
  addCinematic(t) {
    const n = Nk(y(this, re), t, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, n);
  }
  removeCinematic(t) {
    const n = _k(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, n);
  }
  renameCinematic(t, n) {
    const i = xk(y(this, re), y(this, pe), y(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return N(this, H, vs).call(this, { trigger: t });
  }
  setTracking(t) {
    return N(this, H, vs).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return N(this, H, vs).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return N(this, H, $n).call(this, { setup: t });
  }
  setLanding(t) {
    return N(this, H, $n).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = Ik(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, n);
  }
  addSegment(t, n = null) {
    const i = Ak(y(this, re), y(this, pe), t, n, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, i);
  }
  removeSegment(t) {
    const n = kk(y(this, re), y(this, pe), y(this, Ve), t, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, n);
  }
  renameSegment(t, n) {
    const i = Ok(y(this, re), y(this, pe), y(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return N(this, H, Be).call(this, i);
  }
  setSegmentGate(t) {
    return N(this, H, $n).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return N(this, H, $n).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return N(this, H, $n).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return N(this, H, $n).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(y(this, H, Pt).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return N(this, H, oe).call(this, Zk, t);
  }
  addDelay(t = -1, n = 1e3) {
    return N(this, H, oe).call(this, eO, t, n);
  }
  addAwait(t = -1, n = null) {
    return xm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return N(this, H, oe).call(this, tO, t, n);
  }
  addParallel(t = -1) {
    return N(this, H, oe).call(this, nO, t);
  }
  addTransitionTo(t = -1, n = null) {
    return xm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return N(this, H, oe).call(this, iO, t, n);
  }
  addStopSound(t = -1, n = "") {
    return N(this, H, oe).call(this, rO, t, n);
  }
  moveEntry(t, n) {
    return N(this, H, oe).call(this, oO, t, n);
  }
  removeEntry(t) {
    return N(this, H, oe).call(this, sO, t);
  }
  updateEntry(t, n) {
    return N(this, H, oe).call(this, aO, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return N(this, H, oe).call(this, lO, t, n);
  }
  updateTween(t, n, i) {
    return N(this, H, oe).call(this, cO, t, n, i);
  }
  removeTween(t, n) {
    return N(this, H, oe).call(this, uO, t, n);
  }
  updateStepDuration(t, n) {
    return N(this, H, oe).call(this, dO, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return N(this, H, oe).call(this, fO, t);
  }
  removeBranch(t, n) {
    return N(this, H, oe).call(this, mO, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return N(this, H, oe).call(this, hO, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return N(this, H, oe).call(this, gO, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return N(this, H, oe).call(this, pO, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return N(this, H, oe).call(this, yO, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(y(this, re)), version: bO };
    await t.setFlag(_, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(y(this, H, Pt));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(y(this, re));
  }
};
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Qi = new WeakMap(), H = new WeakSet(), Pt = /* @__PURE__ */ a(function() {
  return y(this, re).cinematics[y(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
vs = /* @__PURE__ */ a(function(t) {
  const n = Qk(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
  return N(this, H, Be).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
$n = /* @__PURE__ */ a(function(t) {
  const n = wr(y(this, re), y(this, pe), y(this, Ve), t, { clone: foundry.utils.deepClone });
  return N(this, H, Be).call(this, n);
}, "#cloneActiveSegment"), oe = /* @__PURE__ */ a(function(t, ...n) {
  return N(this, H, Be).call(this, t(
    y(this, re),
    y(this, pe),
    y(this, Ve),
    ...n,
    { clone: foundry.utils.deepClone }
  ));
}, "#timelineAction"), Be = /* @__PURE__ */ a(function(t) {
  return t ? new Fi(t.data, {
    loadedHash: y(this, Qi),
    cinematicName: t.activeCinematicName ?? y(this, pe),
    segmentName: t.activeSegmentName ?? y(this, Ve)
  }) : this;
}, "#fromMutationResult"), a(Fi, "CinematicState");
let mi = Fi;
function vO({ state: e, mutate: t }) {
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
        callback: /* @__PURE__ */ a((n) => {
          var r, o, s, l;
          const i = n.find("#cinematic-import-json").val();
          try {
            const c = JSON.parse(i);
            if (typeof c != "object" || c === null || Array.isArray(c))
              throw new Error("Expected a JSON object");
            if (c.cinematics)
              t(() => new mi(c));
            else if (c.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: c } };
              t(() => new mi(u, { cinematicName: e.activeCinematicName }));
            } else if (c.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: c } };
              t(() => new mi(u, { cinematicName: e.activeCinematicName }));
            } else
              throw new Error("Expected v3/v4 wrapper or single cinematic with 'segments' or 'timeline'");
            (o = (r = ui.notifications) == null ? void 0 : r.info) == null || o.call(r, "Cinematic JSON imported.");
          } catch (c) {
            (l = (s = ui.notifications) == null ? void 0 : s.error) == null || l.call(s, `Import failed: ${c.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "import"
  }).render(!0);
}
a(vO, "showImportDialog");
function zs(e, { state: t, mutate: n }) {
  const i = e === "setup" ? t.setup : t.landing, r = JSON.stringify(i ?? {}, null, 2);
  new Dialog({
    title: `Edit ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${Ot(r)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ a((o) => {
          var l, c;
          const s = o.find("#cinematic-json-edit").val();
          try {
            const u = JSON.parse(s);
            n(e === "setup" ? (d) => d.setSetup(u) : (d) => d.setLanding(u));
          } catch (u) {
            (c = (l = ui.notifications) == null ? void 0 : l.error) == null || c.call(l, `Invalid JSON: ${u.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "save"
  }).render(!0);
}
a(zs, "showEditJsonDialog");
function $m(e, { selectedPath: t, state: n, mutate: i }) {
  const r = dl(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, s = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${Ot(s)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ a((l) => {
          var u, d;
          const c = l.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(c), h = _n(t);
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
a($m, "showEditStepStateDialog");
function EO({ selectedPath: e, state: t, mutate: n }) {
  const i = _n(e);
  if (!i || i.type !== "timeline") return;
  const r = t.timeline[i.index];
  if (!(r != null && r.parallel)) return;
  const o = JSON.stringify(r.parallel.branches ?? [], null, 2);
  new Dialog({
    title: "Edit Parallel Branches",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON array of branch timelines:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem">${Ot(o)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ a((s) => {
          var c, u;
          const l = s.find("#cinematic-json-edit").val();
          try {
            const d = JSON.parse(l);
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
a(EO, "showEditParallelJsonDialog");
function SO({
  getState: e,
  getSelectedPath: t,
  getScene: n,
  getExpandedTweens: i,
  getInsertMenuState: r,
  mutate: o,
  setSelectedPath: s,
  render: l,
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
  exportJSON: S,
  validate: E,
  undo: T,
  redo: I,
  importJSON: w = /* @__PURE__ */ a(() => vO({ state: e(), mutate: o }), "importJSON")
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
    render: l,
    switchCinematic: c,
    selectSegment: u,
    addSegment: /* @__PURE__ */ a((L) => o((k) => k.addSegment(L, k.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ a((L) => o((k) => k.removeSegment(L)), "removeSegment"),
    renameSegment: /* @__PURE__ */ a((L, k) => o((M) => M.renameSegment(L, k)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ a((L) => o((k) => k.setSegmentGate(L)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ a((L) => o((k) => k.setSegmentNext(L)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: _n,
    getEntryAtPath: /* @__PURE__ */ a((L) => dl(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: p,
    play: v,
    resetTracking: b,
    exportJSON: S,
    validate: E,
    importJSON: w,
    undo: T,
    redo: I
  };
}
a(SO, "createCinematicEditorEventContext");
var ti, Ao, ko, Vt, Ba, Dy;
const cf = class cf {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    O(this, Ba);
    O(this, ti);
    O(this, Ao);
    O(this, ko);
    O(this, Vt, null);
    A(this, ti, t), A(this, Ao, n), A(this, ko, i);
  }
  bind() {
    var t;
    y(this, Vt) || !((t = y(this, ti)) != null && t.addEventListener) || (A(this, Vt, (n) => N(this, Ba, Dy).call(this, n)), y(this, ti).addEventListener("keydown", y(this, Vt)));
  }
  dispose() {
    var t, n;
    y(this, Vt) && ((n = (t = y(this, ti)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", y(this, Vt)), A(this, Vt, null));
  }
};
ti = new WeakMap(), Ao = new WeakMap(), ko = new WeakMap(), Vt = new WeakMap(), Ba = new WeakSet(), Dy = /* @__PURE__ */ a(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = y(this, Ao)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = y(this, ko)) == null || i.call(this)));
}, "#handleKeydown"), a(cf, "EditorKeyboardShortcutController");
let ou = cf;
function TO(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = _n(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = dl(t, e);
    if (!o) return { state: e, applied: !1 };
    const s = (o.tweens ?? []).map((l, c) => c === n ? { ...l, ...i } : l);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
a(TO, "applyTweenChangeToState");
var Ee, $e, Oo;
const uf = class uf {
  constructor(t = 50) {
    O(this, Ee, []);
    O(this, $e, -1);
    O(this, Oo);
    A(this, Oo, t);
  }
  get canUndo() {
    return y(this, $e) >= 0;
  }
  get canRedo() {
    return y(this, $e) < y(this, Ee).length - 2;
  }
  reset() {
    A(this, Ee, []), A(this, $e, -1);
  }
  record(t) {
    A(this, Ee, y(this, Ee).slice(0, y(this, $e) + 1)), y(this, Ee).push(t), y(this, Ee).length > y(this, Oo) && y(this, Ee).shift(), A(this, $e, y(this, Ee).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    y(this, $e) === y(this, Ee).length - 1 && y(this, Ee).push(t);
    const n = y(this, Ee)[y(this, $e)];
    return Tl(this, $e)._--, n;
  }
  redo() {
    return this.canRedo ? (Tl(this, $e)._++, y(this, Ee)[y(this, $e) + 1]) : null;
  }
};
Ee = new WeakMap(), $e = new WeakMap(), Oo = new WeakMap(), a(uf, "EditorHistoryStack");
let su = uf;
var at, fn, Mo, No, _o, xo;
const df = class df {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    O(this, at, null);
    O(this, fn, null);
    O(this, Mo);
    O(this, No);
    O(this, _o);
    O(this, xo);
    A(this, Mo, t), A(this, No, n), A(this, _o, i), A(this, xo, r);
  }
  get hasPending() {
    return y(this, at) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (A(this, at, {
      ...y(this, at) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = y(this, at)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), A(this, fn, y(this, No).call(this, () => {
      A(this, fn, null), this.flush();
    }, y(this, Mo))));
  }
  flush() {
    var n;
    if (!y(this, at)) return null;
    const t = y(this, at);
    return A(this, at, null), (n = y(this, xo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    y(this, fn) !== null && (y(this, _o).call(this, y(this, fn)), A(this, fn, null));
  }
  dispose() {
    this.cancelTimer(), A(this, at, null);
  }
};
at = new WeakMap(), fn = new WeakMap(), Mo = new WeakMap(), No = new WeakMap(), _o = new WeakMap(), xo = new WeakMap(), a(df, "EditorTweenChangeBuffer");
let au = df;
function Ry(e) {
  return Math.max(500, e.duration ?? 500);
}
a(Ry, "computeStepDuration");
function wO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      o += Hy(s);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
a(wO, "computeParallelDuration");
function Hy(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? wO(e) : Ry(e);
}
a(Hy, "computeTimelineEntryDuration");
function Td(e = []) {
  return e.reduce((t, n) => t + Hy(n), 0);
}
a(Td, "computeTotalDuration");
function CO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
a(CO, "formatDuration");
function LO(e, t) {
  var m, g, p, v;
  const n = e.segments ?? {}, i = e.entry ?? "main", r = Object.keys(n);
  if (r.length === 0)
    return { nodes: [], edges: [], totalWidthPx: 0 };
  const o = /* @__PURE__ */ new Set(), s = [];
  let l = i;
  for (; l && typeof l == "string" && n[l] && !o.has(l); )
    o.add(l), s.push(l), l = n[l].next;
  for (const b of r)
    o.has(b) || s.push(b);
  const c = [];
  let u = Lm;
  for (const b of s) {
    const S = n[b], E = Td(S.timeline ?? []), T = CO(E), I = b === i, w = b === t, L = !o.has(b), k = ak;
    c.push({
      name: b,
      durationMs: E,
      durationLabel: T,
      isEntry: I,
      isActive: w,
      isOrphan: L,
      leftPx: u,
      widthPx: k,
      hasGate: !!S.gate,
      gateEvent: ((m = S.gate) == null ? void 0 : m.event) ?? null
    }), u += k + Cm;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of s) {
    const S = n[b];
    if (!S.next) continue;
    const E = typeof S.next == "string" ? S.next : (g = S.next) == null ? void 0 : g.segment;
    if (!E) continue;
    const T = f.get(b), I = f.get(E);
    if (!T || !I) continue;
    const w = n[E], L = ((p = w == null ? void 0 : w.gate) == null ? void 0 : p.event) ?? null, k = typeof S.next == "object" && ((v = S.next) == null ? void 0 : v.scene);
    d.push({
      fromName: b,
      toName: E,
      gateLabel: L,
      isCrossScene: k,
      fromRightPx: T.leftPx + T.widthPx,
      toLeftPx: I.leftPx
    });
  }
  const h = u - Cm + Lm;
  return { nodes: c, edges: d, totalWidthPx: h };
}
a(LO, "computeSegmentGraph");
function IO(e) {
  return { stepDuration: Ry(e), detachOverflow: 0 };
}
a(IO, "computeStepDurations");
function AO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
a(AO, "computeSwimlaneScale");
function kO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
a(kO, "deriveStepLabel");
function By({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(sk, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
a(By, "createDelayBlock");
function qy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Gs, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Gs / 2 }
  };
}
a(qy, "createEmitBlock");
function Uy({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Gs, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
a(Uy, "createStopSoundBlock");
function Ks({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const s = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? Gs : l > 0 ? Math.max(eu, l * n) : eu, u = (e.sound.loop ?? !1) && l <= 0 && !o;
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
a(Ks, "createSoundBlock");
function jy({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = IO(e), s = Math.max(ok, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: s, label: kO(e), entryPath: i, selected: r },
    widthPx: s
  };
}
a(jy, "createStepBlock");
function OO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var s, l;
  const r = ((s = e.await) == null ? void 0 : s.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: Dl,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((l = e.await) == null ? void 0 : l.event) === "signal" ? { signal: e.await.signal, centerPx: t + Dl / 2 } : null,
    widthPx: Dl
  };
}
a(OO, "createAwaitBlock");
function MO(e, t, n, i, r) {
  const o = [], s = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = By({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: p } = OO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += p;
    } else if (d.emit != null) {
      const { block: m, signal: g } = qy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), s.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Ks({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Ks({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(Uy({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = jy({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: s, awaits: l };
}
a(MO, "computeBranchLane");
function NO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const s = Ks({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
  let l = !1;
  for (const c of e)
    if (c.rightEdgePx <= n) {
      c.blocks.push(s), c.rightEdgePx = n + s.widthPx, l = !0;
      break;
    }
  l || e.push({
    label: "♫ F&F",
    blocks: [s],
    rightEdgePx: n + s.widthPx
  });
}
a(NO, "packFireAndForgetSound");
function _O(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = Pm(n.laneIndex) + wn / 2, s = i.centerPx, l = Pm(i.laneIndex) + wn / 2, c = l - o, u = (r + s) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${s} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
a(_O, "computeSignalArcs");
function xO(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const s = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: Wr + o * t, label: s });
  }
  return n;
}
a(xO, "computeTimeMarkers");
function $O(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, s = jr + wn / 2;
    let l;
    if (i.entryPath === "setup")
      l = 0;
    else {
      if (i.entryPath === "landing")
        continue;
      if (i.entryPath.startsWith("timeline.")) {
        const u = i.entryPath.split(".");
        l = Number(u[1]) + 1;
      } else
        continue;
    }
    const c = r.entryPath === "landing";
    t.push({ leftPx: o, topPx: s, insertIndex: l, lane: "main", isEnd: c });
  }
  return t;
}
a($O, "computeInsertionPoints");
function PO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const s = o.leftPx, l = jr + wn, c = jr + (1 + r) * wn + wn / 2;
      n.push({ x: s, y1: l, y2: c });
    }
  }
  return n;
}
a(PO, "computeFireAndForgetConnectors");
function Pm(e) {
  return jr + e * wn;
}
a(Pm, "laneIndexToY");
function FO(e, { selectedPath: t, windowWidth: n }) {
  const i = Td(e), r = n - 70 - 100, o = AO(i, r), s = [], l = [], c = { emits: [], awaits: [] }, u = [];
  s.push({
    type: "setup",
    leftPx: 0,
    widthPx: Wr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = Wr;
  for (let m = 0; m < e.length; m++) {
    const g = DO({
      entry: e[m],
      index: m,
      cursorPx: d,
      scale: o,
      selectedPath: t,
      subLaneGroups: l,
      signals: c,
      fafLanes: u
    });
    g.block && s.push(g.block), d += g.advancePx;
  }
  s.push({
    type: "landing",
    leftPx: d,
    widthPx: wm,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += wm;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: _O(c),
    fafConnectors: PO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: xO(i, o),
    insertionPoints: $O(s),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: jr + (1 + f.length) * wn,
    totalDurationMs: i
  };
}
a(FO, "computeLanes");
function DO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  subLaneGroups: o,
  signals: s,
  fafLanes: l
}) {
  const c = `timeline.${t}`, u = r === c;
  if (e.delay != null) {
    const { block: h, widthPx: m } = By({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = qy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return s.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return RO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: Uy({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return HO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: s
    });
  const { block: d, widthPx: f } = jy({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
a(DO, "layoutTimelineEntry");
function RO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return NO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Ks({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
a(RO, "layoutSoundEntry");
function HO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  selected: o,
  subLaneGroups: s,
  signals: l
}) {
  const c = e.parallel.branches ?? [], u = [];
  let d = 0;
  for (let h = 0; h < c.length; h++) {
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: p, emits: v, awaits: b } = MO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, p);
    const S = s.length * 10 + h + 1;
    for (const E of v) l.emits.push({ ...E, laneIndex: S });
    for (const E of b) l.awaits.push({ ...E, laneIndex: S });
  }
  const f = Math.max(eu, d);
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
a(HO, "layoutParallelEntry");
function BO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: s = !1,
  windowWidth: l = 1100
}) {
  const c = LO(t, t.activeSegmentName), u = FO(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? Sk(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, p = t.activeSegment, v = (p == null ? void 0 : p.gate) ?? null, b = (p == null ? void 0 : p.next) ?? null, S = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
  return {
    // Toolbar
    sceneName: (e == null ? void 0 : e.name) ?? "No scene",
    dirty: r,
    canUndo: o,
    canRedo: s,
    // Cinematic selector
    cinematicNames: f,
    activeCinematicName: h,
    cinematicOptions: f.map((E) => ({
      value: E,
      label: E,
      selected: E === h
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
    activeSegmentNext: S,
    activeSegmentSetupCount: Object.keys((p == null ? void 0 : p.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((p == null ? void 0 : p.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: lk.map((E) => ({
      ...E,
      selected: E.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: dk(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
a(BO, "buildCinematicEditorContext");
var Dh, mn, Cn, Es, Wy;
const Ze = class Ze extends Re(De) {
  constructor(n = {}) {
    super(n);
    O(this, Cn);
    O(this, mn, null);
    A(this, mn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = y(this, Cn, Es), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = y(this, mn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((s = y(this, mn)) == null ? void 0 : s.name) ?? "No scene",
      users: i.map((l) => ({
        ...l,
        statusLabel: l.seen ? "Seen" : "Not seen",
        statusClass: l.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((l) => l.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), N(this, Cn, Wy).call(this);
  }
};
mn = new WeakMap(), Cn = new WeakSet(), Es = /* @__PURE__ */ a(function() {
  var n, i;
  return (i = (n = game.modules.get(_)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Wy = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const s = o.dataset.userId;
      if (!s) return;
      const l = y(this, Cn, Es);
      l != null && l.resetForUser && (await l.resetForUser((c = y(this, mn)) == null ? void 0 : c.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = y(this, Cn, Es);
    o != null && o.resetForAll && (await o.resetForAll((s = y(this, mn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), a(Ze, "CinematicTrackingApplication"), U(Ze, "APP_ID", `${_}-cinematic-tracking`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Dh = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : Dh.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
)), U(Ze, "PARTS", {
  content: {
    template: `modules/${_}/templates/cinematic-tracking.html`
  }
});
let lu = Ze;
function qO(e, t) {
  var n, i, r, o, s, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new lu({ scene: t.scene }).render(!0);
  });
}
a(qO, "bindToolbarEvents");
function UO(e, t) {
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
          callback: /* @__PURE__ */ a((s) => {
            var c, u, d, f, h, m, g;
            const l = (c = s.find("#cinematic-new-name").val()) == null ? void 0 : c.trim();
            if (!l) {
              (d = (u = ui.notifications) == null ? void 0 : u.warn) == null || d.call(u, "Name cannot be empty.");
              return;
            }
            if (/[.\s]/.test(l)) {
              (h = (f = ui.notifications) == null ? void 0 : f.warn) == null || h.call(f, "Name cannot contain dots or spaces.");
              return;
            }
            if (t.state.listCinematicNames().includes(l)) {
              (g = (m = ui.notifications) == null ? void 0 : m.warn) == null || g.call(m, "Name already exists.");
              return;
            }
            t.mutate((p) => p.addCinematic(l));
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
    const l = t.state.activeCinematicName;
    new Dialog({
      title: "Remove Cinematic",
      content: `<p>Remove cinematic "${l}"? This cannot be undone after saving.</p>`,
      buttons: {
        ok: {
          label: "Remove",
          callback: /* @__PURE__ */ a(() => {
            t.setSelectedPath(null), t.mutate((d) => d.removeCinematic(l));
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
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${Ot(s)}" /></label>`,
      buttons: {
        ok: {
          label: "Rename",
          callback: /* @__PURE__ */ a((l) => {
            var u, d, f, h, m, g, p;
            const c = (u = l.find("#cinematic-rename").val()) == null ? void 0 : u.trim();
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
a(UO, "bindCinematicSelectorEvents");
function jO(e, t) {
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
        const l = Nm(n), c = Nm(s);
        l != null && c != null && (t.selectedPath === n && t.setSelectedPath(s), t.mutate((u) => u.moveEntry(l, c)));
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
a(jO, "bindSwimlaneEvents");
function WO(e, t) {
  var n, i, r, o, s, l, c, u, d, f, h;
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
    zs("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    zs("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    $m("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    $m("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
a(WO, "bindDetailPanelEvents");
function Fm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
a(Fm, "createPlaceablePickerState");
function VO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = My(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
a(VO, "addTagSelectorToPickerState");
function GO(e, t) {
  const n = Gy(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
a(GO, "addIdSelectorToPickerState");
function zO(e, t) {
  const n = Gy(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
a(zO, "toggleIdSelectorInPickerState");
function KO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
a(KO, "removePickerSelectionAt");
function Vy(e, t = Mn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = md(i);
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
a(Vy, "getPickerSelectedIds");
function YO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = Mn
}) {
  const i = Vy(e.selections, n), r = t.map((o, s) => {
    var d, f;
    const l = o.document, c = l.id, u = (d = l.texture) != null && d.src ? l.texture.src.split("/").pop().replace(/\.[^.]+$/, "") : `Tile ${s + 1}`;
    return {
      id: c,
      name: u.length > 20 ? `${u.slice(0, 18)}...` : u,
      thumbnailSrc: ((f = l.texture) == null ? void 0 : f.src) ?? null,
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
a(YO, "createPlaceablePickerViewModel");
function JO({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
a(JO, "getTagPreviewMessage");
function Gy(e) {
  return e ? `id:${e}` : "";
}
a(Gy, "buildIdSelector");
function XO({
  root: e,
  state: t,
  render: n,
  togglePickMode: i,
  apply: r,
  cancel: o,
  highlightController: s,
  getTagger: l,
  getSceneId: c
}) {
  var f, h, m, g;
  if (!(e instanceof HTMLElement)) return;
  const u = e.querySelector("[data-role='tag-input']"), d = e.querySelector("[data-role='tag-mode']");
  d == null || d.addEventListener("change", (p) => {
    t.tagMode = p.target.value;
  }), u == null || u.addEventListener("input", () => {
    QO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (p) => {
    p.key === "Enter" && (p.preventDefault(), Dm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    Dm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = p.dataset.docId;
      v && zO(t, v) && n();
    }), p.addEventListener("mouseenter", () => {
      const v = p.dataset.docId;
      v && s.hoverByDocumentId(v);
    }), p.addEventListener("mouseleave", () => {
      s.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = Number(p.dataset.selectionIndex);
      KO(t, v) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
a(XO, "bindPlaceablePickerEvents");
function Dm({ root: e, state: t, render: n }) {
  var s;
  const i = e.querySelector("[data-role='tag-input']"), r = (s = i == null ? void 0 : i.value) == null ? void 0 : s.trim(), o = VO(t, r);
  i && (i.value = ""), o && n();
}
a(Dm, "addTagSelector");
function QO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = JO({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
a(QO, "updateTagPreview");
const ZO = {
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
function eM(e = {}, t = ZO) {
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
a(eM, "resolveHighlightStyle");
function tM(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = eM(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, s = nM(e, r, i);
  e.addChild(s), o.border = s;
  const l = rM(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = iM(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
a(tM, "createHighlightEntry");
function zy(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (Rm(e.border), e.border = null), e.sprite && (Rm(e.sprite), e.sprite = null));
}
a(zy, "destroyHighlightEntry");
function nM(e, t, n) {
  var s, l;
  const i = ((s = e.document) == null ? void 0 : s.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
a(nM, "createBorderGraphic");
function iM(e, t) {
  const n = {
    elapsed: 0,
    fn: /* @__PURE__ */ a((i) => {
      n.elapsed += i;
      const r = (Math.sin(n.elapsed * 0.05) + 1) / 2;
      e.border && (e.border.alpha = t.borderAlpha * (0.4 + 0.6 * r)), e.sprite && (e.sprite.alpha = t.spriteAlpha * (0.5 + 0.5 * r));
    }, "fn")
  };
  return n;
}
a(iM, "createPulseData");
function rM(e, t, n) {
  var o, s;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((s = n == null ? void 0 : n.Sprite) != null && s.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
a(rM, "createTintSprite");
function Rm(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
a(Rm, "removeAndDestroy");
const Vr = /* @__PURE__ */ new WeakMap(), Ys = /* @__PURE__ */ new Set();
function Js(e, t = {}) {
  if (!e) return !1;
  cr(e);
  const n = tM(e, t);
  return n ? (Vr.set(e, n), Ys.add(n), !0) : !1;
}
a(Js, "addHighlight");
function cr(e) {
  if (!e) return;
  const t = Vr.get(e);
  t && (zy(t), Ys.delete(t), Vr.delete(e));
}
a(cr, "removeHighlight");
function Ky(e) {
  return Vr.has(e);
}
a(Ky, "hasHighlight");
function Yy() {
  for (const e of Ys)
    zy(e), Vr.delete(e.placeable);
  Ys.clear();
}
a(Yy, "clearAllHighlights");
function oM({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = Mn
}) {
  let i = null;
  const r = /* @__PURE__ */ a(() => {
    var d;
    const c = Vy(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, p = Ky(f);
      m && !g && !p ? Js(f, { mode: "selected" }) : !m && p && !g && cr(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ a((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, Js(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ a(() => {
      i && (cr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ a(() => {
      i = null, Yy();
    }, "clearAll")
  };
}
a(oM, "createPlaceablePickerHighlightController");
let Hm = null, Ci = null;
async function sM() {
  return Hm ?? (Hm = Promise.resolve().then(() => uE).then((e) => (Ci = e, e))), Hm;
}
a(sM, "loadPickModeApi");
function es() {
  var e;
  (e = Ci == null ? void 0 : Ci.cancelPickMode) == null || e.call(Ci);
}
a(es, "cancelLoadedPickMode");
var Rh, St, Ie, $o, Po, Pe, Gt, _t, Jy, Xy, Qy, Zy;
const qe = class qe extends Re(De) {
  /**
   * @param {object} options
   * @param {string[]} [options.selections]  Initial selections
   * @param {string} [options.placeableType]  "Tile", "Token", etc.
   * @param {(selectors: string[]) => void} [options.onApply]
   * @param {() => void} [options.onCancel]
   */
  constructor(n = {}) {
    super(n);
    O(this, _t);
    /** @type {{selections: string[], placeableType: string, tagMode: string}} */
    O(this, St, Fm());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, $o, null);
    /** @type {(() => void) | null} */
    O(this, Po, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, Pe, null);
    O(this, Gt, null);
    A(this, St, Fm(n)), A(this, $o, n.onApply ?? null), A(this, Po, n.onCancel ?? null), A(this, Gt, oM({
      getSelections: /* @__PURE__ */ a(() => y(this, St).selections, "getSelections"),
      getTilePlaceables: /* @__PURE__ */ a(() => {
        var i;
        return ((i = canvas.tiles) == null ? void 0 : i.placeables) ?? [];
      }, "getTilePlaceables"),
      resolveSelectorFn: Mn
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return {
      ...YO({
        state: y(this, St),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: Mn
      }),
      pickModeActive: y(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), XO({
      root: this.element,
      state: y(this, St),
      render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ a(() => N(this, _t, Jy).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ a(() => N(this, _t, Qy).call(this), "apply"),
      cancel: /* @__PURE__ */ a(() => N(this, _t, Zy).call(this), "cancel"),
      highlightController: y(this, Gt),
      getTagger: /* @__PURE__ */ a(() => {
        var r;
        return window.Tagger ?? ((r = game.modules.get("tagger")) == null ? void 0 : r.api);
      }, "getTagger"),
      getSceneId: /* @__PURE__ */ a(() => {
        var r;
        return (r = canvas.scene) == null ? void 0 : r.id;
      }, "getSceneId")
    }), y(this, Gt).refreshSelectionHighlights();
  }
  async _onClose(n) {
    return y(this, Ie) && (es(), A(this, Ie, !1)), y(this, Gt).clearAll(), y(this, Pe) && (y(this, Pe).call(this, null), A(this, Pe, null)), super._onClose(n);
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
      const r = new qe({
        ...n,
        onApply: /* @__PURE__ */ a((o) => i(o), "onApply"),
        onCancel: /* @__PURE__ */ a(() => i(null), "onCancel")
      });
      A(r, Pe, i), r.render(!0);
    });
  }
};
St = new WeakMap(), Ie = new WeakMap(), $o = new WeakMap(), Po = new WeakMap(), Pe = new WeakMap(), Gt = new WeakMap(), _t = new WeakSet(), Jy = /* @__PURE__ */ a(async function() {
  if (y(this, Ie)) {
    es(), A(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await sM();
  A(this, Ie, !0), n({
    placeableType: y(this, St).placeableType,
    onPick: /* @__PURE__ */ a((i) => {
      N(this, _t, Xy).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ a(() => {
      A(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), Xy = /* @__PURE__ */ a(function(n) {
  GO(y(this, St), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
Qy = /* @__PURE__ */ a(function() {
  var i;
  y(this, Ie) && (es(), A(this, Ie, !1)), y(this, Gt).clearAll();
  const n = [...y(this, St).selections];
  (i = y(this, $o)) == null || i.call(this, n), y(this, Pe) && (y(this, Pe).call(this, n), A(this, Pe, null)), this.close({ force: !0 });
}, "#doApply"), Zy = /* @__PURE__ */ a(function() {
  var n;
  y(this, Ie) && (es(), A(this, Ie, !1)), y(this, Gt).clearAll(), (n = y(this, Po)) == null || n.call(this), y(this, Pe) && (y(this, Pe).call(this, null), A(this, Pe, null)), this.close({ force: !0 });
}, "#doCancel"), a(qe, "PlaceablePickerApplication"), U(qe, "APP_ID", `${_}-placeable-picker`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Rh = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : Rh.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
)), U(qe, "PARTS", {
  content: {
    template: `modules/${_}/templates/placeable-picker.html`
  }
});
let Xs = qe;
function aM(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), s = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", l = s ? [s] : [], c = await Xs.open({ selections: l });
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
          const s = (o.tweens ?? []).filter((l, c) => c !== i);
          t.mutate((l) => l.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }));
        }
      }
    });
  }), e.querySelectorAll(".cinematic-editor__tween-card-body").forEach((n) => {
    const i = Number(n.dataset.tweenIndex);
    n.querySelectorAll("[data-field]").forEach((r) => {
      const o = r.dataset.field, s = r.tagName === "SELECT" || r.type === "checkbox" ? "change" : "input";
      r.addEventListener(s, () => {
        let l;
        if (r.type === "checkbox" ? l = r.checked : o === "x" || o === "y" || o === "scale" || o === "toAlpha" ? l = r.value.trim() === "" ? "" : Number(r.value) || 0 : o === "value" && !Number.isNaN(Number(r.value)) && r.value.trim() !== "" ? l = Number(r.value) : l = r.value, o === "type") {
          const c = _y[l], u = { type: l };
          if (c) {
            const d = c.form ?? "prop";
            d === "prop" || d === "particles" ? Object.assign(u, { attribute: c.attribute, value: c.value }) : d === "camera" ? Object.assign(u, { x: c.x, y: c.y, scale: c.scale }) : d === "lightColor" ? Object.assign(u, { toColor: c.toColor, toAlpha: c.toAlpha, mode: c.mode }) : d === "lightState" && Object.assign(u, { enabled: c.enabled });
          }
          t.queueTweenChange(i, u), t.flushTweenChangesImmediate(), t.render();
        } else
          t.queueTweenChange(i, { [o]: l });
      });
    });
  });
}
a(aM, "bindTweenFieldEvents");
function lM(e, t) {
  var i, r, o, s, l, c, u, d, f, h;
  function n(m, g, p) {
    m.type === "timeline" ? t.mutate((v) => v.updateEntry(m.index, { sound: p })) : m.type === "branch" && t.mutate((v) => v.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { sound: p }));
  }
  a(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const p = t.getEntryAtPath(t.selectedPath);
    if (!(p != null && p.sound)) return;
    const v = m.target.value, b = { ...p.sound, src: v };
    b.id || (b.id = Am(v));
    const S = await km(v);
    S > 0 && (b.duration = S), n(g, p, b);
  }), (r = e.querySelector("[data-action='pick-sound-src']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (!m) return;
    const g = t.getEntryAtPath(t.selectedPath);
    if (!(g != null && g.sound)) return;
    new FilePicker({
      type: "audio",
      current: g.sound.src || "",
      callback: /* @__PURE__ */ a(async (v) => {
        const b = { ...g.sound, src: v };
        b.id || (b.id = Am(v));
        const S = await km(v);
        S > 0 && (b.duration = S), n(m, g, b);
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
  }), (l = e.querySelector("[data-action='change-sound-loop']")) == null || l.addEventListener("change", (m) => {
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
a(lM, "bindSoundFieldEvents");
function cM(e, t) {
  var n, i, r, o, s;
  (n = e.querySelector("[data-action='change-emit-signal']")) == null || n.addEventListener("change", (l) => {
    const c = t.parseEntryPath(t.selectedPath);
    c && c.type === "timeline" && t.mutate((u) => u.updateEntry(c.index, { emit: l.target.value }));
  }), (i = e.querySelector("[data-action='change-parallel-join']")) == null || i.addEventListener("change", (l) => {
    const c = t.parseEntryPath(t.selectedPath);
    if (!c || c.type !== "timeline") return;
    const u = t.state.timeline[c.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(c.index, { parallel: { ...u.parallel, join: l.target.value } }));
  }), (r = e.querySelector("[data-action='change-parallel-overflow']")) == null || r.addEventListener("change", (l) => {
    const c = t.parseEntryPath(t.selectedPath);
    if (!c || c.type !== "timeline") return;
    const u = t.state.timeline[c.index];
    u != null && u.parallel && t.mutate((d) => d.updateEntry(c.index, { parallel: { ...u.parallel, overflow: l.target.value } }));
  }), (o = e.querySelector("[data-action='edit-parallel-json']")) == null || o.addEventListener("click", () => {
    EO({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (s = e.querySelector("[data-action='add-branch']")) == null || s.addEventListener("click", () => {
    const l = t.parseEntryPath(t.selectedPath);
    !l || l.type !== "timeline" || t.mutate((c) => c.addBranch(l.index));
  }), e.querySelectorAll("[data-action='remove-branch']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.removeBranch(u.index, c));
    });
  }), e.querySelectorAll("[data-action='add-branch-step']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { tweens: [] }));
    });
  }), e.querySelectorAll("[data-action='add-branch-delay']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { delay: 1e3 }));
    });
  }), e.querySelectorAll("[data-action='add-branch-sound']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { sound: { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 } }));
    });
  }), e.querySelectorAll("[data-action='add-branch-stopSound']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = t.parseEntryPath(t.selectedPath);
      !u || u.type !== "timeline" || Number.isNaN(c) || t.mutate((d) => d.addBranchEntry(u.index, c, { stopSound: "" }));
    });
  }), e.querySelectorAll("[data-action='remove-branch-entry']").forEach((l) => {
    l.addEventListener("click", () => {
      const c = Number(l.dataset.branchIndex), u = Number(l.dataset.branchEntryIndex), d = t.parseEntryPath(t.selectedPath);
      !d || d.type !== "timeline" || Number.isNaN(c) || Number.isNaN(u) || t.mutate((f) => f.removeBranchEntry(d.index, c, u));
    });
  });
}
a(cM, "bindSpecialEntryEvents");
function uM(e, t) {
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
            callback: /* @__PURE__ */ a((o) => {
              var s;
              return r((s = o.find("#seg-name").val()) == null ? void 0 : s.trim());
            }, "callback")
          },
          cancel: { label: "Cancel", callback: /* @__PURE__ */ a(() => r(null), "callback") }
        },
        default: "ok",
        close: /* @__PURE__ */ a(() => r(null), "close")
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
              callback: /* @__PURE__ */ a((l) => {
                var c;
                return s((c = l.find("#seg-name").val()) == null ? void 0 : c.trim());
              }, "callback")
            },
            cancel: { label: "Cancel", callback: /* @__PURE__ */ a(() => s(null), "callback") }
          },
          default: "ok",
          close: /* @__PURE__ */ a(() => s(null), "close")
        }).render(!0);
      });
      o && o !== r && t.renameSegment(r, o);
    });
  });
}
a(uM, "bindSegmentGraphEvents");
function dM(e, t) {
  var n, i, r, o, s, l, c;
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
    const { enterPickMode: d } = await Promise.resolve().then(() => uE);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ a((h) => {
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
      const m = f.target.value.trim(), g = m ? m.split(",").map((S) => S.trim()).filter(Boolean) : void 0, p = { ...h.animation ?? {} };
      g != null && g.length ? p[d] = g.length === 1 ? g[0] : g : delete p[d];
      const v = { ...h, animation: Object.keys(p).length ? p : void 0 };
      v.animation || delete v.animation, t.setSegmentGate(v);
    });
  (s = e.querySelector("[data-action='change-segment-next']")) == null || s.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (l = e.querySelector("[data-action='edit-segment-setup']")) == null || l.addEventListener("click", () => {
    zs("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    zs("landing", { state: t.state, mutate: t.mutate });
  });
}
a(dM, "bindSegmentDetailEvents");
function fM(e, t) {
  e instanceof HTMLElement && (qO(e, t), UO(e, t), uM(e, t), jO(e, t), WO(e, t), aM(e, t), lM(e, t), cM(e, t), dM(e, t));
}
a(fM, "bindCinematicEditorEvents");
const mM = Object.freeze([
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
]), hM = Object.freeze(
  mM.map((e) => `modules/${_}/templates/cinematic-editor/${e}.html`)
);
let Bm = null;
async function gM(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (Bm ?? (Bm = t(hM)), await Bm);
}
a(gM, "ensureCinematicEditorPartialsLoaded");
const pM = P("cinematic.editor");
var Hh, Tt, J, lt, hn, wt, zt, ye, Zi, ni, ii, er, z, eb, tb, nb, ib, uu, du, rb, fu, ob, sb, ab, lb, cb;
const et = class et extends Re(De) {
  constructor(n = {}) {
    super(n);
    O(this, z);
    O(this, Tt, null);
    O(this, J, null);
    O(this, lt, null);
    O(this, hn, /* @__PURE__ */ new Set());
    O(this, wt, !1);
    O(this, zt, new su(50));
    O(this, ye, new au({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ a((n) => {
        const i = TO(y(this, J), n);
        i.applied && (A(this, J, i.state), A(this, wt, !0));
      }, "onFlush")
    }));
    O(this, Zi, null);
    O(this, ni, null);
    O(this, ii, null);
    O(this, er, null);
    A(this, Tt, n.scene ?? canvas.scene ?? null), A(this, J, mi.fromScene(y(this, Tt))), A(this, Zi, new ou({
      target: document,
      onUndo: /* @__PURE__ */ a(() => N(this, z, uu).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ a(() => N(this, z, du).call(this), "onRedo")
    })), A(this, ni, new ru({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot")
    })), A(this, ii, new tu({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ a(() => y(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ a((i) => {
        A(this, J, y(this, J).switchSegment(i)), A(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), A(this, er, new iu({
      getApi: /* @__PURE__ */ a(() => {
        var i, r;
        return (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ a((i) => N(this, z, cb).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await gM(), BO({
      scene: y(this, Tt),
      state: y(this, J),
      selectedPath: y(this, lt),
      expandedTweens: y(this, hn),
      dirty: y(this, wt),
      canUndo: y(this, z, nb),
      canRedo: y(this, z, ib),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), fM(this.element, N(this, z, eb).call(this)), y(this, er).bind(), y(this, ii).restoreAfterRender(), y(this, Zi).bind();
  }
  async close(n = {}) {
    if ((await ZA({
      dirty: y(this, wt),
      force: n.force,
      flushPending: /* @__PURE__ */ a(() => {
        y(this, ye).hasPending && y(this, ye).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ a(() => N(this, z, fu).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return y(this, ye).dispose(), y(this, Zi).dispose(), y(this, er).dispose(), y(this, ii).dispose(), super._onClose(n);
  }
};
Tt = new WeakMap(), J = new WeakMap(), lt = new WeakMap(), hn = new WeakMap(), wt = new WeakMap(), zt = new WeakMap(), ye = new WeakMap(), Zi = new WeakMap(), ni = new WeakMap(), ii = new WeakMap(), er = new WeakMap(), z = new WeakSet(), eb = /* @__PURE__ */ a(function() {
  return SO({
    getState: /* @__PURE__ */ a(() => y(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ a(() => y(this, lt), "getSelectedPath"),
    getScene: /* @__PURE__ */ a(() => y(this, Tt), "getScene"),
    getExpandedTweens: /* @__PURE__ */ a(() => y(this, hn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ a(() => y(this, ni).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ a((n) => N(this, z, tb).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ a((n) => {
      A(this, lt, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ a((n) => {
      y(this, ye).hasPending && y(this, ye).flush(), A(this, J, y(this, J).switchCinematic(n)), A(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ a((n) => {
      y(this, ye).hasPending && y(this, ye).flush(), A(this, J, y(this, J).switchSegment(n)), A(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ a((n, i) => N(this, z, rb).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ a(() => {
      y(this, ye).hasPending && y(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ a(() => {
      y(this, ye).cancelTimer(), y(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ a((n, i, r) => y(this, ni).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ a(() => y(this, ni).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ a(() => N(this, z, fu).call(this), "save"),
    play: /* @__PURE__ */ a(() => N(this, z, ob).call(this), "play"),
    resetTracking: /* @__PURE__ */ a(() => N(this, z, sb).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ a(() => N(this, z, ab).call(this), "exportJSON"),
    validate: /* @__PURE__ */ a(() => N(this, z, lb).call(this), "validate"),
    undo: /* @__PURE__ */ a(() => N(this, z, uu).call(this), "undo"),
    redo: /* @__PURE__ */ a(() => N(this, z, du).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
tb = /* @__PURE__ */ a(function(n) {
  y(this, zt).record(y(this, J)), A(this, J, n(y(this, J))), A(this, wt, !0), this.render({ force: !0 });
}, "#mutate"), nb = /* @__PURE__ */ a(function() {
  return y(this, zt).canUndo;
}, "#canUndo"), ib = /* @__PURE__ */ a(function() {
  return y(this, zt).canRedo;
}, "#canRedo"), uu = /* @__PURE__ */ a(function() {
  const n = y(this, zt).undo(y(this, J));
  n && (A(this, J, n), A(this, wt, !0), this.render({ force: !0 }));
}, "#undo"), du = /* @__PURE__ */ a(function() {
  const n = y(this, zt).redo();
  n && (A(this, J, n), A(this, wt, !0), this.render({ force: !0 }));
}, "#redo"), rb = /* @__PURE__ */ a(function(n, i) {
  y(this, lt) != null && y(this, ye).queue({ entryPath: y(this, lt), tweenIndex: n, patch: i });
}, "#queueTweenChange"), fu = /* @__PURE__ */ a(async function() {
  var i, r;
  const n = await tk({
    scene: y(this, Tt),
    state: y(this, J),
    loadState: /* @__PURE__ */ a((o, s) => mi.fromScene(o, s), "loadState"),
    flushPending: /* @__PURE__ */ a(() => {
      y(this, ye).hasPending && y(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (A(this, J, n.state), A(this, wt, n.dirty), n.resetHistory && y(this, zt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), ob = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await nk({
    sceneId: (n = y(this, Tt)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), sb = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await ik({
    sceneId: (n = y(this, Tt)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), ab = /* @__PURE__ */ a(async function() {
  await rk({
    data: y(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), lb = /* @__PURE__ */ a(function() {
  XA({
    data: y(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
cb = /* @__PURE__ */ a(function(n) {
  pM.debug("Playback event.", { type: n.type, event: n }), y(this, ii).handleEvent(n);
}, "#onPlaybackEvent"), a(et, "CinematicEditorApplication"), U(et, "APP_ID", `${_}-cinematic-editor`), U(et, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(et, et, "DEFAULT_OPTIONS"),
  {
    id: et.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Hh = te(et, et, "DEFAULT_OPTIONS")) == null ? void 0 : Hh.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
)), U(et, "PARTS", {
  content: {
    template: `modules/${_}/templates/cinematic-editor.html`
  }
});
let cu = et;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
a(Q, "getAnimationTarget");
const ub = /* @__PURE__ */ new Map();
function ne(e, t) {
  ub.set(e, t);
}
a(ne, "registerBehaviour");
function wd(e) {
  return ub.get(e);
}
a(wd, "getBehaviour");
ne("pulse", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.minAlpha ?? 0.6, r = t.maxAlpha ?? 1, o = t.speed ?? 0.05, s = n.alpha;
  let l = Math.PI / 2;
  return {
    update(c) {
      l += c * o;
      const u = (Math.sin(l) + 1) / 2;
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
  var S, E, T, I, w, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = He(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((S = i.pivot) == null ? void 0 : S.x) || ((E = i.pivot) == null ? void 0 : E.y)), m = h ? (((I = (T = e.document) == null ? void 0 : T.shape) == null ? void 0 : I.width) ?? 0) / 2 : 0, g = h ? (((L = (w = e.document) == null ? void 0 : w.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, p = (n == null ? void 0 : n.x) ?? i.position.x, v = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(k) {
      if (b >= o) return;
      b += k;
      const M = Math.min(b / o, 1), x = s(M), F = l + (u - l) * x, D = c + (d - c) * x;
      i.scale.x = F, i.scale.y = D, h && (i.position.x = p - m * (F - l), i.position.y = v - g * (D - c));
    },
    detach() {
      i.scale.x = l, i.scale.y = c, h && (i.position.x = p, i.position.y = v);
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
    update(l) {
      s += l, n.angle = o + Math.sin(s * i) * r;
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
  let l = 0;
  return {
    update(c) {
      l += c;
      const u = Math.sin(l * r);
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
  let l = 0;
  return {
    update() {
      const c = canvas.mousePosition;
      if (!c) return;
      const u = Math.abs(o.width), d = o.x + u / 2, f = c.x - d, h = Math.max(-i, Math.min(i, f / (u / 2) * i));
      l += (h - l) * r, n.angle = s + l;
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
    update(l) {
      s += l, n.position.y = o + Math.sin(s * i) * r;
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
  const i = t.speed ?? 0.02, r = t.amplitude ?? 6, o = He("easeOutBounce"), s = n.position.y;
  let l = 0;
  return {
    update(c) {
      l += c;
      const u = Math.abs(l * i % 2 - 1);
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
  const r = t.offsetX ?? 0, o = t.offsetY ?? 20, s = t.durationFrames ?? 20, l = He(t.easing ?? "easeOutCubic"), c = t.delay ?? 0, u = i.position.x, d = i.position.y, f = i.alpha;
  i.position.x = u + r, i.position.y = d + o, i.alpha = 0;
  let h = -c;
  return {
    update(m) {
      if (h += m, h < 0) return;
      if (h >= s) {
        i.position.x = u, i.position.y = d, i.alpha = f;
        return;
      }
      const g = Math.min(h / s, 1), p = l(g);
      i.position.x = u + r * (1 - p), i.position.y = d + o * (1 - p), i.alpha = f * p;
    },
    detach() {
      i.position.x = u, i.position.y = d, i.alpha = f;
    }
  };
});
const yM = P("cinematic.sprite-visual-behaviours");
function bM(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ a((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = s(c, l, e + 1 / 3), r = s(c, l, e), o = s(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
a(bM, "hslToInt");
ne("glow", (e, t = {}) => {
  var p, v;
  const n = Q(e);
  if (!((p = n == null ? void 0 : n.texture) != null && p.baseTexture)) return { update() {
  }, detach() {
  } };
  const i = e.document, r = t.color ?? 4513279, o = t.alpha ?? 0.5, s = t.blur ?? 8, l = t.pulseSpeed ?? 0.03, c = Math.abs(i.width), u = Math.abs(i.height), d = PIXI.Sprite.from(n.texture);
  d.anchor.set(0.5, 0.5), d.scale.set(n.scale.x, n.scale.y), d.position.set(c / 2, u / 2), d.angle = i.rotation ?? 0, d.alpha = o, d.tint = r;
  const f = PIXI.BlurFilter ?? ((v = PIXI.filters) == null ? void 0 : v.BlurFilter), h = new f(s);
  d.filters = [h], e.addChildAt(d, 0);
  const m = n.angle;
  let g = 0;
  return {
    update(b) {
      g += b;
      const S = (Math.sin(g * l) + 1) / 2;
      d.visible = n.visible !== !1, d.alpha = o * (0.5 + 0.5 * S) * (n.alpha ?? 1), d.scale.set(n.scale.x, n.scale.y), d.angle = (i.rotation ?? 0) + (n.angle - m);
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
  let l = 0;
  return {
    update(c) {
      l = (l + c * i) % 1, n.tint = bM(l, r, o);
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
    return yM.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
    }, detach() {
    } };
  const r = t.offsetY ?? 6, o = t.blur ?? 6, s = t.alpha ?? 0.35, l = t.color ?? 0, c = t.durationFrames ?? 12, u = He(t.easing ?? "easeOutCubic"), d = new i();
  d.blur = o, d.alpha = 0, d.color = l, d.quality = 3, d.distance = 0, d.rotation = 90;
  const f = n.filters ? [...n.filters] : [];
  n.filters = [...f, d];
  let h = 0;
  return {
    update(v) {
      if (h < c) {
        h += v;
        const b = Math.min(h / c, 1), S = u(b);
        d.distance = r * S, d.alpha = s * S;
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), l = t.speed ?? 1.5, c = t.length ?? 60, u = t.color ?? 4513279, d = t.alpha ?? 0.8, f = t.lineWidth ?? 2, h = new PIXI.Graphics();
  h.alpha = d, h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2), e.addChildAt(h, 0);
  const m = n.scale.x, g = n.scale.y, p = n.angle;
  let v = 0;
  function b(S) {
    return S = (S % s + s) % s, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  return a(b, "perimeterPoint"), {
    update(S) {
      v = (v + S * l) % s, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - p, h.clear(), h.lineStyle(f, u, 1);
      const E = 16, T = c / E, I = b(v);
      h.moveTo(I.x, I.y);
      for (let w = 1; w <= E; w++) {
        const L = b(v + w * T);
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.speed ?? 1, l = t.bandWidth ?? 40, c = t.alpha ?? 0.15, u = t.pause ?? 120, d = r + o + l, f = d + u * s, h = new PIXI.Container();
  h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2);
  const m = new PIXI.Graphics();
  m.alpha = c;
  const g = new PIXI.Graphics();
  g.beginFill(16777215), g.drawRect(0, 0, r, o), g.endFill(), h.addChild(g), m.mask = g, h.addChild(m), e.addChild(h);
  const p = n.scale.x, v = n.scale.y, b = n.angle;
  let S = 0;
  return {
    update(E) {
      if (S = (S + E * s) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / p, n.scale.y / v), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), S < d) {
        const T = S - l;
        m.beginFill(16777215, 1), m.moveTo(T, 0), m.lineTo(T + l, 0), m.lineTo(T + l - o, o), m.lineTo(T - o, o), m.closePath(), m.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.count ?? 12, l = t.speed ?? 0.5, c = t.color ?? 16737792, u = t.alpha ?? 0.6, d = t.size ?? 2, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics();
  f.addChild(h), e.addChild(f);
  const m = n.scale.x, g = n.scale.y, p = n.angle, v = [];
  function b() {
    const S = Math.random();
    let E, T;
    return S < 0.7 ? (E = Math.random() * r, T = o) : S < 0.85 ? (E = 0, T = o * 0.5 + Math.random() * o * 0.5) : (E = r, T = o * 0.5 + Math.random() * o * 0.5), {
      x: E,
      y: T,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -l * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return a(b, "spawnParticle"), {
    update(S) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - p, v.length < s && v.push(b());
      for (let E = v.length - 1; E >= 0; E--) {
        const T = v[E];
        if (T.life += S, T.life >= T.maxLife) {
          v.splice(E, 1);
          continue;
        }
        T.x += T.vx * S, T.y += T.vy * S, T.vx += (Math.random() - 0.5) * 0.05 * S;
      }
      h.clear();
      for (const E of v) {
        const T = 1 - E.life / E.maxLife;
        h.beginFill(c, u * T * (n.alpha ?? 1)), h.drawCircle(E.x, E.y, E.size), h.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.maxRadius ?? Math.sqrt(r * r + o * o) / 2, l = t.rings ?? 3, c = t.interval ?? 30, u = t.speed ?? 1.5, d = t.color ?? 4513279, f = t.alpha ?? 0.4, h = t.lineWidth ?? 1.5, m = new PIXI.Container();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2);
  const g = new PIXI.Graphics();
  m.addChild(g), e.addChild(m);
  const p = n.scale.x, v = n.scale.y, b = n.angle, S = [];
  let E = 0, T = 0;
  return {
    update(I) {
      E += I, m.visible = n.visible !== !1, m.scale.set(n.scale.x / p, n.scale.y / v), m.angle = n.angle - b, E >= T && S.length < l && (S.push({ radius: 0, alpha: f }), T = E + c);
      for (let k = S.length - 1; k >= 0; k--) {
        const M = S[k];
        M.radius += u * I, M.alpha = f * (1 - M.radius / s), M.radius >= s && S.splice(k, 1);
      }
      g.clear();
      const w = r / 2, L = o / 2;
      for (const k of S)
        g.lineStyle(h, d, k.alpha * (n.alpha ?? 1)), g.drawCircle(w, L, k.radius);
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = 2 * (r + o), l = t.dots ?? 3, c = t.speed ?? 1.2, u = t.color ?? 4513279, d = t.color2 ?? 8930559, f = t.radius ?? 3, h = t.alpha ?? 0.7, m = new PIXI.Graphics();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2), e.addChildAt(m, 0);
  const g = n.scale.x, p = n.scale.y, v = n.angle, b = [];
  for (let T = 0; T < l; T++)
    b.push({
      phase: T / l * s,
      speedMul: 0.7 + Math.random() * 0.6,
      color: T % 2 === 0 ? u : d
    });
  function S(T) {
    return T = (T % s + s) % s, T < r ? { x: T, y: 0 } : (T -= r, T < o ? { x: r, y: T } : (T -= o, T < r ? { x: r - T, y: o } : (T -= r, { x: 0, y: o - T })));
  }
  a(S, "perimeterPoint");
  let E = 0;
  return {
    update(T) {
      E += T, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / p), m.angle = n.angle - v, m.clear();
      for (const I of b) {
        const w = S(I.phase + E * c * I.speedMul);
        m.beginFill(I.color, 1), m.drawCircle(w.x, w.y, f), m.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.segments ?? 20, l = t.maxLength ?? 15, c = t.color ?? 11197951, u = t.alpha ?? 0.5, d = t.growSpeed ?? 0.02, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics(), m = new PIXI.Graphics();
  m.beginFill(16777215), m.drawRect(0, 0, r, o), m.endFill(), f.addChild(m), h.mask = m, f.addChild(h), e.addChild(f);
  const g = n.scale.x, p = n.scale.y, v = n.angle, b = [];
  for (let T = 0; T < s; T++) {
    const I = Math.floor(Math.random() * 4);
    let w, L, k;
    switch (I) {
      case 0:
        w = Math.random() * r, L = 0, k = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        w = r, L = Math.random() * o, k = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        w = Math.random() * r, L = o, k = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        w = 0, L = Math.random() * o, k = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: w, sy: L, angle: k, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let S = !1, E = 0;
  return {
    update(T) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / p), f.angle = n.angle - v, S)
        E += T * 0.03;
      else {
        S = !0;
        for (const w of b)
          w.grown || (w.currentLength += (w.targetLength - w.currentLength) * d * T, w.currentLength >= w.targetLength * 0.99 ? (w.currentLength = w.targetLength, w.grown = !0) : S = !1);
      }
      const I = S ? u * (0.7 + 0.3 * Math.sin(E)) : u;
      h.clear(), h.lineStyle(1.5, c, I * (n.alpha ?? 1));
      for (const w of b)
        w.currentLength <= 0 || (h.moveTo(w.sx, w.sy), h.lineTo(w.sx + Math.cos(w.angle) * w.currentLength, w.sy + Math.sin(w.angle) * w.currentLength));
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
  const i = t.attribute ?? "alpha", r = t.from ?? 0.85, o = t.to ?? 1, s = t.period ?? 1500, l = He(t.easing ?? "easeInOutCosine"), u = { alpha: "alpha", rotation: "angle" }[i] ?? i, d = n[u];
  let f = 0;
  return {
    update(h) {
      f += h;
      const m = s / 16.667, g = Math.abs(f / m % 2 - 1), p = l(g);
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", s = t.period ?? 3e3, l = He(t.easing ?? "easeInOutCosine"), c = ud(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const p = s / 16.667, v = Math.abs(m / p % 2 - 1), b = l(v), S = c(d, f, b);
      n.tint = u.from(S).valueOf();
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
  const i = t.fromScale ?? 0.95, r = t.toScale ?? 1.05, o = t.period ?? 2e3, s = He(t.easing ?? "easeInOutCosine"), l = n.scale.x, c = n.scale.y;
  let u = 0;
  return {
    update(d) {
      u += d;
      const f = o / 16.667, h = Math.abs(u / f % 2 - 1), m = s(h), g = i + (r - i) * m;
      n.scale.set(l * g, c * g);
    },
    detach() {
      n.scale.set(l, c);
    }
  };
});
const Ar = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function ts(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
a(ts, "normalizeBehaviourList");
function vM(e) {
  return e ? {
    always: ts(e.always, Ar.always),
    idle: ts(e.idle, Ar.idle),
    hover: ts(e.hover, Ar.hover),
    dim: ts(e.dim, Ar.dim)
  } : { ...Ar };
}
a(vM, "normalizeConfig");
function db(e) {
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
a(db, "captureAnimationTargetState");
function EM(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
a(EM, "restoreAnimationTargetState");
function SM(e) {
  return 1 - (1 - e) ** 3;
}
a(SM, "easeOutCubic");
function TM(e, t, n) {
  if (!e || !t) return;
  const i = SM(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
a(TM, "blendAnimationTargetState");
function wM(e) {
  const t = Q(e);
  return {
    blendFrom: db(t),
    blendElapsed: 0
  };
}
a(wM, "captureTileAnimationBlendStart");
function CM({
  placeable: e,
  blendFrom: t,
  blendElapsed: n,
  dt: i,
  blendFrames: r,
  logger: o = console
}) {
  var u, d;
  if (!t) return { blendFrom: t, blendElapsed: n };
  const s = n + i, l = Math.min(s / r, 1);
  if (l >= 1) {
    const f = ((u = e.document) == null ? void 0 : u.id) ?? "?";
    return (d = o.log) == null || d.call(o, `%c[TileAnimator ${f}] blend complete`, "color: #88FF88"), { blendFrom: null, blendElapsed: s };
  }
  const c = Q(e);
  return c ? (LM({ placeable: e, mesh: c, blendFrom: t, blendElapsed: s, dt: i, t: l, logger: o }), TM(c, t, l), IM({ mesh: c, blendElapsed: s, dt: i, logger: o }), { blendFrom: t, blendElapsed: s }) : { blendFrom: t, blendElapsed: s };
}
a(CM, "applyTileAnimationBlendFrame");
function LM({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: s }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = s.log) == null || f.call(
    s,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
a(LM, "logBlendFrame");
function IM({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
a(IM, "logBlendResult");
function mu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
a(mu, "resolveAnimationStateEntries");
function ur(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
a(ur, "getBehaviourEntryName");
function fb(e) {
  return typeof e == "string" ? void 0 : e;
}
a(fb, "getBehaviourEntryOptions");
function qm({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = wd,
  logger: o = console
}) {
  var l;
  const s = [];
  for (const c of e ?? []) {
    const u = ur(c), d = fb(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    s.push(f(t, d, n));
  }
  return s;
}
a(qm, "createBehaviourInstances");
function AM(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = ur(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
a(AM, "mapBehaviourInstancesByName");
function kM(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = ur(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
a(kM, "collectReusableBehaviourNames");
function OM({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: s,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = wd
}) {
  var b, S, E;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = mu(t, n), m = mu(t, i), g = AM(h, r), p = kM(m, g);
  _M({
    logger: c,
    tileId: d,
    currentState: n,
    nextState: i,
    oldEntries: h,
    newEntries: m,
    mesh: f,
    canonicalState: o
  }), (S = c.log) == null || S.call(
    c,
    `  reused: [${[...p].join(", ")}]  detaching: [${[...g.keys()].filter((T) => !p.has(T)).join(", ")}]`
  ), s(), MM({ oldByName: g, reusable: p, mesh: f, logger: c }), l(), f && ((E = c.log) == null || E.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const v = NM({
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
a(OM, "transitionTileAnimationState");
function MM({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, s] of e)
    t.has(o) || (s.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
a(MM, "detachStaleBehaviours");
function NM({
  newEntries: e,
  oldByName: t,
  reusable: n,
  placeable: i,
  canonicalState: r,
  mesh: o,
  logger: s,
  getBehaviourFn: l
}) {
  var u, d, f;
  const c = [];
  for (const h of e) {
    const m = ur(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = s.log) == null || u.call(s, `  → reuse "${m}"`);
      continue;
    }
    const g = fb(h), p = l(m);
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
a(NM, "buildNextActiveBehaviours");
function _M({
  logger: e,
  tileId: t,
  currentState: n,
  nextState: i,
  oldEntries: r,
  newEntries: o,
  mesh: s,
  canonicalState: l
}) {
  var d, f, h, m;
  const c = r.map((g) => ur(g)), u = o.map((g) => ur(g));
  (d = e.log) == null || d.call(
    e,
    `%c[TileAnimator ${t}] setState: ${n} → ${i}`,
    "color: #44DDFF; font-weight: bold"
  ), (f = e.log) == null || f.call(e, `  old behaviours: [${c.join(", ")}]  →  new: [${u.join(", ")}]`), s && ((h = e.log) == null || h.call(
    e,
    `  mesh BEFORE detach: pos=(${s.position.x.toFixed(2)}, ${s.position.y.toFixed(2)}) scale=(${s.scale.x.toFixed(4)}, ${s.scale.y.toFixed(4)}) alpha=${s.alpha.toFixed(4)} angle=${s.angle.toFixed(2)}`
  )), l && ((m = e.log) == null || m.call(
    e,
    `  canonical: pos=(${l.x.toFixed(2)}, ${l.y.toFixed(2)}) scale=(${l.scaleX.toFixed(4)}, ${l.scaleY.toFixed(4)}) alpha=${l.alpha.toFixed(4)} angle=${l.angle.toFixed(2)}`
  ));
}
a(_M, "logTransitionStart");
const xM = P("cinematic.tile-animator");
var Se, ri, Ge, Ct, gn, pn, Kt, Lt, tr, ae, mb, Ss, hb, gb, pb, yb, bb, vb;
const Dr = class Dr {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    O(this, ae);
    O(this, Se);
    O(this, ri);
    O(this, Ge, null);
    O(this, Ct, []);
    O(this, gn, []);
    O(this, pn, null);
    O(this, Kt, null);
    O(this, Lt, null);
    O(this, tr, 0);
    A(this, Se, t), A(this, ri, vM(n));
  }
  /** Current animation state name. */
  get state() {
    return y(this, Ge);
  }
  /**
   * Start animating in the given state.
   * @param {string} [state="idle"]
   */
  start(t = "idle") {
    A(this, Ge, t), A(this, pn, (n) => {
      if (y(this, Se).destroyed || !y(this, Se).transform) {
        this.detach();
        return;
      }
      if (!y(this, Kt)) {
        if (N(this, ae, mb).call(this), !y(this, Kt)) return;
        N(this, ae, bb).call(this), N(this, ae, pb).call(this, y(this, Ge));
        return;
      }
      y(this, Lt) && N(this, ae, Ss).call(this);
      for (const i of y(this, gn)) i.update(n);
      for (const i of y(this, Ct)) i.update(n);
      N(this, ae, gb).call(this, n);
    }), canvas.app.ticker.add(y(this, pn));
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
    if (t === y(this, Ge)) return;
    if (!y(this, Kt)) {
      A(this, Ge, t);
      return;
    }
    const n = OM({
      placeable: y(this, Se),
      config: y(this, ri),
      currentState: y(this, Ge),
      nextState: t,
      activeBehaviours: y(this, Ct),
      canonicalState: y(this, Kt),
      captureBlendStart: /* @__PURE__ */ a(() => N(this, ae, hb).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ a(() => N(this, ae, Ss).call(this), "restoreCanonical")
    });
    if (y(this, Lt)) {
      const i = y(this, Lt);
      xM.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    A(this, Ge, n.currentState), A(this, Ct, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    y(this, Se).destroyed || !y(this, Se).transform ? (A(this, Ct, []), A(this, gn, [])) : (N(this, ae, yb).call(this), N(this, ae, vb).call(this), N(this, ae, Ss).call(this)), A(this, Lt, null), A(this, Ge, null), y(this, pn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(y(this, pn)), A(this, pn, null));
  }
};
Se = new WeakMap(), ri = new WeakMap(), Ge = new WeakMap(), Ct = new WeakMap(), gn = new WeakMap(), pn = new WeakMap(), Kt = new WeakMap(), Lt = new WeakMap(), tr = new WeakMap(), ae = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
mb = /* @__PURE__ */ a(function() {
  const t = Q(y(this, Se));
  A(this, Kt, db(t));
}, "#captureCanonical"), Ss = /* @__PURE__ */ a(function() {
  const t = Q(y(this, Se));
  EM(t, y(this, Kt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
hb = /* @__PURE__ */ a(function() {
  const { blendFrom: t, blendElapsed: n } = wM(y(this, Se));
  A(this, Lt, t), A(this, tr, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
gb = /* @__PURE__ */ a(function(t) {
  const n = CM({
    placeable: y(this, Se),
    blendFrom: y(this, Lt),
    blendElapsed: y(this, tr),
    dt: t,
    blendFrames: Dr.BLEND_FRAMES
  });
  A(this, Lt, n.blendFrom), A(this, tr, n.blendElapsed);
}, "#applyBlend"), pb = /* @__PURE__ */ a(function(t) {
  A(this, Ge, t), y(this, Ct).push(
    ...qm({
      entries: mu(y(this, ri), t),
      placeable: y(this, Se)
    })
  );
}, "#attachBehaviours"), yb = /* @__PURE__ */ a(function() {
  for (const t of y(this, Ct)) t.detach();
  A(this, Ct, []);
}, "#detachBehaviours"), bb = /* @__PURE__ */ a(function() {
  y(this, gn).push(
    ...qm({
      entries: y(this, ri).always ?? [],
      placeable: y(this, Se),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), vb = /* @__PURE__ */ a(function() {
  for (const t of y(this, gn)) t.detach();
  A(this, gn, []);
}, "#detachAlwaysBehaviours"), a(Dr, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U(Dr, "BLEND_FRAMES", 8);
let yi = Dr;
const Eb = P("cinematic.dependency-waits");
function $M({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
a($M, "waitForReady");
async function PM(e = 1e4, {
  gameRef: t = globalThis.game,
  uiRef: n = globalThis.ui,
  now: i = /* @__PURE__ */ a(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval,
  setTimeoutFn: s = setTimeout,
  clearTimeoutFn: l = clearTimeout
} = {}) {
  var u, d;
  const c = (d = (u = t.modules.get(_)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
  return c != null && c.Timeline ? c.Timeline : new Promise((f) => {
    const h = i(), m = s(() => {
      var p, v;
      (v = (p = n.notifications) == null ? void 0 : p.info) == null || v.call(p, `[${_}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var v, b, S, E;
      const p = (b = (v = t.modules.get(_)) == null ? void 0 : v.api) == null ? void 0 : b.tween;
      p != null && p.Timeline ? (o(g), l(m), f(p.Timeline)) : i() - h > e && (o(g), l(m), Eb.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (E = (S = n.notifications) == null ? void 0 : S.warn) == null || E.call(S, `[${_}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
a(PM, "waitForTweenAPI");
async function Sb(e = 5e3, {
  gameRef: t = globalThis.game,
  windowRef: n = globalThis.window,
  now: i = /* @__PURE__ */ a(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval
} = {}) {
  var s;
  return n.Tagger ?? ((s = t.modules.get("tagger")) == null ? void 0 : s.api) ? !0 : new Promise((l) => {
    const c = i(), u = r(() => {
      var d;
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), Eb.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
a(Sb, "waitForTagger");
const Jt = P("cinematic.segments");
function Tb(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
a(Tb, "getSegmentOrder");
function FM(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const s of r) i.add(s);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
a(FM, "resolveSavedSegmentProgress");
function DM(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Jt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
a(DM, "applyCinematicSetup");
function RM(e, t, n, i) {
  for (let r = 0; r < i; r++) {
    const o = n[r], s = e.segments[o];
    if (s.setup)
      try {
        be(s.setup, t);
      } catch (l) {
        Jt.warn("Error applying setup for completed segment.", { segmentName: o, error: l });
      }
    if (s.landing)
      try {
        be(s.landing, t);
      } catch (l) {
        Jt.warn("Error applying landing for completed segment.", { segmentName: o, error: l });
      }
  }
}
a(RM, "applyCompletedSegmentStates");
function HM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(HM, "applySegmentSetup");
function BM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(BM, "applySegmentLanding");
function wb(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = Tb(e);
  for (const i of n) {
    const r = e.segments[i];
    if (r.setup)
      try {
        be(r.setup, t);
      } catch (o) {
        Jt.warn("Error applying setup for segment.", { segmentName: i, error: o });
      }
    if (r.landing)
      try {
        be(r.landing, t);
      } catch (o) {
        Jt.warn("Error applying landing for segment.", { segmentName: i, error: o });
      }
  }
  if (e.landing)
    try {
      be(e.landing, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level landing.", { error: i });
    }
  canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
}
a(wb, "applyAllSegmentLandingStates");
const qM = "cinematic", Rl = 5, Ne = P("cinematic.data-store");
function UM(e, t) {
  var n;
  if (e == null) return null;
  if (typeof e != "object" || Array.isArray(e))
    return Ne.warn("Invalid cinematic data; expected object.", { label: t }), null;
  if (e.trigger !== void 0 && typeof e.trigger != "string")
    return Ne.warn("Invalid cinematic trigger; expected string.", { label: t }), null;
  if (e.tracking !== void 0 && typeof e.tracking != "boolean")
    return Ne.warn("Invalid cinematic tracking flag; expected boolean.", { label: t }), null;
  if (e.synchronized !== void 0 && typeof e.synchronized != "boolean")
    return Ne.warn("Invalid cinematic synchronized flag; expected boolean.", { label: t }), null;
  if (e.segments) {
    if (typeof e.segments != "object" || Array.isArray(e.segments))
      return Ne.warn("Invalid cinematic segments; expected object.", { label: t }), null;
    for (const [i, r] of Object.entries(e.segments)) {
      if (!r || typeof r != "object" || Array.isArray(r)) {
        Ne.warn("Invalid cinematic segment; removing.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      if (r.timeline !== void 0 && !Array.isArray(r.timeline)) {
        Ne.warn("Invalid cinematic segment timeline; removing segment.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      (n = r.timeline) != null && n.length && (r.timeline = r.timeline.filter((o, s) => !o || typeof o != "object" || Array.isArray(o) ? (Ne.warn("Invalid cinematic timeline entry; removing.", { label: t, segment: i, index: s }), !1) : !0));
    }
    if (Object.keys(e.segments).length === 0)
      return Ne.warn("No valid cinematic segments; ignoring entry.", { label: t }), null;
  }
  return e.timeline !== void 0 && !Array.isArray(e.timeline) ? (Ne.warn("Invalid cinematic timeline; expected array.", { label: t }), null) : e;
}
a(UM, "validateSingleCinematic");
function jM(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
a(jM, "getSceneForCinematicData");
function ml(e) {
  const t = jM(e);
  let n = (t == null ? void 0 : t.getFlag(_, qM)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Ne.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = bd(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = vd(r);
    n.version = Rl;
  }
  if (n.version > Rl)
    return Ne.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: Rl
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return Ne.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = UM(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
a(ml, "getCinematicData");
function Qs(e, t = "default") {
  var i;
  const n = ml(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
a(Qs, "getNamedCinematic");
function WM(e) {
  const t = ml(e);
  return t ? Object.keys(t.cinematics) : [];
}
a(WM, "listCinematicNames");
const VM = P("cinematic.progress");
function Cd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
a(Cd, "progressFlagKey");
function GM(e, t, n, i) {
  game.user.setFlag(_, Cd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
a(GM, "saveSegmentProgress");
function Cb(e, t = "default") {
  game.user.unsetFlag(_, Cd(e, t)).catch(() => {
  });
}
a(Cb, "clearProgress");
function Lb(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(_, Cd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
a(Lb, "getSavedProgress");
function Si(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
a(Si, "seenFlagKey");
function zM(e, t = "default") {
  return !!game.user.getFlag(_, Si(e, t));
}
a(zM, "hasSeenCinematic");
function KM(e = 3e5) {
  var i;
  const t = (i = game.user.flags) == null ? void 0 : i[_];
  if (!t) return;
  const n = Date.now();
  for (const r of Object.keys(t)) {
    if (!r.startsWith("cinematic-progress-")) continue;
    const o = t[r];
    if (!o || typeof o.timestamp != "number") {
      game.user.unsetFlag(_, r).catch(() => {
      });
      continue;
    }
    n - o.timestamp > e && (VM.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(_, r).catch(() => {
    }));
  }
}
a(KM, "cleanupStaleProgressFlags");
function Ko(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
a(Ko, "resolveSceneId");
async function YM({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const s = Ko(e, i);
  return !s || !n ? !1 : (await n.unsetFlag(_, Si(s, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${_}] Cinematic: cleared seen flag for "${t}" on scene ${s}.`), !0);
}
a(YM, "resetCinematicSeen");
async function JM({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const s = Ko(e, r);
  if (!s || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(_, Si(s, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${_}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${s}.`), !0) : !1;
}
a(JM, "resetCinematicSeenForUser");
async function XM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Ko(e, i);
  if (!o) return !1;
  const s = Si(o, t), l = n.users.map((d) => d.getFlag(_, s) ? d.unsetFlag(_, s) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${_}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
a(XM, "resetCinematicSeenForAll");
function QM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Ko(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = Si(r, t);
  return n.users.map((s) => ({
    userId: s.id,
    name: s.name,
    color: s.color ?? "#888888",
    isGM: s.isGM,
    seen: !!s.getFlag(_, o)
  }));
}
a(QM, "getCinematicSeenStatus");
function ZM({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Qs,
  getWrapper: r = ml
} = {}) {
  const o = Ko(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
a(ZM, "hasCinematicData");
const Ib = "eidolonCinematicEditor";
function eN(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
a(eN, "getSceneControlList");
function tN(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
a(tN, "getPreferredEditorControl");
function nN(e, t = Ib) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
a(nN, "hasSceneControlTool");
function iN(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
a(iN, "addSceneControlTool");
function rN({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Ib
} = {}) {
  if (!t) return !1;
  const r = eN(e);
  if (!r.length) return !1;
  const o = tN(r);
  return !o || nN(o.tools, i) ? !1 : (iN(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
a(rN, "registerCinematicEditorButton");
function oN(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
a(oN, "listCanvasReadyCinematics");
function sN(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
a(sN, "findSavedProgressCandidate");
function Ab(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
a(Ab, "isCinematicSeen");
function aN(e, t, n) {
  return t.find((i) => !Ab(e, i, n)) ?? null;
}
a(aN, "findFirstUnseenCinematic");
function lN(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : Ab(e, r, n));
}
a(lN, "listSeenCinematics");
const ff = class ff {
  constructor() {
    U(this, "activeHandle", null);
    U(this, "activeWalkerAbort", null);
    U(this, "preSnapshot", null);
    U(this, "preTargets", null);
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
    var r, o, s, l, c;
    if (!this.preSnapshot || !this.preTargets)
      return (r = i == null ? void 0 : i.warn) == null || r.call(i, `[${_}] Cinematic: no snapshot available for revert.`), !1;
    this.cancelRunning("reverted");
    try {
      t(this.preSnapshot, this.preTargets), (s = (o = n == null ? void 0 : n.perception) == null ? void 0 : o.update) == null || s.call(o, { refreshLighting: !0, refreshVision: !0 }), (l = i == null ? void 0 : i.log) == null || l.call(i, `[${_}] Cinematic: reverted to pre-cinematic state.`);
    } catch (u) {
      (c = i == null ? void 0 : i.error) == null || c.call(i, `[${_}] Cinematic: error during revert:`, u);
    }
    return this.clearSnapshot(), !0;
  }
};
a(ff, "CinematicPlaybackSession");
let hu = ff;
const gu = /* @__PURE__ */ new Set(), cN = P("cinematic.playback-progress");
function uN(e) {
  for (const t of gu)
    try {
      t(e);
    } catch (n) {
      cN.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
a(uN, "emitPlaybackEvent");
function dN(e) {
  return gu.add(e), () => gu.delete(e);
}
a(dN, "onPlaybackProgress");
const fN = P("cinematic.gates");
async function mN(e, t, n, {
  AnimatorClass: i = yi,
  createAwaitPromiseFn: r = by,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const s = { ...e };
  fN.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
  let l = null;
  if (e.event === "tile-click" && e.target && e.animation) {
    const c = t.get(e.target);
    (c == null ? void 0 : c.kind) === "placeable" && c.placeable && (l = new i(c.placeable, e.animation), l.start());
  }
  try {
    if (e.timeout && e.timeout > 0) {
      const c = new Promise((d) => o(d, e.timeout)), u = r(s, { signal: n.signal, eventBus: null });
      await Promise.race([u, c]);
    } else
      await r(s, { signal: n.signal, eventBus: null });
  } finally {
    l && l.detach();
  }
}
a(mN, "processGate");
function hN(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
a(hN, "getCrossSceneTransition");
async function gN({
  sceneId: e,
  cinematicName: t,
  data: n,
  segment: i,
  visitedChain: r,
  game: o = globalThis.game,
  clearProgress: s,
  stopSounds: l,
  logger: c = globalThis.console
} = {}) {
  var m, g;
  const u = hN(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${_}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), s == null || s(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(_, Si(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${_}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
a(gN, "handleCrossSceneTransition");
async function pN({
  id: e,
  cinematicName: t,
  segmentName: n,
  segment: i,
  targets: r,
  Timeline: o,
  isSynchronized: s,
  abortController: l,
  playbackSession: c,
  emitEvent: u,
  buildSegmentTimeline: d = _A,
  computeDuration: f = Td
}) {
  const h = f(i.timeline);
  u({ type: "timeline-start", segmentName: n, durationMs: h });
  const { tl: m } = d(
    { setup: {}, timeline: i.timeline },
    r,
    o,
    {
      timelineName: `cinematic-${e}-${t}-${n}`,
      onStepComplete: /* @__PURE__ */ a((p) => {
        u({ type: "step-complete", segmentName: n, stepIndex: p });
      }, "onStepComplete")
    }
  ), g = m.run({
    broadcast: s,
    commit: s
  });
  c.setActiveHandle(g);
  try {
    await yN({ tl: m, abortController: l });
  } catch (p) {
    if (p.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw p;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
a(pN, "runSegmentTimeline");
function yN({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
a(yN, "waitForTimelineOutcome");
async function bN({
  id: e,
  cinematicName: t,
  data: n,
  targets: i,
  cancelled: r,
  errored: o,
  playbackSession: s,
  clearSceneProgress: l,
  stopSounds: c,
  emitEvent: u,
  logger: d,
  setSeenFlag: f = /* @__PURE__ */ a((g) => game.user.setFlag(_, g, !0), "setSeenFlag"),
  seenKey: h = Si,
  applyLandingStates: m = wb
}) {
  return s.clearActiveRun(), l(e, t), c(), s.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${_}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${_}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
a(bN, "finalizeCinematicPlayback");
function vN({
  playbackSession: e,
  setPendingCinematic: t,
  getSceneId: n = /* @__PURE__ */ a(() => {
    var v;
    return (v = canvas.scene) == null ? void 0 : v.id;
  }, "getSceneId"),
  getSceneName: i = /* @__PURE__ */ a(() => {
    var v;
    return (v = canvas.scene) == null ? void 0 : v.name;
  }, "getSceneName"),
  getSceneCinematic: r = Qs,
  resolveTargets: o = gd,
  waitForTimeline: s = PM,
  waitForSelectorDependencies: l = Sb,
  stopSounds: c = IA,
  emitEvent: u = uN,
  getProgress: d = Lb,
  saveProgress: f = GM,
  clearSceneProgress: h = Cb,
  handleTransition: m = gN,
  logger: g = console,
  notifications: p = /* @__PURE__ */ a(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function v(b, S = "default", E = null) {
    var ce, Z, ue;
    const T = b ?? n();
    if (!T) return;
    const I = `${T}:${S}`;
    if (E || (E = /* @__PURE__ */ new Set()), E.has(I)) {
      g.warn(`[${_}] Cinematic: circular transition detected at "${I}". Stopping chain.`), (Z = (ce = p()) == null ? void 0 : ce.warn) == null || Z.call(ce, "Cinematic: circular transition detected, stopping.");
      return;
    }
    E.add(I), e.cancelRunning("replaced");
    const w = r(T, S);
    if (!w) {
      g.warn(`[${_}] Cinematic: no cinematic "${S}" on scene ${T}.`);
      return;
    }
    const L = await s();
    if (!L || n() !== T || (await l(), n() !== T)) return;
    const { targets: k, unresolved: M } = o(w);
    if (g.log(`[${_}] Cinematic "${S}": resolved ${k.size} targets`), M.length && g.warn(`[${_}] Cinematic "${S}": skipping ${M.length} unresolved: ${M.join(", ")}`), k.size === 0) {
      g.warn(`[${_}] Cinematic "${S}": no targets could be resolved on scene ${T}.`);
      return;
    }
    const x = jA(w);
    e.setSnapshot(wA(x, k), k);
    const F = d(T, S), D = e.startWalker(), j = w.synchronized === !0 && game.user.isGM, R = Tb(w);
    if (R.length === 0) {
      g.warn(`[${_}] Cinematic "${S}": no segments to execute.`);
      return;
    }
    const { startIdx: W, completedSegments: G } = FM(R, F);
    F && W > 0 && g.log(`[${_}] Cinematic "${S}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), DM(w, k, { cinematicName: S }), RM(w, k, R, W);
    let q = !1, B = !1;
    u({ type: "playback-start", sceneName: i() ?? T });
    try {
      for (let ie = W; ie < R.length; ie++) {
        if (D.signal.aborted) {
          q = !0;
          break;
        }
        if (n() !== T) {
          q = !0;
          break;
        }
        const de = R[ie], Me = w.segments[de];
        if (g.log(`[${_}] Cinematic "${S}": entering segment "${de}"`), u({ type: "segment-start", segmentName: de }), f(T, S, de, [...G]), Me.gate) {
          u({ type: "gate-wait", segmentName: de, gate: Me.gate });
          try {
            await mN(Me.gate, k, D);
          } catch (Lr) {
            if (D.signal.aborted) {
              q = !0;
              break;
            }
            throw Lr;
          }
          u({ type: "gate-resolved", segmentName: de });
        }
        if (D.signal.aborted) {
          q = !0;
          break;
        }
        if (HM(Me, k, { cinematicName: S, segmentName: de }), (ue = Me.timeline) != null && ue.length && (await pN({
          id: T,
          cinematicName: S,
          segmentName: de,
          segment: Me,
          targets: k,
          Timeline: L,
          isSynchronized: j,
          abortController: D,
          playbackSession: e,
          emitEvent: u
        })).cancelled) {
          q = !0;
          break;
        }
        if (D.signal.aborted) {
          q = !0;
          break;
        }
        BM(Me, k, { cinematicName: S, segmentName: de }), u({ type: "segment-complete", segmentName: de }), G.add(de);
        const Y = await m({
          sceneId: T,
          cinematicName: S,
          data: w,
          segment: Me,
          visitedChain: E,
          clearProgress: h,
          stopSounds: c
        });
        if (Y.handled) {
          e.clearActiveRun(), t == null || t(Y.pending);
          return;
        }
      }
    } catch (ie) {
      B = !0, g.error(`[${_}] Cinematic "${S}" error on scene ${T}:`, ie);
    }
    await bN({
      id: T,
      cinematicName: S,
      data: w,
      targets: k,
      cancelled: q,
      errored: B,
      playbackSession: e,
      clearSceneProgress: h,
      stopSounds: c,
      emitEvent: u,
      logger: g
    });
  }
  return a(v, "playCinematic"), { playCinematic: v };
}
a(vN, "createCinematicPlaybackController");
function EN({
  logger: e,
  playCinematic: t,
  playbackSession: n,
  waitForReady: i,
  waitForTagger: r,
  getCinematicData: o,
  listCanvasReadyCinematics: s,
  findSavedProgressCandidate: l,
  findFirstUnseenCinematic: c,
  listSeenCinematics: u,
  getSavedProgress: d,
  hasSeenCinematic: f,
  clearProgress: h,
  resolveAllTargets: m,
  applyAllSegmentLandingStates: g,
  getCanvas: p = /* @__PURE__ */ a(() => globalThis.canvas, "getCanvas"),
  getGame: v = /* @__PURE__ */ a(() => globalThis.game, "getGame")
}) {
  let b = 0, S = null;
  function E(I) {
    S = I;
  }
  a(E, "setPendingCinematic");
  async function T() {
    var j;
    const I = ++b, w = e.withOperation(`canvas-ready-${I}`);
    if (w.event("canvas-ready", { generation: I, gameReady: (j = v()) == null ? void 0 : j.ready }), await i(), I !== b) return;
    w.debug("Game is ready.");
    const L = p(), k = L == null ? void 0 : L.scene;
    if (!k) {
      w.debug("No canvas scene; exiting.");
      return;
    }
    if (S && S.sceneId === k.id) {
      const R = S;
      S = null, w.info("Picking up pending cross-scene transition.", {
        sceneId: k.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(k.id, R.cinematicName, R.visitedChain);
      } catch (W) {
        w.error("Pending transition playback failed.", W, {
          sceneId: k.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    S = null;
    const M = o(k.id);
    if (!M) {
      w.debug("No cinematic flag on scene; exiting.", { sceneId: k.id });
      return;
    }
    w.debug("Found cinematic flag data.", {
      sceneId: k.id,
      count: Object.keys(M.cinematics).length
    });
    const x = s(M);
    if (x.length === 0) {
      w.debug("No canvasReady cinematics; exiting.", { sceneId: k.id });
      return;
    }
    const F = l(k.id, x, d);
    if (I !== b) return;
    if (F) {
      w.info("Resuming saved cinematic progress.", {
        sceneId: k.id,
        cinematicName: F.name,
        segmentName: F.savedProgress.currentSegment
      });
      try {
        await t(k.id, F.name);
      } catch (R) {
        w.error("Resumed cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: F.name
        });
      }
      return;
    }
    const D = c(k.id, x, f);
    if (!D) {
      if (w.debug("All canvasReady cinematics already seen.", { sceneId: k.id }), SN(k.id, x, h), n.cancelActiveHandle("already-seen"), await r(), I !== b) return;
      Um({
        cinematics: x,
        sceneId: k.id,
        runLogger: w,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), L.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (I === b && (w.info("Playing first unseen canvasReady cinematic.", {
      sceneId: k.id,
      cinematicName: D.name
    }), await r(), I === b)) {
      Um({
        cinematics: u(k.id, x, f, { exceptName: D.name }),
        sceneId: k.id,
        runLogger: w,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(k.id, D.name);
      } catch (R) {
        w.error("CanvasReady cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: D.name
        });
      }
    }
  }
  return a(T, "onCanvasReady"), { onCanvasReady: T, setPendingCinematic: E };
}
a(EN, "createCinematicCanvasReadyController");
function SN(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
a(SN, "clearAllCanvasReadyProgress");
function Um({
  cinematics: e,
  sceneId: t,
  runLogger: n,
  resolveAllTargets: i,
  applyAllSegmentLandingStates: r
}) {
  for (const { name: o, data: s } of e)
    try {
      const { targets: l } = i(s);
      r(s, l);
    } catch (l) {
      n.error("Failed to apply landing states for seen cinematic.", l, {
        sceneId: t,
        cinematicName: o
      });
    }
}
a(Um, "applyLandingStatesForCinematics");
const Ld = new hu(), Id = P("cinematic"), TN = le("cinematic", { logger: Id });
let Zs = null;
const kb = EN({
  logger: Id,
  playbackSession: Ld,
  playCinematic: /* @__PURE__ */ a((...e) => Zs(...e), "playCinematic"),
  waitForReady: $M,
  waitForTagger: Sb,
  getCinematicData: ml,
  listCanvasReadyCinematics: oN,
  findSavedProgressCandidate: sN,
  findFirstUnseenCinematic: aN,
  listSeenCinematics: lN,
  getSavedProgress: Lb,
  hasSeenCinematic: zM,
  clearProgress: Cb,
  resolveAllTargets: gd,
  applyAllSegmentLandingStates: wb
});
({ playCinematic: Zs } = vN({
  playbackSession: Ld,
  setPendingCinematic: kb.setPendingCinematic
}));
const wN = /* @__PURE__ */ a((e, t = "default") => YM({ sceneId: e, cinematicName: t }), "resetCinematic"), CN = /* @__PURE__ */ a((e, t, n = "default") => JM({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), LN = /* @__PURE__ */ a((e, t = "default") => XM({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), IN = /* @__PURE__ */ a((e, t = "default") => QM({ sceneId: e, cinematicName: t }), "getSeenStatus"), AN = /* @__PURE__ */ a((e, t) => ZM({ sceneId: e, cinematicName: t }), "hasCinematic");
function kN() {
  Ld.revert({ applyState: be, canvas });
}
a(kN, "revertCinematic");
function ON() {
  Hooks.on("getSceneControlButtons", (e) => {
    rN({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ a(() => {
        new cu({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
a(ON, "registerEditorButton");
function MN() {
  return TN.run(() => {
    Hooks.on("canvasReady", kb.onCanvasReady), ON(), Hooks.once("ready", () => {
      KM();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Zs,
        reset: wN,
        resetForUser: CN,
        resetForAll: LN,
        getSeenStatus: IN,
        has: AN,
        get: Qs,
        list: WM,
        revert: kN,
        onPlaybackProgress: dN,
        TileAnimator: yi,
        registerBehaviour: ne,
        getBehaviour: wd,
        trigger: /* @__PURE__ */ a(async (t, n, i = "default") => {
          var s;
          const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
          if (!r) return;
          const o = Qs(r, i);
          o && (o.trigger && o.trigger !== t || await Zs(r, i));
        }, "trigger")
      }, Id.info("Cinematic API registered.", { version: 5 });
    });
  });
}
a(MN, "registerCinematicHooks");
function pu(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let s = t.x - (e.x + r), l = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * s + d * l, h = u * l - d * s;
    s = f, l = h;
  }
  return s += r, l += o, s >= 0 && s <= n && l >= 0 && l <= i;
}
a(pu, "pointWithinTile");
cl("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = Mn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, s = [];
  for (const { placeable: g } of o) {
    const p = new yi(g, e.animation);
    p.start("idle"), s.push({ placeable: g, animator: p });
  }
  const l = document.getElementById("board");
  let c = null;
  const u = /* @__PURE__ */ a((g) => {
    const p = canvas.activeLayer;
    if (!p) return;
    const v = p.toLocal(g);
    if (!v || isNaN(v.x) || isNaN(v.y)) return;
    let b = !1;
    for (const { placeable: S, animator: E } of s)
      pu(S.document, v) ? (b = !0, E.state !== "hover" && E.setState("hover")) : E.state === "hover" && E.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ a((g) => {
    if (g.button !== 0) return;
    const p = canvas.activeLayer;
    if (!p) return;
    const v = p.toLocal(g);
    isNaN(v.x) || isNaN(v.y) || !o.filter(({ doc: S }) => pu(S, v)).sort((S, E) => (E.doc.sort ?? 0) - (S.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
  }, "onPointerDown");
  l == null || l.addEventListener("pointerdown", d, { capture: !0 });
  const f = /* @__PURE__ */ a(() => {
    h(), i(t.signal.reason ?? "aborted");
  }, "onAbort");
  t.signal.addEventListener("abort", f, { once: !0 });
  function h() {
    l == null || l.removeEventListener("pointerdown", d, { capture: !0 }), l == null || l.removeEventListener("pointermove", u), t.signal.removeEventListener("abort", f);
    for (const { animator: g } of s)
      g.detach();
    c !== null ? (document.body.style.cursor = c, c = null) : document.body.style.cursor = "";
  }
  a(h, "cleanup");
}) : Promise.reject(new Error('await tile-click: "target" is required')));
MN();
const Ob = P("placeable-picker"), NN = le("placeable-picker", { logger: Ob });
function _N() {
  return NN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ a((t) => Xs.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: Mn,
        /** Parse a selector string into { type, value }. */
        parseSelector: md,
        /** Build a selector string from { type, value }. */
        buildSelector: RA,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: My,
        /** Canvas highlight utilities. */
        highlight: {
          add: Js,
          remove: cr,
          has: Ky,
          clearAll: Yy
        }
      }, Ob.info("API registered.");
    });
  });
}
a(_N, "registerPlaceablePickerHooks");
_N();
const Gr = "canvas-popup", xN = 100;
function $N(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
a($N, "canvasToScreen");
function PN() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
a(PN, "getZoom");
function yu(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
a(yu, "resolveUnit");
function jm(e) {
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
a(jm, "resolveCanvasPopupAnchor");
function FN({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? DN(t).width : yu(e, n);
}
a(FN, "resolveCanvasPopupWidth");
function DN(e) {
  var i, r, o, s, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (s = globalThis.canvas) == null ? void 0 : s.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
a(DN, "getCanvasPopupAnchorSize");
function RN(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
a(RN, "getCanvasPopupAnchorPoint");
function HN(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 0 && (e.contains(r.target) || t());
  }
  return a(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
a(HN, "attachClickOutside");
function BN(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 2 && (e.contains(r.target) || t());
  }
  return a(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
a(BN, "attachRightClickOutside");
function qN(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return a(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
a(qN, "attachEscape");
function UN({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(HN(e, () => n("clickOutside"))), t.rightClickOutside && i.push(BN(e, () => n("rightClickOutside"))), t.escape && i.push(qN(e, () => n("escape"))), i;
}
a(UN, "attachCanvasPopupDismissals");
function jN({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = Gr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = xN;
  const n = document.createElement("div");
  return n.className = `${Gr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
a(jN, "createCanvasPopupDom");
function WN({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = FN({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
a(WN, "applyCanvasPopupContentWidth");
function VN(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
a(VN, "setCanvasPopupContent");
function GN(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${Gr}--visible`);
    });
    return;
  }
  e.classList.add(`${Gr}--visible`);
}
a(GN, "revealCanvasPopupElement");
function zN(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${Gr}--visible`);
  const n = /* @__PURE__ */ a(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
a(zN, "removeCanvasPopupElement");
const ns = 8, Wm = 0.5, Vm = Object.freeze({ x: -99999, y: -99999 });
function KN({
  element: e,
  anchor: t,
  offset: n,
  anchorX: i,
  anchorY: r,
  sizeUnit: o,
  clampToViewport: s,
  lastScreenPos: l
}) {
  if (!e) return { moved: !1, lastScreenPos: l };
  const c = RN(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = PN(), d = o !== "screen", f = {
    x: c.x + yu(n.x, o),
    y: c.y + yu(n.y, o)
  }, h = $N(f);
  if (Math.abs(h.x - l.x) < Wm && Math.abs(h.y - l.y) < Wm)
    return { moved: !1, lastScreenPos: l };
  YN({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = JN({ rect: m, anchorX: i, anchorY: r }), p = s ? XN({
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
a(KN, "repositionCanvasPopup");
function YN({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
a(YN, "applyPopupScale");
function JN({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
a(JN, "computePopupOriginOffset");
function XN({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - ns, r = window.innerHeight - n.height - ns;
  return {
    x: Math.max(ns, Math.min(e, i)),
    y: Math.max(ns, Math.min(t, r))
  };
}
a(XN, "clampPopupPosition");
function QN({ logger: e }) {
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
          } catch (l) {
            e.error("Canvas popup listener failed.", l, { event: i });
          }
    }
  };
}
a(QN, "createCanvasPopupEventBus");
var yn, ze, oi;
const mf = class mf {
  constructor() {
    O(this, yn, null);
    O(this, ze, null);
    O(this, oi, null);
  }
  bind(t, n) {
    A(this, oi, n), y(this, yn) == null && A(this, yn, Hooks.on("canvasPan", () => {
      var i;
      return (i = y(this, oi)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !y(this, ze)) {
      A(this, ze, () => {
        var o;
        return (o = y(this, oi)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(y(this, ze));
      return;
    }
    !n && y(this, ze) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(y(this, ze)), A(this, ze, null));
  }
  dispose() {
    var t;
    y(this, yn) != null && (Hooks.off("canvasPan", y(this, yn)), A(this, yn, null)), y(this, ze) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(y(this, ze)), A(this, ze, null)), A(this, oi, null);
  }
};
yn = new WeakMap(), ze = new WeakMap(), oi = new WeakMap(), a(mf, "CanvasPopupTrackingController");
let bu = mf;
const Hl = /* @__PURE__ */ new Set(), ZN = P("canvas-popup.core"), hf = class hf {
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
    this._anchor = jm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = QN({ logger: ZN }), this._tracking = new bu(), this._lastScreenPos = { ...Vm };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = jN({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, WN({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), GN(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ a((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...UN({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, Hl.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, Hl.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (zN(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    VN(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = jm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...Vm }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = KN({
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
    for (const t of [...Hl])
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
a(hf, "CanvasPopup");
let ea = hf;
const xn = "canvas-popup-options", e_ = P("canvas-popup.option-list");
function t_({ sections: e = [] } = {}) {
  const t = /* @__PURE__ */ new Map(), n = document.createElement("div");
  n.className = xn;
  for (const l of e) {
    const c = document.createElement("div");
    c.className = `${xn}__section`;
    const u = document.createElement("div");
    u.className = `${xn}__header`, u.textContent = l.label, c.appendChild(u);
    for (const d of l.items) {
      const f = document.createElement("div");
      f.className = `${xn}__item`, d.active && f.classList.add(`${xn}__item--active`), f.dataset.key = l.key, f.dataset.value = d.value;
      const h = document.createElement("span");
      h.className = `${xn}__dot`, f.appendChild(h);
      const m = document.createElement("span");
      m.className = `${xn}__label`, m.textContent = d.label, f.appendChild(m), f.addEventListener("click", (g) => {
        i("select", l.key, d.value, d, g);
      }), f.addEventListener("mouseenter", () => {
        i("hover", l.key, d.value, d);
      }), f.addEventListener("mouseleave", () => {
        i("hoverEnd", l.key, d.value, d);
      }), c.appendChild(f);
    }
    n.appendChild(c);
  }
  function i(l, ...c) {
    const u = t.get(l);
    if (u)
      for (const d of u)
        try {
          d(...c);
        } catch (f) {
          e_.error("Option list listener failed.", f, { event: l });
        }
  }
  a(i, "emit");
  function r(l, c) {
    t.has(l) || t.set(l, /* @__PURE__ */ new Set()), t.get(l).add(c);
  }
  a(r, "on");
  function o(l, c) {
    var u;
    (u = t.get(l)) == null || u.delete(c);
  }
  a(o, "off");
  function s() {
    t.clear(), n.remove();
  }
  return a(s, "destroy"), { element: n, on: r, off: o, destroy: s };
}
a(t_, "createOptionList");
const Mb = P("canvas-popup"), n_ = le("canvas-popup", { logger: Mb });
function i_() {
  return n_.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: ea,
        content: { createOptionList: t_ }
      }, Mb.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => ea.destroyAll());
  });
}
a(i_, "registerCanvasPopupHooks");
i_();
function r_(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
a(r_, "buildAnimatorConfig");
function o_(e, t, n, i, {
  AnimatorClass: r = yi
} = {}) {
  Nb(e, i);
  const o = r_(n), s = new r(t, o);
  return s.start("idle"), i.set(e, s), s;
}
a(o_, "startHoverAnimator");
function Nb(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
a(Nb, "stopHoverAnimator");
const s_ = P("tile-interactions.click-animation");
function Bl(e, t, n, i) {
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
a(Bl, "buildClickParams");
function a_(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
a(a_, "captureRefGeometry");
async function l_(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = Tr
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", s = i(o);
  if (!s) {
    s_.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? a_(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await s.execute(
      Bl(r, t, m, d),
      { durationMS: l, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = l / 2;
  await s.execute(
    Bl(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await s.execute(
    Bl(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
a(l_, "playClickAnimation");
function _b(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
a(_b, "hasAnimationStates");
function c_({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = _b(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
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
a(c_, "buildWatchedPlaceableEntry");
const u_ = "eidolon-utilities";
async function d_(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: s = /* @__PURE__ */ a(() => null, "getHoveredPlaceableId"),
  playAnimation: l = l_,
  resolveUuid: c = globalThis.fromUuid,
  logger: u = console
} = {}) {
  var f, h;
  const d = e.doc.id;
  if (t.has(d)) return !1;
  t.add(d);
  try {
    if (i(d), (f = e.clickConfig) != null && f.length) {
      const m = e.clickConfig.map((g) => l(e.doc, g, { toggleStates: n }));
      await Promise.all(m);
    }
    if (e.macroUuid) {
      const m = await c(e.macroUuid);
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${u_}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), _b(e.animConfig) && (r(d, e.placeable, e.animConfig), s() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
a(d_, "handleWatchedPlaceableClick");
function f_(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, s = n.height ?? 0, l = e.rotation ?? 0, c = i + o / 2, u = r + s / 2;
  let d = t.x - c, f = t.y - u;
  if (l !== 0) {
    const h = Math.toRadians(l), m = Math.cos(h), g = Math.sin(h), p = m * d + g * f, v = m * f - g * d;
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
      return !Array.isArray(h) || h.length < 6 ? !1 : m_(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
a(f_, "pointWithinDrawing");
function m_(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[s], d = n[s + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
a(m_, "pointInPolygon");
function Gm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
a(Gm, "canvasEventToLocalPoint");
function zm(e, t, {
  pointWithinTileFn: n = pu,
  pointWithinDrawingFn: i = f_
} = {}) {
  let r = null, o = -1 / 0;
  for (const s of t.values()) {
    if (!(s.placeableType === "drawing" ? i(s.doc, e) : n(s.doc, e))) continue;
    const c = h_(s);
    c > o && (r = s, o = c);
  }
  return r;
}
a(zm, "hitTestWatchedPlaceables");
function h_(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
a(h_, "getPlaceableSortScore");
function g_({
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
  const l = (m = e == null ? void 0 : e.animConfig) == null ? void 0 : m.cursor, c = !!((g = e == null ? void 0 : e.clickConfig) != null && g.length || e != null && e.macroUuid), u = !!(r && s && (l === !0 || l !== !1 && c));
  let d = o;
  return u ? (d === null && (d = (i == null ? void 0 : i.style.cursor) ?? ""), i && (i.style.cursor = "pointer")) : d !== null && (i && (i.style.cursor = d), d = null), { hoveredPlaceableId: s, savedCursor: d };
}
a(g_, "updatePlaceableHoverState");
function p_({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
a(p_, "resetPlaceableHoverState");
function y_({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(s) {
    var f;
    const l = Gm(s);
    if (!l) return;
    const c = zm(l, e.watchedPlaceables), u = document.getElementById("board"), d = g_({
      hit: c,
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: u,
      onTokenLayer: (f = canvas.tokens) == null ? void 0 : f.active,
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = d.hoveredPlaceableId, e.savedCursor = d.savedCursor;
  }
  a(i, "onPointerMove");
  function r(s) {
    var u, d;
    if (s.button !== 0 || !((u = canvas.tokens) != null && u.active)) return;
    const l = Gm(s);
    if (!l) return;
    const c = zm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || d_(c, {
      clickingPlaceables: e.clickingPlaceables,
      toggleStates: e.toggleStates,
      stopHoverAnimator: n,
      startHoverAnimator: t,
      activeHoverAnimators: e.activeHoverAnimators,
      getHoveredPlaceableId: /* @__PURE__ */ a(() => e.hoveredPlaceableId, "getHoveredPlaceableId")
    }));
  }
  a(r, "onPointerDown");
  function o() {
    const s = p_({
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: document.getElementById("board"),
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = s.hoveredPlaceableId, e.savedCursor = s.savedCursor;
  }
  return a(o, "onPointerLeave"), {
    onPointerMove: i,
    onPointerDown: r,
    onPointerLeave: o
  };
}
a(y_, "createBoardPointerController");
const ql = "eidolon-utilities", b_ = "tile-animations", v_ = "tile-interactions", E_ = "idle-animation";
function S_(e) {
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
a(S_, "migrateIdleTweenToAlways");
function xb(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, ql, b_);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, ql, E_), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, ql, v_);
  let r = [], o = [], s = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(S_);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || l.length > 0 ? { always: r, idle: o, hover: s, click: l } : null;
}
a(xb, "readUnifiedConfig");
function T_({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = xb,
  buildEntry: i = c_,
  getBoard: r = /* @__PURE__ */ a(() => document.getElementById("board"), "getBoard")
} = {}) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new Set(), u = {
    watchedPlaceables: o,
    activeHoverAnimators: s,
    toggleStates: l,
    clickingPlaceables: c,
    hoveredPlaceableId: null,
    savedCursor: null
  };
  function d(b, S, E) {
    return e == null ? void 0 : e(b, S, E, s);
  }
  a(d, "startAnimator");
  function f(b) {
    return t == null ? void 0 : t(b, s);
  }
  a(f, "stopAnimator");
  function h() {
    for (const b of Array.from(s.keys()))
      f(b);
    o.clear(), c.clear(), u.hoveredPlaceableId = null, v();
  }
  a(h, "resetForRebuild");
  function m(b, S, E) {
    const T = n(b), I = i({ doc: b, placeable: S, placeableType: E, config: T });
    return I ? (o.set(b.id, I), I.hasAnimations && d(b.id, S, T), I) : null;
  }
  a(m, "registerPlaceable");
  function g(b, S) {
    const E = b == null ? void 0 : b.id;
    if (!E) return null;
    const T = b.object;
    if (!T)
      return p(b), null;
    const I = n(b), w = i({ doc: b, placeable: T, placeableType: S, config: I });
    return w ? (f(E), o.set(E, w), w.hasAnimations && d(E, T, I), w) : (p(b), null);
  }
  a(g, "updatePlaceable");
  function p(b) {
    const S = b == null ? void 0 : b.id;
    return S ? (f(S), o.delete(S), c.delete(S), u.hoveredPlaceableId === S && (u.hoveredPlaceableId = null, v()), !0) : !1;
  }
  a(p, "removePlaceable");
  function v() {
    if (u.savedCursor === null) return;
    const b = r();
    b && (b.style.cursor = u.savedCursor), u.savedCursor = null;
  }
  return a(v, "restoreSavedCursor"), {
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
a(T_, "createInteractionSession");
function w_(e, t) {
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
a(w_, "scanCanvasInteractionPlaceables");
function C_(e, {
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
a(C_, "attachBoardInteractionListeners");
function L_(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
a(L_, "detachBoardInteractionListeners");
let ta = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Qt = T_({
  startHoverAnimator: o_,
  stopHoverAnimator: Nb
}), Ul = y_({
  state: Qt.state,
  startHoverAnimator: Qt.startAnimator,
  stopHoverAnimator: Qt.stopAnimator
});
function I_(e, t, n) {
  Qt.registerPlaceable(e, t, n);
}
a(I_, "registerPlaceable");
function hl() {
  Qt.resetForRebuild(), Bb(), w_(canvas, I_), Qt.hasWatchedPlaceables && Hb();
}
a(hl, "rebuild");
function A_() {
  hl();
}
a(A_, "refreshInteractions");
function $b(e) {
  Fb(e, "tile");
}
a($b, "updateTile");
function k_(e) {
  Db(e);
}
a(k_, "removeTile");
function Pb(e) {
  Fb(e, "drawing");
}
a(Pb, "updateDrawing");
function O_(e) {
  Db(e);
}
a(O_, "removeDrawing");
function Fb(e, t) {
  Qt.updatePlaceable(e, t), Rb();
}
a(Fb, "updatePlaceable");
function Db(e) {
  Qt.removePlaceable(e), Rb();
}
a(Db, "removePlaceable");
function Rb() {
  if (!Qt.hasWatchedPlaceables) {
    Bb();
    return;
  }
  ta.pointerMove || Hb();
}
a(Rb, "syncListeners");
function Hb() {
  const e = document.getElementById("board");
  ta = C_(e, {
    onPointerMove: Ul.onPointerMove,
    onPointerDown: Ul.onPointerDown,
    onPointerLeave: Ul.onPointerLeave
  });
}
a(Hb, "attachCurrentBoardListeners");
function Bb() {
  const e = document.getElementById("board");
  ta = L_(e, ta);
}
a(Bb, "detachCurrentBoardListeners");
const qb = [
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
], M_ = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], na = {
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
}, Li = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, xi = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, Ts = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, Ub = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function jb(e, t) {
  var o;
  const n = ((o = e.querySelector(".ti-effect__type")) == null ? void 0 : o.value) ?? "float", i = t[n], r = { name: n };
  if (i)
    for (const s of i) {
      const l = e.querySelector(`.ti-effect__${s.key}`);
      if (l)
        if (s.type === "color")
          r[s.key] = l.value;
        else if (s.type === "select")
          r[s.key] = l.value;
        else {
          const c = Number.parseFloat(l.value);
          Number.isNaN(c) || (r[s.key] = c);
        }
    }
  return r;
}
a(jb, "readEffectSlot");
function Wb(e) {
  var u, d, f, h, m, g, p, v, b, S, E, T, I, w;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? xi.fromColor, k = ((p = e.querySelector(".ti-click__to-color")) == null ? void 0 : p.value) ?? ((v = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : v.value) ?? xi.toColor, M = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: k, mode: M, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((S = e.querySelector(".ti-click__from-scale")) == null ? void 0 : S.value), k = Number.parseFloat((E = e.querySelector(".ti-click__to-scale")) == null ? void 0 : E.value);
    return Number.isNaN(L) || Number.isNaN(k) || L <= 0 || k <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: k, ...o };
  }
  const s = ((T = e.querySelector(".ti-click__attribute")) == null ? void 0 : T.value) ?? Li.attribute, l = Number.parseFloat((I = e.querySelector(".ti-click__from")) == null ? void 0 : I.value), c = Number.parseFloat((w = e.querySelector(".ti-click__to")) == null ? void 0 : w.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: s, from: l, to: c, ...o };
}
a(Wb, "readClickSlot");
function Km(e, t) {
  var o, s, l;
  const n = ((s = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : s.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: jl(e, "ti-always-slot", t),
    idle: jl(e, "ti-idle-slot", t),
    hover: jl(e, "ti-hover-slot", t),
    click: N_(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
a(Km, "readTileAnimationFormConfig");
function jl(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = jb(r, n);
    o && i.push(o);
  }
  return i;
}
a(jl, "readAllEffectSlots");
function N_(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Wb(n);
    i && t.push(i);
  }
  return t;
}
a(N_, "readAllClickConfigs");
const is = "eidolon-utilities", Ym = "tile-animations", __ = "tile-interactions", x_ = "idle-animation";
let qi = null;
function $_({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (qi) {
      Jm(i);
      return;
    }
    const o = Km(t, na);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (qi = new yi(r, o), qi.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    Jm();
    const r = Km(t, na), o = P_(r), s = {
      [`flags.${is}.-=${Ym}`]: null,
      [`flags.${is}.-=${__}`]: null,
      [`flags.${is}.-=${x_}`]: null
    };
    e.update(s).then(() => {
      if (o)
        return e.update({ [`flags.${is}.${Ym}`]: r });
    });
  });
}
a($_, "bindTileAnimationSectionActions");
function P_(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
a(P_, "hasTileAnimationFormData");
function Jm(e = null) {
  qi && (qi.detach(), qi = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
a(Jm, "stopPreview");
function F_(e, t) {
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
a(F_, "appendInteractionOptions");
function D_(e, t) {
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
  }), i.appendChild(s), H_(i, o), e.appendChild(i);
}
a(D_, "appendMacroField");
function R_(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
a(R_, "appendPreviewActions");
function H_(e, t) {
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
a(H_, "bindMacroDrop");
let K = null;
function Wl() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
a(Wl, "clearInsertIndicators");
function Xm(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
a(Xm, "setDragActive");
function ia(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
a(ia, "notifyReorder");
function Vb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    K = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), Xm(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!K || K.group !== t || K.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), s = o.top + o.height / 2, l = r.clientY < s ? "before" : "after";
    (K.insertTarget !== e || K.insertMode !== l) && (Wl(), e.classList.add(l === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), K.insertTarget = e, K.insertMode = l);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (K == null ? void 0 : K.insertTarget) === e && (K.insertTarget = null, K.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), Wl(), !K || K.group !== t || K.card === e) return;
    const o = K.card, s = K.sourceContainer, l = e.parentElement;
    K.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), ia(l, o), s !== l && ia(s, o), K = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), Wl(), Xm(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    K = null;
  });
}
a(Vb, "makeDraggable");
function Gb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !K || K.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !K || K.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !K || K.group !== t) return;
    const r = K.card, o = K.sourceContainer;
    e.appendChild(r), ia(e, r), o !== e && ia(o, r), K = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
a(Gb, "makeDropContainer");
function Ii(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("select");
  o.classList.add(t);
  for (const s of n) {
    const l = document.createElement("option");
    l.value = s.value, l.textContent = s.label, s.selected && (l.selected = !0), o.appendChild(l);
  }
  return i.append(r, o), i;
}
a(Ii, "buildSelectGroup");
function Ai(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const s = document.createElement("input");
  s.type = "number", s.classList.add(t), s.value = String(n);
  for (const [l, c] of Object.entries(i)) s.setAttribute(l, c);
  return r.append(o, s), r;
}
a(Ai, "buildNumberGroup");
function vu(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("div");
  o.classList.add("idle-anim__color-wrapper");
  const s = document.createElement("input");
  s.type = "color", s.classList.add(t), s.value = n;
  const l = document.createElement("input");
  return l.type = "text", l.classList.add(`${t}-text`), l.value = n, l.maxLength = 7, s.addEventListener("input", () => {
    l.value = s.value;
  }), l.addEventListener("change", () => {
    /^#[0-9a-f]{6}$/i.test(l.value) && (s.value = l.value);
  }), o.append(s, l), i.append(r, o), i;
}
a(vu, "buildColorGroup");
function Qm(e) {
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
  const n = qb.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
a(Qm, "summarizeEffectConfig");
function Zm(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = Ub.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
a(Zm, "summarizeClickConfig");
function gl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
a(gl, "renumberSlots");
function eh(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = cd(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Zm(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", s.append(l, c, u, d), o.appendChild(s);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const h = document.createElement("div");
  h.classList.add("idle-anim__range-row"), h.appendChild(Ii("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), h.appendChild(Ii("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("idle-anim__type-fields"), f.appendChild(m);
  function g(S, E) {
    if (m.innerHTML = "", S === "tile-tint") {
      const T = ar(), I = E.fromColor ?? xi.fromColor, w = E.toColor ?? xi.toColor, L = E.mode ?? "oklch", k = document.createElement("div");
      k.classList.add("idle-anim__range-row"), k.appendChild(vu("From", "ti-click__from-color", I)), k.appendChild(vu("To", "ti-click__to-color", w)), m.appendChild(k), m.appendChild(Ii(
        "Interpolation",
        "ti-click__color-mode",
        T.map((M) => ({ value: M, label: M, selected: M === L }))
      ));
    } else if (S === "tile-scale") {
      const T = E.fromScale ?? Ts.fromScale, I = E.toScale ?? Ts.toScale, w = document.createElement("div");
      w.classList.add("idle-anim__range-row"), w.appendChild(Ai("From", "ti-click__from-scale", T, { step: "0.01", min: "0.01" })), w.appendChild(Ai("To", "ti-click__to-scale", I, { step: "0.01", min: "0.01" })), m.appendChild(w);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const T = E.attribute ?? Li.attribute, I = E.from ?? Li.from, w = E.to ?? Li.to;
      m.appendChild(Ii(
        "Attribute",
        "ti-click__attribute",
        Ub.map((k) => ({ value: k.value, label: k.label, selected: k.value === T }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(Ai("From", "ti-click__from", I, { step: "0.01" })), L.appendChild(Ai("To", "ti-click__to", w, { step: "0.01" })), m.appendChild(L);
    }
  }
  a(g, "renderTypeFields"), g(n, e);
  const p = e.period ?? (n === "tile-tint" ? xi.period : Li.period), v = e.easing ?? "easeOutCubic";
  f.appendChild(Ai("Period (ms)", "ti-click__period", p, { min: "50", step: "50" })), f.appendChild(Ii(
    "Easing",
    "ti-click__easing",
    r.map((S) => ({ value: S, label: S, selected: S === v }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const S = b.value;
    g(S, S === "tile-tint" ? xi : S === "tile-scale" ? Ts : Li);
  }), s.addEventListener("click", (S) => {
    if (!S.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const E = Wb(o);
      E && (u.textContent = Zm(E));
    }
  }), d.addEventListener("click", (S) => {
    S.stopPropagation();
    const E = o.parentElement;
    o.remove(), E && gl(E, "ti-click-slot", "Animation");
  }), Vb(o, { dropGroup: "click" }), o;
}
a(eh, "buildClickSlot");
function th(e, t, n, i) {
  const r = e.name ?? "float", o = cd(), s = ar(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = Qm(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(B_(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function p(b, S) {
    g.innerHTML = "";
    const E = na[b];
    if (E)
      for (const T of E) {
        const I = S[T.key] ?? T.default;
        if (T.type === "color")
          g.appendChild(vu(T.label, `ti-effect__${T.key}`, I));
        else if (T.type === "select") {
          let w;
          T.options === "interpolation" ? w = s.map((L) => ({ value: L, label: L, selected: L === I })) : Array.isArray(T.options) ? w = T.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === I })) : w = o.map((L) => ({ value: L, label: L, selected: L === I })), g.appendChild(Ii(T.label, `ti-effect__${T.key}`, w));
        } else
          g.appendChild(Ai(T.label, `ti-effect__${T.key}`, I, T.attrs ?? {}));
      }
  }
  a(p, "renderParams"), p(r, e), l.appendChild(m);
  const v = l.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    p(v.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const S = jb(l, na);
      S && (f.textContent = Qm(S));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const S = l.parentElement;
    l.remove(), S && gl(S, n, i);
  }), Vb(l, { dropGroup: "effect" }), l;
}
a(th, "buildEffectSlot");
function B_(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of qb) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const l of M_) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), s.appendChild(c);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
a(B_, "buildEffectTypeSelect");
function q_(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = eh(Ts, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const s = document.createElement("p");
  s.classList.add("idle-anim__hint"), s.textContent = "One-shot animation on click.", e.appendChild(s);
  for (let l = 0; l < t.length; l++)
    r.appendChild(eh(t[l], l));
  return e.appendChild(r), Gb(r, {
    dropGroup: "click",
    onDrop() {
      gl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
a(q_, "appendClickSection");
const U_ = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
function Vl(e, {
  heading: t,
  hint: n,
  configs: i,
  slotClass: r,
  titlePrefix: o,
  dropGroup: s,
  defaultEffect: l
}) {
  const c = document.createElement("div");
  c.classList.add("ti-section-heading");
  const u = document.createElement("h3");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("div");
  d.classList.add("idle-anim__slots", `${r}s`);
  const f = document.createElement("button");
  f.type = "button", f.classList.add("ti-section-heading__add"), f.innerHTML = '<i class="fa-solid fa-plus"></i>', f.title = `Add ${t.toLowerCase()} effect`, f.addEventListener("click", () => {
    const m = d.querySelectorAll(`.${r}`).length, g = th(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(th(i[m], m, r, o));
  return e.appendChild(d), Gb(d, {
    dropGroup: s,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of U_)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      gl(d, r, o);
    }
  }), d;
}
a(Vl, "buildEffectCategory");
const j_ = "eidolon-idle-animation", W_ = "fa-solid fa-wave-pulse";
function V_(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
a(V_, "getPlaceableDocument");
function G_(e) {
  const t = xb(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  return n.classList.add("eidolon-tile-interactions"), Vl(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), Vl(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), Vl(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  }), q_(n, t.click ?? []), F_(n, t), D_(n, t), R_(n), n;
}
a(G_, "buildSectionContent");
function zb(e, t) {
  var l;
  const n = he(t);
  if (!n) return;
  const i = V_(e);
  if (!i) return;
  const r = id(e, n, j_, "Animations", W_);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = G_(i);
  r.appendChild(s), (l = e.setPosition) == null || l.call(e, { height: "auto" }), $_({ doc: i, section: s, parentForm: o });
}
a(zb, "renderAnimationSection");
P("idle-animations.loop-runner");
const ra = /* @__PURE__ */ new Map();
function Kb(e) {
  const t = ra.get(e);
  t && (t.controller.abort(), ra.delete(e), t.restore());
}
a(Kb, "stopLoopByKey");
function Yb(e) {
  const t = `${e}::`;
  for (const n of [...ra.keys()])
    n.startsWith(t) && Kb(n);
}
a(Yb, "stopLoopsForTile");
function Jb() {
  for (const e of [...ra.keys()])
    Kb(e);
}
a(Jb, "stopAllLoops");
const Ad = "eidolon-utilities", Xb = P("tile-interactions"), z_ = le("tile-interactions", { logger: Xb }), Qb = ["tile-animations", "tile-interactions", "idle-animation"];
function K_() {
  Jb(), hl();
}
a(K_, "onCanvasTearDown");
function Y_() {
  Jb(), hl();
}
a(Y_, "onCanvasReady$3");
function J_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Ad];
  !n || !Qb.some((o) => o in n || `-=${o}` in n) || (Yb(e.id), $b(e));
}
a(J_, "onUpdateTile");
function X_(e) {
  $b(e);
}
a(X_, "onCreateTile");
function Q_(e) {
  Yb(e.id), k_(e);
}
a(Q_, "onDeleteTile");
function Z_(e, t) {
  zb(e, t);
}
a(Z_, "onRenderTileConfig");
function ex(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Ad];
  !n || !Qb.some((o) => o in n || `-=${o}` in n) || Pb(e);
}
a(ex, "onUpdateDrawing");
function tx(e) {
  Pb(e);
}
a(tx, "onCreateDrawing");
function nx(e) {
  O_(e);
}
a(nx, "onDeleteDrawing");
function ix(e, t) {
  zb(e, t);
}
a(ix, "onRenderDrawingConfig");
function rx() {
  return z_.run(() => {
    Hooks.on("canvasTearDown", K_), Hooks.on("canvasReady", Y_), Hooks.on("createTile", X_), Hooks.on("updateTile", J_), Hooks.on("deleteTile", Q_), Hooks.on("renderTileConfig", Z_), Hooks.on("createDrawing", tx), Hooks.on("updateDrawing", ex), Hooks.on("deleteDrawing", nx), Hooks.on("renderDrawingConfig", ix), Hooks.once("ready", () => {
      const e = game.modules.get(Ad);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: hl,
        refresh: A_
      }, Xb.info("Tile Interactions API registered."));
    });
  });
}
a(rx, "registerTileInteractionHooks");
rx();
const oa = /* @__PURE__ */ new Map(), ox = P("door-links.behavior-registry");
function kd(e, t) {
  oa.has(e) && ox.warn("Door-link behavior already registered; overwriting.", { name: e }), oa.set(e, t);
}
a(kd, "registerBehavior");
function Zb(e) {
  return oa.get(e);
}
a(Zb, "getBehavior");
function sa() {
  return oa;
}
a(sa, "getAllBehaviors");
const sx = {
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
}, ax = {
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
}, zr = "eidolon-utilities", Eu = "door-links", ev = "door-link-default";
function kt(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[Eu]) ?? {};
}
a(kt, "getDoorLinks");
function Kr(e, t) {
  const n = { [`flags.${zr}.${Eu}`]: t }, i = kt(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${zr}.${Eu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
a(Kr, "setDoorLinks");
function lx(e, t) {
  const n = kt(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const l = s.filter((c) => c !== t);
    l.length !== s.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Kr(e, r) : null;
}
a(lx, "removeWallFromAllLinks");
function Od(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[ev]) ?? null;
}
a(Od, "getDefaultState");
function tv(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${zr}.${ev}`]: t }, { render: !1 });
}
a(tv, "captureDefaultState");
function nv(e) {
  return Od(e) ? Promise.resolve() : tv(e);
}
a(nv, "ensureDefaultState");
const cx = P("door-links.controller");
async function iv(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = kt(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let l = null;
  for (const c of r) {
    const u = Zb(c);
    if (!u) {
      cx.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = Od(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            s.push({ _id: f, ...g });
          } else {
            l || (l = ux(n, e.id));
            const g = l.get(f);
            if ((g == null ? void 0 : g.length) > 0)
              continue;
            const p = u.revert(h, m);
            s.push({ _id: f, ...p });
          }
      }
  }
  s.length > 0 && await n.updateEmbeddedDocuments("Wall", s);
}
a(iv, "onDoorStateChange");
function ux(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = kt(i);
    for (const o of Object.values(r))
      for (const s of o)
        n.has(s) || n.set(s, []), n.get(s).push(i);
  }
  return n;
}
a(ux, "buildReverseIndex");
const Yr = /* @__PURE__ */ new WeakMap(), aa = /* @__PURE__ */ new Set();
function Md(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  Su(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [s, l, c, u] = e.document.c, d = s - e.x, f = l - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), p = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const S of p)
    g.lineStyle(S.w, n, S.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const v = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const S = {
      elapsed: 0,
      fn: /* @__PURE__ */ a((E) => {
        S.elapsed += E;
        const T = (Math.sin(S.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * T);
      }, "fn")
    };
    canvas.app.ticker.add(S.fn), v.pulseData = S, aa.add(S);
  }
  return Yr.set(e, v), !0;
}
a(Md, "highlightWall");
function Su(e) {
  var n, i;
  if (!e) return;
  const t = Yr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), aa.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Yr.delete(e));
}
a(Su, "removeWallHighlight");
function rv() {
  var t, n, i;
  for (const r of aa)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  aa.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Yr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Yr.delete(r));
    }
}
a(rv, "clearWallHighlights");
let Dn = null;
function dx(e) {
  var p, v, b, S, E;
  Dn && Dn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: s } = e;
  let l = null;
  (p = canvas.walls) == null || p.activate();
  for (const T of ((v = canvas.walls) == null ? void 0 : v.controlled) ?? [])
    (b = T.release) == null || b.call(T);
  const c = /* @__PURE__ */ a((T, I) => {
    var k, M, x;
    if (!I) return;
    const w = T.document ?? T;
    if (s && w.id === s) {
      (k = ui.notifications) == null || k.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(w.id)) {
      (M = T.release) == null || M.call(T), n == null || n(w);
      return;
    }
    (x = T.release) == null || x.call(T), t(w);
  }, "onControl"), u = /* @__PURE__ */ a((T, I) => {
    I ? (l = T, Md(T, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === T && (Su(T), l = null);
  }, "onHover"), d = /* @__PURE__ */ a((T) => {
    T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ a((T) => {
    T.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.addEventListener("rightclick", f), (E = ui.notifications) == null || E.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var T;
    Dn && (Dn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (T = canvas.stage) == null || T.removeEventListener("rightclick", f), l && (Su(l), l = null), i == null || i());
  }
  return a(g, "cancel"), Dn = { cancel: g }, { cancel: g };
}
a(dx, "enterWallPickMode");
function fx() {
  Dn && Dn.cancel();
}
a(fx, "cancelWallPickMode");
function mx(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
a(mx, "formatWallCoords");
function hx(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
a(hx, "shortWallId");
function ov(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
a(ov, "collectLinkedWallIds");
function gx(e) {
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
a(gx, "classifyWall");
function px(e, t) {
  let n = !1;
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const s = o.filter((l) => t(l));
    s.length !== o.length && (n = !0), s.length > 0 && (i[r] = s);
  }
  return {
    links: i,
    pruned: n
  };
}
a(px, "pruneDoorLinks");
async function yx({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ a(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = ov(n), o = [];
  for (const s of e) {
    const l = s == null ? void 0 : s.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
a(yx, "addSelectedWallsToBehavior");
async function bx({
  links: e = {},
  getWall: t,
  captureDefaultState: n = /* @__PURE__ */ a(async () => {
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
a(bx, "recaptureLinkedWallDefaults");
function vx({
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
a(vx, "selectLinkedWallPlaceables");
function Ex({
  links: e = {},
  getWall: t,
  behaviors: n,
  highlightWall: i,
  defaultColor: r = 16739115
} = {}) {
  var s, l;
  let o = 0;
  for (const [c, u] of Object.entries(e)) {
    const d = ((l = (s = n == null ? void 0 : n.get) == null ? void 0 : s.call(n, c)) == null ? void 0 : l.highlightColor) ?? r;
    for (const f of u) {
      const h = t == null ? void 0 : t(f), m = h == null ? void 0 : h.object;
      m && (i(m, { color: d }), o++);
    }
  }
  return { highlighted: o };
}
a(Ex, "highlightLinkedWalls");
function Nd(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, p;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((p = globalThis.keyboard) != null && p.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = gx(e);
  r.classList.add(s), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${hx(e.id)}  ${mx(e)}`, l.appendChild(c);
  const u = Od(e);
  if (u) {
    const m = document.createElement("span");
    m.classList.add("dl-wall-entry__defaults"), m.textContent = `L:${u.light} M:${u.move} S:${u.sight} Snd:${u.sound}`, l.appendChild(m);
  }
  const d = document.createElement("span");
  d.classList.add("dl-wall-entry__actions");
  const f = document.createElement("button");
  f.type = "button", f.classList.add("dl-wall-entry__btn"), f.innerHTML = '<i class="fa-solid fa-eye"></i>', f.title = "Highlight on canvas", f.addEventListener("click", (m) => {
    var p;
    m.stopPropagation();
    const g = e.object;
    g && Md(g, { color: ((p = sa().get(t)) == null ? void 0 : p.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
a(Nd, "buildWallEntry");
function la(e) {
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
a(la, "readLinksFromDOM");
const ht = "eidolon-door-links";
function Sx(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const { count: l, wallList: c } = Tx(s, t, n);
  function u() {
    const f = c.querySelectorAll(".dl-wall-entry");
    l.textContent = `(${f.length})`;
  }
  a(u, "updateCount");
  function d(f, h) {
    u(), o();
  }
  a(d, "handleRemove");
  for (const f of n) {
    const h = r.walls.get(f);
    h && c.appendChild(Nd(h, e, i, d));
  }
  return wx(s, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), Cx(s, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), Lx(s, c, r), s;
}
a(Sx, "buildBehaviorSection");
function Tx(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("dl-behavior-section__header");
  const r = document.createElement("i");
  r.className = t.icon;
  const o = document.createElement("span");
  o.classList.add("dl-behavior-section__title"), o.textContent = t.label;
  const s = document.createElement("span");
  s.classList.add("dl-behavior-section__count"), s.textContent = `(${n.length})`;
  const l = document.createElement("span");
  l.classList.add("dl-behavior-section__header-actions"), l.append(
    Gl("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
    Gl("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
    Gl("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
  ), i.append(r, o, s, l), e.appendChild(i);
  const c = document.createElement("p");
  c.classList.add("dl-behavior-section__desc"), c.textContent = t.description, e.appendChild(c);
  const u = document.createElement("div");
  return u.classList.add("dl-behavior-section__walls"), e.appendChild(u), { count: s, wallList: u };
}
a(Tx, "appendBehaviorSectionChrome");
function Gl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
a(Gl, "createHeaderButton");
function wx(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), dx({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ a(() => ov(la(e.closest(`.${ht}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ a(async (u) => {
        await nv(u), t.appendChild(Nd(u, n, i, s)), o(), r();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ a((u) => {
        const d = e.closest(`.${ht}`), f = d == null ? void 0 : d.querySelector(`.dl-wall-entry[data-wall-id="${u.id}"]`);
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
a(wx, "bindPickButton");
function Cx(e, t, {
  behaviorDef: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var l;
  (l = e.querySelector(".dl-add-selected")) == null || l.addEventListener("click", async (c) => {
    var f, h, m, g;
    c.stopPropagation();
    const u = ((f = canvas.walls) == null ? void 0 : f.controlled) ?? [];
    if (u.length === 0) {
      (h = ui.notifications) == null || h.warn("No walls selected. Select walls on the canvas first.");
      return;
    }
    const d = await yx({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: la(e.closest(`.${ht}`)),
      ensureDefaultState: nv
    });
    for (const p of d.addedDocs)
      t.appendChild(Nd(p, e.dataset.behavior, i, s));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
a(Cx, "bindAddSelectedButton");
function Lx(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((s) => s.dataset.wallId);
    vx({
      wallIds: o,
      getWall: /* @__PURE__ */ a((s) => n.walls.get(s), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
a(Lx, "bindSelectAllButton");
function dr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ht);
  const r = kt(e), { links: o, pruned: s } = px(r, (m) => t.walls.has(m));
  s && Kr(e, o);
  const l = sa(), c = /* @__PURE__ */ a(() => {
    const m = la(i);
    Kr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const p = o[m] ?? [];
    i.appendChild(Sx(m, g, p, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var v;
    m.stopPropagation();
    const g = la(i), p = await bx({
      links: g,
      getWall: /* @__PURE__ */ a((b) => t.walls.get(b), "getWall"),
      captureDefaultState: tv
    });
    (v = ui.notifications) == null || v.info(`Re-captured defaults for ${p.count} linked wall(s).`), n();
  }), i.appendChild(u), Ex({
    links: o,
    getWall: /* @__PURE__ */ a((m) => t.walls.get(m), "getWall"),
    behaviors: sa(),
    highlightWall: Md
  });
  const d = /* @__PURE__ */ a((m, g) => {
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
a(dr, "buildDoorLinksContent");
const rs = "eidolon-door-links", Ix = "Links", Ax = "fa-solid fa-link";
function kx(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
a(kx, "findV2Body");
function Ox(e, t, n, i) {
  const r = kx(t);
  if (!r) return !1;
  if (r.querySelector(`.${ht}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const l = /* @__PURE__ */ a(() => {
    var c;
    (c = o.querySelector(`.${ht}`)) == null || c.remove(), o.appendChild(dr(n, i, l));
  }, "refresh");
  return o.appendChild(dr(n, i, l)), r.appendChild(o), !0;
}
a(Ox, "injectAsFieldset");
function Mx(e, t, n, i) {
  var l;
  const r = id(e, t, rs, Ix, Ax);
  if (!r) return !1;
  if (e._eidolonActiveTab === rs && zu(e, rs), r.querySelector(`.${ht}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ a(() => {
    var c;
    e._eidolonActiveTab = rs, (c = r.querySelector(`.${ht}`)) == null || c.remove(), r.appendChild(dr(n, i, s));
  }, "refresh");
  return r.appendChild(dr(n, i, s)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
a(Mx, "injectAsTab");
function Nx(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${ht}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const l = /* @__PURE__ */ a(() => {
    var d;
    (d = o.querySelector(`.${ht}`)) == null || d.remove(), o.appendChild(dr(n, i, l));
  }, "refresh");
  o.appendChild(dr(n, i, l));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
a(Nx, "injectAsFormSection");
function zl(e, t) {
  var c;
  const n = he(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(Ox(e, n, i, r) || Mx(e, n, i, r) || Nx(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, l = Hooks.on(s, (u) => {
    if (u === e) {
      rv(), fx();
      const d = n.querySelector(`.${ht}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, l);
    }
  });
}
a(zl, "renderDoorLinksTab");
const _x = "eidolon-utilities", sv = P("door-links"), xx = le("door-links", { logger: sv });
function $x(e, t) {
  t.ds !== void 0 && e.door !== 0 && iv(e, t.ds);
}
a($x, "onUpdateWall");
function Px(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && lx(i, n);
}
a(Px, "onDeleteWall");
function Fx(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    zl(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    zl(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), zl(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (s) => {
    s === e && i.disconnect();
  });
}
a(Fx, "onRenderWallConfig$1");
async function Dx(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = kt(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(kt(u)))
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
  const s = /* @__PURE__ */ a((u) => u.join(","), "coordKey"), l = /* @__PURE__ */ new Map();
  for (const u of e.walls)
    l.set(s(u.c), u.id);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = o.walls.get(u);
    if (!d) continue;
    const f = l.get(s(d.c));
    f && c.set(u, f);
  }
  for (const u of t) {
    const d = kt(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((p) => {
        const v = c.get(p);
        return v ? (h = !0, v) : p;
      });
    h && await Kr(u, f);
  }
}
a(Dx, "onCreateScene");
function Rx() {
  rv();
}
a(Rx, "onCanvasReady$2");
function Hx() {
  return xx.run(() => {
    Hooks.on("updateWall", $x), Hooks.on("deleteWall", Px), Hooks.on("renderWallConfig", Fx), Hooks.on("createScene", Dx), Hooks.on("canvasReady", Rx), Hooks.once("ready", () => {
      const e = game.modules.get(_x);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: kd,
        getBehavior: Zb,
        getAllBehaviors: sa,
        getDoorLinks: kt,
        setDoorLinks: Kr,
        triggerDoor: iv
      }, sv.info("API registered.");
    });
  });
}
a(Hx, "registerDoorLinksHooks");
const Jr = "eidolon-utilities", ca = "tokenOccluder", nh = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function _d(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of lv(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const s = kt(r);
    Object.values(s).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
a(_d, "getLinkedDoorIds");
function av(e, t = e == null ? void 0 : e.parent) {
  var r, o, s;
  const n = _d(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Jr, ca)) ?? ((s = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Jr]) == null ? void 0 : s[ca]) ?? {};
  return {
    enabled: i.enabled ?? nh.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : nh.gateByLinkedDoors)
  };
}
a(av, "getTokenOccluderConfig");
function Bx(e, t = e == null ? void 0 : e.parent) {
  const n = av(e, t);
  if (!n.enabled) return !1;
  const i = _d(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = Ux(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
a(Bx, "isTokenOccluderActive");
function qx(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Jr}.${ca}`) || t != null && t(e, `flags.${Jr}.door-links`));
}
a(qx, "touchesTokenOccluderState");
function lv(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(lv, "getSceneWalls");
function Ux(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : lv(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
a(Ux, "getSceneWall");
function xd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
a(xd, "getTokenCenter$1");
function jx(e) {
  const t = xd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return Vx([
    t,
    { x: s, y: c },
    { x: l, y: c },
    { x: s, y: u },
    { x: l, y: u }
  ]);
}
a(jx, "getTokenTestPoints");
function cv(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = Wx(o, t, n, i);
  if (!s)
    return { wallId: r, blocks: !1, reason: "no-segment-intersection", intersectionRatio: null, directionalAllows: null, coords: i };
  const l = s.t1 ?? null, c = { angle: Math.atan2(n.y - t.y, n.x - t.x) };
  if (typeof (e == null ? void 0 : e.canRayIntersect) == "function") {
    const m = e.canRayIntersect(c);
    return {
      wallId: r,
      blocks: m,
      reason: m ? "intersects-and-direction-allows" : "intersects-but-direction-blocks",
      intersectionRatio: l,
      directionalAllows: m,
      coords: i,
      rayAngle: c.angle
    };
  }
  return {
    wallId: r,
    blocks: !0,
    reason: "intersects-no-direction-check",
    intersectionRatio: l,
    directionalAllows: null,
    coords: i,
    rayAngle: c.angle
  };
}
a(cv, "inspectWallIntersection");
function Wx(e, t, n, i) {
  var s, l, c, u, d, f, h, m, g;
  const r = (c = (l = (s = globalThis.foundry) == null ? void 0 : s.canvas) == null ? void 0 : l.edges) == null ? void 0 : c.Edge, o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.canvas) == null ? void 0 : d.edges) == null ? void 0 : f.PolygonVertex;
  if (e && r && (o != null && o.fromPoint)) {
    const p = new r(
      o.fromPoint(t),
      o.fromPoint(n),
      { type: "sight" }
    );
    return e.getIntersection(p) ?? null;
  }
  return ((g = (m = (h = globalThis.foundry) == null ? void 0 : h.utils) == null ? void 0 : m.lineLineIntersection) == null ? void 0 : g.call(
    m,
    { x: i[0], y: i[1] },
    { x: i[2], y: i[3] },
    t,
    n,
    { t1: !0 }
  )) ?? null;
}
a(Wx, "getWallIntersection");
function Vx(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
a(Vx, "dedupePoints");
function Gx({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = xd,
  getTestPoints: o = jx,
  inspectIntersection: s = cv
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
    const m = zx({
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
a(Gx, "evaluateTokenOcclusionState");
function zx({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
  var s, l;
  const r = { x: e.x, y: e.y }, o = {
    viewerTokenId: ((s = e.object) == null ? void 0 : s.id) ?? null,
    viewerTokenName: ((l = e.object) == null ? void 0 : l.name) ?? null,
    sourcePoint: r,
    blocked: !0,
    visibleSampleIndex: null,
    visibleSamplePoint: null,
    sampleChecks: []
  };
  for (const [c, u] of t.entries()) {
    const d = Kx({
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
a(zx, "evaluateViewerOcclusion");
function Kx({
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
    const l = r(s, n, t);
    if (o.wallChecks.push(l), l.blocks) {
      o.blocked = !0, o.blockingWallId = l.wallId;
      break;
    }
  }
  return o;
}
a(Kx, "evaluateSampleOcclusion");
function Yx({
  token: e,
  occlusion: t,
  mouse: n = globalThis.MouseInteractionManager,
  canvas: i = globalThis.canvas,
  constants: r = globalThis.CONST
}) {
  var l, c, u, d, f;
  if (!(t != null && t.occluded)) return { changed: !1, refreshedOcclusion: !1 };
  const o = e.visible;
  e.visible = !1, e.mesh && (e.mesh.visible = !1), e.visible !== o && ((l = n == null ? void 0 : n.emulateMoveEvent) == null || l.call(n));
  const s = ((c = e.layer) == null ? void 0 : c.occlusionMode) === ((u = r == null ? void 0 : r.TOKEN_OCCLUSION_MODES) == null ? void 0 : u.VISIBLE);
  return s && ((f = (d = i == null ? void 0 : i.perception) == null ? void 0 : d.update) == null || f.call(d, { refreshOcclusion: !0 })), {
    changed: e.visible !== o,
    refreshedOcclusion: !!s
  };
}
a(Yx, "applyOccludedTokenVisibility");
const Jx = "eidolon-utilities", Kl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), $d = P("token-occluders");
let ki = null, Ui = !1, Pd = 0;
function Xx() {
  ki = null;
}
a(Xx, "invalidateTokenOccluderCache");
function Fd() {
  Xx();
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
a(Fd, "refreshTokenOccluders");
function Qx(e) {
  return Ui = !!e, $d.info(`Token occluder debug ${Ui ? "enabled" : "disabled"}.`), Ui;
}
a(Qx, "setTokenOccluderDebug");
function Zx() {
  return {
    debugEnabled: Ui,
    visibilityCheckCount: Pd,
    activeWallIds: Hd().map((e) => e.document.id),
    visionSourceIds: Rd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
a(Zx, "getTokenOccluderDebugState");
function Tu() {
  var i;
  const e = e$();
  if (!e) return !1;
  if (e[Kl]) return !0;
  const t = /* @__PURE__ */ a(function(o, ...s) {
    o(...s), ih(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(Jx, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Kl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ a(function(...o) {
    n.apply(this, o), ih(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Kl] = { mode: "direct", original: n }, !0;
}
a(Tu, "patchTokenVisibilityGetter");
function uv(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
a(uv, "getOriginalTokenVisibility");
function e$() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
a(e$, "findRefreshVisibilityOwner");
function ih(e) {
  Pd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Ui && rh(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Dd(e);
  Ui && rh(e, t, n), n.occluded && Yx({ token: e, occlusion: n });
}
a(ih, "applyTokenOccluderVisibility");
function Dd(e) {
  return Gx({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: Rd(),
    occluderWalls: Hd()
  });
}
a(Dd, "evaluateTokenOcclusion");
function Rd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
a(Rd, "getVisionSources");
function Hd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((ki == null ? void 0 : ki.sceneId) === e) return ki.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => Bx(r.document));
  return ki = { sceneId: e, walls: t }, t;
}
a(Hd, "getActiveOccluderWalls");
function rh(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  $d.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: Pd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
a(rh, "logVisibilityCheck");
function t$({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((s) => s.document.id),
    selectedWallIds: n.map((s) => s.document.id),
    activeOccluderWallIds: Hd().map((s) => s.document.id),
    visionSourceIds: Rd().map((s) => {
      var l;
      return (l = s.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((s) => ({
      tokenId: s.document.id,
      name: s.name,
      center: xd(s),
      coreVisible: uv(s),
      isVisible: s.isVisible,
      occlusion: Dd(s)
    }))
  };
  return e && $d.info("Token occluder debug report.", i), i;
}
a(t$, "debugSelectedTokenOccluders");
const oh = "eidolon-token-occluder";
function n$(e, t) {
  var f, h;
  const n = he(t);
  if (!n || n.querySelector(`.${oh}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = av(i), o = _d(i), s = `flags.${Jr}.${ca}`, l = document.createElement("fieldset");
  l.className = oh, l.innerHTML = `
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
  const c = i$(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${s}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
a(n$, "renderTokenOccluderWallConfig");
function i$(e) {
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
a(i$, "findMountPoint$1");
const r$ = "eidolon-utilities", o$ = P("token-occluders"), s$ = le("token-occluders", { logger: o$ });
function a$() {
  Tu(), Fd();
}
a(a$, "onCanvasReady$1");
function Yl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !qx(t) || Fd());
}
a(Yl, "onWallMutation$1");
function l$(e, t) {
  n$(e, t);
}
a(l$, "onRenderWallConfig");
function sh() {
  const e = game.modules.get(r$);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Fd,
    setDebug: Qx,
    getDebugState: Zx,
    debugSelection: t$,
    evaluateToken: /* @__PURE__ */ a((t) => Dd(ah(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ a((t, n, i) => cv(c$(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ a((t) => uv(ah(t)), "getOriginalVisibility")
  });
}
a(sh, "registerApi");
function dv() {
  return s$.run(() => {
    Hooks.on("canvasReady", a$), Hooks.on("renderWallConfig", l$), Hooks.on("createWall", (e) => Yl(e)), Hooks.on("deleteWall", (e) => Yl(e)), Hooks.on("updateWall", Yl), Hooks.once("ready", () => {
      Tu(), sh();
    }), game.ready && (Tu(), sh());
  });
}
a(dv, "registerTokenOccluderHooks");
function ah(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(ah, "resolveToken");
function c$(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(c$, "resolveWall");
dv();
kd("reflect", sx);
kd("passthru", ax);
Hx();
dv();
const Xr = "eidolon-utilities", Qr = "regionalSightWall", lh = {
  enabled: !1,
  regionUuids: []
};
function pl(e) {
  var n, i, r;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Xr, Qr)) ?? ((r = (i = e == null ? void 0 : e.flags) == null ? void 0 : i[Xr]) == null ? void 0 : r[Qr]) ?? {};
  return {
    enabled: t.enabled ?? lh.enabled,
    regionUuids: fv(t.regionUuids ?? t.regions ?? lh.regionUuids)
  };
}
a(pl, "getRegionalSightWallConfig");
function u$(e) {
  const t = pl(e);
  return t.enabled && t.regionUuids.length > 0;
}
a(u$, "isRegionalSightWallConfigured");
function d$(e) {
  var n, i, r, o;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.sight !== void 0 || e.dir !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return t != null && t(e, `flags.${Xr}.${Qr}`) ? !0 : !!((o = (r = e.flags) == null ? void 0 : r[Xr]) != null && o[Qr]);
}
a(d$, "touchesRegionalSightWallState");
function fv(e) {
  const t = Array.isArray(e) ? e : typeof e == "string" ? e.split(",") : [], n = /* @__PURE__ */ new Set(), i = [];
  for (const r of t) {
    if (Array.isArray(r))
      throw new TypeError("Regional sight wall regionUuids must be a flat string array.");
    const o = String(r ?? "").trim();
    !o || n.has(o) || (n.add(o), i.push(o));
  }
  return i;
}
a(fv, "normalizeRegionUuids");
function mv(e, t, {
  fromUuidSyncFn: n = globalThis.fromUuidSync,
  cache: i = null
} = {}) {
  if (!e || !Array.isArray(t) || t.length === 0) return !1;
  let r = null;
  i && (r = i.get(e), r || (r = /* @__PURE__ */ new Map(), i.set(e, r)));
  for (const o of t) {
    const s = h$(e), l = r == null ? void 0 : r.get(o);
    if ((l == null ? void 0 : l.signature) === s) {
      if (l.inside) return !0;
      continue;
    }
    const c = f$(o, n), u = m$(e, c);
    if (r == null || r.set(o, { signature: s, inside: u }), u) return !0;
  }
  return !1;
}
a(mv, "isTokenInsideAnyRegion");
function f$(e, t = globalThis.fromUuidSync) {
  if (!e || typeof t != "function") return null;
  try {
    return t(e) ?? null;
  } catch {
    return null;
  }
}
a(f$, "resolveRegionDocument");
function m$(e, t) {
  var o, s, l;
  if (!e || !t) return !1;
  const n = t.object ?? t;
  if ((o = e.document) != null && o.parent && t.parent && e.document.parent !== t.parent) return !1;
  const i = hv(e);
  if (typeof e.testInsideRegion == "function")
    try {
      if (e.testInsideRegion(n, i)) return !0;
    } catch {
    }
  const r = g$(e, i);
  if (!r) return !1;
  try {
    if ((l = (s = n == null ? void 0 : n.polygonTree) == null ? void 0 : s.testPoint) != null && l.call(s, r) || Array.isArray(n == null ? void 0 : n.polygons) && n.polygons.some((c) => {
      var u;
      return (u = c == null ? void 0 : c.contains) == null ? void 0 : u.call(c, r.x, r.y);
    }))
      return ch(n, e);
  } catch {
    return !1;
  }
  return !1;
}
a(m$, "isTokenInsideRegion");
function hv(e) {
  var t, n, i;
  return {
    x: Number(e.x ?? ((t = e.document) == null ? void 0 : t.x) ?? 0),
    y: Number(e.y ?? ((n = e.document) == null ? void 0 : n.y) ?? 0),
    elevation: Number(((i = e.document) == null ? void 0 : i.elevation) ?? e.elevation ?? 0)
  };
}
a(hv, "getTokenPosition");
function h$(e) {
  var i, r;
  const t = hv(e);
  return `${((r = (i = e == null ? void 0 : e.document) == null ? void 0 : i.parent) == null ? void 0 : r.id) ?? ""}:${t.x}:${t.y}:${t.elevation}`;
}
a(h$, "getTokenMembershipSignature");
function g$(e, t) {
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
a(g$, "getTokenCenterPoint");
function ch(e, t) {
  var o, s, l, c, u;
  const n = Number(((o = t.document) == null ? void 0 : o.elevation) ?? t.elevation ?? 0), i = uh(e.bottom ?? ((l = (s = e.document) == null ? void 0 : s.elevation) == null ? void 0 : l.bottom)), r = uh(e.top ?? ((u = (c = e.document) == null ? void 0 : c.elevation) == null ? void 0 : u.top));
  return !(i != null && n < i || r != null && n > r);
}
a(ch, "elevationMatches");
function uh(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(uh, "toFiniteNumber$1");
const p$ = "eidolon-utilities", dh = Symbol("eidolonRegionalSightWallsPatch"), fh = Symbol("eidolonRegionalSightWallsLevelsPatch"), Ti = P("regional-sight-walls");
let ji = !1, gv = 0, Bd = /* @__PURE__ */ new WeakMap();
const mh = /* @__PURE__ */ new Set();
function Zr() {
  $r();
  const e = canvas == null ? void 0 : canvas.perception;
  if (e != null && e.update)
    try {
      e.update({ refreshVision: !0 });
    } catch (t) {
      Ti.warn("Unable to refresh vision after regional sight wall change.", { error: String((t == null ? void 0 : t.message) ?? t) });
    }
}
a(Zr, "refreshRegionalSightWalls");
function $r() {
  Bd = /* @__PURE__ */ new WeakMap();
}
a($r, "clearRegionalSightWallCache");
function y$(e) {
  return ji = !!e, Ti.info(`Regional sight wall debug ${ji ? "enabled" : "disabled"}.`), ji;
}
a(y$, "setRegionalSightWallDebug");
function b$() {
  return {
    debugEnabled: ji,
    edgeCheckCount: gv,
    configuredWallIds: w$().map((e) => {
      var t;
      return ((t = e.document) == null ? void 0 : t.id) ?? e.id;
    }).filter(Boolean)
  };
}
a(b$, "getRegionalSightWallDebugState");
function wu() {
  const e = I$(), t = e == null ? void 0 : e.prototype;
  if (!t || typeof t._testEdgeInclusion != "function") return !1;
  if (!t[dh]) {
    const n = t._testEdgeInclusion;
    t._testEdgeInclusion = /* @__PURE__ */ a(function(r, o, ...s) {
      const l = n.call(this, r, o, ...s);
      return l && (pv({
        polygon: this,
        edge: r,
        edgeTypes: o,
        coreIncluded: l
      }) ? l : !1);
    }, "patchedRegionalSightWallEdgeInclusion"), t[dh] = { original: n }, Ti.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion.");
  }
  return v$(), !0;
}
a(wu, "patchRegionalSightWalls");
function v$() {
  var n, i, r;
  const e = (r = (i = (n = globalThis.CONFIG) == null ? void 0 : n.Levels) == null ? void 0 : i.handlers) == null ? void 0 : r.SightHandler;
  if (!e || typeof e.shouldIgnoreWall != "function") return !1;
  if (e[fh]) return !0;
  const t = e.shouldIgnoreWall;
  return e.shouldIgnoreWall = /* @__PURE__ */ a(function(s, l, c, u, ...d) {
    const f = t.call(this, s, l, c, u, ...d);
    return f || (E$({ wall: s, collisionType: l, options: c, edge: u }) ? !0 : f);
  }, "patchedLevelsRegionalSightWallIgnore"), e[fh] = { original: t }, Ti.debug("Patched Levels SightHandler.shouldIgnoreWall."), !0;
}
a(v$, "patchLevelsRegionalSightWalls");
function E$({
  wall: e,
  collisionType: t,
  options: n = {},
  edge: i = null,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Bd
} = {}) {
  var f;
  if (!L$(t)) return !1;
  const s = qd(i) ?? (e == null ? void 0 : e.document) ?? e ?? null, l = Ud(s);
  if (!(l != null && l.configured)) return !1;
  const c = S$(n), u = l.config, d = mv(c, u.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ti.debug("Levels regional sight wall check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (i == null ? void 0 : i.id) ?? null,
    viewerTokenId: ((f = c == null ? void 0 : c.document) == null ? void 0 : f.id) ?? (c == null ? void 0 : c.id) ?? null,
    viewerInRegion: d,
    regionUuids: u.regionUuids
  }), !d;
}
a(E$, "shouldIgnoreRegionalSightWallForLevels");
function pv({
  polygon: e,
  edge: t,
  edgeTypes: n = null,
  coreIncluded: i = !0,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Bd
} = {}) {
  var f;
  if (gv += 1, !i) return !1;
  if (!T$(e, n)) return !0;
  const s = qd(t), l = Ud(s);
  if (!(l != null && l.configured)) return !0;
  const c = l.config, u = yv(e), d = mv(u, c.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ti.debug("Regional sight wall edge check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (t == null ? void 0 : t.id) ?? null,
    viewerTokenId: ((f = u == null ? void 0 : u.document) == null ? void 0 : f.id) ?? (u == null ? void 0 : u.id) ?? null,
    viewerInRegion: d,
    regionUuids: c.regionUuids
  }), d;
}
a(pv, "shouldIncludeRegionalSightWallEdge");
function yv(e) {
  var i, r;
  const t = ((i = e == null ? void 0 : e.config) == null ? void 0 : i.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (r = n == null ? void 0 : n.object) != null && r.document ? n.object : null;
}
a(yv, "resolveViewerTokenFromPolygon");
function S$(e = {}) {
  var i, r, o, s;
  const t = ((r = (i = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : i.config) == null ? void 0 : r.source) ?? ((o = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : o.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (s = n == null ? void 0 : n.object) != null && s.document ? n.object : null;
}
a(S$, "resolveViewerTokenFromLevelsOptions");
function qd(e) {
  var i, r, o, s, l, c;
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.wall) ?? null;
  if (t != null && t.document) return t.document;
  if (e != null && e.document) return e.document;
  const n = e == null ? void 0 : e.id;
  return n ? ((o = (r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((u) => {
    var d;
    return ((d = u.document) == null ? void 0 : d.id) === n;
  })) == null ? void 0 : o.document) ?? ((c = (l = (s = canvas == null ? void 0 : canvas.scene) == null ? void 0 : s.walls) == null ? void 0 : l.get) == null ? void 0 : c.call(l, n)) ?? null : null;
}
a(qd, "resolveWallDocumentFromEdge");
function T$(e, t = null) {
  var r, o, s;
  const n = ((r = e == null ? void 0 : e.config) == null ? void 0 : r.type) ?? (e == null ? void 0 : e.type) ?? ((s = (o = e == null ? void 0 : e.config) == null ? void 0 : o.source) == null ? void 0 : s.sourceType) ?? null;
  if (n === "sight") return !0;
  if (n && n !== "sight") return !1;
  const i = t && typeof t == "object" ? Object.keys(t) : [];
  return i.length === 0 ? !1 : hh(t.sight) && !i.some((l) => l !== "sight" && hh(t[l]));
}
a(T$, "isSightPolygon");
function w$() {
  var e;
  return (((e = canvas == null ? void 0 : canvas.walls) == null ? void 0 : e.placeables) ?? []).filter((t) => {
    var n;
    return !!((n = Ud(t.document)) != null && n.configured);
  });
}
a(w$, "getConfiguredRegionalSightWalls");
function Ud(e) {
  try {
    const t = pl(e);
    return {
      config: t,
      configured: t.enabled && t.regionUuids.length > 0
    };
  } catch (t) {
    return C$(e, t), null;
  }
}
a(Ud, "getRegionalSightWallRuntimeConfig");
function C$(e, t) {
  var r, o;
  const n = (e == null ? void 0 : e.uuid) ?? (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? "unknown-wall";
  if (mh.has(n)) return;
  mh.add(n);
  const i = `Invalid regional sight wall config on ${n}; treating it as a normal wall until the flag data is fixed.`;
  Ti.error(i, t), (o = (r = ui == null ? void 0 : ui.notifications) == null ? void 0 : r.error) == null || o.call(r, i);
}
a(C$, "reportInvalidRegionalSightWallConfig");
function hh(e) {
  return e ? typeof e == "number" ? e > 0 : typeof e == "object" && "mode" in e ? Number(e.mode) > 0 : !!e : !1;
}
a(hh, "isEdgeTypeActive");
function L$(e) {
  return e === 0 || e === "sight";
}
a(L$, "isLevelsSightCollision");
function I$() {
  var e, t, n, i, r, o;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.geometry) == null ? void 0 : n.ClockwiseSweepPolygon) ?? ((o = (r = (i = globalThis.CONFIG) == null ? void 0 : i.Canvas) == null ? void 0 : r.polygonBackends) == null ? void 0 : o.sight) ?? globalThis.ClockwiseSweepPolygon ?? null;
}
a(I$, "getClockwiseSweepPolygonClass");
const A$ = {
  refresh: Zr,
  clearCache: $r,
  setDebug: y$,
  getDebugState: b$,
  getConfig: pl,
  isConfigured: u$,
  shouldIncludeEdge: pv,
  resolveViewerToken: yv,
  resolveWallDocument: qd
};
function gh() {
  var t, n;
  const e = (n = (t = game == null ? void 0 : game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, p$);
  e && (e.api || (e.api = {}), e.api.regionalSightWalls = A$);
}
a(gh, "registerRegionalSightWallsApi");
function k$(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = jd(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, s = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${s}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: s, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
a(k$, "buildRegionIndex");
function jd(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(jd, "buildFolderPath");
function O$(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
a(O$, "filterRegionIndex");
function M$(e, {
  currentSceneId: t = null,
  currentSceneFolder: n = "",
  sharedPathDepth: i = /* @__PURE__ */ a(() => 0, "sharedPathDepth")
} = {}) {
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const l of e ?? []) {
    const c = l.sceneName + (l.folderPath ? ` (${l.folderPath})` : "");
    r.has(c) || (r.set(c, []), o.set(c, l.sceneId), s.set(c, l.folderPath)), r.get(c).push(l);
  }
  return [...r.keys()].sort((l, c) => {
    const u = o.get(l) === t, d = o.get(c) === t;
    if (u !== d) return u ? -1 : 1;
    const f = i(n, s.get(l)), h = i(n, s.get(c));
    return f !== h ? h - f : l.localeCompare(c);
  }).map((l) => ({
    key: l,
    isCurrentScene: o.get(l) === t,
    items: r.get(l)
  }));
}
a(M$, "buildRegionGroups");
function N$(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
a(N$, "parseRegionUuid");
function _$(e, t) {
  var o, s, l;
  const n = N$(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (s = i.regions) == null ? void 0 : s.get) == null ? void 0 : l.call(s, n.regionId)) ?? null : null;
}
a(_$, "resolveRegionUuid");
function bv(e, t, n, i = {}) {
  const { onSelect: r = null, resetAfterSelect: o = !1 } = i, s = e.querySelector('input[type="hidden"]'), l = e.querySelector(".eidutil-region-search"), c = e.querySelector(".eidutil-region-uuid"), u = e.querySelector(".eidutil-region-mode"), d = e.querySelector(".eidutil-region-clear"), f = e.querySelector(".eidutil-region-dropdown");
  if (!s || !l || !c || !u || !f) return;
  let h = null, m = l.value || "", g = !1;
  const p = /* @__PURE__ */ a(() => (h || (h = k$(game.scenes)), h), "ensureIndex"), v = /* @__PURE__ */ a((w) => {
    const L = p(), k = O$(L, w);
    if (k.length === 0) {
      f.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const M = M$(k, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: vc
    });
    let x = "";
    for (const F of M) {
      x += `<div class="eidutil-region-group-label"${F.isCurrentScene ? ' data-current-scene="true"' : ""}>${Ae(F.key)}</div>`;
      for (const D of F.items)
        x += `<a class="eidutil-region-option" data-uuid="${Ae(D.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${Ae(D.regionName)}</a>`;
    }
    f.innerHTML = x;
  }, "renderOptions"), b = /* @__PURE__ */ a(() => {
    v(l.value === m ? "" : l.value), f.style.display = "block", requestAnimationFrame(() => {
      const w = f.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      w && w.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const w = /* @__PURE__ */ a((L) => {
        e.contains(L.target) || (S(), document.removeEventListener("pointerdown", w, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", w, !0);
    }, 0);
  }, "openDropdown"), S = /* @__PURE__ */ a(() => {
    f.style.display = "none", l.value = m;
  }, "closeDropdown"), E = /* @__PURE__ */ a((w, L) => {
    s.value = w, m = L, l.value = L, d && (d.style.display = w ? "" : "none"), f.style.display = "none", w && (r == null || r(w, L), o && (s.value = "", m = "", l.value = "", c.value = "", d && (d.style.display = "none")));
  }, "select");
  l.addEventListener("focus", () => {
    l.select(), b();
  }), l.addEventListener("input", () => {
    v(l.value), f.style.display = "block";
  }), f.addEventListener("pointerdown", (w) => {
    const L = w.target.closest(".eidutil-region-option");
    if (!L) return;
    w.preventDefault(), w.stopPropagation();
    const k = L.dataset.uuid, M = L.textContent.trim(), x = p().find((F) => F.uuid === k);
    E(k, x ? `${x.regionName} — ${x.sceneName}` : M);
  }), d && d.addEventListener("click", (w) => {
    w.preventDefault(), E("", ""), c.value = "", l.focus();
  });
  const T = /* @__PURE__ */ a((w) => {
    g = w, l.style.display = w ? "none" : "", c.style.display = w ? "" : "none", f.style.display = "none", u.querySelector("i").className = w ? "fa-solid fa-search" : "fa-solid fa-keyboard", u.title = w ? "Switch to search" : "Switch to UUID paste", w ? (c.value = s.value, c.focus(), c.select()) : (l.value = m, l.focus(), l.select());
  }, "setMode");
  u.addEventListener("click", (w) => {
    w.preventDefault(), T(!g);
  });
  const I = /* @__PURE__ */ a(() => {
    const w = c.value.trim();
    if (!w) {
      E("", "");
      return;
    }
    const L = _$(w, game.scenes);
    if (L) {
      const k = L.parent;
      E(w, `${L.name} — ${(k == null ? void 0 : k.name) || "?"}`), c.value = w;
    } else
      c.classList.add("eidutil-region-uuid-error"), setTimeout(() => c.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  c.addEventListener("keydown", (w) => {
    w.key === "Enter" ? (w.preventDefault(), I()) : w.key === "Escape" && c.blur();
  }), c.addEventListener("blur", I), l.addEventListener("keydown", (w) => {
    if (w.key === "Escape")
      S(), l.blur();
    else if (w.key === "Enter") {
      w.preventDefault();
      const L = f.querySelector(".eidutil-region-option");
      L && L.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
a(bv, "activateRegionPicker");
const eo = ["left", "right", "up", "down"], Cu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Lu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, x$ = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, $$ = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function vv(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
a(vv, "detectDirection");
function Ev(e, t) {
  return Tv(e, t == null ? void 0 : t.ENTER, "first");
}
a(Ev, "findEnterSegment");
function Sv(e, t) {
  return Tv(e, t == null ? void 0 : t.EXIT, "last");
}
a(Sv, "findExitSegment");
function P$(e, t, n, i) {
  const r = F$(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? Ev(e, i) : Sv(e, i);
  if (!o) return !1;
  const s = vv(o.from, o.to);
  return n === "enter" ? r.has($$[s]) : r.has(s);
}
a(P$, "matchesDirection");
function F$(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => eo.includes(n)));
}
a(F$, "parseDirectionSet");
function Tv(e, t, n) {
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
a(Tv, "findMovementSegment");
function wv(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
a(wv, "getRegionPickerDisplayLabel");
function Cv({ name: e, uuid: t = "", displayLabel: n = "", escape: i, disabled: r = !1 }) {
  return `<input type="hidden"${e ? ` name="${i(e)}"` : ""}${r ? " disabled" : ""} value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
a(Cv, "buildRegionPickerInputHtml");
function D$({ name: e, currentValue: t = "", escape: n }) {
  const i = R$(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Lu[c]}"></i> <span>${Cu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", s = i.length >= eo.length ? ' style="display:none"' : "", l = eo.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Lu[c]}"></i> ${Cu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${s}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
a(D$, "buildDirectionPillsInputHtml");
function R$(e) {
  return e ? e.split(",").filter((t) => eo.includes(t)) : [];
}
a(R$, "getSelectedDirections");
function H$(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  return (Array.isArray(e) ? e : []).map((i) => ({
    uuid: i,
    label: wv(i, { fromUuidSyncFn: t }) || i
  }));
}
a(H$, "buildRegionEntries");
function Lv({ uuid: e, label: t, escape: n = Ae }) {
  return `<span class="eidutil-pill" data-uuid="${n(e)}"><i class="fa-solid fa-draw-polygon"></i> <span>${n(t || e)}</span><a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a></span>`;
}
a(Lv, "buildRegionPillHtml");
function B$({ name: e, entries: t = [], escape: n = Ae }) {
  const i = t.map((r) => `<option value="${n(r.uuid)}" selected>${n(r.label || r.uuid)}</option>`).join("");
  return `<select class="eidutil-rsw-uuids" name="${n(e)}" multiple style="display:none">${i}</select>`;
}
a(B$, "buildHiddenRegionSelectHtml");
function q$({ selectName: e, entries: t = [], escape: n = Ae }) {
  const i = t.map((l) => Lv({ uuid: l.uuid, label: l.label, escape: n })).join(""), r = B$({ name: e, entries: t, escape: n }), o = t.length > 0 ? ' style="display:none"' : "", s = '<div class="eidutil-region-picker">' + Cv({ name: "", uuid: "", displayLabel: "", escape: n, disabled: !0 }) + "</div>";
  return r + `<div class="eidutil-rsw-pills"><span class="eidutil-pill-empty-hint"${o}>No regions selected</span>` + i + `</div><div class="eidutil-rsw-add">${s}</div>`;
}
a(q$, "buildRegionMultiSelectHtml");
function U$(e, { currentSceneId: t, currentSceneFolder: n } = {}) {
  const i = e.querySelector(".eidutil-rsw-uuids"), r = e.querySelector(".eidutil-rsw-pills"), o = e.querySelector(".eidutil-pill-empty-hint"), s = e.querySelector(".eidutil-rsw-add .eidutil-region-picker");
  if (!i || !r || !s) return;
  const l = /* @__PURE__ */ a(() => [...r.querySelectorAll(".eidutil-pill")].map((f) => f.dataset.uuid), "currentUuids"), c = /* @__PURE__ */ a(() => {
    const h = l().map((m) => {
      const g = document.createElement("option");
      return g.value = m, g.selected = !0, g;
    });
    i.replaceChildren(...h);
  }, "syncHiddenSelect"), u = /* @__PURE__ */ a(() => {
    o && (o.style.display = l().length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ a((f, h) => {
    const m = l();
    fv([...m, f]).length !== m.length && (r.insertAdjacentHTML("beforeend", Lv({ uuid: f, label: h })), c(), u());
  }, "addRegion");
  r.addEventListener("click", (f) => {
    var m;
    const h = f.target.closest(".eidutil-pill-remove");
    h && (f.preventDefault(), (m = h.closest(".eidutil-pill")) == null || m.remove(), c(), u());
  }), bv(s, t, n, {
    onSelect: d,
    resetAfterSelect: !0
  }), c(), u();
}
a(U$, "activateRegionMultiSelect");
const ph = "eidolon-regional-sight-wall";
function j$(e, t) {
  var g, p;
  const n = he(t);
  if (!n || n.querySelector(`.${ph}`)) return;
  const i = e.document ?? ((g = e.object) == null ? void 0 : g.document) ?? e.object;
  if (!i) return;
  const r = pl(i), o = `flags.${Xr}.${Qr}`, s = H$(r.regionUuids), l = r.enabled ? "" : " eidutil-rsw-disabled", c = document.createElement("fieldset");
  c.className = ph, c.insertAdjacentHTML(
    "afterbegin",
    `
		<legend><i class="fa-solid fa-eye-low-vision"></i> Regional Sight Wall</legend>
		<div class="form-group">
			<label>Block Sight By Region</label>
			<input type="checkbox" name="${o}.enabled" ${r.enabled ? "checked" : ""}>
		</div>
		<p class="hint">Make this a real vision blocker only while the viewing token stands inside one of the selected regions. Line of sight, fog, and lighting are all affected — unlike Token Occluder, this is not a token-rendering-only effect.</p>
		<div class="form-group eidutil-rsw-regions${l}">
			<label>Active In Regions</label>
			<div class="eidutil-rsw-control">${q$({ selectName: `${o}.regionUuids`, entries: s })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
  );
  const u = W$(n);
  if (!u) return;
  u.appendChild(c);
  const d = i.parent, f = c.querySelector(".eidutil-rsw-control");
  f && U$(f, {
    currentSceneId: d == null ? void 0 : d.id,
    currentSceneFolder: jd(d == null ? void 0 : d.folder)
  });
  const h = c.querySelector(`input[name="${o}.enabled"]`), m = c.querySelector(".eidutil-rsw-regions");
  h == null || h.addEventListener("change", () => {
    m == null || m.classList.toggle("eidutil-rsw-disabled", !h.checked);
  }), (p = e.setPosition) == null || p.call(e, { height: "auto" });
}
a(j$, "renderRegionalSightWallConfig");
function W$(e) {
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
a(W$, "findMountPoint");
const V$ = P("regional-sight-walls"), G$ = le("regional-sight-walls", { logger: V$ });
function z$() {
  wu(), Zr();
}
a(z$, "onCanvasReady");
function Jl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !d$(t) || Zr());
}
a(Jl, "onWallMutation");
function K$() {
  return G$.run(() => {
    Hooks.on("canvasReady", z$), Hooks.on("renderWallConfig", j$), Hooks.on("createWall", (e) => Jl(e)), Hooks.on("deleteWall", (e) => Jl(e)), Hooks.on("updateWall", Jl), Hooks.on("updateToken", () => {
      $r();
    }), Hooks.on("updateRegion", () => {
      $r(), Zr();
    }), Hooks.on("deleteRegion", () => {
      $r(), Zr();
    }), Hooks.once("ready", () => {
      wu(), gh();
    }), game.ready && (wu(), gh());
  });
}
a(K$, "registerRegionalSightWallHooks");
K$();
const yl = "eidolon-utilities", Iv = "sceneLinks";
function Ye(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[yl]) == null ? void 0 : n[Iv]) ?? [];
}
a(Ye, "getSceneLinks");
function bl(e, t, n = {}) {
  return e.update({ [`flags.${yl}.${Iv}`]: t }, n);
}
a(bl, "setSceneLinks");
function ua(e, { label: t, target: n }, i = {}) {
  const r = Ye(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : bl(e, [...r, { label: t, target: n }], i);
}
a(ua, "addSceneLink");
function to(e, t, n = {}) {
  const i = Ye(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : bl(e, r, n);
}
a(to, "removeSceneLink");
function Y$(e, t) {
  const n = t.toLowerCase();
  return Ye(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
a(Y$, "findLinkByLabel");
function J$(e, t, n, i = {}) {
  const o = Ye(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return bl(e, o, i);
}
a(J$, "updateLinkLabel");
const Av = "syncLinkedCriteria";
function Wd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[yl]) == null ? void 0 : n[Av]) === !0;
}
a(Wd, "getSyncLinkedCriteria");
function kv(e, t, n = {}) {
  return e.update({ [`flags.${yl}.${Av}`]: !!t }, n);
}
a(kv, "setSyncLinkedCriteria");
function fr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
a(fr, "resolveScene$1");
async function Ov(e) {
  const t = fr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
a(Ov, "navigateToLink");
let bi = !1;
function X$() {
  return bi;
}
a(X$, "isSyncing");
async function Q$(e, t, n, i) {
  bi = !0;
  try {
    await ua(e, { label: n, target: t.id }), await ua(t, { label: i, target: e.id });
  } finally {
    bi = !1;
  }
}
a(Q$, "addBidirectionalLink");
async function Z$(e, t) {
  bi = !0;
  try {
    await to(e, t.id), await to(t, e.id);
  } finally {
    bi = !1;
  }
}
a(Z$, "removeBidirectionalLink");
async function eP(e) {
  bi = !0;
  try {
    for (const t of game.scenes)
      Ye(t).some((i) => i.target === e) && await to(t, e);
  } finally {
    bi = !1;
  }
}
a(eP, "cleanupDanglingLinks");
let Xl = !1;
async function tP(e, t) {
  if (Xl || !Wd(e)) return;
  const n = Ye(e);
  if (!n.length) return;
  Xl = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const s = Oe(o);
      if (!s.length) continue;
      const l = {}, c = jo(o, s);
      for (const [u, d] of Object.entries(t)) {
        const f = s.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (l[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(l).length > 0 && await nd(l, o);
    }
  } finally {
    Xl = !1;
  }
  if (i.length > 0) {
    const r = i.map((s) => `${s.label}: "${s.value}" not available for ${s.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
a(tP, "onCriteriaStateApplied");
function nP({
  currentScene: e,
  scenes: t,
  localizeFn: n = C
} = {}) {
  const i = iP(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: rP(n)
  };
}
a(nP, "buildAddLinkContext");
function iP(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Mv(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
a(iP, "buildSceneGroups");
function Mv(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Mv, "getFolderPath");
function rP(e) {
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
a(rP, "buildAddLinkLabels");
async function oP({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = fr,
  addLink: s = ua,
  addBidirectional: l = Q$,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, p;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await s(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((p = c == null ? void 0 : c.warn) == null || p.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
a(oP, "submitSceneLink");
function sP({
  root: e,
  hiddenTarget: t,
  currentFolder: n = "",
  onSelect: i = /* @__PURE__ */ a(() => {
  }, "onSelect"),
  onClose: r = /* @__PURE__ */ a(() => {
  }, "onClose")
} = {}) {
  const o = e.querySelector(".eidutil-scene-picker");
  if (!o) return;
  const s = o.querySelector(".eidutil-scene-search"), l = o.querySelector(".eidutil-scene-clear"), c = e.querySelector(".eidutil-scene-dropdown-data");
  if (!s || !c) return;
  const u = document.createElement("div");
  u.classList.add("eidutil-scene-dropdown"), u.style.display = "none", u.innerHTML = c.innerHTML, document.body.appendChild(u);
  const d = [...u.querySelectorAll(".eidutil-scene-group-label")];
  let f = "";
  const h = /* @__PURE__ */ a(() => {
    const E = s.getBoundingClientRect();
    u.style.top = `${E.bottom + 2}px`, u.style.left = `${E.left}px`, u.style.width = `${E.width}px`;
  }, "positionDropdown"), m = aP(d), g = /* @__PURE__ */ a((E) => {
    const T = (E || "").toLowerCase().trim();
    if (!T) {
      m.sort((w, L) => w.folderPath.localeCompare(L.folderPath));
      for (const w of m) {
        w.groupEl.style.display = "", u.appendChild(w.groupEl);
        for (const L of w.options)
          L.style.display = "", u.appendChild(L);
      }
      return;
    }
    for (const w of m) {
      const L = w.folderPath.toLowerCase();
      let k = !1;
      for (const M of w.options) {
        const F = M.textContent.toLowerCase().includes(T) || L.includes(T);
        M.style.display = F ? "" : "none", F && (k = !0);
      }
      w.groupEl.style.display = k ? "" : "none", w._hasVisible = k;
    }
    const I = [...m].sort((w, L) => {
      if (w._hasVisible !== L._hasVisible) return w._hasVisible ? -1 : 1;
      const k = vc(n, w.folderPath), M = vc(n, L.folderPath);
      return k !== M ? M - k : w.folderPath.localeCompare(L.folderPath);
    });
    for (const w of I) {
      u.appendChild(w.groupEl);
      for (const L of w.options)
        u.appendChild(L);
    }
  }, "filter"), p = /* @__PURE__ */ a(() => {
    requestAnimationFrame(() => {
      const E = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      E && E.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), v = /* @__PURE__ */ a(() => {
    g(s.value === f ? "" : s.value), h(), u.style.display = "block", p(), setTimeout(() => {
      const E = /* @__PURE__ */ a((T) => {
        o.contains(T.target) || u.contains(T.target) || (b(), document.removeEventListener("pointerdown", E, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", E, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ a(() => {
    u.style.display = "none", s.value = f;
  }, "closeDropdown"), S = /* @__PURE__ */ a((E, T) => {
    i(E), t && (t.value = E), f = T, s.value = T, l && (l.style.display = E ? "" : "none"), u.style.display = "none";
  }, "select");
  s.addEventListener("focus", () => {
    s.select(), v();
  }), s.addEventListener("input", () => {
    g(s.value), h(), u.style.display = "block", s.value.trim() || p();
  }), u.addEventListener("pointerdown", (E) => {
    const T = E.target.closest(".eidutil-scene-option");
    T && (E.preventDefault(), E.stopPropagation(), S(T.dataset.id, T.textContent.trim()));
  }), l && l.addEventListener("click", (E) => {
    E.preventDefault(), S("", ""), s.focus();
  }), s.addEventListener("keydown", (E) => {
    if (E.key === "Escape")
      b(), s.blur();
    else if (E.key === "Enter") {
      E.preventDefault();
      const T = u.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      T && T.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), r(() => u.remove());
}
a(sP, "activateScenePicker");
function aP(e) {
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
a(aP, "buildDropdownGroupIndex");
const yh = "eidolon-utilities";
var Bh, bn, nr, Fo, si, qa, ir, ft, Nv, _v, xr, Ua;
const Rt = class Rt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    O(this, ft);
    O(this, bn, null);
    O(this, nr, null);
    O(this, Fo, "browse");
    O(this, si, null);
    O(this, qa, null);
    O(this, ir, null);
    // ── Submit ────────────────────────────────────────────────────────────
    O(this, Ua, /* @__PURE__ */ a(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), s = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await oP({
        sourceScene: y(this, bn),
        targetId: o,
        label: s,
        addReverse: l,
        reverseLabel: c
      })).success && (y(this, nr) && y(this, nr).call(this), this.close());
    }, "#onSubmit"));
    A(this, bn, i ?? null), A(this, nr, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return nP({
      currentScene: y(this, bn),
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
        h.preventDefault(), N(this, ft, Nv).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    sP({
      root: r,
      hiddenTarget: o,
      currentFolder: Mv(y(this, bn)),
      onSelect: /* @__PURE__ */ a((f) => {
        A(this, ir, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ a((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const s = r.querySelector('input[name="targetUuid"]');
    s && s.addEventListener("input", () => {
      if (y(this, Fo) !== "uuid") return;
      const f = s.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const l = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    l && c && l.addEventListener("change", () => {
      c.style.display = l.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", y(this, Ua)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    N(this, ft, xr).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
bn = new WeakMap(), nr = new WeakMap(), Fo = new WeakMap(), si = new WeakMap(), qa = new WeakMap(), ir = new WeakMap(), ft = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
Nv = /* @__PURE__ */ a(function(n) {
  A(this, Fo, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && y(this, ir) && (r.value = y(this, ir)), N(this, ft, xr).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    N(this, ft, xr).call(this);
  } else n === "sidebar" && N(this, ft, _v).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
_v = /* @__PURE__ */ a(function() {
  var d;
  N(this, ft, xr).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = y(this, bn)) == null ? void 0 : d.id, o = this.element, s = o == null ? void 0 : o.querySelector('input[name="target"]'), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ a((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), A(this, qa, m), s && (s.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), A(this, si, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), xr = /* @__PURE__ */ a(function() {
  y(this, si) && (y(this, si).call(this), A(this, si, null));
}, "#cleanupSidebar"), Ua = new WeakMap(), a(Rt, "AddLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${yh}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Bh = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Bh.classes) ?? [], "standard-form", "themed"])),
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
)), U(Rt, "PARTS", {
  content: {
    template: `modules/${yh}/templates/scene-links-add.html`
  }
});
let Iu = Rt;
const bh = "eidolon-utilities";
var qh, Do, vn, rr, ja;
const Ht = class Ht extends Re(De) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, Do, null);
    O(this, vn, null);
    O(this, rr, null);
    O(this, ja, /* @__PURE__ */ a(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await J$(y(this, Do), y(this, vn).target, r), y(this, rr) && y(this, rr).call(this), this.close());
    }, "#onSubmit"));
    A(this, Do, i ?? null), A(this, vn, r ?? null), A(this, rr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = fr((i = y(this, vn)) == null ? void 0 : i.target);
    return {
      label: ((r = y(this, vn)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = y(this, vn)) == null ? void 0 : o.target) ?? "",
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
    o && o.addEventListener("submit", y(this, ja)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
Do = new WeakMap(), vn = new WeakMap(), rr = new WeakMap(), ja = new WeakMap(), a(Ht, "EditLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${bh}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((qh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : qh.classes) ?? [], "standard-form", "themed"])),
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
)), U(Ht, "PARTS", {
  content: {
    template: `modules/${bh}/templates/scene-links-edit.html`
  }
});
let Au = Ht;
const vh = "eidolon-utilities";
var Uh, ai, En, or, Wa;
const Bt = class Bt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, ai, null);
    O(this, En, null);
    O(this, or, null);
    O(this, Wa, /* @__PURE__ */ a(async (n) => {
      var s;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = fr(y(this, En));
      r && o ? await Z$(y(this, ai), o) : await to(y(this, ai), y(this, En)), y(this, or) && y(this, or).call(this), this.close();
    }, "#onSubmit"));
    A(this, ai, i ?? null), A(this, En, r ?? null), A(this, or, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = fr(y(this, En)), i = n ? Ye(n).some((r) => {
      var o;
      return r.target === ((o = y(this, ai)) == null ? void 0 : o.id);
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
    o && o.addEventListener("submit", y(this, Wa)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
ai = new WeakMap(), En = new WeakMap(), or = new WeakMap(), Wa = new WeakMap(), a(Bt, "RemoveLinkApplication"), U(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${vh}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Uh = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : Uh.classes) ?? [], "standard-form", "themed"])),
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
)), U(Bt, "PARTS", {
  content: {
    template: `modules/${vh}/templates/scene-links-remove.html`
  }
});
let ku = Bt;
const lP = "eidolon-utilities", cP = `modules/${lP}/templates/scene-links-tab.html`, os = P("scene-links.config-tab"), uP = {
  log: os.debug.bind(os),
  group: os.debug.bind(os),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, dP = vi(Iu), fP = vi(Au), mP = vi(ku), hP = Ku({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: ke,
  isApplicable: /* @__PURE__ */ a(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => pP(e, t, n), "renderContent"),
  logger: uP
});
function gP() {
  return hP.register();
}
a(gP, "registerSceneLinksConfigTab");
function pP(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  vl(e, t, i);
}
a(pP, "renderLinksTab");
async function vl(e, t, n) {
  var c, u, d;
  const i = n ?? ke(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${C("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Ye(i).map((f) => {
    const h = fr(f.target);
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
  const l = await s(cP, {
    description: C("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Wd(i),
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
  t.innerHTML = l, yP(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
a(vl, "renderLinksTabContent");
function yP(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && Ov(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      if (!c) return;
      const u = Ye(i).find((d) => d.target === c);
      u && await EP(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && await vP(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await bP(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", kv(i, o.checked);
  });
}
a(yP, "bindTabEvents");
function bP(e, t, n) {
  e._eidolonActiveTab = "scene-links", dP({
    scene: n,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", vl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(bP, "openAddDialog");
function vP(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", mP({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", vl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(vP, "openRemoveDialog");
function EP(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", fP({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", vl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(EP, "openEditDialog");
const SP = "eidolon-utilities", xv = P("scene-links"), TP = le("scene-links", { logger: xv });
function wP(e) {
  X$() || eP(e.id);
}
a(wP, "onDeleteScene");
function CP() {
  return TP.run(() => {
    gP(), Hooks.on("deleteScene", wP), Hooks.on("eidolon-utilities.criteriaStateApplied", tP), Hooks.once("ready", () => {
      const e = game.modules.get(SP);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ye,
        setSceneLinks: bl,
        addSceneLink: ua,
        removeSceneLink: to,
        findLinkByLabel: Y$,
        navigateToLink: Ov,
        getSyncLinkedCriteria: Wd,
        setSyncLinkedCriteria: kv
      }, xv.info("API registered.");
    });
  });
}
a(CP, "registerSceneLinksHooks");
CP();
const Pn = "application/x-foundry-region-shape";
function LP({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
a(LP, "serializeShapeDragPayload");
function IP(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
a(IP, "parseShapeDragPayload");
function AP({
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
  const l = e.sourceRegionUuid === t, c = Eh(i, n.length);
  if (l && !r && (c === s || c === s + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(s, 1);
    const h = Eh(i, f.length), m = s < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: s } : null
  };
}
a(AP, "createShapeDropPlan");
function Eh(e, t) {
  return e === -1 ? t : e;
}
a(Eh, "resolveInsertIndex");
const Sh = ["rs-shape--insert-before", "rs-shape--insert-after"], Th = ["is-dragging", "rs-drop-over"];
function Vd(e = document) {
  for (const t of e.querySelectorAll(Sh.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...Sh);
}
a(Vd, "clearAllShapeDragIndicators");
function $v(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
a($v, "setShapeDragContainersActive");
function kP(e, t = document) {
  Vd(t), $v(e, !1);
  for (const n of t.querySelectorAll(Th.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...Th);
}
a(kP, "cleanupShapeDragClasses");
function OP(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
a(OP, "ensureShapeDragHandle");
function wh(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
a(wh, "computeShapeDropMode");
function MP(e, t) {
  Vd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
a(MP, "markShapeInsertPosition");
const Gd = /* @__PURE__ */ new Map();
function Ch() {
  return Array.from(Gd.values(), (e) => e.container);
}
a(Ch, "trackedContainers");
async function Lh(e, t, n) {
  const i = IP(e.dataTransfer.getData(Pn)), r = AP({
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
a(Lh, "handleShapeDrop");
function NP(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of s) {
    const c = Number(l.dataset.shapeIndex);
    OP(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = LP({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(Pn, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), $v(Ch(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(Pn) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", MP(l, wh(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), Vd(), !d.dataTransfer.types.includes(Pn)) return;
      const h = wh(l, d.clientY) === "before" ? c : c + 1;
      Lh(d, i, h);
    }), l.addEventListener("dragend", () => {
      kP(Ch());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes(Pn) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes(Pn) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes(Pn) && Lh(l, i, -1);
  }), Gd.set(i.uuid, { app: e, container: o });
}
a(NP, "injectShapeDragHandles");
function _P(e) {
  const t = e.document;
  t && Gd.delete(t.uuid);
}
a(_P, "cleanupShapeDrag");
function Ou(e) {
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
a(Ou, "walkClipperPolyTree");
const xP = 32;
function $P(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
a($P, "polygonToPath");
function PP(e, t, n) {
  const { x: i, y: r, width: o, height: s, rotation: l } = e;
  let c = i * t, u = r * t, d = (i + o) * t, f = (r + s) * t;
  if (!l)
    return c = Math.round(c), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(c, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(c, f)];
  const h = (c + d) / 2, m = (u + f) / 2;
  c -= h, u -= m, d -= h, f -= m;
  const g = l * Math.PI / 180, p = Math.cos(g), v = Math.sin(g);
  return [
    new n.IntPoint(Math.round(p * c - v * u + h), Math.round(v * c + p * u + m)),
    new n.IntPoint(Math.round(p * d - v * u + h), Math.round(v * d + p * u + m)),
    new n.IntPoint(Math.round(p * d - v * f + h), Math.round(v * d + p * f + m)),
    new n.IntPoint(Math.round(p * c - v * f + h), Math.round(v * c + p * f + m))
  ];
}
a(PP, "rectangleToPath");
function FP(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, l = r * t, c = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
a(FP, "circleToPath");
function DP(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = s * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), p = Math.sin(m), v = [];
  for (let b = 0; b < i; b++) {
    const S = 2 * Math.PI * b / i, E = Math.cos(S) * f, T = Math.sin(S) * h;
    v.push(new n.IntPoint(Math.round(u + g * E - p * T), Math.round(d + p * E + g * T)));
  }
  return v;
}
a(DP, "ellipseToPath");
function Mu(e, t, n, i = {}) {
  const r = i.vertexCount ?? xP;
  switch (e.type) {
    case "polygon":
      return $P(e.points, t, n);
    case "rectangle":
      return PP(e, t, n);
    case "circle":
      return FP(e, t, n, r);
    case "ellipse":
      return DP(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
a(Mu, "shapeToClipperPath");
function Pv(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
a(Pv, "clipperPathToPolygonShape");
const RP = 100, HP = 32;
function Fv(e, t, n = {}) {
  const i = n.scalingFactor ?? RP, r = n.vertexCount ?? HP, o = [], s = [];
  for (const h of e)
    h.hole ? s.push(h) : o.push(h);
  if (o.length <= 1 && s.length === 0 || o.length === 0) return null;
  const l = [];
  for (const h of o)
    l.push(Mu(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(l, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (s.length > 0) {
    const h = [];
    for (const { path: S, hole: E } of Ou(u))
      E || h.push(S);
    const m = [];
    for (const S of s) {
      const E = Mu(S, i, t, { vertexCount: r });
      t.Clipper.Orientation(E) || E.reverse(), m.push(E);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const p = new t.Paths();
    g.Execute(t.ClipType.ctUnion, p, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const v = [];
    for (const S of p)
      t.Clipper.Orientation(S) && S.reverse(), v.push(S);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(v, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of Ou(d))
    f.push(Pv(h, i, m));
  return f;
}
a(Fv, "mergeShapes");
function BP(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector("header.region-element.region-shape .region-element-controls");
  if (!r || r.querySelector('[data-action="shapeMergeOverlapping"]')) return;
  const o = document.createElement("a");
  o.className = "control", o.dataset.action = "shapeMergeOverlapping", o.dataset.tooltip = "Merge shapes & apply holes", o.setAttribute("aria-label", "Merge shapes and apply holes"), o.innerHTML = '<i class="fa-solid fa-object-union fa-fw"></i>';
  const s = i.shapes.filter((c) => !c.hole).length, l = i.shapes.filter((c) => c.hole).length;
  s < 2 && (s === 0 || l === 0) && (o.classList.add("disabled"), o.dataset.tooltip = "Need 2+ shapes to merge, or shapes with holes to subtract"), o.addEventListener("click", async (c) => {
    if (c.preventDefault(), o.classList.contains("disabled")) return;
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Fv(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
a(BP, "injectMergeButton");
var jh, hr, Dv, Rv;
const Ue = class Ue extends Re(De) {
  constructor() {
    super(...arguments);
    O(this, hr);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var l, c, u;
    const n = CONST.REGION_VISIBILITY, i = ((c = (l = canvas.scene) == null ? void 0 : l.regions) == null ? void 0 : c.contents) ?? [], r = {};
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
    super._onRender(n, i), N(this, hr, Dv).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  static open() {
    var r, o;
    if ((((o = (r = canvas.scene) == null ? void 0 : r.regions) == null ? void 0 : o.contents) ?? []).length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    new Ue().render(!0);
  }
};
hr = new WeakSet(), Dv = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => N(this, hr, Rv).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Rv = /* @__PURE__ */ a(async function() {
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
  const l = CONST.REGION_VISIBILITY, c = game.i18n.localize(
    `REGION.VISIBILITY.${(f = Object.entries(l).find(([, h]) => h === r)) == null ? void 0 : f[0]}.label`
  );
  ui.notifications.info(`Set visibility to "${c}" on ${s.length} region(s).`), this.close();
}, "#doApply"), a(Ue, "GlobalVisibilityApplication"), U(Ue, "APP_ID", `${_}-global-visibility`), U(Ue, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ue, Ue, "DEFAULT_OPTIONS"),
  {
    id: Ue.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((jh = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : jh.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
)), U(Ue, "PARTS", {
  content: {
    template: `modules/${_}/templates/global-visibility.html`
  }
});
let Nu = Ue;
function Hv(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(Mu(o, t, n, { vertexCount: i }));
  return r;
}
a(Hv, "nonHoleShapePaths");
function Ih(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
a(Ih, "unionClipperPaths");
function qP(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > s);
}
a(qP, "clipperPathsHaveAreaIntersection");
function UP(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
a(UP, "subtractClipperPathsToPolyTree");
function jP(e) {
  let t = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0, o = !1;
  for (const s of e)
    if (!s.hole)
      switch (s.type) {
        case "polygon":
          for (let l = 0; l < s.points.length; l += 2) {
            const c = s.points[l], u = s.points[l + 1];
            c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          }
          break;
        case "rectangle": {
          const l = [
            [s.x, s.y],
            [s.x + s.width, s.y],
            [s.x + s.width, s.y + s.height],
            [s.x, s.y + s.height]
          ];
          if (s.rotation) {
            const c = s.x + s.width / 2, u = s.y + s.height / 2, d = s.rotation * Math.PI / 180, f = Math.cos(d), h = Math.sin(d);
            for (const [m, g] of l) {
              const p = m - c, v = g - u, b = f * p - h * v + c, S = h * p + f * v + u;
              b < t && (t = b), S < n && (n = S), b > i && (i = b), S > r && (r = S), o = !0;
            }
          } else
            for (const [c, u] of l)
              c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          break;
        }
        case "circle": {
          const l = s.radius;
          s.x - l < t && (t = s.x - l), s.y - l < n && (n = s.y - l), s.x + l > i && (i = s.x + l), s.y + l > r && (r = s.y + l), o = !0;
          break;
        }
        case "ellipse": {
          const l = s.radiusX, c = s.radiusY;
          s.x - l < t && (t = s.x - l), s.y - c < n && (n = s.y - c), s.x + l > i && (i = s.x + l), s.y + c > r && (r = s.y + c), o = !0;
          break;
        }
      }
  return o ? { minX: t, minY: n, maxX: i, maxY: r } : null;
}
a(jP, "regionShapesBBox");
function WP(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
a(WP, "bboxesOverlap");
const Bv = 100, qv = 32;
function VP(e, t, n = {}) {
  const i = n.scalingFactor ?? Bv, r = n.vertexCount ?? qv, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = jP(c);
    if (!u) continue;
    const d = Hv(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      WP(o[l].bbox, o[c].bbox) && qP(o[l].paths, o[c].paths, t, i) && (s.add(o[l].region), s.add(o[c].region));
  return [...s];
}
a(VP, "findOverlappingRegions");
function GP(e, t, n = {}) {
  const i = n.scalingFactor ?? Bv, r = n.vertexCount ?? qv;
  let o = [];
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Hv(u, i, t, r);
    if (l === 0) {
      o = Ih(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = UP(d, o, t), h = [];
    for (const { path: g, hole: p } of Ou(f))
      h.push(Pv(g, i, p));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    s.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = Ih(m, t);
  }
  return s;
}
a(GP, "resolveOverlaps");
var Wh, Yt, Sn, It, Nn, Uv, jv, Wv;
const je = class je extends Re(De) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    O(this, Nn);
    /** @type {object[]} Ordered region documents. */
    O(this, Yt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    O(this, Sn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    O(this, It, null);
    A(this, Yt, [...n.regions ?? []]);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    return {
      regions: y(this, Yt).map((n) => ({
        id: n.id,
        name: n.name,
        color: n.color ?? "#999999",
        shapeCount: (n.shapes ?? []).length,
        isSingle: (n.shapes ?? []).length === 1,
        excluded: y(this, Sn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), N(this, Nn, Uv).call(this);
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
    const i = VP(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new je({ regions: i }).render(!0);
  }
};
Yt = new WeakMap(), Sn = new WeakMap(), It = new WeakMap(), Nn = new WeakSet(), Uv = /* @__PURE__ */ a(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && N(this, Nn, jv).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(s.dataset.index), u = y(this, Yt)[c];
      u && (y(this, Sn).has(u.id) ? y(this, Sn).delete(u.id) : y(this, Sn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => N(this, Nn, Wv).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
jv = /* @__PURE__ */ a(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      A(this, It, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(y(this, It))), requestAnimationFrame(() => r.classList.add("is-dragging"));
    }), r.addEventListener("dragover", (o) => {
      o.preventDefault(), o.dataTransfer.dropEffect = "move";
      const s = r.getBoundingClientRect(), l = s.top + s.height / 2, c = o.clientY < l;
      for (const u of n.querySelectorAll(".overlap-resolver__item"))
        u.classList.remove("or--insert-before", "or--insert-after");
      r.classList.add(c ? "or--insert-before" : "or--insert-after");
    }), r.addEventListener("dragleave", () => {
      r.classList.remove("or--insert-before", "or--insert-after");
    }), r.addEventListener("drop", (o) => {
      o.preventDefault();
      for (const h of n.querySelectorAll(".overlap-resolver__item"))
        h.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
      if (y(this, It) == null) return;
      const s = Number(r.dataset.index), l = r.getBoundingClientRect(), c = l.top + l.height / 2;
      let u = o.clientY < c ? s : s + 1;
      const d = y(this, It);
      if (d === u || d + 1 === u) {
        A(this, It, null);
        return;
      }
      const [f] = y(this, Yt).splice(d, 1);
      d < u && u--, y(this, Yt).splice(u, 0, f), A(this, It, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      A(this, It, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Wv = /* @__PURE__ */ a(async function() {
  const n = y(this, Yt).filter((s) => !y(this, Sn).has(s.id)), i = GP(n, ClipperLib);
  if (i.length === 0) {
    ui.notifications.info("No overlaps found after applying priority order."), this.close();
    return;
  }
  const r = i.map(({ region: s, newShapes: l }) => ({
    _id: s.id,
    shapes: l
  }));
  await canvas.scene.updateEmbeddedDocuments("Region", r);
  const o = i.map(({ region: s }) => s.name).join(", ");
  ui.notifications.info(`Resolved overlaps: updated ${i.length} region(s) (${o}).`), this.close();
}, "#doResolve"), a(je, "OverlapResolverApplication"), U(je, "APP_ID", `${_}-overlap-resolver`), U(je, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(je, je, "DEFAULT_OPTIONS"),
  {
    id: je.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Wh = te(je, je, "DEFAULT_OPTIONS")) == null ? void 0 : Wh.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
)), U(je, "PARTS", {
  content: {
    template: `modules/${_}/templates/overlap-resolver.html`
  }
});
let _u = je;
const zP = 0.01;
function Vv(e, t, n = zP) {
  return Math.abs(Number(e ?? 0) - Number(t ?? 0)) <= n;
}
a(Vv, "numericValuesEqual");
function KP(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) ? e === t : e.length !== t.length ? !1 : e.every((n, i) => Vv(n, t[i]));
}
a(KP, "pointArraysEqual");
function YP(e, t) {
  if (!e || !t) return e === t;
  if (e.type !== t.type || !!e.hole != !!t.hole) return !1;
  if (e.type === "polygon") return KP(e.points, t.points);
  for (const n of ["x", "y", "width", "height", "radius", "rotation"])
    if (!Vv(e[n], t[n])) return !1;
  return !0;
}
a(YP, "shapesEqual");
function JP(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !0 : e.some((n, i) => !YP(n, t[i]));
}
a(JP, "shapesDiffer");
function XP(e, t) {
  var u;
  const n = he(t);
  if (!n) return;
  const i = n.querySelector("header.window-header") ?? ((u = n.closest("section")) == null ? void 0 : u.querySelector("header.window-header"));
  if (!i || i.querySelector('[data-action="openGlobalVisibility"]')) return;
  const r = i.querySelector("button.close") ?? i.querySelector('[data-action="close"]'), o = /* @__PURE__ */ a((d) => r ? r.before(d) : i.append(d), "insertBefore"), s = document.createElement("button");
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
      const b = (v.shapes ?? []).map((E) => foundry.utils.deepClone(E)), S = Fv(b, ClipperLib);
      S && JP(b, S) && h.push({ _id: v.id, shapes: S });
    }
    if (h.length === 0) {
      ui.notifications.info("Nothing to merge — all regions already have simple shapes.");
      return;
    }
    await canvas.scene.updateEmbeddedDocuments("Region", h);
    const m = h.reduce((v, b) => v + b.shapes.length, 0);
    ui.notifications.info(`Merged shapes in ${h.length} region(s) (${m} shapes total).`);
  }), o(s);
  const l = document.createElement("button");
  l.type = "button", l.className = "header-control fa-solid fa-eye", l.dataset.action = "openGlobalVisibility", l.dataset.tooltip = "Global Region Visibility", l.setAttribute("aria-label", "Set visibility for all regions"), l.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), Nu.open();
  }), o(l);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), _u.open();
  }), o(c);
}
a(XP, "injectRegionLegendButtons");
const QP = P("region-shapes"), ZP = le("region-shapes", { logger: QP });
function eF() {
  return ZP.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      NP(e, t), BP(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      _P(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      XP(e, t);
    });
  });
}
a(eF, "registerRegionShapeHooks");
eF();
const $i = _, zd = "softVisionAttenuation", Kd = "softVisionBrightness", Yd = "softVisionContrast", Jd = "softVisionSaturation", Pr = "softFade", Pi = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function ss(e) {
  try {
    const t = Number(game.settings.get($i, e));
    return Number.isFinite(t) ? t : Pi[Ah(e)];
  } catch {
    return Pi[Ah(e)] ?? 0;
  }
}
a(ss, "getNumberSetting");
function Ah(e) {
  return {
    [zd]: "attenuation",
    [Kd]: "brightness",
    [Yd]: "contrast",
    [Jd]: "saturation"
  }[e];
}
a(Ah, "settingToDefaultKey");
function tF(e) {
  game.settings.register($i, zd, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: Pi.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register($i, Kd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: Pi.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register($i, Yd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Pi.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register($i, Jd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Pi.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
a(tF, "registerSettings");
const nF = P("soft-vision.vision-mode");
function iF() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
a(iF, "getVisionModeClass");
function rF() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
a(rF, "getColorAdjustmentsShader");
function oF() {
  const e = iF(), t = rF();
  return !e || !t ? null : new e({
    id: Pr,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: ss(zd),
        brightness: ss(Kd),
        contrast: ss(Yd),
        saturation: ss(Jd)
      }
    }
  });
}
a(oF, "buildSoftVisionMode");
function Ql() {
  var t;
  const e = oF();
  return e ? (CONFIG.Canvas.visionModes[Pr] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (nF.warn("Required classes not available yet; deferring."), !1);
}
a(Ql, "refreshVisionMode");
const Gv = P("soft-vision"), sF = le("soft-vision", { logger: Gv });
function aF() {
  return sF.run(() => {
    Hooks.once("init", () => {
      tF(Ql);
    }), Hooks.once("setup", () => {
      Ql();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[Pr] || Ql();
      const e = game.modules.get($i);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: Pr,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(Pr, !0);
        }
      }, Gv.info("API registered.");
    });
  });
}
a(aF, "registerSoftVisionHooks");
aF();
const xu = _, $u = "softLightFade", dt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), kh = P("soft-light.shader-patch"), lF = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, cF = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Zl = "uniform float saturation;", uF = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function dF() {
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
a(dF, "collectIlluminationShaders");
function fF(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Zl);
  if (n === -1)
    return kh.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Zl.length) + lF + t.slice(n + Zl.length), r = i.indexOf(uF);
  if (r === -1)
    return kh.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + cF + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: dt.enabled,
    softFadeThreshold: dt.threshold,
    softFadeSaturation: dt.saturation,
    softFadeBrightness: dt.brightness
  }), !0;
}
a(fF, "patchShaderClass");
function mF() {
  const e = dF();
  let t = 0;
  for (const n of e)
    fF(n) && t++;
  return t;
}
a(mF, "patchIlluminationShaders");
const hF = P("soft-light.uniforms");
function gF() {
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
a(gF, "getBaseLightSourceProto");
function pF() {
  const e = gF();
  if (!e)
    return hF.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
  const t = e._updateCommonUniforms;
  return e._updateCommonUniforms = /* @__PURE__ */ a(function(i) {
    var l, c;
    t.call(this, i);
    const r = i == null ? void 0 : i.uniforms;
    if (!r || !("softFadeEnabled" in r)) return;
    const o = (l = this.object) == null ? void 0 : l.document;
    if (!o) {
      r.softFadeEnabled = !1;
      return;
    }
    const s = (c = o.getFlag) == null ? void 0 : c.call(o, xu, $u);
    if (!(s != null && s.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = s.threshold ?? dt.threshold, r.softFadeSaturation = s.saturation ?? dt.saturation, r.softFadeBrightness = s.brightness ?? dt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
a(pF, "patchUniformUpdater");
function yF() {
  Hooks.on("renderAmbientLightConfig", bF);
}
a(yF, "registerLightConfigUI");
function bF(e, t) {
  var b, S, E, T;
  const n = he(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((S = r.getFlag) == null ? void 0 : S.call(r, xu, $u)) ?? {}, s = o.enabled ?? dt.enabled, l = o.threshold ?? dt.threshold, c = o.saturation ?? dt.saturation, u = o.brightness ?? dt.brightness, d = `flags.${xu}.${$u}`, f = document.createElement("fieldset");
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
					value="${l}">
				<span class="range-value">${l}</span>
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
    for (const w of v)
      w && (w.style.opacity = I ? "" : "0.5");
  });
  for (const I of f.querySelectorAll('input[type="range"]')) {
    const w = (E = I.parentElement) == null ? void 0 : E.querySelector(".range-value");
    w && I.addEventListener("input", () => {
      w.textContent = I.value;
    });
  }
  (T = e.setPosition) == null || T.call(e, { height: "auto" });
}
a(bF, "handleRender");
const Pu = P("soft-light"), vF = le("soft-light", { logger: Pu });
function EF() {
  return vF.run(() => {
    Hooks.once("init", () => {
      const e = mF();
      Pu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      pF() && Pu.info("Uniform updater installed.");
    }), yF();
  });
}
a(EF, "registerSoftLightHooks");
EF();
function Xd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (zv() ? void 0 : globalThis.CanvasAnimation);
}
a(Xd, "getCanvasAnimationClass");
function El() {
  var e, t, n, i, r, o, s;
  return ((e = globalThis.TokenDocument) == null ? void 0 : e.implementation) ?? ((i = (n = (t = globalThis.foundry) == null ? void 0 : t.documents) == null ? void 0 : n.TokenDocument) == null ? void 0 : i.implementation) ?? ((s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.documentClass) == null ? void 0 : s.implementation);
}
a(El, "getTokenDocumentImplementation");
function zv() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
a(zv, "isFoundryV13OrLater");
function Kv() {
  var n, i, r, o, s;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = ((s = (o = globalThis.game) == null ? void 0 : o.release) == null ? void 0 : s.generation) ?? Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 14;
}
a(Kv, "isFoundryV14OrLater");
function Fu(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = SF(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => TF(r == null ? void 0 : r.action));
  if (zv()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
a(Fu, "isForcedMovementEvent");
function SF(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
a(SF, "getMovementWaypoints");
function TF(e) {
  var i, r, o, s, l, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (l = (s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : s.actions) == null ? void 0 : l[e]) == null ? void 0 : c.teleport) === !0;
}
a(TF, "isForcedMovementAction");
function Du(e, t = []) {
  const n = [];
  for (const i of t) {
    const r = Array.from(i.combatants).filter((o) => {
      var l;
      return (o.sceneId ?? ((l = i.scene) == null ? void 0 : l.id) ?? i.scene) === e.parent.id && o.tokenId === e.id;
    }).map((o) => o.id);
    r.length && n.push({ combat: i, ids: r });
  }
  return n;
}
a(Du, "getTeleportCombatants");
function Yv({ token: e, destination: t, user: n, users: i = [], combats: r = ((o) => (o = globalThis.game) == null ? void 0 : o.combats)() ?? [] } = {}) {
  if (!e || !t || !n) return !1;
  const s = Kv() && e.parent !== t.parent && Du(e, r).length > 0;
  if ((e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) && (!s || n.isGM)) return !!n.isSelf;
  const c = Array.from(i ?? []).filter(
    (u) => u.active && u.isGM && u.can("TOKEN_CREATE") && u.can("TOKEN_DELETE")
  );
  return c.length === 0 ? !1 : (c.sort(wF), !!c[0].isSelf);
}
a(Yv, "shouldTeleport");
function wF(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || CF(e.id, t.id);
}
a(wF, "compareTeleportExecutors");
function CF(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
a(CF, "compareUserIds");
async function LF({
  behavior: e,
  event: t,
  fromUuidSyncFn: n,
  RegionDocumentClass: i,
  canvasAnimation: r,
  confirmDialog: o,
  teleportToken: s,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Directional Teleport:"
} = {}) {
  var m, g;
  const d = n == null ? void 0 : n(e == null ? void 0 : e.destination);
  if (!(d instanceof i))
    return c.error(`${u} ${e == null ? void 0 : e.destination} does not exist`), { teleported: !1, reason: "missing-destination" };
  const f = (m = t == null ? void 0 : t.data) == null ? void 0 : m.token, h = t == null ? void 0 : t.user;
  if (!l(f, d, h))
    return { teleported: !1, reason: "permission" };
  if (f.object) {
    const p = (g = r == null ? void 0 : r.getAnimation) == null ? void 0 : g.call(r, f.object.animationName);
    p && await p.promise;
  }
  return e != null && e.choice && (h != null && h.isSelf) && !await o(f, d) ? { teleported: !1, reason: "cancelled" } : (await s(f, d, h), { teleported: !0, reason: "teleported" });
}
a(LF, "handleDirectionalTeleportEvent");
function Jv(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = Xv
} = {}) {
  const s = e.document.parent, l = s.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!l.isGridless) {
    const p = [], [v, b, S, E] = l.getOffsetRange(
      new i(0, 0, s.dimensions.width, s.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let T = v; T < S; T++)
      for (let I = b; I < E; I++) {
        const w = l.getCenterPoint({ i: T, j: I });
        if (!e.polygonTree.testPoint(w)) continue;
        const L = t.getSnappedPosition({ x: w.x - u.x, y: w.y - u.y });
        L.x = Math.round(L.x), L.y = Math.round(L.y), L.elevation = c, e.polygonTree.testPoint(t.getCenterPoint(L)) && t.testInsideRegion(e, L) && p.push(L);
      }
    p.length !== 0 && (d = p[Math.floor(n() * p.length)]);
  }
  if (d) return d;
  const { vertices: f, indices: h } = e.triangulation, m = [];
  let g = 0;
  for (let p = 0; p < h.length; p += 3) {
    const v = h[p] * 2, b = h[p + 1] * 2, S = h[p + 2] * 2, E = Math.abs(
      (f[b] - f[v]) * (f[S + 1] - f[v + 1]) - (f[S] - f[v]) * (f[b + 1] - f[v + 1])
    ) / 2;
    g += E, m.push(E);
  }
  for (let p = 0; p < 10; p++) {
    let v, b = g * n();
    for (v = 0; v < m.length - 1 && (b -= m[v], !(b < 0)); v++)
      ;
    const S = 3 * v, E = h[S] * 2, T = h[S + 1] * 2, I = h[S + 2] * 2, w = Math.sqrt(n()), L = n(), k = w * (1 - L), M = w * L, x = Math.round(
      f[E] + (f[T] - f[E]) * k + (f[I] - f[E]) * M - u.x
    ), F = Math.round(
      f[E + 1] + (f[T + 1] - f[E + 1]) * k + (f[I + 1] - f[E + 1]) * M - u.y
    ), D = { x, y: F, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint(D)) && t.testInsideRegion(e, D)) {
      d = D;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
a(Jv, "getRandomDestination");
function Xv(e, t) {
  const n = t.document.elevation, i = Ru(e.bottom), r = Ru(e.top), o = i != null, s = r != null;
  return o && s ? AF(n, i, r) : o ? Math.max(n, i) : s ? Math.min(n, r) : n;
}
a(Xv, "resolveClampedTokenElevation");
function IF(e, t) {
  const n = Ru(e.bottom);
  return n ?? Xv(e, t);
}
a(IF, "resolveRegionBottomElevation");
function Ru(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(Ru, "toFiniteNumber");
function AF(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
a(AF, "clamp");
async function kF(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: s = El(),
  combats: l = ((p) => (p = globalThis.game) == null ? void 0 : p.combats)() ?? [],
  socket: c = ((v) => (v = globalThis.game) == null ? void 0 : v.socket)(),
  panToToken: u = !1,
  canvas: d = globalThis.canvas
} = {}) {
  const b = t.parent, S = e.parent, E = t.object ?? new r(t);
  let T;
  if (S === b)
    T = e;
  else {
    if (!s)
      throw new Error("Token document implementation is unavailable.");
    const k = e.toObject();
    delete k._id, T = s.fromSource(k, { parent: b });
  }
  const I = T.object ?? new o(T);
  I.animationContexts.size !== 0 && T.reset();
  let w;
  try {
    w = i(E, I);
  } finally {
    t.object || E.destroy({ children: !0 }), (!T.id || !T.object) && I.destroy({ children: !0 });
  }
  if (e === T)
    return await e.update(w, { teleport: !0, forced: !0 }), u && n.isSelf && await Oh({ token: e, destination: w, canvas: d }), { destinationToken: e, destination: w, crossScene: !1 };
  T.updateSource(w);
  const L = T.toObject();
  b.tokens.has(e.id) ? delete L._id : L._id = e.id, T = await s.create(T, {
    parent: b,
    keepId: !0
  });
  for (const k of l) {
    const M = [];
    for (const x of k.combatants)
      x.sceneId === S.id && x.tokenId === e.id && M.push({
        _id: x.id,
        sceneId: b.id,
        tokenId: T.id
      });
    M.length && await k.updateEmbeddedDocuments("Combatant", M);
  }
  return await e.delete(), n.isSelf ? (S.isView && await b.view(), u && await Oh({ token: T, destination: w, canvas: d })) : S.id === n.viewedScene && await c.emit("pullToScene", b.id, n.id), { destinationToken: T, destination: w, crossScene: !0 };
}
a(kF, "teleportTokenLegacy");
async function Oh({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = OF({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
a(Oh, "panCanvasToToken");
function OF({ token: e, destination: t, canvas: n }) {
  var l, c, u, d, f, h, m, g;
  const i = (l = e == null ? void 0 : e.object) == null ? void 0 : l.center;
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
a(OF, "getTokenCenter");
function MF(e, t) {
  const n = t.parent, i = Array.from(t.levels ?? []), r = i.length ? i : Array.from(n.levels.keys());
  if (r.some((o) => !n.levels.has(o)))
    throw new Error(`${t.uuid} references a missing destination Level.`);
  if (r.length === 1) return r[0];
  if (e.parent === n && r.includes(e.level)) return e.level;
  throw new Error(`${t.uuid} has no unambiguous destination Level. Assign the destination Region to one Level.`);
}
a(MF, "resolveDestinationLevel");
async function NF(e, t, n, {
  executor: i = ((l) => (l = globalThis.game) == null ? void 0 : l.user)(),
  combats: r = ((c) => (c = globalThis.game) == null ? void 0 : c.combats)() ?? [],
  TokenDocumentImplementation: o = El(),
  randomID: s = ((d) => (d = ((u) => (u = globalThis.foundry) == null ? void 0 : u.utils)()) == null ? void 0 : d.randomID)()
} = {}) {
  if (typeof t.spawnTokens != "function" || !(o != null && o.create))
    throw new Error("Native token placement and document creation are unavailable.");
  if (!e.isOwner || !(i != null && i.can("TOKEN_CREATE")) || !(i != null && i.can("TOKEN_DELETE")))
    throw new Error("Cross-scene teleport requires token ownership and TOKEN_CREATE/TOKEN_DELETE permissions.");
  const f = Du(e, r).map(({ combat: E, ids: T }) => ({
    combat: E,
    before: T.map((I) => {
      const w = E.combatants.get(I);
      return { _id: I, sceneId: w.sceneId, tokenId: w.tokenId };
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
  } catch (E) {
    throw as(
      "Destination creation was not confirmed; origin retained. Inspect the destination before retrying.",
      E,
      e,
      { uuid: `Scene.${h.id}.Token.${p}` }
    );
  }
  if (!v) throw new Error("Destination token creation was cancelled; the origin is unchanged.");
  let b = !1, S = !1;
  try {
    if (v.level !== n.level || !v.testInsideRegion(t))
      throw new Error("Destination token creation did not preserve the requested placement.");
    for (const { combat: T, before: I } of f) {
      const w = I.map(({ _id: L }) => ({ _id: L, sceneId: h.id, tokenId: v.id }));
      await Mh(T, w);
    }
    b = !0;
    const E = await e.delete({ replacements: { [e.id]: v.uuid } });
    if (S = !0, !E || e.parent.tokens.has(e.id))
      throw new Error("Origin token deletion was cancelled.");
    return v;
  } catch (E) {
    if (b && !S)
      throw as("Could not confirm origin deletion; the destination and combat references were retained for review.", E, e, v);
    try {
      for (const { combat: I, before: w } of [...f].reverse()) {
        const L = [];
        for (const k of w) {
          const M = I.combatants.get(k._id);
          if (!Qv(M, k)) {
            if ((M == null ? void 0 : M.sceneId) !== h.id || (M == null ? void 0 : M.tokenId) !== v.id)
              throw new Error(`Combatant ${k._id} changed independently; recovery requires review.`);
            L.push(k);
          }
        }
        L.length && await Mh(I, L);
      }
      if (!e.parent.tokens.has(e.id)) throw new Error("Origin is unavailable; destination retained.");
      if (Du(v, r).length) throw new Error("Destination gained combat references; destination retained.");
      if (!await v.delete() || h.tokens.has(v.id)) throw new Error("Destination cleanup was cancelled.");
    } catch (T) {
      throw as("Teleport interrupted; automatic recovery could not finish. Retained tokens require review.", new AggregateError([E, T]), e, v);
    }
    throw as("Teleport cancelled; origin and combat references restored.", E, e, v);
  }
}
a(NF, "transferTokenNative");
async function Mh(e, t) {
  if (await e.updateEmbeddedDocuments("Combatant", t), t.some((n) => !Qv(e.combatants.get(n._id), n)))
    throw new Error(`Combat ${e.id} did not accept all teleport reference updates.`);
}
a(Mh, "updateReferences");
function Qv(e, t) {
  return e && e.sceneId === t.sceneId && e.tokenId === t.tokenId;
}
a(Qv, "matchesReference");
function as(e, t, n, i) {
  const r = new Error(`${e} Origin: ${n.uuid}; destination: ${i.uuid}`, { cause: t });
  return r.originToken = n.uuid, r.destinationToken = i.uuid, r;
}
a(as, "transferError");
const _F = P("teleport.native"), ls = /* @__PURE__ */ new Map();
async function xF(e, t, n, i = {}) {
  const r = e.uuid;
  if (ls.has(r)) return ls.get(r);
  const o = Promise.resolve().then(() => $F(e, t, n, i));
  ls.set(r, o);
  try {
    return await o;
  } finally {
    ls.delete(r);
  }
}
a(xF, "teleportTokenNative");
async function $F(e, t, n, {
  elevationMode: i = "clamp",
  panToToken: r = !1,
  canvas: o = globalThis.canvas,
  executor: s = ((u) => (u = globalThis.game) == null ? void 0 : u.user)(),
  logger: l = _F,
  combats: c = ((d) => (d = globalThis.game) == null ? void 0 : d.combats)() ?? []
} = {}) {
  var S, E, T;
  l = ((S = l.withOperation) == null ? void 0 : S.call(l)) ?? l;
  const f = e.parent, h = t.parent, m = e.level, g = f !== h, p = {
    originToken: e.uuid,
    destinationRegion: t.uuid,
    originLevel: m,
    elevationMode: i,
    runtime: (E = globalThis.game) == null ? void 0 : E.version
  };
  let v;
  try {
    if (typeof t.teleportToken != "function" || typeof t.clone != "function")
      throw new Error("Native Region teleportation is unavailable on this Foundry runtime.");
    const I = MF(e, t);
    if (i !== "bottom" && i !== "clamp")
      throw new Error(`Unknown teleport elevation mode: ${i}`);
    const w = t.elevation.bottom;
    Object.assign(p, { destinationLevel: I });
    const L = i === "bottom" && Number.isFinite(w) ? t.clone({ elevation: { bottom: w, top: w, topInclusive: !0 } }) : t, k = { level: I, placement: "random", snap: !0, avoidOccupied: !1, pan: !1 };
    if (v = g ? await NF(e, L, k, { executor: s, combats: c }) : await L.teleportToken(e, k), v.level !== I || !v.testInsideRegion(L))
      throw new Error("Native teleport did not establish the requested destination membership.");
  } catch (I) {
    throw l.error("Native teleport failed.", I, { ...p, retainedDestination: I.destinationToken }), I;
  }
  const b = {
    x: v.x,
    y: v.y,
    elevation: v.elevation,
    level: v.level
  };
  l.event("teleport.completed", { ...p, destinationToken: v.uuid, crossScene: g });
  try {
    const I = { level: b.level, controlledTokens: [v.id] };
    if (n.isSelf && f.isView && ((T = o == null ? void 0 : o.level) == null ? void 0 : T.id) === m) {
      if ((g || m !== b.level) && await h.view(I), r && typeof (o == null ? void 0 : o.animatePan) == "function") {
        const { x: w, y: L } = v.getCenterPoint();
        await o.animatePan({ x: w, y: L });
      }
    } else !n.isSelf && (s != null && s.isGM) && n.viewedScene === f.id && (g || n.viewedLevel === m) && h.pullUsers([n], I);
  } catch (I) {
    l.error("Token teleported, but its destination view could not be synchronized.", I, {
      ...p,
      destinationToken: v.uuid,
      teleportCompleted: !0
    });
  }
  return { destinationToken: v, destination: b, crossScene: g };
}
a($F, "executeNativeTeleport");
async function Zv(e, t, n, i = {}) {
  return Kv() ? xF(e, t, n, i) : kF(e, t, n, i);
}
a(Zv, "teleportTokenToRegion");
function PF({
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
      return vv(c, u);
    }
    static _findEnterSegment(c) {
      return Ev(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return Sv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return P$(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || Fu(c) || s._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await s._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || Fu(c) || s._matchesDirection(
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
      await LF({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: Xd(),
        confirmDialog: /* @__PURE__ */ a((u, d) => s._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ a((u, d, f) => s._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((u, d, f) => s._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return Yv({ token: c, destination: u, user: d, users: game.users });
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
      return Jv(c, u);
    }
    static async _teleportToken(c, u, d) {
      await Zv(c, u, d, {
        getDestination: /* @__PURE__ */ a((f, h) => s._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: El(),
        combats: game.combats,
        socket: game.socket
      });
    }
  }, a(s, "DirectionalTeleportRegionBehaviorType"), U(s, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.directionalTeleport"]), U(s, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: s._onTokenMoveIn,
    [CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: s._onTokenPreMove,
    [CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: s._onTokenMoveOut
  }), s;
}
a(PF, "createDirectionalTeleportRegionBehaviorType");
function FF(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), s = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !s || !l) return;
  Nh(e, t), t && t.addEventListener("change", () => Nh(e, t));
  const c = /* @__PURE__ */ a(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ a(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ a(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= eo.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ a(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of l.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ a((m) => {
    const g = eE(t), p = document.createElement("span");
    p.classList.add("eidutil-pill"), p.dataset.value = m, p.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${Cu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(p);
  }, "addPill");
  i.addEventListener("click", (m) => {
    const g = m.target.closest(".eidutil-pill-remove");
    g && (m.preventDefault(), g.closest(".eidutil-pill").remove(), c(), u(), d(), f());
  }), s.addEventListener("pointerdown", (m) => {
    m.preventDefault(), m.stopPropagation(), f();
    const g = l.style.display === "none";
    l.style.display = g ? "block" : "none", g && setTimeout(() => {
      const p = /* @__PURE__ */ a((v) => {
        l.contains(v.target) || (l.style.display = "none", document.removeEventListener("pointerdown", p, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", p, !0);
    }, 0);
  }), l.addEventListener("pointerdown", (m) => {
    const g = m.target.closest(".eidutil-pill-option");
    g && (m.preventDefault(), m.stopPropagation(), h(g.dataset.value), c(), l.style.display = "none", u(), d());
  });
}
a(FF, "activateDirectionPills");
function eE(e) {
  return (e == null ? void 0 : e.value) === "enter" ? x$ : Lu;
}
a(eE, "getDirectionIconMap");
function Nh(e, t) {
  const n = eE(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
a(Nh, "refreshDirectionPillIcons");
function DF(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) FF(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = jd(i == null ? void 0 : i.folder), s = t.querySelectorAll(".eidutil-region-picker");
  for (const u of s) bv(u, r, o);
}
a(DF, "bindDirectionalTeleportConfigInteractions");
function RF({ StringField: e, escape: t = Ae }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = wv(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = Cv({
        name: l.name,
        uuid: c,
        displayLabel: u,
        escape: t
      }), d;
    }
  };
  a(r, "RegionPickerField");
  let n = r;
  const o = class o extends e {
    /** @override — returns static HTML, no event listeners */
    _toInput(l) {
      const c = l.value || "", u = document.createElement("div");
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = D$({
        name: l.name,
        currentValue: c,
        escape: t
      }), u;
    }
  };
  a(o, "DirectionPillField");
  let i = o;
  return { RegionPickerField: n, DirectionPillField: i };
}
a(RF, "createDirectionalTeleportFieldClasses");
const tE = "eidolon-utilities", HF = "directionalTeleport", ec = `${tE}.${HF}`, BF = `[${tE}] Directional Teleport:`, nE = P("directional-teleport"), qF = le("directional-teleport", { logger: nE });
qF.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = RF({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", DF);
    const o = PF({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: BF
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [ec]: o
    }), CONFIG.RegionBehavior.typeLabels[ec] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[ec] = "fa-solid fa-compass", nE.info("Behavior registered.");
  });
});
const iE = "eidolon-utilities", rE = "elevatorStop", ws = `${iE}.${rE}`, Xt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, no = "__eidolon_dialog_cancel__";
async function UF({
  title: e,
  prompt: t,
  fieldLabel: n,
  options: i,
  checkboxes: r = [],
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: l = "fa-solid fa-check",
  cancelIconClass: c = "fa-solid fa-xmark",
  returnDetails: u = !1,
  dialogV2: d = ((g) => (g = ((m) => (m = ((h) => (h = globalThis.foundry) == null ? void 0 : h.applications)()) == null ? void 0 : m.api)()) == null ? void 0 : g.DialogV2)(),
  legacyDialog: f = globalThis.Dialog
} = {}) {
  const p = GF(i);
  if (p.length === 0) return null;
  const v = zF(r), b = VF({ prompt: t, fieldLabel: n, choices: p, checkboxes: v });
  return typeof (d == null ? void 0 : d.wait) == "function" ? jF({
    DialogV2: d,
    title: e,
    content: b,
    choices: p,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : typeof f == "function" ? WF({
    DialogClass: f,
    title: e,
    content: b,
    choices: p,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : null;
}
a(UF, "chooseSelectOptionDialog");
async function jF({
  DialogV2: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: l,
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
        icon: l,
        default: !0,
        callback: /* @__PURE__ */ a((f, h, m) => oE(YF({ event: f, button: h, dialog: m }), r), "callback")
      },
      {
        action: "cancel",
        label: s,
        icon: c,
        callback: /* @__PURE__ */ a(() => no, "callback")
      }
    ],
    rejectClose: !1
  });
  return sE(i, d, u);
}
a(jF, "chooseWithDialogV2");
function WF({
  DialogClass: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: s,
  chooseIconClass: l,
  cancelIconClass: c,
  returnDetails: u
}) {
  return new Promise((d) => {
    let f = !1;
    const h = /* @__PURE__ */ a((m) => {
      f || (f = !0, d(sE(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${Ae(l)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ a((m) => h(oE(m, r)), "callback")
        },
        cancel: {
          icon: `<i class="${Ae(c)}"></i>`,
          label: s,
          callback: /* @__PURE__ */ a(() => h(no), "callback")
        }
      },
      default: "choose",
      close: /* @__PURE__ */ a(() => h(no), "close")
    }).render(!0);
  });
}
a(WF, "chooseWithLegacyDialog");
function VF({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((l, c) => `<option value="${c}">${Ae(l.label)}</option>`).join(""), o = i.map((l) => `<label class="checkbox"><input type="checkbox" name="${Ae(l.name)}" ${l.checked ? "checked" : ""}> ${Ae(l.label)}</label>`).join(""), s = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${Ae(e)}</p><div class="form-group"><label>${Ae(t)}</label><select name="choiceIndex">${r}</select></div>${s}</form>`;
}
a(VF, "buildSelectContent");
function GF(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
a(GF, "normalizeOptions");
function zF(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
a(zF, "normalizeCheckboxes");
function oE(e, t) {
  var s, l;
  const n = KF(e) ? e : (e == null ? void 0 : e[0]) ?? e, i = (l = (s = n == null ? void 0 : n.querySelector) == null ? void 0 : s.call(n, '[name="choiceIndex"]')) == null ? void 0 : l.value, r = Number(i);
  if (!Number.isInteger(r)) return no;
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
a(oE, "readDialogResult");
function KF(e) {
  return (e == null ? void 0 : e.nodeType) === 1;
}
a(KF, "isDomElement");
function YF({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
a(YF, "resolveDialogRoot");
function sE(e, t, n) {
  var r;
  if (!t || t === no || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
a(sE, "resolveChoice");
async function JF({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Xt.AUTO,
  chooseOptionDialog: r = UF,
  confirmDialog: o,
  i18n: s = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Xt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Xt.PICKER ? await XF({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: s
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : QF({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: s
  });
}
a(JF, "chooseElevatorStop");
async function XF({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, s = i ?? (o == null ? void 0 : o.confirm);
  if (typeof s != "function") return !0;
  const l = n.elevatorName || (t == null ? void 0 : t.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = aE(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: l,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return s.call(i ? void 0 : o, {
    window: { title: l },
    content: `<p>${ZF(c)}</p>`,
    rejectClose: !1
  });
}
a(XF, "confirmElevatorStop");
async function QF({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), s = aE(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: o
  }, `Choose a destination for ${(e == null ? void 0 : e.name) ?? "token"}.`), l = await i({
    title: o,
    prompt: s,
    fieldLabel: tn(r, "EIDUTIL.TYPES.elevatorStop.FloorLabel", "Floor"),
    options: n.map((d) => {
      var f;
      return {
        label: (f = d.scene) != null && f.name && d.scene.name !== d.stopLabel ? `${d.stopLabel} — ${d.scene.name}` : d.stopLabel,
        value: d
      };
    }),
    checkboxes: [{
      name: "panToToken",
      label: tn(r, "EIDUTIL.TYPES.elevatorStop.PanToToken", "Center view on token"),
      checked: !0
    }],
    chooseLabel: tn(r, "EIDUTIL.TYPES.elevatorStop.Go", "Go"),
    cancelLabel: tn(r, "Cancel", "Cancel"),
    chooseIconClass: "fa-solid fa-elevator",
    cancelIconClass: "fa-solid fa-xmark",
    returnDetails: !0
  });
  return l ? {
    stop: l.value,
    panToToken: ((u = l.options) == null ? void 0 : u.panToToken) !== !1
  } : null;
}
a(QF, "pickElevatorStop");
function tn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
a(tn, "localize");
function aE(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
a(aE, "localizeFormat");
function ZF(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(ZF, "escapeHtml");
function eD(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), s = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of nD(d, r, o, s, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
a(eD, "getLinkedSceneGroup");
function lE({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Fr(t);
  if (!e || !o) return [];
  const s = eD(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of s)
    for (const u of iD(c))
      for (const d of rD(u)) {
        const f = oD(d);
        !f || Fr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Fr(f.elevatorName),
          stopLabel: sD(f, c),
          stopOrder: aD(f.stopOrder),
          scene: c,
          isOrigin: lD(u, e)
        });
      }
  return l.sort(cD);
}
a(lE, "getElevatorStops");
function tD(e = {}) {
  return lE(e).filter((t) => !t.isOrigin);
}
a(tD, "getDestinationStops");
function nD(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const s of Ye(e)) {
    const l = _h(s.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const s of t) {
    if (!s || s.id === e.id) continue;
    Ye(s).some((c) => {
      const u = _h(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(s.id, s);
  }
  return Array.from(o.values());
}
a(nD, "getAdjacentScenes");
function _h(e, t, n, i) {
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
a(_h, "resolveScene");
function iD(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(iD, "getSceneRegions");
function rD(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(rD, "getRegionBehaviors");
function oD(e) {
  if (!e || e.type && e.type !== ws) return null;
  const t = e.system ?? e;
  return Fr(t.elevatorId) ? t : null;
}
a(oD, "getElevatorStopSystem");
function sD(e, t) {
  return Fr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
a(sD, "getStopLabel");
function Fr(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Fr, "normalizeString$1");
function aD(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
a(aD, "normalizeOrder");
function lD(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
a(lD, "sameRegion");
function cD(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
a(cD, "compareStops");
async function uD({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = Xd(),
  chooseStop: o,
  teleportToken: s,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var w, L, k, M;
  const f = fD(e, t), h = mD(e), m = tc(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (w = t == null ? void 0 : t.data) == null ? void 0 : w.token, p = t == null ? void 0 : t.user, v = lE({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((x) => x.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: tc(h.elevatorName),
    stopLabel: tc(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = tD({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (k = c.warn) == null || k.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const S = b.filter(
    (x) => l(g, x.region, p)
  );
  if (S.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const x = (M = r == null ? void 0 : r.getAnimation) == null ? void 0 : M.call(r, g.object.animationName);
    x && await x.promise;
  }
  const E = hD(h.promptMode), T = dD(await o({
    token: g,
    originStop: v,
    stops: S,
    promptMode: E
  })), I = T == null ? void 0 : T.stop;
  return I ? (await s(g, I.region, p, {
    panToToken: T.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: I
  }) : { teleported: !1, reason: "cancelled" };
}
a(uD, "handleElevatorStopEvent");
function dD(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
a(dD, "normalizeChoice");
function fD(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
a(fD, "getOriginRegion");
function mD(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(mD, "getBehaviorSystem$1");
function hD(e) {
  return Object.values(Xt).includes(e) ? e : Xt.AUTO;
}
a(hD, "normalizePromptMode");
function tc(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(tc, "normalizeString");
function gD({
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
          initial: Xt.AUTO,
          nullable: !1,
          choices: {
            [Xt.AUTO]: "Auto",
            [Xt.CONFIRM]: "Confirm",
            [Xt.PICKER]: "Floor Picker"
          }
        }),
        playersOnly: new t({
          initial: !1
        })
      };
    }
    static async _onTokenMoveIn(l) {
      var c;
      Fu(l) || pD(this).playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await uD({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ a((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ a((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: Xd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return Yv({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return JF(l);
    }
    static async _teleportToken(l, c, u, { panToToken: d = !0 } = {}) {
      await Zv(l, c, u, {
        elevationMode: "bottom",
        getDestination: /* @__PURE__ */ a((f, h) => Jv(f, h, {
          resolveElevation: IF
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
  }, a(o, "ElevatorStopRegionBehaviorType"), U(o, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.elevatorStop"]), U(o, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: o._onTokenMoveIn
  }), o;
}
a(gD, "createElevatorStopRegionBehaviorType");
function pD(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(pD, "getBehaviorSystem");
const yD = `[${iE}] Elevator Stop:`, cE = P("elevator-stops"), bD = le("elevator-stops", { logger: cE });
bD.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = gD({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: yD
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [ws]: r
    }), CONFIG.RegionBehavior.typeLabels[ws] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[ws] = "fa-solid fa-elevator", cE.info("Behavior registered.", { type: rE });
  });
});
const vD = P("betterroofs-multilink"), ED = le("betterroofs-multilink", { logger: vD });
ED.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ a(function(n, ...i) {
        var s, l, c, u, d, f, h, m, g, p, v, b, S;
        const r = n(...i), o = [];
        for (const E of canvas.tiles.placeables) {
          const T = (l = (s = E.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!T || !T.includes(",") || r.has(E.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= E.document.elevation)
            continue;
          const I = T.split(",").map((L) => L.trim());
          let w = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === E.id) continue;
            const k = (p = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : p.occlusionLinkSource, M = (b = (v = L.document.flags) == null ? void 0 : v.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (k && I.includes(M)) {
              w = !0;
              break;
            }
          }
          w && (r.add(E.mesh), o.push(E));
        }
        for (const E of o)
          (S = globalThis._betterRoofsHelpers) == null || S.hideTileThroughFog(E);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let nn = null;
function SD(e) {
  var g, p, v;
  nn && nn.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, l = /* @__PURE__ */ a((b, S) => {
    var T;
    if (!S) return;
    const E = b.document ?? b;
    (T = b.release) == null || T.call(b), n(E);
  }, "onControl"), c = /* @__PURE__ */ a((b, S) => {
    S ? (r = b, Js(b, { mode: "pick" })) : r === b && (cr(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ a((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ a((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(s, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (v = (p = ui.notifications) == null ? void 0 : p.info) == null || v.call(p, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    nn && (nn = null, Hooks.off(o, f), Hooks.off(s, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (cr(r), r = null), i == null || i());
  }
  return a(m, "cancel"), nn = { cancel: m }, { cancel: m };
}
a(SD, "enterPickMode");
function TD() {
  return nn !== null;
}
a(TD, "isPickModeActive");
function wD() {
  nn && nn.cancel();
}
a(wD, "cancelPickMode");
const uE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: wD,
  enterPickMode: SD,
  isPickModeActive: TD
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
