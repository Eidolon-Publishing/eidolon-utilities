var df = Object.defineProperty;
var Qv = Object.getPrototypeOf;
var Zv = Reflect.get;
var ff = (e) => {
  throw TypeError(e);
};
var eS = (e, t, n) => t in e ? df(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var a = (e, t) => df(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => eS(e, typeof t != "symbol" ? t + "" : t, n), bl = (e, t, n) => t.has(e) || ff("Cannot " + n);
var p = (e, t, n) => (bl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? ff("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), I = (e, t, n, i) => (bl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (bl(e, t, "access private method"), n);
var vl = (e, t, n, i) => ({
  set _(r) {
    I(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), te = (e, t, n) => Zv(Qv(e), n, t);
const _ = "eidolon-utilities", Es = "timeTriggerActive", Zl = "timeTriggerHideWindow", ec = "timeTriggerShowPlayerWindow", xu = "timeTriggerAllowRealTime", $h = "timeTriggers", as = "timeTriggerHistory", tc = "debug", nc = "timeFormat", ic = "manageTime", rc = "secondsPerRound";
const tS = [-30, -15, -5, 5, 15, 30], Di = 1440 * 60, Cs = "playSound", Ro = 6, Fh = "eidolon-utilities";
let mf = 0;
function nS() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, Fh, "debug"));
  } catch {
    return !1;
  }
}
a(nS, "resolveDebugSetting");
function iS(e) {
  return e ?? globalThis.console;
}
a(iS, "resolveConsole");
function rS(e) {
  return !e || typeof e != "object" ? null : e;
}
a(rS, "normalizeContext");
function oS(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : nS();
}
a(oS, "resolveDebugEnabled");
function sS(e, t = null) {
  const n = [Fh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
a(sS, "formatPrefix");
function Ko(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: s = null
}) {
  const l = iS(s), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [sS(t, n), i], d = rS(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
a(Ko, "write");
function aS(e = "op") {
  return mf += 1, `${e}-${Date.now().toString(36)}-${mf.toString(36)}`;
}
a(aS, "createOperationId");
function $(e, {
  consoleRef: t = null,
  debugEnabled: n,
  operationId: i = null
} = {}) {
  function r(s, l = {}) {
    const c = s ? `${e}:${s}` : e;
    return $(c, {
      consoleRef: t,
      debugEnabled: n,
      operationId: i,
      ...l
    });
  }
  a(r, "child");
  function o(s = aS(e || "op")) {
    return $(e, {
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
      oS(n) && Ko("debug", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    info(s, l) {
      Ko("info", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    warn(s, l) {
      Ko("warn", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
    },
    error(s, l, c) {
      const u = l instanceof Error;
      Ko("error", {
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
a($, "createLogger");
const lS = $("time-triggers.setting-change-channel");
function ja({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ a((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ a((r, o) => lS.error(r, o), "onError")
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
a(ja, "createSettingChangeChannel");
function w(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
a(w, "localize$1");
function Ot(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(Ot, "escapeHtml$1");
function Fe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
a(Fe, "duplicateData");
function cS() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(cS, "generateTriggerId");
function Dh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
a(Dh, "parseTriggerTimeToSeconds");
function Ar() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
a(Ar, "getActiveScene");
function Ae(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
a(Ae, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
a(ve, "hasSceneDocument");
let hf = !1;
const Ho = $("time-triggers.settings");
function uS(e) {
  return e === "24h" ? "24h" : "12h";
}
a(uS, "normalizeTimeFormatValue");
function Rh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Ro : t;
}
a(Rh, "normalizeSecondsPerRoundValue");
const Pu = ja({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Debug change handler failed`
}), Hh = ja({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Manage time change handler failed`
}), Bh = ja({
  defaultValue: Ro,
  normalize: Rh,
  errorMessage: `${_} | Seconds-per-round change handler failed`
}), qh = ja({
  defaultValue: "12h",
  normalize: uS,
  errorMessage: `${_} | Time format change handler failed`
});
function ls(e) {
  Pu.notify(e);
}
a(ls, "notifyDebugChange");
function Sl(e) {
  Hh.notify(e);
}
a(Sl, "notifyManageTimeChange");
function Tl(e) {
  Bh.notify(e);
}
a(Tl, "notifySecondsPerRoundChange");
function El(e) {
  qh.notify(e);
}
a(El, "notifyTimeFormatChange");
function dS() {
  var t;
  if (hf) return;
  if (hf = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Ho.warn("game.settings.register is unavailable. Module settings could not be registered.");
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
    onChange: e ? void 0 : ls
  }), e && game.settings.registerChange(_, tc, ls), ls($u()), game.settings.register(_, ic, {
    name: w("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: w(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Sl
  }), e && game.settings.registerChange(_, ic, Sl), Sl(mS()), game.settings.register(_, rc, {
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
    default: Ro,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : Tl
  }), e && game.settings.registerChange(
    _,
    rc,
    Tl
  ), Tl(hS()), game.settings.register(_, nc, {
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
  }), e && game.settings.registerChange(_, nc, El), El(gr());
}
a(dS, "registerTimeTriggerSettings");
function $u() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, tc);
  } catch (t) {
    Ho.error("Failed to read debug setting.", t);
  }
  return !1;
}
a($u, "getDebugSetting");
function fS() {
  return ls($u()), Pu.value;
}
a(fS, "refreshDebugSettingCache");
function mS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, ic);
  } catch (t) {
    Ho.error("Failed to read manage time setting.", t);
  }
  return !1;
}
a(mS, "getManageTimeSetting");
function gr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(_, nc) === "24h" ? "24h" : "12h";
  } catch (t) {
    Ho.error("Failed to read time format setting.", t);
  }
  return "12h";
}
a(gr, "getTimeFormatSetting");
function hS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(_, rc);
      return Rh(t);
    }
  } catch (t) {
    Ho.error("Failed to read seconds-per-round setting.", t);
  }
  return Ro;
}
a(hS, "getSecondsPerRoundSetting");
function gS(e) {
  return Pu.subscribe(e);
}
a(gS, "onDebugSettingChange");
function Uh(e) {
  return Hh.subscribe(e);
}
a(Uh, "onManageTimeSettingChange");
function Fu(e) {
  return qh.subscribe(e);
}
a(Fu, "onTimeFormatSettingChange");
function pS(e) {
  return Bh.subscribe(e);
}
a(pS, "onSecondsPerRoundSettingChange");
let Bo = !1, oc = !1;
const Du = $("time-triggers", { debugEnabled: /* @__PURE__ */ a(() => Bo, "debugEnabled") });
function sc(e) {
  Bo = !!e;
}
a(sc, "updateDebugState");
function jh() {
  oc || (oc = !0, sc($u()), gS((e) => {
    sc(e), Du.info(`Debug ${Bo ? "enabled" : "disabled"}.`);
  }));
}
a(jh, "ensureInitialized");
function Ru() {
  return oc || jh(), Bo;
}
a(Ru, "shouldLog");
function yS() {
  jh();
}
a(yS, "initializeDebug");
function bS() {
  return sc(fS()), Bo;
}
a(bS, "syncDebugState");
function P(...e) {
  if (!Ru()) return;
  const [t = "", n = null] = e;
  Du.debug(t, n);
}
a(P, "debugLog");
function pr(...e) {
  if (!Ru()) return;
  const [t = "", n = null] = e;
  Du.debug(t, n);
}
a(pr, "debugGroup");
function yr() {
  Ru();
}
a(yr, "debugGroupEnd");
var Ch;
const { ApplicationV2: De, HandlebarsApplicationMixin: Re } = ((Ch = foundry.applications) == null ? void 0 : Ch.api) ?? {};
if (!De || !Re)
  throw new Error(
    `${_} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function Wa(e) {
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
a(Wa, "parseCanonicalTimeString");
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
function ac(e) {
  return e === Ln ? w("EIDOLON.TimeTrigger.TimePeriodAM", Ln) : w("EIDOLON.TimeTrigger.TimePeriodPM", hi);
}
a(ac, "getPeriodLabel");
function vS() {
  return [
    {
      value: Ln,
      label: ac(Ln)
    },
    {
      value: hi,
      label: ac(hi)
    }
  ];
}
a(vS, "getPeriodOptions");
function SS(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, s = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? gr();
  return Va(
    {
      hours: n,
      minutes: i,
      seconds: s
    },
    l
  );
}
a(SS, "formatTimeComponentsForDisplay");
function Wh(e, { format: t } = {}) {
  const n = Wa(e);
  if (!n) return "";
  const i = t ?? gr();
  return Va(n, i);
}
a(Wh, "formatTriggerTimeForDisplay");
function Va(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const s = n >= 12 ? hi : Ln, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = ac(s);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
a(Va, "formatTimeParts");
function Vh(e, t = gr()) {
  const n = Wa(e);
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
a(Vh, "getTimeFormValues");
function TS({ hour: e, minute: t, period: n, time: i }, r = gr()) {
  return r === "24h" ? ES({ hour: e, minute: t, time: i }) : CS({ hour: e, minute: t, period: n });
}
a(TS, "normalizeFormTimeInput");
function ES({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Wa(o);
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
a(ES, "normalize24HourFormInput");
function CS({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Ln && o !== hi)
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
  const c = s % 12, u = o === hi ? c + 12 : c;
  return {
    canonical: Mt({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
a(CS, "normalize12HourFormInput");
function Hu() {
  return gr();
}
a(Hu, "getConfiguredTimeFormat");
function wS({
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
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? SS(e, { format: n }) : null) ?? LS(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", y = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", v = tS.map((A) => ({
    minutes: A,
    label: A > 0 ? `+${A}` : `${A}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), S = u(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  ), T = u(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  return {
    formattedTime: f,
    deltas: v,
    manageTimeEnabled: !!r,
    sceneAllowsRealTime: !!o,
    realTimeButtonLabel: r ? o ? S : b : T,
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
a(wS, "buildTimeTriggerWindowContext");
function LS(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), s = i % 60;
  return Va({ hours: r, minutes: o, seconds: s }, t);
}
a(LS, "formatFallbackTime");
function Gh({ localizeFn: e = w } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = gf(t), s = gf(n), l = `${o}|${s}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
a(Gh, "getPeriodMatchData");
function IS({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, s = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? Mt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: s && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
a(IS, "getCurrentCanonicalTime");
function kS(e, { timeFormat: t, localizeFn: n = w } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Wa(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), s = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(s), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(s).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = Gh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
a(kS, "getInitialTimeEditValue");
function AS(e, { localizeFn: t = w } = {}) {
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
    return OS(r, n);
  const { amLower: o, pmLower: s, periodPattern: l } = Gh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return MS(c, { amLower: o, pmLower: s, fallbackError: n });
  const u = Dh(i);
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
a(AS, "parseEditableTime");
function OS(e, t) {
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
a(OS, "parseCanonicalEditMatch");
function MS(e, { amLower: t, pmLower: n, fallbackError: i }) {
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
a(MS, "parsePeriodEditMatch");
function gf(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
a(gf, "escapeForRegex");
async function NS({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: s = null,
  localizeFn: l = w,
  logger: c = console,
  debug: u = P
} = {}) {
  var S, T, E, A;
  if (typeof n != "number" || !Number.isFinite(n))
    return (S = o == null ? void 0 : o.error) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Di)
    return (T = o == null ? void 0 : o.error) == null || T.call(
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
    const C = s ?? Hu(), L = Va(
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
a(NS, "applyTargetTimeSeconds");
function _S(e, { debug: t = P } = {}) {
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
a(_S, "readSceneRealTimeFlag");
async function xS({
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
a(xS, "toggleSceneRealTime");
function PS({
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
    var S, T, E;
    return (E = (T = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : T.advance) == null ? void 0 : E.call(T, b);
  }, "advanceWorldTime"),
  getTimeFormat: s = Hu,
  render: l = /* @__PURE__ */ a(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ a(() => !1, "isRendered"),
  notifications: u = ((v) => (v = globalThis.ui) == null ? void 0 : v.notifications)(),
  logger: d = console,
  debug: f = P,
  localizeFn: h = w,
  readSceneRealTime: m = _S,
  toggleRealTime: g = xS,
  applyTargetSeconds: y = NS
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
  function T() {
    l({ force: !0 });
  }
  a(T, "requestRender");
  function E() {
    const A = IS({
      worldTime: i(),
      components: r()
    });
    return kS(A, {
      timeFormat: s(),
      localizeFn: h
    });
  }
  return a(E, "getInitialEditValue"), {
    getSnapshot: S,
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
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = E(), T(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, T();
    },
    async commitTimeInput(A) {
      var k;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const C = typeof A == "string" ? A.trim() : "";
      if (!C)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, T(), b.commitTimeInProgress = !1, !0;
      const L = AS(C, { localizeFn: h });
      if (L.error)
        return (k = u == null ? void 0 : u.error) == null || k.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = C, T(), b.commitTimeInProgress = !1, !1;
      try {
        const N = await y({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: s()
        });
        return N ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = C, T(), N;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(A) {
      const C = !!A;
      return b.manageTimeEnabled === C ? !1 : (b.manageTimeEnabled = C, c() && T(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const A = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = A.sceneAllowsRealTime, A.shouldRender && T(), A.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = E()), T(), !0) : !1;
    }
  };
}
a(PS, "createTimeTriggerWindowController");
function $S({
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
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), FS(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", s), { deltaButtonCount: l.length };
}
a($S, "bindTimeTriggerWindowInteractions");
function FS(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
a(FS, "focusTimeInput");
const pf = $("time-triggers.window");
var qn, Un, ca, ua, Je, DS, zh, cc, da, fa, ma, ha, ga, Yh, Kh;
const Rn = class Rn extends Re(De) {
  constructor(n = {}) {
    var s;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    O(this, Je);
    O(this, qn, null);
    O(this, Un, null);
    O(this, ca, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && (P("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    O(this, ua, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    O(this, da, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          M(this, Je, cc).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), M(this, Je, zh).call(this));
    }, "#onTimeInputKeydown"));
    O(this, fa, /* @__PURE__ */ a((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      M(this, Je, cc).call(this, o);
    }, "#onTimeInputBlur"));
    O(this, ma, /* @__PURE__ */ a((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    O(this, ha, /* @__PURE__ */ a(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    O(this, ga, /* @__PURE__ */ a(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.controller = PS({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ a((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ a(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), I(this, qn, Fu(p(this, ga))), I(this, Un, Uh(p(this, ma)));
  }
  async _prepareContext() {
    var r, o, s;
    const n = Hu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return wS({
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
      return (this.rendered ?? this.isRendered ?? !1) || (P("TimeTriggerWindow close request rerendering", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null
      }), this.render({ force: !0 })), this;
    P("Closing time trigger window", { sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null, force: !0 });
    const i = await super.close(n);
    return M(this, Je, Yh).call(this), M(this, Je, Kh).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = $S({
      element: r,
      showControls: this.showControls,
      onDeltaClick: p(this, ca),
      onTimeDoubleClick: p(this, ua),
      onTimeInputKeydown: p(this, da),
      onTimeInputBlur: p(this, fa),
      onRealTimeToggleClick: p(this, ha)
    });
    this.showControls && P("Binding time trigger interactions", {
      sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
qn = new WeakMap(), Un = new WeakMap(), ca = new WeakMap(), ua = new WeakMap(), Je = new WeakSet(), DS = /* @__PURE__ */ a(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), zh = /* @__PURE__ */ a(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), cc = /* @__PURE__ */ a(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), da = new WeakMap(), fa = new WeakMap(), ma = new WeakMap(), ha = new WeakMap(), ga = new WeakMap(), Yh = /* @__PURE__ */ a(function() {
  if (typeof p(this, qn) == "function")
    try {
      p(this, qn).call(this);
    } catch (n) {
      pf.error("Failed to dispose time format subscription.", n);
    }
  I(this, qn, null);
}, "#disposeTimeFormatSubscription"), Kh = /* @__PURE__ */ a(function() {
  if (typeof p(this, Un) == "function")
    try {
      p(this, Un).call(this);
    } catch (n) {
      pf.error("Failed to dispose manage time subscription.", n);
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
const ws = /* @__PURE__ */ new Map(), yf = /* @__PURE__ */ new Set(), Bu = $("time-triggers.actions");
function RS(e) {
  if (!(e != null && e.id))
    throw new Error(`${_} | Action definitions require an id.`);
  if (ws.has(e.id))
    throw new Error(`${_} | Duplicate time trigger action id: ${e.id}`);
  ws.set(e.id, {
    ...e
  }), P("Registered time trigger action", { actionId: e.id });
}
a(RS, "registerAction");
function qo(e) {
  return ws.get(e) ?? null;
}
a(qo, "getAction");
function HS(e) {
  const t = qo(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
a(HS, "getActionLabel");
function BS() {
  return Array.from(ws.values());
}
a(BS, "listActions");
async function Jh(e, t) {
  var i, r;
  const n = qo(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = w(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Bu.warn("Unknown time trigger action.", { trigger: t }), P("Encountered unknown time trigger action", {
      triggerId: (t == null ? void 0 : t.id) ?? null,
      actionId: (t == null ? void 0 : t.action) ?? null
    });
    return;
  }
  P("Executing action handler", {
    actionId: n.id,
    triggerId: (t == null ? void 0 : t.id) ?? null,
    sceneId: (e == null ? void 0 : e.id) ?? null
  }), await n.execute({ scene: e, trigger: t });
}
a(Jh, "executeTriggerAction");
function qS(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Ot, localize: w }) ?? [];
}
a(qS, "buildActionSummaryParts");
function US(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Ot, localize: w }) ?? "";
}
a(US, "buildActionFormSection");
function jS(e, t) {
  const n = qo(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
a(jS, "applyActionFormData");
function WS(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (yf.has(i)) return;
  yf.add(i);
  const r = w(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), Bu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(WS, "warnMissingTriggerData");
async function VS({ scene: e, trigger: t }) {
  var o, s, l, c, u;
  const n = (l = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : l.call(s);
  if (!n) {
    WS(e, t, "missing-audio-path");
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
a(VS, "executePlaySoundAction");
RS({
  id: Cs,
  label: /* @__PURE__ */ a(() => w("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: VS,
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
const GS = $("time-triggers.storage");
function br(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, $h);
  if (!t) return [];
  const n = Fe(t), i = Array.isArray(n) ? n : [];
  return P("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
a(br, "getTimeTriggers");
async function Xh(e, t) {
  e != null && e.setFlag && (P("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(_, $h, t));
}
a(Xh, "setTimeTriggers");
function zS(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, as);
  if (!t) return {};
  const n = Fe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, s] of Object.entries(n))
    typeof s == "number" && Number.isFinite(s) && (i[o] = s);
  return P("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
a(zS, "getTimeTriggerHistory");
async function Cl(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, _, as)) ?? {}, r = {};
  if (i && typeof i == "object")
    for (const [h, m] of Object.entries(i))
      typeof m == "number" && Number.isFinite(m) && (r[h] = m);
  const o = Object.keys(n), s = Object.keys(r);
  if (typeof ((u = foundry == null ? void 0 : foundry.utils) == null ? void 0 : u.deepEqual) == "function" ? foundry.utils.deepEqual(r, n) : JSON.stringify(r) === JSON.stringify(n)) {
    P("Skip history update because state is unchanged", {
      sceneId: (e == null ? void 0 : e.id) ?? null
    });
    return;
  }
  P("Updating time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: o,
    removedKeys: s.filter((h) => !o.includes(h))
  });
  try {
    s.length && typeof e.unsetFlag == "function" && await e.unsetFlag(_, as), o.length && await e.setFlag(_, as, n);
  } catch (h) {
    GS.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      w(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
a(Cl, "updateTimeTriggerHistory");
function YS({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = Dh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, s = KS(e), l = [], c = [];
  let u = JS(o, s, l);
  if (i <= n)
    return u = XS({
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
  const d = QS({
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
a(YS, "createTimeTriggerEvaluationPlan");
function KS(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
a(KS, "collectValidTriggerIds");
function JS(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
a(JS, "pruneDeletedTriggerHistory");
function XS({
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
a(XS, "handleWorldTimeRewind");
function QS({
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
a(QS, "collectTriggersToFire");
const bf = /* @__PURE__ */ new Set(), Qh = $("time-triggers.evaluator");
async function ZS(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    P("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    P("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(_, Es)) {
    P("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = br(e);
  if (!o.length) {
    P("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const s = zS(e);
  pr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = YS({
      triggers: o,
      history: s,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (tT(u.diagnostics), nT(e, u.invalidTriggers), u.mode === "rewind") {
      P("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && (P("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await Cl(e, u.history));
      return;
    }
    if (P("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await Cl(e, u.history), P("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await eT({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), P("Persisting trigger history updates", { sceneId: e.id }), await Cl(e, u.history);
  } finally {
    yr();
  }
}
a(ZS, "evaluateSceneTimeTriggers");
async function eT({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, s;
  for (const l of t)
    try {
      P("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await Jh(e, l.trigger);
    } catch (c) {
      Qh.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || s.call(
        o,
        w(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), P("Trigger execution failed", {
        triggerId: l.trigger.id,
        message: (c == null ? void 0 : c.message) ?? String(c)
      });
    } finally {
      n[l.trigger.id] = l.absoluteTime, P("Recorded trigger execution", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      });
    }
}
a(eT, "executeQueuedTimeTriggers");
function tT(e) {
  for (const t of e ?? [])
    t.type === "history-pruned" ? P("Pruned deleted trigger history", { triggerId: t.triggerId }) : t.type === "rewind-history-cleared" ? P("Clearing trigger history due to rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-preserved" ? P("Preserving trigger history after rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-missing" ? P("No history stored for rewind-enabled trigger", {
      triggerId: t.triggerId
    }) : t.type === "invalid-trigger-time" ? P("Skipping trigger with invalid time", {
      triggerId: t.triggerId,
      time: t.time
    }) : t.type === "already-fired" && P("Skipping trigger because it already fired within window", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      absoluteTime: t.absoluteTime
    });
}
a(tT, "logEvaluationPlanDiagnostics");
function nT(e, t) {
  for (const n of t ?? [])
    iT(e, n);
}
a(nT, "warnInvalidTriggerTimes");
function iT(e, t) {
  var r, o, s;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (bf.has(n)) return;
  bf.add(n);
  const i = w(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || s.call(o, i), Qh.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(iT, "warnInvalidTriggerTime");
const rT = $("time-triggers.manager");
var ge, _e, jn, pa, Zh;
const zd = class zd {
  constructor({ windowFactory: t } = {}) {
    O(this, pa);
    O(this, ge, null);
    O(this, _e, null);
    O(this, jn);
    const n = vi(lc);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? I(this, jn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : I(this, jn, t) : I(this, jn, /* @__PURE__ */ a((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    P("TimeTriggerManager#onReady", { worldTime: t }), t !== null && I(this, _e, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? Ar();
    P("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = Ar();
    P("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    P("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!p(this, ge)
    }), p(this, ge) && p(this, ge).render();
    const i = Ar(), r = M(this, pa, Zh).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(_, Es), r = !!t.getFlag(_, Zl), o = !!t.getFlag(_, ec);
    if (P("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, ge) && (P("Closing time trigger window", { reason: "not-visible" }), p(this, ge).close({ force: !0 }), I(this, ge, null));
      return;
    }
    const l = !!n;
    if (p(this, ge) && ((u = p(this, ge).scene) == null ? void 0 : u.id) === t.id) {
      P("Refreshing existing time trigger window", { sceneId: t.id }), p(this, ge).showControls = l, p(this, ge).render();
      return;
    }
    p(this, ge) && (P("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, ge).scene) == null ? void 0 : d.id) ?? null
    }), p(this, ge).close({ force: !0 })), I(this, ge, p(this, jn).call(this, t, { showControls: l })), P("Rendering new time trigger window", { sceneId: t.id }), p(this, ge).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? Ar();
    if (!r) {
      P("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && I(this, _e, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, l = s !== null ? s : typeof p(this, _e) == "number" && Number.isFinite(p(this, _e)) ? p(this, _e) : o;
    pr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await ZS(r, l, o);
    } catch (u) {
      rT.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), P("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      I(this, _e, o), yr();
    }
  }
};
ge = new WeakMap(), _e = new WeakMap(), jn = new WeakMap(), pa = new WeakSet(), Zh = /* @__PURE__ */ a(function(t, n) {
  return typeof p(this, _e) == "number" && Number.isFinite(p(this, _e)) ? (P("Resolved previous world time from cache", {
    previousWorldTime: p(this, _e)
  }), p(this, _e)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (P("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), a(zd, "TimeTriggerManager");
let uc = zd;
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
function dc(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
a(dc, "isCombatDocumentActive");
function vf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
a(vf, "hasCombatStarted");
function Sf(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (dc(r, e) && vf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && dc(n, e) && vf(n));
}
a(Sf, "isCombatRunning");
function oT(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
a(oT, "hydrateRoundTracking");
function sT({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, s = n.get(e.id), l = s ? Math.max(s, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
a(sT, "resolveCombatRoundChange");
function eg() {
  const e = Ar();
  return ve(e) ? e : null;
}
a(eg, "getActiveSceneDocument");
function aT(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(_, xu);
  } catch (t) {
    return P("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
a(aT, "isSceneRealTimeAllowed");
function lT(e) {
  const t = ve(e) ? e : eg();
  return {
    scene: t,
    allows: aT(t)
  };
}
a(lT, "resolveSceneAutomationState");
var qt, Wn, yt, Wi, Vn, V, ya, tg;
const Yd = class Yd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ a(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: s = cT,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ a(() => {
      var S, T;
      const b = (T = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : T.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ a(() => {
      var b, S;
      return ((S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((y) => (y = globalThis.setInterval) == null ? void 0 : y.bind(globalThis))(),
    clearIntervalFn: f = ((v) => (v = globalThis.clearInterval) == null ? void 0 : v.bind(globalThis))(),
    debug: h = P,
    logger: m = console,
    moduleId: g = _
  }) {
    O(this, ya);
    O(this, qt, null);
    O(this, Wn, null);
    O(this, yt, 0);
    O(this, Wi, null);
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
    !Number.isFinite(n) || n <= 0 || (I(this, yt, p(this, yt) + n), !p(this, Wi) && I(this, Wi, M(this, ya, tg).call(this)));
  }
};
qt = new WeakMap(), Wn = new WeakMap(), yt = new WeakMap(), Wi = new WeakMap(), Vn = new WeakMap(), V = new WeakMap(), ya = new WeakSet(), tg = /* @__PURE__ */ a(async function() {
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
  I(this, Wi, null);
}, "#flushQueue"), a(Yd, "RealTimeAdvanceController");
let fc = Yd;
function cT() {
  var e;
  try {
    if (typeof ((e = globalThis.performance) == null ? void 0 : e.now) == "function")
      return globalThis.performance.now();
  } catch (t) {
    P("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: (t == null ? void 0 : t.message) ?? String(t)
    });
  }
  return Date.now();
}
a(cT, "defaultTimestamp");
var Ut, io, bt, ba, va, ro, oo, rn, Gn, fe, hc, pt, Sa, Ta, Ea, Ca, wa, La, cs, Ia, ka;
const Kd = class Kd {
  constructor() {
    O(this, fe);
    O(this, Ut, !1);
    O(this, io, Ro);
    O(this, bt, /* @__PURE__ */ new Map());
    O(this, ba, null);
    O(this, va, null);
    O(this, ro, !1);
    O(this, oo, !1);
    O(this, rn, !1);
    O(this, Gn, null);
    O(this, Sa, /* @__PURE__ */ a((t, n = {}) => {
      P("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), M(this, fe, pt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    O(this, Ta, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).set(t.id, Math.max(t.round ?? 0, 1)), P("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, fe, pt).call(this));
    }, "#handleCombatStart"));
    O(this, Ea, /* @__PURE__ */ a((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = sT({
        combat: t,
        round: n,
        processedRounds: p(this, bt),
        secondsPerRound: p(this, io)
      });
      P("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: p(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && p(this, Ut) && p(this, rn) && !(game != null && game.paused) && Jo() && dc(t) && o > 0 && (P("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), p(this, Gn).queue(o)), p(this, bt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, Ca, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), P("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatEnd"));
    O(this, wa, /* @__PURE__ */ a((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), P("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatDelete"));
    O(this, La, /* @__PURE__ */ a((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, bt).set(t.id, i), P("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && M(this, fe, pt).call(this);
      }
    }, "#handleCombatUpdate"));
    O(this, Ia, /* @__PURE__ */ a((t) => {
      M(this, fe, cs).call(this, t == null ? void 0 : t.scene), M(this, fe, pt).call(this);
    }, "#handleCanvasReady"));
    O(this, ka, /* @__PURE__ */ a((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = eg();
      if (!n || n.id !== t.id) return;
      M(this, fe, cs).call(this, t) && M(this, fe, pt).call(this);
    }, "#handleSceneUpdate"));
    I(this, Gn, new fc({
      isEnabled: /* @__PURE__ */ a(() => p(this, Ut), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ a(() => p(this, rn), "isSceneAllowed"),
      canControlTime: Jo,
      isCombatRunning: Sf
    }));
  }
  registerHooks() {
    p(this, ro) || (I(this, ro, !0), Hooks.on("pauseGame", p(this, Sa)), Hooks.on("combatStart", p(this, Ta)), Hooks.on("combatRound", p(this, Ea)), Hooks.on("combatEnd", p(this, Ca)), Hooks.on("deleteCombat", p(this, wa)), Hooks.on("updateCombat", p(this, La)), Hooks.on("canvasReady", p(this, Ia)), Hooks.on("updateScene", p(this, ka)));
  }
  initialize() {
    p(this, oo) || (I(this, oo, !0), I(this, ba, Uh((t) => {
      const n = !!t, i = n !== p(this, Ut);
      I(this, Ut, n), P("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, fe, hc).call(this), M(this, fe, pt).call(this);
    })), I(this, va, pS((t) => {
      I(this, io, t), P("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, fe, hc).call(this), M(this, fe, cs).call(this), M(this, fe, pt).call(this));
  }
};
Ut = new WeakMap(), io = new WeakMap(), bt = new WeakMap(), ba = new WeakMap(), va = new WeakMap(), ro = new WeakMap(), oo = new WeakMap(), rn = new WeakMap(), Gn = new WeakMap(), fe = new WeakSet(), hc = /* @__PURE__ */ a(function() {
  oT(p(this, bt));
}, "#hydrateRoundTracking"), pt = /* @__PURE__ */ a(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, Ut), r = p(this, rn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Jo(),
    combatRunning: Sf(),
    overrideApplied: typeof t == "boolean"
  };
  if (P("GameTimeAutomation | Sync running state", s), !o || !Jo()) {
    p(this, Gn).stop();
    return;
  }
  p(this, Gn).start();
}, "#syncRunningState"), Sa = new WeakMap(), Ta = new WeakMap(), Ea = new WeakMap(), Ca = new WeakMap(), wa = new WeakMap(), La = new WeakMap(), cs = /* @__PURE__ */ a(function(t) {
  const { scene: n, allows: i } = lT(t), r = p(this, rn);
  return I(this, rn, i), r !== i ? (P("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Ia = new WeakMap(), ka = new WeakMap(), a(Kd, "GameTimeAutomation");
let mc = Kd;
function uT({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ a(() => "", "buildActionSection"),
  getTimeValues: i = Vh,
  getPeriods: r = vS,
  localizeFn: o = w
} = {}) {
  const s = e ?? { action: Cs, data: {} }, l = s.action ?? Cs, c = i(s.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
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
    actions: dT(t, l),
    actionSections: fT(t, s, l, n),
    allowReplayOnRewind: !!s.allowReplayOnRewind,
    labels: mT(o)
  };
}
a(uT, "buildTriggerFormContext");
function dT(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
a(dT, "buildActionOptions");
function fT(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, s = i(o);
    return s ? {
      id: r.id,
      visible: r.id === n,
      content: s
    } : null;
  }).filter(Boolean);
}
a(fT, "buildActionSections");
function mT(e) {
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
a(mT, "buildTriggerFormLabels");
async function hT({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = br,
  setTriggers: s = Xh,
  generateId: l = cS,
  applyActionData: c = /* @__PURE__ */ a(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = w,
  logger: f = console,
  debug: h = P
} = {}) {
  var v;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? Cs,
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
a(hT, "persistTriggerFormData");
function gT({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = Vh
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
    period: pT(h, n, r)
  };
}
a(gT, "resolveRestoredTimeInputs");
function pT(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
a(pT, "resolvePeriodValue");
function yT(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = ST(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: ET(t)
  };
}
a(yT, "captureTriggerFormState");
function bT(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  CT(e, i), wT(e, r, { syncTimeInputValue: n });
}
a(bT, "restoreTriggerFormState");
function vT(e, { debug: t = /* @__PURE__ */ a(() => {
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
    const { canonical: m, error: g } = TS(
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
a(vT, "setupTriggerTimeInput");
function ST(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || TT(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
a(ST, "captureControlState");
function TT(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
a(TT, "isTimeControl");
function ET(e) {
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
a(ET, "captureTimeState");
function CT(e, t) {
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
a(CT, "restoreFieldValues");
function wT(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), s = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = gT({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), s instanceof HTMLInputElement && (s.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
a(wT, "restoreTimeInputs");
function LT({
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
    }), Tf(l.value, c));
  }), Tf(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((s) => {
    s.addEventListener("click", (l) => {
      IT(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
a(LT, "bindTriggerActionControls");
function Tf(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
a(Tf, "updateTriggerActionSections");
function IT(e, {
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
a(IT, "onTriggerFilePickerClick");
const kT = $("time-triggers.trigger-form");
var wh, on, jt, zn, Wt, Aa, Nt, ng, ig, Oa, rg, og;
const Ft = class Ft extends Re(De) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, Nt);
    O(this, on, null);
    O(this, jt, null);
    O(this, zn, null);
    O(this, Wt, null);
    O(this, Aa, /* @__PURE__ */ a(() => {
      (this.rendered ?? this.isRendered ?? !1) && (I(this, Wt, yT(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, Oa, /* @__PURE__ */ a(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (P("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Nt, rg).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, I(this, zn, Fu(p(this, Aa)));
  }
  async _prepareContext() {
    var n, i;
    pr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return uT({
        trigger: this.trigger,
        actions: BS(),
        buildActionSection: US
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
    P("Trigger form rendered", {
      sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
      triggerId: ((c = this.trigger) == null ? void 0 : c.id) ?? null
    });
    const o = Array.from(((u = document == null ? void 0 : document.body) == null ? void 0 : u.classList) ?? []).find(
      (h) => h.startsWith("theme-")
    );
    o && r.classList.add(o);
    const s = r.querySelector("form");
    s && (M(this, Nt, ig).call(this, s), M(this, Nt, ng).call(this, s), s.addEventListener("submit", p(this, Oa)), LT({
      form: s,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: P
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, on)) == null || i.call(this), I(this, on, null), I(this, jt, null), I(this, Wt, null), typeof p(this, zn) == "function")
      try {
        p(this, zn).call(this);
      } catch (r) {
        kT.error("Failed to dispose trigger form time format subscription.", r);
      }
    return I(this, zn, null), super.close(n);
  }
};
on = new WeakMap(), jt = new WeakMap(), zn = new WeakMap(), Wt = new WeakMap(), Aa = new WeakMap(), Nt = new WeakSet(), ng = /* @__PURE__ */ a(function(n) {
  if (!p(this, Wt)) return;
  if (!(n instanceof HTMLFormElement)) {
    I(this, Wt, null);
    return;
  }
  const i = p(this, Wt);
  I(this, Wt, null), bT(n, i, {
    syncTimeInputValue: p(this, jt)
  });
}, "#restorePendingFormState"), ig = /* @__PURE__ */ a(function(n) {
  var r, o, s;
  (r = p(this, on)) == null || r.call(this), I(this, on, null), I(this, jt, null);
  const i = vT(n, {
    debug: P,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
  });
  I(this, on, i.cleanup), I(this, jt, i.sync);
}, "#setupTimeInput"), Oa = new WeakMap(), rg = /* @__PURE__ */ a(async function(n) {
  var o, s, l, c, u;
  if (typeof p(this, jt) == "function" && p(this, jt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), P("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((l = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : l.checked) ?? !1, P("Processing trigger form submission", {
    sceneId: ((c = this.scene) == null ? void 0 : c.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await M(this, Nt, og).call(this, r), await this.close();
}, "#handleSubmit"), og = /* @__PURE__ */ a(async function(n) {
  await hT({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: jS
  });
}, "#persistTrigger"), a(Ft, "TriggerFormApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${_}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((wh = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : wh.classes) ?? [], "standard-form", "themed"])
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
)), U(Ft, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger-form.html`
  }
});
let gc = Ft;
function AT({
  scene: e,
  triggers: t = [],
  formatTime: n = Wh,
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
      active: `flags.${_}.${Es}`,
      hideWindow: `flags.${_}.${Zl}`,
      showPlayerWindow: `flags.${_}.${ec}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, _, Es)),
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
a(AT, "buildTimeTriggerSceneTabContext");
async function OT({
  scene: e,
  index: t,
  getTriggers: n = br,
  setTriggers: i = Xh,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = w,
  logger: s = console,
  debug: l = P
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
a(OT, "deleteSceneTimeTrigger");
async function MT({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = br,
  executeAction: r = /* @__PURE__ */ a(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: s = w,
  logger: l = console,
  debug: c = P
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
a(MT, "fireSceneTimeTrigger");
function he(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
a(he, "asHTMLElement");
function Ga(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
a(Ga, "isAppV2");
function qu(e, t, n, i = {}) {
  if (Ga(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((s) => s._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      NT(e, t);
    }
  }
}
a(qu, "setActiveTab");
function NT(e, t) {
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
a(NT, "_manualTabActivation");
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
function sg(e) {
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
a(sg, "readFormData");
const Ef = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function _T({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ a(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Ga({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const s = o[Ef] ?? /* @__PURE__ */ new Set();
  if (s.has(e)) return;
  s.add(e), o[Ef] = s;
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
a(_T, "patchV13SceneConfigTabs");
function ag(e, t, { tabIcon: n, v2: i }) {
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
a(ag, "setSceneConfigButtonContent");
function lg(e, t, n) {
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
a(lg, "invokeSceneConfigTabCleanup");
function cg({ tab: e, tabButton: t }) {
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
a(cg, "createSceneConfigTabVisibilityController");
function ug({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: s
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  lg(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: s.ensureTabVisible,
    scheduleEnsureTabVisible: s.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && xT(e, r, f), c == null || c(d);
}
a(ug, "renderSceneConfigTabContent");
function xT(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
a(xT, "registerSceneConfigTabCleanup");
function dg(e) {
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
a(dg, "findFooterElement");
function PT(e, t) {
  var l, c, u, d, f, h, m, g, y, v, b, S, T, E, A;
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
  ].find((C) => C instanceof HTMLElement), s = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((v = (y = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : y.dataset) == null ? void 0 : v.group) ?? ((T = (S = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : S.dataset) == null ? void 0 : T.group) ?? ((A = (E = e._tabs) == null ? void 0 : E[0]) == null ? void 0 : A._group) ?? null;
  return { nav: i, body: o, groupName: s };
}
a(PT, "resolveSceneConfigV1Mount");
function $T({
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
  return ag(d, s, {
    tabIcon: r,
    v2: u
  }), d;
}
a($T, "ensureSceneConfigV1Button");
function FT({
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
    const u = dg(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), s("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
a(FT, "ensureSceneConfigV1Panel");
function DT({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
a(DT, "syncSceneConfigV1InitialState");
function RT({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, qu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const s = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(s) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(s, "true"));
}
a(RT, "bindSceneConfigV1TabActivation");
function HT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Ga(e) ? BT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : fg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
a(HT, "renderSceneConfigTab");
function fg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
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
  } = r, m = PT(e, t), { nav: g, body: y, groupName: v } = m;
  if (!g || !y) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!y
    });
    return;
  }
  const b = $T({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: s,
    groupName: v,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Ga(e)
  }), { tab: S, isNewTab: T } = FT({
    app: e,
    body: y,
    scene: n,
    tabId: o,
    groupName: v,
    onTabCreate: d,
    log: h
  });
  DT({ app: e, nav: g, body: y, tabId: o, tabButton: b, tab: S });
  const E = cg({ tab: S, tabButton: b });
  RT({ app: e, nav: g, tabId: o, tabButton: b, groupName: v, visibility: E }), ug({
    app: e,
    scene: n,
    tab: S,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: E
  }), T && ((A = e.setPosition) == null || A.call(e, { height: "auto" }));
}
a(fg, "renderSceneConfigTabV1");
function BT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: s, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), fg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  ag(d, s({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = cg({ tab: u, tabButton: d });
  ug({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
a(BT, "renderSceneConfigTabV2");
function Uu(e = {}) {
  const t = qT(e), {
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
    var T, E;
    const S = s(v);
    if (!l(v, S)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((T = v == null ? void 0 : v.constructor) == null ? void 0 : T.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (S == null ? void 0 : S.id) ?? null,
      constructor: ((E = v == null ? void 0 : v.constructor) == null ? void 0 : E.name) ?? null
    });
    try {
      const A = he(b) ?? he(v.element);
      if (!A) {
        u("Missing root element", { tabId: n });
        return;
      }
      HT({ app: v, root: A, scene: S, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  a(h, "handleRender");
  function m(v) {
    lg(v, c, u);
  }
  a(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      _T({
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
function qT(e = {}) {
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
    ...UT({ logger: d, debugNamespace: s })
  };
}
a(qT, "normalizeSceneConfigTabOptions");
function UT({ logger: e, debugNamespace: t }) {
  const n = $(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
a(UT, "normalizeSceneConfigLogger");
const jT = vi(gc), WT = `modules/${_}/templates/time-trigger-scene-tab.html`, Ls = $("time-triggers.scene-config-tab"), VT = Uu({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: Ae,
  isApplicable: KT,
  renderContent: /* @__PURE__ */ a(({ app: e, scene: t, tab: n }) => zT(e, n, t), "renderContent"),
  logger: {
    log: P,
    group: pr,
    groupEnd: yr
  }
});
function GT() {
  return P("Registering SceneConfig render hook"), VT.register();
}
a(GT, "registerSceneConfigHook");
function zT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  Is(e, t, i);
  const r = Fu(() => {
    Is(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        Ls.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
a(zT, "renderTimeTriggerTab");
async function Is(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  pr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = w(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, P("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const s = br(i);
    P("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: s.length
    });
    const l = w(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = AT({
      scene: i,
      triggers: s,
      formatTime: Wh,
      getActionLabel: HS,
      buildActionSummaryParts: qS
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      Ls.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(WT, c);
    } catch (f) {
      Ls.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, YT(e, t, i);
  } finally {
    yr();
  }
}
a(Is, "renderTimeTriggersTabContent");
function YT(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    P("Add trigger button clicked", { sceneId: i.id }), Cf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const c = br(i)[s];
      c && (P("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: s }), Cf(e, { trigger: c, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const s = Number(o.dataset.index);
      (await OT({ scene: i, index: s })).changed && await Is(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const s = Number(o.dataset.index);
      await MT({
        scene: i,
        index: s,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: Jh
      });
    });
  });
}
a(YT, "bindTimeTriggerTabEvents");
function Cf(e, t = {}) {
  var s;
  const n = t.scene ?? null, i = n && ve(n) ? n : Ae(e);
  if (!ve(i)) {
    Ls.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  P("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((s = t.trigger) == null ? void 0 : s.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), jT({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ a(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && Is(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
a(Cf, "openTriggerForm");
function KT(e, t) {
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
a(KT, "isRecognizedSceneConfig");
const Xo = new uc(), wf = new mc(), JT = le("time-triggers", {
  logger: { debug: P }
});
function XT() {
  return JT.run(() => {
    P("Registering time trigger hooks"), Hooks.once("init", () => {
      dS(), yS(), P("Time trigger settings registered during init");
    }), GT(), P("Scene config hook registered"), wf.registerHooks(), P("Time automation hooks registered"), Hooks.once("ready", () => {
      bS(), P("Ready hook fired"), Xo.onReady(), wf.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      P("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), Xo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      P("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), Xo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      P("updateWorldTime hook received", { worldTime: e, diff: t }), Xo.onUpdateWorldTime(e, t);
    });
  });
}
a(XT, "registerTimeTriggerHooks");
XT();
const Ye = _, mg = "criteria", ks = "state", QT = "criteriaVersion", ZT = 1, hg = "enableCriteriaSurfaces";
let Lf = !1;
const gg = $("scene-criteria.settings");
function eE() {
  var e;
  if (!Lf) {
    if (Lf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      gg.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(Ye, hg, {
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
        tE();
      }, "onChange")
    });
  }
}
a(eE, "registerSceneCriteriaSettings");
function Uo() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Ye, hg);
  } catch (t) {
    gg.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
a(Uo, "getCriteriaSurfacesEnabled");
function tE() {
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
a(tE, "promptReloadForCriteriaSurfaces");
const As = "Standard", nE = $("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ye, mg);
  return t ? pg(t) : [];
}
a(Oe, "getSceneCriteria");
async function za(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = pg(t), r = Ya(
    Fe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, Ye, ks)) ?? {}),
    i
  );
  await e.update({
    [`flags.${Ye}.${mg}`]: i,
    [`flags.${Ye}.${QT}`]: ZT,
    [`flags.${Ye}.${ks}`]: r
  }, n);
}
a(za, "setSceneCriteria");
function jo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Fe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Ye, ks)) ?? {});
  return Ya(i, n);
}
a(jo, "getSceneCriteriaState");
async function iE(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = Ya(t, i);
  await e.setFlag(Ye, ks, r);
}
a(iE, "setSceneCriteriaState");
function ju(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = bg(yc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: vg(),
    key: n,
    label: t,
    values: [As],
    default: As,
    order: 0
  };
}
a(ju, "createSceneCriterion");
function pg(e) {
  const t = Array.isArray(e) ? Fe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Wu(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
a(pg, "sanitizeCriteria$1");
function Wu(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : vg(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? yc(e.key) : yc(o || `criterion-${Number(t) + 1}`), l = bg(s, n), c = rE(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? As), c.includes(u) || c.unshift(u);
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
function Ya(e, t = []) {
  const n = e && typeof e == "object" ? Fe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
a(Ya, "sanitizeSceneCriteriaState");
function yg(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
a(yg, "getSceneCriteriaCategories");
function rE(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(As), n;
}
a(rE, "sanitizeCriterionValues");
function yc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(yc, "slugifyCriterionKey$1");
function bg(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
a(bg, "ensureUniqueCriterionKey");
function vg() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
a(vg, "generateCriterionId");
function Sg(e) {
  var t, n;
  nE.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    w(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
a(Sg, "notifyPersistError");
function oE(e) {
  const t = Wu(e, 0, /* @__PURE__ */ new Set()) ?? ju(w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
a(oE, "createCategoryEditorState");
function sE({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: cE(t),
    keyIsCustom: n
  };
}
a(sE, "buildCategoryEditorContext");
function aE(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = Tg(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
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
a(aE, "readCategoryEditorStateFromForm");
function Tg(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
a(Tg, "readCriterionValuesFromForm");
function Or(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(Or, "slugifyCriterionKey");
function lE(e) {
  return (e == null ? void 0 : e.key) !== Or(e == null ? void 0 : e.label);
}
a(lE, "isCustomCriterionKey");
function cE(e) {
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
a(cE, "buildCategoryEditorLabels");
function uE(e, {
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
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), bc(e, t), Os(e);
}
a(uE, "bindCategoryEditorForm");
function dE(e, { onRemoveValue: t, onValuesChanged: n }) {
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
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), Os(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
a(dE, "appendCriterionValueRow");
function fE(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = w(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
a(fE, "ensureCriterionValueEmptyState");
function bc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
a(bc, "syncAutoKeyButton");
function Os(e) {
  var s, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (s = t.value) == null ? void 0 : s.trim) == null ? void 0 : l.call(s)) ?? "", i = Tg(e), r = t.dataset.emptyLabel || w("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
a(Os, "syncDefaultOptions");
var Lh, Ee, tt, mr, Eg, Ma, Na, _a, xa, Pa, so, $a, ao, Cg;
const Dt = class Dt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: s, ...l } = n ?? {};
    super(l);
    O(this, mr);
    O(this, Ee, null);
    O(this, tt, !1);
    O(this, Ma, /* @__PURE__ */ a(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = aE(i, p(this, Ee));
      r && (I(this, Ee, r), await M(this, mr, Cg).call(this), this.close());
    }, "#onSubmit"));
    O(this, Na, /* @__PURE__ */ a((n) => {
      var s;
      if (p(this, tt)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((s = this.element) == null ? void 0 : s.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Or(i.value));
    }, "#onLabelInput"));
    O(this, _a, /* @__PURE__ */ a((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), s = Or(o instanceof HTMLInputElement ? o.value : ""), l = Or(i.value);
      I(this, tt, l !== s), i.value = l, bc(r, p(this, tt));
    }, "#onKeyInput"));
    O(this, xa, /* @__PURE__ */ a((n) => {
      var s, l;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Or(r instanceof HTMLInputElement ? r.value : ""), I(this, tt, !1), bc(i, p(this, tt)));
    }, "#onResetAutoKey"));
    O(this, Pa, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && dE(i, {
        onRemoveValue: p(this, so),
        onValuesChanged: p(this, ao)
      });
    }, "#onAddValue"));
    O(this, so, /* @__PURE__ */ a((n) => {
      var r, o, s, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (fE(i), Os(i));
    }, "#onRemoveValue"));
    O(this, $a, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, ao, /* @__PURE__ */ a((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && Os(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, I(this, Ee, M(this, mr, Eg).call(this)), I(this, tt, lE(p(this, Ee)));
  }
  async _prepareContext() {
    return sE({
      state: p(this, Ee),
      isNew: this.isNew,
      keyIsCustom: p(this, tt)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && uE(r, {
      keyIsCustom: p(this, tt),
      onSubmit: p(this, Ma),
      onAddValue: p(this, Pa),
      onLabelInput: p(this, Na),
      onKeyInput: p(this, _a),
      onResetAutoKey: p(this, xa),
      onRemoveValue: p(this, so),
      onValuesChanged: p(this, ao),
      onCancel: p(this, $a)
    });
  }
};
Ee = new WeakMap(), tt = new WeakMap(), mr = new WeakSet(), Eg = /* @__PURE__ */ a(function() {
  return oE(this.criterion);
}, "#initializeState"), Ma = new WeakMap(), Na = new WeakMap(), _a = new WeakMap(), xa = new WeakMap(), Pa = new WeakMap(), so = new WeakMap(), $a = new WeakMap(), ao = new WeakMap(), Cg = /* @__PURE__ */ a(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Ee).id);
  i < 0 ? (p(this, Ee).order = n.length, n.push(p(this, Ee))) : (p(this, Ee).order = n[i].order, n.splice(i, 1, p(this, Ee)));
  try {
    await za(this.scene, n), this.onSave && await this.onSave(p(this, Ee));
  } catch (r) {
    Sg(r);
  }
}, "#persist"), a(Dt, "CategoryEditorApplication"), U(Dt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Dt, Dt, "DEFAULT_OPTIONS"),
  {
    id: `${Ye}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Lh = te(Dt, Dt, "DEFAULT_OPTIONS")) == null ? void 0 : Lh.classes) ?? [], "standard-form", "themed"])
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
)), U(Dt, "PARTS", {
  content: {
    template: `modules/${Ye}/templates/scene-criteria-editor.html`
  }
});
let vc = Dt;
const mE = `modules/${Ye}/templates/scene-criteria-tab.html`, Oi = $("scene-criteria.config-tab"), Sc = {
  log: Oi.debug.bind(Oi),
  group: Oi.debug.bind(Oi),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, hE = vi(vc), gE = Uu({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => Uo(), "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => yE(e, t, n), "renderContent"),
  logger: Sc
});
function pE() {
  return gE.register();
}
a(pE, "registerSceneCriteriaConfigHook");
function yE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  Ci(e, t, i);
}
a(yE, "renderCriteriaTab");
async function Ci(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  Sc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const d = w(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const s = Oe(i).sort((d, f) => d.order - f.order), l = jo(i, s), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(mE, {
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
          valueCountLabel: vE(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, bE(e, t, i);
  } catch (s) {
    Oi.error("Failed to render criteria tab.", s, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    Sc.groupEnd();
  }
}
a(Ci, "renderCriteriaTabContent");
function bE(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    If(e, {
      scene: i,
      criterion: ju(
        w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ a(() => Ci(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === s);
      l && If(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ a(() => Ci(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (c.splice(u, 1), Ll(c), !0);
      }) && await Ci(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), Ll(c), !0;
      }) && await Ci(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await wl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), Ll(c), !0;
      }) && await Ci(e, t, i);
    });
  });
}
a(bE, "bindCriteriaTabEvents");
async function wl(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await za(e, n, { render: !1 }), !0;
  } catch (r) {
    return Sg(r), !1;
  }
}
a(wl, "mutateCriteria");
function If(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : Ae(e);
  if (!ve(i))
    return;
  hE({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
a(If, "openCriterionEditor");
function Ll(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
a(Ll, "reindexCriteriaOrder");
function vE(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      Oi.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
a(vE, "formatValueCount");
let kf = !1;
const SE = $("scene-criteria"), TE = le("scene-criteria", { logger: SE });
function EE() {
  return TE.run(() => {
    Hooks.once("init", () => {
      eE();
    }), Hooks.once("ready", () => {
      Uo() && (kf || (pE(), kf = !0));
    });
  });
}
a(EE, "registerSceneCriteriaHooks");
EE();
const X = _, wg = "criteriaEngineVersion", li = "fileIndex", ci = "tileCriteria", Vu = {
  LEGACY: 1,
  CRITERIA: 2
}, Lg = Vu.CRITERIA;
function Ig(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, wg)) ?? Vu.LEGACY;
}
a(Ig, "getSceneEngineVersion");
function CE(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const s = Af(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = Af(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
a(CE, "findBestMatch");
function Af(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
a(Af, "findExactMatch");
function wE(e, t) {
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
a(wE, "findFileIndex");
function us(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(us, "isPlainObject$2");
function Of(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
a(Of, "deepClone");
function LE(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!us(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
a(LE, "deletePath");
function kg(e, t) {
  const n = Of(e ?? {});
  if (!us(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      LE(n, i.slice(2));
      continue;
    }
    us(r) && us(n[i]) ? n[i] = kg(n[i], r) : n[i] = Of(r);
  }
  return n;
}
a(kg, "fallbackMerge");
function IE(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : kg(e, t);
}
a(IE, "defaultMerge");
function kE(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
a(kE, "criteriaMatch");
function Ag(e, t, n, i) {
  const r = i ?? IE;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (kE(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      s.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  s.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of s)
    l.delta && (o = r(o, l.delta));
  return o;
}
a(Ag, "resolveRules");
function Ka(e = null) {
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
a(Ka, "canManageCriteria");
function AE(e = null) {
  if (!Ka(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
a(AE, "requireCriteriaAccess");
const Mf = 200;
function Og(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
a(Og, "getCollectionSize");
function ut() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
a(ut, "nowMs");
function Mg(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
a(Mg, "uniqueStringKeys");
function OE(e, t = Mf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : Mf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
a(OE, "chunkArray");
function Mi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
a(Mi, "isPlainObject$1");
function Tc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!Tc(e[n], t[n])) return !1;
    return !0;
  }
  if (Mi(e) || Mi(t)) {
    if (!Mi(e) || !Mi(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!Tc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
a(Tc, "areValuesEqual");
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
function Ng(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
a(Ng, "getFilePath");
function Gu(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = sr(Ng(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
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
function Ja(e) {
  if (!e || typeof e != "object") return null;
  const t = sr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
a(Ja, "normalizeTileTarget");
function Rr(e, t) {
  const n = Ja(e);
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
a(Rr, "resolveTileTargetIndex");
function kn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
a(kn, "sanitizeCriteria");
function ME(e) {
  return Object.entries(kn(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
a(ME, "serializeCriteria");
function NE(e) {
  return Object.keys(kn(e)).length;
}
a(NE, "getCriteriaSpecificity");
function _E(e, t) {
  const n = kn(e), i = kn(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
a(_E, "areCriteriaCompatible");
function xE(e, t) {
  const n = Rr(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = Ja(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
a(xE, "getTargetIdentity");
function _g(e, t = {}) {
  var l;
  const n = Array.isArray(t.files) ? t.files : [], i = gi(e, { files: n });
  if (!((l = i == null ? void 0 : i.variants) != null && l.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: kn(c.criteria),
    specificity: NE(c.criteria),
    criteriaSignature: ME(c.criteria),
    targetIdentity: xE(c.target, n)
  })), o = [], s = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !_E(u.criteria, f.criteria)) continue;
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
a(_g, "detectTileCriteriaConflicts");
function PE(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Ja(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = In(t, i));
  }
  return n ? {
    criteria: kn(e.criteria),
    target: n
  } : null;
}
a(PE, "normalizeTileVariant");
function xg(e, t = {}) {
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
a(xg, "buildTileCriteriaFromFileIndex");
function gi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return xg(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => PE(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Ja(e.defaultTarget);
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
let Ms = /* @__PURE__ */ new WeakMap();
function $E(e, t) {
  const n = gi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const s = kn(o.criteria), l = Rr(o.target, t);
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
a($E, "compileTileMatcher");
function FE(e, t, n) {
  const i = Ms.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = $E(t, n);
  return Ms.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
a(FE, "getCompiledTileMatcher");
function DE(e, t) {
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
a(DE, "selectTileFileIndexFromCompiled");
function Nf(e = null) {
  e ? Ms.delete(e) : Ms = /* @__PURE__ */ new WeakMap();
}
a(Nf, "invalidateTileMatcherCache");
function RE({ extractKeys: e, label: t = "doc" }) {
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
    const d = Mg(u), f = r(l, c);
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
a(RE, "createDependencyIndexManager");
async function Pg(e, t, n, i) {
  const r = OE(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
a(Pg, "updateDocumentsInChunks");
const HE = $("criteria-engine.tiles");
function BE(e, t, n) {
  const i = e.getFlag(X, ci) ?? e.getFlag(X, li);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = qE(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return HE.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const s = UE(e, r, o);
  return s || (n.skipped.unchanged += 1, null);
}
a(BE, "buildTileCriteriaUpdate");
function qE(e, t, n, i) {
  const r = FE(e, t, n);
  return DE(r, i);
}
a(qE, "resolveMatchedFileIndex");
function UE(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, s = t.some((y, v) => !!(y != null && y.selected) != (v === n)), l = sr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Ng(t[n]), u = sr(c), d = !!u && u !== l;
  if (!s && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return s && (f["flags.monks-active-tiles.files"] = t.map((y, v) => ({
    ...y,
    selected: v === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
a(UE, "buildTileUpdatePayload");
const jE = 2, WE = 3e3;
function VE(e, t, n) {
  var o, s, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = KE(e, t, u._id), f = ((s = d == null ? void 0 : d.texture) == null ? void 0 : s.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(sr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
a(VE, "collectTileTextureTransitionSources");
async function GE(e) {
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
  const o = Math.min(jE, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
a(GE, "preloadTexturesThrottled");
function zE(e, t, { log: n = /* @__PURE__ */ a(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = YE(r);
    let s = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), s++;
        } catch {
        }
    s > 0 && n(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, WE);
}
a(zE, "scheduleTextureCleanup");
function YE(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const s of n) {
    const l = ((i = s.texture) == null ? void 0 : i.src) ?? ((o = (r = s._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(sr(l));
  }
  return t;
}
a(YE, "collectActiveTextureSources");
function KE(e, t, n) {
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
a(KE, "getTileDocumentById");
const JE = $("criteria-engine.tiles"), Il = /* @__PURE__ */ a((e, t = {}) => JE.debug(e, t), "log"), $g = RE({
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
function XE(e = null, t = null) {
  $g.invalidate(e ?? void 0), t ? Nf(t) : e || Nf(null);
}
a(XE, "invalidateTileCriteriaCaches");
async function Fg(e, t, n = {}) {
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
  r.total = Og(o);
  const s = $g.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = ut() - i, r;
  const l = [];
  for (const d of s) {
    const f = BE(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && Il("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = VE(t, o, l);
    if (f.length > 1) {
      const h = await GE(f);
      h > 0 && Il("Pre-loaded tile textures.", { preloaded: h, total: f.length });
    }
    r.chunks = await Pg(t, "Tile", l, n.chunkSize), r.updated = l.length, d.size > 0 && zE(t, d, { log: Il });
  }
  return r.durationMs = ut() - i, r;
}
a(Fg, "updateTiles");
const QE = $("criteria-engine.hooks-registry"), Hr = [];
function Dg(e) {
  typeof e == "function" && (Hr.includes(e) || Hr.push(e));
}
a(Dg, "registerHiddenLightProvider");
function ZE(e) {
  const t = Hr.indexOf(e);
  t >= 0 && Hr.splice(t, 1);
}
a(ZE, "unregisterHiddenLightProvider");
function eC() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Hr)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      QE.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
a(eC, "getHiddenLightIds");
const zu = /* @__PURE__ */ new Map(), Br = [];
function Mr(e) {
  e != null && e.tag && zu.set(e.tag, { ...e });
}
a(Mr, "registerTileConvention");
function tC(e) {
  zu.delete(e);
}
a(tC, "unregisterTileConvention");
function Rg() {
  return zu;
}
a(Rg, "getTileConventions");
function nC(e) {
  typeof e == "function" && (Br.includes(e) || Br.push(e));
}
a(nC, "registerIndexingHook");
function iC(e) {
  const t = Br.indexOf(e);
  t >= 0 && Br.splice(t, 1);
}
a(iC, "unregisterIndexingHook");
function rC() {
  return Br;
}
a(rC, "getIndexingHooks");
function Hg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (Mi(o) && Mi(s)) {
      const l = Hg(s, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    Tc(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
a(Hg, "buildChangedPayload");
let Ns = /* @__PURE__ */ new WeakMap();
function oC(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = Ns.get(e);
  if (r && n.every((s) => r.collectionsByType.get(s) === t.get(s)))
    return r;
  const o = lC(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return Ns.set(e, o), o;
}
a(oC, "getPlaceableDependencyIndex");
function sC(e, t, n) {
  if (!t || !e) return [];
  const i = Mg(n);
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
a(sC, "getDocsForChangedKeys");
function aC(e = null) {
  e ? Ns.delete(e) : Ns = /* @__PURE__ */ new WeakMap();
}
a(aC, "invalidatePlaceableDependencyIndex");
function lC(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        s.add(c.id);
        for (const d of cC(u))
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
a(lC, "buildPlaceableDependencyIndex");
function cC(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
a(cC, "getPresetDependencyKeys");
const ds = _, fs = "lightCriteria";
function vr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = _f((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = xf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = _f(n), o = xf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
a(vr, "sanitizeCriteriaCategories");
function Si(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
a(Si, "computeCriteriaMappingKey");
function Bg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = vr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
a(Bg, "sanitizeCurrentSelection");
function Yu() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(Yu, "generateCriteriaMappingId");
function _f(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(_f, "normalizeCategoryId");
function xf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(xf, "normalizeCategoryValue");
function qg(e, t, {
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
a(qg, "setCriteriaMappingBase");
function Ug(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: s = Yu,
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
  const h = Si(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((S) => (S == null ? void 0 : S.key) === h), y = g >= 0 ? m[g] : null, v = typeof (y == null ? void 0 : y.id) == "string" && y.id.trim() ? y.id.trim() : s(), b = o({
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
a(Ug, "upsertCriteriaMapping");
function jg(e, t, n, i, {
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
  const y = o(i);
  if (!y)
    throw new Error(u);
  const v = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = v.findIndex((N) => (N == null ? void 0 : N.id) === m);
  if (b < 0)
    throw new Error(d);
  const S = Si(g), T = v.findIndex(
    (N, x) => x !== b && (N == null ? void 0 : N.key) === S
  );
  if (T >= 0 && !r)
    throw new Error(f);
  const E = Date.now(), A = v[b], C = s({
    ...A,
    id: m,
    key: S,
    categories: g,
    config: y,
    updatedAt: E
  });
  if (!C)
    throw new Error(h);
  v[b] = C;
  let L = null;
  if (T >= 0) {
    const [N] = v.splice(T, 1);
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
a(jg, "retargetCriteriaMapping");
function Wg(e, t, {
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
a(Wg, "removeCriteriaMapping");
function Vg(e, t) {
  return {
    ...e,
    current: Bg(t)
  };
}
a(Vg, "setCurrentCriteriaSelection");
const Ku = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function di(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(di, "isPlainObject");
function Gg(e, t) {
  if (!di(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (di(r) && di(o)) {
      const s = Gg(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Fe(r));
  }
  return n;
}
a(Gg, "computeDelta");
function zg(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Fe(e);
  if (!i || typeof i != "object")
    return Fe(Ku);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], s = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && s.set(h.key, h);
  }
  const l = Array.from(s.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = Bg(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = l.find((m) => m.key === Si(u.categories))) == null ? void 0 : d.id) ?? null : null;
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
a(zg, "sanitizeCriteriaMappingState");
function Yg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const s = vr(o == null ? void 0 : o.categories);
    if (!s) continue;
    const l = Gg(i, (o == null ? void 0 : o.config) ?? {});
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
a(Yg, "convertCriteriaStateToPresets");
function Kg(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = uC(t), s = n(e), l = /* @__PURE__ */ a((d) => dC(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = s.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: Si(f)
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
a(Kg, "migrateCriteriaCategoriesToKeys");
function uC(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
a(uC, "buildCriteriaCategoryKeyIndex");
function dC(e, { idToKey: t, knownKeys: n }) {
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
a(dC, "remapCriteriaCategoriesToKeys");
const Jg = Ku;
function Xg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ds, fs)) ?? Jg;
  return Xa(t);
}
a(Xg, "getLightCriteriaState");
async function Qg(e, t) {
  const n = Xa(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ds, fs) : await e.setFlag(ds, fs, null), Jg) : (await e.setFlag(ds, fs, n), n);
}
a(Qg, "setLightCriteriaState");
async function Wo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Fe(Xg(e)), i = await t(n);
  return Qg(e, i);
}
a(Wo, "updateLightCriteriaState");
async function Pf(e, t) {
  return Wo(
    e,
    (n) => qg(n, t, {
      sanitizeConfigPayload: pi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Pf, "storeBaseLighting");
async function $f(e, t, n, { label: i } = {}) {
  return Wo(
    e,
    (r) => Ug(r, t, n, {
      label: i,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: Qa,
      generateMappingId: Zg,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a($f, "upsertLightCriteriaMapping");
async function fC(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Wo(
    e,
    (o) => jg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: Qa,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(fC, "retargetLightCriteriaMapping");
async function mC(e, t) {
  return Wo(e, (n) => Wg(n, t));
}
a(mC, "removeLightCriteriaMapping");
async function hC(e, t) {
  return Wo(e, (n) => Vg(n, t));
}
a(hC, "storeCurrentCriteriaSelection");
function gC(e) {
  return Yg(e, {
    sanitizeState: Xa
  });
}
a(gC, "convertLightCriteriaStateToPresets");
function pC(e, t = []) {
  return Kg(e, t, {
    sanitizeState: Xa,
    sanitizeMappingEntry: Qa
  });
}
a(pC, "migrateLightCriteriaCategoriesToKeys");
function Xa(e) {
  return zg(e, {
    sanitizeConfigPayload: pi,
    sanitizeMappingEntry: Qa
  });
}
a(Xa, "sanitizeLightCriteriaState");
function pi(e) {
  const t = Fe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
a(pi, "sanitizeLightConfigPayload");
function Qa(e) {
  if (!e || typeof e != "object") return null;
  const t = vr(e.categories);
  if (!t) return null;
  const n = pi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Zg(), r = Si(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(Qa, "sanitizeCriteriaMappingEntry$1");
function Zg() {
  return Yu();
}
a(Zg, "generateLightMappingId");
const Ri = _, ms = "wallCriteria", ep = Ku;
function tp(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ri, ms)) ?? ep;
  return Za(t);
}
a(tp, "getWallCriteriaState");
async function np(e, t) {
  const n = Za(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Ri, ms) : await e.setFlag(Ri, ms, null), ep) : (await e.setFlag(Ri, ms, n), n);
}
a(np, "setWallCriteriaState");
async function Vo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Fe(tp(e)), i = await t(n);
  return np(e, i);
}
a(Vo, "updateWallCriteriaState");
async function Ff(e, t) {
  return Vo(
    e,
    (n) => qg(n, t, {
      sanitizeConfigPayload: Sr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Ff, "storeBaseWallState");
async function Df(e, t, n, { label: i } = {}) {
  return Vo(
    e,
    (r) => Ug(r, t, n, {
      label: i,
      sanitizeConfigPayload: Sr,
      sanitizeMappingEntry: el,
      generateMappingId: ip,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Df, "upsertWallCriteriaMapping");
async function yC(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Vo(
    e,
    (o) => jg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: Sr,
      sanitizeMappingEntry: el,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(yC, "retargetWallCriteriaMapping");
async function bC(e, t) {
  return Vo(e, (n) => Wg(n, t));
}
a(bC, "removeWallCriteriaMapping");
async function vC(e, t) {
  return Vo(e, (n) => Vg(n, t));
}
a(vC, "storeCurrentWallCriteriaSelection");
function SC(e) {
  return Yg(e, {
    sanitizeState: Za
  });
}
a(SC, "convertWallCriteriaStateToPresets");
function TC(e, t = []) {
  return Kg(e, t, {
    sanitizeState: Za,
    sanitizeMappingEntry: el
  });
}
a(TC, "migrateWallCriteriaCategoriesToKeys");
function Za(e) {
  return zg(e, {
    sanitizeConfigPayload: Sr,
    sanitizeMappingEntry: el
  });
}
a(Za, "sanitizeWallCriteriaState");
function Sr(e) {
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
    const i = EC(t.flags);
    i ? t.flags = i : delete t.flags;
  }
  return Object.keys(t).length > 0 ? t : null;
}
a(Sr, "sanitizeWallConfigPayload");
function EC(e) {
  if (!di(e)) return null;
  const t = e[Ri];
  if (!di(t)) return null;
  const n = {}, i = Rf(t.tokenOccluder);
  i && (n.tokenOccluder = i);
  const r = Rf(t.regionalSightWall);
  return r && (n.regionalSightWall = r), Object.keys(n).length === 0 ? null : { [Ri]: n };
}
a(EC, "sanitizeWallCriteriaFlags");
function Rf(e) {
  return !di(e) || !("enabled" in e) ? null : { enabled: !!e.enabled };
}
a(Rf, "sanitizeEnabledFlag");
function el(e) {
  if (!e || typeof e != "object") return null;
  const t = vr(e.categories);
  if (!t) return null;
  const n = Sr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : ip(), r = Si(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(el, "sanitizeCriteriaMappingEntry");
function ip() {
  return Yu();
}
a(ip, "generateWallMappingId");
let _s = /* @__PURE__ */ new WeakMap();
function Hf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = _s.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  const l = CC(n, t);
  return _s.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
a(Hf, "getPresetsForDocument");
function Bf(e = null) {
  e ? _s.delete(e) : _s = /* @__PURE__ */ new WeakMap();
}
a(Bf, "invalidatePlaceablePresetCache");
function CC(e, t) {
  const n = wC(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? qf(gC(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? qf(SC(e.wallCriteria)) : null);
}
a(CC, "resolvePresetsFromFlags");
function wC(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
a(wC, "resolveDirectPresets");
function qf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
a(qf, "resolveConvertedPresets");
const kl = ["AmbientLight", "Wall", "AmbientSound"], LC = $("criteria-engine.placeables");
function IC(e = null, t = null) {
  aC(e), t ? Bf(t) : e || Bf();
}
a(IC, "invalidatePlaceableCriteriaCaches");
async function rp(e, t, n = {}) {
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
  const o = eC(), s = new Map(
    kl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = oC(t, s, {
    placeableTypes: kl,
    getPresetsForDocument: Hf
  }), c = [];
  for (const f of kl) {
    const h = s.get(f) ?? [], m = {
      total: Og(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, y = sC(h, g, n.changedKeys);
    if (m.scanned = y.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !y.length) continue;
    const v = [];
    for (const b of y) {
      const S = Hf(b, f);
      if (!(S != null && S.base)) continue;
      const T = Ag(S.base, S.rules ?? [], e);
      T._id = b._id, f === "AmbientLight" && o.has(b._id) && (T.hidden = !0);
      const E = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, A = Hg(E, T);
      A && v.push(A);
    }
    v.length > 0 && c.push({ type: f, updates: v, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await Pg(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, LC.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ut() - i, r;
}
a(rp, "updatePlaceables");
const Qo = /* @__PURE__ */ new Map(), kC = $("criteria-engine.state");
function AC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? jo(e) : null;
}
a(AC, "getState");
async function OC(e, t, n = 0) {
  var m;
  const i = ut();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  AE(t);
  const r = Oe(t);
  if (!r.length)
    return kC.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = jo(t, r), s = Ya({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), c = l.length > 0;
  c && await iE(t, s, r);
  const u = c ? s : o, [d, f] = await Promise.all([
    Fg(u, t, { changedKeys: l }),
    rp(u, t, { changedKeys: l })
  ]), h = ut() - i;
  return P("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: l,
    didChange: c,
    queuedMs: n,
    durationMs: h,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
a(OC, "applyStateInternal");
async function Ju(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ut(), r = Qo.get(n) ?? Promise.resolve();
  let o = null;
  const s = r.catch(() => null).then(async () => {
    const u = ut() - i;
    return OC(e, t, u);
  });
  o = s;
  const l = s.finally(() => {
    Qo.get(n) === l && Qo.delete(n);
  });
  return Qo.set(n, l), o;
}
a(Ju, "applyState$1");
function MC(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Ig(e) : null;
}
a(MC, "getVersion");
async function op(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, wg, Number(e));
}
a(op, "setVersion");
async function NC(e) {
  return op(Lg, e);
}
a(NC, "markCurrentVersion");
const Hn = "Standard";
function tl(e) {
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
a(tl, "parseFileTags");
function _C(e, t, n = Hn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var l;
    const o = tl(r == null ? void 0 : r.name);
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
a(_C, "buildFileIndex");
function xC() {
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
a(xC, "registerDefaultConventions");
function sp(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(sp, "resolvePositionMap");
function PC(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(PC, "resolvePrimaryPositionMap");
function $C(e) {
  if (!Array.isArray(e)) return Rg();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
a($C, "resolveConventions");
function FC({ conventions: e, tag: t, convention: n, tagCount: i, files: r, callerConventions: o }) {
  var c;
  if (o || i !== 3 || ((c = n.positionMap) == null ? void 0 : c[2]) !== "effect" || !r.some((u) => {
    const d = tl(u == null ? void 0 : u.name);
    return (d == null ? void 0 : d[2]) === "No Lights";
  })) return n;
  const l = {
    ...n,
    positionMap: { ...n.positionMap, 2: "nolights" }
  };
  return e.set(t, l), l;
}
a(FC, "applyNoLightsHeuristic");
const DC = {
  nolights: "No Lights"
};
function RC(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), s = r.includes(Hn) ? Hn : r[0] ?? Hn, l = ju(n);
    return l.key = n, l.label = DC[n] ?? n.charAt(0).toUpperCase() + n.slice(1), l.values = r.length ? r : [Hn], l.default = l.values.includes(s) ? s : l.values[0], l.order = i, l;
  });
}
a(RC, "buildCriteriaDefinitions");
function HC(e, t) {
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
a(HC, "buildCriterionOrder");
function BC(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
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
a(BC, "seedValuesByKey");
async function ap(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = _C(o, t, Hn, r), l = xg(s, { files: o });
  return qC({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ci, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li)), { files: o.length };
}
a(ap, "indexTile");
function qC({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const s = tl(o == null ? void 0 : o.name);
    if (s)
      for (const [l, c] of Object.entries(t)) {
        const u = s[Number(l)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[l]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
a(qC, "collectTileValues");
const lp = $("criteria-engine.indexer");
async function UC(e, t = {}) {
  var g, y;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !1, force: i = !1 } = t;
  if (e = e ?? ((g = game.scenes) == null ? void 0 : g.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Ig(e) >= Lg)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = $C(t.conventions), s = { sceneId: e.id }, l = jC({ conventions: o, taggerOpts: s, callerConventions: r }), c = PC(l.convention, l.tagCount), u = HC(c, o), d = BC(u, o, {
    tagCount: l.tagCount,
    primaryMap: c,
    resolvePositionMap: sp
  }), f = await WC({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: c,
    valuesByKey: d,
    dryRun: n
  });
  await VC({
    scene: e,
    conventions: o,
    valuesByKey: d,
    dryRun: n
  });
  const h = RC(u, d);
  n || (await za(e, h), await NC(e));
  const m = l.convention.tag.toLowerCase();
  return lp.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: h.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((y = f[m]) == null ? void 0 : y.files) ?? 0
  }), {
    criteria: h,
    state: zC(h),
    tiles: f,
    overlayMode: YC({ conventions: o, primaryConvention: l.convention, tileSummary: f })
  };
}
a(UC, "indexScene");
function jC({ conventions: e, taggerOpts: t, callerConventions: n }) {
  var i, r;
  for (const [o, s] of e) {
    if (!s.required) continue;
    const l = Tagger.getByTag(o, t) ?? [];
    if (!l.length) throw new Error(`No ${o} tile found.`);
    if (s.maxCount && l.length > s.maxCount)
      throw new Error(`Expected ${s.maxCount} ${o} tile(s), found ${l.length}.`);
    const c = l[0], u = c.getFlag("monks-active-tiles", "files");
    if (!(u != null && u.length)) throw new Error(`${o} tile has no MATT files.`);
    const d = tl((i = u[0]) == null ? void 0 : i.name);
    if (!(d != null && d.length))
      throw new Error(`Cannot parse bracket tags from: ${((r = u[0]) == null ? void 0 : r.name) ?? "<unknown>"}`);
    if (d.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${d.length}.`);
    return {
      convention: FC({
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
a(jC, "resolvePrimaryConvention");
async function WC({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const s = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = sp(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await ap(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    s[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return s;
}
a(WC, "indexConventionTiles");
async function VC({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = rC();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], s = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => s.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await GC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
a(VC, "indexUnmatchedTilesWithHooks");
async function GC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const s of i)
    try {
      const l = s(e, t, n);
      if (l != null && l.positionMap) {
        await ap(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      lp.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
a(GC, "indexTileWithHooks");
function zC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
a(zC, "buildDefaultState");
function YC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
a(YC, "hasOverlayTiles");
const KC = {
  SCHEMA_VERSION: Vu,
  applyState: Ju,
  getState: AC,
  getVersion: MC,
  setVersion: op,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return za(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: Fg,
  updatePlaceables: rp,
  indexScene: UC,
  findBestMatch: CE,
  findFileIndex: wE,
  resolveRules: Ag,
  // Convention registration API
  registerTileConvention: Mr,
  unregisterTileConvention: tC,
  getTileConventions: Rg,
  // Hidden light provider API
  registerHiddenLightProvider: Dg,
  unregisterHiddenLightProvider: ZE,
  // Indexing hook API
  registerIndexingHook: nC,
  unregisterIndexingHook: iC
};
function JC(e, {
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
a(JC, "bindCriteriaSwitcherEvents");
function XC({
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
    stateSummary: cp(t, n)
  };
}
a(XC, "buildCriteriaSwitcherContext");
function cp(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
a(cp, "formatCriteriaSwitcherStateSummary");
function QC(e, {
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
a(QC, "updateCriteriaSwitcherStatus");
const ZC = $("criteria-engine.switcher");
var Ih, Ce, vt, We, Yn, xe, St, sn, Fa, ee, up, dp, fp, Cc, mp, wc, hp, Nr, gp;
const Qe = class Qe extends Re(De) {
  constructor(n = {}) {
    var i;
    super(n);
    O(this, ee);
    O(this, Ce, null);
    O(this, vt, []);
    O(this, We, {});
    O(this, Yn, !1);
    O(this, xe, null);
    O(this, St, null);
    O(this, sn, null);
    O(this, Fa, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    I(this, Ce, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, up).call(this);
  }
  get scene() {
    return p(this, Ce);
  }
  async _prepareContext() {
    return XC({
      scene: p(this, Ce),
      criteria: p(this, vt),
      state: p(this, We)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, dp).call(this), M(this, ee, fp).call(this);
  }
  async _onClose(n) {
    return p(this, xe) !== null && (clearTimeout(p(this, xe)), I(this, xe, null)), p(this, sn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, sn)), I(this, sn, null)), super._onClose(n);
  }
};
Ce = new WeakMap(), vt = new WeakMap(), We = new WeakMap(), Yn = new WeakMap(), xe = new WeakMap(), St = new WeakMap(), sn = new WeakMap(), Fa = new WeakMap(), ee = new WeakSet(), up = /* @__PURE__ */ a(function() {
  if (!p(this, Ce)) {
    I(this, vt, []), I(this, We, {});
    return;
  }
  I(this, vt, Oe(p(this, Ce)).sort((n, i) => n.order - i.order)), I(this, We, jo(p(this, Ce), p(this, vt)));
}, "#hydrateFromScene"), dp = /* @__PURE__ */ a(function() {
  JC(this.element, {
    onCriteriaChange: /* @__PURE__ */ a((n, i) => {
      I(this, We, {
        ...p(this, We),
        [n]: i
      }), M(this, ee, mp).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ a(() => {
      M(this, ee, hp).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ a(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), fp = /* @__PURE__ */ a(function() {
  p(this, sn) === null && I(this, sn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, Ce) || (n == null ? void 0 : n.id) !== p(this, Ce).id || p(this, Yn) || (I(this, We, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), Cc = /* @__PURE__ */ a(async function(n) {
  var i, r, o;
  if (p(this, Ce)) {
    M(this, ee, Nr).call(this, "applying"), I(this, Yn, !0);
    try {
      const s = await Ju(n, p(this, Ce));
      s && I(this, We, s), M(this, ee, Nr).call(this, "ready"), this.render({ force: !0 });
    } catch (s) {
      ZC.error("Failed to apply criteria state.", s, {
        sceneId: ((i = p(this, Ce)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        w(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, Nr).call(this, "error", (s == null ? void 0 : s.message) ?? "Unknown error");
    } finally {
      I(this, Yn, !1), p(this, St) && M(this, ee, wc).call(this);
    }
  }
}, "#applyPartialState"), mp = /* @__PURE__ */ a(function(n) {
  I(this, St, {
    ...p(this, St) ?? {},
    ...n ?? {}
  }), p(this, xe) !== null && clearTimeout(p(this, xe)), M(this, ee, Nr).call(this, "applying"), I(this, xe, setTimeout(() => {
    I(this, xe, null), M(this, ee, wc).call(this);
  }, p(this, Fa)));
}, "#queuePartialState"), wc = /* @__PURE__ */ a(async function() {
  if (p(this, Yn) || !p(this, St)) return;
  const n = p(this, St);
  I(this, St, null), await M(this, ee, Cc).call(this, n);
}, "#flushPendingState"), hp = /* @__PURE__ */ a(async function() {
  if (!p(this, vt).length) return;
  const n = p(this, vt).reduce((i, r) => (i[r.key] = r.default, i), {});
  I(this, We, n), p(this, xe) !== null && (clearTimeout(p(this, xe)), I(this, xe, null)), I(this, St, null), await M(this, ee, Cc).call(this, n);
}, "#resetToDefaults"), Nr = /* @__PURE__ */ a(function(n, i = "") {
  QC(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, gp).call(this)
  });
}, "#setStatus"), gp = /* @__PURE__ */ a(function() {
  return cp(p(this, vt), p(this, We));
}, "#formatStateSummary"), a(Qe, "CriteriaSwitcherApplication"), U(Qe, "APP_ID", `${X}-criteria-switcher`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ih = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : Ih.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
const ew = vi(Ec);
let fi = null;
function tw(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
a(tw, "resolveScene$2");
function nw(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
a(nw, "isRendered");
function nl() {
  return nw(fi) ? fi : (fi = null, null);
}
a(nl, "getCriteriaSwitcher");
function pp(e) {
  var i, r, o, s, l;
  const t = tw(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Ka(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = nl();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (fi = ew({ scene: t }), fi.render({ force: !0 }), fi);
}
a(pp, "openCriteriaSwitcher");
function yp() {
  const e = nl();
  e && (e.close(), fi = null);
}
a(yp, "closeCriteriaSwitcher");
function Lc(e) {
  return nl() ? (yp(), null) : pp(e);
}
a(Lc, "toggleCriteriaSwitcher");
function Ic(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
a(Ic, "elementDepth");
function iw(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
a(iw, "getAppTabGroups");
function bp(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
a(bp, "getElementTabGroup");
function rw(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
a(rw, "countPanelsForGroup");
function ow(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
a(ow, "collectParentTabContainers");
function sw(e, t = null) {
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
  const r = iw(t), o = i.map((l) => {
    const c = bp(l), u = rw(e, c), d = Ic(l, e), f = c && r.has(c) ? 100 : 0;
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
a(sw, "findTabNav");
function aw(e, t) {
  var s, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = bp(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = ow(e, n).sort((u, d) => d.tabCount - u.tabCount || Ic(u.element, e) - Ic(d.element, e)).map((u) => u.element);
  return [
    (l = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : l.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
a(aw, "findTabBody");
function lw(e, t) {
  var n, i, r, o, s, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
a(lw, "getTabGroup");
function cw(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
a(cw, "setTabButtonContent");
function uw(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
a(uw, "createTabButton");
function dw(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = dg(e);
  return e.insertBefore(i, r ?? null), i;
}
a(dw, "createTabPanel");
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
  const o = sw(t, e), s = aw(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const l = lw(o, s);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = uw(o, l, n), o.appendChild(c)), cw(c, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = dw(s, l, n)), fw({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), mw({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), hw(e, o), u;
}
a(Xu, "ensureTileConfigTab");
function fw({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    qu(e, n, t), requestAnimationFrame(() => {
      kc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
a(fw, "bindTileConfigTabActivation");
function mw({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  kc(e, t, n, i, r), requestAnimationFrame(() => {
    kc(e, t, n, i, r);
  });
}
a(mw, "syncTileConfigTabVisibility");
function hw(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
a(hw, "fitNavWidth");
function vp(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(vp, "getTileFiles$1");
function gw(e = []) {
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
a(gw, "createDefaultTileCriteria");
function pw(e, t = {}) {
  var s, l;
  const { allowLegacy: n = !0 } = t, i = vp(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, X, ci);
  if (r) return gi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, li);
  return o ? gi(o, { files: i }) : null;
}
a(pw, "getTileCriteria");
async function Sp(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = vp(e), o = gi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ci), await e.unsetFlag(X, li)) : (await e.setFlag(X, ci, null), await e.setFlag(X, li, null)), null;
  if (i) {
    const s = _g(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ci, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li), o;
}
a(Sp, "setTileCriteria");
function yw(e) {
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
a(yw, "buildTree");
function bw(e, t) {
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
a(bw, "collapseFolderBranch");
function vw(e, t) {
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
a(vw, "getRuleSummariesForFile");
function Sw(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
a(Sw, "sanitizeRuleCriteria");
function Tp(e) {
  const t = In(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const l = In(e.files, o);
    if (l)
      for (const [c, u] of s.entries()) {
        const d = Sw(u.criteria);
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
a(Tp, "buildTileCriteriaDraft");
function Tw(e) {
  var t;
  return ((t = Tp(e)) == null ? void 0 : t.normalized) ?? null;
}
a(Tw, "exportTileCriteria");
function Ep(e) {
  const t = Tp(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = _g(t.normalized, { files: e.files }), i = /* @__PURE__ */ a((l) => {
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
a(Ep, "analyzeRuleConflicts");
const Go = ["all", "unmapped", "mapped", "conflicts"];
function Ew(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(Ew, "getTileFiles");
function Cw(e, t) {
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
a(Cw, "getCriteriaDefinitions");
function Qu(e) {
  var m, g;
  const t = Ew(e), n = Gu(t), i = pw(e, { allowLegacy: !0 }) ?? gw(t), r = Cw(e, i), o = new Map(r.map((y) => [y.key, y.label])), s = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), l = Rr(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const v = Rr(y.target, t);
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
function il(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
a(il, "getRulesForFile");
const Cp = Symbol.for("eidolon.tileCriteriaUiState"), wp = $("criteria-engine.tile-editor");
function ww(e) {
  const t = e == null ? void 0 : e[Cp];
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
a(ww, "readUiState");
function Lw(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Go.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
a(Lw, "applyUiState");
function Lp(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
a(Lp, "preserveUiState");
function Iw(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Cp] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Go.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
a(Iw, "persistTileCriteriaUiState");
function kw({ tile: e, app: t = null, section: n }) {
  const i = Qu(e);
  return Lw(i, ww(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
a(kw, "createTileCriteriaController");
function Aw(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
a(Aw, "selectTileCriteriaFile");
function Ow(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
a(Ow, "setTileCriteriaDefaultFile");
function Mw(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
a(Mw, "clearTileCriteriaFileRules");
function Nw(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((s) => s.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, il(n, t).push(r), r;
}
a(Nw, "addTileCriteriaRule");
function _w(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const s = typeof i == "string" ? i.trim() : "";
  if (!s) return !1;
  const l = il(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[s] = c : delete l.criteria[s], !0;
}
a(_w, "updateTileCriteriaRuleValue");
function xw(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = il(i, t), o = r.filter((s) => s.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
a(xw, "removeTileCriteriaRule");
function Pw(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Go.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
a(Pw, "setTileCriteriaFilterMode");
function $w(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
a($w, "ensureTileCriteriaFilterMode");
function Fw(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
a(Fw, "setTileCriteriaFilterQuery");
async function Dw(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = Ep(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: w(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = Tw(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: w("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Sp(e.tile, o);
    const s = Qu(e.tile);
    return Lp(t, s), s.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = s, !0;
  } catch (r) {
    return wp.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
a(Dw, "saveTileCriteriaController");
async function Rw(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Sp(e.tile, null);
    const r = Qu(e.tile);
    return Lp(t, r), r.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return wp.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
a(Rw, "clearTileCriteriaController");
function Hw(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${s}...${l}`;
}
a(Hw, "middleEllipsis");
function Bw(e) {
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
a(Bw, "createRegexFilter");
function Ac(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
a(Ac, "hasRulesForFile");
function Ip(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
a(Ip, "hasConflictForFile");
function qw(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Ac(e, t.index);
    case "mapped":
      return Ac(e, t.index);
    case "conflicts":
      return Ip(n, t.index);
    case "all":
    default:
      return !0;
  }
}
a(qw, "matchesFilterMode");
function Uw(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Ac(e, o.index) ? n += 1 : i += 1, Ip(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
a(Uw, "getFilterModeCounts");
function jw(e) {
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
a(jw, "getFilterModeLabel");
function Ww(e, t) {
  return Go.map((n) => {
    const i = n === "all" || t[n] > 0, r = w(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: jw(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
a(Ww, "buildFilterModeViewModels");
function Vw(e, t) {
  const n = Bw(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return qw(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
a(Vw, "buildFilteredFileEntries");
function Gw(e, t, n, i) {
  var h, m;
  const r = vw(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), s = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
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
    title: Hw(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : s ? "warning" : "",
    badges: f
  };
}
a(Gw, "buildFileRowViewModel");
function zw(e) {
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
a(zw, "buildConflictSummaryViewModel");
function Yw(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
a(Yw, "buildStatusViewModel");
const Oc = "__eidolon_any__", hs = /* @__PURE__ */ new WeakMap(), Kw = $("criteria-engine.rule-editor");
function Jw(e, t) {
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
a(Jw, "createCriterionSelect");
function Xw(e, t, n, i, r) {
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
    const h = Jw(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Oc ? null : h.value;
      _w(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), s.appendChild(d);
  }
  o.appendChild(s);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = w("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    xw(i, n, e.id), r();
  }), o.appendChild(l), o;
}
a(Xw, "renderRuleEditor");
function kp(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
a(kp, "getDialogOwner");
function Qw(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(Qw, "findDialogRoot$1");
function Zw(e, t, { renderEditor: n, onRefresh: i }) {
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
    Ow(e, o.index), s();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = w("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    Mw(e, o.index), s();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const y = il(r, o.index);
  if (y.length)
    for (const b of y)
      g.appendChild(Xw(b, r, o.index, e, s));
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
    Nw(e, o.index), s();
  }), l.appendChild(v), l;
}
a(Zw, "buildRuleEditorContent");
function eL(e, t, { renderEditor: n } = {}) {
  var h, m, g, y;
  const i = kp(e);
  if (!i) return;
  const r = hs.get(i);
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
  hs.set(i, o);
  const s = /* @__PURE__ */ a(() => {
    hs.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ a(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      Zw(o.controller, o.fileIndex, {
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
        var T;
        const b = Qw(v), S = (T = b == null ? void 0 : b.querySelector) == null ? void 0 : T.call(b, ".eidolon-tile-criteria-editor-host");
        S instanceof HTMLElement && (o.host = S, l());
      }, "render"),
      close: s,
      rejectClose: !1
    }).catch((v) => {
      Kw.warn("Rule editor dialog failed.", { error: v }), s();
    });
    return;
  }
  s();
}
a(eL, "openTileCriteriaRuleEditorDialog");
function Uf(e) {
  var i;
  const t = kp(e);
  if (!t) return;
  const n = hs.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
a(Uf, "refreshOpenTileCriteriaRuleEditor");
function Ap(e, t, n, i, r, o) {
  const s = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of s) {
    const u = bw(c, e.folders.get(c));
    r.appendChild(tL(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(nL(l, t, n, i, o));
}
a(Ap, "renderTileCriteriaTreeNode");
function tL(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const s = document.createElement("div");
  s.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), s.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, s.appendChild(c), o.appendChild(s);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, Ap(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
a(tL, "renderFolderNode");
function nL(e, t, n, i, r) {
  const o = document.createElement("li"), s = document.createElement("ul");
  s.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    s.appendChild(iL(l, t, n, i, r));
  return o.appendChild(s), o;
}
a(nL, "renderFileList");
function iL(e, t, n, i, r) {
  const o = e.entry, s = Gw(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), s.conflictMode === "error" ? c.classList.add("has-conflict") : s.conflictMode === "warning" && c.classList.add("has-warning"), c.title = s.tooltip, s.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    Aw(n, o.index), r(), eL(n, o.index, { renderEditor: r });
  }), rL(c, s), l.appendChild(c), l;
}
a(iL, "renderFileItem");
function rL(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const s = jf(t.indexBadge, "meta");
  s.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(s), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(jf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
a(rL, "appendFileRowContent");
function jf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
a(jf, "createTileCriteriaBadge");
function oL(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const s = Uw(e, n);
  $w(t, s);
  const l = Ww(e, s), c = Vw(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const T of l) {
    const E = document.createElement("button");
    E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), E.dataset.mode = T.mode, E.textContent = T.label, E.disabled = !T.isApplicable, T.isApplicable || (E.dataset.tooltip = T.tooltip, E.title = T.tooltip), T.isActive ? (E.classList.add("is-active"), E.setAttribute("aria-pressed", "true")) : E.setAttribute("aria-pressed", "false"), E.addEventListener("click", () => {
      Pw(t, T.mode) && (r == null || r());
    }), d.appendChild(E);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = w("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (T) => {
    T.stopPropagation(), T.key === "Enter" && T.preventDefault();
  }), h.addEventListener("keyup", (T) => {
    T.stopPropagation();
  }), h.addEventListener("change", (T) => {
    T.stopPropagation();
  }), h.addEventListener("input", (T) => {
    T.stopPropagation();
    const E = h.selectionStart ?? h.value.length, A = h.selectionEnd ?? E;
    Fw(t, h.value), r == null || r(), requestAnimationFrame(() => {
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
    var T;
    (T = i.onSave) == null || T.call(i);
  }), m.appendChild(g);
  const v = document.createElement("button");
  v.type = "button";
  const b = w("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (v.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), v.dataset.tooltip = b, v.setAttribute("aria-label", b), v.title = b, v.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', v.addEventListener("click", () => {
    var T;
    (T = i.onClear) == null || T.call(i);
  }), m.appendChild(v), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const T = document.createElement("p");
    T.classList.add("notes", "eidolon-tile-criteria__filter-error"), T.textContent = `${w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(T);
  }
  const S = document.createElement("div");
  if (S.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const T = document.createElement("ul");
      T.classList.add("eidolon-tile-criteria__tree"), Ap(yw(c.entries), e, t, n, T, r), S.appendChild(T);
    } else {
      const T = document.createElement("p");
      T.classList.add("notes"), T.textContent = w("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), S.appendChild(T);
    }
  else {
    const T = document.createElement("p");
    T.classList.add("notes"), T.textContent = w("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), S.appendChild(T);
  }
  return o.appendChild(S), o;
}
a(oL, "renderTileCriteriaTreePanel");
function gs(e) {
  const { section: t, state: n } = e, i = Ep(n);
  Iw(e), t.replaceChildren();
  const r = /* @__PURE__ */ a(async () => {
    const c = await Dw(e);
    gs(e), c && Uf(e);
  }, "handleSave"), o = /* @__PURE__ */ a(async () => {
    const c = await Rw(e);
    gs(e), c && Uf(e);
  }, "handleClear");
  t.appendChild(
    oL(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ a(() => gs(e), "renderEditor")
    })
  );
  const s = zw(i);
  if (s) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = s.mode, u.textContent = s.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = s.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = Yw(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
a(gs, "renderTileCriteriaEditor");
function sL(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = kw({
    app: t,
    tile: e,
    section: n
  });
  return gs(i), i;
}
a(sL, "createTileCriteriaEditor");
const xs = "eidolon-tile-criteria", aL = "fa-solid fa-sliders", lL = "monks-active-tiles", cL = $("criteria-engine.tile-config-controls");
function uL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
a(uL, "getTileDocument");
function dL(e, t) {
  return Xu(
    e,
    t,
    xs,
    w("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    aL
  );
}
a(dL, "ensureTileCriteriaTab");
function fL(e, t) {
  var i;
  return [
    he(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    he(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
a(fL, "resolveTileConfigRoot");
function mL() {
  var e;
  return ((e = game.modules.get(lL)) == null ? void 0 : e.active) === !0;
}
a(mL, "isMattActive");
function hL(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${xs}']`).forEach((t) => t.remove());
}
a(hL, "removeInjectedTileCriteria");
function gL() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, l, c;
    const n = fL(e, t);
    if (!n) return;
    const i = uL(e);
    if (!i || (hL(n), !mL()))
      return;
    if (!Uo()) {
      (s = n.querySelector(`.item[data-tab='${xs}']`)) == null || s.remove(), (l = n.querySelector(`.tab[data-tab='${xs}']`)) == null || l.remove();
      return;
    }
    const r = sL(i, e), o = dL(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    cL.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
a(gL, "registerTileCriteriaConfigControls");
const pL = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], yL = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function bL() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(pL) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((s) => !yL.includes(s)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const s of o)
      s != null && s._id && t.push(s._id);
  }
  return t;
}
a(bL, "buildLightControlsMap");
function vL() {
  Dg(bL);
}
a(vL, "registerCheckboxLightProvider");
const Op = $("criteria"), SL = le("criteria-engine", { logger: Op });
function TL(e) {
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
a(TL, "toList");
function EL(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
a(EL, "hasTool");
function CL(e, t) {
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
a(CL, "addTool");
function wL() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = TL(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (EL(n, "eidolonCriteriaSwitcher") || CL(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Ka(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ a(() => Lc(), "onClick")
    }));
  });
}
a(wL, "registerSceneControlButton");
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
function LL() {
  const e = /* @__PURE__ */ a((i, r = null) => {
    i && XE(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ a((i, r = null) => {
    i && IC(i, r);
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
a(LL, "registerCriteriaCacheInvalidationHooks");
function IL() {
  return SL.run(() => {
    xC(), vL(), wL(), gL(), LL(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ a(() => {
          var n, i, r;
          return Ka(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (Lc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = nl();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...KC,
        openCriteriaSwitcher: pp,
        closeCriteriaSwitcher: yp,
        toggleCriteriaSwitcher: Lc
      }, Op.info("Criteria engine API registered."));
    });
  });
}
a(IL, "registerCriteriaEngineHooks");
IL();
function Mp(e, t) {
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
a(Mp, "getPersistedEmbeddedDocument");
const zo = "__eidolon_default__";
function Np(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
a(Np, "buildCriteriaCategoryNameLookup");
function _p(e, t, n = [], {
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
a(_p, "formatCriteriaMappingOptionLabel");
function kL(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && xp(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [l, c] of r)
      if ((s == null ? void 0 : s[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
a(kL, "filterCriteriaMappingsByCriteria");
function xp(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
a(xp, "isCriteriaMappingStaleForScene");
function Ps(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = Si(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
a(Ps, "findCriteriaMappingIdByCategories");
function En(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
a(En, "getCriteriaMappingById");
function Mc(e, { baseSelectValue: t = zo } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = Ps(e, n.categories);
    if (i) return i;
  }
  return "";
}
a(Mc, "resolveInitialCriteriaMappingSelection");
function AL(e, t, {
  baseSelectValue: n = zo,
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
a(AL, "buildCriteriaMappingSwitcherState");
const OL = $("criteria-engine.mapping-selection");
async function Pp({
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
    const s = En(t, n);
    return s ? await i(e, {
      mappingId: s.id,
      categories: s.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (s) {
    return OL.warn("Failed to persist mapping selection.", { warningMessage: o, error: s }), null;
  }
}
a(Pp, "persistCriteriaMappingSelection");
const Tr = "__eidolon_default__";
function ML({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = Tr
}) {
  let i = t, r = Mc(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ a(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ a((T) => (r = T ?? "", s()), "selectMapping"), c = /* @__PURE__ */ a(() => (o = null, s()), "beginCreate"), u = /* @__PURE__ */ a((T = r) => {
    if (!T || T === n) return null;
    const E = En(i, T);
    return E ? (o = E.id, r = E.id, E) : null;
  }, "beginEdit"), d = /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"), f = /* @__PURE__ */ a(async (T) => (i = await Pf(e, T), r = n, o = null, s()), "setBase"), h = /* @__PURE__ */ a((T) => {
    if (!o) return null;
    const E = Ps(i, T);
    return E && E !== o ? E : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ a(async ({ categories: T, config: E, replaceExisting: A = !1 }) => (i = o ? await fC(e, o, T, E, {
    replaceExisting: A
  }) : await $f(e, T, E, {}), r = Ps(i, T) ?? o ?? "", o = null, s()), "saveMapping"), g = /* @__PURE__ */ a(() => En(i, r), "getSelectedMapping");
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
      var T;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((T = g()) == null ? void 0 : T.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const T = await Pp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: hC,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return T && (i = T), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (T) => {
      if (r === n)
        i = await Pf(e, T);
      else if (r) {
        const E = g();
        if (!E) return s();
        i = await $f(e, E.categories, T, {
          label: E.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await mC(e, r), r = "", o = null), s()), "removeSelected")
  };
}
a(ML, "createAmbientLightCriteriaPanelController");
function $s(e, t) {
  var c, u, d;
  const n = t ?? xL(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = pi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? sg(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (NL(r, s), _L(r, s));
  const l = pi(s);
  return P("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
a($s, "captureAmbientLightFormConfig");
async function Wf(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (P("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
a(Wf, "applyFormlessProperties");
function NL(e, t) {
  e.querySelectorAll("color-picker[name]").forEach((n) => {
    var c, u;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = typeof n.value == "string" ? n.value : "", o = ((c = n.ui) == null ? void 0 : c.input) ?? ((u = n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]')), s = (o == null ? void 0 : o.value) ?? "", l = r || s;
    typeof l != "string" || !l || (foundry.utils.setProperty(t, i, l), P("LightCriteria | Captured color-picker value", {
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
    foundry.utils.setProperty(t, i, f), P("LightCriteria | Captured range-picker value", {
      path: i,
      elementValue: r,
      numberValue: c,
      rangeValue: l,
      chosenValue: f
    });
  });
}
a(NL, "captureCustomPickerValues");
function _L(e, t) {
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
a(_L, "capturePlainControlValues");
function xL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(xL, "getAmbientLightDocument$1");
const PL = $("light-criteria.form-fields");
function Fs(e, t, n) {
  if (!n || typeof n != "object") return;
  const i = foundry.utils.flattenObject(n, { safe: !0 });
  for (const [r, o] of Object.entries(i)) {
    const s = t.querySelectorAll(`[name="${r}"]`);
    if (s.length) {
      P("LightCriteria | Applying field", {
        path: r,
        value: o,
        elementCount: s.length
      });
      for (const l of s)
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? FL(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? DL(l, o) : l instanceof HTMLInputElement ? $L(l, o) : l instanceof HTMLSelectElement ? RL(l, o) : l instanceof HTMLTextAreaElement && HL(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
a(Fs, "applyConfigToForm");
function Vf(e, t = {}) {
  var s, l, c, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((s = n == null ? void 0 : n.ui) == null ? void 0 : s.text) ?? ((l = n == null ? void 0 : n.querySelector) == null ? void 0 : l.call(n, 'input[type="text"]')), o = ((c = n == null ? void 0 : n.ui) == null ? void 0 : c.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  P("LightCriteria | Color state after apply", {
    ...t,
    pickerValue: i,
    textValue: (r == null ? void 0 : r.value) ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
a(Vf, "logAppliedColorState");
function $L(e, t) {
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
a($L, "applyValueToInput");
function FL(e, t) {
  var s, l, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (s = e.ui) != null && s.setValue && e.ui.setValue(n), i = !0);
  const r = ((l = e.ui) == null ? void 0 : l.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, mt(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, mt(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), P("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && mt(e);
}
a(FL, "applyValueToColorPicker");
function DL(e, t) {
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
      PL.error("Range picker commit failed.", d);
    }
  P("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (s == null ? void 0 : s.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && mt(e);
}
a(DL, "applyValueToRangePicker");
function RL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(RL, "applyValueToSelect");
function HL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(HL, "applyValueToTextarea");
function mt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(mt, "triggerInputChange");
function BL(e, {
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
a(BL, "createCriteriaCategorySelectionList");
function $p(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
a($p, "readCriteriaCategorySelections");
function Zu(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(Zu, "resetCriteriaCategorySelections");
function Fp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
a(Fp, "setCriteriaCategorySelections");
const Gf = $("common.manager-dialog");
function Dp({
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
  const h = WL(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = qL(m, { action: r, tooltip: o, iconClass: s });
    const y = UL(m);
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
a(Dp, "ensureManagerHeaderButton");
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
  var y, v, b, S, T, E, A;
  const c = (y = t == null ? void 0 : t.get) == null ? void 0 : y.call(t, e);
  if (c != null && c.rendered) {
    (v = c.bringToTop) == null || v.call(c);
    return;
  }
  const u = /* @__PURE__ */ a((...C) => {
    var N;
    const L = jL(C), k = (N = L == null ? void 0 : L.querySelector) == null ? void 0 : N.call(L, `.${s}`);
    k instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, k.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ a(() => {
    var C;
    n.remove(), n.hidden = !0, (C = t == null ? void 0 : t.delete) == null || C.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${s}"></div>`, h = (T = (S = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : S.api) == null ? void 0 : T.DialogV2;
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
        Gf.warn(o, { error: k }), L();
      });
      return;
    } catch (C) {
      Gf.warn(o, { error: C }), d();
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
function qL(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
a(qL, "createHeaderActionControl");
function UL(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
a(UL, "findHeaderInsertAnchor");
function jL(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(jL, "findDialogRoot");
function WL(e, t) {
  var i;
  const n = he(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
a(WL, "resolveApplicationRoot");
const Rp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function VL({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  Dp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: w("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Rp,
    onBeforeAttach: Hp
  });
}
a(VL, "ensureAmbientLightCriteriaManagerHeaderButton");
function GL({ app: e, fieldset: t, registry: n }) {
  ed({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: Rp,
    onBeforeAttach: Hp
  });
}
a(GL, "openAmbientLightCriteriaManagerDialog");
function Hp(e) {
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
a(Hp, "applyAmbientLightCriteriaManagerLayout");
function td(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
a(td, "syncAmbientLightCriteriaManagerSectionVisibility");
function zf({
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
  l && (l.restoreConfig = $s(e, s), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Fs(e, o, d), c === "retarget" && (u != null && u.categories) ? Fp(r, u.categories) : Zu(r);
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
a(zf, "openAmbientLightCriteriaMappingEditor");
function Ds({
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
a(Ds, "hideAmbientLightCriteriaMappingEditor");
function Bp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const s = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = s ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
a(Bp, "updateCriteriaMappingStatus");
function zL(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), s = o && n;
  e.disabled = !s, e.title = s ? "" : o ? r : i;
}
a(zL, "updateCriteriaMappingCreateButtonState");
function qp(e, {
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
a(qp, "appendCriteriaMappingAvailabilityWarning");
function Up(e, {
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
  const h = BL(e, {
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
a(Up, "createCriteriaMappingCreationSection");
function YL(e, {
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
    const S = document.createElement("span");
    S.classList.add(`${t}__filter-name`), S.textContent = (y = (g = v.name) == null ? void 0 : g.trim) != null && y.call(g) ? v.name.trim() : i, b.appendChild(S);
    const T = document.createElement("select");
    T.dataset.filterCategoryId = v.id, T.classList.add(`${t}__filter-select`);
    const E = document.createElement("option");
    E.value = "", E.textContent = r, T.appendChild(E);
    for (const A of v.values ?? []) {
      const C = document.createElement("option");
      C.value = A, C.textContent = A, T.appendChild(C);
    }
    b.appendChild(T), f.appendChild(b);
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
a(YL, "createCriteriaMappingFilterControls");
function KL(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
a(KL, "readCriteriaMappingFilterSelections");
function JL(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(JL, "resetCriteriaMappingFilterSelections");
function XL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
a(XL, "updateCriteriaMappingFilterMeta");
function qr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
a(qr, "addClassNames");
function jp({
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
  const h = Yf({
    classNames: r,
    ...s
  });
  f.appendChild(h);
  const m = Yf({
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
a(jp, "createCriteriaMappingPanelShell");
function Wp({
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
  applyAction: S = null,
  menuAction: T = null,
  menuItems: E = []
}) {
  const A = document.createElement("div");
  qr(A, t);
  const C = document.createElement("div");
  C.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, C.appendChild(L), (v == null ? void 0 : v.nodeType) === 1 && C.appendChild(v);
  const k = document.createElement("div");
  k.classList.add(r), C.appendChild(k);
  const N = document.createElement("select");
  N.id = e, N.classList.add(o), b && (N.dataset.action = b), k.appendChild(N);
  const x = document.createElement("button");
  x.type = "button", S && (x.dataset.action = S), x.classList.add(s, "secondary"), x.textContent = m, k.appendChild(x);
  const { actionsMenu: F, actionsSummary: D, buttons: j } = QL({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: y,
    menuAction: T,
    menuItems: E
  });
  k.appendChild(F), A.appendChild(C);
  const R = document.createElement("p");
  return qr(R, f), R.textContent = g, A.appendChild(R), {
    switcherRegion: A,
    switcher: C,
    switcherEmptyState: R,
    switcherControls: k,
    mappingSelect: N,
    applyButton: x,
    actionsMenu: F,
    actionsSummary: D,
    menuButtons: j
  };
}
a(Wp, "createCriteriaMappingSwitcherPanel");
function Yf({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), qr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
a(Yf, "createPanelButton");
function QL({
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
a(QL, "createCriteriaMappingActionsMenu");
function ZL({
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
  } = jp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = eI(i), d = tI(c, u.filterDetails);
  qp(r, {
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
  const f = nI(i);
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
a(ZL, "createAmbientLightCriteriaPanelElements");
function eI(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = YL(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: w("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: w("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: w("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
a(eI, "createAmbientLightCriteriaFilterControls");
function tI(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: s,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = Wp({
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
a(tI, "createAmbientLightCriteriaSwitcherPanel");
function nI(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = Up(e, {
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
a(nI, "createAmbientLightCriteriaCreationSection");
async function Vp({ title: e, content: t, defaultYes: n = !1 }) {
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
a(Vp, "confirmDialog");
function Gp(e, t, n, i, {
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
  const g = typeof i == "string" ? i : "", y = !!(t != null && t.base), v = Array.isArray(s) ? s.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], b = e.value;
  e.innerHTML = "";
  const S = document.createElement("option");
  S.value = "", S.textContent = l, S.disabled = y, e.appendChild(S);
  const T = document.createElement("option");
  T.value = r, T.textContent = c, T.disabled = !y, e.appendChild(T), v.slice().sort((L, k) => {
    var F, D;
    const N = Al(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), x = Al(k, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return N.localeCompare(x, ((D = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : D.lang) ?? void 0, {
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
a(Gp, "populateCriteriaMappingSelector");
function Al(e, t, n, i) {
  return _p(e, t, n, i);
}
a(Al, "formatMappingLabel");
function zp({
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
  const u = AL(s, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
a(zp, "syncCriteriaMappingSwitcherControls");
function Yp({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
a(Yp, "syncCriteriaMappingActiveVisibility");
const Kp = Tr;
async function iI() {
  return Vp({
    title: w("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
a(iI, "confirmAmbientLightCriteriaConflict");
async function rI() {
  return Vp({
    title: w("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
a(rI, "confirmAmbientLightCriteriaMappingRemoval");
function Nc(e, t) {
  Bp(e, t, {
    baseReadyLabel: w("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: w(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: w("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
a(Nc, "updateAmbientLightCriteriaStatusLine");
function oI(e, { state: t, hasCategories: n }) {
  zL(e, {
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
a(oI, "updateAmbientLightCriteriaCreateButtonState");
function sI({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  zp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: Kp,
    allowBaseUpdateWithoutBase: !0
  });
}
a(sI, "syncAmbientLightCriteriaMappingSwitcherState");
function aI(e) {
  return Np(e, {
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(aI, "buildAmbientLightCriteriaCategoryNameLookup");
function lI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  XL(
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
a(lI, "updateAmbientLightCriteriaMappingFilterMeta");
function cI(e, t, n, i, r = {}) {
  Gp(e, t, n, i, {
    baseSelectValue: Kp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: w("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ a((o) => xp(o, n), "isStaleMapping")
  });
}
a(cI, "populateAmbientLightCriteriaMappingSelector");
function _c(e, t, n = []) {
  return _p(e, t, n, {
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(_c, "formatAmbientLightCriteriaMappingOptionLabel");
function xc({ switcher: e, emptyState: t, state: n }) {
  Yp({ switcher: e, emptyState: t, state: n });
}
a(xc, "syncAmbientLightCriteriaActiveMappingVisibility");
const Ol = Tr;
function uI({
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
  } = r, S = /* @__PURE__ */ a(async () => {
    var C, L, k, N, x, F, D, j, R, W, G, q, B, ce, Z;
    const T = y.value ?? "";
    if (!T) {
      (L = (C = ui.notifications) == null ? void 0 : C.warn) == null || L.call(
        C,
        w(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(l.selectedMapping);
      return;
    }
    if (T === Ol) {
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
      Ds({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Fs(e, t, ue.base), await Wf(n, ue.base), i.selectMapping(Ol), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Vf(t, {
        mappingId: Ol,
        color: ((D = (F = (x = c()) == null ? void 0 : x.base) == null ? void 0 : F.config) == null ? void 0 : D.color) ?? null
      }), (R = (j = ui.notifications) == null ? void 0 : j.info) == null || R.call(
        j,
        w(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), h();
      return;
    }
    i.selectMapping(T);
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
    Ds({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Fs(e, t, E.config), await Wf(n, E.config), i.selectMapping(E.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Vf(t, {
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
    S();
  }), y.addEventListener("keydown", (T) => {
    T.key === "Enter" && (T.preventDefault(), S());
  });
}
a(uI, "bindAmbientLightCriteriaApplyActions");
const Kf = Tr, dI = $("light-criteria.editor-actions");
function fI({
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
    removeMappingButton: S,
    creationSection: T,
    categoryList: E,
    saveMappingButton: A,
    cancelMappingButton: C
  } = r;
  y.addEventListener("click", () => {
    var k, N, x, F;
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
      (F = (x = ui.notifications) == null ? void 0 : x.warn) == null || F.call(
        x,
        w(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    i.beginCreate(), u(), zf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: T,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "create",
      mapping: null,
      preloadConfig: c().base
    });
  }), b.addEventListener("click", () => {
    var N, x, F, D;
    const L = l.selectedMapping;
    if (!L || L === Kf) {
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
      (D = (F = ui.notifications) == null ? void 0 : F.warn) == null || D.call(
        F,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), GL({ app: e, fieldset: h, registry: s }), zf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: T,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: k,
      preloadConfig: k.config
    });
  }), A.addEventListener("click", async () => {
    var k, N, x, F, D, j, R, W, G, q;
    const L = $p(E);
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
        if (ue && (ie = await iI(), !ie)) {
          A.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: L,
          config: B,
          replaceExisting: ie
        }), u(), P("LightCriteria | Mapping criteria retargeted", {
          mappingId: Z,
          categories: L,
          replaced: ie,
          configColor: ((x = B == null ? void 0 : B.config) == null ? void 0 : x.color) ?? null
        }), (D = (F = ui.notifications) == null ? void 0 : F.info) == null || D.call(
          F,
          w(
            "EIDOLON.LightCriteria.MappingCriteriaUpdated",
            "Updated mapping criteria for the selected mapping."
          )
        );
      } else
        await i.saveMapping({
          categories: L,
          config: B
        }), u(), P("LightCriteria | Mapping saved from editor", {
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
      }), d(l.selectedMapping), Ds({ fieldset: h, creationSection: T, createButton: y, stateEntry: l }), f();
    } catch (B) {
      dI.error("Failed to persist light criteria mapping.", B, {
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
    l != null && l.restoreConfig && Fs(e, t, l.restoreConfig), Ds({ fieldset: h, creationSection: T, createButton: y, stateEntry: l });
  }), S.addEventListener("click", async () => {
    var x, F;
    const L = l.selectedMapping;
    if (!L || L === Kf || !await rI()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const N = c();
    Nc(v, N), xc({
      switcher: m,
      emptyState: g,
      state: N
    }), d(l.selectedMapping), f(), (F = (x = ui.notifications) == null ? void 0 : x.info) == null || F.call(
      x,
      w("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
a(fI, "bindAmbientLightCriteriaEditorActions");
const Jf = Tr, Xf = $("light-criteria.update-actions");
function mI({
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
    var S, T, E, A, C, L, k, N, x, F, D, j, R, W, G, q, B, ce;
    const b = l.selectedMapping;
    if (!b) {
      (T = (S = ui.notifications) == null ? void 0 : S.warn) == null || T.call(
        S,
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
      if (b === Jf)
        await i.updateSelected(Z), u(), P("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((E = Z == null ? void 0 : Z.config) == null ? void 0 : E.color) ?? null
        }), (C = (A = ui.notifications) == null ? void 0 : A.info) == null || C.call(
          A,
          w(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = Jf;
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
        P("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((N = Z == null ? void 0 : Z.config) != null && N.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((x = ie.mappings.find((K) => (K == null ? void 0 : K.id) === b)) == null ? void 0 : x.config) ?? null : null
        });
        const de = En(ie, b), Me = _c(de || ue, o, s);
        P("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: ue.categories,
          updatedColor: ((F = Z == null ? void 0 : Z.config) == null ? void 0 : F.color) ?? null,
          storedColor: ((j = (D = de == null ? void 0 : de.config) == null ? void 0 : D.config) == null ? void 0 : j.color) ?? ((W = (R = ue.config) == null ? void 0 : R.config) == null ? void 0 : W.color) ?? null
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
      Xf.error("Failed to update light criteria mapping.", Z, {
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
    var b, S, T, E, A;
    g.disabled = !0;
    try {
      const C = $s(e, t);
      await i.setBase(C), u(), P("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = C == null ? void 0 : C.config) == null ? void 0 : b.color) ?? null
      }), (T = (S = ui.notifications) == null ? void 0 : S.info) == null || T.call(
        S,
        w(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (C) {
      Xf.error("Failed to store base light criteria state.", C, {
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
a(mI, "bindAmbientLightCriteriaUpdateActions");
function hI({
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
  }, "syncStatusAndControls"), y = /* @__PURE__ */ a((...S) => {
    d.refreshMappingSelector(...S), h = d.getCurrentState();
  }, "refreshMappingSelector"), v = /* @__PURE__ */ a(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ a(() => h, "getCurrentState");
  uI({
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
  }), mI({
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
  }), y(f.selectedMapping), fI({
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
a(hI, "bindAmbientLightCriteriaPanelCommandActions");
function gI({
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
    updateMappingButton: S,
    editCriteriaButton: T,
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
    }), oI(c, {
      state: A,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ a(() => {
    sI({
      mappingSelect: g,
      applyMappingButton: y,
      updateMappingButton: S,
      editCriteriaButton: T,
      removeMappingButton: E,
      actionsMenu: v,
      state: A
    });
  }, "syncSwitcher"), D = /* @__PURE__ */ a((R = C.selectedMapping) => {
    const W = KL(f), G = Array.isArray(A == null ? void 0 : A.mappings) ? A.mappings : [], q = kL(G, W, r), B = Object.keys(W).length;
    C.mappingFilters = W, m.disabled = B === 0, lI(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), cI(
      g,
      A,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), C.selectedMapping = g.value ?? "", t.selectMapping(C.selectedMapping), F(), v.classList.contains("is-disabled") && k();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ a(() => {
    b.addEventListener("click", (R) => {
      v.classList.contains("is-disabled") && (R.preventDefault(), k());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const W = C.selectedMapping;
        D(W), C.selectedMapping !== W && t.persistSelectedMapping().then(() => {
          N();
        });
      });
    }), m.addEventListener("click", () => {
      JL(f);
      const R = C.selectedMapping;
      D(R), d.open = !1, C.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        N();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: C.selectedMapping } = t.selectMapping(g.value ?? "")), F(), t.persistSelectedMapping().then(() => {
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
    syncSwitcher: F,
    refreshMappingSelector: D,
    bindSelectionEvents: j
  };
}
a(gI, "createAmbientLightCriteriaPanelSession");
function pI({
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
  const h = gI({
    app: e,
    controller: s,
    elements: l,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d
  }), m = h.getCurrentState();
  P("LightCriteria | Controls injected", {
    sceneId: (o == null ? void 0 : o.id) ?? null,
    lightId: (r == null ? void 0 : r.id) ?? null,
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    categories: c.length
  }), h.bindSelectionEvents(), hI({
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
a(pI, "bindAmbientLightCriteriaPanelActions");
const Qf = /* @__PURE__ */ new WeakMap(), yI = Tr, Jp = $("light-criteria.controls");
function bI() {
  Hooks.on("renderAmbientLightConfig", vI), P("LightCriteria | AmbientLightConfig controls registered");
}
a(bI, "registerAmbientLightCriteriaControls");
function vI(e, t) {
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
    SI(e, i);
  } catch (i) {
    Jp.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    yr();
  }
}
a(vI, "handleAmbientLightConfigRender");
function SI(e, t) {
  var Me;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Me = t == null ? void 0 : t.closest) == null ? void 0 : Me.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = TI(e);
  if (!r) return;
  const o = EI(r);
  P("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = s ? yg(s) : [], c = l.filter(
    (K) => Array.isArray(K == null ? void 0 : K.values) && K.values.length > 0
  ), u = aI(l), d = l.map((K) => typeof (K == null ? void 0 : K.id) == "string" ? K.id : null).filter((K) => !!K), f = o ?? r, h = s ? Oe(s) : [];
  let m = Xg(f);
  const g = pC(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, Qg(f, g).catch((K) => {
    Jp.warn("Failed to persist migrated light criteria keys.", { error: K });
  })), P("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((K) => {
      var Lr, uf;
      return {
        id: K.id,
        key: K.key,
        hasColor: !!((uf = (Lr = K.config) == null ? void 0 : Lr.config) != null && uf.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((K) => K.remove());
  const {
    fieldset: v,
    switcherRegion: b,
    switcher: S,
    switcherEmptyState: T,
    makeDefaultButton: E,
    createButton: A,
    statusLine: C,
    filterDetails: L,
    filterGrid: k,
    filterMeta: N,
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
  } = ZL({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), v.hidden = !0, VL({
    app: e,
    fieldset: v,
    homeContainer: i,
    registry: Qf
  }), requestAnimationFrame(() => {
    var K;
    (K = e.setPosition) == null || K.call(e, { height: "auto" });
  });
  const ie = o ?? r, de = ML({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: yI
  });
  pI({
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
      switcherEmptyState: T,
      makeDefaultButton: E,
      createButton: A,
      statusLine: C,
      filterDetails: L,
      filterGrid: k,
      filterMeta: N,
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
    managerDialogs: Qf
  });
}
a(SI, "enhanceAmbientLightConfig");
function TI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(TI, "getAmbientLightDocument");
function EI(e) {
  return Mp(e, "lights");
}
a(EI, "getPersistedAmbientLightDocument");
const CI = $("light-criteria"), wI = le("light-criteria", { logger: CI });
function LI() {
  return wI.run(() => {
    bI();
  });
}
a(LI, "registerLightCriteriaHooks");
LI();
const rl = "__eidolon_default__";
function II({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = rl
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
      const S = En(i, b);
      return S ? (o = S.id, r = S.id, S) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"),
    setBase: /* @__PURE__ */ a(async (b) => (i = await Ff(e, b), r = n, o = null, s()), "setBase"),
    saveMapping: /* @__PURE__ */ a(async ({ categories: b, config: S }) => (i = o ? await yC(e, o, b, S) : await Df(e, b, S), r = o || (Ps(i, b) ?? ""), o = null, s()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ a(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = En(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const b = await Pp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: vC,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (b) => {
      if (r === n)
        i = await Ff(e, b);
      else if (r) {
        const S = En(i, r);
        if (!S) return s();
        i = await Df(e, S.categories, b, {
          label: S.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await bC(e, r), r = Mc(i, { baseSelectValue: n }), o = null), s()), "removeSelected")
  };
}
a(II, "createWallCriteriaPanelController");
function Ml(e, t) {
  var r;
  const n = sg(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return Sr({
    door: n.door ?? i.door,
    ds: n.ds ?? i.ds,
    dir: n.dir ?? i.dir,
    light: n.light ?? i.light,
    move: n.move ?? i.move,
    sight: n.sight ?? i.sight,
    sound: n.sound ?? i.sound,
    threshold: n.threshold ?? i.threshold,
    flags: kI(n, i)
  });
}
a(Ml, "captureWallFormConfig");
function kI(e, t) {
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
a(kI, "captureWallCriteriaFlags");
function AI(e, t) {
  const n = Xp(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && OI(o, r);
  }
}
a(AI, "applyWallConfigToForm");
function OI(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(OI, "applyValueToControl");
function Xp(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? Xp(r, o, n) : n[o] = r;
  }
  return n;
}
a(Xp, "flattenObject");
const Qp = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function MI({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  Dp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: w("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: Qp
  });
}
a(MI, "ensureWallCriteriaManagerHeaderButton");
function NI({ app: e, fieldset: t, registry: n }) {
  ed({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: Qp
  });
}
a(NI, "openWallCriteriaManagerDialog");
const Zp = rl;
function _I({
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
  } = jp({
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
  } = Wp({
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
  }), v = y.update, b = y.editCriteria, S = y.remove, {
    section: T,
    categoryList: E,
    saveButton: A,
    cancelButton: C
  } = Up(i, {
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
  return qp(r, {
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
  }), r.appendChild(T), {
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
    creationSection: T,
    categoryList: E,
    saveMappingButton: A,
    cancelMappingButton: C
  };
}
a(_I, "createWallCriteriaPanelElements");
function xI(e, t) {
  Bp(e, t, {
    baseReadyLabel: w("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: w("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ a((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
a(xI, "updateWallCriteriaStatus");
function PI(e) {
  return Np(e, {
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(PI, "buildWallCriteriaCategoryNameLookup");
function $I(e, t, n, i, r = {}) {
  Gp(e, t, n, i, {
    baseSelectValue: Zp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: w("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: w("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a($I, "populateWallCriteriaMappingSelector");
function Zf({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  zp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: Zp
  });
}
a(Zf, "syncWallCriteriaMappingSwitcherState");
function FI({ switcher: e, emptyState: t, state: n }) {
  Yp({ switcher: e, emptyState: t, state: n });
}
a(FI, "syncWallCriteriaActiveMappingVisibility");
function em({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), Fp(n, i.categories)) : (e.beginCreate(), Zu(n)), t.hidden = !1;
}
a(em, "openWallCriteriaMappingEditor");
function Nl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), Zu(n);
}
a(Nl, "hideWallCriteriaMappingEditor");
const tm = rl;
function DI({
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
    applyButton: y,
    actionsMenu: v,
    updateButton: b,
    editCriteriaButton: S,
    removeButton: T,
    creationSection: E,
    categoryList: A,
    saveMappingButton: C,
    cancelMappingButton: L
  } = o;
  let { state: k, selectedMappingId: N } = r.snapshot();
  const x = /* @__PURE__ */ a(() => {
    ({ state: k, selectedMappingId: N } = r.snapshot()), $I(g, k, s, N, { categoryOrder: l }), N = g.value, r.selectMapping(N), xI(f, k), FI({ switcher: h, emptyState: m, state: k }), Zf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: T,
      actionsMenu: v,
      state: k
    }), E.hidden || Nl({ controller: r, creationSection: E, categoryList: A });
  }, "refresh");
  u.addEventListener("click", async () => {
    const D = Ml(t, n);
    await r.setBase(D), x();
  }), d.addEventListener("click", () => {
    em({ controller: r, creationSection: E, categoryList: A });
  }), L.addEventListener("click", () => {
    Nl({ controller: r, creationSection: E, categoryList: A });
  }), C.addEventListener("click", async () => {
    var D, j;
    try {
      const R = $p(A), W = Ml(t, n);
      await r.saveMapping({ categories: R, config: W }), Nl({ controller: r, creationSection: E, categoryList: A }), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: N } = r.selectMapping(g.value)), Zf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: T,
      actionsMenu: v,
      state: k
    });
  }), y.addEventListener("click", async () => {
    if (!N) return;
    const D = r.getSelectedConfig();
    D && (AI(t, D), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var D, j;
    try {
      const R = Ml(t, n);
      await r.updateSelected(R), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), S.addEventListener("click", () => {
    if (!N || N === tm) return;
    const D = r.beginEdit(N);
    D && (NI({ app: e, fieldset: i, registry: c }), em({ controller: r, creationSection: E, categoryList: A, mapping: D }));
  }), T.addEventListener("click", async () => {
    !N || N === tm || (await r.removeSelected(), x());
  }), x(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
a(DI, "bindWallCriteriaPanelActions");
const RI = "eidolon-wall-criteria", HI = "eidolon-wall-criteria-main-switcher", BI = rl, nm = /* @__PURE__ */ new WeakMap(), ey = $("wall-criteria.controls");
function qI() {
  Hooks.on("renderWallConfig", UI);
}
a(qI, "registerWallCriteriaControls");
function UI(e, t) {
  const n = he(t);
  if (n && (n.querySelectorAll(`.${RI}, .${HI}`).forEach((i) => i.remove()), !!Uo()))
    try {
      jI(e, n);
    } catch (i) {
      ey.error("Failed to enhance WallConfig UI.", i);
    }
}
a(UI, "handleWallConfigRender");
function jI(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = WI(e);
  if (!i) return;
  const o = VI(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, l = s ? yg(s) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = PI(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = s ? Oe(s) : [];
  let h = tp(o);
  const m = TC(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, np(o, m).catch((B) => {
    ey.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: y,
    setBaseButton: v,
    createButton: b,
    statusLine: S,
    switcher: T,
    switcherEmptyState: E,
    mappingSelect: A,
    applyButton: C,
    actionsMenu: L,
    updateButton: k,
    editCriteriaButton: N,
    removeButton: x,
    creationSection: F,
    categoryList: D,
    saveMappingButton: j,
    cancelMappingButton: R
  } = _I({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), W = GI(t);
  if (!W) return;
  W.appendChild(y), g.hidden = !0, MI({ app: e, fieldset: g, homeContainer: W, registry: nm });
  const G = II({
    wallDocument: o,
    initialState: h,
    baseSelectValue: BI
  });
  DI({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: v,
      createButton: b,
      statusLine: S,
      switcher: T,
      switcherEmptyState: E,
      mappingSelect: A,
      applyButton: C,
      actionsMenu: L,
      updateButton: k,
      editCriteriaButton: N,
      removeButton: x,
      creationSection: F,
      categoryList: D,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: nm
  });
}
a(jI, "enhanceWallConfig");
function WI(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
a(WI, "getWallDocument");
function VI(e) {
  return Mp(e, "walls");
}
a(VI, "getPersistedWallDocument");
function GI(e) {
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
a(GI, "findMountPoint$2");
const zI = $("wall-criteria"), YI = le("wall-criteria", { logger: zI });
function KI() {
  return YI.run(() => {
    qI();
  });
}
a(KI, "registerWallCriteriaHooks");
KI();
const Pc = /* @__PURE__ */ new Map();
let $c = !1;
const Rs = $("socket");
function nd(e, t) {
  Pc.has(e) && Rs.warn("Socket handler already registered; overwriting.", { type: e }), Pc.set(e, t);
}
a(nd, "registerSocketHandler");
function Fc(e, t) {
  if (!$c) {
    Rs.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${_}`, { type: e, payload: t });
}
a(Fc, "emitSocket");
function JI() {
  $c || (game.socket.on(`module.${_}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Pc.get(t);
    i ? i(n) : Rs.warn("No socket handler for message type.", { type: t });
  }), $c = !0, Rs.info("Socket initialized.", { channel: `module.${_}` }));
}
a(JI, "initializeSocket");
const ty = "tween", ny = "tween-sequence", Dc = "tween-sequence-cancel", se = Object.freeze({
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
}), Hs = /* @__PURE__ */ new Map(), XI = $("tween.registry");
function gt({ type: e, execute: t, validate: n }) {
  Hs.has(e) && XI.warn("Tween type already registered; overwriting.", { type: e }), Hs.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
a(gt, "registerTweenType");
function Er(e) {
  return Hs.get(e);
}
a(Er, "getTweenType");
function QI(e, t = {}) {
  const n = Er(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
a(QI, "validateTweenEntry");
function Rc() {
  return [...Hs.keys()];
}
a(Rc, "listTweenTypes");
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
function id() {
  return ["linear", "easeInOutCosine", ...Object.keys(Hi)];
}
a(id, "listEasingNames");
function Bs(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
a(Bs, "srgbToLinear");
function Bi(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
a(Bi, "linearToSrgb");
function im(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * s - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * s + 0.7827717662 * l - 0.808675766 * c
  ];
}
a(im, "linearRgbToOklab");
function ZI(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
a(ZI, "oklabToLinearRgb");
function qs(e) {
  return [e.r, e.g, e.b];
}
a(qs, "colorToRgb");
function iy(e, t, n) {
  const i = /* @__PURE__ */ a((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ a((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
a(iy, "rgbToHex");
function e0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = s + (u - s) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
a(e0, "interpolateHsl");
function t0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = qs(e).map(Bs), [s, l, c] = qs(t).map(Bs), u = Bi(i + (s - i) * n), d = Bi(r + (l - r) * n), f = Bi(o + (c - o) * n);
  return iy(u, d, f);
}
a(t0, "interpolateRgb");
function n0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = qs(e).map(Bs), [s, l, c] = qs(t).map(Bs), [u, d, f] = im(i, r, o), [h, m, g] = im(s, l, c), y = 0.02, v = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let S, T, E;
  if (v < y || b < y)
    S = u + (h - u) * n, T = d + (m - d) * n, E = f + (g - f) * n;
  else {
    const k = Math.atan2(f, d);
    let x = Math.atan2(g, m) - k;
    x > Math.PI && (x -= 2 * Math.PI), x < -Math.PI && (x += 2 * Math.PI), S = u + (h - u) * n;
    const F = v + (b - v) * n, D = k + x * n;
    T = F * Math.cos(D), E = F * Math.sin(D);
  }
  const [A, C, L] = ZI(S, T, E);
  return iy(Bi(A), Bi(C), Bi(L));
}
a(n0, "interpolateOklch");
const Hc = {
  hsl: e0,
  rgb: t0,
  oklch: n0
};
function rd(e = "hsl") {
  return Hc[e] ?? Hc.hsl;
}
a(rd, "getInterpolator");
function ar() {
  return Object.keys(Hc);
}
a(ar, "listInterpolationModes");
const rm = $("tween.executor.light-color");
function i0(e) {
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
a(i0, "validate$7");
async function r0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return rm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = He(d), y = o != null, v = s != null, b = y ? rd(l) : null, S = y ? i.fromString(o) : null;
  if (y && !S.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function T(A) {
    var W, G;
    if (m != null && m.aborted) return !1;
    const C = await fromUuid(A);
    if (!C) return !1;
    const L = C.object;
    if (!L) return !1;
    let k;
    if (y) {
      const q = (W = C.config) == null ? void 0 : W.color;
      q != null && q.valid || rm.warn("Source color invalid; using white.", { id: A }), k = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const N = v ? ((G = C._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, x = { t: 0 }, F = `ambient-hue-tween:${A}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const D = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ a((q) => {
      const B = {};
      y && (B.color = b(k, S, q)), v && (B.alpha = N + (s - N) * q), C.updateSource({ config: B }), L.initializeLightSource();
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
      y && (q.color = S.toHTML()), v && (q.alpha = s), C.updateSource({ config: q }), L.initializeLightSource();
    }
    if (f && R !== !1 && C.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      y && (q.color = k.toHTML(), B["config.color"] = S.toHTML()), v && (q.alpha = N, B["config.alpha"] = s), C.updateSource({ config: q }), await C.update(B);
    }
    return R !== !1;
  }
  return a(T, "animateOne"), (await Promise.all(c.map(T))).every(Boolean);
}
a(r0, "execute$7");
function o0() {
  gt({ type: "light-color", execute: r0, validate: i0 });
}
a(o0, "registerLightColorTween");
const s0 = $("tween.executor.light-state"), Zt = /* @__PURE__ */ new WeakMap();
function a0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
a(a0, "validate$6");
async function l0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return s0.warn("Empty uuid array; nothing to animate."), !0;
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
    const S = Zt.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((C = y._source.config) == null ? void 0 : C.alpha) ?? 0.5
    };
    if (Zt.set(y, S), P(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(S)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(L = y._source.config) == null ? void 0 : L.alpha}`), r && !S.hidden || !r && S.hidden)
      return Zt.delete(y), !0;
    const T = S.alpha, E = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, A = /* @__PURE__ */ a((x) => {
      y.updateSource({ config: { alpha: x } }), v.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), v.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const x = { t: 0 };
      E > 0 && (x.t = E / s, A(T * x.t));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => A(T * x.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: T } }), await y.update({ hidden: !1 }), P(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(k = y._source.config) == null ? void 0 : k.alpha}`), Zt.delete(y)) : F === !1 || Zt.delete(y), F !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: S.alpha } }), v.initializeLightSource();
      const x = { t: 0 };
      E > 0 && (x.t = E / s, A(T * (1 - x.t)));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => A(T * (1 - x.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: T } }), v.initializeLightSource(), P(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(N = y._source.config) == null ? void 0 : N.alpha}`), Zt.delete(y)) : F === !1 || (y.updateSource({ hidden: !0, config: { alpha: T } }), v.initializeLightSource(), Zt.delete(y)), F !== !1;
    }
  }
  return a(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
a(l0, "execute$6");
function c0() {
  gt({ type: "light-state", execute: l0, validate: a0 });
}
a(c0, "registerLightStateTween");
const om = $("tween.executor.tile-prop");
function ol(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(ol, "validate$5");
async function sl(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, s = Array.isArray(i) ? i : [i];
  if (s.length === 0)
    return om.warn("Empty uuid array; nothing to animate."), !0;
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
    const S = foundry.utils.getProperty(v._source, r);
    if (typeof S != "number")
      return om.warn("Source value is not numeric; skipping.", {
        id: y,
        attribute: r,
        sourceType: typeof S
      }), !1;
    const T = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(T), f && f.addEventListener("abort", () => {
      n.terminateAnimation(T);
    }, { once: !0 });
    const E = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, A = /* @__PURE__ */ a((k) => {
      const N = S + (o - S) * k;
      v.updateSource(foundry.utils.expandObject({ [r]: N })), b.refresh();
    }, "applyFrame"), C = { t: 0 };
    E > 0 && (C.t = E / l, A(C.t));
    const L = await n.animate(
      [{ parent: C, attribute: "t", to: 1 }],
      {
        name: T,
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
      v.updateSource(foundry.utils.expandObject({ [r]: S })), await v.update({ [r]: o });
    }
    return L !== !1;
  }
  return a(m, "animateOne"), (await Promise.all(s.map(m))).every(Boolean);
}
a(sl, "execute$5");
function u0() {
  gt({ type: "tile-prop", execute: sl, validate: ol });
}
a(u0, "registerTilePropTween");
const sm = $("tween.executor.particles-prop");
function d0(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(d0, "validate$4");
async function f0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return sm.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return sm.warn("Current particle property value is not numeric; skipping.", {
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
a(f0, "execute$4");
function m0() {
  gt({ type: "particles-prop", execute: f0, validate: d0 });
}
a(m0, "registerParticlesPropTween");
function od(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== se.ABORT && e.errorPolicy !== se.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  ry(e.timeline, "timeline", 0);
}
a(od, "validateSequenceJSON");
function ry(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      h0(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      g0(r, o);
      continue;
    }
    if (r.await !== void 0) {
      p0(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      y0(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      b0(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
a(ry, "validateSegmentsJSON");
function h0(e, t) {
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
a(h0, "validateStepSegmentJSON");
function g0(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
a(g0, "validateDelaySegmentJSON");
function p0(e, t) {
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
a(p0, "validateAwaitSegmentJSON");
function y0(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
a(y0, "validateEmitSegmentJSON");
function b0(e, t, n) {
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
    ry(s, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
a(b0, "validateParallelSegmentJSON");
function oy(e) {
  od(e), sy(e.timeline, "timeline");
}
a(oy, "validateSequenceSemantics");
function sy(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          QI(s.type, s.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        sy(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
a(sy, "validateSegmentsSemantics");
var an, lo, co, uo, fo, mo, Vi;
const Jd = class Jd {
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
    I(this, an, t), I(this, uo, new Promise((n) => {
      I(this, lo, n);
    })), I(this, fo, new Promise((n) => {
      I(this, co, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, uo);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, fo);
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
    return p(this, Vi) ? p(this, Vi).status : this.cancelled ? "cancelled" : "running";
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
    if (p(this, mo)) return;
    I(this, mo, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    I(this, Vi, n), p(this, lo).call(this, n.status === "completed"), p(this, co).call(this, n);
  }
};
an = new WeakMap(), lo = new WeakMap(), co = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), mo = new WeakMap(), Vi = new WeakMap(), a(Jd, "TimelineHandle");
let Bc = Jd;
var Kn, Gi, Jn;
const Xd = class Xd {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    O(this, Kn, /* @__PURE__ */ new Map());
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
    p(this, Gi).add(t);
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
    return p(this, Jn) ? Promise.reject(new Error("EventBus destroyed")) : p(this, Gi).has(t) ? Promise.resolve() : new Promise((i, r) => {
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
    I(this, Jn, !0), p(this, Kn).clear(), p(this, Gi).clear();
  }
};
Kn = new WeakMap(), Gi = new WeakMap(), Jn = new WeakMap(), a(Xd, "EventBus");
let qc = Xd;
var we, ln, ho, go;
const Qd = class Qd {
  constructor(t) {
    O(this, we);
    O(this, ln, []);
    O(this, ho, null);
    O(this, go, null);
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
    return I(this, ho, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return I(this, go, t), this;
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
      before: p(this, ho),
      after: p(this, go)
    };
  }
};
we = new WeakMap(), ln = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), a(Qd, "StepBuilder");
let Uc = Qd;
const ay = /* @__PURE__ */ new Map();
function al(e, t) {
  ay.set(e, t);
}
a(al, "registerAwaitProvider");
function ly(e, t) {
  const n = ay.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
a(ly, "createAwaitPromise");
al("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
al("click", (e, t) => new Promise((n, i) => {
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
al("keypress", (e, t) => new Promise((n, i) => {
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
function v0({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = Er(e.type);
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
a(v0, "createTimelineEntryPromise");
function Xe(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: An.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
a(Xe, "cancelledTimelineOutcome");
function Fn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: An.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
a(Fn, "failedTimelineOutcome");
function am(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
a(am, "drainDetachedTimelinePromises");
const S0 = $("tween.timeline.hooks");
async function T0(e, t, n, { errorPolicy: i = se.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Fn(r, t, n ?? void 0);
    return i === se.CONTINUE && S0.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
a(T0, "runTimelineHook");
function E0({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = se.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: s, overflow: l } = e, c = o.length, u = s === "all" ? c : s === "any" ? 1 : s, d = o.map(() => C0(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((y) => {
    let v = !1;
    const b = /* @__PURE__ */ a(() => {
      if (v) return;
      if (f >= u) {
        v = !0, S(), y(null);
        return;
      }
      const T = c - f - h;
      if (f + T >= u) return;
      v = !0, S();
      const E = L0(u, f, h);
      i === se.ABORT ? y(E) : (t.errors.push(E), t.errors.push(...I0(m)), y(null));
    }, "checkJoin"), S = /* @__PURE__ */ a(() => {
      l === "cancel" && k0(d, m), A0(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((T, E) => {
      const A = w0(t, d[E].signal, n);
      return r(T, A).then((C) => {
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
a(E0, "executeParallelTimelineSegment");
function C0(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
a(C0, "createBranchAbortController");
function w0(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
a(w0, "createBranchContext");
function L0(e, t, n) {
  return Fn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    ct.PARALLEL
  );
}
a(L0, "buildImpossibleJoinFailure");
function I0(e) {
  return e.filter((t) => t && t.status === An.FAILED);
}
a(I0, "getFailedBranchResults");
function k0(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
a(k0, "abortUnfinishedBranches");
function A0(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
a(A0, "detachUnfinishedBranches");
function lm(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
a(lm, "cancellableDelay");
function O0(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ a(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
a(O0, "waitForStepPromises");
const _l = $("tween.timeline");
var po, Le, yo, me, Wc, cy, uy, dy, fy, my, ps;
const Zd = class Zd {
  constructor({ segments: t, errorPolicy: n = se.ABORT, beforeAll: i = null } = {}) {
    O(this, me);
    O(this, po);
    O(this, Le);
    O(this, yo);
    I(this, po, Array.isArray(t) ? t : []), I(this, Le, n), I(this, yo, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Xe(n.signal.reason);
      const i = await M(this, me, ps).call(this, p(this, yo), ct.BEFORE_ALL, null);
      if (i) {
        if (p(this, Le) === se.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, me, Wc).call(this, p(this, po), n);
      if (r)
        return am(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const s of o)
          if (s.status === "rejected") {
            const l = Fn(s.reason, ct.ENTRY);
            if (p(this, Le) === se.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Xe(n.signal.reason) : {
        status: An.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return am(n.detachedPromises), n.signal.aborted ? Xe(n.signal.reason) : (_l.error("Timeline execution failed.", i), Fn(i, ct.RUNTIME));
    }
  }
};
po = new WeakMap(), Le = new WeakMap(), yo = new WeakMap(), me = new WeakSet(), Wc = /* @__PURE__ */ a(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, me, cy).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, me, uy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, me, dy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, me, my).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const s = await M(this, me, fy).call(this, o, n, i, r);
    if (s != null && s.status) return s;
    r += (s == null ? void 0 : s.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), cy = /* @__PURE__ */ a(async function(t, n) {
  try {
    return await lm(t.ms, n.signal), null;
  } catch {
    return Xe(n.signal.reason);
  }
}, "#executeDelaySegment"), uy = /* @__PURE__ */ a(async function(t, n) {
  try {
    let i = ly(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      lm(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    const r = Fn(i, ct.AWAIT);
    if (p(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), dy = /* @__PURE__ */ a(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Fn(i, ct.EMIT);
    if (p(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), fy = /* @__PURE__ */ a(async function(t, n, i, r) {
  const { entries: o, before: s, after: l } = t.data, c = await M(this, me, ps).call(this, s, ct.BEFORE_STEP, i);
  if (c)
    return p(this, Le) === se.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Xe(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = v0({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Fn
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
  const f = await O0(u, n.signal);
  if (f === null) return Xe(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (p(this, Le) === se.ABORT) return m.failure;
      n.errors.push(m.failure), _l.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, me, ps).call(this, l, ct.AFTER_STEP, i);
  if (h) {
    if (p(this, Le) === se.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Xe(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), my = /* @__PURE__ */ a(async function(t, n, i = 0) {
  return E0({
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
ps = /* @__PURE__ */ a(function(t, n, i) {
  return T0(t, n, i, { errorPolicy: p(this, Le) });
}, "#runHook"), a(Zd, "TimelineExecutionController");
let jc = Zd;
const Ni = /* @__PURE__ */ new Map();
function M0(e, t) {
  const n = Ni.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Ni.set(e, t), t.finished.then(() => {
    Ni.get(e) === t && Ni.delete(e);
  });
}
a(M0, "registerTimeline");
function hy(e) {
  const t = Ni.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
a(hy, "cancelTimeline");
function N0(e) {
  return Ni.get(e);
}
a(N0, "getTimeline");
function gy(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => gy(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(_0(n.data.entries));
  return t;
}
a(gy, "serializeTimelineSegments");
function _0(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
a(_0, "serializeStepEntries");
function x0(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return P0({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((s) => {
    const l = n();
    return s(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
a(x0, "buildParallelSegment");
function P0({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
a(P0, "validateParallelOptions");
function $0(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
a($0, "createTimelineAbortController");
function F0(e, {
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
    r == null || r(), t && n && s(Dc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && s(Dc, {
    name: n,
    reason: "failed"
  });
}
a(F0, "notifyTimelineRunOutcome");
var nt, Xn, it, cn, bo, vo, So, To, rt, Pt;
const Da = class Da {
  constructor() {
    O(this, rt);
    O(this, nt, null);
    O(this, Xn, se.ABORT);
    O(this, it, []);
    O(this, cn, null);
    O(this, bo, null);
    O(this, vo, null);
    O(this, So, null);
    O(this, To, null);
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
    return M(this, rt, Pt).call(this), I(this, cn, new Uc(this)), p(this, cn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, rt, Pt).call(this), p(this, it).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, rt, Pt).call(this), p(this, it).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, rt, Pt).call(this), p(this, it).push({ kind: "emit", signal: t }), this;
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
    return M(this, rt, Pt).call(this), p(this, it).push(x0(t, n, {
      createTimeline: /* @__PURE__ */ a(() => new Da(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return I(this, bo, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return I(this, vo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return I(this, So, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return I(this, To, t), this;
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
    M(this, rt, Pt).call(this);
    const n = $0(t.signal), i = new Bc(n);
    p(this, nt) && M0(p(this, nt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && p(this, nt) && Fc(ny, {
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
      beforeAll: p(this, bo)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), F0(d, {
        broadcast: r,
        name: p(this, nt),
        onComplete: p(this, vo),
        onCancel: p(this, So),
        onError: p(this, To),
        emitSocket: Fc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, rt, Pt).call(this);
    const t = { timeline: gy(p(this, it)) };
    return p(this, nt) && (t.name = p(this, nt)), p(this, Xn) !== se.ABORT && (t.errorPolicy = p(this, Xn)), t;
  }
  get _segmentsForBranch() {
    return p(this, it);
  }
  _finalizeCurrentStepForBranch() {
    M(this, rt, Pt).call(this);
  }
};
nt = new WeakMap(), Xn = new WeakMap(), it = new WeakMap(), cn = new WeakMap(), bo = new WeakMap(), vo = new WeakMap(), So = new WeakMap(), To = new WeakMap(), rt = new WeakSet(), Pt = /* @__PURE__ */ a(function() {
  p(this, cn) && (p(this, it).push({ kind: "step", data: p(this, cn).finalize() }), I(this, cn, null));
}, "#finalizeCurrentStep"), a(Da, "TweenTimeline");
let Us = Da;
function sd(e, t = {}) {
  od(e), t.validateSemantics && oy(e);
  const n = new Us();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), py(e.timeline, n), n;
}
a(sd, "compileSequence");
function py(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (s) => py(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
a(py, "compileSegments");
function D0(e) {
  od(e), oy(e);
}
a(D0, "validate$3");
async function R0(e, t = {}) {
  return sd(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
a(R0, "execute$3");
function H0() {
  gt({ type: "sequence", execute: R0, validate: D0 });
}
a(H0, "registerSequenceTween");
function B0(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
a(B0, "validate$2");
async function q0(e, t = {}) {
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
a(q0, "execute$2");
function U0() {
  gt({ type: "camera-pan", execute: q0, validate: B0 });
}
a(U0, "registerCameraPanTween");
const cm = $("tween.executor.tile-tint");
function j0(e) {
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
a(j0, "validate$1");
async function W0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return cm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = He(u), g = rd(s), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function v(S) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const T = await fromUuid(S);
    if (!T) return !1;
    const E = T.object;
    if (!E) return !1;
    const A = ((R = (j = T._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", C = i.fromString(A);
    C.valid || cm.warn("Source tint invalid; using white.", { id: S, sourceTint: A });
    const L = C.valid ? C : i.fromString("#ffffff"), k = { t: 0 }, N = `tile-tint-tween:${S}`;
    n.terminateAnimation(N), h && h.addEventListener("abort", () => {
      n.terminateAnimation(N);
    }, { once: !0 });
    const x = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ a((W) => {
      const G = g(L, y, W);
      T.updateSource({ texture: { tint: G } }), E.refresh();
    }, "applyFrame");
    x > 0 && (k.t = x / c, F(k.t));
    const D = await n.animate(
      [{ parent: k, attribute: "t", to: 1 }],
      {
        name: N,
        duration: c,
        easing: m,
        time: x,
        ontick: /* @__PURE__ */ a(() => F(k.t), "ontick")
      }
    );
    if (D !== !1) {
      if (h != null && h.aborted) return !1;
      T.updateSource({ texture: { tint: y.toHTML() } }), E.refresh();
    }
    if (d && D !== !1 && T.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      T.updateSource({ texture: { tint: L.toHTML() } }), await T.update({ "texture.tint": y.toHTML() });
    }
    return D !== !1;
  }
  return a(v, "animateOne"), (await Promise.all(l.map(v))).every(Boolean);
}
a(W0, "execute$1");
function V0() {
  gt({ type: "tile-tint", execute: W0, validate: j0 });
}
a(V0, "registerTileTintTween");
function G0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
a(G0, "validate");
async function z0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, y = He(f), v = o * r, b = s * r, S = l - v / 2, T = c - b / 2;
  async function E(C) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(C);
    if (!L) return !1;
    const k = L.object;
    if (!k) return !1;
    const N = L._source.width, x = L._source.height, F = L._source.x, D = L._source.y, j = `tile-scale-tween:${C}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, W = /* @__PURE__ */ a((B) => {
      const ce = N + (v - N) * B, Z = x + (b - x) * B, ue = F + (S - F) * B, ie = D + (T - D) * B;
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
      L.updateSource({ width: v, height: b, x: S, y: T }), k.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: N, height: x, x: F, y: D }), await L.update({ width: v, height: b, x: S, y: T });
    }
    return q !== !1;
  }
  return a(E, "animateOne"), (await Promise.all(u.map(E))).every(Boolean);
}
a(z0, "execute");
function Y0() {
  gt({ type: "tile-scale", execute: z0, validate: G0 });
}
a(Y0, "registerTileScaleTween");
const K0 = $("tween.dispatcher");
async function J0(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = Er(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Rc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, l = Date.now();
  return Fc(ty, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: l });
}
a(J0, "dispatchTween");
function X0(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, l = Er(t);
  if (!l) {
    K0.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
a(X0, "handleTweenSocketMessage");
const js = $("tween"), Q0 = le("tween", { logger: js });
o0();
c0();
u0();
m0();
H0();
U0();
V0();
Y0();
gt({ type: "token-prop", execute: sl, validate: ol });
gt({ type: "drawing-prop", execute: sl, validate: ol });
gt({ type: "sound-prop", execute: sl, validate: ol });
nd(ty, X0);
nd(ny, Z0);
nd(Dc, ek);
function Z0(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    js.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    sd(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    js.error("Failed to run received tween sequence.", i);
  }
}
a(Z0, "handleSequenceSocketMessage");
function ek(e) {
  const { name: t } = e ?? {};
  t && hy(t);
}
a(ek, "handleSequenceCancelMessage");
function tk() {
  return Q0.run(() => {
    Hooks.once("ready", () => {
      JI();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: J0,
        types: Rc,
        Timeline: Us,
        ErrorPolicy: se,
        compileSequence: sd,
        cancelTimeline: hy,
        getTimeline: N0
      }, js.info("Tween API registered.", { types: Rc() });
    });
  });
}
a(tk, "registerTweenHooks");
tk();
const nk = $("cinematic.state-allowlist"), ik = {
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
}, rk = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function um(e) {
  return ik[e] ?? null;
}
a(um, "getAllowedStateProps");
function xl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : nk.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
a(xl, "filterOverrides");
const dm = $("cinematic.state-controller");
function ok(e, t) {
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
a(ok, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = xl(s, rk, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = um(d);
          if (!f) {
            dm.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = xl(s, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = um(c);
        if (!u) {
          dm.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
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
let sk = 0;
const Bn = $("cinematic.sound");
async function ak(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Bn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const s = t || `__auto_${++sk}`, l = {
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
a(ak, "playLocalSound");
function Vc(e) {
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
a(Vc, "stopCinematicSound");
function lk() {
  var e, t;
  for (const [n, i] of Ur)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Bn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Ur.clear();
}
a(lk, "stopAllCinematicSounds");
const ck = $("cinematic.tween-compiler"), uk = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, dk = /* @__PURE__ */ new Set(["easing"]), fk = /* @__PURE__ */ new Set(["type", "target"]);
function mk(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
a(mk, "resolveTweenTargetParams");
function yy(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return ck.warn("Tween entry missing type; skipping."), null;
  const o = mk(i, t);
  if (o === null) return null;
  const s = { ...o }, l = {}, c = uk[n];
  for (const [u, d] of Object.entries(r))
    fk.has(u) || (dk.has(u) ? l[u] = d : (c != null && c.has(u), s[u] = d));
  return { type: n, params: s, opts: l };
}
a(yy, "compileTween");
const On = $("cinematic.timeline-compiler");
function hk(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, l = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw On.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), vy(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
a(hk, "buildTimeline");
function by(e, t) {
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
        (n = r.parallel) != null && n.branches && by(r.parallel.branches, t);
      }
}
a(by, "applyParallelStatesForSkip");
function vy(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && s < r) continue;
      gk(l.sound, t);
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
        by(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => vy(d, f, n));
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
      pk(l, n);
      continue;
    }
    yk(l, t, n, s, o);
  }
}
a(vy, "compileCinematicEntries");
function gk(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    ak(e);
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
a(gk, "compileSoundEntry");
function pk(e, t) {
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
a(pk, "applySkippedStepState");
function yk(e, t, n, i, r) {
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
    const c = yy(l, n);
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
a(yk, "compileTweenStep");
const bk = ["tag", "tag-all", "id", "tags-any", "tags-all"], vk = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function ad(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of bk)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = vk.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
a(ad, "parseSelector");
function Sk(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
a(Sk, "buildSelector");
function Sy(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
a(Sy, "buildTagSelector");
const ld = $("placeable-picker.resolver");
function ll(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
a(ll, "normalizePlaceable");
function Ty() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
a(Ty, "getTaggerAPI");
function Mn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = ad(e);
  switch (i.type) {
    case "special":
      return Tk(i.value);
    case "tag":
      return fm(i.value, n);
    case "tag-all":
      return fm(i.value, n);
    case "id":
      return Ek(i.value, n);
    case "tags-any":
      return mm(i.value, n, !0);
    case "tags-all":
      return mm(i.value, n, !1);
    case "uuid":
      return Ck(i.value);
    default:
      return null;
  }
}
a(Mn, "resolveSelector");
function Tk(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return ld.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
a(Tk, "resolveSpecial");
function fm(e, t, n) {
  const i = Ty();
  if (!i)
    return ld.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = ll(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(fm, "resolveTag");
function Ek(e, t) {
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
      const o = ll(r);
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
a(Ek, "resolveById");
function mm(e, t, n) {
  const i = Ty();
  if (!i)
    return ld.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const s of r) {
    const l = ll(s);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((s) => s.doc),
    placeables: o
  };
}
a(mm, "resolveMultiTag");
function Ck(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = ll(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
a(Ck, "resolveUUID");
function wk(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
a(wk, "mergeStateMapInto");
function Lk(e) {
  const t = {}, n = /* @__PURE__ */ a((i) => wk(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Gc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Gc(e.timeline, t, n);
  return t;
}
a(Lk, "gatherAllStateMaps");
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
function Ik(e) {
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
a(Ik, "collectTargetSelectors");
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
function kk(e) {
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
a(kk, "adaptResolvedCinematicTarget");
function cd(e, {
  collectSelectors: t = Ik,
  resolve: n = Mn,
  logger: i = console,
  moduleId: r = _
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), s = [];
  for (const c of t(e)) {
    const u = kk(n(c));
    u ? o.set(c, u) : s.push(c);
  }
  return s.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${s.length} unresolved target(s): ${s.join(", ")}`)), { targets: o, unresolved: s };
}
a(cd, "resolveAllTargets");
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
      if (_i(s.before, `${l}.before`, i), _i(s.after, `${l}.after`, i), s.tweens)
        for (let c = 0; c < s.tweens.length; c++)
          Ak(s.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
a(Yc, "validateCinematicEntries");
function Ak(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = Er(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = yy(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
a(Ak, "validateCinematicTween");
function Ok(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    Mk(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      _i(r.setup, `${o}.setup`, n), _i(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Yc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    _i(e.setup, "setup", n), _i(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Yc(e.timeline, "timeline", t, n);
  return n;
}
a(Ok, "validateCinematicDeep");
function Mk(e, t) {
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
a(Mk, "validateSegmentGraph");
function Nk(e, { resolveTargets: t = cd, validate: n = Ok } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((s) => ({ path: "targets", level: "warn", message: `Unresolved target: "${s}"` })),
    ...o
  ];
}
a(Nk, "collectCinematicValidationIssues");
function _k(e, { escape: t = Ot } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
a(_k, "buildCinematicValidationDialogContent");
function xk({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = Nk
} = {}) {
  var s;
  const o = i(e);
  return o.length === 0 ? ((s = n == null ? void 0 : n.info) == null || s.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: _k(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
a(xk, "validateCinematicFromEditor");
async function Pk({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Pk, "promptUnsavedChangesAction");
async function $k({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await Pk({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
a($k, "resolveCinematicEditorClose");
async function Fk({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Fk, "promptExternalChangesAction");
async function Dk({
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
    const d = await Fk({ DialogClass: r });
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
a(Dk, "saveCinematicFromEditor");
async function Rk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
a(Rk, "playCinematicFromEditor");
async function Hk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
a(Hk, "resetCinematicTrackingFromEditor");
async function Bk({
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
a(Bk, "exportCinematicJsonFromEditor");
const Cn = 40, jr = 24, Wr = 50, hm = 50, Kc = 60, Ws = 10, Pl = 16, qk = 40, Uk = 20, jk = 90, gm = 70, pm = 8, ym = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], Ey = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, Wk = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function bm(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
a(bm, "soundIdFromPath");
function vm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
a(vm, "loadAudioDurationMs");
const Cy = "cinematic-editor__segment-node--playing", wy = "cinematic-editor__segment-node--gate-waiting";
function ud(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
a(ud, "listSegmentNodes");
function Vk(e, t) {
  return ud(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
a(Vk, "findSegmentNode");
function Sm(e, t) {
  var n;
  for (const i of ud(e))
    i.classList.toggle(Cy, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
a(Sm, "markPlayingSegment");
function Tm(e, t, n) {
  var i;
  (i = Vk(e, t)) == null || i.classList.toggle(wy, n);
}
a(Tm, "setSegmentGateWaiting");
function Gk(e) {
  for (const t of ud(e))
    t.classList.remove(Cy, wy);
}
a(Gk, "clearPlaybackSegmentClasses");
var ot, Qn, un, st, Zn, Eo, dn, zi, Co, kt, Xc, _r;
const ef = class ef {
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
    O(this, Eo);
    O(this, dn);
    O(this, zi);
    O(this, Co);
    I(this, st, t), I(this, Zn, n), I(this, Eo, i), I(this, dn, r), I(this, zi, o), I(this, Co, s);
  }
  restoreAfterRender() {
    var i;
    if (!p(this, Qn) || (Sm(p(this, st).call(this), p(this, Qn)), ((i = p(this, ot)) == null ? void 0 : i.segmentName) !== p(this, Zn).call(this))) return;
    const t = p(this, dn).call(this) - p(this, ot).startTime;
    p(this, ot).durationMs - t > 0 && M(this, kt, Xc).call(this, p(this, ot).durationMs, p(this, ot).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        I(this, Qn, t.segmentName), t.segmentName !== p(this, Zn).call(this) ? (n = p(this, Eo)) == null || n.call(this, t.segmentName) : Sm(p(this, st).call(this), t.segmentName);
        break;
      case "gate-wait":
        Tm(p(this, st).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        Tm(p(this, st).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        I(this, ot, { segmentName: t.segmentName, startTime: p(this, dn).call(this), durationMs: t.durationMs }), t.segmentName === p(this, Zn).call(this) && M(this, kt, Xc).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, kt, _r).call(this), I(this, ot, null);
        break;
      case "playback-end":
        M(this, kt, _r).call(this), I(this, ot, null), I(this, Qn, null), Gk(p(this, st).call(this));
        break;
    }
  }
  dispose() {
    M(this, kt, _r).call(this);
  }
};
ot = new WeakMap(), Qn = new WeakMap(), un = new WeakMap(), st = new WeakMap(), Zn = new WeakMap(), Eo = new WeakMap(), dn = new WeakMap(), zi = new WeakMap(), Co = new WeakMap(), kt = new WeakSet(), Xc = /* @__PURE__ */ a(function(t, n = null) {
  var u, d;
  M(this, kt, _r).call(this);
  const i = p(this, st).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const s = n ?? p(this, dn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ a(() => {
    const f = p(this, dn).call(this) - s, h = Math.min(f / t, 1), m = Wr + h * (l - Wr);
    r.style.left = `${m}px`, h < 1 && I(this, un, p(this, zi).call(this, c));
  }, "tick");
  I(this, un, p(this, zi).call(this, c));
}, "#startCursorAnimation"), _r = /* @__PURE__ */ a(function() {
  var n, i;
  p(this, un) && (p(this, Co).call(this, p(this, un)), I(this, un, null));
  const t = (i = (n = p(this, st).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), a(ef, "CinematicEditorPlaybackController");
let Jc = ef;
var ei, wo, Lo, Yi;
const tf = class tf {
  constructor({
    getApi: t = /* @__PURE__ */ a(() => {
      var r, o, s, l, c;
      return (c = (l = (s = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : s.call(o, _)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    O(this, ei, null);
    O(this, wo);
    O(this, Lo);
    O(this, Yi);
    I(this, wo, t), I(this, Lo, n), I(this, Yi, i);
  }
  bind() {
    var n, i, r, o;
    if (p(this, ei)) return;
    const t = p(this, wo).call(this);
    t != null && t.onPlaybackProgress ? (I(this, ei, t.onPlaybackProgress((s) => {
      var l;
      return (l = p(this, Lo)) == null ? void 0 : l.call(this, s);
    })), (i = (n = p(this, Yi)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = p(this, Yi)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = p(this, ei)) == null || t.call(this), I(this, ei, null);
  }
};
ei = new WeakMap(), wo = new WeakMap(), Lo = new WeakMap(), Yi = new WeakMap(), a(tf, "CinematicPlaybackSubscriptionController");
let Qc = tf;
var Ki, Ji, Xi, Io;
const nf = class nf {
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
    O(this, Ki, null);
    O(this, Ji);
    O(this, Xi);
    O(this, Io);
    I(this, Ji, t), I(this, Xi, n), I(this, Io, i);
  }
  get state() {
    return p(this, Ki);
  }
  show(t, n, i) {
    var u;
    const r = p(this, Ji).call(this), o = p(this, Xi).call(this), s = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!s || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(s), s.style.display = "", s.style.position = "fixed", s.style.left = `${l.left}px`;
    const c = s.offsetHeight || 200;
    l.bottom + 4 + c > p(this, Io).call(this) ? s.style.top = `${l.top - c - 4}px` : s.style.top = `${l.bottom + 4}px`, I(this, Ki, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, s;
    const t = p(this, Ji).call(this), n = p(this, Xi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    I(this, Ki, null);
  }
};
Ki = new WeakMap(), Ji = new WeakMap(), Xi = new WeakMap(), Io = new WeakMap(), a(nf, "CinematicInsertMenuController");
let Zc = nf;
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
function cl(e, t) {
  var i, r, o, s;
  const n = _n(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (s = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : s[n.branchEntryIndex] : null : null;
}
a(cl, "getEntryAtPath");
function Em(e) {
  const t = _n(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
a(Em, "getTimelineIndexFromPath");
function zk(e) {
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
a(zk, "countUniqueTargets");
function Yk(e, t) {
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
a(Yk, "stepNumberForPath");
function Kk(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
a(Kk, "buildSetupDetail");
function Jk(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
a(Jk, "buildLandingDetail");
function Xk(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
a(Xk, "buildDelayDetail");
function Qk(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
a(Qk, "buildEmitDetail");
function Zk(e) {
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
a(Zk, "buildSoundDetail");
function eA(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
a(eA, "buildStopSoundDetail");
function tA(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var T, E;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, y = u.stopSound != null, v = !f && !h && !m && !g && !y;
      let b, S;
      return f ? (b = `${u.delay}ms`, S = "delay") : h ? (b = "Await", S = ((T = u.await) == null ? void 0 : T.event) ?? "click") : m ? (b = "Emit", S = u.emit || "(unnamed)") : g ? (b = "Sound", S = (u.sound.src || "").split("/").pop() || "(none)") : y ? (b = "Stop Sound", S = u.stopSound || "(no id)") : (b = "Step", S = `${((E = u.tweens) == null ? void 0 : E.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: y, isStep: v, label: b, sub: S };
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
a(tA, "buildParallelDetail");
function nA(e, t, n, i) {
  const r = id(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = ym.find((b) => b.value === h), g = Ey[h], y = (g == null ? void 0 : g.form) ?? "prop", v = c.mode ?? "oklch";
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
      typeOptions: ym.map((b) => ({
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
    stepNumber: Yk(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
a(nA, "buildStepDetail");
function iA(e, { state: t, expandedTweens: n }) {
  const i = _n(e);
  if (!i) return null;
  if (i.type === "setup") return Kk(t);
  if (i.type === "landing") return Jk(t);
  const r = cl(e, t);
  return r ? r.delay != null ? Xk(r) : r.emit != null ? Qk(r) : r.sound != null ? Zk(r) : r.stopSound != null ? eA(r) : r.parallel != null && i.type === "timeline" ? tA(r) : nA(r, e, n, t) : null;
}
a(iA, "buildDetail");
const dd = 5, Cm = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function fd(e) {
  var y;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: s = [] } = e;
  if (!s.some(
    (v) => {
      var b;
      return v.await != null && Cm.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const v = s.filter((T) => T.transitionTo == null), b = s.find((T) => T.transitionTo != null), S = { timeline: v };
    if (r && Object.keys(r).length && (S.setup = r), o && Object.keys(o).length && (S.landing = o), b) {
      const T = b.transitionTo;
      T.scene && T.cinematic && (S.next = { segment: T.cinematic, scene: T.scene });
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
      if (v.await != null && Cm.has(((y = v.await) == null ? void 0 : y.event) ?? "click")) {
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
    (n = i.timeline) != null && n.length && (i.timeline = Ly(i.timeline));
  return t;
}
a(md, "migrateCinematicV4ToV5");
function Zo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
a(Zo, "stripTween");
function Ly(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => Ly(c)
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
a(Ly, "migrateTimelineEntriesV5");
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
function rA() {
  return {
    version: dd,
    cinematics: {
      default: gd()
    }
  };
}
a(rA, "emptyCinematicState");
function oA(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
a(oA, "getInitialSegmentName");
function sA(e, { clone: t }) {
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
a(sA, "migrateCinematicFlagData");
function aA({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
a(aA, "isCinematicFlagStale");
function lA(e, t, n, { clone: i }) {
  var r, o, s;
  return (s = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && s[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
a(lA, "switchActiveSegment");
function cA(e, t, n, i = null, { clone: r }) {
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
a(cA, "addSegmentToCinematic");
function uA(e, t, n, i, { clone: r }) {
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
a(uA, "removeSegmentFromCinematic");
function dA(e, t, n, i, r, { clone: o }) {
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
a(dA, "renameSegmentInCinematic");
function fA(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
a(fA, "switchActiveCinematic");
function mA(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = gd(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
a(mA, "addCinematicToList");
function hA(e, t, n, { clone: i }) {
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
a(hA, "removeCinematicFromList");
function gA(e, t, n, i, r, { clone: o }) {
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
a(gA, "renameCinematicInList");
const Iy = { duration: 1e3, tweens: [] }, pA = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, yA = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function bA(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
a(bA, "insertTimelineEntry");
function vA(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
a(vA, "moveTimelineEntry");
function SA(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
a(SA, "removeTimelineEntry");
function TA(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
a(TA, "updateTimelineEntry");
function EA(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
a(EA, "mutateTimelineEntry");
function CA(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...yA }]
  };
}
a(CA, "addTweenToEntry");
function wA(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
a(wA, "updateEntryTween");
function LA(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
a(LA, "removeEntryTween");
function IA(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
a(IA, "setEntryDuration");
function kA(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
a(kA, "addParallelBranch");
function AA(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
a(AA, "removeParallelBranch");
function OA(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Iy, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(OA, "addParallelBranchEntry");
function MA(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((s, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(MA, "removeParallelBranchEntry");
function NA(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((s, l) => l !== t ? s : s.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
a(NA, "updateParallelBranchEntry");
function _A(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, s) => {
    if (s !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
a(_A, "moveParallelBranchEntry");
function xA(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
a(xA, "removeUndefinedProperties");
function PA(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
a(PA, "patchActiveCinematic");
function Cr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const s = r(e), l = s.cinematics[t].segments[n];
  return Object.assign(l, i), xA(l), { data: s };
}
a(Cr, "patchActiveSegment");
function xt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const s = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!s || i < 0 || i >= s.timeline.length) return null;
  const l = EA(s.timeline, i, r, o);
  return Cr(e, t, n, { timeline: l }, { clone: o });
}
a(xt, "mutateActiveSegmentTimelineEntry");
function ul(e, t, n) {
  var i, r, o, s;
  return ((s = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : s.timeline) ?? null;
}
a(ul, "getActiveTimeline");
function wr(e, t, n, i, r, { clone: o }) {
  const s = ul(e, t, n);
  return s ? Cr(
    e,
    t,
    n,
    { timeline: bA(s, i, r) },
    { clone: o }
  ) : null;
}
a(wr, "insertActiveTimelineEntry");
function $A(e, t, n, i = -1, { clone: r }) {
  return wr(e, t, n, { ...Iy, tweens: [] }, i, { clone: r });
}
a($A, "addStepEntry");
function FA(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return wr(e, t, n, { delay: r }, i, { clone: o });
}
a(FA, "addDelayEntry");
function DA(e, t, n, i = -1, r = "", { clone: o }) {
  return wr(e, t, n, { emit: r }, i, { clone: o });
}
a(DA, "addEmitEntry");
function RA(e, t, n, i = -1, { clone: r }) {
  return wr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
a(RA, "addParallelEntry");
function HA(e, t, n, i = -1, r = null, { clone: o }) {
  return wr(e, t, n, { sound: r ?? { ...pA } }, i, { clone: o });
}
a(HA, "addSoundEntry");
function BA(e, t, n, i = -1, r = "", { clone: o }) {
  return wr(e, t, n, { stopSound: r }, i, { clone: o });
}
a(BA, "addStopSoundEntry");
function qA(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const s = ul(e, t, n);
  if (!s) return null;
  const l = vA(s, i, r);
  return l === s ? null : Cr(e, t, n, { timeline: l }, { clone: o });
}
a(qA, "moveActiveTimelineEntry");
function UA(e, t, n, i, { clone: r }) {
  const o = ul(e, t, n);
  if (!o) return null;
  const s = SA(o, i);
  return s === o ? null : Cr(e, t, n, { timeline: s }, { clone: r });
}
a(UA, "removeActiveTimelineEntry");
function jA(e, t, n, i, r, { clone: o }) {
  const s = ul(e, t, n);
  return s ? Cr(
    e,
    t,
    n,
    { timeline: TA(s, i, r, o) },
    { clone: o }
  ) : null;
}
a(jA, "updateActiveTimelineEntry");
function WA(e, t, n, i, r = null, { clone: o }) {
  return xt(e, t, n, i, (s) => CA(s, r), { clone: o });
}
a(WA, "addTweenToActiveEntry");
function VA(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => wA(l, r, o), { clone: s });
}
a(VA, "updateActiveEntryTween");
function GA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => LA(s, r), { clone: o });
}
a(GA, "removeActiveEntryTween");
function zA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => IA(s, r), { clone: o });
}
a(zA, "updateActiveStepDuration");
function YA(e, t, n, i, { clone: r }) {
  return xt(e, t, n, i, kA, { clone: r });
}
a(YA, "addActiveParallelBranch");
function KA(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => AA(s, r), { clone: o });
}
a(KA, "removeActiveParallelBranch");
function JA(e, t, n, i, r, o = null, { clone: s }) {
  return xt(e, t, n, i, (l) => OA(l, r, o), { clone: s });
}
a(JA, "addActiveParallelBranchEntry");
function XA(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => MA(l, r, o), { clone: s });
}
a(XA, "removeActiveParallelBranchEntry");
function QA(e, t, n, i, r, o, s, { clone: l }) {
  return xt(
    e,
    t,
    n,
    i,
    (c) => NA(c, r, o, s, l),
    { clone: l }
  );
}
a(QA, "updateActiveParallelBranchEntry");
function ZA(e, t, n, i, r, o, s, { clone: l }) {
  return o === s ? null : xt(
    e,
    t,
    n,
    i,
    (c) => _A(c, r, o, s),
    { clone: l }
  );
}
a(ZA, "moveActiveParallelBranchEntry");
const wm = $("cinematic.state"), eO = dd;
var re, pe, Ve, Qi, H, $t, ys, Pn, oe, Be;
const Fi = class Fi {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, H);
    O(this, re);
    O(this, pe);
    O(this, Ve);
    O(this, Qi);
    I(this, re, t ?? Fi.empty()), I(this, pe, i), I(this, Qi, n), I(this, Ve, oA(p(this, re), p(this, pe), r));
  }
  static empty() {
    return rA();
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
    const i = t == null ? void 0 : t.getFlag(_, "cinematic"), { data: r, loadedHash: o } = sA(i, { clone: foundry.utils.deepClone });
    return new Fi(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(_, "cinematic");
    return aA({
      loadedHash: p(this, Qi),
      currentFlag: n,
      objectsEqual: foundry.utils.objectsEqual
    });
  }
  // ── Read ──────────────────────────────────────────────────────────────
  get data() {
    return p(this, re);
  }
  get trigger() {
    return p(this, H, $t).trigger;
  }
  get tracking() {
    return p(this, H, $t).tracking;
  }
  get synchronized() {
    return p(this, H, $t).synchronized ?? !1;
  }
  get activeCinematicName() {
    return p(this, pe);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return p(this, H, $t).segments;
  }
  get entry() {
    return p(this, H, $t).entry;
  }
  get activeSegmentName() {
    return p(this, Ve);
  }
  get activeSegment() {
    var t;
    return ((t = p(this, H, $t).segments) == null ? void 0 : t[p(this, Ve)]) ?? null;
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
    const n = fA(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addCinematic(t) {
    const n = mA(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  removeCinematic(t) {
    const n = hA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameCinematic(t, n) {
    const i = gA(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return M(this, H, ys).call(this, { trigger: t });
  }
  setTracking(t) {
    return M(this, H, ys).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return M(this, H, ys).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return M(this, H, Pn).call(this, { setup: t });
  }
  setLanding(t) {
    return M(this, H, Pn).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = lA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addSegment(t, n = null) {
    const i = cA(p(this, re), p(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  removeSegment(t) {
    const n = uA(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameSegment(t, n) {
    const i = dA(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  setSegmentGate(t) {
    return M(this, H, Pn).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return M(this, H, Pn).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return M(this, H, Pn).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return M(this, H, Pn).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, H, $t).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, $A, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, FA, t, n);
  }
  addAwait(t = -1, n = null) {
    return wm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, DA, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, RA, t);
  }
  addTransitionTo(t = -1, n = null) {
    return wm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, HA, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, BA, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, qA, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, UA, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, jA, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, WA, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, VA, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, GA, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, zA, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, YA, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, KA, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, JA, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, XA, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, QA, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, ZA, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, re)), version: eO };
    await t.setFlag(_, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(p(this, H, $t));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(p(this, re));
  }
};
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Qi = new WeakMap(), H = new WeakSet(), $t = /* @__PURE__ */ a(function() {
  return p(this, re).cinematics[p(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
ys = /* @__PURE__ */ a(function(t) {
  const n = PA(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, Be).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
Pn = /* @__PURE__ */ a(function(t) {
  const n = Cr(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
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
  return t ? new Fi(t.data, {
    loadedHash: p(this, Qi),
    cinematicName: t.activeCinematicName ?? p(this, pe),
    segmentName: t.activeSegmentName ?? p(this, Ve)
  }) : this;
}, "#fromMutationResult"), a(Fi, "CinematicState");
let mi = Fi;
function tO({ state: e, mutate: t }) {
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
a(tO, "showImportDialog");
function Vs(e, { state: t, mutate: n }) {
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
a(Vs, "showEditJsonDialog");
function Lm(e, { selectedPath: t, state: n, mutate: i }) {
  const r = cl(t, n);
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
a(Lm, "showEditStepStateDialog");
function nO({ selectedPath: e, state: t, mutate: n }) {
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
a(nO, "showEditParallelJsonDialog");
function iO({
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
  exportJSON: S,
  validate: T,
  undo: E,
  redo: A,
  importJSON: C = /* @__PURE__ */ a(() => tO({ state: e(), mutate: o }), "importJSON")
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
    getEntryAtPath: /* @__PURE__ */ a((L) => cl(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: y,
    play: v,
    resetTracking: b,
    exportJSON: S,
    validate: T,
    importJSON: C,
    undo: E,
    redo: A
  };
}
a(iO, "createCinematicEditorEventContext");
var ti, ko, Ao, Vt, Ra, ky;
const rf = class rf {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    O(this, Ra);
    O(this, ti);
    O(this, ko);
    O(this, Ao);
    O(this, Vt, null);
    I(this, ti, t), I(this, ko, n), I(this, Ao, i);
  }
  bind() {
    var t;
    p(this, Vt) || !((t = p(this, ti)) != null && t.addEventListener) || (I(this, Vt, (n) => M(this, Ra, ky).call(this, n)), p(this, ti).addEventListener("keydown", p(this, Vt)));
  }
  dispose() {
    var t, n;
    p(this, Vt) && ((n = (t = p(this, ti)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", p(this, Vt)), I(this, Vt, null));
  }
};
ti = new WeakMap(), ko = new WeakMap(), Ao = new WeakMap(), Vt = new WeakMap(), Ra = new WeakSet(), ky = /* @__PURE__ */ a(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = p(this, ko)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = p(this, Ao)) == null || i.call(this)));
}, "#handleKeydown"), a(rf, "EditorKeyboardShortcutController");
let eu = rf;
function rO(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = _n(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = cl(t, e);
    if (!o) return { state: e, applied: !1 };
    const s = (o.tweens ?? []).map((l, c) => c === n ? { ...l, ...i } : l);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: s }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
a(rO, "applyTweenChangeToState");
var Se, Pe, Oo;
const of = class of {
  constructor(t = 50) {
    O(this, Se, []);
    O(this, Pe, -1);
    O(this, Oo);
    I(this, Oo, t);
  }
  get canUndo() {
    return p(this, Pe) >= 0;
  }
  get canRedo() {
    return p(this, Pe) < p(this, Se).length - 2;
  }
  reset() {
    I(this, Se, []), I(this, Pe, -1);
  }
  record(t) {
    I(this, Se, p(this, Se).slice(0, p(this, Pe) + 1)), p(this, Se).push(t), p(this, Se).length > p(this, Oo) && p(this, Se).shift(), I(this, Pe, p(this, Se).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    p(this, Pe) === p(this, Se).length - 1 && p(this, Se).push(t);
    const n = p(this, Se)[p(this, Pe)];
    return vl(this, Pe)._--, n;
  }
  redo() {
    return this.canRedo ? (vl(this, Pe)._++, p(this, Se)[p(this, Pe) + 1]) : null;
  }
};
Se = new WeakMap(), Pe = new WeakMap(), Oo = new WeakMap(), a(of, "EditorHistoryStack");
let tu = of;
var at, fn, Mo, No, _o, xo;
const sf = class sf {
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
    I(this, Mo, t), I(this, No, n), I(this, _o, i), I(this, xo, r);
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
    }), this.cancelTimer(), I(this, fn, p(this, No).call(this, () => {
      I(this, fn, null), this.flush();
    }, p(this, Mo))));
  }
  flush() {
    var n;
    if (!p(this, at)) return null;
    const t = p(this, at);
    return I(this, at, null), (n = p(this, xo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    p(this, fn) !== null && (p(this, _o).call(this, p(this, fn)), I(this, fn, null));
  }
  dispose() {
    this.cancelTimer(), I(this, at, null);
  }
};
at = new WeakMap(), fn = new WeakMap(), Mo = new WeakMap(), No = new WeakMap(), _o = new WeakMap(), xo = new WeakMap(), a(sf, "EditorTweenChangeBuffer");
let nu = sf;
function Ay(e) {
  return Math.max(500, e.duration ?? 500);
}
a(Ay, "computeStepDuration");
function oO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      o += Oy(s);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
a(oO, "computeParallelDuration");
function Oy(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? oO(e) : Ay(e);
}
a(Oy, "computeTimelineEntryDuration");
function pd(e = []) {
  return e.reduce((t, n) => t + Oy(n), 0);
}
a(pd, "computeTotalDuration");
function sO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
a(sO, "formatDuration");
function aO(e, t) {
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
  let u = pm;
  for (const b of s) {
    const S = n[b], T = pd(S.timeline ?? []), E = sO(T), A = b === i, C = b === t, L = !o.has(b), k = jk;
    c.push({
      name: b,
      durationMs: T,
      durationLabel: E,
      isEntry: A,
      isActive: C,
      isOrphan: L,
      leftPx: u,
      widthPx: k,
      hasGate: !!S.gate,
      gateEvent: ((m = S.gate) == null ? void 0 : m.event) ?? null
    }), u += k + gm;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of s) {
    const S = n[b];
    if (!S.next) continue;
    const T = typeof S.next == "string" ? S.next : (g = S.next) == null ? void 0 : g.segment;
    if (!T) continue;
    const E = f.get(b), A = f.get(T);
    if (!E || !A) continue;
    const C = n[T], L = ((y = C == null ? void 0 : C.gate) == null ? void 0 : y.event) ?? null, k = typeof S.next == "object" && ((v = S.next) == null ? void 0 : v.scene);
    d.push({
      fromName: b,
      toName: T,
      gateLabel: L,
      isCrossScene: k,
      fromRightPx: E.leftPx + E.widthPx,
      toLeftPx: A.leftPx
    });
  }
  const h = u - gm + pm;
  return { nodes: c, edges: d, totalWidthPx: h };
}
a(aO, "computeSegmentGraph");
function lO(e) {
  return { stepDuration: Ay(e), detachOverflow: 0 };
}
a(lO, "computeStepDurations");
function cO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
a(cO, "computeSwimlaneScale");
function uO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
a(uO, "deriveStepLabel");
function My({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(Uk, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
a(My, "createDelayBlock");
function Ny({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Ws, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Ws / 2 }
  };
}
a(Ny, "createEmitBlock");
function _y({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Ws, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
a(_y, "createStopSoundBlock");
function Gs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const s = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? Ws : l > 0 ? Math.max(Kc, l * n) : Kc, u = (e.sound.loop ?? !1) && l <= 0 && !o;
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
a(Gs, "createSoundBlock");
function xy({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = lO(e), s = Math.max(qk, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: s, label: uO(e), entryPath: i, selected: r },
    widthPx: s
  };
}
a(xy, "createStepBlock");
function dO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var s, l;
  const r = ((s = e.await) == null ? void 0 : s.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: Pl,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((l = e.await) == null ? void 0 : l.event) === "signal" ? { signal: e.await.signal, centerPx: t + Pl / 2 } : null,
    widthPx: Pl
  };
}
a(dO, "createAwaitBlock");
function fO(e, t, n, i, r) {
  const o = [], s = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = My({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: y } = dO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += y;
    } else if (d.emit != null) {
      const { block: m, signal: g } = Ny({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), s.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Gs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Gs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(_y({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = xy({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: s, awaits: l };
}
a(fO, "computeBranchLane");
function mO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const s = Gs({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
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
a(mO, "packFireAndForgetSound");
function hO(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = Im(n.laneIndex) + Cn / 2, s = i.centerPx, l = Im(i.laneIndex) + Cn / 2, c = l - o, u = (r + s) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${s} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
a(hO, "computeSignalArcs");
function gO(e, t) {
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
a(gO, "computeTimeMarkers");
function pO(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, s = jr + Cn / 2;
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
a(pO, "computeInsertionPoints");
function yO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const s = o.leftPx, l = jr + Cn, c = jr + (1 + r) * Cn + Cn / 2;
      n.push({ x: s, y1: l, y2: c });
    }
  }
  return n;
}
a(yO, "computeFireAndForgetConnectors");
function Im(e) {
  return jr + e * Cn;
}
a(Im, "laneIndexToY");
function bO(e, { selectedPath: t, windowWidth: n }) {
  const i = pd(e), r = n - 70 - 100, o = cO(i, r), s = [], l = [], c = { emits: [], awaits: [] }, u = [];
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
    const g = vO({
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
    widthPx: hm,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += hm;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: hO(c),
    fafConnectors: yO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: gO(i, o),
    insertionPoints: pO(s),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: jr + (1 + f.length) * Cn,
    totalDurationMs: i
  };
}
a(bO, "computeLanes");
function vO({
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
    const { block: h, widthPx: m } = My({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = Ny({ entry: e, leftPx: n, entryPath: c, selected: u });
    return s.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return SO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: _y({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return TO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: s
    });
  const { block: d, widthPx: f } = xy({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
a(vO, "layoutTimelineEntry");
function SO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return mO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Gs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
a(SO, "layoutSoundEntry");
function TO({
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
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: y, emits: v, awaits: b } = fO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, y);
    const S = s.length * 10 + h + 1;
    for (const T of v) l.emits.push({ ...T, laneIndex: S });
    for (const T of b) l.awaits.push({ ...T, laneIndex: S });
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
a(TO, "layoutParallelEntry");
function EO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: s = !1,
  windowWidth: l = 1100
}) {
  const c = aO(t, t.activeSegmentName), u = bO(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? iA(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, y = t.activeSegment, v = (y == null ? void 0 : y.gate) ?? null, b = (y == null ? void 0 : y.next) ?? null, S = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
  return {
    // Toolbar
    sceneName: (e == null ? void 0 : e.name) ?? "No scene",
    dirty: r,
    canUndo: o,
    canRedo: s,
    // Cinematic selector
    cinematicNames: f,
    activeCinematicName: h,
    cinematicOptions: f.map((T) => ({
      value: T,
      label: T,
      selected: T === h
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
    activeSegmentSetupCount: Object.keys((y == null ? void 0 : y.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((y == null ? void 0 : y.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: Wk.map((T) => ({
      ...T,
      selected: T.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: zk(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
a(EO, "buildCinematicEditorContext");
var kh, mn, wn, bs, Py;
const Ze = class Ze extends Re(De) {
  constructor(n = {}) {
    super(n);
    O(this, wn);
    O(this, mn, null);
    I(this, mn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = p(this, wn, bs), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, mn)) == null ? void 0 : r.id)) ?? [];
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
    super._onRender(n, i), M(this, wn, Py).call(this);
  }
};
mn = new WeakMap(), wn = new WeakSet(), bs = /* @__PURE__ */ a(function() {
  var n, i;
  return (i = (n = game.modules.get(_)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Py = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const s = o.dataset.userId;
      if (!s) return;
      const l = p(this, wn, bs);
      l != null && l.resetForUser && (await l.resetForUser((c = p(this, mn)) == null ? void 0 : c.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = p(this, wn, bs);
    o != null && o.resetForAll && (await o.resetForAll((s = p(this, mn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), a(Ze, "CinematicTrackingApplication"), U(Ze, "APP_ID", `${_}-cinematic-tracking`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((kh = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : kh.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
function CO(e, t) {
  var n, i, r, o, s, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new iu({ scene: t.scene }).render(!0);
  });
}
a(CO, "bindToolbarEvents");
function wO(e, t) {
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
a(wO, "bindCinematicSelectorEvents");
function LO(e, t) {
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
        const l = Em(n), c = Em(s);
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
a(LO, "bindSwimlaneEvents");
function IO(e, t) {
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
    Vs("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Vs("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    Lm("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    Lm("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
a(IO, "bindDetailPanelEvents");
function km(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
a(km, "createPlaceablePickerState");
function kO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Sy(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
a(kO, "addTagSelectorToPickerState");
function AO(e, t) {
  const n = Fy(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
a(AO, "addIdSelectorToPickerState");
function OO(e, t) {
  const n = Fy(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
a(OO, "toggleIdSelectorInPickerState");
function MO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
a(MO, "removePickerSelectionAt");
function $y(e, t = Mn) {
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
a($y, "getPickerSelectedIds");
function NO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = Mn
}) {
  const i = $y(e.selections, n), r = t.map((o, s) => {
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
a(NO, "createPlaceablePickerViewModel");
function _O({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
a(_O, "getTagPreviewMessage");
function Fy(e) {
  return e ? `id:${e}` : "";
}
a(Fy, "buildIdSelector");
function xO({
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
    PO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (y) => {
    y.key === "Enter" && (y.preventDefault(), Am({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    Am({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((y) => {
    y.addEventListener("click", () => {
      const v = y.dataset.docId;
      v && OO(t, v) && n();
    }), y.addEventListener("mouseenter", () => {
      const v = y.dataset.docId;
      v && s.hoverByDocumentId(v);
    }), y.addEventListener("mouseleave", () => {
      s.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((y) => {
    y.addEventListener("click", () => {
      const v = Number(y.dataset.selectionIndex);
      MO(t, v) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
a(xO, "bindPlaceablePickerEvents");
function Am({ root: e, state: t, render: n }) {
  var s;
  const i = e.querySelector("[data-role='tag-input']"), r = (s = i == null ? void 0 : i.value) == null ? void 0 : s.trim(), o = kO(t, r);
  i && (i.value = ""), o && n();
}
a(Am, "addTagSelector");
function PO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = _O({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
a(PO, "updateTagPreview");
const $O = {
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
function FO(e = {}, t = $O) {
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
a(FO, "resolveHighlightStyle");
function DO(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = FO(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, s = RO(e, r, i);
  e.addChild(s), o.border = s;
  const l = BO(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = HO(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
a(DO, "createHighlightEntry");
function Dy(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (Om(e.border), e.border = null), e.sprite && (Om(e.sprite), e.sprite = null));
}
a(Dy, "destroyHighlightEntry");
function RO(e, t, n) {
  var s, l;
  const i = ((s = e.document) == null ? void 0 : s.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
a(RO, "createBorderGraphic");
function HO(e, t) {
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
a(HO, "createPulseData");
function BO(e, t, n) {
  var o, s;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((s = n == null ? void 0 : n.Sprite) != null && s.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
a(BO, "createTintSprite");
function Om(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
a(Om, "removeAndDestroy");
const Vr = /* @__PURE__ */ new WeakMap(), zs = /* @__PURE__ */ new Set();
function Ys(e, t = {}) {
  if (!e) return !1;
  cr(e);
  const n = DO(e, t);
  return n ? (Vr.set(e, n), zs.add(n), !0) : !1;
}
a(Ys, "addHighlight");
function cr(e) {
  if (!e) return;
  const t = Vr.get(e);
  t && (Dy(t), zs.delete(t), Vr.delete(e));
}
a(cr, "removeHighlight");
function Ry(e) {
  return Vr.has(e);
}
a(Ry, "hasHighlight");
function Hy() {
  for (const e of zs)
    Dy(e), Vr.delete(e.placeable);
  zs.clear();
}
a(Hy, "clearAllHighlights");
function qO({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = Mn
}) {
  let i = null;
  const r = /* @__PURE__ */ a(() => {
    var d;
    const c = $y(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, y = Ry(f);
      m && !g && !y ? Ys(f, { mode: "selected" }) : !m && y && !g && cr(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ a((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, Ys(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ a(() => {
      i && (cr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ a(() => {
      i = null, Hy();
    }, "clearAll")
  };
}
a(qO, "createPlaceablePickerHighlightController");
let Mm = null, wi = null;
async function UO() {
  return Mm ?? (Mm = Promise.resolve().then(() => Xv).then((e) => (wi = e, e))), Mm;
}
a(UO, "loadPickModeApi");
function es() {
  var e;
  (e = wi == null ? void 0 : wi.cancelPickMode) == null || e.call(wi);
}
a(es, "cancelLoadedPickMode");
var Ah, Tt, Ie, Po, $o, $e, Gt, _t, By, qy, Uy, jy;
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
    O(this, Tt, km());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, Po, null);
    /** @type {(() => void) | null} */
    O(this, $o, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, $e, null);
    O(this, Gt, null);
    I(this, Tt, km(n)), I(this, Po, n.onApply ?? null), I(this, $o, n.onCancel ?? null), I(this, Gt, qO({
      getSelections: /* @__PURE__ */ a(() => p(this, Tt).selections, "getSelections"),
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
      ...NO({
        state: p(this, Tt),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: Mn
      }),
      pickModeActive: p(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), xO({
      root: this.element,
      state: p(this, Tt),
      render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ a(() => M(this, _t, By).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ a(() => M(this, _t, Uy).call(this), "apply"),
      cancel: /* @__PURE__ */ a(() => M(this, _t, jy).call(this), "cancel"),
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
    return p(this, Ie) && (es(), I(this, Ie, !1)), p(this, Gt).clearAll(), p(this, $e) && (p(this, $e).call(this, null), I(this, $e, null)), super._onClose(n);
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
      I(r, $e, i), r.render(!0);
    });
  }
};
Tt = new WeakMap(), Ie = new WeakMap(), Po = new WeakMap(), $o = new WeakMap(), $e = new WeakMap(), Gt = new WeakMap(), _t = new WeakSet(), By = /* @__PURE__ */ a(async function() {
  if (p(this, Ie)) {
    es(), I(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await UO();
  I(this, Ie, !0), n({
    placeableType: p(this, Tt).placeableType,
    onPick: /* @__PURE__ */ a((i) => {
      M(this, _t, qy).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ a(() => {
      I(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), qy = /* @__PURE__ */ a(function(n) {
  AO(p(this, Tt), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
Uy = /* @__PURE__ */ a(function() {
  var i;
  p(this, Ie) && (es(), I(this, Ie, !1)), p(this, Gt).clearAll();
  const n = [...p(this, Tt).selections];
  (i = p(this, Po)) == null || i.call(this, n), p(this, $e) && (p(this, $e).call(this, n), I(this, $e, null)), this.close({ force: !0 });
}, "#doApply"), jy = /* @__PURE__ */ a(function() {
  var n;
  p(this, Ie) && (es(), I(this, Ie, !1)), p(this, Gt).clearAll(), (n = p(this, $o)) == null || n.call(this), p(this, $e) && (p(this, $e).call(this, null), I(this, $e, null)), this.close({ force: !0 });
}, "#doCancel"), a(qe, "PlaceablePickerApplication"), U(qe, "APP_ID", `${_}-placeable-picker`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ah = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : Ah.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
let Ks = qe;
function jO(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), s = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", l = s ? [s] : [], c = await Ks.open({ selections: l });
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
          const c = Ey[l], u = { type: l };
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
a(jO, "bindTweenFieldEvents");
function WO(e, t) {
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
    b.id || (b.id = bm(v));
    const S = await vm(v);
    S > 0 && (b.duration = S), n(g, y, b);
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
        b.id || (b.id = bm(v));
        const S = await vm(v);
        S > 0 && (b.duration = S), n(m, g, b);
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
a(WO, "bindSoundFieldEvents");
function VO(e, t) {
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
    nO({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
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
a(VO, "bindSpecialEntryEvents");
function GO(e, t) {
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
a(GO, "bindSegmentGraphEvents");
function zO(e, t) {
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
    const { enterPickMode: d } = await Promise.resolve().then(() => Xv);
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
      const m = f.target.value.trim(), g = m ? m.split(",").map((S) => S.trim()).filter(Boolean) : void 0, y = { ...h.animation ?? {} };
      g != null && g.length ? y[d] = g.length === 1 ? g[0] : g : delete y[d];
      const v = { ...h, animation: Object.keys(y).length ? y : void 0 };
      v.animation || delete v.animation, t.setSegmentGate(v);
    });
  (s = e.querySelector("[data-action='change-segment-next']")) == null || s.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (l = e.querySelector("[data-action='edit-segment-setup']")) == null || l.addEventListener("click", () => {
    Vs("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Vs("landing", { state: t.state, mutate: t.mutate });
  });
}
a(zO, "bindSegmentDetailEvents");
function YO(e, t) {
  e instanceof HTMLElement && (CO(e, t), wO(e, t), GO(e, t), LO(e, t), IO(e, t), jO(e, t), WO(e, t), VO(e, t), zO(e, t));
}
a(YO, "bindCinematicEditorEvents");
const KO = Object.freeze([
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
]), JO = Object.freeze(
  KO.map((e) => `modules/${_}/templates/cinematic-editor/${e}.html`)
);
let Nm = null;
async function XO(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (Nm ?? (Nm = t(JO)), await Nm);
}
a(XO, "ensureCinematicEditorPartialsLoaded");
const QO = $("cinematic.editor");
var Oh, Et, J, lt, hn, Ct, zt, ye, Zi, ni, ii, er, z, Wy, Vy, Gy, zy, ou, su, Yy, au, Ky, Jy, Xy, Qy, Zy;
const et = class et extends Re(De) {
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
        const i = rO(p(this, J), n);
        i.applied && (I(this, J, i.state), I(this, Ct, !0));
      }, "onFlush")
    }));
    O(this, Zi, null);
    O(this, ni, null);
    O(this, ii, null);
    O(this, er, null);
    I(this, Et, n.scene ?? canvas.scene ?? null), I(this, J, mi.fromScene(p(this, Et))), I(this, Zi, new eu({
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
    })), I(this, er, new Qc({
      getApi: /* @__PURE__ */ a(() => {
        var i, r;
        return (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ a((i) => M(this, z, Zy).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await XO(), EO({
      scene: p(this, Et),
      state: p(this, J),
      selectedPath: p(this, lt),
      expandedTweens: p(this, hn),
      dirty: p(this, Ct),
      canUndo: p(this, z, Gy),
      canRedo: p(this, z, zy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), YO(this.element, M(this, z, Wy).call(this)), p(this, er).bind(), p(this, ii).restoreAfterRender(), p(this, Zi).bind();
  }
  async close(n = {}) {
    if ((await $k({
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
    return p(this, ye).dispose(), p(this, Zi).dispose(), p(this, er).dispose(), p(this, ii).dispose(), super._onClose(n);
  }
};
Et = new WeakMap(), J = new WeakMap(), lt = new WeakMap(), hn = new WeakMap(), Ct = new WeakMap(), zt = new WeakMap(), ye = new WeakMap(), Zi = new WeakMap(), ni = new WeakMap(), ii = new WeakMap(), er = new WeakMap(), z = new WeakSet(), Wy = /* @__PURE__ */ a(function() {
  return iO({
    getState: /* @__PURE__ */ a(() => p(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ a(() => p(this, lt), "getSelectedPath"),
    getScene: /* @__PURE__ */ a(() => p(this, Et), "getScene"),
    getExpandedTweens: /* @__PURE__ */ a(() => p(this, hn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ a(() => p(this, ni).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ a((n) => M(this, z, Vy).call(this, n), "mutate"),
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
    queueTweenChange: /* @__PURE__ */ a((n, i) => M(this, z, Yy).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ a(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ a(() => {
      p(this, ye).cancelTimer(), p(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ a((n, i, r) => p(this, ni).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ a(() => p(this, ni).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ a(() => M(this, z, au).call(this), "save"),
    play: /* @__PURE__ */ a(() => M(this, z, Ky).call(this), "play"),
    resetTracking: /* @__PURE__ */ a(() => M(this, z, Jy).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ a(() => M(this, z, Xy).call(this), "exportJSON"),
    validate: /* @__PURE__ */ a(() => M(this, z, Qy).call(this), "validate"),
    undo: /* @__PURE__ */ a(() => M(this, z, ou).call(this), "undo"),
    redo: /* @__PURE__ */ a(() => M(this, z, su).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
Vy = /* @__PURE__ */ a(function(n) {
  p(this, zt).record(p(this, J)), I(this, J, n(p(this, J))), I(this, Ct, !0), this.render({ force: !0 });
}, "#mutate"), Gy = /* @__PURE__ */ a(function() {
  return p(this, zt).canUndo;
}, "#canUndo"), zy = /* @__PURE__ */ a(function() {
  return p(this, zt).canRedo;
}, "#canRedo"), ou = /* @__PURE__ */ a(function() {
  const n = p(this, zt).undo(p(this, J));
  n && (I(this, J, n), I(this, Ct, !0), this.render({ force: !0 }));
}, "#undo"), su = /* @__PURE__ */ a(function() {
  const n = p(this, zt).redo();
  n && (I(this, J, n), I(this, Ct, !0), this.render({ force: !0 }));
}, "#redo"), Yy = /* @__PURE__ */ a(function(n, i) {
  p(this, lt) != null && p(this, ye).queue({ entryPath: p(this, lt), tweenIndex: n, patch: i });
}, "#queueTweenChange"), au = /* @__PURE__ */ a(async function() {
  var i, r;
  const n = await Dk({
    scene: p(this, Et),
    state: p(this, J),
    loadState: /* @__PURE__ */ a((o, s) => mi.fromScene(o, s), "loadState"),
    flushPending: /* @__PURE__ */ a(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (I(this, J, n.state), I(this, Ct, n.dirty), n.resetHistory && p(this, zt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), Ky = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await Rk({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), Jy = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await Hk({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), Xy = /* @__PURE__ */ a(async function() {
  await Bk({
    data: p(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), Qy = /* @__PURE__ */ a(function() {
  xk({
    data: p(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
Zy = /* @__PURE__ */ a(function(n) {
  QO.debug("Playback event.", { type: n.type, event: n }), p(this, ii).handleEvent(n);
}, "#onPlaybackEvent"), a(et, "CinematicEditorApplication"), U(et, "APP_ID", `${_}-cinematic-editor`), U(et, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(et, et, "DEFAULT_OPTIONS"),
  {
    id: et.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Oh = te(et, et, "DEFAULT_OPTIONS")) == null ? void 0 : Oh.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
const eb = /* @__PURE__ */ new Map();
function ne(e, t) {
  eb.set(e, t);
}
a(ne, "registerBehaviour");
function yd(e) {
  return eb.get(e);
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
  var S, T, E, A, C, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = He(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((S = i.pivot) == null ? void 0 : S.x) || ((T = i.pivot) == null ? void 0 : T.y)), m = h ? (((A = (E = e.document) == null ? void 0 : E.shape) == null ? void 0 : A.width) ?? 0) / 2 : 0, g = h ? (((L = (C = e.document) == null ? void 0 : C.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, v = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(k) {
      if (b >= o) return;
      b += k;
      const N = Math.min(b / o, 1), x = s(N), F = l + (u - l) * x, D = c + (d - c) * x;
      i.scale.x = F, i.scale.y = D, h && (i.position.x = y - m * (F - l), i.position.y = v - g * (D - c));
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
const ZO = $("cinematic.sprite-visual-behaviours");
function eM(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ a((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = s(c, l, e + 1 / 3), r = s(c, l, e), o = s(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
a(eM, "hslToInt");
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
      l = (l + c * i) % 1, n.tint = eM(l, r, o);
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
    return ZO.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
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
  const m = n.scale.x, g = n.scale.y, y = n.angle;
  let v = 0;
  function b(S) {
    return S = (S % s + s) % s, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  return a(b, "perimeterPoint"), {
    update(S) {
      v = (v + S * l) % s, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - y, h.clear(), h.lineStyle(f, u, 1);
      const T = 16, E = c / T, A = b(v);
      h.moveTo(A.x, A.y);
      for (let C = 1; C <= T; C++) {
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
  let S = 0;
  return {
    update(T) {
      if (S = (S + T * s) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / v), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), S < d) {
        const E = S - l;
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
    const S = Math.random();
    let T, E;
    return S < 0.7 ? (T = Math.random() * r, E = o) : S < 0.85 ? (T = 0, E = o * 0.5 + Math.random() * o * 0.5) : (T = r, E = o * 0.5 + Math.random() * o * 0.5), {
      x: T,
      y: E,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -l * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return a(b, "spawnParticle"), {
    update(S) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - y, v.length < s && v.push(b());
      for (let T = v.length - 1; T >= 0; T--) {
        const E = v[T];
        if (E.life += S, E.life >= E.maxLife) {
          v.splice(T, 1);
          continue;
        }
        E.x += E.vx * S, E.y += E.vy * S, E.vx += (Math.random() - 0.5) * 0.05 * S;
      }
      h.clear();
      for (const T of v) {
        const E = 1 - T.life / T.maxLife;
        h.beginFill(c, u * E * (n.alpha ?? 1)), h.drawCircle(T.x, T.y, T.size), h.endFill();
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
  const y = n.scale.x, v = n.scale.y, b = n.angle, S = [];
  let T = 0, E = 0;
  return {
    update(A) {
      T += A, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / v), m.angle = n.angle - b, T >= E && S.length < l && (S.push({ radius: 0, alpha: f }), E = T + c);
      for (let k = S.length - 1; k >= 0; k--) {
        const N = S[k];
        N.radius += u * A, N.alpha = f * (1 - N.radius / s), N.radius >= s && S.splice(k, 1);
      }
      g.clear();
      const C = r / 2, L = o / 2;
      for (const k of S)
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
  function S(E) {
    return E = (E % s + s) % s, E < r ? { x: E, y: 0 } : (E -= r, E < o ? { x: r, y: E } : (E -= o, E < r ? { x: r - E, y: o } : (E -= r, { x: 0, y: o - E })));
  }
  a(S, "perimeterPoint");
  let T = 0;
  return {
    update(E) {
      T += E, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / y), m.angle = n.angle - v, m.clear();
      for (const A of b) {
        const C = S(A.phase + T * c * A.speedMul);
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
  let S = !1, T = 0;
  return {
    update(E) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - v, S)
        T += E * 0.03;
      else {
        S = !0;
        for (const C of b)
          C.grown || (C.currentLength += (C.targetLength - C.currentLength) * d * E, C.currentLength >= C.targetLength * 0.99 ? (C.currentLength = C.targetLength, C.grown = !0) : S = !1);
      }
      const A = S ? u * (0.7 + 0.3 * Math.sin(T)) : u;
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
      const y = s / 16.667, v = Math.abs(m / y % 2 - 1), b = l(v), S = c(d, f, b);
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
const kr = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function ts(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
a(ts, "normalizeBehaviourList");
function tM(e) {
  return e ? {
    always: ts(e.always, kr.always),
    idle: ts(e.idle, kr.idle),
    hover: ts(e.hover, kr.hover),
    dim: ts(e.dim, kr.dim)
  } : { ...kr };
}
a(tM, "normalizeConfig");
function tb(e) {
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
a(tb, "captureAnimationTargetState");
function nM(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
a(nM, "restoreAnimationTargetState");
function iM(e) {
  return 1 - (1 - e) ** 3;
}
a(iM, "easeOutCubic");
function rM(e, t, n) {
  if (!e || !t) return;
  const i = iM(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
a(rM, "blendAnimationTargetState");
function oM(e) {
  const t = Q(e);
  return {
    blendFrom: tb(t),
    blendElapsed: 0
  };
}
a(oM, "captureTileAnimationBlendStart");
function sM({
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
  return c ? (aM({ placeable: e, mesh: c, blendFrom: t, blendElapsed: s, dt: i, t: l, logger: o }), rM(c, t, l), lM({ mesh: c, blendElapsed: s, dt: i, logger: o }), { blendFrom: t, blendElapsed: s }) : { blendFrom: t, blendElapsed: s };
}
a(sM, "applyTileAnimationBlendFrame");
function aM({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: s }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = s.log) == null || f.call(
    s,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
a(aM, "logBlendFrame");
function lM({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
a(lM, "logBlendResult");
function lu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
a(lu, "resolveAnimationStateEntries");
function ur(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
a(ur, "getBehaviourEntryName");
function nb(e) {
  return typeof e == "string" ? void 0 : e;
}
a(nb, "getBehaviourEntryOptions");
function _m({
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
    const u = ur(c), d = nb(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    s.push(f(t, d, n));
  }
  return s;
}
a(_m, "createBehaviourInstances");
function cM(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = ur(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
a(cM, "mapBehaviourInstancesByName");
function uM(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = ur(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
a(uM, "collectReusableBehaviourNames");
function dM({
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
  var b, S, T;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = lu(t, n), m = lu(t, i), g = cM(h, r), y = uM(m, g);
  hM({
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
    `  reused: [${[...y].join(", ")}]  detaching: [${[...g.keys()].filter((E) => !y.has(E)).join(", ")}]`
  ), s(), fM({ oldByName: g, reusable: y, mesh: f, logger: c }), l(), f && ((T = c.log) == null || T.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const v = mM({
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
a(dM, "transitionTileAnimationState");
function fM({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, s] of e)
    t.has(o) || (s.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
a(fM, "detachStaleBehaviours");
function mM({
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
    const g = nb(h), y = l(m);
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
a(mM, "buildNextActiveBehaviours");
function hM({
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
a(hM, "logTransitionStart");
const gM = $("cinematic.tile-animator");
var Te, ri, Ge, wt, gn, pn, Yt, Lt, tr, ae, ib, vs, rb, ob, sb, ab, lb, cb;
const Dr = class Dr {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    O(this, ae);
    O(this, Te);
    O(this, ri);
    O(this, Ge, null);
    O(this, wt, []);
    O(this, gn, []);
    O(this, pn, null);
    O(this, Yt, null);
    O(this, Lt, null);
    O(this, tr, 0);
    I(this, Te, t), I(this, ri, tM(n));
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
      if (p(this, Te).destroyed || !p(this, Te).transform) {
        this.detach();
        return;
      }
      if (!p(this, Yt)) {
        if (M(this, ae, ib).call(this), !p(this, Yt)) return;
        M(this, ae, lb).call(this), M(this, ae, sb).call(this, p(this, Ge));
        return;
      }
      p(this, Lt) && M(this, ae, vs).call(this);
      for (const i of p(this, gn)) i.update(n);
      for (const i of p(this, wt)) i.update(n);
      M(this, ae, ob).call(this, n);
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
    const n = dM({
      placeable: p(this, Te),
      config: p(this, ri),
      currentState: p(this, Ge),
      nextState: t,
      activeBehaviours: p(this, wt),
      canonicalState: p(this, Yt),
      captureBlendStart: /* @__PURE__ */ a(() => M(this, ae, rb).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ a(() => M(this, ae, vs).call(this), "restoreCanonical")
    });
    if (p(this, Lt)) {
      const i = p(this, Lt);
      gM.debug("Captured tile animation blend start.", {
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
    p(this, Te).destroyed || !p(this, Te).transform ? (I(this, wt, []), I(this, gn, [])) : (M(this, ae, ab).call(this), M(this, ae, cb).call(this), M(this, ae, vs).call(this)), I(this, Lt, null), I(this, Ge, null), p(this, pn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, pn)), I(this, pn, null));
  }
};
Te = new WeakMap(), ri = new WeakMap(), Ge = new WeakMap(), wt = new WeakMap(), gn = new WeakMap(), pn = new WeakMap(), Yt = new WeakMap(), Lt = new WeakMap(), tr = new WeakMap(), ae = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
ib = /* @__PURE__ */ a(function() {
  const t = Q(p(this, Te));
  I(this, Yt, tb(t));
}, "#captureCanonical"), vs = /* @__PURE__ */ a(function() {
  const t = Q(p(this, Te));
  nM(t, p(this, Yt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
rb = /* @__PURE__ */ a(function() {
  const { blendFrom: t, blendElapsed: n } = oM(p(this, Te));
  I(this, Lt, t), I(this, tr, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
ob = /* @__PURE__ */ a(function(t) {
  const n = sM({
    placeable: p(this, Te),
    blendFrom: p(this, Lt),
    blendElapsed: p(this, tr),
    dt: t,
    blendFrames: Dr.BLEND_FRAMES
  });
  I(this, Lt, n.blendFrom), I(this, tr, n.blendElapsed);
}, "#applyBlend"), sb = /* @__PURE__ */ a(function(t) {
  I(this, Ge, t), p(this, wt).push(
    ..._m({
      entries: lu(p(this, ri), t),
      placeable: p(this, Te)
    })
  );
}, "#attachBehaviours"), ab = /* @__PURE__ */ a(function() {
  for (const t of p(this, wt)) t.detach();
  I(this, wt, []);
}, "#detachBehaviours"), lb = /* @__PURE__ */ a(function() {
  p(this, gn).push(
    ..._m({
      entries: p(this, ri).always ?? [],
      placeable: p(this, Te),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), cb = /* @__PURE__ */ a(function() {
  for (const t of p(this, gn)) t.detach();
  I(this, gn, []);
}, "#detachAlwaysBehaviours"), a(Dr, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U(Dr, "BLEND_FRAMES", 8);
let yi = Dr;
const ub = $("cinematic.dependency-waits");
function pM({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
a(pM, "waitForReady");
async function yM(e = 1e4, {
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
      var v, b, S, T;
      const y = (b = (v = t.modules.get(_)) == null ? void 0 : v.api) == null ? void 0 : b.tween;
      y != null && y.Timeline ? (o(g), l(m), f(y.Timeline)) : i() - h > e && (o(g), l(m), ub.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (T = (S = n.notifications) == null ? void 0 : S.warn) == null || T.call(S, `[${_}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
a(yM, "waitForTweenAPI");
async function db(e = 5e3, {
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
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), ub.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
a(db, "waitForTagger");
const Jt = $("cinematic.segments");
function fb(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
a(fb, "getSegmentOrder");
function bM(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const s of r) i.add(s);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
a(bM, "resolveSavedSegmentProgress");
function vM(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Jt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
a(vM, "applyCinematicSetup");
function SM(e, t, n, i) {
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
a(SM, "applyCompletedSegmentStates");
function TM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(TM, "applySegmentSetup");
function EM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(EM, "applySegmentLanding");
function mb(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = fb(e);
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
a(mb, "applyAllSegmentLandingStates");
const CM = "cinematic", $l = 5, Ne = $("cinematic.data-store");
function wM(e, t) {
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
a(wM, "validateSingleCinematic");
function LM(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
a(LM, "getSceneForCinematicData");
function dl(e) {
  const t = LM(e);
  let n = (t == null ? void 0 : t.getFlag(_, CM)) ?? null;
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
    n.version = $l;
  }
  if (n.version > $l)
    return Ne.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: $l
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return Ne.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = wM(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
a(dl, "getCinematicData");
function Js(e, t = "default") {
  var i;
  const n = dl(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
a(Js, "getNamedCinematic");
function IM(e) {
  const t = dl(e);
  return t ? Object.keys(t.cinematics) : [];
}
a(IM, "listCinematicNames");
const kM = $("cinematic.progress");
function bd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
a(bd, "progressFlagKey");
function AM(e, t, n, i) {
  game.user.setFlag(_, bd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
a(AM, "saveSegmentProgress");
function hb(e, t = "default") {
  game.user.unsetFlag(_, bd(e, t)).catch(() => {
  });
}
a(hb, "clearProgress");
function gb(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(_, bd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
a(gb, "getSavedProgress");
function Ti(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
a(Ti, "seenFlagKey");
function OM(e, t = "default") {
  return !!game.user.getFlag(_, Ti(e, t));
}
a(OM, "hasSeenCinematic");
function MM(e = 3e5) {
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
    n - o.timestamp > e && (kM.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(_, r).catch(() => {
    }));
  }
}
a(MM, "cleanupStaleProgressFlags");
function Yo(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
a(Yo, "resolveSceneId");
async function NM({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const s = Yo(e, i);
  return !s || !n ? !1 : (await n.unsetFlag(_, Ti(s, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${_}] Cinematic: cleared seen flag for "${t}" on scene ${s}.`), !0);
}
a(NM, "resetCinematicSeen");
async function _M({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const s = Yo(e, r);
  if (!s || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(_, Ti(s, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${_}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${s}.`), !0) : !1;
}
a(_M, "resetCinematicSeenForUser");
async function xM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Yo(e, i);
  if (!o) return !1;
  const s = Ti(o, t), l = n.users.map((d) => d.getFlag(_, s) ? d.unsetFlag(_, s) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${_}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
a(xM, "resetCinematicSeenForAll");
function PM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Yo(e, i);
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
a(PM, "getCinematicSeenStatus");
function $M({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Js,
  getWrapper: r = dl
} = {}) {
  const o = Yo(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
a($M, "hasCinematicData");
const pb = "eidolonCinematicEditor";
function FM(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
a(FM, "getSceneControlList");
function DM(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
a(DM, "getPreferredEditorControl");
function RM(e, t = pb) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
a(RM, "hasSceneControlTool");
function HM(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
a(HM, "addSceneControlTool");
function BM({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = pb
} = {}) {
  if (!t) return !1;
  const r = FM(e);
  if (!r.length) return !1;
  const o = DM(r);
  return !o || RM(o.tools, i) ? !1 : (HM(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
a(BM, "registerCinematicEditorButton");
function qM(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
a(qM, "listCanvasReadyCinematics");
function UM(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
a(UM, "findSavedProgressCandidate");
function yb(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
a(yb, "isCinematicSeen");
function jM(e, t, n) {
  return t.find((i) => !yb(e, i, n)) ?? null;
}
a(jM, "findFirstUnseenCinematic");
function WM(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : yb(e, r, n));
}
a(WM, "listSeenCinematics");
const af = class af {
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
a(af, "CinematicPlaybackSession");
let cu = af;
const uu = /* @__PURE__ */ new Set(), VM = $("cinematic.playback-progress");
function GM(e) {
  for (const t of uu)
    try {
      t(e);
    } catch (n) {
      VM.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
a(GM, "emitPlaybackEvent");
function zM(e) {
  return uu.add(e), () => uu.delete(e);
}
a(zM, "onPlaybackProgress");
const YM = $("cinematic.gates");
async function KM(e, t, n, {
  AnimatorClass: i = yi,
  createAwaitPromiseFn: r = ly,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const s = { ...e };
  YM.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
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
a(KM, "processGate");
function JM(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
a(JM, "getCrossSceneTransition");
async function XM({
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
  const u = JM(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${_}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), s == null || s(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(_, Ti(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${_}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
a(XM, "handleCrossSceneTransition");
async function QM({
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
  buildSegmentTimeline: d = hk,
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
    await ZM({ tl: m, abortController: l });
  } catch (y) {
    if (y.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw y;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
a(QM, "runSegmentTimeline");
function ZM({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
a(ZM, "waitForTimelineOutcome");
async function eN({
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
  applyLandingStates: m = mb
}) {
  return s.clearActiveRun(), l(e, t), c(), s.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${_}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${_}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
a(eN, "finalizeCinematicPlayback");
function tN({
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
  getSceneCinematic: r = Js,
  resolveTargets: o = cd,
  waitForTimeline: s = yM,
  waitForSelectorDependencies: l = db,
  stopSounds: c = lk,
  emitEvent: u = GM,
  getProgress: d = gb,
  saveProgress: f = AM,
  clearSceneProgress: h = hb,
  handleTransition: m = XM,
  logger: g = console,
  notifications: y = /* @__PURE__ */ a(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function v(b, S = "default", T = null) {
    var ce, Z, ue;
    const E = b ?? n();
    if (!E) return;
    const A = `${E}:${S}`;
    if (T || (T = /* @__PURE__ */ new Set()), T.has(A)) {
      g.warn(`[${_}] Cinematic: circular transition detected at "${A}". Stopping chain.`), (Z = (ce = y()) == null ? void 0 : ce.warn) == null || Z.call(ce, "Cinematic: circular transition detected, stopping.");
      return;
    }
    T.add(A), e.cancelRunning("replaced");
    const C = r(E, S);
    if (!C) {
      g.warn(`[${_}] Cinematic: no cinematic "${S}" on scene ${E}.`);
      return;
    }
    const L = await s();
    if (!L || n() !== E || (await l(), n() !== E)) return;
    const { targets: k, unresolved: N } = o(C);
    if (g.log(`[${_}] Cinematic "${S}": resolved ${k.size} targets`), N.length && g.warn(`[${_}] Cinematic "${S}": skipping ${N.length} unresolved: ${N.join(", ")}`), k.size === 0) {
      g.warn(`[${_}] Cinematic "${S}": no targets could be resolved on scene ${E}.`);
      return;
    }
    const x = Lk(C);
    e.setSnapshot(ok(x, k), k);
    const F = d(E, S), D = e.startWalker(), j = C.synchronized === !0 && game.user.isGM, R = fb(C);
    if (R.length === 0) {
      g.warn(`[${_}] Cinematic "${S}": no segments to execute.`);
      return;
    }
    const { startIdx: W, completedSegments: G } = bM(R, F);
    F && W > 0 && g.log(`[${_}] Cinematic "${S}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), vM(C, k, { cinematicName: S }), SM(C, k, R, W);
    let q = !1, B = !1;
    u({ type: "playback-start", sceneName: i() ?? E });
    try {
      for (let ie = W; ie < R.length; ie++) {
        if (D.signal.aborted) {
          q = !0;
          break;
        }
        if (n() !== E) {
          q = !0;
          break;
        }
        const de = R[ie], Me = C.segments[de];
        if (g.log(`[${_}] Cinematic "${S}": entering segment "${de}"`), u({ type: "segment-start", segmentName: de }), f(E, S, de, [...G]), Me.gate) {
          u({ type: "gate-wait", segmentName: de, gate: Me.gate });
          try {
            await KM(Me.gate, k, D);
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
        if (TM(Me, k, { cinematicName: S, segmentName: de }), (ue = Me.timeline) != null && ue.length && (await QM({
          id: E,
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
        EM(Me, k, { cinematicName: S, segmentName: de }), u({ type: "segment-complete", segmentName: de }), G.add(de);
        const K = await m({
          sceneId: E,
          cinematicName: S,
          data: C,
          segment: Me,
          visitedChain: T,
          clearProgress: h,
          stopSounds: c
        });
        if (K.handled) {
          e.clearActiveRun(), t == null || t(K.pending);
          return;
        }
      }
    } catch (ie) {
      B = !0, g.error(`[${_}] Cinematic "${S}" error on scene ${E}:`, ie);
    }
    await eN({
      id: E,
      cinematicName: S,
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
a(tN, "createCinematicPlaybackController");
function nN({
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
  let b = 0, S = null;
  function T(A) {
    S = A;
  }
  a(T, "setPendingCinematic");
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
    if (S && S.sceneId === k.id) {
      const R = S;
      S = null, C.info("Picking up pending cross-scene transition.", {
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
    S = null;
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
    const F = l(k.id, x, d);
    if (A !== b) return;
    if (F) {
      C.info("Resuming saved cinematic progress.", {
        sceneId: k.id,
        cinematicName: F.name,
        segmentName: F.savedProgress.currentSegment
      });
      try {
        await t(k.id, F.name);
      } catch (R) {
        C.error("Resumed cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: F.name
        });
      }
      return;
    }
    const D = c(k.id, x, f);
    if (!D) {
      if (C.debug("All canvasReady cinematics already seen.", { sceneId: k.id }), iN(k.id, x, h), n.cancelActiveHandle("already-seen"), await r(), A !== b) return;
      xm({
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
      cinematicName: D.name
    }), await r(), A === b)) {
      xm({
        cinematics: u(k.id, x, f, { exceptName: D.name }),
        sceneId: k.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(k.id, D.name);
      } catch (R) {
        C.error("CanvasReady cinematic playback failed.", R, {
          sceneId: k.id,
          cinematicName: D.name
        });
      }
    }
  }
  return a(E, "onCanvasReady"), { onCanvasReady: E, setPendingCinematic: T };
}
a(nN, "createCinematicCanvasReadyController");
function iN(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
a(iN, "clearAllCanvasReadyProgress");
function xm({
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
a(xm, "applyLandingStatesForCinematics");
const vd = new cu(), Sd = $("cinematic"), rN = le("cinematic", { logger: Sd });
let Xs = null;
const bb = nN({
  logger: Sd,
  playbackSession: vd,
  playCinematic: /* @__PURE__ */ a((...e) => Xs(...e), "playCinematic"),
  waitForReady: pM,
  waitForTagger: db,
  getCinematicData: dl,
  listCanvasReadyCinematics: qM,
  findSavedProgressCandidate: UM,
  findFirstUnseenCinematic: jM,
  listSeenCinematics: WM,
  getSavedProgress: gb,
  hasSeenCinematic: OM,
  clearProgress: hb,
  resolveAllTargets: cd,
  applyAllSegmentLandingStates: mb
});
({ playCinematic: Xs } = tN({
  playbackSession: vd,
  setPendingCinematic: bb.setPendingCinematic
}));
const oN = /* @__PURE__ */ a((e, t = "default") => NM({ sceneId: e, cinematicName: t }), "resetCinematic"), sN = /* @__PURE__ */ a((e, t, n = "default") => _M({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), aN = /* @__PURE__ */ a((e, t = "default") => xM({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), lN = /* @__PURE__ */ a((e, t = "default") => PM({ sceneId: e, cinematicName: t }), "getSeenStatus"), cN = /* @__PURE__ */ a((e, t) => $M({ sceneId: e, cinematicName: t }), "hasCinematic");
function uN() {
  vd.revert({ applyState: be, canvas });
}
a(uN, "revertCinematic");
function dN() {
  Hooks.on("getSceneControlButtons", (e) => {
    BM({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ a(() => {
        new ru({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
a(dN, "registerEditorButton");
function fN() {
  return rN.run(() => {
    Hooks.on("canvasReady", bb.onCanvasReady), dN(), Hooks.once("ready", () => {
      MM();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Xs,
        reset: oN,
        resetForUser: sN,
        resetForAll: aN,
        getSeenStatus: lN,
        has: cN,
        get: Js,
        list: IM,
        revert: uN,
        onPlaybackProgress: zM,
        TileAnimator: yi,
        registerBehaviour: ne,
        getBehaviour: yd,
        trigger: /* @__PURE__ */ a(async (t, n, i = "default") => {
          var s;
          const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
          if (!r) return;
          const o = Js(r, i);
          o && (o.trigger && o.trigger !== t || await Xs(r, i));
        }, "trigger")
      }, Sd.info("Cinematic API registered.", { version: 5 });
    });
  });
}
a(fN, "registerCinematicHooks");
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
al("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = Mn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, s = [];
  for (const { placeable: g } of o) {
    const y = new yi(g, e.animation);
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
    for (const { placeable: S, animator: T } of s)
      du(S.document, v) ? (b = !0, T.state !== "hover" && T.setState("hover")) : T.state === "hover" && T.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ a((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const v = y.toLocal(g);
    isNaN(v.x) || isNaN(v.y) || !o.filter(({ doc: S }) => du(S, v)).sort((S, T) => (T.doc.sort ?? 0) - (S.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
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
fN();
const vb = $("placeable-picker"), mN = le("placeable-picker", { logger: vb });
function hN() {
  return mN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ a((t) => Ks.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: Mn,
        /** Parse a selector string into { type, value }. */
        parseSelector: ad,
        /** Build a selector string from { type, value }. */
        buildSelector: Sk,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Sy,
        /** Canvas highlight utilities. */
        highlight: {
          add: Ys,
          remove: cr,
          has: Ry,
          clearAll: Hy
        }
      }, vb.info("API registered.");
    });
  });
}
a(hN, "registerPlaceablePickerHooks");
hN();
const Gr = "canvas-popup", gN = 100;
function pN(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
a(pN, "canvasToScreen");
function yN() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
a(yN, "getZoom");
function fu(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
a(fu, "resolveUnit");
function Pm(e) {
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
a(Pm, "resolveCanvasPopupAnchor");
function bN({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? vN(t).width : fu(e, n);
}
a(bN, "resolveCanvasPopupWidth");
function vN(e) {
  var i, r, o, s, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (s = globalThis.canvas) == null ? void 0 : s.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
a(vN, "getCanvasPopupAnchorSize");
function SN(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
a(SN, "getCanvasPopupAnchorPoint");
function TN(e, t) {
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
a(TN, "attachClickOutside");
function EN(e, t) {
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
a(EN, "attachRightClickOutside");
function CN(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return a(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
a(CN, "attachEscape");
function wN({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(TN(e, () => n("clickOutside"))), t.rightClickOutside && i.push(EN(e, () => n("rightClickOutside"))), t.escape && i.push(CN(e, () => n("escape"))), i;
}
a(wN, "attachCanvasPopupDismissals");
function LN({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = Gr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = gN;
  const n = document.createElement("div");
  return n.className = `${Gr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
a(LN, "createCanvasPopupDom");
function IN({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = bN({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
a(IN, "applyCanvasPopupContentWidth");
function kN(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
a(kN, "setCanvasPopupContent");
function AN(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${Gr}--visible`);
    });
    return;
  }
  e.classList.add(`${Gr}--visible`);
}
a(AN, "revealCanvasPopupElement");
function ON(e, t) {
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
a(ON, "removeCanvasPopupElement");
const ns = 8, $m = 0.5, Fm = Object.freeze({ x: -99999, y: -99999 });
function MN({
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
  const c = SN(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = yN(), d = o !== "screen", f = {
    x: c.x + fu(n.x, o),
    y: c.y + fu(n.y, o)
  }, h = pN(f);
  if (Math.abs(h.x - l.x) < $m && Math.abs(h.y - l.y) < $m)
    return { moved: !1, lastScreenPos: l };
  NN({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = _N({ rect: m, anchorX: i, anchorY: r }), y = s ? xN({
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
a(MN, "repositionCanvasPopup");
function NN({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
a(NN, "applyPopupScale");
function _N({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
a(_N, "computePopupOriginOffset");
function xN({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - ns, r = window.innerHeight - n.height - ns;
  return {
    x: Math.max(ns, Math.min(e, i)),
    y: Math.max(ns, Math.min(t, r))
  };
}
a(xN, "clampPopupPosition");
function PN({ logger: e }) {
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
a(PN, "createCanvasPopupEventBus");
var yn, ze, oi;
const lf = class lf {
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
yn = new WeakMap(), ze = new WeakMap(), oi = new WeakMap(), a(lf, "CanvasPopupTrackingController");
let mu = lf;
const Fl = /* @__PURE__ */ new Set(), $N = $("canvas-popup.core"), cf = class cf {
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
    this._anchor = Pm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = PN({ logger: $N }), this._tracking = new mu(), this._lastScreenPos = { ...Fm };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = LN({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, IN({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), AN(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ a((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...wN({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, Fl.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, Fl.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (ON(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    kN(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = Pm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...Fm }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = MN({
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
    for (const t of [...Fl])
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
a(cf, "CanvasPopup");
let Qs = cf;
const xn = "canvas-popup-options", FN = $("canvas-popup.option-list");
function DN({ sections: e = [] } = {}) {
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
          FN.error("Option list listener failed.", f, { event: l });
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
a(DN, "createOptionList");
const Sb = $("canvas-popup"), RN = le("canvas-popup", { logger: Sb });
function HN() {
  return RN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: Qs,
        content: { createOptionList: DN }
      }, Sb.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => Qs.destroyAll());
  });
}
a(HN, "registerCanvasPopupHooks");
HN();
function BN(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
a(BN, "buildAnimatorConfig");
function qN(e, t, n, i, {
  AnimatorClass: r = yi
} = {}) {
  Tb(e, i);
  const o = BN(n), s = new r(t, o);
  return s.start("idle"), i.set(e, s), s;
}
a(qN, "startHoverAnimator");
function Tb(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
a(Tb, "stopHoverAnimator");
const UN = $("tile-interactions.click-animation");
function Dl(e, t, n, i) {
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
a(Dl, "buildClickParams");
function jN(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
a(jN, "captureRefGeometry");
async function WN(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = Er
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", s = i(o);
  if (!s) {
    UN.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? jN(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await s.execute(
      Dl(r, t, m, d),
      { durationMS: l, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = l / 2;
  await s.execute(
    Dl(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await s.execute(
    Dl(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
a(WN, "playClickAnimation");
function Eb(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
a(Eb, "hasAnimationStates");
function VN({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = Eb(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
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
a(VN, "buildWatchedPlaceableEntry");
const GN = "eidolon-utilities";
async function zN(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: s = /* @__PURE__ */ a(() => null, "getHoveredPlaceableId"),
  playAnimation: l = WN,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${GN}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), Eb(e.animConfig) && (r(d, e.placeable, e.animConfig), s() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
a(zN, "handleWatchedPlaceableClick");
function YN(e, t) {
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
      return !Array.isArray(h) || h.length < 6 ? !1 : KN(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
a(YN, "pointWithinDrawing");
function KN(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[s], d = n[s + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
a(KN, "pointInPolygon");
function Dm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
a(Dm, "canvasEventToLocalPoint");
function Rm(e, t, {
  pointWithinTileFn: n = du,
  pointWithinDrawingFn: i = YN
} = {}) {
  let r = null, o = -1 / 0;
  for (const s of t.values()) {
    if (!(s.placeableType === "drawing" ? i(s.doc, e) : n(s.doc, e))) continue;
    const c = JN(s);
    c > o && (r = s, o = c);
  }
  return r;
}
a(Rm, "hitTestWatchedPlaceables");
function JN(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
a(JN, "getPlaceableSortScore");
function XN({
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
a(XN, "updatePlaceableHoverState");
function QN({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
a(QN, "resetPlaceableHoverState");
function ZN({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(s) {
    var f;
    const l = Dm(s);
    if (!l) return;
    const c = Rm(l, e.watchedPlaceables), u = document.getElementById("board"), d = XN({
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
    const l = Dm(s);
    if (!l) return;
    const c = Rm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || zN(c, {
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
    const s = QN({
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
a(ZN, "createBoardPointerController");
const Rl = "eidolon-utilities", e_ = "tile-animations", t_ = "tile-interactions", n_ = "idle-animation";
function i_(e) {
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
a(i_, "migrateIdleTweenToAlways");
function Cb(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Rl, e_);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Rl, n_), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Rl, t_);
  let r = [], o = [], s = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(i_);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || l.length > 0 ? { always: r, idle: o, hover: s, click: l } : null;
}
a(Cb, "readUnifiedConfig");
function r_({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Cb,
  buildEntry: i = VN,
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
  function d(b, S, T) {
    return e == null ? void 0 : e(b, S, T, s);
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
  function m(b, S, T) {
    const E = n(b), A = i({ doc: b, placeable: S, placeableType: T, config: E });
    return A ? (o.set(b.id, A), A.hasAnimations && d(b.id, S, E), A) : null;
  }
  a(m, "registerPlaceable");
  function g(b, S) {
    const T = b == null ? void 0 : b.id;
    if (!T) return null;
    const E = b.object;
    if (!E)
      return y(b), null;
    const A = n(b), C = i({ doc: b, placeable: E, placeableType: S, config: A });
    return C ? (f(T), o.set(T, C), C.hasAnimations && d(T, E, A), C) : (y(b), null);
  }
  a(g, "updatePlaceable");
  function y(b) {
    const S = b == null ? void 0 : b.id;
    return S ? (f(S), o.delete(S), c.delete(S), u.hoveredPlaceableId === S && (u.hoveredPlaceableId = null, v()), !0) : !1;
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
a(r_, "createInteractionSession");
function o_(e, t) {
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
a(o_, "scanCanvasInteractionPlaceables");
function s_(e, {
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
a(s_, "attachBoardInteractionListeners");
function a_(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
a(a_, "detachBoardInteractionListeners");
let Zs = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Qt = r_({
  startHoverAnimator: qN,
  stopHoverAnimator: Tb
}), Hl = ZN({
  state: Qt.state,
  startHoverAnimator: Qt.startAnimator,
  stopHoverAnimator: Qt.stopAnimator
});
function l_(e, t, n) {
  Qt.registerPlaceable(e, t, n);
}
a(l_, "registerPlaceable");
function fl() {
  Qt.resetForRebuild(), Mb(), o_(canvas, l_), Qt.hasWatchedPlaceables && Ob();
}
a(fl, "rebuild");
function c_() {
  fl();
}
a(c_, "refreshInteractions");
function wb(e) {
  Ib(e, "tile");
}
a(wb, "updateTile");
function u_(e) {
  kb(e);
}
a(u_, "removeTile");
function Lb(e) {
  Ib(e, "drawing");
}
a(Lb, "updateDrawing");
function d_(e) {
  kb(e);
}
a(d_, "removeDrawing");
function Ib(e, t) {
  Qt.updatePlaceable(e, t), Ab();
}
a(Ib, "updatePlaceable");
function kb(e) {
  Qt.removePlaceable(e), Ab();
}
a(kb, "removePlaceable");
function Ab() {
  if (!Qt.hasWatchedPlaceables) {
    Mb();
    return;
  }
  Zs.pointerMove || Ob();
}
a(Ab, "syncListeners");
function Ob() {
  const e = document.getElementById("board");
  Zs = s_(e, {
    onPointerMove: Hl.onPointerMove,
    onPointerDown: Hl.onPointerDown,
    onPointerLeave: Hl.onPointerLeave
  });
}
a(Ob, "attachCurrentBoardListeners");
function Mb() {
  const e = document.getElementById("board");
  Zs = a_(e, Zs);
}
a(Mb, "detachCurrentBoardListeners");
const Nb = [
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
], f_ = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], ea = {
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
}, Ss = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, _b = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function xb(e, t) {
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
a(xb, "readEffectSlot");
function Pb(e) {
  var u, d, f, h, m, g, y, v, b, S, T, E, A, C;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? xi.fromColor, k = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((v = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : v.value) ?? xi.toColor, N = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: k, mode: N, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((S = e.querySelector(".ti-click__from-scale")) == null ? void 0 : S.value), k = Number.parseFloat((T = e.querySelector(".ti-click__to-scale")) == null ? void 0 : T.value);
    return Number.isNaN(L) || Number.isNaN(k) || L <= 0 || k <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: k, ...o };
  }
  const s = ((E = e.querySelector(".ti-click__attribute")) == null ? void 0 : E.value) ?? Li.attribute, l = Number.parseFloat((A = e.querySelector(".ti-click__from")) == null ? void 0 : A.value), c = Number.parseFloat((C = e.querySelector(".ti-click__to")) == null ? void 0 : C.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: s, from: l, to: c, ...o };
}
a(Pb, "readClickSlot");
function Hm(e, t) {
  var o, s, l;
  const n = ((s = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : s.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: Bl(e, "ti-always-slot", t),
    idle: Bl(e, "ti-idle-slot", t),
    hover: Bl(e, "ti-hover-slot", t),
    click: m_(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
a(Hm, "readTileAnimationFormConfig");
function Bl(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = xb(r, n);
    o && i.push(o);
  }
  return i;
}
a(Bl, "readAllEffectSlots");
function m_(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Pb(n);
    i && t.push(i);
  }
  return t;
}
a(m_, "readAllClickConfigs");
const is = "eidolon-utilities", Bm = "tile-animations", h_ = "tile-interactions", g_ = "idle-animation";
let qi = null;
function p_({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (qi) {
      qm(i);
      return;
    }
    const o = Hm(t, ea);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (qi = new yi(r, o), qi.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    qm();
    const r = Hm(t, ea), o = y_(r), s = {
      [`flags.${is}.-=${Bm}`]: null,
      [`flags.${is}.-=${h_}`]: null,
      [`flags.${is}.-=${g_}`]: null
    };
    e.update(s).then(() => {
      if (o)
        return e.update({ [`flags.${is}.${Bm}`]: r });
    });
  });
}
a(p_, "bindTileAnimationSectionActions");
function y_(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
a(y_, "hasTileAnimationFormData");
function qm(e = null) {
  qi && (qi.detach(), qi = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
a(qm, "stopPreview");
function b_(e, t) {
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
a(b_, "appendInteractionOptions");
function v_(e, t) {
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
  }), i.appendChild(s), T_(i, o), e.appendChild(i);
}
a(v_, "appendMacroField");
function S_(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
a(S_, "appendPreviewActions");
function T_(e, t) {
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
a(T_, "bindMacroDrop");
let Y = null;
function ql() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
a(ql, "clearInsertIndicators");
function Um(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
a(Um, "setDragActive");
function ta(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
a(ta, "notifyReorder");
function $b(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    Y = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), Um(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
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
    Y.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), ta(l, o), s !== l && ta(s, o), Y = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), ql(), Um(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    Y = null;
  });
}
a($b, "makeDraggable");
function Fb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !Y || Y.group !== t) return;
    const r = Y.card, o = Y.sourceContainer;
    e.appendChild(r), ta(e, r), o !== e && ta(o, r), Y = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
a(Fb, "makeDropContainer");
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
function ki(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const s = document.createElement("input");
  s.type = "number", s.classList.add(t), s.value = String(n);
  for (const [l, c] of Object.entries(i)) s.setAttribute(l, c);
  return r.append(o, s), r;
}
a(ki, "buildNumberGroup");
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
function jm(e) {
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
  const n = Nb.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
a(jm, "summarizeEffectConfig");
function Wm(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = _b.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
a(Wm, "summarizeClickConfig");
function ml(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
a(ml, "renumberSlots");
function Vm(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = id(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Wm(e);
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
  function g(S, T) {
    if (m.innerHTML = "", S === "tile-tint") {
      const E = ar(), A = T.fromColor ?? xi.fromColor, C = T.toColor ?? xi.toColor, L = T.mode ?? "oklch", k = document.createElement("div");
      k.classList.add("idle-anim__range-row"), k.appendChild(hu("From", "ti-click__from-color", A)), k.appendChild(hu("To", "ti-click__to-color", C)), m.appendChild(k), m.appendChild(Ii(
        "Interpolation",
        "ti-click__color-mode",
        E.map((N) => ({ value: N, label: N, selected: N === L }))
      ));
    } else if (S === "tile-scale") {
      const E = T.fromScale ?? Ss.fromScale, A = T.toScale ?? Ss.toScale, C = document.createElement("div");
      C.classList.add("idle-anim__range-row"), C.appendChild(ki("From", "ti-click__from-scale", E, { step: "0.01", min: "0.01" })), C.appendChild(ki("To", "ti-click__to-scale", A, { step: "0.01", min: "0.01" })), m.appendChild(C);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const E = T.attribute ?? Li.attribute, A = T.from ?? Li.from, C = T.to ?? Li.to;
      m.appendChild(Ii(
        "Attribute",
        "ti-click__attribute",
        _b.map((k) => ({ value: k.value, label: k.label, selected: k.value === E }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(ki("From", "ti-click__from", A, { step: "0.01" })), L.appendChild(ki("To", "ti-click__to", C, { step: "0.01" })), m.appendChild(L);
    }
  }
  a(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? xi.period : Li.period), v = e.easing ?? "easeOutCubic";
  f.appendChild(ki("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(Ii(
    "Easing",
    "ti-click__easing",
    r.map((S) => ({ value: S, label: S, selected: S === v }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const S = b.value;
    g(S, S === "tile-tint" ? xi : S === "tile-scale" ? Ss : Li);
  }), s.addEventListener("click", (S) => {
    if (!S.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const T = Pb(o);
      T && (u.textContent = Wm(T));
    }
  }), d.addEventListener("click", (S) => {
    S.stopPropagation();
    const T = o.parentElement;
    o.remove(), T && ml(T, "ti-click-slot", "Animation");
  }), $b(o, { dropGroup: "click" }), o;
}
a(Vm, "buildClickSlot");
function Gm(e, t, n, i) {
  const r = e.name ?? "float", o = id(), s = ar(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = jm(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(E_(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function y(b, S) {
    g.innerHTML = "";
    const T = ea[b];
    if (T)
      for (const E of T) {
        const A = S[E.key] ?? E.default;
        if (E.type === "color")
          g.appendChild(hu(E.label, `ti-effect__${E.key}`, A));
        else if (E.type === "select") {
          let C;
          E.options === "interpolation" ? C = s.map((L) => ({ value: L, label: L, selected: L === A })) : Array.isArray(E.options) ? C = E.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === A })) : C = o.map((L) => ({ value: L, label: L, selected: L === A })), g.appendChild(Ii(E.label, `ti-effect__${E.key}`, C));
        } else
          g.appendChild(ki(E.label, `ti-effect__${E.key}`, A, E.attrs ?? {}));
      }
  }
  a(y, "renderParams"), y(r, e), l.appendChild(m);
  const v = l.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    y(v.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const S = xb(l, ea);
      S && (f.textContent = jm(S));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const S = l.parentElement;
    l.remove(), S && ml(S, n, i);
  }), $b(l, { dropGroup: "effect" }), l;
}
a(Gm, "buildEffectSlot");
function E_(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of Nb) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const l of f_) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), s.appendChild(c);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
a(E_, "buildEffectTypeSelect");
function C_(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = Vm(Ss, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const s = document.createElement("p");
  s.classList.add("idle-anim__hint"), s.textContent = "One-shot animation on click.", e.appendChild(s);
  for (let l = 0; l < t.length; l++)
    r.appendChild(Vm(t[l], l));
  return e.appendChild(r), Fb(r, {
    dropGroup: "click",
    onDrop() {
      ml(r, "ti-click-slot", "Animation");
    }
  }), r;
}
a(C_, "appendClickSection");
const w_ = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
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
    const m = d.querySelectorAll(`.${r}`).length, g = Gm(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(Gm(i[m], m, r, o));
  return e.appendChild(d), Fb(d, {
    dropGroup: s,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of w_)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      ml(d, r, o);
    }
  }), d;
}
a(Ul, "buildEffectCategory");
const L_ = "eidolon-idle-animation", I_ = "fa-solid fa-wave-pulse";
function k_(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
a(k_, "getPlaceableDocument");
function A_(e) {
  const t = Cb(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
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
  }), C_(n, t.click ?? []), b_(n, t), v_(n, t), S_(n), n;
}
a(A_, "buildSectionContent");
function Db(e, t) {
  var l;
  const n = he(t);
  if (!n) return;
  const i = k_(e);
  if (!i) return;
  const r = Xu(e, n, L_, "Animations", I_);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = A_(i);
  r.appendChild(s), (l = e.setPosition) == null || l.call(e, { height: "auto" }), p_({ doc: i, section: s, parentForm: o });
}
a(Db, "renderAnimationSection");
$("idle-animations.loop-runner");
const na = /* @__PURE__ */ new Map();
function Rb(e) {
  const t = na.get(e);
  t && (t.controller.abort(), na.delete(e), t.restore());
}
a(Rb, "stopLoopByKey");
function Hb(e) {
  const t = `${e}::`;
  for (const n of [...na.keys()])
    n.startsWith(t) && Rb(n);
}
a(Hb, "stopLoopsForTile");
function Bb() {
  for (const e of [...na.keys()])
    Rb(e);
}
a(Bb, "stopAllLoops");
const Td = "eidolon-utilities", qb = $("tile-interactions"), O_ = le("tile-interactions", { logger: qb }), Ub = ["tile-animations", "tile-interactions", "idle-animation"];
function M_() {
  Bb(), fl();
}
a(M_, "onCanvasTearDown");
function N_() {
  Bb(), fl();
}
a(N_, "onCanvasReady$3");
function __(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Td];
  !n || !Ub.some((o) => o in n || `-=${o}` in n) || (Hb(e.id), wb(e));
}
a(__, "onUpdateTile");
function x_(e) {
  wb(e);
}
a(x_, "onCreateTile");
function P_(e) {
  Hb(e.id), u_(e);
}
a(P_, "onDeleteTile");
function $_(e, t) {
  Db(e, t);
}
a($_, "onRenderTileConfig");
function F_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[Td];
  !n || !Ub.some((o) => o in n || `-=${o}` in n) || Lb(e);
}
a(F_, "onUpdateDrawing");
function D_(e) {
  Lb(e);
}
a(D_, "onCreateDrawing");
function R_(e) {
  d_(e);
}
a(R_, "onDeleteDrawing");
function H_(e, t) {
  Db(e, t);
}
a(H_, "onRenderDrawingConfig");
function B_() {
  return O_.run(() => {
    Hooks.on("canvasTearDown", M_), Hooks.on("canvasReady", N_), Hooks.on("createTile", x_), Hooks.on("updateTile", __), Hooks.on("deleteTile", P_), Hooks.on("renderTileConfig", $_), Hooks.on("createDrawing", D_), Hooks.on("updateDrawing", F_), Hooks.on("deleteDrawing", R_), Hooks.on("renderDrawingConfig", H_), Hooks.once("ready", () => {
      const e = game.modules.get(Td);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: fl,
        refresh: c_
      }, qb.info("Tile Interactions API registered."));
    });
  });
}
a(B_, "registerTileInteractionHooks");
B_();
const ia = /* @__PURE__ */ new Map(), q_ = $("door-links.behavior-registry");
function Ed(e, t) {
  ia.has(e) && q_.warn("Door-link behavior already registered; overwriting.", { name: e }), ia.set(e, t);
}
a(Ed, "registerBehavior");
function jb(e) {
  return ia.get(e);
}
a(jb, "getBehavior");
function ra() {
  return ia;
}
a(ra, "getAllBehaviors");
const U_ = {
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
}, j_ = {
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
}, zr = "eidolon-utilities", gu = "door-links", Wb = "door-link-default";
function At(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[gu]) ?? {};
}
a(At, "getDoorLinks");
function Yr(e, t) {
  const n = { [`flags.${zr}.${gu}`]: t }, i = At(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${zr}.${gu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
a(Yr, "setDoorLinks");
function W_(e, t) {
  const n = At(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const l = s.filter((c) => c !== t);
    l.length !== s.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Yr(e, r) : null;
}
a(W_, "removeWallFromAllLinks");
function Cd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[Wb]) ?? null;
}
a(Cd, "getDefaultState");
function Vb(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${zr}.${Wb}`]: t }, { render: !1 });
}
a(Vb, "captureDefaultState");
function Gb(e) {
  return Cd(e) ? Promise.resolve() : Vb(e);
}
a(Gb, "ensureDefaultState");
const V_ = $("door-links.controller");
async function zb(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = At(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let l = null;
  for (const c of r) {
    const u = jb(c);
    if (!u) {
      V_.warn("Unknown door-link behavior.", { behaviorName: c });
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
            l || (l = G_(n, e.id));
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
a(zb, "onDoorStateChange");
function G_(e, t) {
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
a(G_, "buildReverseIndex");
const Kr = /* @__PURE__ */ new WeakMap(), oa = /* @__PURE__ */ new Set();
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
  for (const S of y)
    g.lineStyle(S.w, n, S.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const v = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const S = {
      elapsed: 0,
      fn: /* @__PURE__ */ a((T) => {
        S.elapsed += T;
        const E = (Math.sin(S.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * E);
      }, "fn")
    };
    canvas.app.ticker.add(S.fn), v.pulseData = S, oa.add(S);
  }
  return Kr.set(e, v), !0;
}
a(wd, "highlightWall");
function pu(e) {
  var n, i;
  if (!e) return;
  const t = Kr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), oa.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Kr.delete(e));
}
a(pu, "removeWallHighlight");
function Yb() {
  var t, n, i;
  for (const r of oa)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  oa.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Kr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Kr.delete(r));
    }
}
a(Yb, "clearWallHighlights");
let Dn = null;
function z_(e) {
  var y, v, b, S, T;
  Dn && Dn.cancel();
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
  document.addEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.addEventListener("rightclick", f), (T = ui.notifications) == null || T.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var E;
    Dn && (Dn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (E = canvas.stage) == null || E.removeEventListener("rightclick", f), l && (pu(l), l = null), i == null || i());
  }
  return a(g, "cancel"), Dn = { cancel: g }, { cancel: g };
}
a(z_, "enterWallPickMode");
function Y_() {
  Dn && Dn.cancel();
}
a(Y_, "cancelWallPickMode");
function K_(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
a(K_, "formatWallCoords");
function J_(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
a(J_, "shortWallId");
function Kb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
a(Kb, "collectLinkedWallIds");
function X_(e) {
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
a(X_, "classifyWall");
function Q_(e, t) {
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
a(Q_, "pruneDoorLinks");
async function Z_({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ a(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = Kb(n), o = [];
  for (const s of e) {
    const l = s == null ? void 0 : s.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
a(Z_, "addSelectedWallsToBehavior");
async function ex({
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
a(ex, "recaptureLinkedWallDefaults");
function tx({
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
a(tx, "selectLinkedWallPlaceables");
function nx({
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
a(nx, "highlightLinkedWalls");
function Ld(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = X_(e);
  r.classList.add(s), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${J_(e.id)}  ${K_(e)}`, l.appendChild(c);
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
    g && wd(g, { color: ((y = ra().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
a(Ld, "buildWallEntry");
function sa(e) {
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
a(sa, "readLinksFromDOM");
const ht = "eidolon-door-links";
function ix(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const { count: l, wallList: c } = rx(s, t, n);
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
  return ox(s, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), sx(s, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), ax(s, c, r), s;
}
a(ix, "buildBehaviorSection");
function rx(e, t, n) {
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
a(rx, "appendBehaviorSectionChrome");
function jl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
a(jl, "createHeaderButton");
function ox(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), z_({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ a(() => Kb(sa(e.closest(`.${ht}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ a(async (u) => {
        await Gb(u), t.appendChild(Ld(u, n, i, s)), o(), r();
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
a(ox, "bindPickButton");
function sx(e, t, {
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
    const d = await Z_({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: sa(e.closest(`.${ht}`)),
      ensureDefaultState: Gb
    });
    for (const y of d.addedDocs)
      t.appendChild(Ld(y, e.dataset.behavior, i, s));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
a(sx, "bindAddSelectedButton");
function ax(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((s) => s.dataset.wallId);
    tx({
      wallIds: o,
      getWall: /* @__PURE__ */ a((s) => n.walls.get(s), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
a(ax, "bindSelectAllButton");
function dr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ht);
  const r = At(e), { links: o, pruned: s } = Q_(r, (m) => t.walls.has(m));
  s && Yr(e, o);
  const l = ra(), c = /* @__PURE__ */ a(() => {
    const m = sa(i);
    Yr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const y = o[m] ?? [];
    i.appendChild(ix(m, g, y, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var v;
    m.stopPropagation();
    const g = sa(i), y = await ex({
      links: g,
      getWall: /* @__PURE__ */ a((b) => t.walls.get(b), "getWall"),
      captureDefaultState: Vb
    });
    (v = ui.notifications) == null || v.info(`Re-captured defaults for ${y.count} linked wall(s).`), n();
  }), i.appendChild(u), nx({
    links: o,
    getWall: /* @__PURE__ */ a((m) => t.walls.get(m), "getWall"),
    behaviors: ra(),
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
a(dr, "buildDoorLinksContent");
const rs = "eidolon-door-links", lx = "Links", cx = "fa-solid fa-link";
function ux(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
a(ux, "findV2Body");
function dx(e, t, n, i) {
  const r = ux(t);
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
a(dx, "injectAsFieldset");
function fx(e, t, n, i) {
  var l;
  const r = Xu(e, t, rs, lx, cx);
  if (!r) return !1;
  if (e._eidolonActiveTab === rs && qu(e, rs), r.querySelector(`.${ht}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ a(() => {
    var c;
    e._eidolonActiveTab = rs, (c = r.querySelector(`.${ht}`)) == null || c.remove(), r.appendChild(dr(n, i, s));
  }, "refresh");
  return r.appendChild(dr(n, i, s)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
a(fx, "injectAsTab");
function mx(e, t, n, i) {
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
a(mx, "injectAsFormSection");
function Wl(e, t) {
  var c;
  const n = he(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(dx(e, n, i, r) || fx(e, n, i, r) || mx(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, l = Hooks.on(s, (u) => {
    if (u === e) {
      Yb(), Y_();
      const d = n.querySelector(`.${ht}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, l);
    }
  });
}
a(Wl, "renderDoorLinksTab");
const hx = "eidolon-utilities", Jb = $("door-links"), gx = le("door-links", { logger: Jb });
function px(e, t) {
  t.ds !== void 0 && e.door !== 0 && zb(e, t.ds);
}
a(px, "onUpdateWall");
function yx(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && W_(i, n);
}
a(yx, "onDeleteWall");
function bx(e, t) {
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
a(bx, "onRenderWallConfig$1");
async function vx(e) {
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
    h && await Yr(u, f);
  }
}
a(vx, "onCreateScene");
function Sx() {
  Yb();
}
a(Sx, "onCanvasReady$2");
function Tx() {
  return gx.run(() => {
    Hooks.on("updateWall", px), Hooks.on("deleteWall", yx), Hooks.on("renderWallConfig", bx), Hooks.on("createScene", vx), Hooks.on("canvasReady", Sx), Hooks.once("ready", () => {
      const e = game.modules.get(hx);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: Ed,
        getBehavior: jb,
        getAllBehaviors: ra,
        getDoorLinks: At,
        setDoorLinks: Yr,
        triggerDoor: zb
      }, Jb.info("API registered.");
    });
  });
}
a(Tx, "registerDoorLinksHooks");
const Jr = "eidolon-utilities", aa = "tokenOccluder", zm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function Id(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of Qb(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const s = At(r);
    Object.values(s).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
a(Id, "getLinkedDoorIds");
function Xb(e, t = e == null ? void 0 : e.parent) {
  var r, o, s;
  const n = Id(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Jr, aa)) ?? ((s = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Jr]) == null ? void 0 : s[aa]) ?? {};
  return {
    enabled: i.enabled ?? zm.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : zm.gateByLinkedDoors)
  };
}
a(Xb, "getTokenOccluderConfig");
function Ex(e, t = e == null ? void 0 : e.parent) {
  const n = Xb(e, t);
  if (!n.enabled) return !1;
  const i = Id(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = wx(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
a(Ex, "isTokenOccluderActive");
function Cx(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Jr}.${aa}`) || t != null && t(e, `flags.${Jr}.door-links`));
}
a(Cx, "touchesTokenOccluderState");
function Qb(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(Qb, "getSceneWalls");
function wx(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : Qb(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
a(wx, "getSceneWall");
function kd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
a(kd, "getTokenCenter$1");
function Lx(e) {
  const t = kd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return kx([
    t,
    { x: s, y: c },
    { x: l, y: c },
    { x: s, y: u },
    { x: l, y: u }
  ]);
}
a(Lx, "getTokenTestPoints");
function Zb(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = Ix(o, t, n, i);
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
a(Zb, "inspectWallIntersection");
function Ix(e, t, n, i) {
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
a(Ix, "getWallIntersection");
function kx(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
a(kx, "dedupePoints");
function Ax({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = kd,
  getTestPoints: o = Lx,
  inspectIntersection: s = Zb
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
    const m = Ox({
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
a(Ax, "evaluateTokenOcclusionState");
function Ox({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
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
    const d = Mx({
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
a(Ox, "evaluateViewerOcclusion");
function Mx({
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
a(Mx, "evaluateSampleOcclusion");
function Nx({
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
a(Nx, "applyOccludedTokenVisibility");
const _x = "eidolon-utilities", Vl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), Ad = $("token-occluders");
let Ai = null, Ui = !1, Od = 0;
function xx() {
  Ai = null;
}
a(xx, "invalidateTokenOccluderCache");
function Md() {
  xx();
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
function Px(e) {
  return Ui = !!e, Ad.info(`Token occluder debug ${Ui ? "enabled" : "disabled"}.`), Ui;
}
a(Px, "setTokenOccluderDebug");
function $x() {
  return {
    debugEnabled: Ui,
    visibilityCheckCount: Od,
    activeWallIds: xd().map((e) => e.document.id),
    visionSourceIds: _d().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
a($x, "getTokenOccluderDebugState");
function yu() {
  var i;
  const e = Fx();
  if (!e) return !1;
  if (e[Vl]) return !0;
  const t = /* @__PURE__ */ a(function(o, ...s) {
    o(...s), Ym(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(_x, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Vl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ a(function(...o) {
    n.apply(this, o), Ym(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Vl] = { mode: "direct", original: n }, !0;
}
a(yu, "patchTokenVisibilityGetter");
function ev(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
a(ev, "getOriginalTokenVisibility");
function Fx() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
a(Fx, "findRefreshVisibilityOwner");
function Ym(e) {
  Od += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Ui && Km(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Nd(e);
  Ui && Km(e, t, n), n.occluded && Nx({ token: e, occlusion: n });
}
a(Ym, "applyTokenOccluderVisibility");
function Nd(e) {
  return Ax({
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
  if ((Ai == null ? void 0 : Ai.sceneId) === e) return Ai.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => Ex(r.document));
  return Ai = { sceneId: e, walls: t }, t;
}
a(xd, "getActiveOccluderWalls");
function Km(e, t, n) {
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
a(Km, "logVisibilityCheck");
function Dx({ log: e = !0 } = {}) {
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
      coreVisible: ev(s),
      isVisible: s.isVisible,
      occlusion: Nd(s)
    }))
  };
  return e && Ad.info("Token occluder debug report.", i), i;
}
a(Dx, "debugSelectedTokenOccluders");
const Jm = "eidolon-token-occluder";
function Rx(e, t) {
  var f, h;
  const n = he(t);
  if (!n || n.querySelector(`.${Jm}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = Xb(i), o = Id(i), s = `flags.${Jr}.${aa}`, l = document.createElement("fieldset");
  l.className = Jm, l.innerHTML = `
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
  const c = Hx(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${s}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
a(Rx, "renderTokenOccluderWallConfig");
function Hx(e) {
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
a(Hx, "findMountPoint$1");
const Bx = "eidolon-utilities", qx = $("token-occluders"), Ux = le("token-occluders", { logger: qx });
function jx() {
  yu(), Md();
}
a(jx, "onCanvasReady$1");
function Gl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !Cx(t) || Md());
}
a(Gl, "onWallMutation$1");
function Wx(e, t) {
  Rx(e, t);
}
a(Wx, "onRenderWallConfig");
function Xm() {
  const e = game.modules.get(Bx);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Md,
    setDebug: Px,
    getDebugState: $x,
    debugSelection: Dx,
    evaluateToken: /* @__PURE__ */ a((t) => Nd(Qm(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ a((t, n, i) => Zb(Vx(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ a((t) => ev(Qm(t)), "getOriginalVisibility")
  });
}
a(Xm, "registerApi");
function tv() {
  return Ux.run(() => {
    Hooks.on("canvasReady", jx), Hooks.on("renderWallConfig", Wx), Hooks.on("createWall", (e) => Gl(e)), Hooks.on("deleteWall", (e) => Gl(e)), Hooks.on("updateWall", Gl), Hooks.once("ready", () => {
      yu(), Xm();
    }), game.ready && (yu(), Xm());
  });
}
a(tv, "registerTokenOccluderHooks");
function Qm(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(Qm, "resolveToken");
function Vx(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(Vx, "resolveWall");
tv();
Ed("reflect", U_);
Ed("passthru", j_);
Tx();
tv();
const Xr = "eidolon-utilities", Qr = "regionalSightWall", Zm = {
  enabled: !1,
  regionUuids: []
};
function hl(e) {
  var n, i, r;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Xr, Qr)) ?? ((r = (i = e == null ? void 0 : e.flags) == null ? void 0 : i[Xr]) == null ? void 0 : r[Qr]) ?? {};
  return {
    enabled: t.enabled ?? Zm.enabled,
    regionUuids: nv(t.regionUuids ?? t.regions ?? Zm.regionUuids)
  };
}
a(hl, "getRegionalSightWallConfig");
function Gx(e) {
  const t = hl(e);
  return t.enabled && t.regionUuids.length > 0;
}
a(Gx, "isRegionalSightWallConfigured");
function zx(e) {
  var n, i, r, o;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.sight !== void 0 || e.dir !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return t != null && t(e, `flags.${Xr}.${Qr}`) ? !0 : !!((o = (r = e.flags) == null ? void 0 : r[Xr]) != null && o[Qr]);
}
a(zx, "touchesRegionalSightWallState");
function nv(e) {
  const t = Array.isArray(e) ? e : typeof e == "string" ? e.split(",") : [], n = /* @__PURE__ */ new Set(), i = [];
  for (const r of t) {
    if (Array.isArray(r))
      throw new TypeError("Regional sight wall regionUuids must be a flat string array.");
    const o = String(r ?? "").trim();
    !o || n.has(o) || (n.add(o), i.push(o));
  }
  return i;
}
a(nv, "normalizeRegionUuids");
function iv(e, t, {
  fromUuidSyncFn: n = globalThis.fromUuidSync,
  cache: i = null
} = {}) {
  if (!e || !Array.isArray(t) || t.length === 0) return !1;
  let r = null;
  i && (r = i.get(e), r || (r = /* @__PURE__ */ new Map(), i.set(e, r)));
  for (const o of t) {
    const s = Jx(e), l = r == null ? void 0 : r.get(o);
    if ((l == null ? void 0 : l.signature) === s) {
      if (l.inside) return !0;
      continue;
    }
    const c = Yx(o, n), u = Kx(e, c);
    if (r == null || r.set(o, { signature: s, inside: u }), u) return !0;
  }
  return !1;
}
a(iv, "isTokenInsideAnyRegion");
function Yx(e, t = globalThis.fromUuidSync) {
  if (!e || typeof t != "function") return null;
  try {
    return t(e) ?? null;
  } catch {
    return null;
  }
}
a(Yx, "resolveRegionDocument");
function Kx(e, t) {
  var o, s, l;
  if (!e || !t) return !1;
  const n = t.object ?? t;
  if ((o = e.document) != null && o.parent && t.parent && e.document.parent !== t.parent) return !1;
  const i = rv(e);
  if (typeof e.testInsideRegion == "function")
    try {
      if (e.testInsideRegion(n, i)) return !0;
    } catch {
    }
  const r = Xx(e, i);
  if (!r) return !1;
  try {
    if ((l = (s = n == null ? void 0 : n.polygonTree) == null ? void 0 : s.testPoint) != null && l.call(s, r) || Array.isArray(n == null ? void 0 : n.polygons) && n.polygons.some((c) => {
      var u;
      return (u = c == null ? void 0 : c.contains) == null ? void 0 : u.call(c, r.x, r.y);
    }))
      return eh(n, e);
  } catch {
    return !1;
  }
  return !1;
}
a(Kx, "isTokenInsideRegion");
function rv(e) {
  var t, n, i;
  return {
    x: Number(e.x ?? ((t = e.document) == null ? void 0 : t.x) ?? 0),
    y: Number(e.y ?? ((n = e.document) == null ? void 0 : n.y) ?? 0),
    elevation: Number(((i = e.document) == null ? void 0 : i.elevation) ?? e.elevation ?? 0)
  };
}
a(rv, "getTokenPosition");
function Jx(e) {
  var i, r;
  const t = rv(e);
  return `${((r = (i = e == null ? void 0 : e.document) == null ? void 0 : i.parent) == null ? void 0 : r.id) ?? ""}:${t.x}:${t.y}:${t.elevation}`;
}
a(Jx, "getTokenMembershipSignature");
function Xx(e, t) {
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
a(Xx, "getTokenCenterPoint");
function eh(e, t) {
  var o, s, l, c, u;
  const n = Number(((o = t.document) == null ? void 0 : o.elevation) ?? t.elevation ?? 0), i = th(e.bottom ?? ((l = (s = e.document) == null ? void 0 : s.elevation) == null ? void 0 : l.bottom)), r = th(e.top ?? ((u = (c = e.document) == null ? void 0 : c.elevation) == null ? void 0 : u.top));
  return !(i != null && n < i || r != null && n > r);
}
a(eh, "elevationMatches");
function th(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(th, "toFiniteNumber$1");
const Qx = "eidolon-utilities", nh = Symbol("eidolonRegionalSightWallsPatch"), ih = Symbol("eidolonRegionalSightWallsLevelsPatch"), Ei = $("regional-sight-walls");
let ji = !1, ov = 0, Pd = /* @__PURE__ */ new WeakMap();
const rh = /* @__PURE__ */ new Set();
function Zr() {
  Pr();
  const e = canvas == null ? void 0 : canvas.perception;
  if (e != null && e.update)
    try {
      e.update({ refreshVision: !0 });
    } catch (t) {
      Ei.warn("Unable to refresh vision after regional sight wall change.", { error: String((t == null ? void 0 : t.message) ?? t) });
    }
}
a(Zr, "refreshRegionalSightWalls");
function Pr() {
  Pd = /* @__PURE__ */ new WeakMap();
}
a(Pr, "clearRegionalSightWallCache");
function Zx(e) {
  return ji = !!e, Ei.info(`Regional sight wall debug ${ji ? "enabled" : "disabled"}.`), ji;
}
a(Zx, "setRegionalSightWallDebug");
function eP() {
  return {
    debugEnabled: ji,
    edgeCheckCount: ov,
    configuredWallIds: oP().map((e) => {
      var t;
      return ((t = e.document) == null ? void 0 : t.id) ?? e.id;
    }).filter(Boolean)
  };
}
a(eP, "getRegionalSightWallDebugState");
function bu() {
  const e = lP(), t = e == null ? void 0 : e.prototype;
  if (!t || typeof t._testEdgeInclusion != "function") return !1;
  if (!t[nh]) {
    const n = t._testEdgeInclusion;
    t._testEdgeInclusion = /* @__PURE__ */ a(function(r, o, ...s) {
      const l = n.call(this, r, o, ...s);
      return l && (sv({
        polygon: this,
        edge: r,
        edgeTypes: o,
        coreIncluded: l
      }) ? l : !1);
    }, "patchedRegionalSightWallEdgeInclusion"), t[nh] = { original: n }, Ei.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion.");
  }
  return tP(), !0;
}
a(bu, "patchRegionalSightWalls");
function tP() {
  var n, i, r;
  const e = (r = (i = (n = globalThis.CONFIG) == null ? void 0 : n.Levels) == null ? void 0 : i.handlers) == null ? void 0 : r.SightHandler;
  if (!e || typeof e.shouldIgnoreWall != "function") return !1;
  if (e[ih]) return !0;
  const t = e.shouldIgnoreWall;
  return e.shouldIgnoreWall = /* @__PURE__ */ a(function(s, l, c, u, ...d) {
    const f = t.call(this, s, l, c, u, ...d);
    return f || (nP({ wall: s, collisionType: l, options: c, edge: u }) ? !0 : f);
  }, "patchedLevelsRegionalSightWallIgnore"), e[ih] = { original: t }, Ei.debug("Patched Levels SightHandler.shouldIgnoreWall."), !0;
}
a(tP, "patchLevelsRegionalSightWalls");
function nP({
  wall: e,
  collisionType: t,
  options: n = {},
  edge: i = null,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Pd
} = {}) {
  var f;
  if (!aP(t)) return !1;
  const s = $d(i) ?? (e == null ? void 0 : e.document) ?? e ?? null, l = Fd(s);
  if (!(l != null && l.configured)) return !1;
  const c = iP(n), u = l.config, d = iv(c, u.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ei.debug("Levels regional sight wall check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (i == null ? void 0 : i.id) ?? null,
    viewerTokenId: ((f = c == null ? void 0 : c.document) == null ? void 0 : f.id) ?? (c == null ? void 0 : c.id) ?? null,
    viewerInRegion: d,
    regionUuids: u.regionUuids
  }), !d;
}
a(nP, "shouldIgnoreRegionalSightWallForLevels");
function sv({
  polygon: e,
  edge: t,
  edgeTypes: n = null,
  coreIncluded: i = !0,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Pd
} = {}) {
  var f;
  if (ov += 1, !i) return !1;
  if (!rP(e, n)) return !0;
  const s = $d(t), l = Fd(s);
  if (!(l != null && l.configured)) return !0;
  const c = l.config, u = av(e), d = iv(u, c.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ei.debug("Regional sight wall edge check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (t == null ? void 0 : t.id) ?? null,
    viewerTokenId: ((f = u == null ? void 0 : u.document) == null ? void 0 : f.id) ?? (u == null ? void 0 : u.id) ?? null,
    viewerInRegion: d,
    regionUuids: c.regionUuids
  }), d;
}
a(sv, "shouldIncludeRegionalSightWallEdge");
function av(e) {
  var i, r;
  const t = ((i = e == null ? void 0 : e.config) == null ? void 0 : i.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (r = n == null ? void 0 : n.object) != null && r.document ? n.object : null;
}
a(av, "resolveViewerTokenFromPolygon");
function iP(e = {}) {
  var i, r, o, s;
  const t = ((r = (i = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : i.config) == null ? void 0 : r.source) ?? ((o = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : o.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (s = n == null ? void 0 : n.object) != null && s.document ? n.object : null;
}
a(iP, "resolveViewerTokenFromLevelsOptions");
function $d(e) {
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
a($d, "resolveWallDocumentFromEdge");
function rP(e, t = null) {
  var r, o, s;
  const n = ((r = e == null ? void 0 : e.config) == null ? void 0 : r.type) ?? (e == null ? void 0 : e.type) ?? ((s = (o = e == null ? void 0 : e.config) == null ? void 0 : o.source) == null ? void 0 : s.sourceType) ?? null;
  if (n === "sight") return !0;
  if (n && n !== "sight") return !1;
  const i = t && typeof t == "object" ? Object.keys(t) : [];
  return i.length === 0 ? !1 : oh(t.sight) && !i.some((l) => l !== "sight" && oh(t[l]));
}
a(rP, "isSightPolygon");
function oP() {
  var e;
  return (((e = canvas == null ? void 0 : canvas.walls) == null ? void 0 : e.placeables) ?? []).filter((t) => {
    var n;
    return !!((n = Fd(t.document)) != null && n.configured);
  });
}
a(oP, "getConfiguredRegionalSightWalls");
function Fd(e) {
  try {
    const t = hl(e);
    return {
      config: t,
      configured: t.enabled && t.regionUuids.length > 0
    };
  } catch (t) {
    return sP(e, t), null;
  }
}
a(Fd, "getRegionalSightWallRuntimeConfig");
function sP(e, t) {
  var r, o;
  const n = (e == null ? void 0 : e.uuid) ?? (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? "unknown-wall";
  if (rh.has(n)) return;
  rh.add(n);
  const i = `Invalid regional sight wall config on ${n}; treating it as a normal wall until the flag data is fixed.`;
  Ei.error(i, t), (o = (r = ui == null ? void 0 : ui.notifications) == null ? void 0 : r.error) == null || o.call(r, i);
}
a(sP, "reportInvalidRegionalSightWallConfig");
function oh(e) {
  return e ? typeof e == "number" ? e > 0 : typeof e == "object" && "mode" in e ? Number(e.mode) > 0 : !!e : !1;
}
a(oh, "isEdgeTypeActive");
function aP(e) {
  return e === 0 || e === "sight";
}
a(aP, "isLevelsSightCollision");
function lP() {
  var e, t, n, i, r, o;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.geometry) == null ? void 0 : n.ClockwiseSweepPolygon) ?? ((o = (r = (i = globalThis.CONFIG) == null ? void 0 : i.Canvas) == null ? void 0 : r.polygonBackends) == null ? void 0 : o.sight) ?? globalThis.ClockwiseSweepPolygon ?? null;
}
a(lP, "getClockwiseSweepPolygonClass");
const cP = {
  refresh: Zr,
  clearCache: Pr,
  setDebug: Zx,
  getDebugState: eP,
  getConfig: hl,
  isConfigured: Gx,
  shouldIncludeEdge: sv,
  resolveViewerToken: av,
  resolveWallDocument: $d
};
function sh() {
  var t, n;
  const e = (n = (t = game == null ? void 0 : game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, Qx);
  e && (e.api || (e.api = {}), e.api.regionalSightWalls = cP);
}
a(sh, "registerRegionalSightWallsApi");
function uP(e) {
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
a(uP, "buildRegionIndex");
function Dd(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Dd, "buildFolderPath");
function dP(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
a(dP, "filterRegionIndex");
function fP(e, {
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
a(fP, "buildRegionGroups");
function mP(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
a(mP, "parseRegionUuid");
function hP(e, t) {
  var o, s, l;
  const n = mP(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (s = i.regions) == null ? void 0 : s.get) == null ? void 0 : l.call(s, n.regionId)) ?? null : null;
}
a(hP, "resolveRegionUuid");
function lv(e, t, n, i = {}) {
  const { onSelect: r = null, resetAfterSelect: o = !1 } = i, s = e.querySelector('input[type="hidden"]'), l = e.querySelector(".eidutil-region-search"), c = e.querySelector(".eidutil-region-uuid"), u = e.querySelector(".eidutil-region-mode"), d = e.querySelector(".eidutil-region-clear"), f = e.querySelector(".eidutil-region-dropdown");
  if (!s || !l || !c || !u || !f) return;
  let h = null, m = l.value || "", g = !1;
  const y = /* @__PURE__ */ a(() => (h || (h = uP(game.scenes)), h), "ensureIndex"), v = /* @__PURE__ */ a((C) => {
    const L = y(), k = dP(L, C);
    if (k.length === 0) {
      f.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const N = fP(k, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: pc
    });
    let x = "";
    for (const F of N) {
      x += `<div class="eidutil-region-group-label"${F.isCurrentScene ? ' data-current-scene="true"' : ""}>${ke(F.key)}</div>`;
      for (const D of F.items)
        x += `<a class="eidutil-region-option" data-uuid="${ke(D.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${ke(D.regionName)}</a>`;
    }
    f.innerHTML = x;
  }, "renderOptions"), b = /* @__PURE__ */ a(() => {
    v(l.value === m ? "" : l.value), f.style.display = "block", requestAnimationFrame(() => {
      const C = f.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      C && C.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const C = /* @__PURE__ */ a((L) => {
        e.contains(L.target) || (S(), document.removeEventListener("pointerdown", C, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", C, !0);
    }, 0);
  }, "openDropdown"), S = /* @__PURE__ */ a(() => {
    f.style.display = "none", l.value = m;
  }, "closeDropdown"), T = /* @__PURE__ */ a((C, L) => {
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
    const k = L.dataset.uuid, N = L.textContent.trim(), x = y().find((F) => F.uuid === k);
    T(k, x ? `${x.regionName} — ${x.sceneName}` : N);
  }), d && d.addEventListener("click", (C) => {
    C.preventDefault(), T("", ""), c.value = "", l.focus();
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
      T("", "");
      return;
    }
    const L = hP(C, game.scenes);
    if (L) {
      const k = L.parent;
      T(C, `${L.name} — ${(k == null ? void 0 : k.name) || "?"}`), c.value = C;
    } else
      c.classList.add("eidutil-region-uuid-error"), setTimeout(() => c.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  c.addEventListener("keydown", (C) => {
    C.key === "Enter" ? (C.preventDefault(), A()) : C.key === "Escape" && c.blur();
  }), c.addEventListener("blur", A), l.addEventListener("keydown", (C) => {
    if (C.key === "Escape")
      S(), l.blur();
    else if (C.key === "Enter") {
      C.preventDefault();
      const L = f.querySelector(".eidutil-region-option");
      L && L.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
a(lv, "activateRegionPicker");
const eo = ["left", "right", "up", "down"], vu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Su = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, gP = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, pP = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function cv(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
a(cv, "detectDirection");
function uv(e, t) {
  return fv(e, t == null ? void 0 : t.ENTER, "first");
}
a(uv, "findEnterSegment");
function dv(e, t) {
  return fv(e, t == null ? void 0 : t.EXIT, "last");
}
a(dv, "findExitSegment");
function yP(e, t, n, i) {
  const r = bP(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? uv(e, i) : dv(e, i);
  if (!o) return !1;
  const s = cv(o.from, o.to);
  return n === "enter" ? r.has(pP[s]) : r.has(s);
}
a(yP, "matchesDirection");
function bP(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => eo.includes(n)));
}
a(bP, "parseDirectionSet");
function fv(e, t, n) {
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
a(fv, "findMovementSegment");
function mv(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
a(mv, "getRegionPickerDisplayLabel");
function hv({ name: e, uuid: t = "", displayLabel: n = "", escape: i, disabled: r = !1 }) {
  return `<input type="hidden"${e ? ` name="${i(e)}"` : ""}${r ? " disabled" : ""} value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
a(hv, "buildRegionPickerInputHtml");
function vP({ name: e, currentValue: t = "", escape: n }) {
  const i = SP(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Su[c]}"></i> <span>${vu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", s = i.length >= eo.length ? ' style="display:none"' : "", l = eo.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Su[c]}"></i> ${vu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${s}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
a(vP, "buildDirectionPillsInputHtml");
function SP(e) {
  return e ? e.split(",").filter((t) => eo.includes(t)) : [];
}
a(SP, "getSelectedDirections");
function TP(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  return (Array.isArray(e) ? e : []).map((i) => ({
    uuid: i,
    label: mv(i, { fromUuidSyncFn: t }) || i
  }));
}
a(TP, "buildRegionEntries");
function gv({ uuid: e, label: t, escape: n = ke }) {
  return `<span class="eidutil-pill" data-uuid="${n(e)}"><i class="fa-solid fa-draw-polygon"></i> <span>${n(t || e)}</span><a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a></span>`;
}
a(gv, "buildRegionPillHtml");
function EP({ name: e, entries: t = [], escape: n = ke }) {
  const i = t.map((o) => `<option value="${n(o.uuid)}" selected>${n(o.label || o.uuid)}</option>`).join("");
  return (t.length === 0 ? `<input type="hidden" class="eidutil-rsw-empty" name="${n(e)}" value="">` : "") + `<select class="eidutil-rsw-uuids" name="${n(e)}" multiple style="display:none">${i}</select>`;
}
a(EP, "buildHiddenRegionSelectHtml");
function CP({ selectName: e, entries: t = [], escape: n = ke }) {
  const i = t.map((l) => gv({ uuid: l.uuid, label: l.label, escape: n })).join(""), r = EP({ name: e, entries: t, escape: n }), o = t.length > 0 ? ' style="display:none"' : "", s = '<div class="eidutil-region-picker">' + hv({ name: "", uuid: "", displayLabel: "", escape: n, disabled: !0 }) + "</div>";
  return r + `<div class="eidutil-rsw-pills"><span class="eidutil-pill-empty-hint"${o}>No regions selected</span>` + i + `</div><div class="eidutil-rsw-add">${s}</div>`;
}
a(CP, "buildRegionMultiSelectHtml");
function wP(e, { currentSceneId: t, currentSceneFolder: n } = {}) {
  const i = e.querySelector(".eidutil-rsw-uuids"), r = e.querySelector(".eidutil-rsw-pills"), o = e.querySelector(".eidutil-pill-empty-hint"), s = e.querySelector(".eidutil-rsw-add .eidutil-region-picker");
  if (!i || !r || !s) return;
  const l = /* @__PURE__ */ a(() => [...r.querySelectorAll(".eidutil-pill")].map((f) => f.dataset.uuid), "currentUuids"), c = /* @__PURE__ */ a(() => {
    const f = l(), h = f.map((g) => {
      const y = document.createElement("option");
      return y.value = g, y.selected = !0, y;
    });
    i.replaceChildren(...h);
    const m = e.querySelector(".eidutil-rsw-empty");
    if (f.length === 0 && !m) {
      const g = document.createElement("input");
      g.type = "hidden", g.className = "eidutil-rsw-empty", g.name = i.name, g.value = "", e.insertBefore(g, i);
    } else f.length > 0 && (m == null || m.remove());
  }, "syncHiddenSelect"), u = /* @__PURE__ */ a(() => {
    o && (o.style.display = l().length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ a((f, h) => {
    const m = l();
    nv([...m, f]).length !== m.length && (r.insertAdjacentHTML("beforeend", gv({ uuid: f, label: h })), c(), u());
  }, "addRegion");
  r.addEventListener("click", (f) => {
    var m;
    const h = f.target.closest(".eidutil-pill-remove");
    h && (f.preventDefault(), (m = h.closest(".eidutil-pill")) == null || m.remove(), c(), u());
  }), lv(s, t, n, {
    onSelect: d,
    resetAfterSelect: !0
  }), c(), u();
}
a(wP, "activateRegionMultiSelect");
const ah = "eidolon-regional-sight-wall";
function LP(e, t) {
  var g, y;
  const n = he(t);
  if (!n || n.querySelector(`.${ah}`)) return;
  const i = e.document ?? ((g = e.object) == null ? void 0 : g.document) ?? e.object;
  if (!i) return;
  const r = hl(i), o = `flags.${Xr}.${Qr}`, s = TP(r.regionUuids), l = r.enabled ? "" : " eidutil-rsw-disabled", c = document.createElement("fieldset");
  c.className = ah, c.insertAdjacentHTML(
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
			<div class="eidutil-rsw-control">${CP({ selectName: `${o}.regionUuids`, entries: s })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
  );
  const u = IP(n);
  if (!u) return;
  u.appendChild(c);
  const d = i.parent, f = c.querySelector(".eidutil-rsw-control");
  f && wP(f, {
    currentSceneId: d == null ? void 0 : d.id,
    currentSceneFolder: Dd(d == null ? void 0 : d.folder)
  });
  const h = c.querySelector(`input[name="${o}.enabled"]`), m = c.querySelector(".eidutil-rsw-regions");
  h == null || h.addEventListener("change", () => {
    m == null || m.classList.toggle("eidutil-rsw-disabled", !h.checked);
  }), (y = e.setPosition) == null || y.call(e, { height: "auto" });
}
a(LP, "renderRegionalSightWallConfig");
function IP(e) {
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
a(IP, "findMountPoint");
const kP = $("regional-sight-walls"), AP = le("regional-sight-walls", { logger: kP });
function OP() {
  bu(), Zr();
}
a(OP, "onCanvasReady");
function zl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !zx(t) || Zr());
}
a(zl, "onWallMutation");
function MP() {
  return AP.run(() => {
    Hooks.on("canvasReady", OP), Hooks.on("renderWallConfig", LP), Hooks.on("createWall", (e) => zl(e)), Hooks.on("deleteWall", (e) => zl(e)), Hooks.on("updateWall", zl), Hooks.on("updateToken", () => {
      Pr();
    }), Hooks.on("updateRegion", () => {
      Pr(), Zr();
    }), Hooks.on("deleteRegion", () => {
      Pr(), Zr();
    }), Hooks.once("ready", () => {
      bu(), sh();
    }), game.ready && (bu(), sh());
  });
}
a(MP, "registerRegionalSightWallHooks");
MP();
const gl = "eidolon-utilities", pv = "sceneLinks";
function Ke(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[pv]) ?? [];
}
a(Ke, "getSceneLinks");
function pl(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${pv}`]: t }, n);
}
a(pl, "setSceneLinks");
function la(e, { label: t, target: n }, i = {}) {
  const r = Ke(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : pl(e, [...r, { label: t, target: n }], i);
}
a(la, "addSceneLink");
function to(e, t, n = {}) {
  const i = Ke(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : pl(e, r, n);
}
a(to, "removeSceneLink");
function NP(e, t) {
  const n = t.toLowerCase();
  return Ke(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
a(NP, "findLinkByLabel");
function _P(e, t, n, i = {}) {
  const o = Ke(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return pl(e, o, i);
}
a(_P, "updateLinkLabel");
const yv = "syncLinkedCriteria";
function Rd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[yv]) === !0;
}
a(Rd, "getSyncLinkedCriteria");
function bv(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${yv}`]: !!t }, n);
}
a(bv, "setSyncLinkedCriteria");
function fr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
a(fr, "resolveScene$1");
async function vv(e) {
  const t = fr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
a(vv, "navigateToLink");
let bi = !1;
function xP() {
  return bi;
}
a(xP, "isSyncing");
async function PP(e, t, n, i) {
  bi = !0;
  try {
    await la(e, { label: n, target: t.id }), await la(t, { label: i, target: e.id });
  } finally {
    bi = !1;
  }
}
a(PP, "addBidirectionalLink");
async function $P(e, t) {
  bi = !0;
  try {
    await to(e, t.id), await to(t, e.id);
  } finally {
    bi = !1;
  }
}
a($P, "removeBidirectionalLink");
async function FP(e) {
  bi = !0;
  try {
    for (const t of game.scenes)
      Ke(t).some((i) => i.target === e) && await to(t, e);
  } finally {
    bi = !1;
  }
}
a(FP, "cleanupDanglingLinks");
let Yl = !1;
async function DP(e, t) {
  if (Yl || !Rd(e)) return;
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
a(DP, "onCriteriaStateApplied");
function RP({
  currentScene: e,
  scenes: t,
  localizeFn: n = w
} = {}) {
  const i = HP(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: BP(n)
  };
}
a(RP, "buildAddLinkContext");
function HP(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Sv(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
a(HP, "buildSceneGroups");
function Sv(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Sv, "getFolderPath");
function BP(e) {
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
a(BP, "buildAddLinkLabels");
async function qP({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = fr,
  addLink: s = la,
  addBidirectional: l = PP,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, y;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await s(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((y = c == null ? void 0 : c.warn) == null || y.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
a(qP, "submitSceneLink");
function UP({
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
    const T = s.getBoundingClientRect();
    u.style.top = `${T.bottom + 2}px`, u.style.left = `${T.left}px`, u.style.width = `${T.width}px`;
  }, "positionDropdown"), m = jP(d), g = /* @__PURE__ */ a((T) => {
    const E = (T || "").toLowerCase().trim();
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
        const F = N.textContent.toLowerCase().includes(E) || L.includes(E);
        N.style.display = F ? "" : "none", F && (k = !0);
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
      const T = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      T && T.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), v = /* @__PURE__ */ a(() => {
    g(s.value === f ? "" : s.value), h(), u.style.display = "block", y(), setTimeout(() => {
      const T = /* @__PURE__ */ a((E) => {
        o.contains(E.target) || u.contains(E.target) || (b(), document.removeEventListener("pointerdown", T, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", T, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ a(() => {
    u.style.display = "none", s.value = f;
  }, "closeDropdown"), S = /* @__PURE__ */ a((T, E) => {
    i(T), t && (t.value = T), f = E, s.value = E, l && (l.style.display = T ? "" : "none"), u.style.display = "none";
  }, "select");
  s.addEventListener("focus", () => {
    s.select(), v();
  }), s.addEventListener("input", () => {
    g(s.value), h(), u.style.display = "block", s.value.trim() || y();
  }), u.addEventListener("pointerdown", (T) => {
    const E = T.target.closest(".eidutil-scene-option");
    E && (T.preventDefault(), T.stopPropagation(), S(E.dataset.id, E.textContent.trim()));
  }), l && l.addEventListener("click", (T) => {
    T.preventDefault(), S("", ""), s.focus();
  }), s.addEventListener("keydown", (T) => {
    if (T.key === "Escape")
      b(), s.blur();
    else if (T.key === "Enter") {
      T.preventDefault();
      const E = u.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      E && E.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), r(() => u.remove());
}
a(UP, "activateScenePicker");
function jP(e) {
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
a(jP, "buildDropdownGroupIndex");
const lh = "eidolon-utilities";
var Mh, bn, nr, Fo, si, Ha, ir, ft, Tv, Ev, xr, Ba;
const Rt = class Rt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    O(this, ft);
    O(this, bn, null);
    O(this, nr, null);
    O(this, Fo, "browse");
    O(this, si, null);
    O(this, Ha, null);
    O(this, ir, null);
    // ── Submit ────────────────────────────────────────────────────────────
    O(this, Ba, /* @__PURE__ */ a(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), s = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await qP({
        sourceScene: p(this, bn),
        targetId: o,
        label: s,
        addReverse: l,
        reverseLabel: c
      })).success && (p(this, nr) && p(this, nr).call(this), this.close());
    }, "#onSubmit"));
    I(this, bn, i ?? null), I(this, nr, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return RP({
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
        h.preventDefault(), M(this, ft, Tv).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    UP({
      root: r,
      hiddenTarget: o,
      currentFolder: Sv(p(this, bn)),
      onSelect: /* @__PURE__ */ a((f) => {
        I(this, ir, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ a((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const s = r.querySelector('input[name="targetUuid"]');
    s && s.addEventListener("input", () => {
      if (p(this, Fo) !== "uuid") return;
      const f = s.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const l = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    l && c && l.addEventListener("change", () => {
      c.style.display = l.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", p(this, Ba)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    M(this, ft, xr).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
bn = new WeakMap(), nr = new WeakMap(), Fo = new WeakMap(), si = new WeakMap(), Ha = new WeakMap(), ir = new WeakMap(), ft = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
Tv = /* @__PURE__ */ a(function(n) {
  I(this, Fo, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, ir) && (r.value = p(this, ir)), M(this, ft, xr).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    M(this, ft, xr).call(this);
  } else n === "sidebar" && M(this, ft, Ev).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
Ev = /* @__PURE__ */ a(function() {
  var d;
  M(this, ft, xr).call(this);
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
    g && (f.preventDefault(), f.stopPropagation(), I(this, Ha, m), s && (s.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), I(this, si, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), xr = /* @__PURE__ */ a(function() {
  p(this, si) && (p(this, si).call(this), I(this, si, null));
}, "#cleanupSidebar"), Ba = new WeakMap(), a(Rt, "AddLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${lh}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Mh = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Mh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${lh}/templates/scene-links-add.html`
  }
});
let Tu = Rt;
const ch = "eidolon-utilities";
var Nh, Do, vn, rr, qa;
const Ht = class Ht extends Re(De) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, Do, null);
    O(this, vn, null);
    O(this, rr, null);
    O(this, qa, /* @__PURE__ */ a(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await _P(p(this, Do), p(this, vn).target, r), p(this, rr) && p(this, rr).call(this), this.close());
    }, "#onSubmit"));
    I(this, Do, i ?? null), I(this, vn, r ?? null), I(this, rr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = fr((i = p(this, vn)) == null ? void 0 : i.target);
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
    o && o.addEventListener("submit", p(this, qa)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
Do = new WeakMap(), vn = new WeakMap(), rr = new WeakMap(), qa = new WeakMap(), a(Ht, "EditLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${ch}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Nh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : Nh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${ch}/templates/scene-links-edit.html`
  }
});
let Eu = Ht;
const uh = "eidolon-utilities";
var _h, ai, Sn, or, Ua;
const Bt = class Bt extends Re(De) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...s } = n ?? {};
    super(s);
    O(this, ai, null);
    O(this, Sn, null);
    O(this, or, null);
    O(this, Ua, /* @__PURE__ */ a(async (n) => {
      var s;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = fr(p(this, Sn));
      r && o ? await $P(p(this, ai), o) : await to(p(this, ai), p(this, Sn)), p(this, or) && p(this, or).call(this), this.close();
    }, "#onSubmit"));
    I(this, ai, i ?? null), I(this, Sn, r ?? null), I(this, or, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = fr(p(this, Sn)), i = n ? Ke(n).some((r) => {
      var o;
      return r.target === ((o = p(this, ai)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? p(this, Sn) ?? "",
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
    o && o.addEventListener("submit", p(this, Ua)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
ai = new WeakMap(), Sn = new WeakMap(), or = new WeakMap(), Ua = new WeakMap(), a(Bt, "RemoveLinkApplication"), U(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${uh}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((_h = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : _h.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${uh}/templates/scene-links-remove.html`
  }
});
let Cu = Bt;
const WP = "eidolon-utilities", VP = `modules/${WP}/templates/scene-links-tab.html`, os = $("scene-links.config-tab"), GP = {
  log: os.debug.bind(os),
  group: os.debug.bind(os),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, zP = vi(Tu), YP = vi(Eu), KP = vi(Cu), JP = Uu({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ a(() => w("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => QP(e, t, n), "renderContent"),
  logger: GP
});
function XP() {
  return JP.register();
}
a(XP, "registerSceneLinksConfigTab");
function QP(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  yl(e, t, i);
}
a(QP, "renderLinksTab");
async function yl(e, t, n) {
  var c, u, d;
  const i = n ?? Ae(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Ke(i).map((f) => {
    const h = fr(f.target);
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
  const l = await s(VP, {
    description: w("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Rd(i),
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
  t.innerHTML = l, ZP(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
a(yl, "renderLinksTabContent");
function ZP(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && vv(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      if (!c) return;
      const u = Ke(i).find((d) => d.target === c);
      u && await n$(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && await t$(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await e$(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", bv(i, o.checked);
  });
}
a(ZP, "bindTabEvents");
function e$(e, t, n) {
  e._eidolonActiveTab = "scene-links", zP({
    scene: n,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(e$, "openAddDialog");
function t$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", KP({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(t$, "openRemoveDialog");
function n$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", YP({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(n$, "openEditDialog");
const i$ = "eidolon-utilities", Cv = $("scene-links"), r$ = le("scene-links", { logger: Cv });
function o$(e) {
  xP() || FP(e.id);
}
a(o$, "onDeleteScene");
function s$() {
  return r$.run(() => {
    XP(), Hooks.on("deleteScene", o$), Hooks.on("eidolon-utilities.criteriaStateApplied", DP), Hooks.once("ready", () => {
      const e = game.modules.get(i$);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ke,
        setSceneLinks: pl,
        addSceneLink: la,
        removeSceneLink: to,
        findLinkByLabel: NP,
        navigateToLink: vv,
        getSyncLinkedCriteria: Rd,
        setSyncLinkedCriteria: bv
      }, Cv.info("API registered.");
    });
  });
}
a(s$, "registerSceneLinksHooks");
s$();
const $n = "application/x-foundry-region-shape";
function a$({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
a(a$, "serializeShapeDragPayload");
function l$(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
a(l$, "parseShapeDragPayload");
function c$({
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
  const l = e.sourceRegionUuid === t, c = dh(i, n.length);
  if (l && !r && (c === s || c === s + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(s, 1);
    const h = dh(i, f.length), m = s < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: s } : null
  };
}
a(c$, "createShapeDropPlan");
function dh(e, t) {
  return e === -1 ? t : e;
}
a(dh, "resolveInsertIndex");
const fh = ["rs-shape--insert-before", "rs-shape--insert-after"], mh = ["is-dragging", "rs-drop-over"];
function Hd(e = document) {
  for (const t of e.querySelectorAll(fh.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...fh);
}
a(Hd, "clearAllShapeDragIndicators");
function wv(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
a(wv, "setShapeDragContainersActive");
function u$(e, t = document) {
  Hd(t), wv(e, !1);
  for (const n of t.querySelectorAll(mh.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...mh);
}
a(u$, "cleanupShapeDragClasses");
function d$(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
a(d$, "ensureShapeDragHandle");
function hh(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
a(hh, "computeShapeDropMode");
function f$(e, t) {
  Hd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
a(f$, "markShapeInsertPosition");
const Bd = /* @__PURE__ */ new Map();
function gh() {
  return Array.from(Bd.values(), (e) => e.container);
}
a(gh, "trackedContainers");
async function ph(e, t, n) {
  const i = l$(e.dataTransfer.getData($n)), r = c$({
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
a(ph, "handleShapeDrop");
function m$(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of s) {
    const c = Number(l.dataset.shapeIndex);
    d$(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = a$({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData($n, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), wv(gh(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes($n) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", f$(l, hh(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), Hd(), !d.dataTransfer.types.includes($n)) return;
      const h = hh(l, d.clientY) === "before" ? c : c + 1;
      ph(d, i, h);
    }), l.addEventListener("dragend", () => {
      u$(gh());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes($n) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes($n) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes($n) && ph(l, i, -1);
  }), Bd.set(i.uuid, { app: e, container: o });
}
a(m$, "injectShapeDragHandles");
function h$(e) {
  const t = e.document;
  t && Bd.delete(t.uuid);
}
a(h$, "cleanupShapeDrag");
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
const g$ = 32;
function p$(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
a(p$, "polygonToPath");
function y$(e, t, n) {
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
a(y$, "rectangleToPath");
function b$(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, l = r * t, c = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
a(b$, "circleToPath");
function v$(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = s * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), y = Math.sin(m), v = [];
  for (let b = 0; b < i; b++) {
    const S = 2 * Math.PI * b / i, T = Math.cos(S) * f, E = Math.sin(S) * h;
    v.push(new n.IntPoint(Math.round(u + g * T - y * E), Math.round(d + y * T + g * E)));
  }
  return v;
}
a(v$, "ellipseToPath");
function Lu(e, t, n, i = {}) {
  const r = i.vertexCount ?? g$;
  switch (e.type) {
    case "polygon":
      return p$(e.points, t, n);
    case "rectangle":
      return y$(e, t, n);
    case "circle":
      return b$(e, t, n, r);
    case "ellipse":
      return v$(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
a(Lu, "shapeToClipperPath");
function Lv(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
a(Lv, "clipperPathToPolygonShape");
const S$ = 100, T$ = 32;
function Iv(e, t, n = {}) {
  const i = n.scalingFactor ?? S$, r = n.vertexCount ?? T$, o = [], s = [];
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
    for (const { path: S, hole: T } of wu(u))
      T || h.push(S);
    const m = [];
    for (const S of s) {
      const T = Lu(S, i, t, { vertexCount: r });
      t.Clipper.Orientation(T) || T.reverse(), m.push(T);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const v = [];
    for (const S of y)
      t.Clipper.Orientation(S) && S.reverse(), v.push(S);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(v, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of wu(d))
    f.push(Lv(h, i, m));
  return f;
}
a(Iv, "mergeShapes");
function E$(e, t) {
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
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Iv(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
a(E$, "injectMergeButton");
var xh, hr, kv, Av;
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
    super._onRender(n, i), M(this, hr, kv).call(this);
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
hr = new WeakSet(), kv = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, hr, Av).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Av = /* @__PURE__ */ a(async function() {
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
      /* @__PURE__ */ new Set([...((xh = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : xh.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
function Ov(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(Lu(o, t, n, { vertexCount: i }));
  return r;
}
a(Ov, "nonHoleShapePaths");
function yh(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
a(yh, "unionClipperPaths");
function C$(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > s);
}
a(C$, "clipperPathsHaveAreaIntersection");
function w$(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
a(w$, "subtractClipperPathsToPolyTree");
function L$(e) {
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
              const y = m - c, v = g - u, b = f * y - h * v + c, S = h * y + f * v + u;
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
a(L$, "regionShapesBBox");
function I$(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
a(I$, "bboxesOverlap");
const Mv = 100, Nv = 32;
function k$(e, t, n = {}) {
  const i = n.scalingFactor ?? Mv, r = n.vertexCount ?? Nv, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = L$(c);
    if (!u) continue;
    const d = Ov(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      I$(o[l].bbox, o[c].bbox) && C$(o[l].paths, o[c].paths, t, i) && (s.add(o[l].region), s.add(o[c].region));
  return [...s];
}
a(k$, "findOverlappingRegions");
function A$(e, t, n = {}) {
  const i = n.scalingFactor ?? Mv, r = n.vertexCount ?? Nv;
  let o = [];
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Ov(u, i, t, r);
    if (l === 0) {
      o = yh(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = w$(d, o, t), h = [];
    for (const { path: g, hole: y } of wu(f))
      h.push(Lv(g, i, y));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    s.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = yh(m, t);
  }
  return s;
}
a(A$, "resolveOverlaps");
var Ph, Kt, Tn, It, Nn, _v, xv, Pv;
const je = class je extends Re(De) {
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
    O(this, Tn, /* @__PURE__ */ new Set());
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
        excluded: p(this, Tn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, Nn, _v).call(this);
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
    const i = k$(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new je({ regions: i }).render(!0);
  }
};
Kt = new WeakMap(), Tn = new WeakMap(), It = new WeakMap(), Nn = new WeakSet(), _v = /* @__PURE__ */ a(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, Nn, xv).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(s.dataset.index), u = p(this, Kt)[c];
      u && (p(this, Tn).has(u.id) ? p(this, Tn).delete(u.id) : p(this, Tn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, Nn, Pv).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
xv = /* @__PURE__ */ a(function(n) {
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
}, "#bindDragReorder"), Pv = /* @__PURE__ */ a(async function() {
  const n = p(this, Kt).filter((s) => !p(this, Tn).has(s.id)), i = A$(n, ClipperLib);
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
      /* @__PURE__ */ new Set([...((Ph = te(je, je, "DEFAULT_OPTIONS")) == null ? void 0 : Ph.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
function O$(e, t) {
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
      const b = (v.shapes ?? []).map((T) => foundry.utils.deepClone(T)), S = Iv(b, ClipperLib);
      S && (S.length >= b.length || h.push({ _id: v.id, shapes: S }));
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
a(O$, "injectRegionLegendButtons");
const M$ = $("region-shapes"), N$ = le("region-shapes", { logger: M$ });
function _$() {
  return N$.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      m$(e, t), E$(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      h$(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      O$(e, t);
    });
  });
}
a(_$, "registerRegionShapeHooks");
_$();
const Pi = _, qd = "softVisionAttenuation", Ud = "softVisionBrightness", jd = "softVisionContrast", Wd = "softVisionSaturation", $r = "softFade", $i = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function ss(e) {
  try {
    const t = Number(game.settings.get(Pi, e));
    return Number.isFinite(t) ? t : $i[bh(e)];
  } catch {
    return $i[bh(e)] ?? 0;
  }
}
a(ss, "getNumberSetting");
function bh(e) {
  return {
    [qd]: "attenuation",
    [Ud]: "brightness",
    [jd]: "contrast",
    [Wd]: "saturation"
  }[e];
}
a(bh, "settingToDefaultKey");
function x$(e) {
  game.settings.register(Pi, qd, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, Ud, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, jd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, Wd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
a(x$, "registerSettings");
const P$ = $("soft-vision.vision-mode");
function $$() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
a($$, "getVisionModeClass");
function F$() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
a(F$, "getColorAdjustmentsShader");
function D$() {
  const e = $$(), t = F$();
  return !e || !t ? null : new e({
    id: $r,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: ss(qd),
        brightness: ss(Ud),
        contrast: ss(jd),
        saturation: ss(Wd)
      }
    }
  });
}
a(D$, "buildSoftVisionMode");
function Kl() {
  var t;
  const e = D$();
  return e ? (CONFIG.Canvas.visionModes[$r] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (P$.warn("Required classes not available yet; deferring."), !1);
}
a(Kl, "refreshVisionMode");
const $v = $("soft-vision"), R$ = le("soft-vision", { logger: $v });
function H$() {
  return R$.run(() => {
    Hooks.once("init", () => {
      x$(Kl);
    }), Hooks.once("setup", () => {
      Kl();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[$r] || Kl();
      const e = game.modules.get(Pi);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: $r,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode($r, !0);
        }
      }, $v.info("API registered.");
    });
  });
}
a(H$, "registerSoftVisionHooks");
H$();
const Au = _, Ou = "softLightFade", dt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), vh = $("soft-light.shader-patch"), B$ = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, q$ = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Jl = "uniform float saturation;", U$ = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function j$() {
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
a(j$, "collectIlluminationShaders");
function W$(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Jl);
  if (n === -1)
    return vh.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Jl.length) + B$ + t.slice(n + Jl.length), r = i.indexOf(U$);
  if (r === -1)
    return vh.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + q$ + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: dt.enabled,
    softFadeThreshold: dt.threshold,
    softFadeSaturation: dt.saturation,
    softFadeBrightness: dt.brightness
  }), !0;
}
a(W$, "patchShaderClass");
function V$() {
  const e = j$();
  let t = 0;
  for (const n of e)
    W$(n) && t++;
  return t;
}
a(V$, "patchIlluminationShaders");
const G$ = $("soft-light.uniforms");
function z$() {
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
a(z$, "getBaseLightSourceProto");
function Y$() {
  const e = z$();
  if (!e)
    return G$.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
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
a(Y$, "patchUniformUpdater");
function K$() {
  Hooks.on("renderAmbientLightConfig", J$);
}
a(K$, "registerLightConfigUI");
function J$(e, t) {
  var b, S, T, E;
  const n = he(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((S = r.getFlag) == null ? void 0 : S.call(r, Au, Ou)) ?? {}, s = o.enabled ?? dt.enabled, l = o.threshold ?? dt.threshold, c = o.saturation ?? dt.saturation, u = o.brightness ?? dt.brightness, d = `flags.${Au}.${Ou}`, f = document.createElement("fieldset");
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
    const C = (T = A.parentElement) == null ? void 0 : T.querySelector(".range-value");
    C && A.addEventListener("input", () => {
      C.textContent = A.value;
    });
  }
  (E = e.setPosition) == null || E.call(e, { height: "auto" });
}
a(J$, "handleRender");
const Mu = $("soft-light"), X$ = le("soft-light", { logger: Mu });
function Q$() {
  return X$.run(() => {
    Hooks.once("init", () => {
      const e = V$();
      Mu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      Y$() && Mu.info("Uniform updater installed.");
    }), K$();
  });
}
a(Q$, "registerSoftLightHooks");
Q$();
function Vd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (Fv() ? void 0 : globalThis.CanvasAnimation);
}
a(Vd, "getCanvasAnimationClass");
function Gd() {
  var e, t, n, i, r, o, s;
  return ((e = globalThis.TokenDocument) == null ? void 0 : e.implementation) ?? ((i = (n = (t = globalThis.foundry) == null ? void 0 : t.documents) == null ? void 0 : n.TokenDocument) == null ? void 0 : i.implementation) ?? ((s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.documentClass) == null ? void 0 : s.implementation);
}
a(Gd, "getTokenDocumentImplementation");
function Fv() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
a(Fv, "isFoundryV13OrLater");
function Nu(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = Z$(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => eF(r == null ? void 0 : r.action));
  if (Fv()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
a(Nu, "isForcedMovementEvent");
function Z$(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
a(Z$, "getMovementWaypoints");
function eF(e) {
  var i, r, o, s, l, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (l = (s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : s.actions) == null ? void 0 : l[e]) == null ? void 0 : c.teleport) === !0;
}
a(eF, "isForcedMovementAction");
function Dv({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (s) => s.active && s.isGM && s.can("TOKEN_CREATE") && s.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(tF), !!o[0].isSelf);
}
a(Dv, "shouldTeleport");
function tF(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || nF(e.id, t.id);
}
a(tF, "compareTeleportExecutors");
function nF(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
a(nF, "compareUserIds");
async function iF({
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
a(iF, "handleDirectionalTeleportEvent");
function Rv(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = Hv
} = {}) {
  const s = e.document.parent, l = s.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!l.isGridless) {
    const y = [], [v, b, S, T] = l.getOffsetRange(
      new i(0, 0, s.dimensions.width, s.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let E = v; E < S; E++)
      for (let A = b; A < T; A++) {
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
    const v = h[y] * 2, b = h[y + 1] * 2, S = h[y + 2] * 2, T = Math.abs(
      (f[b] - f[v]) * (f[S + 1] - f[v + 1]) - (f[S] - f[v]) * (f[b + 1] - f[v + 1])
    ) / 2;
    g += T, m.push(T);
  }
  for (let y = 0; y < 10; y++) {
    let v, b = g * n();
    for (v = 0; v < m.length - 1 && (b -= m[v], !(b < 0)); v++)
      ;
    const S = 3 * v, T = h[S] * 2, E = h[S + 1] * 2, A = h[S + 2] * 2, C = Math.sqrt(n()), L = n(), k = C * (1 - L), N = C * L, x = Math.round(
      f[T] + (f[E] - f[T]) * k + (f[A] - f[T]) * N - u.x
    ), F = Math.round(
      f[T + 1] + (f[E + 1] - f[T + 1]) * k + (f[A + 1] - f[T + 1]) * N - u.y
    ), D = { x, y: F, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint(D)) && t.testInsideRegion(e, D)) {
      d = D;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
a(Rv, "getRandomDestination");
function Hv(e, t) {
  const n = t.document.elevation, i = _u(e.bottom), r = _u(e.top), o = i != null, s = r != null;
  return o && s ? oF(n, i, r) : o ? Math.max(n, i) : s ? Math.min(n, r) : n;
}
a(Hv, "resolveClampedTokenElevation");
function rF(e, t) {
  const n = _u(e.bottom);
  return n ?? Hv(e, t);
}
a(rF, "resolveRegionBottomElevation");
function _u(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(_u, "toFiniteNumber");
function oF(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
a(oF, "clamp");
async function Bv(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: s = Gd(),
  combats: l = ((y) => (y = globalThis.game) == null ? void 0 : y.combats)() ?? [],
  socket: c = ((v) => (v = globalThis.game) == null ? void 0 : v.socket)(),
  panToToken: u = !1,
  canvas: d = globalThis.canvas
} = {}) {
  const b = t.parent, S = e.parent, T = t.object ?? new r(t);
  let E;
  if (S === b)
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
    C = i(T, A);
  } finally {
    t.object || T.destroy({ children: !0 }), (!E.id || !E.object) && A.destroy({ children: !0 });
  }
  if (e === E)
    return await e.update(C, { teleport: !0, forced: !0 }), u && n.isSelf && await Sh({ token: e, destination: C, canvas: d }), { destinationToken: e, destination: C, crossScene: !1 };
  E.updateSource(C);
  const L = E.toObject();
  b.tokens.has(e.id) ? delete L._id : L._id = e.id, E = await s.create(E, {
    parent: b,
    keepId: !0
  });
  for (const k of l) {
    const N = [];
    for (const x of k.combatants)
      x.sceneId === S.id && x.tokenId === e.id && N.push({
        _id: x.id,
        sceneId: b.id,
        tokenId: E.id
      });
    N.length && await k.updateEmbeddedDocuments("Combatant", N);
  }
  return await e.delete(), n.isSelf ? (S.isView && await b.view(), u && await Sh({ token: E, destination: C, canvas: d })) : S.id === n.viewedScene && await c.emit("pullToScene", b.id, n.id), { destinationToken: E, destination: C, crossScene: !0 };
}
a(Bv, "teleportTokenToRegion");
async function Sh({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = sF({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
a(Sh, "panCanvasToToken");
function sF({ token: e, destination: t, canvas: n }) {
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
a(sF, "getTokenCenter");
function aF({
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
      return cv(c, u);
    }
    static _findEnterSegment(c) {
      return uv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return dv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return yP(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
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
      await iF({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: Vd(),
        confirmDialog: /* @__PURE__ */ a((u, d) => s._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ a((u, d, f) => s._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((u, d, f) => s._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return Dv({ token: c, destination: u, user: d, users: game.users });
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
      return Rv(c, u);
    }
    static async _teleportToken(c, u, d) {
      await Bv(c, u, d, {
        getDestination: /* @__PURE__ */ a((f, h) => s._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Gd(),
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
a(aF, "createDirectionalTeleportRegionBehaviorType");
function lF(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), s = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !s || !l) return;
  Th(e, t), t && t.addEventListener("change", () => Th(e, t));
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
    const g = qv(t), y = document.createElement("span");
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
a(lF, "activateDirectionPills");
function qv(e) {
  return (e == null ? void 0 : e.value) === "enter" ? gP : Su;
}
a(qv, "getDirectionIconMap");
function Th(e, t) {
  const n = qv(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
a(Th, "refreshDirectionPillIcons");
function cF(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) lF(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = Dd(i == null ? void 0 : i.folder), s = t.querySelectorAll(".eidutil-region-picker");
  for (const u of s) lv(u, r, o);
}
a(cF, "bindDirectionalTeleportConfigInteractions");
function uF({ StringField: e, escape: t = ke }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = mv(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = hv({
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
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = vP({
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
a(uF, "createDirectionalTeleportFieldClasses");
const Uv = "eidolon-utilities", dF = "directionalTeleport", Xl = `${Uv}.${dF}`, fF = `[${Uv}] Directional Teleport:`, jv = $("directional-teleport"), mF = le("directional-teleport", { logger: jv });
mF.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = uF({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", cF);
    const o = aF({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: fF
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Xl]: o
    }), CONFIG.RegionBehavior.typeLabels[Xl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[Xl] = "fa-solid fa-compass", jv.info("Behavior registered.");
  });
});
const Wv = "eidolon-utilities", Vv = "elevatorStop", Ts = `${Wv}.${Vv}`, Xt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, no = "__eidolon_dialog_cancel__";
async function hF({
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
  const y = bF(i);
  if (y.length === 0) return null;
  const v = vF(r), b = yF({ prompt: t, fieldLabel: n, choices: y, checkboxes: v });
  return typeof (d == null ? void 0 : d.wait) == "function" ? gF({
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
  }) : typeof f == "function" ? pF({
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
a(hF, "chooseSelectOptionDialog");
async function gF({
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
        callback: /* @__PURE__ */ a((f, h, m) => Gv(TF({ event: f, button: h, dialog: m }), r), "callback")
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
  return zv(i, d, u);
}
a(gF, "chooseWithDialogV2");
function pF({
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
      f || (f = !0, d(zv(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${ke(l)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ a((m) => h(Gv(m, r)), "callback")
        },
        cancel: {
          icon: `<i class="${ke(c)}"></i>`,
          label: s,
          callback: /* @__PURE__ */ a(() => h(no), "callback")
        }
      },
      default: "choose",
      close: /* @__PURE__ */ a(() => h(no), "close")
    }).render(!0);
  });
}
a(pF, "chooseWithLegacyDialog");
function yF({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((l, c) => `<option value="${c}">${ke(l.label)}</option>`).join(""), o = i.map((l) => `<label class="checkbox"><input type="checkbox" name="${ke(l.name)}" ${l.checked ? "checked" : ""}> ${ke(l.label)}</label>`).join(""), s = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${ke(e)}</p><div class="form-group"><label>${ke(t)}</label><select name="choiceIndex">${r}</select></div>${s}</form>`;
}
a(yF, "buildSelectContent");
function bF(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
a(bF, "normalizeOptions");
function vF(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
a(vF, "normalizeCheckboxes");
function Gv(e, t) {
  var s, l;
  const n = SF(e) ? e : (e == null ? void 0 : e[0]) ?? e, i = (l = (s = n == null ? void 0 : n.querySelector) == null ? void 0 : s.call(n, '[name="choiceIndex"]')) == null ? void 0 : l.value, r = Number(i);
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
a(Gv, "readDialogResult");
function SF(e) {
  return (e == null ? void 0 : e.nodeType) === 1;
}
a(SF, "isDomElement");
function TF({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
a(TF, "resolveDialogRoot");
function zv(e, t, n) {
  var r;
  if (!t || t === no || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
a(zv, "resolveChoice");
async function EF({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Xt.AUTO,
  chooseOptionDialog: r = hF,
  confirmDialog: o,
  i18n: s = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Xt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Xt.PICKER ? await CF({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: s
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : wF({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: s
  });
}
a(EF, "chooseElevatorStop");
async function CF({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, s = i ?? (o == null ? void 0 : o.confirm);
  if (typeof s != "function") return !0;
  const l = n.elevatorName || (t == null ? void 0 : t.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = Yv(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: l,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return s.call(i ? void 0 : o, {
    window: { title: l },
    content: `<p>${LF(c)}</p>`,
    rejectClose: !1
  });
}
a(CF, "confirmElevatorStop");
async function wF({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), s = Yv(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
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
a(wF, "pickElevatorStop");
function tn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
a(tn, "localize");
function Yv(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
a(Yv, "localizeFormat");
function LF(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(LF, "escapeHtml");
function IF(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), s = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of AF(d, r, o, s, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
a(IF, "getLinkedSceneGroup");
function Kv({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Fr(t);
  if (!e || !o) return [];
  const s = IF(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of s)
    for (const u of OF(c))
      for (const d of MF(u)) {
        const f = NF(d);
        !f || Fr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Fr(f.elevatorName),
          stopLabel: _F(f, c),
          stopOrder: xF(f.stopOrder),
          scene: c,
          isOrigin: PF(u, e)
        });
      }
  return l.sort($F);
}
a(Kv, "getElevatorStops");
function kF(e = {}) {
  return Kv(e).filter((t) => !t.isOrigin);
}
a(kF, "getDestinationStops");
function AF(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const s of Ke(e)) {
    const l = Eh(s.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const s of t) {
    if (!s || s.id === e.id) continue;
    Ke(s).some((c) => {
      const u = Eh(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(s.id, s);
  }
  return Array.from(o.values());
}
a(AF, "getAdjacentScenes");
function Eh(e, t, n, i) {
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
a(Eh, "resolveScene");
function OF(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(OF, "getSceneRegions");
function MF(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(MF, "getRegionBehaviors");
function NF(e) {
  if (!e || e.type && e.type !== Ts) return null;
  const t = e.system ?? e;
  return Fr(t.elevatorId) ? t : null;
}
a(NF, "getElevatorStopSystem");
function _F(e, t) {
  return Fr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
a(_F, "getStopLabel");
function Fr(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Fr, "normalizeString$1");
function xF(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
a(xF, "normalizeOrder");
function PF(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
a(PF, "sameRegion");
function $F(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
a($F, "compareStops");
async function FF({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = Vd(),
  chooseStop: o,
  teleportToken: s,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var C, L, k, N;
  const f = RF(e, t), h = HF(e), m = Ql(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (C = t == null ? void 0 : t.data) == null ? void 0 : C.token, y = t == null ? void 0 : t.user, v = Kv({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((x) => x.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: Ql(h.elevatorName),
    stopLabel: Ql(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = kF({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (k = c.warn) == null || k.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const S = b.filter(
    (x) => l(g, x.region, y)
  );
  if (S.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const x = (N = r == null ? void 0 : r.getAnimation) == null ? void 0 : N.call(r, g.object.animationName);
    x && await x.promise;
  }
  const T = BF(h.promptMode), E = DF(await o({
    token: g,
    originStop: v,
    stops: S,
    promptMode: T
  })), A = E == null ? void 0 : E.stop;
  return A ? (await s(g, A.region, y, {
    panToToken: E.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: A
  }) : { teleported: !1, reason: "cancelled" };
}
a(FF, "handleElevatorStopEvent");
function DF(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
a(DF, "normalizeChoice");
function RF(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
a(RF, "getOriginRegion");
function HF(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(HF, "getBehaviorSystem$1");
function BF(e) {
  return Object.values(Xt).includes(e) ? e : Xt.AUTO;
}
a(BF, "normalizePromptMode");
function Ql(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Ql, "normalizeString");
function qF({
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
      Nu(l) || UF(this).playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await FF({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ a((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ a((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: Vd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return Dv({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return EF(l);
    }
    static async _teleportToken(l, c, u, { panToToken: d = !0 } = {}) {
      await Bv(l, c, u, {
        getDestination: /* @__PURE__ */ a((f, h) => Rv(f, h, {
          resolveElevation: rF
        }), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Gd(),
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
a(qF, "createElevatorStopRegionBehaviorType");
function UF(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(UF, "getBehaviorSystem");
const jF = `[${Wv}] Elevator Stop:`, Jv = $("elevator-stops"), WF = le("elevator-stops", { logger: Jv });
WF.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = qF({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: jF
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Ts]: r
    }), CONFIG.RegionBehavior.typeLabels[Ts] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[Ts] = "fa-solid fa-elevator", Jv.info("Behavior registered.", { type: Vv });
  });
});
const VF = $("betterroofs-multilink"), GF = le("betterroofs-multilink", { logger: VF });
GF.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ a(function(n, ...i) {
        var s, l, c, u, d, f, h, m, g, y, v, b, S;
        const r = n(...i), o = [];
        for (const T of canvas.tiles.placeables) {
          const E = (l = (s = T.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!E || !E.includes(",") || r.has(T.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= T.document.elevation)
            continue;
          const A = E.split(",").map((L) => L.trim());
          let C = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === T.id) continue;
            const k = (y = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, N = (b = (v = L.document.flags) == null ? void 0 : v.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (k && A.includes(N)) {
              C = !0;
              break;
            }
          }
          C && (r.add(T.mesh), o.push(T));
        }
        for (const T of o)
          (S = globalThis._betterRoofsHelpers) == null || S.hideTileThroughFog(T);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let nn = null;
function zF(e) {
  var g, y, v;
  nn && nn.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, l = /* @__PURE__ */ a((b, S) => {
    var E;
    if (!S) return;
    const T = b.document ?? b;
    (E = b.release) == null || E.call(b), n(T);
  }, "onControl"), c = /* @__PURE__ */ a((b, S) => {
    S ? (r = b, Ys(b, { mode: "pick" })) : r === b && (cr(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ a((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ a((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(s, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (v = (y = ui.notifications) == null ? void 0 : y.info) == null || v.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    nn && (nn = null, Hooks.off(o, f), Hooks.off(s, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (cr(r), r = null), i == null || i());
  }
  return a(m, "cancel"), nn = { cancel: m }, { cancel: m };
}
a(zF, "enterPickMode");
function YF() {
  return nn !== null;
}
a(YF, "isPickModeActive");
function KF() {
  nn && nn.cancel();
}
a(KF, "cancelPickMode");
const Xv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: KF,
  enterPickMode: zF,
  isPickModeActive: YF
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
