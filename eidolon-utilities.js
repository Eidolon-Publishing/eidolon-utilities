var Jd = Object.defineProperty;
var vv = Object.getPrototypeOf;
var Tv = Reflect.get;
var Xd = (e) => {
  throw TypeError(e);
};
var Ev = (e, t, n) => t in e ? Jd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var s = (e, t) => Jd(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => Ev(e, typeof t != "symbol" ? t + "" : t, n), dl = (e, t, n) => t.has(e) || Xd("Cannot " + n);
var p = (e, t, n) => (dl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), A = (e, t, n) => t.has(e) ? Xd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), k = (e, t, n, i) => (dl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (dl(e, t, "access private method"), n);
var fl = (e, t, n, i) => ({
  set _(r) {
    k(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), te = (e, t, n) => Tv(vv(e), n, t);
const x = "eidolon-utilities", pa = "timeTriggerActive", Wl = "timeTriggerHideWindow", Gl = "timeTriggerShowPlayerWindow", wu = "timeTriggerAllowRealTime", dh = "timeTriggers", Zo = "timeTriggerHistory", zl = "debug", Yl = "timeFormat", Kl = "manageTime", Jl = "secondsPerRound";
const Sv = [-30, -15, -5, 5, 15, 30], Pi = 1440 * 60, ya = "playSound", Mo = 6, fh = "eidolon-utilities";
let Qd = 0;
function Cv() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, fh, "debug"));
  } catch {
    return !1;
  }
}
s(Cv, "resolveDebugSetting");
function wv(e) {
  return e ?? globalThis.console;
}
s(wv, "resolveConsole");
function Lv(e) {
  return !e || typeof e != "object" ? null : e;
}
s(Lv, "normalizeContext");
function Iv(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : Cv();
}
s(Iv, "resolveDebugEnabled");
function kv(e, t = null) {
  const n = [fh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
s(kv, "formatPrefix");
function qo(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: a = null
}) {
  const l = wv(a), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [kv(t, n), i], d = Lv(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
s(qo, "write");
function Ov(e = "op") {
  return Qd += 1, `${e}-${Date.now().toString(36)}-${Qd.toString(36)}`;
}
s(Ov, "createOperationId");
function P(e, {
  consoleRef: t = null,
  debugEnabled: n,
  operationId: i = null
} = {}) {
  function r(a, l = {}) {
    const c = a ? `${e}:${a}` : e;
    return P(c, {
      consoleRef: t,
      debugEnabled: n,
      operationId: i,
      ...l
    });
  }
  s(r, "child");
  function o(a = Ov(e || "op")) {
    return P(e, {
      consoleRef: t,
      debugEnabled: n,
      operationId: a
    });
  }
  return s(o, "withOperation"), {
    child: r,
    withOperation: o,
    get operationId() {
      return i;
    },
    debug(a, l) {
      Iv(n) && qo("debug", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    info(a, l) {
      qo("info", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    warn(a, l) {
      qo("warn", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    error(a, l, c) {
      const u = l instanceof Error;
      qo("error", {
        namespace: e,
        operationId: i,
        message: a,
        context: u ? c : l,
        error: u ? l : null,
        consoleRef: t
      });
    },
    event(a, l = {}, c = "debug") {
      const u = `event:${a}`;
      c === "debug" ? this.debug(u, l) : c === "warn" ? this.warn(u, l) : c === "error" ? this.error(u, l) : this.info(u, l);
    }
  };
}
s(P, "createLogger");
const Av = P("time-triggers.setting-change-channel");
function $s({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ s((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ s((r, o) => Av.error(r, o), "onError")
}) {
  const r = /* @__PURE__ */ new Set();
  let o = t(e);
  function a(u) {
    o = t(u);
    for (const d of r)
      c(d);
  }
  s(a, "notify");
  function l(u) {
    return typeof u != "function" ? () => {
    } : (r.add(u), c(u), () => {
      r.delete(u);
    });
  }
  s(l, "subscribe");
  function c(u) {
    try {
      u(o);
    } catch (d) {
      i(n, d);
    }
  }
  return s(c, "callHandler"), {
    notify: a,
    subscribe: l,
    get value() {
      return o;
    }
  };
}
s($s, "createSettingChangeChannel");
function w(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
s(w, "localize$1");
function At(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
s(At, "escapeHtml$1");
function Pe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
s(Pe, "duplicateData");
function Mv() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s(Mv, "generateTriggerId");
function mh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
s(mh, "parseTriggerTimeToSeconds");
function wr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
s(wr, "getActiveScene");
function ke(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
s(ke, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
s(ve, "hasSceneDocument");
let Zd = !1;
const No = P("time-triggers.settings");
function Nv(e) {
  return e === "24h" ? "24h" : "12h";
}
s(Nv, "normalizeTimeFormatValue");
function hh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Mo : t;
}
s(hh, "normalizeSecondsPerRoundValue");
const Lu = $s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${x} | Debug change handler failed`
}), gh = $s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${x} | Manage time change handler failed`
}), ph = $s({
  defaultValue: Mo,
  normalize: hh,
  errorMessage: `${x} | Seconds-per-round change handler failed`
}), yh = $s({
  defaultValue: "12h",
  normalize: Nv,
  errorMessage: `${x} | Time format change handler failed`
});
function ea(e) {
  Lu.notify(e);
}
s(ea, "notifyDebugChange");
function ml(e) {
  gh.notify(e);
}
s(ml, "notifyManageTimeChange");
function hl(e) {
  ph.notify(e);
}
s(hl, "notifySecondsPerRoundChange");
function gl(e) {
  yh.notify(e);
}
s(gl, "notifyTimeFormatChange");
function xv() {
  var t;
  if (Zd) return;
  if (Zd = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    No.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(x, zl, {
    name: w("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: w(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : ea
  }), e && game.settings.registerChange(x, zl, ea), ea(Iu()), game.settings.register(x, Kl, {
    name: w("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: w(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : ml
  }), e && game.settings.registerChange(x, Kl, ml), ml(Dv()), game.settings.register(x, Jl, {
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
    default: Mo,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : hl
  }), e && game.settings.registerChange(
    x,
    Jl,
    hl
  ), hl(Pv()), game.settings.register(x, Yl, {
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
    onChange: e ? void 0 : gl
  }), e && game.settings.registerChange(x, Yl, gl), gl(dr());
}
s(xv, "registerTimeTriggerSettings");
function Iu() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(x, zl);
  } catch (t) {
    No.error("Failed to read debug setting.", t);
  }
  return !1;
}
s(Iu, "getDebugSetting");
function _v() {
  return ea(Iu()), Lu.value;
}
s(_v, "refreshDebugSettingCache");
function Dv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(x, Kl);
  } catch (t) {
    No.error("Failed to read manage time setting.", t);
  }
  return !1;
}
s(Dv, "getManageTimeSetting");
function dr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(x, Yl) === "24h" ? "24h" : "12h";
  } catch (t) {
    No.error("Failed to read time format setting.", t);
  }
  return "12h";
}
s(dr, "getTimeFormatSetting");
function Pv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(x, Jl);
      return hh(t);
    }
  } catch (t) {
    No.error("Failed to read seconds-per-round setting.", t);
  }
  return Mo;
}
s(Pv, "getSecondsPerRoundSetting");
function Fv(e) {
  return Lu.subscribe(e);
}
s(Fv, "onDebugSettingChange");
function bh(e) {
  return gh.subscribe(e);
}
s(bh, "onManageTimeSettingChange");
function ku(e) {
  return yh.subscribe(e);
}
s(ku, "onTimeFormatSettingChange");
function $v(e) {
  return ph.subscribe(e);
}
s($v, "onSecondsPerRoundSettingChange");
let xo = !1, Xl = !1;
const Ou = P("time-triggers", { debugEnabled: /* @__PURE__ */ s(() => xo, "debugEnabled") });
function Ql(e) {
  xo = !!e;
}
s(Ql, "updateDebugState");
function vh() {
  Xl || (Xl = !0, Ql(Iu()), Fv((e) => {
    Ql(e), Ou.info(`Debug ${xo ? "enabled" : "disabled"}.`);
  }));
}
s(vh, "ensureInitialized");
function Au() {
  return Xl || vh(), xo;
}
s(Au, "shouldLog");
function Rv() {
  vh();
}
s(Rv, "initializeDebug");
function Hv() {
  return Ql(_v()), xo;
}
s(Hv, "syncDebugState");
function _(...e) {
  if (!Au()) return;
  const [t = "", n = null] = e;
  Ou.debug(t, n);
}
s(_, "debugLog");
function fr(...e) {
  if (!Au()) return;
  const [t = "", n = null] = e;
  Ou.debug(t, n);
}
s(fr, "debugGroup");
function mr() {
  Au();
}
s(mr, "debugGroupEnd");
var Zm;
const { ApplicationV2: Fe, HandlebarsApplicationMixin: $e } = ((Zm = foundry.applications) == null ? void 0 : Zm.api) ?? {};
if (!Fe || !$e)
  throw new Error(
    `${x} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function Rs(e) {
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
s(Rs, "parseCanonicalTimeString");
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
s(Mt, "formatCanonicalTime");
const Ln = "AM", mi = "PM";
function Zl(e) {
  return e === Ln ? w("EIDOLON.TimeTrigger.TimePeriodAM", Ln) : w("EIDOLON.TimeTrigger.TimePeriodPM", mi);
}
s(Zl, "getPeriodLabel");
function Bv() {
  return [
    {
      value: Ln,
      label: Zl(Ln)
    },
    {
      value: mi,
      label: Zl(mi)
    }
  ];
}
s(Bv, "getPeriodOptions");
function qv(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, a = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? dr();
  return Hs(
    {
      hours: n,
      minutes: i,
      seconds: a
    },
    l
  );
}
s(qv, "formatTimeComponentsForDisplay");
function Th(e, { format: t } = {}) {
  const n = Rs(e);
  if (!n) return "";
  const i = t ?? dr();
  return Hs(n, i);
}
s(Th, "formatTriggerTimeForDisplay");
function Hs(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const a = n >= 12 ? mi : Ln, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = Zl(a);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
s(Hs, "formatTimeParts");
function Eh(e, t = dr()) {
  const n = Rs(e);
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
s(Eh, "getTimeFormValues");
function Uv({ hour: e, minute: t, period: n, time: i }, r = dr()) {
  return r === "24h" ? jv({ hour: e, minute: t, time: i }) : Vv({ hour: e, minute: t, period: n });
}
s(Uv, "normalizeFormTimeInput");
function jv({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Rs(o);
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
  const a = Number(i), l = Number(r);
  return !Number.isInteger(a) || a < 0 || a > 23 ? {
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
    canonical: Mt({ hours: a, minutes: l }) ?? "",
    error: null
  };
}
s(jv, "normalize24HourFormInput");
function Vv({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Ln && o !== mi)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  const a = Number(i), l = Number(r);
  if (!Number.isInteger(a) || a < 1 || a > 12)
    return {
      canonical: "",
      error: w("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  if (!Number.isInteger(l) || l < 0 || l > 59)
    return {
      canonical: "",
      error: w("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  const c = a % 12, u = o === mi ? c + 12 : c;
  return {
    canonical: Mt({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
s(Vv, "normalize12HourFormInput");
function Mu() {
  return dr();
}
s(Mu, "getConfiguredTimeFormat");
function Wv({
  components: e = {},
  worldTime: t,
  timeFormat: n,
  showControls: i,
  manageTimeEnabled: r,
  sceneAllowsRealTime: o,
  isGM: a,
  isEditingTime: l,
  editValue: c,
  localizeFn: u = w
} = {}) {
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? qv(e, { format: n }) : null) ?? Gv(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", y = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", T = Sv.map((I) => ({
    minutes: I,
    label: I > 0 ? `+${I}` : `${I}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), E = u(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  ), v = u(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  return {
    formattedTime: f,
    deltas: T,
    manageTimeEnabled: !!r,
    sceneAllowsRealTime: !!o,
    realTimeButtonLabel: r ? o ? E : b : v,
    isGM: !!a,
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
s(Wv, "buildTimeTriggerWindowContext");
function Gv(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), a = i % 60;
  return Hs({ hours: r, minutes: o, seconds: a }, t);
}
s(Gv, "formatFallbackTime");
function Sh({ localizeFn: e = w } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = ef(t), a = ef(n), l = `${o}|${a}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
s(Sh, "getPeriodMatchData");
function zv({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, a = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? Mt({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: a && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
s(zv, "getCurrentCanonicalTime");
function Yv(e, { timeFormat: t, localizeFn: n = w } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Rs(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), a = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(a), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(a).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = Sh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
s(Yv, "getInitialTimeEditValue");
function Kv(e, { localizeFn: t = w } = {}) {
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
    return Jv(r, n);
  const { amLower: o, pmLower: a, periodPattern: l } = Sh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return Xv(c, { amLower: o, pmLower: a, fallbackError: n });
  const u = mh(i);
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
s(Kv, "parseEditableTime");
function Jv(e, t) {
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
s(Jv, "parseCanonicalEditMatch");
function Xv(e, { amLower: t, pmLower: n, fallbackError: i }) {
  var u;
  let r = Number(e[1]);
  const o = Number(e[2]), a = e[3] !== void 0 ? Number(e[3]) : void 0, l = e[4] ?? "", c = typeof l == "string" ? ((u = l.toLocaleLowerCase) == null ? void 0 : u.call(l)) ?? l.toLowerCase() : "";
  if (Number.isInteger(r) && r >= 1 && r <= 12 && Number.isInteger(o) && o >= 0 && o <= 59 && (a === void 0 || Number.isInteger(a) && a >= 0 && a <= 59) && (c === t || c === n || c === "am" || c === "pm")) {
    r %= 12, (c === n || c === "pm") && (r += 12);
    const f = r * 3600 + o * 60 + (a ?? 0);
    return {
      canonical: Mt({ hours: r, minutes: o, seconds: a }),
      seconds: f,
      includeSeconds: a !== void 0,
      error: null
    };
  }
  return { error: i };
}
s(Xv, "parsePeriodEditMatch");
function ef(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
s(ef, "escapeForRegex");
async function Qv({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: a = null,
  localizeFn: l = w,
  logger: c = console,
  debug: u = _
} = {}) {
  var E, v, S, I;
  if (typeof n != "number" || !Number.isFinite(n))
    return (E = o == null ? void 0 : o.error) == null || E.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Pi)
    return (v = o == null ? void 0 : o.error) == null || v.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / Pi) * Pi + e - n;
  if (!Number.isFinite(m) || m === 0)
    return !0;
  const g = Math.floor(e / 3600), y = Math.floor(e % 3600 / 60), T = e % 60, b = Mt({
    hours: g,
    minutes: y,
    seconds: t ? T : void 0
  });
  try {
    u("Updating world time directly", {
      sceneId: i,
      targetCanonical: b ?? null,
      diff: m
    }), await r(m);
    const C = a ?? Mu(), L = Hs(
      {
        hours: g,
        minutes: y,
        seconds: t ? T : null
      },
      C
    );
    (S = o == null ? void 0 : o.info) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (L ? ` ${L}` : "")
    );
  } catch (C) {
    return c.error(`${x} | Failed to set world time`, C), (I = o == null ? void 0 : o.error) == null || I.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
s(Qv, "applyTargetTimeSeconds");
function Zv(e, { debug: t = _ } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(x, wu);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
s(Zv, "readSceneRealTimeFlag");
async function eT({
  scene: e,
  currentAllowsRealTime: t,
  manageTimeEnabled: n,
  notifications: i = ((a) => (a = globalThis.ui) == null ? void 0 : a.notifications)(),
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
    await e.setFlag(x, wu, c);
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
      sceneAllowsRealTime: l,
      shouldRender: !0,
      success: !1
    };
  }
}
s(eT, "toggleSceneRealTime");
function tT({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ s(() => {
    var b, E;
    return !!((E = (b = globalThis.game) == null ? void 0 : b.user) != null && E.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ s(() => {
    var b, E;
    return (E = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : E.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ s(() => {
    var b, E;
    return (E = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : E.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ s((b) => {
    var E, v, S;
    return (S = (v = (E = globalThis.game) == null ? void 0 : E.time) == null ? void 0 : v.advance) == null ? void 0 : S.call(v, b);
  }, "advanceWorldTime"),
  getTimeFormat: a = Mu,
  render: l = /* @__PURE__ */ s(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ s(() => !1, "isRendered"),
  notifications: u = ((T) => (T = globalThis.ui) == null ? void 0 : T.notifications)(),
  logger: d = console,
  debug: f = _,
  localizeFn: h = w,
  readSceneRealTime: m = Zv,
  toggleRealTime: g = eT,
  applyTargetSeconds: y = Qv
} = {}) {
  const b = {
    isEditingTime: !1,
    editValue: "",
    commitTimeInProgress: !1,
    suppressBlurCommit: !1,
    manageTimeEnabled: !1,
    sceneAllowsRealTime: m(e)
  };
  function E() {
    return {
      isEditingTime: b.isEditingTime,
      editValue: b.editValue,
      manageTimeEnabled: b.manageTimeEnabled,
      sceneAllowsRealTime: b.sceneAllowsRealTime,
      suppressBlurCommit: b.suppressBlurCommit,
      commitTimeInProgress: b.commitTimeInProgress
    };
  }
  s(E, "getSnapshot");
  function v() {
    l({ force: !0 });
  }
  s(v, "requestRender");
  function S() {
    const I = zv({
      worldTime: i(),
      components: r()
    });
    return Yv(I, {
      timeFormat: a(),
      localizeFn: h
    });
  }
  return s(S, "getInitialEditValue"), {
    getSnapshot: E,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(I) {
      var L, O;
      const C = I * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: I, seconds: C }), !n())
        return (L = u == null ? void 0 : u.warn) == null || L.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(C), !0;
      } catch (N) {
        return d.error(`${x} | Failed to advance time`, N), (O = u == null ? void 0 : u.error) == null || O.call(
          u,
          h("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        ), f("Failed to advance time from window", {
          sceneId: (e == null ? void 0 : e.id) ?? null,
          minutes: I,
          message: (N == null ? void 0 : N.message) ?? String(N)
        }), !1;
      }
    },
    enterTimeEditMode() {
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = S(), v(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v();
    },
    async commitTimeInput(I) {
      var O;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const C = typeof I == "string" ? I.trim() : "";
      if (!C)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v(), b.commitTimeInProgress = !1, !0;
      const L = Kv(C, { localizeFn: h });
      if (L.error)
        return (O = u == null ? void 0 : u.error) == null || O.call(u, L.error), b.suppressBlurCommit = !0, b.editValue = C, v(), b.commitTimeInProgress = !1, !1;
      try {
        const N = await y({
          targetSeconds: L.seconds,
          includeSeconds: L.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: a()
        });
        return N ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = C, v(), N;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(I) {
      const C = !!I;
      return b.manageTimeEnabled === C ? !1 : (b.manageTimeEnabled = C, c() && v(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const I = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = I.sceneAllowsRealTime, I.shouldRender && v(), I.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = S()), v(), !0) : !1;
    }
  };
}
s(tT, "createTimeTriggerWindowController");
function nT({
  element: e,
  showControls: t,
  onDeltaClick: n,
  onTimeDoubleClick: i,
  onTimeInputKeydown: r,
  onTimeInputBlur: o,
  onRealTimeToggleClick: a
}) {
  if (!e || !t) return { deltaButtonCount: 0 };
  const l = Array.from(e.querySelectorAll("[data-delta]"));
  for (const f of l)
    f.addEventListener("click", n);
  const c = e.querySelector('.time-trigger-window__time-value[data-editable="true"]');
  c && c.addEventListener("dblclick", i, { once: !1 });
  const u = e.querySelector(".time-trigger-window__time-input");
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), iT(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", a), { deltaButtonCount: l.length };
}
s(nT, "bindTimeTriggerWindowInteractions");
function iT(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
s(iT, "focusTimeInput");
const tf = P("time-triggers.window");
var qn, Un, is, rs, Ke, rT, Ch, tc, os, as, ss, ls, cs, wh, Lh;
const Rn = class Rn extends $e(Fe) {
  constructor(n = {}) {
    var a;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    A(this, Ke);
    A(this, qn, null);
    A(this, Un, null);
    A(this, is, /* @__PURE__ */ s((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && (_("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    A(this, rs, /* @__PURE__ */ s((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    A(this, os, /* @__PURE__ */ s((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          M(this, Ke, tc).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), M(this, Ke, Ch).call(this));
    }, "#onTimeInputKeydown"));
    A(this, as, /* @__PURE__ */ s((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      M(this, Ke, tc).call(this, o);
    }, "#onTimeInputBlur"));
    A(this, ss, /* @__PURE__ */ s((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    A(this, ls, /* @__PURE__ */ s(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    A(this, cs, /* @__PURE__ */ s(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((a = game.user) != null && a.isGM), this.controller = tT({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ s((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ s(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), k(this, qn, ku(p(this, cs))), k(this, Un, bh(p(this, ss)));
  }
  async _prepareContext() {
    var r, o, a;
    const n = Mu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return Wv({
      components: ((r = game.time) == null ? void 0 : r.components) ?? {},
      worldTime: (o = game.time) == null ? void 0 : o.worldTime,
      timeFormat: n,
      showControls: this.showControls,
      manageTimeEnabled: i.manageTimeEnabled,
      sceneAllowsRealTime: i.sceneAllowsRealTime,
      isGM: ((a = game.user) == null ? void 0 : a.isGM) ?? !1,
      isEditingTime: i.isEditingTime,
      editValue: i.editValue
    });
  }
  async close(n = {}) {
    var r, o;
    if (!n.force)
      return (this.rendered ?? this.isRendered ?? !1) || (_("TimeTriggerWindow close request rerendering", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null
      }), this.render({ force: !0 })), this;
    _("Closing time trigger window", { sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null, force: !0 });
    const i = await super.close(n);
    return M(this, Ke, wh).call(this), M(this, Ke, Lh).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var a;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = nT({
      element: r,
      showControls: this.showControls,
      onDeltaClick: p(this, is),
      onTimeDoubleClick: p(this, rs),
      onTimeInputKeydown: p(this, os),
      onTimeInputBlur: p(this, as),
      onRealTimeToggleClick: p(this, ls)
    });
    this.showControls && _("Binding time trigger interactions", {
      sceneId: ((a = this.scene) == null ? void 0 : a.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
qn = new WeakMap(), Un = new WeakMap(), is = new WeakMap(), rs = new WeakMap(), Ke = new WeakSet(), rT = /* @__PURE__ */ s(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), Ch = /* @__PURE__ */ s(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), tc = /* @__PURE__ */ s(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), os = new WeakMap(), as = new WeakMap(), ss = new WeakMap(), ls = new WeakMap(), cs = new WeakMap(), wh = /* @__PURE__ */ s(function() {
  if (typeof p(this, qn) == "function")
    try {
      p(this, qn).call(this);
    } catch (n) {
      tf.error("Failed to dispose time format subscription.", n);
    }
  k(this, qn, null);
}, "#disposeTimeFormatSubscription"), Lh = /* @__PURE__ */ s(function() {
  if (typeof p(this, Un) == "function")
    try {
      p(this, Un).call(this);
    } catch (n) {
      tf.error("Failed to dispose manage time subscription.", n);
    }
  k(this, Un, null);
}, "#disposeManageTimeSubscription"), s(Rn, "TimeTriggerWindow"), U(Rn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rn, Rn, "DEFAULT_OPTIONS"),
  {
    id: `${x}-time-trigger`,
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
    template: `modules/${x}/templates/time-trigger.html`
  }
});
let ec = Rn;
function bi(e, t = {}) {
  if (typeof e != "function")
    throw new TypeError("createApplicationFactory requires a constructor function.");
  const n = /* @__PURE__ */ s(function(r = {}) {
    const o = foundry.utils.mergeObject(
      t ?? {},
      r ?? {},
      { inplace: !1 }
    );
    return new e(o);
  }, "applicationFactory");
  return n.__eidolonFactorySignature = "options", n.__eidolonFactoryTarget = e, n;
}
s(bi, "createApplicationFactory");
const ba = /* @__PURE__ */ new Map(), nf = /* @__PURE__ */ new Set(), Nu = P("time-triggers.actions");
function oT(e) {
  if (!(e != null && e.id))
    throw new Error(`${x} | Action definitions require an id.`);
  if (ba.has(e.id))
    throw new Error(`${x} | Duplicate time trigger action id: ${e.id}`);
  ba.set(e.id, {
    ...e
  }), _("Registered time trigger action", { actionId: e.id });
}
s(oT, "registerAction");
function _o(e) {
  return ba.get(e) ?? null;
}
s(_o, "getAction");
function aT(e) {
  const t = _o(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
s(aT, "getActionLabel");
function sT() {
  return Array.from(ba.values());
}
s(sT, "listActions");
async function Ih(e, t) {
  var i, r;
  const n = _o(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = w(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Nu.warn("Unknown time trigger action.", { trigger: t }), _("Encountered unknown time trigger action", {
      triggerId: (t == null ? void 0 : t.id) ?? null,
      actionId: (t == null ? void 0 : t.action) ?? null
    });
    return;
  }
  _("Executing action handler", {
    actionId: n.id,
    triggerId: (t == null ? void 0 : t.id) ?? null,
    sceneId: (e == null ? void 0 : e.id) ?? null
  }), await n.execute({ scene: e, trigger: t });
}
s(Ih, "executeTriggerAction");
function lT(e) {
  const t = _o(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: At, localize: w }) ?? [];
}
s(lT, "buildActionSummaryParts");
function cT(e) {
  const t = _o(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: At, localize: w }) ?? "";
}
s(cT, "buildActionFormSection");
function uT(e, t) {
  const n = _o(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
s(uT, "applyActionFormData");
function dT(e, t, n) {
  var o, a;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (nf.has(i)) return;
  nf.add(i);
  const r = w(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, r), Nu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(dT, "warnMissingTriggerData");
async function fT({ scene: e, trigger: t }) {
  var o, a, l, c, u;
  const n = (l = (a = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : a.trim) == null ? void 0 : l.call(a);
  if (!n) {
    dT(e, t, "missing-audio-path");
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
    Nu.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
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
s(fT, "executePlaySoundAction");
oT({
  id: ya,
  label: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: fT,
  buildSummaryParts: /* @__PURE__ */ s(({ trigger: e, escapeHtml: t, localize: n }) => {
    var r;
    return (r = e == null ? void 0 : e.data) != null && r.path ? [`${t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File"))}: ${t(e.data.path)}`] : [];
  }, "buildSummaryParts"),
  buildFormContent: /* @__PURE__ */ s(({ trigger: e, escapeHtml: t, localize: n }) => {
    var l;
    const i = t(n("EIDOLON.TimeTrigger.TriggerSound", "Sound File")), r = t(
      n("EIDOLON.TimeTrigger.TriggerChooseFile", "Select File")
    ), o = t(
      n(
        "EIDOLON.TimeTrigger.TriggerSoundNotes",
        "Select or upload the audio file that should play when this trigger fires."
      )
    ), a = t(((l = e == null ? void 0 : e.data) == null ? void 0 : l.path) ?? "");
    return `
      <label>${i}</label>
      <div class="form-fields">
        <input type="text" name="playSoundPath" value="${a}" data-dtype="String">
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
  prepareFormData: /* @__PURE__ */ s(({ trigger: e, formData: t }) => {
    var n, i;
    e.data.path = ((i = (n = t.playSoundPath) == null ? void 0 : n.trim) == null ? void 0 : i.call(n)) ?? "";
  }, "prepareFormData")
});
const mT = P("time-triggers.storage");
function hr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, x, dh);
  if (!t) return [];
  const n = Pe(t), i = Array.isArray(n) ? n : [];
  return _("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
s(hr, "getTimeTriggers");
async function kh(e, t) {
  e != null && e.setFlag && (_("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(x, dh, t));
}
s(kh, "setTimeTriggers");
function hT(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, x, Zo);
  if (!t) return {};
  const n = Pe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, a] of Object.entries(n))
    typeof a == "number" && Number.isFinite(a) && (i[o] = a);
  return _("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
s(hT, "getTimeTriggerHistory");
async function pl(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, x, Zo)) ?? {}, r = {};
  if (i && typeof i == "object")
    for (const [h, m] of Object.entries(i))
      typeof m == "number" && Number.isFinite(m) && (r[h] = m);
  const o = Object.keys(n), a = Object.keys(r);
  if (typeof ((u = foundry == null ? void 0 : foundry.utils) == null ? void 0 : u.deepEqual) == "function" ? foundry.utils.deepEqual(r, n) : JSON.stringify(r) === JSON.stringify(n)) {
    _("Skip history update because state is unchanged", {
      sceneId: (e == null ? void 0 : e.id) ?? null
    });
    return;
  }
  _("Updating time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: o,
    removedKeys: a.filter((h) => !o.includes(h))
  });
  try {
    a.length && typeof e.unsetFlag == "function" && await e.unsetFlag(x, Zo), o.length && await e.setFlag(x, Zo, n);
  } catch (h) {
    mT.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      w(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
s(pl, "updateTimeTriggerHistory");
function gT({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = mh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, a = pT(e), l = [], c = [];
  let u = yT(o, a, l);
  if (i <= n)
    return u = bT({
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
  const d = vT({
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
s(gT, "createTimeTriggerEvaluationPlan");
function pT(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
s(pT, "collectValidTriggerIds");
function yT(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
s(yT, "pruneDeletedTriggerHistory");
function bT({
  triggers: e,
  history: t,
  currentWorldTime: n,
  historyChanged: i,
  diagnostics: r
}) {
  let o = !!i;
  for (const a of e) {
    if (!(a != null && a.id) || !a.allowReplayOnRewind) continue;
    const l = t[a.id];
    if (typeof l != "number") {
      r.push({ type: "rewind-history-missing", triggerId: a.id });
      continue;
    }
    n < l ? (delete t[a.id], o = !0, r.push({
      type: "rewind-history-cleared",
      triggerId: a.id,
      lastFired: l,
      currentWorldTime: n
    })) : r.push({
      type: "rewind-history-preserved",
      triggerId: a.id,
      lastFired: l,
      currentWorldTime: n
    });
  }
  return o;
}
s(bT, "handleWorldTimeRewind");
function vT({
  triggers: e,
  history: t,
  start: n,
  end: i,
  parseTriggerTime: r,
  invalidTriggers: o,
  diagnostics: a
}) {
  const l = [], c = Math.floor(n / Pi), u = Math.floor(i / Pi);
  for (const d of e) {
    if (!(d != null && d.id)) continue;
    const f = r(d.time);
    if (f === null) {
      o.push(d), a.push({
        type: "invalid-trigger-time",
        triggerId: d.id,
        time: d.time
      });
      continue;
    }
    for (let h = c; h <= u; h++) {
      const m = h * Pi + f;
      if (m < n || m > i) continue;
      const g = t[d.id];
      if (typeof g == "number" && g >= m) {
        a.push({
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
s(vT, "collectTriggersToFire");
const rf = /* @__PURE__ */ new Set(), Oh = P("time-triggers.evaluator");
async function TT(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    _("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    _("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(x, pa)) {
    _("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = hr(e);
  if (!o.length) {
    _("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const a = hT(e);
  fr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = gT({
      triggers: o,
      history: a,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (ST(u.diagnostics), CT(e, u.invalidTriggers), u.mode === "rewind") {
      _("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && (_("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await pl(e, u.history));
      return;
    }
    if (_("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await pl(e, u.history), _("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await ET({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), _("Persisting trigger history updates", { sceneId: e.id }), await pl(e, u.history);
  } finally {
    mr();
  }
}
s(TT, "evaluateSceneTimeTriggers");
async function ET({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, a;
  for (const l of t)
    try {
      _("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await Ih(e, l.trigger);
    } catch (c) {
      Oh.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (a = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || a.call(
        o,
        w(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), _("Trigger execution failed", {
        triggerId: l.trigger.id,
        message: (c == null ? void 0 : c.message) ?? String(c)
      });
    } finally {
      n[l.trigger.id] = l.absoluteTime, _("Recorded trigger execution", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      });
    }
}
s(ET, "executeQueuedTimeTriggers");
function ST(e) {
  for (const t of e ?? [])
    t.type === "history-pruned" ? _("Pruned deleted trigger history", { triggerId: t.triggerId }) : t.type === "rewind-history-cleared" ? _("Clearing trigger history due to rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-preserved" ? _("Preserving trigger history after rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-missing" ? _("No history stored for rewind-enabled trigger", {
      triggerId: t.triggerId
    }) : t.type === "invalid-trigger-time" ? _("Skipping trigger with invalid time", {
      triggerId: t.triggerId,
      time: t.time
    }) : t.type === "already-fired" && _("Skipping trigger because it already fired within window", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      absoluteTime: t.absoluteTime
    });
}
s(ST, "logEvaluationPlanDiagnostics");
function CT(e, t) {
  for (const n of t ?? [])
    wT(e, n);
}
s(CT, "warnInvalidTriggerTimes");
function wT(e, t) {
  var r, o, a;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (rf.has(n)) return;
  rf.add(n);
  const i = w(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (a = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || a.call(o, i), Oh.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(wT, "warnInvalidTriggerTime");
const LT = P("time-triggers.manager");
var he, Ne, jn, us, Ah;
const _d = class _d {
  constructor({ windowFactory: t } = {}) {
    A(this, us);
    A(this, he, null);
    A(this, Ne, null);
    A(this, jn);
    const n = bi(ec);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? k(this, jn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : k(this, jn, t) : k(this, jn, /* @__PURE__ */ s((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    _("TimeTriggerManager#onReady", { worldTime: t }), t !== null && k(this, Ne, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? wr();
    _("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = wr();
    _("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    _("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!p(this, he)
    }), p(this, he) && p(this, he).render();
    const i = wr(), r = M(this, us, Ah).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(x, pa), r = !!t.getFlag(x, Wl), o = !!t.getFlag(x, Gl);
    if (_("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, he) && (_("Closing time trigger window", { reason: "not-visible" }), p(this, he).close({ force: !0 }), k(this, he, null));
      return;
    }
    const l = !!n;
    if (p(this, he) && ((u = p(this, he).scene) == null ? void 0 : u.id) === t.id) {
      _("Refreshing existing time trigger window", { sceneId: t.id }), p(this, he).showControls = l, p(this, he).render();
      return;
    }
    p(this, he) && (_("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, he).scene) == null ? void 0 : d.id) ?? null
    }), p(this, he).close({ force: !0 })), k(this, he, p(this, jn).call(this, t, { showControls: l })), _("Rendering new time trigger window", { sceneId: t.id }), p(this, he).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? wr();
    if (!r) {
      _("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && k(this, Ne, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const a = typeof i == "number" && Number.isFinite(i) ? i : null, l = a !== null ? a : typeof p(this, Ne) == "number" && Number.isFinite(p(this, Ne)) ? p(this, Ne) : o;
    fr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: a !== null
    });
    try {
      await TT(r, l, o);
    } catch (u) {
      LT.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), _("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      k(this, Ne, o), mr();
    }
  }
};
he = new WeakMap(), Ne = new WeakMap(), jn = new WeakMap(), us = new WeakSet(), Ah = /* @__PURE__ */ s(function(t, n) {
  return typeof p(this, Ne) == "number" && Number.isFinite(p(this, Ne)) ? (_("Resolved previous world time from cache", {
    previousWorldTime: p(this, Ne)
  }), p(this, Ne)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (_("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), s(_d, "TimeTriggerManager");
let nc = _d;
function me(e, { logger: t = null } = {}) {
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
s(me, "createHookRegistrationGuard");
function Uo(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
s(Uo, "canControlTime");
function ic(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
s(ic, "isCombatDocumentActive");
function of(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
s(of, "hasCombatStarted");
function af(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (ic(r, e) && of(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && ic(n, e) && of(n));
}
s(af, "isCombatRunning");
function IT(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
s(IT, "hydrateRoundTracking");
function kT({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, a = n.get(e.id), l = a ? Math.max(a, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
s(kT, "resolveCombatRoundChange");
function Mh() {
  const e = wr();
  return ve(e) ? e : null;
}
s(Mh, "getActiveSceneDocument");
function OT(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(x, wu);
  } catch (t) {
    return _("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
s(OT, "isSceneRealTimeAllowed");
function AT(e) {
  const t = ve(e) ? e : Mh();
  return {
    scene: t,
    allows: OT(t)
  };
}
s(AT, "resolveSceneAutomationState");
var qt, Vn, yt, Bi, Wn, W, ds, Nh;
const Dd = class Dd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ s(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: a = MT,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ s(() => {
      var E, v;
      const b = (v = (E = globalThis.game) == null ? void 0 : E.time) == null ? void 0 : v.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ s(() => {
      var b, E;
      return ((E = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : E.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((y) => (y = globalThis.setInterval) == null ? void 0 : y.bind(globalThis))(),
    clearIntervalFn: f = ((T) => (T = globalThis.clearInterval) == null ? void 0 : T.bind(globalThis))(),
    debug: h = _,
    logger: m = console,
    moduleId: g = x
  }) {
    A(this, ds);
    A(this, qt, null);
    A(this, Vn, null);
    A(this, yt, 0);
    A(this, Bi, null);
    A(this, Wn, !1);
    A(this, W);
    k(this, W, {
      isEnabled: t,
      isSceneAllowed: n,
      canControlTime: i,
      isCombatRunning: r,
      getPaused: o,
      getTimestamp: a,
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
    p(this, qt) === null && typeof p(this, W).setIntervalFn == "function" && (k(this, Vn, p(this, W).getTimestamp()), k(this, qt, p(this, W).setIntervalFn(() => this.tick(), 1e3)), p(this, W).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    p(this, qt) !== null && ((n = (t = p(this, W)).clearIntervalFn) == null || n.call(t, p(this, qt)), k(this, qt, null), p(this, W).debug("GameTimeAutomation | Stopped real-time ticker")), k(this, Vn, null), k(this, yt, 0), k(this, Wn, !1);
  }
  tick() {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || !p(this, W).canControlTime()) {
      this.stop();
      return;
    }
    const t = p(this, W).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = p(this, Vn) ?? t, i = (t - n) / 1e3;
    if (k(this, Vn, t), !Number.isFinite(i) || i <= 0) return;
    const r = p(this, W).getPaused(), o = p(this, W).isCombatRunning();
    if (r || o) {
      p(this, Wn) || p(this, W).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), k(this, Wn, !0), k(this, yt, 0);
      return;
    }
    k(this, Wn, !1), p(this, W).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (k(this, yt, p(this, yt) + n), !p(this, Bi) && k(this, Bi, M(this, ds, Nh).call(this)));
  }
};
qt = new WeakMap(), Vn = new WeakMap(), yt = new WeakMap(), Bi = new WeakMap(), Wn = new WeakMap(), W = new WeakMap(), ds = new WeakSet(), Nh = /* @__PURE__ */ s(async function() {
  var t, n, i, r;
  for (; p(this, yt) > 0; ) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || p(this, W).getPaused() || !p(this, W).canControlTime() || p(this, W).isCombatRunning()) {
      k(this, yt, 0);
      break;
    }
    const o = p(this, yt);
    k(this, yt, 0);
    try {
      const a = p(this, W).advanceTime ?? p(this, W).getAdvanceTime();
      if (typeof a == "function")
        p(this, W).debug("GameTimeAutomation | Advancing world time", { delta: o }), await a(o), p(this, W).debug("GameTimeAutomation | World time advanced", {
          worldTime: p(this, W).getWorldTime()
        });
      else {
        (n = (t = p(this, W).logger).warn) == null || n.call(
          t,
          `${p(this, W).moduleId} | game.time.advance is unavailable; cannot manage world time.`
        );
        break;
      }
    } catch (a) {
      (r = (i = p(this, W).logger).error) == null || r.call(i, `${p(this, W).moduleId} | Failed to advance world time`, a);
      break;
    }
  }
  k(this, Bi, null);
}, "#flushQueue"), s(Dd, "RealTimeAdvanceController");
let rc = Dd;
function MT() {
  var e;
  try {
    if (typeof ((e = globalThis.performance) == null ? void 0 : e.now) == "function")
      return globalThis.performance.now();
  } catch (t) {
    _("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: (t == null ? void 0 : t.message) ?? String(t)
    });
  }
  return Date.now();
}
s(MT, "defaultTimestamp");
var Ut, Kr, bt, fs, ms, Jr, Xr, rn, Gn, de, ac, pt, hs, gs, ps, ys, bs, vs, ta, Ts, Es;
const Pd = class Pd {
  constructor() {
    A(this, de);
    A(this, Ut, !1);
    A(this, Kr, Mo);
    A(this, bt, /* @__PURE__ */ new Map());
    A(this, fs, null);
    A(this, ms, null);
    A(this, Jr, !1);
    A(this, Xr, !1);
    A(this, rn, !1);
    A(this, Gn, null);
    A(this, hs, /* @__PURE__ */ s((t, n = {}) => {
      _("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), M(this, de, pt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    A(this, gs, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, bt).set(t.id, Math.max(t.round ?? 0, 1)), _("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, de, pt).call(this));
    }, "#handleCombatStart"));
    A(this, ps, /* @__PURE__ */ s((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = kT({
        combat: t,
        round: n,
        processedRounds: p(this, bt),
        secondsPerRound: p(this, Kr)
      });
      _("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: p(this, Ut),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && p(this, Ut) && p(this, rn) && !(game != null && game.paused) && Uo() && ic(t) && o > 0 && (_("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), p(this, Gn).queue(o)), p(this, bt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    A(this, ys, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), _("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, de, pt).call(this));
    }, "#handleCombatEnd"));
    A(this, bs, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, bt).delete(t.id), _("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, de, pt).call(this));
    }, "#handleCombatDelete"));
    A(this, vs, /* @__PURE__ */ s((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, bt).set(t.id, i), _("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && M(this, de, pt).call(this);
      }
    }, "#handleCombatUpdate"));
    A(this, Ts, /* @__PURE__ */ s((t) => {
      M(this, de, ta).call(this, t == null ? void 0 : t.scene), M(this, de, pt).call(this);
    }, "#handleCanvasReady"));
    A(this, Es, /* @__PURE__ */ s((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = Mh();
      if (!n || n.id !== t.id) return;
      M(this, de, ta).call(this, t) && M(this, de, pt).call(this);
    }, "#handleSceneUpdate"));
    k(this, Gn, new rc({
      isEnabled: /* @__PURE__ */ s(() => p(this, Ut), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ s(() => p(this, rn), "isSceneAllowed"),
      canControlTime: Uo,
      isCombatRunning: af
    }));
  }
  registerHooks() {
    p(this, Jr) || (k(this, Jr, !0), Hooks.on("pauseGame", p(this, hs)), Hooks.on("combatStart", p(this, gs)), Hooks.on("combatRound", p(this, ps)), Hooks.on("combatEnd", p(this, ys)), Hooks.on("deleteCombat", p(this, bs)), Hooks.on("updateCombat", p(this, vs)), Hooks.on("canvasReady", p(this, Ts)), Hooks.on("updateScene", p(this, Es)));
  }
  initialize() {
    p(this, Xr) || (k(this, Xr, !0), k(this, fs, bh((t) => {
      const n = !!t, i = n !== p(this, Ut);
      k(this, Ut, n), _("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, de, ac).call(this), M(this, de, pt).call(this);
    })), k(this, ms, $v((t) => {
      k(this, Kr, t), _("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, de, ac).call(this), M(this, de, ta).call(this), M(this, de, pt).call(this));
  }
};
Ut = new WeakMap(), Kr = new WeakMap(), bt = new WeakMap(), fs = new WeakMap(), ms = new WeakMap(), Jr = new WeakMap(), Xr = new WeakMap(), rn = new WeakMap(), Gn = new WeakMap(), de = new WeakSet(), ac = /* @__PURE__ */ s(function() {
  IT(p(this, bt));
}, "#hydrateRoundTracking"), pt = /* @__PURE__ */ s(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, Ut), r = p(this, rn), o = i && r, a = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Uo(),
    combatRunning: af(),
    overrideApplied: typeof t == "boolean"
  };
  if (_("GameTimeAutomation | Sync running state", a), !o || !Uo()) {
    p(this, Gn).stop();
    return;
  }
  p(this, Gn).start();
}, "#syncRunningState"), hs = new WeakMap(), gs = new WeakMap(), ps = new WeakMap(), ys = new WeakMap(), bs = new WeakMap(), vs = new WeakMap(), ta = /* @__PURE__ */ s(function(t) {
  const { scene: n, allows: i } = AT(t), r = p(this, rn);
  return k(this, rn, i), r !== i ? (_("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Ts = new WeakMap(), Es = new WeakMap(), s(Pd, "GameTimeAutomation");
let oc = Pd;
function NT({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ s(() => "", "buildActionSection"),
  getTimeValues: i = Eh,
  getPeriods: r = Bv,
  localizeFn: o = w
} = {}) {
  const a = e ?? { action: ya, data: {} }, l = a.action ?? ya, c = i(a.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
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
    actions: xT(t, l),
    actionSections: _T(t, a, l, n),
    allowReplayOnRewind: !!a.allowReplayOnRewind,
    labels: DT(o)
  };
}
s(NT, "buildTriggerFormContext");
function xT(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
s(xT, "buildActionOptions");
function _T(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, a = i(o);
    return a ? {
      id: r.id,
      visible: r.id === n,
      content: a
    } : null;
  }).filter(Boolean);
}
s(_T, "buildActionSections");
function DT(e) {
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
s(DT, "buildTriggerFormLabels");
async function PT({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = hr,
  setTriggers: a = kh,
  generateId: l = Mv,
  applyActionData: c = /* @__PURE__ */ s(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = w,
  logger: f = console,
  debug: h = _
} = {}) {
  var T;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? ya,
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
    await a(e, y), h("Trigger list saved", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      triggerCount: y.length
    });
  } catch (b) {
    throw f.error(`${x} | Failed to save time trigger`, b), (T = u == null ? void 0 : u.error) == null || T.call(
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
      f.error(`${x} | Trigger onSave callback failed`, b), h("Trigger onSave callback failed", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    }
  return {
    trigger: g,
    triggers: y
  };
}
s(PT, "persistTriggerFormData");
function FT({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = Eh
} = {}) {
  const r = t === "24h" ? "24h" : "12h", o = n[0] ?? "";
  if (!e)
    return {
      canonical: "",
      hour: "",
      minute: "",
      period: r === "12h" ? o : ""
    };
  const a = typeof e.canonical == "string" ? e.canonical : "", l = typeof e.period == "string" ? e.period : "", c = typeof e.hour == "string" ? e.hour : "", u = typeof e.minute == "string" ? e.minute : "";
  let d = "", f = "", h = l, m = a;
  if (a) {
    const g = i(a, r);
    d = g.hour ?? "", f = g.minute ?? "", m = g.canonical ?? a, h = r === "12h" ? g.period ?? l : "";
  } else
    d = c, f = u, r !== "12h" && (h = "");
  return {
    canonical: m ?? "",
    hour: d ?? "",
    minute: f ?? "",
    period: $T(h, n, r)
  };
}
s(FT, "resolveRestoredTimeInputs");
function $T(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
s($T, "resolvePeriodValue");
function RT(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = qT(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: jT(t)
  };
}
s(RT, "captureTriggerFormState");
function HT(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  VT(e, i), WT(e, r, { syncTimeInputValue: n });
}
s(HT, "restoreTriggerFormState");
function BT(e, { debug: t = /* @__PURE__ */ s(() => {
}, "debug"), sceneId: n = null, triggerId: i = null } = {}) {
  var h;
  if (!(e instanceof HTMLFormElement)) return { cleanup: null, sync: null };
  const r = e.querySelector("[data-time-format]"), o = ((h = r == null ? void 0 : r.dataset) == null ? void 0 : h.timeFormat) ?? null;
  if (o !== "12h" && o !== "24h")
    return { cleanup: null, sync: null };
  const a = r.querySelector("[data-time-hidden]"), l = r.querySelector("[data-time-hour]"), c = r.querySelector("[data-time-minute]"), u = o === "12h" ? r.querySelector("[data-time-period]") : null;
  if (!a || !l || !c || o === "12h" && !u)
    return t("Trigger form time inputs missing elements", {
      format: o,
      hasHidden: !!a,
      hasHour: !!l,
      hasMinute: !!c,
      hasPeriod: !!u
    }), { cleanup: null, sync: null };
  const d = [l, c, ...u ? [u] : []], f = /* @__PURE__ */ s(() => {
    const { canonical: m, error: g } = Uv(
      {
        hour: l.value,
        minute: c.value,
        period: (u == null ? void 0 : u.value) ?? null,
        time: a.value
      },
      o
    );
    a.value = m ?? "";
    const y = g ?? "";
    a.setCustomValidity(y), d.forEach((T) => {
      T.setCustomValidity(y);
    });
  }, "sync");
  return d.forEach((m) => {
    m.addEventListener("input", f), m.addEventListener("change", f);
  }), f(), t("Trigger form configured for time input", {
    format: o,
    sceneId: n,
    triggerId: i
  }), {
    cleanup: /* @__PURE__ */ s(() => {
      d.forEach((m) => {
        m.removeEventListener("input", f), m.removeEventListener("change", f);
      });
    }, "cleanup"),
    sync: f
  };
}
s(BT, "setupTriggerTimeInput");
function qT(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || UT(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
s(qT, "captureControlState");
function UT(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
s(UT, "isTimeControl");
function jT(e) {
  var a;
  const t = e.querySelector("[data-time-format]");
  if (!(t instanceof HTMLElement)) return null;
  const n = t.querySelector("[data-time-hidden]"), i = t.querySelector("[data-time-hour]"), r = t.querySelector("[data-time-minute]"), o = t.querySelector("[data-time-period]");
  return {
    format: ((a = t.dataset) == null ? void 0 : a.timeFormat) ?? null,
    canonical: n instanceof HTMLInputElement ? n.value : "",
    hour: i instanceof HTMLInputElement ? i.value : "",
    minute: r instanceof HTMLInputElement ? r.value : "",
    period: o instanceof HTMLSelectElement ? o.value : ""
  };
}
s(jT, "captureTimeState");
function VT(e, t) {
  if (!Array.isArray(t) || t.length === 0) return;
  const n = typeof (CSS == null ? void 0 : CSS.escape) == "function" ? CSS.escape : (i) => i;
  for (const i of t) {
    if (!i || typeof i.name != "string") continue;
    const r = n(i.name);
    if (i.kind === "checkbox" || i.kind === "radio") {
      const a = `input[type="${i.kind}"][name="${r}"]`, l = e.querySelectorAll(a);
      l.forEach((c) => {
        c instanceof HTMLInputElement && (l.length === 1 || c.value === i.value) && (c.checked = !!i.checked);
      });
      continue;
    }
    if (i.kind === "select-multiple") {
      const a = e.querySelector(`select[name="${r}"]`);
      if (!(a instanceof HTMLSelectElement)) continue;
      const l = new Set(Array.isArray(i.values) ? i.values : []);
      Array.from(a.options ?? []).forEach((c) => {
        c.selected = l.has(c.value);
      });
      continue;
    }
    const o = e.querySelector(`[name="${r}"]`);
    (o instanceof HTMLInputElement || o instanceof HTMLSelectElement || o instanceof HTMLTextAreaElement) && (o.value = i.value ?? "");
  }
}
s(VT, "restoreFieldValues");
function WT(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), a = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = FT({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), a instanceof HTMLInputElement && (a.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
s(WT, "restoreTimeInputs");
function GT({
  form: e,
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ s(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  if (!(e instanceof HTMLFormElement)) return;
  const o = e.querySelector("[data-action-select]");
  o && (o.addEventListener("change", (a) => {
    const l = a.currentTarget, c = l == null ? void 0 : l.closest("form");
    c && (i("Trigger action selection changed", {
      sceneId: t,
      triggerId: n,
      actionId: (l == null ? void 0 : l.value) ?? null
    }), sf(l.value, c));
  }), sf(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((a) => {
    a.addEventListener("click", (l) => {
      zT(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
s(GT, "bindTriggerActionControls");
function sf(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
s(sf, "updateTriggerActionSections");
function zT(e, {
  sceneId: t = null,
  triggerId: n = null,
  debug: i = /* @__PURE__ */ s(() => {
  }, "debug"),
  FilePickerClass: r = globalThis.FilePicker
} = {}) {
  var f, h, m;
  e.preventDefault();
  const o = e.currentTarget, a = o == null ? void 0 : o.closest("form");
  if (!a) return;
  const l = (f = o.dataset) == null ? void 0 : f.target;
  if (!l) return;
  const c = typeof ((h = globalThis.CSS) == null ? void 0 : h.escape) == "function" ? globalThis.CSS.escape : (g) => g, u = a.querySelector(`[name="${c(l)}"]`);
  if (!u) return;
  i("Opening file picker for trigger", {
    sceneId: t,
    triggerId: n,
    target: l
  }), new r({
    type: ((m = o.dataset) == null ? void 0 : m.type) || "audio",
    current: u.value,
    callback: /* @__PURE__ */ s((g) => {
      u.value = g, u.dispatchEvent(new Event("change")), i("Trigger form file selected", {
        sceneId: t,
        triggerId: n,
        target: l,
        path: g
      });
    }, "callback")
  }).render({ force: !0 });
}
s(zT, "onTriggerFilePickerClick");
const YT = P("time-triggers.trigger-form");
var eh, on, jt, zn, Vt, Ss, Nt, xh, _h, Cs, Dh, Ph;
const Ft = class Ft extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: a, ...l } = n ?? {};
    super(l);
    A(this, Nt);
    A(this, on, null);
    A(this, jt, null);
    A(this, zn, null);
    A(this, Vt, null);
    A(this, Ss, /* @__PURE__ */ s(() => {
      (this.rendered ?? this.isRendered ?? !1) && (k(this, Vt, RT(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    A(this, Cs, /* @__PURE__ */ s(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (_("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Nt, Dh).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof a == "function" ? a : null, k(this, zn, ku(p(this, Ss)));
  }
  async _prepareContext() {
    var n, i;
    fr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return NT({
        trigger: this.trigger,
        actions: sT(),
        buildActionSection: cT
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
    _("Trigger form rendered", {
      sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
      triggerId: ((c = this.trigger) == null ? void 0 : c.id) ?? null
    });
    const o = Array.from(((u = document == null ? void 0 : document.body) == null ? void 0 : u.classList) ?? []).find(
      (h) => h.startsWith("theme-")
    );
    o && r.classList.add(o);
    const a = r.querySelector("form");
    a && (M(this, Nt, _h).call(this, a), M(this, Nt, xh).call(this, a), a.addEventListener("submit", p(this, Cs)), GT({
      form: a,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: _
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, on)) == null || i.call(this), k(this, on, null), k(this, jt, null), k(this, Vt, null), typeof p(this, zn) == "function")
      try {
        p(this, zn).call(this);
      } catch (r) {
        YT.error("Failed to dispose trigger form time format subscription.", r);
      }
    return k(this, zn, null), super.close(n);
  }
};
on = new WeakMap(), jt = new WeakMap(), zn = new WeakMap(), Vt = new WeakMap(), Ss = new WeakMap(), Nt = new WeakSet(), xh = /* @__PURE__ */ s(function(n) {
  if (!p(this, Vt)) return;
  if (!(n instanceof HTMLFormElement)) {
    k(this, Vt, null);
    return;
  }
  const i = p(this, Vt);
  k(this, Vt, null), HT(n, i, {
    syncTimeInputValue: p(this, jt)
  });
}, "#restorePendingFormState"), _h = /* @__PURE__ */ s(function(n) {
  var r, o, a;
  (r = p(this, on)) == null || r.call(this), k(this, on, null), k(this, jt, null);
  const i = BT(n, {
    debug: _,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((a = this.trigger) == null ? void 0 : a.id) ?? null
  });
  k(this, on, i.cleanup), k(this, jt, i.sync);
}, "#setupTimeInput"), Cs = new WeakMap(), Dh = /* @__PURE__ */ s(async function(n) {
  var o, a, l, c, u;
  if (typeof p(this, jt) == "function" && p(this, jt).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), _("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((a = this.trigger) == null ? void 0 : a.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((l = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : l.checked) ?? !1, _("Processing trigger form submission", {
    sceneId: ((c = this.scene) == null ? void 0 : c.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await M(this, Nt, Ph).call(this, r), await this.close();
}, "#handleSubmit"), Ph = /* @__PURE__ */ s(async function(n) {
  await PT({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: uT
  });
}, "#persistTrigger"), s(Ft, "TriggerFormApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${x}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((eh = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : eh.classes) ?? [], "standard-form", "themed"])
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
    template: `modules/${x}/templates/time-trigger-form.html`
  }
});
let sc = Ft;
function KT({
  scene: e,
  triggers: t = [],
  formatTime: n = Th,
  getActionLabel: i = /* @__PURE__ */ s((a) => a, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ s(() => [], "buildActionSummaryParts"),
  localizeFn: o = w
} = {}) {
  var m, g, y;
  const a = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((T, b) => {
    const S = (T.time ? n(T.time) : "") || T.time || "" || f, I = i(T.action), C = [
      `${u} ${S}`,
      `${d} ${I}`,
      ...r(T)
    ];
    return {
      index: b,
      summaryParts: C,
      tooltips: {
        triggerNow: a,
        edit: l,
        delete: c
      }
    };
  });
  return {
    flags: {
      active: `flags.${x}.${pa}`,
      hideWindow: `flags.${x}.${Wl}`,
      showPlayerWindow: `flags.${x}.${Gl}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, x, pa)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, x, Wl)),
      showPlayerWindow: !!((y = e == null ? void 0 : e.getFlag) != null && y.call(e, x, Gl))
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
s(KT, "buildTimeTriggerSceneTabContext");
async function JT({
  scene: e,
  index: t,
  getTriggers: n = hr,
  setTriggers: i = kh,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = w,
  logger: a = console,
  debug: l = _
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
    return a.error(`${x} | Failed to delete time trigger`, h), (f = r == null ? void 0 : r.error) == null || f.call(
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
s(JT, "deleteSceneTimeTrigger");
async function XT({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = hr,
  executeAction: r = /* @__PURE__ */ s(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: a = w,
  logger: l = console,
  debug: c = _
} = {}) {
  var h, m, g;
  if (!Number.isInteger(t)) return { success: !1, trigger: null };
  const f = i(e)[t];
  if (!f) return { success: !1, trigger: null };
  if (!n)
    return (h = o == null ? void 0 : o.warn) == null || h.call(
      o,
      a("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
    ), { success: !1, trigger: f };
  try {
    return c("Manually firing trigger", { sceneId: (e == null ? void 0 : e.id) ?? null, triggerId: f.id, index: t }), await r(e, f), (m = o == null ? void 0 : o.info) == null || m.call(
      o,
      a(
        "EIDOLON.TimeTrigger.TriggerNowSuccess",
        "Triggered the selected time trigger."
      )
    ), { success: !0, trigger: f };
  } catch (y) {
    return l.error(`${x} | Failed to execute time trigger manually`, y), (g = o == null ? void 0 : o.error) == null || g.call(
      o,
      a(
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
s(XT, "fireSceneTimeTrigger");
function ge(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
s(ge, "asHTMLElement");
function Bs(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
s(Bs, "isAppV2");
function xu(e, t, n, i = {}) {
  if (Bs(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((a) => a._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      QT(e, t);
    }
  }
}
s(xu, "setActiveTab");
function QT(e, t) {
  var a;
  const n = ((a = e.element) == null ? void 0 : a[0]) ?? e.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("nav.sheet-tabs") ?? n.querySelector("nav.tabs");
  i && i.querySelectorAll("[data-tab]").forEach((l) => l.classList.remove("active")), n.querySelectorAll(".tab[data-tab]").forEach((l) => {
    l.classList.remove("active"), l.setAttribute("hidden", "true");
  });
  const r = i == null ? void 0 : i.querySelector(`[data-tab="${t}"]`), o = n.querySelector(`.tab[data-tab="${t}"]`);
  r == null || r.classList.add("active"), o && (o.classList.add("active"), o.removeAttribute("hidden"));
}
s(QT, "_manualTabActivation");
function ct(e) {
  var t, n, i, r;
  return typeof e != "string" ? "" : typeof ((n = (t = globalThis.foundry) == null ? void 0 : t.utils) == null ? void 0 : n.escapeHTML) == "function" ? globalThis.foundry.utils.escapeHTML(e) : typeof ((r = (i = globalThis.Handlebars) == null ? void 0 : i.Utils) == null ? void 0 : r.escapeExpression) == "function" ? globalThis.Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
s(ct, "escapeHTML");
function lc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
s(lc, "sharedPathDepth");
function Fh(e) {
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
s(Fh, "readFormData");
const lf = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function ZT({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ s(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Bs({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const a = o[lf] ?? /* @__PURE__ */ new Set();
  if (a.has(e)) return;
  a.add(e), o[lf] = a;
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
s(ZT, "patchV13SceneConfigTabs");
function $h(e, t, { tabIcon: n, v2: i }) {
  var a;
  if (!n) {
    e.textContent = t;
    return;
  }
  const r = (a = e.querySelector("i")) == null ? void 0 : a.cloneNode(!0);
  e.textContent = "";
  const o = r ?? document.createElement("i");
  if (r || (o.className = n, i && (o.inert = !0)), e.append(o, " "), i) {
    const l = document.createElement("span");
    l.textContent = t, e.append(l);
  } else
    e.append(document.createTextNode(t));
}
s($h, "setSceneConfigButtonContent");
function Rh(e, t, n) {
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
s(Rh, "invokeSceneConfigTabCleanup");
function Hh({ tab: e, tabButton: t }) {
  const n = /* @__PURE__ */ s(() => {
    var r, o;
    ((r = t.classList) != null && r.contains("active") || e.classList.contains("active")) && ((o = t.classList) == null || o.add("active"), e.classList.add("active"), e.removeAttribute("hidden"), e.removeAttribute("aria-hidden"), e.style.display === "none" && (e.style.display = ""));
  }, "ensureTabVisible");
  return {
    ensureTabVisible: n,
    scheduleEnsureTabVisible: /* @__PURE__ */ s(() => {
      n(), requestAnimationFrame(n);
    }, "scheduleEnsureTabVisible")
  };
}
s(Hh, "createSceneConfigTabVisibilityController");
function Bh({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: a
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  Rh(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: a.ensureTabVisible,
    scheduleEnsureTabVisible: a.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && eE(e, r, f), c == null || c(d);
}
s(Bh, "renderSceneConfigTabContent");
function eE(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
s(eE, "registerSceneConfigTabCleanup");
function qh(e) {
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
s(qh, "findFooterElement");
function tE(e, t) {
  var l, c, u, d, f, h, m, g, y, T, b, E, v, S, I;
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
  ].find((C) => C instanceof HTMLElement), a = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((T = (y = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : y.dataset) == null ? void 0 : T.group) ?? ((v = (E = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : E.dataset) == null ? void 0 : v.group) ?? ((I = (S = e._tabs) == null ? void 0 : S[0]) == null ? void 0 : I._group) ?? null;
  return { nav: i, body: o, groupName: a };
}
s(tE, "resolveSceneConfigV1Mount");
function nE({
  app: e,
  nav: t,
  scene: n,
  tabId: i,
  tabIcon: r,
  groupName: o,
  label: a,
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
  return $h(d, a, {
    tabIcon: r,
    v2: u
  }), d;
}
s(nE, "ensureSceneConfigV1Button");
function iE({
  app: e,
  body: t,
  scene: n,
  tabId: i,
  groupName: r,
  onTabCreate: o,
  log: a
}) {
  let l = t.querySelector(`.tab[data-tab="${i}"]`), c = !1;
  if (!l) {
    c = !0, l = document.createElement("div"), l.classList.add("tab"), l.dataset.tab = i, r && (l.dataset.group = r);
    const u = qh(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), a("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
s(iE, "ensureSceneConfigV1Panel");
function rE({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
s(rE, "syncSceneConfigV1InitialState");
function oE({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, xu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const a = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(a) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(a, "true"));
}
s(oE, "bindSceneConfigV1TabActivation");
function aE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Bs(e) ? sE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : Uh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
s(aE, "renderSceneConfigTab");
function Uh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var I;
  const {
    tabId: o,
    tabIcon: a,
    renderLabel: l,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = tE(e, t), { nav: g, body: y, groupName: T } = m;
  if (!g || !y) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!y
    });
    return;
  }
  const b = nE({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: a,
    groupName: T,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Bs(e)
  }), { tab: E, isNewTab: v } = iE({
    app: e,
    body: y,
    scene: n,
    tabId: o,
    groupName: T,
    onTabCreate: d,
    log: h
  });
  rE({ app: e, nav: g, body: y, tabId: o, tabButton: b, tab: E });
  const S = Hh({ tab: E, tabButton: b });
  oE({ app: e, nav: g, tabId: o, tabButton: b, groupName: T, visibility: S }), Bh({
    app: e,
    scene: n,
    tab: E,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: S
  }), v && ((I = e.setPosition) == null || I.call(e, { height: "auto" }));
}
s(Uh, "renderSceneConfigTabV1");
function sE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: a, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), Uh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  $h(d, a({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = Hh({ tab: u, tabButton: d });
  Bh({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
s(sE, "renderSceneConfigTabV2");
function _u(e = {}) {
  const t = lE(e), {
    tabId: n,
    moduleId: i,
    tabIcon: r,
    renderLabel: o,
    resolveScene: a,
    canApply: l,
    cleanupSymbol: c,
    log: u,
    group: d,
    groupEnd: f
  } = t;
  function h(T, b) {
    var v, S;
    const E = a(T);
    if (!l(T, E)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((v = T == null ? void 0 : T.constructor) == null ? void 0 : v.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (E == null ? void 0 : E.id) ?? null,
      constructor: ((S = T == null ? void 0 : T.constructor) == null ? void 0 : S.name) ?? null
    });
    try {
      const I = ge(b) ?? ge(T.element);
      if (!I) {
        u("Missing root element", { tabId: n });
        return;
      }
      aE({ app: T, root: I, scene: E, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  s(h, "handleRender");
  function m(T) {
    Rh(T, c, u);
  }
  s(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      ZT({
        tabId: n,
        tabIcon: r,
        moduleId: i,
        renderLabel: o,
        log: u
      });
    }), Hooks.on("renderSceneConfig", h), Hooks.on("closeSceneConfig", m), () => y();
  }
  s(g, "register");
  function y() {
    Hooks.off("renderSceneConfig", h), Hooks.off("closeSceneConfig", m);
  }
  return s(y, "unregister"), { register: g, unregister: y };
}
s(_u, "createSceneConfigTabFactory");
function lE(e = {}) {
  const {
    tabId: t,
    tabLabel: n,
    getScene: i,
    isApplicable: r,
    renderContent: o,
    debugNamespace: a = "SceneConfigTab",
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
    ...cE({ logger: d, debugNamespace: a })
  };
}
s(lE, "normalizeSceneConfigTabOptions");
function cE({ logger: e, debugNamespace: t }) {
  const n = P(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
s(cE, "normalizeSceneConfigLogger");
const uE = bi(sc), dE = `modules/${x}/templates/time-trigger-scene-tab.html`, va = P("time-triggers.scene-config-tab"), fE = _u({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: ke,
  isApplicable: pE,
  renderContent: /* @__PURE__ */ s(({ app: e, scene: t, tab: n }) => hE(e, n, t), "renderContent"),
  logger: {
    log: _,
    group: fr,
    groupEnd: mr
  }
});
function mE() {
  return _("Registering SceneConfig render hook"), fE.register();
}
s(mE, "registerSceneConfigHook");
function hE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  Ta(e, t, i);
  const r = ku(() => {
    Ta(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        va.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
s(hE, "renderTimeTriggerTab");
async function Ta(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  fr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = w(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, _("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const a = hr(i);
    _("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: a.length
    });
    const l = w(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = KT({
      scene: i,
      triggers: a,
      formatTime: Th,
      getActionLabel: aT,
      buildActionSummaryParts: lT
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      va.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(dE, c);
    } catch (f) {
      va.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, gE(e, t, i);
  } finally {
    mr();
  }
}
s(Ta, "renderTimeTriggersTabContent");
function gE(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    _("Add trigger button clicked", { sceneId: i.id }), cf(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const a = Number(o.dataset.index);
      if (!Number.isInteger(a)) return;
      const c = hr(i)[a];
      c && (_("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: a }), cf(e, { trigger: c, triggerIndex: a, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const a = Number(o.dataset.index);
      (await JT({ scene: i, index: a })).changed && await Ta(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const a = Number(o.dataset.index);
      await XT({
        scene: i,
        index: a,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: Ih
      });
    });
  });
}
s(gE, "bindTimeTriggerTabEvents");
function cf(e, t = {}) {
  var a;
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i)) {
    va.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  _("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((a = t.trigger) == null ? void 0 : a.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), uE({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ s(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && Ta(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
s(cf, "openTriggerForm");
function pE(e, t) {
  var o, a, l, c, u;
  if (!e) return !1;
  const n = ((a = (o = foundry == null ? void 0 : foundry.applications) == null ? void 0 : o.sheets) == null ? void 0 : a.SceneConfig) ?? (globalThis == null ? void 0 : globalThis.SceneConfig);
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
s(pE, "isRecognizedSceneConfig");
const jo = new nc(), uf = new oc(), yE = me("time-triggers", {
  logger: { debug: _ }
});
function bE() {
  return yE.run(() => {
    _("Registering time trigger hooks"), Hooks.once("init", () => {
      xv(), Rv(), _("Time trigger settings registered during init");
    }), mE(), _("Scene config hook registered"), uf.registerHooks(), _("Time automation hooks registered"), Hooks.once("ready", () => {
      Hv(), _("Ready hook fired"), jo.onReady(), uf.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      _("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), jo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      _("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), jo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      _("updateWorldTime hook received", { worldTime: e, diff: t }), jo.onUpdateWorldTime(e, t);
    });
  });
}
s(bE, "registerTimeTriggerHooks");
bE();
const ze = x, jh = "criteria", Ea = "state", vE = "criteriaVersion", TE = 1, Vh = "enableCriteriaSurfaces";
let df = !1;
const Wh = P("scene-criteria.settings");
function EE() {
  var e;
  if (!df) {
    if (df = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      Wh.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(ze, Vh, {
      name: w("EIDOLON.SceneCriteria.EnableSurfacesSettingName", "Enable Criteria Editor Surfaces"),
      hint: w(
        "EIDOLON.SceneCriteria.EnableSurfacesSettingHint",
        "Show criteria authoring surfaces (Scene > Criteria tab and tile/light/wall editor controls). The Criteria Switcher remains available."
      ),
      scope: "world",
      config: !0,
      type: Boolean,
      default: !0,
      onChange: /* @__PURE__ */ s(() => {
        SE();
      }, "onChange")
    });
  }
}
s(EE, "registerSceneCriteriaSettings");
function Do() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(ze, Vh);
  } catch (t) {
    Wh.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
s(Do, "getCriteriaSurfacesEnabled");
function SE() {
  var o, a, l, c, u;
  const e = w("EIDOLON.SceneCriteria.ReloadPromptTitle", "Reload Required"), t = `<p>${w(
    "EIDOLON.SceneCriteria.ReloadPromptBody",
    "Changes to criteria editor surfaces require a reload. Reload now?"
  )}</p>`, n = typeof ((o = foundry == null ? void 0 : foundry.utils) == null ? void 0 : o.debouncedReload) == "function", i = /* @__PURE__ */ s(() => {
    n ? foundry.utils.debouncedReload() : window.location.reload();
  }, "reload"), r = (l = (a = foundry == null ? void 0 : foundry.applications) == null ? void 0 : a.api) == null ? void 0 : l.DialogV2;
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
      yes: /* @__PURE__ */ s(() => i(), "yes"),
      no: /* @__PURE__ */ s(() => {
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
s(SE, "promptReloadForCriteriaSurfaces");
const Sa = "Standard", CE = P("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ze, jh);
  return t ? Gh(t) : [];
}
s(Oe, "getSceneCriteria");
async function qs(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = Gh(t), r = Us(
    Pe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, ze, Ea)) ?? {}),
    i
  );
  await e.update({
    [`flags.${ze}.${jh}`]: i,
    [`flags.${ze}.${vE}`]: TE,
    [`flags.${ze}.${Ea}`]: r
  }, n);
}
s(qs, "setSceneCriteria");
function Po(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Pe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, ze, Ea)) ?? {});
  return Us(i, n);
}
s(Po, "getSceneCriteriaState");
async function wE(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = Us(t, i);
  await e.setFlag(ze, Ea, r);
}
s(wE, "setSceneCriteriaState");
function Du(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = Yh(cc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Kh(),
    key: n,
    label: t,
    values: [Sa],
    default: Sa,
    order: 0
  };
}
s(Du, "createSceneCriterion");
function Gh(e) {
  const t = Array.isArray(e) ? Pe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const a = Pu(r, o, i);
    a && (n.push(a), i.add(a.key));
  }), n;
}
s(Gh, "sanitizeCriteria$1");
function Pu(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Kh(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), a = typeof e.key == "string" && e.key.trim() ? cc(e.key) : cc(o || `criterion-${Number(t) + 1}`), l = Yh(a, n), c = LE(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? Sa), c.includes(u) || c.unshift(u);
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
s(Pu, "sanitizeCriterion");
function Us(e, t = []) {
  const n = e && typeof e == "object" ? Pe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], a = typeof o == "string" ? o.trim() : "";
    a && r.values.includes(a) ? i[r.key] = a : i[r.key] = r.default;
  }
  return i;
}
s(Us, "sanitizeSceneCriteriaState");
function zh(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
s(zh, "getSceneCriteriaCategories");
function LE(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(Sa), n;
}
s(LE, "sanitizeCriterionValues");
function cc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(cc, "slugifyCriterionKey$1");
function Yh(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
s(Yh, "ensureUniqueCriterionKey");
function Kh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
s(Kh, "generateCriterionId");
function Jh(e) {
  var t, n;
  CE.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    w(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
s(Jh, "notifyPersistError");
function IE(e) {
  const t = Pu(e, 0, /* @__PURE__ */ new Set()) ?? Du(w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
s(IE, "createCategoryEditorState");
function kE({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: ME(t),
    keyIsCustom: n
  };
}
s(kE, "buildCategoryEditorContext");
function OE(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = Xh(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return Pu(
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
s(OE, "readCategoryEditorStateFromForm");
function Xh(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
s(Xh, "readCriterionValuesFromForm");
function Lr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(Lr, "slugifyCriterionKey");
function AE(e) {
  return (e == null ? void 0 : e.key) !== Lr(e == null ? void 0 : e.label);
}
s(AE, "isCustomCriterionKey");
function ME(e) {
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
s(ME, "buildCategoryEditorLabels");
function NE(e, {
  keyIsCustom: t,
  onSubmit: n,
  onAddValue: i,
  onLabelInput: r,
  onKeyInput: o,
  onResetAutoKey: a,
  onRemoveValue: l,
  onValuesChanged: c,
  onCancel: u
}) {
  var d, f, h, m, g;
  e.addEventListener("submit", n), (d = e.querySelector('[data-action="add-value"]')) == null || d.addEventListener("click", i), (f = e.querySelector('input[name="criterionLabel"]')) == null || f.addEventListener("input", r), (h = e.querySelector('input[name="criterionKey"]')) == null || h.addEventListener("input", o), (m = e.querySelector('[data-action="reset-auto-key"]')) == null || m.addEventListener("click", a), e.querySelectorAll('[data-action="remove-value"]').forEach((y) => {
    y.addEventListener("click", l);
  }), e.querySelectorAll('input[name="criterionValues"]').forEach((y) => {
    y.addEventListener("input", c);
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), uc(e, t), Ca(e);
}
s(NE, "bindCategoryEditorForm");
function xE(e, { onRemoveValue: t, onValuesChanged: n }) {
  var l, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (l = i.querySelector(".scene-criterion-editor__empty")) == null || l.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = At(w("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), a = At(w("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${a}" title="${a}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), Ca(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
s(xE, "appendCriterionValueRow");
function _E(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = w(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
s(_E, "ensureCriterionValueEmptyState");
function uc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
s(uc, "syncAutoKeyButton");
function Ca(e) {
  var a, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (a = t.value) == null ? void 0 : a.trim) == null ? void 0 : l.call(a)) ?? "", i = Xh(e), r = t.dataset.emptyLabel || w("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
s(Ca, "syncDefaultOptions");
var th, Se, et, cr, Qh, ws, Ls, Is, ks, Os, Qr, As, Zr, Zh;
const $t = class $t extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: a, ...l } = n ?? {};
    super(l);
    A(this, cr);
    A(this, Se, null);
    A(this, et, !1);
    A(this, ws, /* @__PURE__ */ s(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = OE(i, p(this, Se));
      r && (k(this, Se, r), await M(this, cr, Zh).call(this), this.close());
    }, "#onSubmit"));
    A(this, Ls, /* @__PURE__ */ s((n) => {
      var a;
      if (p(this, et)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Lr(i.value));
    }, "#onLabelInput"));
    A(this, Is, /* @__PURE__ */ s((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), a = Lr(o instanceof HTMLInputElement ? o.value : ""), l = Lr(i.value);
      k(this, et, l !== a), i.value = l, uc(r, p(this, et));
    }, "#onKeyInput"));
    A(this, ks, /* @__PURE__ */ s((n) => {
      var a, l;
      n.preventDefault();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Lr(r instanceof HTMLInputElement ? r.value : ""), k(this, et, !1), uc(i, p(this, et)));
    }, "#onResetAutoKey"));
    A(this, Os, /* @__PURE__ */ s((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && xE(i, {
        onRemoveValue: p(this, Qr),
        onValuesChanged: p(this, Zr)
      });
    }, "#onAddValue"));
    A(this, Qr, /* @__PURE__ */ s((n) => {
      var r, o, a, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (_E(i), Ca(i));
    }, "#onRemoveValue"));
    A(this, As, /* @__PURE__ */ s((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    A(this, Zr, /* @__PURE__ */ s((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && Ca(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof a == "function" ? a : null, this.isNew = !!o, k(this, Se, M(this, cr, Qh).call(this)), k(this, et, AE(p(this, Se)));
  }
  async _prepareContext() {
    return kE({
      state: p(this, Se),
      isNew: this.isNew,
      keyIsCustom: p(this, et)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && NE(r, {
      keyIsCustom: p(this, et),
      onSubmit: p(this, ws),
      onAddValue: p(this, Os),
      onLabelInput: p(this, Ls),
      onKeyInput: p(this, Is),
      onResetAutoKey: p(this, ks),
      onRemoveValue: p(this, Qr),
      onValuesChanged: p(this, Zr),
      onCancel: p(this, As)
    });
  }
};
Se = new WeakMap(), et = new WeakMap(), cr = new WeakSet(), Qh = /* @__PURE__ */ s(function() {
  return IE(this.criterion);
}, "#initializeState"), ws = new WeakMap(), Ls = new WeakMap(), Is = new WeakMap(), ks = new WeakMap(), Os = new WeakMap(), Qr = new WeakMap(), As = new WeakMap(), Zr = new WeakMap(), Zh = /* @__PURE__ */ s(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Se).id);
  i < 0 ? (p(this, Se).order = n.length, n.push(p(this, Se))) : (p(this, Se).order = n[i].order, n.splice(i, 1, p(this, Se)));
  try {
    await qs(this.scene, n), this.onSave && await this.onSave(p(this, Se));
  } catch (r) {
    Jh(r);
  }
}, "#persist"), s($t, "CategoryEditorApplication"), U($t, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te($t, $t, "DEFAULT_OPTIONS"),
  {
    id: `${ze}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((th = te($t, $t, "DEFAULT_OPTIONS")) == null ? void 0 : th.classes) ?? [], "standard-form", "themed"])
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
)), U($t, "PARTS", {
  content: {
    template: `modules/${ze}/templates/scene-criteria-editor.html`
  }
});
let dc = $t;
const DE = `modules/${ze}/templates/scene-criteria-tab.html`, ki = P("scene-criteria.config-tab"), fc = {
  log: ki.debug.bind(ki),
  group: ki.debug.bind(ki),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, PE = bi(dc), FE = _u({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => Do(), "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => RE(e, t, n), "renderContent"),
  logger: fc
});
function $E() {
  return FE.register();
}
s($E, "registerSceneCriteriaConfigHook");
function RE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  Ei(e, t, i);
}
s(RE, "renderCriteriaTab");
async function Ei(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  fc.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const d = w(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const a = Oe(i).sort((d, f) => d.order - f.order), l = Po(i, a), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(DE, {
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
        criteriaCount: a.length,
        valueCount: a.reduce((d, f) => d + f.values.length, 0)
      },
      criteria: a.map((d, f) => {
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
          valueCountLabel: BE(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < a.length - 1
        };
      }),
      hasCriteria: a.length > 0
    });
    t.innerHTML = u, HE(e, t, i);
  } catch (a) {
    ki.error("Failed to render criteria tab.", a, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    fc.groupEnd();
  }
}
s(Ei, "renderCriteriaTabContent");
function HE(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    ff(e, {
      scene: i,
      criterion: Du(
        w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ s(() => Ei(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === a);
      l && ff(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ s(() => Ei(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await yl(i, (c) => {
        const u = c.findIndex((d) => d.id === a);
        return u < 0 ? !1 : (c.splice(u, 1), bl(c), !0);
      }) && await Ei(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await yl(i, (c) => {
        const u = c.findIndex((f) => f.id === a);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), bl(c), !0;
      }) && await Ei(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await yl(i, (c) => {
        const u = c.findIndex((f) => f.id === a);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), bl(c), !0;
      }) && await Ei(e, t, i);
    });
  });
}
s(HE, "bindCriteriaTabEvents");
async function yl(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await qs(e, n, { render: !1 }), !0;
  } catch (r) {
    return Jh(r), !1;
  }
}
s(yl, "mutateCriteria");
function ff(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i))
    return;
  PE({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
s(ff, "openCriterionEditor");
function bl(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
s(bl, "reindexCriteriaOrder");
function BE(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      ki.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
s(BE, "formatValueCount");
let mf = !1;
const qE = P("scene-criteria"), UE = me("scene-criteria", { logger: qE });
function jE() {
  return UE.run(() => {
    Hooks.once("init", () => {
      EE();
    }), Hooks.once("ready", () => {
      Do() && (mf || ($E(), mf = !0));
    });
  });
}
s(jE, "registerSceneCriteriaHooks");
jE();
const X = x, eg = "criteriaEngineVersion", li = "fileIndex", ci = "tileCriteria", Fu = {
  LEGACY: 1,
  CRITERIA: 2
}, tg = Fu.CRITERIA;
function ng(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, eg)) ?? Fu.LEGACY;
}
s(ng, "getSceneEngineVersion");
function VE(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const a = hf(e, o, n);
  if (a >= 0) return a;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = hf(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
s(VE, "findBestMatch");
function hf(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
s(hf, "findExactMatch");
function WE(e, t) {
  if (!(e != null && e.length)) return -1;
  let n = -1, i = -1;
  for (let r = 0; r < e.length; r += 1) {
    const o = e[r] ?? {}, a = Object.keys(o);
    if (a.length === 0) {
      i < 0 && (n = r, i = 0);
      continue;
    }
    let l = !0;
    for (const c of a)
      if (o[c] !== t[c]) {
        l = !1;
        break;
      }
    l && a.length > i && (n = r, i = a.length);
  }
  return n;
}
s(WE, "findFileIndex");
function na(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(na, "isPlainObject$2");
function gf(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
s(gf, "deepClone");
function GE(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!na(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
s(GE, "deletePath");
function ig(e, t) {
  const n = gf(e ?? {});
  if (!na(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      GE(n, i.slice(2));
      continue;
    }
    na(r) && na(n[i]) ? n[i] = ig(n[i], r) : n[i] = gf(r);
  }
  return n;
}
s(ig, "fallbackMerge");
function zE(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : ig(e, t);
}
s(zE, "defaultMerge");
function YE(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
s(YE, "criteriaMatch");
function rg(e, t, n, i) {
  const r = i ?? zE;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const a = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (YE(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      a.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  a.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of a)
    l.delta && (o = r(o, l.delta));
  return o;
}
s(rg, "resolveRules");
function js(e = null) {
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
s(js, "canManageCriteria");
function KE(e = null) {
  if (!js(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
s(KE, "requireCriteriaAccess");
const pf = 200;
function og(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
s(og, "getCollectionSize");
function ut() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
s(ut, "nowMs");
function ag(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
s(ag, "uniqueStringKeys");
function JE(e, t = pf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : pf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
s(JE, "chunkArray");
function Oi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
s(Oi, "isPlainObject$1");
function mc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!mc(e[n], t[n])) return !1;
    return !0;
  }
  if (Oi(e) || Oi(t)) {
    if (!Oi(e) || !Oi(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!mc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
s(mc, "areValuesEqual");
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
s(nr, "normalizeFilePath");
function sg(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
s(sg, "getFilePath");
function $u(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = nr(sg(n)), o = r || `__index:${i}`, a = t.get(o) ?? 0;
    t.set(o, a + 1);
    const l = {
      indexHint: i
    };
    return r && (l.path = r, l.occurrence = a), {
      index: i,
      path: r,
      occurrence: a,
      target: l,
      label: r.split("/").pop() || `File ${i + 1}`
    };
  });
}
s($u, "buildTileFileEntries");
function In(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = $u(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
s(In, "createTileTargetFromIndex");
function Vs(e) {
  if (!e || typeof e != "object") return null;
  const t = nr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
s(Vs, "normalizeTileTarget");
function _r(e, t) {
  const n = Vs(e);
  if (!n) return -1;
  const i = $u(t);
  if (!i.length) return -1;
  if (n.path) {
    const r = i.filter((o) => o.path === n.path);
    if (r.length > 0) {
      const o = Number.isInteger(n.occurrence) ? n.occurrence : 0;
      if (r[o]) return r[o].index;
      if (Number.isInteger(n.indexHint)) {
        const a = r.find((l) => l.index === n.indexHint);
        if (a) return a.index;
      }
      return r[0].index;
    }
  }
  return Number.isInteger(n.indexHint) && n.indexHint < i.length ? n.indexHint : -1;
}
s(_r, "resolveTileTargetIndex");
function kn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
s(kn, "sanitizeCriteria");
function XE(e) {
  return Object.entries(kn(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
s(XE, "serializeCriteria");
function QE(e) {
  return Object.keys(kn(e)).length;
}
s(QE, "getCriteriaSpecificity");
function ZE(e, t) {
  const n = kn(e), i = kn(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
s(ZE, "areCriteriaCompatible");
function eS(e, t) {
  const n = _r(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = Vs(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
s(eS, "getTargetIdentity");
function lg(e, t = {}) {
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
    specificity: QE(c.criteria),
    criteriaSignature: XE(c.criteria),
    targetIdentity: eS(c.target, n)
  })), o = [], a = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !ZE(u.criteria, f.criteria)) continue;
      if (!(!!u.targetIdentity && u.targetIdentity === f.targetIdentity)) {
        o.push({
          leftIndex: u.index,
          rightIndex: f.index,
          type: u.criteriaSignature === f.criteriaSignature ? "equivalent" : "overlap",
          specificity: u.specificity
        });
        continue;
      }
      u.criteriaSignature === f.criteriaSignature && a.push({
        leftIndex: u.index,
        rightIndex: f.index,
        type: "duplicate"
      });
    }
  }
  return {
    errors: o,
    warnings: a
  };
}
s(lg, "detectTileCriteriaConflicts");
function tS(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Vs(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = In(t, i));
  }
  return n ? {
    criteria: kn(e.criteria),
    target: n
  } : null;
}
s(tS, "normalizeTileVariant");
function cg(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: kn(c),
    target: In(n, u)
  })).filter((c) => c.target);
  if (!i.length) return null;
  const r = i.find((c) => Object.keys(c.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let a = null;
  const l = Number(t.defaultFileIndex);
  return Number.isInteger(l) && l >= 0 && (a = In(n, l)), a || (a = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: a
  };
}
s(cg, "buildTileCriteriaFromFileIndex");
function hi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return cg(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => tS(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Vs(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = In(n, o));
  }
  if (!r) {
    const o = i.find((a) => Object.keys(a.criteria).length === 0);
    r = (o == null ? void 0 : o.target) ?? i[0].target;
  }
  return {
    strategy: "select-one",
    variants: i,
    defaultTarget: r
  };
}
s(hi, "normalizeTileCriteria");
let wa = /* @__PURE__ */ new WeakMap();
function nS(e, t) {
  const n = hi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const a = kn(o.criteria), l = _r(o.target, t);
    return !Number.isInteger(l) || l < 0 ? null : {
      criteria: a,
      keys: Object.keys(a),
      targetIndex: l
    };
  }).filter(Boolean), r = _r(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
s(nS, "compileTileMatcher");
function iS(e, t, n) {
  const i = wa.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = nS(t, n);
  return wa.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
s(iS, "getCompiledTileMatcher");
function rS(e, t) {
  if (!e) return -1;
  let n = -1, i = -1;
  for (const r of e.variants) {
    const o = r.keys;
    let a = !0;
    for (const l of o)
      if (r.criteria[l] !== (t == null ? void 0 : t[l])) {
        a = !1;
        break;
      }
    a && o.length > i && (i = o.length, n = r.targetIndex);
  }
  return n >= 0 ? n : e.defaultIndex;
}
s(rS, "selectTileFileIndexFromCompiled");
function yf(e = null) {
  e ? wa.delete(e) : wa = /* @__PURE__ */ new WeakMap();
}
s(yf, "invalidateTileMatcherCache");
function oS({ extractKeys: e, label: t = "doc" }) {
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
  s(i, "build");
  function r(l, c) {
    const u = n.get(l);
    if ((u == null ? void 0 : u.collection) === c) return u;
    const d = i(l, c);
    return n.set(l, d), d;
  }
  s(r, "get");
  function o(l, c, u) {
    const d = ag(u), f = r(l, c);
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
  s(o, "getAffectedDocs");
  function a(l = null) {
    l ? n.delete(l) : n = /* @__PURE__ */ new WeakMap();
  }
  return s(a, "invalidate"), { getAffectedDocs: o, invalidate: a };
}
s(oS, "createDependencyIndexManager");
async function ug(e, t, n, i) {
  const r = JE(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
s(ug, "updateDocumentsInChunks");
const aS = P("criteria-engine.tiles");
function sS(e, t, n) {
  const i = e.getFlag(X, ci) ?? e.getFlag(X, li);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = lS(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return aS.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const a = cS(e, r, o);
  return a || (n.skipped.unchanged += 1, null);
}
s(sS, "buildTileCriteriaUpdate");
function lS(e, t, n, i) {
  const r = iS(e, t, n);
  return rS(r, i);
}
s(lS, "resolveMatchedFileIndex");
function cS(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, a = t.some((y, T) => !!(y != null && y.selected) != (T === n)), l = nr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = sg(t[n]), u = nr(c), d = !!u && u !== l;
  if (!a && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return a && (f["flags.monks-active-tiles.files"] = t.map((y, T) => ({
    ...y,
    selected: T === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
s(cS, "buildTileUpdatePayload");
const uS = 2, dS = 3e3;
function fS(e, t, n) {
  var o, a, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = pS(e, t, u._id), f = ((a = d == null ? void 0 : d.texture) == null ? void 0 : a.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(nr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
s(fS, "collectTileTextureTransitionSources");
async function mS(e) {
  var a;
  const t = [...e];
  let n = 0;
  const i = (a = canvas == null ? void 0 : canvas.app) == null ? void 0 : a.renderer;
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
  s(r, "worker");
  const o = Math.min(uS, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
s(mS, "preloadTexturesThrottled");
function hS(e, t, { log: n = /* @__PURE__ */ s(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = gS(r);
    let a = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), a++;
        } catch {
        }
    a > 0 && n(`Released ${a} unused texture(s) from GPU/CPU memory`);
  }, dS);
}
s(hS, "scheduleTextureCleanup");
function gS(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const a of n) {
    const l = ((i = a.texture) == null ? void 0 : i.src) ?? ((o = (r = a._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(nr(l));
  }
  return t;
}
s(gS, "collectActiveTextureSources");
function pS(e, t, n) {
  var o, a, l;
  if (!n) return null;
  const i = (a = (o = e == null ? void 0 : e.tiles) == null ? void 0 : o.get) == null ? void 0 : a.call(o, n);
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
s(pS, "getTileDocumentById");
const yS = P("criteria-engine.tiles"), vl = /* @__PURE__ */ s((e, t = {}) => yS.debug(e, t), "log"), dg = oS({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, ci) ?? e.getFlag(X, li);
    if (!t) return null;
    const n = hi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const a of Object.keys(o.criteria ?? {}))
        a && i.push(a);
    return i;
  }
});
function bS(e = null, t = null) {
  dg.invalidate(e ?? void 0), t ? yf(t) : e || yf(null);
}
s(bS, "invalidateTileCriteriaCaches");
async function fg(e, t, n = {}) {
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
  r.total = og(o);
  const a = dg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = a.length, !a.length)
    return r.skipped.unaffected = r.total, r.durationMs = ut() - i, r;
  const l = [];
  for (const d of a) {
    const f = sS(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && vl("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = fS(t, o, l);
    if (f.length > 1) {
      const h = await mS(f);
      h > 0 && vl("Pre-loaded tile textures.", { preloaded: h, total: f.length });
    }
    r.chunks = await ug(t, "Tile", l, n.chunkSize), r.updated = l.length, d.size > 0 && hS(t, d, { log: vl });
  }
  return r.durationMs = ut() - i, r;
}
s(fg, "updateTiles");
const vS = P("criteria-engine.hooks-registry"), Dr = [];
function mg(e) {
  typeof e == "function" && (Dr.includes(e) || Dr.push(e));
}
s(mg, "registerHiddenLightProvider");
function TS(e) {
  const t = Dr.indexOf(e);
  t >= 0 && Dr.splice(t, 1);
}
s(TS, "unregisterHiddenLightProvider");
function ES() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Dr)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      vS.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
s(ES, "getHiddenLightIds");
const Ru = /* @__PURE__ */ new Map(), Pr = [];
function Ir(e) {
  e != null && e.tag && Ru.set(e.tag, { ...e });
}
s(Ir, "registerTileConvention");
function SS(e) {
  Ru.delete(e);
}
s(SS, "unregisterTileConvention");
function hg() {
  return Ru;
}
s(hg, "getTileConventions");
function CS(e) {
  typeof e == "function" && (Pr.includes(e) || Pr.push(e));
}
s(CS, "registerIndexingHook");
function wS(e) {
  const t = Pr.indexOf(e);
  t >= 0 && Pr.splice(t, 1);
}
s(wS, "unregisterIndexingHook");
function LS() {
  return Pr;
}
s(LS, "getIndexingHooks");
function gg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const a = e == null ? void 0 : e[r];
    if (Oi(o) && Oi(a)) {
      const l = gg(a, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    mc(a, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
s(gg, "buildChangedPayload");
let La = /* @__PURE__ */ new WeakMap();
function IS(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = La.get(e);
  if (r && n.every((a) => r.collectionsByType.get(a) === t.get(a)))
    return r;
  const o = AS(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return La.set(e, o), o;
}
s(IS, "getPlaceableDependencyIndex");
function kS(e, t, n) {
  if (!t || !e) return [];
  const i = ag(n);
  if (!i.length)
    return typeof e.get == "function" ? Array.from(t.allDocIds).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => t.allDocIds.has(o.id));
  const r = /* @__PURE__ */ new Set();
  for (const o of i) {
    const a = t.keyToDocIds.get(o);
    if (a)
      for (const l of a) r.add(l);
  }
  return r.size ? typeof e.get == "function" ? Array.from(r).map((o) => e.get(o)).filter(Boolean) : Array.from(e).filter((o) => r.has(o.id)) : [];
}
s(kS, "getDocsForChangedKeys");
function OS(e = null) {
  e ? La.delete(e) : La = /* @__PURE__ */ new WeakMap();
}
s(OS, "invalidatePlaceableDependencyIndex");
function AS(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        a.add(c.id);
        for (const d of MS(u))
          l.has(d) || l.set(d, /* @__PURE__ */ new Set()), l.get(d).add(c.id);
      }
    }
    i.set(r, {
      allDocIds: a,
      keyToDocIds: l
    });
  }
  return {
    collectionsByType: e,
    byType: i
  };
}
s(AS, "buildPlaceableDependencyIndex");
function MS(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
s(MS, "getPresetDependencyKeys");
const ia = x, ra = "lightCriteria";
function gr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = bf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = vf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = bf(n), o = vf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
s(gr, "sanitizeCriteriaCategories");
function vi(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
s(vi, "computeCriteriaMappingKey");
function pg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = gr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
s(pg, "sanitizeCurrentSelection");
function Hu() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s(Hu, "generateCriteriaMappingId");
function bf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(bf, "normalizeCategoryId");
function vf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(vf, "normalizeCategoryValue");
function yg(e, t, {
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
s(yg, "setCriteriaMappingBase");
function bg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: a = Hu,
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
  const h = vi(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((E) => (E == null ? void 0 : E.key) === h), y = g >= 0 ? m[g] : null, T = typeof (y == null ? void 0 : y.id) == "string" && y.id.trim() ? y.id.trim() : a(), b = o({
    id: T,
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
s(bg, "upsertCriteriaMapping");
function vg(e, t, n, i, {
  replaceExisting: r = !1,
  sanitizeConfigPayload: o,
  sanitizeMappingEntry: a,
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
  const T = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = T.findIndex((N) => (N == null ? void 0 : N.id) === m);
  if (b < 0)
    throw new Error(d);
  const E = vi(g), v = T.findIndex(
    (N, D) => D !== b && (N == null ? void 0 : N.key) === E
  );
  if (v >= 0 && !r)
    throw new Error(f);
  const S = Date.now(), I = T[b], C = a({
    ...I,
    id: m,
    key: E,
    categories: g,
    config: y,
    updatedAt: S
  });
  if (!C)
    throw new Error(h);
  T[b] = C;
  let L = null;
  if (v >= 0) {
    const [N] = T.splice(v, 1);
    L = (N == null ? void 0 : N.id) ?? null;
  }
  let O = (e == null ? void 0 : e.current) ?? null;
  return O && typeof O == "object" && (O.mappingId === m ? O = {
    ...O,
    mappingId: m,
    categories: g,
    updatedAt: S
  } : L && O.mappingId === L && (O = {
    ...O,
    mappingId: m,
    categories: g,
    updatedAt: S
  })), {
    ...e,
    mappings: T,
    current: O
  };
}
s(vg, "retargetCriteriaMapping");
function Tg(e, t, {
  missingIdMessage: n = "A mapping id is required to remove a mapping."
} = {}) {
  const i = typeof t == "string" ? t.trim() : "";
  if (!i)
    throw new Error(n);
  const r = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], o = r.findIndex((l) => (l == null ? void 0 : l.id) === i);
  if (o < 0) return e;
  r.splice(o, 1);
  let a = (e == null ? void 0 : e.current) ?? null;
  return (a == null ? void 0 : a.mappingId) === i && (a = null), {
    ...e,
    mappings: r,
    current: a
  };
}
s(Tg, "removeCriteriaMapping");
function Eg(e, t) {
  return {
    ...e,
    current: pg(t)
  };
}
s(Eg, "setCurrentCriteriaSelection");
const Bu = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function oa(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(oa, "isPlainObject");
function Sg(e, t) {
  if (!oa(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (oa(r) && oa(o)) {
      const a = Sg(o, r);
      Object.keys(a).length > 0 && (n[i] = a);
    } else r !== o && (n[i] = Pe(r));
  }
  return n;
}
s(Sg, "computeDelta");
function Cg(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Pe(e);
  if (!i || typeof i != "object")
    return Pe(Bu);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], a = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && a.set(h.key, h);
  }
  const l = Array.from(a.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = pg(i.current);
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
s(Cg, "sanitizeCriteriaMappingState");
function wg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const a = gr(o == null ? void 0 : o.categories);
    if (!a) continue;
    const l = Sg(i, (o == null ? void 0 : o.config) ?? {});
    Object.keys(l).length !== 0 && r.push({
      criteria: a,
      delta: l
    });
  }
  return {
    base: i,
    rules: r
  };
}
s(wg, "convertCriteriaStateToPresets");
function Lg(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = NS(t), a = n(e), l = /* @__PURE__ */ s((d) => xS(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = a.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: vi(f)
    }) : null;
  }).filter(Boolean);
  let u = a.current;
  if (u != null && u.categories) {
    const d = l(u.categories);
    u = d ? {
      ...u,
      categories: d
    } : null;
  }
  return n({
    ...a,
    mappings: c,
    current: u
  });
}
s(Lg, "migrateCriteriaCategoriesToKeys");
function NS(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
s(NS, "buildCriteriaCategoryKeyIndex");
function xS(e, { idToKey: t, knownKeys: n }) {
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const a = String(r ?? "").trim(), l = typeof o == "string" ? o.trim() : "";
    if (!a || !l) continue;
    if (n.has(a)) {
      i[a] = l;
      continue;
    }
    const c = t.get(a);
    c && (i[c] = l);
  }
  return Object.keys(i).length ? i : null;
}
s(xS, "remapCriteriaCategoriesToKeys");
const Ig = Bu;
function kg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ia, ra)) ?? Ig;
  return Ws(t);
}
s(kg, "getLightCriteriaState");
async function Og(e, t) {
  const n = Ws(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(ia, ra) : await e.setFlag(ia, ra, null), Ig) : (await e.setFlag(ia, ra, n), n);
}
s(Og, "setLightCriteriaState");
async function Fo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Pe(kg(e)), i = await t(n);
  return Og(e, i);
}
s(Fo, "updateLightCriteriaState");
async function Tf(e, t) {
  return Fo(
    e,
    (n) => yg(n, t, {
      sanitizeConfigPayload: gi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(Tf, "storeBaseLighting");
async function Ef(e, t, n, { label: i } = {}) {
  return Fo(
    e,
    (r) => bg(r, t, n, {
      label: i,
      sanitizeConfigPayload: gi,
      sanitizeMappingEntry: Gs,
      generateMappingId: Ag,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(Ef, "upsertLightCriteriaMapping");
async function _S(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Fo(
    e,
    (o) => vg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: gi,
      sanitizeMappingEntry: Gs,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(_S, "retargetLightCriteriaMapping");
async function DS(e, t) {
  return Fo(e, (n) => Tg(n, t));
}
s(DS, "removeLightCriteriaMapping");
async function PS(e, t) {
  return Fo(e, (n) => Eg(n, t));
}
s(PS, "storeCurrentCriteriaSelection");
function FS(e) {
  return wg(e, {
    sanitizeState: Ws
  });
}
s(FS, "convertLightCriteriaStateToPresets");
function $S(e, t = []) {
  return Lg(e, t, {
    sanitizeState: Ws,
    sanitizeMappingEntry: Gs
  });
}
s($S, "migrateLightCriteriaCategoriesToKeys");
function Ws(e) {
  return Cg(e, {
    sanitizeConfigPayload: gi,
    sanitizeMappingEntry: Gs
  });
}
s(Ws, "sanitizeLightCriteriaState");
function gi(e) {
  const t = Pe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
s(gi, "sanitizeLightConfigPayload");
function Gs(e) {
  if (!e || typeof e != "object") return null;
  const t = gr(e.categories);
  if (!t) return null;
  const n = gi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Ag(), r = vi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(Gs, "sanitizeCriteriaMappingEntry$1");
function Ag() {
  return Hu();
}
s(Ag, "generateLightMappingId");
const aa = x, sa = "wallCriteria", Mg = Bu;
function Ng(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, aa, sa)) ?? Mg;
  return zs(t);
}
s(Ng, "getWallCriteriaState");
async function xg(e, t) {
  const n = zs(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(aa, sa) : await e.setFlag(aa, sa, null), Mg) : (await e.setFlag(aa, sa, n), n);
}
s(xg, "setWallCriteriaState");
async function $o(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Pe(Ng(e)), i = await t(n);
  return xg(e, i);
}
s($o, "updateWallCriteriaState");
async function Sf(e, t) {
  return $o(
    e,
    (n) => yg(n, t, {
      sanitizeConfigPayload: pr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(Sf, "storeBaseWallState");
async function Cf(e, t, n, { label: i } = {}) {
  return $o(
    e,
    (r) => bg(r, t, n, {
      label: i,
      sanitizeConfigPayload: pr,
      sanitizeMappingEntry: Ys,
      generateMappingId: _g,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(Cf, "upsertWallCriteriaMapping");
async function RS(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return $o(
    e,
    (o) => vg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: pr,
      sanitizeMappingEntry: Ys,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(RS, "retargetWallCriteriaMapping");
async function HS(e, t) {
  return $o(e, (n) => Tg(n, t));
}
s(HS, "removeWallCriteriaMapping");
async function BS(e, t) {
  return $o(e, (n) => Eg(n, t));
}
s(BS, "storeCurrentWallCriteriaSelection");
function qS(e) {
  return wg(e, {
    sanitizeState: zs
  });
}
s(qS, "convertWallCriteriaStateToPresets");
function US(e, t = []) {
  return Lg(e, t, {
    sanitizeState: zs,
    sanitizeMappingEntry: Ys
  });
}
s(US, "migrateWallCriteriaCategoriesToKeys");
function zs(e) {
  return Cg(e, {
    sanitizeConfigPayload: pr,
    sanitizeMappingEntry: Ys
  });
}
s(zs, "sanitizeWallCriteriaState");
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
  return "threshold" in t && !oa(t.threshold) && delete t.threshold, Object.keys(t).length > 0 ? t : null;
}
s(pr, "sanitizeWallConfigPayload");
function Ys(e) {
  if (!e || typeof e != "object") return null;
  const t = gr(e.categories);
  if (!t) return null;
  const n = pr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : _g(), r = vi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(Ys, "sanitizeCriteriaMappingEntry");
function _g() {
  return Hu();
}
s(_g, "generateWallMappingId");
let Ia = /* @__PURE__ */ new WeakMap();
function wf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, a = Ia.get(e);
  if (a && a.type === t && a.rawPresets === i && a.rawLightCriteria === r && a.rawWallCriteria === o)
    return a.presets;
  const l = jS(n, t);
  return Ia.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
s(wf, "getPresetsForDocument");
function Lf(e = null) {
  e ? Ia.delete(e) : Ia = /* @__PURE__ */ new WeakMap();
}
s(Lf, "invalidatePlaceablePresetCache");
function jS(e, t) {
  const n = VS(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? If(FS(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? If(qS(e.wallCriteria)) : null);
}
s(jS, "resolvePresetsFromFlags");
function VS(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
s(VS, "resolveDirectPresets");
function If(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
s(If, "resolveConvertedPresets");
const Tl = ["AmbientLight", "Wall", "AmbientSound"], WS = P("criteria-engine.placeables");
function GS(e = null, t = null) {
  OS(e), t ? Lf(t) : e || Lf();
}
s(GS, "invalidatePlaceableCriteriaCaches");
async function Dg(e, t, n = {}) {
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
  const o = ES(), a = new Map(
    Tl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = IS(t, a, {
    placeableTypes: Tl,
    getPresetsForDocument: wf
  }), c = [];
  for (const f of Tl) {
    const h = a.get(f) ?? [], m = {
      total: og(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, y = kS(h, g, n.changedKeys);
    if (m.scanned = y.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !y.length) continue;
    const T = [];
    for (const b of y) {
      const E = wf(b, f);
      if (!(E != null && E.base)) continue;
      const v = rg(E.base, E.rules ?? [], e);
      v._id = b._id, f === "AmbientLight" && o.has(b._id) && (v.hidden = !0);
      const S = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, I = gg(S, v);
      I && T.push(I);
    }
    T.length > 0 && c.push({ type: f, updates: T, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await ug(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, WS.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ut() - i, r;
}
s(Dg, "updatePlaceables");
const Vo = /* @__PURE__ */ new Map(), zS = P("criteria-engine.state");
function YS(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Po(e) : null;
}
s(YS, "getState");
async function KS(e, t, n = 0) {
  var m;
  const i = ut();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  KE(t);
  const r = Oe(t);
  if (!r.length)
    return zS.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = Po(t, r), a = Us({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (a == null ? void 0 : a[g.key])).map((g) => g.key), c = l.length > 0;
  c && await wE(t, a, r);
  const u = c ? a : o, [d, f] = await Promise.all([
    fg(u, t, { changedKeys: l }),
    Dg(u, t, { changedKeys: l })
  ]), h = ut() - i;
  return _("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: l,
    didChange: c,
    queuedMs: n,
    durationMs: h,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
s(KS, "applyStateInternal");
async function qu(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ut(), r = Vo.get(n) ?? Promise.resolve();
  let o = null;
  const a = r.catch(() => null).then(async () => {
    const u = ut() - i;
    return KS(e, t, u);
  });
  o = a;
  const l = a.finally(() => {
    Vo.get(n) === l && Vo.delete(n);
  });
  return Vo.set(n, l), o;
}
s(qu, "applyState$1");
function JS(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? ng(e) : null;
}
s(JS, "getVersion");
async function Pg(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, eg, Number(e));
}
s(Pg, "setVersion");
async function XS(e) {
  return Pg(tg, e);
}
s(XS, "markCurrentVersion");
const Hn = "Standard";
function Ks(e) {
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
s(Ks, "parseFileTags");
function QS(e, t, n = Hn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var l;
    const o = Ks(r == null ? void 0 : r.name);
    if (!o) return {};
    const a = {};
    for (const [c, u] of Object.entries(t)) {
      const d = o[Number(c)];
      if (d == null) continue;
      const f = (l = i == null ? void 0 : i[c]) == null ? void 0 : l[d], h = f ?? u;
      (d !== n || f) && (a[h] = d);
    }
    return a;
  }) : [];
}
s(QS, "buildFileIndex");
function ZS() {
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
s(ZS, "registerDefaultConventions");
function Fg(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(Fg, "resolvePositionMap");
function eC(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(eC, "resolvePrimaryPositionMap");
function tC(e) {
  if (!Array.isArray(e)) return hg();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
s(tC, "resolveConventions");
function nC({ conventions: e, tag: t, convention: n, tagCount: i, files: r, callerConventions: o }) {
  var c;
  if (o || i !== 3 || ((c = n.positionMap) == null ? void 0 : c[2]) !== "effect" || !r.some((u) => {
    const d = Ks(u == null ? void 0 : u.name);
    return (d == null ? void 0 : d[2]) === "No Lights";
  })) return n;
  const l = {
    ...n,
    positionMap: { ...n.positionMap, 2: "nolights" }
  };
  return e.set(t, l), l;
}
s(nC, "applyNoLightsHeuristic");
const iC = {
  nolights: "No Lights"
};
function rC(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), a = r.includes(Hn) ? Hn : r[0] ?? Hn, l = Du(n);
    return l.key = n, l.label = iC[n] ?? n.charAt(0).toUpperCase() + n.slice(1), l.values = r.length ? r : [Hn], l.default = l.values.includes(a) ? a : l.values[0], l.order = i, l;
  });
}
s(rC, "buildCriteriaDefinitions");
function oC(e, t) {
  const n = [], i = Object.keys(e).map(Number).sort((r, o) => r - o);
  for (const r of i) {
    const o = e[r];
    n.includes(o) || n.push(o);
  }
  for (const [, r] of t)
    if (r.valueOverrides)
      for (const o of Object.values(r.valueOverrides))
        for (const a of Object.values(o))
          n.includes(a) || n.push(a);
  return n;
}
s(oC, "buildCriterionOrder");
function aC(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
  const o = {};
  for (const a of e)
    o[a] = /* @__PURE__ */ new Set();
  for (const [, a] of t)
    if (a.valueOverrides)
      for (const l of Object.values(a.valueOverrides))
        for (const c of Object.values(l))
          o[c] && o[c].add(Hn);
  for (const [, a] of t) {
    if (a.positionMap === "inherit") continue;
    const l = r(a, n, i);
    for (const c of Object.values(l))
      o[c] || (o[c] = /* @__PURE__ */ new Set(), e.includes(c) || e.push(c));
  }
  return o;
}
s(aC, "seedValuesByKey");
async function $g(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const a = QS(o, t, Hn, r), l = cg(a, { files: o });
  return sC({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ci, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li)), { files: o.length };
}
s($g, "indexTile");
function sC({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const a = Ks(o == null ? void 0 : o.name);
    if (a)
      for (const [l, c] of Object.entries(t)) {
        const u = a[Number(l)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[l]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
s(sC, "collectTileValues");
const Rg = P("criteria-engine.indexer");
async function lC(e, t = {}) {
  var g, y;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !1, force: i = !1 } = t;
  if (e = e ?? ((g = game.scenes) == null ? void 0 : g.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && ng(e) >= tg)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = tC(t.conventions), a = { sceneId: e.id }, l = cC({ conventions: o, taggerOpts: a, callerConventions: r }), c = eC(l.convention, l.tagCount), u = oC(c, o), d = aC(u, o, {
    tagCount: l.tagCount,
    primaryMap: c,
    resolvePositionMap: Fg
  }), f = await uC({
    conventions: o,
    taggerOpts: a,
    tagCount: l.tagCount,
    primaryMap: c,
    valuesByKey: d,
    dryRun: n
  });
  await dC({
    scene: e,
    conventions: o,
    valuesByKey: d,
    dryRun: n
  });
  const h = rC(u, d);
  n || (await qs(e, h), await XS(e));
  const m = l.convention.tag.toLowerCase();
  return Rg.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: h.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((y = f[m]) == null ? void 0 : y.files) ?? 0
  }), {
    criteria: h,
    state: mC(h),
    tiles: f,
    overlayMode: hC({ conventions: o, primaryConvention: l.convention, tileSummary: f })
  };
}
s(lC, "indexScene");
function cC({ conventions: e, taggerOpts: t, callerConventions: n }) {
  var i, r;
  for (const [o, a] of e) {
    if (!a.required) continue;
    const l = Tagger.getByTag(o, t) ?? [];
    if (!l.length) throw new Error(`No ${o} tile found.`);
    if (a.maxCount && l.length > a.maxCount)
      throw new Error(`Expected ${a.maxCount} ${o} tile(s), found ${l.length}.`);
    const c = l[0], u = c.getFlag("monks-active-tiles", "files");
    if (!(u != null && u.length)) throw new Error(`${o} tile has no MATT files.`);
    const d = Ks((i = u[0]) == null ? void 0 : i.name);
    if (!(d != null && d.length))
      throw new Error(`Cannot parse bracket tags from: ${((r = u[0]) == null ? void 0 : r.name) ?? "<unknown>"}`);
    if (d.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${d.length}.`);
    return {
      convention: nC({
        conventions: e,
        tag: o,
        convention: a,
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
s(cC, "resolvePrimaryConvention");
async function uC({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const a = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = Fg(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await $g(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    a[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return a;
}
s(uC, "indexConventionTiles");
async function dC({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = LS();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], a = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => a.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await fC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
s(dC, "indexUnmatchedTilesWithHooks");
async function fC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const a of i)
    try {
      const l = a(e, t, n);
      if (l != null && l.positionMap) {
        await $g(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      Rg.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
s(fC, "indexTileWithHooks");
function mC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
s(mC, "buildDefaultState");
function hC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
s(hC, "hasOverlayTiles");
const gC = {
  SCHEMA_VERSION: Fu,
  applyState: qu,
  getState: YS,
  getVersion: JS,
  setVersion: Pg,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return qs(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: fg,
  updatePlaceables: Dg,
  indexScene: lC,
  findBestMatch: VE,
  findFileIndex: WE,
  resolveRules: rg,
  // Convention registration API
  registerTileConvention: Ir,
  unregisterTileConvention: SS,
  getTileConventions: hg,
  // Hidden light provider API
  registerHiddenLightProvider: mg,
  unregisterHiddenLightProvider: TS,
  // Indexing hook API
  registerIndexingHook: CS,
  unregisterIndexingHook: wS
};
function pC(e, {
  onCriteriaChange: t,
  onResetDefaults: n,
  onClose: i
}) {
  var r, o;
  e instanceof HTMLElement && (e.querySelectorAll("[data-criteria-key]").forEach((a) => {
    a.addEventListener("change", (l) => {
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
s(pC, "bindCriteriaSwitcherEvents");
function yC({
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
    criteria: t.map((a) => ({
      key: a.key,
      label: a.label || a.key,
      values: a.values.map((l) => ({
        value: l,
        selected: (n == null ? void 0 : n[a.key]) === l
      })),
      defaultValue: a.default
    })),
    stateSummary: Hg(t, n)
  };
}
s(yC, "buildCriteriaSwitcherContext");
function Hg(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
s(Hg, "formatCriteriaSwitcherStateSummary");
function bC(e, {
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
s(bC, "updateCriteriaSwitcherStatus");
const vC = P("criteria-engine.switcher");
var nh, Ce, vt, je, Yn, xe, Tt, an, Ms, ee, Bg, qg, Ug, gc, jg, pc, Vg, kr, Wg;
const Xe = class Xe extends $e(Fe) {
  constructor(n = {}) {
    var i;
    super(n);
    A(this, ee);
    A(this, Ce, null);
    A(this, vt, []);
    A(this, je, {});
    A(this, Yn, !1);
    A(this, xe, null);
    A(this, Tt, null);
    A(this, an, null);
    A(this, Ms, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    k(this, Ce, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, Bg).call(this);
  }
  get scene() {
    return p(this, Ce);
  }
  async _prepareContext() {
    return yC({
      scene: p(this, Ce),
      criteria: p(this, vt),
      state: p(this, je)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, qg).call(this), M(this, ee, Ug).call(this);
  }
  async _onClose(n) {
    return p(this, xe) !== null && (clearTimeout(p(this, xe)), k(this, xe, null)), p(this, an) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, an)), k(this, an, null)), super._onClose(n);
  }
};
Ce = new WeakMap(), vt = new WeakMap(), je = new WeakMap(), Yn = new WeakMap(), xe = new WeakMap(), Tt = new WeakMap(), an = new WeakMap(), Ms = new WeakMap(), ee = new WeakSet(), Bg = /* @__PURE__ */ s(function() {
  if (!p(this, Ce)) {
    k(this, vt, []), k(this, je, {});
    return;
  }
  k(this, vt, Oe(p(this, Ce)).sort((n, i) => n.order - i.order)), k(this, je, Po(p(this, Ce), p(this, vt)));
}, "#hydrateFromScene"), qg = /* @__PURE__ */ s(function() {
  pC(this.element, {
    onCriteriaChange: /* @__PURE__ */ s((n, i) => {
      k(this, je, {
        ...p(this, je),
        [n]: i
      }), M(this, ee, jg).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ s(() => {
      M(this, ee, Vg).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ s(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), Ug = /* @__PURE__ */ s(function() {
  p(this, an) === null && k(this, an, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, Ce) || (n == null ? void 0 : n.id) !== p(this, Ce).id || p(this, Yn) || (k(this, je, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), gc = /* @__PURE__ */ s(async function(n) {
  var i, r, o;
  if (p(this, Ce)) {
    M(this, ee, kr).call(this, "applying"), k(this, Yn, !0);
    try {
      const a = await qu(n, p(this, Ce));
      a && k(this, je, a), M(this, ee, kr).call(this, "ready"), this.render({ force: !0 });
    } catch (a) {
      vC.error("Failed to apply criteria state.", a, {
        sceneId: ((i = p(this, Ce)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        w(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, kr).call(this, "error", (a == null ? void 0 : a.message) ?? "Unknown error");
    } finally {
      k(this, Yn, !1), p(this, Tt) && M(this, ee, pc).call(this);
    }
  }
}, "#applyPartialState"), jg = /* @__PURE__ */ s(function(n) {
  k(this, Tt, {
    ...p(this, Tt) ?? {},
    ...n ?? {}
  }), p(this, xe) !== null && clearTimeout(p(this, xe)), M(this, ee, kr).call(this, "applying"), k(this, xe, setTimeout(() => {
    k(this, xe, null), M(this, ee, pc).call(this);
  }, p(this, Ms)));
}, "#queuePartialState"), pc = /* @__PURE__ */ s(async function() {
  if (p(this, Yn) || !p(this, Tt)) return;
  const n = p(this, Tt);
  k(this, Tt, null), await M(this, ee, gc).call(this, n);
}, "#flushPendingState"), Vg = /* @__PURE__ */ s(async function() {
  if (!p(this, vt).length) return;
  const n = p(this, vt).reduce((i, r) => (i[r.key] = r.default, i), {});
  k(this, je, n), p(this, xe) !== null && (clearTimeout(p(this, xe)), k(this, xe, null)), k(this, Tt, null), await M(this, ee, gc).call(this, n);
}, "#resetToDefaults"), kr = /* @__PURE__ */ s(function(n, i = "") {
  bC(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, Wg).call(this)
  });
}, "#setStatus"), Wg = /* @__PURE__ */ s(function() {
  return Hg(p(this, vt), p(this, je));
}, "#formatStateSummary"), s(Xe, "CriteriaSwitcherApplication"), U(Xe, "APP_ID", `${X}-criteria-switcher`), U(Xe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Xe, Xe, "DEFAULT_OPTIONS"),
  {
    id: Xe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((nh = te(Xe, Xe, "DEFAULT_OPTIONS")) == null ? void 0 : nh.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
)), U(Xe, "PARTS", {
  content: {
    template: `modules/${X}/templates/criteria-switcher.html`
  }
});
let hc = Xe;
const TC = bi(hc);
let di = null;
function EC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
s(EC, "resolveScene$2");
function SC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
s(SC, "isRendered");
function Js() {
  return SC(di) ? di : (di = null, null);
}
s(Js, "getCriteriaSwitcher");
function Gg(e) {
  var i, r, o, a, l;
  const t = EC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!js(t))
    return (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, "You do not have permission to manage scene criteria."), null;
  const n = Js();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (di = TC({ scene: t }), di.render({ force: !0 }), di);
}
s(Gg, "openCriteriaSwitcher");
function zg() {
  const e = Js();
  e && (e.close(), di = null);
}
s(zg, "closeCriteriaSwitcher");
function yc(e) {
  return Js() ? (zg(), null) : Gg(e);
}
s(yc, "toggleCriteriaSwitcher");
function bc(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
s(bc, "elementDepth");
function CC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
s(CC, "getAppTabGroups");
function Yg(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
s(Yg, "getElementTabGroup");
function wC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
s(wC, "countPanelsForGroup");
function LC(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
s(LC, "collectParentTabContainers");
function IC(e, t = null) {
  var a;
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
  const r = CC(t), o = i.map((l) => {
    const c = Yg(l), u = wC(e, c), d = bc(l, e), f = c && r.has(c) ? 100 : 0;
    return {
      nav: l,
      group: c,
      panelCount: u,
      depth: d,
      score: f + u * 10 - d
    };
  });
  return o.sort((l, c) => c.score - l.score || l.depth - c.depth), ((a = o[0]) == null ? void 0 : a.nav) ?? null;
}
s(IC, "findTabNav");
function kC(e, t) {
  var a, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = Yg(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = LC(e, n).sort((u, d) => d.tabCount - u.tabCount || bc(u.element, e) - bc(d.element, e)).map((u) => u.element);
  return [
    (l = (a = t == null ? void 0 : t.parentElement) == null ? void 0 : a.querySelector) == null ? void 0 : l.call(a, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
s(kC, "findTabBody");
function OC(e, t) {
  var n, i, r, o, a, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
s(OC, "getTabGroup");
function AC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
s(AC, "setTabButtonContent");
function MC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
s(MC, "createTabButton");
function NC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = qh(e);
  return e.insertBefore(i, r ?? null), i;
}
s(NC, "createTabPanel");
function vc(e, t, n, i, r) {
  var l;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (l = e == null ? void 0 : e.tabGroups) == null ? void 0 : l[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
s(vc, "syncTabVisibility");
function Uu(e, t, n, i, r) {
  const o = IC(t, e), a = kC(t, o);
  if (!(o instanceof HTMLElement) || !(a instanceof HTMLElement)) return null;
  const l = OC(o, a);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = MC(o, l, n), o.appendChild(c)), AC(c, i, r);
  let u = a.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = NC(a, l, n)), xC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), _C({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), DC(e, o), u;
}
s(Uu, "ensureTileConfigTab");
function xC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    xu(e, n, t), requestAnimationFrame(() => {
      vc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
s(xC, "bindTileConfigTabActivation");
function _C({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  vc(e, t, n, i, r), requestAnimationFrame(() => {
    vc(e, t, n, i, r);
  });
}
s(_C, "syncTileConfigTabVisibility");
function DC(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
s(DC, "fitNavWidth");
function Kg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(Kg, "getTileFiles$1");
function PC(e = []) {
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
s(PC, "createDefaultTileCriteria");
function FC(e, t = {}) {
  var a, l;
  const { allowLegacy: n = !0 } = t, i = Kg(e), r = (a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, X, ci);
  if (r) return hi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, li);
  return o ? hi(o, { files: i }) : null;
}
s(FC, "getTileCriteria");
async function Jg(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = Kg(e), o = hi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ci), await e.unsetFlag(X, li)) : (await e.setFlag(X, ci, null), await e.setFlag(X, li, null)), null;
  if (i) {
    const a = lg(o, { files: r });
    if (a.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${a.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ci, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, li), o;
}
s(Jg, "setTileCriteria");
function $C(e) {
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
    let a = t;
    for (const l of r)
      a.folders.has(l) || a.folders.set(l, {
        folders: /* @__PURE__ */ new Map(),
        files: []
      }), a = a.folders.get(l);
    a.files.push({ entry: n, name: o || n.label });
  }
  return t;
}
s($C, "buildTree");
function RC(e, t) {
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
s(RC, "collapseFolderBranch");
function HC(e, t) {
  const n = e.rulesByFile.get(t) ?? [], i = [];
  for (const r of n) {
    const o = Object.entries(r.criteria ?? {}).filter(([, l]) => typeof l == "string" && l.trim());
    if (!o.length) {
      i.push("*");
      continue;
    }
    const a = o.map(([l, c]) => `${e.criteriaLabels.get(l) ?? l}: ${c}`).join(" · ");
    i.push(a);
  }
  return i;
}
s(HC, "getRuleSummariesForFile");
function BC(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
s(BC, "sanitizeRuleCriteria");
function Xg(e) {
  const t = In(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, a] of e.rulesByFile.entries()) {
    const l = In(e.files, o);
    if (l)
      for (const [c, u] of a.entries()) {
        const d = BC(u.criteria);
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
s(Xg, "buildTileCriteriaDraft");
function qC(e) {
  var t;
  return ((t = Xg(e)) == null ? void 0 : t.normalized) ?? null;
}
s(qC, "exportTileCriteria");
function Qg(e) {
  const t = Xg(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = lg(t.normalized, { files: e.files }), i = /* @__PURE__ */ s((l) => {
    const c = t.sources[l.leftIndex] ?? null, u = t.sources[l.rightIndex] ?? null;
    return {
      ...l,
      leftFileIndex: c == null ? void 0 : c.fileIndex,
      rightFileIndex: u == null ? void 0 : u.fileIndex
    };
  }, "mapConflict"), r = n.errors.map((l) => i(l)), o = n.warnings.map((l) => i(l)), a = /* @__PURE__ */ s((l) => {
    const c = /* @__PURE__ */ new Set();
    for (const u of l)
      Number.isInteger(u.leftFileIndex) && c.add(u.leftFileIndex), Number.isInteger(u.rightFileIndex) && c.add(u.rightFileIndex);
    return [...c];
  }, "toFileIndexes");
  return {
    errors: r,
    warnings: o,
    errorFileIndexes: a(r),
    warningFileIndexes: a(o)
  };
}
s(Qg, "analyzeRuleConflicts");
const Ro = ["all", "unmapped", "mapped", "conflicts"];
function UC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(UC, "getTileFiles");
function jC(e, t) {
  var l;
  const n = (e == null ? void 0 : e.parent) ?? ((l = game.scenes) == null ? void 0 : l.viewed) ?? null, r = Oe(n).sort((c, u) => c.order - u.order).map((c) => ({
    key: c.key,
    label: c.label || c.key,
    values: [...c.values ?? []]
  })), o = new Set(r.map((c) => c.key)), a = /* @__PURE__ */ new Map();
  for (const c of (t == null ? void 0 : t.variants) ?? [])
    for (const [u, d] of Object.entries((c == null ? void 0 : c.criteria) ?? {}))
      o.has(u) || (a.has(u) || a.set(u, /* @__PURE__ */ new Set()), typeof d == "string" && d.trim() && a.get(u).add(d.trim()));
  for (const [c, u] of a.entries())
    r.push({
      key: c,
      label: c,
      values: [...u]
    });
  return r;
}
s(jC, "getCriteriaDefinitions");
function ju(e) {
  var m, g;
  const t = UC(e), n = $u(t), i = FC(e, { allowLegacy: !0 }) ?? PC(t), r = jC(e, i), o = new Map(r.map((y) => [y.key, y.label])), a = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), l = _r(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const T = _r(y.target, t);
    T < 0 || (d.has(T) || d.set(T, []), d.get(T).push({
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
    relativePaths: a,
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
s(ju, "buildEditorState");
function Xs(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
s(Xs, "getRulesForFile");
const Zg = Symbol.for("eidolon.tileCriteriaUiState"), ep = P("criteria-engine.tile-editor");
function VC(e) {
  const t = e == null ? void 0 : e[Zg];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: Ro.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
s(VC, "readUiState");
function WC(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Ro.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
s(WC, "applyUiState");
function tp(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
s(tp, "preserveUiState");
function GC(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Zg] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Ro.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
s(GC, "persistTileCriteriaUiState");
function zC({ tile: e, app: t = null, section: n }) {
  const i = ju(e);
  return WC(i, VC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
s(zC, "createTileCriteriaController");
function YC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
s(YC, "selectTileCriteriaFile");
function KC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
s(KC, "setTileCriteriaDefaultFile");
function JC(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
s(JC, "clearTileCriteriaFileRules");
function XC(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((a) => a.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, Xs(n, t).push(r), r;
}
s(XC, "addTileCriteriaRule");
function QC(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const a = typeof i == "string" ? i.trim() : "";
  if (!a) return !1;
  const l = Xs(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[a] = c : delete l.criteria[a], !0;
}
s(QC, "updateTileCriteriaRuleValue");
function ZC(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = Xs(i, t), o = r.filter((a) => a.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
s(ZC, "removeTileCriteriaRule");
function ew(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Ro.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
s(ew, "setTileCriteriaFilterMode");
function tw(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
s(tw, "ensureTileCriteriaFilterMode");
function nw(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
s(nw, "setTileCriteriaFilterQuery");
async function iw(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = Qg(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: w(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = qC(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: w("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Jg(e.tile, o);
    const a = ju(e.tile);
    return tp(t, a), a.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = a, !0;
  } catch (r) {
    return ep.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
s(iw, "saveTileCriteriaController");
async function rw(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Jg(e.tile, null);
    const r = ju(e.tile);
    return tp(t, r), r.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return ep.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
s(rw, "clearTileCriteriaController");
function ow(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const a = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${a}...${l}`;
}
s(ow, "middleEllipsis");
function aw(e) {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t)
    return {
      error: "",
      matches: /* @__PURE__ */ s(() => !0, "matches")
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
      matches: /* @__PURE__ */ s((o) => r.test(String(o ?? "")), "matches")
    };
  } catch (r) {
    return {
      error: (r == null ? void 0 : r.message) ?? w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: /* @__PURE__ */ s(() => !0, "matches")
    };
  }
}
s(aw, "createRegexFilter");
function Tc(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
s(Tc, "hasRulesForFile");
function np(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
s(np, "hasConflictForFile");
function sw(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Tc(e, t.index);
    case "mapped":
      return Tc(e, t.index);
    case "conflicts":
      return np(n, t.index);
    case "all":
    default:
      return !0;
  }
}
s(sw, "matchesFilterMode");
function lw(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Tc(e, o.index) ? n += 1 : i += 1, np(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
s(lw, "getFilterModeCounts");
function cw(e) {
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
s(cw, "getFilterModeLabel");
function uw(e, t) {
  return Ro.map((n) => {
    const i = n === "all" || t[n] > 0, r = w(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: cw(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
s(uw, "buildFilterModeViewModels");
function dw(e, t) {
  const n = aw(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return sw(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
s(dw, "buildFilteredFileEntries");
function fw(e, t, n, i) {
  var h, m;
  const r = HC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), a = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
  o ? c.push(
    w(
      "EIDOLON.TileCriteria.ConflictFileHint",
      "This file participates in one or more conflicting rules."
    )
  ) : a && c.push(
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
    title: ow(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : a ? "warning" : "",
    badges: f
  };
}
s(fw, "buildFileRowViewModel");
function mw(e) {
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
s(mw, "buildConflictSummaryViewModel");
function hw(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
s(hw, "buildStatusViewModel");
const Ec = "__eidolon_any__", la = /* @__PURE__ */ new WeakMap(), gw = P("criteria-engine.rule-editor");
function pw(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = Ec, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const a = document.createElement("option");
    a.value = o, a.textContent = o, n.appendChild(a);
  }
  return n.value = t ?? Ec, n;
}
s(pw, "createCriterionSelect");
function yw(e, t, n, i, r) {
  var c;
  const o = document.createElement("div");
  o.classList.add("eidolon-tile-criteria__rule-editor");
  const a = document.createElement("div");
  a.classList.add("eidolon-tile-criteria__rule-grid");
  for (const u of t.criteriaDefinitions) {
    const d = document.createElement("label");
    d.classList.add("eidolon-tile-criteria__rule-field");
    const f = document.createElement("span");
    f.classList.add("eidolon-tile-criteria__criterion-label"), f.textContent = u.label, d.appendChild(f);
    const h = pw(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Ec ? null : h.value;
      QC(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), a.appendChild(d);
  }
  o.appendChild(a);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = w("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    ZC(i, n, e.id), r();
  }), o.appendChild(l), o;
}
s(yw, "renderRuleEditor");
function ip(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
s(ip, "getDialogOwner");
function bw(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(bw, "findDialogRoot$1");
function vw(e, t, { renderEditor: n, onRefresh: i }) {
  const r = e.state, o = r.fileEntries.find((b) => b.index === t);
  if (!o) return document.createElement("div");
  const a = /* @__PURE__ */ s(() => {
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
    KC(e, o.index), a();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = w("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    JC(e, o.index), a();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const y = Xs(r, o.index);
  if (y.length)
    for (const b of y)
      g.appendChild(yw(b, r, o.index, e, a));
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = w(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), g.appendChild(b);
  }
  l.appendChild(g);
  const T = document.createElement("button");
  return T.type = "button", T.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), T.textContent = w("EIDOLON.TileCriteria.AddRule", "Add Rule"), T.disabled = !r.criteriaDefinitions.length, T.addEventListener("click", () => {
    XC(e, o.index), a();
  }), l.appendChild(T), l;
}
s(vw, "buildRuleEditorContent");
function Tw(e, t, { renderEditor: n } = {}) {
  var h, m, g, y;
  const i = ip(e);
  if (!i) return;
  const r = la.get(i);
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
  la.set(i, o);
  const a = /* @__PURE__ */ s(() => {
    la.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ s(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      vw(o.controller, o.fileIndex, {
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
      render: /* @__PURE__ */ s((...T) => {
        var v;
        const b = bw(T), E = (v = b == null ? void 0 : b.querySelector) == null ? void 0 : v.call(b, ".eidolon-tile-criteria-editor-host");
        E instanceof HTMLElement && (o.host = E, l());
      }, "render"),
      close: a,
      rejectClose: !1
    }).catch((T) => {
      gw.warn("Rule editor dialog failed.", { error: T }), a();
    });
    return;
  }
  a();
}
s(Tw, "openTileCriteriaRuleEditorDialog");
function kf(e) {
  var i;
  const t = ip(e);
  if (!t) return;
  const n = la.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
s(kf, "refreshOpenTileCriteriaRuleEditor");
function rp(e, t, n, i, r, o) {
  const a = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of a) {
    const u = RC(c, e.folders.get(c));
    r.appendChild(Ew(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(Sw(l, t, n, i, o));
}
s(rp, "renderTileCriteriaTreeNode");
function Ew(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const a = document.createElement("div");
  a.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), a.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, a.appendChild(c), o.appendChild(a);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, rp(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
s(Ew, "renderFolderNode");
function Sw(e, t, n, i, r) {
  const o = document.createElement("li"), a = document.createElement("ul");
  a.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    a.appendChild(Cw(l, t, n, i, r));
  return o.appendChild(a), o;
}
s(Sw, "renderFileList");
function Cw(e, t, n, i, r) {
  const o = e.entry, a = fw(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), a.conflictMode === "error" ? c.classList.add("has-conflict") : a.conflictMode === "warning" && c.classList.add("has-warning"), c.title = a.tooltip, a.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    YC(n, o.index), r(), Tw(n, o.index, { renderEditor: r });
  }), ww(c, a), l.appendChild(c), l;
}
s(Cw, "renderFileItem");
function ww(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const a = Of(t.indexBadge, "meta");
  a.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(a), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(Of(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
s(ww, "appendFileRowContent");
function Of(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
s(Of, "createTileCriteriaBadge");
function Lw(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const a = lw(e, n);
  tw(t, a);
  const l = uw(e, a), c = dw(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const v of l) {
    const S = document.createElement("button");
    S.type = "button", S.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), S.dataset.mode = v.mode, S.textContent = v.label, S.disabled = !v.isApplicable, v.isApplicable || (S.dataset.tooltip = v.tooltip, S.title = v.tooltip), v.isActive ? (S.classList.add("is-active"), S.setAttribute("aria-pressed", "true")) : S.setAttribute("aria-pressed", "false"), S.addEventListener("click", () => {
      ew(t, v.mode) && (r == null || r());
    }), d.appendChild(S);
  }
  u.appendChild(d);
  const f = document.createElement("div");
  f.classList.add("eidolon-tile-criteria__filter-row");
  const h = document.createElement("input");
  h.type = "text", h.classList.add("eidolon-tile-criteria__filter-input"), h.placeholder = w("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)"), h.value = e.filterQuery, h.autocomplete = "off", h.addEventListener("keydown", (v) => {
    v.stopPropagation(), v.key === "Enter" && v.preventDefault();
  }), h.addEventListener("keyup", (v) => {
    v.stopPropagation();
  }), h.addEventListener("change", (v) => {
    v.stopPropagation();
  }), h.addEventListener("input", (v) => {
    v.stopPropagation();
    const S = h.selectionStart ?? h.value.length, I = h.selectionEnd ?? S;
    nw(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const C = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (C instanceof HTMLInputElement) {
        C.focus();
        try {
          C.setSelectionRange(S, I);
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
    var v;
    (v = i.onSave) == null || v.call(i);
  }), m.appendChild(g);
  const T = document.createElement("button");
  T.type = "button";
  const b = w("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (T.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), T.dataset.tooltip = b, T.setAttribute("aria-label", b), T.title = b, T.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', T.addEventListener("click", () => {
    var v;
    (v = i.onClear) == null || v.call(i);
  }), m.appendChild(T), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const v = document.createElement("p");
    v.classList.add("notes", "eidolon-tile-criteria__filter-error"), v.textContent = `${w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(v);
  }
  const E = document.createElement("div");
  if (E.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const v = document.createElement("ul");
      v.classList.add("eidolon-tile-criteria__tree"), rp($C(c.entries), e, t, n, v, r), E.appendChild(v);
    } else {
      const v = document.createElement("p");
      v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), E.appendChild(v);
    }
  else {
    const v = document.createElement("p");
    v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), E.appendChild(v);
  }
  return o.appendChild(E), o;
}
s(Lw, "renderTileCriteriaTreePanel");
function ca(e) {
  const { section: t, state: n } = e, i = Qg(n);
  GC(e), t.replaceChildren();
  const r = /* @__PURE__ */ s(async () => {
    const c = await iw(e);
    ca(e), c && kf(e);
  }, "handleSave"), o = /* @__PURE__ */ s(async () => {
    const c = await rw(e);
    ca(e), c && kf(e);
  }, "handleClear");
  t.appendChild(
    Lw(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ s(() => ca(e), "renderEditor")
    })
  );
  const a = mw(i);
  if (a) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = a.mode, u.textContent = a.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = a.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = hw(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
s(ca, "renderTileCriteriaEditor");
function Iw(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = zC({
    app: t,
    tile: e,
    section: n
  });
  return ca(i), i;
}
s(Iw, "createTileCriteriaEditor");
const ka = "eidolon-tile-criteria", kw = "fa-solid fa-sliders", Ow = "monks-active-tiles", Aw = P("criteria-engine.tile-config-controls");
function Mw(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
s(Mw, "getTileDocument");
function Nw(e, t) {
  return Uu(
    e,
    t,
    ka,
    w("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    kw
  );
}
s(Nw, "ensureTileCriteriaTab");
function xw(e, t) {
  var i;
  return [
    ge(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    ge(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
s(xw, "resolveTileConfigRoot");
function _w() {
  var e;
  return ((e = game.modules.get(Ow)) == null ? void 0 : e.active) === !0;
}
s(_w, "isMattActive");
function Dw(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${ka}']`).forEach((t) => t.remove());
}
s(Dw, "removeInjectedTileCriteria");
function Pw() {
  Hooks.on("renderTileConfig", (e, t) => {
    var a, l, c;
    const n = xw(e, t);
    if (!n) return;
    const i = Mw(e);
    if (!i || (Dw(n), !_w()))
      return;
    if (!Do()) {
      (a = n.querySelector(`.item[data-tab='${ka}']`)) == null || a.remove(), (l = n.querySelector(`.tab[data-tab='${ka}']`)) == null || l.remove();
      return;
    }
    const r = Iw(i, e), o = Nw(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    Aw.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
s(Pw, "registerTileCriteriaConfigControls");
const Fw = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], $w = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function Rw() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(Fw) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((a) => !$w.includes(a)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const a of o)
      a != null && a._id && t.push(a._id);
  }
  return t;
}
s(Rw, "buildLightControlsMap");
function Hw() {
  mg(Rw);
}
s(Hw, "registerCheckboxLightProvider");
const op = P("criteria"), Bw = me("criteria-engine", { logger: op });
function qw(e) {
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
s(qw, "toList");
function Uw(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
s(Uw, "hasTool");
function jw(e, t) {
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
s(jw, "addTool");
function Vw() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = qw(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (Uw(n, "eidolonCriteriaSwitcher") || jw(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: js(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ s(() => yc(), "onClick")
    }));
  });
}
s(Vw, "registerSceneControlButton");
function Sr(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
s(Sr, "hasOwnPath");
function Ww() {
  const e = /* @__PURE__ */ s((i, r = null) => {
    i && bS(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ s((i, r = null) => {
    i && GS(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Sr(r, `flags.${X}.tileCriteria`) || Sr(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ s((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const a = Sr(o, `flags.${X}.presets`), l = i === "AmbientLight" && Sr(o, `flags.${X}.lightCriteria`), c = i === "Wall" && Sr(o, `flags.${X}.wallCriteria`);
      !a && !l && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
s(Ww, "registerCriteriaCacheInvalidationHooks");
function Gw() {
  return Bw.run(() => {
    ZS(), Hw(), Vw(), Pw(), Ww(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ s(() => {
          var n, i, r;
          return js(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (yc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = Js();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...gC,
        openCriteriaSwitcher: Gg,
        closeCriteriaSwitcher: zg,
        toggleCriteriaSwitcher: yc
      }, op.info("Criteria engine API registered."));
    });
  });
}
s(Gw, "registerCriteriaEngineHooks");
Gw();
function ap(e, t) {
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
s(ap, "getPersistedEmbeddedDocument");
const Ho = "__eidolon_default__";
function sp(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
s(sp, "buildCriteriaCategoryNameLookup");
function lp(e, t, n = [], {
  unnamedMappingLabel: i = "Unnamed Mapping",
  unnamedCategoryLabel: r = "Unnamed Category"
} = {}) {
  if (!e || typeof e != "object")
    return i;
  if (typeof e.label == "string" && e.label.trim())
    return e.label.trim();
  const o = e.categories ?? {}, a = [], l = /* @__PURE__ */ new Set();
  for (const u of n)
    !u || l.has(u) || (a.push(u), l.add(u));
  for (const u of Object.keys(o).sort((d, f) => d.localeCompare(f)))
    l.has(u) || (a.push(u), l.add(u));
  const c = a.map((u) => {
    var m;
    const d = o == null ? void 0 : o[u];
    if (typeof d != "string" || !d.trim()) return null;
    const f = d.trim();
    return `${((m = t == null ? void 0 : t.get) == null ? void 0 : m.call(t, u)) ?? r}=${f}`;
  }).filter(Boolean);
  return c.length > 0 ? c.join(" | ") : i;
}
s(lp, "formatCriteriaMappingOptionLabel");
function zw(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && cp(o, n)) return !0;
    const a = o.categories ?? {};
    for (const [l, c] of r)
      if ((a == null ? void 0 : a[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
s(zw, "filterCriteriaMappingsByCriteria");
function cp(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
s(cp, "isCriteriaMappingStaleForScene");
function Oa(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = vi(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
s(Oa, "findCriteriaMappingIdByCategories");
function Sn(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
s(Sn, "getCriteriaMappingById");
function Sc(e, { baseSelectValue: t = Ho } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = Oa(e, n.categories);
    if (i) return i;
  }
  return "";
}
s(Sc, "resolveInitialCriteriaMappingSelection");
function Yw(e, t, {
  baseSelectValue: n = Ho,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), a = r && r !== n ? !!Sn(e, r) : !1, l = !r || (r === n ? !o : !a);
  let c = !0;
  r === n ? c = i ? !1 : !o : r && (c = !a);
  const u = !r || r === n || !a, d = !r || r === n || !a;
  return {
    selectedValue: r,
    hasBase: o,
    mappingExists: a,
    applyDisabled: l,
    updateDisabled: c,
    editCriteriaDisabled: u,
    removeDisabled: d,
    hasEnabledAction: !c || !u || !d
  };
}
s(Yw, "buildCriteriaMappingSwitcherState");
const Kw = P("criteria-engine.mapping-selection");
async function up({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = Ho,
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
    const a = Sn(t, n);
    return a ? await i(e, {
      mappingId: a.id,
      categories: a.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (a) {
    return Kw.warn("Failed to persist mapping selection.", { warningMessage: o, error: a }), null;
  }
}
s(up, "persistCriteriaMappingSelection");
const yr = "__eidolon_default__";
function Jw({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = yr
}) {
  let i = t, r = Sc(i, { baseSelectValue: n }), o = null;
  const a = /* @__PURE__ */ s(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ s((v) => (r = v ?? "", a()), "selectMapping"), c = /* @__PURE__ */ s(() => (o = null, a()), "beginCreate"), u = /* @__PURE__ */ s((v = r) => {
    if (!v || v === n) return null;
    const S = Sn(i, v);
    return S ? (o = S.id, r = S.id, S) : null;
  }, "beginEdit"), d = /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"), f = /* @__PURE__ */ s(async (v) => (i = await Tf(e, v), r = n, o = null, a()), "setBase"), h = /* @__PURE__ */ s((v) => {
    if (!o) return null;
    const S = Oa(i, v);
    return S && S !== o ? S : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ s(async ({ categories: v, config: S, replaceExisting: I = !1 }) => (i = o ? await _S(e, o, v, S, {
    replaceExisting: I
  }) : await Ef(e, v, S, {}), r = Oa(i, v) ?? o ?? "", o = null, a()), "saveMapping"), g = /* @__PURE__ */ s(() => Sn(i, r), "getSelectedMapping");
  return {
    snapshot: a,
    selectMapping: l,
    beginCreate: c,
    beginEdit: u,
    cancelEdit: d,
    setBase: f,
    findConflictForCategories: h,
    saveMapping: m,
    getSelectedMapping: g,
    getSelectedConfig: /* @__PURE__ */ s(() => {
      var v;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((v = g()) == null ? void 0 : v.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ s(async () => {
      const v = await up({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: PS,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return v && (i = v), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (v) => {
      if (r === n)
        i = await Tf(e, v);
      else if (r) {
        const S = g();
        if (!S) return a();
        i = await Ef(e, S.categories, v, {
          label: S.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await DS(e, r), r = "", o = null), a()), "removeSelected")
  };
}
s(Jw, "createAmbientLightCriteriaPanelController");
function Aa(e, t) {
  var c, u, d;
  const n = t ?? Zw(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = gi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? Fh(r) : {}, a = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (Xw(r, a), Qw(r, a));
  const l = gi(a);
  return _("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
s(Aa, "captureAmbientLightFormConfig");
async function Af(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (_("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
s(Af, "applyFormlessProperties");
function Xw(e, t) {
  e.querySelectorAll("color-picker[name]").forEach((n) => {
    var c, u;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = typeof n.value == "string" ? n.value : "", o = ((c = n.ui) == null ? void 0 : c.input) ?? ((u = n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]')), a = (o == null ? void 0 : o.value) ?? "", l = r || a;
    typeof l != "string" || !l || (foundry.utils.setProperty(t, i, l), _("LightCriteria | Captured color-picker value", {
      path: i,
      pickerValue: r,
      swatchValue: a,
      chosenValue: l
    }));
  }), e.querySelectorAll("range-picker[name]").forEach((n) => {
    var h, m;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = n.value !== void 0 && n.value !== null ? String(n.value) : "", o = (h = n.querySelector) == null ? void 0 : h.call(n, 'input[type="range"]'), a = (m = n.querySelector) == null ? void 0 : m.call(n, 'input[type="number"]'), l = o instanceof HTMLInputElement ? o.value : "", c = a instanceof HTMLInputElement ? a.value : "", u = r || c || l;
    if (typeof u != "string" || !u.length) return;
    const d = Number(u), f = Number.isFinite(d) ? d : u;
    foundry.utils.setProperty(t, i, f), _("LightCriteria | Captured range-picker value", {
      path: i,
      elementValue: r,
      numberValue: c,
      rangeValue: l,
      chosenValue: f
    });
  });
}
s(Xw, "captureCustomPickerValues");
function Qw(e, t) {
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
s(Qw, "capturePlainControlValues");
function Zw(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(Zw, "getAmbientLightDocument$1");
const eL = P("light-criteria.form-fields");
function Ma(e, t, n) {
  if (!n || typeof n != "object") return;
  const i = foundry.utils.flattenObject(n, { safe: !0 });
  for (const [r, o] of Object.entries(i)) {
    const a = t.querySelectorAll(`[name="${r}"]`);
    if (a.length) {
      _("LightCriteria | Applying field", {
        path: r,
        value: o,
        elementCount: a.length
      });
      for (const l of a)
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? nL(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? iL(l, o) : l instanceof HTMLInputElement ? tL(l, o) : l instanceof HTMLSelectElement ? rL(l, o) : l instanceof HTMLTextAreaElement && oL(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
s(Ma, "applyConfigToForm");
function Mf(e, t = {}) {
  var a, l, c, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((a = n == null ? void 0 : n.ui) == null ? void 0 : a.text) ?? ((l = n == null ? void 0 : n.querySelector) == null ? void 0 : l.call(n, 'input[type="text"]')), o = ((c = n == null ? void 0 : n.ui) == null ? void 0 : c.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  _("LightCriteria | Color state after apply", {
    ...t,
    pickerValue: i,
    textValue: (r == null ? void 0 : r.value) ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
s(Mf, "logAppliedColorState");
function tL(e, t) {
  const n = e.type;
  if (n === "checkbox") {
    const o = !!t;
    e.checked !== o && (e.checked = o, mt(e));
    return;
  }
  if (n === "radio") {
    const o = t == null ? "" : String(t), a = e.value === o;
    e.checked !== a && (e.checked = a, a && mt(e));
    return;
  }
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, r = !0), r && mt(e);
}
s(tL, "applyValueToInput");
function nL(e, t) {
  var a, l, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (a = e.ui) != null && a.setValue && e.ui.setValue(n), i = !0);
  const r = ((l = e.ui) == null ? void 0 : l.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, mt(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, mt(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), _("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && mt(e);
}
s(nL, "applyValueToColorPicker");
function iL(e, t) {
  var c, u;
  const n = t == null ? "" : String(t), i = Number(n), r = Number.isFinite(i) ? i : n;
  let o = !1;
  e.value !== void 0 && e.value !== r && (e.value = r, o = !0), e.getAttribute("value") !== n && (e.setAttribute("value", n), o = !0);
  const a = (c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="range"]');
  a instanceof HTMLInputElement && a.value !== n && (a.value = n, mt(a));
  const l = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="number"]');
  if (l instanceof HTMLInputElement && l.value !== n && (l.value = n, mt(l)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (d) {
      eL.error("Range picker commit failed.", d);
    }
  _("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (a == null ? void 0 : a.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && mt(e);
}
s(iL, "applyValueToRangePicker");
function rL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
s(rL, "applyValueToSelect");
function oL(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, mt(e));
}
s(oL, "applyValueToTextarea");
function mt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(mt, "triggerInputChange");
function aL(e, {
  classBase: t,
  unnamedCategoryLabel: n,
  placeholderLabel: i
}) {
  var o, a;
  const r = document.createElement("div");
  r.classList.add(`${t}__category-list`);
  for (const l of e ?? []) {
    const c = document.createElement("label");
    c.classList.add(`${t}__category`);
    const u = document.createElement("span");
    u.classList.add(`${t}__category-name`), u.textContent = (a = (o = l.name) == null ? void 0 : o.trim) != null && a.call(o) ? l.name.trim() : n, c.appendChild(u);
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
s(aL, "createCriteriaCategorySelectionList");
function dp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.categoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
s(dp, "readCriteriaCategorySelections");
function Vu(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(Vu, "resetCriteriaCategorySelections");
function fp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
s(fp, "setCriteriaCategorySelections");
const Nf = P("common.manager-dialog");
function mp({
  app: e,
  homeContainer: t,
  registry: n,
  fieldset: i,
  action: r,
  tooltip: o,
  iconClass: a,
  title: l,
  closeLabel: c,
  fallbackWarning: u,
  hostClass: d = "eidolon-light-criteria-manager-host",
  onBeforeAttach: f = null
}) {
  const h = uL(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = sL(m, { action: r, tooltip: o, iconClass: a });
    const y = lL(m);
    y ? y.before(g) : m.append(g);
  }
  g.onclick = (y) => {
    y.preventDefault(), y.stopPropagation(), Wu({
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
s(mp, "ensureManagerHeaderButton");
function Wu({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: a = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var y, T, b, E, v, S, I;
  const c = (y = t == null ? void 0 : t.get) == null ? void 0 : y.call(t, e);
  if (c != null && c.rendered) {
    (T = c.bringToTop) == null || T.call(c);
    return;
  }
  const u = /* @__PURE__ */ s((...C) => {
    var N;
    const L = cL(C), O = (N = L == null ? void 0 : L.querySelector) == null ? void 0 : N.call(L, `.${a}`);
    O instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, O.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ s(() => {
    var C;
    n.remove(), n.hidden = !0, (C = t == null ? void 0 : t.delete) == null || C.call(t, e), requestAnimationFrame(() => {
      var L;
      (L = e.setPosition) == null || L.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${a}"></div>`, h = (v = (E = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : E.api) == null ? void 0 : v.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let C = !1;
      const L = /* @__PURE__ */ s(() => {
        C || (C = !0, d());
      }, "closeOnce");
      (S = t == null ? void 0 : t.set) == null || S.call(t, e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ s(() => {
        }, "bringToTop")
      }), h.wait({
        window: { title: i },
        content: f,
        buttons: [{ action: "close", label: r, default: !0 }],
        render: /* @__PURE__ */ s((...O) => u(...O), "render"),
        close: L,
        rejectClose: !1
      }).catch((O) => {
        Nf.warn(o, { error: O }), L();
      });
      return;
    } catch (C) {
      Nf.warn(o, { error: C }), d();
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
      render: /* @__PURE__ */ s((...C) => u(...C), "render"),
      close: d
    },
    {
      width: 640,
      resizable: !0
    }
  );
  (I = t == null ? void 0 : t.set) == null || I.call(t, e, g), g.render(!0);
}
s(Wu, "openManagerDialog");
function sL(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const a = document.createElement("a");
    return a.classList.add("header-button", "control"), a.dataset.eidolonAction = t, a.dataset.tooltip = n, a.dataset.tooltipDirection = "UP", a.setAttribute("aria-label", n), a.setAttribute("role", "button"), a.href = "#", a.innerHTML = `<i class="${i}"></i>`, a;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
s(sL, "createHeaderActionControl");
function lL(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
s(lL, "findHeaderInsertAnchor");
function cL(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(cL, "findDialogRoot");
function uL(e, t) {
  var i;
  const n = ge(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
s(uL, "resolveApplicationRoot");
const hp = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function dL({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  mp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: w("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: hp,
    onBeforeAttach: gp
  });
}
s(dL, "ensureAmbientLightCriteriaManagerHeaderButton");
function fL({ app: e, fieldset: t, registry: n }) {
  Wu({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: hp,
    onBeforeAttach: gp
  });
}
s(fL, "openAmbientLightCriteriaManagerDialog");
function gp(e) {
  if (!(e instanceof HTMLElement) || e.dataset.managerLayout === "true") return;
  e.dataset.managerLayout = "true", e.classList.add("is-manager");
  const t = e.querySelector("legend"), n = e.querySelector("p.notes:not(.eidolon-light-criteria__status)"), i = e.querySelector(".eidolon-light-criteria__controls"), r = e.querySelector(".eidolon-light-criteria__status"), o = e.querySelector(".eidolon-light-criteria__creation"), a = Array.from(e.querySelectorAll(".eidolon-light-criteria__warning")), l = document.createElement("div");
  l.classList.add("eidolon-light-criteria-manager");
  const c = document.createElement("section");
  c.classList.add("eidolon-light-criteria-manager__section", "is-top"), l.appendChild(c);
  const u = document.createElement("section");
  u.classList.add("eidolon-light-criteria-manager__section", "is-bottom"), l.appendChild(u);
  const d = document.createElement("div");
  if (d.classList.add("eidolon-light-criteria-manager__header"), d.textContent = w("EIDOLON.LightCriteria.ManagerHeader", "Base State"), c.appendChild(d), r && c.appendChild(r), i && c.appendChild(i), a.length) {
    const h = document.createElement("div");
    h.classList.add("eidolon-light-criteria-manager__warnings");
    for (const m of a) h.appendChild(m);
    c.appendChild(h);
  }
  const f = document.createElement("div");
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = w("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), Gu(e, o);
}
s(gp, "applyAmbientLightCriteriaManagerLayout");
function Gu(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
s(Gu, "syncAmbientLightCriteriaManagerSectionVisibility");
function xf({
  app: e,
  fieldset: t,
  createButton: n,
  creationSection: i,
  categoryList: r,
  form: o,
  persistedLight: a,
  stateEntry: l,
  mode: c,
  mapping: u,
  preloadConfig: d
}) {
  l && (l.restoreConfig = Aa(e, a), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Ma(e, o, d), c === "retarget" && (u != null && u.categories) ? fp(r, u.categories) : Vu(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? w(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : w(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? w("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), Gu(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
s(xf, "openAmbientLightCriteriaMappingEditor");
function Na({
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
  o instanceof HTMLButtonElement && (o.textContent = w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), Gu(e, t), requestAnimationFrame(() => {
    var a, l;
    (l = (a = i == null ? void 0 : i.app) == null ? void 0 : a.setPosition) == null || l.call(a, { height: "auto" });
  });
}
s(Na, "hideAmbientLightCriteriaMappingEditor");
function pp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const a = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = a ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
s(pp, "updateCriteriaMappingStatus");
function mL(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), a = o && n;
  e.disabled = !a, e.title = a ? "" : o ? r : i;
}
s(mL, "updateCriteriaMappingCreateButtonState");
function yp(e, {
  categories: t,
  categoriesWithValues: n,
  className: i,
  noCategoriesText: r,
  noValuesText: o
}) {
  if (!(e instanceof HTMLElement)) return null;
  let a = null;
  if (!Array.isArray(t) || t.length === 0 ? a = r : (!Array.isArray(n) || n.length === 0) && (a = o), !a) return null;
  const l = document.createElement("p");
  return l.classList.add("notification", "warning", i), l.textContent = a, e.appendChild(l), l;
}
s(yp, "appendCriteriaMappingAvailabilityWarning");
function bp(e, {
  classBase: t,
  description: n,
  unnamedCategoryLabel: i,
  categoryPlaceholderLabel: r,
  saveLabel: o,
  cancelLabel: a,
  includeSectionDataset: l = !1,
  saveAction: c = null,
  cancelAction: u = null
}) {
  const d = document.createElement("div");
  d.classList.add(`${t}__creation`), d.hidden = !0, l && (d.dataset.section = "creation");
  const f = document.createElement("p");
  f.classList.add("notes"), f.textContent = n, d.appendChild(f);
  const h = aL(e, {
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
  return y.type = "button", u && (y.dataset.action = u), y.classList.add(`${t}__button`, "secondary"), y.textContent = a, m.appendChild(y), {
    section: d,
    intro: f,
    categoryList: h,
    saveButton: g,
    cancelButton: y
  };
}
s(bp, "createCriteriaMappingCreationSection");
function hL(e, {
  classBase: t,
  headingLabel: n,
  unnamedCategoryLabel: i,
  anyLabel: r,
  clearLabel: o
}) {
  var g, y;
  const a = document.createElement("details");
  a.classList.add(`${t}__filter-details`);
  const l = document.createElement("summary");
  l.classList.add(`${t}__filter-summary`);
  const c = document.createElement("span");
  c.classList.add(`${t}__filter-summary-label`), c.textContent = n, l.appendChild(c);
  const u = document.createElement("span");
  u.classList.add(`${t}__filter-meta`), l.appendChild(u), a.appendChild(l);
  const d = document.createElement("div");
  d.classList.add(`${t}__filter-panel`);
  const f = document.createElement("div");
  f.classList.add(`${t}__filter-grid`);
  for (const T of e ?? []) {
    const b = document.createElement("label");
    b.classList.add(`${t}__filter`);
    const E = document.createElement("span");
    E.classList.add(`${t}__filter-name`), E.textContent = (y = (g = T.name) == null ? void 0 : g.trim) != null && y.call(g) ? T.name.trim() : i, b.appendChild(E);
    const v = document.createElement("select");
    v.dataset.filterCategoryId = T.id, v.classList.add(`${t}__filter-select`);
    const S = document.createElement("option");
    S.value = "", S.textContent = r, v.appendChild(S);
    for (const I of T.values ?? []) {
      const C = document.createElement("option");
      C.value = I, C.textContent = I, v.appendChild(C);
    }
    b.appendChild(v), f.appendChild(b);
  }
  d.appendChild(f);
  const h = document.createElement("div");
  h.classList.add(`${t}__filter-actions`);
  const m = document.createElement("button");
  return m.type = "button", m.dataset.action = "clear-mapping-filters", m.classList.add(`${t}__button`, "secondary", "compact"), m.textContent = o, h.appendChild(m), d.appendChild(h), a.appendChild(d), a.hidden = !Array.isArray(e) || e.length === 0, {
    details: a,
    grid: f,
    meta: u,
    clearButton: m
  };
}
s(hL, "createCriteriaMappingFilterControls");
function gL(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.filterCategoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
s(gL, "readCriteriaMappingFilterSelections");
function pL(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(pL, "resetCriteriaMappingFilterSelections");
function yL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
  allLabel: o,
  activeLabel: a
}) {
  if (e instanceof HTMLElement) {
    if (!i) {
      e.textContent = o.replace("{count}", String(t));
      return;
    }
    e.textContent = a.replace("{active}", String(r)).replace("{visible}", String(n)).replace("{total}", String(t));
  }
}
s(yL, "updateCriteriaMappingFilterMeta");
function Fr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
s(Fr, "addClassNames");
function vp({
  fieldsetClasses: e,
  legendText: t,
  descriptionText: n,
  controlsClassName: i,
  buttonClassName: r,
  statusClassNames: o,
  setBaseButton: a = {},
  createButton: l = {}
}) {
  const c = document.createElement("fieldset");
  Fr(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = _f({
    classNames: r,
    ...a
  });
  f.appendChild(h);
  const m = _f({
    classNames: r,
    ...l
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return Fr(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
s(vp, "createCriteriaMappingPanelShell");
function Tp({
  selectId: e,
  regionClasses: t,
  switcherClassName: n,
  switcherLabelClassName: i,
  switcherControlsClassName: r,
  selectClassName: o,
  buttonClassName: a,
  menuClassName: l,
  menuToggleClassName: c,
  menuListClassName: u,
  menuItemClassName: d,
  emptyStateClasses: f,
  selectLabel: h,
  applyLabel: m,
  emptyStateText: g,
  moreActionsLabel: y,
  filterElement: T = null,
  selectAction: b = null,
  applyAction: E = null,
  menuAction: v = null,
  menuItems: S = []
}) {
  const I = document.createElement("div");
  Fr(I, t);
  const C = document.createElement("div");
  C.classList.add(n);
  const L = document.createElement("label");
  L.classList.add(i), L.htmlFor = e, L.textContent = h, C.appendChild(L), (T == null ? void 0 : T.nodeType) === 1 && C.appendChild(T);
  const O = document.createElement("div");
  O.classList.add(r), C.appendChild(O);
  const N = document.createElement("select");
  N.id = e, N.classList.add(o), b && (N.dataset.action = b), O.appendChild(N);
  const D = document.createElement("button");
  D.type = "button", E && (D.dataset.action = E), D.classList.add(a, "secondary"), D.textContent = m, O.appendChild(D);
  const { actionsMenu: F, actionsSummary: $, buttons: j } = bL({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: y,
    menuAction: v,
    menuItems: S
  });
  O.appendChild(F), I.appendChild(C);
  const R = document.createElement("p");
  return Fr(R, f), R.textContent = g, I.appendChild(R), {
    switcherRegion: I,
    switcher: C,
    switcherEmptyState: R,
    switcherControls: O,
    mappingSelect: N,
    applyButton: D,
    actionsMenu: F,
    actionsSummary: $,
    menuButtons: j
  };
}
s(Tp, "createCriteriaMappingSwitcherPanel");
function _f({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), Fr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
s(_f, "createPanelButton");
function bL({
  menuClassName: e,
  menuToggleClassName: t,
  menuListClassName: n,
  menuItemClassName: i,
  moreActionsLabel: r,
  menuAction: o,
  menuItems: a
}) {
  const l = document.createElement("details");
  l.classList.add(e), o && (l.dataset.action = o);
  const c = document.createElement("summary");
  c.classList.add(t), c.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>', c.setAttribute("aria-label", r), c.dataset.tooltip = r, l.appendChild(c);
  const u = document.createElement("div");
  u.classList.add(n), l.appendChild(u);
  const d = {};
  for (const f of a) {
    const h = document.createElement("button");
    h.type = "button", f.action && (h.dataset.action = f.action), h.classList.add(i), f.danger && h.classList.add("danger"), h.textContent = f.label, u.appendChild(h), f.key && (d[f.key] = h);
  }
  return { actionsMenu: l, actionsSummary: c, menuList: u, buttons: d };
}
s(bL, "createCriteriaMappingActionsMenu");
function vL({
  app: e,
  ambientLight: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: a,
    statusLine: l
  } = vp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = TL(i), d = EL(c, u.filterDetails);
  yp(r, {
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
  const f = SL(i);
  return r.appendChild(f.creationSection), {
    fieldset: r,
    ...d,
    makeDefaultButton: o,
    createButton: a,
    statusLine: l,
    ...u,
    ...f
  };
}
s(vL, "createAmbientLightCriteriaPanelElements");
function TL(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = hL(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: w("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: w("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: w("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
s(TL, "createAmbientLightCriteriaFilterControls");
function EL(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: a,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = Tp({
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
    applyMappingButton: a,
    actionsMenu: l,
    actionsSummary: c,
    updateMappingButton: u.update,
    editCriteriaButton: u.editCriteria,
    removeMappingButton: u.remove
  };
}
s(EL, "createAmbientLightCriteriaSwitcherPanel");
function SL(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = bp(e, {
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
s(SL, "createAmbientLightCriteriaCreationSection");
async function Ep({ title: e, content: t, defaultYes: n = !1 }) {
  var o, a, l;
  const i = (l = (a = (o = globalThis.foundry) == null ? void 0 : o.applications) == null ? void 0 : a.api) == null ? void 0 : l.DialogV2;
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
    yes: /* @__PURE__ */ s(() => !0, "yes"),
    no: /* @__PURE__ */ s(() => !1, "no"),
    defaultYes: n
  });
}
s(Ep, "confirmDialog");
function Sp(e, t, n, i, {
  baseSelectValue: r = Ho,
  categoryOrder: o = [],
  mappings: a = null,
  placeholderLabel: l = "Select a mapping",
  baseLabel: c = "Base State",
  unnamedMappingLabel: u = "Unnamed Mapping",
  unnamedCategoryLabel: d = "Unnamed Category",
  preservePreviousSelection: f = !1,
  isStaleMapping: h = null,
  stalePrefix: m = "⚠ "
} = {}) {
  if (!(e instanceof HTMLSelectElement)) return;
  const g = typeof i == "string" ? i : "", y = !!(t != null && t.base), T = Array.isArray(a) ? a.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], b = e.value;
  e.innerHTML = "";
  const E = document.createElement("option");
  E.value = "", E.textContent = l, E.disabled = y, e.appendChild(E);
  const v = document.createElement("option");
  v.value = r, v.textContent = c, v.disabled = !y, e.appendChild(v), T.slice().sort((L, O) => {
    var F, $;
    const N = El(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), D = El(O, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return N.localeCompare(D, (($ = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : $.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((L) => {
    if (!(L != null && L.id)) return;
    const O = document.createElement("option");
    O.value = L.id;
    const N = El(L, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(L) ? (O.textContent = `${m}${N}`, O.style.fontStyle = "italic", O.dataset.stale = "true") : O.textContent = N, e.appendChild(O);
  });
  const S = new Set(
    Array.from(e.options).filter((L) => !L.disabled).map((L) => L.value)
  ), I = y && b === "" ? "" : b, C = g || (f && S.has(I) ? I : "");
  C && S.has(C) ? e.value = C : y ? e.value = r : e.value = "";
}
s(Sp, "populateCriteriaMappingSelector");
function El(e, t, n, i) {
  return lp(e, t, n, i);
}
s(El, "formatMappingLabel");
function Cp({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a,
  baseSelectValue: l = Ho,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = Yw(a, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
s(Cp, "syncCriteriaMappingSwitcherControls");
function wp({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
s(wp, "syncCriteriaMappingActiveVisibility");
const Lp = yr;
async function CL() {
  return Ep({
    title: w("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
s(CL, "confirmAmbientLightCriteriaConflict");
async function wL() {
  return Ep({
    title: w("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
s(wL, "confirmAmbientLightCriteriaMappingRemoval");
function Cc(e, t) {
  pp(e, t, {
    baseReadyLabel: w("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: w(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: w("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
s(Cc, "updateAmbientLightCriteriaStatusLine");
function LL(e, { state: t, hasCategories: n }) {
  mL(e, {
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
s(LL, "updateAmbientLightCriteriaCreateButtonState");
function IL({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: a
}) {
  Cp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: Lp,
    allowBaseUpdateWithoutBase: !0
  });
}
s(IL, "syncAmbientLightCriteriaMappingSwitcherState");
function kL(e) {
  return sp(e, {
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(kL, "buildAmbientLightCriteriaCategoryNameLookup");
function OL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  yL(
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
s(OL, "updateAmbientLightCriteriaMappingFilterMeta");
function AL(e, t, n, i, r = {}) {
  Sp(e, t, n, i, {
    baseSelectValue: Lp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: w("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ s((o) => cp(o, n), "isStaleMapping")
  });
}
s(AL, "populateAmbientLightCriteriaMappingSelector");
function wc(e, t, n = []) {
  return lp(e, t, n, {
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(wc, "formatAmbientLightCriteriaMappingOptionLabel");
function Lc({ switcher: e, emptyState: t, state: n }) {
  wp({ switcher: e, emptyState: t, state: n });
}
s(Lc, "syncAmbientLightCriteriaActiveMappingVisibility");
const Sl = yr;
function ML({
  app: e,
  form: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: a,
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
    applyMappingButton: T,
    creationSection: b
  } = r, E = /* @__PURE__ */ s(async () => {
    var C, L, O, N, D, F, $, j, R, V, G, q, B, le, Z;
    const v = y.value ?? "";
    if (!v) {
      (L = (C = ui.notifications) == null ? void 0 : C.warn) == null || L.call(
        C,
        w(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      ), f(l.selectedMapping);
      return;
    }
    if (v === Sl) {
      const ce = c();
      if (!(ce != null && ce.base)) {
        (N = (O = ui.notifications) == null ? void 0 : O.warn) == null || N.call(
          O,
          w(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      Na({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ma(e, t, ce.base), await Af(n, ce.base), i.selectMapping(Sl), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Mf(t, {
        mappingId: Sl,
        color: (($ = (F = (D = c()) == null ? void 0 : D.base) == null ? void 0 : F.config) == null ? void 0 : $.color) ?? null
      }), (R = (j = ui.notifications) == null ? void 0 : j.info) == null || R.call(
        j,
        w(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), h();
      return;
    }
    i.selectMapping(v);
    const S = i.getSelectedMapping();
    if (!S) {
      (G = (V = ui.notifications) == null ? void 0 : V.warn) == null || G.call(
        V,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), l.selectedMapping = "", f(l.selectedMapping);
      return;
    }
    Na({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ma(e, t, S.config), await Af(n, S.config), i.selectMapping(S.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Mf(t, {
      mappingId: S.id,
      color: ((B = (q = S.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const I = wc(
      S,
      o,
      a
    );
    (Z = (le = ui.notifications) == null ? void 0 : le.info) == null || Z.call(
      le,
      w(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", I)
    ), h();
  }, "applySelectedMapping");
  T.addEventListener("click", () => {
    E();
  }), y.addEventListener("keydown", (v) => {
    v.key === "Enter" && (v.preventDefault(), E());
  });
}
s(ML, "bindAmbientLightCriteriaApplyActions");
const Df = yr, NL = P("light-criteria.editor-actions");
function xL({
  app: e,
  form: t,
  persistedLight: n,
  controller: i,
  elements: r,
  categoriesWithValues: o,
  managerDialogs: a,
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
    statusLine: T,
    editCriteriaButton: b,
    removeMappingButton: E,
    creationSection: v,
    categoryList: S,
    saveMappingButton: I,
    cancelMappingButton: C
  } = r;
  y.addEventListener("click", () => {
    var O, N, D, F;
    const L = c();
    if (!(L != null && L.base)) {
      (N = (O = ui.notifications) == null ? void 0 : O.warn) == null || N.call(
        O,
        w(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (o.length === 0) {
      (F = (D = ui.notifications) == null ? void 0 : D.warn) == null || F.call(
        D,
        w(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }
    i.beginCreate(), u(), xf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: v,
      categoryList: S,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "create",
      mapping: null,
      preloadConfig: c().base
    });
  }), b.addEventListener("click", () => {
    var N, D, F, $;
    const L = l.selectedMapping;
    if (!L || L === Df) {
      (D = (N = ui.notifications) == null ? void 0 : N.warn) == null || D.call(
        N,
        w(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    i.selectMapping(L);
    const O = i.beginEdit(L);
    if (!O) {
      ($ = (F = ui.notifications) == null ? void 0 : F.warn) == null || $.call(
        F,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), fL({ app: e, fieldset: h, registry: a }), xf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: v,
      categoryList: S,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: O,
      preloadConfig: O.config
    });
  }), I.addEventListener("click", async () => {
    var O, N, D, F, $, j, R, V, G, q;
    const L = dp(S);
    if (!L) {
      (N = (O = ui.notifications) == null ? void 0 : O.warn) == null || N.call(
        O,
        w(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    I.disabled = !0;
    try {
      const B = Aa(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ce = i.findConflictForCategories(L);
        let ie = !1;
        if (ce && (ie = await CL(), !ie)) {
          I.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: L,
          config: B,
          replaceExisting: ie
        }), u(), _("LightCriteria | Mapping criteria retargeted", {
          mappingId: Z,
          categories: L,
          replaced: ie,
          configColor: ((D = B == null ? void 0 : B.config) == null ? void 0 : D.color) ?? null
        }), ($ = (F = ui.notifications) == null ? void 0 : F.info) == null || $.call(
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
        }), u(), _("LightCriteria | Mapping saved from editor", {
          categories: L,
          configColor: ((j = B == null ? void 0 : B.config) == null ? void 0 : j.color) ?? null
        }), (V = (R = ui.notifications) == null ? void 0 : R.info) == null || V.call(
          R,
          w(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const le = c();
      Cc(T, le), Lc({
        switcher: m,
        emptyState: g,
        state: le
      }), d(l.selectedMapping), Na({ fieldset: h, creationSection: v, createButton: y, stateEntry: l }), f();
    } catch (B) {
      NL.error("Failed to persist light criteria mapping.", B, {
        lightId: (n == null ? void 0 : n.id) ?? (n == null ? void 0 : n._id) ?? null
      }), (q = (G = ui.notifications) == null ? void 0 : G.error) == null || q.call(
        G,
        w(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      I.disabled = !1;
    }
  }), C.addEventListener("click", () => {
    l != null && l.restoreConfig && Ma(e, t, l.restoreConfig), Na({ fieldset: h, creationSection: v, createButton: y, stateEntry: l });
  }), E.addEventListener("click", async () => {
    var D, F;
    const L = l.selectedMapping;
    if (!L || L === Df || !await wL()) return;
    i.selectMapping(L), await i.removeSelected(), u();
    const N = c();
    Cc(T, N), Lc({
      switcher: m,
      emptyState: g,
      state: N
    }), d(l.selectedMapping), f(), (F = (D = ui.notifications) == null ? void 0 : D.info) == null || F.call(
      D,
      w("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
s(xL, "bindAmbientLightCriteriaEditorActions");
const Pf = yr, Ff = P("light-criteria.update-actions");
function _L({
  app: e,
  persistedLight: t,
  lightDocument: n,
  controller: i,
  elements: r,
  categoryNameLookup: o,
  categoryOrder: a,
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
  } = r, T = /* @__PURE__ */ s(async () => {
    var E, v, S, I, C, L, O, N, D, F, $, j, R, V, G, q, B, le;
    const b = l.selectedMapping;
    if (!b) {
      (v = (E = ui.notifications) == null ? void 0 : E.warn) == null || v.call(
        E,
        w(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }
    y.disabled = !0;
    try {
      const Z = Aa(e, t);
      if (b === Pf)
        await i.updateSelected(Z), u(), _("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((S = Z == null ? void 0 : Z.config) == null ? void 0 : S.color) ?? null
        }), (C = (I = ui.notifications) == null ? void 0 : I.info) == null || C.call(
          I,
          w(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = Pf;
      else {
        i.selectMapping(b);
        const ce = i.getSelectedMapping();
        if (!ce) {
          (O = (L = ui.notifications) == null ? void 0 : L.warn) == null || O.call(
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
        _("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((N = Z == null ? void 0 : Z.config) != null && N.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((D = ie.mappings.find((K) => (K == null ? void 0 : K.id) === b)) == null ? void 0 : D.config) ?? null : null
        });
        const ue = Sn(ie, b), Ae = wc(ue || ce, o, a);
        _("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: ce.categories,
          updatedColor: ((F = Z == null ? void 0 : Z.config) == null ? void 0 : F.color) ?? null,
          storedColor: ((j = ($ = ue == null ? void 0 : ue.config) == null ? void 0 : $.config) == null ? void 0 : j.color) ?? ((V = (R = ce.config) == null ? void 0 : R.config) == null ? void 0 : V.color) ?? null
        }), (q = (G = ui.notifications) == null ? void 0 : G.info) == null || q.call(
          G,
          w(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", Ae)
        ), l.selectedMapping = b;
      }
      d(), f(l.selectedMapping), h();
    } catch (Z) {
      Ff.error("Failed to update light criteria mapping.", Z, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (le = (B = ui.notifications) == null ? void 0 : B.error) == null || le.call(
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
    T();
  }), g.addEventListener("click", async () => {
    var b, E, v, S, I;
    g.disabled = !0;
    try {
      const C = Aa(e, t);
      await i.setBase(C), u(), _("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = C == null ? void 0 : C.config) == null ? void 0 : b.color) ?? null
      }), (v = (E = ui.notifications) == null ? void 0 : E.info) == null || v.call(
        E,
        w(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (C) {
      Ff.error("Failed to store base light criteria state.", C, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (I = (S = ui.notifications) == null ? void 0 : S.error) == null || I.call(
        S,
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
s(_L, "bindAmbientLightCriteriaUpdateActions");
function DL({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  controller: r,
  elements: o,
  categoriesWithValues: a,
  categoryNameLookup: l,
  categoryOrder: c,
  managerDialogs: u,
  session: d
}) {
  const { stateEntry: f } = d;
  let h = d.getCurrentState();
  const m = /* @__PURE__ */ s(() => {
    d.syncControllerSnapshot(), h = d.getCurrentState();
  }, "syncControllerSnapshot"), g = /* @__PURE__ */ s(() => {
    d.syncStatusAndControls(), h = d.getCurrentState();
  }, "syncStatusAndControls"), y = /* @__PURE__ */ s((...E) => {
    d.refreshMappingSelector(...E), h = d.getCurrentState();
  }, "refreshMappingSelector"), T = /* @__PURE__ */ s(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ s(() => h, "getCurrentState");
  ML({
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
    closeActionsMenu: T
  }), _L({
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
    closeActionsMenu: T,
    syncSwitcher: d.syncSwitcher
  }), y(f.selectedMapping), xL({
    app: e,
    form: t,
    persistedLight: n,
    controller: r,
    elements: o,
    categoriesWithValues: a,
    managerDialogs: u,
    stateEntry: f,
    getCurrentState: b,
    syncControllerSnapshot: m,
    refreshMappingSelector: y,
    closeActionsMenu: T
  });
}
s(DL, "bindAmbientLightCriteriaPanelCommandActions");
function PL({
  app: e,
  controller: t,
  elements: n,
  categoriesWithValues: i,
  categoryNameLookup: r,
  categoryOrder: o
}) {
  const {
    switcher: a,
    switcherEmptyState: l,
    createButton: c,
    statusLine: u,
    filterDetails: d,
    filterGrid: f,
    filterMeta: h,
    clearFiltersButton: m,
    mappingSelect: g,
    applyMappingButton: y,
    actionsMenu: T,
    actionsSummary: b,
    updateMappingButton: E,
    editCriteriaButton: v,
    removeMappingButton: S
  } = n;
  let { state: I } = t.snapshot();
  const C = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, L = /* @__PURE__ */ s(() => I, "getCurrentState"), O = /* @__PURE__ */ s(() => {
    T.open = !1;
  }, "closeActionsMenu"), N = /* @__PURE__ */ s(() => {
    const R = t.snapshot();
    I = R.state, C.selectedMapping = R.selectedMappingId, C.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), D = /* @__PURE__ */ s(() => {
    Cc(u, I), Lc({
      switcher: a,
      emptyState: l,
      state: I
    }), LL(c, {
      state: I,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ s(() => {
    IL({
      mappingSelect: g,
      applyMappingButton: y,
      updateMappingButton: E,
      editCriteriaButton: v,
      removeMappingButton: S,
      actionsMenu: T,
      state: I
    });
  }, "syncSwitcher"), $ = /* @__PURE__ */ s((R = C.selectedMapping) => {
    const V = gL(f), G = Array.isArray(I == null ? void 0 : I.mappings) ? I.mappings : [], q = zw(G, V, r), B = Object.keys(V).length;
    C.mappingFilters = V, m.disabled = B === 0, OL(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), AL(
      g,
      I,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), C.selectedMapping = g.value ?? "", t.selectMapping(C.selectedMapping), F(), T.classList.contains("is-disabled") && O();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ s(() => {
    b.addEventListener("click", (R) => {
      T.classList.contains("is-disabled") && (R.preventDefault(), O());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const V = C.selectedMapping;
        $(V), C.selectedMapping !== V && t.persistSelectedMapping().then(() => {
          N();
        });
      });
    }), m.addEventListener("click", () => {
      pL(f);
      const R = C.selectedMapping;
      $(R), d.open = !1, C.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        N();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: C.selectedMapping } = t.selectMapping(g.value ?? "")), F(), t.persistSelectedMapping().then(() => {
        N();
      });
    });
  }, "bindSelectionEvents");
  return D(), {
    stateEntry: C,
    getCurrentState: L,
    closeActionsMenu: O,
    syncControllerSnapshot: N,
    syncStatusAndControls: D,
    syncSwitcher: F,
    refreshMappingSelector: $,
    bindSelectionEvents: j
  };
}
s(PL, "createAmbientLightCriteriaPanelSession");
function FL({
  app: e,
  form: t,
  persistedLight: n,
  lightDocument: i,
  ambientLight: r,
  scene: o,
  controller: a,
  elements: l,
  categoriesWithValues: c,
  categoryNameLookup: u,
  categoryOrder: d,
  managerDialogs: f
}) {
  const h = PL({
    app: e,
    controller: a,
    elements: l,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d
  }), m = h.getCurrentState();
  _("LightCriteria | Controls injected", {
    sceneId: (o == null ? void 0 : o.id) ?? null,
    lightId: (r == null ? void 0 : r.id) ?? null,
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    categories: c.length
  }), h.bindSelectionEvents(), DL({
    app: e,
    form: t,
    persistedLight: n,
    lightDocument: i,
    controller: a,
    elements: l,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: f,
    session: h
  });
}
s(FL, "bindAmbientLightCriteriaPanelActions");
const $f = /* @__PURE__ */ new WeakMap(), $L = yr, Ip = P("light-criteria.controls");
function RL() {
  Hooks.on("renderAmbientLightConfig", HL), _("LightCriteria | AmbientLightConfig controls registered");
}
s(RL, "registerAmbientLightCriteriaControls");
function HL(e, t) {
  var n;
  fr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = ge(t);
    if (!i) return;
    if (!Do()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    BL(e, i);
  } catch (i) {
    Ip.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    mr();
  }
}
s(HL, "handleAmbientLightConfigRender");
function BL(e, t) {
  var Ae;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Ae = t == null ? void 0 : t.closest) == null ? void 0 : Ae.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = qL(e);
  if (!r) return;
  const o = UL(r);
  _("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const a = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = a ? zh(a) : [], c = l.filter(
    (K) => Array.isArray(K == null ? void 0 : K.values) && K.values.length > 0
  ), u = kL(l), d = l.map((K) => typeof (K == null ? void 0 : K.id) == "string" ? K.id : null).filter((K) => !!K), f = o ?? r, h = a ? Oe(a) : [];
  let m = kg(f);
  const g = $S(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, Og(f, g).catch((K) => {
    Ip.warn("Failed to persist migrated light criteria keys.", { error: K });
  })), _("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((K) => {
      var Er, Kd;
      return {
        id: K.id,
        key: K.key,
        hasColor: !!((Kd = (Er = K.config) == null ? void 0 : Er.config) != null && Kd.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((K) => K.remove());
  const {
    fieldset: T,
    switcherRegion: b,
    switcher: E,
    switcherEmptyState: v,
    makeDefaultButton: S,
    createButton: I,
    statusLine: C,
    filterDetails: L,
    filterGrid: O,
    filterMeta: N,
    clearFiltersButton: D,
    mappingSelect: F,
    applyMappingButton: $,
    actionsMenu: j,
    actionsSummary: R,
    updateMappingButton: V,
    editCriteriaButton: G,
    removeMappingButton: q,
    creationSection: B,
    categoryList: le,
    saveMappingButton: Z,
    cancelMappingButton: ce
  } = vL({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), T.hidden = !0, dL({
    app: e,
    fieldset: T,
    homeContainer: i,
    registry: $f
  }), requestAnimationFrame(() => {
    var K;
    (K = e.setPosition) == null || K.call(e, { height: "auto" });
  });
  const ie = o ?? r, ue = Jw({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: $L
  });
  FL({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: a,
    controller: ue,
    elements: {
      fieldset: T,
      switcher: E,
      switcherEmptyState: v,
      makeDefaultButton: S,
      createButton: I,
      statusLine: C,
      filterDetails: L,
      filterGrid: O,
      filterMeta: N,
      clearFiltersButton: D,
      mappingSelect: F,
      applyMappingButton: $,
      actionsMenu: j,
      actionsSummary: R,
      updateMappingButton: V,
      editCriteriaButton: G,
      removeMappingButton: q,
      creationSection: B,
      categoryList: le,
      saveMappingButton: Z,
      cancelMappingButton: ce
    },
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: $f
  });
}
s(BL, "enhanceAmbientLightConfig");
function qL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(qL, "getAmbientLightDocument");
function UL(e) {
  return ap(e, "lights");
}
s(UL, "getPersistedAmbientLightDocument");
const jL = P("light-criteria"), VL = me("light-criteria", { logger: jL });
function WL() {
  return VL.run(() => {
    RL();
  });
}
s(WL, "registerLightCriteriaHooks");
WL();
const Qs = "__eidolon_default__";
function GL({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = Qs
}) {
  let i = t, r = Sc(i, { baseSelectValue: n }), o = null;
  const a = /* @__PURE__ */ s(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot");
  return {
    snapshot: a,
    selectMapping: /* @__PURE__ */ s((b) => (r = b ?? "", a()), "selectMapping"),
    beginCreate: /* @__PURE__ */ s(() => (o = null, a()), "beginCreate"),
    beginEdit: /* @__PURE__ */ s((b = r) => {
      if (!b || b === n) return null;
      const E = Sn(i, b);
      return E ? (o = E.id, r = E.id, E) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"),
    setBase: /* @__PURE__ */ s(async (b) => (i = await Sf(e, b), r = n, o = null, a()), "setBase"),
    saveMapping: /* @__PURE__ */ s(async ({ categories: b, config: E }) => (i = o ? await RS(e, o, b, E) : await Cf(e, b, E), r = o || (Oa(i, b) ?? ""), o = null, a()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ s(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = Sn(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ s(async () => {
      const b = await up({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: BS,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (b) => {
      if (r === n)
        i = await Sf(e, b);
      else if (r) {
        const E = Sn(i, r);
        if (!E) return a();
        i = await Cf(e, E.categories, b, {
          label: E.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await HS(e, r), r = Sc(i, { baseSelectValue: n }), o = null), a()), "removeSelected")
  };
}
s(GL, "createWallCriteriaPanelController");
function Cl(e, t) {
  var r;
  const n = Fh(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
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
s(Cl, "captureWallFormConfig");
function zL(e, t) {
  const n = kp(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && YL(o, r);
  }
}
s(zL, "applyWallConfigToForm");
function YL(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(YL, "applyValueToControl");
function kp(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? kp(r, o, n) : n[o] = r;
  }
  return n;
}
s(kp, "flattenObject");
const Op = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function KL({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  mp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: w("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: Op
  });
}
s(KL, "ensureWallCriteriaManagerHeaderButton");
function JL({ app: e, fieldset: t, registry: n }) {
  Wu({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: Op
  });
}
s(JL, "openWallCriteriaManagerDialog");
const Ap = Qs;
function XL({
  app: e,
  activeWall: t,
  categoriesRaw: n,
  categoriesWithValues: i
}) {
  const {
    fieldset: r,
    makeDefaultButton: o,
    createButton: a,
    statusLine: l
  } = vp({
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
  } = Tp({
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
  }), T = y.update, b = y.editCriteria, E = y.remove, {
    section: v,
    categoryList: S,
    saveButton: I,
    cancelButton: C
  } = bp(i, {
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
  return yp(r, {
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
  }), r.appendChild(v), {
    fieldset: r,
    switcherRegion: u,
    setBaseButton: o,
    createButton: a,
    statusLine: l,
    switcher: d,
    switcherEmptyState: f,
    mappingSelect: h,
    applyButton: m,
    actionsMenu: g,
    updateButton: T,
    editCriteriaButton: b,
    removeButton: E,
    creationSection: v,
    categoryList: S,
    saveMappingButton: I,
    cancelMappingButton: C
  };
}
s(XL, "createWallCriteriaPanelElements");
function QL(e, t) {
  pp(e, t, {
    baseReadyLabel: w("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: w("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ s((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
s(QL, "updateWallCriteriaStatus");
function ZL(e) {
  return sp(e, {
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(ZL, "buildWallCriteriaCategoryNameLookup");
function eI(e, t, n, i, r = {}) {
  Sp(e, t, n, i, {
    baseSelectValue: Ap,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: w("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: w("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(eI, "populateWallCriteriaMappingSelector");
function Rf({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a
}) {
  Cp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: Ap
  });
}
s(Rf, "syncWallCriteriaMappingSwitcherState");
function tI({ switcher: e, emptyState: t, state: n }) {
  wp({ switcher: e, emptyState: t, state: n });
}
s(tI, "syncWallCriteriaActiveMappingVisibility");
function Hf({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), fp(n, i.categories)) : (e.beginCreate(), Vu(n)), t.hidden = !1;
}
s(Hf, "openWallCriteriaMappingEditor");
function wl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), Vu(n);
}
s(wl, "hideWallCriteriaMappingEditor");
const Bf = Qs;
function nI({
  app: e,
  form: t,
  activeWall: n,
  fieldset: i,
  controller: r,
  elements: o,
  categoryNameLookup: a,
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
    actionsMenu: T,
    updateButton: b,
    editCriteriaButton: E,
    removeButton: v,
    creationSection: S,
    categoryList: I,
    saveMappingButton: C,
    cancelMappingButton: L
  } = o;
  let { state: O, selectedMappingId: N } = r.snapshot();
  const D = /* @__PURE__ */ s(() => {
    ({ state: O, selectedMappingId: N } = r.snapshot()), eI(g, O, a, N, { categoryOrder: l }), N = g.value, r.selectMapping(N), QL(f, O), tI({ switcher: h, emptyState: m, state: O }), Rf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: E,
      removeButton: v,
      actionsMenu: T,
      state: O
    }), S.hidden || wl({ controller: r, creationSection: S, categoryList: I });
  }, "refresh");
  u.addEventListener("click", async () => {
    const $ = Cl(t, n);
    await r.setBase($), D();
  }), d.addEventListener("click", () => {
    Hf({ controller: r, creationSection: S, categoryList: I });
  }), L.addEventListener("click", () => {
    wl({ controller: r, creationSection: S, categoryList: I });
  }), C.addEventListener("click", async () => {
    var $, j;
    try {
      const R = dp(I), V = Cl(t, n);
      await r.saveMapping({ categories: R, config: V }), wl({ controller: r, creationSection: S, categoryList: I }), D();
    } catch (R) {
      (j = ($ = ui.notifications) == null ? void 0 : $.error) == null || j.call($, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: N } = r.selectMapping(g.value)), Rf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: E,
      removeButton: v,
      actionsMenu: T,
      state: O
    });
  }), y.addEventListener("click", async () => {
    if (!N) return;
    const $ = r.getSelectedConfig();
    $ && (zL(t, $), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var $, j;
    try {
      const R = Cl(t, n);
      await r.updateSelected(R), D();
    } catch (R) {
      (j = ($ = ui.notifications) == null ? void 0 : $.error) == null || j.call($, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), E.addEventListener("click", () => {
    if (!N || N === Bf) return;
    const $ = r.beginEdit(N);
    $ && (JL({ app: e, fieldset: i, registry: c }), Hf({ controller: r, creationSection: S, categoryList: I, mapping: $ }));
  }), v.addEventListener("click", async () => {
    !N || N === Bf || (await r.removeSelected(), D());
  }), D(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
s(nI, "bindWallCriteriaPanelActions");
const iI = "eidolon-wall-criteria", rI = "eidolon-wall-criteria-main-switcher", oI = Qs, qf = /* @__PURE__ */ new WeakMap(), Mp = P("wall-criteria.controls");
function aI() {
  Hooks.on("renderWallConfig", sI);
}
s(aI, "registerWallCriteriaControls");
function sI(e, t) {
  const n = ge(t);
  if (n && (n.querySelectorAll(`.${iI}, .${rI}`).forEach((i) => i.remove()), !!Do()))
    try {
      lI(e, n);
    } catch (i) {
      Mp.error("Failed to enhance WallConfig UI.", i);
    }
}
s(sI, "handleWallConfigRender");
function lI(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = cI(e);
  if (!i) return;
  const o = uI(i) ?? i, a = (o == null ? void 0 : o.parent) ?? null, l = a ? zh(a) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = ZL(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = a ? Oe(a) : [];
  let h = Ng(o);
  const m = US(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, xg(o, m).catch((B) => {
    Mp.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: y,
    setBaseButton: T,
    createButton: b,
    statusLine: E,
    switcher: v,
    switcherEmptyState: S,
    mappingSelect: I,
    applyButton: C,
    actionsMenu: L,
    updateButton: O,
    editCriteriaButton: N,
    removeButton: D,
    creationSection: F,
    categoryList: $,
    saveMappingButton: j,
    cancelMappingButton: R
  } = XL({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), V = dI(t);
  if (!V) return;
  V.appendChild(y), g.hidden = !0, KL({ app: e, fieldset: g, homeContainer: V, registry: qf });
  const G = GL({
    wallDocument: o,
    initialState: h,
    baseSelectValue: oI
  });
  nI({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: T,
      createButton: b,
      statusLine: E,
      switcher: v,
      switcherEmptyState: S,
      mappingSelect: I,
      applyButton: C,
      actionsMenu: L,
      updateButton: O,
      editCriteriaButton: N,
      removeButton: D,
      creationSection: F,
      categoryList: $,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: qf
  });
}
s(lI, "enhanceWallConfig");
function cI(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
s(cI, "getWallDocument");
function uI(e) {
  return ap(e, "walls");
}
s(uI, "getPersistedWallDocument");
function dI(e) {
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
s(dI, "findMountPoint$1");
const fI = P("wall-criteria"), mI = me("wall-criteria", { logger: fI });
function hI() {
  return mI.run(() => {
    aI();
  });
}
s(hI, "registerWallCriteriaHooks");
hI();
const Ic = /* @__PURE__ */ new Map();
let kc = !1;
const xa = P("socket");
function zu(e, t) {
  Ic.has(e) && xa.warn("Socket handler already registered; overwriting.", { type: e }), Ic.set(e, t);
}
s(zu, "registerSocketHandler");
function Oc(e, t) {
  if (!kc) {
    xa.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${x}`, { type: e, payload: t });
}
s(Oc, "emitSocket");
function gI() {
  kc || (game.socket.on(`module.${x}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Ic.get(t);
    i ? i(n) : xa.warn("No socket handler for message type.", { type: t });
  }), kc = !0, xa.info("Socket initialized.", { channel: `module.${x}` }));
}
s(gI, "initializeSocket");
const Np = "tween", xp = "tween-sequence", Ac = "tween-sequence-cancel", ae = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), On = Object.freeze({
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  FAILED: "failed"
}), lt = Object.freeze({
  BEFORE_ALL: "beforeAll",
  BEFORE_STEP: "before",
  ENTRY: "entry",
  AFTER_STEP: "after",
  RUNTIME: "runtime",
  VALIDATION: "validation",
  AWAIT: "await",
  EMIT: "emit",
  PARALLEL: "parallel"
}), _a = /* @__PURE__ */ new Map(), pI = P("tween.registry");
function gt({ type: e, execute: t, validate: n }) {
  _a.has(e) && pI.warn("Tween type already registered; overwriting.", { type: e }), _a.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
s(gt, "registerTweenType");
function br(e) {
  return _a.get(e);
}
s(br, "getTweenType");
function yI(e, t = {}) {
  const n = br(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
s(yI, "validateTweenEntry");
function Mc() {
  return [..._a.keys()];
}
s(Mc, "listTweenTypes");
const Fi = {
  easeInQuad: /* @__PURE__ */ s((e) => e * e, "easeInQuad"),
  easeOutQuad: /* @__PURE__ */ s((e) => e * (2 - e), "easeOutQuad"),
  easeInOutQuad: /* @__PURE__ */ s((e) => e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e, "easeInOutQuad"),
  easeInCubic: /* @__PURE__ */ s((e) => e * e * e, "easeInCubic"),
  easeOutCubic: /* @__PURE__ */ s((e) => {
    const t = e - 1;
    return t * t * t + 1;
  }, "easeOutCubic"),
  easeInOutCubic: /* @__PURE__ */ s((e) => e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1, "easeInOutCubic"),
  easeOutBounce: /* @__PURE__ */ s((e) => {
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
  easeInBounce: /* @__PURE__ */ s((e) => 1 - Fi.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ s((e) => e < 0.5 ? (1 - Fi.easeOutBounce(1 - 2 * e)) / 2 : (1 + Fi.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function Re(e) {
  if (e && Fi[e])
    return Fi[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
s(Re, "resolveEasing");
function Yu() {
  return ["linear", "easeInOutCosine", ...Object.keys(Fi)];
}
s(Yu, "listEasingNames");
function Da(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
s(Da, "srgbToLinear");
function $i(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
s($i, "linearToSrgb");
function Uf(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, a = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * a + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * a - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * a + 0.7827717662 * l - 0.808675766 * c
  ];
}
s(Uf, "linearRgbToOklab");
function bI(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
s(bI, "oklabToLinearRgb");
function Pa(e) {
  return [e.r, e.g, e.b];
}
s(Pa, "colorToRgb");
function _p(e, t, n) {
  const i = /* @__PURE__ */ s((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ s((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
s(_p, "rgbToHex");
function vI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, a] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = a + (u - a) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
s(vI, "interpolateHsl");
function TI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Pa(e).map(Da), [a, l, c] = Pa(t).map(Da), u = $i(i + (a - i) * n), d = $i(r + (l - r) * n), f = $i(o + (c - o) * n);
  return _p(u, d, f);
}
s(TI, "interpolateRgb");
function EI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Pa(e).map(Da), [a, l, c] = Pa(t).map(Da), [u, d, f] = Uf(i, r, o), [h, m, g] = Uf(a, l, c), y = 0.02, T = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let E, v, S;
  if (T < y || b < y)
    E = u + (h - u) * n, v = d + (m - d) * n, S = f + (g - f) * n;
  else {
    const O = Math.atan2(f, d);
    let D = Math.atan2(g, m) - O;
    D > Math.PI && (D -= 2 * Math.PI), D < -Math.PI && (D += 2 * Math.PI), E = u + (h - u) * n;
    const F = T + (b - T) * n, $ = O + D * n;
    v = F * Math.cos($), S = F * Math.sin($);
  }
  const [I, C, L] = bI(E, v, S);
  return _p($i(I), $i(C), $i(L));
}
s(EI, "interpolateOklch");
const Nc = {
  hsl: vI,
  rgb: TI,
  oklch: EI
};
function Ku(e = "hsl") {
  return Nc[e] ?? Nc.hsl;
}
s(Ku, "getInterpolator");
function ir() {
  return Object.keys(Nc);
}
s(ir, "listInterpolationModes");
const jf = P("tween.executor.light-color");
function SI(e) {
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
s(SI, "validate$7");
async function CI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: a, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return jf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = Re(d), y = o != null, T = a != null, b = y ? Ku(l) : null, E = y ? i.fromString(o) : null;
  if (y && !E.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function v(I) {
    var V, G;
    if (m != null && m.aborted) return !1;
    const C = await fromUuid(I);
    if (!C) return !1;
    const L = C.object;
    if (!L) return !1;
    let O;
    if (y) {
      const q = (V = C.config) == null ? void 0 : V.color;
      q != null && q.valid || jf.warn("Source color invalid; using white.", { id: I }), O = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const N = T ? ((G = C._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, D = { t: 0 }, F = `ambient-hue-tween:${I}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const $ = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ s((q) => {
      const B = {};
      y && (B.color = b(O, E, q)), T && (B.alpha = N + (a - N) * q), C.updateSource({ config: B }), L.initializeLightSource();
    }, "applyFrame");
    $ > 0 && (D.t = $ / u, j(D.t));
    const R = await n.animate(
      [{ parent: D, attribute: "t", to: 1 }],
      {
        name: F,
        duration: u,
        easing: g,
        time: $,
        ontick: /* @__PURE__ */ s(() => j(D.t), "ontick")
      }
    );
    if (R !== !1) {
      if (m != null && m.aborted) return !1;
      const q = {};
      y && (q.color = E.toHTML()), T && (q.alpha = a), C.updateSource({ config: q }), L.initializeLightSource();
    }
    if (f && R !== !1 && C.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      y && (q.color = O.toHTML(), B["config.color"] = E.toHTML()), T && (q.alpha = N, B["config.alpha"] = a), C.updateSource({ config: q }), await C.update(B);
    }
    return R !== !1;
  }
  return s(v, "animateOne"), (await Promise.all(c.map(v))).every(Boolean);
}
s(CI, "execute$7");
function wI() {
  gt({ type: "light-color", execute: CI, validate: SI });
}
s(wI, "registerLightColorTween");
const LI = P("tween.executor.light-state"), Zt = /* @__PURE__ */ new WeakMap();
function II(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
s(II, "validate$6");
async function kI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return LI.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: a = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = Re(l);
  async function h(g) {
    var C, L, O, N;
    if (d != null && d.aborted) return !1;
    const y = await fromUuid(g);
    if (!y) return !1;
    const T = y.object;
    if (!T) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const E = Zt.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((C = y._source.config) == null ? void 0 : C.alpha) ?? 0.5
    };
    if (Zt.set(y, E), _(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(E)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(L = y._source.config) == null ? void 0 : L.alpha}`), r && !E.hidden || !r && E.hidden)
      return Zt.delete(y), !0;
    const v = E.alpha, S = typeof u == "number" ? Math.max(0, Math.min(a, Date.now() - u)) : 0, I = /* @__PURE__ */ s((D) => {
      y.updateSource({ config: { alpha: D } }), T.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), T.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const D = { t: 0 };
      S > 0 && (D.t = S / a, I(v * D.t));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ s(() => I(v * D.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: v } }), await y.update({ hidden: !1 }), _(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(O = y._source.config) == null ? void 0 : O.alpha}`), Zt.delete(y)) : F === !1 || Zt.delete(y), F !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: E.alpha } }), T.initializeLightSource();
      const D = { t: 0 };
      S > 0 && (D.t = S / a, I(v * (1 - D.t)));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ s(() => I(v * (1 - D.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: v } }), T.initializeLightSource(), _(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(N = y._source.config) == null ? void 0 : N.alpha}`), Zt.delete(y)) : F === !1 || (y.updateSource({ hidden: !0, config: { alpha: v } }), T.initializeLightSource(), Zt.delete(y)), F !== !1;
    }
  }
  return s(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
s(kI, "execute$6");
function OI() {
  gt({ type: "light-state", execute: kI, validate: II });
}
s(OI, "registerLightStateTween");
const Vf = P("tween.executor.tile-prop");
function Zs(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
s(Zs, "validate$5");
async function el(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, a = Array.isArray(i) ? i : [i];
  if (a.length === 0)
    return Vf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: l = 2e3,
    easing: c = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, h = Re(c);
  async function m(y) {
    if (f != null && f.aborted) return !1;
    const T = await fromUuid(y);
    if (!T) return !1;
    const b = T.object;
    if (!b) return !1;
    const E = foundry.utils.getProperty(T._source, r);
    if (typeof E != "number")
      return Vf.warn("Source value is not numeric; skipping.", {
        id: y,
        attribute: r,
        sourceType: typeof E
      }), !1;
    const v = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(v), f && f.addEventListener("abort", () => {
      n.terminateAnimation(v);
    }, { once: !0 });
    const S = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, I = /* @__PURE__ */ s((O) => {
      const N = E + (o - E) * O;
      T.updateSource(foundry.utils.expandObject({ [r]: N })), b.refresh();
    }, "applyFrame"), C = { t: 0 };
    S > 0 && (C.t = S / l, I(C.t));
    const L = await n.animate(
      [{ parent: C, attribute: "t", to: 1 }],
      {
        name: v,
        duration: l,
        easing: h,
        time: S,
        ontick: /* @__PURE__ */ s(() => I(C.t), "ontick")
      }
    );
    if (L !== !1) {
      if (f != null && f.aborted) return !1;
      T.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && L !== !1 && T.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      T.updateSource(foundry.utils.expandObject({ [r]: E })), await T.update({ [r]: o });
    }
    return L !== !1;
  }
  return s(m, "animateOne"), (await Promise.all(a.map(m))).every(Boolean);
}
s(el, "execute$5");
function AI() {
  gt({ type: "tile-prop", execute: el, validate: Zs });
}
s(AI, "registerTilePropTween");
const Wf = P("tween.executor.particles-prop");
function MI(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
s(MI, "validate$4");
async function NI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: a = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return Wf.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return Wf.warn("Current particle property value is not numeric; skipping.", {
      attribute: i,
      sourceType: typeof d
    }), !1;
  const f = Re(a), h = `particles-prop-tween:${i}`;
  n.terminateAnimation(h), c && c.addEventListener("abort", () => {
    n.terminateAnimation(h);
  }, { once: !0 });
  const m = typeof l == "number" ? Math.max(0, Math.min(o, Date.now() - l)) : 0, g = /* @__PURE__ */ s((b) => {
    u[i] = d + (r - d) * b;
  }, "applyFrame"), y = { t: 0 };
  m > 0 && (y.t = m / o, g(y.t));
  const T = await n.animate(
    [{ parent: y, attribute: "t", to: 1 }],
    {
      name: h,
      duration: o,
      easing: f,
      time: m,
      ontick: /* @__PURE__ */ s(() => g(y.t), "ontick")
    }
  );
  if (T !== !1) {
    if (c != null && c.aborted) return !1;
    u[i] = r;
  }
  return T !== !1;
}
s(NI, "execute$4");
function xI() {
  gt({ type: "particles-prop", execute: NI, validate: MI });
}
s(xI, "registerParticlesPropTween");
function Ju(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== ae.ABORT && e.errorPolicy !== ae.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  Dp(e.timeline, "timeline", 0);
}
s(Ju, "validateSequenceJSON");
function Dp(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      _I(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      DI(r, o);
      continue;
    }
    if (r.await !== void 0) {
      PI(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      FI(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      $I(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
s(Dp, "validateSegmentsJSON");
function _I(e, t) {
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
s(_I, "validateStepSegmentJSON");
function DI(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
s(DI, "validateDelaySegmentJSON");
function PI(e, t) {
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
s(PI, "validateAwaitSegmentJSON");
function FI(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
s(FI, "validateEmitSegmentJSON");
function $I(e, t, n) {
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
    const a = e.branches[o];
    if (!Array.isArray(a))
      throw new Error(`Sequence JSON: ${t}.parallel.branches[${o}] must be an array.`);
    Dp(a, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
s($I, "validateParallelSegmentJSON");
function Pp(e) {
  Ju(e), Fp(e.timeline, "timeline");
}
s(Pp, "validateSequenceSemantics");
function Fp(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const a = i[o];
        try {
          yI(a.type, a.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        Fp(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
s(Fp, "validateSegmentsSemantics");
var sn, eo, to, no, io, ro, qi;
const Fd = class Fd {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    A(this, sn);
    A(this, eo);
    A(this, to);
    A(this, no);
    A(this, io);
    A(this, ro, !1);
    A(this, qi, null);
    k(this, sn, t), k(this, no, new Promise((n) => {
      k(this, eo, n);
    })), k(this, io, new Promise((n) => {
      k(this, to, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, no);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, io);
  }
  /** @returns {boolean} */
  get cancelled() {
    return p(this, sn).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return p(this, sn).signal;
  }
  /** @returns {string} */
  get status() {
    return p(this, qi) ? p(this, qi).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    p(this, sn).signal.aborted || p(this, sn).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (p(this, ro)) return;
    k(this, ro, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    k(this, qi, n), p(this, eo).call(this, n.status === "completed"), p(this, to).call(this, n);
  }
};
sn = new WeakMap(), eo = new WeakMap(), to = new WeakMap(), no = new WeakMap(), io = new WeakMap(), ro = new WeakMap(), qi = new WeakMap(), s(Fd, "TimelineHandle");
let xc = Fd;
var Kn, Ui, Jn;
const $d = class $d {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    A(this, Kn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    A(this, Ui, /* @__PURE__ */ new Set());
    A(this, Jn, !1);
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
        o(), a && (n == null || n.removeEventListener("abort", a)), i();
      });
      let a;
      n && (a = /* @__PURE__ */ s(() => {
        o(), r(n.reason ?? "aborted");
      }, "onAbort"), n.addEventListener("abort", a, { once: !0 }));
    });
  }
  /**
   * Tear down the bus, clearing all listeners.
   */
  destroy() {
    k(this, Jn, !0), p(this, Kn).clear(), p(this, Ui).clear();
  }
};
Kn = new WeakMap(), Ui = new WeakMap(), Jn = new WeakMap(), s($d, "EventBus");
let _c = $d;
var we, ln, oo, ao;
const Rd = class Rd {
  constructor(t) {
    A(this, we);
    A(this, ln, []);
    A(this, oo, null);
    A(this, ao, null);
    k(this, we, t);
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
    return k(this, oo, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return k(this, ao, t), this;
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
      before: p(this, oo),
      after: p(this, ao)
    };
  }
};
we = new WeakMap(), ln = new WeakMap(), oo = new WeakMap(), ao = new WeakMap(), s(Rd, "StepBuilder");
let Dc = Rd;
const $p = /* @__PURE__ */ new Map();
function tl(e, t) {
  $p.set(e, t);
}
s(tl, "registerAwaitProvider");
function Rp(e, t) {
  const n = $p.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
s(Rp, "createAwaitPromise");
tl("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
tl("click", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ s(() => {
    a(), n();
  }, "onClick"), o = /* @__PURE__ */ s(() => {
    a(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), a = /* @__PURE__ */ s(() => {
    document.removeEventListener("click", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("click", r, { once: !0 }), t.signal.addEventListener("abort", o, { once: !0 });
}));
tl("keypress", (e, t) => new Promise((n, i) => {
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = /* @__PURE__ */ s((l) => {
    e.key && l.key !== e.key || (a(), n());
  }, "onKey"), o = /* @__PURE__ */ s(() => {
    a(), i(t.signal.reason ?? "aborted");
  }, "onAbort"), a = /* @__PURE__ */ s(() => {
    document.removeEventListener("keydown", r), t.signal.removeEventListener("abort", o);
  }, "cleanup");
  document.addEventListener("keydown", r), t.signal.addEventListener("abort", o, { once: !0 });
}));
function RI({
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
        lt.ENTRY,
        n,
        e.type
      )
    };
  const a = {
    ...e.opts,
    commit: t.commit,
    startEpochMS: t.startEpochMS + i,
    signal: t.signal
  }, l = a.durationMS ?? 2e3;
  return { promise: Promise.resolve().then(() => o.execute(e.params, a)).then((u) => u === !1 ? {
    ok: !1,
    failure: r(
      new Error("Tween entry returned false."),
      lt.ENTRY,
      n,
      e.type
    )
  } : { ok: !0 }).catch((u) => ({
    ok: !1,
    failure: r(u, lt.ENTRY, n, e.type)
  })), durationMS: l };
}
s(RI, "createTimelineEntryPromise");
function Je(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: On.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
s(Je, "cancelledTimelineOutcome");
function Fn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: On.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
s(Fn, "failedTimelineOutcome");
function Gf(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
s(Gf, "drainDetachedTimelinePromises");
const HI = P("tween.timeline.hooks");
async function BI(e, t, n, { errorPolicy: i = ae.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Fn(r, t, n ?? void 0);
    return i === ae.CONTINUE && HI.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
s(BI, "runTimelineHook");
function qI({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = ae.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: a, overflow: l } = e, c = o.length, u = a === "all" ? c : a === "any" ? 1 : a, d = o.map(() => UI(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((y) => {
    let T = !1;
    const b = /* @__PURE__ */ s(() => {
      if (T) return;
      if (f >= u) {
        T = !0, E(), y(null);
        return;
      }
      const v = c - f - h;
      if (f + v >= u) return;
      T = !0, E();
      const S = VI(u, f, h);
      i === ae.ABORT ? y(S) : (t.errors.push(S), t.errors.push(...WI(m)), y(null));
    }, "checkJoin"), E = /* @__PURE__ */ s(() => {
      l === "cancel" && GI(d, m), zI(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((v, S) => {
      const I = jI(t, d[S].signal, n);
      return r(v, I).then((C) => {
        C ? (m[S] = C, (C.status !== On.CANCELLED || !d[S].signal.aborted) && h++) : (m[S] = { status: On.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      T = !0, y(Je(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      T || (T = !0, y(Je(t.signal.reason)));
    }, { once: !0 });
  });
}
s(qI, "executeParallelTimelineSegment");
function UI(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
s(UI, "createBranchAbortController");
function jI(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
s(jI, "createBranchContext");
function VI(e, t, n) {
  return Fn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    lt.PARALLEL
  );
}
s(VI, "buildImpossibleJoinFailure");
function WI(e) {
  return e.filter((t) => t && t.status === On.FAILED);
}
s(WI, "getFailedBranchResults");
function GI(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
s(GI, "abortUnfinishedBranches");
function zI(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
s(zI, "detachUnfinishedBranches");
function zf(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
s(zf, "cancellableDelay");
function YI(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ s(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
s(YI, "waitForStepPromises");
const Ll = P("tween.timeline");
var so, Le, lo, fe, Fc, Hp, Bp, qp, Up, jp, ua;
const Hd = class Hd {
  constructor({ segments: t, errorPolicy: n = ae.ABORT, beforeAll: i = null } = {}) {
    A(this, fe);
    A(this, so);
    A(this, Le);
    A(this, lo);
    k(this, so, Array.isArray(t) ? t : []), k(this, Le, n), k(this, lo, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Je(n.signal.reason);
      const i = await M(this, fe, ua).call(this, p(this, lo), lt.BEFORE_ALL, null);
      if (i) {
        if (p(this, Le) === ae.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, fe, Fc).call(this, p(this, so), n);
      if (r)
        return Gf(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const a of o)
          if (a.status === "rejected") {
            const l = Fn(a.reason, lt.ENTRY);
            if (p(this, Le) === ae.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Je(n.signal.reason) : {
        status: On.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return Gf(n.detachedPromises), n.signal.aborted ? Je(n.signal.reason) : (Ll.error("Timeline execution failed.", i), Fn(i, lt.RUNTIME));
    }
  }
};
so = new WeakMap(), Le = new WeakMap(), lo = new WeakMap(), fe = new WeakSet(), Fc = /* @__PURE__ */ s(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Je(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, fe, Hp).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, fe, Bp).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, fe, qp).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, fe, jp).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const a = await M(this, fe, Up).call(this, o, n, i, r);
    if (a != null && a.status) return a;
    r += (a == null ? void 0 : a.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), Hp = /* @__PURE__ */ s(async function(t, n) {
  try {
    return await zf(t.ms, n.signal), null;
  } catch {
    return Je(n.signal.reason);
  }
}, "#executeDelaySegment"), Bp = /* @__PURE__ */ s(async function(t, n) {
  try {
    let i = Rp(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      zf(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Je(n.signal.reason);
    const r = Fn(i, lt.AWAIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), qp = /* @__PURE__ */ s(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Fn(i, lt.EMIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), Up = /* @__PURE__ */ s(async function(t, n, i, r) {
  const { entries: o, before: a, after: l } = t.data, c = await M(this, fe, ua).call(this, a, lt.BEFORE_STEP, i);
  if (c)
    return p(this, Le) === ae.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Je(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = RI({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Fn
    });
    if (!g.promise) {
      if (p(this, Le) === ae.ABORT) return g.failure;
      n.errors.push(g.failure), Ll.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await YI(u, n.signal);
  if (f === null) return Je(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (p(this, Le) === ae.ABORT) return m.failure;
      n.errors.push(m.failure), Ll.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, fe, ua).call(this, l, lt.AFTER_STEP, i);
  if (h) {
    if (p(this, Le) === ae.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Je(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), jp = /* @__PURE__ */ s(async function(t, n, i = 0) {
  return qI({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: p(this, Le),
    executeSegments: /* @__PURE__ */ s((r, o) => M(this, fe, Fc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
ua = /* @__PURE__ */ s(function(t, n, i) {
  return BI(t, n, i, { errorPolicy: p(this, Le) });
}, "#runHook"), s(Hd, "TimelineExecutionController");
let Pc = Hd;
const Ai = /* @__PURE__ */ new Map();
function KI(e, t) {
  const n = Ai.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Ai.set(e, t), t.finished.then(() => {
    Ai.get(e) === t && Ai.delete(e);
  });
}
s(KI, "registerTimeline");
function Vp(e) {
  const t = Ai.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
s(Vp, "cancelTimeline");
function JI(e) {
  return Ai.get(e);
}
s(JI, "getTimeline");
function Wp(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => Wp(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(XI(n.data.entries));
  return t;
}
s(Wp, "serializeTimelineSegments");
function XI(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
s(XI, "serializeStepEntries");
function QI(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return ZI({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((a) => {
    const l = n();
    return a(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
s(QI, "buildParallelSegment");
function ZI({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
s(ZI, "validateParallelOptions");
function e0(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
s(e0, "createTimelineAbortController");
function t0(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: a
}) {
  if (e.status === On.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === On.CANCELLED) {
    r == null || r(), t && n && a(Ac, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && a(Ac, {
    name: n,
    reason: "failed"
  });
}
s(t0, "notifyTimelineRunOutcome");
var tt, Xn, nt, cn, co, uo, fo, mo, it, Dt;
const Ns = class Ns {
  constructor() {
    A(this, it);
    A(this, tt, null);
    A(this, Xn, ae.ABORT);
    A(this, nt, []);
    A(this, cn, null);
    A(this, co, null);
    A(this, uo, null);
    A(this, fo, null);
    A(this, mo, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return k(this, tt, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== ae.ABORT && t !== ae.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return k(this, Xn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return M(this, it, Dt).call(this), k(this, cn, new Dc(this)), p(this, cn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, it, Dt).call(this), p(this, nt).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, it, Dt).call(this), p(this, nt).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, it, Dt).call(this), p(this, nt).push({ kind: "emit", signal: t }), this;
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
    return M(this, it, Dt).call(this), p(this, nt).push(QI(t, n, {
      createTimeline: /* @__PURE__ */ s(() => new Ns(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return k(this, co, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return k(this, uo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return k(this, fo, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return k(this, mo, t), this;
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
    M(this, it, Dt).call(this);
    const n = e0(t.signal), i = new xc(n);
    p(this, tt) && KI(p(this, tt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, a = t.startEpochMS ?? Date.now();
    r && p(this, tt) && Oc(xp, {
      name: p(this, tt),
      data: this.toJSON(),
      startEpochMS: a
    });
    const l = new _c(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: a,
      eventBus: l,
      errors: [],
      detachedPromises: []
    };
    return new Pc({
      segments: p(this, nt),
      errorPolicy: p(this, Xn),
      beforeAll: p(this, co)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), t0(d, {
        broadcast: r,
        name: p(this, tt),
        onComplete: p(this, uo),
        onCancel: p(this, fo),
        onError: p(this, mo),
        emitSocket: Oc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, it, Dt).call(this);
    const t = { timeline: Wp(p(this, nt)) };
    return p(this, tt) && (t.name = p(this, tt)), p(this, Xn) !== ae.ABORT && (t.errorPolicy = p(this, Xn)), t;
  }
  get _segmentsForBranch() {
    return p(this, nt);
  }
  _finalizeCurrentStepForBranch() {
    M(this, it, Dt).call(this);
  }
};
tt = new WeakMap(), Xn = new WeakMap(), nt = new WeakMap(), cn = new WeakMap(), co = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), mo = new WeakMap(), it = new WeakSet(), Dt = /* @__PURE__ */ s(function() {
  p(this, cn) && (p(this, nt).push({ kind: "step", data: p(this, cn).finalize() }), k(this, cn, null));
}, "#finalizeCurrentStep"), s(Ns, "TweenTimeline");
let Fa = Ns;
function Xu(e, t = {}) {
  Ju(e), t.validateSemantics && Pp(e);
  const n = new Fa();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Gp(e.timeline, n), n;
}
s(Xu, "compileSequence");
function Gp(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (a) => Gp(o, a));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
s(Gp, "compileSegments");
function n0(e) {
  Ju(e), Pp(e);
}
s(n0, "validate$3");
async function i0(e, t = {}) {
  return Xu(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
s(i0, "execute$3");
function r0() {
  gt({ type: "sequence", execute: i0, validate: n0 });
}
s(r0, "registerSequenceTween");
function o0(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
s(o0, "validate$2");
async function a0(e, t = {}) {
  const {
    durationMS: n = 2e3,
    startEpochMS: i = null,
    signal: r = null
  } = t;
  if (r != null && r.aborted) return !1;
  const o = typeof i == "number" ? Math.max(0, Math.min(n, Date.now() - i)) : 0, a = Math.max(0, n - o), l = { duration: a };
  if (e.x != null && (l.x = e.x), e.y != null && (l.y = e.y), e.scale != null && (l.scale = e.scale), a <= 0)
    return await canvas.animatePan({ ...l, duration: 0 }), !0;
  const c = canvas.animatePan(l);
  return r ? new Promise((u) => {
    const d = /* @__PURE__ */ s(() => {
      u(!1);
    }, "onAbort");
    r.addEventListener("abort", d, { once: !0 }), c.then(() => {
      r.removeEventListener("abort", d), u(!r.aborted);
    }).catch(() => {
      r.removeEventListener("abort", d), u(!1);
    });
  }) : (await c, !0);
}
s(a0, "execute$2");
function s0() {
  gt({ type: "camera-pan", execute: a0, validate: o0 });
}
s(s0, "registerCameraPanTween");
const Yf = P("tween.executor.tile-tint");
function l0(e) {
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
s(l0, "validate$1");
async function c0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: a = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return Yf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = Re(u), g = Ku(a), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function T(E) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const v = await fromUuid(E);
    if (!v) return !1;
    const S = v.object;
    if (!S) return !1;
    const I = ((R = (j = v._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", C = i.fromString(I);
    C.valid || Yf.warn("Source tint invalid; using white.", { id: E, sourceTint: I });
    const L = C.valid ? C : i.fromString("#ffffff"), O = { t: 0 }, N = `tile-tint-tween:${E}`;
    n.terminateAnimation(N), h && h.addEventListener("abort", () => {
      n.terminateAnimation(N);
    }, { once: !0 });
    const D = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ s((V) => {
      const G = g(L, y, V);
      v.updateSource({ texture: { tint: G } }), S.refresh();
    }, "applyFrame");
    D > 0 && (O.t = D / c, F(O.t));
    const $ = await n.animate(
      [{ parent: O, attribute: "t", to: 1 }],
      {
        name: N,
        duration: c,
        easing: m,
        time: D,
        ontick: /* @__PURE__ */ s(() => F(O.t), "ontick")
      }
    );
    if ($ !== !1) {
      if (h != null && h.aborted) return !1;
      v.updateSource({ texture: { tint: y.toHTML() } }), S.refresh();
    }
    if (d && $ !== !1 && v.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      v.updateSource({ texture: { tint: L.toHTML() } }), await v.update({ "texture.tint": y.toHTML() });
    }
    return $ !== !1;
  }
  return s(T, "animateOne"), (await Promise.all(l.map(T))).every(Boolean);
}
s(c0, "execute$1");
function u0() {
  gt({ type: "tile-tint", execute: c0, validate: l0 });
}
s(u0, "registerTileTintTween");
function d0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
s(d0, "validate");
async function f0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: a, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, y = Re(f), T = o * r, b = a * r, E = l - T / 2, v = c - b / 2;
  async function S(C) {
    if (g != null && g.aborted) return !1;
    const L = await fromUuid(C);
    if (!L) return !1;
    const O = L.object;
    if (!O) return !1;
    const N = L._source.width, D = L._source.height, F = L._source.x, $ = L._source.y, j = `tile-scale-tween:${C}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, V = /* @__PURE__ */ s((B) => {
      const le = N + (T - N) * B, Z = D + (b - D) * B, ce = F + (E - F) * B, ie = $ + (v - $) * B;
      L.updateSource({ width: le, height: Z, x: ce, y: ie }), O.refresh();
    }, "applyFrame"), G = { t: 0 };
    R > 0 && (G.t = R / d, V(G.t));
    const q = await n.animate(
      [{ parent: G, attribute: "t", to: 1 }],
      {
        name: j,
        duration: d,
        easing: y,
        time: R,
        ontick: /* @__PURE__ */ s(() => V(G.t), "ontick")
      }
    );
    if (q !== !1) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: T, height: b, x: E, y: v }), O.refresh();
    }
    if (h && q !== !1 && L.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      L.updateSource({ width: N, height: D, x: F, y: $ }), await L.update({ width: T, height: b, x: E, y: v });
    }
    return q !== !1;
  }
  return s(S, "animateOne"), (await Promise.all(u.map(S))).every(Boolean);
}
s(f0, "execute");
function m0() {
  gt({ type: "tile-scale", execute: f0, validate: d0 });
}
s(m0, "registerTileScaleTween");
const h0 = P("tween.dispatcher");
async function g0(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = br(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Mc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: a = !0 } = n, l = Date.now();
  return Oc(Np, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: a, startEpochMS: l });
}
s(g0, "dispatchTween");
function p0(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: a } = e ?? {}, l = br(t);
  if (!l) {
    h0.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: a ?? !1,
    startEpochMS: o
  });
}
s(p0, "handleTweenSocketMessage");
const $a = P("tween"), y0 = me("tween", { logger: $a });
wI();
OI();
AI();
xI();
r0();
s0();
u0();
m0();
gt({ type: "token-prop", execute: el, validate: Zs });
gt({ type: "drawing-prop", execute: el, validate: Zs });
gt({ type: "sound-prop", execute: el, validate: Zs });
zu(Np, p0);
zu(xp, b0);
zu(Ac, v0);
function b0(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    $a.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    Xu(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    $a.error("Failed to run received tween sequence.", i);
  }
}
s(b0, "handleSequenceSocketMessage");
function v0(e) {
  const { name: t } = e ?? {};
  t && Vp(t);
}
s(v0, "handleSequenceCancelMessage");
function T0() {
  return y0.run(() => {
    Hooks.once("ready", () => {
      gI();
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: g0,
        types: Mc,
        Timeline: Fa,
        ErrorPolicy: ae,
        compileSequence: Xu,
        cancelTimeline: Vp,
        getTimeline: JI
      }, $a.info("Tween API registered.", { types: Mc() });
    });
  });
}
s(T0, "registerTweenHooks");
T0();
const E0 = P("cinematic.state-allowlist"), S0 = {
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
}, C0 = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function Kf(e) {
  return S0[e] ?? null;
}
s(Kf, "getAllowedStateProps");
function Il(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : E0.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
s(Il, "filterOverrides");
const Jf = P("cinematic.state-controller");
function w0(e, t) {
  if (!e) return {};
  const n = {};
  for (const [i, r] of Object.entries(e)) {
    const o = t.get(i);
    if (o)
      if (o.kind === "particles") {
        if (o.target.destroyed) continue;
        const a = {};
        for (const l of Object.keys(r))
          a[l] = o.target[l];
        n[i] = a;
      } else if (o.kind === "multi-placeable") {
        const a = o.placeables[0];
        if (!(a != null && a.doc)) continue;
        const l = {};
        for (const c of Object.keys(r))
          l[c] = foundry.utils.getProperty(a.doc._source, c);
        n[i] = l;
      } else {
        if (!o.doc) continue;
        const a = {};
        for (const l of Object.keys(r))
          a[l] = foundry.utils.getProperty(o.doc._source, l);
        n[i] = a;
      }
  }
  return n;
}
s(w0, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, a] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = Il(a, C0, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = Kf(d);
          if (!f) {
            Jf.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = Il(a, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = Kf(c);
        if (!u) {
          Jf.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
          continue;
        }
        const d = Il(a, u, `${c} "${o}"`);
        l.doc.updateSource(d), n.push(l.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
s(be, "applyState");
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
s(rr, "refreshPerceptionIfNeeded");
const $r = /* @__PURE__ */ new Map();
let L0 = 0;
const Bn = P("cinematic.sound");
async function I0(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Bn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const a = t || `__auto_${++L0}`, l = {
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
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), $r.set(a, { sound: c, config: e }), Bn.debug("Playing local cinematic sound.", { src: n, soundId: a, loop: r, volume: i });
}
s(I0, "playLocalSound");
function $c(e) {
  var i, r;
  const t = $r.get(e);
  if (!t) {
    Bn.warn("No active cinematic sound for id.", { id: e });
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, a;
      return (a = (o = t.sound).stop) == null ? void 0 : a.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    Bn.warn("Error stopping cinematic sound.", { id: e, error: o });
  }
  $r.delete(e);
}
s($c, "stopCinematicSound");
function k0() {
  var e, t;
  for (const [n, i] of $r)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Bn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  $r.clear();
}
s(k0, "stopAllCinematicSounds");
const O0 = P("cinematic.tween-compiler"), A0 = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, M0 = /* @__PURE__ */ new Set(["easing"]), N0 = /* @__PURE__ */ new Set(["type", "target"]);
function x0(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
s(x0, "resolveTweenTargetParams");
function zp(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return O0.warn("Tween entry missing type; skipping."), null;
  const o = x0(i, t);
  if (o === null) return null;
  const a = { ...o }, l = {}, c = A0[n];
  for (const [u, d] of Object.entries(r))
    N0.has(u) || (M0.has(u) ? l[u] = d : (c != null && c.has(u), a[u] = d));
  return { type: n, params: a, opts: l };
}
s(zp, "compileTween");
const An = P("cinematic.timeline-compiler");
function _0(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: a } = i, l = new n().name(a ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw An.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), Kp(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
s(_0, "buildTimeline");
function Yp(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            be(r.before, t), rr(r.before, t);
          } catch (o) {
            An.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            be(r.after, t), rr(r.after, t);
          } catch (o) {
            An.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && Yp(r.parallel.branches, t);
      }
}
s(Yp, "applyParallelStatesForSkip");
function Kp(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let a = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && a < r) continue;
      D0(l.sound, t);
      continue;
    }
    if (l.stopSound != null) {
      if (r != null && a < r) continue;
      const c = l.stopSound;
      t.step().before(() => {
        $c(c);
      });
      continue;
    }
    if (l.delay != null) {
      if (r != null && a < r) continue;
      t.delay(l.delay);
      continue;
    }
    if (l.await != null) {
      if (r != null && a < r) continue;
      t.await(l.await);
      continue;
    }
    if (l.emit != null) {
      if (r != null && a < r) continue;
      t.emit(l.emit);
      continue;
    }
    if (l.parallel) {
      if (r != null && a < r) {
        Yp(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => Kp(d, f, n));
      t.parallel(u, {
        join: c.join ?? "all",
        overflow: c.overflow ?? "detach"
      });
      continue;
    }
    if (!l.tweens || !Array.isArray(l.tweens)) {
      An.warn("Timeline entry has no tweens array; skipping.");
      continue;
    }
    if (a++, r != null && a < r) {
      P0(l, n);
      continue;
    }
    F0(l, t, n, a, o);
  }
}
s(Kp, "compileCinematicEntries");
function D0(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    I0(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const a = e.id, l = n;
        o.before(() => {
          setTimeout(() => $c(a), l);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      $c(e.id);
    });
  }
}
s(D0, "compileSoundEntry");
function P0(e, t) {
  if (e.before)
    try {
      be(e.before, t), rr(e.before, t);
    } catch (n) {
      An.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      be(e.after, t), rr(e.after, t);
    } catch (n) {
      An.warn("Error applying skipped step.after.", { error: n });
    }
}
s(P0, "applySkippedStepState");
function F0(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var l;
    try {
      be(e.before, n), rr(e.before, n);
    } catch (c) {
      throw An.error("Error in step.before callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
  const a = e.duration ?? 500;
  for (const l of e.tweens) {
    const c = zp(l, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: a });
  }
  o.after(() => {
    var l;
    try {
      e.after && (be(e.after, n), rr(e.after, n)), r == null || r(i);
    } catch (c) {
      throw An.error("Error in step.after callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
}
s(F0, "compileTweenStep");
const $0 = ["tag", "tag-all", "id", "tags-any", "tags-all"], R0 = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function Qu(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of $0)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = R0.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
s(Qu, "parseSelector");
function H0(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
s(H0, "buildSelector");
function Jp(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
s(Jp, "buildTagSelector");
const Zu = P("placeable-picker.resolver");
function nl(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
s(nl, "normalizePlaceable");
function Xp() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
s(Xp, "getTaggerAPI");
function Mn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = Qu(e);
  switch (i.type) {
    case "special":
      return B0(i.value);
    case "tag":
      return Xf(i.value, n);
    case "tag-all":
      return Xf(i.value, n);
    case "id":
      return q0(i.value, n);
    case "tags-any":
      return Qf(i.value, n, !0);
    case "tags-all":
      return Qf(i.value, n, !1);
    case "uuid":
      return U0(i.value);
    default:
      return null;
  }
}
s(Mn, "resolveSelector");
function B0(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return Zu.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
s(B0, "resolveSpecial");
function Xf(e, t, n) {
  const i = Xp();
  if (!i)
    return Zu.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const a of r) {
    const l = nl(a);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((a) => a.doc),
    placeables: o
  };
}
s(Xf, "resolveTag");
function q0(e, t) {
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
      const o = nl(r);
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
s(q0, "resolveById");
function Qf(e, t, n) {
  const i = Xp();
  if (!i)
    return Zu.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const a of r) {
    const l = nl(a);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((a) => a.doc),
    placeables: o
  };
}
s(Qf, "resolveMultiTag");
function U0(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = nl(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
s(U0, "resolveUUID");
function j0(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
s(j0, "mergeStateMapInto");
function V0(e) {
  const t = {}, n = /* @__PURE__ */ s((i) => j0(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Rc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Rc(e.timeline, t, n);
  return t;
}
s(V0, "gatherAllStateMaps");
function Rc(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          Rc(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
s(Rc, "gatherStateMapsFromEntries");
function W0(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && en(e.setup, t), e.landing && en(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && en(i.setup, t), i.landing && en(i.landing, t), i.timeline && Hc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && en(e.setup, t), e.landing && en(e.landing, t), e.timeline && Hc(e.timeline, t);
  return t;
}
s(W0, "collectTargetSelectors");
function en(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
s(en, "addStateSelectors");
function Hc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          Hc(r, t);
        continue;
      }
      if (i.before && en(i.before, t), i.after && en(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
s(Hc, "collectSelectorsFromEntries");
function G0(e) {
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
s(G0, "adaptResolvedCinematicTarget");
function ed(e, {
  collectSelectors: t = W0,
  resolve: n = Mn,
  logger: i = console,
  moduleId: r = x
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), a = [];
  for (const c of t(e)) {
    const u = G0(n(c));
    u ? o.set(c, u) : a.push(c);
  }
  return a.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${a.length} unresolved target(s): ${a.join(", ")}`)), { targets: o, unresolved: a };
}
s(ed, "resolveAllTargets");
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
s(Mi, "validateCinematicStateMap");
function Bc(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const a = e[o], l = `${t}[${o}]`;
    if (!(a.delay != null || a.await != null || a.emit != null) && !(a.transitionTo != null || a.sound != null || a.stopSound != null)) {
      if ((r = a.parallel) != null && r.branches) {
        for (let c = 0; c < a.parallel.branches.length; c++)
          Bc(a.parallel.branches[c], `${l}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if (Mi(a.before, `${l}.before`, i), Mi(a.after, `${l}.after`, i), a.tweens)
        for (let c = 0; c < a.tweens.length; c++)
          z0(a.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
s(Bc, "validateCinematicEntries");
function z0(e, t, n, i) {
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
      const o = zp(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
s(z0, "validateCinematicTween");
function Y0(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    K0(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      Mi(r.setup, `${o}.setup`, n), Mi(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Bc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    Mi(e.setup, "setup", n), Mi(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Bc(e.timeline, "timeline", t, n);
  return n;
}
s(Y0, "validateCinematicDeep");
function K0(e, t) {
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
s(K0, "validateSegmentGraph");
function J0(e, { resolveTargets: t = ed, validate: n = Y0 } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((a) => ({ path: "targets", level: "warn", message: `Unresolved target: "${a}"` })),
    ...o
  ];
}
s(J0, "collectCinematicValidationIssues");
function X0(e, { escape: t = At } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
s(X0, "buildCinematicValidationDialogContent");
function Q0({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = J0
} = {}) {
  var a;
  const o = i(e);
  return o.length === 0 ? ((a = n == null ? void 0 : n.info) == null || a.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: X0(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
s(Q0, "validateCinematicFromEditor");
async function Z0({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "Unsaved Changes",
      content: "<p>You have unsaved cinematic changes.</p>",
      buttons: {
        save: { label: "Save & Close", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ s(() => t("save"), "callback") },
        discard: { label: "Discard", icon: '<i class="fas fa-trash"></i>', callback: /* @__PURE__ */ s(() => t("discard"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ s(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ s(() => t("cancel"), "close")
    }).render(!0);
  });
}
s(Z0, "promptUnsavedChangesAction");
async function ek({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await Z0({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
s(ek, "resolveCinematicEditorClose");
async function tk({ DialogClass: e = globalThis.Dialog } = {}) {
  return new Promise((t) => {
    new e({
      title: "External Changes Detected",
      content: "<p>The scene's cinematic data was modified externally. Overwrite with your changes?</p>",
      buttons: {
        overwrite: { label: "Overwrite", icon: '<i class="fas fa-save"></i>', callback: /* @__PURE__ */ s(() => t("overwrite"), "callback") },
        reload: { label: "Reload", icon: '<i class="fas fa-sync"></i>', callback: /* @__PURE__ */ s(() => t("reload"), "callback") },
        cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: /* @__PURE__ */ s(() => t("cancel"), "callback") }
      },
      default: "cancel",
      close: /* @__PURE__ */ s(() => t("cancel"), "close")
    }).render(!0);
  });
}
s(tk, "promptExternalChangesAction");
async function nk({
  scene: e,
  state: t,
  loadState: n,
  flushPending: i = null,
  DialogClass: r = globalThis.Dialog,
  notifications: o = ((l) => (l = globalThis.ui) == null ? void 0 : l.notifications)(),
  logger: a = globalThis.console
} = {}) {
  var c, u;
  if (!e || !t) return { status: "missing-scene", state: t };
  if (i == null || i(), t.isStale(e)) {
    const d = await tk({ DialogClass: r });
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
    return (c = a == null ? void 0 : a.error) == null || c.call(a, `${x} | Cinematic save failed`, d), (u = o == null ? void 0 : o.error) == null || u.call(o, "Failed to save cinematic data."), { status: "failed", state: t, error: d };
  }
}
s(nk, "saveCinematicFromEditor");
async function ik({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, x))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
s(ik, "playCinematicFromEditor");
async function rk({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, x))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
s(rk, "resetCinematicTrackingFromEditor");
async function ok({
  data: e,
  clipboard: t = ((o) => (o = globalThis.navigator) == null ? void 0 : o.clipboard)(),
  DialogClass: n = globalThis.Dialog,
  notifications: i = ((a) => (a = globalThis.ui) == null ? void 0 : a.notifications)(),
  escape: r = At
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
s(ok, "exportCinematicJsonFromEditor");
const Cn = 40, Rr = 24, Hr = 50, Zf = 50, qc = 60, Ra = 10, kl = 16, ak = 40, sk = 20, lk = 90, em = 70, tm = 8, nm = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], Qp = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, ck = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function im(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
s(im, "soundIdFromPath");
function rm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
s(rm, "loadAudioDurationMs");
const Zp = "cinematic-editor__segment-node--playing", ey = "cinematic-editor__segment-node--gate-waiting";
function td(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
s(td, "listSegmentNodes");
function uk(e, t) {
  return td(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
s(uk, "findSegmentNode");
function om(e, t) {
  var n;
  for (const i of td(e))
    i.classList.toggle(Zp, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
s(om, "markPlayingSegment");
function am(e, t, n) {
  var i;
  (i = uk(e, t)) == null || i.classList.toggle(ey, n);
}
s(am, "setSegmentGateWaiting");
function dk(e) {
  for (const t of td(e))
    t.classList.remove(Zp, ey);
}
s(dk, "clearPlaybackSegmentClasses");
var rt, Qn, un, ot, Zn, ho, dn, ji, go, kt, jc, Or;
const Bd = class Bd {
  constructor({
    getRoot: t,
    getActiveSegmentName: n,
    switchSegment: i,
    now: r = /* @__PURE__ */ s(() => {
      var l, c;
      return ((c = (l = globalThis.performance) == null ? void 0 : l.now) == null ? void 0 : c.call(l)) ?? Date.now();
    }, "now"),
    requestAnimationFrameFn: o = /* @__PURE__ */ s((l) => {
      var c;
      return (c = globalThis.requestAnimationFrame) == null ? void 0 : c.call(globalThis, l);
    }, "requestAnimationFrameFn"),
    cancelAnimationFrameFn: a = /* @__PURE__ */ s((l) => {
      var c;
      return (c = globalThis.cancelAnimationFrame) == null ? void 0 : c.call(globalThis, l);
    }, "cancelAnimationFrameFn")
  } = {}) {
    A(this, kt);
    A(this, rt, null);
    A(this, Qn, null);
    A(this, un, null);
    A(this, ot);
    A(this, Zn);
    A(this, ho);
    A(this, dn);
    A(this, ji);
    A(this, go);
    k(this, ot, t), k(this, Zn, n), k(this, ho, i), k(this, dn, r), k(this, ji, o), k(this, go, a);
  }
  restoreAfterRender() {
    var i;
    if (!p(this, Qn) || (om(p(this, ot).call(this), p(this, Qn)), ((i = p(this, rt)) == null ? void 0 : i.segmentName) !== p(this, Zn).call(this))) return;
    const t = p(this, dn).call(this) - p(this, rt).startTime;
    p(this, rt).durationMs - t > 0 && M(this, kt, jc).call(this, p(this, rt).durationMs, p(this, rt).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        k(this, Qn, t.segmentName), t.segmentName !== p(this, Zn).call(this) ? (n = p(this, ho)) == null || n.call(this, t.segmentName) : om(p(this, ot).call(this), t.segmentName);
        break;
      case "gate-wait":
        am(p(this, ot).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        am(p(this, ot).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        k(this, rt, { segmentName: t.segmentName, startTime: p(this, dn).call(this), durationMs: t.durationMs }), t.segmentName === p(this, Zn).call(this) && M(this, kt, jc).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, kt, Or).call(this), k(this, rt, null);
        break;
      case "playback-end":
        M(this, kt, Or).call(this), k(this, rt, null), k(this, Qn, null), dk(p(this, ot).call(this));
        break;
    }
  }
  dispose() {
    M(this, kt, Or).call(this);
  }
};
rt = new WeakMap(), Qn = new WeakMap(), un = new WeakMap(), ot = new WeakMap(), Zn = new WeakMap(), ho = new WeakMap(), dn = new WeakMap(), ji = new WeakMap(), go = new WeakMap(), kt = new WeakSet(), jc = /* @__PURE__ */ s(function(t, n = null) {
  var u, d;
  M(this, kt, Or).call(this);
  const i = p(this, ot).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const a = n ?? p(this, dn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ s(() => {
    const f = p(this, dn).call(this) - a, h = Math.min(f / t, 1), m = Hr + h * (l - Hr);
    r.style.left = `${m}px`, h < 1 && k(this, un, p(this, ji).call(this, c));
  }, "tick");
  k(this, un, p(this, ji).call(this, c));
}, "#startCursorAnimation"), Or = /* @__PURE__ */ s(function() {
  var n, i;
  p(this, un) && (p(this, go).call(this, p(this, un)), k(this, un, null));
  const t = (i = (n = p(this, ot).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), s(Bd, "CinematicEditorPlaybackController");
let Uc = Bd;
var ei, po, yo, Vi;
const qd = class qd {
  constructor({
    getApi: t = /* @__PURE__ */ s(() => {
      var r, o, a, l, c;
      return (c = (l = (a = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : a.call(o, x)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    A(this, ei, null);
    A(this, po);
    A(this, yo);
    A(this, Vi);
    k(this, po, t), k(this, yo, n), k(this, Vi, i);
  }
  bind() {
    var n, i, r, o;
    if (p(this, ei)) return;
    const t = p(this, po).call(this);
    t != null && t.onPlaybackProgress ? (k(this, ei, t.onPlaybackProgress((a) => {
      var l;
      return (l = p(this, yo)) == null ? void 0 : l.call(this, a);
    })), (i = (n = p(this, Vi)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = p(this, Vi)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = p(this, ei)) == null || t.call(this), k(this, ei, null);
  }
};
ei = new WeakMap(), po = new WeakMap(), yo = new WeakMap(), Vi = new WeakMap(), s(qd, "CinematicPlaybackSubscriptionController");
let Vc = qd;
var Wi, Gi, zi, bo;
const Ud = class Ud {
  constructor({
    getRoot: t,
    getBody: n = /* @__PURE__ */ s(() => {
      var r;
      return ((r = globalThis.document) == null ? void 0 : r.body) ?? null;
    }, "getBody"),
    getViewportHeight: i = /* @__PURE__ */ s(() => {
      var r;
      return ((r = globalThis.window) == null ? void 0 : r.innerHeight) ?? 0;
    }, "getViewportHeight")
  } = {}) {
    A(this, Wi, null);
    A(this, Gi);
    A(this, zi);
    A(this, bo);
    k(this, Gi, t), k(this, zi, n), k(this, bo, i);
  }
  get state() {
    return p(this, Wi);
  }
  show(t, n, i) {
    var u;
    const r = p(this, Gi).call(this), o = p(this, zi).call(this), a = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!a || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(a), a.style.display = "", a.style.position = "fixed", a.style.left = `${l.left}px`;
    const c = a.offsetHeight || 200;
    l.bottom + 4 + c > p(this, bo).call(this) ? a.style.top = `${l.top - c - 4}px` : a.style.top = `${l.bottom + 4}px`, k(this, Wi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, a;
    const t = p(this, Gi).call(this), n = p(this, zi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    k(this, Wi, null);
  }
};
Wi = new WeakMap(), Gi = new WeakMap(), zi = new WeakMap(), bo = new WeakMap(), s(Ud, "CinematicInsertMenuController");
let Wc = Ud;
function xn(e) {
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
s(xn, "parseEntryPath");
function il(e, t) {
  var i, r, o, a;
  const n = xn(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (a = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : a[n.branchEntryIndex] : null : null;
}
s(il, "getEntryAtPath");
function sm(e) {
  const t = xn(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
s(sm, "getTimelineIndexFromPath");
function fk(e) {
  var o, a;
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
  if (s(r, "collectFromTimeline"), i.segments)
    for (const l of Object.values(i.segments)) {
      if (l.setup) for (const c of Object.keys(l.setup)) t.add(c);
      if (l.landing) for (const c of Object.keys(l.landing)) t.add(c);
      (a = l.gate) != null && a.target && t.add(l.gate.target), r(l.timeline);
    }
  else {
    if (i.setup) for (const l of Object.keys(i.setup)) t.add(l);
    if (i.landing) for (const l of Object.keys(i.landing)) t.add(l);
    r(i.timeline);
  }
  return t.size;
}
s(fk, "countUniqueTargets");
function mk(e, t) {
  var i, r, o;
  const n = xn(e);
  if (!n) return 0;
  if (n.type === "timeline") {
    let a = 0;
    for (let l = 0; l <= n.index; l++) {
      const c = t.timeline[l];
      c && c.delay == null && c.emit == null && c.parallel == null && c.sound == null && c.stopSound == null && a++;
    }
    return a;
  }
  if (n.type === "branch") {
    const a = ((o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) ?? [];
    let l = 0;
    for (let c = 0; c <= n.branchEntryIndex; c++) {
      const u = a[c];
      u && u.delay == null && u.emit == null && u.sound == null && u.stopSound == null && l++;
    }
    return l;
  }
  return 0;
}
s(mk, "stepNumberForPath");
function hk(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
s(hk, "buildSetupDetail");
function gk(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
s(gk, "buildLandingDetail");
function pk(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
s(pk, "buildDelayDetail");
function yk(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
s(yk, "buildEmitDetail");
function bk(e) {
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
s(bk, "buildSoundDetail");
function vk(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
s(vk, "buildStopSoundDetail");
function Tk(e, t) {
  var a;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var v, S;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, y = u.stopSound != null, T = !f && !h && !m && !g && !y;
      let b, E;
      return f ? (b = `${u.delay}ms`, E = "delay") : h ? (b = "Await", E = ((v = u.await) == null ? void 0 : v.event) ?? "click") : m ? (b = "Emit", E = u.emit || "(unnamed)") : g ? (b = "Sound", E = (u.sound.src || "").split("/").pop() || "(none)") : y ? (b = "Stop Sound", E = u.stopSound || "(no id)") : (b = "Step", E = `${((S = u.tweens) == null ? void 0 : S.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: y, isStep: T, label: b, sub: E };
    })
  }));
  return {
    type: "parallel",
    isParallel: !0,
    branchCount: ((a = n.branches) == null ? void 0 : a.length) ?? 0,
    join: i,
    overflow: r,
    joinIsAll: i === "all",
    joinIsAny: i === "any",
    overflowIsDetach: r === "detach",
    overflowIsCancel: r === "cancel",
    branches: o
  };
}
s(Tk, "buildParallelDetail");
function Ek(e, t, n, i) {
  const r = Yu(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = nm.find((b) => b.value === h), g = Qp[h], y = (g == null ? void 0 : g.form) ?? "prop", T = c.mode ?? "oklch";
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
      colorMode: T,
      colorModeIsOklch: T === "oklch",
      colorModeIsHsl: T === "hsl",
      colorModeIsRgb: T === "rgb",
      // Light-state fields
      enabled: c.enabled ?? !0,
      typeOptions: nm.map((b) => ({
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
  }), a = Object.keys(e.before ?? {}), l = Object.keys(e.after ?? {});
  return {
    type: "step",
    isStep: !0,
    isDelay: !1,
    stepNumber: mk(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: a.length ? `${a.length} target${a.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
s(Ek, "buildStepDetail");
function Sk(e, { state: t, expandedTweens: n }) {
  const i = xn(e);
  if (!i) return null;
  if (i.type === "setup") return hk(t);
  if (i.type === "landing") return gk(t);
  const r = il(e, t);
  return r ? r.delay != null ? pk(r) : r.emit != null ? yk(r) : r.sound != null ? bk(r) : r.stopSound != null ? vk(r) : r.parallel != null && i.type === "timeline" ? Tk(r) : Ek(r, e, n, t) : null;
}
s(Sk, "buildDetail");
const nd = 5, lm = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function id(e) {
  var y;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: a = [] } = e;
  if (!a.some(
    (T) => {
      var b;
      return T.await != null && lm.has(((b = T.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const T = a.filter((v) => v.transitionTo == null), b = a.find((v) => v.transitionTo != null), E = { timeline: T };
    if (r && Object.keys(r).length && (E.setup = r), o && Object.keys(o).length && (E.landing = o), b) {
      const v = b.transitionTo;
      v.scene && v.cinematic && (E.next = { segment: v.cinematic, scene: v.scene });
    }
    return {
      trigger: t,
      tracking: n,
      ...i ? { synchronized: i } : {},
      entry: "main",
      segments: { main: E }
    };
  }
  const c = {};
  let u = [], d = 1, f = null;
  const h = [];
  function m() {
    const T = `segment-${d++}`, b = { timeline: [...u] };
    return f && (b.gate = f), c[T] = b, h.push(T), u = [], f = null, T;
  }
  s(m, "flushSegment");
  for (const T of a)
    if (T.transitionTo == null) {
      if (T.await != null && lm.has(((y = T.await) == null ? void 0 : y.event) ?? "click")) {
        m(), f = { ...T.await }, delete f.event, f = { event: T.await.event ?? "click", ...f };
        continue;
      }
      u.push(T);
    }
  (u.length > 0 || f) && m();
  for (let T = 0; T < h.length - 1; T++)
    c[h[T]].next = h[T + 1];
  h.length > 0 && (r && Object.keys(r).length && (c[h[0]].setup = r), o && Object.keys(o).length && (c[h[h.length - 1]].landing = o));
  const g = a.find((T) => T.transitionTo != null);
  if (g && h.length > 0) {
    const T = g.transitionTo, b = c[h[h.length - 1]];
    T.scene && T.cinematic && (b.next = { segment: T.cinematic, scene: T.scene });
  }
  return {
    trigger: t,
    tracking: n,
    ...i ? { synchronized: i } : {},
    entry: h[0] ?? "main",
    segments: c
  };
}
s(id, "migrateCinematicV3ToV4");
function rd(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = ty(i.timeline));
  return t;
}
s(rd, "migrateCinematicV4ToV5");
function Wo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
s(Wo, "stripTween");
function ty(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => ty(c)
      );
      t.push({ ...r, parallel: { ...r.parallel, branches: l } });
      continue;
    }
    if (!((i = r.tweens) != null && i.length)) {
      t.push({ duration: 500, ...r });
      continue;
    }
    const o = [], a = [];
    for (const l of r.tweens)
      l.detach ? a.push(l) : o.push(l);
    if (a.length === 0) {
      const l = Math.max(500, ...r.tweens.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: c.map(Wo)
      });
    } else if (o.length === 0) {
      const l = Math.max(500, ...a.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: a.map(Wo)
      });
    } else {
      const l = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...a.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: l, tweens: o.map(Wo) }],
            [{ duration: c, tweens: a.map(Wo) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
s(ty, "migrateTimelineEntriesV5");
function od() {
  return { timeline: [] };
}
s(od, "emptyCinematicSegment");
function ad() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: od()
    }
  };
}
s(ad, "emptyCinematic");
function Ck() {
  return {
    version: nd,
    cinematics: {
      default: ad()
    }
  };
}
s(Ck, "emptyCinematicState");
function wk(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
s(wk, "getInitialSegmentName");
function Lk(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = id(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = rd(o);
    n.version = nd;
  }
  return { data: n, loadedHash: i };
}
s(Lk, "migrateCinematicFlagData");
function Ik({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
s(Ik, "isCinematicFlagStale");
function kk(e, t, n, { clone: i }) {
  var r, o, a;
  return (a = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && a[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
s(kk, "switchActiveSegment");
function Ok(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const a = r(e), l = a.cinematics[t];
  if (l.segments[n] = od(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: a,
    activeSegmentName: n
  };
}
s(Ok, "addSegmentToCinematic");
function Ak(e, t, n, i, { clone: r }) {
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
s(Ak, "removeSegmentFromCinematic");
function Mk(e, t, n, i, r, { clone: o }) {
  var d, f, h, m;
  const a = (d = e == null ? void 0 : e.cinematics) == null ? void 0 : d[t];
  if (!i || !r || i === r || !((f = a == null ? void 0 : a.segments) != null && f[i]) || (h = a == null ? void 0 : a.segments) != null && h[r]) return null;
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
s(Mk, "renameSegmentInCinematic");
function Nk(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
s(Nk, "switchActiveCinematic");
function xk(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = ad(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
s(xk, "addCinematicToList");
function _k(e, t, n, { clone: i }) {
  var c;
  if (Object.keys((e == null ? void 0 : e.cinematics) ?? {}).length <= 1 || !((c = e == null ? void 0 : e.cinematics) != null && c[n])) return null;
  const o = i(e);
  delete o.cinematics[n];
  const a = t === n ? Object.keys(o.cinematics)[0] : t, l = o.cinematics[a];
  return {
    data: o,
    activeCinematicName: a,
    activeSegmentName: (l == null ? void 0 : l.entry) ?? "main"
  };
}
s(_k, "removeCinematicFromList");
function Dk(e, t, n, i, r, { clone: o }) {
  var u, d;
  if (!i || !r || i === r || !((u = e == null ? void 0 : e.cinematics) != null && u[i]) || (d = e == null ? void 0 : e.cinematics) != null && d[r]) return null;
  const a = o(e), l = {};
  for (const [f, h] of Object.entries(a.cinematics))
    l[f === i ? r : f] = h;
  return a.cinematics = l, {
    data: a,
    activeCinematicName: t === i ? r : t,
    activeSegmentName: n
  };
}
s(Dk, "renameCinematicInList");
const ny = { duration: 1e3, tweens: [] }, Pk = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, Fk = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function $k(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
s($k, "insertTimelineEntry");
function Rk(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
s(Rk, "moveTimelineEntry");
function Hk(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
s(Hk, "removeTimelineEntry");
function Bk(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
s(Bk, "updateTimelineEntry");
function qk(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
s(qk, "mutateTimelineEntry");
function Uk(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...Fk }]
  };
}
s(Uk, "addTweenToEntry");
function jk(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
s(jk, "updateEntryTween");
function Vk(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
s(Vk, "removeEntryTween");
function Wk(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
s(Wk, "setEntryDuration");
function Gk(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
s(Gk, "addParallelBranch");
function zk(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
s(zk, "removeParallelBranch");
function Yk(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...ny, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(Yk, "addParallelBranchEntry");
function Kk(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((a, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(Kk, "removeParallelBranchEntry");
function Jk(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((a, l) => l !== t ? a : a.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
s(Jk, "updateParallelBranchEntry");
function Xk(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, a) => {
    if (a !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
s(Xk, "moveParallelBranchEntry");
function Qk(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
s(Qk, "removeUndefinedProperties");
function Zk(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
s(Zk, "patchActiveCinematic");
function vr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const a = r(e), l = a.cinematics[t].segments[n];
  return Object.assign(l, i), Qk(l), { data: a };
}
s(vr, "patchActiveSegment");
function _t(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const a = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!a || i < 0 || i >= a.timeline.length) return null;
  const l = qk(a.timeline, i, r, o);
  return vr(e, t, n, { timeline: l }, { clone: o });
}
s(_t, "mutateActiveSegmentTimelineEntry");
function rl(e, t, n) {
  var i, r, o, a;
  return ((a = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : a.timeline) ?? null;
}
s(rl, "getActiveTimeline");
function Tr(e, t, n, i, r, { clone: o }) {
  const a = rl(e, t, n);
  return a ? vr(
    e,
    t,
    n,
    { timeline: $k(a, i, r) },
    { clone: o }
  ) : null;
}
s(Tr, "insertActiveTimelineEntry");
function eO(e, t, n, i = -1, { clone: r }) {
  return Tr(e, t, n, { ...ny, tweens: [] }, i, { clone: r });
}
s(eO, "addStepEntry");
function tO(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return Tr(e, t, n, { delay: r }, i, { clone: o });
}
s(tO, "addDelayEntry");
function nO(e, t, n, i = -1, r = "", { clone: o }) {
  return Tr(e, t, n, { emit: r }, i, { clone: o });
}
s(nO, "addEmitEntry");
function iO(e, t, n, i = -1, { clone: r }) {
  return Tr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
s(iO, "addParallelEntry");
function rO(e, t, n, i = -1, r = null, { clone: o }) {
  return Tr(e, t, n, { sound: r ?? { ...Pk } }, i, { clone: o });
}
s(rO, "addSoundEntry");
function oO(e, t, n, i = -1, r = "", { clone: o }) {
  return Tr(e, t, n, { stopSound: r }, i, { clone: o });
}
s(oO, "addStopSoundEntry");
function aO(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const a = rl(e, t, n);
  if (!a) return null;
  const l = Rk(a, i, r);
  return l === a ? null : vr(e, t, n, { timeline: l }, { clone: o });
}
s(aO, "moveActiveTimelineEntry");
function sO(e, t, n, i, { clone: r }) {
  const o = rl(e, t, n);
  if (!o) return null;
  const a = Hk(o, i);
  return a === o ? null : vr(e, t, n, { timeline: a }, { clone: r });
}
s(sO, "removeActiveTimelineEntry");
function lO(e, t, n, i, r, { clone: o }) {
  const a = rl(e, t, n);
  return a ? vr(
    e,
    t,
    n,
    { timeline: Bk(a, i, r, o) },
    { clone: o }
  ) : null;
}
s(lO, "updateActiveTimelineEntry");
function cO(e, t, n, i, r = null, { clone: o }) {
  return _t(e, t, n, i, (a) => Uk(a, r), { clone: o });
}
s(cO, "addTweenToActiveEntry");
function uO(e, t, n, i, r, o, { clone: a }) {
  return _t(e, t, n, i, (l) => jk(l, r, o), { clone: a });
}
s(uO, "updateActiveEntryTween");
function dO(e, t, n, i, r, { clone: o }) {
  return _t(e, t, n, i, (a) => Vk(a, r), { clone: o });
}
s(dO, "removeActiveEntryTween");
function fO(e, t, n, i, r, { clone: o }) {
  return _t(e, t, n, i, (a) => Wk(a, r), { clone: o });
}
s(fO, "updateActiveStepDuration");
function mO(e, t, n, i, { clone: r }) {
  return _t(e, t, n, i, Gk, { clone: r });
}
s(mO, "addActiveParallelBranch");
function hO(e, t, n, i, r, { clone: o }) {
  return _t(e, t, n, i, (a) => zk(a, r), { clone: o });
}
s(hO, "removeActiveParallelBranch");
function gO(e, t, n, i, r, o = null, { clone: a }) {
  return _t(e, t, n, i, (l) => Yk(l, r, o), { clone: a });
}
s(gO, "addActiveParallelBranchEntry");
function pO(e, t, n, i, r, o, { clone: a }) {
  return _t(e, t, n, i, (l) => Kk(l, r, o), { clone: a });
}
s(pO, "removeActiveParallelBranchEntry");
function yO(e, t, n, i, r, o, a, { clone: l }) {
  return _t(
    e,
    t,
    n,
    i,
    (c) => Jk(c, r, o, a, l),
    { clone: l }
  );
}
s(yO, "updateActiveParallelBranchEntry");
function bO(e, t, n, i, r, o, a, { clone: l }) {
  return o === a ? null : _t(
    e,
    t,
    n,
    i,
    (c) => Xk(c, r, o, a),
    { clone: l }
  );
}
s(bO, "moveActiveParallelBranchEntry");
const cm = P("cinematic.state"), vO = nd;
var re, pe, Ve, Yi, H, Pt, da, Dn, oe, He;
const Di = class Di {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    A(this, H);
    A(this, re);
    A(this, pe);
    A(this, Ve);
    A(this, Yi);
    k(this, re, t ?? Di.empty()), k(this, pe, i), k(this, Yi, n), k(this, Ve, wk(p(this, re), p(this, pe), r));
  }
  static empty() {
    return Ck();
  }
  static emptyCinematic() {
    return ad();
  }
  static emptySegment() {
    return od();
  }
  static migrateV3toV4(t) {
    return id(t);
  }
  static migrateV4toV5(t) {
    return rd(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(x, "cinematic"), { data: r, loadedHash: o } = Lk(i, { clone: foundry.utils.deepClone });
    return new Di(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(x, "cinematic");
    return Ik({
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
    return p(this, H, Pt).trigger;
  }
  get tracking() {
    return p(this, H, Pt).tracking;
  }
  get synchronized() {
    return p(this, H, Pt).synchronized ?? !1;
  }
  get activeCinematicName() {
    return p(this, pe);
  }
  // ── Segment accessors ────────────────────────────────────────────────
  get segments() {
    return p(this, H, Pt).segments;
  }
  get entry() {
    return p(this, H, Pt).entry;
  }
  get activeSegmentName() {
    return p(this, Ve);
  }
  get activeSegment() {
    var t;
    return ((t = p(this, H, Pt).segments) == null ? void 0 : t[p(this, Ve)]) ?? null;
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
    const n = Nk(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addCinematic(t) {
    const n = xk(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  removeCinematic(t) {
    const n = _k(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameCinematic(t, n) {
    const i = Dk(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return M(this, H, da).call(this, { trigger: t });
  }
  setTracking(t) {
    return M(this, H, da).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return M(this, H, da).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return M(this, H, Dn).call(this, { setup: t });
  }
  setLanding(t) {
    return M(this, H, Dn).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = kk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addSegment(t, n = null) {
    const i = Ok(p(this, re), p(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  removeSegment(t) {
    const n = Ak(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameSegment(t, n) {
    const i = Mk(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  setSegmentGate(t) {
    return M(this, H, Dn).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return M(this, H, Dn).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return M(this, H, Dn).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return M(this, H, Dn).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, H, Pt).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, eO, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, tO, t, n);
  }
  addAwait(t = -1, n = null) {
    return cm.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, nO, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, iO, t);
  }
  addTransitionTo(t = -1, n = null) {
    return cm.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, rO, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, oO, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, aO, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, sO, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, lO, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, cO, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, uO, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, dO, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, fO, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, mO, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, hO, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, gO, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, pO, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, yO, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, bO, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, re)), version: vO };
    await t.setFlag(x, "cinematic", n);
  }
  /** Returns the active cinematic's data (for validation/export). */
  toJSON() {
    return foundry.utils.deepClone(p(this, H, Pt));
  }
  /** Returns the entire v4 flag structure. */
  toFullJSON() {
    return foundry.utils.deepClone(p(this, re));
  }
};
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Yi = new WeakMap(), H = new WeakSet(), Pt = /* @__PURE__ */ s(function() {
  return p(this, re).cinematics[p(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
da = /* @__PURE__ */ s(function(t) {
  const n = Zk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, He).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
Dn = /* @__PURE__ */ s(function(t) {
  const n = vr(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
  return M(this, H, He).call(this, n);
}, "#cloneActiveSegment"), oe = /* @__PURE__ */ s(function(t, ...n) {
  return M(this, H, He).call(this, t(
    p(this, re),
    p(this, pe),
    p(this, Ve),
    ...n,
    { clone: foundry.utils.deepClone }
  ));
}, "#timelineAction"), He = /* @__PURE__ */ s(function(t) {
  return t ? new Di(t.data, {
    loadedHash: p(this, Yi),
    cinematicName: t.activeCinematicName ?? p(this, pe),
    segmentName: t.activeSegmentName ?? p(this, Ve)
  }) : this;
}, "#fromMutationResult"), s(Di, "CinematicState");
let fi = Di;
function TO({ state: e, mutate: t }) {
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
        callback: /* @__PURE__ */ s((n) => {
          var r, o, a, l;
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
            (l = (a = ui.notifications) == null ? void 0 : a.error) == null || l.call(a, `Import failed: ${c.message}`);
          }
        }, "callback")
      },
      cancel: { label: "Cancel" }
    },
    default: "import"
  }).render(!0);
}
s(TO, "showImportDialog");
function Ha(e, { state: t, mutate: n }) {
  const i = e === "setup" ? t.setup : t.landing, r = JSON.stringify(i ?? {}, null, 2);
  new Dialog({
    title: `Edit ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${At(r)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ s((o) => {
          var l, c;
          const a = o.find("#cinematic-json-edit").val();
          try {
            const u = JSON.parse(a);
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
s(Ha, "showEditJsonDialog");
function um(e, { selectedPath: t, state: n, mutate: i }) {
  const r = il(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, a = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${At(a)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ s((l) => {
          var u, d;
          const c = l.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(c), h = xn(t);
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
s(um, "showEditStepStateDialog");
function EO({ selectedPath: e, state: t, mutate: n }) {
  const i = xn(e);
  if (!i || i.type !== "timeline") return;
  const r = t.timeline[i.index];
  if (!(r != null && r.parallel)) return;
  const o = JSON.stringify(r.parallel.branches ?? [], null, 2);
  new Dialog({
    title: "Edit Parallel Branches",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON array of branch timelines:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem">${At(o)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ s((a) => {
          var c, u;
          const l = a.find("#cinematic-json-edit").val();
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
s(EO, "showEditParallelJsonDialog");
function SO({
  getState: e,
  getSelectedPath: t,
  getScene: n,
  getExpandedTweens: i,
  getInsertMenuState: r,
  mutate: o,
  setSelectedPath: a,
  render: l,
  switchCinematic: c,
  selectSegment: u,
  queueTweenChange: d,
  flushTweenChanges: f,
  flushTweenChangesImmediate: h,
  showInsertMenu: m,
  hideInsertMenu: g,
  save: y,
  play: T,
  resetTracking: b,
  exportJSON: E,
  validate: v,
  undo: S,
  redo: I,
  importJSON: C = /* @__PURE__ */ s(() => TO({ state: e(), mutate: o }), "importJSON")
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
    setSelectedPath: a,
    render: l,
    switchCinematic: c,
    selectSegment: u,
    addSegment: /* @__PURE__ */ s((L) => o((O) => O.addSegment(L, O.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ s((L) => o((O) => O.removeSegment(L)), "removeSegment"),
    renameSegment: /* @__PURE__ */ s((L, O) => o((N) => N.renameSegment(L, O)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ s((L) => o((O) => O.setSegmentGate(L)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ s((L) => o((O) => O.setSegmentNext(L)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: xn,
    getEntryAtPath: /* @__PURE__ */ s((L) => il(L, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: y,
    play: T,
    resetTracking: b,
    exportJSON: E,
    validate: v,
    importJSON: C,
    undo: S,
    redo: I
  };
}
s(SO, "createCinematicEditorEventContext");
var ti, vo, To, Wt, xs, iy;
const jd = class jd {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    A(this, xs);
    A(this, ti);
    A(this, vo);
    A(this, To);
    A(this, Wt, null);
    k(this, ti, t), k(this, vo, n), k(this, To, i);
  }
  bind() {
    var t;
    p(this, Wt) || !((t = p(this, ti)) != null && t.addEventListener) || (k(this, Wt, (n) => M(this, xs, iy).call(this, n)), p(this, ti).addEventListener("keydown", p(this, Wt)));
  }
  dispose() {
    var t, n;
    p(this, Wt) && ((n = (t = p(this, ti)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", p(this, Wt)), k(this, Wt, null));
  }
};
ti = new WeakMap(), vo = new WeakMap(), To = new WeakMap(), Wt = new WeakMap(), xs = new WeakSet(), iy = /* @__PURE__ */ s(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = p(this, vo)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = p(this, To)) == null || i.call(this)));
}, "#handleKeydown"), s(jd, "EditorKeyboardShortcutController");
let Gc = jd;
function CO(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = xn(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = il(t, e);
    if (!o) return { state: e, applied: !1 };
    const a = (o.tweens ?? []).map((l, c) => c === n ? { ...l, ...i } : l);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: a }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
s(CO, "applyTweenChangeToState");
var Te, _e, Eo;
const Vd = class Vd {
  constructor(t = 50) {
    A(this, Te, []);
    A(this, _e, -1);
    A(this, Eo);
    k(this, Eo, t);
  }
  get canUndo() {
    return p(this, _e) >= 0;
  }
  get canRedo() {
    return p(this, _e) < p(this, Te).length - 2;
  }
  reset() {
    k(this, Te, []), k(this, _e, -1);
  }
  record(t) {
    k(this, Te, p(this, Te).slice(0, p(this, _e) + 1)), p(this, Te).push(t), p(this, Te).length > p(this, Eo) && p(this, Te).shift(), k(this, _e, p(this, Te).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    p(this, _e) === p(this, Te).length - 1 && p(this, Te).push(t);
    const n = p(this, Te)[p(this, _e)];
    return fl(this, _e)._--, n;
  }
  redo() {
    return this.canRedo ? (fl(this, _e)._++, p(this, Te)[p(this, _e) + 1]) : null;
  }
};
Te = new WeakMap(), _e = new WeakMap(), Eo = new WeakMap(), s(Vd, "EditorHistoryStack");
let zc = Vd;
var at, fn, So, Co, wo, Lo;
const Wd = class Wd {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    A(this, at, null);
    A(this, fn, null);
    A(this, So);
    A(this, Co);
    A(this, wo);
    A(this, Lo);
    k(this, So, t), k(this, Co, n), k(this, wo, i), k(this, Lo, r);
  }
  get hasPending() {
    return p(this, at) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (k(this, at, {
      ...p(this, at) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = p(this, at)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), k(this, fn, p(this, Co).call(this, () => {
      k(this, fn, null), this.flush();
    }, p(this, So))));
  }
  flush() {
    var n;
    if (!p(this, at)) return null;
    const t = p(this, at);
    return k(this, at, null), (n = p(this, Lo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    p(this, fn) !== null && (p(this, wo).call(this, p(this, fn)), k(this, fn, null));
  }
  dispose() {
    this.cancelTimer(), k(this, at, null);
  }
};
at = new WeakMap(), fn = new WeakMap(), So = new WeakMap(), Co = new WeakMap(), wo = new WeakMap(), Lo = new WeakMap(), s(Wd, "EditorTweenChangeBuffer");
let Yc = Wd;
function ry(e) {
  return Math.max(500, e.duration ?? 500);
}
s(ry, "computeStepDuration");
function wO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const a of r)
      o += oy(a);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
s(wO, "computeParallelDuration");
function oy(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? wO(e) : ry(e);
}
s(oy, "computeTimelineEntryDuration");
function sd(e = []) {
  return e.reduce((t, n) => t + oy(n), 0);
}
s(sd, "computeTotalDuration");
function LO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
s(LO, "formatDuration");
function IO(e, t) {
  var m, g, y, T;
  const n = e.segments ?? {}, i = e.entry ?? "main", r = Object.keys(n);
  if (r.length === 0)
    return { nodes: [], edges: [], totalWidthPx: 0 };
  const o = /* @__PURE__ */ new Set(), a = [];
  let l = i;
  for (; l && typeof l == "string" && n[l] && !o.has(l); )
    o.add(l), a.push(l), l = n[l].next;
  for (const b of r)
    o.has(b) || a.push(b);
  const c = [];
  let u = tm;
  for (const b of a) {
    const E = n[b], v = sd(E.timeline ?? []), S = LO(v), I = b === i, C = b === t, L = !o.has(b), O = lk;
    c.push({
      name: b,
      durationMs: v,
      durationLabel: S,
      isEntry: I,
      isActive: C,
      isOrphan: L,
      leftPx: u,
      widthPx: O,
      hasGate: !!E.gate,
      gateEvent: ((m = E.gate) == null ? void 0 : m.event) ?? null
    }), u += O + em;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of a) {
    const E = n[b];
    if (!E.next) continue;
    const v = typeof E.next == "string" ? E.next : (g = E.next) == null ? void 0 : g.segment;
    if (!v) continue;
    const S = f.get(b), I = f.get(v);
    if (!S || !I) continue;
    const C = n[v], L = ((y = C == null ? void 0 : C.gate) == null ? void 0 : y.event) ?? null, O = typeof E.next == "object" && ((T = E.next) == null ? void 0 : T.scene);
    d.push({
      fromName: b,
      toName: v,
      gateLabel: L,
      isCrossScene: O,
      fromRightPx: S.leftPx + S.widthPx,
      toLeftPx: I.leftPx
    });
  }
  const h = u - em + tm;
  return { nodes: c, edges: d, totalWidthPx: h };
}
s(IO, "computeSegmentGraph");
function kO(e) {
  return { stepDuration: ry(e), detachOverflow: 0 };
}
s(kO, "computeStepDurations");
function OO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
s(OO, "computeSwimlaneScale");
function AO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
s(AO, "deriveStepLabel");
function ay({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(sk, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
s(ay, "createDelayBlock");
function sy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Ra, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Ra / 2 }
  };
}
s(sy, "createEmitBlock");
function ly({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Ra, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
s(ly, "createStopSoundBlock");
function Ba({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const a = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? Ra : l > 0 ? Math.max(qc, l * n) : qc, u = (e.sound.loop ?? !1) && l <= 0 && !o;
  return {
    type: "sound",
    leftPx: t,
    widthPx: c,
    label: a,
    entryPath: i,
    selected: r,
    ...u ? { hasTrailingArrow: u } : {},
    ...o ? { isMarker: !0 } : {}
  };
}
s(Ba, "createSoundBlock");
function cy({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = kO(e), a = Math.max(ak, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: a, label: AO(e), entryPath: i, selected: r },
    widthPx: a
  };
}
s(cy, "createStepBlock");
function MO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var a, l;
  const r = ((a = e.await) == null ? void 0 : a.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: kl,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((l = e.await) == null ? void 0 : l.event) === "signal" ? { signal: e.await.signal, centerPx: t + kl / 2 } : null,
    widthPx: kl
  };
}
s(MO, "createAwaitBlock");
function NO(e, t, n, i, r) {
  const o = [], a = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = ay({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: y } = MO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += y;
    } else if (d.emit != null) {
      const { block: m, signal: g } = sy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), a.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Ba({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Ba({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(ly({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = cy({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: a, awaits: l };
}
s(NO, "computeBranchLane");
function xO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const a = Ba({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
  let l = !1;
  for (const c of e)
    if (c.rightEdgePx <= n) {
      c.blocks.push(a), c.rightEdgePx = n + a.widthPx, l = !0;
      break;
    }
  l || e.push({
    label: "♫ F&F",
    blocks: [a],
    rightEdgePx: n + a.widthPx
  });
}
s(xO, "packFireAndForgetSound");
function _O(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = dm(n.laneIndex) + Cn / 2, a = i.centerPx, l = dm(i.laneIndex) + Cn / 2, c = l - o, u = (r + a) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${a} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
s(_O, "computeSignalArcs");
function DO(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const a = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: Hr + o * t, label: a });
  }
  return n;
}
s(DO, "computeTimeMarkers");
function PO(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, a = Rr + Cn / 2;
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
    t.push({ leftPx: o, topPx: a, insertIndex: l, lane: "main", isEnd: c });
  }
  return t;
}
s(PO, "computeInsertionPoints");
function FO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const a = o.leftPx, l = Rr + Cn, c = Rr + (1 + r) * Cn + Cn / 2;
      n.push({ x: a, y1: l, y2: c });
    }
  }
  return n;
}
s(FO, "computeFireAndForgetConnectors");
function dm(e) {
  return Rr + e * Cn;
}
s(dm, "laneIndexToY");
function $O(e, { selectedPath: t, windowWidth: n }) {
  const i = sd(e), r = n - 70 - 100, o = OO(i, r), a = [], l = [], c = { emits: [], awaits: [] }, u = [];
  a.push({
    type: "setup",
    leftPx: 0,
    widthPx: Hr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = Hr;
  for (let m = 0; m < e.length; m++) {
    const g = RO({
      entry: e[m],
      index: m,
      cursorPx: d,
      scale: o,
      selectedPath: t,
      subLaneGroups: l,
      signals: c,
      fafLanes: u
    });
    g.block && a.push(g.block), d += g.advancePx;
  }
  a.push({
    type: "landing",
    leftPx: d,
    widthPx: Zf,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Zf;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: a,
    subLanes: f,
    signalArcs: _O(c),
    fafConnectors: FO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: DO(i, o),
    insertionPoints: PO(a),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: Rr + (1 + f.length) * Cn,
    totalDurationMs: i
  };
}
s($O, "computeLanes");
function RO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  subLaneGroups: o,
  signals: a,
  fafLanes: l
}) {
  const c = `timeline.${t}`, u = r === c;
  if (e.delay != null) {
    const { block: h, widthPx: m } = ay({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = sy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return a.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return HO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: ly({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return BO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: a
    });
  const { block: d, widthPx: f } = cy({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
s(RO, "layoutTimelineEntry");
function HO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return xO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Ba({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
s(HO, "layoutSoundEntry");
function BO({
  entry: e,
  index: t,
  cursorPx: n,
  scale: i,
  selectedPath: r,
  selected: o,
  subLaneGroups: a,
  signals: l
}) {
  const c = e.parallel.branches ?? [], u = [];
  let d = 0;
  for (let h = 0; h < c.length; h++) {
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: y, emits: T, awaits: b } = NO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, y);
    const E = a.length * 10 + h + 1;
    for (const v of T) l.emits.push({ ...v, laneIndex: E });
    for (const v of b) l.awaits.push({ ...v, laneIndex: E });
  }
  const f = Math.max(qc, d);
  return a.push({ parallelEntryIndex: t, startPx: n, lanes: u }), {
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
s(BO, "layoutParallelEntry");
function qO({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: a = !1,
  windowWidth: l = 1100
}) {
  const c = IO(t, t.activeSegmentName), u = $O(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? Sk(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, y = t.activeSegment, T = (y == null ? void 0 : y.gate) ?? null, b = (y == null ? void 0 : y.next) ?? null, E = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
  return {
    // Toolbar
    sceneName: (e == null ? void 0 : e.name) ?? "No scene",
    dirty: r,
    canUndo: o,
    canRedo: a,
    // Cinematic selector
    cinematicNames: f,
    activeCinematicName: h,
    cinematicOptions: f.map((v) => ({
      value: v,
      label: v,
      selected: v === h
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
    activeSegmentGate: T,
    activeSegmentNext: E,
    activeSegmentSetupCount: Object.keys((y == null ? void 0 : y.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((y == null ? void 0 : y.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: ck.map((v) => ({
      ...v,
      selected: v.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: fk(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
s(qO, "buildCinematicEditorContext");
var ih, mn, wn, fa, uy;
const Qe = class Qe extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    A(this, wn);
    A(this, mn, null);
    k(this, mn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, a;
    const n = p(this, wn, fa), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, mn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((a = p(this, mn)) == null ? void 0 : a.name) ?? "No scene",
      users: i.map((l) => ({
        ...l,
        statusLabel: l.seen ? "Seen" : "Not seen",
        statusClass: l.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((l) => l.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, wn, uy).call(this);
  }
};
mn = new WeakMap(), wn = new WeakSet(), fa = /* @__PURE__ */ s(function() {
  var n, i;
  return (i = (n = game.modules.get(x)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), uy = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const a = o.dataset.userId;
      if (!a) return;
      const l = p(this, wn, fa);
      l != null && l.resetForUser && (await l.resetForUser((c = p(this, mn)) == null ? void 0 : c.id, a), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var a;
    const o = p(this, wn, fa);
    o != null && o.resetForAll && (await o.resetForAll((a = p(this, mn)) == null ? void 0 : a.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), s(Qe, "CinematicTrackingApplication"), U(Qe, "APP_ID", `${x}-cinematic-tracking`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((ih = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : ih.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
)), U(Qe, "PARTS", {
  content: {
    template: `modules/${x}/templates/cinematic-tracking.html`
  }
});
let Kc = Qe;
function UO(e, t) {
  var n, i, r, o, a, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (a = e.querySelector("[data-action='undo']")) == null || a.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new Kc({ scene: t.scene }).render(!0);
  });
}
s(UO, "bindToolbarEvents");
function jO(e, t) {
  var n, i, r, o;
  (n = e.querySelector("[data-action='change-cinematic']")) == null || n.addEventListener("change", (a) => {
    t.flushTweenChanges(), t.switchCinematic(a.target.value);
  }), (i = e.querySelector("[data-action='add-cinematic']")) == null || i.addEventListener("click", () => {
    new Dialog({
      title: "New Cinematic",
      content: '<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-new-name" type="text" style="flex:1" placeholder="intro" /></label>',
      buttons: {
        ok: {
          label: "Create",
          callback: /* @__PURE__ */ s((a) => {
            var c, u, d, f, h, m, g;
            const l = (c = a.find("#cinematic-new-name").val()) == null ? void 0 : c.trim();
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
          callback: /* @__PURE__ */ s(() => {
            t.setSelectedPath(null), t.mutate((d) => d.removeCinematic(l));
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "cancel"
    }).render(!0);
  }), (o = e.querySelector("[data-action='rename-cinematic']")) == null || o.addEventListener("click", () => {
    const a = t.state.activeCinematicName;
    new Dialog({
      title: "Rename Cinematic",
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${At(a)}" /></label>`,
      buttons: {
        ok: {
          label: "Rename",
          callback: /* @__PURE__ */ s((l) => {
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
            if (c !== a) {
              if (t.state.listCinematicNames().includes(c)) {
                (y = (g = ui.notifications) == null ? void 0 : g.warn) == null || y.call(g, "Name already exists.");
                return;
              }
              t.mutate((T) => T.renameCinematic(a, c));
            }
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  });
}
s(jO, "bindCinematicSelectorEvents");
function VO(e, t) {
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
      const a = i.dataset.entryPath;
      if (n && n !== a) {
        const l = sm(n), c = sm(a);
        l != null && c != null && (t.selectedPath === n && t.setSelectedPath(a), t.mutate((u) => u.moveEntry(l, c)));
      }
      n = null;
    }), i.addEventListener("dragend", () => {
      i.classList.remove("dragging"), n = null;
    }));
  }), e.querySelectorAll("[data-action='show-insert-menu']").forEach((i) => {
    i.addEventListener("click", (r) => {
      r.stopPropagation();
      const o = Number(i.dataset.insertIndex), a = i.dataset.lane;
      t.showInsertMenu(i, o, a);
    });
  }), e.querySelectorAll("[data-action='insert-entry']").forEach((i) => {
    i.addEventListener("click", () => {
      if (!t.insertMenuState) return;
      const r = i.dataset.insertType, { insertIndex: o } = t.insertMenuState;
      switch (r) {
        case "step":
          t.mutate((a) => a.addStep(o));
          break;
        case "delay":
          t.mutate((a) => a.addDelay(o));
          break;
        case "emit":
          t.mutate((a) => a.addEmit(o));
          break;
        case "parallel":
          t.mutate((a) => a.addParallel(o));
          break;
        case "sound":
          t.mutate((a) => a.addSound(o));
          break;
        case "stopSound":
          t.mutate((a) => a.addStopSound(o));
          break;
      }
      t.hideInsertMenu();
    });
  }), document.addEventListener("click", (i) => {
    t.insertMenuState && !i.target.closest(".cinematic-editor__insert-menu") && !i.target.closest("[data-action='show-insert-menu']") && t.hideInsertMenu();
  });
}
s(VO, "bindSwimlaneEvents");
function WO(e, t) {
  var n, i, r, o, a, l, c, u, d, f, h;
  (n = e.querySelector("[data-action='delete-entry']")) == null || n.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    m && (m.type === "timeline" ? (t.mutate((g) => g.removeEntry(m.index)), t.setSelectedPath(null)) : m.type === "branch" && (t.mutate((g) => g.removeBranchEntry(m.index, m.branchIndex, m.branchEntryIndex)), t.setSelectedPath(null)));
  }), (i = e.querySelector("[data-action='step-duration']")) == null || i.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((T) => T.updateStepDuration(g.index, y)) : g.type === "branch" && t.mutate((T) => T.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { duration: Math.max(0, y) }));
  }), (r = e.querySelector("[data-action='add-tween']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (m) {
      if (m.type === "timeline")
        t.mutate((g) => g.addTween(m.index));
      else if (m.type === "branch") {
        const g = t.getEntryAtPath(t.selectedPath);
        if (!g) return;
        const y = { type: "tile-prop", target: "", attribute: "alpha", value: 1 }, T = [...g.tweens ?? [], y];
        t.mutate((b) => b.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { tweens: T }));
      }
    }
  }), (o = e.querySelector("[data-action='change-delay']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((T) => T.updateEntry(g.index, { delay: y })) : g.type === "branch" && t.mutate((T) => T.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { delay: y }));
  }), (a = e.querySelector("[data-action='edit-setup']")) == null || a.addEventListener("click", () => {
    Ha("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Ha("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    um("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    um("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
s(WO, "bindDetailPanelEvents");
function fm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
s(fm, "createPlaceablePickerState");
function GO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Jp(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
s(GO, "addTagSelectorToPickerState");
function zO(e, t) {
  const n = fy(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
s(zO, "addIdSelectorToPickerState");
function YO(e, t) {
  const n = fy(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
s(YO, "toggleIdSelectorInPickerState");
function KO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
s(KO, "removePickerSelectionAt");
function dy(e, t = Mn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = Qu(i);
    if (r.type === "id") {
      n.add(r.value);
      continue;
    }
    const o = t(i);
    if (o != null && o.placeables)
      for (const { doc: a } of o.placeables)
        a != null && a.id && n.add(a.id);
  }
  return n;
}
s(dy, "getPickerSelectedIds");
function JO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = Mn
}) {
  const i = dy(e.selections, n), r = t.map((o, a) => {
    var d, f;
    const l = o.document, c = l.id, u = (d = l.texture) != null && d.src ? l.texture.src.split("/").pop().replace(/\.[^.]+$/, "") : `Tile ${a + 1}`;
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
s(JO, "createPlaceablePickerViewModel");
function XO({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
  const r = typeof e == "string" ? e.trim() : "";
  if (!r) return "";
  const o = r.split(",").map((c) => c.trim()).filter(Boolean);
  if (o.length === 0) return "";
  if (!n) return "Tagger not available";
  const a = n.getByTag(o, {
    sceneId: i,
    matchAny: t === "any"
  });
  return `${(a == null ? void 0 : a.length) ?? 0} matching placeable(s)`;
}
s(XO, "getTagPreviewMessage");
function fy(e) {
  return e ? `id:${e}` : "";
}
s(fy, "buildIdSelector");
function QO({
  root: e,
  state: t,
  render: n,
  togglePickMode: i,
  apply: r,
  cancel: o,
  highlightController: a,
  getTagger: l,
  getSceneId: c
}) {
  var f, h, m, g;
  if (!(e instanceof HTMLElement)) return;
  const u = e.querySelector("[data-role='tag-input']"), d = e.querySelector("[data-role='tag-mode']");
  d == null || d.addEventListener("change", (y) => {
    t.tagMode = y.target.value;
  }), u == null || u.addEventListener("input", () => {
    ZO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (y) => {
    y.key === "Enter" && (y.preventDefault(), mm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    mm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((y) => {
    y.addEventListener("click", () => {
      const T = y.dataset.docId;
      T && YO(t, T) && n();
    }), y.addEventListener("mouseenter", () => {
      const T = y.dataset.docId;
      T && a.hoverByDocumentId(T);
    }), y.addEventListener("mouseleave", () => {
      a.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((y) => {
    y.addEventListener("click", () => {
      const T = Number(y.dataset.selectionIndex);
      KO(t, T) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
s(QO, "bindPlaceablePickerEvents");
function mm({ root: e, state: t, render: n }) {
  var a;
  const i = e.querySelector("[data-role='tag-input']"), r = (a = i == null ? void 0 : i.value) == null ? void 0 : a.trim(), o = GO(t, r);
  i && (i.value = ""), o && n();
}
s(mm, "addTagSelector");
function ZO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = XO({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
s(ZO, "updateTagPreview");
const eA = {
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
function tA(e = {}, t = eA) {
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
s(tA, "resolveHighlightStyle");
function nA(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = tA(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, a = iA(e, r, i);
  e.addChild(a), o.border = a;
  const l = oA(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = rA(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
s(nA, "createHighlightEntry");
function my(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (hm(e.border), e.border = null), e.sprite && (hm(e.sprite), e.sprite = null));
}
s(my, "destroyHighlightEntry");
function iA(e, t, n) {
  var a, l;
  const i = ((a = e.document) == null ? void 0 : a.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
s(iA, "createBorderGraphic");
function rA(e, t) {
  const n = {
    elapsed: 0,
    fn: /* @__PURE__ */ s((i) => {
      n.elapsed += i;
      const r = (Math.sin(n.elapsed * 0.05) + 1) / 2;
      e.border && (e.border.alpha = t.borderAlpha * (0.4 + 0.6 * r)), e.sprite && (e.sprite.alpha = t.spriteAlpha * (0.5 + 0.5 * r));
    }, "fn")
  };
  return n;
}
s(rA, "createPulseData");
function oA(e, t, n) {
  var o, a;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((a = n == null ? void 0 : n.Sprite) != null && a.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
s(oA, "createTintSprite");
function hm(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
s(hm, "removeAndDestroy");
const Br = /* @__PURE__ */ new WeakMap(), qa = /* @__PURE__ */ new Set();
function Ua(e, t = {}) {
  if (!e) return !1;
  or(e);
  const n = nA(e, t);
  return n ? (Br.set(e, n), qa.add(n), !0) : !1;
}
s(Ua, "addHighlight");
function or(e) {
  if (!e) return;
  const t = Br.get(e);
  t && (my(t), qa.delete(t), Br.delete(e));
}
s(or, "removeHighlight");
function hy(e) {
  return Br.has(e);
}
s(hy, "hasHighlight");
function gy() {
  for (const e of qa)
    my(e), Br.delete(e.placeable);
  qa.clear();
}
s(gy, "clearAllHighlights");
function aA({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = Mn
}) {
  let i = null;
  const r = /* @__PURE__ */ s(() => {
    var d;
    const c = dy(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, y = hy(f);
      m && !g && !y ? Ua(f, { mode: "selected" }) : !m && y && !g && or(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ s((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, Ua(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ s(() => {
      i && (or(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ s(() => {
      i = null, gy();
    }, "clearAll")
  };
}
s(aA, "createPlaceablePickerHighlightController");
let gm = null, Si = null;
async function sA() {
  return gm ?? (gm = Promise.resolve().then(() => bv).then((e) => (Si = e, e))), gm;
}
s(sA, "loadPickModeApi");
function Go() {
  var e;
  (e = Si == null ? void 0 : Si.cancelPickMode) == null || e.call(Si);
}
s(Go, "cancelLoadedPickMode");
var rh, Et, Ie, Io, ko, De, Gt, xt, py, yy, by, vy;
const Be = class Be extends $e(Fe) {
  /**
   * @param {object} options
   * @param {string[]} [options.selections]  Initial selections
   * @param {string} [options.placeableType]  "Tile", "Token", etc.
   * @param {(selectors: string[]) => void} [options.onApply]
   * @param {() => void} [options.onCancel]
   */
  constructor(n = {}) {
    super(n);
    A(this, xt);
    /** @type {{selections: string[], placeableType: string, tagMode: string}} */
    A(this, Et, fm());
    /** @type {boolean} Whether pick mode is active. */
    A(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    A(this, Io, null);
    /** @type {(() => void) | null} */
    A(this, ko, null);
    /** @type {Promise resolve function for the open() API. */
    A(this, De, null);
    A(this, Gt, null);
    k(this, Et, fm(n)), k(this, Io, n.onApply ?? null), k(this, ko, n.onCancel ?? null), k(this, Gt, aA({
      getSelections: /* @__PURE__ */ s(() => p(this, Et).selections, "getSelections"),
      getTilePlaceables: /* @__PURE__ */ s(() => {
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
      ...JO({
        state: p(this, Et),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: Mn
      }),
      pickModeActive: p(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), QO({
      root: this.element,
      state: p(this, Et),
      render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ s(() => M(this, xt, py).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ s(() => M(this, xt, by).call(this), "apply"),
      cancel: /* @__PURE__ */ s(() => M(this, xt, vy).call(this), "cancel"),
      highlightController: p(this, Gt),
      getTagger: /* @__PURE__ */ s(() => {
        var r;
        return window.Tagger ?? ((r = game.modules.get("tagger")) == null ? void 0 : r.api);
      }, "getTagger"),
      getSceneId: /* @__PURE__ */ s(() => {
        var r;
        return (r = canvas.scene) == null ? void 0 : r.id;
      }, "getSceneId")
    }), p(this, Gt).refreshSelectionHighlights();
  }
  async _onClose(n) {
    return p(this, Ie) && (Go(), k(this, Ie, !1)), p(this, Gt).clearAll(), p(this, De) && (p(this, De).call(this, null), k(this, De, null)), super._onClose(n);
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
      const r = new Be({
        ...n,
        onApply: /* @__PURE__ */ s((o) => i(o), "onApply"),
        onCancel: /* @__PURE__ */ s(() => i(null), "onCancel")
      });
      k(r, De, i), r.render(!0);
    });
  }
};
Et = new WeakMap(), Ie = new WeakMap(), Io = new WeakMap(), ko = new WeakMap(), De = new WeakMap(), Gt = new WeakMap(), xt = new WeakSet(), py = /* @__PURE__ */ s(async function() {
  if (p(this, Ie)) {
    Go(), k(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await sA();
  k(this, Ie, !0), n({
    placeableType: p(this, Et).placeableType,
    onPick: /* @__PURE__ */ s((i) => {
      M(this, xt, yy).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ s(() => {
      k(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), yy = /* @__PURE__ */ s(function(n) {
  zO(p(this, Et), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
by = /* @__PURE__ */ s(function() {
  var i;
  p(this, Ie) && (Go(), k(this, Ie, !1)), p(this, Gt).clearAll();
  const n = [...p(this, Et).selections];
  (i = p(this, Io)) == null || i.call(this, n), p(this, De) && (p(this, De).call(this, n), k(this, De, null)), this.close({ force: !0 });
}, "#doApply"), vy = /* @__PURE__ */ s(function() {
  var n;
  p(this, Ie) && (Go(), k(this, Ie, !1)), p(this, Gt).clearAll(), (n = p(this, ko)) == null || n.call(this), p(this, De) && (p(this, De).call(this, null), k(this, De, null)), this.close({ force: !0 });
}, "#doCancel"), s(Be, "PlaceablePickerApplication"), U(Be, "APP_ID", `${x}-placeable-picker`), U(Be, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Be, Be, "DEFAULT_OPTIONS"),
  {
    id: Be.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((rh = te(Be, Be, "DEFAULT_OPTIONS")) == null ? void 0 : rh.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
)), U(Be, "PARTS", {
  content: {
    template: `modules/${x}/templates/placeable-picker.html`
  }
});
let ja = Be;
function lA(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), a = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", l = a ? [a] : [], c = await ja.open({ selections: l });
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
          const a = (o.tweens ?? []).filter((l, c) => c !== i);
          t.mutate((l) => l.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: a }));
        }
      }
    });
  }), e.querySelectorAll(".cinematic-editor__tween-card-body").forEach((n) => {
    const i = Number(n.dataset.tweenIndex);
    n.querySelectorAll("[data-field]").forEach((r) => {
      const o = r.dataset.field, a = r.tagName === "SELECT" || r.type === "checkbox" ? "change" : "input";
      r.addEventListener(a, () => {
        let l;
        if (r.type === "checkbox" ? l = r.checked : o === "x" || o === "y" || o === "scale" || o === "toAlpha" ? l = r.value.trim() === "" ? "" : Number(r.value) || 0 : o === "value" && !Number.isNaN(Number(r.value)) && r.value.trim() !== "" ? l = Number(r.value) : l = r.value, o === "type") {
          const c = Qp[l], u = { type: l };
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
s(lA, "bindTweenFieldEvents");
function cA(e, t) {
  var i, r, o, a, l, c, u, d, f, h;
  function n(m, g, y) {
    m.type === "timeline" ? t.mutate((T) => T.updateEntry(m.index, { sound: y })) : m.type === "branch" && t.mutate((T) => T.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { sound: y }));
  }
  s(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    if (!(y != null && y.sound)) return;
    const T = m.target.value, b = { ...y.sound, src: T };
    b.id || (b.id = im(T));
    const E = await rm(T);
    E > 0 && (b.duration = E), n(g, y, b);
  }), (r = e.querySelector("[data-action='pick-sound-src']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (!m) return;
    const g = t.getEntryAtPath(t.selectedPath);
    if (!(g != null && g.sound)) return;
    new FilePicker({
      type: "audio",
      current: g.sound.src || "",
      callback: /* @__PURE__ */ s(async (T) => {
        const b = { ...g.sound, src: T };
        b.id || (b.id = im(T));
        const E = await rm(T);
        E > 0 && (b.duration = E), n(m, g, b);
      }, "callback")
    }).render(!0);
  }), (o = e.querySelector("[data-action='change-sound-id']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    y != null && y.sound && n(g, y, { ...y.sound, id: m.target.value || void 0 });
  }), (a = e.querySelector("[data-action='change-sound-volume']")) == null || a.addEventListener("input", (m) => {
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
s(cA, "bindSoundFieldEvents");
function uA(e, t) {
  var n, i, r, o, a;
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
  }), (a = e.querySelector("[data-action='add-branch']")) == null || a.addEventListener("click", () => {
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
s(uA, "bindSpecialEntryEvents");
function dA(e, t) {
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
            callback: /* @__PURE__ */ s((o) => {
              var a;
              return r((a = o.find("#seg-name").val()) == null ? void 0 : a.trim());
            }, "callback")
          },
          cancel: { label: "Cancel", callback: /* @__PURE__ */ s(() => r(null), "callback") }
        },
        default: "ok",
        close: /* @__PURE__ */ s(() => r(null), "close")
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
      const o = await new Promise((a) => {
        new Dialog({
          title: "Rename Segment",
          content: `<label style="font-size:0.82rem">New name:<input type="text" id="seg-name" value="${r}" style="width:100%;margin-top:0.3rem" /></label>`,
          buttons: {
            ok: {
              label: "Rename",
              callback: /* @__PURE__ */ s((l) => {
                var c;
                return a((c = l.find("#seg-name").val()) == null ? void 0 : c.trim());
              }, "callback")
            },
            cancel: { label: "Cancel", callback: /* @__PURE__ */ s(() => a(null), "callback") }
          },
          default: "ok",
          close: /* @__PURE__ */ s(() => a(null), "close")
        }).render(!0);
      });
      o && o !== r && t.renameSegment(r, o);
    });
  });
}
s(dA, "bindSegmentGraphEvents");
function fA(e, t) {
  var n, i, r, o, a, l, c;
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
    const { enterPickMode: d } = await Promise.resolve().then(() => bv);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ s((h) => {
        var y, T;
        const m = (T = (y = h.flags) == null ? void 0 : y.tagger) == null ? void 0 : T.tags, g = m != null && m.length ? `tag:${m[0]}` : `id:${h.id}`;
        t.setSegmentGate({ ...u, target: g });
      }, "onPick")
    });
  });
  for (const [u, d] of [["change-gate-anim-idle", "idle"], ["change-gate-anim-hover", "hover"], ["change-gate-anim-dim", "dim"]])
    (o = e.querySelector(`[data-action='${u}']`)) == null || o.addEventListener("change", (f) => {
      var b;
      const h = (b = t.state.activeSegment) == null ? void 0 : b.gate;
      if (!h) return;
      const m = f.target.value.trim(), g = m ? m.split(",").map((E) => E.trim()).filter(Boolean) : void 0, y = { ...h.animation ?? {} };
      g != null && g.length ? y[d] = g.length === 1 ? g[0] : g : delete y[d];
      const T = { ...h, animation: Object.keys(y).length ? y : void 0 };
      T.animation || delete T.animation, t.setSegmentGate(T);
    });
  (a = e.querySelector("[data-action='change-segment-next']")) == null || a.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (l = e.querySelector("[data-action='edit-segment-setup']")) == null || l.addEventListener("click", () => {
    Ha("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Ha("landing", { state: t.state, mutate: t.mutate });
  });
}
s(fA, "bindSegmentDetailEvents");
function mA(e, t) {
  e instanceof HTMLElement && (UO(e, t), jO(e, t), dA(e, t), VO(e, t), WO(e, t), lA(e, t), cA(e, t), uA(e, t), fA(e, t));
}
s(mA, "bindCinematicEditorEvents");
const hA = Object.freeze([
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
]), gA = Object.freeze(
  hA.map((e) => `modules/${x}/templates/cinematic-editor/${e}.html`)
);
let pm = null;
async function pA(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (pm ?? (pm = t(gA)), await pm);
}
s(pA, "ensureCinematicEditorPartialsLoaded");
const yA = P("cinematic.editor");
var oh, St, J, st, hn, Ct, zt, ye, Ki, ni, ii, Ji, z, Ty, Ey, Sy, Cy, Xc, Qc, wy, Zc, Ly, Iy, ky, Oy, Ay;
const Ze = class Ze extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    A(this, z);
    A(this, St, null);
    A(this, J, null);
    A(this, st, null);
    A(this, hn, /* @__PURE__ */ new Set());
    A(this, Ct, !1);
    A(this, zt, new zc(50));
    A(this, ye, new Yc({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ s((n) => {
        const i = CO(p(this, J), n);
        i.applied && (k(this, J, i.state), k(this, Ct, !0));
      }, "onFlush")
    }));
    A(this, Ki, null);
    A(this, ni, null);
    A(this, ii, null);
    A(this, Ji, null);
    k(this, St, n.scene ?? canvas.scene ?? null), k(this, J, fi.fromScene(p(this, St))), k(this, Ki, new Gc({
      target: document,
      onUndo: /* @__PURE__ */ s(() => M(this, z, Xc).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ s(() => M(this, z, Qc).call(this), "onRedo")
    })), k(this, ni, new Wc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot")
    })), k(this, ii, new Uc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ s(() => p(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ s((i) => {
        k(this, J, p(this, J).switchSegment(i)), k(this, st, null), p(this, hn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), k(this, Ji, new Vc({
      getApi: /* @__PURE__ */ s(() => {
        var i, r;
        return (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ s((i) => M(this, z, Ay).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await pA(), qO({
      scene: p(this, St),
      state: p(this, J),
      selectedPath: p(this, st),
      expandedTweens: p(this, hn),
      dirty: p(this, Ct),
      canUndo: p(this, z, Sy),
      canRedo: p(this, z, Cy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), mA(this.element, M(this, z, Ty).call(this)), p(this, Ji).bind(), p(this, ii).restoreAfterRender(), p(this, Ki).bind();
  }
  async close(n = {}) {
    if ((await ek({
      dirty: p(this, Ct),
      force: n.force,
      flushPending: /* @__PURE__ */ s(() => {
        p(this, ye).hasPending && p(this, ye).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ s(() => M(this, z, Zc).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return p(this, ye).dispose(), p(this, Ki).dispose(), p(this, Ji).dispose(), p(this, ii).dispose(), super._onClose(n);
  }
};
St = new WeakMap(), J = new WeakMap(), st = new WeakMap(), hn = new WeakMap(), Ct = new WeakMap(), zt = new WeakMap(), ye = new WeakMap(), Ki = new WeakMap(), ni = new WeakMap(), ii = new WeakMap(), Ji = new WeakMap(), z = new WeakSet(), Ty = /* @__PURE__ */ s(function() {
  return SO({
    getState: /* @__PURE__ */ s(() => p(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ s(() => p(this, st), "getSelectedPath"),
    getScene: /* @__PURE__ */ s(() => p(this, St), "getScene"),
    getExpandedTweens: /* @__PURE__ */ s(() => p(this, hn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ s(() => p(this, ni).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ s((n) => M(this, z, Ey).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ s((n) => {
      k(this, st, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), k(this, J, p(this, J).switchCinematic(n)), k(this, st, null), p(this, hn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), k(this, J, p(this, J).switchSegment(n)), k(this, st, null), p(this, hn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ s((n, i) => M(this, z, wy).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ s(() => {
      p(this, ye).cancelTimer(), p(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ s((n, i, r) => p(this, ni).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ s(() => p(this, ni).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ s(() => M(this, z, Zc).call(this), "save"),
    play: /* @__PURE__ */ s(() => M(this, z, Ly).call(this), "play"),
    resetTracking: /* @__PURE__ */ s(() => M(this, z, Iy).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ s(() => M(this, z, ky).call(this), "exportJSON"),
    validate: /* @__PURE__ */ s(() => M(this, z, Oy).call(this), "validate"),
    undo: /* @__PURE__ */ s(() => M(this, z, Xc).call(this), "undo"),
    redo: /* @__PURE__ */ s(() => M(this, z, Qc).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
Ey = /* @__PURE__ */ s(function(n) {
  p(this, zt).record(p(this, J)), k(this, J, n(p(this, J))), k(this, Ct, !0), this.render({ force: !0 });
}, "#mutate"), Sy = /* @__PURE__ */ s(function() {
  return p(this, zt).canUndo;
}, "#canUndo"), Cy = /* @__PURE__ */ s(function() {
  return p(this, zt).canRedo;
}, "#canRedo"), Xc = /* @__PURE__ */ s(function() {
  const n = p(this, zt).undo(p(this, J));
  n && (k(this, J, n), k(this, Ct, !0), this.render({ force: !0 }));
}, "#undo"), Qc = /* @__PURE__ */ s(function() {
  const n = p(this, zt).redo();
  n && (k(this, J, n), k(this, Ct, !0), this.render({ force: !0 }));
}, "#redo"), wy = /* @__PURE__ */ s(function(n, i) {
  p(this, st) != null && p(this, ye).queue({ entryPath: p(this, st), tweenIndex: n, patch: i });
}, "#queueTweenChange"), Zc = /* @__PURE__ */ s(async function() {
  var i, r;
  const n = await nk({
    scene: p(this, St),
    state: p(this, J),
    loadState: /* @__PURE__ */ s((o, a) => fi.fromScene(o, a), "loadState"),
    flushPending: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (k(this, J, n.state), k(this, Ct, n.dirty), n.resetHistory && p(this, zt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), Ly = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await ik({
    sceneId: (n = p(this, St)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), Iy = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await rk({
    sceneId: (n = p(this, St)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(x)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), ky = /* @__PURE__ */ s(async function() {
  await ok({
    data: p(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), Oy = /* @__PURE__ */ s(function() {
  Q0({
    data: p(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
Ay = /* @__PURE__ */ s(function(n) {
  yA.debug("Playback event.", { type: n.type, event: n }), p(this, ii).handleEvent(n);
}, "#onPlaybackEvent"), s(Ze, "CinematicEditorApplication"), U(Ze, "APP_ID", `${x}-cinematic-editor`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((oh = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : oh.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
)), U(Ze, "PARTS", {
  content: {
    template: `modules/${x}/templates/cinematic-editor.html`
  }
});
let Jc = Ze;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
s(Q, "getAnimationTarget");
const My = /* @__PURE__ */ new Map();
function ne(e, t) {
  My.set(e, t);
}
s(ne, "registerBehaviour");
function ld(e) {
  return My.get(e);
}
s(ld, "getBehaviour");
ne("pulse", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.minAlpha ?? 0.6, r = t.maxAlpha ?? 1, o = t.speed ?? 0.05, a = n.alpha;
  let l = Math.PI / 2;
  return {
    update(c) {
      l += c * o;
      const u = (Math.sin(l) + 1) / 2;
      n.alpha = i + (r - i) * u;
    },
    detach() {
      n.alpha = a;
    }
  };
});
ne("none", () => ({ update() {
}, detach() {
} }));
ne("scale", (e, t = {}, n) => {
  var E, v, S, I, C, L;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, a = Re(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((E = i.pivot) == null ? void 0 : E.x) || ((v = i.pivot) == null ? void 0 : v.y)), m = h ? (((I = (S = e.document) == null ? void 0 : S.shape) == null ? void 0 : I.width) ?? 0) / 2 : 0, g = h ? (((L = (C = e.document) == null ? void 0 : C.shape) == null ? void 0 : L.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, T = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(O) {
      if (b >= o) return;
      b += O;
      const N = Math.min(b / o, 1), D = a(N), F = l + (u - l) * D, $ = c + (d - c) * D;
      i.scale.x = F, i.scale.y = $, h && (i.position.x = y - m * (F - l), i.position.y = T - g * ($ - c));
    },
    detach() {
      i.scale.x = l, i.scale.y = c, h && (i.position.x = y, i.position.y = T);
    }
  };
});
ne("wobble", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.15, r = t.angle ?? 2.5, o = n.angle;
  let a = 0;
  return {
    update(l) {
      a += l, n.angle = o + Math.sin(a * i) * r;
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
    update(a) {
      o += a, n.angle = r + o * i;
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
  const i = t.factor ?? 1.03, r = t.speed ?? 0.02, o = n.scale.x, a = n.scale.y;
  let l = 0;
  return {
    update(c) {
      l += c;
      const u = Math.sin(l * r);
      n.scale.x = o * (1 + (i - 1) * u), n.scale.y = a * (1 + (i - 1) * u);
    },
    detach() {
      n.scale.x = o, n.scale.y = a;
    }
  };
});
ne("tiltFollow", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.maxAngle ?? 3, r = t.smoothing ?? 0.15, o = e.document, a = n.angle;
  let l = 0;
  return {
    update() {
      const c = canvas.mousePosition;
      if (!c) return;
      const u = Math.abs(o.width), d = o.x + u / 2, f = c.x - d, h = Math.max(-i, Math.min(i, f / (u / 2) * i));
      l += (h - l) * r, n.angle = a + l;
    },
    detach() {
      n.angle = a;
    }
  };
});
ne("float", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = t.speed ?? 0.04, r = t.amplitude ?? 3, o = n.position.y;
  let a = 0;
  return {
    update(l) {
      a += l, n.position.y = o + Math.sin(a * i) * r;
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
  const i = t.speed ?? 0.02, r = t.amplitude ?? 6, o = Re("easeOutBounce"), a = n.position.y;
  let l = 0;
  return {
    update(c) {
      l += c;
      const u = Math.abs(l * i % 2 - 1);
      n.position.y = a + o(u) * r;
    },
    detach() {
      n.position.y = a;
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
  const r = t.offsetX ?? 0, o = t.offsetY ?? 20, a = t.durationFrames ?? 20, l = Re(t.easing ?? "easeOutCubic"), c = t.delay ?? 0, u = i.position.x, d = i.position.y, f = i.alpha;
  i.position.x = u + r, i.position.y = d + o, i.alpha = 0;
  let h = -c;
  return {
    update(m) {
      if (h += m, h < 0) return;
      if (h >= a) {
        i.position.x = u, i.position.y = d, i.alpha = f;
        return;
      }
      const g = Math.min(h / a, 1), y = l(g);
      i.position.x = u + r * (1 - y), i.position.y = d + o * (1 - y), i.alpha = f * y;
    },
    detach() {
      i.position.x = u, i.position.y = d, i.alpha = f;
    }
  };
});
const bA = P("cinematic.sprite-visual-behaviours");
function vA(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const a = /* @__PURE__ */ s((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = a(c, l, e + 1 / 3), r = a(c, l, e), o = a(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
s(vA, "hslToInt");
ne("glow", (e, t = {}) => {
  var y, T;
  const n = Q(e);
  if (!((y = n == null ? void 0 : n.texture) != null && y.baseTexture)) return { update() {
  }, detach() {
  } };
  const i = e.document, r = t.color ?? 4513279, o = t.alpha ?? 0.5, a = t.blur ?? 8, l = t.pulseSpeed ?? 0.03, c = Math.abs(i.width), u = Math.abs(i.height), d = PIXI.Sprite.from(n.texture);
  d.anchor.set(0.5, 0.5), d.scale.set(n.scale.x, n.scale.y), d.position.set(c / 2, u / 2), d.angle = i.rotation ?? 0, d.alpha = o, d.tint = r;
  const f = PIXI.BlurFilter ?? ((T = PIXI.filters) == null ? void 0 : T.BlurFilter), h = new f(a);
  d.filters = [h], e.addChildAt(d, 0);
  const m = n.angle;
  let g = 0;
  return {
    update(b) {
      g += b;
      const E = (Math.sin(g * l) + 1) / 2;
      d.visible = n.visible !== !1, d.alpha = o * (0.5 + 0.5 * E) * (n.alpha ?? 1), d.scale.set(n.scale.x, n.scale.y), d.angle = (i.rotation ?? 0) + (n.angle - m);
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
  const i = t.speed ?? 5e-3, r = t.saturation ?? 0.6, o = t.lightness ?? 0.6, a = n.tint;
  let l = 0;
  return {
    update(c) {
      l = (l + c * i) % 1, n.tint = vA(l, r, o);
    },
    detach() {
      n.tint = a;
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
    return bA.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
    }, detach() {
    } };
  const r = t.offsetY ?? 6, o = t.blur ?? 6, a = t.alpha ?? 0.35, l = t.color ?? 0, c = t.durationFrames ?? 12, u = Re(t.easing ?? "easeOutCubic"), d = new i();
  d.blur = o, d.alpha = 0, d.color = l, d.quality = 3, d.distance = 0, d.rotation = 90;
  const f = n.filters ? [...n.filters] : [];
  n.filters = [...f, d];
  let h = 0;
  return {
    update(T) {
      if (h < c) {
        h += T;
        const b = Math.min(h / c, 1), E = u(b);
        d.distance = r * E, d.alpha = a * E;
      }
    },
    detach() {
      n.filters && (n.filters = n.filters.filter((T) => T !== d), n.filters.length === 0 && (n.filters = null)), d.destroy();
    }
  };
});
ne("borderTrace", (e, t = {}) => {
  const n = Q(e);
  if (!n) return { update() {
  }, detach() {
  } };
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = 2 * (r + o), l = t.speed ?? 1.5, c = t.length ?? 60, u = t.color ?? 4513279, d = t.alpha ?? 0.8, f = t.lineWidth ?? 2, h = new PIXI.Graphics();
  h.alpha = d, h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2), e.addChildAt(h, 0);
  const m = n.scale.x, g = n.scale.y, y = n.angle;
  let T = 0;
  function b(E) {
    return E = (E % a + a) % a, E < r ? { x: E, y: 0 } : (E -= r, E < o ? { x: r, y: E } : (E -= o, E < r ? { x: r - E, y: o } : (E -= r, { x: 0, y: o - E })));
  }
  return s(b, "perimeterPoint"), {
    update(E) {
      T = (T + E * l) % a, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - y, h.clear(), h.lineStyle(f, u, 1);
      const v = 16, S = c / v, I = b(T);
      h.moveTo(I.x, I.y);
      for (let C = 1; C <= v; C++) {
        const L = b(T + C * S);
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = t.speed ?? 1, l = t.bandWidth ?? 40, c = t.alpha ?? 0.15, u = t.pause ?? 120, d = r + o + l, f = d + u * a, h = new PIXI.Container();
  h.pivot.set(r / 2, o / 2), h.position.set(r / 2, o / 2);
  const m = new PIXI.Graphics();
  m.alpha = c;
  const g = new PIXI.Graphics();
  g.beginFill(16777215), g.drawRect(0, 0, r, o), g.endFill(), h.addChild(g), m.mask = g, h.addChild(m), e.addChild(h);
  const y = n.scale.x, T = n.scale.y, b = n.angle;
  let E = 0;
  return {
    update(v) {
      if (E = (E + v * a) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / T), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), E < d) {
        const S = E - l;
        m.beginFill(16777215, 1), m.moveTo(S, 0), m.lineTo(S + l, 0), m.lineTo(S + l - o, o), m.lineTo(S - o, o), m.closePath(), m.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = t.count ?? 12, l = t.speed ?? 0.5, c = t.color ?? 16737792, u = t.alpha ?? 0.6, d = t.size ?? 2, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics();
  f.addChild(h), e.addChild(f);
  const m = n.scale.x, g = n.scale.y, y = n.angle, T = [];
  function b() {
    const E = Math.random();
    let v, S;
    return E < 0.7 ? (v = Math.random() * r, S = o) : E < 0.85 ? (v = 0, S = o * 0.5 + Math.random() * o * 0.5) : (v = r, S = o * 0.5 + Math.random() * o * 0.5), {
      x: v,
      y: S,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -l * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return s(b, "spawnParticle"), {
    update(E) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - y, T.length < a && T.push(b());
      for (let v = T.length - 1; v >= 0; v--) {
        const S = T[v];
        if (S.life += E, S.life >= S.maxLife) {
          T.splice(v, 1);
          continue;
        }
        S.x += S.vx * E, S.y += S.vy * E, S.vx += (Math.random() - 0.5) * 0.05 * E;
      }
      h.clear();
      for (const v of T) {
        const S = 1 - v.life / v.maxLife;
        h.beginFill(c, u * S * (n.alpha ?? 1)), h.drawCircle(v.x, v.y, v.size), h.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = t.maxRadius ?? Math.sqrt(r * r + o * o) / 2, l = t.rings ?? 3, c = t.interval ?? 30, u = t.speed ?? 1.5, d = t.color ?? 4513279, f = t.alpha ?? 0.4, h = t.lineWidth ?? 1.5, m = new PIXI.Container();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2);
  const g = new PIXI.Graphics();
  m.addChild(g), e.addChild(m);
  const y = n.scale.x, T = n.scale.y, b = n.angle, E = [];
  let v = 0, S = 0;
  return {
    update(I) {
      v += I, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / T), m.angle = n.angle - b, v >= S && E.length < l && (E.push({ radius: 0, alpha: f }), S = v + c);
      for (let O = E.length - 1; O >= 0; O--) {
        const N = E[O];
        N.radius += u * I, N.alpha = f * (1 - N.radius / a), N.radius >= a && E.splice(O, 1);
      }
      g.clear();
      const C = r / 2, L = o / 2;
      for (const O of E)
        g.lineStyle(h, d, O.alpha * (n.alpha ?? 1)), g.drawCircle(C, L, O.radius);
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = 2 * (r + o), l = t.dots ?? 3, c = t.speed ?? 1.2, u = t.color ?? 4513279, d = t.color2 ?? 8930559, f = t.radius ?? 3, h = t.alpha ?? 0.7, m = new PIXI.Graphics();
  m.pivot.set(r / 2, o / 2), m.position.set(r / 2, o / 2), e.addChildAt(m, 0);
  const g = n.scale.x, y = n.scale.y, T = n.angle, b = [];
  for (let S = 0; S < l; S++)
    b.push({
      phase: S / l * a,
      speedMul: 0.7 + Math.random() * 0.6,
      color: S % 2 === 0 ? u : d
    });
  function E(S) {
    return S = (S % a + a) % a, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  s(E, "perimeterPoint");
  let v = 0;
  return {
    update(S) {
      v += S, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / y), m.angle = n.angle - T, m.clear();
      for (const I of b) {
        const C = E(I.phase + v * c * I.speedMul);
        m.beginFill(I.color, 1), m.drawCircle(C.x, C.y, f), m.endFill();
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = t.segments ?? 20, l = t.maxLength ?? 15, c = t.color ?? 11197951, u = t.alpha ?? 0.5, d = t.growSpeed ?? 0.02, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics(), m = new PIXI.Graphics();
  m.beginFill(16777215), m.drawRect(0, 0, r, o), m.endFill(), f.addChild(m), h.mask = m, f.addChild(h), e.addChild(f);
  const g = n.scale.x, y = n.scale.y, T = n.angle, b = [];
  for (let S = 0; S < a; S++) {
    const I = Math.floor(Math.random() * 4);
    let C, L, O;
    switch (I) {
      case 0:
        C = Math.random() * r, L = 0, O = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        C = r, L = Math.random() * o, O = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        C = Math.random() * r, L = o, O = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        C = 0, L = Math.random() * o, O = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: C, sy: L, angle: O, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let E = !1, v = 0;
  return {
    update(S) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - T, E)
        v += S * 0.03;
      else {
        E = !0;
        for (const C of b)
          C.grown || (C.currentLength += (C.targetLength - C.currentLength) * d * S, C.currentLength >= C.targetLength * 0.99 ? (C.currentLength = C.targetLength, C.grown = !0) : E = !1);
      }
      const I = E ? u * (0.7 + 0.3 * Math.sin(v)) : u;
      h.clear(), h.lineStyle(1.5, c, I * (n.alpha ?? 1));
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
  const i = t.attribute ?? "alpha", r = t.from ?? 0.85, o = t.to ?? 1, a = t.period ?? 1500, l = Re(t.easing ?? "easeInOutCosine"), u = { alpha: "alpha", rotation: "angle" }[i] ?? i, d = n[u];
  let f = 0;
  return {
    update(h) {
      f += h;
      const m = a / 16.667, g = Math.abs(f / m % 2 - 1), y = l(g);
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", a = t.period ?? 3e3, l = Re(t.easing ?? "easeInOutCosine"), c = Ku(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const y = a / 16.667, T = Math.abs(m / y % 2 - 1), b = l(T), E = c(d, f, b);
      n.tint = u.from(E).valueOf();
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
  const i = t.fromScale ?? 0.95, r = t.toScale ?? 1.05, o = t.period ?? 2e3, a = Re(t.easing ?? "easeInOutCosine"), l = n.scale.x, c = n.scale.y;
  let u = 0;
  return {
    update(d) {
      u += d;
      const f = o / 16.667, h = Math.abs(u / f % 2 - 1), m = a(h), g = i + (r - i) * m;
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
function zo(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
s(zo, "normalizeBehaviourList");
function TA(e) {
  return e ? {
    always: zo(e.always, Cr.always),
    idle: zo(e.idle, Cr.idle),
    hover: zo(e.hover, Cr.hover),
    dim: zo(e.dim, Cr.dim)
  } : { ...Cr };
}
s(TA, "normalizeConfig");
function Ny(e) {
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
s(Ny, "captureAnimationTargetState");
function EA(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
s(EA, "restoreAnimationTargetState");
function SA(e) {
  return 1 - (1 - e) ** 3;
}
s(SA, "easeOutCubic");
function CA(e, t, n) {
  if (!e || !t) return;
  const i = SA(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
s(CA, "blendAnimationTargetState");
function wA(e) {
  const t = Q(e);
  return {
    blendFrom: Ny(t),
    blendElapsed: 0
  };
}
s(wA, "captureTileAnimationBlendStart");
function LA({
  placeable: e,
  blendFrom: t,
  blendElapsed: n,
  dt: i,
  blendFrames: r,
  logger: o = console
}) {
  var u, d;
  if (!t) return { blendFrom: t, blendElapsed: n };
  const a = n + i, l = Math.min(a / r, 1);
  if (l >= 1) {
    const f = ((u = e.document) == null ? void 0 : u.id) ?? "?";
    return (d = o.log) == null || d.call(o, `%c[TileAnimator ${f}] blend complete`, "color: #88FF88"), { blendFrom: null, blendElapsed: a };
  }
  const c = Q(e);
  return c ? (IA({ placeable: e, mesh: c, blendFrom: t, blendElapsed: a, dt: i, t: l, logger: o }), CA(c, t, l), kA({ mesh: c, blendElapsed: a, dt: i, logger: o }), { blendFrom: t, blendElapsed: a }) : { blendFrom: t, blendElapsed: a };
}
s(LA, "applyTileAnimationBlendFrame");
function IA({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: a }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = a.log) == null || f.call(
    a,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
s(IA, "logBlendFrame");
function kA({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
s(kA, "logBlendResult");
function eu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
s(eu, "resolveAnimationStateEntries");
function ar(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
s(ar, "getBehaviourEntryName");
function xy(e) {
  return typeof e == "string" ? void 0 : e;
}
s(xy, "getBehaviourEntryOptions");
function ym({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = ld,
  logger: o = console
}) {
  var l;
  const a = [];
  for (const c of e ?? []) {
    const u = ar(c), d = xy(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    a.push(f(t, d, n));
  }
  return a;
}
s(ym, "createBehaviourInstances");
function OA(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = ar(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
s(OA, "mapBehaviourInstancesByName");
function AA(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = ar(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
s(AA, "collectReusableBehaviourNames");
function MA({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: a,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = ld
}) {
  var b, E, v;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = eu(t, n), m = eu(t, i), g = OA(h, r), y = AA(m, g);
  _A({
    logger: c,
    tileId: d,
    currentState: n,
    nextState: i,
    oldEntries: h,
    newEntries: m,
    mesh: f,
    canonicalState: o
  }), (E = c.log) == null || E.call(
    c,
    `  reused: [${[...y].join(", ")}]  detaching: [${[...g.keys()].filter((S) => !y.has(S)).join(", ")}]`
  ), a(), NA({ oldByName: g, reusable: y, mesh: f, logger: c }), l(), f && ((v = c.log) == null || v.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const T = xA({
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
    activeBehaviours: T
  };
}
s(MA, "transitionTileAnimationState");
function NA({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, a] of e)
    t.has(o) || (a.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
s(NA, "detachStaleBehaviours");
function xA({
  newEntries: e,
  oldByName: t,
  reusable: n,
  placeable: i,
  canonicalState: r,
  mesh: o,
  logger: a,
  getBehaviourFn: l
}) {
  var u, d, f;
  const c = [];
  for (const h of e) {
    const m = ar(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = a.log) == null || u.call(a, `  → reuse "${m}"`);
      continue;
    }
    const g = xy(h), y = l(m);
    if (!y) {
      (d = a.warn) == null || d.call(a, `TileAnimator: unknown behaviour "${m}"`);
      continue;
    }
    c.push(y(i, g, r)), o && ((f = a.log) == null || f.call(
      a,
      `  → create "${m}" — mesh after factory: scale=(${o.scale.x.toFixed(4)}, ${o.scale.y.toFixed(4)}) alpha=${o.alpha.toFixed(4)} pos=(${o.position.x.toFixed(2)}, ${o.position.y.toFixed(2)})`
    ));
  }
  return c;
}
s(xA, "buildNextActiveBehaviours");
function _A({
  logger: e,
  tileId: t,
  currentState: n,
  nextState: i,
  oldEntries: r,
  newEntries: o,
  mesh: a,
  canonicalState: l
}) {
  var d, f, h, m;
  const c = r.map((g) => ar(g)), u = o.map((g) => ar(g));
  (d = e.log) == null || d.call(
    e,
    `%c[TileAnimator ${t}] setState: ${n} → ${i}`,
    "color: #44DDFF; font-weight: bold"
  ), (f = e.log) == null || f.call(e, `  old behaviours: [${c.join(", ")}]  →  new: [${u.join(", ")}]`), a && ((h = e.log) == null || h.call(
    e,
    `  mesh BEFORE detach: pos=(${a.position.x.toFixed(2)}, ${a.position.y.toFixed(2)}) scale=(${a.scale.x.toFixed(4)}, ${a.scale.y.toFixed(4)}) alpha=${a.alpha.toFixed(4)} angle=${a.angle.toFixed(2)}`
  )), l && ((m = e.log) == null || m.call(
    e,
    `  canonical: pos=(${l.x.toFixed(2)}, ${l.y.toFixed(2)}) scale=(${l.scaleX.toFixed(4)}, ${l.scaleY.toFixed(4)}) alpha=${l.alpha.toFixed(4)} angle=${l.angle.toFixed(2)}`
  ));
}
s(_A, "logTransitionStart");
const DA = P("cinematic.tile-animator");
var Ee, ri, We, wt, gn, pn, Yt, Lt, Xi, se, _y, ma, Dy, Py, Fy, $y, Ry, Hy;
const xr = class xr {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    A(this, se);
    A(this, Ee);
    A(this, ri);
    A(this, We, null);
    A(this, wt, []);
    A(this, gn, []);
    A(this, pn, null);
    A(this, Yt, null);
    A(this, Lt, null);
    A(this, Xi, 0);
    k(this, Ee, t), k(this, ri, TA(n));
  }
  /** Current animation state name. */
  get state() {
    return p(this, We);
  }
  /**
   * Start animating in the given state.
   * @param {string} [state="idle"]
   */
  start(t = "idle") {
    k(this, We, t), k(this, pn, (n) => {
      if (p(this, Ee).destroyed || !p(this, Ee).transform) {
        this.detach();
        return;
      }
      if (!p(this, Yt)) {
        if (M(this, se, _y).call(this), !p(this, Yt)) return;
        M(this, se, Ry).call(this), M(this, se, Fy).call(this, p(this, We));
        return;
      }
      p(this, Lt) && M(this, se, ma).call(this);
      for (const i of p(this, gn)) i.update(n);
      for (const i of p(this, wt)) i.update(n);
      M(this, se, Py).call(this, n);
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
    if (t === p(this, We)) return;
    if (!p(this, Yt)) {
      k(this, We, t);
      return;
    }
    const n = MA({
      placeable: p(this, Ee),
      config: p(this, ri),
      currentState: p(this, We),
      nextState: t,
      activeBehaviours: p(this, wt),
      canonicalState: p(this, Yt),
      captureBlendStart: /* @__PURE__ */ s(() => M(this, se, Dy).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ s(() => M(this, se, ma).call(this), "restoreCanonical")
    });
    if (p(this, Lt)) {
      const i = p(this, Lt);
      DA.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    k(this, We, n.currentState), k(this, wt, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    p(this, Ee).destroyed || !p(this, Ee).transform ? (k(this, wt, []), k(this, gn, [])) : (M(this, se, $y).call(this), M(this, se, Hy).call(this), M(this, se, ma).call(this)), k(this, Lt, null), k(this, We, null), p(this, pn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, pn)), k(this, pn, null));
  }
};
Ee = new WeakMap(), ri = new WeakMap(), We = new WeakMap(), wt = new WeakMap(), gn = new WeakMap(), pn = new WeakMap(), Yt = new WeakMap(), Lt = new WeakMap(), Xi = new WeakMap(), se = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
_y = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Ee));
  k(this, Yt, Ny(t));
}, "#captureCanonical"), ma = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Ee));
  EA(t, p(this, Yt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
Dy = /* @__PURE__ */ s(function() {
  const { blendFrom: t, blendElapsed: n } = wA(p(this, Ee));
  k(this, Lt, t), k(this, Xi, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
Py = /* @__PURE__ */ s(function(t) {
  const n = LA({
    placeable: p(this, Ee),
    blendFrom: p(this, Lt),
    blendElapsed: p(this, Xi),
    dt: t,
    blendFrames: xr.BLEND_FRAMES
  });
  k(this, Lt, n.blendFrom), k(this, Xi, n.blendElapsed);
}, "#applyBlend"), Fy = /* @__PURE__ */ s(function(t) {
  k(this, We, t), p(this, wt).push(
    ...ym({
      entries: eu(p(this, ri), t),
      placeable: p(this, Ee)
    })
  );
}, "#attachBehaviours"), $y = /* @__PURE__ */ s(function() {
  for (const t of p(this, wt)) t.detach();
  k(this, wt, []);
}, "#detachBehaviours"), Ry = /* @__PURE__ */ s(function() {
  p(this, gn).push(
    ...ym({
      entries: p(this, ri).always ?? [],
      placeable: p(this, Ee),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), Hy = /* @__PURE__ */ s(function() {
  for (const t of p(this, gn)) t.detach();
  k(this, gn, []);
}, "#detachAlwaysBehaviours"), s(xr, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U(xr, "BLEND_FRAMES", 8);
let pi = xr;
const By = P("cinematic.dependency-waits");
function PA({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
s(PA, "waitForReady");
async function FA(e = 1e4, {
  gameRef: t = globalThis.game,
  uiRef: n = globalThis.ui,
  now: i = /* @__PURE__ */ s(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval,
  setTimeoutFn: a = setTimeout,
  clearTimeoutFn: l = clearTimeout
} = {}) {
  var u, d;
  const c = (d = (u = t.modules.get(x)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
  return c != null && c.Timeline ? c.Timeline : new Promise((f) => {
    const h = i(), m = a(() => {
      var y, T;
      (T = (y = n.notifications) == null ? void 0 : y.info) == null || T.call(y, `[${x}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var T, b, E, v;
      const y = (b = (T = t.modules.get(x)) == null ? void 0 : T.api) == null ? void 0 : b.tween;
      y != null && y.Timeline ? (o(g), l(m), f(y.Timeline)) : i() - h > e && (o(g), l(m), By.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (v = (E = n.notifications) == null ? void 0 : E.warn) == null || v.call(E, `[${x}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
s(FA, "waitForTweenAPI");
async function qy(e = 5e3, {
  gameRef: t = globalThis.game,
  windowRef: n = globalThis.window,
  now: i = /* @__PURE__ */ s(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval
} = {}) {
  var a;
  return n.Tagger ?? ((a = t.modules.get("tagger")) == null ? void 0 : a.api) ? !0 : new Promise((l) => {
    const c = i(), u = r(() => {
      var d;
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), By.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
s(qy, "waitForTagger");
const Jt = P("cinematic.segments");
function Uy(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
s(Uy, "getSegmentOrder");
function $A(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const a of r) i.add(a);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
s($A, "resolveSavedSegmentProgress");
function RA(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Jt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
s(RA, "applyCinematicSetup");
function HA(e, t, n, i) {
  for (let r = 0; r < i; r++) {
    const o = n[r], a = e.segments[o];
    if (a.setup)
      try {
        be(a.setup, t);
      } catch (l) {
        Jt.warn("Error applying setup for completed segment.", { segmentName: o, error: l });
      }
    if (a.landing)
      try {
        be(a.landing, t);
      } catch (l) {
        Jt.warn("Error applying landing for completed segment.", { segmentName: o, error: l });
      }
  }
}
s(HA, "applyCompletedSegmentStates");
function BA(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(BA, "applySegmentSetup");
function qA(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Jt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(qA, "applySegmentLanding");
function jy(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Jt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = Uy(e);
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
s(jy, "applyAllSegmentLandingStates");
const UA = "cinematic", Ol = 5, Me = P("cinematic.data-store");
function jA(e, t) {
  var n;
  if (e == null) return null;
  if (typeof e != "object" || Array.isArray(e))
    return Me.warn("Invalid cinematic data; expected object.", { label: t }), null;
  if (e.trigger !== void 0 && typeof e.trigger != "string")
    return Me.warn("Invalid cinematic trigger; expected string.", { label: t }), null;
  if (e.tracking !== void 0 && typeof e.tracking != "boolean")
    return Me.warn("Invalid cinematic tracking flag; expected boolean.", { label: t }), null;
  if (e.synchronized !== void 0 && typeof e.synchronized != "boolean")
    return Me.warn("Invalid cinematic synchronized flag; expected boolean.", { label: t }), null;
  if (e.segments) {
    if (typeof e.segments != "object" || Array.isArray(e.segments))
      return Me.warn("Invalid cinematic segments; expected object.", { label: t }), null;
    for (const [i, r] of Object.entries(e.segments)) {
      if (!r || typeof r != "object" || Array.isArray(r)) {
        Me.warn("Invalid cinematic segment; removing.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      if (r.timeline !== void 0 && !Array.isArray(r.timeline)) {
        Me.warn("Invalid cinematic segment timeline; removing segment.", { label: t, segment: i }), delete e.segments[i];
        continue;
      }
      (n = r.timeline) != null && n.length && (r.timeline = r.timeline.filter((o, a) => !o || typeof o != "object" || Array.isArray(o) ? (Me.warn("Invalid cinematic timeline entry; removing.", { label: t, segment: i, index: a }), !1) : !0));
    }
    if (Object.keys(e.segments).length === 0)
      return Me.warn("No valid cinematic segments; ignoring entry.", { label: t }), null;
  }
  return e.timeline !== void 0 && !Array.isArray(e.timeline) ? (Me.warn("Invalid cinematic timeline; expected array.", { label: t }), null) : e;
}
s(jA, "validateSingleCinematic");
function VA(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
s(VA, "getSceneForCinematicData");
function ol(e) {
  const t = VA(e);
  let n = (t == null ? void 0 : t.getFlag(x, UA)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Me.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = id(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = rd(r);
    n.version = Ol;
  }
  if (n.version > Ol)
    return Me.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: Ol
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return Me.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = jA(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
s(ol, "getCinematicData");
function Va(e, t = "default") {
  var i;
  const n = ol(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
s(Va, "getNamedCinematic");
function WA(e) {
  const t = ol(e);
  return t ? Object.keys(t.cinematics) : [];
}
s(WA, "listCinematicNames");
const GA = P("cinematic.progress");
function cd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
s(cd, "progressFlagKey");
function zA(e, t, n, i) {
  game.user.setFlag(x, cd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
s(zA, "saveSegmentProgress");
function Vy(e, t = "default") {
  game.user.unsetFlag(x, cd(e, t)).catch(() => {
  });
}
s(Vy, "clearProgress");
function Wy(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(x, cd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
s(Wy, "getSavedProgress");
function Ti(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
s(Ti, "seenFlagKey");
function YA(e, t = "default") {
  return !!game.user.getFlag(x, Ti(e, t));
}
s(YA, "hasSeenCinematic");
function KA(e = 3e5) {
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
    n - o.timestamp > e && (GA.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(x, r).catch(() => {
    }));
  }
}
s(KA, "cleanupStaleProgressFlags");
function Bo(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
s(Bo, "resolveSceneId");
async function JA({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const a = Bo(e, i);
  return !a || !n ? !1 : (await n.unsetFlag(x, Ti(a, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${x}] Cinematic: cleared seen flag for "${t}" on scene ${a}.`), !0);
}
s(JA, "resetCinematicSeen");
async function XA({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const a = Bo(e, r);
  if (!a || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(x, Ti(a, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${x}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${a}.`), !0) : !1;
}
s(XA, "resetCinematicSeenForUser");
async function QA({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Bo(e, i);
  if (!o) return !1;
  const a = Ti(o, t), l = n.users.map((d) => d.getFlag(x, a) ? d.unsetFlag(x, a) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${x}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
s(QA, "resetCinematicSeenForAll");
function ZA({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Bo(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = Ti(r, t);
  return n.users.map((a) => ({
    userId: a.id,
    name: a.name,
    color: a.color ?? "#888888",
    isGM: a.isGM,
    seen: !!a.getFlag(x, o)
  }));
}
s(ZA, "getCinematicSeenStatus");
function eM({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Va,
  getWrapper: r = ol
} = {}) {
  const o = Bo(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
s(eM, "hasCinematicData");
const Gy = "eidolonCinematicEditor";
function tM(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
s(tM, "getSceneControlList");
function nM(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
s(nM, "getPreferredEditorControl");
function iM(e, t = Gy) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
s(iM, "hasSceneControlTool");
function rM(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
s(rM, "addSceneControlTool");
function oM({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Gy
} = {}) {
  if (!t) return !1;
  const r = tM(e);
  if (!r.length) return !1;
  const o = nM(r);
  return !o || iM(o.tools, i) ? !1 : (rM(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
s(oM, "registerCinematicEditorButton");
function aM(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
s(aM, "listCanvasReadyCinematics");
function sM(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
s(sM, "findSavedProgressCandidate");
function zy(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
s(zy, "isCinematicSeen");
function lM(e, t, n) {
  return t.find((i) => !zy(e, i, n)) ?? null;
}
s(lM, "findFirstUnseenCinematic");
function cM(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : zy(e, r, n));
}
s(cM, "listSeenCinematics");
const Gd = class Gd {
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
    var r, o, a, l, c;
    if (!this.preSnapshot || !this.preTargets)
      return (r = i == null ? void 0 : i.warn) == null || r.call(i, `[${x}] Cinematic: no snapshot available for revert.`), !1;
    this.cancelRunning("reverted");
    try {
      t(this.preSnapshot, this.preTargets), (a = (o = n == null ? void 0 : n.perception) == null ? void 0 : o.update) == null || a.call(o, { refreshLighting: !0, refreshVision: !0 }), (l = i == null ? void 0 : i.log) == null || l.call(i, `[${x}] Cinematic: reverted to pre-cinematic state.`);
    } catch (u) {
      (c = i == null ? void 0 : i.error) == null || c.call(i, `[${x}] Cinematic: error during revert:`, u);
    }
    return this.clearSnapshot(), !0;
  }
};
s(Gd, "CinematicPlaybackSession");
let tu = Gd;
const nu = /* @__PURE__ */ new Set(), uM = P("cinematic.playback-progress");
function dM(e) {
  for (const t of nu)
    try {
      t(e);
    } catch (n) {
      uM.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
s(dM, "emitPlaybackEvent");
function fM(e) {
  return nu.add(e), () => nu.delete(e);
}
s(fM, "onPlaybackProgress");
const mM = P("cinematic.gates");
async function hM(e, t, n, {
  AnimatorClass: i = pi,
  createAwaitPromiseFn: r = Rp,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const a = { ...e };
  mM.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
  let l = null;
  if (e.event === "tile-click" && e.target && e.animation) {
    const c = t.get(e.target);
    (c == null ? void 0 : c.kind) === "placeable" && c.placeable && (l = new i(c.placeable, e.animation), l.start());
  }
  try {
    if (e.timeout && e.timeout > 0) {
      const c = new Promise((d) => o(d, e.timeout)), u = r(a, { signal: n.signal, eventBus: null });
      await Promise.race([u, c]);
    } else
      await r(a, { signal: n.signal, eventBus: null });
  } finally {
    l && l.detach();
  }
}
s(hM, "processGate");
function gM(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
s(gM, "getCrossSceneTransition");
async function pM({
  sceneId: e,
  cinematicName: t,
  data: n,
  segment: i,
  visitedChain: r,
  game: o = globalThis.game,
  clearProgress: a,
  stopSounds: l,
  logger: c = globalThis.console
} = {}) {
  var m, g;
  const u = gM(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${x}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), a == null || a(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(x, Ti(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${x}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
s(pM, "handleCrossSceneTransition");
async function yM({
  id: e,
  cinematicName: t,
  segmentName: n,
  segment: i,
  targets: r,
  Timeline: o,
  isSynchronized: a,
  abortController: l,
  playbackSession: c,
  emitEvent: u,
  buildSegmentTimeline: d = _0,
  computeDuration: f = sd
}) {
  const h = f(i.timeline);
  u({ type: "timeline-start", segmentName: n, durationMs: h });
  const { tl: m } = d(
    { setup: {}, timeline: i.timeline },
    r,
    o,
    {
      timelineName: `cinematic-${e}-${t}-${n}`,
      onStepComplete: /* @__PURE__ */ s((y) => {
        u({ type: "step-complete", segmentName: n, stepIndex: y });
      }, "onStepComplete")
    }
  ), g = m.run({
    broadcast: a,
    commit: a
  });
  c.setActiveHandle(g);
  try {
    await bM({ tl: m, abortController: l });
  } catch (y) {
    if (y.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw y;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
s(yM, "runSegmentTimeline");
function bM({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
s(bM, "waitForTimelineOutcome");
async function vM({
  id: e,
  cinematicName: t,
  data: n,
  targets: i,
  cancelled: r,
  errored: o,
  playbackSession: a,
  clearSceneProgress: l,
  stopSounds: c,
  emitEvent: u,
  logger: d,
  setSeenFlag: f = /* @__PURE__ */ s((g) => game.user.setFlag(x, g, !0), "setSeenFlag"),
  seenKey: h = Ti,
  applyLandingStates: m = jy
}) {
  return a.clearActiveRun(), l(e, t), c(), a.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${x}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${x}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
s(vM, "finalizeCinematicPlayback");
function TM({
  playbackSession: e,
  setPendingCinematic: t,
  getSceneId: n = /* @__PURE__ */ s(() => {
    var T;
    return (T = canvas.scene) == null ? void 0 : T.id;
  }, "getSceneId"),
  getSceneName: i = /* @__PURE__ */ s(() => {
    var T;
    return (T = canvas.scene) == null ? void 0 : T.name;
  }, "getSceneName"),
  getSceneCinematic: r = Va,
  resolveTargets: o = ed,
  waitForTimeline: a = FA,
  waitForSelectorDependencies: l = qy,
  stopSounds: c = k0,
  emitEvent: u = dM,
  getProgress: d = Wy,
  saveProgress: f = zA,
  clearSceneProgress: h = Vy,
  handleTransition: m = pM,
  logger: g = console,
  notifications: y = /* @__PURE__ */ s(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function T(b, E = "default", v = null) {
    var le, Z, ce;
    const S = b ?? n();
    if (!S) return;
    const I = `${S}:${E}`;
    if (v || (v = /* @__PURE__ */ new Set()), v.has(I)) {
      g.warn(`[${x}] Cinematic: circular transition detected at "${I}". Stopping chain.`), (Z = (le = y()) == null ? void 0 : le.warn) == null || Z.call(le, "Cinematic: circular transition detected, stopping.");
      return;
    }
    v.add(I), e.cancelRunning("replaced");
    const C = r(S, E);
    if (!C) {
      g.warn(`[${x}] Cinematic: no cinematic "${E}" on scene ${S}.`);
      return;
    }
    const L = await a();
    if (!L || n() !== S || (await l(), n() !== S)) return;
    const { targets: O, unresolved: N } = o(C);
    if (g.log(`[${x}] Cinematic "${E}": resolved ${O.size} targets`), N.length && g.warn(`[${x}] Cinematic "${E}": skipping ${N.length} unresolved: ${N.join(", ")}`), O.size === 0) {
      g.warn(`[${x}] Cinematic "${E}": no targets could be resolved on scene ${S}.`);
      return;
    }
    const D = V0(C);
    e.setSnapshot(w0(D, O), O);
    const F = d(S, E), $ = e.startWalker(), j = C.synchronized === !0 && game.user.isGM, R = Uy(C);
    if (R.length === 0) {
      g.warn(`[${x}] Cinematic "${E}": no segments to execute.`);
      return;
    }
    const { startIdx: V, completedSegments: G } = $A(R, F);
    F && V > 0 && g.log(`[${x}] Cinematic "${E}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), RA(C, O, { cinematicName: E }), HA(C, O, R, V);
    let q = !1, B = !1;
    u({ type: "playback-start", sceneName: i() ?? S });
    try {
      for (let ie = V; ie < R.length; ie++) {
        if ($.signal.aborted) {
          q = !0;
          break;
        }
        if (n() !== S) {
          q = !0;
          break;
        }
        const ue = R[ie], Ae = C.segments[ue];
        if (g.log(`[${x}] Cinematic "${E}": entering segment "${ue}"`), u({ type: "segment-start", segmentName: ue }), f(S, E, ue, [...G]), Ae.gate) {
          u({ type: "gate-wait", segmentName: ue, gate: Ae.gate });
          try {
            await hM(Ae.gate, O, $);
          } catch (Er) {
            if ($.signal.aborted) {
              q = !0;
              break;
            }
            throw Er;
          }
          u({ type: "gate-resolved", segmentName: ue });
        }
        if ($.signal.aborted) {
          q = !0;
          break;
        }
        if (BA(Ae, O, { cinematicName: E, segmentName: ue }), (ce = Ae.timeline) != null && ce.length && (await yM({
          id: S,
          cinematicName: E,
          segmentName: ue,
          segment: Ae,
          targets: O,
          Timeline: L,
          isSynchronized: j,
          abortController: $,
          playbackSession: e,
          emitEvent: u
        })).cancelled) {
          q = !0;
          break;
        }
        if ($.signal.aborted) {
          q = !0;
          break;
        }
        qA(Ae, O, { cinematicName: E, segmentName: ue }), u({ type: "segment-complete", segmentName: ue }), G.add(ue);
        const K = await m({
          sceneId: S,
          cinematicName: E,
          data: C,
          segment: Ae,
          visitedChain: v,
          clearProgress: h,
          stopSounds: c
        });
        if (K.handled) {
          e.clearActiveRun(), t == null || t(K.pending);
          return;
        }
      }
    } catch (ie) {
      B = !0, g.error(`[${x}] Cinematic "${E}" error on scene ${S}:`, ie);
    }
    await vM({
      id: S,
      cinematicName: E,
      data: C,
      targets: O,
      cancelled: q,
      errored: B,
      playbackSession: e,
      clearSceneProgress: h,
      stopSounds: c,
      emitEvent: u,
      logger: g
    });
  }
  return s(T, "playCinematic"), { playCinematic: T };
}
s(TM, "createCinematicPlaybackController");
function EM({
  logger: e,
  playCinematic: t,
  playbackSession: n,
  waitForReady: i,
  waitForTagger: r,
  getCinematicData: o,
  listCanvasReadyCinematics: a,
  findSavedProgressCandidate: l,
  findFirstUnseenCinematic: c,
  listSeenCinematics: u,
  getSavedProgress: d,
  hasSeenCinematic: f,
  clearProgress: h,
  resolveAllTargets: m,
  applyAllSegmentLandingStates: g,
  getCanvas: y = /* @__PURE__ */ s(() => globalThis.canvas, "getCanvas"),
  getGame: T = /* @__PURE__ */ s(() => globalThis.game, "getGame")
}) {
  let b = 0, E = null;
  function v(I) {
    E = I;
  }
  s(v, "setPendingCinematic");
  async function S() {
    var j;
    const I = ++b, C = e.withOperation(`canvas-ready-${I}`);
    if (C.event("canvas-ready", { generation: I, gameReady: (j = T()) == null ? void 0 : j.ready }), await i(), I !== b) return;
    C.debug("Game is ready.");
    const L = y(), O = L == null ? void 0 : L.scene;
    if (!O) {
      C.debug("No canvas scene; exiting.");
      return;
    }
    if (E && E.sceneId === O.id) {
      const R = E;
      E = null, C.info("Picking up pending cross-scene transition.", {
        sceneId: O.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(O.id, R.cinematicName, R.visitedChain);
      } catch (V) {
        C.error("Pending transition playback failed.", V, {
          sceneId: O.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    E = null;
    const N = o(O.id);
    if (!N) {
      C.debug("No cinematic flag on scene; exiting.", { sceneId: O.id });
      return;
    }
    C.debug("Found cinematic flag data.", {
      sceneId: O.id,
      count: Object.keys(N.cinematics).length
    });
    const D = a(N);
    if (D.length === 0) {
      C.debug("No canvasReady cinematics; exiting.", { sceneId: O.id });
      return;
    }
    const F = l(O.id, D, d);
    if (I !== b) return;
    if (F) {
      C.info("Resuming saved cinematic progress.", {
        sceneId: O.id,
        cinematicName: F.name,
        segmentName: F.savedProgress.currentSegment
      });
      try {
        await t(O.id, F.name);
      } catch (R) {
        C.error("Resumed cinematic playback failed.", R, {
          sceneId: O.id,
          cinematicName: F.name
        });
      }
      return;
    }
    const $ = c(O.id, D, f);
    if (!$) {
      if (C.debug("All canvasReady cinematics already seen.", { sceneId: O.id }), SM(O.id, D, h), n.cancelActiveHandle("already-seen"), await r(), I !== b) return;
      bm({
        cinematics: D,
        sceneId: O.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), L.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (I === b && (C.info("Playing first unseen canvasReady cinematic.", {
      sceneId: O.id,
      cinematicName: $.name
    }), await r(), I === b)) {
      bm({
        cinematics: u(O.id, D, f, { exceptName: $.name }),
        sceneId: O.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(O.id, $.name);
      } catch (R) {
        C.error("CanvasReady cinematic playback failed.", R, {
          sceneId: O.id,
          cinematicName: $.name
        });
      }
    }
  }
  return s(S, "onCanvasReady"), { onCanvasReady: S, setPendingCinematic: v };
}
s(EM, "createCinematicCanvasReadyController");
function SM(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
s(SM, "clearAllCanvasReadyProgress");
function bm({
  cinematics: e,
  sceneId: t,
  runLogger: n,
  resolveAllTargets: i,
  applyAllSegmentLandingStates: r
}) {
  for (const { name: o, data: a } of e)
    try {
      const { targets: l } = i(a);
      r(a, l);
    } catch (l) {
      n.error("Failed to apply landing states for seen cinematic.", l, {
        sceneId: t,
        cinematicName: o
      });
    }
}
s(bm, "applyLandingStatesForCinematics");
const ud = new tu(), dd = P("cinematic"), CM = me("cinematic", { logger: dd });
let Wa = null;
const Yy = EM({
  logger: dd,
  playbackSession: ud,
  playCinematic: /* @__PURE__ */ s((...e) => Wa(...e), "playCinematic"),
  waitForReady: PA,
  waitForTagger: qy,
  getCinematicData: ol,
  listCanvasReadyCinematics: aM,
  findSavedProgressCandidate: sM,
  findFirstUnseenCinematic: lM,
  listSeenCinematics: cM,
  getSavedProgress: Wy,
  hasSeenCinematic: YA,
  clearProgress: Vy,
  resolveAllTargets: ed,
  applyAllSegmentLandingStates: jy
});
({ playCinematic: Wa } = TM({
  playbackSession: ud,
  setPendingCinematic: Yy.setPendingCinematic
}));
const wM = /* @__PURE__ */ s((e, t = "default") => JA({ sceneId: e, cinematicName: t }), "resetCinematic"), LM = /* @__PURE__ */ s((e, t, n = "default") => XA({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), IM = /* @__PURE__ */ s((e, t = "default") => QA({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), kM = /* @__PURE__ */ s((e, t = "default") => ZA({ sceneId: e, cinematicName: t }), "getSeenStatus"), OM = /* @__PURE__ */ s((e, t) => eM({ sceneId: e, cinematicName: t }), "hasCinematic");
function AM() {
  ud.revert({ applyState: be, canvas });
}
s(AM, "revertCinematic");
function MM() {
  Hooks.on("getSceneControlButtons", (e) => {
    oM({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ s(() => {
        new Jc({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
s(MM, "registerEditorButton");
function NM() {
  return CM.run(() => {
    Hooks.on("canvasReady", Yy.onCanvasReady), MM(), Hooks.once("ready", () => {
      KA();
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Wa,
        reset: wM,
        resetForUser: LM,
        resetForAll: IM,
        getSeenStatus: kM,
        has: OM,
        get: Va,
        list: WA,
        revert: AM,
        onPlaybackProgress: fM,
        TileAnimator: pi,
        registerBehaviour: ne,
        getBehaviour: ld,
        trigger: /* @__PURE__ */ s(async (t, n, i = "default") => {
          var a;
          const r = n ?? ((a = canvas.scene) == null ? void 0 : a.id);
          if (!r) return;
          const o = Va(r, i);
          o && (o.trigger && o.trigger !== t || await Wa(r, i));
        }, "trigger")
      }, dd.info("Cinematic API registered.", { version: 5 });
    });
  });
}
s(NM, "registerCinematicHooks");
function iu(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let a = t.x - (e.x + r), l = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * a + d * l, h = u * l - d * a;
    a = f, l = h;
  }
  return a += r, l += o, a >= 0 && a <= n && l >= 0 && l <= i;
}
s(iu, "pointWithinTile");
tl("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = Mn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, a = [];
  for (const { placeable: g } of o) {
    const y = new pi(g, e.animation);
    y.start("idle"), a.push({ placeable: g, animator: y });
  }
  const l = document.getElementById("board");
  let c = null;
  const u = /* @__PURE__ */ s((g) => {
    const y = canvas.activeLayer;
    if (!y) return;
    const T = y.toLocal(g);
    if (!T || isNaN(T.x) || isNaN(T.y)) return;
    let b = !1;
    for (const { placeable: E, animator: v } of a)
      iu(E.document, T) ? (b = !0, v.state !== "hover" && v.setState("hover")) : v.state === "hover" && v.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ s((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const T = y.toLocal(g);
    isNaN(T.x) || isNaN(T.y) || !o.filter(({ doc: E }) => iu(E, T)).sort((E, v) => (v.doc.sort ?? 0) - (E.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
  }, "onPointerDown");
  l == null || l.addEventListener("pointerdown", d, { capture: !0 });
  const f = /* @__PURE__ */ s(() => {
    h(), i(t.signal.reason ?? "aborted");
  }, "onAbort");
  t.signal.addEventListener("abort", f, { once: !0 });
  function h() {
    l == null || l.removeEventListener("pointerdown", d, { capture: !0 }), l == null || l.removeEventListener("pointermove", u), t.signal.removeEventListener("abort", f);
    for (const { animator: g } of a)
      g.detach();
    c !== null ? (document.body.style.cursor = c, c = null) : document.body.style.cursor = "";
  }
  s(h, "cleanup");
}) : Promise.reject(new Error('await tile-click: "target" is required')));
NM();
const Ky = P("placeable-picker"), xM = me("placeable-picker", { logger: Ky });
function _M() {
  return xM.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ s((t) => ja.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: Mn,
        /** Parse a selector string into { type, value }. */
        parseSelector: Qu,
        /** Build a selector string from { type, value }. */
        buildSelector: H0,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Jp,
        /** Canvas highlight utilities. */
        highlight: {
          add: Ua,
          remove: or,
          has: hy,
          clearAll: gy
        }
      }, Ky.info("API registered.");
    });
  });
}
s(_M, "registerPlaceablePickerHooks");
_M();
const qr = "canvas-popup", DM = 100;
function PM(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
s(PM, "canvasToScreen");
function FM() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
s(FM, "getZoom");
function ru(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
s(ru, "resolveUnit");
function vm(e) {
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
s(vm, "resolveCanvasPopupAnchor");
function $M({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? RM(t).width : ru(e, n);
}
s($M, "resolveCanvasPopupWidth");
function RM(e) {
  var i, r, o, a, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (a = globalThis.canvas) == null ? void 0 : a.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
s(RM, "getCanvasPopupAnchorSize");
function HM(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
s(HM, "getCanvasPopupAnchorPoint");
function BM(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 0 && (e.contains(r.target) || t());
  }
  return s(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
s(BM, "attachClickOutside");
function qM(e, t) {
  let n = !1;
  function i(r) {
    n && r.button === 2 && (e.contains(r.target) || t());
  }
  return s(i, "handler"), requestAnimationFrame(() => {
    n = !0;
  }), document.addEventListener("pointerdown", i, !0), () => {
    document.removeEventListener("pointerdown", i, !0);
  };
}
s(qM, "attachRightClickOutside");
function UM(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return s(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
s(UM, "attachEscape");
function jM({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(BM(e, () => n("clickOutside"))), t.rightClickOutside && i.push(qM(e, () => n("rightClickOutside"))), t.escape && i.push(UM(e, () => n("escape"))), i;
}
s(jM, "attachCanvasPopupDismissals");
function VM({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = qr, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = DM;
  const n = document.createElement("div");
  return n.className = `${qr}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
s(VM, "createCanvasPopupDom");
function WM({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = $M({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
s(WM, "applyCanvasPopupContentWidth");
function GM(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
s(GM, "setCanvasPopupContent");
function zM(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${qr}--visible`);
    });
    return;
  }
  e.classList.add(`${qr}--visible`);
}
s(zM, "revealCanvasPopupElement");
function YM(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${qr}--visible`);
  const n = /* @__PURE__ */ s(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
s(YM, "removeCanvasPopupElement");
const Yo = 8, Tm = 0.5, Em = Object.freeze({ x: -99999, y: -99999 });
function KM({
  element: e,
  anchor: t,
  offset: n,
  anchorX: i,
  anchorY: r,
  sizeUnit: o,
  clampToViewport: a,
  lastScreenPos: l
}) {
  if (!e) return { moved: !1, lastScreenPos: l };
  const c = HM(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = FM(), d = o !== "screen", f = {
    x: c.x + ru(n.x, o),
    y: c.y + ru(n.y, o)
  }, h = PM(f);
  if (Math.abs(h.x - l.x) < Tm && Math.abs(h.y - l.y) < Tm)
    return { moved: !1, lastScreenPos: l };
  JM({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = XM({ rect: m, anchorX: i, anchorY: r }), y = a ? QM({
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
s(KM, "repositionCanvasPopup");
function JM({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
s(JM, "applyPopupScale");
function XM({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
s(XM, "computePopupOriginOffset");
function QM({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - Yo, r = window.innerHeight - n.height - Yo;
  return {
    x: Math.max(Yo, Math.min(e, i)),
    y: Math.max(Yo, Math.min(t, r))
  };
}
s(QM, "clampPopupPosition");
function ZM({ logger: e }) {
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
        for (const a of o)
          try {
            a(n, ...r);
          } catch (l) {
            e.error("Canvas popup listener failed.", l, { event: i });
          }
    }
  };
}
s(ZM, "createCanvasPopupEventBus");
var yn, Ge, oi;
const zd = class zd {
  constructor() {
    A(this, yn, null);
    A(this, Ge, null);
    A(this, oi, null);
  }
  bind(t, n) {
    k(this, oi, n), p(this, yn) == null && k(this, yn, Hooks.on("canvasPan", () => {
      var i;
      return (i = p(this, oi)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !p(this, Ge)) {
      k(this, Ge, () => {
        var o;
        return (o = p(this, oi)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(p(this, Ge));
      return;
    }
    !n && p(this, Ge) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(p(this, Ge)), k(this, Ge, null));
  }
  dispose() {
    var t;
    p(this, yn) != null && (Hooks.off("canvasPan", p(this, yn)), k(this, yn, null)), p(this, Ge) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(p(this, Ge)), k(this, Ge, null)), k(this, oi, null);
  }
};
yn = new WeakMap(), Ge = new WeakMap(), oi = new WeakMap(), s(zd, "CanvasPopupTrackingController");
let ou = zd;
const Al = /* @__PURE__ */ new Set(), eN = P("canvas-popup.core"), Yd = class Yd {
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
    var n, i, r, o, a;
    this._anchor = vm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((a = t.dismiss) == null ? void 0 : a.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = ZM({ logger: eN }), this._tracking = new ou(), this._lastScreenPos = { ...Em };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = VM({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, WM({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), zM(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ s((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...jM({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, Al.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, Al.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (YM(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    GM(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = vm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...Em }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = KM({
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
    for (const t of [...Al])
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
s(Yd, "CanvasPopup");
let Ga = Yd;
const _n = "canvas-popup-options", tN = P("canvas-popup.option-list");
function nN({ sections: e = [] } = {}) {
  const t = /* @__PURE__ */ new Map(), n = document.createElement("div");
  n.className = _n;
  for (const l of e) {
    const c = document.createElement("div");
    c.className = `${_n}__section`;
    const u = document.createElement("div");
    u.className = `${_n}__header`, u.textContent = l.label, c.appendChild(u);
    for (const d of l.items) {
      const f = document.createElement("div");
      f.className = `${_n}__item`, d.active && f.classList.add(`${_n}__item--active`), f.dataset.key = l.key, f.dataset.value = d.value;
      const h = document.createElement("span");
      h.className = `${_n}__dot`, f.appendChild(h);
      const m = document.createElement("span");
      m.className = `${_n}__label`, m.textContent = d.label, f.appendChild(m), f.addEventListener("click", (g) => {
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
          tN.error("Option list listener failed.", f, { event: l });
        }
  }
  s(i, "emit");
  function r(l, c) {
    t.has(l) || t.set(l, /* @__PURE__ */ new Set()), t.get(l).add(c);
  }
  s(r, "on");
  function o(l, c) {
    var u;
    (u = t.get(l)) == null || u.delete(c);
  }
  s(o, "off");
  function a() {
    t.clear(), n.remove();
  }
  return s(a, "destroy"), { element: n, on: r, off: o, destroy: a };
}
s(nN, "createOptionList");
const Jy = P("canvas-popup"), iN = me("canvas-popup", { logger: Jy });
function rN() {
  return iN.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(x);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: Ga,
        content: { createOptionList: nN }
      }, Jy.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => Ga.destroyAll());
  });
}
s(rN, "registerCanvasPopupHooks");
rN();
function oN(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
s(oN, "buildAnimatorConfig");
function aN(e, t, n, i, {
  AnimatorClass: r = pi
} = {}) {
  Xy(e, i);
  const o = oN(n), a = new r(t, o);
  return a.start("idle"), i.set(e, a), a;
}
s(aN, "startHoverAnimator");
function Xy(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
s(Xy, "stopHoverAnimator");
const sN = P("tile-interactions.click-animation");
function Ml(e, t, n, i) {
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
s(Ml, "buildClickParams");
function lN(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
s(lN, "captureRefGeometry");
async function cN(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = br
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", a = i(o);
  if (!a) {
    sN.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? lN(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await a.execute(
      Ml(r, t, m, d),
      { durationMS: l, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = l / 2;
  await a.execute(
    Ml(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await a.execute(
    Ml(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
s(cN, "playClickAnimation");
function Qy(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
s(Qy, "hasAnimationStates");
function uN({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = Qy(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, a = i.macro || null;
  return !r && !o && !a ? null : {
    doc: e,
    placeable: t,
    animConfig: i,
    clickConfig: o,
    macroUuid: a,
    placeableType: n,
    hasAnimations: r
  };
}
s(uN, "buildWatchedPlaceableEntry");
const dN = "eidolon-utilities";
async function fN(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: a = /* @__PURE__ */ s(() => null, "getHoveredPlaceableId"),
  playAnimation: l = cN,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${dN}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), Qy(e.animConfig) && (r(d, e.placeable, e.animConfig), a() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
s(fN, "handleWatchedPlaceableClick");
function mN(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, a = n.height ?? 0, l = e.rotation ?? 0, c = i + o / 2, u = r + a / 2;
  let d = t.x - c, f = t.y - u;
  if (l !== 0) {
    const h = Math.toRadians(l), m = Math.cos(h), g = Math.sin(h), y = m * d + g * f, T = m * f - g * d;
    d = y, f = T;
  }
  switch (d += o / 2, f += a / 2, n.type) {
    case "r":
      return d >= 0 && d <= o && f >= 0 && f <= a;
    case "e": {
      const h = o / 2, m = a / 2;
      if (h <= 0 || m <= 0) return !1;
      const g = (d - h) / h, y = (f - m) / m;
      return g * g + y * y <= 1;
    }
    case "p": {
      const h = n.points;
      return !Array.isArray(h) || h.length < 6 ? !1 : hN(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= a;
    default:
      return !1;
  }
}
s(mN, "pointWithinDrawing");
function hN(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, a = r - 2; o < r; a = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[a], d = n[a + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
s(hN, "pointInPolygon");
function Sm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
s(Sm, "canvasEventToLocalPoint");
function Cm(e, t, {
  pointWithinTileFn: n = iu,
  pointWithinDrawingFn: i = mN
} = {}) {
  let r = null, o = -1 / 0;
  for (const a of t.values()) {
    if (!(a.placeableType === "drawing" ? i(a.doc, e) : n(a.doc, e))) continue;
    const c = gN(a);
    c > o && (r = a, o = c);
  }
  return r;
}
s(Cm, "hitTestWatchedPlaceables");
function gN(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
s(gN, "getPlaceableSortScore");
function pN({
  hit: e,
  currentHoveredId: t,
  activeHoverAnimators: n,
  board: i,
  onTokenLayer: r,
  savedCursor: o
}) {
  var f, h, m, g;
  const a = (e == null ? void 0 : e.doc.id) ?? null;
  if (a === t)
    return { hoveredPlaceableId: t, savedCursor: o };
  t && ((f = n.get(t)) == null || f.setState("idle")), a && ((h = n.get(a)) == null || h.setState("hover"));
  const l = (m = e == null ? void 0 : e.animConfig) == null ? void 0 : m.cursor, c = !!((g = e == null ? void 0 : e.clickConfig) != null && g.length || e != null && e.macroUuid), u = !!(r && a && (l === !0 || l !== !1 && c));
  let d = o;
  return u ? (d === null && (d = (i == null ? void 0 : i.style.cursor) ?? ""), i && (i.style.cursor = "pointer")) : d !== null && (i && (i.style.cursor = d), d = null), { hoveredPlaceableId: a, savedCursor: d };
}
s(pN, "updatePlaceableHoverState");
function yN({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
s(yN, "resetPlaceableHoverState");
function bN({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(a) {
    var f;
    const l = Sm(a);
    if (!l) return;
    const c = Cm(l, e.watchedPlaceables), u = document.getElementById("board"), d = pN({
      hit: c,
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: u,
      onTokenLayer: (f = canvas.tokens) == null ? void 0 : f.active,
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = d.hoveredPlaceableId, e.savedCursor = d.savedCursor;
  }
  s(i, "onPointerMove");
  function r(a) {
    var u, d;
    if (a.button !== 0 || !((u = canvas.tokens) != null && u.active)) return;
    const l = Sm(a);
    if (!l) return;
    const c = Cm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || fN(c, {
      clickingPlaceables: e.clickingPlaceables,
      toggleStates: e.toggleStates,
      stopHoverAnimator: n,
      startHoverAnimator: t,
      activeHoverAnimators: e.activeHoverAnimators,
      getHoveredPlaceableId: /* @__PURE__ */ s(() => e.hoveredPlaceableId, "getHoveredPlaceableId")
    }));
  }
  s(r, "onPointerDown");
  function o() {
    const a = yN({
      currentHoveredId: e.hoveredPlaceableId,
      activeHoverAnimators: e.activeHoverAnimators,
      board: document.getElementById("board"),
      savedCursor: e.savedCursor
    });
    e.hoveredPlaceableId = a.hoveredPlaceableId, e.savedCursor = a.savedCursor;
  }
  return s(o, "onPointerLeave"), {
    onPointerMove: i,
    onPointerDown: r,
    onPointerLeave: o
  };
}
s(bN, "createBoardPointerController");
const Nl = "eidolon-utilities", vN = "tile-animations", TN = "tile-interactions", EN = "idle-animation";
function SN(e) {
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
s(SN, "migrateIdleTweenToAlways");
function Zy(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Nl, vN);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Nl, EN), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Nl, TN);
  let r = [], o = [], a = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(SN);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? a = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], a = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || a.length > 0 || l.length > 0 ? { always: r, idle: o, hover: a, click: l } : null;
}
s(Zy, "readUnifiedConfig");
function CN({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Zy,
  buildEntry: i = uN,
  getBoard: r = /* @__PURE__ */ s(() => document.getElementById("board"), "getBoard")
} = {}) {
  const o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new Set(), u = {
    watchedPlaceables: o,
    activeHoverAnimators: a,
    toggleStates: l,
    clickingPlaceables: c,
    hoveredPlaceableId: null,
    savedCursor: null
  };
  function d(b, E, v) {
    return e == null ? void 0 : e(b, E, v, a);
  }
  s(d, "startAnimator");
  function f(b) {
    return t == null ? void 0 : t(b, a);
  }
  s(f, "stopAnimator");
  function h() {
    for (const b of Array.from(a.keys()))
      f(b);
    o.clear(), c.clear(), u.hoveredPlaceableId = null, T();
  }
  s(h, "resetForRebuild");
  function m(b, E, v) {
    const S = n(b), I = i({ doc: b, placeable: E, placeableType: v, config: S });
    return I ? (o.set(b.id, I), I.hasAnimations && d(b.id, E, S), I) : null;
  }
  s(m, "registerPlaceable");
  function g(b, E) {
    const v = b == null ? void 0 : b.id;
    if (!v) return null;
    const S = b.object;
    if (!S)
      return y(b), null;
    const I = n(b), C = i({ doc: b, placeable: S, placeableType: E, config: I });
    return C ? (f(v), o.set(v, C), C.hasAnimations && d(v, S, I), C) : (y(b), null);
  }
  s(g, "updatePlaceable");
  function y(b) {
    const E = b == null ? void 0 : b.id;
    return E ? (f(E), o.delete(E), c.delete(E), u.hoveredPlaceableId === E && (u.hoveredPlaceableId = null, T()), !0) : !1;
  }
  s(y, "removePlaceable");
  function T() {
    if (u.savedCursor === null) return;
    const b = r();
    b && (b.style.cursor = u.savedCursor), u.savedCursor = null;
  }
  return s(T, "restoreSavedCursor"), {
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
s(CN, "createInteractionSession");
function wN(e, t) {
  var r, o;
  const n = (r = e == null ? void 0 : e.tiles) == null ? void 0 : r.placeables;
  if (Array.isArray(n))
    for (const a of n)
      t(a.document, a, "tile");
  const i = (o = e == null ? void 0 : e.drawings) == null ? void 0 : o.placeables;
  if (Array.isArray(i))
    for (const a of i)
      t(a.document, a, "drawing");
}
s(wN, "scanCanvasInteractionPlaceables");
function LN(e, {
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
s(LN, "attachBoardInteractionListeners");
function IN(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
s(IN, "detachBoardInteractionListeners");
let za = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Qt = CN({
  startHoverAnimator: aN,
  stopHoverAnimator: Xy
}), xl = bN({
  state: Qt.state,
  startHoverAnimator: Qt.startAnimator,
  stopHoverAnimator: Qt.stopAnimator
});
function kN(e, t, n) {
  Qt.registerPlaceable(e, t, n);
}
s(kN, "registerPlaceable");
function al() {
  Qt.resetForRebuild(), ab(), wN(canvas, kN), Qt.hasWatchedPlaceables && ob();
}
s(al, "rebuild");
function ON() {
  al();
}
s(ON, "refreshInteractions");
function eb(e) {
  nb(e, "tile");
}
s(eb, "updateTile");
function AN(e) {
  ib(e);
}
s(AN, "removeTile");
function tb(e) {
  nb(e, "drawing");
}
s(tb, "updateDrawing");
function MN(e) {
  ib(e);
}
s(MN, "removeDrawing");
function nb(e, t) {
  Qt.updatePlaceable(e, t), rb();
}
s(nb, "updatePlaceable");
function ib(e) {
  Qt.removePlaceable(e), rb();
}
s(ib, "removePlaceable");
function rb() {
  if (!Qt.hasWatchedPlaceables) {
    ab();
    return;
  }
  za.pointerMove || ob();
}
s(rb, "syncListeners");
function ob() {
  const e = document.getElementById("board");
  za = LN(e, {
    onPointerMove: xl.onPointerMove,
    onPointerDown: xl.onPointerDown,
    onPointerLeave: xl.onPointerLeave
  });
}
s(ob, "attachCurrentBoardListeners");
function ab() {
  const e = document.getElementById("board");
  za = IN(e, za);
}
s(ab, "detachCurrentBoardListeners");
const sb = [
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
], NN = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], Ya = {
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
}, ha = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, lb = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function cb(e, t) {
  var o;
  const n = ((o = e.querySelector(".ti-effect__type")) == null ? void 0 : o.value) ?? "float", i = t[n], r = { name: n };
  if (i)
    for (const a of i) {
      const l = e.querySelector(`.ti-effect__${a.key}`);
      if (l)
        if (a.type === "color")
          r[a.key] = l.value;
        else if (a.type === "select")
          r[a.key] = l.value;
        else {
          const c = Number.parseFloat(l.value);
          Number.isNaN(c) || (r[a.key] = c);
        }
    }
  return r;
}
s(cb, "readEffectSlot");
function ub(e) {
  var u, d, f, h, m, g, y, T, b, E, v, S, I, C;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const L = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? Ni.fromColor, O = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((T = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : T.value) ?? Ni.toColor, N = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: L, toColor: O, mode: N, ...o };
  }
  if (t === "tile-scale") {
    const L = Number.parseFloat((E = e.querySelector(".ti-click__from-scale")) == null ? void 0 : E.value), O = Number.parseFloat((v = e.querySelector(".ti-click__to-scale")) == null ? void 0 : v.value);
    return Number.isNaN(L) || Number.isNaN(O) || L <= 0 || O <= 0 ? null : { type: "tile-scale", fromScale: L, toScale: O, ...o };
  }
  const a = ((S = e.querySelector(".ti-click__attribute")) == null ? void 0 : S.value) ?? Ci.attribute, l = Number.parseFloat((I = e.querySelector(".ti-click__from")) == null ? void 0 : I.value), c = Number.parseFloat((C = e.querySelector(".ti-click__to")) == null ? void 0 : C.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: a, from: l, to: c, ...o };
}
s(ub, "readClickSlot");
function wm(e, t) {
  var o, a, l;
  const n = ((a = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : a.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: _l(e, "ti-always-slot", t),
    idle: _l(e, "ti-idle-slot", t),
    hover: _l(e, "ti-hover-slot", t),
    click: xN(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
s(wm, "readTileAnimationFormConfig");
function _l(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = cb(r, n);
    o && i.push(o);
  }
  return i;
}
s(_l, "readAllEffectSlots");
function xN(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = ub(n);
    i && t.push(i);
  }
  return t;
}
s(xN, "readAllClickConfigs");
const Ko = "eidolon-utilities", Lm = "tile-animations", _N = "tile-interactions", DN = "idle-animation";
let Ri = null;
function PN({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (Ri) {
      Im(i);
      return;
    }
    const o = wm(t, Ya);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (Ri = new pi(r, o), Ri.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    Im();
    const r = wm(t, Ya), o = FN(r), a = {
      [`flags.${Ko}.-=${Lm}`]: null,
      [`flags.${Ko}.-=${_N}`]: null,
      [`flags.${Ko}.-=${DN}`]: null
    };
    e.update(a).then(() => {
      if (o)
        return e.update({ [`flags.${Ko}.${Lm}`]: r });
    });
  });
}
s(PN, "bindTileAnimationSectionActions");
function FN(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
s(FN, "hasTileAnimationFormData");
function Im(e = null) {
  Ri && (Ri.detach(), Ri = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
s(Im, "stopPreview");
function $N(e, t) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Options", n.appendChild(i), e.appendChild(n);
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = "Pointer cursor on hover";
  const a = document.createElement("input");
  a.type = "checkbox", a.classList.add("ti-cursor-check"), a.checked = t.cursor ?? !1, r.append(o, a), e.appendChild(r);
}
s($N, "appendInteractionOptions");
function RN(e, t) {
  const n = document.createElement("p");
  n.classList.add("idle-anim__hint"), n.textContent = "Execute a macro when clicked. Drag a macro here or paste its UUID.", e.appendChild(n);
  const i = document.createElement("div");
  i.classList.add("form-group", "ti-macro");
  const r = document.createElement("label");
  r.textContent = "Macro", i.appendChild(r);
  const o = document.createElement("input");
  o.type = "text", o.classList.add("ti-macro__uuid"), o.placeholder = "Drag a macro here or paste UUID", o.value = t.macro ?? "", i.appendChild(o);
  const a = document.createElement("button");
  a.type = "button", a.classList.add("ti-macro__clear"), a.innerHTML = '<i class="fa-solid fa-xmark"></i>', a.title = "Clear macro", a.addEventListener("click", () => {
    o.value = "";
  }), i.appendChild(a), BN(i, o), e.appendChild(i);
}
s(RN, "appendMacroField");
function HN(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
s(HN, "appendPreviewActions");
function BN(e, t) {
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
s(BN, "bindMacroDrop");
let Y = null;
function Dl() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
s(Dl, "clearInsertIndicators");
function km(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
s(km, "setDragActive");
function Ka(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
s(Ka, "notifyReorder");
function db(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    Y = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), km(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!Y || Y.group !== t || Y.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), a = o.top + o.height / 2, l = r.clientY < a ? "before" : "after";
    (Y.insertTarget !== e || Y.insertMode !== l) && (Dl(), e.classList.add(l === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), Y.insertTarget = e, Y.insertMode = l);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (Y == null ? void 0 : Y.insertTarget) === e && (Y.insertTarget = null, Y.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), Dl(), !Y || Y.group !== t || Y.card === e) return;
    const o = Y.card, a = Y.sourceContainer, l = e.parentElement;
    Y.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), Ka(l, o), a !== l && Ka(a, o), Y = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), Dl(), km(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    Y = null;
  });
}
s(db, "makeDraggable");
function fb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !Y || Y.group !== t) return;
    const r = Y.card, o = Y.sourceContainer;
    e.appendChild(r), Ka(e, r), o !== e && Ka(o, r), Y = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
s(fb, "makeDropContainer");
function wi(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("select");
  o.classList.add(t);
  for (const a of n) {
    const l = document.createElement("option");
    l.value = a.value, l.textContent = a.label, a.selected && (l.selected = !0), o.appendChild(l);
  }
  return i.append(r, o), i;
}
s(wi, "buildSelectGroup");
function Li(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const a = document.createElement("input");
  a.type = "number", a.classList.add(t), a.value = String(n);
  for (const [l, c] of Object.entries(i)) a.setAttribute(l, c);
  return r.append(o, a), r;
}
s(Li, "buildNumberGroup");
function au(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("form-group");
  const r = document.createElement("label");
  r.textContent = e;
  const o = document.createElement("div");
  o.classList.add("idle-anim__color-wrapper");
  const a = document.createElement("input");
  a.type = "color", a.classList.add(t), a.value = n;
  const l = document.createElement("input");
  return l.type = "text", l.classList.add(`${t}-text`), l.value = n, l.maxLength = 7, a.addEventListener("input", () => {
    l.value = a.value;
  }), l.addEventListener("change", () => {
    /^#[0-9a-f]{6}$/i.test(l.value) && (a.value = l.value);
  }), o.append(a, l), i.append(r, o), i;
}
s(au, "buildColorGroup");
function Om(e) {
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
  const n = sb.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
s(Om, "summarizeEffectConfig");
function Am(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const a = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${a} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = lb.find((a) => a.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
s(Am, "summarizeClickConfig");
function sl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const a = r.querySelector(".idle-anim__slot-title");
    a && (a.textContent = `${n} ${o + 1}`);
  });
}
s(sl, "renumberSlots");
function Mm(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = Yu(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const a = document.createElement("div");
  a.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Am(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", a.append(l, c, u, d), o.appendChild(a);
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
  function g(E, v) {
    if (m.innerHTML = "", E === "tile-tint") {
      const S = ir(), I = v.fromColor ?? Ni.fromColor, C = v.toColor ?? Ni.toColor, L = v.mode ?? "oklch", O = document.createElement("div");
      O.classList.add("idle-anim__range-row"), O.appendChild(au("From", "ti-click__from-color", I)), O.appendChild(au("To", "ti-click__to-color", C)), m.appendChild(O), m.appendChild(wi(
        "Interpolation",
        "ti-click__color-mode",
        S.map((N) => ({ value: N, label: N, selected: N === L }))
      ));
    } else if (E === "tile-scale") {
      const S = v.fromScale ?? ha.fromScale, I = v.toScale ?? ha.toScale, C = document.createElement("div");
      C.classList.add("idle-anim__range-row"), C.appendChild(Li("From", "ti-click__from-scale", S, { step: "0.01", min: "0.01" })), C.appendChild(Li("To", "ti-click__to-scale", I, { step: "0.01", min: "0.01" })), m.appendChild(C);
      const L = document.createElement("p");
      L.classList.add("idle-anim__hint"), L.textContent = "1.0 = original size. Scales from center.", m.appendChild(L);
    } else {
      const S = v.attribute ?? Ci.attribute, I = v.from ?? Ci.from, C = v.to ?? Ci.to;
      m.appendChild(wi(
        "Attribute",
        "ti-click__attribute",
        lb.map((O) => ({ value: O.value, label: O.label, selected: O.value === S }))
      ));
      const L = document.createElement("div");
      L.classList.add("idle-anim__range-row"), L.appendChild(Li("From", "ti-click__from", I, { step: "0.01" })), L.appendChild(Li("To", "ti-click__to", C, { step: "0.01" })), m.appendChild(L);
    }
  }
  s(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? Ni.period : Ci.period), T = e.easing ?? "easeOutCubic";
  f.appendChild(Li("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(wi(
    "Easing",
    "ti-click__easing",
    r.map((E) => ({ value: E, label: E, selected: E === T }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const E = b.value;
    g(E, E === "tile-tint" ? Ni : E === "tile-scale" ? ha : Ci);
  }), a.addEventListener("click", (E) => {
    if (!E.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const v = ub(o);
      v && (u.textContent = Am(v));
    }
  }), d.addEventListener("click", (E) => {
    E.stopPropagation();
    const v = o.parentElement;
    o.remove(), v && sl(v, "ti-click-slot", "Animation");
  }), db(o, { dropGroup: "click" }), o;
}
s(Mm, "buildClickSlot");
function Nm(e, t, n, i) {
  const r = e.name ?? "float", o = Yu(), a = ir(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = Om(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(qN(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function y(b, E) {
    g.innerHTML = "";
    const v = Ya[b];
    if (v)
      for (const S of v) {
        const I = E[S.key] ?? S.default;
        if (S.type === "color")
          g.appendChild(au(S.label, `ti-effect__${S.key}`, I));
        else if (S.type === "select") {
          let C;
          S.options === "interpolation" ? C = a.map((L) => ({ value: L, label: L, selected: L === I })) : Array.isArray(S.options) ? C = S.options.map((L) => ({ value: L.value, label: L.label, selected: L.value === I })) : C = o.map((L) => ({ value: L, label: L, selected: L === I })), g.appendChild(wi(S.label, `ti-effect__${S.key}`, C));
        } else
          g.appendChild(Li(S.label, `ti-effect__${S.key}`, I, S.attrs ?? {}));
      }
  }
  s(y, "renderParams"), y(r, e), l.appendChild(m);
  const T = l.querySelector(".ti-effect__type");
  return T == null || T.addEventListener("change", () => {
    y(T.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const E = cb(l, Ya);
      E && (f.textContent = Om(E));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const E = l.parentElement;
    l.remove(), E && sl(E, n, i);
  }), db(l, { dropGroup: "effect" }), l;
}
s(Nm, "buildEffectSlot");
function qN(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of sb) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const a = document.createElement("optgroup");
  a.label = "Tweens";
  for (const l of NN) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), a.appendChild(c);
  }
  return r.appendChild(a), n.appendChild(r), n;
}
s(qN, "buildEffectTypeSelect");
function UN(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = Mm(ha, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const a = document.createElement("p");
  a.classList.add("idle-anim__hint"), a.textContent = "One-shot animation on click.", e.appendChild(a);
  for (let l = 0; l < t.length; l++)
    r.appendChild(Mm(t[l], l));
  return e.appendChild(r), fb(r, {
    dropGroup: "click",
    onDrop() {
      sl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
s(UN, "appendClickSection");
const jN = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
function Pl(e, {
  heading: t,
  hint: n,
  configs: i,
  slotClass: r,
  titlePrefix: o,
  dropGroup: a,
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
    const m = d.querySelectorAll(`.${r}`).length, g = Nm(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(Nm(i[m], m, r, o));
  return e.appendChild(d), fb(d, {
    dropGroup: a,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of jN)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      sl(d, r, o);
    }
  }), d;
}
s(Pl, "buildEffectCategory");
const VN = "eidolon-idle-animation", WN = "fa-solid fa-wave-pulse";
function GN(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
s(GN, "getPlaceableDocument");
function zN(e) {
  const t = Zy(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  return n.classList.add("eidolon-tile-interactions"), Pl(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), Pl(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), Pl(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  }), UN(n, t.click ?? []), $N(n, t), RN(n, t), HN(n), n;
}
s(zN, "buildSectionContent");
function mb(e, t) {
  var l;
  const n = ge(t);
  if (!n) return;
  const i = GN(e);
  if (!i) return;
  const r = Uu(e, n, VN, "Animations", WN);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = zN(i);
  r.appendChild(a), (l = e.setPosition) == null || l.call(e, { height: "auto" }), PN({ doc: i, section: a, parentForm: o });
}
s(mb, "renderAnimationSection");
P("idle-animations.loop-runner");
const Ja = /* @__PURE__ */ new Map();
function hb(e) {
  const t = Ja.get(e);
  t && (t.controller.abort(), Ja.delete(e), t.restore());
}
s(hb, "stopLoopByKey");
function gb(e) {
  const t = `${e}::`;
  for (const n of [...Ja.keys()])
    n.startsWith(t) && hb(n);
}
s(gb, "stopLoopsForTile");
function pb() {
  for (const e of [...Ja.keys()])
    hb(e);
}
s(pb, "stopAllLoops");
const fd = "eidolon-utilities", yb = P("tile-interactions"), YN = me("tile-interactions", { logger: yb }), bb = ["tile-animations", "tile-interactions", "idle-animation"];
function KN() {
  pb(), al();
}
s(KN, "onCanvasTearDown");
function JN() {
  pb(), al();
}
s(JN, "onCanvasReady$2");
function XN(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[fd];
  !n || !bb.some((o) => o in n || `-=${o}` in n) || (gb(e.id), eb(e));
}
s(XN, "onUpdateTile");
function QN(e) {
  eb(e);
}
s(QN, "onCreateTile");
function ZN(e) {
  gb(e.id), AN(e);
}
s(ZN, "onDeleteTile");
function ex(e, t) {
  mb(e, t);
}
s(ex, "onRenderTileConfig");
function tx(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[fd];
  !n || !bb.some((o) => o in n || `-=${o}` in n) || tb(e);
}
s(tx, "onUpdateDrawing");
function nx(e) {
  tb(e);
}
s(nx, "onCreateDrawing");
function ix(e) {
  MN(e);
}
s(ix, "onDeleteDrawing");
function rx(e, t) {
  mb(e, t);
}
s(rx, "onRenderDrawingConfig");
function ox() {
  return YN.run(() => {
    Hooks.on("canvasTearDown", KN), Hooks.on("canvasReady", JN), Hooks.on("createTile", QN), Hooks.on("updateTile", XN), Hooks.on("deleteTile", ZN), Hooks.on("renderTileConfig", ex), Hooks.on("createDrawing", nx), Hooks.on("updateDrawing", tx), Hooks.on("deleteDrawing", ix), Hooks.on("renderDrawingConfig", rx), Hooks.once("ready", () => {
      const e = game.modules.get(fd);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: al,
        refresh: ON
      }, yb.info("Tile Interactions API registered."));
    });
  });
}
s(ox, "registerTileInteractionHooks");
ox();
const Xa = /* @__PURE__ */ new Map(), ax = P("door-links.behavior-registry");
function md(e, t) {
  Xa.has(e) && ax.warn("Door-link behavior already registered; overwriting.", { name: e }), Xa.set(e, t);
}
s(md, "registerBehavior");
function vb(e) {
  return Xa.get(e);
}
s(vb, "getBehavior");
function Qa() {
  return Xa;
}
s(Qa, "getAllBehaviors");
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
}, lx = {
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
}, Ur = "eidolon-utilities", su = "door-links", Tb = "door-link-default";
function Ot(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Ur]) == null ? void 0 : n[su]) ?? {};
}
s(Ot, "getDoorLinks");
function jr(e, t) {
  const n = { [`flags.${Ur}.${su}`]: t }, i = Ot(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${Ur}.${su}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
s(jr, "setDoorLinks");
function cx(e, t) {
  const n = Ot(e);
  let i = !1;
  const r = {};
  for (const [o, a] of Object.entries(n)) {
    const l = a.filter((c) => c !== t);
    l.length !== a.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? jr(e, r) : null;
}
s(cx, "removeWallFromAllLinks");
function hd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Ur]) == null ? void 0 : n[Tb]) ?? null;
}
s(hd, "getDefaultState");
function Eb(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${Ur}.${Tb}`]: t }, { render: !1 });
}
s(Eb, "captureDefaultState");
function Sb(e) {
  return hd(e) ? Promise.resolve() : Eb(e);
}
s(Sb, "ensureDefaultState");
const ux = P("door-links.controller");
async function Cb(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = Ot(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, a = [];
  let l = null;
  for (const c of r) {
    const u = vb(c);
    if (!u) {
      ux.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = hd(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            a.push({ _id: f, ...g });
          } else {
            l || (l = dx(n, e.id));
            const g = l.get(f);
            if ((g == null ? void 0 : g.length) > 0)
              continue;
            const y = u.revert(h, m);
            a.push({ _id: f, ...y });
          }
      }
  }
  a.length > 0 && await n.updateEmbeddedDocuments("Wall", a);
}
s(Cb, "onDoorStateChange");
function dx(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = Ot(i);
    for (const o of Object.values(r))
      for (const a of o)
        n.has(a) || n.set(a, []), n.get(a).push(i);
  }
  return n;
}
s(dx, "buildReverseIndex");
const Vr = /* @__PURE__ */ new WeakMap(), Za = /* @__PURE__ */ new Set();
function gd(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  lu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [a, l, c, u] = e.document.c, d = a - e.x, f = l - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), y = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const E of y)
    g.lineStyle(E.w, n, E.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const T = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const E = {
      elapsed: 0,
      fn: /* @__PURE__ */ s((v) => {
        E.elapsed += v;
        const S = (Math.sin(E.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * S);
      }, "fn")
    };
    canvas.app.ticker.add(E.fn), T.pulseData = E, Za.add(E);
  }
  return Vr.set(e, T), !0;
}
s(gd, "highlightWall");
function lu(e) {
  var n, i;
  if (!e) return;
  const t = Vr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), Za.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Vr.delete(e));
}
s(lu, "removeWallHighlight");
function wb() {
  var t, n, i;
  for (const r of Za)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  Za.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Vr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Vr.delete(r));
    }
}
s(wb, "clearWallHighlights");
let $n = null;
function fx(e) {
  var y, T, b, E, v;
  $n && $n.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: a } = e;
  let l = null;
  (y = canvas.walls) == null || y.activate();
  for (const S of ((T = canvas.walls) == null ? void 0 : T.controlled) ?? [])
    (b = S.release) == null || b.call(S);
  const c = /* @__PURE__ */ s((S, I) => {
    var O, N, D;
    if (!I) return;
    const C = S.document ?? S;
    if (a && C.id === a) {
      (O = ui.notifications) == null || O.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(C.id)) {
      (N = S.release) == null || N.call(S), n == null || n(C);
      return;
    }
    (D = S.release) == null || D.call(S), t(C);
  }, "onControl"), u = /* @__PURE__ */ s((S, I) => {
    I ? (l = S, gd(S, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === S && (lu(S), l = null);
  }, "onHover"), d = /* @__PURE__ */ s((S) => {
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ s((S) => {
    S.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (E = canvas.stage) == null || E.addEventListener("rightclick", f), (v = ui.notifications) == null || v.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var S;
    $n && ($n = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.removeEventListener("rightclick", f), l && (lu(l), l = null), i == null || i());
  }
  return s(g, "cancel"), $n = { cancel: g }, { cancel: g };
}
s(fx, "enterWallPickMode");
function mx() {
  $n && $n.cancel();
}
s(mx, "cancelWallPickMode");
function hx(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
s(hx, "formatWallCoords");
function gx(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
s(gx, "shortWallId");
function Lb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
s(Lb, "collectLinkedWallIds");
function px(e) {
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
s(px, "classifyWall");
function yx(e, t) {
  let n = !1;
  const i = {};
  for (const [r, o] of Object.entries(e ?? {})) {
    const a = o.filter((l) => t(l));
    a.length !== o.length && (n = !0), a.length > 0 && (i[r] = a);
  }
  return {
    links: i,
    pruned: n
  };
}
s(yx, "pruneDoorLinks");
async function bx({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ s(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = Lb(n), o = [];
  for (const a of e) {
    const l = a == null ? void 0 : a.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
s(bx, "addSelectedWallsToBehavior");
async function vx({
  links: e = {},
  getWall: t,
  captureDefaultState: n = /* @__PURE__ */ s(async () => {
  }, "captureDefaultState")
} = {}) {
  let i = 0;
  for (const r of Object.values(e))
    for (const o of r) {
      const a = t == null ? void 0 : t(o);
      a && (await n(a), i++);
    }
  return { count: i };
}
s(vx, "recaptureLinkedWallDefaults");
function Tx({
  wallIds: e = [],
  getWall: t,
  canvasWalls: n = ((r) => (r = globalThis.canvas) == null ? void 0 : r.walls)(),
  notifications: i = ((o) => (o = globalThis.ui) == null ? void 0 : o.notifications)()
} = {}) {
  var u, d, f, h;
  if (!Array.isArray(e) || e.length === 0)
    return (u = i == null ? void 0 : i.info) == null || u.call(i, "No walls to select."), { selected: 0, deselected: !1 };
  (d = n == null ? void 0 : n.activate) == null || d.call(n);
  const a = e.map((m) => {
    var g;
    return (g = t == null ? void 0 : t(m)) == null ? void 0 : g.object;
  }).filter(Boolean);
  if (a.length > 0 && a.every((m) => m.controlled)) {
    for (const m of a) m.release();
    return { selected: 0, deselected: !0 };
  }
  (f = n == null ? void 0 : n.releaseAll) == null || f.call(n);
  let c = 0;
  for (const m of a)
    m.control({ releaseOthers: !1 }), c++;
  return (h = i == null ? void 0 : i.info) == null || h.call(i, `Selected ${c} wall(s).`), { selected: c, deselected: !1 };
}
s(Tx, "selectLinkedWallPlaceables");
function Ex({
  links: e = {},
  getWall: t,
  behaviors: n,
  highlightWall: i,
  defaultColor: r = 16739115
} = {}) {
  var a, l;
  let o = 0;
  for (const [c, u] of Object.entries(e)) {
    const d = ((l = (a = n == null ? void 0 : n.get) == null ? void 0 : a.call(n, c)) == null ? void 0 : l.highlightColor) ?? r;
    for (const f of u) {
      const h = t == null ? void 0 : t(f), m = h == null ? void 0 : h.object;
      m && (i(m, { color: d }), o++);
    }
  }
  return { highlighted: o };
}
s(Ex, "highlightLinkedWalls");
function pd(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: a } = px(e);
  r.classList.add(a), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${gx(e.id)}  ${hx(e)}`, l.appendChild(c);
  const u = hd(e);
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
    g && gd(g, { color: ((y = Qa().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
s(pd, "buildWallEntry");
function es(e) {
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
s(es, "readLinksFromDOM");
const ht = "eidolon-door-links";
function Sx(e, t, n, i, r, o) {
  const a = document.createElement("div");
  a.classList.add("dl-behavior-section"), a.dataset.behavior = e;
  const { count: l, wallList: c } = Cx(a, t, n);
  function u() {
    const f = c.querySelectorAll(".dl-wall-entry");
    l.textContent = `(${f.length})`;
  }
  s(u, "updateCount");
  function d(f, h) {
    u(), o();
  }
  s(d, "handleRemove");
  for (const f of n) {
    const h = r.walls.get(f);
    h && c.appendChild(pd(h, e, i, d));
  }
  return wx(a, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), Lx(a, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), Ix(a, c, r), a;
}
s(Sx, "buildBehaviorSection");
function Cx(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("dl-behavior-section__header");
  const r = document.createElement("i");
  r.className = t.icon;
  const o = document.createElement("span");
  o.classList.add("dl-behavior-section__title"), o.textContent = t.label;
  const a = document.createElement("span");
  a.classList.add("dl-behavior-section__count"), a.textContent = `(${n.length})`;
  const l = document.createElement("span");
  l.classList.add("dl-behavior-section__header-actions"), l.append(
    Fl("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
    Fl("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
    Fl("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
  ), i.append(r, o, a, l), e.appendChild(i);
  const c = document.createElement("p");
  c.classList.add("dl-behavior-section__desc"), c.textContent = t.description, e.appendChild(c);
  const u = document.createElement("div");
  return u.classList.add("dl-behavior-section__walls"), e.appendChild(u), { count: a, wallList: u };
}
s(Cx, "appendBehaviorSectionChrome");
function Fl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
s(Fl, "createHeaderButton");
function wx(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: a
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), fx({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ s(() => Lb(es(e.closest(`.${ht}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ s(async (u) => {
        await Sb(u), t.appendChild(pd(u, n, i, a)), o(), r();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ s((u) => {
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
s(wx, "bindPickButton");
function Lx(e, t, {
  behaviorDef: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: a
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
    const d = await bx({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: es(e.closest(`.${ht}`)),
      ensureDefaultState: Sb
    });
    for (const y of d.addedDocs)
      t.appendChild(pd(y, e.dataset.behavior, i, a));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
s(Lx, "bindAddSelectedButton");
function Ix(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((a) => a.dataset.wallId);
    Tx({
      wallIds: o,
      getWall: /* @__PURE__ */ s((a) => n.walls.get(a), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
s(Ix, "bindSelectAllButton");
function sr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ht);
  const r = Ot(e), { links: o, pruned: a } = yx(r, (m) => t.walls.has(m));
  a && jr(e, o);
  const l = Qa(), c = /* @__PURE__ */ s(() => {
    const m = es(i);
    jr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const y = o[m] ?? [];
    i.appendChild(Sx(m, g, y, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var T;
    m.stopPropagation();
    const g = es(i), y = await vx({
      links: g,
      getWall: /* @__PURE__ */ s((b) => t.walls.get(b), "getWall"),
      captureDefaultState: Eb
    });
    (T = ui.notifications) == null || T.info(`Re-captured defaults for ${y.count} linked wall(s).`), n();
  }), i.appendChild(u), Ex({
    links: o,
    getWall: /* @__PURE__ */ s((m) => t.walls.get(m), "getWall"),
    behaviors: Qa(),
    highlightWall: gd
  });
  const d = /* @__PURE__ */ s((m, g) => {
    var b;
    const y = ((b = m.document) == null ? void 0 : b.id) ?? m.id, T = i.querySelector(`.dl-wall-entry[data-wall-id="${y}"]`);
    T && T.classList.toggle("dl-wall-entry--selected", g);
  }, "syncSelection"), f = Hooks.on("controlWall", d);
  i._dlSelectionHookId = f;
  for (const m of i.querySelectorAll(".dl-wall-entry")) {
    const g = t.walls.get(m.dataset.wallId);
    (h = g == null ? void 0 : g.object) != null && h.controlled && m.classList.add("dl-wall-entry--selected");
  }
  return i;
}
s(sr, "buildDoorLinksContent");
const Jo = "eidolon-door-links", kx = "Links", Ox = "fa-solid fa-link";
function Ax(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
s(Ax, "findV2Body");
function Mx(e, t, n, i) {
  const r = Ax(t);
  if (!r) return !1;
  if (r.querySelector(`.${ht}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var c;
    (c = o.querySelector(`.${ht}`)) == null || c.remove(), o.appendChild(sr(n, i, l));
  }, "refresh");
  return o.appendChild(sr(n, i, l)), r.appendChild(o), !0;
}
s(Mx, "injectAsFieldset");
function Nx(e, t, n, i) {
  var l;
  const r = Uu(e, t, Jo, kx, Ox);
  if (!r) return !1;
  if (e._eidolonActiveTab === Jo && xu(e, Jo), r.querySelector(`.${ht}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = /* @__PURE__ */ s(() => {
    var c;
    e._eidolonActiveTab = Jo, (c = r.querySelector(`.${ht}`)) == null || c.remove(), r.appendChild(sr(n, i, a));
  }, "refresh");
  return r.appendChild(sr(n, i, a)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
s(Nx, "injectAsTab");
function xx(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${ht}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var d;
    (d = o.querySelector(`.${ht}`)) == null || d.remove(), o.appendChild(sr(n, i, l));
  }, "refresh");
  o.appendChild(sr(n, i, l));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
s(xx, "injectAsFormSection");
function $l(e, t) {
  var c;
  const n = ge(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(Mx(e, n, i, r) || Nx(e, n, i, r) || xx(e, n, i, r))) return;
  const a = `close${e.constructor.name}`, l = Hooks.on(a, (u) => {
    if (u === e) {
      wb(), mx();
      const d = n.querySelector(`.${ht}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(a, l);
    }
  });
}
s($l, "renderDoorLinksTab");
const _x = "eidolon-utilities", Ib = P("door-links"), Dx = me("door-links", { logger: Ib });
function Px(e, t) {
  t.ds !== void 0 && e.door !== 0 && Cb(e, t.ds);
}
s(Px, "onUpdateWall");
function Fx(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && cx(i, n);
}
s(Fx, "onDeleteWall");
function $x(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    $l(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    $l(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), $l(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (a) => {
    a === e && i.disconnect();
  });
}
s($x, "onRenderWallConfig$1");
async function Rx(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = Ot(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(Ot(u)))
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
  const a = /* @__PURE__ */ s((u) => u.join(","), "coordKey"), l = /* @__PURE__ */ new Map();
  for (const u of e.walls)
    l.set(a(u.c), u.id);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const d = o.walls.get(u);
    if (!d) continue;
    const f = l.get(a(d.c));
    f && c.set(u, f);
  }
  for (const u of t) {
    const d = Ot(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((y) => {
        const T = c.get(y);
        return T ? (h = !0, T) : y;
      });
    h && await jr(u, f);
  }
}
s(Rx, "onCreateScene");
function Hx() {
  wb();
}
s(Hx, "onCanvasReady$1");
function Bx() {
  return Dx.run(() => {
    Hooks.on("updateWall", Px), Hooks.on("deleteWall", Fx), Hooks.on("renderWallConfig", $x), Hooks.on("createScene", Rx), Hooks.on("canvasReady", Hx), Hooks.once("ready", () => {
      const e = game.modules.get(_x);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: md,
        getBehavior: vb,
        getAllBehaviors: Qa,
        getDoorLinks: Ot,
        setDoorLinks: jr,
        triggerDoor: Cb
      }, Ib.info("API registered.");
    });
  });
}
s(Bx, "registerDoorLinksHooks");
const Wr = "eidolon-utilities", ts = "tokenOccluder", xm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function yd(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of Ob(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const a = Ot(r);
    Object.values(a).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
s(yd, "getLinkedDoorIds");
function kb(e, t = e == null ? void 0 : e.parent) {
  var r, o, a;
  const n = yd(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Wr, ts)) ?? ((a = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Wr]) == null ? void 0 : a[ts]) ?? {};
  return {
    enabled: i.enabled ?? xm.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : xm.gateByLinkedDoors)
  };
}
s(kb, "getTokenOccluderConfig");
function qx(e, t = e == null ? void 0 : e.parent) {
  const n = kb(e, t);
  if (!n.enabled) return !1;
  const i = yd(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = jx(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
s(qx, "isTokenOccluderActive");
function Ux(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Wr}.${ts}`) || t != null && t(e, `flags.${Wr}.door-links`));
}
s(Ux, "touchesTokenOccluderState");
function Ob(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(Ob, "getSceneWalls");
function jx(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : Ob(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
s(jx, "getSceneWall");
function bd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
s(bd, "getTokenCenter$1");
function Vx(e) {
  const t = bd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), a = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return Gx([
    t,
    { x: a, y: c },
    { x: l, y: c },
    { x: a, y: u },
    { x: l, y: u }
  ]);
}
s(Vx, "getTokenTestPoints");
function Ab(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const a = Wx(o, t, n, i);
  if (!a)
    return { wallId: r, blocks: !1, reason: "no-segment-intersection", intersectionRatio: null, directionalAllows: null, coords: i };
  const l = a.t1 ?? null, c = { angle: Math.atan2(n.y - t.y, n.x - t.x) };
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
s(Ab, "inspectWallIntersection");
function Wx(e, t, n, i) {
  var a, l, c, u, d, f, h, m, g;
  const r = (c = (l = (a = globalThis.foundry) == null ? void 0 : a.canvas) == null ? void 0 : l.edges) == null ? void 0 : c.Edge, o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.canvas) == null ? void 0 : d.edges) == null ? void 0 : f.PolygonVertex;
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
s(Wx, "getWallIntersection");
function Gx(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
s(Gx, "dedupePoints");
function zx({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = bd,
  getTestPoints: o = Vx,
  inspectIntersection: a = Ab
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
    const m = Yx({
      source: h,
      targetPoints: u,
      occluderWalls: i,
      inspectIntersection: a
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
s(zx, "evaluateTokenOcclusionState");
function Yx({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
  var a, l;
  const r = { x: e.x, y: e.y }, o = {
    viewerTokenId: ((a = e.object) == null ? void 0 : a.id) ?? null,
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
s(Yx, "evaluateViewerOcclusion");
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
  for (const a of i) {
    const l = r(a, n, t);
    if (o.wallChecks.push(l), l.blocks) {
      o.blocked = !0, o.blockingWallId = l.wallId;
      break;
    }
  }
  return o;
}
s(Kx, "evaluateSampleOcclusion");
function Jx({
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
  const a = ((c = e.layer) == null ? void 0 : c.occlusionMode) === ((u = r == null ? void 0 : r.TOKEN_OCCLUSION_MODES) == null ? void 0 : u.VISIBLE);
  return a && ((f = (d = i == null ? void 0 : i.perception) == null ? void 0 : d.update) == null || f.call(d, { refreshOcclusion: !0 })), {
    changed: e.visible !== o,
    refreshedOcclusion: !!a
  };
}
s(Jx, "applyOccludedTokenVisibility");
const Xx = "eidolon-utilities", Rl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), vd = P("token-occluders");
let Ii = null, Hi = !1, Td = 0;
function Qx() {
  Ii = null;
}
s(Qx, "invalidateTokenOccluderCache");
function Ed() {
  Qx();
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
s(Ed, "refreshTokenOccluders");
function Zx(e) {
  return Hi = !!e, vd.info(`Token occluder debug ${Hi ? "enabled" : "disabled"}.`), Hi;
}
s(Zx, "setTokenOccluderDebug");
function e_() {
  return {
    debugEnabled: Hi,
    visibilityCheckCount: Td,
    activeWallIds: wd().map((e) => e.document.id),
    visionSourceIds: Cd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
s(e_, "getTokenOccluderDebugState");
function cu() {
  var i;
  const e = t_();
  if (!e) return !1;
  if (e[Rl]) return !0;
  const t = /* @__PURE__ */ s(function(o, ...a) {
    o(...a), _m(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(Xx, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Rl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ s(function(...o) {
    n.apply(this, o), _m(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Rl] = { mode: "direct", original: n }, !0;
}
s(cu, "patchTokenVisibilityGetter");
function Mb(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
s(Mb, "getOriginalTokenVisibility");
function t_() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
s(t_, "findRefreshVisibilityOwner");
function _m(e) {
  Td += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Hi && Dm(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Sd(e);
  Hi && Dm(e, t, n), n.occluded && Jx({ token: e, occlusion: n });
}
s(_m, "applyTokenOccluderVisibility");
function Sd(e) {
  return zx({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: Cd(),
    occluderWalls: wd()
  });
}
s(Sd, "evaluateTokenOcclusion");
function Cd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
s(Cd, "getVisionSources");
function wd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Ii == null ? void 0 : Ii.sceneId) === e) return Ii.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => qx(r.document));
  return Ii = { sceneId: e, walls: t }, t;
}
s(wd, "getActiveOccluderWalls");
function Dm(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  vd.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: Td,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
s(Dm, "logVisibilityCheck");
function n_({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((a) => a.document.id),
    selectedWallIds: n.map((a) => a.document.id),
    activeOccluderWallIds: wd().map((a) => a.document.id),
    visionSourceIds: Cd().map((a) => {
      var l;
      return (l = a.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((a) => ({
      tokenId: a.document.id,
      name: a.name,
      center: bd(a),
      coreVisible: Mb(a),
      isVisible: a.isVisible,
      occlusion: Sd(a)
    }))
  };
  return e && vd.info("Token occluder debug report.", i), i;
}
s(n_, "debugSelectedTokenOccluders");
const Pm = "eidolon-token-occluder";
function i_(e, t) {
  var f, h;
  const n = ge(t);
  if (!n || n.querySelector(`.${Pm}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = kb(i), o = yd(i), a = `flags.${Wr}.${ts}`, l = document.createElement("fieldset");
  l.className = Pm, l.innerHTML = `
		<legend>Token Occluder</legend>
		<div class="form-group">
			<label>Hide Tokens Only</label>
			<input type="checkbox" name="${a}.enabled" ${r.enabled ? "checked" : ""}>
		</div>
		<p class="hint">Treat this wall like a normal vision blocker for token rendering only. LOS, fog, and lighting remain unchanged.</p>
		<div class="form-group eidolon-token-occluder-gating" ${r.enabled ? "" : 'style="opacity: 0.5"'}>
			<label>Follow Linked Doors</label>
			<input type="checkbox" name="${a}.gateByLinkedDoors" ${r.gateByLinkedDoors ? "checked" : ""} ${o.length === 0 ? "disabled" : ""}>
		</div>
		<p class="hint">${o.length > 0 ? `Active only while at least one linked door is closed or locked. Linked doors: ${o.join(", ")}.` : "No linked door metadata found on this wall. When enabled, occlusion is always active."}</p>
	`;
  const c = r_(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${a}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
s(i_, "renderTokenOccluderWallConfig");
function r_(e) {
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
s(r_, "findMountPoint");
const o_ = "eidolon-utilities", a_ = P("token-occluders"), s_ = me("token-occluders", { logger: a_ });
function l_() {
  cu(), Ed();
}
s(l_, "onCanvasReady");
function Hl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !Ux(t) || Ed());
}
s(Hl, "onWallMutation");
function c_(e, t) {
  i_(e, t);
}
s(c_, "onRenderWallConfig");
function Fm() {
  const e = game.modules.get(o_);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: Ed,
    setDebug: Zx,
    getDebugState: e_,
    debugSelection: n_,
    evaluateToken: /* @__PURE__ */ s((t) => Sd($m(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ s((t, n, i) => Ab(u_(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ s((t) => Mb($m(t)), "getOriginalVisibility")
  });
}
s(Fm, "registerApi");
function Nb() {
  return s_.run(() => {
    Hooks.on("canvasReady", l_), Hooks.on("renderWallConfig", c_), Hooks.on("createWall", (e) => Hl(e)), Hooks.on("deleteWall", (e) => Hl(e)), Hooks.on("updateWall", Hl), Hooks.once("ready", () => {
      cu(), Fm();
    }), game.ready && (cu(), Fm());
  });
}
s(Nb, "registerTokenOccluderHooks");
function $m(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s($m, "resolveToken");
function u_(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s(u_, "resolveWall");
Nb();
md("reflect", sx);
md("passthru", lx);
Bx();
Nb();
const ll = "eidolon-utilities", xb = "sceneLinks";
function Ye(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[ll]) == null ? void 0 : n[xb]) ?? [];
}
s(Ye, "getSceneLinks");
function cl(e, t, n = {}) {
  return e.update({ [`flags.${ll}.${xb}`]: t }, n);
}
s(cl, "setSceneLinks");
function ns(e, { label: t, target: n }, i = {}) {
  const r = Ye(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : cl(e, [...r, { label: t, target: n }], i);
}
s(ns, "addSceneLink");
function Gr(e, t, n = {}) {
  const i = Ye(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : cl(e, r, n);
}
s(Gr, "removeSceneLink");
function d_(e, t) {
  const n = t.toLowerCase();
  return Ye(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
s(d_, "findLinkByLabel");
function f_(e, t, n, i = {}) {
  const o = Ye(e).map((a) => a.target === t ? { ...a, label: n } : a);
  return cl(e, o, i);
}
s(f_, "updateLinkLabel");
const _b = "syncLinkedCriteria";
function Ld(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[ll]) == null ? void 0 : n[_b]) === !0;
}
s(Ld, "getSyncLinkedCriteria");
function Db(e, t, n = {}) {
  return e.update({ [`flags.${ll}.${_b}`]: !!t }, n);
}
s(Db, "setSyncLinkedCriteria");
function lr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
s(lr, "resolveScene$1");
async function Pb(e) {
  const t = lr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
s(Pb, "navigateToLink");
let yi = !1;
function m_() {
  return yi;
}
s(m_, "isSyncing");
async function h_(e, t, n, i) {
  yi = !0;
  try {
    await ns(e, { label: n, target: t.id }), await ns(t, { label: i, target: e.id });
  } finally {
    yi = !1;
  }
}
s(h_, "addBidirectionalLink");
async function g_(e, t) {
  yi = !0;
  try {
    await Gr(e, t.id), await Gr(t, e.id);
  } finally {
    yi = !1;
  }
}
s(g_, "removeBidirectionalLink");
async function p_(e) {
  yi = !0;
  try {
    for (const t of game.scenes)
      Ye(t).some((i) => i.target === e) && await Gr(t, e);
  } finally {
    yi = !1;
  }
}
s(p_, "cleanupDanglingLinks");
let Bl = !1;
async function y_(e, t) {
  if (Bl || !Ld(e)) return;
  const n = Ye(e);
  if (!n.length) return;
  Bl = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const a = Oe(o);
      if (!a.length) continue;
      const l = {}, c = Po(o, a);
      for (const [u, d] of Object.entries(t)) {
        const f = a.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (l[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(l).length > 0 && await qu(l, o);
    }
  } finally {
    Bl = !1;
  }
  if (i.length > 0) {
    const r = i.map((a) => `${a.label}: "${a.value}" not available for ${a.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
s(y_, "onCriteriaStateApplied");
function b_({
  currentScene: e,
  scenes: t,
  localizeFn: n = w
} = {}) {
  const i = v_(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: T_(n)
  };
}
s(b_, "buildAddLinkContext");
function v_(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Fb(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
s(v_, "buildSceneGroups");
function Fb(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(Fb, "getFolderPath");
function T_(e) {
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
s(T_, "buildAddLinkLabels");
async function E_({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = lr,
  addLink: a = ns,
  addBidirectional: l = h_,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, y;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await a(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((y = c == null ? void 0 : c.warn) == null || y.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
s(E_, "submitSceneLink");
function S_({
  root: e,
  hiddenTarget: t,
  currentFolder: n = "",
  onSelect: i = /* @__PURE__ */ s(() => {
  }, "onSelect"),
  onClose: r = /* @__PURE__ */ s(() => {
  }, "onClose")
} = {}) {
  const o = e.querySelector(".eidutil-scene-picker");
  if (!o) return;
  const a = o.querySelector(".eidutil-scene-search"), l = o.querySelector(".eidutil-scene-clear"), c = e.querySelector(".eidutil-scene-dropdown-data");
  if (!a || !c) return;
  const u = document.createElement("div");
  u.classList.add("eidutil-scene-dropdown"), u.style.display = "none", u.innerHTML = c.innerHTML, document.body.appendChild(u);
  const d = [...u.querySelectorAll(".eidutil-scene-group-label")];
  let f = "";
  const h = /* @__PURE__ */ s(() => {
    const v = a.getBoundingClientRect();
    u.style.top = `${v.bottom + 2}px`, u.style.left = `${v.left}px`, u.style.width = `${v.width}px`;
  }, "positionDropdown"), m = C_(d), g = /* @__PURE__ */ s((v) => {
    const S = (v || "").toLowerCase().trim();
    if (!S) {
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
      let O = !1;
      for (const N of C.options) {
        const F = N.textContent.toLowerCase().includes(S) || L.includes(S);
        N.style.display = F ? "" : "none", F && (O = !0);
      }
      C.groupEl.style.display = O ? "" : "none", C._hasVisible = O;
    }
    const I = [...m].sort((C, L) => {
      if (C._hasVisible !== L._hasVisible) return C._hasVisible ? -1 : 1;
      const O = lc(n, C.folderPath), N = lc(n, L.folderPath);
      return O !== N ? N - O : C.folderPath.localeCompare(L.folderPath);
    });
    for (const C of I) {
      u.appendChild(C.groupEl);
      for (const L of C.options)
        u.appendChild(L);
    }
  }, "filter"), y = /* @__PURE__ */ s(() => {
    requestAnimationFrame(() => {
      const v = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      v && v.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), T = /* @__PURE__ */ s(() => {
    g(a.value === f ? "" : a.value), h(), u.style.display = "block", y(), setTimeout(() => {
      const v = /* @__PURE__ */ s((S) => {
        o.contains(S.target) || u.contains(S.target) || (b(), document.removeEventListener("pointerdown", v, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", v, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ s(() => {
    u.style.display = "none", a.value = f;
  }, "closeDropdown"), E = /* @__PURE__ */ s((v, S) => {
    i(v), t && (t.value = v), f = S, a.value = S, l && (l.style.display = v ? "" : "none"), u.style.display = "none";
  }, "select");
  a.addEventListener("focus", () => {
    a.select(), T();
  }), a.addEventListener("input", () => {
    g(a.value), h(), u.style.display = "block", a.value.trim() || y();
  }), u.addEventListener("pointerdown", (v) => {
    const S = v.target.closest(".eidutil-scene-option");
    S && (v.preventDefault(), v.stopPropagation(), E(S.dataset.id, S.textContent.trim()));
  }), l && l.addEventListener("click", (v) => {
    v.preventDefault(), E("", ""), a.focus();
  }), a.addEventListener("keydown", (v) => {
    if (v.key === "Escape")
      b(), a.blur();
    else if (v.key === "Enter") {
      v.preventDefault();
      const S = u.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      S && S.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), r(() => u.remove());
}
s(S_, "activateScenePicker");
function C_(e) {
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
s(C_, "buildDropdownGroupIndex");
const Rm = "eidolon-utilities";
var ah, bn, Qi, Oo, ai, _s, Zi, ft, $b, Rb, Ar, Ds;
const Rt = class Rt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    A(this, ft);
    A(this, bn, null);
    A(this, Qi, null);
    A(this, Oo, "browse");
    A(this, ai, null);
    A(this, _s, null);
    A(this, Zi, null);
    // ── Submit ────────────────────────────────────────────────────────────
    A(this, Ds, /* @__PURE__ */ s(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), a = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await E_({
        sourceScene: p(this, bn),
        targetId: o,
        label: a,
        addReverse: l,
        reverseLabel: c
      })).success && (p(this, Qi) && p(this, Qi).call(this), this.close());
    }, "#onSubmit"));
    k(this, bn, i ?? null), k(this, Qi, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return b_({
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
        h.preventDefault(), M(this, ft, $b).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    S_({
      root: r,
      hiddenTarget: o,
      currentFolder: Fb(p(this, bn)),
      onSelect: /* @__PURE__ */ s((f) => {
        k(this, Zi, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ s((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const a = r.querySelector('input[name="targetUuid"]');
    a && a.addEventListener("input", () => {
      if (p(this, Oo) !== "uuid") return;
      const f = a.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const l = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    l && c && l.addEventListener("change", () => {
      c.style.display = l.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", p(this, Ds)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    M(this, ft, Ar).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
bn = new WeakMap(), Qi = new WeakMap(), Oo = new WeakMap(), ai = new WeakMap(), _s = new WeakMap(), Zi = new WeakMap(), ft = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
$b = /* @__PURE__ */ s(function(n) {
  k(this, Oo, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, Zi) && (r.value = p(this, Zi)), M(this, ft, Ar).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const a = o.value.trim();
      r.value = a.startsWith("Scene.") ? a.slice(6) : a;
    }
    M(this, ft, Ar).call(this);
  } else n === "sidebar" && M(this, ft, Rb).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
Rb = /* @__PURE__ */ s(function() {
  var d;
  M(this, ft, Ar).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = p(this, bn)) == null ? void 0 : d.id, o = this.element, a = o == null ? void 0 : o.querySelector('input[name="target"]'), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ s((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), k(this, _s, m), a && (a.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), k(this, ai, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), Ar = /* @__PURE__ */ s(function() {
  p(this, ai) && (p(this, ai).call(this), k(this, ai, null));
}, "#cleanupSidebar"), Ds = new WeakMap(), s(Rt, "AddLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${Rm}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((ah = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : ah.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${Rm}/templates/scene-links-add.html`
  }
});
let uu = Rt;
const Hm = "eidolon-utilities";
var sh, Ao, vn, er, Ps;
const Ht = class Ht extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...a } = n ?? {};
    super(a);
    A(this, Ao, null);
    A(this, vn, null);
    A(this, er, null);
    A(this, Ps, /* @__PURE__ */ s(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await f_(p(this, Ao), p(this, vn).target, r), p(this, er) && p(this, er).call(this), this.close());
    }, "#onSubmit"));
    k(this, Ao, i ?? null), k(this, vn, r ?? null), k(this, er, typeof o == "function" ? o : null);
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
    var a;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", p(this, Ps)), (a = r.querySelector('[data-action="cancel"]')) == null || a.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
Ao = new WeakMap(), vn = new WeakMap(), er = new WeakMap(), Ps = new WeakMap(), s(Ht, "EditLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${Hm}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((sh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : sh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${Hm}/templates/scene-links-edit.html`
  }
});
let du = Ht;
const Bm = "eidolon-utilities";
var lh, si, Tn, tr, Fs;
const Bt = class Bt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...a } = n ?? {};
    super(a);
    A(this, si, null);
    A(this, Tn, null);
    A(this, tr, null);
    A(this, Fs, /* @__PURE__ */ s(async (n) => {
      var a;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((a = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : a.checked) ?? !1, o = lr(p(this, Tn));
      r && o ? await g_(p(this, si), o) : await Gr(p(this, si), p(this, Tn)), p(this, tr) && p(this, tr).call(this), this.close();
    }, "#onSubmit"));
    k(this, si, i ?? null), k(this, Tn, r ?? null), k(this, tr, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = lr(p(this, Tn)), i = n ? Ye(n).some((r) => {
      var o;
      return r.target === ((o = p(this, si)) == null ? void 0 : o.id);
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
    var a;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const o = r.querySelector("form");
    o && o.addEventListener("submit", p(this, Fs)), (a = r.querySelector('[data-action="cancel"]')) == null || a.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
si = new WeakMap(), Tn = new WeakMap(), tr = new WeakMap(), Fs = new WeakMap(), s(Bt, "RemoveLinkApplication"), U(Bt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Bt, Bt, "DEFAULT_OPTIONS"),
  {
    id: `${Bm}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((lh = te(Bt, Bt, "DEFAULT_OPTIONS")) == null ? void 0 : lh.classes) ?? [], "standard-form", "themed"])),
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
    template: `modules/${Bm}/templates/scene-links-remove.html`
  }
});
let fu = Bt;
const w_ = "eidolon-utilities", L_ = `modules/${w_}/templates/scene-links-tab.html`, Xo = P("scene-links.config-tab"), I_ = {
  log: Xo.debug.bind(Xo),
  group: Xo.debug.bind(Xo),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, k_ = bi(uu), O_ = bi(du), A_ = bi(fu), M_ = _u({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => x_(e, t, n), "renderContent"),
  logger: I_
});
function N_() {
  return M_.register();
}
s(N_, "registerSceneLinksConfigTab");
function x_(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  ul(e, t, i);
}
s(x_, "renderLinksTab");
async function ul(e, t, n) {
  var c, u, d;
  const i = n ?? ke(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Ye(i).map((f) => {
    const h = lr(f.target);
    return {
      label: f.label,
      target: f.target,
      sceneName: (h == null ? void 0 : h.name) ?? `[Missing: ${f.target}]`,
      isMissing: !h
    };
  }), a = ((u = (c = foundry == null ? void 0 : foundry.applications) == null ? void 0 : c.handlebars) == null ? void 0 : u.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
  if (typeof a != "function") {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const l = await a(L_, {
    description: w("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Ld(i),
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
  t.innerHTML = l, __(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
s(ul, "renderLinksTabContent");
function __(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((a) => {
    a.addEventListener("click", (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && Pb(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      if (!c) return;
      const u = Ye(i).find((d) => d.target === c);
      u && await F_(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && await P_(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (a) => {
    a.preventDefault(), await D_(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", Db(i, o.checked);
  });
}
s(__, "bindTabEvents");
function D_(e, t, n) {
  e._eidolonActiveTab = "scene-links", k_({
    scene: n,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(D_, "openAddDialog");
function P_(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", A_({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(P_, "openRemoveDialog");
function F_(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", O_({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(F_, "openEditDialog");
const $_ = "eidolon-utilities", Hb = P("scene-links"), R_ = me("scene-links", { logger: Hb });
function H_(e) {
  m_() || p_(e.id);
}
s(H_, "onDeleteScene");
function B_() {
  return R_.run(() => {
    N_(), Hooks.on("deleteScene", H_), Hooks.on("eidolon-utilities.criteriaStateApplied", y_), Hooks.once("ready", () => {
      const e = game.modules.get($_);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ye,
        setSceneLinks: cl,
        addSceneLink: ns,
        removeSceneLink: Gr,
        findLinkByLabel: d_,
        navigateToLink: Pb,
        getSyncLinkedCriteria: Ld,
        setSyncLinkedCriteria: Db
      }, Hb.info("API registered.");
    });
  });
}
s(B_, "registerSceneLinksHooks");
B_();
const Pn = "application/x-foundry-region-shape";
function q_({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
s(q_, "serializeShapeDragPayload");
function U_(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
s(U_, "parseShapeDragPayload");
function j_({
  payload: e,
  targetRegionUuid: t,
  targetShapes: n,
  insertIndex: i,
  isMove: r,
  clone: o
}) {
  if (!(e != null && e.shape) || e.sourceRegionUuid == null) return null;
  const a = Number(e.sourceIndex);
  if (!Number.isInteger(a) || a < 0) return null;
  const l = e.sourceRegionUuid === t, c = qm(i, n.length);
  if (l && !r && (c === a || c === a + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(a, 1);
    const h = qm(i, f.length), m = a < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: a } : null
  };
}
s(j_, "createShapeDropPlan");
function qm(e, t) {
  return e === -1 ? t : e;
}
s(qm, "resolveInsertIndex");
const Um = ["rs-shape--insert-before", "rs-shape--insert-after"], jm = ["is-dragging", "rs-drop-over"];
function Id(e = document) {
  for (const t of e.querySelectorAll(Um.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...Um);
}
s(Id, "clearAllShapeDragIndicators");
function Bb(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
s(Bb, "setShapeDragContainersActive");
function V_(e, t = document) {
  Id(t), Bb(e, !1);
  for (const n of t.querySelectorAll(jm.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...jm);
}
s(V_, "cleanupShapeDragClasses");
function W_(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
s(W_, "ensureShapeDragHandle");
function Vm(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
s(Vm, "computeShapeDropMode");
function G_(e, t) {
  Id(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
s(G_, "markShapeInsertPosition");
const kd = /* @__PURE__ */ new Map();
function Wm() {
  return Array.from(kd.values(), (e) => e.container);
}
s(Wm, "trackedContainers");
async function Gm(e, t, n) {
  const i = U_(e.dataTransfer.getData(Pn)), r = j_({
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
    const a = foundry.utils.deepClone(o.shapes);
    a.splice(r.sourceRemoval.sourceIndex, 1), await o.update({ shapes: a });
  }
}
s(Gm, "handleShapeDrop");
function z_(e, t) {
  const n = ge(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, a = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of a) {
    const c = Number(l.dataset.shapeIndex);
    W_(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = q_({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(Pn, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), Bb(Wm(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(Pn) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", G_(l, Vm(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), Id(), !d.dataTransfer.types.includes(Pn)) return;
      const h = Vm(l, d.clientY) === "before" ? c : c + 1;
      Gm(d, i, h);
    }), l.addEventListener("dragend", () => {
      V_(Wm());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes(Pn) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes(Pn) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes(Pn) && Gm(l, i, -1);
  }), kd.set(i.uuid, { app: e, container: o });
}
s(z_, "injectShapeDragHandles");
function Y_(e) {
  const t = e.document;
  t && kd.delete(t.uuid);
}
s(Y_, "cleanupShapeDrag");
function mu(e) {
  const t = [], n = [], i = e.Childs();
  for (let r = i.length - 1; r >= 0; r--)
    n.push(i[r]);
  for (; n.length > 0; ) {
    const r = n.pop();
    t.push({ path: r.Contour(), hole: r.IsHole() });
    const o = r.Childs();
    for (let a = o.length - 1; a >= 0; a--)
      n.push(o[a]);
  }
  return t;
}
s(mu, "walkClipperPolyTree");
const K_ = 32;
function J_(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
s(J_, "polygonToPath");
function X_(e, t, n) {
  const { x: i, y: r, width: o, height: a, rotation: l } = e;
  let c = i * t, u = r * t, d = (i + o) * t, f = (r + a) * t;
  if (!l)
    return c = Math.round(c), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(c, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(c, f)];
  const h = (c + d) / 2, m = (u + f) / 2;
  c -= h, u -= m, d -= h, f -= m;
  const g = l * Math.PI / 180, y = Math.cos(g), T = Math.sin(g);
  return [
    new n.IntPoint(Math.round(y * c - T * u + h), Math.round(T * c + y * u + m)),
    new n.IntPoint(Math.round(y * d - T * u + h), Math.round(T * d + y * u + m)),
    new n.IntPoint(Math.round(y * d - T * f + h), Math.round(T * d + y * f + m)),
    new n.IntPoint(Math.round(y * c - T * f + h), Math.round(T * c + y * f + m))
  ];
}
s(X_, "rectangleToPath");
function Q_(e, t, n, i) {
  const { x: r, y: o, radius: a } = e, l = r * t, c = o * t, u = a * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
s(Q_, "circleToPath");
function Z_(e, t, n, i) {
  const { x: r, y: o, radiusX: a, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = a * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), y = Math.sin(m), T = [];
  for (let b = 0; b < i; b++) {
    const E = 2 * Math.PI * b / i, v = Math.cos(E) * f, S = Math.sin(E) * h;
    T.push(new n.IntPoint(Math.round(u + g * v - y * S), Math.round(d + y * v + g * S)));
  }
  return T;
}
s(Z_, "ellipseToPath");
function hu(e, t, n, i = {}) {
  const r = i.vertexCount ?? K_;
  switch (e.type) {
    case "polygon":
      return J_(e.points, t, n);
    case "rectangle":
      return X_(e, t, n);
    case "circle":
      return Q_(e, t, n, r);
    case "ellipse":
      return Z_(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
s(hu, "shapeToClipperPath");
function qb(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
s(qb, "clipperPathToPolygonShape");
const eD = 100, tD = 32;
function Ub(e, t, n = {}) {
  const i = n.scalingFactor ?? eD, r = n.vertexCount ?? tD, o = [], a = [];
  for (const h of e)
    h.hole ? a.push(h) : o.push(h);
  if (o.length <= 1 && a.length === 0 || o.length === 0) return null;
  const l = [];
  for (const h of o)
    l.push(hu(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(l, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (a.length > 0) {
    const h = [];
    for (const { path: E, hole: v } of mu(u))
      v || h.push(E);
    const m = [];
    for (const E of a) {
      const v = hu(E, i, t, { vertexCount: r });
      t.Clipper.Orientation(v) || v.reverse(), m.push(v);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const T = [];
    for (const E of y)
      t.Clipper.Orientation(E) && E.reverse(), T.push(E);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(T, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of mu(d))
    f.push(qb(h, i, m));
  return f;
}
s(Ub, "mergeShapes");
function nD(e, t) {
  const n = ge(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector("header.region-element.region-shape .region-element-controls");
  if (!r || r.querySelector('[data-action="shapeMergeOverlapping"]')) return;
  const o = document.createElement("a");
  o.className = "control", o.dataset.action = "shapeMergeOverlapping", o.dataset.tooltip = "Merge shapes & apply holes", o.setAttribute("aria-label", "Merge shapes and apply holes"), o.innerHTML = '<i class="fa-solid fa-object-union fa-fw"></i>';
  const a = i.shapes.filter((c) => !c.hole).length, l = i.shapes.filter((c) => c.hole).length;
  a < 2 && (a === 0 || l === 0) && (o.classList.add("disabled"), o.dataset.tooltip = "Need 2+ shapes to merge, or shapes with holes to subtract"), o.addEventListener("click", async (c) => {
    if (c.preventDefault(), o.classList.contains("disabled")) return;
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Ub(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
s(nD, "injectMergeButton");
var ch, ur, jb, Vb;
const qe = class qe extends $e(Fe) {
  constructor() {
    super(...arguments);
    A(this, ur);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var l, c, u;
    const n = CONST.REGION_VISIBILITY, i = ((c = (l = canvas.scene) == null ? void 0 : l.regions) == null ? void 0 : c.contents) ?? [], r = {};
    for (const d of i) {
      const f = d.visibility ?? n.LAYER;
      r[f] = (r[f] ?? 0) + 1;
    }
    const o = (u = Object.entries(r).sort((d, f) => f[1] - d[1])[0]) == null ? void 0 : u[0], a = o != null ? Number(o) : n.GAMEMASTER;
    return {
      options: Object.entries(n).map(([d, f]) => ({
        value: f,
        label: game.i18n.localize(`REGION.VISIBILITY.${d}.label`),
        selected: f === a
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, ur, jb).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  static open() {
    var r, o;
    if ((((o = (r = canvas.scene) == null ? void 0 : r.regions) == null ? void 0 : o.contents) ?? []).length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    new qe().render(!0);
  }
};
ur = new WeakSet(), jb = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, ur, Vb).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Vb = /* @__PURE__ */ s(async function() {
  var u, d, f;
  const i = this.element.querySelector("[data-role='visibility-select']"), r = Number(i.value), o = ((d = (u = canvas.scene) == null ? void 0 : u.regions) == null ? void 0 : d.contents) ?? [];
  if (o.length === 0) {
    ui.notifications.info("No regions on this scene."), this.close();
    return;
  }
  const a = o.filter((h) => h.visibility !== r).map((h) => ({ _id: h.id, visibility: r }));
  if (a.length === 0) {
    ui.notifications.info("All regions already have the selected visibility."), this.close();
    return;
  }
  await canvas.scene.updateEmbeddedDocuments("Region", a);
  const l = CONST.REGION_VISIBILITY, c = game.i18n.localize(
    `REGION.VISIBILITY.${(f = Object.entries(l).find(([, h]) => h === r)) == null ? void 0 : f[0]}.label`
  );
  ui.notifications.info(`Set visibility to "${c}" on ${a.length} region(s).`), this.close();
}, "#doApply"), s(qe, "GlobalVisibilityApplication"), U(qe, "APP_ID", `${x}-global-visibility`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((ch = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : ch.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
)), U(qe, "PARTS", {
  content: {
    template: `modules/${x}/templates/global-visibility.html`
  }
});
let gu = qe;
function Wb(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(hu(o, t, n, { vertexCount: i }));
  return r;
}
s(Wb, "nonHoleShapePaths");
function zm(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
s(zm, "unionClipperPaths");
function iD(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const a = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > a);
}
s(iD, "clipperPathsHaveAreaIntersection");
function rD(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
s(rD, "subtractClipperPathsToPolyTree");
function oD(e) {
  let t = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0, o = !1;
  for (const a of e)
    if (!a.hole)
      switch (a.type) {
        case "polygon":
          for (let l = 0; l < a.points.length; l += 2) {
            const c = a.points[l], u = a.points[l + 1];
            c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          }
          break;
        case "rectangle": {
          const l = [
            [a.x, a.y],
            [a.x + a.width, a.y],
            [a.x + a.width, a.y + a.height],
            [a.x, a.y + a.height]
          ];
          if (a.rotation) {
            const c = a.x + a.width / 2, u = a.y + a.height / 2, d = a.rotation * Math.PI / 180, f = Math.cos(d), h = Math.sin(d);
            for (const [m, g] of l) {
              const y = m - c, T = g - u, b = f * y - h * T + c, E = h * y + f * T + u;
              b < t && (t = b), E < n && (n = E), b > i && (i = b), E > r && (r = E), o = !0;
            }
          } else
            for (const [c, u] of l)
              c < t && (t = c), u < n && (n = u), c > i && (i = c), u > r && (r = u), o = !0;
          break;
        }
        case "circle": {
          const l = a.radius;
          a.x - l < t && (t = a.x - l), a.y - l < n && (n = a.y - l), a.x + l > i && (i = a.x + l), a.y + l > r && (r = a.y + l), o = !0;
          break;
        }
        case "ellipse": {
          const l = a.radiusX, c = a.radiusY;
          a.x - l < t && (t = a.x - l), a.y - c < n && (n = a.y - c), a.x + l > i && (i = a.x + l), a.y + c > r && (r = a.y + c), o = !0;
          break;
        }
      }
  return o ? { minX: t, minY: n, maxX: i, maxY: r } : null;
}
s(oD, "regionShapesBBox");
function aD(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
s(aD, "bboxesOverlap");
const Gb = 100, zb = 32;
function sD(e, t, n = {}) {
  const i = n.scalingFactor ?? Gb, r = n.vertexCount ?? zb, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = oD(c);
    if (!u) continue;
    const d = Wb(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const a = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      aD(o[l].bbox, o[c].bbox) && iD(o[l].paths, o[c].paths, t, i) && (a.add(o[l].region), a.add(o[c].region));
  return [...a];
}
s(sD, "findOverlappingRegions");
function lD(e, t, n = {}) {
  const i = n.scalingFactor ?? Gb, r = n.vertexCount ?? zb;
  let o = [];
  const a = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Wb(u, i, t, r);
    if (l === 0) {
      o = zm(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = rD(d, o, t), h = [];
    for (const { path: g, hole: y } of mu(f))
      h.push(qb(g, i, y));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    a.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = zm(m, t);
  }
  return a;
}
s(lD, "resolveOverlaps");
var uh, Kt, En, It, Nn, Yb, Kb, Jb;
const Ue = class Ue extends $e(Fe) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    A(this, Nn);
    /** @type {object[]} Ordered region documents. */
    A(this, Kt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    A(this, En, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    A(this, It, null);
    k(this, Kt, [...n.regions ?? []]);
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
        excluded: p(this, En).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, Nn, Yb).call(this);
  }
  // ── Static opener ────────────────────────────────────────────────────
  /**
   * Open the resolver. Detects overlapping regions first; if none overlap,
   * shows a notification and does not open.
   */
  static open() {
    var o, a;
    const n = ((a = (o = canvas.scene) == null ? void 0 : o.regions) == null ? void 0 : a.contents) ?? [];
    if (n.length < 2) {
      ui.notifications.info("Need at least 2 regions to check for overlaps.");
      return;
    }
    const i = sD(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new Ue({ regions: i }).render(!0);
  }
};
Kt = new WeakMap(), En = new WeakMap(), It = new WeakMap(), Nn = new WeakSet(), Yb = /* @__PURE__ */ s(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, Nn, Kb).call(this, i);
  for (const a of n.querySelectorAll("[data-action='toggle-exclude']"))
    a.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(a.dataset.index), u = p(this, Kt)[c];
      u && (p(this, En).has(u.id) ? p(this, En).delete(u.id) : p(this, En).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, Nn, Jb).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Kb = /* @__PURE__ */ s(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      k(this, It, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(p(this, It))), requestAnimationFrame(() => r.classList.add("is-dragging"));
    }), r.addEventListener("dragover", (o) => {
      o.preventDefault(), o.dataTransfer.dropEffect = "move";
      const a = r.getBoundingClientRect(), l = a.top + a.height / 2, c = o.clientY < l;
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
      const a = Number(r.dataset.index), l = r.getBoundingClientRect(), c = l.top + l.height / 2;
      let u = o.clientY < c ? a : a + 1;
      const d = p(this, It);
      if (d === u || d + 1 === u) {
        k(this, It, null);
        return;
      }
      const [f] = p(this, Kt).splice(d, 1);
      d < u && u--, p(this, Kt).splice(u, 0, f), k(this, It, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      k(this, It, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Jb = /* @__PURE__ */ s(async function() {
  const n = p(this, Kt).filter((a) => !p(this, En).has(a.id)), i = lD(n, ClipperLib);
  if (i.length === 0) {
    ui.notifications.info("No overlaps found after applying priority order."), this.close();
    return;
  }
  const r = i.map(({ region: a, newShapes: l }) => ({
    _id: a.id,
    shapes: l
  }));
  await canvas.scene.updateEmbeddedDocuments("Region", r);
  const o = i.map(({ region: a }) => a.name).join(", ");
  ui.notifications.info(`Resolved overlaps: updated ${i.length} region(s) (${o}).`), this.close();
}, "#doResolve"), s(Ue, "OverlapResolverApplication"), U(Ue, "APP_ID", `${x}-overlap-resolver`), U(Ue, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ue, Ue, "DEFAULT_OPTIONS"),
  {
    id: Ue.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((uh = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : uh.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
)), U(Ue, "PARTS", {
  content: {
    template: `modules/${x}/templates/overlap-resolver.html`
  }
});
let pu = Ue;
function cD(e, t) {
  var u;
  const n = ge(t);
  if (!n) return;
  const i = n.querySelector("header.window-header") ?? ((u = n.closest("section")) == null ? void 0 : u.querySelector("header.window-header"));
  if (!i || i.querySelector('[data-action="openGlobalVisibility"]')) return;
  const r = i.querySelector("button.close") ?? i.querySelector('[data-action="close"]'), o = /* @__PURE__ */ s((d) => r ? r.before(d) : i.append(d), "insertBefore"), a = document.createElement("button");
  a.type = "button", a.className = "header-control fa-solid fa-object-union", a.dataset.action = "mergeAllRegionShapes", a.dataset.tooltip = "Merge shapes in all regions", a.setAttribute("aria-label", "Merge shapes in all regions"), a.addEventListener("click", async (d) => {
    var g, y;
    d.preventDefault(), d.stopPropagation();
    const f = ((y = (g = canvas.scene) == null ? void 0 : g.regions) == null ? void 0 : y.contents) ?? [];
    if (f.length === 0) {
      ui.notifications.info("No regions on this scene.");
      return;
    }
    const h = [];
    for (const T of f) {
      const b = (T.shapes ?? []).map((v) => foundry.utils.deepClone(v)), E = Ub(b, ClipperLib);
      E && (E.length >= b.length || h.push({ _id: T.id, shapes: E }));
    }
    if (h.length === 0) {
      ui.notifications.info("Nothing to merge — all regions already have simple shapes.");
      return;
    }
    await canvas.scene.updateEmbeddedDocuments("Region", h);
    const m = h.reduce((T, b) => T + b.shapes.length, 0);
    ui.notifications.info(`Merged shapes in ${h.length} region(s) (${m} shapes total).`);
  }), o(a);
  const l = document.createElement("button");
  l.type = "button", l.className = "header-control fa-solid fa-eye", l.dataset.action = "openGlobalVisibility", l.dataset.tooltip = "Global Region Visibility", l.setAttribute("aria-label", "Set visibility for all regions"), l.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), gu.open();
  }), o(l);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), pu.open();
  }), o(c);
}
s(cD, "injectRegionLegendButtons");
const uD = P("region-shapes"), dD = me("region-shapes", { logger: uD });
function fD() {
  return dD.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      z_(e, t), nD(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      Y_(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      cD(e, t);
    });
  });
}
s(fD, "registerRegionShapeHooks");
fD();
const xi = x, Od = "softVisionAttenuation", Ad = "softVisionBrightness", Md = "softVisionContrast", Nd = "softVisionSaturation", Mr = "softFade", _i = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function Qo(e) {
  try {
    const t = Number(game.settings.get(xi, e));
    return Number.isFinite(t) ? t : _i[Ym(e)];
  } catch {
    return _i[Ym(e)] ?? 0;
  }
}
s(Qo, "getNumberSetting");
function Ym(e) {
  return {
    [Od]: "attenuation",
    [Ad]: "brightness",
    [Md]: "contrast",
    [Nd]: "saturation"
  }[e];
}
s(Ym, "settingToDefaultKey");
function mD(e) {
  game.settings.register(xi, Od, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: _i.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, Ad, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: _i.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, Md, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: _i.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, Nd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: _i.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
s(mD, "registerSettings");
const hD = P("soft-vision.vision-mode");
function gD() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
s(gD, "getVisionModeClass");
function pD() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
s(pD, "getColorAdjustmentsShader");
function yD() {
  const e = gD(), t = pD();
  return !e || !t ? null : new e({
    id: Mr,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: Qo(Od),
        brightness: Qo(Ad),
        contrast: Qo(Md),
        saturation: Qo(Nd)
      }
    }
  });
}
s(yD, "buildSoftVisionMode");
function ql() {
  var t;
  const e = yD();
  return e ? (CONFIG.Canvas.visionModes[Mr] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (hD.warn("Required classes not available yet; deferring."), !1);
}
s(ql, "refreshVisionMode");
const Xb = P("soft-vision"), bD = me("soft-vision", { logger: Xb });
function vD() {
  return bD.run(() => {
    Hooks.once("init", () => {
      mD(ql);
    }), Hooks.once("setup", () => {
      ql();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[Mr] || ql();
      const e = game.modules.get(xi);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: Mr,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(Mr, !0);
        }
      }, Xb.info("API registered.");
    });
  });
}
s(vD, "registerSoftVisionHooks");
vD();
const yu = x, bu = "softLightFade", dt = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), Km = P("soft-light.shader-patch"), TD = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, ED = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Ul = "uniform float saturation;", SD = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function CD() {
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
s(CD, "collectIlluminationShaders");
function wD(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Ul);
  if (n === -1)
    return Km.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Ul.length) + TD + t.slice(n + Ul.length), r = i.indexOf(SD);
  if (r === -1)
    return Km.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + ED + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: dt.enabled,
    softFadeThreshold: dt.threshold,
    softFadeSaturation: dt.saturation,
    softFadeBrightness: dt.brightness
  }), !0;
}
s(wD, "patchShaderClass");
function LD() {
  const e = CD();
  let t = 0;
  for (const n of e)
    wD(n) && t++;
  return t;
}
s(LD, "patchIlluminationShaders");
const ID = P("soft-light.uniforms");
function kD() {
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
s(kD, "getBaseLightSourceProto");
function OD() {
  const e = kD();
  if (!e)
    return ID.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
  const t = e._updateCommonUniforms;
  return e._updateCommonUniforms = /* @__PURE__ */ s(function(i) {
    var l, c;
    t.call(this, i);
    const r = i == null ? void 0 : i.uniforms;
    if (!r || !("softFadeEnabled" in r)) return;
    const o = (l = this.object) == null ? void 0 : l.document;
    if (!o) {
      r.softFadeEnabled = !1;
      return;
    }
    const a = (c = o.getFlag) == null ? void 0 : c.call(o, yu, bu);
    if (!(a != null && a.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = a.threshold ?? dt.threshold, r.softFadeSaturation = a.saturation ?? dt.saturation, r.softFadeBrightness = a.brightness ?? dt.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
s(OD, "patchUniformUpdater");
function AD() {
  Hooks.on("renderAmbientLightConfig", MD);
}
s(AD, "registerLightConfigUI");
function MD(e, t) {
  var b, E, v, S;
  const n = ge(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((E = r.getFlag) == null ? void 0 : E.call(r, yu, bu)) ?? {}, a = o.enabled ?? dt.enabled, l = o.threshold ?? dt.threshold, c = o.saturation ?? dt.saturation, u = o.brightness ?? dt.brightness, d = `flags.${yu}.${bu}`, f = document.createElement("fieldset");
  f.className = "eidolon-soft-light-fade", f.innerHTML = `
		<legend>Soft Fade</legend>
		<div class="form-group">
			<label>Enable Soft Fade</label>
			<input type="checkbox" name="${d}.enabled" ${a ? "checked" : ""}>
		</div>
		<div class="form-group eidolon-soft-light-threshold-group" ${a ? "" : 'style="opacity: 0.5"'}>
			<label>Fade Threshold</label>
			<div class="form-fields">
				<input type="range" name="${d}.threshold"
					min="0" max="0.95" step="0.05"
					value="${l}">
				<span class="range-value">${l}</span>
			</div>
			<p class="hint">How far from center the fade begins (0 = edge only, 0.95 = almost center).</p>
		</div>
		<div class="form-group eidolon-soft-light-saturation-group" ${a ? "" : 'style="opacity: 0.5"'}>
			<label>Edge Saturation</label>
			<div class="form-fields">
				<input type="range" name="${d}.saturation"
					min="-1" max="0" step="0.05"
					value="${c}">
				<span class="range-value">${c}</span>
			</div>
			<p class="hint">Desaturation strength at the edge (-1 = full greyscale, 0 = no change).</p>
		</div>
		<div class="form-group eidolon-soft-light-brightness-group" ${a ? "" : 'style="opacity: 0.5"'}>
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
  const h = f.querySelector('input[type="checkbox"]'), m = f.querySelector(".eidolon-soft-light-threshold-group"), g = f.querySelector(".eidolon-soft-light-saturation-group"), y = f.querySelector(".eidolon-soft-light-brightness-group"), T = [m, g, y];
  h == null || h.addEventListener("change", () => {
    const I = h.checked;
    for (const C of T)
      C && (C.style.opacity = I ? "" : "0.5");
  });
  for (const I of f.querySelectorAll('input[type="range"]')) {
    const C = (v = I.parentElement) == null ? void 0 : v.querySelector(".range-value");
    C && I.addEventListener("input", () => {
      C.textContent = I.value;
    });
  }
  (S = e.setPosition) == null || S.call(e, { height: "auto" });
}
s(MD, "handleRender");
const vu = P("soft-light"), ND = me("soft-light", { logger: vu });
function xD() {
  return ND.run(() => {
    Hooks.once("init", () => {
      const e = LD();
      vu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      OD() && vu.info("Uniform updater installed.");
    }), AD();
  });
}
s(xD, "registerSoftLightHooks");
xD();
const zr = ["left", "right", "up", "down"], Tu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Eu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, _D = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, DD = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function Qb(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
s(Qb, "detectDirection");
function Zb(e, t) {
  return tv(e, t == null ? void 0 : t.ENTER, "first");
}
s(Zb, "findEnterSegment");
function ev(e, t) {
  return tv(e, t == null ? void 0 : t.EXIT, "last");
}
s(ev, "findExitSegment");
function PD(e, t, n, i) {
  const r = FD(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? Zb(e, i) : ev(e, i);
  if (!o) return !1;
  const a = Qb(o.from, o.to);
  return n === "enter" ? r.has(DD[a]) : r.has(a);
}
s(PD, "matchesDirection");
function FD(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => zr.includes(n)));
}
s(FD, "parseDirectionSet");
function tv(e, t, n) {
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
s(tv, "findMovementSegment");
function xd() {
  var e, t, n;
  return ((n = (t = (e = globalThis.foundry) == null ? void 0 : e.canvas) == null ? void 0 : t.animation) == null ? void 0 : n.CanvasAnimation) ?? (nv() ? void 0 : globalThis.CanvasAnimation);
}
s(xd, "getCanvasAnimationClass");
function nv() {
  var n, i, r;
  const e = ((n = globalThis.game) == null ? void 0 : n.version) ?? ((r = (i = globalThis.game) == null ? void 0 : i.release) == null ? void 0 : r.version), t = Number(String(e ?? "").split(".")[0]);
  return Number.isFinite(t) && t >= 13;
}
s(nv, "isFoundryV13OrLater");
function Su(e) {
  const t = e == null ? void 0 : e.data;
  if (!t || typeof t != "object") return !1;
  const n = $D(t);
  if (n.length && n.some((r) => r && typeof r == "object" && "action" in r))
    return n.some((r) => RD(r == null ? void 0 : r.action));
  if (nv()) return !1;
  if (t.teleport === !0) return !0;
  const i = Object.getOwnPropertyDescriptor(t, "forced");
  return i && typeof i.get != "function" ? t.forced === !0 : !1;
}
s(Su, "isForcedMovementEvent");
function $D(e) {
  var t, n, i;
  return Array.isArray(e.waypoints) ? e.waypoints : Array.isArray((t = e.movement) == null ? void 0 : t.waypoints) ? e.movement.waypoints : Array.isArray((i = (n = e.movement) == null ? void 0 : n.passed) == null ? void 0 : i.waypoints) ? e.movement.passed.waypoints : [];
}
s($D, "getMovementWaypoints");
function RD(e) {
  var i, r, o, a, l, c;
  const t = typeof e == "string" ? e.toLowerCase() : e;
  if (t === "forced" || t === "teleport" || t === "displace") return !0;
  const n = ((i = globalThis.CONST) == null ? void 0 : i.TOKEN_MOVEMENT_ACTIONS) ?? {};
  return e === n.FORCED || e === n.TELEPORT || e === n.DISPLACE ? !0 : ((c = (l = (a = (o = (r = globalThis.CONFIG) == null ? void 0 : r.Token) == null ? void 0 : o.movement) == null ? void 0 : a.actions) == null ? void 0 : l[e]) == null ? void 0 : c.teleport) === !0;
}
s(RD, "isForcedMovementAction");
function iv({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (a) => a.active && a.isGM && a.can("TOKEN_CREATE") && a.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(HD), !!o[0].isSelf);
}
s(iv, "shouldTeleport");
function HD(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || BD(e.id, t.id);
}
s(HD, "compareTeleportExecutors");
function BD(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
s(BD, "compareUserIds");
async function qD({
  behavior: e,
  event: t,
  fromUuidSyncFn: n,
  RegionDocumentClass: i,
  canvasAnimation: r,
  confirmDialog: o,
  teleportToken: a,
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
  return e != null && e.choice && (h != null && h.isSelf) && !await o(f, d) ? { teleported: !1, reason: "cancelled" } : (await a(f, d, h), { teleported: !0, reason: "teleported" });
}
s(qD, "handleDirectionalTeleportEvent");
function rv(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((o) => (o = globalThis.PIXI) == null ? void 0 : o.Rectangle)(),
  resolveElevation: r = ov
} = {}) {
  const a = e.document.parent, l = a.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const c = r(e, t), u = t.getCenterPoint({ x: 0, y: 0 });
  let d;
  if (!l.isGridless) {
    const y = [], [T, b, E, v] = l.getOffsetRange(
      new i(0, 0, a.dimensions.width, a.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let S = T; S < E; S++)
      for (let I = b; I < v; I++) {
        const C = l.getCenterPoint({ i: S, j: I });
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
    const T = h[y] * 2, b = h[y + 1] * 2, E = h[y + 2] * 2, v = Math.abs(
      (f[b] - f[T]) * (f[E + 1] - f[T + 1]) - (f[E] - f[T]) * (f[b + 1] - f[T + 1])
    ) / 2;
    g += v, m.push(v);
  }
  for (let y = 0; y < 10; y++) {
    let T, b = g * n();
    for (T = 0; T < m.length - 1 && (b -= m[T], !(b < 0)); T++)
      ;
    const E = 3 * T, v = h[E] * 2, S = h[E + 1] * 2, I = h[E + 2] * 2, C = Math.sqrt(n()), L = n(), O = C * (1 - L), N = C * L, D = Math.round(
      f[v] + (f[S] - f[v]) * O + (f[I] - f[v]) * N - u.x
    ), F = Math.round(
      f[v + 1] + (f[S + 1] - f[v + 1]) * O + (f[I + 1] - f[v + 1]) * N - u.y
    ), $ = { x: D, y: F, elevation: c };
    if (e.polygonTree.testPoint(t.getCenterPoint($)) && t.testInsideRegion(e, $)) {
      d = $;
      break;
    }
  }
  if (!d) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return d;
}
s(rv, "getRandomDestination");
function ov(e, t) {
  const n = t.document.elevation, i = Cu(e.bottom), r = Cu(e.top), o = i != null, a = r != null;
  return o && a ? jD(n, i, r) : o ? Math.max(n, i) : a ? Math.min(n, r) : n;
}
s(ov, "resolveClampedTokenElevation");
function UD(e, t) {
  const n = Cu(e.bottom);
  return n ?? ov(e, t);
}
s(UD, "resolveRegionBottomElevation");
function Cu(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
s(Cu, "toFiniteNumber");
function jD(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
s(jD, "clamp");
async function av(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Region)()) == null ? void 0 : h.objectClass)(),
  TokenObjectClass: o = ((g) => (g = ((m) => (m = globalThis.CONFIG) == null ? void 0 : m.Token)()) == null ? void 0 : g.objectClass)(),
  TokenDocumentImplementation: a = ((y) => (y = globalThis.TokenDocument) == null ? void 0 : y.implementation)(),
  combats: l = ((T) => (T = globalThis.game) == null ? void 0 : T.combats)() ?? [],
  socket: c = ((b) => (b = globalThis.game) == null ? void 0 : b.socket)(),
  panToToken: u = !1,
  canvas: d = globalThis.canvas
} = {}) {
  const E = t.parent, v = e.parent, S = t.object ?? new r(t);
  let I;
  if (v === E)
    I = e;
  else {
    const N = e.toObject();
    delete N._id, I = a.fromSource(N, { parent: E });
  }
  const C = I.object ?? new o(I);
  C.animationContexts.size !== 0 && I.reset();
  let L;
  try {
    L = i(S, C);
  } finally {
    t.object || S.destroy({ children: !0 }), (!I.id || !I.object) && C.destroy({ children: !0 });
  }
  if (e === I)
    return await e.update(L, { teleport: !0, forced: !0 }), u && n.isSelf && await Jm({ token: e, destination: L, canvas: d }), { destinationToken: e, destination: L, crossScene: !1 };
  I.updateSource(L);
  const O = I.toObject();
  E.tokens.has(e.id) ? delete O._id : O._id = e.id, I = await a.create(I, {
    parent: E,
    keepId: !0
  });
  for (const N of l) {
    const D = [];
    for (const F of N.combatants)
      F.sceneId === v.id && F.tokenId === e.id && D.push({
        _id: F.id,
        sceneId: E.id,
        tokenId: I.id
      });
    D.length && await N.updateEmbeddedDocuments("Combatant", D);
  }
  return await e.delete(), n.isSelf ? (v.isView && await E.view(), u && await Jm({ token: I, destination: L, canvas: d })) : v.id === n.viewedScene && await c.emit("pullToScene", E.id, n.id), { destinationToken: I, destination: L, crossScene: !0 };
}
s(av, "teleportTokenToRegion");
async function Jm({ token: e, destination: t, canvas: n }) {
  if (typeof (n == null ? void 0 : n.animatePan) != "function") return;
  const i = VD({ token: e, destination: t, canvas: n });
  i && await n.animatePan(i);
}
s(Jm, "panCanvasToToken");
function VD({ token: e, destination: t, canvas: n }) {
  var l, c, u, d, f, h, m, g;
  const i = (l = e == null ? void 0 : e.object) == null ? void 0 : l.center;
  if (Number.isFinite(i == null ? void 0 : i.x) && Number.isFinite(i == null ? void 0 : i.y)) return {
    x: i.x,
    y: i.y
  };
  const r = ((u = (c = e == null ? void 0 : e.parent) == null ? void 0 : c.grid) == null ? void 0 : u.size) ?? ((f = (d = n == null ? void 0 : n.scene) == null ? void 0 : d.grid) == null ? void 0 : f.size) ?? ((h = n == null ? void 0 : n.grid) == null ? void 0 : h.size), o = Number((e == null ? void 0 : e.width) ?? ((m = e == null ? void 0 : e.document) == null ? void 0 : m.width) ?? 1), a = Number((e == null ? void 0 : e.height) ?? ((g = e == null ? void 0 : e.document) == null ? void 0 : g.height) ?? 1);
  return !Number.isFinite(t == null ? void 0 : t.x) || !Number.isFinite(t == null ? void 0 : t.y) || !Number.isFinite(r) ? null : {
    x: t.x + o * r / 2,
    y: t.y + a * r / 2
  };
}
s(VD, "getTokenCenter");
function WD({
  RegionBehaviorType: e,
  BooleanField: t,
  StringField: n,
  RegionPickerField: i,
  DirectionPillField: r,
  logPrefix: o
}) {
  var a;
  return a = class extends e {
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
      return Qb(c, u);
    }
    static _findEnterSegment(c) {
      return Zb(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return ev(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return PD(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || Su(c) || a._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await a._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || Su(c) || a._matchesDirection(
        c.data.segments,
        this.directions,
        "exit"
      ) && await a._handleTeleport.call(this, c);
    }
    static async _onTokenPreMove(c) {
      if (!(this.event !== "enter" || !this.destination) && a._matchesDirection(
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
      await qD({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: xd(),
        confirmDialog: /* @__PURE__ */ s((u, d) => a._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ s((u, d, f) => a._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ s((u, d, f) => a._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return iv({ token: c, destination: u, user: d, users: game.users });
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
      return rv(c, u);
    }
    static async _teleportToken(c, u, d) {
      await av(c, u, d, {
        getDestination: /* @__PURE__ */ s((f, h) => a._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: TokenDocument.implementation,
        combats: game.combats,
        socket: game.socket
      });
    }
  }, s(a, "DirectionalTeleportRegionBehaviorType"), U(a, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.directionalTeleport"]), U(a, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: a._onTokenMoveIn,
    [CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: a._onTokenPreMove,
    [CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: a._onTokenMoveOut
  }), a;
}
s(WD, "createDirectionalTeleportRegionBehaviorType");
function GD(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = sv(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, a = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${a}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: a, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
s(GD, "buildRegionIndex");
function sv(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(sv, "buildFolderPath");
function zD(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
s(zD, "filterRegionIndex");
function YD(e, {
  currentSceneId: t = null,
  currentSceneFolder: n = "",
  sharedPathDepth: i = /* @__PURE__ */ s(() => 0, "sharedPathDepth")
} = {}) {
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e ?? []) {
    const c = l.sceneName + (l.folderPath ? ` (${l.folderPath})` : "");
    r.has(c) || (r.set(c, []), o.set(c, l.sceneId), a.set(c, l.folderPath)), r.get(c).push(l);
  }
  return [...r.keys()].sort((l, c) => {
    const u = o.get(l) === t, d = o.get(c) === t;
    if (u !== d) return u ? -1 : 1;
    const f = i(n, a.get(l)), h = i(n, a.get(c));
    return f !== h ? h - f : l.localeCompare(c);
  }).map((l) => ({
    key: l,
    isCurrentScene: o.get(l) === t,
    items: r.get(l)
  }));
}
s(YD, "buildRegionGroups");
function KD(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
s(KD, "parseRegionUuid");
function JD(e, t) {
  var o, a, l;
  const n = KD(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (a = i.regions) == null ? void 0 : a.get) == null ? void 0 : l.call(a, n.regionId)) ?? null : null;
}
s(JD, "resolveRegionUuid");
function XD(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), a = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !a || !l) return;
  Xm(e, t), t && t.addEventListener("change", () => Xm(e, t));
  const c = /* @__PURE__ */ s(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ s(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ s(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= zr.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ s(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of l.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ s((m) => {
    const g = lv(t), y = document.createElement("span");
    y.classList.add("eidutil-pill"), y.dataset.value = m, y.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${Tu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(y);
  }, "addPill");
  i.addEventListener("click", (m) => {
    const g = m.target.closest(".eidutil-pill-remove");
    g && (m.preventDefault(), g.closest(".eidutil-pill").remove(), c(), u(), d(), f());
  }), a.addEventListener("pointerdown", (m) => {
    m.preventDefault(), m.stopPropagation(), f();
    const g = l.style.display === "none";
    l.style.display = g ? "block" : "none", g && setTimeout(() => {
      const y = /* @__PURE__ */ s((T) => {
        l.contains(T.target) || (l.style.display = "none", document.removeEventListener("pointerdown", y, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", y, !0);
    }, 0);
  }), l.addEventListener("pointerdown", (m) => {
    const g = m.target.closest(".eidutil-pill-option");
    g && (m.preventDefault(), m.stopPropagation(), h(g.dataset.value), c(), l.style.display = "none", u(), d());
  });
}
s(XD, "activateDirectionPills");
function lv(e) {
  return (e == null ? void 0 : e.value) === "enter" ? _D : Eu;
}
s(lv, "getDirectionIconMap");
function Xm(e, t) {
  const n = lv(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
s(Xm, "refreshDirectionPillIcons");
function QD(e, t, n) {
  const i = e.querySelector('input[type="hidden"]'), r = e.querySelector(".eidutil-region-search"), o = e.querySelector(".eidutil-region-uuid"), a = e.querySelector(".eidutil-region-mode"), l = e.querySelector(".eidutil-region-clear"), c = e.querySelector(".eidutil-region-dropdown");
  if (!i || !r || !o || !a || !c) return;
  let u = null, d = r.value || "", f = !1;
  const h = /* @__PURE__ */ s(() => (u || (u = GD(game.scenes)), u), "ensureIndex"), m = /* @__PURE__ */ s((v) => {
    const S = h(), I = zD(S, v);
    if (I.length === 0) {
      c.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const C = YD(I, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: lc
    });
    let L = "";
    for (const O of C) {
      L += `<div class="eidutil-region-group-label"${O.isCurrentScene ? ' data-current-scene="true"' : ""}>${ct(O.key)}</div>`;
      for (const N of O.items)
        L += `<a class="eidutil-region-option" data-uuid="${ct(N.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${ct(N.regionName)}</a>`;
    }
    c.innerHTML = L;
  }, "renderOptions"), g = /* @__PURE__ */ s(() => {
    m(r.value === d ? "" : r.value), c.style.display = "block", requestAnimationFrame(() => {
      const v = c.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      v && v.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const v = /* @__PURE__ */ s((S) => {
        e.contains(S.target) || (y(), document.removeEventListener("pointerdown", v, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", v, !0);
    }, 0);
  }, "openDropdown"), y = /* @__PURE__ */ s(() => {
    c.style.display = "none", r.value = d;
  }, "closeDropdown"), T = /* @__PURE__ */ s((v, S) => {
    i.value = v, d = S, r.value = S, l && (l.style.display = v ? "" : "none"), c.style.display = "none";
  }, "select");
  r.addEventListener("focus", () => {
    r.select(), g();
  }), r.addEventListener("input", () => {
    m(r.value), c.style.display = "block";
  }), c.addEventListener("pointerdown", (v) => {
    const S = v.target.closest(".eidutil-region-option");
    if (!S) return;
    v.preventDefault(), v.stopPropagation();
    const I = S.dataset.uuid, C = S.textContent.trim(), L = h().find((O) => O.uuid === I);
    T(I, L ? `${L.regionName} — ${L.sceneName}` : C);
  }), l && l.addEventListener("click", (v) => {
    v.preventDefault(), T("", ""), o.value = "", r.focus();
  });
  const b = /* @__PURE__ */ s((v) => {
    f = v, r.style.display = v ? "none" : "", o.style.display = v ? "" : "none", c.style.display = "none", a.querySelector("i").className = v ? "fa-solid fa-search" : "fa-solid fa-keyboard", a.title = v ? "Switch to search" : "Switch to UUID paste", v ? (o.value = i.value, o.focus(), o.select()) : (r.value = d, r.focus(), r.select());
  }, "setMode");
  a.addEventListener("click", (v) => {
    v.preventDefault(), b(!f);
  });
  const E = /* @__PURE__ */ s(() => {
    const v = o.value.trim();
    if (!v) {
      T("", "");
      return;
    }
    const S = JD(v, game.scenes);
    if (S) {
      const I = S.parent;
      T(v, `${S.name} — ${(I == null ? void 0 : I.name) || "?"}`), o.value = v;
    } else
      o.classList.add("eidutil-region-uuid-error"), setTimeout(() => o.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  o.addEventListener("keydown", (v) => {
    v.key === "Enter" ? (v.preventDefault(), E()) : v.key === "Escape" && o.blur();
  }), o.addEventListener("blur", E), r.addEventListener("keydown", (v) => {
    if (v.key === "Escape")
      y(), r.blur();
    else if (v.key === "Enter") {
      v.preventDefault();
      const S = c.querySelector(".eidutil-region-option");
      S && S.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
s(QD, "activateRegionPicker");
function ZD(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) XD(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = sv(i == null ? void 0 : i.folder), a = t.querySelectorAll(".eidutil-region-picker");
  for (const u of a) QD(u, r, o);
}
s(ZD, "bindDirectionalTeleportConfigInteractions");
function eP(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
s(eP, "getRegionPickerDisplayLabel");
function tP({ name: e, uuid: t = "", displayLabel: n = "", escape: i }) {
  return `<input type="hidden" name="${i(e)}" value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
s(tP, "buildRegionPickerInputHtml");
function nP({ name: e, currentValue: t = "", escape: n }) {
  const i = iP(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Eu[c]}"></i> <span>${Tu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", a = i.length >= zr.length ? ' style="display:none"' : "", l = zr.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Eu[c]}"></i> ${Tu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${a}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
s(nP, "buildDirectionPillsInputHtml");
function iP(e) {
  return e ? e.split(",").filter((t) => zr.includes(t)) : [];
}
s(iP, "getSelectedDirections");
function rP({ StringField: e, escape: t = ct }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = eP(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = tP({
        name: l.name,
        uuid: c,
        displayLabel: u,
        escape: t
      }), d;
    }
  };
  s(r, "RegionPickerField");
  let n = r;
  const o = class o extends e {
    /** @override — returns static HTML, no event listeners */
    _toInput(l) {
      const c = l.value || "", u = document.createElement("div");
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = nP({
        name: l.name,
        currentValue: c,
        escape: t
      }), u;
    }
  };
  s(o, "DirectionPillField");
  let i = o;
  return { RegionPickerField: n, DirectionPillField: i };
}
s(rP, "createDirectionalTeleportFieldClasses");
const cv = "eidolon-utilities", oP = "directionalTeleport", jl = `${cv}.${oP}`, aP = `[${cv}] Directional Teleport:`, uv = P("directional-teleport"), sP = me("directional-teleport", { logger: uv });
sP.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = rP({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", ZD);
    const o = WD({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: aP
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [jl]: o
    }), CONFIG.RegionBehavior.typeLabels[jl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[jl] = "fa-solid fa-compass", uv.info("Behavior registered.");
  });
});
const dv = "eidolon-utilities", fv = "elevatorStop", ga = `${dv}.${fv}`, Xt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
}, Yr = "__eidolon_dialog_cancel__";
async function lP({
  title: e,
  prompt: t,
  fieldLabel: n,
  options: i,
  checkboxes: r = [],
  chooseLabel: o,
  cancelLabel: a,
  chooseIconClass: l = "fa-solid fa-check",
  cancelIconClass: c = "fa-solid fa-xmark",
  returnDetails: u = !1,
  dialogV2: d = ((g) => (g = ((m) => (m = ((h) => (h = globalThis.foundry) == null ? void 0 : h.applications)()) == null ? void 0 : m.api)()) == null ? void 0 : g.DialogV2)(),
  legacyDialog: f = globalThis.Dialog
} = {}) {
  const y = fP(i);
  if (y.length === 0) return null;
  const T = mP(r), b = dP({ prompt: t, fieldLabel: n, choices: y, checkboxes: T });
  return typeof (d == null ? void 0 : d.wait) == "function" ? cP({
    DialogV2: d,
    title: e,
    content: b,
    choices: y,
    checkboxes: T,
    chooseLabel: o,
    cancelLabel: a,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : typeof f == "function" ? uP({
    DialogClass: f,
    title: e,
    content: b,
    choices: y,
    checkboxes: T,
    chooseLabel: o,
    cancelLabel: a,
    chooseIconClass: l,
    cancelIconClass: c,
    returnDetails: u
  }) : null;
}
s(lP, "chooseSelectOptionDialog");
async function cP({
  DialogV2: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: a,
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
        callback: /* @__PURE__ */ s((f, h, m) => mv(hP({ event: f, button: h, dialog: m }), r), "callback")
      },
      {
        action: "cancel",
        label: a,
        icon: c,
        callback: /* @__PURE__ */ s(() => Yr, "callback")
      }
    ],
    rejectClose: !1
  });
  return hv(i, d, u);
}
s(cP, "chooseWithDialogV2");
function uP({
  DialogClass: e,
  title: t,
  content: n,
  choices: i,
  checkboxes: r,
  chooseLabel: o,
  cancelLabel: a,
  chooseIconClass: l,
  cancelIconClass: c,
  returnDetails: u
}) {
  return new Promise((d) => {
    let f = !1;
    const h = /* @__PURE__ */ s((m) => {
      f || (f = !0, d(hv(i, m, u)));
    }, "complete");
    new e({
      title: t,
      content: n,
      buttons: {
        choose: {
          icon: `<i class="${ct(l)}"></i>`,
          label: o,
          callback: /* @__PURE__ */ s((m) => h(mv(m, r)), "callback")
        },
        cancel: {
          icon: `<i class="${ct(c)}"></i>`,
          label: a,
          callback: /* @__PURE__ */ s(() => h(Yr), "callback")
        }
      },
      default: "choose",
      close: /* @__PURE__ */ s(() => h(Yr), "close")
    }).render(!0);
  });
}
s(uP, "chooseWithLegacyDialog");
function dP({ prompt: e, fieldLabel: t, choices: n, checkboxes: i }) {
  const r = n.map((l, c) => `<option value="${c}">${ct(l.label)}</option>`).join(""), o = i.map((l) => `<label class="checkbox"><input type="checkbox" name="${ct(l.name)}" ${l.checked ? "checked" : ""}> ${ct(l.label)}</label>`).join(""), a = o ? `<div class="form-group">${o}</div>` : "";
  return `<form><p>${ct(e)}</p><div class="form-group"><label>${ct(t)}</label><select name="choiceIndex">${r}</select></div>${a}</form>`;
}
s(dP, "buildSelectContent");
function fP(e) {
  return Array.isArray(e) ? e.map((t) => ({
    label: String((t == null ? void 0 : t.label) ?? ""),
    value: t == null ? void 0 : t.value
  })) : [];
}
s(fP, "normalizeOptions");
function mP(e) {
  return Array.isArray(e) ? e.filter((t) => typeof (t == null ? void 0 : t.name) == "string" && t.name).map((t) => ({
    name: t.name,
    label: String(t.label ?? t.name),
    checked: t.checked !== !1
  })) : [];
}
s(mP, "normalizeCheckboxes");
function mv(e, t) {
  var a, l;
  const n = (e == null ? void 0 : e[0]) ?? e, i = (l = (a = n == null ? void 0 : n.querySelector) == null ? void 0 : a.call(n, '[name="choiceIndex"]')) == null ? void 0 : l.value, r = Number(i);
  if (!Number.isInteger(r)) return Yr;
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
s(mv, "readDialogResult");
function hP({ event: e, button: t, dialog: n } = {}) {
  var i, r;
  return (n == null ? void 0 : n.element) ?? (t == null ? void 0 : t.form) ?? ((i = e == null ? void 0 : e.currentTarget) == null ? void 0 : i.form) ?? ((r = e == null ? void 0 : e.target) == null ? void 0 : r.form) ?? null;
}
s(hP, "resolveDialogRoot");
function hv(e, t, n) {
  var r;
  if (!t || t === Yr || !Number.isInteger(t.index)) return null;
  const i = ((r = e[t.index]) == null ? void 0 : r.value) ?? null;
  return n ? { value: i, options: t.options ?? {} } : i;
}
s(hv, "resolveChoice");
async function gP({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Xt.AUTO,
  chooseOptionDialog: r = lP,
  confirmDialog: o,
  i18n: a = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Xt.AUTO ? {
    stop: n[0],
    panToToken: !0
  } : n.length === 1 && i !== Xt.PICKER ? await pP({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: a
  }) ? {
    stop: n[0],
    panToToken: !0
  } : null : yP({
    token: e,
    originStop: t,
    stops: n,
    chooseOptionDialog: r,
    i18n: a
  });
}
s(gP, "chooseElevatorStop");
async function pP({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var u, d, f, h;
  const o = (f = (d = (u = globalThis.foundry) == null ? void 0 : u.applications) == null ? void 0 : d.api) == null ? void 0 : f.DialogV2, a = i ?? (o == null ? void 0 : o.confirm);
  if (typeof a != "function") return !0;
  const l = n.elevatorName || (t == null ? void 0 : t.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), c = gv(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: l,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return a.call(i ? void 0 : o, {
    window: { title: l },
    content: `<p>${bP(c)}</p>`,
    rejectClose: !1
  });
}
s(pP, "confirmElevatorStop");
async function yP({ token: e, originStop: t, stops: n, chooseOptionDialog: i, i18n: r }) {
  var c, u;
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((d) => d.elevatorName)) == null ? void 0 : c.elevatorName) || tn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), a = gv(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
    token: (e == null ? void 0 : e.name) ?? tn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: o
  }, `Choose a destination for ${(e == null ? void 0 : e.name) ?? "token"}.`), l = await i({
    title: o,
    prompt: a,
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
s(yP, "pickElevatorStop");
function tn(e, t, n) {
  var r;
  const i = (r = e == null ? void 0 : e.localize) == null ? void 0 : r.call(e, t);
  return i && i !== t ? i : n;
}
s(tn, "localize");
function gv(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
s(gv, "localizeFormat");
function bP(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
s(bP, "escapeHtml");
function vP(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), a = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of EP(d, r, o, a, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
s(vP, "getLinkedSceneGroup");
function pv({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Nr(t);
  if (!e || !o) return [];
  const a = vP(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of a)
    for (const u of SP(c))
      for (const d of CP(u)) {
        const f = wP(d);
        !f || Nr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Nr(f.elevatorName),
          stopLabel: LP(f, c),
          stopOrder: IP(f.stopOrder),
          scene: c,
          isOrigin: kP(u, e)
        });
      }
  return l.sort(OP);
}
s(pv, "getElevatorStops");
function TP(e = {}) {
  return pv(e).filter((t) => !t.isOrigin);
}
s(TP, "getDestinationStops");
function EP(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const a of Ye(e)) {
    const l = Qm(a.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const a of t) {
    if (!a || a.id === e.id) continue;
    Ye(a).some((c) => {
      const u = Qm(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(a.id, a);
  }
  return Array.from(o.values());
}
s(EP, "getAdjacentScenes");
function Qm(e, t, n, i) {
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
s(Qm, "resolveScene");
function SP(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(SP, "getSceneRegions");
function CP(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(CP, "getRegionBehaviors");
function wP(e) {
  if (!e || e.type && e.type !== ga) return null;
  const t = e.system ?? e;
  return Nr(t.elevatorId) ? t : null;
}
s(wP, "getElevatorStopSystem");
function LP(e, t) {
  return Nr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
s(LP, "getStopLabel");
function Nr(e) {
  return typeof e == "string" ? e.trim() : "";
}
s(Nr, "normalizeString$1");
function IP(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
s(IP, "normalizeOrder");
function kP(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
s(kP, "sameRegion");
function OP(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
s(OP, "compareStops");
async function AP({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = xd(),
  chooseStop: o,
  teleportToken: a,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var C, L, O, N;
  const f = NP(e, t), h = xP(e), m = Vl(h.elevatorId);
  if (!f || !m) return { teleported: !1, reason: "invalid-origin" };
  const g = (C = t == null ? void 0 : t.data) == null ? void 0 : C.token, y = t == null ? void 0 : t.user, T = pv({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i }).find((D) => D.isOrigin) ?? {
    region: f,
    elevatorId: m,
    elevatorName: Vl(h.elevatorName),
    stopLabel: Vl(h.stopLabel) || ((L = f.parent) == null ? void 0 : L.name) || "Current Floor",
    stopOrder: Number(h.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, b = TP({ originRegion: f, elevatorId: m, scenes: n, fromUuidSyncFn: i });
  if (b.length === 0)
    return (O = c.warn) == null || O.call(c, `${u} No destination stops found for ${m}.`), { teleported: !1, reason: "missing-destination" };
  const E = b.filter(
    (D) => l(g, D.region, y)
  );
  if (E.length === 0)
    return { teleported: !1, reason: "permission" };
  if (g != null && g.object) {
    const D = (N = r == null ? void 0 : r.getAnimation) == null ? void 0 : N.call(r, g.object.animationName);
    D && await D.promise;
  }
  const v = _P(h.promptMode), S = MP(await o({
    token: g,
    originStop: T,
    stops: E,
    promptMode: v
  })), I = S == null ? void 0 : S.stop;
  return I ? (await a(g, I.region, y, {
    panToToken: S.panToToken
  }), {
    teleported: !0,
    reason: "teleported",
    destination: I
  }) : { teleported: !1, reason: "cancelled" };
}
s(AP, "handleElevatorStopEvent");
function MP(e) {
  return e ? e.stop ? e : {
    stop: e,
    panToToken: !0
  } : null;
}
s(MP, "normalizeChoice");
function NP(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
s(NP, "getOriginRegion");
function xP(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
s(xP, "getBehaviorSystem$1");
function _P(e) {
  return Object.values(Xt).includes(e) ? e : Xt.AUTO;
}
s(_P, "normalizePromptMode");
function Vl(e) {
  return typeof e == "string" ? e.trim() : "";
}
s(Vl, "normalizeString");
function DP({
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
      Su(l) || PP(this).playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await AP({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ s((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ s((c, u, d, f) => o._teleportToken(c, u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ s((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: xd(),
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return iv({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return gP(l);
    }
    static async _teleportToken(l, c, u, { panToToken: d = !0 } = {}) {
      await av(l, c, u, {
        getDestination: /* @__PURE__ */ s((f, h) => rv(f, h, {
          resolveElevation: UD
        }), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: TokenDocument.implementation,
        combats: game.combats,
        socket: game.socket,
        panToToken: d,
        canvas
      });
    }
  }, s(o, "ElevatorStopRegionBehaviorType"), U(o, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.elevatorStop"]), U(o, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: o._onTokenMoveIn
  }), o;
}
s(DP, "createElevatorStopRegionBehaviorType");
function PP(e) {
  return (e == null ? void 0 : e.system) ?? e ?? {};
}
s(PP, "getBehaviorSystem");
const FP = `[${dv}] Elevator Stop:`, yv = P("elevator-stops"), $P = me("elevator-stops", { logger: yv });
$P.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = DP({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: FP
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [ga]: r
    }), CONFIG.RegionBehavior.typeLabels[ga] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[ga] = "fa-solid fa-elevator", yv.info("Behavior registered.", { type: fv });
  });
});
const RP = P("betterroofs-multilink"), HP = me("betterroofs-multilink", { logger: RP });
HP.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ s(function(n, ...i) {
        var a, l, c, u, d, f, h, m, g, y, T, b, E;
        const r = n(...i), o = [];
        for (const v of canvas.tiles.placeables) {
          const S = (l = (a = v.document.flags) == null ? void 0 : a.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!S || !S.includes(",") || r.has(v.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= v.document.elevation)
            continue;
          const I = S.split(",").map((L) => L.trim());
          let C = !1;
          for (const L of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= L.document.elevation || !r.has(L.mesh) || L.id === v.id) continue;
            const O = (y = (g = L.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, N = (b = (T = L.document.flags) == null ? void 0 : T.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (O && I.includes(N)) {
              C = !0;
              break;
            }
          }
          C && (r.add(v.mesh), o.push(v));
        }
        for (const v of o)
          (E = globalThis._betterRoofsHelpers) == null || E.hideTileThroughFog(v);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let nn = null;
function BP(e) {
  var g, y, T;
  nn && nn.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, a = `hover${t}`, l = /* @__PURE__ */ s((b, E) => {
    var S;
    if (!E) return;
    const v = b.document ?? b;
    (S = b.release) == null || S.call(b), n(v);
  }, "onControl"), c = /* @__PURE__ */ s((b, E) => {
    E ? (r = b, Ua(b, { mode: "pick" })) : r === b && (or(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ s((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ s((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(a, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (T = (y = ui.notifications) == null ? void 0 : y.info) == null || T.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    nn && (nn = null, Hooks.off(o, f), Hooks.off(a, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (or(r), r = null), i == null || i());
  }
  return s(m, "cancel"), nn = { cancel: m }, { cancel: m };
}
s(BP, "enterPickMode");
function qP() {
  return nn !== null;
}
s(qP, "isPickModeActive");
function UP() {
  nn && nn.cancel();
}
s(UP, "cancelPickMode");
const bv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: UP,
  enterPickMode: BP,
  isPickModeActive: qP
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
