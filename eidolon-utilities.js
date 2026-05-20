var cf = Object.defineProperty;
var Yv = Object.getPrototypeOf;
var Kv = Reflect.get;
var uf = (e) => {
  throw TypeError(e);
};
var Jv = (e, t, n) => t in e ? cf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var a = (e, t) => cf(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => Jv(e, typeof t != "symbol" ? t + "" : t, n), bl = (e, t, n) => t.has(e) || uf("Cannot " + n);
var p = (e, t, n) => (bl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? uf("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), I = (e, t, n, i) => (bl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (bl(e, t, "access private method"), n);
var vl = (e, t, n, i) => ({
  set _(r) {
    I(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), te = (e, t, n) => Kv(Yv(e), n, t);
const _ = "eidolon-utilities", Ss = "timeTriggerActive", Zl = "timeTriggerHideWindow", ec = "timeTriggerShowPlayerWindow", xu = "timeTriggerAllowRealTime", Mh = "timeTriggers", rs = "timeTriggerHistory", tc = "debug", nc = "timeFormat", ic = "manageTime", rc = "secondsPerRound";
const Xv = [-30, -15, -5, 5, 15, 30], Di = 1440 * 60, Es = "playSound", Do = 6, Nh = "eidolon-utilities";
let df = 0;
function Qv() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, Nh, "debug"));
  } catch {
    return !1;
  }
}
a(Qv, "resolveDebugSetting");
function Zv(e) {
  return e ?? globalThis.console;
}
a(Zv, "resolveConsole");
function eT(e) {
  return !e || typeof e != "object" ? null : e;
}
a(eT, "normalizeContext");
function tT(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : Qv();
}
a(tT, "resolveDebugEnabled");
function nT(e, t = null) {
  const n = [Nh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
a(nT, "formatPrefix");
function Go(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: s = null
}) {
  const l = Zv(s), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [nT(t, n), i], d = eT(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
a(Go, "write");
function iT(e = "op") {
  return df += 1, `${e}-${Date.now().toString(36)}-${df.toString(36)}`;
}
a(iT, "createOperationId");
function D(e, {
  consoleRef: t = null,
  debugEnabled: n,
  operationId: i = null
} = {}) {
  function r(s, l = {}) {
    const c = s ? `${e}:${s}` : e;
    return D(c, {
      consoleRef: t,
      debugEnabled: n,
      operationId: i,
      ...l
    });
  }
  a(r, "child");
  function o(s = iT(e || "op")) {
    return D(e, {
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
      tT(n) && Go("debug", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    info(s, l) {
      Go("info", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    warn(s, l) {
      Go("warn", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    error(s, l, c) {
      const u = l instanceof Error;
      Go("error", {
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
a(D, "createLogger");
const rT = D("time-triggers.setting-change-channel");
function Ua({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ a((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ a((r, o) => rT.error(r, o), "onError")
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
a(Ua, "createSettingChangeChannel");
function w(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
a(w, "localize$1");
function Ot(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(Ot, "escapeHtml$1");
function Pe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
a(Pe, "duplicateData");
function oT() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(oT, "generateTriggerId");
function _h(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
a(_h, "parseTriggerTimeToSeconds");
function wr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
a(wr, "getActiveScene");
function Ae(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
a(Ae, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
a(ve, "hasSceneDocument");
let ff = !1;
const Po = D("time-triggers.settings");
function sT(e) {
  return e === "24h" ? "24h" : "12h";
}
a(sT, "normalizeTimeFormatValue");
function xh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Do : t;
}
a(xh, "normalizeSecondsPerRoundValue");
const $u = Ua({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Debug change handler failed`
}), $h = Ua({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Manage time change handler failed`
}), Dh = Ua({
  defaultValue: Do,
  normalize: xh,
  errorMessage: `${_} | Seconds-per-round change handler failed`
}), Ph = Ua({
  defaultValue: "12h",
  normalize: sT,
  errorMessage: `${_} | Time format change handler failed`
});
function os(e) {
  $u.notify(e);
}
a(os, "notifyDebugChange");
function Tl(e) {
  $h.notify(e);
}
a(Tl, "notifyManageTimeChange");
function Sl(e) {
  Dh.notify(e);
}
a(Sl, "notifySecondsPerRoundChange");
function El(e) {
  Ph.notify(e);
}
a(El, "notifyTimeFormatChange");
function aT() {
  var t;
  if (ff) return;
  if (ff = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Po.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(_, tc, {
    name: w("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: w(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : os
  }), e && game.settings.registerChange(_, tc, os), os(Du()), game.settings.register(_, ic, {
    name: w("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: w(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Tl
  }), e && game.settings.registerChange(_, ic, Tl), Tl(cT()), game.settings.register(_, rc, {
    name: w(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingName",
      "Seconds Per Combat Round"
    ),
    hint: w(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingHint",
      "Amount of world seconds to add whenever a combat round ends while time management is active."
    ),
    scope: "world",
    config: !0,
    type: Number,
    default: Do,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : Sl
  }), e && game.settings.registerChange(
    _,
    rc,
    Sl
  ), Sl(uT()), game.settings.register(_, nc, {
    name: w("EIDOLON.TimeTrigger.TimeFormatSettingName", "Trigger Time Format"),
    hint: w(
      "EIDOLON.TimeTrigger.TimeFormatSettingHint",
      "Control whether trigger times use a 12-hour or 24-hour clock."
    ),
    scope: "world",
    config: !0,
    type: String,
    choices: {
      "12h": w(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice12Hour",
        "12-hour (e.g. 2:30 PM)"
      ),
      "24h": w(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice24Hour",
        "24-hour (e.g. 14:30)"
      )
    },
    default: "12h",
    onChange: e ? void 0 : El
  }), e && game.settings.registerChange(_, nc, El), El(dr());
}
a(aT, "registerTimeTriggerSettings");
function Du() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, tc);
  } catch (t) {
    Po.error("Failed to read debug setting.", t);
  }
  return !1;
}
a(Du, "getDebugSetting");
function lT() {
  return os(Du()), $u.value;
}
a(lT, "refreshDebugSettingCache");
function cT() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, ic);
  } catch (t) {
    Po.error("Failed to read manage time setting.", t);
  }
  return !1;
}
a(cT, "getManageTimeSetting");
function dr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(_, nc) === "24h" ? "24h" : "12h";
  } catch (t) {
    Po.error("Failed to read time format setting.", t);
  }
  return "12h";
}
a(dr, "getTimeFormatSetting");
function uT() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(_, rc);
      return xh(t);
    }
  } catch (t) {
    Po.error("Failed to read seconds-per-round setting.", t);
  }
  return Do;
}
a(uT, "getSecondsPerRoundSetting");
function dT(e) {
  return $u.subscribe(e);
}
a(dT, "onDebugSettingChange");
function Fh(e) {
  return $h.subscribe(e);
}
a(Fh, "onManageTimeSettingChange");
function Pu(e) {
  return Ph.subscribe(e);
}
a(Pu, "onTimeFormatSettingChange");
function fT(e) {
  return Dh.subscribe(e);
}
a(fT, "onSecondsPerRoundSettingChange");
let Fo = !1, oc = !1;
const Fu = D("time-triggers", { debugEnabled: /* @__PURE__ */ a(() => Fo, "debugEnabled") });
function sc(e) {
  Fo = !!e;
}
a(sc, "updateDebugState");
function Rh() {
  oc || (oc = !0, sc(Du()), dT((e) => {
    sc(e), Fu.info(`Debug ${Fo ? "enabled" : "disabled"}.`);
  }));
}
a(Rh, "ensureInitialized");
function Ru() {
  return oc || Rh(), Fo;
}
a(Ru, "shouldLog");
function mT() {
  Rh();
}
a(mT, "initializeDebug");
function hT() {
  return sc(lT()), Fo;
}
a(hT, "syncDebugState");
function $(...e) {
  if (!Ru()) return;
  const [t = "", n = null] = e;
  Fu.debug(t, n);
}
a($, "debugLog");
function fr(...e) {
  if (!Ru()) return;
  const [t = "", n = null] = e;
  Fu.debug(t, n);
}
a(fr, "debugGroup");
function mr() {
  Ru();
}
a(mr, "debugGroupEnd");
var bh;
const { ApplicationV2: Fe, HandlebarsApplicationMixin: Re } = ((bh = foundry.applications) == null ? void 0 : bh.api) ?? {};
if (!Fe || !Re)
  throw new Error(
    `${_} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function ja(e) {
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
a(ja, "parseCanonicalTimeString");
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
const Ln = "AM", mi = "PM";
function ac(e) {
  return e === Ln ? w("EIDOLON.TimeTrigger.TimePeriodAM", Ln) : w("EIDOLON.TimeTrigger.TimePeriodPM", mi);
}
a(ac, "getPeriodLabel");
function gT() {
  return [
    {
      value: Ln,
      label: ac(Ln)
    },
    {
      value: mi,
      label: ac(mi)
    }
  ];
}
a(gT, "getPeriodOptions");
function pT(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, s = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? dr();
  return Wa(
    {
      hours: n,
      minutes: i,
      seconds: s
    },
    l
  );
}
a(pT, "formatTimeComponentsForDisplay");
function Hh(e, { format: t } = {}) {
  const n = ja(e);
  if (!n) return "";
  const i = t ?? dr();
  return Wa(n, i);
}
a(Hh, "formatTriggerTimeForDisplay");
function Wa(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const s = n >= 12 ? mi : Ln, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = ac(s);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
a(Wa, "formatTimeParts");
function Bh(e, t = dr()) {
  const n = ja(e);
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
  const i = n.hours >= 12 ? mi : Ln, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: Mt(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
a(Bh, "getTimeFormValues");
function yT({ hour: e, minute: t, period: n, time: i }, r = dr()) {
  return r === "24h" ? bT({ hour: e, minute: t, time: i }) : vT({ hour: e, minute: t, period: n });
}
a(yT, "normalizeFormTimeInput");
function bT({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = ja(o);
    return c ? { canonical: Mt(c) ?? "", error: null } : {
      canonical: "",
      error: w(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    };
  }
  if (!i || !r)
    return {
      canonical: "",
      error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.")
    };
  const s = Number(i), l = Number(r);
  return !Number.isInteger(s) || s < 0 || s > 23 ? {
    canonical: "",
    error: w(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : !Number.isInteger(l) || l < 0 || l > 59 ? {
    canonical: "",
    error: w(
      "EIDOLON.TimeTrigger.TimeFormatInvalid24",
      "Enter a valid time in HH:MM format."
    )
  } : {
    canonical: Mt({ hours: s, minutes: l }) ?? "",
    error: null
  };
}
a(bT, "normalize24HourFormInput");
function vT({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Ln && o !== mi)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  const s = Number(i), l = Number(r);
  if (!Number.isInteger(s) || s < 1 || s > 12)
    return {
      canonical: "",
      error: w("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  if (!Number.isInteger(l) || l < 0 || l > 59)
    return {
      canonical: "",
      error: w("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  const c = s % 12, u = o === mi ? c + 12 : c;
  return {
    canonical: Mt({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
a(vT, "normalize12HourFormInput");
function Hu() {
  return dr();
}
a(Hu, "getConfiguredTimeFormat");
function TT({
  components: e = {},
  worldTime: t,
  timeFormat: n,
  showControls: i,
  manageTimeEnabled: r,
  sceneAllowsRealTime: o,
  isGM: s,
  isEditingTime: l,
  editValue: c,
  localizeFn: u = w
} = {}) {
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? pT(e, { format: n }) : null) ?? ST(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", y = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", v = Xv.map((A) => ({
    minutes: A,
    label: A > 0 ? `+${A}` : `${A}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), T = u(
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
    realTimeButtonLabel: r ? o ? T : b : S,
    isGM: !!s,
    showControls: !!i,
    editHint: g,
    editLabel: y,
    editPlaceholder: m,
    timeFormat: n,
    is24Hour: h,
    isEditingTime: !!l,
    editValue: l ? c ?? "" : ""
  };
}
a(TT, "buildTimeTriggerWindowContext");
function ST(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), s = i % 60;
  return Wa({ hours: r, minutes: o, seconds: s }, t);
}
a(ST, "formatFallbackTime");
function qh({ localizeFn: e = w } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = mf(t), s = mf(n), l = `${o}|${s}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
a(qh, "getPeriodMatchData");
function ET({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, s = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? Mt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: s && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
a(ET, "getCurrentCanonicalTime");
function CT(e, { timeFormat: t, localizeFn: n = w } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = ja(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), s = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(s), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(s).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = qh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
a(CT, "getInitialTimeEditValue");
function wT(e, { localizeFn: t = w } = {}) {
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
    return LT(r, n);
  const { amLower: o, pmLower: s, periodPattern: l } = qh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return IT(c, { amLower: o, pmLower: s, fallbackError: n });
  const u = _h(i);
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
a(wT, "parseEditableTime");
function LT(e, t) {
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
a(LT, "parseCanonicalEditMatch");
function IT(e, { amLower: t, pmLower: n, fallbackError: i }) {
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
a(IT, "parsePeriodEditMatch");
function mf(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
a(mf, "escapeForRegex");
async function kT({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: s = null,
  localizeFn: l = w,
  logger: c = console,
  debug: u = $
} = {}) {
  var T, S, E, A;
  if (typeof n != "number" || !Number.isFinite(n))
    return (T = o == null ? void 0 : o.error) == null || T.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Di)
    return (S = o == null ? void 0 : o.error) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / Di) * Di + e - n;
  if (!Number.isFinite(m) || m === 0)
    return !0;
  const g = Math.floor(e / 3600), y = Math.floor(e % 3600 / 60), v = e % 60, b = Mt({
    hours: g,
    minutes: y,
    seconds: t ? v : void 0
  });
  try {
    u("Updating world time directly", {
      sceneId: i,
      targetCanonical: b ?? null,
      diff: m
    }), await r(m);
    const C = s ?? Hu(), L = Wa(
      {
        hours: g,
        minutes: y,
        seconds: t ? v : null
      },
      C
    );
    (E = o == null ? void 0 : o.info) == null || E.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (C) {
    return c.error(`${_} | Failed to set world time`, C), (A = o == null ? void 0 : o.error) == null || A.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
a(kT, "applyTargetTimeSeconds");
function AT(e, { debug: t = $ } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(_, xu);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
a(AT, "readSceneRealTimeFlag");
async function OT({
  scene: e,
  currentAllowsRealTime: t,
  manageTimeEnabled: n,
  notifications: i = ((s) => (s = globalThis.ui) == null ? void 0 : s.notifications)(),
  localizeFn: r = w,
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
    await e.setFlag(_, xu, c);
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
a(OT, "toggleSceneRealTime");
function MT({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ a(() => {
    var b, T;
    return !!((T = (b = globalThis.game) == null ? void 0 : b.user) != null && T.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ a(() => {
    var b, T;
    return (T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ a(() => {
    var b, T;
    return (T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ a((b) => {
    var T, S, E;
    return (E = (S = (T = globalThis.game) == null ? void 0 : T.time) == null ? void 0 : S.advance) == null ? void 0 : E.call(S, b);
  }, "advanceWorldTime"),
  getTimeFormat: s = Hu,
  render: l = /* @__PURE__ */ a(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ a(() => !1, "isRendered"),
  notifications: u = ((v) => (v = globalThis.ui) == null ? void 0 : v.notifications)(),
  logger: d = console,
  debug: f = $,
  localizeFn: h = w,
  readSceneRealTime: m = AT,
  toggleRealTime: g = OT,
  applyTargetSeconds: y = kT
} = {}) {
  const b = {
    isEditingTime: !1,
    editValue: "",
    commitTimeInProgress: !1,
    suppressBlurCommit: !1,
    manageTimeEnabled: !1,
    sceneAllowsRealTime: m(e)
  };
  function T() {
    return {
      isEditingTime: b.isEditingTime,
      editValue: b.editValue,
      manageTimeEnabled: b.manageTimeEnabled,
      sceneAllowsRealTime: b.sceneAllowsRealTime,
      suppressBlurCommit: b.suppressBlurCommit,
      commitTimeInProgress: b.commitTimeInProgress
    };
  }
  a(T, "getSnapshot");
  function S() {
    l({ force: !0 });
  }
  a(S, "requestRender");
  function E() {
    const A = ET({
      worldTime: i(),
      components: r()
    });
    return CT(A, {
      timeFormat: s(),
      localizeFn: h
    });
  }
  return a(E, "getInitialEditValue"), {
    getSnapshot: T,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(A) {
      var L, k;
      const C = A * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: A, seconds: C }), !n())
        return (L = u == null ? void 0 : u.warn) == null || L.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(C), !0;
      } catch (N) {
        return d.error(`${_} | Failed to advance time`, N), (k = u == null ? void 0 : u.error) == null || k.call(
          u,
          h("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        ), f("Failed to advance time from window", {
          sceneId: (e == null ? void 0 : e.id) ?? null,
          minutes: A,
          message: (N == null ? void 0 : N.message) ?? String(N)
        }), !1;
      }
    },
    enterTimeEditMode() {
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = E(), S(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, S();
    },
    async commitTimeInput(A) {
      var k;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const C = typeof A == "string" ? A.trim() : "";
      if (!C)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, S(), b.commitTimeInProgress = !1, !0;
      const L = wT(C, { localizeFn: h });
      if (L.error)
        return (k = u == null ? void 0 : u.error) == null || k.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = C, S(), b.commitTimeInProgress = !1, !1;
      try {
        const N = await y({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: s()
        });
        return N ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = C, S(), N;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(A) {
      const C = !!A;
      return b.manageTimeEnabled === C ? !1 : (b.manageTimeEnabled = C, c() && S(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const A = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = A.sceneAllowsRealTime, A.shouldRender && S(), A.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = E()), S(), !0) : !1;
    }
  };
}
a(MT, "createTimeTriggerWindowController");
function NT({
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
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), _T(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", s), { deltaButtonCount: l.length };
}
a(NT, "bindTimeTriggerWindowInteractions");
function _T(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
a(_T, "focusTimeInput");
const hf = D("time-triggers.window");
var qn, Un, la, ca, Je, xT, Uh, cc, ua, da, fa, ma, ha, jh, Wh;
const Rn = class Rn extends Re(Fe) {
  constructor(n = {}) {
    var s;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    O(this, Je);
    O(this, qn, null);
    O(this, Un, null);
    O(this, la, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && ($("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    O(this, ca, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    O(this, ua, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          M(this, Je, cc).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), M(this, Je, Uh).call(this));
    }, "#onTimeInputKeydown"));
    O(this, da, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      M(this, Je, cc).call(this, o);
    }, "#onTimeInputBlur"));
    O(this, fa, /* @__PURE__ */ a((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    O(this, ma, /* @__PURE__ */ a(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    O(this, ha, /* @__PURE__ */ a(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.controller = MT({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ a((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ a(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), I(this, qn, Pu(p(this, ha))), I(this, Un, Fh(p(this, fa)));
  }
  async _prepareContext() {
    var r, o, s;
    const n = Hu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return TT({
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
    return M(this, Je, jh).call(this), M(this, Je, Wh).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = NT({
      element: r,
      showControls: this.showControls,
      onDeltaClick: p(this, la),
      onTimeDoubleClick: p(this, ca),
      onTimeInputKeydown: p(this, ua),
      onTimeInputBlur: p(this, da),
      onRealTimeToggleClick: p(this, ma)
    });
    this.showControls && $("Binding time trigger interactions", {
      sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
qn = new WeakMap(), Un = new WeakMap(), la = new WeakMap(), ca = new WeakMap(), Je = new WeakSet(), xT = /* @__PURE__ */ a(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), Uh = /* @__PURE__ */ a(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), cc = /* @__PURE__ */ a(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), ua = new WeakMap(), da = new WeakMap(), fa = new WeakMap(), ma = new WeakMap(), ha = new WeakMap(), jh = /* @__PURE__ */ a(function() {
  if (typeof p(this, qn) == "function")
    try {
      p(this, qn).call(this);
    } catch (n) {
      hf.error("Failed to dispose time format subscription.", n);
    }
  I(this, qn, null);
}, "#disposeTimeFormatSubscription"), Wh = /* @__PURE__ */ a(function() {
  if (typeof p(this, Un) == "function")
    try {
      p(this, Un).call(this);
    } catch (n) {
      hf.error("Failed to dispose manage time subscription.", n);
    }
  I(this, Un, null);
}, "#disposeManageTimeSubscription"), a(Rn, "TimeTriggerWindow"), U(Rn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rn, Rn, "DEFAULT_OPTIONS"),
  {
    id: `${_}-time-trigger`,
    window: {
      title: w("EIDOLON.TimeTrigger.Title", "Time Trigger"),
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
let lc = Rn;
function bi(e, t = {}) {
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
a(bi, "createApplicationFactory");
const Cs = /* @__PURE__ */ new Map(), gf = /* @__PURE__ */ new Set(), Bu = D("time-triggers.actions");
function $T(e) {
  if (!(e != null && e.id))
    throw new Error(`${_} | Action definitions require an id.`);
  if (Cs.has(e.id))
    throw new Error(`${_} | Duplicate time trigger action id: ${e.id}`);
  Cs.set(e.id, {
    ...e
  }), $("Registered time trigger action", { actionId: e.id });
}
a($T, "registerAction");
function Ro(e) {
  return Cs.get(e) ?? null;
}
a(Ro, "getAction");
function DT(e) {
  const t = Ro(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
a(DT, "getActionLabel");
function PT() {
  return Array.from(Cs.values());
}
a(PT, "listActions");
async function Vh(e, t) {
  var i, r;
  const n = Ro(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = w(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Bu.warn("Unknown time trigger action.", { trigger: t }), $("Encountered unknown time trigger action", {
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
a(Vh, "executeTriggerAction");
function FT(e) {
  const t = Ro(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Ot, localize: w }) ?? [];
}
a(FT, "buildActionSummaryParts");
function RT(e) {
  const t = Ro(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Ot, localize: w }) ?? "";
}
a(RT, "buildActionFormSection");
function HT(e, t) {
  const n = Ro(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
a(HT, "applyActionFormData");
function BT(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (gf.has(i)) return;
  gf.add(i);
  const r = w(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), Bu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(BT, "warnMissingTriggerData");
async function qT({ scene: e, trigger: t }) {
  var o, s, l, c, u;
  const n = (l = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : l.call(s);
  if (!n) {
    BT(e, t, "missing-audio-path");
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
    Bu.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
      c,
      w(
        "EIDOLON.TimeTrigger.AudioHelperUnavailable",
        "Unable to play audio for a time trigger because the Foundry audio helper is unavailable."
      )
    );
    return;
  }
  await r;
}
a(qT, "executePlaySoundAction");
$T({
  id: Es,
  label: /* @__PURE__ */ a(() => w("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: qT,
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
const UT = D("time-triggers.storage");
function hr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, Mh);
  if (!t) return [];
  const n = Pe(t), i = Array.isArray(n) ? n : [];
  return $("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
a(hr, "getTimeTriggers");
async function Gh(e, t) {
  e != null && e.setFlag && ($("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(_, Mh, t));
}
a(Gh, "setTimeTriggers");
function jT(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, rs);
  if (!t) return {};
  const n = Pe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, s] of Object.entries(n))
    typeof s == "number" && Number.isFinite(s) && (i[o] = s);
  return $("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
a(jT, "getTimeTriggerHistory");
async function Cl(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, _, rs)) ?? {}, r = {};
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
    s.length && typeof e.unsetFlag == "function" && await e.unsetFlag(_, rs), o.length && await e.setFlag(_, rs, n);
  } catch (h) {
    UT.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      w(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
a(Cl, "updateTimeTriggerHistory");
function WT({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = _h
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, s = VT(e), l = [], c = [];
  let u = GT(o, s, l);
  if (i <= n)
    return u = zT({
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
  const d = YT({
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
a(WT, "createTimeTriggerEvaluationPlan");
function VT(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
a(VT, "collectValidTriggerIds");
function GT(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
a(GT, "pruneDeletedTriggerHistory");
function zT({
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
a(zT, "handleWorldTimeRewind");
function YT({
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
a(YT, "collectTriggersToFire");
const pf = /* @__PURE__ */ new Set(), zh = D("time-triggers.evaluator");
async function KT(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    $("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    $("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(_, Ss)) {
    $("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = hr(e);
  if (!o.length) {
    $("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const s = jT(e);
  fr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = WT({
      triggers: o,
      history: s,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (XT(u.diagnostics), QT(e, u.invalidTriggers), u.mode === "rewind") {
      $("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && ($("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await Cl(e, u.history));
      return;
    }
    if ($("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await Cl(e, u.history), $("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await JT({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), $("Persisting trigger history updates", { sceneId: e.id }), await Cl(e, u.history);
  } finally {
    mr();
  }
}
a(KT, "evaluateSceneTimeTriggers");
async function JT({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, s;
  for (const l of t)
    try {
      $("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await Vh(e, l.trigger);
    } catch (c) {
      zh.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || s.call(
        o,
        w(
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
a(JT, "executeQueuedTimeTriggers");
function XT(e) {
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
a(XT, "logEvaluationPlanDiagnostics");
function QT(e, t) {
  for (const n of t ?? [])
    ZT(e, n);
}
a(QT, "warnInvalidTriggerTimes");
function ZT(e, t) {
  var r, o, s;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (pf.has(n)) return;
  pf.add(n);
  const i = w(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || s.call(o, i), zh.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(ZT, "warnInvalidTriggerTime");
const eS = D("time-triggers.manager");
var ge, _e, jn, ga, Yh;
const Vd = class Vd {
  constructor({ windowFactory: t } = {}) {
    O(this, ga);
    O(this, ge, null);
    O(this, _e, null);
    O(this, jn);
    const n = bi(lc);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? I(this, jn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : I(this, jn, t) : I(this, jn, /* @__PURE__ */ a((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    $("TimeTriggerManager#onReady", { worldTime: t }), t !== null && I(this, _e, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? wr();
    $("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = wr();
    $("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    $("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!p(this, ge)
    }), p(this, ge) && p(this, ge).render();
    const i = wr(), r = M(this, ga, Yh).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(_, Ss), r = !!t.getFlag(_, Zl), o = !!t.getFlag(_, ec);
    if ($("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, ge) && ($("Closing time trigger window", { reason: "not-visible" }), p(this, ge).close({ force: !0 }), I(this, ge, null));
      return;
    }
    const l = !!n;
    if (p(this, ge) && ((u = p(this, ge).scene) == null ? void 0 : u.id) === t.id) {
      $("Refreshing existing time trigger window", { sceneId: t.id }), p(this, ge).showControls = l, p(this, ge).render();
      return;
    }
    p(this, ge) && ($("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, ge).scene) == null ? void 0 : d.id) ?? null
    }), p(this, ge).close({ force: !0 })), I(this, ge, p(this, jn).call(this, t, { showControls: l })), $("Rendering new time trigger window", { sceneId: t.id }), p(this, ge).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? wr();
    if (!r) {
      $("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && I(this, _e, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, l = s !== null ? s : typeof p(this, _e) == "number" && Number.isFinite(p(this, _e)) ? p(this, _e) : o;
    fr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await KT(r, l, o);
    } catch (u) {
      eS.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), $("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      I(this, _e, o), mr();
    }
  }
};
ge = new WeakMap(), _e = new WeakMap(), jn = new WeakMap(), ga = new WeakSet(), Yh = /* @__PURE__ */ a(function(t, n) {
  return typeof p(this, _e) == "number" && Number.isFinite(p(this, _e)) ? ($("Resolved previous world time from cache", {
    previousWorldTime: p(this, _e)
  }), p(this, _e)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? ($("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), a(Vd, "TimeTriggerManager");
let uc = Vd;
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
function zo(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
a(zo, "canControlTime");
function dc(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
a(dc, "isCombatDocumentActive");
function yf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
a(yf, "hasCombatStarted");
function bf(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (dc(r, e) && yf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && dc(n, e) && yf(n));
}
a(bf, "isCombatRunning");
function tS(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
a(tS, "hydrateRoundTracking");
function nS({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, s = n.get(e.id), l = s ? Math.max(s, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
a(nS, "resolveCombatRoundChange");
function Kh() {
  const e = wr();
  return ve(e) ? e : null;
}
a(Kh, "getActiveSceneDocument");
function iS(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(_, xu);
  } catch (t) {
    return $("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
a(iS, "isSceneRealTimeAllowed");
function rS(e) {
  const t = ve(e) ? e : Kh();
  return {
    scene: t,
    allows: iS(t)
  };
}
a(rS, "resolveSceneAutomationState");
var qt, Wn, yt, Bi, Vn, V, pa, Jh;
const Gd = class Gd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ a(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: s = oS,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ a(() => {
      var T, S;
      const b = (S = (T = globalThis.game) == null ? void 0 : T.time) == null ? void 0 : S.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ a(() => {
      var b, T;
      return ((T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((y) => (y = globalThis.setInterval) == null ? void 0 : y.bind(globalThis))(),
    clearIntervalFn: f = ((v) => (v = globalThis.clearInterval) == null ? void 0 : v.bind(globalThis))(),
    debug: h = $,
    logger: m = console,
    moduleId: g = _
  }) {
    O(this, pa);
    O(this, qt, null);
    O(this, Wn, null);
    O(this, yt, 0);
    O(this, Bi, null);
    O(this, Vn, !1);
    O(this, V);
    I(this, V, {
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
    return p(this, qt) !== null;
  }
  start() {
    p(this, qt) === null && typeof p(this, V).setIntervalFn == "function" && (I(this, Wn, p(this, V).getTimestamp()), I(this, qt, p(this, V).setIntervalFn(() => this.tick(), 1e3)), p(this, V).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    p(this, qt) !== null && ((n = (t = p(this, V)).clearIntervalFn) == null || n.call(t, p(this, qt)), I(this, qt, null), p(this, V).debug("GameTimeAutomation | Stopped real-time ticker")), I(this, Wn, null), I(this, yt, 0), I(this, Vn, !1);
  }
  tick() {
    if (!p(this, V).isEnabled() || !p(this, V).isSceneAllowed() || !p(this, V).canControlTime()) {
      this.stop();
      return;
    }
    const t = p(this, V).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = p(this, Wn) ?? t, i = (t - n) / 1e3;
    if (I(this, Wn, t), !Number.isFinite(i) || i <= 0) return;
    const r = p(this, V).getPaused(), o = p(this, V).isCombatRunning();
    if (r || o) {
      p(this, Vn) || p(this, V).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), I(this, Vn, !0), I(this, yt, 0);
      return;
    }
    I(this, Vn, !1), p(this, V).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!p(this, V).isEnabled() || !p(this, V).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (I(this, yt, p(this, yt) + n), !p(this, Bi) && I(this, Bi, M(this, pa, Jh).call(this)));
  }
};
qt = new WeakMap(), Wn = new WeakMap(), yt = new WeakMap(), Bi = new WeakMap(), Vn = new WeakMap(), V = new WeakMap(), pa = new WeakSet(), Jh = /* @__PURE__ */ a(async function() {
  var t, n, i, r;
  for (; p(this, yt) > 0; ) {
    if (!p(this, V).isEnabled() || !p(this, V).isSceneAllowed() || p(this, V).getPaused() || !p(this, V).canControlTime() || p(this, V).isCombatRunning()) {
      I(this, yt, 0);
      break;
    }
    const o = p(this, yt);
    I(this, yt, 0);
    try {
      const s = p(this, V).advanceTime ?? p(this, V).getAdvanceTime();
      if (typeof s == "function")
        p(this, V).debug("GameTimeAutomation | Advancing world time", { delta: o }), await s(o), p(this, V).debug("GameTimeAutomation | World time advanced", {
          worldTime: p(this, V).getWorldTime()
        });
      else {
        (n = (t = p(this, V).logger).warn) == null || n.call(
          t,
          `${p(this, V).moduleId} | game.time.advance is unavailable; cannot manage world time.`
        );
        break;
      }
    } catch (s) {
      (r = (i = p(this, V).logger).error) == null || r.call(i, `${p(this, V).moduleId} | Failed to advance world time`, s);
      break;
    }
  }
  I(this, Bi, null);
}, "#flushQueue"), a(Gd, "RealTimeAdvanceController");
let fc = Gd;
function oS() {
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
a(oS, "defaultTimestamp");
var Ut, eo, bt, ya, ba, to, no, rn, Gn, fe, hc, pt, va, Ta, Sa, Ea, Ca, wa, ss, La, Ia;
const zd = class zd {
  constructor() {
    O(this, fe);
    O(this, Ut, !1);
    O(this, eo, Do);
    O(this, bt, /* @__PURE__ */ new Map());
    O(this, ya, null);
    O(this, ba, null);
    O(this, to, !1);
    O(this, no, !1);
    O(this, rn, !1);
    O(this, Gn, null);
    O(this, va, /* @__PURE__ */ a((t, n = {}) => {
      $("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), M(this, fe, pt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    O(this, Ta, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).set(t.id, Math.max(t.round ?? 0, 1)), $("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, fe, pt).call(this));
    }, "#handleCombatStart"));
    O(this, Sa, /* @__PURE__ */ a((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = nS({
        combat: t,
        round: n,
        processedRounds: p(this, bt),
        secondsPerRound: p(this, eo)
      });
      $("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: p(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && p(this, Ut) && p(this, rn) && !(game != null && game.paused) && zo() && dc(t) && o > 0 && ($("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), p(this, Gn).queue(o)), p(this, bt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, Ea, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), $("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatEnd"));
    O(this, Ca, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), $("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatDelete"));
    O(this, wa, /* @__PURE__ */ a((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, bt).set(t.id, i), $("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && M(this, fe, pt).call(this);
      }
    }, "#handleCombatUpdate"));
    O(this, La, /* @__PURE__ */ a((t) => {
      M(this, fe, ss).call(this, t == null ? void 0 : t.scene), M(this, fe, pt).call(this);
    }, "#handleCanvasReady"));
    O(this, Ia, /* @__PURE__ */ a((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = Kh();
      if (!n || n.id !== t.id) return;
      M(this, fe, ss).call(this, t) && M(this, fe, pt).call(this);
    }, "#handleSceneUpdate"));
    I(this, Gn, new fc({
      isEnabled: /* @__PURE__ */ a(() => p(this, Ut), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ a(() => p(this, rn), "isSceneAllowed"),
      canControlTime: zo,
      isCombatRunning: bf
    }));
  }
  registerHooks() {
    p(this, to) || (I(this, to, !0), Hooks.on("pauseGame", p(this, va)), Hooks.on("combatStart", p(this, Ta)), Hooks.on("combatRound", p(this, Sa)), Hooks.on("combatEnd", p(this, Ea)), Hooks.on("deleteCombat", p(this, Ca)), Hooks.on("updateCombat", p(this, wa)), Hooks.on("canvasReady", p(this, La)), Hooks.on("updateScene", p(this, Ia)));
  }
  initialize() {
    p(this, no) || (I(this, no, !0), I(this, ya, Fh((t) => {
      const n = !!t, i = n !== p(this, Ut);
      I(this, Ut, n), $("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, fe, hc).call(this), M(this, fe, pt).call(this);
    })), I(this, ba, fT((t) => {
      I(this, eo, t), $("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, fe, hc).call(this), M(this, fe, ss).call(this), M(this, fe, pt).call(this));
  }
};
Ut = new WeakMap(), eo = new WeakMap(), bt = new WeakMap(), ya = new WeakMap(), ba = new WeakMap(), to = new WeakMap(), no = new WeakMap(), rn = new WeakMap(), Gn = new WeakMap(), fe = new WeakSet(), hc = /* @__PURE__ */ a(function() {
  tS(p(this, bt));
}, "#hydrateRoundTracking"), pt = /* @__PURE__ */ a(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, Ut), r = p(this, rn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: zo(),
    combatRunning: bf(),
    overrideApplied: typeof t == "boolean"
  };
  if ($("GameTimeAutomation | Sync running state", s), !o || !zo()) {
    p(this, Gn).stop();
    return;
  }
  p(this, Gn).start();
}, "#syncRunningState"), va = new WeakMap(), Ta = new WeakMap(), Sa = new WeakMap(), Ea = new WeakMap(), Ca = new WeakMap(), wa = new WeakMap(), ss = /* @__PURE__ */ a(function(t) {
  const { scene: n, allows: i } = rS(t), r = p(this, rn);
  return I(this, rn, i), r !== i ? ($("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), La = new WeakMap(), Ia = new WeakMap(), a(zd, "GameTimeAutomation");
let mc = zd;
function sS({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ a(() => "", "buildActionSection"),
  getTimeValues: i = Bh,
  getPeriods: r = gT,
  localizeFn: o = w
} = {}) {
  const s = e ?? { action: Es, data: {} }, l = s.action ?? Es, c = i(s.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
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
    actions: aS(t, l),
    actionSections: lS(t, s, l, n),
    allowReplayOnRewind: !!s.allowReplayOnRewind,
    labels: cS(o)
  };
}
a(sS, "buildTriggerFormContext");
function aS(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
a(aS, "buildActionOptions");
function lS(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, s = i(o);
    return s ? {
      id: r.id,
      visible: r.id === n,
      content: s
    } : null;
  }).filter(Boolean);
}
a(lS, "buildActionSections");
function cS(e) {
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
a(cS, "buildTriggerFormLabels");
async function uS({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = hr,
  setTriggers: s = Gh,
  generateId: l = oT,
  applyActionData: c = /* @__PURE__ */ a(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = w,
  logger: f = console,
  debug: h = $
} = {}) {
  var v;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? Es,
    allowReplayOnRewind: !!(i != null && i.allowReplayOnRewind),
    data: {}
  };
  h("Persisting trigger from form", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    triggerId: g.id,
    existingIndex: n
  }), c(g, i ?? {});
  const y = o(e);
  n !== null && y[n] ? y[n] = g : y.push(g);
  try {
    await s(e, y), h("Trigger list saved", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      triggerCount: y.length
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
      r(y);
    } catch (b) {
      f.error(`${_} | Trigger onSave callback failed`, b), h("Trigger onSave callback failed", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    }
  return {
    trigger: g,
    triggers: y
  };
}
a(uS, "persistTriggerFormData");
function dS({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = Bh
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
    period: fS(h, n, r)
  };
}
a(dS, "resolveRestoredTimeInputs");
function fS(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
a(fS, "resolvePeriodValue");
function mS(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = pS(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: bS(t)
  };
}
a(mS, "captureTriggerFormState");
function hS(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  vS(e, i), TS(e, r, { syncTimeInputValue: n });
}
a(hS, "restoreTriggerFormState");
function gS(e, { debug: t = /* @__PURE__ */ a(() => {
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
    const { canonical: m, error: g } = yT(
      {
        hour: l.value,
        minute: c.value,
        period: (u == null ? void 0 : u.value) ?? null,
        time: s.value
      },
      o
    );
    s.value = m ?? "";
    const y = g ?? "";
    s.setCustomValidity(y), d.forEach((v) => {
      v.setCustomValidity(y);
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
a(gS, "setupTriggerTimeInput");
function pS(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || yS(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
a(pS, "captureControlState");
function yS(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
a(yS, "isTimeControl");
function bS(e) {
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
a(bS, "captureTimeState");
function vS(e, t) {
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
a(vS, "restoreFieldValues");
function TS(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), s = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = dS({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), s instanceof HTMLInputElement && (s.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
a(TS, "restoreTimeInputs");
function SS({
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
    }), vf(l.value, c));
  }), vf(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((s) => {
    s.addEventListener("click", (l) => {
      ES(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
a(SS, "bindTriggerActionControls");
function vf(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
a(vf, "updateTriggerActionSections");
function ES(e, {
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
a(ES, "onTriggerFilePickerClick");
const CS = D("time-triggers.trigger-form");
var vh, on, jt, zn, Wt, ka, Nt, Xh, Qh, Aa, Zh, eg;
const Pt = class Pt extends Re(Fe) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, Nt);
    O(this, on, null);
    O(this, jt, null);
    O(this, zn, null);
    O(this, Wt, null);
    O(this, ka, /* @__PURE__ */ a(() => {
      (this.rendered ?? this.isRendered ?? !1) && (I(this, Wt, mS(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, Aa, /* @__PURE__ */ a(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && ($("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Nt, Zh).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, I(this, zn, Pu(p(this, ka)));
  }
  async _prepareContext() {
    var n, i;
    fr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return sS({
        trigger: this.trigger,
        actions: PT(),
        buildActionSection: RT
      });
    } finally {
      mr();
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
    s && (M(this, Nt, Qh).call(this, s), M(this, Nt, Xh).call(this, s), s.addEventListener("submit", p(this, Aa)), SS({
      form: s,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: $
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, on)) == null || i.call(this), I(this, on, null), I(this, jt, null), I(this, Wt, null), typeof p(this, zn) == "function")
      try {
        p(this, zn).call(this);
      } catch (r) {
        CS.error("Failed to dispose trigger form time format subscription.", r);
      }
    return I(this, zn, null), super.close(n);
  }
};
on = new WeakMap(), jt = new WeakMap(), zn = new WeakMap(), Wt = new WeakMap(), ka = new WeakMap(), Nt = new WeakSet(), Xh = /* @__PURE__ */ a(function(n) {
  if (!p(this, Wt)) return;
  if (!(n instanceof HTMLFormElement)) {
    I(this, Wt, null);
    return;
  }
  const i = p(this, Wt);
  I(this, Wt, null), hS(n, i, {
    syncTimeInputValue: p(this, jt)
  });
}, "#restorePendingFormState"), Qh = /* @__PURE__ */ a(function(n) {
  var r, o, s;
  (r = p(this, on)) == null || r.call(this), I(this, on, null), I(this, jt, null);
  const i = gS(n, {
    debug: $,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
  });
  I(this, on, i.cleanup), I(this, jt, i.sync);
}, "#setupTimeInput"), Aa = new WeakMap(), Zh = /* @__PURE__ */ a(async function(n) {
  var o, s, l, c, u;
  if (typeof p(this, jt) == "function" && p(this, jt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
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
  }), await M(this, Nt, eg).call(this, r), await this.close();
}, "#handleSubmit"), eg = /* @__PURE__ */ a(async function(n) {
  await uS({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: HT
  });
}, "#persistTrigger"), a(Pt, "TriggerFormApplication"), U(Pt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Pt, Pt, "DEFAULT_OPTIONS"),
  {
    id: `${_}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((vh = te(Pt, Pt, "DEFAULT_OPTIONS")) == null ? void 0 : vh.classes) ?? [], "standard-form", "themed"])
    ),
    window: {
      title: w("EIDOLON.TimeTrigger.TriggerFormTitle", "Configure Time Trigger"),
      resizable: !1
    },
    position: {
      width: 400,
      height: "auto"
    }
  },
  { inplace: !1 }
)), U(Pt, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger-form.html`
  }
});
let gc = Pt;
function wS({
  scene: e,
  triggers: t = [],
  formatTime: n = Hh,
  getActionLabel: i = /* @__PURE__ */ a((s) => s, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ a(() => [], "buildActionSummaryParts"),
  localizeFn: o = w
} = {}) {
  var m, g, y;
  const s = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((v, b) => {
    const E = (v.time ? n(v.time) : "") || v.time || "" || f, A = i(v.action), C = [
      `${u} ${E}`,
      `${d} ${A}`,
      ...r(v)
    ];
    return {
      index: b,
      summaryParts: C,
      tooltips: {
        triggerNow: s,
        edit: l,
        delete: c
      }
    };
  });
  return {
    flags: {
      active: `flags.${_}.${Ss}`,
      hideWindow: `flags.${_}.${Zl}`,
      showPlayerWindow: `flags.${_}.${ec}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, _, Ss)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, _, Zl)),
      showPlayerWindow: !!((y = e == null ? void 0 : e.getFlag) != null && y.call(e, _, ec))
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
a(wS, "buildTimeTriggerSceneTabContext");
async function LS({
  scene: e,
  index: t,
  getTriggers: n = hr,
  setTriggers: i = Gh,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = w,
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
a(LS, "deleteSceneTimeTrigger");
async function IS({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = hr,
  executeAction: r = /* @__PURE__ */ a(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: s = w,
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
  } catch (y) {
    return l.error(`${_} | Failed to execute time trigger manually`, y), (g = o == null ? void 0 : o.error) == null || g.call(
      o,
      s(
        "EIDOLON.TimeTrigger.TriggerNowError",
        "Failed to execute the selected time trigger."
      )
    ), c("Manual trigger execution failed", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      triggerId: f.id,
      index: t,
      message: (y == null ? void 0 : y.message) ?? String(y)
    }), { success: !1, trigger: f, error: y };
  }
}
a(IS, "fireSceneTimeTrigger");
function he(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
a(he, "asHTMLElement");
function Va(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
a(Va, "isAppV2");
function qu(e, t, n, i = {}) {
  if (Va(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((s) => s._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      kS(e, t);
    }
  }
}
a(qu, "setActiveTab");
function kS(e, t) {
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
a(kS, "_manualTabActivation");
function ke(e) {
  var t, n, i, r;
  return typeof e != "string" ? "" : typeof ((n = (t = globalThis.foundry) == null ? void 0 : t.utils) == null ? void 0 : n.escapeHTML) == "function" ? globalThis.foundry.utils.escapeHTML(e) : typeof ((r = (i = globalThis.Handlebars) == null ? void 0 : i.Utils) == null ? void 0 : r.escapeExpression) == "function" ? globalThis.Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
a(ke, "escapeHTML");
function pc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
a(pc, "sharedPathDepth");
function tg(e) {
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
a(tg, "readFormData");
const Tf = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function AS({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ a(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Va({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const s = o[Tf] ?? /* @__PURE__ */ new Set();
  if (s.has(e)) return;
  s.add(e), o[Tf] = s;
  const l = (g = o.TABS) == null ? void 0 : g.sheet;
  if (l && Array.isArray(l.tabs) && !l.tabs.some((y) => y.id === e)) {
    const y = i({ app: null, scene: null }) ?? e;
    l.tabs.push({
      id: e,
      icon: t,
      label: y
    });
  }
  o.PARTS && !o.PARTS[e] && (o.PARTS[e] = {
    template: `modules/${n}/templates/scene-config-tab-mount.hbs`,
    scrollable: [`.tab[data-tab="${e}"]`]
  }), r("Patched v13 SceneConfig TABS/PARTS", { tabId: e });
}
a(AS, "patchV13SceneConfigTabs");
function ng(e, t, { tabIcon: n, v2: i }) {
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
a(ng, "setSceneConfigButtonContent");
function ig(e, t, n) {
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
a(ig, "invokeSceneConfigTabCleanup");
function rg({ tab: e, tabButton: t }) {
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
a(rg, "createSceneConfigTabVisibilityController");
function og({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: s
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  ig(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: s.ensureTabVisible,
    scheduleEnsureTabVisible: s.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && OS(e, r, f), c == null || c(d);
}
a(og, "renderSceneConfigTabContent");
function OS(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
a(OS, "registerSceneConfigTabCleanup");
function sg(e) {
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
a(sg, "findFooterElement");
function MS(e, t) {
  var l, c, u, d, f, h, m, g, y, v, b, T, S, E, A;
  const i = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ].map((C) => t.querySelector(C)).find((C) => C instanceof HTMLElement), o = [
    (l = t.querySelector(".tab[data-tab]")) == null ? void 0 : l.parentElement,
    t.querySelector(".sheet-body"),
    (u = (c = i == null ? void 0 : i.parentElement) == null ? void 0 : c.querySelector) == null ? void 0 : u.call(c, ":scope > .sheet-body"),
    i == null ? void 0 : i.parentElement
  ].find((C) => C instanceof HTMLElement), s = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((v = (y = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : y.dataset) == null ? void 0 : v.group) ?? ((S = (T = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : T.dataset) == null ? void 0 : S.group) ?? ((A = (E = e._tabs) == null ? void 0 : E[0]) == null ? void 0 : A._group) ?? null;
  return { nav: i, body: o, groupName: s };
}
a(MS, "resolveSceneConfigV1Mount");
function NS({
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
  return ng(d, s, {
    tabIcon: r,
    v2: u
  }), d;
}
a(NS, "ensureSceneConfigV1Button");
function _S({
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
    const u = sg(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), s("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
a(_S, "ensureSceneConfigV1Panel");
function xS({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
a(xS, "syncSceneConfigV1InitialState");
function $S({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, qu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const s = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(s) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(s, "true"));
}
a($S, "bindSceneConfigV1TabActivation");
function DS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Va(e) ? PS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : ag({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
a(DS, "renderSceneConfigTab");
function ag({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var A;
  const {
    tabId: o,
    tabIcon: s,
    renderLabel: l,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = MS(e, t), { nav: g, body: y, groupName: v } = m;
  if (!g || !y) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!y
    });
    return;
  }
  const b = NS({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: s,
    groupName: v,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Va(e)
  }), { tab: T, isNewTab: S } = _S({
    app: e,
    body: y,
    scene: n,
    tabId: o,
    groupName: v,
    onTabCreate: d,
    log: h
  });
  xS({ app: e, nav: g, body: y, tabId: o, tabButton: b, tab: T });
  const E = rg({ tab: T, tabButton: b });
  $S({ app: e, nav: g, tabId: o, tabButton: b, groupName: v, visibility: E }), og({
    app: e,
    scene: n,
    tab: T,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: E
  }), S && ((A = e.setPosition) == null || A.call(e, { height: "auto" }));
}
a(ag, "renderSceneConfigTabV1");
function PS({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: s, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), ag({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  ng(d, s({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = rg({ tab: u, tabButton: d });
  og({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
a(PS, "renderSceneConfigTabV2");
function Uu(e = {}) {
  const t = FS(e), {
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
    var S, E;
    const T = s(v);
    if (!l(v, T)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((S = v == null ? void 0 : v.constructor) == null ? void 0 : S.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (T == null ? void 0 : T.id) ?? null,
      constructor: ((E = v == null ? void 0 : v.constructor) == null ? void 0 : E.name) ?? null
    });
    try {
      const A = he(b) ?? he(v.element);
      if (!A) {
        u("Missing root element", { tabId: n });
        return;
      }
      DS({ app: v, root: A, scene: T, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  a(h, "handleRender");
  function m(v) {
    ig(v, c, u);
  }
  a(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      AS({
        tabId: n,
        tabIcon: r,
        moduleId: i,
        renderLabel: o,
        log: u
      });
    }), Hooks.on("renderSceneConfig", h), Hooks.on("closeSceneConfig", m), () => y();
  }
  a(g, "register");
  function y() {
    Hooks.off("renderSceneConfig", h), Hooks.off("closeSceneConfig", m);
  }
  return a(y, "unregister"), { register: g, unregister: y };
}
a(Uu, "createSceneConfigTabFactory");
function FS(e = {}) {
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
    ...RS({ logger: d, debugNamespace: s })
  };
}
a(FS, "normalizeSceneConfigTabOptions");
function RS({ logger: e, debugNamespace: t }) {
  const n = D(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
a(RS, "normalizeSceneConfigLogger");
const HS = bi(gc), BS = `modules/${_}/templates/time-trigger-scene-tab.html`, ws = D("time-triggers.scene-config-tab"), qS = Uu({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: Ae,
  isApplicable: VS,
  renderContent: /* @__PURE__ */ a(({ app: e, scene: t, tab: n }) => jS(e, n, t), "renderContent"),
  logger: {
    log: $,
    group: fr,
    groupEnd: mr
  }
});
function US() {
  return $("Registering SceneConfig render hook"), qS.register();
}
a(US, "registerSceneConfigHook");
function jS(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  Ls(e, t, i);
  const r = Pu(() => {
    Ls(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        ws.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
a(jS, "renderTimeTriggerTab");
async function Ls(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  fr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = w(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, $("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const s = hr(i);
    $("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: s.length
    });
    const l = w(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = wS({
      scene: i,
      triggers: s,
      formatTime: Hh,
      getActionLabel: DT,
      buildActionSummaryParts: FT
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      ws.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(BS, c);
    } catch (f) {
      ws.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, WS(e, t, i);
  } finally {
    mr();
  }
}
a(Ls, "renderTimeTriggersTabContent");
function WS(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    $("Add trigger button clicked", { sceneId: i.id }), Sf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const c = hr(i)[s];
      c && ($("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: s }), Sf(e, { trigger: c, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const s = Number(o.dataset.index);
      (await LS({ scene: i, index: s })).changed && await Ls(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const s = Number(o.dataset.index);
      await IS({
        scene: i,
        index: s,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: Vh
      });
    });
  });
}
a(WS, "bindTimeTriggerTabEvents");
function Sf(e, t = {}) {
  var s;
  const n = t.scene ?? null, i = n && ve(n) ? n : Ae(e);
  if (!ve(i)) {
    ws.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  $("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((s = t.trigger) == null ? void 0 : s.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), HS({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ a(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && Ls(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
a(Sf, "openTriggerForm");
function VS(e, t) {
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
a(VS, "isRecognizedSceneConfig");
const Yo = new uc(), Ef = new mc(), GS = le("time-triggers", {
  logger: { debug: $ }
});
function zS() {
  return GS.run(() => {
    $("Registering time trigger hooks"), Hooks.once("init", () => {
      aT(), mT(), $("Time trigger settings registered during init");
    }), US(), $("Scene config hook registered"), Ef.registerHooks(), $("Time automation hooks registered"), Hooks.once("ready", () => {
      hT(), $("Ready hook fired"), Yo.onReady(), Ef.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      $("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), Yo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      $("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), Yo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      $("updateWorldTime hook received", { worldTime: e, diff: t }), Yo.onUpdateWorldTime(e, t);
    });
  });
}
a(zS, "registerTimeTriggerHooks");
zS();
const Ye = _, lg = "criteria", Is = "state", YS = "criteriaVersion", KS = 1, cg = "enableCriteriaSurfaces";
let Cf = !1;
const ug = D("scene-criteria.settings");
function JS() {
  var e;
  if (!Cf) {
    if (Cf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      ug.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(Ye, cg, {
      name: w("EIDOLON.SceneCriteria.EnableSurfacesSettingName", "Enable Criteria Editor Surfaces"),
      hint: w(
        "EIDOLON.SceneCriteria.EnableSurfacesSettingHint",
        "Show criteria authoring surfaces (Scene > Criteria tab and tile/light/wall editor controls). The Criteria Switcher remains available."
      ),
      scope: "world",
      config: !0,
      type: Boolean,
      default: !0,
      onChange: /* @__PURE__ */ a(() => {
        XS();
      }, "onChange")
    });
  }
}
a(JS, "registerSceneCriteriaSettings");
function Ho() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Ye, cg);
  } catch (t) {
    ug.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
a(Ho, "getCriteriaSurfacesEnabled");
function XS() {
  var o, s, l, c, u;
  const e = w("EIDOLON.SceneCriteria.ReloadPromptTitle", "Reload Required"), t = `<p>${w(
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
    w(
      "EIDOLON.SceneCriteria.ReloadNotice",
      "Please reload the world to apply criteria editor surface changes."
    )
  );
}
a(XS, "promptReloadForCriteriaSurfaces");
const ks = "Standard", QS = D("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ye, lg);
  return t ? dg(t) : [];
}
a(Oe, "getSceneCriteria");
async function Ga(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = dg(t), r = za(
    Pe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, Ye, Is)) ?? {}),
    i
  );
  await e.update({
    [`flags.${Ye}.${lg}`]: i,
    [`flags.${Ye}.${YS}`]: KS,
    [`flags.${Ye}.${Is}`]: r
  }, n);
}
a(Ga, "setSceneCriteria");
function Bo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Pe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Ye, Is)) ?? {});
  return za(i, n);
}
a(Bo, "getSceneCriteriaState");
async function ZS(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = za(t, i);
  await e.setFlag(Ye, Is, r);
}
a(ZS, "setSceneCriteriaState");
function ju(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = mg(yc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: hg(),
    key: n,
    label: t,
    values: [ks],
    default: ks,
    order: 0
  };
}
a(ju, "createSceneCriterion");
function dg(e) {
  const t = Array.isArray(e) ? Pe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Wu(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
a(dg, "sanitizeCriteria$1");
function Wu(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : hg(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? yc(e.key) : yc(o || `criterion-${Number(t) + 1}`), l = mg(s, n), c = eE(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? ks), c.includes(u) || c.unshift(u);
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
a(Wu, "sanitizeCriterion");
function za(e, t = []) {
  const n = e && typeof e == "object" ? Pe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
a(za, "sanitizeSceneCriteriaState");
function fg(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
a(fg, "getSceneCriteriaCategories");
function eE(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(ks), n;
}
a(eE, "sanitizeCriterionValues");
function yc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(yc, "slugifyCriterionKey$1");
function mg(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
a(mg, "ensureUniqueCriterionKey");
function hg() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
a(hg, "generateCriterionId");
function gg(e) {
  var t, n;
  QS.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    w(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
a(gg, "notifyPersistError");
function tE(e) {
  const t = Wu(e, 0, /* @__PURE__ */ new Set()) ?? ju(w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
a(tE, "createCategoryEditorState");
function nE({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: oE(t),
    keyIsCustom: n
  };
}
a(nE, "buildCategoryEditorContext");
function iE(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = pg(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return Wu(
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
a(iE, "readCategoryEditorStateFromForm");
function pg(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
a(pg, "readCriterionValuesFromForm");
function Lr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(Lr, "slugifyCriterionKey");
function rE(e) {
  return (e == null ? void 0 : e.key) !== Lr(e == null ? void 0 : e.label);
}
a(rE, "isCustomCriterionKey");
function oE(e) {
  return {
    label: w("EIDOLON.SceneCriteria.CategoryNameLabel", "Criterion Label"),
    key: w("EIDOLON.SceneCriteria.CriteriaKey", "Key"),
    values: w("EIDOLON.SceneCriteria.ValuesLabel", "Allowed Values"),
    default: w("EIDOLON.SceneCriteria.DefaultValue", "Default Value"),
    empty: w(
      "EIDOLON.SceneCriteria.ValueListEmpty",
      "No values have been added to this criterion."
    ),
    addValue: w("EIDOLON.SceneCriteria.AddValue", "Add Value"),
    removeValue: w("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"),
    valuePlaceholder: w("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value"),
    resetAutoKey: w("EIDOLON.SceneCriteria.ResetAutoKey", "Reset to Auto"),
    save: e ? w("EIDOLON.SceneCriteria.CreateCategory", "Add Criterion") : w("EIDOLON.SceneCriteria.SaveCategory", "Save Criterion"),
    cancel: w("EIDOLON.SceneCriteria.CancelEdit", "Cancel")
  };
}
a(oE, "buildCategoryEditorLabels");
function sE(e, {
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
  e.addEventListener("submit", n), (d = e.querySelector('[data-action="add-value"]')) == null || d.addEventListener("click", i), (f = e.querySelector('input[name="criterionLabel"]')) == null || f.addEventListener("input", r), (h = e.querySelector('input[name="criterionKey"]')) == null || h.addEventListener("input", o), (m = e.querySelector('[data-action="reset-auto-key"]')) == null || m.addEventListener("click", s), e.querySelectorAll('[data-action="remove-value"]').forEach((y) => {
    y.addEventListener("click", l);
  }), e.querySelectorAll('input[name="criterionValues"]').forEach((y) => {
    y.addEventListener("input", c);
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), bc(e, t), As(e);
}
a(sE, "bindCategoryEditorForm");
function aE(e, { onRemoveValue: t, onValuesChanged: n }) {
  var l, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (l = i.querySelector(".scene-criterion-editor__empty")) == null || l.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = Ot(w("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), s = Ot(w("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${s}" title="${s}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), As(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
a(aE, "appendCriterionValueRow");
function lE(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = w(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
a(lE, "ensureCriterionValueEmptyState");
function bc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
a(bc, "syncAutoKeyButton");
function As(e) {
  var s, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (s = t.value) == null ? void 0 : s.trim) == null ? void 0 : l.call(s)) ?? "", i = pg(e), r = t.dataset.emptyLabel || w("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
a(As, "syncDefaultOptions");
var Th, Ee, tt, cr, yg, Oa, Ma, Na, _a, xa, io, $a, ro, bg;
const Ft = class Ft extends Re(Fe) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, cr);
    O(this, Ee, null);
    O(this, tt, !1);
    O(this, Oa, /* @__PURE__ */ a(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = iE(i, p(this, Ee));
      r && (I(this, Ee, r), await M(this, cr, bg).call(this), this.close());
    }, "#onSubmit"));
    O(this, Ma, /* @__PURE__ */ a((n) => {
      var s;
      if (p(this, tt)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((s = this.element) == null ? void 0 : s.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Lr(i.value));
    }, "#onLabelInput"));
    O(this, Na, /* @__PURE__ */ a((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), s = Lr(o instanceof HTMLInputElement ? o.value : ""), l = Lr(i.value);
      I(this, tt, l !== s), i.value = l, bc(r, p(this, tt));
    }, "#onKeyInput"));
    O(this, _a, /* @__PURE__ */ a((n) => {
      var s, l;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Lr(r instanceof HTMLInputElement ? r.value : ""), I(this, tt, !1), bc(i, p(this, tt)));
    }, "#onResetAutoKey"));
    O(this, xa, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && aE(i, {
        onRemoveValue: p(this, io),
        onValuesChanged: p(this, ro)
      });
    }, "#onAddValue"));
    O(this, io, /* @__PURE__ */ a((n) => {
      var r, o, s, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (lE(i), As(i));
    }, "#onRemoveValue"));
    O(this, $a, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, ro, /* @__PURE__ */ a((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && As(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, I(this, Ee, M(this, cr, yg).call(this)), I(this, tt, rE(p(this, Ee)));
  }
  async _prepareContext() {
    return nE({
      state: p(this, Ee),
      isNew: this.isNew,
      keyIsCustom: p(this, tt)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && sE(r, {
      keyIsCustom: p(this, tt),
      onSubmit: p(this, Oa),
      onAddValue: p(this, xa),
      onLabelInput: p(this, Ma),
      onKeyInput: p(this, Na),
      onResetAutoKey: p(this, _a),
      onRemoveValue: p(this, io),
      onValuesChanged: p(this, ro),
      onCancel: p(this, $a)
    });
  }
};
Ee = new WeakMap(), tt = new WeakMap(), cr = new WeakSet(), yg = /* @__PURE__ */ a(function() {
  return tE(this.criterion);
}, "#initializeState"), Oa = new WeakMap(), Ma = new WeakMap(), Na = new WeakMap(), _a = new WeakMap(), xa = new WeakMap(), io = new WeakMap(), $a = new WeakMap(), ro = new WeakMap(), bg = /* @__PURE__ */ a(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Ee).id);
  i < 0 ? (p(this, Ee).order = n.length, n.push(p(this, Ee))) : (p(this, Ee).order = n[i].order, n.splice(i, 1, p(this, Ee)));
  try {
    await Ga(this.scene, n), this.onSave && await this.onSave(p(this, Ee));
  } catch (r) {
    gg(r);
  }
}, "#persist"), a(Ft, "CategoryEditorApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${Ye}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Th = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : Th.classes) ?? [], "standard-form", "themed"])
    ),
    window: {
      title: w("EIDOLON.SceneCriteria.EditCategory", "Edit Criterion"),
      resizable: !1
    },
    position: {
      width: 460,
      height: "auto"
    }
  },
  { inplace: !1 }
)), U(Ft, "PARTS", {
  content: {
    template: `modules/${Ye}/templates/scene-criteria-editor.html`
  }
});
let vc = Ft;
const cE = `modules/${Ye}/templates/scene-criteria-tab.html`, ki = D("scene-criteria.config-tab"), Tc = {
  log: ki.debug.bind(ki),
  group: ki.debug.bind(ki),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, uE = bi(vc), dE = Uu({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => Ho(), "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => mE(e, t, n), "renderContent"),
  logger: Tc
});
function fE() {
  return dE.register();
}
a(fE, "registerSceneCriteriaConfigHook");
function mE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  Si(e, t, i);
}
a(mE, "renderCriteriaTab");
async function Si(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  Tc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const d = w(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const s = Oe(i).sort((d, f) => d.order - f.order), l = Bo(i, s), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(cE, {
      description: w(
        "EIDOLON.SceneCriteria.Description",
        "Define scene criteria dimensions and allowed values used by matching rules."
      ),
      labels: {
        list: w("EIDOLON.SceneCriteria.CategoryListLabel", "Scene Criteria"),
        empty: w(
          "EIDOLON.SceneCriteria.CategoryListEmpty",
          "No criteria configured for this scene."
        ),
        add: w("EIDOLON.SceneCriteria.AddCategory", "Add Criterion"),
        edit: w("EIDOLON.SceneCriteria.EditCategory", "Edit Criterion"),
        remove: w("EIDOLON.SceneCriteria.RemoveCategory", "Remove Criterion"),
        moveUp: w("EIDOLON.SceneCriteria.MoveUp", "Move Up"),
        moveDown: w("EIDOLON.SceneCriteria.MoveDown", "Move Down"),
        values: w("EIDOLON.SceneCriteria.ValuesLabel", "Allowed Values"),
        unnamed: w("EIDOLON.SceneCriteria.UnnamedCategory", "Unnamed Criterion")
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
          displayName: ((m = (h = d.label) == null ? void 0 : h.trim) == null ? void 0 : m.call(h)) || w("EIDOLON.SceneCriteria.UnnamedCategory", "Unnamed Criterion"),
          hasValues: d.values.length > 0,
          values: d.values.map((g) => ({
            value: g,
            isCurrent: (l[d.key] ?? d.default) === g
          })),
          valueCountLabel: gE(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, hE(e, t, i);
  } catch (s) {
    ki.error("Failed to render criteria tab.", s, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    Tc.groupEnd();
  }
}
a(Si, "renderCriteriaTabContent");
function hE(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    wf(e, {
      scene: i,
      criterion: ju(
        w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ a(() => Si(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === s);
      l && wf(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ a(() => Si(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (c.splice(u, 1), Ll(c), !0);
      }) && await Si(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), Ll(c), !0;
      }) && await Si(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), Ll(c), !0;
      }) && await Si(e, t, i);
    });
  });
}
a(hE, "bindCriteriaTabEvents");
async function wl(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await Ga(e, n, { render: !1 }), !0;
  } catch (r) {
    return gg(r), !1;
  }
}
a(wl, "mutateCriteria");
function wf(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : Ae(e);
  if (!ve(i))
    return;
  uE({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
a(wf, "openCriterionEditor");
function Ll(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
a(Ll, "reindexCriteriaOrder");
function gE(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      ki.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
a(gE, "formatValueCount");
let Lf = !1;
const pE = D("scene-criteria"), yE = le("scene-criteria", { logger: pE });
function bE() {
  return yE.run(() => {
    Hooks.once("init", () => {
      JS();
    }), Hooks.once("ready", () => {
      Ho() && (Lf || (fE(), Lf = !0));
    });
  });
}
a(bE, "registerSceneCriteriaHooks");
bE();
const X = _, vg = "criteriaEngineVersion", li = "fileIndex", ci = "tileCriteria", Vu = {
  LEGACY: 1,
  CRITERIA: 2
}, Tg = Vu.CRITERIA;
function Sg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, vg)) ?? Vu.LEGACY;
}
a(Sg, "getSceneEngineVersion");
function vE(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const s = If(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = If(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
a(vE, "findBestMatch");
function If(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
a(If, "findExactMatch");
function TE(e, t) {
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
a(TE, "findFileIndex");
function as(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(as, "isPlainObject$2");
function kf(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
a(kf, "deepClone");
function SE(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!as(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
a(SE, "deletePath");
function Eg(e, t) {
  const n = kf(e ?? {});
  if (!as(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      SE(n, i.slice(2));
      continue;
    }
    as(r) && as(n[i]) ? n[i] = Eg(n[i], r) : n[i] = kf(r);
  }
  return n;
}
a(Eg, "fallbackMerge");
function EE(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : Eg(e, t);
}
a(EE, "defaultMerge");
function CE(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
a(CE, "criteriaMatch");
function Cg(e, t, n, i) {
  const r = i ?? EE;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (CE(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      s.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  s.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of s)
    l.delta && (o = r(o, l.delta));
  return o;
}
a(Cg, "resolveRules");
function Ya(e = null) {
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
a(Ya, "canManageCriteria");
function wE(e = null) {
  if (!Ya(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
a(wE, "requireCriteriaAccess");
const Af = 200;
function wg(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
a(wg, "getCollectionSize");
function ut() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
a(ut, "nowMs");
function Lg(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
a(Lg, "uniqueStringKeys");
function LE(e, t = Af) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : Af, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
a(LE, "chunkArray");
function Ai(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
a(Ai, "isPlainObject$1");
function Sc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!Sc(e[n], t[n])) return !1;
    return !0;
  }
  if (Ai(e) || Ai(t)) {
    if (!Ai(e) || !Ai(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!Sc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
a(Sc, "areValuesEqual");
function nr(e) {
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
a(nr, "normalizeFilePath");
function Ig(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
a(Ig, "getFilePath");
function Gu(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = nr(Ig(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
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
a(Gu, "buildTileFileEntries");
function In(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = Gu(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
a(In, "createTileTargetFromIndex");
function Ka(e) {
  if (!e || typeof e != "object") return null;
  const t = nr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
a(Ka, "normalizeTileTarget");
function Dr(e, t) {
  const n = Ka(e);
  if (!n) return -1;
  const i = Gu(t);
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
a(Dr, "resolveTileTargetIndex");
function kn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
a(kn, "sanitizeCriteria");
function IE(e) {
  return Object.entries(kn(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
a(IE, "serializeCriteria");
function kE(e) {
  return Object.keys(kn(e)).length;
}
a(kE, "getCriteriaSpecificity");
function AE(e, t) {
  const n = kn(e), i = kn(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
a(AE, "areCriteriaCompatible");
function OE(e, t) {
  const n = Dr(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = Ka(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
a(OE, "getTargetIdentity");
function kg(e, t = {}) {
  var l;
  const n = Array.isArray(t.files) ? t.files : [], i = hi(e, { files: n });
  if (!((l = i == null ? void 0 : i.variants) != null && l.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: kn(c.criteria),
    specificity: kE(c.criteria),
    criteriaSignature: IE(c.criteria),
    targetIdentity: OE(c.target, n)
  })), o = [], s = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !AE(u.criteria, f.criteria)) continue;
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
a(kg, "detectTileCriteriaConflicts");
function ME(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Ka(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = In(t, i));
  }
  return n ? {
    criteria: kn(e.criteria),
    target: n
  } : null;
}
a(ME, "normalizeTileVariant");
function Ag(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: kn(c),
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
a(Ag, "buildTileCriteriaFromFileIndex");
function hi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return Ag(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => ME(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Ka(e.defaultTarget);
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
a(hi, "normalizeTileCriteria");
let Os = /* @__PURE__ */ new WeakMap();
function NE(e, t) {
  const n = hi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const s = kn(o.criteria), l = Dr(o.target, t);
    return !Number.isInteger(l) || l < 0 ? null : {
      criteria: s,
      keys: Object.keys(s),
      targetIndex: l
    };
  }).filter(Boolean), r = Dr(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
a(NE, "compileTileMatcher");
function _E(e, t, n) {
  const i = Os.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = NE(t, n);
  return Os.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
a(_E, "getCompiledTileMatcher");
function xE(e, t) {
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
a(xE, "selectTileFileIndexFromCompiled");
function Of(e = null) {
  e ? Os.delete(e) : Os = /* @__PURE__ */ new WeakMap();
}
a(Of, "invalidateTileMatcherCache");
function $E({ extractKeys: e, label: t = "doc" }) {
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
    const d = Lg(u), f = r(l, c);
    if (!d.length)
      return typeof (c == null ? void 0 : c.get) == "function" ? Array.from(f.allDocIds).map((m) => c.get(m)).filter(Boolean) : Array.from(c ?? []).filter((m) => f.allDocIds.has(m.id));
    const h = /* @__PURE__ */ new Set();
    for (const m of d) {
      const g = f.keyToDocIds.get(m);
      if (g)
        for (const y of g) h.add(y);
    }
    return h.size ? typeof (c == null ? void 0 : c.get) == "function" ? Array.from(h).map((m) => c.get(m)).filter(Boolean) : Array.from(c ?? []).filter((m) => h.has(m.id)) : [];
  }
  a(o, "getAffectedDocs");
  function s(l = null) {
    l ? n.delete(l) : n = /* @__PURE__ */ new WeakMap();
  }
  return a(s, "invalidate"), { getAffectedDocs: o, invalidate: s };
}
a($E, "createDependencyIndexManager");
async function Og(e, t, n, i) {
  const r = LE(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
a(Og, "updateDocumentsInChunks");
const DE = D("criteria-engine.tiles");
function PE(e, t, n) {
  const i = e.getFlag(X, ci) ?? e.getFlag(X, li);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = FE(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return DE.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const s = RE(e, r, o);
  return s || (n.skipped.unchanged += 1, null);
}
a(PE, "buildTileCriteriaUpdate");
function FE(e, t, n, i) {
  const r = _E(e, t, n);
  return xE(r, i);
}
a(FE, "resolveMatchedFileIndex");
function RE(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, s = t.some((y, v) => !!(y != null && y.selected) != (v === n)), l = nr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Ig(t[n]), u = nr(c), d = !!u && u !== l;
  if (!s && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return s && (f["flags.monks-active-tiles.files"] = t.map((y, v) => ({
    ...y,
    selected: v === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
a(RE, "buildTileUpdatePayload");
const HE = 2, BE = 3e3;
function qE(e, t, n) {
  var o, s, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = VE(e, t, u._id), f = ((s = d == null ? void 0 : d.texture) == null ? void 0 : s.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(nr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
a(qE, "collectTileTextureTransitionSources");
async function UE(e) {
  var s;
  const t = [...e];
  let n = 0;
  const i = (s = canvas == null ? void 0 : canvas.app) == null ? void 0 : s.renderer;
  async function r() {
    var l;
    for (; t.length > 0; ) {
      const c = t.shift();
      try {
        const u = await loadTexture(c);
        i && ((l = u == null ? void 0 : u.baseTexture) != null && l.valid) && i.texture.bind(u.baseTexture), n++, await new Promise((d) => requestAnimationFrame(d));
      } catch {
      }
    }
  }
  a(r, "worker");
  const o = Math.min(HE, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
a(UE, "preloadTexturesThrottled");
function jE(e, t, { log: n = /* @__PURE__ */ a(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = WE(r);
    let s = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), s++;
        } catch {
        }
    s > 0 && n(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, BE);
}
a(jE, "scheduleTextureCleanup");
function WE(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const s of n) {
    const l = ((i = s.texture) == null ? void 0 : i.src) ?? ((o = (r = s._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(nr(l));
  }
  return t;
}
a(WE, "collectActiveTextureSources");
function VE(e, t, n) {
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
a(VE, "getTileDocumentById");
const GE = D("criteria-engine.tiles"), Il = /* @__PURE__ */ a((e, t = {}) => GE.debug(e, t), "log"), Mg = $E({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, ci) ?? e.getFlag(X, li);
    if (!t) return null;
    const n = hi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const s of Object.keys(o.criteria ?? {}))
        s && i.push(s);
    return i;
  }
});
function zE(e = null, t = null) {
  Mg.invalidate(e ?? void 0), t ? Of(t) : e || Of(null);
}
a(zE, "invalidateTileCriteriaCaches");
async function Ng(e, t, n = {}) {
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
  r.total = wg(o);
  const s = Mg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = ut() - i, r;
  const l = [];
  for (const d of s) {
    const f = PE(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && Il("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = qE(t, o, l);
    if (f.length > 1) {
      const h = await UE(f);
      h > 0 && Il("Pre-loaded tile textures.", { preloaded: h, total: f.length });
    }
    r.chunks = await Og(t, "Tile", l, n.chunkSize), r.updated = l.length, d.size > 0 && jE(t, d, { log: Il });
  }
  return r.durationMs = ut() - i, r;
}
a(Ng, "updateTiles");
const YE = D("criteria-engine.hooks-registry"), Pr = [];
function _g(e) {
  typeof e == "function" && (Pr.includes(e) || Pr.push(e));
}
a(_g, "registerHiddenLightProvider");
function KE(e) {
  const t = Pr.indexOf(e);
  t >= 0 && Pr.splice(t, 1);
}
a(KE, "unregisterHiddenLightProvider");
function JE() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Pr)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      YE.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
a(JE, "getHiddenLightIds");
const zu = /* @__PURE__ */ new Map(), Fr = [];
function Ir(e) {
  e != null && e.tag && zu.set(e.tag, { ...e });
}
a(Ir, "registerTileConvention");
function XE(e) {
  zu.delete(e);
}
a(XE, "unregisterTileConvention");
function xg() {
  return zu;
}
a(xg, "getTileConventions");
function QE(e) {
  typeof e == "function" && (Fr.includes(e) || Fr.push(e));
}
a(QE, "registerIndexingHook");
function ZE(e) {
  const t = Fr.indexOf(e);
  t >= 0 && Fr.splice(t, 1);
}
a(ZE, "unregisterIndexingHook");
function eC() {
  return Fr;
}
a(eC, "getIndexingHooks");
function $g(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (Ai(o) && Ai(s)) {
      const l = $g(s, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    Sc(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
a($g, "buildChangedPayload");
let Ms = /* @__PURE__ */ new WeakMap();
function tC(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = Ms.get(e);
  if (r && n.every((s) => r.collectionsByType.get(s) === t.get(s)))
    return r;
  const o = rC(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return Ms.set(e, o), o;
}
a(tC, "getPlaceableDependencyIndex");
function nC(e, t, n) {
  if (!t || !e) return [];
  const i = Lg(n);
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
a(nC, "getDocsForChangedKeys");
function iC(e = null) {
  e ? Ms.delete(e) : Ms = /* @__PURE__ */ new WeakMap();
}
a(iC, "invalidatePlaceableDependencyIndex");
function rC(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        s.add(c.id);
        for (const d of oC(u))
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
a(rC, "buildPlaceableDependencyIndex");
function oC(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
a(oC, "getPresetDependencyKeys");
const ls = _, cs = "lightCriteria";
function gr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = Mf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = Nf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = Mf(n), o = Nf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
a(gr, "sanitizeCriteriaCategories");
function vi(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
a(vi, "computeCriteriaMappingKey");
function Dg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = gr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
a(Dg, "sanitizeCurrentSelection");
function Yu() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(Yu, "generateCriteriaMappingId");
function Mf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(Mf, "normalizeCategoryId");
function Nf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(Nf, "normalizeCategoryValue");
function Pg(e, t, {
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
a(Pg, "setCriteriaMappingBase");
function Fg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: s = Yu,
  emptyCategoriesMessage: l = "Cannot create a mapping without at least one category selection.",
  invalidConfigMessage: c = "Invalid configuration payload.",
  sanitizeFailedMessage: u = "Failed to sanitize criteria mapping entry."
}) {
  const d = gr(t);
  if (!d)
    throw new Error(l);
  const f = r(n);
  if (!f)
    throw new Error(c);
  const h = vi(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((T) => (T == null ? void 0 : T.key) === h), y = g >= 0 ? m[g] : null, v = typeof (y == null ? void 0 : y.id) == "string" && y.id.trim() ? y.id.trim() : s(), b = o({
    id: v,
    key: h,
    categories: d,
    config: f,
    label: typeof i == "string" ? i : (y == null ? void 0 : y.label) ?? null,
    updatedAt: Date.now()
  });
  if (!b)
    throw new Error(u);
  return g >= 0 ? m[g] = b : m.push(b), {
    ...e,
    mappings: m
  };
}
a(Fg, "upsertCriteriaMapping");
function Rg(e, t, n, i, {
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
  const g = gr(n);
  if (!g)
    throw new Error(c);
  const y = o(i);
  if (!y)
    throw new Error(u);
  const v = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = v.findIndex((N) => (N == null ? void 0 : N.id) === m);
  if (b < 0)
    throw new Error(d);
  const T = vi(g), S = v.findIndex(
    (N, x) => x !== b && (N == null ? void 0 : N.key) === T
  );
  if (S >= 0 && !r)
    throw new Error(f);
  const E = Date.now(), A = v[b], C = s({
    ...A,
    id: m,
    key: T,
    categories: g,
    config: y,
    updatedAt: E
  });
  if (!C)
    throw new Error(h);
  v[b] = C;
  let L = null;
  if (S >= 0) {
    const [N] = v.splice(S, 1);
    L = (N == null ? void 0 : N.id) ?? null;
  }
  let k = (e == null ? void 0 : e.current) ?? null;
  return k && typeof k == "object" && (k.mappingId === m ? k = {
    ...k,
    mappingId: m,
    categories: g,
    updatedAt: E
  } : L && k.mappingId === L && (k = {
    ...k,
    mappingId: m,
    categories: g,
    updatedAt: E
  })), {
    ...e,
    mappings: v,
    current: k
  };
}
a(Rg, "retargetCriteriaMapping");
function Hg(e, t, {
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
a(Hg, "removeCriteriaMapping");
function Bg(e, t) {
  return {
    ...e,
    current: Dg(t)
  };
}
a(Bg, "setCurrentCriteriaSelection");
const Ku = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function us(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(us, "isPlainObject");
function qg(e, t) {
  if (!us(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (us(r) && us(o)) {
      const s = qg(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Pe(r));
  }
  return n;
}
a(qg, "computeDelta");
function Ug(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Pe(e);
  if (!i || typeof i != "object")
    return Pe(Ku);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], s = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && s.set(h.key, h);
  }
  const l = Array.from(s.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = Dg(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = l.find((m) => m.key === vi(u.categories))) == null ? void 0 : d.id) ?? null : null;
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
a(Ug, "sanitizeCriteriaMappingState");
function jg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const s = gr(o == null ? void 0 : o.categories);
    if (!s) continue;
    const l = qg(i, (o == null ? void 0 : o.config) ?? {});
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
a(jg, "convertCriteriaStateToPresets");
function Wg(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = sC(t), s = n(e), l = /* @__PURE__ */ a((d) => aC(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = s.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: vi(f)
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
a(Wg, "migrateCriteriaCategoriesToKeys");
function sC(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
a(sC, "buildCriteriaCategoryKeyIndex");
function aC(e, { idToKey: t, knownKeys: n }) {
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
a(aC, "remapCriteriaCategoriesToKeys");
const Vg = Ku;
function Gg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ls, cs)) ?? Vg;
  return Ja(t);
}
a(Gg, "getLightCriteriaState");
async function zg(e, t) {
  const n = Ja(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ls, cs) : await e.setFlag(ls, cs, null), Vg) : (await e.setFlag(ls, cs, n), n);
}
a(zg, "setLightCriteriaState");
async function qo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Pe(Gg(e)), i = await t(n);
  return zg(e, i);
}
a(qo, "updateLightCriteriaState");
async function _f(e, t) {
  return qo(
    e,
    (n) => Pg(n, t, {
      sanitizeConfigPayload: gi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(_f, "storeBaseLighting");
async function xf(e, t, n, { label: i } = {}) {
  return qo(
    e,
    (r) => Fg(r, t, n, {
      label: i,
      sanitizeConfigPayload: gi,
      sanitizeMappingEntry: Xa,
      generateMappingId: Yg,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(xf, "upsertLightCriteriaMapping");
async function lC(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return qo(
    e,
    (o) => Rg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: gi,
      sanitizeMappingEntry: Xa,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(lC, "retargetLightCriteriaMapping");
async function cC(e, t) {
  return qo(e, (n) => Hg(n, t));
}
a(cC, "removeLightCriteriaMapping");
async function uC(e, t) {
  return qo(e, (n) => Bg(n, t));
}
a(uC, "storeCurrentCriteriaSelection");
function dC(e) {
  return jg(e, {
    sanitizeState: Ja
  });
}
a(dC, "convertLightCriteriaStateToPresets");
function fC(e, t = []) {
  return Wg(e, t, {
    sanitizeState: Ja,
    sanitizeMappingEntry: Xa
  });
}
a(fC, "migrateLightCriteriaCategoriesToKeys");
function Ja(e) {
  return Ug(e, {
    sanitizeConfigPayload: gi,
    sanitizeMappingEntry: Xa
  });
}
a(Ja, "sanitizeLightCriteriaState");
function gi(e) {
  const t = Pe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
a(gi, "sanitizeLightConfigPayload");
function Xa(e) {
  if (!e || typeof e != "object") return null;
  const t = gr(e.categories);
  if (!t) return null;
  const n = gi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Yg(), r = vi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(Xa, "sanitizeCriteriaMappingEntry$1");
function Yg() {
  return Yu();
}
a(Yg, "generateLightMappingId");
const ds = _, fs = "wallCriteria", Kg = Ku;
function Jg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ds, fs)) ?? Kg;
  return Qa(t);
}
a(Jg, "getWallCriteriaState");
async function Xg(e, t) {
  const n = Qa(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ds, fs) : await e.setFlag(ds, fs, null), Kg) : (await e.setFlag(ds, fs, n), n);
}
a(Xg, "setWallCriteriaState");
async function Uo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Pe(Jg(e)), i = await t(n);
  return Xg(e, i);
}
a(Uo, "updateWallCriteriaState");
async function $f(e, t) {
  return Uo(
    e,
    (n) => Pg(n, t, {
      sanitizeConfigPayload: pr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a($f, "storeBaseWallState");
async function Df(e, t, n, { label: i } = {}) {
  return Uo(
    e,
    (r) => Fg(r, t, n, {
      label: i,
      sanitizeConfigPayload: pr,
      sanitizeMappingEntry: Za,
      generateMappingId: Qg,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Df, "upsertWallCriteriaMapping");
async function mC(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Uo(
    e,
    (o) => Rg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: pr,
      sanitizeMappingEntry: Za,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(mC, "retargetWallCriteriaMapping");
async function hC(e, t) {
  return Uo(e, (n) => Hg(n, t));
}
a(hC, "removeWallCriteriaMapping");
async function gC(e, t) {
  return Uo(e, (n) => Bg(n, t));
}
a(gC, "storeCurrentWallCriteriaSelection");
function pC(e) {
  return jg(e, {
    sanitizeState: Qa
  });
}
a(pC, "convertWallCriteriaStateToPresets");
function yC(e, t = []) {
  return Wg(e, t, {
    sanitizeState: Qa,
    sanitizeMappingEntry: Za
  });
}
a(yC, "migrateWallCriteriaCategoriesToKeys");
function Qa(e) {
  return Ug(e, {
    sanitizeConfigPayload: pr,
    sanitizeMappingEntry: Za
  });
}
a(Qa, "sanitizeWallCriteriaState");
function pr(e) {
  const t = Pe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  for (const i of ["door", "ds", "dir", "light", "move", "sight", "sound"]) {
    if (!(i in t)) continue;
    const r = Number(t[i]);
    Number.isFinite(r) ? t[i] = r : delete t[i];
  }
  return "threshold" in t && !us(t.threshold) && delete t.threshold, Object.keys(t).length > 0 ? t : null;
}
a(pr, "sanitizeWallConfigPayload");
function Za(e) {
  if (!e || typeof e != "object") return null;
  const t = gr(e.categories);
  if (!t) return null;
  const n = pr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Qg(), r = vi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(Za, "sanitizeCriteriaMappingEntry");
function Qg() {
  return Yu();
}
a(Qg, "generateWallMappingId");
let Ns = /* @__PURE__ */ new WeakMap();
function Pf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = Ns.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  const l = bC(n, t);
  return Ns.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
a(Pf, "getPresetsForDocument");
function Ff(e = null) {
  e ? Ns.delete(e) : Ns = /* @__PURE__ */ new WeakMap();
}
a(Ff, "invalidatePlaceablePresetCache");
function bC(e, t) {
  const n = vC(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? Rf(dC(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? Rf(pC(e.wallCriteria)) : null);
}
a(bC, "resolvePresetsFromFlags");
function vC(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
a(vC, "resolveDirectPresets");
function Rf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
a(Rf, "resolveConvertedPresets");
const kl = ["AmbientLight", "Wall", "AmbientSound"], TC = D("criteria-engine.placeables");
function SC(e = null, t = null) {
  iC(e), t ? Ff(t) : e || Ff();
}
a(SC, "invalidatePlaceableCriteriaCaches");
async function Zg(e, t, n = {}) {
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
  const o = JE(), s = new Map(
    kl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = tC(t, s, {
    placeableTypes: kl,
    getPresetsForDocument: Pf
  }), c = [];
  for (const f of kl) {
    const h = s.get(f) ?? [], m = {
      total: wg(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, y = nC(h, g, n.changedKeys);
    if (m.scanned = y.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !y.length) continue;
    const v = [];
    for (const b of y) {
      const T = Pf(b, f);
      if (!(T != null && T.base)) continue;
      const S = Cg(T.base, T.rules ?? [], e);
      S._id = b._id, f === "AmbientLight" && o.has(b._id) && (S.hidden = !0);
      const E = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, A = $g(E, S);
      A && v.push(A);
    }
    v.length > 0 && c.push({ type: f, updates: v, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await Og(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, TC.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ut() - i, r;
}
a(Zg, "updatePlaceables");
const Ko = /* @__PURE__ */ new Map(), EC = D("criteria-engine.state");
function CC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Bo(e) : null;
}
a(CC, "getState");
async function wC(e, t, n = 0) {
  var m;
  const i = ut();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  wE(t);
  const r = Oe(t);
  if (!r.length)
    return EC.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = Bo(t, r), s = za({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), c = l.length > 0;
  c && await ZS(t, s, r);
  const u = c ? s : o, [d, f] = await Promise.all([
    Ng(u, t, { changedKeys: l }),
    Zg(u, t, { changedKeys: l })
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
a(wC, "applyStateInternal");
async function Ju(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ut(), r = Ko.get(n) ?? Promise.resolve();
  let o = null;
  const s = r.catch(() => null).then(async () => {
    const u = ut() - i;
    return wC(e, t, u);
  });
  o = s;
  const l = s.finally(() => {
    Ko.get(n) === l && Ko.delete(n);
  });
  return Ko.set(n, l), o;
}
a(Ju, "applyState$1");
function LC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Sg(e) : null;
}
a(LC, "getVersion");
async function ep(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, vg, Number(e));
}
a(ep, "setVersion");
async function IC(e) {
  return ep(Tg, e);
}
a(IC, "markCurrentVersion");
const Hn = "Standard";
function el(e) {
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
a(el, "parseFileTags");
function kC(e, t, n = Hn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var l;
    const o = el(r == null ? void 0 : r.name);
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
a(kC, "buildFileIndex");
function AC() {
  Ir({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), Ir({ tag: "Floor", positionMap: "inherit" }), Ir({ tag: "Roof", positionMap: "inherit" }), Ir({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
a(AC, "registerDefaultConventions");
function tp(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(tp, "resolvePositionMap");
function OC(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(OC, "resolvePrimaryPositionMap");
function MC(e) {
  if (!Array.isArray(e)) return xg();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
a(MC, "resolveConventions");
function NC({ conventions: e, tag: t, convention: n, tagCount: i, files: r, callerConventions: o }) {
  var c;
  if (o || i !== 3 || ((c = n.positionMap) == null ? void 0 : c[2]) !== "effect" || !r.some((u) => {
    const d = el(u == null ? void 0 : u.name);
    return (d == null ? void 0 : d[2]) === "No Lights";
  })) return n;
  const l = {
    ...n,
    positionMap: { ...n.positionMap, 2: "nolights" }
  };
  return e.set(t, l), l;
}
a(NC, "applyNoLightsHeuristic");
const _C = {
  nolights: "No Lights"
};
function xC(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), s = r.includes(Hn) ? Hn : r[0] ?? Hn, l = ju(n);
    return l.key = n, l.label = _C[n] ?? n.charAt(0).toUpperCase() + n.slice(1), l.values = r.length ? r : [Hn], l.default = l.values.includes(s) ? s : l.values[0], l.order = i, l;
  });
}
a(xC, "buildCriteriaDefinitions");
function $C(e, t) {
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
a($C, "buildCriterionOrder");
function DC(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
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
a(DC, "seedValuesByKey");
async function np(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = kC(o, t, Hn, r), l = Ag(s, { files: o });
  return PC({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ci, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li)), { files: o.length };
}
a(np, "indexTile");
function PC({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const s = el(o == null ? void 0 : o.name);
    if (s)
      for (const [l, c] of Object.entries(t)) {
        const u = s[Number(l)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[l]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
a(PC, "collectTileValues");
const ip = D("criteria-engine.indexer");
async function FC(e, t = {}) {
  var g, y;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !1, force: i = !1 } = t;
  if (e = e ?? ((g = game.scenes) == null ? void 0 : g.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Sg(e) >= Tg)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = MC(t.conventions), s = { sceneId: e.id }, l = RC({ conventions: o, taggerOpts: s, callerConventions: r }), c = OC(l.convention, l.tagCount), u = $C(c, o), d = DC(u, o, {
    tagCount: l.tagCount,
    primaryMap: c,
    resolvePositionMap: tp
  }), f = await HC({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: c,
    valuesByKey: d,
    dryRun: n
  });
  await BC({
    scene: e,
    conventions: o,
    valuesByKey: d,
    dryRun: n
  });
  const h = xC(u, d);
  n || (await Ga(e, h), await IC(e));
  const m = l.convention.tag.toLowerCase();
  return ip.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: h.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((y = f[m]) == null ? void 0 : y.files) ?? 0
  }), {
    criteria: h,
    state: UC(h),
    tiles: f,
    overlayMode: jC({ conventions: o, primaryConvention: l.convention, tileSummary: f })
  };
}
a(FC, "indexScene");
function RC({ conventions: e, taggerOpts: t, callerConventions: n }) {
  var i, r;
  for (const [o, s] of e) {
    if (!s.required) continue;
    const l = Tagger.getByTag(o, t) ?? [];
    if (!l.length) throw new Error(`No ${o} tile found.`);
    if (s.maxCount && l.length > s.maxCount)
      throw new Error(`Expected ${s.maxCount} ${o} tile(s), found ${l.length}.`);
    const c = l[0], u = c.getFlag("monks-active-tiles", "files");
    if (!(u != null && u.length)) throw new Error(`${o} tile has no MATT files.`);
    const d = el((i = u[0]) == null ? void 0 : i.name);
    if (!(d != null && d.length))
      throw new Error(`Cannot parse bracket tags from: ${((r = u[0]) == null ? void 0 : r.name) ?? "<unknown>"}`);
    if (d.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${d.length}.`);
    return {
      convention: NC({
        conventions: e,
        tag: o,
        convention: s,
        tagCount: d.length,
        files: u,
        callerConventions: n
      }),
      primaryTile: c,
      tagCount: d.length
    };
  }
  throw new Error("No required tile convention registered. Register conventions before indexing.");
}
a(RC, "resolvePrimaryConvention");
async function HC({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const s = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = tp(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await np(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    s[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return s;
}
a(HC, "indexConventionTiles");
async function BC({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = eC();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], s = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => s.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await qC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
a(BC, "indexUnmatchedTilesWithHooks");
async function qC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const s of i)
    try {
      const l = s(e, t, n);
      if (l != null && l.positionMap) {
        await np(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      ip.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
a(qC, "indexTileWithHooks");
function UC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
a(UC, "buildDefaultState");
function jC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
a(jC, "hasOverlayTiles");
const WC = {
  SCHEMA_VERSION: Vu,
  applyState: Ju,
  getState: CC,
  getVersion: LC,
  setVersion: ep,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return Ga(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: Ng,
  updatePlaceables: Zg,
  indexScene: FC,
  findBestMatch: vE,
  findFileIndex: TE,
  resolveRules: Cg,
  // Convention registration API
  registerTileConvention: Ir,
  unregisterTileConvention: XE,
  getTileConventions: xg,
  // Hidden light provider API
  registerHiddenLightProvider: _g,
  unregisterHiddenLightProvider: KE,
  // Indexing hook API
  registerIndexingHook: QE,
  unregisterIndexingHook: ZE
};
function VC(e, {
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
a(VC, "bindCriteriaSwitcherEvents");
function GC({
  scene: e,
  criteria: t,
  state: n,
  localizeFn: i = w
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
    stateSummary: rp(t, n)
  };
}
a(GC, "buildCriteriaSwitcherContext");
function rp(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
a(rp, "formatCriteriaSwitcherStateSummary");
function zC(e, {
  mode: t,
  detail: n = "",
  summary: i = "",
  localizeFn: r = w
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
a(zC, "updateCriteriaSwitcherStatus");
const YC = D("criteria-engine.switcher");
var Sh, Ce, vt, We, Yn, xe, Tt, sn, Da, ee, op, sp, ap, Cc, lp, wc, cp, kr, up;
const Qe = class Qe extends Re(Fe) {
  constructor(n = {}) {
    var i;
    super(n);
    O(this, ee);
    O(this, Ce, null);
    O(this, vt, []);
    O(this, We, {});
    O(this, Yn, !1);
    O(this, xe, null);
    O(this, Tt, null);
    O(this, sn, null);
    O(this, Da, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    I(this, Ce, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, op).call(this);
  }
  get scene() {
    return p(this, Ce);
  }
  async _prepareContext() {
    return GC({
      scene: p(this, Ce),
      criteria: p(this, vt),
      state: p(this, We)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, sp).call(this), M(this, ee, ap).call(this);
  }
  async _onClose(n) {
    return p(this, xe) !== null && (clearTimeout(p(this, xe)), I(this, xe, null)), p(this, sn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, sn)), I(this, sn, null)), super._onClose(n);
  }
};
Ce = new WeakMap(), vt = new WeakMap(), We = new WeakMap(), Yn = new WeakMap(), xe = new WeakMap(), Tt = new WeakMap(), sn = new WeakMap(), Da = new WeakMap(), ee = new WeakSet(), op = /* @__PURE__ */ a(function() {
  if (!p(this, Ce)) {
    I(this, vt, []), I(this, We, {});
    return;
  }
  I(this, vt, Oe(p(this, Ce)).sort((n, i) => n.order - i.order)), I(this, We, Bo(p(this, Ce), p(this, vt)));
}, "#hydrateFromScene"), sp = /* @__PURE__ */ a(function() {
  VC(this.element, {
    onCriteriaChange: /* @__PURE__ */ a((n, i) => {
      I(this, We, {
        ...p(this, We),
        [n]: i
      }), M(this, ee, lp).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ a(() => {
      M(this, ee, cp).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ a(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), ap = /* @__PURE__ */ a(function() {
  p(this, sn) === null && I(this, sn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, Ce) || (n == null ? void 0 : n.id) !== p(this, Ce).id || p(this, Yn) || (I(this, We, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), Cc = /* @__PURE__ */ a(async function(n) {
  var i, r, o;
  if (p(this, Ce)) {
    M(this, ee, kr).call(this, "applying"), I(this, Yn, !0);
    try {
      const s = await Ju(n, p(this, Ce));
      s && I(this, We, s), M(this, ee, kr).call(this, "ready"), this.render({ force: !0 });
    } catch (s) {
      YC.error("Failed to apply criteria state.", s, {
        sceneId: ((i = p(this, Ce)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        w(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, kr).call(this, "error", (s == null ? void 0 : s.message) ?? "Unknown error");
    } finally {
      I(this, Yn, !1), p(this, Tt) && M(this, ee, wc).call(this);
    }
  }
}, "#applyPartialState"), lp = /* @__PURE__ */ a(function(n) {
  I(this, Tt, {
    ...p(this, Tt) ?? {},
    ...n ?? {}
  }), p(this, xe) !== null && clearTimeout(p(this, xe)), M(this, ee, kr).call(this, "applying"), I(this, xe, setTimeout(() => {
    I(this, xe, null), M(this, ee, wc).call(this);
  }, p(this, Da)));
}, "#queuePartialState"), wc = /* @__PURE__ */ a(async function() {
  if (p(this, Yn) || !p(this, Tt)) return;
  const n = p(this, Tt);
  I(this, Tt, null), await M(this, ee, Cc).call(this, n);
}, "#flushPendingState"), cp = /* @__PURE__ */ a(async function() {
  if (!p(this, vt).length) return;
  const n = p(this, vt).reduce((i, r) => (i[r.key] = r.default, i), {});
  I(this, We, n), p(this, xe) !== null && (clearTimeout(p(this, xe)), I(this, xe, null)), I(this, Tt, null), await M(this, ee, Cc).call(this, n);
}, "#resetToDefaults"), kr = /* @__PURE__ */ a(function(n, i = "") {
  zC(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, up).call(this)
  });
}, "#setStatus"), up = /* @__PURE__ */ a(function() {
  return rp(p(this, vt), p(this, We));
}, "#formatStateSummary"), a(Qe, "CriteriaSwitcherApplication"), U(Qe, "APP_ID", `${X}-criteria-switcher`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Sh = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : Sh.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
    ),
    tag: "section",
    window: {
      title: w("EIDOLON.CriteriaSwitcher.Title", "Criteria Switcher"),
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
let Ec = Qe;
const KC = bi(Ec);
let di = null;
function JC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
a(JC, "resolveScene$2");
function XC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
a(XC, "isRendered");
function tl() {
  return XC(di) ? di : (di = null, null);
}
a(tl, "getCriteriaSwitcher");
function dp(e) {
  var i, r, o, s, l;
  const t = JC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Ya(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = tl();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (di = KC({ scene: t }), di.render({ force: !0 }), di);
}
a(dp, "openCriteriaSwitcher");
function fp() {
  const e = tl();
  e && (e.close(), di = null);
}
a(fp, "closeCriteriaSwitcher");
function Lc(e) {
  return tl() ? (fp(), null) : dp(e);
}
a(Lc, "toggleCriteriaSwitcher");
function Ic(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
a(Ic, "elementDepth");
function QC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
a(QC, "getAppTabGroups");
function mp(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
a(mp, "getElementTabGroup");
function ZC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
a(ZC, "countPanelsForGroup");
function ew(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
a(ew, "collectParentTabContainers");
function tw(e, t = null) {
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
  const r = QC(t), o = i.map((l) => {
    const c = mp(l), u = ZC(e, c), d = Ic(l, e), f = c && r.has(c) ? 100 : 0;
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
a(tw, "findTabNav");
function nw(e, t) {
  var s, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = mp(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = ew(e, n).sort((u, d) => d.tabCount - u.tabCount || Ic(u.element, e) - Ic(d.element, e)).map((u) => u.element);
  return [
    (l = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : l.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
a(nw, "findTabBody");
function iw(e, t) {
  var n, i, r, o, s, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
a(iw, "getTabGroup");
function rw(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
a(rw, "setTabButtonContent");
function ow(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
a(ow, "createTabButton");
function sw(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = sg(e);
  return e.insertBefore(i, r ?? null), i;
}
a(sw, "createTabPanel");
function kc(e, t, n, i, r) {
  var l;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (l = e == null ? void 0 : e.tabGroups) == null ? void 0 : l[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
a(kc, "syncTabVisibility");
function Xu(e, t, n, i, r) {
  const o = tw(t, e), s = nw(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const l = iw(o, s);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = ow(o, l, n), o.appendChild(c)), rw(c, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = sw(s, l, n)), aw({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), lw({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), cw(e, o), u;
}
a(Xu, "ensureTileConfigTab");
function aw({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    qu(e, n, t), requestAnimationFrame(() => {
      kc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
a(aw, "bindTileConfigTabActivation");
function lw({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  kc(e, t, n, i, r), requestAnimationFrame(() => {
    kc(e, t, n, i, r);
  });
}
a(lw, "syncTileConfigTabVisibility");
function cw(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
a(cw, "fitNavWidth");
function hp(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(hp, "getTileFiles$1");
function uw(e = []) {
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
a(uw, "createDefaultTileCriteria");
function dw(e, t = {}) {
  var s, l;
  const { allowLegacy: n = !0 } = t, i = hp(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, X, ci);
  if (r) return hi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, li);
  return o ? hi(o, { files: i }) : null;
}
a(dw, "getTileCriteria");
async function gp(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = hp(e), o = hi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ci), await e.unsetFlag(X, li)) : (await e.setFlag(X, ci, null), await e.setFlag(X, li, null)), null;
  if (i) {
    const s = kg(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ci, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li), o;
}
a(gp, "setTileCriteria");
function fw(e) {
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
a(fw, "buildTree");
function mw(e, t) {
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
a(mw, "collapseFolderBranch");
function hw(e, t) {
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
a(hw, "getRuleSummariesForFile");
function gw(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
a(gw, "sanitizeRuleCriteria");
function pp(e) {
  const t = In(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const l = In(e.files, o);
    if (l)
      for (const [c, u] of s.entries()) {
        const d = gw(u.criteria);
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
    normalized: hi(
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
a(pp, "buildTileCriteriaDraft");
function pw(e) {
  var t;
  return ((t = pp(e)) == null ? void 0 : t.normalized) ?? null;
}
a(pw, "exportTileCriteria");
function yp(e) {
  const t = pp(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = kg(t.normalized, { files: e.files }), i = /* @__PURE__ */ a((l) => {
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
a(yp, "analyzeRuleConflicts");
const jo = ["all", "unmapped", "mapped", "conflicts"];
function yw(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(yw, "getTileFiles");
function bw(e, t) {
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
a(bw, "getCriteriaDefinitions");
function Qu(e) {
  var m, g;
  const t = yw(e), n = Gu(t), i = dw(e, { allowLegacy: !0 }) ?? uw(t), r = bw(e, i), o = new Map(r.map((y) => [y.key, y.label])), s = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), l = Dr(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const v = Dr(y.target, t);
    v < 0 || (d.has(v) || d.set(v, []), d.get(v).push({
      id: f,
      criteria: { ...y.criteria ?? {} }
    }), f += 1);
  }
  const h = n.some((y) => y.index === u) ? u : ((g = n[0]) == null ? void 0 : g.index) ?? null;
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
      message: w("EIDOLON.TileCriteria.Ready", "Ready")
    }
  };
}
a(Qu, "buildEditorState");
function nl(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
a(nl, "getRulesForFile");
const bp = Symbol.for("eidolon.tileCriteriaUiState"), vp = D("criteria-engine.tile-editor");
function vw(e) {
  const t = e == null ? void 0 : e[bp];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: jo.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
a(vw, "readUiState");
function Tw(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), jo.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
a(Tw, "applyUiState");
function Tp(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
a(Tp, "preserveUiState");
function Sw(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[bp] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: jo.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
a(Sw, "persistTileCriteriaUiState");
function Ew({ tile: e, app: t = null, section: n }) {
  const i = Qu(e);
  return Tw(i, vw(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
a(Ew, "createTileCriteriaController");
function Cw(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
a(Cw, "selectTileCriteriaFile");
function ww(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
a(ww, "setTileCriteriaDefaultFile");
function Lw(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
a(Lw, "clearTileCriteriaFileRules");
function Iw(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((s) => s.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, nl(n, t).push(r), r;
}
a(Iw, "addTileCriteriaRule");
function kw(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const s = typeof i == "string" ? i.trim() : "";
  if (!s) return !1;
  const l = nl(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[s] = c : delete l.criteria[s], !0;
}
a(kw, "updateTileCriteriaRuleValue");
function Aw(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = nl(i, t), o = r.filter((s) => s.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
a(Aw, "removeTileCriteriaRule");
function Ow(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !jo.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
a(Ow, "setTileCriteriaFilterMode");
function Mw(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
a(Mw, "ensureTileCriteriaFilterMode");
function Nw(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
a(Nw, "setTileCriteriaFilterQuery");
async function _w(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = yp(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: w(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = pw(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: w("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await gp(e.tile, o);
    const s = Qu(e.tile);
    return Tp(t, s), s.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = s, !0;
  } catch (r) {
    return vp.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
a(_w, "saveTileCriteriaController");
async function xw(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await gp(e.tile, null);
    const r = Qu(e.tile);
    return Tp(t, r), r.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return vp.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
a(xw, "clearTileCriteriaController");
function $w(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${s}...${l}`;
}
a($w, "middleEllipsis");
function Dw(e) {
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
      error: (r == null ? void 0 : r.message) ?? w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: /* @__PURE__ */ a(() => !0, "matches")
    };
  }
}
a(Dw, "createRegexFilter");
function Ac(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
a(Ac, "hasRulesForFile");
function Sp(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
a(Sp, "hasConflictForFile");
function Pw(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Ac(e, t.index);
    case "mapped":
      return Ac(e, t.index);
    case "conflicts":
      return Sp(n, t.index);
    case "all":
    default:
      return !0;
  }
}
a(Pw, "matchesFilterMode");
function Fw(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Ac(e, o.index) ? n += 1 : i += 1, Sp(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
a(Fw, "getFilterModeCounts");
function Rw(e) {
  switch (e) {
    case "unmapped":
      return w("EIDOLON.TileCriteria.FilterModeUnmapped", "Unmapped");
    case "mapped":
      return w("EIDOLON.TileCriteria.FilterModeMapped", "Mapped");
    case "conflicts":
      return w("EIDOLON.TileCriteria.FilterModeConflicts", "Clashes");
    case "all":
    default:
      return w("EIDOLON.TileCriteria.FilterModeAll", "All");
  }
}
a(Rw, "getFilterModeLabel");
function Hw(e, t) {
  return jo.map((n) => {
    const i = n === "all" || t[n] > 0, r = w(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: Rw(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
a(Hw, "buildFilterModeViewModels");
function Bw(e, t) {
  const n = Dw(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return Pw(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
a(Bw, "buildFilteredFileEntries");
function qw(e, t, n, i) {
  var h, m;
  const r = hw(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), s = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
  o ? c.push(
    w(
      "EIDOLON.TileCriteria.ConflictFileHint",
      "This file participates in one or more conflicting rules."
    )
  ) : s && c.push(
    w(
      "EIDOLON.TileCriteria.WarningFileHint",
      "This file has potentially redundant rules."
    )
  ), r.length || c.push(
    w(
      "EIDOLON.TileCriteria.UnmappedHint",
      "No criteria rules map to this file."
    )
  );
  const u = t.index === e.defaultIndex, d = r.slice(0, 2), f = [];
  u && f.push({
    kind: "default",
    text: w("EIDOLON.TileCriteria.DefaultBadge", "Default")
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
    title: $w(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : s ? "warning" : "",
    badges: f
  };
}
a(qw, "buildFileRowViewModel");
function Uw(e) {
  var t, n;
  return !((t = e == null ? void 0 : e.errors) != null && t.length) && !((n = e == null ? void 0 : e.warnings) != null && n.length) ? null : e.errors.length ? {
    mode: "error",
    text: w(
      "EIDOLON.TileCriteria.ConflictSummary",
      `${e.errors.length} conflict(s) must be resolved before saving${e.warnings.length ? ` (${e.warnings.length} warning(s))` : ""}.`
    ),
    hint: w(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    )
  } : {
    mode: "warning",
    text: w(
      "EIDOLON.TileCriteria.WarningSummary",
      `${e.warnings.length} potential issue(s) detected.`
    ),
    hint: w(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    )
  };
}
a(Uw, "buildConflictSummaryViewModel");
function jw(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
a(jw, "buildStatusViewModel");
const Oc = "__eidolon_any__", ms = /* @__PURE__ */ new WeakMap(), Ww = D("criteria-engine.rule-editor");
function Vw(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = Oc, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const s = document.createElement("option");
    s.value = o, s.textContent = o, n.appendChild(s);
  }
  return n.value = t ?? Oc, n;
}
a(Vw, "createCriterionSelect");
function Gw(e, t, n, i, r) {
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
    const h = Vw(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Oc ? null : h.value;
      kw(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), s.appendChild(d);
  }
  o.appendChild(s);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = w("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    Aw(i, n, e.id), r();
  }), o.appendChild(l), o;
}
a(Gw, "renderRuleEditor");
function Ep(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
a(Ep, "getDialogOwner");
function zw(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(zw, "findDialogRoot$1");
function Yw(e, t, { renderEditor: n, onRefresh: i }) {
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
  d.classList.add("notes"), d.textContent = `#${o.index + 1} · ${o.path || w("EIDOLON.TileCriteria.UnknownPath", "Unknown path")}`, c.appendChild(d), l.appendChild(c);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__editor-controls");
  const h = document.createElement("button");
  h.type = "button", h.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), r.defaultIndex === o.index ? (h.textContent = w("EIDOLON.TileCriteria.IsDefault", "Default Target"), h.disabled = !0) : (h.textContent = w("EIDOLON.TileCriteria.SetDefault", "Set As Default"), h.addEventListener("click", () => {
    ww(e, o.index), s();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = w("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    Lw(e, o.index), s();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const y = nl(r, o.index);
  if (y.length)
    for (const b of y)
      g.appendChild(Gw(b, r, o.index, e, s));
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = w(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), g.appendChild(b);
  }
  l.appendChild(g);
  const v = document.createElement("button");
  return v.type = "button", v.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), v.textContent = w("EIDOLON.TileCriteria.AddRule", "Add Rule"), v.disabled = !r.criteriaDefinitions.length, v.addEventListener("click", () => {
    Iw(e, o.index), s();
  }), l.appendChild(v), l;
}
a(Yw, "buildRuleEditorContent");
function Kw(e, t, { renderEditor: n } = {}) {
  var h, m, g, y;
  const i = Ep(e);
  if (!i) return;
  const r = ms.get(i);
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
  ms.set(i, o);
  const s = /* @__PURE__ */ a(() => {
    ms.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ a(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      Yw(o.controller, o.fileIndex, {
        renderEditor: o.renderEditor,
        onRefresh: l
      })
    );
  }, "refreshDialog");
  o.refresh = l;
  const c = w("EIDOLON.TileCriteria.EditorTitle", "Edit Tile Criteria Rules"), u = '<div class="eidolon-tile-criteria-editor-host"></div>', d = w("EIDOLON.TileCriteria.CloseEditor", "Close"), f = (y = (g = (m = globalThis.foundry) == null ? void 0 : m.applications) == null ? void 0 : g.api) == null ? void 0 : y.DialogV2;
  if (typeof (f == null ? void 0 : f.wait) == "function") {
    f.wait({
      window: { title: c },
      content: u,
      buttons: [{ action: "close", label: d, default: !0 }],
      render: /* @__PURE__ */ a((...v) => {
        var S;
        const b = zw(v), T = (S = b == null ? void 0 : b.querySelector) == null ? void 0 : S.call(b, ".eidolon-tile-criteria-editor-host");
        T instanceof HTMLElement && (o.host = T, l());
      }, "render"),
      close: s,
      rejectClose: !1
    }).catch((v) => {
      Ww.warn("Rule editor dialog failed.", { error: v }), s();
    });
    return;
  }
  s();
}
a(Kw, "openTileCriteriaRuleEditorDialog");
function Hf(e) {
  var i;
  const t = Ep(e);
  if (!t) return;
  const n = ms.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
a(Hf, "refreshOpenTileCriteriaRuleEditor");
function Cp(e, t, n, i, r, o) {
  const s = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of s) {
    const u = mw(c, e.folders.get(c));
    r.appendChild(Jw(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(Xw(l, t, n, i, o));
}
a(Cp, "renderTileCriteriaTreeNode");
function Jw(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const s = document.createElement("div");
  s.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), s.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, s.appendChild(c), o.appendChild(s);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, Cp(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
a(Jw, "renderFolderNode");
function Xw(e, t, n, i, r) {
  const o = document.createElement("li"), s = document.createElement("ul");
  s.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    s.appendChild(Qw(l, t, n, i, r));
  return o.appendChild(s), o;
}
a(Xw, "renderFileList");
function Qw(e, t, n, i, r) {
  const o = e.entry, s = qw(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), s.conflictMode === "error" ? c.classList.add("has-conflict") : s.conflictMode === "warning" && c.classList.add("has-warning"), c.title = s.tooltip, s.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    Cw(n, o.index), r(), Kw(n, o.index, { renderEditor: r });
  }), Zw(c, s), l.appendChild(c), l;
}
a(Qw, "renderFileItem");
function Zw(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const s = Bf(t.indexBadge, "meta");
  s.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(s), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(Bf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
a(Zw, "appendFileRowContent");
function Bf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
a(Bf, "createTileCriteriaBadge");
function eL(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const s = Fw(e, n);
  Mw(t, s);
  const l = Hw(e, s), c = Bw(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const S of l) {
    const E = document.createElement("button");
    E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), E.dataset.mode = S.mode, E.textContent = S.label, E.disabled = !S.isApplicable, S.isApplicable || (E.dataset.tooltip = S.tooltip, E.title = S.tooltip), S.isActive ? (E.classList.add("is-active"), E.setAttribute("aria-pressed", "true")) : E.setAttribute("aria-pressed", "false"), E.addEventListener("click", () => {
      Ow(t, S.mode) && (r == null || r());
    }), d.appendChild(E);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = w("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (S) => {
    S.stopPropagation(), S.key === "Enter" && S.preventDefault();
  }), h.addEventListener("keyup", (S) => {
    S.stopPropagation();
  }), h.addEventListener("change", (S) => {
    S.stopPropagation();
  }), h.addEventListener("input", (S) => {
    S.stopPropagation();
    const E = h.selectionStart ?? h.value.length, A = h.selectionEnd ?? E;
    Nw(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const C = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (C instanceof HTMLInputElement) {
        C.focus();
        try {
          C.setSelectionRange(E, A);
        } catch {
        }
      }
    });
  }), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("eidolon-tile-criteria__toolbar-actions");
  const g = document.createElement("button");
  g.type = "button";
  const y = w("EIDOLON.TileCriteria.Save", "Save Rules");
  g.classList.add("control", "ui-control", "eidolon-tile-criteria__toolbar-action", "icon-only"), g.dataset.tooltip = y, g.setAttribute("aria-label", y), g.title = y, g.innerHTML = '<i class="fa-solid fa-floppy-disk" inert=""></i>', g.disabled = n.errors.length > 0, g.addEventListener("click", () => {
    var S;
    (S = i.onSave) == null || S.call(i);
  }), m.appendChild(g);
  const v = document.createElement("button");
  v.type = "button";
  const b = w("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (v.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), v.dataset.tooltip = b, v.setAttribute("aria-label", b), v.title = b, v.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', v.addEventListener("click", () => {
    var S;
    (S = i.onClear) == null || S.call(i);
  }), m.appendChild(v), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const S = document.createElement("p");
    S.classList.add("notes", "eidolon-tile-criteria__filter-error"), S.textContent = `${w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(S);
  }
  const T = document.createElement("div");
  if (T.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const S = document.createElement("ul");
      S.classList.add("eidolon-tile-criteria__tree"), Cp(fw(c.entries), e, t, n, S, r), T.appendChild(S);
    } else {
      const S = document.createElement("p");
      S.classList.add("notes"), S.textContent = w("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), T.appendChild(S);
    }
  else {
    const S = document.createElement("p");
    S.classList.add("notes"), S.textContent = w("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), T.appendChild(S);
  }
  return o.appendChild(T), o;
}
a(eL, "renderTileCriteriaTreePanel");
function hs(e) {
  const { section: t, state: n } = e, i = yp(n);
  Sw(e), t.replaceChildren();
  const r = /* @__PURE__ */ a(async () => {
    const c = await _w(e);
    hs(e), c && Hf(e);
  }, "handleSave"), o = /* @__PURE__ */ a(async () => {
    const c = await xw(e);
    hs(e), c && Hf(e);
  }, "handleClear");
  t.appendChild(
    eL(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ a(() => hs(e), "renderEditor")
    })
  );
  const s = Uw(i);
  if (s) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = s.mode, u.textContent = s.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = s.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = jw(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
a(hs, "renderTileCriteriaEditor");
function tL(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = Ew({
    app: t,
    tile: e,
    section: n
  });
  return hs(i), i;
}
a(tL, "createTileCriteriaEditor");
const _s = "eidolon-tile-criteria", nL = "fa-solid fa-sliders", iL = "monks-active-tiles", rL = D("criteria-engine.tile-config-controls");
function oL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
a(oL, "getTileDocument");
function sL(e, t) {
  return Xu(
    e,
    t,
    _s,
    w("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    nL
  );
}
a(sL, "ensureTileCriteriaTab");
function aL(e, t) {
  var i;
  return [
    he(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    he(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
a(aL, "resolveTileConfigRoot");
function lL() {
  var e;
  return ((e = game.modules.get(iL)) == null ? void 0 : e.active) === !0;
}
a(lL, "isMattActive");
function cL(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${_s}']`).forEach((t) => t.remove());
}
a(cL, "removeInjectedTileCriteria");
function uL() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, l, c;
    const n = aL(e, t);
    if (!n) return;
    const i = oL(e);
    if (!i || (cL(n), !lL()))
      return;
    if (!Ho()) {
      (s = n.querySelector(`.item[data-tab='${_s}']`)) == null || s.remove(), (l = n.querySelector(`.tab[data-tab='${_s}']`)) == null || l.remove();
      return;
    }
    const r = tL(i, e), o = sL(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    rL.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
a(uL, "registerTileCriteriaConfigControls");
const dL = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], fL = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function mL() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(dL) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((s) => !fL.includes(s)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const s of o)
      s != null && s._id && t.push(s._id);
  }
  return t;
}
a(mL, "buildLightControlsMap");
function hL() {
  _g(mL);
}
a(hL, "registerCheckboxLightProvider");
const wp = D("criteria"), gL = le("criteria-engine", { logger: wp });
function pL(e) {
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
a(pL, "toList");
function yL(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
a(yL, "hasTool");
function bL(e, t) {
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
a(bL, "addTool");
function vL() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = pL(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (yL(n, "eidolonCriteriaSwitcher") || bL(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Ya(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ a(() => Lc(), "onClick")
    }));
  });
}
a(vL, "registerSceneControlButton");
function Er(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
a(Er, "hasOwnPath");
function TL() {
  const e = /* @__PURE__ */ a((i, r = null) => {
    i && zE(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ a((i, r = null) => {
    i && SC(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Er(r, `flags.${X}.tileCriteria`) || Er(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ a((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const s = Er(o, `flags.${X}.presets`), l = i === "AmbientLight" && Er(o, `flags.${X}.lightCriteria`), c = i === "Wall" && Er(o, `flags.${X}.wallCriteria`);
      !s && !l && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
a(TL, "registerCriteriaCacheInvalidationHooks");
function SL() {
  return gL.run(() => {
    AC(), hL(), vL(), uL(), TL(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ a(() => {
          var n, i, r;
          return Ya(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (Lc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = tl();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...WC,
        openCriteriaSwitcher: dp,
        closeCriteriaSwitcher: fp,
        toggleCriteriaSwitcher: Lc
      }, wp.info("Criteria engine API registered."));
    });
  });
}
a(SL, "registerCriteriaEngineHooks");
SL();
function Lp(e, t) {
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
a(Lp, "getPersistedEmbeddedDocument");
const Wo = "__eidolon_default__";
function Ip(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
a(Ip, "buildCriteriaCategoryNameLookup");
function kp(e, t, n = [], {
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
a(kp, "formatCriteriaMappingOptionLabel");
function EL(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && Ap(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [l, c] of r)
      if ((s == null ? void 0 : s[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
a(EL, "filterCriteriaMappingsByCriteria");
function Ap(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
a(Ap, "isCriteriaMappingStaleForScene");
function xs(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = vi(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
a(xs, "findCriteriaMappingIdByCategories");
function En(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
a(En, "getCriteriaMappingById");
function Mc(e, { baseSelectValue: t = Wo } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = xs(e, n.categories);
    if (i) return i;
  }
  return "";
}
a(Mc, "resolveInitialCriteriaMappingSelection");
function CL(e, t, {
  baseSelectValue: n = Wo,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), s = r && r !== n ? !!En(e, r) : !1, l = !r || (r === n ? !o : !s);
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
a(CL, "buildCriteriaMappingSwitcherState");
const wL = D("criteria-engine.mapping-selection");
async function Op({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = Wo,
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
    const s = En(t, n);
    return s ? await i(e, {
      mappingId: s.id,
      categories: s.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (s) {
    return wL.warn("Failed to persist mapping selection.", { warningMessage: o, error: s }), null;
  }
}
a(Op, "persistCriteriaMappingSelection");
const yr = "__eidolon_default__";
function LL({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = yr
}) {
  let i = t, r = Mc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ a(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ a((S) => (r = S ?? "", s()), "selectMapping"), c = /* @__PURE__ */ a(() => (o = null, s()), "beginCreate"), u = /* @__PURE__ */ a((S = r) => {
    if (!S || S === n) return null;
    const E = En(i, S);
    return E ? (o = E.id, r = E.id, E) : null;
  }, "beginEdit"), d = /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"), f = /* @__PURE__ */ a(async (S) => (i = await _f(e, S), r = n, o = null, s()), "setBase"), h = /* @__PURE__ */ a((S) => {
    if (!o) return null;
    const E = xs(i, S);
    return E && E !== o ? E : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ a(async ({ categories: S, config: E, replaceExisting: A = !1 }) => (i = o ? await lC(e, o, S, E, {
    replaceExisting: A
  }) : await xf(e, S, E, {}), r = xs(i, S) ?? o ?? "", o = null, s()), "saveMapping"), g = /* @__PURE__ */ a(() => En(i, r), "getSelectedMapping");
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
      var S;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((S = g()) == null ? void 0 : S.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const S = await Op({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: uC,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return S && (i = S), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (S) => {
      if (r === n)
        i = await _f(e, S);
      else if (r) {
        const E = g();
        if (!E) return s();
        i = await xf(e, E.categories, S, {
          label: E.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await cC(e, r), r = "", o = null), s()), "removeSelected")
  };
}
a(LL, "createAmbientLightCriteriaPanelController");
function $s(e, t) {
  var c, u, d;
  const n = t ?? AL(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = gi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? tg(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (IL(r, s), kL(r, s));
  const l = gi(s);
  return $("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
a($s, "captureAmbientLightFormConfig");
async function qf(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && ($("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
a(qf, "applyFormlessProperties");
function IL(e, t) {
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
a(IL, "captureCustomPickerValues");
function kL(e, t) {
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
a(kL, "capturePlainControlValues");
function AL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(AL, "getAmbientLightDocument$1");
const OL = D("light-criteria.form-fields");
function Ds(e, t, n) {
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
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? NL(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? _L(l, o) : l instanceof HTMLInputElement ? ML(l, o) : l instanceof HTMLSelectElement ? xL(l, o) : l instanceof HTMLTextAreaElement && $L(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
a(Ds, "applyConfigToForm");
function Uf(e, t = {}) {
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
a(Uf, "logAppliedColorState");
function ML(e, t) {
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
a(ML, "applyValueToInput");
function NL(e, t) {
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
a(NL, "applyValueToColorPicker");
function _L(e, t) {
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
      OL.error("Range picker commit failed.", d);
    }
  $("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (s == null ? void 0 : s.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && mt(e);
}
a(_L, "applyValueToRangePicker");
function xL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(xL, "applyValueToSelect");
function $L(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a($L, "applyValueToTextarea");
function mt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(mt, "triggerInputChange");
function DL(e, {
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
a(DL, "createCriteriaCategorySelectionList");
function Mp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
a(Mp, "readCriteriaCategorySelections");
function Zu(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(Zu, "resetCriteriaCategorySelections");
function Np(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
a(Np, "setCriteriaCategorySelections");
const jf = D("common.manager-dialog");
function _p({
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
  const h = HL(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = PL(m, { action: r, tooltip: o, iconClass: s });
    const y = FL(m);
    y ? y.before(g) : m.append(g);
  }
  g.onclick = (y) => {
    y.preventDefault(), y.stopPropagation(), ed({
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
a(_p, "ensureManagerHeaderButton");
function ed({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: s = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var y, v, b, T, S, E, A;
  const c = (y = t == null ? void 0 : t.get) == null ? void 0 : y.call(t, e);
  if (c != null && c.rendered) {
    (v = c.bringToTop) == null || v.call(c);
    return;
  }
  const u = /* @__PURE__ */ a((...C) => {
    var N;
    const L = RL(C), k = (N = L == null ? void 0 : L.querySelector) == null ? void 0 : N.call(L, `.${s}`);
    k instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, k.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ a(() => {
    var C;
    n.remove(), n.hidden = !0, (C = t == null ? void 0 : t.delete) == null || C.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${s}"></div>`, h = (S = (T = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : T.api) == null ? void 0 : S.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let C = !1;
      const L = /* @__PURE__ */ a(() => {
        C || (C = !0, d());
      }, "closeOnce");
      (E = t == null ? void 0 : t.set) == null || E.call(t, e, {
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
        jf.warn(o, { error: k }), L();
      });
      return;
    } catch (C) {
      jf.warn(o, { error: C }), d();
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
      render: /* @__PURE__ */ a((...C) => u(...C), "render"),
      close: d
    },
    {
      width: 640,
      resizable: !0
    }
  );
  (A = t == null ? void 0 : t.set) == null || A.call(t, e, g), g.render(!0);
}
a(ed, "openManagerDialog");
function PL(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
a(PL, "createHeaderActionControl");
function FL(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
a(FL, "findHeaderInsertAnchor");
function RL(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(RL, "findDialogRoot");
function HL(e, t) {
  var i;
  const n = he(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
a(HL, "resolveApplicationRoot");
const xp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function BL({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  _p({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: w("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: xp,
    onBeforeAttach: $p
  });
}
a(BL, "ensureAmbientLightCriteriaManagerHeaderButton");
function qL({ app: e, fieldset: t, registry: n }) {
  ed({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: xp,
    onBeforeAttach: $p
  });
}
a(qL, "openAmbientLightCriteriaManagerDialog");
function $p(e) {
  if (!(e instanceof HTMLElement) || e.dataset.managerLayout === "true") return;
  e.dataset.managerLayout = "true", e.classList.add("is-manager");
  const t = e.querySelector("legend"), n = e.querySelector("p.notes:not(.eidolon-light-criteria__status)"), i = e.querySelector(".eidolon-light-criteria__controls"), r = e.querySelector(".eidolon-light-criteria__status"), o = e.querySelector(".eidolon-light-criteria__creation"), s = Array.from(e.querySelectorAll(".eidolon-light-criteria__warning")), l = document.createElement("div");
  l.classList.add("eidolon-light-criteria-manager");
  const c = document.createElement("section");
  c.classList.add("eidolon-light-criteria-manager__section", "is-top"), l.appendChild(c);
  const u = document.createElement("section");
  u.classList.add("eidolon-light-criteria-manager__section", "is-bottom"), l.appendChild(u);
  const d = document.createElement("div");
  if (d.classList.add("eidolon-light-criteria-manager__header"), d.textContent = w("EIDOLON.LightCriteria.ManagerHeader", "Base State"), c.appendChild(d), r && c.appendChild(r), i && c.appendChild(i), s.length) {
    const h = document.createElement("div");
    h.classList.add("eidolon-light-criteria-manager__warnings");
    for (const m of s) h.appendChild(m);
    c.appendChild(h);
  }
  const f = document.createElement("div");
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = w("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), td(e, o);
}
a($p, "applyAmbientLightCriteriaManagerLayout");
function td(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
a(td, "syncAmbientLightCriteriaManagerSectionVisibility");
function Wf({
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
  l && (l.restoreConfig = $s(e, s), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Ds(e, o, d), c === "retarget" && (u != null && u.categories) ? Np(r, u.categories) : Zu(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? w(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : w(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? w("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), td(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
a(Wf, "openAmbientLightCriteriaMappingEditor");
function Ps({
  fieldset: e,
  creationSection: t,
  createButton: n,
  stateEntry: i
}) {
  i && (i.restoreConfig = null, i.editorMode = "create", i.editingMappingId = null), t.hidden = !0, n.setAttribute("aria-expanded", "false");
  const r = t.querySelector("p.notes");
  r instanceof HTMLElement && (r.textContent = w(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const o = t.querySelector('button[data-action="save-mapping"]');
  o instanceof HTMLButtonElement && (o.textContent = w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), td(e, t), requestAnimationFrame(() => {
    var s, l;
    (l = (s = i == null ? void 0 : i.app) == null ? void 0 : s.setPosition) == null || l.call(s, { height: "auto" });
  });
}
a(Ps, "hideAmbientLightCriteriaMappingEditor");
function Dp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const s = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = s ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
a(Dp, "updateCriteriaMappingStatus");
function UL(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), s = o && n;
  e.disabled = !s, e.title = s ? "" : o ? r : i;
}
a(UL, "updateCriteriaMappingCreateButtonState");
function Pp(e, {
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
a(Pp, "appendCriteriaMappingAvailabilityWarning");
function Fp(e, {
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
  const h = DL(e, {
    classBase: t,
    unnamedCategoryLabel: i,
    placeholderLabel: r
  });
  d.appendChild(h);
  const m = document.createElement("div");
  m.classList.add(`${t}__creation-actions`), d.appendChild(m);
  const g = document.createElement("button");
  g.type = "button", c && (g.dataset.action = c), g.classList.add(`${t}__button`, "primary"), g.textContent = o, m.appendChild(g);
  const y = document.createElement("button");
  return y.type = "button", u && (y.dataset.action = u), y.classList.add(`${t}__button`, "secondary"), y.textContent = s, m.appendChild(y), {
    section: d,
    intro: f,
    categoryList: h,
    saveButton: g,
    cancelButton: y
  };
}
a(Fp, "createCriteriaMappingCreationSection");
function jL(e, {
  classBase: t,
  headingLabel: n,
  unnamedCategoryLabel: i,
  anyLabel: r,
  clearLabel: o
}) {
  var g, y;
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
    const T = document.createElement("span");
    T.classList.add(`${t}__filter-name`), T.textContent = (y = (g = v.name) == null ? void 0 : g.trim) != null && y.call(g) ? v.name.trim() : i, b.appendChild(T);
    const S = document.createElement("select");
    S.dataset.filterCategoryId = v.id, S.classList.add(`${t}__filter-select`);
    const E = document.createElement("option");
    E.value = "", E.textContent = r, S.appendChild(E);
    for (const A of v.values ?? []) {
      const C = document.createElement("option");
      C.value = A, C.textContent = A, S.appendChild(C);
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
a(jL, "createCriteriaMappingFilterControls");
function WL(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
a(WL, "readCriteriaMappingFilterSelections");
function VL(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(VL, "resetCriteriaMappingFilterSelections");
function GL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
a(GL, "updateCriteriaMappingFilterMeta");
function Rr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
a(Rr, "addClassNames");
function Rp({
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
  Rr(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = Vf({
    classNames: r,
    ...s
  });
  f.appendChild(h);
  const m = Vf({
    classNames: r,
    ...l
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return Rr(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
a(Rp, "createCriteriaMappingPanelShell");
function Hp({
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
  moreActionsLabel: y,
  filterElement: v = null,
  selectAction: b = null,
  applyAction: T = null,
  menuAction: S = null,
  menuItems: E = []
}) {
  const A = document.createElement("div");
  Rr(A, t);
  const C = document.createElement("div");
  C.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, C.appendChild(L), (v == null ? void 0 : v.nodeType) === 1 && C.appendChild(v);
  const k = document.createElement("div");
  k.classList.add(r), C.appendChild(k);
  const N = document.createElement("select");
  N.id = e, N.classList.add(o), b && (N.dataset.action = b), k.appendChild(N);
  const x = document.createElement("button");
  x.type = "button", T && (x.dataset.action = T), x.classList.add(s, "secondary"), x.textContent = m, k.appendChild(x);
  const { actionsMenu: P, actionsSummary: F, buttons: j } = zL({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: y,
    menuAction: S,
    menuItems: E
  });
  k.appendChild(P), A.appendChild(C);
  const R = document.createElement("p");
  return Rr(R, f), R.textContent = g, A.appendChild(R), {
    switcherRegion: A,
    switcher: C,
    switcherEmptyState: R,
    switcherControls: k,
    mappingSelect: N,
    applyButton: x,
    actionsMenu: P,
    actionsSummary: F,
    menuButtons: j
  };
}
a(Hp, "createCriteriaMappingSwitcherPanel");
function Vf({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), Rr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
a(Vf, "createPanelButton");
function zL({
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
a(zL, "createCriteriaMappingActionsMenu");
function YL({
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
  } = Rp({
    fieldsetClasses: "eidolon-light-criteria",
    legendText: w("EIDOLON.LightCriteria.Legend", "Scene Criteria Lighting"),
    descriptionText: w(
      "EIDOLON.LightCriteria.Description",
      "Capture a base lighting state, then map criteria values to lighting configurations."
    ),
    controlsClassName: "eidolon-light-criteria__controls",
    buttonClassName: "eidolon-light-criteria__button",
    statusClassNames: ["notes", "eidolon-light-criteria__status"],
    setBaseButton: {
      label: w("EIDOLON.LightCriteria.SetBase", "Set Base"),
      action: "make-default"
    },
    createButton: {
      label: w("EIDOLON.LightCriteria.CreateMapping", "Add Criteria Mapping"),
      action: "create-mapping",
      ariaExpanded: !1
    }
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = KL(i), d = JL(c, u.filterDetails);
  Pp(r, {
    categories: n,
    categoriesWithValues: i,
    className: "eidolon-light-criteria__warning",
    noCategoriesText: w(
      "EIDOLON.LightCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven lighting."
    ),
    noValuesText: w(
      "EIDOLON.LightCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    )
  });
  const f = XL(i);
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
a(YL, "createAmbientLightCriteriaPanelElements");
function KL(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = jL(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: w("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: w("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: w("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
a(KL, "createAmbientLightCriteriaFilterControls");
function JL(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: s,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = Hp({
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
    selectLabel: w("EIDOLON.LightCriteria.SelectLabel", "Criteria Mapping"),
    applyLabel: w("EIDOLON.LightCriteria.ApplyButton", "Apply"),
    emptyStateText: w(
      "EIDOLON.LightCriteria.ActiveRequiresBase",
      "Set Base Lighting to enable mapping selection and actions."
    ),
    moreActionsLabel: w("EIDOLON.LightCriteria.MoreActions", "More actions"),
    filterElement: t,
    selectAction: "select-mapping",
    applyAction: "apply-selected-mapping",
    menuAction: "mapping-actions-menu",
    menuItems: [
      {
        key: "update",
        action: "update-selected-mapping",
        label: w(
          "EIDOLON.LightCriteria.UpdateSelected",
          "Save current config to selected"
        )
      },
      {
        key: "editCriteria",
        action: "edit-selected-mapping-criteria",
        label: w(
          "EIDOLON.LightCriteria.EditSelectedCriteria",
          "Edit selected mapping criteria"
        )
      },
      {
        key: "remove",
        action: "remove-selected-mapping",
        danger: !0,
        label: w("EIDOLON.LightCriteria.RemoveSelected", "Delete selected mapping")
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
a(JL, "createAmbientLightCriteriaSwitcherPanel");
function XL(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = Fp(e, {
    classBase: "eidolon-light-criteria",
    description: w(
      "EIDOLON.LightCriteria.CreateDescription",
      "Assign scene criteria values to map the current configuration."
    ),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    categoryPlaceholderLabel: w("EIDOLON.LightCriteria.IgnoreCategory", "Ignore"),
    saveLabel: w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping"),
    cancelLabel: w("EIDOLON.LightCriteria.Cancel", "Cancel"),
    includeSectionDataset: !0,
    saveAction: "save-mapping",
    cancelAction: "cancel-create"
  });
  return { creationSection: t, categoryList: n, saveMappingButton: i, cancelMappingButton: r };
}
a(XL, "createAmbientLightCriteriaCreationSection");
async function Bp({ title: e, content: t, defaultYes: n = !1 }) {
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
a(Bp, "confirmDialog");
function qp(e, t, n, i, {
  baseSelectValue: r = Wo,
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
  const g = typeof i == "string" ? i : "", y = !!(t != null && t.base), v = Array.isArray(s) ? s.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], b = e.value;
  e.innerHTML = "";
  const T = document.createElement("option");
  T.value = "", T.textContent = l, T.disabled = y, e.appendChild(T);
  const S = document.createElement("option");
  S.value = r, S.textContent = c, S.disabled = !y, e.appendChild(S), v.slice().sort((L, k) => {
    var P, F;
    const N = Al(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), x = Al(k, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return N.localeCompare(x, ((F = (P = globalThis.game) == null ? void 0 : P.i18n) == null ? void 0 : F.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((L) => {
    if (!(L != null && L.id)) return;
    const k = document.createElement("option");
    k.value = L.id;
    const N = Al(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(L) ? (k.textContent = `${m}${N}`, k.style.fontStyle = "italic", k.dataset.stale = "true") : k.textContent = N, e.appendChild(k);
  });
  const E = new Set(
    Array.from(e.options).filter((L) => !L.disabled).map((L) => L.value)
  ), A = y && b === "" ? "" : b, C = g || (f && E.has(A) ? A : "");
  C && E.has(C) ? e.value = C : y ? e.value = r : e.value = "";
}
a(qp, "populateCriteriaMappingSelector");
function Al(e, t, n, i) {
  return kp(e, t, n, i);
}
a(Al, "formatMappingLabel");
function Up({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s,
  baseSelectValue: l = Wo,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = CL(s, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
a(Up, "syncCriteriaMappingSwitcherControls");
function jp({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
a(jp, "syncCriteriaMappingActiveVisibility");
const Wp = yr;
async function QL() {
  return Bp({
    title: w("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
a(QL, "confirmAmbientLightCriteriaConflict");
async function ZL() {
  return Bp({
    title: w("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
a(ZL, "confirmAmbientLightCriteriaMappingRemoval");
function Nc(e, t) {
  Dp(e, t, {
    baseReadyLabel: w("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: w(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: w("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
a(Nc, "updateAmbientLightCriteriaStatusLine");
function eI(e, { state: t, hasCategories: n }) {
  UL(e, {
    state: t,
    hasCategories: n,
    noBaseTitle: w(
      "EIDOLON.LightCriteria.CreateDisabledNoBase",
      "Save a base lighting state before creating criteria mappings."
    ),
    noCategoriesTitle: w(
      "EIDOLON.LightCriteria.CreateDisabledNoCategories",
      "Add scene criteria with values before creating mappings."
    )
  });
}
a(eI, "updateAmbientLightCriteriaCreateButtonState");
function tI({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  Up({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: Wp,
    allowBaseUpdateWithoutBase: !0
  });
}
a(tI, "syncAmbientLightCriteriaMappingSwitcherState");
function nI(e) {
  return Ip(e, {
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(nI, "buildAmbientLightCriteriaCategoryNameLookup");
function iI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  GL(
    e,
    { totalCount: t, visibleCount: n, hasFilters: i, activeFilterCount: r },
    {
      allLabel: w("EIDOLON.LightCriteria.FilterSummaryAll", "All ({count})"),
      activeLabel: w(
        "EIDOLON.LightCriteria.FilterSummaryActive",
        "{active} filters · {visible}/{total}"
      )
    }
  );
}
a(iI, "updateAmbientLightCriteriaMappingFilterMeta");
function rI(e, t, n, i, r = {}) {
  qp(e, t, n, i, {
    baseSelectValue: Wp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: w("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ a((o) => Ap(o, n), "isStaleMapping")
  });
}
a(rI, "populateAmbientLightCriteriaMappingSelector");
function _c(e, t, n = []) {
  return kp(e, t, n, {
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(_c, "formatAmbientLightCriteriaMappingOptionLabel");
function xc({ switcher: e, emptyState: t, state: n }) {
  jp({ switcher: e, emptyState: t, state: n });
}
a(xc, "syncAmbientLightCriteriaActiveMappingVisibility");
const Ol = yr;
function oI({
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
    mappingSelect: y,
    applyMappingButton: v,
    creationSection: b
  } = r, T = /* @__PURE__ */ a(async () => {
    var C, L, k, N, x, P, F, j, R, W, G, q, B, ce, Z;
    const S = y.value ?? "";
    if (!S) {
      (L = (C = ui.notifications) == null ? void 0 : C.warn) == null || L.call(
        C,
        w(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(l.selectedMapping);
      return;
    }
    if (S === Ol) {
      const ue = c();
      if (!(ue != null && ue.base)) {
        (N = (k = ui.notifications) == null ? void 0 : k.warn) == null || N.call(
          k,
          w(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      Ps({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ds(e, t, ue.base), await qf(n, ue.base), i.selectMapping(Ol), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Uf(t, {
        mappingId: Ol,
        color: ((F = (P = (x = c()) == null ? void 0 : x.base) == null ? void 0 : P.config) == null ? void 0 : F.color) ?? null
      }), (R = (j = ui.notifications) == null ? void 0 : j.info) == null || R.call(
        j,
        w(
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
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), l.selectedMapping = "", f(l.selectedMapping);
      return;
    }
    Ps({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ds(e, t, E.config), await qf(n, E.config), i.selectMapping(E.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Uf(t, {
      mappingId: E.id,
      color: ((B = (q = E.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const A = _c(
      E,
      o,
      s
    );
    (Z = (ce = ui.notifications) == null ? void 0 : ce.info) == null || Z.call(
      ce,
      w(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", A)
    ), h();
  }, "applySelectedMapping");
  v.addEventListener("click", () => {
    T();
  }), y.addEventListener("keydown", (S) => {
    S.key === "Enter" && (S.preventDefault(), T());
  });
}
a(oI, "bindAmbientLightCriteriaApplyActions");
const Gf = yr, sI = D("light-criteria.editor-actions");
function aI({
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
    createButton: y,
    statusLine: v,
    editCriteriaButton: b,
    removeMappingButton: T,
    creationSection: S,
    categoryList: E,
    saveMappingButton: A,
    cancelMappingButton: C
  } = r;
  y.addEventListener("click", () => {
    var k, N, x, P;
    const L = c();
    if (!(L != null && L.base)) {
      (N = (k = ui.notifications) == null ? void 0 : k.warn) == null || N.call(
        k,
        w(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (o.length === 0) {
      (P = (x = ui.notifications) == null ? void 0 : x.warn) == null || P.call(
        x,
        w(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    i.beginCreate(), u(), Wf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: S,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "create",
      mapping: null,
      preloadConfig: c().base
    });
  }), b.addEventListener("click", () => {
    var N, x, P, F;
    const L = l.selectedMapping;
    if (!L || L === Gf) {
      (x = (N = ui.notifications) == null ? void 0 : N.warn) == null || x.call(
        N,
        w(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    i.selectMapping(L);
    const k = i.beginEdit(L);
    if (!k) {
      (F = (P = ui.notifications) == null ? void 0 : P.warn) == null || F.call(
        P,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), qL({ app: e, fieldset: h, registry: s }), Wf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: S,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: k,
      preloadConfig: k.config
    });
  }), A.addEventListener("click", async () => {
    var k, N, x, P, F, j, R, W, G, q;
    const L = Mp(E);
    if (!L) {
      (N = (k = ui.notifications) == null ? void 0 : k.warn) == null || N.call(
        k,
        w(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    A.disabled = !0;
    try {
      const B = $s(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ue = i.findConflictForCategories(L);
        let ie = !1;
        if (ue && (ie = await QL(), !ie)) {
          A.disabled = !1;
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
        }), (F = (P = ui.notifications) == null ? void 0 : P.info) == null || F.call(
          P,
          w(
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
          w(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const ce = c();
      Nc(v, ce), xc({
        switcher: m,
        emptyState: g,
        state: ce
      }), d(l.selectedMapping), Ps({ fieldset: h, creationSection: S, createButton: y, stateEntry: l }), f();
    } catch (B) {
      sI.error("Failed to persist light criteria mapping.", B, {
        lightId: (n == null ? void 0 : n.id) ?? (n == null ? void 0 : n._id) ?? null
      }), (q = (G = ui.notifications) == null ? void 0 : G.error) == null || q.call(
        G,
        w(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      A.disabled = !1;
    }
  }), C.addEventListener("click", () => {
    l != null && l.restoreConfig && Ds(e, t, l.restoreConfig), Ps({ fieldset: h, creationSection: S, createButton: y, stateEntry: l });
  }), T.addEventListener("click", async () => {
    var x, P;
    const L = l.selectedMapping;
    if (!L || L === Gf || !await ZL()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const N = c();
    Nc(v, N), xc({
      switcher: m,
      emptyState: g,
      state: N
    }), d(l.selectedMapping), f(), (P = (x = ui.notifications) == null ? void 0 : x.info) == null || P.call(
      x,
      w("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
a(aI, "bindAmbientLightCriteriaEditorActions");
const zf = yr, Yf = D("light-criteria.update-actions");
function lI({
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
    updateMappingButton: y
  } = r, v = /* @__PURE__ */ a(async () => {
    var T, S, E, A, C, L, k, N, x, P, F, j, R, W, G, q, B, ce;
    const b = l.selectedMapping;
    if (!b) {
      (S = (T = ui.notifications) == null ? void 0 : T.warn) == null || S.call(
        T,
        w(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }
    y.disabled = !0;
    try {
      const Z = $s(e, t);
      if (b === zf)
        await i.updateSelected(Z), u(), $("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((E = Z == null ? void 0 : Z.config) == null ? void 0 : E.color) ?? null
        }), (C = (A = ui.notifications) == null ? void 0 : A.info) == null || C.call(
          A,
          w(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = zf;
      else {
        i.selectMapping(b);
        const ue = i.getSelectedMapping();
        if (!ue) {
          (k = (L = ui.notifications) == null ? void 0 : L.warn) == null || k.call(
            L,
            w(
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
          hasColor: !!((N = Z == null ? void 0 : Z.config) != null && N.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((x = ie.mappings.find((K) => (K == null ? void 0 : K.id) === b)) == null ? void 0 : x.config) ?? null : null
        });
        const de = En(ie, b), Me = _c(de || ue, o, s);
        $("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: ue.categories,
          updatedColor: ((P = Z == null ? void 0 : Z.config) == null ? void 0 : P.color) ?? null,
          storedColor: ((j = (F = de == null ? void 0 : de.config) == null ? void 0 : F.config) == null ? void 0 : j.color) ?? ((W = (R = ue.config) == null ? void 0 : R.config) == null ? void 0 : W.color) ?? null
        }), (q = (G = ui.notifications) == null ? void 0 : G.info) == null || q.call(
          G,
          w(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", Me)
        ), l.selectedMapping = b;
      }
      d(), f(l.selectedMapping), h();
    } catch (Z) {
      Yf.error("Failed to update light criteria mapping.", Z, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (ce = (B = ui.notifications) == null ? void 0 : B.error) == null || ce.call(
        B,
        w(
          "EIDOLON.LightCriteria.MappingUpdateError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      y.disabled = !1, m();
    }
  }, "updateSelectedMapping");
  y.addEventListener("click", () => {
    v();
  }), g.addEventListener("click", async () => {
    var b, T, S, E, A;
    g.disabled = !0;
    try {
      const C = $s(e, t);
      await i.setBase(C), u(), $("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = C == null ? void 0 : C.config) == null ? void 0 : b.color) ?? null
      }), (S = (T = ui.notifications) == null ? void 0 : T.info) == null || S.call(
        T,
        w(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (C) {
      Yf.error("Failed to store base light criteria state.", C, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (A = (E = ui.notifications) == null ? void 0 : E.error) == null || A.call(
        E,
        w(
          "EIDOLON.LightCriteria.BaseError",
          "Failed to save the base lighting state. Check the console for details."
        )
      );
    } finally {
      g.disabled = !1;
    }
  });
}
a(lI, "bindAmbientLightCriteriaUpdateActions");
function cI({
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
  }, "syncStatusAndControls"), y = /* @__PURE__ */ a((...T) => {
    d.refreshMappingSelector(...T), h = d.getCurrentState();
  }, "refreshMappingSelector"), v = /* @__PURE__ */ a(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ a(() => h, "getCurrentState");
  oI({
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
    refreshMappingSelector: y,
    closeActionsMenu: v
  }), lI({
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
    refreshMappingSelector: y,
    closeActionsMenu: v,
    syncSwitcher: d.syncSwitcher
  }), y(f.selectedMapping), aI({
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
    refreshMappingSelector: y,
    closeActionsMenu: v
  });
}
a(cI, "bindAmbientLightCriteriaPanelCommandActions");
function uI({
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
    applyMappingButton: y,
    actionsMenu: v,
    actionsSummary: b,
    updateMappingButton: T,
    editCriteriaButton: S,
    removeMappingButton: E
  } = n;
  let { state: A } = t.snapshot();
  const C = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, L = /* @__PURE__ */ a(() => A, "getCurrentState"), k = /* @__PURE__ */ a(() => {
    v.open = !1;
  }, "closeActionsMenu"), N = /* @__PURE__ */ a(() => {
    const R = t.snapshot();
    A = R.state, C.selectedMapping = R.selectedMappingId, C.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), x = /* @__PURE__ */ a(() => {
    Nc(u, A), xc({
      switcher: s,
      emptyState: l,
      state: A
    }), eI(c, {
      state: A,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), P = /* @__PURE__ */ a(() => {
    tI({
      mappingSelect: g,
      applyMappingButton: y,
      updateMappingButton: T,
      editCriteriaButton: S,
      removeMappingButton: E,
      actionsMenu: v,
      state: A
    });
  }, "syncSwitcher"), F = /* @__PURE__ */ a((R = C.selectedMapping) => {
    const W = WL(f), G = Array.isArray(A == null ? void 0 : A.mappings) ? A.mappings : [], q = EL(G, W, r), B = Object.keys(W).length;
    C.mappingFilters = W, m.disabled = B === 0, iI(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), rI(
      g,
      A,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), C.selectedMapping = g.value ?? "", t.selectMapping(C.selectedMapping), P(), v.classList.contains("is-disabled") && k();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ a(() => {
    b.addEventListener("click", (R) => {
      v.classList.contains("is-disabled") && (R.preventDefault(), k());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const W = C.selectedMapping;
        F(W), C.selectedMapping !== W && t.persistSelectedMapping().then(() => {
          N();
        });
      });
    }), m.addEventListener("click", () => {
      VL(f);
      const R = C.selectedMapping;
      F(R), d.open = !1, C.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        N();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: C.selectedMapping } = t.selectMapping(g.value ?? "")), P(), t.persistSelectedMapping().then(() => {
        N();
      });
    });
  }, "bindSelectionEvents");
  return x(), {
    stateEntry: C,
    getCurrentState: L,
    closeActionsMenu: k,
    syncControllerSnapshot: N,
    syncStatusAndControls: x,
    syncSwitcher: P,
    refreshMappingSelector: F,
    bindSelectionEvents: j
  };
}
a(uI, "createAmbientLightCriteriaPanelSession");
function dI({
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
  const h = uI({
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
  }), h.bindSelectionEvents(), cI({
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
a(dI, "bindAmbientLightCriteriaPanelActions");
const Kf = /* @__PURE__ */ new WeakMap(), fI = yr, Vp = D("light-criteria.controls");
function mI() {
  Hooks.on("renderAmbientLightConfig", hI), $("LightCriteria | AmbientLightConfig controls registered");
}
a(mI, "registerAmbientLightCriteriaControls");
function hI(e, t) {
  var n;
  fr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = he(t);
    if (!i) return;
    if (!Ho()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    gI(e, i);
  } catch (i) {
    Vp.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    mr();
  }
}
a(hI, "handleAmbientLightConfigRender");
function gI(e, t) {
  var Me;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Me = t == null ? void 0 : t.closest) == null ? void 0 : Me.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = pI(e);
  if (!r) return;
  const o = yI(r);
  $("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = s ? fg(s) : [], c = l.filter(
    (K) => Array.isArray(K == null ? void 0 : K.values) && K.values.length > 0
  ), u = nI(l), d = l.map((K) => typeof (K == null ? void 0 : K.id) == "string" ? K.id : null).filter((K) => !!K), f = o ?? r, h = s ? Oe(s) : [];
  let m = Gg(f);
  const g = fC(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, zg(f, g).catch((K) => {
    Vp.warn("Failed to persist migrated light criteria keys.", { error: K });
  })), $("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((K) => {
      var Sr, lf;
      return {
        id: K.id,
        key: K.key,
        hasColor: !!((lf = (Sr = K.config) == null ? void 0 : Sr.config) != null && lf.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((K) => K.remove());
  const {
    fieldset: v,
    switcherRegion: b,
    switcher: T,
    switcherEmptyState: S,
    makeDefaultButton: E,
    createButton: A,
    statusLine: C,
    filterDetails: L,
    filterGrid: k,
    filterMeta: N,
    clearFiltersButton: x,
    mappingSelect: P,
    applyMappingButton: F,
    actionsMenu: j,
    actionsSummary: R,
    updateMappingButton: W,
    editCriteriaButton: G,
    removeMappingButton: q,
    creationSection: B,
    categoryList: ce,
    saveMappingButton: Z,
    cancelMappingButton: ue
  } = YL({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), v.hidden = !0, BL({
    app: e,
    fieldset: v,
    homeContainer: i,
    registry: Kf
  }), requestAnimationFrame(() => {
    var K;
    (K = e.setPosition) == null || K.call(e, { height: "auto" });
  });
  const ie = o ?? r, de = LL({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: fI
  });
  dI({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: s,
    controller: de,
    elements: {
      fieldset: v,
      switcher: T,
      switcherEmptyState: S,
      makeDefaultButton: E,
      createButton: A,
      statusLine: C,
      filterDetails: L,
      filterGrid: k,
      filterMeta: N,
      clearFiltersButton: x,
      mappingSelect: P,
      applyMappingButton: F,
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
    managerDialogs: Kf
  });
}
a(gI, "enhanceAmbientLightConfig");
function pI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(pI, "getAmbientLightDocument");
function yI(e) {
  return Lp(e, "lights");
}
a(yI, "getPersistedAmbientLightDocument");
const bI = D("light-criteria"), vI = le("light-criteria", { logger: bI });
function TI() {
  return vI.run(() => {
    mI();
  });
}
a(TI, "registerLightCriteriaHooks");
TI();
const il = "__eidolon_default__";
function SI({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = il
}) {
  let i = t, r = Mc(i, { baseSelectValue: n }), o = null;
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
      const T = En(i, b);
      return T ? (o = T.id, r = T.id, T) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"),
    setBase: /* @__PURE__ */ a(async (b) => (i = await $f(e, b), r = n, o = null, s()), "setBase"),
    saveMapping: /* @__PURE__ */ a(async ({ categories: b, config: T }) => (i = o ? await mC(e, o, b, T) : await Df(e, b, T), r = o || (xs(i, b) ?? ""), o = null, s()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ a(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = En(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const b = await Op({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: gC,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (b) => {
      if (r === n)
        i = await $f(e, b);
      else if (r) {
        const T = En(i, r);
        if (!T) return s();
        i = await Df(e, T.categories, b, {
          label: T.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await hC(e, r), r = Mc(i, { baseSelectValue: n }), o = null), s()), "removeSelected")
  };
}
a(SI, "createWallCriteriaPanelController");
function Ml(e, t) {
  var r;
  const n = tg(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return pr({
    door: n.door ?? i.door,
    ds: n.ds ?? i.ds,
    dir: n.dir ?? i.dir,
    light: n.light ?? i.light,
    move: n.move ?? i.move,
    sight: n.sight ?? i.sight,
    sound: n.sound ?? i.sound,
    threshold: n.threshold ?? i.threshold
  });
}
a(Ml, "captureWallFormConfig");
function EI(e, t) {
  const n = Gp(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && CI(o, r);
  }
}
a(EI, "applyWallConfigToForm");
function CI(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(CI, "applyValueToControl");
function Gp(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? Gp(r, o, n) : n[o] = r;
  }
  return n;
}
a(Gp, "flattenObject");
const zp = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function wI({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  _p({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: w("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: zp
  });
}
a(wI, "ensureWallCriteriaManagerHeaderButton");
function LI({ app: e, fieldset: t, registry: n }) {
  ed({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: zp
  });
}
a(LI, "openWallCriteriaManagerDialog");
const Yp = il;
function II({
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
  } = Rp({
    fieldsetClasses: ["eidolon-light-criteria", "eidolon-wall-criteria"],
    legendText: w("EIDOLON.WallCriteria.Legend", "Scene Criteria Walls"),
    descriptionText: w(
      "EIDOLON.WallCriteria.Description",
      "Capture a base wall state, then map criteria values to wall restrictions and door states."
    ),
    controlsClassName: "eidolon-light-criteria__controls",
    buttonClassName: "eidolon-light-criteria__button",
    statusClassNames: ["notes", "eidolon-light-criteria__status"],
    setBaseButton: {
      label: w("EIDOLON.WallCriteria.SetBase", "Set Base")
    },
    createButton: {
      label: w("EIDOLON.WallCriteria.CreateMapping", "Add Criteria Mapping")
    }
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-wall"}-mapping-select`, {
    switcherRegion: u,
    switcher: d,
    switcherEmptyState: f,
    mappingSelect: h,
    applyButton: m,
    actionsMenu: g,
    menuButtons: y
  } = Hp({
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
    selectLabel: w("EIDOLON.WallCriteria.SelectLabel", "Criteria Mapping"),
    applyLabel: w("EIDOLON.WallCriteria.Apply", "Apply"),
    emptyStateText: w(
      "EIDOLON.WallCriteria.ActiveRequiresBase",
      "Set Base Wall State to enable mapping selection and actions."
    ),
    moreActionsLabel: w("EIDOLON.WallCriteria.MoreActions", "More actions"),
    menuItems: [
      {
        key: "update",
        label: w(
          "EIDOLON.WallCriteria.UpdateSelected",
          "Save current config to selected"
        )
      },
      {
        key: "editCriteria",
        label: w(
          "EIDOLON.WallCriteria.EditSelectedCriteria",
          "Edit selected mapping criteria"
        )
      },
      {
        key: "remove",
        danger: !0,
        label: w("EIDOLON.WallCriteria.RemoveSelected", "Delete selected mapping")
      }
    ]
  }), v = y.update, b = y.editCriteria, T = y.remove, {
    section: S,
    categoryList: E,
    saveButton: A,
    cancelButton: C
  } = Fp(i, {
    classBase: "eidolon-light-criteria",
    description: w(
      "EIDOLON.WallCriteria.CreateDescription",
      "Assign scene criteria values to map the current wall configuration."
    ),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category"),
    categoryPlaceholderLabel: w("EIDOLON.WallCriteria.IgnoreCategory", "Ignore"),
    saveLabel: w("EIDOLON.WallCriteria.SaveMapping", "Save Mapping"),
    cancelLabel: w("EIDOLON.WallCriteria.Cancel", "Cancel")
  });
  return Pp(r, {
    categories: n,
    categoriesWithValues: i,
    className: "eidolon-light-criteria__warning",
    noCategoriesText: w(
      "EIDOLON.WallCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven wall states."
    ),
    noValuesText: w(
      "EIDOLON.WallCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    )
  }), r.appendChild(S), {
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
    removeButton: T,
    creationSection: S,
    categoryList: E,
    saveMappingButton: A,
    cancelMappingButton: C
  };
}
a(II, "createWallCriteriaPanelElements");
function kI(e, t) {
  Dp(e, t, {
    baseReadyLabel: w("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: w("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ a((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
a(kI, "updateWallCriteriaStatus");
function AI(e) {
  return Ip(e, {
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(AI, "buildWallCriteriaCategoryNameLookup");
function OI(e, t, n, i, r = {}) {
  qp(e, t, n, i, {
    baseSelectValue: Yp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: w("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: w("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(OI, "populateWallCriteriaMappingSelector");
function Jf({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  Up({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: Yp
  });
}
a(Jf, "syncWallCriteriaMappingSwitcherState");
function MI({ switcher: e, emptyState: t, state: n }) {
  jp({ switcher: e, emptyState: t, state: n });
}
a(MI, "syncWallCriteriaActiveMappingVisibility");
function Xf({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), Np(n, i.categories)) : (e.beginCreate(), Zu(n)), t.hidden = !1;
}
a(Xf, "openWallCriteriaMappingEditor");
function Nl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), Zu(n);
}
a(Nl, "hideWallCriteriaMappingEditor");
const Qf = il;
function NI({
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
  var P;
  const {
    setBaseButton: u,
    createButton: d,
    statusLine: f,
    switcher: h,
    switcherEmptyState: m,
    mappingSelect: g,
    applyButton: y,
    actionsMenu: v,
    updateButton: b,
    editCriteriaButton: T,
    removeButton: S,
    creationSection: E,
    categoryList: A,
    saveMappingButton: C,
    cancelMappingButton: L
  } = o;
  let { state: k, selectedMappingId: N } = r.snapshot();
  const x = /* @__PURE__ */ a(() => {
    ({ state: k, selectedMappingId: N } = r.snapshot()), OI(g, k, s, N, { categoryOrder: l }), N = g.value, r.selectMapping(N), kI(f, k), MI({ switcher: h, emptyState: m, state: k }), Jf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: T,
      removeButton: S,
      actionsMenu: v,
      state: k
    }), E.hidden || Nl({ controller: r, creationSection: E, categoryList: A });
  }, "refresh");
  u.addEventListener("click", async () => {
    const F = Ml(t, n);
    await r.setBase(F), x();
  }), d.addEventListener("click", () => {
    Xf({ controller: r, creationSection: E, categoryList: A });
  }), L.addEventListener("click", () => {
    Nl({ controller: r, creationSection: E, categoryList: A });
  }), C.addEventListener("click", async () => {
    var F, j;
    try {
      const R = Mp(A), W = Ml(t, n);
      await r.saveMapping({ categories: R, config: W }), Nl({ controller: r, creationSection: E, categoryList: A }), x();
    } catch (R) {
      (j = (F = ui.notifications) == null ? void 0 : F.error) == null || j.call(F, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: N } = r.selectMapping(g.value)), Jf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: T,
      removeButton: S,
      actionsMenu: v,
      state: k
    });
  }), y.addEventListener("click", async () => {
    if (!N) return;
    const F = r.getSelectedConfig();
    F && (EI(t, F), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var F, j;
    try {
      const R = Ml(t, n);
      await r.updateSelected(R), x();
    } catch (R) {
      (j = (F = ui.notifications) == null ? void 0 : F.error) == null || j.call(F, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), T.addEventListener("click", () => {
    if (!N || N === Qf) return;
    const F = r.beginEdit(N);
    F && (LI({ app: e, fieldset: i, registry: c }), Xf({ controller: r, creationSection: E, categoryList: A, mapping: F }));
  }), S.addEventListener("click", async () => {
    !N || N === Qf || (await r.removeSelected(), x());
  }), x(), (P = e.setPosition) == null || P.call(e, { height: "auto" });
}
a(NI, "bindWallCriteriaPanelActions");
const _I = "eidolon-wall-criteria", xI = "eidolon-wall-criteria-main-switcher", $I = il, Zf = /* @__PURE__ */ new WeakMap(), Kp = D("wall-criteria.controls");
function DI() {
  Hooks.on("renderWallConfig", PI);
}
a(DI, "registerWallCriteriaControls");
function PI(e, t) {
  const n = he(t);
  if (n && (n.querySelectorAll(`.${_I}, .${xI}`).forEach((i) => i.remove()), !!Ho()))
    try {
      FI(e, n);
    } catch (i) {
      Kp.error("Failed to enhance WallConfig UI.", i);
    }
}
a(PI, "handleWallConfigRender");
function FI(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = RI(e);
  if (!i) return;
  const o = HI(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, l = s ? fg(s) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = AI(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = s ? Oe(s) : [];
  let h = Jg(o);
  const m = yC(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, Xg(o, m).catch((B) => {
    Kp.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: y,
    setBaseButton: v,
    createButton: b,
    statusLine: T,
    switcher: S,
    switcherEmptyState: E,
    mappingSelect: A,
    applyButton: C,
    actionsMenu: L,
    updateButton: k,
    editCriteriaButton: N,
    removeButton: x,
    creationSection: P,
    categoryList: F,
    saveMappingButton: j,
    cancelMappingButton: R
  } = II({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), W = BI(t);
  if (!W) return;
  W.appendChild(y), g.hidden = !0, wI({ app: e, fieldset: g, homeContainer: W, registry: Zf });
  const G = SI({
    wallDocument: o,
    initialState: h,
    baseSelectValue: $I
  });
  NI({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: v,
      createButton: b,
      statusLine: T,
      switcher: S,
      switcherEmptyState: E,
      mappingSelect: A,
      applyButton: C,
      actionsMenu: L,
      updateButton: k,
      editCriteriaButton: N,
      removeButton: x,
      creationSection: P,
      categoryList: F,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: Zf
  });
}
a(FI, "enhanceWallConfig");
function RI(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
a(RI, "getWallDocument");
function HI(e) {
  return Lp(e, "walls");
}
a(HI, "getPersistedWallDocument");
function BI(e) {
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
a(BI, "findMountPoint$2");
const qI = D("wall-criteria"), UI = le("wall-criteria", { logger: qI });
function jI() {
  return UI.run(() => {
    DI();
  });
}
a(jI, "registerWallCriteriaHooks");
jI();
const $c = /* @__PURE__ */ new Map();
let Dc = !1;
const Fs = D("socket");
function nd(e, t) {
  $c.has(e) && Fs.warn("Socket handler already registered; overwriting.", { type: e }), $c.set(e, t);
}
a(nd, "registerSocketHandler");
function Pc(e, t) {
  if (!Dc) {
    Fs.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${_}`, { type: e, payload: t });
}
a(Pc, "emitSocket");
function WI() {
  Dc || (game.socket.on(`module.${_}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = $c.get(t);
    i ? i(n) : Fs.warn("No socket handler for message type.", { type: t });
  }), Dc = !0, Fs.info("Socket initialized.", { channel: `module.${_}` }));
}
a(WI, "initializeSocket");
const Jp = "tween", Xp = "tween-sequence", Fc = "tween-sequence-cancel", se = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), An = Object.freeze({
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
}), Rs = /* @__PURE__ */ new Map(), VI = D("tween.registry");
function gt({ type: e, execute: t, validate: n }) {
  Rs.has(e) && VI.warn("Tween type already registered; overwriting.", { type: e }), Rs.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
a(gt, "registerTweenType");
function br(e) {
  return Rs.get(e);
}
a(br, "getTweenType");
function GI(e, t = {}) {
  const n = br(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
a(GI, "validateTweenEntry");
function Rc() {
  return [...Rs.keys()];
}
a(Rc, "listTweenTypes");
const Pi = {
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
  easeInBounce: /* @__PURE__ */ a((e) => 1 - Pi.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ a((e) => e < 0.5 ? (1 - Pi.easeOutBounce(1 - 2 * e)) / 2 : (1 + Pi.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ a((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ a((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function He(e) {
  if (e && Pi[e])
    return Pi[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
a(He, "resolveEasing");
function id() {
  return ["linear", "easeInOutCosine", ...Object.keys(Pi)];
}
a(id, "listEasingNames");
function Hs(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
a(Hs, "srgbToLinear");
function Fi(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
a(Fi, "linearToSrgb");
function em(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * s - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * s + 0.7827717662 * l - 0.808675766 * c
  ];
}
a(em, "linearRgbToOklab");
function zI(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
a(zI, "oklabToLinearRgb");
function Bs(e) {
  return [e.r, e.g, e.b];
}
a(Bs, "colorToRgb");
function Qp(e, t, n) {
  const i = /* @__PURE__ */ a((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ a((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
a(Qp, "rgbToHex");
function YI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = s + (u - s) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
a(YI, "interpolateHsl");
function KI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Bs(e).map(Hs), [s, l, c] = Bs(t).map(Hs), u = Fi(i + (s - i) * n), d = Fi(r + (l - r) * n), f = Fi(o + (c - o) * n);
  return Qp(u, d, f);
}
a(KI, "interpolateRgb");
function JI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Bs(e).map(Hs), [s, l, c] = Bs(t).map(Hs), [u, d, f] = em(i, r, o), [h, m, g] = em(s, l, c), y = 0.02, v = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let T, S, E;
  if (v < y || b < y)
    T = u + (h - u) * n, S = d + (m - d) * n, E = f + (g - f) * n;
  else {
    const k = Math.atan2(f, d);
    let x = Math.atan2(g, m) - k;
    x > Math.PI && (x -= 2 * Math.PI), x < -Math.PI && (x += 2 * Math.PI), T = u + (h - u) * n;
    const P = v + (b - v) * n, F = k + x * n;
    S = P * Math.cos(F), E = P * Math.sin(F);
  }
  const [A, C, L] = zI(T, S, E);
  return Qp(Fi(A), Fi(C), Fi(L));
}
a(JI, "interpolateOklch");
const Hc = {
  hsl: YI,
  rgb: KI,
  oklch: JI
};
function rd(e = "hsl") {
  return Hc[e] ?? Hc.hsl;
}
a(rd, "getInterpolator");
function ir() {
  return Object.keys(Hc);
}
a(ir, "listInterpolationModes");
const tm = D("tween.executor.light-color");
function XI(e) {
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
  if (e.mode && !ir().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${ir().join(", ")}`
    );
}
a(XI, "validate$7");
async function QI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return tm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = He(d), y = o != null, v = s != null, b = y ? rd(l) : null, T = y ? i.fromString(o) : null;
  if (y && !T.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function S(A) {
    var W, G;
    if (m != null && m.aborted) return !1;
    const C = await fromUuid(A);
    if (!C) return !1;
    const L = C.object;
    if (!L) return !1;
    let k;
    if (y) {
      const q = (W = C.config) == null ? void 0 : W.color;
      q != null && q.valid || tm.warn("Source color invalid; using white.", { id: A }), k = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const N = v ? ((G = C._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, x = { t: 0 }, P = `ambient-hue-tween:${A}`;
    n.terminateAnimation(P), m && m.addEventListener("abort", () => {
      n.terminateAnimation(P);
    }, { once: !0 });
    const F = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ a((q) => {
      const B = {};
      y && (B.color = b(k, T, q)), v && (B.alpha = N + (s - N) * q), C.updateSource({ config: B }), L.initializeLightSource();
    }, "applyFrame");
    F > 0 && (x.t = F / u, j(x.t));
    const R = await n.animate(
      [{ parent: x, attribute: "t", to: 1 }],
      {
        name: P,
        duration: u,
        easing: g,
        time: F,
        ontick: /* @__PURE__ */ a(() => j(x.t), "ontick")
      }
    );
    if (R !== !1) {
      if (m != null && m.aborted) return !1;
      const q = {};
      y && (q.color = T.toHTML()), v && (q.alpha = s), C.updateSource({ config: q }), L.initializeLightSource();
    }
    if (f && R !== !1 && C.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      y && (q.color = k.toHTML(), B["config.color"] = T.toHTML()), v && (q.alpha = N, B["config.alpha"] = s), C.updateSource({ config: q }), await C.update(B);
    }
    return R !== !1;
  }
  return a(S, "animateOne"), (await Promise.all(c.map(S))).every(Boolean);
}
a(QI, "execute$7");
function ZI() {
  gt({ type: "light-color", execute: QI, validate: XI });
}
a(ZI, "registerLightColorTween");
const e0 = D("tween.executor.light-state"), Zt = /* @__PURE__ */ new WeakMap();
function t0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
a(t0, "validate$6");
async function n0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return e0.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: s = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = He(l);
  async function h(g) {
    var C, L, k, N;
    if (d != null && d.aborted) return !1;
    const y = await fromUuid(g);
    if (!y) return !1;
    const v = y.object;
    if (!v) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const T = Zt.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((C = y._source.config) == null ? void 0 : C.alpha) ?? 0.5
    };
    if (Zt.set(y, T), $(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(T)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(L = y._source.config) == null ? void 0 : L.alpha}`), r && !T.hidden || !r && T.hidden)
      return Zt.delete(y), !0;
    const S = T.alpha, E = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, A = /* @__PURE__ */ a((x) => {
      y.updateSource({ config: { alpha: x } }), v.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), v.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const x = { t: 0 };
      E > 0 && (x.t = E / s, A(S * x.t));
      const P = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => A(S * x.t), "ontick")
        }
      );
      return P !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: S } }), await y.update({ hidden: !1 }), $(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(k = y._source.config) == null ? void 0 : k.alpha}`), Zt.delete(y)) : P === !1 || Zt.delete(y), P !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: T.alpha } }), v.initializeLightSource();
      const x = { t: 0 };
      E > 0 && (x.t = E / s, A(S * (1 - x.t)));
      const P = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => A(S * (1 - x.t)), "ontick")
        }
      );
      return P !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: S } }), v.initializeLightSource(), $(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(N = y._source.config) == null ? void 0 : N.alpha}`), Zt.delete(y)) : P === !1 || (y.updateSource({ hidden: !0, config: { alpha: S } }), v.initializeLightSource(), Zt.delete(y)), P !== !1;
    }
  }
  return a(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
a(n0, "execute$6");
function i0() {
  gt({ type: "light-state", execute: n0, validate: t0 });
}
a(i0, "registerLightStateTween");
const nm = D("tween.executor.tile-prop");
function rl(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(rl, "validate$5");
async function ol(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, s = Array.isArray(i) ? i : [i];
  if (s.length === 0)
    return nm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: l = 2e3,
    easing: c = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, h = He(c);
  async function m(y) {
    if (f != null && f.aborted) return !1;
    const v = await fromUuid(y);
    if (!v) return !1;
    const b = v.object;
    if (!b) return !1;
    const T = foundry.utils.getProperty(v._source, r);
    if (typeof T != "number")
      return nm.warn("Source value is not numeric; skipping.", {
        id: y,
        attribute: r,
        sourceType: typeof T
      }), !1;
    const S = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(S), f && f.addEventListener("abort", () => {
      n.terminateAnimation(S);
    }, { once: !0 });
    const E = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, A = /* @__PURE__ */ a((k) => {
      const N = T + (o - T) * k;
      v.updateSource(foundry.utils.expandObject({ [r]: N })), b.refresh();
    }, "applyFrame"), C = { t: 0 };
    E > 0 && (C.t = E / l, A(C.t));
    const L = await n.animate(
      [{ parent: C, attribute: "t", to: 1 }],
      {
        name: S,
        duration: l,
        easing: h,
        time: E,
        ontick: /* @__PURE__ */ a(() => A(C.t), "ontick")
      }
    );
    if (L !== !1) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && L !== !1 && v.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      v.updateSource(foundry.utils.expandObject({ [r]: T })), await v.update({ [r]: o });
    }
    return L !== !1;
  }
  return a(m, "animateOne"), (await Promise.all(s.map(m))).every(Boolean);
}
a(ol, "execute$5");
function r0() {
  gt({ type: "tile-prop", execute: ol, validate: rl });
}
a(r0, "registerTilePropTween");
const im = D("tween.executor.particles-prop");
function o0(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(o0, "validate$4");
async function s0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return im.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return im.warn("Current particle property value is not numeric; skipping.", {
      attribute: i,
      sourceType: typeof d
    }), !1;
  const f = He(s), h = `particles-prop-tween:${i}`;
  n.terminateAnimation(h), c && c.addEventListener("abort", () => {
    n.terminateAnimation(h);
  }, { once: !0 });
  const m = typeof l == "number" ? Math.max(0, Math.min(o, Date.now() - l)) : 0, g = /* @__PURE__ */ a((b) => {
    u[i] = d + (r - d) * b;
  }, "applyFrame"), y = { t: 0 };
  m > 0 && (y.t = m / o, g(y.t));
  const v = await n.animate(
    [{ parent: y, attribute: "t", to: 1 }],
    {
      name: h,
      duration: o,
      easing: f,
      time: m,
      ontick: /* @__PURE__ */ a(() => g(y.t), "ontick")
    }
  );
  if (v !== !1) {
    if (c != null && c.aborted) return !1;
    u[i] = r;
  }
  return v !== !1;
}
a(s0, "execute$4");
function a0() {
  gt({ type: "particles-prop", execute: s0, validate: o0 });
}
a(a0, "registerParticlesPropTween");
function od(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== se.ABORT && e.errorPolicy !== se.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  Zp(e.timeline, "timeline", 0);
}
a(od, "validateSequenceJSON");
function Zp(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      l0(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      c0(r, o);
      continue;
    }
    if (r.await !== void 0) {
      u0(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      d0(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      f0(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
a(Zp, "validateSegmentsJSON");
function l0(e, t) {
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
a(l0, "validateStepSegmentJSON");
function c0(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
a(c0, "validateDelaySegmentJSON");
function u0(e, t) {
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
a(u0, "validateAwaitSegmentJSON");
function d0(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
a(d0, "validateEmitSegmentJSON");
function f0(e, t, n) {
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
    Zp(s, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
a(f0, "validateParallelSegmentJSON");
function ey(e) {
  od(e), ty(e.timeline, "timeline");
}
a(ey, "validateSequenceSemantics");
function ty(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          GI(s.type, s.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        ty(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
a(ty, "validateSegmentsSemantics");
var an, oo, so, ao, lo, co, qi;
const Yd = class Yd {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    O(this, an);
    O(this, oo);
    O(this, so);
    O(this, ao);
    O(this, lo);
    O(this, co, !1);
    O(this, qi, null);
    I(this, an, t), I(this, ao, new Promise((n) => {
      I(this, oo, n);
    })), I(this, lo, new Promise((n) => {
      I(this, so, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, ao);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, lo);
  }
  /** @returns {boolean} */
  get cancelled() {
    return p(this, an).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return p(this, an).signal;
  }
  /** @returns {string} */
  get status() {
    return p(this, qi) ? p(this, qi).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    p(this, an).signal.aborted || p(this, an).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (p(this, co)) return;
    I(this, co, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    I(this, qi, n), p(this, oo).call(this, n.status === "completed"), p(this, so).call(this, n);
  }
};
an = new WeakMap(), oo = new WeakMap(), so = new WeakMap(), ao = new WeakMap(), lo = new WeakMap(), co = new WeakMap(), qi = new WeakMap(), a(Yd, "TimelineHandle");
let Bc = Yd;
var Kn, Ui, Jn;
const Kd = class Kd {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    O(this, Kn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    O(this, Ui, /* @__PURE__ */ new Set());
    O(this, Jn, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (p(this, Jn)) return () => {
    };
    let i = p(this, Kn).get(t);
    return i || (i = /* @__PURE__ */ new Set(), p(this, Kn).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (p(this, Jn)) return;
    p(this, Ui).add(t);
    const n = p(this, Kn).get(t);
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
    return p(this, Jn) ? Promise.reject(new Error("EventBus destroyed")) : p(this, Ui).has(t) ? Promise.resolve() : new Promise((i, r) => {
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
    I(this, Jn, !0), p(this, Kn).clear(), p(this, Ui).clear();
  }
};
Kn = new WeakMap(), Ui = new WeakMap(), Jn = new WeakMap(), a(Kd, "EventBus");
let qc = Kd;
var we, ln, uo, fo;
const Jd = class Jd {
  constructor(t) {
    O(this, we);
    O(this, ln, []);
    O(this, uo, null);
    O(this, fo, null);
    I(this, we, t);
  }
  /**
   * Add a tween entry to this step.
   * @param {string} type Registered tween type name.
   * @param {object} params Type-specific parameters.
   * @param {object} [opts] Options such as durationMS and easing.
   * @returns {StepBuilder}
   */
  add(t, n, i) {
    return p(this, ln).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget.
   * @returns {StepBuilder}
   */
  detach() {
    if (p(this, ln).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return p(this, ln)[p(this, ln).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  before(t) {
    return I(this, uo, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return I(this, fo, t), this;
  }
  step() {
    return p(this, we).step();
  }
  delay(t) {
    return p(this, we).delay(t);
  }
  await(t) {
    return p(this, we).await(t);
  }
  emit(t) {
    return p(this, we).emit(t);
  }
  parallel(t, n) {
    return p(this, we).parallel(t, n);
  }
  onComplete(t) {
    return p(this, we).onComplete(t);
  }
  onCancel(t) {
    return p(this, we).onCancel(t);
  }
  onError(t) {
    return p(this, we).onError(t);
  }
  run(t) {
    return p(this, we).run(t);
  }
  toJSON() {
    return p(this, we).toJSON();
  }
  /** @returns {{ entries: Array, before: Function|null, after: Function|null }} */
  finalize() {
    return {
      entries: p(this, ln),
      before: p(this, uo),
      after: p(this, fo)
    };
  }
};
we = new WeakMap(), ln = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), a(Jd, "StepBuilder");
let Uc = Jd;
const ny = /* @__PURE__ */ new Map();
function sl(e, t) {
  ny.set(e, t);
}
a(sl, "registerAwaitProvider");
function iy(e, t) {
  const n = ny.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
a(iy, "createAwaitPromise");
sl("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
sl("click", (e, t) => new Promise((n, i) => {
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
sl("keypress", (e, t) => new Promise((n, i) => {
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
function m0({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = br(e.type);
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
a(m0, "createTimelineEntryPromise");
function Xe(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: An.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
a(Xe, "cancelledTimelineOutcome");
function Pn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: An.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
a(Pn, "failedTimelineOutcome");
function rm(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
a(rm, "drainDetachedTimelinePromises");
const h0 = D("tween.timeline.hooks");
async function g0(e, t, n, { errorPolicy: i = se.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Pn(r, t, n ?? void 0);
    return i === se.CONTINUE && h0.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
a(g0, "runTimelineHook");
function p0({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = se.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: s, overflow: l } = e, c = o.length, u = s === "all" ? c : s === "any" ? 1 : s, d = o.map(() => y0(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((y) => {
    let v = !1;
    const b = /* @__PURE__ */ a(() => {
      if (v) return;
      if (f >= u) {
        v = !0, T(), y(null);
        return;
      }
      const S = c - f - h;
      if (f + S >= u) return;
      v = !0, T();
      const E = v0(u, f, h);
      i === se.ABORT ? y(E) : (t.errors.push(E), t.errors.push(...T0(m)), y(null));
    }, "checkJoin"), T = /* @__PURE__ */ a(() => {
      l === "cancel" && S0(d, m), E0(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((S, E) => {
      const A = b0(t, d[E].signal, n);
      return r(S, A).then((C) => {
        C ? (m[E] = C, (C.status !== An.CANCELLED || !d[E].signal.aborted) && h++) : (m[E] = { status: An.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      v = !0, y(Xe(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      v || (v = !0, y(Xe(t.signal.reason)));
    }, { once: !0 });
  });
}
a(p0, "executeParallelTimelineSegment");
function y0(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
a(y0, "createBranchAbortController");
function b0(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
a(b0, "createBranchContext");
function v0(e, t, n) {
  return Pn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    ct.PARALLEL
  );
}
a(v0, "buildImpossibleJoinFailure");
function T0(e) {
  return e.filter((t) => t && t.status === An.FAILED);
}
a(T0, "getFailedBranchResults");
function S0(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
a(S0, "abortUnfinishedBranches");
function E0(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
a(E0, "detachUnfinishedBranches");
function om(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
a(om, "cancellableDelay");
function C0(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ a(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
a(C0, "waitForStepPromises");
const _l = D("tween.timeline");
var mo, Le, ho, me, Wc, ry, oy, sy, ay, ly, gs;
const Xd = class Xd {
  constructor({ segments: t, errorPolicy: n = se.ABORT, beforeAll: i = null } = {}) {
    O(this, me);
    O(this, mo);
    O(this, Le);
    O(this, ho);
    I(this, mo, Array.isArray(t) ? t : []), I(this, Le, n), I(this, ho, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Xe(n.signal.reason);
      const i = await M(this, me, gs).call(this, p(this, ho), ct.BEFORE_ALL, null);
      if (i) {
        if (p(this, Le) === se.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, me, Wc).call(this, p(this, mo), n);
      if (r)
        return rm(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const s of o)
          if (s.status === "rejected") {
            const l = Pn(s.reason, ct.ENTRY);
            if (p(this, Le) === se.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Xe(n.signal.reason) : {
        status: An.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return rm(n.detachedPromises), n.signal.aborted ? Xe(n.signal.reason) : (_l.error("Timeline execution failed.", i), Pn(i, ct.RUNTIME));
    }
  }
};
mo = new WeakMap(), Le = new WeakMap(), ho = new WeakMap(), me = new WeakSet(), Wc = /* @__PURE__ */ a(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, me, ry).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, me, oy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, me, sy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, me, ly).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const s = await M(this, me, ay).call(this, o, n, i, r);
    if (s != null && s.status) return s;
    r += (s == null ? void 0 : s.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), ry = /* @__PURE__ */ a(async function(t, n) {
  try {
    return await om(t.ms, n.signal), null;
  } catch {
    return Xe(n.signal.reason);
  }
}, "#executeDelaySegment"), oy = /* @__PURE__ */ a(async function(t, n) {
  try {
    let i = iy(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      om(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    const r = Pn(i, ct.AWAIT);
    if (p(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), sy = /* @__PURE__ */ a(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Pn(i, ct.EMIT);
    if (p(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), ay = /* @__PURE__ */ a(async function(t, n, i, r) {
  const { entries: o, before: s, after: l } = t.data, c = await M(this, me, gs).call(this, s, ct.BEFORE_STEP, i);
  if (c)
    return p(this, Le) === se.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Xe(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = m0({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Pn
    });
    if (!g.promise) {
      if (p(this, Le) === se.ABORT) return g.failure;
      n.errors.push(g.failure), _l.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await C0(u, n.signal);
  if (f === null) return Xe(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (p(this, Le) === se.ABORT) return m.failure;
      n.errors.push(m.failure), _l.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, me, gs).call(this, l, ct.AFTER_STEP, i);
  if (h) {
    if (p(this, Le) === se.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Xe(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), ly = /* @__PURE__ */ a(async function(t, n, i = 0) {
  return p0({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: p(this, Le),
    executeSegments: /* @__PURE__ */ a((r, o) => M(this, me, Wc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
gs = /* @__PURE__ */ a(function(t, n, i) {
  return g0(t, n, i, { errorPolicy: p(this, Le) });
}, "#runHook"), a(Xd, "TimelineExecutionController");
let jc = Xd;
const Oi = /* @__PURE__ */ new Map();
function w0(e, t) {
  const n = Oi.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Oi.set(e, t), t.finished.then(() => {
    Oi.get(e) === t && Oi.delete(e);
  });
}
a(w0, "registerTimeline");
function cy(e) {
  const t = Oi.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
a(cy, "cancelTimeline");
function L0(e) {
  return Oi.get(e);
}
a(L0, "getTimeline");
function uy(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => uy(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(I0(n.data.entries));
  return t;
}
a(uy, "serializeTimelineSegments");
function I0(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
a(I0, "serializeStepEntries");
function k0(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return A0({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((s) => {
    const l = n();
    return s(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
a(k0, "buildParallelSegment");
function A0({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
a(A0, "validateParallelOptions");
function O0(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
a(O0, "createTimelineAbortController");
function M0(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: s
}) {
  if (e.status === An.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === An.CANCELLED) {
    r == null || r(), t && n && s(Fc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && s(Fc, {
    name: n,
    reason: "failed"
  });
}
a(M0, "notifyTimelineRunOutcome");
var nt, Xn, it, cn, go, po, yo, bo, rt, $t;
const Pa = class Pa {
  constructor() {
    O(this, rt);
    O(this, nt, null);
    O(this, Xn, se.ABORT);
    O(this, it, []);
    O(this, cn, null);
    O(this, go, null);
    O(this, po, null);
    O(this, yo, null);
    O(this, bo, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return I(this, nt, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== se.ABORT && t !== se.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return I(this, Xn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return M(this, rt, $t).call(this), I(this, cn, new Uc(this)), p(this, cn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, rt, $t).call(this), p(this, it).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, rt, $t).call(this), p(this, it).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, rt, $t).call(this), p(this, it).push({ kind: "emit", signal: t }), this;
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
    return M(this, rt, $t).call(this), p(this, it).push(k0(t, n, {
      createTimeline: /* @__PURE__ */ a(() => new Pa(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return I(this, go, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return I(this, po, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return I(this, yo, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return I(this, bo, t), this;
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
    M(this, rt, $t).call(this);
    const n = O0(t.signal), i = new Bc(n);
    p(this, nt) && w0(p(this, nt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && p(this, nt) && Pc(Xp, {
      name: p(this, nt),
      data: this.toJSON(),
      startEpochMS: s
    });
    const l = new qc(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: s,
      eventBus: l,
      errors: [],
      detachedPromises: []
    };
    return new jc({
      segments: p(this, it),
      errorPolicy: p(this, Xn),
      beforeAll: p(this, go)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), M0(d, {
        broadcast: r,
        name: p(this, nt),
        onComplete: p(this, po),
        onCancel: p(this, yo),
        onError: p(this, bo),
        emitSocket: Pc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, rt, $t).call(this);
    const t = { timeline: uy(p(this, it)) };
    return p(this, nt) && (t.name = p(this, nt)), p(this, Xn) !== se.ABORT && (t.errorPolicy = p(this, Xn)), t;
  }
  get _segmentsForBranch() {
    return p(this, it);
  }
  _finalizeCurrentStepForBranch() {
    M(this, rt, $t).call(this);
  }
};
nt = new WeakMap(), Xn = new WeakMap(), it = new WeakMap(), cn = new WeakMap(), go = new WeakMap(), po = new WeakMap(), yo = new WeakMap(), bo = new WeakMap(), rt = new WeakSet(), $t = /* @__PURE__ */ a(function() {
  p(this, cn) && (p(this, it).push({ kind: "step", data: p(this, cn).finalize() }), I(this, cn, null));
}, "#finalizeCurrentStep"), a(Pa, "TweenTimeline");
let qs = Pa;
function sd(e, t = {}) {
  od(e), t.validateSemantics && ey(e);
  const n = new qs();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), dy(e.timeline, n), n;
}
a(sd, "compileSequence");
function dy(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (s) => dy(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
a(dy, "compileSegments");
function N0(e) {
  od(e), ey(e);
}
a(N0, "validate$3");
async function _0(e, t = {}) {
  return sd(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
a(_0, "execute$3");
function x0() {
  gt({ type: "sequence", execute: _0, validate: N0 });
}
a(x0, "registerSequenceTween");
function $0(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
a($0, "validate$2");
async function D0(e, t = {}) {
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
a(D0, "execute$2");
function P0() {
  gt({ type: "camera-pan", execute: D0, validate: $0 });
}
a(P0, "registerCameraPanTween");
const sm = D("tween.executor.tile-tint");
function F0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !ir().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${ir().join(", ")}`
    );
}
a(F0, "validate$1");
async function R0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return sm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = He(u), g = rd(s), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function v(T) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const S = await fromUuid(T);
    if (!S) return !1;
    const E = S.object;
    if (!E) return !1;
    const A = ((R = (j = S._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", C = i.fromString(A);
    C.valid || sm.warn("Source tint invalid; using white.", { id: T, sourceTint: A });
    const L = C.valid ? C : i.fromString("#ffffff"), k = { t: 0 }, N = `tile-tint-tween:${T}`;
    n.terminateAnimation(N), h && h.addEventListener("abort", () => {
      n.terminateAnimation(N);
    }, { once: !0 });
    const x = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, P = /* @__PURE__ */ a((W) => {
      const G = g(L, y, W);
      S.updateSource({ texture: { tint: G } }), E.refresh();
    }, "applyFrame");
    x > 0 && (k.t = x / c, P(k.t));
    const F = await n.animate(
      [{ parent: k, attribute: "t", to: 1 }],
      {
        name: N,
        duration: c,
        easing: m,
        time: x,
        ontick: /* @__PURE__ */ a(() => P(k.t), "ontick")
      }
    );
    if (F !== !1) {
      if (h != null && h.aborted) return !1;
      S.updateSource({ texture: { tint: y.toHTML() } }), E.refresh();
    }
    if (d && F !== !1 && S.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      S.updateSource({ texture: { tint: L.toHTML() } }), await S.update({ "texture.tint": y.toHTML() });
    }
    return F !== !1;
  }
  return a(v, "animateOne"), (await Promise.all(l.map(v))).every(Boolean);
}
a(R0, "execute$1");
function H0() {
  gt({ type: "tile-tint", execute: R0, validate: F0 });
}
a(H0, "registerTileTintTween");
function B0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
a(B0, "validate");
async function q0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, y = He(f), v = o * r, b = s * r, T = l - v / 2, S = c - b / 2;
  async function E(C) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(C);
    if (!L) return !1;
    const k = L.object;
    if (!k) return !1;
    const N = L._source.width, x = L._source.height, P = L._source.x, F = L._source.y, j = `tile-scale-tween:${C}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, W = /* @__PURE__ */ a((B) => {
      const ce = N + (v - N) * B, Z = x + (b - x) * B, ue = P + (T - P) * B, ie = F + (S - F) * B;
      L.updateSource({ width: ce, height: Z, x: ue, y: ie }), k.refresh();
    }, "applyFrame"), G = { t: 0 };
    R > 0 && (G.t = R / d, W(G.t));
    const q = await n.animate(
      [{ parent: G, attribute: "t", to: 1 }],
      {
        name: j,
        duration: d,
        easing: y,
        time: R,
        ontick: /* @__PURE__ */ a(() => W(G.t), "ontick")
      }
    );
    if (q !== !1) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: v, height: b, x: T, y: S }), k.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: N, height: x, x: P, y: F }), await L.update({ width: v, height: b, x: T, y: S });
    }
    return q !== !1;
  }
  return a(E, "animateOne"), (await Promise.all(u.map(E))).every(Boolean);
}
a(q0, "execute");
function U0() {
  gt({ type: "tile-scale", execute: q0, validate: B0 });
}
a(U0, "registerTileScaleTween");
const j0 = D("tween.dispatcher");
async function W0(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = br(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Rc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, l = Date.now();
  return Pc(Jp, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: l });
}
a(W0, "dispatchTween");
function V0(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, l = br(t);
  if (!l) {
    j0.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
a(V0, "handleTweenSocketMessage");
const Us = D("tween"), G0 = le("tween", { logger: Us });
ZI();
i0();
r0();
a0();
x0();
P0();
H0();
U0();
gt({ type: "token-prop", execute: ol, validate: rl });
gt({ type: "drawing-prop", execute: ol, validate: rl });
gt({ type: "sound-prop", execute: ol, validate: rl });
nd(Jp, V0);
nd(Xp, z0);
nd(Fc, Y0);
function z0(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    Us.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    sd(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    Us.error("Failed to run received tween sequence.", i);
  }
}
a(z0, "handleSequenceSocketMessage");
function Y0(e) {
  const { name: t } = e ?? {};
  t && cy(t);
}
a(Y0, "handleSequenceCancelMessage");
function K0() {
  return G0.run(() => {
    Hooks.once("ready", () => {
      WI();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: W0,
        types: Rc,
        Timeline: qs,
        ErrorPolicy: se,
        compileSequence: sd,
        cancelTimeline: cy,
        getTimeline: L0
      }, Us.info("Tween API registered.", { types: Rc() });
    });
  });
}
a(K0, "registerTweenHooks");
K0();
const J0 = D("cinematic.state-allowlist"), X0 = {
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
}, Q0 = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function am(e) {
  return X0[e] ?? null;
}
a(am, "getAllowedStateProps");
function xl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : J0.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
a(xl, "filterOverrides");
const lm = D("cinematic.state-controller");
function Z0(e, t) {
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
a(Z0, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = xl(s, Q0, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = am(d);
          if (!f) {
            lm.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = xl(s, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = am(c);
        if (!u) {
          lm.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
          continue;
        }
        const d = xl(s, u, `${c} "${o}"`);
        l.doc.updateSource(d), n.push(l.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
a(be, "applyState");
function rr(e, t) {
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
a(rr, "refreshPerceptionIfNeeded");
const Hr = /* @__PURE__ */ new Map();
let ek = 0;
const Bn = D("cinematic.sound");
async function tk(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Bn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const s = t || `__auto_${++ek}`, l = {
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
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), Hr.set(s, { sound: c, config: e }), Bn.debug("Playing local cinematic sound.", { src: n, soundId: s, loop: r, volume: i });
}
a(tk, "playLocalSound");
function Vc(e) {
  var i, r;
  const t = Hr.get(e);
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
  Hr.delete(e);
}
a(Vc, "stopCinematicSound");
function nk() {
  var e, t;
  for (const [n, i] of Hr)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Bn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Hr.clear();
}
a(nk, "stopAllCinematicSounds");
const ik = D("cinematic.tween-compiler"), rk = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, ok = /* @__PURE__ */ new Set(["easing"]), sk = /* @__PURE__ */ new Set(["type", "target"]);
function ak(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
a(ak, "resolveTweenTargetParams");
function fy(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return ik.warn("Tween entry missing type; skipping."), null;
  const o = ak(i, t);
  if (o === null) return null;
  const s = { ...o }, l = {}, c = rk[n];
  for (const [u, d] of Object.entries(r))
    sk.has(u) || (ok.has(u) ? l[u] = d : (c != null && c.has(u), s[u] = d));
  return { type: n, params: s, opts: l };
}
a(fy, "compileTween");
const On = D("cinematic.timeline-compiler");
function lk(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, l = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw On.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), hy(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
a(lk, "buildTimeline");
function my(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            be(r.before, t), rr(r.before, t);
          } catch (o) {
            On.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            be(r.after, t), rr(r.after, t);
          } catch (o) {
            On.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && my(r.parallel.branches, t);
      }
}
a(my, "applyParallelStatesForSkip");
function hy(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && s < r) continue;
      ck(l.sound, t);
      continue;
    }
    if (l.stopSound != null) {
      if (r != null && s < r) continue;
      const c = l.stopSound;
      t.step().before(() => {
        Vc(c);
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
        my(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => hy(d, f, n));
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
      uk(l, n);
      continue;
    }
    dk(l, t, n, s, o);
  }
}
a(hy, "compileCinematicEntries");
function ck(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    tk(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const s = e.id, l = n;
        o.before(() => {
          setTimeout(() => Vc(s), l);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      Vc(e.id);
    });
  }
}
a(ck, "compileSoundEntry");
function uk(e, t) {
  if (e.before)
    try {
      be(e.before, t), rr(e.before, t);
    } catch (n) {
      On.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      be(e.after, t), rr(e.after, t);
    } catch (n) {
      On.warn("Error applying skipped step.after.", { error: n });
    }
}
a(uk, "applySkippedStepState");
function dk(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var l;
    try {
      be(e.before, n), rr(e.before, n);
    } catch (c) {
      throw On.error("Error in step.before callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
  const s = e.duration ?? 500;
  for (const l of e.tweens) {
    const c = fy(l, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: s });
  }
  o.after(() => {
    var l;
    try {
      e.after && (be(e.after, n), rr(e.after, n)), r == null || r(i);
    } catch (c) {
      throw On.error("Error in step.after callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
}
a(dk, "compileTweenStep");
const fk = ["tag", "tag-all", "id", "tags-any", "tags-all"], mk = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function ad(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of fk)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = mk.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
a(ad, "parseSelector");
function hk(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
a(hk, "buildSelector");
function gy(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
a(gy, "buildTagSelector");
const ld = D("placeable-picker.resolver");
function al(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
a(al, "normalizePlaceable");
function py() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
a(py, "getTaggerAPI");
function Mn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = ad(e);
  switch (i.type) {
    case "special":
      return gk(i.value);
    case "tag":
      return cm(i.value, n);
    case "tag-all":
      return cm(i.value, n);
    case "id":
      return pk(i.value, n);
    case "tags-any":
      return um(i.value, n, !0);
    case "tags-all":
      return um(i.value, n, !1);
    case "uuid":
      return yk(i.value);
    default:
      return null;
  }
}
a(Mn, "resolveSelector");
function gk(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return ld.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
a(gk, "resolveSpecial");
function cm(e, t, n) {
  const i = py();
  if (!i)
    return ld.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = al(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(cm, "resolveTag");
function pk(e, t) {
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
      const o = al(r);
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
a(pk, "resolveById");
function um(e, t, n) {
  const i = py();
  if (!i)
    return ld.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = al(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(um, "resolveMultiTag");
function yk(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = al(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
a(yk, "resolveUUID");
function bk(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
a(bk, "mergeStateMapInto");
function vk(e) {
  const t = {}, n = /* @__PURE__ */ a((i) => bk(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Gc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Gc(e.timeline, t, n);
  return t;
}
a(vk, "gatherAllStateMaps");
function Gc(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Gc(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
a(Gc, "gatherStateMapsFromEntries");
function Tk(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && en(e.setup, t), e.landing && en(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && en(i.setup, t), i.landing && en(i.landing, t), i.timeline && zc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && en(e.setup, t), e.landing && en(e.landing, t), e.timeline && zc(e.timeline, t);
  return t;
}
a(Tk, "collectTargetSelectors");
function en(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
a(en, "addStateSelectors");
function zc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          zc(r, t);
        continue;
      }
      if (i.before && en(i.before, t), i.after && en(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
a(zc, "collectSelectorsFromEntries");
function Sk(e) {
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
a(Sk, "adaptResolvedCinematicTarget");
function cd(e, {
  collectSelectors: t = Tk,
  resolve: n = Mn,
  logger: i = console,
  moduleId: r = _
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), s = [];
  for (const c of t(e)) {
    const u = Sk(n(c));
    u ? o.set(c, u) : s.push(c);
  }
  return s.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${s.length} unresolved target(s): ${s.join(", ")}`)), { targets: o, unresolved: s };
}
a(cd, "resolveAllTargets");
function Mi(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
a(Mi, "validateCinematicStateMap");
function Yc(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const s = e[o], l = `${t}[${o}]`;
    if (!(s.delay != null || s.await != null || s.emit != null) && !(s.transitionTo != null || s.sound != null || s.stopSound != null)) {
      if ((r = s.parallel) != null && r.branches) {
        for (let c = 0; c < s.parallel.branches.length; c++)
          Yc(s.parallel.branches[c], `${l}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if (Mi(s.before, `${l}.before`, i), Mi(s.after, `${l}.after`, i), s.tweens)
        for (let c = 0; c < s.tweens.length; c++)
          Ek(s.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
a(Yc, "validateCinematicEntries");
function Ek(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = br(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = fy(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
a(Ek, "validateCinematicTween");
function Ck(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    wk(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      Mi(r.setup, `${o}.setup`, n), Mi(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Yc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    Mi(e.setup, "setup", n), Mi(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Yc(e.timeline, "timeline", t, n);
  return n;
}
a(Ck, "validateCinematicDeep");
function wk(e, t) {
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
a(wk, "validateSegmentGraph");
function Lk(e, { resolveTargets: t = cd, validate: n = Ck } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((s) => ({ path: "targets", level: "warn", message: `Unresolved target: "${s}"` })),
    ...o
  ];
}
a(Lk, "collectCinematicValidationIssues");
function Ik(e, { escape: t = Ot } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
a(Ik, "buildCinematicValidationDialogContent");
function kk({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = Lk
} = {}) {
  var s;
  const o = i(e);
  return o.length === 0 ? ((s = n == null ? void 0 : n.info) == null || s.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: Ik(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
a(kk, "validateCinematicFromEditor");
async function Ak({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Ak, "promptUnsavedChangesAction");
async function Ok({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await Ak({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
a(Ok, "resolveCinematicEditorClose");
async function Mk({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Mk, "promptExternalChangesAction");
async function Nk({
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
    const d = await Mk({ DialogClass: r });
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
a(Nk, "saveCinematicFromEditor");
async function _k({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
a(_k, "playCinematicFromEditor");
async function xk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
a(xk, "resetCinematicTrackingFromEditor");
async function $k({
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
a($k, "exportCinematicJsonFromEditor");
const Cn = 40, Br = 24, qr = 50, dm = 50, Kc = 60, js = 10, $l = 16, Dk = 40, Pk = 20, Fk = 90, fm = 70, mm = 8, hm = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], yy = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, Rk = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function gm(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
a(gm, "soundIdFromPath");
function pm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
a(pm, "loadAudioDurationMs");
const by = "cinematic-editor__segment-node--playing", vy = "cinematic-editor__segment-node--gate-waiting";
function ud(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
a(ud, "listSegmentNodes");
function Hk(e, t) {
  return ud(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
a(Hk, "findSegmentNode");
function ym(e, t) {
  var n;
  for (const i of ud(e))
    i.classList.toggle(by, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
a(ym, "markPlayingSegment");
function bm(e, t, n) {
  var i;
  (i = Hk(e, t)) == null || i.classList.toggle(vy, n);
}
a(bm, "setSegmentGateWaiting");
function Bk(e) {
  for (const t of ud(e))
    t.classList.remove(by, vy);
}
a(Bk, "clearPlaybackSegmentClasses");
var ot, Qn, un, st, Zn, vo, dn, ji, To, kt, Xc, Ar;
const Qd = class Qd {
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
    O(this, kt);
    O(this, ot, null);
    O(this, Qn, null);
    O(this, un, null);
    O(this, st);
    O(this, Zn);
    O(this, vo);
    O(this, dn);
    O(this, ji);
    O(this, To);
    I(this, st, t), I(this, Zn, n), I(this, vo, i), I(this, dn, r), I(this, ji, o), I(this, To, s);
  }
  restoreAfterRender() {
    var i;
    if (!p(this, Qn) || (ym(p(this, st).call(this), p(this, Qn)), ((i = p(this, ot)) == null ? void 0 : i.segmentName) !== p(this, Zn).call(this))) return;
    const t = p(this, dn).call(this) - p(this, ot).startTime;
    p(this, ot).durationMs - t > 0 && M(this, kt, Xc).call(this, p(this, ot).durationMs, p(this, ot).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        I(this, Qn, t.segmentName), t.segmentName !== p(this, Zn).call(this) ? (n = p(this, vo)) == null || n.call(this, t.segmentName) : ym(p(this, st).call(this), t.segmentName);
        break;
      case "gate-wait":
        bm(p(this, st).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        bm(p(this, st).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        I(this, ot, { segmentName: t.segmentName, startTime: p(this, dn).call(this), durationMs: t.durationMs }), t.segmentName === p(this, Zn).call(this) && M(this, kt, Xc).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, kt, Ar).call(this), I(this, ot, null);
        break;
      case "playback-end":
        M(this, kt, Ar).call(this), I(this, ot, null), I(this, Qn, null), Bk(p(this, st).call(this));
        break;
    }
  }
  dispose() {
    M(this, kt, Ar).call(this);
  }
};
ot = new WeakMap(), Qn = new WeakMap(), un = new WeakMap(), st = new WeakMap(), Zn = new WeakMap(), vo = new WeakMap(), dn = new WeakMap(), ji = new WeakMap(), To = new WeakMap(), kt = new WeakSet(), Xc = /* @__PURE__ */ a(function(t, n = null) {
  var u, d;
  M(this, kt, Ar).call(this);
  const i = p(this, st).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const s = n ?? p(this, dn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ a(() => {
    const f = p(this, dn).call(this) - s, h = Math.min(f / t, 1), m = qr + h * (l - qr);
    r.style.left = `${m}px`, h < 1 && I(this, un, p(this, ji).call(this, c));
  }, "tick");
  I(this, un, p(this, ji).call(this, c));
}, "#startCursorAnimation"), Ar = /* @__PURE__ */ a(function() {
  var n, i;
  p(this, un) && (p(this, To).call(this, p(this, un)), I(this, un, null));
  const t = (i = (n = p(this, st).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), a(Qd, "CinematicEditorPlaybackController");
let Jc = Qd;
var ei, So, Eo, Wi;
const Zd = class Zd {
  constructor({
    getApi: t = /* @__PURE__ */ a(() => {
      var r, o, s, l, c;
      return (c = (l = (s = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : s.call(o, _)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    O(this, ei, null);
    O(this, So);
    O(this, Eo);
    O(this, Wi);
    I(this, So, t), I(this, Eo, n), I(this, Wi, i);
  }
  bind() {
    var n, i, r, o;
    if (p(this, ei)) return;
    const t = p(this, So).call(this);
    t != null && t.onPlaybackProgress ? (I(this, ei, t.onPlaybackProgress((s) => {
      var l;
      return (l = p(this, Eo)) == null ? void 0 : l.call(this, s);
    })), (i = (n = p(this, Wi)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = p(this, Wi)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = p(this, ei)) == null || t.call(this), I(this, ei, null);
  }
};
ei = new WeakMap(), So = new WeakMap(), Eo = new WeakMap(), Wi = new WeakMap(), a(Zd, "CinematicPlaybackSubscriptionController");
let Qc = Zd;
var Vi, Gi, zi, Co;
const ef = class ef {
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
    O(this, Vi, null);
    O(this, Gi);
    O(this, zi);
    O(this, Co);
    I(this, Gi, t), I(this, zi, n), I(this, Co, i);
  }
  get state() {
    return p(this, Vi);
  }
  show(t, n, i) {
    var u;
    const r = p(this, Gi).call(this), o = p(this, zi).call(this), s = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!s || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(s), s.style.display = "", s.style.position = "fixed", s.style.left = `${l.left}px`;
    const c = s.offsetHeight || 200;
    l.bottom + 4 + c > p(this, Co).call(this) ? s.style.top = `${l.top - c - 4}px` : s.style.top = `${l.bottom + 4}px`, I(this, Vi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, s;
    const t = p(this, Gi).call(this), n = p(this, zi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    I(this, Vi, null);
  }
};
Vi = new WeakMap(), Gi = new WeakMap(), zi = new WeakMap(), Co = new WeakMap(), a(ef, "CinematicInsertMenuController");
let Zc = ef;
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
function ll(e, t) {
  var i, r, o, s;
  const n = _n(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (s = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : s[n.branchEntryIndex] : null : null;
}
a(ll, "getEntryAtPath");
function vm(e) {
  const t = _n(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
a(vm, "getTimelineIndexFromPath");
function qk(e) {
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
a(qk, "countUniqueTargets");
function Uk(e, t) {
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
a(Uk, "stepNumberForPath");
function jk(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
a(jk, "buildSetupDetail");
function Wk(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
a(Wk, "buildLandingDetail");
function Vk(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
a(Vk, "buildDelayDetail");
function Gk(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
a(Gk, "buildEmitDetail");
function zk(e) {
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
a(zk, "buildSoundDetail");
function Yk(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
a(Yk, "buildStopSoundDetail");
function Kk(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var S, E;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, y = u.stopSound != null, v = !f && !h && !m && !g && !y;
      let b, T;
      return f ? (b = `${u.delay}ms`, T = "delay") : h ? (b = "Await", T = ((S = u.await) == null ? void 0 : S.event) ?? "click") : m ? (b = "Emit", T = u.emit || "(unnamed)") : g ? (b = "Sound", T = (u.sound.src || "").split("/").pop() || "(none)") : y ? (b = "Stop Sound", T = u.stopSound || "(no id)") : (b = "Step", T = `${((E = u.tweens) == null ? void 0 : E.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: y, isStep: v, label: b, sub: T };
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
a(Kk, "buildParallelDetail");
function Jk(e, t, n, i) {
  const r = id(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = hm.find((b) => b.value === h), g = yy[h], y = (g == null ? void 0 : g.form) ?? "prop", v = c.mode ?? "oklch";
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
      formGroup: y,
      formIsProp: y === "prop",
      formIsParticles: y === "particles",
      formIsCamera: y === "camera",
      formIsLightColor: y === "lightColor",
      formIsLightState: y === "lightState",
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
      typeOptions: hm.map((b) => ({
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
    stepNumber: Uk(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
a(Jk, "buildStepDetail");
function Xk(e, { state: t, expandedTweens: n }) {
  const i = _n(e);
  if (!i) return null;
  if (i.type === "setup") return jk(t);
  if (i.type === "landing") return Wk(t);
  const r = ll(e, t);
  return r ? r.delay != null ? Vk(r) : r.emit != null ? Gk(r) : r.sound != null ? zk(r) : r.stopSound != null ? Yk(r) : r.parallel != null && i.type === "timeline" ? Kk(r) : Jk(r, e, n, t) : null;
}
a(Xk, "buildDetail");
const dd = 5, Tm = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function fd(e) {
  var y;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: s = [] } = e;
  if (!s.some(
    (v) => {
      var b;
      return v.await != null && Tm.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const v = s.filter((S) => S.transitionTo == null), b = s.find((S) => S.transitionTo != null), T = { timeline: v };
    if (r && Object.keys(r).length && (T.setup = r), o && Object.keys(o).length && (T.landing = o), b) {
      const S = b.transitionTo;
      S.scene && S.cinematic && (T.next = { segment: S.cinematic, scene: S.scene });
    }
    return {
      trigger: t,
      tracking: n,
      ...i ? { synchronized: i } : {},
      entry: "main",
      segments: { main: T }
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
      if (v.await != null && Tm.has(((y = v.await) == null ? void 0 : y.event) ?? "click")) {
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
a(fd, "migrateCinematicV3ToV4");
function md(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = Ty(i.timeline));
  return t;
}
a(md, "migrateCinematicV4ToV5");
function Jo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
a(Jo, "stripTween");
function Ty(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => Ty(c)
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
        tweens: c.map(Jo)
      });
    } else if (o.length === 0) {
      const l = Math.max(500, ...s.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: s.map(Jo)
      });
    } else {
      const l = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...s.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: l, tweens: o.map(Jo) }],
            [{ duration: c, tweens: s.map(Jo) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
a(Ty, "migrateTimelineEntriesV5");
function hd() {
  return { timeline: [] };
}
a(hd, "emptyCinematicSegment");
function gd() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: hd()
    }
  };
}
a(gd, "emptyCinematic");
function Qk() {
  return {
    version: dd,
    cinematics: {
      default: gd()
    }
  };
}
a(Qk, "emptyCinematicState");
function Zk(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
a(Zk, "getInitialSegmentName");
function eA(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = fd(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = md(o);
    n.version = dd;
  }
  return { data: n, loadedHash: i };
}
a(eA, "migrateCinematicFlagData");
function tA({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
a(tA, "isCinematicFlagStale");
function nA(e, t, n, { clone: i }) {
  var r, o, s;
  return (s = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && s[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
a(nA, "switchActiveSegment");
function iA(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const s = r(e), l = s.cinematics[t];
  if (l.segments[n] = hd(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: s,
    activeSegmentName: n
  };
}
a(iA, "addSegmentToCinematic");
function rA(e, t, n, i, { clone: r }) {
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
a(rA, "removeSegmentFromCinematic");
function oA(e, t, n, i, r, { clone: o }) {
  var d, f, h, m;
  const s = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (!i || !r || i === r || !((f = s == null ? void 0 : s.segments) != null && f[i]) || (h = s == null ? void 0 : s.segments) != null && h[r]) return null;
  const l = o(e), c = l.cinematics[t], u = {};
  for (const [g, y] of Object.entries(c.segments))
    u[g === i ? r : g] = y;
  c.segments = u;
  for (const g of Object.values(c.segments))
    g.next === i ? g.next = r : typeof g.next == "object" && ((m = g.next) == null ? void 0 : m.segment) === i && (g.next.segment = r);
  return c.entry === i && (c.entry = r), {
    data: l,
    activeSegmentName: n === i ? r : n
  };
}
a(oA, "renameSegmentInCinematic");
function sA(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
a(sA, "switchActiveCinematic");
function aA(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = gd(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
a(aA, "addCinematicToList");
function lA(e, t, n, { clone: i }) {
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
a(lA, "removeCinematicFromList");
function cA(e, t, n, i, r, { clone: o }) {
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
a(cA, "renameCinematicInList");
const Sy = { duration: 1e3, tweens: [] }, uA = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, dA = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function fA(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
a(fA, "insertTimelineEntry");
function mA(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
a(mA, "moveTimelineEntry");
function hA(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
a(hA, "removeTimelineEntry");
function gA(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
a(gA, "updateTimelineEntry");
function pA(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
a(pA, "mutateTimelineEntry");
function yA(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...dA }]
  };
}
a(yA, "addTweenToEntry");
function bA(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
a(bA, "updateEntryTween");
function vA(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
a(vA, "removeEntryTween");
function TA(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
a(TA, "setEntryDuration");
function SA(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
a(SA, "addParallelBranch");
function EA(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
a(EA, "removeParallelBranch");
function CA(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Sy, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(CA, "addParallelBranchEntry");
function wA(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((s, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(wA, "removeParallelBranchEntry");
function LA(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((s, l) => l !== t ? s : s.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
a(LA, "updateParallelBranchEntry");
function IA(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, s) => {
    if (s !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
a(IA, "moveParallelBranchEntry");
function kA(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
a(kA, "removeUndefinedProperties");
function AA(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
a(AA, "patchActiveCinematic");
function vr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const s = r(e), l = s.cinematics[t].segments[n];
  return Object.assign(l, i), kA(l), { data: s };
}
a(vr, "patchActiveSegment");
function xt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const s = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!s || i < 0 || i >= s.timeline.length) return null;
  const l = pA(s.timeline, i, r, o);
  return vr(e, t, n, { timeline: l }, { clone: o });
}
a(xt, "mutateActiveSegmentTimelineEntry");
function cl(e, t, n) {
  var i, r, o, s;
  return ((s = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : s.timeline) ?? null;
}
a(cl, "getActiveTimeline");
function Tr(e, t, n, i, r, { clone: o }) {
  const s = cl(e, t, n);
  return s ? vr(
    e,
    t,
    n,
    { timeline: fA(s, i, r) },
    { clone: o }
  ) : null;
}
a(Tr, "insertActiveTimelineEntry");
function OA(e, t, n, i = -1, { clone: r }) {
  return Tr(e, t, n, { ...Sy, tweens: [] }, i, { clone: r });
}
a(OA, "addStepEntry");
function MA(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return Tr(e, t, n, { delay: r }, i, { clone: o });
}
a(MA, "addDelayEntry");
function NA(e, t, n, i = -1, r = "", { clone: o }) {
  return Tr(e, t, n, { emit: r }, i, { clone: o });
}
a(NA, "addEmitEntry");
function _A(e, t, n, i = -1, { clone: r }) {
  return Tr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
a(_A, "addParallelEntry");
function xA(e, t, n, i = -1, r = null, { clone: o }) {
  return Tr(e, t, n, { sound: r ?? { ...uA } }, i, { clone: o });
}
a(xA, "addSoundEntry");
function $A(e, t, n, i = -1, r = "", { clone: o }) {
  return Tr(e, t, n, { stopSound: r }, i, { clone: o });
}
a($A, "addStopSoundEntry");
function DA(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const s = cl(e, t, n);
  if (!s) return null;
  const l = mA(s, i, r);
  return l === s ? null : vr(e, t, n, { timeline: l }, { clone: o });
}
a(DA, "moveActiveTimelineEntry");
function PA(e, t, n, i, { clone: r }) {
  const o = cl(e, t, n);
  if (!o) return null;
  const s = hA(o, i);
  return s === o ? null : vr(e, t, n, { timeline: s }, { clone: r });
}
a(PA, "removeActiveTimelineEntry");
function FA(e, t, n, i, r, { clone: o }) {
  const s = cl(e, t, n);
  return s ? vr(
    e,
    t,
    n,
    { timeline: gA(s, i, r, o) },
    { clone: o }
  ) : null;
}
a(FA, "updateActiveTimelineEntry");
function RA(e, t, n, i, r = null, { clone: o }) {
  return xt(e, t, n, i, (s) => yA(s, r), { clone: o });
}
a(RA, "addTweenToActiveEntry");
function HA(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => bA(l, r, o), { clone: s });
}
a(HA, "updateActiveEntryTween");
function BA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => vA(s, r), { clone: o });
}
a(BA, "removeActiveEntryTween");
function qA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => TA(s, r), { clone: o });
}
a(qA, "updateActiveStepDuration");
function UA(e, t, n, i, { clone: r }) {
  return xt(e, t, n, i, SA, { clone: r });
}
a(UA, "addActiveParallelBranch");
function jA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => EA(s, r), { clone: o });
}
a(jA, "removeActiveParallelBranch");
function WA(e, t, n, i, r, o = null, { clone: s }) {
  return xt(e, t, n, i, (l) => CA(l, r, o), { clone: s });
}
a(WA, "addActiveParallelBranchEntry");
function VA(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => wA(l, r, o), { clone: s });
}
a(VA, "removeActiveParallelBranchEntry");
function GA(e, t, n, i, r, o, s, { clone: l }) {
  return xt(
    e,
    t,
    n,
    i,
    (c) => LA(c, r, o, s, l),
    { clone: l }
  );
}
a(GA, "updateActiveParallelBranchEntry");
function zA(e, t, n, i, r, o, s, { clone: l }) {
  return o === s ? null : xt(
    e,
    t,
    n,
    i,
    (c) => IA(c, r, o, s),
    { clone: l }
  );
}
a(zA, "moveActiveParallelBranchEntry");
const Sm = D("cinematic.state"), YA = dd;
var re, pe, Ve, Yi, H, Dt, ps, $n, oe, Be;
const $i = class $i {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, H);
    O(this, re);
    O(this, pe);
    O(this, Ve);
    O(this, Yi);
    I(this, re, t ?? $i.empty()), I(this, pe, i), I(this, Yi, n), I(this, Ve, Zk(p(this, re), p(this, pe), r));
  }
  static empty() {
    return Qk();
  }
  static emptyCinematic() {
    return gd();
  }
  static emptySegment() {
    return hd();
  }
  static migrateV3toV4(t) {
    return fd(t);
  }
  static migrateV4toV5(t) {
    return md(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(_, "cinematic"), { data: r, loadedHash: o } = eA(i, { clone: foundry.utils.deepClone });
    return new $i(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(_, "cinematic");
    return tA({
      loadedHash: p(this, Yi),
      currentFlag: n,
      objectsEqual: foundry.utils.objectsEqual
    });
  }
  // ── Read ──────────────────────────────────────────────────────────────
  get data() {
    return p(this, re);
  }
  get trigger() {
    return p(this, H, Dt).trigger;
  }
  get tracking() {
    return p(this, H, Dt).tracking;
  }
  get synchronized() {
    return p(this, H, Dt).synchronized ?? !1;
  }
  get activeCinematicName() {
    return p(this, pe);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return p(this, H, Dt).segments;
  }
  get entry() {
    return p(this, H, Dt).entry;
  }
  get activeSegmentName() {
    return p(this, Ve);
  }
  get activeSegment() {
    var t;
    return ((t = p(this, H, Dt).segments) == null ? void 0 : t[p(this, Ve)]) ?? null;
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
    return Object.keys(p(this, re).cinematics);
  }
  switchCinematic(t) {
    const n = sA(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addCinematic(t) {
    const n = aA(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  removeCinematic(t) {
    const n = lA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameCinematic(t, n) {
    const i = cA(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return M(this, H, ps).call(this, { trigger: t });
  }
  setTracking(t) {
    return M(this, H, ps).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return M(this, H, ps).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return M(this, H, $n).call(this, { setup: t });
  }
  setLanding(t) {
    return M(this, H, $n).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = nA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addSegment(t, n = null) {
    const i = iA(p(this, re), p(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  removeSegment(t) {
    const n = rA(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameSegment(t, n) {
    const i = oA(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  setSegmentGate(t) {
    return M(this, H, $n).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return M(this, H, $n).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return M(this, H, $n).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return M(this, H, $n).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, H, Dt).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, OA, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, MA, t, n);
  }
  addAwait(t = -1, n = null) {
    return Sm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, NA, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, _A, t);
  }
  addTransitionTo(t = -1, n = null) {
    return Sm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, xA, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, $A, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, DA, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, PA, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, FA, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, RA, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, HA, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, BA, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, qA, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, UA, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, jA, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, WA, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, VA, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, GA, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, zA, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, re)), version: YA };
    await t.setFlag(_, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(p(this, H, Dt));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(p(this, re));
  }
};
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Yi = new WeakMap(), H = new WeakSet(), Dt = /* @__PURE__ */ a(function() {
  return p(this, re).cinematics[p(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
ps = /* @__PURE__ */ a(function(t) {
  const n = AA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, Be).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
$n = /* @__PURE__ */ a(function(t) {
  const n = vr(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
  return M(this, H, Be).call(this, n);
}, "#cloneActiveSegment"), oe = /* @__PURE__ */ a(function(t, ...n) {
  return M(this, H, Be).call(this, t(
    p(this, re),
    p(this, pe),
    p(this, Ve),
    ...n,
    { clone: foundry.utils.deepClone }
  ));
}, "#timelineAction"), Be = /* @__PURE__ */ a(function(t) {
  return t ? new $i(t.data, {
    loadedHash: p(this, Yi),
    cinematicName: t.activeCinematicName ?? p(this, pe),
    segmentName: t.activeSegmentName ?? p(this, Ve)
  }) : this;
}, "#fromMutationResult"), a($i, "CinematicState");
let fi = $i;
function KA({ state: e, mutate: t }) {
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
              t(() => new fi(c));
            else if (c.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: c } };
              t(() => new fi(u, { cinematicName: e.activeCinematicName }));
            } else if (c.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: c } };
              t(() => new fi(u, { cinematicName: e.activeCinematicName }));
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
a(KA, "showImportDialog");
function Ws(e, { state: t, mutate: n }) {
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
a(Ws, "showEditJsonDialog");
function Em(e, { selectedPath: t, state: n, mutate: i }) {
  const r = ll(t, n);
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
a(Em, "showEditStepStateDialog");
function JA({ selectedPath: e, state: t, mutate: n }) {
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
a(JA, "showEditParallelJsonDialog");
function XA({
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
  save: y,
  play: v,
  resetTracking: b,
  exportJSON: T,
  validate: S,
  undo: E,
  redo: A,
  importJSON: C = /* @__PURE__ */ a(() => KA({ state: e(), mutate: o }), "importJSON")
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
    renameSegment: /* @__PURE__ */ a((L, k) => o((N) => N.renameSegment(L, k)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ a((L) => o((k) => k.setSegmentGate(L)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ a((L) => o((k) => k.setSegmentNext(L)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: _n,
    getEntryAtPath: /* @__PURE__ */ a((L) => ll(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: y,
    play: v,
    resetTracking: b,
    exportJSON: T,
    validate: S,
    importJSON: C,
    undo: E,
    redo: A
  };
}
a(XA, "createCinematicEditorEventContext");
var ti, wo, Lo, Vt, Fa, Ey;
const tf = class tf {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    O(this, Fa);
    O(this, ti);
    O(this, wo);
    O(this, Lo);
    O(this, Vt, null);
    I(this, ti, t), I(this, wo, n), I(this, Lo, i);
  }
  bind() {
    var t;
    p(this, Vt) || !((t = p(this, ti)) != null && t.addEventListener) || (I(this, Vt, (n) => M(this, Fa, Ey).call(this, n)), p(this, ti).addEventListener("keydown", p(this, Vt)));
  }
  dispose() {
    var t, n;
    p(this, Vt) && ((n = (t = p(this, ti)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", p(this, Vt)), I(this, Vt, null));
  }
};
ti = new WeakMap(), wo = new WeakMap(), Lo = new WeakMap(), Vt = new WeakMap(), Fa = new WeakSet(), Ey = /* @__PURE__ */ a(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = p(this, wo)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = p(this, Lo)) == null || i.call(this)));
}, "#handleKeydown"), a(tf, "EditorKeyboardShortcutController");
let eu = tf;
function QA(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = _n(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = ll(t, e);
    if (!o) return { state: e, applied: !1 };
    const s = (o.tweens ?? []).map((l, c) => c === n ? { ...l, ...i } : l);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
a(QA, "applyTweenChangeToState");
var Te, $e, Io;
const nf = class nf {
  constructor(t = 50) {
    O(this, Te, []);
    O(this, $e, -1);
    O(this, Io);
    I(this, Io, t);
  }
  get canUndo() {
    return p(this, $e) >= 0;
  }
  get canRedo() {
    return p(this, $e) < p(this, Te).length - 2;
  }
  reset() {
    I(this, Te, []), I(this, $e, -1);
  }
  record(t) {
    I(this, Te, p(this, Te).slice(0, p(this, $e) + 1)), p(this, Te).push(t), p(this, Te).length > p(this, Io) && p(this, Te).shift(), I(this, $e, p(this, Te).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    p(this, $e) === p(this, Te).length - 1 && p(this, Te).push(t);
    const n = p(this, Te)[p(this, $e)];
    return vl(this, $e)._--, n;
  }
  redo() {
    return this.canRedo ? (vl(this, $e)._++, p(this, Te)[p(this, $e) + 1]) : null;
  }
};
Te = new WeakMap(), $e = new WeakMap(), Io = new WeakMap(), a(nf, "EditorHistoryStack");
let tu = nf;
var at, fn, ko, Ao, Oo, Mo;
const rf = class rf {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    O(this, at, null);
    O(this, fn, null);
    O(this, ko);
    O(this, Ao);
    O(this, Oo);
    O(this, Mo);
    I(this, ko, t), I(this, Ao, n), I(this, Oo, i), I(this, Mo, r);
  }
  get hasPending() {
    return p(this, at) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (I(this, at, {
      ...p(this, at) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = p(this, at)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), I(this, fn, p(this, Ao).call(this, () => {
      I(this, fn, null), this.flush();
    }, p(this, ko))));
  }
  flush() {
    var n;
    if (!p(this, at)) return null;
    const t = p(this, at);
    return I(this, at, null), (n = p(this, Mo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    p(this, fn) !== null && (p(this, Oo).call(this, p(this, fn)), I(this, fn, null));
  }
  dispose() {
    this.cancelTimer(), I(this, at, null);
  }
};
at = new WeakMap(), fn = new WeakMap(), ko = new WeakMap(), Ao = new WeakMap(), Oo = new WeakMap(), Mo = new WeakMap(), a(rf, "EditorTweenChangeBuffer");
let nu = rf;
function Cy(e) {
  return Math.max(500, e.duration ?? 500);
}
a(Cy, "computeStepDuration");
function ZA(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      o += wy(s);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
a(ZA, "computeParallelDuration");
function wy(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? ZA(e) : Cy(e);
}
a(wy, "computeTimelineEntryDuration");
function pd(e = []) {
  return e.reduce((t, n) => t + wy(n), 0);
}
a(pd, "computeTotalDuration");
function eO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
a(eO, "formatDuration");
function tO(e, t) {
  var m, g, y, v;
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
  let u = mm;
  for (const b of s) {
    const T = n[b], S = pd(T.timeline ?? []), E = eO(S), A = b === i, C = b === t, L = !o.has(b), k = Fk;
    c.push({
      name: b,
      durationMs: S,
      durationLabel: E,
      isEntry: A,
      isActive: C,
      isOrphan: L,
      leftPx: u,
      widthPx: k,
      hasGate: !!T.gate,
      gateEvent: ((m = T.gate) == null ? void 0 : m.event) ?? null
    }), u += k + fm;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of s) {
    const T = n[b];
    if (!T.next) continue;
    const S = typeof T.next == "string" ? T.next : (g = T.next) == null ? void 0 : g.segment;
    if (!S) continue;
    const E = f.get(b), A = f.get(S);
    if (!E || !A) continue;
    const C = n[S], L = ((y = C == null ? void 0 : C.gate) == null ? void 0 : y.event) ?? null, k = typeof T.next == "object" && ((v = T.next) == null ? void 0 : v.scene);
    d.push({
      fromName: b,
      toName: S,
      gateLabel: L,
      isCrossScene: k,
      fromRightPx: E.leftPx + E.widthPx,
      toLeftPx: A.leftPx
    });
  }
  const h = u - fm + mm;
  return { nodes: c, edges: d, totalWidthPx: h };
}
a(tO, "computeSegmentGraph");
function nO(e) {
  return { stepDuration: Cy(e), detachOverflow: 0 };
}
a(nO, "computeStepDurations");
function iO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
a(iO, "computeSwimlaneScale");
function rO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
a(rO, "deriveStepLabel");
function Ly({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(Pk, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
a(Ly, "createDelayBlock");
function Iy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: js, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + js / 2 }
  };
}
a(Iy, "createEmitBlock");
function ky({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: js, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
a(ky, "createStopSoundBlock");
function Vs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const s = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? js : l > 0 ? Math.max(Kc, l * n) : Kc, u = (e.sound.loop ?? !1) && l <= 0 && !o;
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
a(Vs, "createSoundBlock");
function Ay({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = nO(e), s = Math.max(Dk, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: s, label: rO(e), entryPath: i, selected: r },
    widthPx: s
  };
}
a(Ay, "createStepBlock");
function oO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var s, l;
  const r = ((s = e.await) == null ? void 0 : s.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: $l,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((l = e.await) == null ? void 0 : l.event) === "signal" ? { signal: e.await.signal, centerPx: t + $l / 2 } : null,
    widthPx: $l
  };
}
a(oO, "createAwaitBlock");
function sO(e, t, n, i, r) {
  const o = [], s = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = Ly({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: y } = oO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += y;
    } else if (d.emit != null) {
      const { block: m, signal: g } = Iy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), s.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Vs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Vs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(ky({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = Ay({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: s, awaits: l };
}
a(sO, "computeBranchLane");
function aO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const s = Vs({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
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
a(aO, "packFireAndForgetSound");
function lO(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = Cm(n.laneIndex) + Cn / 2, s = i.centerPx, l = Cm(i.laneIndex) + Cn / 2, c = l - o, u = (r + s) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${s} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
a(lO, "computeSignalArcs");
function cO(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const s = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: qr + o * t, label: s });
  }
  return n;
}
a(cO, "computeTimeMarkers");
function uO(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, s = Br + Cn / 2;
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
a(uO, "computeInsertionPoints");
function dO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const s = o.leftPx, l = Br + Cn, c = Br + (1 + r) * Cn + Cn / 2;
      n.push({ x: s, y1: l, y2: c });
    }
  }
  return n;
}
a(dO, "computeFireAndForgetConnectors");
function Cm(e) {
  return Br + e * Cn;
}
a(Cm, "laneIndexToY");
function fO(e, { selectedPath: t, windowWidth: n }) {
  const i = pd(e), r = n - 70 - 100, o = iO(i, r), s = [], l = [], c = { emits: [], awaits: [] }, u = [];
  s.push({
    type: "setup",
    leftPx: 0,
    widthPx: qr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = qr;
  for (let m = 0; m < e.length; m++) {
    const g = mO({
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
    widthPx: dm,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += dm;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: lO(c),
    fafConnectors: dO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: cO(i, o),
    insertionPoints: uO(s),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: Br + (1 + f.length) * Cn,
    totalDurationMs: i
  };
}
a(fO, "computeLanes");
function mO({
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
    const { block: h, widthPx: m } = Ly({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = Iy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return s.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return hO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: ky({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return gO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: s
    });
  const { block: d, widthPx: f } = Ay({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
a(mO, "layoutTimelineEntry");
function hO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return aO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Vs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
a(hO, "layoutSoundEntry");
function gO({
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
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: y, emits: v, awaits: b } = sO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, y);
    const T = s.length * 10 + h + 1;
    for (const S of v) l.emits.push({ ...S, laneIndex: T });
    for (const S of b) l.awaits.push({ ...S, laneIndex: T });
  }
  const f = Math.max(Kc, d);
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
a(gO, "layoutParallelEntry");
function pO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: s = !1,
  windowWidth: l = 1100
}) {
  const c = tO(t, t.activeSegmentName), u = fO(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? Xk(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, y = t.activeSegment, v = (y == null ? void 0 : y.gate) ?? null, b = (y == null ? void 0 : y.next) ?? null, T = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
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
    activeSegmentNext: T,
    activeSegmentSetupCount: Object.keys((y == null ? void 0 : y.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((y == null ? void 0 : y.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: Rk.map((S) => ({
      ...S,
      selected: S.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: qk(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
a(pO, "buildCinematicEditorContext");
var Eh, mn, wn, ys, Oy;
const Ze = class Ze extends Re(Fe) {
  constructor(n = {}) {
    super(n);
    O(this, wn);
    O(this, mn, null);
    I(this, mn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = p(this, wn, ys), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, mn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((s = p(this, mn)) == null ? void 0 : s.name) ?? "No scene",
      users: i.map((l) => ({
        ...l,
        statusLabel: l.seen ? "Seen" : "Not seen",
        statusClass: l.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((l) => l.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, wn, Oy).call(this);
  }
};
mn = new WeakMap(), wn = new WeakSet(), ys = /* @__PURE__ */ a(function() {
  var n, i;
  return (i = (n = game.modules.get(_)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Oy = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const s = o.dataset.userId;
      if (!s) return;
      const l = p(this, wn, ys);
      l != null && l.resetForUser && (await l.resetForUser((c = p(this, mn)) == null ? void 0 : c.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = p(this, wn, ys);
    o != null && o.resetForAll && (await o.resetForAll((s = p(this, mn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), a(Ze, "CinematicTrackingApplication"), U(Ze, "APP_ID", `${_}-cinematic-tracking`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Eh = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : Eh.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
let iu = Ze;
function yO(e, t) {
  var n, i, r, o, s, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new iu({ scene: t.scene }).render(!0);
  });
}
a(yO, "bindToolbarEvents");
function bO(e, t) {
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
            t.mutate((y) => y.addCinematic(l));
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
            var u, d, f, h, m, g, y;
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
                (y = (g = ui.notifications) == null ? void 0 : g.warn) == null || y.call(g, "Name already exists.");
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
a(bO, "bindCinematicSelectorEvents");
function vO(e, t) {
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
        const l = vm(n), c = vm(s);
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
a(vO, "bindSwimlaneEvents");
function TO(e, t) {
  var n, i, r, o, s, l, c, u, d, f, h;
  (n = e.querySelector("[data-action='delete-entry']")) == null || n.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    m && (m.type === "timeline" ? (t.mutate((g) => g.removeEntry(m.index)), t.setSelectedPath(null)) : m.type === "branch" && (t.mutate((g) => g.removeBranchEntry(m.index, m.branchIndex, m.branchEntryIndex)), t.setSelectedPath(null)));
  }), (i = e.querySelector("[data-action='step-duration']")) == null || i.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((v) => v.updateStepDuration(g.index, y)) : g.type === "branch" && t.mutate((v) => v.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { duration: Math.max(0, y) }));
  }), (r = e.querySelector("[data-action='add-tween']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (m) {
      if (m.type === "timeline")
        t.mutate((g) => g.addTween(m.index));
      else if (m.type === "branch") {
        const g = t.getEntryAtPath(t.selectedPath);
        if (!g) return;
        const y = { type: "tile-prop", target: "", attribute: "alpha", value: 1 }, v = [...g.tweens ?? [], y];
        t.mutate((b) => b.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { tweens: v }));
      }
    }
  }), (o = e.querySelector("[data-action='change-delay']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((v) => v.updateEntry(g.index, { delay: y })) : g.type === "branch" && t.mutate((v) => v.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { delay: y }));
  }), (s = e.querySelector("[data-action='edit-setup']")) == null || s.addEventListener("click", () => {
    Ws("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Ws("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    Em("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    Em("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
a(TO, "bindDetailPanelEvents");
function wm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
a(wm, "createPlaceablePickerState");
function SO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = gy(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
a(SO, "addTagSelectorToPickerState");
function EO(e, t) {
  const n = Ny(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
a(EO, "addIdSelectorToPickerState");
function CO(e, t) {
  const n = Ny(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
a(CO, "toggleIdSelectorInPickerState");
function wO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
a(wO, "removePickerSelectionAt");
function My(e, t = Mn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = ad(i);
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
a(My, "getPickerSelectedIds");
function LO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = Mn
}) {
  const i = My(e.selections, n), r = t.map((o, s) => {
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
a(LO, "createPlaceablePickerViewModel");
function IO({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
a(IO, "getTagPreviewMessage");
function Ny(e) {
  return e ? `id:${e}` : "";
}
a(Ny, "buildIdSelector");
function kO({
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
  d == null || d.addEventListener("change", (y) => {
    t.tagMode = y.target.value;
  }), u == null || u.addEventListener("input", () => {
    AO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (y) => {
    y.key === "Enter" && (y.preventDefault(), Lm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    Lm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((y) => {
    y.addEventListener("click", () => {
      const v = y.dataset.docId;
      v && CO(t, v) && n();
    }), y.addEventListener("mouseenter", () => {
      const v = y.dataset.docId;
      v && s.hoverByDocumentId(v);
    }), y.addEventListener("mouseleave", () => {
      s.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((y) => {
    y.addEventListener("click", () => {
      const v = Number(y.dataset.selectionIndex);
      wO(t, v) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
a(kO, "bindPlaceablePickerEvents");
function Lm({ root: e, state: t, render: n }) {
  var s;
  const i = e.querySelector("[data-role='tag-input']"), r = (s = i == null ? void 0 : i.value) == null ? void 0 : s.trim(), o = SO(t, r);
  i && (i.value = ""), o && n();
}
a(Lm, "addTagSelector");
function AO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = IO({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
a(AO, "updateTagPreview");
const OO = {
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
function MO(e = {}, t = OO) {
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
a(MO, "resolveHighlightStyle");
function NO(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = MO(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, s = _O(e, r, i);
  e.addChild(s), o.border = s;
  const l = $O(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = xO(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
a(NO, "createHighlightEntry");
function _y(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (Im(e.border), e.border = null), e.sprite && (Im(e.sprite), e.sprite = null));
}
a(_y, "destroyHighlightEntry");
function _O(e, t, n) {
  var s, l;
  const i = ((s = e.document) == null ? void 0 : s.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
a(_O, "createBorderGraphic");
function xO(e, t) {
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
a(xO, "createPulseData");
function $O(e, t, n) {
  var o, s;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((s = n == null ? void 0 : n.Sprite) != null && s.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
a($O, "createTintSprite");
function Im(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
a(Im, "removeAndDestroy");
const Ur = /* @__PURE__ */ new WeakMap(), Gs = /* @__PURE__ */ new Set();
function zs(e, t = {}) {
  if (!e) return !1;
  or(e);
  const n = NO(e, t);
  return n ? (Ur.set(e, n), Gs.add(n), !0) : !1;
}
a(zs, "addHighlight");
function or(e) {
  if (!e) return;
  const t = Ur.get(e);
  t && (_y(t), Gs.delete(t), Ur.delete(e));
}
a(or, "removeHighlight");
function xy(e) {
  return Ur.has(e);
}
a(xy, "hasHighlight");
function $y() {
  for (const e of Gs)
    _y(e), Ur.delete(e.placeable);
  Gs.clear();
}
a($y, "clearAllHighlights");
function DO({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = Mn
}) {
  let i = null;
  const r = /* @__PURE__ */ a(() => {
    var d;
    const c = My(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, y = xy(f);
      m && !g && !y ? zs(f, { mode: "selected" }) : !m && y && !g && or(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ a((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, zs(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ a(() => {
      i && (or(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ a(() => {
      i = null, $y();
    }, "clearAll")
  };
}
a(DO, "createPlaceablePickerHighlightController");
let km = null, Ei = null;
async function PO() {
  return km ?? (km = Promise.resolve().then(() => zv).then((e) => (Ei = e, e))), km;
}
a(PO, "loadPickModeApi");
function Xo() {
  var e;
  (e = Ei == null ? void 0 : Ei.cancelPickMode) == null || e.call(Ei);
}
a(Xo, "cancelLoadedPickMode");
var Ch, St, Ie, No, _o, De, Gt, _t, Dy, Py, Fy, Ry;
const qe = class qe extends Re(Fe) {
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
    O(this, St, wm());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, No, null);
    /** @type {(() => void) | null} */
    O(this, _o, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, De, null);
    O(this, Gt, null);
    I(this, St, wm(n)), I(this, No, n.onApply ?? null), I(this, _o, n.onCancel ?? null), I(this, Gt, DO({
      getSelections: /* @__PURE__ */ a(() => p(this, St).selections, "getSelections"),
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
      ...LO({
        state: p(this, St),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: Mn
      }),
      pickModeActive: p(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), kO({
      root: this.element,
      state: p(this, St),
      render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ a(() => M(this, _t, Dy).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ a(() => M(this, _t, Fy).call(this), "apply"),
      cancel: /* @__PURE__ */ a(() => M(this, _t, Ry).call(this), "cancel"),
      highlightController: p(this, Gt),
      getTagger: /* @__PURE__ */ a(() => {
        var r;
        return window.Tagger ?? ((r = game.modules.get("tagger")) == null ? void 0 : r.api);
      }, "getTagger"),
      getSceneId: /* @__PURE__ */ a(() => {
        var r;
        return (r = canvas.scene) == null ? void 0 : r.id;
      }, "getSceneId")
    }), p(this, Gt).refreshSelectionHighlights();
  }
  async _onClose(n) {
    return p(this, Ie) && (Xo(), I(this, Ie, !1)), p(this, Gt).clearAll(), p(this, De) && (p(this, De).call(this, null), I(this, De, null)), super._onClose(n);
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
      I(r, De, i), r.render(!0);
    });
  }
};
St = new WeakMap(), Ie = new WeakMap(), No = new WeakMap(), _o = new WeakMap(), De = new WeakMap(), Gt = new WeakMap(), _t = new WeakSet(), Dy = /* @__PURE__ */ a(async function() {
  if (p(this, Ie)) {
    Xo(), I(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await PO();
  I(this, Ie, !0), n({
    placeableType: p(this, St).placeableType,
    onPick: /* @__PURE__ */ a((i) => {
      M(this, _t, Py).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ a(() => {
      I(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), Py = /* @__PURE__ */ a(function(n) {
  EO(p(this, St), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
Fy = /* @__PURE__ */ a(function() {
  var i;
  p(this, Ie) && (Xo(), I(this, Ie, !1)), p(this, Gt).clearAll();
  const n = [...p(this, St).selections];
  (i = p(this, No)) == null || i.call(this, n), p(this, De) && (p(this, De).call(this, n), I(this, De, null)), this.close({ force: !0 });
}, "#doApply"), Ry = /* @__PURE__ */ a(function() {
  var n;
  p(this, Ie) && (Xo(), I(this, Ie, !1)), p(this, Gt).clearAll(), (n = p(this, _o)) == null || n.call(this), p(this, De) && (p(this, De).call(this, null), I(this, De, null)), this.close({ force: !0 });
}, "#doCancel"), a(qe, "PlaceablePickerApplication"), U(qe, "APP_ID", `${_}-placeable-picker`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ch = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : Ch.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
let Ys = qe;
function FO(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), s = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", l = s ? [s] : [], c = await Ys.open({ selections: l });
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
          const c = yy[l], u = { type: l };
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
a(FO, "bindTweenFieldEvents");
function RO(e, t) {
  var i, r, o, s, l, c, u, d, f, h;
  function n(m, g, y) {
    m.type === "timeline" ? t.mutate((v) => v.updateEntry(m.index, { sound: y })) : m.type === "branch" && t.mutate((v) => v.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { sound: y }));
  }
  a(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    if (!(y != null && y.sound)) return;
    const v = m.target.value, b = { ...y.sound, src: v };
    b.id || (b.id = gm(v));
    const T = await pm(v);
    T > 0 && (b.duration = T), n(g, y, b);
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
        b.id || (b.id = gm(v));
        const T = await pm(v);
        T > 0 && (b.duration = T), n(m, g, b);
      }, "callback")
    }).render(!0);
  }), (o = e.querySelector("[data-action='change-sound-id']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, id: m.target.value || void 0 });
  }), (s = e.querySelector("[data-action='change-sound-volume']")) == null || s.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, volume: Number(m.target.value) || 0.8 });
  }), (l = e.querySelector("[data-action='change-sound-loop']")) == null || l.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, loop: m.target.checked });
  }), (c = e.querySelector("[data-action='change-sound-fadein']")) == null || c.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fadeIn: Number(m.target.value) || void 0 });
  }), (u = e.querySelector("[data-action='change-sound-fadeout']")) == null || u.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fadeOut: Number(m.target.value) || void 0 });
  }), (d = e.querySelector("[data-action='change-sound-duration']")) == null || d.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, duration: Number(m.target.value) || 0 });
  }), (f = e.querySelector("[data-action='change-sound-fireandforget']")) == null || f.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, fireAndForget: m.target.checked });
  }), (h = e.querySelector("[data-action='change-stopsound-id']")) == null || h.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    g && (g.type === "timeline" ? t.mutate((y) => y.updateEntry(g.index, { stopSound: m.target.value })) : g.type === "branch" && t.mutate((y) => y.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { stopSound: m.target.value })));
  });
}
a(RO, "bindSoundFieldEvents");
function HO(e, t) {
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
    JA({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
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
a(HO, "bindSpecialEntryEvents");
function BO(e, t) {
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
a(BO, "bindSegmentGraphEvents");
function qO(e, t) {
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
    const { enterPickMode: d } = await Promise.resolve().then(() => zv);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ a((h) => {
        var y, v;
        const m = (v = (y = h.flags) == null ? void 0 : y.tagger) == null ? void 0 : v.tags, g = m != null && m.length ? `tag:${m[0]}` : `id:${h.id}`;
        t.setSegmentGate({ ...u, target: g });
      }, "onPick")
    });
  });
  for (const [u, d] of [["change-gate-anim-idle", "idle"], ["change-gate-anim-hover", "hover"], ["change-gate-anim-dim", "dim"]])
    (o = e.querySelector(`[data-action='${u}']`)) == null || o.addEventListener("change", (f) => {
      var b;
      const h = (b = t.state.activeSegment) == null ? void 0 : b.gate;
      if (!h) return;
      const m = f.target.value.trim(), g = m ? m.split(",").map((T) => T.trim()).filter(Boolean) : void 0, y = { ...h.animation ?? {} };
      g != null && g.length ? y[d] = g.length === 1 ? g[0] : g : delete y[d];
      const v = { ...h, animation: Object.keys(y).length ? y : void 0 };
      v.animation || delete v.animation, t.setSegmentGate(v);
    });
  (s = e.querySelector("[data-action='change-segment-next']")) == null || s.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (l = e.querySelector("[data-action='edit-segment-setup']")) == null || l.addEventListener("click", () => {
    Ws("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Ws("landing", { state: t.state, mutate: t.mutate });
  });
}
a(qO, "bindSegmentDetailEvents");
function UO(e, t) {
  e instanceof HTMLElement && (yO(e, t), bO(e, t), BO(e, t), vO(e, t), TO(e, t), FO(e, t), RO(e, t), HO(e, t), qO(e, t));
}
a(UO, "bindCinematicEditorEvents");
const jO = Object.freeze([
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
]), WO = Object.freeze(
  jO.map((e) => `modules/${_}/templates/cinematic-editor/${e}.html`)
);
let Am = null;
async function VO(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (Am ?? (Am = t(WO)), await Am);
}
a(VO, "ensureCinematicEditorPartialsLoaded");
const GO = D("cinematic.editor");
var wh, Et, J, lt, hn, Ct, zt, ye, Ki, ni, ii, Ji, z, Hy, By, qy, Uy, ou, su, jy, au, Wy, Vy, Gy, zy, Yy;
const et = class et extends Re(Fe) {
  constructor(n = {}) {
    super(n);
    O(this, z);
    O(this, Et, null);
    O(this, J, null);
    O(this, lt, null);
    O(this, hn, /* @__PURE__ */ new Set());
    O(this, Ct, !1);
    O(this, zt, new tu(50));
    O(this, ye, new nu({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ a((n) => {
        const i = QA(p(this, J), n);
        i.applied && (I(this, J, i.state), I(this, Ct, !0));
      }, "onFlush")
    }));
    O(this, Ki, null);
    O(this, ni, null);
    O(this, ii, null);
    O(this, Ji, null);
    I(this, Et, n.scene ?? canvas.scene ?? null), I(this, J, fi.fromScene(p(this, Et))), I(this, Ki, new eu({
      target: document,
      onUndo: /* @__PURE__ */ a(() => M(this, z, ou).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ a(() => M(this, z, su).call(this), "onRedo")
    })), I(this, ni, new Zc({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot")
    })), I(this, ii, new Jc({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ a(() => p(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ a((i) => {
        I(this, J, p(this, J).switchSegment(i)), I(this, lt, null), p(this, hn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), I(this, Ji, new Qc({
      getApi: /* @__PURE__ */ a(() => {
        var i, r;
        return (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ a((i) => M(this, z, Yy).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await VO(), pO({
      scene: p(this, Et),
      state: p(this, J),
      selectedPath: p(this, lt),
      expandedTweens: p(this, hn),
      dirty: p(this, Ct),
      canUndo: p(this, z, qy),
      canRedo: p(this, z, Uy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), UO(this.element, M(this, z, Hy).call(this)), p(this, Ji).bind(), p(this, ii).restoreAfterRender(), p(this, Ki).bind();
  }
  async close(n = {}) {
    if ((await Ok({
      dirty: p(this, Ct),
      force: n.force,
      flushPending: /* @__PURE__ */ a(() => {
        p(this, ye).hasPending && p(this, ye).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ a(() => M(this, z, au).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return p(this, ye).dispose(), p(this, Ki).dispose(), p(this, Ji).dispose(), p(this, ii).dispose(), super._onClose(n);
  }
};
Et = new WeakMap(), J = new WeakMap(), lt = new WeakMap(), hn = new WeakMap(), Ct = new WeakMap(), zt = new WeakMap(), ye = new WeakMap(), Ki = new WeakMap(), ni = new WeakMap(), ii = new WeakMap(), Ji = new WeakMap(), z = new WeakSet(), Hy = /* @__PURE__ */ a(function() {
  return XA({
    getState: /* @__PURE__ */ a(() => p(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ a(() => p(this, lt), "getSelectedPath"),
    getScene: /* @__PURE__ */ a(() => p(this, Et), "getScene"),
    getExpandedTweens: /* @__PURE__ */ a(() => p(this, hn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ a(() => p(this, ni).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ a((n) => M(this, z, By).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ a((n) => {
      I(this, lt, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ a((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), I(this, J, p(this, J).switchCinematic(n)), I(this, lt, null), p(this, hn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ a((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), I(this, J, p(this, J).switchSegment(n)), I(this, lt, null), p(this, hn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ a((n, i) => M(this, z, jy).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ a(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ a(() => {
      p(this, ye).cancelTimer(), p(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ a((n, i, r) => p(this, ni).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ a(() => p(this, ni).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ a(() => M(this, z, au).call(this), "save"),
    play: /* @__PURE__ */ a(() => M(this, z, Wy).call(this), "play"),
    resetTracking: /* @__PURE__ */ a(() => M(this, z, Vy).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ a(() => M(this, z, Gy).call(this), "exportJSON"),
    validate: /* @__PURE__ */ a(() => M(this, z, zy).call(this), "validate"),
    undo: /* @__PURE__ */ a(() => M(this, z, ou).call(this), "undo"),
    redo: /* @__PURE__ */ a(() => M(this, z, su).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
By = /* @__PURE__ */ a(function(n) {
  p(this, zt).record(p(this, J)), I(this, J, n(p(this, J))), I(this, Ct, !0), this.render({ force: !0 });
}, "#mutate"), qy = /* @__PURE__ */ a(function() {
  return p(this, zt).canUndo;
}, "#canUndo"), Uy = /* @__PURE__ */ a(function() {
  return p(this, zt).canRedo;
}, "#canRedo"), ou = /* @__PURE__ */ a(function() {
  const n = p(this, zt).undo(p(this, J));
  n && (I(this, J, n), I(this, Ct, !0), this.render({ force: !0 }));
}, "#undo"), su = /* @__PURE__ */ a(function() {
  const n = p(this, zt).redo();
  n && (I(this, J, n), I(this, Ct, !0), this.render({ force: !0 }));
}, "#redo"), jy = /* @__PURE__ */ a(function(n, i) {
  p(this, lt) != null && p(this, ye).queue({ entryPath: p(this, lt), tweenIndex: n, patch: i });
}, "#queueTweenChange"), au = /* @__PURE__ */ a(async function() {
  var i, r;
  const n = await Nk({
    scene: p(this, Et),
    state: p(this, J),
    loadState: /* @__PURE__ */ a((o, s) => fi.fromScene(o, s), "loadState"),
    flushPending: /* @__PURE__ */ a(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (I(this, J, n.state), I(this, Ct, n.dirty), n.resetHistory && p(this, zt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), Wy = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await _k({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), Vy = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await xk({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), Gy = /* @__PURE__ */ a(async function() {
  await $k({
    data: p(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), zy = /* @__PURE__ */ a(function() {
  kk({
    data: p(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
Yy = /* @__PURE__ */ a(function(n) {
  GO.debug("Playback event.", { type: n.type, event: n }), p(this, ii).handleEvent(n);
}, "#onPlaybackEvent"), a(et, "CinematicEditorApplication"), U(et, "APP_ID", `${_}-cinematic-editor`), U(et, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(et, et, "DEFAULT_OPTIONS"),
  {
    id: et.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((wh = te(et, et, "DEFAULT_OPTIONS")) == null ? void 0 : wh.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
let ru = et;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
a(Q, "getAnimationTarget");
const Ky = /* @__PURE__ */ new Map();
function ne(e, t) {
  Ky.set(e, t);
}
a(ne, "registerBehaviour");
function yd(e) {
  return Ky.get(e);
}
a(yd, "getBehaviour");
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
  var T, S, E, A, C, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = He(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((T = i.pivot) == null ? void 0 : T.x) || ((S = i.pivot) == null ? void 0 : S.y)), m = h ? (((A = (E = e.document) == null ? void 0 : E.shape) == null ? void 0 : A.width) ?? 0) / 2 : 0, g = h ? (((L = (C = e.document) == null ? void 0 : C.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, v = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(k) {
      if (b >= o) return;
      b += k;
      const N = Math.min(b / o, 1), x = s(N), P = l + (u - l) * x, F = c + (d - c) * x;
      i.scale.x = P, i.scale.y = F, h && (i.position.x = y - m * (P - l), i.position.y = v - g * (F - c));
    },
    detach() {
      i.scale.x = l, i.scale.y = c, h && (i.position.x = y, i.position.y = v);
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
      const g = Math.min(h / s, 1), y = l(g);
      i.position.x = u + r * (1 - y), i.position.y = d + o * (1 - y), i.alpha = f * y;
    },
    detach() {
      i.position.x = u, i.position.y = d, i.alpha = f;
    }
  };
});
const zO = D("cinematic.sprite-visual-behaviours");
function YO(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ a((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = s(c, l, e + 1 / 3), r = s(c, l, e), o = s(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
a(YO, "hslToInt");
ne("glow", (e, t = {}) => {
  var y, v;
  const n = Q(e);
  if (!((y = n == null ? void 0 : n.texture) != null && y.baseTexture)) return { update() {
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
      const T = (Math.sin(g * l) + 1) / 2;
      d.visible = n.visible !== !1, d.alpha = o * (0.5 + 0.5 * T) * (n.alpha ?? 1), d.scale.set(n.scale.x, n.scale.y), d.angle = (i.rotation ?? 0) + (n.angle - m);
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
      l = (l + c * i) % 1, n.tint = YO(l, r, o);
    },
    detach() {
      n.tint = s;
    }
  };
});
ne("shadowLift", (e, t = {}) => {
  var m, g, y;
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = PIXI.DropShadowFilter ?? ((m = PIXI.filters) == null ? void 0 : m.DropShadowFilter) ?? ((y = (g = globalThis.PIXI) == null ? void 0 : g.filters) == null ? void 0 : y.DropShadowFilter);
  if (!i)
    return zO.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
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
        const b = Math.min(h / c, 1), T = u(b);
        d.distance = r * T, d.alpha = s * T;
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
  const m = n.scale.x, g = n.scale.y, y = n.angle;
  let v = 0;
  function b(T) {
    return T = (T % s + s) % s, T < r ? { x: T, y: 0 } : (T -= r, T < o ? { x: r, y: T } : (T -= o, T < r ? { x: r - T, y: o } : (T -= r, { x: 0, y: o - T })));
  }
  return a(b, "perimeterPoint"), {
    update(T) {
      v = (v + T * l) % s, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - y, h.clear(), h.lineStyle(f, u, 1);
      const S = 16, E = c / S, A = b(v);
      h.moveTo(A.x, A.y);
      for (let C = 1; C <= S; C++) {
        const L = b(v + C * E);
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
  const y = n.scale.x, v = n.scale.y, b = n.angle;
  let T = 0;
  return {
    update(S) {
      if (T = (T + S * s) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / v), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), T < d) {
        const E = T - l;
        m.beginFill(16777215, 1), m.moveTo(E, 0), m.lineTo(E + l, 0), m.lineTo(E + l - o, o), m.lineTo(E - o, o), m.closePath(), m.endFill();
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
  const m = n.scale.x, g = n.scale.y, y = n.angle, v = [];
  function b() {
    const T = Math.random();
    let S, E;
    return T < 0.7 ? (S = Math.random() * r, E = o) : T < 0.85 ? (S = 0, E = o * 0.5 + Math.random() * o * 0.5) : (S = r, E = o * 0.5 + Math.random() * o * 0.5), {
      x: S,
      y: E,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -l * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return a(b, "spawnParticle"), {
    update(T) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - y, v.length < s && v.push(b());
      for (let S = v.length - 1; S >= 0; S--) {
        const E = v[S];
        if (E.life += T, E.life >= E.maxLife) {
          v.splice(S, 1);
          continue;
        }
        E.x += E.vx * T, E.y += E.vy * T, E.vx += (Math.random() - 0.5) * 0.05 * T;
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), s = t.maxRadius ?? Math.sqrt(r * r + o * o) / 2, l = t.rings ?? 3, c = t.interval ?? 30, u = t.speed ?? 1.5, d = t.color ?? 4513279, f = t.alpha ?? 0.4, h = t.lineWidth ?? 1.5, m = new PIXI.Container();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2);
  const g = new PIXI.Graphics();
  m.addChild(g), e.addChild(m);
  const y = n.scale.x, v = n.scale.y, b = n.angle, T = [];
  let S = 0, E = 0;
  return {
    update(A) {
      S += A, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / v), m.angle = n.angle - b, S >= E && T.length < l && (T.push({ radius: 0, alpha: f }), E = S + c);
      for (let k = T.length - 1; k >= 0; k--) {
        const N = T[k];
        N.radius += u * A, N.alpha = f * (1 - N.radius / s), N.radius >= s && T.splice(k, 1);
      }
      g.clear();
      const C = r / 2, L = o / 2;
      for (const k of T)
        g.lineStyle(h, d, k.alpha * (n.alpha ?? 1)), g.drawCircle(C, L, k.radius);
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
  const g = n.scale.x, y = n.scale.y, v = n.angle, b = [];
  for (let E = 0; E < l; E++)
    b.push({
      phase: E / l * s,
      speedMul: 0.7 + Math.random() * 0.6,
      color: E % 2 === 0 ? u : d
    });
  function T(E) {
    return E = (E % s + s) % s, E < r ? { x: E, y: 0 } : (E -= r, E < o ? { x: r, y: E } : (E -= o, E < r ? { x: r - E, y: o } : (E -= r, { x: 0, y: o - E })));
  }
  a(T, "perimeterPoint");
  let S = 0;
  return {
    update(E) {
      S += E, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / y), m.angle = n.angle - v, m.clear();
      for (const A of b) {
        const C = T(A.phase + S * c * A.speedMul);
        m.beginFill(A.color, 1), m.drawCircle(C.x, C.y, f), m.endFill();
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
  const g = n.scale.x, y = n.scale.y, v = n.angle, b = [];
  for (let E = 0; E < s; E++) {
    const A = Math.floor(Math.random() * 4);
    let C, L, k;
    switch (A) {
      case 0:
        C = Math.random() * r, L = 0, k = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        C = r, L = Math.random() * o, k = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        C = Math.random() * r, L = o, k = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        C = 0, L = Math.random() * o, k = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: C, sy: L, angle: k, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let T = !1, S = 0;
  return {
    update(E) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - v, T)
        S += E * 0.03;
      else {
        T = !0;
        for (const C of b)
          C.grown || (C.currentLength += (C.targetLength - C.currentLength) * d * E, C.currentLength >= C.targetLength * 0.99 ? (C.currentLength = C.targetLength, C.grown = !0) : T = !1);
      }
      const A = T ? u * (0.7 + 0.3 * Math.sin(S)) : u;
      h.clear(), h.lineStyle(1.5, c, A * (n.alpha ?? 1));
      for (const C of b)
        C.currentLength <= 0 || (h.moveTo(C.sx, C.sy), h.lineTo(C.sx + Math.cos(C.angle) * C.currentLength, C.sy + Math.sin(C.angle) * C.currentLength));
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
      const m = s / 16.667, g = Math.abs(f / m % 2 - 1), y = l(g);
      n[u] = r + (o - r) * y;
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", s = t.period ?? 3e3, l = He(t.easing ?? "easeInOutCosine"), c = rd(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const y = s / 16.667, v = Math.abs(m / y % 2 - 1), b = l(v), T = c(d, f, b);
      n.tint = u.from(T).valueOf();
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
const Cr = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function Qo(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
a(Qo, "normalizeBehaviourList");
function KO(e) {
  return e ? {
    always: Qo(e.always, Cr.always),
    idle: Qo(e.idle, Cr.idle),
    hover: Qo(e.hover, Cr.hover),
    dim: Qo(e.dim, Cr.dim)
  } : { ...Cr };
}
a(KO, "normalizeConfig");
function Jy(e) {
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
a(Jy, "captureAnimationTargetState");
function JO(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
a(JO, "restoreAnimationTargetState");
function XO(e) {
  return 1 - (1 - e) ** 3;
}
a(XO, "easeOutCubic");
function QO(e, t, n) {
  if (!e || !t) return;
  const i = XO(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
a(QO, "blendAnimationTargetState");
function ZO(e) {
  const t = Q(e);
  return {
    blendFrom: Jy(t),
    blendElapsed: 0
  };
}
a(ZO, "captureTileAnimationBlendStart");
function eM({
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
  return c ? (tM({ placeable: e, mesh: c, blendFrom: t, blendElapsed: s, dt: i, t: l, logger: o }), QO(c, t, l), nM({ mesh: c, blendElapsed: s, dt: i, logger: o }), { blendFrom: t, blendElapsed: s }) : { blendFrom: t, blendElapsed: s };
}
a(eM, "applyTileAnimationBlendFrame");
function tM({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: s }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = s.log) == null || f.call(
    s,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
a(tM, "logBlendFrame");
function nM({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
a(nM, "logBlendResult");
function lu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
a(lu, "resolveAnimationStateEntries");
function sr(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
a(sr, "getBehaviourEntryName");
function Xy(e) {
  return typeof e == "string" ? void 0 : e;
}
a(Xy, "getBehaviourEntryOptions");
function Om({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = yd,
  logger: o = console
}) {
  var l;
  const s = [];
  for (const c of e ?? []) {
    const u = sr(c), d = Xy(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    s.push(f(t, d, n));
  }
  return s;
}
a(Om, "createBehaviourInstances");
function iM(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = sr(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
a(iM, "mapBehaviourInstancesByName");
function rM(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = sr(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
a(rM, "collectReusableBehaviourNames");
function oM({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: s,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = yd
}) {
  var b, T, S;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = lu(t, n), m = lu(t, i), g = iM(h, r), y = rM(m, g);
  lM({
    logger: c,
    tileId: d,
    currentState: n,
    nextState: i,
    oldEntries: h,
    newEntries: m,
    mesh: f,
    canonicalState: o
  }), (T = c.log) == null || T.call(
    c,
    `  reused: [${[...y].join(", ")}]  detaching: [${[...g.keys()].filter((E) => !y.has(E)).join(", ")}]`
  ), s(), sM({ oldByName: g, reusable: y, mesh: f, logger: c }), l(), f && ((S = c.log) == null || S.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const v = aM({
    newEntries: m,
    oldByName: g,
    reusable: y,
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
a(oM, "transitionTileAnimationState");
function sM({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, s] of e)
    t.has(o) || (s.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
a(sM, "detachStaleBehaviours");
function aM({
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
    const m = sr(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = s.log) == null || u.call(s, `  → reuse "${m}"`);
      continue;
    }
    const g = Xy(h), y = l(m);
    if (!y) {
      (d = s.warn) == null || d.call(s, `TileAnimator: unknown behaviour "${m}"`);
      continue;
    }
    c.push(y(i, g, r)), o && ((f = s.log) == null || f.call(
      s,
      `  → create "${m}" — mesh after factory: scale=(${o.scale.x.toFixed(4)}, ${o.scale.y.toFixed(4)}) alpha=${o.alpha.toFixed(4)} pos=(${o.position.x.toFixed(2)}, ${o.position.y.toFixed(2)})`
    ));
  }
  return c;
}
a(aM, "buildNextActiveBehaviours");
function lM({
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
  const c = r.map((g) => sr(g)), u = o.map((g) => sr(g));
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
a(lM, "logTransitionStart");
const cM = D("cinematic.tile-animator");
var Se, ri, Ge, wt, gn, pn, Yt, Lt, Xi, ae, Qy, bs, Zy, eb, tb, nb, ib, rb;
const $r = class $r {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    O(this, ae);
    O(this, Se);
    O(this, ri);
    O(this, Ge, null);
    O(this, wt, []);
    O(this, gn, []);
    O(this, pn, null);
    O(this, Yt, null);
    O(this, Lt, null);
    O(this, Xi, 0);
    I(this, Se, t), I(this, ri, KO(n));
  }
  /** Current animation state name. */
  get state() {
    return p(this, Ge);
  }
  /**
   * Start animating in the given state.
   * @param {string} [state="idle"]
   */
  start(t = "idle") {
    I(this, Ge, t), I(this, pn, (n) => {
      if (p(this, Se).destroyed || !p(this, Se).transform) {
        this.detach();
        return;
      }
      if (!p(this, Yt)) {
        if (M(this, ae, Qy).call(this), !p(this, Yt)) return;
        M(this, ae, ib).call(this), M(this, ae, tb).call(this, p(this, Ge));
        return;
      }
      p(this, Lt) && M(this, ae, bs).call(this);
      for (const i of p(this, gn)) i.update(n);
      for (const i of p(this, wt)) i.update(n);
      M(this, ae, eb).call(this, n);
    }), canvas.app.ticker.add(p(this, pn));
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
    if (t === p(this, Ge)) return;
    if (!p(this, Yt)) {
      I(this, Ge, t);
      return;
    }
    const n = oM({
      placeable: p(this, Se),
      config: p(this, ri),
      currentState: p(this, Ge),
      nextState: t,
      activeBehaviours: p(this, wt),
      canonicalState: p(this, Yt),
      captureBlendStart: /* @__PURE__ */ a(() => M(this, ae, Zy).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ a(() => M(this, ae, bs).call(this), "restoreCanonical")
    });
    if (p(this, Lt)) {
      const i = p(this, Lt);
      cM.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    I(this, Ge, n.currentState), I(this, wt, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    p(this, Se).destroyed || !p(this, Se).transform ? (I(this, wt, []), I(this, gn, [])) : (M(this, ae, nb).call(this), M(this, ae, rb).call(this), M(this, ae, bs).call(this)), I(this, Lt, null), I(this, Ge, null), p(this, pn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, pn)), I(this, pn, null));
  }
};
Se = new WeakMap(), ri = new WeakMap(), Ge = new WeakMap(), wt = new WeakMap(), gn = new WeakMap(), pn = new WeakMap(), Yt = new WeakMap(), Lt = new WeakMap(), Xi = new WeakMap(), ae = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
Qy = /* @__PURE__ */ a(function() {
  const t = Q(p(this, Se));
  I(this, Yt, Jy(t));
}, "#captureCanonical"), bs = /* @__PURE__ */ a(function() {
  const t = Q(p(this, Se));
  JO(t, p(this, Yt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
Zy = /* @__PURE__ */ a(function() {
  const { blendFrom: t, blendElapsed: n } = ZO(p(this, Se));
  I(this, Lt, t), I(this, Xi, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
eb = /* @__PURE__ */ a(function(t) {
  const n = eM({
    placeable: p(this, Se),
    blendFrom: p(this, Lt),
    blendElapsed: p(this, Xi),
    dt: t,
    blendFrames: $r.BLEND_FRAMES
  });
  I(this, Lt, n.blendFrom), I(this, Xi, n.blendElapsed);
}, "#applyBlend"), tb = /* @__PURE__ */ a(function(t) {
  I(this, Ge, t), p(this, wt).push(
    ...Om({
      entries: lu(p(this, ri), t),
      placeable: p(this, Se)
    })
  );
}, "#attachBehaviours"), nb = /* @__PURE__ */ a(function() {
  for (const t of p(this, wt)) t.detach();
  I(this, wt, []);
}, "#detachBehaviours"), ib = /* @__PURE__ */ a(function() {
  p(this, gn).push(
    ...Om({
      entries: p(this, ri).always ?? [],
      placeable: p(this, Se),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), rb = /* @__PURE__ */ a(function() {
  for (const t of p(this, gn)) t.detach();
  I(this, gn, []);
}, "#detachAlwaysBehaviours"), a($r, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U($r, "BLEND_FRAMES", 8);
let pi = $r;
const ob = D("cinematic.dependency-waits");
function uM({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
a(uM, "waitForReady");
async function dM(e = 1e4, {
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
      var y, v;
      (v = (y = n.notifications) == null ? void 0 : y.info) == null || v.call(y, `[${_}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var v, b, T, S;
      const y = (b = (v = t.modules.get(_)) == null ? void 0 : v.api) == null ? void 0 : b.tween;
      y != null && y.Timeline ? (o(g), l(m), f(y.Timeline)) : i() - h > e && (o(g), l(m), ob.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (S = (T = n.notifications) == null ? void 0 : T.warn) == null || S.call(T, `[${_}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
a(dM, "waitForTweenAPI");
async function sb(e = 5e3, {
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
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), ob.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
a(sb, "waitForTagger");
const Jt = D("cinematic.segments");
function ab(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
a(ab, "getSegmentOrder");
function fM(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const s of r) i.add(s);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
a(fM, "resolveSavedSegmentProgress");
function mM(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Jt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
a(mM, "applyCinematicSetup");
function hM(e, t, n, i) {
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
a(hM, "applyCompletedSegmentStates");
function gM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(gM, "applySegmentSetup");
function pM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(pM, "applySegmentLanding");
function lb(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = ab(e);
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
a(lb, "applyAllSegmentLandingStates");
const yM = "cinematic", Dl = 5, Ne = D("cinematic.data-store");
function bM(e, t) {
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
a(bM, "validateSingleCinematic");
function vM(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
a(vM, "getSceneForCinematicData");
function ul(e) {
  const t = vM(e);
  let n = (t == null ? void 0 : t.getFlag(_, yM)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Ne.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = fd(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = md(r);
    n.version = Dl;
  }
  if (n.version > Dl)
    return Ne.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: Dl
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return Ne.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = bM(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
a(ul, "getCinematicData");
function Ks(e, t = "default") {
  var i;
  const n = ul(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
a(Ks, "getNamedCinematic");
function TM(e) {
  const t = ul(e);
  return t ? Object.keys(t.cinematics) : [];
}
a(TM, "listCinematicNames");
const SM = D("cinematic.progress");
function bd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
a(bd, "progressFlagKey");
function EM(e, t, n, i) {
  game.user.setFlag(_, bd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
a(EM, "saveSegmentProgress");
function cb(e, t = "default") {
  game.user.unsetFlag(_, bd(e, t)).catch(() => {
  });
}
a(cb, "clearProgress");
function ub(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(_, bd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
a(ub, "getSavedProgress");
function Ti(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
a(Ti, "seenFlagKey");
function CM(e, t = "default") {
  return !!game.user.getFlag(_, Ti(e, t));
}
a(CM, "hasSeenCinematic");
function wM(e = 3e5) {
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
    n - o.timestamp > e && (SM.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(_, r).catch(() => {
    }));
  }
}
a(wM, "cleanupStaleProgressFlags");
function Vo(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
a(Vo, "resolveSceneId");
async function LM({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const s = Vo(e, i);
  return !s || !n ? !1 : (await n.unsetFlag(_, Ti(s, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${_}] Cinematic: cleared seen flag for "${t}" on scene ${s}.`), !0);
}
a(LM, "resetCinematicSeen");
async function IM({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const s = Vo(e, r);
  if (!s || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(_, Ti(s, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${_}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${s}.`), !0) : !1;
}
a(IM, "resetCinematicSeenForUser");
async function kM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Vo(e, i);
  if (!o) return !1;
  const s = Ti(o, t), l = n.users.map((d) => d.getFlag(_, s) ? d.unsetFlag(_, s) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${_}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
a(kM, "resetCinematicSeenForAll");
function AM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Vo(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = Ti(r, t);
  return n.users.map((s) => ({
    userId: s.id,
    name: s.name,
    color: s.color ?? "#888888",
    isGM: s.isGM,
    seen: !!s.getFlag(_, o)
  }));
}
a(AM, "getCinematicSeenStatus");
function OM({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Ks,
  getWrapper: r = ul
} = {}) {
  const o = Vo(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
a(OM, "hasCinematicData");
const db = "eidolonCinematicEditor";
function MM(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
a(MM, "getSceneControlList");
function NM(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
a(NM, "getPreferredEditorControl");
function _M(e, t = db) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
a(_M, "hasSceneControlTool");
function xM(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
a(xM, "addSceneControlTool");
function $M({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = db
} = {}) {
  if (!t) return !1;
  const r = MM(e);
  if (!r.length) return !1;
  const o = NM(r);
  return !o || _M(o.tools, i) ? !1 : (xM(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
a($M, "registerCinematicEditorButton");
function DM(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
a(DM, "listCanvasReadyCinematics");
function PM(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
a(PM, "findSavedProgressCandidate");
function fb(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
a(fb, "isCinematicSeen");
function FM(e, t, n) {
  return t.find((i) => !fb(e, i, n)) ?? null;
}
a(FM, "findFirstUnseenCinematic");
function RM(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : fb(e, r, n));
}
a(RM, "listSeenCinematics");
const of = class of {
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
a(of, "CinematicPlaybackSession");
let cu = of;
const uu = /* @__PURE__ */ new Set(), HM = D("cinematic.playback-progress");
function BM(e) {
  for (const t of uu)
    try {
      t(e);
    } catch (n) {
      HM.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
a(BM, "emitPlaybackEvent");
function qM(e) {
  return uu.add(e), () => uu.delete(e);
}
a(qM, "onPlaybackProgress");
const UM = D("cinematic.gates");
async function jM(e, t, n, {
  AnimatorClass: i = pi,
  createAwaitPromiseFn: r = iy,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const s = { ...e };
  UM.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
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
a(jM, "processGate");
function WM(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
a(WM, "getCrossSceneTransition");
async function VM({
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
  const u = WM(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${_}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), s == null || s(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(_, Ti(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${_}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
a(VM, "handleCrossSceneTransition");
async function GM({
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
  buildSegmentTimeline: d = lk,
  computeDuration: f = pd
}) {
  const h = f(i.timeline);
  u({ type: "timeline-start", segmentName: n, durationMs: h });
  const { tl: m } = d(
    { setup: {}, timeline: i.timeline },
    r,
    o,
    {
      timelineName: `cinematic-${e}-${t}-${n}`,
      onStepComplete: /* @__PURE__ */ a((y) => {
        u({ type: "step-complete", segmentName: n, stepIndex: y });
      }, "onStepComplete")
    }
  ), g = m.run({
    broadcast: s,
    commit: s
  });
  c.setActiveHandle(g);
  try {
    await zM({ tl: m, abortController: l });
  } catch (y) {
    if (y.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw y;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
a(GM, "runSegmentTimeline");
function zM({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
a(zM, "waitForTimelineOutcome");
async function YM({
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
  seenKey: h = Ti,
  applyLandingStates: m = lb
}) {
  return s.clearActiveRun(), l(e, t), c(), s.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${_}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${_}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
a(YM, "finalizeCinematicPlayback");
function KM({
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
  getSceneCinematic: r = Ks,
  resolveTargets: o = cd,
  waitForTimeline: s = dM,
  waitForSelectorDependencies: l = sb,
  stopSounds: c = nk,
  emitEvent: u = BM,
  getProgress: d = ub,
  saveProgress: f = EM,
  clearSceneProgress: h = cb,
  handleTransition: m = VM,
  logger: g = console,
  notifications: y = /* @__PURE__ */ a(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function v(b, T = "default", S = null) {
    var ce, Z, ue;
    const E = b ?? n();
    if (!E) return;
    const A = `${E}:${T}`;
    if (S || (S = /* @__PURE__ */ new Set()), S.has(A)) {
      g.warn(`[${_}] Cinematic: circular transition detected at "${A}". Stopping chain.`), (Z = (ce = y()) == null ? void 0 : ce.warn) == null || Z.call(ce, "Cinematic: circular transition detected, stopping.");
      return;
    }
    S.add(A), e.cancelRunning("replaced");
    const C = r(E, T);
    if (!C) {
      g.warn(`[${_}] Cinematic: no cinematic "${T}" on scene ${E}.`);
      return;
    }
    const L = await s();
    if (!L || n() !== E || (await l(), n() !== E)) return;
    const { targets: k, unresolved: N } = o(C);
    if (g.log(`[${_}] Cinematic "${T}": resolved ${k.size} targets`), N.length && g.warn(`[${_}] Cinematic "${T}": skipping ${N.length} unresolved: ${N.join(", ")}`), k.size === 0) {
      g.warn(`[${_}] Cinematic "${T}": no targets could be resolved on scene ${E}.`);
      return;
    }
    const x = vk(C);
    e.setSnapshot(Z0(x, k), k);
    const P = d(E, T), F = e.startWalker(), j = C.synchronized === !0 && game.user.isGM, R = ab(C);
    if (R.length === 0) {
      g.warn(`[${_}] Cinematic "${T}": no segments to execute.`);
      return;
    }
    const { startIdx: W, completedSegments: G } = fM(R, P);
    P && W > 0 && g.log(`[${_}] Cinematic "${T}": resuming from segment "${P.currentSegment}" (${G.size} completed)`), mM(C, k, { cinematicName: T }), hM(C, k, R, W);
    let q = !1, B = !1;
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
        const de = R[ie], Me = C.segments[de];
        if (g.log(`[${_}] Cinematic "${T}": entering segment "${de}"`), u({ type: "segment-start", segmentName: de }), f(E, T, de, [...G]), Me.gate) {
          u({ type: "gate-wait", segmentName: de, gate: Me.gate });
          try {
            await jM(Me.gate, k, F);
          } catch (Sr) {
            if (F.signal.aborted) {
              q = !0;
              break;
            }
            throw Sr;
          }
          u({ type: "gate-resolved", segmentName: de });
        }
        if (F.signal.aborted) {
          q = !0;
          break;
        }
        if (gM(Me, k, { cinematicName: T, segmentName: de }), (ue = Me.timeline) != null && ue.length && (await GM({
          id: E,
          cinematicName: T,
          segmentName: de,
          segment: Me,
          targets: k,
          Timeline: L,
          isSynchronized: j,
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
        pM(Me, k, { cinematicName: T, segmentName: de }), u({ type: "segment-complete", segmentName: de }), G.add(de);
        const K = await m({
          sceneId: E,
          cinematicName: T,
          data: C,
          segment: Me,
          visitedChain: S,
          clearProgress: h,
          stopSounds: c
        });
        if (K.handled) {
          e.clearActiveRun(), t == null || t(K.pending);
          return;
        }
      }
    } catch (ie) {
      B = !0, g.error(`[${_}] Cinematic "${T}" error on scene ${E}:`, ie);
    }
    await YM({
      id: E,
      cinematicName: T,
      data: C,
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
a(KM, "createCinematicPlaybackController");
function JM({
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
  getCanvas: y = /* @__PURE__ */ a(() => globalThis.canvas, "getCanvas"),
  getGame: v = /* @__PURE__ */ a(() => globalThis.game, "getGame")
}) {
  let b = 0, T = null;
  function S(A) {
    T = A;
  }
  a(S, "setPendingCinematic");
  async function E() {
    var j;
    const A = ++b, C = e.withOperation(`canvas-ready-${A}`);
    if (C.event("canvas-ready", { generation: A, gameReady: (j = v()) == null ? void 0 : j.ready }), await i(), A !== b) return;
    C.debug("Game is ready.");
    const L = y(), k = L == null ? void 0 : L.scene;
    if (!k) {
      C.debug("No canvas scene; exiting.");
      return;
    }
    if (T && T.sceneId === k.id) {
      const R = T;
      T = null, C.info("Picking up pending cross-scene transition.", {
        sceneId: k.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(k.id, R.cinematicName, R.visitedChain);
      } catch (W) {
        C.error("Pending transition playback failed.", W, {
          sceneId: k.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    T = null;
    const N = o(k.id);
    if (!N) {
      C.debug("No cinematic flag on scene; exiting.", { sceneId: k.id });
      return;
    }
    C.debug("Found cinematic flag data.", {
      sceneId: k.id,
      count: Object.keys(N.cinematics).length
    });
    const x = s(N);
    if (x.length === 0) {
      C.debug("No canvasReady cinematics; exiting.", { sceneId: k.id });
      return;
    }
    const P = l(k.id, x, d);
    if (A !== b) return;
    if (P) {
      C.info("Resuming saved cinematic progress.", {
        sceneId: k.id,
        cinematicName: P.name,
        segmentName: P.savedProgress.currentSegment
      });
      try {
        await t(k.id, P.name);
      } catch (R) {
        C.error("Resumed cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: P.name
        });
      }
      return;
    }
    const F = c(k.id, x, f);
    if (!F) {
      if (C.debug("All canvasReady cinematics already seen.", { sceneId: k.id }), XM(k.id, x, h), n.cancelActiveHandle("already-seen"), await r(), A !== b) return;
      Mm({
        cinematics: x,
        sceneId: k.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), L.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (A === b && (C.info("Playing first unseen canvasReady cinematic.", {
      sceneId: k.id,
      cinematicName: F.name
    }), await r(), A === b)) {
      Mm({
        cinematics: u(k.id, x, f, { exceptName: F.name }),
        sceneId: k.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(k.id, F.name);
      } catch (R) {
        C.error("CanvasReady cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: F.name
        });
      }
    }
  }
  return a(E, "onCanvasReady"), { onCanvasReady: E, setPendingCinematic: S };
}
a(JM, "createCinematicCanvasReadyController");
function XM(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
a(XM, "clearAllCanvasReadyProgress");
function Mm({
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
a(Mm, "applyLandingStatesForCinematics");
const vd = new cu(), Td = D("cinematic"), QM = le("cinematic", { logger: Td });
let Js = null;
const mb = JM({
  logger: Td,
  playbackSession: vd,
  playCinematic: /* @__PURE__ */ a((...e) => Js(...e), "playCinematic"),
  waitForReady: uM,
  waitForTagger: sb,
  getCinematicData: ul,
  listCanvasReadyCinematics: DM,
  findSavedProgressCandidate: PM,
  findFirstUnseenCinematic: FM,
  listSeenCinematics: RM,
  getSavedProgress: ub,
  hasSeenCinematic: CM,
  clearProgress: cb,
  resolveAllTargets: cd,
  applyAllSegmentLandingStates: lb
});
({ playCinematic: Js } = KM({
  playbackSession: vd,
  setPendingCinematic: mb.setPendingCinematic
}));
const ZM = /* @__PURE__ */ a((e, t = "default") => LM({ sceneId: e, cinematicName: t }), "resetCinematic"), eN = /* @__PURE__ */ a((e, t, n = "default") => IM({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), tN = /* @__PURE__ */ a((e, t = "default") => kM({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), nN = /* @__PURE__ */ a((e, t = "default") => AM({ sceneId: e, cinematicName: t }), "getSeenStatus"), iN = /* @__PURE__ */ a((e, t) => OM({ sceneId: e, cinematicName: t }), "hasCinematic");
function rN() {
  vd.revert({ applyState: be, canvas });
}
a(rN, "revertCinematic");
function oN() {
  Hooks.on("getSceneControlButtons", (e) => {
    $M({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ a(() => {
        new ru({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
a(oN, "registerEditorButton");
function sN() {
  return QM.run(() => {
    Hooks.on("canvasReady", mb.onCanvasReady), oN(), Hooks.once("ready", () => {
      wM();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Js,
        reset: ZM,
        resetForUser: eN,
        resetForAll: tN,
        getSeenStatus: nN,
        has: iN,
        get: Ks,
        list: TM,
        revert: rN,
        onPlaybackProgress: qM,
        TileAnimator: pi,
        registerBehaviour: ne,
        getBehaviour: yd,
        trigger: /* @__PURE__ */ a(async (t, n, i = "default") => {
          var s;
          const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
          if (!r) return;
          const o = Ks(r, i);
          o && (o.trigger && o.trigger !== t || await Js(r, i));
        }, "trigger")
      }, Td.info("Cinematic API registered.", { version: 5 });
    });
  });
}
a(sN, "registerCinematicHooks");
function du(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let s = t.x - (e.x + r), l = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * s + d * l, h = u * l - d * s;
    s = f, l = h;
  }
  return s += r, l += o, s >= 0 && s <= n && l >= 0 && l <= i;
}
a(du, "pointWithinTile");
sl("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = Mn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, s = [];
  for (const { placeable: g } of o) {
    const y = new pi(g, e.animation);
    y.start("idle"), s.push({ placeable: g, animator: y });
  }
  const l = document.getElementById("board");
  let c = null;
  const u = /* @__PURE__ */ a((g) => {
    const y = canvas.activeLayer;
    if (!y) return;
    const v = y.toLocal(g);
    if (!v || isNaN(v.x) || isNaN(v.y)) return;
    let b = !1;
    for (const { placeable: T, animator: S } of s)
      du(T.document, v) ? (b = !0, S.state !== "hover" && S.setState("hover")) : S.state === "hover" && S.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ a((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const v = y.toLocal(g);
    isNaN(v.x) || isNaN(v.y) || !o.filter(({ doc: T }) => du(T, v)).sort((T, S) => (S.doc.sort ?? 0) - (T.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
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
sN();
const hb = D("placeable-picker"), aN = le("placeable-picker", { logger: hb });
function lN() {
  return aN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ a((t) => Ys.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: Mn,
        /** Parse a selector string into { type, value }. */
        parseSelector: ad,
        /** Build a selector string from { type, value }. */
        buildSelector: hk,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: gy,
        /** Canvas highlight utilities. */
        highlight: {
          add: zs,
          remove: or,
          has: xy,
          clearAll: $y
        }
      }, hb.info("API registered.");
    });
  });
}
a(lN, "registerPlaceablePickerHooks");
lN();
const jr = "canvas-popup", cN = 100;
function uN(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
a(uN, "canvasToScreen");
function dN() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
a(dN, "getZoom");
function fu(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
a(fu, "resolveUnit");
function Nm(e) {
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
a(Nm, "resolveCanvasPopupAnchor");
function fN({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? mN(t).width : fu(e, n);
}
a(fN, "resolveCanvasPopupWidth");
function mN(e) {
  var i, r, o, s, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (s = globalThis.canvas) == null ? void 0 : s.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
a(mN, "getCanvasPopupAnchorSize");
function hN(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
a(hN, "getCanvasPopupAnchorPoint");
function gN(e, t) {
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
a(gN, "attachClickOutside");
function pN(e, t) {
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
a(pN, "attachRightClickOutside");
function yN(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return a(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
a(yN, "attachEscape");
function bN({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(gN(e, () => n("clickOutside"))), t.rightClickOutside && i.push(pN(e, () => n("rightClickOutside"))), t.escape && i.push(yN(e, () => n("escape"))), i;
}
a(bN, "attachCanvasPopupDismissals");
function vN({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = jr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = cN;
  const n = document.createElement("div");
  return n.className = `${jr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
a(vN, "createCanvasPopupDom");
function TN({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = fN({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
a(TN, "applyCanvasPopupContentWidth");
function SN(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
a(SN, "setCanvasPopupContent");
function EN(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${jr}--visible`);
    });
    return;
  }
  e.classList.add(`${jr}--visible`);
}
a(EN, "revealCanvasPopupElement");
function CN(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${jr}--visible`);
  const n = /* @__PURE__ */ a(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
a(CN, "removeCanvasPopupElement");
const Zo = 8, _m = 0.5, xm = Object.freeze({ x: -99999, y: -99999 });
function wN({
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
  const c = hN(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = dN(), d = o !== "screen", f = {
    x: c.x + fu(n.x, o),
    y: c.y + fu(n.y, o)
  }, h = uN(f);
  if (Math.abs(h.x - l.x) < _m && Math.abs(h.y - l.y) < _m)
    return { moved: !1, lastScreenPos: l };
  LN({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = IN({ rect: m, anchorX: i, anchorY: r }), y = s ? kN({
    x: h.x + g.x,
    y: h.y + g.y,
    rect: m
  }) : {
    x: h.x + g.x,
    y: h.y + g.y
  };
  return e.style.left = `${y.x}px`, e.style.top = `${y.y}px`, {
    moved: !0,
    lastScreenPos: { x: h.x, y: h.y },
    position: y
  };
}
a(wN, "repositionCanvasPopup");
function LN({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
a(LN, "applyPopupScale");
function IN({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
a(IN, "computePopupOriginOffset");
function kN({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - Zo, r = window.innerHeight - n.height - Zo;
  return {
    x: Math.max(Zo, Math.min(e, i)),
    y: Math.max(Zo, Math.min(t, r))
  };
}
a(kN, "clampPopupPosition");
function AN({ logger: e }) {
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
a(AN, "createCanvasPopupEventBus");
var yn, ze, oi;
const sf = class sf {
  constructor() {
    O(this, yn, null);
    O(this, ze, null);
    O(this, oi, null);
  }
  bind(t, n) {
    I(this, oi, n), p(this, yn) == null && I(this, yn, Hooks.on("canvasPan", () => {
      var i;
      return (i = p(this, oi)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !p(this, ze)) {
      I(this, ze, () => {
        var o;
        return (o = p(this, oi)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(p(this, ze));
      return;
    }
    !n && p(this, ze) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(p(this, ze)), I(this, ze, null));
  }
  dispose() {
    var t;
    p(this, yn) != null && (Hooks.off("canvasPan", p(this, yn)), I(this, yn, null)), p(this, ze) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(p(this, ze)), I(this, ze, null)), I(this, oi, null);
  }
};
yn = new WeakMap(), ze = new WeakMap(), oi = new WeakMap(), a(sf, "CanvasPopupTrackingController");
let mu = sf;
const Pl = /* @__PURE__ */ new Set(), ON = D("canvas-popup.core"), af = class af {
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
    this._anchor = Nm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = AN({ logger: ON }), this._tracking = new mu(), this._lastScreenPos = { ...xm };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = vN({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, TN({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), EN(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ a((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...bN({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, Pl.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, Pl.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (CN(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    SN(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = Nm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...xm }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = wN({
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
    for (const t of [...Pl])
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
a(af, "CanvasPopup");
let Xs = af;
const xn = "canvas-popup-options", MN = D("canvas-popup.option-list");
function NN({ sections: e = [] } = {}) {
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
          MN.error("Option list listener failed.", f, { event: l });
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
a(NN, "createOptionList");
const gb = D("canvas-popup"), _N = le("canvas-popup", { logger: gb });
function xN() {
  return _N.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: Xs,
        content: { createOptionList: NN }
      }, gb.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => Xs.destroyAll());
  });
}
a(xN, "registerCanvasPopupHooks");
xN();
function $N(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
a($N, "buildAnimatorConfig");
function DN(e, t, n, i, {
  AnimatorClass: r = pi
} = {}) {
  pb(e, i);
  const o = $N(n), s = new r(t, o);
  return s.start("idle"), i.set(e, s), s;
}
a(DN, "startHoverAnimator");
function pb(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
a(pb, "stopHoverAnimator");
const PN = D("tile-interactions.click-animation");
function Fl(e, t, n, i) {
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
a(Fl, "buildClickParams");
function FN(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
a(FN, "captureRefGeometry");
async function RN(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = br
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", s = i(o);
  if (!s) {
    PN.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? FN(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await s.execute(
      Fl(r, t, m, d),
      { durationMS: l, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = l / 2;
  await s.execute(
    Fl(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await s.execute(
    Fl(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
a(RN, "playClickAnimation");
function yb(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
a(yb, "hasAnimationStates");
function HN({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = yb(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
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
a(HN, "buildWatchedPlaceableEntry");
const BN = "eidolon-utilities";
async function qN(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: s = /* @__PURE__ */ a(() => null, "getHoveredPlaceableId"),
  playAnimation: l = RN,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${BN}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), yb(e.animConfig) && (r(d, e.placeable, e.animConfig), s() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
a(qN, "handleWatchedPlaceableClick");
function UN(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, s = n.height ?? 0, l = e.rotation ?? 0, c = i + o / 2, u = r + s / 2;
  let d = t.x - c, f = t.y - u;
  if (l !== 0) {
    const h = Math.toRadians(l), m = Math.cos(h), g = Math.sin(h), y = m * d + g * f, v = m * f - g * d;
    d = y, f = v;
  }
  switch (d += o / 2, f += s / 2, n.type) {
    case "r":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    case "e": {
      const h = o / 2, m = s / 2;
      if (h <= 0 || m <= 0) return !1;
      const g = (d - h) / h, y = (f - m) / m;
      return g * g + y * y <= 1;
    }
    case "p": {
      const h = n.points;
      return !Array.isArray(h) || h.length < 6 ? !1 : jN(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
a(UN, "pointWithinDrawing");
function jN(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[s], d = n[s + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
a(jN, "pointInPolygon");
function $m(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
a($m, "canvasEventToLocalPoint");
function Dm(e, t, {
  pointWithinTileFn: n = du,
  pointWithinDrawingFn: i = UN
} = {}) {
  let r = null, o = -1 / 0;
  for (const s of t.values()) {
    if (!(s.placeableType === "drawing" ? i(s.doc, e) : n(s.doc, e))) continue;
    const c = WN(s);
    c > o && (r = s, o = c);
  }
  return r;
}
a(Dm, "hitTestWatchedPlaceables");
function WN(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
a(WN, "getPlaceableSortScore");
function VN({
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
a(VN, "updatePlaceableHoverState");
function GN({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
a(GN, "resetPlaceableHoverState");
function zN({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(s) {
    var f;
    const l = $m(s);
    if (!l) return;
    const c = Dm(l, e.watchedPlaceables), u = document.getElementById("board"), d = VN({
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
    const l = $m(s);
    if (!l) return;
    const c = Dm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || qN(c, {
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
    const s = GN({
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
a(zN, "createBoardPointerController");
const Rl = "eidolon-utilities", YN = "tile-animations", KN = "tile-interactions", JN = "idle-animation";
function XN(e) {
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
a(XN, "migrateIdleTweenToAlways");
function bb(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Rl, YN);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Rl, JN), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Rl, KN);
  let r = [], o = [], s = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(XN);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || l.length > 0 ? { always: r, idle: o, hover: s, click: l } : null;
}
a(bb, "readUnifiedConfig");
function QN({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = bb,
  buildEntry: i = HN,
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
  function d(b, T, S) {
    return e == null ? void 0 : e(b, T, S, s);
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
  function m(b, T, S) {
    const E = n(b), A = i({ doc: b, placeable: T, placeableType: S, config: E });
    return A ? (o.set(b.id, A), A.hasAnimations && d(b.id, T, E), A) : null;
  }
  a(m, "registerPlaceable");
  function g(b, T) {
    const S = b == null ? void 0 : b.id;
    if (!S) return null;
    const E = b.object;
    if (!E)
      return y(b), null;
    const A = n(b), C = i({ doc: b, placeable: E, placeableType: T, config: A });
    return C ? (f(S), o.set(S, C), C.hasAnimations && d(S, E, A), C) : (y(b), null);
  }
  a(g, "updatePlaceable");
  function y(b) {
    const T = b == null ? void 0 : b.id;
    return T ? (f(T), o.delete(T), c.delete(T), u.hoveredPlaceableId === T && (u.hoveredPlaceableId = null, v()), !0) : !1;
  }
  a(y, "removePlaceable");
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
    removePlaceable: y,
    startAnimator: d,
    stopAnimator: f
  };
}
a(QN, "createInteractionSession");
function ZN(e, t) {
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
a(ZN, "scanCanvasInteractionPlaceables");
function e_(e, {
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
a(e_, "attachBoardInteractionListeners");
function t_(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
a(t_, "detachBoardInteractionListeners");
let Qs = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Qt = QN({
  startHoverAnimator: DN,
  stopHoverAnimator: pb
}), Hl = zN({
  state: Qt.state,
  startHoverAnimator: Qt.startAnimator,
  stopHoverAnimator: Qt.stopAnimator
});
function n_(e, t, n) {
  Qt.registerPlaceable(e, t, n);
}
a(n_, "registerPlaceable");
function dl() {
  Qt.resetForRebuild(), Lb(), ZN(canvas, n_), Qt.hasWatchedPlaceables && wb();
}
a(dl, "rebuild");
function i_() {
  dl();
}
a(i_, "refreshInteractions");
function vb(e) {
  Sb(e, "tile");
}
a(vb, "updateTile");
function r_(e) {
  Eb(e);
}
a(r_, "removeTile");
function Tb(e) {
  Sb(e, "drawing");
}
a(Tb, "updateDrawing");
function o_(e) {
  Eb(e);
}
a(o_, "removeDrawing");
function Sb(e, t) {
  Qt.updatePlaceable(e, t), Cb();
}
a(Sb, "updatePlaceable");
function Eb(e) {
  Qt.removePlaceable(e), Cb();
}
a(Eb, "removePlaceable");
function Cb() {
  if (!Qt.hasWatchedPlaceables) {
    Lb();
    return;
  }
  Qs.pointerMove || wb();
}
a(Cb, "syncListeners");
function wb() {
  const e = document.getElementById("board");
  Qs = e_(e, {
    onPointerMove: Hl.onPointerMove,
    onPointerDown: Hl.onPointerDown,
    onPointerLeave: Hl.onPointerLeave
  });
}
a(wb, "attachCurrentBoardListeners");
function Lb() {
  const e = document.getElementById("board");
  Qs = t_(e, Qs);
}
a(Lb, "detachCurrentBoardListeners");
const Ib = [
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
], s_ = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], Zs = {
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
}, Ci = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, Ni = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, vs = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, kb = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function Ab(e, t) {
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
a(Ab, "readEffectSlot");
function Ob(e) {
  var u, d, f, h, m, g, y, v, b, T, S, E, A, C;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? Ni.fromColor, k = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((v = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : v.value) ?? Ni.toColor, N = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: k, mode: N, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((T = e.querySelector(".ti-click__from-scale")) == null ? void 0 : T.value), k = Number.parseFloat((S = e.querySelector(".ti-click__to-scale")) == null ? void 0 : S.value);
    return Number.isNaN(L) || Number.isNaN(k) || L <= 0 || k <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: k, ...o };
  }
  const s = ((E = e.querySelector(".ti-click__attribute")) == null ? void 0 : E.value) ?? Ci.attribute, l = Number.parseFloat((A = e.querySelector(".ti-click__from")) == null ? void 0 : A.value), c = Number.parseFloat((C = e.querySelector(".ti-click__to")) == null ? void 0 : C.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: s, from: l, to: c, ...o };
}
a(Ob, "readClickSlot");
function Pm(e, t) {
  var o, s, l;
  const n = ((s = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : s.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: Bl(e, "ti-always-slot", t),
    idle: Bl(e, "ti-idle-slot", t),
    hover: Bl(e, "ti-hover-slot", t),
    click: a_(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
a(Pm, "readTileAnimationFormConfig");
function Bl(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = Ab(r, n);
    o && i.push(o);
  }
  return i;
}
a(Bl, "readAllEffectSlots");
function a_(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Ob(n);
    i && t.push(i);
  }
  return t;
}
a(a_, "readAllClickConfigs");
const es = "eidolon-utilities", Fm = "tile-animations", l_ = "tile-interactions", c_ = "idle-animation";
let Ri = null;
function u_({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (Ri) {
      Rm(i);
      return;
    }
    const o = Pm(t, Zs);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (Ri = new pi(r, o), Ri.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    Rm();
    const r = Pm(t, Zs), o = d_(r), s = {
      [`flags.${es}.-=${Fm}`]: null,
      [`flags.${es}.-=${l_}`]: null,
      [`flags.${es}.-=${c_}`]: null
    };
    e.update(s).then(() => {
      if (o)
        return e.update({ [`flags.${es}.${Fm}`]: r });
    });
  });
}
a(u_, "bindTileAnimationSectionActions");
function d_(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
a(d_, "hasTileAnimationFormData");
function Rm(e = null) {
  Ri && (Ri.detach(), Ri = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
a(Rm, "stopPreview");
function f_(e, t) {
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
a(f_, "appendInteractionOptions");
function m_(e, t) {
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
  }), i.appendChild(s), g_(i, o), e.appendChild(i);
}
a(m_, "appendMacroField");
function h_(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
a(h_, "appendPreviewActions");
function g_(e, t) {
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
a(g_, "bindMacroDrop");
let Y = null;
function ql() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
a(ql, "clearInsertIndicators");
function Hm(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
a(Hm, "setDragActive");
function ea(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
a(ea, "notifyReorder");
function Mb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    Y = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), Hm(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!Y || Y.group !== t || Y.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), s = o.top + o.height / 2, l = r.clientY < s ? "before" : "after";
    (Y.insertTarget !== e || Y.insertMode !== l) && (ql(), e.classList.add(l === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), Y.insertTarget = e, Y.insertMode = l);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (Y == null ? void 0 : Y.insertTarget) === e && (Y.insertTarget = null, Y.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), ql(), !Y || Y.group !== t || Y.card === e) return;
    const o = Y.card, s = Y.sourceContainer, l = e.parentElement;
    Y.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), ea(l, o), s !== l && ea(s, o), Y = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), ql(), Hm(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    Y = null;
  });
}
a(Mb, "makeDraggable");
function Nb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !Y || Y.group !== t) return;
    const r = Y.card, o = Y.sourceContainer;
    e.appendChild(r), ea(e, r), o !== e && ea(o, r), Y = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
a(Nb, "makeDropContainer");
function wi(e, t, n) {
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
a(wi, "buildSelectGroup");
function Li(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const s = document.createElement("input");
  s.type = "number", s.classList.add(t), s.value = String(n);
  for (const [l, c] of Object.entries(i)) s.setAttribute(l, c);
  return r.append(o, s), r;
}
a(Li, "buildNumberGroup");
function hu(e, t, n) {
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
a(hu, "buildColorGroup");
function Bm(e) {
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
  const n = Ib.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
a(Bm, "summarizeEffectConfig");
function qm(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = kb.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
a(qm, "summarizeClickConfig");
function fl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
a(fl, "renumberSlots");
function Um(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = id(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = qm(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", s.append(l, c, u, d), o.appendChild(s);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const h = document.createElement("div");
  h.classList.add("idle-anim__range-row"), h.appendChild(wi("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), h.appendChild(wi("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("idle-anim__type-fields"), f.appendChild(m);
  function g(T, S) {
    if (m.innerHTML = "", T === "tile-tint") {
      const E = ir(), A = S.fromColor ?? Ni.fromColor, C = S.toColor ?? Ni.toColor, L = S.mode ?? "oklch", k = document.createElement("div");
      k.classList.add("idle-anim__range-row"), k.appendChild(hu("From", "ti-click__from-color", A)), k.appendChild(hu("To", "ti-click__to-color", C)), m.appendChild(k), m.appendChild(wi(
        "Interpolation",
        "ti-click__color-mode",
        E.map((N) => ({ value: N, label: N, selected: N === L }))
      ));
    } else if (T === "tile-scale") {
      const E = S.fromScale ?? vs.fromScale, A = S.toScale ?? vs.toScale, C = document.createElement("div");
      C.classList.add("idle-anim__range-row"), C.appendChild(Li("From", "ti-click__from-scale", E, { step: "0.01", min: "0.01" })), C.appendChild(Li("To", "ti-click__to-scale", A, { step: "0.01", min: "0.01" })), m.appendChild(C);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const E = S.attribute ?? Ci.attribute, A = S.from ?? Ci.from, C = S.to ?? Ci.to;
      m.appendChild(wi(
        "Attribute",
        "ti-click__attribute",
        kb.map((k) => ({ value: k.value, label: k.label, selected: k.value === E }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(Li("From", "ti-click__from", A, { step: "0.01" })), L.appendChild(Li("To", "ti-click__to", C, { step: "0.01" })), m.appendChild(L);
    }
  }
  a(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? Ni.period : Ci.period), v = e.easing ?? "easeOutCubic";
  f.appendChild(Li("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(wi(
    "Easing",
    "ti-click__easing",
    r.map((T) => ({ value: T, label: T, selected: T === v }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const T = b.value;
    g(T, T === "tile-tint" ? Ni : T === "tile-scale" ? vs : Ci);
  }), s.addEventListener("click", (T) => {
    if (!T.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const S = Ob(o);
      S && (u.textContent = qm(S));
    }
  }), d.addEventListener("click", (T) => {
    T.stopPropagation();
    const S = o.parentElement;
    o.remove(), S && fl(S, "ti-click-slot", "Animation");
  }), Mb(o, { dropGroup: "click" }), o;
}
a(Um, "buildClickSlot");
function jm(e, t, n, i) {
  const r = e.name ?? "float", o = id(), s = ir(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = Bm(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(p_(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function y(b, T) {
    g.innerHTML = "";
    const S = Zs[b];
    if (S)
      for (const E of S) {
        const A = T[E.key] ?? E.default;
        if (E.type === "color")
          g.appendChild(hu(E.label, `ti-effect__${E.key}`, A));
        else if (E.type === "select") {
          let C;
          E.options === "interpolation" ? C = s.map((L) => ({ value: L, label: L, selected: L === A })) : Array.isArray(E.options) ? C = E.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === A })) : C = o.map((L) => ({ value: L, label: L, selected: L === A })), g.appendChild(wi(E.label, `ti-effect__${E.key}`, C));
        } else
          g.appendChild(Li(E.label, `ti-effect__${E.key}`, A, E.attrs ?? {}));
      }
  }
  a(y, "renderParams"), y(r, e), l.appendChild(m);
  const v = l.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    y(v.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const T = Ab(l, Zs);
      T && (f.textContent = Bm(T));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const T = l.parentElement;
    l.remove(), T && fl(T, n, i);
  }), Mb(l, { dropGroup: "effect" }), l;
}
a(jm, "buildEffectSlot");
function p_(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of Ib) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const l of s_) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), s.appendChild(c);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
a(p_, "buildEffectTypeSelect");
function y_(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = Um(vs, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const s = document.createElement("p");
  s.classList.add("idle-anim__hint"), s.textContent = "One-shot animation on click.", e.appendChild(s);
  for (let l = 0; l < t.length; l++)
    r.appendChild(Um(t[l], l));
  return e.appendChild(r), Nb(r, {
    dropGroup: "click",
    onDrop() {
      fl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
a(y_, "appendClickSection");
const b_ = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
function Ul(e, {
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
    const m = d.querySelectorAll(`.${r}`).length, g = jm(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(jm(i[m], m, r, o));
  return e.appendChild(d), Nb(d, {
    dropGroup: s,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of b_)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      fl(d, r, o);
    }
  }), d;
}
a(Ul, "buildEffectCategory");
const v_ = "eidolon-idle-animation", T_ = "fa-solid fa-wave-pulse";
function S_(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
a(S_, "getPlaceableDocument");
function E_(e) {
  const t = bb(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  return n.classList.add("eidolon-tile-interactions"), Ul(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), Ul(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), Ul(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  }), y_(n, t.click ?? []), f_(n, t), m_(n, t), h_(n), n;
}
a(E_, "buildSectionContent");
function _b(e, t) {
  var l;
  const n = he(t);
  if (!n) return;
  const i = S_(e);
  if (!i) return;
  const r = Xu(e, n, v_, "Animations", T_);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = E_(i);
  r.appendChild(s), (l = e.setPosition) == null || l.call(e, { height: "auto" }), u_({ doc: i, section: s, parentForm: o });
}
a(_b, "renderAnimationSection");
D("idle-animations.loop-runner");
const ta = /* @__PURE__ */ new Map();
function xb(e) {
  const t = ta.get(e);
  t && (t.controller.abort(), ta.delete(e), t.restore());
}
a(xb, "stopLoopByKey");
function $b(e) {
  const t = `${e}::`;
  for (const n of [...ta.keys()])
    n.startsWith(t) && xb(n);
}
a($b, "stopLoopsForTile");
function Db() {
  for (const e of [...ta.keys()])
    xb(e);
}
a(Db, "stopAllLoops");
const Sd = "eidolon-utilities", Pb = D("tile-interactions"), C_ = le("tile-interactions", { logger: Pb }), Fb = ["tile-animations", "tile-interactions", "idle-animation"];
function w_() {
  Db(), dl();
}
a(w_, "onCanvasTearDown");
function L_() {
  Db(), dl();
}
a(L_, "onCanvasReady$3");
function I_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Sd];
  !n || !Fb.some((o) => o in n || `-=${o}` in n) || ($b(e.id), vb(e));
}
a(I_, "onUpdateTile");
function k_(e) {
  vb(e);
}
a(k_, "onCreateTile");
function A_(e) {
  $b(e.id), r_(e);
}
a(A_, "onDeleteTile");
function O_(e, t) {
  _b(e, t);
}
a(O_, "onRenderTileConfig");
function M_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Sd];
  !n || !Fb.some((o) => o in n || `-=${o}` in n) || Tb(e);
}
a(M_, "onUpdateDrawing");
function N_(e) {
  Tb(e);
}
a(N_, "onCreateDrawing");
function __(e) {
  o_(e);
}
a(__, "onDeleteDrawing");
function x_(e, t) {
  _b(e, t);
}
a(x_, "onRenderDrawingConfig");
function $_() {
  return C_.run(() => {
    Hooks.on("canvasTearDown", w_), Hooks.on("canvasReady", L_), Hooks.on("createTile", k_), Hooks.on("updateTile", I_), Hooks.on("deleteTile", A_), Hooks.on("renderTileConfig", O_), Hooks.on("createDrawing", N_), Hooks.on("updateDrawing", M_), Hooks.on("deleteDrawing", __), Hooks.on("renderDrawingConfig", x_), Hooks.once("ready", () => {
      const e = game.modules.get(Sd);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: dl,
        refresh: i_
      }, Pb.info("Tile Interactions API registered."));
    });
  });
}
a($_, "registerTileInteractionHooks");
$_();
const na = /* @__PURE__ */ new Map(), D_ = D("door-links.behavior-registry");
function Ed(e, t) {
  na.has(e) && D_.warn("Door-link behavior already registered; overwriting.", { name: e }), na.set(e, t);
}
a(Ed, "registerBehavior");
function Rb(e) {
  return na.get(e);
}
a(Rb, "getBehavior");
function ia() {
  return na;
}
a(ia, "getAllBehaviors");
const P_ = {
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
}, F_ = {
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
}, Wr = "eidolon-utilities", gu = "door-links", Hb = "door-link-default";
function At(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Wr]) == null ? void 0 : n[gu]) ?? {};
}
a(At, "getDoorLinks");
function Vr(e, t) {
  const n = { [`flags.${Wr}.${gu}`]: t }, i = At(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${Wr}.${gu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
a(Vr, "setDoorLinks");
function R_(e, t) {
  const n = At(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const l = s.filter((c) => c !== t);
    l.length !== s.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Vr(e, r) : null;
}
a(R_, "removeWallFromAllLinks");
function Cd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Wr]) == null ? void 0 : n[Hb]) ?? null;
}
a(Cd, "getDefaultState");
function Bb(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${Wr}.${Hb}`]: t }, { render: !1 });
}
a(Bb, "captureDefaultState");
function qb(e) {
  return Cd(e) ? Promise.resolve() : Bb(e);
}
a(qb, "ensureDefaultState");
const H_ = D("door-links.controller");
async function Ub(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = At(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let l = null;
  for (const c of r) {
    const u = Rb(c);
    if (!u) {
      H_.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = Cd(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            s.push({ _id: f, ...g });
          } else {
            l || (l = B_(n, e.id));
            const g = l.get(f);
            if ((g == null ? void 0 : g.length) > 0)
              continue;
            const y = u.revert(h, m);
            s.push({ _id: f, ...y });
          }
      }
  }
  s.length > 0 && await n.updateEmbeddedDocuments("Wall", s);
}
a(Ub, "onDoorStateChange");
function B_(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = At(i);
    for (const o of Object.values(r))
      for (const s of o)
        n.has(s) || n.set(s, []), n.get(s).push(i);
  }
  return n;
}
a(B_, "buildReverseIndex");
const Gr = /* @__PURE__ */ new WeakMap(), ra = /* @__PURE__ */ new Set();
function wd(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  pu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [s, l, c, u] = e.document.c, d = s - e.x, f = l - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), y = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const T of y)
    g.lineStyle(T.w, n, T.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const v = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const T = {
      elapsed: 0,
      fn: /* @__PURE__ */ a((S) => {
        T.elapsed += S;
        const E = (Math.sin(T.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * E);
      }, "fn")
    };
    canvas.app.ticker.add(T.fn), v.pulseData = T, ra.add(T);
  }
  return Gr.set(e, v), !0;
}
a(wd, "highlightWall");
function pu(e) {
  var n, i;
  if (!e) return;
  const t = Gr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), ra.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Gr.delete(e));
}
a(pu, "removeWallHighlight");
function jb() {
  var t, n, i;
  for (const r of ra)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  ra.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Gr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Gr.delete(r));
    }
}
a(jb, "clearWallHighlights");
let Fn = null;
function q_(e) {
  var y, v, b, T, S;
  Fn && Fn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: s } = e;
  let l = null;
  (y = canvas.walls) == null || y.activate();
  for (const E of ((v = canvas.walls) == null ? void 0 : v.controlled) ?? [])
    (b = E.release) == null || b.call(E);
  const c = /* @__PURE__ */ a((E, A) => {
    var k, N, x;
    if (!A) return;
    const C = E.document ?? E;
    if (s && C.id === s) {
      (k = ui.notifications) == null || k.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(C.id)) {
      (N = E.release) == null || N.call(E), n == null || n(C);
      return;
    }
    (x = E.release) == null || x.call(E), t(C);
  }, "onControl"), u = /* @__PURE__ */ a((E, A) => {
    A ? (l = E, wd(E, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === E && (pu(E), l = null);
  }, "onHover"), d = /* @__PURE__ */ a((E) => {
    E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ a((E) => {
    E.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (T = canvas.stage) == null || T.addEventListener("rightclick", f), (S = ui.notifications) == null || S.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var E;
    Fn && (Fn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (E = canvas.stage) == null || E.removeEventListener("rightclick", f), l && (pu(l), l = null), i == null || i());
  }
  return a(g, "cancel"), Fn = { cancel: g }, { cancel: g };
}
a(q_, "enterWallPickMode");
function U_() {
  Fn && Fn.cancel();
}
a(U_, "cancelWallPickMode");
function j_(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
a(j_, "formatWallCoords");
function W_(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
a(W_, "shortWallId");
function Wb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
a(Wb, "collectLinkedWallIds");
function V_(e) {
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
a(V_, "classifyWall");
function G_(e, t) {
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
a(G_, "pruneDoorLinks");
async function z_({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ a(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = Wb(n), o = [];
  for (const s of e) {
    const l = s == null ? void 0 : s.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
a(z_, "addSelectedWallsToBehavior");
async function Y_({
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
a(Y_, "recaptureLinkedWallDefaults");
function K_({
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
a(K_, "selectLinkedWallPlaceables");
function J_({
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
a(J_, "highlightLinkedWalls");
function Ld(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = V_(e);
  r.classList.add(s), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${W_(e.id)}  ${j_(e)}`, l.appendChild(c);
  const u = Cd(e);
  if (u) {
    const m = document.createElement("span");
    m.classList.add("dl-wall-entry__defaults"), m.textContent = `L:${u.light} M:${u.move} S:${u.sight} Snd:${u.sound}`, l.appendChild(m);
  }
  const d = document.createElement("span");
  d.classList.add("dl-wall-entry__actions");
  const f = document.createElement("button");
  f.type = "button", f.classList.add("dl-wall-entry__btn"), f.innerHTML = '<i class="fa-solid fa-eye"></i>', f.title = "Highlight on canvas", f.addEventListener("click", (m) => {
    var y;
    m.stopPropagation();
    const g = e.object;
    g && wd(g, { color: ((y = ia().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
a(Ld, "buildWallEntry");
function oa(e) {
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
a(oa, "readLinksFromDOM");
const ht = "eidolon-door-links";
function X_(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const { count: l, wallList: c } = Q_(s, t, n);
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
    h && c.appendChild(Ld(h, e, i, d));
  }
  return Z_(s, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), ex(s, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), tx(s, c, r), s;
}
a(X_, "buildBehaviorSection");
function Q_(e, t, n) {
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
    jl("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
    jl("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
    jl("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
  ), i.append(r, o, s, l), e.appendChild(i);
  const c = document.createElement("p");
  c.classList.add("dl-behavior-section__desc"), c.textContent = t.description, e.appendChild(c);
  const u = document.createElement("div");
  return u.classList.add("dl-behavior-section__walls"), e.appendChild(u), { count: s, wallList: u };
}
a(Q_, "appendBehaviorSectionChrome");
function jl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
a(jl, "createHeaderButton");
function Z_(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), q_({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ a(() => Wb(oa(e.closest(`.${ht}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ a(async (u) => {
        await qb(u), t.appendChild(Ld(u, n, i, s)), o(), r();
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
a(Z_, "bindPickButton");
function ex(e, t, {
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
    const d = await z_({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: oa(e.closest(`.${ht}`)),
      ensureDefaultState: qb
    });
    for (const y of d.addedDocs)
      t.appendChild(Ld(y, e.dataset.behavior, i, s));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
a(ex, "bindAddSelectedButton");
function tx(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((s) => s.dataset.wallId);
    K_({
      wallIds: o,
      getWall: /* @__PURE__ */ a((s) => n.walls.get(s), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
a(tx, "bindSelectAllButton");
function ar(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ht);
  const r = At(e), { links: o, pruned: s } = G_(r, (m) => t.walls.has(m));
  s && Vr(e, o);
  const l = ia(), c = /* @__PURE__ */ a(() => {
    const m = oa(i);
    Vr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const y = o[m] ?? [];
    i.appendChild(X_(m, g, y, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var v;
    m.stopPropagation();
    const g = oa(i), y = await Y_({
      links: g,
      getWall: /* @__PURE__ */ a((b) => t.walls.get(b), "getWall"),
      captureDefaultState: Bb
    });
    (v = ui.notifications) == null || v.info(`Re-captured defaults for ${y.count} linked wall(s).`), n();
  }), i.appendChild(u), J_({
    links: o,
    getWall: /* @__PURE__ */ a((m) => t.walls.get(m), "getWall"),
    behaviors: ia(),
    highlightWall: wd
  });
  const d = /* @__PURE__ */ a((m, g) => {
    var b;
    const y = ((b = m.document) == null ? void 0 : b.id) ?? m.id, v = i.querySelector(`.dl-wall-entry[data-wall-id="${y}"]`);
    v && v.classList.toggle("dl-wall-entry--selected", g);
  }, "syncSelection"), f = Hooks.on("controlWall", d);
  i._dlSelectionHookId = f;
  for (const m of i.querySelectorAll(".dl-wall-entry")) {
    const g = t.walls.get(m.dataset.wallId);
    (h = g == null ? void 0 : g.object) != null && h.controlled && m.classList.add("dl-wall-entry--selected");
  }
  return i;
}
a(ar, "buildDoorLinksContent");
const ts = "eidolon-door-links", nx = "Links", ix = "fa-solid fa-link";
function rx(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
a(rx, "findV2Body");
function ox(e, t, n, i) {
  const r = rx(t);
  if (!r) return !1;
  if (r.querySelector(`.${ht}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const s = document.createElement("legend");
  s.textContent = "Door Links", o.appendChild(s);
  const l = /* @__PURE__ */ a(() => {
    var c;
    (c = o.querySelector(`.${ht}`)) == null || c.remove(), o.appendChild(ar(n, i, l));
  }, "refresh");
  return o.appendChild(ar(n, i, l)), r.appendChild(o), !0;
}
a(ox, "injectAsFieldset");
function sx(e, t, n, i) {
  var l;
  const r = Xu(e, t, ts, nx, ix);
  if (!r) return !1;
  if (e._eidolonActiveTab === ts && qu(e, ts), r.querySelector(`.${ht}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ a(() => {
    var c;
    e._eidolonActiveTab = ts, (c = r.querySelector(`.${ht}`)) == null || c.remove(), r.appendChild(ar(n, i, s));
  }, "refresh");
  return r.appendChild(ar(n, i, s)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
a(sx, "injectAsTab");
function ax(e, t, n, i) {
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
    (d = o.querySelector(`.${ht}`)) == null || d.remove(), o.appendChild(ar(n, i, l));
  }, "refresh");
  o.appendChild(ar(n, i, l));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
a(ax, "injectAsFormSection");
function Wl(e, t) {
  var c;
  const n = he(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(ox(e, n, i, r) || sx(e, n, i, r) || ax(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, l = Hooks.on(s, (u) => {
    if (u === e) {
      jb(), U_();
      const d = n.querySelector(`.${ht}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, l);
    }
  });
}
a(Wl, "renderDoorLinksTab");
const lx = "eidolon-utilities", Vb = D("door-links"), cx = le("door-links", { logger: Vb });
function ux(e, t) {
  t.ds !== void 0 && e.door !== 0 && Ub(e, t.ds);
}
a(ux, "onUpdateWall");
function dx(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && R_(i, n);
}
a(dx, "onDeleteWall");
function fx(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    Wl(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    Wl(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), Wl(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (s) => {
    s === e && i.disconnect();
  });
}
a(fx, "onRenderWallConfig$1");
async function mx(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = At(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(At(u)))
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
    const d = At(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((y) => {
        const v = c.get(y);
        return v ? (h = !0, v) : y;
      });
    h && await Vr(u, f);
  }
}
a(mx, "onCreateScene");
function hx() {
  jb();
}
a(hx, "onCanvasReady$2");
function gx() {
  return cx.run(() => {
    Hooks.on("updateWall", ux), Hooks.on("deleteWall", dx), Hooks.on("renderWallConfig", fx), Hooks.on("createScene", mx), Hooks.on("canvasReady", hx), Hooks.once("ready", () => {
      const e = game.modules.get(lx);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: Ed,
        getBehavior: Rb,
        getAllBehaviors: ia,
        getDoorLinks: At,
        setDoorLinks: Vr,
        triggerDoor: Ub
      }, Vb.info("API registered.");
    });
  });
}
a(gx, "registerDoorLinksHooks");
const zr = "eidolon-utilities", sa = "tokenOccluder", Wm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function Id(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of zb(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const s = At(r);
    Object.values(s).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
a(Id, "getLinkedDoorIds");
function Gb(e, t = e == null ? void 0 : e.parent) {
  var r, o, s;
  const n = Id(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, zr, sa)) ?? ((s = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[zr]) == null ? void 0 : s[sa]) ?? {};
  return {
    enabled: i.enabled ?? Wm.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : Wm.gateByLinkedDoors)
  };
}
a(Gb, "getTokenOccluderConfig");
function px(e, t = e == null ? void 0 : e.parent) {
  const n = Gb(e, t);
  if (!n.enabled) return !1;
  const i = Id(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = bx(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
a(px, "isTokenOccluderActive");
function yx(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${zr}.${sa}`) || t != null && t(e, `flags.${zr}.door-links`));
}
a(yx, "touchesTokenOccluderState");
function zb(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(zb, "getSceneWalls");
function bx(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : zb(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
a(bx, "getSceneWall");
function kd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
a(kd, "getTokenCenter$1");
function vx(e) {
  const t = kd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return Sx([
    t,
    { x: s, y: c },
    { x: l, y: c },
    { x: s, y: u },
    { x: l, y: u }
  ]);
}
a(vx, "getTokenTestPoints");
function Yb(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = Tx(o, t, n, i);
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
a(Yb, "inspectWallIntersection");
function Tx(e, t, n, i) {
  var s, l, c, u, d, f, h, m, g;
  const r = (c = (l = (s = globalThis.foundry) == null ? void 0 : s.canvas) == null ? void 0 : l.edges) == null ? void 0 : c.Edge, o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.canvas) == null ? void 0 : d.edges) == null ? void 0 : f.PolygonVertex;
  if (e && r && (o != null && o.fromPoint)) {
    const y = new r(
      o.fromPoint(t),
      o.fromPoint(n),
      { type: "sight" }
    );
    return e.getIntersection(y) ?? null;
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
a(Tx, "getWallIntersection");
function Sx(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
a(Sx, "dedupePoints");
function Ex({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = kd,
  getTestPoints: o = vx,
  inspectIntersection: s = Yb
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
    const m = Cx({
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
a(Ex, "evaluateTokenOcclusionState");
function Cx({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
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
    const d = wx({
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
a(Cx, "evaluateViewerOcclusion");
function wx({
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
a(wx, "evaluateSampleOcclusion");
function Lx({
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
a(Lx, "applyOccludedTokenVisibility");
const Ix = "eidolon-utilities", Vl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), Ad = D("token-occluders");
let Ii = null, Hi = !1, Od = 0;
function kx() {
  Ii = null;
}
a(kx, "invalidateTokenOccluderCache");
function Md() {
  kx();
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
a(Md, "refreshTokenOccluders");
function Ax(e) {
  return Hi = !!e, Ad.info(`Token occluder debug ${Hi ? "enabled" : "disabled"}.`), Hi;
}
a(Ax, "setTokenOccluderDebug");
function Ox() {
  return {
    debugEnabled: Hi,
    visibilityCheckCount: Od,
    activeWallIds: xd().map((e) => e.document.id),
    visionSourceIds: _d().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
a(Ox, "getTokenOccluderDebugState");
function yu() {
  var i;
  const e = Mx();
  if (!e) return !1;
  if (e[Vl]) return !0;
  const t = /* @__PURE__ */ a(function(o, ...s) {
    o(...s), Vm(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(Ix, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Vl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ a(function(...o) {
    n.apply(this, o), Vm(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Vl] = { mode: "direct", original: n }, !0;
}
a(yu, "patchTokenVisibilityGetter");
function Kb(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
a(Kb, "getOriginalTokenVisibility");
function Mx() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
a(Mx, "findRefreshVisibilityOwner");
function Vm(e) {
  Od += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Hi && Gm(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Nd(e);
  Hi && Gm(e, t, n), n.occluded && Lx({ token: e, occlusion: n });
}
a(Vm, "applyTokenOccluderVisibility");
function Nd(e) {
  return Ex({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: _d(),
    occluderWalls: xd()
  });
}
a(Nd, "evaluateTokenOcclusion");
function _d() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
a(_d, "getVisionSources");
function xd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Ii == null ? void 0 : Ii.sceneId) === e) return Ii.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => px(r.document));
  return Ii = { sceneId: e, walls: t }, t;
}
a(xd, "getActiveOccluderWalls");
function Gm(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  Ad.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: Od,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
a(Gm, "logVisibilityCheck");
function Nx({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((s) => s.document.id),
    selectedWallIds: n.map((s) => s.document.id),
    activeOccluderWallIds: xd().map((s) => s.document.id),
    visionSourceIds: _d().map((s) => {
      var l;
      return (l = s.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((s) => ({
      tokenId: s.document.id,
      name: s.name,
      center: kd(s),
      coreVisible: Kb(s),
      isVisible: s.isVisible,
      occlusion: Nd(s)
    }))
  };
  return e && Ad.info("Token occluder debug report.", i), i;
}
a(Nx, "debugSelectedTokenOccluders");
const zm = "eidolon-token-occluder";
function _x(e, t) {
  var f, h;
  const n = he(t);
  if (!n || n.querySelector(`.${zm}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = Gb(i), o = Id(i), s = `flags.${zr}.${sa}`, l = document.createElement("fieldset");
  l.className = zm, l.innerHTML = `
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
  const c = xx(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${s}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
a(_x, "renderTokenOccluderWallConfig");
function xx(e) {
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
a(xx, "findMountPoint$1");
const $x = "eidolon-utilities", Dx = D("token-occluders"), Px = le("token-occluders", { logger: Dx });
function Fx() {
  yu(), Md();
}
a(Fx, "onCanvasReady$1");
function Gl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !yx(t) || Md());
}
a(Gl, "onWallMutation$1");
function Rx(e, t) {
  _x(e, t);
}
a(Rx, "onRenderWallConfig");
function Ym() {
  const e = game.modules.get($x);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Md,
    setDebug: Ax,
    getDebugState: Ox,
    debugSelection: Nx,
    evaluateToken: /* @__PURE__ */ a((t) => Nd(Km(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ a((t, n, i) => Yb(Hx(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ a((t) => Kb(Km(t)), "getOriginalVisibility")
  });
}
a(Ym, "registerApi");
function Jb() {
  return Px.run(() => {
    Hooks.on("canvasReady", Fx), Hooks.on("renderWallConfig", Rx), Hooks.on("createWall", (e) => Gl(e)), Hooks.on("deleteWall", (e) => Gl(e)), Hooks.on("updateWall", Gl), Hooks.once("ready", () => {
      yu(), Ym();
    }), game.ready && (yu(), Ym());
  });
}
a(Jb, "registerTokenOccluderHooks");
function Km(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(Km, "resolveToken");
function Hx(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(Hx, "resolveWall");
Jb();
Ed("reflect", P_);
Ed("passthru", F_);
gx();
Jb();
const Yr = "eidolon-utilities", Kr = "regionalSightWall", Jm = {
  enabled: !1,
  regionUuids: []
};
function ml(e) {
  var n, i, r;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Yr, Kr)) ?? ((r = (i = e == null ? void 0 : e.flags) == null ? void 0 : i[Yr]) == null ? void 0 : r[Kr]) ?? {};
  return {
    enabled: t.enabled ?? Jm.enabled,
    regionUuids: Xb(t.regionUuids ?? t.regions ?? Jm.regionUuids)
  };
}
a(ml, "getRegionalSightWallConfig");
function $d(e) {
  const t = ml(e);
  return t.enabled && t.regionUuids.length > 0;
}
a($d, "isRegionalSightWallConfigured");
function Bx(e) {
  var n, i, r, o;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.sight !== void 0 || e.dir !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return t != null && t(e, `flags.${Yr}.${Kr}`) ? !0 : !!((o = (r = e.flags) == null ? void 0 : r[Yr]) != null && o[Kr]);
}
a(Bx, "touchesRegionalSightWallState");
function Xb(e) {
  const t = Array.isArray(e) ? e : typeof e == "string" ? e.split(",") : [], n = /* @__PURE__ */ new Set(), i = [];
  for (const r of t) {
    const o = String(r ?? "").trim();
    !o || n.has(o) || (n.add(o), i.push(o));
  }
  return i;
}
a(Xb, "normalizeRegionUuids");
function qx(e, t, {
  fromUuidSyncFn: n = globalThis.fromUuidSync,
  cache: i = null
} = {}) {
  if (!e || !Array.isArray(t) || t.length === 0) return !1;
  let r = null;
  i && (r = i.get(e), r || (r = /* @__PURE__ */ new Map(), i.set(e, r)));
  for (const o of t) {
    const s = Wx(e), l = r == null ? void 0 : r.get(o);
    if ((l == null ? void 0 : l.signature) === s) {
      if (l.inside) return !0;
      continue;
    }
    const c = Ux(o, n), u = jx(e, c);
    if (r == null || r.set(o, { signature: s, inside: u }), u) return !0;
  }
  return !1;
}
a(qx, "isTokenInsideAnyRegion");
function Ux(e, t = globalThis.fromUuidSync) {
  if (!e || typeof t != "function") return null;
  try {
    return t(e) ?? null;
  } catch {
    return null;
  }
}
a(Ux, "resolveRegionDocument");
function jx(e, t) {
  var o, s, l;
  if (!e || !t) return !1;
  const n = t.object ?? t;
  if ((o = e.document) != null && o.parent && t.parent && e.document.parent !== t.parent) return !1;
  const i = Qb(e);
  if (typeof e.testInsideRegion == "function")
    try {
      if (e.testInsideRegion(n, i)) return !0;
    } catch {
    }
  const r = Vx(e, i);
  if (!r) return !1;
  try {
    if ((l = (s = n == null ? void 0 : n.polygonTree) == null ? void 0 : s.testPoint) != null && l.call(s, r) || Array.isArray(n == null ? void 0 : n.polygons) && n.polygons.some((c) => {
      var u;
      return (u = c == null ? void 0 : c.contains) == null ? void 0 : u.call(c, r.x, r.y);
    }))
      return Xm(n, e);
  } catch {
    return !1;
  }
  return !1;
}
a(jx, "isTokenInsideRegion");
function Qb(e) {
  var t, n, i;
  return {
    x: Number(e.x ?? ((t = e.document) == null ? void 0 : t.x) ?? 0),
    y: Number(e.y ?? ((n = e.document) == null ? void 0 : n.y) ?? 0),
    elevation: Number(((i = e.document) == null ? void 0 : i.elevation) ?? e.elevation ?? 0)
  };
}
a(Qb, "getTokenPosition");
function Wx(e) {
  var i, r;
  const t = Qb(e);
  return `${((r = (i = e == null ? void 0 : e.document) == null ? void 0 : i.parent) == null ? void 0 : r.id) ?? ""}:${t.x}:${t.y}:${t.elevation}`;
}
a(Wx, "getTokenMembershipSignature");
function Vx(e, t) {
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
a(Vx, "getTokenCenterPoint");
function Xm(e, t) {
  var o, s, l, c, u;
  const n = Number(((o = t.document) == null ? void 0 : o.elevation) ?? t.elevation ?? 0), i = Qm(e.bottom ?? ((l = (s = e.document) == null ? void 0 : s.elevation) == null ? void 0 : l.bottom)), r = Qm(e.top ?? ((u = (c = e.document) == null ? void 0 : c.elevation) == null ? void 0 : u.top));
  return !(i != null && n < i || r != null && n > r);
}
a(Xm, "elevationMatches");
function Qm(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(Qm, "toFiniteNumber$1");
const Gx = "eidolon-utilities", Zm = Symbol("eidolonRegionalSightWallsPatch"), hl = D("regional-sight-walls");
let Mr = !1, Zb = 0, ev = /* @__PURE__ */ new WeakMap();
function Jr() {
  Nr();
  const e = canvas == null ? void 0 : canvas.perception;
  if (e != null && e.update)
    try {
      e.update({ refreshVision: !0 });
    } catch (t) {
      hl.warn("Unable to refresh vision after regional sight wall change.", { error: String((t == null ? void 0 : t.message) ?? t) });
    }
}
a(Jr, "refreshRegionalSightWalls");
function Nr() {
  ev = /* @__PURE__ */ new WeakMap();
}
a(Nr, "clearRegionalSightWallCache");
function zx(e) {
  return Mr = !!e, hl.info(`Regional sight wall debug ${Mr ? "enabled" : "disabled"}.`), Mr;
}
a(zx, "setRegionalSightWallDebug");
function Yx() {
  return {
    debugEnabled: Mr,
    edgeCheckCount: Zb,
    configuredWallIds: Jx().map((e) => {
      var t;
      return ((t = e.document) == null ? void 0 : t.id) ?? e.id;
    }).filter(Boolean)
  };
}
a(Yx, "getRegionalSightWallDebugState");
function bu() {
  const e = Xx(), t = e == null ? void 0 : e.prototype;
  if (!t || typeof t._testEdgeInclusion != "function") return !1;
  if (t[Zm]) return !0;
  const n = t._testEdgeInclusion;
  return t._testEdgeInclusion = /* @__PURE__ */ a(function(r, o, ...s) {
    const l = n.call(this, r, o, ...s);
    return l && (tv({
      polygon: this,
      edge: r,
      edgeTypes: o,
      coreIncluded: l
    }) ? l : !1);
  }, "patchedRegionalSightWallEdgeInclusion"), t[Zm] = { original: n }, hl.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion."), !0;
}
a(bu, "patchRegionalSightWalls");
function tv({
  polygon: e,
  edge: t,
  edgeTypes: n = null,
  coreIncluded: i = !0,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = ev
} = {}) {
  var d;
  if (Zb += 1, !i) return !1;
  if (!Kx(e, n)) return !0;
  const s = iv(t);
  if (!$d(s)) return !0;
  const l = ml(s), c = nv(e), u = qx(c, l.regionUuids, { fromUuidSyncFn: r, cache: o });
  return Mr && hl.debug("Regional sight wall edge check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (t == null ? void 0 : t.id) ?? null,
    viewerTokenId: ((d = c == null ? void 0 : c.document) == null ? void 0 : d.id) ?? (c == null ? void 0 : c.id) ?? null,
    viewerInRegion: u,
    regionUuids: l.regionUuids
  }), u;
}
a(tv, "shouldIncludeRegionalSightWallEdge");
function nv(e) {
  var i, r;
  const t = ((i = e == null ? void 0 : e.config) == null ? void 0 : i.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (r = n == null ? void 0 : n.object) != null && r.document ? n.object : null;
}
a(nv, "resolveViewerTokenFromPolygon");
function iv(e) {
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
a(iv, "resolveWallDocumentFromEdge");
function Kx(e, t = null) {
  var r, o, s;
  const n = ((r = e == null ? void 0 : e.config) == null ? void 0 : r.type) ?? (e == null ? void 0 : e.type) ?? ((s = (o = e == null ? void 0 : e.config) == null ? void 0 : o.source) == null ? void 0 : s.sourceType) ?? null;
  if (n === "sight") return !0;
  if (n && n !== "sight") return !1;
  const i = t && typeof t == "object" ? Object.keys(t) : [];
  return i.length === 0 ? !1 : eh(t.sight) && !i.some((l) => l !== "sight" && eh(t[l]));
}
a(Kx, "isSightPolygon");
function Jx() {
  var e;
  return (((e = canvas == null ? void 0 : canvas.walls) == null ? void 0 : e.placeables) ?? []).filter((t) => $d(t.document));
}
a(Jx, "getConfiguredRegionalSightWalls");
function eh(e) {
  return e ? typeof e == "number" ? e > 0 : typeof e == "object" && "mode" in e ? Number(e.mode) > 0 : !!e : !1;
}
a(eh, "isEdgeTypeActive");
function Xx() {
  var e, t, n, i, r, o;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.geometry) == null ? void 0 : n.ClockwiseSweepPolygon) ?? ((o = (r = (i = globalThis.CONFIG) == null ? void 0 : i.Canvas) == null ? void 0 : r.polygonBackends) == null ? void 0 : o.sight) ?? globalThis.ClockwiseSweepPolygon ?? null;
}
a(Xx, "getClockwiseSweepPolygonClass");
const Qx = {
  refresh: Jr,
  clearCache: Nr,
  setDebug: zx,
  getDebugState: Yx,
  getConfig: ml,
  isConfigured: $d,
  shouldIncludeEdge: tv,
  resolveViewerToken: nv,
  resolveWallDocument: iv
};
function th() {
  var t, n;
  const e = (n = (t = game == null ? void 0 : game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, Gx);
  e && (e.api || (e.api = {}), e.api.regionalSightWalls = Qx);
}
a(th, "registerRegionalSightWallsApi");
function Zx(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = Dd(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, s = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${s}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: s, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
a(Zx, "buildRegionIndex");
function Dd(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Dd, "buildFolderPath");
function e$(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
a(e$, "filterRegionIndex");
function t$(e, {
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
a(t$, "buildRegionGroups");
function n$(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
a(n$, "parseRegionUuid");
function i$(e, t) {
  var o, s, l;
  const n = n$(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (s = i.regions) == null ? void 0 : s.get) == null ? void 0 : l.call(s, n.regionId)) ?? null : null;
}
a(i$, "resolveRegionUuid");
function rv(e, t, n, i = {}) {
  const { onSelect: r = null, resetAfterSelect: o = !1 } = i, s = e.querySelector('input[type="hidden"]'), l = e.querySelector(".eidutil-region-search"), c = e.querySelector(".eidutil-region-uuid"), u = e.querySelector(".eidutil-region-mode"), d = e.querySelector(".eidutil-region-clear"), f = e.querySelector(".eidutil-region-dropdown");
  if (!s || !l || !c || !u || !f) return;
  let h = null, m = l.value || "", g = !1;
  const y = /* @__PURE__ */ a(() => (h || (h = Zx(game.scenes)), h), "ensureIndex"), v = /* @__PURE__ */ a((C) => {
    const L = y(), k = e$(L, C);
    if (k.length === 0) {
      f.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const N = t$(k, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: pc
    });
    let x = "";
    for (const P of N) {
      x += `<div class="eidutil-region-group-label"${P.isCurrentScene ? ' data-current-scene="true"' : ""}>${ke(P.key)}</div>`;
      for (const F of P.items)
        x += `<a class="eidutil-region-option" data-uuid="${ke(F.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${ke(F.regionName)}</a>`;
    }
    f.innerHTML = x;
  }, "renderOptions"), b = /* @__PURE__ */ a(() => {
    v(l.value === m ? "" : l.value), f.style.display = "block", requestAnimationFrame(() => {
      const C = f.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      C && C.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const C = /* @__PURE__ */ a((L) => {
        e.contains(L.target) || (T(), document.removeEventListener("pointerdown", C, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", C, !0);
    }, 0);
  }, "openDropdown"), T = /* @__PURE__ */ a(() => {
    f.style.display = "none", l.value = m;
  }, "closeDropdown"), S = /* @__PURE__ */ a((C, L) => {
    s.value = C, m = L, l.value = L, d && (d.style.display = C ? "" : "none"), f.style.display = "none", C && (r == null || r(C, L), o && (s.value = "", m = "", l.value = "", c.value = "", d && (d.style.display = "none")));
  }, "select");
  l.addEventListener("focus", () => {
    l.select(), b();
  }), l.addEventListener("input", () => {
    v(l.value), f.style.display = "block";
  }), f.addEventListener("pointerdown", (C) => {
    const L = C.target.closest(".eidutil-region-option");
    if (!L) return;
    C.preventDefault(), C.stopPropagation();
    const k = L.dataset.uuid, N = L.textContent.trim(), x = y().find((P) => P.uuid === k);
    S(k, x ? `${x.regionName} — ${x.sceneName}` : N);
  }), d && d.addEventListener("click", (C) => {
    C.preventDefault(), S("", ""), c.value = "", l.focus();
  });
  const E = /* @__PURE__ */ a((C) => {
    g = C, l.style.display = C ? "none" : "", c.style.display = C ? "" : "none", f.style.display = "none", u.querySelector("i").className = C ? "fa-solid fa-search" : "fa-solid fa-keyboard", u.title = C ? "Switch to search" : "Switch to UUID paste", C ? (c.value = s.value, c.focus(), c.select()) : (l.value = m, l.focus(), l.select());
  }, "setMode");
  u.addEventListener("click", (C) => {
    C.preventDefault(), E(!g);
  });
  const A = /* @__PURE__ */ a(() => {
    const C = c.value.trim();
    if (!C) {
      S("", "");
      return;
    }
    const L = i$(C, game.scenes);
    if (L) {
      const k = L.parent;
      S(C, `${L.name} — ${(k == null ? void 0 : k.name) || "?"}`), c.value = C;
    } else
      c.classList.add("eidutil-region-uuid-error"), setTimeout(() => c.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  c.addEventListener("keydown", (C) => {
    C.key === "Enter" ? (C.preventDefault(), A()) : C.key === "Escape" && c.blur();
  }), c.addEventListener("blur", A), l.addEventListener("keydown", (C) => {
    if (C.key === "Escape")
      T(), l.blur();
    else if (C.key === "Enter") {
      C.preventDefault();
      const L = f.querySelector(".eidutil-region-option");
      L && L.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
a(rv, "activateRegionPicker");
const Xr = ["left", "right", "up", "down"], vu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Tu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, r$ = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, o$ = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function ov(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
a(ov, "detectDirection");
function sv(e, t) {
  return lv(e, t == null ? void 0 : t.ENTER, "first");
}
a(sv, "findEnterSegment");
function av(e, t) {
  return lv(e, t == null ? void 0 : t.EXIT, "last");
}
a(av, "findExitSegment");
function s$(e, t, n, i) {
  const r = a$(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? sv(e, i) : av(e, i);
  if (!o) return !1;
  const s = ov(o.from, o.to);
  return n === "enter" ? r.has(o$[s]) : r.has(s);
}
a(s$, "matchesDirection");
function a$(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => Xr.includes(n)));
}
a(a$, "parseDirectionSet");
function lv(e, t, n) {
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
a(lv, "findMovementSegment");
function cv(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
a(cv, "getRegionPickerDisplayLabel");
function uv({ name: e, uuid: t = "", displayLabel: n = "", escape: i, disabled: r = !1 }) {
  return `<input type="hidden"${e ? ` name="${i(e)}"` : ""}${r ? " disabled" : ""} value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
a(uv, "buildRegionPickerInputHtml");
function l$({ name: e, currentValue: t = "", escape: n }) {
  const i = c$(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Tu[c]}"></i> <span>${vu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", s = i.length >= Xr.length ? ' style="display:none"' : "", l = Xr.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Tu[c]}"></i> ${vu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${s}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
a(l$, "buildDirectionPillsInputHtml");
function c$(e) {
  return e ? e.split(",").filter((t) => Xr.includes(t)) : [];
}
a(c$, "getSelectedDirections");
function u$(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  return (Array.isArray(e) ? e : []).map((i) => ({
    uuid: i,
    label: cv(i, { fromUuidSyncFn: t }) || i
  }));
}
a(u$, "buildRegionEntries");
function dv({ uuid: e, label: t, escape: n = ke }) {
  return `<span class="eidutil-pill" data-uuid="${n(e)}"><i class="fa-solid fa-draw-polygon"></i> <span>${n(t || e)}</span><a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a></span>`;
}
a(dv, "buildRegionPillHtml");
function d$({ name: e, entries: t = [], escape: n = ke }) {
  const i = t.map((r) => `<option value="${n(r.uuid)}" selected>${n(r.label || r.uuid)}</option>`).join("");
  return `<input type="hidden" name="${n(e)}" value=""><select class="eidutil-rsw-uuids" name="${n(e)}" multiple style="display:none">${i}</select>`;
}
a(d$, "buildHiddenRegionSelectHtml");
function f$({ selectName: e, entries: t = [], escape: n = ke }) {
  const i = t.map((l) => dv({ uuid: l.uuid, label: l.label, escape: n })).join(""), r = d$({ name: e, entries: t, escape: n }), o = t.length > 0 ? ' style="display:none"' : "", s = '<div class="eidutil-region-picker">' + uv({ name: "", uuid: "", displayLabel: "", escape: n, disabled: !0 }) + "</div>";
  return r + `<div class="eidutil-rsw-pills"><span class="eidutil-pill-empty-hint"${o}>No regions selected</span>` + i + `</div><div class="eidutil-rsw-add">${s}</div>`;
}
a(f$, "buildRegionMultiSelectHtml");
function m$(e, { currentSceneId: t, currentSceneFolder: n } = {}) {
  const i = e.querySelector(".eidutil-rsw-uuids"), r = e.querySelector(".eidutil-rsw-pills"), o = e.querySelector(".eidutil-pill-empty-hint"), s = e.querySelector(".eidutil-rsw-add .eidutil-region-picker");
  if (!i || !r || !s) return;
  const l = /* @__PURE__ */ a(() => [...r.querySelectorAll(".eidutil-pill")].map((f) => f.dataset.uuid), "currentUuids"), c = /* @__PURE__ */ a(() => {
    const f = l().map((h) => {
      const m = document.createElement("option");
      return m.value = h, m.selected = !0, m;
    });
    i.replaceChildren(...f);
  }, "syncHiddenSelect"), u = /* @__PURE__ */ a(() => {
    o && (o.style.display = l().length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ a((f, h) => {
    const m = l();
    Xb([...m, f]).length !== m.length && (r.insertAdjacentHTML("beforeend", dv({ uuid: f, label: h })), c(), u());
  }, "addRegion");
  r.addEventListener("click", (f) => {
    var m;
    const h = f.target.closest(".eidutil-pill-remove");
    h && (f.preventDefault(), (m = h.closest(".eidutil-pill")) == null || m.remove(), c(), u());
  }), rv(s, t, n, {
    onSelect: d,
    resetAfterSelect: !0
  }), c(), u();
}
a(m$, "activateRegionMultiSelect");
const nh = "eidolon-regional-sight-wall";
function h$(e, t) {
  var g, y;
  const n = he(t);
  if (!n || n.querySelector(`.${nh}`)) return;
  const i = e.document ?? ((g = e.object) == null ? void 0 : g.document) ?? e.object;
  if (!i) return;
  const r = ml(i), o = `flags.${Yr}.${Kr}`, s = u$(r.regionUuids), l = r.enabled ? "" : " eidutil-rsw-disabled", c = document.createElement("fieldset");
  c.className = nh, c.insertAdjacentHTML(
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
			<div class="eidutil-rsw-control">${f$({ selectName: `${o}.regionUuids`, entries: s })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
  );
  const u = g$(n);
  if (!u) return;
  u.appendChild(c);
  const d = i.parent, f = c.querySelector(".eidutil-rsw-control");
  f && m$(f, {
    currentSceneId: d == null ? void 0 : d.id,
    currentSceneFolder: Dd(d == null ? void 0 : d.folder)
  });
  const h = c.querySelector(`input[name="${o}.enabled"]`), m = c.querySelector(".eidutil-rsw-regions");
  h == null || h.addEventListener("change", () => {
    m == null || m.classList.toggle("eidutil-rsw-disabled", !h.checked);
  }), (y = e.setPosition) == null || y.call(e, { height: "auto" });
}
a(h$, "renderRegionalSightWallConfig");
function g$(e) {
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
a(g$, "findMountPoint");
const p$ = D("regional-sight-walls"), y$ = le("regional-sight-walls", { logger: p$ });
function b$() {
  bu(), Jr();
}
a(b$, "onCanvasReady");
function zl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !Bx(t) || Jr());
}
a(zl, "onWallMutation");
function v$() {
  return y$.run(() => {
    Hooks.on("canvasReady", b$), Hooks.on("renderWallConfig", h$), Hooks.on("createWall", (e) => zl(e)), Hooks.on("deleteWall", (e) => zl(e)), Hooks.on("updateWall", zl), Hooks.on("updateToken", () => {
      Nr();
    }), Hooks.on("updateRegion", () => {
      Nr(), Jr();
    }), Hooks.on("deleteRegion", () => {
      Nr(), Jr();
    }), Hooks.once("ready", () => {
      bu(), th();
    }), game.ready && (bu(), th());
  });
}
a(v$, "registerRegionalSightWallHooks");
v$();
const gl = "eidolon-utilities", fv = "sceneLinks";
function Ke(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[fv]) ?? [];
}
a(Ke, "getSceneLinks");
function pl(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${fv}`]: t }, n);
}
a(pl, "setSceneLinks");
function aa(e, { label: t, target: n }, i = {}) {
  const r = Ke(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : pl(e, [...r, { label: t, target: n }], i);
}
a(aa, "addSceneLink");
function Qr(e, t, n = {}) {
  const i = Ke(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : pl(e, r, n);
}
a(Qr, "removeSceneLink");
function T$(e, t) {
  const n = t.toLowerCase();
  return Ke(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
a(T$, "findLinkByLabel");
function S$(e, t, n, i = {}) {
  const o = Ke(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return pl(e, o, i);
}
a(S$, "updateLinkLabel");
const mv = "syncLinkedCriteria";
function Pd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[mv]) === !0;
}
a(Pd, "getSyncLinkedCriteria");
function hv(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${mv}`]: !!t }, n);
}
a(hv, "setSyncLinkedCriteria");
function lr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
a(lr, "resolveScene$1");
async function gv(e) {
  const t = lr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
a(gv, "navigateToLink");
let yi = !1;
function E$() {
  return yi;
}
a(E$, "isSyncing");
async function C$(e, t, n, i) {
  yi = !0;
  try {
    await aa(e, { label: n, target: t.id }), await aa(t, { label: i, target: e.id });
  } finally {
    yi = !1;
  }
}
a(C$, "addBidirectionalLink");
async function w$(e, t) {
  yi = !0;
  try {
    await Qr(e, t.id), await Qr(t, e.id);
  } finally {
    yi = !1;
  }
}
a(w$, "removeBidirectionalLink");
async function L$(e) {
  yi = !0;
  try {
    for (const t of game.scenes)
      Ke(t).some((i) => i.target === e) && await Qr(t, e);
  } finally {
    yi = !1;
  }
}
a(L$, "cleanupDanglingLinks");
let Yl = !1;
async function I$(e, t) {
  if (Yl || !Pd(e)) return;
  const n = Ke(e);
  if (!n.length) return;
  Yl = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const s = Oe(o);
      if (!s.length) continue;
      const l = {}, c = Bo(o, s);
      for (const [u, d] of Object.entries(t)) {
        const f = s.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (l[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(l).length > 0 && await Ju(l, o);
    }
  } finally {
    Yl = !1;
  }
  if (i.length > 0) {
    const r = i.map((s) => `${s.label}: "${s.value}" not available for ${s.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
a(I$, "onCriteriaStateApplied");
function k$({
  currentScene: e,
  scenes: t,
  localizeFn: n = w
} = {}) {
  const i = A$(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: O$(n)
  };
}
a(k$, "buildAddLinkContext");
function A$(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = pv(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
a(A$, "buildSceneGroups");
function pv(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(pv, "getFolderPath");
function O$(e) {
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
a(O$, "buildAddLinkLabels");
async function M$({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = lr,
  addLink: s = aa,
  addBidirectional: l = C$,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, y;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await s(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((y = c == null ? void 0 : c.warn) == null || y.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
a(M$, "submitSceneLink");
function N$({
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
    const S = s.getBoundingClientRect();
    u.style.top = `${S.bottom + 2}px`, u.style.left = `${S.left}px`, u.style.width = `${S.width}px`;
  }, "positionDropdown"), m = _$(d), g = /* @__PURE__ */ a((S) => {
    const E = (S || "").toLowerCase().trim();
    if (!E) {
      m.sort((C, L) => C.folderPath.localeCompare(L.folderPath));
      for (const C of m) {
        C.groupEl.style.display = "", u.appendChild(C.groupEl);
        for (const L of C.options)
          L.style.display = "", u.appendChild(L);
      }
      return;
    }
    for (const C of m) {
      const L = C.folderPath.toLowerCase();
      let k = !1;
      for (const N of C.options) {
        const P = N.textContent.toLowerCase().includes(E) || L.includes(E);
        N.style.display = P ? "" : "none", P && (k = !0);
      }
      C.groupEl.style.display = k ? "" : "none", C._hasVisible = k;
    }
    const A = [...m].sort((C, L) => {
      if (C._hasVisible !== L._hasVisible) return C._hasVisible ? -1 : 1;
      const k = pc(n, C.folderPath), N = pc(n, L.folderPath);
      return k !== N ? N - k : C.folderPath.localeCompare(L.folderPath);
    });
    for (const C of A) {
      u.appendChild(C.groupEl);
      for (const L of C.options)
        u.appendChild(L);
    }
  }, "filter"), y = /* @__PURE__ */ a(() => {
    requestAnimationFrame(() => {
      const S = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      S && S.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), v = /* @__PURE__ */ a(() => {
    g(s.value === f ? "" : s.value), h(), u.style.display = "block", y(), setTimeout(() => {
      const S = /* @__PURE__ */ a((E) => {
        o.contains(E.target) || u.contains(E.target) || (b(), document.removeEventListener("pointerdown", S, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", S, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ a(() => {
    u.style.display = "none", s.value = f;
  }, "closeDropdown"), T = /* @__PURE__ */ a((S, E) => {
    i(S), t && (t.value = S), f = E, s.value = E, l && (l.style.display = S ? "" : "none"), u.style.display = "none";
  }, "select");
  s.addEventListener("focus", () => {
    s.select(), v();
  }), s.addEventListener("input", () => {
    g(s.value), h(), u.style.display = "block", s.value.trim() || y();
  }), u.addEventListener("pointerdown", (S) => {
    const E = S.target.closest(".eidutil-scene-option");
    E && (S.preventDefault(), S.stopPropagation(), T(E.dataset.id, E.textContent.trim()));
  }), l && l.addEventListener("click", (S) => {
    S.preventDefault(), T("", ""), s.focus();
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
a(N$, "activateScenePicker");
function _$(e) {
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
a(_$, "buildDropdownGroupIndex");
const ih = "eidolon-utilities";
var Lh, bn, Qi, xo, si, Ra, Zi, ft, yv, bv, Or, Ha;
const Rt = class Rt extends Re(Fe) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    O(this, ft);
    O(this, bn, null);
    O(this, Qi, null);
    O(this, xo, "browse");
    O(this, si, null);
    O(this, Ra, null);
    O(this, Zi, null);
    // ── Submit ────────────────────────────────────────────────────────────
    O(this, Ha, /* @__PURE__ */ a(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), s = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await M$({
        sourceScene: p(this, bn),
        targetId: o,
        label: s,
        addReverse: l,
        reverseLabel: c
      })).success && (p(this, Qi) && p(this, Qi).call(this), this.close());
    }, "#onSubmit"));
    I(this, bn, i ?? null), I(this, Qi, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return k$({
      currentScene: p(this, bn),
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
        h.preventDefault(), M(this, ft, yv).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    N$({
      root: r,
      hiddenTarget: o,
      currentFolder: pv(p(this, bn)),
      onSelect: /* @__PURE__ */ a((f) => {
        I(this, Zi, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ a((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const s = r.querySelector('input[name="targetUuid"]');
    s && s.addEventListener("input", () => {
      if (p(this, xo) !== "uuid") return;
      const f = s.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const l = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    l && c && l.addEventListener("change", () => {
      c.style.display = l.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", p(this, Ha)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    M(this, ft, Or).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
bn = new WeakMap(), Qi = new WeakMap(), xo = new WeakMap(), si = new WeakMap(), Ra = new WeakMap(), Zi = new WeakMap(), ft = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
yv = /* @__PURE__ */ a(function(n) {
  I(this, xo, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, Zi) && (r.value = p(this, Zi)), M(this, ft, Or).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    M(this, ft, Or).call(this);
  } else n === "sidebar" && M(this, ft, bv).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
bv = /* @__PURE__ */ a(function() {
  var d;
  M(this, ft, Or).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = p(this, bn)) == null ? void 0 : d.id, o = this.element, s = o == null ? void 0 : o.querySelector('input[name="target"]'), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ a((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), I(this, Ra, m), s && (s.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), I(this, si, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), Or = /* @__PURE__ */ a(function() {
  p(this, si) && (p(this, si).call(this), I(this, si, null));
}, "#cleanupSidebar"), Ha = new WeakMap(), a(Rt, "AddLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${ih}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Lh = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Lh.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: w("EIDOLON.SceneLinks.AddDialog.Title", "Add Scene Link"),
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
    template: `modules/${ih}/templates/scene-links-add.html`
  }
});
let Su = Rt;
const rh = "eidolon-utilities";
var Ih, $o, vn, er, Ba;
const Ht = class Ht extends Re(Fe) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, $o, null);
    O(this, vn, null);
    O(this, er, null);
    O(this, Ba, /* @__PURE__ */ a(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await S$(p(this, $o), p(this, vn).target, r), p(this, er) && p(this, er).call(this), this.close());
    }, "#onSubmit"));
    I(this, $o, i ?? null), I(this, vn, r ?? null), I(this, er, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = lr((i = p(this, vn)) == null ? void 0 : i.target);
    return {
      label: ((r = p(this, vn)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = p(this, vn)) == null ? void 0 : o.target) ?? "",
      labels: {
        label: w("EIDOLON.SceneLinks.Label", "Label"),
        save: w("EIDOLON.SceneLinks.Save", "Save"),
        cancel: w("EIDOLON.SceneLinks.Cancel", "Cancel")
      }
    };
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", p(this, Ba)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
$o = new WeakMap(), vn = new WeakMap(), er = new WeakMap(), Ba = new WeakMap(), a(Ht, "EditLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${rh}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Ih = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : Ih.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: w("EIDOLON.SceneLinks.EditDialog.Title", "Edit Link Label"),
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
    template: `modules/${rh}/templates/scene-links-edit.html`
  }
});
let Eu = Ht;
const oh = "eidolon-utilities";
var kh, ai, Tn, tr, qa;
const Bt = class Bt extends Re(Fe) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, ai, null);
    O(this, Tn, null);
    O(this, tr, null);
    O(this, qa, /* @__PURE__ */ a(async (n) => {
      var s;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = lr(p(this, Tn));
      r && o ? await w$(p(this, ai), o) : await Qr(p(this, ai), p(this, Tn)), p(this, tr) && p(this, tr).call(this), this.close();
    }, "#onSubmit"));
    I(this, ai, i ?? null), I(this, Tn, r ?? null), I(this, tr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = lr(p(this, Tn)), i = n ? Ke(n).some((r) => {
      var o;
      return r.target === ((o = p(this, ai)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? p(this, Tn) ?? "",
      hasReverseLink: i,
      labels: {
        alsoRemoveReverse: w(
          "EIDOLON.SceneLinks.RemoveDialog.AlsoRemoveReverse",
          "Also remove the reverse link on the target scene?"
        ),
        remove: w("EIDOLON.SceneLinks.Remove", "Remove"),
        cancel: w("EIDOLON.SceneLinks.Cancel", "Cancel")
      }
    };
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", p(this, qa)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
ai = new WeakMap(), Tn = new WeakMap(), tr = new WeakMap(), qa = new WeakMap(), a(Bt, "RemoveLinkApplication"), U(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${oh}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((kh = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : kh.classes) ?? [], "standard-form", "themed"])),
    window: {
      title: w("EIDOLON.SceneLinks.RemoveDialog.Title", "Remove Scene Link"),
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
    template: `modules/${oh}/templates/scene-links-remove.html`
  }
});
let Cu = Bt;
const x$ = "eidolon-utilities", $$ = `modules/${x$}/templates/scene-links-tab.html`, ns = D("scene-links.config-tab"), D$ = {
  log: ns.debug.bind(ns),
  group: ns.debug.bind(ns),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, P$ = bi(Su), F$ = bi(Eu), R$ = bi(Cu), H$ = Uu({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => q$(e, t, n), "renderContent"),
  logger: D$
});
function B$() {
  return H$.register();
}
a(B$, "registerSceneLinksConfigTab");
function q$(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  yl(e, t, i);
}
a(q$, "renderLinksTab");
async function yl(e, t, n) {
  var c, u, d;
  const i = n ?? Ae(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Ke(i).map((f) => {
    const h = lr(f.target);
    return {
      label: f.label,
      target: f.target,
      sceneName: (h == null ? void 0 : h.name) ?? `[Missing: ${f.target}]`,
      isMissing: !h
    };
  }), s = ((u = (c = foundry == null ? void 0 : foundry.applications) == null ? void 0 : c.handlebars) == null ? void 0 : u.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
  if (typeof s != "function") {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const l = await s($$, {
    description: w("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Pd(i),
    labels: {
      noLinks: w("EIDOLON.SceneLinks.NoLinks", "No linked scenes."),
      addLink: w("EIDOLON.SceneLinks.AddLink", "Add Link"),
      navigate: w("EIDOLON.SceneLinks.Navigate", "Navigate"),
      edit: w("EIDOLON.SceneLinks.Edit", "Edit"),
      remove: w("EIDOLON.SceneLinks.Remove", "Remove"),
      syncCriteria: w("EIDOLON.SceneLinks.SyncCriteria", "Sync live criteria to linked scenes"),
      syncCriteriaHint: w("EIDOLON.SceneLinks.SyncCriteriaHint", "When criteria change on this scene, apply matching values to all linked scenes.")
    }
  });
  t.innerHTML = l, U$(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
a(yl, "renderLinksTabContent");
function U$(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && gv(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      if (!c) return;
      const u = Ke(i).find((d) => d.target === c);
      u && await V$(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && await W$(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await j$(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", hv(i, o.checked);
  });
}
a(U$, "bindTabEvents");
function j$(e, t, n) {
  e._eidolonActiveTab = "scene-links", P$({
    scene: n,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(j$, "openAddDialog");
function W$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", R$({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(W$, "openRemoveDialog");
function V$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", F$({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(V$, "openEditDialog");
const G$ = "eidolon-utilities", vv = D("scene-links"), z$ = le("scene-links", { logger: vv });
function Y$(e) {
  E$() || L$(e.id);
}
a(Y$, "onDeleteScene");
function K$() {
  return z$.run(() => {
    B$(), Hooks.on("deleteScene", Y$), Hooks.on("eidolon-utilities.criteriaStateApplied", I$), Hooks.once("ready", () => {
      const e = game.modules.get(G$);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ke,
        setSceneLinks: pl,
        addSceneLink: aa,
        removeSceneLink: Qr,
        findLinkByLabel: T$,
        navigateToLink: gv,
        getSyncLinkedCriteria: Pd,
        setSyncLinkedCriteria: hv
      }, vv.info("API registered.");
    });
  });
}
a(K$, "registerSceneLinksHooks");
K$();
const Dn = "application/x-foundry-region-shape";
function J$({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
a(J$, "serializeShapeDragPayload");
function X$(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
a(X$, "parseShapeDragPayload");
function Q$({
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
  const l = e.sourceRegionUuid === t, c = sh(i, n.length);
  if (l && !r && (c === s || c === s + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(s, 1);
    const h = sh(i, f.length), m = s < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: s } : null
  };
}
a(Q$, "createShapeDropPlan");
function sh(e, t) {
  return e === -1 ? t : e;
}
a(sh, "resolveInsertIndex");
const ah = ["rs-shape--insert-before", "rs-shape--insert-after"], lh = ["is-dragging", "rs-drop-over"];
function Fd(e = document) {
  for (const t of e.querySelectorAll(ah.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...ah);
}
a(Fd, "clearAllShapeDragIndicators");
function Tv(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
a(Tv, "setShapeDragContainersActive");
function Z$(e, t = document) {
  Fd(t), Tv(e, !1);
  for (const n of t.querySelectorAll(lh.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...lh);
}
a(Z$, "cleanupShapeDragClasses");
function eD(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
a(eD, "ensureShapeDragHandle");
function ch(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
a(ch, "computeShapeDropMode");
function tD(e, t) {
  Fd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
a(tD, "markShapeInsertPosition");
const Rd = /* @__PURE__ */ new Map();
function uh() {
  return Array.from(Rd.values(), (e) => e.container);
}
a(uh, "trackedContainers");
async function dh(e, t, n) {
  const i = X$(e.dataTransfer.getData(Dn)), r = Q$({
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
a(dh, "handleShapeDrop");
function nD(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of s) {
    const c = Number(l.dataset.shapeIndex);
    eD(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = J$({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(Dn, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), Tv(uh(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(Dn) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", tD(l, ch(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), Fd(), !d.dataTransfer.types.includes(Dn)) return;
      const h = ch(l, d.clientY) === "before" ? c : c + 1;
      dh(d, i, h);
    }), l.addEventListener("dragend", () => {
      Z$(uh());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes(Dn) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes(Dn) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes(Dn) && dh(l, i, -1);
  }), Rd.set(i.uuid, { app: e, container: o });
}
a(nD, "injectShapeDragHandles");
function iD(e) {
  const t = e.document;
  t && Rd.delete(t.uuid);
}
a(iD, "cleanupShapeDrag");
function wu(e) {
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
a(wu, "walkClipperPolyTree");
const rD = 32;
function oD(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
a(oD, "polygonToPath");
function sD(e, t, n) {
  const { x: i, y: r, width: o, height: s, rotation: l } = e;
  let c = i * t, u = r * t, d = (i + o) * t, f = (r + s) * t;
  if (!l)
    return c = Math.round(c), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(c, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(c, f)];
  const h = (c + d) / 2, m = (u + f) / 2;
  c -= h, u -= m, d -= h, f -= m;
  const g = l * Math.PI / 180, y = Math.cos(g), v = Math.sin(g);
  return [
    new n.IntPoint(Math.round(y * c - v * u + h), Math.round(v * c + y * u + m)),
    new n.IntPoint(Math.round(y * d - v * u + h), Math.round(v * d + y * u + m)),
    new n.IntPoint(Math.round(y * d - v * f + h), Math.round(v * d + y * f + m)),
    new n.IntPoint(Math.round(y * c - v * f + h), Math.round(v * c + y * f + m))
  ];
}
a(sD, "rectangleToPath");
function aD(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, l = r * t, c = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
a(aD, "circleToPath");
function lD(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = s * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), y = Math.sin(m), v = [];
  for (let b = 0; b < i; b++) {
    const T = 2 * Math.PI * b / i, S = Math.cos(T) * f, E = Math.sin(T) * h;
    v.push(new n.IntPoint(Math.round(u + g * S - y * E), Math.round(d + y * S + g * E)));
  }
  return v;
}
a(lD, "ellipseToPath");
function Lu(e, t, n, i = {}) {
  const r = i.vertexCount ?? rD;
  switch (e.type) {
    case "polygon":
      return oD(e.points, t, n);
    case "rectangle":
      return sD(e, t, n);
    case "circle":
      return aD(e, t, n, r);
    case "ellipse":
      return lD(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
a(Lu, "shapeToClipperPath");
function Sv(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
a(Sv, "clipperPathToPolygonShape");
const cD = 100, uD = 32;
function Ev(e, t, n = {}) {
  const i = n.scalingFactor ?? cD, r = n.vertexCount ?? uD, o = [], s = [];
  for (const h of e)
    h.hole ? s.push(h) : o.push(h);
  if (o.length <= 1 && s.length === 0 || o.length === 0) return null;
  const l = [];
  for (const h of o)
    l.push(Lu(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(l, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (s.length > 0) {
    const h = [];
    for (const { path: T, hole: S } of wu(u))
      S || h.push(T);
    const m = [];
    for (const T of s) {
      const S = Lu(T, i, t, { vertexCount: r });
      t.Clipper.Orientation(S) || S.reverse(), m.push(S);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const v = [];
    for (const T of y)
      t.Clipper.Orientation(T) && T.reverse(), v.push(T);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(v, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of wu(d))
    f.push(Sv(h, i, m));
  return f;
}
a(Ev, "mergeShapes");
function dD(e, t) {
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
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Ev(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
a(dD, "injectMergeButton");
var Ah, ur, Cv, wv;
const Ue = class Ue extends Re(Fe) {
  constructor() {
    super(...arguments);
    O(this, ur);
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
    super._onRender(n, i), M(this, ur, Cv).call(this);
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
ur = new WeakSet(), Cv = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, ur, wv).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), wv = /* @__PURE__ */ a(async function() {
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
      /* @__PURE__ */ new Set([...((Ah = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : Ah.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
let Iu = Ue;
function Lv(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(Lu(o, t, n, { vertexCount: i }));
  return r;
}
a(Lv, "nonHoleShapePaths");
function fh(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
a(fh, "unionClipperPaths");
function fD(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > s);
}
a(fD, "clipperPathsHaveAreaIntersection");
function mD(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
a(mD, "subtractClipperPathsToPolyTree");
function hD(e) {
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
              const y = m - c, v = g - u, b = f * y - h * v + c, T = h * y + f * v + u;
              b < t && (t = b), T < n && (n = T), b > i && (i = b), T > r && (r = T), o = !0;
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
a(hD, "regionShapesBBox");
function gD(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
a(gD, "bboxesOverlap");
const Iv = 100, kv = 32;
function pD(e, t, n = {}) {
  const i = n.scalingFactor ?? Iv, r = n.vertexCount ?? kv, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = hD(c);
    if (!u) continue;
    const d = Lv(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      gD(o[l].bbox, o[c].bbox) && fD(o[l].paths, o[c].paths, t, i) && (s.add(o[l].region), s.add(o[c].region));
  return [...s];
}
a(pD, "findOverlappingRegions");
function yD(e, t, n = {}) {
  const i = n.scalingFactor ?? Iv, r = n.vertexCount ?? kv;
  let o = [];
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Lv(u, i, t, r);
    if (l === 0) {
      o = fh(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = mD(d, o, t), h = [];
    for (const { path: g, hole: y } of wu(f))
      h.push(Sv(g, i, y));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    s.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = fh(m, t);
  }
  return s;
}
a(yD, "resolveOverlaps");
var Oh, Kt, Sn, It, Nn, Av, Ov, Mv;
const je = class je extends Re(Fe) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    O(this, Nn);
    /** @type {object[]} Ordered region documents. */
    O(this, Kt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    O(this, Sn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    O(this, It, null);
    I(this, Kt, [...n.regions ?? []]);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    return {
      regions: p(this, Kt).map((n) => ({
        id: n.id,
        name: n.name,
        color: n.color ?? "#999999",
        shapeCount: (n.shapes ?? []).length,
        isSingle: (n.shapes ?? []).length === 1,
        excluded: p(this, Sn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, Nn, Av).call(this);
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
    const i = pD(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new je({ regions: i }).render(!0);
  }
};
Kt = new WeakMap(), Sn = new WeakMap(), It = new WeakMap(), Nn = new WeakSet(), Av = /* @__PURE__ */ a(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, Nn, Ov).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(s.dataset.index), u = p(this, Kt)[c];
      u && (p(this, Sn).has(u.id) ? p(this, Sn).delete(u.id) : p(this, Sn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, Nn, Mv).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Ov = /* @__PURE__ */ a(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      I(this, It, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(p(this, It))), requestAnimationFrame(() => r.classList.add("is-dragging"));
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
      if (p(this, It) == null) return;
      const s = Number(r.dataset.index), l = r.getBoundingClientRect(), c = l.top + l.height / 2;
      let u = o.clientY < c ? s : s + 1;
      const d = p(this, It);
      if (d === u || d + 1 === u) {
        I(this, It, null);
        return;
      }
      const [f] = p(this, Kt).splice(d, 1);
      d < u && u--, p(this, Kt).splice(u, 0, f), I(this, It, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      I(this, It, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Mv = /* @__PURE__ */ a(async function() {
  const n = p(this, Kt).filter((s) => !p(this, Sn).has(s.id)), i = yD(n, ClipperLib);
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
      /* @__PURE__ */ new Set([...((Oh = te(je, je, "DEFAULT_OPTIONS")) == null ? void 0 : Oh.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
let ku = je;
function bD(e, t) {
  var u;
  const n = he(t);
  if (!n) return;
  const i = n.querySelector("header.window-header") ?? ((u = n.closest("section")) == null ? void 0 : u.querySelector("header.window-header"));
  if (!i || i.querySelector('[data-action="openGlobalVisibility"]')) return;
  const r = i.querySelector("button.close") ?? i.querySelector('[data-action="close"]'), o = /* @__PURE__ */ a((d) => r ? r.before(d) : i.append(d), "insertBefore"), s = document.createElement("button");
  s.type = "button", s.className = "header-control fa-solid fa-object-union", s.dataset.action = "mergeAllRegionShapes", s.dataset.tooltip = "Merge shapes in all regions", s.setAttribute("aria-label", "Merge shapes in all regions"), s.addEventListener("click", async (d) => {
    var g, y;
    d.preventDefault(), d.stopPropagation();
    const f = ((y = (g = canvas.scene) == null ? void 0 : g.regions) == null ? void 0 : y.contents) ?? [];
    if (f.length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    const h = [];
    for (const v of f) {
      const b = (v.shapes ?? []).map((S) => foundry.utils.deepClone(S)), T = Ev(b, ClipperLib);
      T && (T.length >= b.length || h.push({ _id: v.id, shapes: T }));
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
    d.preventDefault(), d.stopPropagation(), Iu.open();
  }), o(l);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), ku.open();
  }), o(c);
}
a(bD, "injectRegionLegendButtons");
const vD = D("region-shapes"), TD = le("region-shapes", { logger: vD });
function SD() {
  return TD.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      nD(e, t), dD(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      iD(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      bD(e, t);
    });
  });
}
a(SD, "registerRegionShapeHooks");
SD();
const _i = _, Hd = "softVisionAttenuation", Bd = "softVisionBrightness", qd = "softVisionContrast", Ud = "softVisionSaturation", _r = "softFade", xi = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function is(e) {
  try {
    const t = Number(game.settings.get(_i, e));
    return Number.isFinite(t) ? t : xi[mh(e)];
  } catch {
    return xi[mh(e)] ?? 0;
  }
}
a(is, "getNumberSetting");
function mh(e) {
  return {
    [Hd]: "attenuation",
    [Bd]: "brightness",
    [qd]: "contrast",
    [Ud]: "saturation"
  }[e];
}
a(mh, "settingToDefaultKey");
function ED(e) {
  game.settings.register(_i, Hd, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: xi.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(_i, Bd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: xi.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(_i, qd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: xi.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(_i, Ud, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: xi.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
a(ED, "registerSettings");
const CD = D("soft-vision.vision-mode");
function wD() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
a(wD, "getVisionModeClass");
function LD() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
a(LD, "getColorAdjustmentsShader");
function ID() {
  const e = wD(), t = LD();
  return !e || !t ? null : new e({
    id: _r,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: is(Hd),
        brightness: is(Bd),
        contrast: is(qd),
        saturation: is(Ud)
      }
    }
  });
}
a(ID, "buildSoftVisionMode");
function Kl() {
  var t;
  const e = ID();
  return e ? (CONFIG.Canvas.visionModes[_r] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (CD.warn("Required classes not available yet; deferring."), !1);
}
a(Kl, "refreshVisionMode");
const Nv = D("soft-vision"), kD = le("soft-vision", { logger: Nv });
function AD() {
  return kD.run(() => {
    Hooks.once("init", () => {
      ED(Kl);
    }), Hooks.once("setup", () => {
      Kl();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[_r] || Kl();
      const e = game.modules.get(_i);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: _r,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(_r, !0);
        }
      }, Nv.info("API registered.");
    });
  });
}
a(AD, "registerSoftVisionHooks");
AD();
const Au = _, Ou = "softLightFade", dt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), hh = D("soft-light.shader-patch"), OD = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, MD = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Jl = "uniform float saturation;", ND = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function _D() {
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
a(_D, "collectIlluminationShaders");
function xD(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Jl);
  if (n === -1)
    return hh.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Jl.length) + OD + t.slice(n + Jl.length), r = i.indexOf(ND);
  if (r === -1)
    return hh.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + MD + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: dt.enabled,
    softFadeThreshold: dt.threshold,
    softFadeSaturation: dt.saturation,
    softFadeBrightness: dt.brightness
  }), !0;
}
a(xD, "patchShaderClass");
function $D() {
  const e = _D();
  let t = 0;
  for (const n of e)
    xD(n) && t++;
  return t;
}
a($D, "patchIlluminationShaders");
const DD = D("soft-light.uniforms");
function PD() {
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
a(PD, "getBaseLightSourceProto");
function FD() {
  const e = PD();
  if (!e)
    return DD.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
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
    const s = (c = o.getFlag) == null ? void 0 : c.call(o, Au, Ou);
    if (!(s != null && s.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = s.threshold ?? dt.threshold, r.softFadeSaturation = s.saturation ?? dt.saturation, r.softFadeBrightness = s.brightness ?? dt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
a(FD, "patchUniformUpdater");
function RD() {
  Hooks.on("renderAmbientLightConfig", HD);
}
a(RD, "registerLightConfigUI");
function HD(e, t) {
  var b, T, S, E;
  const n = he(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((T = r.getFlag) == null ? void 0 : T.call(r, Au, Ou)) ?? {}, s = o.enabled ?? dt.enabled, l = o.threshold ?? dt.threshold, c = o.saturation ?? dt.saturation, u = o.brightness ?? dt.brightness, d = `flags.${Au}.${Ou}`, f = document.createElement("fieldset");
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
  const h = f.querySelector('input[type="checkbox"]'), m = f.querySelector(".eidolon-soft-light-threshold-group"), g = f.querySelector(".eidolon-soft-light-saturation-group"), y = f.querySelector(".eidolon-soft-light-brightness-group"), v = [m, g, y];
  h == null || h.addEventListener("change", () => {
    const A = h.checked;
    for (const C of v)
      C && (C.style.opacity = A ? "" : "0.5");
  });
  for (const A of f.querySelectorAll('input[type="range"]')) {
    const C = (S = A.parentElement) == null ? void 0 : S.querySelector(".range-value");
    C && A.addEventListener("input", () => {
      C.textContent = A.value;
    });
  }
  (E = e.setPosition) == null || E.call(e, { height: "auto" });
}
a(HD, "handleRender");
const Mu = D("soft-light"), BD = le("soft-light", { logger: Mu });
function qD() {
  return BD.run(() => {
    Hooks.once("init", () => {
      const e = $D();
      Mu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      FD() && Mu.info("Uniform updater installed.");
    }), RD();
  });
}
a(qD, "registerSoftLightHooks");
qD();
function jd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (_v() ? void 0 : globalThis.CanvasAnimation);
}
a(jd, "getCanvasAnimationClass");
function Wd() {
  var e, t, n, i, r, o, s;
  return ((e = globalThis.TokenDocument) == null ? void 0 : e.implementation) ?? ((i = (n = (t = globalThis.foundry) == null ? void 0 : t.documents) == null ? void 0 : n.TokenDocument) == null ? void 0 : i.implementation) ?? ((s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.documentClass) == null ? void 0 : s.implementation);
}
a(Wd, "getTokenDocumentImplementation");
function _v() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
a(_v, "isFoundryV13OrLater");
function Nu(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = UD(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => jD(r == null ? void 0 : r.action));
  if (_v()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
a(Nu, "isForcedMovementEvent");
function UD(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
a(UD, "getMovementWaypoints");
function jD(e) {
  var i, r, o, s, l, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (l = (s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : s.actions) == null ? void 0 : l[e]) == null ? void 0 : c.teleport) === !0;
}
a(jD, "isForcedMovementAction");
function xv({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (s) => s.active && s.isGM && s.can("TOKEN_CREATE") && s.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(WD), !!o[0].isSelf);
}
a(xv, "shouldTeleport");
function WD(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || VD(e.id, t.id);
}
a(WD, "compareTeleportExecutors");
function VD(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
a(VD, "compareUserIds");
async function GD({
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
    const y = (g = r == null ? void 0 : r.getAnimation) == null ? void 0 : g.call(r, f.object.animationName);
    y && await y.promise;
  }
  return e != null && e.choice && (h != null && h.isSelf) && !await o(f, d) ? { teleported: !1, reason: "cancelled" } : (await s(f, d, h), { teleported: !0, reason: "teleported" });
}
a(GD, "handleDirectionalTeleportEvent");
function $v(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = Dv
} = {}) {
  const s = e.document.parent, l = s.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!l.isGridless) {
    const y = [], [v, b, T, S] = l.getOffsetRange(
      new i(0, 0, s.dimensions.width, s.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let E = v; E < T; E++)
      for (let A = b; A < S; A++) {
        const C = l.getCenterPoint({ i: E, j: A });
        if (!e.polygonTree.testPoint(C)) continue;
        const L = t.getSnappedPosition({ x: C.x - u.x, y: C.y - u.y });
        L.x = Math.round(L.x), L.y = Math.round(L.y), L.elevation = c, e.polygonTree.testPoint(t.getCenterPoint(L)) && t.testInsideRegion(e, L) && y.push(L);
      }
    y.length !== 0 && (d = y[Math.floor(n() * y.length)]);
  }
  if (d) return d;
  const { vertices: f, indices: h } = e.triangulation, m = [];
  let g = 0;
  for (let y = 0; y < h.length; y += 3) {
    const v = h[y] * 2, b = h[y + 1] * 2, T = h[y + 2] * 2, S = Math.abs(
      (f[b] - f[v]) * (f[T + 1] - f[v + 1]) - (f[T] - f[v]) * (f[b + 1] - f[v + 1])
    ) / 2;
    g += S, m.push(S);
  }
  for (let y = 0; y < 10; y++) {
    let v, b = g * n();
    for (v = 0; v < m.length - 1 && (b -= m[v], !(b < 0)); v++)
      ;
    const T = 3 * v, S = h[T] * 2, E = h[T + 1] * 2, A = h[T + 2] * 2, C = Math.sqrt(n()), L = n(), k = C * (1 - L), N = C * L, x = Math.round(
      f[S] + (f[E] - f[S]) * k + (f[A] - f[S]) * N - u.x
    ), P = Math.round(
      f[S + 1] + (f[E + 1] - f[S + 1]) * k + (f[A + 1] - f[S + 1]) * N - u.y
    ), F = { x, y: P, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint(F)) && t.testInsideRegion(e, F)) {
      d = F;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
a($v, "getRandomDestination");
function Dv(e, t) {
  const n = t.document.elevation, i = _u(e.bottom), r = _u(e.top), o = i != null, s = r != null;
  return o && s ? YD(n, i, r) : o ? Math.max(n, i) : s ? Math.min(n, r) : n;
}
a(Dv, "resolveClampedTokenElevation");
function zD(e, t) {
  const n = _u(e.bottom);
  return n ?? Dv(e, t);
}
a(zD, "resolveRegionBottomElevation");
function _u(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(_u, "toFiniteNumber");
function YD(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
a(YD, "clamp");
async function Pv(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: s = Wd(),
  combats: l = ((y) => (y = globalThis.game) == null ? void 0 : y.combats)() ?? [],
  socket: c = ((v) => (v = globalThis.game) == null ? void 0 : v.socket)(),
  panToToken: u = !1,
  canvas: d = globalThis.canvas
} = {}) {
  const b = t.parent, T = e.parent, S = t.object ?? new r(t);
  let E;
  if (T === b)
    E = e;
  else {
    if (!s)
      throw new Error("Token document implementation is unavailable.");
    const k = e.toObject();
    delete k._id, E = s.fromSource(k, { parent: b });
  }
  const A = E.object ?? new o(E);
  A.animationContexts.size !== 0 && E.reset();
  let C;
  try {
    C = i(S, A);
  } finally {
    t.object || S.destroy({ children: !0 }), (!E.id || !E.object) && A.destroy({ children: !0 });
  }
  if (e === E)
    return await e.update(C, { teleport: !0, forced: !0 }), u && n.isSelf && await gh({ token: e, destination: C, canvas: d }), { destinationToken: e, destination: C, crossScene: !1 };
  E.updateSource(C);
  const L = E.toObject();
  b.tokens.has(e.id) ? delete L._id : L._id = e.id, E = await s.create(E, {
    parent: b,
    keepId: !0
  });
  for (const k of l) {
    const N = [];
    for (const x of k.combatants)
      x.sceneId === T.id && x.tokenId === e.id && N.push({
        _id: x.id,
        sceneId: b.id,
        tokenId: E.id
      });
    N.length && await k.updateEmbeddedDocuments("Combatant", N);
  }
  return await e.delete(), n.isSelf ? (T.isView && await b.view(), u && await gh({ token: E, destination: C, canvas: d })) : T.id === n.viewedScene && await c.emit("pullToScene", b.id, n.id), { destinationToken: E, destination: C, crossScene: !0 };
}
a(Pv, "teleportTokenToRegion");
async function gh({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = KD({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
a(gh, "panCanvasToToken");
function KD({ token: e, destination: t, canvas: n }) {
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
a(KD, "getTokenCenter");
function JD({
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
      return ov(c, u);
    }
    static _findEnterSegment(c) {
      return sv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return av(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return s$(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || Nu(c) || s._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await s._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || Nu(c) || s._matchesDirection(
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
      await GD({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: jd(),
        confirmDialog: /* @__PURE__ */ a((u, d) => s._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ a((u, d, f) => s._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((u, d, f) => s._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return xv({ token: c, destination: u, user: d, users: game.users });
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
      return $v(c, u);
    }
    static async _teleportToken(c, u, d) {
      await Pv(c, u, d, {
        getDestination: /* @__PURE__ */ a((f, h) => s._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Wd(),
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
a(JD, "createDirectionalTeleportRegionBehaviorType");
function XD(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), s = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !s || !l) return;
  ph(e, t), t && t.addEventListener("change", () => ph(e, t));
  const c = /* @__PURE__ */ a(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ a(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ a(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= Xr.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ a(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of l.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ a((m) => {
    const g = Fv(t), y = document.createElement("span");
    y.classList.add("eidutil-pill"), y.dataset.value = m, y.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${vu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(y);
  }, "addPill");
  i.addEventListener("click", (m) => {
    const g = m.target.closest(".eidutil-pill-remove");
    g && (m.preventDefault(), g.closest(".eidutil-pill").remove(), c(), u(), d(), f());
  }), s.addEventListener("pointerdown", (m) => {
    m.preventDefault(), m.stopPropagation(), f();
    const g = l.style.display === "none";
    l.style.display = g ? "block" : "none", g && setTimeout(() => {
      const y = /* @__PURE__ */ a((v) => {
        l.contains(v.target) || (l.style.display = "none", document.removeEventListener("pointerdown", y, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", y, !0);
    }, 0);
  }), l.addEventListener("pointerdown", (m) => {
    const g = m.target.closest(".eidutil-pill-option");
    g && (m.preventDefault(), m.stopPropagation(), h(g.dataset.value), c(), l.style.display = "none", u(), d());
  });
}
a(XD, "activateDirectionPills");
function Fv(e) {
  return (e == null ? void 0 : e.value) === "enter" ? r$ : Tu;
}
a(Fv, "getDirectionIconMap");
function ph(e, t) {
  const n = Fv(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
a(ph, "refreshDirectionPillIcons");
function QD(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) XD(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = Dd(i == null ? void 0 : i.folder), s = t.querySelectorAll(".eidutil-region-picker");
  for (const u of s) rv(u, r, o);
}
a(QD, "bindDirectionalTeleportConfigInteractions");
function ZD({ StringField: e, escape: t = ke }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = cv(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = uv({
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
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = l$({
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
a(ZD, "createDirectionalTeleportFieldClasses");
const Rv = "eidolon-utilities", eP = "directionalTeleport", Xl = `${Rv}.${eP}`, tP = `[${Rv}] Directional Teleport:`, Hv = D("directional-teleport"), nP = le("directional-teleport", { logger: Hv });
nP.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = ZD({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", QD);
    const o = JD({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: tP
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Xl]: o
    }), CONFIG.RegionBehavior.typeLabels[Xl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[Xl] = "fa-solid fa-compass", Hv.info("Behavior registered.");
  });
});
const Bv = "eidolon-utilities", qv = "elevatorStop", Ts = `${Bv}.${qv}`, Xt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, Zr = "__eidolon_dialog_cancel__";
async function iP({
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
  const y = aP(i);
  if (y.length === 0) return null;
  const v = lP(r), b = sP({ prompt: t, fieldLabel: n, choices: y, checkboxes: v });
  return typeof (d == null ? void 0 : d.wait) == "function" ? rP({
    DialogV2: d,
    title: e,
    content: b,
    choices: y,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : typeof f == "function" ? oP({
    DialogClass: f,
    title: e,
    content: b,
    choices: y,
    checkboxes: v,
    chooseLabel: o,
    cancelLabel: s,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : null;
}
a(iP, "chooseSelectOptionDialog");
async function rP({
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
        callback: /* @__PURE__ */ a((f, h, m) => Uv(uP({ event: f, button: h, dialog: m }), r), "callback")
      },
      {
        action: "cancel",
        label: s,
        icon: c,
        callback: /* @__PURE__ */ a(() => Zr, "callback")
      }
    ],
    rejectClose: !1
  });
  return jv(i, d, u);
}
a(rP, "chooseWithDialogV2");
function oP({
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
      f || (f = !0, d(jv(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${ke(l)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ a((m) => h(Uv(m, r)), "callback")
        },
        cancel: {
          icon: `<i class="${ke(c)}"></i>`,
          label: s,
          callback: /* @__PURE__ */ a(() => h(Zr), "callback")
        }
      },
      default: "choose",
      close: /* @__PURE__ */ a(() => h(Zr), "close")
    }).render(!0);
  });
}
a(oP, "chooseWithLegacyDialog");
function sP({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((l, c) => `<option value="${c}">${ke(l.label)}</option>`).join(""), o = i.map((l) => `<label class="checkbox"><input type="checkbox" name="${ke(l.name)}" ${l.checked ? "checked" : ""}> ${ke(l.label)}</label>`).join(""), s = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${ke(e)}</p><div class="form-group"><label>${ke(t)}</label><select name="choiceIndex">${r}</select></div>${s}</form>`;
}
a(sP, "buildSelectContent");
function aP(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
a(aP, "normalizeOptions");
function lP(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
a(lP, "normalizeCheckboxes");
function Uv(e, t) {
  var s, l;
  const n = cP(e) ? e : (e == null ? void 0 : e[0]) ?? e, i = (l = (s = n == null ? void 0 : n.querySelector) == null ? void 0 : s.call(n, '[name="choiceIndex"]')) == null ? void 0 : l.value, r = Number(i);
  if (!Number.isInteger(r)) return Zr;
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
a(Uv, "readDialogResult");
function cP(e) {
  return (e == null ? void 0 : e.nodeType) === 1;
}
a(cP, "isDomElement");
function uP({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
a(uP, "resolveDialogRoot");
function jv(e, t, n) {
  var r;
  if (!t || t === Zr || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
a(jv, "resolveChoice");
async function dP({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Xt.AUTO,
  chooseOptionDialog: r = iP,
  confirmDialog: o,
  i18n: s = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Xt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Xt.PICKER ? await fP({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: s
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : mP({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: s
  });
}
a(dP, "chooseElevatorStop");
async function fP({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, s = i ?? (o == null ? void 0 : o.confirm);
  if (typeof s != "function") return !0;
  const l = n.elevatorName || (t == null ? void 0 : t.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = Wv(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: l,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return s.call(i ? void 0 : o, {
    window: { title: l },
    content: `<p>${hP(c)}</p>`,
    rejectClose: !1
  });
}
a(fP, "confirmElevatorStop");
async function mP({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), s = Wv(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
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
a(mP, "pickElevatorStop");
function tn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
a(tn, "localize");
function Wv(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
a(Wv, "localizeFormat");
function hP(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(hP, "escapeHtml");
function gP(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), s = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of yP(d, r, o, s, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
a(gP, "getLinkedSceneGroup");
function Vv({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = xr(t);
  if (!e || !o) return [];
  const s = gP(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of s)
    for (const u of bP(c))
      for (const d of vP(u)) {
        const f = TP(d);
        !f || xr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: xr(f.elevatorName),
          stopLabel: SP(f, c),
          stopOrder: EP(f.stopOrder),
          scene: c,
          isOrigin: CP(u, e)
        });
      }
  return l.sort(wP);
}
a(Vv, "getElevatorStops");
function pP(e = {}) {
  return Vv(e).filter((t) => !t.isOrigin);
}
a(pP, "getDestinationStops");
function yP(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const s of Ke(e)) {
    const l = yh(s.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const s of t) {
    if (!s || s.id === e.id) continue;
    Ke(s).some((c) => {
      const u = yh(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(s.id, s);
  }
  return Array.from(o.values());
}
a(yP, "getAdjacentScenes");
function yh(e, t, n, i) {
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
a(yh, "resolveScene");
function bP(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(bP, "getSceneRegions");
function vP(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(vP, "getRegionBehaviors");
function TP(e) {
  if (!e || e.type && e.type !== Ts) return null;
  const t = e.system ?? e;
  return xr(t.elevatorId) ? t : null;
}
a(TP, "getElevatorStopSystem");
function SP(e, t) {
  return xr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
a(SP, "getStopLabel");
function xr(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(xr, "normalizeString$1");
function EP(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
a(EP, "normalizeOrder");
function CP(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
a(CP, "sameRegion");
function wP(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
a(wP, "compareStops");
async function LP({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = jd(),
  chooseStop: o,
  teleportToken: s,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var C, L, k, N;
  const f = kP(e, t), h = AP(e), m = Ql(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (C = t == null ? void 0 : t.data) == null ? void 0 : C.token, y = t == null ? void 0 : t.user, v = Vv({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((x) => x.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: Ql(h.elevatorName),
    stopLabel: Ql(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = pP({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (k = c.warn) == null || k.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const T = b.filter(
    (x) => l(g, x.region, y)
  );
  if (T.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const x = (N = r == null ? void 0 : r.getAnimation) == null ? void 0 : N.call(r, g.object.animationName);
    x && await x.promise;
  }
  const S = OP(h.promptMode), E = IP(await o({
    token: g,
    originStop: v,
    stops: T,
    promptMode: S
  })), A = E == null ? void 0 : E.stop;
  return A ? (await s(g, A.region, y, {
    panToToken: E.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: A
  }) : { teleported: !1, reason: "cancelled" };
}
a(LP, "handleElevatorStopEvent");
function IP(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
a(IP, "normalizeChoice");
function kP(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
a(kP, "getOriginRegion");
function AP(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(AP, "getBehaviorSystem$1");
function OP(e) {
  return Object.values(Xt).includes(e) ? e : Xt.AUTO;
}
a(OP, "normalizePromptMode");
function Ql(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Ql, "normalizeString");
function MP({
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
      Nu(l) || NP(this).playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await LP({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ a((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ a((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: jd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return xv({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return dP(l);
    }
    static async _teleportToken(l, c, u, { panToToken: d = !0 } = {}) {
      await Pv(l, c, u, {
        getDestination: /* @__PURE__ */ a((f, h) => $v(f, h, {
          resolveElevation: zD
        }), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Wd(),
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
a(MP, "createElevatorStopRegionBehaviorType");
function NP(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(NP, "getBehaviorSystem");
const _P = `[${Bv}] Elevator Stop:`, Gv = D("elevator-stops"), xP = le("elevator-stops", { logger: Gv });
xP.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = MP({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: _P
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Ts]: r
    }), CONFIG.RegionBehavior.typeLabels[Ts] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[Ts] = "fa-solid fa-elevator", Gv.info("Behavior registered.", { type: qv });
  });
});
const $P = D("betterroofs-multilink"), DP = le("betterroofs-multilink", { logger: $P });
DP.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ a(function(n, ...i) {
        var s, l, c, u, d, f, h, m, g, y, v, b, T;
        const r = n(...i), o = [];
        for (const S of canvas.tiles.placeables) {
          const E = (l = (s = S.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!E || !E.includes(",") || r.has(S.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= S.document.elevation)
            continue;
          const A = E.split(",").map((L) => L.trim());
          let C = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === S.id) continue;
            const k = (y = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, N = (b = (v = L.document.flags) == null ? void 0 : v.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (k && A.includes(N)) {
              C = !0;
              break;
            }
          }
          C && (r.add(S.mesh), o.push(S));
        }
        for (const S of o)
          (T = globalThis._betterRoofsHelpers) == null || T.hideTileThroughFog(S);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let nn = null;
function PP(e) {
  var g, y, v;
  nn && nn.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, l = /* @__PURE__ */ a((b, T) => {
    var E;
    if (!T) return;
    const S = b.document ?? b;
    (E = b.release) == null || E.call(b), n(S);
  }, "onControl"), c = /* @__PURE__ */ a((b, T) => {
    T ? (r = b, zs(b, { mode: "pick" })) : r === b && (or(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ a((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ a((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(s, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (v = (y = ui.notifications) == null ? void 0 : y.info) == null || v.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    nn && (nn = null, Hooks.off(o, f), Hooks.off(s, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (or(r), r = null), i == null || i());
  }
  return a(m, "cancel"), nn = { cancel: m }, { cancel: m };
}
a(PP, "enterPickMode");
function FP() {
  return nn !== null;
}
a(FP, "isPickModeActive");
function RP() {
  nn && nn.cancel();
}
a(RP, "cancelPickMode");
const zv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: RP,
  enterPickMode: PP,
  isPickModeActive: FP
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
