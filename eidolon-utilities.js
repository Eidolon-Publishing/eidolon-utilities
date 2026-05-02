var zd = Object.defineProperty;
var dv = Object.getPrototypeOf;
var fv = Reflect.get;
var Yd = (e) => {
  throw TypeError(e);
};
var mv = (e, t, n) => t in e ? zd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var s = (e, t) => zd(e, "name", { value: t, configurable: !0 });
var U = (e, t, n) => mv(e, typeof t != "symbol" ? t + "" : t, n), dl = (e, t, n) => t.has(e) || Yd("Cannot " + n);
var p = (e, t, n) => (dl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), A = (e, t, n) => t.has(e) ? Yd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), L = (e, t, n, i) => (dl(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (dl(e, t, "access private method"), n);
var fl = (e, t, n, i) => ({
  set _(r) {
    L(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), te = (e, t, n) => fv(dv(e), n, t);
const N = "eidolon-utilities", pa = "timeTriggerActive", Wl = "timeTriggerHideWindow", Gl = "timeTriggerShowPlayerWindow", Su = "timeTriggerAllowRealTime", sh = "timeTriggers", Xo = "timeTriggerHistory", zl = "debug", Yl = "timeFormat", Kl = "manageTime", Jl = "secondsPerRound";
const hv = [-30, -15, -5, 5, 15, 30], Di = 1440 * 60, ya = "playSound", Oo = 6, lh = "eidolon-utilities";
let Kd = 0;
function gv() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, lh, "debug"));
  } catch {
    return !1;
  }
}
s(gv, "resolveDebugSetting");
function pv(e) {
  return e ?? globalThis.console;
}
s(pv, "resolveConsole");
function yv(e) {
  return !e || typeof e != "object" ? null : e;
}
s(yv, "normalizeContext");
function bv(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : gv();
}
s(bv, "resolveDebugEnabled");
function vv(e, t = null) {
  const n = [lh];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
s(vv, "formatPrefix");
function Ho(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: a = null
}) {
  const l = pv(a), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [vv(t, n), i], d = yv(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
s(Ho, "write");
function Ev(e = "op") {
  return Kd += 1, `${e}-${Date.now().toString(36)}-${Kd.toString(36)}`;
}
s(Ev, "createOperationId");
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
  function o(a = Ev(e || "op")) {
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
      bv(n) && Ho("debug", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    info(a, l) {
      Ho("info", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    warn(a, l) {
      Ho("warn", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    error(a, l, c) {
      const u = l instanceof Error;
      Ho("error", {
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
const Tv = P("time-triggers.setting-change-channel");
function $s({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ s((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ s((r, o) => Tv.error(r, o), "onError")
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
function Ot(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
s(Ot, "escapeHtml$1");
function Pe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
s(Pe, "duplicateData");
function Sv() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s(Sv, "generateTriggerId");
function ch(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
s(ch, "parseTriggerTimeToSeconds");
function Cr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
s(Cr, "getActiveScene");
function ke(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
s(ke, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
s(ve, "hasSceneDocument");
let Jd = !1;
const Ao = P("time-triggers.settings");
function Cv(e) {
  return e === "24h" ? "24h" : "12h";
}
s(Cv, "normalizeTimeFormatValue");
function uh(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Oo : t;
}
s(uh, "normalizeSecondsPerRoundValue");
const Cu = $s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${N} | Debug change handler failed`
}), dh = $s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${N} | Manage time change handler failed`
}), fh = $s({
  defaultValue: Oo,
  normalize: uh,
  errorMessage: `${N} | Seconds-per-round change handler failed`
}), mh = $s({
  defaultValue: "12h",
  normalize: Cv,
  errorMessage: `${N} | Time format change handler failed`
});
function Qo(e) {
  Cu.notify(e);
}
s(Qo, "notifyDebugChange");
function ml(e) {
  dh.notify(e);
}
s(ml, "notifyManageTimeChange");
function hl(e) {
  fh.notify(e);
}
s(hl, "notifySecondsPerRoundChange");
function gl(e) {
  mh.notify(e);
}
s(gl, "notifyTimeFormatChange");
function wv() {
  var t;
  if (Jd) return;
  if (Jd = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Ao.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(N, zl, {
    name: w("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: w(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Qo
  }), e && game.settings.registerChange(N, zl, Qo), Qo(wu()), game.settings.register(N, Kl, {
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
  }), e && game.settings.registerChange(N, Kl, ml), ml(Iv()), game.settings.register(N, Jl, {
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
    default: Oo,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : hl
  }), e && game.settings.registerChange(
    N,
    Jl,
    hl
  ), hl(kv()), game.settings.register(N, Yl, {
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
  }), e && game.settings.registerChange(N, Yl, gl), gl(ur());
}
s(wv, "registerTimeTriggerSettings");
function wu() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(N, zl);
  } catch (t) {
    Ao.error("Failed to read debug setting.", t);
  }
  return !1;
}
s(wu, "getDebugSetting");
function Lv() {
  return Qo(wu()), Cu.value;
}
s(Lv, "refreshDebugSettingCache");
function Iv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(N, Kl);
  } catch (t) {
    Ao.error("Failed to read manage time setting.", t);
  }
  return !1;
}
s(Iv, "getManageTimeSetting");
function ur() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(N, Yl) === "24h" ? "24h" : "12h";
  } catch (t) {
    Ao.error("Failed to read time format setting.", t);
  }
  return "12h";
}
s(ur, "getTimeFormatSetting");
function kv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(N, Jl);
      return uh(t);
    }
  } catch (t) {
    Ao.error("Failed to read seconds-per-round setting.", t);
  }
  return Oo;
}
s(kv, "getSecondsPerRoundSetting");
function Ov(e) {
  return Cu.subscribe(e);
}
s(Ov, "onDebugSettingChange");
function hh(e) {
  return dh.subscribe(e);
}
s(hh, "onManageTimeSettingChange");
function Lu(e) {
  return mh.subscribe(e);
}
s(Lu, "onTimeFormatSettingChange");
function Av(e) {
  return fh.subscribe(e);
}
s(Av, "onSecondsPerRoundSettingChange");
let Mo = !1, Xl = !1;
const Iu = P("time-triggers", { debugEnabled: /* @__PURE__ */ s(() => Mo, "debugEnabled") });
function Ql(e) {
  Mo = !!e;
}
s(Ql, "updateDebugState");
function gh() {
  Xl || (Xl = !0, Ql(wu()), Ov((e) => {
    Ql(e), Iu.info(`Debug ${Mo ? "enabled" : "disabled"}.`);
  }));
}
s(gh, "ensureInitialized");
function ku() {
  return Xl || gh(), Mo;
}
s(ku, "shouldLog");
function Mv() {
  gh();
}
s(Mv, "initializeDebug");
function xv() {
  return Ql(Lv()), Mo;
}
s(xv, "syncDebugState");
function _(...e) {
  if (!ku()) return;
  const [t = "", n = null] = e;
  Iu.debug(t, n);
}
s(_, "debugLog");
function dr(...e) {
  if (!ku()) return;
  const [t = "", n = null] = e;
  Iu.debug(t, n);
}
s(dr, "debugGroup");
function fr() {
  ku();
}
s(fr, "debugGroupEnd");
var Km;
const { ApplicationV2: Fe, HandlebarsApplicationMixin: $e } = ((Km = foundry.applications) == null ? void 0 : Km.api) ?? {};
if (!Fe || !$e)
  throw new Error(
    `${N} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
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
function At({ hours: e, minutes: t, seconds: n }) {
  if (!Number.isInteger(e) || !Number.isInteger(t) || e < 0 || e > 23 || t < 0 || t > 59) return null;
  const i = String(e).padStart(2, "0"), r = String(t).padStart(2, "0");
  if (Number.isInteger(n)) {
    if (n < 0 || n > 59) return null;
    const o = String(n).padStart(2, "0");
    return `${i}:${r}:${o}`;
  }
  return `${i}:${r}`;
}
s(At, "formatCanonicalTime");
const Cn = "AM", fi = "PM";
function Zl(e) {
  return e === Cn ? w("EIDOLON.TimeTrigger.TimePeriodAM", Cn) : w("EIDOLON.TimeTrigger.TimePeriodPM", fi);
}
s(Zl, "getPeriodLabel");
function Nv() {
  return [
    {
      value: Cn,
      label: Zl(Cn)
    },
    {
      value: fi,
      label: Zl(fi)
    }
  ];
}
s(Nv, "getPeriodOptions");
function _v(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, a = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? ur();
  return Hs(
    {
      hours: n,
      minutes: i,
      seconds: a
    },
    l
  );
}
s(_v, "formatTimeComponentsForDisplay");
function ph(e, { format: t } = {}) {
  const n = Rs(e);
  if (!n) return "";
  const i = t ?? ur();
  return Hs(n, i);
}
s(ph, "formatTriggerTimeForDisplay");
function Hs(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const a = n >= 12 ? fi : Cn, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = Zl(a);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
s(Hs, "formatTimeParts");
function yh(e, t = ur()) {
  const n = Rs(e);
  if (t === "24h")
    return {
      format: t,
      canonical: n ? At(n) ?? "" : "",
      hour: n ? String(n.hours).padStart(2, "0") : "",
      minute: n ? String(n.minutes).padStart(2, "0") : ""
    };
  if (!n)
    return {
      format: t,
      canonical: "",
      hour: "",
      minute: "",
      period: Cn
    };
  const i = n.hours >= 12 ? fi : Cn, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: At(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
s(yh, "getTimeFormValues");
function Dv({ hour: e, minute: t, period: n, time: i }, r = ur()) {
  return r === "24h" ? Pv({ hour: e, minute: t, time: i }) : Fv({ hour: e, minute: t, period: n });
}
s(Dv, "normalizeFormTimeInput");
function Pv({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Rs(o);
    return c ? { canonical: At(c) ?? "", error: null } : {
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
    canonical: At({ hours: a, minutes: l }) ?? "",
    error: null
  };
}
s(Pv, "normalize24HourFormInput");
function Fv({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Cn && o !== fi)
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
  const c = a % 12, u = o === fi ? c + 12 : c;
  return {
    canonical: At({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
s(Fv, "normalize12HourFormInput");
function Ou() {
  return ur();
}
s(Ou, "getConfiguredTimeFormat");
function $v({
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
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? _v(e, { format: n }) : null) ?? Rv(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", y = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", E = hv.map((k) => ({
    minutes: k,
    label: k > 0 ? `+${k}` : `${k}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), T = u(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  ), v = u(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  return {
    formattedTime: f,
    deltas: E,
    manageTimeEnabled: !!r,
    sceneAllowsRealTime: !!o,
    realTimeButtonLabel: r ? o ? T : b : v,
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
s($v, "buildTimeTriggerWindowContext");
function Rv(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), a = i % 60;
  return Hs({ hours: r, minutes: o, seconds: a }, t);
}
s(Rv, "formatFallbackTime");
function bh({ localizeFn: e = w } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = Xd(t), a = Xd(n), l = `${o}|${a}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
s(bh, "getPeriodMatchData");
function Hv({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, a = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? At({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: a && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
s(Hv, "getCurrentCanonicalTime");
function Bv(e, { timeFormat: t, localizeFn: n = w } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Rs(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), a = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(a), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(a).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = bh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
s(Bv, "getInitialTimeEditValue");
function qv(e, { localizeFn: t = w } = {}) {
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
    return Uv(r, n);
  const { amLower: o, pmLower: a, periodPattern: l } = bh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return jv(c, { amLower: o, pmLower: a, fallbackError: n });
  const u = ch(i);
  if (u !== null) {
    const d = Math.floor(u / 3600), f = Math.floor(u % 3600 / 60), h = u % 60, m = h !== 0;
    return {
      canonical: At({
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
s(qv, "parseEditableTime");
function Uv(e, t) {
  const n = Number(e[1]), i = Number(e[2]), r = e[3] !== void 0 ? Number(e[3]) : void 0;
  if (Number.isInteger(n) && n >= 0 && n <= 23 && Number.isInteger(i) && i >= 0 && i <= 59 && (r === void 0 || Number.isInteger(r) && r >= 0 && r <= 59)) {
    const o = n * 3600 + i * 60 + (r ?? 0);
    return {
      canonical: At({ hours: n, minutes: i, seconds: r }),
      seconds: o,
      includeSeconds: r !== void 0,
      error: null
    };
  }
  return { error: t };
}
s(Uv, "parseCanonicalEditMatch");
function jv(e, { amLower: t, pmLower: n, fallbackError: i }) {
  var u;
  let r = Number(e[1]);
  const o = Number(e[2]), a = e[3] !== void 0 ? Number(e[3]) : void 0, l = e[4] ?? "", c = typeof l == "string" ? ((u = l.toLocaleLowerCase) == null ? void 0 : u.call(l)) ?? l.toLowerCase() : "";
  if (Number.isInteger(r) && r >= 1 && r <= 12 && Number.isInteger(o) && o >= 0 && o <= 59 && (a === void 0 || Number.isInteger(a) && a >= 0 && a <= 59) && (c === t || c === n || c === "am" || c === "pm")) {
    r %= 12, (c === n || c === "pm") && (r += 12);
    const f = r * 3600 + o * 60 + (a ?? 0);
    return {
      canonical: At({ hours: r, minutes: o, seconds: a }),
      seconds: f,
      includeSeconds: a !== void 0,
      error: null
    };
  }
  return { error: i };
}
s(jv, "parsePeriodEditMatch");
function Xd(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
s(Xd, "escapeForRegex");
async function Vv({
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
  var T, v, S, k;
  if (typeof n != "number" || !Number.isFinite(n))
    return (T = o == null ? void 0 : o.error) == null || T.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= Di)
    return (v = o == null ? void 0 : o.error) == null || v.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / Di) * Di + e - n;
  if (!Number.isFinite(m) || m === 0)
    return !0;
  const g = Math.floor(e / 3600), y = Math.floor(e % 3600 / 60), E = e % 60, b = At({
    hours: g,
    minutes: y,
    seconds: t ? E : void 0
  });
  try {
    u("Updating world time directly", {
      sceneId: i,
      targetCanonical: b ?? null,
      diff: m
    }), await r(m);
    const C = a ?? Ou(), I = Hs(
      {
        hours: g,
        minutes: y,
        seconds: t ? E : null
      },
      C
    );
    (S = o == null ? void 0 : o.info) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (I ? ` ${I}` : "")
    );
  } catch (C) {
    return c.error(`${N} | Failed to set world time`, C), (k = o == null ? void 0 : o.error) == null || k.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
s(Vv, "applyTargetTimeSeconds");
function Wv(e, { debug: t = _ } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(N, Su);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
s(Wv, "readSceneRealTimeFlag");
async function Gv({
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
    await e.setFlag(N, Su, c);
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
    return o.error(`${N} | Failed to toggle scene real-time flow`, m), (h = i == null ? void 0 : i.error) == null || h.call(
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
s(Gv, "toggleSceneRealTime");
function zv({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ s(() => {
    var b, T;
    return !!((T = (b = globalThis.game) == null ? void 0 : b.user) != null && T.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ s(() => {
    var b, T;
    return (T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ s(() => {
    var b, T;
    return (T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ s((b) => {
    var T, v, S;
    return (S = (v = (T = globalThis.game) == null ? void 0 : T.time) == null ? void 0 : v.advance) == null ? void 0 : S.call(v, b);
  }, "advanceWorldTime"),
  getTimeFormat: a = Ou,
  render: l = /* @__PURE__ */ s(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ s(() => !1, "isRendered"),
  notifications: u = ((E) => (E = globalThis.ui) == null ? void 0 : E.notifications)(),
  logger: d = console,
  debug: f = _,
  localizeFn: h = w,
  readSceneRealTime: m = Wv,
  toggleRealTime: g = Gv,
  applyTargetSeconds: y = Vv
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
  s(T, "getSnapshot");
  function v() {
    l({ force: !0 });
  }
  s(v, "requestRender");
  function S() {
    const k = Hv({
      worldTime: i(),
      components: r()
    });
    return Bv(k, {
      timeFormat: a(),
      localizeFn: h
    });
  }
  return s(S, "getInitialEditValue"), {
    getSnapshot: T,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(k) {
      var I, O;
      const C = k * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: k, seconds: C }), !n())
        return (I = u == null ? void 0 : u.warn) == null || I.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(C), !0;
      } catch (x) {
        return d.error(`${N} | Failed to advance time`, x), (O = u == null ? void 0 : u.error) == null || O.call(
          u,
          h("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        ), f("Failed to advance time from window", {
          sceneId: (e == null ? void 0 : e.id) ?? null,
          minutes: k,
          message: (x == null ? void 0 : x.message) ?? String(x)
        }), !1;
      }
    },
    enterTimeEditMode() {
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = S(), v(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v();
    },
    async commitTimeInput(k) {
      var O;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const C = typeof k == "string" ? k.trim() : "";
      if (!C)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v(), b.commitTimeInProgress = !1, !0;
      const I = qv(C, { localizeFn: h });
      if (I.error)
        return (O = u == null ? void 0 : u.error) == null || O.call(u, I.error), b.suppressBlurCommit = !0, b.editValue = C, v(), b.commitTimeInProgress = !1, !1;
      try {
        const x = await y({
          targetSeconds: I.seconds,
          includeSeconds: I.includeSeconds,
          worldTime: i(),
          sceneId: (e == null ? void 0 : e.id) ?? null,
          advanceTime: o,
          timeFormat: a()
        });
        return x ? (b.isEditingTime = !1, b.editValue = "") : b.editValue = C, v(), x;
      } finally {
        b.commitTimeInProgress = !1;
      }
    },
    handleManageTimeChange(k) {
      const C = !!k;
      return b.manageTimeEnabled === C ? !1 : (b.manageTimeEnabled = C, c() && v(), !0);
    },
    async toggleRealTime() {
      if (!t || !n()) return !1;
      const k = await g({
        scene: e,
        currentAllowsRealTime: b.sceneAllowsRealTime,
        manageTimeEnabled: b.manageTimeEnabled
      });
      return b.sceneAllowsRealTime = k.sceneAllowsRealTime, k.shouldRender && v(), k.success;
    },
    handleTimeFormatChange() {
      return c() ? (b.isEditingTime && (b.editValue = S()), v(), !0) : !1;
    }
  };
}
s(zv, "createTimeTriggerWindowController");
function Yv({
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
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), Kv(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", a), { deltaButtonCount: l.length };
}
s(Yv, "bindTimeTriggerWindowInteractions");
function Kv(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
s(Kv, "focusTimeInput");
const Qd = P("time-triggers.window");
var Bn, qn, is, rs, Ke, Jv, vh, tc, os, as, ss, ls, cs, Eh, Th;
const $n = class $n extends $e(Fe) {
  constructor(n = {}) {
    var a;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    A(this, Ke);
    A(this, Bn, null);
    A(this, qn, null);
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
        } else n.key === "Escape" && (n.preventDefault(), M(this, Ke, vh).call(this));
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
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((a = game.user) != null && a.isGM), this.controller = zv({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ s((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ s(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), L(this, Bn, Lu(p(this, cs))), L(this, qn, hh(p(this, ss)));
  }
  async _prepareContext() {
    var r, o, a;
    const n = Ou();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return $v({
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
    return M(this, Ke, Eh).call(this), M(this, Ke, Th).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var a;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = Yv({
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
Bn = new WeakMap(), qn = new WeakMap(), is = new WeakMap(), rs = new WeakMap(), Ke = new WeakSet(), Jv = /* @__PURE__ */ s(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), vh = /* @__PURE__ */ s(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), tc = /* @__PURE__ */ s(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), os = new WeakMap(), as = new WeakMap(), ss = new WeakMap(), ls = new WeakMap(), cs = new WeakMap(), Eh = /* @__PURE__ */ s(function() {
  if (typeof p(this, Bn) == "function")
    try {
      p(this, Bn).call(this);
    } catch (n) {
      Qd.error("Failed to dispose time format subscription.", n);
    }
  L(this, Bn, null);
}, "#disposeTimeFormatSubscription"), Th = /* @__PURE__ */ s(function() {
  if (typeof p(this, qn) == "function")
    try {
      p(this, qn).call(this);
    } catch (n) {
      Qd.error("Failed to dispose manage time subscription.", n);
    }
  L(this, qn, null);
}, "#disposeManageTimeSubscription"), s($n, "TimeTriggerWindow"), U($n, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te($n, $n, "DEFAULT_OPTIONS"),
  {
    id: `${N}-time-trigger`,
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
)), U($n, "PARTS", {
  content: {
    template: `modules/${N}/templates/time-trigger.html`
  }
});
let ec = $n;
function yi(e, t = {}) {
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
s(yi, "createApplicationFactory");
const ba = /* @__PURE__ */ new Map(), Zd = /* @__PURE__ */ new Set(), Au = P("time-triggers.actions");
function Xv(e) {
  if (!(e != null && e.id))
    throw new Error(`${N} | Action definitions require an id.`);
  if (ba.has(e.id))
    throw new Error(`${N} | Duplicate time trigger action id: ${e.id}`);
  ba.set(e.id, {
    ...e
  }), _("Registered time trigger action", { actionId: e.id });
}
s(Xv, "registerAction");
function xo(e) {
  return ba.get(e) ?? null;
}
s(xo, "getAction");
function Qv(e) {
  const t = xo(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
s(Qv, "getActionLabel");
function Zv() {
  return Array.from(ba.values());
}
s(Zv, "listActions");
async function Sh(e, t) {
  var i, r;
  const n = xo(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = w(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Au.warn("Unknown time trigger action.", { trigger: t }), _("Encountered unknown time trigger action", {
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
s(Sh, "executeTriggerAction");
function eE(e) {
  const t = xo(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: Ot, localize: w }) ?? [];
}
s(eE, "buildActionSummaryParts");
function tE(e) {
  const t = xo(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: Ot, localize: w }) ?? "";
}
s(tE, "buildActionFormSection");
function nE(e, t) {
  const n = xo(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
s(nE, "applyActionFormData");
function iE(e, t, n) {
  var o, a;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (Zd.has(i)) return;
  Zd.add(i);
  const r = w(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, r), Au.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(iE, "warnMissingTriggerData");
async function rE({ scene: e, trigger: t }) {
  var o, a, l, c, u;
  const n = (l = (a = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : a.trim) == null ? void 0 : l.call(a);
  if (!n) {
    iE(e, t, "missing-audio-path");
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
    Au.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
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
s(rE, "executePlaySoundAction");
Xv({
  id: ya,
  label: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: rE,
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
const oE = P("time-triggers.storage");
function mr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, N, sh);
  if (!t) return [];
  const n = Pe(t), i = Array.isArray(n) ? n : [];
  return _("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
s(mr, "getTimeTriggers");
async function Ch(e, t) {
  e != null && e.setFlag && (_("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(N, sh, t));
}
s(Ch, "setTimeTriggers");
function aE(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, N, Xo);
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
s(aE, "getTimeTriggerHistory");
async function pl(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, N, Xo)) ?? {}, r = {};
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
    a.length && typeof e.unsetFlag == "function" && await e.unsetFlag(N, Xo), o.length && await e.setFlag(N, Xo, n);
  } catch (h) {
    oE.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      w(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
s(pl, "updateTimeTriggerHistory");
function sE({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = ch
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, a = lE(e), l = [], c = [];
  let u = cE(o, a, l);
  if (i <= n)
    return u = uE({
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
  const d = dE({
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
s(sE, "createTimeTriggerEvaluationPlan");
function lE(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
s(lE, "collectValidTriggerIds");
function cE(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
s(cE, "pruneDeletedTriggerHistory");
function uE({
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
s(uE, "handleWorldTimeRewind");
function dE({
  triggers: e,
  history: t,
  start: n,
  end: i,
  parseTriggerTime: r,
  invalidTriggers: o,
  diagnostics: a
}) {
  const l = [], c = Math.floor(n / Di), u = Math.floor(i / Di);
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
      const m = h * Di + f;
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
s(dE, "collectTriggersToFire");
const ef = /* @__PURE__ */ new Set(), wh = P("time-triggers.evaluator");
async function fE(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    _("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    _("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(N, pa)) {
    _("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = mr(e);
  if (!o.length) {
    _("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const a = aE(e);
  dr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = sE({
      triggers: o,
      history: a,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (hE(u.diagnostics), gE(e, u.invalidTriggers), u.mode === "rewind") {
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
    await mE({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), _("Persisting trigger history updates", { sceneId: e.id }), await pl(e, u.history);
  } finally {
    fr();
  }
}
s(fE, "evaluateSceneTimeTriggers");
async function mE({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, a;
  for (const l of t)
    try {
      _("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await Sh(e, l.trigger);
    } catch (c) {
      wh.error("Failed to execute time trigger action.", c, {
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
s(mE, "executeQueuedTimeTriggers");
function hE(e) {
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
s(hE, "logEvaluationPlanDiagnostics");
function gE(e, t) {
  for (const n of t ?? [])
    pE(e, n);
}
s(gE, "warnInvalidTriggerTimes");
function pE(e, t) {
  var r, o, a;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (ef.has(n)) return;
  ef.add(n);
  const i = w(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (a = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || a.call(o, i), wh.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(pE, "warnInvalidTriggerTime");
const yE = P("time-triggers.manager");
var he, xe, Un, us, Lh;
const Md = class Md {
  constructor({ windowFactory: t } = {}) {
    A(this, us);
    A(this, he, null);
    A(this, xe, null);
    A(this, Un);
    const n = yi(ec);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? L(this, Un, (r, o = {}) => t({ scene: r, ...o ?? {} })) : L(this, Un, t) : L(this, Un, /* @__PURE__ */ s((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    _("TimeTriggerManager#onReady", { worldTime: t }), t !== null && L(this, xe, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? Cr();
    _("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = Cr();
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
    const i = Cr(), r = M(this, us, Lh).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(N, pa), r = !!t.getFlag(N, Wl), o = !!t.getFlag(N, Gl);
    if (_("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, he) && (_("Closing time trigger window", { reason: "not-visible" }), p(this, he).close({ force: !0 }), L(this, he, null));
      return;
    }
    const l = !!n;
    if (p(this, he) && ((u = p(this, he).scene) == null ? void 0 : u.id) === t.id) {
      _("Refreshing existing time trigger window", { sceneId: t.id }), p(this, he).showControls = l, p(this, he).render();
      return;
    }
    p(this, he) && (_("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, he).scene) == null ? void 0 : d.id) ?? null
    }), p(this, he).close({ force: !0 })), L(this, he, p(this, Un).call(this, t, { showControls: l })), _("Rendering new time trigger window", { sceneId: t.id }), p(this, he).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? Cr();
    if (!r) {
      _("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && L(this, xe, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const a = typeof i == "number" && Number.isFinite(i) ? i : null, l = a !== null ? a : typeof p(this, xe) == "number" && Number.isFinite(p(this, xe)) ? p(this, xe) : o;
    dr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: a !== null
    });
    try {
      await fE(r, l, o);
    } catch (u) {
      yE.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), _("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      L(this, xe, o), fr();
    }
  }
};
he = new WeakMap(), xe = new WeakMap(), Un = new WeakMap(), us = new WeakSet(), Lh = /* @__PURE__ */ s(function(t, n) {
  return typeof p(this, xe) == "number" && Number.isFinite(p(this, xe)) ? (_("Resolved previous world time from cache", {
    previousWorldTime: p(this, xe)
  }), p(this, xe)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (_("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), s(Md, "TimeTriggerManager");
let nc = Md;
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
function Bo(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
s(Bo, "canControlTime");
function ic(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
s(ic, "isCombatDocumentActive");
function tf(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
s(tf, "hasCombatStarted");
function nf(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (ic(r, e) && tf(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && ic(n, e) && tf(n));
}
s(nf, "isCombatRunning");
function bE(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
s(bE, "hydrateRoundTracking");
function vE({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, a = n.get(e.id), l = a ? Math.max(a, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
s(vE, "resolveCombatRoundChange");
function Ih() {
  const e = Cr();
  return ve(e) ? e : null;
}
s(Ih, "getActiveSceneDocument");
function EE(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(N, Su);
  } catch (t) {
    return _("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
s(EE, "isSceneRealTimeAllowed");
function TE(e) {
  const t = ve(e) ? e : Ih();
  return {
    scene: t,
    allows: EE(t)
  };
}
s(TE, "resolveSceneAutomationState");
var Bt, jn, pt, Hi, Vn, W, ds, kh;
const xd = class xd {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ s(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: a = SE,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ s(() => {
      var T, v;
      const b = (v = (T = globalThis.game) == null ? void 0 : T.time) == null ? void 0 : v.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ s(() => {
      var b, T;
      return ((T = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : T.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((y) => (y = globalThis.setInterval) == null ? void 0 : y.bind(globalThis))(),
    clearIntervalFn: f = ((E) => (E = globalThis.clearInterval) == null ? void 0 : E.bind(globalThis))(),
    debug: h = _,
    logger: m = console,
    moduleId: g = N
  }) {
    A(this, ds);
    A(this, Bt, null);
    A(this, jn, null);
    A(this, pt, 0);
    A(this, Hi, null);
    A(this, Vn, !1);
    A(this, W);
    L(this, W, {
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
    return p(this, Bt) !== null;
  }
  start() {
    p(this, Bt) === null && typeof p(this, W).setIntervalFn == "function" && (L(this, jn, p(this, W).getTimestamp()), L(this, Bt, p(this, W).setIntervalFn(() => this.tick(), 1e3)), p(this, W).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    p(this, Bt) !== null && ((n = (t = p(this, W)).clearIntervalFn) == null || n.call(t, p(this, Bt)), L(this, Bt, null), p(this, W).debug("GameTimeAutomation | Stopped real-time ticker")), L(this, jn, null), L(this, pt, 0), L(this, Vn, !1);
  }
  tick() {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || !p(this, W).canControlTime()) {
      this.stop();
      return;
    }
    const t = p(this, W).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = p(this, jn) ?? t, i = (t - n) / 1e3;
    if (L(this, jn, t), !Number.isFinite(i) || i <= 0) return;
    const r = p(this, W).getPaused(), o = p(this, W).isCombatRunning();
    if (r || o) {
      p(this, Vn) || p(this, W).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), L(this, Vn, !0), L(this, pt, 0);
      return;
    }
    L(this, Vn, !1), p(this, W).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (L(this, pt, p(this, pt) + n), !p(this, Hi) && L(this, Hi, M(this, ds, kh).call(this)));
  }
};
Bt = new WeakMap(), jn = new WeakMap(), pt = new WeakMap(), Hi = new WeakMap(), Vn = new WeakMap(), W = new WeakMap(), ds = new WeakSet(), kh = /* @__PURE__ */ s(async function() {
  var t, n, i, r;
  for (; p(this, pt) > 0; ) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || p(this, W).getPaused() || !p(this, W).canControlTime() || p(this, W).isCombatRunning()) {
      L(this, pt, 0);
      break;
    }
    const o = p(this, pt);
    L(this, pt, 0);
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
  L(this, Hi, null);
}, "#flushQueue"), s(xd, "RealTimeAdvanceController");
let rc = xd;
function SE() {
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
s(SE, "defaultTimestamp");
var qt, zr, yt, fs, ms, Yr, Kr, tn, Wn, de, ac, gt, hs, gs, ps, ys, bs, vs, Zo, Es, Ts;
const Nd = class Nd {
  constructor() {
    A(this, de);
    A(this, qt, !1);
    A(this, zr, Oo);
    A(this, yt, /* @__PURE__ */ new Map());
    A(this, fs, null);
    A(this, ms, null);
    A(this, Yr, !1);
    A(this, Kr, !1);
    A(this, tn, !1);
    A(this, Wn, null);
    A(this, hs, /* @__PURE__ */ s((t, n = {}) => {
      _("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), M(this, de, gt).call(this, { pausedOverride: t });
    }, "#handlePause"));
    A(this, gs, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, yt).set(t.id, Math.max(t.round ?? 0, 1)), _("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, de, gt).call(this));
    }, "#handleCombatStart"));
    A(this, ps, /* @__PURE__ */ s((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = vE({
        combat: t,
        round: n,
        processedRounds: p(this, yt),
        secondsPerRound: p(this, zr)
      });
      _("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: p(this, qt),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && p(this, qt) && p(this, tn) && !(game != null && game.paused) && Bo() && ic(t) && o > 0 && (_("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), p(this, Wn).queue(o)), p(this, yt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    A(this, ys, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, yt).delete(t.id), _("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, de, gt).call(this));
    }, "#handleCombatEnd"));
    A(this, bs, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, yt).delete(t.id), _("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, de, gt).call(this));
    }, "#handleCombatDelete"));
    A(this, vs, /* @__PURE__ */ s((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, yt).set(t.id, i), _("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && M(this, de, gt).call(this);
      }
    }, "#handleCombatUpdate"));
    A(this, Es, /* @__PURE__ */ s((t) => {
      M(this, de, Zo).call(this, t == null ? void 0 : t.scene), M(this, de, gt).call(this);
    }, "#handleCanvasReady"));
    A(this, Ts, /* @__PURE__ */ s((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = Ih();
      if (!n || n.id !== t.id) return;
      M(this, de, Zo).call(this, t) && M(this, de, gt).call(this);
    }, "#handleSceneUpdate"));
    L(this, Wn, new rc({
      isEnabled: /* @__PURE__ */ s(() => p(this, qt), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ s(() => p(this, tn), "isSceneAllowed"),
      canControlTime: Bo,
      isCombatRunning: nf
    }));
  }
  registerHooks() {
    p(this, Yr) || (L(this, Yr, !0), Hooks.on("pauseGame", p(this, hs)), Hooks.on("combatStart", p(this, gs)), Hooks.on("combatRound", p(this, ps)), Hooks.on("combatEnd", p(this, ys)), Hooks.on("deleteCombat", p(this, bs)), Hooks.on("updateCombat", p(this, vs)), Hooks.on("canvasReady", p(this, Es)), Hooks.on("updateScene", p(this, Ts)));
  }
  initialize() {
    p(this, Kr) || (L(this, Kr, !0), L(this, fs, hh((t) => {
      const n = !!t, i = n !== p(this, qt);
      L(this, qt, n), _("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, de, ac).call(this), M(this, de, gt).call(this);
    })), L(this, ms, Av((t) => {
      L(this, zr, t), _("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, de, ac).call(this), M(this, de, Zo).call(this), M(this, de, gt).call(this));
  }
};
qt = new WeakMap(), zr = new WeakMap(), yt = new WeakMap(), fs = new WeakMap(), ms = new WeakMap(), Yr = new WeakMap(), Kr = new WeakMap(), tn = new WeakMap(), Wn = new WeakMap(), de = new WeakSet(), ac = /* @__PURE__ */ s(function() {
  bE(p(this, yt));
}, "#hydrateRoundTracking"), gt = /* @__PURE__ */ s(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, qt), r = p(this, tn), o = i && r, a = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: Bo(),
    combatRunning: nf(),
    overrideApplied: typeof t == "boolean"
  };
  if (_("GameTimeAutomation | Sync running state", a), !o || !Bo()) {
    p(this, Wn).stop();
    return;
  }
  p(this, Wn).start();
}, "#syncRunningState"), hs = new WeakMap(), gs = new WeakMap(), ps = new WeakMap(), ys = new WeakMap(), bs = new WeakMap(), vs = new WeakMap(), Zo = /* @__PURE__ */ s(function(t) {
  const { scene: n, allows: i } = TE(t), r = p(this, tn);
  return L(this, tn, i), r !== i ? (_("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), Es = new WeakMap(), Ts = new WeakMap(), s(Nd, "GameTimeAutomation");
let oc = Nd;
function CE({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ s(() => "", "buildActionSection"),
  getTimeValues: i = yh,
  getPeriods: r = Nv,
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
    actions: wE(t, l),
    actionSections: LE(t, a, l, n),
    allowReplayOnRewind: !!a.allowReplayOnRewind,
    labels: IE(o)
  };
}
s(CE, "buildTriggerFormContext");
function wE(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
s(wE, "buildActionOptions");
function LE(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, a = i(o);
    return a ? {
      id: r.id,
      visible: r.id === n,
      content: a
    } : null;
  }).filter(Boolean);
}
s(LE, "buildActionSections");
function IE(e) {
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
s(IE, "buildTriggerFormLabels");
async function kE({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = mr,
  setTriggers: a = Ch,
  generateId: l = Sv,
  applyActionData: c = /* @__PURE__ */ s(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = w,
  logger: f = console,
  debug: h = _
} = {}) {
  var E;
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
    throw f.error(`${N} | Failed to save time trigger`, b), (E = u == null ? void 0 : u.error) == null || E.call(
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
      f.error(`${N} | Trigger onSave callback failed`, b), h("Trigger onSave callback failed", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        message: (b == null ? void 0 : b.message) ?? String(b)
      });
    }
  return {
    trigger: g,
    triggers: y
  };
}
s(kE, "persistTriggerFormData");
function OE({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = yh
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
    period: AE(h, n, r)
  };
}
s(OE, "resolveRestoredTimeInputs");
function AE(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
s(AE, "resolvePeriodValue");
function ME(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = _E(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: PE(t)
  };
}
s(ME, "captureTriggerFormState");
function xE(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  FE(e, i), $E(e, r, { syncTimeInputValue: n });
}
s(xE, "restoreTriggerFormState");
function NE(e, { debug: t = /* @__PURE__ */ s(() => {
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
    const { canonical: m, error: g } = Dv(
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
    a.setCustomValidity(y), d.forEach((E) => {
      E.setCustomValidity(y);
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
s(NE, "setupTriggerTimeInput");
function _E(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || DE(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
s(_E, "captureControlState");
function DE(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
s(DE, "isTimeControl");
function PE(e) {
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
s(PE, "captureTimeState");
function FE(e, t) {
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
s(FE, "restoreFieldValues");
function $E(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), a = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = OE({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), a instanceof HTMLInputElement && (a.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
s($E, "restoreTimeInputs");
function RE({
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
    }), rf(l.value, c));
  }), rf(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((a) => {
    a.addEventListener("click", (l) => {
      HE(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
s(RE, "bindTriggerActionControls");
function rf(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
s(rf, "updateTriggerActionSections");
function HE(e, {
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
s(HE, "onTriggerFilePickerClick");
const BE = P("time-triggers.trigger-form");
var Jm, nn, Ut, Gn, jt, Ss, Mt, Oh, Ah, Cs, Mh, xh;
const Pt = class Pt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: a, ...l } = n ?? {};
    super(l);
    A(this, Mt);
    A(this, nn, null);
    A(this, Ut, null);
    A(this, Gn, null);
    A(this, jt, null);
    A(this, Ss, /* @__PURE__ */ s(() => {
      (this.rendered ?? this.isRendered ?? !1) && (L(this, jt, ME(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    A(this, Cs, /* @__PURE__ */ s(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (_("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Mt, Mh).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof a == "function" ? a : null, L(this, Gn, Lu(p(this, Ss)));
  }
  async _prepareContext() {
    var n, i;
    dr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return CE({
        trigger: this.trigger,
        actions: Zv(),
        buildActionSection: tE
      });
    } finally {
      fr();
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
    a && (M(this, Mt, Ah).call(this, a), M(this, Mt, Oh).call(this, a), a.addEventListener("submit", p(this, Cs)), RE({
      form: a,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: _
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, nn)) == null || i.call(this), L(this, nn, null), L(this, Ut, null), L(this, jt, null), typeof p(this, Gn) == "function")
      try {
        p(this, Gn).call(this);
      } catch (r) {
        BE.error("Failed to dispose trigger form time format subscription.", r);
      }
    return L(this, Gn, null), super.close(n);
  }
};
nn = new WeakMap(), Ut = new WeakMap(), Gn = new WeakMap(), jt = new WeakMap(), Ss = new WeakMap(), Mt = new WeakSet(), Oh = /* @__PURE__ */ s(function(n) {
  if (!p(this, jt)) return;
  if (!(n instanceof HTMLFormElement)) {
    L(this, jt, null);
    return;
  }
  const i = p(this, jt);
  L(this, jt, null), xE(n, i, {
    syncTimeInputValue: p(this, Ut)
  });
}, "#restorePendingFormState"), Ah = /* @__PURE__ */ s(function(n) {
  var r, o, a;
  (r = p(this, nn)) == null || r.call(this), L(this, nn, null), L(this, Ut, null);
  const i = NE(n, {
    debug: _,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((a = this.trigger) == null ? void 0 : a.id) ?? null
  });
  L(this, nn, i.cleanup), L(this, Ut, i.sync);
}, "#setupTimeInput"), Cs = new WeakMap(), Mh = /* @__PURE__ */ s(async function(n) {
  var o, a, l, c, u;
  if (typeof p(this, Ut) == "function" && p(this, Ut).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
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
  }), await M(this, Mt, xh).call(this, r), await this.close();
}, "#handleSubmit"), xh = /* @__PURE__ */ s(async function(n) {
  await kE({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: nE
  });
}, "#persistTrigger"), s(Pt, "TriggerFormApplication"), U(Pt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Pt, Pt, "DEFAULT_OPTIONS"),
  {
    id: `${N}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Jm = te(Pt, Pt, "DEFAULT_OPTIONS")) == null ? void 0 : Jm.classes) ?? [], "standard-form", "themed"])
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
    template: `modules/${N}/templates/time-trigger-form.html`
  }
});
let sc = Pt;
function qE({
  scene: e,
  triggers: t = [],
  formatTime: n = ph,
  getActionLabel: i = /* @__PURE__ */ s((a) => a, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ s(() => [], "buildActionSummaryParts"),
  localizeFn: o = w
} = {}) {
  var m, g, y;
  const a = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((E, b) => {
    const S = (E.time ? n(E.time) : "") || E.time || "" || f, k = i(E.action), C = [
      `${u} ${S}`,
      `${d} ${k}`,
      ...r(E)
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
      active: `flags.${N}.${pa}`,
      hideWindow: `flags.${N}.${Wl}`,
      showPlayerWindow: `flags.${N}.${Gl}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, N, pa)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, N, Wl)),
      showPlayerWindow: !!((y = e == null ? void 0 : e.getFlag) != null && y.call(e, N, Gl))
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
s(qE, "buildTimeTriggerSceneTabContext");
async function UE({
  scene: e,
  index: t,
  getTriggers: n = mr,
  setTriggers: i = Ch,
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
    return a.error(`${N} | Failed to delete time trigger`, h), (f = r == null ? void 0 : r.error) == null || f.call(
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
s(UE, "deleteSceneTimeTrigger");
async function jE({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = mr,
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
    return l.error(`${N} | Failed to execute time trigger manually`, y), (g = o == null ? void 0 : o.error) == null || g.call(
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
s(jE, "fireSceneTimeTrigger");
function ge(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
s(ge, "asHTMLElement");
function Bs(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
s(Bs, "isAppV2");
function Mu(e, t, n, i = {}) {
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
      VE(e, t);
    }
  }
}
s(Mu, "setActiveTab");
function VE(e, t) {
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
s(VE, "_manualTabActivation");
function ea(e) {
  var t, n;
  return typeof e != "string" ? "" : typeof ((t = foundry == null ? void 0 : foundry.utils) == null ? void 0 : t.escapeHTML) == "function" ? foundry.utils.escapeHTML(e) : typeof ((n = Handlebars == null ? void 0 : Handlebars.Utils) == null ? void 0 : n.escapeExpression) == "function" ? Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
s(ea, "escapeHTML");
function lc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
s(lc, "sharedPathDepth");
function Nh(e) {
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
s(Nh, "readFormData");
const of = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function WE({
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
  const a = o[of] ?? /* @__PURE__ */ new Set();
  if (a.has(e)) return;
  a.add(e), o[of] = a;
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
s(WE, "patchV13SceneConfigTabs");
function _h(e, t, { tabIcon: n, v2: i }) {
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
s(_h, "setSceneConfigButtonContent");
function Dh(e, t, n) {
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
s(Dh, "invokeSceneConfigTabCleanup");
function Ph({ tab: e, tabButton: t }) {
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
s(Ph, "createSceneConfigTabVisibilityController");
function Fh({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: a
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  Dh(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: a.ensureTabVisible,
    scheduleEnsureTabVisible: a.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && GE(e, r, f), c == null || c(d);
}
s(Fh, "renderSceneConfigTabContent");
function GE(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
s(GE, "registerSceneConfigTabCleanup");
function $h(e) {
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
s($h, "findFooterElement");
function zE(e, t) {
  var l, c, u, d, f, h, m, g, y, E, b, T, v, S, k;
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
  ].find((C) => C instanceof HTMLElement), a = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((E = (y = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : y.dataset) == null ? void 0 : E.group) ?? ((v = (T = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : T.dataset) == null ? void 0 : v.group) ?? ((k = (S = e._tabs) == null ? void 0 : S[0]) == null ? void 0 : k._group) ?? null;
  return { nav: i, body: o, groupName: a };
}
s(zE, "resolveSceneConfigV1Mount");
function YE({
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
  return _h(d, a, {
    tabIcon: r,
    v2: u
  }), d;
}
s(YE, "ensureSceneConfigV1Button");
function KE({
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
    const u = $h(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), a("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
s(KE, "ensureSceneConfigV1Panel");
function JE({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
s(JE, "syncSceneConfigV1InitialState");
function XE({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, Mu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const a = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(a) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(a, "true"));
}
s(XE, "bindSceneConfigV1TabActivation");
function QE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Bs(e) ? ZE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : Rh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
s(QE, "renderSceneConfigTab");
function Rh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  var k;
  const {
    tabId: o,
    tabIcon: a,
    renderLabel: l,
    renderContent: c,
    onButtonCreate: u,
    onTabCreate: d,
    onAfterRender: f,
    log: h
  } = r, m = zE(e, t), { nav: g, body: y, groupName: E } = m;
  if (!g || !y) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!y
    });
    return;
  }
  const b = YE({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: a,
    groupName: E,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Bs(e)
  }), { tab: T, isNewTab: v } = KE({
    app: e,
    body: y,
    scene: n,
    tabId: o,
    groupName: E,
    onTabCreate: d,
    log: h
  });
  JE({ app: e, nav: g, body: y, tabId: o, tabButton: b, tab: T });
  const S = Ph({ tab: T, tabButton: b });
  XE({ app: e, nav: g, tabId: o, tabButton: b, groupName: E, visibility: S }), Fh({
    app: e,
    scene: n,
    tab: T,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: S
  }), v && ((k = e.setPosition) == null || k.call(e, { height: "auto" }));
}
s(Rh, "renderSceneConfigTabV1");
function ZE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: a, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), Rh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  _h(d, a({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = Ph({ tab: u, tabButton: d });
  Fh({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
s(ZE, "renderSceneConfigTabV2");
function xu(e = {}) {
  const t = eT(e), {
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
  function h(E, b) {
    var v, S;
    const T = a(E);
    if (!l(E, T)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((v = E == null ? void 0 : E.constructor) == null ? void 0 : v.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (T == null ? void 0 : T.id) ?? null,
      constructor: ((S = E == null ? void 0 : E.constructor) == null ? void 0 : S.name) ?? null
    });
    try {
      const k = ge(b) ?? ge(E.element);
      if (!k) {
        u("Missing root element", { tabId: n });
        return;
      }
      QE({ app: E, root: k, scene: T, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  s(h, "handleRender");
  function m(E) {
    Dh(E, c, u);
  }
  s(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      WE({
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
s(xu, "createSceneConfigTabFactory");
function eT(e = {}) {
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
    ...tT({ logger: d, debugNamespace: a })
  };
}
s(eT, "normalizeSceneConfigTabOptions");
function tT({ logger: e, debugNamespace: t }) {
  const n = P(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
s(tT, "normalizeSceneConfigLogger");
const nT = yi(sc), iT = `modules/${N}/templates/time-trigger-scene-tab.html`, va = P("time-triggers.scene-config-tab"), rT = xu({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: ke,
  isApplicable: lT,
  renderContent: /* @__PURE__ */ s(({ app: e, scene: t, tab: n }) => aT(e, n, t), "renderContent"),
  logger: {
    log: _,
    group: dr,
    groupEnd: fr
  }
});
function oT() {
  return _("Registering SceneConfig render hook"), rT.register();
}
s(oT, "registerSceneConfigHook");
function aT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  Ea(e, t, i);
  const r = Lu(() => {
    Ea(e, t, i);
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
s(aT, "renderTimeTriggerTab");
async function Ea(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  dr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = w(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, _("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const a = mr(i);
    _("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: a.length
    });
    const l = w(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = qE({
      scene: i,
      triggers: a,
      formatTime: ph,
      getActionLabel: Qv,
      buildActionSummaryParts: eE
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      va.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(iT, c);
    } catch (f) {
      va.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, sT(e, t, i);
  } finally {
    fr();
  }
}
s(Ea, "renderTimeTriggersTabContent");
function sT(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    _("Add trigger button clicked", { sceneId: i.id }), af(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const a = Number(o.dataset.index);
      if (!Number.isInteger(a)) return;
      const c = mr(i)[a];
      c && (_("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: a }), af(e, { trigger: c, triggerIndex: a, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const a = Number(o.dataset.index);
      (await UE({ scene: i, index: a })).changed && await Ea(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const a = Number(o.dataset.index);
      await jE({
        scene: i,
        index: a,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: Sh
      });
    });
  });
}
s(sT, "bindTimeTriggerTabEvents");
function af(e, t = {}) {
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
  }), nT({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ s(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && Ea(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
s(af, "openTriggerForm");
function lT(e, t) {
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
s(lT, "isRecognizedSceneConfig");
const qo = new nc(), sf = new oc(), cT = me("time-triggers", {
  logger: { debug: _ }
});
function uT() {
  return cT.run(() => {
    _("Registering time trigger hooks"), Hooks.once("init", () => {
      wv(), Mv(), _("Time trigger settings registered during init");
    }), oT(), _("Scene config hook registered"), sf.registerHooks(), _("Time automation hooks registered"), Hooks.once("ready", () => {
      xv(), _("Ready hook fired"), qo.onReady(), sf.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      _("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), qo.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      _("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), qo.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      _("updateWorldTime hook received", { worldTime: e, diff: t }), qo.onUpdateWorldTime(e, t);
    });
  });
}
s(uT, "registerTimeTriggerHooks");
uT();
const ze = N, Hh = "criteria", Ta = "state", dT = "criteriaVersion", fT = 1, Bh = "enableCriteriaSurfaces";
let lf = !1;
const qh = P("scene-criteria.settings");
function mT() {
  var e;
  if (!lf) {
    if (lf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      qh.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(ze, Bh, {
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
        hT();
      }, "onChange")
    });
  }
}
s(mT, "registerSceneCriteriaSettings");
function No() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(ze, Bh);
  } catch (t) {
    qh.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
s(No, "getCriteriaSurfacesEnabled");
function hT() {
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
s(hT, "promptReloadForCriteriaSurfaces");
const Sa = "Standard", gT = P("scene-criteria.storage");
function Oe(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ze, Hh);
  return t ? Uh(t) : [];
}
s(Oe, "getSceneCriteria");
async function qs(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = Uh(t), r = Us(
    Pe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, ze, Ta)) ?? {}),
    i
  );
  await e.update({
    [`flags.${ze}.${Hh}`]: i,
    [`flags.${ze}.${dT}`]: fT,
    [`flags.${ze}.${Ta}`]: r
  }, n);
}
s(qs, "setSceneCriteria");
function _o(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Oe(e), i = Pe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, ze, Ta)) ?? {});
  return Us(i, n);
}
s(_o, "getSceneCriteriaState");
async function pT(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Oe(e), r = Us(t, i);
  await e.setFlag(ze, Ta, r);
}
s(pT, "setSceneCriteriaState");
function Nu(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = Vh(cc(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Wh(),
    key: n,
    label: t,
    values: [Sa],
    default: Sa,
    order: 0
  };
}
s(Nu, "createSceneCriterion");
function Uh(e) {
  const t = Array.isArray(e) ? Pe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const a = _u(r, o, i);
    a && (n.push(a), i.add(a.key));
  }), n;
}
s(Uh, "sanitizeCriteria$1");
function _u(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Wh(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), a = typeof e.key == "string" && e.key.trim() ? cc(e.key) : cc(o || `criterion-${Number(t) + 1}`), l = Vh(a, n), c = yT(e.values);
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
s(_u, "sanitizeCriterion");
function Us(e, t = []) {
  const n = e && typeof e == "object" ? Pe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], a = typeof o == "string" ? o.trim() : "";
    a && r.values.includes(a) ? i[r.key] = a : i[r.key] = r.default;
  }
  return i;
}
s(Us, "sanitizeSceneCriteriaState");
function jh(e) {
  return Oe(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
s(jh, "getSceneCriteriaCategories");
function yT(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(Sa), n;
}
s(yT, "sanitizeCriterionValues");
function cc(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(cc, "slugifyCriterionKey$1");
function Vh(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
s(Vh, "ensureUniqueCriterionKey");
function Wh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
s(Wh, "generateCriterionId");
function Gh(e) {
  var t, n;
  gT.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    w(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
s(Gh, "notifyPersistError");
function bT(e) {
  const t = _u(e, 0, /* @__PURE__ */ new Set()) ?? Nu(w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
s(bT, "createCategoryEditorState");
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
    labels: ST(t),
    keyIsCustom: n
  };
}
s(vT, "buildCategoryEditorContext");
function ET(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = zh(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return _u(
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
s(ET, "readCategoryEditorStateFromForm");
function zh(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
s(zh, "readCriterionValuesFromForm");
function wr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(wr, "slugifyCriterionKey");
function TT(e) {
  return (e == null ? void 0 : e.key) !== wr(e == null ? void 0 : e.label);
}
s(TT, "isCustomCriterionKey");
function ST(e) {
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
s(ST, "buildCategoryEditorLabels");
function CT(e, {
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
s(CT, "bindCategoryEditorForm");
function wT(e, { onRemoveValue: t, onValuesChanged: n }) {
  var l, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (l = i.querySelector(".scene-criterion-editor__empty")) == null || l.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = Ot(w("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), a = Ot(w("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${a}" title="${a}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), Ca(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
s(wT, "appendCriterionValueRow");
function LT(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = w(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
s(LT, "ensureCriterionValueEmptyState");
function uc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
s(uc, "syncAutoKeyButton");
function Ca(e) {
  var a, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (a = t.value) == null ? void 0 : a.trim) == null ? void 0 : l.call(a)) ?? "", i = zh(e), r = t.dataset.emptyLabel || w("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
var Xm, Se, et, lr, Yh, ws, Ls, Is, ks, Os, Jr, As, Xr, Kh;
const Ft = class Ft extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: a, ...l } = n ?? {};
    super(l);
    A(this, lr);
    A(this, Se, null);
    A(this, et, !1);
    A(this, ws, /* @__PURE__ */ s(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ET(i, p(this, Se));
      r && (L(this, Se, r), await M(this, lr, Kh).call(this), this.close());
    }, "#onSubmit"));
    A(this, Ls, /* @__PURE__ */ s((n) => {
      var a;
      if (p(this, et)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = wr(i.value));
    }, "#onLabelInput"));
    A(this, Is, /* @__PURE__ */ s((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), a = wr(o instanceof HTMLInputElement ? o.value : ""), l = wr(i.value);
      L(this, et, l !== a), i.value = l, uc(r, p(this, et));
    }, "#onKeyInput"));
    A(this, ks, /* @__PURE__ */ s((n) => {
      var a, l;
      n.preventDefault();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = wr(r instanceof HTMLInputElement ? r.value : ""), L(this, et, !1), uc(i, p(this, et)));
    }, "#onResetAutoKey"));
    A(this, Os, /* @__PURE__ */ s((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && wT(i, {
        onRemoveValue: p(this, Jr),
        onValuesChanged: p(this, Xr)
      });
    }, "#onAddValue"));
    A(this, Jr, /* @__PURE__ */ s((n) => {
      var r, o, a, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (LT(i), Ca(i));
    }, "#onRemoveValue"));
    A(this, As, /* @__PURE__ */ s((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    A(this, Xr, /* @__PURE__ */ s((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && Ca(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof a == "function" ? a : null, this.isNew = !!o, L(this, Se, M(this, lr, Yh).call(this)), L(this, et, TT(p(this, Se)));
  }
  async _prepareContext() {
    return vT({
      state: p(this, Se),
      isNew: this.isNew,
      keyIsCustom: p(this, et)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && CT(r, {
      keyIsCustom: p(this, et),
      onSubmit: p(this, ws),
      onAddValue: p(this, Os),
      onLabelInput: p(this, Ls),
      onKeyInput: p(this, Is),
      onResetAutoKey: p(this, ks),
      onRemoveValue: p(this, Jr),
      onValuesChanged: p(this, Xr),
      onCancel: p(this, As)
    });
  }
};
Se = new WeakMap(), et = new WeakMap(), lr = new WeakSet(), Yh = /* @__PURE__ */ s(function() {
  return bT(this.criterion);
}, "#initializeState"), ws = new WeakMap(), Ls = new WeakMap(), Is = new WeakMap(), ks = new WeakMap(), Os = new WeakMap(), Jr = new WeakMap(), As = new WeakMap(), Xr = new WeakMap(), Kh = /* @__PURE__ */ s(async function() {
  if (!this.scene) return;
  const n = Oe(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Se).id);
  i < 0 ? (p(this, Se).order = n.length, n.push(p(this, Se))) : (p(this, Se).order = n[i].order, n.splice(i, 1, p(this, Se)));
  try {
    await qs(this.scene, n), this.onSave && await this.onSave(p(this, Se));
  } catch (r) {
    Gh(r);
  }
}, "#persist"), s(Ft, "CategoryEditorApplication"), U(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${ze}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Xm = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : Xm.classes) ?? [], "standard-form", "themed"])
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
    template: `modules/${ze}/templates/scene-criteria-editor.html`
  }
});
let dc = Ft;
const IT = `modules/${ze}/templates/scene-criteria-tab.html`, Ii = P("scene-criteria.config-tab"), fc = {
  log: Ii.debug.bind(Ii),
  group: Ii.debug.bind(Ii),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, kT = yi(dc), OT = xu({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => No(), "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => MT(e, t, n), "renderContent"),
  logger: fc
});
function AT() {
  return OT.register();
}
s(AT, "registerSceneCriteriaConfigHook");
function MT(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  Ei(e, t, i);
}
s(MT, "renderCriteriaTab");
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
    const a = Oe(i).sort((d, f) => d.order - f.order), l = _o(i, a), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(IT, {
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
          valueCountLabel: NT(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < a.length - 1
        };
      }),
      hasCriteria: a.length > 0
    });
    t.innerHTML = u, xT(e, t, i);
  } catch (a) {
    Ii.error("Failed to render criteria tab.", a, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    fc.groupEnd();
  }
}
s(Ei, "renderCriteriaTabContent");
function xT(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    cf(e, {
      scene: i,
      criterion: Nu(
        w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ s(() => Ei(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", () => {
      const l = Oe(i).find((c) => c.id === a);
      l && cf(e, {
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
s(xT, "bindCriteriaTabEvents");
async function yl(e, t) {
  const n = Oe(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await qs(e, n, { render: !1 }), !0;
  } catch (r) {
    return Gh(r), !1;
  }
}
s(yl, "mutateCriteria");
function cf(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i))
    return;
  kT({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
s(cf, "openCriterionEditor");
function bl(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
s(bl, "reindexCriteriaOrder");
function NT(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      Ii.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
s(NT, "formatValueCount");
let uf = !1;
const _T = P("scene-criteria"), DT = me("scene-criteria", { logger: _T });
function PT() {
  return DT.run(() => {
    Hooks.once("init", () => {
      mT();
    }), Hooks.once("ready", () => {
      No() && (uf || (AT(), uf = !0));
    });
  });
}
s(PT, "registerSceneCriteriaHooks");
PT();
const X = N, Jh = "criteriaEngineVersion", si = "fileIndex", li = "tileCriteria", Du = {
  LEGACY: 1,
  CRITERIA: 2
}, Xh = Du.CRITERIA;
function Qh(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, Jh)) ?? Du.LEGACY;
}
s(Qh, "getSceneEngineVersion");
function FT(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const a = df(e, o, n);
  if (a >= 0) return a;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = df(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
s(FT, "findBestMatch");
function df(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
s(df, "findExactMatch");
function $T(e, t) {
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
s($T, "findFileIndex");
function ta(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(ta, "isPlainObject$2");
function ff(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
s(ff, "deepClone");
function RT(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!ta(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
s(RT, "deletePath");
function Zh(e, t) {
  const n = ff(e ?? {});
  if (!ta(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      RT(n, i.slice(2));
      continue;
    }
    ta(r) && ta(n[i]) ? n[i] = Zh(n[i], r) : n[i] = ff(r);
  }
  return n;
}
s(Zh, "fallbackMerge");
function HT(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : Zh(e, t);
}
s(HT, "defaultMerge");
function BT(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
s(BT, "criteriaMatch");
function eg(e, t, n, i) {
  const r = i ?? HT;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const a = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (BT(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      a.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  a.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of a)
    l.delta && (o = r(o, l.delta));
  return o;
}
s(eg, "resolveRules");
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
function qT(e = null) {
  if (!js(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
s(qT, "requireCriteriaAccess");
const mf = 200;
function tg(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
s(tg, "getCollectionSize");
function ct() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
s(ct, "nowMs");
function ng(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
s(ng, "uniqueStringKeys");
function UT(e, t = mf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : mf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
s(UT, "chunkArray");
function ki(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
s(ki, "isPlainObject$1");
function mc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!mc(e[n], t[n])) return !1;
    return !0;
  }
  if (ki(e) || ki(t)) {
    if (!ki(e) || !ki(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!mc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
s(mc, "areValuesEqual");
function tr(e) {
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
s(tr, "normalizeFilePath");
function ig(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
s(ig, "getFilePath");
function Pu(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = tr(ig(n)), o = r || `__index:${i}`, a = t.get(o) ?? 0;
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
s(Pu, "buildTileFileEntries");
function wn(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = Pu(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
s(wn, "createTileTargetFromIndex");
function Vs(e) {
  if (!e || typeof e != "object") return null;
  const t = tr(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
s(Vs, "normalizeTileTarget");
function Nr(e, t) {
  const n = Vs(e);
  if (!n) return -1;
  const i = Pu(t);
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
s(Nr, "resolveTileTargetIndex");
function Ln(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
s(Ln, "sanitizeCriteria");
function jT(e) {
  return Object.entries(Ln(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
s(jT, "serializeCriteria");
function VT(e) {
  return Object.keys(Ln(e)).length;
}
s(VT, "getCriteriaSpecificity");
function WT(e, t) {
  const n = Ln(e), i = Ln(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
s(WT, "areCriteriaCompatible");
function GT(e, t) {
  const n = Nr(e, t);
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
s(GT, "getTargetIdentity");
function rg(e, t = {}) {
  var l;
  const n = Array.isArray(t.files) ? t.files : [], i = mi(e, { files: n });
  if (!((l = i == null ? void 0 : i.variants) != null && l.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: Ln(c.criteria),
    specificity: VT(c.criteria),
    criteriaSignature: jT(c.criteria),
    targetIdentity: GT(c.target, n)
  })), o = [], a = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !WT(u.criteria, f.criteria)) continue;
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
s(rg, "detectTileCriteriaConflicts");
function zT(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Vs(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = wn(t, i));
  }
  return n ? {
    criteria: Ln(e.criteria),
    target: n
  } : null;
}
s(zT, "normalizeTileVariant");
function og(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: Ln(c),
    target: wn(n, u)
  })).filter((c) => c.target);
  if (!i.length) return null;
  const r = i.find((c) => Object.keys(c.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let a = null;
  const l = Number(t.defaultFileIndex);
  return Number.isInteger(l) && l >= 0 && (a = wn(n, l)), a || (a = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: a
  };
}
s(og, "buildTileCriteriaFromFileIndex");
function mi(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return og(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => zT(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Vs(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = wn(n, o));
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
s(mi, "normalizeTileCriteria");
let wa = /* @__PURE__ */ new WeakMap();
function YT(e, t) {
  const n = mi(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const a = Ln(o.criteria), l = Nr(o.target, t);
    return !Number.isInteger(l) || l < 0 ? null : {
      criteria: a,
      keys: Object.keys(a),
      targetIndex: l
    };
  }).filter(Boolean), r = Nr(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
s(YT, "compileTileMatcher");
function KT(e, t, n) {
  const i = wa.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = YT(t, n);
  return wa.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
s(KT, "getCompiledTileMatcher");
function JT(e, t) {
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
s(JT, "selectTileFileIndexFromCompiled");
function hf(e = null) {
  e ? wa.delete(e) : wa = /* @__PURE__ */ new WeakMap();
}
s(hf, "invalidateTileMatcherCache");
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
  s(i, "build");
  function r(l, c) {
    const u = n.get(l);
    if ((u == null ? void 0 : u.collection) === c) return u;
    const d = i(l, c);
    return n.set(l, d), d;
  }
  s(r, "get");
  function o(l, c, u) {
    const d = ng(u), f = r(l, c);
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
s(XT, "createDependencyIndexManager");
async function ag(e, t, n, i) {
  const r = UT(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
s(ag, "updateDocumentsInChunks");
const QT = P("criteria-engine.tiles");
function ZT(e, t, n) {
  const i = e.getFlag(X, li) ?? e.getFlag(X, si);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = eS(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return QT.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const a = tS(e, r, o);
  return a || (n.skipped.unchanged += 1, null);
}
s(ZT, "buildTileCriteriaUpdate");
function eS(e, t, n, i) {
  const r = KT(e, t, n);
  return JT(r, i);
}
s(eS, "resolveMatchedFileIndex");
function tS(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, a = t.some((y, E) => !!(y != null && y.selected) != (E === n)), l = tr(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = ig(t[n]), u = tr(c), d = !!u && u !== l;
  if (!a && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return a && (f["flags.monks-active-tiles.files"] = t.map((y, E) => ({
    ...y,
    selected: E === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
s(tS, "buildTileUpdatePayload");
const nS = 2, iS = 3e3;
function rS(e, t, n) {
  var o, a, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = lS(e, t, u._id), f = ((a = d == null ? void 0 : d.texture) == null ? void 0 : a.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(tr(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
s(rS, "collectTileTextureTransitionSources");
async function oS(e) {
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
  const o = Math.min(nS, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
s(oS, "preloadTexturesThrottled");
function aS(e, t, { log: n = /* @__PURE__ */ s(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = sS(r);
    let a = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), a++;
        } catch {
        }
    a > 0 && n(`Released ${a} unused texture(s) from GPU/CPU memory`);
  }, iS);
}
s(aS, "scheduleTextureCleanup");
function sS(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const a of n) {
    const l = ((i = a.texture) == null ? void 0 : i.src) ?? ((o = (r = a._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(tr(l));
  }
  return t;
}
s(sS, "collectActiveTextureSources");
function lS(e, t, n) {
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
s(lS, "getTileDocumentById");
const cS = P("criteria-engine.tiles"), vl = /* @__PURE__ */ s((e, t = {}) => cS.debug(e, t), "log"), sg = XT({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, li) ?? e.getFlag(X, si);
    if (!t) return null;
    const n = mi(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const a of Object.keys(o.criteria ?? {}))
        a && i.push(a);
    return i;
  }
});
function uS(e = null, t = null) {
  sg.invalidate(e ?? void 0), t ? hf(t) : e || hf(null);
}
s(uS, "invalidateTileCriteriaCaches");
async function lg(e, t, n = {}) {
  var c, u;
  const i = ct(), r = {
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
    return r.durationMs = ct() - i, r;
  const o = t.getEmbeddedCollection("Tile") ?? [];
  r.total = tg(o);
  const a = sg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = a.length, !a.length)
    return r.skipped.unaffected = r.total, r.durationMs = ct() - i, r;
  const l = [];
  for (const d of a) {
    const f = ZT(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && vl("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = rS(t, o, l);
    if (f.length > 1) {
      const h = await oS(f);
      h > 0 && vl("Pre-loaded tile textures.", { preloaded: h, total: f.length });
    }
    r.chunks = await ag(t, "Tile", l, n.chunkSize), r.updated = l.length, d.size > 0 && aS(t, d, { log: vl });
  }
  return r.durationMs = ct() - i, r;
}
s(lg, "updateTiles");
const dS = P("criteria-engine.hooks-registry"), _r = [];
function cg(e) {
  typeof e == "function" && (_r.includes(e) || _r.push(e));
}
s(cg, "registerHiddenLightProvider");
function fS(e) {
  const t = _r.indexOf(e);
  t >= 0 && _r.splice(t, 1);
}
s(fS, "unregisterHiddenLightProvider");
function mS() {
  const e = /* @__PURE__ */ new Set();
  for (const t of _r)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      dS.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
s(mS, "getHiddenLightIds");
const Fu = /* @__PURE__ */ new Map(), Dr = [];
function Lr(e) {
  e != null && e.tag && Fu.set(e.tag, { ...e });
}
s(Lr, "registerTileConvention");
function hS(e) {
  Fu.delete(e);
}
s(hS, "unregisterTileConvention");
function ug() {
  return Fu;
}
s(ug, "getTileConventions");
function gS(e) {
  typeof e == "function" && (Dr.includes(e) || Dr.push(e));
}
s(gS, "registerIndexingHook");
function pS(e) {
  const t = Dr.indexOf(e);
  t >= 0 && Dr.splice(t, 1);
}
s(pS, "unregisterIndexingHook");
function yS() {
  return Dr;
}
s(yS, "getIndexingHooks");
function dg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const a = e == null ? void 0 : e[r];
    if (ki(o) && ki(a)) {
      const l = dg(a, { _id: t._id, ...o });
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
s(dg, "buildChangedPayload");
let La = /* @__PURE__ */ new WeakMap();
function bS(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = La.get(e);
  if (r && n.every((a) => r.collectionsByType.get(a) === t.get(a)))
    return r;
  const o = TS(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return La.set(e, o), o;
}
s(bS, "getPlaceableDependencyIndex");
function vS(e, t, n) {
  if (!t || !e) return [];
  const i = ng(n);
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
s(vS, "getDocsForChangedKeys");
function ES(e = null) {
  e ? La.delete(e) : La = /* @__PURE__ */ new WeakMap();
}
s(ES, "invalidatePlaceableDependencyIndex");
function TS(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        a.add(c.id);
        for (const d of SS(u))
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
s(TS, "buildPlaceableDependencyIndex");
function SS(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
s(SS, "getPresetDependencyKeys");
const na = N, ia = "lightCriteria";
function hr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = gf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = pf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = gf(n), o = pf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
s(hr, "sanitizeCriteriaCategories");
function bi(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
s(bi, "computeCriteriaMappingKey");
function fg(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = hr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
s(fg, "sanitizeCurrentSelection");
function $u() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s($u, "generateCriteriaMappingId");
function gf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(gf, "normalizeCategoryId");
function pf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(pf, "normalizeCategoryValue");
function mg(e, t, {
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
s(mg, "setCriteriaMappingBase");
function hg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: a = $u,
  emptyCategoriesMessage: l = "Cannot create a mapping without at least one category selection.",
  invalidConfigMessage: c = "Invalid configuration payload.",
  sanitizeFailedMessage: u = "Failed to sanitize criteria mapping entry."
}) {
  const d = hr(t);
  if (!d)
    throw new Error(l);
  const f = r(n);
  if (!f)
    throw new Error(c);
  const h = bi(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((T) => (T == null ? void 0 : T.key) === h), y = g >= 0 ? m[g] : null, E = typeof (y == null ? void 0 : y.id) == "string" && y.id.trim() ? y.id.trim() : a(), b = o({
    id: E,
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
s(hg, "upsertCriteriaMapping");
function gg(e, t, n, i, {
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
  const g = hr(n);
  if (!g)
    throw new Error(c);
  const y = o(i);
  if (!y)
    throw new Error(u);
  const E = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = E.findIndex((x) => (x == null ? void 0 : x.id) === m);
  if (b < 0)
    throw new Error(d);
  const T = bi(g), v = E.findIndex(
    (x, D) => D !== b && (x == null ? void 0 : x.key) === T
  );
  if (v >= 0 && !r)
    throw new Error(f);
  const S = Date.now(), k = E[b], C = a({
    ...k,
    id: m,
    key: T,
    categories: g,
    config: y,
    updatedAt: S
  });
  if (!C)
    throw new Error(h);
  E[b] = C;
  let I = null;
  if (v >= 0) {
    const [x] = E.splice(v, 1);
    I = (x == null ? void 0 : x.id) ?? null;
  }
  let O = (e == null ? void 0 : e.current) ?? null;
  return O && typeof O == "object" && (O.mappingId === m ? O = {
    ...O,
    mappingId: m,
    categories: g,
    updatedAt: S
  } : I && O.mappingId === I && (O = {
    ...O,
    mappingId: m,
    categories: g,
    updatedAt: S
  })), {
    ...e,
    mappings: E,
    current: O
  };
}
s(gg, "retargetCriteriaMapping");
function pg(e, t, {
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
s(pg, "removeCriteriaMapping");
function yg(e, t) {
  return {
    ...e,
    current: fg(t)
  };
}
s(yg, "setCurrentCriteriaSelection");
const Ru = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function ra(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(ra, "isPlainObject");
function bg(e, t) {
  if (!ra(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (ra(r) && ra(o)) {
      const a = bg(o, r);
      Object.keys(a).length > 0 && (n[i] = a);
    } else r !== o && (n[i] = Pe(r));
  }
  return n;
}
s(bg, "computeDelta");
function vg(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Pe(e);
  if (!i || typeof i != "object")
    return Pe(Ru);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], a = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && a.set(h.key, h);
  }
  const l = Array.from(a.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = fg(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = l.find((m) => m.key === bi(u.categories))) == null ? void 0 : d.id) ?? null : null;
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
s(vg, "sanitizeCriteriaMappingState");
function Eg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const a = hr(o == null ? void 0 : o.categories);
    if (!a) continue;
    const l = bg(i, (o == null ? void 0 : o.config) ?? {});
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
s(Eg, "convertCriteriaStateToPresets");
function Tg(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = CS(t), a = n(e), l = /* @__PURE__ */ s((d) => wS(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = a.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: bi(f)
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
s(Tg, "migrateCriteriaCategoriesToKeys");
function CS(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
s(CS, "buildCriteriaCategoryKeyIndex");
function wS(e, { idToKey: t, knownKeys: n }) {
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
s(wS, "remapCriteriaCategoriesToKeys");
const Sg = Ru;
function Cg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, na, ia)) ?? Sg;
  return Ws(t);
}
s(Cg, "getLightCriteriaState");
async function wg(e, t) {
  const n = Ws(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(na, ia) : await e.setFlag(na, ia, null), Sg) : (await e.setFlag(na, ia, n), n);
}
s(wg, "setLightCriteriaState");
async function Do(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Pe(Cg(e)), i = await t(n);
  return wg(e, i);
}
s(Do, "updateLightCriteriaState");
async function yf(e, t) {
  return Do(
    e,
    (n) => mg(n, t, {
      sanitizeConfigPayload: hi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(yf, "storeBaseLighting");
async function bf(e, t, n, { label: i } = {}) {
  return Do(
    e,
    (r) => hg(r, t, n, {
      label: i,
      sanitizeConfigPayload: hi,
      sanitizeMappingEntry: Gs,
      generateMappingId: Lg,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(bf, "upsertLightCriteriaMapping");
async function LS(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Do(
    e,
    (o) => gg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: hi,
      sanitizeMappingEntry: Gs,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(LS, "retargetLightCriteriaMapping");
async function IS(e, t) {
  return Do(e, (n) => pg(n, t));
}
s(IS, "removeLightCriteriaMapping");
async function kS(e, t) {
  return Do(e, (n) => yg(n, t));
}
s(kS, "storeCurrentCriteriaSelection");
function OS(e) {
  return Eg(e, {
    sanitizeState: Ws
  });
}
s(OS, "convertLightCriteriaStateToPresets");
function AS(e, t = []) {
  return Tg(e, t, {
    sanitizeState: Ws,
    sanitizeMappingEntry: Gs
  });
}
s(AS, "migrateLightCriteriaCategoriesToKeys");
function Ws(e) {
  return vg(e, {
    sanitizeConfigPayload: hi,
    sanitizeMappingEntry: Gs
  });
}
s(Ws, "sanitizeLightCriteriaState");
function hi(e) {
  const t = Pe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
s(hi, "sanitizeLightConfigPayload");
function Gs(e) {
  if (!e || typeof e != "object") return null;
  const t = hr(e.categories);
  if (!t) return null;
  const n = hi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Lg(), r = bi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(Gs, "sanitizeCriteriaMappingEntry$1");
function Lg() {
  return $u();
}
s(Lg, "generateLightMappingId");
const oa = N, aa = "wallCriteria", Ig = Ru;
function kg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, oa, aa)) ?? Ig;
  return zs(t);
}
s(kg, "getWallCriteriaState");
async function Og(e, t) {
  const n = zs(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(oa, aa) : await e.setFlag(oa, aa, null), Ig) : (await e.setFlag(oa, aa, n), n);
}
s(Og, "setWallCriteriaState");
async function Po(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Pe(kg(e)), i = await t(n);
  return Og(e, i);
}
s(Po, "updateWallCriteriaState");
async function vf(e, t) {
  return Po(
    e,
    (n) => mg(n, t, {
      sanitizeConfigPayload: gr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(vf, "storeBaseWallState");
async function Ef(e, t, n, { label: i } = {}) {
  return Po(
    e,
    (r) => hg(r, t, n, {
      label: i,
      sanitizeConfigPayload: gr,
      sanitizeMappingEntry: Ys,
      generateMappingId: Ag,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(Ef, "upsertWallCriteriaMapping");
async function MS(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return Po(
    e,
    (o) => gg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: gr,
      sanitizeMappingEntry: Ys,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(MS, "retargetWallCriteriaMapping");
async function xS(e, t) {
  return Po(e, (n) => pg(n, t));
}
s(xS, "removeWallCriteriaMapping");
async function NS(e, t) {
  return Po(e, (n) => yg(n, t));
}
s(NS, "storeCurrentWallCriteriaSelection");
function _S(e) {
  return Eg(e, {
    sanitizeState: zs
  });
}
s(_S, "convertWallCriteriaStateToPresets");
function DS(e, t = []) {
  return Tg(e, t, {
    sanitizeState: zs,
    sanitizeMappingEntry: Ys
  });
}
s(DS, "migrateWallCriteriaCategoriesToKeys");
function zs(e) {
  return vg(e, {
    sanitizeConfigPayload: gr,
    sanitizeMappingEntry: Ys
  });
}
s(zs, "sanitizeWallCriteriaState");
function gr(e) {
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
  return "threshold" in t && !ra(t.threshold) && delete t.threshold, Object.keys(t).length > 0 ? t : null;
}
s(gr, "sanitizeWallConfigPayload");
function Ys(e) {
  if (!e || typeof e != "object") return null;
  const t = hr(e.categories);
  if (!t) return null;
  const n = gr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Ag(), r = bi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(Ys, "sanitizeCriteriaMappingEntry");
function Ag() {
  return $u();
}
s(Ag, "generateWallMappingId");
let Ia = /* @__PURE__ */ new WeakMap();
function Tf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, a = Ia.get(e);
  if (a && a.type === t && a.rawPresets === i && a.rawLightCriteria === r && a.rawWallCriteria === o)
    return a.presets;
  const l = PS(n, t);
  return Ia.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
s(Tf, "getPresetsForDocument");
function Sf(e = null) {
  e ? Ia.delete(e) : Ia = /* @__PURE__ */ new WeakMap();
}
s(Sf, "invalidatePlaceablePresetCache");
function PS(e, t) {
  const n = FS(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? Cf(OS(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? Cf(_S(e.wallCriteria)) : null);
}
s(PS, "resolvePresetsFromFlags");
function FS(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
s(FS, "resolveDirectPresets");
function Cf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
s(Cf, "resolveConvertedPresets");
const El = ["AmbientLight", "Wall", "AmbientSound"], $S = P("criteria-engine.placeables");
function RS(e = null, t = null) {
  ES(e), t ? Sf(t) : e || Sf();
}
s(RS, "invalidatePlaceableCriteriaCaches");
async function Mg(e, t, n = {}) {
  var u, d;
  const i = ct(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    byType: {},
    durationMs: 0
  };
  if (t = t ?? ((u = game.scenes) == null ? void 0 : u.viewed), !t)
    return r.durationMs = ct() - i, r;
  const o = mS(), a = new Map(
    El.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = bS(t, a, {
    placeableTypes: El,
    getPresetsForDocument: Tf
  }), c = [];
  for (const f of El) {
    const h = a.get(f) ?? [], m = {
      total: tg(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, y = vS(h, g, n.changedKeys);
    if (m.scanned = y.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !y.length) continue;
    const E = [];
    for (const b of y) {
      const T = Tf(b, f);
      if (!(T != null && T.base)) continue;
      const v = eg(T.base, T.rules ?? [], e);
      v._id = b._id, f === "AmbientLight" && o.has(b._id) && (v.hidden = !0);
      const S = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, k = dg(S, v);
      k && E.push(k);
    }
    E.length > 0 && c.push({ type: f, updates: E, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await ag(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, $S.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = ct() - i, r;
}
s(Mg, "updatePlaceables");
const Uo = /* @__PURE__ */ new Map(), HS = P("criteria-engine.state");
function BS(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? _o(e) : null;
}
s(BS, "getState");
async function qS(e, t, n = 0) {
  var m;
  const i = ct();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  qT(t);
  const r = Oe(t);
  if (!r.length)
    return HS.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = _o(t, r), a = Us({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (a == null ? void 0 : a[g.key])).map((g) => g.key), c = l.length > 0;
  c && await pT(t, a, r);
  const u = c ? a : o, [d, f] = await Promise.all([
    lg(u, t, { changedKeys: l }),
    Mg(u, t, { changedKeys: l })
  ]), h = ct() - i;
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
s(qS, "applyStateInternal");
async function Hu(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = ct(), r = Uo.get(n) ?? Promise.resolve();
  let o = null;
  const a = r.catch(() => null).then(async () => {
    const u = ct() - i;
    return qS(e, t, u);
  });
  o = a;
  const l = a.finally(() => {
    Uo.get(n) === l && Uo.delete(n);
  });
  return Uo.set(n, l), o;
}
s(Hu, "applyState$1");
function US(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Qh(e) : null;
}
s(US, "getVersion");
async function xg(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, Jh, Number(e));
}
s(xg, "setVersion");
async function jS(e) {
  return xg(Xh, e);
}
s(jS, "markCurrentVersion");
const Rn = "Standard";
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
function VS(e, t, n = Rn, i = null) {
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
s(VS, "buildFileIndex");
function WS() {
  Lr({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), Lr({ tag: "Floor", positionMap: "inherit" }), Lr({ tag: "Roof", positionMap: "inherit" }), Lr({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
s(WS, "registerDefaultConventions");
function Ng(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(Ng, "resolvePositionMap");
function GS(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(GS, "resolvePrimaryPositionMap");
function zS(e) {
  if (!Array.isArray(e)) return ug();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
s(zS, "resolveConventions");
function YS({ conventions: e, tag: t, convention: n, tagCount: i, files: r, callerConventions: o }) {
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
s(YS, "applyNoLightsHeuristic");
const KS = {
  nolights: "No Lights"
};
function JS(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), a = r.includes(Rn) ? Rn : r[0] ?? Rn, l = Nu(n);
    return l.key = n, l.label = KS[n] ?? n.charAt(0).toUpperCase() + n.slice(1), l.values = r.length ? r : [Rn], l.default = l.values.includes(a) ? a : l.values[0], l.order = i, l;
  });
}
s(JS, "buildCriteriaDefinitions");
function XS(e, t) {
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
s(XS, "buildCriterionOrder");
function QS(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
  const o = {};
  for (const a of e)
    o[a] = /* @__PURE__ */ new Set();
  for (const [, a] of t)
    if (a.valueOverrides)
      for (const l of Object.values(a.valueOverrides))
        for (const c of Object.values(l))
          o[c] && o[c].add(Rn);
  for (const [, a] of t) {
    if (a.positionMap === "inherit") continue;
    const l = r(a, n, i);
    for (const c of Object.values(l))
      o[c] || (o[c] = /* @__PURE__ */ new Set(), e.includes(c) || e.push(c));
  }
  return o;
}
s(QS, "seedValuesByKey");
async function _g(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const a = VS(o, t, Rn, r), l = og(a, { files: o });
  return ZS({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, li, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, si)), { files: o.length };
}
s(_g, "indexTile");
function ZS({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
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
s(ZS, "collectTileValues");
const Dg = P("criteria-engine.indexer");
async function eC(e, t = {}) {
  var g, y;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !1, force: i = !1 } = t;
  if (e = e ?? ((g = game.scenes) == null ? void 0 : g.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Qh(e) >= Xh)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = zS(t.conventions), a = { sceneId: e.id }, l = tC({ conventions: o, taggerOpts: a, callerConventions: r }), c = GS(l.convention, l.tagCount), u = XS(c, o), d = QS(u, o, {
    tagCount: l.tagCount,
    primaryMap: c,
    resolvePositionMap: Ng
  }), f = await nC({
    conventions: o,
    taggerOpts: a,
    tagCount: l.tagCount,
    primaryMap: c,
    valuesByKey: d,
    dryRun: n
  });
  await iC({
    scene: e,
    conventions: o,
    valuesByKey: d,
    dryRun: n
  });
  const h = JS(u, d);
  n || (await qs(e, h), await jS(e));
  const m = l.convention.tag.toLowerCase();
  return Dg.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: h.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((y = f[m]) == null ? void 0 : y.files) ?? 0
  }), {
    criteria: h,
    state: oC(h),
    tiles: f,
    overlayMode: aC({ conventions: o, primaryConvention: l.convention, tileSummary: f })
  };
}
s(eC, "indexScene");
function tC({ conventions: e, taggerOpts: t, callerConventions: n }) {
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
      convention: YS({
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
s(tC, "resolvePrimaryConvention");
async function nC({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const a = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = Ng(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await _g(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    a[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return a;
}
s(nC, "indexConventionTiles");
async function iC({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = yS();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], a = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => a.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await rC({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
s(iC, "indexUnmatchedTilesWithHooks");
async function rC({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const a of i)
    try {
      const l = a(e, t, n);
      if (l != null && l.positionMap) {
        await _g(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      Dg.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
s(rC, "indexTileWithHooks");
function oC(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
s(oC, "buildDefaultState");
function aC({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
s(aC, "hasOverlayTiles");
const sC = {
  SCHEMA_VERSION: Du,
  applyState: Hu,
  getState: BS,
  getVersion: US,
  setVersion: xg,
  getCriteria(e) {
    var t;
    return Oe(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return qs(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: lg,
  updatePlaceables: Mg,
  indexScene: eC,
  findBestMatch: FT,
  findFileIndex: $T,
  resolveRules: eg,
  // Convention registration API
  registerTileConvention: Lr,
  unregisterTileConvention: hS,
  getTileConventions: ug,
  // Hidden light provider API
  registerHiddenLightProvider: cg,
  unregisterHiddenLightProvider: fS,
  // Indexing hook API
  registerIndexingHook: gS,
  unregisterIndexingHook: pS
};
function lC(e, {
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
s(lC, "bindCriteriaSwitcherEvents");
function cC({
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
    stateSummary: Pg(t, n)
  };
}
s(cC, "buildCriteriaSwitcherContext");
function Pg(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
s(Pg, "formatCriteriaSwitcherStateSummary");
function uC(e, {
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
s(uC, "updateCriteriaSwitcherStatus");
const dC = P("criteria-engine.switcher");
var Qm, Ce, bt, je, zn, Ne, vt, rn, Ms, ee, Fg, $g, Rg, gc, Hg, pc, Bg, Ir, qg;
const Xe = class Xe extends $e(Fe) {
  constructor(n = {}) {
    var i;
    super(n);
    A(this, ee);
    A(this, Ce, null);
    A(this, bt, []);
    A(this, je, {});
    A(this, zn, !1);
    A(this, Ne, null);
    A(this, vt, null);
    A(this, rn, null);
    A(this, Ms, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    L(this, Ce, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, Fg).call(this);
  }
  get scene() {
    return p(this, Ce);
  }
  async _prepareContext() {
    return cC({
      scene: p(this, Ce),
      criteria: p(this, bt),
      state: p(this, je)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, $g).call(this), M(this, ee, Rg).call(this);
  }
  async _onClose(n) {
    return p(this, Ne) !== null && (clearTimeout(p(this, Ne)), L(this, Ne, null)), p(this, rn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, rn)), L(this, rn, null)), super._onClose(n);
  }
};
Ce = new WeakMap(), bt = new WeakMap(), je = new WeakMap(), zn = new WeakMap(), Ne = new WeakMap(), vt = new WeakMap(), rn = new WeakMap(), Ms = new WeakMap(), ee = new WeakSet(), Fg = /* @__PURE__ */ s(function() {
  if (!p(this, Ce)) {
    L(this, bt, []), L(this, je, {});
    return;
  }
  L(this, bt, Oe(p(this, Ce)).sort((n, i) => n.order - i.order)), L(this, je, _o(p(this, Ce), p(this, bt)));
}, "#hydrateFromScene"), $g = /* @__PURE__ */ s(function() {
  lC(this.element, {
    onCriteriaChange: /* @__PURE__ */ s((n, i) => {
      L(this, je, {
        ...p(this, je),
        [n]: i
      }), M(this, ee, Hg).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ s(() => {
      M(this, ee, Bg).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ s(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), Rg = /* @__PURE__ */ s(function() {
  p(this, rn) === null && L(this, rn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, Ce) || (n == null ? void 0 : n.id) !== p(this, Ce).id || p(this, zn) || (L(this, je, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), gc = /* @__PURE__ */ s(async function(n) {
  var i, r, o;
  if (p(this, Ce)) {
    M(this, ee, Ir).call(this, "applying"), L(this, zn, !0);
    try {
      const a = await Hu(n, p(this, Ce));
      a && L(this, je, a), M(this, ee, Ir).call(this, "ready"), this.render({ force: !0 });
    } catch (a) {
      dC.error("Failed to apply criteria state.", a, {
        sceneId: ((i = p(this, Ce)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        w(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, Ir).call(this, "error", (a == null ? void 0 : a.message) ?? "Unknown error");
    } finally {
      L(this, zn, !1), p(this, vt) && M(this, ee, pc).call(this);
    }
  }
}, "#applyPartialState"), Hg = /* @__PURE__ */ s(function(n) {
  L(this, vt, {
    ...p(this, vt) ?? {},
    ...n ?? {}
  }), p(this, Ne) !== null && clearTimeout(p(this, Ne)), M(this, ee, Ir).call(this, "applying"), L(this, Ne, setTimeout(() => {
    L(this, Ne, null), M(this, ee, pc).call(this);
  }, p(this, Ms)));
}, "#queuePartialState"), pc = /* @__PURE__ */ s(async function() {
  if (p(this, zn) || !p(this, vt)) return;
  const n = p(this, vt);
  L(this, vt, null), await M(this, ee, gc).call(this, n);
}, "#flushPendingState"), Bg = /* @__PURE__ */ s(async function() {
  if (!p(this, bt).length) return;
  const n = p(this, bt).reduce((i, r) => (i[r.key] = r.default, i), {});
  L(this, je, n), p(this, Ne) !== null && (clearTimeout(p(this, Ne)), L(this, Ne, null)), L(this, vt, null), await M(this, ee, gc).call(this, n);
}, "#resetToDefaults"), Ir = /* @__PURE__ */ s(function(n, i = "") {
  uC(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, qg).call(this)
  });
}, "#setStatus"), qg = /* @__PURE__ */ s(function() {
  return Pg(p(this, bt), p(this, je));
}, "#formatStateSummary"), s(Xe, "CriteriaSwitcherApplication"), U(Xe, "APP_ID", `${X}-criteria-switcher`), U(Xe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Xe, Xe, "DEFAULT_OPTIONS"),
  {
    id: Xe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Qm = te(Xe, Xe, "DEFAULT_OPTIONS")) == null ? void 0 : Qm.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
const fC = yi(hc);
let ci = null;
function mC(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
s(mC, "resolveScene$2");
function hC(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
s(hC, "isRendered");
function Js() {
  return hC(ci) ? ci : (ci = null, null);
}
s(Js, "getCriteriaSwitcher");
function Ug(e) {
  var i, r, o, a, l;
  const t = mC(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!js(t))
    return (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, "You do not have permission to manage scene criteria."), null;
  const n = Js();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (ci = fC({ scene: t }), ci.render({ force: !0 }), ci);
}
s(Ug, "openCriteriaSwitcher");
function jg() {
  const e = Js();
  e && (e.close(), ci = null);
}
s(jg, "closeCriteriaSwitcher");
function yc(e) {
  return Js() ? (jg(), null) : Ug(e);
}
s(yc, "toggleCriteriaSwitcher");
function bc(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
s(bc, "elementDepth");
function gC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
s(gC, "getAppTabGroups");
function Vg(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
s(Vg, "getElementTabGroup");
function pC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
s(pC, "countPanelsForGroup");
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
s(yC, "collectParentTabContainers");
function bC(e, t = null) {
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
  const r = gC(t), o = i.map((l) => {
    const c = Vg(l), u = pC(e, c), d = bc(l, e), f = c && r.has(c) ? 100 : 0;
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
s(bC, "findTabNav");
function vC(e, t) {
  var a, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = Vg(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = yC(e, n).sort((u, d) => d.tabCount - u.tabCount || bc(u.element, e) - bc(d.element, e)).map((u) => u.element);
  return [
    (l = (a = t == null ? void 0 : t.parentElement) == null ? void 0 : a.querySelector) == null ? void 0 : l.call(a, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
s(vC, "findTabBody");
function EC(e, t) {
  var n, i, r, o, a, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
s(EC, "getTabGroup");
function TC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
s(TC, "setTabButtonContent");
function SC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
s(SC, "createTabButton");
function CC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = $h(e);
  return e.insertBefore(i, r ?? null), i;
}
s(CC, "createTabPanel");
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
function Bu(e, t, n, i, r) {
  const o = bC(t, e), a = vC(t, o);
  if (!(o instanceof HTMLElement) || !(a instanceof HTMLElement)) return null;
  const l = EC(o, a);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = SC(o, l, n), o.appendChild(c)), TC(c, i, r);
  let u = a.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = CC(a, l, n)), wC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), LC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), IC(e, o), u;
}
s(Bu, "ensureTileConfigTab");
function wC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    Mu(e, n, t), requestAnimationFrame(() => {
      vc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
s(wC, "bindTileConfigTabActivation");
function LC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  vc(e, t, n, i, r), requestAnimationFrame(() => {
    vc(e, t, n, i, r);
  });
}
s(LC, "syncTileConfigTabVisibility");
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
s(IC, "fitNavWidth");
function Wg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(Wg, "getTileFiles$1");
function kC(e = []) {
  return {
    strategy: "select-one",
    defaultTarget: wn(e, 0) ?? { indexHint: 0 },
    variants: [
      {
        criteria: {},
        target: wn(e, 0) ?? { indexHint: 0 }
      }
    ]
  };
}
s(kC, "createDefaultTileCriteria");
function OC(e, t = {}) {
  var a, l;
  const { allowLegacy: n = !0 } = t, i = Wg(e), r = (a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, X, li);
  if (r) return mi(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, si);
  return o ? mi(o, { files: i }) : null;
}
s(OC, "getTileCriteria");
async function Gg(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = Wg(e), o = mi(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, li), await e.unsetFlag(X, si)) : (await e.setFlag(X, li, null), await e.setFlag(X, si, null)), null;
  if (i) {
    const a = rg(o, { files: r });
    if (a.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${a.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, li, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, si), o;
}
s(Gg, "setTileCriteria");
function AC(e) {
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
s(AC, "buildTree");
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
s(MC, "collapseFolderBranch");
function xC(e, t) {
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
s(xC, "getRuleSummariesForFile");
function NC(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
s(NC, "sanitizeRuleCriteria");
function zg(e) {
  const t = wn(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, a] of e.rulesByFile.entries()) {
    const l = wn(e.files, o);
    if (l)
      for (const [c, u] of a.entries()) {
        const d = NC(u.criteria);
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
    normalized: mi(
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
s(zg, "buildTileCriteriaDraft");
function _C(e) {
  var t;
  return ((t = zg(e)) == null ? void 0 : t.normalized) ?? null;
}
s(_C, "exportTileCriteria");
function Yg(e) {
  const t = zg(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = rg(t.normalized, { files: e.files }), i = /* @__PURE__ */ s((l) => {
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
s(Yg, "analyzeRuleConflicts");
const Fo = ["all", "unmapped", "mapped", "conflicts"];
function DC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(DC, "getTileFiles");
function PC(e, t) {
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
s(PC, "getCriteriaDefinitions");
function qu(e) {
  var m, g;
  const t = DC(e), n = Pu(t), i = OC(e, { allowLegacy: !0 }) ?? kC(t), r = PC(e, i), o = new Map(r.map((y) => [y.key, y.label])), a = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), l = Nr(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const E = Nr(y.target, t);
    E < 0 || (d.has(E) || d.set(E, []), d.get(E).push({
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
s(qu, "buildEditorState");
function Xs(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
s(Xs, "getRulesForFile");
const Kg = Symbol.for("eidolon.tileCriteriaUiState"), Jg = P("criteria-engine.tile-editor");
function FC(e) {
  const t = e == null ? void 0 : e[Kg];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: Fo.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
s(FC, "readUiState");
function $C(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), Fo.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
s($C, "applyUiState");
function Xg(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
s(Xg, "preserveUiState");
function RC(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Kg] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: Fo.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
s(RC, "persistTileCriteriaUiState");
function HC({ tile: e, app: t = null, section: n }) {
  const i = qu(e);
  return $C(i, FC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
s(HC, "createTileCriteriaController");
function BC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
s(BC, "selectTileCriteriaFile");
function qC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
s(qC, "setTileCriteriaDefaultFile");
function UC(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
s(UC, "clearTileCriteriaFileRules");
function jC(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((a) => a.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, Xs(n, t).push(r), r;
}
s(jC, "addTileCriteriaRule");
function VC(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const a = typeof i == "string" ? i.trim() : "";
  if (!a) return !1;
  const l = Xs(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[a] = c : delete l.criteria[a], !0;
}
s(VC, "updateTileCriteriaRuleValue");
function WC(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = Xs(i, t), o = r.filter((a) => a.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
s(WC, "removeTileCriteriaRule");
function GC(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !Fo.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
s(GC, "setTileCriteriaFilterMode");
function zC(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
s(zC, "ensureTileCriteriaFilterMode");
function YC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
s(YC, "setTileCriteriaFilterQuery");
async function KC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = Yg(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: w(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = _C(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: w("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Gg(e.tile, o);
    const a = qu(e.tile);
    return Xg(t, a), a.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = a, !0;
  } catch (r) {
    return Jg.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
s(KC, "saveTileCriteriaController");
async function JC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Gg(e.tile, null);
    const r = qu(e.tile);
    return Xg(t, r), r.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return Jg.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
s(JC, "clearTileCriteriaController");
function XC(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const a = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${a}...${l}`;
}
s(XC, "middleEllipsis");
function QC(e) {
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
s(QC, "createRegexFilter");
function Ec(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
s(Ec, "hasRulesForFile");
function Qg(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
s(Qg, "hasConflictForFile");
function ZC(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !Ec(e, t.index);
    case "mapped":
      return Ec(e, t.index);
    case "conflicts":
      return Qg(n, t.index);
    case "all":
    default:
      return !0;
  }
}
s(ZC, "matchesFilterMode");
function ew(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    Ec(e, o.index) ? n += 1 : i += 1, Qg(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
s(ew, "getFilterModeCounts");
function tw(e) {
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
s(tw, "getFilterModeLabel");
function nw(e, t) {
  return Fo.map((n) => {
    const i = n === "all" || t[n] > 0, r = w(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: tw(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
s(nw, "buildFilterModeViewModels");
function iw(e, t) {
  const n = QC(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return ZC(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
s(iw, "buildFilteredFileEntries");
function rw(e, t, n, i) {
  var h, m;
  const r = xC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), a = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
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
    title: XC(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : a ? "warning" : "",
    badges: f
  };
}
s(rw, "buildFileRowViewModel");
function ow(e) {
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
s(ow, "buildConflictSummaryViewModel");
function aw(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
s(aw, "buildStatusViewModel");
const Tc = "__eidolon_any__", sa = /* @__PURE__ */ new WeakMap(), sw = P("criteria-engine.rule-editor");
function lw(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = Tc, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const a = document.createElement("option");
    a.value = o, a.textContent = o, n.appendChild(a);
  }
  return n.value = t ?? Tc, n;
}
s(lw, "createCriterionSelect");
function cw(e, t, n, i, r) {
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
    const h = lw(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === Tc ? null : h.value;
      VC(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), a.appendChild(d);
  }
  o.appendChild(a);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = w("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    WC(i, n, e.id), r();
  }), o.appendChild(l), o;
}
s(cw, "renderRuleEditor");
function Zg(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
s(Zg, "getDialogOwner");
function uw(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(uw, "findDialogRoot$1");
function dw(e, t, { renderEditor: n, onRefresh: i }) {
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
    qC(e, o.index), a();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = w("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    UC(e, o.index), a();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const y = Xs(r, o.index);
  if (y.length)
    for (const b of y)
      g.appendChild(cw(b, r, o.index, e, a));
  else {
    const b = document.createElement("p");
    b.classList.add("notes"), b.textContent = w(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    ), g.appendChild(b);
  }
  l.appendChild(g);
  const E = document.createElement("button");
  return E.type = "button", E.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action"), E.textContent = w("EIDOLON.TileCriteria.AddRule", "Add Rule"), E.disabled = !r.criteriaDefinitions.length, E.addEventListener("click", () => {
    jC(e, o.index), a();
  }), l.appendChild(E), l;
}
s(dw, "buildRuleEditorContent");
function fw(e, t, { renderEditor: n } = {}) {
  var h, m, g, y;
  const i = Zg(e);
  if (!i) return;
  const r = sa.get(i);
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
  sa.set(i, o);
  const a = /* @__PURE__ */ s(() => {
    sa.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ s(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      dw(o.controller, o.fileIndex, {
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
      render: /* @__PURE__ */ s((...E) => {
        var v;
        const b = uw(E), T = (v = b == null ? void 0 : b.querySelector) == null ? void 0 : v.call(b, ".eidolon-tile-criteria-editor-host");
        T instanceof HTMLElement && (o.host = T, l());
      }, "render"),
      close: a,
      rejectClose: !1
    }).catch((E) => {
      sw.warn("Rule editor dialog failed.", { error: E }), a();
    });
    return;
  }
  a();
}
s(fw, "openTileCriteriaRuleEditorDialog");
function wf(e) {
  var i;
  const t = Zg(e);
  if (!t) return;
  const n = sa.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
s(wf, "refreshOpenTileCriteriaRuleEditor");
function ep(e, t, n, i, r, o) {
  const a = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of a) {
    const u = MC(c, e.folders.get(c));
    r.appendChild(mw(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(hw(l, t, n, i, o));
}
s(ep, "renderTileCriteriaTreeNode");
function mw(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const a = document.createElement("div");
  a.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), a.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, a.appendChild(c), o.appendChild(a);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, ep(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
s(mw, "renderFolderNode");
function hw(e, t, n, i, r) {
  const o = document.createElement("li"), a = document.createElement("ul");
  a.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    a.appendChild(gw(l, t, n, i, r));
  return o.appendChild(a), o;
}
s(hw, "renderFileList");
function gw(e, t, n, i, r) {
  const o = e.entry, a = rw(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), a.conflictMode === "error" ? c.classList.add("has-conflict") : a.conflictMode === "warning" && c.classList.add("has-warning"), c.title = a.tooltip, a.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    BC(n, o.index), r(), fw(n, o.index, { renderEditor: r });
  }), pw(c, a), l.appendChild(c), l;
}
s(gw, "renderFileItem");
function pw(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const a = Lf(t.indexBadge, "meta");
  a.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(a), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(Lf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
s(pw, "appendFileRowContent");
function Lf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
s(Lf, "createTileCriteriaBadge");
function yw(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const a = ew(e, n);
  zC(t, a);
  const l = nw(e, a), c = iw(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const v of l) {
    const S = document.createElement("button");
    S.type = "button", S.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), S.dataset.mode = v.mode, S.textContent = v.label, S.disabled = !v.isApplicable, v.isApplicable || (S.dataset.tooltip = v.tooltip, S.title = v.tooltip), v.isActive ? (S.classList.add("is-active"), S.setAttribute("aria-pressed", "true")) : S.setAttribute("aria-pressed", "false"), S.addEventListener("click", () => {
      GC(t, v.mode) && (r == null || r());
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
    const S = h.selectionStart ?? h.value.length, k = h.selectionEnd ?? S;
    YC(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const C = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (C instanceof HTMLInputElement) {
        C.focus();
        try {
          C.setSelectionRange(S, k);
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
  const E = document.createElement("button");
  E.type = "button";
  const b = w("EIDOLON.TileCriteria.Clear", "Clear Rules");
  if (E.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only"), E.dataset.tooltip = b, E.setAttribute("aria-label", b), E.title = b, E.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>', E.addEventListener("click", () => {
    var v;
    (v = i.onClear) == null || v.call(i);
  }), m.appendChild(E), f.appendChild(m), u.appendChild(f), o.appendChild(u), c.filterError) {
    const v = document.createElement("p");
    v.classList.add("notes", "eidolon-tile-criteria__filter-error"), v.textContent = `${w("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${c.filterError}`, o.appendChild(v);
  }
  const T = document.createElement("div");
  if (T.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const v = document.createElement("ul");
      v.classList.add("eidolon-tile-criteria__tree"), ep(AC(c.entries), e, t, n, v, r), T.appendChild(v);
    } else {
      const v = document.createElement("p");
      v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), T.appendChild(v);
    }
  else {
    const v = document.createElement("p");
    v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), T.appendChild(v);
  }
  return o.appendChild(T), o;
}
s(yw, "renderTileCriteriaTreePanel");
function la(e) {
  const { section: t, state: n } = e, i = Yg(n);
  RC(e), t.replaceChildren();
  const r = /* @__PURE__ */ s(async () => {
    const c = await KC(e);
    la(e), c && wf(e);
  }, "handleSave"), o = /* @__PURE__ */ s(async () => {
    const c = await JC(e);
    la(e), c && wf(e);
  }, "handleClear");
  t.appendChild(
    yw(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ s(() => la(e), "renderEditor")
    })
  );
  const a = ow(i);
  if (a) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = a.mode, u.textContent = a.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = a.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = aw(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
s(la, "renderTileCriteriaEditor");
function bw(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = HC({
    app: t,
    tile: e,
    section: n
  });
  return la(i), i;
}
s(bw, "createTileCriteriaEditor");
const ka = "eidolon-tile-criteria", vw = "fa-solid fa-sliders", Ew = "monks-active-tiles", Tw = P("criteria-engine.tile-config-controls");
function Sw(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
s(Sw, "getTileDocument");
function Cw(e, t) {
  return Bu(
    e,
    t,
    ka,
    w("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    vw
  );
}
s(Cw, "ensureTileCriteriaTab");
function ww(e, t) {
  var i;
  return [
    ge(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    ge(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
s(ww, "resolveTileConfigRoot");
function Lw() {
  var e;
  return ((e = game.modules.get(Ew)) == null ? void 0 : e.active) === !0;
}
s(Lw, "isMattActive");
function Iw(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${ka}']`).forEach((t) => t.remove());
}
s(Iw, "removeInjectedTileCriteria");
function kw() {
  Hooks.on("renderTileConfig", (e, t) => {
    var a, l, c;
    const n = ww(e, t);
    if (!n) return;
    const i = Sw(e);
    if (!i || (Iw(n), !Lw()))
      return;
    if (!No()) {
      (a = n.querySelector(`.item[data-tab='${ka}']`)) == null || a.remove(), (l = n.querySelector(`.tab[data-tab='${ka}']`)) == null || l.remove();
      return;
    }
    const r = bw(i, e), o = Cw(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    Tw.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
s(kw, "registerTileCriteriaConfigControls");
const Ow = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], Aw = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function Mw() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(Ow) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((a) => !Aw.includes(a)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const a of o)
      a != null && a._id && t.push(a._id);
  }
  return t;
}
s(Mw, "buildLightControlsMap");
function xw() {
  cg(Mw);
}
s(xw, "registerCheckboxLightProvider");
const tp = P("criteria"), Nw = me("criteria-engine", { logger: tp });
function _w(e) {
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
s(_w, "toList");
function Dw(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
s(Dw, "hasTool");
function Pw(e, t) {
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
s(Pw, "addTool");
function Fw() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = _w(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (Dw(n, "eidolonCriteriaSwitcher") || Pw(n, {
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
s(Fw, "registerSceneControlButton");
function Tr(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
s(Tr, "hasOwnPath");
function $w() {
  const e = /* @__PURE__ */ s((i, r = null) => {
    i && uS(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ s((i, r = null) => {
    i && RS(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (Tr(r, `flags.${X}.tileCriteria`) || Tr(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ s((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const a = Tr(o, `flags.${X}.presets`), l = i === "AmbientLight" && Tr(o, `flags.${X}.lightCriteria`), c = i === "Wall" && Tr(o, `flags.${X}.wallCriteria`);
      !a && !l && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
s($w, "registerCriteriaCacheInvalidationHooks");
function Rw() {
  return Nw.run(() => {
    WS(), xw(), Fw(), kw(), $w(), Hooks.once("init", () => {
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
        ...sC,
        openCriteriaSwitcher: Ug,
        closeCriteriaSwitcher: jg,
        toggleCriteriaSwitcher: yc
      }, tp.info("Criteria engine API registered."));
    });
  });
}
s(Rw, "registerCriteriaEngineHooks");
Rw();
function np(e, t) {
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
s(np, "getPersistedEmbeddedDocument");
const $o = "__eidolon_default__";
function ip(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
s(ip, "buildCriteriaCategoryNameLookup");
function rp(e, t, n = [], {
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
s(rp, "formatCriteriaMappingOptionLabel");
function Hw(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && op(o, n)) return !0;
    const a = o.categories ?? {};
    for (const [l, c] of r)
      if ((a == null ? void 0 : a[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
s(Hw, "filterCriteriaMappingsByCriteria");
function op(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
s(op, "isCriteriaMappingStaleForScene");
function Oa(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = bi(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
s(Oa, "findCriteriaMappingIdByCategories");
function En(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
s(En, "getCriteriaMappingById");
function Sc(e, { baseSelectValue: t = $o } = {}) {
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
function Bw(e, t, {
  baseSelectValue: n = $o,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), a = r && r !== n ? !!En(e, r) : !1, l = !r || (r === n ? !o : !a);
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
s(Bw, "buildCriteriaMappingSwitcherState");
const qw = P("criteria-engine.mapping-selection");
async function ap({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = $o,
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
    const a = En(t, n);
    return a ? await i(e, {
      mappingId: a.id,
      categories: a.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (a) {
    return qw.warn("Failed to persist mapping selection.", { warningMessage: o, error: a }), null;
  }
}
s(ap, "persistCriteriaMappingSelection");
const pr = "__eidolon_default__";
function Uw({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = pr
}) {
  let i = t, r = Sc(i, { baseSelectValue: n }), o = null;
  const a = /* @__PURE__ */ s(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ s((v) => (r = v ?? "", a()), "selectMapping"), c = /* @__PURE__ */ s(() => (o = null, a()), "beginCreate"), u = /* @__PURE__ */ s((v = r) => {
    if (!v || v === n) return null;
    const S = En(i, v);
    return S ? (o = S.id, r = S.id, S) : null;
  }, "beginEdit"), d = /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"), f = /* @__PURE__ */ s(async (v) => (i = await yf(e, v), r = n, o = null, a()), "setBase"), h = /* @__PURE__ */ s((v) => {
    if (!o) return null;
    const S = Oa(i, v);
    return S && S !== o ? S : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ s(async ({ categories: v, config: S, replaceExisting: k = !1 }) => (i = o ? await LS(e, o, v, S, {
    replaceExisting: k
  }) : await bf(e, v, S, {}), r = Oa(i, v) ?? o ?? "", o = null, a()), "saveMapping"), g = /* @__PURE__ */ s(() => En(i, r), "getSelectedMapping");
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
      const v = await ap({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: kS,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return v && (i = v), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (v) => {
      if (r === n)
        i = await yf(e, v);
      else if (r) {
        const S = g();
        if (!S) return a();
        i = await bf(e, S.categories, v, {
          label: S.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await IS(e, r), r = "", o = null), a()), "removeSelected")
  };
}
s(Uw, "createAmbientLightCriteriaPanelController");
function Aa(e, t) {
  var c, u, d;
  const n = t ?? Ww(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = hi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? Nh(r) : {}, a = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (jw(r, a), Vw(r, a));
  const l = hi(a);
  return _("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
s(Aa, "captureAmbientLightFormConfig");
async function If(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (_("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
s(If, "applyFormlessProperties");
function jw(e, t) {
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
s(jw, "captureCustomPickerValues");
function Vw(e, t) {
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
s(Vw, "capturePlainControlValues");
function Ww(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(Ww, "getAmbientLightDocument$1");
const Gw = P("light-criteria.form-fields");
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
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? Yw(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? Kw(l, o) : l instanceof HTMLInputElement ? zw(l, o) : l instanceof HTMLSelectElement ? Jw(l, o) : l instanceof HTMLTextAreaElement && Xw(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
s(Ma, "applyConfigToForm");
function kf(e, t = {}) {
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
s(kf, "logAppliedColorState");
function zw(e, t) {
  const n = e.type;
  if (n === "checkbox") {
    const o = !!t;
    e.checked !== o && (e.checked = o, ft(e));
    return;
  }
  if (n === "radio") {
    const o = t == null ? "" : String(t), a = e.value === o;
    e.checked !== a && (e.checked = a, a && ft(e));
    return;
  }
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, r = !0), r && ft(e);
}
s(zw, "applyValueToInput");
function Yw(e, t) {
  var a, l, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (a = e.ui) != null && a.setValue && e.ui.setValue(n), i = !0);
  const r = ((l = e.ui) == null ? void 0 : l.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, ft(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, ft(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), _("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && ft(e);
}
s(Yw, "applyValueToColorPicker");
function Kw(e, t) {
  var c, u;
  const n = t == null ? "" : String(t), i = Number(n), r = Number.isFinite(i) ? i : n;
  let o = !1;
  e.value !== void 0 && e.value !== r && (e.value = r, o = !0), e.getAttribute("value") !== n && (e.setAttribute("value", n), o = !0);
  const a = (c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="range"]');
  a instanceof HTMLInputElement && a.value !== n && (a.value = n, ft(a));
  const l = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="number"]');
  if (l instanceof HTMLInputElement && l.value !== n && (l.value = n, ft(l)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (d) {
      Gw.error("Range picker commit failed.", d);
    }
  _("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (a == null ? void 0 : a.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && ft(e);
}
s(Kw, "applyValueToRangePicker");
function Jw(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, ft(e));
}
s(Jw, "applyValueToSelect");
function Xw(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, ft(e));
}
s(Xw, "applyValueToTextarea");
function ft(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(ft, "triggerInputChange");
function Qw(e, {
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
s(Qw, "createCriteriaCategorySelectionList");
function sp(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.categoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
s(sp, "readCriteriaCategorySelections");
function Uu(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(Uu, "resetCriteriaCategorySelections");
function lp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
s(lp, "setCriteriaCategorySelections");
const Of = P("common.manager-dialog");
function cp({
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
  const h = nL(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = Zw(m, { action: r, tooltip: o, iconClass: a });
    const y = eL(m);
    y ? y.before(g) : m.append(g);
  }
  g.onclick = (y) => {
    y.preventDefault(), y.stopPropagation(), ju({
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
s(cp, "ensureManagerHeaderButton");
function ju({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: a = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var y, E, b, T, v, S, k;
  const c = (y = t == null ? void 0 : t.get) == null ? void 0 : y.call(t, e);
  if (c != null && c.rendered) {
    (E = c.bringToTop) == null || E.call(c);
    return;
  }
  const u = /* @__PURE__ */ s((...C) => {
    var x;
    const I = tL(C), O = (x = I == null ? void 0 : I.querySelector) == null ? void 0 : x.call(I, `.${a}`);
    O instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, O.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ s(() => {
    var C;
    n.remove(), n.hidden = !0, (C = t == null ? void 0 : t.delete) == null || C.call(t, e), requestAnimationFrame(() => {
      var I;
      (I = e.setPosition) == null || I.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${a}"></div>`, h = (v = (T = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : T.api) == null ? void 0 : v.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let C = !1;
      const I = /* @__PURE__ */ s(() => {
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
        close: I,
        rejectClose: !1
      }).catch((O) => {
        Of.warn(o, { error: O }), I();
      });
      return;
    } catch (C) {
      Of.warn(o, { error: C }), d();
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
  (k = t == null ? void 0 : t.set) == null || k.call(t, e, g), g.render(!0);
}
s(ju, "openManagerDialog");
function Zw(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const a = document.createElement("a");
    return a.classList.add("header-button", "control"), a.dataset.eidolonAction = t, a.dataset.tooltip = n, a.dataset.tooltipDirection = "UP", a.setAttribute("aria-label", n), a.setAttribute("role", "button"), a.href = "#", a.innerHTML = `<i class="${i}"></i>`, a;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
s(Zw, "createHeaderActionControl");
function eL(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
s(eL, "findHeaderInsertAnchor");
function tL(e) {
  for (const t of e) {
    const n = ge(t);
    if (n) return n;
    const i = ge(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(tL, "findDialogRoot");
function nL(e, t) {
  var i;
  const n = ge(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
s(nL, "resolveApplicationRoot");
const up = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function iL({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  cp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: w("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: up,
    onBeforeAttach: dp
  });
}
s(iL, "ensureAmbientLightCriteriaManagerHeaderButton");
function rL({ app: e, fieldset: t, registry: n }) {
  ju({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: up,
    onBeforeAttach: dp
  });
}
s(rL, "openAmbientLightCriteriaManagerDialog");
function dp(e) {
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
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = w("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), Vu(e, o);
}
s(dp, "applyAmbientLightCriteriaManagerLayout");
function Vu(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
s(Vu, "syncAmbientLightCriteriaManagerSectionVisibility");
function Af({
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
  l && (l.restoreConfig = Aa(e, a), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && Ma(e, o, d), c === "retarget" && (u != null && u.categories) ? lp(r, u.categories) : Uu(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? w(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : w(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? w("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), Vu(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
s(Af, "openAmbientLightCriteriaMappingEditor");
function xa({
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
  o instanceof HTMLButtonElement && (o.textContent = w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), Vu(e, t), requestAnimationFrame(() => {
    var a, l;
    (l = (a = i == null ? void 0 : i.app) == null ? void 0 : a.setPosition) == null || l.call(a, { height: "auto" });
  });
}
s(xa, "hideAmbientLightCriteriaMappingEditor");
function fp(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const a = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = a ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
s(fp, "updateCriteriaMappingStatus");
function oL(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), a = o && n;
  e.disabled = !a, e.title = a ? "" : o ? r : i;
}
s(oL, "updateCriteriaMappingCreateButtonState");
function mp(e, {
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
s(mp, "appendCriteriaMappingAvailabilityWarning");
function hp(e, {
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
  const h = Qw(e, {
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
s(hp, "createCriteriaMappingCreationSection");
function aL(e, {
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
  for (const E of e ?? []) {
    const b = document.createElement("label");
    b.classList.add(`${t}__filter`);
    const T = document.createElement("span");
    T.classList.add(`${t}__filter-name`), T.textContent = (y = (g = E.name) == null ? void 0 : g.trim) != null && y.call(g) ? E.name.trim() : i, b.appendChild(T);
    const v = document.createElement("select");
    v.dataset.filterCategoryId = E.id, v.classList.add(`${t}__filter-select`);
    const S = document.createElement("option");
    S.value = "", S.textContent = r, v.appendChild(S);
    for (const k of E.values ?? []) {
      const C = document.createElement("option");
      C.value = k, C.textContent = k, v.appendChild(C);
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
s(aL, "createCriteriaMappingFilterControls");
function sL(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.filterCategoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
s(sL, "readCriteriaMappingFilterSelections");
function lL(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(lL, "resetCriteriaMappingFilterSelections");
function cL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
s(cL, "updateCriteriaMappingFilterMeta");
function Pr(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
s(Pr, "addClassNames");
function gp({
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
  Pr(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = Mf({
    classNames: r,
    ...a
  });
  f.appendChild(h);
  const m = Mf({
    classNames: r,
    ...l
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return Pr(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
s(gp, "createCriteriaMappingPanelShell");
function pp({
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
  filterElement: E = null,
  selectAction: b = null,
  applyAction: T = null,
  menuAction: v = null,
  menuItems: S = []
}) {
  const k = document.createElement("div");
  Pr(k, t);
  const C = document.createElement("div");
  C.classList.add(n);
  const I = document.createElement("label");
  I.classList.add(i), I.htmlFor = e, I.textContent = h, C.appendChild(I), (E == null ? void 0 : E.nodeType) === 1 && C.appendChild(E);
  const O = document.createElement("div");
  O.classList.add(r), C.appendChild(O);
  const x = document.createElement("select");
  x.id = e, x.classList.add(o), b && (x.dataset.action = b), O.appendChild(x);
  const D = document.createElement("button");
  D.type = "button", T && (D.dataset.action = T), D.classList.add(a, "secondary"), D.textContent = m, O.appendChild(D);
  const { actionsMenu: F, actionsSummary: $, buttons: j } = uL({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: y,
    menuAction: v,
    menuItems: S
  });
  O.appendChild(F), k.appendChild(C);
  const R = document.createElement("p");
  return Pr(R, f), R.textContent = g, k.appendChild(R), {
    switcherRegion: k,
    switcher: C,
    switcherEmptyState: R,
    switcherControls: O,
    mappingSelect: x,
    applyButton: D,
    actionsMenu: F,
    actionsSummary: $,
    menuButtons: j
  };
}
s(pp, "createCriteriaMappingSwitcherPanel");
function Mf({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), Pr(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
s(Mf, "createPanelButton");
function uL({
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
s(uL, "createCriteriaMappingActionsMenu");
function dL({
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
  } = gp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = fL(i), d = mL(c, u.filterDetails);
  mp(r, {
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
  const f = hL(i);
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
s(dL, "createAmbientLightCriteriaPanelElements");
function fL(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = aL(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: w("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: w("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: w("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
s(fL, "createAmbientLightCriteriaFilterControls");
function mL(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: a,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = pp({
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
s(mL, "createAmbientLightCriteriaSwitcherPanel");
function hL(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = hp(e, {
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
s(hL, "createAmbientLightCriteriaCreationSection");
async function yp({ title: e, content: t, defaultYes: n = !1 }) {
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
s(yp, "confirmDialog");
function bp(e, t, n, i, {
  baseSelectValue: r = $o,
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
  const g = typeof i == "string" ? i : "", y = !!(t != null && t.base), E = Array.isArray(a) ? a.slice() : Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.slice() : [], b = e.value;
  e.innerHTML = "";
  const T = document.createElement("option");
  T.value = "", T.textContent = l, T.disabled = y, e.appendChild(T);
  const v = document.createElement("option");
  v.value = r, v.textContent = c, v.disabled = !y, e.appendChild(v), E.slice().sort((I, O) => {
    var F, $;
    const x = Tl(I, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), D = Tl(O, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return x.localeCompare(D, (($ = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : $.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((I) => {
    if (!(I != null && I.id)) return;
    const O = document.createElement("option");
    O.value = I.id;
    const x = Tl(I, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(I) ? (O.textContent = `${m}${x}`, O.style.fontStyle = "italic", O.dataset.stale = "true") : O.textContent = x, e.appendChild(O);
  });
  const S = new Set(
    Array.from(e.options).filter((I) => !I.disabled).map((I) => I.value)
  ), k = y && b === "" ? "" : b, C = g || (f && S.has(k) ? k : "");
  C && S.has(C) ? e.value = C : y ? e.value = r : e.value = "";
}
s(bp, "populateCriteriaMappingSelector");
function Tl(e, t, n, i) {
  return rp(e, t, n, i);
}
s(Tl, "formatMappingLabel");
function vp({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a,
  baseSelectValue: l = $o,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = Bw(a, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
s(vp, "syncCriteriaMappingSwitcherControls");
function Ep({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
s(Ep, "syncCriteriaMappingActiveVisibility");
const Tp = pr;
async function gL() {
  return yp({
    title: w("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
s(gL, "confirmAmbientLightCriteriaConflict");
async function pL() {
  return yp({
    title: w("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
s(pL, "confirmAmbientLightCriteriaMappingRemoval");
function Cc(e, t) {
  fp(e, t, {
    baseReadyLabel: w("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: w(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: w("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
s(Cc, "updateAmbientLightCriteriaStatusLine");
function yL(e, { state: t, hasCategories: n }) {
  oL(e, {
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
s(yL, "updateAmbientLightCriteriaCreateButtonState");
function bL({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: a
}) {
  vp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: Tp,
    allowBaseUpdateWithoutBase: !0
  });
}
s(bL, "syncAmbientLightCriteriaMappingSwitcherState");
function vL(e) {
  return ip(e, {
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(vL, "buildAmbientLightCriteriaCategoryNameLookup");
function EL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  cL(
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
s(EL, "updateAmbientLightCriteriaMappingFilterMeta");
function TL(e, t, n, i, r = {}) {
  bp(e, t, n, i, {
    baseSelectValue: Tp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: w("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ s((o) => op(o, n), "isStaleMapping")
  });
}
s(TL, "populateAmbientLightCriteriaMappingSelector");
function wc(e, t, n = []) {
  return rp(e, t, n, {
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(wc, "formatAmbientLightCriteriaMappingOptionLabel");
function Lc({ switcher: e, emptyState: t, state: n }) {
  Ep({ switcher: e, emptyState: t, state: n });
}
s(Lc, "syncAmbientLightCriteriaActiveMappingVisibility");
const Sl = pr;
function SL({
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
    applyMappingButton: E,
    creationSection: b
  } = r, T = /* @__PURE__ */ s(async () => {
    var C, I, O, x, D, F, $, j, R, V, G, q, B, le, Z;
    const v = y.value ?? "";
    if (!v) {
      (I = (C = ui.notifications) == null ? void 0 : C.warn) == null || I.call(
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
        (x = (O = ui.notifications) == null ? void 0 : O.warn) == null || x.call(
          O,
          w(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      xa({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ma(e, t, ce.base), await If(n, ce.base), i.selectMapping(Sl), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), kf(t, {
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
    xa({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), Ma(e, t, S.config), await If(n, S.config), i.selectMapping(S.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), kf(t, {
      mappingId: S.id,
      color: ((B = (q = S.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const k = wc(
      S,
      o,
      a
    );
    (Z = (le = ui.notifications) == null ? void 0 : le.info) == null || Z.call(
      le,
      w(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", k)
    ), h();
  }, "applySelectedMapping");
  E.addEventListener("click", () => {
    T();
  }), y.addEventListener("keydown", (v) => {
    v.key === "Enter" && (v.preventDefault(), T());
  });
}
s(SL, "bindAmbientLightCriteriaApplyActions");
const xf = pr, CL = P("light-criteria.editor-actions");
function wL({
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
    statusLine: E,
    editCriteriaButton: b,
    removeMappingButton: T,
    creationSection: v,
    categoryList: S,
    saveMappingButton: k,
    cancelMappingButton: C
  } = r;
  y.addEventListener("click", () => {
    var O, x, D, F;
    const I = c();
    if (!(I != null && I.base)) {
      (x = (O = ui.notifications) == null ? void 0 : O.warn) == null || x.call(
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
    i.beginCreate(), u(), Af({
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
    var x, D, F, $;
    const I = l.selectedMapping;
    if (!I || I === xf) {
      (D = (x = ui.notifications) == null ? void 0 : x.warn) == null || D.call(
        x,
        w(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }
    i.selectMapping(I);
    const O = i.beginEdit(I);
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
    f(), rL({ app: e, fieldset: h, registry: a }), Af({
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
  }), k.addEventListener("click", async () => {
    var O, x, D, F, $, j, R, V, G, q;
    const I = sp(S);
    if (!I) {
      (x = (O = ui.notifications) == null ? void 0 : O.warn) == null || x.call(
        O,
        w(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    k.disabled = !0;
    try {
      const B = Aa(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ce = i.findConflictForCategories(I);
        let ie = !1;
        if (ce && (ie = await gL(), !ie)) {
          k.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: I,
          config: B,
          replaceExisting: ie
        }), u(), _("LightCriteria | Mapping criteria retargeted", {
          mappingId: Z,
          categories: I,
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
          categories: I,
          config: B
        }), u(), _("LightCriteria | Mapping saved from editor", {
          categories: I,
          configColor: ((j = B == null ? void 0 : B.config) == null ? void 0 : j.color) ?? null
        }), (V = (R = ui.notifications) == null ? void 0 : R.info) == null || V.call(
          R,
          w(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const le = c();
      Cc(E, le), Lc({
        switcher: m,
        emptyState: g,
        state: le
      }), d(l.selectedMapping), xa({ fieldset: h, creationSection: v, createButton: y, stateEntry: l }), f();
    } catch (B) {
      CL.error("Failed to persist light criteria mapping.", B, {
        lightId: (n == null ? void 0 : n.id) ?? (n == null ? void 0 : n._id) ?? null
      }), (q = (G = ui.notifications) == null ? void 0 : G.error) == null || q.call(
        G,
        w(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      k.disabled = !1;
    }
  }), C.addEventListener("click", () => {
    l != null && l.restoreConfig && Ma(e, t, l.restoreConfig), xa({ fieldset: h, creationSection: v, createButton: y, stateEntry: l });
  }), T.addEventListener("click", async () => {
    var D, F;
    const I = l.selectedMapping;
    if (!I || I === xf || !await pL()) return;
    i.selectMapping(I), await i.removeSelected(), u();
    const x = c();
    Cc(E, x), Lc({
      switcher: m,
      emptyState: g,
      state: x
    }), d(l.selectedMapping), f(), (F = (D = ui.notifications) == null ? void 0 : D.info) == null || F.call(
      D,
      w("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
s(wL, "bindAmbientLightCriteriaEditorActions");
const Nf = pr, _f = P("light-criteria.update-actions");
function LL({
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
  } = r, E = /* @__PURE__ */ s(async () => {
    var T, v, S, k, C, I, O, x, D, F, $, j, R, V, G, q, B, le;
    const b = l.selectedMapping;
    if (!b) {
      (v = (T = ui.notifications) == null ? void 0 : T.warn) == null || v.call(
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
      const Z = Aa(e, t);
      if (b === Nf)
        await i.updateSelected(Z), u(), _("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((S = Z == null ? void 0 : Z.config) == null ? void 0 : S.color) ?? null
        }), (C = (k = ui.notifications) == null ? void 0 : k.info) == null || C.call(
          k,
          w(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = Nf;
      else {
        i.selectMapping(b);
        const ce = i.getSelectedMapping();
        if (!ce) {
          (O = (I = ui.notifications) == null ? void 0 : I.warn) == null || O.call(
            I,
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
          hasColor: !!((x = Z == null ? void 0 : Z.config) != null && x.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((D = ie.mappings.find((K) => (K == null ? void 0 : K.id) === b)) == null ? void 0 : D.config) ?? null : null
        });
        const ue = En(ie, b), Ae = wc(ue || ce, o, a);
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
      _f.error("Failed to update light criteria mapping.", Z, {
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
    E();
  }), g.addEventListener("click", async () => {
    var b, T, v, S, k;
    g.disabled = !0;
    try {
      const C = Aa(e, t);
      await i.setBase(C), u(), _("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = C == null ? void 0 : C.config) == null ? void 0 : b.color) ?? null
      }), (v = (T = ui.notifications) == null ? void 0 : T.info) == null || v.call(
        T,
        w(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (C) {
      _f.error("Failed to store base light criteria state.", C, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (k = (S = ui.notifications) == null ? void 0 : S.error) == null || k.call(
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
s(LL, "bindAmbientLightCriteriaUpdateActions");
function IL({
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
  }, "syncStatusAndControls"), y = /* @__PURE__ */ s((...T) => {
    d.refreshMappingSelector(...T), h = d.getCurrentState();
  }, "refreshMappingSelector"), E = /* @__PURE__ */ s(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ s(() => h, "getCurrentState");
  SL({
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
    closeActionsMenu: E
  }), LL({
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
    closeActionsMenu: E,
    syncSwitcher: d.syncSwitcher
  }), y(f.selectedMapping), wL({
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
    closeActionsMenu: E
  });
}
s(IL, "bindAmbientLightCriteriaPanelCommandActions");
function kL({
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
    actionsMenu: E,
    actionsSummary: b,
    updateMappingButton: T,
    editCriteriaButton: v,
    removeMappingButton: S
  } = n;
  let { state: k } = t.snapshot();
  const C = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, I = /* @__PURE__ */ s(() => k, "getCurrentState"), O = /* @__PURE__ */ s(() => {
    E.open = !1;
  }, "closeActionsMenu"), x = /* @__PURE__ */ s(() => {
    const R = t.snapshot();
    k = R.state, C.selectedMapping = R.selectedMappingId, C.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), D = /* @__PURE__ */ s(() => {
    Cc(u, k), Lc({
      switcher: a,
      emptyState: l,
      state: k
    }), yL(c, {
      state: k,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ s(() => {
    bL({
      mappingSelect: g,
      applyMappingButton: y,
      updateMappingButton: T,
      editCriteriaButton: v,
      removeMappingButton: S,
      actionsMenu: E,
      state: k
    });
  }, "syncSwitcher"), $ = /* @__PURE__ */ s((R = C.selectedMapping) => {
    const V = sL(f), G = Array.isArray(k == null ? void 0 : k.mappings) ? k.mappings : [], q = Hw(G, V, r), B = Object.keys(V).length;
    C.mappingFilters = V, m.disabled = B === 0, EL(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), TL(
      g,
      k,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), C.selectedMapping = g.value ?? "", t.selectMapping(C.selectedMapping), F(), E.classList.contains("is-disabled") && O();
  }, "refreshMappingSelector"), j = /* @__PURE__ */ s(() => {
    b.addEventListener("click", (R) => {
      E.classList.contains("is-disabled") && (R.preventDefault(), O());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const V = C.selectedMapping;
        $(V), C.selectedMapping !== V && t.persistSelectedMapping().then(() => {
          x();
        });
      });
    }), m.addEventListener("click", () => {
      lL(f);
      const R = C.selectedMapping;
      $(R), d.open = !1, C.selectedMapping !== R && t.persistSelectedMapping().then(() => {
        x();
      });
    }), g.addEventListener("change", () => {
      ({ selectedMappingId: C.selectedMapping } = t.selectMapping(g.value ?? "")), F(), t.persistSelectedMapping().then(() => {
        x();
      });
    });
  }, "bindSelectionEvents");
  return D(), {
    stateEntry: C,
    getCurrentState: I,
    closeActionsMenu: O,
    syncControllerSnapshot: x,
    syncStatusAndControls: D,
    syncSwitcher: F,
    refreshMappingSelector: $,
    bindSelectionEvents: j
  };
}
s(kL, "createAmbientLightCriteriaPanelSession");
function OL({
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
  const h = kL({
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
  }), h.bindSelectionEvents(), IL({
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
s(OL, "bindAmbientLightCriteriaPanelActions");
const Df = /* @__PURE__ */ new WeakMap(), AL = pr, Sp = P("light-criteria.controls");
function ML() {
  Hooks.on("renderAmbientLightConfig", xL), _("LightCriteria | AmbientLightConfig controls registered");
}
s(ML, "registerAmbientLightCriteriaControls");
function xL(e, t) {
  var n;
  dr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = ge(t);
    if (!i) return;
    if (!No()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    NL(e, i);
  } catch (i) {
    Sp.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    fr();
  }
}
s(xL, "handleAmbientLightConfigRender");
function NL(e, t) {
  var Ae;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Ae = t == null ? void 0 : t.closest) == null ? void 0 : Ae.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = _L(e);
  if (!r) return;
  const o = DL(r);
  _("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const a = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = a ? jh(a) : [], c = l.filter(
    (K) => Array.isArray(K == null ? void 0 : K.values) && K.values.length > 0
  ), u = vL(l), d = l.map((K) => typeof (K == null ? void 0 : K.id) == "string" ? K.id : null).filter((K) => !!K), f = o ?? r, h = a ? Oe(a) : [];
  let m = Cg(f);
  const g = AS(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, wg(f, g).catch((K) => {
    Sp.warn("Failed to persist migrated light criteria keys.", { error: K });
  })), _("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((K) => {
      var Er, Gd;
      return {
        id: K.id,
        key: K.key,
        hasColor: !!((Gd = (Er = K.config) == null ? void 0 : Er.config) != null && Gd.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((K) => K.remove());
  const {
    fieldset: E,
    switcherRegion: b,
    switcher: T,
    switcherEmptyState: v,
    makeDefaultButton: S,
    createButton: k,
    statusLine: C,
    filterDetails: I,
    filterGrid: O,
    filterMeta: x,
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
  } = dL({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), E.hidden = !0, iL({
    app: e,
    fieldset: E,
    homeContainer: i,
    registry: Df
  }), requestAnimationFrame(() => {
    var K;
    (K = e.setPosition) == null || K.call(e, { height: "auto" });
  });
  const ie = o ?? r, ue = Uw({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: AL
  });
  OL({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: a,
    controller: ue,
    elements: {
      fieldset: E,
      switcher: T,
      switcherEmptyState: v,
      makeDefaultButton: S,
      createButton: k,
      statusLine: C,
      filterDetails: I,
      filterGrid: O,
      filterMeta: x,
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
    managerDialogs: Df
  });
}
s(NL, "enhanceAmbientLightConfig");
function _L(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(_L, "getAmbientLightDocument");
function DL(e) {
  return np(e, "lights");
}
s(DL, "getPersistedAmbientLightDocument");
const PL = P("light-criteria"), FL = me("light-criteria", { logger: PL });
function $L() {
  return FL.run(() => {
    ML();
  });
}
s($L, "registerLightCriteriaHooks");
$L();
const Qs = "__eidolon_default__";
function RL({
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
      const T = En(i, b);
      return T ? (o = T.id, r = T.id, T) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"),
    setBase: /* @__PURE__ */ s(async (b) => (i = await vf(e, b), r = n, o = null, a()), "setBase"),
    saveMapping: /* @__PURE__ */ s(async ({ categories: b, config: T }) => (i = o ? await MS(e, o, b, T) : await Ef(e, b, T), r = o || (Oa(i, b) ?? ""), o = null, a()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ s(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = En(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ s(async () => {
      const b = await ap({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: NS,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (b) => {
      if (r === n)
        i = await vf(e, b);
      else if (r) {
        const T = En(i, r);
        if (!T) return a();
        i = await Ef(e, T.categories, b, {
          label: T.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await xS(e, r), r = Sc(i, { baseSelectValue: n }), o = null), a()), "removeSelected")
  };
}
s(RL, "createWallCriteriaPanelController");
function Cl(e, t) {
  var r;
  const n = Nh(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return gr({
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
function HL(e, t) {
  const n = Cp(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && BL(o, r);
  }
}
s(HL, "applyWallConfigToForm");
function BL(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(BL, "applyValueToControl");
function Cp(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? Cp(r, o, n) : n[o] = r;
  }
  return n;
}
s(Cp, "flattenObject");
const wp = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function qL({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  cp({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: w("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: wp
  });
}
s(qL, "ensureWallCriteriaManagerHeaderButton");
function UL({ app: e, fieldset: t, registry: n }) {
  ju({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: wp
  });
}
s(UL, "openWallCriteriaManagerDialog");
const Lp = Qs;
function jL({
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
  } = gp({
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
  } = pp({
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
  }), E = y.update, b = y.editCriteria, T = y.remove, {
    section: v,
    categoryList: S,
    saveButton: k,
    cancelButton: C
  } = hp(i, {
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
  return mp(r, {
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
    updateButton: E,
    editCriteriaButton: b,
    removeButton: T,
    creationSection: v,
    categoryList: S,
    saveMappingButton: k,
    cancelMappingButton: C
  };
}
s(jL, "createWallCriteriaPanelElements");
function VL(e, t) {
  fp(e, t, {
    baseReadyLabel: w("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: w("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ s((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
s(VL, "updateWallCriteriaStatus");
function WL(e) {
  return ip(e, {
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(WL, "buildWallCriteriaCategoryNameLookup");
function GL(e, t, n, i, r = {}) {
  bp(e, t, n, i, {
    baseSelectValue: Lp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: w("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: w("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(GL, "populateWallCriteriaMappingSelector");
function Pf({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a
}) {
  vp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: Lp
  });
}
s(Pf, "syncWallCriteriaMappingSwitcherState");
function zL({ switcher: e, emptyState: t, state: n }) {
  Ep({ switcher: e, emptyState: t, state: n });
}
s(zL, "syncWallCriteriaActiveMappingVisibility");
function Ff({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), lp(n, i.categories)) : (e.beginCreate(), Uu(n)), t.hidden = !1;
}
s(Ff, "openWallCriteriaMappingEditor");
function wl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), Uu(n);
}
s(wl, "hideWallCriteriaMappingEditor");
const $f = Qs;
function YL({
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
    actionsMenu: E,
    updateButton: b,
    editCriteriaButton: T,
    removeButton: v,
    creationSection: S,
    categoryList: k,
    saveMappingButton: C,
    cancelMappingButton: I
  } = o;
  let { state: O, selectedMappingId: x } = r.snapshot();
  const D = /* @__PURE__ */ s(() => {
    ({ state: O, selectedMappingId: x } = r.snapshot()), GL(g, O, a, x, { categoryOrder: l }), x = g.value, r.selectMapping(x), VL(f, O), zL({ switcher: h, emptyState: m, state: O }), Pf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: T,
      removeButton: v,
      actionsMenu: E,
      state: O
    }), S.hidden || wl({ controller: r, creationSection: S, categoryList: k });
  }, "refresh");
  u.addEventListener("click", async () => {
    const $ = Cl(t, n);
    await r.setBase($), D();
  }), d.addEventListener("click", () => {
    Ff({ controller: r, creationSection: S, categoryList: k });
  }), I.addEventListener("click", () => {
    wl({ controller: r, creationSection: S, categoryList: k });
  }), C.addEventListener("click", async () => {
    var $, j;
    try {
      const R = sp(k), V = Cl(t, n);
      await r.saveMapping({ categories: R, config: V }), wl({ controller: r, creationSection: S, categoryList: k }), D();
    } catch (R) {
      (j = ($ = ui.notifications) == null ? void 0 : $.error) == null || j.call($, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: x } = r.selectMapping(g.value)), Pf({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: T,
      removeButton: v,
      actionsMenu: E,
      state: O
    });
  }), y.addEventListener("click", async () => {
    if (!x) return;
    const $ = r.getSelectedConfig();
    $ && (HL(t, $), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var $, j;
    try {
      const R = Cl(t, n);
      await r.updateSelected(R), D();
    } catch (R) {
      (j = ($ = ui.notifications) == null ? void 0 : $.error) == null || j.call($, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), T.addEventListener("click", () => {
    if (!x || x === $f) return;
    const $ = r.beginEdit(x);
    $ && (UL({ app: e, fieldset: i, registry: c }), Ff({ controller: r, creationSection: S, categoryList: k, mapping: $ }));
  }), v.addEventListener("click", async () => {
    !x || x === $f || (await r.removeSelected(), D());
  }), D(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
s(YL, "bindWallCriteriaPanelActions");
const KL = "eidolon-wall-criteria", JL = "eidolon-wall-criteria-main-switcher", XL = Qs, Rf = /* @__PURE__ */ new WeakMap(), Ip = P("wall-criteria.controls");
function QL() {
  Hooks.on("renderWallConfig", ZL);
}
s(QL, "registerWallCriteriaControls");
function ZL(e, t) {
  const n = ge(t);
  if (n && (n.querySelectorAll(`.${KL}, .${JL}`).forEach((i) => i.remove()), !!No()))
    try {
      eI(e, n);
    } catch (i) {
      Ip.error("Failed to enhance WallConfig UI.", i);
    }
}
s(ZL, "handleWallConfigRender");
function eI(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = tI(e);
  if (!i) return;
  const o = nI(i) ?? i, a = (o == null ? void 0 : o.parent) ?? null, l = a ? jh(a) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = WL(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = a ? Oe(a) : [];
  let h = kg(o);
  const m = DS(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, Og(o, m).catch((B) => {
    Ip.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: y,
    setBaseButton: E,
    createButton: b,
    statusLine: T,
    switcher: v,
    switcherEmptyState: S,
    mappingSelect: k,
    applyButton: C,
    actionsMenu: I,
    updateButton: O,
    editCriteriaButton: x,
    removeButton: D,
    creationSection: F,
    categoryList: $,
    saveMappingButton: j,
    cancelMappingButton: R
  } = jL({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), V = iI(t);
  if (!V) return;
  V.appendChild(y), g.hidden = !0, qL({ app: e, fieldset: g, homeContainer: V, registry: Rf });
  const G = RL({
    wallDocument: o,
    initialState: h,
    baseSelectValue: XL
  });
  YL({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: E,
      createButton: b,
      statusLine: T,
      switcher: v,
      switcherEmptyState: S,
      mappingSelect: k,
      applyButton: C,
      actionsMenu: I,
      updateButton: O,
      editCriteriaButton: x,
      removeButton: D,
      creationSection: F,
      categoryList: $,
      saveMappingButton: j,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: Rf
  });
}
s(eI, "enhanceWallConfig");
function tI(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
s(tI, "getWallDocument");
function nI(e) {
  return np(e, "walls");
}
s(nI, "getPersistedWallDocument");
function iI(e) {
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
s(iI, "findMountPoint$1");
const rI = P("wall-criteria"), oI = me("wall-criteria", { logger: rI });
function aI() {
  return oI.run(() => {
    QL();
  });
}
s(aI, "registerWallCriteriaHooks");
aI();
const Ic = /* @__PURE__ */ new Map();
let kc = !1;
const Na = P("socket");
function Wu(e, t) {
  Ic.has(e) && Na.warn("Socket handler already registered; overwriting.", { type: e }), Ic.set(e, t);
}
s(Wu, "registerSocketHandler");
function Oc(e, t) {
  if (!kc) {
    Na.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${N}`, { type: e, payload: t });
}
s(Oc, "emitSocket");
function sI() {
  kc || (game.socket.on(`module.${N}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Ic.get(t);
    i ? i(n) : Na.warn("No socket handler for message type.", { type: t });
  }), kc = !0, Na.info("Socket initialized.", { channel: `module.${N}` }));
}
s(sI, "initializeSocket");
const kp = "tween", Op = "tween-sequence", Ac = "tween-sequence-cancel", ae = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), In = Object.freeze({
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
}), _a = /* @__PURE__ */ new Map(), lI = P("tween.registry");
function ht({ type: e, execute: t, validate: n }) {
  _a.has(e) && lI.warn("Tween type already registered; overwriting.", { type: e }), _a.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
s(ht, "registerTweenType");
function yr(e) {
  return _a.get(e);
}
s(yr, "getTweenType");
function cI(e, t = {}) {
  const n = yr(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
s(cI, "validateTweenEntry");
function Mc() {
  return [..._a.keys()];
}
s(Mc, "listTweenTypes");
const Pi = {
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
  easeInBounce: /* @__PURE__ */ s((e) => 1 - Pi.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ s((e) => e < 0.5 ? (1 - Pi.easeOutBounce(1 - 2 * e)) / 2 : (1 + Pi.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function Re(e) {
  if (e && Pi[e])
    return Pi[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
s(Re, "resolveEasing");
function Gu() {
  return ["linear", "easeInOutCosine", ...Object.keys(Pi)];
}
s(Gu, "listEasingNames");
function Da(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
s(Da, "srgbToLinear");
function Fi(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
s(Fi, "linearToSrgb");
function Hf(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, a = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * a + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * a - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * a + 0.7827717662 * l - 0.808675766 * c
  ];
}
s(Hf, "linearRgbToOklab");
function uI(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
s(uI, "oklabToLinearRgb");
function Pa(e) {
  return [e.r, e.g, e.b];
}
s(Pa, "colorToRgb");
function Ap(e, t, n) {
  const i = /* @__PURE__ */ s((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ s((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
s(Ap, "rgbToHex");
function dI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, a] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = a + (u - a) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
s(dI, "interpolateHsl");
function fI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Pa(e).map(Da), [a, l, c] = Pa(t).map(Da), u = Fi(i + (a - i) * n), d = Fi(r + (l - r) * n), f = Fi(o + (c - o) * n);
  return Ap(u, d, f);
}
s(fI, "interpolateRgb");
function mI(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Pa(e).map(Da), [a, l, c] = Pa(t).map(Da), [u, d, f] = Hf(i, r, o), [h, m, g] = Hf(a, l, c), y = 0.02, E = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let T, v, S;
  if (E < y || b < y)
    T = u + (h - u) * n, v = d + (m - d) * n, S = f + (g - f) * n;
  else {
    const O = Math.atan2(f, d);
    let D = Math.atan2(g, m) - O;
    D > Math.PI && (D -= 2 * Math.PI), D < -Math.PI && (D += 2 * Math.PI), T = u + (h - u) * n;
    const F = E + (b - E) * n, $ = O + D * n;
    v = F * Math.cos($), S = F * Math.sin($);
  }
  const [k, C, I] = uI(T, v, S);
  return Ap(Fi(k), Fi(C), Fi(I));
}
s(mI, "interpolateOklch");
const xc = {
  hsl: dI,
  rgb: fI,
  oklch: mI
};
function zu(e = "hsl") {
  return xc[e] ?? xc.hsl;
}
s(zu, "getInterpolator");
function nr() {
  return Object.keys(xc);
}
s(nr, "listInterpolationModes");
const Bf = P("tween.executor.light-color");
function hI(e) {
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
  if (e.mode && !nr().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${nr().join(", ")}`
    );
}
s(hI, "validate$7");
async function gI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: a, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return Bf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = Re(d), y = o != null, E = a != null, b = y ? zu(l) : null, T = y ? i.fromString(o) : null;
  if (y && !T.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function v(k) {
    var V, G;
    if (m != null && m.aborted) return !1;
    const C = await fromUuid(k);
    if (!C) return !1;
    const I = C.object;
    if (!I) return !1;
    let O;
    if (y) {
      const q = (V = C.config) == null ? void 0 : V.color;
      q != null && q.valid || Bf.warn("Source color invalid; using white.", { id: k }), O = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const x = E ? ((G = C._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, D = { t: 0 }, F = `ambient-hue-tween:${k}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const $ = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, j = /* @__PURE__ */ s((q) => {
      const B = {};
      y && (B.color = b(O, T, q)), E && (B.alpha = x + (a - x) * q), C.updateSource({ config: B }), I.initializeLightSource();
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
      y && (q.color = T.toHTML()), E && (q.alpha = a), C.updateSource({ config: q }), I.initializeLightSource();
    }
    if (f && R !== !1 && C.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      y && (q.color = O.toHTML(), B["config.color"] = T.toHTML()), E && (q.alpha = x, B["config.alpha"] = a), C.updateSource({ config: q }), await C.update(B);
    }
    return R !== !1;
  }
  return s(v, "animateOne"), (await Promise.all(c.map(v))).every(Boolean);
}
s(gI, "execute$7");
function pI() {
  ht({ type: "light-color", execute: gI, validate: hI });
}
s(pI, "registerLightColorTween");
const yI = P("tween.executor.light-state"), Qt = /* @__PURE__ */ new WeakMap();
function bI(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
s(bI, "validate$6");
async function vI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return yI.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: a = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = Re(l);
  async function h(g) {
    var C, I, O, x;
    if (d != null && d.aborted) return !1;
    const y = await fromUuid(g);
    if (!y) return !1;
    const E = y.object;
    if (!E) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const T = Qt.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((C = y._source.config) == null ? void 0 : C.alpha) ?? 0.5
    };
    if (Qt.set(y, T), _(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(T)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(I = y._source.config) == null ? void 0 : I.alpha}`), r && !T.hidden || !r && T.hidden)
      return Qt.delete(y), !0;
    const v = T.alpha, S = typeof u == "number" ? Math.max(0, Math.min(a, Date.now() - u)) : 0, k = /* @__PURE__ */ s((D) => {
      y.updateSource({ config: { alpha: D } }), E.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), E.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const D = { t: 0 };
      S > 0 && (D.t = S / a, k(v * D.t));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ s(() => k(v * D.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: v } }), await y.update({ hidden: !1 }), _(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(O = y._source.config) == null ? void 0 : O.alpha}`), Qt.delete(y)) : F === !1 || Qt.delete(y), F !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: T.alpha } }), E.initializeLightSource();
      const D = { t: 0 };
      S > 0 && (D.t = S / a, k(v * (1 - D.t)));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: S,
          ontick: /* @__PURE__ */ s(() => k(v * (1 - D.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: v } }), E.initializeLightSource(), _(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(x = y._source.config) == null ? void 0 : x.alpha}`), Qt.delete(y)) : F === !1 || (y.updateSource({ hidden: !0, config: { alpha: v } }), E.initializeLightSource(), Qt.delete(y)), F !== !1;
    }
  }
  return s(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
s(vI, "execute$6");
function EI() {
  ht({ type: "light-state", execute: vI, validate: bI });
}
s(EI, "registerLightStateTween");
const qf = P("tween.executor.tile-prop");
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
    return qf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: l = 2e3,
    easing: c = "easeInOutCosine",
    commit: u = !0,
    startEpochMS: d = null,
    signal: f = null
  } = t, h = Re(c);
  async function m(y) {
    if (f != null && f.aborted) return !1;
    const E = await fromUuid(y);
    if (!E) return !1;
    const b = E.object;
    if (!b) return !1;
    const T = foundry.utils.getProperty(E._source, r);
    if (typeof T != "number")
      return qf.warn("Source value is not numeric; skipping.", {
        id: y,
        attribute: r,
        sourceType: typeof T
      }), !1;
    const v = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(v), f && f.addEventListener("abort", () => {
      n.terminateAnimation(v);
    }, { once: !0 });
    const S = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, k = /* @__PURE__ */ s((O) => {
      const x = T + (o - T) * O;
      E.updateSource(foundry.utils.expandObject({ [r]: x })), b.refresh();
    }, "applyFrame"), C = { t: 0 };
    S > 0 && (C.t = S / l, k(C.t));
    const I = await n.animate(
      [{ parent: C, attribute: "t", to: 1 }],
      {
        name: v,
        duration: l,
        easing: h,
        time: S,
        ontick: /* @__PURE__ */ s(() => k(C.t), "ontick")
      }
    );
    if (I !== !1) {
      if (f != null && f.aborted) return !1;
      E.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && I !== !1 && E.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      E.updateSource(foundry.utils.expandObject({ [r]: T })), await E.update({ [r]: o });
    }
    return I !== !1;
  }
  return s(m, "animateOne"), (await Promise.all(a.map(m))).every(Boolean);
}
s(el, "execute$5");
function TI() {
  ht({ type: "tile-prop", execute: el, validate: Zs });
}
s(TI, "registerTilePropTween");
const Uf = P("tween.executor.particles-prop");
function SI(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
s(SI, "validate$4");
async function CI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: a = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return Uf.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return Uf.warn("Current particle property value is not numeric; skipping.", {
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
  const E = await n.animate(
    [{ parent: y, attribute: "t", to: 1 }],
    {
      name: h,
      duration: o,
      easing: f,
      time: m,
      ontick: /* @__PURE__ */ s(() => g(y.t), "ontick")
    }
  );
  if (E !== !1) {
    if (c != null && c.aborted) return !1;
    u[i] = r;
  }
  return E !== !1;
}
s(CI, "execute$4");
function wI() {
  ht({ type: "particles-prop", execute: CI, validate: SI });
}
s(wI, "registerParticlesPropTween");
function Yu(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== ae.ABORT && e.errorPolicy !== ae.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  Mp(e.timeline, "timeline", 0);
}
s(Yu, "validateSequenceJSON");
function Mp(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      LI(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      II(r, o);
      continue;
    }
    if (r.await !== void 0) {
      kI(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      OI(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      AI(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
s(Mp, "validateSegmentsJSON");
function LI(e, t) {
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
s(LI, "validateStepSegmentJSON");
function II(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
s(II, "validateDelaySegmentJSON");
function kI(e, t) {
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
s(kI, "validateAwaitSegmentJSON");
function OI(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
s(OI, "validateEmitSegmentJSON");
function AI(e, t, n) {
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
    Mp(a, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
s(AI, "validateParallelSegmentJSON");
function xp(e) {
  Yu(e), Np(e.timeline, "timeline");
}
s(xp, "validateSequenceSemantics");
function Np(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const a = i[o];
        try {
          cI(a.type, a.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        Np(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
s(Np, "validateSegmentsSemantics");
var on, Qr, Zr, eo, to, no, Bi;
const _d = class _d {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    A(this, on);
    A(this, Qr);
    A(this, Zr);
    A(this, eo);
    A(this, to);
    A(this, no, !1);
    A(this, Bi, null);
    L(this, on, t), L(this, eo, new Promise((n) => {
      L(this, Qr, n);
    })), L(this, to, new Promise((n) => {
      L(this, Zr, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, eo);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, to);
  }
  /** @returns {boolean} */
  get cancelled() {
    return p(this, on).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return p(this, on).signal;
  }
  /** @returns {string} */
  get status() {
    return p(this, Bi) ? p(this, Bi).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    p(this, on).signal.aborted || p(this, on).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (p(this, no)) return;
    L(this, no, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    L(this, Bi, n), p(this, Qr).call(this, n.status === "completed"), p(this, Zr).call(this, n);
  }
};
on = new WeakMap(), Qr = new WeakMap(), Zr = new WeakMap(), eo = new WeakMap(), to = new WeakMap(), no = new WeakMap(), Bi = new WeakMap(), s(_d, "TimelineHandle");
let Nc = _d;
var Yn, qi, Kn;
const Dd = class Dd {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    A(this, Yn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    A(this, qi, /* @__PURE__ */ new Set());
    A(this, Kn, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (p(this, Kn)) return () => {
    };
    let i = p(this, Yn).get(t);
    return i || (i = /* @__PURE__ */ new Set(), p(this, Yn).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (p(this, Kn)) return;
    p(this, qi).add(t);
    const n = p(this, Yn).get(t);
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
    return p(this, Kn) ? Promise.reject(new Error("EventBus destroyed")) : p(this, qi).has(t) ? Promise.resolve() : new Promise((i, r) => {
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
    L(this, Kn, !0), p(this, Yn).clear(), p(this, qi).clear();
  }
};
Yn = new WeakMap(), qi = new WeakMap(), Kn = new WeakMap(), s(Dd, "EventBus");
let _c = Dd;
var we, an, io, ro;
const Pd = class Pd {
  constructor(t) {
    A(this, we);
    A(this, an, []);
    A(this, io, null);
    A(this, ro, null);
    L(this, we, t);
  }
  /**
   * Add a tween entry to this step.
   * @param {string} type Registered tween type name.
   * @param {object} params Type-specific parameters.
   * @param {object} [opts] Options such as durationMS and easing.
   * @returns {StepBuilder}
   */
  add(t, n, i) {
    return p(this, an).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget.
   * @returns {StepBuilder}
   */
  detach() {
    if (p(this, an).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return p(this, an)[p(this, an).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  before(t) {
    return L(this, io, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return L(this, ro, t), this;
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
      entries: p(this, an),
      before: p(this, io),
      after: p(this, ro)
    };
  }
};
we = new WeakMap(), an = new WeakMap(), io = new WeakMap(), ro = new WeakMap(), s(Pd, "StepBuilder");
let Dc = Pd;
const _p = /* @__PURE__ */ new Map();
function tl(e, t) {
  _p.set(e, t);
}
s(tl, "registerAwaitProvider");
function Dp(e, t) {
  const n = _p.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
s(Dp, "createAwaitPromise");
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
function MI({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = yr(e.type);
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
s(MI, "createTimelineEntryPromise");
function Je(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: In.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
s(Je, "cancelledTimelineOutcome");
function Dn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: In.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
s(Dn, "failedTimelineOutcome");
function jf(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
s(jf, "drainDetachedTimelinePromises");
const xI = P("tween.timeline.hooks");
async function NI(e, t, n, { errorPolicy: i = ae.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Dn(r, t, n ?? void 0);
    return i === ae.CONTINUE && xI.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
s(NI, "runTimelineHook");
function _I({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = ae.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: a, overflow: l } = e, c = o.length, u = a === "all" ? c : a === "any" ? 1 : a, d = o.map(() => DI(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((y) => {
    let E = !1;
    const b = /* @__PURE__ */ s(() => {
      if (E) return;
      if (f >= u) {
        E = !0, T(), y(null);
        return;
      }
      const v = c - f - h;
      if (f + v >= u) return;
      E = !0, T();
      const S = FI(u, f, h);
      i === ae.ABORT ? y(S) : (t.errors.push(S), t.errors.push(...$I(m)), y(null));
    }, "checkJoin"), T = /* @__PURE__ */ s(() => {
      l === "cancel" && RI(d, m), HI(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((v, S) => {
      const k = PI(t, d[S].signal, n);
      return r(v, k).then((C) => {
        C ? (m[S] = C, (C.status !== In.CANCELLED || !d[S].signal.aborted) && h++) : (m[S] = { status: In.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      E = !0, y(Je(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      E || (E = !0, y(Je(t.signal.reason)));
    }, { once: !0 });
  });
}
s(_I, "executeParallelTimelineSegment");
function DI(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
s(DI, "createBranchAbortController");
function PI(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
s(PI, "createBranchContext");
function FI(e, t, n) {
  return Dn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    lt.PARALLEL
  );
}
s(FI, "buildImpossibleJoinFailure");
function $I(e) {
  return e.filter((t) => t && t.status === In.FAILED);
}
s($I, "getFailedBranchResults");
function RI(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
s(RI, "abortUnfinishedBranches");
function HI(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
s(HI, "detachUnfinishedBranches");
function Vf(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
s(Vf, "cancellableDelay");
function BI(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ s(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
s(BI, "waitForStepPromises");
const Ll = P("tween.timeline");
var oo, Le, ao, fe, Fc, Pp, Fp, $p, Rp, Hp, ca;
const Fd = class Fd {
  constructor({ segments: t, errorPolicy: n = ae.ABORT, beforeAll: i = null } = {}) {
    A(this, fe);
    A(this, oo);
    A(this, Le);
    A(this, ao);
    L(this, oo, Array.isArray(t) ? t : []), L(this, Le, n), L(this, ao, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Je(n.signal.reason);
      const i = await M(this, fe, ca).call(this, p(this, ao), lt.BEFORE_ALL, null);
      if (i) {
        if (p(this, Le) === ae.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, fe, Fc).call(this, p(this, oo), n);
      if (r)
        return jf(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const a of o)
          if (a.status === "rejected") {
            const l = Dn(a.reason, lt.ENTRY);
            if (p(this, Le) === ae.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Je(n.signal.reason) : {
        status: In.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return jf(n.detachedPromises), n.signal.aborted ? Je(n.signal.reason) : (Ll.error("Timeline execution failed.", i), Dn(i, lt.RUNTIME));
    }
  }
};
oo = new WeakMap(), Le = new WeakMap(), ao = new WeakMap(), fe = new WeakSet(), Fc = /* @__PURE__ */ s(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Je(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, fe, Pp).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, fe, Fp).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, fe, $p).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, fe, Hp).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const a = await M(this, fe, Rp).call(this, o, n, i, r);
    if (a != null && a.status) return a;
    r += (a == null ? void 0 : a.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), Pp = /* @__PURE__ */ s(async function(t, n) {
  try {
    return await Vf(t.ms, n.signal), null;
  } catch {
    return Je(n.signal.reason);
  }
}, "#executeDelaySegment"), Fp = /* @__PURE__ */ s(async function(t, n) {
  try {
    let i = Dp(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      Vf(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Je(n.signal.reason);
    const r = Dn(i, lt.AWAIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), $p = /* @__PURE__ */ s(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Dn(i, lt.EMIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), Rp = /* @__PURE__ */ s(async function(t, n, i, r) {
  const { entries: o, before: a, after: l } = t.data, c = await M(this, fe, ca).call(this, a, lt.BEFORE_STEP, i);
  if (c)
    return p(this, Le) === ae.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Je(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = MI({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Dn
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
  const f = await BI(u, n.signal);
  if (f === null) return Je(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (p(this, Le) === ae.ABORT) return m.failure;
      n.errors.push(m.failure), Ll.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, fe, ca).call(this, l, lt.AFTER_STEP, i);
  if (h) {
    if (p(this, Le) === ae.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Je(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), Hp = /* @__PURE__ */ s(async function(t, n, i = 0) {
  return _I({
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
ca = /* @__PURE__ */ s(function(t, n, i) {
  return NI(t, n, i, { errorPolicy: p(this, Le) });
}, "#runHook"), s(Fd, "TimelineExecutionController");
let Pc = Fd;
const Oi = /* @__PURE__ */ new Map();
function qI(e, t) {
  const n = Oi.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Oi.set(e, t), t.finished.then(() => {
    Oi.get(e) === t && Oi.delete(e);
  });
}
s(qI, "registerTimeline");
function Bp(e) {
  const t = Oi.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
s(Bp, "cancelTimeline");
function UI(e) {
  return Oi.get(e);
}
s(UI, "getTimeline");
function qp(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => qp(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(jI(n.data.entries));
  return t;
}
s(qp, "serializeTimelineSegments");
function jI(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
s(jI, "serializeStepEntries");
function VI(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return WI({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((a) => {
    const l = n();
    return a(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
s(VI, "buildParallelSegment");
function WI({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
s(WI, "validateParallelOptions");
function GI(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
s(GI, "createTimelineAbortController");
function zI(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: a
}) {
  if (e.status === In.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === In.CANCELLED) {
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
s(zI, "notifyTimelineRunOutcome");
var tt, Jn, nt, sn, so, lo, co, uo, it, _t;
const xs = class xs {
  constructor() {
    A(this, it);
    A(this, tt, null);
    A(this, Jn, ae.ABORT);
    A(this, nt, []);
    A(this, sn, null);
    A(this, so, null);
    A(this, lo, null);
    A(this, co, null);
    A(this, uo, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return L(this, tt, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== ae.ABORT && t !== ae.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return L(this, Jn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return M(this, it, _t).call(this), L(this, sn, new Dc(this)), p(this, sn);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, it, _t).call(this), p(this, nt).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, it, _t).call(this), p(this, nt).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, it, _t).call(this), p(this, nt).push({ kind: "emit", signal: t }), this;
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
    return M(this, it, _t).call(this), p(this, nt).push(VI(t, n, {
      createTimeline: /* @__PURE__ */ s(() => new xs(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return L(this, so, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return L(this, lo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return L(this, co, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return L(this, uo, t), this;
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
    M(this, it, _t).call(this);
    const n = GI(t.signal), i = new Nc(n);
    p(this, tt) && qI(p(this, tt), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, a = t.startEpochMS ?? Date.now();
    r && p(this, tt) && Oc(Op, {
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
      errorPolicy: p(this, Jn),
      beforeAll: p(this, so)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), zI(d, {
        broadcast: r,
        name: p(this, tt),
        onComplete: p(this, lo),
        onCancel: p(this, co),
        onError: p(this, uo),
        emitSocket: Oc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, it, _t).call(this);
    const t = { timeline: qp(p(this, nt)) };
    return p(this, tt) && (t.name = p(this, tt)), p(this, Jn) !== ae.ABORT && (t.errorPolicy = p(this, Jn)), t;
  }
  get _segmentsForBranch() {
    return p(this, nt);
  }
  _finalizeCurrentStepForBranch() {
    M(this, it, _t).call(this);
  }
};
tt = new WeakMap(), Jn = new WeakMap(), nt = new WeakMap(), sn = new WeakMap(), so = new WeakMap(), lo = new WeakMap(), co = new WeakMap(), uo = new WeakMap(), it = new WeakSet(), _t = /* @__PURE__ */ s(function() {
  p(this, sn) && (p(this, nt).push({ kind: "step", data: p(this, sn).finalize() }), L(this, sn, null));
}, "#finalizeCurrentStep"), s(xs, "TweenTimeline");
let Fa = xs;
function Ku(e, t = {}) {
  Yu(e), t.validateSemantics && xp(e);
  const n = new Fa();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Up(e.timeline, n), n;
}
s(Ku, "compileSequence");
function Up(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (a) => Up(o, a));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
s(Up, "compileSegments");
function YI(e) {
  Yu(e), xp(e);
}
s(YI, "validate$3");
async function KI(e, t = {}) {
  return Ku(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
s(KI, "execute$3");
function JI() {
  ht({ type: "sequence", execute: KI, validate: YI });
}
s(JI, "registerSequenceTween");
function XI(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
s(XI, "validate$2");
async function QI(e, t = {}) {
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
s(QI, "execute$2");
function ZI() {
  ht({ type: "camera-pan", execute: QI, validate: XI });
}
s(ZI, "registerCameraPanTween");
const Wf = P("tween.executor.tile-tint");
function e0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !nr().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${nr().join(", ")}`
    );
}
s(e0, "validate$1");
async function t0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: a = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return Wf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = Re(u), g = zu(a), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function E(T) {
    var j, R;
    if (h != null && h.aborted) return !1;
    const v = await fromUuid(T);
    if (!v) return !1;
    const S = v.object;
    if (!S) return !1;
    const k = ((R = (j = v._source) == null ? void 0 : j.texture) == null ? void 0 : R.tint) ?? "#ffffff", C = i.fromString(k);
    C.valid || Wf.warn("Source tint invalid; using white.", { id: T, sourceTint: k });
    const I = C.valid ? C : i.fromString("#ffffff"), O = { t: 0 }, x = `tile-tint-tween:${T}`;
    n.terminateAnimation(x), h && h.addEventListener("abort", () => {
      n.terminateAnimation(x);
    }, { once: !0 });
    const D = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ s((V) => {
      const G = g(I, y, V);
      v.updateSource({ texture: { tint: G } }), S.refresh();
    }, "applyFrame");
    D > 0 && (O.t = D / c, F(O.t));
    const $ = await n.animate(
      [{ parent: O, attribute: "t", to: 1 }],
      {
        name: x,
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
      v.updateSource({ texture: { tint: I.toHTML() } }), await v.update({ "texture.tint": y.toHTML() });
    }
    return $ !== !1;
  }
  return s(E, "animateOne"), (await Promise.all(l.map(E))).every(Boolean);
}
s(t0, "execute$1");
function n0() {
  ht({ type: "tile-tint", execute: t0, validate: e0 });
}
s(n0, "registerTileTintTween");
function i0(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
s(i0, "validate");
async function r0(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: a, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, y = Re(f), E = o * r, b = a * r, T = l - E / 2, v = c - b / 2;
  async function S(C) {
    if (g != null && g.aborted) return !1;
    const I = await fromUuid(C);
    if (!I) return !1;
    const O = I.object;
    if (!O) return !1;
    const x = I._source.width, D = I._source.height, F = I._source.x, $ = I._source.y, j = `tile-scale-tween:${C}`;
    n.terminateAnimation(j), g && g.addEventListener("abort", () => {
      n.terminateAnimation(j);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, V = /* @__PURE__ */ s((B) => {
      const le = x + (E - x) * B, Z = D + (b - D) * B, ce = F + (T - F) * B, ie = $ + (v - $) * B;
      I.updateSource({ width: le, height: Z, x: ce, y: ie }), O.refresh();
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
      I.updateSource({ width: E, height: b, x: T, y: v }), O.refresh();
    }
    if (h && q !== !1 && I.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      I.updateSource({ width: x, height: D, x: F, y: $ }), await I.update({ width: E, height: b, x: T, y: v });
    }
    return q !== !1;
  }
  return s(S, "animateOne"), (await Promise.all(u.map(S))).every(Boolean);
}
s(r0, "execute");
function o0() {
  ht({ type: "tile-scale", execute: r0, validate: i0 });
}
s(o0, "registerTileScaleTween");
const a0 = P("tween.dispatcher");
async function s0(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = yr(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${Mc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: a = !0 } = n, l = Date.now();
  return Oc(kp, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: a, startEpochMS: l });
}
s(s0, "dispatchTween");
function l0(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: a } = e ?? {}, l = yr(t);
  if (!l) {
    a0.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: a ?? !1,
    startEpochMS: o
  });
}
s(l0, "handleTweenSocketMessage");
const $a = P("tween"), c0 = me("tween", { logger: $a });
pI();
EI();
TI();
wI();
JI();
ZI();
n0();
o0();
ht({ type: "token-prop", execute: el, validate: Zs });
ht({ type: "drawing-prop", execute: el, validate: Zs });
ht({ type: "sound-prop", execute: el, validate: Zs });
Wu(kp, l0);
Wu(Op, u0);
Wu(Ac, d0);
function u0(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    $a.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    Ku(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    $a.error("Failed to run received tween sequence.", i);
  }
}
s(u0, "handleSequenceSocketMessage");
function d0(e) {
  const { name: t } = e ?? {};
  t && Bp(t);
}
s(d0, "handleSequenceCancelMessage");
function f0() {
  return c0.run(() => {
    Hooks.once("ready", () => {
      sI();
      const e = game.modules.get(N);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: s0,
        types: Mc,
        Timeline: Fa,
        ErrorPolicy: ae,
        compileSequence: Ku,
        cancelTimeline: Bp,
        getTimeline: UI
      }, $a.info("Tween API registered.", { types: Mc() });
    });
  });
}
s(f0, "registerTweenHooks");
f0();
const m0 = P("cinematic.state-allowlist"), h0 = {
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
}, g0 = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function Gf(e) {
  return h0[e] ?? null;
}
s(Gf, "getAllowedStateProps");
function Il(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : m0.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
s(Il, "filterOverrides");
const zf = P("cinematic.state-controller");
function p0(e, t) {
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
s(p0, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, a] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = Il(a, g0, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = Gf(d);
          if (!f) {
            zf.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = Il(a, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = Gf(c);
        if (!u) {
          zf.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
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
function ir(e, t) {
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
s(ir, "refreshPerceptionIfNeeded");
const Fr = /* @__PURE__ */ new Map();
let y0 = 0;
const Hn = P("cinematic.sound");
async function b0(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    Hn.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const a = t || `__auto_${++y0}`, l = {
    src: n,
    autoplay: !0,
    loop: r,
    volume: i
  };
  let c = null;
  try {
    typeof ((d = (u = foundry == null ? void 0 : foundry.audio) == null ? void 0 : u.AudioHelper) == null ? void 0 : d.play) == "function" ? c = await foundry.audio.AudioHelper.play(l, !1) : typeof ((h = (f = game == null ? void 0 : game.audio) == null ? void 0 : f.constructor) == null ? void 0 : h.play) == "function" ? c = await game.audio.constructor.play(l, !1) : typeof ((m = game == null ? void 0 : game.audio) == null ? void 0 : m.play) == "function" && (c = await game.audio.play(l, !1));
  } catch (g) {
    Hn.error("Failed to play local cinematic sound.", g, { src: n });
    return;
  }
  if (!c) {
    Hn.warn("Audio helper unavailable for local cinematic sound.", { src: n });
    return;
  }
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), Fr.set(a, { sound: c, config: e }), Hn.debug("Playing local cinematic sound.", { src: n, soundId: a, loop: r, volume: i });
}
s(b0, "playLocalSound");
function $c(e) {
  var i, r;
  const t = Fr.get(e);
  if (!t) {
    Hn.warn("No active cinematic sound for id.", { id: e });
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, a;
      return (a = (o = t.sound).stop) == null ? void 0 : a.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    Hn.warn("Error stopping cinematic sound.", { id: e, error: o });
  }
  Fr.delete(e);
}
s($c, "stopCinematicSound");
function v0() {
  var e, t;
  for (const [n, i] of Fr)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      Hn.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Fr.clear();
}
s(v0, "stopAllCinematicSounds");
const E0 = P("cinematic.tween-compiler"), T0 = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, S0 = /* @__PURE__ */ new Set(["easing"]), C0 = /* @__PURE__ */ new Set(["type", "target"]);
function w0(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
s(w0, "resolveTweenTargetParams");
function jp(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return E0.warn("Tween entry missing type; skipping."), null;
  const o = w0(i, t);
  if (o === null) return null;
  const a = { ...o }, l = {}, c = T0[n];
  for (const [u, d] of Object.entries(r))
    C0.has(u) || (S0.has(u) ? l[u] = d : (c != null && c.has(u), a[u] = d));
  return { type: n, params: a, opts: l };
}
s(jp, "compileTween");
const kn = P("cinematic.timeline-compiler");
function L0(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: a } = i, l = new n().name(a ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw kn.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), Wp(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
s(L0, "buildTimeline");
function Vp(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            be(r.before, t), ir(r.before, t);
          } catch (o) {
            kn.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            be(r.after, t), ir(r.after, t);
          } catch (o) {
            kn.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && Vp(r.parallel.branches, t);
      }
}
s(Vp, "applyParallelStatesForSkip");
function Wp(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let a = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && a < r) continue;
      I0(l.sound, t);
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
        Vp(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => Wp(d, f, n));
      t.parallel(u, {
        join: c.join ?? "all",
        overflow: c.overflow ?? "detach"
      });
      continue;
    }
    if (!l.tweens || !Array.isArray(l.tweens)) {
      kn.warn("Timeline entry has no tweens array; skipping.");
      continue;
    }
    if (a++, r != null && a < r) {
      k0(l, n);
      continue;
    }
    O0(l, t, n, a, o);
  }
}
s(Wp, "compileCinematicEntries");
function I0(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    b0(e);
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
s(I0, "compileSoundEntry");
function k0(e, t) {
  if (e.before)
    try {
      be(e.before, t), ir(e.before, t);
    } catch (n) {
      kn.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      be(e.after, t), ir(e.after, t);
    } catch (n) {
      kn.warn("Error applying skipped step.after.", { error: n });
    }
}
s(k0, "applySkippedStepState");
function O0(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var l;
    try {
      be(e.before, n), ir(e.before, n);
    } catch (c) {
      throw kn.error("Error in step.before callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
  const a = e.duration ?? 500;
  for (const l of e.tweens) {
    const c = jp(l, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: a });
  }
  o.after(() => {
    var l;
    try {
      e.after && (be(e.after, n), ir(e.after, n)), r == null || r(i);
    } catch (c) {
      throw kn.error("Error in step.after callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
}
s(O0, "compileTweenStep");
const A0 = ["tag", "tag-all", "id", "tags-any", "tags-all"], M0 = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function Ju(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of A0)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = M0.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
s(Ju, "parseSelector");
function x0(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
s(x0, "buildSelector");
function Gp(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
s(Gp, "buildTagSelector");
const Xu = P("placeable-picker.resolver");
function nl(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
s(nl, "normalizePlaceable");
function zp() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
s(zp, "getTaggerAPI");
function On(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = Ju(e);
  switch (i.type) {
    case "special":
      return N0(i.value);
    case "tag":
      return Yf(i.value, n);
    case "tag-all":
      return Yf(i.value, n);
    case "id":
      return _0(i.value, n);
    case "tags-any":
      return Kf(i.value, n, !0);
    case "tags-all":
      return Kf(i.value, n, !1);
    case "uuid":
      return D0(i.value);
    default:
      return null;
  }
}
s(On, "resolveSelector");
function N0(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return Xu.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
s(N0, "resolveSpecial");
function Yf(e, t, n) {
  const i = zp();
  if (!i)
    return Xu.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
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
s(Yf, "resolveTag");
function _0(e, t) {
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
s(_0, "resolveById");
function Kf(e, t, n) {
  const i = zp();
  if (!i)
    return Xu.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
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
s(Kf, "resolveMultiTag");
function D0(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = nl(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
s(D0, "resolveUUID");
function P0(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
s(P0, "mergeStateMapInto");
function F0(e) {
  const t = {}, n = /* @__PURE__ */ s((i) => P0(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && Rc(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && Rc(e.timeline, t, n);
  return t;
}
s(F0, "gatherAllStateMaps");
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
function $0(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && Zt(e.setup, t), e.landing && Zt(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && Zt(i.setup, t), i.landing && Zt(i.landing, t), i.timeline && Hc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && Zt(e.setup, t), e.landing && Zt(e.landing, t), e.timeline && Hc(e.timeline, t);
  return t;
}
s($0, "collectTargetSelectors");
function Zt(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
s(Zt, "addStateSelectors");
function Hc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          Hc(r, t);
        continue;
      }
      if (i.before && Zt(i.before, t), i.after && Zt(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
s(Hc, "collectSelectorsFromEntries");
function R0(e) {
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
s(R0, "adaptResolvedCinematicTarget");
function Qu(e, {
  collectSelectors: t = $0,
  resolve: n = On,
  logger: i = console,
  moduleId: r = N
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), a = [];
  for (const c of t(e)) {
    const u = R0(n(c));
    u ? o.set(c, u) : a.push(c);
  }
  return a.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${a.length} unresolved target(s): ${a.join(", ")}`)), { targets: o, unresolved: a };
}
s(Qu, "resolveAllTargets");
function Ai(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
s(Ai, "validateCinematicStateMap");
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
      if (Ai(a.before, `${l}.before`, i), Ai(a.after, `${l}.after`, i), a.tweens)
        for (let c = 0; c < a.tweens.length; c++)
          H0(a.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
s(Bc, "validateCinematicEntries");
function H0(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = yr(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = jp(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
s(H0, "validateCinematicTween");
function B0(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    q0(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      Ai(r.setup, `${o}.setup`, n), Ai(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Bc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    Ai(e.setup, "setup", n), Ai(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Bc(e.timeline, "timeline", t, n);
  return n;
}
s(B0, "validateCinematicDeep");
function q0(e, t) {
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
s(q0, "validateSegmentGraph");
function U0(e, { resolveTargets: t = Qu, validate: n = B0 } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((a) => ({ path: "targets", level: "warn", message: `Unresolved target: "${a}"` })),
    ...o
  ];
}
s(U0, "collectCinematicValidationIssues");
function j0(e, { escape: t = Ot } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
s(j0, "buildCinematicValidationDialogContent");
function V0({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = U0
} = {}) {
  var a;
  const o = i(e);
  return o.length === 0 ? ((a = n == null ? void 0 : n.info) == null || a.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: j0(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
s(V0, "validateCinematicFromEditor");
async function W0({ DialogClass: e = globalThis.Dialog } = {}) {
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
s(W0, "promptUnsavedChangesAction");
async function G0({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await W0({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
s(G0, "resolveCinematicEditorClose");
async function z0({ DialogClass: e = globalThis.Dialog } = {}) {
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
s(z0, "promptExternalChangesAction");
async function Y0({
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
    const d = await z0({ DialogClass: r });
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
    return (c = a == null ? void 0 : a.error) == null || c.call(a, `${N} | Cinematic save failed`, d), (u = o == null ? void 0 : o.error) == null || u.call(o, "Failed to save cinematic data."), { status: "failed", state: t, error: d };
  }
}
s(Y0, "saveCinematicFromEditor");
async function K0({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, N))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
s(K0, "playCinematicFromEditor");
async function J0({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, N))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
s(J0, "resetCinematicTrackingFromEditor");
async function X0({
  data: e,
  clipboard: t = ((o) => (o = globalThis.navigator) == null ? void 0 : o.clipboard)(),
  DialogClass: n = globalThis.Dialog,
  notifications: i = ((a) => (a = globalThis.ui) == null ? void 0 : a.notifications)(),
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
s(X0, "exportCinematicJsonFromEditor");
const Tn = 40, $r = 24, Rr = 50, Jf = 50, qc = 60, Ra = 10, kl = 16, Q0 = 40, Z0 = 20, ek = 90, Xf = 70, Qf = 8, Zf = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], Yp = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, tk = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function em(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
s(em, "soundIdFromPath");
function tm(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
s(tm, "loadAudioDurationMs");
const Kp = "cinematic-editor__segment-node--playing", Jp = "cinematic-editor__segment-node--gate-waiting";
function Zu(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
s(Zu, "listSegmentNodes");
function nk(e, t) {
  return Zu(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
s(nk, "findSegmentNode");
function nm(e, t) {
  var n;
  for (const i of Zu(e))
    i.classList.toggle(Kp, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
s(nm, "markPlayingSegment");
function im(e, t, n) {
  var i;
  (i = nk(e, t)) == null || i.classList.toggle(Jp, n);
}
s(im, "setSegmentGateWaiting");
function ik(e) {
  for (const t of Zu(e))
    t.classList.remove(Kp, Jp);
}
s(ik, "clearPlaybackSegmentClasses");
var rt, Xn, ln, ot, Qn, fo, cn, Ui, mo, It, jc, kr;
const $d = class $d {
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
    A(this, It);
    A(this, rt, null);
    A(this, Xn, null);
    A(this, ln, null);
    A(this, ot);
    A(this, Qn);
    A(this, fo);
    A(this, cn);
    A(this, Ui);
    A(this, mo);
    L(this, ot, t), L(this, Qn, n), L(this, fo, i), L(this, cn, r), L(this, Ui, o), L(this, mo, a);
  }
  restoreAfterRender() {
    var i;
    if (!p(this, Xn) || (nm(p(this, ot).call(this), p(this, Xn)), ((i = p(this, rt)) == null ? void 0 : i.segmentName) !== p(this, Qn).call(this))) return;
    const t = p(this, cn).call(this) - p(this, rt).startTime;
    p(this, rt).durationMs - t > 0 && M(this, It, jc).call(this, p(this, rt).durationMs, p(this, rt).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        L(this, Xn, t.segmentName), t.segmentName !== p(this, Qn).call(this) ? (n = p(this, fo)) == null || n.call(this, t.segmentName) : nm(p(this, ot).call(this), t.segmentName);
        break;
      case "gate-wait":
        im(p(this, ot).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        im(p(this, ot).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        L(this, rt, { segmentName: t.segmentName, startTime: p(this, cn).call(this), durationMs: t.durationMs }), t.segmentName === p(this, Qn).call(this) && M(this, It, jc).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, It, kr).call(this), L(this, rt, null);
        break;
      case "playback-end":
        M(this, It, kr).call(this), L(this, rt, null), L(this, Xn, null), ik(p(this, ot).call(this));
        break;
    }
  }
  dispose() {
    M(this, It, kr).call(this);
  }
};
rt = new WeakMap(), Xn = new WeakMap(), ln = new WeakMap(), ot = new WeakMap(), Qn = new WeakMap(), fo = new WeakMap(), cn = new WeakMap(), Ui = new WeakMap(), mo = new WeakMap(), It = new WeakSet(), jc = /* @__PURE__ */ s(function(t, n = null) {
  var u, d;
  M(this, It, kr).call(this);
  const i = p(this, ot).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const a = n ?? p(this, cn).call(this), l = o.scrollWidth, c = /* @__PURE__ */ s(() => {
    const f = p(this, cn).call(this) - a, h = Math.min(f / t, 1), m = Rr + h * (l - Rr);
    r.style.left = `${m}px`, h < 1 && L(this, ln, p(this, Ui).call(this, c));
  }, "tick");
  L(this, ln, p(this, Ui).call(this, c));
}, "#startCursorAnimation"), kr = /* @__PURE__ */ s(function() {
  var n, i;
  p(this, ln) && (p(this, mo).call(this, p(this, ln)), L(this, ln, null));
  const t = (i = (n = p(this, ot).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), s($d, "CinematicEditorPlaybackController");
let Uc = $d;
var Zn, ho, go, ji;
const Rd = class Rd {
  constructor({
    getApi: t = /* @__PURE__ */ s(() => {
      var r, o, a, l, c;
      return (c = (l = (a = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : a.call(o, N)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    A(this, Zn, null);
    A(this, ho);
    A(this, go);
    A(this, ji);
    L(this, ho, t), L(this, go, n), L(this, ji, i);
  }
  bind() {
    var n, i, r, o;
    if (p(this, Zn)) return;
    const t = p(this, ho).call(this);
    t != null && t.onPlaybackProgress ? (L(this, Zn, t.onPlaybackProgress((a) => {
      var l;
      return (l = p(this, go)) == null ? void 0 : l.call(this, a);
    })), (i = (n = p(this, ji)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = p(this, ji)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = p(this, Zn)) == null || t.call(this), L(this, Zn, null);
  }
};
Zn = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), ji = new WeakMap(), s(Rd, "CinematicPlaybackSubscriptionController");
let Vc = Rd;
var Vi, Wi, Gi, po;
const Hd = class Hd {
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
    A(this, Vi, null);
    A(this, Wi);
    A(this, Gi);
    A(this, po);
    L(this, Wi, t), L(this, Gi, n), L(this, po, i);
  }
  get state() {
    return p(this, Vi);
  }
  show(t, n, i) {
    var u;
    const r = p(this, Wi).call(this), o = p(this, Gi).call(this), a = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!a || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(a), a.style.display = "", a.style.position = "fixed", a.style.left = `${l.left}px`;
    const c = a.offsetHeight || 200;
    l.bottom + 4 + c > p(this, po).call(this) ? a.style.top = `${l.top - c - 4}px` : a.style.top = `${l.bottom + 4}px`, L(this, Vi, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, a;
    const t = p(this, Wi).call(this), n = p(this, Gi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    L(this, Vi, null);
  }
};
Vi = new WeakMap(), Wi = new WeakMap(), Gi = new WeakMap(), po = new WeakMap(), s(Hd, "CinematicInsertMenuController");
let Wc = Hd;
function Mn(e) {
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
s(Mn, "parseEntryPath");
function il(e, t) {
  var i, r, o, a;
  const n = Mn(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (a = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : a[n.branchEntryIndex] : null : null;
}
s(il, "getEntryAtPath");
function rm(e) {
  const t = Mn(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
s(rm, "getTimelineIndexFromPath");
function rk(e) {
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
s(rk, "countUniqueTargets");
function ok(e, t) {
  var i, r, o;
  const n = Mn(e);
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
s(ok, "stepNumberForPath");
function ak(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
s(ak, "buildSetupDetail");
function sk(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
s(sk, "buildLandingDetail");
function lk(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
s(lk, "buildDelayDetail");
function ck(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
s(ck, "buildEmitDetail");
function uk(e) {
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
s(uk, "buildSoundDetail");
function dk(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
s(dk, "buildStopSoundDetail");
function fk(e, t) {
  var a;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var v, S;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, y = u.stopSound != null, E = !f && !h && !m && !g && !y;
      let b, T;
      return f ? (b = `${u.delay}ms`, T = "delay") : h ? (b = "Await", T = ((v = u.await) == null ? void 0 : v.event) ?? "click") : m ? (b = "Emit", T = u.emit || "(unnamed)") : g ? (b = "Sound", T = (u.sound.src || "").split("/").pop() || "(none)") : y ? (b = "Stop Sound", T = u.stopSound || "(no id)") : (b = "Step", T = `${((S = u.tweens) == null ? void 0 : S.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: y, isStep: E, label: b, sub: T };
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
s(fk, "buildParallelDetail");
function mk(e, t, n, i) {
  const r = Gu(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = Zf.find((b) => b.value === h), g = Yp[h], y = (g == null ? void 0 : g.form) ?? "prop", E = c.mode ?? "oklch";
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
      colorMode: E,
      colorModeIsOklch: E === "oklch",
      colorModeIsHsl: E === "hsl",
      colorModeIsRgb: E === "rgb",
      // Light-state fields
      enabled: c.enabled ?? !0,
      typeOptions: Zf.map((b) => ({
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
    stepNumber: ok(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: a.length ? `${a.length} target${a.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
s(mk, "buildStepDetail");
function hk(e, { state: t, expandedTweens: n }) {
  const i = Mn(e);
  if (!i) return null;
  if (i.type === "setup") return ak(t);
  if (i.type === "landing") return sk(t);
  const r = il(e, t);
  return r ? r.delay != null ? lk(r) : r.emit != null ? ck(r) : r.sound != null ? uk(r) : r.stopSound != null ? dk(r) : r.parallel != null && i.type === "timeline" ? fk(r) : mk(r, e, n, t) : null;
}
s(hk, "buildDetail");
const ed = 5, om = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function td(e) {
  var y;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: a = [] } = e;
  if (!a.some(
    (E) => {
      var b;
      return E.await != null && om.has(((b = E.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const E = a.filter((v) => v.transitionTo == null), b = a.find((v) => v.transitionTo != null), T = { timeline: E };
    if (r && Object.keys(r).length && (T.setup = r), o && Object.keys(o).length && (T.landing = o), b) {
      const v = b.transitionTo;
      v.scene && v.cinematic && (T.next = { segment: v.cinematic, scene: v.scene });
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
    const E = `segment-${d++}`, b = { timeline: [...u] };
    return f && (b.gate = f), c[E] = b, h.push(E), u = [], f = null, E;
  }
  s(m, "flushSegment");
  for (const E of a)
    if (E.transitionTo == null) {
      if (E.await != null && om.has(((y = E.await) == null ? void 0 : y.event) ?? "click")) {
        m(), f = { ...E.await }, delete f.event, f = { event: E.await.event ?? "click", ...f };
        continue;
      }
      u.push(E);
    }
  (u.length > 0 || f) && m();
  for (let E = 0; E < h.length - 1; E++)
    c[h[E]].next = h[E + 1];
  h.length > 0 && (r && Object.keys(r).length && (c[h[0]].setup = r), o && Object.keys(o).length && (c[h[h.length - 1]].landing = o));
  const g = a.find((E) => E.transitionTo != null);
  if (g && h.length > 0) {
    const E = g.transitionTo, b = c[h[h.length - 1]];
    E.scene && E.cinematic && (b.next = { segment: E.cinematic, scene: E.scene });
  }
  return {
    trigger: t,
    tracking: n,
    ...i ? { synchronized: i } : {},
    entry: h[0] ?? "main",
    segments: c
  };
}
s(td, "migrateCinematicV3ToV4");
function nd(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = Xp(i.timeline));
  return t;
}
s(nd, "migrateCinematicV4ToV5");
function jo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
s(jo, "stripTween");
function Xp(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => Xp(c)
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
        tweens: c.map(jo)
      });
    } else if (o.length === 0) {
      const l = Math.max(500, ...a.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: a.map(jo)
      });
    } else {
      const l = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...a.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: l, tweens: o.map(jo) }],
            [{ duration: c, tweens: a.map(jo) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
s(Xp, "migrateTimelineEntriesV5");
function id() {
  return { timeline: [] };
}
s(id, "emptyCinematicSegment");
function rd() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: id()
    }
  };
}
s(rd, "emptyCinematic");
function gk() {
  return {
    version: ed,
    cinematics: {
      default: rd()
    }
  };
}
s(gk, "emptyCinematicState");
function pk(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
s(pk, "getInitialSegmentName");
function yk(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = td(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = nd(o);
    n.version = ed;
  }
  return { data: n, loadedHash: i };
}
s(yk, "migrateCinematicFlagData");
function bk({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
s(bk, "isCinematicFlagStale");
function vk(e, t, n, { clone: i }) {
  var r, o, a;
  return (a = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && a[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
s(vk, "switchActiveSegment");
function Ek(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const a = r(e), l = a.cinematics[t];
  if (l.segments[n] = id(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: a,
    activeSegmentName: n
  };
}
s(Ek, "addSegmentToCinematic");
function Tk(e, t, n, i, { clone: r }) {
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
s(Tk, "removeSegmentFromCinematic");
function Sk(e, t, n, i, r, { clone: o }) {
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
s(Sk, "renameSegmentInCinematic");
function Ck(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
s(Ck, "switchActiveCinematic");
function wk(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = rd(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
s(wk, "addCinematicToList");
function Lk(e, t, n, { clone: i }) {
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
s(Lk, "removeCinematicFromList");
function Ik(e, t, n, i, r, { clone: o }) {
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
s(Ik, "renameCinematicInList");
const Qp = { duration: 1e3, tweens: [] }, kk = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, Ok = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function Ak(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
s(Ak, "insertTimelineEntry");
function Mk(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
s(Mk, "moveTimelineEntry");
function xk(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
s(xk, "removeTimelineEntry");
function Nk(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
s(Nk, "updateTimelineEntry");
function _k(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
s(_k, "mutateTimelineEntry");
function Dk(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...Ok }]
  };
}
s(Dk, "addTweenToEntry");
function Pk(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
s(Pk, "updateEntryTween");
function Fk(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
s(Fk, "removeEntryTween");
function $k(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
s($k, "setEntryDuration");
function Rk(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
s(Rk, "addParallelBranch");
function Hk(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
s(Hk, "removeParallelBranch");
function Bk(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Qp, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(Bk, "addParallelBranchEntry");
function qk(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((a, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(qk, "removeParallelBranchEntry");
function Uk(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((a, l) => l !== t ? a : a.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
s(Uk, "updateParallelBranchEntry");
function jk(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, a) => {
    if (a !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
s(jk, "moveParallelBranchEntry");
function Vk(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
s(Vk, "removeUndefinedProperties");
function Wk(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
s(Wk, "patchActiveCinematic");
function br(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const a = r(e), l = a.cinematics[t].segments[n];
  return Object.assign(l, i), Vk(l), { data: a };
}
s(br, "patchActiveSegment");
function Nt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const a = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!a || i < 0 || i >= a.timeline.length) return null;
  const l = _k(a.timeline, i, r, o);
  return br(e, t, n, { timeline: l }, { clone: o });
}
s(Nt, "mutateActiveSegmentTimelineEntry");
function rl(e, t, n) {
  var i, r, o, a;
  return ((a = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : a.timeline) ?? null;
}
s(rl, "getActiveTimeline");
function vr(e, t, n, i, r, { clone: o }) {
  const a = rl(e, t, n);
  return a ? br(
    e,
    t,
    n,
    { timeline: Ak(a, i, r) },
    { clone: o }
  ) : null;
}
s(vr, "insertActiveTimelineEntry");
function Gk(e, t, n, i = -1, { clone: r }) {
  return vr(e, t, n, { ...Qp, tweens: [] }, i, { clone: r });
}
s(Gk, "addStepEntry");
function zk(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return vr(e, t, n, { delay: r }, i, { clone: o });
}
s(zk, "addDelayEntry");
function Yk(e, t, n, i = -1, r = "", { clone: o }) {
  return vr(e, t, n, { emit: r }, i, { clone: o });
}
s(Yk, "addEmitEntry");
function Kk(e, t, n, i = -1, { clone: r }) {
  return vr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
s(Kk, "addParallelEntry");
function Jk(e, t, n, i = -1, r = null, { clone: o }) {
  return vr(e, t, n, { sound: r ?? { ...kk } }, i, { clone: o });
}
s(Jk, "addSoundEntry");
function Xk(e, t, n, i = -1, r = "", { clone: o }) {
  return vr(e, t, n, { stopSound: r }, i, { clone: o });
}
s(Xk, "addStopSoundEntry");
function Qk(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const a = rl(e, t, n);
  if (!a) return null;
  const l = Mk(a, i, r);
  return l === a ? null : br(e, t, n, { timeline: l }, { clone: o });
}
s(Qk, "moveActiveTimelineEntry");
function Zk(e, t, n, i, { clone: r }) {
  const o = rl(e, t, n);
  if (!o) return null;
  const a = xk(o, i);
  return a === o ? null : br(e, t, n, { timeline: a }, { clone: r });
}
s(Zk, "removeActiveTimelineEntry");
function eO(e, t, n, i, r, { clone: o }) {
  const a = rl(e, t, n);
  return a ? br(
    e,
    t,
    n,
    { timeline: Nk(a, i, r, o) },
    { clone: o }
  ) : null;
}
s(eO, "updateActiveTimelineEntry");
function tO(e, t, n, i, r = null, { clone: o }) {
  return Nt(e, t, n, i, (a) => Dk(a, r), { clone: o });
}
s(tO, "addTweenToActiveEntry");
function nO(e, t, n, i, r, o, { clone: a }) {
  return Nt(e, t, n, i, (l) => Pk(l, r, o), { clone: a });
}
s(nO, "updateActiveEntryTween");
function iO(e, t, n, i, r, { clone: o }) {
  return Nt(e, t, n, i, (a) => Fk(a, r), { clone: o });
}
s(iO, "removeActiveEntryTween");
function rO(e, t, n, i, r, { clone: o }) {
  return Nt(e, t, n, i, (a) => $k(a, r), { clone: o });
}
s(rO, "updateActiveStepDuration");
function oO(e, t, n, i, { clone: r }) {
  return Nt(e, t, n, i, Rk, { clone: r });
}
s(oO, "addActiveParallelBranch");
function aO(e, t, n, i, r, { clone: o }) {
  return Nt(e, t, n, i, (a) => Hk(a, r), { clone: o });
}
s(aO, "removeActiveParallelBranch");
function sO(e, t, n, i, r, o = null, { clone: a }) {
  return Nt(e, t, n, i, (l) => Bk(l, r, o), { clone: a });
}
s(sO, "addActiveParallelBranchEntry");
function lO(e, t, n, i, r, o, { clone: a }) {
  return Nt(e, t, n, i, (l) => qk(l, r, o), { clone: a });
}
s(lO, "removeActiveParallelBranchEntry");
function cO(e, t, n, i, r, o, a, { clone: l }) {
  return Nt(
    e,
    t,
    n,
    i,
    (c) => Uk(c, r, o, a, l),
    { clone: l }
  );
}
s(cO, "updateActiveParallelBranchEntry");
function uO(e, t, n, i, r, o, a, { clone: l }) {
  return o === a ? null : Nt(
    e,
    t,
    n,
    i,
    (c) => jk(c, r, o, a),
    { clone: l }
  );
}
s(uO, "moveActiveParallelBranchEntry");
const am = P("cinematic.state"), dO = ed;
var re, pe, Ve, zi, H, Dt, ua, Nn, oe, He;
const _i = class _i {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    A(this, H);
    A(this, re);
    A(this, pe);
    A(this, Ve);
    A(this, zi);
    L(this, re, t ?? _i.empty()), L(this, pe, i), L(this, zi, n), L(this, Ve, pk(p(this, re), p(this, pe), r));
  }
  static empty() {
    return gk();
  }
  static emptyCinematic() {
    return rd();
  }
  static emptySegment() {
    return id();
  }
  static migrateV3toV4(t) {
    return td(t);
  }
  static migrateV4toV5(t) {
    return nd(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(N, "cinematic"), { data: r, loadedHash: o } = yk(i, { clone: foundry.utils.deepClone });
    return new _i(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(N, "cinematic");
    return bk({
      loadedHash: p(this, zi),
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
    const n = Ck(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addCinematic(t) {
    const n = wk(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  removeCinematic(t) {
    const n = Lk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameCinematic(t, n) {
    const i = Ik(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return M(this, H, ua).call(this, { trigger: t });
  }
  setTracking(t) {
    return M(this, H, ua).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return M(this, H, ua).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return M(this, H, Nn).call(this, { setup: t });
  }
  setLanding(t) {
    return M(this, H, Nn).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = vk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addSegment(t, n = null) {
    const i = Ek(p(this, re), p(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  removeSegment(t) {
    const n = Tk(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameSegment(t, n) {
    const i = Sk(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  setSegmentGate(t) {
    return M(this, H, Nn).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return M(this, H, Nn).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return M(this, H, Nn).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return M(this, H, Nn).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, H, Dt).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, Gk, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, zk, t, n);
  }
  addAwait(t = -1, n = null) {
    return am.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, Yk, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, Kk, t);
  }
  addTransitionTo(t = -1, n = null) {
    return am.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, Jk, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, Xk, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, Qk, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, Zk, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, eO, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, tO, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, nO, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, iO, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, rO, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, oO, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, aO, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, sO, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, lO, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, cO, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, uO, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, re)), version: dO };
    await t.setFlag(N, "cinematic", n);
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
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), zi = new WeakMap(), H = new WeakSet(), Dt = /* @__PURE__ */ s(function() {
  return p(this, re).cinematics[p(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
ua = /* @__PURE__ */ s(function(t) {
  const n = Wk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, He).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
Nn = /* @__PURE__ */ s(function(t) {
  const n = br(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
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
  return t ? new _i(t.data, {
    loadedHash: p(this, zi),
    cinematicName: t.activeCinematicName ?? p(this, pe),
    segmentName: t.activeSegmentName ?? p(this, Ve)
  }) : this;
}, "#fromMutationResult"), s(_i, "CinematicState");
let di = _i;
function fO({ state: e, mutate: t }) {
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
              t(() => new di(c));
            else if (c.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: c } };
              t(() => new di(u, { cinematicName: e.activeCinematicName }));
            } else if (c.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: c } };
              t(() => new di(u, { cinematicName: e.activeCinematicName }));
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
s(fO, "showImportDialog");
function Ha(e, { state: t, mutate: n }) {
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
function sm(e, { selectedPath: t, state: n, mutate: i }) {
  const r = il(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, a = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${Ot(a)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ s((l) => {
          var u, d;
          const c = l.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(c), h = Mn(t);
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
s(sm, "showEditStepStateDialog");
function mO({ selectedPath: e, state: t, mutate: n }) {
  const i = Mn(e);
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
s(mO, "showEditParallelJsonDialog");
function hO({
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
  play: E,
  resetTracking: b,
  exportJSON: T,
  validate: v,
  undo: S,
  redo: k,
  importJSON: C = /* @__PURE__ */ s(() => fO({ state: e(), mutate: o }), "importJSON")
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
    addSegment: /* @__PURE__ */ s((I) => o((O) => O.addSegment(I, O.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ s((I) => o((O) => O.removeSegment(I)), "removeSegment"),
    renameSegment: /* @__PURE__ */ s((I, O) => o((x) => x.renameSegment(I, O)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ s((I) => o((O) => O.setSegmentGate(I)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ s((I) => o((O) => O.setSegmentNext(I)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: Mn,
    getEntryAtPath: /* @__PURE__ */ s((I) => il(I, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: y,
    play: E,
    resetTracking: b,
    exportJSON: T,
    validate: v,
    importJSON: C,
    undo: S,
    redo: k
  };
}
s(hO, "createCinematicEditorEventContext");
var ei, yo, bo, Vt, Ns, Zp;
const Bd = class Bd {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    A(this, Ns);
    A(this, ei);
    A(this, yo);
    A(this, bo);
    A(this, Vt, null);
    L(this, ei, t), L(this, yo, n), L(this, bo, i);
  }
  bind() {
    var t;
    p(this, Vt) || !((t = p(this, ei)) != null && t.addEventListener) || (L(this, Vt, (n) => M(this, Ns, Zp).call(this, n)), p(this, ei).addEventListener("keydown", p(this, Vt)));
  }
  dispose() {
    var t, n;
    p(this, Vt) && ((n = (t = p(this, ei)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", p(this, Vt)), L(this, Vt, null));
  }
};
ei = new WeakMap(), yo = new WeakMap(), bo = new WeakMap(), Vt = new WeakMap(), Ns = new WeakSet(), Zp = /* @__PURE__ */ s(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = p(this, yo)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = p(this, bo)) == null || i.call(this)));
}, "#handleKeydown"), s(Bd, "EditorKeyboardShortcutController");
let Gc = Bd;
function gO(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = Mn(t);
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
s(gO, "applyTweenChangeToState");
var Ee, _e, vo;
const qd = class qd {
  constructor(t = 50) {
    A(this, Ee, []);
    A(this, _e, -1);
    A(this, vo);
    L(this, vo, t);
  }
  get canUndo() {
    return p(this, _e) >= 0;
  }
  get canRedo() {
    return p(this, _e) < p(this, Ee).length - 2;
  }
  reset() {
    L(this, Ee, []), L(this, _e, -1);
  }
  record(t) {
    L(this, Ee, p(this, Ee).slice(0, p(this, _e) + 1)), p(this, Ee).push(t), p(this, Ee).length > p(this, vo) && p(this, Ee).shift(), L(this, _e, p(this, Ee).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    p(this, _e) === p(this, Ee).length - 1 && p(this, Ee).push(t);
    const n = p(this, Ee)[p(this, _e)];
    return fl(this, _e)._--, n;
  }
  redo() {
    return this.canRedo ? (fl(this, _e)._++, p(this, Ee)[p(this, _e) + 1]) : null;
  }
};
Ee = new WeakMap(), _e = new WeakMap(), vo = new WeakMap(), s(qd, "EditorHistoryStack");
let zc = qd;
var at, un, Eo, To, So, Co;
const Ud = class Ud {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    A(this, at, null);
    A(this, un, null);
    A(this, Eo);
    A(this, To);
    A(this, So);
    A(this, Co);
    L(this, Eo, t), L(this, To, n), L(this, So, i), L(this, Co, r);
  }
  get hasPending() {
    return p(this, at) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (L(this, at, {
      ...p(this, at) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = p(this, at)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), L(this, un, p(this, To).call(this, () => {
      L(this, un, null), this.flush();
    }, p(this, Eo))));
  }
  flush() {
    var n;
    if (!p(this, at)) return null;
    const t = p(this, at);
    return L(this, at, null), (n = p(this, Co)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    p(this, un) !== null && (p(this, So).call(this, p(this, un)), L(this, un, null));
  }
  dispose() {
    this.cancelTimer(), L(this, at, null);
  }
};
at = new WeakMap(), un = new WeakMap(), Eo = new WeakMap(), To = new WeakMap(), So = new WeakMap(), Co = new WeakMap(), s(Ud, "EditorTweenChangeBuffer");
let Yc = Ud;
function ey(e) {
  return Math.max(500, e.duration ?? 500);
}
s(ey, "computeStepDuration");
function pO(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const a of r)
      o += ty(a);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
s(pO, "computeParallelDuration");
function ty(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? pO(e) : ey(e);
}
s(ty, "computeTimelineEntryDuration");
function od(e = []) {
  return e.reduce((t, n) => t + ty(n), 0);
}
s(od, "computeTotalDuration");
function yO(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
s(yO, "formatDuration");
function bO(e, t) {
  var m, g, y, E;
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
  let u = Qf;
  for (const b of a) {
    const T = n[b], v = od(T.timeline ?? []), S = yO(v), k = b === i, C = b === t, I = !o.has(b), O = ek;
    c.push({
      name: b,
      durationMs: v,
      durationLabel: S,
      isEntry: k,
      isActive: C,
      isOrphan: I,
      leftPx: u,
      widthPx: O,
      hasGate: !!T.gate,
      gateEvent: ((m = T.gate) == null ? void 0 : m.event) ?? null
    }), u += O + Xf;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of a) {
    const T = n[b];
    if (!T.next) continue;
    const v = typeof T.next == "string" ? T.next : (g = T.next) == null ? void 0 : g.segment;
    if (!v) continue;
    const S = f.get(b), k = f.get(v);
    if (!S || !k) continue;
    const C = n[v], I = ((y = C == null ? void 0 : C.gate) == null ? void 0 : y.event) ?? null, O = typeof T.next == "object" && ((E = T.next) == null ? void 0 : E.scene);
    d.push({
      fromName: b,
      toName: v,
      gateLabel: I,
      isCrossScene: O,
      fromRightPx: S.leftPx + S.widthPx,
      toLeftPx: k.leftPx
    });
  }
  const h = u - Xf + Qf;
  return { nodes: c, edges: d, totalWidthPx: h };
}
s(bO, "computeSegmentGraph");
function vO(e) {
  return { stepDuration: ey(e), detachOverflow: 0 };
}
s(vO, "computeStepDurations");
function EO(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
s(EO, "computeSwimlaneScale");
function TO(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
s(TO, "deriveStepLabel");
function ny({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(Z0, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
s(ny, "createDelayBlock");
function iy({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Ra, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Ra / 2 }
  };
}
s(iy, "createEmitBlock");
function ry({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Ra, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
s(ry, "createStopSoundBlock");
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
function oy({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = vO(e), a = Math.max(Q0, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: a, label: TO(e), entryPath: i, selected: r },
    widthPx: a
  };
}
s(oy, "createStepBlock");
function SO({ entry: e, leftPx: t, entryPath: n, selected: i }) {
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
s(SO, "createAwaitBlock");
function CO(e, t, n, i, r) {
  const o = [], a = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = ny({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: y } = SO({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += y;
    } else if (d.emit != null) {
      const { block: m, signal: g } = iy({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), a.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Ba({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Ba({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(ry({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = oy({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: a, awaits: l };
}
s(CO, "computeBranchLane");
function wO({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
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
s(wO, "packFireAndForgetSound");
function LO(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = lm(n.laneIndex) + Tn / 2, a = i.centerPx, l = lm(i.laneIndex) + Tn / 2, c = l - o, u = (r + a) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${a} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
s(LO, "computeSignalArcs");
function IO(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const a = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: Rr + o * t, label: a });
  }
  return n;
}
s(IO, "computeTimeMarkers");
function kO(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, a = $r + Tn / 2;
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
s(kO, "computeInsertionPoints");
function OO({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const a = o.leftPx, l = $r + Tn, c = $r + (1 + r) * Tn + Tn / 2;
      n.push({ x: a, y1: l, y2: c });
    }
  }
  return n;
}
s(OO, "computeFireAndForgetConnectors");
function lm(e) {
  return $r + e * Tn;
}
s(lm, "laneIndexToY");
function AO(e, { selectedPath: t, windowWidth: n }) {
  const i = od(e), r = n - 70 - 100, o = EO(i, r), a = [], l = [], c = { emits: [], awaits: [] }, u = [];
  a.push({
    type: "setup",
    leftPx: 0,
    widthPx: Rr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = Rr;
  for (let m = 0; m < e.length; m++) {
    const g = MO({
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
    widthPx: Jf,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Jf;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: a,
    subLanes: f,
    signalArcs: LO(c),
    fafConnectors: OO({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: IO(i, o),
    insertionPoints: kO(a),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: $r + (1 + f.length) * Tn,
    totalDurationMs: i
  };
}
s(AO, "computeLanes");
function MO({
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
    const { block: h, widthPx: m } = ny({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = iy({ entry: e, leftPx: n, entryPath: c, selected: u });
    return a.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return xO({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: ry({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return NO({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: a
    });
  const { block: d, widthPx: f } = oy({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
s(MO, "layoutTimelineEntry");
function xO({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return wO({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Ba({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
s(xO, "layoutSoundEntry");
function NO({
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
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: y, emits: E, awaits: b } = CO(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, y);
    const T = a.length * 10 + h + 1;
    for (const v of E) l.emits.push({ ...v, laneIndex: T });
    for (const v of b) l.awaits.push({ ...v, laneIndex: T });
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
s(NO, "layoutParallelEntry");
function _O({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: a = !1,
  windowWidth: l = 1100
}) {
  const c = bO(t, t.activeSegmentName), u = AO(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? hk(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, y = t.activeSegment, E = (y == null ? void 0 : y.gate) ?? null, b = (y == null ? void 0 : y.next) ?? null, T = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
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
    activeSegmentGate: E,
    activeSegmentNext: T,
    activeSegmentSetupCount: Object.keys((y == null ? void 0 : y.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((y == null ? void 0 : y.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: tk.map((v) => ({
      ...v,
      selected: v.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: rk(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
s(_O, "buildCinematicEditorContext");
var Zm, dn, Sn, da, ay;
const Qe = class Qe extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    A(this, Sn);
    A(this, dn, null);
    L(this, dn, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, a;
    const n = p(this, Sn, da), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, dn)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((a = p(this, dn)) == null ? void 0 : a.name) ?? "No scene",
      users: i.map((l) => ({
        ...l,
        statusLabel: l.seen ? "Seen" : "Not seen",
        statusClass: l.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((l) => l.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, Sn, ay).call(this);
  }
};
dn = new WeakMap(), Sn = new WeakSet(), da = /* @__PURE__ */ s(function() {
  var n, i;
  return (i = (n = game.modules.get(N)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), ay = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const a = o.dataset.userId;
      if (!a) return;
      const l = p(this, Sn, da);
      l != null && l.resetForUser && (await l.resetForUser((c = p(this, dn)) == null ? void 0 : c.id, a), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var a;
    const o = p(this, Sn, da);
    o != null && o.resetForAll && (await o.resetForAll((a = p(this, dn)) == null ? void 0 : a.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), s(Qe, "CinematicTrackingApplication"), U(Qe, "APP_ID", `${N}-cinematic-tracking`), U(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Zm = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : Zm.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
    template: `modules/${N}/templates/cinematic-tracking.html`
  }
});
let Kc = Qe;
function DO(e, t) {
  var n, i, r, o, a, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (a = e.querySelector("[data-action='undo']")) == null || a.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new Kc({ scene: t.scene }).render(!0);
  });
}
s(DO, "bindToolbarEvents");
function PO(e, t) {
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
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${Ot(a)}" /></label>`,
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
              t.mutate((E) => E.renameCinematic(a, c));
            }
          }, "callback")
        },
        cancel: { label: "Cancel" }
      },
      default: "ok"
    }).render(!0);
  });
}
s(PO, "bindCinematicSelectorEvents");
function FO(e, t) {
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
        const l = rm(n), c = rm(a);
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
s(FO, "bindSwimlaneEvents");
function $O(e, t) {
  var n, i, r, o, a, l, c, u, d, f, h;
  (n = e.querySelector("[data-action='delete-entry']")) == null || n.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    m && (m.type === "timeline" ? (t.mutate((g) => g.removeEntry(m.index)), t.setSelectedPath(null)) : m.type === "branch" && (t.mutate((g) => g.removeBranchEntry(m.index, m.branchIndex, m.branchEntryIndex)), t.setSelectedPath(null)));
  }), (i = e.querySelector("[data-action='step-duration']")) == null || i.addEventListener("input", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((E) => E.updateStepDuration(g.index, y)) : g.type === "branch" && t.mutate((E) => E.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { duration: Math.max(0, y) }));
  }), (r = e.querySelector("[data-action='add-tween']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (m) {
      if (m.type === "timeline")
        t.mutate((g) => g.addTween(m.index));
      else if (m.type === "branch") {
        const g = t.getEntryAtPath(t.selectedPath);
        if (!g) return;
        const y = { type: "tile-prop", target: "", attribute: "alpha", value: 1 }, E = [...g.tweens ?? [], y];
        t.mutate((b) => b.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { tweens: E }));
      }
    }
  }), (o = e.querySelector("[data-action='change-delay']")) == null || o.addEventListener("change", (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = Number(m.target.value) || 0;
    g.type === "timeline" ? t.mutate((E) => E.updateEntry(g.index, { delay: y })) : g.type === "branch" && t.mutate((E) => E.updateBranchEntry(g.index, g.branchIndex, g.branchEntryIndex, { delay: y }));
  }), (a = e.querySelector("[data-action='edit-setup']")) == null || a.addEventListener("click", () => {
    Ha("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Ha("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    sm("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    sm("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
s($O, "bindDetailPanelEvents");
function cm(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
s(cm, "createPlaceablePickerState");
function RO(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Gp(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
s(RO, "addTagSelectorToPickerState");
function HO(e, t) {
  const n = ly(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
s(HO, "addIdSelectorToPickerState");
function BO(e, t) {
  const n = ly(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
s(BO, "toggleIdSelectorInPickerState");
function qO(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
s(qO, "removePickerSelectionAt");
function sy(e, t = On) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = Ju(i);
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
s(sy, "getPickerSelectedIds");
function UO({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = On
}) {
  const i = sy(e.selections, n), r = t.map((o, a) => {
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
s(UO, "createPlaceablePickerViewModel");
function jO({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
s(jO, "getTagPreviewMessage");
function ly(e) {
  return e ? `id:${e}` : "";
}
s(ly, "buildIdSelector");
function VO({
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
    WO({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (y) => {
    y.key === "Enter" && (y.preventDefault(), um({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    um({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((y) => {
    y.addEventListener("click", () => {
      const E = y.dataset.docId;
      E && BO(t, E) && n();
    }), y.addEventListener("mouseenter", () => {
      const E = y.dataset.docId;
      E && a.hoverByDocumentId(E);
    }), y.addEventListener("mouseleave", () => {
      a.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((y) => {
    y.addEventListener("click", () => {
      const E = Number(y.dataset.selectionIndex);
      qO(t, E) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
s(VO, "bindPlaceablePickerEvents");
function um({ root: e, state: t, render: n }) {
  var a;
  const i = e.querySelector("[data-role='tag-input']"), r = (a = i == null ? void 0 : i.value) == null ? void 0 : a.trim(), o = RO(t, r);
  i && (i.value = ""), o && n();
}
s(um, "addTagSelector");
function WO({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = jO({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
s(WO, "updateTagPreview");
const GO = {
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
function zO(e = {}, t = GO) {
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
s(zO, "resolveHighlightStyle");
function YO(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = zO(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, a = KO(e, r, i);
  e.addChild(a), o.border = a;
  const l = XO(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = JO(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
s(YO, "createHighlightEntry");
function cy(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (dm(e.border), e.border = null), e.sprite && (dm(e.sprite), e.sprite = null));
}
s(cy, "destroyHighlightEntry");
function KO(e, t, n) {
  var a, l;
  const i = ((a = e.document) == null ? void 0 : a.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
s(KO, "createBorderGraphic");
function JO(e, t) {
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
s(JO, "createPulseData");
function XO(e, t, n) {
  var o, a;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((a = n == null ? void 0 : n.Sprite) != null && a.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
s(XO, "createTintSprite");
function dm(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
s(dm, "removeAndDestroy");
const Hr = /* @__PURE__ */ new WeakMap(), qa = /* @__PURE__ */ new Set();
function Ua(e, t = {}) {
  if (!e) return !1;
  rr(e);
  const n = YO(e, t);
  return n ? (Hr.set(e, n), qa.add(n), !0) : !1;
}
s(Ua, "addHighlight");
function rr(e) {
  if (!e) return;
  const t = Hr.get(e);
  t && (cy(t), qa.delete(t), Hr.delete(e));
}
s(rr, "removeHighlight");
function uy(e) {
  return Hr.has(e);
}
s(uy, "hasHighlight");
function dy() {
  for (const e of qa)
    cy(e), Hr.delete(e.placeable);
  qa.clear();
}
s(dy, "clearAllHighlights");
function QO({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = On
}) {
  let i = null;
  const r = /* @__PURE__ */ s(() => {
    var d;
    const c = sy(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, y = uy(f);
      m && !g && !y ? Ua(f, { mode: "selected" }) : !m && y && !g && rr(f);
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
      i && (rr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ s(() => {
      i = null, dy();
    }, "clearAll")
  };
}
s(QO, "createPlaceablePickerHighlightController");
let fm = null, Ti = null;
async function ZO() {
  return fm ?? (fm = Promise.resolve().then(() => uv).then((e) => (Ti = e, e))), fm;
}
s(ZO, "loadPickModeApi");
function Vo() {
  var e;
  (e = Ti == null ? void 0 : Ti.cancelPickMode) == null || e.call(Ti);
}
s(Vo, "cancelLoadedPickMode");
var eh, Et, Ie, wo, Lo, De, Wt, xt, fy, my, hy, gy;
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
    A(this, Et, cm());
    /** @type {boolean} Whether pick mode is active. */
    A(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    A(this, wo, null);
    /** @type {(() => void) | null} */
    A(this, Lo, null);
    /** @type {Promise resolve function for the open() API. */
    A(this, De, null);
    A(this, Wt, null);
    L(this, Et, cm(n)), L(this, wo, n.onApply ?? null), L(this, Lo, n.onCancel ?? null), L(this, Wt, QO({
      getSelections: /* @__PURE__ */ s(() => p(this, Et).selections, "getSelections"),
      getTilePlaceables: /* @__PURE__ */ s(() => {
        var i;
        return ((i = canvas.tiles) == null ? void 0 : i.placeables) ?? [];
      }, "getTilePlaceables"),
      resolveSelectorFn: On
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return {
      ...UO({
        state: p(this, Et),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: On
      }),
      pickModeActive: p(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), VO({
      root: this.element,
      state: p(this, Et),
      render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ s(() => M(this, xt, fy).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ s(() => M(this, xt, hy).call(this), "apply"),
      cancel: /* @__PURE__ */ s(() => M(this, xt, gy).call(this), "cancel"),
      highlightController: p(this, Wt),
      getTagger: /* @__PURE__ */ s(() => {
        var r;
        return window.Tagger ?? ((r = game.modules.get("tagger")) == null ? void 0 : r.api);
      }, "getTagger"),
      getSceneId: /* @__PURE__ */ s(() => {
        var r;
        return (r = canvas.scene) == null ? void 0 : r.id;
      }, "getSceneId")
    }), p(this, Wt).refreshSelectionHighlights();
  }
  async _onClose(n) {
    return p(this, Ie) && (Vo(), L(this, Ie, !1)), p(this, Wt).clearAll(), p(this, De) && (p(this, De).call(this, null), L(this, De, null)), super._onClose(n);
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
      L(r, De, i), r.render(!0);
    });
  }
};
Et = new WeakMap(), Ie = new WeakMap(), wo = new WeakMap(), Lo = new WeakMap(), De = new WeakMap(), Wt = new WeakMap(), xt = new WeakSet(), fy = /* @__PURE__ */ s(async function() {
  if (p(this, Ie)) {
    Vo(), L(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await ZO();
  L(this, Ie, !0), n({
    placeableType: p(this, Et).placeableType,
    onPick: /* @__PURE__ */ s((i) => {
      M(this, xt, my).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ s(() => {
      L(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), my = /* @__PURE__ */ s(function(n) {
  HO(p(this, Et), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
hy = /* @__PURE__ */ s(function() {
  var i;
  p(this, Ie) && (Vo(), L(this, Ie, !1)), p(this, Wt).clearAll();
  const n = [...p(this, Et).selections];
  (i = p(this, wo)) == null || i.call(this, n), p(this, De) && (p(this, De).call(this, n), L(this, De, null)), this.close({ force: !0 });
}, "#doApply"), gy = /* @__PURE__ */ s(function() {
  var n;
  p(this, Ie) && (Vo(), L(this, Ie, !1)), p(this, Wt).clearAll(), (n = p(this, Lo)) == null || n.call(this), p(this, De) && (p(this, De).call(this, null), L(this, De, null)), this.close({ force: !0 });
}, "#doCancel"), s(Be, "PlaceablePickerApplication"), U(Be, "APP_ID", `${N}-placeable-picker`), U(Be, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Be, Be, "DEFAULT_OPTIONS"),
  {
    id: Be.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((eh = te(Be, Be, "DEFAULT_OPTIONS")) == null ? void 0 : eh.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
    template: `modules/${N}/templates/placeable-picker.html`
  }
});
let ja = Be;
function eA(e, t) {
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
          const c = Yp[l], u = { type: l };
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
s(eA, "bindTweenFieldEvents");
function tA(e, t) {
  var i, r, o, a, l, c, u, d, f, h;
  function n(m, g, y) {
    m.type === "timeline" ? t.mutate((E) => E.updateEntry(m.index, { sound: y })) : m.type === "branch" && t.mutate((E) => E.updateBranchEntry(m.index, m.branchIndex, m.branchEntryIndex, { sound: y }));
  }
  s(n, "applySoundPatch"), (i = e.querySelector("[data-action='change-sound-src']")) == null || i.addEventListener("change", async (m) => {
    const g = t.parseEntryPath(t.selectedPath);
    if (!g) return;
    const y = t.getEntryAtPath(t.selectedPath);
    if (!(y != null && y.sound)) return;
    const E = m.target.value, b = { ...y.sound, src: E };
    b.id || (b.id = em(E));
    const T = await tm(E);
    T > 0 && (b.duration = T), n(g, y, b);
  }), (r = e.querySelector("[data-action='pick-sound-src']")) == null || r.addEventListener("click", () => {
    const m = t.parseEntryPath(t.selectedPath);
    if (!m) return;
    const g = t.getEntryAtPath(t.selectedPath);
    if (!(g != null && g.sound)) return;
    new FilePicker({
      type: "audio",
      current: g.sound.src || "",
      callback: /* @__PURE__ */ s(async (E) => {
        const b = { ...g.sound, src: E };
        b.id || (b.id = em(E));
        const T = await tm(E);
        T > 0 && (b.duration = T), n(m, g, b);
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
s(tA, "bindSoundFieldEvents");
function nA(e, t) {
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
    mO({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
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
s(nA, "bindSpecialEntryEvents");
function iA(e, t) {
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
s(iA, "bindSegmentGraphEvents");
function rA(e, t) {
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
    const { enterPickMode: d } = await Promise.resolve().then(() => uv);
    d({
      placeableType: "Tile",
      onPick: /* @__PURE__ */ s((h) => {
        var y, E;
        const m = (E = (y = h.flags) == null ? void 0 : y.tagger) == null ? void 0 : E.tags, g = m != null && m.length ? `tag:${m[0]}` : `id:${h.id}`;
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
      const E = { ...h, animation: Object.keys(y).length ? y : void 0 };
      E.animation || delete E.animation, t.setSegmentGate(E);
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
s(rA, "bindSegmentDetailEvents");
function oA(e, t) {
  e instanceof HTMLElement && (DO(e, t), PO(e, t), iA(e, t), FO(e, t), $O(e, t), eA(e, t), tA(e, t), nA(e, t), rA(e, t));
}
s(oA, "bindCinematicEditorEvents");
const aA = Object.freeze([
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
]), sA = Object.freeze(
  aA.map((e) => `modules/${N}/templates/cinematic-editor/${e}.html`)
);
let mm = null;
async function lA(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (mm ?? (mm = t(sA)), await mm);
}
s(lA, "ensureCinematicEditorPartialsLoaded");
const cA = P("cinematic.editor");
var th, Tt, J, st, fn, St, Gt, ye, Yi, ti, ni, Ki, z, py, yy, by, vy, Xc, Qc, Ey, Zc, Ty, Sy, Cy, wy, Ly;
const Ze = class Ze extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    A(this, z);
    A(this, Tt, null);
    A(this, J, null);
    A(this, st, null);
    A(this, fn, /* @__PURE__ */ new Set());
    A(this, St, !1);
    A(this, Gt, new zc(50));
    A(this, ye, new Yc({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ s((n) => {
        const i = gO(p(this, J), n);
        i.applied && (L(this, J, i.state), L(this, St, !0));
      }, "onFlush")
    }));
    A(this, Yi, null);
    A(this, ti, null);
    A(this, ni, null);
    A(this, Ki, null);
    L(this, Tt, n.scene ?? canvas.scene ?? null), L(this, J, di.fromScene(p(this, Tt))), L(this, Yi, new Gc({
      target: document,
      onUndo: /* @__PURE__ */ s(() => M(this, z, Xc).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ s(() => M(this, z, Qc).call(this), "onRedo")
    })), L(this, ti, new Wc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot")
    })), L(this, ni, new Uc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ s(() => p(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ s((i) => {
        L(this, J, p(this, J).switchSegment(i)), L(this, st, null), p(this, fn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), L(this, Ki, new Vc({
      getApi: /* @__PURE__ */ s(() => {
        var i, r;
        return (r = (i = game.modules.get(N)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ s((i) => M(this, z, Ly).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await lA(), _O({
      scene: p(this, Tt),
      state: p(this, J),
      selectedPath: p(this, st),
      expandedTweens: p(this, fn),
      dirty: p(this, St),
      canUndo: p(this, z, by),
      canRedo: p(this, z, vy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), oA(this.element, M(this, z, py).call(this)), p(this, Ki).bind(), p(this, ni).restoreAfterRender(), p(this, Yi).bind();
  }
  async close(n = {}) {
    if ((await G0({
      dirty: p(this, St),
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
    return p(this, ye).dispose(), p(this, Yi).dispose(), p(this, Ki).dispose(), p(this, ni).dispose(), super._onClose(n);
  }
};
Tt = new WeakMap(), J = new WeakMap(), st = new WeakMap(), fn = new WeakMap(), St = new WeakMap(), Gt = new WeakMap(), ye = new WeakMap(), Yi = new WeakMap(), ti = new WeakMap(), ni = new WeakMap(), Ki = new WeakMap(), z = new WeakSet(), py = /* @__PURE__ */ s(function() {
  return hO({
    getState: /* @__PURE__ */ s(() => p(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ s(() => p(this, st), "getSelectedPath"),
    getScene: /* @__PURE__ */ s(() => p(this, Tt), "getScene"),
    getExpandedTweens: /* @__PURE__ */ s(() => p(this, fn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ s(() => p(this, ti).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ s((n) => M(this, z, yy).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ s((n) => {
      L(this, st, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), L(this, J, p(this, J).switchCinematic(n)), L(this, st, null), p(this, fn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), L(this, J, p(this, J).switchSegment(n)), L(this, st, null), p(this, fn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ s((n, i) => M(this, z, Ey).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ s(() => {
      p(this, ye).cancelTimer(), p(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ s((n, i, r) => p(this, ti).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ s(() => p(this, ti).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ s(() => M(this, z, Zc).call(this), "save"),
    play: /* @__PURE__ */ s(() => M(this, z, Ty).call(this), "play"),
    resetTracking: /* @__PURE__ */ s(() => M(this, z, Sy).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ s(() => M(this, z, Cy).call(this), "exportJSON"),
    validate: /* @__PURE__ */ s(() => M(this, z, wy).call(this), "validate"),
    undo: /* @__PURE__ */ s(() => M(this, z, Xc).call(this), "undo"),
    redo: /* @__PURE__ */ s(() => M(this, z, Qc).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
yy = /* @__PURE__ */ s(function(n) {
  p(this, Gt).record(p(this, J)), L(this, J, n(p(this, J))), L(this, St, !0), this.render({ force: !0 });
}, "#mutate"), by = /* @__PURE__ */ s(function() {
  return p(this, Gt).canUndo;
}, "#canUndo"), vy = /* @__PURE__ */ s(function() {
  return p(this, Gt).canRedo;
}, "#canRedo"), Xc = /* @__PURE__ */ s(function() {
  const n = p(this, Gt).undo(p(this, J));
  n && (L(this, J, n), L(this, St, !0), this.render({ force: !0 }));
}, "#undo"), Qc = /* @__PURE__ */ s(function() {
  const n = p(this, Gt).redo();
  n && (L(this, J, n), L(this, St, !0), this.render({ force: !0 }));
}, "#redo"), Ey = /* @__PURE__ */ s(function(n, i) {
  p(this, st) != null && p(this, ye).queue({ entryPath: p(this, st), tweenIndex: n, patch: i });
}, "#queueTweenChange"), Zc = /* @__PURE__ */ s(async function() {
  var i, r;
  const n = await Y0({
    scene: p(this, Tt),
    state: p(this, J),
    loadState: /* @__PURE__ */ s((o, a) => di.fromScene(o, a), "loadState"),
    flushPending: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (L(this, J, n.state), L(this, St, n.dirty), n.resetHistory && p(this, Gt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), Ty = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await K0({
    sceneId: (n = p(this, Tt)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(N)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), Sy = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await J0({
    sceneId: (n = p(this, Tt)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(N)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), Cy = /* @__PURE__ */ s(async function() {
  await X0({
    data: p(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), wy = /* @__PURE__ */ s(function() {
  V0({
    data: p(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
Ly = /* @__PURE__ */ s(function(n) {
  cA.debug("Playback event.", { type: n.type, event: n }), p(this, ni).handleEvent(n);
}, "#onPlaybackEvent"), s(Ze, "CinematicEditorApplication"), U(Ze, "APP_ID", `${N}-cinematic-editor`), U(Ze, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ze, Ze, "DEFAULT_OPTIONS"),
  {
    id: Ze.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((th = te(Ze, Ze, "DEFAULT_OPTIONS")) == null ? void 0 : th.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
    template: `modules/${N}/templates/cinematic-editor.html`
  }
});
let Jc = Ze;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
s(Q, "getAnimationTarget");
const Iy = /* @__PURE__ */ new Map();
function ne(e, t) {
  Iy.set(e, t);
}
s(ne, "registerBehaviour");
function ad(e) {
  return Iy.get(e);
}
s(ad, "getBehaviour");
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
  var T, v, S, k, C, I;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, a = Re(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((T = i.pivot) == null ? void 0 : T.x) || ((v = i.pivot) == null ? void 0 : v.y)), m = h ? (((k = (S = e.document) == null ? void 0 : S.shape) == null ? void 0 : k.width) ?? 0) / 2 : 0, g = h ? (((I = (C = e.document) == null ? void 0 : C.shape) == null ? void 0 : I.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, E = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(O) {
      if (b >= o) return;
      b += O;
      const x = Math.min(b / o, 1), D = a(x), F = l + (u - l) * D, $ = c + (d - c) * D;
      i.scale.x = F, i.scale.y = $, h && (i.position.x = y - m * (F - l), i.position.y = E - g * ($ - c));
    },
    detach() {
      i.scale.x = l, i.scale.y = c, h && (i.position.x = y, i.position.y = E);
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
const uA = P("cinematic.sprite-visual-behaviours");
function dA(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const a = /* @__PURE__ */ s((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = a(c, l, e + 1 / 3), r = a(c, l, e), o = a(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
s(dA, "hslToInt");
ne("glow", (e, t = {}) => {
  var y, E;
  const n = Q(e);
  if (!((y = n == null ? void 0 : n.texture) != null && y.baseTexture)) return { update() {
  }, detach() {
  } };
  const i = e.document, r = t.color ?? 4513279, o = t.alpha ?? 0.5, a = t.blur ?? 8, l = t.pulseSpeed ?? 0.03, c = Math.abs(i.width), u = Math.abs(i.height), d = PIXI.Sprite.from(n.texture);
  d.anchor.set(0.5, 0.5), d.scale.set(n.scale.x, n.scale.y), d.position.set(c / 2, u / 2), d.angle = i.rotation ?? 0, d.alpha = o, d.tint = r;
  const f = PIXI.BlurFilter ?? ((E = PIXI.filters) == null ? void 0 : E.BlurFilter), h = new f(a);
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
  const i = t.speed ?? 5e-3, r = t.saturation ?? 0.6, o = t.lightness ?? 0.6, a = n.tint;
  let l = 0;
  return {
    update(c) {
      l = (l + c * i) % 1, n.tint = dA(l, r, o);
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
    return uA.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
    }, detach() {
    } };
  const r = t.offsetY ?? 6, o = t.blur ?? 6, a = t.alpha ?? 0.35, l = t.color ?? 0, c = t.durationFrames ?? 12, u = Re(t.easing ?? "easeOutCubic"), d = new i();
  d.blur = o, d.alpha = 0, d.color = l, d.quality = 3, d.distance = 0, d.rotation = 90;
  const f = n.filters ? [...n.filters] : [];
  n.filters = [...f, d];
  let h = 0;
  return {
    update(E) {
      if (h < c) {
        h += E;
        const b = Math.min(h / c, 1), T = u(b);
        d.distance = r * T, d.alpha = a * T;
      }
    },
    detach() {
      n.filters && (n.filters = n.filters.filter((E) => E !== d), n.filters.length === 0 && (n.filters = null)), d.destroy();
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
  let E = 0;
  function b(T) {
    return T = (T % a + a) % a, T < r ? { x: T, y: 0 } : (T -= r, T < o ? { x: r, y: T } : (T -= o, T < r ? { x: r - T, y: o } : (T -= r, { x: 0, y: o - T })));
  }
  return s(b, "perimeterPoint"), {
    update(T) {
      E = (E + T * l) % a, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - y, h.clear(), h.lineStyle(f, u, 1);
      const v = 16, S = c / v, k = b(E);
      h.moveTo(k.x, k.y);
      for (let C = 1; C <= v; C++) {
        const I = b(E + C * S);
        h.lineTo(I.x, I.y);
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
  const y = n.scale.x, E = n.scale.y, b = n.angle;
  let T = 0;
  return {
    update(v) {
      if (T = (T + v * a) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / E), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), T < d) {
        const S = T - l;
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
  const m = n.scale.x, g = n.scale.y, y = n.angle, E = [];
  function b() {
    const T = Math.random();
    let v, S;
    return T < 0.7 ? (v = Math.random() * r, S = o) : T < 0.85 ? (v = 0, S = o * 0.5 + Math.random() * o * 0.5) : (v = r, S = o * 0.5 + Math.random() * o * 0.5), {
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
    update(T) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - y, E.length < a && E.push(b());
      for (let v = E.length - 1; v >= 0; v--) {
        const S = E[v];
        if (S.life += T, S.life >= S.maxLife) {
          E.splice(v, 1);
          continue;
        }
        S.x += S.vx * T, S.y += S.vy * T, S.vx += (Math.random() - 0.5) * 0.05 * T;
      }
      h.clear();
      for (const v of E) {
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
  const y = n.scale.x, E = n.scale.y, b = n.angle, T = [];
  let v = 0, S = 0;
  return {
    update(k) {
      v += k, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / E), m.angle = n.angle - b, v >= S && T.length < l && (T.push({ radius: 0, alpha: f }), S = v + c);
      for (let O = T.length - 1; O >= 0; O--) {
        const x = T[O];
        x.radius += u * k, x.alpha = f * (1 - x.radius / a), x.radius >= a && T.splice(O, 1);
      }
      g.clear();
      const C = r / 2, I = o / 2;
      for (const O of T)
        g.lineStyle(h, d, O.alpha * (n.alpha ?? 1)), g.drawCircle(C, I, O.radius);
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
  const g = n.scale.x, y = n.scale.y, E = n.angle, b = [];
  for (let S = 0; S < l; S++)
    b.push({
      phase: S / l * a,
      speedMul: 0.7 + Math.random() * 0.6,
      color: S % 2 === 0 ? u : d
    });
  function T(S) {
    return S = (S % a + a) % a, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  s(T, "perimeterPoint");
  let v = 0;
  return {
    update(S) {
      v += S, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / y), m.angle = n.angle - E, m.clear();
      for (const k of b) {
        const C = T(k.phase + v * c * k.speedMul);
        m.beginFill(k.color, 1), m.drawCircle(C.x, C.y, f), m.endFill();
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
  const g = n.scale.x, y = n.scale.y, E = n.angle, b = [];
  for (let S = 0; S < a; S++) {
    const k = Math.floor(Math.random() * 4);
    let C, I, O;
    switch (k) {
      case 0:
        C = Math.random() * r, I = 0, O = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        C = r, I = Math.random() * o, O = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        C = Math.random() * r, I = o, O = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        C = 0, I = Math.random() * o, O = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: C, sy: I, angle: O, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let T = !1, v = 0;
  return {
    update(S) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - E, T)
        v += S * 0.03;
      else {
        T = !0;
        for (const C of b)
          C.grown || (C.currentLength += (C.targetLength - C.currentLength) * d * S, C.currentLength >= C.targetLength * 0.99 ? (C.currentLength = C.targetLength, C.grown = !0) : T = !1);
      }
      const k = T ? u * (0.7 + 0.3 * Math.sin(v)) : u;
      h.clear(), h.lineStyle(1.5, c, k * (n.alpha ?? 1));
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", a = t.period ?? 3e3, l = Re(t.easing ?? "easeInOutCosine"), c = zu(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const y = a / 16.667, E = Math.abs(m / y % 2 - 1), b = l(E), T = c(d, f, b);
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
const Sr = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function Wo(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
s(Wo, "normalizeBehaviourList");
function fA(e) {
  return e ? {
    always: Wo(e.always, Sr.always),
    idle: Wo(e.idle, Sr.idle),
    hover: Wo(e.hover, Sr.hover),
    dim: Wo(e.dim, Sr.dim)
  } : { ...Sr };
}
s(fA, "normalizeConfig");
function ky(e) {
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
s(ky, "captureAnimationTargetState");
function mA(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
s(mA, "restoreAnimationTargetState");
function hA(e) {
  return 1 - (1 - e) ** 3;
}
s(hA, "easeOutCubic");
function gA(e, t, n) {
  if (!e || !t) return;
  const i = hA(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
s(gA, "blendAnimationTargetState");
function pA(e) {
  const t = Q(e);
  return {
    blendFrom: ky(t),
    blendElapsed: 0
  };
}
s(pA, "captureTileAnimationBlendStart");
function yA({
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
  return c ? (bA({ placeable: e, mesh: c, blendFrom: t, blendElapsed: a, dt: i, t: l, logger: o }), gA(c, t, l), vA({ mesh: c, blendElapsed: a, dt: i, logger: o }), { blendFrom: t, blendElapsed: a }) : { blendFrom: t, blendElapsed: a };
}
s(yA, "applyTileAnimationBlendFrame");
function bA({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: a }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = a.log) == null || f.call(
    a,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
s(bA, "logBlendFrame");
function vA({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
s(vA, "logBlendResult");
function eu(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
s(eu, "resolveAnimationStateEntries");
function or(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
s(or, "getBehaviourEntryName");
function Oy(e) {
  return typeof e == "string" ? void 0 : e;
}
s(Oy, "getBehaviourEntryOptions");
function hm({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = ad,
  logger: o = console
}) {
  var l;
  const a = [];
  for (const c of e ?? []) {
    const u = or(c), d = Oy(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    a.push(f(t, d, n));
  }
  return a;
}
s(hm, "createBehaviourInstances");
function EA(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = or(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
s(EA, "mapBehaviourInstancesByName");
function TA(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = or(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
s(TA, "collectReusableBehaviourNames");
function SA({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: a,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = ad
}) {
  var b, T, v;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = eu(t, n), m = eu(t, i), g = EA(h, r), y = TA(m, g);
  LA({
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
    `  reused: [${[...y].join(", ")}]  detaching: [${[...g.keys()].filter((S) => !y.has(S)).join(", ")}]`
  ), a(), CA({ oldByName: g, reusable: y, mesh: f, logger: c }), l(), f && ((v = c.log) == null || v.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const E = wA({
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
    activeBehaviours: E
  };
}
s(SA, "transitionTileAnimationState");
function CA({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, a] of e)
    t.has(o) || (a.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
s(CA, "detachStaleBehaviours");
function wA({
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
    const m = or(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = a.log) == null || u.call(a, `  → reuse "${m}"`);
      continue;
    }
    const g = Oy(h), y = l(m);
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
s(wA, "buildNextActiveBehaviours");
function LA({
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
  const c = r.map((g) => or(g)), u = o.map((g) => or(g));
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
s(LA, "logTransitionStart");
const IA = P("cinematic.tile-animator");
var Te, ii, We, Ct, mn, hn, zt, wt, Ji, se, Ay, fa, My, xy, Ny, _y, Dy, Py;
const xr = class xr {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    A(this, se);
    A(this, Te);
    A(this, ii);
    A(this, We, null);
    A(this, Ct, []);
    A(this, mn, []);
    A(this, hn, null);
    A(this, zt, null);
    A(this, wt, null);
    A(this, Ji, 0);
    L(this, Te, t), L(this, ii, fA(n));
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
    L(this, We, t), L(this, hn, (n) => {
      if (p(this, Te).destroyed || !p(this, Te).transform) {
        this.detach();
        return;
      }
      if (!p(this, zt)) {
        if (M(this, se, Ay).call(this), !p(this, zt)) return;
        M(this, se, Dy).call(this), M(this, se, Ny).call(this, p(this, We));
        return;
      }
      p(this, wt) && M(this, se, fa).call(this);
      for (const i of p(this, mn)) i.update(n);
      for (const i of p(this, Ct)) i.update(n);
      M(this, se, xy).call(this, n);
    }), canvas.app.ticker.add(p(this, hn));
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
    if (!p(this, zt)) {
      L(this, We, t);
      return;
    }
    const n = SA({
      placeable: p(this, Te),
      config: p(this, ii),
      currentState: p(this, We),
      nextState: t,
      activeBehaviours: p(this, Ct),
      canonicalState: p(this, zt),
      captureBlendStart: /* @__PURE__ */ s(() => M(this, se, My).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ s(() => M(this, se, fa).call(this), "restoreCanonical")
    });
    if (p(this, wt)) {
      const i = p(this, wt);
      IA.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    L(this, We, n.currentState), L(this, Ct, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    p(this, Te).destroyed || !p(this, Te).transform ? (L(this, Ct, []), L(this, mn, [])) : (M(this, se, _y).call(this), M(this, se, Py).call(this), M(this, se, fa).call(this)), L(this, wt, null), L(this, We, null), p(this, hn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, hn)), L(this, hn, null));
  }
};
Te = new WeakMap(), ii = new WeakMap(), We = new WeakMap(), Ct = new WeakMap(), mn = new WeakMap(), hn = new WeakMap(), zt = new WeakMap(), wt = new WeakMap(), Ji = new WeakMap(), se = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
Ay = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Te));
  L(this, zt, ky(t));
}, "#captureCanonical"), fa = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Te));
  mA(t, p(this, zt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
My = /* @__PURE__ */ s(function() {
  const { blendFrom: t, blendElapsed: n } = pA(p(this, Te));
  L(this, wt, t), L(this, Ji, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
xy = /* @__PURE__ */ s(function(t) {
  const n = yA({
    placeable: p(this, Te),
    blendFrom: p(this, wt),
    blendElapsed: p(this, Ji),
    dt: t,
    blendFrames: xr.BLEND_FRAMES
  });
  L(this, wt, n.blendFrom), L(this, Ji, n.blendElapsed);
}, "#applyBlend"), Ny = /* @__PURE__ */ s(function(t) {
  L(this, We, t), p(this, Ct).push(
    ...hm({
      entries: eu(p(this, ii), t),
      placeable: p(this, Te)
    })
  );
}, "#attachBehaviours"), _y = /* @__PURE__ */ s(function() {
  for (const t of p(this, Ct)) t.detach();
  L(this, Ct, []);
}, "#detachBehaviours"), Dy = /* @__PURE__ */ s(function() {
  p(this, mn).push(
    ...hm({
      entries: p(this, ii).always ?? [],
      placeable: p(this, Te),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), Py = /* @__PURE__ */ s(function() {
  for (const t of p(this, mn)) t.detach();
  L(this, mn, []);
}, "#detachAlwaysBehaviours"), s(xr, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
U(xr, "BLEND_FRAMES", 8);
let gi = xr;
const Fy = P("cinematic.dependency-waits");
function kA({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
s(kA, "waitForReady");
async function OA(e = 1e4, {
  gameRef: t = globalThis.game,
  uiRef: n = globalThis.ui,
  now: i = /* @__PURE__ */ s(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval,
  setTimeoutFn: a = setTimeout,
  clearTimeoutFn: l = clearTimeout
} = {}) {
  var u, d;
  const c = (d = (u = t.modules.get(N)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
  return c != null && c.Timeline ? c.Timeline : new Promise((f) => {
    const h = i(), m = a(() => {
      var y, E;
      (E = (y = n.notifications) == null ? void 0 : y.info) == null || E.call(y, `[${N}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var E, b, T, v;
      const y = (b = (E = t.modules.get(N)) == null ? void 0 : E.api) == null ? void 0 : b.tween;
      y != null && y.Timeline ? (o(g), l(m), f(y.Timeline)) : i() - h > e && (o(g), l(m), Fy.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (v = (T = n.notifications) == null ? void 0 : T.warn) == null || v.call(T, `[${N}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
s(OA, "waitForTweenAPI");
async function $y(e = 5e3, {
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
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), Fy.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
s($y, "waitForTagger");
const Kt = P("cinematic.segments");
function Ry(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
s(Ry, "getSegmentOrder");
function AA(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const a of r) i.add(a);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
s(AA, "resolveSavedSegmentProgress");
function MA(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Kt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
s(MA, "applyCinematicSetup");
function xA(e, t, n, i) {
  for (let r = 0; r < i; r++) {
    const o = n[r], a = e.segments[o];
    if (a.setup)
      try {
        be(a.setup, t);
      } catch (l) {
        Kt.warn("Error applying setup for completed segment.", { segmentName: o, error: l });
      }
    if (a.landing)
      try {
        be(a.landing, t);
      } catch (l) {
        Kt.warn("Error applying landing for completed segment.", { segmentName: o, error: l });
      }
  }
}
s(xA, "applyCompletedSegmentStates");
function NA(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Kt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(NA, "applySegmentSetup");
function _A(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Kt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(_A, "applySegmentLanding");
function Hy(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Kt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = Ry(e);
  for (const i of n) {
    const r = e.segments[i];
    if (r.setup)
      try {
        be(r.setup, t);
      } catch (o) {
        Kt.warn("Error applying setup for segment.", { segmentName: i, error: o });
      }
    if (r.landing)
      try {
        be(r.landing, t);
      } catch (o) {
        Kt.warn("Error applying landing for segment.", { segmentName: i, error: o });
      }
  }
  if (e.landing)
    try {
      be(e.landing, t);
    } catch (i) {
      Kt.warn("Error applying cinematic-level landing.", { error: i });
    }
  canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
}
s(Hy, "applyAllSegmentLandingStates");
const DA = "cinematic", Ol = 5, Me = P("cinematic.data-store");
function PA(e, t) {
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
s(PA, "validateSingleCinematic");
function FA(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
s(FA, "getSceneForCinematicData");
function ol(e) {
  const t = FA(e);
  let n = (t == null ? void 0 : t.getFlag(N, DA)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Me.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = td(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = nd(r);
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
    const o = PA(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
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
function $A(e) {
  const t = ol(e);
  return t ? Object.keys(t.cinematics) : [];
}
s($A, "listCinematicNames");
const RA = P("cinematic.progress");
function sd(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
s(sd, "progressFlagKey");
function HA(e, t, n, i) {
  game.user.setFlag(N, sd(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
s(HA, "saveSegmentProgress");
function By(e, t = "default") {
  game.user.unsetFlag(N, sd(e, t)).catch(() => {
  });
}
s(By, "clearProgress");
function qy(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(N, sd(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
s(qy, "getSavedProgress");
function vi(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
s(vi, "seenFlagKey");
function BA(e, t = "default") {
  return !!game.user.getFlag(N, vi(e, t));
}
s(BA, "hasSeenCinematic");
function qA(e = 3e5) {
  var i;
  const t = (i = game.user.flags) == null ? void 0 : i[N];
  if (!t) return;
  const n = Date.now();
  for (const r of Object.keys(t)) {
    if (!r.startsWith("cinematic-progress-")) continue;
    const o = t[r];
    if (!o || typeof o.timestamp != "number") {
      game.user.unsetFlag(N, r).catch(() => {
      });
      continue;
    }
    n - o.timestamp > e && (RA.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(N, r).catch(() => {
    }));
  }
}
s(qA, "cleanupStaleProgressFlags");
function Ro(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
s(Ro, "resolveSceneId");
async function UA({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const a = Ro(e, i);
  return !a || !n ? !1 : (await n.unsetFlag(N, vi(a, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${N}] Cinematic: cleared seen flag for "${t}" on scene ${a}.`), !0);
}
s(UA, "resetCinematicSeen");
async function jA({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const a = Ro(e, r);
  if (!a || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(N, vi(a, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${N}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${a}.`), !0) : !1;
}
s(jA, "resetCinematicSeenForUser");
async function VA({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Ro(e, i);
  if (!o) return !1;
  const a = vi(o, t), l = n.users.map((d) => d.getFlag(N, a) ? d.unsetFlag(N, a) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${N}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
s(VA, "resetCinematicSeenForAll");
function WA({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Ro(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = vi(r, t);
  return n.users.map((a) => ({
    userId: a.id,
    name: a.name,
    color: a.color ?? "#888888",
    isGM: a.isGM,
    seen: !!a.getFlag(N, o)
  }));
}
s(WA, "getCinematicSeenStatus");
function GA({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Va,
  getWrapper: r = ol
} = {}) {
  const o = Ro(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
s(GA, "hasCinematicData");
const Uy = "eidolonCinematicEditor";
function zA(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
s(zA, "getSceneControlList");
function YA(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
s(YA, "getPreferredEditorControl");
function KA(e, t = Uy) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
s(KA, "hasSceneControlTool");
function JA(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
s(JA, "addSceneControlTool");
function XA({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Uy
} = {}) {
  if (!t) return !1;
  const r = zA(e);
  if (!r.length) return !1;
  const o = YA(r);
  return !o || KA(o.tools, i) ? !1 : (JA(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
s(XA, "registerCinematicEditorButton");
function QA(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
s(QA, "listCanvasReadyCinematics");
function ZA(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
s(ZA, "findSavedProgressCandidate");
function jy(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
s(jy, "isCinematicSeen");
function eM(e, t, n) {
  return t.find((i) => !jy(e, i, n)) ?? null;
}
s(eM, "findFirstUnseenCinematic");
function tM(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : jy(e, r, n));
}
s(tM, "listSeenCinematics");
const jd = class jd {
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
      return (r = i == null ? void 0 : i.warn) == null || r.call(i, `[${N}] Cinematic: no snapshot available for revert.`), !1;
    this.cancelRunning("reverted");
    try {
      t(this.preSnapshot, this.preTargets), (a = (o = n == null ? void 0 : n.perception) == null ? void 0 : o.update) == null || a.call(o, { refreshLighting: !0, refreshVision: !0 }), (l = i == null ? void 0 : i.log) == null || l.call(i, `[${N}] Cinematic: reverted to pre-cinematic state.`);
    } catch (u) {
      (c = i == null ? void 0 : i.error) == null || c.call(i, `[${N}] Cinematic: error during revert:`, u);
    }
    return this.clearSnapshot(), !0;
  }
};
s(jd, "CinematicPlaybackSession");
let tu = jd;
const nu = /* @__PURE__ */ new Set(), nM = P("cinematic.playback-progress");
function iM(e) {
  for (const t of nu)
    try {
      t(e);
    } catch (n) {
      nM.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
s(iM, "emitPlaybackEvent");
function rM(e) {
  return nu.add(e), () => nu.delete(e);
}
s(rM, "onPlaybackProgress");
const oM = P("cinematic.gates");
async function aM(e, t, n, {
  AnimatorClass: i = gi,
  createAwaitPromiseFn: r = Dp,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const a = { ...e };
  oM.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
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
s(aM, "processGate");
function sM(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
s(sM, "getCrossSceneTransition");
async function lM({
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
  const u = sM(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${N}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), a == null || a(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(N, vi(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${N}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
s(lM, "handleCrossSceneTransition");
async function cM({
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
  buildSegmentTimeline: d = L0,
  computeDuration: f = od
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
    await uM({ tl: m, abortController: l });
  } catch (y) {
    if (y.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw y;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
s(cM, "runSegmentTimeline");
function uM({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
s(uM, "waitForTimelineOutcome");
async function dM({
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
  setSeenFlag: f = /* @__PURE__ */ s((g) => game.user.setFlag(N, g, !0), "setSeenFlag"),
  seenKey: h = vi,
  applyLandingStates: m = Hy
}) {
  return a.clearActiveRun(), l(e, t), c(), a.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${N}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${N}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
s(dM, "finalizeCinematicPlayback");
function fM({
  playbackSession: e,
  setPendingCinematic: t,
  getSceneId: n = /* @__PURE__ */ s(() => {
    var E;
    return (E = canvas.scene) == null ? void 0 : E.id;
  }, "getSceneId"),
  getSceneName: i = /* @__PURE__ */ s(() => {
    var E;
    return (E = canvas.scene) == null ? void 0 : E.name;
  }, "getSceneName"),
  getSceneCinematic: r = Va,
  resolveTargets: o = Qu,
  waitForTimeline: a = OA,
  waitForSelectorDependencies: l = $y,
  stopSounds: c = v0,
  emitEvent: u = iM,
  getProgress: d = qy,
  saveProgress: f = HA,
  clearSceneProgress: h = By,
  handleTransition: m = lM,
  logger: g = console,
  notifications: y = /* @__PURE__ */ s(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function E(b, T = "default", v = null) {
    var le, Z, ce;
    const S = b ?? n();
    if (!S) return;
    const k = `${S}:${T}`;
    if (v || (v = /* @__PURE__ */ new Set()), v.has(k)) {
      g.warn(`[${N}] Cinematic: circular transition detected at "${k}". Stopping chain.`), (Z = (le = y()) == null ? void 0 : le.warn) == null || Z.call(le, "Cinematic: circular transition detected, stopping.");
      return;
    }
    v.add(k), e.cancelRunning("replaced");
    const C = r(S, T);
    if (!C) {
      g.warn(`[${N}] Cinematic: no cinematic "${T}" on scene ${S}.`);
      return;
    }
    const I = await a();
    if (!I || n() !== S || (await l(), n() !== S)) return;
    const { targets: O, unresolved: x } = o(C);
    if (g.log(`[${N}] Cinematic "${T}": resolved ${O.size} targets`), x.length && g.warn(`[${N}] Cinematic "${T}": skipping ${x.length} unresolved: ${x.join(", ")}`), O.size === 0) {
      g.warn(`[${N}] Cinematic "${T}": no targets could be resolved on scene ${S}.`);
      return;
    }
    const D = F0(C);
    e.setSnapshot(p0(D, O), O);
    const F = d(S, T), $ = e.startWalker(), j = C.synchronized === !0 && game.user.isGM, R = Ry(C);
    if (R.length === 0) {
      g.warn(`[${N}] Cinematic "${T}": no segments to execute.`);
      return;
    }
    const { startIdx: V, completedSegments: G } = AA(R, F);
    F && V > 0 && g.log(`[${N}] Cinematic "${T}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), MA(C, O, { cinematicName: T }), xA(C, O, R, V);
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
        if (g.log(`[${N}] Cinematic "${T}": entering segment "${ue}"`), u({ type: "segment-start", segmentName: ue }), f(S, T, ue, [...G]), Ae.gate) {
          u({ type: "gate-wait", segmentName: ue, gate: Ae.gate });
          try {
            await aM(Ae.gate, O, $);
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
        if (NA(Ae, O, { cinematicName: T, segmentName: ue }), (ce = Ae.timeline) != null && ce.length && (await cM({
          id: S,
          cinematicName: T,
          segmentName: ue,
          segment: Ae,
          targets: O,
          Timeline: I,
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
        _A(Ae, O, { cinematicName: T, segmentName: ue }), u({ type: "segment-complete", segmentName: ue }), G.add(ue);
        const K = await m({
          sceneId: S,
          cinematicName: T,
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
      B = !0, g.error(`[${N}] Cinematic "${T}" error on scene ${S}:`, ie);
    }
    await dM({
      id: S,
      cinematicName: T,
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
  return s(E, "playCinematic"), { playCinematic: E };
}
s(fM, "createCinematicPlaybackController");
function mM({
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
  getGame: E = /* @__PURE__ */ s(() => globalThis.game, "getGame")
}) {
  let b = 0, T = null;
  function v(k) {
    T = k;
  }
  s(v, "setPendingCinematic");
  async function S() {
    var j;
    const k = ++b, C = e.withOperation(`canvas-ready-${k}`);
    if (C.event("canvas-ready", { generation: k, gameReady: (j = E()) == null ? void 0 : j.ready }), await i(), k !== b) return;
    C.debug("Game is ready.");
    const I = y(), O = I == null ? void 0 : I.scene;
    if (!O) {
      C.debug("No canvas scene; exiting.");
      return;
    }
    if (T && T.sceneId === O.id) {
      const R = T;
      T = null, C.info("Picking up pending cross-scene transition.", {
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
    T = null;
    const x = o(O.id);
    if (!x) {
      C.debug("No cinematic flag on scene; exiting.", { sceneId: O.id });
      return;
    }
    C.debug("Found cinematic flag data.", {
      sceneId: O.id,
      count: Object.keys(x.cinematics).length
    });
    const D = a(x);
    if (D.length === 0) {
      C.debug("No canvasReady cinematics; exiting.", { sceneId: O.id });
      return;
    }
    const F = l(O.id, D, d);
    if (k !== b) return;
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
      if (C.debug("All canvasReady cinematics already seen.", { sceneId: O.id }), hM(O.id, D, h), n.cancelActiveHandle("already-seen"), await r(), k !== b) return;
      gm({
        cinematics: D,
        sceneId: O.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), I.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (k === b && (C.info("Playing first unseen canvasReady cinematic.", {
      sceneId: O.id,
      cinematicName: $.name
    }), await r(), k === b)) {
      gm({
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
s(mM, "createCinematicCanvasReadyController");
function hM(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
s(hM, "clearAllCanvasReadyProgress");
function gm({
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
s(gm, "applyLandingStatesForCinematics");
const ld = new tu(), cd = P("cinematic"), gM = me("cinematic", { logger: cd });
let Wa = null;
const Vy = mM({
  logger: cd,
  playbackSession: ld,
  playCinematic: /* @__PURE__ */ s((...e) => Wa(...e), "playCinematic"),
  waitForReady: kA,
  waitForTagger: $y,
  getCinematicData: ol,
  listCanvasReadyCinematics: QA,
  findSavedProgressCandidate: ZA,
  findFirstUnseenCinematic: eM,
  listSeenCinematics: tM,
  getSavedProgress: qy,
  hasSeenCinematic: BA,
  clearProgress: By,
  resolveAllTargets: Qu,
  applyAllSegmentLandingStates: Hy
});
({ playCinematic: Wa } = fM({
  playbackSession: ld,
  setPendingCinematic: Vy.setPendingCinematic
}));
const pM = /* @__PURE__ */ s((e, t = "default") => UA({ sceneId: e, cinematicName: t }), "resetCinematic"), yM = /* @__PURE__ */ s((e, t, n = "default") => jA({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), bM = /* @__PURE__ */ s((e, t = "default") => VA({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), vM = /* @__PURE__ */ s((e, t = "default") => WA({ sceneId: e, cinematicName: t }), "getSeenStatus"), EM = /* @__PURE__ */ s((e, t) => GA({ sceneId: e, cinematicName: t }), "hasCinematic");
function TM() {
  ld.revert({ applyState: be, canvas });
}
s(TM, "revertCinematic");
function SM() {
  Hooks.on("getSceneControlButtons", (e) => {
    XA({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ s(() => {
        new Jc({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
s(SM, "registerEditorButton");
function CM() {
  return gM.run(() => {
    Hooks.on("canvasReady", Vy.onCanvasReady), SM(), Hooks.once("ready", () => {
      qA();
      const e = game.modules.get(N);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Wa,
        reset: pM,
        resetForUser: yM,
        resetForAll: bM,
        getSeenStatus: vM,
        has: EM,
        get: Va,
        list: $A,
        revert: TM,
        onPlaybackProgress: rM,
        TileAnimator: gi,
        registerBehaviour: ne,
        getBehaviour: ad,
        trigger: /* @__PURE__ */ s(async (t, n, i = "default") => {
          var a;
          const r = n ?? ((a = canvas.scene) == null ? void 0 : a.id);
          if (!r) return;
          const o = Va(r, i);
          o && (o.trigger && o.trigger !== t || await Wa(r, i));
        }, "trigger")
      }, cd.info("Cinematic API registered.", { version: 5 });
    });
  });
}
s(CM, "registerCinematicHooks");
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
  const r = On(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, a = [];
  for (const { placeable: g } of o) {
    const y = new gi(g, e.animation);
    y.start("idle"), a.push({ placeable: g, animator: y });
  }
  const l = document.getElementById("board");
  let c = null;
  const u = /* @__PURE__ */ s((g) => {
    const y = canvas.activeLayer;
    if (!y) return;
    const E = y.toLocal(g);
    if (!E || isNaN(E.x) || isNaN(E.y)) return;
    let b = !1;
    for (const { placeable: T, animator: v } of a)
      iu(T.document, E) ? (b = !0, v.state !== "hover" && v.setState("hover")) : v.state === "hover" && v.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ s((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const E = y.toLocal(g);
    isNaN(E.x) || isNaN(E.y) || !o.filter(({ doc: T }) => iu(T, E)).sort((T, v) => (v.doc.sort ?? 0) - (T.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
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
CM();
const Wy = P("placeable-picker"), wM = me("placeable-picker", { logger: Wy });
function LM() {
  return wM.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(N);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ s((t) => ja.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: On,
        /** Parse a selector string into { type, value }. */
        parseSelector: Ju,
        /** Build a selector string from { type, value }. */
        buildSelector: x0,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Gp,
        /** Canvas highlight utilities. */
        highlight: {
          add: Ua,
          remove: rr,
          has: uy,
          clearAll: dy
        }
      }, Wy.info("API registered.");
    });
  });
}
s(LM, "registerPlaceablePickerHooks");
LM();
const Br = "canvas-popup", IM = 100;
function kM(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
s(kM, "canvasToScreen");
function OM() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
s(OM, "getZoom");
function ru(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
s(ru, "resolveUnit");
function pm(e) {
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
s(pm, "resolveCanvasPopupAnchor");
function AM({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? MM(t).width : ru(e, n);
}
s(AM, "resolveCanvasPopupWidth");
function MM(e) {
  var i, r, o, a, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (a = globalThis.canvas) == null ? void 0 : a.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
s(MM, "getCanvasPopupAnchorSize");
function xM(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
s(xM, "getCanvasPopupAnchorPoint");
function NM(e, t) {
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
s(NM, "attachClickOutside");
function _M(e, t) {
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
s(_M, "attachRightClickOutside");
function DM(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return s(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
s(DM, "attachEscape");
function PM({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(NM(e, () => n("clickOutside"))), t.rightClickOutside && i.push(_M(e, () => n("rightClickOutside"))), t.escape && i.push(DM(e, () => n("escape"))), i;
}
s(PM, "attachCanvasPopupDismissals");
function FM({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = Br, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = IM;
  const n = document.createElement("div");
  return n.className = `${Br}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
s(FM, "createCanvasPopupDom");
function $M({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = AM({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
s($M, "applyCanvasPopupContentWidth");
function RM(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
s(RM, "setCanvasPopupContent");
function HM(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${Br}--visible`);
    });
    return;
  }
  e.classList.add(`${Br}--visible`);
}
s(HM, "revealCanvasPopupElement");
function BM(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${Br}--visible`);
  const n = /* @__PURE__ */ s(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
s(BM, "removeCanvasPopupElement");
const Go = 8, ym = 0.5, bm = Object.freeze({ x: -99999, y: -99999 });
function qM({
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
  const c = xM(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = OM(), d = o !== "screen", f = {
    x: c.x + ru(n.x, o),
    y: c.y + ru(n.y, o)
  }, h = kM(f);
  if (Math.abs(h.x - l.x) < ym && Math.abs(h.y - l.y) < ym)
    return { moved: !1, lastScreenPos: l };
  UM({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = jM({ rect: m, anchorX: i, anchorY: r }), y = a ? VM({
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
s(qM, "repositionCanvasPopup");
function UM({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
s(UM, "applyPopupScale");
function jM({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
s(jM, "computePopupOriginOffset");
function VM({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - Go, r = window.innerHeight - n.height - Go;
  return {
    x: Math.max(Go, Math.min(e, i)),
    y: Math.max(Go, Math.min(t, r))
  };
}
s(VM, "clampPopupPosition");
function WM({ logger: e }) {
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
s(WM, "createCanvasPopupEventBus");
var gn, Ge, ri;
const Vd = class Vd {
  constructor() {
    A(this, gn, null);
    A(this, Ge, null);
    A(this, ri, null);
  }
  bind(t, n) {
    L(this, ri, n), p(this, gn) == null && L(this, gn, Hooks.on("canvasPan", () => {
      var i;
      return (i = p(this, ri)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !p(this, Ge)) {
      L(this, Ge, () => {
        var o;
        return (o = p(this, ri)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(p(this, Ge));
      return;
    }
    !n && p(this, Ge) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(p(this, Ge)), L(this, Ge, null));
  }
  dispose() {
    var t;
    p(this, gn) != null && (Hooks.off("canvasPan", p(this, gn)), L(this, gn, null)), p(this, Ge) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(p(this, Ge)), L(this, Ge, null)), L(this, ri, null);
  }
};
gn = new WeakMap(), Ge = new WeakMap(), ri = new WeakMap(), s(Vd, "CanvasPopupTrackingController");
let ou = Vd;
const Al = /* @__PURE__ */ new Set(), GM = P("canvas-popup.core"), Wd = class Wd {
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
    this._anchor = pm(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((a = t.dismiss) == null ? void 0 : a.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = WM({ logger: GM }), this._tracking = new ou(), this._lastScreenPos = { ...bm };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = FM({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, $M({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), HM(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ s((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...PM({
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
    t && (BM(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    RM(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = pm(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...bm }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = qM({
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
s(Wd, "CanvasPopup");
let Ga = Wd;
const xn = "canvas-popup-options", zM = P("canvas-popup.option-list");
function YM({ sections: e = [] } = {}) {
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
          zM.error("Option list listener failed.", f, { event: l });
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
s(YM, "createOptionList");
const Gy = P("canvas-popup"), KM = me("canvas-popup", { logger: Gy });
function JM() {
  return KM.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(N);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: Ga,
        content: { createOptionList: YM }
      }, Gy.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => Ga.destroyAll());
  });
}
s(JM, "registerCanvasPopupHooks");
JM();
function XM(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
s(XM, "buildAnimatorConfig");
function QM(e, t, n, i, {
  AnimatorClass: r = gi
} = {}) {
  zy(e, i);
  const o = XM(n), a = new r(t, o);
  return a.start("idle"), i.set(e, a), a;
}
s(QM, "startHoverAnimator");
function zy(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
s(zy, "stopHoverAnimator");
const ZM = P("tile-interactions.click-animation");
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
function ex(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
s(ex, "captureRefGeometry");
async function tx(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = yr
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", a = i(o);
  if (!a) {
    ZM.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? ex(e) : null;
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
s(tx, "playClickAnimation");
function Yy(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
s(Yy, "hasAnimationStates");
function nx({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = Yy(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, a = i.macro || null;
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
s(nx, "buildWatchedPlaceableEntry");
const ix = "eidolon-utilities";
async function rx(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: a = /* @__PURE__ */ s(() => null, "getHoveredPlaceableId"),
  playAnimation: l = tx,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${ix}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), Yy(e.animConfig) && (r(d, e.placeable, e.animConfig), a() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
s(rx, "handleWatchedPlaceableClick");
function ox(e, t) {
  const n = e.shape;
  if (!n) return !1;
  const i = e.x ?? 0, r = e.y ?? 0, o = n.width ?? 0, a = n.height ?? 0, l = e.rotation ?? 0, c = i + o / 2, u = r + a / 2;
  let d = t.x - c, f = t.y - u;
  if (l !== 0) {
    const h = Math.toRadians(l), m = Math.cos(h), g = Math.sin(h), y = m * d + g * f, E = m * f - g * d;
    d = y, f = E;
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
      return !Array.isArray(h) || h.length < 6 ? !1 : ax(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= a;
    default:
      return !1;
  }
}
s(ox, "pointWithinDrawing");
function ax(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, a = r - 2; o < r; a = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[a], d = n[a + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
s(ax, "pointInPolygon");
function vm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
s(vm, "canvasEventToLocalPoint");
function Em(e, t, {
  pointWithinTileFn: n = iu,
  pointWithinDrawingFn: i = ox
} = {}) {
  let r = null, o = -1 / 0;
  for (const a of t.values()) {
    if (!(a.placeableType === "drawing" ? i(a.doc, e) : n(a.doc, e))) continue;
    const c = sx(a);
    c > o && (r = a, o = c);
  }
  return r;
}
s(Em, "hitTestWatchedPlaceables");
function sx(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
s(sx, "getPlaceableSortScore");
function lx({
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
s(lx, "updatePlaceableHoverState");
function cx({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
s(cx, "resetPlaceableHoverState");
function ux({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(a) {
    var f;
    const l = vm(a);
    if (!l) return;
    const c = Em(l, e.watchedPlaceables), u = document.getElementById("board"), d = lx({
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
    const l = vm(a);
    if (!l) return;
    const c = Em(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || rx(c, {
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
    const a = cx({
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
s(ux, "createBoardPointerController");
const xl = "eidolon-utilities", dx = "tile-animations", fx = "tile-interactions", mx = "idle-animation";
function hx(e) {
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
s(hx, "migrateIdleTweenToAlways");
function Ky(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, xl, dx);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, xl, mx), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, xl, fx);
  let r = [], o = [], a = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(hx);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? a = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], a = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || a.length > 0 || l.length > 0 ? { always: r, idle: o, hover: a, click: l } : null;
}
s(Ky, "readUnifiedConfig");
function gx({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Ky,
  buildEntry: i = nx,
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
  function d(b, T, v) {
    return e == null ? void 0 : e(b, T, v, a);
  }
  s(d, "startAnimator");
  function f(b) {
    return t == null ? void 0 : t(b, a);
  }
  s(f, "stopAnimator");
  function h() {
    for (const b of Array.from(a.keys()))
      f(b);
    o.clear(), c.clear(), u.hoveredPlaceableId = null, E();
  }
  s(h, "resetForRebuild");
  function m(b, T, v) {
    const S = n(b), k = i({ doc: b, placeable: T, placeableType: v, config: S });
    return k ? (o.set(b.id, k), k.hasAnimations && d(b.id, T, S), k) : null;
  }
  s(m, "registerPlaceable");
  function g(b, T) {
    const v = b == null ? void 0 : b.id;
    if (!v) return null;
    const S = b.object;
    if (!S)
      return y(b), null;
    const k = n(b), C = i({ doc: b, placeable: S, placeableType: T, config: k });
    return C ? (f(v), o.set(v, C), C.hasAnimations && d(v, S, k), C) : (y(b), null);
  }
  s(g, "updatePlaceable");
  function y(b) {
    const T = b == null ? void 0 : b.id;
    return T ? (f(T), o.delete(T), c.delete(T), u.hoveredPlaceableId === T && (u.hoveredPlaceableId = null, E()), !0) : !1;
  }
  s(y, "removePlaceable");
  function E() {
    if (u.savedCursor === null) return;
    const b = r();
    b && (b.style.cursor = u.savedCursor), u.savedCursor = null;
  }
  return s(E, "restoreSavedCursor"), {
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
s(gx, "createInteractionSession");
function px(e, t) {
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
s(px, "scanCanvasInteractionPlaceables");
function yx(e, {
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
s(yx, "attachBoardInteractionListeners");
function bx(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
s(bx, "detachBoardInteractionListeners");
let za = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Xt = gx({
  startHoverAnimator: QM,
  stopHoverAnimator: zy
}), Nl = ux({
  state: Xt.state,
  startHoverAnimator: Xt.startAnimator,
  stopHoverAnimator: Xt.stopAnimator
});
function vx(e, t, n) {
  Xt.registerPlaceable(e, t, n);
}
s(vx, "registerPlaceable");
function al() {
  Xt.resetForRebuild(), nb(), px(canvas, vx), Xt.hasWatchedPlaceables && tb();
}
s(al, "rebuild");
function Ex() {
  al();
}
s(Ex, "refreshInteractions");
function Jy(e) {
  Qy(e, "tile");
}
s(Jy, "updateTile");
function Tx(e) {
  Zy(e);
}
s(Tx, "removeTile");
function Xy(e) {
  Qy(e, "drawing");
}
s(Xy, "updateDrawing");
function Sx(e) {
  Zy(e);
}
s(Sx, "removeDrawing");
function Qy(e, t) {
  Xt.updatePlaceable(e, t), eb();
}
s(Qy, "updatePlaceable");
function Zy(e) {
  Xt.removePlaceable(e), eb();
}
s(Zy, "removePlaceable");
function eb() {
  if (!Xt.hasWatchedPlaceables) {
    nb();
    return;
  }
  za.pointerMove || tb();
}
s(eb, "syncListeners");
function tb() {
  const e = document.getElementById("board");
  za = yx(e, {
    onPointerMove: Nl.onPointerMove,
    onPointerDown: Nl.onPointerDown,
    onPointerLeave: Nl.onPointerLeave
  });
}
s(tb, "attachCurrentBoardListeners");
function nb() {
  const e = document.getElementById("board");
  za = bx(e, za);
}
s(nb, "detachCurrentBoardListeners");
const ib = [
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
], Cx = [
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
}, Si = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, Mi = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, ma = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, rb = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function ob(e, t) {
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
s(ob, "readEffectSlot");
function ab(e) {
  var u, d, f, h, m, g, y, E, b, T, v, S, k, C;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const I = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? Mi.fromColor, O = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((E = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : E.value) ?? Mi.toColor, x = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: I, toColor: O, mode: x, ...o };
  }
  if (t === "tile-scale") {
    const I = Number.parseFloat((T = e.querySelector(".ti-click__from-scale")) == null ? void 0 : T.value), O = Number.parseFloat((v = e.querySelector(".ti-click__to-scale")) == null ? void 0 : v.value);
    return Number.isNaN(I) || Number.isNaN(O) || I <= 0 || O <= 0 ? null : { type: "tile-scale", fromScale: I, toScale: O, ...o };
  }
  const a = ((S = e.querySelector(".ti-click__attribute")) == null ? void 0 : S.value) ?? Si.attribute, l = Number.parseFloat((k = e.querySelector(".ti-click__from")) == null ? void 0 : k.value), c = Number.parseFloat((C = e.querySelector(".ti-click__to")) == null ? void 0 : C.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: a, from: l, to: c, ...o };
}
s(ab, "readClickSlot");
function Tm(e, t) {
  var o, a, l;
  const n = ((a = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : a.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: _l(e, "ti-always-slot", t),
    idle: _l(e, "ti-idle-slot", t),
    hover: _l(e, "ti-hover-slot", t),
    click: wx(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
s(Tm, "readTileAnimationFormConfig");
function _l(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = ob(r, n);
    o && i.push(o);
  }
  return i;
}
s(_l, "readAllEffectSlots");
function wx(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = ab(n);
    i && t.push(i);
  }
  return t;
}
s(wx, "readAllClickConfigs");
const zo = "eidolon-utilities", Sm = "tile-animations", Lx = "tile-interactions", Ix = "idle-animation";
let $i = null;
function kx({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if ($i) {
      Cm(i);
      return;
    }
    const o = Tm(t, Ya);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && ($i = new gi(r, o), $i.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    Cm();
    const r = Tm(t, Ya), o = Ox(r), a = {
      [`flags.${zo}.-=${Sm}`]: null,
      [`flags.${zo}.-=${Lx}`]: null,
      [`flags.${zo}.-=${Ix}`]: null
    };
    e.update(a).then(() => {
      if (o)
        return e.update({ [`flags.${zo}.${Sm}`]: r });
    });
  });
}
s(kx, "bindTileAnimationSectionActions");
function Ox(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
s(Ox, "hasTileAnimationFormData");
function Cm(e = null) {
  $i && ($i.detach(), $i = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
s(Cm, "stopPreview");
function Ax(e, t) {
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
s(Ax, "appendInteractionOptions");
function Mx(e, t) {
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
  }), i.appendChild(a), Nx(i, o), e.appendChild(i);
}
s(Mx, "appendMacroField");
function xx(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
s(xx, "appendPreviewActions");
function Nx(e, t) {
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
s(Nx, "bindMacroDrop");
let Y = null;
function Dl() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
s(Dl, "clearInsertIndicators");
function wm(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
s(wm, "setDragActive");
function Ka(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
s(Ka, "notifyReorder");
function sb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    Y = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), wm(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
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
    e.classList.remove("is-dragging"), Dl(), wm(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    Y = null;
  });
}
s(sb, "makeDraggable");
function lb(e, { dropGroup: t, onDrop: n }) {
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
s(lb, "makeDropContainer");
function Ci(e, t, n) {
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
s(Ci, "buildSelectGroup");
function wi(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const a = document.createElement("input");
  a.type = "number", a.classList.add(t), a.value = String(n);
  for (const [l, c] of Object.entries(i)) a.setAttribute(l, c);
  return r.append(o, a), r;
}
s(wi, "buildNumberGroup");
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
function Lm(e) {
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
  const n = ib.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
s(Lm, "summarizeEffectConfig");
function Im(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const a = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${a} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = rb.find((a) => a.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
s(Im, "summarizeClickConfig");
function sl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const a = r.querySelector(".idle-anim__slot-title");
    a && (a.textContent = `${n} ${o + 1}`);
  });
}
s(sl, "renumberSlots");
function km(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = Gu(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const a = document.createElement("div");
  a.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Im(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", a.append(l, c, u, d), o.appendChild(a);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const h = document.createElement("div");
  h.classList.add("idle-anim__range-row"), h.appendChild(Ci("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), h.appendChild(Ci("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("idle-anim__type-fields"), f.appendChild(m);
  function g(T, v) {
    if (m.innerHTML = "", T === "tile-tint") {
      const S = nr(), k = v.fromColor ?? Mi.fromColor, C = v.toColor ?? Mi.toColor, I = v.mode ?? "oklch", O = document.createElement("div");
      O.classList.add("idle-anim__range-row"), O.appendChild(au("From", "ti-click__from-color", k)), O.appendChild(au("To", "ti-click__to-color", C)), m.appendChild(O), m.appendChild(Ci(
        "Interpolation",
        "ti-click__color-mode",
        S.map((x) => ({ value: x, label: x, selected: x === I }))
      ));
    } else if (T === "tile-scale") {
      const S = v.fromScale ?? ma.fromScale, k = v.toScale ?? ma.toScale, C = document.createElement("div");
      C.classList.add("idle-anim__range-row"), C.appendChild(wi("From", "ti-click__from-scale", S, { step: "0.01", min: "0.01" })), C.appendChild(wi("To", "ti-click__to-scale", k, { step: "0.01", min: "0.01" })), m.appendChild(C);
      const I = document.createElement("p");
      I.classList.add("idle-anim__hint"), I.textContent = "1.0 = original size. Scales from center.", m.appendChild(I);
    } else {
      const S = v.attribute ?? Si.attribute, k = v.from ?? Si.from, C = v.to ?? Si.to;
      m.appendChild(Ci(
        "Attribute",
        "ti-click__attribute",
        rb.map((O) => ({ value: O.value, label: O.label, selected: O.value === S }))
      ));
      const I = document.createElement("div");
      I.classList.add("idle-anim__range-row"), I.appendChild(wi("From", "ti-click__from", k, { step: "0.01" })), I.appendChild(wi("To", "ti-click__to", C, { step: "0.01" })), m.appendChild(I);
    }
  }
  s(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? Mi.period : Si.period), E = e.easing ?? "easeOutCubic";
  f.appendChild(wi("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(Ci(
    "Easing",
    "ti-click__easing",
    r.map((T) => ({ value: T, label: T, selected: T === E }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const T = b.value;
    g(T, T === "tile-tint" ? Mi : T === "tile-scale" ? ma : Si);
  }), a.addEventListener("click", (T) => {
    if (!T.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const v = ab(o);
      v && (u.textContent = Im(v));
    }
  }), d.addEventListener("click", (T) => {
    T.stopPropagation();
    const v = o.parentElement;
    o.remove(), v && sl(v, "ti-click-slot", "Animation");
  }), sb(o, { dropGroup: "click" }), o;
}
s(km, "buildClickSlot");
function Om(e, t, n, i) {
  const r = e.name ?? "float", o = Gu(), a = nr(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = Lm(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(_x(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function y(b, T) {
    g.innerHTML = "";
    const v = Ya[b];
    if (v)
      for (const S of v) {
        const k = T[S.key] ?? S.default;
        if (S.type === "color")
          g.appendChild(au(S.label, `ti-effect__${S.key}`, k));
        else if (S.type === "select") {
          let C;
          S.options === "interpolation" ? C = a.map((I) => ({ value: I, label: I, selected: I === k })) : Array.isArray(S.options) ? C = S.options.map((I) => ({ value: I.value, label: I.label, selected: I.value === k })) : C = o.map((I) => ({ value: I, label: I, selected: I === k })), g.appendChild(Ci(S.label, `ti-effect__${S.key}`, C));
        } else
          g.appendChild(wi(S.label, `ti-effect__${S.key}`, k, S.attrs ?? {}));
      }
  }
  s(y, "renderParams"), y(r, e), l.appendChild(m);
  const E = l.querySelector(".ti-effect__type");
  return E == null || E.addEventListener("change", () => {
    y(E.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const T = ob(l, Ya);
      T && (f.textContent = Lm(T));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const T = l.parentElement;
    l.remove(), T && sl(T, n, i);
  }), sb(l, { dropGroup: "effect" }), l;
}
s(Om, "buildEffectSlot");
function _x(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of ib) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const a = document.createElement("optgroup");
  a.label = "Tweens";
  for (const l of Cx) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), a.appendChild(c);
  }
  return r.appendChild(a), n.appendChild(r), n;
}
s(_x, "buildEffectTypeSelect");
function Dx(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = km(ma, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const a = document.createElement("p");
  a.classList.add("idle-anim__hint"), a.textContent = "One-shot animation on click.", e.appendChild(a);
  for (let l = 0; l < t.length; l++)
    r.appendChild(km(t[l], l));
  return e.appendChild(r), lb(r, {
    dropGroup: "click",
    onDrop() {
      sl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
s(Dx, "appendClickSection");
const Px = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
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
    const m = d.querySelectorAll(`.${r}`).length, g = Om(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(Om(i[m], m, r, o));
  return e.appendChild(d), lb(d, {
    dropGroup: a,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of Px)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      sl(d, r, o);
    }
  }), d;
}
s(Pl, "buildEffectCategory");
const Fx = "eidolon-idle-animation", $x = "fa-solid fa-wave-pulse";
function Rx(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
s(Rx, "getPlaceableDocument");
function Hx(e) {
  const t = Ky(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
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
  }), Dx(n, t.click ?? []), Ax(n, t), Mx(n, t), xx(n), n;
}
s(Hx, "buildSectionContent");
function cb(e, t) {
  var l;
  const n = ge(t);
  if (!n) return;
  const i = Rx(e);
  if (!i) return;
  const r = Bu(e, n, Fx, "Animations", $x);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = Hx(i);
  r.appendChild(a), (l = e.setPosition) == null || l.call(e, { height: "auto" }), kx({ doc: i, section: a, parentForm: o });
}
s(cb, "renderAnimationSection");
P("idle-animations.loop-runner");
const Ja = /* @__PURE__ */ new Map();
function ub(e) {
  const t = Ja.get(e);
  t && (t.controller.abort(), Ja.delete(e), t.restore());
}
s(ub, "stopLoopByKey");
function db(e) {
  const t = `${e}::`;
  for (const n of [...Ja.keys()])
    n.startsWith(t) && ub(n);
}
s(db, "stopLoopsForTile");
function fb() {
  for (const e of [...Ja.keys()])
    ub(e);
}
s(fb, "stopAllLoops");
const ud = "eidolon-utilities", mb = P("tile-interactions"), Bx = me("tile-interactions", { logger: mb }), hb = ["tile-animations", "tile-interactions", "idle-animation"];
function qx() {
  fb(), al();
}
s(qx, "onCanvasTearDown");
function Ux() {
  fb(), al();
}
s(Ux, "onCanvasReady$2");
function jx(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[ud];
  !n || !hb.some((o) => o in n || `-=${o}` in n) || (db(e.id), Jy(e));
}
s(jx, "onUpdateTile");
function Vx(e) {
  Jy(e);
}
s(Vx, "onCreateTile");
function Wx(e) {
  db(e.id), Tx(e);
}
s(Wx, "onDeleteTile");
function Gx(e, t) {
  cb(e, t);
}
s(Gx, "onRenderTileConfig");
function zx(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[ud];
  !n || !hb.some((o) => o in n || `-=${o}` in n) || Xy(e);
}
s(zx, "onUpdateDrawing");
function Yx(e) {
  Xy(e);
}
s(Yx, "onCreateDrawing");
function Kx(e) {
  Sx(e);
}
s(Kx, "onDeleteDrawing");
function Jx(e, t) {
  cb(e, t);
}
s(Jx, "onRenderDrawingConfig");
function Xx() {
  return Bx.run(() => {
    Hooks.on("canvasTearDown", qx), Hooks.on("canvasReady", Ux), Hooks.on("createTile", Vx), Hooks.on("updateTile", jx), Hooks.on("deleteTile", Wx), Hooks.on("renderTileConfig", Gx), Hooks.on("createDrawing", Yx), Hooks.on("updateDrawing", zx), Hooks.on("deleteDrawing", Kx), Hooks.on("renderDrawingConfig", Jx), Hooks.once("ready", () => {
      const e = game.modules.get(ud);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: al,
        refresh: Ex
      }, mb.info("Tile Interactions API registered."));
    });
  });
}
s(Xx, "registerTileInteractionHooks");
Xx();
const Xa = /* @__PURE__ */ new Map(), Qx = P("door-links.behavior-registry");
function dd(e, t) {
  Xa.has(e) && Qx.warn("Door-link behavior already registered; overwriting.", { name: e }), Xa.set(e, t);
}
s(dd, "registerBehavior");
function gb(e) {
  return Xa.get(e);
}
s(gb, "getBehavior");
function Qa() {
  return Xa;
}
s(Qa, "getAllBehaviors");
const Zx = {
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
}, eN = {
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
}, qr = "eidolon-utilities", su = "door-links", pb = "door-link-default";
function kt(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[qr]) == null ? void 0 : n[su]) ?? {};
}
s(kt, "getDoorLinks");
function Ur(e, t) {
  const n = { [`flags.${qr}.${su}`]: t }, i = kt(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${qr}.${su}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
s(Ur, "setDoorLinks");
function tN(e, t) {
  const n = kt(e);
  let i = !1;
  const r = {};
  for (const [o, a] of Object.entries(n)) {
    const l = a.filter((c) => c !== t);
    l.length !== a.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Ur(e, r) : null;
}
s(tN, "removeWallFromAllLinks");
function fd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[qr]) == null ? void 0 : n[pb]) ?? null;
}
s(fd, "getDefaultState");
function yb(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${qr}.${pb}`]: t }, { render: !1 });
}
s(yb, "captureDefaultState");
function bb(e) {
  return fd(e) ? Promise.resolve() : yb(e);
}
s(bb, "ensureDefaultState");
const nN = P("door-links.controller");
async function vb(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = kt(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, a = [];
  let l = null;
  for (const c of r) {
    const u = gb(c);
    if (!u) {
      nN.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = fd(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            a.push({ _id: f, ...g });
          } else {
            l || (l = iN(n, e.id));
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
s(vb, "onDoorStateChange");
function iN(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = kt(i);
    for (const o of Object.values(r))
      for (const a of o)
        n.has(a) || n.set(a, []), n.get(a).push(i);
  }
  return n;
}
s(iN, "buildReverseIndex");
const jr = /* @__PURE__ */ new WeakMap(), Za = /* @__PURE__ */ new Set();
function md(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  lu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [a, l, c, u] = e.document.c, d = a - e.x, f = l - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), y = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const T of y)
    g.lineStyle(T.w, n, T.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const E = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const T = {
      elapsed: 0,
      fn: /* @__PURE__ */ s((v) => {
        T.elapsed += v;
        const S = (Math.sin(T.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * S);
      }, "fn")
    };
    canvas.app.ticker.add(T.fn), E.pulseData = T, Za.add(T);
  }
  return jr.set(e, E), !0;
}
s(md, "highlightWall");
function lu(e) {
  var n, i;
  if (!e) return;
  const t = jr.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), Za.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), jr.delete(e));
}
s(lu, "removeWallHighlight");
function Eb() {
  var t, n, i;
  for (const r of Za)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  Za.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = jr.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), jr.delete(r));
    }
}
s(Eb, "clearWallHighlights");
let Pn = null;
function rN(e) {
  var y, E, b, T, v;
  Pn && Pn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: a } = e;
  let l = null;
  (y = canvas.walls) == null || y.activate();
  for (const S of ((E = canvas.walls) == null ? void 0 : E.controlled) ?? [])
    (b = S.release) == null || b.call(S);
  const c = /* @__PURE__ */ s((S, k) => {
    var O, x, D;
    if (!k) return;
    const C = S.document ?? S;
    if (a && C.id === a) {
      (O = ui.notifications) == null || O.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(C.id)) {
      (x = S.release) == null || x.call(S), n == null || n(C);
      return;
    }
    (D = S.release) == null || D.call(S), t(C);
  }, "onControl"), u = /* @__PURE__ */ s((S, k) => {
    k ? (l = S, md(S, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === S && (lu(S), l = null);
  }, "onHover"), d = /* @__PURE__ */ s((S) => {
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ s((S) => {
    S.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (T = canvas.stage) == null || T.addEventListener("rightclick", f), (v = ui.notifications) == null || v.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var S;
    Pn && (Pn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.removeEventListener("rightclick", f), l && (lu(l), l = null), i == null || i());
  }
  return s(g, "cancel"), Pn = { cancel: g }, { cancel: g };
}
s(rN, "enterWallPickMode");
function oN() {
  Pn && Pn.cancel();
}
s(oN, "cancelWallPickMode");
function aN(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
s(aN, "formatWallCoords");
function sN(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
s(sN, "shortWallId");
function Tb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
s(Tb, "collectLinkedWallIds");
function lN(e) {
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
s(lN, "classifyWall");
function cN(e, t) {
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
s(cN, "pruneDoorLinks");
async function uN({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ s(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = Tb(n), o = [];
  for (const a of e) {
    const l = a == null ? void 0 : a.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
s(uN, "addSelectedWallsToBehavior");
async function dN({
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
s(dN, "recaptureLinkedWallDefaults");
function fN({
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
s(fN, "selectLinkedWallPlaceables");
function mN({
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
s(mN, "highlightLinkedWalls");
function hd(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: a } = lN(e);
  r.classList.add(a), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${sN(e.id)}  ${aN(e)}`, l.appendChild(c);
  const u = fd(e);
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
    g && md(g, { color: ((y = Qa().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
s(hd, "buildWallEntry");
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
const mt = "eidolon-door-links";
function hN(e, t, n, i, r, o) {
  const a = document.createElement("div");
  a.classList.add("dl-behavior-section"), a.dataset.behavior = e;
  const { count: l, wallList: c } = gN(a, t, n);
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
    h && c.appendChild(hd(h, e, i, d));
  }
  return pN(a, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), yN(a, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), bN(a, c, r), a;
}
s(hN, "buildBehaviorSection");
function gN(e, t, n) {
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
s(gN, "appendBehaviorSectionChrome");
function Fl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
s(Fl, "createHeaderButton");
function pN(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: a
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), rN({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ s(() => Tb(es(e.closest(`.${mt}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ s(async (u) => {
        await bb(u), t.appendChild(hd(u, n, i, a)), o(), r();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ s((u) => {
        const d = e.closest(`.${mt}`), f = d == null ? void 0 : d.querySelector(`.dl-wall-entry[data-wall-id="${u.id}"]`);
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
s(pN, "bindPickButton");
function yN(e, t, {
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
    const d = await uN({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: es(e.closest(`.${mt}`)),
      ensureDefaultState: bb
    });
    for (const y of d.addedDocs)
      t.appendChild(hd(y, e.dataset.behavior, i, a));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
s(yN, "bindAddSelectedButton");
function bN(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((a) => a.dataset.wallId);
    fN({
      wallIds: o,
      getWall: /* @__PURE__ */ s((a) => n.walls.get(a), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
s(bN, "bindSelectAllButton");
function ar(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(mt);
  const r = kt(e), { links: o, pruned: a } = cN(r, (m) => t.walls.has(m));
  a && Ur(e, o);
  const l = Qa(), c = /* @__PURE__ */ s(() => {
    const m = es(i);
    Ur(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const y = o[m] ?? [];
    i.appendChild(hN(m, g, y, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var E;
    m.stopPropagation();
    const g = es(i), y = await dN({
      links: g,
      getWall: /* @__PURE__ */ s((b) => t.walls.get(b), "getWall"),
      captureDefaultState: yb
    });
    (E = ui.notifications) == null || E.info(`Re-captured defaults for ${y.count} linked wall(s).`), n();
  }), i.appendChild(u), mN({
    links: o,
    getWall: /* @__PURE__ */ s((m) => t.walls.get(m), "getWall"),
    behaviors: Qa(),
    highlightWall: md
  });
  const d = /* @__PURE__ */ s((m, g) => {
    var b;
    const y = ((b = m.document) == null ? void 0 : b.id) ?? m.id, E = i.querySelector(`.dl-wall-entry[data-wall-id="${y}"]`);
    E && E.classList.toggle("dl-wall-entry--selected", g);
  }, "syncSelection"), f = Hooks.on("controlWall", d);
  i._dlSelectionHookId = f;
  for (const m of i.querySelectorAll(".dl-wall-entry")) {
    const g = t.walls.get(m.dataset.wallId);
    (h = g == null ? void 0 : g.object) != null && h.controlled && m.classList.add("dl-wall-entry--selected");
  }
  return i;
}
s(ar, "buildDoorLinksContent");
const Yo = "eidolon-door-links", vN = "Links", EN = "fa-solid fa-link";
function TN(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
s(TN, "findV2Body");
function SN(e, t, n, i) {
  const r = TN(t);
  if (!r) return !1;
  if (r.querySelector(`.${mt}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var c;
    (c = o.querySelector(`.${mt}`)) == null || c.remove(), o.appendChild(ar(n, i, l));
  }, "refresh");
  return o.appendChild(ar(n, i, l)), r.appendChild(o), !0;
}
s(SN, "injectAsFieldset");
function CN(e, t, n, i) {
  var l;
  const r = Bu(e, t, Yo, vN, EN);
  if (!r) return !1;
  if (e._eidolonActiveTab === Yo && Mu(e, Yo), r.querySelector(`.${mt}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = /* @__PURE__ */ s(() => {
    var c;
    e._eidolonActiveTab = Yo, (c = r.querySelector(`.${mt}`)) == null || c.remove(), r.appendChild(ar(n, i, a));
  }, "refresh");
  return r.appendChild(ar(n, i, a)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
s(CN, "injectAsTab");
function wN(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${mt}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var d;
    (d = o.querySelector(`.${mt}`)) == null || d.remove(), o.appendChild(ar(n, i, l));
  }, "refresh");
  o.appendChild(ar(n, i, l));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
s(wN, "injectAsFormSection");
function $l(e, t) {
  var c;
  const n = ge(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(SN(e, n, i, r) || CN(e, n, i, r) || wN(e, n, i, r))) return;
  const a = `close${e.constructor.name}`, l = Hooks.on(a, (u) => {
    if (u === e) {
      Eb(), oN();
      const d = n.querySelector(`.${mt}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(a, l);
    }
  });
}
s($l, "renderDoorLinksTab");
const LN = "eidolon-utilities", Sb = P("door-links"), IN = me("door-links", { logger: Sb });
function kN(e, t) {
  t.ds !== void 0 && e.door !== 0 && vb(e, t.ds);
}
s(kN, "onUpdateWall");
function ON(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && tN(i, n);
}
s(ON, "onDeleteWall");
function AN(e, t) {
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
s(AN, "onRenderWallConfig$1");
async function MN(e) {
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
    const d = kt(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((y) => {
        const E = c.get(y);
        return E ? (h = !0, E) : y;
      });
    h && await Ur(u, f);
  }
}
s(MN, "onCreateScene");
function xN() {
  Eb();
}
s(xN, "onCanvasReady$1");
function NN() {
  return IN.run(() => {
    Hooks.on("updateWall", kN), Hooks.on("deleteWall", ON), Hooks.on("renderWallConfig", AN), Hooks.on("createScene", MN), Hooks.on("canvasReady", xN), Hooks.once("ready", () => {
      const e = game.modules.get(LN);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: dd,
        getBehavior: gb,
        getAllBehaviors: Qa,
        getDoorLinks: kt,
        setDoorLinks: Ur,
        triggerDoor: vb
      }, Sb.info("API registered.");
    });
  });
}
s(NN, "registerDoorLinksHooks");
const Vr = "eidolon-utilities", ts = "tokenOccluder", Am = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function gd(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of wb(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const a = kt(r);
    Object.values(a).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
s(gd, "getLinkedDoorIds");
function Cb(e, t = e == null ? void 0 : e.parent) {
  var r, o, a;
  const n = gd(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, Vr, ts)) ?? ((a = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[Vr]) == null ? void 0 : a[ts]) ?? {};
  return {
    enabled: i.enabled ?? Am.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : Am.gateByLinkedDoors)
  };
}
s(Cb, "getTokenOccluderConfig");
function _N(e, t = e == null ? void 0 : e.parent) {
  const n = Cb(e, t);
  if (!n.enabled) return !1;
  const i = gd(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = PN(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
s(_N, "isTokenOccluderActive");
function DN(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${Vr}.${ts}`) || t != null && t(e, `flags.${Vr}.door-links`));
}
s(DN, "touchesTokenOccluderState");
function wb(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(wb, "getSceneWalls");
function PN(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : wb(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
s(PN, "getSceneWall");
function pd(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
s(pd, "getTokenCenter");
function FN(e) {
  const t = pd(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), a = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return RN([
    t,
    { x: a, y: c },
    { x: l, y: c },
    { x: a, y: u },
    { x: l, y: u }
  ]);
}
s(FN, "getTokenTestPoints");
function Lb(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const a = $N(o, t, n, i);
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
s(Lb, "inspectWallIntersection");
function $N(e, t, n, i) {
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
s($N, "getWallIntersection");
function RN(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
s(RN, "dedupePoints");
function HN({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = pd,
  getTestPoints: o = FN,
  inspectIntersection: a = Lb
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
    const m = BN({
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
s(HN, "evaluateTokenOcclusionState");
function BN({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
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
    const d = qN({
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
s(BN, "evaluateViewerOcclusion");
function qN({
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
s(qN, "evaluateSampleOcclusion");
function UN({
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
s(UN, "applyOccludedTokenVisibility");
const jN = "eidolon-utilities", Rl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), yd = P("token-occluders");
let Li = null, Ri = !1, bd = 0;
function VN() {
  Li = null;
}
s(VN, "invalidateTokenOccluderCache");
function vd() {
  VN();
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
s(vd, "refreshTokenOccluders");
function WN(e) {
  return Ri = !!e, yd.info(`Token occluder debug ${Ri ? "enabled" : "disabled"}.`), Ri;
}
s(WN, "setTokenOccluderDebug");
function GN() {
  return {
    debugEnabled: Ri,
    visibilityCheckCount: bd,
    activeWallIds: Sd().map((e) => e.document.id),
    visionSourceIds: Td().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
s(GN, "getTokenOccluderDebugState");
function cu() {
  var i;
  const e = zN();
  if (!e) return !1;
  if (e[Rl]) return !0;
  const t = /* @__PURE__ */ s(function(o, ...a) {
    o(...a), Mm(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(jN, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Rl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ s(function(...o) {
    n.apply(this, o), Mm(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Rl] = { mode: "direct", original: n }, !0;
}
s(cu, "patchTokenVisibilityGetter");
function Ib(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
s(Ib, "getOriginalTokenVisibility");
function zN() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
s(zN, "findRefreshVisibilityOwner");
function Mm(e) {
  bd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Ri && xm(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = Ed(e);
  Ri && xm(e, t, n), n.occluded && UN({ token: e, occlusion: n });
}
s(Mm, "applyTokenOccluderVisibility");
function Ed(e) {
  return HN({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: Td(),
    occluderWalls: Sd()
  });
}
s(Ed, "evaluateTokenOcclusion");
function Td() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
s(Td, "getVisionSources");
function Sd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Li == null ? void 0 : Li.sceneId) === e) return Li.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => _N(r.document));
  return Li = { sceneId: e, walls: t }, t;
}
s(Sd, "getActiveOccluderWalls");
function xm(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  yd.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: bd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
s(xm, "logVisibilityCheck");
function YN({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((a) => a.document.id),
    selectedWallIds: n.map((a) => a.document.id),
    activeOccluderWallIds: Sd().map((a) => a.document.id),
    visionSourceIds: Td().map((a) => {
      var l;
      return (l = a.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((a) => ({
      tokenId: a.document.id,
      name: a.name,
      center: pd(a),
      coreVisible: Ib(a),
      isVisible: a.isVisible,
      occlusion: Ed(a)
    }))
  };
  return e && yd.info("Token occluder debug report.", i), i;
}
s(YN, "debugSelectedTokenOccluders");
const Nm = "eidolon-token-occluder";
function KN(e, t) {
  var f, h;
  const n = ge(t);
  if (!n || n.querySelector(`.${Nm}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = Cb(i), o = gd(i), a = `flags.${Vr}.${ts}`, l = document.createElement("fieldset");
  l.className = Nm, l.innerHTML = `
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
  const c = JN(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${a}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
s(KN, "renderTokenOccluderWallConfig");
function JN(e) {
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
s(JN, "findMountPoint");
const XN = "eidolon-utilities", QN = P("token-occluders"), ZN = me("token-occluders", { logger: QN });
function e_() {
  cu(), vd();
}
s(e_, "onCanvasReady");
function Hl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !DN(t) || vd());
}
s(Hl, "onWallMutation");
function t_(e, t) {
  KN(e, t);
}
s(t_, "onRenderWallConfig");
function _m() {
  const e = game.modules.get(XN);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: vd,
    setDebug: WN,
    getDebugState: GN,
    debugSelection: YN,
    evaluateToken: /* @__PURE__ */ s((t) => Ed(Dm(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ s((t, n, i) => Lb(n_(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ s((t) => Ib(Dm(t)), "getOriginalVisibility")
  });
}
s(_m, "registerApi");
function kb() {
  return ZN.run(() => {
    Hooks.on("canvasReady", e_), Hooks.on("renderWallConfig", t_), Hooks.on("createWall", (e) => Hl(e)), Hooks.on("deleteWall", (e) => Hl(e)), Hooks.on("updateWall", Hl), Hooks.once("ready", () => {
      cu(), _m();
    }), game.ready && (cu(), _m());
  });
}
s(kb, "registerTokenOccluderHooks");
function Dm(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s(Dm, "resolveToken");
function n_(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s(n_, "resolveWall");
kb();
dd("reflect", Zx);
dd("passthru", eN);
NN();
kb();
const ll = "eidolon-utilities", Ob = "sceneLinks";
function Ye(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[ll]) == null ? void 0 : n[Ob]) ?? [];
}
s(Ye, "getSceneLinks");
function cl(e, t, n = {}) {
  return e.update({ [`flags.${ll}.${Ob}`]: t }, n);
}
s(cl, "setSceneLinks");
function ns(e, { label: t, target: n }, i = {}) {
  const r = Ye(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : cl(e, [...r, { label: t, target: n }], i);
}
s(ns, "addSceneLink");
function Wr(e, t, n = {}) {
  const i = Ye(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : cl(e, r, n);
}
s(Wr, "removeSceneLink");
function i_(e, t) {
  const n = t.toLowerCase();
  return Ye(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
s(i_, "findLinkByLabel");
function r_(e, t, n, i = {}) {
  const o = Ye(e).map((a) => a.target === t ? { ...a, label: n } : a);
  return cl(e, o, i);
}
s(r_, "updateLinkLabel");
const Ab = "syncLinkedCriteria";
function Cd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[ll]) == null ? void 0 : n[Ab]) === !0;
}
s(Cd, "getSyncLinkedCriteria");
function Mb(e, t, n = {}) {
  return e.update({ [`flags.${ll}.${Ab}`]: !!t }, n);
}
s(Mb, "setSyncLinkedCriteria");
function sr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
s(sr, "resolveScene$1");
async function xb(e) {
  const t = sr(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
s(xb, "navigateToLink");
let pi = !1;
function o_() {
  return pi;
}
s(o_, "isSyncing");
async function a_(e, t, n, i) {
  pi = !0;
  try {
    await ns(e, { label: n, target: t.id }), await ns(t, { label: i, target: e.id });
  } finally {
    pi = !1;
  }
}
s(a_, "addBidirectionalLink");
async function s_(e, t) {
  pi = !0;
  try {
    await Wr(e, t.id), await Wr(t, e.id);
  } finally {
    pi = !1;
  }
}
s(s_, "removeBidirectionalLink");
async function l_(e) {
  pi = !0;
  try {
    for (const t of game.scenes)
      Ye(t).some((i) => i.target === e) && await Wr(t, e);
  } finally {
    pi = !1;
  }
}
s(l_, "cleanupDanglingLinks");
let Bl = !1;
async function c_(e, t) {
  if (Bl || !Cd(e)) return;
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
      const l = {}, c = _o(o, a);
      for (const [u, d] of Object.entries(t)) {
        const f = a.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (l[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(l).length > 0 && await Hu(l, o);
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
s(c_, "onCriteriaStateApplied");
function u_({
  currentScene: e,
  scenes: t,
  localizeFn: n = w
} = {}) {
  const i = d_(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: f_(n)
  };
}
s(u_, "buildAddLinkContext");
function d_(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Nb(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
s(d_, "buildSceneGroups");
function Nb(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(Nb, "getFolderPath");
function f_(e) {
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
s(f_, "buildAddLinkLabels");
async function m_({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = sr,
  addLink: a = ns,
  addBidirectional: l = a_,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, y;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await a(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((y = c == null ? void 0 : c.warn) == null || y.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
s(m_, "submitSceneLink");
function h_({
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
  }, "positionDropdown"), m = g_(d), g = /* @__PURE__ */ s((v) => {
    const S = (v || "").toLowerCase().trim();
    if (!S) {
      m.sort((C, I) => C.folderPath.localeCompare(I.folderPath));
      for (const C of m) {
        C.groupEl.style.display = "", u.appendChild(C.groupEl);
        for (const I of C.options)
          I.style.display = "", u.appendChild(I);
      }
      return;
    }
    for (const C of m) {
      const I = C.folderPath.toLowerCase();
      let O = !1;
      for (const x of C.options) {
        const F = x.textContent.toLowerCase().includes(S) || I.includes(S);
        x.style.display = F ? "" : "none", F && (O = !0);
      }
      C.groupEl.style.display = O ? "" : "none", C._hasVisible = O;
    }
    const k = [...m].sort((C, I) => {
      if (C._hasVisible !== I._hasVisible) return C._hasVisible ? -1 : 1;
      const O = lc(n, C.folderPath), x = lc(n, I.folderPath);
      return O !== x ? x - O : C.folderPath.localeCompare(I.folderPath);
    });
    for (const C of k) {
      u.appendChild(C.groupEl);
      for (const I of C.options)
        u.appendChild(I);
    }
  }, "filter"), y = /* @__PURE__ */ s(() => {
    requestAnimationFrame(() => {
      const v = n ? u.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(n)}"]:not([style*="display: none"])`) : u.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
      v && v.scrollIntoView({ block: "start" });
    });
  }, "scrollToCurrentFolder"), E = /* @__PURE__ */ s(() => {
    g(a.value === f ? "" : a.value), h(), u.style.display = "block", y(), setTimeout(() => {
      const v = /* @__PURE__ */ s((S) => {
        o.contains(S.target) || u.contains(S.target) || (b(), document.removeEventListener("pointerdown", v, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", v, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ s(() => {
    u.style.display = "none", a.value = f;
  }, "closeDropdown"), T = /* @__PURE__ */ s((v, S) => {
    i(v), t && (t.value = v), f = S, a.value = S, l && (l.style.display = v ? "" : "none"), u.style.display = "none";
  }, "select");
  a.addEventListener("focus", () => {
    a.select(), E();
  }), a.addEventListener("input", () => {
    g(a.value), h(), u.style.display = "block", a.value.trim() || y();
  }), u.addEventListener("pointerdown", (v) => {
    const S = v.target.closest(".eidutil-scene-option");
    S && (v.preventDefault(), v.stopPropagation(), T(S.dataset.id, S.textContent.trim()));
  }), l && l.addEventListener("click", (v) => {
    v.preventDefault(), T("", ""), a.focus();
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
s(h_, "activateScenePicker");
function g_(e) {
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
s(g_, "buildDropdownGroupIndex");
const Pm = "eidolon-utilities";
var nh, pn, Xi, Io, oi, _s, Qi, dt, _b, Db, Or, Ds;
const $t = class $t extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    A(this, dt);
    A(this, pn, null);
    A(this, Xi, null);
    A(this, Io, "browse");
    A(this, oi, null);
    A(this, _s, null);
    A(this, Qi, null);
    // ── Submit ────────────────────────────────────────────────────────────
    A(this, Ds, /* @__PURE__ */ s(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), a = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await m_({
        sourceScene: p(this, pn),
        targetId: o,
        label: a,
        addReverse: l,
        reverseLabel: c
      })).success && (p(this, Xi) && p(this, Xi).call(this), this.close());
    }, "#onSubmit"));
    L(this, pn, i ?? null), L(this, Xi, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return u_({
      currentScene: p(this, pn),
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
        h.preventDefault(), M(this, dt, _b).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    h_({
      root: r,
      hiddenTarget: o,
      currentFolder: Nb(p(this, pn)),
      onSelect: /* @__PURE__ */ s((f) => {
        L(this, Qi, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ s((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const a = r.querySelector('input[name="targetUuid"]');
    a && a.addEventListener("input", () => {
      if (p(this, Io) !== "uuid") return;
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
    M(this, dt, Or).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
pn = new WeakMap(), Xi = new WeakMap(), Io = new WeakMap(), oi = new WeakMap(), _s = new WeakMap(), Qi = new WeakMap(), dt = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
_b = /* @__PURE__ */ s(function(n) {
  L(this, Io, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, Qi) && (r.value = p(this, Qi)), M(this, dt, Or).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const a = o.value.trim();
      r.value = a.startsWith("Scene.") ? a.slice(6) : a;
    }
    M(this, dt, Or).call(this);
  } else n === "sidebar" && M(this, dt, Db).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
Db = /* @__PURE__ */ s(function() {
  var d;
  M(this, dt, Or).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = p(this, pn)) == null ? void 0 : d.id, o = this.element, a = o == null ? void 0 : o.querySelector('input[name="target"]'), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ s((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), L(this, _s, m), a && (a.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), L(this, oi, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), Or = /* @__PURE__ */ s(function() {
  p(this, oi) && (p(this, oi).call(this), L(this, oi, null));
}, "#cleanupSidebar"), Ds = new WeakMap(), s($t, "AddLinkApplication"), U($t, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te($t, $t, "DEFAULT_OPTIONS"),
  {
    id: `${Pm}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((nh = te($t, $t, "DEFAULT_OPTIONS")) == null ? void 0 : nh.classes) ?? [], "standard-form", "themed"])),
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
)), U($t, "PARTS", {
  content: {
    template: `modules/${Pm}/templates/scene-links-add.html`
  }
});
let uu = $t;
const Fm = "eidolon-utilities";
var ih, ko, yn, Zi, Ps;
const Rt = class Rt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...a } = n ?? {};
    super(a);
    A(this, ko, null);
    A(this, yn, null);
    A(this, Zi, null);
    A(this, Ps, /* @__PURE__ */ s(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await r_(p(this, ko), p(this, yn).target, r), p(this, Zi) && p(this, Zi).call(this), this.close());
    }, "#onSubmit"));
    L(this, ko, i ?? null), L(this, yn, r ?? null), L(this, Zi, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = sr((i = p(this, yn)) == null ? void 0 : i.target);
    return {
      label: ((r = p(this, yn)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = p(this, yn)) == null ? void 0 : o.target) ?? "",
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
ko = new WeakMap(), yn = new WeakMap(), Zi = new WeakMap(), Ps = new WeakMap(), s(Rt, "EditLinkApplication"), U(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${Fm}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((ih = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : ih.classes) ?? [], "standard-form", "themed"])),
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
)), U(Rt, "PARTS", {
  content: {
    template: `modules/${Fm}/templates/scene-links-edit.html`
  }
});
let du = Rt;
const $m = "eidolon-utilities";
var rh, ai, bn, er, Fs;
const Ht = class Ht extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...a } = n ?? {};
    super(a);
    A(this, ai, null);
    A(this, bn, null);
    A(this, er, null);
    A(this, Fs, /* @__PURE__ */ s(async (n) => {
      var a;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((a = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : a.checked) ?? !1, o = sr(p(this, bn));
      r && o ? await s_(p(this, ai), o) : await Wr(p(this, ai), p(this, bn)), p(this, er) && p(this, er).call(this), this.close();
    }, "#onSubmit"));
    L(this, ai, i ?? null), L(this, bn, r ?? null), L(this, er, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = sr(p(this, bn)), i = n ? Ye(n).some((r) => {
      var o;
      return r.target === ((o = p(this, ai)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? p(this, bn) ?? "",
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
ai = new WeakMap(), bn = new WeakMap(), er = new WeakMap(), Fs = new WeakMap(), s(Ht, "RemoveLinkApplication"), U(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${$m}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((rh = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : rh.classes) ?? [], "standard-form", "themed"])),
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
)), U(Ht, "PARTS", {
  content: {
    template: `modules/${$m}/templates/scene-links-remove.html`
  }
});
let fu = Ht;
const p_ = "eidolon-utilities", y_ = `modules/${p_}/templates/scene-links-tab.html`, Ko = P("scene-links.config-tab"), b_ = {
  log: Ko.debug.bind(Ko),
  group: Ko.debug.bind(Ko),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, v_ = yi(uu), E_ = yi(du), T_ = yi(fu), S_ = xu({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => w_(e, t, n), "renderContent"),
  logger: b_
});
function C_() {
  return S_.register();
}
s(C_, "registerSceneLinksConfigTab");
function w_(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  ul(e, t, i);
}
s(w_, "renderLinksTab");
async function ul(e, t, n) {
  var c, u, d;
  const i = n ?? ke(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = Ye(i).map((f) => {
    const h = sr(f.target);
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
  const l = await a(y_, {
    description: w("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: Cd(i),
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
  t.innerHTML = l, L_(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
s(ul, "renderLinksTabContent");
function L_(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((a) => {
    a.addEventListener("click", (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && xb(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      if (!c) return;
      const u = Ye(i).find((d) => d.target === c);
      u && await O_(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && await k_(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (a) => {
    a.preventDefault(), await I_(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", Mb(i, o.checked);
  });
}
s(L_, "bindTabEvents");
function I_(e, t, n) {
  e._eidolonActiveTab = "scene-links", v_({
    scene: n,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(I_, "openAddDialog");
function k_(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", T_({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(k_, "openRemoveDialog");
function O_(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", E_({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ul(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(O_, "openEditDialog");
const A_ = "eidolon-utilities", Pb = P("scene-links"), M_ = me("scene-links", { logger: Pb });
function x_(e) {
  o_() || l_(e.id);
}
s(x_, "onDeleteScene");
function N_() {
  return M_.run(() => {
    C_(), Hooks.on("deleteScene", x_), Hooks.on("eidolon-utilities.criteriaStateApplied", c_), Hooks.once("ready", () => {
      const e = game.modules.get(A_);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: Ye,
        setSceneLinks: cl,
        addSceneLink: ns,
        removeSceneLink: Wr,
        findLinkByLabel: i_,
        navigateToLink: xb,
        getSyncLinkedCriteria: Cd,
        setSyncLinkedCriteria: Mb
      }, Pb.info("API registered.");
    });
  });
}
s(N_, "registerSceneLinksHooks");
N_();
const _n = "application/x-foundry-region-shape";
function __({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
s(__, "serializeShapeDragPayload");
function D_(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
s(D_, "parseShapeDragPayload");
function P_({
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
  const l = e.sourceRegionUuid === t, c = Rm(i, n.length);
  if (l && !r && (c === a || c === a + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(a, 1);
    const h = Rm(i, f.length), m = a < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: a } : null
  };
}
s(P_, "createShapeDropPlan");
function Rm(e, t) {
  return e === -1 ? t : e;
}
s(Rm, "resolveInsertIndex");
const Hm = ["rs-shape--insert-before", "rs-shape--insert-after"], Bm = ["is-dragging", "rs-drop-over"];
function wd(e = document) {
  for (const t of e.querySelectorAll(Hm.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...Hm);
}
s(wd, "clearAllShapeDragIndicators");
function Fb(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
s(Fb, "setShapeDragContainersActive");
function F_(e, t = document) {
  wd(t), Fb(e, !1);
  for (const n of t.querySelectorAll(Bm.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...Bm);
}
s(F_, "cleanupShapeDragClasses");
function $_(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
s($_, "ensureShapeDragHandle");
function qm(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
s(qm, "computeShapeDropMode");
function R_(e, t) {
  wd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
s(R_, "markShapeInsertPosition");
const Ld = /* @__PURE__ */ new Map();
function Um() {
  return Array.from(Ld.values(), (e) => e.container);
}
s(Um, "trackedContainers");
async function jm(e, t, n) {
  const i = D_(e.dataTransfer.getData(_n)), r = P_({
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
s(jm, "handleShapeDrop");
function H_(e, t) {
  const n = ge(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, a = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of a) {
    const c = Number(l.dataset.shapeIndex);
    $_(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = __({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(_n, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), Fb(Um(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(_n) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", R_(l, qm(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), wd(), !d.dataTransfer.types.includes(_n)) return;
      const h = qm(l, d.clientY) === "before" ? c : c + 1;
      jm(d, i, h);
    }), l.addEventListener("dragend", () => {
      F_(Um());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes(_n) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes(_n) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes(_n) && jm(l, i, -1);
  }), Ld.set(i.uuid, { app: e, container: o });
}
s(H_, "injectShapeDragHandles");
function B_(e) {
  const t = e.document;
  t && Ld.delete(t.uuid);
}
s(B_, "cleanupShapeDrag");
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
const q_ = 32;
function U_(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
s(U_, "polygonToPath");
function j_(e, t, n) {
  const { x: i, y: r, width: o, height: a, rotation: l } = e;
  let c = i * t, u = r * t, d = (i + o) * t, f = (r + a) * t;
  if (!l)
    return c = Math.round(c), u = Math.round(u), d = Math.round(d), f = Math.round(f), [new n.IntPoint(c, u), new n.IntPoint(d, u), new n.IntPoint(d, f), new n.IntPoint(c, f)];
  const h = (c + d) / 2, m = (u + f) / 2;
  c -= h, u -= m, d -= h, f -= m;
  const g = l * Math.PI / 180, y = Math.cos(g), E = Math.sin(g);
  return [
    new n.IntPoint(Math.round(y * c - E * u + h), Math.round(E * c + y * u + m)),
    new n.IntPoint(Math.round(y * d - E * u + h), Math.round(E * d + y * u + m)),
    new n.IntPoint(Math.round(y * d - E * f + h), Math.round(E * d + y * f + m)),
    new n.IntPoint(Math.round(y * c - E * f + h), Math.round(E * c + y * f + m))
  ];
}
s(j_, "rectangleToPath");
function V_(e, t, n, i) {
  const { x: r, y: o, radius: a } = e, l = r * t, c = o * t, u = a * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
s(V_, "circleToPath");
function W_(e, t, n, i) {
  const { x: r, y: o, radiusX: a, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = a * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), y = Math.sin(m), E = [];
  for (let b = 0; b < i; b++) {
    const T = 2 * Math.PI * b / i, v = Math.cos(T) * f, S = Math.sin(T) * h;
    E.push(new n.IntPoint(Math.round(u + g * v - y * S), Math.round(d + y * v + g * S)));
  }
  return E;
}
s(W_, "ellipseToPath");
function hu(e, t, n, i = {}) {
  const r = i.vertexCount ?? q_;
  switch (e.type) {
    case "polygon":
      return U_(e.points, t, n);
    case "rectangle":
      return j_(e, t, n);
    case "circle":
      return V_(e, t, n, r);
    case "ellipse":
      return W_(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
s(hu, "shapeToClipperPath");
function $b(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
s($b, "clipperPathToPolygonShape");
const G_ = 100, z_ = 32;
function Rb(e, t, n = {}) {
  const i = n.scalingFactor ?? G_, r = n.vertexCount ?? z_, o = [], a = [];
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
    for (const { path: T, hole: v } of mu(u))
      v || h.push(T);
    const m = [];
    for (const T of a) {
      const v = hu(T, i, t, { vertexCount: r });
      t.Clipper.Orientation(v) || v.reverse(), m.push(v);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const E = [];
    for (const T of y)
      t.Clipper.Orientation(T) && T.reverse(), E.push(T);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(E, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of mu(d))
    f.push($b(h, i, m));
  return f;
}
s(Rb, "mergeShapes");
function Y_(e, t) {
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
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = Rb(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
s(Y_, "injectMergeButton");
var oh, cr, Hb, Bb;
const qe = class qe extends $e(Fe) {
  constructor() {
    super(...arguments);
    A(this, cr);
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
    super._onRender(n, i), M(this, cr, Hb).call(this);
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
cr = new WeakSet(), Hb = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, cr, Bb).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Bb = /* @__PURE__ */ s(async function() {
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
}, "#doApply"), s(qe, "GlobalVisibilityApplication"), U(qe, "APP_ID", `${N}-global-visibility`), U(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((oh = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : oh.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
    template: `modules/${N}/templates/global-visibility.html`
  }
});
let gu = qe;
function qb(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(hu(o, t, n, { vertexCount: i }));
  return r;
}
s(qb, "nonHoleShapePaths");
function Vm(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
s(Vm, "unionClipperPaths");
function K_(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const a = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > a);
}
s(K_, "clipperPathsHaveAreaIntersection");
function J_(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
s(J_, "subtractClipperPathsToPolyTree");
function X_(e) {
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
              const y = m - c, E = g - u, b = f * y - h * E + c, T = h * y + f * E + u;
              b < t && (t = b), T < n && (n = T), b > i && (i = b), T > r && (r = T), o = !0;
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
s(X_, "regionShapesBBox");
function Q_(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
s(Q_, "bboxesOverlap");
const Ub = 100, jb = 32;
function Z_(e, t, n = {}) {
  const i = n.scalingFactor ?? Ub, r = n.vertexCount ?? jb, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = X_(c);
    if (!u) continue;
    const d = qb(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const a = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      Q_(o[l].bbox, o[c].bbox) && K_(o[l].paths, o[c].paths, t, i) && (a.add(o[l].region), a.add(o[c].region));
  return [...a];
}
s(Z_, "findOverlappingRegions");
function eD(e, t, n = {}) {
  const i = n.scalingFactor ?? Ub, r = n.vertexCount ?? jb;
  let o = [];
  const a = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = qb(u, i, t, r);
    if (l === 0) {
      o = Vm(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = J_(d, o, t), h = [];
    for (const { path: g, hole: y } of mu(f))
      h.push($b(g, i, y));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    a.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = Vm(m, t);
  }
  return a;
}
s(eD, "resolveOverlaps");
var ah, Yt, vn, Lt, An, Vb, Wb, Gb;
const Ue = class Ue extends $e(Fe) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    A(this, An);
    /** @type {object[]} Ordered region documents. */
    A(this, Yt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    A(this, vn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    A(this, Lt, null);
    L(this, Yt, [...n.regions ?? []]);
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    return {
      regions: p(this, Yt).map((n) => ({
        id: n.id,
        name: n.name,
        color: n.color ?? "#999999",
        shapeCount: (n.shapes ?? []).length,
        isSingle: (n.shapes ?? []).length === 1,
        excluded: p(this, vn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, An, Vb).call(this);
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
    const i = Z_(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new Ue({ regions: i }).render(!0);
  }
};
Yt = new WeakMap(), vn = new WeakMap(), Lt = new WeakMap(), An = new WeakSet(), Vb = /* @__PURE__ */ s(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, An, Wb).call(this, i);
  for (const a of n.querySelectorAll("[data-action='toggle-exclude']"))
    a.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(a.dataset.index), u = p(this, Yt)[c];
      u && (p(this, vn).has(u.id) ? p(this, vn).delete(u.id) : p(this, vn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, An, Gb).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Wb = /* @__PURE__ */ s(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      L(this, Lt, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(p(this, Lt))), requestAnimationFrame(() => r.classList.add("is-dragging"));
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
      if (p(this, Lt) == null) return;
      const a = Number(r.dataset.index), l = r.getBoundingClientRect(), c = l.top + l.height / 2;
      let u = o.clientY < c ? a : a + 1;
      const d = p(this, Lt);
      if (d === u || d + 1 === u) {
        L(this, Lt, null);
        return;
      }
      const [f] = p(this, Yt).splice(d, 1);
      d < u && u--, p(this, Yt).splice(u, 0, f), L(this, Lt, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      L(this, Lt, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Gb = /* @__PURE__ */ s(async function() {
  const n = p(this, Yt).filter((a) => !p(this, vn).has(a.id)), i = eD(n, ClipperLib);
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
}, "#doResolve"), s(Ue, "OverlapResolverApplication"), U(Ue, "APP_ID", `${N}-overlap-resolver`), U(Ue, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ue, Ue, "DEFAULT_OPTIONS"),
  {
    id: Ue.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((ah = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : ah.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
    template: `modules/${N}/templates/overlap-resolver.html`
  }
});
let pu = Ue;
function tD(e, t) {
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
    for (const E of f) {
      const b = (E.shapes ?? []).map((v) => foundry.utils.deepClone(v)), T = Rb(b, ClipperLib);
      T && (T.length >= b.length || h.push({ _id: E.id, shapes: T }));
    }
    if (h.length === 0) {
      ui.notifications.info("Nothing to merge — all regions already have simple shapes.");
      return;
    }
    await canvas.scene.updateEmbeddedDocuments("Region", h);
    const m = h.reduce((E, b) => E + b.shapes.length, 0);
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
s(tD, "injectRegionLegendButtons");
const nD = P("region-shapes"), iD = me("region-shapes", { logger: nD });
function rD() {
  return iD.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      H_(e, t), Y_(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      B_(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      tD(e, t);
    });
  });
}
s(rD, "registerRegionShapeHooks");
rD();
const xi = N, Id = "softVisionAttenuation", kd = "softVisionBrightness", Od = "softVisionContrast", Ad = "softVisionSaturation", Ar = "softFade", Ni = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function Jo(e) {
  try {
    const t = Number(game.settings.get(xi, e));
    return Number.isFinite(t) ? t : Ni[Wm(e)];
  } catch {
    return Ni[Wm(e)] ?? 0;
  }
}
s(Jo, "getNumberSetting");
function Wm(e) {
  return {
    [Id]: "attenuation",
    [kd]: "brightness",
    [Od]: "contrast",
    [Ad]: "saturation"
  }[e];
}
s(Wm, "settingToDefaultKey");
function oD(e) {
  game.settings.register(xi, Id, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: Ni.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, kd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: Ni.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, Od, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Ni.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(xi, Ad, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Ni.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
s(oD, "registerSettings");
const aD = P("soft-vision.vision-mode");
function sD() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
s(sD, "getVisionModeClass");
function lD() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
s(lD, "getColorAdjustmentsShader");
function cD() {
  const e = sD(), t = lD();
  return !e || !t ? null : new e({
    id: Ar,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: Jo(Id),
        brightness: Jo(kd),
        contrast: Jo(Od),
        saturation: Jo(Ad)
      }
    }
  });
}
s(cD, "buildSoftVisionMode");
function ql() {
  var t;
  const e = cD();
  return e ? (CONFIG.Canvas.visionModes[Ar] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (aD.warn("Required classes not available yet; deferring."), !1);
}
s(ql, "refreshVisionMode");
const zb = P("soft-vision"), uD = me("soft-vision", { logger: zb });
function dD() {
  return uD.run(() => {
    Hooks.once("init", () => {
      oD(ql);
    }), Hooks.once("setup", () => {
      ql();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[Ar] || ql();
      const e = game.modules.get(xi);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: Ar,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(Ar, !0);
        }
      }, zb.info("API registered.");
    });
  });
}
s(dD, "registerSoftVisionHooks");
dD();
const yu = N, bu = "softLightFade", ut = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), Gm = P("soft-light.shader-patch"), fD = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, mD = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, Ul = "uniform float saturation;", hD = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function gD() {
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
s(gD, "collectIlluminationShaders");
function pD(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf(Ul);
  if (n === -1)
    return Gm.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + Ul.length) + fD + t.slice(n + Ul.length), r = i.indexOf(hD);
  if (r === -1)
    return Gm.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + mD + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: ut.enabled,
    softFadeThreshold: ut.threshold,
    softFadeSaturation: ut.saturation,
    softFadeBrightness: ut.brightness
  }), !0;
}
s(pD, "patchShaderClass");
function yD() {
  const e = gD();
  let t = 0;
  for (const n of e)
    pD(n) && t++;
  return t;
}
s(yD, "patchIlluminationShaders");
const bD = P("soft-light.uniforms");
function vD() {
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
s(vD, "getBaseLightSourceProto");
function ED() {
  const e = vD();
  if (!e)
    return bD.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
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
    r.softFadeEnabled = !0, r.softFadeThreshold = a.threshold ?? ut.threshold, r.softFadeSaturation = a.saturation ?? ut.saturation, r.softFadeBrightness = a.brightness ?? ut.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
s(ED, "patchUniformUpdater");
function TD() {
  Hooks.on("renderAmbientLightConfig", SD);
}
s(TD, "registerLightConfigUI");
function SD(e, t) {
  var b, T, v, S;
  const n = ge(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((T = r.getFlag) == null ? void 0 : T.call(r, yu, bu)) ?? {}, a = o.enabled ?? ut.enabled, l = o.threshold ?? ut.threshold, c = o.saturation ?? ut.saturation, u = o.brightness ?? ut.brightness, d = `flags.${yu}.${bu}`, f = document.createElement("fieldset");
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
  const h = f.querySelector('input[type="checkbox"]'), m = f.querySelector(".eidolon-soft-light-threshold-group"), g = f.querySelector(".eidolon-soft-light-saturation-group"), y = f.querySelector(".eidolon-soft-light-brightness-group"), E = [m, g, y];
  h == null || h.addEventListener("change", () => {
    const k = h.checked;
    for (const C of E)
      C && (C.style.opacity = k ? "" : "0.5");
  });
  for (const k of f.querySelectorAll('input[type="range"]')) {
    const C = (v = k.parentElement) == null ? void 0 : v.querySelector(".range-value");
    C && k.addEventListener("input", () => {
      C.textContent = k.value;
    });
  }
  (S = e.setPosition) == null || S.call(e, { height: "auto" });
}
s(SD, "handleRender");
const vu = P("soft-light"), CD = me("soft-light", { logger: vu });
function wD() {
  return CD.run(() => {
    Hooks.once("init", () => {
      const e = yD();
      vu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      ED() && vu.info("Uniform updater installed.");
    }), TD();
  });
}
s(wD, "registerSoftLightHooks");
wD();
const Gr = ["left", "right", "up", "down"], Eu = { left: "Left", right: "Right", up: "Up", down: "Down" }, Tu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, LD = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, ID = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function Yb(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
s(Yb, "detectDirection");
function Kb(e, t) {
  return Xb(e, t == null ? void 0 : t.ENTER, "first");
}
s(Kb, "findEnterSegment");
function Jb(e, t) {
  return Xb(e, t == null ? void 0 : t.EXIT, "last");
}
s(Jb, "findExitSegment");
function kD(e, t, n, i) {
  const r = OD(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? Kb(e, i) : Jb(e, i);
  if (!o) return !1;
  const a = Yb(o.from, o.to);
  return n === "enter" ? r.has(ID[a]) : r.has(a);
}
s(kD, "matchesDirection");
function OD(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => Gr.includes(n)));
}
s(OD, "parseDirectionSet");
function Xb(e, t, n) {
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
s(Xb, "findMovementSegment");
function Qb({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (a) => a.active && a.isGM && a.can("TOKEN_CREATE") && a.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(AD), !!o[0].isSelf);
}
s(Qb, "shouldTeleport");
function AD(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || MD(e.id, t.id);
}
s(AD, "compareTeleportExecutors");
function MD(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
s(MD, "compareUserIds");
async function xD({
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
s(xD, "handleDirectionalTeleportEvent");
function Zb(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((r) => (r = globalThis.PIXI) == null ? void 0 : r.Rectangle)()
} = {}) {
  const o = e.document.parent, a = o.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const l = ND(t.document.elevation, e.bottom, e.top), c = t.getCenterPoint({ x: 0, y: 0 });
  let u;
  if (!a.isGridless) {
    const g = [], [y, E, b, T] = a.getOffsetRange(
      new i(0, 0, o.dimensions.width, o.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let v = y; v < b; v++)
      for (let S = E; S < T; S++) {
        const k = a.getCenterPoint({ i: v, j: S });
        if (!e.polygonTree.testPoint(k)) continue;
        const C = t.getSnappedPosition({ x: k.x - c.x, y: k.y - c.y });
        C.x = Math.round(C.x), C.y = Math.round(C.y), C.elevation = l, e.polygonTree.testPoint(t.getCenterPoint(C)) && t.testInsideRegion(e, C) && g.push(C);
      }
    g.length !== 0 && (u = g[Math.floor(n() * g.length)]);
  }
  if (u) return u;
  const { vertices: d, indices: f } = e.triangulation, h = [];
  let m = 0;
  for (let g = 0; g < f.length; g += 3) {
    const y = f[g] * 2, E = f[g + 1] * 2, b = f[g + 2] * 2, T = Math.abs(
      (d[E] - d[y]) * (d[b + 1] - d[y + 1]) - (d[b] - d[y]) * (d[E + 1] - d[y + 1])
    ) / 2;
    m += T, h.push(T);
  }
  for (let g = 0; g < 10; g++) {
    let y, E = m * n();
    for (y = 0; y < h.length - 1 && (E -= h[y], !(E < 0)); y++)
      ;
    const b = 3 * y, T = f[b] * 2, v = f[b + 1] * 2, S = f[b + 2] * 2, k = Math.sqrt(n()), C = n(), I = k * (1 - C), O = k * C, x = Math.round(
      d[T] + (d[v] - d[T]) * I + (d[S] - d[T]) * O - c.x
    ), D = Math.round(
      d[T + 1] + (d[v + 1] - d[T + 1]) * I + (d[S + 1] - d[T + 1]) * O - c.y
    ), F = { x, y: D, elevation: l };
    if (e.polygonTree.testPoint(t.getCenterPoint(F)) && t.testInsideRegion(e, F)) {
      u = F;
      break;
    }
  }
  if (!u) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return u;
}
s(Zb, "getRandomDestination");
function ND(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
s(ND, "clamp");
async function ev(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((d) => (d = ((u) => (u = globalThis.CONFIG) == null ? void 0 : u.Region)()) == null ? void 0 : d.objectClass)(),
  TokenObjectClass: o = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Token)()) == null ? void 0 : h.objectClass)(),
  TokenDocumentImplementation: a = ((m) => (m = globalThis.TokenDocument) == null ? void 0 : m.implementation)(),
  combats: l = ((g) => (g = globalThis.game) == null ? void 0 : g.combats)() ?? [],
  socket: c = ((y) => (y = globalThis.game) == null ? void 0 : y.socket)()
} = {}) {
  const E = t.parent, b = e.parent, T = t.object ?? new r(t);
  let v;
  if (b === E)
    v = e;
  else {
    const I = e.toObject();
    delete I._id, v = a.fromSource(I, { parent: E });
  }
  const S = v.object ?? new o(v);
  S.animationContexts.size !== 0 && v.reset();
  let k;
  try {
    k = i(T, S);
  } finally {
    t.object || T.destroy({ children: !0 }), (!v.id || !v.object) && S.destroy({ children: !0 });
  }
  if (e === v)
    return await e.update(k, { teleport: !0, forced: !0 }), { destinationToken: e, destination: k, crossScene: !1 };
  v.updateSource(k);
  const C = v.toObject();
  E.tokens.has(e.id) ? delete C._id : C._id = e.id, v = await a.create(v, {
    parent: E,
    keepId: !0
  });
  for (const I of l) {
    const O = [];
    for (const x of I.combatants)
      x.sceneId === b.id && x.tokenId === e.id && O.push({
        _id: x.id,
        sceneId: E.id,
        tokenId: v.id
      });
    O.length && await I.updateEmbeddedDocuments("Combatant", O);
  }
  return await e.delete(), n.isSelf ? b.isView && await E.view() : b.id === n.viewedScene && await c.emit("pullToScene", E.id, n.id), { destinationToken: v, destination: k, crossScene: !0 };
}
s(ev, "teleportTokenToRegion");
function _D({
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
      return Yb(c, u);
    }
    static _findEnterSegment(c) {
      return Kb(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return Jb(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return kD(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static async _onTokenMoveIn(c) {
      this.event !== "enter" || !this.destination || c.data.forced || a._matchesDirection(
        c.data.segments,
        this.directions,
        "enter"
      ) && await a._handleTeleport.call(this, c);
    }
    static async _onTokenMoveOut(c) {
      this.event !== "exit" || !this.destination || c.data.forced || a._matchesDirection(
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
      await xD({
        behavior: this,
        event: c,
        fromUuidSyncFn: fromUuidSync,
        RegionDocumentClass: RegionDocument,
        canvasAnimation: CanvasAnimation,
        confirmDialog: /* @__PURE__ */ s((u, d) => a._confirmDialog(u, d), "confirmDialog"),
        teleportToken: /* @__PURE__ */ s((u, d, f) => a._teleportToken(u, d, f), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ s((u, d, f) => a._shouldTeleport(u, d, f), "shouldTeleport"),
        logPrefix: o
      });
    }
    static _shouldTeleport(c, u, d) {
      return Qb({ token: c, destination: u, user: d, users: game.users });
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
      return Zb(c, u);
    }
    static async _teleportToken(c, u, d) {
      await ev(c, u, d, {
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
s(_D, "createDirectionalTeleportRegionBehaviorType");
function DD(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = tv(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, a = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${a}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: a, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
s(DD, "buildRegionIndex");
function tv(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(tv, "buildFolderPath");
function PD(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
s(PD, "filterRegionIndex");
function FD(e, {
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
s(FD, "buildRegionGroups");
function $D(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
s($D, "parseRegionUuid");
function RD(e, t) {
  var o, a, l;
  const n = $D(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (a = i.regions) == null ? void 0 : a.get) == null ? void 0 : l.call(a, n.regionId)) ?? null : null;
}
s(RD, "resolveRegionUuid");
function HD(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), a = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !a || !l) return;
  zm(e, t), t && t.addEventListener("change", () => zm(e, t));
  const c = /* @__PURE__ */ s(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ s(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ s(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= Gr.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ s(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of l.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ s((m) => {
    const g = nv(t), y = document.createElement("span");
    y.classList.add("eidutil-pill"), y.dataset.value = m, y.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${Eu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(y);
  }, "addPill");
  i.addEventListener("click", (m) => {
    const g = m.target.closest(".eidutil-pill-remove");
    g && (m.preventDefault(), g.closest(".eidutil-pill").remove(), c(), u(), d(), f());
  }), a.addEventListener("pointerdown", (m) => {
    m.preventDefault(), m.stopPropagation(), f();
    const g = l.style.display === "none";
    l.style.display = g ? "block" : "none", g && setTimeout(() => {
      const y = /* @__PURE__ */ s((E) => {
        l.contains(E.target) || (l.style.display = "none", document.removeEventListener("pointerdown", y, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", y, !0);
    }, 0);
  }), l.addEventListener("pointerdown", (m) => {
    const g = m.target.closest(".eidutil-pill-option");
    g && (m.preventDefault(), m.stopPropagation(), h(g.dataset.value), c(), l.style.display = "none", u(), d());
  });
}
s(HD, "activateDirectionPills");
function nv(e) {
  return (e == null ? void 0 : e.value) === "enter" ? LD : Tu;
}
s(nv, "getDirectionIconMap");
function zm(e, t) {
  const n = nv(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
s(zm, "refreshDirectionPillIcons");
function BD(e, t, n) {
  const i = e.querySelector('input[type="hidden"]'), r = e.querySelector(".eidutil-region-search"), o = e.querySelector(".eidutil-region-uuid"), a = e.querySelector(".eidutil-region-mode"), l = e.querySelector(".eidutil-region-clear"), c = e.querySelector(".eidutil-region-dropdown");
  if (!i || !r || !o || !a || !c) return;
  let u = null, d = r.value || "", f = !1;
  const h = /* @__PURE__ */ s(() => (u || (u = DD(game.scenes)), u), "ensureIndex"), m = /* @__PURE__ */ s((v) => {
    const S = h(), k = PD(S, v);
    if (k.length === 0) {
      c.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const C = FD(k, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: lc
    });
    let I = "";
    for (const O of C) {
      I += `<div class="eidutil-region-group-label"${O.isCurrentScene ? ' data-current-scene="true"' : ""}>${ea(O.key)}</div>`;
      for (const x of O.items)
        I += `<a class="eidutil-region-option" data-uuid="${ea(x.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${ea(x.regionName)}</a>`;
    }
    c.innerHTML = I;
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
  }, "closeDropdown"), E = /* @__PURE__ */ s((v, S) => {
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
    const k = S.dataset.uuid, C = S.textContent.trim(), I = h().find((O) => O.uuid === k);
    E(k, I ? `${I.regionName} — ${I.sceneName}` : C);
  }), l && l.addEventListener("click", (v) => {
    v.preventDefault(), E("", ""), o.value = "", r.focus();
  });
  const b = /* @__PURE__ */ s((v) => {
    f = v, r.style.display = v ? "none" : "", o.style.display = v ? "" : "none", c.style.display = "none", a.querySelector("i").className = v ? "fa-solid fa-search" : "fa-solid fa-keyboard", a.title = v ? "Switch to search" : "Switch to UUID paste", v ? (o.value = i.value, o.focus(), o.select()) : (r.value = d, r.focus(), r.select());
  }, "setMode");
  a.addEventListener("click", (v) => {
    v.preventDefault(), b(!f);
  });
  const T = /* @__PURE__ */ s(() => {
    const v = o.value.trim();
    if (!v) {
      E("", "");
      return;
    }
    const S = RD(v, game.scenes);
    if (S) {
      const k = S.parent;
      E(v, `${S.name} — ${(k == null ? void 0 : k.name) || "?"}`), o.value = v;
    } else
      o.classList.add("eidutil-region-uuid-error"), setTimeout(() => o.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  o.addEventListener("keydown", (v) => {
    v.key === "Enter" ? (v.preventDefault(), T()) : v.key === "Escape" && o.blur();
  }), o.addEventListener("blur", T), r.addEventListener("keydown", (v) => {
    if (v.key === "Escape")
      y(), r.blur();
    else if (v.key === "Enter") {
      v.preventDefault();
      const S = c.querySelector(".eidutil-region-option");
      S && S.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
s(BD, "activateRegionPicker");
function qD(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) HD(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = tv(i == null ? void 0 : i.folder), a = t.querySelectorAll(".eidutil-region-picker");
  for (const u of a) BD(u, r, o);
}
s(qD, "bindDirectionalTeleportConfigInteractions");
function UD(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
s(UD, "getRegionPickerDisplayLabel");
function jD({ name: e, uuid: t = "", displayLabel: n = "", escape: i }) {
  return `<input type="hidden" name="${i(e)}" value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
s(jD, "buildRegionPickerInputHtml");
function VD({ name: e, currentValue: t = "", escape: n }) {
  const i = WD(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${Tu[c]}"></i> <span>${Eu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", a = i.length >= Gr.length ? ' style="display:none"' : "", l = Gr.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${Tu[c]}"></i> ${Eu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${a}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
s(VD, "buildDirectionPillsInputHtml");
function WD(e) {
  return e ? e.split(",").filter((t) => Gr.includes(t)) : [];
}
s(WD, "getSelectedDirections");
function GD({ StringField: e, escape: t = ea }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = UD(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = jD({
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
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = VD({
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
s(GD, "createDirectionalTeleportFieldClasses");
const iv = "eidolon-utilities", zD = "directionalTeleport", jl = `${iv}.${zD}`, YD = `[${iv}] Directional Teleport:`, rv = P("directional-teleport"), KD = me("directional-teleport", { logger: rv });
KD.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = GD({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", qD);
    const o = _D({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: YD
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [jl]: o
    }), CONFIG.RegionBehavior.typeLabels[jl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[jl] = "fa-solid fa-compass", rv.info("Behavior registered.");
  });
});
const ov = "eidolon-utilities", av = "elevatorStop", ha = `${ov}.${av}`, Jt = {
  AUTO: "auto",
  CONFIRM: "confirm",
  PICKER: "picker"
};
async function JD({
  token: e,
  originStop: t,
  stops: n,
  promptMode: i = Jt.AUTO,
  dialogClass: r = globalThis.Dialog,
  confirmDialog: o,
  i18n: a = ((l) => (l = globalThis.game) == null ? void 0 : l.i18n)()
} = {}) {
  return !Array.isArray(n) || n.length === 0 ? null : n.length === 1 && i === Jt.AUTO ? n[0] : n.length === 1 && i !== Jt.PICKER ? await XD({
    token: e,
    originStop: t,
    stop: n[0],
    confirmDialog: o,
    i18n: a
  }) ? n[0] : null : QD({
    token: e,
    originStop: t,
    stops: n,
    dialogClass: r,
    i18n: a
  });
}
s(JD, "chooseElevatorStop");
async function XD({ token: e, originStop: t, stop: n, confirmDialog: i, i18n: r }) {
  var c, u, d, f, h;
  const o = i ?? ((f = (d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.api) == null ? void 0 : d.DialogV2) == null ? void 0 : f.confirm);
  if (typeof o != "function") return !0;
  const a = n.elevatorName || (t == null ? void 0 : t.elevatorName) || Fn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), l = sv(r, "EIDUTIL.TYPES.elevatorStop.Confirm", {
    token: (e == null ? void 0 : e.name) ?? Fn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: a,
    stop: n.stopLabel,
    scene: ((h = n.scene) == null ? void 0 : h.name) ?? ""
  }, `Send ${(e == null ? void 0 : e.name) ?? "token"} to ${n.stopLabel}?`);
  return o({
    window: { title: a },
    content: `<p>${ga(l)}</p>`,
    rejectClose: !1
  });
}
s(XD, "confirmElevatorStop");
function QD({ token: e, originStop: t, stops: n, dialogClass: i, i18n: r }) {
  var c;
  if (typeof i != "function") return Promise.resolve(null);
  const o = (t == null ? void 0 : t.elevatorName) || ((c = n.find((u) => u.elevatorName)) == null ? void 0 : c.elevatorName) || Fn(r, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator"), a = n.map((u, d) => {
    var h;
    const f = (h = u.scene) != null && h.name && u.scene.name !== u.stopLabel ? `${u.stopLabel} — ${u.scene.name}` : u.stopLabel;
    return `<option value="${d}">${ga(f)}</option>`;
  }).join(""), l = sv(r, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
    token: (e == null ? void 0 : e.name) ?? Fn(r, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
    elevator: o
  }, `Choose a destination for ${(e == null ? void 0 : e.name) ?? "token"}.`);
  return new Promise((u) => {
    let d = !1;
    const f = /* @__PURE__ */ s((h) => {
      d || (d = !0, u(h));
    }, "complete");
    new i({
      title: o,
      content: `<form><p>${ga(l)}</p><div class="form-group"><label>${ga(Fn(r, "EIDUTIL.TYPES.elevatorStop.FloorLabel", "Floor"))}</label><select name="stopIndex">${a}</select></div></form>`,
      buttons: {
        ok: {
          icon: '<i class="fa-solid fa-elevator"></i>',
          label: Fn(r, "EIDUTIL.TYPES.elevatorStop.Go", "Go"),
          callback: /* @__PURE__ */ s((h) => {
            var E, b;
            const m = (h == null ? void 0 : h[0]) ?? h, g = (b = (E = m == null ? void 0 : m.querySelector) == null ? void 0 : E.call(m, '[name="stopIndex"]')) == null ? void 0 : b.value, y = Number(g);
            f(Number.isInteger(y) ? n[y] ?? null : null);
          }, "callback")
        },
        cancel: {
          icon: '<i class="fa-solid fa-xmark"></i>',
          label: Fn(r, "Cancel", "Cancel"),
          callback: /* @__PURE__ */ s(() => f(null), "callback")
        }
      },
      default: "ok",
      close: /* @__PURE__ */ s(() => f(null), "close")
    }).render(!0);
  });
}
s(QD, "pickElevatorStop");
function Fn(e, t, n) {
  var i;
  return ((i = e == null ? void 0 : e.localize) == null ? void 0 : i.call(e, t)) ?? n;
}
s(Fn, "localize");
function sv(e, t, n, i) {
  var r;
  try {
    const o = (r = e == null ? void 0 : e.format) == null ? void 0 : r.call(e, t, n);
    return o && o !== t ? o : i;
  } catch {
    return i;
  }
}
s(sv, "localizeFormat");
function ga(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
s(ga, "escapeHtml");
function ZD(e, {
  scenes: t = ((i) => (i = globalThis.game) == null ? void 0 : i.scenes)() ?? [],
  fromUuidSyncFn: n = globalThis.fromUuidSync
} = {}) {
  if (!e) return [];
  const r = Array.from(t ?? []), o = new Map(r.map((d) => [d.id, d])), a = new Map(r.map((d) => [d.uuid, d])), l = /* @__PURE__ */ new Set(), c = [], u = [e];
  for (; u.length > 0; ) {
    const d = u.shift();
    if (!(!d || l.has(d.id))) {
      l.add(d.id), c.push(d);
      for (const f of tP(d, r, o, a, n))
        l.has(f.id) || u.push(f);
    }
  }
  return c;
}
s(ZD, "getLinkedSceneGroup");
function lv({
  originRegion: e,
  elevatorId: t,
  scenes: n = ((r) => (r = globalThis.game) == null ? void 0 : r.scenes)() ?? [],
  fromUuidSyncFn: i = globalThis.fromUuidSync
} = {}) {
  const o = Mr(t);
  if (!e || !o) return [];
  const a = ZD(e.parent, { scenes: n, fromUuidSyncFn: i }), l = [];
  for (const c of a)
    for (const u of nP(c))
      for (const d of iP(u)) {
        const f = rP(d);
        !f || Mr(f.elevatorId) !== o || l.push({
          region: u,
          behavior: d,
          elevatorId: o,
          elevatorName: Mr(f.elevatorName),
          stopLabel: oP(f, c),
          stopOrder: aP(f.stopOrder),
          scene: c,
          isOrigin: sP(u, e)
        });
      }
  return l.sort(lP);
}
s(lv, "getElevatorStops");
function eP(e = {}) {
  return lv(e).filter((t) => !t.isOrigin);
}
s(eP, "getDestinationStops");
function tP(e, t, n, i, r) {
  const o = /* @__PURE__ */ new Map();
  for (const a of Ye(e)) {
    const l = Ym(a.target, n, i, r);
    l && o.set(l.id, l);
  }
  for (const a of t) {
    if (!a || a.id === e.id) continue;
    Ye(a).some((c) => {
      const u = Ym(c.target, n, i, r);
      return (u == null ? void 0 : u.id) === e.id;
    }) && o.set(a.id, a);
  }
  return Array.from(o.values());
}
s(tP, "getAdjacentScenes");
function Ym(e, t, n, i) {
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
s(Ym, "resolveScene");
function nP(e) {
  const t = e == null ? void 0 : e.regions;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(nP, "getSceneRegions");
function iP(e) {
  const t = e == null ? void 0 : e.behaviors;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(iP, "getRegionBehaviors");
function rP(e) {
  if (!e || e.type && e.type !== ha) return null;
  const t = e.system ?? e;
  return Mr(t.elevatorId) ? t : null;
}
s(rP, "getElevatorStopSystem");
function oP(e, t) {
  return Mr(e.stopLabel) || (t == null ? void 0 : t.name) || "Unknown Floor";
}
s(oP, "getStopLabel");
function Mr(e) {
  return typeof e == "string" ? e.trim() : "";
}
s(Mr, "normalizeString$1");
function aP(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
s(aP, "normalizeOrder");
function sP(e, t) {
  var n, i;
  return !e || !t ? !1 : e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id && ((n = e.parent) == null ? void 0 : n.id) === ((i = t.parent) == null ? void 0 : i.id);
}
s(sP, "sameRegion");
function lP(e, t) {
  var r, o;
  const n = e.stopOrder - t.stopOrder;
  if (n) return n;
  const i = String(((r = e.scene) == null ? void 0 : r.name) ?? "").localeCompare(String(((o = t.scene) == null ? void 0 : o.name) ?? ""));
  return i || e.stopLabel.localeCompare(t.stopLabel);
}
s(lP, "compareStops");
async function cP({
  behavior: e,
  event: t,
  scenes: n = ((d) => (d = globalThis.game) == null ? void 0 : d.scenes)(),
  fromUuidSyncFn: i = globalThis.fromUuidSync,
  canvasAnimation: r = globalThis.CanvasAnimation,
  chooseStop: o,
  teleportToken: a,
  shouldTeleport: l,
  logger: c = console,
  logPrefix: u = "[eidolon-utilities] Elevator Stop:"
} = {}) {
  var S, k, C, I;
  const f = uP(e, t), h = Vl(e == null ? void 0 : e.elevatorId);
  if (!f || !h) return { teleported: !1, reason: "invalid-origin" };
  const m = (S = t == null ? void 0 : t.data) == null ? void 0 : S.token, g = t == null ? void 0 : t.user, y = lv({ originRegion: f, elevatorId: h, scenes: n, fromUuidSyncFn: i }).find((O) => O.isOrigin) ?? {
    region: f,
    elevatorId: h,
    elevatorName: Vl(e == null ? void 0 : e.elevatorName),
    stopLabel: Vl(e == null ? void 0 : e.stopLabel) || ((k = f.parent) == null ? void 0 : k.name) || "Current Floor",
    stopOrder: Number(e == null ? void 0 : e.stopOrder) || 0,
    scene: f.parent,
    isOrigin: !0
  }, E = eP({ originRegion: f, elevatorId: h, scenes: n, fromUuidSyncFn: i });
  if (E.length === 0)
    return (C = c.warn) == null || C.call(c, `${u} No destination stops found for ${h}.`), { teleported: !1, reason: "missing-destination" };
  const b = E.filter(
    (O) => l(m, O.region, g)
  );
  if (b.length === 0)
    return { teleported: !1, reason: "permission" };
  if (m != null && m.object) {
    const O = (I = r == null ? void 0 : r.getAnimation) == null ? void 0 : I.call(r, m.object.animationName);
    O && await O.promise;
  }
  const T = dP(e == null ? void 0 : e.promptMode), v = await o({
    token: m,
    originStop: y,
    stops: b,
    promptMode: T
  });
  return v ? (await a(m, v.region, g), {
    teleported: !0,
    reason: "teleported",
    destination: v
  }) : { teleported: !1, reason: "cancelled" };
}
s(cP, "handleElevatorStopEvent");
function uP(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.parent) ?? (t == null ? void 0 : t.region) ?? ((i = t == null ? void 0 : t.data) == null ? void 0 : i.region) ?? null;
}
s(uP, "getOriginRegion");
function dP(e) {
  return Object.values(Jt).includes(e) ? e : Jt.AUTO;
}
s(dP, "normalizePromptMode");
function Vl(e) {
  return typeof e == "string" ? e.trim() : "";
}
s(Vl, "normalizeString");
function fP({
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
          initial: Jt.AUTO,
          nullable: !1,
          choices: {
            [Jt.AUTO]: "Auto",
            [Jt.CONFIRM]: "Confirm",
            [Jt.PICKER]: "Floor Picker"
          }
        }),
        playersOnly: new t({
          initial: !1
        })
      };
    }
    static async _onTokenMoveIn(l) {
      var c;
      l.data.forced || this.playersOnly && ((c = l.user) != null && c.isGM) || await o._handleElevatorStop.call(this, l);
    }
    static async _handleElevatorStop(l) {
      await cP({
        behavior: this,
        event: l,
        chooseStop: /* @__PURE__ */ s((c) => o._chooseStop(c), "chooseStop"),
        teleportToken: /* @__PURE__ */ s((c, u, d) => o._teleportToken(c, u, d), "teleportToken"),
        shouldTeleport: /* @__PURE__ */ s((c, u, d) => o._shouldTeleport(c, u, d), "shouldTeleport"),
        canvasAnimation: CanvasAnimation,
        fromUuidSyncFn: fromUuidSync,
        scenes: game.scenes,
        logPrefix: r
      });
    }
    static _shouldTeleport(l, c, u) {
      return Qb({ token: l, destination: c, user: u, users: game.users });
    }
    static async _chooseStop(l) {
      return JD(l);
    }
    static async _teleportToken(l, c, u) {
      await ev(l, c, u, {
        getDestination: /* @__PURE__ */ s((d, f) => Zb(d, f), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: TokenDocument.implementation,
        combats: game.combats,
        socket: game.socket
      });
    }
  }, s(o, "ElevatorStopRegionBehaviorType"), U(o, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.elevatorStop"]), U(o, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: o._onTokenMoveIn
  }), o;
}
s(fP, "createElevatorStopRegionBehaviorType");
const mP = `[${ov}] Elevator Stop:`, cv = P("elevator-stops"), hP = me("elevator-stops", { logger: cv });
hP.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, NumberField: n, StringField: i } = foundry.data.fields, r = fP({
      RegionBehaviorType: e,
      BooleanField: t,
      NumberField: n,
      StringField: i,
      logPrefix: mP
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [ha]: r
    }), CONFIG.RegionBehavior.typeLabels[ha] = "EIDUTIL.elevatorStop.typeLabel", CONFIG.RegionBehavior.typeIcons[ha] = "fa-solid fa-elevator", cv.info("Behavior registered.", { type: av });
  });
});
const gP = P("betterroofs-multilink"), pP = me("betterroofs-multilink", { logger: gP });
pP.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ s(function(n, ...i) {
        var a, l, c, u, d, f, h, m, g, y, E, b, T;
        const r = n(...i), o = [];
        for (const v of canvas.tiles.placeables) {
          const S = (l = (a = v.document.flags) == null ? void 0 : a.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!S || !S.includes(",") || r.has(v.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= v.document.elevation)
            continue;
          const k = S.split(",").map((I) => I.trim());
          let C = !1;
          for (const I of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= I.document.elevation || !r.has(I.mesh) || I.id === v.id) continue;
            const O = (y = (g = I.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, x = (b = (E = I.document.flags) == null ? void 0 : E.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (O && k.includes(x)) {
              C = !0;
              break;
            }
          }
          C && (r.add(v.mesh), o.push(v));
        }
        for (const v of o)
          (T = globalThis._betterRoofsHelpers) == null || T.hideTileThroughFog(v);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let en = null;
function yP(e) {
  var g, y, E;
  en && en.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, a = `hover${t}`, l = /* @__PURE__ */ s((b, T) => {
    var S;
    if (!T) return;
    const v = b.document ?? b;
    (S = b.release) == null || S.call(b), n(v);
  }, "onControl"), c = /* @__PURE__ */ s((b, T) => {
    T ? (r = b, Ua(b, { mode: "pick" })) : r === b && (rr(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ s((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ s((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(a, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (E = (y = ui.notifications) == null ? void 0 : y.info) == null || E.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    en && (en = null, Hooks.off(o, f), Hooks.off(a, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (rr(r), r = null), i == null || i());
  }
  return s(m, "cancel"), en = { cancel: m }, { cancel: m };
}
s(yP, "enterPickMode");
function bP() {
  return en !== null;
}
s(bP, "isPickModeActive");
function vP() {
  en && en.cancel();
}
s(vP, "cancelPickMode");
const uv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: vP,
  enterPickMode: yP,
  isPickModeActive: bP
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
