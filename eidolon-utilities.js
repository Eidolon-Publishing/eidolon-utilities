var mf = Object.defineProperty;
var rS = Object.getPrototypeOf;
var oS = Reflect.get;
var hf = (e) => {
  throw TypeError(e);
};
var sS = (e, t, n) => t in e ? mf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var a = (e, t) => mf(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => sS(e, typeof t != "symbol" ? t + "" : t, n), bl = (e, t, n) => t.has(e) || hf("Cannot " + n);
var y = (e, t, n) => (bl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? hf("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), I = (e, t, n, i) => (bl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (bl(e, t, "access private method"), n);
var vl = (e, t, n, i) => ({
  set _(r) {
    I(e, t, r, n);
  },
  get _() {
    return y(e, t, i);
  }
}), te = (e, t, n) => oS(rS(e), n, t);
const _ = "eidolon-utilities", Es = "timeTriggerActive", Zl = "timeTriggerHideWindow", ec = "timeTriggerShowPlayerWindow", $u = "timeTriggerAllowRealTime", qh = "timeTriggers", as = "timeTriggerHistory", tc = "debug", nc = "timeFormat", ic = "manageTime", rc = "secondsPerRound";
const aS = [-30, -15, -5, 5, 15, 30], Di = 1440 * 60, ws = "playSound", Ro = 6, Uh = "eidolon-utilities";
let gf = 0;
function lS() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, Uh, "debug"));
  } catch {
    return !1;
  }
}
a(lS, "resolveDebugSetting");
function cS(e) {
  return e ?? globalThis.console;
}
a(cS, "resolveConsole");
function uS(e) {
  return !e || typeof e != "object" ? null : e;
}
a(uS, "normalizeContext");
function dS(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : lS();
}
a(dS, "resolveDebugEnabled");
function fS(e, t = null) {
  const n = [Uh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
a(fS, "formatPrefix");
function Yo(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: s = null
}) {
  const l = cS(s), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [fS(t, n), i], d = uS(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
a(Yo, "write");
function mS(e = "op") {
  return gf += 1, `${e}-${Date.now().toString(36)}-${gf.toString(36)}`;
}
a(mS, "createOperationId");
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
  function o(s = mS(e || "op")) {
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
      dS(n) && Yo("debug", { namespace: e, operationId: i, message: s, context: l, consoleRef: t });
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
a($, "createLogger");
const hS = $("time-triggers.setting-change-channel");
function ja({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ a((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ a((r, o) => hS.error(r, o), "onError")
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
function gS() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(gS, "generateTriggerId");
function jh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
a(jh, "parseTriggerTimeToSeconds");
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
let pf = !1;
const Ho = $("time-triggers.settings");
function pS(e) {
  return e === "24h" ? "24h" : "12h";
}
a(pS, "normalizeTimeFormatValue");
function Wh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Ro : t;
}
a(Wh, "normalizeSecondsPerRoundValue");
const Fu = ja({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Debug change handler failed`
}), Vh = ja({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Manage time change handler failed`
}), Gh = ja({
  defaultValue: Ro,
  normalize: Wh,
  errorMessage: `${_} | Seconds-per-round change handler failed`
}), zh = ja({
  defaultValue: "12h",
  normalize: pS,
  errorMessage: `${_} | Time format change handler failed`
});
function ls(e) {
  Fu.notify(e);
}
a(ls, "notifyDebugChange");
function Sl(e) {
  Vh.notify(e);
}
a(Sl, "notifyManageTimeChange");
function Tl(e) {
  Gh.notify(e);
}
a(Tl, "notifySecondsPerRoundChange");
function El(e) {
  zh.notify(e);
}
a(El, "notifyTimeFormatChange");
function yS() {
  var t;
  if (pf) return;
  if (pf = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Ho.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(_, tc, {
    name: C("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: C(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : ls
  }), e && game.settings.registerChange(_, tc, ls), ls(Du()), game.settings.register(_, ic, {
    name: C("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: C(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Sl
  }), e && game.settings.registerChange(_, ic, Sl), Sl(vS()), game.settings.register(_, rc, {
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
    onChange: e ? void 0 : Tl
  }), e && game.settings.registerChange(
    _,
    rc,
    Tl
  ), Tl(SS()), game.settings.register(_, nc, {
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
    onChange: e ? void 0 : El
  }), e && game.settings.registerChange(_, nc, El), El(gr());
}
a(yS, "registerTimeTriggerSettings");
function Du() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, tc);
  } catch (t) {
    Ho.error("Failed to read debug setting.", t);
  }
  return !1;
}
a(Du, "getDebugSetting");
function bS() {
  return ls(Du()), Fu.value;
}
a(bS, "refreshDebugSettingCache");
function vS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, ic);
  } catch (t) {
    Ho.error("Failed to read manage time setting.", t);
  }
  return !1;
}
a(vS, "getManageTimeSetting");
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
function SS() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(_, rc);
      return Wh(t);
    }
  } catch (t) {
    Ho.error("Failed to read seconds-per-round setting.", t);
  }
  return Ro;
}
a(SS, "getSecondsPerRoundSetting");
function TS(e) {
  return Fu.subscribe(e);
}
a(TS, "onDebugSettingChange");
function Kh(e) {
  return Vh.subscribe(e);
}
a(Kh, "onManageTimeSettingChange");
function Ru(e) {
  return zh.subscribe(e);
}
a(Ru, "onTimeFormatSettingChange");
function ES(e) {
  return Gh.subscribe(e);
}
a(ES, "onSecondsPerRoundSettingChange");
let Bo = !1, oc = !1;
const Hu = $("time-triggers", { debugEnabled: /* @__PURE__ */ a(() => Bo, "debugEnabled") });
function sc(e) {
  Bo = !!e;
}
a(sc, "updateDebugState");
function Yh() {
  oc || (oc = !0, sc(Du()), TS((e) => {
    sc(e), Hu.info(`Debug ${Bo ? "enabled" : "disabled"}.`);
  }));
}
a(Yh, "ensureInitialized");
function Bu() {
  return oc || Yh(), Bo;
}
a(Bu, "shouldLog");
function wS() {
  Yh();
}
a(wS, "initializeDebug");
function CS() {
  return sc(bS()), Bo;
}
a(CS, "syncDebugState");
function P(...e) {
  if (!Bu()) return;
  const [t = "", n = null] = e;
  Hu.debug(t, n);
}
a(P, "debugLog");
function pr(...e) {
  if (!Bu()) return;
  const [t = "", n = null] = e;
  Hu.debug(t, n);
}
a(pr, "debugGroup");
function yr() {
  Bu();
}
a(yr, "debugGroupEnd");
var Oh;
const { ApplicationV2: De, HandlebarsApplicationMixin: Re } = ((Oh = foundry.applications) == null ? void 0 : Oh.api) ?? {};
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
  return e === Ln ? C("EIDOLON.TimeTrigger.TimePeriodAM", Ln) : C("EIDOLON.TimeTrigger.TimePeriodPM", hi);
}
a(ac, "getPeriodLabel");
function LS() {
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
a(LS, "getPeriodOptions");
function IS(e, { format: t } = {}) {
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
a(IS, "formatTimeComponentsForDisplay");
function Jh(e, { format: t } = {}) {
  const n = Wa(e);
  if (!n) return "";
  const i = t ?? gr();
  return Va(n, i);
}
a(Jh, "formatTriggerTimeForDisplay");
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
function Xh(e, t = gr()) {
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
a(Xh, "getTimeFormValues");
function kS({ hour: e, minute: t, period: n, time: i }, r = gr()) {
  return r === "24h" ? AS({ hour: e, minute: t, time: i }) : OS({ hour: e, minute: t, period: n });
}
a(kS, "normalizeFormTimeInput");
function AS({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Wa(o);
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
a(AS, "normalize24HourFormInput");
function OS({ hour: e, minute: t, period: n }) {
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
a(OS, "normalize12HourFormInput");
function qu() {
  return gr();
}
a(qu, "getConfiguredTimeFormat");
function MS({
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
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? IS(e, { format: n }) : null) ?? NS(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", p = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", v = aS.map((k) => ({
    minutes: k,
    label: k > 0 ? `+${k}` : `${k}`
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
    editLabel: p,
    editPlaceholder: m,
    timeFormat: n,
    is24Hour: h,
    isEditingTime: !!l,
    editValue: l ? c ?? "" : ""
  };
}
a(MS, "buildTimeTriggerWindowContext");
function NS(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), s = i % 60;
  return Va({ hours: r, minutes: o, seconds: s }, t);
}
a(NS, "formatFallbackTime");
function Qh({ localizeFn: e = C } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = yf(t), s = yf(n), l = `${o}|${s}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
a(Qh, "getPeriodMatchData");
function _S({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, s = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? Mt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: s && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
a(_S, "getCurrentCanonicalTime");
function xS(e, { timeFormat: t, localizeFn: n = C } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Wa(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), s = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(s), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(s).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = Qh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
a(xS, "getInitialTimeEditValue");
function PS(e, { localizeFn: t = C } = {}) {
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
    return $S(r, n);
  const { amLower: o, pmLower: s, periodPattern: l } = Qh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return FS(c, { amLower: o, pmLower: s, fallbackError: n });
  const u = jh(i);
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
a(PS, "parseEditableTime");
function $S(e, t) {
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
a($S, "parseCanonicalEditMatch");
function FS(e, { amLower: t, pmLower: n, fallbackError: i }) {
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
a(FS, "parsePeriodEditMatch");
function yf(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
a(yf, "escapeForRegex");
async function DS({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: s = null,
  localizeFn: l = C,
  logger: c = console,
  debug: u = P
} = {}) {
  var S, T, E, k;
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
    const w = s ?? qu(), L = Va(
      {
        hours: g,
        minutes: p,
        seconds: t ? v : null
      },
      w
    );
    (E = o == null ? void 0 : o.info) == null || E.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (w) {
    return c.error(`${_} | Failed to set world time`, w), (k = o == null ? void 0 : o.error) == null || k.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
a(DS, "applyTargetTimeSeconds");
function RS(e, { debug: t = P } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(_, $u);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
a(RS, "readSceneRealTimeFlag");
async function HS({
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
    await e.setFlag(_, $u, c);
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
a(HS, "toggleSceneRealTime");
function BS({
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
  getTimeFormat: s = qu,
  render: l = /* @__PURE__ */ a(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ a(() => !1, "isRendered"),
  notifications: u = ((v) => (v = globalThis.ui) == null ? void 0 : v.notifications)(),
  logger: d = console,
  debug: f = P,
  localizeFn: h = C,
  readSceneRealTime: m = RS,
  toggleRealTime: g = HS,
  applyTargetSeconds: p = DS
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
    const k = _S({
      worldTime: i(),
      components: r()
    });
    return xS(k, {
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
    async advanceTime(k) {
      var L, A;
      const w = k * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: k, seconds: w }), !n())
        return (L = u == null ? void 0 : u.warn) == null || L.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(w), !0;
      } catch (N) {
        return d.error(`${_} | Failed to advance time`, N), (A = u == null ? void 0 : u.error) == null || A.call(
          u,
          h("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        ), f("Failed to advance time from window", {
          sceneId: (e == null ? void 0 : e.id) ?? null,
          minutes: k,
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
    async commitTimeInput(k) {
      var A;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const w = typeof k == "string" ? k.trim() : "";
      if (!w)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, T(), b.commitTimeInProgress = !1, !0;
      const L = PS(w, { localizeFn: h });
      if (L.error)
        return (A = u == null ? void 0 : u.error) == null || A.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = w, T(), b.commitTimeInProgress = !1, !1;
      try {
        const N = await p({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: s()
        });
        return N ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = w, T(), N;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(k) {
      const w = !!k;
      return b.manageTimeEnabled === w ? !1 : (b.manageTimeEnabled = w, c() && T(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const k = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = k.sceneAllowsRealTime, k.shouldRender && T(), k.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = E()), T(), !0) : !1;
    }
  };
}
a(BS, "createTimeTriggerWindowController");
function qS({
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
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), US(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", s), { deltaButtonCount: l.length };
}
a(qS, "bindTimeTriggerWindowInteractions");
function US(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
a(US, "focusTimeInput");
const bf = $("time-triggers.window");
var qn, Un, ca, ua, Je, jS, Zh, cc, da, fa, ma, ha, ga, eg, tg;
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
        } else n.key === "Escape" && (n.preventDefault(), M(this, Je, Zh).call(this));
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
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((s = game.user) != null && s.isGM), this.controller = BS({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ a((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ a(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), I(this, qn, Ru(y(this, ga))), I(this, Un, Kh(y(this, ma)));
  }
  async _prepareContext() {
    var r, o, s;
    const n = qu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return MS({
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
    return M(this, Je, eg).call(this), M(this, Je, tg).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var s;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = qS({
      element: r,
      showControls: this.showControls,
      onDeltaClick: y(this, ca),
      onTimeDoubleClick: y(this, ua),
      onTimeInputKeydown: y(this, da),
      onTimeInputBlur: y(this, fa),
      onRealTimeToggleClick: y(this, ha)
    });
    this.showControls && P("Binding time trigger interactions", {
      sceneId: ((s = this.scene) == null ? void 0 : s.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
qn = new WeakMap(), Un = new WeakMap(), ca = new WeakMap(), ua = new WeakMap(), Je = new WeakSet(), jS = /* @__PURE__ */ a(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), Zh = /* @__PURE__ */ a(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), cc = /* @__PURE__ */ a(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), da = new WeakMap(), fa = new WeakMap(), ma = new WeakMap(), ha = new WeakMap(), ga = new WeakMap(), eg = /* @__PURE__ */ a(function() {
  if (typeof y(this, qn) == "function")
    try {
      y(this, qn).call(this);
    } catch (n) {
      bf.error("Failed to dispose time format subscription.", n);
    }
  I(this, qn, null);
}, "#disposeTimeFormatSubscription"), tg = /* @__PURE__ */ a(function() {
  if (typeof y(this, Un) == "function")
    try {
      y(this, Un).call(this);
    } catch (n) {
      bf.error("Failed to dispose manage time subscription.", n);
    }
  I(this, Un, null);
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
const Cs = /* @__PURE__ */ new Map(), vf = /* @__PURE__ */ new Set(), Uu = $("time-triggers.actions");
function WS(e) {
  if (!(e != null && e.id))
    throw new Error(`${_} | Action definitions require an id.`);
  if (Cs.has(e.id))
    throw new Error(`${_} | Duplicate time trigger action id: ${e.id}`);
  Cs.set(e.id, {
    ...e
  }), P("Registered time trigger action", { actionId: e.id });
}
a(WS, "registerAction");
function qo(e) {
  return Cs.get(e) ?? null;
}
a(qo, "getAction");
function VS(e) {
  const t = qo(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
a(VS, "getActionLabel");
function GS() {
  return Array.from(Cs.values());
}
a(GS, "listActions");
async function ng(e, t) {
  var i, r;
  const n = qo(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = C(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Uu.warn("Unknown time trigger action.", { trigger: t }), P("Encountered unknown time trigger action", {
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
a(ng, "executeTriggerAction");
function zS(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Ot, localize: C }) ?? [];
}
a(zS, "buildActionSummaryParts");
function KS(e) {
  const t = qo(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Ot, localize: C }) ?? "";
}
a(KS, "buildActionFormSection");
function YS(e, t) {
  const n = qo(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
a(YS, "applyActionFormData");
function JS(e, t, n) {
  var o, s;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (vf.has(i)) return;
  vf.add(i);
  const r = C(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, r), Uu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(JS, "warnMissingTriggerData");
async function XS({ scene: e, trigger: t }) {
  var o, s, l, c, u;
  const n = (l = (s = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : s.trim) == null ? void 0 : l.call(s);
  if (!n) {
    JS(e, t, "missing-audio-path");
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
    Uu.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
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
a(XS, "executePlaySoundAction");
WS({
  id: ws,
  label: /* @__PURE__ */ a(() => C("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: XS,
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
const QS = $("time-triggers.storage");
function br(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, qh);
  if (!t) return [];
  const n = Fe(t), i = Array.isArray(n) ? n : [];
  return P("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
a(br, "getTimeTriggers");
async function ig(e, t) {
  e != null && e.setFlag && (P("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(_, qh, t));
}
a(ig, "setTimeTriggers");
function ZS(e) {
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
a(ZS, "getTimeTriggerHistory");
async function wl(e, t) {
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
    QS.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      C(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
a(wl, "updateTimeTriggerHistory");
function eT({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = jh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, s = tT(e), l = [], c = [];
  let u = nT(o, s, l);
  if (i <= n)
    return u = iT({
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
  const d = rT({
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
a(eT, "createTimeTriggerEvaluationPlan");
function tT(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
a(tT, "collectValidTriggerIds");
function nT(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
a(nT, "pruneDeletedTriggerHistory");
function iT({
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
a(iT, "handleWorldTimeRewind");
function rT({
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
a(rT, "collectTriggersToFire");
const Sf = /* @__PURE__ */ new Set(), rg = $("time-triggers.evaluator");
async function oT(e, t, n) {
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
  const s = ZS(e);
  pr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = eT({
      triggers: o,
      history: s,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (aT(u.diagnostics), lT(e, u.invalidTriggers), u.mode === "rewind") {
      P("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && (P("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await wl(e, u.history));
      return;
    }
    if (P("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await wl(e, u.history), P("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await sT({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), P("Persisting trigger history updates", { sceneId: e.id }), await wl(e, u.history);
  } finally {
    yr();
  }
}
a(oT, "evaluateSceneTimeTriggers");
async function sT({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, s;
  for (const l of t)
    try {
      P("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await ng(e, l.trigger);
    } catch (c) {
      rg.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || s.call(
        o,
        C(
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
a(sT, "executeQueuedTimeTriggers");
function aT(e) {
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
a(aT, "logEvaluationPlanDiagnostics");
function lT(e, t) {
  for (const n of t ?? [])
    cT(e, n);
}
a(lT, "warnInvalidTriggerTimes");
function cT(e, t) {
  var r, o, s;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (Sf.has(n)) return;
  Sf.add(n);
  const i = C(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (s = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || s.call(o, i), rg.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
a(cT, "warnInvalidTriggerTime");
const uT = $("time-triggers.manager");
var ge, _e, jn, pa, og;
const Yd = class Yd {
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
      hasWindow: !!y(this, ge)
    }), y(this, ge) && y(this, ge).render();
    const i = Ar(), r = M(this, pa, og).call(this, t, n);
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
      y(this, ge) && (P("Closing time trigger window", { reason: "not-visible" }), y(this, ge).close({ force: !0 }), I(this, ge, null));
      return;
    }
    const l = !!n;
    if (y(this, ge) && ((u = y(this, ge).scene) == null ? void 0 : u.id) === t.id) {
      P("Refreshing existing time trigger window", { sceneId: t.id }), y(this, ge).showControls = l, y(this, ge).render();
      return;
    }
    y(this, ge) && (P("Closing existing window before creating new instance", {
      previousSceneId: ((d = y(this, ge).scene) == null ? void 0 : d.id) ?? null
    }), y(this, ge).close({ force: !0 })), I(this, ge, y(this, jn).call(this, t, { showControls: l })), P("Rendering new time trigger window", { sceneId: t.id }), y(this, ge).render({ force: !0 });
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
    const s = typeof i == "number" && Number.isFinite(i) ? i : null, l = s !== null ? s : typeof y(this, _e) == "number" && Number.isFinite(y(this, _e)) ? y(this, _e) : o;
    pr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: s !== null
    });
    try {
      await oT(r, l, o);
    } catch (u) {
      uT.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), P("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      I(this, _e, o), yr();
    }
  }
};
ge = new WeakMap(), _e = new WeakMap(), jn = new WeakMap(), pa = new WeakSet(), og = /* @__PURE__ */ a(function(t, n) {
  return typeof y(this, _e) == "number" && Number.isFinite(y(this, _e)) ? (P("Resolved previous world time from cache", {
    previousWorldTime: y(this, _e)
  }), y(this, _e)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (P("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), a(Yd, "TimeTriggerManager");
let uc = Yd;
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
function Tf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
a(Tf, "hasCombatStarted");
function Ef(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (dc(r, e) && Tf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && dc(n, e) && Tf(n));
}
a(Ef, "isCombatRunning");
function dT(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
a(dT, "hydrateRoundTracking");
function fT({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, s = n.get(e.id), l = s ? Math.max(s, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
a(fT, "resolveCombatRoundChange");
function sg() {
  const e = Ar();
  return ve(e) ? e : null;
}
a(sg, "getActiveSceneDocument");
function mT(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(_, $u);
  } catch (t) {
    return P("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
a(mT, "isSceneRealTimeAllowed");
function hT(e) {
  const t = ve(e) ? e : sg();
  return {
    scene: t,
    allows: mT(t)
  };
}
a(hT, "resolveSceneAutomationState");
var qt, Wn, yt, Wi, Vn, V, ya, ag;
const Jd = class Jd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ a(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: s = gT,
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
    setIntervalFn: d = ((p) => (p = globalThis.setInterval) == null ? void 0 : p.bind(globalThis))(),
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
    return y(this, qt) !== null;
  }
  start() {
    y(this, qt) === null && typeof y(this, V).setIntervalFn == "function" && (I(this, Wn, y(this, V).getTimestamp()), I(this, qt, y(this, V).setIntervalFn(() => this.tick(), 1e3)), y(this, V).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    y(this, qt) !== null && ((n = (t = y(this, V)).clearIntervalFn) == null || n.call(t, y(this, qt)), I(this, qt, null), y(this, V).debug("GameTimeAutomation | Stopped real-time ticker")), I(this, Wn, null), I(this, yt, 0), I(this, Vn, !1);
  }
  tick() {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || !y(this, V).canControlTime()) {
      this.stop();
      return;
    }
    const t = y(this, V).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = y(this, Wn) ?? t, i = (t - n) / 1e3;
    if (I(this, Wn, t), !Number.isFinite(i) || i <= 0) return;
    const r = y(this, V).getPaused(), o = y(this, V).isCombatRunning();
    if (r || o) {
      y(this, Vn) || y(this, V).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), I(this, Vn, !0), I(this, yt, 0);
      return;
    }
    I(this, Vn, !1), y(this, V).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (I(this, yt, y(this, yt) + n), !y(this, Wi) && I(this, Wi, M(this, ya, ag).call(this)));
  }
};
qt = new WeakMap(), Wn = new WeakMap(), yt = new WeakMap(), Wi = new WeakMap(), Vn = new WeakMap(), V = new WeakMap(), ya = new WeakSet(), ag = /* @__PURE__ */ a(async function() {
  var t, n, i, r;
  for (; y(this, yt) > 0; ) {
    if (!y(this, V).isEnabled() || !y(this, V).isSceneAllowed() || y(this, V).getPaused() || !y(this, V).canControlTime() || y(this, V).isCombatRunning()) {
      I(this, yt, 0);
      break;
    }
    const o = y(this, yt);
    I(this, yt, 0);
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
  I(this, Wi, null);
}, "#flushQueue"), a(Jd, "RealTimeAdvanceController");
let fc = Jd;
function gT() {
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
a(gT, "defaultTimestamp");
var Ut, io, bt, ba, va, ro, oo, rn, Gn, fe, hc, pt, Sa, Ta, Ea, wa, Ca, La, cs, Ia, ka;
const Xd = class Xd {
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
      t != null && t.id && (y(this, bt).set(t.id, Math.max(t.round ?? 0, 1)), P("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, fe, pt).call(this));
    }, "#handleCombatStart"));
    O(this, Ea, /* @__PURE__ */ a((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = fT({
        combat: t,
        round: n,
        processedRounds: y(this, bt),
        secondsPerRound: y(this, io)
      });
      P("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: y(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && y(this, Ut) && y(this, rn) && !(game != null && game.paused) && Jo() && dc(t) && o > 0 && (P("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), y(this, Gn).queue(o)), y(this, bt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, wa, /* @__PURE__ */ a((t) => {
      t != null && t.id && (y(this, bt).delete(t.id), P("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatEnd"));
    O(this, Ca, /* @__PURE__ */ a((t) => {
      t != null && t.id && (y(this, bt).delete(t.id), P("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, fe, pt).call(this));
    }, "#handleCombatDelete"));
    O(this, La, /* @__PURE__ */ a((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          y(this, bt).set(t.id, i), P("GameTimeAutomation | Combat round manually updated", {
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
      const n = sg();
      if (!n || n.id !== t.id) return;
      M(this, fe, cs).call(this, t) && M(this, fe, pt).call(this);
    }, "#handleSceneUpdate"));
    I(this, Gn, new fc({
      isEnabled: /* @__PURE__ */ a(() => y(this, Ut), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ a(() => y(this, rn), "isSceneAllowed"),
      canControlTime: Jo,
      isCombatRunning: Ef
    }));
  }
  registerHooks() {
    y(this, ro) || (I(this, ro, !0), Hooks.on("pauseGame", y(this, Sa)), Hooks.on("combatStart", y(this, Ta)), Hooks.on("combatRound", y(this, Ea)), Hooks.on("combatEnd", y(this, wa)), Hooks.on("deleteCombat", y(this, Ca)), Hooks.on("updateCombat", y(this, La)), Hooks.on("canvasReady", y(this, Ia)), Hooks.on("updateScene", y(this, ka)));
  }
  initialize() {
    y(this, oo) || (I(this, oo, !0), I(this, ba, Kh((t) => {
      const n = !!t, i = n !== y(this, Ut);
      I(this, Ut, n), P("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, fe, hc).call(this), M(this, fe, pt).call(this);
    })), I(this, va, ES((t) => {
      I(this, io, t), P("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, fe, hc).call(this), M(this, fe, cs).call(this), M(this, fe, pt).call(this));
  }
};
Ut = new WeakMap(), io = new WeakMap(), bt = new WeakMap(), ba = new WeakMap(), va = new WeakMap(), ro = new WeakMap(), oo = new WeakMap(), rn = new WeakMap(), Gn = new WeakMap(), fe = new WeakSet(), hc = /* @__PURE__ */ a(function() {
  dT(y(this, bt));
}, "#hydrateRoundTracking"), pt = /* @__PURE__ */ a(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = y(this, Ut), r = y(this, rn), o = i && r, s = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Jo(),
    combatRunning: Ef(),
    overrideApplied: typeof t == "boolean"
  };
  if (P("GameTimeAutomation | Sync running state", s), !o || !Jo()) {
    y(this, Gn).stop();
    return;
  }
  y(this, Gn).start();
}, "#syncRunningState"), Sa = new WeakMap(), Ta = new WeakMap(), Ea = new WeakMap(), wa = new WeakMap(), Ca = new WeakMap(), La = new WeakMap(), cs = /* @__PURE__ */ a(function(t) {
  const { scene: n, allows: i } = hT(t), r = y(this, rn);
  return I(this, rn, i), r !== i ? (P("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Ia = new WeakMap(), ka = new WeakMap(), a(Xd, "GameTimeAutomation");
let mc = Xd;
function pT({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ a(() => "", "buildActionSection"),
  getTimeValues: i = Xh,
  getPeriods: r = LS,
  localizeFn: o = C
} = {}) {
  const s = e ?? { action: ws, data: {} }, l = s.action ?? ws, c = i(s.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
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
    actions: yT(t, l),
    actionSections: bT(t, s, l, n),
    allowReplayOnRewind: !!s.allowReplayOnRewind,
    labels: vT(o)
  };
}
a(pT, "buildTriggerFormContext");
function yT(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
a(yT, "buildActionOptions");
function bT(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, s = i(o);
    return s ? {
      id: r.id,
      visible: r.id === n,
      content: s
    } : null;
  }).filter(Boolean);
}
a(bT, "buildActionSections");
function vT(e) {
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
a(vT, "buildTriggerFormLabels");
async function ST({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = br,
  setTriggers: s = ig,
  generateId: l = gS,
  applyActionData: c = /* @__PURE__ */ a(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = C,
  logger: f = console,
  debug: h = P
} = {}) {
  var v;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? ws,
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
a(ST, "persistTriggerFormData");
function TT({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = Xh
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
    period: ET(h, n, r)
  };
}
a(TT, "resolveRestoredTimeInputs");
function ET(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
a(ET, "resolvePeriodValue");
function wT(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = IT(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: AT(t)
  };
}
a(wT, "captureTriggerFormState");
function CT(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  OT(e, i), MT(e, r, { syncTimeInputValue: n });
}
a(CT, "restoreTriggerFormState");
function LT(e, { debug: t = /* @__PURE__ */ a(() => {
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
    const { canonical: m, error: g } = kS(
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
a(LT, "setupTriggerTimeInput");
function IT(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || kT(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
a(IT, "captureControlState");
function kT(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
a(kT, "isTimeControl");
function AT(e) {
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
a(AT, "captureTimeState");
function OT(e, t) {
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
a(OT, "restoreFieldValues");
function MT(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), s = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = TT({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), s instanceof HTMLInputElement && (s.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
a(MT, "restoreTimeInputs");
function NT({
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
    }), wf(l.value, c));
  }), wf(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((s) => {
    s.addEventListener("click", (l) => {
      _T(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
a(NT, "bindTriggerActionControls");
function wf(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
a(wf, "updateTriggerActionSections");
function _T(e, {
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
a(_T, "onTriggerFilePickerClick");
const xT = $("time-triggers.trigger-form");
var Mh, on, jt, zn, Wt, Aa, Nt, lg, cg, Oa, ug, dg;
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
      (this.rendered ?? this.isRendered ?? !1) && (I(this, Wt, wT(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, Oa, /* @__PURE__ */ a(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (P("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Nt, ug).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof s == "function" ? s : null, I(this, zn, Ru(y(this, Aa)));
  }
  async _prepareContext() {
    var n, i;
    pr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return pT({
        trigger: this.trigger,
        actions: GS(),
        buildActionSection: KS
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
    s && (M(this, Nt, cg).call(this, s), M(this, Nt, lg).call(this, s), s.addEventListener("submit", y(this, Oa)), NT({
      form: s,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: P
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = y(this, on)) == null || i.call(this), I(this, on, null), I(this, jt, null), I(this, Wt, null), typeof y(this, zn) == "function")
      try {
        y(this, zn).call(this);
      } catch (r) {
        xT.error("Failed to dispose trigger form time format subscription.", r);
      }
    return I(this, zn, null), super.close(n);
  }
};
on = new WeakMap(), jt = new WeakMap(), zn = new WeakMap(), Wt = new WeakMap(), Aa = new WeakMap(), Nt = new WeakSet(), lg = /* @__PURE__ */ a(function(n) {
  if (!y(this, Wt)) return;
  if (!(n instanceof HTMLFormElement)) {
    I(this, Wt, null);
    return;
  }
  const i = y(this, Wt);
  I(this, Wt, null), CT(n, i, {
    syncTimeInputValue: y(this, jt)
  });
}, "#restorePendingFormState"), cg = /* @__PURE__ */ a(function(n) {
  var r, o, s;
  (r = y(this, on)) == null || r.call(this), I(this, on, null), I(this, jt, null);
  const i = LT(n, {
    debug: P,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((s = this.trigger) == null ? void 0 : s.id) ?? null
  });
  I(this, on, i.cleanup), I(this, jt, i.sync);
}, "#setupTimeInput"), Oa = new WeakMap(), ug = /* @__PURE__ */ a(async function(n) {
  var o, s, l, c, u;
  if (typeof y(this, jt) == "function" && y(this, jt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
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
  }), await M(this, Nt, dg).call(this, r), await this.close();
}, "#handleSubmit"), dg = /* @__PURE__ */ a(async function(n) {
  await ST({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: YS
  });
}, "#persistTrigger"), a(Ft, "TriggerFormApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${_}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Mh = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : Mh.classes) ?? [], "standard-form", "themed"])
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
let gc = Ft;
function PT({
  scene: e,
  triggers: t = [],
  formatTime: n = Jh,
  getActionLabel: i = /* @__PURE__ */ a((s) => s, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ a(() => [], "buildActionSummaryParts"),
  localizeFn: o = C
} = {}) {
  var m, g, p;
  const s = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((v, b) => {
    const E = (v.time ? n(v.time) : "") || v.time || "" || f, k = i(v.action), w = [
      `${u} ${E}`,
      `${d} ${k}`,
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
      active: `flags.${_}.${Es}`,
      hideWindow: `flags.${_}.${Zl}`,
      showPlayerWindow: `flags.${_}.${ec}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, _, Es)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, _, Zl)),
      showPlayerWindow: !!((p = e == null ? void 0 : e.getFlag) != null && p.call(e, _, ec))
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
a(PT, "buildTimeTriggerSceneTabContext");
async function $T({
  scene: e,
  index: t,
  getTriggers: n = br,
  setTriggers: i = ig,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = C,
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
a($T, "deleteSceneTimeTrigger");
async function FT({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = br,
  executeAction: r = /* @__PURE__ */ a(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: s = C,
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
a(FT, "fireSceneTimeTrigger");
function he(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
a(he, "asHTMLElement");
function Ga(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
a(Ga, "isAppV2");
function ju(e, t, n, i = {}) {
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
      DT(e, t);
    }
  }
}
a(ju, "setActiveTab");
function DT(e, t) {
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
a(DT, "_manualTabActivation");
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
function fg(e) {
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
a(fg, "readFormData");
const Cf = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function RT({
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
  const s = o[Cf] ?? /* @__PURE__ */ new Set();
  if (s.has(e)) return;
  s.add(e), o[Cf] = s;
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
a(RT, "patchV13SceneConfigTabs");
function mg(e, t, { tabIcon: n, v2: i }) {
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
a(mg, "setSceneConfigButtonContent");
function hg(e, t, n) {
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
a(hg, "invokeSceneConfigTabCleanup");
function gg({ tab: e, tabButton: t }) {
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
a(gg, "createSceneConfigTabVisibilityController");
function pg({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: s
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  hg(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: s.ensureTabVisible,
    scheduleEnsureTabVisible: s.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && HT(e, r, f), c == null || c(d);
}
a(pg, "renderSceneConfigTabContent");
function HT(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
a(HT, "registerSceneConfigTabCleanup");
function yg(e) {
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
a(yg, "findFooterElement");
function BT(e, t) {
  var l, c, u, d, f, h, m, g, p, v, b, S, T, E, k;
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
  ].find((w) => w instanceof HTMLElement), s = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((v = (p = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : p.dataset) == null ? void 0 : v.group) ?? ((T = (S = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : S.dataset) == null ? void 0 : T.group) ?? ((k = (E = e._tabs) == null ? void 0 : E[0]) == null ? void 0 : k._group) ?? null;
  return { nav: i, body: o, groupName: s };
}
a(BT, "resolveSceneConfigV1Mount");
function qT({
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
  return mg(d, s, {
    tabIcon: r,
    v2: u
  }), d;
}
a(qT, "ensureSceneConfigV1Button");
function UT({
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
    const u = yg(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), s("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
a(UT, "ensureSceneConfigV1Panel");
function jT({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
a(jT, "syncSceneConfigV1InitialState");
function WT({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, ju(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const s = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(s) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(s, "true"));
}
a(WT, "bindSceneConfigV1TabActivation");
function VT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Ga(e) ? GT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : bg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
a(VT, "renderSceneConfigTab");
function bg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var k;
  const {
    tabId: o,
    tabIcon: s,
    renderLabel: l,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = BT(e, t), { nav: g, body: p, groupName: v } = m;
  if (!g || !p) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!p
    });
    return;
  }
  const b = qT({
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
  }), { tab: S, isNewTab: T } = UT({
    app: e,
    body: p,
    scene: n,
    tabId: o,
    groupName: v,
    onTabCreate: d,
    log: h
  });
  jT({ app: e, nav: g, body: p, tabId: o, tabButton: b, tab: S });
  const E = gg({ tab: S, tabButton: b });
  WT({ app: e, nav: g, tabId: o, tabButton: b, groupName: v, visibility: E }), pg({
    app: e,
    scene: n,
    tab: S,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: E
  }), T && ((k = e.setPosition) == null || k.call(e, { height: "auto" }));
}
a(bg, "renderSceneConfigTabV1");
function GT({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: s, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), bg({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  mg(d, s({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = gg({ tab: u, tabButton: d });
  pg({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
a(GT, "renderSceneConfigTabV2");
function Wu(e = {}) {
  const t = zT(e), {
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
      const k = he(b) ?? he(v.element);
      if (!k) {
        u("Missing root element", { tabId: n });
        return;
      }
      VT({ app: v, root: k, scene: S, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  a(h, "handleRender");
  function m(v) {
    hg(v, c, u);
  }
  a(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      RT({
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
a(Wu, "createSceneConfigTabFactory");
function zT(e = {}) {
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
    ...KT({ logger: d, debugNamespace: s })
  };
}
a(zT, "normalizeSceneConfigTabOptions");
function KT({ logger: e, debugNamespace: t }) {
  const n = $(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
a(KT, "normalizeSceneConfigLogger");
const YT = vi(gc), JT = `modules/${_}/templates/time-trigger-scene-tab.html`, Ls = $("time-triggers.scene-config-tab"), XT = Wu({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: Ae,
  isApplicable: tE,
  renderContent: /* @__PURE__ */ a(({ app: e, scene: t, tab: n }) => ZT(e, n, t), "renderContent"),
  logger: {
    log: P,
    group: pr,
    groupEnd: yr
  }
});
function QT() {
  return P("Registering SceneConfig render hook"), XT.register();
}
a(QT, "registerSceneConfigHook");
function ZT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  Is(e, t, i);
  const r = Ru(() => {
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
a(ZT, "renderTimeTriggerTab");
async function Is(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  pr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = C(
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
    const l = C(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = PT({
      scene: i,
      triggers: s,
      formatTime: Jh,
      getActionLabel: VS,
      buildActionSummaryParts: zS
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      Ls.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(JT, c);
    } catch (f) {
      Ls.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, eE(e, t, i);
  } finally {
    yr();
  }
}
a(Is, "renderTimeTriggersTabContent");
function eE(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    P("Add trigger button clicked", { sceneId: i.id }), Lf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const s = Number(o.dataset.index);
      if (!Number.isInteger(s)) return;
      const c = br(i)[s];
      c && (P("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: s }), Lf(e, { trigger: c, triggerIndex: s, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const s = Number(o.dataset.index);
      (await $T({ scene: i, index: s })).changed && await Is(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const s = Number(o.dataset.index);
      await FT({
        scene: i,
        index: s,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: ng
      });
    });
  });
}
a(eE, "bindTimeTriggerTabEvents");
function Lf(e, t = {}) {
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
  }), YT({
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
a(Lf, "openTriggerForm");
function tE(e, t) {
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
a(tE, "isRecognizedSceneConfig");
const Xo = new uc(), If = new mc(), nE = le("time-triggers", {
  logger: { debug: P }
});
function iE() {
  return nE.run(() => {
    P("Registering time trigger hooks"), Hooks.once("init", () => {
      yS(), wS(), P("Time trigger settings registered during init");
    }), QT(), P("Scene config hook registered"), If.registerHooks(), P("Time automation hooks registered"), Hooks.once("ready", () => {
      CS(), P("Ready hook fired"), Xo.onReady(), If.initialize();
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
a(iE, "registerTimeTriggerHooks");
iE();
const Ke = _, vg = "criteria", ks = "state", rE = "criteriaVersion", oE = 1, Sg = "enableCriteriaSurfaces";
let kf = !1;
const Tg = $("scene-criteria.settings");
function sE() {
  var e;
  if (!kf) {
    if (kf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      Tg.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(Ke, Sg, {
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
        aE();
      }, "onChange")
    });
  }
}
a(sE, "registerSceneCriteriaSettings");
function Uo() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(Ke, Sg);
  } catch (t) {
    Tg.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
a(Uo, "getCriteriaSurfacesEnabled");
function aE() {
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
a(aE, "promptReloadForCriteriaSurfaces");
const As = "Standard", lE = $("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ke, vg);
  return t ? Eg(t) : [];
}
a(Oe, "getSceneCriteria");
async function za(e, t, n = {}) {
  var l;
  if (!(e != null && e.update)) return;
  const i = Eg(t), r = Fe(((l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, Ke, ks)) ?? {}), o = Ka(r, i), s = { ...o };
  for (const c of Object.keys(r))
    Object.hasOwn(o, c) || (s[`-=${c}`] = null);
  await e.update({
    [`flags.${Ke}.${vg}`]: i,
    [`flags.${Ke}.${rE}`]: oE,
    // Foundry deep-merges parent objects. Its `-=key` syntax is therefore required
    // to remove state members whose criteria were deleted or renamed.
    [`flags.${Ke}.${ks}`]: s
  }, n);
}
a(za, "setSceneCriteria");
function jo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Fe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Ke, ks)) ?? {});
  return Ka(i, n);
}
a(jo, "getSceneCriteriaState");
async function cE(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = Ka(t, i);
  await e.setFlag(Ke, ks, r);
}
a(cE, "setSceneCriteriaState");
function Vu(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = Cg(yc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Lg(),
    key: n,
    label: t,
    values: [As],
    default: As,
    order: 0
  };
}
a(Vu, "createSceneCriterion");
function Eg(e) {
  const t = Array.isArray(e) ? Fe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const s = Gu(r, o, i);
    s && (n.push(s), i.add(s.key));
  }), n;
}
a(Eg, "sanitizeCriteria$1");
function Gu(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Lg(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), s = typeof e.key == "string" && e.key.trim() ? yc(e.key) : yc(o || `criterion-${Number(t) + 1}`), l = Cg(s, n), c = uE(e.values);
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
a(Gu, "sanitizeCriterion");
function Ka(e, t = []) {
  const n = e && typeof e == "object" ? Fe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], s = typeof o == "string" ? o.trim() : "";
    s && r.values.includes(s) ? i[r.key] = s : i[r.key] = r.default;
  }
  return i;
}
a(Ka, "sanitizeSceneCriteriaState");
function wg(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
a(wg, "getSceneCriteriaCategories");
function uE(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(As), n;
}
a(uE, "sanitizeCriterionValues");
function yc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(yc, "slugifyCriterionKey$1");
function Cg(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
a(Cg, "ensureUniqueCriterionKey");
function Lg() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
a(Lg, "generateCriterionId");
function Ig(e) {
  var t, n;
  lE.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    C(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
a(Ig, "notifyPersistError");
function dE(e) {
  const t = Gu(e, 0, /* @__PURE__ */ new Set()) ?? Vu(C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
a(dE, "createCategoryEditorState");
function fE({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: gE(t),
    keyIsCustom: n
  };
}
a(fE, "buildCategoryEditorContext");
function mE(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = kg(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return Gu(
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
a(mE, "readCategoryEditorStateFromForm");
function kg(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
a(kg, "readCriterionValuesFromForm");
function Or(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
a(Or, "slugifyCriterionKey");
function hE(e) {
  return (e == null ? void 0 : e.key) !== Or(e == null ? void 0 : e.label);
}
a(hE, "isCustomCriterionKey");
function gE(e) {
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
a(gE, "buildCategoryEditorLabels");
function pE(e, {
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
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), bc(e, t), Os(e);
}
a(pE, "bindCategoryEditorForm");
function yE(e, { onRemoveValue: t, onValuesChanged: n }) {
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
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), Os(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
a(yE, "appendCriterionValueRow");
function bE(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = C(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
a(bE, "ensureCriterionValueEmptyState");
function bc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
a(bc, "syncAutoKeyButton");
function Os(e) {
  var s, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (s = t.value) == null ? void 0 : s.trim) == null ? void 0 : l.call(s)) ?? "", i = kg(e), r = t.dataset.emptyLabel || C("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
var Nh, Ee, tt, mr, Ag, Ma, Na, _a, xa, Pa, so, $a, ao, Og;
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
      const r = mE(i, y(this, Ee));
      r && (I(this, Ee, r), await M(this, mr, Og).call(this), this.close());
    }, "#onSubmit"));
    O(this, Na, /* @__PURE__ */ a((n) => {
      var s;
      if (y(this, tt)) return;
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
      I(this, tt, l !== s), i.value = l, bc(r, y(this, tt));
    }, "#onKeyInput"));
    O(this, xa, /* @__PURE__ */ a((n) => {
      var s, l;
      n.preventDefault();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Or(r instanceof HTMLInputElement ? r.value : ""), I(this, tt, !1), bc(i, y(this, tt)));
    }, "#onResetAutoKey"));
    O(this, Pa, /* @__PURE__ */ a((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && yE(i, {
        onRemoveValue: y(this, so),
        onValuesChanged: y(this, ao)
      });
    }, "#onAddValue"));
    O(this, so, /* @__PURE__ */ a((n) => {
      var r, o, s, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((s = n.currentTarget) == null ? void 0 : s.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (bE(i), Os(i));
    }, "#onRemoveValue"));
    O(this, $a, /* @__PURE__ */ a((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, ao, /* @__PURE__ */ a((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && Os(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof s == "function" ? s : null, this.isNew = !!o, I(this, Ee, M(this, mr, Ag).call(this)), I(this, tt, hE(y(this, Ee)));
  }
  async _prepareContext() {
    return fE({
      state: y(this, Ee),
      isNew: this.isNew,
      keyIsCustom: y(this, tt)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && pE(r, {
      keyIsCustom: y(this, tt),
      onSubmit: y(this, Ma),
      onAddValue: y(this, Pa),
      onLabelInput: y(this, Na),
      onKeyInput: y(this, _a),
      onResetAutoKey: y(this, xa),
      onRemoveValue: y(this, so),
      onValuesChanged: y(this, ao),
      onCancel: y(this, $a)
    });
  }
};
Ee = new WeakMap(), tt = new WeakMap(), mr = new WeakSet(), Ag = /* @__PURE__ */ a(function() {
  return dE(this.criterion);
}, "#initializeState"), Ma = new WeakMap(), Na = new WeakMap(), _a = new WeakMap(), xa = new WeakMap(), Pa = new WeakMap(), so = new WeakMap(), $a = new WeakMap(), ao = new WeakMap(), Og = /* @__PURE__ */ a(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === y(this, Ee).id);
  i < 0 ? (y(this, Ee).order = n.length, n.push(y(this, Ee))) : (y(this, Ee).order = n[i].order, n.splice(i, 1, y(this, Ee)));
  try {
    await za(this.scene, n), this.onSave && await this.onSave(y(this, Ee));
  } catch (r) {
    Ig(r);
  }
}, "#persist"), a(Dt, "CategoryEditorApplication"), U(Dt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Dt, Dt, "DEFAULT_OPTIONS"),
  {
    id: `${Ke}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Nh = te(Dt, Dt, "DEFAULT_OPTIONS")) == null ? void 0 : Nh.classes) ?? [], "standard-form", "themed"])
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
let vc = Dt;
const vE = `modules/${Ke}/templates/scene-criteria-tab.html`, Oi = $("scene-criteria.config-tab"), Sc = {
  log: Oi.debug.bind(Oi),
  group: Oi.debug.bind(Oi),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, SE = vi(vc), TE = Wu({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => Uo(), "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => wE(e, t, n), "renderContent"),
  logger: Sc
});
function EE() {
  return TE.register();
}
a(EE, "registerSceneCriteriaConfigHook");
function wE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  wi(e, t, i);
}
a(wE, "renderCriteriaTab");
async function wi(e, t, n) {
  var r, o;
  const i = n ?? Ae(e);
  Sc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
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
    const u = await c(vE, {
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
          valueCountLabel: LE(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < s.length - 1
        };
      }),
      hasCriteria: s.length > 0
    });
    t.innerHTML = u, CE(e, t, i);
  } catch (s) {
    Oi.error("Failed to render criteria tab.", s, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${C("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    Sc.groupEnd();
  }
}
a(wi, "renderCriteriaTabContent");
function CE(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    Af(e, {
      scene: i,
      criterion: Vu(
        C("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ a(() => wi(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === s);
      l && Af(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ a(() => wi(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Cl(i, (c) => {
        const u = c.findIndex((d) => d.id === s);
        return u < 0 ? !1 : (c.splice(u, 1), Ll(c), !0);
      }) && await wi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Cl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), Ll(c), !0;
      }) && await wi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const s = o.dataset.criterionId;
    s && o.addEventListener("click", async () => {
      await Cl(i, (c) => {
        const u = c.findIndex((f) => f.id === s);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), Ll(c), !0;
      }) && await wi(e, t, i);
    });
  });
}
a(CE, "bindCriteriaTabEvents");
async function Cl(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await za(e, n, { render: !1 }), !0;
  } catch (r) {
    return Ig(r), !1;
  }
}
a(Cl, "mutateCriteria");
function Af(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : Ae(e);
  if (!ve(i))
    return;
  SE({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
a(Af, "openCriterionEditor");
function Ll(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
a(Ll, "reindexCriteriaOrder");
function LE(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      Oi.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
a(LE, "formatValueCount");
let Of = !1;
const IE = $("scene-criteria"), kE = le("scene-criteria", { logger: IE });
function AE() {
  return kE.run(() => {
    Hooks.once("init", () => {
      sE();
    }), Hooks.once("ready", () => {
      Uo() && (Of || (EE(), Of = !0));
    });
  });
}
a(AE, "registerSceneCriteriaHooks");
AE();
const X = _, Mg = "criteriaEngineVersion", li = "fileIndex", ci = "tileCriteria", zu = {
  LEGACY: 1,
  CRITERIA: 2
}, Tc = zu.CRITERIA;
function Ng(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, Mg)) ?? zu.LEGACY;
}
a(Ng, "getSceneEngineVersion");
function OE(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const s = Mf(e, o, n);
  if (s >= 0) return s;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = Mf(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
a(OE, "findBestMatch");
function Mf(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
a(Mf, "findExactMatch");
function ME(e, t) {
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
a(ME, "findFileIndex");
function us(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(us, "isPlainObject$2");
function Nf(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
a(Nf, "deepClone");
function NE(e, t) {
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
a(NE, "deletePath");
function _g(e, t) {
  const n = Nf(e ?? {});
  if (!us(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      NE(n, i.slice(2));
      continue;
    }
    us(r) && us(n[i]) ? n[i] = _g(n[i], r) : n[i] = Nf(r);
  }
  return n;
}
a(_g, "fallbackMerge");
function _E(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : _g(e, t);
}
a(_E, "defaultMerge");
function xE(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
a(xE, "criteriaMatch");
function xg(e, t, n, i) {
  const r = i ?? _E;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const s = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (xE(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      s.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  s.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of s)
    l.delta && (o = r(o, l.delta));
  return o;
}
a(xg, "resolveRules");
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
function PE(e = null) {
  if (!Ya(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
a(PE, "requireCriteriaAccess");
const _f = 200;
function Pg(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
a(Pg, "getCollectionSize");
function ut() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
a(ut, "nowMs");
function $g(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
a($g, "uniqueStringKeys");
function $E(e, t = _f) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : _f, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
a($E, "chunkArray");
function Mi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
a(Mi, "isPlainObject$1");
function Ec(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!Ec(e[n], t[n])) return !1;
    return !0;
  }
  if (Mi(e) || Mi(t)) {
    if (!Mi(e) || !Mi(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!Ec(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
a(Ec, "areValuesEqual");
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
function Fg(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
a(Fg, "getFilePath");
function Ku(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = sr(Fg(n)), o = r || `__index:${i}`, s = t.get(o) ?? 0;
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
a(Ku, "buildTileFileEntries");
function In(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = Ku(e).find((r) => r.index === t);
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
  const i = Ku(t);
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
function FE(e) {
  return Object.entries(kn(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
a(FE, "serializeCriteria");
function DE(e) {
  return Object.keys(kn(e)).length;
}
a(DE, "getCriteriaSpecificity");
function RE(e, t) {
  const n = kn(e), i = kn(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
a(RE, "areCriteriaCompatible");
function HE(e, t) {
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
a(HE, "getTargetIdentity");
function Dg(e, t = {}) {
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
    specificity: DE(c.criteria),
    criteriaSignature: FE(c.criteria),
    targetIdentity: HE(c.target, n)
  })), o = [], s = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !RE(u.criteria, f.criteria)) continue;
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
a(Dg, "detectTileCriteriaConflicts");
function BE(e, t) {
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
a(BE, "normalizeTileVariant");
function Rg(e, t = {}) {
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
a(Rg, "buildTileCriteriaFromFileIndex");
function gi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return Rg(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => BE(o, n)).filter(Boolean) : [];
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
function qE(e, t) {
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
a(qE, "compileTileMatcher");
function UE(e, t, n) {
  const i = Ms.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = qE(t, n);
  return Ms.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
a(UE, "getCompiledTileMatcher");
function jE(e, t) {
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
a(jE, "selectTileFileIndexFromCompiled");
function xf(e = null) {
  e ? Ms.delete(e) : Ms = /* @__PURE__ */ new WeakMap();
}
a(xf, "invalidateTileMatcherCache");
function WE({ extractKeys: e, label: t = "doc" }) {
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
    const d = $g(u), f = r(l, c);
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
a(WE, "createDependencyIndexManager");
async function Hg(e, t, n, i) {
  const r = $E(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
a(Hg, "updateDocumentsInChunks");
const VE = $("criteria-engine.tiles");
function GE(e, t, n) {
  const i = e.getFlag(X, ci) ?? e.getFlag(X, li);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = zE(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return VE.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const s = KE(e, r, o);
  return s || (n.skipped.unchanged += 1, null);
}
a(GE, "buildTileCriteriaUpdate");
function zE(e, t, n, i) {
  const r = UE(e, t, n);
  return jE(r, i);
}
a(zE, "resolveMatchedFileIndex");
function KE(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, s = t.some((p, v) => !!(p != null && p.selected) != (v === n)), l = sr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Fg(t[n]), u = sr(c), d = !!u && u !== l;
  if (!s && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return s && (f["flags.monks-active-tiles.files"] = t.map((p, v) => ({
    ...p,
    selected: v === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
a(KE, "buildTileUpdatePayload");
const YE = 2, JE = 6e4, XE = 5e3, QE = 4096 * 4096;
function ZE(e, t, n) {
  var o, s, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = rw(e, t, u._id), f = ((s = d == null ? void 0 : d.texture) == null ? void 0 : s.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(sr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
a(ZE, "collectTileTextureTransitionSources");
async function ew(e) {
  var s;
  const t = [...e];
  let n = 0;
  const i = (s = canvas == null ? void 0 : canvas.app) == null ? void 0 : s.renderer;
  async function r() {
    var l, c, u;
    for (; t.length > 0; ) {
      const d = t.shift();
      try {
        const f = await tw(d);
        if (!f) continue;
        const h = Number((f == null ? void 0 : f.width) ?? ((l = f == null ? void 0 : f.baseTexture) == null ? void 0 : l.width) ?? 0), m = Number((f == null ? void 0 : f.height) ?? ((c = f == null ? void 0 : f.baseTexture) == null ? void 0 : c.height) ?? 0), g = h * m, p = g > 0 && g <= QE;
        i && ((u = f == null ? void 0 : f.baseTexture) != null && u.valid) && p && i.texture.bind(f.baseTexture), n++, await new Promise((v) => requestAnimationFrame(v));
      } catch {
      }
    }
  }
  a(r, "worker");
  const o = Math.min(YE, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
a(ew, "preloadTexturesThrottled");
function tw(e) {
  let t;
  const n = new Promise((i) => {
    t = setTimeout(() => i(null), XE);
  });
  return Promise.race([loadTexture(e), n]).finally(() => clearTimeout(t));
}
a(tw, "loadTextureWithTimeout");
function nw(e, t, { log: n = /* @__PURE__ */ a(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = iw(r);
    let s = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), s++;
        } catch {
        }
    s > 0 && n(`Released ${s} unused texture(s) from GPU/CPU memory`);
  }, JE);
}
a(nw, "scheduleTextureCleanup");
function iw(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const s of n) {
    const l = ((i = s.texture) == null ? void 0 : i.src) ?? ((o = (r = s._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(sr(l));
  }
  return t;
}
a(iw, "collectActiveTextureSources");
function rw(e, t, n) {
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
a(rw, "getTileDocumentById");
const ow = $("criteria-engine.tiles"), Il = /* @__PURE__ */ a((e, t = {}) => ow.debug(e, t), "log"), sw = 4096 * 4096, Bg = WE({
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
function aw(e = null, t = null) {
  Bg.invalidate(e ?? void 0), t ? xf(t) : e || xf(null);
}
a(aw, "invalidateTileCriteriaCaches");
async function qg(e, t, n = {}) {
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
  r.total = Pg(o);
  const s = Bg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = s.length, !s.length)
    return r.skipped.unaffected = r.total, r.durationMs = ut() - i, r;
  const l = [];
  for (const d of s) {
    const f = GE(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && Il("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = ZE(t, o, l), h = l.some((p) => {
      var S, T, E, k;
      if (!((S = p.texture) != null && S.src)) return !1;
      const v = ((E = (T = t.tiles) == null ? void 0 : T.get) == null ? void 0 : E.call(T, p._id)) ?? ((k = o == null ? void 0 : o.get) == null ? void 0 : k.call(o, p._id));
      return Number((v == null ? void 0 : v.width) ?? 0) * Number((v == null ? void 0 : v.height) ?? 0) > sw;
    });
    if (f.length > 1 && !h) {
      const p = await ew(f);
      p > 0 && Il("Pre-loaded tile textures.", { preloaded: p, total: f.length });
    }
    const g = l.filter((p) => {
      var v;
      return !!((v = p.texture) != null && v.src);
    }).length > 1 ? 1 : n.chunkSize;
    r.chunks = await Hg(t, "Tile", l, g), r.updated = l.length, d.size > 0 && nw(t, d, { log: Il });
  }
  return r.durationMs = ut() - i, r;
}
a(qg, "updateTiles");
const lw = $("criteria-engine.hooks-registry"), Hr = [];
function Ug(e) {
  typeof e == "function" && (Hr.includes(e) || Hr.push(e));
}
a(Ug, "registerHiddenLightProvider");
function cw(e) {
  const t = Hr.indexOf(e);
  t >= 0 && Hr.splice(t, 1);
}
a(cw, "unregisterHiddenLightProvider");
function uw() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Hr)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      lw.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
a(uw, "getHiddenLightIds");
const Yu = /* @__PURE__ */ new Map(), Br = [];
function Mr(e) {
  e != null && e.tag && Yu.set(e.tag, { ...e });
}
a(Mr, "registerTileConvention");
function dw(e) {
  Yu.delete(e);
}
a(dw, "unregisterTileConvention");
function jg() {
  return Yu;
}
a(jg, "getTileConventions");
function fw(e) {
  typeof e == "function" && (Br.includes(e) || Br.push(e));
}
a(fw, "registerIndexingHook");
function mw(e) {
  const t = Br.indexOf(e);
  t >= 0 && Br.splice(t, 1);
}
a(mw, "unregisterIndexingHook");
function hw() {
  return Br;
}
a(hw, "getIndexingHooks");
function Wg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const s = e == null ? void 0 : e[r];
    if (Mi(o) && Mi(s)) {
      const l = Wg(s, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    Ec(s, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
a(Wg, "buildChangedPayload");
let Ns = /* @__PURE__ */ new WeakMap();
function gw(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = Ns.get(e);
  if (r && n.every((s) => r.collectionsByType.get(s) === t.get(s)))
    return r;
  const o = bw(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return Ns.set(e, o), o;
}
a(gw, "getPlaceableDependencyIndex");
function pw(e, t, n) {
  if (!t || !e) return [];
  const i = $g(n);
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
a(pw, "getDocsForChangedKeys");
function yw(e = null) {
  e ? Ns.delete(e) : Ns = /* @__PURE__ */ new WeakMap();
}
a(yw, "invalidatePlaceableDependencyIndex");
function bw(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        s.add(c.id);
        for (const d of vw(u))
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
a(bw, "buildPlaceableDependencyIndex");
function vw(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
a(vw, "getPresetDependencyKeys");
const ds = _, fs = "lightCriteria";
function vr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = Pf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = $f((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = Pf(n), o = $f(i);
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
function Vg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = vr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
a(Vg, "sanitizeCurrentSelection");
function Ju() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
a(Ju, "generateCriteriaMappingId");
function Pf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a(Pf, "normalizeCategoryId");
function $f(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
a($f, "normalizeCategoryValue");
function Gg(e, t, {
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
a(Gg, "setCriteriaMappingBase");
function zg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: s = Ju,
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
  const h = Si(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((S) => (S == null ? void 0 : S.key) === h), p = g >= 0 ? m[g] : null, v = typeof (p == null ? void 0 : p.id) == "string" && p.id.trim() ? p.id.trim() : s(), b = o({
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
a(zg, "upsertCriteriaMapping");
function Kg(e, t, n, i, {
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
  const v = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = v.findIndex((N) => (N == null ? void 0 : N.id) === m);
  if (b < 0)
    throw new Error(d);
  const S = Si(g), T = v.findIndex(
    (N, x) => x !== b && (N == null ? void 0 : N.key) === S
  );
  if (T >= 0 && !r)
    throw new Error(f);
  const E = Date.now(), k = v[b], w = s({
    ...k,
    id: m,
    key: S,
    categories: g,
    config: p,
    updatedAt: E
  });
  if (!w)
    throw new Error(h);
  v[b] = w;
  let L = null;
  if (T >= 0) {
    const [N] = v.splice(T, 1);
    L = (N == null ? void 0 : N.id) ?? null;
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
a(Kg, "retargetCriteriaMapping");
function Yg(e, t, {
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
a(Yg, "removeCriteriaMapping");
function Jg(e, t) {
  return {
    ...e,
    current: Vg(t)
  };
}
a(Jg, "setCurrentCriteriaSelection");
const Xu = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function di(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
a(di, "isPlainObject");
function Xg(e, t) {
  if (!di(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (di(r) && di(o)) {
      const s = Xg(o, r);
      Object.keys(s).length > 0 && (n[i] = s);
    } else r !== o && (n[i] = Fe(r));
  }
  return n;
}
a(Xg, "computeDelta");
function Qg(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Fe(e);
  if (!i || typeof i != "object")
    return Fe(Xu);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], s = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && s.set(h.key, h);
  }
  const l = Array.from(s.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = Vg(i.current);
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
a(Qg, "sanitizeCriteriaMappingState");
function Zg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const s = vr(o == null ? void 0 : o.categories);
    if (!s) continue;
    const l = Xg(i, (o == null ? void 0 : o.config) ?? {});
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
a(Zg, "convertCriteriaStateToPresets");
function ep(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = Sw(t), s = n(e), l = /* @__PURE__ */ a((d) => Tw(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = s.mappings.map((d) => {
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
a(ep, "migrateCriteriaCategoriesToKeys");
function Sw(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
a(Sw, "buildCriteriaCategoryKeyIndex");
function Tw(e, { idToKey: t, knownKeys: n }) {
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
a(Tw, "remapCriteriaCategoriesToKeys");
const tp = Xu;
function np(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ds, fs)) ?? tp;
  return Xa(t);
}
a(np, "getLightCriteriaState");
async function ip(e, t) {
  const n = Xa(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ds, fs) : await e.setFlag(ds, fs, null), tp) : (await e.setFlag(ds, fs, n), n);
}
a(ip, "setLightCriteriaState");
async function Wo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Fe(np(e)), i = await t(n);
  return ip(e, i);
}
a(Wo, "updateLightCriteriaState");
async function Ff(e, t) {
  return Wo(
    e,
    (n) => Gg(n, t, {
      sanitizeConfigPayload: pi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Ff, "storeBaseLighting");
async function Df(e, t, n, { label: i } = {}) {
  return Wo(
    e,
    (r) => zg(r, t, n, {
      label: i,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: Qa,
      generateMappingId: rp,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Df, "upsertLightCriteriaMapping");
async function Ew(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Wo(
    e,
    (o) => Kg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: pi,
      sanitizeMappingEntry: Qa,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
a(Ew, "retargetLightCriteriaMapping");
async function ww(e, t) {
  return Wo(e, (n) => Yg(n, t));
}
a(ww, "removeLightCriteriaMapping");
async function Cw(e, t) {
  return Wo(e, (n) => Jg(n, t));
}
a(Cw, "storeCurrentCriteriaSelection");
function Lw(e) {
  return Zg(e, {
    sanitizeState: Xa
  });
}
a(Lw, "convertLightCriteriaStateToPresets");
function Iw(e, t = []) {
  return ep(e, t, {
    sanitizeState: Xa,
    sanitizeMappingEntry: Qa
  });
}
a(Iw, "migrateLightCriteriaCategoriesToKeys");
function Xa(e) {
  return Qg(e, {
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
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : rp(), r = Si(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(Qa, "sanitizeCriteriaMappingEntry$1");
function rp() {
  return Ju();
}
a(rp, "generateLightMappingId");
const Ri = _, ms = "wallCriteria", op = Xu;
function sp(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Ri, ms)) ?? op;
  return Za(t);
}
a(sp, "getWallCriteriaState");
async function ap(e, t) {
  const n = Za(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Ri, ms) : await e.setFlag(Ri, ms, null), op) : (await e.setFlag(Ri, ms, n), n);
}
a(ap, "setWallCriteriaState");
async function Vo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Fe(sp(e)), i = await t(n);
  return ap(e, i);
}
a(Vo, "updateWallCriteriaState");
async function Rf(e, t) {
  return Vo(
    e,
    (n) => Gg(n, t, {
      sanitizeConfigPayload: Sr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Rf, "storeBaseWallState");
async function Hf(e, t, n, { label: i } = {}) {
  return Vo(
    e,
    (r) => zg(r, t, n, {
      label: i,
      sanitizeConfigPayload: Sr,
      sanitizeMappingEntry: el,
      generateMappingId: lp,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(Hf, "upsertWallCriteriaMapping");
async function kw(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Vo(
    e,
    (o) => Kg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: Sr,
      sanitizeMappingEntry: el,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
a(kw, "retargetWallCriteriaMapping");
async function Aw(e, t) {
  return Vo(e, (n) => Yg(n, t));
}
a(Aw, "removeWallCriteriaMapping");
async function Ow(e, t) {
  return Vo(e, (n) => Jg(n, t));
}
a(Ow, "storeCurrentWallCriteriaSelection");
function Mw(e) {
  return Zg(e, {
    sanitizeState: Za
  });
}
a(Mw, "convertWallCriteriaStateToPresets");
function Nw(e, t = []) {
  return ep(e, t, {
    sanitizeState: Za,
    sanitizeMappingEntry: el
  });
}
a(Nw, "migrateWallCriteriaCategoriesToKeys");
function Za(e) {
  return Qg(e, {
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
    const i = _w(t.flags);
    i ? t.flags = i : delete t.flags;
  }
  return Object.keys(t).length > 0 ? t : null;
}
a(Sr, "sanitizeWallConfigPayload");
function _w(e) {
  if (!di(e)) return null;
  const t = e[Ri];
  if (!di(t)) return null;
  const n = {}, i = Bf(t.tokenOccluder);
  i && (n.tokenOccluder = i);
  const r = Bf(t.regionalSightWall);
  return r && (n.regionalSightWall = r), Object.keys(n).length === 0 ? null : { [Ri]: n };
}
a(_w, "sanitizeWallCriteriaFlags");
function Bf(e) {
  return !di(e) || !("enabled" in e) ? null : { enabled: !!e.enabled };
}
a(Bf, "sanitizeEnabledFlag");
function el(e) {
  if (!e || typeof e != "object") return null;
  const t = vr(e.categories);
  if (!t) return null;
  const n = Sr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : lp(), r = Si(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
a(el, "sanitizeCriteriaMappingEntry");
function lp() {
  return Ju();
}
a(lp, "generateWallMappingId");
let _s = /* @__PURE__ */ new WeakMap();
function qf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, s = _s.get(e);
  if (s && s.type === t && s.rawPresets === i && s.rawLightCriteria === r && s.rawWallCriteria === o)
    return s.presets;
  const l = xw(n, t);
  return _s.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
a(qf, "getPresetsForDocument");
function Uf(e = null) {
  e ? _s.delete(e) : _s = /* @__PURE__ */ new WeakMap();
}
a(Uf, "invalidatePlaceablePresetCache");
function xw(e, t) {
  const n = Pw(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? jf(Lw(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? jf(Mw(e.wallCriteria)) : null);
}
a(xw, "resolvePresetsFromFlags");
function Pw(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
a(Pw, "resolveDirectPresets");
function jf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
a(jf, "resolveConvertedPresets");
const kl = ["AmbientLight", "Wall", "AmbientSound"], $w = $("criteria-engine.placeables");
function Fw(e = null, t = null) {
  yw(e), t ? Uf(t) : e || Uf();
}
a(Fw, "invalidatePlaceableCriteriaCaches");
async function cp(e, t, n = {}) {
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
  const o = uw(), s = new Map(
    kl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = gw(t, s, {
    placeableTypes: kl,
    getPresetsForDocument: qf
  }), c = [];
  for (const f of kl) {
    const h = s.get(f) ?? [], m = {
      total: Pg(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, p = pw(h, g, n.changedKeys);
    if (m.scanned = p.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !p.length) continue;
    const v = [];
    for (const b of p) {
      const S = qf(b, f);
      if (!(S != null && S.base)) continue;
      const T = xg(S.base, S.rules ?? [], e);
      T._id = b._id, f === "AmbientLight" && o.has(b._id) && (T.hidden = !0);
      const E = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, k = Wg(E, T);
      k && v.push(k);
    }
    v.length > 0 && c.push({ type: f, updates: v, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await Hg(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, $w.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ut() - i, r;
}
a(cp, "updatePlaceables");
const Qo = /* @__PURE__ */ new Map(), Dw = $("criteria-engine.state");
function Rw(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? jo(e) : null;
}
a(Rw, "getState");
async function Hw(e, t, n = 0) {
  var m;
  const i = ut();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  PE(t);
  const r = Oe(t);
  if (!r.length)
    return Dw.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = jo(t, r), s = Ka({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (s == null ? void 0 : s[g.key])).map((g) => g.key), c = l.length > 0;
  c && await cE(t, s, r);
  const u = c ? s : o, [d, f] = await Promise.all([
    qg(u, t, { changedKeys: l }),
    cp(u, t, { changedKeys: l })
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
a(Hw, "applyStateInternal");
async function Qu(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ut(), r = Qo.get(n) ?? Promise.resolve();
  let o = null;
  const s = r.catch(() => null).then(async () => {
    const u = ut() - i;
    return Hw(e, t, u);
  });
  o = s;
  const l = s.finally(() => {
    Qo.get(n) === l && Qo.delete(n);
  });
  return Qo.set(n, l), o;
}
a(Qu, "applyState$1");
function Bw(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Ng(e) : null;
}
a(Bw, "getVersion");
async function up(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, Mg, Number(e));
}
a(up, "setVersion");
async function qw(e) {
  return up(Tc, e);
}
a(qw, "markCurrentVersion");
function Uw() {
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
a(Uw, "registerDefaultConventions");
function dp(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(dp, "resolvePositionMap");
function Wf(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
a(Wf, "resolvePrimaryPositionMap");
function jw(e) {
  const t = Array.isArray(e) ? e : jg().values(), n = /* @__PURE__ */ new Map();
  for (const i of t)
    i != null && i.tag && n.set(i.tag, {
      ...i,
      positionMap: i.positionMap && typeof i.positionMap == "object" ? { ...i.positionMap } : i.positionMap,
      positionMap4: i.positionMap4 ? { ...i.positionMap4 } : i.positionMap4,
      valueOverrides: i.valueOverrides ? structuredClone(i.valueOverrides) : i.valueOverrides
    });
  return n;
}
a(jw, "resolveConventions");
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
function Ww(e, t, n = Hn, i = null) {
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
a(Ww, "buildFileIndex");
const Vw = {
  nolights: "No Lights"
};
function Gw(e, t, n = {}) {
  return e.map((i, r) => {
    const o = [...t[i] ?? /* @__PURE__ */ new Set()].sort(), l = o.includes(Hn) ? Hn : o[0] ?? Hn, c = Vu(i);
    return c.key = i, c.label = n[i] ?? Vw[i] ?? i.charAt(0).toUpperCase() + i.slice(1), c.values = o.length ? o : [Hn], c.default = c.values.includes(l) ? l : c.values[0], c.order = r, c;
  });
}
a(Gw, "buildCriteriaDefinitions");
function zw(e, t) {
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
a(zw, "buildCriterionOrder");
function Kw(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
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
a(Kw, "seedValuesByKey");
async function fp(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const s = Ww(o, t, Hn, r), l = Rg(s, { files: o });
  return Yw({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ci, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li)), { files: o.length };
}
a(fp, "indexTile");
function Yw({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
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
a(Yw, "collectTileValues");
const Vf = /^[a-z][a-z0-9_-]*$/;
function Jw(e, t) {
  if (!Array.isArray(e) || e.length !== t)
    throw new Error(`Reviewed axes must name all ${t} bracket positions.`);
  const n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((o) => {
    const s = Number(o == null ? void 0 : o.position), l = typeof (o == null ? void 0 : o.key) == "string" ? o.key.trim() : "", c = typeof (o == null ? void 0 : o.label) == "string" ? o.label.trim() : "";
    if (!Number.isInteger(s) || s < 0 || s >= t)
      throw new Error(`Reviewed axis position must be an integer from 0 to ${t - 1}.`);
    if (n.has(s)) throw new Error(`Reviewed axis position ${s} is duplicated.`);
    if (!Vf.test(l))
      throw new Error(`Reviewed axis key "${l}" must match ${Vf}.`);
    if (i.has(l)) throw new Error(`Reviewed axis key "${l}" is duplicated.`);
    if (!c) throw new Error(`Reviewed axis ${s} requires a non-empty label.`);
    return n.add(s), i.add(l), { position: s, key: l, label: c };
  }).sort((o, s) => o.position - s.position);
}
a(Jw, "normalizeReviewedAxes");
function Xw({ conventions: e, primaryTag: t, primaryConvention: n, tagCount: i, reviewedAxes: r }) {
  const o = Jw(r, i), s = Object.fromEntries(o.map((u) => [u.position, u.key])), l = i >= 4 && n.positionMap4 ? "positionMap4" : "positionMap", c = {
    ...n,
    [l]: s
  };
  return e.set(t, c), {
    axes: o,
    convention: c,
    labelsByKey: Object.fromEntries(o.map((u) => [u.key, u.label]))
  };
}
a(Xw, "applyReviewedAxes");
function Qw(e, t, n = null) {
  const i = new Map((n ?? []).map((r) => [r.position, r]));
  return Object.keys(t).map(Number).sort((r, o) => r - o).map((r) => {
    const o = /* @__PURE__ */ new Set();
    for (const l of e ?? []) {
      const c = tl(l == null ? void 0 : l.name);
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
a(Qw, "buildAxisReview");
async function Zw(e) {
  var i;
  if (!((i = globalThis.crypto) != null && i.subtle) || typeof TextEncoder != "function")
    throw new Error("Web Crypto is required to fingerprint an indexing proposal.");
  const t = new TextEncoder().encode(wc(e)), n = await globalThis.crypto.subtle.digest("SHA-256", t);
  return [...new Uint8Array(n)].map((r) => r.toString(16).padStart(2, "0")).join("");
}
a(Zw, "createProposalFingerprint");
function eC({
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
a(eC, "assertReviewedWrite");
function wc(e) {
  return Array.isArray(e) ? `[${e.map((t) => wc(t)).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map((t) => `${JSON.stringify(t)}:${wc(e[t])}`).join(",")}}` : JSON.stringify(e);
}
a(wc, "stableStringify");
const mp = $("criteria-engine.indexer");
async function tC(e, t = {}) {
  var E, k;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !0, force: i = !1 } = t;
  if (e = e ?? ((E = game.scenes) == null ? void 0 : E.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Ng(e) >= Tc)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = jw(t.conventions), s = { sceneId: e.id };
  let l = nC({ conventions: o, taggerOpts: s });
  const c = Wf(l.convention, l.tagCount);
  let u = null, d = {};
  if (t.reviewedAxes != null) {
    const w = Xw({
      conventions: o,
      primaryTag: l.tag,
      primaryConvention: l.convention,
      tagCount: l.tagCount,
      reviewedAxes: t.reviewedAxes
    });
    u = w.axes, d = w.labelsByKey, l = { ...l, convention: w.convention };
  }
  const f = Wf(l.convention, l.tagCount), h = zw(f, o), m = Kw(h, o, {
    tagCount: l.tagCount,
    primaryMap: f,
    resolvePositionMap: dp
  });
  let g = await Gf({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !0
  });
  await zf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !0
  });
  const p = Gw(h, m, d), v = Qw(l.files, c, u), b = iC({ conventions: o, taggerOpts: s }), S = await Zw({
    schemaVersion: Tc,
    sceneId: e.id,
    axes: v,
    criteria: p.map(({ key: w, label: L, values: A, default: N, order: x }) => ({
      key: w,
      label: L,
      values: A,
      default: N,
      order: x
    })),
    inventory: b
  });
  eC({
    dryRun: n,
    hasExplicitConventions: r,
    reviewedAxes: u,
    proposalFingerprint: t.proposalFingerprint,
    currentFingerprint: S
  }), n || (g = await Gf({
    conventions: o,
    taggerOpts: s,
    tagCount: l.tagCount,
    primaryMap: f,
    valuesByKey: m,
    dryRun: !1
  }), await zf({
    scene: e,
    conventions: o,
    valuesByKey: m,
    dryRun: !1
  }), await za(e, p), await qw(e));
  const T = l.convention.tag.toLowerCase();
  return mp.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: p.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((k = g[T]) == null ? void 0 : k.files) ?? 0
  }), {
    criteria: p,
    state: oC(p),
    tiles: g,
    overlayMode: sC({ conventions: o, primaryConvention: l.convention, tileSummary: g }),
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
a(tC, "indexScene");
function nC({ conventions: e, taggerOpts: t }) {
  var n, i;
  for (const [r, o] of e) {
    if (!o.required) continue;
    const s = Tagger.getByTag(r, t) ?? [];
    if (!s.length) throw new Error(`No ${r} tile found.`);
    if (o.maxCount && s.length > o.maxCount)
      throw new Error(`Expected ${o.maxCount} ${r} tile(s), found ${s.length}.`);
    const l = s[0], c = l.getFlag("monks-active-tiles", "files");
    if (!(c != null && c.length)) throw new Error(`${r} tile has no MATT files.`);
    const u = tl((n = c[0]) == null ? void 0 : n.name);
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
a(nC, "resolvePrimaryConvention");
function iC({ conventions: e, taggerOpts: t }) {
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
a(iC, "collectConventionInventory");
async function Gf({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const s = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = dp(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await fp(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    s[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return s;
}
a(Gf, "indexConventionTiles");
async function zf({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = hw();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], s = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => s.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await rC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
a(zf, "indexUnmatchedTilesWithHooks");
async function rC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const s of i)
    try {
      const l = s(e, t, n);
      if (l != null && l.positionMap) {
        await fp(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      mp.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
a(rC, "indexTileWithHooks");
function oC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
a(oC, "buildDefaultState");
function sC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
a(sC, "hasOverlayTiles");
const aC = {
  SCHEMA_VERSION: zu,
  applyState: Qu,
  getState: Rw,
  getVersion: Bw,
  setVersion: up,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return za(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: qg,
  updatePlaceables: cp,
  indexScene: tC,
  findBestMatch: OE,
  findFileIndex: ME,
  resolveRules: xg,
  // Convention registration API
  registerTileConvention: Mr,
  unregisterTileConvention: dw,
  getTileConventions: jg,
  // Hidden light provider API
  registerHiddenLightProvider: Ug,
  unregisterHiddenLightProvider: cw,
  // Indexing hook API
  registerIndexingHook: fw,
  unregisterIndexingHook: mw
};
function lC(e, {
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
a(lC, "bindCriteriaSwitcherEvents");
function cC({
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
    stateSummary: hp(t, n)
  };
}
a(cC, "buildCriteriaSwitcherContext");
function hp(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
a(hp, "formatCriteriaSwitcherStateSummary");
function uC(e, {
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
a(uC, "updateCriteriaSwitcherStatus");
const dC = $("criteria-engine.switcher");
var _h, we, vt, We, Kn, xe, St, sn, Fa, ee, gp, pp, yp, Lc, bp, Ic, vp, Nr, Sp;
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
    O(this, St, null);
    O(this, sn, null);
    O(this, Fa, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    I(this, we, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, gp).call(this);
  }
  get scene() {
    return y(this, we);
  }
  async _prepareContext() {
    return cC({
      scene: y(this, we),
      criteria: y(this, vt),
      state: y(this, We)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, pp).call(this), M(this, ee, yp).call(this);
  }
  async _onClose(n) {
    return y(this, xe) !== null && (clearTimeout(y(this, xe)), I(this, xe, null)), y(this, sn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", y(this, sn)), I(this, sn, null)), super._onClose(n);
  }
};
we = new WeakMap(), vt = new WeakMap(), We = new WeakMap(), Kn = new WeakMap(), xe = new WeakMap(), St = new WeakMap(), sn = new WeakMap(), Fa = new WeakMap(), ee = new WeakSet(), gp = /* @__PURE__ */ a(function() {
  if (!y(this, we)) {
    I(this, vt, []), I(this, We, {});
    return;
  }
  I(this, vt, Oe(y(this, we)).sort((n, i) => n.order - i.order)), I(this, We, jo(y(this, we), y(this, vt)));
}, "#hydrateFromScene"), pp = /* @__PURE__ */ a(function() {
  lC(this.element, {
    onCriteriaChange: /* @__PURE__ */ a((n, i) => {
      I(this, We, {
        ...y(this, We),
        [n]: i
      }), M(this, ee, bp).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ a(() => {
      M(this, ee, vp).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ a(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), yp = /* @__PURE__ */ a(function() {
  y(this, sn) === null && I(this, sn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !y(this, we) || (n == null ? void 0 : n.id) !== y(this, we).id || y(this, Kn) || (I(this, We, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), Lc = /* @__PURE__ */ a(async function(n) {
  var i, r, o;
  if (y(this, we)) {
    M(this, ee, Nr).call(this, "applying"), I(this, Kn, !0);
    try {
      const s = await Qu(n, y(this, we));
      s && I(this, We, s), M(this, ee, Nr).call(this, "ready"), this.render({ force: !0 });
    } catch (s) {
      dC.error("Failed to apply criteria state.", s, {
        sceneId: ((i = y(this, we)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        C(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, Nr).call(this, "error", (s == null ? void 0 : s.message) ?? "Unknown error");
    } finally {
      I(this, Kn, !1), y(this, St) && M(this, ee, Ic).call(this);
    }
  }
}, "#applyPartialState"), bp = /* @__PURE__ */ a(function(n) {
  I(this, St, {
    ...y(this, St) ?? {},
    ...n ?? {}
  }), y(this, xe) !== null && clearTimeout(y(this, xe)), M(this, ee, Nr).call(this, "applying"), I(this, xe, setTimeout(() => {
    I(this, xe, null), M(this, ee, Ic).call(this);
  }, y(this, Fa)));
}, "#queuePartialState"), Ic = /* @__PURE__ */ a(async function() {
  if (y(this, Kn) || !y(this, St)) return;
  const n = y(this, St);
  I(this, St, null), await M(this, ee, Lc).call(this, n);
}, "#flushPendingState"), vp = /* @__PURE__ */ a(async function() {
  if (!y(this, vt).length) return;
  const n = y(this, vt).reduce((i, r) => (i[r.key] = r.default, i), {});
  I(this, We, n), y(this, xe) !== null && (clearTimeout(y(this, xe)), I(this, xe, null)), I(this, St, null), await M(this, ee, Lc).call(this, n);
}, "#resetToDefaults"), Nr = /* @__PURE__ */ a(function(n, i = "") {
  uC(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, Sp).call(this)
  });
}, "#setStatus"), Sp = /* @__PURE__ */ a(function() {
  return hp(y(this, vt), y(this, We));
}, "#formatStateSummary"), a(Qe, "CriteriaSwitcherApplication"), U(Qe, "APP_ID", `${X}-criteria-switcher`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((_h = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : _h.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
let Cc = Qe;
const fC = vi(Cc);
let fi = null;
function mC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
a(mC, "resolveScene$2");
function hC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
a(hC, "isRendered");
function nl() {
  return hC(fi) ? fi : (fi = null, null);
}
a(nl, "getCriteriaSwitcher");
function Tp(e) {
  var i, r, o, s, l;
  const t = mC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Ya(t))
    return (s = (o = ui.notifications) == null ? void 0 : o.warn) == null || s.call(o, "You do not have permission to manage scene criteria."), null;
  const n = nl();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (fi = fC({ scene: t }), fi.render({ force: !0 }), fi);
}
a(Tp, "openCriteriaSwitcher");
function Ep() {
  const e = nl();
  e && (e.close(), fi = null);
}
a(Ep, "closeCriteriaSwitcher");
function kc(e) {
  return nl() ? (Ep(), null) : Tp(e);
}
a(kc, "toggleCriteriaSwitcher");
function Ac(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
a(Ac, "elementDepth");
function gC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
a(gC, "getAppTabGroups");
function wp(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
a(wp, "getElementTabGroup");
function pC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
a(pC, "countPanelsForGroup");
function yC(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
a(yC, "collectParentTabContainers");
function bC(e, t = null) {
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
  const r = gC(t), o = i.map((l) => {
    const c = wp(l), u = pC(e, c), d = Ac(l, e), f = c && r.has(c) ? 100 : 0;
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
a(bC, "findTabNav");
function vC(e, t) {
  var s, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = wp(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = yC(e, n).sort((u, d) => d.tabCount - u.tabCount || Ac(u.element, e) - Ac(d.element, e)).map((u) => u.element);
  return [
    (l = (s = t == null ? void 0 : t.parentElement) == null ? void 0 : s.querySelector) == null ? void 0 : l.call(s, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
a(vC, "findTabBody");
function SC(e, t) {
  var n, i, r, o, s, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
a(SC, "getTabGroup");
function TC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
a(TC, "setTabButtonContent");
function EC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
a(EC, "createTabButton");
function wC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = yg(e);
  return e.insertBefore(i, r ?? null), i;
}
a(wC, "createTabPanel");
function Oc(e, t, n, i, r) {
  var l;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (l = e == null ? void 0 : e.tabGroups) == null ? void 0 : l[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
a(Oc, "syncTabVisibility");
function Zu(e, t, n, i, r) {
  const o = bC(t, e), s = vC(t, o);
  if (!(o instanceof HTMLElement) || !(s instanceof HTMLElement)) return null;
  const l = SC(o, s);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = EC(o, l, n), o.appendChild(c)), TC(c, i, r);
  let u = s.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = wC(s, l, n)), CC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), LC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), IC(e, o), u;
}
a(Zu, "ensureTileConfigTab");
function CC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    ju(e, n, t), requestAnimationFrame(() => {
      Oc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
a(CC, "bindTileConfigTabActivation");
function LC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  Oc(e, t, n, i, r), requestAnimationFrame(() => {
    Oc(e, t, n, i, r);
  });
}
a(LC, "syncTileConfigTabVisibility");
function IC(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
a(IC, "fitNavWidth");
function Cp(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(Cp, "getTileFiles$1");
function kC(e = []) {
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
a(kC, "createDefaultTileCriteria");
function AC(e, t = {}) {
  var s, l;
  const { allowLegacy: n = !0 } = t, i = Cp(e), r = (s = e == null ? void 0 : e.getFlag) == null ? void 0 : s.call(e, X, ci);
  if (r) return gi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, li);
  return o ? gi(o, { files: i }) : null;
}
a(AC, "getTileCriteria");
async function Lp(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = Cp(e), o = gi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ci), await e.unsetFlag(X, li)) : (await e.setFlag(X, ci, null), await e.setFlag(X, li, null)), null;
  if (i) {
    const s = Dg(o, { files: r });
    if (s.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${s.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ci, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li), o;
}
a(Lp, "setTileCriteria");
function OC(e) {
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
a(OC, "buildTree");
function MC(e, t) {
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
a(MC, "collapseFolderBranch");
function NC(e, t) {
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
a(NC, "getRuleSummariesForFile");
function _C(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
a(_C, "sanitizeRuleCriteria");
function Ip(e) {
  const t = In(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, s] of e.rulesByFile.entries()) {
    const l = In(e.files, o);
    if (l)
      for (const [c, u] of s.entries()) {
        const d = _C(u.criteria);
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
a(Ip, "buildTileCriteriaDraft");
function xC(e) {
  var t;
  return ((t = Ip(e)) == null ? void 0 : t.normalized) ?? null;
}
a(xC, "exportTileCriteria");
function kp(e) {
  const t = Ip(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = Dg(t.normalized, { files: e.files }), i = /* @__PURE__ */ a((l) => {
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
a(kp, "analyzeRuleConflicts");
const Go = ["all", "unmapped", "mapped", "conflicts"];
function PC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
a(PC, "getTileFiles");
function $C(e, t) {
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
a($C, "getCriteriaDefinitions");
function ed(e) {
  var m, g;
  const t = PC(e), n = Ku(t), i = AC(e, { allowLegacy: !0 }) ?? kC(t), r = $C(e, i), o = new Map(r.map((p) => [p.key, p.label])), s = new Map(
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
a(ed, "buildEditorState");
function il(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
a(il, "getRulesForFile");
const Ap = Symbol.for("eidolon.tileCriteriaUiState"), Op = $("criteria-engine.tile-editor");
function FC(e) {
  const t = e == null ? void 0 : e[Ap];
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
a(FC, "readUiState");
function DC(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Go.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
a(DC, "applyUiState");
function Mp(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
a(Mp, "preserveUiState");
function RC(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Ap] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Go.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
a(RC, "persistTileCriteriaUiState");
function HC({ tile: e, app: t = null, section: n }) {
  const i = ed(e);
  return DC(i, FC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
a(HC, "createTileCriteriaController");
function BC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
a(BC, "selectTileCriteriaFile");
function qC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
a(qC, "setTileCriteriaDefaultFile");
function UC(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
a(UC, "clearTileCriteriaFileRules");
function jC(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((s) => s.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, il(n, t).push(r), r;
}
a(jC, "addTileCriteriaRule");
function WC(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const s = typeof i == "string" ? i.trim() : "";
  if (!s) return !1;
  const l = il(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[s] = c : delete l.criteria[s], !0;
}
a(WC, "updateTileCriteriaRuleValue");
function VC(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = il(i, t), o = r.filter((s) => s.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
a(VC, "removeTileCriteriaRule");
function GC(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Go.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
a(GC, "setTileCriteriaFilterMode");
function zC(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
a(zC, "ensureTileCriteriaFilterMode");
function KC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
a(KC, "setTileCriteriaFilterQuery");
async function YC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = kp(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: C(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = xC(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: C("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Lp(e.tile, o);
    const s = ed(e.tile);
    return Mp(t, s), s.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = s, !0;
  } catch (r) {
    return Op.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
a(YC, "saveTileCriteriaController");
async function JC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Lp(e.tile, null);
    const r = ed(e.tile);
    return Mp(t, r), r.status = {
      mode: "ready",
      message: C("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return Op.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
a(JC, "clearTileCriteriaController");
function XC(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const s = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${s}...${l}`;
}
a(XC, "middleEllipsis");
function QC(e) {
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
a(QC, "createRegexFilter");
function Mc(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
a(Mc, "hasRulesForFile");
function Np(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
a(Np, "hasConflictForFile");
function ZC(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Mc(e, t.index);
    case "mapped":
      return Mc(e, t.index);
    case "conflicts":
      return Np(n, t.index);
    case "all":
    default:
      return !0;
  }
}
a(ZC, "matchesFilterMode");
function eL(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Mc(e, o.index) ? n += 1 : i += 1, Np(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
a(eL, "getFilterModeCounts");
function tL(e) {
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
a(tL, "getFilterModeLabel");
function nL(e, t) {
  return Go.map((n) => {
    const i = n === "all" || t[n] > 0, r = C(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: tL(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
a(nL, "buildFilterModeViewModels");
function iL(e, t) {
  const n = QC(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return ZC(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
a(iL, "buildFilteredFileEntries");
function rL(e, t, n, i) {
  var h, m;
  const r = NC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), s = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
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
    title: XC(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : s ? "warning" : "",
    badges: f
  };
}
a(rL, "buildFileRowViewModel");
function oL(e) {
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
a(oL, "buildConflictSummaryViewModel");
function sL(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
a(sL, "buildStatusViewModel");
const Nc = "__eidolon_any__", hs = /* @__PURE__ */ new WeakMap(), aL = $("criteria-engine.rule-editor");
function lL(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = Nc, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const s = document.createElement("option");
    s.value = o, s.textContent = o, n.appendChild(s);
  }
  return n.value = t ?? Nc, n;
}
a(lL, "createCriterionSelect");
function cL(e, t, n, i, r) {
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
    const h = lL(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Nc ? null : h.value;
      WC(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), s.appendChild(d);
  }
  o.appendChild(s);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = C("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    VC(i, n, e.id), r();
  }), o.appendChild(l), o;
}
a(cL, "renderRuleEditor");
function _p(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
a(_p, "getDialogOwner");
function uL(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(uL, "findDialogRoot$1");
function dL(e, t, { renderEditor: n, onRefresh: i }) {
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
    qC(e, o.index), s();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = C("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    UC(e, o.index), s();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const p = il(r, o.index);
  if (p.length)
    for (const b of p)
      g.appendChild(cL(b, r, o.index, e, s));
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
    jC(e, o.index), s();
  }), l.appendChild(v), l;
}
a(dL, "buildRuleEditorContent");
function fL(e, t, { renderEditor: n } = {}) {
  var h, m, g, p;
  const i = _p(e);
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
      dL(o.controller, o.fileIndex, {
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
        var T;
        const b = uL(v), S = (T = b == null ? void 0 : b.querySelector) == null ? void 0 : T.call(b, ".eidolon-tile-criteria-editor-host");
        S instanceof HTMLElement && (o.host = S, l());
      }, "render"),
      close: s,
      rejectClose: !1
    }).catch((v) => {
      aL.warn("Rule editor dialog failed.", { error: v }), s();
    });
    return;
  }
  s();
}
a(fL, "openTileCriteriaRuleEditorDialog");
function Kf(e) {
  var i;
  const t = _p(e);
  if (!t) return;
  const n = hs.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
a(Kf, "refreshOpenTileCriteriaRuleEditor");
function xp(e, t, n, i, r, o) {
  const s = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of s) {
    const u = MC(c, e.folders.get(c));
    r.appendChild(mL(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(hL(l, t, n, i, o));
}
a(xp, "renderTileCriteriaTreeNode");
function mL(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const s = document.createElement("div");
  s.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), s.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, s.appendChild(c), o.appendChild(s);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, xp(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
a(mL, "renderFolderNode");
function hL(e, t, n, i, r) {
  const o = document.createElement("li"), s = document.createElement("ul");
  s.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    s.appendChild(gL(l, t, n, i, r));
  return o.appendChild(s), o;
}
a(hL, "renderFileList");
function gL(e, t, n, i, r) {
  const o = e.entry, s = rL(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), s.conflictMode === "error" ? c.classList.add("has-conflict") : s.conflictMode === "warning" && c.classList.add("has-warning"), c.title = s.tooltip, s.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    BC(n, o.index), r(), fL(n, o.index, { renderEditor: r });
  }), pL(c, s), l.appendChild(c), l;
}
a(gL, "renderFileItem");
function pL(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const s = Yf(t.indexBadge, "meta");
  s.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(s), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(Yf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
a(pL, "appendFileRowContent");
function Yf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
a(Yf, "createTileCriteriaBadge");
function yL(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const s = eL(e, n);
  zC(t, s);
  const l = nL(e, s), c = iL(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const T of l) {
    const E = document.createElement("button");
    E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), E.dataset.mode = T.mode, E.textContent = T.label, E.disabled = !T.isApplicable, T.isApplicable || (E.dataset.tooltip = T.tooltip, E.title = T.tooltip), T.isActive ? (E.classList.add("is-active"), E.setAttribute("aria-pressed", "true")) : E.setAttribute("aria-pressed", "false"), E.addEventListener("click", () => {
      GC(t, T.mode) && (r == null || r());
    }), d.appendChild(E);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = C("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (T) => {
    T.stopPropagation(), T.key === "Enter" && T.preventDefault();
  }), h.addEventListener("keyup", (T) => {
    T.stopPropagation();
  }), h.addEventListener("change", (T) => {
    T.stopPropagation();
  }), h.addEventListener("input", (T) => {
    T.stopPropagation();
    const E = h.selectionStart ?? h.value.length, k = h.selectionEnd ?? E;
    KC(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const w = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (w instanceof HTMLInputElement) {
        w.focus();
        try {
          w.setSelectionRange(E, k);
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
    var T;
    (T = i.onSave) == null || T.call(i);
  }), m.appendChild(g);
  const v = document.createElement("button");
  v.type = "button";
  const b = C("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (v.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), v.dataset.tooltip = b, v.setAttribute("aria-label", b), v.title = b, v.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', v.addEventListener("click", () => {
    var T;
    (T = i.onClear) == null || T.call(i);
  }), m.appendChild(v), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const T = document.createElement("p");
    T.classList.add("notes", "eidolon-tile-criteria__filter-error"), T.textContent = `${C("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(T);
  }
  const S = document.createElement("div");
  if (S.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const T = document.createElement("ul");
      T.classList.add("eidolon-tile-criteria__tree"), xp(OC(c.entries), e, t, n, T, r), S.appendChild(T);
    } else {
      const T = document.createElement("p");
      T.classList.add("notes"), T.textContent = C("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), S.appendChild(T);
    }
  else {
    const T = document.createElement("p");
    T.classList.add("notes"), T.textContent = C("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), S.appendChild(T);
  }
  return o.appendChild(S), o;
}
a(yL, "renderTileCriteriaTreePanel");
function gs(e) {
  const { section: t, state: n } = e, i = kp(n);
  RC(e), t.replaceChildren();
  const r = /* @__PURE__ */ a(async () => {
    const c = await YC(e);
    gs(e), c && Kf(e);
  }, "handleSave"), o = /* @__PURE__ */ a(async () => {
    const c = await JC(e);
    gs(e), c && Kf(e);
  }, "handleClear");
  t.appendChild(
    yL(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ a(() => gs(e), "renderEditor")
    })
  );
  const s = oL(i);
  if (s) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = s.mode, u.textContent = s.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = s.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = sL(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
a(gs, "renderTileCriteriaEditor");
function bL(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = HC({
    app: t,
    tile: e,
    section: n
  });
  return gs(i), i;
}
a(bL, "createTileCriteriaEditor");
const xs = "eidolon-tile-criteria", vL = "fa-solid fa-sliders", SL = "monks-active-tiles", TL = $("criteria-engine.tile-config-controls");
function EL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
a(EL, "getTileDocument");
function wL(e, t) {
  return Zu(
    e,
    t,
    xs,
    C("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    vL
  );
}
a(wL, "ensureTileCriteriaTab");
function CL(e, t) {
  var i;
  return [
    he(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    he(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
a(CL, "resolveTileConfigRoot");
function LL() {
  var e;
  return ((e = game.modules.get(SL)) == null ? void 0 : e.active) === !0;
}
a(LL, "isMattActive");
function IL(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${xs}']`).forEach((t) => t.remove());
}
a(IL, "removeInjectedTileCriteria");
function kL() {
  Hooks.on("renderTileConfig", (e, t) => {
    var s, l, c;
    const n = CL(e, t);
    if (!n) return;
    const i = EL(e);
    if (!i || (IL(n), !LL()))
      return;
    if (!Uo()) {
      (s = n.querySelector(`.item[data-tab='${xs}']`)) == null || s.remove(), (l = n.querySelector(`.tab[data-tab='${xs}']`)) == null || l.remove();
      return;
    }
    const r = bL(i, e), o = wL(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    TL.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
a(kL, "registerTileCriteriaConfigControls");
const AL = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], OL = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function ML() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(AL) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((s) => !OL.includes(s)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const s of o)
      s != null && s._id && t.push(s._id);
  }
  return t;
}
a(ML, "buildLightControlsMap");
function NL() {
  Ug(ML);
}
a(NL, "registerCheckboxLightProvider");
const Pp = $("criteria"), _L = le("criteria-engine", { logger: Pp });
function xL(e) {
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
a(xL, "toList");
function PL(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
a(PL, "hasTool");
function $L(e, t) {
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
a($L, "addTool");
function FL() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = xL(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (PL(n, "eidolonCriteriaSwitcher") || $L(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Ya(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ a(() => kc(), "onClick")
    }));
  });
}
a(FL, "registerSceneControlButton");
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
function DL() {
  const e = /* @__PURE__ */ a((i, r = null) => {
    i && aw(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ a((i, r = null) => {
    i && Fw(i, r);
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
a(DL, "registerCriteriaCacheInvalidationHooks");
function RL() {
  return _L.run(() => {
    Uw(), NL(), FL(), kL(), DL(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ a(() => {
          var n, i, r;
          return Ya(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (kc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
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
        ...aC,
        openCriteriaSwitcher: Tp,
        closeCriteriaSwitcher: Ep,
        toggleCriteriaSwitcher: kc
      }, Pp.info("Criteria engine API registered."));
    });
  });
}
a(RL, "registerCriteriaEngineHooks");
RL();
function $p(e, t) {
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
a($p, "getPersistedEmbeddedDocument");
const zo = "__eidolon_default__";
function Fp(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
a(Fp, "buildCriteriaCategoryNameLookup");
function Dp(e, t, n = [], {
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
a(Dp, "formatCriteriaMappingOptionLabel");
function HL(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && Rp(o, n)) return !0;
    const s = o.categories ?? {};
    for (const [l, c] of r)
      if ((s == null ? void 0 : s[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
a(HL, "filterCriteriaMappingsByCriteria");
function Rp(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
a(Rp, "isCriteriaMappingStaleForScene");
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
function _c(e, { baseSelectValue: t = zo } = {}) {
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
a(_c, "resolveInitialCriteriaMappingSelection");
function BL(e, t, {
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
a(BL, "buildCriteriaMappingSwitcherState");
const qL = $("criteria-engine.mapping-selection");
async function Hp({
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
    return qL.warn("Failed to persist mapping selection.", { warningMessage: o, error: s }), null;
  }
}
a(Hp, "persistCriteriaMappingSelection");
const Tr = "__eidolon_default__";
function UL({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = Tr
}) {
  let i = t, r = _c(i, { baseSelectValue: n }), o = null;
  const s = /* @__PURE__ */ a(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ a((T) => (r = T ?? "", s()), "selectMapping"), c = /* @__PURE__ */ a(() => (o = null, s()), "beginCreate"), u = /* @__PURE__ */ a((T = r) => {
    if (!T || T === n) return null;
    const E = En(i, T);
    return E ? (o = E.id, r = E.id, E) : null;
  }, "beginEdit"), d = /* @__PURE__ */ a(() => (o = null, s()), "cancelEdit"), f = /* @__PURE__ */ a(async (T) => (i = await Ff(e, T), r = n, o = null, s()), "setBase"), h = /* @__PURE__ */ a((T) => {
    if (!o) return null;
    const E = Ps(i, T);
    return E && E !== o ? E : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ a(async ({ categories: T, config: E, replaceExisting: k = !1 }) => (i = o ? await Ew(e, o, T, E, {
    replaceExisting: k
  }) : await Df(e, T, E, {}), r = Ps(i, T) ?? o ?? "", o = null, s()), "saveMapping"), g = /* @__PURE__ */ a(() => En(i, r), "getSelectedMapping");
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
      const T = await Hp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: Cw,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return T && (i = T), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (T) => {
      if (r === n)
        i = await Ff(e, T);
      else if (r) {
        const E = g();
        if (!E) return s();
        i = await Df(e, E.categories, T, {
          label: E.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await ww(e, r), r = "", o = null), s()), "removeSelected")
  };
}
a(UL, "createAmbientLightCriteriaPanelController");
function $s(e, t) {
  var c, u, d;
  const n = t ?? VL(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = pi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? fg(r) : {}, s = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (jL(r, s), WL(r, s));
  const l = pi(s);
  return P("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
a($s, "captureAmbientLightFormConfig");
async function Jf(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (P("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
a(Jf, "applyFormlessProperties");
function jL(e, t) {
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
a(jL, "captureCustomPickerValues");
function WL(e, t) {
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
a(WL, "capturePlainControlValues");
function VL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(VL, "getAmbientLightDocument$1");
const GL = $("light-criteria.form-fields");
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
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? KL(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? YL(l, o) : l instanceof HTMLInputElement ? zL(l, o) : l instanceof HTMLSelectElement ? JL(l, o) : l instanceof HTMLTextAreaElement && XL(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
a(Fs, "applyConfigToForm");
function Xf(e, t = {}) {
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
a(Xf, "logAppliedColorState");
function zL(e, t) {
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
a(zL, "applyValueToInput");
function KL(e, t) {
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
a(KL, "applyValueToColorPicker");
function YL(e, t) {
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
      GL.error("Range picker commit failed.", d);
    }
  P("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (s == null ? void 0 : s.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && mt(e);
}
a(YL, "applyValueToRangePicker");
function JL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(JL, "applyValueToSelect");
function XL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
a(XL, "applyValueToTextarea");
function mt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(mt, "triggerInputChange");
function QL(e, {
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
a(QL, "createCriteriaCategorySelectionList");
function Bp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.categoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
a(Bp, "readCriteriaCategorySelections");
function td(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(td, "resetCriteriaCategorySelections");
function qp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
a(qp, "setCriteriaCategorySelections");
const Qf = $("common.manager-dialog");
function Up({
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
  const h = nI(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = ZL(m, { action: r, tooltip: o, iconClass: s });
    const p = eI(m);
    p ? p.before(g) : m.append(g);
  }
  g.onclick = (p) => {
    p.preventDefault(), p.stopPropagation(), nd({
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
a(Up, "ensureManagerHeaderButton");
function nd({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: s = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var p, v, b, S, T, E, k;
  const c = (p = t == null ? void 0 : t.get) == null ? void 0 : p.call(t, e);
  if (c != null && c.rendered) {
    (v = c.bringToTop) == null || v.call(c);
    return;
  }
  const u = /* @__PURE__ */ a((...w) => {
    var N;
    const L = tI(w), A = (N = L == null ? void 0 : L.querySelector) == null ? void 0 : N.call(L, `.${s}`);
    A instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, A.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ a(() => {
    var w;
    n.remove(), n.hidden = !0, (w = t == null ? void 0 : t.delete) == null || w.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${s}"></div>`, h = (T = (S = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : S.api) == null ? void 0 : T.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let w = !1;
      const L = /* @__PURE__ */ a(() => {
        w || (w = !0, d());
      }, "closeOnce");
      (E = t == null ? void 0 : t.set) == null || E.call(t, e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ a(() => {
        }, "bringToTop")
      }), h.wait({
        window: { title: i },
        content: f,
        buttons: [{ action: "close", label: r, default: !0 }],
        render: /* @__PURE__ */ a((...A) => u(...A), "render"),
        close: L,
        rejectClose: !1
      }).catch((A) => {
        Qf.warn(o, { error: A }), L();
      });
      return;
    } catch (w) {
      Qf.warn(o, { error: w }), d();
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
  (k = t == null ? void 0 : t.set) == null || k.call(t, e, g), g.render(!0);
}
a(nd, "openManagerDialog");
function ZL(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const s = document.createElement("a");
    return s.classList.add("header-button", "control"), s.dataset.eidolonAction = t, s.dataset.tooltip = n, s.dataset.tooltipDirection = "UP", s.setAttribute("aria-label", n), s.setAttribute("role", "button"), s.href = "#", s.innerHTML = `<i class="${i}"></i>`, s;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
a(ZL, "createHeaderActionControl");
function eI(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
a(eI, "findHeaderInsertAnchor");
function tI(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
a(tI, "findDialogRoot");
function nI(e, t) {
  var i;
  const n = he(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
a(nI, "resolveApplicationRoot");
const jp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function iI({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  Up({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: C("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: jp,
    onBeforeAttach: Wp
  });
}
a(iI, "ensureAmbientLightCriteriaManagerHeaderButton");
function rI({ app: e, fieldset: t, registry: n }) {
  nd({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: C("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: jp,
    onBeforeAttach: Wp
  });
}
a(rI, "openAmbientLightCriteriaManagerDialog");
function Wp(e) {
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
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = C("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), id(e, o);
}
a(Wp, "applyAmbientLightCriteriaManagerLayout");
function id(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
a(id, "syncAmbientLightCriteriaManagerSectionVisibility");
function Zf({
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
  l && (l.restoreConfig = $s(e, s), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Fs(e, o, d), c === "retarget" && (u != null && u.categories) ? qp(r, u.categories) : td(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? C(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : C(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? C("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), id(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
a(Zf, "openAmbientLightCriteriaMappingEditor");
function Ds({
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
  o instanceof HTMLButtonElement && (o.textContent = C("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), id(e, t), requestAnimationFrame(() => {
    var s, l;
    (l = (s = i == null ? void 0 : i.app) == null ? void 0 : s.setPosition) == null || l.call(s, { height: "auto" });
  });
}
a(Ds, "hideAmbientLightCriteriaMappingEditor");
function Vp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const s = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = s ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
a(Vp, "updateCriteriaMappingStatus");
function oI(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), s = o && n;
  e.disabled = !s, e.title = s ? "" : o ? r : i;
}
a(oI, "updateCriteriaMappingCreateButtonState");
function Gp(e, {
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
a(Gp, "appendCriteriaMappingAvailabilityWarning");
function zp(e, {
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
  const h = QL(e, {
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
a(zp, "createCriteriaMappingCreationSection");
function sI(e, {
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
    const T = document.createElement("select");
    T.dataset.filterCategoryId = v.id, T.classList.add(`${t}__filter-select`);
    const E = document.createElement("option");
    E.value = "", E.textContent = r, T.appendChild(E);
    for (const k of v.values ?? []) {
      const w = document.createElement("option");
      w.value = k, w.textContent = k, T.appendChild(w);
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
a(sI, "createCriteriaMappingFilterControls");
function aI(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, s;
    const i = n.dataset.filterCategoryId, r = (s = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : s.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
a(aI, "readCriteriaMappingFilterSelections");
function lI(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
a(lI, "resetCriteriaMappingFilterSelections");
function cI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
a(cI, "updateCriteriaMappingFilterMeta");
function qr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
a(qr, "addClassNames");
function Kp({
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
  const h = em({
    classNames: r,
    ...s
  });
  f.appendChild(h);
  const m = em({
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
a(Kp, "createCriteriaMappingPanelShell");
function Yp({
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
  menuAction: T = null,
  menuItems: E = []
}) {
  const k = document.createElement("div");
  qr(k, t);
  const w = document.createElement("div");
  w.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, w.appendChild(L), (v == null ? void 0 : v.nodeType) === 1 && w.appendChild(v);
  const A = document.createElement("div");
  A.classList.add(r), w.appendChild(A);
  const N = document.createElement("select");
  N.id = e, N.classList.add(o), b && (N.dataset.action = b), A.appendChild(N);
  const x = document.createElement("button");
  x.type = "button", S && (x.dataset.action = S), x.classList.add(s, "secondary"), x.textContent = m, A.appendChild(x);
  const { actionsMenu: F, actionsSummary: D, buttons: j } = uI({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: p,
    menuAction: T,
    menuItems: E
  });
  A.appendChild(F), k.appendChild(w);
  const R = document.createElement("p");
  return qr(R, f), R.textContent = g, k.appendChild(R), {
    switcherRegion: k,
    switcher: w,
    switcherEmptyState: R,
    switcherControls: A,
    mappingSelect: N,
    applyButton: x,
    actionsMenu: F,
    actionsSummary: D,
    menuButtons: j
  };
}
a(Yp, "createCriteriaMappingSwitcherPanel");
function em({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), qr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
a(em, "createPanelButton");
function uI({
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
a(uI, "createCriteriaMappingActionsMenu");
function dI({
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
  } = Kp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = fI(i), d = mI(c, u.filterDetails);
  Gp(r, {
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
  const f = hI(i);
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
a(dI, "createAmbientLightCriteriaPanelElements");
function fI(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = sI(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: C("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: C("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: C("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
a(fI, "createAmbientLightCriteriaFilterControls");
function mI(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: s,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = Yp({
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
a(mI, "createAmbientLightCriteriaSwitcherPanel");
function hI(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = zp(e, {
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
a(hI, "createAmbientLightCriteriaCreationSection");
async function Jp({ title: e, content: t, defaultYes: n = !1 }) {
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
a(Jp, "confirmDialog");
function Xp(e, t, n, i, {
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
  const T = document.createElement("option");
  T.value = r, T.textContent = c, T.disabled = !p, e.appendChild(T), v.slice().sort((L, A) => {
    var F, D;
    const N = Al(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), x = Al(A, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return N.localeCompare(x, ((D = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : D.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((L) => {
    if (!(L != null && L.id)) return;
    const A = document.createElement("option");
    A.value = L.id;
    const N = Al(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(L) ? (A.textContent = `${m}${N}`, A.style.fontStyle = "italic", A.dataset.stale = "true") : A.textContent = N, e.appendChild(A);
  });
  const E = new Set(
    Array.from(e.options).filter((L) => !L.disabled).map((L) => L.value)
  ), k = p && b === "" ? "" : b, w = g || (f && E.has(k) ? k : "");
  w && E.has(w) ? e.value = w : p ? e.value = r : e.value = "";
}
a(Xp, "populateCriteriaMappingSelector");
function Al(e, t, n, i) {
  return Dp(e, t, n, i);
}
a(Al, "formatMappingLabel");
function Qp({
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
  const u = BL(s, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
a(Qp, "syncCriteriaMappingSwitcherControls");
function Zp({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
a(Zp, "syncCriteriaMappingActiveVisibility");
const ey = Tr;
async function gI() {
  return Jp({
    title: C("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
a(gI, "confirmAmbientLightCriteriaConflict");
async function pI() {
  return Jp({
    title: C("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${C(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
a(pI, "confirmAmbientLightCriteriaMappingRemoval");
function xc(e, t) {
  Vp(e, t, {
    baseReadyLabel: C("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: C(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: C("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
a(xc, "updateAmbientLightCriteriaStatusLine");
function yI(e, { state: t, hasCategories: n }) {
  oI(e, {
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
a(yI, "updateAmbientLightCriteriaCreateButtonState");
function bI({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: s
}) {
  Qp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: ey,
    allowBaseUpdateWithoutBase: !0
  });
}
a(bI, "syncAmbientLightCriteriaMappingSwitcherState");
function vI(e) {
  return Fp(e, {
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(vI, "buildAmbientLightCriteriaCategoryNameLookup");
function SI(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  cI(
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
a(SI, "updateAmbientLightCriteriaMappingFilterMeta");
function TI(e, t, n, i, r = {}) {
  Xp(e, t, n, i, {
    baseSelectValue: ey,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: C("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ a((o) => Rp(o, n), "isStaleMapping")
  });
}
a(TI, "populateAmbientLightCriteriaMappingSelector");
function Pc(e, t, n = []) {
  return Dp(e, t, n, {
    unnamedMappingLabel: C("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(Pc, "formatAmbientLightCriteriaMappingOptionLabel");
function $c({ switcher: e, emptyState: t, state: n }) {
  Zp({ switcher: e, emptyState: t, state: n });
}
a($c, "syncAmbientLightCriteriaActiveMappingVisibility");
const Ol = Tr;
function EI({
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
    var w, L, A, N, x, F, D, j, R, W, G, q, B, ce, Z;
    const T = p.value ?? "";
    if (!T) {
      (L = (w = ui.notifications) == null ? void 0 : w.warn) == null || L.call(
        w,
        C(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(l.selectedMapping);
      return;
    }
    if (T === Ol) {
      const ue = c();
      if (!(ue != null && ue.base)) {
        (N = (A = ui.notifications) == null ? void 0 : A.warn) == null || N.call(
          A,
          C(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      Ds({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Fs(e, t, ue.base), await Jf(n, ue.base), i.selectMapping(Ol), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Xf(t, {
        mappingId: Ol,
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
    i.selectMapping(T);
    const E = i.getSelectedMapping();
    if (!E) {
      (G = (W = ui.notifications) == null ? void 0 : W.warn) == null || G.call(
        W,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), l.selectedMapping = "", f(l.selectedMapping);
      return;
    }
    Ds({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Fs(e, t, E.config), await Jf(n, E.config), i.selectMapping(E.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Xf(t, {
      mappingId: E.id,
      color: ((B = (q = E.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const k = Pc(
      E,
      o,
      s
    );
    (Z = (ce = ui.notifications) == null ? void 0 : ce.info) == null || Z.call(
      ce,
      C(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", k)
    ), h();
  }, "applySelectedMapping");
  v.addEventListener("click", () => {
    S();
  }), p.addEventListener("keydown", (T) => {
    T.key === "Enter" && (T.preventDefault(), S());
  });
}
a(EI, "bindAmbientLightCriteriaApplyActions");
const tm = Tr, wI = $("light-criteria.editor-actions");
function CI({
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
    creationSection: T,
    categoryList: E,
    saveMappingButton: k,
    cancelMappingButton: w
  } = r;
  p.addEventListener("click", () => {
    var A, N, x, F;
    const L = c();
    if (!(L != null && L.base)) {
      (N = (A = ui.notifications) == null ? void 0 : A.warn) == null || N.call(
        A,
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
    i.beginCreate(), u(), Zf({
      app: e,
      fieldset: h,
      createButton: p,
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
    if (!L || L === tm) {
      (x = (N = ui.notifications) == null ? void 0 : N.warn) == null || x.call(
        N,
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
      (D = (F = ui.notifications) == null ? void 0 : F.warn) == null || D.call(
        F,
        C(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), rI({ app: e, fieldset: h, registry: s }), Zf({
      app: e,
      fieldset: h,
      createButton: p,
      creationSection: T,
      categoryList: E,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: A,
      preloadConfig: A.config
    });
  }), k.addEventListener("click", async () => {
    var A, N, x, F, D, j, R, W, G, q;
    const L = Bp(E);
    if (!L) {
      (N = (A = ui.notifications) == null ? void 0 : A.warn) == null || N.call(
        A,
        C(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    k.disabled = !0;
    try {
      const B = $s(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ue = i.findConflictForCategories(L);
        let ie = !1;
        if (ue && (ie = await gI(), !ie)) {
          k.disabled = !1;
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
          C(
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
          C(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const ce = c();
      xc(v, ce), $c({
        switcher: m,
        emptyState: g,
        state: ce
      }), d(l.selectedMapping), Ds({ fieldset: h, creationSection: T, createButton: p, stateEntry: l }), f();
    } catch (B) {
      wI.error("Failed to persist light criteria mapping.", B, {
        lightId: (n == null ? void 0 : n.id) ?? (n == null ? void 0 : n._id) ?? null
      }), (q = (G = ui.notifications) == null ? void 0 : G.error) == null || q.call(
        G,
        C(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      k.disabled = !1;
    }
  }), w.addEventListener("click", () => {
    l != null && l.restoreConfig && Fs(e, t, l.restoreConfig), Ds({ fieldset: h, creationSection: T, createButton: p, stateEntry: l });
  }), S.addEventListener("click", async () => {
    var x, F;
    const L = l.selectedMapping;
    if (!L || L === tm || !await pI()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const N = c();
    xc(v, N), $c({
      switcher: m,
      emptyState: g,
      state: N
    }), d(l.selectedMapping), f(), (F = (x = ui.notifications) == null ? void 0 : x.info) == null || F.call(
      x,
      C("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
a(CI, "bindAmbientLightCriteriaEditorActions");
const nm = Tr, im = $("light-criteria.update-actions");
function LI({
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
    var S, T, E, k, w, L, A, N, x, F, D, j, R, W, G, q, B, ce;
    const b = l.selectedMapping;
    if (!b) {
      (T = (S = ui.notifications) == null ? void 0 : S.warn) == null || T.call(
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
      const Z = $s(e, t);
      if (b === nm)
        await i.updateSelected(Z), u(), P("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((E = Z == null ? void 0 : Z.config) == null ? void 0 : E.color) ?? null
        }), (w = (k = ui.notifications) == null ? void 0 : k.info) == null || w.call(
          k,
          C(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = nm;
      else {
        i.selectMapping(b);
        const ue = i.getSelectedMapping();
        if (!ue) {
          (A = (L = ui.notifications) == null ? void 0 : L.warn) == null || A.call(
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
        P("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((N = Z == null ? void 0 : Z.config) != null && N.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((x = ie.mappings.find((Y) => (Y == null ? void 0 : Y.id) === b)) == null ? void 0 : x.config) ?? null : null
        });
        const de = En(ie, b), Me = Pc(de || ue, o, s);
        P("LightCriteria | Mapping updated", {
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
      im.error("Failed to update light criteria mapping.", Z, {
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
    var b, S, T, E, k;
    g.disabled = !0;
    try {
      const w = $s(e, t);
      await i.setBase(w), u(), P("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = w == null ? void 0 : w.config) == null ? void 0 : b.color) ?? null
      }), (T = (S = ui.notifications) == null ? void 0 : S.info) == null || T.call(
        S,
        C(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (w) {
      im.error("Failed to store base light criteria state.", w, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (k = (E = ui.notifications) == null ? void 0 : E.error) == null || k.call(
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
a(LI, "bindAmbientLightCriteriaUpdateActions");
function II({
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
  EI({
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
  }), LI({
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
  }), p(f.selectedMapping), CI({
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
a(II, "bindAmbientLightCriteriaPanelCommandActions");
function kI({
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
    editCriteriaButton: T,
    removeMappingButton: E
  } = n;
  let { state: k } = t.snapshot();
  const w = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, L = /* @__PURE__ */ a(() => k, "getCurrentState"), A = /* @__PURE__ */ a(() => {
    v.open = !1;
  }, "closeActionsMenu"), N = /* @__PURE__ */ a(() => {
    const R = t.snapshot();
    k = R.state, w.selectedMapping = R.selectedMappingId, w.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), x = /* @__PURE__ */ a(() => {
    xc(u, k), $c({
      switcher: s,
      emptyState: l,
      state: k
    }), yI(c, {
      state: k,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ a(() => {
    bI({
      mappingSelect: g,
      applyMappingButton: p,
      updateMappingButton: S,
      editCriteriaButton: T,
      removeMappingButton: E,
      actionsMenu: v,
      state: k
    });
  }, "syncSwitcher"), D = /* @__PURE__ */ a((R = w.selectedMapping) => {
    const W = aI(f), G = Array.isArray(k == null ? void 0 : k.mappings) ? k.mappings : [], q = HL(G, W, r), B = Object.keys(W).length;
    w.mappingFilters = W, m.disabled = B === 0, SI(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), TI(
      g,
      k,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), w.selectedMapping = g.value ?? "", t.selectMapping(w.selectedMapping), F(), v.classList.contains("is-disabled") && A();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ a(() => {
    b.addEventListener("click", (R) => {
      v.classList.contains("is-disabled") && (R.preventDefault(), A());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const W = w.selectedMapping;
        D(W), w.selectedMapping !== W && t.persistSelectedMapping().then(() => {
          N();
        });
      });
    }), m.addEventListener("click", () => {
      lI(f);
      const R = w.selectedMapping;
      D(R), d.open = !1, w.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        N();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: w.selectedMapping } = t.selectMapping(g.value ?? "")), F(), t.persistSelectedMapping().then(() => {
        N();
      });
    });
  }, "bindSelectionEvents");
  return x(), {
    stateEntry: w,
    getCurrentState: L,
    closeActionsMenu: A,
    syncControllerSnapshot: N,
    syncStatusAndControls: x,
    syncSwitcher: F,
    refreshMappingSelector: D,
    bindSelectionEvents: j
  };
}
a(kI, "createAmbientLightCriteriaPanelSession");
function AI({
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
  const h = kI({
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
  }), h.bindSelectionEvents(), II({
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
a(AI, "bindAmbientLightCriteriaPanelActions");
const rm = /* @__PURE__ */ new WeakMap(), OI = Tr, ty = $("light-criteria.controls");
function MI() {
  Hooks.on("renderAmbientLightConfig", NI), P("LightCriteria | AmbientLightConfig controls registered");
}
a(MI, "registerAmbientLightCriteriaControls");
function NI(e, t) {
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
    _I(e, i);
  } catch (i) {
    ty.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    yr();
  }
}
a(NI, "handleAmbientLightConfigRender");
function _I(e, t) {
  var Me;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Me = t == null ? void 0 : t.closest) == null ? void 0 : Me.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = xI(e);
  if (!r) return;
  const o = PI(r);
  P("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const s = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = s ? wg(s) : [], c = l.filter(
    (Y) => Array.isArray(Y == null ? void 0 : Y.values) && Y.values.length > 0
  ), u = vI(l), d = l.map((Y) => typeof (Y == null ? void 0 : Y.id) == "string" ? Y.id : null).filter((Y) => !!Y), f = o ?? r, h = s ? Oe(s) : [];
  let m = np(f);
  const g = Iw(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, ip(f, g).catch((Y) => {
    ty.warn("Failed to persist migrated light criteria keys.", { error: Y });
  })), P("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((Y) => {
      var Lr, ff;
      return {
        id: Y.id,
        key: Y.key,
        hasColor: !!((ff = (Lr = Y.config) == null ? void 0 : Lr.config) != null && ff.color)
      };
    }) : []
  });
  const p = i.querySelector(".eidolon-light-criteria");
  p && p.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((Y) => Y.remove());
  const {
    fieldset: v,
    switcherRegion: b,
    switcher: S,
    switcherEmptyState: T,
    makeDefaultButton: E,
    createButton: k,
    statusLine: w,
    filterDetails: L,
    filterGrid: A,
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
  } = dI({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), v.hidden = !0, iI({
    app: e,
    fieldset: v,
    homeContainer: i,
    registry: rm
  }), requestAnimationFrame(() => {
    var Y;
    (Y = e.setPosition) == null || Y.call(e, { height: "auto" });
  });
  const ie = o ?? r, de = UL({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: OI
  });
  AI({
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
      createButton: k,
      statusLine: w,
      filterDetails: L,
      filterGrid: A,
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
    managerDialogs: rm
  });
}
a(_I, "enhanceAmbientLightConfig");
function xI(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
a(xI, "getAmbientLightDocument");
function PI(e) {
  return $p(e, "lights");
}
a(PI, "getPersistedAmbientLightDocument");
const $I = $("light-criteria"), FI = le("light-criteria", { logger: $I });
function DI() {
  return FI.run(() => {
    MI();
  });
}
a(DI, "registerLightCriteriaHooks");
DI();
const rl = "__eidolon_default__";
function RI({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = rl
}) {
  let i = t, r = _c(i, { baseSelectValue: n }), o = null;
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
    setBase: /* @__PURE__ */ a(async (b) => (i = await Rf(e, b), r = n, o = null, s()), "setBase"),
    saveMapping: /* @__PURE__ */ a(async ({ categories: b, config: S }) => (i = o ? await kw(e, o, b, S) : await Hf(e, b, S), r = o || (Ps(i, b) ?? ""), o = null, s()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ a(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = En(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ a(async () => {
      const b = await Hp({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: Ow,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), s();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ a(async (b) => {
      if (r === n)
        i = await Rf(e, b);
      else if (r) {
        const S = En(i, r);
        if (!S) return s();
        i = await Hf(e, S.categories, b, {
          label: S.label ?? null
        });
      }
      return s();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ a(async () => (!r || r === n || (i = await Aw(e, r), r = _c(i, { baseSelectValue: n }), o = null), s()), "removeSelected")
  };
}
a(RI, "createWallCriteriaPanelController");
function Ml(e, t) {
  var r;
  const n = fg(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return Sr({
    door: n.door ?? i.door,
    ds: n.ds ?? i.ds,
    dir: n.dir ?? i.dir,
    light: n.light ?? i.light,
    move: n.move ?? i.move,
    sight: n.sight ?? i.sight,
    sound: n.sound ?? i.sound,
    threshold: n.threshold ?? i.threshold,
    flags: HI(n, i)
  });
}
a(Ml, "captureWallFormConfig");
function HI(e, t) {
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
a(HI, "captureWallCriteriaFlags");
function BI(e, t) {
  const n = ny(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && qI(o, r);
  }
}
a(BI, "applyWallConfigToForm");
function qI(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
a(qI, "applyValueToControl");
function ny(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? ny(r, o, n) : n[o] = r;
  }
  return n;
}
a(ny, "flattenObject");
const iy = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function UI({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  Up({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: C("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: iy
  });
}
a(UI, "ensureWallCriteriaManagerHeaderButton");
function jI({ app: e, fieldset: t, registry: n }) {
  nd({
    app: e,
    registry: n,
    fieldset: t,
    title: C("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: C("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: iy
  });
}
a(jI, "openWallCriteriaManagerDialog");
const ry = rl;
function WI({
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
  } = Kp({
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
  } = Yp({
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
    section: T,
    categoryList: E,
    saveButton: k,
    cancelButton: w
  } = zp(i, {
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
  return Gp(r, {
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
    saveMappingButton: k,
    cancelMappingButton: w
  };
}
a(WI, "createWallCriteriaPanelElements");
function VI(e, t) {
  Vp(e, t, {
    baseReadyLabel: C("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: C("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ a((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
a(VI, "updateWallCriteriaStatus");
function GI(e) {
  return Fp(e, {
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(GI, "buildWallCriteriaCategoryNameLookup");
function zI(e, t, n, i, r = {}) {
  Xp(e, t, n, i, {
    baseSelectValue: ry,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: C("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: C("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: C("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: C("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
a(zI, "populateWallCriteriaMappingSelector");
function om({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: s
}) {
  Qp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: s,
    baseSelectValue: ry
  });
}
a(om, "syncWallCriteriaMappingSwitcherState");
function KI({ switcher: e, emptyState: t, state: n }) {
  Zp({ switcher: e, emptyState: t, state: n });
}
a(KI, "syncWallCriteriaActiveMappingVisibility");
function sm({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), qp(n, i.categories)) : (e.beginCreate(), td(n)), t.hidden = !1;
}
a(sm, "openWallCriteriaMappingEditor");
function Nl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), td(n);
}
a(Nl, "hideWallCriteriaMappingEditor");
const am = rl;
function YI({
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
    removeButton: T,
    creationSection: E,
    categoryList: k,
    saveMappingButton: w,
    cancelMappingButton: L
  } = o;
  let { state: A, selectedMappingId: N } = r.snapshot();
  const x = /* @__PURE__ */ a(() => {
    ({ state: A, selectedMappingId: N } = r.snapshot()), zI(g, A, s, N, { categoryOrder: l }), N = g.value, r.selectMapping(N), VI(f, A), KI({ switcher: h, emptyState: m, state: A }), om({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: T,
      actionsMenu: v,
      state: A
    }), E.hidden || Nl({ controller: r, creationSection: E, categoryList: k });
  }, "refresh");
  u.addEventListener("click", async () => {
    const D = Ml(t, n);
    await r.setBase(D), x();
  }), d.addEventListener("click", () => {
    sm({ controller: r, creationSection: E, categoryList: k });
  }), L.addEventListener("click", () => {
    Nl({ controller: r, creationSection: E, categoryList: k });
  }), w.addEventListener("click", async () => {
    var D, j;
    try {
      const R = Bp(k), W = Ml(t, n);
      await r.saveMapping({ categories: R, config: W }), Nl({ controller: r, creationSection: E, categoryList: k }), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: N } = r.selectMapping(g.value)), om({
      mappingSelect: g,
      applyButton: p,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: T,
      actionsMenu: v,
      state: A
    });
  }), p.addEventListener("click", async () => {
    if (!N) return;
    const D = r.getSelectedConfig();
    D && (BI(t, D), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var D, j;
    try {
      const R = Ml(t, n);
      await r.updateSelected(R), x();
    } catch (R) {
      (j = (D = ui.notifications) == null ? void 0 : D.error) == null || j.call(D, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), S.addEventListener("click", () => {
    if (!N || N === am) return;
    const D = r.beginEdit(N);
    D && (jI({ app: e, fieldset: i, registry: c }), sm({ controller: r, creationSection: E, categoryList: k, mapping: D }));
  }), T.addEventListener("click", async () => {
    !N || N === am || (await r.removeSelected(), x());
  }), x(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
a(YI, "bindWallCriteriaPanelActions");
const JI = "eidolon-wall-criteria", XI = "eidolon-wall-criteria-main-switcher", QI = rl, lm = /* @__PURE__ */ new WeakMap(), oy = $("wall-criteria.controls");
function ZI() {
  Hooks.on("renderWallConfig", e0);
}
a(ZI, "registerWallCriteriaControls");
function e0(e, t) {
  const n = he(t);
  if (n && (n.querySelectorAll(`.${JI}, .${XI}`).forEach((i) => i.remove()), !!Uo()))
    try {
      t0(e, n);
    } catch (i) {
      oy.error("Failed to enhance WallConfig UI.", i);
    }
}
a(e0, "handleWallConfigRender");
function t0(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n0(e);
  if (!i) return;
  const o = i0(i) ?? i, s = (o == null ? void 0 : o.parent) ?? null, l = s ? wg(s) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = GI(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = s ? Oe(s) : [];
  let h = sp(o);
  const m = Nw(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, ap(o, m).catch((B) => {
    oy.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: p,
    setBaseButton: v,
    createButton: b,
    statusLine: S,
    switcher: T,
    switcherEmptyState: E,
    mappingSelect: k,
    applyButton: w,
    actionsMenu: L,
    updateButton: A,
    editCriteriaButton: N,
    removeButton: x,
    creationSection: F,
    categoryList: D,
    saveMappingButton: j,
    cancelMappingButton: R
  } = WI({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), W = r0(t);
  if (!W) return;
  W.appendChild(p), g.hidden = !0, UI({ app: e, fieldset: g, homeContainer: W, registry: lm });
  const G = RI({
    wallDocument: o,
    initialState: h,
    baseSelectValue: QI
  });
  YI({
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
      mappingSelect: k,
      applyButton: w,
      actionsMenu: L,
      updateButton: A,
      editCriteriaButton: N,
      removeButton: x,
      creationSection: F,
      categoryList: D,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: lm
  });
}
a(t0, "enhanceWallConfig");
function n0(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
a(n0, "getWallDocument");
function i0(e) {
  return $p(e, "walls");
}
a(i0, "getPersistedWallDocument");
function r0(e) {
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
a(r0, "findMountPoint$2");
const o0 = $("wall-criteria"), s0 = le("wall-criteria", { logger: o0 });
function a0() {
  return s0.run(() => {
    ZI();
  });
}
a(a0, "registerWallCriteriaHooks");
a0();
const Fc = /* @__PURE__ */ new Map();
let Dc = !1;
const Rs = $("socket");
function rd(e, t) {
  Fc.has(e) && Rs.warn("Socket handler already registered; overwriting.", { type: e }), Fc.set(e, t);
}
a(rd, "registerSocketHandler");
function Rc(e, t) {
  if (!Dc) {
    Rs.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${_}`, { type: e, payload: t });
}
a(Rc, "emitSocket");
function l0() {
  Dc || (game.socket.on(`module.${_}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Fc.get(t);
    i ? i(n) : Rs.warn("No socket handler for message type.", { type: t });
  }), Dc = !0, Rs.info("Socket initialized.", { channel: `module.${_}` }));
}
a(l0, "initializeSocket");
const sy = "tween", ay = "tween-sequence", Hc = "tween-sequence-cancel", se = Object.freeze({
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
}), Hs = /* @__PURE__ */ new Map(), c0 = $("tween.registry");
function gt({ type: e, execute: t, validate: n }) {
  Hs.has(e) && c0.warn("Tween type already registered; overwriting.", { type: e }), Hs.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
a(gt, "registerTweenType");
function Er(e) {
  return Hs.get(e);
}
a(Er, "getTweenType");
function u0(e, t = {}) {
  const n = Er(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
a(u0, "validateTweenEntry");
function Bc() {
  return [...Hs.keys()];
}
a(Bc, "listTweenTypes");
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
function od() {
  return ["linear", "easeInOutCosine", ...Object.keys(Hi)];
}
a(od, "listEasingNames");
function Bs(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
a(Bs, "srgbToLinear");
function Bi(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
a(Bi, "linearToSrgb");
function cm(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, s = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * s + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * s - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * s + 0.7827717662 * l - 0.808675766 * c
  ];
}
a(cm, "linearRgbToOklab");
function d0(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
a(d0, "oklabToLinearRgb");
function qs(e) {
  return [e.r, e.g, e.b];
}
a(qs, "colorToRgb");
function ly(e, t, n) {
  const i = /* @__PURE__ */ a((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ a((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
a(ly, "rgbToHex");
function f0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, s] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = s + (u - s) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
a(f0, "interpolateHsl");
function m0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = qs(e).map(Bs), [s, l, c] = qs(t).map(Bs), u = Bi(i + (s - i) * n), d = Bi(r + (l - r) * n), f = Bi(o + (c - o) * n);
  return ly(u, d, f);
}
a(m0, "interpolateRgb");
function h0(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = qs(e).map(Bs), [s, l, c] = qs(t).map(Bs), [u, d, f] = cm(i, r, o), [h, m, g] = cm(s, l, c), p = 0.02, v = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let S, T, E;
  if (v < p || b < p)
    S = u + (h - u) * n, T = d + (m - d) * n, E = f + (g - f) * n;
  else {
    const A = Math.atan2(f, d);
    let x = Math.atan2(g, m) - A;
    x > Math.PI && (x -= 2 * Math.PI), x < -Math.PI && (x += 2 * Math.PI), S = u + (h - u) * n;
    const F = v + (b - v) * n, D = A + x * n;
    T = F * Math.cos(D), E = F * Math.sin(D);
  }
  const [k, w, L] = d0(S, T, E);
  return ly(Bi(k), Bi(w), Bi(L));
}
a(h0, "interpolateOklch");
const qc = {
  hsl: f0,
  rgb: m0,
  oklch: h0
};
function sd(e = "hsl") {
  return qc[e] ?? qc.hsl;
}
a(sd, "getInterpolator");
function ar() {
  return Object.keys(qc);
}
a(ar, "listInterpolationModes");
const um = $("tween.executor.light-color");
function g0(e) {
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
a(g0, "validate$7");
async function p0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: s, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return um.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = He(d), p = o != null, v = s != null, b = p ? sd(l) : null, S = p ? i.fromString(o) : null;
  if (p && !S.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function T(k) {
    var W, G;
    if (m != null && m.aborted) return !1;
    const w = await fromUuid(k);
    if (!w) return !1;
    const L = w.object;
    if (!L) return !1;
    let A;
    if (p) {
      const q = (W = w.config) == null ? void 0 : W.color;
      q != null && q.valid || um.warn("Source color invalid; using white.", { id: k }), A = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const N = v ? ((G = w._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, x = { t: 0 }, F = `ambient-hue-tween:${k}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const D = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ a((q) => {
      const B = {};
      p && (B.color = b(A, S, q)), v && (B.alpha = N + (s - N) * q), w.updateSource({ config: B }), L.initializeLightSource();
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
      p && (q.color = A.toHTML(), B["config.color"] = S.toHTML()), v && (q.alpha = N, B["config.alpha"] = s), w.updateSource({ config: q }), await w.update(B);
    }
    return R !== !1;
  }
  return a(T, "animateOne"), (await Promise.all(c.map(T))).every(Boolean);
}
a(p0, "execute$7");
function y0() {
  gt({ type: "light-color", execute: p0, validate: g0 });
}
a(y0, "registerLightColorTween");
const b0 = $("tween.executor.light-state"), Zt = /* @__PURE__ */ new WeakMap();
function v0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
a(v0, "validate$6");
async function S0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return b0.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: s = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = He(l);
  async function h(g) {
    var w, L, A, N;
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
    if (Zt.set(p, S), P(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(S)} | _source.hidden=${p._source.hidden}, _source.config.alpha=${(L = p._source.config) == null ? void 0 : L.alpha}`), r && !S.hidden || !r && S.hidden)
      return Zt.delete(p), !0;
    const T = S.alpha, E = typeof u == "number" ? Math.max(0, Math.min(s, Date.now() - u)) : 0, k = /* @__PURE__ */ a((x) => {
      p.updateSource({ config: { alpha: x } }), v.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      p.updateSource({ hidden: !1, config: { alpha: 0 } }), v.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const x = { t: 0 };
      E > 0 && (x.t = E / s, k(T * x.t));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => k(T * x.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (p.updateSource({ hidden: !0, config: { alpha: T } }), await p.update({ hidden: !1 }), P(`light-state FADE-IN committed. _source.hidden=${p._source.hidden}, _source.config.alpha=${(A = p._source.config) == null ? void 0 : A.alpha}`), Zt.delete(p)) : F === !1 || Zt.delete(p), F !== !1;
    } else {
      p.updateSource({ hidden: !1, config: { alpha: S.alpha } }), v.initializeLightSource();
      const x = { t: 0 };
      E > 0 && (x.t = E / s, k(T * (1 - x.t)));
      const F = await n.animate(
        [{ parent: x, attribute: "t", to: 1 }],
        {
          name: b,
          duration: s,
          easing: f,
          time: E,
          ontick: /* @__PURE__ */ a(() => k(T * (1 - x.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && p.canUserModify(game.user, "update") ? (await p.update({ hidden: !0 }), p.updateSource({ config: { alpha: T } }), v.initializeLightSource(), P(`light-state FADE-OUT committed+restored. _source.hidden=${p._source.hidden}, _source.config.alpha=${(N = p._source.config) == null ? void 0 : N.alpha}`), Zt.delete(p)) : F === !1 || (p.updateSource({ hidden: !0, config: { alpha: T } }), v.initializeLightSource(), Zt.delete(p)), F !== !1;
    }
  }
  return a(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
a(S0, "execute$6");
function T0() {
  gt({ type: "light-state", execute: S0, validate: v0 });
}
a(T0, "registerLightStateTween");
const dm = $("tween.executor.tile-prop");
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
    return dm.warn("Empty uuid array; nothing to animate."), !0;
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
      return dm.warn("Source value is not numeric; skipping.", {
        id: p,
        attribute: r,
        sourceType: typeof S
      }), !1;
    const T = `tile-prop-tween:${r}:${p}`;
    n.terminateAnimation(T), f && f.addEventListener("abort", () => {
      n.terminateAnimation(T);
    }, { once: !0 });
    const E = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, k = /* @__PURE__ */ a((A) => {
      const N = S + (o - S) * A;
      v.updateSource(foundry.utils.expandObject({ [r]: N })), b.refresh();
    }, "applyFrame"), w = { t: 0 };
    E > 0 && (w.t = E / l, k(w.t));
    const L = await n.animate(
      [{ parent: w, attribute: "t", to: 1 }],
      {
        name: T,
        duration: l,
        easing: h,
        time: E,
        ontick: /* @__PURE__ */ a(() => k(w.t), "ontick")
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
function E0() {
  gt({ type: "tile-prop", execute: sl, validate: ol });
}
a(E0, "registerTilePropTween");
const fm = $("tween.executor.particles-prop");
function w0(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
a(w0, "validate$4");
async function C0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: s = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return fm.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return fm.warn("Current particle property value is not numeric; skipping.", {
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
a(C0, "execute$4");
function L0() {
  gt({ type: "particles-prop", execute: C0, validate: w0 });
}
a(L0, "registerParticlesPropTween");
function ad(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== se.ABORT && e.errorPolicy !== se.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  cy(e.timeline, "timeline", 0);
}
a(ad, "validateSequenceJSON");
function cy(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      I0(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      k0(r, o);
      continue;
    }
    if (r.await !== void 0) {
      A0(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      O0(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      M0(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
a(cy, "validateSegmentsJSON");
function I0(e, t) {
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
a(I0, "validateStepSegmentJSON");
function k0(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
a(k0, "validateDelaySegmentJSON");
function A0(e, t) {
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
a(A0, "validateAwaitSegmentJSON");
function O0(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
a(O0, "validateEmitSegmentJSON");
function M0(e, t, n) {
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
    cy(s, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
a(M0, "validateParallelSegmentJSON");
function uy(e) {
  ad(e), dy(e.timeline, "timeline");
}
a(uy, "validateSequenceSemantics");
function dy(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const s = i[o];
        try {
          u0(s.type, s.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        dy(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
a(dy, "validateSegmentsSemantics");
var an, lo, co, uo, fo, mo, Vi;
const Qd = class Qd {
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
    I(this, mo, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    I(this, Vi, n), y(this, lo).call(this, n.status === "completed"), y(this, co).call(this, n);
  }
};
an = new WeakMap(), lo = new WeakMap(), co = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), mo = new WeakMap(), Vi = new WeakMap(), a(Qd, "TimelineHandle");
let Uc = Qd;
var Yn, Gi, Jn;
const Zd = class Zd {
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
    I(this, Jn, !0), y(this, Yn).clear(), y(this, Gi).clear();
  }
};
Yn = new WeakMap(), Gi = new WeakMap(), Jn = new WeakMap(), a(Zd, "EventBus");
let jc = Zd;
var Ce, ln, ho, go;
const ef = class ef {
  constructor(t) {
    O(this, Ce);
    O(this, ln, []);
    O(this, ho, null);
    O(this, go, null);
    I(this, Ce, t);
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
Ce = new WeakMap(), ln = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), a(ef, "StepBuilder");
let Wc = ef;
const fy = /* @__PURE__ */ new Map();
function al(e, t) {
  fy.set(e, t);
}
a(al, "registerAwaitProvider");
function my(e, t) {
  const n = fy.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
a(my, "createAwaitPromise");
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
function N0({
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
a(N0, "createTimelineEntryPromise");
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
function mm(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
a(mm, "drainDetachedTimelinePromises");
const _0 = $("tween.timeline.hooks");
async function x0(e, t, n, { errorPolicy: i = se.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Fn(r, t, n ?? void 0);
    return i === se.CONTINUE && _0.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
a(x0, "runTimelineHook");
function P0({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = se.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: s, overflow: l } = e, c = o.length, u = s === "all" ? c : s === "any" ? 1 : s, d = o.map(() => $0(t.signal));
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
      const T = c - f - h;
      if (f + T >= u) return;
      v = !0, S();
      const E = D0(u, f, h);
      i === se.ABORT ? p(E) : (t.errors.push(E), t.errors.push(...R0(m)), p(null));
    }, "checkJoin"), S = /* @__PURE__ */ a(() => {
      l === "cancel" && H0(d, m), B0(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((T, E) => {
      const k = F0(t, d[E].signal, n);
      return r(T, k).then((w) => {
        w ? (m[E] = w, (w.status !== An.CANCELLED || !d[E].signal.aborted) && h++) : (m[E] = { status: An.COMPLETED }, f++), b();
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
a(P0, "executeParallelTimelineSegment");
function $0(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
a($0, "createBranchAbortController");
function F0(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
a(F0, "createBranchContext");
function D0(e, t, n) {
  return Fn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    ct.PARALLEL
  );
}
a(D0, "buildImpossibleJoinFailure");
function R0(e) {
  return e.filter((t) => t && t.status === An.FAILED);
}
a(R0, "getFailedBranchResults");
function H0(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
a(H0, "abortUnfinishedBranches");
function B0(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
a(B0, "detachUnfinishedBranches");
function hm(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
a(hm, "cancellableDelay");
function q0(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ a(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
a(q0, "waitForStepPromises");
const _l = $("tween.timeline");
var po, Le, yo, me, Gc, hy, gy, py, yy, by, ps;
const tf = class tf {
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
      const i = await M(this, me, ps).call(this, y(this, yo), ct.BEFORE_ALL, null);
      if (i) {
        if (y(this, Le) === se.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, me, Gc).call(this, y(this, po), n);
      if (r)
        return mm(n.detachedPromises), r;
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
        status: An.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return mm(n.detachedPromises), n.signal.aborted ? Xe(n.signal.reason) : (_l.error("Timeline execution failed.", i), Fn(i, ct.RUNTIME));
    }
  }
};
po = new WeakMap(), Le = new WeakMap(), yo = new WeakMap(), me = new WeakSet(), Gc = /* @__PURE__ */ a(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, me, hy).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, me, gy).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, me, py).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, me, by).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const s = await M(this, me, yy).call(this, o, n, i, r);
    if (s != null && s.status) return s;
    r += (s == null ? void 0 : s.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), hy = /* @__PURE__ */ a(async function(t, n) {
  try {
    return await hm(t.ms, n.signal), null;
  } catch {
    return Xe(n.signal.reason);
  }
}, "#executeDelaySegment"), gy = /* @__PURE__ */ a(async function(t, n) {
  try {
    let i = my(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      hm(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Xe(n.signal.reason);
    const r = Fn(i, ct.AWAIT);
    if (y(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), py = /* @__PURE__ */ a(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Fn(i, ct.EMIT);
    if (y(this, Le) === se.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), yy = /* @__PURE__ */ a(async function(t, n, i, r) {
  const { entries: o, before: s, after: l } = t.data, c = await M(this, me, ps).call(this, s, ct.BEFORE_STEP, i);
  if (c)
    return y(this, Le) === se.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Xe(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = N0({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Fn
    });
    if (!g.promise) {
      if (y(this, Le) === se.ABORT) return g.failure;
      n.errors.push(g.failure), _l.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await q0(u, n.signal);
  if (f === null) return Xe(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (y(this, Le) === se.ABORT) return m.failure;
      n.errors.push(m.failure), _l.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, me, ps).call(this, l, ct.AFTER_STEP, i);
  if (h) {
    if (y(this, Le) === se.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Xe(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), by = /* @__PURE__ */ a(async function(t, n, i = 0) {
  return P0({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: y(this, Le),
    executeSegments: /* @__PURE__ */ a((r, o) => M(this, me, Gc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
ps = /* @__PURE__ */ a(function(t, n, i) {
  return x0(t, n, i, { errorPolicy: y(this, Le) });
}, "#runHook"), a(tf, "TimelineExecutionController");
let Vc = tf;
const Ni = /* @__PURE__ */ new Map();
function U0(e, t) {
  const n = Ni.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Ni.set(e, t), t.finished.then(() => {
    Ni.get(e) === t && Ni.delete(e);
  });
}
a(U0, "registerTimeline");
function vy(e) {
  const t = Ni.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
a(vy, "cancelTimeline");
function j0(e) {
  return Ni.get(e);
}
a(j0, "getTimeline");
function Sy(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => Sy(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(W0(n.data.entries));
  return t;
}
a(Sy, "serializeTimelineSegments");
function W0(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
a(W0, "serializeStepEntries");
function V0(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return G0({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((s) => {
    const l = n();
    return s(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
a(V0, "buildParallelSegment");
function G0({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
a(G0, "validateParallelOptions");
function z0(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
a(z0, "createTimelineAbortController");
function K0(e, {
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
    r == null || r(), t && n && s(Hc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && s(Hc, {
    name: n,
    reason: "failed"
  });
}
a(K0, "notifyTimelineRunOutcome");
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
    return M(this, rt, Pt).call(this), I(this, cn, new Wc(this)), y(this, cn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, rt, Pt).call(this), y(this, it).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, rt, Pt).call(this), y(this, it).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, rt, Pt).call(this), y(this, it).push({ kind: "emit", signal: t }), this;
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
    return M(this, rt, Pt).call(this), y(this, it).push(V0(t, n, {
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
    const n = z0(t.signal), i = new Uc(n);
    y(this, nt) && U0(y(this, nt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, s = t.startEpochMS ?? Date.now();
    r && y(this, nt) && Rc(ay, {
      name: y(this, nt),
      data: this.toJSON(),
      startEpochMS: s
    });
    const l = new jc(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: s,
      eventBus: l,
      errors: [],
      detachedPromises: []
    };
    return new Vc({
      segments: y(this, it),
      errorPolicy: y(this, Xn),
      beforeAll: y(this, bo)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), K0(d, {
        broadcast: r,
        name: y(this, nt),
        onComplete: y(this, vo),
        onCancel: y(this, So),
        onError: y(this, To),
        emitSocket: Rc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, rt, Pt).call(this);
    const t = { timeline: Sy(y(this, it)) };
    return y(this, nt) && (t.name = y(this, nt)), y(this, Xn) !== se.ABORT && (t.errorPolicy = y(this, Xn)), t;
  }
  get _segmentsForBranch() {
    return y(this, it);
  }
  _finalizeCurrentStepForBranch() {
    M(this, rt, Pt).call(this);
  }
};
nt = new WeakMap(), Xn = new WeakMap(), it = new WeakMap(), cn = new WeakMap(), bo = new WeakMap(), vo = new WeakMap(), So = new WeakMap(), To = new WeakMap(), rt = new WeakSet(), Pt = /* @__PURE__ */ a(function() {
  y(this, cn) && (y(this, it).push({ kind: "step", data: y(this, cn).finalize() }), I(this, cn, null));
}, "#finalizeCurrentStep"), a(Da, "TweenTimeline");
let Us = Da;
function ld(e, t = {}) {
  ad(e), t.validateSemantics && uy(e);
  const n = new Us();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Ty(e.timeline, n), n;
}
a(ld, "compileSequence");
function Ty(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (s) => Ty(o, s));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
a(Ty, "compileSegments");
function Y0(e) {
  ad(e), uy(e);
}
a(Y0, "validate$3");
async function J0(e, t = {}) {
  return ld(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
a(J0, "execute$3");
function X0() {
  gt({ type: "sequence", execute: J0, validate: Y0 });
}
a(X0, "registerSequenceTween");
function Q0(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
a(Q0, "validate$2");
async function Z0(e, t = {}) {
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
a(Z0, "execute$2");
function ek() {
  gt({ type: "camera-pan", execute: Z0, validate: Q0 });
}
a(ek, "registerCameraPanTween");
const gm = $("tween.executor.tile-tint");
function tk(e) {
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
a(tk, "validate$1");
async function nk(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: s = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return gm.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = He(u), g = sd(s), p = i.fromString(o);
  if (!p.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function v(S) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const T = await fromUuid(S);
    if (!T) return !1;
    const E = T.object;
    if (!E) return !1;
    const k = ((R = (j = T._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", w = i.fromString(k);
    w.valid || gm.warn("Source tint invalid; using white.", { id: S, sourceTint: k });
    const L = w.valid ? w : i.fromString("#ffffff"), A = { t: 0 }, N = `tile-tint-tween:${S}`;
    n.terminateAnimation(N), h && h.addEventListener("abort", () => {
      n.terminateAnimation(N);
    }, { once: !0 });
    const x = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ a((W) => {
      const G = g(L, p, W);
      T.updateSource({ texture: { tint: G } }), E.refresh();
    }, "applyFrame");
    x > 0 && (A.t = x / c, F(A.t));
    const D = await n.animate(
      [{ parent: A, attribute: "t", to: 1 }],
      {
        name: N,
        duration: c,
        easing: m,
        time: x,
        ontick: /* @__PURE__ */ a(() => F(A.t), "ontick")
      }
    );
    if (D !== !1) {
      if (h != null && h.aborted) return !1;
      T.updateSource({ texture: { tint: p.toHTML() } }), E.refresh();
    }
    if (d && D !== !1 && T.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      T.updateSource({ texture: { tint: L.toHTML() } }), await T.update({ "texture.tint": p.toHTML() });
    }
    return D !== !1;
  }
  return a(v, "animateOne"), (await Promise.all(l.map(v))).every(Boolean);
}
a(nk, "execute$1");
function ik() {
  gt({ type: "tile-tint", execute: nk, validate: tk });
}
a(ik, "registerTileTintTween");
function rk(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
a(rk, "validate");
async function ok(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: s, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, p = He(f), v = o * r, b = s * r, S = l - v / 2, T = c - b / 2;
  async function E(w) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(w);
    if (!L) return !1;
    const A = L.object;
    if (!A) return !1;
    const N = L._source.width, x = L._source.height, F = L._source.x, D = L._source.y, j = `tile-scale-tween:${w}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, W = /* @__PURE__ */ a((B) => {
      const ce = N + (v - N) * B, Z = x + (b - x) * B, ue = F + (S - F) * B, ie = D + (T - D) * B;
      L.updateSource({ width: ce, height: Z, x: ue, y: ie }), A.refresh();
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
      L.updateSource({ width: v, height: b, x: S, y: T }), A.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: N, height: x, x: F, y: D }), await L.update({ width: v, height: b, x: S, y: T });
    }
    return q !== !1;
  }
  return a(E, "animateOne"), (await Promise.all(u.map(E))).every(Boolean);
}
a(ok, "execute");
function sk() {
  gt({ type: "tile-scale", execute: ok, validate: rk });
}
a(sk, "registerTileScaleTween");
const ak = $("tween.dispatcher");
async function lk(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = Er(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Bc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: s = !0 } = n, l = Date.now();
  return Rc(sy, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: s, startEpochMS: l });
}
a(lk, "dispatchTween");
function ck(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: s } = e ?? {}, l = Er(t);
  if (!l) {
    ak.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: s ?? !1,
    startEpochMS: o
  });
}
a(ck, "handleTweenSocketMessage");
const js = $("tween"), uk = le("tween", { logger: js });
y0();
T0();
E0();
L0();
X0();
ek();
ik();
sk();
gt({ type: "token-prop", execute: sl, validate: ol });
gt({ type: "drawing-prop", execute: sl, validate: ol });
gt({ type: "sound-prop", execute: sl, validate: ol });
rd(sy, ck);
rd(ay, dk);
rd(Hc, fk);
function dk(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    js.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    ld(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    js.error("Failed to run received tween sequence.", i);
  }
}
a(dk, "handleSequenceSocketMessage");
function fk(e) {
  const { name: t } = e ?? {};
  t && vy(t);
}
a(fk, "handleSequenceCancelMessage");
function mk() {
  return uk.run(() => {
    Hooks.once("ready", () => {
      l0();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: lk,
        types: Bc,
        Timeline: Us,
        ErrorPolicy: se,
        compileSequence: ld,
        cancelTimeline: vy,
        getTimeline: j0
      }, js.info("Tween API registered.", { types: Bc() });
    });
  });
}
a(mk, "registerTweenHooks");
mk();
const hk = $("cinematic.state-allowlist"), gk = {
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
}, pk = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function pm(e) {
  return gk[e] ?? null;
}
a(pm, "getAllowedStateProps");
function xl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : hk.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
a(xl, "filterOverrides");
const ym = $("cinematic.state-controller");
function yk(e, t) {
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
a(yk, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, s] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = xl(s, pk, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = pm(d);
          if (!f) {
            ym.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = xl(s, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = pm(c);
        if (!u) {
          ym.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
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
let bk = 0;
const Bn = $("cinematic.sound");
async function vk(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Bn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const s = t || `__auto_${++bk}`, l = {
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
a(vk, "playLocalSound");
function zc(e) {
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
a(zc, "stopCinematicSound");
function Sk() {
  var e, t;
  for (const [n, i] of Ur)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Bn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Ur.clear();
}
a(Sk, "stopAllCinematicSounds");
const Tk = $("cinematic.tween-compiler"), Ek = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, wk = /* @__PURE__ */ new Set(["easing"]), Ck = /* @__PURE__ */ new Set(["type", "target"]);
function Lk(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
a(Lk, "resolveTweenTargetParams");
function Ey(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return Tk.warn("Tween entry missing type; skipping."), null;
  const o = Lk(i, t);
  if (o === null) return null;
  const s = { ...o }, l = {}, c = Ek[n];
  for (const [u, d] of Object.entries(r))
    Ck.has(u) || (wk.has(u) ? l[u] = d : (c != null && c.has(u), s[u] = d));
  return { type: n, params: s, opts: l };
}
a(Ey, "compileTween");
const On = $("cinematic.timeline-compiler");
function Ik(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: s } = i, l = new n().name(s ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw On.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), Cy(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
a(Ik, "buildTimeline");
function wy(e, t) {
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
        (n = r.parallel) != null && n.branches && wy(r.parallel.branches, t);
      }
}
a(wy, "applyParallelStatesForSkip");
function Cy(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let s = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && s < r) continue;
      kk(l.sound, t);
      continue;
    }
    if (l.stopSound != null) {
      if (r != null && s < r) continue;
      const c = l.stopSound;
      t.step().before(() => {
        zc(c);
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
        wy(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => Cy(d, f, n));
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
      Ak(l, n);
      continue;
    }
    Ok(l, t, n, s, o);
  }
}
a(Cy, "compileCinematicEntries");
function kk(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    vk(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const s = e.id, l = n;
        o.before(() => {
          setTimeout(() => zc(s), l);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      zc(e.id);
    });
  }
}
a(kk, "compileSoundEntry");
function Ak(e, t) {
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
a(Ak, "applySkippedStepState");
function Ok(e, t, n, i, r) {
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
    const c = Ey(l, n);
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
a(Ok, "compileTweenStep");
const Mk = ["tag", "tag-all", "id", "tags-any", "tags-all"], Nk = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function cd(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of Mk)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = Nk.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
a(cd, "parseSelector");
function _k(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
a(_k, "buildSelector");
function Ly(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
a(Ly, "buildTagSelector");
const ud = $("placeable-picker.resolver");
function ll(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
a(ll, "normalizePlaceable");
function Iy() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
a(Iy, "getTaggerAPI");
function Mn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = cd(e);
  switch (i.type) {
    case "special":
      return xk(i.value);
    case "tag":
      return bm(i.value, n);
    case "tag-all":
      return bm(i.value, n);
    case "id":
      return Pk(i.value, n);
    case "tags-any":
      return vm(i.value, n, !0);
    case "tags-all":
      return vm(i.value, n, !1);
    case "uuid":
      return $k(i.value);
    default:
      return null;
  }
}
a(Mn, "resolveSelector");
function xk(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return ud.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
a(xk, "resolveSpecial");
function bm(e, t, n) {
  const i = Iy();
  if (!i)
    return ud.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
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
a(bm, "resolveTag");
function Pk(e, t) {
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
a(Pk, "resolveById");
function vm(e, t, n) {
  const i = Iy();
  if (!i)
    return ud.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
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
a(vm, "resolveMultiTag");
function $k(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = ll(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
a($k, "resolveUUID");
function Fk(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
a(Fk, "mergeStateMapInto");
function Dk(e) {
  const t = {}, n = /* @__PURE__ */ a((i) => Fk(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Kc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Kc(e.timeline, t, n);
  return t;
}
a(Dk, "gatherAllStateMaps");
function Kc(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Kc(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
a(Kc, "gatherStateMapsFromEntries");
function Rk(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && en(e.setup, t), e.landing && en(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && en(i.setup, t), i.landing && en(i.landing, t), i.timeline && Yc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && en(e.setup, t), e.landing && en(e.landing, t), e.timeline && Yc(e.timeline, t);
  return t;
}
a(Rk, "collectTargetSelectors");
function en(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
a(en, "addStateSelectors");
function Yc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          Yc(r, t);
        continue;
      }
      if (i.before && en(i.before, t), i.after && en(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
a(Yc, "collectSelectorsFromEntries");
function Hk(e) {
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
a(Hk, "adaptResolvedCinematicTarget");
function dd(e, {
  collectSelectors: t = Rk,
  resolve: n = Mn,
  logger: i = console,
  moduleId: r = _
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), s = [];
  for (const c of t(e)) {
    const u = Hk(n(c));
    u ? o.set(c, u) : s.push(c);
  }
  return s.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${s.length} unresolved target(s): ${s.join(", ")}`)), { targets: o, unresolved: s };
}
a(dd, "resolveAllTargets");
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
function Jc(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const s = e[o], l = `${t}[${o}]`;
    if (!(s.delay != null || s.await != null || s.emit != null) && !(s.transitionTo != null || s.sound != null || s.stopSound != null)) {
      if ((r = s.parallel) != null && r.branches) {
        for (let c = 0; c < s.parallel.branches.length; c++)
          Jc(s.parallel.branches[c], `${l}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if (_i(s.before, `${l}.before`, i), _i(s.after, `${l}.after`, i), s.tweens)
        for (let c = 0; c < s.tweens.length; c++)
          Bk(s.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
a(Jc, "validateCinematicEntries");
function Bk(e, t, n, i) {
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
      const o = Ey(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
a(Bk, "validateCinematicTween");
function qk(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    Uk(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      _i(r.setup, `${o}.setup`, n), _i(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Jc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    _i(e.setup, "setup", n), _i(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Jc(e.timeline, "timeline", t, n);
  return n;
}
a(qk, "validateCinematicDeep");
function Uk(e, t) {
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
a(Uk, "validateSegmentGraph");
function jk(e, { resolveTargets: t = dd, validate: n = qk } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((s) => ({ path: "targets", level: "warn", message: `Unresolved target: "${s}"` })),
    ...o
  ];
}
a(jk, "collectCinematicValidationIssues");
function Wk(e, { escape: t = Ot } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
a(Wk, "buildCinematicValidationDialogContent");
function Vk({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = jk
} = {}) {
  var s;
  const o = i(e);
  return o.length === 0 ? ((s = n == null ? void 0 : n.info) == null || s.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: Wk(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
a(Vk, "validateCinematicFromEditor");
async function Gk({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Gk, "promptUnsavedChangesAction");
async function zk({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await Gk({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
a(zk, "resolveCinematicEditorClose");
async function Kk({ DialogClass: e = globalThis.Dialog } = {}) {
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
a(Kk, "promptExternalChangesAction");
async function Yk({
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
    const d = await Kk({ DialogClass: r });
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
a(Yk, "saveCinematicFromEditor");
async function Jk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
a(Jk, "playCinematicFromEditor");
async function Xk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((s) => (s = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : s.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
a(Xk, "resetCinematicTrackingFromEditor");
async function Qk({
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
a(Qk, "exportCinematicJsonFromEditor");
const wn = 40, jr = 24, Wr = 50, Sm = 50, Xc = 60, Ws = 10, Pl = 16, Zk = 40, eA = 20, tA = 90, Tm = 70, Em = 8, wm = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], ky = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, nA = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function Cm(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
a(Cm, "soundIdFromPath");
function Lm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
a(Lm, "loadAudioDurationMs");
const Ay = "cinematic-editor__segment-node--playing", Oy = "cinematic-editor__segment-node--gate-waiting";
function fd(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
a(fd, "listSegmentNodes");
function iA(e, t) {
  return fd(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
a(iA, "findSegmentNode");
function Im(e, t) {
  var n;
  for (const i of fd(e))
    i.classList.toggle(Ay, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
a(Im, "markPlayingSegment");
function km(e, t, n) {
  var i;
  (i = iA(e, t)) == null || i.classList.toggle(Oy, n);
}
a(km, "setSegmentGateWaiting");
function rA(e) {
  for (const t of fd(e))
    t.classList.remove(Ay, Oy);
}
a(rA, "clearPlaybackSegmentClasses");
var ot, Qn, un, st, Zn, Eo, dn, zi, wo, kt, Zc, _r;
const nf = class nf {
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
    O(this, wo);
    I(this, st, t), I(this, Zn, n), I(this, Eo, i), I(this, dn, r), I(this, zi, o), I(this, wo, s);
  }
  restoreAfterRender() {
    var i;
    if (!y(this, Qn) || (Im(y(this, st).call(this), y(this, Qn)), ((i = y(this, ot)) == null ? void 0 : i.segmentName) !== y(this, Zn).call(this))) return;
    const t = y(this, dn).call(this) - y(this, ot).startTime;
    y(this, ot).durationMs - t > 0 && M(this, kt, Zc).call(this, y(this, ot).durationMs, y(this, ot).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        I(this, Qn, t.segmentName), t.segmentName !== y(this, Zn).call(this) ? (n = y(this, Eo)) == null || n.call(this, t.segmentName) : Im(y(this, st).call(this), t.segmentName);
        break;
      case "gate-wait":
        km(y(this, st).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        km(y(this, st).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        I(this, ot, { segmentName: t.segmentName, startTime: y(this, dn).call(this), durationMs: t.durationMs }), t.segmentName === y(this, Zn).call(this) && M(this, kt, Zc).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, kt, _r).call(this), I(this, ot, null);
        break;
      case "playback-end":
        M(this, kt, _r).call(this), I(this, ot, null), I(this, Qn, null), rA(y(this, st).call(this));
        break;
    }
  }
  dispose() {
    M(this, kt, _r).call(this);
  }
};
ot = new WeakMap(), Qn = new WeakMap(), un = new WeakMap(), st = new WeakMap(), Zn = new WeakMap(), Eo = new WeakMap(), dn = new WeakMap(), zi = new WeakMap(), wo = new WeakMap(), kt = new WeakSet(), Zc = /* @__PURE__ */ a(function(t, n = null) {
  var u, d;
  M(this, kt, _r).call(this);
  const i = y(this, st).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const s = n ?? y(this, dn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ a(() => {
    const f = y(this, dn).call(this) - s, h = Math.min(f / t, 1), m = Wr + h * (l - Wr);
    r.style.left = `${m}px`, h < 1 && I(this, un, y(this, zi).call(this, c));
  }, "tick");
  I(this, un, y(this, zi).call(this, c));
}, "#startCursorAnimation"), _r = /* @__PURE__ */ a(function() {
  var n, i;
  y(this, un) && (y(this, wo).call(this, y(this, un)), I(this, un, null));
  const t = (i = (n = y(this, st).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), a(nf, "CinematicEditorPlaybackController");
let Qc = nf;
var ei, Co, Lo, Ki;
const rf = class rf {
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
    I(this, Co, t), I(this, Lo, n), I(this, Ki, i);
  }
  bind() {
    var n, i, r, o;
    if (y(this, ei)) return;
    const t = y(this, Co).call(this);
    t != null && t.onPlaybackProgress ? (I(this, ei, t.onPlaybackProgress((s) => {
      var l;
      return (l = y(this, Lo)) == null ? void 0 : l.call(this, s);
    })), (i = (n = y(this, Ki)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = y(this, Ki)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = y(this, ei)) == null || t.call(this), I(this, ei, null);
  }
};
ei = new WeakMap(), Co = new WeakMap(), Lo = new WeakMap(), Ki = new WeakMap(), a(rf, "CinematicPlaybackSubscriptionController");
let eu = rf;
var Yi, Ji, Xi, Io;
const of = class of {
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
    I(this, Ji, t), I(this, Xi, n), I(this, Io, i);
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
    l.bottom + 4 + c > y(this, Io).call(this) ? s.style.top = `${l.top - c - 4}px` : s.style.top = `${l.bottom + 4}px`, I(this, Yi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, s;
    const t = y(this, Ji).call(this), n = y(this, Xi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (s = t == null ? void 0 : t.querySelector) == null ? void 0 : s.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    I(this, Yi, null);
  }
};
Yi = new WeakMap(), Ji = new WeakMap(), Xi = new WeakMap(), Io = new WeakMap(), a(of, "CinematicInsertMenuController");
let tu = of;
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
function Am(e) {
  const t = _n(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
a(Am, "getTimelineIndexFromPath");
function oA(e) {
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
a(oA, "countUniqueTargets");
function sA(e, t) {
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
a(sA, "stepNumberForPath");
function aA(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
a(aA, "buildSetupDetail");
function lA(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
a(lA, "buildLandingDetail");
function cA(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
a(cA, "buildDelayDetail");
function uA(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
a(uA, "buildEmitDetail");
function dA(e) {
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
a(dA, "buildSoundDetail");
function fA(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
a(fA, "buildStopSoundDetail");
function mA(e, t) {
  var s;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var T, E;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, p = u.stopSound != null, v = !f && !h && !m && !g && !p;
      let b, S;
      return f ? (b = `${u.delay}ms`, S = "delay") : h ? (b = "Await", S = ((T = u.await) == null ? void 0 : T.event) ?? "click") : m ? (b = "Emit", S = u.emit || "(unnamed)") : g ? (b = "Sound", S = (u.sound.src || "").split("/").pop() || "(none)") : p ? (b = "Stop Sound", S = u.stopSound || "(no id)") : (b = "Step", S = `${((E = u.tweens) == null ? void 0 : E.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: p, isStep: v, label: b, sub: S };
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
a(mA, "buildParallelDetail");
function hA(e, t, n, i) {
  const r = od(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = wm.find((b) => b.value === h), g = ky[h], p = (g == null ? void 0 : g.form) ?? "prop", v = c.mode ?? "oklch";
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
      typeOptions: wm.map((b) => ({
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
    stepNumber: sA(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: s.length ? `${s.length} target${s.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
a(hA, "buildStepDetail");
function gA(e, { state: t, expandedTweens: n }) {
  const i = _n(e);
  if (!i) return null;
  if (i.type === "setup") return aA(t);
  if (i.type === "landing") return lA(t);
  const r = cl(e, t);
  return r ? r.delay != null ? cA(r) : r.emit != null ? uA(r) : r.sound != null ? dA(r) : r.stopSound != null ? fA(r) : r.parallel != null && i.type === "timeline" ? mA(r) : hA(r, e, n, t) : null;
}
a(gA, "buildDetail");
const md = 5, Om = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function hd(e) {
  var p;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: s = [] } = e;
  if (!s.some(
    (v) => {
      var b;
      return v.await != null && Om.has(((b = v.await) == null ? void 0 : b.event) ?? "click");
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
      if (v.await != null && Om.has(((p = v.await) == null ? void 0 : p.event) ?? "click")) {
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
a(hd, "migrateCinematicV3ToV4");
function gd(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = My(i.timeline));
  return t;
}
a(gd, "migrateCinematicV4ToV5");
function Zo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
a(Zo, "stripTween");
function My(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => My(c)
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
a(My, "migrateTimelineEntriesV5");
function pd() {
  return { timeline: [] };
}
a(pd, "emptyCinematicSegment");
function yd() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: pd()
    }
  };
}
a(yd, "emptyCinematic");
function pA() {
  return {
    version: md,
    cinematics: {
      default: yd()
    }
  };
}
a(pA, "emptyCinematicState");
function yA(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
a(yA, "getInitialSegmentName");
function bA(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = hd(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = gd(o);
    n.version = md;
  }
  return { data: n, loadedHash: i };
}
a(bA, "migrateCinematicFlagData");
function vA({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
a(vA, "isCinematicFlagStale");
function SA(e, t, n, { clone: i }) {
  var r, o, s;
  return (s = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && s[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
a(SA, "switchActiveSegment");
function TA(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const s = r(e), l = s.cinematics[t];
  if (l.segments[n] = pd(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: s,
    activeSegmentName: n
  };
}
a(TA, "addSegmentToCinematic");
function EA(e, t, n, i, { clone: r }) {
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
a(EA, "removeSegmentFromCinematic");
function wA(e, t, n, i, r, { clone: o }) {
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
a(wA, "renameSegmentInCinematic");
function CA(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
a(CA, "switchActiveCinematic");
function LA(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = yd(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
a(LA, "addCinematicToList");
function IA(e, t, n, { clone: i }) {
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
a(IA, "removeCinematicFromList");
function kA(e, t, n, i, r, { clone: o }) {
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
a(kA, "renameCinematicInList");
const Ny = { duration: 1e3, tweens: [] }, AA = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, OA = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function MA(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
a(MA, "insertTimelineEntry");
function NA(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
a(NA, "moveTimelineEntry");
function _A(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
a(_A, "removeTimelineEntry");
function xA(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
a(xA, "updateTimelineEntry");
function PA(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
a(PA, "mutateTimelineEntry");
function $A(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...OA }]
  };
}
a($A, "addTweenToEntry");
function FA(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
a(FA, "updateEntryTween");
function DA(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
a(DA, "removeEntryTween");
function RA(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
a(RA, "setEntryDuration");
function HA(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
a(HA, "addParallelBranch");
function BA(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
a(BA, "removeParallelBranch");
function qA(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Ny, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(qA, "addParallelBranchEntry");
function UA(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((s, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
a(UA, "removeParallelBranchEntry");
function jA(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((s, l) => l !== t ? s : s.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
a(jA, "updateParallelBranchEntry");
function WA(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, s) => {
    if (s !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
a(WA, "moveParallelBranchEntry");
function VA(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
a(VA, "removeUndefinedProperties");
function GA(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
a(GA, "patchActiveCinematic");
function wr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const s = r(e), l = s.cinematics[t].segments[n];
  return Object.assign(l, i), VA(l), { data: s };
}
a(wr, "patchActiveSegment");
function xt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const s = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!s || i < 0 || i >= s.timeline.length) return null;
  const l = PA(s.timeline, i, r, o);
  return wr(e, t, n, { timeline: l }, { clone: o });
}
a(xt, "mutateActiveSegmentTimelineEntry");
function ul(e, t, n) {
  var i, r, o, s;
  return ((s = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : s.timeline) ?? null;
}
a(ul, "getActiveTimeline");
function Cr(e, t, n, i, r, { clone: o }) {
  const s = ul(e, t, n);
  return s ? wr(
    e,
    t,
    n,
    { timeline: MA(s, i, r) },
    { clone: o }
  ) : null;
}
a(Cr, "insertActiveTimelineEntry");
function zA(e, t, n, i = -1, { clone: r }) {
  return Cr(e, t, n, { ...Ny, tweens: [] }, i, { clone: r });
}
a(zA, "addStepEntry");
function KA(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return Cr(e, t, n, { delay: r }, i, { clone: o });
}
a(KA, "addDelayEntry");
function YA(e, t, n, i = -1, r = "", { clone: o }) {
  return Cr(e, t, n, { emit: r }, i, { clone: o });
}
a(YA, "addEmitEntry");
function JA(e, t, n, i = -1, { clone: r }) {
  return Cr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
a(JA, "addParallelEntry");
function XA(e, t, n, i = -1, r = null, { clone: o }) {
  return Cr(e, t, n, { sound: r ?? { ...AA } }, i, { clone: o });
}
a(XA, "addSoundEntry");
function QA(e, t, n, i = -1, r = "", { clone: o }) {
  return Cr(e, t, n, { stopSound: r }, i, { clone: o });
}
a(QA, "addStopSoundEntry");
function ZA(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const s = ul(e, t, n);
  if (!s) return null;
  const l = NA(s, i, r);
  return l === s ? null : wr(e, t, n, { timeline: l }, { clone: o });
}
a(ZA, "moveActiveTimelineEntry");
function eO(e, t, n, i, { clone: r }) {
  const o = ul(e, t, n);
  if (!o) return null;
  const s = _A(o, i);
  return s === o ? null : wr(e, t, n, { timeline: s }, { clone: r });
}
a(eO, "removeActiveTimelineEntry");
function tO(e, t, n, i, r, { clone: o }) {
  const s = ul(e, t, n);
  return s ? wr(
    e,
    t,
    n,
    { timeline: xA(s, i, r, o) },
    { clone: o }
  ) : null;
}
a(tO, "updateActiveTimelineEntry");
function nO(e, t, n, i, r = null, { clone: o }) {
  return xt(e, t, n, i, (s) => $A(s, r), { clone: o });
}
a(nO, "addTweenToActiveEntry");
function iO(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => FA(l, r, o), { clone: s });
}
a(iO, "updateActiveEntryTween");
function rO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => DA(s, r), { clone: o });
}
a(rO, "removeActiveEntryTween");
function oO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => RA(s, r), { clone: o });
}
a(oO, "updateActiveStepDuration");
function sO(e, t, n, i, { clone: r }) {
  return xt(e, t, n, i, HA, { clone: r });
}
a(sO, "addActiveParallelBranch");
function aO(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (s) => BA(s, r), { clone: o });
}
a(aO, "removeActiveParallelBranch");
function lO(e, t, n, i, r, o = null, { clone: s }) {
  return xt(e, t, n, i, (l) => qA(l, r, o), { clone: s });
}
a(lO, "addActiveParallelBranchEntry");
function cO(e, t, n, i, r, o, { clone: s }) {
  return xt(e, t, n, i, (l) => UA(l, r, o), { clone: s });
}
a(cO, "removeActiveParallelBranchEntry");
function uO(e, t, n, i, r, o, s, { clone: l }) {
  return xt(
    e,
    t,
    n,
    i,
    (c) => jA(c, r, o, s, l),
    { clone: l }
  );
}
a(uO, "updateActiveParallelBranchEntry");
function dO(e, t, n, i, r, o, s, { clone: l }) {
  return o === s ? null : xt(
    e,
    t,
    n,
    i,
    (c) => WA(c, r, o, s),
    { clone: l }
  );
}
a(dO, "moveActiveParallelBranchEntry");
const Mm = $("cinematic.state"), fO = md;
var re, pe, Ve, Qi, H, $t, ys, Pn, oe, Be;
const Fi = class Fi {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, H);
    O(this, re);
    O(this, pe);
    O(this, Ve);
    O(this, Qi);
    I(this, re, t ?? Fi.empty()), I(this, pe, i), I(this, Qi, n), I(this, Ve, yA(y(this, re), y(this, pe), r));
  }
  static empty() {
    return pA();
  }
  static emptyCinematic() {
    return yd();
  }
  static emptySegment() {
    return pd();
  }
  static migrateV3toV4(t) {
    return hd(t);
  }
  static migrateV4toV5(t) {
    return gd(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(_, "cinematic"), { data: r, loadedHash: o } = bA(i, { clone: foundry.utils.deepClone });
    return new Fi(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(_, "cinematic");
    return vA({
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
    return y(this, H, $t).trigger;
  }
  get tracking() {
    return y(this, H, $t).tracking;
  }
  get synchronized() {
    return y(this, H, $t).synchronized ?? !1;
  }
  get activeCinematicName() {
    return y(this, pe);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return y(this, H, $t).segments;
  }
  get entry() {
    return y(this, H, $t).entry;
  }
  get activeSegmentName() {
    return y(this, Ve);
  }
  get activeSegment() {
    var t;
    return ((t = y(this, H, $t).segments) == null ? void 0 : t[y(this, Ve)]) ?? null;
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
    const n = CA(y(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addCinematic(t) {
    const n = LA(y(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  removeCinematic(t) {
    const n = IA(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameCinematic(t, n) {
    const i = kA(y(this, re), y(this, pe), y(this, Ve), t, n, { clone: foundry.utils.deepClone });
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
    const n = SA(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  addSegment(t, n = null) {
    const i = TA(y(this, re), y(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, i);
  }
  removeSegment(t) {
    const n = EA(y(this, re), y(this, pe), y(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, Be).call(this, n);
  }
  renameSegment(t, n) {
    const i = wA(y(this, re), y(this, pe), y(this, Ve), t, n, { clone: foundry.utils.deepClone });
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
    return Object.keys(y(this, H, $t).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, zA, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, KA, t, n);
  }
  addAwait(t = -1, n = null) {
    return Mm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, YA, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, JA, t);
  }
  addTransitionTo(t = -1, n = null) {
    return Mm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, XA, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, QA, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, ZA, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, eO, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, tO, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, nO, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, iO, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, rO, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, oO, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, sO, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, aO, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, lO, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, cO, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, uO, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, dO, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(y(this, re)), version: fO };
    await t.setFlag(_, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(y(this, H, $t));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(y(this, re));
  }
};
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Qi = new WeakMap(), H = new WeakSet(), $t = /* @__PURE__ */ a(function() {
  return y(this, re).cinematics[y(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
ys = /* @__PURE__ */ a(function(t) {
  const n = GA(y(this, re), y(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, Be).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
Pn = /* @__PURE__ */ a(function(t) {
  const n = wr(y(this, re), y(this, pe), y(this, Ve), t, { clone: foundry.utils.deepClone });
  return M(this, H, Be).call(this, n);
}, "#cloneActiveSegment"), oe = /* @__PURE__ */ a(function(t, ...n) {
  return M(this, H, Be).call(this, t(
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
function mO({ state: e, mutate: t }) {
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
a(mO, "showImportDialog");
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
function Nm(e, { selectedPath: t, state: n, mutate: i }) {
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
a(Nm, "showEditStepStateDialog");
function hO({ selectedPath: e, state: t, mutate: n }) {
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
a(hO, "showEditParallelJsonDialog");
function gO({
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
  validate: T,
  undo: E,
  redo: k,
  importJSON: w = /* @__PURE__ */ a(() => mO({ state: e(), mutate: o }), "importJSON")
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
    addSegment: /* @__PURE__ */ a((L) => o((A) => A.addSegment(L, A.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ a((L) => o((A) => A.removeSegment(L)), "removeSegment"),
    renameSegment: /* @__PURE__ */ a((L, A) => o((N) => N.renameSegment(L, A)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ a((L) => o((A) => A.setSegmentGate(L)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ a((L) => o((A) => A.setSegmentNext(L)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: _n,
    getEntryAtPath: /* @__PURE__ */ a((L) => cl(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: p,
    play: v,
    resetTracking: b,
    exportJSON: S,
    validate: T,
    importJSON: w,
    undo: E,
    redo: k
  };
}
a(gO, "createCinematicEditorEventContext");
var ti, ko, Ao, Vt, Ra, _y;
const sf = class sf {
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
    y(this, Vt) || !((t = y(this, ti)) != null && t.addEventListener) || (I(this, Vt, (n) => M(this, Ra, _y).call(this, n)), y(this, ti).addEventListener("keydown", y(this, Vt)));
  }
  dispose() {
    var t, n;
    y(this, Vt) && ((n = (t = y(this, ti)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", y(this, Vt)), I(this, Vt, null));
  }
};
ti = new WeakMap(), ko = new WeakMap(), Ao = new WeakMap(), Vt = new WeakMap(), Ra = new WeakSet(), _y = /* @__PURE__ */ a(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = y(this, ko)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = y(this, Ao)) == null || i.call(this)));
}, "#handleKeydown"), a(sf, "EditorKeyboardShortcutController");
let nu = sf;
function pO(e, { entryPath: t, tweenIndex: n, patch: i }) {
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
a(pO, "applyTweenChangeToState");
var Se, Pe, Oo;
const af = class af {
  constructor(t = 50) {
    O(this, Se, []);
    O(this, Pe, -1);
    O(this, Oo);
    I(this, Oo, t);
  }
  get canUndo() {
    return y(this, Pe) >= 0;
  }
  get canRedo() {
    return y(this, Pe) < y(this, Se).length - 2;
  }
  reset() {
    I(this, Se, []), I(this, Pe, -1);
  }
  record(t) {
    I(this, Se, y(this, Se).slice(0, y(this, Pe) + 1)), y(this, Se).push(t), y(this, Se).length > y(this, Oo) && y(this, Se).shift(), I(this, Pe, y(this, Se).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    y(this, Pe) === y(this, Se).length - 1 && y(this, Se).push(t);
    const n = y(this, Se)[y(this, Pe)];
    return vl(this, Pe)._--, n;
  }
  redo() {
    return this.canRedo ? (vl(this, Pe)._++, y(this, Se)[y(this, Pe) + 1]) : null;
  }
};
Se = new WeakMap(), Pe = new WeakMap(), Oo = new WeakMap(), a(af, "EditorHistoryStack");
let iu = af;
var at, fn, Mo, No, _o, xo;
const lf = class lf {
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
    return y(this, at) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (I(this, at, {
      ...y(this, at) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = y(this, at)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), I(this, fn, y(this, No).call(this, () => {
      I(this, fn, null), this.flush();
    }, y(this, Mo))));
  }
  flush() {
    var n;
    if (!y(this, at)) return null;
    const t = y(this, at);
    return I(this, at, null), (n = y(this, xo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    y(this, fn) !== null && (y(this, _o).call(this, y(this, fn)), I(this, fn, null));
  }
  dispose() {
    this.cancelTimer(), I(this, at, null);
  }
};
at = new WeakMap(), fn = new WeakMap(), Mo = new WeakMap(), No = new WeakMap(), _o = new WeakMap(), xo = new WeakMap(), a(lf, "EditorTweenChangeBuffer");
let ru = lf;
function xy(e) {
  return Math.max(500, e.duration ?? 500);
}
a(xy, "computeStepDuration");
function yO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const s of r)
      o += Py(s);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
a(yO, "computeParallelDuration");
function Py(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? yO(e) : xy(e);
}
a(Py, "computeTimelineEntryDuration");
function bd(e = []) {
  return e.reduce((t, n) => t + Py(n), 0);
}
a(bd, "computeTotalDuration");
function bO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
a(bO, "formatDuration");
function vO(e, t) {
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
  let u = Em;
  for (const b of s) {
    const S = n[b], T = bd(S.timeline ?? []), E = bO(T), k = b === i, w = b === t, L = !o.has(b), A = tA;
    c.push({
      name: b,
      durationMs: T,
      durationLabel: E,
      isEntry: k,
      isActive: w,
      isOrphan: L,
      leftPx: u,
      widthPx: A,
      hasGate: !!S.gate,
      gateEvent: ((m = S.gate) == null ? void 0 : m.event) ?? null
    }), u += A + Tm;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of s) {
    const S = n[b];
    if (!S.next) continue;
    const T = typeof S.next == "string" ? S.next : (g = S.next) == null ? void 0 : g.segment;
    if (!T) continue;
    const E = f.get(b), k = f.get(T);
    if (!E || !k) continue;
    const w = n[T], L = ((p = w == null ? void 0 : w.gate) == null ? void 0 : p.event) ?? null, A = typeof S.next == "object" && ((v = S.next) == null ? void 0 : v.scene);
    d.push({
      fromName: b,
      toName: T,
      gateLabel: L,
      isCrossScene: A,
      fromRightPx: E.leftPx + E.widthPx,
      toLeftPx: k.leftPx
    });
  }
  const h = u - Tm + Em;
  return { nodes: c, edges: d, totalWidthPx: h };
}
a(vO, "computeSegmentGraph");
function SO(e) {
  return { stepDuration: xy(e), detachOverflow: 0 };
}
a(SO, "computeStepDurations");
function TO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
a(TO, "computeSwimlaneScale");
function EO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
a(EO, "deriveStepLabel");
function $y({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(eA, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
a($y, "createDelayBlock");
function Fy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Ws, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Ws / 2 }
  };
}
a(Fy, "createEmitBlock");
function Dy({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Ws, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
a(Dy, "createStopSoundBlock");
function Gs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const s = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? Ws : l > 0 ? Math.max(Xc, l * n) : Xc, u = (e.sound.loop ?? !1) && l <= 0 && !o;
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
function Ry({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = SO(e), s = Math.max(Zk, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: s, label: EO(e), entryPath: i, selected: r },
    widthPx: s
  };
}
a(Ry, "createStepBlock");
function wO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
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
a(wO, "createAwaitBlock");
function CO(e, t, n, i, r) {
  const o = [], s = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = $y({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: p } = wO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += p;
    } else if (d.emit != null) {
      const { block: m, signal: g } = Fy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), s.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Gs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Gs({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(Dy({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = Ry({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: s, awaits: l };
}
a(CO, "computeBranchLane");
function LO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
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
a(LO, "packFireAndForgetSound");
function IO(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = _m(n.laneIndex) + wn / 2, s = i.centerPx, l = _m(i.laneIndex) + wn / 2, c = l - o, u = (r + s) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${s} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
a(IO, "computeSignalArcs");
function kO(e, t) {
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
a(kO, "computeTimeMarkers");
function AO(e) {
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
a(AO, "computeInsertionPoints");
function OO({ fafLanes: e, fafLaneStartIndex: t }) {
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
a(OO, "computeFireAndForgetConnectors");
function _m(e) {
  return jr + e * wn;
}
a(_m, "laneIndexToY");
function MO(e, { selectedPath: t, windowWidth: n }) {
  const i = bd(e), r = n - 70 - 100, o = TO(i, r), s = [], l = [], c = { emits: [], awaits: [] }, u = [];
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
    const g = NO({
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
    widthPx: Sm,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Sm;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: s,
    subLanes: f,
    signalArcs: IO(c),
    fafConnectors: OO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: kO(i, o),
    insertionPoints: AO(s),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: jr + (1 + f.length) * wn,
    totalDurationMs: i
  };
}
a(MO, "computeLanes");
function NO({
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
    const { block: h, widthPx: m } = $y({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = Fy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return s.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return _O({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: Dy({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return xO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: s
    });
  const { block: d, widthPx: f } = Ry({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
a(NO, "layoutTimelineEntry");
function _O({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return LO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Gs({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
a(_O, "layoutSoundEntry");
function xO({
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
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: p, emits: v, awaits: b } = CO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, p);
    const S = s.length * 10 + h + 1;
    for (const T of v) l.emits.push({ ...T, laneIndex: S });
    for (const T of b) l.awaits.push({ ...T, laneIndex: S });
  }
  const f = Math.max(Xc, d);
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
a(xO, "layoutParallelEntry");
function PO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: s = !1,
  windowWidth: l = 1100
}) {
  const c = vO(t, t.activeSegmentName), u = MO(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? gA(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, p = t.activeSegment, v = (p == null ? void 0 : p.gate) ?? null, b = (p == null ? void 0 : p.next) ?? null, S = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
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
    activeSegmentSetupCount: Object.keys((p == null ? void 0 : p.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((p == null ? void 0 : p.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: nA.map((T) => ({
      ...T,
      selected: T.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: oA(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
a(PO, "buildCinematicEditorContext");
var xh, mn, Cn, bs, Hy;
const Ze = class Ze extends Re(De) {
  constructor(n = {}) {
    super(n);
    O(this, Cn);
    O(this, mn, null);
    I(this, mn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, s;
    const n = y(this, Cn, bs), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = y(this, mn)) == null ? void 0 : r.id)) ?? [];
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
    super._onRender(n, i), M(this, Cn, Hy).call(this);
  }
};
mn = new WeakMap(), Cn = new WeakSet(), bs = /* @__PURE__ */ a(function() {
  var n, i;
  return (i = (n = game.modules.get(_)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Hy = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const s = o.dataset.userId;
      if (!s) return;
      const l = y(this, Cn, bs);
      l != null && l.resetForUser && (await l.resetForUser((c = y(this, mn)) == null ? void 0 : c.id, s), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var s;
    const o = y(this, Cn, bs);
    o != null && o.resetForAll && (await o.resetForAll((s = y(this, mn)) == null ? void 0 : s.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), a(Ze, "CinematicTrackingApplication"), U(Ze, "APP_ID", `${_}-cinematic-tracking`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((xh = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : xh.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
let ou = Ze;
function $O(e, t) {
  var n, i, r, o, s, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (s = e.querySelector("[data-action='undo']")) == null || s.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new ou({ scene: t.scene }).render(!0);
  });
}
a($O, "bindToolbarEvents");
function FO(e, t) {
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
a(FO, "bindCinematicSelectorEvents");
function DO(e, t) {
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
        const l = Am(n), c = Am(s);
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
a(DO, "bindSwimlaneEvents");
function RO(e, t) {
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
    Vs("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Vs("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    Nm("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    Nm("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
a(RO, "bindDetailPanelEvents");
function xm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
a(xm, "createPlaceablePickerState");
function HO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Ly(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
a(HO, "addTagSelectorToPickerState");
function BO(e, t) {
  const n = qy(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
a(BO, "addIdSelectorToPickerState");
function qO(e, t) {
  const n = qy(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
a(qO, "toggleIdSelectorInPickerState");
function UO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
a(UO, "removePickerSelectionAt");
function By(e, t = Mn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = cd(i);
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
a(By, "getPickerSelectedIds");
function jO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = Mn
}) {
  const i = By(e.selections, n), r = t.map((o, s) => {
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
a(jO, "createPlaceablePickerViewModel");
function WO({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
a(WO, "getTagPreviewMessage");
function qy(e) {
  return e ? `id:${e}` : "";
}
a(qy, "buildIdSelector");
function VO({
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
    GO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (p) => {
    p.key === "Enter" && (p.preventDefault(), Pm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    Pm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = p.dataset.docId;
      v && qO(t, v) && n();
    }), p.addEventListener("mouseenter", () => {
      const v = p.dataset.docId;
      v && s.hoverByDocumentId(v);
    }), p.addEventListener("mouseleave", () => {
      s.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((p) => {
    p.addEventListener("click", () => {
      const v = Number(p.dataset.selectionIndex);
      UO(t, v) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
a(VO, "bindPlaceablePickerEvents");
function Pm({ root: e, state: t, render: n }) {
  var s;
  const i = e.querySelector("[data-role='tag-input']"), r = (s = i == null ? void 0 : i.value) == null ? void 0 : s.trim(), o = HO(t, r);
  i && (i.value = ""), o && n();
}
a(Pm, "addTagSelector");
function GO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = WO({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
a(GO, "updateTagPreview");
const zO = {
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
function KO(e = {}, t = zO) {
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
a(KO, "resolveHighlightStyle");
function YO(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = KO(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, s = JO(e, r, i);
  e.addChild(s), o.border = s;
  const l = QO(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = XO(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
a(YO, "createHighlightEntry");
function Uy(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && ($m(e.border), e.border = null), e.sprite && ($m(e.sprite), e.sprite = null));
}
a(Uy, "destroyHighlightEntry");
function JO(e, t, n) {
  var s, l;
  const i = ((s = e.document) == null ? void 0 : s.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
a(JO, "createBorderGraphic");
function XO(e, t) {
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
a(XO, "createPulseData");
function QO(e, t, n) {
  var o, s;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((s = n == null ? void 0 : n.Sprite) != null && s.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
a(QO, "createTintSprite");
function $m(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
a($m, "removeAndDestroy");
const Vr = /* @__PURE__ */ new WeakMap(), zs = /* @__PURE__ */ new Set();
function Ks(e, t = {}) {
  if (!e) return !1;
  cr(e);
  const n = YO(e, t);
  return n ? (Vr.set(e, n), zs.add(n), !0) : !1;
}
a(Ks, "addHighlight");
function cr(e) {
  if (!e) return;
  const t = Vr.get(e);
  t && (Uy(t), zs.delete(t), Vr.delete(e));
}
a(cr, "removeHighlight");
function jy(e) {
  return Vr.has(e);
}
a(jy, "hasHighlight");
function Wy() {
  for (const e of zs)
    Uy(e), Vr.delete(e.placeable);
  zs.clear();
}
a(Wy, "clearAllHighlights");
function ZO({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = Mn
}) {
  let i = null;
  const r = /* @__PURE__ */ a(() => {
    var d;
    const c = By(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, p = jy(f);
      m && !g && !p ? Ks(f, { mode: "selected" }) : !m && p && !g && cr(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ a((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, Ks(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ a(() => {
      i && (cr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ a(() => {
      i = null, Wy();
    }, "clearAll")
  };
}
a(ZO, "createPlaceablePickerHighlightController");
let Fm = null, Ci = null;
async function eM() {
  return Fm ?? (Fm = Promise.resolve().then(() => iS).then((e) => (Ci = e, e))), Fm;
}
a(eM, "loadPickModeApi");
function es() {
  var e;
  (e = Ci == null ? void 0 : Ci.cancelPickMode) == null || e.call(Ci);
}
a(es, "cancelLoadedPickMode");
var Ph, Tt, Ie, Po, $o, $e, Gt, _t, Vy, Gy, zy, Ky;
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
    O(this, Tt, xm());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, Po, null);
    /** @type {(() => void) | null} */
    O(this, $o, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, $e, null);
    O(this, Gt, null);
    I(this, Tt, xm(n)), I(this, Po, n.onApply ?? null), I(this, $o, n.onCancel ?? null), I(this, Gt, ZO({
      getSelections: /* @__PURE__ */ a(() => y(this, Tt).selections, "getSelections"),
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
      ...jO({
        state: y(this, Tt),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: Mn
      }),
      pickModeActive: y(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), VO({
      root: this.element,
      state: y(this, Tt),
      render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ a(() => M(this, _t, Vy).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ a(() => M(this, _t, zy).call(this), "apply"),
      cancel: /* @__PURE__ */ a(() => M(this, _t, Ky).call(this), "cancel"),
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
    return y(this, Ie) && (es(), I(this, Ie, !1)), y(this, Gt).clearAll(), y(this, $e) && (y(this, $e).call(this, null), I(this, $e, null)), super._onClose(n);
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
Tt = new WeakMap(), Ie = new WeakMap(), Po = new WeakMap(), $o = new WeakMap(), $e = new WeakMap(), Gt = new WeakMap(), _t = new WeakSet(), Vy = /* @__PURE__ */ a(async function() {
  if (y(this, Ie)) {
    es(), I(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await eM();
  I(this, Ie, !0), n({
    placeableType: y(this, Tt).placeableType,
    onPick: /* @__PURE__ */ a((i) => {
      M(this, _t, Gy).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ a(() => {
      I(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), Gy = /* @__PURE__ */ a(function(n) {
  BO(y(this, Tt), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
zy = /* @__PURE__ */ a(function() {
  var i;
  y(this, Ie) && (es(), I(this, Ie, !1)), y(this, Gt).clearAll();
  const n = [...y(this, Tt).selections];
  (i = y(this, Po)) == null || i.call(this, n), y(this, $e) && (y(this, $e).call(this, n), I(this, $e, null)), this.close({ force: !0 });
}, "#doApply"), Ky = /* @__PURE__ */ a(function() {
  var n;
  y(this, Ie) && (es(), I(this, Ie, !1)), y(this, Gt).clearAll(), (n = y(this, $o)) == null || n.call(this), y(this, $e) && (y(this, $e).call(this, null), I(this, $e, null)), this.close({ force: !0 });
}, "#doCancel"), a(qe, "PlaceablePickerApplication"), U(qe, "APP_ID", `${_}-placeable-picker`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ph = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : Ph.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
function tM(e, t) {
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
          const c = ky[l], u = { type: l };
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
a(tM, "bindTweenFieldEvents");
function nM(e, t) {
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
    b.id || (b.id = Cm(v));
    const S = await Lm(v);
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
        b.id || (b.id = Cm(v));
        const S = await Lm(v);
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
a(nM, "bindSoundFieldEvents");
function iM(e, t) {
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
    hO({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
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
a(iM, "bindSpecialEntryEvents");
function rM(e, t) {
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
a(rM, "bindSegmentGraphEvents");
function oM(e, t) {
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
    const { enterPickMode: d } = await Promise.resolve().then(() => iS);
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
    Vs("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Vs("landing", { state: t.state, mutate: t.mutate });
  });
}
a(oM, "bindSegmentDetailEvents");
function sM(e, t) {
  e instanceof HTMLElement && ($O(e, t), FO(e, t), rM(e, t), DO(e, t), RO(e, t), tM(e, t), nM(e, t), iM(e, t), oM(e, t));
}
a(sM, "bindCinematicEditorEvents");
const aM = Object.freeze([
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
]), lM = Object.freeze(
  aM.map((e) => `modules/${_}/templates/cinematic-editor/${e}.html`)
);
let Dm = null;
async function cM(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (Dm ?? (Dm = t(lM)), await Dm);
}
a(cM, "ensureCinematicEditorPartialsLoaded");
const uM = $("cinematic.editor");
var $h, Et, J, lt, hn, wt, zt, ye, Zi, ni, ii, er, z, Yy, Jy, Xy, Qy, au, lu, Zy, cu, eb, tb, nb, ib, rb;
const et = class et extends Re(De) {
  constructor(n = {}) {
    super(n);
    O(this, z);
    O(this, Et, null);
    O(this, J, null);
    O(this, lt, null);
    O(this, hn, /* @__PURE__ */ new Set());
    O(this, wt, !1);
    O(this, zt, new iu(50));
    O(this, ye, new ru({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ a((n) => {
        const i = pO(y(this, J), n);
        i.applied && (I(this, J, i.state), I(this, wt, !0));
      }, "onFlush")
    }));
    O(this, Zi, null);
    O(this, ni, null);
    O(this, ii, null);
    O(this, er, null);
    I(this, Et, n.scene ?? canvas.scene ?? null), I(this, J, mi.fromScene(y(this, Et))), I(this, Zi, new nu({
      target: document,
      onUndo: /* @__PURE__ */ a(() => M(this, z, au).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ a(() => M(this, z, lu).call(this), "onRedo")
    })), I(this, ni, new tu({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot")
    })), I(this, ii, new Qc({
      getRoot: /* @__PURE__ */ a(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ a(() => y(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ a((i) => {
        I(this, J, y(this, J).switchSegment(i)), I(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), I(this, er, new eu({
      getApi: /* @__PURE__ */ a(() => {
        var i, r;
        return (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ a((i) => M(this, z, rb).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await cM(), PO({
      scene: y(this, Et),
      state: y(this, J),
      selectedPath: y(this, lt),
      expandedTweens: y(this, hn),
      dirty: y(this, wt),
      canUndo: y(this, z, Xy),
      canRedo: y(this, z, Qy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), sM(this.element, M(this, z, Yy).call(this)), y(this, er).bind(), y(this, ii).restoreAfterRender(), y(this, Zi).bind();
  }
  async close(n = {}) {
    if ((await zk({
      dirty: y(this, wt),
      force: n.force,
      flushPending: /* @__PURE__ */ a(() => {
        y(this, ye).hasPending && y(this, ye).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ a(() => M(this, z, cu).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return y(this, ye).dispose(), y(this, Zi).dispose(), y(this, er).dispose(), y(this, ii).dispose(), super._onClose(n);
  }
};
Et = new WeakMap(), J = new WeakMap(), lt = new WeakMap(), hn = new WeakMap(), wt = new WeakMap(), zt = new WeakMap(), ye = new WeakMap(), Zi = new WeakMap(), ni = new WeakMap(), ii = new WeakMap(), er = new WeakMap(), z = new WeakSet(), Yy = /* @__PURE__ */ a(function() {
  return gO({
    getState: /* @__PURE__ */ a(() => y(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ a(() => y(this, lt), "getSelectedPath"),
    getScene: /* @__PURE__ */ a(() => y(this, Et), "getScene"),
    getExpandedTweens: /* @__PURE__ */ a(() => y(this, hn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ a(() => y(this, ni).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ a((n) => M(this, z, Jy).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ a((n) => {
      I(this, lt, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ a(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ a((n) => {
      y(this, ye).hasPending && y(this, ye).flush(), I(this, J, y(this, J).switchCinematic(n)), I(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ a((n) => {
      y(this, ye).hasPending && y(this, ye).flush(), I(this, J, y(this, J).switchSegment(n)), I(this, lt, null), y(this, hn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ a((n, i) => M(this, z, Zy).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ a(() => {
      y(this, ye).hasPending && y(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ a(() => {
      y(this, ye).cancelTimer(), y(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ a((n, i, r) => y(this, ni).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ a(() => y(this, ni).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ a(() => M(this, z, cu).call(this), "save"),
    play: /* @__PURE__ */ a(() => M(this, z, eb).call(this), "play"),
    resetTracking: /* @__PURE__ */ a(() => M(this, z, tb).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ a(() => M(this, z, nb).call(this), "exportJSON"),
    validate: /* @__PURE__ */ a(() => M(this, z, ib).call(this), "validate"),
    undo: /* @__PURE__ */ a(() => M(this, z, au).call(this), "undo"),
    redo: /* @__PURE__ */ a(() => M(this, z, lu).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
Jy = /* @__PURE__ */ a(function(n) {
  y(this, zt).record(y(this, J)), I(this, J, n(y(this, J))), I(this, wt, !0), this.render({ force: !0 });
}, "#mutate"), Xy = /* @__PURE__ */ a(function() {
  return y(this, zt).canUndo;
}, "#canUndo"), Qy = /* @__PURE__ */ a(function() {
  return y(this, zt).canRedo;
}, "#canRedo"), au = /* @__PURE__ */ a(function() {
  const n = y(this, zt).undo(y(this, J));
  n && (I(this, J, n), I(this, wt, !0), this.render({ force: !0 }));
}, "#undo"), lu = /* @__PURE__ */ a(function() {
  const n = y(this, zt).redo();
  n && (I(this, J, n), I(this, wt, !0), this.render({ force: !0 }));
}, "#redo"), Zy = /* @__PURE__ */ a(function(n, i) {
  y(this, lt) != null && y(this, ye).queue({ entryPath: y(this, lt), tweenIndex: n, patch: i });
}, "#queueTweenChange"), cu = /* @__PURE__ */ a(async function() {
  var i, r;
  const n = await Yk({
    scene: y(this, Et),
    state: y(this, J),
    loadState: /* @__PURE__ */ a((o, s) => mi.fromScene(o, s), "loadState"),
    flushPending: /* @__PURE__ */ a(() => {
      y(this, ye).hasPending && y(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (I(this, J, n.state), I(this, wt, n.dirty), n.resetHistory && y(this, zt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), eb = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await Jk({
    sceneId: (n = y(this, Et)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), tb = /* @__PURE__ */ a(async function() {
  var n, i, r;
  await Xk({
    sceneId: (n = y(this, Et)) == null ? void 0 : n.id,
    cinematicName: y(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), nb = /* @__PURE__ */ a(async function() {
  await Qk({
    data: y(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), ib = /* @__PURE__ */ a(function() {
  Vk({
    data: y(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
rb = /* @__PURE__ */ a(function(n) {
  uM.debug("Playback event.", { type: n.type, event: n }), y(this, ii).handleEvent(n);
}, "#onPlaybackEvent"), a(et, "CinematicEditorApplication"), U(et, "APP_ID", `${_}-cinematic-editor`), U(et, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(et, et, "DEFAULT_OPTIONS"),
  {
    id: et.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...(($h = te(et, et, "DEFAULT_OPTIONS")) == null ? void 0 : $h.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
let su = et;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
a(Q, "getAnimationTarget");
const ob = /* @__PURE__ */ new Map();
function ne(e, t) {
  ob.set(e, t);
}
a(ne, "registerBehaviour");
function vd(e) {
  return ob.get(e);
}
a(vd, "getBehaviour");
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
  var S, T, E, k, w, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, s = He(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((S = i.pivot) == null ? void 0 : S.x) || ((T = i.pivot) == null ? void 0 : T.y)), m = h ? (((k = (E = e.document) == null ? void 0 : E.shape) == null ? void 0 : k.width) ?? 0) / 2 : 0, g = h ? (((L = (w = e.document) == null ? void 0 : w.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, p = (n == null ? void 0 : n.x) ?? i.position.x, v = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(A) {
      if (b >= o) return;
      b += A;
      const N = Math.min(b / o, 1), x = s(N), F = l + (u - l) * x, D = c + (d - c) * x;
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
const dM = $("cinematic.sprite-visual-behaviours");
function fM(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const s = /* @__PURE__ */ a((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = s(c, l, e + 1 / 3), r = s(c, l, e), o = s(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
a(fM, "hslToInt");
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
      l = (l + c * i) % 1, n.tint = fM(l, r, o);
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
    return dM.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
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
      const T = 16, E = c / T, k = b(v);
      h.moveTo(k.x, k.y);
      for (let w = 1; w <= T; w++) {
        const L = b(v + w * E);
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
    update(T) {
      if (S = (S + T * s) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / p, n.scale.y / v), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), S < d) {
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
  const m = n.scale.x, g = n.scale.y, p = n.angle, v = [];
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
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - p, v.length < s && v.push(b());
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
  const p = n.scale.x, v = n.scale.y, b = n.angle, S = [];
  let T = 0, E = 0;
  return {
    update(k) {
      T += k, m.visible = n.visible !== !1, m.scale.set(n.scale.x / p, n.scale.y / v), m.angle = n.angle - b, T >= E && S.length < l && (S.push({ radius: 0, alpha: f }), E = T + c);
      for (let A = S.length - 1; A >= 0; A--) {
        const N = S[A];
        N.radius += u * k, N.alpha = f * (1 - N.radius / s), N.radius >= s && S.splice(A, 1);
      }
      g.clear();
      const w = r / 2, L = o / 2;
      for (const A of S)
        g.lineStyle(h, d, A.alpha * (n.alpha ?? 1)), g.drawCircle(w, L, A.radius);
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
      T += E, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / p), m.angle = n.angle - v, m.clear();
      for (const k of b) {
        const w = S(k.phase + T * c * k.speedMul);
        m.beginFill(k.color, 1), m.drawCircle(w.x, w.y, f), m.endFill();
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
  for (let E = 0; E < s; E++) {
    const k = Math.floor(Math.random() * 4);
    let w, L, A;
    switch (k) {
      case 0:
        w = Math.random() * r, L = 0, A = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        w = r, L = Math.random() * o, A = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        w = Math.random() * r, L = o, A = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        w = 0, L = Math.random() * o, A = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: w, sy: L, angle: A, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let S = !1, T = 0;
  return {
    update(E) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / p), f.angle = n.angle - v, S)
        T += E * 0.03;
      else {
        S = !0;
        for (const w of b)
          w.grown || (w.currentLength += (w.targetLength - w.currentLength) * d * E, w.currentLength >= w.targetLength * 0.99 ? (w.currentLength = w.targetLength, w.grown = !0) : S = !1);
      }
      const k = S ? u * (0.7 + 0.3 * Math.sin(T)) : u;
      h.clear(), h.lineStyle(1.5, c, k * (n.alpha ?? 1));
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", s = t.period ?? 3e3, l = He(t.easing ?? "easeInOutCosine"), c = sd(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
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
function mM(e) {
  return e ? {
    always: ts(e.always, kr.always),
    idle: ts(e.idle, kr.idle),
    hover: ts(e.hover, kr.hover),
    dim: ts(e.dim, kr.dim)
  } : { ...kr };
}
a(mM, "normalizeConfig");
function sb(e) {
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
a(sb, "captureAnimationTargetState");
function hM(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
a(hM, "restoreAnimationTargetState");
function gM(e) {
  return 1 - (1 - e) ** 3;
}
a(gM, "easeOutCubic");
function pM(e, t, n) {
  if (!e || !t) return;
  const i = gM(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
a(pM, "blendAnimationTargetState");
function yM(e) {
  const t = Q(e);
  return {
    blendFrom: sb(t),
    blendElapsed: 0
  };
}
a(yM, "captureTileAnimationBlendStart");
function bM({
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
  return c ? (vM({ placeable: e, mesh: c, blendFrom: t, blendElapsed: s, dt: i, t: l, logger: o }), pM(c, t, l), SM({ mesh: c, blendElapsed: s, dt: i, logger: o }), { blendFrom: t, blendElapsed: s }) : { blendFrom: t, blendElapsed: s };
}
a(bM, "applyTileAnimationBlendFrame");
function vM({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: s }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = s.log) == null || f.call(
    s,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
a(vM, "logBlendFrame");
function SM({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
a(SM, "logBlendResult");
function uu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
a(uu, "resolveAnimationStateEntries");
function ur(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
a(ur, "getBehaviourEntryName");
function ab(e) {
  return typeof e == "string" ? void 0 : e;
}
a(ab, "getBehaviourEntryOptions");
function Rm({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = vd,
  logger: o = console
}) {
  var l;
  const s = [];
  for (const c of e ?? []) {
    const u = ur(c), d = ab(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    s.push(f(t, d, n));
  }
  return s;
}
a(Rm, "createBehaviourInstances");
function TM(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = ur(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
a(TM, "mapBehaviourInstancesByName");
function EM(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = ur(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
a(EM, "collectReusableBehaviourNames");
function wM({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: s,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = vd
}) {
  var b, S, T;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = uu(t, n), m = uu(t, i), g = TM(h, r), p = EM(m, g);
  IM({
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
    `  reused: [${[...p].join(", ")}]  detaching: [${[...g.keys()].filter((E) => !p.has(E)).join(", ")}]`
  ), s(), CM({ oldByName: g, reusable: p, mesh: f, logger: c }), l(), f && ((T = c.log) == null || T.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const v = LM({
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
a(wM, "transitionTileAnimationState");
function CM({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, s] of e)
    t.has(o) || (s.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
a(CM, "detachStaleBehaviours");
function LM({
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
    const g = ab(h), p = l(m);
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
a(LM, "buildNextActiveBehaviours");
function IM({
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
a(IM, "logTransitionStart");
const kM = $("cinematic.tile-animator");
var Te, ri, Ge, Ct, gn, pn, Kt, Lt, tr, ae, lb, vs, cb, ub, db, fb, mb, hb;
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
    O(this, Ct, []);
    O(this, gn, []);
    O(this, pn, null);
    O(this, Kt, null);
    O(this, Lt, null);
    O(this, tr, 0);
    I(this, Te, t), I(this, ri, mM(n));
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
    I(this, Ge, t), I(this, pn, (n) => {
      if (y(this, Te).destroyed || !y(this, Te).transform) {
        this.detach();
        return;
      }
      if (!y(this, Kt)) {
        if (M(this, ae, lb).call(this), !y(this, Kt)) return;
        M(this, ae, mb).call(this), M(this, ae, db).call(this, y(this, Ge));
        return;
      }
      y(this, Lt) && M(this, ae, vs).call(this);
      for (const i of y(this, gn)) i.update(n);
      for (const i of y(this, Ct)) i.update(n);
      M(this, ae, ub).call(this, n);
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
      I(this, Ge, t);
      return;
    }
    const n = wM({
      placeable: y(this, Te),
      config: y(this, ri),
      currentState: y(this, Ge),
      nextState: t,
      activeBehaviours: y(this, Ct),
      canonicalState: y(this, Kt),
      captureBlendStart: /* @__PURE__ */ a(() => M(this, ae, cb).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ a(() => M(this, ae, vs).call(this), "restoreCanonical")
    });
    if (y(this, Lt)) {
      const i = y(this, Lt);
      kM.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    I(this, Ge, n.currentState), I(this, Ct, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    y(this, Te).destroyed || !y(this, Te).transform ? (I(this, Ct, []), I(this, gn, [])) : (M(this, ae, fb).call(this), M(this, ae, hb).call(this), M(this, ae, vs).call(this)), I(this, Lt, null), I(this, Ge, null), y(this, pn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(y(this, pn)), I(this, pn, null));
  }
};
Te = new WeakMap(), ri = new WeakMap(), Ge = new WeakMap(), Ct = new WeakMap(), gn = new WeakMap(), pn = new WeakMap(), Kt = new WeakMap(), Lt = new WeakMap(), tr = new WeakMap(), ae = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
lb = /* @__PURE__ */ a(function() {
  const t = Q(y(this, Te));
  I(this, Kt, sb(t));
}, "#captureCanonical"), vs = /* @__PURE__ */ a(function() {
  const t = Q(y(this, Te));
  hM(t, y(this, Kt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
cb = /* @__PURE__ */ a(function() {
  const { blendFrom: t, blendElapsed: n } = yM(y(this, Te));
  I(this, Lt, t), I(this, tr, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
ub = /* @__PURE__ */ a(function(t) {
  const n = bM({
    placeable: y(this, Te),
    blendFrom: y(this, Lt),
    blendElapsed: y(this, tr),
    dt: t,
    blendFrames: Dr.BLEND_FRAMES
  });
  I(this, Lt, n.blendFrom), I(this, tr, n.blendElapsed);
}, "#applyBlend"), db = /* @__PURE__ */ a(function(t) {
  I(this, Ge, t), y(this, Ct).push(
    ...Rm({
      entries: uu(y(this, ri), t),
      placeable: y(this, Te)
    })
  );
}, "#attachBehaviours"), fb = /* @__PURE__ */ a(function() {
  for (const t of y(this, Ct)) t.detach();
  I(this, Ct, []);
}, "#detachBehaviours"), mb = /* @__PURE__ */ a(function() {
  y(this, gn).push(
    ...Rm({
      entries: y(this, ri).always ?? [],
      placeable: y(this, Te),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), hb = /* @__PURE__ */ a(function() {
  for (const t of y(this, gn)) t.detach();
  I(this, gn, []);
}, "#detachAlwaysBehaviours"), a(Dr, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U(Dr, "BLEND_FRAMES", 8);
let yi = Dr;
const gb = $("cinematic.dependency-waits");
function AM({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
a(AM, "waitForReady");
async function OM(e = 1e4, {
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
      var v, b, S, T;
      const p = (b = (v = t.modules.get(_)) == null ? void 0 : v.api) == null ? void 0 : b.tween;
      p != null && p.Timeline ? (o(g), l(m), f(p.Timeline)) : i() - h > e && (o(g), l(m), gb.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (T = (S = n.notifications) == null ? void 0 : S.warn) == null || T.call(S, `[${_}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
a(OM, "waitForTweenAPI");
async function pb(e = 5e3, {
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
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), gb.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
a(pb, "waitForTagger");
const Jt = $("cinematic.segments");
function yb(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
a(yb, "getSegmentOrder");
function MM(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const s of r) i.add(s);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
a(MM, "resolveSavedSegmentProgress");
function NM(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Jt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
a(NM, "applyCinematicSetup");
function _M(e, t, n, i) {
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
a(_M, "applyCompletedSegmentStates");
function xM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(xM, "applySegmentSetup");
function PM(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
a(PM, "applySegmentLanding");
function bb(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = yb(e);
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
a(bb, "applyAllSegmentLandingStates");
const $M = "cinematic", $l = 5, Ne = $("cinematic.data-store");
function FM(e, t) {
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
a(FM, "validateSingleCinematic");
function DM(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
a(DM, "getSceneForCinematicData");
function dl(e) {
  const t = DM(e);
  let n = (t == null ? void 0 : t.getFlag(_, $M)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Ne.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = hd(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = gd(r);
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
    const o = FM(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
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
function RM(e) {
  const t = dl(e);
  return t ? Object.keys(t.cinematics) : [];
}
a(RM, "listCinematicNames");
const HM = $("cinematic.progress");
function Sd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
a(Sd, "progressFlagKey");
function BM(e, t, n, i) {
  game.user.setFlag(_, Sd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
a(BM, "saveSegmentProgress");
function vb(e, t = "default") {
  game.user.unsetFlag(_, Sd(e, t)).catch(() => {
  });
}
a(vb, "clearProgress");
function Sb(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(_, Sd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
a(Sb, "getSavedProgress");
function Ti(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
a(Ti, "seenFlagKey");
function qM(e, t = "default") {
  return !!game.user.getFlag(_, Ti(e, t));
}
a(qM, "hasSeenCinematic");
function UM(e = 3e5) {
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
    n - o.timestamp > e && (HM.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(_, r).catch(() => {
    }));
  }
}
a(UM, "cleanupStaleProgressFlags");
function Ko(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
a(Ko, "resolveSceneId");
async function jM({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const s = Ko(e, i);
  return !s || !n ? !1 : (await n.unsetFlag(_, Ti(s, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${_}] Cinematic: cleared seen flag for "${t}" on scene ${s}.`), !0);
}
a(jM, "resetCinematicSeen");
async function WM({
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
  return l ? (await l.unsetFlag(_, Ti(s, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${_}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${s}.`), !0) : !1;
}
a(WM, "resetCinematicSeenForUser");
async function VM({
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
  const s = Ti(o, t), l = n.users.map((d) => d.getFlag(_, s) ? d.unsetFlag(_, s) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${_}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
a(VM, "resetCinematicSeenForAll");
function GM({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Ko(e, i);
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
a(GM, "getCinematicSeenStatus");
function zM({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Js,
  getWrapper: r = dl
} = {}) {
  const o = Ko(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
a(zM, "hasCinematicData");
const Tb = "eidolonCinematicEditor";
function KM(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
a(KM, "getSceneControlList");
function YM(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
a(YM, "getPreferredEditorControl");
function JM(e, t = Tb) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
a(JM, "hasSceneControlTool");
function XM(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
a(XM, "addSceneControlTool");
function QM({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Tb
} = {}) {
  if (!t) return !1;
  const r = KM(e);
  if (!r.length) return !1;
  const o = YM(r);
  return !o || JM(o.tools, i) ? !1 : (XM(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
a(QM, "registerCinematicEditorButton");
function ZM(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
a(ZM, "listCanvasReadyCinematics");
function eN(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
a(eN, "findSavedProgressCandidate");
function Eb(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
a(Eb, "isCinematicSeen");
function tN(e, t, n) {
  return t.find((i) => !Eb(e, i, n)) ?? null;
}
a(tN, "findFirstUnseenCinematic");
function nN(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : Eb(e, r, n));
}
a(nN, "listSeenCinematics");
const cf = class cf {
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
a(cf, "CinematicPlaybackSession");
let du = cf;
const fu = /* @__PURE__ */ new Set(), iN = $("cinematic.playback-progress");
function rN(e) {
  for (const t of fu)
    try {
      t(e);
    } catch (n) {
      iN.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
a(rN, "emitPlaybackEvent");
function oN(e) {
  return fu.add(e), () => fu.delete(e);
}
a(oN, "onPlaybackProgress");
const sN = $("cinematic.gates");
async function aN(e, t, n, {
  AnimatorClass: i = yi,
  createAwaitPromiseFn: r = my,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const s = { ...e };
  sN.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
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
a(aN, "processGate");
function lN(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
a(lN, "getCrossSceneTransition");
async function cN({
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
  const u = lN(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${_}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), s == null || s(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(_, Ti(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${_}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
a(cN, "handleCrossSceneTransition");
async function uN({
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
  buildSegmentTimeline: d = Ik,
  computeDuration: f = bd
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
    await dN({ tl: m, abortController: l });
  } catch (p) {
    if (p.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw p;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
a(uN, "runSegmentTimeline");
function dN({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
a(dN, "waitForTimelineOutcome");
async function fN({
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
  applyLandingStates: m = bb
}) {
  return s.clearActiveRun(), l(e, t), c(), s.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${_}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${_}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
a(fN, "finalizeCinematicPlayback");
function mN({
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
  resolveTargets: o = dd,
  waitForTimeline: s = OM,
  waitForSelectorDependencies: l = pb,
  stopSounds: c = Sk,
  emitEvent: u = rN,
  getProgress: d = Sb,
  saveProgress: f = BM,
  clearSceneProgress: h = vb,
  handleTransition: m = cN,
  logger: g = console,
  notifications: p = /* @__PURE__ */ a(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function v(b, S = "default", T = null) {
    var ce, Z, ue;
    const E = b ?? n();
    if (!E) return;
    const k = `${E}:${S}`;
    if (T || (T = /* @__PURE__ */ new Set()), T.has(k)) {
      g.warn(`[${_}] Cinematic: circular transition detected at "${k}". Stopping chain.`), (Z = (ce = p()) == null ? void 0 : ce.warn) == null || Z.call(ce, "Cinematic: circular transition detected, stopping.");
      return;
    }
    T.add(k), e.cancelRunning("replaced");
    const w = r(E, S);
    if (!w) {
      g.warn(`[${_}] Cinematic: no cinematic "${S}" on scene ${E}.`);
      return;
    }
    const L = await s();
    if (!L || n() !== E || (await l(), n() !== E)) return;
    const { targets: A, unresolved: N } = o(w);
    if (g.log(`[${_}] Cinematic "${S}": resolved ${A.size} targets`), N.length && g.warn(`[${_}] Cinematic "${S}": skipping ${N.length} unresolved: ${N.join(", ")}`), A.size === 0) {
      g.warn(`[${_}] Cinematic "${S}": no targets could be resolved on scene ${E}.`);
      return;
    }
    const x = Dk(w);
    e.setSnapshot(yk(x, A), A);
    const F = d(E, S), D = e.startWalker(), j = w.synchronized === !0 && game.user.isGM, R = yb(w);
    if (R.length === 0) {
      g.warn(`[${_}] Cinematic "${S}": no segments to execute.`);
      return;
    }
    const { startIdx: W, completedSegments: G } = MM(R, F);
    F && W > 0 && g.log(`[${_}] Cinematic "${S}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), NM(w, A, { cinematicName: S }), _M(w, A, R, W);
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
        const de = R[ie], Me = w.segments[de];
        if (g.log(`[${_}] Cinematic "${S}": entering segment "${de}"`), u({ type: "segment-start", segmentName: de }), f(E, S, de, [...G]), Me.gate) {
          u({ type: "gate-wait", segmentName: de, gate: Me.gate });
          try {
            await aN(Me.gate, A, D);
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
        if (xM(Me, A, { cinematicName: S, segmentName: de }), (ue = Me.timeline) != null && ue.length && (await uN({
          id: E,
          cinematicName: S,
          segmentName: de,
          segment: Me,
          targets: A,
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
        PM(Me, A, { cinematicName: S, segmentName: de }), u({ type: "segment-complete", segmentName: de }), G.add(de);
        const Y = await m({
          sceneId: E,
          cinematicName: S,
          data: w,
          segment: Me,
          visitedChain: T,
          clearProgress: h,
          stopSounds: c
        });
        if (Y.handled) {
          e.clearActiveRun(), t == null || t(Y.pending);
          return;
        }
      }
    } catch (ie) {
      B = !0, g.error(`[${_}] Cinematic "${S}" error on scene ${E}:`, ie);
    }
    await fN({
      id: E,
      cinematicName: S,
      data: w,
      targets: A,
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
a(mN, "createCinematicPlaybackController");
function hN({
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
  function T(k) {
    S = k;
  }
  a(T, "setPendingCinematic");
  async function E() {
    var j;
    const k = ++b, w = e.withOperation(`canvas-ready-${k}`);
    if (w.event("canvas-ready", { generation: k, gameReady: (j = v()) == null ? void 0 : j.ready }), await i(), k !== b) return;
    w.debug("Game is ready.");
    const L = p(), A = L == null ? void 0 : L.scene;
    if (!A) {
      w.debug("No canvas scene; exiting.");
      return;
    }
    if (S && S.sceneId === A.id) {
      const R = S;
      S = null, w.info("Picking up pending cross-scene transition.", {
        sceneId: A.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(A.id, R.cinematicName, R.visitedChain);
      } catch (W) {
        w.error("Pending transition playback failed.", W, {
          sceneId: A.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    S = null;
    const N = o(A.id);
    if (!N) {
      w.debug("No cinematic flag on scene; exiting.", { sceneId: A.id });
      return;
    }
    w.debug("Found cinematic flag data.", {
      sceneId: A.id,
      count: Object.keys(N.cinematics).length
    });
    const x = s(N);
    if (x.length === 0) {
      w.debug("No canvasReady cinematics; exiting.", { sceneId: A.id });
      return;
    }
    const F = l(A.id, x, d);
    if (k !== b) return;
    if (F) {
      w.info("Resuming saved cinematic progress.", {
        sceneId: A.id,
        cinematicName: F.name,
        segmentName: F.savedProgress.currentSegment
      });
      try {
        await t(A.id, F.name);
      } catch (R) {
        w.error("Resumed cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: F.name
        });
      }
      return;
    }
    const D = c(A.id, x, f);
    if (!D) {
      if (w.debug("All canvasReady cinematics already seen.", { sceneId: A.id }), gN(A.id, x, h), n.cancelActiveHandle("already-seen"), await r(), k !== b) return;
      Hm({
        cinematics: x,
        sceneId: A.id,
        runLogger: w,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), L.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (k === b && (w.info("Playing first unseen canvasReady cinematic.", {
      sceneId: A.id,
      cinematicName: D.name
    }), await r(), k === b)) {
      Hm({
        cinematics: u(A.id, x, f, { exceptName: D.name }),
        sceneId: A.id,
        runLogger: w,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(A.id, D.name);
      } catch (R) {
        w.error("CanvasReady cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: D.name
        });
      }
    }
  }
  return a(E, "onCanvasReady"), { onCanvasReady: E, setPendingCinematic: T };
}
a(hN, "createCinematicCanvasReadyController");
function gN(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
a(gN, "clearAllCanvasReadyProgress");
function Hm({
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
a(Hm, "applyLandingStatesForCinematics");
const Td = new du(), Ed = $("cinematic"), pN = le("cinematic", { logger: Ed });
let Xs = null;
const wb = hN({
  logger: Ed,
  playbackSession: Td,
  playCinematic: /* @__PURE__ */ a((...e) => Xs(...e), "playCinematic"),
  waitForReady: AM,
  waitForTagger: pb,
  getCinematicData: dl,
  listCanvasReadyCinematics: ZM,
  findSavedProgressCandidate: eN,
  findFirstUnseenCinematic: tN,
  listSeenCinematics: nN,
  getSavedProgress: Sb,
  hasSeenCinematic: qM,
  clearProgress: vb,
  resolveAllTargets: dd,
  applyAllSegmentLandingStates: bb
});
({ playCinematic: Xs } = mN({
  playbackSession: Td,
  setPendingCinematic: wb.setPendingCinematic
}));
const yN = /* @__PURE__ */ a((e, t = "default") => jM({ sceneId: e, cinematicName: t }), "resetCinematic"), bN = /* @__PURE__ */ a((e, t, n = "default") => WM({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), vN = /* @__PURE__ */ a((e, t = "default") => VM({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), SN = /* @__PURE__ */ a((e, t = "default") => GM({ sceneId: e, cinematicName: t }), "getSeenStatus"), TN = /* @__PURE__ */ a((e, t) => zM({ sceneId: e, cinematicName: t }), "hasCinematic");
function EN() {
  Td.revert({ applyState: be, canvas });
}
a(EN, "revertCinematic");
function wN() {
  Hooks.on("getSceneControlButtons", (e) => {
    QM({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ a(() => {
        new su({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
a(wN, "registerEditorButton");
function CN() {
  return pN.run(() => {
    Hooks.on("canvasReady", wb.onCanvasReady), wN(), Hooks.once("ready", () => {
      UM();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Xs,
        reset: yN,
        resetForUser: bN,
        resetForAll: vN,
        getSeenStatus: SN,
        has: TN,
        get: Js,
        list: RM,
        revert: EN,
        onPlaybackProgress: oN,
        TileAnimator: yi,
        registerBehaviour: ne,
        getBehaviour: vd,
        trigger: /* @__PURE__ */ a(async (t, n, i = "default") => {
          var s;
          const r = n ?? ((s = canvas.scene) == null ? void 0 : s.id);
          if (!r) return;
          const o = Js(r, i);
          o && (o.trigger && o.trigger !== t || await Xs(r, i));
        }, "trigger")
      }, Ed.info("Cinematic API registered.", { version: 5 });
    });
  });
}
a(CN, "registerCinematicHooks");
function mu(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let s = t.x - (e.x + r), l = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * s + d * l, h = u * l - d * s;
    s = f, l = h;
  }
  return s += r, l += o, s >= 0 && s <= n && l >= 0 && l <= i;
}
a(mu, "pointWithinTile");
al("tile-click", (e, t) => e.target ? new Promise((n, i) => {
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
    for (const { placeable: S, animator: T } of s)
      mu(S.document, v) ? (b = !0, T.state !== "hover" && T.setState("hover")) : T.state === "hover" && T.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ a((g) => {
    if (g.button !== 0) return;
    const p = canvas.activeLayer;
    if (!p) return;
    const v = p.toLocal(g);
    isNaN(v.x) || isNaN(v.y) || !o.filter(({ doc: S }) => mu(S, v)).sort((S, T) => (T.doc.sort ?? 0) - (S.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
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
CN();
const Cb = $("placeable-picker"), LN = le("placeable-picker", { logger: Cb });
function IN() {
  return LN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ a((t) => Ys.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: Mn,
        /** Parse a selector string into { type, value }. */
        parseSelector: cd,
        /** Build a selector string from { type, value }. */
        buildSelector: _k,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Ly,
        /** Canvas highlight utilities. */
        highlight: {
          add: Ks,
          remove: cr,
          has: jy,
          clearAll: Wy
        }
      }, Cb.info("API registered.");
    });
  });
}
a(IN, "registerPlaceablePickerHooks");
IN();
const Gr = "canvas-popup", kN = 100;
function AN(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
a(AN, "canvasToScreen");
function ON() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
a(ON, "getZoom");
function hu(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
a(hu, "resolveUnit");
function Bm(e) {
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
a(Bm, "resolveCanvasPopupAnchor");
function MN({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? NN(t).width : hu(e, n);
}
a(MN, "resolveCanvasPopupWidth");
function NN(e) {
  var i, r, o, s, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (s = globalThis.canvas) == null ? void 0 : s.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
a(NN, "getCanvasPopupAnchorSize");
function _N(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
a(_N, "getCanvasPopupAnchorPoint");
function xN(e, t) {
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
a(xN, "attachClickOutside");
function PN(e, t) {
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
a(PN, "attachRightClickOutside");
function $N(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return a(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
a($N, "attachEscape");
function FN({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(xN(e, () => n("clickOutside"))), t.rightClickOutside && i.push(PN(e, () => n("rightClickOutside"))), t.escape && i.push($N(e, () => n("escape"))), i;
}
a(FN, "attachCanvasPopupDismissals");
function DN({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = Gr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = kN;
  const n = document.createElement("div");
  return n.className = `${Gr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
a(DN, "createCanvasPopupDom");
function RN({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = MN({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
a(RN, "applyCanvasPopupContentWidth");
function HN(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
a(HN, "setCanvasPopupContent");
function BN(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${Gr}--visible`);
    });
    return;
  }
  e.classList.add(`${Gr}--visible`);
}
a(BN, "revealCanvasPopupElement");
function qN(e, t) {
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
a(qN, "removeCanvasPopupElement");
const ns = 8, qm = 0.5, Um = Object.freeze({ x: -99999, y: -99999 });
function UN({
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
  const c = _N(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = ON(), d = o !== "screen", f = {
    x: c.x + hu(n.x, o),
    y: c.y + hu(n.y, o)
  }, h = AN(f);
  if (Math.abs(h.x - l.x) < qm && Math.abs(h.y - l.y) < qm)
    return { moved: !1, lastScreenPos: l };
  jN({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = WN({ rect: m, anchorX: i, anchorY: r }), p = s ? VN({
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
a(UN, "repositionCanvasPopup");
function jN({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
a(jN, "applyPopupScale");
function WN({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
a(WN, "computePopupOriginOffset");
function VN({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - ns, r = window.innerHeight - n.height - ns;
  return {
    x: Math.max(ns, Math.min(e, i)),
    y: Math.max(ns, Math.min(t, r))
  };
}
a(VN, "clampPopupPosition");
function GN({ logger: e }) {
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
a(GN, "createCanvasPopupEventBus");
var yn, ze, oi;
const uf = class uf {
  constructor() {
    O(this, yn, null);
    O(this, ze, null);
    O(this, oi, null);
  }
  bind(t, n) {
    I(this, oi, n), y(this, yn) == null && I(this, yn, Hooks.on("canvasPan", () => {
      var i;
      return (i = y(this, oi)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !y(this, ze)) {
      I(this, ze, () => {
        var o;
        return (o = y(this, oi)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(y(this, ze));
      return;
    }
    !n && y(this, ze) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(y(this, ze)), I(this, ze, null));
  }
  dispose() {
    var t;
    y(this, yn) != null && (Hooks.off("canvasPan", y(this, yn)), I(this, yn, null)), y(this, ze) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(y(this, ze)), I(this, ze, null)), I(this, oi, null);
  }
};
yn = new WeakMap(), ze = new WeakMap(), oi = new WeakMap(), a(uf, "CanvasPopupTrackingController");
let gu = uf;
const Fl = /* @__PURE__ */ new Set(), zN = $("canvas-popup.core"), df = class df {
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
    this._anchor = Bm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((s = t.dismiss) == null ? void 0 : s.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = GN({ logger: zN }), this._tracking = new gu(), this._lastScreenPos = { ...Um };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = DN({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, RN({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), BN(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ a((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...FN({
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
    t && (qN(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    HN(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = Bm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...Um }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = UN({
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
a(df, "CanvasPopup");
let Qs = df;
const xn = "canvas-popup-options", KN = $("canvas-popup.option-list");
function YN({ sections: e = [] } = {}) {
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
          KN.error("Option list listener failed.", f, { event: l });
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
a(YN, "createOptionList");
const Lb = $("canvas-popup"), JN = le("canvas-popup", { logger: Lb });
function XN() {
  return JN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: Qs,
        content: { createOptionList: YN }
      }, Lb.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => Qs.destroyAll());
  });
}
a(XN, "registerCanvasPopupHooks");
XN();
function QN(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
a(QN, "buildAnimatorConfig");
function ZN(e, t, n, i, {
  AnimatorClass: r = yi
} = {}) {
  Ib(e, i);
  const o = QN(n), s = new r(t, o);
  return s.start("idle"), i.set(e, s), s;
}
a(ZN, "startHoverAnimator");
function Ib(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
a(Ib, "stopHoverAnimator");
const e_ = $("tile-interactions.click-animation");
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
function t_(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
a(t_, "captureRefGeometry");
async function n_(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = Er
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", s = i(o);
  if (!s) {
    e_.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? t_(e) : null;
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
a(n_, "playClickAnimation");
function kb(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
a(kb, "hasAnimationStates");
function i_({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = kb(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, s = i.macro || null;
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
a(i_, "buildWatchedPlaceableEntry");
const r_ = "eidolon-utilities";
async function o_(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: s = /* @__PURE__ */ a(() => null, "getHoveredPlaceableId"),
  playAnimation: l = n_,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${r_}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), kb(e.animConfig) && (r(d, e.placeable, e.animConfig), s() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
a(o_, "handleWatchedPlaceableClick");
function s_(e, t) {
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
      return !Array.isArray(h) || h.length < 6 ? !1 : a_(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= s;
    default:
      return !1;
  }
}
a(s_, "pointWithinDrawing");
function a_(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, s = r - 2; o < r; s = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[s], d = n[s + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
a(a_, "pointInPolygon");
function jm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
a(jm, "canvasEventToLocalPoint");
function Wm(e, t, {
  pointWithinTileFn: n = mu,
  pointWithinDrawingFn: i = s_
} = {}) {
  let r = null, o = -1 / 0;
  for (const s of t.values()) {
    if (!(s.placeableType === "drawing" ? i(s.doc, e) : n(s.doc, e))) continue;
    const c = l_(s);
    c > o && (r = s, o = c);
  }
  return r;
}
a(Wm, "hitTestWatchedPlaceables");
function l_(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
a(l_, "getPlaceableSortScore");
function c_({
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
a(c_, "updatePlaceableHoverState");
function u_({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
a(u_, "resetPlaceableHoverState");
function d_({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(s) {
    var f;
    const l = jm(s);
    if (!l) return;
    const c = Wm(l, e.watchedPlaceables), u = document.getElementById("board"), d = c_({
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
    const l = jm(s);
    if (!l) return;
    const c = Wm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || o_(c, {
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
    const s = u_({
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
a(d_, "createBoardPointerController");
const Rl = "eidolon-utilities", f_ = "tile-animations", m_ = "tile-interactions", h_ = "idle-animation";
function g_(e) {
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
a(g_, "migrateIdleTweenToAlways");
function Ab(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Rl, f_);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Rl, h_), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Rl, m_);
  let r = [], o = [], s = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(g_);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? s = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], s = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || s.length > 0 || l.length > 0 ? { always: r, idle: o, hover: s, click: l } : null;
}
a(Ab, "readUnifiedConfig");
function p_({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Ab,
  buildEntry: i = i_,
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
    const E = n(b), k = i({ doc: b, placeable: S, placeableType: T, config: E });
    return k ? (o.set(b.id, k), k.hasAnimations && d(b.id, S, E), k) : null;
  }
  a(m, "registerPlaceable");
  function g(b, S) {
    const T = b == null ? void 0 : b.id;
    if (!T) return null;
    const E = b.object;
    if (!E)
      return p(b), null;
    const k = n(b), w = i({ doc: b, placeable: E, placeableType: S, config: k });
    return w ? (f(T), o.set(T, w), w.hasAnimations && d(T, E, k), w) : (p(b), null);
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
a(p_, "createInteractionSession");
function y_(e, t) {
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
a(y_, "scanCanvasInteractionPlaceables");
function b_(e, {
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
a(b_, "attachBoardInteractionListeners");
function v_(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
a(v_, "detachBoardInteractionListeners");
let Zs = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Qt = p_({
  startHoverAnimator: ZN,
  stopHoverAnimator: Ib
}), Hl = d_({
  state: Qt.state,
  startHoverAnimator: Qt.startAnimator,
  stopHoverAnimator: Qt.stopAnimator
});
function S_(e, t, n) {
  Qt.registerPlaceable(e, t, n);
}
a(S_, "registerPlaceable");
function fl() {
  Qt.resetForRebuild(), $b(), y_(canvas, S_), Qt.hasWatchedPlaceables && Pb();
}
a(fl, "rebuild");
function T_() {
  fl();
}
a(T_, "refreshInteractions");
function Ob(e) {
  Nb(e, "tile");
}
a(Ob, "updateTile");
function E_(e) {
  _b(e);
}
a(E_, "removeTile");
function Mb(e) {
  Nb(e, "drawing");
}
a(Mb, "updateDrawing");
function w_(e) {
  _b(e);
}
a(w_, "removeDrawing");
function Nb(e, t) {
  Qt.updatePlaceable(e, t), xb();
}
a(Nb, "updatePlaceable");
function _b(e) {
  Qt.removePlaceable(e), xb();
}
a(_b, "removePlaceable");
function xb() {
  if (!Qt.hasWatchedPlaceables) {
    $b();
    return;
  }
  Zs.pointerMove || Pb();
}
a(xb, "syncListeners");
function Pb() {
  const e = document.getElementById("board");
  Zs = b_(e, {
    onPointerMove: Hl.onPointerMove,
    onPointerDown: Hl.onPointerDown,
    onPointerLeave: Hl.onPointerLeave
  });
}
a(Pb, "attachCurrentBoardListeners");
function $b() {
  const e = document.getElementById("board");
  Zs = v_(e, Zs);
}
a($b, "detachCurrentBoardListeners");
const Fb = [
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
], C_ = [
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
}, Db = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function Rb(e, t) {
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
a(Rb, "readEffectSlot");
function Hb(e) {
  var u, d, f, h, m, g, p, v, b, S, T, E, k, w;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? xi.fromColor, A = ((p = e.querySelector(".ti-click__to-color")) == null ? void 0 : p.value) ?? ((v = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : v.value) ?? xi.toColor, N = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: A, mode: N, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((S = e.querySelector(".ti-click__from-scale")) == null ? void 0 : S.value), A = Number.parseFloat((T = e.querySelector(".ti-click__to-scale")) == null ? void 0 : T.value);
    return Number.isNaN(L) || Number.isNaN(A) || L <= 0 || A <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: A, ...o };
  }
  const s = ((E = e.querySelector(".ti-click__attribute")) == null ? void 0 : E.value) ?? Li.attribute, l = Number.parseFloat((k = e.querySelector(".ti-click__from")) == null ? void 0 : k.value), c = Number.parseFloat((w = e.querySelector(".ti-click__to")) == null ? void 0 : w.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: s, from: l, to: c, ...o };
}
a(Hb, "readClickSlot");
function Vm(e, t) {
  var o, s, l;
  const n = ((s = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : s.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: Bl(e, "ti-always-slot", t),
    idle: Bl(e, "ti-idle-slot", t),
    hover: Bl(e, "ti-hover-slot", t),
    click: L_(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
a(Vm, "readTileAnimationFormConfig");
function Bl(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = Rb(r, n);
    o && i.push(o);
  }
  return i;
}
a(Bl, "readAllEffectSlots");
function L_(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Hb(n);
    i && t.push(i);
  }
  return t;
}
a(L_, "readAllClickConfigs");
const is = "eidolon-utilities", Gm = "tile-animations", I_ = "tile-interactions", k_ = "idle-animation";
let qi = null;
function A_({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (qi) {
      zm(i);
      return;
    }
    const o = Vm(t, ea);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (qi = new yi(r, o), qi.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    zm();
    const r = Vm(t, ea), o = O_(r), s = {
      [`flags.${is}.-=${Gm}`]: null,
      [`flags.${is}.-=${I_}`]: null,
      [`flags.${is}.-=${k_}`]: null
    };
    e.update(s).then(() => {
      if (o)
        return e.update({ [`flags.${is}.${Gm}`]: r });
    });
  });
}
a(A_, "bindTileAnimationSectionActions");
function O_(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
a(O_, "hasTileAnimationFormData");
function zm(e = null) {
  qi && (qi.detach(), qi = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
a(zm, "stopPreview");
function M_(e, t) {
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
a(M_, "appendInteractionOptions");
function N_(e, t) {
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
  }), i.appendChild(s), x_(i, o), e.appendChild(i);
}
a(N_, "appendMacroField");
function __(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
a(__, "appendPreviewActions");
function x_(e, t) {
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
a(x_, "bindMacroDrop");
let K = null;
function ql() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
a(ql, "clearInsertIndicators");
function Km(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
a(Km, "setDragActive");
function ta(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
a(ta, "notifyReorder");
function Bb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    K = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), Km(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!K || K.group !== t || K.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), s = o.top + o.height / 2, l = r.clientY < s ? "before" : "after";
    (K.insertTarget !== e || K.insertMode !== l) && (ql(), e.classList.add(l === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), K.insertTarget = e, K.insertMode = l);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (K == null ? void 0 : K.insertTarget) === e && (K.insertTarget = null, K.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), ql(), !K || K.group !== t || K.card === e) return;
    const o = K.card, s = K.sourceContainer, l = e.parentElement;
    K.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), ta(l, o), s !== l && ta(s, o), K = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), ql(), Km(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    K = null;
  });
}
a(Bb, "makeDraggable");
function qb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !K || K.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !K || K.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !K || K.group !== t) return;
    const r = K.card, o = K.sourceContainer;
    e.appendChild(r), ta(e, r), o !== e && ta(o, r), K = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
a(qb, "makeDropContainer");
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
function pu(e, t, n) {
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
a(pu, "buildColorGroup");
function Ym(e) {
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
  const n = Fb.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
a(Ym, "summarizeEffectConfig");
function Jm(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const s = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${s} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = Db.find((s) => s.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
a(Jm, "summarizeClickConfig");
function ml(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const s = r.querySelector(".idle-anim__slot-title");
    s && (s.textContent = `${n} ${o + 1}`);
  });
}
a(ml, "renumberSlots");
function Xm(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = od(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const s = document.createElement("div");
  s.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Jm(e);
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
      const E = ar(), k = T.fromColor ?? xi.fromColor, w = T.toColor ?? xi.toColor, L = T.mode ?? "oklch", A = document.createElement("div");
      A.classList.add("idle-anim__range-row"), A.appendChild(pu("From", "ti-click__from-color", k)), A.appendChild(pu("To", "ti-click__to-color", w)), m.appendChild(A), m.appendChild(Ii(
        "Interpolation",
        "ti-click__color-mode",
        E.map((N) => ({ value: N, label: N, selected: N === L }))
      ));
    } else if (S === "tile-scale") {
      const E = T.fromScale ?? Ss.fromScale, k = T.toScale ?? Ss.toScale, w = document.createElement("div");
      w.classList.add("idle-anim__range-row"), w.appendChild(ki("From", "ti-click__from-scale", E, { step: "0.01", min: "0.01" })), w.appendChild(ki("To", "ti-click__to-scale", k, { step: "0.01", min: "0.01" })), m.appendChild(w);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const E = T.attribute ?? Li.attribute, k = T.from ?? Li.from, w = T.to ?? Li.to;
      m.appendChild(Ii(
        "Attribute",
        "ti-click__attribute",
        Db.map((A) => ({ value: A.value, label: A.label, selected: A.value === E }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(ki("From", "ti-click__from", k, { step: "0.01" })), L.appendChild(ki("To", "ti-click__to", w, { step: "0.01" })), m.appendChild(L);
    }
  }
  a(g, "renderTypeFields"), g(n, e);
  const p = e.period ?? (n === "tile-tint" ? xi.period : Li.period), v = e.easing ?? "easeOutCubic";
  f.appendChild(ki("Period (ms)", "ti-click__period", p, { min: "50", step: "50" })), f.appendChild(Ii(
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
      const T = Hb(o);
      T && (u.textContent = Jm(T));
    }
  }), d.addEventListener("click", (S) => {
    S.stopPropagation();
    const T = o.parentElement;
    o.remove(), T && ml(T, "ti-click-slot", "Animation");
  }), Bb(o, { dropGroup: "click" }), o;
}
a(Xm, "buildClickSlot");
function Qm(e, t, n, i) {
  const r = e.name ?? "float", o = od(), s = ar(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = Ym(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(P_(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function p(b, S) {
    g.innerHTML = "";
    const T = ea[b];
    if (T)
      for (const E of T) {
        const k = S[E.key] ?? E.default;
        if (E.type === "color")
          g.appendChild(pu(E.label, `ti-effect__${E.key}`, k));
        else if (E.type === "select") {
          let w;
          E.options === "interpolation" ? w = s.map((L) => ({ value: L, label: L, selected: L === k })) : Array.isArray(E.options) ? w = E.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === k })) : w = o.map((L) => ({ value: L, label: L, selected: L === k })), g.appendChild(Ii(E.label, `ti-effect__${E.key}`, w));
        } else
          g.appendChild(ki(E.label, `ti-effect__${E.key}`, k, E.attrs ?? {}));
      }
  }
  a(p, "renderParams"), p(r, e), l.appendChild(m);
  const v = l.querySelector(".ti-effect__type");
  return v == null || v.addEventListener("change", () => {
    p(v.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const S = Rb(l, ea);
      S && (f.textContent = Ym(S));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const S = l.parentElement;
    l.remove(), S && ml(S, n, i);
  }), Bb(l, { dropGroup: "effect" }), l;
}
a(Qm, "buildEffectSlot");
function P_(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of Fb) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const s = document.createElement("optgroup");
  s.label = "Tweens";
  for (const l of C_) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), s.appendChild(c);
  }
  return r.appendChild(s), n.appendChild(r), n;
}
a(P_, "buildEffectTypeSelect");
function $_(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = Xm(Ss, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const s = document.createElement("p");
  s.classList.add("idle-anim__hint"), s.textContent = "One-shot animation on click.", e.appendChild(s);
  for (let l = 0; l < t.length; l++)
    r.appendChild(Xm(t[l], l));
  return e.appendChild(r), qb(r, {
    dropGroup: "click",
    onDrop() {
      ml(r, "ti-click-slot", "Animation");
    }
  }), r;
}
a($_, "appendClickSection");
const F_ = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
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
    const m = d.querySelectorAll(`.${r}`).length, g = Qm(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(Qm(i[m], m, r, o));
  return e.appendChild(d), qb(d, {
    dropGroup: s,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of F_)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      ml(d, r, o);
    }
  }), d;
}
a(Ul, "buildEffectCategory");
const D_ = "eidolon-idle-animation", R_ = "fa-solid fa-wave-pulse";
function H_(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
a(H_, "getPlaceableDocument");
function B_(e) {
  const t = Ab(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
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
  }), $_(n, t.click ?? []), M_(n, t), N_(n, t), __(n), n;
}
a(B_, "buildSectionContent");
function Ub(e, t) {
  var l;
  const n = he(t);
  if (!n) return;
  const i = H_(e);
  if (!i) return;
  const r = Zu(e, n, D_, "Animations", R_);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = B_(i);
  r.appendChild(s), (l = e.setPosition) == null || l.call(e, { height: "auto" }), A_({ doc: i, section: s, parentForm: o });
}
a(Ub, "renderAnimationSection");
$("idle-animations.loop-runner");
const na = /* @__PURE__ */ new Map();
function jb(e) {
  const t = na.get(e);
  t && (t.controller.abort(), na.delete(e), t.restore());
}
a(jb, "stopLoopByKey");
function Wb(e) {
  const t = `${e}::`;
  for (const n of [...na.keys()])
    n.startsWith(t) && jb(n);
}
a(Wb, "stopLoopsForTile");
function Vb() {
  for (const e of [...na.keys()])
    jb(e);
}
a(Vb, "stopAllLoops");
const wd = "eidolon-utilities", Gb = $("tile-interactions"), q_ = le("tile-interactions", { logger: Gb }), zb = ["tile-animations", "tile-interactions", "idle-animation"];
function U_() {
  Vb(), fl();
}
a(U_, "onCanvasTearDown");
function j_() {
  Vb(), fl();
}
a(j_, "onCanvasReady$3");
function W_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[wd];
  !n || !zb.some((o) => o in n || `-=${o}` in n) || (Wb(e.id), Ob(e));
}
a(W_, "onUpdateTile");
function V_(e) {
  Ob(e);
}
a(V_, "onCreateTile");
function G_(e) {
  Wb(e.id), E_(e);
}
a(G_, "onDeleteTile");
function z_(e, t) {
  Ub(e, t);
}
a(z_, "onRenderTileConfig");
function K_(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[wd];
  !n || !zb.some((o) => o in n || `-=${o}` in n) || Mb(e);
}
a(K_, "onUpdateDrawing");
function Y_(e) {
  Mb(e);
}
a(Y_, "onCreateDrawing");
function J_(e) {
  w_(e);
}
a(J_, "onDeleteDrawing");
function X_(e, t) {
  Ub(e, t);
}
a(X_, "onRenderDrawingConfig");
function Q_() {
  return q_.run(() => {
    Hooks.on("canvasTearDown", U_), Hooks.on("canvasReady", j_), Hooks.on("createTile", V_), Hooks.on("updateTile", W_), Hooks.on("deleteTile", G_), Hooks.on("renderTileConfig", z_), Hooks.on("createDrawing", Y_), Hooks.on("updateDrawing", K_), Hooks.on("deleteDrawing", J_), Hooks.on("renderDrawingConfig", X_), Hooks.once("ready", () => {
      const e = game.modules.get(wd);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: fl,
        refresh: T_
      }, Gb.info("Tile Interactions API registered."));
    });
  });
}
a(Q_, "registerTileInteractionHooks");
Q_();
const ia = /* @__PURE__ */ new Map(), Z_ = $("door-links.behavior-registry");
function Cd(e, t) {
  ia.has(e) && Z_.warn("Door-link behavior already registered; overwriting.", { name: e }), ia.set(e, t);
}
a(Cd, "registerBehavior");
function Kb(e) {
  return ia.get(e);
}
a(Kb, "getBehavior");
function ra() {
  return ia;
}
a(ra, "getAllBehaviors");
const ex = {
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
}, tx = {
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
}, zr = "eidolon-utilities", yu = "door-links", Yb = "door-link-default";
function At(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[yu]) ?? {};
}
a(At, "getDoorLinks");
function Kr(e, t) {
  const n = { [`flags.${zr}.${yu}`]: t }, i = At(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${zr}.${yu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
a(Kr, "setDoorLinks");
function nx(e, t) {
  const n = At(e);
  let i = !1;
  const r = {};
  for (const [o, s] of Object.entries(n)) {
    const l = s.filter((c) => c !== t);
    l.length !== s.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Kr(e, r) : null;
}
a(nx, "removeWallFromAllLinks");
function Ld(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[zr]) == null ? void 0 : n[Yb]) ?? null;
}
a(Ld, "getDefaultState");
function Jb(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${zr}.${Yb}`]: t }, { render: !1 });
}
a(Jb, "captureDefaultState");
function Xb(e) {
  return Ld(e) ? Promise.resolve() : Jb(e);
}
a(Xb, "ensureDefaultState");
const ix = $("door-links.controller");
async function Qb(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = At(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, s = [];
  let l = null;
  for (const c of r) {
    const u = Kb(c);
    if (!u) {
      ix.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = Ld(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            s.push({ _id: f, ...g });
          } else {
            l || (l = rx(n, e.id));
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
a(Qb, "onDoorStateChange");
function rx(e, t) {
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
a(rx, "buildReverseIndex");
const Yr = /* @__PURE__ */ new WeakMap(), oa = /* @__PURE__ */ new Set();
function Id(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  bu(e);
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
      fn: /* @__PURE__ */ a((T) => {
        S.elapsed += T;
        const E = (Math.sin(S.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * E);
      }, "fn")
    };
    canvas.app.ticker.add(S.fn), v.pulseData = S, oa.add(S);
  }
  return Yr.set(e, v), !0;
}
a(Id, "highlightWall");
function bu(e) {
  var n, i;
  if (!e) return;
  const t = Yr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), oa.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Yr.delete(e));
}
a(bu, "removeWallHighlight");
function Zb() {
  var t, n, i;
  for (const r of oa)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  oa.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Yr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Yr.delete(r));
    }
}
a(Zb, "clearWallHighlights");
let Dn = null;
function ox(e) {
  var p, v, b, S, T;
  Dn && Dn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: s } = e;
  let l = null;
  (p = canvas.walls) == null || p.activate();
  for (const E of ((v = canvas.walls) == null ? void 0 : v.controlled) ?? [])
    (b = E.release) == null || b.call(E);
  const c = /* @__PURE__ */ a((E, k) => {
    var A, N, x;
    if (!k) return;
    const w = E.document ?? E;
    if (s && w.id === s) {
      (A = ui.notifications) == null || A.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(w.id)) {
      (N = E.release) == null || N.call(E), n == null || n(w);
      return;
    }
    (x = E.release) == null || x.call(E), t(w);
  }, "onControl"), u = /* @__PURE__ */ a((E, k) => {
    k ? (l = E, Id(E, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === E && (bu(E), l = null);
  }, "onHover"), d = /* @__PURE__ */ a((E) => {
    E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ a((E) => {
    E.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.addEventListener("rightclick", f), (T = ui.notifications) == null || T.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var E;
    Dn && (Dn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (E = canvas.stage) == null || E.removeEventListener("rightclick", f), l && (bu(l), l = null), i == null || i());
  }
  return a(g, "cancel"), Dn = { cancel: g }, { cancel: g };
}
a(ox, "enterWallPickMode");
function sx() {
  Dn && Dn.cancel();
}
a(sx, "cancelWallPickMode");
function ax(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
a(ax, "formatWallCoords");
function lx(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
a(lx, "shortWallId");
function ev(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
a(ev, "collectLinkedWallIds");
function cx(e) {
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
a(cx, "classifyWall");
function ux(e, t) {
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
a(ux, "pruneDoorLinks");
async function dx({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ a(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = ev(n), o = [];
  for (const s of e) {
    const l = s == null ? void 0 : s.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
a(dx, "addSelectedWallsToBehavior");
async function fx({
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
a(fx, "recaptureLinkedWallDefaults");
function mx({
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
a(mx, "selectLinkedWallPlaceables");
function hx({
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
a(hx, "highlightLinkedWalls");
function kd(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, p;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((p = globalThis.keyboard) != null && p.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: s } = cx(e);
  r.classList.add(s), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${lx(e.id)}  ${ax(e)}`, l.appendChild(c);
  const u = Ld(e);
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
    g && Id(g, { color: ((p = ra().get(t)) == null ? void 0 : p.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
a(kd, "buildWallEntry");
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
function gx(e, t, n, i, r, o) {
  const s = document.createElement("div");
  s.classList.add("dl-behavior-section"), s.dataset.behavior = e;
  const { count: l, wallList: c } = px(s, t, n);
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
    h && c.appendChild(kd(h, e, i, d));
  }
  return yx(s, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), bx(s, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), vx(s, c, r), s;
}
a(gx, "buildBehaviorSection");
function px(e, t, n) {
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
a(px, "appendBehaviorSectionChrome");
function jl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
a(jl, "createHeaderButton");
function yx(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: s
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), ox({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ a(() => ev(sa(e.closest(`.${ht}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ a(async (u) => {
        await Xb(u), t.appendChild(kd(u, n, i, s)), o(), r();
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
a(yx, "bindPickButton");
function bx(e, t, {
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
    const d = await dx({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: sa(e.closest(`.${ht}`)),
      ensureDefaultState: Xb
    });
    for (const p of d.addedDocs)
      t.appendChild(kd(p, e.dataset.behavior, i, s));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
a(bx, "bindAddSelectedButton");
function vx(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((s) => s.dataset.wallId);
    mx({
      wallIds: o,
      getWall: /* @__PURE__ */ a((s) => n.walls.get(s), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
a(vx, "bindSelectAllButton");
function dr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ht);
  const r = At(e), { links: o, pruned: s } = ux(r, (m) => t.walls.has(m));
  s && Kr(e, o);
  const l = ra(), c = /* @__PURE__ */ a(() => {
    const m = sa(i);
    Kr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const p = o[m] ?? [];
    i.appendChild(gx(m, g, p, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var v;
    m.stopPropagation();
    const g = sa(i), p = await fx({
      links: g,
      getWall: /* @__PURE__ */ a((b) => t.walls.get(b), "getWall"),
      captureDefaultState: Jb
    });
    (v = ui.notifications) == null || v.info(`Re-captured defaults for ${p.count} linked wall(s).`), n();
  }), i.appendChild(u), hx({
    links: o,
    getWall: /* @__PURE__ */ a((m) => t.walls.get(m), "getWall"),
    behaviors: ra(),
    highlightWall: Id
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
const rs = "eidolon-door-links", Sx = "Links", Tx = "fa-solid fa-link";
function Ex(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
a(Ex, "findV2Body");
function wx(e, t, n, i) {
  const r = Ex(t);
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
a(wx, "injectAsFieldset");
function Cx(e, t, n, i) {
  var l;
  const r = Zu(e, t, rs, Sx, Tx);
  if (!r) return !1;
  if (e._eidolonActiveTab === rs && ju(e, rs), r.querySelector(`.${ht}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const s = /* @__PURE__ */ a(() => {
    var c;
    e._eidolonActiveTab = rs, (c = r.querySelector(`.${ht}`)) == null || c.remove(), r.appendChild(dr(n, i, s));
  }, "refresh");
  return r.appendChild(dr(n, i, s)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
a(Cx, "injectAsTab");
function Lx(e, t, n, i) {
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
a(Lx, "injectAsFormSection");
function Wl(e, t) {
  var c;
  const n = he(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(wx(e, n, i, r) || Cx(e, n, i, r) || Lx(e, n, i, r))) return;
  const s = `close${e.constructor.name}`, l = Hooks.on(s, (u) => {
    if (u === e) {
      Zb(), sx();
      const d = n.querySelector(`.${ht}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(s, l);
    }
  });
}
a(Wl, "renderDoorLinksTab");
const Ix = "eidolon-utilities", tv = $("door-links"), kx = le("door-links", { logger: tv });
function Ax(e, t) {
  t.ds !== void 0 && e.door !== 0 && Qb(e, t.ds);
}
a(Ax, "onUpdateWall");
function Ox(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && nx(i, n);
}
a(Ox, "onDeleteWall");
function Mx(e, t) {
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
a(Mx, "onRenderWallConfig$1");
async function Nx(e) {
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
      f[m] = g.map((p) => {
        const v = c.get(p);
        return v ? (h = !0, v) : p;
      });
    h && await Kr(u, f);
  }
}
a(Nx, "onCreateScene");
function _x() {
  Zb();
}
a(_x, "onCanvasReady$2");
function xx() {
  return kx.run(() => {
    Hooks.on("updateWall", Ax), Hooks.on("deleteWall", Ox), Hooks.on("renderWallConfig", Mx), Hooks.on("createScene", Nx), Hooks.on("canvasReady", _x), Hooks.once("ready", () => {
      const e = game.modules.get(Ix);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: Cd,
        getBehavior: Kb,
        getAllBehaviors: ra,
        getDoorLinks: At,
        setDoorLinks: Kr,
        triggerDoor: Qb
      }, tv.info("API registered.");
    });
  });
}
a(xx, "registerDoorLinksHooks");
const Jr = "eidolon-utilities", aa = "tokenOccluder", Zm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function Ad(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of iv(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const s = At(r);
    Object.values(s).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
a(Ad, "getLinkedDoorIds");
function nv(e, t = e == null ? void 0 : e.parent) {
  var r, o, s;
  const n = Ad(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Jr, aa)) ?? ((s = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Jr]) == null ? void 0 : s[aa]) ?? {};
  return {
    enabled: i.enabled ?? Zm.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : Zm.gateByLinkedDoors)
  };
}
a(nv, "getTokenOccluderConfig");
function Px(e, t = e == null ? void 0 : e.parent) {
  const n = nv(e, t);
  if (!n.enabled) return !1;
  const i = Ad(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = Fx(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
a(Px, "isTokenOccluderActive");
function $x(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Jr}.${aa}`) || t != null && t(e, `flags.${Jr}.door-links`));
}
a($x, "touchesTokenOccluderState");
function iv(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(iv, "getSceneWalls");
function Fx(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : iv(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
a(Fx, "getSceneWall");
function Od(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
a(Od, "getTokenCenter$1");
function Dx(e) {
  const t = Od(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), s = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return Hx([
    t,
    { x: s, y: c },
    { x: l, y: c },
    { x: s, y: u },
    { x: l, y: u }
  ]);
}
a(Dx, "getTokenTestPoints");
function rv(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const s = Rx(o, t, n, i);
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
a(rv, "inspectWallIntersection");
function Rx(e, t, n, i) {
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
a(Rx, "getWallIntersection");
function Hx(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
a(Hx, "dedupePoints");
function Bx({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = Od,
  getTestPoints: o = Dx,
  inspectIntersection: s = rv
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
    const m = qx({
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
a(Bx, "evaluateTokenOcclusionState");
function qx({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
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
    const d = Ux({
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
a(qx, "evaluateViewerOcclusion");
function Ux({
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
a(Ux, "evaluateSampleOcclusion");
function jx({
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
a(jx, "applyOccludedTokenVisibility");
const Wx = "eidolon-utilities", Vl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), Md = $("token-occluders");
let Ai = null, Ui = !1, Nd = 0;
function Vx() {
  Ai = null;
}
a(Vx, "invalidateTokenOccluderCache");
function _d() {
  Vx();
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
a(_d, "refreshTokenOccluders");
function Gx(e) {
  return Ui = !!e, Md.info(`Token occluder debug ${Ui ? "enabled" : "disabled"}.`), Ui;
}
a(Gx, "setTokenOccluderDebug");
function zx() {
  return {
    debugEnabled: Ui,
    visibilityCheckCount: Nd,
    activeWallIds: $d().map((e) => e.document.id),
    visionSourceIds: Pd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
a(zx, "getTokenOccluderDebugState");
function vu() {
  var i;
  const e = Kx();
  if (!e) return !1;
  if (e[Vl]) return !0;
  const t = /* @__PURE__ */ a(function(o, ...s) {
    o(...s), eh(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(Wx, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Vl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ a(function(...o) {
    n.apply(this, o), eh(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Vl] = { mode: "direct", original: n }, !0;
}
a(vu, "patchTokenVisibilityGetter");
function ov(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
a(ov, "getOriginalTokenVisibility");
function Kx() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
a(Kx, "findRefreshVisibilityOwner");
function eh(e) {
  Nd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Ui && th(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = xd(e);
  Ui && th(e, t, n), n.occluded && jx({ token: e, occlusion: n });
}
a(eh, "applyTokenOccluderVisibility");
function xd(e) {
  return Bx({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: Pd(),
    occluderWalls: $d()
  });
}
a(xd, "evaluateTokenOcclusion");
function Pd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
a(Pd, "getVisionSources");
function $d() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Ai == null ? void 0 : Ai.sceneId) === e) return Ai.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => Px(r.document));
  return Ai = { sceneId: e, walls: t }, t;
}
a($d, "getActiveOccluderWalls");
function th(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  Md.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: Nd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
a(th, "logVisibilityCheck");
function Yx({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((s) => s.document.id),
    selectedWallIds: n.map((s) => s.document.id),
    activeOccluderWallIds: $d().map((s) => s.document.id),
    visionSourceIds: Pd().map((s) => {
      var l;
      return (l = s.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((s) => ({
      tokenId: s.document.id,
      name: s.name,
      center: Od(s),
      coreVisible: ov(s),
      isVisible: s.isVisible,
      occlusion: xd(s)
    }))
  };
  return e && Md.info("Token occluder debug report.", i), i;
}
a(Yx, "debugSelectedTokenOccluders");
const nh = "eidolon-token-occluder";
function Jx(e, t) {
  var f, h;
  const n = he(t);
  if (!n || n.querySelector(`.${nh}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = nv(i), o = Ad(i), s = `flags.${Jr}.${aa}`, l = document.createElement("fieldset");
  l.className = nh, l.innerHTML = `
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
  const c = Xx(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${s}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
a(Jx, "renderTokenOccluderWallConfig");
function Xx(e) {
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
a(Xx, "findMountPoint$1");
const Qx = "eidolon-utilities", Zx = $("token-occluders"), eP = le("token-occluders", { logger: Zx });
function tP() {
  vu(), _d();
}
a(tP, "onCanvasReady$1");
function Gl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !$x(t) || _d());
}
a(Gl, "onWallMutation$1");
function nP(e, t) {
  Jx(e, t);
}
a(nP, "onRenderWallConfig");
function ih() {
  const e = game.modules.get(Qx);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: _d,
    setDebug: Gx,
    getDebugState: zx,
    debugSelection: Yx,
    evaluateToken: /* @__PURE__ */ a((t) => xd(rh(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ a((t, n, i) => rv(iP(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ a((t) => ov(rh(t)), "getOriginalVisibility")
  });
}
a(ih, "registerApi");
function sv() {
  return eP.run(() => {
    Hooks.on("canvasReady", tP), Hooks.on("renderWallConfig", nP), Hooks.on("createWall", (e) => Gl(e)), Hooks.on("deleteWall", (e) => Gl(e)), Hooks.on("updateWall", Gl), Hooks.once("ready", () => {
      vu(), ih();
    }), game.ready && (vu(), ih());
  });
}
a(sv, "registerTokenOccluderHooks");
function rh(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(rh, "resolveToken");
function iP(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var s;
    return ((s = o.document) == null ? void 0 : s.id) === e;
  })) ?? null : null;
}
a(iP, "resolveWall");
sv();
Cd("reflect", ex);
Cd("passthru", tx);
xx();
sv();
const Xr = "eidolon-utilities", Qr = "regionalSightWall", oh = {
  enabled: !1,
  regionUuids: []
};
function hl(e) {
  var n, i, r;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Xr, Qr)) ?? ((r = (i = e == null ? void 0 : e.flags) == null ? void 0 : i[Xr]) == null ? void 0 : r[Qr]) ?? {};
  return {
    enabled: t.enabled ?? oh.enabled,
    regionUuids: av(t.regionUuids ?? t.regions ?? oh.regionUuids)
  };
}
a(hl, "getRegionalSightWallConfig");
function rP(e) {
  const t = hl(e);
  return t.enabled && t.regionUuids.length > 0;
}
a(rP, "isRegionalSightWallConfigured");
function oP(e) {
  var n, i, r, o;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.sight !== void 0 || e.dir !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return t != null && t(e, `flags.${Xr}.${Qr}`) ? !0 : !!((o = (r = e.flags) == null ? void 0 : r[Xr]) != null && o[Qr]);
}
a(oP, "touchesRegionalSightWallState");
function av(e) {
  const t = Array.isArray(e) ? e : typeof e == "string" ? e.split(",") : [], n = /* @__PURE__ */ new Set(), i = [];
  for (const r of t) {
    if (Array.isArray(r))
      throw new TypeError("Regional sight wall regionUuids must be a flat string array.");
    const o = String(r ?? "").trim();
    !o || n.has(o) || (n.add(o), i.push(o));
  }
  return i;
}
a(av, "normalizeRegionUuids");
function lv(e, t, {
  fromUuidSyncFn: n = globalThis.fromUuidSync,
  cache: i = null
} = {}) {
  if (!e || !Array.isArray(t) || t.length === 0) return !1;
  let r = null;
  i && (r = i.get(e), r || (r = /* @__PURE__ */ new Map(), i.set(e, r)));
  for (const o of t) {
    const s = lP(e), l = r == null ? void 0 : r.get(o);
    if ((l == null ? void 0 : l.signature) === s) {
      if (l.inside) return !0;
      continue;
    }
    const c = sP(o, n), u = aP(e, c);
    if (r == null || r.set(o, { signature: s, inside: u }), u) return !0;
  }
  return !1;
}
a(lv, "isTokenInsideAnyRegion");
function sP(e, t = globalThis.fromUuidSync) {
  if (!e || typeof t != "function") return null;
  try {
    return t(e) ?? null;
  } catch {
    return null;
  }
}
a(sP, "resolveRegionDocument");
function aP(e, t) {
  var o, s, l;
  if (!e || !t) return !1;
  const n = t.object ?? t;
  if ((o = e.document) != null && o.parent && t.parent && e.document.parent !== t.parent) return !1;
  const i = cv(e);
  if (typeof e.testInsideRegion == "function")
    try {
      if (e.testInsideRegion(n, i)) return !0;
    } catch {
    }
  const r = cP(e, i);
  if (!r) return !1;
  try {
    if ((l = (s = n == null ? void 0 : n.polygonTree) == null ? void 0 : s.testPoint) != null && l.call(s, r) || Array.isArray(n == null ? void 0 : n.polygons) && n.polygons.some((c) => {
      var u;
      return (u = c == null ? void 0 : c.contains) == null ? void 0 : u.call(c, r.x, r.y);
    }))
      return sh(n, e);
  } catch {
    return !1;
  }
  return !1;
}
a(aP, "isTokenInsideRegion");
function cv(e) {
  var t, n, i;
  return {
    x: Number(e.x ?? ((t = e.document) == null ? void 0 : t.x) ?? 0),
    y: Number(e.y ?? ((n = e.document) == null ? void 0 : n.y) ?? 0),
    elevation: Number(((i = e.document) == null ? void 0 : i.elevation) ?? e.elevation ?? 0)
  };
}
a(cv, "getTokenPosition");
function lP(e) {
  var i, r;
  const t = cv(e);
  return `${((r = (i = e == null ? void 0 : e.document) == null ? void 0 : i.parent) == null ? void 0 : r.id) ?? ""}:${t.x}:${t.y}:${t.elevation}`;
}
a(lP, "getTokenMembershipSignature");
function cP(e, t) {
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
a(cP, "getTokenCenterPoint");
function sh(e, t) {
  var o, s, l, c, u;
  const n = Number(((o = t.document) == null ? void 0 : o.elevation) ?? t.elevation ?? 0), i = ah(e.bottom ?? ((l = (s = e.document) == null ? void 0 : s.elevation) == null ? void 0 : l.bottom)), r = ah(e.top ?? ((u = (c = e.document) == null ? void 0 : c.elevation) == null ? void 0 : u.top));
  return !(i != null && n < i || r != null && n > r);
}
a(sh, "elevationMatches");
function ah(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(ah, "toFiniteNumber$1");
const uP = "eidolon-utilities", lh = Symbol("eidolonRegionalSightWallsPatch"), ch = Symbol("eidolonRegionalSightWallsLevelsPatch"), Ei = $("regional-sight-walls");
let ji = !1, uv = 0, Fd = /* @__PURE__ */ new WeakMap();
const uh = /* @__PURE__ */ new Set();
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
  Fd = /* @__PURE__ */ new WeakMap();
}
a(Pr, "clearRegionalSightWallCache");
function dP(e) {
  return ji = !!e, Ei.info(`Regional sight wall debug ${ji ? "enabled" : "disabled"}.`), ji;
}
a(dP, "setRegionalSightWallDebug");
function fP() {
  return {
    debugEnabled: ji,
    edgeCheckCount: uv,
    configuredWallIds: yP().map((e) => {
      var t;
      return ((t = e.document) == null ? void 0 : t.id) ?? e.id;
    }).filter(Boolean)
  };
}
a(fP, "getRegionalSightWallDebugState");
function Su() {
  const e = SP(), t = e == null ? void 0 : e.prototype;
  if (!t || typeof t._testEdgeInclusion != "function") return !1;
  if (!t[lh]) {
    const n = t._testEdgeInclusion;
    t._testEdgeInclusion = /* @__PURE__ */ a(function(r, o, ...s) {
      const l = n.call(this, r, o, ...s);
      return l && (dv({
        polygon: this,
        edge: r,
        edgeTypes: o,
        coreIncluded: l
      }) ? l : !1);
    }, "patchedRegionalSightWallEdgeInclusion"), t[lh] = { original: n }, Ei.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion.");
  }
  return mP(), !0;
}
a(Su, "patchRegionalSightWalls");
function mP() {
  var n, i, r;
  const e = (r = (i = (n = globalThis.CONFIG) == null ? void 0 : n.Levels) == null ? void 0 : i.handlers) == null ? void 0 : r.SightHandler;
  if (!e || typeof e.shouldIgnoreWall != "function") return !1;
  if (e[ch]) return !0;
  const t = e.shouldIgnoreWall;
  return e.shouldIgnoreWall = /* @__PURE__ */ a(function(s, l, c, u, ...d) {
    const f = t.call(this, s, l, c, u, ...d);
    return f || (hP({ wall: s, collisionType: l, options: c, edge: u }) ? !0 : f);
  }, "patchedLevelsRegionalSightWallIgnore"), e[ch] = { original: t }, Ei.debug("Patched Levels SightHandler.shouldIgnoreWall."), !0;
}
a(mP, "patchLevelsRegionalSightWalls");
function hP({
  wall: e,
  collisionType: t,
  options: n = {},
  edge: i = null,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Fd
} = {}) {
  var f;
  if (!vP(t)) return !1;
  const s = Dd(i) ?? (e == null ? void 0 : e.document) ?? e ?? null, l = Rd(s);
  if (!(l != null && l.configured)) return !1;
  const c = gP(n), u = l.config, d = lv(c, u.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ei.debug("Levels regional sight wall check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (i == null ? void 0 : i.id) ?? null,
    viewerTokenId: ((f = c == null ? void 0 : c.document) == null ? void 0 : f.id) ?? (c == null ? void 0 : c.id) ?? null,
    viewerInRegion: d,
    regionUuids: u.regionUuids
  }), !d;
}
a(hP, "shouldIgnoreRegionalSightWallForLevels");
function dv({
  polygon: e,
  edge: t,
  edgeTypes: n = null,
  coreIncluded: i = !0,
  fromUuidSyncFn: r = globalThis.fromUuidSync,
  cache: o = Fd
} = {}) {
  var f;
  if (uv += 1, !i) return !1;
  if (!pP(e, n)) return !0;
  const s = Dd(t), l = Rd(s);
  if (!(l != null && l.configured)) return !0;
  const c = l.config, u = fv(e), d = lv(u, c.regionUuids, { fromUuidSyncFn: r, cache: o });
  return ji && Ei.debug("Regional sight wall edge check.", {
    wallId: (s == null ? void 0 : s.id) ?? (s == null ? void 0 : s._id) ?? (t == null ? void 0 : t.id) ?? null,
    viewerTokenId: ((f = u == null ? void 0 : u.document) == null ? void 0 : f.id) ?? (u == null ? void 0 : u.id) ?? null,
    viewerInRegion: d,
    regionUuids: c.regionUuids
  }), d;
}
a(dv, "shouldIncludeRegionalSightWallEdge");
function fv(e) {
  var i, r;
  const t = ((i = e == null ? void 0 : e.config) == null ? void 0 : i.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (r = n == null ? void 0 : n.object) != null && r.document ? n.object : null;
}
a(fv, "resolveViewerTokenFromPolygon");
function gP(e = {}) {
  var i, r, o, s;
  const t = ((r = (i = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : i.config) == null ? void 0 : r.source) ?? ((o = e == null ? void 0 : e.sourcePolygon) == null ? void 0 : o.source) ?? (e == null ? void 0 : e.source) ?? null, n = (t == null ? void 0 : t.object) ?? (t == null ? void 0 : t.token) ?? t;
  return n != null && n.document ? n : (s = n == null ? void 0 : n.object) != null && s.document ? n.object : null;
}
a(gP, "resolveViewerTokenFromLevelsOptions");
function Dd(e) {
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
a(Dd, "resolveWallDocumentFromEdge");
function pP(e, t = null) {
  var r, o, s;
  const n = ((r = e == null ? void 0 : e.config) == null ? void 0 : r.type) ?? (e == null ? void 0 : e.type) ?? ((s = (o = e == null ? void 0 : e.config) == null ? void 0 : o.source) == null ? void 0 : s.sourceType) ?? null;
  if (n === "sight") return !0;
  if (n && n !== "sight") return !1;
  const i = t && typeof t == "object" ? Object.keys(t) : [];
  return i.length === 0 ? !1 : dh(t.sight) && !i.some((l) => l !== "sight" && dh(t[l]));
}
a(pP, "isSightPolygon");
function yP() {
  var e;
  return (((e = canvas == null ? void 0 : canvas.walls) == null ? void 0 : e.placeables) ?? []).filter((t) => {
    var n;
    return !!((n = Rd(t.document)) != null && n.configured);
  });
}
a(yP, "getConfiguredRegionalSightWalls");
function Rd(e) {
  try {
    const t = hl(e);
    return {
      config: t,
      configured: t.enabled && t.regionUuids.length > 0
    };
  } catch (t) {
    return bP(e, t), null;
  }
}
a(Rd, "getRegionalSightWallRuntimeConfig");
function bP(e, t) {
  var r, o;
  const n = (e == null ? void 0 : e.uuid) ?? (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? "unknown-wall";
  if (uh.has(n)) return;
  uh.add(n);
  const i = `Invalid regional sight wall config on ${n}; treating it as a normal wall until the flag data is fixed.`;
  Ei.error(i, t), (o = (r = ui == null ? void 0 : ui.notifications) == null ? void 0 : r.error) == null || o.call(r, i);
}
a(bP, "reportInvalidRegionalSightWallConfig");
function dh(e) {
  return e ? typeof e == "number" ? e > 0 : typeof e == "object" && "mode" in e ? Number(e.mode) > 0 : !!e : !1;
}
a(dh, "isEdgeTypeActive");
function vP(e) {
  return e === 0 || e === "sight";
}
a(vP, "isLevelsSightCollision");
function SP() {
  var e, t, n, i, r, o;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.geometry) == null ? void 0 : n.ClockwiseSweepPolygon) ?? ((o = (r = (i = globalThis.CONFIG) == null ? void 0 : i.Canvas) == null ? void 0 : r.polygonBackends) == null ? void 0 : o.sight) ?? globalThis.ClockwiseSweepPolygon ?? null;
}
a(SP, "getClockwiseSweepPolygonClass");
const TP = {
  refresh: Zr,
  clearCache: Pr,
  setDebug: dP,
  getDebugState: fP,
  getConfig: hl,
  isConfigured: rP,
  shouldIncludeEdge: dv,
  resolveViewerToken: fv,
  resolveWallDocument: Dd
};
function fh() {
  var t, n;
  const e = (n = (t = game == null ? void 0 : game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, uP);
  e && (e.api || (e.api = {}), e.api.regionalSightWalls = TP);
}
a(fh, "registerRegionalSightWallsApi");
function EP(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = Hd(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, s = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${s}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: s, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
a(EP, "buildRegionIndex");
function Hd(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Hd, "buildFolderPath");
function wP(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
a(wP, "filterRegionIndex");
function CP(e, {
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
a(CP, "buildRegionGroups");
function LP(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
a(LP, "parseRegionUuid");
function IP(e, t) {
  var o, s, l;
  const n = LP(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (s = i.regions) == null ? void 0 : s.get) == null ? void 0 : l.call(s, n.regionId)) ?? null : null;
}
a(IP, "resolveRegionUuid");
function mv(e, t, n, i = {}) {
  const { onSelect: r = null, resetAfterSelect: o = !1 } = i, s = e.querySelector('input[type="hidden"]'), l = e.querySelector(".eidutil-region-search"), c = e.querySelector(".eidutil-region-uuid"), u = e.querySelector(".eidutil-region-mode"), d = e.querySelector(".eidutil-region-clear"), f = e.querySelector(".eidutil-region-dropdown");
  if (!s || !l || !c || !u || !f) return;
  let h = null, m = l.value || "", g = !1;
  const p = /* @__PURE__ */ a(() => (h || (h = EP(game.scenes)), h), "ensureIndex"), v = /* @__PURE__ */ a((w) => {
    const L = p(), A = wP(L, w);
    if (A.length === 0) {
      f.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const N = CP(A, {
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
  }, "closeDropdown"), T = /* @__PURE__ */ a((w, L) => {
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
    const A = L.dataset.uuid, N = L.textContent.trim(), x = p().find((F) => F.uuid === A);
    T(A, x ? `${x.regionName} — ${x.sceneName}` : N);
  }), d && d.addEventListener("click", (w) => {
    w.preventDefault(), T("", ""), c.value = "", l.focus();
  });
  const E = /* @__PURE__ */ a((w) => {
    g = w, l.style.display = w ? "none" : "", c.style.display = w ? "" : "none", f.style.display = "none", u.querySelector("i").className = w ? "fa-solid fa-search" : "fa-solid fa-keyboard", u.title = w ? "Switch to search" : "Switch to UUID paste", w ? (c.value = s.value, c.focus(), c.select()) : (l.value = m, l.focus(), l.select());
  }, "setMode");
  u.addEventListener("click", (w) => {
    w.preventDefault(), E(!g);
  });
  const k = /* @__PURE__ */ a(() => {
    const w = c.value.trim();
    if (!w) {
      T("", "");
      return;
    }
    const L = IP(w, game.scenes);
    if (L) {
      const A = L.parent;
      T(w, `${L.name} — ${(A == null ? void 0 : A.name) || "?"}`), c.value = w;
    } else
      c.classList.add("eidutil-region-uuid-error"), setTimeout(() => c.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  c.addEventListener("keydown", (w) => {
    w.key === "Enter" ? (w.preventDefault(), k()) : w.key === "Escape" && c.blur();
  }), c.addEventListener("blur", k), l.addEventListener("keydown", (w) => {
    if (w.key === "Escape")
      S(), l.blur();
    else if (w.key === "Enter") {
      w.preventDefault();
      const L = f.querySelector(".eidutil-region-option");
      L && L.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
a(mv, "activateRegionPicker");
const eo = ["left", "right", "up", "down"], Tu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Eu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, kP = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, AP = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function hv(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
a(hv, "detectDirection");
function gv(e, t) {
  return yv(e, t == null ? void 0 : t.ENTER, "first");
}
a(gv, "findEnterSegment");
function pv(e, t) {
  return yv(e, t == null ? void 0 : t.EXIT, "last");
}
a(pv, "findExitSegment");
function OP(e, t, n, i) {
  const r = MP(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? gv(e, i) : pv(e, i);
  if (!o) return !1;
  const s = hv(o.from, o.to);
  return n === "enter" ? r.has(AP[s]) : r.has(s);
}
a(OP, "matchesDirection");
function MP(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => eo.includes(n)));
}
a(MP, "parseDirectionSet");
function yv(e, t, n) {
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
a(yv, "findMovementSegment");
function bv(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
a(bv, "getRegionPickerDisplayLabel");
function vv({ name: e, uuid: t = "", displayLabel: n = "", escape: i, disabled: r = !1 }) {
  return `<input type="hidden"${e ? ` name="${i(e)}"` : ""}${r ? " disabled" : ""} value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
a(vv, "buildRegionPickerInputHtml");
function NP({ name: e, currentValue: t = "", escape: n }) {
  const i = _P(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Eu[c]}"></i> <span>${Tu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", s = i.length >= eo.length ? ' style="display:none"' : "", l = eo.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Eu[c]}"></i> ${Tu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${s}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
a(NP, "buildDirectionPillsInputHtml");
function _P(e) {
  return e ? e.split(",").filter((t) => eo.includes(t)) : [];
}
a(_P, "getSelectedDirections");
function xP(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
  return (Array.isArray(e) ? e : []).map((i) => ({
    uuid: i,
    label: bv(i, { fromUuidSyncFn: t }) || i
  }));
}
a(xP, "buildRegionEntries");
function Sv({ uuid: e, label: t, escape: n = ke }) {
  return `<span class="eidutil-pill" data-uuid="${n(e)}"><i class="fa-solid fa-draw-polygon"></i> <span>${n(t || e)}</span><a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a></span>`;
}
a(Sv, "buildRegionPillHtml");
function PP({ name: e, entries: t = [], escape: n = ke }) {
  const i = t.map((r) => `<option value="${n(r.uuid)}" selected>${n(r.label || r.uuid)}</option>`).join("");
  return `<select class="eidutil-rsw-uuids" name="${n(e)}" multiple style="display:none">${i}</select>`;
}
a(PP, "buildHiddenRegionSelectHtml");
function $P({ selectName: e, entries: t = [], escape: n = ke }) {
  const i = t.map((l) => Sv({ uuid: l.uuid, label: l.label, escape: n })).join(""), r = PP({ name: e, entries: t, escape: n }), o = t.length > 0 ? ' style="display:none"' : "", s = '<div class="eidutil-region-picker">' + vv({ name: "", uuid: "", displayLabel: "", escape: n, disabled: !0 }) + "</div>";
  return r + `<div class="eidutil-rsw-pills"><span class="eidutil-pill-empty-hint"${o}>No regions selected</span>` + i + `</div><div class="eidutil-rsw-add">${s}</div>`;
}
a($P, "buildRegionMultiSelectHtml");
function FP(e, { currentSceneId: t, currentSceneFolder: n } = {}) {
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
    av([...m, f]).length !== m.length && (r.insertAdjacentHTML("beforeend", Sv({ uuid: f, label: h })), c(), u());
  }, "addRegion");
  r.addEventListener("click", (f) => {
    var m;
    const h = f.target.closest(".eidutil-pill-remove");
    h && (f.preventDefault(), (m = h.closest(".eidutil-pill")) == null || m.remove(), c(), u());
  }), mv(s, t, n, {
    onSelect: d,
    resetAfterSelect: !0
  }), c(), u();
}
a(FP, "activateRegionMultiSelect");
const mh = "eidolon-regional-sight-wall";
function DP(e, t) {
  var g, p;
  const n = he(t);
  if (!n || n.querySelector(`.${mh}`)) return;
  const i = e.document ?? ((g = e.object) == null ? void 0 : g.document) ?? e.object;
  if (!i) return;
  const r = hl(i), o = `flags.${Xr}.${Qr}`, s = xP(r.regionUuids), l = r.enabled ? "" : " eidutil-rsw-disabled", c = document.createElement("fieldset");
  c.className = mh, c.insertAdjacentHTML(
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
			<div class="eidutil-rsw-control">${$P({ selectName: `${o}.regionUuids`, entries: s })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
  );
  const u = RP(n);
  if (!u) return;
  u.appendChild(c);
  const d = i.parent, f = c.querySelector(".eidutil-rsw-control");
  f && FP(f, {
    currentSceneId: d == null ? void 0 : d.id,
    currentSceneFolder: Hd(d == null ? void 0 : d.folder)
  });
  const h = c.querySelector(`input[name="${o}.enabled"]`), m = c.querySelector(".eidutil-rsw-regions");
  h == null || h.addEventListener("change", () => {
    m == null || m.classList.toggle("eidutil-rsw-disabled", !h.checked);
  }), (p = e.setPosition) == null || p.call(e, { height: "auto" });
}
a(DP, "renderRegionalSightWallConfig");
function RP(e) {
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
a(RP, "findMountPoint");
const HP = $("regional-sight-walls"), BP = le("regional-sight-walls", { logger: HP });
function qP() {
  Su(), Zr();
}
a(qP, "onCanvasReady");
function zl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !oP(t) || Zr());
}
a(zl, "onWallMutation");
function UP() {
  return BP.run(() => {
    Hooks.on("canvasReady", qP), Hooks.on("renderWallConfig", DP), Hooks.on("createWall", (e) => zl(e)), Hooks.on("deleteWall", (e) => zl(e)), Hooks.on("updateWall", zl), Hooks.on("updateToken", () => {
      Pr();
    }), Hooks.on("updateRegion", () => {
      Pr(), Zr();
    }), Hooks.on("deleteRegion", () => {
      Pr(), Zr();
    }), Hooks.once("ready", () => {
      Su(), fh();
    }), game.ready && (Su(), fh());
  });
}
a(UP, "registerRegionalSightWallHooks");
UP();
const gl = "eidolon-utilities", Tv = "sceneLinks";
function Ye(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[Tv]) ?? [];
}
a(Ye, "getSceneLinks");
function pl(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${Tv}`]: t }, n);
}
a(pl, "setSceneLinks");
function la(e, { label: t, target: n }, i = {}) {
  const r = Ye(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : pl(e, [...r, { label: t, target: n }], i);
}
a(la, "addSceneLink");
function to(e, t, n = {}) {
  const i = Ye(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : pl(e, r, n);
}
a(to, "removeSceneLink");
function jP(e, t) {
  const n = t.toLowerCase();
  return Ye(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
a(jP, "findLinkByLabel");
function WP(e, t, n, i = {}) {
  const o = Ye(e).map((s) => s.target === t ? { ...s, label: n } : s);
  return pl(e, o, i);
}
a(WP, "updateLinkLabel");
const Ev = "syncLinkedCriteria";
function Bd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[gl]) == null ? void 0 : n[Ev]) === !0;
}
a(Bd, "getSyncLinkedCriteria");
function wv(e, t, n = {}) {
  return e.update({ [`flags.${gl}.${Ev}`]: !!t }, n);
}
a(wv, "setSyncLinkedCriteria");
function fr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
a(fr, "resolveScene$1");
async function Cv(e) {
  const t = fr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
a(Cv, "navigateToLink");
let bi = !1;
function VP() {
  return bi;
}
a(VP, "isSyncing");
async function GP(e, t, n, i) {
  bi = !0;
  try {
    await la(e, { label: n, target: t.id }), await la(t, { label: i, target: e.id });
  } finally {
    bi = !1;
  }
}
a(GP, "addBidirectionalLink");
async function zP(e, t) {
  bi = !0;
  try {
    await to(e, t.id), await to(t, e.id);
  } finally {
    bi = !1;
  }
}
a(zP, "removeBidirectionalLink");
async function KP(e) {
  bi = !0;
  try {
    for (const t of game.scenes)
      Ye(t).some((i) => i.target === e) && await to(t, e);
  } finally {
    bi = !1;
  }
}
a(KP, "cleanupDanglingLinks");
let Kl = !1;
async function YP(e, t) {
  if (Kl || !Bd(e)) return;
  const n = Ye(e);
  if (!n.length) return;
  Kl = !0;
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
      Object.keys(l).length > 0 && await Qu(l, o);
    }
  } finally {
    Kl = !1;
  }
  if (i.length > 0) {
    const r = i.map((s) => `${s.label}: "${s.value}" not available for ${s.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
a(YP, "onCriteriaStateApplied");
function JP({
  currentScene: e,
  scenes: t,
  localizeFn: n = C
} = {}) {
  const i = XP(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: QP(n)
  };
}
a(JP, "buildAddLinkContext");
function XP(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Lv(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
a(XP, "buildSceneGroups");
function Lv(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
a(Lv, "getFolderPath");
function QP(e) {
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
a(QP, "buildAddLinkLabels");
async function ZP({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = fr,
  addLink: s = la,
  addBidirectional: l = GP,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, p;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await s(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((p = c == null ? void 0 : c.warn) == null || p.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
a(ZP, "submitSceneLink");
function e$({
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
  }, "positionDropdown"), m = t$(d), g = /* @__PURE__ */ a((T) => {
    const E = (T || "").toLowerCase().trim();
    if (!E) {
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
      let A = !1;
      for (const N of w.options) {
        const F = N.textContent.toLowerCase().includes(E) || L.includes(E);
        N.style.display = F ? "" : "none", F && (A = !0);
      }
      w.groupEl.style.display = A ? "" : "none", w._hasVisible = A;
    }
    const k = [...m].sort((w, L) => {
      if (w._hasVisible !== L._hasVisible) return w._hasVisible ? -1 : 1;
      const A = pc(n, w.folderPath), N = pc(n, L.folderPath);
      return A !== N ? N - A : w.folderPath.localeCompare(L.folderPath);
    });
    for (const w of k) {
      u.appendChild(w.groupEl);
      for (const L of w.options)
        u.appendChild(L);
    }
  }, "filter"), p = /* @__PURE__ */ a(() => {
    requestAnimationFrame(() => {
      const T = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      T && T.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), v = /* @__PURE__ */ a(() => {
    g(s.value === f ? "" : s.value), h(), u.style.display = "block", p(), setTimeout(() => {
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
    g(s.value), h(), u.style.display = "block", s.value.trim() || p();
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
a(e$, "activateScenePicker");
function t$(e) {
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
a(t$, "buildDropdownGroupIndex");
const hh = "eidolon-utilities";
var Fh, bn, nr, Fo, si, Ha, ir, ft, Iv, kv, xr, Ba;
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
      (await ZP({
        sourceScene: y(this, bn),
        targetId: o,
        label: s,
        addReverse: l,
        reverseLabel: c
      })).success && (y(this, nr) && y(this, nr).call(this), this.close());
    }, "#onSubmit"));
    I(this, bn, i ?? null), I(this, nr, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return JP({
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
        h.preventDefault(), M(this, ft, Iv).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    e$({
      root: r,
      hiddenTarget: o,
      currentFolder: Lv(y(this, bn)),
      onSelect: /* @__PURE__ */ a((f) => {
        I(this, ir, f);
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
    u && u.addEventListener("submit", y(this, Ba)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    M(this, ft, xr).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
bn = new WeakMap(), nr = new WeakMap(), Fo = new WeakMap(), si = new WeakMap(), Ha = new WeakMap(), ir = new WeakMap(), ft = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
Iv = /* @__PURE__ */ a(function(n) {
  I(this, Fo, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && y(this, ir) && (r.value = y(this, ir)), M(this, ft, xr).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const s = o.value.trim();
      r.value = s.startsWith("Scene.") ? s.slice(6) : s;
    }
    M(this, ft, xr).call(this);
  } else n === "sidebar" && M(this, ft, kv).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
kv = /* @__PURE__ */ a(function() {
  var d;
  M(this, ft, xr).call(this);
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
    g && (f.preventDefault(), f.stopPropagation(), I(this, Ha, m), s && (s.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), I(this, si, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), xr = /* @__PURE__ */ a(function() {
  y(this, si) && (y(this, si).call(this), I(this, si, null));
}, "#cleanupSidebar"), Ba = new WeakMap(), a(Rt, "AddLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${hh}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Fh = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Fh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${hh}/templates/scene-links-add.html`
  }
});
let wu = Rt;
const gh = "eidolon-utilities";
var Dh, Do, vn, rr, qa;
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
      r && (await WP(y(this, Do), y(this, vn).target, r), y(this, rr) && y(this, rr).call(this), this.close());
    }, "#onSubmit"));
    I(this, Do, i ?? null), I(this, vn, r ?? null), I(this, rr, typeof o == "function" ? o : null);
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
    o && o.addEventListener("submit", y(this, qa)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
Do = new WeakMap(), vn = new WeakMap(), rr = new WeakMap(), qa = new WeakMap(), a(Ht, "EditLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${gh}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Dh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : Dh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${gh}/templates/scene-links-edit.html`
  }
});
let Cu = Ht;
const ph = "eidolon-utilities";
var Rh, ai, Sn, or, Ua;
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
      const r = ((s = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : s.checked) ?? !1, o = fr(y(this, Sn));
      r && o ? await zP(y(this, ai), o) : await to(y(this, ai), y(this, Sn)), y(this, or) && y(this, or).call(this), this.close();
    }, "#onSubmit"));
    I(this, ai, i ?? null), I(this, Sn, r ?? null), I(this, or, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = fr(y(this, Sn)), i = n ? Ye(n).some((r) => {
      var o;
      return r.target === ((o = y(this, ai)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? y(this, Sn) ?? "",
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
    o && o.addEventListener("submit", y(this, Ua)), (s = r.querySelector('[data-action="cancel"]')) == null || s.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
ai = new WeakMap(), Sn = new WeakMap(), or = new WeakMap(), Ua = new WeakMap(), a(Bt, "RemoveLinkApplication"), U(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${ph}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Rh = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : Rh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${ph}/templates/scene-links-remove.html`
  }
});
let Lu = Bt;
const n$ = "eidolon-utilities", i$ = `modules/${n$}/templates/scene-links-tab.html`, os = $("scene-links.config-tab"), r$ = {
  log: os.debug.bind(os),
  group: os.debug.bind(os),
  groupEnd: /* @__PURE__ */ a(() => {
  }, "groupEnd")
}, o$ = vi(wu), s$ = vi(Cu), a$ = vi(Lu), l$ = Wu({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ a(() => C("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: Ae,
  isApplicable: /* @__PURE__ */ a(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ a(({ app: e, tab: t, scene: n }) => u$(e, t, n), "renderContent"),
  logger: r$
});
function c$() {
  return l$.register();
}
a(c$, "registerSceneLinksConfigTab");
function u$(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : Ae(e);
  yl(e, t, i);
}
a(u$, "renderLinksTab");
async function yl(e, t, n) {
  var c, u, d;
  const i = n ?? Ae(e);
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
  const l = await s(i$, {
    description: C("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Bd(i),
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
  t.innerHTML = l, d$(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
a(yl, "renderLinksTabContent");
function d$(e, t, n) {
  const i = n ?? Ae(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((s) => {
    s.addEventListener("click", (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && Cv(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      if (!c) return;
      const u = Ye(i).find((d) => d.target === c);
      u && await h$(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((s) => {
    s.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = s.dataset.target;
      c && await m$(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (s) => {
    s.preventDefault(), await f$(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", wv(i, o.checked);
  });
}
a(d$, "bindTabEvents");
function f$(e, t, n) {
  e._eidolonActiveTab = "scene-links", o$({
    scene: n,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(f$, "openAddDialog");
function m$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", a$({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(m$, "openRemoveDialog");
function h$(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", s$({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ a(() => {
      e._eidolonActiveTab = "scene-links", yl(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
a(h$, "openEditDialog");
const g$ = "eidolon-utilities", Av = $("scene-links"), p$ = le("scene-links", { logger: Av });
function y$(e) {
  VP() || KP(e.id);
}
a(y$, "onDeleteScene");
function b$() {
  return p$.run(() => {
    c$(), Hooks.on("deleteScene", y$), Hooks.on("eidolon-utilities.criteriaStateApplied", YP), Hooks.once("ready", () => {
      const e = game.modules.get(g$);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ye,
        setSceneLinks: pl,
        addSceneLink: la,
        removeSceneLink: to,
        findLinkByLabel: jP,
        navigateToLink: Cv,
        getSyncLinkedCriteria: Bd,
        setSyncLinkedCriteria: wv
      }, Av.info("API registered.");
    });
  });
}
a(b$, "registerSceneLinksHooks");
b$();
const $n = "application/x-foundry-region-shape";
function v$({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
a(v$, "serializeShapeDragPayload");
function S$(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
a(S$, "parseShapeDragPayload");
function T$({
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
  const l = e.sourceRegionUuid === t, c = yh(i, n.length);
  if (l && !r && (c === s || c === s + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(s, 1);
    const h = yh(i, f.length), m = s < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: s } : null
  };
}
a(T$, "createShapeDropPlan");
function yh(e, t) {
  return e === -1 ? t : e;
}
a(yh, "resolveInsertIndex");
const bh = ["rs-shape--insert-before", "rs-shape--insert-after"], vh = ["is-dragging", "rs-drop-over"];
function qd(e = document) {
  for (const t of e.querySelectorAll(bh.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...bh);
}
a(qd, "clearAllShapeDragIndicators");
function Ov(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
a(Ov, "setShapeDragContainersActive");
function E$(e, t = document) {
  qd(t), Ov(e, !1);
  for (const n of t.querySelectorAll(vh.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...vh);
}
a(E$, "cleanupShapeDragClasses");
function w$(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
a(w$, "ensureShapeDragHandle");
function Sh(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
a(Sh, "computeShapeDropMode");
function C$(e, t) {
  qd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
a(C$, "markShapeInsertPosition");
const Ud = /* @__PURE__ */ new Map();
function Th() {
  return Array.from(Ud.values(), (e) => e.container);
}
a(Th, "trackedContainers");
async function Eh(e, t, n) {
  const i = S$(e.dataTransfer.getData($n)), r = T$({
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
a(Eh, "handleShapeDrop");
function L$(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, s = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of s) {
    const c = Number(l.dataset.shapeIndex);
    w$(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = v$({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData($n, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), Ov(Th(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes($n) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", C$(l, Sh(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), qd(), !d.dataTransfer.types.includes($n)) return;
      const h = Sh(l, d.clientY) === "before" ? c : c + 1;
      Eh(d, i, h);
    }), l.addEventListener("dragend", () => {
      E$(Th());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes($n) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes($n) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes($n) && Eh(l, i, -1);
  }), Ud.set(i.uuid, { app: e, container: o });
}
a(L$, "injectShapeDragHandles");
function I$(e) {
  const t = e.document;
  t && Ud.delete(t.uuid);
}
a(I$, "cleanupShapeDrag");
function Iu(e) {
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
a(Iu, "walkClipperPolyTree");
const k$ = 32;
function A$(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
a(A$, "polygonToPath");
function O$(e, t, n) {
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
a(O$, "rectangleToPath");
function M$(e, t, n, i) {
  const { x: r, y: o, radius: s } = e, l = r * t, c = o * t, u = s * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
a(M$, "circleToPath");
function N$(e, t, n, i) {
  const { x: r, y: o, radiusX: s, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = s * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), p = Math.sin(m), v = [];
  for (let b = 0; b < i; b++) {
    const S = 2 * Math.PI * b / i, T = Math.cos(S) * f, E = Math.sin(S) * h;
    v.push(new n.IntPoint(Math.round(u + g * T - p * E), Math.round(d + p * T + g * E)));
  }
  return v;
}
a(N$, "ellipseToPath");
function ku(e, t, n, i = {}) {
  const r = i.vertexCount ?? k$;
  switch (e.type) {
    case "polygon":
      return A$(e.points, t, n);
    case "rectangle":
      return O$(e, t, n);
    case "circle":
      return M$(e, t, n, r);
    case "ellipse":
      return N$(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
a(ku, "shapeToClipperPath");
function Mv(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
a(Mv, "clipperPathToPolygonShape");
const _$ = 100, x$ = 32;
function Nv(e, t, n = {}) {
  const i = n.scalingFactor ?? _$, r = n.vertexCount ?? x$, o = [], s = [];
  for (const h of e)
    h.hole ? s.push(h) : o.push(h);
  if (o.length <= 1 && s.length === 0 || o.length === 0) return null;
  const l = [];
  for (const h of o)
    l.push(ku(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(l, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (s.length > 0) {
    const h = [];
    for (const { path: S, hole: T } of Iu(u))
      T || h.push(S);
    const m = [];
    for (const S of s) {
      const T = ku(S, i, t, { vertexCount: r });
      t.Clipper.Orientation(T) || T.reverse(), m.push(T);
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
  for (const { path: h, hole: m } of Iu(d))
    f.push(Mv(h, i, m));
  return f;
}
a(Nv, "mergeShapes");
function P$(e, t) {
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
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Nv(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
a(P$, "injectMergeButton");
var Hh, hr, _v, xv;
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
    super._onRender(n, i), M(this, hr, _v).call(this);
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
hr = new WeakSet(), _v = /* @__PURE__ */ a(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, hr, xv).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), xv = /* @__PURE__ */ a(async function() {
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
      /* @__PURE__ */ new Set([...((Hh = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : Hh.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
let Au = Ue;
function Pv(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(ku(o, t, n, { vertexCount: i }));
  return r;
}
a(Pv, "nonHoleShapePaths");
function wh(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
a(wh, "unionClipperPaths");
function $$(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const s = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > s);
}
a($$, "clipperPathsHaveAreaIntersection");
function F$(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
a(F$, "subtractClipperPathsToPolyTree");
function D$(e) {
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
a(D$, "regionShapesBBox");
function R$(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
a(R$, "bboxesOverlap");
const $v = 100, Fv = 32;
function H$(e, t, n = {}) {
  const i = n.scalingFactor ?? $v, r = n.vertexCount ?? Fv, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = D$(c);
    if (!u) continue;
    const d = Pv(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const s = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      R$(o[l].bbox, o[c].bbox) && $$(o[l].paths, o[c].paths, t, i) && (s.add(o[l].region), s.add(o[c].region));
  return [...s];
}
a(H$, "findOverlappingRegions");
function B$(e, t, n = {}) {
  const i = n.scalingFactor ?? $v, r = n.vertexCount ?? Fv;
  let o = [];
  const s = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Pv(u, i, t, r);
    if (l === 0) {
      o = wh(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = F$(d, o, t), h = [];
    for (const { path: g, hole: p } of Iu(f))
      h.push(Mv(g, i, p));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    s.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = wh(m, t);
  }
  return s;
}
a(B$, "resolveOverlaps");
var Bh, Yt, Tn, It, Nn, Dv, Rv, Hv;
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
    O(this, Tn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    O(this, It, null);
    I(this, Yt, [...n.regions ?? []]);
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
        excluded: y(this, Tn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, Nn, Dv).call(this);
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
    const i = H$(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new je({ regions: i }).render(!0);
  }
};
Yt = new WeakMap(), Tn = new WeakMap(), It = new WeakMap(), Nn = new WeakSet(), Dv = /* @__PURE__ */ a(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, Nn, Rv).call(this, i);
  for (const s of n.querySelectorAll("[data-action='toggle-exclude']"))
    s.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(s.dataset.index), u = y(this, Yt)[c];
      u && (y(this, Tn).has(u.id) ? y(this, Tn).delete(u.id) : y(this, Tn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, Nn, Hv).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Rv = /* @__PURE__ */ a(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      I(this, It, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(y(this, It))), requestAnimationFrame(() => r.classList.add("is-dragging"));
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
        I(this, It, null);
        return;
      }
      const [f] = y(this, Yt).splice(d, 1);
      d < u && u--, y(this, Yt).splice(u, 0, f), I(this, It, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      I(this, It, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Hv = /* @__PURE__ */ a(async function() {
  const n = y(this, Yt).filter((s) => !y(this, Tn).has(s.id)), i = B$(n, ClipperLib);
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
      /* @__PURE__ */ new Set([...((Bh = te(je, je, "DEFAULT_OPTIONS")) == null ? void 0 : Bh.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
let Ou = je;
const q$ = 0.01;
function Bv(e, t, n = q$) {
  return Math.abs(Number(e ?? 0) - Number(t ?? 0)) <= n;
}
a(Bv, "numericValuesEqual");
function U$(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) ? e === t : e.length !== t.length ? !1 : e.every((n, i) => Bv(n, t[i]));
}
a(U$, "pointArraysEqual");
function j$(e, t) {
  if (!e || !t) return e === t;
  if (e.type !== t.type || !!e.hole != !!t.hole) return !1;
  if (e.type === "polygon") return U$(e.points, t.points);
  for (const n of ["x", "y", "width", "height", "radius", "rotation"])
    if (!Bv(e[n], t[n])) return !1;
  return !0;
}
a(j$, "shapesEqual");
function W$(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !0 : e.some((n, i) => !j$(n, t[i]));
}
a(W$, "shapesDiffer");
function V$(e, t) {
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
      const b = (v.shapes ?? []).map((T) => foundry.utils.deepClone(T)), S = Nv(b, ClipperLib);
      S && W$(b, S) && h.push({ _id: v.id, shapes: S });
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
    d.preventDefault(), d.stopPropagation(), Au.open();
  }), o(l);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), Ou.open();
  }), o(c);
}
a(V$, "injectRegionLegendButtons");
const G$ = $("region-shapes"), z$ = le("region-shapes", { logger: G$ });
function K$() {
  return z$.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      L$(e, t), P$(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      I$(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      V$(e, t);
    });
  });
}
a(K$, "registerRegionShapeHooks");
K$();
const Pi = _, jd = "softVisionAttenuation", Wd = "softVisionBrightness", Vd = "softVisionContrast", Gd = "softVisionSaturation", $r = "softFade", $i = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function ss(e) {
  try {
    const t = Number(game.settings.get(Pi, e));
    return Number.isFinite(t) ? t : $i[Ch(e)];
  } catch {
    return $i[Ch(e)] ?? 0;
  }
}
a(ss, "getNumberSetting");
function Ch(e) {
  return {
    [jd]: "attenuation",
    [Wd]: "brightness",
    [Vd]: "contrast",
    [Gd]: "saturation"
  }[e];
}
a(Ch, "settingToDefaultKey");
function Y$(e) {
  game.settings.register(Pi, jd, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, Wd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, Vd, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: $i.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Pi, Gd, {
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
a(Y$, "registerSettings");
const J$ = $("soft-vision.vision-mode");
function X$() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
a(X$, "getVisionModeClass");
function Q$() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
a(Q$, "getColorAdjustmentsShader");
function Z$() {
  const e = X$(), t = Q$();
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
        attenuation: ss(jd),
        brightness: ss(Wd),
        contrast: ss(Vd),
        saturation: ss(Gd)
      }
    }
  });
}
a(Z$, "buildSoftVisionMode");
function Yl() {
  var t;
  const e = Z$();
  return e ? (CONFIG.Canvas.visionModes[$r] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (J$.warn("Required classes not available yet; deferring."), !1);
}
a(Yl, "refreshVisionMode");
const qv = $("soft-vision"), eF = le("soft-vision", { logger: qv });
function tF() {
  return eF.run(() => {
    Hooks.once("init", () => {
      Y$(Yl);
    }), Hooks.once("setup", () => {
      Yl();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[$r] || Yl();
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
      }, qv.info("API registered.");
    });
  });
}
a(tF, "registerSoftVisionHooks");
tF();
const Mu = _, Nu = "softLightFade", dt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), Lh = $("soft-light.shader-patch"), nF = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, iF = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Jl = "uniform float saturation;", rF = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function oF() {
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
a(oF, "collectIlluminationShaders");
function sF(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Jl);
  if (n === -1)
    return Lh.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Jl.length) + nF + t.slice(n + Jl.length), r = i.indexOf(rF);
  if (r === -1)
    return Lh.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + iF + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: dt.enabled,
    softFadeThreshold: dt.threshold,
    softFadeSaturation: dt.saturation,
    softFadeBrightness: dt.brightness
  }), !0;
}
a(sF, "patchShaderClass");
function aF() {
  const e = oF();
  let t = 0;
  for (const n of e)
    sF(n) && t++;
  return t;
}
a(aF, "patchIlluminationShaders");
const lF = $("soft-light.uniforms");
function cF() {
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
a(cF, "getBaseLightSourceProto");
function uF() {
  const e = cF();
  if (!e)
    return lF.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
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
    const s = (c = o.getFlag) == null ? void 0 : c.call(o, Mu, Nu);
    if (!(s != null && s.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = s.threshold ?? dt.threshold, r.softFadeSaturation = s.saturation ?? dt.saturation, r.softFadeBrightness = s.brightness ?? dt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
a(uF, "patchUniformUpdater");
function dF() {
  Hooks.on("renderAmbientLightConfig", fF);
}
a(dF, "registerLightConfigUI");
function fF(e, t) {
  var b, S, T, E;
  const n = he(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((S = r.getFlag) == null ? void 0 : S.call(r, Mu, Nu)) ?? {}, s = o.enabled ?? dt.enabled, l = o.threshold ?? dt.threshold, c = o.saturation ?? dt.saturation, u = o.brightness ?? dt.brightness, d = `flags.${Mu}.${Nu}`, f = document.createElement("fieldset");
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
    const k = h.checked;
    for (const w of v)
      w && (w.style.opacity = k ? "" : "0.5");
  });
  for (const k of f.querySelectorAll('input[type="range"]')) {
    const w = (T = k.parentElement) == null ? void 0 : T.querySelector(".range-value");
    w && k.addEventListener("input", () => {
      w.textContent = k.value;
    });
  }
  (E = e.setPosition) == null || E.call(e, { height: "auto" });
}
a(fF, "handleRender");
const _u = $("soft-light"), mF = le("soft-light", { logger: _u });
function hF() {
  return mF.run(() => {
    Hooks.once("init", () => {
      const e = aF();
      _u.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      uF() && _u.info("Uniform updater installed.");
    }), dF();
  });
}
a(hF, "registerSoftLightHooks");
hF();
function zd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (Uv() ? void 0 : globalThis.CanvasAnimation);
}
a(zd, "getCanvasAnimationClass");
function Kd() {
  var e, t, n, i, r, o, s;
  return ((e = globalThis.TokenDocument) == null ? void 0 : e.implementation) ?? ((i = (n = (t = globalThis.foundry) == null ? void 0 : t.documents) == null ? void 0 : n.TokenDocument) == null ? void 0 : i.implementation) ?? ((s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.documentClass) == null ? void 0 : s.implementation);
}
a(Kd, "getTokenDocumentImplementation");
function Uv() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
a(Uv, "isFoundryV13OrLater");
function xu(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = gF(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => pF(r == null ? void 0 : r.action));
  if (Uv()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
a(xu, "isForcedMovementEvent");
function gF(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
a(gF, "getMovementWaypoints");
function pF(e) {
  var i, r, o, s, l, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (l = (s = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : s.actions) == null ? void 0 : l[e]) == null ? void 0 : c.teleport) === !0;
}
a(pF, "isForcedMovementAction");
function jv({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (s) => s.active && s.isGM && s.can("TOKEN_CREATE") && s.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(yF), !!o[0].isSelf);
}
a(jv, "shouldTeleport");
function yF(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || bF(e.id, t.id);
}
a(yF, "compareTeleportExecutors");
function bF(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
a(bF, "compareUserIds");
async function vF({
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
a(vF, "handleDirectionalTeleportEvent");
function Wv(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = Vv
} = {}) {
  const s = e.document.parent, l = s.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!l.isGridless) {
    const p = [], [v, b, S, T] = l.getOffsetRange(
      new i(0, 0, s.dimensions.width, s.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let E = v; E < S; E++)
      for (let k = b; k < T; k++) {
        const w = l.getCenterPoint({ i: E, j: k });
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
    const v = h[p] * 2, b = h[p + 1] * 2, S = h[p + 2] * 2, T = Math.abs(
      (f[b] - f[v]) * (f[S + 1] - f[v + 1]) - (f[S] - f[v]) * (f[b + 1] - f[v + 1])
    ) / 2;
    g += T, m.push(T);
  }
  for (let p = 0; p < 10; p++) {
    let v, b = g * n();
    for (v = 0; v < m.length - 1 && (b -= m[v], !(b < 0)); v++)
      ;
    const S = 3 * v, T = h[S] * 2, E = h[S + 1] * 2, k = h[S + 2] * 2, w = Math.sqrt(n()), L = n(), A = w * (1 - L), N = w * L, x = Math.round(
      f[T] + (f[E] - f[T]) * A + (f[k] - f[T]) * N - u.x
    ), F = Math.round(
      f[T + 1] + (f[E + 1] - f[T + 1]) * A + (f[k + 1] - f[T + 1]) * N - u.y
    ), D = { x, y: F, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint(D)) && t.testInsideRegion(e, D)) {
      d = D;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
a(Wv, "getRandomDestination");
function Vv(e, t) {
  const n = t.document.elevation, i = Pu(e.bottom), r = Pu(e.top), o = i != null, s = r != null;
  return o && s ? TF(n, i, r) : o ? Math.max(n, i) : s ? Math.min(n, r) : n;
}
a(Vv, "resolveClampedTokenElevation");
function SF(e, t) {
  const n = Pu(e.bottom);
  return n ?? Vv(e, t);
}
a(SF, "resolveRegionBottomElevation");
function Pu(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
a(Pu, "toFiniteNumber");
function TF(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
a(TF, "clamp");
async function Gv(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: s = Kd(),
  combats: l = ((p) => (p = globalThis.game) == null ? void 0 : p.combats)() ?? [],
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
    const A = e.toObject();
    delete A._id, E = s.fromSource(A, { parent: b });
  }
  const k = E.object ?? new o(E);
  k.animationContexts.size !== 0 && E.reset();
  let w;
  try {
    w = i(T, k);
  } finally {
    t.object || T.destroy({ children: !0 }), (!E.id || !E.object) && k.destroy({ children: !0 });
  }
  if (e === E)
    return await e.update(w, { teleport: !0, forced: !0 }), u && n.isSelf && await Ih({ token: e, destination: w, canvas: d }), { destinationToken: e, destination: w, crossScene: !1 };
  E.updateSource(w);
  const L = E.toObject();
  b.tokens.has(e.id) ? delete L._id : L._id = e.id, E = await s.create(E, {
    parent: b,
    keepId: !0
  });
  for (const A of l) {
    const N = [];
    for (const x of A.combatants)
      x.sceneId === S.id && x.tokenId === e.id && N.push({
        _id: x.id,
        sceneId: b.id,
        tokenId: E.id
      });
    N.length && await A.updateEmbeddedDocuments("Combatant", N);
  }
  return await e.delete(), n.isSelf ? (S.isView && await b.view(), u && await Ih({ token: E, destination: w, canvas: d })) : S.id === n.viewedScene && await c.emit("pullToScene", b.id, n.id), { destinationToken: E, destination: w, crossScene: !0 };
}
a(Gv, "teleportTokenToRegion");
async function Ih({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = EF({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
a(Ih, "panCanvasToToken");
function EF({ token: e, destination: t, canvas: n }) {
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
a(EF, "getTokenCenter");
function wF({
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
      return hv(c, u);
    }
    static _findEnterSegment(c) {
      return gv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return pv(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return OP(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || xu(c) || s._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await s._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || xu(c) || s._matchesDirection(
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
      await vF({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: zd(),
        confirmDialog: /* @__PURE__ */ a((u, d) => s._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ a((u, d, f) => s._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((u, d, f) => s._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return jv({ token: c, destination: u, user: d, users: game.users });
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
      return Wv(c, u);
    }
    static async _teleportToken(c, u, d) {
      await Gv(c, u, d, {
        getDestination: /* @__PURE__ */ a((f, h) => s._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Kd(),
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
a(wF, "createDirectionalTeleportRegionBehaviorType");
function CF(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), s = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !s || !l) return;
  kh(e, t), t && t.addEventListener("change", () => kh(e, t));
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
    const g = zv(t), p = document.createElement("span");
    p.classList.add("eidutil-pill"), p.dataset.value = m, p.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${Tu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(p);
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
a(CF, "activateDirectionPills");
function zv(e) {
  return (e == null ? void 0 : e.value) === "enter" ? kP : Eu;
}
a(zv, "getDirectionIconMap");
function kh(e, t) {
  const n = zv(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
a(kh, "refreshDirectionPillIcons");
function LF(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) CF(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = Hd(i == null ? void 0 : i.folder), s = t.querySelectorAll(".eidutil-region-picker");
  for (const u of s) mv(u, r, o);
}
a(LF, "bindDirectionalTeleportConfigInteractions");
function IF({ StringField: e, escape: t = ke }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = bv(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = vv({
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
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = NP({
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
a(IF, "createDirectionalTeleportFieldClasses");
const Kv = "eidolon-utilities", kF = "directionalTeleport", Xl = `${Kv}.${kF}`, AF = `[${Kv}] Directional Teleport:`, Yv = $("directional-teleport"), OF = le("directional-teleport", { logger: Yv });
OF.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = IF({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", LF);
    const o = wF({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: AF
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Xl]: o
    }), CONFIG.RegionBehavior.typeLabels[Xl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[Xl] = "fa-solid fa-compass", Yv.info("Behavior registered.");
  });
});
const Jv = "eidolon-utilities", Xv = "elevatorStop", Ts = `${Jv}.${Xv}`, Xt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, no = "__eidolon_dialog_cancel__";
async function MF({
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
  const p = PF(i);
  if (p.length === 0) return null;
  const v = $F(r), b = xF({ prompt: t, fieldLabel: n, choices: p, checkboxes: v });
  return typeof (d == null ? void 0 : d.wait) == "function" ? NF({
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
  }) : typeof f == "function" ? _F({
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
a(MF, "chooseSelectOptionDialog");
async function NF({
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
        callback: /* @__PURE__ */ a((f, h, m) => Qv(DF({ event: f, button: h, dialog: m }), r), "callback")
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
  return Zv(i, d, u);
}
a(NF, "chooseWithDialogV2");
function _F({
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
      f || (f = !0, d(Zv(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${ke(l)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ a((m) => h(Qv(m, r)), "callback")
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
a(_F, "chooseWithLegacyDialog");
function xF({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((l, c) => `<option value="${c}">${ke(l.label)}</option>`).join(""), o = i.map((l) => `<label class="checkbox"><input type="checkbox" name="${ke(l.name)}" ${l.checked ? "checked" : ""}> ${ke(l.label)}</label>`).join(""), s = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${ke(e)}</p><div class="form-group"><label>${ke(t)}</label><select name="choiceIndex">${r}</select></div>${s}</form>`;
}
a(xF, "buildSelectContent");
function PF(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
a(PF, "normalizeOptions");
function $F(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
a($F, "normalizeCheckboxes");
function Qv(e, t) {
  var s, l;
  const n = FF(e) ? e : (e == null ? void 0 : e[0]) ?? e, i = (l = (s = n == null ? void 0 : n.querySelector) == null ? void 0 : s.call(n, '[name="choiceIndex"]')) == null ? void 0 : l.value, r = Number(i);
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
a(Qv, "readDialogResult");
function FF(e) {
  return (e == null ? void 0 : e.nodeType) === 1;
}
a(FF, "isDomElement");
function DF({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
a(DF, "resolveDialogRoot");
function Zv(e, t, n) {
  var r;
  if (!t || t === no || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
a(Zv, "resolveChoice");
async function RF({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Xt.AUTO,
  chooseOptionDialog: r = MF,
  confirmDialog: o,
  i18n: s = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Xt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Xt.PICKER ? await HF({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: s
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : BF({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: s
  });
}
a(RF, "chooseElevatorStop");
async function HF({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, s = i ?? (o == null ? void 0 : o.confirm);
  if (typeof s != "function") return !0;
  const l = n.elevatorName || (t == null ? void 0 : t.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = eS(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: l,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return s.call(i ? void 0 : o, {
    window: { title: l },
    content: `<p>${qF(c)}</p>`,
    rejectClose: !1
  });
}
a(HF, "confirmElevatorStop");
async function BF({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), s = eS(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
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
a(BF, "pickElevatorStop");
function tn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
a(tn, "localize");
function eS(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
a(eS, "localizeFormat");
function qF(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
a(qF, "escapeHtml");
function UF(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), s = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of WF(d, r, o, s, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
a(UF, "getLinkedSceneGroup");
function tS({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Fr(t);
  if (!e || !o) return [];
  const s = UF(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of s)
    for (const u of VF(c))
      for (const d of GF(u)) {
        const f = zF(d);
        !f || Fr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Fr(f.elevatorName),
          stopLabel: KF(f, c),
          stopOrder: YF(f.stopOrder),
          scene: c,
          isOrigin: JF(u, e)
        });
      }
  return l.sort(XF);
}
a(tS, "getElevatorStops");
function jF(e = {}) {
  return tS(e).filter((t) => !t.isOrigin);
}
a(jF, "getDestinationStops");
function WF(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const s of Ye(e)) {
    const l = Ah(s.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const s of t) {
    if (!s || s.id === e.id) continue;
    Ye(s).some((c) => {
      const u = Ah(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(s.id, s);
  }
  return Array.from(o.values());
}
a(WF, "getAdjacentScenes");
function Ah(e, t, n, i) {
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
a(Ah, "resolveScene");
function VF(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(VF, "getSceneRegions");
function GF(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
a(GF, "getRegionBehaviors");
function zF(e) {
  if (!e || e.type && e.type !== Ts) return null;
  const t = e.system ?? e;
  return Fr(t.elevatorId) ? t : null;
}
a(zF, "getElevatorStopSystem");
function KF(e, t) {
  return Fr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
a(KF, "getStopLabel");
function Fr(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Fr, "normalizeString$1");
function YF(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
a(YF, "normalizeOrder");
function JF(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
a(JF, "sameRegion");
function XF(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
a(XF, "compareStops");
async function QF({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = zd(),
  chooseStop: o,
  teleportToken: s,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var w, L, A, N;
  const f = eD(e, t), h = tD(e), m = Ql(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (w = t == null ? void 0 : t.data) == null ? void 0 : w.token, p = t == null ? void 0 : t.user, v = tS({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((x) => x.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: Ql(h.elevatorName),
    stopLabel: Ql(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = jF({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (A = c.warn) == null || A.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const S = b.filter(
    (x) => l(g, x.region, p)
  );
  if (S.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const x = (N = r == null ? void 0 : r.getAnimation) == null ? void 0 : N.call(r, g.object.animationName);
    x && await x.promise;
  }
  const T = nD(h.promptMode), E = ZF(await o({
    token: g,
    originStop: v,
    stops: S,
    promptMode: T
  })), k = E == null ? void 0 : E.stop;
  return k ? (await s(g, k.region, p, {
    panToToken: E.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: k
  }) : { teleported: !1, reason: "cancelled" };
}
a(QF, "handleElevatorStopEvent");
function ZF(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
a(ZF, "normalizeChoice");
function eD(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
a(eD, "getOriginRegion");
function tD(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(tD, "getBehaviorSystem$1");
function nD(e) {
  return Object.values(Xt).includes(e) ? e : Xt.AUTO;
}
a(nD, "normalizePromptMode");
function Ql(e) {
  return typeof e == "string" ? e.trim() : "";
}
a(Ql, "normalizeString");
function iD({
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
      xu(l) || rD(this).playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await QF({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ a((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ a((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ a((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: zd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return jv({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return RF(l);
    }
    static async _teleportToken(l, c, u, { panToToken: d = !0 } = {}) {
      await Gv(l, c, u, {
        getDestination: /* @__PURE__ */ a((f, h) => Wv(f, h, {
          resolveElevation: SF
        }), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: Kd(),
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
a(iD, "createElevatorStopRegionBehaviorType");
function rD(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
a(rD, "getBehaviorSystem");
const oD = `[${Jv}] Elevator Stop:`, nS = $("elevator-stops"), sD = le("elevator-stops", { logger: nS });
sD.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = iD({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: oD
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Ts]: r
    }), CONFIG.RegionBehavior.typeLabels[Ts] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[Ts] = "fa-solid fa-elevator", nS.info("Behavior registered.", { type: Xv });
  });
});
const aD = $("betterroofs-multilink"), lD = le("betterroofs-multilink", { logger: aD });
lD.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ a(function(n, ...i) {
        var s, l, c, u, d, f, h, m, g, p, v, b, S;
        const r = n(...i), o = [];
        for (const T of canvas.tiles.placeables) {
          const E = (l = (s = T.document.flags) == null ? void 0 : s.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!E || !E.includes(",") || r.has(T.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= T.document.elevation)
            continue;
          const k = E.split(",").map((L) => L.trim());
          let w = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === T.id) continue;
            const A = (p = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : p.occlusionLinkSource, N = (b = (v = L.document.flags) == null ? void 0 : v.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (A && k.includes(N)) {
              w = !0;
              break;
            }
          }
          w && (r.add(T.mesh), o.push(T));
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
function cD(e) {
  var g, p, v;
  nn && nn.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, s = `hover${t}`, l = /* @__PURE__ */ a((b, S) => {
    var E;
    if (!S) return;
    const T = b.document ?? b;
    (E = b.release) == null || E.call(b), n(T);
  }, "onControl"), c = /* @__PURE__ */ a((b, S) => {
    S ? (r = b, Ks(b, { mode: "pick" })) : r === b && (cr(b), r = null);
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
a(cD, "enterPickMode");
function uD() {
  return nn !== null;
}
a(uD, "isPickModeActive");
function dD() {
  nn && nn.cancel();
}
a(dD, "cancelPickMode");
const iS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: dD,
  enterPickMode: cD,
  isPickModeActive: uD
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
