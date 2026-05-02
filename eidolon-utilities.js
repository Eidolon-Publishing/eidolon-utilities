var qd = Object.defineProperty;
var Jb = Object.getPrototypeOf;
var Xb = Reflect.get;
var Ud = (e) => {
  throw TypeError(e);
};
var Qb = (e, t, n) => t in e ? qd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var s = (e, t) => qd(e, "name", { value: t, configurable: !0 });
var V = (e, t, n) => Qb(e, typeof t != "symbol" ? t + "" : t, n), al = (e, t, n) => t.has(e) || Ud("Cannot " + n);
var p = (e, t, n) => (al(e, t, "read from private field"), n ? n.call(e) : t.get(e)), O = (e, t, n) => t.has(e) ? Ud("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), L = (e, t, n, i) => (al(e, t, "write to private field"), i ? i.call(e, n) : t.set(e, n), n), M = (e, t, n) => (al(e, t, "access private method"), n);
var sl = (e, t, n, i) => ({
  set _(r) {
    L(e, t, r, n);
  },
  get _() {
    return p(e, t, i);
  }
}), te = (e, t, n) => Xb(Jb(e), n, t);
const _ = "eidolon-utilities", da = "timeTriggerActive", Hl = "timeTriggerHideWindow", Bl = "timeTriggerShowPlayerWindow", pu = "timeTriggerAllowRealTime", eh = "timeTriggers", Yo = "timeTriggerHistory", ql = "debug", Ul = "timeFormat", jl = "manageTime", Vl = "secondsPerRound";
const Zb = [-30, -15, -5, 5, 15, 30], _i = 1440 * 60, fa = "playSound", Lo = 6, th = "eidolon-utilities";
let jd = 0;
function ev() {
  var e, t, n;
  try {
    return !!((n = (t = (e = globalThis.game) == null ? void 0 : e.settings) == null ? void 0 : t.get) != null && n.call(t, th, "debug"));
  } catch {
    return !1;
  }
}
s(ev, "resolveDebugSetting");
function tv(e) {
  return e ?? globalThis.console;
}
s(tv, "resolveConsole");
function nv(e) {
  return !e || typeof e != "object" ? null : e;
}
s(nv, "normalizeContext");
function iv(e) {
  return typeof e == "function" ? !!e() : e !== void 0 ? !!e : ev();
}
s(iv, "resolveDebugEnabled");
function rv(e, t = null) {
  const n = [th];
  return e && n.push(e), t && n.push(t), `${n.join(" | ")} |`;
}
s(rv, "formatPrefix");
function Fo(e, {
  namespace: t,
  operationId: n = null,
  message: i,
  context: r = null,
  error: o = null,
  consoleRef: a = null
}) {
  const l = tv(a), c = (l == null ? void 0 : l[e]) ?? (l == null ? void 0 : l.log);
  if (typeof c != "function") return;
  const u = [rv(t, n), i], d = nv(r);
  d && u.push(d), o && u.push(o), c.apply(l, u);
}
s(Fo, "write");
function ov(e = "op") {
  return jd += 1, `${e}-${Date.now().toString(36)}-${jd.toString(36)}`;
}
s(ov, "createOperationId");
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
  function o(a = ov(e || "op")) {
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
      iv(n) && Fo("debug", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    info(a, l) {
      Fo("info", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    warn(a, l) {
      Fo("warn", { namespace: e, operationId: i, message: a, context: l, consoleRef: t });
    },
    error(a, l, c) {
      const u = l instanceof Error;
      Fo("error", {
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
const av = P("time-triggers.setting-change-channel");
function _s({
  defaultValue: e,
  normalize: t = /* @__PURE__ */ s((r) => r, "normalize"),
  errorMessage: n,
  onError: i = /* @__PURE__ */ s((r, o) => av.error(r, o), "onError")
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
s(_s, "createSettingChangeChannel");
function w(e, t) {
  var n, i;
  return (i = (n = game.i18n) == null ? void 0 : n.has) != null && i.call(n, e) ? game.i18n.localize(e) : t;
}
s(w, "localize");
function kt(e) {
  return typeof e != "string" ? "" : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
s(kt, "escapeHtml");
function Pe(e) {
  var t;
  return e == null ? e : (t = foundry == null ? void 0 : foundry.utils) != null && t.duplicate ? foundry.utils.duplicate(e) : JSON.parse(JSON.stringify(e));
}
s(Pe, "duplicateData");
function sv() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s(sv, "generateTriggerId");
function nh(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  const n = t.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!n) return null;
  const i = Number(n[1]), r = Number(n[2]), o = n[3] !== void 0 ? Number(n[3]) : 0;
  return !Number.isInteger(i) || !Number.isInteger(r) || !Number.isInteger(o) || i < 0 || i > 23 || r < 0 || r > 59 || o < 0 || o > 59 ? null : i * 3600 + r * 60 + o;
}
s(nh, "parseTriggerTimeToSeconds");
function Sr() {
  var e, t;
  return ((e = game.scenes) == null ? void 0 : e.current) ?? ((t = game.scenes) == null ? void 0 : t.active) ?? null;
}
s(Sr, "getActiveScene");
function ke(e) {
  return (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
}
s(ke, "getSceneFromApplication");
function ve(e) {
  return e && typeof e.getFlag == "function" && typeof e.setFlag == "function";
}
s(ve, "hasSceneDocument");
let Vd = !1;
const Io = P("time-triggers.settings");
function lv(e) {
  return e === "24h" ? "24h" : "12h";
}
s(lv, "normalizeTimeFormatValue");
function ih(e) {
  const t = Number(e);
  return !Number.isFinite(t) || t <= 0 ? Lo : t;
}
s(ih, "normalizeSecondsPerRoundValue");
const yu = _s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Debug change handler failed`
}), rh = _s({
  defaultValue: !1,
  normalize: Boolean,
  errorMessage: `${_} | Manage time change handler failed`
}), oh = _s({
  defaultValue: Lo,
  normalize: ih,
  errorMessage: `${_} | Seconds-per-round change handler failed`
}), ah = _s({
  defaultValue: "12h",
  normalize: lv,
  errorMessage: `${_} | Time format change handler failed`
});
function Ko(e) {
  yu.notify(e);
}
s(Ko, "notifyDebugChange");
function ll(e) {
  rh.notify(e);
}
s(ll, "notifyManageTimeChange");
function cl(e) {
  oh.notify(e);
}
s(cl, "notifySecondsPerRoundChange");
function ul(e) {
  ah.notify(e);
}
s(ul, "notifyTimeFormatChange");
function cv() {
  var t;
  if (Vd) return;
  if (Vd = !0, !((t = game == null ? void 0 : game.settings) != null && t.register)) {
    Io.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }
  const e = typeof game.settings.registerChange == "function";
  game.settings.register(_, ql, {
    name: w("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: w(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : Ko
  }), e && game.settings.registerChange(_, ql, Ko), Ko(bu()), game.settings.register(_, jl, {
    name: w("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: w(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: !0,
    type: Boolean,
    default: !1,
    onChange: e ? void 0 : ll
  }), e && game.settings.registerChange(_, jl, ll), ll(dv()), game.settings.register(_, Vl, {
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
    default: Lo,
    range: { min: 1, max: 3600, step: 1 },
    onChange: e ? void 0 : cl
  }), e && game.settings.registerChange(
    _,
    Vl,
    cl
  ), cl(fv()), game.settings.register(_, Ul, {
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
    onChange: e ? void 0 : ul
  }), e && game.settings.registerChange(_, Ul, ul), ul(lr());
}
s(cv, "registerTimeTriggerSettings");
function bu() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, ql);
  } catch (t) {
    Io.error("Failed to read debug setting.", t);
  }
  return !1;
}
s(bu, "getDebugSetting");
function uv() {
  return Ko(bu()), yu.value;
}
s(uv, "refreshDebugSettingCache");
function dv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(_, jl);
  } catch (t) {
    Io.error("Failed to read manage time setting.", t);
  }
  return !1;
}
s(dv, "getManageTimeSetting");
function lr() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return game.settings.get(_, Ul) === "24h" ? "24h" : "12h";
  } catch (t) {
    Io.error("Failed to read time format setting.", t);
  }
  return "12h";
}
s(lr, "getTimeFormatSetting");
function fv() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get) {
      const t = game.settings.get(_, Vl);
      return ih(t);
    }
  } catch (t) {
    Io.error("Failed to read seconds-per-round setting.", t);
  }
  return Lo;
}
s(fv, "getSecondsPerRoundSetting");
function mv(e) {
  return yu.subscribe(e);
}
s(mv, "onDebugSettingChange");
function sh(e) {
  return rh.subscribe(e);
}
s(sh, "onManageTimeSettingChange");
function vu(e) {
  return ah.subscribe(e);
}
s(vu, "onTimeFormatSettingChange");
function hv(e) {
  return oh.subscribe(e);
}
s(hv, "onSecondsPerRoundSettingChange");
let ko = !1, Wl = !1;
const Eu = P("time-triggers", { debugEnabled: /* @__PURE__ */ s(() => ko, "debugEnabled") });
function Gl(e) {
  ko = !!e;
}
s(Gl, "updateDebugState");
function lh() {
  Wl || (Wl = !0, Gl(bu()), mv((e) => {
    Gl(e), Eu.info(`Debug ${ko ? "enabled" : "disabled"}.`);
  }));
}
s(lh, "ensureInitialized");
function Su() {
  return Wl || lh(), ko;
}
s(Su, "shouldLog");
function gv() {
  lh();
}
s(gv, "initializeDebug");
function pv() {
  return Gl(uv()), ko;
}
s(pv, "syncDebugState");
function N(...e) {
  if (!Su()) return;
  const [t = "", n = null] = e;
  Eu.debug(t, n);
}
s(N, "debugLog");
function cr(...e) {
  if (!Su()) return;
  const [t = "", n = null] = e;
  Eu.debug(t, n);
}
s(cr, "debugGroup");
function ur() {
  Su();
}
s(ur, "debugGroupEnd");
var Um;
const { ApplicationV2: Fe, HandlebarsApplicationMixin: $e } = ((Um = foundry.applications) == null ? void 0 : Um.api) ?? {};
if (!Fe || !$e)
  throw new Error(
    `${_} | ApplicationV2 API unavailable. Update Foundry VTT to v13 or newer.`
  );
function Ns(e) {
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
s(Ns, "parseCanonicalTimeString");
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
const Tn = "AM", ci = "PM";
function zl(e) {
  return e === Tn ? w("EIDOLON.TimeTrigger.TimePeriodAM", Tn) : w("EIDOLON.TimeTrigger.TimePeriodPM", ci);
}
s(zl, "getPeriodLabel");
function yv() {
  return [
    {
      value: Tn,
      label: zl(Tn)
    },
    {
      value: ci,
      label: zl(ci)
    }
  ];
}
s(yv, "getPeriodOptions");
function bv(e, { format: t } = {}) {
  if (!e || typeof e != "object") return null;
  const n = Number(e.hour), i = Number(e.minute), r = e.second !== void 0 && e.second !== null, o = r ? Number(e.second) : null, a = r && Number.isFinite(o) ? Math.floor(Math.max(0, Math.min(59, o))) : null;
  if (!Number.isFinite(n) || !Number.isFinite(i)) return null;
  const l = t ?? lr();
  return Ds(
    {
      hours: n,
      minutes: i,
      seconds: a
    },
    l
  );
}
s(bv, "formatTimeComponentsForDisplay");
function ch(e, { format: t } = {}) {
  const n = Ns(e);
  if (!n) return "";
  const i = t ?? lr();
  return Ds(n, i);
}
s(ch, "formatTriggerTimeForDisplay");
function Ds(e, t = "12h") {
  if (!e) return "";
  const { hours: n, minutes: i, seconds: r = null } = e;
  if (!Number.isInteger(n) || !Number.isInteger(i)) return "";
  const o = Number.isInteger(r);
  if (t === "24h") {
    const h = `${String(n).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
    return o ? `${h}:${String(r).padStart(2, "0")}` : h;
  }
  const a = n >= 12 ? ci : Tn, l = n % 12 === 0 ? 12 : n % 12, c = String(l), u = String(i).padStart(2, "0"), d = `${c}:${u}`, f = zl(a);
  if (o) {
    const h = String(r).padStart(2, "0");
    return `${d}:${h} ${f}`;
  }
  return `${d} ${f}`;
}
s(Ds, "formatTimeParts");
function uh(e, t = lr()) {
  const n = Ns(e);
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
      period: Tn
    };
  const i = n.hours >= 12 ? ci : Tn, r = n.hours % 12 === 0 ? 12 : n.hours % 12;
  return {
    format: t,
    canonical: At(n) ?? "",
    hour: String(r),
    minute: String(n.minutes).padStart(2, "0"),
    period: i
  };
}
s(uh, "getTimeFormValues");
function vv({ hour: e, minute: t, period: n, time: i }, r = lr()) {
  return r === "24h" ? Ev({ hour: e, minute: t, time: i }) : Sv({ hour: e, minute: t, period: n });
}
s(vv, "normalizeFormTimeInput");
function Ev({ hour: e, minute: t, time: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim() : "";
  if (!i && !r && o) {
    const c = Ns(o);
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
s(Ev, "normalize24HourFormInput");
function Sv({ hour: e, minute: t, period: n }) {
  const i = typeof e == "string" ? e.trim() : "", r = typeof t == "string" ? t.trim() : "", o = typeof n == "string" ? n.trim().toUpperCase() : "";
  if (!i || !r || !o)
    return { canonical: "", error: w("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  if (o !== Tn && o !== ci)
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
  const c = a % 12, u = o === ci ? c + 12 : c;
  return {
    canonical: At({ hours: u, minutes: l }) ?? "",
    error: null
  };
}
s(Sv, "normalize12HourFormInput");
function Tu() {
  return lr();
}
s(Tu, "getConfiguredTimeFormat");
function Tv({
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
  const f = ((e == null ? void 0 : e.second) !== void 0 && (e == null ? void 0 : e.second) !== null ? bv(e, { format: n }) : null) ?? Cv(t, n), h = n === "24h", m = h ? u("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM") : u("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM"), g = i ? u(
    "EIDOLON.TimeTrigger.EditTimeHint",
    "Double-click to set a specific time."
  ) : "", y = i ? u(
    "EIDOLON.TimeTrigger.EditTimeLabel",
    "New time (HH:MM or HH:MM AM/PM)"
  ) : "", E = Zb.map((k) => ({
    minutes: k,
    label: k > 0 ? `+${k}` : `${k}`
  })), b = u(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  ), S = u(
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
    realTimeButtonLabel: r ? o ? S : b : v,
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
s(Tv, "buildTimeTriggerWindowContext");
function Cv(e, t) {
  if (typeof e != "number" || !Number.isFinite(e)) return "";
  const n = 1440 * 60, i = (Math.floor(e) % n + n) % n, r = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), a = i % 60;
  return Ds({ hours: r, minutes: o, seconds: a }, t);
}
s(Cv, "formatFallbackTime");
function dh({ localizeFn: e = w } = {}) {
  var c, u;
  const t = e("EIDOLON.TimeTrigger.TimePeriodAM", "AM"), n = e("EIDOLON.TimeTrigger.TimePeriodPM", "PM"), i = ((c = t.toLocaleLowerCase) == null ? void 0 : c.call(t)) ?? t.toLowerCase(), r = ((u = n.toLocaleLowerCase) == null ? void 0 : u.call(n)) ?? n.toLowerCase(), o = Wd(t), a = Wd(n), l = `${o}|${a}|AM|PM`;
  return {
    amLabel: t,
    pmLabel: n,
    amLower: i,
    pmLower: r,
    periodPattern: l
  };
}
s(dh, "getPeriodMatchData");
function wv({ worldTime: e, components: t } = {}) {
  if (typeof e != "number" || !Number.isFinite(e))
    return "";
  const n = t ?? {}, i = Number(n.hour), r = Number(n.minute), o = n.second !== void 0 ? Number(n.second) : null, a = Number.isInteger(o);
  return Number.isFinite(i) && Number.isFinite(r) ? At({
    hours: Math.max(0, Math.min(23, Number(i))),
    minutes: Math.max(0, Math.min(59, Number(r))),
    seconds: a && Number.isFinite(o) ? Math.max(0, Math.min(59, Number(o))) : void 0
  }) ?? "" : "";
}
s(wv, "getCurrentCanonicalTime");
function Lv(e, { timeFormat: t, localizeFn: n = w } = {}) {
  if (!e) return "";
  if (t === "24h")
    return e;
  const i = Ns(e);
  if (!i) return e;
  const r = Number(i.hours), o = Number(i.minutes), a = i.seconds !== null && i.seconds !== void 0 ? Number(i.seconds) : void 0;
  if (!Number.isFinite(r) || !Number.isFinite(o)) return e;
  const l = Number.isFinite(a), c = r % 12 === 0 ? 12 : r % 12, u = String(o).padStart(2, "0"), d = l ? `:${String(a).padStart(2, "0")}` : "", { amLabel: f, pmLabel: h } = dh({ localizeFn: n }), m = r >= 12 ? h : f;
  return `${c}:${u}${d} ${m}`.trim();
}
s(Lv, "getInitialTimeEditValue");
function Iv(e, { localizeFn: t = w } = {}) {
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
    return kv(r, n);
  const { amLower: o, pmLower: a, periodPattern: l } = dh({ localizeFn: t }), c = i.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${l})$`,
      "i"
    )
  );
  if (c)
    return Av(c, { amLower: o, pmLower: a, fallbackError: n });
  const u = nh(i);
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
s(Iv, "parseEditableTime");
function kv(e, t) {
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
s(kv, "parseCanonicalEditMatch");
function Av(e, { amLower: t, pmLower: n, fallbackError: i }) {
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
s(Av, "parsePeriodEditMatch");
function Wd(e) {
  return typeof e != "string" ? "" : e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
s(Wd, "escapeForRegex");
async function Ov({
  targetSeconds: e,
  includeSeconds: t,
  worldTime: n,
  sceneId: i = null,
  advanceTime: r,
  notifications: o = ((d) => (d = globalThis.ui) == null ? void 0 : d.notifications)(),
  timeFormat: a = null,
  localizeFn: l = w,
  logger: c = console,
  debug: u = N
} = {}) {
  var S, v, T, k;
  if (typeof n != "number" || !Number.isFinite(n))
    return (S = o == null ? void 0 : o.error) == null || S.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    ), !1;
  if (!Number.isInteger(e) || e < 0 || e >= _i)
    return (v = o == null ? void 0 : o.error) == null || v.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    ), !1;
  const m = Math.floor(n / _i) * _i + e - n;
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
    const C = a ?? Tu(), I = Ds(
      {
        hours: g,
        minutes: y,
        seconds: t ? E : null
      },
      C
    );
    (T = o == null ? void 0 : o.info) == null || T.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (I ? ` ${I}` : "")
    );
  } catch (C) {
    return c.error(`${_} | Failed to set world time`, C), (k = o == null ? void 0 : o.error) == null || k.call(
      o,
      l(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    ), !1;
  }
  return !0;
}
s(Ov, "applyTargetTimeSeconds");
function Mv(e, { debug: t = N } = {}) {
  if (!e || typeof e.getFlag != "function") return !1;
  try {
    return !!e.getFlag(_, pu);
  } catch (n) {
    t("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (n == null ? void 0 : n.message) ?? String(n)
    });
  }
  return !1;
}
s(Mv, "readSceneRealTimeFlag");
async function xv({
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
    await e.setFlag(_, pu, c);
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
s(xv, "toggleSceneRealTime");
function _v({
  scene: e = null,
  showControls: t = !1,
  getIsGM: n = /* @__PURE__ */ s(() => {
    var b, S;
    return !!((S = (b = globalThis.game) == null ? void 0 : b.user) != null && S.isGM);
  }, "getIsGM"),
  getWorldTime: i = /* @__PURE__ */ s(() => {
    var b, S;
    return (S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.worldTime;
  }, "getWorldTime"),
  getTimeComponents: r = /* @__PURE__ */ s(() => {
    var b, S;
    return (S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.components;
  }, "getTimeComponents"),
  advanceWorldTime: o = /* @__PURE__ */ s((b) => {
    var S, v, T;
    return (T = (v = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : v.advance) == null ? void 0 : T.call(v, b);
  }, "advanceWorldTime"),
  getTimeFormat: a = Tu,
  render: l = /* @__PURE__ */ s(() => {
  }, "render"),
  isRendered: c = /* @__PURE__ */ s(() => !1, "isRendered"),
  notifications: u = ((E) => (E = globalThis.ui) == null ? void 0 : E.notifications)(),
  logger: d = console,
  debug: f = N,
  localizeFn: h = w,
  readSceneRealTime: m = Mv,
  toggleRealTime: g = xv,
  applyTargetSeconds: y = Ov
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
  s(S, "getSnapshot");
  function v() {
    l({ force: !0 });
  }
  s(v, "requestRender");
  function T() {
    const k = wv({
      worldTime: i(),
      components: r()
    });
    return Lv(k, {
      timeFormat: a(),
      localizeFn: h
    });
  }
  return s(T, "getInitialEditValue"), {
    getSnapshot: S,
    refreshSceneRealTimeFlag() {
      return b.sceneAllowsRealTime = m(e), b.sceneAllowsRealTime;
    },
    releaseBlurSuppression() {
      b.suppressBlurCommit = !1;
    },
    async advanceTime(k) {
      var I, A;
      const C = k * 60;
      if (f("Advancing world time", { sceneId: (e == null ? void 0 : e.id) ?? null, minutes: k, seconds: C }), !n())
        return (I = u == null ? void 0 : u.warn) == null || I.call(
          u,
          h("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        ), !1;
      try {
        return await o(C), !0;
      } catch (x) {
        return d.error(`${_} | Failed to advance time`, x), (A = u == null ? void 0 : u.error) == null || A.call(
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
      return !t || !n() ? !1 : (f("Time value double clicked", { sceneId: (e == null ? void 0 : e.id) ?? null }), b.isEditingTime = !0, b.suppressBlurCommit = !1, b.editValue = T(), v(), !0);
    },
    cancelTimeEdit() {
      b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v();
    },
    async commitTimeInput(k) {
      var A;
      if (!n() || !b.isEditingTime || b.commitTimeInProgress) return !1;
      b.commitTimeInProgress = !0;
      const C = typeof k == "string" ? k.trim() : "";
      if (!C)
        return b.isEditingTime = !1, b.editValue = "", b.suppressBlurCommit = !1, v(), b.commitTimeInProgress = !1, !0;
      const I = Iv(C, { localizeFn: h });
      if (I.error)
        return (A = u == null ? void 0 : u.error) == null || A.call(u, I.error), b.suppressBlurCommit = !0, b.editValue = C, v(), b.commitTimeInProgress = !1, !1;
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
      return c() ? (b.isEditingTime && (b.editValue = T()), v(), !0) : !1;
    }
  };
}
s(_v, "createTimeTriggerWindowController");
function Nv({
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
  u && (u.addEventListener("keydown", r), u.addEventListener("blur", o), Dv(u));
  const d = e.querySelector('[data-action="toggle-real-time"]');
  return d && d.addEventListener("click", a), { deltaButtonCount: l.length };
}
s(Nv, "bindTimeTriggerWindowInteractions");
function Dv(e) {
  typeof e.focus == "function" && (e.focus(), typeof e.select == "function" && e.select());
}
s(Dv, "focusTimeInput");
const Gd = P("time-triggers.window");
var Rn, Hn, Qa, Za, Ye, Pv, fh, Kl, es, ts, ns, is, rs, mh, hh;
const Pn = class Pn extends $e(Fe) {
  constructor(n = {}) {
    var a;
    const { scene: i, showControls: r, ...o } = n ?? {};
    super(o);
    O(this, Ye);
    O(this, Rn, null);
    O(this, Hn, null);
    O(this, Qa, /* @__PURE__ */ s((n) => {
      var r, o;
      n.preventDefault();
      const i = Number((o = (r = n.currentTarget) == null ? void 0 : r.dataset) == null ? void 0 : o.delta);
      Number.isFinite(i) && (N("Time delta button clicked", { delta: i }), this._advanceTime(i));
    }, "#onDeltaClick"));
    O(this, Za, /* @__PURE__ */ s((n) => {
      n.preventDefault(), this.controller.enterTimeEditMode();
    }, "#onTimeDoubleClick"));
    O(this, es, /* @__PURE__ */ s((n) => {
      const i = this.controller.getSnapshot();
      if (i.isEditingTime && !i.commitTimeInProgress)
        if (n.key === "Enter") {
          n.preventDefault();
          const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
          M(this, Ye, Kl).call(this, o);
        } else n.key === "Escape" && (n.preventDefault(), M(this, Ye, fh).call(this));
    }, "#onTimeInputKeydown"));
    O(this, ts, /* @__PURE__ */ s((n) => {
      const i = this.controller.getSnapshot();
      if (!i.isEditingTime || i.commitTimeInProgress || i.suppressBlurCommit) return;
      const r = n.currentTarget, o = typeof (r == null ? void 0 : r.value) == "string" ? r.value : "";
      M(this, Ye, Kl).call(this, o);
    }, "#onTimeInputBlur"));
    O(this, ns, /* @__PURE__ */ s((n) => {
      this.controller.handleManageTimeChange(n);
    }, "#handleManageTimeChange"));
    O(this, is, /* @__PURE__ */ s(async (n) => {
      n.preventDefault(), await this.controller.toggleRealTime();
    }, "#onRealTimeToggleClick"));
    O(this, rs, /* @__PURE__ */ s(() => {
      this.controller.handleTimeFormatChange();
    }, "#handleTimeFormatChange"));
    this.scene = i ?? null, this.showControls = typeof r == "boolean" ? r : !!((a = game.user) != null && a.isGM), this.controller = _v({
      scene: this.scene,
      showControls: this.showControls,
      render: /* @__PURE__ */ s((l) => this.render(l), "render"),
      isRendered: /* @__PURE__ */ s(() => this.rendered ?? this.isRendered ?? !1, "isRendered")
    }), L(this, Rn, vu(p(this, rs))), L(this, Hn, sh(p(this, ns)));
  }
  async _prepareContext() {
    var r, o, a;
    const n = Tu();
    this.controller.refreshSceneRealTimeFlag();
    const i = this.controller.getSnapshot();
    return Tv({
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
      return (this.rendered ?? this.isRendered ?? !1) || (N("TimeTriggerWindow close request rerendering", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null
      }), this.render({ force: !0 })), this;
    N("Closing time trigger window", { sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null, force: !0 });
    const i = await super.close(n);
    return M(this, Ye, mh).call(this), M(this, Ye, hh).call(this), i;
  }
  async _advanceTime(n) {
    return this.controller.advanceTime(n);
  }
  _onRender(n, i) {
    var a;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    const { deltaButtonCount: o } = Nv({
      element: r,
      showControls: this.showControls,
      onDeltaClick: p(this, Qa),
      onTimeDoubleClick: p(this, Za),
      onTimeInputKeydown: p(this, es),
      onTimeInputBlur: p(this, ts),
      onRealTimeToggleClick: p(this, is)
    });
    this.showControls && N("Binding time trigger interactions", {
      sceneId: ((a = this.scene) == null ? void 0 : a.id) ?? null,
      buttonCount: o
    }), this.controller.releaseBlurSuppression();
  }
};
Rn = new WeakMap(), Hn = new WeakMap(), Qa = new WeakMap(), Za = new WeakMap(), Ye = new WeakSet(), Pv = /* @__PURE__ */ s(function() {
  return this.controller.enterTimeEditMode();
}, "#enterTimeEditMode"), fh = /* @__PURE__ */ s(function() {
  this.controller.cancelTimeEdit();
}, "#cancelTimeEdit"), Kl = /* @__PURE__ */ s(async function(n) {
  return this.controller.commitTimeInput(n);
}, "#commitTimeInput"), es = new WeakMap(), ts = new WeakMap(), ns = new WeakMap(), is = new WeakMap(), rs = new WeakMap(), mh = /* @__PURE__ */ s(function() {
  if (typeof p(this, Rn) == "function")
    try {
      p(this, Rn).call(this);
    } catch (n) {
      Gd.error("Failed to dispose time format subscription.", n);
    }
  L(this, Rn, null);
}, "#disposeTimeFormatSubscription"), hh = /* @__PURE__ */ s(function() {
  if (typeof p(this, Hn) == "function")
    try {
      p(this, Hn).call(this);
    } catch (n) {
      Gd.error("Failed to dispose manage time subscription.", n);
    }
  L(this, Hn, null);
}, "#disposeManageTimeSubscription"), s(Pn, "TimeTriggerWindow"), V(Pn, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Pn, Pn, "DEFAULT_OPTIONS"),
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
)), V(Pn, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger.html`
  }
});
let Yl = Pn;
function gi(e, t = {}) {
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
s(gi, "createApplicationFactory");
const ma = /* @__PURE__ */ new Map(), zd = /* @__PURE__ */ new Set(), Cu = P("time-triggers.actions");
function Fv(e) {
  if (!(e != null && e.id))
    throw new Error(`${_} | Action definitions require an id.`);
  if (ma.has(e.id))
    throw new Error(`${_} | Duplicate time trigger action id: ${e.id}`);
  ma.set(e.id, {
    ...e
  }), N("Registered time trigger action", { actionId: e.id });
}
s(Fv, "registerAction");
function Ao(e) {
  return ma.get(e) ?? null;
}
s(Ao, "getAction");
function $v(e) {
  const t = Ao(e);
  return t ? typeof t.label == "function" ? t.label() : t.label : e;
}
s($v, "getActionLabel");
function Rv() {
  return Array.from(ma.values());
}
s(Rv, "listActions");
async function gh(e, t) {
  var i, r;
  const n = Ao(t == null ? void 0 : t.action);
  if (!n || typeof n.execute != "function") {
    const o = w(
      "EIDOLON.TimeTrigger.UnknownAction",
      "Encountered an unknown time trigger action and skipped it."
    );
    (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, o), Cu.warn("Unknown time trigger action.", { trigger: t }), N("Encountered unknown time trigger action", {
      triggerId: (t == null ? void 0 : t.id) ?? null,
      actionId: (t == null ? void 0 : t.action) ?? null
    });
    return;
  }
  N("Executing action handler", {
    actionId: n.id,
    triggerId: (t == null ? void 0 : t.id) ?? null,
    sceneId: (e == null ? void 0 : e.id) ?? null
  }), await n.execute({ scene: e, trigger: t });
}
s(gh, "executeTriggerAction");
function Hv(e) {
  const t = Ao(e == null ? void 0 : e.action);
  return !t || typeof t.buildSummaryParts != "function" ? [] : t.buildSummaryParts({ trigger: e, escapeHtml: kt, localize: w }) ?? [];
}
s(Hv, "buildActionSummaryParts");
function Bv(e) {
  const t = Ao(e == null ? void 0 : e.action);
  return !t || typeof t.buildFormContent != "function" ? "" : t.buildFormContent({ trigger: e, escapeHtml: kt, localize: w }) ?? "";
}
s(Bv, "buildActionFormSection");
function qv(e, t) {
  const n = Ao(e == null ? void 0 : e.action);
  !n || typeof n.prepareFormData != "function" || n.prepareFormData({ trigger: e, formData: t });
}
s(qv, "applyActionFormData");
function Uv(e, t, n) {
  var o, a;
  const i = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.action) ?? "unknown"}:${n}`;
  if (zd.has(i)) return;
  zd.add(i);
  const r = w(
    "EIDOLON.TimeTrigger.MissingDataWarning",
    "A scene time trigger is missing required data and was skipped."
  );
  (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, r), Cu.warn("Missing trigger data.", { reason: n, sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(Uv, "warnMissingTriggerData");
async function jv({ scene: e, trigger: t }) {
  var o, a, l, c, u;
  const n = (l = (a = (o = t == null ? void 0 : t.data) == null ? void 0 : o.path) == null ? void 0 : a.trim) == null ? void 0 : l.call(a);
  if (!n) {
    Uv(e, t, "missing-audio-path");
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
    Cu.error("Foundry audio helper is unavailable."), (u = (c = ui.notifications) == null ? void 0 : c.error) == null || u.call(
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
s(jv, "executePlaySoundAction");
Fv({
  id: fa,
  label: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.ActionPlaySound", "Play Sound"), "label"),
  execute: jv,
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
const Vv = P("time-triggers.storage");
function dr(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, eh);
  if (!t) return [];
  const n = Pe(t), i = Array.isArray(n) ? n : [];
  return N("Loaded time triggers", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    count: i.length
  }), i;
}
s(dr, "getTimeTriggers");
async function ph(e, t) {
  e != null && e.setFlag && (N("Persisting time triggers", {
    sceneId: e.id,
    count: Array.isArray(t) ? t.length : 0
  }), await e.setFlag(_, eh, t));
}
s(ph, "setTimeTriggers");
function Wv(e) {
  var r;
  const t = (r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, _, Yo);
  if (!t) return {};
  const n = Pe(t);
  if (!n || typeof n != "object") return {};
  const i = {};
  for (const [o, a] of Object.entries(n))
    typeof a == "number" && Number.isFinite(a) && (i[o] = a);
  return N("Loaded time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: Object.keys(i)
  }), i;
}
s(Wv, "getTimeTriggerHistory");
async function dl(e, t) {
  var c, u, d, f;
  if (!e) return;
  const n = {};
  if (t && typeof t == "object")
    for (const [h, m] of Object.entries(t))
      typeof m == "number" && Number.isFinite(m) && (n[h] = m);
  const i = ((c = e.getFlag) == null ? void 0 : c.call(e, _, Yo)) ?? {}, r = {};
  if (i && typeof i == "object")
    for (const [h, m] of Object.entries(i))
      typeof m == "number" && Number.isFinite(m) && (r[h] = m);
  const o = Object.keys(n), a = Object.keys(r);
  if (typeof ((u = foundry == null ? void 0 : foundry.utils) == null ? void 0 : u.deepEqual) == "function" ? foundry.utils.deepEqual(r, n) : JSON.stringify(r) === JSON.stringify(n)) {
    N("Skip history update because state is unchanged", {
      sceneId: (e == null ? void 0 : e.id) ?? null
    });
    return;
  }
  N("Updating time trigger history", {
    sceneId: (e == null ? void 0 : e.id) ?? null,
    keys: o,
    removedKeys: a.filter((h) => !o.includes(h))
  });
  try {
    a.length && typeof e.unsetFlag == "function" && await e.unsetFlag(_, Yo), o.length && await e.setFlag(_, Yo, n);
  } catch (h) {
    Vv.error("Failed to persist time trigger history.", h, { sceneId: (e == null ? void 0 : e.id) ?? null }), (f = (d = ui.notifications) == null ? void 0 : d.error) == null || f.call(
      d,
      w(
        "EIDOLON.TimeTrigger.HistoryPersistError",
        "Failed to persist the scene's time trigger history."
      )
    );
  }
}
s(dl, "updateTimeTriggerHistory");
function Gv({
  triggers: e = [],
  history: t = {},
  previousWorldTime: n,
  currentWorldTime: i,
  parseTriggerTime: r = nh
} = {}) {
  const o = { ...t && typeof t == "object" ? t : {} }, a = zv(e), l = [], c = [];
  let u = Yv(o, a, l);
  if (i <= n)
    return u = Kv({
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
  const d = Jv({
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
s(Gv, "createTimeTriggerEvaluationPlan");
function zv(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n != null && n.id && t.add(n.id);
  return t;
}
s(zv, "collectValidTriggerIds");
function Yv(e, t, n) {
  let i = !1;
  for (const r of Object.keys(e))
    t.has(r) || (delete e[r], i = !0, n.push({ type: "history-pruned", triggerId: r }));
  return i;
}
s(Yv, "pruneDeletedTriggerHistory");
function Kv({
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
s(Kv, "handleWorldTimeRewind");
function Jv({
  triggers: e,
  history: t,
  start: n,
  end: i,
  parseTriggerTime: r,
  invalidTriggers: o,
  diagnostics: a
}) {
  const l = [], c = Math.floor(n / _i), u = Math.floor(i / _i);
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
      const m = h * _i + f;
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
s(Jv, "collectTriggersToFire");
const Yd = /* @__PURE__ */ new Set(), yh = P("time-triggers.evaluator");
async function Xv(e, t, n) {
  var l, c;
  if (!((c = (l = globalThis.game) == null ? void 0 : l.user) != null && c.isGM)) {
    N("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!(e != null && e.id)) {
    N("Skipping trigger evaluation because the scene is missing an id");
    return;
  }
  if (!!!e.getFlag(_, da)) {
    N("Skipping trigger evaluation because scene is inactive", { sceneId: e.id });
    return;
  }
  if (typeof n != "number" || !Number.isFinite(n)) return;
  const r = typeof t == "number" && Number.isFinite(t) ? t : n, o = dr(e);
  if (!o.length) {
    N("No time triggers configured for scene", { sceneId: e.id });
    return;
  }
  const a = Wv(e);
  cr("Evaluating scene time triggers", {
    sceneId: e.id,
    previousWorldTime: r,
    currentWorldTime: n,
    triggerCount: o.length
  });
  try {
    const u = Gv({
      triggers: o,
      history: a,
      previousWorldTime: r,
      currentWorldTime: n
    });
    if (Zv(u.diagnostics), eE(e, u.invalidTriggers), u.mode === "rewind") {
      N("Detected world time rewind", {
        previousWorldTime: r,
        currentWorldTime: n
      }), u.historyChanged && (N("Persisting history cleanup after rewind", {
        sceneId: e.id
      }), await dl(e, u.history));
      return;
    }
    if (N("Queued triggers for execution", {
      entries: u.triggersToFire.map((d) => ({
        triggerId: d.trigger.id,
        absoluteTime: d.absoluteTime
      }))
    }), !u.triggersToFire.length) {
      u.historyChanged && await dl(e, u.history), N("No triggers scheduled to fire within evaluation window", {
        sceneId: e.id
      });
      return;
    }
    await Qv({ scene: e, triggersToFire: u.triggersToFire, history: u.history }), N("Persisting trigger history updates", { sceneId: e.id }), await dl(e, u.history);
  } finally {
    ur();
  }
}
s(Xv, "evaluateSceneTimeTriggers");
async function Qv({ scene: e, triggersToFire: t, history: n }) {
  var i, r, o, a;
  for (const l of t)
    try {
      N("Executing time trigger action", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      }), await gh(e, l.trigger);
    } catch (c) {
      yh.error("Failed to execute time trigger action.", c, {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        triggerId: ((i = l.trigger) == null ? void 0 : i.id) ?? null
      }), (a = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.error) == null || a.call(
        o,
        w(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      ), N("Trigger execution failed", {
        triggerId: l.trigger.id,
        message: (c == null ? void 0 : c.message) ?? String(c)
      });
    } finally {
      n[l.trigger.id] = l.absoluteTime, N("Recorded trigger execution", {
        triggerId: l.trigger.id,
        absoluteTime: l.absoluteTime
      });
    }
}
s(Qv, "executeQueuedTimeTriggers");
function Zv(e) {
  for (const t of e ?? [])
    t.type === "history-pruned" ? N("Pruned deleted trigger history", { triggerId: t.triggerId }) : t.type === "rewind-history-cleared" ? N("Clearing trigger history due to rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-preserved" ? N("Preserving trigger history after rewind", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      currentWorldTime: t.currentWorldTime
    }) : t.type === "rewind-history-missing" ? N("No history stored for rewind-enabled trigger", {
      triggerId: t.triggerId
    }) : t.type === "invalid-trigger-time" ? N("Skipping trigger with invalid time", {
      triggerId: t.triggerId,
      time: t.time
    }) : t.type === "already-fired" && N("Skipping trigger because it already fired within window", {
      triggerId: t.triggerId,
      lastFired: t.lastFired,
      absoluteTime: t.absoluteTime
    });
}
s(Zv, "logEvaluationPlanDiagnostics");
function eE(e, t) {
  for (const n of t ?? [])
    tE(e, n);
}
s(eE, "warnInvalidTriggerTimes");
function tE(e, t) {
  var r, o, a;
  const n = `${(e == null ? void 0 : e.id) ?? "unknown"}:${(t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.time) ?? "unknown"}`;
  if (Yd.has(n)) return;
  Yd.add(n);
  const i = w(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  (a = (o = (r = globalThis.ui) == null ? void 0 : r.notifications) == null ? void 0 : o.warn) == null || a.call(o, i), yh.warn("Invalid time for trigger.", { sceneId: (e == null ? void 0 : e.id) ?? null, trigger: t });
}
s(tE, "warnInvalidTriggerTime");
const nE = P("time-triggers.manager");
var me, xe, Bn, os, bh;
const wd = class wd {
  constructor({ windowFactory: t } = {}) {
    O(this, os);
    O(this, me, null);
    O(this, xe, null);
    O(this, Bn);
    const n = gi(Yl);
    typeof t == "function" ? t.__eidolonFactorySignature === "options" ? L(this, Bn, (r, o = {}) => t({ scene: r, ...o ?? {} })) : L(this, Bn, t) : L(this, Bn, /* @__PURE__ */ s((r, o = {}) => n({ scene: r, ...o ?? {} }), "fallbackFactory"));
  }
  onReady() {
    var n;
    const t = typeof ((n = game.time) == null ? void 0 : n.worldTime) == "number" && Number.isFinite(game.time.worldTime) ? game.time.worldTime : null;
    N("TimeTriggerManager#onReady", { worldTime: t }), t !== null && L(this, xe, t);
  }
  onCanvasReady(t) {
    const n = (t == null ? void 0 : t.scene) ?? Sr();
    N("TimeTriggerManager#onCanvasReady", { sceneId: (n == null ? void 0 : n.id) ?? null }), this.refreshTimeTriggerWindow(n), this.handleTimeTriggerEvaluation(n);
  }
  onUpdateScene(t) {
    const n = Sr();
    N("TimeTriggerManager#onUpdateScene", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      activeSceneId: (n == null ? void 0 : n.id) ?? null
    }), !(!n || t.id !== n.id) && (this.refreshTimeTriggerWindow(t), this.handleTimeTriggerEvaluation(t));
  }
  onUpdateWorldTime(t, n) {
    N("TimeTriggerManager#onUpdateWorldTime", {
      worldTime: t,
      diff: n,
      hasWindow: !!p(this, me)
    }), p(this, me) && p(this, me).render();
    const i = Sr(), r = M(this, os, bh).call(this, t, n);
    this.handleTimeTriggerEvaluation(i, t, r);
  }
  refreshTimeTriggerWindow(t) {
    var c, u, d;
    if (!t) return;
    const n = !!((c = game.user) != null && c.isGM), i = !!t.getFlag(_, da), r = !!t.getFlag(_, Hl), o = !!t.getFlag(_, Bl);
    if (N("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: t.id,
      isGM: n,
      isActive: i,
      hideWindow: r,
      showPlayerWindow: o
    }), !(i && !r && (n || o))) {
      p(this, me) && (N("Closing time trigger window", { reason: "not-visible" }), p(this, me).close({ force: !0 }), L(this, me, null));
      return;
    }
    const l = !!n;
    if (p(this, me) && ((u = p(this, me).scene) == null ? void 0 : u.id) === t.id) {
      N("Refreshing existing time trigger window", { sceneId: t.id }), p(this, me).showControls = l, p(this, me).render();
      return;
    }
    p(this, me) && (N("Closing existing window before creating new instance", {
      previousSceneId: ((d = p(this, me).scene) == null ? void 0 : d.id) ?? null
    }), p(this, me).close({ force: !0 })), L(this, me, p(this, Bn).call(this, t, { showControls: l })), N("Rendering new time trigger window", { sceneId: t.id }), p(this, me).render({ force: !0 });
  }
  async handleTimeTriggerEvaluation(t, n, i) {
    var c;
    const r = t ?? Sr();
    if (!r) {
      N("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: (t == null ? void 0 : t.id) ?? null,
        currentWorldTime: n
      }), typeof n == "number" && Number.isFinite(n) && L(this, xe, n);
      return;
    }
    const o = typeof n == "number" && Number.isFinite(n) ? n : typeof ((c = game.time) == null ? void 0 : c.worldTime) == "number" ? game.time.worldTime : null;
    if (o === null) return;
    const a = typeof i == "number" && Number.isFinite(i) ? i : null, l = a !== null ? a : typeof p(this, xe) == "number" && Number.isFinite(p(this, xe)) ? p(this, xe) : o;
    cr("handleTimeTriggerEvaluation", {
      sceneId: r.id,
      previousWorldTime: l,
      currentWorldTime: o,
      overrideProvided: a !== null
    });
    try {
      await Xv(r, l, o);
    } catch (u) {
      nE.error("Unexpected error while evaluating time triggers.", u, {
        sceneId: r.id
      }), N("handleTimeTriggerEvaluation error", { message: (u == null ? void 0 : u.message) ?? String(u) });
    } finally {
      L(this, xe, o), ur();
    }
  }
};
me = new WeakMap(), xe = new WeakMap(), Bn = new WeakMap(), os = new WeakSet(), bh = /* @__PURE__ */ s(function(t, n) {
  return typeof p(this, xe) == "number" && Number.isFinite(p(this, xe)) ? (N("Resolved previous world time from cache", {
    previousWorldTime: p(this, xe)
  }), p(this, xe)) : typeof t == "number" && Number.isFinite(t) && typeof n == "number" && Number.isFinite(n) ? (N("Resolved previous world time using diff", {
    worldTime: t,
    diff: n,
    resolved: t - n
  }), t - n) : typeof t == "number" && Number.isFinite(t) ? t : null;
}, "#resolvePreviousWorldTime"), s(wd, "TimeTriggerManager");
let Jl = wd;
function ge(e, { logger: t = null } = {}) {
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
s(ge, "createHookRegistrationGuard");
function $o(e = globalThis.game) {
  var t;
  return !!((t = e == null ? void 0 : e.user) != null && t.isGM && e.user.active !== !1);
}
s($o, "canControlTime");
function Xl(e, t = globalThis.game) {
  var i, r;
  if (!e) return !1;
  if (e.active === !0) return !0;
  if (e.active === !1) return !1;
  const n = (i = t == null ? void 0 : t.combats) == null ? void 0 : i.active;
  return (n == null ? void 0 : n.id) === e.id ? !0 : ((r = t == null ? void 0 : t.combat) == null ? void 0 : r.id) === e.id ? t.combat.active ?? !0 : !1;
}
s(Xl, "isCombatDocumentActive");
function Kd(e) {
  return e ? typeof e.started == "boolean" ? e.started : (e.round ?? 0) > 0 : !1;
}
s(Kd, "hasCombatStarted");
function Jd(e = globalThis.game) {
  var i;
  const t = Array.isArray((i = e == null ? void 0 : e.combats) == null ? void 0 : i.contents) ? e.combats.contents : [];
  for (const r of t)
    if (Xl(r, e) && Kd(r))
      return !0;
  const n = e == null ? void 0 : e.combat;
  return !!(n && Xl(n, e) && Kd(n));
}
s(Jd, "isCombatRunning");
function iE(e, t = globalThis.game) {
  var i;
  e.clear();
  const n = Array.isArray((i = t == null ? void 0 : t.combats) == null ? void 0 : i.contents) ? t.combats.contents : [];
  for (const r of n)
    r != null && r.id && e.set(r.id, Math.max(r.round ?? 0, 1));
}
s(iE, "hydrateRoundTracking");
function rE({ combat: e, round: t, processedRounds: n, secondsPerRound: i }) {
  const r = typeof t == "number" && Number.isFinite(t) ? t : typeof (e == null ? void 0 : e.round) == "number" && Number.isFinite(e.round) ? e.round : 0, o = r > 0 ? r : 1, a = n.get(e.id), l = a ? Math.max(a, 1) : 1, c = o > 1 ? Math.max(o - l, 0) : 0;
  return {
    effectiveRound: o,
    completedRounds: c,
    delta: c * i
  };
}
s(rE, "resolveCombatRoundChange");
function vh() {
  const e = Sr();
  return ve(e) ? e : null;
}
s(vh, "getActiveSceneDocument");
function oE(e) {
  if (!ve(e)) return !1;
  try {
    return !!e.getFlag(_, pu);
  } catch (t) {
    return N("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: (e == null ? void 0 : e.id) ?? null,
      message: (t == null ? void 0 : t.message) ?? String(t)
    }), !1;
  }
}
s(oE, "isSceneRealTimeAllowed");
function aE(e) {
  const t = ve(e) ? e : vh();
  return {
    scene: t,
    allows: oE(t)
  };
}
s(aE, "resolveSceneAutomationState");
var Bt, qn, gt, $i, Un, W, as, Eh;
const Ld = class Ld {
  constructor({
    isEnabled: t,
    isSceneAllowed: n,
    canControlTime: i,
    isCombatRunning: r,
    getPaused: o = /* @__PURE__ */ s(() => {
      var b;
      return !!((b = globalThis.game) != null && b.paused);
    }, "getPaused"),
    getTimestamp: a = sE,
    advanceTime: l = null,
    getAdvanceTime: c = /* @__PURE__ */ s(() => {
      var S, v;
      const b = (v = (S = globalThis.game) == null ? void 0 : S.time) == null ? void 0 : v.advance;
      return typeof b == "function" ? b.bind(globalThis.game.time) : null;
    }, "getAdvanceTime"),
    getWorldTime: u = /* @__PURE__ */ s(() => {
      var b, S;
      return ((S = (b = globalThis.game) == null ? void 0 : b.time) == null ? void 0 : S.worldTime) ?? null;
    }, "getWorldTime"),
    setIntervalFn: d = ((y) => (y = globalThis.setInterval) == null ? void 0 : y.bind(globalThis))(),
    clearIntervalFn: f = ((E) => (E = globalThis.clearInterval) == null ? void 0 : E.bind(globalThis))(),
    debug: h = N,
    logger: m = console,
    moduleId: g = _
  }) {
    O(this, as);
    O(this, Bt, null);
    O(this, qn, null);
    O(this, gt, 0);
    O(this, $i, null);
    O(this, Un, !1);
    O(this, W);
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
    p(this, Bt) === null && typeof p(this, W).setIntervalFn == "function" && (L(this, qn, p(this, W).getTimestamp()), L(this, Bt, p(this, W).setIntervalFn(() => this.tick(), 1e3)), p(this, W).debug("GameTimeAutomation | Started real-time ticker"));
  }
  stop() {
    var t, n;
    p(this, Bt) !== null && ((n = (t = p(this, W)).clearIntervalFn) == null || n.call(t, p(this, Bt)), L(this, Bt, null), p(this, W).debug("GameTimeAutomation | Stopped real-time ticker")), L(this, qn, null), L(this, gt, 0), L(this, Un, !1);
  }
  tick() {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || !p(this, W).canControlTime()) {
      this.stop();
      return;
    }
    const t = p(this, W).getTimestamp();
    if (typeof t != "number" || !Number.isFinite(t)) return;
    const n = p(this, qn) ?? t, i = (t - n) / 1e3;
    if (L(this, qn, t), !Number.isFinite(i) || i <= 0) return;
    const r = p(this, W).getPaused(), o = p(this, W).isCombatRunning();
    if (r || o) {
      p(this, Un) || p(this, W).debug("GameTimeAutomation | Tick skipped", { paused: r, combatRunning: o }), L(this, Un, !0), L(this, gt, 0);
      return;
    }
    L(this, Un, !1), p(this, W).debug("GameTimeAutomation | Real-time tick", { deltaSeconds: i }), this.queue(i);
  }
  queue(t) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed()) return;
    const n = Number(t);
    !Number.isFinite(n) || n <= 0 || (L(this, gt, p(this, gt) + n), !p(this, $i) && L(this, $i, M(this, as, Eh).call(this)));
  }
};
Bt = new WeakMap(), qn = new WeakMap(), gt = new WeakMap(), $i = new WeakMap(), Un = new WeakMap(), W = new WeakMap(), as = new WeakSet(), Eh = /* @__PURE__ */ s(async function() {
  var t, n, i, r;
  for (; p(this, gt) > 0; ) {
    if (!p(this, W).isEnabled() || !p(this, W).isSceneAllowed() || p(this, W).getPaused() || !p(this, W).canControlTime() || p(this, W).isCombatRunning()) {
      L(this, gt, 0);
      break;
    }
    const o = p(this, gt);
    L(this, gt, 0);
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
  L(this, $i, null);
}, "#flushQueue"), s(Ld, "RealTimeAdvanceController");
let Ql = Ld;
function sE() {
  var e;
  try {
    if (typeof ((e = globalThis.performance) == null ? void 0 : e.now) == "function")
      return globalThis.performance.now();
  } catch (t) {
    N("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: (t == null ? void 0 : t.message) ?? String(t)
    });
  }
  return Date.now();
}
s(sE, "defaultTimestamp");
var qt, Vr, pt, ss, ls, Wr, Gr, en, jn, de, ec, ht, cs, us, ds, fs, ms, hs, Jo, gs, ps;
const Id = class Id {
  constructor() {
    O(this, de);
    O(this, qt, !1);
    O(this, Vr, Lo);
    O(this, pt, /* @__PURE__ */ new Map());
    O(this, ss, null);
    O(this, ls, null);
    O(this, Wr, !1);
    O(this, Gr, !1);
    O(this, en, !1);
    O(this, jn, null);
    O(this, cs, /* @__PURE__ */ s((t, n = {}) => {
      N("GameTimeAutomation | Pause state changed", {
        paused: t,
        userId: (n == null ? void 0 : n.userId) ?? null,
        broadcast: (n == null ? void 0 : n.broadcast) ?? null
      }), M(this, de, ht).call(this, { pausedOverride: t });
    }, "#handlePause"));
    O(this, us, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, pt).set(t.id, Math.max(t.round ?? 0, 1)), N("GameTimeAutomation | Combat started", { combatId: t.id, round: t.round ?? 0 }), M(this, de, ht).call(this));
    }, "#handleCombatStart"));
    O(this, ds, /* @__PURE__ */ s((t, n) => {
      if (!(t != null && t.id)) return;
      const { effectiveRound: i, completedRounds: r, delta: o } = rE({
        combat: t,
        round: n,
        processedRounds: p(this, pt),
        secondsPerRound: p(this, Vr)
      });
      N("GameTimeAutomation | Combat round change detected", {
        combatId: t.id,
        effectiveRound: i,
        completedRounds: r,
        enabled: p(this, qt),
        paused: (game == null ? void 0 : game.paused) ?? null
      }), r > 0 && p(this, qt) && p(this, en) && !(game != null && game.paused) && $o() && Xl(t) && o > 0 && (N("GameTimeAutomation | Advancing time for completed combat rounds", {
        combatId: t.id,
        completedRounds: r,
        delta: o
      }), p(this, jn).queue(o)), p(this, pt).set(t.id, Math.max(i, 1));
    }, "#handleCombatRound"));
    O(this, fs, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, pt).delete(t.id), N("GameTimeAutomation | Combat ended", { combatId: t.id }), M(this, de, ht).call(this));
    }, "#handleCombatEnd"));
    O(this, ms, /* @__PURE__ */ s((t) => {
      t != null && t.id && (p(this, pt).delete(t.id), N("GameTimeAutomation | Combat deleted", { combatId: t.id }), M(this, de, ht).call(this));
    }, "#handleCombatDelete"));
    O(this, hs, /* @__PURE__ */ s((t, n) => {
      if (t != null && t.id) {
        if (typeof (n == null ? void 0 : n.round) == "number" && Number.isFinite(n.round)) {
          const i = Math.max(n.round, 1);
          p(this, pt).set(t.id, i), N("GameTimeAutomation | Combat round manually updated", {
            combatId: t.id,
            round: i
          });
        }
        (Object.prototype.hasOwnProperty.call(n ?? {}, "active") || (n == null ? void 0 : n.round) !== void 0) && M(this, de, ht).call(this);
      }
    }, "#handleCombatUpdate"));
    O(this, gs, /* @__PURE__ */ s((t) => {
      M(this, de, Jo).call(this, t == null ? void 0 : t.scene), M(this, de, ht).call(this);
    }, "#handleCanvasReady"));
    O(this, ps, /* @__PURE__ */ s((t) => {
      if (!(t != null && t.id) || !(t != null && t.getFlag)) return;
      const n = vh();
      if (!n || n.id !== t.id) return;
      M(this, de, Jo).call(this, t) && M(this, de, ht).call(this);
    }, "#handleSceneUpdate"));
    L(this, jn, new Ql({
      isEnabled: /* @__PURE__ */ s(() => p(this, qt), "isEnabled"),
      isSceneAllowed: /* @__PURE__ */ s(() => p(this, en), "isSceneAllowed"),
      canControlTime: $o,
      isCombatRunning: Jd
    }));
  }
  registerHooks() {
    p(this, Wr) || (L(this, Wr, !0), Hooks.on("pauseGame", p(this, cs)), Hooks.on("combatStart", p(this, us)), Hooks.on("combatRound", p(this, ds)), Hooks.on("combatEnd", p(this, fs)), Hooks.on("deleteCombat", p(this, ms)), Hooks.on("updateCombat", p(this, hs)), Hooks.on("canvasReady", p(this, gs)), Hooks.on("updateScene", p(this, ps)));
  }
  initialize() {
    p(this, Gr) || (L(this, Gr, !0), L(this, ss, sh((t) => {
      const n = !!t, i = n !== p(this, qt);
      L(this, qt, n), N("GameTimeAutomation | Manage time toggled", { enabled: n }), i && n && M(this, de, ec).call(this), M(this, de, ht).call(this);
    })), L(this, ls, hv((t) => {
      L(this, Vr, t), N("GameTimeAutomation | Seconds per round updated", { value: t });
    })), M(this, de, ec).call(this), M(this, de, Jo).call(this), M(this, de, ht).call(this));
  }
};
qt = new WeakMap(), Vr = new WeakMap(), pt = new WeakMap(), ss = new WeakMap(), ls = new WeakMap(), Wr = new WeakMap(), Gr = new WeakMap(), en = new WeakMap(), jn = new WeakMap(), de = new WeakSet(), ec = /* @__PURE__ */ s(function() {
  iE(p(this, pt));
}, "#hydrateRoundTracking"), ht = /* @__PURE__ */ s(function({ pausedOverride: t } = {}) {
  const n = typeof t == "boolean" ? t : !!(game != null && game.paused), i = p(this, qt), r = p(this, en), o = i && r, a = {
    manageTimeEnabled: i,
    sceneAllowsRealTime: r,
    effectiveEnabled: o,
    paused: n,
    canControl: $o(),
    combatRunning: Jd(),
    overrideApplied: typeof t == "boolean"
  };
  if (N("GameTimeAutomation | Sync running state", a), !o || !$o()) {
    p(this, jn).stop();
    return;
  }
  p(this, jn).start();
}, "#syncRunningState"), cs = new WeakMap(), us = new WeakMap(), ds = new WeakMap(), fs = new WeakMap(), ms = new WeakMap(), hs = new WeakMap(), Jo = /* @__PURE__ */ s(function(t) {
  const { scene: n, allows: i } = aE(t), r = p(this, en);
  return L(this, en, i), r !== i ? (N("GameTimeAutomation | Scene real-time allowance changed", {
    sceneId: (n == null ? void 0 : n.id) ?? null,
    allows: i
  }), !0) : !1;
}, "#refreshSceneAutomationState"), gs = new WeakMap(), ps = new WeakMap(), s(Id, "GameTimeAutomation");
let Zl = Id;
function lE({
  trigger: e,
  actions: t = [],
  buildActionSection: n = /* @__PURE__ */ s(() => "", "buildActionSection"),
  getTimeValues: i = uh,
  getPeriods: r = yv,
  localizeFn: o = w
} = {}) {
  const a = e ?? { action: fa, data: {} }, l = a.action ?? fa, c = i(a.time), u = c.format ?? "12h", d = u === "12h" ? r() : [], f = c.period ?? (d.length > 0 ? d[0].value : null), h = u === "12h" ? d.map((m) => ({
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
    actions: cE(t, l),
    actionSections: uE(t, a, l, n),
    allowReplayOnRewind: !!a.allowReplayOnRewind,
    labels: dE(o)
  };
}
s(lE, "buildTriggerFormContext");
function cE(e, t) {
  return e.map((n) => ({
    id: n.id,
    label: typeof n.label == "function" ? n.label() : n.label,
    selected: n.id === t
  }));
}
s(cE, "buildActionOptions");
function uE(e, t, n, i) {
  return e.map((r) => {
    const o = r.id === t.action ? t : { ...t, action: r.id }, a = i(o);
    return a ? {
      id: r.id,
      visible: r.id === n,
      content: a
    } : null;
  }).filter(Boolean);
}
s(uE, "buildActionSections");
function dE(e) {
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
s(dE, "buildTriggerFormLabels");
async function fE({
  scene: e,
  existingTrigger: t = null,
  triggerIndex: n = null,
  formData: i,
  onSave: r = null,
  getTriggers: o = dr,
  setTriggers: a = ph,
  generateId: l = sv,
  applyActionData: c = /* @__PURE__ */ s(() => {
  }, "applyActionData"),
  notifications: u = ((m) => (m = globalThis.ui) == null ? void 0 : m.notifications)(),
  localizeFn: d = w,
  logger: f = console,
  debug: h = N
} = {}) {
  var E;
  const g = {
    id: (t == null ? void 0 : t.id) ?? l(),
    time: (i == null ? void 0 : i.time) ?? "",
    action: (i == null ? void 0 : i.action) ?? fa,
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
    throw f.error(`${_} | Failed to save time trigger`, b), (E = u == null ? void 0 : u.error) == null || E.call(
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
s(fE, "persistTriggerFormData");
function mE({
  timeState: e = null,
  format: t,
  periodValues: n = [],
  getTimeValues: i = uh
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
    period: hE(h, n, r)
  };
}
s(mE, "resolveRestoredTimeInputs");
function hE(e, t, n) {
  return n !== "12h" ? "" : t.includes(e) ? e : t[0] ?? "";
}
s(hE, "resolvePeriodValue");
function gE(e) {
  var i;
  const t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "form");
  if (!(t instanceof HTMLFormElement)) return null;
  const n = [];
  for (const r of Array.from(t.elements ?? [])) {
    const o = bE(r);
    o && n.push(o);
  }
  return {
    fields: n,
    time: EE(t)
  };
}
s(gE, "captureTriggerFormState");
function pE(e, t, { syncTimeInputValue: n = null } = {}) {
  if (!t || !(e instanceof HTMLFormElement)) return;
  const { fields: i = [], time: r = null } = t ?? {};
  SE(e, i), TE(e, r, { syncTimeInputValue: n });
}
s(pE, "restoreTriggerFormState");
function yE(e, { debug: t = /* @__PURE__ */ s(() => {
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
    const { canonical: m, error: g } = vv(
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
s(yE, "setupTriggerTimeInput");
function bE(e) {
  return !(e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) || !e.name || vE(e) ? null : e instanceof HTMLInputElement ? e.type === "checkbox" || e.type === "radio" ? {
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
s(bE, "captureControlState");
function vE(e) {
  var t, n, i, r;
  return ((t = e.dataset) == null ? void 0 : t.timeHidden) !== void 0 || ((n = e.dataset) == null ? void 0 : n.timeHour) !== void 0 || ((i = e.dataset) == null ? void 0 : i.timeMinute) !== void 0 || ((r = e.dataset) == null ? void 0 : r.timePeriod) !== void 0;
}
s(vE, "isTimeControl");
function EE(e) {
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
s(EE, "captureTimeState");
function SE(e, t) {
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
s(SE, "restoreFieldValues");
function TE(e, t, { syncTimeInputValue: n = null } = {}) {
  var f;
  const i = e.querySelector("[data-time-format]");
  if (!(i instanceof HTMLElement)) {
    typeof n == "function" && n();
    return;
  }
  const r = ((f = i.dataset) == null ? void 0 : f.timeFormat) === "24h" ? "24h" : "12h", o = i.querySelector("[data-time-hour]"), a = i.querySelector("[data-time-minute]"), l = i.querySelector("[data-time-period]"), c = i.querySelector("[data-time-hidden]"), u = Array.from((l == null ? void 0 : l.options) ?? []).map((h) => h.value), d = mE({
    timeState: t,
    format: r,
    periodValues: u
  });
  o instanceof HTMLInputElement && (o.value = d.hour), a instanceof HTMLInputElement && (a.value = d.minute), l instanceof HTMLSelectElement && (l.value = d.period), c instanceof HTMLInputElement && (c.value = d.canonical), typeof n == "function" && n();
}
s(TE, "restoreTimeInputs");
function CE({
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
    }), Xd(l.value, c));
  }), Xd(o.value, e)), e.querySelectorAll("[data-action-file-picker]").forEach((a) => {
    a.addEventListener("click", (l) => {
      wE(l, {
        sceneId: t,
        triggerId: n,
        debug: i,
        FilePickerClass: r
      });
    });
  });
}
s(CE, "bindTriggerActionControls");
function Xd(e, t) {
  t && t.querySelectorAll("[data-action-config]").forEach((n) => {
    const i = n.dataset.actionConfig === e;
    n.style.display = i ? "" : "none";
  });
}
s(Xd, "updateTriggerActionSections");
function wE(e, {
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
s(wE, "onTriggerFilePickerClick");
const LE = P("time-triggers.trigger-form");
var jm, tn, Ut, Vn, jt, ys, Ot, Sh, Th, bs, Ch, wh;
const Pt = class Pt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, trigger: r, triggerIndex: o, onSave: a, ...l } = n ?? {};
    super(l);
    O(this, Ot);
    O(this, tn, null);
    O(this, Ut, null);
    O(this, Vn, null);
    O(this, jt, null);
    O(this, ys, /* @__PURE__ */ s(() => {
      (this.rendered ?? this.isRendered ?? !1) && (L(this, jt, gE(this.element)), this.render({ force: !0 }));
    }, "#handleTimeFormatChange"));
    O(this, bs, /* @__PURE__ */ s(async (n) => {
      var r, o;
      n.preventDefault();
      const i = n.currentTarget;
      i instanceof HTMLFormElement && (N("Trigger form submitted", {
        sceneId: ((r = this.scene) == null ? void 0 : r.id) ?? null,
        triggerId: ((o = this.trigger) == null ? void 0 : o.id) ?? null
      }), await M(this, Ot, Ch).call(this, i));
    }, "#onSubmit"));
    this.scene = i ?? null, this.trigger = r ?? null, this.triggerIndex = Number.isInteger(o) ? Number(o) : null, this.onSave = typeof a == "function" ? a : null, L(this, Vn, vu(p(this, ys)));
  }
  async _prepareContext() {
    var n, i;
    cr("TriggerFormApplication#_prepareContext", {
      sceneId: ((n = this.scene) == null ? void 0 : n.id) ?? null,
      triggerId: ((i = this.trigger) == null ? void 0 : i.id) ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return lE({
        trigger: this.trigger,
        actions: Rv(),
        buildActionSection: Bv
      });
    } finally {
      ur();
    }
  }
  _onRender(n, i) {
    var l, c, u, d, f;
    super._onRender(n, i);
    const r = this.element;
    if (!r) return;
    N("Trigger form rendered", {
      sceneId: ((l = this.scene) == null ? void 0 : l.id) ?? null,
      triggerId: ((c = this.trigger) == null ? void 0 : c.id) ?? null
    });
    const o = Array.from(((u = document == null ? void 0 : document.body) == null ? void 0 : u.classList) ?? []).find(
      (h) => h.startsWith("theme-")
    );
    o && r.classList.add(o);
    const a = r.querySelector("form");
    a && (M(this, Ot, Th).call(this, a), M(this, Ot, Sh).call(this, a), a.addEventListener("submit", p(this, bs)), CE({
      form: a,
      sceneId: ((d = this.scene) == null ? void 0 : d.id) ?? null,
      triggerId: ((f = this.trigger) == null ? void 0 : f.id) ?? null,
      debug: N
    }));
  }
  async close(n = {}) {
    var i;
    if ((i = p(this, tn)) == null || i.call(this), L(this, tn, null), L(this, Ut, null), L(this, jt, null), typeof p(this, Vn) == "function")
      try {
        p(this, Vn).call(this);
      } catch (r) {
        LE.error("Failed to dispose trigger form time format subscription.", r);
      }
    return L(this, Vn, null), super.close(n);
  }
};
tn = new WeakMap(), Ut = new WeakMap(), Vn = new WeakMap(), jt = new WeakMap(), ys = new WeakMap(), Ot = new WeakSet(), Sh = /* @__PURE__ */ s(function(n) {
  if (!p(this, jt)) return;
  if (!(n instanceof HTMLFormElement)) {
    L(this, jt, null);
    return;
  }
  const i = p(this, jt);
  L(this, jt, null), pE(n, i, {
    syncTimeInputValue: p(this, Ut)
  });
}, "#restorePendingFormState"), Th = /* @__PURE__ */ s(function(n) {
  var r, o, a;
  (r = p(this, tn)) == null || r.call(this), L(this, tn, null), L(this, Ut, null);
  const i = yE(n, {
    debug: N,
    sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
    triggerId: ((a = this.trigger) == null ? void 0 : a.id) ?? null
  });
  L(this, tn, i.cleanup), L(this, Ut, i.sync);
}, "#setupTimeInput"), bs = new WeakMap(), Ch = /* @__PURE__ */ s(async function(n) {
  var o, a, l, c, u;
  if (typeof p(this, Ut) == "function" && p(this, Ut).call(this), typeof n.checkValidity == "function" && !n.checkValidity()) {
    typeof n.reportValidity == "function" && n.reportValidity(), N("Trigger form submission blocked by validity check", {
      sceneId: ((o = this.scene) == null ? void 0 : o.id) ?? null,
      triggerId: ((a = this.trigger) == null ? void 0 : a.id) ?? null
    });
    return;
  }
  const i = new FormData(n), r = Object.fromEntries(i.entries());
  delete r.timeHour, delete r.timeMinute, delete r.timePeriod, r.allowReplayOnRewind = ((l = n.querySelector('input[name="allowReplayOnRewind"]')) == null ? void 0 : l.checked) ?? !1, N("Processing trigger form submission", {
    sceneId: ((c = this.scene) == null ? void 0 : c.id) ?? null,
    triggerId: ((u = this.trigger) == null ? void 0 : u.id) ?? null,
    allowReplayOnRewind: r.allowReplayOnRewind
  }), await M(this, Ot, wh).call(this, r), await this.close();
}, "#handleSubmit"), wh = /* @__PURE__ */ s(async function(n) {
  await fE({
    scene: this.scene,
    existingTrigger: this.trigger,
    triggerIndex: this.triggerIndex,
    formData: n,
    onSave: this.onSave,
    applyActionData: qv
  });
}, "#persistTrigger"), s(Pt, "TriggerFormApplication"), V(Pt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Pt, Pt, "DEFAULT_OPTIONS"),
  {
    id: `${_}-trigger-form`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((jm = te(Pt, Pt, "DEFAULT_OPTIONS")) == null ? void 0 : jm.classes) ?? [], "standard-form", "themed"])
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
)), V(Pt, "PARTS", {
  content: {
    template: `modules/${_}/templates/time-trigger-form.html`
  }
});
let tc = Pt;
function IE({
  scene: e,
  triggers: t = [],
  formatTime: n = ch,
  getActionLabel: i = /* @__PURE__ */ s((a) => a, "getActionLabel"),
  buildActionSummaryParts: r = /* @__PURE__ */ s(() => [], "buildActionSummaryParts"),
  localizeFn: o = w
} = {}) {
  var m, g, y;
  const a = o("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now"), l = o("EIDOLON.TimeTrigger.EditTrigger", "Edit"), c = o("EIDOLON.TimeTrigger.DeleteTrigger", "Remove"), u = o("EIDOLON.TimeTrigger.AtLabel", "At"), d = o("EIDOLON.TimeTrigger.DoLabel", "Do"), f = o("EIDOLON.TimeTrigger.MissingTime", "(No time set)"), h = t.map((E, b) => {
    const T = (E.time ? n(E.time) : "") || E.time || "" || f, k = i(E.action), C = [
      `${u} ${T}`,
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
      active: `flags.${_}.${da}`,
      hideWindow: `flags.${_}.${Hl}`,
      showPlayerWindow: `flags.${_}.${Bl}`
    },
    states: {
      isActive: !!((m = e == null ? void 0 : e.getFlag) != null && m.call(e, _, da)),
      hideWindow: !!((g = e == null ? void 0 : e.getFlag) != null && g.call(e, _, Hl)),
      showPlayerWindow: !!((y = e == null ? void 0 : e.getFlag) != null && y.call(e, _, Bl))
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
s(IE, "buildTimeTriggerSceneTabContext");
async function kE({
  scene: e,
  index: t,
  getTriggers: n = dr,
  setTriggers: i = ph,
  notifications: r = ((c) => (c = globalThis.ui) == null ? void 0 : c.notifications)(),
  localizeFn: o = w,
  logger: a = console,
  debug: l = N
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
    return a.error(`${_} | Failed to delete time trigger`, h), (f = r == null ? void 0 : r.error) == null || f.call(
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
s(kE, "deleteSceneTimeTrigger");
async function AE({
  scene: e,
  index: t,
  isGM: n,
  getTriggers: i = dr,
  executeAction: r = /* @__PURE__ */ s(async () => {
  }, "executeAction"),
  notifications: o = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)(),
  localizeFn: a = w,
  logger: l = console,
  debug: c = N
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
    return l.error(`${_} | Failed to execute time trigger manually`, y), (g = o == null ? void 0 : o.error) == null || g.call(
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
s(AE, "fireSceneTimeTrigger");
function he(e) {
  return e instanceof HTMLElement ? e : (e == null ? void 0 : e[0]) instanceof HTMLElement ? e[0] : null;
}
s(he, "asHTMLElement");
function Ps(e) {
  return typeof (e == null ? void 0 : e.changeTab) == "function";
}
s(Ps, "isAppV2");
function wu(e, t, n, i = {}) {
  if (Ps(e)) {
    e.changeTab(t, n, i);
    return;
  }
  if (typeof (e == null ? void 0 : e.activateTab) == "function") {
    const r = { ...i };
    n != null && Array.isArray(e._tabs) && e._tabs.some((a) => a._group === n) && (r.group = n), r.triggerCallback == null && (r.triggerCallback = !0);
    try {
      e.activateTab(t, r);
    } catch {
      OE(e, t);
    }
  }
}
s(wu, "setActiveTab");
function OE(e, t) {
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
s(OE, "_manualTabActivation");
function Xo(e) {
  var t, n;
  return typeof e != "string" ? "" : typeof ((t = foundry == null ? void 0 : foundry.utils) == null ? void 0 : t.escapeHTML) == "function" ? foundry.utils.escapeHTML(e) : typeof ((n = Handlebars == null ? void 0 : Handlebars.Utils) == null ? void 0 : n.escapeExpression) == "function" ? Handlebars.Utils.escapeExpression(e) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
s(Xo, "escapeHTML");
function nc(e, t) {
  if (!e || !t) return 0;
  const n = e.split(" / "), i = t.split(" / ");
  let r = 0;
  for (let o = 0; o < Math.min(n.length, i.length) && n[o] === i[o]; o++)
    r++;
  return r;
}
s(nc, "sharedPathDepth");
function Lh(e) {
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
s(Lh, "readFormData");
const Qd = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");
function ME({
  tabId: e,
  tabIcon: t,
  moduleId: n,
  renderLabel: i,
  log: r = /* @__PURE__ */ s(() => {
  }, "log")
}) {
  var c, u, d, f, h, m, g;
  const o = ((d = (u = (c = globalThis.foundry) == null ? void 0 : c.applications) == null ? void 0 : u.sheets) == null ? void 0 : d.SceneConfig) ?? ((h = (f = globalThis.CONFIG) == null ? void 0 : f.Scene) == null ? void 0 : h.sheetClass);
  if (!o || !Ps({ changeTab: (m = o.prototype) == null ? void 0 : m.changeTab })) return;
  const a = o[Qd] ?? /* @__PURE__ */ new Set();
  if (a.has(e)) return;
  a.add(e), o[Qd] = a;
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
s(ME, "patchV13SceneConfigTabs");
function Ih(e, t, { tabIcon: n, v2: i }) {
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
s(Ih, "setSceneConfigButtonContent");
function kh(e, t, n) {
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
s(kh, "invokeSceneConfigTabCleanup");
function Ah({ tab: e, tabButton: t }) {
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
s(Ah, "createSceneConfigTabVisibilityController");
function Oh({
  app: e,
  scene: t,
  tab: n,
  tabButton: i,
  cleanupSymbol: r,
  config: o,
  visibility: a
}) {
  const { renderContent: l, onAfterRender: c, log: u } = o;
  kh(e, r, u);
  const d = {
    app: e,
    scene: t,
    tab: n,
    tabButton: i,
    ensureTabVisible: a.ensureTabVisible,
    scheduleEnsureTabVisible: a.scheduleEnsureTabVisible
  }, f = l(d);
  typeof f == "function" && xE(e, r, f), c == null || c(d);
}
s(Oh, "renderSceneConfigTabContent");
function xE(e, t, n) {
  if (!e || typeof n != "function") return;
  const i = e == null ? void 0 : e[t];
  Array.isArray(i) || (e[t] = []), e[t].push(n);
}
s(xE, "registerSceneConfigTabCleanup");
function Mh(e) {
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
s(Mh, "findFooterElement");
function _E(e, t) {
  var l, c, u, d, f, h, m, g, y, E, b, S, v, T, k;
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
  ].find((C) => C instanceof HTMLElement), a = ((d = i == null ? void 0 : i.dataset) == null ? void 0 : d.group) ?? ((m = (h = (f = i == null ? void 0 : i.querySelector) == null ? void 0 : f.call(i, "a[data-group]")) == null ? void 0 : h.dataset) == null ? void 0 : m.group) ?? ((E = (y = (g = i == null ? void 0 : i.querySelector) == null ? void 0 : g.call(i, "[data-group]")) == null ? void 0 : y.dataset) == null ? void 0 : E.group) ?? ((v = (S = (b = o == null ? void 0 : o.querySelector) == null ? void 0 : b.call(o, ".tab[data-group]")) == null ? void 0 : S.dataset) == null ? void 0 : v.group) ?? ((k = (T = e._tabs) == null ? void 0 : T[0]) == null ? void 0 : k._group) ?? null;
  return { nav: i, body: o, groupName: a };
}
s(_E, "resolveSceneConfigV1Mount");
function NE({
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
  return Ih(d, a, {
    tabIcon: r,
    v2: u
  }), d;
}
s(NE, "ensureSceneConfigV1Button");
function DE({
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
    const u = Mh(t);
    t.insertBefore(l, u ?? null), o == null || o({ app: e, tab: l, body: t, scene: n }), a("Created tab container", { tabId: i, group: r });
  }
  return { tab: l, isNewTab: c };
}
s(DE, "ensureSceneConfigV1Panel");
function PE({ app: e, nav: t, body: n, tabId: i, tabButton: r, tab: o }) {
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
s(PE, "syncSceneConfigV1InitialState");
function FE({ app: e, nav: t, tabId: n, tabButton: i, groupName: r, visibility: o }) {
  i.dataset.eidolonEnsureSceneTabVisibility || (i.addEventListener("click", () => {
    e._eidolonActiveTab = n, wu(e, n, r), requestAnimationFrame(o.ensureTabVisible);
  }), i.dataset.eidolonEnsureSceneTabVisibility = "true");
  const a = `data-eidolon-nav-watched-${n}`;
  t.hasAttribute(a) || (t.addEventListener("click", (l) => {
    const c = l.target.closest("[data-tab]");
    c && c.dataset.tab !== n && delete e._eidolonActiveTab;
  }), t.setAttribute(a, "true"));
}
s(FE, "bindSceneConfigV1TabActivation");
function $E({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  Ps(e) ? RE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) : xh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
}
s($E, "renderSceneConfigTab");
function xh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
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
  } = r, m = _E(e, t), { nav: g, body: y, groupName: E } = m;
  if (!g || !y) {
    h("Missing navigation elements", {
      tabId: o,
      hasNav: !!g,
      hasBody: !!y
    });
    return;
  }
  const b = NE({
    app: e,
    nav: g,
    scene: n,
    tabId: o,
    tabIcon: a,
    groupName: E,
    label: l({ app: e, scene: n }) ?? o,
    onButtonCreate: u,
    log: h,
    isV2: Ps(e)
  }), { tab: S, isNewTab: v } = DE({
    app: e,
    body: y,
    scene: n,
    tabId: o,
    groupName: E,
    onTabCreate: d,
    log: h
  });
  PE({ app: e, nav: g, body: y, tabId: o, tabButton: b, tab: S });
  const T = Ah({ tab: S, tabButton: b });
  FE({ app: e, nav: g, tabId: o, tabButton: b, groupName: E, visibility: T }), Oh({
    app: e,
    scene: n,
    tab: S,
    tabButton: b,
    cleanupSymbol: i,
    config: r,
    visibility: T
  }), v && ((k = e.setPosition) == null || k.call(e, { height: "auto" }));
}
s(xh, "renderSceneConfigTabV1");
function RE({ app: e, root: t, scene: n, cleanupSymbol: i, config: r }) {
  const { tabId: o, renderLabel: a, tabIcon: l, log: c } = r, u = t.querySelector(`.tab[data-tab="${o}"]`), d = t.querySelector(`nav [data-tab="${o}"]`);
  if (!u || !d) {
    c("v2 mount not found, falling back to v1 injection", { tabId: o }), xh({ app: e, root: t, scene: n, cleanupSymbol: i, config: r });
    return;
  }
  Ih(d, a({ app: e, scene: n }) ?? o, {
    tabIcon: l,
    v2: !0
  });
  const f = Ah({ tab: u, tabButton: d });
  Oh({
    app: e,
    scene: n,
    tab: u,
    tabButton: d,
    cleanupSymbol: i,
    config: r,
    visibility: f
  });
}
s(RE, "renderSceneConfigTabV2");
function Lu(e = {}) {
  const t = HE(e), {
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
    var v, T;
    const S = a(E);
    if (!l(E, S)) {
      u("Skipped render", {
        tabId: n,
        reason: "inapplicable",
        constructor: ((v = E == null ? void 0 : E.constructor) == null ? void 0 : v.name) ?? null
      });
      return;
    }
    d("render", {
      tabId: n,
      sceneId: (S == null ? void 0 : S.id) ?? null,
      constructor: ((T = E == null ? void 0 : E.constructor) == null ? void 0 : T.name) ?? null
    });
    try {
      const k = he(b) ?? he(E.element);
      if (!k) {
        u("Missing root element", { tabId: n });
        return;
      }
      $E({ app: E, root: k, scene: S, cleanupSymbol: c, config: t });
    } finally {
      f();
    }
  }
  s(h, "handleRender");
  function m(E) {
    kh(E, c, u);
  }
  s(m, "handleClose");
  function g() {
    return Hooks.once("init", () => {
      ME({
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
s(Lu, "createSceneConfigTabFactory");
function HE(e = {}) {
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
    ...BE({ logger: d, debugNamespace: a })
  };
}
s(HE, "normalizeSceneConfigTabOptions");
function BE({ logger: e, debugNamespace: t }) {
  const n = P(t), i = n.debug.bind(n);
  return {
    log: typeof e.log == "function" ? e.log.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    group: typeof e.group == "function" ? e.group.bind(e) : typeof e.debug == "function" ? e.debug.bind(e) : i,
    groupEnd: typeof e.groupEnd == "function" ? e.groupEnd.bind(e) : () => {
    }
  };
}
s(BE, "normalizeSceneConfigLogger");
const qE = gi(tc), UE = `modules/${_}/templates/time-trigger-scene-tab.html`, ha = P("time-triggers.scene-config-tab"), jE = Lu({
  tabId: "time-triggers",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.TimeTrigger.Tab", "Time Triggers"), "tabLabel"),
  getScene: ke,
  isApplicable: zE,
  renderContent: /* @__PURE__ */ s(({ app: e, scene: t, tab: n }) => WE(e, n, t), "renderContent"),
  logger: {
    log: N,
    group: cr,
    groupEnd: ur
  }
});
function VE() {
  return N("Registering SceneConfig render hook"), jE.register();
}
s(VE, "registerSceneConfigHook");
function WE(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  ga(e, t, i);
  const r = vu(() => {
    ga(e, t, i);
  });
  return () => {
    if (typeof r == "function")
      try {
        r();
      } catch (o) {
        ha.error("Failed to dispose scene config time format subscription.", o);
      }
  };
}
s(WE, "renderTimeTriggerTab");
async function ga(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  cr("renderTimeTriggersTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const f = w(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${f}</p>`, N("Scene lacks document for time triggers", { sceneId: (i == null ? void 0 : i.id) ?? null });
      return;
    }
    const a = dr(i);
    N("Rendering time trigger list", {
      sceneId: i.id,
      triggerCount: a.length
    });
    const l = w(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    ), c = IE({
      scene: i,
      triggers: a,
      formatTime: ch,
      getActionLabel: $v,
      buildActionSummaryParts: Hv
    }), u = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof u != "function") {
      ha.error("renderTemplate is unavailable; cannot render scene tab."), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    let d = "";
    try {
      d = await u(UE, c);
    } catch (f) {
      ha.error("Failed to render time trigger scene tab template.", f, { sceneId: i.id }), t.innerHTML = `<p class="notes">${l}</p>`;
      return;
    }
    t.innerHTML = d, GE(e, t, i);
  } finally {
    ur();
  }
}
s(ga, "renderTimeTriggersTabContent");
function GE(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-action="add-trigger"]');
  r && r.addEventListener("click", () => {
    N("Add trigger button clicked", { sceneId: i.id }), Zd(e, { scene: i });
  }), t.querySelectorAll('[data-action="edit-trigger"]').forEach((o) => {
    o.addEventListener("click", () => {
      const a = Number(o.dataset.index);
      if (!Number.isInteger(a)) return;
      const c = dr(i)[a];
      c && (N("Edit trigger button clicked", { sceneId: i.id, triggerId: c.id, index: a }), Zd(e, { trigger: c, triggerIndex: a, scene: i }));
    });
  }), t.querySelectorAll('[data-action="delete-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      const a = Number(o.dataset.index);
      (await kE({ scene: i, index: a })).changed && await ga(e, t, i);
    });
  }), t.querySelectorAll('[data-action="fire-trigger"]').forEach((o) => {
    o.addEventListener("click", async () => {
      var l;
      const a = Number(o.dataset.index);
      await AE({
        scene: i,
        index: a,
        isGM: ((l = game.user) == null ? void 0 : l.isGM) ?? !1,
        executeAction: gh
      });
    });
  });
}
s(GE, "bindTimeTriggerTabEvents");
function Zd(e, t = {}) {
  var a;
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i)) {
    ha.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  N("Opening trigger form", {
    sceneId: i.id,
    triggerId: ((a = t.trigger) == null ? void 0 : a.id) ?? null,
    index: Number.isInteger(t.triggerIndex) ? Number(t.triggerIndex) : null
  }), qE({
    scene: i,
    trigger: t.trigger ?? null,
    triggerIndex: t.triggerIndex ?? null,
    onSave: /* @__PURE__ */ s(() => {
      var c, u;
      const l = (u = (c = e.element) == null ? void 0 : c[0]) == null ? void 0 : u.querySelector('.tab[data-tab="time-triggers"]');
      l && ga(e, l, i);
    }, "onSave")
  }).render({ force: !0 });
}
s(Zd, "openTriggerForm");
function zE(e, t) {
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
s(zE, "isRecognizedSceneConfig");
const Ro = new Jl(), ef = new Zl(), YE = ge("time-triggers", {
  logger: { debug: N }
});
function KE() {
  return YE.run(() => {
    N("Registering time trigger hooks"), Hooks.once("init", () => {
      cv(), gv(), N("Time trigger settings registered during init");
    }), VE(), N("Scene config hook registered"), ef.registerHooks(), N("Time automation hooks registered"), Hooks.once("ready", () => {
      pv(), N("Ready hook fired"), Ro.onReady(), ef.initialize();
    }), Hooks.on("canvasReady", (e) => {
      var t;
      N("canvasReady hook received", { scene: ((t = e == null ? void 0 : e.scene) == null ? void 0 : t.id) ?? null }), Ro.onCanvasReady(e);
    }), Hooks.on("updateScene", (e) => {
      N("updateScene hook received", { scene: (e == null ? void 0 : e.id) ?? null }), Ro.onUpdateScene(e);
    }), Hooks.on("updateWorldTime", (e, t) => {
      N("updateWorldTime hook received", { worldTime: e, diff: t }), Ro.onUpdateWorldTime(e, t);
    });
  });
}
s(KE, "registerTimeTriggerHooks");
KE();
const ze = _, _h = "criteria", pa = "state", JE = "criteriaVersion", XE = 1, Nh = "enableCriteriaSurfaces";
let tf = !1;
const Dh = P("scene-criteria.settings");
function QE() {
  var e;
  if (!tf) {
    if (tf = !0, !((e = game == null ? void 0 : game.settings) != null && e.register)) {
      Dh.warn("game.settings.register unavailable; scene criteria setting skipped.");
      return;
    }
    game.settings.register(ze, Nh, {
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
        ZE();
      }, "onChange")
    });
  }
}
s(QE, "registerSceneCriteriaSettings");
function Oo() {
  var e;
  try {
    if ((e = game == null ? void 0 : game.settings) != null && e.get)
      return !!game.settings.get(ze, Nh);
  } catch (t) {
    Dh.error("Failed to read criteria surfaces setting.", t);
  }
  return !0;
}
s(Oo, "getCriteriaSurfacesEnabled");
function ZE() {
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
s(ZE, "promptReloadForCriteriaSurfaces");
const ya = "Standard", eS = P("scene-criteria.storage");
function Ae(e) {
  var n;
  const t = (n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, ze, _h);
  return t ? Ph(t) : [];
}
s(Ae, "getSceneCriteria");
async function Fs(e, t, n = {}) {
  var o;
  if (!(e != null && e.update)) return;
  const i = Ph(t), r = $s(
    Pe(((o = e == null ? void 0 : e.getFlag) == null ? void 0 : o.call(e, ze, pa)) ?? {}),
    i
  );
  await e.update({
    [`flags.${ze}.${_h}`]: i,
    [`flags.${ze}.${JE}`]: XE,
    [`flags.${ze}.${pa}`]: r
  }, n);
}
s(Fs, "setSceneCriteria");
function Mo(e, t = null) {
  var r;
  const n = Array.isArray(t) ? t : Ae(e), i = Pe(((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, ze, pa)) ?? {});
  return $s(i, n);
}
s(Mo, "getSceneCriteriaState");
async function tS(e, t, n = null) {
  if (!(e != null && e.setFlag)) return;
  const i = Array.isArray(n) ? n : Ae(e), r = $s(t, i);
  await e.setFlag(ze, pa, r);
}
s(tS, "setSceneCriteriaState");
function Iu(e = "") {
  const t = typeof e == "string" ? e.trim() : "", n = $h(ic(t || "criterion"), /* @__PURE__ */ new Set());
  return {
    id: Rh(),
    key: n,
    label: t,
    values: [ya],
    default: ya,
    order: 0
  };
}
s(Iu, "createSceneCriterion");
function Ph(e) {
  const t = Array.isArray(e) ? Pe(e) : [], n = [], i = /* @__PURE__ */ new Set();
  return t.forEach((r, o) => {
    const a = ku(r, o, i);
    a && (n.push(a), i.add(a.key));
  }), n;
}
s(Ph, "sanitizeCriteria$1");
function ku(e, t = 0, n = /* @__PURE__ */ new Set()) {
  if (!e || typeof e != "object") return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Rh(), o = (typeof e.label == "string" ? e.label : typeof e.name == "string" ? e.name : "").trim(), a = typeof e.key == "string" && e.key.trim() ? ic(e.key) : ic(o || `criterion-${Number(t) + 1}`), l = $h(a, n), c = nS(e.values);
  let u = typeof e.default == "string" ? e.default.trim() : "";
  u || (u = c[0] ?? ya), c.includes(u) || c.unshift(u);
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
s(ku, "sanitizeCriterion");
function $s(e, t = []) {
  const n = e && typeof e == "object" ? Pe(e) : {}, i = {};
  for (const r of t) {
    const o = n == null ? void 0 : n[r.key], a = typeof o == "string" ? o.trim() : "";
    a && r.values.includes(a) ? i[r.key] = a : i[r.key] = r.default;
  }
  return i;
}
s($s, "sanitizeSceneCriteriaState");
function Fh(e) {
  return Ae(e).map((n) => ({
    id: n.key,
    key: n.key,
    name: n.label,
    values: [...n.values]
  }));
}
s(Fh, "getSceneCriteriaCategories");
function nS(e) {
  const t = Array.isArray(e) ? e : [], n = [];
  for (const i of t) {
    if (typeof i != "string") continue;
    const r = i.trim();
    !r || n.includes(r) || n.push(r);
  }
  return n.length || n.push(ya), n;
}
s(nS, "sanitizeCriterionValues");
function ic(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(ic, "slugifyCriterionKey$1");
function $h(e, t) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}-${n}`); )
    n += 1;
  return `${e}-${n}`;
}
s($h, "ensureUniqueCriterionKey");
function Rh() {
  var e;
  return (e = foundry == null ? void 0 : foundry.utils) != null && e.randomID ? foundry.utils.randomID() : typeof (crypto == null ? void 0 : crypto.randomUUID) == "function" ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}
s(Rh, "generateCriterionId");
function Hh(e) {
  var t, n;
  eS.error("Failed to persist scene criteria.", e), (n = (t = ui.notifications) == null ? void 0 : t.error) == null || n.call(
    t,
    w(
      "EIDOLON.SceneCriteria.PersistError",
      "Failed to persist the scene criteria."
    )
  );
}
s(Hh, "notifyPersistError");
function iS(e) {
  const t = ku(e, 0, /* @__PURE__ */ new Set()) ?? Iu(w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));
  return {
    id: t.id,
    key: t.key,
    label: t.label ?? "",
    values: Array.isArray(t.values) ? [...t.values] : [],
    default: t.default
  };
}
s(iS, "createCategoryEditorState");
function rS({ state: e, isNew: t, keyIsCustom: n }) {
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
    labels: sS(t),
    keyIsCustom: n
  };
}
s(rS, "buildCategoryEditorContext");
function oS(e, t) {
  const n = new FormData(e), i = String(n.get("criterionLabel") ?? "").trim(), r = String(n.get("criterionKey") ?? "").trim(), o = Bh(e), l = String(n.get("criterionDefault") ?? "").trim() || o[0] || "Standard";
  return ku(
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
s(oS, "readCategoryEditorStateFromForm");
function Bh(e) {
  return Array.from(e.querySelectorAll('[name="criterionValues"]')).map((t) => t instanceof HTMLInputElement ? t.value.trim() : "").filter((t, n, i) => t && i.indexOf(t) === n);
}
s(Bh, "readCriterionValuesFromForm");
function Tr(e) {
  return String(e ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "criterion";
}
s(Tr, "slugifyCriterionKey");
function aS(e) {
  return (e == null ? void 0 : e.key) !== Tr(e == null ? void 0 : e.label);
}
s(aS, "isCustomCriterionKey");
function sS(e) {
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
s(sS, "buildCategoryEditorLabels");
function lS(e, {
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
  }), (g = e.querySelector('[data-action="cancel"]')) == null || g.addEventListener("click", u), rc(e, t), ba(e);
}
s(lS, "bindCategoryEditorForm");
function cS(e, { onRemoveValue: t, onValuesChanged: n }) {
  var l, c, u, d;
  const i = e.querySelector(".scene-criterion-editor__values");
  if (!(i instanceof HTMLElement)) return;
  (l = i.querySelector(".scene-criterion-editor__empty")) == null || l.remove();
  const r = document.createElement("div");
  r.classList.add("scene-criterion-editor__value");
  const o = kt(w("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value")), a = kt(w("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  r.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${o}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${a}" title="${a}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `, i.appendChild(r), (c = r.querySelector('[data-action="remove-value"]')) == null || c.addEventListener("click", t), (u = r.querySelector('input[name="criterionValues"]')) == null || u.addEventListener("input", n), ba(e), (d = r.querySelector('input[name="criterionValues"]')) == null || d.focus();
}
s(cS, "appendCriterionValueRow");
function uS(e) {
  const t = e.querySelector(".scene-criterion-editor__values");
  if (!(t instanceof HTMLElement) || t.querySelector(".scene-criterion-editor__value")) return;
  const n = document.createElement("p");
  n.classList.add("notes", "scene-criterion-editor__empty"), n.textContent = w(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  ), t.appendChild(n);
}
s(uS, "ensureCriterionValueEmptyState");
function rc(e, t) {
  const n = e.querySelector('[data-action="reset-auto-key"]');
  n instanceof HTMLButtonElement && (n.disabled = !t);
}
s(rc, "syncAutoKeyButton");
function ba(e) {
  var a, l;
  const t = e.querySelector('select[name="criterionDefault"]');
  if (!(t instanceof HTMLSelectElement)) return;
  const n = ((l = (a = t.value) == null ? void 0 : a.trim) == null ? void 0 : l.call(a)) ?? "", i = Bh(e), r = t.dataset.emptyLabel || w("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");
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
s(ba, "syncDefaultOptions");
var Vm, Te, Ze, ar, qh, vs, Es, Ss, Ts, Cs, zr, ws, Yr, Uh;
const Ft = class Ft extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, criterion: r, isNew: o, onSave: a, ...l } = n ?? {};
    super(l);
    O(this, ar);
    O(this, Te, null);
    O(this, Ze, !1);
    O(this, vs, /* @__PURE__ */ s(async (n) => {
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = oS(i, p(this, Te));
      r && (L(this, Te, r), await M(this, ar, Uh).call(this), this.close());
    }, "#onSubmit"));
    O(this, Es, /* @__PURE__ */ s((n) => {
      var a;
      if (p(this, Ze)) return;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((a = this.element) == null ? void 0 : a.querySelector("form"));
      if (!(r instanceof HTMLFormElement)) return;
      const o = r.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Tr(i.value));
    }, "#onLabelInput"));
    O(this, Ss, /* @__PURE__ */ s((n) => {
      var c;
      const i = n.currentTarget, r = (i == null ? void 0 : i.form) ?? ((c = this.element) == null ? void 0 : c.querySelector("form"));
      if (!(r instanceof HTMLFormElement) || !(i instanceof HTMLInputElement)) return;
      const o = r.querySelector('input[name="criterionLabel"]'), a = Tr(o instanceof HTMLInputElement ? o.value : ""), l = Tr(i.value);
      L(this, Ze, l !== a), i.value = l, rc(r, p(this, Ze));
    }, "#onKeyInput"));
    O(this, Ts, /* @__PURE__ */ s((n) => {
      var a, l;
      n.preventDefault();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      if (!(i instanceof HTMLFormElement)) return;
      const r = i.querySelector('input[name="criterionLabel"]'), o = i.querySelector('input[name="criterionKey"]');
      o instanceof HTMLInputElement && (o.value = Tr(r instanceof HTMLInputElement ? r.value : ""), L(this, Ze, !1), rc(i, p(this, Ze)));
    }, "#onResetAutoKey"));
    O(this, Cs, /* @__PURE__ */ s((n) => {
      var r, o;
      n.preventDefault();
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && cS(i, {
        onRemoveValue: p(this, zr),
        onValuesChanged: p(this, Yr)
      });
    }, "#onAddValue"));
    O(this, zr, /* @__PURE__ */ s((n) => {
      var r, o, a, l;
      n.preventDefault(), (o = (r = n.currentTarget) == null ? void 0 : r.closest(".scene-criterion-editor__value")) == null || o.remove();
      const i = ((a = n.currentTarget) == null ? void 0 : a.form) ?? ((l = this.element) == null ? void 0 : l.querySelector("form"));
      i instanceof HTMLFormElement && (uS(i), ba(i));
    }, "#onRemoveValue"));
    O(this, ws, /* @__PURE__ */ s((n) => {
      n.preventDefault(), this.close();
    }, "#onCancel"));
    O(this, Yr, /* @__PURE__ */ s((n) => {
      var r, o;
      const i = ((r = n.currentTarget) == null ? void 0 : r.form) ?? ((o = this.element) == null ? void 0 : o.querySelector("form"));
      i instanceof HTMLFormElement && ba(i);
    }, "#onValuesChanged"));
    this.scene = i ?? null, this.criterion = r ?? null, this.onSave = typeof a == "function" ? a : null, this.isNew = !!o, L(this, Te, M(this, ar, qh).call(this)), L(this, Ze, aS(p(this, Te)));
  }
  async _prepareContext() {
    return rS({
      state: p(this, Te),
      isNew: this.isNew,
      keyIsCustom: p(this, Ze)
    });
  }
  _onRender(n, i) {
    var o;
    super._onRender(n, i);
    const r = (o = this.element) == null ? void 0 : o.querySelector("form");
    r && lS(r, {
      keyIsCustom: p(this, Ze),
      onSubmit: p(this, vs),
      onAddValue: p(this, Cs),
      onLabelInput: p(this, Es),
      onKeyInput: p(this, Ss),
      onResetAutoKey: p(this, Ts),
      onRemoveValue: p(this, zr),
      onValuesChanged: p(this, Yr),
      onCancel: p(this, ws)
    });
  }
};
Te = new WeakMap(), Ze = new WeakMap(), ar = new WeakSet(), qh = /* @__PURE__ */ s(function() {
  return iS(this.criterion);
}, "#initializeState"), vs = new WeakMap(), Es = new WeakMap(), Ss = new WeakMap(), Ts = new WeakMap(), Cs = new WeakMap(), zr = new WeakMap(), ws = new WeakMap(), Yr = new WeakMap(), Uh = /* @__PURE__ */ s(async function() {
  if (!this.scene) return;
  const n = Ae(this.scene).sort((r, o) => r.order - o.order), i = n.findIndex((r) => r.id === p(this, Te).id);
  i < 0 ? (p(this, Te).order = n.length, n.push(p(this, Te))) : (p(this, Te).order = n[i].order, n.splice(i, 1, p(this, Te)));
  try {
    await Fs(this.scene, n), this.onSave && await this.onSave(p(this, Te));
  } catch (r) {
    Hh(r);
  }
}, "#persist"), s(Ft, "CategoryEditorApplication"), V(Ft, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ft, Ft, "DEFAULT_OPTIONS"),
  {
    id: `${ze}-criterion-editor`,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Vm = te(Ft, Ft, "DEFAULT_OPTIONS")) == null ? void 0 : Vm.classes) ?? [], "standard-form", "themed"])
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
)), V(Ft, "PARTS", {
  content: {
    template: `modules/${ze}/templates/scene-criteria-editor.html`
  }
});
let oc = Ft;
const dS = `modules/${ze}/templates/scene-criteria-tab.html`, wi = P("scene-criteria.config-tab"), ac = {
  log: wi.debug.bind(wi),
  group: wi.debug.bind(wi),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, fS = gi(oc), mS = Lu({
  tabId: "criteria",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneCriteria.TabLabel", "Criteria"), "tabLabel"),
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => Oo(), "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => gS(e, t, n), "renderContent"),
  logger: ac
});
function hS() {
  return mS.register();
}
s(hS, "registerSceneCriteriaConfigHook");
function gS(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  bi(e, t, i);
}
s(gS, "renderCriteriaTab");
async function bi(e, t, n) {
  var r, o;
  const i = n ?? ke(e);
  ac.group("renderCriteriaTabContent", { sceneId: (i == null ? void 0 : i.id) ?? null });
  try {
    if (!ve(i)) {
      const d = w(
        "EIDOLON.SceneCriteria.Unavailable",
        "Scene criteria are unavailable for this configuration sheet."
      );
      t.innerHTML = `<p class="notes">${d}</p>`;
      return;
    }
    const a = Ae(i).sort((d, f) => d.order - f.order), l = Mo(i, a), c = ((o = (r = foundry == null ? void 0 : foundry.applications) == null ? void 0 : r.handlebars) == null ? void 0 : o.renderTemplate) ?? (typeof renderTemplate == "function" ? renderTemplate : globalThis == null ? void 0 : globalThis.renderTemplate);
    if (typeof c != "function") {
      t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
      return;
    }
    const u = await c(dS, {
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
          valueCountLabel: yS(d.values.length),
          canMoveUp: f > 0,
          canMoveDown: f < a.length - 1
        };
      }),
      hasCriteria: a.length > 0
    });
    t.innerHTML = u, pS(e, t, i);
  } catch (a) {
    wi.error("Failed to render criteria tab.", a, { sceneId: (i == null ? void 0 : i.id) ?? null }), t.innerHTML = `<p class="notes">${w("EIDOLON.SceneCriteria.CategoryListEmpty", "No criteria configured for this scene.")}</p>`;
  } finally {
    ac.groupEnd();
  }
}
s(bi, "renderCriteriaTabContent");
function pS(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  const r = t.querySelector('[data-criteria-action="add"]');
  r && r.addEventListener("click", () => {
    nf(e, {
      scene: i,
      criterion: Iu(
        w("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion")
      ),
      isNew: !0,
      onSave: /* @__PURE__ */ s(() => bi(e, t, i), "onSave")
    });
  }), t.querySelectorAll('[data-criteria-action="edit"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", () => {
      const l = Ae(i).find((c) => c.id === a);
      l && nf(e, {
        scene: i,
        criterion: l,
        onSave: /* @__PURE__ */ s(() => bi(e, t, i), "onSave")
      });
    });
  }), t.querySelectorAll('[data-criteria-action="remove"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await fl(i, (c) => {
        const u = c.findIndex((d) => d.id === a);
        return u < 0 ? !1 : (c.splice(u, 1), ml(c), !0);
      }) && await bi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-up"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await fl(i, (c) => {
        const u = c.findIndex((f) => f.id === a);
        if (u <= 0) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u - 1, 0, d), ml(c), !0;
      }) && await bi(e, t, i);
    });
  }), t.querySelectorAll('[data-criteria-action="move-down"]').forEach((o) => {
    const a = o.dataset.criterionId;
    a && o.addEventListener("click", async () => {
      await fl(i, (c) => {
        const u = c.findIndex((f) => f.id === a);
        if (u < 0 || u >= c.length - 1) return !1;
        const [d] = c.splice(u, 1);
        return c.splice(u + 1, 0, d), ml(c), !0;
      }) && await bi(e, t, i);
    });
  });
}
s(pS, "bindCriteriaTabEvents");
async function fl(e, t) {
  const n = Ae(e).sort((r, o) => r.order - o.order);
  if (t(n) === !1) return !1;
  try {
    return await Fs(e, n, { render: !1 }), !0;
  } catch (r) {
    return Hh(r), !1;
  }
}
s(fl, "mutateCriteria");
function nf(e, t = {}) {
  const n = t.scene ?? null, i = n && ve(n) ? n : ke(e);
  if (!ve(i))
    return;
  fS({
    scene: i,
    criterion: t.criterion ?? null,
    isNew: !!t.isNew,
    onSave: typeof t.onSave == "function" ? t.onSave : null
  }).render({ force: !0 });
}
s(nf, "openCriterionEditor");
function ml(e) {
  e.forEach((t, n) => {
    t.order = n;
  });
}
s(ml, "reindexCriteriaOrder");
function yS(e) {
  var t, n;
  if ((n = (t = game.i18n) == null ? void 0 : t.has) != null && n.call(t, "EIDOLON.SceneCriteria.ValueCountLabel"))
    try {
      return game.i18n.format("EIDOLON.SceneCriteria.ValueCountLabel", { count: e });
    } catch (i) {
      wi.error("Failed to format value count label.", i, { count: e });
    }
  return e === 0 ? "No values configured" : e === 1 ? "1 value" : `${e} values`;
}
s(yS, "formatValueCount");
let rf = !1;
const bS = P("scene-criteria"), vS = ge("scene-criteria", { logger: bS });
function ES() {
  return vS.run(() => {
    Hooks.once("init", () => {
      QE();
    }), Hooks.once("ready", () => {
      Oo() && (rf || (hS(), rf = !0));
    });
  });
}
s(ES, "registerSceneCriteriaHooks");
ES();
const X = _, jh = "criteriaEngineVersion", oi = "fileIndex", ai = "tileCriteria", Au = {
  LEGACY: 1,
  CRITERIA: 2
}, Vh = Au.CRITERIA;
function Wh(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, X, jh)) ?? Au.LEGACY;
}
s(Wh, "getSceneEngineVersion");
function SS(e, t, n, i, r) {
  if (!(e != null && e.length) || !(n != null && n.length)) return -1;
  const o = {};
  for (const l of n)
    o[l] = t[l];
  const a = of(e, o, n);
  if (a >= 0) return a;
  if (i != null && i.length && r) {
    const l = { ...o };
    for (const c of i) {
      if (!(c in l)) continue;
      l[c] = r[c] ?? "Standard";
      const u = of(e, l, n);
      if (u >= 0) return u;
    }
  }
  return -1;
}
s(SS, "findBestMatch");
function of(e, t, n) {
  return e.findIndex((i) => {
    for (const r of n)
      if (i[r] !== t[r]) return !1;
    return !0;
  });
}
s(of, "findExactMatch");
function TS(e, t) {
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
s(TS, "findFileIndex");
function Qo(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(Qo, "isPlainObject$2");
function af(e) {
  return e == null ? e : typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
s(af, "deepClone");
function CS(e, t) {
  if (!t) return;
  const n = t.split(".").filter(Boolean);
  if (!n.length) return;
  let i = e;
  for (let r = 0; r < n.length - 1; r += 1) {
    if (!Qo(i == null ? void 0 : i[n[r]])) return;
    i = i[n[r]];
  }
  delete i[n.at(-1)];
}
s(CS, "deletePath");
function Gh(e, t) {
  const n = af(e ?? {});
  if (!Qo(t)) return n;
  for (const [i, r] of Object.entries(t)) {
    if (i.startsWith("-=") && r === !0) {
      CS(n, i.slice(2));
      continue;
    }
    Qo(r) && Qo(n[i]) ? n[i] = Gh(n[i], r) : n[i] = af(r);
  }
  return n;
}
s(Gh, "fallbackMerge");
function wS(e, t) {
  var n, i;
  return (n = foundry == null ? void 0 : foundry.utils) != null && n.mergeObject && ((i = foundry == null ? void 0 : foundry.utils) != null && i.deepClone) ? foundry.utils.mergeObject(e, foundry.utils.deepClone(t), {
    inplace: !1
  }) : Gh(e, t);
}
s(wS, "defaultMerge");
function LS(e, t) {
  if (!e) return !0;
  for (const n of Object.keys(e))
    if (e[n] !== t[n]) return !1;
  return !0;
}
s(LS, "criteriaMatch");
function zh(e, t, n, i) {
  const r = i ?? wS;
  let o = r({}, e ?? {});
  if (!(t != null && t.length)) return o;
  const a = [];
  for (let l = 0; l < t.length; l += 1) {
    const c = t[l];
    if (LS(c == null ? void 0 : c.criteria, n)) {
      const u = c != null && c.criteria ? Object.keys(c.criteria).length : 0;
      a.push({ specificity: u, index: l, delta: c == null ? void 0 : c.delta });
    }
  }
  a.sort((l, c) => l.specificity - c.specificity || l.index - c.index);
  for (const l of a)
    l.delta && (o = r(o, l.delta));
  return o;
}
s(zh, "resolveRules");
function Rs(e = null) {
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
s(Rs, "canManageCriteria");
function IS(e = null) {
  if (!Rs(e))
    throw new Error(`${X} | You do not have permission to manage scene criteria.`);
}
s(IS, "requireCriteriaAccess");
const sf = 200;
function Yh(e) {
  return e ? Number.isInteger(e.size) ? e.size : Array.isArray(e) || typeof e.length == "number" ? e.length : Array.from(e).length : 0;
}
s(Yh, "getCollectionSize");
function lt() {
  return typeof (performance == null ? void 0 : performance.now) == "function" ? performance.now() : Date.now();
}
s(lt, "nowMs");
function Kh(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (typeof n != "string") continue;
    const i = n.trim();
    i && t.add(i);
  }
  return Array.from(t);
}
s(Kh, "uniqueStringKeys");
function kS(e, t = sf) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const n = Number.isInteger(t) && t > 0 ? t : sf, i = [];
  for (let r = 0; r < e.length; r += n)
    i.push(e.slice(r, r + n));
  return i;
}
s(kS, "chunkArray");
function Li(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
s(Li, "isPlainObject$1");
function sc(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) || Array.isArray(t)) {
    if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n += 1)
      if (!sc(e[n], t[n])) return !1;
    return !0;
  }
  if (Li(e) || Li(t)) {
    if (!Li(e) || !Li(t)) return !1;
    const n = Object.keys(t);
    for (const i of n)
      if (!sc(e[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
s(sc, "areValuesEqual");
function Zi(e) {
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
s(Zi, "normalizeFilePath");
function Jh(e) {
  return typeof (e == null ? void 0 : e.name) == "string" ? e.name : typeof (e == null ? void 0 : e.src) == "string" ? e.src : "";
}
s(Jh, "getFilePath");
function Ou(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Map();
  return e.map((n, i) => {
    const r = Zi(Jh(n)), o = r || `__index:${i}`, a = t.get(o) ?? 0;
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
s(Ou, "buildTileFileEntries");
function Cn(e, t) {
  if (!Number.isInteger(t) || t < 0) return null;
  const i = Ou(e).find((r) => r.index === t);
  return i ? { ...i.target } : { indexHint: t };
}
s(Cn, "createTileTargetFromIndex");
function Hs(e) {
  if (!e || typeof e != "object") return null;
  const t = Zi(e.path), n = Number(e.indexHint ?? e.fileIndex), i = Number(e.occurrence), r = {};
  return t && (r.path = t, r.occurrence = Number.isInteger(i) && i >= 0 ? i : 0), Number.isInteger(n) && n >= 0 && (r.indexHint = n), !r.path && !Number.isInteger(r.indexHint) ? null : r;
}
s(Hs, "normalizeTileTarget");
function Or(e, t) {
  const n = Hs(e);
  if (!n) return -1;
  const i = Ou(t);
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
s(Or, "resolveTileTargetIndex");
function wn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e))
    typeof n != "string" || !n || typeof i != "string" || !i.trim() || (t[n] = i.trim());
  return t;
}
s(wn, "sanitizeCriteria");
function AS(e) {
  return Object.entries(wn(e)).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => `${n}=${i}`).join("");
}
s(AS, "serializeCriteria");
function OS(e) {
  return Object.keys(wn(e)).length;
}
s(OS, "getCriteriaSpecificity");
function MS(e, t) {
  const n = wn(e), i = wn(t);
  for (const [r, o] of Object.entries(n))
    if (r in i && i[r] !== o)
      return !1;
  return !0;
}
s(MS, "areCriteriaCompatible");
function xS(e, t) {
  const n = Or(e, t);
  if (Number.isInteger(n) && n >= 0)
    return `index:${n}`;
  const i = Hs(e);
  if (!i) return "";
  if (i.path) {
    const r = Number.isInteger(i.occurrence) ? i.occurrence : 0;
    return `path:${i.path}#${r}`;
  }
  return Number.isInteger(i.indexHint) ? `hint:${i.indexHint}` : "";
}
s(xS, "getTargetIdentity");
function Xh(e, t = {}) {
  var l;
  const n = Array.isArray(t.files) ? t.files : [], i = di(e, { files: n });
  if (!((l = i == null ? void 0 : i.variants) != null && l.length))
    return {
      errors: [],
      warnings: []
    };
  const r = i.variants.map((c, u) => ({
    index: u,
    criteria: wn(c.criteria),
    specificity: OS(c.criteria),
    criteriaSignature: AS(c.criteria),
    targetIdentity: xS(c.target, n)
  })), o = [], a = [];
  for (let c = 0; c < r.length; c += 1) {
    const u = r[c];
    for (let d = c + 1; d < r.length; d += 1) {
      const f = r[d];
      if (u.specificity !== f.specificity || !MS(u.criteria, f.criteria)) continue;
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
s(Xh, "detectTileCriteriaConflicts");
function _S(e, t) {
  if (!e || typeof e != "object") return null;
  let n = Hs(e.target);
  if (!n) {
    const i = Number(e.fileIndex);
    Number.isInteger(i) && i >= 0 && (n = Cn(t, i));
  }
  return n ? {
    criteria: wn(e.criteria),
    target: n
  } : null;
}
s(_S, "normalizeTileVariant");
function Qh(e, t = {}) {
  if (!Array.isArray(e) || e.length === 0) return null;
  const n = Array.isArray(t.files) ? t.files : null, i = e.map((c, u) => ({
    criteria: wn(c),
    target: Cn(n, u)
  })).filter((c) => c.target);
  if (!i.length) return null;
  const r = i.find((c) => Object.keys(c.criteria).length === 0), o = (r == null ? void 0 : r.target) ?? i[0].target;
  let a = null;
  const l = Number(t.defaultFileIndex);
  return Number.isInteger(l) && l >= 0 && (a = Cn(n, l)), a || (a = o), {
    strategy: "select-one",
    variants: i,
    defaultTarget: a
  };
}
s(Qh, "buildTileCriteriaFromFileIndex");
function di(e, t = {}) {
  const n = Array.isArray(t.files) ? t.files : null;
  if (Array.isArray(e))
    return Qh(e, { files: n });
  if (!e || typeof e != "object") return null;
  const i = Array.isArray(e.variants) ? e.variants.map((o) => _S(o, n)).filter(Boolean) : [];
  if (!i.length) return null;
  let r = Hs(e.defaultTarget);
  if (!r) {
    const o = Number(e.defaultFileIndex);
    Number.isInteger(o) && o >= 0 && (r = Cn(n, o));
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
s(di, "normalizeTileCriteria");
let va = /* @__PURE__ */ new WeakMap();
function NS(e, t) {
  const n = di(e, { files: t });
  if (!n) return null;
  const i = n.variants.map((o) => {
    const a = wn(o.criteria), l = Or(o.target, t);
    return !Number.isInteger(l) || l < 0 ? null : {
      criteria: a,
      keys: Object.keys(a),
      targetIndex: l
    };
  }).filter(Boolean), r = Or(n.defaultTarget, t);
  return !i.length && (!Number.isInteger(r) || r < 0) ? null : {
    variants: i,
    defaultIndex: r
  };
}
s(NS, "compileTileMatcher");
function DS(e, t, n) {
  const i = va.get(e);
  if (i && i.tileCriteria === t && i.files === n)
    return i.compiled;
  const r = NS(t, n);
  return va.set(e, {
    tileCriteria: t,
    files: n,
    compiled: r
  }), r;
}
s(DS, "getCompiledTileMatcher");
function PS(e, t) {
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
s(PS, "selectTileFileIndexFromCompiled");
function lf(e = null) {
  e ? va.delete(e) : va = /* @__PURE__ */ new WeakMap();
}
s(lf, "invalidateTileMatcherCache");
function FS({ extractKeys: e, label: t = "doc" }) {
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
    const d = Kh(u), f = r(l, c);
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
s(FS, "createDependencyIndexManager");
async function Zh(e, t, n, i) {
  const r = kS(n, i);
  for (const o of r)
    await e.updateEmbeddedDocuments(t, o), r.length > 1 && await Promise.resolve();
  return r.length;
}
s(Zh, "updateDocumentsInChunks");
const $S = P("criteria-engine.tiles");
function RS(e, t, n) {
  const i = e.getFlag(X, ai) ?? e.getFlag(X, oi);
  if (!i)
    return n.skipped.noCriteria += 1, null;
  const r = e.getFlag("monks-active-tiles", "files");
  if (!(r != null && r.length))
    return n.skipped.noFiles += 1, null;
  const o = HS(e, i, r, t);
  if (!Number.isInteger(o) || o < 0 || o >= r.length)
    return $S.warn("Tile has no valid file match for criteria state.", { tileId: e.id, state: t }), n.skipped.noMatch += 1, null;
  const a = BS(e, r, o);
  return a || (n.skipped.unchanged += 1, null);
}
s(RS, "buildTileCriteriaUpdate");
function HS(e, t, n, i) {
  const r = DS(e, t, n);
  return PS(r, i);
}
s(HS, "resolveMatchedFileIndex");
function BS(e, t, n) {
  var h, m, g;
  const i = n, o = Number(e.getFlag("monks-active-tiles", "fileindex")) !== i, a = t.some((y, E) => !!(y != null && y.selected) != (E === n)), l = Zi(((h = e.texture) == null ? void 0 : h.src) ?? ((g = (m = e._source) == null ? void 0 : m.texture) == null ? void 0 : g.src) ?? ""), c = Jh(t[n]), u = Zi(c), d = !!u && u !== l;
  if (!a && !o && !d) return null;
  const f = {
    _id: e._id
  };
  return a && (f["flags.monks-active-tiles.files"] = t.map((y, E) => ({
    ...y,
    selected: E === n
  }))), o && (f["flags.monks-active-tiles.fileindex"] = i), d && (f.texture = { src: c }), f;
}
s(BS, "buildTileUpdatePayload");
const qS = 2, US = 3e3;
function jS(e, t, n) {
  var o, a, l, c;
  const i = /* @__PURE__ */ new Map(), r = [];
  for (const u of n) {
    if (!((o = u.texture) != null && o.src)) continue;
    r.push(u.texture.src);
    const d = zS(e, t, u._id), f = ((a = d == null ? void 0 : d.texture) == null ? void 0 : a.src) ?? ((c = (l = d == null ? void 0 : d._source) == null ? void 0 : l.texture) == null ? void 0 : c.src);
    f && i.set(Zi(f), f);
  }
  return { previousTextureSources: i, newTextureSources: r };
}
s(jS, "collectTileTextureTransitionSources");
async function VS(e) {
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
  const o = Math.min(qS, t.length);
  return await Promise.all(Array.from({ length: o }, r)), n;
}
s(VS, "preloadTexturesThrottled");
function WS(e, t, { log: n = /* @__PURE__ */ s(() => {
}, "log") } = {}) {
  const i = e.id;
  setTimeout(async () => {
    var l;
    const r = (l = game.scenes) == null ? void 0 : l.get(i);
    if (!r) return;
    const o = GS(r);
    let a = 0;
    for (const [c, u] of t)
      if (!o.has(c))
        try {
          await PIXI.Assets.unload(u), a++;
        } catch {
        }
    a > 0 && n(`Released ${a} unused texture(s) from GPU/CPU memory`);
  }, US);
}
s(WS, "scheduleTextureCleanup");
function GS(e) {
  var i, r, o;
  const t = /* @__PURE__ */ new Set(), n = e.getEmbeddedCollection("Tile") ?? [];
  for (const a of n) {
    const l = ((i = a.texture) == null ? void 0 : i.src) ?? ((o = (r = a._source) == null ? void 0 : r.texture) == null ? void 0 : o.src);
    l && t.add(Zi(l));
  }
  return t;
}
s(GS, "collectActiveTextureSources");
function zS(e, t, n) {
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
s(zS, "getTileDocumentById");
const YS = P("criteria-engine.tiles"), hl = /* @__PURE__ */ s((e, t = {}) => YS.debug(e, t), "log"), eg = FS({
  label: "tile",
  extractKeys(e) {
    var r;
    const t = e.getFlag(X, ai) ?? e.getFlag(X, oi);
    if (!t) return null;
    const n = di(t, { files: null });
    if (!((r = n == null ? void 0 : n.variants) != null && r.length)) return [];
    const i = [];
    for (const o of n.variants)
      for (const a of Object.keys(o.criteria ?? {}))
        a && i.push(a);
    return i;
  }
});
function KS(e = null, t = null) {
  eg.invalidate(e ?? void 0), t ? lf(t) : e || lf(null);
}
s(KS, "invalidateTileCriteriaCaches");
async function tg(e, t, n = {}) {
  var c, u;
  const i = lt(), r = {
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
    return r.durationMs = lt() - i, r;
  const o = t.getEmbeddedCollection("Tile") ?? [];
  r.total = Yh(o);
  const a = eg.getAffectedDocs(t, o, n.changedKeys);
  if (r.scanned = a.length, !a.length)
    return r.skipped.unaffected = r.total, r.durationMs = lt() - i, r;
  const l = [];
  for (const d of a) {
    const f = RS(d, e, r);
    f && (l.push(f), (u = f.texture) != null && u.src && hl("Tile texture selected.", { tileId: d.id, src: f.texture.src }));
  }
  if (l.length > 0) {
    const { previousTextureSources: d, newTextureSources: f } = jS(t, o, l);
    if (f.length > 1) {
      const h = await VS(f);
      h > 0 && hl("Pre-loaded tile textures.", { preloaded: h, total: f.length });
    }
    r.chunks = await Zh(t, "Tile", l, n.chunkSize), r.updated = l.length, d.size > 0 && WS(t, d, { log: hl });
  }
  return r.durationMs = lt() - i, r;
}
s(tg, "updateTiles");
const JS = P("criteria-engine.hooks-registry"), Mr = [];
function ng(e) {
  typeof e == "function" && (Mr.includes(e) || Mr.push(e));
}
s(ng, "registerHiddenLightProvider");
function XS(e) {
  const t = Mr.indexOf(e);
  t >= 0 && Mr.splice(t, 1);
}
s(XS, "unregisterHiddenLightProvider");
function QS() {
  const e = /* @__PURE__ */ new Set();
  for (const t of Mr)
    try {
      const n = t();
      if (Array.isArray(n))
        for (const i of n)
          i && e.add(i);
    } catch (n) {
      JS.warn("Hidden light provider failed.", { error: n });
    }
  return e;
}
s(QS, "getHiddenLightIds");
const Mu = /* @__PURE__ */ new Map(), xr = [];
function Cr(e) {
  e != null && e.tag && Mu.set(e.tag, { ...e });
}
s(Cr, "registerTileConvention");
function ZS(e) {
  Mu.delete(e);
}
s(ZS, "unregisterTileConvention");
function ig() {
  return Mu;
}
s(ig, "getTileConventions");
function eT(e) {
  typeof e == "function" && (xr.includes(e) || xr.push(e));
}
s(eT, "registerIndexingHook");
function tT(e) {
  const t = xr.indexOf(e);
  t >= 0 && xr.splice(t, 1);
}
s(tT, "unregisterIndexingHook");
function nT() {
  return xr;
}
s(nT, "getIndexingHooks");
function rg(e, t) {
  const n = { _id: t._id };
  for (const [r, o] of Object.entries(t)) {
    if (r === "_id") continue;
    const a = e == null ? void 0 : e[r];
    if (Li(o) && Li(a)) {
      const l = rg(a, { _id: t._id, ...o });
      if (!l) continue;
      const c = Object.keys(l).filter((u) => u !== "_id");
      if (c.length > 0) {
        n[r] = {};
        for (const u of c)
          n[r][u] = l[u];
      }
      continue;
    }
    sc(a, o) || (n[r] = o);
  }
  return Object.keys(n).filter((r) => r !== "_id").length > 0 ? n : null;
}
s(rg, "buildChangedPayload");
let Ea = /* @__PURE__ */ new WeakMap();
function iT(e, t, { placeableTypes: n, getPresetsForDocument: i }) {
  const r = Ea.get(e);
  if (r && n.every((a) => r.collectionsByType.get(a) === t.get(a)))
    return r;
  const o = aT(t, {
    placeableTypes: n,
    getPresetsForDocument: i
  });
  return Ea.set(e, o), o;
}
s(iT, "getPlaceableDependencyIndex");
function rT(e, t, n) {
  if (!t || !e) return [];
  const i = Kh(n);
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
s(rT, "getDocsForChangedKeys");
function oT(e = null) {
  e ? Ea.delete(e) : Ea = /* @__PURE__ */ new WeakMap();
}
s(oT, "invalidatePlaceableDependencyIndex");
function aT(e, { placeableTypes: t, getPresetsForDocument: n }) {
  const i = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = e.get(r) ?? [], a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
    for (const c of o) {
      const u = n(c, r);
      if (u != null && u.base) {
        a.add(c.id);
        for (const d of sT(u))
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
s(aT, "buildPlaceableDependencyIndex");
function sT(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of (e == null ? void 0 : e.rules) ?? [])
    for (const i of Object.keys((n == null ? void 0 : n.criteria) ?? {}))
      i && t.add(i);
  return Array.from(t);
}
s(sT, "getPresetDependencyKeys");
const Zo = _, ea = "lightCriteria";
function fr(e) {
  const t = {};
  if (Array.isArray(e))
    for (const n of e) {
      const i = cf((n == null ? void 0 : n.id) ?? (n == null ? void 0 : n.categoryId) ?? (n == null ? void 0 : n.category)), r = uf((n == null ? void 0 : n.value) ?? (n == null ? void 0 : n.selection) ?? (n == null ? void 0 : n.label));
      !i || !r || (t[i] = r);
    }
  else if (e && typeof e == "object")
    for (const [n, i] of Object.entries(e)) {
      const r = cf(n), o = uf(i);
      !r || !o || (t[r] = o);
    }
  return Object.keys(t).length > 0 ? t : null;
}
s(fr, "sanitizeCriteriaCategories");
function pi(e) {
  if (!e || typeof e != "object") return "";
  const t = Object.entries(e).filter(([, n]) => typeof n == "string" && n).map(([n, i]) => `${n}:${i}`);
  return t.sort((n, i) => n < i ? -1 : n > i ? 1 : 0), t.join("|");
}
s(pi, "computeCriteriaMappingKey");
function og(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.mappingId == "string" && e.mappingId.trim() ? e.mappingId.trim() : null, n = fr(e.categories);
  return !t && !n ? null : {
    mappingId: t,
    categories: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
}
s(og, "sanitizeCurrentSelection");
function xu() {
  var e, t, n;
  return (t = (e = globalThis.foundry) == null ? void 0 : e.utils) != null && t.randomID ? globalThis.foundry.utils.randomID() : typeof ((n = globalThis.crypto) == null ? void 0 : n.randomUUID) == "function" ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}
s(xu, "generateCriteriaMappingId");
function cf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(cf, "normalizeCategoryId");
function uf(e) {
  if (typeof e != "string") return null;
  const t = e.trim();
  return t || null;
}
s(uf, "normalizeCategoryValue");
function ag(e, t, {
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
s(ag, "setCriteriaMappingBase");
function sg(e, t, n, {
  label: i,
  sanitizeConfigPayload: r,
  sanitizeMappingEntry: o,
  generateMappingId: a = xu,
  emptyCategoriesMessage: l = "Cannot create a mapping without at least one category selection.",
  invalidConfigMessage: c = "Invalid configuration payload.",
  sanitizeFailedMessage: u = "Failed to sanitize criteria mapping entry."
}) {
  const d = fr(t);
  if (!d)
    throw new Error(l);
  const f = r(n);
  if (!f)
    throw new Error(c);
  const h = pi(d), m = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], g = m.findIndex((S) => (S == null ? void 0 : S.key) === h), y = g >= 0 ? m[g] : null, E = typeof (y == null ? void 0 : y.id) == "string" && y.id.trim() ? y.id.trim() : a(), b = o({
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
s(sg, "upsertCriteriaMapping");
function lg(e, t, n, i, {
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
  const g = fr(n);
  if (!g)
    throw new Error(c);
  const y = o(i);
  if (!y)
    throw new Error(u);
  const E = Array.isArray(e == null ? void 0 : e.mappings) ? [...e.mappings] : [], b = E.findIndex((x) => (x == null ? void 0 : x.id) === m);
  if (b < 0)
    throw new Error(d);
  const S = pi(g), v = E.findIndex(
    (x, D) => D !== b && (x == null ? void 0 : x.key) === S
  );
  if (v >= 0 && !r)
    throw new Error(f);
  const T = Date.now(), k = E[b], C = a({
    ...k,
    id: m,
    key: S,
    categories: g,
    config: y,
    updatedAt: T
  });
  if (!C)
    throw new Error(h);
  E[b] = C;
  let I = null;
  if (v >= 0) {
    const [x] = E.splice(v, 1);
    I = (x == null ? void 0 : x.id) ?? null;
  }
  let A = (e == null ? void 0 : e.current) ?? null;
  return A && typeof A == "object" && (A.mappingId === m ? A = {
    ...A,
    mappingId: m,
    categories: g,
    updatedAt: T
  } : I && A.mappingId === I && (A = {
    ...A,
    mappingId: m,
    categories: g,
    updatedAt: T
  })), {
    ...e,
    mappings: E,
    current: A
  };
}
s(lg, "retargetCriteriaMapping");
function cg(e, t, {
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
s(cg, "removeCriteriaMapping");
function ug(e, t) {
  return {
    ...e,
    current: og(t)
  };
}
s(ug, "setCurrentCriteriaSelection");
const _u = Object.freeze({
  base: null,
  mappings: [],
  current: null
});
function ta(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
s(ta, "isPlainObject");
function dg(e, t) {
  if (!ta(t)) return {};
  const n = {};
  for (const [i, r] of Object.entries(t)) {
    const o = e == null ? void 0 : e[i];
    if (ta(r) && ta(o)) {
      const a = dg(o, r);
      Object.keys(a).length > 0 && (n[i] = a);
    } else r !== o && (n[i] = Pe(r));
  }
  return n;
}
s(dg, "computeDelta");
function fg(e, { sanitizeConfigPayload: t, sanitizeMappingEntry: n }) {
  var d;
  const i = Pe(e);
  if (!i || typeof i != "object")
    return Pe(_u);
  const r = t(i.base), o = Array.isArray(i.mappings) ? i.mappings : [], a = /* @__PURE__ */ new Map();
  for (const f of o) {
    const h = n(f);
    h && a.set(h.key, h);
  }
  const l = Array.from(a.values()), c = new Map(l.map((f) => [f.id, f]));
  let u = og(i.current);
  if (u) {
    const f = u.categories && Object.keys(u.categories).length > 0;
    if (u.mappingId && !c.has(u.mappingId)) {
      const h = f ? ((d = l.find((m) => m.key === pi(u.categories))) == null ? void 0 : d.id) ?? null : null;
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
s(fg, "sanitizeCriteriaMappingState");
function mg(e, { sanitizeState: t }) {
  const n = t(e), i = n.base ?? {}, r = [];
  for (const o of n.mappings) {
    const a = fr(o == null ? void 0 : o.categories);
    if (!a) continue;
    const l = dg(i, (o == null ? void 0 : o.config) ?? {});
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
s(mg, "convertCriteriaStateToPresets");
function hg(e, t = [], { sanitizeState: n, sanitizeMappingEntry: i }) {
  const { idToKey: r, knownKeys: o } = lT(t), a = n(e), l = /* @__PURE__ */ s((d) => cT(d, { idToKey: r, knownKeys: o }), "remapCategories"), c = a.mappings.map((d) => {
    const f = l(d.categories);
    return f ? i({
      ...d,
      categories: f,
      key: pi(f)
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
s(hg, "migrateCriteriaCategoriesToKeys");
function lT(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const i of e)
    typeof (i == null ? void 0 : i.key) == "string" && i.key.trim() && n.add(i.key.trim()), typeof (i == null ? void 0 : i.id) == "string" && i.id.trim() && typeof (i == null ? void 0 : i.key) == "string" && t.set(i.id.trim(), i.key.trim());
  return { idToKey: t, knownKeys: n };
}
s(lT, "buildCriteriaCategoryKeyIndex");
function cT(e, { idToKey: t, knownKeys: n }) {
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
s(cT, "remapCriteriaCategoriesToKeys");
const gg = _u;
function pg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, Zo, ea)) ?? gg;
  return Bs(t);
}
s(pg, "getLightCriteriaState");
async function yg(e, t) {
  const n = Bs(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(Zo, ea) : await e.setFlag(Zo, ea, null), gg) : (await e.setFlag(Zo, ea, n), n);
}
s(yg, "setLightCriteriaState");
async function xo(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  const n = Pe(pg(e)), i = await t(n);
  return yg(e, i);
}
s(xo, "updateLightCriteriaState");
async function df(e, t) {
  return xo(
    e,
    (n) => ag(n, t, {
      sanitizeConfigPayload: fi,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(df, "storeBaseLighting");
async function ff(e, t, n, { label: i } = {}) {
  return xo(
    e,
    (r) => sg(r, t, n, {
      label: i,
      sanitizeConfigPayload: fi,
      sanitizeMappingEntry: qs,
      generateMappingId: bg,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(ff, "upsertLightCriteriaMapping");
async function uT(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return xo(
    e,
    (o) => lg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: fi,
      sanitizeMappingEntry: qs,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}
s(uT, "retargetLightCriteriaMapping");
async function dT(e, t) {
  return xo(e, (n) => cg(n, t));
}
s(dT, "removeLightCriteriaMapping");
async function fT(e, t) {
  return xo(e, (n) => ug(n, t));
}
s(fT, "storeCurrentCriteriaSelection");
function mT(e) {
  return mg(e, {
    sanitizeState: Bs
  });
}
s(mT, "convertLightCriteriaStateToPresets");
function hT(e, t = []) {
  return hg(e, t, {
    sanitizeState: Bs,
    sanitizeMappingEntry: qs
  });
}
s(hT, "migrateLightCriteriaCategoriesToKeys");
function Bs(e) {
  return fg(e, {
    sanitizeConfigPayload: fi,
    sanitizeMappingEntry: qs
  });
}
s(Bs, "sanitizeLightCriteriaState");
function fi(e) {
  const t = Pe(e);
  if (!t || typeof t != "object") return null;
  const n = /* @__PURE__ */ new Set(["config", "hidden", "vision"]);
  for (const i of Object.keys(t))
    n.has(i) || delete t[i];
  return t;
}
s(fi, "sanitizeLightConfigPayload");
function qs(e) {
  if (!e || typeof e != "object") return null;
  const t = fr(e.categories);
  if (!t) return null;
  const n = fi(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : bg(), r = pi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(qs, "sanitizeCriteriaMappingEntry$1");
function bg() {
  return xu();
}
s(bg, "generateLightMappingId");
const na = _, ia = "wallCriteria", vg = _u;
function Eg(e) {
  var n;
  const t = ((n = e == null ? void 0 : e.getFlag) == null ? void 0 : n.call(e, na, ia)) ?? vg;
  return Us(t);
}
s(Eg, "getWallCriteriaState");
async function Sg(e, t) {
  const n = Us(t);
  if (!(e != null && e.setFlag))
    return n;
  const i = n.base !== null, r = n.mappings.length > 0, o = n.current !== null;
  return !i && !r && !o ? (typeof e.unsetFlag == "function" ? await e.unsetFlag(na, ia) : await e.setFlag(na, ia, null), vg) : (await e.setFlag(na, ia, n), n);
}
s(Sg, "setWallCriteriaState");
async function _o(e, t) {
  if (typeof t != "function")
    throw new TypeError("updateWallCriteriaState requires an updater function.");
  const n = Pe(Eg(e)), i = await t(n);
  return Sg(e, i);
}
s(_o, "updateWallCriteriaState");
async function mf(e, t) {
  return _o(
    e,
    (n) => ag(n, t, {
      sanitizeConfigPayload: mr,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(mf, "storeBaseWallState");
async function hf(e, t, n, { label: i } = {}) {
  return _o(
    e,
    (r) => sg(r, t, n, {
      label: i,
      sanitizeConfigPayload: mr,
      sanitizeMappingEntry: js,
      generateMappingId: Tg,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(hf, "upsertWallCriteriaMapping");
async function gT(e, t, n, i, { replaceExisting: r = !1 } = {}) {
  return _o(
    e,
    (o) => lg(o, t, n, i, {
      replaceExisting: r,
      sanitizeConfigPayload: mr,
      sanitizeMappingEntry: js,
      invalidConfigMessage: "Invalid wall configuration payload."
    })
  );
}
s(gT, "retargetWallCriteriaMapping");
async function pT(e, t) {
  return _o(e, (n) => cg(n, t));
}
s(pT, "removeWallCriteriaMapping");
async function yT(e, t) {
  return _o(e, (n) => ug(n, t));
}
s(yT, "storeCurrentWallCriteriaSelection");
function bT(e) {
  return mg(e, {
    sanitizeState: Us
  });
}
s(bT, "convertWallCriteriaStateToPresets");
function vT(e, t = []) {
  return hg(e, t, {
    sanitizeState: Us,
    sanitizeMappingEntry: js
  });
}
s(vT, "migrateWallCriteriaCategoriesToKeys");
function Us(e) {
  return fg(e, {
    sanitizeConfigPayload: mr,
    sanitizeMappingEntry: js
  });
}
s(Us, "sanitizeWallCriteriaState");
function mr(e) {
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
  return "threshold" in t && !ta(t.threshold) && delete t.threshold, Object.keys(t).length > 0 ? t : null;
}
s(mr, "sanitizeWallConfigPayload");
function js(e) {
  if (!e || typeof e != "object") return null;
  const t = fr(e.categories);
  if (!t) return null;
  const n = mr(e.config);
  if (!n) return null;
  const i = typeof e.id == "string" && e.id.trim() ? e.id.trim() : Tg(), r = pi(t), o = {
    id: i,
    key: r,
    categories: t,
    config: n,
    updatedAt: Number.isFinite(e.updatedAt) ? Number(e.updatedAt) : Date.now()
  };
  return typeof e.label == "string" && e.label.trim() && (o.label = e.label.trim()), o;
}
s(js, "sanitizeCriteriaMappingEntry");
function Tg() {
  return xu();
}
s(Tg, "generateWallMappingId");
let Sa = /* @__PURE__ */ new WeakMap();
function gf(e, t) {
  var c;
  const n = ((c = e == null ? void 0 : e.flags) == null ? void 0 : c[X]) ?? {}, i = (n == null ? void 0 : n.presets) ?? null, r = t === "AmbientLight" ? (n == null ? void 0 : n.lightCriteria) ?? null : null, o = t === "Wall" ? (n == null ? void 0 : n.wallCriteria) ?? null : null, a = Sa.get(e);
  if (a && a.type === t && a.rawPresets === i && a.rawLightCriteria === r && a.rawWallCriteria === o)
    return a.presets;
  const l = ET(n, t);
  return Sa.set(e, {
    type: t,
    rawPresets: i,
    rawLightCriteria: r,
    rawWallCriteria: o,
    presets: l
  }), l;
}
s(gf, "getPresetsForDocument");
function pf(e = null) {
  e ? Sa.delete(e) : Sa = /* @__PURE__ */ new WeakMap();
}
s(pf, "invalidatePlaceablePresetCache");
function ET(e, t) {
  const n = ST(e);
  return n || (t === "AmbientLight" && (e != null && e.lightCriteria) ? yf(mT(e.lightCriteria)) : t === "Wall" && (e != null && e.wallCriteria) ? yf(bT(e.wallCriteria)) : null);
}
s(ET, "resolvePresetsFromFlags");
function ST(e) {
  if (!(e != null && e.presets)) return null;
  const t = e.presets.base ?? null, n = Array.isArray(e.presets.rules) ? e.presets.rules : [];
  return !(t && Object.keys(t).length > 0) && n.length === 0 ? null : {
    base: t ?? {},
    rules: n
  };
}
s(ST, "resolveDirectPresets");
function yf(e) {
  return !(e.base && Object.keys(e.base).length > 0) && e.rules.length === 0 ? null : {
    base: e.base,
    rules: e.rules
  };
}
s(yf, "resolveConvertedPresets");
const gl = ["AmbientLight", "Wall", "AmbientSound"], TT = P("criteria-engine.placeables");
function CT(e = null, t = null) {
  oT(e), t ? pf(t) : e || pf();
}
s(CT, "invalidatePlaceableCriteriaCaches");
async function Cg(e, t, n = {}) {
  var u, d;
  const i = lt(), r = {
    total: 0,
    scanned: 0,
    updated: 0,
    chunks: 0,
    byType: {},
    durationMs: 0
  };
  if (t = t ?? ((u = game.scenes) == null ? void 0 : u.viewed), !t)
    return r.durationMs = lt() - i, r;
  const o = QS(), a = new Map(
    gl.map((f) => [f, t.getEmbeddedCollection(f) ?? []])
  ), l = iT(t, a, {
    placeableTypes: gl,
    getPresetsForDocument: gf
  }), c = [];
  for (const f of gl) {
    const h = a.get(f) ?? [], m = {
      total: Yh(h),
      scanned: 0,
      updated: 0,
      chunks: 0
    }, g = l.byType.get(f) ?? null, y = rT(h, g, n.changedKeys);
    if (m.scanned = y.length, r.total += m.total, r.scanned += m.scanned, r.byType[f] = m, !y.length) continue;
    const E = [];
    for (const b of y) {
      const S = gf(b, f);
      if (!(S != null && S.base)) continue;
      const v = zh(S.base, S.rules ?? [], e);
      v._id = b._id, f === "AmbientLight" && o.has(b._id) && (v.hidden = !0);
      const T = (b == null ? void 0 : b._source) ?? ((d = b == null ? void 0 : b.toObject) == null ? void 0 : d.call(b)) ?? {}, k = rg(T, v);
      k && E.push(k);
    }
    E.length > 0 && c.push({ type: f, updates: E, typeMetrics: m });
  }
  return c.length > 0 && await Promise.all(c.map(async ({ type: f, updates: h, typeMetrics: m }) => {
    m.chunks = await Zh(t, f, h, n.chunkSize), m.updated = h.length, r.updated += h.length, r.chunks += m.chunks, TT.debug("Updated criteria placeables.", { type: f, count: h.length });
  })), r.durationMs = lt() - i, r;
}
s(Cg, "updatePlaceables");
const Ho = /* @__PURE__ */ new Map(), wT = P("criteria-engine.state");
function LT(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Mo(e) : null;
}
s(LT, "getState");
async function IT(e, t, n = 0) {
  var m;
  const i = lt();
  if (t = t ?? ((m = game.scenes) == null ? void 0 : m.viewed), !t) return null;
  IS(t);
  const r = Ae(t);
  if (!r.length)
    return wT.warn("Criteria apply skipped; scene has no criteria.", { sceneId: t.id ?? null }), null;
  const o = Mo(t, r), a = $s({ ...o, ...e ?? {} }, r), l = r.filter((g) => (o == null ? void 0 : o[g.key]) !== (a == null ? void 0 : a[g.key])).map((g) => g.key), c = l.length > 0;
  c && await tS(t, a, r);
  const u = c ? a : o, [d, f] = await Promise.all([
    tg(u, t, { changedKeys: l }),
    Cg(u, t, { changedKeys: l })
  ]), h = lt() - i;
  return N("Criteria apply telemetry", {
    sceneId: t.id,
    changedKeys: l,
    didChange: c,
    queuedMs: n,
    durationMs: h,
    tiles: d,
    placeables: f
  }), Hooks.callAll("eidolon-utilities.criteriaStateApplied", t, u), u;
}
s(IT, "applyStateInternal");
async function Nu(e, t) {
  var c;
  if (t = t ?? ((c = game.scenes) == null ? void 0 : c.viewed), !t) return null;
  const n = t.id ?? "__viewed__", i = lt(), r = Ho.get(n) ?? Promise.resolve();
  let o = null;
  const a = r.catch(() => null).then(async () => {
    const u = lt() - i;
    return IT(e, t, u);
  });
  o = a;
  const l = a.finally(() => {
    Ho.get(n) === l && Ho.delete(n);
  });
  return Ho.set(n, l), o;
}
s(Nu, "applyState$1");
function kT(e) {
  var t;
  return e = e ?? ((t = game.scenes) == null ? void 0 : t.viewed), e ? Wh(e) : null;
}
s(kT, "getVersion");
async function wg(e, t) {
  var n;
  t = t ?? ((n = game.scenes) == null ? void 0 : n.viewed), t != null && t.setFlag && await t.setFlag(X, jh, Number(e));
}
s(wg, "setVersion");
async function AT(e) {
  return wg(Vh, e);
}
s(AT, "markCurrentVersion");
const Fn = "Standard";
function Vs(e) {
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
s(Vs, "parseFileTags");
function OT(e, t, n = Fn, i = null) {
  return e != null && e.length ? e.map((r) => {
    var l;
    const o = Vs(r == null ? void 0 : r.name);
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
s(OT, "buildFileIndex");
function MT() {
  Cr({
    tag: "Map",
    positionMap: { 0: "mood", 1: "variant", 2: "effect" },
    positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
    required: !0,
    maxCount: 1
  }), Cr({ tag: "Floor", positionMap: "inherit" }), Cr({ tag: "Roof", positionMap: "inherit" }), Cr({
    tag: "Weather",
    positionMap: { 1: "effect" }
  });
}
s(MT, "registerDefaultConventions");
function Lg(e, t, n) {
  return e.positionMap === "inherit" ? n : t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(Lg, "resolvePositionMap");
function xT(e, t) {
  return t >= 4 && e.positionMap4 ? e.positionMap4 : e.positionMap;
}
s(xT, "resolvePrimaryPositionMap");
function _T(e) {
  if (!Array.isArray(e)) return ig();
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n != null && n.tag && t.set(n.tag, { ...n });
  return t;
}
s(_T, "resolveConventions");
function NT({ conventions: e, tag: t, convention: n, tagCount: i, files: r, callerConventions: o }) {
  var c;
  if (o || i !== 3 || ((c = n.positionMap) == null ? void 0 : c[2]) !== "effect" || !r.some((u) => {
    const d = Vs(u == null ? void 0 : u.name);
    return (d == null ? void 0 : d[2]) === "No Lights";
  })) return n;
  const l = {
    ...n,
    positionMap: { ...n.positionMap, 2: "nolights" }
  };
  return e.set(t, l), l;
}
s(NT, "applyNoLightsHeuristic");
const DT = {
  nolights: "No Lights"
};
function PT(e, t) {
  return e.map((n, i) => {
    const r = [...t[n] ?? /* @__PURE__ */ new Set()].sort(), a = r.includes(Fn) ? Fn : r[0] ?? Fn, l = Iu(n);
    return l.key = n, l.label = DT[n] ?? n.charAt(0).toUpperCase() + n.slice(1), l.values = r.length ? r : [Fn], l.default = l.values.includes(a) ? a : l.values[0], l.order = i, l;
  });
}
s(PT, "buildCriteriaDefinitions");
function FT(e, t) {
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
s(FT, "buildCriterionOrder");
function $T(e, t, { tagCount: n, primaryMap: i, resolvePositionMap: r }) {
  const o = {};
  for (const a of e)
    o[a] = /* @__PURE__ */ new Set();
  for (const [, a] of t)
    if (a.valueOverrides)
      for (const l of Object.values(a.valueOverrides))
        for (const c of Object.values(l))
          o[c] && o[c].add(Fn);
  for (const [, a] of t) {
    if (a.positionMap === "inherit") continue;
    const l = r(a, n, i);
    for (const c of Object.values(l))
      o[c] || (o[c] = /* @__PURE__ */ new Set(), e.includes(c) || e.push(c));
  }
  return o;
}
s($T, "seedValuesByKey");
async function Ig(e, t, n, { dryRun: i = !1, valueOverrides: r = null } = {}) {
  const o = e.getFlag("monks-active-tiles", "files");
  if (!(o != null && o.length)) return null;
  const a = OT(o, t, Fn, r), l = Qh(a, { files: o });
  return RT({ files: o, positionMap: t, valuesByKey: n, valueOverrides: r }), i || (await e.setFlag(X, ai, l), typeof e.unsetFlag == "function" && await e.unsetFlag(X, oi)), { files: o.length };
}
s(Ig, "indexTile");
function RT({ files: e, positionMap: t, valuesByKey: n, valueOverrides: i }) {
  var r;
  for (const o of e) {
    const a = Vs(o == null ? void 0 : o.name);
    if (a)
      for (const [l, c] of Object.entries(t)) {
        const u = a[Number(l)];
        if (u == null) continue;
        const f = ((r = i == null ? void 0 : i[l]) == null ? void 0 : r[u]) ?? c;
        n[f] && n[f].add(u);
      }
  }
}
s(RT, "collectTileValues");
const kg = P("criteria-engine.indexer");
async function HT(e, t = {}) {
  var g, y;
  e != null && typeof e == "object" && !e.id && !e.tiles && (t = { ...e, ...t }, e = null);
  const { dryRun: n = !1, force: i = !1 } = t;
  if (e = e ?? ((g = game.scenes) == null ? void 0 : g.viewed), !e) throw new Error("No scene provided to indexScene.");
  if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");
  if (!i && Wh(e) >= Vh)
    throw new Error(
      `Scene "${e.name}" is already criteria-indexed. Use force: true to re-index.`
    );
  const r = !!t.conventions, o = _T(t.conventions), a = { sceneId: e.id }, l = BT({ conventions: o, taggerOpts: a, callerConventions: r }), c = xT(l.convention, l.tagCount), u = FT(c, o), d = $T(u, o, {
    tagCount: l.tagCount,
    primaryMap: c,
    resolvePositionMap: Lg
  }), f = await qT({
    conventions: o,
    taggerOpts: a,
    tagCount: l.tagCount,
    primaryMap: c,
    valuesByKey: d,
    dryRun: n
  });
  await UT({
    scene: e,
    conventions: o,
    valuesByKey: d,
    dryRun: n
  });
  const h = PT(u, d);
  n || (await Fs(e, h), await AT(e));
  const m = l.convention.tag.toLowerCase();
  return kg.info(n ? "Dry run complete." : "Indexing complete.", {
    criteria: h.length,
    primaryTag: l.convention.tag.toLowerCase(),
    primaryFiles: ((y = f[m]) == null ? void 0 : y.files) ?? 0
  }), {
    criteria: h,
    state: VT(h),
    tiles: f,
    overlayMode: WT({ conventions: o, primaryConvention: l.convention, tileSummary: f })
  };
}
s(HT, "indexScene");
function BT({ conventions: e, taggerOpts: t, callerConventions: n }) {
  var i, r;
  for (const [o, a] of e) {
    if (!a.required) continue;
    const l = Tagger.getByTag(o, t) ?? [];
    if (!l.length) throw new Error(`No ${o} tile found.`);
    if (a.maxCount && l.length > a.maxCount)
      throw new Error(`Expected ${a.maxCount} ${o} tile(s), found ${l.length}.`);
    const c = l[0], u = c.getFlag("monks-active-tiles", "files");
    if (!(u != null && u.length)) throw new Error(`${o} tile has no MATT files.`);
    const d = Vs((i = u[0]) == null ? void 0 : i.name);
    if (!(d != null && d.length))
      throw new Error(`Cannot parse bracket tags from: ${((r = u[0]) == null ? void 0 : r.name) ?? "<unknown>"}`);
    if (d.length < 3)
      throw new Error(`Expected 3+ bracket tags, found ${d.length}.`);
    return {
      convention: NT({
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
s(BT, "resolvePrimaryConvention");
async function qT({
  conventions: e,
  taggerOpts: t,
  tagCount: n,
  primaryMap: i,
  valuesByKey: r,
  dryRun: o
}) {
  const a = {};
  for (const [l, c] of e) {
    const u = Tagger.getByTag(l, t) ?? [], d = Lg(c, n, i), f = l.toLowerCase(), h = [];
    for (const m of u) {
      const g = await Ig(m, d, r, {
        dryRun: o,
        valueOverrides: c.valueOverrides
      });
      g && h.push(g);
    }
    a[f] = c.maxCount === 1 ? h[0] ?? null : h;
  }
  return a;
}
s(qT, "indexConventionTiles");
async function UT({ scene: e, conventions: t, valuesByKey: n, dryRun: i }) {
  var l, c;
  const r = nT();
  if (r.length === 0) return;
  const o = e.getEmbeddedCollection("Tile") ?? [], a = new Set(t.keys());
  for (const u of o) {
    if ((((c = (l = globalThis.Tagger) == null ? void 0 : l.getTags) == null ? void 0 : c.call(l, u)) ?? []).some((h) => a.has(h))) continue;
    const f = u.getFlag("monks-active-tiles", "files");
    f != null && f.length && await jT({ scene: e, tile: u, files: f, indexingHooks: r, valuesByKey: n, dryRun: i });
  }
}
s(UT, "indexUnmatchedTilesWithHooks");
async function jT({ scene: e, tile: t, files: n, indexingHooks: i, valuesByKey: r, dryRun: o }) {
  for (const a of i)
    try {
      const l = a(e, t, n);
      if (l != null && l.positionMap) {
        await Ig(t, l.positionMap, r, { dryRun: o });
        break;
      }
    } catch (l) {
      kg.warn("Indexing hook failed.", {
        sceneId: (e == null ? void 0 : e.id) ?? null,
        tileId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null,
        error: l
      });
    }
}
s(jT, "indexTileWithHooks");
function VT(e) {
  return e.reduce((t, n) => (t[n.key] = n.default, t), {});
}
s(VT, "buildDefaultState");
function WT({ conventions: e, primaryConvention: t, tileSummary: n }) {
  return Array.from(e.keys()).filter((i) => i !== t.tag).some((i) => {
    const r = n[i.toLowerCase()];
    return Array.isArray(r) ? r.length > 0 : !!r;
  });
}
s(WT, "hasOverlayTiles");
const GT = {
  SCHEMA_VERSION: Au,
  applyState: Nu,
  getState: LT,
  getVersion: kT,
  setVersion: wg,
  getCriteria(e) {
    var t;
    return Ae(e ?? ((t = game.scenes) == null ? void 0 : t.viewed));
  },
  setCriteria(e, t) {
    var n;
    return Fs(t ?? ((n = game.scenes) == null ? void 0 : n.viewed), e);
  },
  updateTiles: tg,
  updatePlaceables: Cg,
  indexScene: HT,
  findBestMatch: SS,
  findFileIndex: TS,
  resolveRules: zh,
  // Convention registration API
  registerTileConvention: Cr,
  unregisterTileConvention: ZS,
  getTileConventions: ig,
  // Hidden light provider API
  registerHiddenLightProvider: ng,
  unregisterHiddenLightProvider: XS,
  // Indexing hook API
  registerIndexingHook: eT,
  unregisterIndexingHook: tT
};
function zT(e, {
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
s(zT, "bindCriteriaSwitcherEvents");
function YT({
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
    stateSummary: Ag(t, n)
  };
}
s(YT, "buildCriteriaSwitcherContext");
function Ag(e, t) {
  return e.length ? `[${e.map((n) => (t == null ? void 0 : t[n.key]) ?? n.default).join(" | ")}]` : "-";
}
s(Ag, "formatCriteriaSwitcherStateSummary");
function KT(e, {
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
s(KT, "updateCriteriaSwitcherStatus");
const JT = P("criteria-engine.switcher");
var Wm, Ce, yt, je, Wn, _e, bt, nn, Ls, ee, Og, Mg, xg, cc, _g, uc, Ng, wr, Dg;
const Je = class Je extends $e(Fe) {
  constructor(n = {}) {
    var i;
    super(n);
    O(this, ee);
    O(this, Ce, null);
    O(this, yt, []);
    O(this, je, {});
    O(this, Wn, !1);
    O(this, _e, null);
    O(this, bt, null);
    O(this, nn, null);
    O(this, Ls, 120);
    this.setScene(n.scene ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null);
  }
  setScene(n) {
    var i;
    L(this, Ce, n ?? ((i = game.scenes) == null ? void 0 : i.viewed) ?? null), M(this, ee, Og).call(this);
  }
  get scene() {
    return p(this, Ce);
  }
  async _prepareContext() {
    return YT({
      scene: p(this, Ce),
      criteria: p(this, yt),
      state: p(this, je)
    });
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, ee, Mg).call(this), M(this, ee, xg).call(this);
  }
  async _onClose(n) {
    return p(this, _e) !== null && (clearTimeout(p(this, _e)), L(this, _e, null)), p(this, nn) !== null && (Hooks.off("eidolon-utilities.criteriaStateApplied", p(this, nn)), L(this, nn, null)), super._onClose(n);
  }
};
Ce = new WeakMap(), yt = new WeakMap(), je = new WeakMap(), Wn = new WeakMap(), _e = new WeakMap(), bt = new WeakMap(), nn = new WeakMap(), Ls = new WeakMap(), ee = new WeakSet(), Og = /* @__PURE__ */ s(function() {
  if (!p(this, Ce)) {
    L(this, yt, []), L(this, je, {});
    return;
  }
  L(this, yt, Ae(p(this, Ce)).sort((n, i) => n.order - i.order)), L(this, je, Mo(p(this, Ce), p(this, yt)));
}, "#hydrateFromScene"), Mg = /* @__PURE__ */ s(function() {
  zT(this.element, {
    onCriteriaChange: /* @__PURE__ */ s((n, i) => {
      L(this, je, {
        ...p(this, je),
        [n]: i
      }), M(this, ee, _g).call(this, { [n]: i });
    }, "onCriteriaChange"),
    onResetDefaults: /* @__PURE__ */ s(() => {
      M(this, ee, Ng).call(this);
    }, "onResetDefaults"),
    onClose: /* @__PURE__ */ s(() => {
      this.close();
    }, "onClose")
  });
}, "#bindEvents"), xg = /* @__PURE__ */ s(function() {
  p(this, nn) === null && L(this, nn, Hooks.on("eidolon-utilities.criteriaStateApplied", (n, i) => {
    !p(this, Ce) || (n == null ? void 0 : n.id) !== p(this, Ce).id || p(this, Wn) || (L(this, je, { ...i ?? {} }), this.render({ force: !0 }));
  }));
}, "#ensureSyncHook"), cc = /* @__PURE__ */ s(async function(n) {
  var i, r, o;
  if (p(this, Ce)) {
    M(this, ee, wr).call(this, "applying"), L(this, Wn, !0);
    try {
      const a = await Nu(n, p(this, Ce));
      a && L(this, je, a), M(this, ee, wr).call(this, "ready"), this.render({ force: !0 });
    } catch (a) {
      JT.error("Failed to apply criteria state.", a, {
        sceneId: ((i = p(this, Ce)) == null ? void 0 : i.id) ?? null
      }), (o = (r = ui.notifications) == null ? void 0 : r.error) == null || o.call(
        r,
        w(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      ), M(this, ee, wr).call(this, "error", (a == null ? void 0 : a.message) ?? "Unknown error");
    } finally {
      L(this, Wn, !1), p(this, bt) && M(this, ee, uc).call(this);
    }
  }
}, "#applyPartialState"), _g = /* @__PURE__ */ s(function(n) {
  L(this, bt, {
    ...p(this, bt) ?? {},
    ...n ?? {}
  }), p(this, _e) !== null && clearTimeout(p(this, _e)), M(this, ee, wr).call(this, "applying"), L(this, _e, setTimeout(() => {
    L(this, _e, null), M(this, ee, uc).call(this);
  }, p(this, Ls)));
}, "#queuePartialState"), uc = /* @__PURE__ */ s(async function() {
  if (p(this, Wn) || !p(this, bt)) return;
  const n = p(this, bt);
  L(this, bt, null), await M(this, ee, cc).call(this, n);
}, "#flushPendingState"), Ng = /* @__PURE__ */ s(async function() {
  if (!p(this, yt).length) return;
  const n = p(this, yt).reduce((i, r) => (i[r.key] = r.default, i), {});
  L(this, je, n), p(this, _e) !== null && (clearTimeout(p(this, _e)), L(this, _e, null)), L(this, bt, null), await M(this, ee, cc).call(this, n);
}, "#resetToDefaults"), wr = /* @__PURE__ */ s(function(n, i = "") {
  KT(this.element, {
    mode: n,
    detail: i,
    summary: M(this, ee, Dg).call(this)
  });
}, "#setStatus"), Dg = /* @__PURE__ */ s(function() {
  return Ag(p(this, yt), p(this, je));
}, "#formatStateSummary"), s(Je, "CriteriaSwitcherApplication"), V(Je, "APP_ID", `${X}-criteria-switcher`), V(Je, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Je, Je, "DEFAULT_OPTIONS"),
  {
    id: Je.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Wm = te(Je, Je, "DEFAULT_OPTIONS")) == null ? void 0 : Wm.classes) ?? [], "eidolon-criteria-switcher-window", "themed"])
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
)), V(Je, "PARTS", {
  content: {
    template: `modules/${X}/templates/criteria-switcher.html`
  }
});
let lc = Je;
const XT = gi(lc);
let si = null;
function QT(e) {
  var t;
  return e ?? ((t = game.scenes) == null ? void 0 : t.viewed) ?? null;
}
s(QT, "resolveScene$1");
function ZT(e) {
  var t;
  return !!(e != null && e.rendered && ((t = e == null ? void 0 : e.element) != null && t.isConnected));
}
s(ZT, "isRendered");
function Ws() {
  return ZT(si) ? si : (si = null, null);
}
s(Ws, "getCriteriaSwitcher");
function Pg(e) {
  var i, r, o, a, l;
  const t = QT(e);
  if (!t)
    return (r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "No active scene to open the criteria switcher."), null;
  if (!Rs(t))
    return (a = (o = ui.notifications) == null ? void 0 : o.warn) == null || a.call(o, "You do not have permission to manage scene criteria."), null;
  const n = Ws();
  return n ? (n.setScene(t), n.render({ force: !0 }), (l = n.bringToFront) == null || l.call(n), n) : (si = XT({ scene: t }), si.render({ force: !0 }), si);
}
s(Pg, "openCriteriaSwitcher");
function Fg() {
  const e = Ws();
  e && (e.close(), si = null);
}
s(Fg, "closeCriteriaSwitcher");
function dc(e) {
  return Ws() ? (Fg(), null) : Pg(e);
}
s(dc, "toggleCriteriaSwitcher");
function fc(e, t = null) {
  let n = 0, i = e;
  for (; i instanceof HTMLElement && i !== t; )
    n += 1, i = i.parentElement;
  return n;
}
s(fc, "elementDepth");
function eC(e) {
  return Array.isArray(e == null ? void 0 : e._tabs) ? new Set(e._tabs.map((t) => t == null ? void 0 : t._group).filter((t) => typeof t == "string" && t)) : /* @__PURE__ */ new Set();
}
s(eC, "getAppTabGroups");
function $g(e) {
  var t, n;
  return e instanceof HTMLElement ? e.dataset.group ?? ((n = (t = e.querySelector("[data-group]")) == null ? void 0 : t.dataset) == null ? void 0 : n.group) ?? null : null;
}
s($g, "getElementTabGroup");
function tC(e, t) {
  if (!(e instanceof HTMLElement)) return 0;
  const n = Array.from(e.querySelectorAll(".tab[data-tab]"));
  return t ? n.filter((i) => i instanceof HTMLElement && i.dataset.group === t).length : n.length;
}
s(tC, "countPanelsForGroup");
function nC(e, t = null) {
  if (!(e instanceof HTMLElement)) return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e.querySelectorAll(".tab[data-tab]")) {
    if (!(i instanceof HTMLElement) || t && i.dataset.group !== t) continue;
    const r = i.parentElement;
    r instanceof HTMLElement && n.set(r, (n.get(r) ?? 0) + 1);
  }
  return Array.from(n.entries()).map(([i, r]) => ({ element: i, tabCount: r }));
}
s(nC, "collectParentTabContainers");
function iC(e, t = null) {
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
  const r = eC(t), o = i.map((l) => {
    const c = $g(l), u = tC(e, c), d = fc(l, e), f = c && r.has(c) ? 100 : 0;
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
s(iC, "findTabNav");
function rC(e, t) {
  var a, l, c;
  if (!(e instanceof HTMLElement)) return null;
  const n = $g(t), i = [];
  if ((t == null ? void 0 : t.parentElement) instanceof HTMLElement) {
    const u = t.parentElement;
    i.push(u.querySelector(":scope > .sheet-body")), i.push(u.querySelector(":scope > .window-content"));
  }
  const r = nC(e, n).sort((u, d) => d.tabCount - u.tabCount || fc(u.element, e) - fc(d.element, e)).map((u) => u.element);
  return [
    (l = (a = t == null ? void 0 : t.parentElement) == null ? void 0 : a.querySelector) == null ? void 0 : l.call(a, ":scope > .sheet-body"),
    ...i,
    ...r,
    e.querySelector(".sheet-body"),
    (c = e.querySelector(".tab[data-tab]")) == null ? void 0 : c.parentElement,
    t == null ? void 0 : t.parentElement
  ].find((u) => u instanceof HTMLElement) ?? null;
}
s(rC, "findTabBody");
function oC(e, t) {
  var n, i, r, o, a, l, c;
  return ((n = e == null ? void 0 : e.dataset) == null ? void 0 : n.group) ?? ((o = (r = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, "[data-group]")) == null ? void 0 : r.dataset) == null ? void 0 : o.group) ?? ((c = (l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".tab[data-group]")) == null ? void 0 : l.dataset) == null ? void 0 : c.group) ?? null;
}
s(oC, "getTabGroup");
function aC(e, t, n) {
  if (!(e instanceof HTMLElement)) return;
  e.textContent = "";
  const i = document.createElement("i");
  i.className = n, i.setAttribute("inert", ""), e.append(i, " ");
  const r = document.createElement("span");
  r.textContent = t, e.append(r);
}
s(aC, "setTabButtonContent");
function sC(e, t, n) {
  const i = e.querySelector("[data-tab]"), r = (i == null ? void 0 : i.tagName) || "A", o = document.createElement(r);
  return i instanceof HTMLElement && (o.className = i.className), o.classList.remove("active"), r === "BUTTON" && (o.type = "button"), o.dataset.action = "tab", o.dataset.tab = n, t && (o.dataset.group = t), o.setAttribute("aria-selected", "false"), o.setAttribute("aria-pressed", "false"), o;
}
s(sC, "createTabButton");
function lC(e, t, n) {
  const i = document.createElement("div");
  i.classList.add("tab"), i.dataset.tab = n, t && (i.dataset.group = t), i.dataset.applicationPart = n, i.setAttribute("hidden", "true");
  const r = Mh(e);
  return e.insertBefore(i, r ?? null), i;
}
s(lC, "createTabPanel");
function mc(e, t, n, i, r) {
  var l;
  if (!(i instanceof HTMLElement) || !(r instanceof HTMLElement)) return;
  const o = (l = e == null ? void 0 : e.tabGroups) == null ? void 0 : l[t];
  if (typeof o == "string" ? o === n : i.classList.contains("active") || r.classList.contains("active")) {
    i.classList.add("active"), i.setAttribute("aria-selected", "true"), i.setAttribute("aria-pressed", "true"), r.classList.add("active"), r.removeAttribute("hidden"), r.removeAttribute("aria-hidden");
    return;
  }
  i.classList.remove("active"), i.setAttribute("aria-selected", "false"), i.setAttribute("aria-pressed", "false"), r.classList.remove("active"), r.setAttribute("hidden", "true");
}
s(mc, "syncTabVisibility");
function Du(e, t, n, i, r) {
  const o = iC(t, e), a = rC(t, o);
  if (!(o instanceof HTMLElement) || !(a instanceof HTMLElement)) return null;
  const l = oC(o, a);
  let c = o.querySelector(`[data-tab="${n}"]`);
  c instanceof HTMLElement || (c = sC(o, l, n), o.appendChild(c)), aC(c, i, r);
  let u = a.querySelector(`.tab[data-tab="${n}"]`);
  return u instanceof HTMLElement || (u = lC(a, l, n)), cC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), uC({ app: e, group: l, tabId: n, tabButton: c, tabPanel: u }), dC(e, o), u;
}
s(Du, "ensureTileConfigTab");
function cC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  const o = `data-eidolon-bound-${n}`;
  i.hasAttribute(o) || (i.addEventListener("click", () => {
    wu(e, n, t), requestAnimationFrame(() => {
      mc(e, t, n, i, r);
    });
  }), i.setAttribute(o, "true"));
}
s(cC, "bindTileConfigTabActivation");
function uC({ app: e, group: t, tabId: n, tabButton: i, tabPanel: r }) {
  mc(e, t, n, i, r), requestAnimationFrame(() => {
    mc(e, t, n, i, r);
  });
}
s(uC, "syncTileConfigTabVisibility");
function dC(e, t) {
  !(e != null && e.setPosition) || !(t instanceof HTMLElement) || requestAnimationFrame(() => {
    var o;
    if (t.scrollWidth <= t.clientWidth) return;
    const n = t.scrollWidth - t.clientWidth, i = e.element instanceof HTMLElement ? e.element : (o = e.element) == null ? void 0 : o[0];
    if (!i) return;
    const r = i.offsetWidth || 480;
    e.setPosition({ width: r + n + 16 });
  });
}
s(dC, "fitNavWidth");
function Rg(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(Rg, "getTileFiles$1");
function fC(e = []) {
  return {
    strategy: "select-one",
    defaultTarget: Cn(e, 0) ?? { indexHint: 0 },
    variants: [
      {
        criteria: {},
        target: Cn(e, 0) ?? { indexHint: 0 }
      }
    ]
  };
}
s(fC, "createDefaultTileCriteria");
function mC(e, t = {}) {
  var a, l;
  const { allowLegacy: n = !0 } = t, i = Rg(e), r = (a = e == null ? void 0 : e.getFlag) == null ? void 0 : a.call(e, X, ai);
  if (r) return di(r, { files: i });
  if (!n) return null;
  const o = (l = e == null ? void 0 : e.getFlag) == null ? void 0 : l.call(e, X, oi);
  return o ? di(o, { files: i }) : null;
}
s(mC, "getTileCriteria");
async function Hg(e, t, n = {}) {
  if (!(e != null && e.setFlag)) return null;
  const {
    strictValidation: i = !0
  } = n, r = Rg(e), o = di(t, { files: r });
  if (!o)
    return typeof e.unsetFlag == "function" ? (await e.unsetFlag(X, ai), await e.unsetFlag(X, oi)) : (await e.setFlag(X, ai, null), await e.setFlag(X, oi, null)), null;
  if (i) {
    const a = Xh(o, { files: r });
    if (a.errors.length > 0)
      throw new Error(
        `Tile criteria contains ${a.errors.length} conflicting rule pair(s). Resolve clashes before saving.`
      );
  }
  return await e.setFlag(X, ai, o), typeof e.unsetFlag == "function" && await e.unsetFlag(X, oi), o;
}
s(Hg, "setTileCriteria");
function hC(e) {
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
s(hC, "buildTree");
function gC(e, t) {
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
s(gC, "collapseFolderBranch");
function pC(e, t) {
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
s(pC, "getRuleSummariesForFile");
function yC(e) {
  return Object.fromEntries(
    Object.entries(e ?? {}).filter(([t, n]) => typeof t == "string" && t && typeof n == "string" && n.trim()).map(([t, n]) => [t, n.trim()])
  );
}
s(yC, "sanitizeRuleCriteria");
function Bg(e) {
  const t = Cn(e.files, e.defaultIndex);
  if (!t) return null;
  const n = [], i = [];
  for (const [o, a] of e.rulesByFile.entries()) {
    const l = Cn(e.files, o);
    if (l)
      for (const [c, u] of a.entries()) {
        const d = yC(u.criteria);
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
    normalized: di(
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
s(Bg, "buildTileCriteriaDraft");
function bC(e) {
  var t;
  return ((t = Bg(e)) == null ? void 0 : t.normalized) ?? null;
}
s(bC, "exportTileCriteria");
function qg(e) {
  const t = Bg(e);
  if (!(t != null && t.normalized))
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  const n = Xh(t.normalized, { files: e.files }), i = /* @__PURE__ */ s((l) => {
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
s(qg, "analyzeRuleConflicts");
const No = ["all", "unmapped", "mapped", "conflicts"];
function vC(e) {
  var t;
  return ((t = e == null ? void 0 : e.getFlag) == null ? void 0 : t.call(e, "monks-active-tiles", "files")) ?? [];
}
s(vC, "getTileFiles");
function EC(e, t) {
  var l;
  const n = (e == null ? void 0 : e.parent) ?? ((l = game.scenes) == null ? void 0 : l.viewed) ?? null, r = Ae(n).sort((c, u) => c.order - u.order).map((c) => ({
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
s(EC, "getCriteriaDefinitions");
function Pu(e) {
  var m, g;
  const t = vC(e), n = Ou(t), i = mC(e, { allowLegacy: !0 }) ?? fC(t), r = EC(e, i), o = new Map(r.map((y) => [y.key, y.label])), a = new Map(
    n.map((y) => [
      y.index,
      y.path || y.label
    ])
  ), l = Or(i.defaultTarget, t), c = ((m = n[0]) == null ? void 0 : m.index) ?? 0, u = l >= 0 ? l : c, d = new Map(n.map((y) => [y.index, []]));
  let f = 1;
  for (const y of i.variants ?? []) {
    const E = Or(y.target, t);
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
s(Pu, "buildEditorState");
function Gs(e, t) {
  return e.rulesByFile.has(t) || e.rulesByFile.set(t, []), e.rulesByFile.get(t);
}
s(Gs, "getRulesForFile");
const Ug = Symbol.for("eidolon.tileCriteriaUiState"), jg = P("criteria-engine.tile-editor");
function SC(e) {
  const t = e == null ? void 0 : e[Ug];
  return !t || typeof t != "object" ? {
    filterQuery: "",
    filterMode: "all",
    selectedFileIndex: null
  } : {
    filterQuery: typeof t.filterQuery == "string" ? t.filterQuery : "",
    filterMode: No.includes(t.filterMode) ? t.filterMode : "all",
    selectedFileIndex: Number.isInteger(t.selectedFileIndex) ? t.selectedFileIndex : null
  };
}
s(SC, "readUiState");
function TC(e, t) {
  if (!e || !t) return;
  typeof t.filterQuery == "string" && (e.filterQuery = t.filterQuery), No.includes(t.filterMode) && (e.filterMode = t.filterMode), Number.isInteger(t.selectedFileIndex) && e.fileEntries.some((i) => i.index === t.selectedFileIndex) && (e.selectedFileIndex = t.selectedFileIndex);
}
s(TC, "applyUiState");
function Vg(e, t) {
  !e || !t || (t.filterQuery = e.filterQuery, t.filterMode = e.filterMode, Number.isInteger(e.selectedFileIndex) && t.fileEntries.some((n) => n.index === e.selectedFileIndex) && (t.selectedFileIndex = e.selectedFileIndex));
}
s(Vg, "preserveUiState");
function CC(e) {
  const t = e == null ? void 0 : e.app, n = e == null ? void 0 : e.state;
  !t || !n || (t[Ug] = {
    filterQuery: typeof n.filterQuery == "string" ? n.filterQuery : "",
    filterMode: No.includes(n.filterMode) ? n.filterMode : "all",
    selectedFileIndex: Number.isInteger(n.selectedFileIndex) ? n.selectedFileIndex : null
  });
}
s(CC, "persistTileCriteriaUiState");
function wC({ tile: e, app: t = null, section: n }) {
  const i = Pu(e);
  return TC(i, SC(t)), {
    app: t,
    tile: e,
    section: n,
    state: i
  };
}
s(wC, "createTileCriteriaController");
function LC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.selectedFileIndex = t);
}
s(LC, "selectTileCriteriaFile");
function IC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return;
  n.fileEntries.some((r) => r.index === t) && (n.defaultIndex = t);
}
s(IC, "setTileCriteriaDefaultFile");
function kC(e, t) {
  const n = e == null ? void 0 : e.state;
  n && n.rulesByFile.has(t) && n.rulesByFile.set(t, []);
}
s(kC, "clearTileCriteriaFileRules");
function AC(e, t) {
  var o;
  const n = e == null ? void 0 : e.state;
  if (!((o = n == null ? void 0 : n.criteriaDefinitions) != null && o.length) || !n.fileEntries.some((a) => a.index === t)) return null;
  const r = {
    id: n.nextRuleId,
    criteria: {}
  };
  return n.nextRuleId += 1, Gs(n, t).push(r), r;
}
s(AC, "addTileCriteriaRule");
function OC(e, t, n, i, r) {
  const o = e == null ? void 0 : e.state;
  if (!o) return !1;
  const a = typeof i == "string" ? i.trim() : "";
  if (!a) return !1;
  const l = Gs(o, t).find((u) => u.id === n);
  if (!l) return !1;
  const c = typeof r == "string" ? r.trim() : "";
  return c ? l.criteria[a] = c : delete l.criteria[a], !0;
}
s(OC, "updateTileCriteriaRuleValue");
function MC(e, t, n) {
  const i = e == null ? void 0 : e.state;
  if (!i) return !1;
  const r = Gs(i, t), o = r.filter((a) => a.id !== n);
  return i.rulesByFile.set(t, o), o.length !== r.length;
}
s(MC, "removeTileCriteriaRule");
function xC(e, t) {
  const n = e == null ? void 0 : e.state;
  return !n || !No.includes(t) || n.filterMode === t ? !1 : (n.filterMode = t, !0);
}
s(xC, "setTileCriteriaFilterMode");
function _C(e, t) {
  const n = e == null ? void 0 : e.state;
  return n && n.filterMode !== "all" && (t == null ? void 0 : t[n.filterMode]) === 0 ? (n.filterMode = "all", !0) : !1;
}
s(_C, "ensureTileCriteriaFilterMode");
function NC(e, t) {
  const n = e == null ? void 0 : e.state;
  if (!n) return !1;
  const i = typeof t == "string" ? t : "";
  return n.filterQuery === i ? !1 : (n.filterQuery = i, !0);
}
s(NC, "setTileCriteriaFilterQuery");
async function DC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    const r = qg(t);
    if (r.errors.length)
      return t.status = {
        mode: "error",
        message: w(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${r.errors.length} conflict(s) before saving tile criteria rules.`
        )
      }, !1;
    const o = bC(t);
    if (!o)
      return t.status = {
        mode: "error",
        message: w("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      }, !1;
    await Hg(e.tile, o);
    const a = Pu(e.tile);
    return Vg(t, a), a.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    }, e.state = a, !0;
  } catch (r) {
    return jg.error("Failed to save tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to save tile criteria rules."
    }, !1;
  }
}
s(DC, "saveTileCriteriaController");
async function PC(e) {
  var n, i;
  const t = e == null ? void 0 : e.state;
  if (!t) return !1;
  try {
    await Hg(e.tile, null);
    const r = Pu(e.tile);
    return Vg(t, r), r.status = {
      mode: "ready",
      message: w("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    }, e.state = r, !0;
  } catch (r) {
    return jg.error("Failed to clear tile criteria.", r, {
      tileId: ((n = e == null ? void 0 : e.tile) == null ? void 0 : n.id) ?? ((i = e == null ? void 0 : e.tile) == null ? void 0 : i._id) ?? null
    }), t.status = {
      mode: "error",
      message: (r == null ? void 0 : r.message) ?? "Failed to clear tile criteria rules."
    }, !1;
  }
}
s(PC, "clearTileCriteriaController");
function FC(e, t = {}) {
  const n = typeof e == "string" ? e : "", {
    maxLength: i = 42,
    headLength: r = 20,
    tailLength: o = 16
  } = t;
  if (!n || n.length <= i) return n;
  const a = n.slice(0, r).trimEnd(), l = n.slice(-o).trimStart();
  return `${a}...${l}`;
}
s(FC, "middleEllipsis");
function $C(e) {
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
s($C, "createRegexFilter");
function hc(e, t) {
  return (e.rulesByFile.get(t) ?? []).length > 0;
}
s(hc, "hasRulesForFile");
function Wg(e, t) {
  var n, i;
  return ((n = e == null ? void 0 : e.errorFileIndexes) == null ? void 0 : n.includes(t)) || ((i = e == null ? void 0 : e.warningFileIndexes) == null ? void 0 : i.includes(t));
}
s(Wg, "hasConflictForFile");
function RC(e, t, n) {
  switch (e.filterMode) {
    case "unmapped":
      return !hc(e, t.index);
    case "mapped":
      return hc(e, t.index);
    case "conflicts":
      return Wg(n, t.index);
    case "all":
    default:
      return !0;
  }
}
s(RC, "matchesFilterMode");
function HC(e, t) {
  let n = 0, i = 0, r = 0;
  for (const o of e.fileEntries)
    hc(e, o.index) ? n += 1 : i += 1, Wg(t, o.index) && (r += 1);
  return {
    all: e.fileEntries.length,
    mapped: n,
    unmapped: i,
    conflicts: r
  };
}
s(HC, "getFilterModeCounts");
function BC(e) {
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
s(BC, "getFilterModeLabel");
function qC(e, t) {
  return No.map((n) => {
    const i = n === "all" || t[n] > 0, r = w(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );
    return {
      mode: n,
      label: BC(n),
      isActive: e.filterMode === n,
      isApplicable: i,
      tooltip: i ? "" : r
    };
  });
}
s(qC, "buildFilterModeViewModels");
function UC(e, t) {
  const n = $C(e.filterQuery);
  return {
    entries: e.fileEntries.filter((r) => {
      const o = e.relativePaths.get(r.index) || r.path || r.label;
      return RC(e, r, t) && n.matches(o);
    }),
    filterError: n.error
  };
}
s(UC, "buildFilteredFileEntries");
function jC(e, t, n, i) {
  var h, m;
  const r = pC(e, t.index), o = (h = i == null ? void 0 : i.errorFileIndexes) == null ? void 0 : h.includes(t.index), a = (m = i == null ? void 0 : i.warningFileIndexes) == null ? void 0 : m.includes(t.index), l = e.relativePaths.get(t.index) || t.path || n, c = [l];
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
    title: FC(n || t.label),
    indexBadge: `#${t.index + 1}`,
    indicatorKind: u ? "default" : r.length ? "mapped" : "unmapped",
    conflictMode: o ? "error" : a ? "warning" : "",
    badges: f
  };
}
s(jC, "buildFileRowViewModel");
function VC(e) {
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
s(VC, "buildConflictSummaryViewModel");
function WC(e) {
  var t, n;
  return ((t = e == null ? void 0 : e.status) == null ? void 0 : t.mode) !== "error" && ((n = e == null ? void 0 : e.status) == null ? void 0 : n.mode) !== "warning" ? null : {
    mode: e.status.mode,
    message: e.status.message
  };
}
s(WC, "buildStatusViewModel");
const gc = "__eidolon_any__", ra = /* @__PURE__ */ new WeakMap(), GC = P("criteria-engine.rule-editor");
function zC(e, t) {
  const n = document.createElement("select");
  n.dataset.criteriaKey = e.key;
  const i = document.createElement("option");
  i.value = gc, i.textContent = "*", n.appendChild(i);
  const r = new Set(e.values ?? []);
  t && !r.has(t) && r.add(t);
  for (const o of r) {
    const a = document.createElement("option");
    a.value = o, a.textContent = o, n.appendChild(a);
  }
  return n.value = t ?? gc, n;
}
s(zC, "createCriterionSelect");
function YC(e, t, n, i, r) {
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
    const h = zC(u, (c = e.criteria) == null ? void 0 : c[u.key]);
    h.addEventListener("change", () => {
      const m = h.value === gc ? null : h.value;
      OC(i, n, e.id, u.key, m), r();
    }), d.appendChild(h), a.appendChild(d);
  }
  o.appendChild(a);
  const l = document.createElement("button");
  return l.type = "button", l.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove"), l.textContent = w("EIDOLON.TileCriteria.RemoveRule", "Remove"), l.addEventListener("click", () => {
    MC(i, n, e.id), r();
  }), o.appendChild(l), o;
}
s(YC, "renderRuleEditor");
function Gg(e) {
  return (e == null ? void 0 : e.app) ?? (e == null ? void 0 : e.tile) ?? null;
}
s(Gg, "getDialogOwner");
function KC(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(KC, "findDialogRoot$1");
function JC(e, t, { renderEditor: n, onRefresh: i }) {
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
    IC(e, o.index), a();
  })), f.appendChild(h);
  const m = document.createElement("button");
  m.type = "button", m.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary"), m.textContent = w("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules"), m.addEventListener("click", () => {
    kC(e, o.index), a();
  }), f.appendChild(m), l.appendChild(f);
  const g = document.createElement("div");
  g.classList.add("eidolon-tile-criteria__rule-editors");
  const y = Gs(r, o.index);
  if (y.length)
    for (const b of y)
      g.appendChild(YC(b, r, o.index, e, a));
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
    AC(e, o.index), a();
  }), l.appendChild(E), l;
}
s(JC, "buildRuleEditorContent");
function XC(e, t, { renderEditor: n } = {}) {
  var h, m, g, y;
  const i = Gg(e);
  if (!i) return;
  const r = ra.get(i);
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
  ra.set(i, o);
  const a = /* @__PURE__ */ s(() => {
    ra.delete(i);
  }, "closeDialog"), l = /* @__PURE__ */ s(() => {
    o.host instanceof HTMLElement && o.host.replaceChildren(
      JC(o.controller, o.fileIndex, {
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
        const b = KC(E), S = (v = b == null ? void 0 : b.querySelector) == null ? void 0 : v.call(b, ".eidolon-tile-criteria-editor-host");
        S instanceof HTMLElement && (o.host = S, l());
      }, "render"),
      close: a,
      rejectClose: !1
    }).catch((E) => {
      GC.warn("Rule editor dialog failed.", { error: E }), a();
    });
    return;
  }
  a();
}
s(XC, "openTileCriteriaRuleEditorDialog");
function bf(e) {
  var i;
  const t = Gg(e);
  if (!t) return;
  const n = ra.get(t);
  (i = n == null ? void 0 : n.refresh) == null || i.call(n);
}
s(bf, "refreshOpenTileCriteriaRuleEditor");
function zg(e, t, n, i, r, o) {
  const a = [...e.folders.keys()].sort((c, u) => c.localeCompare(u));
  for (const c of a) {
    const u = gC(c, e.folders.get(c));
    r.appendChild(QC(u, t, n, i, o));
  }
  const l = [...e.files].sort((c, u) => c.name.localeCompare(u.name));
  l.length && r.appendChild(ZC(l, t, n, i, o));
}
s(zg, "renderTileCriteriaTreeNode");
function QC(e, t, n, i, r) {
  const o = document.createElement("li");
  o.classList.add("eidolon-tile-criteria__tree-branch");
  const a = document.createElement("div");
  a.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-folder-open"), a.appendChild(l);
  const c = document.createElement("span");
  c.classList.add("eidolon-tile-criteria__tree-folder-label"), c.textContent = e.label, c.title = e.label, a.appendChild(c), o.appendChild(a);
  const u = document.createElement("ul");
  return u.classList.add("eidolon-tile-criteria__tree"), u.dataset.folder = e.label, zg(e.node, t, n, i, u, r), u.childElementCount > 0 && o.appendChild(u), o;
}
s(QC, "renderFolderNode");
function ZC(e, t, n, i, r) {
  const o = document.createElement("li"), a = document.createElement("ul");
  a.classList.add("document-list", "eidolon-tile-criteria__document-list");
  for (const l of e)
    a.appendChild(ew(l, t, n, i, r));
  return o.appendChild(a), o;
}
s(ZC, "renderFileList");
function ew(e, t, n, i, r) {
  const o = e.entry, a = jC(t, o, e.name, i), l = document.createElement("li");
  l.classList.add("document", "update", "eidolon-tile-criteria__tree-file");
  const c = document.createElement("button");
  return c.type = "button", c.classList.add("eidolon-tile-criteria__file-row"), a.conflictMode === "error" ? c.classList.add("has-conflict") : a.conflictMode === "warning" && c.classList.add("has-warning"), c.title = a.tooltip, a.isSelected && c.classList.add("is-selected"), c.addEventListener("click", () => {
    LC(n, o.index), r(), XC(n, o.index, { renderEditor: r });
  }), tw(c, a), l.appendChild(c), l;
}
s(ew, "renderFileItem");
function tw(e, t) {
  const n = document.createElement("span");
  n.classList.add("eidolon-tile-criteria__indicator"), n.dataset.kind = t.indicatorKind, e.appendChild(n);
  const i = document.createElement("span");
  i.classList.add("eidolon-tile-criteria__file-content");
  const r = document.createElement("span");
  r.classList.add("eidolon-tile-criteria__file-heading");
  const o = document.createElement("span");
  o.classList.add("eidolon-tile-criteria__file-title"), o.textContent = t.title, o.title = t.fullLabel, r.appendChild(o);
  const a = vf(t.indexBadge, "meta");
  a.classList.add("eidolon-tile-criteria__index-badge"), r.appendChild(a), i.appendChild(r);
  const l = document.createElement("span");
  l.classList.add("eidolon-tile-criteria__badges");
  for (const c of t.badges)
    l.appendChild(vf(c.text, c.kind));
  if (i.appendChild(l), e.appendChild(i), t.conflictMode) {
    const c = document.createElement("span");
    c.classList.add("eidolon-tile-criteria__row-warning"), c.dataset.mode = t.conflictMode, c.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>', e.appendChild(c);
  }
}
s(tw, "appendFileRowContent");
function vf(e, t = "neutral") {
  const n = document.createElement("span");
  return n.classList.add("eidolon-tile-criteria__badge"), n.dataset.kind = t, n.textContent = e, n;
}
s(vf, "createTileCriteriaBadge");
function nw(e, t, n, { actionHandlers: i = {}, renderEditor: r } = {}) {
  const o = document.createElement("section");
  o.classList.add("eidolon-tile-criteria__tree-panel");
  const a = HC(e, n);
  _C(t, a);
  const l = qC(e, a), c = UC(e, n), u = document.createElement("div");
  u.classList.add("eidolon-tile-criteria__toolbar");
  const d = document.createElement("div");
  d.classList.add("eidolon-tile-criteria__mode-bar");
  for (const v of l) {
    const T = document.createElement("button");
    T.type = "button", T.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button"), T.dataset.mode = v.mode, T.textContent = v.label, T.disabled = !v.isApplicable, v.isApplicable || (T.dataset.tooltip = v.tooltip, T.title = v.tooltip), v.isActive ? (T.classList.add("is-active"), T.setAttribute("aria-pressed", "true")) : T.setAttribute("aria-pressed", "false"), T.addEventListener("click", () => {
      xC(t, v.mode) && (r == null || r());
    }), d.appendChild(T);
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
    const T = h.selectionStart ?? h.value.length, k = h.selectionEnd ?? T;
    NC(t, h.value), r == null || r(), requestAnimationFrame(() => {
      const C = t.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (C instanceof HTMLInputElement) {
        C.focus();
        try {
          C.setSelectionRange(T, k);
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
  const S = document.createElement("div");
  if (S.classList.add("eidolon-tile-criteria__library-tree"), e.fileEntries.length)
    if (c.entries.length) {
      const v = document.createElement("ul");
      v.classList.add("eidolon-tile-criteria__tree"), zg(hC(c.entries), e, t, n, v, r), S.appendChild(v);
    } else {
      const v = document.createElement("p");
      v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoMatches", "No variants match this filter."), S.appendChild(v);
    }
  else {
    const v = document.createElement("p");
    v.classList.add("notes"), v.textContent = w("EIDOLON.TileCriteria.NoVariants", "No MATT variants found"), S.appendChild(v);
  }
  return o.appendChild(S), o;
}
s(nw, "renderTileCriteriaTreePanel");
function oa(e) {
  const { section: t, state: n } = e, i = qg(n);
  CC(e), t.replaceChildren();
  const r = /* @__PURE__ */ s(async () => {
    const c = await DC(e);
    oa(e), c && bf(e);
  }, "handleSave"), o = /* @__PURE__ */ s(async () => {
    const c = await PC(e);
    oa(e), c && bf(e);
  }, "handleClear");
  t.appendChild(
    nw(n, e, i, {
      actionHandlers: {
        onSave: r,
        onClear: o
      },
      renderEditor: /* @__PURE__ */ s(() => oa(e), "renderEditor")
    })
  );
  const a = VC(i);
  if (a) {
    const c = document.createElement("section");
    c.classList.add("eidolon-tile-criteria__conflicts");
    const u = document.createElement("p");
    u.classList.add("eidolon-tile-criteria__conflict-summary", "notes"), u.dataset.mode = a.mode, u.textContent = a.text, c.appendChild(u);
    const d = document.createElement("p");
    d.classList.add("eidolon-tile-criteria__conflict-hint", "notes"), d.textContent = a.hint, c.appendChild(d), t.appendChild(c);
  }
  const l = WC(n);
  if (l) {
    const c = document.createElement("p");
    c.classList.add("eidolon-tile-criteria__status", "notes"), c.dataset.mode = l.mode, c.textContent = l.message, t.appendChild(c);
  }
}
s(oa, "renderTileCriteriaEditor");
function iw(e, t = null) {
  const n = document.createElement("section");
  n.classList.add("eidolon-tile-criteria");
  const i = wC({
    app: t,
    tile: e,
    section: n
  });
  return oa(i), i;
}
s(iw, "createTileCriteriaEditor");
const Ta = "eidolon-tile-criteria", rw = "fa-solid fa-sliders", ow = "monks-active-tiles", aw = P("criteria-engine.tile-config-controls");
function sw(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Tile" ? null : t;
}
s(sw, "getTileDocument");
function lw(e, t) {
  return Du(
    e,
    t,
    Ta,
    w("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    rw
  );
}
s(lw, "ensureTileCriteriaTab");
function cw(e, t) {
  var i;
  return [
    he(e == null ? void 0 : e.element),
    ((i = e == null ? void 0 : e.element) == null ? void 0 : i[0]) instanceof HTMLElement ? e.element[0] : null,
    (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : null,
    he(t)
  ].find((r) => r instanceof HTMLElement) ?? null;
}
s(cw, "resolveTileConfigRoot");
function uw() {
  var e;
  return ((e = game.modules.get(ow)) == null ? void 0 : e.active) === !0;
}
s(uw, "isMattActive");
function dw(e) {
  e.querySelectorAll(".eidolon-tile-criteria").forEach((t) => t.remove()), e.querySelectorAll(`[data-tab='${Ta}']`).forEach((t) => t.remove());
}
s(dw, "removeInjectedTileCriteria");
function fw() {
  Hooks.on("renderTileConfig", (e, t) => {
    var a, l, c;
    const n = cw(e, t);
    if (!n) return;
    const i = sw(e);
    if (!i || (dw(n), !uw()))
      return;
    if (!Oo()) {
      (a = n.querySelector(`.item[data-tab='${Ta}']`)) == null || a.remove(), (l = n.querySelector(`.tab[data-tab='${Ta}']`)) == null || l.remove();
      return;
    }
    const r = iw(i, e), o = lw(e, n);
    if (o instanceof HTMLElement) {
      o.replaceChildren(r.section), (c = e.setPosition) == null || c.call(e, { height: "auto" });
      return;
    }
    aw.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: i.id ?? null
    });
  });
}
s(fw, "registerTileCriteriaConfigControls");
const mw = ["Checkbox", "Tile", "Settings", "Toggleable Lights"], hw = [
  "Checkbox",
  "Tile",
  "Settings",
  "Toggleable Lights",
  "Checked",
  "Unchecked",
  "Individual"
];
function gw() {
  if (!globalThis.Tagger) return [];
  const e = Tagger.getByTag(mw) ?? [], t = [];
  for (const n of e) {
    if (n.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const i = (Tagger.getTags(n) ?? []).filter((a) => !hw.includes(a)), r = (Tagger.getByTag("Disable Automation") ?? []).concat(Tagger.getByTag("Settings") ?? []), o = Tagger.getByTag(i, { ignore: r }) ?? [];
    for (const a of o)
      a != null && a._id && t.push(a._id);
  }
  return t;
}
s(gw, "buildLightControlsMap");
function pw() {
  ng(gw);
}
s(pw, "registerCheckboxLightProvider");
const Yg = P("criteria"), yw = ge("criteria-engine", { logger: Yg });
function bw(e) {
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
s(bw, "toList");
function vw(e, t) {
  const n = e == null ? void 0 : e.tools;
  return Array.isArray(n) ? n.some((i) => (i == null ? void 0 : i.name) === t) : n instanceof Map ? n.has(t) : n && typeof n == "object" ? t in n ? !0 : Object.values(n).some((i) => (i == null ? void 0 : i.name) === t) : !1;
}
s(vw, "hasTool");
function Ew(e, t) {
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
s(Ew, "addTool");
function Sw() {
  Hooks.on("getSceneControlButtons", (e) => {
    var i;
    const t = bw(e);
    if (!t.length) return;
    const n = t.find((r) => (r == null ? void 0 : r.name) === "tiles") ?? t.find((r) => (r == null ? void 0 : r.name) === "tokens" || (r == null ? void 0 : r.name) === "token") ?? t[0];
    n && (vw(n, "eidolonCriteriaSwitcher") || Ew(n, {
      name: "eidolonCriteriaSwitcher",
      title: "Criteria Switcher",
      icon: "fa-solid fa-sliders",
      button: !0,
      toggle: !1,
      visible: Rs(((i = game.scenes) == null ? void 0 : i.viewed) ?? null),
      onClick: /* @__PURE__ */ s(() => dc(), "onClick")
    }));
  });
}
s(Sw, "registerSceneControlButton");
function vr(e, t) {
  if (!e || typeof e != "object") return !1;
  const n = String(t).split(".");
  let i = e;
  for (const r of n) {
    if (!i || typeof i != "object" || !Object.prototype.hasOwnProperty.call(i, r)) return !1;
    i = i[r];
  }
  return !0;
}
s(vr, "hasOwnPath");
function Tw() {
  const e = /* @__PURE__ */ s((i, r = null) => {
    i && KS(i, r);
  }, "invalidateTileScene"), t = /* @__PURE__ */ s((i, r = null) => {
    i && CT(i, r);
  }, "invalidatePlaceableScene");
  Hooks.on("createTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("deleteTile", (i) => {
    e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  }), Hooks.on("updateTile", (i, r) => {
    (vr(r, `flags.${X}.tileCriteria`) || vr(r, `flags.${X}.fileIndex`)) && e((i == null ? void 0 : i.parent) ?? null, i ?? null);
  });
  const n = /* @__PURE__ */ s((i) => {
    Hooks.on(`create${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`delete${i}`, (r) => {
      t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    }), Hooks.on(`update${i}`, (r, o) => {
      const a = vr(o, `flags.${X}.presets`), l = i === "AmbientLight" && vr(o, `flags.${X}.lightCriteria`), c = i === "Wall" && vr(o, `flags.${X}.wallCriteria`);
      !a && !l && !c || t((r == null ? void 0 : r.parent) ?? null, r ?? null);
    });
  }, "registerPlaceableHooks");
  n("AmbientLight"), n("Wall"), n("AmbientSound"), Hooks.on("canvasReady", (i) => {
    const r = (i == null ? void 0 : i.scene) ?? null;
    r && (e(r), t(r));
  });
}
s(Tw, "registerCriteriaCacheInvalidationHooks");
function Cw() {
  return yw.run(() => {
    MT(), pw(), Sw(), fw(), Tw(), Hooks.once("init", () => {
      var e, t;
      (t = (e = game.keybindings) == null ? void 0 : e.register) == null || t.call(e, X, "toggleCriteriaSwitcher", {
        name: "Toggle Criteria Switcher",
        hint: "Open or close the criteria switcher window for live scene state updates.",
        editable: [{ key: "KeyM", modifiers: ["Alt"] }],
        onDown: /* @__PURE__ */ s(() => {
          var n, i, r;
          return Rs(((n = game.scenes) == null ? void 0 : n.viewed) ?? null) ? (dc(), !0) : ((r = (i = ui.notifications) == null ? void 0 : i.warn) == null || r.call(i, "You do not have permission to manage scene criteria."), !0);
        }, "onDown"),
        restricted: !0,
        precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL
      });
    }), Hooks.on("canvasReady", (e) => {
      var n;
      const t = Ws();
      t && (t.setScene((e == null ? void 0 : e.scene) ?? ((n = game.scenes) == null ? void 0 : n.viewed) ?? null), t.render({ force: !0 }));
    }), Hooks.once("ready", () => {
      var t, n;
      const e = (n = (t = game.modules) == null ? void 0 : t.get) == null ? void 0 : n.call(t, X);
      e && (e.api || (e.api = {}), e.api.criteria = {
        ...GT,
        openCriteriaSwitcher: Pg,
        closeCriteriaSwitcher: Fg,
        toggleCriteriaSwitcher: dc
      }, Yg.info("Criteria engine API registered."));
    });
  });
}
s(Cw, "registerCriteriaEngineHooks");
Cw();
function Kg(e, t) {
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
s(Kg, "getPersistedEmbeddedDocument");
const Do = "__eidolon_default__";
function Jg(e, { unnamedCategoryLabel: t = "Unnamed Category" } = {}) {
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
s(Jg, "buildCriteriaCategoryNameLookup");
function Xg(e, t, n = [], {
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
s(Xg, "formatCriteriaMappingOptionLabel");
function ww(e, t, n) {
  const i = Array.isArray(e) ? e : [], r = Object.entries(t ?? {}).filter(([, o]) => !!o);
  return r.length ? i.filter((o) => {
    if (!o || typeof o != "object") return !1;
    if (n && Qg(o, n)) return !0;
    const a = o.categories ?? {};
    for (const [l, c] of r)
      if ((a == null ? void 0 : a[l]) !== c) return !1;
    return !0;
  }) : i.slice();
}
s(ww, "filterCriteriaMappingsByCriteria");
function Qg(e, t) {
  const n = e == null ? void 0 : e.categories;
  if (!n || typeof n != "object") return !1;
  for (const i of Object.keys(n))
    if (!t.has(i)) return !0;
  return !1;
}
s(Qg, "isCriteriaMappingStaleForScene");
function Ca(e, t) {
  if (!e || typeof e != "object" || !Array.isArray(e.mappings)) return null;
  const n = pi(t);
  if (!n) return null;
  const i = e.mappings.find((r) => (r == null ? void 0 : r.key) === n);
  return (i == null ? void 0 : i.id) ?? null;
}
s(Ca, "findCriteriaMappingIdByCategories");
function vn(e, t) {
  return !t || !e || typeof e != "object" || !Array.isArray(e.mappings) ? null : e.mappings.find((n) => (n == null ? void 0 : n.id) === t) ?? null;
}
s(vn, "getCriteriaMappingById");
function pc(e, { baseSelectValue: t = Do } = {}) {
  if (!e || typeof e != "object") return "";
  const n = e.current;
  if (n != null && n.mappingId) {
    if (n.mappingId === t)
      return e != null && e.base ? t : "";
    if (Array.isArray(e.mappings) && e.mappings.some((i) => i.id === n.mappingId))
      return n.mappingId;
  }
  if (n != null && n.categories) {
    const i = Ca(e, n.categories);
    if (i) return i;
  }
  return "";
}
s(pc, "resolveInitialCriteriaMappingSelection");
function Lw(e, t, {
  baseSelectValue: n = Do,
  allowBaseUpdateWithoutBase: i = !1
} = {}) {
  const r = typeof t == "string" ? t : "", o = !!(e != null && e.base), a = r && r !== n ? !!vn(e, r) : !1, l = !r || (r === n ? !o : !a);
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
s(Lw, "buildCriteriaMappingSwitcherState");
const Iw = P("criteria-engine.mapping-selection");
async function Zg({
  document: e,
  state: t,
  selectedMappingId: n,
  storeCurrentSelection: i,
  baseSelectValue: r = Do,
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
    const a = vn(t, n);
    return a ? await i(e, {
      mappingId: a.id,
      categories: a.categories,
      updatedAt: Date.now()
    }) : null;
  } catch (a) {
    return Iw.warn("Failed to persist mapping selection.", { warningMessage: o, error: a }), null;
  }
}
s(Zg, "persistCriteriaMappingSelection");
const hr = "__eidolon_default__";
function kw({
  lightDocument: e,
  initialState: t,
  baseSelectValue: n = hr
}) {
  let i = t, r = pc(i, { baseSelectValue: n }), o = null;
  const a = /* @__PURE__ */ s(() => ({
    state: i,
    selectedMappingId: r,
    editingMappingId: o
  }), "snapshot"), l = /* @__PURE__ */ s((v) => (r = v ?? "", a()), "selectMapping"), c = /* @__PURE__ */ s(() => (o = null, a()), "beginCreate"), u = /* @__PURE__ */ s((v = r) => {
    if (!v || v === n) return null;
    const T = vn(i, v);
    return T ? (o = T.id, r = T.id, T) : null;
  }, "beginEdit"), d = /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"), f = /* @__PURE__ */ s(async (v) => (i = await df(e, v), r = n, o = null, a()), "setBase"), h = /* @__PURE__ */ s((v) => {
    if (!o) return null;
    const T = Ca(i, v);
    return T && T !== o ? T : null;
  }, "findConflictForCategories"), m = /* @__PURE__ */ s(async ({ categories: v, config: T, replaceExisting: k = !1 }) => (i = o ? await uT(e, o, v, T, {
    replaceExisting: k
  }) : await ff(e, v, T, {}), r = Ca(i, v) ?? o ?? "", o = null, a()), "saveMapping"), g = /* @__PURE__ */ s(() => vn(i, r), "getSelectedMapping");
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
      const v = await Zg({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: fT,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist mapping selection"
      });
      return v && (i = v), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (v) => {
      if (r === n)
        i = await df(e, v);
      else if (r) {
        const T = g();
        if (!T) return a();
        i = await ff(e, T.categories, v, {
          label: T.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await dT(e, r), r = "", o = null), a()), "removeSelected")
  };
}
s(kw, "createAmbientLightCriteriaPanelController");
function wa(e, t) {
  var c, u, d;
  const n = t ?? Mw(e);
  if (!n)
    throw new Error("Ambient light document unavailable.");
  const i = fi(((c = n.toObject) == null ? void 0 : c.call(n)) ?? {});
  if (!i)
    throw new Error("Unable to duplicate ambient light data.");
  const r = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : (e == null ? void 0 : e.element) instanceof HTMLFormElement ? e.element : null, o = r ? Lh(r) : {}, a = foundry.utils.mergeObject(i, o, {
    inplace: !1,
    performDeletions: !0
  });
  r && (Aw(r, a), Ow(r, a));
  const l = fi(a);
  return N("LightCriteria | Captured form config", {
    lightId: (n == null ? void 0 : n.id) ?? null,
    hasColor: !!((u = l == null ? void 0 : l.config) != null && u.color),
    color: ((d = l == null ? void 0 : l.config) == null ? void 0 : d.color) ?? null
  }), l;
}
s(wa, "captureAmbientLightFormConfig");
async function Ef(e, t) {
  if (!(e != null && e.update) || !t || typeof t != "object") return;
  const n = {};
  "hidden" in t && e.hidden !== t.hidden && (n.hidden = t.hidden), Object.keys(n).length > 0 && (N("LightCriteria | Applying formless properties directly", n), await e.update(n));
}
s(Ef, "applyFormlessProperties");
function Aw(e, t) {
  e.querySelectorAll("color-picker[name]").forEach((n) => {
    var c, u;
    const i = n.getAttribute("name");
    if (!i) return;
    const r = typeof n.value == "string" ? n.value : "", o = ((c = n.ui) == null ? void 0 : c.input) ?? ((u = n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]')), a = (o == null ? void 0 : o.value) ?? "", l = r || a;
    typeof l != "string" || !l || (foundry.utils.setProperty(t, i, l), N("LightCriteria | Captured color-picker value", {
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
    foundry.utils.setProperty(t, i, f), N("LightCriteria | Captured range-picker value", {
      path: i,
      elementValue: r,
      numberValue: c,
      rangeValue: l,
      chosenValue: f
    });
  });
}
s(Aw, "captureCustomPickerValues");
function Ow(e, t) {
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
s(Ow, "capturePlainControlValues");
function Mw(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(Mw, "getAmbientLightDocument$1");
const xw = P("light-criteria.form-fields");
function La(e, t, n) {
  if (!n || typeof n != "object") return;
  const i = foundry.utils.flattenObject(n, { safe: !0 });
  for (const [r, o] of Object.entries(i)) {
    const a = t.querySelectorAll(`[name="${r}"]`);
    if (a.length) {
      N("LightCriteria | Applying field", {
        path: r,
        value: o,
        elementCount: a.length
      });
      for (const l of a)
        l instanceof HTMLElement && l.tagName === "COLOR-PICKER" ? Nw(l, o) : l instanceof HTMLElement && l.tagName === "RANGE-PICKER" ? Dw(l, o) : l instanceof HTMLInputElement ? _w(l, o) : l instanceof HTMLSelectElement ? Pw(l, o) : l instanceof HTMLTextAreaElement && Fw(l, o);
    }
  }
  requestAnimationFrame(() => {
    var r;
    return (r = e._previewChanges) == null ? void 0 : r.call(e);
  });
}
s(La, "applyConfigToForm");
function Sf(e, t = {}) {
  var a, l, c, u;
  if (!(e instanceof HTMLFormElement)) return;
  const n = e.querySelector('color-picker[name="config.color"]'), i = (n == null ? void 0 : n.value) ?? null, r = ((a = n == null ? void 0 : n.ui) == null ? void 0 : a.text) ?? ((l = n == null ? void 0 : n.querySelector) == null ? void 0 : l.call(n, 'input[type="text"]')), o = ((c = n == null ? void 0 : n.ui) == null ? void 0 : c.input) ?? ((u = n == null ? void 0 : n.querySelector) == null ? void 0 : u.call(n, 'input[type="color"]'));
  N("LightCriteria | Color state after apply", {
    ...t,
    pickerValue: i,
    textValue: (r == null ? void 0 : r.value) ?? null,
    swatchValue: (o == null ? void 0 : o.value) ?? null
  });
}
s(Sf, "logAppliedColorState");
function _w(e, t) {
  const n = e.type;
  if (n === "checkbox") {
    const o = !!t;
    e.checked !== o && (e.checked = o, dt(e));
    return;
  }
  if (n === "radio") {
    const o = t == null ? "" : String(t), a = e.value === o;
    e.checked !== a && (e.checked = a, a && dt(e));
    return;
  }
  const i = t == null ? "" : String(t);
  let r = !1;
  e.value !== i && (e.value = i, r = !0), r && dt(e);
}
s(_w, "applyValueToInput");
function Nw(e, t) {
  var a, l, c, u, d, f;
  const n = t == null ? "" : String(t);
  let i = !1;
  e.value !== n && (e.value = n, e.setAttribute("value", n), (a = e.ui) != null && a.setValue && e.ui.setValue(n), i = !0);
  const r = ((l = e.ui) == null ? void 0 : l.input) ?? ((c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="color"]'));
  r instanceof HTMLInputElement && r.value !== n && (r.value = n, dt(r));
  const o = ((u = e.ui) == null ? void 0 : u.text) ?? ((d = e.querySelector) == null ? void 0 : d.call(e, 'input[type="text"]'));
  o instanceof HTMLInputElement && o.value !== n && (o.value = n, dt(o)), (f = e.ui) != null && f.commit ? e.ui.commit() : (e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }))), N("LightCriteria | Color picker applied", {
    value: n,
    pickerValue: e.value ?? null,
    swatchValue: (r == null ? void 0 : r.value) ?? null,
    textValue: (o == null ? void 0 : o.value) ?? null
  }), i && dt(e);
}
s(Nw, "applyValueToColorPicker");
function Dw(e, t) {
  var c, u;
  const n = t == null ? "" : String(t), i = Number(n), r = Number.isFinite(i) ? i : n;
  let o = !1;
  e.value !== void 0 && e.value !== r && (e.value = r, o = !0), e.getAttribute("value") !== n && (e.setAttribute("value", n), o = !0);
  const a = (c = e.querySelector) == null ? void 0 : c.call(e, 'input[type="range"]');
  a instanceof HTMLInputElement && a.value !== n && (a.value = n, dt(a));
  const l = (u = e.querySelector) == null ? void 0 : u.call(e, 'input[type="number"]');
  if (l instanceof HTMLInputElement && l.value !== n && (l.value = n, dt(l)), typeof e.commit == "function")
    try {
      e.commit();
    } catch (d) {
      xw.error("Range picker commit failed.", d);
    }
  N("LightCriteria | Range picker applied", {
    value: n,
    resolvedValue: r,
    rangeValue: (a == null ? void 0 : a.value) ?? null,
    numberValue: (l == null ? void 0 : l.value) ?? null
  }), o && dt(e);
}
s(Dw, "applyValueToRangePicker");
function Pw(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, dt(e));
}
s(Pw, "applyValueToSelect");
function Fw(e, t) {
  const n = t == null ? "" : String(t);
  e.value !== n && (e.value = n, dt(e));
}
s(Fw, "applyValueToTextarea");
function dt(e) {
  e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(dt, "triggerInputChange");
function $w(e, {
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
s($w, "createCriteriaCategorySelectionList");
function ep(e) {
  const t = {};
  return e.querySelectorAll("select[data-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.categoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), Object.keys(t).length > 0 ? t : null;
}
s(ep, "readCriteriaCategorySelections");
function Fu(e) {
  e.querySelectorAll("select[data-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(Fu, "resetCriteriaCategorySelections");
function tp(e, t) {
  const n = t && typeof t == "object" ? t : {};
  e.querySelectorAll("select[data-category-id]").forEach((i) => {
    const r = i.dataset.categoryId;
    if (!r) return;
    const o = n[r];
    i.value = typeof o == "string" ? o : "";
  });
}
s(tp, "setCriteriaCategorySelections");
const Tf = P("common.manager-dialog");
function np({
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
  const h = qw(e, t);
  if (!(h instanceof HTMLElement)) return;
  const m = h.querySelector(".window-header");
  if (!(m instanceof HTMLElement)) return;
  let g = m.querySelector(`[data-eidolon-action="${r}"]`);
  if (!(g instanceof HTMLElement)) {
    g = Rw(m, { action: r, tooltip: o, iconClass: a });
    const y = Hw(m);
    y ? y.before(g) : m.append(g);
  }
  g.onclick = (y) => {
    y.preventDefault(), y.stopPropagation(), $u({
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
s(np, "ensureManagerHeaderButton");
function $u({
  app: e,
  registry: t,
  fieldset: n,
  title: i,
  closeLabel: r,
  fallbackWarning: o,
  hostClass: a = "eidolon-light-criteria-manager-host",
  onBeforeAttach: l = null
}) {
  var y, E, b, S, v, T, k;
  const c = (y = t == null ? void 0 : t.get) == null ? void 0 : y.call(t, e);
  if (c != null && c.rendered) {
    (E = c.bringToTop) == null || E.call(c);
    return;
  }
  const u = /* @__PURE__ */ s((...C) => {
    var x;
    const I = Bw(C), A = (x = I == null ? void 0 : I.querySelector) == null ? void 0 : x.call(I, `.${a}`);
    A instanceof HTMLElement && (typeof l == "function" && l(n), n.hidden = !1, A.appendChild(n));
  }, "onRender"), d = /* @__PURE__ */ s(() => {
    var C;
    n.remove(), n.hidden = !0, (C = t == null ? void 0 : t.delete) == null || C.call(t, e), requestAnimationFrame(() => {
      var I;
      (I = e.setPosition) == null || I.call(e, { height: "auto" });
    });
  }, "onClose"), f = `<div class="${a}"></div>`, h = (v = (S = (b = globalThis.foundry) == null ? void 0 : b.applications) == null ? void 0 : S.api) == null ? void 0 : v.DialogV2;
  if (typeof (h == null ? void 0 : h.wait) == "function")
    try {
      let C = !1;
      const I = /* @__PURE__ */ s(() => {
        C || (C = !0, d());
      }, "closeOnce");
      (T = t == null ? void 0 : t.set) == null || T.call(t, e, {
        rendered: !0,
        bringToTop: /* @__PURE__ */ s(() => {
        }, "bringToTop")
      }), h.wait({
        window: { title: i },
        content: f,
        buttons: [{ action: "close", label: r, default: !0 }],
        render: /* @__PURE__ */ s((...A) => u(...A), "render"),
        close: I,
        rejectClose: !1
      }).catch((A) => {
        Tf.warn(o, { error: A }), I();
      });
      return;
    } catch (C) {
      Tf.warn(o, { error: C }), d();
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
s($u, "openManagerDialog");
function Rw(e, { action: t, tooltip: n, iconClass: i }) {
  if (!!e.querySelector(".header-button.control")) {
    const a = document.createElement("a");
    return a.classList.add("header-button", "control"), a.dataset.eidolonAction = t, a.dataset.tooltip = n, a.dataset.tooltipDirection = "UP", a.setAttribute("aria-label", n), a.setAttribute("role", "button"), a.href = "#", a.innerHTML = `<i class="${i}"></i>`, a;
  }
  const o = document.createElement("button");
  return o.type = "button", o.classList.add("header-control"), o.dataset.eidolonAction = t, o.dataset.tooltip = n, o.setAttribute("aria-label", n), o.innerHTML = `<i class="${i}" inert=""></i>`, o;
}
s(Rw, "createHeaderActionControl");
function Hw(e) {
  return e.querySelector(".header-button.control.send-to-taskbar") ?? e.querySelector(".header-button.control.close") ?? e.querySelector('[data-action="toggleControls"]') ?? e.querySelector("button.close") ?? e.querySelector('[data-action="close"]');
}
s(Hw, "findHeaderInsertAnchor");
function Bw(e) {
  for (const t of e) {
    const n = he(t);
    if (n) return n;
    const i = he(t == null ? void 0 : t.element);
    if (i) return i;
  }
  return null;
}
s(Bw, "findDialogRoot");
function qw(e, t) {
  var i;
  const n = he(e == null ? void 0 : e.element);
  return n || (((i = t == null ? void 0 : t.closest) == null ? void 0 : i.call(t, ".application")) ?? null);
}
s(qw, "resolveApplicationRoot");
const ip = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";
function Uw({
  app: e,
  fieldset: t,
  homeContainer: n,
  registry: i
}) {
  np({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-light-criteria-manager",
    tooltip: w("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: ip,
    onBeforeAttach: rp
  });
}
s(Uw, "ensureAmbientLightCriteriaManagerHeaderButton");
function jw({ app: e, fieldset: t, registry: n }) {
  $u({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: w("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: ip,
    onBeforeAttach: rp
  });
}
s(jw, "openAmbientLightCriteriaManagerDialog");
function rp(e) {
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
  f.classList.add("eidolon-light-criteria-manager__header"), f.textContent = w("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping"), u.appendChild(f), o && u.appendChild(o), e.innerHTML = "", t && e.appendChild(t), n && e.appendChild(n), e.appendChild(l), Ru(e, o);
}
s(rp, "applyAmbientLightCriteriaManagerLayout");
function Ru(e, t) {
  if (!(e instanceof HTMLElement)) return;
  const n = e.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  n instanceof HTMLElement && (n.hidden = !!(t != null && t.hidden));
}
s(Ru, "syncAmbientLightCriteriaManagerSectionVisibility");
function Cf({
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
  l && (l.restoreConfig = wa(e, a), l.editorMode = c, l.editingMappingId = c === "retarget" ? (u == null ? void 0 : u.id) ?? null : null), d && La(e, o, d), c === "retarget" && (u != null && u.categories) ? tp(r, u.categories) : Fu(r);
  const f = i.querySelector("p.notes");
  f instanceof HTMLElement && (f.textContent = c === "retarget" ? w(
    "EIDOLON.LightCriteria.EditCriteriaDescription",
    "Adjust criteria values for the selected mapping."
  ) : w(
    "EIDOLON.LightCriteria.CreateDescription",
    "Assign scene criteria values to map the current configuration."
  ));
  const h = i.querySelector('button[data-action="save-mapping"]');
  h instanceof HTMLButtonElement && (h.textContent = c === "retarget" ? w("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes") : w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), i.hidden = !1, n.setAttribute("aria-expanded", "true"), Ru(t, i), requestAnimationFrame(() => {
    var m;
    (m = e.setPosition) == null || m.call(e, { height: "auto" });
  });
}
s(Cf, "openAmbientLightCriteriaMappingEditor");
function Ia({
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
  o instanceof HTMLButtonElement && (o.textContent = w("EIDOLON.LightCriteria.SaveMapping", "Save Mapping")), Ru(e, t), requestAnimationFrame(() => {
    var a, l;
    (l = (a = i == null ? void 0 : i.app) == null ? void 0 : a.setPosition) == null || l.call(a, { height: "auto" });
  });
}
s(Ia, "hideAmbientLightCriteriaMappingEditor");
function op(e, t, {
  baseReadyLabel: n,
  baseMissingLabel: i,
  countLabel: r,
  joiner: o = " "
}) {
  if (!(e instanceof HTMLElement)) return;
  const a = !!(t != null && t.base), l = Array.isArray(t == null ? void 0 : t.mappings) ? t.mappings.length : 0, c = a ? n : i, u = typeof r == "function" ? r(l) : String(r ?? "").replace("{count}", String(l));
  e.textContent = [c, u].filter(Boolean).join(o);
}
s(op, "updateCriteriaMappingStatus");
function Vw(e, {
  state: t,
  hasCategories: n,
  noBaseTitle: i,
  noCategoriesTitle: r
}) {
  if (!(e instanceof HTMLButtonElement)) return;
  const o = !!(t != null && t.base), a = o && n;
  e.disabled = !a, e.title = a ? "" : o ? r : i;
}
s(Vw, "updateCriteriaMappingCreateButtonState");
function ap(e, {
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
s(ap, "appendCriteriaMappingAvailabilityWarning");
function sp(e, {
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
  const h = $w(e, {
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
s(sp, "createCriteriaMappingCreationSection");
function Ww(e, {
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
    const S = document.createElement("span");
    S.classList.add(`${t}__filter-name`), S.textContent = (y = (g = E.name) == null ? void 0 : g.trim) != null && y.call(g) ? E.name.trim() : i, b.appendChild(S);
    const v = document.createElement("select");
    v.dataset.filterCategoryId = E.id, v.classList.add(`${t}__filter-select`);
    const T = document.createElement("option");
    T.value = "", T.textContent = r, v.appendChild(T);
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
s(Ww, "createCriteriaMappingFilterControls");
function Gw(e) {
  const t = {};
  return e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((n) => {
    var o, a;
    const i = n.dataset.filterCategoryId, r = (a = (o = n.value) == null ? void 0 : o.trim) == null ? void 0 : a.call(o);
    !i || !r || (t[i] = r);
  }), t;
}
s(Gw, "readCriteriaMappingFilterSelections");
function zw(e) {
  e instanceof HTMLElement && e.querySelectorAll("select[data-filter-category-id]").forEach((t) => {
    t.value = "";
  });
}
s(zw, "resetCriteriaMappingFilterSelections");
function Yw(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}, {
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
s(Yw, "updateCriteriaMappingFilterMeta");
function _r(e, t) {
  const n = Array.isArray(t) ? t : [t];
  for (const i of n)
    typeof i == "string" && i && e.classList.add(...i.split(/\s+/).filter(Boolean));
}
s(_r, "addClassNames");
function lp({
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
  _r(c, e);
  const u = document.createElement("legend");
  u.textContent = t, c.appendChild(u);
  const d = document.createElement("p");
  d.classList.add("notes"), d.textContent = n, c.appendChild(d);
  const f = document.createElement("div");
  f.classList.add(i);
  const h = wf({
    classNames: r,
    ...a
  });
  f.appendChild(h);
  const m = wf({
    classNames: r,
    ...l
  });
  f.appendChild(m), c.appendChild(f);
  const g = document.createElement("p");
  return _r(g, o), c.appendChild(g), {
    fieldset: c,
    controlsRow: f,
    makeDefaultButton: h,
    createButton: m,
    statusLine: g
  };
}
s(lp, "createCriteriaMappingPanelShell");
function cp({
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
  applyAction: S = null,
  menuAction: v = null,
  menuItems: T = []
}) {
  const k = document.createElement("div");
  _r(k, t);
  const C = document.createElement("div");
  C.classList.add(n);
  const I = document.createElement("label");
  I.classList.add(i), I.htmlFor = e, I.textContent = h, C.appendChild(I), (E == null ? void 0 : E.nodeType) === 1 && C.appendChild(E);
  const A = document.createElement("div");
  A.classList.add(r), C.appendChild(A);
  const x = document.createElement("select");
  x.id = e, x.classList.add(o), b && (x.dataset.action = b), A.appendChild(x);
  const D = document.createElement("button");
  D.type = "button", S && (D.dataset.action = S), D.classList.add(a, "secondary"), D.textContent = m, A.appendChild(D);
  const { actionsMenu: F, actionsSummary: $, buttons: U } = Kw({
    menuClassName: l,
    menuToggleClassName: c,
    menuListClassName: u,
    menuItemClassName: d,
    moreActionsLabel: y,
    menuAction: v,
    menuItems: T
  });
  A.appendChild(F), k.appendChild(C);
  const R = document.createElement("p");
  return _r(R, f), R.textContent = g, k.appendChild(R), {
    switcherRegion: k,
    switcher: C,
    switcherEmptyState: R,
    switcherControls: A,
    mappingSelect: x,
    applyButton: D,
    actionsMenu: F,
    actionsSummary: $,
    menuButtons: U
  };
}
s(cp, "createCriteriaMappingSwitcherPanel");
function wf({ label: e, classNames: t, action: n = null, ariaExpanded: i = null }) {
  const r = document.createElement("button");
  return r.type = "button", n && (r.dataset.action = n), _r(r, t), r.textContent = e, i !== null && r.setAttribute("aria-expanded", String(i)), r;
}
s(wf, "createPanelButton");
function Kw({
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
s(Kw, "createCriteriaMappingActionsMenu");
function Jw({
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
  } = lp({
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
  }), c = `${(e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? "eidolon-light"}-mapping-select`, u = Xw(i), d = Qw(c, u.filterDetails);
  ap(r, {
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
  const f = Zw(i);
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
s(Jw, "createAmbientLightCriteriaPanelElements");
function Xw(e) {
  const {
    details: t,
    grid: n,
    meta: i,
    clearButton: r
  } = Ww(e, {
    classBase: "eidolon-light-criteria",
    headingLabel: w("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: w("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: w("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });
  return { filterDetails: t, filterGrid: n, filterMeta: i, clearFiltersButton: r };
}
s(Xw, "createAmbientLightCriteriaFilterControls");
function Qw(e, t) {
  const {
    switcherRegion: n,
    switcher: i,
    switcherEmptyState: r,
    mappingSelect: o,
    applyButton: a,
    actionsMenu: l,
    actionsSummary: c,
    menuButtons: u
  } = cp({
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
s(Qw, "createAmbientLightCriteriaSwitcherPanel");
function Zw(e) {
  const {
    section: t,
    categoryList: n,
    saveButton: i,
    cancelButton: r
  } = sp(e, {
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
s(Zw, "createAmbientLightCriteriaCreationSection");
async function up({ title: e, content: t, defaultYes: n = !1 }) {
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
s(up, "confirmDialog");
function dp(e, t, n, i, {
  baseSelectValue: r = Do,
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
  const S = document.createElement("option");
  S.value = "", S.textContent = l, S.disabled = y, e.appendChild(S);
  const v = document.createElement("option");
  v.value = r, v.textContent = c, v.disabled = !y, e.appendChild(v), E.slice().sort((I, A) => {
    var F, $;
    const x = pl(I, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    }), D = pl(A, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    return x.localeCompare(D, (($ = (F = globalThis.game) == null ? void 0 : F.i18n) == null ? void 0 : $.lang) ?? void 0, {
      sensitivity: "base"
    });
  }).forEach((I) => {
    if (!(I != null && I.id)) return;
    const A = document.createElement("option");
    A.value = I.id;
    const x = pl(I, n, o, {
      unnamedMappingLabel: u,
      unnamedCategoryLabel: d
    });
    typeof h == "function" && h(I) ? (A.textContent = `${m}${x}`, A.style.fontStyle = "italic", A.dataset.stale = "true") : A.textContent = x, e.appendChild(A);
  });
  const T = new Set(
    Array.from(e.options).filter((I) => !I.disabled).map((I) => I.value)
  ), k = y && b === "" ? "" : b, C = g || (f && T.has(k) ? k : "");
  C && T.has(C) ? e.value = C : y ? e.value = r : e.value = "";
}
s(dp, "populateCriteriaMappingSelector");
function pl(e, t, n, i) {
  return Xg(e, t, n, i);
}
s(pl, "formatMappingLabel");
function fp({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a,
  baseSelectValue: l = Do,
  allowBaseUpdateWithoutBase: c = !1
}) {
  const u = Lw(a, (e == null ? void 0 : e.value) ?? "", {
    baseSelectValue: l,
    allowBaseUpdateWithoutBase: c
  });
  return t instanceof HTMLButtonElement && (t.disabled = u.applyDisabled), n instanceof HTMLButtonElement && (n.disabled = u.updateDisabled), i instanceof HTMLButtonElement && (i.disabled = u.editCriteriaDisabled), r instanceof HTMLButtonElement && (r.disabled = u.removeDisabled), o instanceof HTMLElement && (o.classList.toggle("is-disabled", !u.hasEnabledAction), !u.hasEnabledAction && "open" in o && (o.open = !1)), u;
}
s(fp, "syncCriteriaMappingSwitcherControls");
function mp({ switcher: e, emptyState: t, state: n }) {
  const i = !!(n != null && n.base);
  e instanceof HTMLElement && (e.hidden = !i), t instanceof HTMLElement && (t.hidden = i);
}
s(mp, "syncCriteriaMappingActiveVisibility");
const hp = hr;
async function eL() {
  return up({
    title: w("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: !1
  });
}
s(eL, "confirmAmbientLightCriteriaConflict");
async function tL() {
  return up({
    title: w("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${w(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: !1
  });
}
s(tL, "confirmAmbientLightCriteriaMappingRemoval");
function yc(e, t) {
  op(e, t, {
    baseReadyLabel: w("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: w(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: w("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}
s(yc, "updateAmbientLightCriteriaStatusLine");
function nL(e, { state: t, hasCategories: n }) {
  Vw(e, {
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
s(nL, "updateAmbientLightCriteriaCreateButtonState");
function iL({
  mappingSelect: e,
  applyMappingButton: t,
  updateMappingButton: n,
  editCriteriaButton: i,
  removeMappingButton: r,
  actionsMenu: o,
  state: a
}) {
  fp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: hp,
    allowBaseUpdateWithoutBase: !0
  });
}
s(iL, "syncAmbientLightCriteriaMappingSwitcherState");
function rL(e) {
  return Jg(e, {
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(rL, "buildAmbientLightCriteriaCategoryNameLookup");
function oL(e, { totalCount: t = 0, visibleCount: n = 0, hasFilters: i = !1, activeFilterCount: r = 0 } = {}) {
  Yw(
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
s(oL, "updateAmbientLightCriteriaMappingFilterMeta");
function aL(e, t, n, i, r = {}) {
  dp(e, t, n, i, {
    baseSelectValue: hp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    mappings: r == null ? void 0 : r.mappings,
    placeholderLabel: w("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: !0,
    isStaleMapping: /* @__PURE__ */ s((o) => Qg(o, n), "isStaleMapping")
  });
}
s(aL, "populateAmbientLightCriteriaMappingSelector");
function bc(e, t, n = []) {
  return Xg(e, t, n, {
    unnamedMappingLabel: w("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(bc, "formatAmbientLightCriteriaMappingOptionLabel");
function vc({ switcher: e, emptyState: t, state: n }) {
  mp({ switcher: e, emptyState: t, state: n });
}
s(vc, "syncAmbientLightCriteriaActiveMappingVisibility");
const yl = hr;
function sL({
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
  } = r, S = /* @__PURE__ */ s(async () => {
    var C, I, A, x, D, F, $, U, R, j, G, q, B, le, Z;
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
    if (v === yl) {
      const ce = c();
      if (!(ce != null && ce.base)) {
        (x = (A = ui.notifications) == null ? void 0 : A.warn) == null || x.call(
          A,
          w(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      Ia({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), La(e, t, ce.base), await Ef(n, ce.base), i.selectMapping(yl), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Sf(t, {
        mappingId: yl,
        color: (($ = (F = (D = c()) == null ? void 0 : D.base) == null ? void 0 : F.config) == null ? void 0 : $.color) ?? null
      }), (R = (U = ui.notifications) == null ? void 0 : U.info) == null || R.call(
        U,
        w(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      ), h();
      return;
    }
    i.selectMapping(v);
    const T = i.getSelectedMapping();
    if (!T) {
      (G = (j = ui.notifications) == null ? void 0 : j.warn) == null || G.call(
        j,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      ), l.selectedMapping = "", f(l.selectedMapping);
      return;
    }
    Ia({ fieldset: m, creationSection: b, createButton: g, stateEntry: l }), La(e, t, T.config), await Ef(n, T.config), i.selectMapping(T.id), await i.persistSelectedMapping(), u(), f(l.selectedMapping), d(), Sf(t, {
      mappingId: T.id,
      color: ((B = (q = T.config) == null ? void 0 : q.config) == null ? void 0 : B.color) ?? null
    });
    const k = bc(
      T,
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
    S();
  }), y.addEventListener("keydown", (v) => {
    v.key === "Enter" && (v.preventDefault(), S());
  });
}
s(sL, "bindAmbientLightCriteriaApplyActions");
const Lf = hr, lL = P("light-criteria.editor-actions");
function cL({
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
    removeMappingButton: S,
    creationSection: v,
    categoryList: T,
    saveMappingButton: k,
    cancelMappingButton: C
  } = r;
  y.addEventListener("click", () => {
    var A, x, D, F;
    const I = c();
    if (!(I != null && I.base)) {
      (x = (A = ui.notifications) == null ? void 0 : A.warn) == null || x.call(
        A,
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
    i.beginCreate(), u(), Cf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: v,
      categoryList: T,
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
    if (!I || I === Lf) {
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
    const A = i.beginEdit(I);
    if (!A) {
      ($ = (F = ui.notifications) == null ? void 0 : F.warn) == null || $.call(
        F,
        w(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }
    f(), jw({ app: e, fieldset: h, registry: a }), Cf({
      app: e,
      fieldset: h,
      createButton: y,
      creationSection: v,
      categoryList: T,
      form: t,
      persistedLight: n,
      stateEntry: l,
      mode: "retarget",
      mapping: A,
      preloadConfig: A.config
    });
  }), k.addEventListener("click", async () => {
    var A, x, D, F, $, U, R, j, G, q;
    const I = ep(T);
    if (!I) {
      (x = (A = ui.notifications) == null ? void 0 : A.warn) == null || x.call(
        A,
        w(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }
    k.disabled = !0;
    try {
      const B = wa(e, n);
      if (l.editorMode === "retarget" && l.editingMappingId) {
        const Z = l.editingMappingId, ce = i.findConflictForCategories(I);
        let ie = !1;
        if (ce && (ie = await eL(), !ie)) {
          k.disabled = !1;
          return;
        }
        await i.saveMapping({
          categories: I,
          config: B,
          replaceExisting: ie
        }), u(), N("LightCriteria | Mapping criteria retargeted", {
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
        }), u(), N("LightCriteria | Mapping saved from editor", {
          categories: I,
          configColor: ((U = B == null ? void 0 : B.config) == null ? void 0 : U.color) ?? null
        }), (j = (R = ui.notifications) == null ? void 0 : R.info) == null || j.call(
          R,
          w(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      const le = c();
      yc(E, le), vc({
        switcher: m,
        emptyState: g,
        state: le
      }), d(l.selectedMapping), Ia({ fieldset: h, creationSection: v, createButton: y, stateEntry: l }), f();
    } catch (B) {
      lL.error("Failed to persist light criteria mapping.", B, {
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
    l != null && l.restoreConfig && La(e, t, l.restoreConfig), Ia({ fieldset: h, creationSection: v, createButton: y, stateEntry: l });
  }), S.addEventListener("click", async () => {
    var D, F;
    const I = l.selectedMapping;
    if (!I || I === Lf || !await tL()) return;
    i.selectMapping(I), await i.removeSelected(), u();
    const x = c();
    yc(E, x), vc({
      switcher: m,
      emptyState: g,
      state: x
    }), d(l.selectedMapping), f(), (F = (D = ui.notifications) == null ? void 0 : D.info) == null || F.call(
      D,
      w("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
s(cL, "bindAmbientLightCriteriaEditorActions");
const If = hr, kf = P("light-criteria.update-actions");
function uL({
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
    var S, v, T, k, C, I, A, x, D, F, $, U, R, j, G, q, B, le;
    const b = l.selectedMapping;
    if (!b) {
      (v = (S = ui.notifications) == null ? void 0 : S.warn) == null || v.call(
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
      const Z = wa(e, t);
      if (b === If)
        await i.updateSelected(Z), u(), N("LightCriteria | Base lighting updated", {
          lightId: (n == null ? void 0 : n.id) ?? null,
          configColor: ((T = Z == null ? void 0 : Z.config) == null ? void 0 : T.color) ?? null
        }), (C = (k = ui.notifications) == null ? void 0 : k.info) == null || C.call(
          k,
          w(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        ), l.selectedMapping = If;
      else {
        i.selectMapping(b);
        const ce = i.getSelectedMapping();
        if (!ce) {
          (A = (I = ui.notifications) == null ? void 0 : I.warn) == null || A.call(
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
        N("LightCriteria | Mapping updated", {
          mappingId: b,
          hasColor: !!((x = Z == null ? void 0 : Z.config) != null && x.color),
          stored: Array.isArray(ie == null ? void 0 : ie.mappings) ? ((D = ie.mappings.find((K) => (K == null ? void 0 : K.id) === b)) == null ? void 0 : D.config) ?? null : null
        });
        const ue = vn(ie, b), Oe = bc(ue || ce, o, a);
        N("LightCriteria | Mapping updated", {
          mappingId: b,
          categories: ce.categories,
          updatedColor: ((F = Z == null ? void 0 : Z.config) == null ? void 0 : F.color) ?? null,
          storedColor: ((U = ($ = ue == null ? void 0 : ue.config) == null ? void 0 : $.config) == null ? void 0 : U.color) ?? ((j = (R = ce.config) == null ? void 0 : R.config) == null ? void 0 : j.color) ?? null
        }), (q = (G = ui.notifications) == null ? void 0 : G.info) == null || q.call(
          G,
          w(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", Oe)
        ), l.selectedMapping = b;
      }
      d(), f(l.selectedMapping), h();
    } catch (Z) {
      kf.error("Failed to update light criteria mapping.", Z, {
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
    var b, S, v, T, k;
    g.disabled = !0;
    try {
      const C = wa(e, t);
      await i.setBase(C), u(), N("LightCriteria | Base lighting stored", {
        lightId: (n == null ? void 0 : n.id) ?? null,
        configColor: ((b = C == null ? void 0 : C.config) == null ? void 0 : b.color) ?? null
      }), (v = (S = ui.notifications) == null ? void 0 : S.info) == null || v.call(
        S,
        w(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      ), d(), f(l.selectedMapping);
    } catch (C) {
      kf.error("Failed to store base light criteria state.", C, {
        lightId: (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t._id) ?? null
      }), (k = (T = ui.notifications) == null ? void 0 : T.error) == null || k.call(
        T,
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
s(uL, "bindAmbientLightCriteriaUpdateActions");
function dL({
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
  }, "syncStatusAndControls"), y = /* @__PURE__ */ s((...S) => {
    d.refreshMappingSelector(...S), h = d.getCurrentState();
  }, "refreshMappingSelector"), E = /* @__PURE__ */ s(() => d.closeActionsMenu(), "closeActionsMenu"), b = /* @__PURE__ */ s(() => h, "getCurrentState");
  sL({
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
  }), uL({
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
  }), y(f.selectedMapping), cL({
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
s(dL, "bindAmbientLightCriteriaPanelCommandActions");
function fL({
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
    updateMappingButton: S,
    editCriteriaButton: v,
    removeMappingButton: T
  } = n;
  let { state: k } = t.snapshot();
  const C = {
    restoreConfig: null,
    app: e,
    selectedMapping: t.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  }, I = /* @__PURE__ */ s(() => k, "getCurrentState"), A = /* @__PURE__ */ s(() => {
    E.open = !1;
  }, "closeActionsMenu"), x = /* @__PURE__ */ s(() => {
    const R = t.snapshot();
    k = R.state, C.selectedMapping = R.selectedMappingId, C.editingMappingId = R.editingMappingId;
  }, "syncControllerSnapshot"), D = /* @__PURE__ */ s(() => {
    yc(u, k), vc({
      switcher: a,
      emptyState: l,
      state: k
    }), nL(c, {
      state: k,
      hasCategories: i.length > 0
    });
  }, "syncStatusAndControls"), F = /* @__PURE__ */ s(() => {
    iL({
      mappingSelect: g,
      applyMappingButton: y,
      updateMappingButton: S,
      editCriteriaButton: v,
      removeMappingButton: T,
      actionsMenu: E,
      state: k
    });
  }, "syncSwitcher"), $ = /* @__PURE__ */ s((R = C.selectedMapping) => {
    const j = Gw(f), G = Array.isArray(k == null ? void 0 : k.mappings) ? k.mappings : [], q = ww(G, j, r), B = Object.keys(j).length;
    C.mappingFilters = j, m.disabled = B === 0, oL(h, {
      totalCount: G.length,
      visibleCount: q.length,
      hasFilters: B > 0,
      activeFilterCount: B
    }), d.classList.toggle("has-active-filters", B > 0), aL(
      g,
      k,
      r,
      R,
      {
        mappings: q,
        categoryOrder: o
      }
    ), C.selectedMapping = g.value ?? "", t.selectMapping(C.selectedMapping), F(), E.classList.contains("is-disabled") && A();
  }, "refreshMappingSelector"), U = /* @__PURE__ */ s(() => {
    b.addEventListener("click", (R) => {
      E.classList.contains("is-disabled") && (R.preventDefault(), A());
    }), f.querySelectorAll("select[data-filter-category-id]").forEach((R) => {
      R.addEventListener("change", () => {
        const j = C.selectedMapping;
        $(j), C.selectedMapping !== j && t.persistSelectedMapping().then(() => {
          x();
        });
      });
    }), m.addEventListener("click", () => {
      zw(f);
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
    closeActionsMenu: A,
    syncControllerSnapshot: x,
    syncStatusAndControls: D,
    syncSwitcher: F,
    refreshMappingSelector: $,
    bindSelectionEvents: U
  };
}
s(fL, "createAmbientLightCriteriaPanelSession");
function mL({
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
  const h = fL({
    app: e,
    controller: a,
    elements: l,
    categoriesWithValues: c,
    categoryNameLookup: u,
    categoryOrder: d
  }), m = h.getCurrentState();
  N("LightCriteria | Controls injected", {
    sceneId: (o == null ? void 0 : o.id) ?? null,
    lightId: (r == null ? void 0 : r.id) ?? null,
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    categories: c.length
  }), h.bindSelectionEvents(), dL({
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
s(mL, "bindAmbientLightCriteriaPanelActions");
const Af = /* @__PURE__ */ new WeakMap(), hL = hr, gp = P("light-criteria.controls");
function gL() {
  Hooks.on("renderAmbientLightConfig", pL), N("LightCriteria | AmbientLightConfig controls registered");
}
s(gL, "registerAmbientLightCriteriaControls");
function pL(e, t) {
  var n;
  cr("LightCriteria | renderAmbientLightConfig", {
    appId: (e == null ? void 0 : e.id) ?? null,
    constructor: ((n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) ?? null,
    isRendered: (e == null ? void 0 : e.rendered) ?? !1
  });
  try {
    const i = he(t);
    if (!i) return;
    if (!Oo()) {
      i.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((r) => r.remove());
      return;
    }
    yL(e, i);
  } catch (i) {
    gp.error("Failed to enhance AmbientLightConfig UI.", i);
  } finally {
    ur();
  }
}
s(pL, "handleAmbientLightConfigRender");
function yL(e, t) {
  var Oe;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : (Oe = t == null ? void 0 : t.closest) == null ? void 0 : Oe.call(t, "form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = n.querySelector(".window-content");
  if (!(i instanceof HTMLElement)) return;
  const r = bL(e);
  if (!r) return;
  const o = vL(r);
  N("LightCriteria | Resolved ambient light", {
    sheetId: (r == null ? void 0 : r.id) ?? null,
    persistedId: (o == null ? void 0 : o.id) ?? null,
    sameRef: r === o
  });
  const a = (o == null ? void 0 : o.parent) ?? r.parent ?? null, l = a ? Fh(a) : [], c = l.filter(
    (K) => Array.isArray(K == null ? void 0 : K.values) && K.values.length > 0
  ), u = rL(l), d = l.map((K) => typeof (K == null ? void 0 : K.id) == "string" ? K.id : null).filter((K) => !!K), f = o ?? r, h = a ? Ae(a) : [];
  let m = pg(f);
  const g = hT(m, h);
  JSON.stringify(g) !== JSON.stringify(m) && (m = g, yg(f, g).catch((K) => {
    gp.warn("Failed to persist migrated light criteria keys.", { error: K });
  })), N("LightCriteria | Loaded mapping state", {
    hasBase: !!(m != null && m.base),
    mappingCount: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.length : 0,
    mappings: Array.isArray(m == null ? void 0 : m.mappings) ? m.mappings.map((K) => {
      var br, Bd;
      return {
        id: K.id,
        key: K.key,
        hasColor: !!((Bd = (br = K.config) == null ? void 0 : br.config) != null && Bd.color)
      };
    }) : []
  });
  const y = i.querySelector(".eidolon-light-criteria");
  y && y.remove(), i.querySelectorAll(".eidolon-light-criteria-main-switcher").forEach((K) => K.remove());
  const {
    fieldset: E,
    switcherRegion: b,
    switcher: S,
    switcherEmptyState: v,
    makeDefaultButton: T,
    createButton: k,
    statusLine: C,
    filterDetails: I,
    filterGrid: A,
    filterMeta: x,
    clearFiltersButton: D,
    mappingSelect: F,
    applyMappingButton: $,
    actionsMenu: U,
    actionsSummary: R,
    updateMappingButton: j,
    editCriteriaButton: G,
    removeMappingButton: q,
    creationSection: B,
    categoryList: le,
    saveMappingButton: Z,
    cancelMappingButton: ce
  } = Jw({
    app: e,
    ambientLight: r,
    categoriesRaw: l,
    categoriesWithValues: c
  });
  i.prepend(b), E.hidden = !0, Uw({
    app: e,
    fieldset: E,
    homeContainer: i,
    registry: Af
  }), requestAnimationFrame(() => {
    var K;
    (K = e.setPosition) == null || K.call(e, { height: "auto" });
  });
  const ie = o ?? r, ue = kw({
    lightDocument: ie,
    initialState: m,
    baseSelectValue: hL
  });
  mL({
    app: e,
    form: n,
    persistedLight: o,
    lightDocument: ie,
    ambientLight: r,
    scene: a,
    controller: ue,
    elements: {
      fieldset: E,
      switcher: S,
      switcherEmptyState: v,
      makeDefaultButton: T,
      createButton: k,
      statusLine: C,
      filterDetails: I,
      filterGrid: A,
      filterMeta: x,
      clearFiltersButton: D,
      mappingSelect: F,
      applyMappingButton: $,
      actionsMenu: U,
      actionsSummary: R,
      updateMappingButton: j,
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
    managerDialogs: Af
  });
}
s(yL, "enhanceAmbientLightConfig");
function bL(e) {
  const t = (e == null ? void 0 : e.object) ?? (e == null ? void 0 : e.document) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "AmbientLight" ? null : t;
}
s(bL, "getAmbientLightDocument");
function vL(e) {
  return Kg(e, "lights");
}
s(vL, "getPersistedAmbientLightDocument");
const EL = P("light-criteria"), SL = ge("light-criteria", { logger: EL });
function TL() {
  return SL.run(() => {
    gL();
  });
}
s(TL, "registerLightCriteriaHooks");
TL();
const zs = "__eidolon_default__";
function CL({
  wallDocument: e,
  initialState: t,
  baseSelectValue: n = zs
}) {
  let i = t, r = pc(i, { baseSelectValue: n }), o = null;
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
      const S = vn(i, b);
      return S ? (o = S.id, r = S.id, S) : null;
    }, "beginEdit"),
    cancelEdit: /* @__PURE__ */ s(() => (o = null, a()), "cancelEdit"),
    setBase: /* @__PURE__ */ s(async (b) => (i = await mf(e, b), r = n, o = null, a()), "setBase"),
    saveMapping: /* @__PURE__ */ s(async ({ categories: b, config: S }) => (i = o ? await gT(e, o, b, S) : await hf(e, b, S), r = o || (Ca(i, b) ?? ""), o = null, a()), "saveMapping"),
    getSelectedConfig: /* @__PURE__ */ s(() => {
      var b;
      return r ? r === n ? (i == null ? void 0 : i.base) ?? null : ((b = vn(i, r)) == null ? void 0 : b.config) ?? null : null;
    }, "getSelectedConfig"),
    persistSelectedMapping: /* @__PURE__ */ s(async () => {
      const b = await Zg({
        document: e,
        state: i,
        selectedMappingId: r,
        storeCurrentSelection: yT,
        baseSelectValue: n,
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
      });
      return b && (i = b), a();
    }, "persistSelectedMapping"),
    updateSelected: /* @__PURE__ */ s(async (b) => {
      if (r === n)
        i = await mf(e, b);
      else if (r) {
        const S = vn(i, r);
        if (!S) return a();
        i = await hf(e, S.categories, b, {
          label: S.label ?? null
        });
      }
      return a();
    }, "updateSelected"),
    removeSelected: /* @__PURE__ */ s(async () => (!r || r === n || (i = await pT(e, r), r = pc(i, { baseSelectValue: n }), o = null), a()), "removeSelected")
  };
}
s(CL, "createWallCriteriaPanelController");
function bl(e, t) {
  var r;
  const n = Lh(e), i = (t == null ? void 0 : t._source) ?? ((r = t == null ? void 0 : t.toObject) == null ? void 0 : r.call(t)) ?? {};
  return mr({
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
s(bl, "captureWallFormConfig");
function wL(e, t) {
  const n = pp(t);
  for (const [i, r] of Object.entries(n)) {
    const o = e.querySelector(`[name="${CSS.escape(i)}"]`);
    o instanceof HTMLElement && LL(o, r);
  }
}
s(wL, "applyWallConfigToForm");
function LL(e, t) {
  e instanceof HTMLInputElement ? e.type === "checkbox" ? e.checked = !!t : e.value = t == null ? "" : String(t) : (e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement) && (e.value = t == null ? "" : String(t)), e.dispatchEvent(new Event("input", { bubbles: !0, cancelable: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0, cancelable: !0 }));
}
s(LL, "applyValueToControl");
function pp(e, t = "", n = {}) {
  if (!e || typeof e != "object") return n;
  for (const [i, r] of Object.entries(e)) {
    const o = t ? `${t}.${i}` : i;
    r && typeof r == "object" && !Array.isArray(r) ? pp(r, o, n) : n[o] = r;
  }
  return n;
}
s(pp, "flattenObject");
const yp = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";
function IL({ app: e, fieldset: t, homeContainer: n, registry: i }) {
  np({
    app: e,
    homeContainer: n,
    registry: i,
    fieldset: t,
    action: "open-wall-criteria-manager",
    tooltip: w("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: yp
  });
}
s(IL, "ensureWallCriteriaManagerHeaderButton");
function kL({ app: e, fieldset: t, registry: n }) {
  $u({
    app: e,
    registry: n,
    fieldset: t,
    title: w("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: w("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: yp
  });
}
s(kL, "openWallCriteriaManagerDialog");
const bp = zs;
function AL({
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
  } = lp({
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
  } = cp({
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
  }), E = y.update, b = y.editCriteria, S = y.remove, {
    section: v,
    categoryList: T,
    saveButton: k,
    cancelButton: C
  } = sp(i, {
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
  return ap(r, {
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
    removeButton: S,
    creationSection: v,
    categoryList: T,
    saveMappingButton: k,
    cancelMappingButton: C
  };
}
s(AL, "createWallCriteriaPanelElements");
function OL(e, t) {
  op(e, t, {
    baseReadyLabel: w("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
    baseMissingLabel: w("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
    countLabel: /* @__PURE__ */ s((n) => `${n} ${n === 1 ? "mapping" : "mappings"}.`, "countLabel"),
    joiner: ". "
  });
}
s(OL, "updateWallCriteriaStatus");
function ML(e) {
  return Jg(e, {
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(ML, "buildWallCriteriaCategoryNameLookup");
function xL(e, t, n, i, r = {}) {
  dp(e, t, n, i, {
    baseSelectValue: bp,
    categoryOrder: r == null ? void 0 : r.categoryOrder,
    placeholderLabel: w("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: w("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
    unnamedMappingLabel: w("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: w("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
  });
}
s(xL, "populateWallCriteriaMappingSelector");
function Of({
  mappingSelect: e,
  applyButton: t,
  updateButton: n,
  editCriteriaButton: i,
  removeButton: r,
  actionsMenu: o,
  state: a
}) {
  fp({
    mappingSelect: e,
    applyButton: t,
    updateButton: n,
    editCriteriaButton: i,
    removeButton: r,
    actionsMenu: o,
    state: a,
    baseSelectValue: bp
  });
}
s(Of, "syncWallCriteriaMappingSwitcherState");
function _L({ switcher: e, emptyState: t, state: n }) {
  mp({ switcher: e, emptyState: t, state: n });
}
s(_L, "syncWallCriteriaActiveMappingVisibility");
function Mf({
  controller: e,
  creationSection: t,
  categoryList: n,
  mapping: i = null
}) {
  i ? (e.beginEdit(i.id), tp(n, i.categories)) : (e.beginCreate(), Fu(n)), t.hidden = !1;
}
s(Mf, "openWallCriteriaMappingEditor");
function vl({ controller: e, creationSection: t, categoryList: n }) {
  t.hidden = !0, e.cancelEdit(), Fu(n);
}
s(vl, "hideWallCriteriaMappingEditor");
const xf = zs;
function NL({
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
    editCriteriaButton: S,
    removeButton: v,
    creationSection: T,
    categoryList: k,
    saveMappingButton: C,
    cancelMappingButton: I
  } = o;
  let { state: A, selectedMappingId: x } = r.snapshot();
  const D = /* @__PURE__ */ s(() => {
    ({ state: A, selectedMappingId: x } = r.snapshot()), xL(g, A, a, x, { categoryOrder: l }), x = g.value, r.selectMapping(x), OL(f, A), _L({ switcher: h, emptyState: m, state: A }), Of({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: v,
      actionsMenu: E,
      state: A
    }), T.hidden || vl({ controller: r, creationSection: T, categoryList: k });
  }, "refresh");
  u.addEventListener("click", async () => {
    const $ = bl(t, n);
    await r.setBase($), D();
  }), d.addEventListener("click", () => {
    Mf({ controller: r, creationSection: T, categoryList: k });
  }), I.addEventListener("click", () => {
    vl({ controller: r, creationSection: T, categoryList: k });
  }), C.addEventListener("click", async () => {
    var $, U;
    try {
      const R = ep(k), j = bl(t, n);
      await r.saveMapping({ categories: R, config: j }), vl({ controller: r, creationSection: T, categoryList: k }), D();
    } catch (R) {
      (U = ($ = ui.notifications) == null ? void 0 : $.error) == null || U.call($, (R == null ? void 0 : R.message) ?? "Unable to save wall criteria mapping.");
    }
  }), g.addEventListener("change", () => {
    ({ selectedMappingId: x } = r.selectMapping(g.value)), Of({
      mappingSelect: g,
      applyButton: y,
      updateButton: b,
      editCriteriaButton: S,
      removeButton: v,
      actionsMenu: E,
      state: A
    });
  }), y.addEventListener("click", async () => {
    if (!x) return;
    const $ = r.getSelectedConfig();
    $ && (wL(t, $), await r.persistSelectedMapping());
  }), b.addEventListener("click", async () => {
    var $, U;
    try {
      const R = bl(t, n);
      await r.updateSelected(R), D();
    } catch (R) {
      (U = ($ = ui.notifications) == null ? void 0 : $.error) == null || U.call($, (R == null ? void 0 : R.message) ?? "Unable to update wall criteria state.");
    }
  }), S.addEventListener("click", () => {
    if (!x || x === xf) return;
    const $ = r.beginEdit(x);
    $ && (kL({ app: e, fieldset: i, registry: c }), Mf({ controller: r, creationSection: T, categoryList: k, mapping: $ }));
  }), v.addEventListener("click", async () => {
    !x || x === xf || (await r.removeSelected(), D());
  }), D(), (F = e.setPosition) == null || F.call(e, { height: "auto" });
}
s(NL, "bindWallCriteriaPanelActions");
const DL = "eidolon-wall-criteria", PL = "eidolon-wall-criteria-main-switcher", FL = zs, _f = /* @__PURE__ */ new WeakMap(), vp = P("wall-criteria.controls");
function $L() {
  Hooks.on("renderWallConfig", RL);
}
s($L, "registerWallCriteriaControls");
function RL(e, t) {
  const n = he(t);
  if (n && (n.querySelectorAll(`.${DL}, .${PL}`).forEach((i) => i.remove()), !!Oo()))
    try {
      HL(e, n);
    } catch (i) {
      vp.error("Failed to enhance WallConfig UI.", i);
    }
}
s(RL, "handleWallConfigRender");
function HL(e, t) {
  var q;
  const n = (e == null ? void 0 : e.form) instanceof HTMLFormElement ? e.form : t instanceof HTMLFormElement ? t : ((q = t == null ? void 0 : t.closest) == null ? void 0 : q.call(t, "form")) ?? t.querySelector("form");
  if (!(n instanceof HTMLFormElement)) return;
  const i = BL(e);
  if (!i) return;
  const o = qL(i) ?? i, a = (o == null ? void 0 : o.parent) ?? null, l = a ? Fh(a) : [], c = l.filter(
    (B) => Array.isArray(B == null ? void 0 : B.values) && B.values.length > 0
  ), u = ML(l), d = l.map((B) => typeof (B == null ? void 0 : B.id) == "string" ? B.id : null).filter(Boolean), f = a ? Ae(a) : [];
  let h = Eg(o);
  const m = vT(h, f);
  JSON.stringify(m) !== JSON.stringify(h) && (h = m, Sg(o, m).catch((B) => {
    vp.warn("Failed to persist migrated wall criteria keys.", { error: B });
  }));
  const {
    fieldset: g,
    switcherRegion: y,
    setBaseButton: E,
    createButton: b,
    statusLine: S,
    switcher: v,
    switcherEmptyState: T,
    mappingSelect: k,
    applyButton: C,
    actionsMenu: I,
    updateButton: A,
    editCriteriaButton: x,
    removeButton: D,
    creationSection: F,
    categoryList: $,
    saveMappingButton: U,
    cancelMappingButton: R
  } = AL({ app: e, activeWall: o, categoriesRaw: l, categoriesWithValues: c }), j = UL(t);
  if (!j) return;
  j.appendChild(y), g.hidden = !0, IL({ app: e, fieldset: g, homeContainer: j, registry: _f });
  const G = CL({
    wallDocument: o,
    initialState: h,
    baseSelectValue: FL
  });
  NL({
    app: e,
    form: n,
    activeWall: o,
    fieldset: g,
    controller: G,
    elements: {
      setBaseButton: E,
      createButton: b,
      statusLine: S,
      switcher: v,
      switcherEmptyState: T,
      mappingSelect: k,
      applyButton: C,
      actionsMenu: I,
      updateButton: A,
      editCriteriaButton: x,
      removeButton: D,
      creationSection: F,
      categoryList: $,
      saveMappingButton: U,
      cancelMappingButton: R
    },
    categoryNameLookup: u,
    categoryOrder: d,
    managerDialogs: _f
  });
}
s(HL, "enhanceWallConfig");
function BL(e) {
  var n;
  const t = (e == null ? void 0 : e.document) ?? ((n = e == null ? void 0 : e.object) == null ? void 0 : n.document) ?? (e == null ? void 0 : e.object) ?? null;
  return !(t != null && t.isEmbedded) || t.documentName !== "Wall" ? null : t;
}
s(BL, "getWallDocument");
function qL(e) {
  return Kg(e, "walls");
}
s(qL, "getPersistedWallDocument");
function UL(e) {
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
s(UL, "findMountPoint$1");
const jL = P("wall-criteria"), VL = ge("wall-criteria", { logger: jL });
function WL() {
  return VL.run(() => {
    $L();
  });
}
s(WL, "registerWallCriteriaHooks");
WL();
const Ec = /* @__PURE__ */ new Map();
let Sc = !1;
const ka = P("socket");
function Hu(e, t) {
  Ec.has(e) && ka.warn("Socket handler already registered; overwriting.", { type: e }), Ec.set(e, t);
}
s(Hu, "registerSocketHandler");
function Tc(e, t) {
  if (!Sc) {
    ka.error("Socket not initialized. Call initializeSocket() first.", { type: e });
    return;
  }
  game.socket.emit(`module.${_}`, { type: e, payload: t });
}
s(Tc, "emitSocket");
function GL() {
  Sc || (game.socket.on(`module.${_}`, (e) => {
    const { type: t, payload: n } = e ?? {}, i = Ec.get(t);
    i ? i(n) : ka.warn("No socket handler for message type.", { type: t });
  }), Sc = !0, ka.info("Socket initialized.", { channel: `module.${_}` }));
}
s(GL, "initializeSocket");
const Ep = "tween", Sp = "tween-sequence", Cc = "tween-sequence-cancel", ae = Object.freeze({
  ABORT: "abort",
  CONTINUE: "continue"
}), Ln = Object.freeze({
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  FAILED: "failed"
}), st = Object.freeze({
  BEFORE_ALL: "beforeAll",
  BEFORE_STEP: "before",
  ENTRY: "entry",
  AFTER_STEP: "after",
  RUNTIME: "runtime",
  VALIDATION: "validation",
  AWAIT: "await",
  EMIT: "emit",
  PARALLEL: "parallel"
}), Aa = /* @__PURE__ */ new Map(), zL = P("tween.registry");
function mt({ type: e, execute: t, validate: n }) {
  Aa.has(e) && zL.warn("Tween type already registered; overwriting.", { type: e }), Aa.set(e, { type: e, execute: t, validate: n ?? (() => {
  }) });
}
s(mt, "registerTweenType");
function gr(e) {
  return Aa.get(e);
}
s(gr, "getTweenType");
function YL(e, t = {}) {
  const n = gr(e);
  if (!n)
    throw new Error(`Unknown tween type: "${e}".`);
  return n.validate(t ?? {}), n;
}
s(YL, "validateTweenEntry");
function wc() {
  return [...Aa.keys()];
}
s(wc, "listTweenTypes");
const Ni = {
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
  easeInBounce: /* @__PURE__ */ s((e) => 1 - Ni.easeOutBounce(1 - e), "easeInBounce"),
  easeInOutBounce: /* @__PURE__ */ s((e) => e < 0.5 ? (1 - Ni.easeOutBounce(1 - 2 * e)) / 2 : (1 + Ni.easeOutBounce(2 * e - 1)) / 2, "easeInOutBounce"),
  easeInElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : -Math.pow(2, 10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI), "easeInElastic"),
  easeOutElastic: /* @__PURE__ */ s((e) => e === 0 || e === 1 ? e : Math.pow(2, -10 * e) * Math.sin((e - 0.1) * 5 * Math.PI) + 1, "easeOutElastic")
};
function Re(e) {
  if (e && Ni[e])
    return Ni[e];
  const t = foundry.canvas.animation.CanvasAnimation;
  return {
    linear: t.easeLinear,
    easeInOutCosine: t.easeInOutCosine
  }[e] ?? t.easeInOutCosine;
}
s(Re, "resolveEasing");
function Bu() {
  return ["linear", "easeInOutCosine", ...Object.keys(Ni)];
}
s(Bu, "listEasingNames");
function Oa(e) {
  return e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4;
}
s(Oa, "srgbToLinear");
function Di(e) {
  return e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
}
s(Di, "linearToSrgb");
function Nf(e, t, n) {
  const i = 0.4122214708 * e + 0.5363325363 * t + 0.0514459929 * n, r = 0.2119034982 * e + 0.6806995451 * t + 0.1073969566 * n, o = 0.0883024619 * e + 0.2817188376 * t + 0.6299787005 * n, a = Math.cbrt(i), l = Math.cbrt(r), c = Math.cbrt(o);
  return [
    0.2104542553 * a + 0.793617785 * l - 0.0040720468 * c,
    1.9779984951 * a - 2.428592205 * l + 0.4505937099 * c,
    0.0259040371 * a + 0.7827717662 * l - 0.808675766 * c
  ];
}
s(Nf, "linearRgbToOklab");
function KL(e, t, n) {
  const i = (e + 0.3963377774 * t + 0.2158037573 * n) ** 3, r = (e - 0.1055613458 * t - 0.0638541728 * n) ** 3, o = (e - 0.0894841775 * t - 1.291485548 * n) ** 3;
  return [
    4.0767416621 * i - 3.3077115913 * r + 0.2309699292 * o,
    -1.2684380046 * i + 2.6097574011 * r - 0.3413193965 * o,
    -0.0041960863 * i - 0.7034186147 * r + 1.707614701 * o
  ];
}
s(KL, "oklabToLinearRgb");
function Ma(e) {
  return [e.r, e.g, e.b];
}
s(Ma, "colorToRgb");
function Tp(e, t, n) {
  const i = /* @__PURE__ */ s((o) => Math.max(0, Math.min(1, o)), "clamp"), r = /* @__PURE__ */ s((o) => Math.round(i(o) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${r(e)}${r(t)}${r(n)}`;
}
s(Tp, "rgbToHex");
function JL(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const i = foundry.utils.Color, [r, o, a] = e.hsl, [l, c, u] = t.hsl, d = (l - r + 0.5) % 1 - 0.5, f = (r + d * n + 1) % 1, h = o + (c - o) * n, m = a + (u - a) * n;
  return i.fromHSL([f, h, m]).toHTML();
}
s(JL, "interpolateHsl");
function XL(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Ma(e).map(Oa), [a, l, c] = Ma(t).map(Oa), u = Di(i + (a - i) * n), d = Di(r + (l - r) * n), f = Di(o + (c - o) * n);
  return Tp(u, d, f);
}
s(XL, "interpolateRgb");
function QL(e, t, n) {
  if (n <= 0) return e.toHTML();
  if (n >= 1) return t.toHTML();
  const [i, r, o] = Ma(e).map(Oa), [a, l, c] = Ma(t).map(Oa), [u, d, f] = Nf(i, r, o), [h, m, g] = Nf(a, l, c), y = 0.02, E = Math.sqrt(d * d + f * f), b = Math.sqrt(m * m + g * g);
  let S, v, T;
  if (E < y || b < y)
    S = u + (h - u) * n, v = d + (m - d) * n, T = f + (g - f) * n;
  else {
    const A = Math.atan2(f, d);
    let D = Math.atan2(g, m) - A;
    D > Math.PI && (D -= 2 * Math.PI), D < -Math.PI && (D += 2 * Math.PI), S = u + (h - u) * n;
    const F = E + (b - E) * n, $ = A + D * n;
    v = F * Math.cos($), T = F * Math.sin($);
  }
  const [k, C, I] = KL(S, v, T);
  return Tp(Di(k), Di(C), Di(I));
}
s(QL, "interpolateOklch");
const Lc = {
  hsl: JL,
  rgb: XL,
  oklch: QL
};
function qu(e = "hsl") {
  return Lc[e] ?? Lc.hsl;
}
s(qu, "getInterpolator");
function er() {
  return Object.keys(Lc);
}
s(er, "listInterpolationModes");
const Df = P("tween.executor.light-color");
function ZL(e) {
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
  if (e.mode && !er().includes(e.mode))
    throw new Error(
      `light-color tween: unknown mode "${e.mode}". Available: ${er().join(", ")}`
    );
}
s(ZL, "validate$7");
async function eI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, toAlpha: a, mode: l = "oklch" } = e, c = Array.isArray(r) ? r : [r];
  if (c.length === 0)
    return Df.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: u = 2e3,
    easing: d = "easeInOutCosine",
    commit: f = !0,
    startEpochMS: h = null,
    signal: m = null
  } = t, g = Re(d), y = o != null, E = a != null, b = y ? qu(l) : null, S = y ? i.fromString(o) : null;
  if (y && !S.valid) throw new Error(`light-color tween: invalid target color "${o}".`);
  async function v(k) {
    var j, G;
    if (m != null && m.aborted) return !1;
    const C = await fromUuid(k);
    if (!C) return !1;
    const I = C.object;
    if (!I) return !1;
    let A;
    if (y) {
      const q = (j = C.config) == null ? void 0 : j.color;
      q != null && q.valid || Df.warn("Source color invalid; using white.", { id: k }), A = q != null && q.valid ? q : i.fromString("#ffffff");
    }
    const x = E ? ((G = C._source.config) == null ? void 0 : G.alpha) ?? 0.5 : null, D = { t: 0 }, F = `ambient-hue-tween:${k}`;
    n.terminateAnimation(F), m && m.addEventListener("abort", () => {
      n.terminateAnimation(F);
    }, { once: !0 });
    const $ = typeof h == "number" ? Math.max(0, Math.min(u, Date.now() - h)) : 0, U = /* @__PURE__ */ s((q) => {
      const B = {};
      y && (B.color = b(A, S, q)), E && (B.alpha = x + (a - x) * q), C.updateSource({ config: B }), I.initializeLightSource();
    }, "applyFrame");
    $ > 0 && (D.t = $ / u, U(D.t));
    const R = await n.animate(
      [{ parent: D, attribute: "t", to: 1 }],
      {
        name: F,
        duration: u,
        easing: g,
        time: $,
        ontick: /* @__PURE__ */ s(() => U(D.t), "ontick")
      }
    );
    if (R !== !1) {
      if (m != null && m.aborted) return !1;
      const q = {};
      y && (q.color = S.toHTML()), E && (q.alpha = a), C.updateSource({ config: q }), I.initializeLightSource();
    }
    if (f && R !== !1 && C.canUserModify(game.user, "update")) {
      if (m != null && m.aborted) return !1;
      const q = {}, B = {};
      y && (q.color = A.toHTML(), B["config.color"] = S.toHTML()), E && (q.alpha = x, B["config.alpha"] = a), C.updateSource({ config: q }), await C.update(B);
    }
    return R !== !1;
  }
  return s(v, "animateOne"), (await Promise.all(c.map(v))).every(Boolean);
}
s(eI, "execute$7");
function tI() {
  mt({ type: "light-color", execute: eI, validate: ZL });
}
s(tI, "registerLightColorTween");
const nI = P("tween.executor.light-state"), Xt = /* @__PURE__ */ new WeakMap();
function iI(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("light-state tween: 'uuid' is required (string or array of AmbientLight document UUIDs).");
  if (typeof e.enabled != "boolean")
    throw new Error("light-state tween: 'enabled' (boolean) is required.");
}
s(iI, "validate$6");
async function rI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, enabled: r } = e, o = Array.isArray(i) ? i : [i];
  if (o.length === 0)
    return nI.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: a = 2e3,
    easing: l = "easeInOutCosine",
    commit: c = !0,
    startEpochMS: u = null,
    signal: d = null
  } = t, f = Re(l);
  async function h(g) {
    var C, I, A, x;
    if (d != null && d.aborted) return !1;
    const y = await fromUuid(g);
    if (!y) return !1;
    const E = y.object;
    if (!E) return !1;
    const b = `ambient-state-tween:${g}`;
    n.terminateAnimation(b), d && d.addEventListener("abort", () => {
      n.terminateAnimation(b);
    }, { once: !0 });
    const S = Xt.get(y) ?? {
      hidden: y._source.hidden,
      alpha: ((C = y._source.config) == null ? void 0 : C.alpha) ?? 0.5
    };
    if (Xt.set(y, S), N(`light-state START ${r ? "ON" : "OFF"} | snap: ${JSON.stringify(S)} | _source.hidden=${y._source.hidden}, _source.config.alpha=${(I = y._source.config) == null ? void 0 : I.alpha}`), r && !S.hidden || !r && S.hidden)
      return Xt.delete(y), !0;
    const v = S.alpha, T = typeof u == "number" ? Math.max(0, Math.min(a, Date.now() - u)) : 0, k = /* @__PURE__ */ s((D) => {
      y.updateSource({ config: { alpha: D } }), E.initializeLightSource();
    }, "applyAlpha");
    if (r) {
      y.updateSource({ hidden: !1, config: { alpha: 0 } }), E.initializeLightSource(), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
      const D = { t: 0 };
      T > 0 && (D.t = T / a, k(v * D.t));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: T,
          ontick: /* @__PURE__ */ s(() => k(v * D.t), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (y.updateSource({ hidden: !0, config: { alpha: v } }), await y.update({ hidden: !1 }), N(`light-state FADE-IN committed. _source.hidden=${y._source.hidden}, _source.config.alpha=${(A = y._source.config) == null ? void 0 : A.alpha}`), Xt.delete(y)) : F === !1 || Xt.delete(y), F !== !1;
    } else {
      y.updateSource({ hidden: !1, config: { alpha: S.alpha } }), E.initializeLightSource();
      const D = { t: 0 };
      T > 0 && (D.t = T / a, k(v * (1 - D.t)));
      const F = await n.animate(
        [{ parent: D, attribute: "t", to: 1 }],
        {
          name: b,
          duration: a,
          easing: f,
          time: T,
          ontick: /* @__PURE__ */ s(() => k(v * (1 - D.t)), "ontick")
        }
      );
      return F !== !1 && !(d != null && d.aborted) && c && y.canUserModify(game.user, "update") ? (await y.update({ hidden: !0 }), y.updateSource({ config: { alpha: v } }), E.initializeLightSource(), N(`light-state FADE-OUT committed+restored. _source.hidden=${y._source.hidden}, _source.config.alpha=${(x = y._source.config) == null ? void 0 : x.alpha}`), Xt.delete(y)) : F === !1 || (y.updateSource({ hidden: !0, config: { alpha: v } }), E.initializeLightSource(), Xt.delete(y)), F !== !1;
    }
  }
  return s(h, "animateOne"), (await Promise.all(o.map(h))).every(Boolean);
}
s(rI, "execute$6");
function oI() {
  mt({ type: "light-state", execute: rI, validate: iI });
}
s(oI, "registerLightStateTween");
const Pf = P("tween.executor.tile-prop");
function Ys(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-prop tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("tile-prop tween: 'attribute' (string) is required — dot-path to a numeric property (e.g. 'alpha', 'rotation').");
  if (typeof e.value != "number")
    throw new Error("tile-prop tween: 'value' (number) is required — the target value to animate to.");
}
s(Ys, "validate$5");
async function Ks(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, attribute: r, value: o } = e, a = Array.isArray(i) ? i : [i];
  if (a.length === 0)
    return Pf.warn("Empty uuid array; nothing to animate."), !0;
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
    const S = foundry.utils.getProperty(E._source, r);
    if (typeof S != "number")
      return Pf.warn("Source value is not numeric; skipping.", {
        id: y,
        attribute: r,
        sourceType: typeof S
      }), !1;
    const v = `tile-prop-tween:${r}:${y}`;
    n.terminateAnimation(v), f && f.addEventListener("abort", () => {
      n.terminateAnimation(v);
    }, { once: !0 });
    const T = typeof d == "number" ? Math.max(0, Math.min(l, Date.now() - d)) : 0, k = /* @__PURE__ */ s((A) => {
      const x = S + (o - S) * A;
      E.updateSource(foundry.utils.expandObject({ [r]: x })), b.refresh();
    }, "applyFrame"), C = { t: 0 };
    T > 0 && (C.t = T / l, k(C.t));
    const I = await n.animate(
      [{ parent: C, attribute: "t", to: 1 }],
      {
        name: v,
        duration: l,
        easing: h,
        time: T,
        ontick: /* @__PURE__ */ s(() => k(C.t), "ontick")
      }
    );
    if (I !== !1) {
      if (f != null && f.aborted) return !1;
      E.updateSource(foundry.utils.expandObject({ [r]: o })), b.refresh();
    }
    if (u && I !== !1 && E.canUserModify(game.user, "update")) {
      if (f != null && f.aborted) return !1;
      E.updateSource(foundry.utils.expandObject({ [r]: S })), await E.update({ [r]: o });
    }
    return I !== !1;
  }
  return s(m, "animateOne"), (await Promise.all(a.map(m))).every(Boolean);
}
s(Ks, "execute$5");
function aI() {
  mt({ type: "tile-prop", execute: Ks, validate: Ys });
}
s(aI, "registerTilePropTween");
const Ff = P("tween.executor.particles-prop");
function sI(e) {
  if (!e.attribute || typeof e.attribute != "string")
    throw new Error("particles-prop tween: 'attribute' (string) is required — property name on canvas.particleeffects (e.g. 'alpha').");
  if (typeof e.value != "number")
    throw new Error("particles-prop tween: 'value' (number) is required — the target value to animate to.");
}
s(sI, "validate$4");
async function lI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { attribute: i, value: r } = e, {
    durationMS: o = 2e3,
    easing: a = "easeInOutCosine",
    startEpochMS: l = null,
    signal: c = null
  } = t, u = canvas.particleeffects;
  if (!u)
    return Ff.warn("canvas.particleeffects not available."), !1;
  const d = u[i];
  if (typeof d != "number")
    return Ff.warn("Current particle property value is not numeric; skipping.", {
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
s(lI, "execute$4");
function cI() {
  mt({ type: "particles-prop", execute: lI, validate: sI });
}
s(cI, "registerParticlesPropTween");
function Uu(e) {
  if (!e || typeof e != "object")
    throw new Error("Sequence JSON: data must be an object.");
  if (!Array.isArray(e.timeline))
    throw new Error("Sequence JSON: 'timeline' must be an array.");
  if (e.name != null && typeof e.name != "string")
    throw new Error("Sequence JSON: 'name' must be a string.");
  if (e.errorPolicy != null && e.errorPolicy !== ae.ABORT && e.errorPolicy !== ae.CONTINUE)
    throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
  Cp(e.timeline, "timeline", 0);
}
s(Uu, "validateSequenceJSON");
function Cp(e, t, n = 0) {
  for (let i = 0; i < e.length; i++) {
    const r = e[i], o = `${t}[${i}]`;
    if (Array.isArray(r)) {
      uI(r, o);
      continue;
    }
    if (typeof r != "object")
      throw new Error(`Sequence JSON: ${o} must be a step array or an object.`);
    if (r.delay !== void 0) {
      dI(r, o);
      continue;
    }
    if (r.await !== void 0) {
      fI(r, o);
      continue;
    }
    if (r.emit !== void 0) {
      mI(r, o);
      continue;
    }
    if (r.parallel !== void 0) {
      hI(r.parallel, o, n);
      continue;
    }
    throw new Error(`Sequence JSON: ${o} is not a recognized segment (step array, delay, await, emit, or parallel).`);
  }
}
s(Cp, "validateSegmentsJSON");
function uI(e, t) {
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
s(uI, "validateStepSegmentJSON");
function dI(e, t) {
  if (typeof e.delay != "number" || e.delay < 0)
    throw new Error(`Sequence JSON: ${t}.delay must be a non-negative number.`);
}
s(dI, "validateDelaySegmentJSON");
function fI(e, t) {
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
s(fI, "validateAwaitSegmentJSON");
function mI(e, t) {
  if (typeof e.emit != "string" || !e.emit)
    throw new Error(`Sequence JSON: ${t}.emit must be a non-empty string.`);
}
s(mI, "validateEmitSegmentJSON");
function hI(e, t, n) {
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
    Cp(a, `${t}.parallel.branches[${o}]`, n + 1);
  }
}
s(hI, "validateParallelSegmentJSON");
function wp(e) {
  Uu(e), Lp(e.timeline, "timeline");
}
s(wp, "validateSequenceSemantics");
function Lp(e, t) {
  for (let n = 0; n < e.length; n++) {
    const i = e[n], r = `${t}[${n}]`;
    if (Array.isArray(i))
      for (let o = 0; o < i.length; o++) {
        const a = i[o];
        try {
          YL(a.type, a.params ?? {});
        } catch (l) {
          throw new Error(`Sequence JSON: ${r}[${o}] failed semantic validation: ${l.message}`);
        }
      }
    else if (i.parallel)
      for (let o = 0; o < i.parallel.branches.length; o++)
        Lp(i.parallel.branches[o], `${r}.parallel.branches[${o}]`);
  }
}
s(Lp, "validateSegmentsSemantics");
var rn, Kr, Jr, Xr, Qr, Zr, Ri;
const kd = class kd {
  /**
   * @param {AbortController} controller
   */
  constructor(t) {
    O(this, rn);
    O(this, Kr);
    O(this, Jr);
    O(this, Xr);
    O(this, Qr);
    O(this, Zr, !1);
    O(this, Ri, null);
    L(this, rn, t), L(this, Xr, new Promise((n) => {
      L(this, Kr, n);
    })), L(this, Qr, new Promise((n) => {
      L(this, Jr, n);
    }));
  }
  /** @returns {Promise<boolean>} Resolves true (completed) or false (cancelled/failed). */
  get finished() {
    return p(this, Xr);
  }
  /** @returns {Promise<{status: string, [k: string]: unknown}>} */
  get result() {
    return p(this, Qr);
  }
  /** @returns {boolean} */
  get cancelled() {
    return p(this, rn).signal.aborted;
  }
  /** @returns {AbortSignal} */
  get signal() {
    return p(this, rn).signal;
  }
  /** @returns {string} */
  get status() {
    return p(this, Ri) ? p(this, Ri).status : this.cancelled ? "cancelled" : "running";
  }
  /** Abort the timeline, triggering onCancel callbacks. */
  cancel(t = "cancelled") {
    p(this, rn).signal.aborted || p(this, rn).abort(t);
  }
  /**
   * Called internally by the execution engine when the timeline finishes.
   * @param {boolean} completed - true if all steps ran, false if cancelled
   */
  _resolve(t) {
    if (p(this, Zr)) return;
    L(this, Zr, !0);
    const n = typeof t == "boolean" ? { status: t ? "completed" : "cancelled" } : t ?? { status: "cancelled" };
    L(this, Ri, n), p(this, Kr).call(this, n.status === "completed"), p(this, Jr).call(this, n);
  }
};
rn = new WeakMap(), Kr = new WeakMap(), Jr = new WeakMap(), Xr = new WeakMap(), Qr = new WeakMap(), Zr = new WeakMap(), Ri = new WeakMap(), s(kd, "TimelineHandle");
let Ic = kd;
var Gn, Hi, zn;
const Ad = class Ad {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    O(this, Gn, /* @__PURE__ */ new Map());
    /** @type {Set<string>} Signals that have been emitted (sticky) */
    O(this, Hi, /* @__PURE__ */ new Set());
    O(this, zn, !1);
  }
  /**
   * Subscribe to a named signal.
   * @param {string} signal
   * @param {Function} listener
   * @returns {() => void} Unsubscribe function
   */
  on(t, n) {
    if (p(this, zn)) return () => {
    };
    let i = p(this, Gn).get(t);
    return i || (i = /* @__PURE__ */ new Set(), p(this, Gn).set(t, i)), i.add(n), () => i.delete(n);
  }
  /**
   * Fire a named signal synchronously. All registered listeners are invoked.
   * The signal is recorded so that future waitFor() calls resolve immediately.
   * @param {string} signal
   */
  emit(t) {
    if (p(this, zn)) return;
    p(this, Hi).add(t);
    const n = p(this, Gn).get(t);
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
    return p(this, zn) ? Promise.reject(new Error("EventBus destroyed")) : p(this, Hi).has(t) ? Promise.resolve() : new Promise((i, r) => {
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
    L(this, zn, !0), p(this, Gn).clear(), p(this, Hi).clear();
  }
};
Gn = new WeakMap(), Hi = new WeakMap(), zn = new WeakMap(), s(Ad, "EventBus");
let kc = Ad;
var we, on, eo, to;
const Od = class Od {
  constructor(t) {
    O(this, we);
    O(this, on, []);
    O(this, eo, null);
    O(this, to, null);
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
    return p(this, on).push({ type: t, params: n, opts: i ?? {}, detach: !1 }), this;
  }
  /**
   * Mark the last entry as fire-and-forget.
   * @returns {StepBuilder}
   */
  detach() {
    if (p(this, on).length === 0)
      throw new Error("StepBuilder.detach(): no entry to detach.");
    return p(this, on)[p(this, on).length - 1].detach = !0, this;
  }
  /**
   * Callback invoked before this step's tweens start.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  before(t) {
    return L(this, eo, t), this;
  }
  /**
   * Callback invoked after this step's awaited tweens complete.
   * @param {Function} fn
   * @returns {StepBuilder}
   */
  after(t) {
    return L(this, to, t), this;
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
      entries: p(this, on),
      before: p(this, eo),
      after: p(this, to)
    };
  }
};
we = new WeakMap(), on = new WeakMap(), eo = new WeakMap(), to = new WeakMap(), s(Od, "StepBuilder");
let Ac = Od;
const Ip = /* @__PURE__ */ new Map();
function Js(e, t) {
  Ip.set(e, t);
}
s(Js, "registerAwaitProvider");
function kp(e, t) {
  const n = Ip.get(e.event);
  return n ? n(e, t) : Promise.reject(new Error(`Unknown await event type: "${e.event}"`));
}
s(kp, "createAwaitPromise");
Js("signal", (e, t) => e.name ? t.eventBus.waitFor(e.name, t.signal) : Promise.reject(new Error('await signal: "name" is required')));
Js("click", (e, t) => new Promise((n, i) => {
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
Js("keypress", (e, t) => new Promise((n, i) => {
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
function gI({
  entry: e,
  ctx: t,
  stepIndex: n,
  cumulativeOffsetMS: i,
  failedOutcome: r
}) {
  const o = gr(e.type);
  if (!o)
    return {
      failure: r(
        new Error(`TweenTimeline: unknown tween type "${e.type}"`),
        st.ENTRY,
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
      st.ENTRY,
      n,
      e.type
    )
  } : { ok: !0 }).catch((u) => ({
    ok: !1,
    failure: r(u, st.ENTRY, n, e.type)
  })), durationMS: l };
}
s(gI, "createTimelineEntryPromise");
function Ke(e) {
  let t;
  return typeof e == "string" ? t = e : e instanceof Error && (t = e.message), {
    status: Ln.CANCELLED,
    ...t ? { reason: t } : {}
  };
}
s(Ke, "cancelledTimelineOutcome");
function Nn(e, t, n, i) {
  const r = e instanceof Error ? e : new Error(String(e));
  return {
    status: Ln.FAILED,
    error: r,
    phase: t,
    ...typeof n == "number" ? { stepIndex: n } : {},
    ...i ? { entryType: i } : {}
  };
}
s(Nn, "failedTimelineOutcome");
function $f(e) {
  e.length !== 0 && Promise.allSettled(e).catch(() => {
  });
}
s($f, "drainDetachedTimelinePromises");
const pI = P("tween.timeline.hooks");
async function yI(e, t, n, { errorPolicy: i = ae.ABORT } = {}) {
  if (!e) return null;
  try {
    return await e(), null;
  } catch (r) {
    const o = Nn(r, t, n ?? void 0);
    return i === ae.CONTINUE && pI.warn("Timeline hook failed.", { phase: t, stepIndex: n ?? null, error: r }), o;
  }
}
s(yI, "runTimelineHook");
function bI({
  segment: e,
  ctx: t,
  parentOffsetMS: n = 0,
  errorPolicy: i = ae.ABORT,
  executeSegments: r
}) {
  const { branches: o, join: a, overflow: l } = e, c = o.length, u = a === "all" ? c : a === "any" ? 1 : a, d = o.map(() => vI(t.signal));
  let f = 0, h = 0;
  const m = new Array(c).fill(null);
  let g;
  return new Promise((y) => {
    let E = !1;
    const b = /* @__PURE__ */ s(() => {
      if (E) return;
      if (f >= u) {
        E = !0, S(), y(null);
        return;
      }
      const v = c - f - h;
      if (f + v >= u) return;
      E = !0, S();
      const T = SI(u, f, h);
      i === ae.ABORT ? y(T) : (t.errors.push(T), t.errors.push(...TI(m)), y(null));
    }, "checkJoin"), S = /* @__PURE__ */ s(() => {
      l === "cancel" && CI(d, m), wI(t.detachedPromises, g, m);
    }, "applyOverflow");
    if (g = o.map((v, T) => {
      const k = EI(t, d[T].signal, n);
      return r(v, k).then((C) => {
        C ? (m[T] = C, (C.status !== Ln.CANCELLED || !d[T].signal.aborted) && h++) : (m[T] = { status: Ln.COMPLETED }, f++), b();
      });
    }), t.signal.aborted) {
      E = !0, y(Ke(t.signal.reason));
      return;
    }
    t.signal.addEventListener("abort", () => {
      E || (E = !0, y(Ke(t.signal.reason)));
    }, { once: !0 });
  });
}
s(bI, "executeParallelTimelineSegment");
function vI(e) {
  const t = new AbortController();
  return e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 }), t;
}
s(vI, "createBranchAbortController");
function EI(e, t, n) {
  return {
    signal: t,
    commit: e.commit,
    startEpochMS: e.startEpochMS + n,
    eventBus: e.eventBus,
    errors: e.errors,
    detachedPromises: e.detachedPromises
  };
}
s(EI, "createBranchContext");
function SI(e, t, n) {
  return Nn(
    new Error(
      `parallel: join target ${e} impossible (${t} completed, ${n} failed)`
    ),
    st.PARALLEL
  );
}
s(SI, "buildImpossibleJoinFailure");
function TI(e) {
  return e.filter((t) => t && t.status === Ln.FAILED);
}
s(TI, "getFailedBranchResults");
function CI(e, t) {
  for (let n = 0; n < e.length; n++)
    !t[n] && !e[n].signal.aborted && e[n].abort("overflow-cancel");
}
s(CI, "abortUnfinishedBranches");
function wI(e, t, n) {
  for (let i = 0; i < n.length; i++)
    n[i] || e.push(t[i]);
}
s(wI, "detachUnfinishedBranches");
function Rf(e, t) {
  return e <= 0 ? Promise.resolve() : new Promise((n, i) => {
    if (t.aborted) return i(t.reason);
    const r = setTimeout(n, e);
    t.addEventListener("abort", () => {
      clearTimeout(r), i(t.reason);
    }, { once: !0 });
  });
}
s(Rf, "cancellableDelay");
function LI(e, t) {
  return e.length === 0 ? Promise.resolve([]) : t.aborted ? Promise.resolve(null) : new Promise((n, i) => {
    const r = /* @__PURE__ */ s(() => n(null), "onAbort");
    t.addEventListener("abort", r, { once: !0 }), Promise.all(e).then((o) => {
      t.removeEventListener("abort", r), n(o);
    }).catch((o) => {
      t.removeEventListener("abort", r), i(o);
    });
  });
}
s(LI, "waitForStepPromises");
const El = P("tween.timeline");
var no, Le, io, fe, Mc, Ap, Op, Mp, xp, _p, aa;
const Md = class Md {
  constructor({ segments: t, errorPolicy: n = ae.ABORT, beforeAll: i = null } = {}) {
    O(this, fe);
    O(this, no);
    O(this, Le);
    O(this, io);
    L(this, no, Array.isArray(t) ? t : []), L(this, Le, n), L(this, io, i);
  }
  /**
   * @param {import("./TimelineHandle.js").TimelineHandle} handle
   * @param {object} ctx Shared execution context.
   * @returns {Promise<object>}
   */
  async execute(t, n) {
    try {
      if (n.signal.aborted) return Ke(n.signal.reason);
      const i = await M(this, fe, aa).call(this, p(this, io), st.BEFORE_ALL, null);
      if (i) {
        if (p(this, Le) === ae.ABORT) return i;
        n.errors.push(i);
      }
      const r = await M(this, fe, Mc).call(this, p(this, no), n);
      if (r)
        return $f(n.detachedPromises), r;
      if (!n.signal.aborted) {
        const o = await Promise.allSettled(n.detachedPromises);
        for (const a of o)
          if (a.status === "rejected") {
            const l = Nn(a.reason, st.ENTRY);
            if (p(this, Le) === ae.ABORT) return l;
            n.errors.push(l);
          }
      }
      return n.signal.aborted ? Ke(n.signal.reason) : {
        status: Ln.COMPLETED,
        ...n.errors.length > 0 ? { errors: n.errors } : {}
      };
    } catch (i) {
      return $f(n.detachedPromises), n.signal.aborted ? Ke(n.signal.reason) : (El.error("Timeline execution failed.", i), Nn(i, st.RUNTIME));
    }
  }
};
no = new WeakMap(), Le = new WeakMap(), io = new WeakMap(), fe = new WeakSet(), Mc = /* @__PURE__ */ s(async function(t, n) {
  let i = -1, r = 0;
  for (const o of t) {
    if (n.signal.aborted) return Ke(n.signal.reason);
    if (o.kind === "delay") {
      const l = await M(this, fe, Ap).call(this, o, n);
      if (l) return l;
      r += o.ms;
      continue;
    }
    if (o.kind === "await") {
      const l = await M(this, fe, Op).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "emit") {
      const l = M(this, fe, Mp).call(this, o, n);
      if (l) return l;
      continue;
    }
    if (o.kind === "parallel") {
      const l = await M(this, fe, _p).call(this, o, n, r);
      if (l) return l;
      continue;
    }
    i += 1;
    const a = await M(this, fe, xp).call(this, o, n, i, r);
    if (a != null && a.status) return a;
    r += (a == null ? void 0 : a.durationMS) ?? 0;
  }
  return null;
}, "#executeSegments"), Ap = /* @__PURE__ */ s(async function(t, n) {
  try {
    return await Rf(t.ms, n.signal), null;
  } catch {
    return Ke(n.signal.reason);
  }
}, "#executeDelaySegment"), Op = /* @__PURE__ */ s(async function(t, n) {
  try {
    let i = kp(t.config, {
      signal: n.signal,
      eventBus: n.eventBus
    });
    const r = t.config.timeout;
    typeof r == "number" && r > 0 && (i = Promise.race([
      i,
      Rf(r, n.signal)
    ])), await i;
  } catch (i) {
    if (n.signal.aborted) return Ke(n.signal.reason);
    const r = Nn(i, st.AWAIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeAwaitSegment"), Mp = /* @__PURE__ */ s(function(t, n) {
  try {
    n.eventBus.emit(t.signal);
  } catch (i) {
    const r = Nn(i, st.EMIT);
    if (p(this, Le) === ae.ABORT) return r;
    n.errors.push(r);
  }
  return null;
}, "#executeEmitSegment"), xp = /* @__PURE__ */ s(async function(t, n, i, r) {
  const { entries: o, before: a, after: l } = t.data, c = await M(this, fe, aa).call(this, a, st.BEFORE_STEP, i);
  if (c)
    return p(this, Le) === ae.ABORT ? c : (n.errors.push(c), { durationMS: 0 });
  if (n.signal.aborted) return Ke(n.signal.reason);
  const u = [];
  let d = 0;
  for (const m of o) {
    const g = gI({
      entry: m,
      ctx: n,
      stepIndex: i,
      cumulativeOffsetMS: r,
      failedOutcome: Nn
    });
    if (!g.promise) {
      if (p(this, Le) === ae.ABORT) return g.failure;
      n.errors.push(g.failure), El.warn("Timeline entry could not be scheduled.", {
        stepIndex: i,
        error: g.failure.error
      });
      continue;
    }
    m.detach ? n.detachedPromises.push(g.promise) : (u.push(g.promise), d = Math.max(d, g.durationMS));
  }
  const f = await LI(u, n.signal);
  if (f === null) return Ke(n.signal.reason);
  for (const m of f)
    if (!m.ok) {
      if (p(this, Le) === ae.ABORT) return m.failure;
      n.errors.push(m.failure), El.warn("Timeline entry failed.", { stepIndex: i, error: m.failure.error });
    }
  const h = await M(this, fe, aa).call(this, l, st.AFTER_STEP, i);
  if (h) {
    if (p(this, Le) === ae.ABORT) return h;
    n.errors.push(h);
  }
  return n.signal.aborted ? Ke(n.signal.reason) : { durationMS: d };
}, "#executeStepSegment"), _p = /* @__PURE__ */ s(async function(t, n, i = 0) {
  return bI({
    segment: t,
    ctx: n,
    parentOffsetMS: i,
    errorPolicy: p(this, Le),
    executeSegments: /* @__PURE__ */ s((r, o) => M(this, fe, Mc).call(this, r, o), "executeSegments")
  });
}, "#executeParallel"), /**
 * @param {Function|null} hook
 * @param {string} phase
 * @param {number|null} stepIndex
 * @returns {Promise<object|null>}
 */
aa = /* @__PURE__ */ s(function(t, n, i) {
  return yI(t, n, i, { errorPolicy: p(this, Le) });
}, "#runHook"), s(Md, "TimelineExecutionController");
let Oc = Md;
const Ii = /* @__PURE__ */ new Map();
function II(e, t) {
  const n = Ii.get(e);
  n && !n.cancelled && n.cancel("replaced-by-name"), Ii.set(e, t), t.finished.then(() => {
    Ii.get(e) === t && Ii.delete(e);
  });
}
s(II, "registerTimeline");
function Np(e) {
  const t = Ii.get(e);
  return t && !t.cancelled ? (t.cancel("cancelled-by-name"), !0) : !1;
}
s(Np, "cancelTimeline");
function kI(e) {
  return Ii.get(e);
}
s(kI, "getTimeline");
function Dp(e) {
  const t = [];
  for (const n of e)
    n.kind === "delay" ? t.push({ delay: n.ms }) : n.kind === "await" ? t.push({ await: n.config }) : n.kind === "emit" ? t.push({ emit: n.signal }) : n.kind === "parallel" ? t.push({
      parallel: {
        branches: n.branches.map((i) => Dp(i)),
        join: n.join,
        overflow: n.overflow
      }
    }) : t.push(AI(n.data.entries));
  return t;
}
s(Dp, "serializeTimelineSegments");
function AI(e) {
  return e.map((t) => {
    const n = { type: t.type, params: t.params };
    return Object.keys(t.opts).length > 0 && (n.opts = t.opts), t.detach && (n.detach = !0), n;
  });
}
s(AI, "serializeStepEntries");
function OI(e, t = {}, { createTimeline: n }) {
  const i = t.join ?? "all", r = t.overflow ?? "detach";
  return MI({ join: i, overflow: r, branchCount: e.length }), { kind: "parallel", branches: e.map((a) => {
    const l = n();
    return a(l), l._finalizeCurrentStepForBranch(), l._segmentsForBranch;
  }), join: i, overflow: r };
}
s(OI, "buildParallelSegment");
function MI({ join: e, overflow: t, branchCount: n }) {
  if (e !== "all" && e !== "any" && (typeof e != "number" || e < 1 || e > n))
    throw new Error(`parallel: join must be "all", "any", or 1..${n}, got ${JSON.stringify(e)}`);
  if (t !== "detach" && t !== "cancel")
    throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(t)}`);
}
s(MI, "validateParallelOptions");
function xI(e) {
  const t = new AbortController();
  return e && (e.aborted ? t.abort(e.reason ?? "parent-aborted") : e.addEventListener("abort", () => {
    t.signal.aborted || t.abort(e.reason ?? "parent-aborted");
  }, { once: !0 })), t;
}
s(xI, "createTimelineAbortController");
function _I(e, {
  broadcast: t,
  name: n,
  onComplete: i,
  onCancel: r,
  onError: o,
  emitSocket: a
}) {
  if (e.status === Ln.COMPLETED) {
    i == null || i();
    return;
  }
  if (e.status === Ln.CANCELLED) {
    r == null || r(), t && n && a(Cc, {
      name: n,
      reason: e.reason
    });
    return;
  }
  o == null || o(e), t && n && a(Cc, {
    name: n,
    reason: "failed"
  });
}
s(_I, "notifyTimelineRunOutcome");
var et, Yn, tt, an, ro, oo, ao, so, nt, Nt;
const Is = class Is {
  constructor() {
    O(this, nt);
    O(this, et, null);
    O(this, Yn, ae.ABORT);
    O(this, tt, []);
    O(this, an, null);
    O(this, ro, null);
    O(this, oo, null);
    O(this, ao, null);
    O(this, so, null);
  }
  /**
   * Register this timeline in the named registry. Starting a new timeline with
   * the same name cancels the previous one.
   * @param {string} name
   * @returns {TweenTimeline}
   */
  name(t) {
    return L(this, et, t), this;
  }
  /**
   * Set the error policy for step execution.
   * @param {"abort"|"continue"} policy
   * @returns {TweenTimeline}
   */
  errorPolicy(t) {
    if (t !== ae.ABORT && t !== ae.CONTINUE)
      throw new Error(`Invalid error policy: "${t}". Use "abort" or "continue".`);
    return L(this, Yn, t), this;
  }
  /**
   * Start a new step. Finalizes the previous step if one is open.
   * @returns {StepBuilder}
   */
  step() {
    return M(this, nt, Nt).call(this), L(this, an, new Ac(this)), p(this, an);
  }
  /**
   * Insert a delay in milliseconds between the previous step and the next.
   * @param {number} ms
   * @returns {TweenTimeline}
   */
  delay(t) {
    return M(this, nt, Nt).call(this), p(this, tt).push({ kind: "delay", ms: t }), this;
  }
  /**
   * Pause execution until an event occurs.
   * @param {object} config
   * @returns {TweenTimeline}
   */
  await(t) {
    return M(this, nt, Nt).call(this), p(this, tt).push({ kind: "await", config: t }), this;
  }
  /**
   * Fire a named signal.
   * @param {string} signal
   * @returns {TweenTimeline}
   */
  emit(t) {
    return M(this, nt, Nt).call(this), p(this, tt).push({ kind: "emit", signal: t }), this;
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
    return M(this, nt, Nt).call(this), p(this, tt).push(OI(t, n, {
      createTimeline: /* @__PURE__ */ s(() => new Is(), "createTimeline")
    })), this;
  }
  /**
   * Callback invoked before the first step runs.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  beforeAll(t) {
    return L(this, ro, t), this;
  }
  /**
   * Callback invoked on successful completion.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onComplete(t) {
    return L(this, oo, t), this;
  }
  /**
   * Callback invoked on cancellation.
   * @param {Function} fn
   * @returns {TweenTimeline}
   */
  onCancel(t) {
    return L(this, ao, t), this;
  }
  /**
   * Callback invoked on runtime failure.
   * @param {(outcome: object) => void} fn
   * @returns {TweenTimeline}
   */
  onError(t) {
    return L(this, so, t), this;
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
    M(this, nt, Nt).call(this);
    const n = xI(t.signal), i = new Ic(n);
    p(this, et) && II(p(this, et), i);
    const r = t.broadcast ?? game.user.isGM, o = t.commit ?? game.user.isGM, a = t.startEpochMS ?? Date.now();
    r && p(this, et) && Tc(Sp, {
      name: p(this, et),
      data: this.toJSON(),
      startEpochMS: a
    });
    const l = new kc(), c = {
      signal: i.signal,
      commit: o,
      startEpochMS: a,
      eventBus: l,
      errors: [],
      detachedPromises: []
    };
    return new Oc({
      segments: p(this, tt),
      errorPolicy: p(this, Yn),
      beforeAll: p(this, ro)
    }).execute(i, c).then((d) => {
      l.destroy(), i._resolve(d), _I(d, {
        broadcast: r,
        name: p(this, et),
        onComplete: p(this, oo),
        onCancel: p(this, ao),
        onError: p(this, so),
        emitSocket: Tc
      });
    }), i;
  }
  /**
   * Serialize the timeline to a JSON-safe object.
   * @returns {object}
   */
  toJSON() {
    M(this, nt, Nt).call(this);
    const t = { timeline: Dp(p(this, tt)) };
    return p(this, et) && (t.name = p(this, et)), p(this, Yn) !== ae.ABORT && (t.errorPolicy = p(this, Yn)), t;
  }
  get _segmentsForBranch() {
    return p(this, tt);
  }
  _finalizeCurrentStepForBranch() {
    M(this, nt, Nt).call(this);
  }
};
et = new WeakMap(), Yn = new WeakMap(), tt = new WeakMap(), an = new WeakMap(), ro = new WeakMap(), oo = new WeakMap(), ao = new WeakMap(), so = new WeakMap(), nt = new WeakSet(), Nt = /* @__PURE__ */ s(function() {
  p(this, an) && (p(this, tt).push({ kind: "step", data: p(this, an).finalize() }), L(this, an, null));
}, "#finalizeCurrentStep"), s(Is, "TweenTimeline");
let xa = Is;
function ju(e, t = {}) {
  Uu(e), t.validateSemantics && wp(e);
  const n = new xa();
  return e.name && n.name(e.name), e.errorPolicy && n.errorPolicy(e.errorPolicy), Pp(e.timeline, n), n;
}
s(ju, "compileSequence");
function Pp(e, t) {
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
      const i = n.parallel, r = i.branches.map((o) => (a) => Pp(o, a));
      t.parallel(r, {
        join: i.join ?? "all",
        overflow: i.overflow ?? "detach"
      });
    }
  }
}
s(Pp, "compileSegments");
function NI(e) {
  Uu(e), wp(e);
}
s(NI, "validate$3");
async function DI(e, t = {}) {
  return ju(e, { validateSemantics: !0 }).run({
    broadcast: !1,
    commit: t.commit,
    startEpochMS: t.startEpochMS,
    signal: t.signal
  }).finished;
}
s(DI, "execute$3");
function PI() {
  mt({ type: "sequence", execute: DI, validate: NI });
}
s(PI, "registerSequenceTween");
function FI(e) {
  if (e.x == null && e.y == null && e.scale == null)
    throw new Error("camera-pan tween: at least one of 'x', 'y', or 'scale' is required.");
  if (e.x != null && typeof e.x != "number")
    throw new Error("camera-pan tween: 'x' must be a number.");
  if (e.y != null && typeof e.y != "number")
    throw new Error("camera-pan tween: 'y' must be a number.");
  if (e.scale != null && (typeof e.scale != "number" || e.scale <= 0))
    throw new Error("camera-pan tween: 'scale' must be a positive number.");
}
s(FI, "validate$2");
async function $I(e, t = {}) {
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
s($I, "execute$2");
function RI() {
  mt({ type: "camera-pan", execute: $I, validate: FI });
}
s(RI, "registerCameraPanTween");
const Hf = P("tween.executor.tile-tint");
function HI(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((i) => !i || typeof i != "string"))
    throw new Error("tile-tint tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (e.toColor == null || typeof e.toColor != "string")
    throw new Error("tile-tint tween: 'toColor' (CSS color string) is required.");
  if (!foundry.utils.Color.fromString(e.toColor).valid)
    throw new Error(`tile-tint tween: invalid target color "${e.toColor}".`);
  if (e.mode && !er().includes(e.mode))
    throw new Error(
      `tile-tint tween: unknown mode "${e.mode}". Available: ${er().join(", ")}`
    );
}
s(HI, "validate$1");
async function BI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { Color: i } = foundry.utils, { uuid: r, toColor: o, mode: a = "oklch" } = e, l = Array.isArray(r) ? r : [r];
  if (l.length === 0)
    return Hf.warn("Empty uuid array; nothing to animate."), !0;
  const {
    durationMS: c = 2e3,
    easing: u = "easeInOutCosine",
    commit: d = !0,
    startEpochMS: f = null,
    signal: h = null
  } = t, m = Re(u), g = qu(a), y = i.fromString(o);
  if (!y.valid) throw new Error(`tile-tint tween: invalid target color "${o}".`);
  async function E(S) {
    var U, R;
    if (h != null && h.aborted) return !1;
    const v = await fromUuid(S);
    if (!v) return !1;
    const T = v.object;
    if (!T) return !1;
    const k = ((R = (U = v._source) == null ? void 0 : U.texture) == null ? void 0 : R.tint) ?? "#ffffff", C = i.fromString(k);
    C.valid || Hf.warn("Source tint invalid; using white.", { id: S, sourceTint: k });
    const I = C.valid ? C : i.fromString("#ffffff"), A = { t: 0 }, x = `tile-tint-tween:${S}`;
    n.terminateAnimation(x), h && h.addEventListener("abort", () => {
      n.terminateAnimation(x);
    }, { once: !0 });
    const D = typeof f == "number" ? Math.max(0, Math.min(c, Date.now() - f)) : 0, F = /* @__PURE__ */ s((j) => {
      const G = g(I, y, j);
      v.updateSource({ texture: { tint: G } }), T.refresh();
    }, "applyFrame");
    D > 0 && (A.t = D / c, F(A.t));
    const $ = await n.animate(
      [{ parent: A, attribute: "t", to: 1 }],
      {
        name: x,
        duration: c,
        easing: m,
        time: D,
        ontick: /* @__PURE__ */ s(() => F(A.t), "ontick")
      }
    );
    if ($ !== !1) {
      if (h != null && h.aborted) return !1;
      v.updateSource({ texture: { tint: y.toHTML() } }), T.refresh();
    }
    if (d && $ !== !1 && v.canUserModify(game.user, "update")) {
      if (h != null && h.aborted) return !1;
      v.updateSource({ texture: { tint: I.toHTML() } }), await v.update({ "texture.tint": y.toHTML() });
    }
    return $ !== !1;
  }
  return s(E, "animateOne"), (await Promise.all(l.map(E))).every(Boolean);
}
s(BI, "execute$1");
function qI() {
  mt({ type: "tile-tint", execute: BI, validate: HI });
}
s(qI, "registerTileTintTween");
function UI(e) {
  if ((Array.isArray(e.uuid) ? e.uuid : [e.uuid]).some((n) => !n || typeof n != "string"))
    throw new Error("tile-scale tween: 'uuid' is required (string or array of Tile document UUIDs).");
  if (typeof e.toScale != "number" || e.toScale <= 0)
    throw new Error("tile-scale tween: 'toScale' must be a positive number.");
  for (const n of ["baseWidth", "baseHeight", "centerX", "centerY"])
    if (typeof e[n] != "number")
      throw new Error(`tile-scale tween: '${n}' (number) is required.`);
}
s(UI, "validate");
async function jI(e, t = {}) {
  const { CanvasAnimation: n } = foundry.canvas.animation, { uuid: i, toScale: r, baseWidth: o, baseHeight: a, centerX: l, centerY: c } = e, u = Array.isArray(i) ? i : [i];
  if (u.length === 0) return !0;
  const {
    durationMS: d = 2e3,
    easing: f = "easeInOutCosine",
    commit: h = !0,
    startEpochMS: m = null,
    signal: g = null
  } = t, y = Re(f), E = o * r, b = a * r, S = l - E / 2, v = c - b / 2;
  async function T(C) {
    if (g != null && g.aborted) return !1;
    const I = await fromUuid(C);
    if (!I) return !1;
    const A = I.object;
    if (!A) return !1;
    const x = I._source.width, D = I._source.height, F = I._source.x, $ = I._source.y, U = `tile-scale-tween:${C}`;
    n.terminateAnimation(U), g && g.addEventListener("abort", () => {
      n.terminateAnimation(U);
    }, { once: !0 });
    const R = typeof m == "number" ? Math.max(0, Math.min(d, Date.now() - m)) : 0, j = /* @__PURE__ */ s((B) => {
      const le = x + (E - x) * B, Z = D + (b - D) * B, ce = F + (S - F) * B, ie = $ + (v - $) * B;
      I.updateSource({ width: le, height: Z, x: ce, y: ie }), A.refresh();
    }, "applyFrame"), G = { t: 0 };
    R > 0 && (G.t = R / d, j(G.t));
    const q = await n.animate(
      [{ parent: G, attribute: "t", to: 1 }],
      {
        name: U,
        duration: d,
        easing: y,
        time: R,
        ontick: /* @__PURE__ */ s(() => j(G.t), "ontick")
      }
    );
    if (q !== !1) {
      if (g != null && g.aborted) return !1;
      I.updateSource({ width: E, height: b, x: S, y: v }), A.refresh();
    }
    if (h && q !== !1 && I.canUserModify(game.user, "update")) {
      if (g != null && g.aborted) return !1;
      I.updateSource({ width: x, height: D, x: F, y: $ }), await I.update({ width: E, height: b, x: S, y: v });
    }
    return q !== !1;
  }
  return s(T, "animateOne"), (await Promise.all(u.map(T))).every(Boolean);
}
s(jI, "execute");
function VI() {
  mt({ type: "tile-scale", execute: jI, validate: UI });
}
s(VI, "registerTileScaleTween");
const WI = P("tween.dispatcher");
async function GI(e, t, n = {}) {
  if (!game.user.isGM)
    return ui.notifications.warn("Only the GM can dispatch tweens."), !1;
  const i = gr(e);
  if (!i)
    throw new Error(`Unknown tween type: "${e}". Registered types: ${wc().join(", ")}`);
  i.validate(t);
  const { durationMS: r = 2e3, easing: o = "easeInOutCosine", commit: a = !0 } = n, l = Date.now();
  return Tc(Ep, {
    type: e,
    params: t,
    durationMS: r,
    easing: o,
    startEpochMS: l,
    commit: !1
  }), i.execute(t, { durationMS: r, easing: o, commit: a, startEpochMS: l });
}
s(GI, "dispatchTween");
function zI(e) {
  const { type: t, params: n, durationMS: i, easing: r, startEpochMS: o, commit: a } = e ?? {}, l = gr(t);
  if (!l) {
    WI.warn("Received unknown tween type over socket.", { type: t });
    return;
  }
  l.execute(n, {
    durationMS: i,
    easing: r,
    commit: a ?? !1,
    startEpochMS: o
  });
}
s(zI, "handleTweenSocketMessage");
const _a = P("tween"), YI = ge("tween", { logger: _a });
tI();
oI();
aI();
cI();
PI();
RI();
qI();
VI();
mt({ type: "token-prop", execute: Ks, validate: Ys });
mt({ type: "drawing-prop", execute: Ks, validate: Ys });
mt({ type: "sound-prop", execute: Ks, validate: Ys });
Hu(Ep, zI);
Hu(Sp, KI);
Hu(Cc, JI);
function KI(e) {
  const { data: t, startEpochMS: n } = e ?? {};
  if (!t) {
    _a.warn("Received empty tween-sequence socket message.");
    return;
  }
  try {
    ju(t, { validateSemantics: !0 }).run({ commit: !1, startEpochMS: n, broadcast: !1 });
  } catch (i) {
    _a.error("Failed to run received tween sequence.", i);
  }
}
s(KI, "handleSequenceSocketMessage");
function JI(e) {
  const { name: t } = e ?? {};
  t && Np(t);
}
s(JI, "handleSequenceCancelMessage");
function XI() {
  return YI.run(() => {
    Hooks.once("ready", () => {
      GL();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.tween = {
        dispatch: GI,
        types: wc,
        Timeline: xa,
        ErrorPolicy: ae,
        compileSequence: ju,
        cancelTimeline: Np,
        getTimeline: kI
      }, _a.info("Tween API registered.", { types: wc() });
    });
  });
}
s(XI, "registerTweenHooks");
XI();
const QI = P("cinematic.state-allowlist"), ZI = {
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
}, e0 = /* @__PURE__ */ new Set([
  "alpha",
  "visible",
  "x",
  "y",
  "scale",
  "rotation"
]);
function Bf(e) {
  return ZI[e] ?? null;
}
s(Bf, "getAllowedStateProps");
function Sl(e, t, n) {
  const i = {};
  for (const [r, o] of Object.entries(e))
    t.has(r) ? i[r] = o : QI.warn("Blocked cinematic state property.", { property: r, label: n });
  return i;
}
s(Sl, "filterOverrides");
const qf = P("cinematic.state-controller");
function t0(e, t) {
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
s(t0, "captureSnapshot");
function be(e, t) {
  var i, r;
  if (!e) return;
  const n = [];
  for (const [o, a] of Object.entries(e)) {
    const l = t.get(o);
    if (l)
      if (l.kind === "particles") {
        if (l.target.destroyed) continue;
        const c = Sl(a, e0, "$particles");
        for (const [u, d] of Object.entries(c))
          l.target[u] = d;
      } else if (l.kind === "multi-placeable")
        for (const { placeable: c, doc: u } of l.placeables) {
          if (!(u != null && u.parent) || !(c != null && c.scene)) continue;
          const d = u.documentName, f = Bf(d);
          if (!f) {
            qf.warn("No allowlist for document type; skipping state.", { docType: d, selector: o });
            continue;
          }
          const h = Sl(a, f, `${d} "${o}"`);
          u.updateSource(h), n.push(c);
        }
      else {
        if (!((i = l.doc) != null && i.parent) || !((r = l.placeable) != null && r.scene)) continue;
        const c = l.doc.documentName, u = Bf(c);
        if (!u) {
          qf.warn("No allowlist for document type; skipping state.", { docType: c, selector: o });
          continue;
        }
        const d = Sl(a, u, `${c} "${o}"`);
        l.doc.updateSource(d), n.push(l.placeable);
      }
  }
  for (const o of n)
    o.refresh();
}
s(be, "applyState");
function tr(e, t) {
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
s(tr, "refreshPerceptionIfNeeded");
const Nr = /* @__PURE__ */ new Map();
let n0 = 0;
const $n = P("cinematic.sound");
async function i0(e) {
  var u, d, f, h, m;
  const { id: t, src: n, volume: i = 0.8, loop: r = !1, fadeIn: o } = e;
  if (!n) {
    $n.warn("Missing sound source; skipping.", { id: t ?? null });
    return;
  }
  const a = t || `__auto_${++n0}`, l = {
    src: n,
    autoplay: !0,
    loop: r,
    volume: i
  };
  let c = null;
  try {
    typeof ((d = (u = foundry == null ? void 0 : foundry.audio) == null ? void 0 : u.AudioHelper) == null ? void 0 : d.play) == "function" ? c = await foundry.audio.AudioHelper.play(l, !1) : typeof ((h = (f = game == null ? void 0 : game.audio) == null ? void 0 : f.constructor) == null ? void 0 : h.play) == "function" ? c = await game.audio.constructor.play(l, !1) : typeof ((m = game == null ? void 0 : game.audio) == null ? void 0 : m.play) == "function" && (c = await game.audio.play(l, !1));
  } catch (g) {
    $n.error("Failed to play local cinematic sound.", g, { src: n });
    return;
  }
  if (!c) {
    $n.warn("Audio helper unavailable for local cinematic sound.", { src: n });
    return;
  }
  o && o > 0 && c.fade && c.fade(i, { duration: o, from: 0 }), Nr.set(a, { sound: c, config: e }), $n.debug("Playing local cinematic sound.", { src: n, soundId: a, loop: r, volume: i });
}
s(i0, "playLocalSound");
function xc(e) {
  var i, r;
  const t = Nr.get(e);
  if (!t) {
    $n.warn("No active cinematic sound for id.", { id: e });
    return;
  }
  const n = t.config.fadeOut;
  try {
    n && n > 0 && t.sound.fade ? t.sound.fade(0, { duration: n }).then(() => {
      var o, a;
      return (a = (o = t.sound).stop) == null ? void 0 : a.call(o);
    }) : (r = (i = t.sound).stop) == null || r.call(i);
  } catch (o) {
    $n.warn("Error stopping cinematic sound.", { id: e, error: o });
  }
  Nr.delete(e);
}
s(xc, "stopCinematicSound");
function r0() {
  var e, t;
  for (const [n, i] of Nr)
    try {
      (t = (e = i.sound).stop) == null || t.call(e);
    } catch (r) {
      $n.warn("Error stopping cinematic sound during cleanup.", { id: n, error: r });
    }
  Nr.clear();
}
s(r0, "stopAllCinematicSounds");
const o0 = P("cinematic.tween-compiler"), a0 = {
  "tile-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "light-color": /* @__PURE__ */ new Set(["uuid", "toColor", "toAlpha", "mode"]),
  "light-state": /* @__PURE__ */ new Set(["uuid", "enabled"]),
  "particles-prop": /* @__PURE__ */ new Set(["attribute", "value"]),
  "camera-pan": /* @__PURE__ */ new Set(["x", "y", "scale"]),
  "token-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "drawing-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"]),
  "sound-prop": /* @__PURE__ */ new Set(["uuid", "attribute", "value"])
}, s0 = /* @__PURE__ */ new Set(["easing"]), l0 = /* @__PURE__ */ new Set(["type", "target"]);
function c0(e, t) {
  if (e === "$particles") return { target: "$particles" };
  if (!e) return {};
  const n = t.get(e);
  return n ? n.kind === "multi-placeable" ? { uuid: n.placeables.map((i) => i.doc.uuid) } : { uuid: n.doc.uuid } : null;
}
s(c0, "resolveTweenTargetParams");
function Fp(e, t) {
  const { type: n, target: i, ...r } = e;
  if (!n)
    return o0.warn("Tween entry missing type; skipping."), null;
  const o = c0(i, t);
  if (o === null) return null;
  const a = { ...o }, l = {}, c = a0[n];
  for (const [u, d] of Object.entries(r))
    l0.has(u) || (s0.has(u) ? l[u] = d : (c != null && c.has(u), a[u] = d));
  return { type: n, params: a, opts: l };
}
s(Fp, "compileTween");
const In = P("cinematic.timeline-compiler");
function u0(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o, timelineName: a } = i, l = new n().name(a ?? `cinematic-${canvas.scene.id}`);
  return l.beforeAll(() => {
    var c;
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (u) {
      throw In.error("Error in beforeAll setup state.", u, { sceneId: ((c = canvas.scene) == null ? void 0 : c.id) ?? null }), u;
    }
  }), Rp(e.timeline, l, t, { skipToStep: r, onStepComplete: o }), { tl: l };
}
s(u0, "buildTimeline");
function $p(e, t) {
  var n;
  if (e)
    for (const i of e)
      for (const r of i) {
        if (r.before)
          try {
            be(r.before, t), tr(r.before, t);
          } catch (o) {
            In.warn("Error in skipped parallel before state.", { error: o });
          }
        if (r.after)
          try {
            be(r.after, t), tr(r.after, t);
          } catch (o) {
            In.warn("Error in skipped parallel after state.", { error: o });
          }
        (n = r.parallel) != null && n.branches && $p(r.parallel.branches, t);
      }
}
s($p, "applyParallelStatesForSkip");
function Rp(e, t, n, i = {}) {
  const { skipToStep: r, onStepComplete: o } = i;
  let a = -1;
  for (const l of e) {
    if (l.sound != null) {
      if (r != null && a < r) continue;
      d0(l.sound, t);
      continue;
    }
    if (l.stopSound != null) {
      if (r != null && a < r) continue;
      const c = l.stopSound;
      t.step().before(() => {
        xc(c);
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
        $p(l.parallel.branches, n);
        continue;
      }
      const c = l.parallel, u = c.branches.map((d) => (f) => Rp(d, f, n));
      t.parallel(u, {
        join: c.join ?? "all",
        overflow: c.overflow ?? "detach"
      });
      continue;
    }
    if (!l.tweens || !Array.isArray(l.tweens)) {
      In.warn("Timeline entry has no tweens array; skipping.");
      continue;
    }
    if (a++, r != null && a < r) {
      f0(l, n);
      continue;
    }
    m0(l, t, n, a, o);
  }
}
s(Rp, "compileCinematicEntries");
function d0(e, t) {
  const { duration: n, loop: i, fireAndForget: r } = e, o = t.step();
  if (o.before(() => {
    i0(e);
  }), !(!n || n <= 0)) {
    if (r) {
      if (i && e.id) {
        const a = e.id, l = n;
        o.before(() => {
          setTimeout(() => xc(a), l);
        });
      }
      return;
    }
    t.delay(n), i && t.step().before(() => {
      xc(e.id);
    });
  }
}
s(d0, "compileSoundEntry");
function f0(e, t) {
  if (e.before)
    try {
      be(e.before, t), tr(e.before, t);
    } catch (n) {
      In.warn("Error applying skipped step.before.", { error: n });
    }
  if (e.after)
    try {
      be(e.after, t), tr(e.after, t);
    } catch (n) {
      In.warn("Error applying skipped step.after.", { error: n });
    }
}
s(f0, "applySkippedStepState");
function m0(e, t, n, i, r) {
  const o = t.step();
  e.before && o.before(() => {
    var l;
    try {
      be(e.before, n), tr(e.before, n);
    } catch (c) {
      throw In.error("Error in step.before callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
  const a = e.duration ?? 500;
  for (const l of e.tweens) {
    const c = Fp(l, n);
    c && o.add(c.type, c.params, { ...c.opts, durationMS: a });
  }
  o.after(() => {
    var l;
    try {
      e.after && (be(e.after, n), tr(e.after, n)), r == null || r(i);
    } catch (c) {
      throw In.error("Error in step.after callback.", c, { sceneId: ((l = canvas.scene) == null ? void 0 : l.id) ?? null, stepIndex: i }), c;
    }
  });
}
s(m0, "compileTweenStep");
const h0 = ["tag", "tag-all", "id", "tags-any", "tags-all"], g0 = /* @__PURE__ */ new Set(["tags-any", "tags-all"]);
function Vu(e) {
  if (!e || typeof e != "string")
    return { type: "unknown", value: e ?? "" };
  if (e.startsWith("$"))
    return { type: "special", value: e };
  for (const t of h0)
    if (e.startsWith(`${t}:`)) {
      const n = e.slice(t.length + 1), i = g0.has(t) ? n.split(",").map((r) => r.trim()) : n;
      return { type: t, value: i };
    }
  return e.includes(".") ? { type: "uuid", value: e } : { type: "unknown", value: e };
}
s(Vu, "parseSelector");
function p0(e) {
  if (!e) return "";
  const { type: t, value: n } = e;
  if (t === "special" || t === "uuid" || t === "unknown")
    return Array.isArray(n) ? n.join(",") : n ?? "";
  const i = Array.isArray(n) ? n.join(",") : n ?? "";
  return `${t}:${i}`;
}
s(p0, "buildSelector");
function Hp(e, t = "first") {
  return e != null && e.length ? e.length === 1 ? t === "first-all" || t === "all" ? `tag-all:${e[0]}` : `tag:${e[0]}` : t === "any" ? `tags-any:${e.join(",")}` : t === "all" ? `tags-all:${e.join(",")}` : t === "first-all" ? `tags-all:${e.join(",")}` : `tags-any:${e.join(",")}` : "";
}
s(Hp, "buildTagSelector");
const Wu = P("placeable-picker.resolver");
function Xs(e) {
  if (!e) return null;
  if (e.documentName || e._source !== void 0) {
    const t = e.object;
    return t ? { placeable: t, doc: e } : null;
  }
  return e.document ? { placeable: e, doc: e.document } : null;
}
s(Xs, "normalizePlaceable");
function Bp() {
  var e;
  return window.Tagger ?? ((e = game.modules.get("tagger")) == null ? void 0 : e.api) ?? null;
}
s(Bp, "getTaggerAPI");
function kn(e, t) {
  if (!e) return null;
  const n = t ?? canvas.scene;
  if (!n) return null;
  const i = Vu(e);
  switch (i.type) {
    case "special":
      return y0(i.value);
    case "tag":
      return Uf(i.value, n);
    case "tag-all":
      return Uf(i.value, n);
    case "id":
      return b0(i.value, n);
    case "tags-any":
      return jf(i.value, n, !0);
    case "tags-all":
      return jf(i.value, n, !1);
    case "uuid":
      return v0(i.value);
    default:
      return null;
  }
}
s(kn, "resolveSelector");
function y0(e) {
  var t;
  if (e === "$particles") {
    if (!((t = game.modules.get("fxmaster")) != null && t.active))
      return Wu.warn("FXMaster not active; cannot resolve particles selector."), null;
    const n = canvas.particleeffects;
    return n ? { kind: "particles", documents: [], placeables: [], target: n } : null;
  }
  return null;
}
s(y0, "resolveSpecial");
function Uf(e, t, n) {
  const i = Bp();
  if (!i)
    return Wu.warn("Tagger not available; cannot resolve tag selector.", { tagName: e }), null;
  const r = i.getByTag(e, { sceneId: t.id });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const a of r) {
    const l = Xs(a);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((a) => a.doc),
    placeables: o
  };
}
s(Uf, "resolveTag");
function b0(e, t) {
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
      const o = Xs(r);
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
s(b0, "resolveById");
function jf(e, t, n) {
  const i = Bp();
  if (!i)
    return Wu.warn("Tagger not available; cannot resolve multi-tag selector.", { tags: e, matchAny: n }), null;
  const r = i.getByTag(e, {
    sceneId: t.id,
    matchAny: n
  });
  if (!(r != null && r.length)) return null;
  const o = [];
  for (const a of r) {
    const l = Xs(a);
    l && o.push(l);
  }
  return o.length === 0 ? null : {
    kind: o.length === 1 ? "placeable" : "multi-placeable",
    documents: o.map((a) => a.doc),
    placeables: o
  };
}
s(jf, "resolveMultiTag");
function v0(e) {
  const t = fromUuidSync(e);
  if (!t) return null;
  const n = Xs(t);
  return n ? {
    kind: "placeable",
    documents: [n.doc],
    placeables: [n]
  } : null;
}
s(v0, "resolveUUID");
function E0(e, t) {
  if (t)
    for (const [n, i] of Object.entries(t))
      e[n] || (e[n] = {}), Object.assign(e[n], i);
}
s(E0, "mergeStateMapInto");
function S0(e) {
  const t = {}, n = /* @__PURE__ */ s((i) => E0(t, i), "mergeMap");
  if (e.segments) {
    n(e.setup), n(e.landing);
    for (const i of Object.values(e.segments))
      n(i.setup), n(i.landing), i.timeline && _c(i.timeline, t, n);
  } else
    n(e.setup), n(e.landing), e.timeline && _c(e.timeline, t, n);
  return t;
}
s(S0, "gatherAllStateMaps");
function _c(e, t, n) {
  var i;
  for (const r of e)
    if (!(r.delay != null || r.await != null || r.emit != null) && !(r.transitionTo != null || r.sound != null || r.stopSound != null)) {
      if ((i = r.parallel) != null && i.branches) {
        for (const o of r.parallel.branches)
          _c(o, t, n);
        continue;
      }
      if (n(r.before), n(r.after), r.tweens)
        for (const o of r.tweens)
          o.target && o.attribute && (t[o.target] || (t[o.target] = {}), t[o.target][o.attribute] = "__snapshot__");
    }
}
s(_c, "gatherStateMapsFromEntries");
function T0(e) {
  var n;
  const t = /* @__PURE__ */ new Set();
  if (e.segments) {
    e.setup && Qt(e.setup, t), e.landing && Qt(e.landing, t);
    for (const i of Object.values(e.segments))
      i.setup && Qt(i.setup, t), i.landing && Qt(i.landing, t), i.timeline && Nc(i.timeline, t), (n = i.gate) != null && n.target && t.add(i.gate.target);
  } else
    e.setup && Qt(e.setup, t), e.landing && Qt(e.landing, t), e.timeline && Nc(e.timeline, t);
  return t;
}
s(T0, "collectTargetSelectors");
function Qt(e, t) {
  for (const n of Object.keys(e)) t.add(n);
}
s(Qt, "addStateSelectors");
function Nc(e, t) {
  var n;
  for (const i of e)
    if (i.delay == null && i.await == null && i.emit == null && i.transitionTo == null && i.sound == null && i.stopSound == null) {
      if ((n = i.parallel) != null && n.branches) {
        for (const r of i.parallel.branches)
          Nc(r, t);
        continue;
      }
      if (i.before && Qt(i.before, t), i.after && Qt(i.after, t), i.tweens)
        for (const r of i.tweens)
          r.target && t.add(r.target);
    }
}
s(Nc, "collectSelectorsFromEntries");
function C0(e) {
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
s(C0, "adaptResolvedCinematicTarget");
function Gu(e, {
  collectSelectors: t = T0,
  resolve: n = kn,
  logger: i = console,
  moduleId: r = _
} = {}) {
  var l;
  const o = /* @__PURE__ */ new Map(), a = [];
  for (const c of t(e)) {
    const u = C0(n(c));
    u ? o.set(c, u) : a.push(c);
  }
  return a.length && ((l = i.warn) == null || l.call(i, `[${r}] Cinematic: ${a.length} unresolved target(s): ${a.join(", ")}`)), { targets: o, unresolved: a };
}
s(Gu, "resolveAllTargets");
function ki(e, t, n) {
  if (e != null) {
    if (typeof e != "object" || Array.isArray(e)) {
      n.push({ path: t, level: "error", message: `Expected object, got ${Array.isArray(e) ? "array" : typeof e}` });
      return;
    }
    for (const [i, r] of Object.entries(e))
      (typeof r != "object" || r === null || Array.isArray(r)) && n.push({ path: `${t}["${i}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(r) ? "array" : typeof r}` });
  }
}
s(ki, "validateCinematicStateMap");
function Dc(e, t, n, i) {
  var r;
  for (let o = 0; o < e.length; o++) {
    const a = e[o], l = `${t}[${o}]`;
    if (!(a.delay != null || a.await != null || a.emit != null) && !(a.transitionTo != null || a.sound != null || a.stopSound != null)) {
      if ((r = a.parallel) != null && r.branches) {
        for (let c = 0; c < a.parallel.branches.length; c++)
          Dc(a.parallel.branches[c], `${l}.parallel.branches[${c}]`, n, i);
        continue;
      }
      if (ki(a.before, `${l}.before`, i), ki(a.after, `${l}.after`, i), a.tweens)
        for (let c = 0; c < a.tweens.length; c++)
          w0(a.tweens[c], `${l}.tweens[${c}]`, n, i);
    }
  }
}
s(Dc, "validateCinematicEntries");
function w0(e, t, n, i) {
  if (!e.type) {
    i.push({ path: t, level: "error", message: "Missing 'type' field" });
    return;
  }
  const r = gr(e.type);
  if (!r) {
    i.push({ path: t, level: "error", message: `Unknown tween type: "${e.type}"` });
    return;
  }
  if (n)
    try {
      const o = Fp(e, n);
      o ? r.validate(o.params) : e.target && i.push({ path: t, level: "warn", message: `Target "${e.target}" could not be resolved for compilation` });
    } catch (o) {
      i.push({ path: t, level: "error", message: o.message });
    }
  n && e.target && !n.has(e.target) && i.push({ path: `${t}.target`, level: "warn", message: `Target "${e.target}" is not resolved` });
}
s(w0, "validateCinematicTween");
function L0(e, t = null) {
  const n = [];
  if (!e || typeof e != "object")
    return n.push({ path: "", level: "error", message: "Cinematic data is not an object" }), n;
  if (e.segments) {
    I0(e, n);
    for (const [i, r] of Object.entries(e.segments)) {
      const o = `segments.${i}`;
      ki(r.setup, `${o}.setup`, n), ki(r.landing, `${o}.landing`, n), r.timeline && Array.isArray(r.timeline) && Dc(r.timeline, `${o}.timeline`, t, n), r.next && typeof r.next == "string" && !e.segments[r.next] && n.push({ path: `${o}.next`, level: "error", message: `Next segment "${r.next}" not found` });
    }
  } else
    ki(e.setup, "setup", n), ki(e.landing, "landing", n), e.timeline && Array.isArray(e.timeline) && Dc(e.timeline, "timeline", t, n);
  return n;
}
s(L0, "validateCinematicDeep");
function I0(e, t) {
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
s(I0, "validateSegmentGraph");
function k0(e, { resolveTargets: t = Gu, validate: n = L0 } = {}) {
  const { targets: i, unresolved: r } = t(e), o = n(e, i);
  return [
    ...r.map((a) => ({ path: "targets", level: "warn", message: `Unresolved target: "${a}"` })),
    ...o
  ];
}
s(k0, "collectCinematicValidationIssues");
function A0(e, { escape: t = kt } = {}) {
  const n = e.map((i) => {
    const r = i.level === "error" ? "fa-circle-xmark" : "fa-triangle-exclamation", o = i.level === "error" ? "#e74c3c" : "#f39c12";
    return `<li style="margin:0.3rem 0"><i class="fa-solid ${r}" style="color:${o};margin-right:0.3rem"></i><strong>${t(i.path)}</strong>: ${t(i.message)}</li>`;
  });
  return `<p>${e.length} issue(s) found:</p><ul style="list-style:none;padding:0;max-height:300px;overflow:auto">${n.join("")}</ul>`;
}
s(A0, "buildCinematicValidationDialogContent");
function O0({
  data: e,
  DialogClass: t = globalThis.Dialog,
  notifications: n = ((r) => (r = globalThis.ui) == null ? void 0 : r.notifications)(),
  collectIssues: i = k0
} = {}) {
  var a;
  const o = i(e);
  return o.length === 0 ? ((a = n == null ? void 0 : n.info) == null || a.call(n, "Cinematic validation passed — no issues found."), { valid: !0, issues: o }) : (new t({
    title: "Cinematic Validation",
    content: A0(o),
    buttons: { ok: { label: "Close" } }
  }).render(!0), { valid: !1, issues: o });
}
s(O0, "validateCinematicFromEditor");
async function M0({ DialogClass: e = globalThis.Dialog } = {}) {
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
s(M0, "promptUnsavedChangesAction");
async function x0({
  dirty: e,
  force: t = !1,
  flushPending: n = null,
  save: i = null,
  DialogClass: r = globalThis.Dialog
} = {}) {
  if (n == null || n(), !e || t) return { proceed: !0, action: "close" };
  const o = await M0({ DialogClass: r });
  return o === "cancel" ? { proceed: !1, action: o } : (o === "save" && await (i == null ? void 0 : i()), { proceed: !0, action: o });
}
s(x0, "resolveCinematicEditorClose");
async function _0({ DialogClass: e = globalThis.Dialog } = {}) {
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
s(_0, "promptExternalChangesAction");
async function N0({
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
    const d = await _0({ DialogClass: r });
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
    return (c = a == null ? void 0 : a.error) == null || c.call(a, `${_} | Cinematic save failed`, d), (u = o == null ? void 0 : o.error) == null || u.call(o, "Failed to save cinematic data."), { status: "failed", state: t, error: d };
  }
}
s(N0, "saveCinematicFromEditor");
async function D0({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.play ? (await n.play(e, t), !0) : ((d = i == null ? void 0 : i.warn) == null || d.call(i, "Cinematic API not available."), !1);
}
s(D0, "playCinematicFromEditor");
async function P0({
  sceneId: e,
  cinematicName: t,
  api: n = ((c) => (c = ((l) => (l = ((a) => (a = ((o) => (o = ((r) => (r = globalThis.game) == null ? void 0 : r.modules)()) == null ? void 0 : o.get)()) == null ? void 0 : a.call(o, _))()) == null ? void 0 : l.api)()) == null ? void 0 : c.cinematic)(),
  notifications: i = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var d;
  return n != null && n.reset ? (await n.reset(e, t), (d = i == null ? void 0 : i.info) == null || d.call(i, "Cinematic tracking reset."), !0) : !1;
}
s(P0, "resetCinematicTrackingFromEditor");
async function F0({
  data: e,
  clipboard: t = ((o) => (o = globalThis.navigator) == null ? void 0 : o.clipboard)(),
  DialogClass: n = globalThis.Dialog,
  notifications: i = ((a) => (a = globalThis.ui) == null ? void 0 : a.notifications)(),
  escape: r = kt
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
s(F0, "exportCinematicJsonFromEditor");
const En = 40, Dr = 24, Pr = 50, Vf = 50, Pc = 60, Na = 10, Tl = 16, $0 = 40, R0 = 20, H0 = 90, Wf = 70, Gf = 8, zf = [
  { value: "tile-prop", label: "Tile Prop" },
  { value: "light-color", label: "Light Color" },
  { value: "light-state", label: "Light State" },
  { value: "particles-prop", label: "Particles Prop" },
  { value: "camera-pan", label: "Camera Pan" },
  { value: "token-prop", label: "Token Prop" },
  { value: "drawing-prop", label: "Drawing Prop" },
  { value: "sound-prop", label: "Sound Prop" }
], qp = {
  "tile-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y, width, height" },
  "token-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "drawing-prop": { form: "prop", attribute: "alpha", value: 1, placeholder: "alpha, rotation, x, y" },
  "sound-prop": { form: "prop", attribute: "volume", value: 0.5, placeholder: "volume, radius" },
  "particles-prop": { form: "particles", attribute: "alpha", value: 1, placeholder: "alpha, rate, speed, size" },
  "camera-pan": { form: "camera", x: 0, y: 0, scale: 1 },
  "light-color": { form: "lightColor", toColor: "#ffffff", toAlpha: "", mode: "oklch" },
  "light-state": { form: "lightState", enabled: !0 }
}, B0 = [
  { value: "canvasReady", label: "Canvas Ready" },
  { value: "manual", label: "Manual Only" }
];
function Yf(e) {
  return e && (e.split("/").pop() || "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-") || "";
}
s(Yf, "soundIdFromPath");
function Kf(e) {
  return e ? new Promise((t) => {
    const n = new Audio(e);
    n.addEventListener("loadedmetadata", () => {
      t(Math.round(n.duration * 1e3));
    }), n.addEventListener("error", () => t(0));
  }) : Promise.resolve(0);
}
s(Kf, "loadAudioDurationMs");
const Up = "cinematic-editor__segment-node--playing", jp = "cinematic-editor__segment-node--gate-waiting";
function zu(e) {
  var t;
  return Array.from(((t = e == null ? void 0 : e.querySelectorAll) == null ? void 0 : t.call(e, ".cinematic-editor__segment-node")) ?? []);
}
s(zu, "listSegmentNodes");
function q0(e, t) {
  return zu(e).find((n) => {
    var i;
    return ((i = n.dataset) == null ? void 0 : i.segmentName) === t;
  }) ?? null;
}
s(q0, "findSegmentNode");
function Jf(e, t) {
  var n;
  for (const i of zu(e))
    i.classList.toggle(Up, ((n = i.dataset) == null ? void 0 : n.segmentName) === t);
}
s(Jf, "markPlayingSegment");
function Xf(e, t, n) {
  var i;
  (i = q0(e, t)) == null || i.classList.toggle(jp, n);
}
s(Xf, "setSegmentGateWaiting");
function U0(e) {
  for (const t of zu(e))
    t.classList.remove(Up, jp);
}
s(U0, "clearPlaybackSegmentClasses");
var it, Kn, sn, rt, Jn, lo, ln, Bi, co, Lt, $c, Lr;
const xd = class xd {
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
    O(this, Lt);
    O(this, it, null);
    O(this, Kn, null);
    O(this, sn, null);
    O(this, rt);
    O(this, Jn);
    O(this, lo);
    O(this, ln);
    O(this, Bi);
    O(this, co);
    L(this, rt, t), L(this, Jn, n), L(this, lo, i), L(this, ln, r), L(this, Bi, o), L(this, co, a);
  }
  restoreAfterRender() {
    var i;
    if (!p(this, Kn) || (Jf(p(this, rt).call(this), p(this, Kn)), ((i = p(this, it)) == null ? void 0 : i.segmentName) !== p(this, Jn).call(this))) return;
    const t = p(this, ln).call(this) - p(this, it).startTime;
    p(this, it).durationMs - t > 0 && M(this, Lt, $c).call(this, p(this, it).durationMs, p(this, it).startTime);
  }
  handleEvent(t) {
    var n;
    switch (t.type) {
      case "segment-start":
        L(this, Kn, t.segmentName), t.segmentName !== p(this, Jn).call(this) ? (n = p(this, lo)) == null || n.call(this, t.segmentName) : Jf(p(this, rt).call(this), t.segmentName);
        break;
      case "gate-wait":
        Xf(p(this, rt).call(this), t.segmentName, !0);
        break;
      case "gate-resolved":
        Xf(p(this, rt).call(this), t.segmentName, !1);
        break;
      case "timeline-start":
        L(this, it, { segmentName: t.segmentName, startTime: p(this, ln).call(this), durationMs: t.durationMs }), t.segmentName === p(this, Jn).call(this) && M(this, Lt, $c).call(this, t.durationMs);
        break;
      case "timeline-end":
        M(this, Lt, Lr).call(this), L(this, it, null);
        break;
      case "playback-end":
        M(this, Lt, Lr).call(this), L(this, it, null), L(this, Kn, null), U0(p(this, rt).call(this));
        break;
    }
  }
  dispose() {
    M(this, Lt, Lr).call(this);
  }
};
it = new WeakMap(), Kn = new WeakMap(), sn = new WeakMap(), rt = new WeakMap(), Jn = new WeakMap(), lo = new WeakMap(), ln = new WeakMap(), Bi = new WeakMap(), co = new WeakMap(), Lt = new WeakSet(), $c = /* @__PURE__ */ s(function(t, n = null) {
  var u, d;
  M(this, Lt, Lr).call(this);
  const i = p(this, rt).call(this), r = (u = i == null ? void 0 : i.querySelector) == null ? void 0 : u.call(i, ".cinematic-editor__playback-cursor"), o = (d = i == null ? void 0 : i.querySelector) == null ? void 0 : d.call(i, ".cinematic-editor__swimlane");
  if (!r || !o || t <= 0) return;
  r.style.display = "block";
  const a = n ?? p(this, ln).call(this), l = o.scrollWidth, c = /* @__PURE__ */ s(() => {
    const f = p(this, ln).call(this) - a, h = Math.min(f / t, 1), m = Pr + h * (l - Pr);
    r.style.left = `${m}px`, h < 1 && L(this, sn, p(this, Bi).call(this, c));
  }, "tick");
  L(this, sn, p(this, Bi).call(this, c));
}, "#startCursorAnimation"), Lr = /* @__PURE__ */ s(function() {
  var n, i;
  p(this, sn) && (p(this, co).call(this, p(this, sn)), L(this, sn, null));
  const t = (i = (n = p(this, rt).call(this)) == null ? void 0 : n.querySelector) == null ? void 0 : i.call(n, ".cinematic-editor__playback-cursor");
  t && (t.style.display = "none");
}, "#stopCursorAnimation"), s(xd, "CinematicEditorPlaybackController");
let Fc = xd;
var Xn, uo, fo, qi;
const _d = class _d {
  constructor({
    getApi: t = /* @__PURE__ */ s(() => {
      var r, o, a, l, c;
      return (c = (l = (a = (o = (r = globalThis.game) == null ? void 0 : r.modules) == null ? void 0 : o.get) == null ? void 0 : a.call(o, _)) == null ? void 0 : l.api) == null ? void 0 : c.cinematic;
    }, "getApi"),
    onEvent: n,
    logger: i = globalThis.console
  } = {}) {
    O(this, Xn, null);
    O(this, uo);
    O(this, fo);
    O(this, qi);
    L(this, uo, t), L(this, fo, n), L(this, qi, i);
  }
  bind() {
    var n, i, r, o;
    if (p(this, Xn)) return;
    const t = p(this, uo).call(this);
    t != null && t.onPlaybackProgress ? (L(this, Xn, t.onPlaybackProgress((a) => {
      var l;
      return (l = p(this, fo)) == null ? void 0 : l.call(this, a);
    })), (i = (n = p(this, qi)) == null ? void 0 : n.log) == null || i.call(n, "[cinematic-editor] Subscribed to playback progress events")) : (o = (r = p(this, qi)) == null ? void 0 : r.warn) == null || o.call(r, "[cinematic-editor] onPlaybackProgress not available on API", t);
  }
  dispose() {
    var t;
    (t = p(this, Xn)) == null || t.call(this), L(this, Xn, null);
  }
};
Xn = new WeakMap(), uo = new WeakMap(), fo = new WeakMap(), qi = new WeakMap(), s(_d, "CinematicPlaybackSubscriptionController");
let Rc = _d;
var Ui, ji, Vi, mo;
const Nd = class Nd {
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
    O(this, Ui, null);
    O(this, ji);
    O(this, Vi);
    O(this, mo);
    L(this, ji, t), L(this, Vi, n), L(this, mo, i);
  }
  get state() {
    return p(this, Ui);
  }
  show(t, n, i) {
    var u;
    const r = p(this, ji).call(this), o = p(this, Vi).call(this), a = (u = r == null ? void 0 : r.querySelector) == null ? void 0 : u.call(r, ".cinematic-editor__insert-menu");
    if (!a || !o) return;
    const l = t.getBoundingClientRect();
    o.appendChild(a), a.style.display = "", a.style.position = "fixed", a.style.left = `${l.left}px`;
    const c = a.offsetHeight || 200;
    l.bottom + 4 + c > p(this, mo).call(this) ? a.style.top = `${l.top - c - 4}px` : a.style.top = `${l.bottom + 4}px`, L(this, Ui, { insertIndex: n, lane: i });
  }
  hide() {
    var r, o, a;
    const t = p(this, ji).call(this), n = p(this, Vi).call(this), i = ((r = n == null ? void 0 : n.querySelector) == null ? void 0 : r.call(n, ".cinematic-editor__insert-menu")) ?? ((o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, ".cinematic-editor__insert-menu"));
    if (i) {
      i.style.display = "none";
      const l = (a = t == null ? void 0 : t.querySelector) == null ? void 0 : a.call(t, ".cinematic-editor");
      l && i.parentNode !== l && l.appendChild(i);
    }
    L(this, Ui, null);
  }
};
Ui = new WeakMap(), ji = new WeakMap(), Vi = new WeakMap(), mo = new WeakMap(), s(Nd, "CinematicInsertMenuController");
let Hc = Nd;
function On(e) {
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
s(On, "parseEntryPath");
function Qs(e, t) {
  var i, r, o, a;
  const n = On(e);
  return n ? n.type === "setup" ? t.setup : n.type === "landing" ? t.landing : n.type === "timeline" ? t.timeline[n.index] : n.type === "branch" ? (a = (o = (r = (i = t.timeline[n.index]) == null ? void 0 : i.parallel) == null ? void 0 : r.branches) == null ? void 0 : o[n.branchIndex]) == null ? void 0 : a[n.branchEntryIndex] : null : null;
}
s(Qs, "getEntryAtPath");
function Qf(e) {
  const t = On(e);
  return !t || t.type !== "timeline" ? null : t.index;
}
s(Qf, "getTimelineIndexFromPath");
function j0(e) {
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
s(j0, "countUniqueTargets");
function V0(e, t) {
  var i, r, o;
  const n = On(e);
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
s(V0, "stepNumberForPath");
function W0(e) {
  return {
    isSetup: !0,
    targetCount: Object.keys(e.setup ?? {}).length
  };
}
s(W0, "buildSetupDetail");
function G0(e) {
  return {
    isLanding: !0,
    targetCount: Object.keys(e.landing ?? {}).length
  };
}
s(G0, "buildLandingDetail");
function z0(e) {
  return { type: "delay", isDelay: !0, delay: e.delay };
}
s(z0, "buildDelayDetail");
function Y0(e) {
  return { type: "emit", isEmit: !0, signal: e.emit };
}
s(Y0, "buildEmitDetail");
function K0(e) {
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
s(K0, "buildSoundDetail");
function J0(e) {
  return {
    type: "stopSound",
    isStopSound: !0,
    stopSoundId: e.stopSound
  };
}
s(J0, "buildStopSoundDetail");
function X0(e, t) {
  var a;
  const n = e.parallel, i = n.join ?? "all", r = n.overflow ?? "detach", o = (n.branches ?? []).map((l, c) => ({
    branchIndex: c,
    label: `Branch ${c + 1}`,
    entries: (l ?? []).map((u, d) => {
      var v, T;
      const f = u.delay != null, h = u.await != null, m = u.emit != null, g = u.sound != null, y = u.stopSound != null, E = !f && !h && !m && !g && !y;
      let b, S;
      return f ? (b = `${u.delay}ms`, S = "delay") : h ? (b = "Await", S = ((v = u.await) == null ? void 0 : v.event) ?? "click") : m ? (b = "Emit", S = u.emit || "(unnamed)") : g ? (b = "Sound", S = (u.sound.src || "").split("/").pop() || "(none)") : y ? (b = "Stop Sound", S = u.stopSound || "(no id)") : (b = "Step", S = `${((T = u.tweens) == null ? void 0 : T.length) ?? 0} tweens`), { branchEntryIndex: d, isDelay: f, isAwait: h, isEmit: m, isSound: g, isStopSound: y, isStep: E, label: b, sub: S };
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
s(X0, "buildParallelDetail");
function Q0(e, t, n, i) {
  const r = Bu(), o = (e.tweens ?? []).map((c, u) => {
    const d = `${t}.tweens.${u}`, f = n.has(d), h = c.type ?? "tile-prop", m = zf.find((b) => b.value === h), g = qp[h], y = (g == null ? void 0 : g.form) ?? "prop", E = c.mode ?? "oklch";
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
      typeOptions: zf.map((b) => ({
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
    stepNumber: V0(t, i),
    stepDuration: e.duration ?? 1e3,
    tweens: o,
    beforeSummary: a.length ? `${a.length} target${a.length !== 1 ? "s" : ""}` : "(none)",
    afterSummary: l.length ? `${l.length} target${l.length !== 1 ? "s" : ""}` : "(none)"
  };
}
s(Q0, "buildStepDetail");
function Z0(e, { state: t, expandedTweens: n }) {
  const i = On(e);
  if (!i) return null;
  if (i.type === "setup") return W0(t);
  if (i.type === "landing") return G0(t);
  const r = Qs(e, t);
  return r ? r.delay != null ? z0(r) : r.emit != null ? Y0(r) : r.sound != null ? K0(r) : r.stopSound != null ? J0(r) : r.parallel != null && i.type === "timeline" ? X0(r) : Q0(r, e, n, t) : null;
}
s(Z0, "buildDetail");
const Yu = 5, Zf = /* @__PURE__ */ new Set(["click", "tile-click", "keypress"]);
function Ku(e) {
  var y;
  const { trigger: t, tracking: n, synchronized: i, setup: r, landing: o, timeline: a = [] } = e;
  if (!a.some(
    (E) => {
      var b;
      return E.await != null && Zf.has(((b = E.await) == null ? void 0 : b.event) ?? "click");
    }
  )) {
    const E = a.filter((v) => v.transitionTo == null), b = a.find((v) => v.transitionTo != null), S = { timeline: E };
    if (r && Object.keys(r).length && (S.setup = r), o && Object.keys(o).length && (S.landing = o), b) {
      const v = b.transitionTo;
      v.scene && v.cinematic && (S.next = { segment: v.cinematic, scene: v.scene });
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
    const E = `segment-${d++}`, b = { timeline: [...u] };
    return f && (b.gate = f), c[E] = b, h.push(E), u = [], f = null, E;
  }
  s(m, "flushSegment");
  for (const E of a)
    if (E.transitionTo == null) {
      if (E.await != null && Zf.has(((y = E.await) == null ? void 0 : y.event) ?? "click")) {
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
s(Ku, "migrateCinematicV3ToV4");
function Ju(e) {
  var n;
  if (!e.segments) return e;
  const t = foundry.utils.deepClone(e);
  for (const i of Object.values(t.segments))
    (n = i.timeline) != null && n.length && (i.timeline = Vp(i.timeline));
  return t;
}
s(Ju, "migrateCinematicV4ToV5");
function Bo(e) {
  const { duration: t, detach: n, ...i } = e;
  return i;
}
s(Bo, "stripTween");
function Vp(e) {
  var n, i;
  const t = [];
  for (const r of e) {
    if (r.delay != null || r.await != null || r.emit != null || r.transitionTo != null || r.sound != null || r.stopSound != null) {
      t.push(r);
      continue;
    }
    if ((n = r.parallel) != null && n.branches) {
      const l = r.parallel.branches.map(
        (c) => Vp(c)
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
        tweens: c.map(Bo)
      });
    } else if (o.length === 0) {
      const l = Math.max(500, ...a.map((d) => d.duration ?? 0)), { tweens: c, ...u } = r;
      t.push({
        ...u,
        duration: l,
        tweens: a.map(Bo)
      });
    } else {
      const l = Math.max(500, ...o.map((f) => f.duration ?? 0)), c = Math.max(500, ...a.map((f) => f.duration ?? 0)), { tweens: u, ...d } = r;
      t.push({
        parallel: {
          branches: [
            [{ ...d, duration: l, tweens: o.map(Bo) }],
            [{ duration: c, tweens: a.map(Bo) }]
          ],
          join: "all",
          overflow: "detach"
        }
      });
    }
  }
  return t;
}
s(Vp, "migrateTimelineEntriesV5");
function Xu() {
  return { timeline: [] };
}
s(Xu, "emptyCinematicSegment");
function Qu() {
  return {
    trigger: "canvasReady",
    tracking: !0,
    entry: "main",
    segments: {
      main: Xu()
    }
  };
}
s(Qu, "emptyCinematic");
function ek() {
  return {
    version: Yu,
    cinematics: {
      default: Qu()
    }
  };
}
s(ek, "emptyCinematicState");
function tk(e, t, n = null) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return n ?? (i == null ? void 0 : i.entry) ?? "main";
}
s(tk, "getInitialSegmentName");
function nk(e, { clone: t }) {
  let n = e ? t(e) : null;
  const i = e ? t(e) : null;
  if (n && (n.version ?? 1) < 3) {
    const { version: r, ...o } = n;
    n = { version: 3, cinematics: { default: o } };
  }
  if (n && n.version === 3) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = Ku(o);
    n.version = 4;
  }
  if (n && n.version === 4) {
    for (const [r, o] of Object.entries(n.cinematics ?? {}))
      n.cinematics[r] = Ju(o);
    n.version = Yu;
  }
  return { data: n, loadedHash: i };
}
s(nk, "migrateCinematicFlagData");
function ik({ loadedHash: e, currentFlag: t, objectsEqual: n }) {
  return !e || !t ? !1 : !n(t, e);
}
s(ik, "isCinematicFlagStale");
function rk(e, t, n, { clone: i }) {
  var r, o, a;
  return (a = (o = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t]) == null ? void 0 : o.segments) != null && a[n] ? {
    data: i(e),
    activeSegmentName: n
  } : null;
}
s(rk, "switchActiveSegment");
function ok(e, t, n, i = null, { clone: r }) {
  var c, u;
  const o = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t];
  if (!n || (u = o == null ? void 0 : o.segments) != null && u[n]) return null;
  const a = r(e), l = a.cinematics[t];
  if (l.segments[n] = Xu(), i && l.segments[i]) {
    const d = l.segments[i].next;
    l.segments[i].next = n, d && (l.segments[n].next = d);
  }
  return {
    data: a,
    activeSegmentName: n
  };
}
s(ok, "addSegmentToCinematic");
function ak(e, t, n, i, { clone: r }) {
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
s(ak, "removeSegmentFromCinematic");
function sk(e, t, n, i, r, { clone: o }) {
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
s(sk, "renameSegmentInCinematic");
function lk(e, t, { clone: n }) {
  var r;
  const i = (r = e == null ? void 0 : e.cinematics) == null ? void 0 : r[t];
  return i ? {
    data: n(e),
    activeCinematicName: t,
    activeSegmentName: i.entry ?? "main"
  } : null;
}
s(lk, "switchActiveCinematic");
function ck(e, t, { clone: n }) {
  var r;
  if (!t || (r = e == null ? void 0 : e.cinematics) != null && r[t]) return null;
  const i = n(e);
  return i.cinematics[t] = Qu(), {
    data: i,
    activeCinematicName: t,
    activeSegmentName: "main"
  };
}
s(ck, "addCinematicToList");
function uk(e, t, n, { clone: i }) {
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
s(uk, "removeCinematicFromList");
function dk(e, t, n, i, r, { clone: o }) {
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
s(dk, "renameCinematicInList");
const Wp = { duration: 1e3, tweens: [] }, fk = { src: "", volume: 0.8, loop: !1, duration: 0, fireAndForget: !1 }, mk = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };
function hk(e, t, n = -1) {
  const i = [...e];
  return n < 0 || n >= i.length ? i.push(t) : i.splice(n, 0, t), i;
}
s(hk, "insertTimelineEntry");
function gk(e, t, n) {
  if (t === n || t < 0 || t >= e.length || n < 0 || n >= e.length) return e;
  const i = [...e], [r] = i.splice(t, 1);
  return i.splice(n, 0, r), i;
}
s(gk, "moveTimelineEntry");
function pk(e, t) {
  if (t < 0 || t >= e.length) return e;
  const n = [...e];
  return n.splice(t, 1), n;
}
s(pk, "removeTimelineEntry");
function yk(e, t, n, i = (r) => r) {
  return e.map((r, o) => o !== t ? r : { ...i(r), ...n });
}
s(yk, "updateTimelineEntry");
function bk(e, t, n, i = (r) => r) {
  return t < 0 || t >= e.length ? e : e.map((r, o) => o !== t ? r : n(i(r)));
}
s(bk, "mutateTimelineEntry");
function vk(e, t = null) {
  return {
    ...e,
    tweens: [...e.tweens ?? [], t ?? { ...mk }]
  };
}
s(vk, "addTweenToEntry");
function Ek(e, t, n) {
  return {
    ...e,
    tweens: (e.tweens ?? []).map((i, r) => r !== t ? i : { ...i, ...n })
  };
}
s(Ek, "updateEntryTween");
function Sk(e, t) {
  return {
    ...e,
    tweens: (e.tweens ?? []).filter((n, i) => i !== t)
  };
}
s(Sk, "removeEntryTween");
function Tk(e, t) {
  return { ...e, duration: Math.max(0, t) };
}
s(Tk, "setEntryDuration");
function Ck(e) {
  return e.parallel ? {
    ...e,
    parallel: {
      ...e.parallel,
      branches: [...e.parallel.branches, []]
    }
  } : e;
}
s(Ck, "addParallelBranch");
function wk(e, t) {
  if (!e.parallel) return e;
  const n = e.parallel.branches.filter((i, r) => r !== t);
  return n.length < 1 ? e : { ...e, parallel: { ...e.parallel, branches: n } };
}
s(wk, "removeParallelBranch");
function Lk(e, t, n = null) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : [...r, n ?? { ...Wp, tweens: [] }]);
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(Lk, "addParallelBranchEntry");
function Ik(e, t, n) {
  if (!e.parallel) return e;
  const i = e.parallel.branches.map((r, o) => o !== t ? r : r.filter((a, l) => l !== n));
  return { ...e, parallel: { ...e.parallel, branches: i } };
}
s(Ik, "removeParallelBranchEntry");
function kk(e, t, n, i, r = (o) => o) {
  if (!e.parallel) return e;
  const o = e.parallel.branches.map((a, l) => l !== t ? a : a.map((c, u) => u !== n ? c : { ...r(c), ...i }));
  return { ...e, parallel: { ...e.parallel, branches: o } };
}
s(kk, "updateParallelBranchEntry");
function Ak(e, t, n, i) {
  if (n === i || !e.parallel) return e;
  const r = e.parallel.branches.map((o, a) => {
    if (a !== t || n < 0 || n >= o.length || i < 0 || i >= o.length) return o;
    const l = [...o], [c] = l.splice(n, 1);
    return l.splice(i, 0, c), l;
  });
  return { ...e, parallel: { ...e.parallel, branches: r } };
}
s(Ak, "moveParallelBranchEntry");
function Ok(e) {
  for (const [t, n] of Object.entries(e))
    n === void 0 && delete e[t];
}
s(Ok, "removeUndefinedProperties");
function Mk(e, t, n, { clone: i }) {
  var o;
  if (!((o = e == null ? void 0 : e.cinematics) != null && o[t])) return null;
  const r = i(e);
  return Object.assign(r.cinematics[t], n), { data: r };
}
s(Mk, "patchActiveCinematic");
function pr(e, t, n, i, { clone: r }) {
  var c, u, d;
  if (!((d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n])) return null;
  const a = r(e), l = a.cinematics[t].segments[n];
  return Object.assign(l, i), Ok(l), { data: a };
}
s(pr, "patchActiveSegment");
function xt(e, t, n, i, r, { clone: o }) {
  var c, u, d;
  const a = (d = (u = (c = e == null ? void 0 : e.cinematics) == null ? void 0 : c[t]) == null ? void 0 : u.segments) == null ? void 0 : d[n];
  if (!a || i < 0 || i >= a.timeline.length) return null;
  const l = bk(a.timeline, i, r, o);
  return pr(e, t, n, { timeline: l }, { clone: o });
}
s(xt, "mutateActiveSegmentTimelineEntry");
function Zs(e, t, n) {
  var i, r, o, a;
  return ((a = (o = (r = (i = e == null ? void 0 : e.cinematics) == null ? void 0 : i[t]) == null ? void 0 : r.segments) == null ? void 0 : o[n]) == null ? void 0 : a.timeline) ?? null;
}
s(Zs, "getActiveTimeline");
function yr(e, t, n, i, r, { clone: o }) {
  const a = Zs(e, t, n);
  return a ? pr(
    e,
    t,
    n,
    { timeline: hk(a, i, r) },
    { clone: o }
  ) : null;
}
s(yr, "insertActiveTimelineEntry");
function xk(e, t, n, i = -1, { clone: r }) {
  return yr(e, t, n, { ...Wp, tweens: [] }, i, { clone: r });
}
s(xk, "addStepEntry");
function _k(e, t, n, i = -1, r = 1e3, { clone: o }) {
  return yr(e, t, n, { delay: r }, i, { clone: o });
}
s(_k, "addDelayEntry");
function Nk(e, t, n, i = -1, r = "", { clone: o }) {
  return yr(e, t, n, { emit: r }, i, { clone: o });
}
s(Nk, "addEmitEntry");
function Dk(e, t, n, i = -1, { clone: r }) {
  return yr(
    e,
    t,
    n,
    { parallel: { branches: [[], []], join: "all", overflow: "detach" } },
    i,
    { clone: r }
  );
}
s(Dk, "addParallelEntry");
function Pk(e, t, n, i = -1, r = null, { clone: o }) {
  return yr(e, t, n, { sound: r ?? { ...fk } }, i, { clone: o });
}
s(Pk, "addSoundEntry");
function Fk(e, t, n, i = -1, r = "", { clone: o }) {
  return yr(e, t, n, { stopSound: r }, i, { clone: o });
}
s(Fk, "addStopSoundEntry");
function $k(e, t, n, i, r, { clone: o }) {
  if (i === r) return null;
  const a = Zs(e, t, n);
  if (!a) return null;
  const l = gk(a, i, r);
  return l === a ? null : pr(e, t, n, { timeline: l }, { clone: o });
}
s($k, "moveActiveTimelineEntry");
function Rk(e, t, n, i, { clone: r }) {
  const o = Zs(e, t, n);
  if (!o) return null;
  const a = pk(o, i);
  return a === o ? null : pr(e, t, n, { timeline: a }, { clone: r });
}
s(Rk, "removeActiveTimelineEntry");
function Hk(e, t, n, i, r, { clone: o }) {
  const a = Zs(e, t, n);
  return a ? pr(
    e,
    t,
    n,
    { timeline: yk(a, i, r, o) },
    { clone: o }
  ) : null;
}
s(Hk, "updateActiveTimelineEntry");
function Bk(e, t, n, i, r = null, { clone: o }) {
  return xt(e, t, n, i, (a) => vk(a, r), { clone: o });
}
s(Bk, "addTweenToActiveEntry");
function qk(e, t, n, i, r, o, { clone: a }) {
  return xt(e, t, n, i, (l) => Ek(l, r, o), { clone: a });
}
s(qk, "updateActiveEntryTween");
function Uk(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (a) => Sk(a, r), { clone: o });
}
s(Uk, "removeActiveEntryTween");
function jk(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (a) => Tk(a, r), { clone: o });
}
s(jk, "updateActiveStepDuration");
function Vk(e, t, n, i, { clone: r }) {
  return xt(e, t, n, i, Ck, { clone: r });
}
s(Vk, "addActiveParallelBranch");
function Wk(e, t, n, i, r, { clone: o }) {
  return xt(e, t, n, i, (a) => wk(a, r), { clone: o });
}
s(Wk, "removeActiveParallelBranch");
function Gk(e, t, n, i, r, o = null, { clone: a }) {
  return xt(e, t, n, i, (l) => Lk(l, r, o), { clone: a });
}
s(Gk, "addActiveParallelBranchEntry");
function zk(e, t, n, i, r, o, { clone: a }) {
  return xt(e, t, n, i, (l) => Ik(l, r, o), { clone: a });
}
s(zk, "removeActiveParallelBranchEntry");
function Yk(e, t, n, i, r, o, a, { clone: l }) {
  return xt(
    e,
    t,
    n,
    i,
    (c) => kk(c, r, o, a, l),
    { clone: l }
  );
}
s(Yk, "updateActiveParallelBranchEntry");
function Kk(e, t, n, i, r, o, a, { clone: l }) {
  return o === a ? null : xt(
    e,
    t,
    n,
    i,
    (c) => Ak(c, r, o, a),
    { clone: l }
  );
}
s(Kk, "moveActiveParallelBranchEntry");
const em = P("cinematic.state"), Jk = Yu;
var re, pe, Ve, Wi, H, Dt, sa, xn, oe, He;
const xi = class xi {
  constructor(t = null, { loadedHash: n = null, cinematicName: i = "default", segmentName: r = null } = {}) {
    O(this, H);
    O(this, re);
    O(this, pe);
    O(this, Ve);
    O(this, Wi);
    L(this, re, t ?? xi.empty()), L(this, pe, i), L(this, Wi, n), L(this, Ve, tk(p(this, re), p(this, pe), r));
  }
  static empty() {
    return ek();
  }
  static emptyCinematic() {
    return Qu();
  }
  static emptySegment() {
    return Xu();
  }
  static migrateV3toV4(t) {
    return Ku(t);
  }
  static migrateV4toV5(t) {
    return Ju(t);
  }
  static fromScene(t, n = "default") {
    const i = t == null ? void 0 : t.getFlag(_, "cinematic"), { data: r, loadedHash: o } = nk(i, { clone: foundry.utils.deepClone });
    return new xi(r, { loadedHash: o, cinematicName: n });
  }
  /**
   * Check if the scene's cinematic flag has been modified since this state was loaded.
   * @param {object} scene  The Foundry scene document
   * @returns {boolean} true if scene data differs from what was loaded
   */
  isStale(t) {
    const n = t == null ? void 0 : t.getFlag(_, "cinematic");
    return ik({
      loadedHash: p(this, Wi),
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
    const n = lk(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addCinematic(t) {
    const n = ck(p(this, re), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  removeCinematic(t) {
    const n = uk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameCinematic(t, n) {
    const i = dk(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  // ── Cinematic-level mutations ─────────────────────────────────────────
  setTrigger(t) {
    return M(this, H, sa).call(this, { trigger: t });
  }
  setTracking(t) {
    return M(this, H, sa).call(this, { tracking: t });
  }
  setSynchronized(t) {
    return M(this, H, sa).call(this, { synchronized: t });
  }
  // ── Segment-level mutations (setup/landing now live on segments) ──────
  setSetup(t) {
    return M(this, H, xn).call(this, { setup: t });
  }
  setLanding(t) {
    return M(this, H, xn).call(this, { landing: t });
  }
  // ── Segment management methods ────────────────────────────────────────
  switchSegment(t) {
    const n = rk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  addSegment(t, n = null) {
    const i = ok(p(this, re), p(this, pe), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  removeSegment(t) {
    const n = ak(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, n);
  }
  renameSegment(t, n) {
    const i = sk(p(this, re), p(this, pe), p(this, Ve), t, n, { clone: foundry.utils.deepClone });
    return M(this, H, He).call(this, i);
  }
  setSegmentGate(t) {
    return M(this, H, xn).call(this, { gate: t ?? void 0 });
  }
  setSegmentNext(t) {
    return M(this, H, xn).call(this, { next: t ?? void 0 });
  }
  setSegmentSetup(t) {
    return M(this, H, xn).call(this, { setup: t });
  }
  setSegmentLanding(t) {
    return M(this, H, xn).call(this, { landing: t });
  }
  listSegmentNames() {
    return Object.keys(p(this, H, Dt).segments ?? {});
  }
  // ── Timeline entry mutations (scoped to active segment) ──────────────
  addStep(t = -1) {
    return M(this, H, oe).call(this, xk, t);
  }
  addDelay(t = -1, n = 1e3) {
    return M(this, H, oe).call(this, _k, t, n);
  }
  addAwait(t = -1, n = null) {
    return em.warn("CinematicState.addAwait() is deprecated; use segment gates instead."), this;
  }
  addEmit(t = -1, n = "") {
    return M(this, H, oe).call(this, Nk, t, n);
  }
  addParallel(t = -1) {
    return M(this, H, oe).call(this, Dk, t);
  }
  addTransitionTo(t = -1, n = null) {
    return em.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead."), this;
  }
  addSound(t = -1, n = null) {
    return M(this, H, oe).call(this, Pk, t, n);
  }
  addStopSound(t = -1, n = "") {
    return M(this, H, oe).call(this, Fk, t, n);
  }
  moveEntry(t, n) {
    return M(this, H, oe).call(this, $k, t, n);
  }
  removeEntry(t) {
    return M(this, H, oe).call(this, Rk, t);
  }
  updateEntry(t, n) {
    return M(this, H, oe).call(this, Hk, t, n);
  }
  // ── Tween mutations ──────────────────────────────────────────────────
  addTween(t, n = null) {
    return M(this, H, oe).call(this, Bk, t, n);
  }
  updateTween(t, n, i) {
    return M(this, H, oe).call(this, qk, t, n, i);
  }
  removeTween(t, n) {
    return M(this, H, oe).call(this, Uk, t, n);
  }
  updateStepDuration(t, n) {
    return M(this, H, oe).call(this, jk, t, n);
  }
  // ── Parallel branch mutations ────────────────────────────────────────
  addBranch(t) {
    return M(this, H, oe).call(this, Vk, t);
  }
  removeBranch(t, n) {
    return M(this, H, oe).call(this, Wk, t, n);
  }
  addBranchEntry(t, n, i = null) {
    return M(this, H, oe).call(this, Gk, t, n, i);
  }
  removeBranchEntry(t, n, i) {
    return M(this, H, oe).call(this, zk, t, n, i);
  }
  updateBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, Yk, t, n, i, r);
  }
  moveBranchEntry(t, n, i, r) {
    return M(this, H, oe).call(this, Kk, t, n, i, r);
  }
  // ── Persistence ──────────────────────────────────────────────────────
  async save(t) {
    const n = { ...foundry.utils.deepClone(p(this, re)), version: Jk };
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
re = new WeakMap(), pe = new WeakMap(), Ve = new WeakMap(), Wi = new WeakMap(), H = new WeakSet(), Dt = /* @__PURE__ */ s(function() {
  return p(this, re).cinematics[p(this, pe)];
}, "#active"), // ── Internal ─────────────────────────────────────────────────────────
/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
sa = /* @__PURE__ */ s(function(t) {
  const n = Mk(p(this, re), p(this, pe), t, { clone: foundry.utils.deepClone });
  return M(this, H, He).call(this, n);
}, "#cloneActive"), /** Clone the full state with a patch to the active segment within the active cinematic. */
xn = /* @__PURE__ */ s(function(t) {
  const n = pr(p(this, re), p(this, pe), p(this, Ve), t, { clone: foundry.utils.deepClone });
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
  return t ? new xi(t.data, {
    loadedHash: p(this, Wi),
    cinematicName: t.activeCinematicName ?? p(this, pe),
    segmentName: t.activeSegmentName ?? p(this, Ve)
  }) : this;
}, "#fromMutationResult"), s(xi, "CinematicState");
let li = xi;
function Xk({ state: e, mutate: t }) {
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
              t(() => new li(c));
            else if (c.segments !== void 0) {
              const u = { version: 4, cinematics: { [e.activeCinematicName]: c } };
              t(() => new li(u, { cinematicName: e.activeCinematicName }));
            } else if (c.timeline !== void 0) {
              const u = { version: 3, cinematics: { [e.activeCinematicName]: c } };
              t(() => new li(u, { cinematicName: e.activeCinematicName }));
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
s(Xk, "showImportDialog");
function Da(e, { state: t, mutate: n }) {
  const i = e === "setup" ? t.setup : t.landing, r = JSON.stringify(i ?? {}, null, 2);
  new Dialog({
    title: `Edit ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${kt(r)}</textarea>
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
s(Da, "showEditJsonDialog");
function tm(e, { selectedPath: t, state: n, mutate: i }) {
  const r = Qs(t, n);
  if (!r || r.delay != null) return;
  const o = r[e] ?? {}, a = JSON.stringify(o, null, 2);
  new Dialog({
    title: `Edit Step ${e.charAt(0).toUpperCase() + e.slice(1)}`,
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON map of target selector → property overrides:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:200px;font-family:monospace;font-size:0.8rem">${kt(a)}</textarea>
		`,
    buttons: {
      save: {
        label: "Apply",
        callback: /* @__PURE__ */ s((l) => {
          var u, d;
          const c = l.find("#cinematic-json-edit").val();
          try {
            const f = JSON.parse(c), h = On(t);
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
s(tm, "showEditStepStateDialog");
function Qk({ selectedPath: e, state: t, mutate: n }) {
  const i = On(e);
  if (!i || i.type !== "timeline") return;
  const r = t.timeline[i.index];
  if (!(r != null && r.parallel)) return;
  const o = JSON.stringify(r.parallel.branches ?? [], null, 2);
  new Dialog({
    title: "Edit Parallel Branches",
    content: `
			<p style="font-size:0.82rem;margin-bottom:0.4rem">JSON array of branch timelines:</p>
			<textarea id="cinematic-json-edit" style="width:100%;height:250px;font-family:monospace;font-size:0.8rem">${kt(o)}</textarea>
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
s(Qk, "showEditParallelJsonDialog");
function Zk({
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
  exportJSON: S,
  validate: v,
  undo: T,
  redo: k,
  importJSON: C = /* @__PURE__ */ s(() => Xk({ state: e(), mutate: o }), "importJSON")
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
    addSegment: /* @__PURE__ */ s((I) => o((A) => A.addSegment(I, A.activeSegmentName)), "addSegment"),
    removeSegment: /* @__PURE__ */ s((I) => o((A) => A.removeSegment(I)), "removeSegment"),
    renameSegment: /* @__PURE__ */ s((I, A) => o((x) => x.renameSegment(I, A)), "renameSegment"),
    setSegmentGate: /* @__PURE__ */ s((I) => o((A) => A.setSegmentGate(I)), "setSegmentGate"),
    setSegmentNext: /* @__PURE__ */ s((I) => o((A) => A.setSegmentNext(I)), "setSegmentNext"),
    queueTweenChange: d,
    flushTweenChanges: f,
    flushTweenChangesImmediate: h,
    parseEntryPath: On,
    getEntryAtPath: /* @__PURE__ */ s((I) => Qs(I, e()), "getEntryAtPath"),
    showInsertMenu: m,
    hideInsertMenu: g,
    save: y,
    play: E,
    resetTracking: b,
    exportJSON: S,
    validate: v,
    importJSON: C,
    undo: T,
    redo: k
  };
}
s(Zk, "createCinematicEditorEventContext");
var Qn, ho, go, Vt, ks, Gp;
const Dd = class Dd {
  constructor({
    target: t = globalThis.document,
    onUndo: n,
    onRedo: i
  } = {}) {
    O(this, ks);
    O(this, Qn);
    O(this, ho);
    O(this, go);
    O(this, Vt, null);
    L(this, Qn, t), L(this, ho, n), L(this, go, i);
  }
  bind() {
    var t;
    p(this, Vt) || !((t = p(this, Qn)) != null && t.addEventListener) || (L(this, Vt, (n) => M(this, ks, Gp).call(this, n)), p(this, Qn).addEventListener("keydown", p(this, Vt)));
  }
  dispose() {
    var t, n;
    p(this, Vt) && ((n = (t = p(this, Qn)) == null ? void 0 : t.removeEventListener) == null || n.call(t, "keydown", p(this, Vt)), L(this, Vt, null));
  }
};
Qn = new WeakMap(), ho = new WeakMap(), go = new WeakMap(), Vt = new WeakMap(), ks = new WeakSet(), Gp = /* @__PURE__ */ s(function(t) {
  var n, i;
  !t.ctrlKey && !t.metaKey || (t.key === "z" && !t.shiftKey ? (t.preventDefault(), (n = p(this, ho)) == null || n.call(this)) : (t.key === "z" && t.shiftKey || t.key === "y") && (t.preventDefault(), (i = p(this, go)) == null || i.call(this)));
}, "#handleKeydown"), s(Dd, "EditorKeyboardShortcutController");
let Bc = Dd;
function eA(e, { entryPath: t, tweenIndex: n, patch: i }) {
  const r = On(t);
  if (!r) return { state: e, applied: !1 };
  if (r.type === "timeline")
    return {
      state: e.updateTween(r.index, n, i),
      applied: !0
    };
  if (r.type === "branch") {
    const o = Qs(t, e);
    if (!o) return { state: e, applied: !1 };
    const a = (o.tweens ?? []).map((l, c) => c === n ? { ...l, ...i } : l);
    return {
      state: e.updateBranchEntry(r.index, r.branchIndex, r.branchEntryIndex, { tweens: a }),
      applied: !0
    };
  }
  return { state: e, applied: !1 };
}
s(eA, "applyTweenChangeToState");
var Ee, Ne, po;
const Pd = class Pd {
  constructor(t = 50) {
    O(this, Ee, []);
    O(this, Ne, -1);
    O(this, po);
    L(this, po, t);
  }
  get canUndo() {
    return p(this, Ne) >= 0;
  }
  get canRedo() {
    return p(this, Ne) < p(this, Ee).length - 2;
  }
  reset() {
    L(this, Ee, []), L(this, Ne, -1);
  }
  record(t) {
    L(this, Ee, p(this, Ee).slice(0, p(this, Ne) + 1)), p(this, Ee).push(t), p(this, Ee).length > p(this, po) && p(this, Ee).shift(), L(this, Ne, p(this, Ee).length - 1);
  }
  undo(t) {
    if (!this.canUndo) return null;
    p(this, Ne) === p(this, Ee).length - 1 && p(this, Ee).push(t);
    const n = p(this, Ee)[p(this, Ne)];
    return sl(this, Ne)._--, n;
  }
  redo() {
    return this.canRedo ? (sl(this, Ne)._++, p(this, Ee)[p(this, Ne) + 1]) : null;
  }
};
Ee = new WeakMap(), Ne = new WeakMap(), po = new WeakMap(), s(Pd, "EditorHistoryStack");
let qc = Pd;
var ot, cn, yo, bo, vo, Eo;
const Fd = class Fd {
  constructor({
    debounceMs: t = 120,
    setTimeoutFn: n = globalThis.setTimeout,
    clearTimeoutFn: i = globalThis.clearTimeout,
    onFlush: r = null
  } = {}) {
    O(this, ot, null);
    O(this, cn, null);
    O(this, yo);
    O(this, bo);
    O(this, vo);
    O(this, Eo);
    L(this, yo, t), L(this, bo, n), L(this, vo, i), L(this, Eo, r);
  }
  get hasPending() {
    return p(this, ot) != null;
  }
  queue({ entryPath: t, tweenIndex: n, patch: i }) {
    var r;
    t != null && (L(this, ot, {
      ...p(this, ot) ?? {},
      entryPath: t,
      tweenIndex: n,
      patch: { ...((r = p(this, ot)) == null ? void 0 : r.patch) ?? {}, ...i }
    }), this.cancelTimer(), L(this, cn, p(this, bo).call(this, () => {
      L(this, cn, null), this.flush();
    }, p(this, yo))));
  }
  flush() {
    var n;
    if (!p(this, ot)) return null;
    const t = p(this, ot);
    return L(this, ot, null), (n = p(this, Eo)) == null || n.call(this, t), t;
  }
  cancelTimer() {
    p(this, cn) !== null && (p(this, vo).call(this, p(this, cn)), L(this, cn, null));
  }
  dispose() {
    this.cancelTimer(), L(this, ot, null);
  }
};
ot = new WeakMap(), cn = new WeakMap(), yo = new WeakMap(), bo = new WeakMap(), vo = new WeakMap(), Eo = new WeakMap(), s(Fd, "EditorTweenChangeBuffer");
let Uc = Fd;
function zp(e) {
  return Math.max(500, e.duration ?? 500);
}
s(zp, "computeStepDuration");
function tA(e) {
  var i;
  const t = ((i = e.parallel) == null ? void 0 : i.branches) ?? [];
  let n = 0;
  for (const r of t) {
    let o = 0;
    for (const a of r)
      o += Yp(a);
    n = Math.max(n, o);
  }
  return Math.max(500, n);
}
s(tA, "computeParallelDuration");
function Yp(e) {
  return e.delay != null ? e.delay : e.await != null || e.emit != null || e.transitionTo != null ? 0 : e.sound != null ? e.sound.fireAndForget ? 0 : e.sound.duration ?? 0 : e.stopSound != null ? 0 : e.parallel != null ? tA(e) : zp(e);
}
s(Yp, "computeTimelineEntryDuration");
function Zu(e = []) {
  return e.reduce((t, n) => t + Yp(n), 0);
}
s(Zu, "computeTotalDuration");
function nA(e) {
  if (e <= 0) return "0s";
  if (e < 1e3) return `${e}ms`;
  const t = e / 1e3;
  return t % 1 === 0 ? `${t}s` : `${t.toFixed(1)}s`;
}
s(nA, "formatDuration");
function iA(e, t) {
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
  let u = Gf;
  for (const b of a) {
    const S = n[b], v = Zu(S.timeline ?? []), T = nA(v), k = b === i, C = b === t, I = !o.has(b), A = H0;
    c.push({
      name: b,
      durationMs: v,
      durationLabel: T,
      isEntry: k,
      isActive: C,
      isOrphan: I,
      leftPx: u,
      widthPx: A,
      hasGate: !!S.gate,
      gateEvent: ((m = S.gate) == null ? void 0 : m.event) ?? null
    }), u += A + Wf;
  }
  const d = [], f = new Map(c.map((b) => [b.name, b]));
  for (const b of a) {
    const S = n[b];
    if (!S.next) continue;
    const v = typeof S.next == "string" ? S.next : (g = S.next) == null ? void 0 : g.segment;
    if (!v) continue;
    const T = f.get(b), k = f.get(v);
    if (!T || !k) continue;
    const C = n[v], I = ((y = C == null ? void 0 : C.gate) == null ? void 0 : y.event) ?? null, A = typeof S.next == "object" && ((E = S.next) == null ? void 0 : E.scene);
    d.push({
      fromName: b,
      toName: v,
      gateLabel: I,
      isCrossScene: A,
      fromRightPx: T.leftPx + T.widthPx,
      toLeftPx: k.leftPx
    });
  }
  const h = u - Wf + Gf;
  return { nodes: c, edges: d, totalWidthPx: h };
}
s(iA, "computeSegmentGraph");
function rA(e) {
  return { stepDuration: zp(e), detachOverflow: 0 };
}
s(rA, "computeStepDurations");
function oA(e, t) {
  if (e <= 0) return 0.1;
  const n = t / e;
  return Math.max(0.03, Math.min(0.5, n));
}
s(oA, "computeSwimlaneScale");
function aA(e) {
  const t = e.tweens ?? [];
  if (t.length === 0) return "Empty";
  const n = t[0], i = (n.target ?? "").replace(/^tag:/, "#"), r = n.attribute ?? "";
  return n.type === "camera-pan" ? "Pan" : r === "alpha" ? `Fade ${i}` : r === "x" || r === "y" ? `Move ${i}` : n.type === "light-color" ? `Light ${i}` : n.type === "sound-prop" ? `Sound ${i}` : i ? `${i}` : "Step";
}
s(aA, "deriveStepLabel");
function Kp({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const o = Math.max(R0, e.delay * n);
  return {
    block: { type: "delay", leftPx: t, widthPx: o, label: `${e.delay}ms`, entryPath: i, selected: r },
    widthPx: o
  };
}
s(Kp, "createDelayBlock");
function Jp({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  return {
    block: { type: "emit", leftPx: t, widthPx: Na, label: "Emit", entryPath: n, selected: i, isMarker: !0 },
    signal: { signal: e.emit, centerPx: t + Na / 2 }
  };
}
s(Jp, "createEmitBlock");
function Xp({ leftPx: e, entryPath: t, selected: n }) {
  return { type: "stopSound", leftPx: e, widthPx: Na, label: "Stop", entryPath: t, selected: n, isMarker: !0 };
}
s(Xp, "createStopSoundBlock");
function Pa({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r, marker: o = !1 }) {
  const a = (e.sound.src || "").split("/").pop() || "Sound", l = e.sound.duration ?? 0, c = o ? Na : l > 0 ? Math.max(Pc, l * n) : Pc, u = (e.sound.loop ?? !1) && l <= 0 && !o;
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
s(Pa, "createSoundBlock");
function Qp({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r }) {
  const { stepDuration: o } = rA(e), a = Math.max($0, o * n);
  return {
    block: { type: "step", leftPx: t, widthPx: a, label: aA(e), entryPath: i, selected: r },
    widthPx: a
  };
}
s(Qp, "createStepBlock");
function sA({ entry: e, leftPx: t, entryPath: n, selected: i }) {
  var a, l;
  const r = ((a = e.await) == null ? void 0 : a.event) ?? "click";
  return {
    block: {
      type: "await",
      leftPx: t,
      widthPx: Tl,
      label: r,
      entryPath: n,
      selected: i,
      isGate: !0,
      gateIcon: r === "tile-click" ? "fa-hand-pointer" : r === "signal" ? "fa-bolt" : "fa-pause"
    },
    awaitSignal: ((l = e.await) == null ? void 0 : l.event) === "signal" ? { signal: e.await.signal, centerPx: t + Tl / 2 } : null,
    widthPx: Tl
  };
}
s(sA, "createAwaitBlock");
function lA(e, t, n, i, r) {
  const o = [], a = [], l = [];
  let c = t;
  for (let u = 0; u < e.length; u++) {
    const d = e[u], f = `${i}.${u}`, h = r === f;
    if (d.delay != null) {
      const { block: m, widthPx: g } = Kp({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    } else if (d.await != null) {
      const { block: m, awaitSignal: g, widthPx: y } = sA({ entry: d, leftPx: c, entryPath: f, selected: h });
      o.push(m), g && l.push(g), c += y;
    } else if (d.emit != null) {
      const { block: m, signal: g } = Jp({ entry: d, leftPx: c, entryPath: f, selected: h });
      m.label = "emit", o.push(m), a.push(g);
    } else if (d.sound != null)
      if (d.sound.fireAndForget ?? !1)
        o.push(Pa({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h, marker: !0 }));
      else {
        const g = Pa({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
        o.push(g), c += g.widthPx;
      }
    else if (d.stopSound != null)
      o.push(Xp({ leftPx: c, entryPath: f, selected: h }));
    else {
      const { block: m, widthPx: g } = Qp({ entry: d, leftPx: c, scale: n, entryPath: f, selected: h });
      o.push(m), c += g;
    }
  }
  return { blocks: o, width: c - t, emits: a, awaits: l };
}
s(lA, "computeBranchLane");
function cA({ fafLanes: e, entry: t, leftPx: n, scale: i, entryPath: r, selected: o }) {
  const a = Pa({ entry: t, leftPx: n, scale: i, entryPath: r, selected: o });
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
s(cA, "packFireAndForgetSound");
function uA(e) {
  const t = [];
  for (const n of e.emits)
    for (const i of e.awaits) {
      if (n.signal !== i.signal) continue;
      const r = n.centerPx, o = nm(n.laneIndex) + En / 2, a = i.centerPx, l = nm(i.laneIndex) + En / 2, c = l - o, u = (r + a) / 2, d = o + Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20), f = l - Math.sign(c || 1) * Math.min(40, Math.abs(c) * 0.5 + 20);
      t.push({
        pathD: `M ${r} ${o} C ${u} ${d}, ${u} ${f}, ${a} ${l}`,
        signal: n.signal
      });
    }
  return t;
}
s(uA, "computeSignalArcs");
function dA(e, t) {
  const n = [];
  if (e <= 0) return n;
  const i = t * 1e3;
  let r;
  i >= 200 ? r = 500 : i >= 80 ? r = 1e3 : i >= 40 ? r = 2e3 : r = 5e3;
  for (let o = 0; o <= e + r; o += r) {
    const a = o >= 1e3 ? `${(o / 1e3).toFixed(o % 1e3 === 0 ? 0 : 1)}s` : `${o}ms`;
    n.push({ px: Pr + o * t, label: a });
  }
  return n;
}
s(dA, "computeTimeMarkers");
function fA(e) {
  const t = [];
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n], r = e[n + 1], o = i.leftPx + i.widthPx + (r.leftPx - (i.leftPx + i.widthPx)) / 2, a = Dr + En / 2;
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
s(fA, "computeInsertionPoints");
function mA({ fafLanes: e, fafLaneStartIndex: t }) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t + i;
    for (const o of e[i].blocks) {
      const a = o.leftPx, l = Dr + En, c = Dr + (1 + r) * En + En / 2;
      n.push({ x: a, y1: l, y2: c });
    }
  }
  return n;
}
s(mA, "computeFireAndForgetConnectors");
function nm(e) {
  return Dr + e * En;
}
s(nm, "laneIndexToY");
function hA(e, { selectedPath: t, windowWidth: n }) {
  const i = Zu(e), r = n - 70 - 100, o = oA(i, r), a = [], l = [], c = { emits: [], awaits: [] }, u = [];
  a.push({
    type: "setup",
    leftPx: 0,
    widthPx: Pr,
    label: "Setup",
    entryPath: "setup",
    selected: t === "setup"
  });
  let d = Pr;
  for (let m = 0; m < e.length; m++) {
    const g = gA({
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
    widthPx: Vf,
    label: "Landing",
    entryPath: "landing",
    selected: t === "landing"
  }), d += Vf;
  const f = l.flatMap((m) => m.lanes), h = f.length;
  for (const m of u)
    f.push({ label: m.label, blocks: m.blocks });
  return {
    mainBlocks: a,
    subLanes: f,
    signalArcs: uA(c),
    fafConnectors: mA({ fafLanes: u, fafLaneStartIndex: h }),
    timeMarkers: dA(i, o),
    insertionPoints: fA(a),
    totalWidthPx: Math.max(d, 200),
    swimlaneHeightPx: Dr + (1 + f.length) * En,
    totalDurationMs: i
  };
}
s(hA, "computeLanes");
function gA({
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
    const { block: h, widthPx: m } = Kp({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
    return { block: h, advancePx: m };
  }
  if (e.emit != null) {
    const { block: h, signal: m } = Jp({ entry: e, leftPx: n, entryPath: c, selected: u });
    return a.emits.push({ ...m, laneIndex: 0 }), { block: h, advancePx: 0 };
  }
  if (e.sound != null)
    return pA({ entry: e, cursorPx: n, scale: i, entryPath: c, selected: u, fafLanes: l });
  if (e.stopSound != null)
    return { block: Xp({ leftPx: n, entryPath: c, selected: u }), advancePx: 0 };
  if (e.parallel != null)
    return yA({
      entry: e,
      index: t,
      cursorPx: n,
      scale: i,
      selectedPath: r,
      selected: u,
      subLaneGroups: o,
      signals: a
    });
  const { block: d, widthPx: f } = Qp({ entry: e, leftPx: n, scale: i, entryPath: c, selected: u });
  return { block: d, advancePx: f };
}
s(gA, "layoutTimelineEntry");
function pA({ entry: e, cursorPx: t, scale: n, entryPath: i, selected: r, fafLanes: o }) {
  if (e.sound.fireAndForget ?? !1)
    return cA({ fafLanes: o, entry: e, leftPx: t, scale: n, entryPath: i, selected: r }), { block: null, advancePx: 0 };
  const l = Pa({ entry: e, leftPx: t, scale: n, entryPath: i, selected: r });
  return { block: l, advancePx: l.widthPx };
}
s(pA, "layoutSoundEntry");
function yA({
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
    const m = `timeline.${t}.parallel.branches.${h}`, { blocks: g, width: y, emits: E, awaits: b } = lA(
      c[h],
      n,
      i,
      m,
      r
    );
    u.push({ label: `Br ${h + 1}`, blocks: g }), d = Math.max(d, y);
    const S = a.length * 10 + h + 1;
    for (const v of E) l.emits.push({ ...v, laneIndex: S });
    for (const v of b) l.awaits.push({ ...v, laneIndex: S });
  }
  const f = Math.max(Pc, d);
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
s(yA, "layoutParallelEntry");
function bA({
  scene: e,
  state: t,
  selectedPath: n = null,
  expandedTweens: i = /* @__PURE__ */ new Set(),
  dirty: r = !1,
  canUndo: o = !1,
  canRedo: a = !1,
  windowWidth: l = 1100
}) {
  const c = iA(t, t.activeSegmentName), u = hA(t.timeline, { selectedPath: n, windowWidth: l }), d = n != null ? Z0(n, { state: t, expandedTweens: i }) : null, f = t.listCinematicNames(), h = t.activeCinematicName, g = t.listSegmentNames().length > 1, y = t.activeSegment, E = (y == null ? void 0 : y.gate) ?? null, b = (y == null ? void 0 : y.next) ?? null, S = typeof b == "string" ? b : (b == null ? void 0 : b.segment) ?? null;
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
    activeSegmentNext: S,
    activeSegmentSetupCount: Object.keys((y == null ? void 0 : y.setup) ?? {}).length,
    activeSegmentLandingCount: Object.keys((y == null ? void 0 : y.landing) ?? {}).length,
    // Footer
    trigger: t.trigger,
    tracking: t.tracking,
    synchronized: t.synchronized,
    triggerOptions: B0.map((v) => ({
      ...v,
      selected: v.value === t.trigger
    })),
    entryCount: t.timeline.length,
    totalDuration: u.totalDurationMs,
    targetCount: j0(t),
    setupCount: Object.keys(t.setup ?? {}).length,
    landingCount: Object.keys(t.landing ?? {}).length
  };
}
s(bA, "buildCinematicEditorContext");
var Gm, un, Sn, la, Zp;
const Xe = class Xe extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    O(this, Sn);
    O(this, un, null);
    L(this, un, n.scene ?? canvas.scene ?? null);
  }
  async _prepareContext() {
    var r, o, a;
    const n = p(this, Sn, la), i = ((o = n == null ? void 0 : n.getSeenStatus) == null ? void 0 : o.call(n, (r = p(this, un)) == null ? void 0 : r.id)) ?? [];
    return {
      sceneName: ((a = p(this, un)) == null ? void 0 : a.name) ?? "No scene",
      users: i.map((l) => ({
        ...l,
        statusLabel: l.seen ? "Seen" : "Not seen",
        statusClass: l.seen ? "cinematic-tracking__status--seen" : "cinematic-tracking__status--unseen"
      })),
      hasAnyTracked: i.some((l) => l.seen)
    };
  }
  _onRender(n, i) {
    super._onRender(n, i), M(this, Sn, Zp).call(this);
  }
};
un = new WeakMap(), Sn = new WeakSet(), la = /* @__PURE__ */ s(function() {
  var n, i;
  return (i = (n = game.modules.get(_)) == null ? void 0 : n.api) == null ? void 0 : i.cinematic;
}, "#api"), Zp = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && (n.querySelectorAll("[data-action='reset-user']").forEach((o) => {
    o.addEventListener("click", async () => {
      var c;
      const a = o.dataset.userId;
      if (!a) return;
      const l = p(this, Sn, la);
      l != null && l.resetForUser && (await l.resetForUser((c = p(this, un)) == null ? void 0 : c.id, a), this.render({ force: !0 }));
    });
  }), (i = n.querySelector("[data-action='reset-all']")) == null || i.addEventListener("click", async () => {
    var a;
    const o = p(this, Sn, la);
    o != null && o.resetForAll && (await o.resetForAll((a = p(this, un)) == null ? void 0 : a.id), this.render({ force: !0 }));
  }), (r = n.querySelector("[data-action='refresh']")) == null || r.addEventListener("click", () => {
    this.render({ force: !0 });
  }));
}, "#bindEvents"), s(Xe, "CinematicTrackingApplication"), V(Xe, "APP_ID", `${_}-cinematic-tracking`), V(Xe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Xe, Xe, "DEFAULT_OPTIONS"),
  {
    id: Xe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Gm = te(Xe, Xe, "DEFAULT_OPTIONS")) == null ? void 0 : Gm.classes) ?? [], "eidolon-cinematic-tracking-window", "themed"])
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
)), V(Xe, "PARTS", {
  content: {
    template: `modules/${_}/templates/cinematic-tracking.html`
  }
});
let jc = Xe;
function vA(e, t) {
  var n, i, r, o, a, l, c, u, d;
  (n = e.querySelector("[data-action='save']")) == null || n.addEventListener("click", () => t.save()), (i = e.querySelector("[data-action='play-preview']")) == null || i.addEventListener("click", () => t.play()), (r = e.querySelector("[data-action='reset-tracking']")) == null || r.addEventListener("click", () => t.resetTracking()), (o = e.querySelector("[data-action='export-json']")) == null || o.addEventListener("click", () => t.exportJSON()), (a = e.querySelector("[data-action='undo']")) == null || a.addEventListener("click", () => t.undo()), (l = e.querySelector("[data-action='redo']")) == null || l.addEventListener("click", () => t.redo()), (c = e.querySelector("[data-action='validate']")) == null || c.addEventListener("click", () => t.validate()), (u = e.querySelector("[data-action='import-json']")) == null || u.addEventListener("click", () => t.importJSON()), (d = e.querySelector("[data-action='open-tracking']")) == null || d.addEventListener("click", () => {
    new jc({ scene: t.scene }).render(!0);
  });
}
s(vA, "bindToolbarEvents");
function EA(e, t) {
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
      content: `<label style="display:flex;align-items:center;gap:0.5rem"><span>Name:</span><input id="cinematic-rename" type="text" style="flex:1" value="${kt(a)}" /></label>`,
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
s(EA, "bindCinematicSelectorEvents");
function SA(e, t) {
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
        const l = Qf(n), c = Qf(a);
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
s(SA, "bindSwimlaneEvents");
function TA(e, t) {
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
    Da("setup", { state: t.state, mutate: t.mutate });
  }), (l = e.querySelector("[data-action='edit-landing']")) == null || l.addEventListener("click", () => {
    Da("landing", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-before']")) == null || c.addEventListener("click", () => {
    tm("before", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (u = e.querySelector("[data-action='edit-after']")) == null || u.addEventListener("click", () => {
    tm("after", { selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
  }), (d = e.querySelector("[data-action='change-trigger']")) == null || d.addEventListener("change", (m) => {
    t.mutate((g) => g.setTrigger(m.target.value));
  }), (f = e.querySelector("[data-action='change-tracking']")) == null || f.addEventListener("change", (m) => {
    t.mutate((g) => g.setTracking(m.target.checked));
  }), (h = e.querySelector("[data-action='change-synchronized']")) == null || h.addEventListener("change", (m) => {
    t.mutate((g) => g.setSynchronized(m.target.checked));
  });
}
s(TA, "bindDetailPanelEvents");
function im(e = {}) {
  return {
    selections: [...e.selections ?? []],
    placeableType: e.placeableType ?? "Tile",
    tagMode: e.tagMode ?? "any"
  };
}
s(im, "createPlaceablePickerState");
function CA(e, t) {
  const n = typeof t == "string" ? t.trim() : "";
  if (!n) return !1;
  const i = n.split(",").map((o) => o.trim()).filter(Boolean);
  if (i.length === 0) return !1;
  const r = Hp(i, e.tagMode);
  return !r || e.selections.includes(r) ? !1 : (e.selections.push(r), !0);
}
s(CA, "addTagSelectorToPickerState");
function wA(e, t) {
  const n = ty(t);
  return !n || e.selections.includes(n) ? !1 : (e.selections.push(n), !0);
}
s(wA, "addIdSelectorToPickerState");
function LA(e, t) {
  const n = ty(t);
  if (!n) return !1;
  const i = e.selections.indexOf(n);
  return i >= 0 ? e.selections.splice(i, 1) : e.selections.push(n), !0;
}
s(LA, "toggleIdSelectorInPickerState");
function IA(e, t) {
  return !Number.isInteger(t) || t < 0 || t >= e.selections.length ? !1 : (e.selections.splice(t, 1), !0);
}
s(IA, "removePickerSelectionAt");
function ey(e, t = kn) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e) {
    const r = Vu(i);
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
s(ey, "getPickerSelectedIds");
function kA({
  state: e,
  tilePlaceables: t = [],
  resolveSelector: n = kn
}) {
  const i = ey(e.selections, n), r = t.map((o, a) => {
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
s(kA, "createPlaceablePickerViewModel");
function AA({ rawTags: e, tagMode: t, tagger: n, sceneId: i }) {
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
s(AA, "getTagPreviewMessage");
function ty(e) {
  return e ? `id:${e}` : "";
}
s(ty, "buildIdSelector");
function OA({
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
    MA({ root: e, state: t, getTagger: l, getSceneId: c });
  }), u == null || u.addEventListener("keydown", (y) => {
    y.key === "Enter" && (y.preventDefault(), rm({ root: e, state: t, render: n }));
  }), (f = e.querySelector("[data-action='add-tag-selector']")) == null || f.addEventListener("click", () => {
    rm({ root: e, state: t, render: n });
  }), (h = e.querySelector("[data-action='toggle-pick-mode']")) == null || h.addEventListener("click", () => {
    i();
  }), e.querySelectorAll("[data-action='toggle-tile']").forEach((y) => {
    y.addEventListener("click", () => {
      const E = y.dataset.docId;
      E && LA(t, E) && n();
    }), y.addEventListener("mouseenter", () => {
      const E = y.dataset.docId;
      E && a.hoverByDocumentId(E);
    }), y.addEventListener("mouseleave", () => {
      a.clearHover();
    });
  }), e.querySelectorAll("[data-action='remove-selection']").forEach((y) => {
    y.addEventListener("click", () => {
      const E = Number(y.dataset.selectionIndex);
      IA(t, E) && n();
    });
  }), (m = e.querySelector("[data-action='apply']")) == null || m.addEventListener("click", () => {
    r();
  }), (g = e.querySelector("[data-action='cancel']")) == null || g.addEventListener("click", () => {
    o();
  });
}
s(OA, "bindPlaceablePickerEvents");
function rm({ root: e, state: t, render: n }) {
  var a;
  const i = e.querySelector("[data-role='tag-input']"), r = (a = i == null ? void 0 : i.value) == null ? void 0 : a.trim(), o = CA(t, r);
  i && (i.value = ""), o && n();
}
s(rm, "addTagSelector");
function MA({ root: e, state: t, getTagger: n, getSceneId: i }) {
  const r = e.querySelector("[data-role='tag-input']"), o = e.querySelector("[data-role='tag-preview']");
  !r || !o || (o.textContent = AA({
    rawTags: r.value,
    tagMode: t.tagMode,
    tagger: n(),
    sceneId: i()
  }));
}
s(MA, "updateTagPreview");
const xA = {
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
function _A(e = {}, t = xA) {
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
s(_A, "resolveHighlightStyle");
function NA(e, t = {}, {
  canvasRef: n = globalThis.canvas,
  PIXIRef: i = globalThis.PIXI
} = {}) {
  var c, u, d, f;
  if (!e || !(i != null && i.Graphics)) return null;
  const r = _A(t), o = {
    placeable: e,
    mode: r.mode,
    border: null,
    sprite: null,
    pulseData: null
  }, a = DA(e, r, i);
  e.addChild(a), o.border = a;
  const l = FA(e, r, i);
  if (l && ((d = (u = (c = n == null ? void 0 : n.controls) == null ? void 0 : c.debug) == null ? void 0 : u.addChild) == null || d.call(u, l), o.sprite = l), r.pulse && ((f = n == null ? void 0 : n.app) != null && f.ticker)) {
    const h = PA(o, r);
    n.app.ticker.add(h.fn), o.pulseData = h;
  }
  return o;
}
s(NA, "createHighlightEntry");
function ny(e, { canvasRef: t = globalThis.canvas } = {}) {
  var n, i, r;
  e && (e.pulseData && ((r = (i = (n = t == null ? void 0 : t.app) == null ? void 0 : n.ticker) == null ? void 0 : i.remove) == null || r.call(i, e.pulseData.fn), e.pulseData = null), e.border && (om(e.border), e.border = null), e.sprite && (om(e.sprite), e.sprite = null));
}
s(ny, "destroyHighlightEntry");
function DA(e, t, n) {
  var a, l;
  const i = ((a = e.document) == null ? void 0 : a.width) ?? e.w ?? 100, r = ((l = e.document) == null ? void 0 : l.height) ?? e.h ?? 100, o = new n.Graphics();
  return o.lineStyle(t.borderWidth, t.borderColor, t.borderAlpha), o.drawRect(0, 0, i, r), o;
}
s(DA, "createBorderGraphic");
function PA(e, t) {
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
s(PA, "createPulseData");
function FA(e, t, n) {
  var o, a;
  const i = e.mesh;
  if (!((o = i == null ? void 0 : i.texture) != null && o.baseTexture) || !((a = n == null ? void 0 : n.Sprite) != null && a.from)) return null;
  const r = n.Sprite.from(i.texture);
  return r.isSprite = !0, r.anchor.set(i.anchor.x, i.anchor.y), r.width = i.width, r.height = i.height, r.scale = i.scale, r.position = e.center, r.angle = i.angle, r.alpha = t.spriteAlpha, r.tint = t.spriteTint, r.name = "eidolonPickerHighlight", r;
}
s(FA, "createTintSprite");
function om(e) {
  e.parent && e.parent.removeChild(e), e.destroy({ children: !0 });
}
s(om, "removeAndDestroy");
const Fr = /* @__PURE__ */ new WeakMap(), Fa = /* @__PURE__ */ new Set();
function $a(e, t = {}) {
  if (!e) return !1;
  nr(e);
  const n = NA(e, t);
  return n ? (Fr.set(e, n), Fa.add(n), !0) : !1;
}
s($a, "addHighlight");
function nr(e) {
  if (!e) return;
  const t = Fr.get(e);
  t && (ny(t), Fa.delete(t), Fr.delete(e));
}
s(nr, "removeHighlight");
function iy(e) {
  return Fr.has(e);
}
s(iy, "hasHighlight");
function ry() {
  for (const e of Fa)
    ny(e), Fr.delete(e.placeable);
  Fa.clear();
}
s(ry, "clearAllHighlights");
function $A({
  getSelections: e,
  getTilePlaceables: t,
  resolveSelectorFn: n = kn
}) {
  let i = null;
  const r = /* @__PURE__ */ s(() => {
    var d;
    const c = ey(e(), n), u = t();
    for (const f of u) {
      const h = (d = f.document) == null ? void 0 : d.id;
      if (!h) continue;
      const m = c.has(h), g = f === i, y = iy(f);
      m && !g && !y ? $a(f, { mode: "selected" }) : !m && y && !g && nr(f);
    }
  }, "refreshSelectionHighlights");
  return {
    refreshSelectionHighlights: r,
    hoverByDocumentId: /* @__PURE__ */ s((c) => {
      const u = t().find((d) => {
        var f;
        return ((f = d.document) == null ? void 0 : f.id) === c;
      });
      u && (i = u, $a(u, { mode: "hover" }));
    }, "hoverByDocumentId"),
    clearHover: /* @__PURE__ */ s(() => {
      i && (nr(i), i = null, r());
    }, "clearHover"),
    clearAll: /* @__PURE__ */ s(() => {
      i = null, ry();
    }, "clearAll")
  };
}
s($A, "createPlaceablePickerHighlightController");
let am = null, vi = null;
async function RA() {
  return am ?? (am = Promise.resolve().then(() => Kb).then((e) => (vi = e, e))), am;
}
s(RA, "loadPickModeApi");
function qo() {
  var e;
  (e = vi == null ? void 0 : vi.cancelPickMode) == null || e.call(vi);
}
s(qo, "cancelLoadedPickMode");
var zm, vt, Ie, So, To, De, Wt, Mt, oy, ay, sy, ly;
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
    O(this, Mt);
    /** @type {{selections: string[], placeableType: string, tagMode: string}} */
    O(this, vt, im());
    /** @type {boolean} Whether pick mode is active. */
    O(this, Ie, !1);
    /** @type {((selectors: string[]) => void) | null} */
    O(this, So, null);
    /** @type {(() => void) | null} */
    O(this, To, null);
    /** @type {Promise resolve function for the open() API. */
    O(this, De, null);
    O(this, Wt, null);
    L(this, vt, im(n)), L(this, So, n.onApply ?? null), L(this, To, n.onCancel ?? null), L(this, Wt, $A({
      getSelections: /* @__PURE__ */ s(() => p(this, vt).selections, "getSelections"),
      getTilePlaceables: /* @__PURE__ */ s(() => {
        var i;
        return ((i = canvas.tiles) == null ? void 0 : i.placeables) ?? [];
      }, "getTilePlaceables"),
      resolveSelectorFn: kn
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return {
      ...kA({
        state: p(this, vt),
        tilePlaceables: ((n = canvas.tiles) == null ? void 0 : n.placeables) ?? [],
        resolveSelector: kn
      }),
      pickModeActive: p(this, Ie)
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), OA({
      root: this.element,
      state: p(this, vt),
      render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
      togglePickMode: /* @__PURE__ */ s(() => M(this, Mt, oy).call(this), "togglePickMode"),
      apply: /* @__PURE__ */ s(() => M(this, Mt, sy).call(this), "apply"),
      cancel: /* @__PURE__ */ s(() => M(this, Mt, ly).call(this), "cancel"),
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
    return p(this, Ie) && (qo(), L(this, Ie, !1)), p(this, Wt).clearAll(), p(this, De) && (p(this, De).call(this, null), L(this, De, null)), super._onClose(n);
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
vt = new WeakMap(), Ie = new WeakMap(), So = new WeakMap(), To = new WeakMap(), De = new WeakMap(), Wt = new WeakMap(), Mt = new WeakSet(), oy = /* @__PURE__ */ s(async function() {
  if (p(this, Ie)) {
    qo(), L(this, Ie, !1), this.render({ force: !0 });
    return;
  }
  const { enterPickMode: n } = await RA();
  L(this, Ie, !0), n({
    placeableType: p(this, vt).placeableType,
    onPick: /* @__PURE__ */ s((i) => {
      M(this, Mt, ay).call(this, i.id);
    }, "onPick"),
    onCancel: /* @__PURE__ */ s(() => {
      L(this, Ie, !1), this.render({ force: !0 });
    }, "onCancel")
  }), this.render({ force: !0 });
}, "#togglePickMode"), ay = /* @__PURE__ */ s(function(n) {
  wA(p(this, vt), n) && this.render({ force: !0 });
}, "#addIdSelector"), // ── Apply / Cancel ──────────────────────────────────────────────────
sy = /* @__PURE__ */ s(function() {
  var i;
  p(this, Ie) && (qo(), L(this, Ie, !1)), p(this, Wt).clearAll();
  const n = [...p(this, vt).selections];
  (i = p(this, So)) == null || i.call(this, n), p(this, De) && (p(this, De).call(this, n), L(this, De, null)), this.close({ force: !0 });
}, "#doApply"), ly = /* @__PURE__ */ s(function() {
  var n;
  p(this, Ie) && (qo(), L(this, Ie, !1)), p(this, Wt).clearAll(), (n = p(this, To)) == null || n.call(this), p(this, De) && (p(this, De).call(this, null), L(this, De, null)), this.close({ force: !0 });
}, "#doCancel"), s(Be, "PlaceablePickerApplication"), V(Be, "APP_ID", `${_}-placeable-picker`), V(Be, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Be, Be, "DEFAULT_OPTIONS"),
  {
    id: Be.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((zm = te(Be, Be, "DEFAULT_OPTIONS")) == null ? void 0 : zm.classes) ?? [], "eidolon-placeable-picker-window", "themed"])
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
)), V(Be, "PARTS", {
  content: {
    template: `modules/${_}/templates/placeable-picker.html`
  }
});
let Ra = Be;
function HA(e, t) {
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
      const o = t.getEntryAtPath(t.selectedPath), a = ((d = (u = o == null ? void 0 : o.tweens) == null ? void 0 : u[i]) == null ? void 0 : d.target) ?? "", l = a ? [a] : [], c = await Ra.open({ selections: l });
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
          const c = qp[l], u = { type: l };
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
s(HA, "bindTweenFieldEvents");
function BA(e, t) {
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
    b.id || (b.id = Yf(E));
    const S = await Kf(E);
    S > 0 && (b.duration = S), n(g, y, b);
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
        b.id || (b.id = Yf(E));
        const S = await Kf(E);
        S > 0 && (b.duration = S), n(m, g, b);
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
s(BA, "bindSoundFieldEvents");
function qA(e, t) {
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
    Qk({ selectedPath: t.selectedPath, state: t.state, mutate: t.mutate });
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
s(qA, "bindSpecialEntryEvents");
function UA(e, t) {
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
s(UA, "bindSegmentGraphEvents");
function jA(e, t) {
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
    const { enterPickMode: d } = await Promise.resolve().then(() => Kb);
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
      const m = f.target.value.trim(), g = m ? m.split(",").map((S) => S.trim()).filter(Boolean) : void 0, y = { ...h.animation ?? {} };
      g != null && g.length ? y[d] = g.length === 1 ? g[0] : g : delete y[d];
      const E = { ...h, animation: Object.keys(y).length ? y : void 0 };
      E.animation || delete E.animation, t.setSegmentGate(E);
    });
  (a = e.querySelector("[data-action='change-segment-next']")) == null || a.addEventListener("change", (u) => {
    const d = u.target.value;
    t.setSegmentNext(d || null);
  }), (l = e.querySelector("[data-action='edit-segment-setup']")) == null || l.addEventListener("click", () => {
    Da("setup", { state: t.state, mutate: t.mutate });
  }), (c = e.querySelector("[data-action='edit-segment-landing']")) == null || c.addEventListener("click", () => {
    Da("landing", { state: t.state, mutate: t.mutate });
  });
}
s(jA, "bindSegmentDetailEvents");
function VA(e, t) {
  e instanceof HTMLElement && (vA(e, t), EA(e, t), UA(e, t), SA(e, t), TA(e, t), HA(e, t), BA(e, t), qA(e, t), jA(e, t));
}
s(VA, "bindCinematicEditorEvents");
const WA = Object.freeze([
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
]), GA = Object.freeze(
  WA.map((e) => `modules/${_}/templates/cinematic-editor/${e}.html`)
);
let sm = null;
async function zA(e = globalThis.loadTemplates) {
  var n, i, r;
  const t = e ?? ((r = (i = (n = globalThis.foundry) == null ? void 0 : n.applications) == null ? void 0 : i.handlebars) == null ? void 0 : r.loadTemplates);
  typeof t == "function" && (sm ?? (sm = t(GA)), await sm);
}
s(zA, "ensureCinematicEditorPartialsLoaded");
const YA = P("cinematic.editor");
var Ym, Et, J, at, dn, St, Gt, ye, Gi, Zn, ei, zi, z, cy, uy, dy, fy, Wc, Gc, my, zc, hy, gy, py, yy, by;
const Qe = class Qe extends $e(Fe) {
  constructor(n = {}) {
    super(n);
    O(this, z);
    O(this, Et, null);
    O(this, J, null);
    O(this, at, null);
    O(this, dn, /* @__PURE__ */ new Set());
    O(this, St, !1);
    O(this, Gt, new qc(50));
    O(this, ye, new Uc({
      debounceMs: 120,
      onFlush: /* @__PURE__ */ s((n) => {
        const i = eA(p(this, J), n);
        i.applied && (L(this, J, i.state), L(this, St, !0));
      }, "onFlush")
    }));
    O(this, Gi, null);
    O(this, Zn, null);
    O(this, ei, null);
    O(this, zi, null);
    L(this, Et, n.scene ?? canvas.scene ?? null), L(this, J, li.fromScene(p(this, Et))), L(this, Gi, new Bc({
      target: document,
      onUndo: /* @__PURE__ */ s(() => M(this, z, Wc).call(this), "onUndo"),
      onRedo: /* @__PURE__ */ s(() => M(this, z, Gc).call(this), "onRedo")
    })), L(this, Zn, new Hc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot")
    })), L(this, ei, new Fc({
      getRoot: /* @__PURE__ */ s(() => this.element, "getRoot"),
      getActiveSegmentName: /* @__PURE__ */ s(() => p(this, J).activeSegmentName, "getActiveSegmentName"),
      switchSegment: /* @__PURE__ */ s((i) => {
        L(this, J, p(this, J).switchSegment(i)), L(this, at, null), p(this, dn).clear(), this.render({ force: !0 });
      }, "switchSegment")
    })), L(this, zi, new Rc({
      getApi: /* @__PURE__ */ s(() => {
        var i, r;
        return (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic;
      }, "getApi"),
      onEvent: /* @__PURE__ */ s((i) => M(this, z, by).call(this, i), "onEvent")
    }));
  }
  // ── Context ───────────────────────────────────────────────────────────
  async _prepareContext() {
    var n;
    return await zA(), bA({
      scene: p(this, Et),
      state: p(this, J),
      selectedPath: p(this, at),
      expandedTweens: p(this, dn),
      dirty: p(this, St),
      canUndo: p(this, z, dy),
      canRedo: p(this, z, fy),
      windowWidth: ((n = this.position) == null ? void 0 : n.width) ?? 1100
    });
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), VA(this.element, M(this, z, cy).call(this)), p(this, zi).bind(), p(this, ei).restoreAfterRender(), p(this, Gi).bind();
  }
  async close(n = {}) {
    if ((await x0({
      dirty: p(this, St),
      force: n.force,
      flushPending: /* @__PURE__ */ s(() => {
        p(this, ye).hasPending && p(this, ye).flush();
      }, "flushPending"),
      save: /* @__PURE__ */ s(() => M(this, z, zc).call(this), "save"),
      DialogClass: Dialog
    })).proceed)
      return super.close(n);
  }
  async _onClose(n) {
    return p(this, ye).dispose(), p(this, Gi).dispose(), p(this, zi).dispose(), p(this, ei).dispose(), super._onClose(n);
  }
};
Et = new WeakMap(), J = new WeakMap(), at = new WeakMap(), dn = new WeakMap(), St = new WeakMap(), Gt = new WeakMap(), ye = new WeakMap(), Gi = new WeakMap(), Zn = new WeakMap(), ei = new WeakMap(), zi = new WeakMap(), z = new WeakSet(), cy = /* @__PURE__ */ s(function() {
  return Zk({
    getState: /* @__PURE__ */ s(() => p(this, J), "getState"),
    getSelectedPath: /* @__PURE__ */ s(() => p(this, at), "getSelectedPath"),
    getScene: /* @__PURE__ */ s(() => p(this, Et), "getScene"),
    getExpandedTweens: /* @__PURE__ */ s(() => p(this, dn), "getExpandedTweens"),
    getInsertMenuState: /* @__PURE__ */ s(() => p(this, Zn).state, "getInsertMenuState"),
    mutate: /* @__PURE__ */ s((n) => M(this, z, uy).call(this, n), "mutate"),
    setSelectedPath: /* @__PURE__ */ s((n) => {
      L(this, at, n), this.render({ force: !0 });
    }, "setSelectedPath"),
    render: /* @__PURE__ */ s(() => this.render({ force: !0 }), "render"),
    switchCinematic: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), L(this, J, p(this, J).switchCinematic(n)), L(this, at, null), p(this, dn).clear(), this.render({ force: !0 });
    }, "switchCinematic"),
    selectSegment: /* @__PURE__ */ s((n) => {
      p(this, ye).hasPending && p(this, ye).flush(), L(this, J, p(this, J).switchSegment(n)), L(this, at, null), p(this, dn).clear(), this.render({ force: !0 });
    }, "selectSegment"),
    queueTweenChange: /* @__PURE__ */ s((n, i) => M(this, z, my).call(this, n, i), "queueTweenChange"),
    flushTweenChanges: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushTweenChanges"),
    flushTweenChangesImmediate: /* @__PURE__ */ s(() => {
      p(this, ye).cancelTimer(), p(this, ye).flush();
    }, "flushTweenChangesImmediate"),
    showInsertMenu: /* @__PURE__ */ s((n, i, r) => p(this, Zn).show(n, i, r), "showInsertMenu"),
    hideInsertMenu: /* @__PURE__ */ s(() => p(this, Zn).hide(), "hideInsertMenu"),
    save: /* @__PURE__ */ s(() => M(this, z, zc).call(this), "save"),
    play: /* @__PURE__ */ s(() => M(this, z, hy).call(this), "play"),
    resetTracking: /* @__PURE__ */ s(() => M(this, z, gy).call(this), "resetTracking"),
    exportJSON: /* @__PURE__ */ s(() => M(this, z, py).call(this), "exportJSON"),
    validate: /* @__PURE__ */ s(() => M(this, z, yy).call(this), "validate"),
    undo: /* @__PURE__ */ s(() => M(this, z, Wc).call(this), "undo"),
    redo: /* @__PURE__ */ s(() => M(this, z, Gc).call(this), "redo")
  });
}, "#createEventContext"), // ── State mutation ────────────────────────────────────────────────────
uy = /* @__PURE__ */ s(function(n) {
  p(this, Gt).record(p(this, J)), L(this, J, n(p(this, J))), L(this, St, !0), this.render({ force: !0 });
}, "#mutate"), dy = /* @__PURE__ */ s(function() {
  return p(this, Gt).canUndo;
}, "#canUndo"), fy = /* @__PURE__ */ s(function() {
  return p(this, Gt).canRedo;
}, "#canRedo"), Wc = /* @__PURE__ */ s(function() {
  const n = p(this, Gt).undo(p(this, J));
  n && (L(this, J, n), L(this, St, !0), this.render({ force: !0 }));
}, "#undo"), Gc = /* @__PURE__ */ s(function() {
  const n = p(this, Gt).redo();
  n && (L(this, J, n), L(this, St, !0), this.render({ force: !0 }));
}, "#redo"), my = /* @__PURE__ */ s(function(n, i) {
  p(this, at) != null && p(this, ye).queue({ entryPath: p(this, at), tweenIndex: n, patch: i });
}, "#queueTweenChange"), zc = /* @__PURE__ */ s(async function() {
  var i, r;
  const n = await N0({
    scene: p(this, Et),
    state: p(this, J),
    loadState: /* @__PURE__ */ s((o, a) => li.fromScene(o, a), "loadState"),
    flushPending: /* @__PURE__ */ s(() => {
      p(this, ye).hasPending && p(this, ye).flush();
    }, "flushPending"),
    DialogClass: Dialog
  });
  (n.status === "saved" || n.status === "reloaded") && (L(this, J, n.state), L(this, St, n.dirty), n.resetHistory && p(this, Gt).reset(), n.notify && ((r = (i = ui.notifications) == null ? void 0 : i.info) == null || r.call(i, n.notify)), this.render({ force: !0 }));
}, "#onSave"), hy = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await D0({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onPlay"), gy = /* @__PURE__ */ s(async function() {
  var n, i, r;
  await P0({
    sceneId: (n = p(this, Et)) == null ? void 0 : n.id,
    cinematicName: p(this, J).activeCinematicName,
    api: (r = (i = game.modules.get(_)) == null ? void 0 : i.api) == null ? void 0 : r.cinematic
  });
}, "#onResetTracking"), py = /* @__PURE__ */ s(async function() {
  await F0({
    data: p(this, J).toJSON(),
    clipboard: navigator.clipboard,
    DialogClass: Dialog
  });
}, "#onExportJSON"), yy = /* @__PURE__ */ s(function() {
  O0({
    data: p(this, J).toJSON(),
    DialogClass: Dialog
  });
}, "#onValidate"), // ── Playback progress ────────────────────────────────────────────────
by = /* @__PURE__ */ s(function(n) {
  YA.debug("Playback event.", { type: n.type, event: n }), p(this, ei).handleEvent(n);
}, "#onPlaybackEvent"), s(Qe, "CinematicEditorApplication"), V(Qe, "APP_ID", `${_}-cinematic-editor`), V(Qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Qe, Qe, "DEFAULT_OPTIONS"),
  {
    id: Qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Ym = te(Qe, Qe, "DEFAULT_OPTIONS")) == null ? void 0 : Ym.classes) ?? [], "eidolon-cinematic-editor-window", "themed"])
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
)), V(Qe, "PARTS", {
  content: {
    template: `modules/${_}/templates/cinematic-editor.html`
  }
});
let Vc = Qe;
function Q(e) {
  var t;
  return ((t = e == null ? void 0 : e.document) == null ? void 0 : t.documentName) === "Drawing" ? e.shape ?? null : e != null && e.mesh ? e.mesh : e != null && e.destroyed || !(e != null && e.transform) ? null : e ?? null;
}
s(Q, "getAnimationTarget");
const vy = /* @__PURE__ */ new Map();
function ne(e, t) {
  vy.set(e, t);
}
s(ne, "registerBehaviour");
function ed(e) {
  return vy.get(e);
}
s(ed, "getBehaviour");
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
  var S, v, T, k, C, I;
  const i = Q(e);
  if (!i) return { update() {
  }, detach() {
  } };
  const r = t.factor ?? 1.12, o = t.durationFrames ?? 15, a = Re(t.easing ?? "easeOutCubic"), l = i.scale.x, c = i.scale.y, u = l * r, d = c * r, h = !(!!e.mesh || ((S = i.pivot) == null ? void 0 : S.x) || ((v = i.pivot) == null ? void 0 : v.y)), m = h ? (((k = (T = e.document) == null ? void 0 : T.shape) == null ? void 0 : k.width) ?? 0) / 2 : 0, g = h ? (((I = (C = e.document) == null ? void 0 : C.shape) == null ? void 0 : I.height) ?? 0) / 2 : 0, y = (n == null ? void 0 : n.x) ?? i.position.x, E = (n == null ? void 0 : n.y) ?? i.position.y;
  let b = 0;
  return {
    update(A) {
      if (b >= o) return;
      b += A;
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
const KA = P("cinematic.sprite-visual-behaviours");
function JA(e, t, n) {
  let i, r, o;
  if (t === 0)
    i = r = o = n;
  else {
    const a = /* @__PURE__ */ s((u, d, f) => (f < 0 && (f += 1), f > 1 && (f -= 1), f < 0.16666666666666666 ? u + (d - u) * 6 * f : f < 0.5 ? d : f < 0.6666666666666666 ? u + (d - u) * (0.6666666666666666 - f) * 6 : u), "hue2rgb"), l = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - l;
    i = a(c, l, e + 1 / 3), r = a(c, l, e), o = a(c, l, e - 1 / 3);
  }
  return Math.round(i * 255) << 16 | Math.round(r * 255) << 8 | Math.round(o * 255);
}
s(JA, "hslToInt");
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
  const i = t.speed ?? 5e-3, r = t.saturation ?? 0.6, o = t.lightness ?? 0.6, a = n.tint;
  let l = 0;
  return {
    update(c) {
      l = (l + c * i) % 1, n.tint = JA(l, r, o);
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
    return KA.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build."), { update() {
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
        const b = Math.min(h / c, 1), S = u(b);
        d.distance = r * S, d.alpha = a * S;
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
  function b(S) {
    return S = (S % a + a) % a, S < r ? { x: S, y: 0 } : (S -= r, S < o ? { x: r, y: S } : (S -= o, S < r ? { x: r - S, y: o } : (S -= r, { x: 0, y: o - S })));
  }
  return s(b, "perimeterPoint"), {
    update(S) {
      E = (E + S * l) % a, h.visible = n.visible !== !1, h.alpha = d * (n.alpha ?? 1), h.scale.set(n.scale.x / m, n.scale.y / g), h.angle = n.angle - y, h.clear(), h.lineStyle(f, u, 1);
      const v = 16, T = c / v, k = b(E);
      h.moveTo(k.x, k.y);
      for (let C = 1; C <= v; C++) {
        const I = b(E + C * T);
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
  let S = 0;
  return {
    update(v) {
      if (S = (S + v * a) % f, h.visible = n.visible !== !1, h.scale.set(n.scale.x / y, n.scale.y / E), h.angle = n.angle - b, m.alpha = c * (n.alpha ?? 1), m.clear(), S < d) {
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
  const i = e.document, r = Math.abs(i.width), o = Math.abs(i.height), a = t.count ?? 12, l = t.speed ?? 0.5, c = t.color ?? 16737792, u = t.alpha ?? 0.6, d = t.size ?? 2, f = new PIXI.Container();
  f.pivot.set(r / 2, o / 2), f.position.set(r / 2, o / 2);
  const h = new PIXI.Graphics();
  f.addChild(h), e.addChild(f);
  const m = n.scale.x, g = n.scale.y, y = n.angle, E = [];
  function b() {
    const S = Math.random();
    let v, T;
    return S < 0.7 ? (v = Math.random() * r, T = o) : S < 0.85 ? (v = 0, T = o * 0.5 + Math.random() * o * 0.5) : (v = r, T = o * 0.5 + Math.random() * o * 0.5), {
      x: v,
      y: T,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -l * (0.5 + Math.random() * 0.5),
      life: 0,
      maxLife: 40 + Math.random() * 60,
      size: d * (0.5 + Math.random() * 0.5)
    };
  }
  return s(b, "spawnParticle"), {
    update(S) {
      f.visible = n.visible !== !1, f.scale.set(n.scale.x / m, n.scale.y / g), f.angle = n.angle - y, E.length < a && E.push(b());
      for (let v = E.length - 1; v >= 0; v--) {
        const T = E[v];
        if (T.life += S, T.life >= T.maxLife) {
          E.splice(v, 1);
          continue;
        }
        T.x += T.vx * S, T.y += T.vy * S, T.vx += (Math.random() - 0.5) * 0.05 * S;
      }
      h.clear();
      for (const v of E) {
        const T = 1 - v.life / v.maxLife;
        h.beginFill(c, u * T * (n.alpha ?? 1)), h.drawCircle(v.x, v.y, v.size), h.endFill();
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
  const y = n.scale.x, E = n.scale.y, b = n.angle, S = [];
  let v = 0, T = 0;
  return {
    update(k) {
      v += k, m.visible = n.visible !== !1, m.scale.set(n.scale.x / y, n.scale.y / E), m.angle = n.angle - b, v >= T && S.length < l && (S.push({ radius: 0, alpha: f }), T = v + c);
      for (let A = S.length - 1; A >= 0; A--) {
        const x = S[A];
        x.radius += u * k, x.alpha = f * (1 - x.radius / a), x.radius >= a && S.splice(A, 1);
      }
      g.clear();
      const C = r / 2, I = o / 2;
      for (const A of S)
        g.lineStyle(h, d, A.alpha * (n.alpha ?? 1)), g.drawCircle(C, I, A.radius);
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
  for (let T = 0; T < l; T++)
    b.push({
      phase: T / l * a,
      speedMul: 0.7 + Math.random() * 0.6,
      color: T % 2 === 0 ? u : d
    });
  function S(T) {
    return T = (T % a + a) % a, T < r ? { x: T, y: 0 } : (T -= r, T < o ? { x: r, y: T } : (T -= o, T < r ? { x: r - T, y: o } : (T -= r, { x: 0, y: o - T })));
  }
  s(S, "perimeterPoint");
  let v = 0;
  return {
    update(T) {
      v += T, m.visible = n.visible !== !1, m.alpha = h * (n.alpha ?? 1), m.scale.set(n.scale.x / g, n.scale.y / y), m.angle = n.angle - E, m.clear();
      for (const k of b) {
        const C = S(k.phase + v * c * k.speedMul);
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
  for (let T = 0; T < a; T++) {
    const k = Math.floor(Math.random() * 4);
    let C, I, A;
    switch (k) {
      case 0:
        C = Math.random() * r, I = 0, A = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      case 1:
        C = r, I = Math.random() * o, A = Math.PI + (Math.random() - 0.5) * 0.6;
        break;
      case 2:
        C = Math.random() * r, I = o, A = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        break;
      default:
        C = 0, I = Math.random() * o, A = (Math.random() - 0.5) * 0.6;
        break;
    }
    b.push({ sx: C, sy: I, angle: A, targetLength: l * (0.4 + Math.random() * 0.6), currentLength: 0, grown: !1 });
  }
  let S = !1, v = 0;
  return {
    update(T) {
      if (f.visible = n.visible !== !1, f.scale.set(n.scale.x / g, n.scale.y / y), f.angle = n.angle - E, S)
        v += T * 0.03;
      else {
        S = !0;
        for (const C of b)
          C.grown || (C.currentLength += (C.targetLength - C.currentLength) * d * T, C.currentLength >= C.targetLength * 0.99 ? (C.currentLength = C.targetLength, C.grown = !0) : S = !1);
      }
      const k = S ? u * (0.7 + 0.3 * Math.sin(v)) : u;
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
  const i = t.fromColor ?? "#ffffff", r = t.toColor ?? "#ffcc88", o = t.mode ?? "oklch", a = t.period ?? 3e3, l = Re(t.easing ?? "easeInOutCosine"), c = qu(o), u = foundry.utils.Color, d = u.from(i), f = u.from(r), h = n.tint;
  let m = 0;
  return {
    update(g) {
      m += g;
      const y = a / 16.667, E = Math.abs(m / y % 2 - 1), b = l(E), S = c(d, f, b);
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
const Er = {
  always: [],
  idle: ["float", "glow"],
  hover: ["scale"],
  dim: ["none"]
};
function Uo(e, t) {
  return e === void 0 ? t : typeof e == "string" ? [e] : typeof e == "object" && !Array.isArray(e) && e.name ? [e] : Array.isArray(e) ? e : t;
}
s(Uo, "normalizeBehaviourList");
function XA(e) {
  return e ? {
    always: Uo(e.always, Er.always),
    idle: Uo(e.idle, Er.idle),
    hover: Uo(e.hover, Er.hover),
    dim: Uo(e.dim, Er.dim)
  } : { ...Er };
}
s(XA, "normalizeConfig");
function Ey(e) {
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
s(Ey, "captureAnimationTargetState");
function QA(e, t) {
  !e || !t || (e.position.x = t.x, e.position.y = t.y, e.scale.x = t.scaleX, e.scale.y = t.scaleY, e.angle = t.angle, e.alpha = t.alpha, e.tint = t.tint);
}
s(QA, "restoreAnimationTargetState");
function ZA(e) {
  return 1 - (1 - e) ** 3;
}
s(ZA, "easeOutCubic");
function eO(e, t, n) {
  if (!e || !t) return;
  const i = ZA(n);
  e.position.x = t.x + (e.position.x - t.x) * i, e.position.y = t.y + (e.position.y - t.y) * i, e.scale.x = t.scaleX + (e.scale.x - t.scaleX) * i, e.scale.y = t.scaleY + (e.scale.y - t.scaleY) * i, e.angle = t.angle + (e.angle - t.angle) * i, e.alpha = t.alpha + (e.alpha - t.alpha) * i;
}
s(eO, "blendAnimationTargetState");
function tO(e) {
  const t = Q(e);
  return {
    blendFrom: Ey(t),
    blendElapsed: 0
  };
}
s(tO, "captureTileAnimationBlendStart");
function nO({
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
  return c ? (iO({ placeable: e, mesh: c, blendFrom: t, blendElapsed: a, dt: i, t: l, logger: o }), eO(c, t, l), rO({ mesh: c, blendElapsed: a, dt: i, logger: o }), { blendFrom: t, blendElapsed: a }) : { blendFrom: t, blendElapsed: a };
}
s(nO, "applyTileAnimationBlendFrame");
function iO({ placeable: e, mesh: t, blendFrom: n, blendElapsed: i, dt: r, t: o, logger: a }) {
  var d, f;
  if (i > r * 3) return;
  const l = ((d = e.document) == null ? void 0 : d.id) ?? "?", c = Math.round(i / r), u = 1 - (1 - o) ** 3;
  (f = a.log) == null || f.call(
    a,
    `  [blend ${l} f${c}] t=${o.toFixed(3)} eased=${u.toFixed(3)} | behaviour→scale=(${t.scale.x.toFixed(4)},${t.scale.y.toFixed(4)}) alpha=${t.alpha.toFixed(4)} | blendFrom→scale=(${n.scaleX.toFixed(4)},${n.scaleY.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
  );
}
s(iO, "logBlendFrame");
function rO({ mesh: e, blendElapsed: t, dt: n, logger: i }) {
  var r;
  t > n * 3 || (r = i.log) == null || r.call(
    i,
    `  [blend result] scale=(${e.scale.x.toFixed(4)},${e.scale.y.toFixed(4)}) alpha=${e.alpha.toFixed(4)} pos=(${e.position.x.toFixed(2)},${e.position.y.toFixed(2)})`
  );
}
s(rO, "logBlendResult");
function Yc(e, t) {
  return (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.idle) ?? ["none"];
}
s(Yc, "resolveAnimationStateEntries");
function ir(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.name;
}
s(ir, "getBehaviourEntryName");
function Sy(e) {
  return typeof e == "string" ? void 0 : e;
}
s(Sy, "getBehaviourEntryOptions");
function lm({
  entries: e,
  placeable: t,
  canonicalState: n = void 0,
  unknownPrefix: i = "unknown behaviour",
  getBehaviourFn: r = ed,
  logger: o = console
}) {
  var l;
  const a = [];
  for (const c of e ?? []) {
    const u = ir(c), d = Sy(c), f = r(u);
    if (!f) {
      (l = o.warn) == null || l.call(o, `TileAnimator: ${i} "${u}"`);
      continue;
    }
    a.push(f(t, d, n));
  }
  return a;
}
s(lm, "createBehaviourInstances");
function oO(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let i = 0; i < t.length; i += 1) {
    const r = ir(e == null ? void 0 : e[i]);
    r && n.set(r, t[i]);
  }
  return n;
}
s(oO, "mapBehaviourInstancesByName");
function aO(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e ?? []) {
    const r = ir(i);
    t.has(r) && !n.has(r) && n.add(r);
  }
  return n;
}
s(aO, "collectReusableBehaviourNames");
function sO({
  placeable: e,
  config: t,
  currentState: n,
  nextState: i,
  activeBehaviours: r,
  canonicalState: o,
  captureBlendStart: a,
  restoreCanonical: l,
  logger: c = console,
  getBehaviourFn: u = ed
}) {
  var b, S, v;
  const d = ((b = e.document) == null ? void 0 : b.id) ?? "?", f = Q(e), h = Yc(t, n), m = Yc(t, i), g = oO(h, r), y = aO(m, g);
  uO({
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
    `  reused: [${[...y].join(", ")}]  detaching: [${[...g.keys()].filter((T) => !y.has(T)).join(", ")}]`
  ), a(), lO({ oldByName: g, reusable: y, mesh: f, logger: c }), l(), f && ((v = c.log) == null || v.call(
    c,
    `  mesh AFTER canonical restore: scale=(${f.scale.x.toFixed(4)}, ${f.scale.y.toFixed(4)}) alpha=${f.alpha.toFixed(4)}`
  ));
  const E = cO({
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
s(sO, "transitionTileAnimationState");
function lO({ oldByName: e, reusable: t, mesh: n, logger: i }) {
  var r;
  for (const [o, a] of e)
    t.has(o) || (a.detach(), n && ((r = i.log) == null || r.call(
      i,
      `  mesh AFTER detach("${o}"): scale=(${n.scale.x.toFixed(4)}, ${n.scale.y.toFixed(4)}) alpha=${n.alpha.toFixed(4)}`
    )));
}
s(lO, "detachStaleBehaviours");
function cO({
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
    const m = ir(h);
    if (t.has(m) && n.has(m)) {
      c.push(t.get(m)), n.delete(m), (u = a.log) == null || u.call(a, `  → reuse "${m}"`);
      continue;
    }
    const g = Sy(h), y = l(m);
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
s(cO, "buildNextActiveBehaviours");
function uO({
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
  const c = r.map((g) => ir(g)), u = o.map((g) => ir(g));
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
s(uO, "logTransitionStart");
const dO = P("cinematic.tile-animator");
var Se, ti, We, Tt, fn, mn, zt, Ct, Yi, se, Ty, ca, Cy, wy, Ly, Iy, ky, Ay;
const Ar = class Ar {
  /**
   * @param {PlaceableObject} placeable
   * @param {object|undefined} animationConfig  Raw animation config from the await entry
   */
  constructor(t, n) {
    O(this, se);
    O(this, Se);
    O(this, ti);
    O(this, We, null);
    O(this, Tt, []);
    O(this, fn, []);
    O(this, mn, null);
    O(this, zt, null);
    O(this, Ct, null);
    O(this, Yi, 0);
    L(this, Se, t), L(this, ti, XA(n));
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
    L(this, We, t), L(this, mn, (n) => {
      if (p(this, Se).destroyed || !p(this, Se).transform) {
        this.detach();
        return;
      }
      if (!p(this, zt)) {
        if (M(this, se, Ty).call(this), !p(this, zt)) return;
        M(this, se, ky).call(this), M(this, se, Ly).call(this, p(this, We));
        return;
      }
      p(this, Ct) && M(this, se, ca).call(this);
      for (const i of p(this, fn)) i.update(n);
      for (const i of p(this, Tt)) i.update(n);
      M(this, se, wy).call(this, n);
    }), canvas.app.ticker.add(p(this, mn));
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
    const n = sO({
      placeable: p(this, Se),
      config: p(this, ti),
      currentState: p(this, We),
      nextState: t,
      activeBehaviours: p(this, Tt),
      canonicalState: p(this, zt),
      captureBlendStart: /* @__PURE__ */ s(() => M(this, se, Cy).call(this), "captureBlendStart"),
      restoreCanonical: /* @__PURE__ */ s(() => M(this, se, ca).call(this), "restoreCanonical")
    });
    if (p(this, Ct)) {
      const i = p(this, Ct);
      dO.debug("Captured tile animation blend start.", {
        x: i.x,
        y: i.y,
        scaleX: i.scaleX,
        scaleY: i.scaleY,
        alpha: i.alpha
      });
    }
    L(this, We, n.currentState), L(this, Tt, n.activeBehaviours);
  }
  /**
   * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
   */
  detach() {
    var n, i;
    p(this, Se).destroyed || !p(this, Se).transform ? (L(this, Tt, []), L(this, fn, [])) : (M(this, se, Iy).call(this), M(this, se, Ay).call(this), M(this, se, ca).call(this)), L(this, Ct, null), L(this, We, null), p(this, mn) && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(p(this, mn)), L(this, mn, null));
  }
};
Se = new WeakMap(), ti = new WeakMap(), We = new WeakMap(), Tt = new WeakMap(), fn = new WeakMap(), mn = new WeakMap(), zt = new WeakMap(), Ct = new WeakMap(), Yi = new WeakMap(), se = new WeakSet(), // ── Private ──────────────────────────────────────────────────────────
Ty = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Se));
  L(this, zt, Ey(t));
}, "#captureCanonical"), ca = /* @__PURE__ */ s(function() {
  const t = Q(p(this, Se));
  QA(t, p(this, zt));
}, "#restoreCanonical"), /**
 * Snapshot the current (animated) mesh values so the transition blend
 * can lerp FROM here toward the new state's computed values.
 */
Cy = /* @__PURE__ */ s(function() {
  const { blendFrom: t, blendElapsed: n } = tO(p(this, Se));
  L(this, Ct, t), L(this, Yi, n);
}, "#captureBlendStart"), /**
 * After behaviours compute the new state's mesh values, blend from the
 * pre-transition snapshot toward those values over BLEND_FRAMES using
 * easeOutCubic. This hides the canonical-restore snap entirely.
 */
wy = /* @__PURE__ */ s(function(t) {
  const n = nO({
    placeable: p(this, Se),
    blendFrom: p(this, Ct),
    blendElapsed: p(this, Yi),
    dt: t,
    blendFrames: Ar.BLEND_FRAMES
  });
  L(this, Ct, n.blendFrom), L(this, Yi, n.blendElapsed);
}, "#applyBlend"), Ly = /* @__PURE__ */ s(function(t) {
  L(this, We, t), p(this, Tt).push(
    ...lm({
      entries: Yc(p(this, ti), t),
      placeable: p(this, Se)
    })
  );
}, "#attachBehaviours"), Iy = /* @__PURE__ */ s(function() {
  for (const t of p(this, Tt)) t.detach();
  L(this, Tt, []);
}, "#detachBehaviours"), ky = /* @__PURE__ */ s(function() {
  p(this, fn).push(
    ...lm({
      entries: p(this, ti).always ?? [],
      placeable: p(this, Se),
      unknownPrefix: "unknown always behaviour"
    })
  );
}, "#attachAlwaysBehaviours"), Ay = /* @__PURE__ */ s(function() {
  for (const t of p(this, fn)) t.detach();
  L(this, fn, []);
}, "#detachAlwaysBehaviours"), s(Ar, "TileAnimator"), /** Frames over which state transitions are blended (easeOutCubic). */
V(Ar, "BLEND_FRAMES", 8);
let mi = Ar;
const Oy = P("cinematic.dependency-waits");
function fO({ gameRef: e = globalThis.game, HooksRef: t = globalThis.Hooks } = {}) {
  return e.ready ? Promise.resolve() : new Promise((n) => t.once("ready", n));
}
s(fO, "waitForReady");
async function mO(e = 1e4, {
  gameRef: t = globalThis.game,
  uiRef: n = globalThis.ui,
  now: i = /* @__PURE__ */ s(() => Date.now(), "now"),
  setIntervalFn: r = setInterval,
  clearIntervalFn: o = clearInterval,
  setTimeoutFn: a = setTimeout,
  clearTimeoutFn: l = clearTimeout
} = {}) {
  var u, d;
  const c = (d = (u = t.modules.get(_)) == null ? void 0 : u.api) == null ? void 0 : d.tween;
  return c != null && c.Timeline ? c.Timeline : new Promise((f) => {
    const h = i(), m = a(() => {
      var y, E;
      (E = (y = n.notifications) == null ? void 0 : y.info) == null || E.call(y, `[${_}] Cinematic: waiting for tween engine...`);
    }, 2e3), g = r(() => {
      var E, b, S, v;
      const y = (b = (E = t.modules.get(_)) == null ? void 0 : E.api) == null ? void 0 : b.tween;
      y != null && y.Timeline ? (o(g), l(m), f(y.Timeline)) : i() - h > e && (o(g), l(m), Oy.warn("Tween API unavailable before timeout.", { timeoutMs: e }), (v = (S = n.notifications) == null ? void 0 : S.warn) == null || v.call(S, `[${_}] Cinematic: tween engine unavailable — cinematic cannot play.`), f(null));
    }, 200);
  });
}
s(mO, "waitForTweenAPI");
async function My(e = 5e3, {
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
      n.Tagger ?? ((d = t.modules.get("tagger")) == null ? void 0 : d.api) ? (o(u), l(!0)) : i() - c > e && (o(u), Oy.warn("Tagger API unavailable before timeout.", { timeoutMs: e }), l(!1));
    }, 200);
  });
}
s(My, "waitForTagger");
const Kt = P("cinematic.segments");
function xy(e) {
  if (!e.segments) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  let i = e.entry;
  for (; i && typeof i == "string" && e.segments[i] && !n.has(i); )
    n.add(i), t.push(i), i = e.segments[i].next;
  return t;
}
s(xy, "getSegmentOrder");
function hO(e, t) {
  let n = 0;
  const i = /* @__PURE__ */ new Set();
  if (!t) return { startIdx: n, completedSegments: i };
  const r = t.completedSegments ?? [];
  for (const a of r) i.add(a);
  const o = e.indexOf(t.currentSegment);
  return o >= 0 && (n = o), { startIdx: n, completedSegments: i };
}
s(hO, "resolveSavedSegmentProgress");
function gO(e, t, { cinematicName: n = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (i) {
      Kt.error("Error applying cinematic-level setup.", i, { cinematicName: n });
    }
}
s(gO, "applyCinematicSetup");
function pO(e, t, n, i) {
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
s(pO, "applyCompletedSegmentStates");
function yO(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.setup)
    try {
      be(e.setup, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Kt.error("Error applying setup for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(yO, "applySegmentSetup");
function bO(e, t, { cinematicName: n = "unknown", segmentName: i = "unknown" } = {}) {
  if (e.landing)
    try {
      be(e.landing, t), canvas.perception.update({ refreshLighting: !0, refreshVision: !0 });
    } catch (r) {
      Kt.error("Error applying landing for segment.", r, { cinematicName: n, segmentName: i });
    }
}
s(bO, "applySegmentLanding");
function _y(e, t) {
  if (e.setup)
    try {
      be(e.setup, t);
    } catch (i) {
      Kt.warn("Error applying cinematic-level setup.", { error: i });
    }
  const n = xy(e);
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
s(_y, "applyAllSegmentLandingStates");
const vO = "cinematic", Cl = 5, Me = P("cinematic.data-store");
function EO(e, t) {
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
s(EO, "validateSingleCinematic");
function SO(e) {
  return e ? game.scenes.get(e) : canvas.scene;
}
s(SO, "getSceneForCinematicData");
function el(e) {
  const t = SO(e);
  let n = (t == null ? void 0 : t.getFlag(_, vO)) ?? null;
  if (n == null) return null;
  if (typeof n != "object" || Array.isArray(n))
    return Me.warn("Invalid cinematic flag data; expected object.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  if ((n.version ?? 1) < 3) {
    const { version: i, ...r } = n;
    n = { version: 3, cinematics: { default: r } };
  }
  if (n.version === 3) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = Ku(r);
    n.version = 4;
  }
  if (n.version === 4) {
    for (const [i, r] of Object.entries(n.cinematics ?? {}))
      n.cinematics[i] = Ju(r);
    n.version = Cl;
  }
  if (n.version > Cl)
    return Me.warn("Cinematic flag data is newer than runtime supports; skipping.", {
      sceneId: (t == null ? void 0 : t.id) ?? null,
      version: n.version,
      supportedVersion: Cl
    }), null;
  if (!n.cinematics || typeof n.cinematics != "object")
    return Me.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: (t == null ? void 0 : t.id) ?? null }), null;
  for (const [i, r] of Object.entries(n.cinematics)) {
    const o = EO(r, `scene ${t == null ? void 0 : t.id} cinematic "${i}"`);
    o ? n.cinematics[i] = o : delete n.cinematics[i];
  }
  return Object.keys(n.cinematics).length === 0 ? null : n;
}
s(el, "getCinematicData");
function Ha(e, t = "default") {
  var i;
  const n = el(e);
  return ((i = n == null ? void 0 : n.cinematics) == null ? void 0 : i[t]) ?? null;
}
s(Ha, "getNamedCinematic");
function TO(e) {
  const t = el(e);
  return t ? Object.keys(t.cinematics) : [];
}
s(TO, "listCinematicNames");
const CO = P("cinematic.progress");
function td(e, t = "default") {
  return `cinematic-progress-${e}-${t}`;
}
s(td, "progressFlagKey");
function wO(e, t, n, i) {
  game.user.setFlag(_, td(e, t), {
    currentSegment: n,
    completedSegments: [...i],
    timestamp: Date.now()
  }).catch(() => {
  });
}
s(wO, "saveSegmentProgress");
function Ny(e, t = "default") {
  game.user.unsetFlag(_, td(e, t)).catch(() => {
  });
}
s(Ny, "clearProgress");
function Dy(e, t = "default", n = 3e5) {
  const i = game.user.getFlag(_, td(e, t));
  return !i || typeof i.timestamp != "number" || Date.now() - i.timestamp > n ? null : i.currentSegment ? i : null;
}
s(Dy, "getSavedProgress");
function yi(e, t = "default") {
  return `cinematic-seen-${e}-${t}`;
}
s(yi, "seenFlagKey");
function LO(e, t = "default") {
  return !!game.user.getFlag(_, yi(e, t));
}
s(LO, "hasSeenCinematic");
function IO(e = 3e5) {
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
    n - o.timestamp > e && (CO.debug("Cleaning stale progress flag.", { key: r, ageMs: n - o.timestamp }), game.user.unsetFlag(_, r).catch(() => {
    }));
  }
}
s(IO, "cleanupStaleProgressFlags");
function Po(e, t = globalThis.canvas) {
  var n;
  return e ?? ((n = t == null ? void 0 : t.scene) == null ? void 0 : n.id) ?? null;
}
s(Po, "resolveSceneId");
async function kO({
  sceneId: e,
  cinematicName: t = "default",
  user: n = ((o) => (o = globalThis.game) == null ? void 0 : o.user)(),
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var l;
  const a = Po(e, i);
  return !a || !n ? !1 : (await n.unsetFlag(_, yi(a, t)), (l = r == null ? void 0 : r.log) == null || l.call(r, `[${_}] Cinematic: cleared seen flag for "${t}" on scene ${a}.`), !0);
}
s(kO, "resetCinematicSeen");
async function AO({
  sceneId: e,
  userId: t,
  cinematicName: n = "default",
  game: i = globalThis.game,
  canvas: r = globalThis.canvas,
  logger: o = globalThis.console
} = {}) {
  var c, u;
  if (!((c = i == null ? void 0 : i.user) != null && c.isGM)) return !1;
  const a = Po(e, r);
  if (!a || !t) return !1;
  const l = i.users.get(t);
  return l ? (await l.unsetFlag(_, yi(a, n)), (u = o == null ? void 0 : o.log) == null || u.call(o, `[${_}] Cinematic: cleared seen flag for user ${l.name} on "${n}" scene ${a}.`), !0) : !1;
}
s(AO, "resetCinematicSeenForUser");
async function OO({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas,
  logger: r = globalThis.console
} = {}) {
  var c, u;
  if (!((c = n == null ? void 0 : n.user) != null && c.isGM)) return !1;
  const o = Po(e, i);
  if (!o) return !1;
  const a = yi(o, t), l = n.users.map((d) => d.getFlag(_, a) ? d.unsetFlag(_, a) : Promise.resolve());
  return await Promise.all(l), (u = r == null ? void 0 : r.log) == null || u.call(r, `[${_}] Cinematic: cleared seen flag for all users on "${t}" scene ${o}.`), !0;
}
s(OO, "resetCinematicSeenForAll");
function MO({
  sceneId: e,
  cinematicName: t = "default",
  game: n = globalThis.game,
  canvas: i = globalThis.canvas
} = {}) {
  const r = Po(e, i);
  if (!r || !(n != null && n.users)) return [];
  const o = yi(r, t);
  return n.users.map((a) => ({
    userId: a.id,
    name: a.name,
    color: a.color ?? "#888888",
    isGM: a.isGM,
    seen: !!a.getFlag(_, o)
  }));
}
s(MO, "getCinematicSeenStatus");
function xO({
  sceneId: e,
  cinematicName: t,
  canvas: n = globalThis.canvas,
  getNamed: i = Ha,
  getWrapper: r = el
} = {}) {
  const o = Po(e, n);
  return t ? i(o, t) != null : r(o) != null;
}
s(xO, "hasCinematicData");
const Py = "eidolonCinematicEditor";
function _O(e) {
  return Array.isArray(e) ? e : e instanceof Map ? Array.from(e.values()) : e && typeof e == "object" ? Object.values(e) : [];
}
s(_O, "getSceneControlList");
function NO(e) {
  return e.find((t) => (t == null ? void 0 : t.name) === "tiles") ?? e.find((t) => (t == null ? void 0 : t.name) === "tokens" || (t == null ? void 0 : t.name) === "token") ?? e[0] ?? null;
}
s(NO, "getPreferredEditorControl");
function DO(e, t = Py) {
  return Array.isArray(e) ? e.some((n) => (n == null ? void 0 : n.name) === t) : e instanceof Map ? e.has(t) : e && typeof e == "object" ? Object.prototype.hasOwnProperty.call(e, t) : !1;
}
s(DO, "hasSceneControlTool");
function PO(e, t) {
  const n = e.tools;
  Array.isArray(n) ? n.push(t) : n instanceof Map ? n.set(t.name, t) : n && typeof n == "object" ? n[t.name] = t : e.tools = [t];
}
s(PO, "addSceneControlTool");
function FO({
  controls: e,
  isGM: t,
  openEditor: n,
  toolName: i = Py
} = {}) {
  if (!t) return !1;
  const r = _O(e);
  if (!r.length) return !1;
  const o = NO(r);
  return !o || DO(o.tools, i) ? !1 : (PO(o, {
    name: i,
    title: "Cinematic Editor",
    icon: "fa-solid fa-film",
    button: !0,
    toggle: !1,
    visible: !0,
    onClick: n
  }), !0);
}
s(FO, "registerCinematicEditorButton");
function $O(e) {
  return Object.entries((e == null ? void 0 : e.cinematics) ?? {}).filter(([, t]) => !t.trigger || t.trigger === "canvasReady").map(([t, n]) => ({ name: t, data: n }));
}
s($O, "listCanvasReadyCinematics");
function RO(e, t, n) {
  for (const { name: i } of t) {
    const r = n(e, i);
    if (r) return { name: i, savedProgress: r };
  }
  return null;
}
s(RO, "findSavedProgressCandidate");
function Fy(e, { name: t, data: n }, i) {
  return n.tracking !== !1 && i(e, t);
}
s(Fy, "isCinematicSeen");
function HO(e, t, n) {
  return t.find((i) => !Fy(e, i, n)) ?? null;
}
s(HO, "findFirstUnseenCinematic");
function BO(e, t, n, { exceptName: i = null } = {}) {
  return t.filter((r) => r.name === i ? !1 : Fy(e, r, n));
}
s(BO, "listSeenCinematics");
const $d = class $d {
  constructor() {
    V(this, "activeHandle", null);
    V(this, "activeWalkerAbort", null);
    V(this, "preSnapshot", null);
    V(this, "preTargets", null);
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
      return (r = i == null ? void 0 : i.warn) == null || r.call(i, `[${_}] Cinematic: no snapshot available for revert.`), !1;
    this.cancelRunning("reverted");
    try {
      t(this.preSnapshot, this.preTargets), (a = (o = n == null ? void 0 : n.perception) == null ? void 0 : o.update) == null || a.call(o, { refreshLighting: !0, refreshVision: !0 }), (l = i == null ? void 0 : i.log) == null || l.call(i, `[${_}] Cinematic: reverted to pre-cinematic state.`);
    } catch (u) {
      (c = i == null ? void 0 : i.error) == null || c.call(i, `[${_}] Cinematic: error during revert:`, u);
    }
    return this.clearSnapshot(), !0;
  }
};
s($d, "CinematicPlaybackSession");
let Kc = $d;
const Jc = /* @__PURE__ */ new Set(), qO = P("cinematic.playback-progress");
function UO(e) {
  for (const t of Jc)
    try {
      t(e);
    } catch (n) {
      qO.error("Playback progress listener failed.", n, {
        eventType: (e == null ? void 0 : e.type) ?? null
      });
    }
}
s(UO, "emitPlaybackEvent");
function jO(e) {
  return Jc.add(e), () => Jc.delete(e);
}
s(jO, "onPlaybackProgress");
const VO = P("cinematic.gates");
async function WO(e, t, n, {
  AnimatorClass: i = mi,
  createAwaitPromiseFn: r = kp,
  setTimeoutFn: o = setTimeout
} = {}) {
  if (!e || !e.event) return;
  const a = { ...e };
  VO.debug("Waiting for gate.", { event: e.event, target: e.target ?? null });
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
s(WO, "processGate");
function GO(e) {
  const t = e == null ? void 0 : e.next;
  return !t || typeof t != "object" || !t.scene ? null : t;
}
s(GO, "getCrossSceneTransition");
async function zO({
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
  const u = GO(i);
  if (!u) return { handled: !1, pending: null };
  const d = u.scene, f = u.segment ?? n.entry;
  (m = c == null ? void 0 : c.log) == null || m.call(c, `[${_}] Cinematic "${t}": cross-scene transition to scene ${d}, segment "${f}"`), a == null || a(e, t), l == null || l(), n.tracking !== !1 && await o.user.setFlag(_, yi(e, t), !0);
  const h = o.scenes.get(d);
  return h ? (h.view(), {
    handled: !0,
    pending: { sceneId: d, cinematicName: t, visitedChain: r }
  }) : ((g = c == null ? void 0 : c.warn) == null || g.call(c, `[${_}] Cinematic: cross-scene transition target scene "${d}" not found.`), { handled: !0, pending: null });
}
s(zO, "handleCrossSceneTransition");
async function YO({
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
  buildSegmentTimeline: d = u0,
  computeDuration: f = Zu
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
    await KO({ tl: m, abortController: l });
  } catch (y) {
    if (y.message === "cancelled" || l.signal.aborted)
      return { cancelled: !0 };
    throw y;
  }
  return u({ type: "timeline-end", segmentName: n }), { cancelled: !1 };
}
s(YO, "runSegmentTimeline");
function KO({ tl: e, abortController: t }) {
  return new Promise((n, i) => {
    e.onComplete(() => n()), e.onCancel(() => i(new Error("cancelled"))), e.onError((r) => i(new Error(`timeline error: ${r}`))), t.signal.addEventListener("abort", () => i(new Error("cancelled")), { once: !0 });
  });
}
s(KO, "waitForTimelineOutcome");
async function JO({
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
  setSeenFlag: f = /* @__PURE__ */ s((g) => game.user.setFlag(_, g, !0), "setSeenFlag"),
  seenKey: h = yi,
  applyLandingStates: m = _y
}) {
  return a.clearActiveRun(), l(e, t), c(), a.clearSnapshot(), u({ type: "playback-end", cancelled: !!r }), r ? (d.log(`[${_}] Cinematic "${t}" cancelled on scene ${e}.`), m(n, i), { status: "cancelled" }) : o ? (m(n, i), { status: "errored" }) : (n.tracking !== !1 && await f(h(e, t)), d.log(`[${_}] Cinematic "${t}" complete on scene ${e}.`), { status: "complete" });
}
s(JO, "finalizeCinematicPlayback");
function XO({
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
  getSceneCinematic: r = Ha,
  resolveTargets: o = Gu,
  waitForTimeline: a = mO,
  waitForSelectorDependencies: l = My,
  stopSounds: c = r0,
  emitEvent: u = UO,
  getProgress: d = Dy,
  saveProgress: f = wO,
  clearSceneProgress: h = Ny,
  handleTransition: m = zO,
  logger: g = console,
  notifications: y = /* @__PURE__ */ s(() => ui.notifications, "notifications")
} = {}) {
  if (!e)
    throw new Error("createCinematicPlaybackController requires a playbackSession.");
  async function E(b, S = "default", v = null) {
    var le, Z, ce;
    const T = b ?? n();
    if (!T) return;
    const k = `${T}:${S}`;
    if (v || (v = /* @__PURE__ */ new Set()), v.has(k)) {
      g.warn(`[${_}] Cinematic: circular transition detected at "${k}". Stopping chain.`), (Z = (le = y()) == null ? void 0 : le.warn) == null || Z.call(le, "Cinematic: circular transition detected, stopping.");
      return;
    }
    v.add(k), e.cancelRunning("replaced");
    const C = r(T, S);
    if (!C) {
      g.warn(`[${_}] Cinematic: no cinematic "${S}" on scene ${T}.`);
      return;
    }
    const I = await a();
    if (!I || n() !== T || (await l(), n() !== T)) return;
    const { targets: A, unresolved: x } = o(C);
    if (g.log(`[${_}] Cinematic "${S}": resolved ${A.size} targets`), x.length && g.warn(`[${_}] Cinematic "${S}": skipping ${x.length} unresolved: ${x.join(", ")}`), A.size === 0) {
      g.warn(`[${_}] Cinematic "${S}": no targets could be resolved on scene ${T}.`);
      return;
    }
    const D = S0(C);
    e.setSnapshot(t0(D, A), A);
    const F = d(T, S), $ = e.startWalker(), U = C.synchronized === !0 && game.user.isGM, R = xy(C);
    if (R.length === 0) {
      g.warn(`[${_}] Cinematic "${S}": no segments to execute.`);
      return;
    }
    const { startIdx: j, completedSegments: G } = hO(R, F);
    F && j > 0 && g.log(`[${_}] Cinematic "${S}": resuming from segment "${F.currentSegment}" (${G.size} completed)`), gO(C, A, { cinematicName: S }), pO(C, A, R, j);
    let q = !1, B = !1;
    u({ type: "playback-start", sceneName: i() ?? T });
    try {
      for (let ie = j; ie < R.length; ie++) {
        if ($.signal.aborted) {
          q = !0;
          break;
        }
        if (n() !== T) {
          q = !0;
          break;
        }
        const ue = R[ie], Oe = C.segments[ue];
        if (g.log(`[${_}] Cinematic "${S}": entering segment "${ue}"`), u({ type: "segment-start", segmentName: ue }), f(T, S, ue, [...G]), Oe.gate) {
          u({ type: "gate-wait", segmentName: ue, gate: Oe.gate });
          try {
            await WO(Oe.gate, A, $);
          } catch (br) {
            if ($.signal.aborted) {
              q = !0;
              break;
            }
            throw br;
          }
          u({ type: "gate-resolved", segmentName: ue });
        }
        if ($.signal.aborted) {
          q = !0;
          break;
        }
        if (yO(Oe, A, { cinematicName: S, segmentName: ue }), (ce = Oe.timeline) != null && ce.length && (await YO({
          id: T,
          cinematicName: S,
          segmentName: ue,
          segment: Oe,
          targets: A,
          Timeline: I,
          isSynchronized: U,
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
        bO(Oe, A, { cinematicName: S, segmentName: ue }), u({ type: "segment-complete", segmentName: ue }), G.add(ue);
        const K = await m({
          sceneId: T,
          cinematicName: S,
          data: C,
          segment: Oe,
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
      B = !0, g.error(`[${_}] Cinematic "${S}" error on scene ${T}:`, ie);
    }
    await JO({
      id: T,
      cinematicName: S,
      data: C,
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
  return s(E, "playCinematic"), { playCinematic: E };
}
s(XO, "createCinematicPlaybackController");
function QO({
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
  let b = 0, S = null;
  function v(k) {
    S = k;
  }
  s(v, "setPendingCinematic");
  async function T() {
    var U;
    const k = ++b, C = e.withOperation(`canvas-ready-${k}`);
    if (C.event("canvas-ready", { generation: k, gameReady: (U = E()) == null ? void 0 : U.ready }), await i(), k !== b) return;
    C.debug("Game is ready.");
    const I = y(), A = I == null ? void 0 : I.scene;
    if (!A) {
      C.debug("No canvas scene; exiting.");
      return;
    }
    if (S && S.sceneId === A.id) {
      const R = S;
      S = null, C.info("Picking up pending cross-scene transition.", {
        sceneId: A.id,
        cinematicName: R.cinematicName
      });
      try {
        await t(A.id, R.cinematicName, R.visitedChain);
      } catch (j) {
        C.error("Pending transition playback failed.", j, {
          sceneId: A.id,
          cinematicName: R.cinematicName
        });
      }
      return;
    }
    S = null;
    const x = o(A.id);
    if (!x) {
      C.debug("No cinematic flag on scene; exiting.", { sceneId: A.id });
      return;
    }
    C.debug("Found cinematic flag data.", {
      sceneId: A.id,
      count: Object.keys(x.cinematics).length
    });
    const D = a(x);
    if (D.length === 0) {
      C.debug("No canvasReady cinematics; exiting.", { sceneId: A.id });
      return;
    }
    const F = l(A.id, D, d);
    if (k !== b) return;
    if (F) {
      C.info("Resuming saved cinematic progress.", {
        sceneId: A.id,
        cinematicName: F.name,
        segmentName: F.savedProgress.currentSegment
      });
      try {
        await t(A.id, F.name);
      } catch (R) {
        C.error("Resumed cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: F.name
        });
      }
      return;
    }
    const $ = c(A.id, D, f);
    if (!$) {
      if (C.debug("All canvasReady cinematics already seen.", { sceneId: A.id }), ZO(A.id, D, h), n.cancelActiveHandle("already-seen"), await r(), k !== b) return;
      cm({
        cinematics: D,
        sceneId: A.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      }), I.perception.update({ refreshLighting: !0, refreshVision: !0 });
      return;
    }
    if (k === b && (C.info("Playing first unseen canvasReady cinematic.", {
      sceneId: A.id,
      cinematicName: $.name
    }), await r(), k === b)) {
      cm({
        cinematics: u(A.id, D, f, { exceptName: $.name }),
        sceneId: A.id,
        runLogger: C,
        resolveAllTargets: m,
        applyAllSegmentLandingStates: g
      });
      try {
        await t(A.id, $.name);
      } catch (R) {
        C.error("CanvasReady cinematic playback failed.", R, {
          sceneId: A.id,
          cinematicName: $.name
        });
      }
    }
  }
  return s(T, "onCanvasReady"), { onCanvasReady: T, setPendingCinematic: v };
}
s(QO, "createCinematicCanvasReadyController");
function ZO(e, t, n) {
  for (const { name: i } of t)
    n(e, i);
}
s(ZO, "clearAllCanvasReadyProgress");
function cm({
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
s(cm, "applyLandingStatesForCinematics");
const nd = new Kc(), id = P("cinematic"), eM = ge("cinematic", { logger: id });
let Ba = null;
const $y = QO({
  logger: id,
  playbackSession: nd,
  playCinematic: /* @__PURE__ */ s((...e) => Ba(...e), "playCinematic"),
  waitForReady: fO,
  waitForTagger: My,
  getCinematicData: el,
  listCanvasReadyCinematics: $O,
  findSavedProgressCandidate: RO,
  findFirstUnseenCinematic: HO,
  listSeenCinematics: BO,
  getSavedProgress: Dy,
  hasSeenCinematic: LO,
  clearProgress: Ny,
  resolveAllTargets: Gu,
  applyAllSegmentLandingStates: _y
});
({ playCinematic: Ba } = XO({
  playbackSession: nd,
  setPendingCinematic: $y.setPendingCinematic
}));
const tM = /* @__PURE__ */ s((e, t = "default") => kO({ sceneId: e, cinematicName: t }), "resetCinematic"), nM = /* @__PURE__ */ s((e, t, n = "default") => AO({ sceneId: e, userId: t, cinematicName: n }), "resetCinematicForUser"), iM = /* @__PURE__ */ s((e, t = "default") => OO({ sceneId: e, cinematicName: t }), "resetCinematicForAll"), rM = /* @__PURE__ */ s((e, t = "default") => MO({ sceneId: e, cinematicName: t }), "getSeenStatus"), oM = /* @__PURE__ */ s((e, t) => xO({ sceneId: e, cinematicName: t }), "hasCinematic");
function aM() {
  nd.revert({ applyState: be, canvas });
}
s(aM, "revertCinematic");
function sM() {
  Hooks.on("getSceneControlButtons", (e) => {
    FO({
      controls: e,
      isGM: game.user.isGM,
      openEditor: /* @__PURE__ */ s(() => {
        new Vc({ scene: canvas.scene }).render(!0);
      }, "openEditor")
    });
  });
}
s(sM, "registerEditorButton");
function lM() {
  return eM.run(() => {
    Hooks.on("canvasReady", $y.onCanvasReady), sM(), Hooks.once("ready", () => {
      IO();
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.cinematic = {
        play: Ba,
        reset: tM,
        resetForUser: nM,
        resetForAll: iM,
        getSeenStatus: rM,
        has: oM,
        get: Ha,
        list: TO,
        revert: aM,
        onPlaybackProgress: jO,
        TileAnimator: mi,
        registerBehaviour: ne,
        getBehaviour: ed,
        trigger: /* @__PURE__ */ s(async (t, n, i = "default") => {
          var a;
          const r = n ?? ((a = canvas.scene) == null ? void 0 : a.id);
          if (!r) return;
          const o = Ha(r, i);
          o && (o.trigger && o.trigger !== t || await Ba(r, i));
        }, "trigger")
      }, id.info("Cinematic API registered.", { version: 5 });
    });
  });
}
s(lM, "registerCinematicHooks");
function Xc(e, t) {
  const n = Math.abs(e.width), i = Math.abs(e.height), r = n / 2, o = i / 2;
  let a = t.x - (e.x + r), l = t.y - (e.y + o);
  if (e.rotation !== 0) {
    const c = Math.toRadians(e.rotation), u = Math.cos(c), d = Math.sin(c), f = u * a + d * l, h = u * l - d * a;
    a = f, l = h;
  }
  return a += r, l += o, a >= 0 && a <= n && l >= 0 && l <= i;
}
s(Xc, "pointWithinTile");
Js("tile-click", (e, t) => e.target ? new Promise((n, i) => {
  var m;
  if (t.signal.aborted) return i(t.signal.reason ?? "aborted");
  const r = kn(e.target);
  if (!((m = r == null ? void 0 : r.placeables) != null && m.length))
    return i(new Error(`await tile-click: no placeables found for "${e.target}"`));
  const o = r.placeables, a = [];
  for (const { placeable: g } of o) {
    const y = new mi(g, e.animation);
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
    for (const { placeable: S, animator: v } of a)
      Xc(S.document, E) ? (b = !0, v.state !== "hover" && v.setState("hover")) : v.state === "hover" && v.setState("idle");
    b ? c === null && (c = document.body.style.cursor, document.body.style.cursor = "pointer") : c !== null && (document.body.style.cursor = c, c = null);
  }, "onPointerMove");
  l == null || l.addEventListener("pointermove", u);
  const d = /* @__PURE__ */ s((g) => {
    if (g.button !== 0) return;
    const y = canvas.activeLayer;
    if (!y) return;
    const E = y.toLocal(g);
    isNaN(E.x) || isNaN(E.y) || !o.filter(({ doc: S }) => Xc(S, E)).sort((S, v) => (v.doc.sort ?? 0) - (S.doc.sort ?? 0))[0] || (g.stopPropagation(), g.preventDefault(), h(), n());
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
lM();
const Ry = P("placeable-picker"), cM = ge("placeable-picker", { logger: Ry });
function uM() {
  return cM.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.picker = {
        /** Open the picker window. Returns Promise<string[] | null>. */
        open: /* @__PURE__ */ s((t) => Ra.open(t), "open"),
        /** Resolve a selector string to documents. */
        resolveSelector: kn,
        /** Parse a selector string into { type, value }. */
        parseSelector: Vu,
        /** Build a selector string from { type, value }. */
        buildSelector: p0,
        /** Build a tag selector from tags array + mode. */
        buildTagSelector: Hp,
        /** Canvas highlight utilities. */
        highlight: {
          add: $a,
          remove: nr,
          has: iy,
          clearAll: ry
        }
      }, Ry.info("API registered.");
    });
  });
}
s(uM, "registerPlaceablePickerHooks");
uM();
const $r = "canvas-popup", dM = 100;
function fM(e) {
  const t = canvas.stage.worldTransform, n = document.getElementById("board"), i = n == null ? void 0 : n.getBoundingClientRect(), r = (i == null ? void 0 : i.left) ?? 0, o = (i == null ? void 0 : i.top) ?? 0;
  return {
    x: t.a * e.x + t.c * e.y + t.tx + r,
    y: t.b * e.x + t.d * e.y + t.ty + o
  };
}
s(fM, "canvasToScreen");
function mM() {
  var e, t;
  return ((t = (e = canvas.stage) == null ? void 0 : e.scale) == null ? void 0 : t.x) ?? 1;
}
s(mM, "getZoom");
function Qc(e, t) {
  var n;
  return t === "grid" ? e * (((n = canvas.grid) == null ? void 0 : n.size) ?? 100) : e;
}
s(Qc, "resolveUnit");
function um(e) {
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
s(um, "resolveCanvasPopupAnchor");
function hM({ width: e, anchor: t, sizeUnit: n }) {
  return e == null ? null : e === "anchor" ? gM(t).width : Qc(e, n);
}
s(hM, "resolveCanvasPopupWidth");
function gM(e) {
  var i, r, o, a, l;
  const t = e.placeable;
  if (!t) return { width: 0, height: 0 };
  const n = t.document;
  return ((i = n == null ? void 0 : n.shape) == null ? void 0 : i.width) != null ? { width: n.shape.width, height: n.shape.height } : (n == null ? void 0 : n.width) != null ? { width: n.width, height: n.height } : (n == null ? void 0 : n.width) != null ? {
    width: n.width * (((o = (r = globalThis.canvas) == null ? void 0 : r.grid) == null ? void 0 : o.size) ?? 100),
    height: n.height * (((l = (a = globalThis.canvas) == null ? void 0 : a.grid) == null ? void 0 : l.size) ?? 100)
  } : { width: 0, height: 0 };
}
s(gM, "getCanvasPopupAnchorSize");
function pM(e) {
  if (e.placeable) {
    const t = e.placeable, n = t.document;
    return n ? { x: n.x ?? t.x ?? 0, y: n.y ?? t.y ?? 0 } : { x: t.x ?? 0, y: t.y ?? 0 };
  }
  return { x: e.x, y: e.y };
}
s(pM, "getCanvasPopupAnchorPoint");
function yM(e, t) {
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
s(yM, "attachClickOutside");
function bM(e, t) {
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
s(bM, "attachRightClickOutside");
function vM(e, t) {
  function n(i) {
    i.key === "Escape" && (i.preventDefault(), i.stopPropagation(), t());
  }
  return s(n, "handler"), document.addEventListener("keydown", n, !0), () => {
    document.removeEventListener("keydown", n, !0);
  };
}
s(vM, "attachEscape");
function EM({ root: e, dismiss: t, onDismiss: n }) {
  const i = [];
  return t.clickOutside && i.push(yM(e, () => n("clickOutside"))), t.rightClickOutside && i.push(bM(e, () => n("rightClickOutside"))), t.escape && i.push(vM(e, () => n("escape"))), i;
}
s(EM, "attachCanvasPopupDismissals");
function SM({ cssClass: e = "" } = {}) {
  const t = document.createElement("div");
  t.className = $r, e && t.classList.add(...e.split(/\s+/)), t.style.position = "fixed", t.style.zIndex = dM;
  const n = document.createElement("div");
  return n.className = `${$r}__content`, t.appendChild(n), { root: t, contentWrap: n };
}
s(SM, "createCanvasPopupDom");
function TM({ contentWrap: e, width: t, anchor: n, sizeUnit: i }) {
  const r = hM({ width: t, anchor: n, sizeUnit: i });
  r != null && (e.style.width = `${r}px`, e.style.minWidth = "0", e.style.boxSizing = "border-box");
}
s(TM, "applyCanvasPopupContentWidth");
function CM(e, t) {
  e.innerHTML = "", typeof t == "string" ? e.innerHTML = t : t instanceof HTMLElement && e.appendChild(t);
}
s(CM, "setCanvasPopupContent");
function wM(e, t) {
  if (t) {
    requestAnimationFrame(() => {
      e.classList.add(`${$r}--visible`);
    });
    return;
  }
  e.classList.add(`${$r}--visible`);
}
s(wM, "revealCanvasPopupElement");
function LM(e, t) {
  if (!t) {
    e.remove();
    return;
  }
  e.classList.remove(`${$r}--visible`);
  const n = /* @__PURE__ */ s(() => {
    e.removeEventListener("transitionend", n), e.remove();
  }, "onEnd");
  e.addEventListener("transitionend", n), setTimeout(() => e.remove(), 200);
}
s(LM, "removeCanvasPopupElement");
const jo = 8, dm = 0.5, fm = Object.freeze({ x: -99999, y: -99999 });
function IM({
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
  const c = pM(t);
  if (!c) return { moved: !1, lastScreenPos: l };
  const u = mM(), d = o !== "screen", f = {
    x: c.x + Qc(n.x, o),
    y: c.y + Qc(n.y, o)
  }, h = fM(f);
  if (Math.abs(h.x - l.x) < dm && Math.abs(h.y - l.y) < dm)
    return { moved: !1, lastScreenPos: l };
  kM({ element: e, useScale: d, zoom: u, anchorX: i, anchorY: r });
  const m = e.getBoundingClientRect(), g = AM({ rect: m, anchorX: i, anchorY: r }), y = a ? OM({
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
s(IM, "repositionCanvasPopup");
function kM({ element: e, useScale: t, zoom: n, anchorX: i, anchorY: r }) {
  if (t) {
    e.style.transformOrigin = `${i} ${r}`, e.style.transform = `scale(${n})`;
    return;
  }
  e.style.transform = "", e.style.transformOrigin = "";
}
s(kM, "applyPopupScale");
function AM({ rect: e, anchorX: t, anchorY: n }) {
  let i = 0, r = 0;
  return t === "center" ? i = -e.width / 2 : t === "right" && (i = -e.width), n === "center" ? r = -e.height / 2 : n === "bottom" && (r = -e.height), { x: i, y: r };
}
s(AM, "computePopupOriginOffset");
function OM({ x: e, y: t, rect: n }) {
  const i = window.innerWidth - n.width - jo, r = window.innerHeight - n.height - jo;
  return {
    x: Math.max(jo, Math.min(e, i)),
    y: Math.max(jo, Math.min(t, r))
  };
}
s(OM, "clampPopupPosition");
function MM({ logger: e }) {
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
s(MM, "createCanvasPopupEventBus");
var hn, Ge, ni;
const Rd = class Rd {
  constructor() {
    O(this, hn, null);
    O(this, Ge, null);
    O(this, ni, null);
  }
  bind(t, n) {
    L(this, ni, n), p(this, hn) == null && L(this, hn, Hooks.on("canvasPan", () => {
      var i;
      return (i = p(this, ni)) == null ? void 0 : i.call(this);
    })), this.syncAnchor(t);
  }
  syncAnchor(t) {
    var i, r;
    const n = !!(t != null && t.placeable) && !!((i = canvas.app) != null && i.ticker);
    if (n && !p(this, Ge)) {
      L(this, Ge, () => {
        var o;
        return (o = p(this, ni)) == null ? void 0 : o.call(this);
      }), canvas.app.ticker.add(p(this, Ge));
      return;
    }
    !n && p(this, Ge) && ((r = canvas.app) != null && r.ticker) && (canvas.app.ticker.remove(p(this, Ge)), L(this, Ge, null));
  }
  dispose() {
    var t;
    p(this, hn) != null && (Hooks.off("canvasPan", p(this, hn)), L(this, hn, null)), p(this, Ge) && ((t = canvas.app) != null && t.ticker) && (canvas.app.ticker.remove(p(this, Ge)), L(this, Ge, null)), L(this, ni, null);
  }
};
hn = new WeakMap(), Ge = new WeakMap(), ni = new WeakMap(), s(Rd, "CanvasPopupTrackingController");
let Zc = Rd;
const wl = /* @__PURE__ */ new Set(), xM = P("canvas-popup.core"), Hd = class Hd {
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
    this._anchor = um(t.anchor), this._offset = { x: ((n = t.offset) == null ? void 0 : n.x) ?? 0, y: ((i = t.offset) == null ? void 0 : i.y) ?? 0 }, this._anchorX = t.anchorX ?? "left", this._anchorY = t.anchorY ?? "top", this._sizeUnit = t.sizeUnit ?? "grid", this._dismiss = {
      clickOutside: ((r = t.dismiss) == null ? void 0 : r.clickOutside) ?? !0,
      rightClickOutside: ((o = t.dismiss) == null ? void 0 : o.rightClickOutside) ?? !1,
      escape: ((a = t.dismiss) == null ? void 0 : a.escape) ?? !0
    }, this._cssClass = t.cssClass ?? "", this._animate = t.animate ?? !0, this._width = t.width ?? null, this._clampToViewport = t.clampToViewport ?? !0, this._initialContent = t.content ?? null, this.element = null, this.isOpen = !1, this._cleanups = [], this._events = MM({ logger: xM }), this._tracking = new Zc(), this._lastScreenPos = { ...fm };
  }
  // ── Public API ────────────────────────────────────────────────────────
  /**
   * Append popup to the DOM and start tracking.
   * @returns {this}
   */
  mount() {
    if (this.isOpen) return this;
    const { root: t, contentWrap: n } = SM({ cssClass: this._cssClass });
    this.element = t, this._contentWrap = n, TM({
      contentWrap: n,
      width: this._width,
      anchor: this._anchor,
      sizeUnit: this._sizeUnit
    }), this._initialContent && this.setContent(this._initialContent), document.body.appendChild(t), this.reposition(), wM(t, this._animate), this._tracking.bind(this._anchor, () => this.reposition());
    const i = /* @__PURE__ */ s((r) => {
      this._emit("dismiss", r), this.destroy();
    }, "dismissFn");
    return this._cleanups.push(...EM({
      root: t,
      dismiss: this._dismiss,
      onDismiss: i
    })), this.isOpen = !0, wl.add(this), this._emit("open"), this;
  }
  /**
   * Remove from DOM and clean up everything. Idempotent.
   */
  destroy() {
    if (!this.isOpen) return;
    this.isOpen = !1, wl.delete(this);
    for (const n of this._cleanups) n();
    this._cleanups.length = 0, this._tracking.dispose();
    const t = this.element;
    t && (LM(t, this._animate), this.element = null, this._contentWrap = null, this._emit("close"));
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
    CM(this._contentWrap, t);
  }
  /**
   * Change the anchor point.
   * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
   */
  setAnchor(t) {
    this._anchor = um(t), this.isOpen && this._tracking.syncAnchor(this._anchor), this._lastScreenPos = { ...fm }, this.reposition();
  }
  /**
   * Force recalculate position. Auto-called on canvasPan and ticker.
   */
  reposition() {
    if (!this.element) return;
    const t = IM({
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
    for (const t of [...wl])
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
s(Hd, "CanvasPopup");
let qa = Hd;
const Mn = "canvas-popup-options", _M = P("canvas-popup.option-list");
function NM({ sections: e = [] } = {}) {
  const t = /* @__PURE__ */ new Map(), n = document.createElement("div");
  n.className = Mn;
  for (const l of e) {
    const c = document.createElement("div");
    c.className = `${Mn}__section`;
    const u = document.createElement("div");
    u.className = `${Mn}__header`, u.textContent = l.label, c.appendChild(u);
    for (const d of l.items) {
      const f = document.createElement("div");
      f.className = `${Mn}__item`, d.active && f.classList.add(`${Mn}__item--active`), f.dataset.key = l.key, f.dataset.value = d.value;
      const h = document.createElement("span");
      h.className = `${Mn}__dot`, f.appendChild(h);
      const m = document.createElement("span");
      m.className = `${Mn}__label`, m.textContent = d.label, f.appendChild(m), f.addEventListener("click", (g) => {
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
          _M.error("Option list listener failed.", f, { event: l });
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
s(NM, "createOptionList");
const Hy = P("canvas-popup"), DM = ge("canvas-popup", { logger: Hy });
function PM() {
  return DM.run(() => {
    Hooks.once("ready", () => {
      const e = game.modules.get(_);
      e.api || (e.api = {}), e.api.canvasPopup = {
        CanvasPopup: qa,
        content: { createOptionList: NM }
      }, Hy.info("Canvas Popup API registered.");
    }), Hooks.on("canvasTearDown", () => qa.destroyAll());
  });
}
s(PM, "registerCanvasPopupHooks");
PM();
function FM(e) {
  var t, n;
  return {
    always: e.always ?? [],
    idle: (t = e.idle) != null && t.length ? e.idle : ["none"],
    hover: (n = e.hover) != null && n.length ? e.hover : ["none"]
  };
}
s(FM, "buildAnimatorConfig");
function $M(e, t, n, i, {
  AnimatorClass: r = mi
} = {}) {
  By(e, i);
  const o = FM(n), a = new r(t, o);
  return a.start("idle"), i.set(e, a), a;
}
s($M, "startHoverAnimator");
function By(e, t) {
  const n = t.get(e);
  return n ? (n.detach(), t.delete(e), !0) : !1;
}
s(By, "stopHoverAnimator");
const RM = P("tile-interactions.click-animation");
function Ll(e, t, n, i) {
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
s(Ll, "buildClickParams");
function HM(e) {
  const t = e._source.width, n = e._source.height, i = e._source.x, r = e._source.y;
  return {
    baseWidth: t,
    baseHeight: n,
    centerX: i + t / 2,
    centerY: r + n / 2
  };
}
s(HM, "captureRefGeometry");
async function BM(e, t, {
  toggleStates: n,
  getTweenTypeFn: i = gr
} = {}) {
  const r = e.uuid, o = t.type ?? "tile-prop", a = i(o);
  if (!a) {
    RM.warn("Unknown tween type.", { type: o, tileId: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id) ?? null });
    return;
  }
  const l = t.period ?? 300, c = t.easing ?? "easeOutCubic", u = t.mode ?? "bounce", d = o === "tile-scale" ? HM(e) : null;
  if (u === "toggle") {
    const m = !((n == null ? void 0 : n.get(e)) ?? !1);
    await a.execute(
      Ll(r, t, m, d),
      { durationMS: l, easing: c, commit: !0 }
    ), n == null || n.set(e, m);
    return;
  }
  const f = l / 2;
  await a.execute(
    Ll(r, t, !0, d),
    { durationMS: f, easing: c, commit: !1 }
  ), await a.execute(
    Ll(r, t, !1, d),
    { durationMS: f, easing: c, commit: !1 }
  );
}
s(BM, "playClickAnimation");
function qy(e) {
  var t, n, i;
  return !!e && (((t = e.always) == null ? void 0 : t.length) > 0 || ((n = e.idle) == null ? void 0 : n.length) > 0 || ((i = e.hover) == null ? void 0 : i.length) > 0);
}
s(qy, "hasAnimationStates");
function qM({ doc: e, placeable: t, placeableType: n, config: i }) {
  if (!i || !t) return null;
  const r = qy(i), o = Array.isArray(i.click) && i.click.length ? i.click : null, a = i.macro || null;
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
s(qM, "buildWatchedPlaceableEntry");
const UM = "eidolon-utilities";
async function jM(e, {
  clickingPlaceables: t,
  toggleStates: n,
  stopHoverAnimator: i,
  startHoverAnimator: r,
  activeHoverAnimators: o,
  getHoveredPlaceableId: a = /* @__PURE__ */ s(() => null, "getHoveredPlaceableId"),
  playAnimation: l = BM,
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
      m ? m.execute({ placeable: e.placeable }) : u.warn(`[${UM}] tile-interactions: macro not found: ${e.macroUuid}`);
    }
  } finally {
    t.delete(d), qy(e.animConfig) && (r(d, e.placeable, e.animConfig), a() === d && ((h = o.get(d)) == null || h.setState("hover")));
  }
  return !0;
}
s(jM, "handleWatchedPlaceableClick");
function VM(e, t) {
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
      return !Array.isArray(h) || h.length < 6 ? !1 : WM(d, f, h);
    }
    case "f":
      return d >= 0 && d <= o && f >= 0 && f <= a;
    default:
      return !1;
  }
}
s(VM, "pointWithinDrawing");
function WM(e, t, n) {
  let i = !1;
  const r = n.length;
  for (let o = 0, a = r - 2; o < r; a = o, o += 2) {
    const l = n[o], c = n[o + 1], u = n[a], d = n[a + 1];
    c > t != d > t && e < (u - l) * (t - c) / (d - c) + l && (i = !i);
  }
  return i;
}
s(WM, "pointInPolygon");
function mm(e, t = globalThis.canvas) {
  const n = t == null ? void 0 : t.activeLayer;
  if (!n) return null;
  const i = n.toLocal(e);
  return !i || Number.isNaN(i.x) || Number.isNaN(i.y) ? null : i;
}
s(mm, "canvasEventToLocalPoint");
function hm(e, t, {
  pointWithinTileFn: n = Xc,
  pointWithinDrawingFn: i = VM
} = {}) {
  let r = null, o = -1 / 0;
  for (const a of t.values()) {
    if (!(a.placeableType === "drawing" ? i(a.doc, e) : n(a.doc, e))) continue;
    const c = GM(a);
    c > o && (r = a, o = c);
  }
  return r;
}
s(hm, "hitTestWatchedPlaceables");
function GM(e) {
  return (e.doc.sort ?? 0) + (e.placeableType === "drawing" ? 1e9 : 0);
}
s(GM, "getPlaceableSortScore");
function zM({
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
s(zM, "updatePlaceableHoverState");
function YM({
  currentHoveredId: e,
  activeHoverAnimators: t,
  board: n,
  savedCursor: i
}) {
  var r;
  return e && ((r = t.get(e)) == null || r.setState("idle")), i !== null && (n && (n.style.cursor = i), i = null), { hoveredPlaceableId: null, savedCursor: i };
}
s(YM, "resetPlaceableHoverState");
function KM({
  state: e,
  startHoverAnimator: t,
  stopHoverAnimator: n
}) {
  function i(a) {
    var f;
    const l = mm(a);
    if (!l) return;
    const c = hm(l, e.watchedPlaceables), u = document.getElementById("board"), d = zM({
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
    const l = mm(a);
    if (!l) return;
    const c = hm(l, e.watchedPlaceables);
    c && (!((d = c.clickConfig) != null && d.length) && !c.macroUuid || jM(c, {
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
    const a = YM({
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
s(KM, "createBoardPointerController");
const Il = "eidolon-utilities", JM = "tile-animations", XM = "tile-interactions", QM = "idle-animation";
function ZM(e) {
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
s(ZM, "migrateIdleTweenToAlways");
function Uy(e) {
  var u, d, f;
  const t = (u = e == null ? void 0 : e.getFlag) == null ? void 0 : u.call(e, Il, JM);
  if (t) return t;
  const n = (d = e == null ? void 0 : e.getFlag) == null ? void 0 : d.call(e, Il, QM), i = (f = e == null ? void 0 : e.getFlag) == null ? void 0 : f.call(e, Il, XM);
  let r = [], o = [], a = [], l = [];
  if (n) {
    let h;
    Array.isArray(n) ? h = n : typeof n == "object" && "0" in n ? h = Object.values(n) : typeof n == "object" && (n.type || n.attribute) ? h = [n] : h = [], r = h.filter((m) => m && typeof m == "object").map(ZM);
  }
  return i && (i.hover && (Array.isArray(i.hover) ? a = i.hover : typeof i.hover == "object" && (o = Array.isArray(i.hover.idle) ? i.hover.idle : [], a = Array.isArray(i.hover.enter) ? i.hover.enter : [])), Array.isArray(i.click) && i.click.length && (l = i.click)), r.length > 0 || o.length > 0 || a.length > 0 || l.length > 0 ? { always: r, idle: o, hover: a, click: l } : null;
}
s(Uy, "readUnifiedConfig");
function ex({
  startHoverAnimator: e,
  stopHoverAnimator: t,
  readConfig: n = Uy,
  buildEntry: i = qM,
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
  function d(b, S, v) {
    return e == null ? void 0 : e(b, S, v, a);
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
  function m(b, S, v) {
    const T = n(b), k = i({ doc: b, placeable: S, placeableType: v, config: T });
    return k ? (o.set(b.id, k), k.hasAnimations && d(b.id, S, T), k) : null;
  }
  s(m, "registerPlaceable");
  function g(b, S) {
    const v = b == null ? void 0 : b.id;
    if (!v) return null;
    const T = b.object;
    if (!T)
      return y(b), null;
    const k = n(b), C = i({ doc: b, placeable: T, placeableType: S, config: k });
    return C ? (f(v), o.set(v, C), C.hasAnimations && d(v, T, k), C) : (y(b), null);
  }
  s(g, "updatePlaceable");
  function y(b) {
    const S = b == null ? void 0 : b.id;
    return S ? (f(S), o.delete(S), c.delete(S), u.hoveredPlaceableId === S && (u.hoveredPlaceableId = null, E()), !0) : !1;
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
s(ex, "createInteractionSession");
function tx(e, t) {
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
s(tx, "scanCanvasInteractionPlaceables");
function nx(e, {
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
s(nx, "attachBoardInteractionListeners");
function ix(e, t) {
  return e instanceof HTMLElement && (t != null && t.pointerMove && e.removeEventListener("pointermove", t.pointerMove), t != null && t.pointerDown && e.removeEventListener("pointerdown", t.pointerDown), t != null && t.pointerLeave && e.removeEventListener("pointerleave", t.pointerLeave)), {
    pointerMove: null,
    pointerDown: null,
    pointerLeave: null
  };
}
s(ix, "detachBoardInteractionListeners");
let Ua = {
  pointerMove: null,
  pointerDown: null,
  pointerLeave: null
};
const Jt = ex({
  startHoverAnimator: $M,
  stopHoverAnimator: By
}), kl = KM({
  state: Jt.state,
  startHoverAnimator: Jt.startAnimator,
  stopHoverAnimator: Jt.stopAnimator
});
function rx(e, t, n) {
  Jt.registerPlaceable(e, t, n);
}
s(rx, "registerPlaceable");
function tl() {
  Jt.resetForRebuild(), Ky(), tx(canvas, rx), Jt.hasWatchedPlaceables && Yy();
}
s(tl, "rebuild");
function ox() {
  tl();
}
s(ox, "refreshInteractions");
function jy(e) {
  Wy(e, "tile");
}
s(jy, "updateTile");
function ax(e) {
  Gy(e);
}
s(ax, "removeTile");
function Vy(e) {
  Wy(e, "drawing");
}
s(Vy, "updateDrawing");
function sx(e) {
  Gy(e);
}
s(sx, "removeDrawing");
function Wy(e, t) {
  Jt.updatePlaceable(e, t), zy();
}
s(Wy, "updatePlaceable");
function Gy(e) {
  Jt.removePlaceable(e), zy();
}
s(Gy, "removePlaceable");
function zy() {
  if (!Jt.hasWatchedPlaceables) {
    Ky();
    return;
  }
  Ua.pointerMove || Yy();
}
s(zy, "syncListeners");
function Yy() {
  const e = document.getElementById("board");
  Ua = nx(e, {
    onPointerMove: kl.onPointerMove,
    onPointerDown: kl.onPointerDown,
    onPointerLeave: kl.onPointerLeave
  });
}
s(Yy, "attachCurrentBoardListeners");
function Ky() {
  const e = document.getElementById("board");
  Ua = ix(e, Ua);
}
s(Ky, "detachCurrentBoardListeners");
const Jy = [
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
], lx = [
  { value: "tween-prop", label: "Numeric" },
  { value: "tween-tint", label: "Tint" },
  { value: "tween-scale", label: "Scale" }
], ja = {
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
}, Ei = {
  attribute: "alpha",
  from: 1,
  to: 0.5,
  period: 300,
  mode: "bounce"
}, Ai = {
  fromColor: "#ffffff",
  toColor: "#ffaa00",
  period: 500,
  mode: "bounce"
}, ua = {
  type: "tile-scale",
  fromScale: 1,
  toScale: 1.2,
  period: 300,
  easing: "easeOutCubic",
  mode: "bounce"
}, Xy = [
  { value: "alpha", label: "Alpha (Opacity)" },
  { value: "rotation", label: "Rotation" },
  { value: "texture.rotation", label: "Texture Rotation" }
];
function Qy(e, t) {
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
s(Qy, "readEffectSlot");
function Zy(e) {
  var u, d, f, h, m, g, y, E, b, S, v, T, k, C;
  const t = ((u = e.querySelector(".ti-click__type")) == null ? void 0 : u.value) ?? "tile-prop", n = ((d = e.querySelector(".ti-click__mode")) == null ? void 0 : d.value) ?? "bounce", i = Number.parseInt((f = e.querySelector(".ti-click__period")) == null ? void 0 : f.value, 10), r = ((h = e.querySelector(".ti-click__easing")) == null ? void 0 : h.value) ?? "easeOutCubic";
  if (!i || i <= 0) return null;
  const o = { mode: n, period: i, easing: r };
  if (t === "tile-tint") {
    const I = ((m = e.querySelector(".ti-click__from-color")) == null ? void 0 : m.value) ?? ((g = e.querySelector(".ti-click__from-color-text")) == null ? void 0 : g.value) ?? Ai.fromColor, A = ((y = e.querySelector(".ti-click__to-color")) == null ? void 0 : y.value) ?? ((E = e.querySelector(".ti-click__to-color-text")) == null ? void 0 : E.value) ?? Ai.toColor, x = ((b = e.querySelector(".ti-click__color-mode")) == null ? void 0 : b.value) ?? "oklch";
    return { type: "tile-tint", fromColor: I, toColor: A, mode: x, ...o };
  }
  if (t === "tile-scale") {
    const I = Number.parseFloat((S = e.querySelector(".ti-click__from-scale")) == null ? void 0 : S.value), A = Number.parseFloat((v = e.querySelector(".ti-click__to-scale")) == null ? void 0 : v.value);
    return Number.isNaN(I) || Number.isNaN(A) || I <= 0 || A <= 0 ? null : { type: "tile-scale", fromScale: I, toScale: A, ...o };
  }
  const a = ((T = e.querySelector(".ti-click__attribute")) == null ? void 0 : T.value) ?? Ei.attribute, l = Number.parseFloat((k = e.querySelector(".ti-click__from")) == null ? void 0 : k.value), c = Number.parseFloat((C = e.querySelector(".ti-click__to")) == null ? void 0 : C.value);
  return Number.isNaN(l) || Number.isNaN(c) ? null : { type: "tile-prop", attribute: a, from: l, to: c, ...o };
}
s(Zy, "readClickSlot");
function gm(e, t) {
  var o, a, l;
  const n = ((a = (o = e.querySelector(".ti-macro__uuid")) == null ? void 0 : o.value) == null ? void 0 : a.trim()) || null, i = ((l = e.querySelector(".ti-cursor-check")) == null ? void 0 : l.checked) ?? !1, r = {
    always: Al(e, "ti-always-slot", t),
    idle: Al(e, "ti-idle-slot", t),
    hover: Al(e, "ti-hover-slot", t),
    click: cx(e)
  };
  return n && (r.macro = n), i && (r.cursor = !0), r;
}
s(gm, "readTileAnimationFormConfig");
function Al(e, t, n) {
  const i = [];
  for (const r of e.querySelectorAll(`.${t}`)) {
    const o = Qy(r, n);
    o && i.push(o);
  }
  return i;
}
s(Al, "readAllEffectSlots");
function cx(e) {
  const t = [];
  for (const n of e.querySelectorAll(".ti-click-slot")) {
    const i = Zy(n);
    i && t.push(i);
  }
  return t;
}
s(cx, "readAllClickConfigs");
const Vo = "eidolon-utilities", pm = "tile-animations", ux = "tile-interactions", dx = "idle-animation";
let Pi = null;
function fx({ doc: e, section: t, parentForm: n }) {
  const i = t.querySelector(".idle-anim__preview");
  i == null || i.addEventListener("click", () => {
    const r = e.object;
    if (!r) return;
    if (Pi) {
      ym(i);
      return;
    }
    const o = gm(t, ja);
    (o.always.length > 0 || o.idle.length > 0 || o.hover.length > 0) && (Pi = new mi(r, o), Pi.start("idle"), i.classList.add("is-active"), i.innerHTML = '<i class="fa-solid fa-stop"></i> Stop');
  }), n && n.addEventListener("submit", () => {
    ym();
    const r = gm(t, ja), o = mx(r), a = {
      [`flags.${Vo}.-=${pm}`]: null,
      [`flags.${Vo}.-=${ux}`]: null,
      [`flags.${Vo}.-=${dx}`]: null
    };
    e.update(a).then(() => {
      if (o)
        return e.update({ [`flags.${Vo}.${pm}`]: r });
    });
  });
}
s(fx, "bindTileAnimationSectionActions");
function mx(e) {
  return e.always.length > 0 || e.idle.length > 0 || e.hover.length > 0 || e.click.length > 0 || !!e.macro || !!e.cursor;
}
s(mx, "hasTileAnimationFormData");
function ym(e = null) {
  Pi && (Pi.detach(), Pi = null, e == null || e.classList.remove("is-active"), e && (e.innerHTML = '<i class="fa-solid fa-play"></i> Preview'));
}
s(ym, "stopPreview");
function hx(e, t) {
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
s(hx, "appendInteractionOptions");
function gx(e, t) {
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
  }), i.appendChild(a), yx(i, o), e.appendChild(i);
}
s(gx, "appendMacroField");
function px(e) {
  const t = document.createElement("div");
  t.classList.add("idle-anim__actions");
  const n = document.createElement("button");
  n.type = "button", n.classList.add("idle-anim__preview"), n.innerHTML = '<i class="fa-solid fa-play"></i> Preview', t.append(n), e.appendChild(t);
}
s(px, "appendPreviewActions");
function yx(e, t) {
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
s(yx, "bindMacroDrop");
let Y = null;
function Ol() {
  for (const e of document.querySelectorAll(".idle-anim__slot--insert-before, .idle-anim__slot--insert-after"))
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after");
}
s(Ol, "clearInsertIndicators");
function bm(e) {
  for (const t of document.querySelectorAll(".idle-anim__slots"))
    t.classList.toggle("idle-anim__slots--drag-active", e);
}
s(bm, "setDragActive");
function Va(e, t) {
  e.dispatchEvent(new CustomEvent("slot-reorder", { detail: { card: t } }));
}
s(Va, "notifyReorder");
function eb(e, { dropGroup: t, handleSelector: n = ".idle-anim__slot-header" }) {
  e.setAttribute("draggable", "true");
  let i = !1;
  e.addEventListener("pointerdown", (r) => {
    i = !!r.target.closest(n);
  }), e.addEventListener("dragstart", (r) => {
    if (!i) {
      r.preventDefault();
      return;
    }
    Y = { card: e, sourceContainer: e.parentElement, group: t, insertMode: null, insertTarget: null }, e.classList.add("is-dragging"), bm(!0), r.dataTransfer.effectAllowed = "move", r.dataTransfer.setData("text/plain", "");
  }), e.addEventListener("dragover", (r) => {
    if (!Y || Y.group !== t || Y.card === e) return;
    r.preventDefault(), r.dataTransfer.dropEffect = "move";
    const o = e.getBoundingClientRect(), a = o.top + o.height / 2, l = r.clientY < a ? "before" : "after";
    (Y.insertTarget !== e || Y.insertMode !== l) && (Ol(), e.classList.add(l === "before" ? "idle-anim__slot--insert-before" : "idle-anim__slot--insert-after"), Y.insertTarget = e, Y.insertMode = l);
  }), e.addEventListener("dragleave", () => {
    e.classList.remove("idle-anim__slot--insert-before", "idle-anim__slot--insert-after"), (Y == null ? void 0 : Y.insertTarget) === e && (Y.insertTarget = null, Y.insertMode = null);
  }), e.addEventListener("drop", (r) => {
    if (r.preventDefault(), r.stopPropagation(), Ol(), !Y || Y.group !== t || Y.card === e) return;
    const o = Y.card, a = Y.sourceContainer, l = e.parentElement;
    Y.insertMode === "after" ? l.insertBefore(o, e.nextSibling) : l.insertBefore(o, e), Va(l, o), a !== l && Va(a, o), Y = null;
  }), e.addEventListener("dragend", () => {
    e.classList.remove("is-dragging"), Ol(), bm(!1);
    for (const r of document.querySelectorAll(".idle-anim__slots--drag-over"))
      r.classList.remove("idle-anim__slots--drag-over");
    Y = null;
  });
}
s(eb, "makeDraggable");
function tb(e, { dropGroup: t, onDrop: n }) {
  e.addEventListener("dragover", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), i.dataTransfer.dropEffect = "move");
  }), e.addEventListener("dragenter", (i) => {
    !Y || Y.group !== t || (i.preventDefault(), e.classList.add("idle-anim__slots--drag-over"));
  }), e.addEventListener("dragleave", (i) => {
    i.relatedTarget && e.contains(i.relatedTarget) || e.classList.remove("idle-anim__slots--drag-over");
  }), e.addEventListener("drop", (i) => {
    if (i.preventDefault(), e.classList.remove("idle-anim__slots--drag-over"), !Y || Y.group !== t) return;
    const r = Y.card, o = Y.sourceContainer;
    e.appendChild(r), Va(e, r), o !== e && Va(o, r), Y = null;
  }), e.addEventListener("slot-reorder", (i) => {
    n == null || n(i.detail.card, e);
  });
}
s(tb, "makeDropContainer");
function Si(e, t, n) {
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
s(Si, "buildSelectGroup");
function Ti(e, t, n, i = {}) {
  const r = document.createElement("div");
  r.classList.add("form-group");
  const o = document.createElement("label");
  o.textContent = e;
  const a = document.createElement("input");
  a.type = "number", a.classList.add(t), a.value = String(n);
  for (const [l, c] of Object.entries(i)) a.setAttribute(l, c);
  return r.append(o, a), r;
}
s(Ti, "buildNumberGroup");
function eu(e, t, n) {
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
s(eu, "buildColorGroup");
function vm(e) {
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
  const n = Jy.find((i) => i.value === t);
  return (n == null ? void 0 : n.label) ?? t;
}
s(vm, "summarizeEffectConfig");
function Em(e) {
  if (!e) return "";
  const t = e.type ?? "tile-prop", n = e.mode ?? "bounce", i = n.charAt(0).toUpperCase() + n.slice(1);
  if (t === "tile-tint")
    return `${i} Tint ${e.fromColor ?? "?"} → ${e.toColor ?? "?"} (${e.period ?? "?"}ms)`;
  if (t === "tile-scale") {
    const a = e.fromScale != null ? `${Math.round(e.fromScale * 100)}%` : "?", l = e.toScale != null ? `${Math.round(e.toScale * 100)}%` : "?";
    return `${i} Scale ${a} → ${l} (${e.period ?? "?"}ms)`;
  }
  const r = Xy.find((a) => a.value === e.attribute), o = (r == null ? void 0 : r.label) ?? e.attribute ?? "?";
  return `${i} ${o} ${e.from ?? "?"} → ${e.to ?? "?"} (${e.period ?? "?"}ms)`;
}
s(Em, "summarizeClickConfig");
function nl(e, t, n) {
  e.querySelectorAll(`.${t}`).forEach((r, o) => {
    r.dataset.index = String(o);
    const a = r.querySelector(".idle-anim__slot-title");
    a && (a.textContent = `${n} ${o + 1}`);
  });
}
s(nl, "renumberSlots");
function Sm(e, t) {
  const n = e.type ?? "tile-prop", i = e.mode ?? "bounce", r = Bu(), o = document.createElement("div");
  o.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot"), o.dataset.index = String(t);
  const a = document.createElement("div");
  a.classList.add("idle-anim__slot-header");
  const l = document.createElement("i");
  l.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const c = document.createElement("span");
  c.classList.add("idle-anim__slot-title"), c.textContent = `Animation ${t + 1}`;
  const u = document.createElement("span");
  u.classList.add("idle-anim__slot-summary"), u.textContent = Em(e);
  const d = document.createElement("button");
  d.type = "button", d.classList.add("idle-anim__slot-remove"), d.innerHTML = '<i class="fa-solid fa-xmark"></i>', d.title = "Remove animation", a.append(l, c, u, d), o.appendChild(a);
  const f = document.createElement("div");
  f.classList.add("idle-anim__slot-body");
  const h = document.createElement("div");
  h.classList.add("idle-anim__range-row"), h.appendChild(Si("Mode", "ti-click__mode", [
    { value: "bounce", label: "Bounce", selected: i === "bounce" },
    { value: "toggle", label: "Toggle", selected: i === "toggle" }
  ])), h.appendChild(Si("Type", "ti-click__type", [
    { value: "tile-prop", label: "Numeric", selected: n === "tile-prop" },
    { value: "tile-tint", label: "Tint", selected: n === "tile-tint" },
    { value: "tile-scale", label: "Scale", selected: n === "tile-scale" }
  ])), f.appendChild(h);
  const m = document.createElement("div");
  m.classList.add("idle-anim__type-fields"), f.appendChild(m);
  function g(S, v) {
    if (m.innerHTML = "", S === "tile-tint") {
      const T = er(), k = v.fromColor ?? Ai.fromColor, C = v.toColor ?? Ai.toColor, I = v.mode ?? "oklch", A = document.createElement("div");
      A.classList.add("idle-anim__range-row"), A.appendChild(eu("From", "ti-click__from-color", k)), A.appendChild(eu("To", "ti-click__to-color", C)), m.appendChild(A), m.appendChild(Si(
        "Interpolation",
        "ti-click__color-mode",
        T.map((x) => ({ value: x, label: x, selected: x === I }))
      ));
    } else if (S === "tile-scale") {
      const T = v.fromScale ?? ua.fromScale, k = v.toScale ?? ua.toScale, C = document.createElement("div");
      C.classList.add("idle-anim__range-row"), C.appendChild(Ti("From", "ti-click__from-scale", T, { step: "0.01", min: "0.01" })), C.appendChild(Ti("To", "ti-click__to-scale", k, { step: "0.01", min: "0.01" })), m.appendChild(C);
      const I = document.createElement("p");
      I.classList.add("idle-anim__hint"), I.textContent = "1.0 = original size. Scales from center.", m.appendChild(I);
    } else {
      const T = v.attribute ?? Ei.attribute, k = v.from ?? Ei.from, C = v.to ?? Ei.to;
      m.appendChild(Si(
        "Attribute",
        "ti-click__attribute",
        Xy.map((A) => ({ value: A.value, label: A.label, selected: A.value === T }))
      ));
      const I = document.createElement("div");
      I.classList.add("idle-anim__range-row"), I.appendChild(Ti("From", "ti-click__from", k, { step: "0.01" })), I.appendChild(Ti("To", "ti-click__to", C, { step: "0.01" })), m.appendChild(I);
    }
  }
  s(g, "renderTypeFields"), g(n, e);
  const y = e.period ?? (n === "tile-tint" ? Ai.period : Ei.period), E = e.easing ?? "easeOutCubic";
  f.appendChild(Ti("Period (ms)", "ti-click__period", y, { min: "50", step: "50" })), f.appendChild(Si(
    "Easing",
    "ti-click__easing",
    r.map((S) => ({ value: S, label: S, selected: S === E }))
  )), o.appendChild(f);
  const b = o.querySelector(".ti-click__type");
  return b == null || b.addEventListener("change", () => {
    const S = b.value;
    g(S, S === "tile-tint" ? Ai : S === "tile-scale" ? ua : Ei);
  }), a.addEventListener("click", (S) => {
    if (!S.target.closest(".idle-anim__slot-remove") && (o.classList.toggle("is-collapsed"), o.classList.contains("is-collapsed"))) {
      const v = Zy(o);
      v && (u.textContent = Em(v));
    }
  }), d.addEventListener("click", (S) => {
    S.stopPropagation();
    const v = o.parentElement;
    o.remove(), v && nl(v, "ti-click-slot", "Animation");
  }), eb(o, { dropGroup: "click" }), o;
}
s(Sm, "buildClickSlot");
function Tm(e, t, n, i) {
  const r = e.name ?? "float", o = Bu(), a = er(), l = document.createElement("div");
  l.classList.add("idle-anim__slot", "is-collapsed", n), l.dataset.index = String(t);
  const c = document.createElement("div");
  c.classList.add("idle-anim__slot-header");
  const u = document.createElement("i");
  u.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
  const d = document.createElement("span");
  d.classList.add("idle-anim__slot-title"), d.textContent = `${i} ${t + 1}`;
  const f = document.createElement("span");
  f.classList.add("idle-anim__slot-summary"), f.textContent = vm(e);
  const h = document.createElement("button");
  h.type = "button", h.classList.add("idle-anim__slot-remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove effect", c.append(u, d, f, h), l.appendChild(c);
  const m = document.createElement("div");
  m.classList.add("idle-anim__slot-body"), m.appendChild(bx(r, "ti-effect__type"));
  const g = document.createElement("div");
  g.classList.add("idle-anim__type-fields"), m.appendChild(g);
  function y(b, S) {
    g.innerHTML = "";
    const v = ja[b];
    if (v)
      for (const T of v) {
        const k = S[T.key] ?? T.default;
        if (T.type === "color")
          g.appendChild(eu(T.label, `ti-effect__${T.key}`, k));
        else if (T.type === "select") {
          let C;
          T.options === "interpolation" ? C = a.map((I) => ({ value: I, label: I, selected: I === k })) : Array.isArray(T.options) ? C = T.options.map((I) => ({ value: I.value, label: I.label, selected: I.value === k })) : C = o.map((I) => ({ value: I, label: I, selected: I === k })), g.appendChild(Si(T.label, `ti-effect__${T.key}`, C));
        } else
          g.appendChild(Ti(T.label, `ti-effect__${T.key}`, k, T.attrs ?? {}));
      }
  }
  s(y, "renderParams"), y(r, e), l.appendChild(m);
  const E = l.querySelector(".ti-effect__type");
  return E == null || E.addEventListener("change", () => {
    y(E.value, {});
  }), c.addEventListener("click", (b) => {
    if (!b.target.closest(".idle-anim__slot-remove") && (l.classList.toggle("is-collapsed"), l.classList.contains("is-collapsed"))) {
      const S = Qy(l, ja);
      S && (f.textContent = vm(S));
    }
  }), h.addEventListener("click", (b) => {
    b.stopPropagation();
    const S = l.parentElement;
    l.remove(), S && nl(S, n, i);
  }), eb(l, { dropGroup: "effect" }), l;
}
s(Tm, "buildEffectSlot");
function bx(e, t) {
  const n = document.createElement("div");
  n.classList.add("form-group");
  const i = document.createElement("label");
  i.textContent = "Type", n.appendChild(i);
  const r = document.createElement("select");
  r.classList.add(t);
  const o = document.createElement("optgroup");
  o.label = "Effects";
  for (const l of Jy) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), o.appendChild(c);
  }
  r.appendChild(o);
  const a = document.createElement("optgroup");
  a.label = "Tweens";
  for (const l of lx) {
    const c = document.createElement("option");
    c.value = l.value, c.textContent = l.label, l.value === e && (c.selected = !0), a.appendChild(c);
  }
  return r.appendChild(a), n.appendChild(r), n;
}
s(bx, "buildEffectTypeSelect");
function vx(e, t = []) {
  const n = document.createElement("div");
  n.classList.add("ti-section-heading");
  const i = document.createElement("h3");
  i.textContent = "Click", n.appendChild(i);
  const r = document.createElement("div");
  r.classList.add("idle-anim__slots", "ti-click-slots");
  const o = document.createElement("button");
  o.type = "button", o.classList.add("ti-section-heading__add"), o.innerHTML = '<i class="fa-solid fa-plus"></i>', o.title = "Add click animation", o.addEventListener("click", () => {
    const l = r.querySelectorAll(".ti-click-slot").length, c = Sm(ua, l);
    c.classList.remove("is-collapsed"), r.appendChild(c);
  }), n.appendChild(o), e.appendChild(n);
  const a = document.createElement("p");
  a.classList.add("idle-anim__hint"), a.textContent = "One-shot animation on click.", e.appendChild(a);
  for (let l = 0; l < t.length; l++)
    r.appendChild(Sm(t[l], l));
  return e.appendChild(r), tb(r, {
    dropGroup: "click",
    onDrop() {
      nl(r, "ti-click-slot", "Animation");
    }
  }), r;
}
s(vx, "appendClickSection");
const Ex = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];
function Ml(e, {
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
    const m = d.querySelectorAll(`.${r}`).length, g = Tm(l, m, r, o);
    g.classList.remove("is-collapsed"), d.appendChild(g);
  }), c.appendChild(f), e.appendChild(c);
  const h = document.createElement("p");
  h.classList.add("idle-anim__hint"), h.textContent = n, e.appendChild(h);
  for (let m = 0; m < i.length; m++)
    d.appendChild(Tm(i[m], m, r, o));
  return e.appendChild(d), tb(d, {
    dropGroup: a,
    onDrop(m) {
      if (m.parentElement === d)
        for (const g of Ex)
          g !== r && m.classList.contains(g) && m.classList.replace(g, r);
      nl(d, r, o);
    }
  }), d;
}
s(Ml, "buildEffectCategory");
const Sx = "eidolon-idle-animation", Tx = "fa-solid fa-wave-pulse";
function Cx(e) {
  var t;
  return (e == null ? void 0 : e.document) ?? ((t = e == null ? void 0 : e.object) == null ? void 0 : t.document) ?? (e == null ? void 0 : e.object) ?? null;
}
s(Cx, "getPlaceableDocument");
function wx(e) {
  const t = Uy(e) ?? { always: [], idle: [], hover: [], click: [] }, n = document.createElement("section");
  return n.classList.add("eidolon-tile-interactions"), Ml(n, {
    heading: "Always",
    hint: "Runs continuously, ignores pointer state.",
    configs: t.always ?? [],
    slotClass: "ti-always-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "embers" }
  }), Ml(n, {
    heading: "Idle",
    hint: "Plays by default. Stops when pointer enters the tile.",
    configs: t.idle ?? [],
    slotClass: "ti-idle-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "float" }
  }), Ml(n, {
    heading: "Hover",
    hint: "Plays while pointer is over the tile.",
    configs: t.hover ?? [],
    slotClass: "ti-hover-slot",
    titlePrefix: "Effect",
    dropGroup: "effect",
    defaultEffect: { name: "scale" }
  }), vx(n, t.click ?? []), hx(n, t), gx(n, t), px(n), n;
}
s(wx, "buildSectionContent");
function nb(e, t) {
  var l;
  const n = he(t);
  if (!n) return;
  const i = Cx(e);
  if (!i) return;
  const r = Du(e, n, Sx, "Animations", Tx);
  if (!r || r.querySelector(".eidolon-tile-interactions")) return;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = wx(i);
  r.appendChild(a), (l = e.setPosition) == null || l.call(e, { height: "auto" }), fx({ doc: i, section: a, parentForm: o });
}
s(nb, "renderAnimationSection");
P("idle-animations.loop-runner");
const Wa = /* @__PURE__ */ new Map();
function ib(e) {
  const t = Wa.get(e);
  t && (t.controller.abort(), Wa.delete(e), t.restore());
}
s(ib, "stopLoopByKey");
function rb(e) {
  const t = `${e}::`;
  for (const n of [...Wa.keys()])
    n.startsWith(t) && ib(n);
}
s(rb, "stopLoopsForTile");
function ob() {
  for (const e of [...Wa.keys()])
    ib(e);
}
s(ob, "stopAllLoops");
const rd = "eidolon-utilities", ab = P("tile-interactions"), Lx = ge("tile-interactions", { logger: ab }), sb = ["tile-animations", "tile-interactions", "idle-animation"];
function Ix() {
  ob(), tl();
}
s(Ix, "onCanvasTearDown");
function kx() {
  ob(), tl();
}
s(kx, "onCanvasReady$2");
function Ax(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[rd];
  !n || !sb.some((o) => o in n || `-=${o}` in n) || (rb(e.id), jy(e));
}
s(Ax, "onUpdateTile");
function Ox(e) {
  jy(e);
}
s(Ox, "onCreateTile");
function Mx(e) {
  rb(e.id), ax(e);
}
s(Mx, "onDeleteTile");
function xx(e, t) {
  nb(e, t);
}
s(xx, "onRenderTileConfig");
function _x(e, t) {
  var r;
  const n = (r = t == null ? void 0 : t.flags) == null ? void 0 : r[rd];
  !n || !sb.some((o) => o in n || `-=${o}` in n) || Vy(e);
}
s(_x, "onUpdateDrawing");
function Nx(e) {
  Vy(e);
}
s(Nx, "onCreateDrawing");
function Dx(e) {
  sx(e);
}
s(Dx, "onDeleteDrawing");
function Px(e, t) {
  nb(e, t);
}
s(Px, "onRenderDrawingConfig");
function Fx() {
  return Lx.run(() => {
    Hooks.on("canvasTearDown", Ix), Hooks.on("canvasReady", kx), Hooks.on("createTile", Ox), Hooks.on("updateTile", Ax), Hooks.on("deleteTile", Mx), Hooks.on("renderTileConfig", xx), Hooks.on("createDrawing", Nx), Hooks.on("updateDrawing", _x), Hooks.on("deleteDrawing", Dx), Hooks.on("renderDrawingConfig", Px), Hooks.once("ready", () => {
      const e = game.modules.get(rd);
      e && (e.api || (e.api = {}), e.api.tileInteractions = {
        rebuild: tl,
        refresh: ox
      }, ab.info("Tile Interactions API registered."));
    });
  });
}
s(Fx, "registerTileInteractionHooks");
Fx();
const Ga = /* @__PURE__ */ new Map(), $x = P("door-links.behavior-registry");
function od(e, t) {
  Ga.has(e) && $x.warn("Door-link behavior already registered; overwriting.", { name: e }), Ga.set(e, t);
}
s(od, "registerBehavior");
function lb(e) {
  return Ga.get(e);
}
s(lb, "getBehavior");
function za() {
  return Ga;
}
s(za, "getAllBehaviors");
const Rx = {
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
}, Hx = {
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
}, Rr = "eidolon-utilities", tu = "door-links", cb = "door-link-default";
function It(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Rr]) == null ? void 0 : n[tu]) ?? {};
}
s(It, "getDoorLinks");
function Hr(e, t) {
  const n = { [`flags.${Rr}.${tu}`]: t }, i = It(e);
  for (const r of Object.keys(i))
    r in t || (n[`flags.${Rr}.${tu}.-=${r}`] = null);
  return e.update(n, { render: !1 });
}
s(Hr, "setDoorLinks");
function Bx(e, t) {
  const n = It(e);
  let i = !1;
  const r = {};
  for (const [o, a] of Object.entries(n)) {
    const l = a.filter((c) => c !== t);
    l.length !== a.length && (i = !0), l.length > 0 && (r[o] = l);
  }
  return i ? Hr(e, r) : null;
}
s(Bx, "removeWallFromAllLinks");
function ad(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[Rr]) == null ? void 0 : n[cb]) ?? null;
}
s(ad, "getDefaultState");
function ub(e) {
  const t = {
    light: e.light ?? 20,
    move: e.move ?? 20,
    sight: e.sight ?? 20,
    sound: e.sound ?? 20
  };
  return e.update({ [`flags.${Rr}.${cb}`]: t }, { render: !1 });
}
s(ub, "captureDefaultState");
function db(e) {
  return ad(e) ? Promise.resolve() : ub(e);
}
s(db, "ensureDefaultState");
const qx = P("door-links.controller");
async function fb(e, t) {
  const n = e.parent;
  if (!n) return;
  const i = It(e), r = Object.keys(i);
  if (r.length === 0) return;
  const o = t === 1, a = [];
  let l = null;
  for (const c of r) {
    const u = lb(c);
    if (!u) {
      qx.warn("Unknown door-link behavior.", { behaviorName: c });
      continue;
    }
    const d = i[c];
    if (d != null && d.length)
      for (const f of d) {
        const h = n.walls.get(f);
        if (!h) continue;
        const m = ad(h);
        if (m)
          if (o) {
            const g = u.apply(h, m);
            a.push({ _id: f, ...g });
          } else {
            l || (l = Ux(n, e.id));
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
s(fb, "onDoorStateChange");
function Ux(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.walls) {
    if (i.id === t || i.door === 0 || i.ds !== 1) continue;
    const r = It(i);
    for (const o of Object.values(r))
      for (const a of o)
        n.has(a) || n.set(a, []), n.get(a).push(i);
  }
  return n;
}
s(Ux, "buildReverseIndex");
const Br = /* @__PURE__ */ new WeakMap(), Ya = /* @__PURE__ */ new Set();
function sd(e, t = {}) {
  var b;
  if (!(e != null && e.document)) return !1;
  nu(e);
  const n = t.color ?? 16739115, i = t.alpha ?? 0.85, r = t.width ?? 3, o = t.pulse ?? !0, [a, l, c, u] = e.document.c, d = a - e.x, f = l - e.y, h = c - e.x, m = u - e.y, g = new PIXI.Graphics(), y = [
    { w: r + 24, a: i * 0.08 },
    { w: r + 18, a: i * 0.14 },
    { w: r + 12, a: i * 0.25 },
    { w: r + 6, a: i * 0.4 }
  ];
  for (const S of y)
    g.lineStyle(S.w, n, S.a), g.moveTo(d, f), g.lineTo(h, m);
  g.lineStyle(r, n, i), g.moveTo(d, f), g.lineTo(h, m), g.name = "eidolonDoorLinkHighlight", e.addChild(g);
  const E = { gfx: g, pulseData: null };
  if (o && ((b = canvas.app) != null && b.ticker)) {
    const S = {
      elapsed: 0,
      fn: /* @__PURE__ */ s((v) => {
        S.elapsed += v;
        const T = (Math.sin(S.elapsed * 0.05) + 1) / 2;
        g.alpha = i * (0.4 + 0.6 * T);
      }, "fn")
    };
    canvas.app.ticker.add(S.fn), E.pulseData = S, Ya.add(S);
  }
  return Br.set(e, E), !0;
}
s(sd, "highlightWall");
function nu(e) {
  var n, i;
  if (!e) return;
  const t = Br.get(e);
  t && (t.pulseData && ((i = (n = canvas.app) == null ? void 0 : n.ticker) == null || i.remove(t.pulseData.fn), Ya.delete(t.pulseData)), t.gfx && (t.gfx.parent && t.gfx.parent.removeChild(t.gfx), t.gfx.destroy({ children: !0 })), Br.delete(e));
}
s(nu, "removeWallHighlight");
function mb() {
  var t, n, i;
  for (const r of Ya)
    (n = (t = canvas.app) == null ? void 0 : t.ticker) == null || n.remove(r.fn);
  Ya.clear();
  const e = (i = canvas.walls) == null ? void 0 : i.placeables;
  if (e)
    for (const r of e) {
      const o = Br.get(r);
      o && (o.gfx && (o.gfx.parent && o.gfx.parent.removeChild(o.gfx), o.gfx.destroy({ children: !0 })), Br.delete(r));
    }
}
s(mb, "clearWallHighlights");
let Dn = null;
function jx(e) {
  var y, E, b, S, v;
  Dn && Dn.cancel();
  const { onPick: t, onUnpick: n, onCancel: i, excludeIds: r, getExcludeIds: o, sourceDoorId: a } = e;
  let l = null;
  (y = canvas.walls) == null || y.activate();
  for (const T of ((E = canvas.walls) == null ? void 0 : E.controlled) ?? [])
    (b = T.release) == null || b.call(T);
  const c = /* @__PURE__ */ s((T, k) => {
    var A, x, D;
    if (!k) return;
    const C = T.document ?? T;
    if (a && C.id === a) {
      (A = ui.notifications) == null || A.warn("Cannot link a door to itself.");
      return;
    }
    if ((o ? o() : r ?? /* @__PURE__ */ new Set()).has(C.id)) {
      (x = T.release) == null || x.call(T), n == null || n(C);
      return;
    }
    (D = T.release) == null || D.call(T), t(C);
  }, "onControl"), u = /* @__PURE__ */ s((T, k) => {
    k ? (l = T, sd(T, { color: 65416, alpha: 0.7, width: 4, pulse: !1 })) : l === T && (nu(T), l = null);
  }, "onHover"), d = /* @__PURE__ */ s((T) => {
    T.key === "Escape" && (T.preventDefault(), T.stopPropagation(), g());
  }, "onKeydown"), f = /* @__PURE__ */ s((T) => {
    T.preventDefault(), g();
  }, "onContextMenu"), h = Hooks.on("controlWall", c), m = Hooks.on("hoverWall", u);
  document.addEventListener("keydown", d, { capture: !0 }), (S = canvas.stage) == null || S.addEventListener("rightclick", f), (v = ui.notifications) == null || v.info("Pick mode active — click a wall segment on the canvas, or press ESC to cancel.", { permanent: !1 });
  function g() {
    var T;
    Dn && (Dn = null, Hooks.off("controlWall", h), Hooks.off("hoverWall", m), document.removeEventListener("keydown", d, { capture: !0 }), (T = canvas.stage) == null || T.removeEventListener("rightclick", f), l && (nu(l), l = null), i == null || i());
  }
  return s(g, "cancel"), Dn = { cancel: g }, { cancel: g };
}
s(jx, "enterWallPickMode");
function Vx() {
  Dn && Dn.cancel();
}
s(Vx, "cancelWallPickMode");
function Wx(e) {
  const [t, n, i, r] = e.c ?? [0, 0, 0, 0];
  return `(${t},${n}) → (${i},${r})`;
}
s(Wx, "formatWallCoords");
function Gx(e) {
  return e.length > 8 ? e.slice(0, 8) + "…" : e;
}
s(Gx, "shortWallId");
function hb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const i of n) t.add(i);
  return t;
}
s(hb, "collectLinkedWallIds");
function zx(e) {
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
s(zx, "classifyWall");
function Yx(e, t) {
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
s(Yx, "pruneDoorLinks");
async function Kx({
  controlled: e = [],
  sourceDoorId: t,
  currentLinks: n = {},
  ensureDefaultState: i = /* @__PURE__ */ s(async () => {
  }, "ensureDefaultState")
} = {}) {
  const r = hb(n), o = [];
  for (const a of e) {
    const l = a == null ? void 0 : a.document;
    !l || l.id === t || r.has(l.id) || (await i(l), r.add(l.id), o.push(l));
  }
  return {
    addedDocs: o,
    addedCount: o.length
  };
}
s(Kx, "addSelectedWallsToBehavior");
async function Jx({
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
s(Jx, "recaptureLinkedWallDefaults");
function Xx({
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
s(Xx, "selectLinkedWallPlaceables");
function Qx({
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
s(Qx, "highlightLinkedWalls");
function ld(e, t, n, i) {
  const r = document.createElement("div");
  r.classList.add("dl-wall-entry"), r.dataset.wallId = e.id, r.style.cursor = "pointer", r.title = "Click to select on canvas", r.addEventListener("click", () => {
    var g, y;
    const m = e.object;
    m && ((g = canvas.walls) == null || g.activate(), m.controlled ? m.release() : m.control({ releaseOthers: !((y = globalThis.keyboard) != null && y.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT)) }));
  });
  const { label: o, cssClass: a } = zx(e);
  r.classList.add(a), r.title = o;
  const l = document.createElement("div");
  l.classList.add("dl-wall-entry__info");
  const c = document.createElement("span");
  c.classList.add("dl-wall-entry__coords"), c.textContent = `#${Gx(e.id)}  ${Wx(e)}`, l.appendChild(c);
  const u = ad(e);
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
    g && sd(g, { color: ((y = za().get(t)) == null ? void 0 : y.highlightColor) ?? 16739115 });
  });
  const h = document.createElement("button");
  return h.type = "button", h.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove"), h.innerHTML = '<i class="fa-solid fa-xmark"></i>', h.title = "Remove link", h.addEventListener("click", (m) => {
    m.stopPropagation(), r.remove(), i(e.id, t);
  }), d.append(f, h), r.append(l, d), r;
}
s(ld, "buildWallEntry");
function Ka(e) {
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
s(Ka, "readLinksFromDOM");
const ft = "eidolon-door-links";
function Zx(e, t, n, i, r, o) {
  const a = document.createElement("div");
  a.classList.add("dl-behavior-section"), a.dataset.behavior = e;
  const { count: l, wallList: c } = e_(a, t, n);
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
    h && c.appendChild(ld(h, e, i, d));
  }
  return t_(a, c, {
    behaviorName: e,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), n_(a, c, {
    behaviorDef: t,
    doorDoc: i,
    onLinksChanged: o,
    updateCount: u,
    handleRemove: d
  }), i_(a, c, r), a;
}
s(Zx, "buildBehaviorSection");
function e_(e, t, n) {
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
    xl("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
    xl("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
    xl("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
  ), i.append(r, o, a, l), e.appendChild(i);
  const c = document.createElement("p");
  c.classList.add("dl-behavior-section__desc"), c.textContent = t.description, e.appendChild(c);
  const u = document.createElement("div");
  return u.classList.add("dl-behavior-section__walls"), e.appendChild(u), { count: a, wallList: u };
}
s(e_, "appendBehaviorSectionChrome");
function xl(e, t, n) {
  const i = document.createElement("button");
  return i.type = "button", i.classList.add("dl-header-btn", e), i.innerHTML = `<i class="${t}"></i>`, i.title = n, i;
}
s(xl, "createHeaderButton");
function t_(e, t, {
  behaviorName: n,
  doorDoc: i,
  onLinksChanged: r,
  updateCount: o,
  handleRemove: a
}) {
  var l;
  (l = e.querySelector(".dl-pick-wall")) == null || l.addEventListener("click", (c) => {
    c.stopPropagation(), jx({
      sourceDoorId: i.id,
      getExcludeIds: /* @__PURE__ */ s(() => hb(Ka(e.closest(`.${ft}`))), "getExcludeIds"),
      onPick: /* @__PURE__ */ s(async (u) => {
        await db(u), t.appendChild(ld(u, n, i, a)), o(), r();
      }, "onPick"),
      onUnpick: /* @__PURE__ */ s((u) => {
        const d = e.closest(`.${ft}`), f = d == null ? void 0 : d.querySelector(`.dl-wall-entry[data-wall-id="${u.id}"]`);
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
s(t_, "bindPickButton");
function n_(e, t, {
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
    const d = await Kx({
      controlled: u,
      sourceDoorId: i.id,
      currentLinks: Ka(e.closest(`.${ft}`)),
      ensureDefaultState: db
    });
    for (const y of d.addedDocs)
      t.appendChild(ld(y, e.dataset.behavior, i, a));
    d.addedCount > 0 ? (o(), r(), (m = ui.notifications) == null || m.info(`Added ${d.addedCount} wall(s) to ${n.label}.`)) : (g = ui.notifications) == null || g.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
  });
}
s(n_, "bindAddSelectedButton");
function i_(e, t, n) {
  var i;
  (i = e.querySelector(".dl-select-all")) == null || i.addEventListener("click", (r) => {
    r.stopPropagation();
    const o = [...t.querySelectorAll(".dl-wall-entry")].map((a) => a.dataset.wallId);
    Xx({
      wallIds: o,
      getWall: /* @__PURE__ */ s((a) => n.walls.get(a), "getWall"),
      canvasWalls: canvas.walls,
      notifications: ui.notifications
    });
  });
}
s(i_, "bindSelectAllButton");
function rr(e, t, n) {
  var h;
  const i = document.createElement("div");
  i.classList.add(ft);
  const r = It(e), { links: o, pruned: a } = Yx(r, (m) => t.walls.has(m));
  a && Hr(e, o);
  const l = za(), c = /* @__PURE__ */ s(() => {
    const m = Ka(i);
    Hr(e, m);
  }, "onLinksChanged");
  for (const [m, g] of l) {
    const y = o[m] ?? [];
    i.appendChild(Zx(m, g, y, e, t, c));
  }
  const u = document.createElement("button");
  u.type = "button", u.classList.add("dl-btn", "dl-btn--recapture"), u.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults', u.title = "Snapshot current wall properties as the closed-door default for all linked walls", u.addEventListener("click", async (m) => {
    var E;
    m.stopPropagation();
    const g = Ka(i), y = await Jx({
      links: g,
      getWall: /* @__PURE__ */ s((b) => t.walls.get(b), "getWall"),
      captureDefaultState: ub
    });
    (E = ui.notifications) == null || E.info(`Re-captured defaults for ${y.count} linked wall(s).`), n();
  }), i.appendChild(u), Qx({
    links: o,
    getWall: /* @__PURE__ */ s((m) => t.walls.get(m), "getWall"),
    behaviors: za(),
    highlightWall: sd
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
s(rr, "buildDoorLinksContent");
const Wo = "eidolon-door-links", r_ = "Links", o_ = "fa-solid fa-link";
function a_(e) {
  return e.querySelector(".standard-form [data-application-part='body']") ?? e.querySelector(".standard-form.scrollable") ?? null;
}
s(a_, "findV2Body");
function s_(e, t, n, i) {
  const r = a_(t);
  if (!r) return !1;
  if (r.querySelector(`.${ft}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var c;
    (c = o.querySelector(`.${ft}`)) == null || c.remove(), o.appendChild(rr(n, i, l));
  }, "refresh");
  return o.appendChild(rr(n, i, l)), r.appendChild(o), !0;
}
s(s_, "injectAsFieldset");
function l_(e, t, n, i) {
  var l;
  const r = Du(e, t, Wo, r_, o_);
  if (!r) return !1;
  if (e._eidolonActiveTab === Wo && wu(e, Wo), r.querySelector(`.${ft}`)) return !0;
  const o = r.closest("form");
  o && (o.noValidate = !0);
  const a = /* @__PURE__ */ s(() => {
    var c;
    e._eidolonActiveTab = Wo, (c = r.querySelector(`.${ft}`)) == null || c.remove(), r.appendChild(rr(n, i, a));
  }, "refresh");
  return r.appendChild(rr(n, i, a)), (l = e.setPosition) == null || l.call(e, { height: "auto" }), !0;
}
s(l_, "injectAsTab");
function c_(e, t, n, i) {
  var u;
  const r = t.querySelector("form");
  if (!r) return !1;
  if (r.querySelector(`.${ft}`)) return !0;
  const o = document.createElement("fieldset");
  o.classList.add("dl-fieldset");
  const a = document.createElement("legend");
  a.textContent = "Door Links", o.appendChild(a);
  const l = /* @__PURE__ */ s(() => {
    var d;
    (d = o.querySelector(`.${ft}`)) == null || d.remove(), o.appendChild(rr(n, i, l));
  }, "refresh");
  o.appendChild(rr(n, i, l));
  const c = r.querySelector(":scope > footer") ?? r.querySelector(".form-footer");
  return r.insertBefore(o, c ?? null), r.noValidate = !0, (u = e.setPosition) == null || u.call(e, { height: "auto" }), !0;
}
s(c_, "injectAsFormSection");
function _l(e, t) {
  var c;
  const n = he(t);
  if (!n) return;
  const i = e.document ?? ((c = e.object) == null ? void 0 : c.document) ?? e.object;
  if (!i || i.door === 0) return;
  const r = i.parent;
  if (!r || !(s_(e, n, i, r) || l_(e, n, i, r) || c_(e, n, i, r))) return;
  const a = `close${e.constructor.name}`, l = Hooks.on(a, (u) => {
    if (u === e) {
      mb(), Vx();
      const d = n.querySelector(`.${ft}`);
      (d == null ? void 0 : d._dlSelectionHookId) != null && Hooks.off("controlWall", d._dlSelectionHookId), Hooks.off(a, l);
    }
  });
}
s(_l, "renderDoorLinksTab");
const u_ = "eidolon-utilities", gb = P("door-links"), d_ = ge("door-links", { logger: gb });
function f_(e, t) {
  t.ds !== void 0 && e.door !== 0 && fb(e, t.ds);
}
s(f_, "onUpdateWall");
function m_(e) {
  const t = e.parent;
  if (!t) return;
  const n = e.id;
  for (const i of t.walls)
    i.door !== 0 && Bx(i, n);
}
s(m_, "onDeleteWall");
function h_(e, t) {
  var o;
  const n = t instanceof HTMLElement ? t : t == null ? void 0 : t[0];
  if (!n) return;
  if (!((o = game.modules.get("monks-active-tiles")) != null && o.active)) {
    _l(e, t);
    return;
  }
  if (n.querySelector("nav.sheet-tabs, nav.tabs")) {
    _l(e, t);
    return;
  }
  const i = new MutationObserver(() => {
    n.querySelector("nav.sheet-tabs, nav.tabs") && (i.disconnect(), _l(e, t));
  });
  i.observe(n, { childList: !0, subtree: !0 });
  const r = `close${e.constructor.name}`;
  Hooks.once(r, (a) => {
    a === e && i.disconnect();
  });
}
s(h_, "onRenderWallConfig$1");
async function g_(e) {
  const t = e.walls.filter((u) => {
    if (u.door === 0) return !1;
    const d = It(u);
    return Object.values(d).some((f) => f.length > 0);
  });
  if (t.length === 0) return;
  const n = new Set(e.walls.map((u) => u.id)), i = /* @__PURE__ */ new Set();
  for (const u of t)
    for (const d of Object.values(It(u)))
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
    const d = It(u), f = {};
    let h = !1;
    for (const [m, g] of Object.entries(d))
      f[m] = g.map((y) => {
        const E = c.get(y);
        return E ? (h = !0, E) : y;
      });
    h && await Hr(u, f);
  }
}
s(g_, "onCreateScene");
function p_() {
  mb();
}
s(p_, "onCanvasReady$1");
function y_() {
  return d_.run(() => {
    Hooks.on("updateWall", f_), Hooks.on("deleteWall", m_), Hooks.on("renderWallConfig", h_), Hooks.on("createScene", g_), Hooks.on("canvasReady", p_), Hooks.once("ready", () => {
      const e = game.modules.get(u_);
      e.api || (e.api = {}), e.api.doorLinks = {
        registerBehavior: od,
        getBehavior: lb,
        getAllBehaviors: za,
        getDoorLinks: It,
        setDoorLinks: Hr,
        triggerDoor: fb
      }, gb.info("API registered.");
    });
  });
}
s(y_, "registerDoorLinksHooks");
const qr = "eidolon-utilities", Ja = "tokenOccluder", Cm = {
  enabled: !1,
  gateByLinkedDoors: !0
};
function cd(e, t = e == null ? void 0 : e.parent) {
  const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e._id);
  if (!n) return [];
  const i = [];
  for (const r of yb(t)) {
    const o = (r == null ? void 0 : r.id) ?? (r == null ? void 0 : r._id);
    if (!o || o === n || r.door === 0) continue;
    const a = It(r);
    Object.values(a).some((l) => Array.isArray(l) && l.includes(n)) && i.push(o);
  }
  return i;
}
s(cd, "getLinkedDoorIds");
function pb(e, t = e == null ? void 0 : e.parent) {
  var r, o, a;
  const n = cd(e, t), i = ((r = e == null ? void 0 : e.getFlag) == null ? void 0 : r.call(e, qr, Ja)) ?? ((a = (o = e == null ? void 0 : e.flags) == null ? void 0 : o[qr]) == null ? void 0 : a[Ja]) ?? {};
  return {
    enabled: i.enabled ?? Cm.enabled,
    gateByLinkedDoors: i.gateByLinkedDoors ?? (n.length > 0 ? !0 : Cm.gateByLinkedDoors)
  };
}
s(pb, "getTokenOccluderConfig");
function b_(e, t = e == null ? void 0 : e.parent) {
  const n = pb(e, t);
  if (!n.enabled) return !1;
  const i = cd(e, t);
  if (!n.gateByLinkedDoors || i.length === 0) return !0;
  if (!(t != null && t.walls)) return !1;
  for (const r of i) {
    const o = E_(t, r);
    if (o && o.door !== 0 && o.ds !== 1)
      return !0;
  }
  return !1;
}
s(b_, "isTokenOccluderActive");
function v_(e) {
  var n, i;
  if (!e || typeof e != "object") return !1;
  if (e.c !== void 0 || e.dir !== void 0 || e.ds !== void 0) return !0;
  const t = (i = (n = globalThis.foundry) == null ? void 0 : n.utils) == null ? void 0 : i.hasProperty;
  return !!(t != null && t(e, `flags.${qr}.${Ja}`) || t != null && t(e, `flags.${qr}.door-links`));
}
s(v_, "touchesTokenOccluderState");
function yb(e) {
  const t = e == null ? void 0 : e.walls;
  return t ? typeof t.values == "function" ? Array.from(t.values()) : typeof t[Symbol.iterator] == "function" ? Array.from(t) : [] : [];
}
s(yb, "getSceneWalls");
function E_(e, t) {
  const n = e == null ? void 0 : e.walls;
  return n ? typeof n.get == "function" ? n.get(t) ?? null : yb(e).find((i) => ((i == null ? void 0 : i.id) ?? (i == null ? void 0 : i._id)) === t) ?? null : null;
}
s(E_, "getSceneWall");
function ud(e) {
  return e != null && e.center ? e.center : {
    x: e.x + e.w / 2,
    y: e.y + e.h / 2
  };
}
s(ud, "getTokenCenter");
function S_(e) {
  const t = ud(e), n = Number((e == null ? void 0 : e.w) ?? 0), i = Number((e == null ? void 0 : e.h) ?? 0);
  if (!(n > 0) || !(i > 0)) return [t];
  const r = Math.max(Math.min(n * 0.25, n / 2), 1), o = Math.max(Math.min(i * 0.25, i / 2), 1), a = e.x + r, l = e.x + n - r, c = e.y + o, u = e.y + i - o;
  return C_([
    t,
    { x: a, y: c },
    { x: l, y: c },
    { x: a, y: u },
    { x: l, y: u }
  ]);
}
s(S_, "getTokenTestPoints");
function bb(e, t, n) {
  var u, d, f, h;
  const i = ((u = e == null ? void 0 : e.document) == null ? void 0 : u.c) ?? (e == null ? void 0 : e.coords) ?? (e == null ? void 0 : e.c), r = ((d = e == null ? void 0 : e.document) == null ? void 0 : d.id) ?? (e == null ? void 0 : e.id) ?? null, o = (e == null ? void 0 : e.edge) ?? ((h = (f = e == null ? void 0 : e.document) == null ? void 0 : f.object) == null ? void 0 : h.edge) ?? null;
  if (!Array.isArray(i) || i.length !== 4)
    return { wallId: r, blocks: !1, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
  const a = T_(o, t, n, i);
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
s(bb, "inspectWallIntersection");
function T_(e, t, n, i) {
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
s(T_, "getWallIntersection");
function C_(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const i of e) {
    const r = `${Math.round(i.x * 1e3)}:${Math.round(i.y * 1e3)}`;
    t.has(r) || (t.add(r), n.push(i));
  }
  return n;
}
s(C_, "dedupePoints");
function w_({
  token: e,
  canvasReady: t,
  visionSources: n,
  occluderWalls: i,
  getCenter: r = ud,
  getTestPoints: o = S_,
  inspectIntersection: a = bb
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
    const m = L_({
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
s(w_, "evaluateTokenOcclusionState");
function L_({ source: e, targetPoints: t, occluderWalls: n, inspectIntersection: i }) {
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
    const d = I_({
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
s(L_, "evaluateViewerOcclusion");
function I_({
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
s(I_, "evaluateSampleOcclusion");
function k_({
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
s(k_, "applyOccludedTokenVisibility");
const A_ = "eidolon-utilities", Nl = Symbol("eidolonTokenOccluderRefreshVisibilityPatch"), dd = P("token-occluders");
let Ci = null, Fi = !1, fd = 0;
function O_() {
  Ci = null;
}
s(O_, "invalidateTokenOccluderCache");
function md() {
  O_();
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
s(md, "refreshTokenOccluders");
function M_(e) {
  return Fi = !!e, dd.info(`Token occluder debug ${Fi ? "enabled" : "disabled"}.`), Fi;
}
s(M_, "setTokenOccluderDebug");
function x_() {
  return {
    debugEnabled: Fi,
    visibilityCheckCount: fd,
    activeWallIds: pd().map((e) => e.document.id),
    visionSourceIds: gd().map((e) => {
      var t;
      return (t = e.object) == null ? void 0 : t.id;
    }).filter(Boolean)
  };
}
s(x_, "getTokenOccluderDebugState");
function iu() {
  var i;
  const e = __();
  if (!e) return !1;
  if (e[Nl]) return !0;
  const t = /* @__PURE__ */ s(function(o, ...a) {
    o(...a), wm(this);
  }, "tokenOccluderRefreshVisibility");
  if ((i = game.modules.get("lib-wrapper")) != null && i.active && globalThis.libWrapper)
    return libWrapper.register(A_, "Token.prototype._refreshVisibility", t, "WRAPPER"), e[Nl] = { mode: "libWrapper" }, !0;
  const n = e._refreshVisibility;
  return e._refreshVisibility = /* @__PURE__ */ s(function(...o) {
    n.apply(this, o), wm(this);
  }, "patchedTokenOccluderRefreshVisibility"), e[Nl] = { mode: "direct", original: n }, !0;
}
s(iu, "patchTokenVisibilityGetter");
function vb(e) {
  return (e == null ? void 0 : e.isVisible) ?? null;
}
s(vb, "getOriginalTokenVisibility");
function __() {
  var t, n;
  let e = (n = (t = CONFIG == null ? void 0 : CONFIG.Token) == null ? void 0 : t.objectClass) == null ? void 0 : n.prototype;
  for (; e; ) {
    if (typeof e._refreshVisibility == "function") return e;
    e = Object.getPrototypeOf(e);
  }
  return null;
}
s(__, "findRefreshVisibilityOwner");
function wm(e) {
  fd += 1;
  const t = (e == null ? void 0 : e.visible) ?? !1;
  if (!t) {
    Fi && Lm(e, !1, {
      occluded: !1,
      reason: "core-hidden",
      visionSourceCount: 0,
      wallCount: 0,
      viewers: []
    });
    return;
  }
  const n = hd(e);
  Fi && Lm(e, t, n), n.occluded && k_({ token: e, occlusion: n });
}
s(wm, "applyTokenOccluderVisibility");
function hd(e) {
  return w_({
    token: e,
    canvasReady: !!(canvas != null && canvas.ready),
    visionSources: gd(),
    occluderWalls: pd()
  });
}
s(hd, "evaluateTokenOcclusion");
function gd() {
  var t;
  const e = (t = canvas == null ? void 0 : canvas.effects) == null ? void 0 : t.visionSources;
  return e != null && e.size ? Array.from(e.values()).filter((n) => (n == null ? void 0 : n.active) && (n == null ? void 0 : n.object)) : [];
}
s(gd, "getVisionSources");
function pd() {
  var n, i;
  const e = ((n = canvas == null ? void 0 : canvas.scene) == null ? void 0 : n.id) ?? null;
  if ((Ci == null ? void 0 : Ci.sceneId) === e) return Ci.walls;
  const t = (((i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) ?? []).filter((r) => b_(r.document));
  return Ci = { sceneId: e, walls: t }, t;
}
s(pd, "getActiveOccluderWalls");
function Lm(e, t, n) {
  var r;
  const i = ((r = e == null ? void 0 : e.document) == null ? void 0 : r.id) ?? (e == null ? void 0 : e.id) ?? "unknown-token";
  dd.debug(`Token occluder visibility ${e.name ?? i}.`, {
    check: fd,
    tokenId: i,
    coreVisible: t,
    finalVisible: !n.occluded,
    occlusion: n
  });
}
s(Lm, "logVisibilityCheck");
function N_({ log: e = !0 } = {}) {
  var r, o;
  const t = ((r = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : r.controlled) ?? [], n = ((o = canvas == null ? void 0 : canvas.walls) == null ? void 0 : o.controlled) ?? [], i = {
    selectedTokenIds: t.map((a) => a.document.id),
    selectedWallIds: n.map((a) => a.document.id),
    activeOccluderWallIds: pd().map((a) => a.document.id),
    visionSourceIds: gd().map((a) => {
      var l;
      return (l = a.object) == null ? void 0 : l.id;
    }).filter(Boolean),
    tokens: t.map((a) => ({
      tokenId: a.document.id,
      name: a.name,
      center: ud(a),
      coreVisible: vb(a),
      isVisible: a.isVisible,
      occlusion: hd(a)
    }))
  };
  return e && dd.info("Token occluder debug report.", i), i;
}
s(N_, "debugSelectedTokenOccluders");
const Im = "eidolon-token-occluder";
function D_(e, t) {
  var f, h;
  const n = he(t);
  if (!n || n.querySelector(`.${Im}`)) return;
  const i = e.document ?? ((f = e.object) == null ? void 0 : f.document) ?? e.object;
  if (!i) return;
  const r = pb(i), o = cd(i), a = `flags.${qr}.${Ja}`, l = document.createElement("fieldset");
  l.className = Im, l.innerHTML = `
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
  const c = P_(n);
  if (!c) return;
  c.appendChild(l);
  const u = l.querySelector(`input[name="${a}.enabled"]`), d = l.querySelector(".eidolon-token-occluder-gating");
  u == null || u.addEventListener("change", () => {
    d && (d.style.opacity = u.checked ? "" : "0.5");
  }), (h = e.setPosition) == null || h.call(e, { height: "auto" });
}
s(D_, "renderTokenOccluderWallConfig");
function P_(e) {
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
s(P_, "findMountPoint");
const F_ = "eidolon-utilities", $_ = P("token-occluders"), R_ = ge("token-occluders", { logger: $_ });
function H_() {
  iu(), md();
}
s(H_, "onCanvasReady");
function Dl(e, t = null) {
  var n, i;
  canvas != null && canvas.ready && ((n = e == null ? void 0 : e.parent) == null ? void 0 : n.id) === ((i = canvas.scene) == null ? void 0 : i.id) && (t && !v_(t) || md());
}
s(Dl, "onWallMutation");
function B_(e, t) {
  D_(e, t);
}
s(B_, "onRenderWallConfig");
function km() {
  const e = game.modules.get(F_);
  e && (e.api || (e.api = {}), e.api.tokenOccluders = {
    refresh: md,
    setDebug: M_,
    getDebugState: x_,
    debugSelection: N_,
    evaluateToken: /* @__PURE__ */ s((t) => hd(Am(t)), "evaluateToken"),
    inspectWallIntersection: /* @__PURE__ */ s((t, n, i) => bb(q_(t), n, i), "inspectWallIntersection"),
    getOriginalVisibility: /* @__PURE__ */ s((t) => vb(Am(t)), "getOriginalVisibility")
  });
}
s(km, "registerApi");
function Eb() {
  return R_.run(() => {
    Hooks.on("canvasReady", H_), Hooks.on("renderWallConfig", B_), Hooks.on("createWall", (e) => Dl(e)), Hooks.on("deleteWall", (e) => Dl(e)), Hooks.on("updateWall", Dl), Hooks.once("ready", () => {
      iu(), km();
    }), game.ready && (iu(), km());
  });
}
s(Eb, "registerTokenOccluderHooks");
function Am(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s(Am, "resolveToken");
function q_(e) {
  var t, n, i, r;
  return e ? e.document ? e : ((n = (t = canvas == null ? void 0 : canvas.walls) == null ? void 0 : t.get) == null ? void 0 : n.call(t, e)) ?? ((r = (i = canvas == null ? void 0 : canvas.walls) == null ? void 0 : i.placeables) == null ? void 0 : r.find((o) => {
    var a;
    return ((a = o.document) == null ? void 0 : a.id) === e;
  })) ?? null : null;
}
s(q_, "resolveWall");
Eb();
od("reflect", Rx);
od("passthru", Hx);
y_();
Eb();
const il = "eidolon-utilities", Sb = "sceneLinks";
function _t(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[il]) == null ? void 0 : n[Sb]) ?? [];
}
s(_t, "getSceneLinks");
function rl(e, t, n = {}) {
  return e.update({ [`flags.${il}.${Sb}`]: t }, n);
}
s(rl, "setSceneLinks");
function Xa(e, { label: t, target: n }, i = {}) {
  const r = _t(e);
  return r.some((o) => o.target === n) ? Promise.resolve() : rl(e, [...r, { label: t, target: n }], i);
}
s(Xa, "addSceneLink");
function Ur(e, t, n = {}) {
  const i = _t(e), r = i.filter((o) => o.target !== t);
  return r.length === i.length ? Promise.resolve() : rl(e, r, n);
}
s(Ur, "removeSceneLink");
function U_(e, t) {
  const n = t.toLowerCase();
  return _t(e).find((i) => i.label.toLowerCase() === n) ?? null;
}
s(U_, "findLinkByLabel");
function j_(e, t, n, i = {}) {
  const o = _t(e).map((a) => a.target === t ? { ...a, label: n } : a);
  return rl(e, o, i);
}
s(j_, "updateLinkLabel");
const Tb = "syncLinkedCriteria";
function yd(e) {
  var t, n;
  return ((n = (t = e == null ? void 0 : e.flags) == null ? void 0 : t[il]) == null ? void 0 : n[Tb]) === !0;
}
s(yd, "getSyncLinkedCriteria");
function Cb(e, t, n = {}) {
  return e.update({ [`flags.${il}.${Tb}`]: !!t }, n);
}
s(Cb, "setSyncLinkedCriteria");
function or(e) {
  if (!e || typeof e != "string") return null;
  const t = e.startsWith("Scene.") ? e.slice(6) : e;
  return game.scenes.get(t) ?? null;
}
s(or, "resolveScene");
async function wb(e) {
  const t = or(e);
  if (!t) {
    ui.notifications.warn(`Scene not found: ${e}`);
    return;
  }
  return t.view();
}
s(wb, "navigateToLink");
let hi = !1;
function V_() {
  return hi;
}
s(V_, "isSyncing");
async function W_(e, t, n, i) {
  hi = !0;
  try {
    await Xa(e, { label: n, target: t.id }), await Xa(t, { label: i, target: e.id });
  } finally {
    hi = !1;
  }
}
s(W_, "addBidirectionalLink");
async function G_(e, t) {
  hi = !0;
  try {
    await Ur(e, t.id), await Ur(t, e.id);
  } finally {
    hi = !1;
  }
}
s(G_, "removeBidirectionalLink");
async function z_(e) {
  hi = !0;
  try {
    for (const t of game.scenes)
      _t(t).some((i) => i.target === e) && await Ur(t, e);
  } finally {
    hi = !1;
  }
}
s(z_, "cleanupDanglingLinks");
let Pl = !1;
async function Y_(e, t) {
  if (Pl || !yd(e)) return;
  const n = _t(e);
  if (!n.length) return;
  Pl = !0;
  const i = [];
  try {
    for (const r of n) {
      const o = game.scenes.get(r.target);
      if (!o) continue;
      const a = Ae(o);
      if (!a.length) continue;
      const l = {}, c = Mo(o, a);
      for (const [u, d] of Object.entries(t)) {
        const f = a.find((h) => h.key === u);
        f && (f.values.includes(d) ? c[u] !== d && (l[u] = d) : i.push({
          scene: o.name,
          label: r.label,
          key: f.label || u,
          value: d
        }));
      }
      Object.keys(l).length > 0 && await Nu(l, o);
    }
  } finally {
    Pl = !1;
  }
  if (i.length > 0) {
    const r = i.map((a) => `${a.label}: "${a.value}" not available for ${a.key}`), o = [...new Set(r)];
    ui.notifications.warn(`Criteria sync skipped:
${o.join(`
`)}`, { permanent: !1 });
  }
}
s(Y_, "onCriteriaStateApplied");
function K_({
  currentScene: e,
  scenes: t,
  localizeFn: n = w
} = {}) {
  const i = J_(t, e == null ? void 0 : e.id);
  return {
    groups: i,
    hasScenes: i.some((r) => r.scenes.length > 0),
    sceneName: (e == null ? void 0 : e.name) ?? "",
    labels: X_(n)
  };
}
s(K_, "buildAddLinkContext");
function J_(e, t = null) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e ?? []) {
    if (i.id === t) continue;
    const r = Lb(i) || "— No Folder —";
    n.has(r) || n.set(r, []), n.get(r).push({ id: i.id, name: i.name });
  }
  return [...n.keys()].sort((i, r) => i.localeCompare(r)).map((i) => ({
    path: i,
    scenes: n.get(i).sort((r, o) => r.name.localeCompare(o.name))
  }));
}
s(J_, "buildSceneGroups");
function Lb(e) {
  const t = [];
  let n = e == null ? void 0 : e.folder;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(Lb, "getFolderPath");
function X_(e) {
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
s(X_, "buildAddLinkLabels");
async function Q_({
  sourceScene: e,
  targetId: t,
  label: n,
  addReverse: i = !1,
  reverseLabel: r = "",
  resolveTargetScene: o = or,
  addLink: a = Xa,
  addBidirectional: l = W_,
  notifications: c = ((u) => (u = globalThis.ui) == null ? void 0 : u.notifications)()
} = {}) {
  var g, y;
  const d = String(t ?? "").trim(), f = String(n ?? "").trim(), h = String(r ?? "").trim();
  if (!d || !f)
    return (g = c == null ? void 0 : c.warn) == null || g.call(c, "Target and label are required."), { success: !1, reason: "missing-required" };
  const m = o(d);
  return m ? i && h ? (await l(e, m, f, h), { success: !0, mode: "bidirectional", targetScene: m }) : (await a(e, { label: f, target: m.id }), { success: !0, mode: "single", targetScene: m }) : ((y = c == null ? void 0 : c.warn) == null || y.call(c, `Scene not found: ${d}`), { success: !1, reason: "target-not-found" });
}
s(Q_, "submitSceneLink");
function Z_({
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
  }, "positionDropdown"), m = eN(d), g = /* @__PURE__ */ s((v) => {
    const T = (v || "").toLowerCase().trim();
    if (!T) {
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
      let A = !1;
      for (const x of C.options) {
        const F = x.textContent.toLowerCase().includes(T) || I.includes(T);
        x.style.display = F ? "" : "none", F && (A = !0);
      }
      C.groupEl.style.display = A ? "" : "none", C._hasVisible = A;
    }
    const k = [...m].sort((C, I) => {
      if (C._hasVisible !== I._hasVisible) return C._hasVisible ? -1 : 1;
      const A = nc(n, C.folderPath), x = nc(n, I.folderPath);
      return A !== x ? x - A : C.folderPath.localeCompare(I.folderPath);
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
      const v = /* @__PURE__ */ s((T) => {
        o.contains(T.target) || u.contains(T.target) || (b(), document.removeEventListener("pointerdown", v, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", v, !0);
    }, 0);
  }, "openDropdown"), b = /* @__PURE__ */ s(() => {
    u.style.display = "none", a.value = f;
  }, "closeDropdown"), S = /* @__PURE__ */ s((v, T) => {
    i(v), t && (t.value = v), f = T, a.value = T, l && (l.style.display = v ? "" : "none"), u.style.display = "none";
  }, "select");
  a.addEventListener("focus", () => {
    a.select(), E();
  }), a.addEventListener("input", () => {
    g(a.value), h(), u.style.display = "block", a.value.trim() || y();
  }), u.addEventListener("pointerdown", (v) => {
    const T = v.target.closest(".eidutil-scene-option");
    T && (v.preventDefault(), v.stopPropagation(), S(T.dataset.id, T.textContent.trim()));
  }), l && l.addEventListener("click", (v) => {
    v.preventDefault(), S("", ""), a.focus();
  }), a.addEventListener("keydown", (v) => {
    if (v.key === "Escape")
      b(), a.blur();
    else if (v.key === "Enter") {
      v.preventDefault();
      const T = u.querySelector('.eidutil-scene-option:not([style*="display: none"])');
      T && T.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  }), r(() => u.remove());
}
s(Z_, "activateScenePicker");
function eN(e) {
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
s(eN, "buildDropdownGroupIndex");
const Om = "eidolon-utilities";
var Km, gn, Ki, Co, ii, As, Ji, ut, Ib, kb, Ir, Os;
const $t = class $t extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, onComplete: r, ...o } = n ?? {};
    super(o);
    O(this, ut);
    O(this, gn, null);
    O(this, Ki, null);
    O(this, Co, "browse");
    O(this, ii, null);
    O(this, As, null);
    O(this, Ji, null);
    // ── Submit ────────────────────────────────────────────────────────────
    O(this, Os, /* @__PURE__ */ s(async (n) => {
      var d;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = new FormData(i), o = String(r.get("target") ?? "").trim(), a = String(r.get("label") ?? "").trim(), l = ((d = i.querySelector('input[name="reverse"]')) == null ? void 0 : d.checked) ?? !1, c = String(r.get("reverseLabel") ?? "").trim();
      (await Q_({
        sourceScene: p(this, gn),
        targetId: o,
        label: a,
        addReverse: l,
        reverseLabel: c
      })).success && (p(this, Ki) && p(this, Ki).call(this), this.close());
    }, "#onSubmit"));
    L(this, gn, i ?? null), L(this, Ki, typeof r == "function" ? r : null);
  }
  async _prepareContext() {
    return K_({
      currentScene: p(this, gn),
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
        h.preventDefault(), M(this, ut, Ib).call(this, f.dataset.pickerMode);
      });
    });
    const o = r.querySelector('input[name="target"]');
    Z_({
      root: r,
      hiddenTarget: o,
      currentFolder: Lb(p(this, gn)),
      onSelect: /* @__PURE__ */ s((f) => {
        L(this, Ji, f);
      }, "onSelect"),
      onClose: /* @__PURE__ */ s((f) => this.addEventListener("close", f, { once: !0 }), "onClose")
    });
    const a = r.querySelector('input[name="targetUuid"]');
    a && a.addEventListener("input", () => {
      if (p(this, Co) !== "uuid") return;
      const f = a.value.trim();
      o.value = f.startsWith("Scene.") ? f.slice(6) : f;
    });
    const l = r.querySelector('input[name="reverse"]'), c = r.querySelector("[data-reverse-label-group]");
    l && c && l.addEventListener("change", () => {
      c.style.display = l.checked ? "" : "none";
    });
    const u = r.querySelector("form");
    u && u.addEventListener("submit", p(this, Os)), (d = r.querySelector('[data-action="cancel"]')) == null || d.addEventListener("click", (f) => {
      f.preventDefault(), this.close();
    });
  }
  _onClose(n) {
    var i;
    M(this, ut, Ir).call(this), (i = super._onClose) == null || i.call(this, n);
  }
};
gn = new WeakMap(), Ki = new WeakMap(), Co = new WeakMap(), ii = new WeakMap(), As = new WeakMap(), Ji = new WeakMap(), ut = new WeakSet(), // ── Mode switching ───────────────────────────────────────────────────
Ib = /* @__PURE__ */ s(function(n) {
  L(this, Co, n);
  const i = this.element;
  if (!i) return;
  i.querySelectorAll("[data-picker-mode]").forEach((o) => o.classList.toggle("active", o.dataset.pickerMode === n)), i.querySelectorAll("[data-panel]").forEach((o) => o.style.display = o.dataset.panel === n ? "" : "none");
  const r = i.querySelector('input[name="target"]');
  if (n === "browse")
    r && p(this, Ji) && (r.value = p(this, Ji)), M(this, ut, Ir).call(this);
  else if (n === "uuid") {
    const o = i.querySelector('input[name="targetUuid"]');
    if (o && r) {
      const a = o.value.trim();
      r.value = a.startsWith("Scene.") ? a.slice(6) : a;
    }
    M(this, ut, Ir).call(this);
  } else n === "sidebar" && M(this, ut, kb).call(this);
}, "#switchMode"), // ── Sidebar picker ───────────────────────────────────────────────────
kb = /* @__PURE__ */ s(function() {
  var d;
  M(this, ut, Ir).call(this);
  const n = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
  n && n.click();
  const i = document.querySelector("#scenes");
  if (!i) return;
  const r = (d = p(this, gn)) == null ? void 0 : d.id, o = this.element, a = o == null ? void 0 : o.querySelector('input[name="target"]'), l = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-waiting"), c = o == null ? void 0 : o.querySelector(".scene-links-picker__sidebar-selected"), u = /* @__PURE__ */ s((f) => {
    const h = f.target.closest(".directory-item.document");
    if (!h) return;
    const m = h.dataset.documentId ?? h.dataset.entryId;
    if (!m || m === r) return;
    const g = game.scenes.get(m);
    g && (f.preventDefault(), f.stopPropagation(), L(this, As, m), a && (a.value = m), l && (l.style.display = "none"), c && (c.textContent = g.name, c.style.display = ""));
  }, "clickHandler");
  i.addEventListener("click", u, !0), L(this, ii, () => i.removeEventListener("click", u, !0));
}, "#activateSidebarPicker"), Ir = /* @__PURE__ */ s(function() {
  p(this, ii) && (p(this, ii).call(this), L(this, ii, null));
}, "#cleanupSidebar"), Os = new WeakMap(), s($t, "AddLinkApplication"), V($t, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te($t, $t, "DEFAULT_OPTIONS"),
  {
    id: `${Om}-add-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Km = te($t, $t, "DEFAULT_OPTIONS")) == null ? void 0 : Km.classes) ?? [], "standard-form", "themed"])),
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
)), V($t, "PARTS", {
  content: {
    template: `modules/${Om}/templates/scene-links-add.html`
  }
});
let ru = $t;
const Mm = "eidolon-utilities";
var Jm, wo, pn, Xi, Ms;
const Rt = class Rt extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, link: r, onComplete: o, ...a } = n ?? {};
    super(a);
    O(this, wo, null);
    O(this, pn, null);
    O(this, Xi, null);
    O(this, Ms, /* @__PURE__ */ s(async (n) => {
      var o;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = (o = new FormData(i).get("label")) == null ? void 0 : o.toString().trim();
      r && (await j_(p(this, wo), p(this, pn).target, r), p(this, Xi) && p(this, Xi).call(this), this.close());
    }, "#onSubmit"));
    L(this, wo, i ?? null), L(this, pn, r ?? null), L(this, Xi, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    var i, r, o;
    const n = or((i = p(this, pn)) == null ? void 0 : i.target);
    return {
      label: ((r = p(this, pn)) == null ? void 0 : r.label) ?? "",
      targetName: (n == null ? void 0 : n.name) ?? ((o = p(this, pn)) == null ? void 0 : o.target) ?? "",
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
    o && o.addEventListener("submit", p(this, Ms)), (a = r.querySelector('[data-action="cancel"]')) == null || a.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
wo = new WeakMap(), pn = new WeakMap(), Xi = new WeakMap(), Ms = new WeakMap(), s(Rt, "EditLinkApplication"), V(Rt, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Rt, Rt, "DEFAULT_OPTIONS"),
  {
    id: `${Mm}-edit-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Jm = te(Rt, Rt, "DEFAULT_OPTIONS")) == null ? void 0 : Jm.classes) ?? [], "standard-form", "themed"])),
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
)), V(Rt, "PARTS", {
  content: {
    template: `modules/${Mm}/templates/scene-links-edit.html`
  }
});
let ou = Rt;
const xm = "eidolon-utilities";
var Xm, ri, yn, Qi, xs;
const Ht = class Ht extends $e(Fe) {
  constructor(n = {}) {
    const { scene: i, target: r, onComplete: o, ...a } = n ?? {};
    super(a);
    O(this, ri, null);
    O(this, yn, null);
    O(this, Qi, null);
    O(this, xs, /* @__PURE__ */ s(async (n) => {
      var a;
      n.preventDefault();
      const i = n.currentTarget;
      if (!(i instanceof HTMLFormElement)) return;
      const r = ((a = i.querySelector('input[name="removeReverse"]')) == null ? void 0 : a.checked) ?? !1, o = or(p(this, yn));
      r && o ? await G_(p(this, ri), o) : await Ur(p(this, ri), p(this, yn)), p(this, Qi) && p(this, Qi).call(this), this.close();
    }, "#onSubmit"));
    L(this, ri, i ?? null), L(this, yn, r ?? null), L(this, Qi, typeof o == "function" ? o : null);
  }
  async _prepareContext() {
    const n = or(p(this, yn)), i = n ? _t(n).some((r) => {
      var o;
      return r.target === ((o = p(this, ri)) == null ? void 0 : o.id);
    }) : !1;
    return {
      targetName: (n == null ? void 0 : n.name) ?? p(this, yn) ?? "",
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
    o && o.addEventListener("submit", p(this, xs)), (a = r.querySelector('[data-action="cancel"]')) == null || a.addEventListener("click", (l) => {
      l.preventDefault(), this.close();
    });
  }
};
ri = new WeakMap(), yn = new WeakMap(), Qi = new WeakMap(), xs = new WeakMap(), s(Ht, "RemoveLinkApplication"), V(Ht, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ht, Ht, "DEFAULT_OPTIONS"),
  {
    id: `${xm}-remove-scene-link`,
    classes: Array.from(/* @__PURE__ */ new Set([...((Xm = te(Ht, Ht, "DEFAULT_OPTIONS")) == null ? void 0 : Xm.classes) ?? [], "standard-form", "themed"])),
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
)), V(Ht, "PARTS", {
  content: {
    template: `modules/${xm}/templates/scene-links-remove.html`
  }
});
let au = Ht;
const tN = "eidolon-utilities", nN = `modules/${tN}/templates/scene-links-tab.html`, Go = P("scene-links.config-tab"), iN = {
  log: Go.debug.bind(Go),
  group: Go.debug.bind(Go),
  groupEnd: /* @__PURE__ */ s(() => {
  }, "groupEnd")
}, rN = gi(ru), oN = gi(ou), aN = gi(au), sN = Lu({
  tabId: "scene-links",
  tabLabel: /* @__PURE__ */ s(() => w("EIDOLON.SceneLinks.TabLabel", "Scene Links"), "tabLabel"),
  tabIcon: "fa-solid fa-link",
  getScene: ke,
  isApplicable: /* @__PURE__ */ s(() => !0, "isApplicable"),
  renderContent: /* @__PURE__ */ s(({ app: e, tab: t, scene: n }) => cN(e, t, n), "renderContent"),
  logger: iN
});
function lN() {
  return sN.register();
}
s(lN, "registerSceneLinksConfigTab");
function cN(e, t, n) {
  if (!(t instanceof HTMLElement)) return;
  const i = ve(n) ? n : ke(e);
  ol(e, t, i);
}
s(cN, "renderLinksTab");
async function ol(e, t, n) {
  var c, u, d;
  const i = n ?? ke(e);
  if (!ve(i)) {
    t.innerHTML = `<p class="notes">${w("EIDOLON.SceneLinks.NoLinks", "No linked scenes.")}</p>`;
    return;
  }
  const o = _t(i).map((f) => {
    const h = or(f.target);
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
  const l = await a(nN, {
    description: w("EIDOLON.SceneLinks.Description", "Link this scene to related scenes for quick navigation."),
    links: o,
    hasLinks: o.length > 0,
    syncCriteria: yd(i),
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
  t.innerHTML = l, uN(e, t, i), (d = e.setPosition) == null || d.call(e, { height: "auto" });
}
s(ol, "renderLinksTabContent");
function uN(e, t, n) {
  const i = n ?? ke(e);
  if (!ve(i)) return;
  t.querySelectorAll('[data-action="navigate"]').forEach((a) => {
    a.addEventListener("click", (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && wb(c);
    });
  }), t.querySelectorAll('[data-action="edit"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      if (!c) return;
      const u = _t(i).find((d) => d.target === c);
      u && await mN(e, t, i, u);
    });
  }), t.querySelectorAll('[data-action="remove"]').forEach((a) => {
    a.addEventListener("click", async (l) => {
      l.preventDefault();
      const c = a.dataset.target;
      c && await fN(e, t, i, c);
    });
  });
  const r = t.querySelector('[data-action="add"]');
  r && r.addEventListener("click", async (a) => {
    a.preventDefault(), await dN(e, t, i);
  });
  const o = t.querySelector('[data-action="toggle-sync-criteria"]');
  o && o.addEventListener("change", () => {
    e._eidolonActiveTab = "scene-links", Cb(i, o.checked);
  });
}
s(uN, "bindTabEvents");
function dN(e, t, n) {
  e._eidolonActiveTab = "scene-links", rN({
    scene: n,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ol(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(dN, "openAddDialog");
function fN(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", aN({
    scene: n,
    target: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ol(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(fN, "openRemoveDialog");
function mN(e, t, n, i) {
  e._eidolonActiveTab = "scene-links", oN({
    scene: n,
    link: i,
    onComplete: /* @__PURE__ */ s(() => {
      e._eidolonActiveTab = "scene-links", ol(e, t, n);
    }, "onComplete")
  }).render({ force: !0 });
}
s(mN, "openEditDialog");
const hN = "eidolon-utilities", Ab = P("scene-links"), gN = ge("scene-links", { logger: Ab });
function pN(e) {
  V_() || z_(e.id);
}
s(pN, "onDeleteScene");
function yN() {
  return gN.run(() => {
    lN(), Hooks.on("deleteScene", pN), Hooks.on("eidolon-utilities.criteriaStateApplied", Y_), Hooks.once("ready", () => {
      const e = game.modules.get(hN);
      e.api || (e.api = {}), e.api.sceneLinks = {
        getSceneLinks: _t,
        setSceneLinks: rl,
        addSceneLink: Xa,
        removeSceneLink: Ur,
        findLinkByLabel: U_,
        navigateToLink: wb,
        getSyncLinkedCriteria: yd,
        setSyncLinkedCriteria: Cb
      }, Ab.info("API registered.");
    });
  });
}
s(yN, "registerSceneLinksHooks");
yN();
const _n = "application/x-foundry-region-shape";
function bN({ shape: e, sourceRegionUuid: t, sourceIndex: n }) {
  return JSON.stringify({ shape: e, sourceRegionUuid: t, sourceIndex: n });
}
s(bN, "serializeShapeDragPayload");
function vN(e) {
  if (!e) return null;
  try {
    const t = JSON.parse(e);
    return !(t != null && t.shape) || t.sourceRegionUuid == null ? null : t;
  } catch {
    return null;
  }
}
s(vN, "parseShapeDragPayload");
function EN({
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
  const l = e.sourceRegionUuid === t, c = _m(i, n.length);
  if (l && !r && (c === a || c === a + 1))
    return null;
  const u = o(e.shape);
  if (l) {
    const f = o(n);
    f.splice(a, 1);
    const h = _m(i, f.length), m = a < h ? h - 1 : h;
    return f.splice(m, 0, u), { targetShapes: f, sourceRemoval: null };
  }
  const d = o(n);
  return d.splice(c, 0, u), {
    targetShapes: d,
    sourceRemoval: r ? { sourceRegionUuid: e.sourceRegionUuid, sourceIndex: a } : null
  };
}
s(EN, "createShapeDropPlan");
function _m(e, t) {
  return e === -1 ? t : e;
}
s(_m, "resolveInsertIndex");
const Nm = ["rs-shape--insert-before", "rs-shape--insert-after"], Dm = ["is-dragging", "rs-drop-over"];
function bd(e = document) {
  for (const t of e.querySelectorAll(Nm.map((n) => `.${n}`).join(", ")))
    t.classList.remove(...Nm);
}
s(bd, "clearAllShapeDragIndicators");
function Ob(e, t) {
  for (const n of e)
    n == null || n.classList.toggle("rs-drag-active", t);
}
s(Ob, "setShapeDragContainersActive");
function SN(e, t = document) {
  bd(t), Ob(e, !1);
  for (const n of t.querySelectorAll(Dm.map((i) => `.${i}`).join(", ")))
    n.classList.remove(...Dm);
}
s(SN, "cleanupShapeDragClasses");
function TN(e) {
  const t = e.querySelector(".rs-drag-handle");
  if (t) return t;
  const n = document.createElement("i");
  return n.className = "fa-solid fa-grip-vertical rs-drag-handle", n.title = "Drag to reorder or copy to another region", e.prepend(n), n;
}
s(TN, "ensureShapeDragHandle");
function Pm(e, t) {
  const n = e.getBoundingClientRect(), i = n.top + n.height / 2;
  return t < i ? "before" : "after";
}
s(Pm, "computeShapeDropMode");
function CN(e, t) {
  bd(), e.classList.add(t === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
s(CN, "markShapeInsertPosition");
const vd = /* @__PURE__ */ new Map();
function Fm() {
  return Array.from(vd.values(), (e) => e.container);
}
s(Fm, "trackedContainers");
async function $m(e, t, n) {
  const i = vN(e.dataTransfer.getData(_n)), r = EN({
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
s($m, "handleShapeDrop");
function wN(e, t) {
  const n = he(t);
  if (!n) return;
  const i = e.document;
  if (!i) return;
  const r = n.querySelector('section.tab[data-tab="shapes"]');
  if (!r) return;
  const o = r, a = o.querySelectorAll("fieldset[data-shape-index]");
  for (const l of a) {
    const c = Number(l.dataset.shapeIndex);
    TN(l), l.setAttribute("draggable", "true"), l.classList.add("rs-shape-fieldset");
    let u = !1;
    l.addEventListener("pointerdown", (d) => {
      u = !!d.target.closest(".rs-drag-handle");
    }), l.addEventListener("dragstart", (d) => {
      if (!u) {
        d.preventDefault();
        return;
      }
      const f = foundry.utils.deepClone(i.shapes[c]), h = bN({
        shape: f,
        sourceRegionUuid: i.uuid,
        sourceIndex: c
      });
      d.dataTransfer.setData(_n, h), d.dataTransfer.effectAllowed = "copyMove", l.classList.add("is-dragging"), Ob(Fm(), !0);
    }), l.addEventListener("dragover", (d) => {
      d.dataTransfer.types.includes(_n) && (d.preventDefault(), d.dataTransfer.dropEffect = d.ctrlKey || d.metaKey ? "move" : "copy", CN(l, Pm(l, d.clientY)));
    }), l.addEventListener("dragleave", () => {
      l.classList.remove(
        "rs-shape--insert-before",
        "rs-shape--insert-after"
      );
    }), l.addEventListener("drop", (d) => {
      if (d.preventDefault(), d.stopPropagation(), bd(), !d.dataTransfer.types.includes(_n)) return;
      const h = Pm(l, d.clientY) === "before" ? c : c + 1;
      $m(d, i, h);
    }), l.addEventListener("dragend", () => {
      SN(Fm());
    });
  }
  o.classList.add("rs-drop-container"), o.addEventListener("dragover", (l) => {
    l.dataTransfer.types.includes(_n) && (l.preventDefault(), l.dataTransfer.dropEffect = l.ctrlKey || l.metaKey ? "move" : "copy");
  }), o.addEventListener("dragenter", (l) => {
    l.dataTransfer.types.includes(_n) && (l.preventDefault(), o.classList.add("rs-drop-over"));
  }), o.addEventListener("dragleave", (l) => {
    l.relatedTarget && o.contains(l.relatedTarget) || o.classList.remove("rs-drop-over");
  }), o.addEventListener("drop", (l) => {
    l.preventDefault(), o.classList.remove("rs-drop-over"), l.dataTransfer.types.includes(_n) && $m(l, i, -1);
  }), vd.set(i.uuid, { app: e, container: o });
}
s(wN, "injectShapeDragHandles");
function LN(e) {
  const t = e.document;
  t && vd.delete(t.uuid);
}
s(LN, "cleanupShapeDrag");
function su(e) {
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
s(su, "walkClipperPolyTree");
const IN = 32;
function kN(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += 2)
    i.push(new n.IntPoint(Math.round(e[r] * t), Math.round(e[r + 1] * t)));
  return n.Clipper.Orientation(i) || i.reverse(), i;
}
s(kN, "polygonToPath");
function AN(e, t, n) {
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
s(AN, "rectangleToPath");
function ON(e, t, n, i) {
  const { x: r, y: o, radius: a } = e, l = r * t, c = o * t, u = a * t, d = [];
  for (let f = 0; f < i; f++) {
    const h = 2 * Math.PI * f / i;
    d.push(new n.IntPoint(Math.round(l + Math.cos(h) * u), Math.round(c + Math.sin(h) * u)));
  }
  return d;
}
s(ON, "circleToPath");
function MN(e, t, n, i) {
  const { x: r, y: o, radiusX: a, radiusY: l, rotation: c } = e, u = r * t, d = o * t, f = a * t, h = l * t, m = (c || 0) * Math.PI / 180, g = Math.cos(m), y = Math.sin(m), E = [];
  for (let b = 0; b < i; b++) {
    const S = 2 * Math.PI * b / i, v = Math.cos(S) * f, T = Math.sin(S) * h;
    E.push(new n.IntPoint(Math.round(u + g * v - y * T), Math.round(d + y * v + g * T)));
  }
  return E;
}
s(MN, "ellipseToPath");
function lu(e, t, n, i = {}) {
  const r = i.vertexCount ?? IN;
  switch (e.type) {
    case "polygon":
      return kN(e.points, t, n);
    case "rectangle":
      return AN(e, t, n);
    case "circle":
      return ON(e, t, n, r);
    case "ellipse":
      return MN(e, t, n, r);
    default:
      throw new Error(`Unknown shape type: ${e.type}`);
  }
}
s(lu, "shapeToClipperPath");
function Mb(e, t, n) {
  const i = [];
  for (const r of e)
    i.push(r.X / t, r.Y / t);
  return { type: "polygon", points: i, hole: n };
}
s(Mb, "clipperPathToPolygonShape");
const xN = 100, _N = 32;
function xb(e, t, n = {}) {
  const i = n.scalingFactor ?? xN, r = n.vertexCount ?? _N, o = [], a = [];
  for (const h of e)
    h.hole ? a.push(h) : o.push(h);
  if (o.length <= 1 && a.length === 0 || o.length === 0) return null;
  const l = [];
  for (const h of o)
    l.push(lu(h, i, t, { vertexCount: r }));
  const c = new t.Clipper();
  c.AddPaths(l, t.PolyType.ptSubject, !0);
  const u = new t.PolyTree();
  c.Execute(t.ClipType.ctUnion, u, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  let d = u;
  if (a.length > 0) {
    const h = [];
    for (const { path: S, hole: v } of su(u))
      v || h.push(S);
    const m = [];
    for (const S of a) {
      const v = lu(S, i, t, { vertexCount: r });
      t.Clipper.Orientation(v) || v.reverse(), m.push(v);
    }
    const g = new t.Clipper();
    g.AddPaths(m, t.PolyType.ptSubject, !0);
    const y = new t.Paths();
    g.Execute(t.ClipType.ctUnion, y, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
    const E = [];
    for (const S of y)
      t.Clipper.Orientation(S) && S.reverse(), E.push(S);
    const b = new t.Clipper();
    b.AddPaths(h, t.PolyType.ptSubject, !0), b.AddPaths(E, t.PolyType.ptClip, !0), d = new t.PolyTree(), b.Execute(t.ClipType.ctDifference, d, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero);
  }
  const f = [];
  for (const { path: h, hole: m } of su(d))
    f.push(Mb(h, i, m));
  return f;
}
s(xb, "mergeShapes");
function NN(e, t) {
  const n = he(t);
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
    const u = i.shapes.map((f) => foundry.utils.deepClone(f)), d = xb(u, ClipperLib);
    if (!d) {
      ui.notifications.info("Nothing to merge — need 2+ shapes, or shapes with holes.");
      return;
    }
    await i.update({ shapes: d }), ui.notifications.info(`Merged ${u.length} shapes into ${d.length}.`);
  }), r.prepend(o);
}
s(NN, "injectMergeButton");
var Qm, sr, _b, Nb;
const qe = class qe extends $e(Fe) {
  constructor() {
    super(...arguments);
    O(this, sr);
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
    super._onRender(n, i), M(this, sr, _b).call(this);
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
sr = new WeakSet(), _b = /* @__PURE__ */ s(function() {
  var i, r;
  const n = this.element;
  n instanceof HTMLElement && ((i = n.querySelector("[data-action='apply']")) == null || i.addEventListener("click", () => M(this, sr, Nb).call(this)), (r = n.querySelector("[data-action='cancel']")) == null || r.addEventListener("click", () => this.close()));
}, "#bindEvents"), Nb = /* @__PURE__ */ s(async function() {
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
}, "#doApply"), s(qe, "GlobalVisibilityApplication"), V(qe, "APP_ID", `${_}-global-visibility`), V(qe, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(qe, qe, "DEFAULT_OPTIONS"),
  {
    id: qe.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Qm = te(qe, qe, "DEFAULT_OPTIONS")) == null ? void 0 : Qm.classes) ?? [], "eidolon-global-visibility-window", "themed"])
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
)), V(qe, "PARTS", {
  content: {
    template: `modules/${_}/templates/global-visibility.html`
  }
});
let cu = qe;
function Db(e, t, n, i) {
  const r = [];
  for (const o of e)
    o.hole || r.push(lu(o, t, n, { vertexCount: i }));
  return r;
}
s(Db, "nonHoleShapePaths");
function Rm(e, t) {
  if (e.length === 0) return [];
  if (e.length === 1) return [e[0]];
  const n = new t.Clipper();
  n.AddPaths(e, t.PolyType.ptSubject, !0);
  const i = new t.Paths();
  return n.Execute(t.ClipType.ctUnion, i, t.PolyFillType.pftNonZero, t.PolyFillType.pftNonZero), i;
}
s(Rm, "unionClipperPaths");
function DN(e, t, n, i) {
  const r = new n.Clipper();
  r.AddPaths(e, n.PolyType.ptSubject, !0), r.AddPaths(t, n.PolyType.ptClip, !0);
  const o = new n.Paths();
  r.Execute(n.ClipType.ctIntersection, o, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero);
  const a = 4 * i * i;
  return o.some((l) => Math.abs(n.Clipper.Area(l)) > a);
}
s(DN, "clipperPathsHaveAreaIntersection");
function PN(e, t, n) {
  const i = new n.Clipper();
  i.AddPaths(e, n.PolyType.ptSubject, !0), i.AddPaths(t, n.PolyType.ptClip, !0);
  const r = new n.PolyTree();
  return i.Execute(n.ClipType.ctDifference, r, n.PolyFillType.pftNonZero, n.PolyFillType.pftNonZero), r;
}
s(PN, "subtractClipperPathsToPolyTree");
function FN(e) {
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
              const y = m - c, E = g - u, b = f * y - h * E + c, S = h * y + f * E + u;
              b < t && (t = b), S < n && (n = S), b > i && (i = b), S > r && (r = S), o = !0;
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
s(FN, "regionShapesBBox");
function $N(e, t) {
  return e.maxX > t.minX && e.minX < t.maxX && e.maxY > t.minY && e.minY < t.maxY;
}
s($N, "bboxesOverlap");
const Pb = 100, Fb = 32;
function RN(e, t, n = {}) {
  const i = n.scalingFactor ?? Pb, r = n.vertexCount ?? Fb, o = [];
  for (const l of e) {
    const c = l.shapes ?? [], u = FN(c);
    if (!u) continue;
    const d = Db(c, i, t, r);
    d.length !== 0 && o.push({ region: l, bbox: u, paths: d });
  }
  const a = /* @__PURE__ */ new Set();
  for (let l = 0; l < o.length; l++)
    for (let c = l + 1; c < o.length; c++)
      $N(o[l].bbox, o[c].bbox) && DN(o[l].paths, o[c].paths, t, i) && (a.add(o[l].region), a.add(o[c].region));
  return [...a];
}
s(RN, "findOverlappingRegions");
function HN(e, t, n = {}) {
  const i = n.scalingFactor ?? Pb, r = n.vertexCount ?? Fb;
  let o = [];
  const a = [];
  for (let l = 0; l < e.length; l++) {
    const c = e[l], u = c.shapes ?? [], d = Db(u, i, t, r);
    if (l === 0) {
      o = Rm(d, t);
      continue;
    }
    if (d.length === 0) continue;
    const f = PN(d, o, t), h = [];
    for (const { path: g, hole: y } of su(f))
      h.push(Mb(g, i, y));
    for (const g of u)
      g.hole && h.push(foundry.utils.deepClone(g));
    a.push({ region: c, newShapes: h });
    const m = [...o, ...d];
    o = Rm(m, t);
  }
  return a;
}
s(HN, "resolveOverlaps");
var Zm, Yt, bn, wt, An, $b, Rb, Hb;
const Ue = class Ue extends $e(Fe) {
  /**
   * @param {object} options
   * @param {object[]} [options.regions]  Pre-filtered overlapping regions
   */
  constructor(n = {}) {
    super(n);
    O(this, An);
    /** @type {object[]} Ordered region documents. */
    O(this, Yt, []);
    /** @type {Set<string>} IDs of regions excluded from resolution. */
    O(this, bn, /* @__PURE__ */ new Set());
    /** @type {number|null} Index of the item currently being dragged. */
    O(this, wt, null);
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
        excluded: p(this, bn).has(n.id)
      }))
    };
  }
  // ── Render & Events ───────────────────────────────────────────────────
  _onRender(n, i) {
    super._onRender(n, i), M(this, An, $b).call(this);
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
    const i = RN(n, ClipperLib);
    if (i.length === 0) {
      ui.notifications.info("No overlapping regions found on this scene.");
      return;
    }
    new Ue({ regions: i }).render(!0);
  }
};
Yt = new WeakMap(), bn = new WeakMap(), wt = new WeakMap(), An = new WeakSet(), $b = /* @__PURE__ */ s(function() {
  var r, o;
  const n = this.element;
  if (!(n instanceof HTMLElement)) return;
  const i = n.querySelector("[data-role='region-list']");
  i && M(this, An, Rb).call(this, i);
  for (const a of n.querySelectorAll("[data-action='toggle-exclude']"))
    a.addEventListener("click", (l) => {
      l.stopPropagation();
      const c = Number(a.dataset.index), u = p(this, Yt)[c];
      u && (p(this, bn).has(u.id) ? p(this, bn).delete(u.id) : p(this, bn).add(u.id), this.render({ force: !0 }));
    });
  (r = n.querySelector("[data-action='resolve']")) == null || r.addEventListener("click", () => M(this, An, Hb).call(this)), (o = n.querySelector("[data-action='cancel']")) == null || o.addEventListener("click", () => this.close());
}, "#bindEvents"), // ── Drag reorder ─────────────────────────────────────────────────────
Rb = /* @__PURE__ */ s(function(n) {
  const i = n.querySelectorAll(".overlap-resolver__item");
  for (const r of i)
    r.addEventListener("dragstart", (o) => {
      L(this, wt, Number(r.dataset.index)), o.dataTransfer.effectAllowed = "move", o.dataTransfer.setData("text/plain", String(p(this, wt))), requestAnimationFrame(() => r.classList.add("is-dragging"));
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
      if (p(this, wt) == null) return;
      const a = Number(r.dataset.index), l = r.getBoundingClientRect(), c = l.top + l.height / 2;
      let u = o.clientY < c ? a : a + 1;
      const d = p(this, wt);
      if (d === u || d + 1 === u) {
        L(this, wt, null);
        return;
      }
      const [f] = p(this, Yt).splice(d, 1);
      d < u && u--, p(this, Yt).splice(u, 0, f), L(this, wt, null), this.render({ force: !0 });
    }), r.addEventListener("dragend", () => {
      L(this, wt, null);
      for (const o of n.querySelectorAll(".overlap-resolver__item"))
        o.classList.remove("or--insert-before", "or--insert-after", "is-dragging");
    });
}, "#bindDragReorder"), Hb = /* @__PURE__ */ s(async function() {
  const n = p(this, Yt).filter((a) => !p(this, bn).has(a.id)), i = HN(n, ClipperLib);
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
}, "#doResolve"), s(Ue, "OverlapResolverApplication"), V(Ue, "APP_ID", `${_}-overlap-resolver`), V(Ue, "DEFAULT_OPTIONS", foundry.utils.mergeObject(
  te(Ue, Ue, "DEFAULT_OPTIONS"),
  {
    id: Ue.APP_ID,
    classes: Array.from(
      /* @__PURE__ */ new Set([...((Zm = te(Ue, Ue, "DEFAULT_OPTIONS")) == null ? void 0 : Zm.classes) ?? [], "eidolon-overlap-resolver-window", "themed"])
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
)), V(Ue, "PARTS", {
  content: {
    template: `modules/${_}/templates/overlap-resolver.html`
  }
});
let uu = Ue;
function BN(e, t) {
  var u;
  const n = he(t);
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
      const b = (E.shapes ?? []).map((v) => foundry.utils.deepClone(v)), S = xb(b, ClipperLib);
      S && (S.length >= b.length || h.push({ _id: E.id, shapes: S }));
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
    d.preventDefault(), d.stopPropagation(), cu.open();
  }), o(l);
  const c = document.createElement("button");
  c.type = "button", c.className = "header-control fa-solid fa-scissors", c.dataset.action = "openOverlapResolver", c.dataset.tooltip = "Overlap Resolver", c.setAttribute("aria-label", "Open overlap resolver"), c.addEventListener("click", (d) => {
    d.preventDefault(), d.stopPropagation(), uu.open();
  }), o(c);
}
s(BN, "injectRegionLegendButtons");
const qN = P("region-shapes"), UN = ge("region-shapes", { logger: qN });
function jN() {
  return UN.run(() => {
    Hooks.on("renderRegionConfig", (e, t) => {
      wN(e, t), NN(e, t);
    }), Hooks.on("closeRegionConfig", (e) => {
      LN(e);
    }), Hooks.on("renderRegionLegend", (e, t) => {
      BN(e, t);
    });
  });
}
s(jN, "registerRegionShapeHooks");
jN();
const Oi = _, Ed = "softVisionAttenuation", Sd = "softVisionBrightness", Td = "softVisionContrast", Cd = "softVisionSaturation", kr = "softFade", Mi = Object.freeze({
  attenuation: 0.9,
  brightness: -0.1,
  contrast: -0.2,
  saturation: -0.1
});
function zo(e) {
  try {
    const t = Number(game.settings.get(Oi, e));
    return Number.isFinite(t) ? t : Mi[Hm(e)];
  } catch {
    return Mi[Hm(e)] ?? 0;
  }
}
s(zo, "getNumberSetting");
function Hm(e) {
  return {
    [Ed]: "attenuation",
    [Sd]: "brightness",
    [Td]: "contrast",
    [Cd]: "saturation"
  }[e];
}
s(Hm, "settingToDefaultKey");
function VN(e) {
  game.settings.register(Oi, Ed, {
    name: "Soft Fade: Attenuation",
    hint: "How strongly the vision darkens toward the perimeter (0 = uniform, 1 = full falloff).",
    scope: "client",
    config: !0,
    type: Number,
    default: Mi.attenuation,
    range: { min: 0, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Oi, Sd, {
    name: "Soft Fade: Brightness",
    hint: "Negative values darken the outer ring of vision.",
    scope: "client",
    config: !0,
    type: Number,
    default: Mi.brightness,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Oi, Td, {
    name: "Soft Fade: Contrast",
    hint: "Negative values soften the scene near the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Mi.contrast,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  }), game.settings.register(Oi, Cd, {
    name: "Soft Fade: Saturation",
    hint: "Negative values desaturate toward the vision edge.",
    scope: "client",
    config: !0,
    type: Number,
    default: Mi.saturation,
    range: { min: -1, max: 1, step: 0.05 },
    onChange: e
  });
}
s(VN, "registerSettings");
const WN = P("soft-vision.vision-mode");
function GN() {
  var e, t, n;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.perception) == null ? void 0 : t.VisionMode) ?? ((n = CONFIG.Canvas.visionModes.basic) == null ? void 0 : n.constructor);
}
s(GN, "getVisionModeClass");
function zN() {
  var e, t, n, i;
  return ((t = (e = foundry == null ? void 0 : foundry.canvas) == null ? void 0 : e.rendering) == null ? void 0 : t.ColorAdjustmentsSamplerShader) ?? ((i = (n = CONFIG.Canvas.visionModes.darkvision) == null ? void 0 : n.canvas) == null ? void 0 : i.shader);
}
s(zN, "getColorAdjustmentsShader");
function YN() {
  const e = GN(), t = zN();
  return !e || !t ? null : new e({
    id: kr,
    label: "Soft Fade",
    tokenConfig: !0,
    canvas: {
      shader: t,
      uniforms: { contrast: 0, saturation: 0, brightness: 0 }
    },
    vision: {
      defaults: {
        attenuation: zo(Ed),
        brightness: zo(Sd),
        contrast: zo(Td),
        saturation: zo(Cd)
      }
    }
  });
}
s(YN, "buildSoftVisionMode");
function Fl() {
  var t;
  const e = YN();
  return e ? (CONFIG.Canvas.visionModes[kr] = e, canvas != null && canvas.ready && ((t = canvas.perception) == null || t.update({ refreshVision: !0, refreshLighting: !0 })), !0) : (WN.warn("Required classes not available yet; deferring."), !1);
}
s(Fl, "refreshVisionMode");
const Bb = P("soft-vision"), KN = ge("soft-vision", { logger: Bb });
function JN() {
  return KN.run(() => {
    Hooks.once("init", () => {
      VN(Fl);
    }), Hooks.once("setup", () => {
      Fl();
    }), Hooks.once("ready", () => {
      CONFIG.Canvas.visionModes[kr] || Fl();
      const e = game.modules.get(Oi);
      e.api || (e.api = {}), e.api.softVision = {
        VISION_MODE_ID: kr,
        /** Apply the Soft Fade vision mode to all currently controlled tokens. */
        async applyToControlled() {
          const t = canvas.tokens.controlled;
          if (!t.length) {
            ui.notifications.warn("Select at least one token.");
            return;
          }
          for (const n of t)
            await n.document.updateVisionMode(kr, !0);
        }
      }, Bb.info("API registered.");
    });
  });
}
s(JN, "registerSoftVisionHooks");
JN();
const du = _, fu = "softLightFade", ct = Object.freeze({
  enabled: !1,
  threshold: 0.3,
  saturation: -0.8,
  brightness: -0.15
}), Bm = P("soft-light.shader-patch"), XN = `
  uniform bool softFadeEnabled;
  uniform float softFadeThreshold;
  uniform float softFadeSaturation;
  uniform float softFadeBrightness;`, QN = `
    // Soft Light Fade — per-light radial desaturation/darkening
    if ( softFadeEnabled ) {
      float sfFade = smoothstep(softFadeThreshold, 1.0, dist);
      if ( sfFade > 0.0 ) {
        vec3 sfGrey = vec3(perceivedBrightness(finalColor));
        finalColor = mix(finalColor, sfGrey, sfFade * (-softFadeSaturation));
        finalColor *= 1.0 + (sfFade * softFadeBrightness);
      }
    }
`, $l = "uniform float saturation;", ZN = "if ( attenuation != 0.0 ) depth *= smoothstep(";
function eD() {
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
s(eD, "collectIlluminationShaders");
function tD(e) {
  const t = e.fragmentShader;
  if (typeof t != "string" || t.includes("softFadeEnabled")) return !1;
  const n = t.indexOf($l);
  if (n === -1)
    return Bm.warn("Could not find uniform anchor.", { shaderClass: e.name }), !1;
  const i = t.slice(0, n + $l.length) + XN + t.slice(n + $l.length), r = i.indexOf(ZN);
  if (r === -1)
    return Bm.warn("Could not find FALLOFF anchor.", { shaderClass: e.name }), !1;
  const o = i.slice(0, r) + QN + i.slice(r);
  return e.fragmentShader = o, e.defaultUniforms.hasOwnProperty("softFadeEnabled") || (e.defaultUniforms = {
    ...e.defaultUniforms,
    softFadeEnabled: ct.enabled,
    softFadeThreshold: ct.threshold,
    softFadeSaturation: ct.saturation,
    softFadeBrightness: ct.brightness
  }), !0;
}
s(tD, "patchShaderClass");
function nD() {
  const e = eD();
  let t = 0;
  for (const n of e)
    tD(n) && t++;
  return t;
}
s(nD, "patchIlluminationShaders");
const iD = P("soft-light.uniforms");
function rD() {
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
s(rD, "getBaseLightSourceProto");
function oD() {
  const e = rD();
  if (!e)
    return iD.warn("Could not find _updateCommonUniforms on BaseLightSource."), !1;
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
    const a = (c = o.getFlag) == null ? void 0 : c.call(o, du, fu);
    if (!(a != null && a.enabled)) {
      r.softFadeEnabled = !1;
      return;
    }
    r.softFadeEnabled = !0, r.softFadeThreshold = a.threshold ?? ct.threshold, r.softFadeSaturation = a.saturation ?? ct.saturation, r.softFadeBrightness = a.brightness ?? ct.brightness;
  }, "patchedUpdateCommonUniforms"), !0;
}
s(oD, "patchUniformUpdater");
function aD() {
  Hooks.on("renderAmbientLightConfig", sD);
}
s(aD, "registerLightConfigUI");
function sD(e, t) {
  var b, S, v, T;
  const n = he(t);
  if (!n || n.querySelector(".eidolon-soft-light-fade")) return;
  const i = n.querySelector('.tab[data-tab="animation"]');
  if (!i) return;
  const r = e.document ?? ((b = e.object) == null ? void 0 : b.document) ?? e.object;
  if (!r) return;
  const o = ((S = r.getFlag) == null ? void 0 : S.call(r, du, fu)) ?? {}, a = o.enabled ?? ct.enabled, l = o.threshold ?? ct.threshold, c = o.saturation ?? ct.saturation, u = o.brightness ?? ct.brightness, d = `flags.${du}.${fu}`, f = document.createElement("fieldset");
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
  (T = e.setPosition) == null || T.call(e, { height: "auto" });
}
s(sD, "handleRender");
const mu = P("soft-light"), lD = ge("soft-light", { logger: mu });
function cD() {
  return lD.run(() => {
    Hooks.once("init", () => {
      const e = nD();
      mu.info("Patched illumination shaders.", { count: e });
    }), Hooks.once("setup", () => {
      oD() && mu.info("Uniform updater installed.");
    }), aD();
  });
}
s(cD, "registerSoftLightHooks");
cD();
const jr = ["left", "right", "up", "down"], hu = { left: "Left", right: "Right", up: "Up", down: "Down" }, gu = {
  left: "fa-arrow-left",
  right: "fa-arrow-right",
  up: "fa-arrow-up",
  down: "fa-arrow-down"
}, uD = {
  left: "fa-arrow-right",
  right: "fa-arrow-left",
  up: "fa-arrow-down",
  down: "fa-arrow-up"
}, dD = {
  left: "right",
  right: "left",
  up: "down",
  down: "up"
};
function qb(e, t) {
  const n = t.x - e.x, i = t.y - e.y;
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "down" : "up";
}
s(qb, "detectDirection");
function Ub(e, t) {
  return Vb(e, t == null ? void 0 : t.ENTER, "first");
}
s(Ub, "findEnterSegment");
function jb(e, t) {
  return Vb(e, t == null ? void 0 : t.EXIT, "last");
}
s(jb, "findExitSegment");
function fD(e, t, n, i) {
  const r = mD(t);
  if (r.size === 0) return !0;
  const o = n === "enter" ? Ub(e, i) : jb(e, i);
  if (!o) return !1;
  const a = qb(o.from, o.to);
  return n === "enter" ? r.has(dD[a]) : r.has(a);
}
s(fD, "matchesDirection");
function mD(e) {
  const t = typeof e == "string" && e ? e.split(",") : [];
  return new Set(t.filter((n) => jr.includes(n)));
}
s(mD, "parseDirectionSet");
function Vb(e, t, n) {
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
s(Vb, "findMovementSegment");
function hD({ token: e, destination: t, user: n, users: i = [] } = {}) {
  if (!e || !t || !n) return !1;
  if (e.parent === t.parent || n.can("TOKEN_CREATE") && n.can("TOKEN_DELETE")) return !!n.isSelf;
  const o = Array.from(i ?? []).filter(
    (a) => a.active && a.isGM && a.can("TOKEN_CREATE") && a.can("TOKEN_DELETE")
  );
  return o.length === 0 ? !1 : (o.sort(gD), !!o[0].isSelf);
}
s(hD, "shouldTeleport");
function gD(e, t) {
  const n = (t.role ?? 0) - (e.role ?? 0);
  return n || pD(e.id, t.id);
}
s(gD, "compareTeleportExecutors");
function pD(e, t) {
  return e && typeof e.compare == "function" ? e.compare(t) : String(e ?? "").localeCompare(String(t ?? ""));
}
s(pD, "compareUserIds");
async function yD({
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
s(yD, "handleDirectionalTeleportEvent");
function bD(e, t, {
  random: n = Math.random,
  RectangleClass: i = ((r) => (r = globalThis.PIXI) == null ? void 0 : r.Rectangle)()
} = {}) {
  const o = e.document.parent, a = o.grid;
  if (e.polygons.length === 0) throw new Error(`${e.document.uuid} is empty`);
  const l = vD(t.document.elevation, e.bottom, e.top), c = t.getCenterPoint({ x: 0, y: 0 });
  let u;
  if (!a.isGridless) {
    const g = [], [y, E, b, S] = a.getOffsetRange(
      new i(0, 0, o.dimensions.width, o.dimensions.height).fit(e.bounds).pad(1)
    );
    for (let v = y; v < b; v++)
      for (let T = E; T < S; T++) {
        const k = a.getCenterPoint({ i: v, j: T });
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
    const y = f[g] * 2, E = f[g + 1] * 2, b = f[g + 2] * 2, S = Math.abs(
      (d[E] - d[y]) * (d[b + 1] - d[y + 1]) - (d[b] - d[y]) * (d[E + 1] - d[y + 1])
    ) / 2;
    m += S, h.push(S);
  }
  for (let g = 0; g < 10; g++) {
    let y, E = m * n();
    for (y = 0; y < h.length - 1 && (E -= h[y], !(E < 0)); y++)
      ;
    const b = 3 * y, S = f[b] * 2, v = f[b + 1] * 2, T = f[b + 2] * 2, k = Math.sqrt(n()), C = n(), I = k * (1 - C), A = k * C, x = Math.round(
      d[S] + (d[v] - d[S]) * I + (d[T] - d[S]) * A - c.x
    ), D = Math.round(
      d[S + 1] + (d[v + 1] - d[S + 1]) * I + (d[T + 1] - d[S + 1]) * A - c.y
    ), F = { x, y: D, elevation: l };
    if (e.polygonTree.testPoint(t.getCenterPoint(F)) && t.testInsideRegion(e, F)) {
      u = F;
      break;
    }
  }
  if (!u) throw new Error(`${e.document.uuid} cannot accommodate ${t.document.uuid}`);
  return u;
}
s(bD, "getRandomDestination");
function vD(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
s(vD, "clamp");
async function ED(e, t, n, {
  getDestination: i,
  RegionObjectClass: r = ((d) => (d = ((u) => (u = globalThis.CONFIG) == null ? void 0 : u.Region)()) == null ? void 0 : d.objectClass)(),
  TokenObjectClass: o = ((h) => (h = ((f) => (f = globalThis.CONFIG) == null ? void 0 : f.Token)()) == null ? void 0 : h.objectClass)(),
  TokenDocumentImplementation: a = ((m) => (m = globalThis.TokenDocument) == null ? void 0 : m.implementation)(),
  combats: l = ((g) => (g = globalThis.game) == null ? void 0 : g.combats)() ?? [],
  socket: c = ((y) => (y = globalThis.game) == null ? void 0 : y.socket)()
} = {}) {
  const E = t.parent, b = e.parent, S = t.object ?? new r(t);
  let v;
  if (b === E)
    v = e;
  else {
    const I = e.toObject();
    delete I._id, v = a.fromSource(I, { parent: E });
  }
  const T = v.object ?? new o(v);
  T.animationContexts.size !== 0 && v.reset();
  let k;
  try {
    k = i(S, T);
  } finally {
    t.object || S.destroy({ children: !0 }), (!v.id || !v.object) && T.destroy({ children: !0 });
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
    const A = [];
    for (const x of I.combatants)
      x.sceneId === b.id && x.tokenId === e.id && A.push({
        _id: x.id,
        sceneId: E.id,
        tokenId: v.id
      });
    A.length && await I.updateEmbeddedDocuments("Combatant", A);
  }
  return await e.delete(), n.isSelf ? b.isView && await E.view() : b.id === n.viewedScene && await c.emit("pullToScene", E.id, n.id), { destinationToken: v, destination: k, crossScene: !0 };
}
s(ED, "teleportTokenToRegion");
function SD({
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
      return qb(c, u);
    }
    static _findEnterSegment(c) {
      return Ub(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _findExitSegment(c) {
      return jb(c, Region.MOVEMENT_SEGMENT_TYPES);
    }
    static _matchesDirection(c, u, d) {
      return fD(c, u, d, Region.MOVEMENT_SEGMENT_TYPES);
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
      await yD({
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
      return hD({ token: c, destination: u, user: d, users: game.users });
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
      return bD(c, u);
    }
    static async _teleportToken(c, u, d) {
      await ED(c, u, d, {
        getDestination: /* @__PURE__ */ s((f, h) => a._getRandomDestination(f, h), "getDestination"),
        RegionObjectClass: CONFIG.Region.objectClass,
        TokenObjectClass: CONFIG.Token.objectClass,
        TokenDocumentImplementation: TokenDocument.implementation,
        combats: game.combats,
        socket: game.socket
      });
    }
  }, s(a, "DirectionalTeleportRegionBehaviorType"), V(a, "LOCALIZATION_PREFIXES", ["EIDUTIL.TYPES.directionalTeleport"]), V(a, "events", {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]: a._onTokenMoveIn,
    [CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: a._onTokenPreMove,
    [CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: a._onTokenMoveOut
  }), a;
}
s(SD, "createDirectionalTeleportRegionBehaviorType");
function TD(e) {
  const t = [];
  for (const n of e ?? []) {
    const i = Wb(n.folder);
    for (const r of n.regions ?? []) {
      const o = r.uuid, a = r.name || "Unnamed Region", l = n.name || "Unnamed Scene", c = `${i} ${l} ${a}`.toLowerCase();
      t.push({ uuid: o, sceneId: n.id, regionName: a, sceneName: l, folderPath: i, searchText: c });
    }
  }
  return t;
}
s(TD, "buildRegionIndex");
function Wb(e) {
  if (!e) return "";
  const t = [];
  let n = e;
  for (; n; )
    t.unshift(n.name), n = n.folder;
  return t.join(" / ");
}
s(Wb, "buildFolderPath");
function CD(e, t) {
  const n = (t || "").toLowerCase().trim();
  return n ? e.filter((i) => i.searchText.includes(n)) : e;
}
s(CD, "filterRegionIndex");
function wD(e, {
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
s(wD, "buildRegionGroups");
function LD(e) {
  if (typeof e != "string") return null;
  const t = e.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
  return t ? {
    sceneId: t[1],
    regionId: t[2]
  } : null;
}
s(LD, "parseRegionUuid");
function ID(e, t) {
  var o, a, l;
  const n = LD(e);
  if (!n) return null;
  const i = (o = t == null ? void 0 : t.get) == null ? void 0 : o.call(t, n.sceneId);
  return i ? ((l = (a = i.regions) == null ? void 0 : a.get) == null ? void 0 : l.call(a, n.regionId)) ?? null : null;
}
s(ID, "resolveRegionUuid");
function kD(e, t) {
  const n = e.querySelector('input[type="hidden"]'), i = e.querySelector(".eidutil-pill-box"), r = e.querySelector(".eidutil-pill-empty-hint"), o = e.querySelector(".eidutil-pill-add-wrapper"), a = e.querySelector(".eidutil-pill-add"), l = e.querySelector(".eidutil-pill-dropdown");
  if (!n || !i || !a || !l) return;
  qm(e, t), t && t.addEventListener("change", () => qm(e, t));
  const c = /* @__PURE__ */ s(() => {
    const m = [...i.querySelectorAll(".eidutil-pill")].map((g) => g.dataset.value);
    n.value = m.join(",");
  }, "syncHidden"), u = /* @__PURE__ */ s(() => {
    r && (r.style.display = i.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "");
  }, "updateHint"), d = /* @__PURE__ */ s(() => {
    const m = i.querySelectorAll(".eidutil-pill").length;
    o && (o.style.display = m >= jr.length ? "none" : "");
  }, "updateAddButton"), f = /* @__PURE__ */ s(() => {
    const m = new Set(n.value ? n.value.split(",") : []);
    for (const g of l.querySelectorAll(".eidutil-pill-option"))
      g.style.display = m.has(g.dataset.value) ? "none" : "";
  }, "updateDropdownOptions"), h = /* @__PURE__ */ s((m) => {
    const g = Gb(t), y = document.createElement("span");
    y.classList.add("eidutil-pill"), y.dataset.value = m, y.innerHTML = `<i class="fa-solid ${g[m]}"></i> <span>${hu[m]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`, i.appendChild(y);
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
s(kD, "activateDirectionPills");
function Gb(e) {
  return (e == null ? void 0 : e.value) === "enter" ? uD : gu;
}
s(Gb, "getDirectionIconMap");
function qm(e, t) {
  const n = Gb(t);
  for (const i of e.querySelectorAll(".eidutil-pill")) {
    const r = i.dataset.value, o = i.querySelector("i:first-child");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
  for (const i of e.querySelectorAll(".eidutil-pill-option")) {
    const r = i.dataset.value, o = i.querySelector("i");
    o && n[r] && (o.className = `fa-solid ${n[r]}`);
  }
}
s(qm, "refreshDirectionPillIcons");
function AD(e, t, n) {
  const i = e.querySelector('input[type="hidden"]'), r = e.querySelector(".eidutil-region-search"), o = e.querySelector(".eidutil-region-uuid"), a = e.querySelector(".eidutil-region-mode"), l = e.querySelector(".eidutil-region-clear"), c = e.querySelector(".eidutil-region-dropdown");
  if (!i || !r || !o || !a || !c) return;
  let u = null, d = r.value || "", f = !1;
  const h = /* @__PURE__ */ s(() => (u || (u = TD(game.scenes)), u), "ensureIndex"), m = /* @__PURE__ */ s((v) => {
    const T = h(), k = CD(T, v);
    if (k.length === 0) {
      c.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
      return;
    }
    const C = wD(k, {
      currentSceneId: t,
      currentSceneFolder: n,
      sharedPathDepth: nc
    });
    let I = "";
    for (const A of C) {
      I += `<div class="eidutil-region-group-label"${A.isCurrentScene ? ' data-current-scene="true"' : ""}>${Xo(A.key)}</div>`;
      for (const x of A.items)
        I += `<a class="eidutil-region-option" data-uuid="${Xo(x.uuid)}"><i class="fa-solid fa-draw-polygon"></i> ${Xo(x.regionName)}</a>`;
    }
    c.innerHTML = I;
  }, "renderOptions"), g = /* @__PURE__ */ s(() => {
    m(r.value === d ? "" : r.value), c.style.display = "block", requestAnimationFrame(() => {
      const v = c.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
      v && v.scrollIntoView({ block: "start" });
    }), setTimeout(() => {
      const v = /* @__PURE__ */ s((T) => {
        e.contains(T.target) || (y(), document.removeEventListener("pointerdown", v, !0));
      }, "closeHandler");
      document.addEventListener("pointerdown", v, !0);
    }, 0);
  }, "openDropdown"), y = /* @__PURE__ */ s(() => {
    c.style.display = "none", r.value = d;
  }, "closeDropdown"), E = /* @__PURE__ */ s((v, T) => {
    i.value = v, d = T, r.value = T, l && (l.style.display = v ? "" : "none"), c.style.display = "none";
  }, "select");
  r.addEventListener("focus", () => {
    r.select(), g();
  }), r.addEventListener("input", () => {
    m(r.value), c.style.display = "block";
  }), c.addEventListener("pointerdown", (v) => {
    const T = v.target.closest(".eidutil-region-option");
    if (!T) return;
    v.preventDefault(), v.stopPropagation();
    const k = T.dataset.uuid, C = T.textContent.trim(), I = h().find((A) => A.uuid === k);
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
  const S = /* @__PURE__ */ s(() => {
    const v = o.value.trim();
    if (!v) {
      E("", "");
      return;
    }
    const T = ID(v, game.scenes);
    if (T) {
      const k = T.parent;
      E(v, `${T.name} — ${(k == null ? void 0 : k.name) || "?"}`), o.value = v;
    } else
      o.classList.add("eidutil-region-uuid-error"), setTimeout(() => o.classList.remove("eidutil-region-uuid-error"), 1500);
  }, "commitUuid");
  o.addEventListener("keydown", (v) => {
    v.key === "Enter" ? (v.preventDefault(), S()) : v.key === "Escape" && o.blur();
  }), o.addEventListener("blur", S), r.addEventListener("keydown", (v) => {
    if (v.key === "Escape")
      y(), r.blur();
    else if (v.key === "Enter") {
      v.preventDefault();
      const T = c.querySelector(".eidutil-region-option");
      T && T.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0 }));
    }
  });
}
s(AD, "activateRegionPicker");
function OD(e, t) {
  var l, c;
  const n = t.querySelectorAll(".eidutil-direction-pills");
  if (n.length) {
    const u = t.querySelector('select[name="system.event"]');
    for (const d of n) kD(d, u);
  }
  const i = (c = (l = e.document) == null ? void 0 : l.parent) == null ? void 0 : c.parent, r = i == null ? void 0 : i.id, o = Wb(i == null ? void 0 : i.folder), a = t.querySelectorAll(".eidutil-region-picker");
  for (const u of a) AD(u, r, o);
}
s(OD, "bindDirectionalTeleportConfigInteractions");
function MD(e, { fromUuidSyncFn: t = globalThis.fromUuidSync } = {}) {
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
s(MD, "getRegionPickerDisplayLabel");
function xD({ name: e, uuid: t = "", displayLabel: n = "", escape: i }) {
  return `<input type="hidden" name="${i(e)}" value="${i(t)}"><input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off" value="${i(n)}"><input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off" value="${i(t)}" style="display:none"><a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a><a class="eidutil-region-clear" ${t ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a><div class="eidutil-region-dropdown" style="display:none"></div>`;
}
s(xD, "buildRegionPickerInputHtml");
function _D({ name: e, currentValue: t = "", escape: n }) {
  const i = ND(t), r = i.map(
    (c) => `<span class="eidutil-pill" data-value="${n(c)}"><i class="fa-solid ${gu[c]}"></i> <span>${hu[c]}</span><a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a></span>`
  ).join(""), o = i.length > 0 ? ' style="display:none"' : "", a = i.length >= jr.length ? ' style="display:none"' : "", l = jr.map(
    (c) => `<a class="eidutil-pill-option" data-value="${n(c)}"` + (i.includes(c) ? ' style="display:none"' : "") + `><i class="fa-solid ${gu[c]}"></i> ${hu[c]}</a>`
  ).join("");
  return `<input type="hidden" name="${n(e)}" value="${n(t)}"><div class="eidutil-pill-box"><span class="eidutil-pill-empty-hint"${o}>Any direction</span>` + r + `</div><div class="eidutil-pill-add-wrapper"${a}><a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a><div class="eidutil-pill-dropdown" style="display:none">${l}</div></div>`;
}
s(_D, "buildDirectionPillsInputHtml");
function ND(e) {
  return e ? e.split(",").filter((t) => jr.includes(t)) : [];
}
s(ND, "getSelectedDirections");
function DD({ StringField: e, escape: t = Xo }) {
  const r = class r extends e {
    /** @override */
    _toInput(l) {
      const c = l.value || "", u = MD(c), d = document.createElement("div");
      return d.classList.add("eidutil-region-picker"), d.dataset.uuid = c, d.innerHTML = xD({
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
      return u.classList.add("eidutil-direction-pills"), u.innerHTML = _D({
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
s(DD, "createDirectionalTeleportFieldClasses");
const zb = "eidolon-utilities", PD = "directionalTeleport", Rl = `${zb}.${PD}`, FD = `[${zb}] Directional Teleport:`, Yb = P("directional-teleport"), $D = ge("directional-teleport", { logger: Yb });
$D.run(() => {
  Hooks.once("init", () => {
    const { RegionBehaviorType: e } = foundry.data.regionBehaviors, { BooleanField: t, StringField: n } = foundry.data.fields, { RegionPickerField: i, DirectionPillField: r } = DD({
      StringField: n
    });
    Hooks.on("renderRegionBehaviorConfig", OD);
    const o = SD({
      RegionBehaviorType: e,
      BooleanField: t,
      StringField: n,
      RegionPickerField: i,
      DirectionPillField: r,
      logPrefix: FD
    });
    Object.assign(CONFIG.RegionBehavior.dataModels, {
      [Rl]: o
    }), CONFIG.RegionBehavior.typeLabels[Rl] = "EIDUTIL.directionalTeleport.typeLabel", CONFIG.RegionBehavior.typeIcons[Rl] = "fa-solid fa-compass", Yb.info("Behavior registered.");
  });
});
const RD = P("betterroofs-multilink"), HD = ge("betterroofs-multilink", { logger: RD });
HD.run(() => {
  Hooks.on("init", () => {
    const e = game.modules.get("betterroofs");
    e != null && e.active && libWrapper.register(
      "eidolon-utilities",
      "CanvasOcclusionMask.prototype._identifyOccludedObjects",
      /* @__PURE__ */ s(function(n, ...i) {
        var a, l, c, u, d, f, h, m, g, y, E, b, S;
        const r = n(...i), o = [];
        for (const v of canvas.tiles.placeables) {
          const T = (l = (a = v.document.flags) == null ? void 0 : a.betterroofs) == null ? void 0 : l.occlusionLinkId;
          if (!T || !T.includes(",") || r.has(v.mesh) || (c = globalThis._betterRoofs) != null && c.isLevels && ((d = (u = CONFIG.Levels.currentToken) == null ? void 0 : u.document) == null ? void 0 : d.elevation) >= v.document.elevation)
            continue;
          const k = T.split(",").map((I) => I.trim());
          let C = !1;
          for (const I of canvas.tiles.placeables) {
            if ((f = globalThis._betterRoofs) != null && f.isLevels && ((m = (h = CONFIG.Levels.currentToken) == null ? void 0 : h.document) == null ? void 0 : m.elevation) >= I.document.elevation || !r.has(I.mesh) || I.id === v.id) continue;
            const A = (y = (g = I.document.flags) == null ? void 0 : g.betterroofs) == null ? void 0 : y.occlusionLinkSource, x = (b = (E = I.document.flags) == null ? void 0 : E.betterroofs) == null ? void 0 : b.occlusionLinkId;
            if (A && k.includes(x)) {
              C = !0;
              break;
            }
          }
          C && (r.add(v.mesh), o.push(v));
        }
        for (const v of o)
          (S = globalThis._betterRoofsHelpers) == null || S.hideTileThroughFog(v);
        return r;
      }, "multiLinkOcclusion"),
      "WRAPPER"
    );
  });
});
let Zt = null;
function BD(e) {
  var g, y, E;
  Zt && Zt.cancel();
  const { placeableType: t = "Tile", onPick: n, onCancel: i } = e;
  let r = null;
  const o = `control${t}`, a = `hover${t}`, l = /* @__PURE__ */ s((b, S) => {
    var T;
    if (!S) return;
    const v = b.document ?? b;
    (T = b.release) == null || T.call(b), n(v);
  }, "onControl"), c = /* @__PURE__ */ s((b, S) => {
    S ? (r = b, $a(b, { mode: "pick" })) : r === b && (nr(b), r = null);
  }, "onHoverIn"), u = /* @__PURE__ */ s((b) => {
    b.key === "Escape" && (b.preventDefault(), b.stopPropagation(), m());
  }, "onKeydown"), d = /* @__PURE__ */ s((b) => {
    b.preventDefault(), m();
  }, "onContextMenu"), f = Hooks.on(o, l), h = Hooks.on(a, c);
  document.addEventListener("keydown", u, { capture: !0 }), (g = canvas.stage) == null || g.addEventListener("rightclick", d), (E = (y = ui.notifications) == null ? void 0 : y.info) == null || E.call(y, `Pick mode active — click a ${t.toLowerCase()} on the canvas, or press ESC to cancel.`, { permanent: !1 });
  function m() {
    var b;
    Zt && (Zt = null, Hooks.off(o, f), Hooks.off(a, h), document.removeEventListener("keydown", u, { capture: !0 }), (b = canvas.stage) == null || b.removeEventListener("rightclick", d), r && (nr(r), r = null), i == null || i());
  }
  return s(m, "cancel"), Zt = { cancel: m }, { cancel: m };
}
s(BD, "enterPickMode");
function qD() {
  return Zt !== null;
}
s(qD, "isPickModeActive");
function UD() {
  Zt && Zt.cancel();
}
s(UD, "cancelPickMode");
const Kb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelPickMode: UD,
  enterPickMode: BD,
  isPickModeActive: qD
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=eidolon-utilities.js.map
